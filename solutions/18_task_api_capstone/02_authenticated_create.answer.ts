import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/18_task_api_capstone/playground/app.js";
import { signToken } from "../../src/18_task_api_capstone/playground/auth.js";

test("an authenticated create should validate, derive owner, and expose Location", async () => {
  const response = await request(createApp()).post("/tasks").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).send({ title: "Capstone task", ownerId: "u2" }).expect(201);
  expect(response.body.ownerId).toBe("u1");
  expect(response.headers.location).toBe(`/tasks/${response.body.id}`);
});
test("an authenticated create should default completed to false", async () => {
  const response = await request(createApp()).post("/tasks").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).send({ title: "Default" });
  expect(response.body.completed).toBe(false);
});
test("an authenticated create should trim the title", async () => {
  const response = await request(createApp()).post("/tasks").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).send({ title: "  Trimmed  " });
  expect(response.body.title).toBe("Trimmed");
});
test("an authenticated create should reject a blank title", async () => {
  await request(createApp()).post("/tasks").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).send({ title: " " }).expect(400);
});
test("an authenticated create should return the created body", async () => {
  const response = await request(createApp()).post("/tasks").set("Authorization", `Bearer ${signToken({ id: "u1", role: "member" })}`).send({ title: "Body" });
  expect(response.body).toHaveProperty("id");
});
