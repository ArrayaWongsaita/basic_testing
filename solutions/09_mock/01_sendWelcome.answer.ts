import { expect, test, vi } from "vitest";
import { sendWelcome } from "../../src/09_mock/playground/01_sendWelcome.js";

test("sendWelcome should notify the supplied address", () => { const notify = vi.fn(); sendWelcome("mina@example.com", notify); expect(notify).toHaveBeenCalledWith("mina@example.com", "Welcome to Basic Vitest"); });
test("sendWelcome should call the notifier once", () => { const notify = vi.fn(); sendWelcome("mina@example.com", notify); expect(notify).toHaveBeenCalledTimes(1); });
test("sendWelcome should pass Taro's address", () => { const notify = vi.fn(); sendWelcome("taro@example.com", notify); expect(notify).toHaveBeenCalledWith("taro@example.com", expect.any(String)); });
test("sendWelcome should pass the welcome message", () => { const notify = vi.fn(); sendWelcome("a@example.com", notify); expect(notify.mock.calls[0]?.[1]).toContain("Welcome"); });
test("sendWelcome should not call a missing dependency", () => { const notify = vi.fn(); expect(() => sendWelcome("a@example.com", notify)).not.toThrow(); });
