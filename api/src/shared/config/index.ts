import path from "path";
import dotenv from "dotenv";

dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

type NodeEnv = "development" | "test" | "production";

interface AppConfig {
  node_env: NodeEnv;
  port: number;
  db_path: string;
  jwt_secret: string;
}

function get_db_path(env: NodeEnv): string {
  if (env === "test") {
    return ":memory:";
  }
  if (env === "production") {
    return process.env["DB_PATH"] || path.resolve(process.cwd(), "data", "prod.sqlite3");
  }
  return path.resolve(process.cwd(), "data", "dev.sqlite3");
}

function get_node_env(): NodeEnv {
  const env = process.env["NODE_ENV"];
  if (env === "production" || env === "test") {
    return env;
  }
  return "development";
}

const node_env = get_node_env();

const config: AppConfig = {
  node_env,
  port: parseInt(process.env["PORT"] || "3000", 10),
  db_path: get_db_path(node_env),
  jwt_secret: process.env["JWT_SECRET"] || "dev-jwt-secret-change-in-production",
};

export default config;
