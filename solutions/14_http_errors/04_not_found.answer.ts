import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/14_http_errors/playground/app.js";

test("an unknown method or path should use the not-found handler", async () => {
  const response = await request(createApp()).get("/unknown").expect(404);
  expect(response.body).toEqual({ error: { code: "NOT_FOUND", message: "Route not found" } });
});
test("an unknown route should return JSON", async () => {
  await request(createApp()).get("/unknown").expect("Content-Type", /json/);
});
test("an unsupported path should expose NOT_FOUND", async () => {
  const response = await request(createApp()).get("/unknown");
  expect(response.body.error.code).toBe("NOT_FOUND");
});
test("an unknown route should not expose a stack trace", async () => {
  const response = await request(createApp()).get("/unknown");
  expect(response.body).not.toHaveProperty("stack");
});
test("an unknown route should preserve the error message", async () => {
  const response = await request(createApp()).get("/unknown");
  expect(response.body.error.message).toBe("Route not found");
});
