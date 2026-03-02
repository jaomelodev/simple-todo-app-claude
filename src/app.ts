import express, { Request, Response } from "express";
import { create_todo_router } from "./modules/todos/routes/todo_routes";

const app = express();

app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  res.json({ message: "Hello World" });
});

app.use("/api/todos", create_todo_router());

export default app;
