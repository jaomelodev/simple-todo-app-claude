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
  name: "Auth User",
  email: "auth@example.com",
  password: "password123",
};

describe("POST /api/auth/register", () => {
  it("returns 201 with token and user", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send(valid_user);

    expect(response.status).toBe(201);
    expect(response.body.token).toBeDefined();
    expect(response.body.user.name).toBe("Auth User");
    expect(response.body.user.email).toBe("auth@example.com");
    expect(response.body.user.id).toBeDefined();
    expect(response.body.user).not.toHaveProperty("password");
  });

  it("returns 409 when email already exists", async () => {
    await request(app)
      .post("/api/auth/register")
      .send({ ...valid_user, email: "dup-auth@example.com" });

    const response = await request(app)
      .post("/api/auth/register")
      .send({ ...valid_user, email: "dup-auth@example.com" });

    expect(response.status).toBe(409);
    expect(response.body.error).toBeDefined();
  });

  it("returns 400 when name is missing", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({ email: "noname@example.com", password: "password123" });

    expect(response.status).toBe(400);
  });

  it("returns 400 for invalid email format", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({ name: "Test", email: "not-an-email", password: "password123" });

    expect(response.status).toBe(400);
  });

  it("returns 400 when password is too short", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({ name: "Test", email: "short@example.com", password: "123" });

    expect(response.status).toBe(400);
  });
});

describe("POST /api/auth/login", () => {
  it("returns 200 with token and user for valid credentials", async () => {
    await request(app)
      .post("/api/auth/register")
      .send({ ...valid_user, email: "login@example.com" });

    const response = await request(app)
      .post("/api/auth/login")
      .send({ email: "login@example.com", password: "password123" });

    expect(response.status).toBe(200);
    expect(response.body.token).toBeDefined();
    expect(response.body.user.email).toBe("login@example.com");
    expect(response.body.user).not.toHaveProperty("password");
  });

  it("returns 400 for wrong password", async () => {
    await request(app)
      .post("/api/auth/register")
      .send({ ...valid_user, email: "wrongpw@example.com" });

    const response = await request(app)
      .post("/api/auth/login")
      .send({ email: "wrongpw@example.com", password: "wrongpassword" });

    expect(response.status).toBe(400);
    expect(response.body.error).toBeDefined();
  });

  it("returns 400 for non-existent email", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({ email: "nobody@example.com", password: "password123" });

    expect(response.status).toBe(400);
    expect(response.body.error).toBeDefined();
  });

  it("returns 400 for invalid email format", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({ email: "not-an-email", password: "password123" });

    expect(response.status).toBe(400);
  });

  it("returns 400 when password is missing", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({ email: "test@example.com" });

    expect(response.status).toBe(400);
  });
});

describe("Auth flow end-to-end", () => {
  it("registers and then logs in with the same credentials", async () => {
    const register_response = await request(app)
      .post("/api/auth/register")
      .send({ ...valid_user, email: "e2e@example.com" });

    expect(register_response.status).toBe(201);

    const login_response = await request(app)
      .post("/api/auth/login")
      .send({ email: "e2e@example.com", password: "password123" });

    expect(login_response.status).toBe(200);
    expect(login_response.body.user.email).toBe("e2e@example.com");
    expect(login_response.body.token).toBeDefined();
  });
});
