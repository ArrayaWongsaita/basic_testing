import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/13_http_requests/playground/app.js";

const app = createApp();

test("GET /tasks should return the seeded task collection", async () => {
  const response = await request(app).get("/tasks").expect(200);
  expect(response.body).toHaveLength(2);
});
test("GET /tasks should return the first task title", async () => {
  const response = await request(app).get("/tasks");
  expect(response.body[0].title).toBe("Read the brief");
});
test("GET /tasks should return the second task", async () => {
  const response = await request(app).get("/tasks");
  expect(response.body[1]).toMatchObject({ id: "task-2", completed: true });
});
test("GET /tasks should return an array body", async () => {
  const response = await request(app).get("/tasks");
  expect(Array.isArray(response.body)).toBe(true);
});
test("GET /tasks should return JSON", async () => {
  await request(app).get("/tasks").expect("Content-Type", /json/);
});
