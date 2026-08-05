import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/18_task_api_capstone/playground/app.js";
import { signToken } from "../../src/18_task_api_capstone/playground/auth.js";

test("delete should return 204 and a missing task should return the shared 404 envelope", async () => {
  const token = signToken({ id: "u1", role: "member" });
  const app = createApp();
  await request(app).delete("/tasks/task-1").set("Authorization", `Bearer ${token}`).expect(204);
  const missing = await request(app).delete("/tasks/task-99").set("Authorization", `Bearer ${token}`).expect(404);
  expect(missing.body.error.code).toBe("TASK_NOT_FOUND");
});
test("delete should return an empty body", async () => {
  const response = await request(createApp()).delete("/tasks/task-1").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`);
  expect(response.text).toBe("");
});
test("delete should remove the task from later reads", async () => {
  const app = createApp();
  const token = `Bearer ${signToken({ id: "u1", role: "member" })}`;
  await request(app).delete("/tasks/task-1").set("Authorization", token);
  await request(app).get("/tasks/task-1").set("Authorization", token).expect(404);
});
test("a member should not delete another user's task", async () => {
  await request(createApp()).delete("/tasks/task-2").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).expect(403);
});
test("an admin should delete another user's task", async () => {
  await request(createApp()).delete("/tasks/task-2").set("Authorization", `Bearer ${signToken({ id: "admin-1", role: "admin" })}`).expect(204);
});
