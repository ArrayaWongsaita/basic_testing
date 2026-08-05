import { getPrice } from "./02_priceClient.js";

export async function getTotal(sku: string, quantity: number): Promise<number> {
  return (await getPrice(sku)) * quantity;
}
