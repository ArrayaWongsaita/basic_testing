import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";
import { signToken } from "./auth.js";

test("a member should receive only the member's tasks", async () => {
  const token = signToken({ id: "u1", role: "member" });
  const response = await request(createApp()).get("/tasks").set("Authorization", `Bearer ${token}`).expect(200);

  expect(response.body).toEqual([{ id: "task-1", title: "Read the brief", completed: false, ownerId: "u1" }]);
});

test.todo("a member should not receive another user's task");
test.todo("a member should receive a JSON array");
test.todo("a member should keep the task owner id");
test.todo("a member should be authenticated through the JWT subject");
