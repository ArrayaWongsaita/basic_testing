export type Notifier = (address: string, message: string) => void;

export function sendWelcome(address: string, notify: Notifier): void {
  notify(address, "Welcome to Basic Vitest");
}
