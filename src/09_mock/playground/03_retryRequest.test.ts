import { expect, test, vi } from "vitest";
import { retryRequest } from "./03_retryRequest.js";

test("retryRequest should stop after the request succeeds", () => {
  const request = vi.fn().mockReturnValueOnce(false).mockReturnValueOnce(true);
  expect(retryRequest(request)).toBe(true);
});

test.todo("retryRequest should call twice before a second-attempt success");
test.todo("retryRequest should stop after the first success");
test.todo("retryRequest should return false after max attempts");
test.todo("retryRequest should use a custom attempt limit");
