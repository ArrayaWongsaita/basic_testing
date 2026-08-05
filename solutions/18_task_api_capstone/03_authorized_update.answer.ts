import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/18_task_api_capstone/playground/app.js";
import { signToken } from "../../src/18_task_api_capstone/playground/auth.js";

test("a member should update an own task but not another user's task", async () => {
  const app = createApp();
  const token = signToken({ id: "u1", role: "member" });
  const own = await request(app).patch("/tasks/task-1").set("Authorization", `Bearer ${token}`).send({ completed: true }).expect(200);
  const other = await request(app).patch("/tasks/task-2").set("Authorization", `Bearer ${token}`).send({ completed: false }).expect(403);
  expect(own.body.completed).toBe(true);
  expect(other.body.error.code).toBe("FORBIDDEN");
});
test("a member should update an own title", async () => {
  const response = await request(createApp()).patch("/tasks/task-1").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).send({ title: "New title" });
  expect(response.body.title).toBe("New title");
});
test("an admin should update another user's task", async () => {
  await request(createApp()).patch("/tasks/task-2").set("Authorization", `Bearer ${signToken({ id: "admin-1", role: "admin" })}`).send({ completed: false }).expect(200);
});
test("an update should preserve the owner id", async () => {
  const response = await request(createApp()).patch("/tasks/task-1").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).send({ completed: true });
  expect(response.body.ownerId).toBe("u1");
});
test("an empty update should return 400", async () => {
  await request(createApp()).patch("/tasks/task-1").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).send({}).expect(400);
});
