import request from "supertest";
import app from "../../../app";
import { run_migrations, close_db } from "../../../shared/db";

beforeAll(async () => {
  await run_migrations();
});

afterAll(async () => {
  await close_db();
});

const valid_user = {
  name: "John Doe",
  email: "john@example.com",
  password: "password123",
};

describe("GET /api/users", () => {
  it("returns 200 with empty array when no users", async () => {
    const response = await request(app).get("/api/users");

    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
  });

  it("returns 200 with all users", async () => {
    await request(app).post("/api/users").send(valid_user);
    await request(app)
      .post("/api/users")
      .send({ ...valid_user, email: "jane@example.com", name: "Jane" });

    const response = await request(app).get("/api/users");

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(2);
    expect(response.body[0]).not.toHaveProperty("password");
    expect(response.body[1]).not.toHaveProperty("password");
  });
});

describe("GET /api/users/:id", () => {
  it("returns 200 with the user when found", async () => {
    const create_response = await request(app)
      .post("/api/users")
      .send({ ...valid_user, email: "findme@example.com" });
    const id = create_response.body.id;

    const response = await request(app).get(`/api/users/${id}`);

    expect(response.status).toBe(200);
    expect(response.body.name).toBe("John Doe");
    expect(response.body.id).toBe(id);
    expect(response.body).not.toHaveProperty("password");
  });

  it("returns 404 when user not found", async () => {
    const response = await request(app).get("/api/users/99999");

    expect(response.status).toBe(404);
  });
});

describe("POST /api/users", () => {
  it("returns 201 with created user", async () => {
    const response = await request(app)
      .post("/api/users")
      .send({ ...valid_user, email: "create@example.com" });

    expect(response.status).toBe(201);
    expect(response.body.name).toBe("John Doe");
    expect(response.body.email).toBe("create@example.com");
    expect(response.body.id).toBeDefined();
    expect(response.body).not.toHaveProperty("password");
  });

  it("returns 201 with optional fields", async () => {
    const response = await request(app)
      .post("/api/users")
      .send({
        ...valid_user,
        email: "optional@example.com",
        avatar: "https://example.com/avatar.png",
        bio: "A short bio",
      });

    expect(response.status).toBe(201);
    expect(response.body.avatar).toBe("https://example.com/avatar.png");
    expect(response.body.bio).toBe("A short bio");
  });

  it("returns 409 when email already exists", async () => {
    await request(app)
      .post("/api/users")
      .send({ ...valid_user, email: "dup@example.com" });

    const response = await request(app)
      .post("/api/users")
      .send({ ...valid_user, email: "dup@example.com" });

    expect(response.status).toBe(409);
  });

  it("returns 400 when name is missing", async () => {
    const response = await request(app)
      .post("/api/users")
      .send({ email: "noname@example.com", password: "password123" });

    expect(response.status).toBe(400);
  });

  it("returns 400 for invalid email format", async () => {
    const response = await request(app)
      .post("/api/users")
      .send({ name: "Test", email: "not-an-email", password: "password123" });

    expect(response.status).toBe(400);
  });

  it("returns 400 when password is too short", async () => {
    const response = await request(app)
      .post("/api/users")
      .send({ name: "Test", email: "short@example.com", password: "123" });

    expect(response.status).toBe(400);
  });
});

describe("PUT /api/users/:id", () => {
  it("returns 200 with updated user", async () => {
    const create_response = await request(app)
      .post("/api/users")
      .send({ ...valid_user, email: "update@example.com" });
    const id = create_response.body.id;

    const response = await request(app)
      .put(`/api/users/${id}`)
      .send({ name: "Updated Name", bio: "New bio" });

    expect(response.status).toBe(200);
    expect(response.body.name).toBe("Updated Name");
    expect(response.body.bio).toBe("New bio");
    expect(response.body).not.toHaveProperty("password");
  });

  it("returns 404 when user not found", async () => {
    const response = await request(app)
      .put("/api/users/99999")
      .send({ name: "Ghost" });

    expect(response.status).toBe(404);
  });

  it("returns 400 for invalid data", async () => {
    const create_response = await request(app)
      .post("/api/users")
      .send({ ...valid_user, email: "validate@example.com" });
    const id = create_response.body.id;

    const response = await request(app)
      .put(`/api/users/${id}`)
      .send({ email: "not-valid-email" });

    expect(response.status).toBe(400);
  });
});

describe("DELETE /api/users/:id", () => {
  it("returns 204 on successful deletion", async () => {
    const create_response = await request(app)
      .post("/api/users")
      .send({ ...valid_user, email: "delete@example.com" });
    const id = create_response.body.id;

    const response = await request(app).delete(`/api/users/${id}`);

    expect(response.status).toBe(204);
  });

  it("returns 404 when user not found", async () => {
    const response = await request(app).delete("/api/users/99999");

    expect(response.status).toBe(404);
  });
});
