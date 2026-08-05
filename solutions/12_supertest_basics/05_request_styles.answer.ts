import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/12_supertest_basics/playground/app.js";

const app = createApp();

test("a fluent Supertest assertion can check a status", async () => {
  await request(app).get("/health").expect(200);
});
test("a response object should expose the health body", async () => {
  const response = await request(app).get("/health");
  expect(response.body).toEqual({ status: "ok" });
});
test("a response object should expose response headers", async () => {
  const response = await request(app).get("/version");
  expect(response.headers["x-api-version"]).toBe("1");
});
test("a fluent assertion should check the version route", async () => {
  await request(app).get("/version").expect(200);
});
test("a response object should expose the not-found status", async () => {
  const response = await request(app).get("/missing");
  expect(response.status).toBe(404);
});
