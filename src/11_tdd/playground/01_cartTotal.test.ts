import { expect, test } from "vitest";
import { cartTotal, type CartItem } from "./01_cartTotal.js";

// Cycle 01: the first requirement is already green in the starter.
test("cycle 01: cartTotal should return the subtotal for an empty or single-item cart", () => {
  expect(cartTotal([])).toBe(0);
  expect(cartTotal([{ name: "Notebook", price: 25, quantity: 1 }])).toBe(25);
});

// TDD practice: activate one cycle, observe Red, implement the smallest Green, then refactor.
test.todo("cycle 02: cartTotal should multiply price by quantity for multiple items");
test.todo("cycle 03: cartTotal should apply the SAVE10 discount");
test.todo("cycle 04: cartTotal should throw for an invalid price or quantity");
test.todo("cycle 05: cartTotal should preserve all previous behavior after refactoring");

// Keep the public type visible while the implementation evolves.
const exampleItem: CartItem = { name: "Notebook", price: 25, quantity: 1 };
void exampleItem;
