import request from "supertest";
import { expect, test, vi } from "vitest";
import { createApp } from "../../src/17_dependency_boundaries/playground/app.js";
import { signToken } from "../../src/17_dependency_boundaries/playground/auth.js";
import type { TaskRepository } from "../../src/17_dependency_boundaries/playground/repository.js";

test("a mocked repository result should still produce an HTTP response", async () => {
  const repository: TaskRepository = { list: vi.fn(), findById: vi.fn().mockResolvedValue({ id: "task-9", title: "Mocked", completed: false, ownerId: "u1" }), create: vi.fn(), update: vi.fn(), delete: vi.fn() };
  const token = signToken({ id: "u1", role: "member" });
  const response = await request(createApp({ repository })).get("/tasks/task-9").set("Authorization", `Bearer ${token}`).expect(200);
  expect(response.body.title).toBe("Mocked");
});
test("a mocked repository should return the mocked id", async () => {
  const repository: TaskRepository = { list: vi.fn(), findById: vi.fn().mockResolvedValue({ id: "task-8", title: "Eight", completed: false, ownerId: "u1" }), create: vi.fn(), update: vi.fn(), delete: vi.fn() };
  const response = await request(createApp({ repository })).get("/tasks/task-8").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`);
  expect(response.body.id).toBe("task-8");
});
test("a mocked repository should preserve the owner", async () => {
  const task = { id: "task-9", title: "Mocked", completed: false, ownerId: "u1" };
  const repository: TaskRepository = { list: vi.fn(), findById: vi.fn().mockResolvedValue(task), create: vi.fn(), update: vi.fn(), delete: vi.fn() };
  const response = await request(createApp({ repository })).get("/tasks/task-9").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`);
  expect(response.body.ownerId).toBe("u1");
});
test("a mocked repository should still use the real route", async () => {
  const repository: TaskRepository = { list: vi.fn(), findById: vi.fn().mockResolvedValue({ id: "task-9", title: "Mocked", completed: false, ownerId: "u1" }), create: vi.fn(), update: vi.fn(), delete: vi.fn() };
  const response = await request(createApp({ repository })).get("/tasks/task-9").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`);
  expect(response.status).toBe(200);
});
test("a mocked repository should return JSON through HTTP", async () => {
  const repository: TaskRepository = { list: vi.fn(), findById: vi.fn().mockResolvedValue({ id: "task-9", title: "Mocked", completed: false, ownerId: "u1" }), create: vi.fn(), update: vi.fn(), delete: vi.fn() };
  await request(createApp({ repository })).get("/tasks/task-9").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).expect("Content-Type", /json/);
});
