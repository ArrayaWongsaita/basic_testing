import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";
import { signToken } from "./auth.js";

test("a member should be forbidden from another user's task", async () => {
  const token = signToken({ id: "u1", role: "member" });
  const response = await request(createApp()).get("/tasks/task-2").set("Authorization", `Bearer ${token}`).expect(403);

  expect(response.body.error).toEqual({ code: "FORBIDDEN", message: "You cannot access this task" });
});

test.todo("a member should be able to read the member's own task");
test.todo("a forbidden response should use JSON");
test.todo("a forbidden response should not be a 401");
test.todo("a member should be forbidden from updating another user's task");
