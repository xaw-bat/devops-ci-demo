const { add, multiply } = require("../src/calculator");

test("adds two numbers", () => {
  expect(add(2, 3)).toBe(5);
});

test("adds negative numbers", () => {
  expect(add(-2, -3)).toBe(-5);
});

test("multiplies two numbers", () => {
  expect(multiply(3, 4)).toBe(12);
});

test("multiplies by zero", () => {
  expect(multiply(5, 0)).toBe(0);
});
