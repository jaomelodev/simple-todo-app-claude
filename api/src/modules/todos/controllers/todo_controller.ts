import { Request, Response } from "express";
import { z } from "zod";
import { TodoService } from "../services/todo_service";
import { TodoStatus } from "../models/todo";
import { validate } from "../../../shared/validation";

const todo_status_enum = z.enum(TodoStatus);

const create_todo_schema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  description: z.string().optional(),
  status: todo_status_enum.optional(),
});

const update_todo_schema = z.object({
  title: z.string().trim().min(1, "Title must not be empty").optional(),
  description: z.string().nullable().optional(),
  completed: z.boolean().optional(),
  status: todo_status_enum.optional(),
});

export class TodoController {
  constructor(private readonly todo_service: TodoService) {}

  get_all = async (_req: Request, res: Response): Promise<void> => {
    const todos = await this.todo_service.find_all();
    res.json(todos);
  };

  get_by_id = async (req: Request, res: Response): Promise<void> => {
    const todo = await this.todo_service.find_by_id(Number(req.params.id));
    res.json(todo);
  };

  create = async (req: Request, res: Response): Promise<void> => {
    const dto = validate(create_todo_schema, req.body);
    const todo = await this.todo_service.create(dto);
    res.status(201).json(todo);
  };

  update = async (req: Request, res: Response): Promise<void> => {
    const dto = validate(update_todo_schema, req.body);
    const todo = await this.todo_service.update(Number(req.params.id), dto);
    res.json(todo);
  };

  delete = async (req: Request, res: Response): Promise<void> => {
    await this.todo_service.delete(Number(req.params.id));
    res.status(204).send();
  };
}
