import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/14_http_errors/playground/app.js";

test("an async failure should reach error middleware", async () => {
  const response = await request(createApp({ failTaskLoad: true })).get("/tasks").expect(500);
  expect(response.body.error.code).toBe("DEPENDENCY_UNAVAILABLE");
});
test("an async failure should return the shared error envelope", async () => {
  const response = await request(createApp({ failTaskLoad: true })).get("/tasks");
  expect(response.body).toHaveProperty("error.message");
});
test("an async failure should not expose the internal message", async () => {
  const response = await request(createApp({ failTaskLoad: true })).get("/tasks");
  expect(response.body.error.message).not.toContain("simulated");
});
test("an async failure should return JSON", async () => {
  await request(createApp({ failTaskLoad: true })).get("/tasks").expect("Content-Type", /json/);
});
test("a healthy task load should still return 200", async () => {
  await request(createApp()).get("/tasks").expect(200);
});
