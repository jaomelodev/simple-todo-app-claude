import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import type { UserRepository } from "../../users/repositories/user_repository";
import type { CreateUserDto, UserResponse } from "../../users/models/user";
import { to_user_response } from "../../users/models/user";
import { ConflictError, ValidationError } from "../../../shared/errors";

const SALT_ROUNDS = 10;

interface AuthResult {
  token: string;
  user: UserResponse;
}

export class AuthService {
  constructor(
    private readonly user_repository: UserRepository,
    private readonly jwt_secret: string,
  ) {}

  async register(dto: CreateUserDto): Promise<AuthResult> {
    const existing = await this.user_repository.find_by_email(dto.email);

    if (existing) throw new ConflictError("Email already in use");

    const hashed_password = await bcrypt.hash(dto.password, SALT_ROUNDS);
    const user = await this.user_repository.create({ ...dto, password: hashed_password });
    const user_response = to_user_response(user);
    const token = this.generate_token(user.id, user.email);

    return { token, user: user_response };
  }

  async login(email: string, password: string): Promise<AuthResult> {
    const user = await this.user_repository.find_by_email(email);

    if (!user) throw new ValidationError("Invalid email or password");

    const is_valid = await bcrypt.compare(password, user.password);

    if (!is_valid) throw new ValidationError("Invalid email or password");

    const user_response = to_user_response(user);
    const token = this.generate_token(user.id, user.email);

    return { token, user: user_response };
  }

  private generate_token(user_id: number, email: string): string {
    return jwt.sign({ user_id, email }, this.jwt_secret, { expiresIn: "24h" });
  }
}
