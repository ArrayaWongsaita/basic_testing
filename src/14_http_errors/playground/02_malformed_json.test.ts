import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";

test("malformed JSON should return a validation error", async () => {
  const response = await request(createApp())
    .post("/tasks")
    .set("Content-Type", "application/json")
    .send("{\"title\":")
    .expect(400);

  expect(response.body.error.code).toBe("VALIDATION_ERROR");
});

test.todo("malformed JSON should return JSON");
test.todo("malformed JSON should not reach the route handler");
test.todo("malformed JSON should include a stable error message");
test.todo("malformed JSON should not return a success status");
