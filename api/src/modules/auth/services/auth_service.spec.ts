import jwt from "jsonwebtoken";
import { AuthService } from "./auth_service";
import { MockUserRepository } from "../../users/repositories/mock_user_repository";
import type { User } from "../../users/models/user";
import { ConflictError, ValidationError } from "../../../shared/errors";
import bcrypt from "bcrypt";

const JWT_SECRET = "test-secret";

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

describe("AuthService", () => {
  let service: AuthService;
  let repository: MockUserRepository;

  beforeEach(() => {
    repository = new MockUserRepository();
    service = new AuthService(repository, JWT_SECRET);
  });

  describe("register", () => {
    it("registers a new user and returns JWT + user response", async () => {
      const result = await service.register({
        name: "New User",
        email: "new@example.com",
        password: "password123",
      });

      expect(result.user.name).toBe("New User");
      expect(result.user.email).toBe("new@example.com");
      expect(result.user).not.toHaveProperty("password");
      expect(result.token).toBeDefined();

      const payload = jwt.verify(result.token, JWT_SECRET) as { user_id: number; email: string };
      expect(payload.user_id).toBe(result.user.id);
      expect(payload.email).toBe("new@example.com");
    });

    it("hashes the password before storing", async () => {
      await service.register({
        name: "New User",
        email: "new@example.com",
        password: "password123",
      });

      const stored = await repository.find_by_email("new@example.com");
      expect(stored).toBeDefined();
      const stored_password = stored?.password ?? "";
      expect(stored_password).not.toBe("password123");
      expect(await bcrypt.compare("password123", stored_password)).toBe(true);
    });

    it("throws ConflictError when email already exists", async () => {
      repository.seed([make_user({ email: "taken@example.com" })]);

      await expect(
        service.register({ name: "Dup", email: "taken@example.com", password: "pass123456" }),
      ).rejects.toThrow(ConflictError);
    });
  });

  describe("login", () => {
    it("returns JWT + user response for valid credentials", async () => {
      const hashed = await bcrypt.hash("password123", 10);
      repository.seed([make_user({ password: hashed })]);

      const result = await service.login("john@example.com", "password123");

      expect(result.user.email).toBe("john@example.com");
      expect(result.user).not.toHaveProperty("password");
      expect(result.token).toBeDefined();

      const payload = jwt.verify(result.token, JWT_SECRET) as { user_id: number; email: string };
      expect(payload.user_id).toBe(1);
      expect(payload.email).toBe("john@example.com");
    });

    it("throws ValidationError for wrong password", async () => {
      const hashed = await bcrypt.hash("password123", 10);
      repository.seed([make_user({ password: hashed })]);

      await expect(
        service.login("john@example.com", "wrongpassword"),
      ).rejects.toThrow(ValidationError);
    });

    it("throws ValidationError for non-existent email", async () => {
      await expect(
        service.login("nobody@example.com", "password123"),
      ).rejects.toThrow(ValidationError);
    });
  });
});
