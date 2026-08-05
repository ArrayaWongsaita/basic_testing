export type Order = { id: string; total: number };

export function saveOrder(order: Order): string {
  return order.id;
}
