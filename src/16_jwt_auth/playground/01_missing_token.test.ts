import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";

test("a request without a Bearer token should return 401", async () => {
  const response = await request(createApp()).get("/tasks").expect(401);

  expect(response.body.error.code).toBe("UNAUTHORIZED");
});

test.todo("a request with an empty authorization header should return 401");
test.todo("a request with a non-Bearer header should return 401");
test.todo("an unauthenticated response should use the shared error envelope");
test.todo("an unauthenticated request should not reach the repository");
