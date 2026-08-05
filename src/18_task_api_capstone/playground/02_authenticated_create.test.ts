import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";
import { signToken } from "./auth.js";

test("an authenticated create should validate, derive owner, and expose Location", async () => {
  const token = signToken({ id: "u1", role: "member" });
  const response = await request(createApp())
    .post("/tasks")
    .set("Authorization", `Bearer ${token}`)
    .send({ title: "Capstone task", ownerId: "u2" })
    .expect(201);

  expect(response.body.ownerId).toBe("u1");
  expect(response.headers.location).toBe(`/tasks/${response.body.id}`);
});

test.todo("an authenticated create should default completed to false");
test.todo("an authenticated create should trim the title");
test.todo("an authenticated create should reject a blank title");
test.todo("an authenticated create should return the created body");
