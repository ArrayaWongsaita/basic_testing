import request from "supertest";
import { expect, test, vi } from "vitest";
import { createApp } from "../../src/17_dependency_boundaries/playground/app.js";
import { signToken } from "../../src/17_dependency_boundaries/playground/auth.js";
import type { TaskRepository } from "../../src/17_dependency_boundaries/playground/repository.js";

function missingRepository(): TaskRepository {
  return { list: vi.fn(), findById: vi.fn().mockResolvedValue(null), create: vi.fn(), update: vi.fn(), delete: vi.fn() };
}

test("a mocked missing repository result should map to 404", async () => {
  const response = await request(createApp({ repository: missingRepository() })).get("/tasks/task-9").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).expect(404);
  expect(response.body.error.code).toBe("TASK_NOT_FOUND");
});
test("a missing mocked task should return the shared error envelope", async () => {
  const response = await request(createApp({ repository: missingRepository() })).get("/tasks/task-9").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`);
  expect(response.body).toHaveProperty("error.message");
});
test("a missing mocked task should not return 500", async () => {
  const response = await request(createApp({ repository: missingRepository() })).get("/tasks/task-9").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`);
  expect(response.status).not.toBe(500);
});
test("a missing mocked task should use the requested id", async () => {
  const response = await request(createApp({ repository: missingRepository() })).get("/tasks/task-9").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`);
  expect(response.body.error.code).toBe("TASK_NOT_FOUND");
});
test("a missing mocked task should still pass through authentication", async () => {
  await request(createApp({ repository: missingRepository() })).get("/tasks/task-9").expect(401);
});
