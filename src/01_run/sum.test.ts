import { expect, test } from "vitest";
import { sum } from "./sum.js";

test("adds two positive numbers", () => {
  // Arrange
  const num1 = 1;
  const num2 = 2;

  // Act
  const result = sum(num1, num2);

  // Assert
  expect(result).toBe(3);
});

test("returns the other number when one input is zero", () => {
  // Arrange
  const num1 = 0;
  const num2 = 5;

  // Act
  const result = sum(num1, num2);

  // Assert
  expect(result).toBe(5);
});

test("adds a negative number", () => {
  // Arrange
  const num1 = -2;
  const num2 = 5;

  // Act
  const result = sum(num1, num2);

  // Assert
  expect(result).toBe(3);
});
