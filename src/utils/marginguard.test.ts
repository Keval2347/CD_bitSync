import { describe, expect, it } from 'vitest';
import type { MarginGuardInputs } from '../types/terramargin';
import {
  MARGINGUARD_CONFIG,
  clampFinite,
  computeAllScenarios,
  computeScenario,
  generateExecutiveSummary,
} from './marginguard';

const BASE_INPUTS: MarginGuardInputs = {
  askingPricePerSqYd: 68000,
  projectType: 'Residential',
  assumedFSI: 3.6,
  saleableLoadingFactor: 1.25,
  constructionCostPerSqFt: 2100,
  expectedSellingPricePerSqFt: 6500,
  siteDevAllowanceLakhs: 25,
  approvalsPaidFsiPct: 44,
  financeInterestPct: 15,
  marketingAdminPct: 6.0,
  landTransactionCostPct: 6,
  targetProfitMarginPct: 18,
};

describe('clampFinite', () => {
  it('clamps finite values and replaces NaN/Infinity with fallback', () => {
    expect(clampFinite(50, 0, 100, 10)).toBe(50);
    expect(clampFinite(-5, 0, 100, 10)).toBe(0);
    expect(clampFinite(250, 0, 100, 10)).toBe(100);
    expect(clampFinite(Number.NaN, 0, 100, 10)).toBe(10);
    expect(clampFinite(Infinity, 0, 100, 10)).toBe(10);
    expect(clampFinite(-Infinity, 0, 100, 10)).toBe(10);
  });
});

describe('computeScenario & computeAllScenarios', () => {
  it('returns GO when asking price is below max viable ceiling', () => {
    const res = computeScenario(5335, BASE_INPUTS, MARGINGUARD_CONFIG.scenarios.base);
    expect(res.verdict).toBe('GO');
    expect(res.maxViablePricePerSqYd).toBeGreaterThan(68000);
    expect(res.marginOnRevenuePct).toBeGreaterThan(18);
  });

  it('returns NEGOTIATE when asking price exceeds ceiling within 25% cutoff', () => {
    const base = computeScenario(5000, BASE_INPUTS, MARGINGUARD_CONFIG.scenarios.base);
    const slightlyOverAsking = Math.round(base.maxViablePricePerSqYd * 1.12);
    const res = computeScenario(
      5000,
      { ...BASE_INPUTS, askingPricePerSqYd: slightlyOverAsking },
      MARGINGUARD_CONFIG.scenarios.base
    );
    expect(res.verdict).toBe('NEGOTIATE');
    expect(res.overpricedPct).toBeGreaterThan(0);
    expect(res.overpricedPct).toBeLessThanOrEqual(25);
  });

  it('returns NO-GO when overpriced > 25% or selling rate makes land unviable', () => {
    const base = computeScenario(5000, BASE_INPUTS, MARGINGUARD_CONFIG.scenarios.base);
    const extremeAsking = Math.round(base.maxViablePricePerSqYd * 1.4);
    const overpricedRes = computeScenario(
      5000,
      { ...BASE_INPUTS, askingPricePerSqYd: extremeAsking },
      MARGINGUARD_CONFIG.scenarios.base
    );
    expect(overpricedRes.verdict).toBe('NO-GO');

    const unviableRes = computeScenario(
      5000,
      { ...BASE_INPUTS, expectedSellingPricePerSqFt: 1200, constructionCostPerSqFt: 3500 },
      MARGINGUARD_CONFIG.scenarios.base
    );
    expect(unviableRes.maxViablePricePerSqYd).toBe(0);
    expect(unviableRes.verdict).toBe('NO-GO');
  });

  it('sanitizes zero, negative, and NaN inputs without producing NaN outputs', () => {
    const dirtyInputs: MarginGuardInputs = {
      askingPricePerSqYd: -5000,
      projectType: 'Residential',
      assumedFSI: Number.NaN,
      saleableLoadingFactor: Number.POSITIVE_INFINITY,
      constructionCostPerSqFt: -100,
      expectedSellingPricePerSqFt: Number.NaN,
      siteDevAllowanceLakhs: -20,
      approvalsPaidFsiPct: Number.NaN,
      financeInterestPct: -5,
      marketingAdminPct: Number.NaN,
      landTransactionCostPct: -1,
      targetProfitMarginPct: Number.NaN,
    };

    const all = computeAllScenarios(Number.NaN, dirtyInputs, -50);
    for (const sc of [all.optimistic, all.base, all.downside]) {
      expect(Number.isFinite(sc.expectedRevenue)).toBe(true);
      expect(Number.isFinite(sc.totalProjectCost)).toBe(true);
      expect(Number.isFinite(sc.projectedProfit)).toBe(true);
      expect(Number.isFinite(sc.marginOnRevenuePct)).toBe(true);
      expect(Number.isFinite(sc.maxViablePricePerSqYd)).toBe(true);
      expect(Number.isFinite(sc.breakEvenPricePerSqFt)).toBe(true);
    }
  });
});

describe('generateExecutiveSummary', () => {
  it('states project is not viable at any land price when maxViablePricePerSqYd <= 0 and uses percentage points wording', () => {
    const unviable = computeAllScenarios(
      4500,
      { ...BASE_INPUTS, expectedSellingPricePerSqFt: 1500, constructionCostPerSqFt: 3500 },
      0
    );
    const lines = generateExecutiveSummary({
      corridorName: 'Shela',
      plotAreaSqYd: 4500,
      builtUp2020: 28.4,
      builtUp2026: 64.8,
      terrainConcern: 'MODERATE TERRAIN CONCERN',
      base: unviable.base,
      downside: unviable.downside,
      targetMarginPct: 18,
      askingPricePerSqYd: 78000,
      appliedDownsideAllowanceLakhs: 0,
    });

    expect(lines[0]).toContain('not viable at any land price');
    expect(lines[1]).toContain('percentage points');
  });
});
