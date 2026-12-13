import { describe, expect, it } from 'vitest';
import {
  formatCompactINR,
  formatCrores,
  formatINR,
  formatLakhs,
  sqYardsToSqFeet,
} from './formatters';

describe('Indian currency & area formatters', () => {
  it('formats INR with en-IN grouping', () => {
    expect(formatINR(1234567)).toBe('₹12,34,567');
    expect(formatINR(Number.NaN)).toBe('₹0');
  });

  it('formats Lakhs and Crores accurately', () => {
    expect(formatLakhs(45_00_000, 1)).toBe('₹45.0 Lakh');
    expect(formatCrores(3_62_80_000, 2)).toBe('₹3.63 Cr');
    expect(formatCompactINR(2_50_00_000)).toBe('₹2.50 Cr');
    expect(formatCompactINR(45_00_000)).toBe('₹45.0 Lakh');
  });

  it('enforces 1 sq. yd = 9 sq. ft', () => {
    expect(sqYardsToSqFeet(100)).toBe(900);
    expect(sqYardsToSqFeet(-5)).toBe(0);
  });
});
