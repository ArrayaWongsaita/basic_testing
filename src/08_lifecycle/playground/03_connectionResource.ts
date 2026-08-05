let open = false;

export function openConnection(): void {
  open = true;
}

export function closeConnection(): void {
  open = false;
}

export function isConnectionOpen(): boolean {
  return open;
}
