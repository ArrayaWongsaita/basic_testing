import { beforeEach, expect, test } from "vitest";
import { currentCount, increment, resetCount } from "./05_isolatedCounter.js";

beforeEach(() => {
  resetCount();
});

test("isolatedCounter should increment from zero", () => {
  expect(increment()).toBe(1);
});

test.todo("isolatedCounter should count two increments");
test.todo("isolatedCounter should report the current count");
test.todo("isolatedCounter should reset before another test");
test.todo("isolatedCounter should not depend on test order");
