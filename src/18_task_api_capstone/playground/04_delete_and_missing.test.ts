import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";
import { signToken } from "./auth.js";

test("delete should return 204 and a missing task should return the shared 404 envelope", async () => {
  const token = signToken({ id: "u1", role: "member" });
  const app = createApp();
  await request(app).delete("/tasks/task-1").set("Authorization", `Bearer ${token}`).expect(204);
  const missing = await request(app).delete("/tasks/task-99").set("Authorization", `Bearer ${token}`).expect(404);

  expect(missing.body.error.code).toBe("TASK_NOT_FOUND");
});

test.todo("delete should return an empty body");
test.todo("delete should remove the task from later reads");
test.todo("a member should not delete another user's task");
test.todo("an admin should delete another user's task");
