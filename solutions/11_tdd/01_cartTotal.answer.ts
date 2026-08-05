export type CartItem = {
  name: string;
  price: number;
  quantity: number;
};

function validateItem(item: CartItem): void {
  if (!Number.isFinite(item.price) || item.price < 0 || !Number.isInteger(item.quantity) || item.quantity <= 0) {
    throw new RangeError("Cart item price and quantity must be valid");
  }
}

function subtotal(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
}

export function cartTotal(items: CartItem[], discountCode?: string): number {
  items.forEach(validateItem);
  const total = discountCode === "SAVE10" ? subtotal(items) * 0.9 : subtotal(items);
  return Math.round(total * 100) / 100;
}
