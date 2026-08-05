import { expect, test } from "vitest";
import { readToken } from "./03_readToken.js";

test("readToken should return the configured token", () => {
  expect(readToken({ token: "abc123" })).toBe("abc123");
});

test.todo("readToken should throw when the token is missing");
test.todo("readToken should mention that the token is required");
test.todo("readToken should throw for an empty token");
test.todo("readToken should preserve a token with symbols");
