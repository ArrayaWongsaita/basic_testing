import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";

const app = createApp();

test("GET /health should return an ok status", async () => {
  const response = await request(app).get("/health").expect(200);

  expect(response.body).toEqual({ status: "ok" });
});

test.todo("GET /health should return the same body on a second request");
test.todo("GET /health should use a successful status code");
test.todo("GET /health should preserve the status value");
test.todo("GET /health should not require a listening server");
