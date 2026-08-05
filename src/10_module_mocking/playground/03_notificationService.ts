import { sendNotification } from "./03_notifier.js";

export async function notifyUser(message: string): Promise<"sent" | "skipped"> {
  try {
    await sendNotification(message);
    return "sent";
  } catch {
    return "skipped";
  }
}
