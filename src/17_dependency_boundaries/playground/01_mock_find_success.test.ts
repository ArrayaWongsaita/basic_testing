import request from "supertest";
import { expect, test, vi } from "vitest";
import { createApp } from "./app.js";
import { signToken } from "./auth.js";
import type { TaskRepository } from "./repository.js";

test("a mocked repository result should still produce an HTTP response", async () => {
  const repository: TaskRepository = {
    list: vi.fn(),
    findById: vi.fn().mockResolvedValue({ id: "task-9", title: "Mocked", completed: false, ownerId: "u1" }),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  };
  const token = signToken({ id: "u1", role: "member" });
  const response = await request(createApp({ repository })).get("/tasks/task-9").set("Authorization", `Bearer ${token}`).expect(200);

  expect(response.body.title).toBe("Mocked");
});

test.todo("a mocked repository should return the mocked id");
test.todo("a mocked repository should preserve the owner");
test.todo("a mocked repository should still use the real route");
test.todo("a mocked repository should return JSON through HTTP");
