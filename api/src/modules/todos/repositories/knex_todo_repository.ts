import { Knex } from "knex";
import { TodoRepository } from "./todo_repository";
import { Todo, CreateTodoDto, UpdateTodoDto, TodoStatus } from "../models/todo";

const TABLE = "todos";

function cast_boolean(row: Record<string, unknown>): Todo {
  return { ...row, completed: Boolean(row.completed) } as Todo;
}

export class KnexTodoRepository implements TodoRepository {
  constructor(private readonly db: Knex) {}

  async find_all(): Promise<Todo[]> {
    const rows = await this.db(TABLE).select("*");
    return rows.map(cast_boolean);
  }

  async find_by_id(id: number): Promise<Todo | undefined> {
    const row = await this.db(TABLE).where({ id }).first();
    return row ? cast_boolean(row) : undefined;
  }

  async create(dto: CreateTodoDto): Promise<Todo> {
    const [row] = await this.db(TABLE)
      .insert({
        title: dto.title,
        description: dto.description ?? null,
        completed: false,
        status: dto.status ?? TodoStatus.PENDING,
        user_id: dto.user_id ?? null,
      })
      .returning("*");
    return cast_boolean(row);
  }

  async update(id: number, dto: UpdateTodoDto): Promise<Todo | undefined> {
    const [row] = await this.db(TABLE)
      .where({ id })
      .update({ ...dto, updated_at: this.db.fn.now() })
      .returning("*");
    return row ? cast_boolean(row) : undefined;
  }

  async delete(id: number): Promise<boolean> {
    const count = await this.db(TABLE).where({ id }).del();
    return count > 0;
  }
}
