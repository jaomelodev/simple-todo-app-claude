import { Todo, CreateTodoDto, UpdateTodoDto } from "../models/todo";

export interface TodoRepository {
  find_all(): Promise<Todo[]>;
  find_by_id(id: number): Promise<Todo | undefined>;
  create(dto: CreateTodoDto): Promise<Todo>;
  update(id: number, dto: UpdateTodoDto): Promise<Todo | undefined>;
  delete(id: number): Promise<boolean>;
}
