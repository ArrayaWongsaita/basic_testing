import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/15_repository_integration/playground/app.js";

test("PATCH /tasks/:id should update through the repository", async () => {
  const response = await request(createApp()).patch("/tasks/task-1").send({ completed: true }).expect(200);
  expect(response.body).toMatchObject({ id: "task-1", completed: true });
});
test("PATCH /tasks/:id should update the title", async () => {
  const response = await request(createApp()).patch("/tasks/task-1").send({ title: "Updated" });
  expect(response.body.title).toBe("Updated");
});
test("PATCH /tasks/:id should preserve unrelated fields", async () => {
  const response = await request(createApp()).patch("/tasks/task-1").send({ completed: true });
  expect(response.body.ownerId).toBe("u1");
});
test("PATCH /tasks/:id should return 404 for a missing task", async () => {
  await request(createApp()).patch("/tasks/task-99").send({ completed: true }).expect(404);
});
test("PATCH /tasks/:id should reject an empty patch", async () => {
  await request(createApp()).patch("/tasks/task-1").send({}).expect(400);
});
