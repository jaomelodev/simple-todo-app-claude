export enum TodoStatus {
  PENDING = "pending",
  IN_PROGRESS = "in_progress",
  DONE = "done",
}

export interface Todo {
  id: number;
  title: string;
  description: string | null;
  completed: boolean;
  status: TodoStatus;
  user_id: number | null;
  created_at: string;
  updated_at: string;
}

export interface CreateTodoDto {
  title: string;
  description?: string;
  status?: TodoStatus;
  user_id?: number;
}

export interface UpdateTodoDto {
  title?: string;
  description?: string | null;
  completed?: boolean;
  status?: TodoStatus;
}
