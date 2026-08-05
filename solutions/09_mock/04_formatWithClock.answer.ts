import { expect, test, vi } from "vitest";
import { formatWithClock, type Clock } from "../../src/09_mock/playground/04_formatWithClock.js";

test("formatWithClock should use the spied date", () => { const clock: Clock = { now: () => new Date("2025-01-01T00:00:00.000Z") }; vi.spyOn(clock, "now").mockReturnValue(new Date("2026-08-05T00:00:00.000Z")); expect(formatWithClock(clock)).toBe("Today: 2026-08-05"); });
test("formatWithClock should use a second mocked date", () => { const clock: Clock = { now: () => new Date() }; vi.spyOn(clock, "now").mockReturnValue(new Date("2026-01-02T00:00:00.000Z")); expect(formatWithClock(clock)).toBe("Today: 2026-01-02"); });
test("formatWithClock should call the clock method", () => { const clock: Clock = { now: () => new Date() }; const now = vi.spyOn(clock, "now"); formatWithClock(clock); expect(now).toHaveBeenCalledTimes(1); });
test("formatWithClock should keep the Today label", () => { const clock: Clock = { now: () => new Date("2026-01-01T00:00:00.000Z") }; expect(formatWithClock(clock)).toContain("Today:"); });
test("formatWithClock should not depend on the real current date", () => { const clock: Clock = { now: () => new Date("2000-01-01T00:00:00.000Z") }; expect(formatWithClock(clock)).toBe("Today: 2000-01-01"); });
