import type { TodoRepository } from "../repositories/todo_repository";
import { Todo, CreateTodoDto, UpdateTodoDto } from "../models/todo";
import { NotFoundError } from "../../../shared/errors";

export class TodoService {
  constructor(private readonly todo_repository: TodoRepository) {}

  async find_all(): Promise<Todo[]> {
    return this.todo_repository.find_all();
  }

  async find_by_id(id: number): Promise<Todo> {
    const todo = await this.todo_repository.find_by_id(id);

    if (!todo) throw new NotFoundError("Todo not found");

    return todo;
  }

  async create(dto: CreateTodoDto): Promise<Todo> {
    return this.todo_repository.create(dto);
  }

  async update(id: number, dto: UpdateTodoDto): Promise<Todo> {
    const todo = await this.todo_repository.update(id, dto);

    if (!todo) throw new NotFoundError("Todo not found");

    return todo;
  }

  async delete(id: number): Promise<void> {
    const deleted = await this.todo_repository.delete(id);

    if (!deleted) throw new NotFoundError("Todo not found");
  }
}
