import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";

test("GET /tasks should read seeded data through the repository", async () => {
  const response = await request(createApp()).get("/tasks").expect(200);

  expect(response.body).toHaveLength(2);
});

test.todo("GET /tasks should return the repository's first task");
test.todo("GET /tasks should preserve repository order");
test.todo("GET /tasks should return a JSON array");
test.todo("GET /tasks should use a fresh repository instance");
