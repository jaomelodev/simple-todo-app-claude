import { Request, Response } from "express";
import { TodoService } from "../services/todo_service";

export class TodoController {
  constructor(private readonly todo_service: TodoService) {}

  get_all = async (_req: Request, res: Response): Promise<void> => {
    res.status(501).json({ error: "Not implemented" });
  };

  get_by_id = async (_req: Request, res: Response): Promise<void> => {
    res.status(501).json({ error: "Not implemented" });
  };

  create = async (_req: Request, res: Response): Promise<void> => {
    res.status(501).json({ error: "Not implemented" });
  };

  update = async (_req: Request, res: Response): Promise<void> => {
    res.status(501).json({ error: "Not implemented" });
  };

  delete = async (_req: Request, res: Response): Promise<void> => {
    res.status(501).json({ error: "Not implemented" });
  };
}
