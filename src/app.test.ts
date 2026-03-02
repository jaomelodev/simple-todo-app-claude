import request from "supertest";
import app from "./app";

describe("GET /", () => {
  it("should return hello world message", async () => {
    const response = await request(app).get("/");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: "Hello World" });
  });

  it("should return json content type", async () => {
    const response = await request(app).get("/");

    expect(response.headers["content-type"]).toMatch(/json/);
  });
});
