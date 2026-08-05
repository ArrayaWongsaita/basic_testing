const items: string[] = [];

export function addCartItem(item: string): void {
  items.push(item);
}

export function getCartItems(): string[] {
  return [...items];
}

export function resetCart(): void {
  items.length = 0;
}
