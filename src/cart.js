export function calculateTotal(items) {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
}

export function applyDiscount(total, percent) {
  if (percent < 0 || percent > 100) {
    throw new RangeError('Discount must be between 0 and 100');
  }
  return total * (100 - percent) / 100;
}
