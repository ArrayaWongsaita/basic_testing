import { afterEach, expect, test, vi } from "vitest";
import { announce, notifier } from "./05_restoreNotifier.js";

afterEach(() => {
  vi.restoreAllMocks();
});

test("announce should use a temporary notifier spy", () => {
  const send = vi.spyOn(notifier, "send").mockReturnValue("mocked");
  expect(announce("hello")).toBe("mocked");
  expect(send).toHaveBeenCalledWith("hello");
});

test.todo("announce should restore the real notifier after a test");
test.todo("announce should preserve the real message format");
test.todo("announce should call send once");
test.todo("announce should not leak a mocked return value");
