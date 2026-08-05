import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/14_http_errors/playground/app.js";

test("POST /tasks should reject a missing title", async () => {
  const response = await request(createApp()).post("/tasks").send({ completed: false }).expect(400);
  expect(response.body.error.code).toBe("VALIDATION_ERROR");
});
test("POST /tasks should reject a blank title", async () => {
  await request(createApp()).post("/tasks").send({ title: " " }).expect(400);
});
test("POST /tasks should include a readable validation message", async () => {
  const response = await request(createApp()).post("/tasks").send({}).expect(400);
  expect(response.body.error.message).toBe("Title is required");
});
test("POST /tasks should not return a task for invalid input", async () => {
  const response = await request(createApp()).post("/tasks").send({ completed: false });
  expect(response.body).not.toHaveProperty("id");
});
test("POST /tasks should return JSON for validation failure", async () => {
  await request(createApp()).post("/tasks").send({}).expect("Content-Type", /json/);
});
