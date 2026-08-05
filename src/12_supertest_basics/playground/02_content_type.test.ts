import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";

const app = createApp();

test("GET /health should declare a JSON response", async () => {
  const response = await request(app).get("/health").expect(200);

  expect(response.headers["content-type"]).toMatch(/json/);
});

test.todo("GET /health should keep the JSON content type on another request");
test.todo("GET /health should expose a parsed response body");
test.todo("GET /health should not return HTML");
test.todo("GET /health should combine status and content-type evidence");
