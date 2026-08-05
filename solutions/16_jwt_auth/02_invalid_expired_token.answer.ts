import jwt from "jsonwebtoken";
import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "../../src/16_jwt_auth/playground/app.js";
import { JWT_SECRET, signToken } from "../../src/16_jwt_auth/playground/auth.js";

test("a token with an invalid signature should return 401", async () => {
  const token = signToken({ id: "u1", role: "member" }, { secret: "wrong-secret" });
  const response = await request(createApp()).get("/tasks").set("Authorization", `Bearer ${token}`).expect(401);
  expect(response.body.error.code).toBe("UNAUTHORIZED");
});
test("an expired token should return 401", async () => {
  const token = signToken({ id: "u1", role: "member" }, { expiresIn: -1 });
  await request(createApp()).get("/tasks").set("Authorization", `Bearer ${token}`).expect(401);
});
test("a malformed JWT should return 401", async () => {
  await request(createApp()).get("/tasks").set("Authorization", "Bearer not.a.jwt").expect(401);
});
test("a token signed with another secret should not authorize a route", async () => {
  const token = signToken({ id: "u1", role: "member" }, { secret: "another-secret" });
  expect((await request(createApp()).get("/tasks").set("Authorization", `Bearer ${token}`)).status).toBe(401);
});
test("a valid token should authorize a route", async () => {
  const token = signToken({ id: "u1", role: "member" });
  await request(createApp()).get("/tasks").set("Authorization", `Bearer ${token}`).expect(200);
});

void jwt;
void JWT_SECRET;
