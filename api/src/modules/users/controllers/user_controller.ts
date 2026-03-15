import { Request, Response } from "express";
import { z } from "zod";
import { UserService } from "../services/user_service";
import { validate } from "../../../shared/validation";

const create_user_schema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  email: z.string().trim().email("Invalid email format"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  avatar: z.string().optional(),
  bio: z.string().optional(),
});

const update_user_schema = z.object({
  name: z.string().trim().min(1, "Name must not be empty").optional(),
  email: z.string().trim().email("Invalid email format").optional(),
  password: z.string().min(6, "Password must be at least 6 characters").optional(),
  avatar: z.string().nullable().optional(),
  bio: z.string().nullable().optional(),
});

export class UserController {
  constructor(private readonly user_service: UserService) {}

  get_all = async (_req: Request, res: Response): Promise<void> => {
    const users = await this.user_service.find_all();
    res.json(users);
  };

  get_by_id = async (req: Request, res: Response): Promise<void> => {
    const user = await this.user_service.find_by_id(Number(req.params.id));
    res.json(user);
  };

  create = async (req: Request, res: Response): Promise<void> => {
    const dto = validate(create_user_schema, req.body);
    const user = await this.user_service.create(dto);
    res.status(201).json(user);
  };

  update = async (req: Request, res: Response): Promise<void> => {
    const dto = validate(update_user_schema, req.body);
    const user = await this.user_service.update(Number(req.params.id), dto);
    res.json(user);
  };

  delete = async (req: Request, res: Response): Promise<void> => {
    await this.user_service.delete(Number(req.params.id));
    res.status(204).send();
  };
}
