import request from "supertest";
import app from "../../../app";
import { run_migrations, close_db } from "../../../shared/db";

beforeAll(async () => {
  await run_migrations();
});

afterAll(async () => {
  await close_db();
});

describe("GET /api/todos", () => {
  it("returns 200 with empty array when no todos", async () => {
    const response = await request(app).get("/api/todos");

    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
  });

  it("returns 200 with all todos", async () => {
    await request(app).post("/api/todos").send({ title: "First" });
    await request(app).post("/api/todos").send({ title: "Second" });

    const response = await request(app).get("/api/todos");

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(2);
    expect(response.body[0].title).toBe("First");
    expect(response.body[1].title).toBe("Second");
  });
});

describe("GET /api/todos/:id", () => {
  it("returns 200 with the todo when found", async () => {
    const create_response = await request(app)
      .post("/api/todos")
      .send({ title: "Find me" });
    const id = create_response.body.id;

    const response = await request(app).get(`/api/todos/${id}`);

    expect(response.status).toBe(200);
    expect(response.body.title).toBe("Find me");
    expect(response.body.id).toBe(id);
  });

  it("returns 404 when todo not found", async () => {
    const response = await request(app).get("/api/todos/99999");

    expect(response.status).toBe(404);
  });
});

describe("POST /api/todos", () => {
  it("returns 201 with created todo and default status 'pending'", async () => {
    const response = await request(app)
      .post("/api/todos")
      .send({ title: "New todo", description: "A description" });

    expect(response.status).toBe(201);
    expect(response.body.title).toBe("New todo");
    expect(response.body.description).toBe("A description");
    expect(response.body.status).toBe("pending");
    expect(response.body.completed).toBe(false);
    expect(response.body.id).toBeDefined();
  });

  it("returns 201 with specified status", async () => {
    const response = await request(app)
      .post("/api/todos")
      .send({ title: "In progress todo", status: "in_progress" });

    expect(response.status).toBe(201);
    expect(response.body.status).toBe("in_progress");
  });

  it("returns 400 when title is missing", async () => {
    const response = await request(app)
      .post("/api/todos")
      .send({ description: "No title" });

    expect(response.status).toBe(400);
  });

  it("returns 400 for invalid status value", async () => {
    const response = await request(app)
      .post("/api/todos")
      .send({ title: "Bad status", status: "invalid" });

    expect(response.status).toBe(400);
  });
});

describe("PUT /api/todos/:id", () => {
  it("returns 200 with updated todo", async () => {
    const create_response = await request(app)
      .post("/api/todos")
      .send({ title: "Original" });
    const id = create_response.body.id;

    const response = await request(app)
      .put(`/api/todos/${id}`)
      .send({ title: "Updated", description: "New desc" });

    expect(response.status).toBe(200);
    expect(response.body.title).toBe("Updated");
    expect(response.body.description).toBe("New desc");
  });

  it("returns 200 when updating status field", async () => {
    const create_response = await request(app)
      .post("/api/todos")
      .send({ title: "Status test" });
    const id = create_response.body.id;

    const response = await request(app)
      .put(`/api/todos/${id}`)
      .send({ status: "done" });

    expect(response.status).toBe(200);
    expect(response.body.status).toBe("done");
  });

  it("returns 404 when todo not found", async () => {
    const response = await request(app)
      .put("/api/todos/99999")
      .send({ title: "Ghost" });

    expect(response.status).toBe(404);
  });

  it("returns 400 for invalid data", async () => {
    const create_response = await request(app)
      .post("/api/todos")
      .send({ title: "Validate me" });
    const id = create_response.body.id;

    const response = await request(app)
      .put(`/api/todos/${id}`)
      .send({ status: "invalid" });

    expect(response.status).toBe(400);
  });
});

describe("DELETE /api/todos/:id", () => {
  it("returns 204 on successful deletion", async () => {
    const create_response = await request(app)
      .post("/api/todos")
      .send({ title: "Delete me" });
    const id = create_response.body.id;

    const response = await request(app).delete(`/api/todos/${id}`);

    expect(response.status).toBe(204);
  });

  it("returns 404 when todo not found", async () => {
    const response = await request(app).delete("/api/todos/99999");

    expect(response.status).toBe(404);
  });
});
