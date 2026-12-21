import { test, expect } from '@playwright/test';
import { calculateTotal, applyDiscount } from '../src/cart.js';

test('Empty cart costs zero', () => {
  expect(calculateTotal([])).toBe(0);
});

test('Cart total includes quantity', () => {
  expect(calculateTotal([{ price: 20, quantity: 2 }, { price: 10, quantity: 1 }])).toBe(50);
});

test('10 percent discount', () => {
  expect(applyDiscount(100, 10)).toBe(90);
});

test('100 percent discount', () => {
  expect(applyDiscount(100, 100)).toBe(0);
});

test('Negative discount is rejected', () => {
  expect(() => applyDiscount(100, -1)).toThrow(RangeError);
});

test('Discount over 100 percent is rejected', () => {
  expect(() => applyDiscount(100, 101)).toThrow(RangeError);
});
