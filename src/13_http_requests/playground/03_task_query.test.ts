import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";

const app = createApp();

test("GET /tasks?completed=true should filter completed tasks", async () => {
  const response = await request(app).get("/tasks").query({ completed: true }).expect(200);

  expect(response.body).toEqual([
    { id: "task-2", title: "Write the test", completed: true, ownerId: "u2" },
  ]);
});

test.todo("GET /tasks?completed=false should return incomplete tasks");
test.todo("GET /tasks should return all tasks without a filter");
test.todo("GET /tasks should preserve task order after filtering");
test.todo("GET /tasks should return an array for a query request");
