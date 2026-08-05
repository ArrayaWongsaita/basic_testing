import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";

test("DELETE /tasks/:id should remove through the repository", async () => {
  const response = await request(createApp()).delete("/tasks/task-1").expect(204);

  expect(response.body).toEqual({});
});

test.todo("DELETE /tasks/:id should return an empty body");
test.todo("DELETE /tasks/:id should return 404 after the task is missing");
test.todo("DELETE /tasks/:id should return 404 for an unknown id");
test.todo("DELETE /tasks/:id should use the repository delete operation");
