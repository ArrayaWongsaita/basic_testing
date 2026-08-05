import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/12_supertest_basics/playground/app.js";

const app = createApp();

test("GET /health should return an ok status", async () => {
  const response = await request(app).get("/health").expect(200);
  expect(response.body).toEqual({ status: "ok" });
});
test("GET /health should return the same body on a second request", async () => {
  const response = await request(app).get("/health").expect(200);
  expect(response.body).toEqual({ status: "ok" });
});
test("GET /health should use a successful status code", async () => {
  await request(app).get("/health").expect(200);
});
test("GET /health should preserve the status value", async () => {
  const response = await request(app).get("/health");
  expect(response.body.status).toBe("ok");
});
test("GET /health should not require a listening server", async () => {
  await request(app).get("/health").expect(200);
});
