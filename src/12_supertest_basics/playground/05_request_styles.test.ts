import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";

const app = createApp();

test("a fluent Supertest assertion can check a status", async () => {
  await request(app).get("/health").expect(200);
});

test.todo("a response object should expose the health body");
test.todo("a response object should expose response headers");
test.todo("a fluent assertion should check the version route");
test.todo("a response object should expose the not-found status");
