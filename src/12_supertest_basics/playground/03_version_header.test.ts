import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";

const app = createApp();

test("GET /version should return the API version header", async () => {
  const response = await request(app).get("/version").expect(200);

  expect(response.headers["x-api-version"]).toBe("1");
});

test.todo("GET /version should return version 1.0.0 in the body");
test.todo("GET /version should return a JSON body");
test.todo("GET /version should preserve the custom response header");
test.todo("GET /version should expose both header and body evidence");
