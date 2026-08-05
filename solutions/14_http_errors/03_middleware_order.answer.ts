import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/14_http_errors/playground/app.js";

test("validation middleware should stop the success response", async () => {
  const response = await request(createApp()).post("/tasks").send({ title: "  " }).expect(400);
  expect(response.body).toEqual({ error: { code: "VALIDATION_ERROR", message: "Title is required" } });
});
test("valid input should reach the success response", async () => {
  const response = await request(createApp()).post("/tasks").send({ title: "Valid" });
  expect(response.status).toBe(201);
});
test("validation failure should use the shared error envelope", async () => {
  const response = await request(createApp()).post("/tasks").send({ title: " " });
  expect(response.body).toHaveProperty("error.code", "VALIDATION_ERROR");
});
test("validation failure should not create a task body", async () => {
  const response = await request(createApp()).post("/tasks").send({ title: "" });
  expect(response.body).not.toHaveProperty("id");
});
test("validation should run before the handler succeeds", async () => {
  await request(createApp()).post("/tasks").send({ title: "\t" }).expect(400);
});
