import { expect, test, vi } from "vitest";
import { readDisplayName } from "./02_readDisplayName.js";

test("readDisplayName should return the mocked name", () => {
  const loadName = vi.fn().mockReturnValue("Mina");
  expect(readDisplayName(loadName)).toBe("Mina");
});

test.todo("readDisplayName should return Taro");
test.todo("readDisplayName should call the loader");
test.todo("readDisplayName should return a mocked empty name");
test.todo("readDisplayName should not call the real loader");
