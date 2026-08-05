import request from "supertest";
import { expect, test, vi } from "vitest";
import { createApp } from "../../src/17_dependency_boundaries/playground/app.js";
import { signToken } from "../../src/17_dependency_boundaries/playground/auth.js";
import type { TaskRepository } from "../../src/17_dependency_boundaries/playground/repository.js";

test("the repository create call should receive the JWT owner through HTTP", async () => {
  const create = vi.fn().mockResolvedValue({ id: "task-9", title: "Created", completed: false, ownerId: "u1" });
  const repository: TaskRepository = { list: vi.fn(), findById: vi.fn(), create, update: vi.fn(), delete: vi.fn() };
  await request(createApp({ repository })).post("/tasks").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).send({ title: "Created", ownerId: "u2" }).expect(201);
  expect(create).toHaveBeenCalledWith({ title: "Created", completed: false, ownerId: "u1" });
});
test("the repository create call should receive completed true", async () => {
  const create = vi.fn().mockResolvedValue({ id: "task-9", title: "Done", completed: true, ownerId: "u1" });
  const repository: TaskRepository = { list: vi.fn(), findById: vi.fn(), create, update: vi.fn(), delete: vi.fn() };
  await request(createApp({ repository })).post("/tasks").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).send({ title: "Done", completed: true });
  expect(create).toHaveBeenCalledWith({ title: "Done", completed: true, ownerId: "u1" });
});
test("the repository create call should receive a trimmed title", async () => {
  const create = vi.fn().mockResolvedValue({ id: "task-9", title: "Trimmed", completed: false, ownerId: "u1" });
  const repository: TaskRepository = { list: vi.fn(), findById: vi.fn(), create, update: vi.fn(), delete: vi.fn() };
  await request(createApp({ repository })).post("/tasks").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).send({ title: "  Trimmed  " });
  expect(create).toHaveBeenCalledWith({ title: "Trimmed", completed: false, ownerId: "u1" });
});
test("the repository create call should not trust a body owner id", async () => {
  const create = vi.fn().mockResolvedValue({ id: "task-9", title: "Owned", completed: false, ownerId: "u1" });
  const repository: TaskRepository = { list: vi.fn(), findById: vi.fn(), create, update: vi.fn(), delete: vi.fn() };
  await request(createApp({ repository })).post("/tasks").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).send({ title: "Owned", ownerId: "u2" });
  expect(create.mock.calls[0]?.[0]).toMatchObject({ ownerId: "u1" });
});
test("the repository create result should become the response body", async () => {
  const task = { id: "task-9", title: "Result", completed: false, ownerId: "u1" };
  const repository: TaskRepository = { list: vi.fn(), findById: vi.fn(), create: vi.fn().mockResolvedValue(task), update: vi.fn(), delete: vi.fn() };
  const response = await request(createApp({ repository })).post("/tasks").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).send({ title: "Result" });
  expect(response.body).toEqual(task);
});
