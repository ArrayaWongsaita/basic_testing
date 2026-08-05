import { beforeEach, expect, test } from "vitest";
import { currentCount, increment, resetCount } from "../../src/08_lifecycle/playground/05_isolatedCounter.js";

beforeEach(resetCount);
test("isolatedCounter should increment from zero", () => expect(increment()).toBe(1));
test("isolatedCounter should count two increments", () => { increment(); expect(increment()).toBe(2); });
test("isolatedCounter should report the current count", () => { increment(); expect(currentCount()).toBe(1); });
test("isolatedCounter should reset before another test", () => expect(currentCount()).toBe(0));
test("isolatedCounter should not depend on test order", () => { increment(); expect(currentCount()).toBe(1); });
