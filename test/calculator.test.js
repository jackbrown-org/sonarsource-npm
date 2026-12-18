const { add, subtract, multiply, divide } = require('../src/calculator');

test('adds numbers', () => {
  expect(add(2, 3)).toBe(5);
});

test('divides numbers', () => {
  expect(divide(6, 3)).toBe(2);
});

test('divide by zero returns 0', () => {
  expect(divide(1, 0)).toBe(0);
});

test('multiplies numbers', () => {
  expect(multiply(2, 3)).toBe(6);
});

test('multiply by zero returns 0', () => {
  expect(multiply(5, 0)).toBe(0);
});

test('multiplies negative numbers', () => {
  expect(multiply(-2, 3)).toBe(-6);
});

test('subtracts numbers', () => {
  expect(subtract(5, 3)).toBe(2);
});

test('subtract yields a negative result', () => {
  expect(subtract(3, 5)).toBe(-2);
});
