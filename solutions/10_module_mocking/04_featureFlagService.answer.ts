import { afterEach, expect, test, vi } from "vitest";
import { isEnabled } from "../../src/10_module_mocking/playground/04_flags.js";
import { featureIsAvailable } from "../../src/10_module_mocking/playground/04_featureFlagService.js";

vi.mock("../../src/10_module_mocking/playground/04_flags.js", () => ({ isEnabled: vi.fn() }));
afterEach(() => vi.clearAllMocks());
test("featureIsAvailable should return the mocked flag value", () => { vi.mocked(isEnabled).mockReturnValue(true); expect(featureIsAvailable("new-editor")).toBe(true); });
test("featureIsAvailable should return false for a disabled flag", () => { vi.mocked(isEnabled).mockReturnValue(false); expect(featureIsAvailable("old-editor")).toBe(false); });
test("featureIsAvailable should pass the flag name", () => { vi.mocked(isEnabled).mockReturnValue(true); featureIsAvailable("new-editor"); expect(isEnabled).toHaveBeenCalledWith("new-editor"); });
test("featureIsAvailable should use a second mocked flag value", () => { vi.mocked(isEnabled).mockReturnValueOnce(true).mockReturnValueOnce(false); expect(featureIsAvailable("one")).toBe(true); expect(featureIsAvailable("two")).toBe(false); });
test("featureIsAvailable should not use the real flag module", () => { vi.mocked(isEnabled).mockReturnValue(true); expect(featureIsAvailable("anything")).toBe(true); });
