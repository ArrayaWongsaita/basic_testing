import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";

const app = createApp();

test("GET /tasks should return the seeded task collection", async () => {
  const response = await request(app).get("/tasks").expect(200);

  expect(response.body).toHaveLength(2);
});

test.todo("GET /tasks should return the first task title");
test.todo("GET /tasks should return the second task");
test.todo("GET /tasks should return an array body");
test.todo("GET /tasks should return JSON");
