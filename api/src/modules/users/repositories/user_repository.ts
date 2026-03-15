import type { User, CreateUserDto, UpdateUserDto } from "../models/user";

export interface UserRepository {
  find_all(): Promise<User[]>;
  find_by_id(id: number): Promise<User | undefined>;
  find_by_email(email: string): Promise<User | undefined>;
  create(dto: CreateUserDto): Promise<User>;
  update(id: number, dto: UpdateUserDto): Promise<User | undefined>;
  delete(id: number): Promise<boolean>;
}
