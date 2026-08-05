import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/16_jwt_auth/playground/app.js";
import { signToken } from "../../src/16_jwt_auth/playground/auth.js";

test("an admin should access all tasks and own a new task", async () => {
  const token = signToken({ id: "admin-1", role: "admin" });
  const app = createApp();
  const list = await request(app).get("/tasks").set("Authorization", `Bearer ${token}`).expect(200);
  const created = await request(app).post("/tasks").set("Authorization", `Bearer ${token}`).send({ title: "Admin task", ownerId: "u1" }).expect(201);
  expect(list.body).toHaveLength(2);
  expect(created.body.ownerId).toBe("admin-1");
});
test("an admin should see the member tasks", async () => {
  const token = signToken({ id: "admin-1", role: "admin" });
  const response = await request(createApp()).get("/tasks").set("Authorization", `Bearer ${token}`);
  expect(response.body).toHaveLength(2);
});
test("an admin should read another user's task", async () => {
  const token = signToken({ id: "admin-1", role: "admin" });
  await request(createApp()).get("/tasks/task-2").set("Authorization", `Bearer ${token}`).expect(200);
});
test("an admin should update another user's task", async () => {
  const token = signToken({ id: "admin-1", role: "admin" });
  await request(createApp()).patch("/tasks/task-2").set("Authorization", `Bearer ${token}`).send({ completed: false }).expect(200);
});
test("an admin should delete another user's task", async () => {
  const token = signToken({ id: "admin-1", role: "admin" });
  await request(createApp()).delete("/tasks/task-2").set("Authorization", `Bearer ${token}`).expect(204);
});
