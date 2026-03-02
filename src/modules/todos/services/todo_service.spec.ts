import { TodoService } from "./todo_service";
import { MockTodoRepository } from "../repositories/mock_todo_repository";
import { Todo, TodoStatus } from "../models/todo";
import { ValidationError } from "../../../shared/errors";

const make_todo = (overrides: Partial<Todo> = {}): Todo => ({
  id: 1,
  title: "Test todo",
  description: null,
  completed: false,
  status: TodoStatus.PENDING,
  created_at: "2026-03-02T00:00:00.000Z",
  updated_at: "2026-03-02T00:00:00.000Z",
  ...overrides,
});

describe("TodoService", () => {
  let service: TodoService;
  let repository: MockTodoRepository;

  beforeEach(() => {
    repository = new MockTodoRepository();
    service = new TodoService(repository);
  });

  describe("find_all", () => {
    it("returns all todos from the repository", async () => {
      const todos = [make_todo({ id: 1 }), make_todo({ id: 2, title: "Second" })];
      repository.seed(todos);

      const result = await service.find_all();

      expect(result).toEqual(todos);
    });

    it("returns empty array when no todos exist", async () => {
      const result = await service.find_all();

      expect(result).toEqual([]);
    });
  });

  describe("find_by_id", () => {
    it("returns a todo when found", async () => {
      repository.seed([make_todo()]);

      const result = await service.find_by_id(1);

      expect(result).toEqual(make_todo());
    });

    it("returns undefined when not found", async () => {
      const result = await service.find_by_id(999);

      expect(result).toBeUndefined();
    });
  });

  describe("create", () => {
    it("creates a todo with title and description", async () => {
      const result = await service.create({ title: "New todo", description: "A description" });

      expect(result.title).toBe("New todo");
      expect(result.description).toBe("A description");
      expect(result.status).toBe(TodoStatus.PENDING);
    });

    it("creates a todo with default status 'pending' when not provided", async () => {
      const result = await service.create({ title: "Test todo" });

      expect(result.status).toBe(TodoStatus.PENDING);
    });

    it("creates a todo with a specified status", async () => {
      const result = await service.create({ title: "Test todo", status: TodoStatus.IN_PROGRESS });

      expect(result.status).toBe(TodoStatus.IN_PROGRESS);
    });

    it("throws ValidationError when title is missing", async () => {
      await expect(service.create({ title: "" })).rejects.toThrow(ValidationError);
    });

    it("throws ValidationError when title is only whitespace", async () => {
      await expect(service.create({ title: "   " })).rejects.toThrow(ValidationError);
    });
  });

  describe("update", () => {
    it("updates todo fields", async () => {
      repository.seed([make_todo()]);

      const result = await service.update(1, {
        title: "Updated",
        description: "Updated desc",
        completed: true,
        status: TodoStatus.DONE,
      });

      expect(result).toMatchObject({
        title: "Updated",
        description: "Updated desc",
        completed: true,
        status: TodoStatus.DONE,
      });
    });

    it("returns undefined when todo not found", async () => {
      const result = await service.update(999, { title: "Updated" });

      expect(result).toBeUndefined();
    });

    it("throws ValidationError for invalid status value", async () => {
      await expect(
        service.update(1, { status: "invalid" as TodoStatus }),
      ).rejects.toThrow(ValidationError);
    });
  });

  describe("delete", () => {
    it("returns true when todo is deleted", async () => {
      repository.seed([make_todo()]);

      const result = await service.delete(1);

      expect(result).toBe(true);
    });

    it("returns false when todo not found", async () => {
      const result = await service.delete(999);

      expect(result).toBe(false);
    });
  });
});
