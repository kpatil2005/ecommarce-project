// Formats paise to Indian Rupee string with Indian number formatting
// e.g. 149900 paise → ₹1,499
export function formatMoney(amountPaise) {
  const rupees = amountPaise / 100;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(rupees);
}
