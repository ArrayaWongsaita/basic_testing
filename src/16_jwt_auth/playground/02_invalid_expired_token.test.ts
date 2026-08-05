import jwt from "jsonwebtoken";
import request from "supertest";
import { expect, test } from "vitest";
import { createApp } from "./app.js";
import { JWT_SECRET, signToken } from "./auth.js";

test("a token with an invalid signature should return 401", async () => {
  const token = signToken({ id: "u1", role: "member" }, { secret: "wrong-secret" });
  const response = await request(createApp()).get("/tasks").set("Authorization", `Bearer ${token}`).expect(401);

  expect(response.body.error.code).toBe("UNAUTHORIZED");
});

test.todo("an expired token should return 401");
test.todo("a malformed JWT should return 401");
test.todo("a token signed with another secret should not authorize a route");
test.todo("a valid token should authorize a route");

void jwt;
void JWT_SECRET;
