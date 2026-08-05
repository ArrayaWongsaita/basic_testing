import { expect, test } from "vitest";
import { readToken } from "../../src/06_error/playground/03_readToken.js";

test("readToken should return the configured token", () => expect(readToken({ token: "abc123" })).toBe("abc123"));
test("readToken should throw when the token is missing", () => expect(() => readToken({})).toThrow());
test("readToken should mention that the token is required", () => expect(() => readToken({})).toThrow("Token is required"));
test("readToken should throw for an empty token", () => expect(() => readToken({ token: "" })).toThrow());
test("readToken should preserve a token with symbols", () => expect(readToken({ token: "a-b_c" })).toBe("a-b_c"));
