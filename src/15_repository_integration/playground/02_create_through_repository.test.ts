import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";

test("POST /tasks should create through the repository", async () => {
  const response = await request(createApp()).post("/tasks").send({ title: "Persist this" }).expect(201);

  expect(response.body).toMatchObject({ id: "task-3", title: "Persist this", completed: false });
});

test.todo("POST /tasks should preserve completed true");
test.todo("POST /tasks should preserve the owner id");
test.todo("POST /tasks should return a Location header");
test.todo("POST /tasks should reject an invalid title");
