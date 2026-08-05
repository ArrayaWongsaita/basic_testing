import request from "supertest";
import { expect, test, vi } from "vitest";
import { createApp } from "../../src/18_task_api_capstone/playground/app.js";
import { signToken } from "../../src/18_task_api_capstone/playground/auth.js";
import type { TaskRepository } from "../../src/18_task_api_capstone/playground/repository.js";

function failingRepository(): TaskRepository {
  return { list: vi.fn().mockRejectedValue(new Error("database unavailable")), findById: vi.fn(), create: vi.fn(), update: vi.fn(), delete: vi.fn() };
}

test("a repository failure should map to a stable 500 response", async () => {
  const response = await request(createApp({ repository: failingRepository() })).get("/tasks").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).expect(500);
  expect(response.body).toEqual({ error: { code: "DEPENDENCY_UNAVAILABLE", message: "A dependency is unavailable" } });
});
test("a repository failure should not expose the internal error", async () => {
  const response = await request(createApp({ repository: failingRepository() })).get("/tasks").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`);
  expect(response.body.error.message).not.toContain("database");
});
test("a repository failure should return JSON", async () => {
  await request(createApp({ repository: failingRepository() })).get("/tasks").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).expect("Content-Type", /json/);
});
test("a repository failure should not become 404", async () => {
  const response = await request(createApp({ repository: failingRepository() })).get("/tasks").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`);
  expect(response.status).not.toBe(404);
});
test("a healthy repository should still return 200", async () => {
  await request(createApp()).get("/tasks").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).expect(200);
});
