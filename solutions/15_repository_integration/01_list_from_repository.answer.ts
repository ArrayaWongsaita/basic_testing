import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/15_repository_integration/playground/app.js";

test("GET /tasks should read seeded data through the repository", async () => {
  const response = await request(createApp()).get("/tasks").expect(200);
  expect(response.body).toHaveLength(2);
});
test("GET /tasks should return the repository's first task", async () => {
  const response = await request(createApp()).get("/tasks");
  expect(response.body[0]).toMatchObject({ id: "task-1", ownerId: "u1" });
});
test("GET /tasks should preserve repository order", async () => {
  const response = await request(createApp()).get("/tasks");
  expect(response.body.map((task: { id: string }) => task.id)).toEqual(["task-1", "task-2"]);
});
test("GET /tasks should return a JSON array", async () => {
  const response = await request(createApp()).get("/tasks");
  expect(Array.isArray(response.body)).toBe(true);
});
test("GET /tasks should use a fresh repository instance", async () => {
  const first = createApp();
  await request(first).delete("/tasks/task-1").expect(204);
  const second = await request(createApp()).get("/tasks");
  expect(second.body).toHaveLength(2);
});
