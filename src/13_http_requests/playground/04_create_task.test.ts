import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";

const app = createApp();

test("POST /tasks should create a task from a JSON body", async () => {
  const response = await request(app)
    .post("/tasks")
    .send({ title: "Review the answer", completed: false })
    .expect(201);

  expect(response.body).toMatchObject({ title: "Review the answer", completed: false });
});

test.todo("POST /tasks should create a completed task");
test.todo("POST /tasks should trim the title");
test.todo("POST /tasks should reject a missing title");
test.todo("POST /tasks should return a generated id");
