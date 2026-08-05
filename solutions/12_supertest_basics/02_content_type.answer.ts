import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/12_supertest_basics/playground/app.js";

const app = createApp();

test("GET /health should declare a JSON response", async () => {
  const response = await request(app).get("/health").expect(200);
  expect(response.headers["content-type"]).toMatch(/json/);
});
test("GET /health should keep the JSON content type on another request", async () => {
  await request(app).get("/health").expect("Content-Type", /json/);
});
test("GET /health should expose a parsed response body", async () => {
  const response = await request(app).get("/health");
  expect(response.body).toEqual({ status: "ok" });
});
test("GET /health should not return HTML", async () => {
  const response = await request(app).get("/health");
  expect(response.headers["content-type"]).not.toMatch(/html/);
});
test("GET /health should combine status and content-type evidence", async () => {
  await request(app).get("/health").expect(200).expect("Content-Type", /json/);
});
