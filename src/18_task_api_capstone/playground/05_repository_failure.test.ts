import request from "supertest";
import { expect, test, vi } from "vitest";
import { createApp } from "./app.js";
import { signToken } from "./auth.js";
import type { TaskRepository } from "./repository.js";

test("a repository failure should map to a stable 500 response", async () => {
  const repository: TaskRepository = {
    list: vi.fn().mockRejectedValue(new Error("database unavailable")),
    findById: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  };
  const response = await request(createApp({ repository }))
    .get("/tasks")
    .set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`)
    .expect(500);

  expect(response.body).toEqual({ error: { code: "DEPENDENCY_UNAVAILABLE", message: "A dependency is unavailable" } });
});

test.todo("a repository failure should not expose the internal error");
test.todo("a repository failure should return JSON");
test.todo("a repository failure should not become 404");
test.todo("a healthy repository should still return 200");
