import app from "./app";
import config from "./shared/config";
import { get_db, close_db, run_migrations } from "./shared/db";

async function start(): Promise<void> {
  await run_migrations();
  console.log("Database migrations complete");

  const server = app.listen(config.port, () => {
    console.log(`Server running on port ${config.port}`);
  });

  const shutdown = async () => {
    console.log("Shutting down gracefully...");
    server.close(async () => {
      await close_db();
      console.log("Database connection closed");
      process.exit(0);
    });
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);

  // Verify DB connection on startup
  get_db();
}

start().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
