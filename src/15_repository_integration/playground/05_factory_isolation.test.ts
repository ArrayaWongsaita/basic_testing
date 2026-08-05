import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";

test("separate app factories should not share repository state", async () => {
  const firstApp = createApp();
  const secondApp = createApp();

  await request(firstApp).post("/tasks").send({ title: "Only in the first app" }).expect(201);
  const response = await request(secondApp).get("/tasks").expect(200);

  expect(response.body).toHaveLength(2);
});

test.todo("a new app should start with the seed tasks");
test.todo("creating in one app should not change another app");
test.todo("deleting in one app should not change another app");
test.todo("each app should generate its own task ids");
