import request from "supertest";
import { afterEach, expect, test, vi } from "vitest";
import { createApp } from "../../src/17_dependency_boundaries/playground/app.js";
import { signToken } from "../../src/17_dependency_boundaries/playground/auth.js";
import { InMemoryTaskRepository } from "../../src/17_dependency_boundaries/playground/repository.js";

afterEach(() => vi.restoreAllMocks());

test("a repository delete method can be spied on through HTTP", async () => {
  const repository = new InMemoryTaskRepository();
  const deleteSpy = vi.spyOn(repository, "delete");
  await request(createApp({ repository })).delete("/tasks/task-1").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).expect(204);
  expect(deleteSpy).toHaveBeenCalledWith("task-1");
});
test("the delete spy should preserve the real delete behavior", async () => {
  const repository = new InMemoryTaskRepository();
  vi.spyOn(repository, "delete");
  const app = createApp({ repository });
  await request(app).delete("/tasks/task-1").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`);
  await request(app).get("/tasks/task-1").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).expect(404);
});
test("the delete spy should be restored after the test", async () => {
  const repository = new InMemoryTaskRepository();
  const spy = vi.spyOn(repository, "delete");
  spy.mockRestore();
  expect(vi.isMockFunction(repository.delete)).toBe(false);
});
test("a member should not delete another user's task", async () => {
  await request(createApp()).delete("/tasks/task-2").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).expect(403);
});
test("the delete interaction should still return 204", async () => {
  await request(createApp()).delete("/tasks/task-1").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).expect(204);
});
