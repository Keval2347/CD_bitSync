export type CorridorId = 'shela' | 'south-bopal' | 'sanand' | 'dholera';

export type ProjectType = 'Residential' | 'Commercial' | 'Mixed-Use' | 'Plotting';

export type TerrainConcernLevel =
  | 'LOW TERRAIN CONCERN'
  | 'MODERATE TERRAIN CONCERN'
  | 'HIGH TERRAIN CONCERN';

export interface LandCoverYearPoint {
  year: string;
  builtUp: number;
  vegetation: number;
  bareGround: number;
  water: number;
}

export interface InfraPOI {
  id: string;
  name: string;
  category: 'highway' | 'transit' | 'school' | 'hospital' | 'water';
  lat: number;
  lng: number;
  distanceKm: number;
}

export interface EvidenceReceipt {
  id: string;
  indicator: string;
  observedValue: string;
  dataSource: string;
  resolutionConfidence: string;
  status: 'low' | 'moderate' | 'high';
}

export interface MarginGuardInputs {
  askingPricePerSqYd: number;
  projectType: ProjectType;
  assumedFSI: number;
  saleableLoadingFactor: number;
  constructionCostPerSqFt: number;
  expectedSellingPricePerSqFt: number;
  siteDevAllowanceLakhs: number;
  approvalsPaidFsiPct: number;
  financeInterestPct: number;
  marketingAdminPct: number;
  landTransactionCostPct: number;
  targetProfitMarginPct: number;
}

export interface ParcelCandidate {
  id: string;
  corridorId: CorridorId;
  name: string;
  shapeLabel: string;
  polygon: [number, number][];
  terrainConcern: TerrainConcernLevel;
  terrainSummaryLine: string;
  suggestedTerrainAllowanceLakhs: number;
  financialDefaults: MarginGuardInputs;
}

export interface CorridorPreset {
  id: CorridorId;
  name: string;
  center: [number, number];
  landCoverHistory: LandCoverYearPoint[];
  growthSummaryLine: string;
  evidenceReceipts: EvidenceReceipt[];
  pois: InfraPOI[];
  parcels: ParcelCandidate[];
}

export interface ScenarioResult {
  name: 'Optimistic' | 'Base' | 'Downside';
  sellingPricePerSqFt: number;
  constructionCostPerSqFt: number;
  siteDevAllowanceLakhs: number;
  grossBuiltUpSqFt: number;
  saleableAreaSqFt: number;
  expectedRevenue: number;
  constructionTotal: number;
  siteDevTotal: number;
  approvalsTotal: number;
  financeTotal: number;
  marketingTotal: number;
  nonLandCost: number;
  landPurchasePrice: number;
  totalAcquisitionCost: number;
  totalProjectCost: number;
  projectedProfit: number;
  marginOnRevenuePct: number;
  breakEvenPricePerSqFt: number;
  maxViableLandPrice: number;
  maxViablePricePerSqYd: number;
  verdict: 'GO' | 'NEGOTIATE' | 'NO-GO';
  overpricedPct: number;
  negotiationDeltaPerSqYd: number;
  negotiationDeltaTotal: number;
}
