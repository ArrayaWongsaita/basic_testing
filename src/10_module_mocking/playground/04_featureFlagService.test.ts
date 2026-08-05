import { afterEach, expect, test, vi } from "vitest";
import { isEnabled } from "./04_flags.js";
import { featureIsAvailable } from "./04_featureFlagService.js";

vi.mock("./04_flags.js", () => ({ isEnabled: vi.fn() }));
afterEach(() => vi.clearAllMocks());

test("featureIsAvailable should return the mocked flag value", () => {
  vi.mocked(isEnabled).mockReturnValue(true);
  expect(featureIsAvailable("new-editor")).toBe(true);
});

test.todo("featureIsAvailable should return false for a disabled flag");
test.todo("featureIsAvailable should pass the flag name");
test.todo("featureIsAvailable should use a second mocked flag value");
test.todo("featureIsAvailable should not use the real flag module");
