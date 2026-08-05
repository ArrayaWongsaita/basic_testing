import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/15_repository_integration/playground/app.js";

test("POST /tasks should create through the repository", async () => {
  const response = await request(createApp()).post("/tasks").send({ title: "Persist this" }).expect(201);
  expect(response.body).toMatchObject({ id: "task-3", title: "Persist this", completed: false });
});
test("POST /tasks should preserve completed true", async () => {
  const response = await request(createApp()).post("/tasks").send({ title: "Done", completed: true });
  expect(response.body.completed).toBe(true);
});
test("POST /tasks should preserve the owner id", async () => {
  const response = await request(createApp()).post("/tasks").send({ title: "Owned", ownerId: "u2" });
  expect(response.body.ownerId).toBe("u2");
});
test("POST /tasks should return a Location header", async () => {
  const response = await request(createApp()).post("/tasks").send({ title: "Location" });
  expect(response.headers.location).toBe(`/tasks/${response.body.id}`);
});
test("POST /tasks should reject an invalid title", async () => {
  await request(createApp()).post("/tasks").send({ title: " " }).expect(400);
});
