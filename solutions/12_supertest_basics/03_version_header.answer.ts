import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/12_supertest_basics/playground/app.js";

const app = createApp();

test("GET /version should return the API version header", async () => {
  const response = await request(app).get("/version").expect(200);
  expect(response.headers["x-api-version"]).toBe("1");
});
test("GET /version should return version 1.0.0 in the body", async () => {
  const response = await request(app).get("/version");
  expect(response.body).toEqual({ version: "1.0.0" });
});
test("GET /version should return a JSON body", async () => {
  await request(app).get("/version").expect("Content-Type", /json/);
});
test("GET /version should preserve the custom response header", async () => {
  await request(app).get("/version").expect("X-API-Version", "1");
});
test("GET /version should expose both header and body evidence", async () => {
  const response = await request(app).get("/version").expect(200);
  expect(response.headers["x-api-version"]).toBe("1");
  expect(response.body.version).toBe("1.0.0");
});
