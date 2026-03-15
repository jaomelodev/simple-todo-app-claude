import bcrypt from "bcrypt";
import type { UserRepository } from "../repositories/user_repository";
import type { CreateUserDto, UpdateUserDto, UserResponse } from "../models/user";
import { to_user_response } from "../models/user";
import { NotFoundError, ConflictError } from "../../../shared/errors";

const SALT_ROUNDS = 10;

export class UserService {
  constructor(private readonly user_repository: UserRepository) {}

  async find_all(): Promise<UserResponse[]> {
    const users = await this.user_repository.find_all();
    return users.map(to_user_response);
  }

  async find_by_id(id: number): Promise<UserResponse> {
    const user = await this.user_repository.find_by_id(id);

    if (!user) throw new NotFoundError("User not found");

    return to_user_response(user);
  }

  async create(dto: CreateUserDto): Promise<UserResponse> {
    const existing = await this.user_repository.find_by_email(dto.email);

    if (existing) throw new ConflictError("Email already in use");

    const hashed_password = await bcrypt.hash(dto.password, SALT_ROUNDS);
    const user = await this.user_repository.create({ ...dto, password: hashed_password });

    return to_user_response(user);
  }

  async update(id: number, dto: UpdateUserDto): Promise<UserResponse> {
    if (dto.password) {
      dto = { ...dto, password: await bcrypt.hash(dto.password, SALT_ROUNDS) };
    }

    const user = await this.user_repository.update(id, dto);

    if (!user) throw new NotFoundError("User not found");

    return to_user_response(user);
  }

  async delete(id: number): Promise<void> {
    const deleted = await this.user_repository.delete(id);

    if (!deleted) throw new NotFoundError("User not found");
  }
}
