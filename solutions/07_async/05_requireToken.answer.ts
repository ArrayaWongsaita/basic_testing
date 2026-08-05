import { expect, test } from "vitest";
import { requireToken } from "../../src/07_async/playground/05_requireToken.js";

test("requireToken should resolve a supplied token", async () => expect(requireToken("abc123")).resolves.toBe("abc123"));
test("requireToken should reject when the token is undefined", async () => expect(requireToken(undefined)).rejects.toThrow());
test("requireToken should reject when the token is empty", async () => expect(requireToken(" ")).rejects.toThrow());
test("requireToken should reject with a useful error", async () => expect(requireToken(undefined)).rejects.toThrow("Token is required"));
test("requireToken should preserve token symbols", async () => expect(requireToken("a-b_c")).resolves.toBe("a-b_c"));
