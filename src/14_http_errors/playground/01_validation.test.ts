import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";

test("POST /tasks should reject a missing title", async () => {
  const response = await request(createApp()).post("/tasks").send({ completed: false }).expect(400);

  expect(response.body.error.code).toBe("VALIDATION_ERROR");
});

test.todo("POST /tasks should reject a blank title");
test.todo("POST /tasks should include a readable validation message");
test.todo("POST /tasks should not return a task for invalid input");
test.todo("POST /tasks should return JSON for validation failure");
