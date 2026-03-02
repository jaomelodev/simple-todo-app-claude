import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  await knex.schema.alterTable("todos", (table) => {
    table
      .enum("status", ["pending", "in_progress", "done"])
      .notNullable()
      .defaultTo("pending");
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.alterTable("todos", (table) => {
    table.dropColumn("status");
  });
}
