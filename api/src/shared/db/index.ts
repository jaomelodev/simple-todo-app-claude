import knex_lib, { type Knex } from "knex";
import config from "../config";
import knex_config from "./knex_config";

let db_instance: Knex | null = null;

export function get_db(): Knex {
  if (!db_instance) {
    const env_config = knex_config[config.node_env];
    if (!env_config) {
      throw new Error(`No Knex config found for environment: ${config.node_env}`);
    }
    db_instance = knex_lib(env_config);
  }
  return db_instance;
}

export async function close_db(): Promise<void> {
  if (db_instance) {
    await db_instance.destroy();
    db_instance = null;
  }
}

export async function run_migrations(): Promise<void> {
  const db = get_db();
  await db.migrate.latest();
}

export async function run_seeds(): Promise<void> {
  const db = get_db();
  await db.seed.run();
}
