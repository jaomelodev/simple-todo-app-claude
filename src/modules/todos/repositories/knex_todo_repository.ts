import { Knex } from "knex";
import { TodoRepository } from "./todo_repository";
import { Todo, CreateTodoDto, UpdateTodoDto } from "../models/todo";

export class KnexTodoRepository implements TodoRepository {
  constructor(private readonly db: Knex) {}

  async find_all(): Promise<Todo[]> {
    throw new Error("Not implemented");
  }

  async find_by_id(id: number): Promise<Todo | undefined> {
    void id;
    throw new Error("Not implemented");
  }

  async create(dto: CreateTodoDto): Promise<Todo> {
    void dto;
    throw new Error("Not implemented");
  }

  async update(id: number, dto: UpdateTodoDto): Promise<Todo | undefined> {
    void id;
    void dto;
    throw new Error("Not implemented");
  }

  async delete(id: number): Promise<boolean> {
    void id;
    throw new Error("Not implemented");
  }
}
