import { expect, test } from "vitest";
import { requireToken } from "./05_requireToken.js";

test("requireToken should resolve a supplied token", async () => {
  await expect(requireToken("abc123")).resolves.toBe("abc123");
});

test.todo("requireToken should reject when the token is undefined");
test.todo("requireToken should reject when the token is empty");
test.todo("requireToken should reject with a useful error");
test.todo("requireToken should preserve token symbols");
