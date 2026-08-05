import request from "supertest";
import { afterEach, expect, test, vi } from "vitest";
import { createApp } from "./app.js";
import { signToken } from "./auth.js";
import { InMemoryTaskRepository } from "./repository.js";

afterEach(() => vi.restoreAllMocks());

test("a repository delete method can be spied on through HTTP", async () => {
  const repository = new InMemoryTaskRepository();
  const deleteSpy = vi.spyOn(repository, "delete");
  const token = signToken({ id: "u1", role: "member" });

  await request(createApp({ repository })).delete("/tasks/task-1").set("Authorization", `Bearer ${token}`).expect(204);

  expect(deleteSpy).toHaveBeenCalledWith("task-1");
});

test.todo("the delete spy should preserve the real delete behavior");
test.todo("the delete spy should be restored after the test");
test.todo("a member should not delete another user's task");
test.todo("the delete interaction should still return 204");
