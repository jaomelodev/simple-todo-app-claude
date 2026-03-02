import path from "path";
import type { Knex } from "knex";
import config from "../config";

const migrations_directory = path.resolve(__dirname, "migrations");
const seeds_directory = path.resolve(__dirname, "seeds");

const base_config: Knex.Config = {
  client: "better-sqlite3",
  useNullAsDefault: true,
  connection: {
    filename: config.db_path,
  },
  migrations: {
    directory: migrations_directory,
    extension: "ts",
  },
  seeds: {
    directory: seeds_directory,
    extension: "ts",
  },
  pool: {
    afterCreate(conn: { pragma: (sql: string) => void }, done: (err: Error | null, conn: unknown) => void) {
      conn.pragma("journal_mode = WAL");
      conn.pragma("foreign_keys = ON");
      done(null, conn);
    },
  },
};

const knex_config: Record<string, Knex.Config> = {
  development: base_config,
  test: {
    ...base_config,
    connection: {
      filename: ":memory:",
    },
    pool: {
      ...base_config.pool,
      min: 1,
      max: 1,
    },
  },
  production: base_config,
};

export default knex_config;
