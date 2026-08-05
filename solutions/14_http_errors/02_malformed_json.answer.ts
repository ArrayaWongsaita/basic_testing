import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/14_http_errors/playground/app.js";

test("malformed JSON should return a validation error", async () => {
  const response = await request(createApp()).post("/tasks").set("Content-Type", "application/json").send("{\"title\":").expect(400);
  expect(response.body.error.code).toBe("VALIDATION_ERROR");
});
test("malformed JSON should return JSON", async () => {
  await request(createApp()).post("/tasks").set("Content-Type", "application/json").send("{").expect("Content-Type", /json/);
});
test("malformed JSON should not reach the route handler", async () => {
  const response = await request(createApp()).post("/tasks").set("Content-Type", "application/json").send("{");
  expect(response.status).toBe(400);
  expect(response.body).not.toHaveProperty("id");
});
test("malformed JSON should include a stable error message", async () => {
  const response = await request(createApp()).post("/tasks").set("Content-Type", "application/json").send("{");
  expect(response.body.error.message).toBe("Request body is invalid");
});
test("malformed JSON should not return a success status", async () => {
  const response = await request(createApp()).post("/tasks").set("Content-Type", "application/json").send("{");
  expect(response.status).toBe(400);
});
