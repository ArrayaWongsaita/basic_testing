import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/12_supertest_basics/playground/app.js";

const app = createApp();

test("an unknown route should return the not-found error envelope", async () => {
  const response = await request(app).get("/missing").expect(404);
  expect(response.body).toEqual({ error: { code: "NOT_FOUND", message: "Route not found" } });
});
test("an unknown route should expose the NOT_FOUND code", async () => {
  const response = await request(app).get("/missing");
  expect(response.body.error.code).toBe("NOT_FOUND");
});
test("an unknown route should expose a readable message", async () => {
  const response = await request(app).get("/missing");
  expect(response.body.error.message).toBe("Route not found");
});
test("an unknown route should return JSON", async () => {
  await request(app).get("/missing").expect("Content-Type", /json/);
});
test("an unsupported path should not return a success status", async () => {
  const response = await request(app).get("/not-a-route");
  expect(response.status).toBe(404);
});
