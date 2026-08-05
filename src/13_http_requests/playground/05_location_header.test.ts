import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";

const app = createApp();

test("POST /tasks should expose the created task URL", async () => {
  const response = await request(app).post("/tasks").send({ title: "Open the URL" }).expect(201);

  expect(response.headers.location).toBe(`/tasks/${response.body.id}`);
});

test.todo("POST /tasks should return a Location header");
test.todo("POST /tasks should return the created id in the body");
test.todo("POST /tasks should return a JSON response");
test.todo("POST /tasks should make the Location point to the new resource");
