import { beforeEach, expect, test } from "vitest";
import { addCartItem, getCartItems, resetCart } from "../../src/08_lifecycle/playground/01_cartStore.js";

beforeEach(resetCart);
test("cartStore should start each test empty", () => { addCartItem("test"); expect(getCartItems()).toEqual(["test"]); });
test("cartStore should reset before adding a second item", () => { addCartItem("second"); expect(getCartItems()).toEqual(["second"]); });
test("cartStore should keep items added in one test", () => { addCartItem("read"); addCartItem("write"); expect(getCartItems()).toEqual(["read", "write"]); });
test("cartStore should return a copy of the items", () => { const result = getCartItems(); result.push("outside"); expect(getCartItems()).toEqual([]); });
test("cartStore should reset an item from a previous test", () => expect(getCartItems()).toEqual([]));
