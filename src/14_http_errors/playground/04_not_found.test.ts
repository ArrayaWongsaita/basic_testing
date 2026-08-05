import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";

test("an unknown method or path should use the not-found handler", async () => {
  const response = await request(createApp()).get("/unknown").expect(404);

  expect(response.body).toEqual({ error: { code: "NOT_FOUND", message: "Route not found" } });
});

test.todo("an unknown route should return JSON");
test.todo("an unsupported path should expose NOT_FOUND");
test.todo("an unknown route should not expose a stack trace");
test.todo("an unknown route should preserve the error message");
