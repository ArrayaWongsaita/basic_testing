import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/13_http_requests/playground/app.js";

const app = createApp();

test("GET /tasks?completed=true should filter completed tasks", async () => {
  const response = await request(app).get("/tasks").query({ completed: true }).expect(200);
  expect(response.body).toEqual([{ id: "task-2", title: "Write the test", completed: true, ownerId: "u2" }]);
});
test("GET /tasks?completed=false should return incomplete tasks", async () => {
  const response = await request(app).get("/tasks").query({ completed: false });
  expect(response.body).toHaveLength(1);
  expect(response.body[0].completed).toBe(false);
});
test("GET /tasks should return all tasks without a filter", async () => {
  const response = await request(app).get("/tasks");
  expect(response.body).toHaveLength(2);
});
test("GET /tasks should preserve task order after filtering", async () => {
  const response = await request(app).get("/tasks").query({ completed: false });
  expect(response.body[0].id).toBe("task-1");
});
test("GET /tasks should return an array for a query request", async () => {
  const response = await request(app).get("/tasks").query({ completed: true });
  expect(Array.isArray(response.body)).toBe(true);
});
