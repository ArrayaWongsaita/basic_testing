import { beforeEach, expect, test } from "vitest";
import { addCartItem, getCartItems, resetCart } from "./01_cartStore.js";

beforeEach(() => {
  resetCart();
});

test("cartStore should start each test empty", () => {
  addCartItem("test");
  expect(getCartItems()).toEqual(["test"]);
});

test.todo("cartStore should reset before adding a second item");
test.todo("cartStore should keep items added in one test");
test.todo("cartStore should return a copy of the items");
test.todo("cartStore should reset an item from a previous test");
