import { expect, test, vi } from "vitest";
import { readDisplayName } from "../../src/09_mock/playground/02_readDisplayName.js";

test("readDisplayName should return the mocked name", () => expect(readDisplayName(vi.fn().mockReturnValue("Mina"))).toBe("Mina"));
test("readDisplayName should return Taro", () => expect(readDisplayName(vi.fn().mockReturnValue("Taro"))).toBe("Taro"));
test("readDisplayName should call the loader", () => { const loadName = vi.fn().mockReturnValue("Mina"); readDisplayName(loadName); expect(loadName).toHaveBeenCalledTimes(1); });
test("readDisplayName should return a mocked empty name", () => expect(readDisplayName(vi.fn().mockReturnValue(""))).toBe(""));
test("readDisplayName should not call the real loader", () => { const loadName = vi.fn().mockReturnValue("fake"); readDisplayName(loadName); expect(loadName).toHaveBeenCalled(); });
