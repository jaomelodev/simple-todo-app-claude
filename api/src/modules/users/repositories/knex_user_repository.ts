import { Knex } from "knex";
import type { UserRepository } from "./user_repository";
import type { User, CreateUserDto, UpdateUserDto } from "../models/user";

const TABLE = "users";

export class KnexUserRepository implements UserRepository {
  constructor(private readonly db: Knex) {}

  async find_all(): Promise<User[]> {
    return this.db(TABLE).select("*");
  }

  async find_by_id(id: number): Promise<User | undefined> {
    return this.db(TABLE).where({ id }).first();
  }

  async find_by_email(email: string): Promise<User | undefined> {
    return this.db(TABLE).where({ email }).first();
  }

  async create(dto: CreateUserDto): Promise<User> {
    const [row] = await this.db(TABLE)
      .insert({
        name: dto.name,
        email: dto.email,
        password: dto.password,
        avatar: dto.avatar ?? null,
        bio: dto.bio ?? null,
      })
      .returning("*");
    return row as User;
  }

  async update(id: number, dto: UpdateUserDto): Promise<User | undefined> {
    const [row] = await this.db(TABLE)
      .where({ id })
      .update({ ...dto, updated_at: this.db.fn.now() })
      .returning("*");
    return row ? (row as User) : undefined;
  }

  async delete(id: number): Promise<boolean> {
    const count = await this.db(TABLE).where({ id }).del();
    return count > 0;
  }
}
