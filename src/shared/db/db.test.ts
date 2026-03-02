import { get_db, close_db, run_migrations } from "./index";

afterEach(async () => {
  await close_db();
});

describe("Database", () => {
  it("should establish a connection", async () => {
    const db = get_db();
    const result = await db.raw("SELECT 1 as value");
    expect(result[0].value).toBe(1);
  });

  it("should return the same instance (singleton)", () => {
    const db1 = get_db();
    const db2 = get_db();
    expect(db1).toBe(db2);
  });

  it("should reset singleton after close_db", async () => {
    const db1 = get_db();
    await close_db();
    const db2 = get_db();
    expect(db2).not.toBe(db1);
  });

  it("should run migrations successfully", async () => {
    await run_migrations();
    const db = get_db();
    const tables = await db.raw(
      "SELECT name FROM sqlite_master WHERE type='table' AND name != 'sqlite_sequence'"
    );
    const table_names = tables.map((row: { name: string }) => row.name);
    expect(table_names).toContain("health_checks");
    expect(table_names).toContain("knex_migrations");
  });

  it("should perform CRUD on health_checks", async () => {
    await run_migrations();
    const db = get_db();

    const [id] = await db("health_checks").insert({});
    expect(id).toBeDefined();

    const rows = await db("health_checks").select("*");
    expect(rows).toHaveLength(1);
    expect(rows[0].id).toBe(id);
    expect(rows[0].checked_at).toBeDefined();

    const deleted = await db("health_checks").where({ id }).delete();
    expect(deleted).toBe(1);

    const after_delete = await db("health_checks").select("*");
    expect(after_delete).toHaveLength(0);
  });

  it("should isolate data between test runs via close_db", async () => {
    await run_migrations();
    const db = get_db();
    await db("health_checks").insert({});
    const rows = await db("health_checks").select("*");
    expect(rows).toHaveLength(1);

    await close_db();

    await run_migrations();
    const fresh_db = get_db();
    const fresh_rows = await fresh_db("health_checks").select("*");
    expect(fresh_rows).toHaveLength(0);
  });
});
