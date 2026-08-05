import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";

test("validation middleware should stop the success response", async () => {
  const response = await request(createApp()).post("/tasks").send({ title: "  " }).expect(400);

  expect(response.body).toEqual({
    error: { code: "VALIDATION_ERROR", message: "Title is required" },
  });
});

test.todo("valid input should reach the success response");
test.todo("validation failure should use the shared error envelope");
test.todo("validation failure should not create a task body");
test.todo("validation should run before the handler succeeds");
