export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}

export function calculateCartTotals(items) {
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
  const serviceCount = items.reduce((total, item) => total + item.quantity, 0);
  const discount = serviceCount >= 3 ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  return {
    subtotal,
    serviceCount,
    discount,
    total
  };
}
