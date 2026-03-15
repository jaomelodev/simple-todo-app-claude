import { Request, Response } from "express";
import { z } from "zod";
import { AuthService } from "../services/auth_service";
import { validate } from "../../../shared/validation";

const register_schema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  email: z.string().trim().email("Invalid email format"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  avatar: z.string().optional(),
  bio: z.string().optional(),
});

const login_schema = z.object({
  email: z.string().trim().email("Invalid email format"),
  password: z.string().min(1, "Password is required"),
});

export class AuthController {
  constructor(private readonly auth_service: AuthService) {}

  register = async (req: Request, res: Response): Promise<void> => {
    const dto = validate(register_schema, req.body);
    const result = await this.auth_service.register(dto);
    res.status(201).json(result);
  };

  login = async (req: Request, res: Response): Promise<void> => {
    const dto = validate(login_schema, req.body);
    const result = await this.auth_service.login(dto.email, dto.password);
    res.json(result);
  };
}
