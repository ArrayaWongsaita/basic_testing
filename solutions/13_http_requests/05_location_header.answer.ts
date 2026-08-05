import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/13_http_requests/playground/app.js";

const app = createApp();

test("POST /tasks should expose the created task URL", async () => {
  const response = await request(app).post("/tasks").send({ title: "Open the URL" }).expect(201);
  expect(response.headers.location).toBe(`/tasks/${response.body.id}`);
});
test("POST /tasks should return a Location header", async () => {
  const response = await request(app).post("/tasks").send({ title: "Location" });
  expect(response.headers.location).toMatch(/^\/tasks\/task-/);
});
test("POST /tasks should return the created id in the body", async () => {
  const response = await request(app).post("/tasks").send({ title: "Body id" });
  expect(response.body.id).toBeDefined();
});
test("POST /tasks should return a JSON response", async () => {
  await request(app).post("/tasks").send({ title: "JSON" }).expect("Content-Type", /json/);
});
test("POST /tasks should make the Location point to the new resource", async () => {
  const response = await request(app).post("/tasks").send({ title: "Resource" });
  const location = response.headers.location as string;
  const followUp = await request(app).get(location);
  expect(followUp.body.id).toBe(response.body.id);
});
