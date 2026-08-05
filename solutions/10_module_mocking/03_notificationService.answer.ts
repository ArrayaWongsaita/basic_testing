import { afterEach, expect, test, vi } from "vitest";
import { sendNotification } from "../../src/10_module_mocking/playground/03_notifier.js";
import { notifyUser } from "../../src/10_module_mocking/playground/03_notificationService.js";

vi.mock("../../src/10_module_mocking/playground/03_notifier.js", () => ({ sendNotification: vi.fn() }));
afterEach(() => vi.clearAllMocks());
test("notifyUser should return sent when the mocked notifier resolves", async () => { vi.mocked(sendNotification).mockResolvedValue(undefined); await expect(notifyUser("hello")).resolves.toBe("sent"); });
test("notifyUser should pass the message to the notifier", async () => { vi.mocked(sendNotification).mockResolvedValue(undefined); await notifyUser("hello"); expect(sendNotification).toHaveBeenCalledWith("hello"); });
test("notifyUser should return skipped when the notifier rejects", async () => { vi.mocked(sendNotification).mockRejectedValue(new Error("offline")); await expect(notifyUser("hello")).resolves.toBe("skipped"); });
test("notifyUser should keep a resolved notification successful", async () => { vi.mocked(sendNotification).mockResolvedValue(undefined); await expect(notifyUser("again")).resolves.toBe("sent"); });
test("notifyUser should not throw when the notifier rejects", async () => { vi.mocked(sendNotification).mockRejectedValue(new Error("offline")); await expect(notifyUser("hello")).resolves.toBe("skipped"); });
