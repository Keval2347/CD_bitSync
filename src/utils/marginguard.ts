import type {
  MarginGuardInputs,
  ScenarioResult,
  TerrainConcernLevel,
} from '../types/terramargin';
import { SQ_FT_PER_SQ_YD, formatCrores, formatINR, formatIndianNumber } from './formatters';

export const MARGINGUARD_CONFIG = {
  scenarios: {
    optimistic: {
      name: 'Optimistic' as const,
      sellingPriceMultiplier: 1.07,
      constructionCostMultiplier: 0.96,
      extraSiteDevLakhs: 0,
    },
    base: {
      name: 'Base' as const,
      sellingPriceMultiplier: 1.0,
      constructionCostMultiplier: 1.0,
      extraSiteDevLakhs: 0,
    },
    downside: {
      name: 'Downside' as const,
      sellingPriceMultiplier: 0.93,
      constructionCostMultiplier: 1.08,
    },
  },
  verdict: {
    overpricedNoGoCutoffPct: 25,
    minMarginThresholdFactor: 0.45,
  },
  bounds: {
    plotAreaSqYd: { min: 1, max: 5_000_000, fallback: 1000 },
    askingPricePerSqYd: { min: 0, max: 2_000_000, fallback: 0 },
    assumedFSI: { min: 0.1, max: 10, fallback: 2.7 },
    saleableLoadingFactor: { min: 1.0, max: 1.6, fallback: 1.25 },
    constructionCostPerSqFt: { min: 100, max: 50_000, fallback: 2100 },
    expectedSellingPricePerSqFt: { min: 100, max: 200_000, fallback: 6000 },
    siteDevAllowanceLakhs: { min: 0, max: 5_000, fallback: 0 },
    approvalsPaidFsiPct: { min: 0, max: 100, fallback: 20 },
    financeInterestPct: { min: 0, max: 100, fallback: 12 },
    marketingAdminPct: { min: 0, max: 50, fallback: 5 },
    landTransactionCostPct: { min: 0, max: 30, fallback: 6 },
    targetProfitMarginPct: { min: 0, max: 90, fallback: 18 },
    extraSiteDevLakhs: { min: 0, max: 5_000, fallback: 0 },
  },
} as const;

