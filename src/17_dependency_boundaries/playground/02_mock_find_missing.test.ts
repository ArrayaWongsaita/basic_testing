import request from "supertest";
import { expect, test, vi } from "vitest";
import { createApp } from "./app.js";
import { signToken } from "./auth.js";
import type { TaskRepository } from "./repository.js";

test("a mocked missing repository result should map to 404", async () => {
  const repository: TaskRepository = {
    list: vi.fn(),
    findById: vi.fn().mockResolvedValue(null),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  };
  const token = signToken({ id: "u1", role: "member" });
  const response = await request(createApp({ repository })).get("/tasks/task-9").set("Authorization", `Bearer ${token}`).expect(404);

  expect(response.body.error.code).toBe("TASK_NOT_FOUND");
});

test.todo("a missing mocked task should return the shared error envelope");
test.todo("a missing mocked task should not return 500");
test.todo("a missing mocked task should use the requested id");
test.todo("a missing mocked task should still pass through authentication");
