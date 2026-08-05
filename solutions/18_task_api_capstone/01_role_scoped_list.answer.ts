import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/18_task_api_capstone/playground/app.js";
import { signToken } from "../../src/18_task_api_capstone/playground/auth.js";

test("the capstone should scope member lists and expose all admin tasks", async () => {
  const app = createApp();
  const member = await request(app).get("/tasks").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).expect(200);
  const admin = await request(app).get("/tasks").set("Authorization", `Bearer ${signToken({ id: "admin-1", role: "admin" })}`).expect(200);
  expect(member.body).toHaveLength(1);
  expect(admin.body).toHaveLength(2);
});
test("a member list should contain only the member owner id", async () => {
  const response = await request(createApp()).get("/tasks").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`);
  expect(response.body[0].ownerId).toBe("u1");
});
test("an admin list should include both owners", async () => {
  const response = await request(createApp()).get("/tasks").set("Authorization", `Bearer ${signToken({ id: "admin-1", role: "admin" })}`);
  expect(response.body.map((task: { ownerId: string }) => task.ownerId)).toEqual(["u1", "u2"]);
});
test("both role-scoped lists should return JSON", async () => {
  await request(createApp()).get("/tasks").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).expect("Content-Type", /json/);
});
test("a missing token should still return 401", async () => {
  await request(createApp()).get("/tasks").expect(401);
});
