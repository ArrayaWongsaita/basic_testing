import { expect, test } from "vitest";
import { getGreeting } from "./01_getGreeting.js";

test("getGreeting should resolve a complete greeting", async () => {
  await expect(getGreeting("Mina")).resolves.toBe("Hello, Mina!");
});

test.todo("getGreeting should resolve Taro's greeting");
test.todo("getGreeting should resolve Ada's greeting");
test.todo("getGreeting should be awaited before asserting the value");
test.todo("getGreeting should preserve punctuation");
