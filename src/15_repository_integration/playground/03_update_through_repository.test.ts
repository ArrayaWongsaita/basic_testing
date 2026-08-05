import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";

test("PATCH /tasks/:id should update through the repository", async () => {
  const response = await request(createApp()).patch("/tasks/task-1").send({ completed: true }).expect(200);

  expect(response.body).toMatchObject({ id: "task-1", completed: true });
});

test.todo("PATCH /tasks/:id should update the title");
test.todo("PATCH /tasks/:id should preserve unrelated fields");
test.todo("PATCH /tasks/:id should return 404 for a missing task");
test.todo("PATCH /tasks/:id should reject an empty patch");
