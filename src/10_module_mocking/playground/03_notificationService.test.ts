import { afterEach, expect, test, vi } from "vitest";
import { sendNotification } from "./03_notifier.js";
import { notifyUser } from "./03_notificationService.js";

vi.mock("./03_notifier.js", () => ({ sendNotification: vi.fn() }));
afterEach(() => vi.clearAllMocks());

test("notifyUser should return sent when the mocked notifier resolves", async () => {
  vi.mocked(sendNotification).mockResolvedValue(undefined);
  await expect(notifyUser("hello")).resolves.toBe("sent");
});

test.todo("notifyUser should pass the message to the notifier");
test.todo("notifyUser should return skipped when the notifier rejects");
test.todo("notifyUser should keep a resolved notification successful");
test.todo("notifyUser should not throw when the notifier rejects");
