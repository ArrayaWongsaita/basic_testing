import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";

const app = createApp();

test("an unknown route should return the not-found error envelope", async () => {
  const response = await request(app).get("/missing").expect(404);

  expect(response.body).toEqual({
    error: { code: "NOT_FOUND", message: "Route not found" },
  });
});

test.todo("an unknown route should expose the NOT_FOUND code");
test.todo("an unknown route should expose a readable message");
test.todo("an unknown route should return JSON");
test.todo("an unsupported path should not return a success status");
