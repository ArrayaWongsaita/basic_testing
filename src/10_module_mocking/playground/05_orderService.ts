import { saveOrder, type Order } from "./05_orderRepository.js";

export function storeOrder(order: Order) {
  return { id: saveOrder(order), status: "saved" as const };
}
