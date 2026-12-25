import { it, expect, describe } from 'vitest';
import { formatMoney } from './money';

describe('formatMoney', () => {
  it('formats 199900 paise as ₹1,999', () => {
    expect(formatMoney(199900)).toBe('₹1,999');
  });

  it('formats 50000 paise as ₹500', () => {
    expect(formatMoney(50000)).toBe('₹500');
  });

  it('formats 0 paise as ₹0', () => {
    expect(formatMoney(0)).toBe('₹0');
  });
});
