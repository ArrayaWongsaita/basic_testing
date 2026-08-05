import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/15_repository_integration/playground/app.js";

test("separate app factories should not share repository state", async () => {
  const firstApp = createApp();
  const secondApp = createApp();
  await request(firstApp).post("/tasks").send({ title: "Only in the first app" }).expect(201);
  const response = await request(secondApp).get("/tasks").expect(200);
  expect(response.body).toHaveLength(2);
});
test("a new app should start with the seed tasks", async () => {
  const response = await request(createApp()).get("/tasks");
  expect(response.body.map((task: { id: string }) => task.id)).toEqual(["task-1", "task-2"]);
});
test("creating in one app should not change another app", async () => {
  const first = createApp();
  const second = createApp();
  await request(first).post("/tasks").send({ title: "One" });
  expect((await request(second).get("/tasks")).body).toHaveLength(2);
});
test("deleting in one app should not change another app", async () => {
  const first = createApp();
  const second = createApp();
  await request(first).delete("/tasks/task-1");
  expect((await request(second).get("/tasks")).body).toHaveLength(2);
});
test("each app should generate its own task ids", async () => {
  const first = await request(createApp()).post("/tasks").send({ title: "First" });
  const second = await request(createApp()).post("/tasks").send({ title: "Second" });
  expect(first.body.id).toBe(second.body.id);
});
