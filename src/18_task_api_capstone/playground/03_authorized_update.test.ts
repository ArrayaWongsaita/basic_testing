import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";
import { signToken } from "./auth.js";

test("a member should update an own task but not another user's task", async () => {
  const app = createApp();
  const token = signToken({ id: "u1", role: "member" });
  const own = await request(app).patch("/tasks/task-1").set("Authorization", `Bearer ${token}`).send({ completed: true }).expect(200);
  const other = await request(app).patch("/tasks/task-2").set("Authorization", `Bearer ${token}`).send({ completed: false }).expect(403);

  expect(own.body.completed).toBe(true);
  expect(other.body.error.code).toBe("FORBIDDEN");
});

test.todo("a member should update an own title");
test.todo("an admin should update another user's task");
test.todo("an update should preserve the owner id");
test.todo("an empty update should return 400");
