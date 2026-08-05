import { afterEach, expect, test, vi } from "vitest";
import { announce, notifier } from "../../src/09_mock/playground/05_restoreNotifier.js";

afterEach(() => vi.restoreAllMocks());
test("announce should use a temporary notifier spy", () => { const send = vi.spyOn(notifier, "send").mockReturnValue("mocked"); expect(announce("hello")).toBe("mocked"); expect(send).toHaveBeenCalledWith("hello"); });
test("announce should restore the real notifier after a test", () => { const send = vi.spyOn(notifier, "send").mockReturnValue("mocked"); announce("hello"); send.mockRestore(); expect(announce("hello")).toBe("sent: hello"); });
test("announce should preserve the real message format", () => expect(announce("hello")).toBe("sent: hello"));
test("announce should call send once", () => { const send = vi.spyOn(notifier, "send"); announce("hello"); expect(send).toHaveBeenCalledTimes(1); });
test("announce should not leak a mocked return value", () => expect(announce("again")).toBe("sent: again"));
