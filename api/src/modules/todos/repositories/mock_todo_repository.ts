import type { TodoRepository } from "./todo_repository";
import type { Todo, CreateTodoDto, UpdateTodoDto } from "../models/todo";
import { TodoStatus } from "../models/todo";

export class MockTodoRepository implements TodoRepository {
  private todos: Todo[] = [];
  private next_id = 1;

  async find_all(): Promise<Todo[]> {
    return [...this.todos];
  }

  async find_by_id(id: number): Promise<Todo | undefined> {
    return this.todos.find((todo) => todo.id === id);
  }

  async create(dto: CreateTodoDto): Promise<Todo> {
    const now = new Date().toISOString();
    const todo: Todo = {
      id: this.next_id++,
      title: dto.title,
      description: dto.description ?? null,
      completed: false,
      status: dto.status ?? TodoStatus.PENDING,
      user_id: dto.user_id ?? null,
      created_at: now,
      updated_at: now,
    };
    this.todos.push(todo);
    return todo;
  }

  async update(id: number, dto: UpdateTodoDto): Promise<Todo | undefined> {
    const index = this.todos.findIndex((todo) => todo.id === id);
    if (index === -1) return undefined;

    this.todos[index] = {
      ...this.todos[index],
      ...dto,
      updated_at: new Date().toISOString(),
    };
    return this.todos[index];
  }

  async delete(id: number): Promise<boolean> {
    const index = this.todos.findIndex((todo) => todo.id === id);
    if (index === -1) return false;

    this.todos.splice(index, 1);
    return true;
  }

  seed(todos: Todo[]): void {
    this.todos = [...todos];
    const max_id = todos.reduce((max, todo) => Math.max(max, todo.id), 0);
    this.next_id = max_id + 1;
  }
}
