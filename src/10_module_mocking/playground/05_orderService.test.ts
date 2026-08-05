import { afterEach, expect, test, vi } from "vitest";
import { saveOrder, type Order } from "./05_orderRepository.js";
import { storeOrder } from "./05_orderService.js";

vi.mock("./05_orderRepository.js", () => ({ saveOrder: vi.fn() }));
afterEach(() => vi.clearAllMocks());

test("storeOrder should return a saved order", () => {
  const order: Order = { id: "o-1", total: 120 };
  vi.mocked(saveOrder).mockReturnValue("o-1");
  expect(storeOrder(order)).toEqual({ id: "o-1", status: "saved" });
});

test.todo("storeOrder should pass the complete order to the repository");
test.todo("storeOrder should use a second mocked id");
test.todo("storeOrder should preserve the saved status");
test.todo("storeOrder should not call a real repository");
