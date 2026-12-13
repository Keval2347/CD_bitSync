import type {
  MarginGuardInputs,
  ScenarioResult,
  TerrainConcernLevel,
} from '../types/terramargin';
import { SQ_FT_PER_SQ_YD, formatCrores, formatINR, formatIndianNumber } from './formatters';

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
  const safePlotSqYd = Math.max(plotAreaSqYd, 1);
  const fsi = Math.max(inputs.assumedFSI, 0.1);
  const loadingFactor = Math.min(Math.max(inputs.saleableLoadingFactor, 1.0), 1.6);

  const sellingPricePerSqFt = Math.max(
    inputs.expectedSellingPricePerSqFt * modifiers.sellingPriceMultiplier,
    1
  );
  const constructionCostPerSqFt = Math.max(
    inputs.constructionCostPerSqFt * modifiers.constructionCostMultiplier,
    1
  );
  const siteDevAllowanceLakhs = Math.max(
    inputs.siteDevAllowanceLakhs + modifiers.extraSiteDevLakhs,
    0
  );

  const grossBuiltUpSqFt = safePlotSqYd * SQ_FT_PER_SQ_YD * fsi;
  const saleableAreaSqFt = grossBuiltUpSqFt * loadingFactor;
  const expectedRevenue = saleableAreaSqFt * sellingPricePerSqFt;

  const constructionTotal = grossBuiltUpSqFt * constructionCostPerSqFt;
  const siteDevTotal = siteDevAllowanceLakhs * 1e5;
  const approvalsTotal = constructionTotal * (inputs.approvalsPaidFsiPct / 100);
  const financeTotal = constructionTotal * (inputs.financeInterestPct / 100);
  const marketingTotal = expectedRevenue * (inputs.marketingAdminPct / 100);

  const nonLandCost =
    constructionTotal + siteDevTotal + approvalsTotal + financeTotal + marketingTotal;

  const T = Math.max(inputs.landTransactionCostPct, 0) / 100;
  const M = Math.min(Math.max(inputs.targetProfitMarginPct, 0), 90) / 100;

  const landPurchasePrice = safePlotSqYd * Math.max(inputs.askingPricePerSqYd, 0);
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

  const asking = Math.max(inputs.askingPricePerSqYd, 0);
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
  } else if (overpricedPct > 25 || marginOnRevenuePct < inputs.targetProfitMarginPct * 0.45) {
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
  const optimistic = computeScenario(plotAreaSqYd, inputs, {
    name: 'Optimistic',
    sellingPriceMultiplier: 1.07,
    constructionCostMultiplier: 0.96,
    extraSiteDevLakhs: 0,
  });

  const base = computeScenario(plotAreaSqYd, inputs, {
    name: 'Base',
    sellingPriceMultiplier: 1.0,
    constructionCostMultiplier: 1.0,
    extraSiteDevLakhs: 0,
  });

  const downside = computeScenario(plotAreaSqYd, inputs, {
    name: 'Downside',
    sellingPriceMultiplier: 0.93,
    constructionCostMultiplier: 1.08,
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

  const builtUpDelta = (builtUp2026 - builtUp2020).toFixed(0);
  const lines: string[] = [];

  if (base.verdict === 'GO') {
    lines.push(
      `Pricing looks healthy: At ${formatINR(Math.round(askingPricePerSqYd))}/sq. yd, this ${formatIndianNumber(Math.round(plotAreaSqYd))} sq. yd plot in ${corridorName} sits below your safe ceiling of ${formatINR(Math.round(base.maxViablePricePerSqYd))}/sq. yd, leaving an expected ${base.marginOnRevenuePct.toFixed(1)}% profit (${formatCrores(base.projectedProfit)}).`
    );
  } else {
    lines.push(
      `Seller quote is above your target ceiling: At ${formatINR(Math.round(askingPricePerSqYd))}/sq. yd, this ${formatIndianNumber(Math.round(plotAreaSqYd))} sq. yd plot in ${corridorName} is ${base.overpricedPct.toFixed(1)}% over your ${targetMarginPct}%-profit limit (${formatINR(Math.round(base.maxViablePricePerSqYd))}/sq. yd). Negotiate a ${formatINR(Math.round(base.negotiationDeltaPerSqYd))}/sq. yd discount (${formatCrores(base.negotiationDeltaTotal)} total).`
    );
  }

  const landNote =
    terrainConcern === 'LOW TERRAIN CONCERN'
      ? 'Ground level and drainage look clear around this site.'
      : terrainConcern === 'MODERATE TERRAIN CONCERN'
      ? 'The plot sits slightly lower than nearby roads with a seasonal drain nearby—verify earth-filling and stormwater costs on site.'
      : 'Low coastal elevation and flat drainage require raised plinth and soil testing before committing.';

  lines.push(
    `Area growth & land check: Built-up development around ${corridorName} expanded by +${builtUpDelta}% since 2020 (now ${builtUp2026.toFixed(0)}% built-up). ${landNote}`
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
