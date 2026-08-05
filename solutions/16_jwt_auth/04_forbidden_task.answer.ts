import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/16_jwt_auth/playground/app.js";
import { signToken } from "../../src/16_jwt_auth/playground/auth.js";

test("a member should be forbidden from another user's task", async () => {
  const token = signToken({ id: "u1", role: "member" });
  const response = await request(createApp()).get("/tasks/task-2").set("Authorization", `Bearer ${token}`).expect(403);
  expect(response.body.error).toEqual({ code: "FORBIDDEN", message: "You cannot access this task" });
});
test("a member should be able to read the member's own task", async () => {
  const token = signToken({ id: "u1", role: "member" });
  await request(createApp()).get("/tasks/task-1").set("Authorization", `Bearer ${token}`).expect(200);
});
test("a forbidden response should use JSON", async () => {
  const token = signToken({ id: "u1", role: "member" });
  await request(createApp()).get("/tasks/task-2").set("Authorization", `Bearer ${token}`).expect("Content-Type", /json/);
});
test("a forbidden response should not be a 401", async () => {
  const token = signToken({ id: "u1", role: "member" });
  const response = await request(createApp()).get("/tasks/task-2").set("Authorization", `Bearer ${token}`);
  expect(response.status).not.toBe(401);
});
test("a member should be forbidden from updating another user's task", async () => {
  const token = signToken({ id: "u1", role: "member" });
  await request(createApp()).patch("/tasks/task-2").set("Authorization", `Bearer ${token}`).send({ completed: false }).expect(403);
});
