import { expect, test, vi } from "vitest";
import { retryRequest } from "../../src/09_mock/playground/03_retryRequest.js";

test("retryRequest should stop after the request succeeds", () => { const request = vi.fn().mockReturnValueOnce(false).mockReturnValueOnce(true); expect(retryRequest(request)).toBe(true); });
test("retryRequest should call twice before a second-attempt success", () => { const request = vi.fn().mockReturnValueOnce(false).mockReturnValueOnce(true); retryRequest(request); expect(request).toHaveBeenCalledTimes(2); });
test("retryRequest should stop after the first success", () => { const request = vi.fn().mockReturnValue(true); retryRequest(request); expect(request).toHaveBeenCalledTimes(1); });
test("retryRequest should return false after max attempts", () => { const request = vi.fn().mockReturnValue(false); expect(retryRequest(request)).toBe(false); expect(request).toHaveBeenCalledTimes(3); });
test("retryRequest should use a custom attempt limit", () => { const request = vi.fn().mockReturnValue(false); retryRequest(request, 5); expect(request).toHaveBeenCalledTimes(5); });
