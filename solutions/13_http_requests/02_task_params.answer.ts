import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/13_http_requests/playground/app.js";

const app = createApp();

test("GET /tasks/:id should select a task by path param", async () => {
  const response = await request(app).get("/tasks/task-1").expect(200);
  expect(response.body).toMatchObject({ id: "task-1", title: "Read the brief" });
});
test("GET /tasks/:id should select the second task", async () => {
  const response = await request(app).get("/tasks/task-2");
  expect(response.body.id).toBe("task-2");
});
test("GET /tasks/:id should return the requested id", async () => {
  const response = await request(app).get("/tasks/task-1");
  expect(response.body.id).toBe("task-1");
});
test("GET /tasks/:id should return 404 for a missing task", async () => {
  await request(app).get("/tasks/task-99").expect(404);
});
test("GET /tasks/:id should return a task object", async () => {
  const response = await request(app).get("/tasks/task-1");
  expect(response.body).toHaveProperty("title");
});
