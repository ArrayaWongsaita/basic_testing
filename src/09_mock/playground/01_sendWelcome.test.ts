import { expect, test, vi } from "vitest";
import { sendWelcome } from "./01_sendWelcome.js";

test("sendWelcome should notify the supplied address", () => {
  const notify = vi.fn();
  sendWelcome("mina@example.com", notify);
  expect(notify).toHaveBeenCalledWith("mina@example.com", "Welcome to Basic Vitest");
});

test.todo("sendWelcome should call the notifier once");
test.todo("sendWelcome should pass Taro's address");
test.todo("sendWelcome should pass the welcome message");
test.todo("sendWelcome should not call a missing dependency");
