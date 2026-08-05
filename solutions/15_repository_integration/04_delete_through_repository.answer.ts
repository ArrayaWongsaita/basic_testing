import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/15_repository_integration/playground/app.js";

test("DELETE /tasks/:id should remove through the repository", async () => {
  const response = await request(createApp()).delete("/tasks/task-1").expect(204);
  expect(response.body).toEqual({});
});
test("DELETE /tasks/:id should return an empty body", async () => {
  const response = await request(createApp()).delete("/tasks/task-1");
  expect(response.text).toBe("");
});
test("DELETE /tasks/:id should return 404 after the task is missing", async () => {
  const app = createApp();
  await request(app).delete("/tasks/task-1").expect(204);
  await request(app).delete("/tasks/task-1").expect(404);
});
test("DELETE /tasks/:id should return 404 for an unknown id", async () => {
  await request(createApp()).delete("/tasks/task-99").expect(404);
});
test("DELETE /tasks/:id should use the repository delete operation", async () => {
  const app = createApp();
  await request(app).delete("/tasks/task-2").expect(204);
  const response = await request(app).get("/tasks");
  expect(response.body).toHaveLength(1);
});
