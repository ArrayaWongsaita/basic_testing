import request from "supertest";
import { expect, test, vi } from "vitest";
import { createApp } from "./app.js";
import { signToken } from "./auth.js";
import type { TaskRepository } from "./repository.js";

test("the repository create call should receive the JWT owner through HTTP", async () => {
  const create = vi.fn().mockResolvedValue({ id: "task-9", title: "Created", completed: false, ownerId: "u1" });
  const repository: TaskRepository = { list: vi.fn(), findById: vi.fn(), create, update: vi.fn(), delete: vi.fn() };
  const token = signToken({ id: "u1", role: "member" });

  await request(createApp({ repository })).post("/tasks").set("Authorization", `Bearer ${token}`).send({ title: "Created", ownerId: "u2" }).expect(201);

  expect(create).toHaveBeenCalledWith({ title: "Created", completed: false, ownerId: "u1" });
});

test.todo("the repository create call should receive completed true");
test.todo("the repository create call should receive a trimmed title");
test.todo("the repository create call should not trust a body owner id");
test.todo("the repository create result should become the response body");
