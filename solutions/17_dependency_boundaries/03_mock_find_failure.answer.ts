import request from "supertest";
import { expect, test, vi } from "vitest";
import { createApp } from "../../src/17_dependency_boundaries/playground/app.js";
import { signToken } from "../../src/17_dependency_boundaries/playground/auth.js";
import type { TaskRepository } from "../../src/17_dependency_boundaries/playground/repository.js";

function failingRepository(): TaskRepository {
  return { list: vi.fn(), findById: vi.fn().mockRejectedValue(new Error("database unavailable")), create: vi.fn(), update: vi.fn(), delete: vi.fn() };
}

test("a rejected repository lookup should map to 500", async () => {
  const response = await request(createApp({ repository: failingRepository() })).get("/tasks/task-9").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).expect(500);
  expect(response.body.error.code).toBe("DEPENDENCY_UNAVAILABLE");
});
test("a rejected repository lookup should not expose the internal message", async () => {
  const response = await request(createApp({ repository: failingRepository() })).get("/tasks/task-9").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`);
  expect(response.body.error.message).not.toContain("database");
});
test("a rejected repository lookup should return JSON", async () => {
  await request(createApp({ repository: failingRepository() })).get("/tasks/task-9").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).expect("Content-Type", /json/);
});
test("a rejected repository lookup should preserve the HTTP boundary", async () => {
  const response = await request(createApp({ repository: failingRepository() })).get("/tasks/task-9").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`);
  expect(response.status).toBe(500);
});
test("a rejected repository lookup should not become 404", async () => {
  const response = await request(createApp({ repository: failingRepository() })).get("/tasks/task-9").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`);
  expect(response.status).not.toBe(404);
});
