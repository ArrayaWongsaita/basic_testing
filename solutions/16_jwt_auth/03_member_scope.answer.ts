import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/16_jwt_auth/playground/app.js";
import { signToken } from "../../src/16_jwt_auth/playground/auth.js";

test("a member should receive only the member's tasks", async () => {
  const token = signToken({ id: "u1", role: "member" });
  const response = await request(createApp()).get("/tasks").set("Authorization", `Bearer ${token}`).expect(200);
  expect(response.body).toEqual([{ id: "task-1", title: "Read the brief", completed: false, ownerId: "u1" }]);
});
test("a member should not receive another user's task", async () => {
  const token = signToken({ id: "u1", role: "member" });
  const response = await request(createApp()).get("/tasks").set("Authorization", `Bearer ${token}`);
  expect(response.body).not.toContainEqual(expect.objectContaining({ ownerId: "u2" }));
});
test("a member should receive a JSON array", async () => {
  const token = signToken({ id: "u1", role: "member" });
  const response = await request(createApp()).get("/tasks").set("Authorization", `Bearer ${token}`);
  expect(Array.isArray(response.body)).toBe(true);
});
test("a member should keep the task owner id", async () => {
  const token = signToken({ id: "u1", role: "member" });
  const response = await request(createApp()).get("/tasks").set("Authorization", `Bearer ${token}`);
  expect(response.body[0].ownerId).toBe("u1");
});
test("a member should be authenticated through the JWT subject", async () => {
  const token = signToken({ id: "u2", role: "member" });
  const response = await request(createApp()).get("/tasks").set("Authorization", `Bearer ${token}`);
  expect(response.body[0].ownerId).toBe("u2");
});
