import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";

test("an async failure should reach error middleware", async () => {
  const response = await request(createApp({ failTaskLoad: true })).get("/tasks").expect(500);

  expect(response.body.error.code).toBe("DEPENDENCY_UNAVAILABLE");
});

test.todo("an async failure should return the shared error envelope");
test.todo("an async failure should not expose the internal message");
test.todo("an async failure should return JSON");
test.todo("a healthy task load should still return 200");
