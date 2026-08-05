import { afterEach, expect, test, vi } from "vitest";
import { getPrice } from "../../src/10_module_mocking/playground/02_priceClient.js";
import { getTotal } from "../../src/10_module_mocking/playground/02_priceService.js";

vi.mock("../../src/10_module_mocking/playground/02_priceClient.js", () => ({ getPrice: vi.fn() }));
afterEach(() => vi.clearAllMocks());
test("getTotal should multiply the mocked price", async () => { vi.mocked(getPrice).mockResolvedValue(25); await expect(getTotal("book", 2)).resolves.toBe(50); });
test("getTotal should pass the sku to the client", async () => { vi.mocked(getPrice).mockResolvedValue(25); await getTotal("pen", 1); expect(getPrice).toHaveBeenCalledWith("pen"); });
test("getTotal should use a second mocked price", async () => { vi.mocked(getPrice).mockResolvedValue(12.5); await expect(getTotal("pen", 2)).resolves.toBe(25); });
test("getTotal should resolve zero for zero quantity", async () => { vi.mocked(getPrice).mockResolvedValue(25); await expect(getTotal("book", 0)).resolves.toBe(0); });
test("getTotal should reject when the client rejects", async () => { vi.mocked(getPrice).mockRejectedValue(new Error("offline")); await expect(getTotal("book", 1)).rejects.toThrow("offline"); });