export function clampFinite(
  value: number,
  min: number,
  max: number,
  fallback: number
): number {
  if (!Number.isFinite(value)) return fallback;
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

interface ScenarioModifiers {
  name: 'Optimistic' | 'Base' | 'Downside';
  sellingPriceMultiplier: number;
  constructionCostMultiplier: number;
  extraSiteDevLakhs: number;
}

/**
 * Exact Deterministic Build-to-Sell Formulas (Indian Real Estate Math):
 * - Gross Built-Up Area (sq.ft) = Plot Area (sq.yd) * 9 * FSI
 * - Saleable Area (SBUA, sq.ft) = Gross Built-Up Area * Saleable Loading Factor
 * - Expected Revenue (R) = Saleable Area * Expected Selling Price
 * - Non-Land Project Costs (N) = (Gross Built-Up Area * Construction Cost)
 *     + Site Development Allowance + Approvals/Paid FSI + Finance Cost + Marketing/Admin
 * - Total Acquisition Cost = Land Purchase Price * (1 + T)
 * - Projected Profit = R - (N + Total Acquisition Cost)
 * - Profit Margin on Revenue = (Projected Profit / R) * 100
 * - Break-Even Selling Price = (N + Total Acquisition Cost) / Saleable Area
 * - Maximum Viable Acquisition Price (P) = [R * (1 - M) - N] / (1 + T)
 * - Max Viable Price per sq.yd = P / Plot Area (sq.yd)
 */
export function computeScenario(
  plotAreaSqYd: number,
  inputs: MarginGuardInputs,
  modifiers: ScenarioModifiers
): ScenarioResult {
  const b = MARGINGUARD_CONFIG.bounds;

  const safePlotSqYd = clampFinite(
    plotAreaSqYd,
    b.plotAreaSqYd.min,
    b.plotAreaSqYd.max,
    b.plotAreaSqYd.fallback
  );
  const fsi = clampFinite(inputs.assumedFSI, b.assumedFSI.min, b.assumedFSI.max, b.assumedFSI.fallback);
  const loadingFactor = clampFinite(
    inputs.saleableLoadingFactor,
    b.saleableLoadingFactor.min,
    b.saleableLoadingFactor.max,
    b.saleableLoadingFactor.fallback
  );

  const baseSellingRate = clampFinite(
    inputs.expectedSellingPricePerSqFt,
    b.expectedSellingPricePerSqFt.min,
    b.expectedSellingPricePerSqFt.max,
    b.expectedSellingPricePerSqFt.fallback
  );
  const baseConstCost = clampFinite(
    inputs.constructionCostPerSqFt,
    b.constructionCostPerSqFt.min,
    b.constructionCostPerSqFt.max,
    b.constructionCostPerSqFt.fallback
  );
  const baseSiteDev = clampFinite(
    inputs.siteDevAllowanceLakhs,
    b.siteDevAllowanceLakhs.min,
    b.siteDevAllowanceLakhs.max,
    b.siteDevAllowanceLakhs.fallback
  );
  const extraSiteDev = clampFinite(
    modifiers.extraSiteDevLakhs,
    b.extraSiteDevLakhs.min,
    b.extraSiteDevLakhs.max,
    b.extraSiteDevLakhs.fallback
  );

  const sellMult = clampFinite(modifiers.sellingPriceMultiplier, 0.1, 10, 1);
  const constMult = clampFinite(modifiers.constructionCostMultiplier, 0.1, 10, 1);

  const sellingPricePerSqFt = Math.max(baseSellingRate * sellMult, 1);
  const constructionCostPerSqFt = Math.max(baseConstCost * constMult, 1);
  const siteDevAllowanceLakhs = Math.max(baseSiteDev + extraSiteDev, 0);

  const approvalsPct = clampFinite(
    inputs.approvalsPaidFsiPct,
    b.approvalsPaidFsiPct.min,
    b.approvalsPaidFsiPct.max,
    b.approvalsPaidFsiPct.fallback
  );
  const financePct = clampFinite(
    inputs.financeInterestPct,
    b.financeInterestPct.min,
    b.financeInterestPct.max,
    b.financeInterestPct.fallback
  );
  const marketingPct = clampFinite(
    inputs.marketingAdminPct,
    b.marketingAdminPct.min,
    b.marketingAdminPct.max,
    b.marketingAdminPct.fallback
  );
  const txnPct = clampFinite(
    inputs.landTransactionCostPct,
    b.landTransactionCostPct.min,
    b.landTransactionCostPct.max,
    b.landTransactionCostPct.fallback
  );
  const targetMarginPct = clampFinite(
    inputs.targetProfitMarginPct,
    b.targetProfitMarginPct.min,
    b.targetProfitMarginPct.max,
    b.targetProfitMarginPct.fallback
  );
  const asking = clampFinite(
    inputs.askingPricePerSqYd,
    b.askingPricePerSqYd.min,
    b.askingPricePerSqYd.max,
    b.askingPricePerSqYd.fallback
  );

  const grossBuiltUpSqFt = safePlotSqYd * SQ_FT_PER_SQ_YD * fsi;
  const saleableAreaSqFt = grossBuiltUpSqFt * loadingFactor;
  const expectedRevenue = saleableAreaSqFt * sellingPricePerSqFt;

  const constructionTotal = grossBuiltUpSqFt * constructionCostPerSqFt;
  const siteDevTotal = siteDevAllowanceLakhs * 1e5;
  const approvalsTotal = constructionTotal * (approvalsPct / 100);
  const financeTotal = constructionTotal * (financePct / 100);
  const marketingTotal = expectedRevenue * (marketingPct / 100);

  const nonLandCost =
    constructionTotal + siteDevTotal + approvalsTotal + financeTotal + marketingTotal;

  const T = txnPct / 100;
  const M = targetMarginPct / 100;

  const landPurchasePrice = safePlotSqYd * asking;
  const totalAcquisitionCost = landPurchasePrice * (1 + T);
  const totalProjectCost = nonLandCost + totalAcquisitionCost;

  const projectedProfit = expectedRevenue - totalProjectCost;
  const marginOnRevenuePct =
    expectedRevenue > 0 ? (projectedProfit / expectedRevenue) * 100 : 0;
  const breakEvenPricePerSqFt =
    saleableAreaSqFt > 0 ? totalProjectCost / saleableAreaSqFt : 0;

  const rawMaxViableLandPrice = (expectedRevenue * (1 - M) - nonLandCost) / (1 + T);
  const maxViableLandPrice = Math.max(rawMaxViableLandPrice, 0);
  const maxViablePricePerSqYd = maxViableLandPrice / safePlotSqYd;

  const negotiationDeltaPerSqYd = asking - maxViablePricePerSqYd;
  const negotiationDeltaTotal = negotiationDeltaPerSqYd * safePlotSqYd;

  const overpricedPct =
    maxViablePricePerSqYd > 0
      ? ((asking - maxViablePricePerSqYd) / maxViablePricePerSqYd) * 100
      : 100;

  let verdict: 'GO' | 'NEGOTIATE' | 'NO-GO' = 'GO';
  if (marginOnRevenuePct < 0 || maxViablePricePerSqYd <= 0) {
    verdict = 'NO-GO';
  } else if (asking <= maxViablePricePerSqYd) {
    verdict = 'GO';
  } else if (
    overpricedPct > MARGINGUARD_CONFIG.verdict.overpricedNoGoCutoffPct ||
    marginOnRevenuePct < targetMarginPct * MARGINGUARD_CONFIG.verdict.minMarginThresholdFactor
  ) {
    verdict = 'NO-GO';
  } else {
    verdict = 'NEGOTIATE';
  }

  return {
    name: modifiers.name,
    sellingPricePerSqFt,
    constructionCostPerSqFt,
    siteDevAllowanceLakhs,
    grossBuiltUpSqFt,
    saleableAreaSqFt,
    expectedRevenue,
    constructionTotal,
    siteDevTotal,
    approvalsTotal,
    financeTotal,
    marketingTotal,
    nonLandCost,
    landPurchasePrice,
    totalAcquisitionCost,
    totalProjectCost,
    projectedProfit,
    marginOnRevenuePct,
    breakEvenPricePerSqFt,
    maxViableLandPrice,
    maxViablePricePerSqYd,
    verdict,
    overpricedPct,
    negotiationDeltaPerSqYd,
    negotiationDeltaTotal,
  };
}

export function computeAllScenarios(
  plotAreaSqYd: number,
  inputs: MarginGuardInputs,
  downsideExtraSiteDevLakhs: number
): {
  optimistic: ScenarioResult;
  base: ScenarioResult;
  downside: ScenarioResult;
} {
  const { optimistic: optCfg, base: baseCfg, downside: downCfg } = MARGINGUARD_CONFIG.scenarios;

  const optimistic = computeScenario(plotAreaSqYd, inputs, optCfg);
  const base = computeScenario(plotAreaSqYd, inputs, baseCfg);
  const downside = computeScenario(plotAreaSqYd, inputs, {
    ...downCfg,
    extraSiteDevLakhs: downsideExtraSiteDevLakhs,
  });

  return { optimistic, base, downside };
}

export function generateExecutiveSummary(params: {
  corridorName: string;
  plotAreaSqYd: number;
  builtUp2020: number;
  builtUp2026: number;
  terrainConcern: TerrainConcernLevel;
  base: ScenarioResult;
  downside: ScenarioResult;
  targetMarginPct: number;
  askingPricePerSqYd: number;
  appliedDownsideAllowanceLakhs: number;
}): string[] {
  const {
    corridorName,
    plotAreaSqYd,
    builtUp2020,
    builtUp2026,
    terrainConcern,
    base,
    downside,
    targetMarginPct,
    askingPricePerSqYd,
    appliedDownsideAllowanceLakhs,
  } = params;

  const clampedTargetMargin = clampFinite(
    targetMarginPct,
    MARGINGUARD_CONFIG.bounds.targetProfitMarginPct.min,
    MARGINGUARD_CONFIG.bounds.targetProfitMarginPct.max,
    MARGINGUARD_CONFIG.bounds.targetProfitMarginPct.fallback
  );
  const builtUpDeltaPp = (builtUp2026 - builtUp2020).toFixed(1);
  const lines: string[] = [];

  if (base.maxViablePricePerSqYd <= 0) {
    lines.push(
      `Project not viable at any land price: Under current sale rate, construction cost, and ${clampedTargetMargin}% target margin assumptions, non-land project costs absorb available revenue even at ₹0 land cost.`
    );
  } else if (base.verdict === 'GO') {
    lines.push(
      `Pricing looks healthy: At ${formatINR(Math.round(askingPricePerSqYd))}/sq. yd, this ${formatIndianNumber(Math.round(plotAreaSqYd))} sq. yd plot in ${corridorName} sits below your safe ceiling of ${formatINR(Math.round(base.maxViablePricePerSqYd))}/sq. yd, leaving an expected ${base.marginOnRevenuePct.toFixed(1)}% profit (${formatCrores(base.projectedProfit)}).`
    );
  } else if (base.verdict === 'NO-GO') {
    lines.push(
      `Walk away or re-underwrite: At ${formatINR(Math.round(askingPricePerSqYd))}/sq. yd, this ${formatIndianNumber(Math.round(plotAreaSqYd))} sq. yd plot in ${corridorName} exceeds your ${clampedTargetMargin}%-margin ceiling (${formatINR(Math.round(base.maxViablePricePerSqYd))}/sq. yd) by ${base.overpricedPct.toFixed(1)}%, compressing expected margin to ${base.marginOnRevenuePct.toFixed(1)}%.`
    );
  } else {
    lines.push(
      `Seller quote is above your target ceiling: At ${formatINR(Math.round(askingPricePerSqYd))}/sq. yd, this ${formatIndianNumber(Math.round(plotAreaSqYd))} sq. yd plot in ${corridorName} is ${base.overpricedPct.toFixed(1)}% over your ${clampedTargetMargin}%-profit limit (${formatINR(Math.round(base.maxViablePricePerSqYd))}/sq. yd). Negotiate a ${formatINR(Math.round(base.negotiationDeltaPerSqYd))}/sq. yd discount (${formatCrores(base.negotiationDeltaTotal)} total).`
    );
  }

  const landNote =
    terrainConcern === 'LOW TERRAIN CONCERN'
      ? 'Ground level and drainage look clear around this site.'
      : terrainConcern === 'MODERATE TERRAIN CONCERN'
      ? 'The plot sits slightly lower than nearby roads with a seasonal drain nearby—verify earth-filling and stormwater costs on site.'
      : 'Low coastal elevation and flat drainage require raised plinth and soil testing before committing.';

  lines.push(
    `Area growth & land check: Built-up development around ${corridorName} expanded by +${builtUpDeltaPp} percentage points since 2020 (now ${builtUp2026.toFixed(1)}% built-up). ${landNote}`
  );

  lines.push(
    `Worst-case cushion: If sale rates dip 7% and construction rises 8%${
      appliedDownsideAllowanceLakhs > 0
        ? ` (including your ₹${appliedDownsideAllowanceLakhs.toFixed(0)} Lakh site buffer)`
        : ''
    }, your net profit narrows to ${downside.marginOnRevenuePct.toFixed(1)}% (${formatCrores(downside.projectedProfit)}), with break-even at ${formatINR(Math.round(downside.breakEvenPricePerSqFt))}/sq. ft.`
  );

  return lines;
}
