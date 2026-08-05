import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";
import { signToken } from "./auth.js";

test("an admin should access all tasks and own a new task", async () => {
  const token = signToken({ id: "admin-1", role: "admin" });
  const app = createApp();
  const list = await request(app).get("/tasks").set("Authorization", `Bearer ${token}`).expect(200);
  const created = await request(app)
    .post("/tasks")
    .set("Authorization", `Bearer ${token}`)
    .send({ title: "Admin task", ownerId: "u1" })
    .expect(201);

  expect(list.body).toHaveLength(2);
  expect(created.body.ownerId).toBe("admin-1");
});

test.todo("an admin should see the member tasks");
test.todo("an admin should read another user's task");
test.todo("an admin should update another user's task");
test.todo("an admin should delete another user's task");
