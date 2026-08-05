export const notifier = {
  send(message: string): string {
    return `sent: ${message}`;
  },
};

export function announce(message: string): string {
  return notifier.send(message);
}
