import request from "supertest";
import { expect, test, vi } from "vitest";
import { createApp } from "./app.js";
import { signToken } from "./auth.js";
import type { TaskRepository } from "./repository.js";

test("a rejected repository lookup should map to 500", async () => {
  const repository: TaskRepository = {
    list: vi.fn(),
    findById: vi.fn().mockRejectedValue(new Error("database unavailable")),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  };
  const token = signToken({ id: "u1", role: "member" });
  const response = await request(createApp({ repository })).get("/tasks/task-9").set("Authorization", `Bearer ${token}`).expect(500);

  expect(response.body.error.code).toBe("DEPENDENCY_UNAVAILABLE");
});

test.todo("a rejected repository lookup should not expose the internal message");
test.todo("a rejected repository lookup should return JSON");
test.todo("a rejected repository lookup should preserve the HTTP boundary");
test.todo("a rejected repository lookup should not become 404");
