import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/13_http_requests/playground/app.js";

test("POST /tasks should create a task from a JSON body", async () => {
  const response = await request(createApp()).post("/tasks").send({ title: "Review the answer", completed: false }).expect(201);
  expect(response.body).toMatchObject({ title: "Review the answer", completed: false });
});
test("POST /tasks should create a completed task", async () => {
  const response = await request(createApp()).post("/tasks").send({ title: "Done", completed: true });
  expect(response.body.completed).toBe(true);
});
test("POST /tasks should trim the title", async () => {
  const response = await request(createApp()).post("/tasks").send({ title: "  Trim me  " });
  expect(response.body.title).toBe("Trim me");
});
test("POST /tasks should reject a missing title", async () => {
  const response = await request(createApp()).post("/tasks").send({ completed: false });
  expect(response.status).toBe(400);
});
test("POST /tasks should return a generated id", async () => {
  const response = await request(createApp()).post("/tasks").send({ title: "Generated" });
  expect(response.body.id).toBe("task-3");
});
