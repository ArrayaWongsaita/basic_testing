import { expect, test } from "vitest";
import { getGreeting } from "../../src/07_async/playground/01_getGreeting.js";

test("getGreeting should resolve a complete greeting", async () => expect(getGreeting("Mina")).resolves.toBe("Hello, Mina!"));
test("getGreeting should resolve Taro's greeting", async () => expect(getGreeting("Taro")).resolves.toBe("Hello, Taro!"));
test("getGreeting should resolve Ada's greeting", async () => expect(getGreeting("Ada")).resolves.toBe("Hello, Ada!"));
test("getGreeting should be awaited before asserting the value", async () => expect(await getGreeting("Vitest")).toBe("Hello, Vitest!"));
test("getGreeting should preserve punctuation", async () => expect(await getGreeting("Mina")).toMatch(/!$/));
