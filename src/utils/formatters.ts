export const SQ_FT_PER_SQ_YD = 9;
export const SQ_M_PER_SQ_YD = 0.83612736;

export function sqMetersToSqYards(sqMeters: number): number {
  if (!Number.isFinite(sqMeters) || sqMeters <= 0) return 0;
  return sqMeters / SQ_M_PER_SQ_YD;
}

export function sqYardsToSqFeet(sqYards: number): number {
  if (!Number.isFinite(sqYards) || sqYards <= 0) return 0;
  return sqYards * SQ_FT_PER_SQ_YD;
}

export function formatIndianNumber(value: number, maximumFractionDigits = 0): string {
  if (!Number.isFinite(value)) return '0';
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits,
  }).format(value);
}

export function formatINR(value: number, maximumFractionDigits = 0): string {
  if (!Number.isFinite(value)) return '₹0';
  return `₹${formatIndianNumber(value, maximumFractionDigits)}`;
}

export function formatCrores(inrValue: number, decimals = 2): string {
  if (!Number.isFinite(inrValue)) return '₹0.00 Cr';
  const cr = inrValue / 1e7;
  return `₹${cr.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })} Cr`;
}

export function formatLakhs(inrValue: number, decimals = 1): string {
  if (!Number.isFinite(inrValue)) return '₹0.0 Lakh';
  const lakhs = inrValue / 1e5;
  return `₹${lakhs.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })} Lakh`;
}

export function formatCompactINR(inrValue: number): string {
  if (!Number.isFinite(inrValue)) return '₹0';
  const abs = Math.abs(inrValue);
  if (abs >= 1e7) {
    return formatCrores(inrValue, 2);
  }
  if (abs >= 1e5) {
    return formatLakhs(inrValue, 1);
  }
  return formatINR(inrValue, 0);
}
