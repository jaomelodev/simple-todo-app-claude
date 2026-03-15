import bcrypt from "bcrypt";
import { UserService } from "./user_service";
import { MockUserRepository } from "../repositories/mock_user_repository";
import type { User } from "../models/user";
import { NotFoundError, ConflictError } from "../../../shared/errors";

const make_user = (overrides: Partial<User> = {}): User => ({
  id: 1,
  name: "John Doe",
  email: "john@example.com",
  password: "$2b$10$hashedpassword",
  avatar: null,
  bio: null,
  created_at: "2026-03-03T00:00:00.000Z",
  updated_at: "2026-03-03T00:00:00.000Z",
  ...overrides,
});

describe("UserService", () => {
  let service: UserService;
  let repository: MockUserRepository;

  beforeEach(() => {
    repository = new MockUserRepository();
    service = new UserService(repository);
  });

  describe("find_all", () => {
    it("returns all users without passwords", async () => {
      repository.seed([make_user({ id: 1 }), make_user({ id: 2, name: "Jane" })]);

      const result = await service.find_all();

      expect(result).toHaveLength(2);
      expect(result[0]).not.toHaveProperty("password");
      expect(result[1]).not.toHaveProperty("password");
    });

    it("returns empty array when no users exist", async () => {
      const result = await service.find_all();

      expect(result).toEqual([]);
    });
  });

  describe("find_by_id", () => {
    it("returns a user without password when found", async () => {
      repository.seed([make_user()]);

      const result = await service.find_by_id(1);

      expect(result.name).toBe("John Doe");
      expect(result).not.toHaveProperty("password");
    });

    it("throws NotFoundError when not found", async () => {
      await expect(service.find_by_id(999)).rejects.toThrow(NotFoundError);
    });
  });

  describe("create", () => {
    it("creates a user with hashed password", async () => {
      const result = await service.create({
        name: "New User",
        email: "new@example.com",
        password: "plaintext123",
      });

      expect(result.name).toBe("New User");
      expect(result.email).toBe("new@example.com");
      expect(result).not.toHaveProperty("password");

      const stored = await repository.find_by_email("new@example.com");
      expect(stored).toBeDefined();
      const stored_password = stored?.password ?? "";
      expect(stored_password).not.toBe("plaintext123");
      expect(await bcrypt.compare("plaintext123", stored_password)).toBe(true);
    });

    it("creates a user with optional fields", async () => {
      const result = await service.create({
        name: "New User",
        email: "new@example.com",
        password: "plaintext123",
        avatar: "https://example.com/avatar.png",
        bio: "A short bio",
      });

      expect(result.avatar).toBe("https://example.com/avatar.png");
      expect(result.bio).toBe("A short bio");
    });

    it("throws ConflictError when email already exists", async () => {
      repository.seed([make_user({ email: "taken@example.com" })]);

      await expect(
        service.create({ name: "Dup", email: "taken@example.com", password: "pass123" }),
      ).rejects.toThrow(ConflictError);
    });
  });

  describe("update", () => {
    it("updates user fields without password", async () => {
      repository.seed([make_user()]);

      const result = await service.update(1, { name: "Updated Name" });

      expect(result.name).toBe("Updated Name");
      expect(result).not.toHaveProperty("password");
    });

    it("hashes password when provided in update", async () => {
      repository.seed([make_user()]);

      await service.update(1, { password: "newpassword123" });

      const stored = await repository.find_by_id(1);
      expect(stored).toBeDefined();
      const stored_password = stored?.password ?? "";
      expect(stored_password).not.toBe("newpassword123");
      expect(await bcrypt.compare("newpassword123", stored_password)).toBe(true);
    });

    it("throws NotFoundError when user not found", async () => {
      await expect(service.update(999, { name: "Updated" })).rejects.toThrow(NotFoundError);
    });
  });

  describe("delete", () => {
    it("deletes the user successfully", async () => {
      repository.seed([make_user()]);

      await expect(service.delete(1)).resolves.toBeUndefined();
    });

    it("throws NotFoundError when user not found", async () => {
      await expect(service.delete(999)).rejects.toThrow(NotFoundError);
    });
  });
});
