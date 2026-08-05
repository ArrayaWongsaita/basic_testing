import { afterEach, expect, test, vi } from "vitest";
import { saveOrder, type Order } from "../../src/10_module_mocking/playground/05_orderRepository.js";
import { storeOrder } from "../../src/10_module_mocking/playground/05_orderService.js";

vi.mock("../../src/10_module_mocking/playground/05_orderRepository.js", () => ({ saveOrder: vi.fn() }));
afterEach(() => vi.clearAllMocks());
test("storeOrder should return a saved order", () => { const order: Order = { id: "o-1", total: 120 }; vi.mocked(saveOrder).mockReturnValue("o-1"); expect(storeOrder(order)).toEqual({ id: "o-1", status: "saved" }); });
test("storeOrder should pass the complete order to the repository", () => { const order: Order = { id: "o-1", total: 120 }; vi.mocked(saveOrder).mockReturnValue("o-1"); storeOrder(order); expect(saveOrder).toHaveBeenCalledWith(order); });
test("storeOrder should use a second mocked id", () => { vi.mocked(saveOrder).mockReturnValue("o-2"); expect(storeOrder({ id: "draft", total: 10 })).toMatchObject({ id: "o-2" }); });
test("storeOrder should preserve the saved status", () => { vi.mocked(saveOrder).mockReturnValue("o-1"); expect(storeOrder({ id: "o-1", total: 1 })).toHaveProperty("status", "saved"); });
test("storeOrder should not call a real repository", () => { vi.mocked(saveOrder).mockReturnValue("fake"); storeOrder({ id: "real", total: 1 }); expect(saveOrder).toHaveBeenCalled(); });
