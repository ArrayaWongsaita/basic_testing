import { expect, test } from "vitest";
import { cartTotal, type CartItem } from "./01_cartTotal.answer.js";

test("cycle 01: cartTotal should return the subtotal for an empty or single-item cart", () => {
  expect(cartTotal([])).toBe(0);
  expect(cartTotal([{ name: "Notebook", price: 25, quantity: 1 }])).toBe(25);
});

test("cycle 02: cartTotal should multiply price by quantity for multiple items", () => {
  const items: CartItem[] = [
    { name: "Notebook", price: 25, quantity: 2 },
    { name: "Pen", price: 10, quantity: 3 },
  ];
  expect(cartTotal(items)).toBe(80);
});

test("cycle 03: cartTotal should apply the SAVE10 discount", () => {
  expect(cartTotal([{ name: "Bag", price: 100, quantity: 1 }], "SAVE10")).toBe(90);
});

test("cycle 04: cartTotal should throw for an invalid price or quantity", () => {
  expect(() => cartTotal([{ name: "Broken", price: -1, quantity: 1 }])).toThrow(RangeError);
  expect(() => cartTotal([{ name: "Broken", price: 10, quantity: 0 }])).toThrow("Cart item price and quantity must be valid");
});

test("cycle 05: cartTotal should preserve all previous behavior after refactoring", () => {
  const items: CartItem[] = [{ name: "Notebook", price: 25, quantity: 2 }];
  expect(cartTotal(items)).toBe(50);
  expect(cartTotal(items, "SAVE10")).toBe(45);
});
