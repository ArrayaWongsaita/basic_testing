import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";

const app = createApp();

test("GET /tasks/:id should select a task by path param", async () => {
  const response = await request(app).get("/tasks/task-1").expect(200);

  expect(response.body).toMatchObject({ id: "task-1", title: "Read the brief" });
});

test.todo("GET /tasks/:id should select the second task");
test.todo("GET /tasks/:id should return the requested id");
test.todo("GET /tasks/:id should return 404 for a missing task");
test.todo("GET /tasks/:id should return a task object");
