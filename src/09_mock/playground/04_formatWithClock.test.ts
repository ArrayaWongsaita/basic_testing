import { expect, test, vi } from "vitest";
import { formatWithClock, type Clock } from "./04_formatWithClock.js";

test("formatWithClock should use the spied date", () => {
  const clock: Clock = { now: () => new Date("2025-01-01T00:00:00.000Z") };
  vi.spyOn(clock, "now").mockReturnValue(new Date("2026-08-05T00:00:00.000Z"));
  expect(formatWithClock(clock)).toBe("Today: 2026-08-05");
});

test.todo("formatWithClock should use a second mocked date");
test.todo("formatWithClock should call the clock method");
test.todo("formatWithClock should keep the Today label");
test.todo("formatWithClock should not depend on the real current date");
