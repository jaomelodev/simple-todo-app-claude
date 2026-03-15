import express, { Request, Response } from "express";
import { create_todo_router } from "./modules/todos/routes/todo_routes";
import { create_user_router } from "./modules/users/routes/user_routes";
import { create_auth_router } from "./modules/auth/routes/auth_routes";
import { error_handler } from "./shared/middlewares/error_handler";

const app = express();

app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  res.json({ message: "Hello World" });
});

app.use("/api/todos", create_todo_router());
app.use("/api/users", create_user_router());
app.use("/api/auth", create_auth_router());

app.use(error_handler);

export default app;
