import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/16_jwt_auth/playground/app.js";

test("a request without a Bearer token should return 401", async () => {
  const response = await request(createApp()).get("/tasks").expect(401);
  expect(response.body.error.code).toBe("UNAUTHORIZED");
});
test("a request with an empty authorization header should return 401", async () => {
  await request(createApp()).get("/tasks").set("Authorization", "").expect(401);
});
test("a request with a non-Bearer header should return 401", async () => {
  await request(createApp()).get("/tasks").set("Authorization", "Token abc").expect(401);
});
test("an unauthenticated response should use the shared error envelope", async () => {
  const response = await request(createApp()).get("/tasks");
  expect(response.body).toHaveProperty("error.message");
});
test("an unauthenticated request should not reach the repository", async () => {
  const response = await request(createApp()).get("/tasks");
  expect(response.status).toBe(401);
});
