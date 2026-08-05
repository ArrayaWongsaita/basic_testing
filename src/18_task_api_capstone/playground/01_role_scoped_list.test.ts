import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";
import { signToken } from "./auth.js";

test("the capstone should scope member lists and expose all admin tasks", async () => {
  const app = createApp();
  const member = await request(app).get("/tasks").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).expect(200);
  const admin = await request(app).get("/tasks").set("Authorization", `Bearer ${signToken({ id: "admin-1", role: "admin" })}`).expect(200);

  expect(member.body).toHaveLength(1);
  expect(admin.body).toHaveLength(2);
});

test.todo("a member list should contain only the member owner id");
test.todo("an admin list should include both owners");
test.todo("both role-scoped lists should return JSON");
test.todo("a missing token should still return 401");
