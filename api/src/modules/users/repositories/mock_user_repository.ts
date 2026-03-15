import type { UserRepository } from "./user_repository";
import type { User, CreateUserDto, UpdateUserDto } from "../models/user";

export class MockUserRepository implements UserRepository {
  private users: User[] = [];
  private next_id = 1;

  async find_all(): Promise<User[]> {
    return [...this.users];
  }

  async find_by_id(id: number): Promise<User | undefined> {
    return this.users.find((user) => user.id === id);
  }

  async find_by_email(email: string): Promise<User | undefined> {
    return this.users.find((user) => user.email === email);
  }

  async create(dto: CreateUserDto): Promise<User> {
    const now = new Date().toISOString();
    const user: User = {
      id: this.next_id++,
      name: dto.name,
      email: dto.email,
      password: dto.password,
      avatar: dto.avatar ?? null,
      bio: dto.bio ?? null,
      created_at: now,
      updated_at: now,
    };
    this.users.push(user);
    return user;
  }

  async update(id: number, dto: UpdateUserDto): Promise<User | undefined> {
    const index = this.users.findIndex((user) => user.id === id);
    if (index === -1) return undefined;

    this.users[index] = {
      ...this.users[index],
      ...dto,
      updated_at: new Date().toISOString(),
    };
    return this.users[index];
  }

  async delete(id: number): Promise<boolean> {
    const index = this.users.findIndex((user) => user.id === id);
    if (index === -1) return false;

    this.users.splice(index, 1);
    return true;
  }

  seed(users: User[]): void {
    this.users = [...users];
    const max_id = users.reduce((max, user) => Math.max(max, user.id), 0);
    this.next_id = max_id + 1;
  }
}
