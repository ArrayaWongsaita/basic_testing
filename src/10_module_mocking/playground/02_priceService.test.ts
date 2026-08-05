import { afterEach, expect, test, vi } from "vitest";
import { getPrice } from "./02_priceClient.js";
import { getTotal } from "./02_priceService.js";

vi.mock("./02_priceClient.js", () => ({ getPrice: vi.fn() }));
afterEach(() => vi.clearAllMocks());

test("getTotal should multiply the mocked price", async () => {
  vi.mocked(getPrice).mockResolvedValue(25);
  await expect(getTotal("book", 2)).resolves.toBe(50);
});

test.todo("getTotal should pass the sku to the client");
test.todo("getTotal should use a second mocked price");
test.todo("getTotal should resolve zero for zero quantity");
test.todo("getTotal should reject when the client rejects");
