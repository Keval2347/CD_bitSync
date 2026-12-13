import React, { useState } from 'react';
import type {
  InfraPOI,
  MarginGuardInputs,
  ScenarioResult,
  TerrainConcernLevel,
} from '../types/terramargin';
import { formatCrores, formatINR } from '../utils/formatters';

interface DealProfitTabProps {
  growthSummaryLine: string;
  terrainConcern: TerrainConcernLevel;
  terrainSummaryLine: string;
  suggestedTerrainAllowanceLakhs: number;
  pois: InfraPOI[];
  inputs: MarginGuardInputs;
  onChangeInputs: (patch: Partial<MarginGuardInputs>) => void;
  base: ScenarioResult;
  downside: ScenarioResult;
  appliedDownsideAllowanceLakhs: number;
  onApplyDownsideAllowance: (amountLakhs: number) => void;
}

export const DealProfitTab: React.FC<DealProfitTabProps> = ({
  growthSummaryLine,
  terrainConcern,
  terrainSummaryLine,
  suggestedTerrainAllowanceLakhs,
  pois,
  inputs,
  onChangeInputs,
  base,
  downside,
  appliedDownsideAllowanceLakhs,
  onApplyDownsideAllowance,
}) => {
  const [bufferOverride, setBufferOverride] = useState<{
    forSuggested: number;
    value: number;
  } | null>(null);

  const bufferInputLakhs =
    bufferOverride && bufferOverride.forSuggested === suggestedTerrainAllowanceLakhs
      ? bufferOverride.value
      : suggestedTerrainAllowanceLakhs;

  const isLowTerrain = terrainConcern === 'LOW TERRAIN CONCERN';
  const highwayPoi = pois.find((p) => p.category === 'highway');
  const transitPoi = pois.find((p) => p.category === 'transit');
  const roadSummaryLine =
    highwayPoi && transitPoi
      ? `${highwayPoi.distanceKm.toFixed(1)} km to highway · ${transitPoi.distanceKm.toFixed(
          1
        )} km to transit`
      : 'Good arterial road access';

  return (
    <div className="space-y-3.5">
      {/* 3 Tiny 1-Line Status Rows */}
      <div className="rounded-xl border border-[#E5E2DC] bg-white divide-y divide-[#E5E2DC] text-xs">
        <div className="flex items-center justify-between gap-2 px-3 py-2">
          <span className="text-[#64625D] shrink-0">Area Growth</span>
          <span className="font-medium text-[#18181B] text-right truncate">
            {growthSummaryLine}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 px-3 py-2">
          <span className="text-[#64625D] shrink-0">Drainage &amp; Level</span>
          <span
            className={`font-medium text-right truncate ${
              isLowTerrain ? 'text-[#166534]' : 'text-[#C2410C]'
            }`}
            title={terrainSummaryLine}
          >
            {terrainSummaryLine}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 px-3 py-2">
          <span className="text-[#64625D] shrink-0">Road Access</span>
          <span className="font-medium text-[#18181B] text-right truncate tabular-nums">
            {roadSummaryLine}
          </span>
        </div>
      </div>

      {/* Editable Drainage Safety Buffer (Only shown if Moderate or High terrain concern) */}
      {!isLowTerrain && (
        <div className="rounded-xl border border-[#C2410C]/30 bg-[#FFF7ED] p-3">
          <div className="text-[11px] font-semibold text-[#18181B]">
            Drainage Safety Buffer (Worst-Case Only)
          </div>
          <p className="mt-0.5 text-[11px] leading-snug text-[#64625D]">
            Plot sits slightly low. Test extra earthwork &amp; drain budget:
          </p>
          <div className="mt-2 flex items-center gap-2 no-print">
            <div className="inline-flex items-center rounded-lg border border-[#E5E2DC] bg-white px-2 py-1">
              <span className="text-[11px] text-[#64625D] mr-1">₹</span>
              <input
                type="number"
                min={0}
                max={500}
                step={5}
                value={bufferInputLakhs}
                onChange={(e) => {
                  const parsed = Number(e.target.value);
                  const clamped = Number.isFinite(parsed)
                    ? Math.min(500, Math.max(0, parsed))
                    : 0;
                  setBufferOverride({
                    forSuggested: suggestedTerrainAllowanceLakhs,
                    value: clamped,
                  });
                }}
                className="w-12 text-xs font-semibold text-[#18181B] tabular-nums focus:outline-none"
              />
              <span className="text-[11px] text-[#64625D] ml-1">Lakh</span>
            </div>
            <button
              type="button"
              onClick={() => onApplyDownsideAllowance(bufferInputLakhs)}
              className="rounded-lg bg-[#C2410C] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#9A3412] transition"
            >
              {appliedDownsideAllowanceLakhs > 0 ? 'Update Buffer' : 'Apply Buffer'}
            </button>
          </div>
          {appliedDownsideAllowanceLakhs > 0 && (
            <div className="mt-1.5 text-[10px] font-semibold text-[#C2410C] tabular-nums">
              Active in Worst Case: ₹{appliedDownsideAllowanceLakhs} Lakh
            </div>
          )}
        </div>
      )}

      {/* 4 Essential Sliders */}
      <div className="rounded-xl border border-[#E5E2DC] bg-white p-3.5 space-y-3">
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-[#64625D]">Sale Rate (₹/sq. ft)</span>
            <span className="font-semibold text-[#18181B] tabular-nums">
              {formatINR(inputs.expectedSellingPricePerSqFt)}
            </span>
          </div>
          <input
            type="range"
            min={2500}
            max={12000}
            step={100}
            value={inputs.expectedSellingPricePerSqFt}
            onChange={(e) => {
              const parsed = Number(e.target.value);
              const clamped = Number.isFinite(parsed) ? Math.min(12000, Math.max(2500, parsed)) : 2500;
              onChangeInputs({ expectedSellingPricePerSqFt: clamped });
            }}
            className="w-full accent-[#18181B]"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-[#64625D]">Construction Cost (₹/sq. ft)</span>
            <span className="font-semibold text-[#18181B] tabular-nums">
              {formatINR(inputs.constructionCostPerSqFt)}
            </span>
          </div>
          <input
            type="range"
            min={1200}
            max={4500}
            step={50}
            value={inputs.constructionCostPerSqFt}
            onChange={(e) => {
              const parsed = Number(e.target.value);
              const clamped = Number.isFinite(parsed) ? Math.min(4500, Math.max(1200, parsed)) : 1200;
              onChangeInputs({ constructionCostPerSqFt: clamped });
            }}
            className="w-full accent-[#18181B]"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-[#64625D]">Target Profit (%)</span>
            <span className="font-semibold text-[#18181B] tabular-nums">
              {inputs.targetProfitMarginPct}%
            </span>
          </div>
          <input
            type="range"
            min={10}
            max={35}
            step={1}
            value={inputs.targetProfitMarginPct}
            onChange={(e) => {
              const parsed = Number(e.target.value);
              const clamped = Number.isFinite(parsed) ? Math.min(35, Math.max(10, parsed)) : 10;
              onChangeInputs({ targetProfitMarginPct: clamped });
            }}
            className="w-full accent-[#18181B]"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-[#64625D]">Permissible FSI (Verify AUDA)</span>
            <span className="font-semibold text-[#18181B] tabular-nums">
              {inputs.assumedFSI.toFixed(1)}
            </span>
          </div>
          <input
            type="range"
            min={1.8}
            max={4.0}
            step={0.1}
            value={inputs.assumedFSI}
            onChange={(e) => {
              const parsed = Number(e.target.value);
              const clamped = Number.isFinite(parsed) ? Math.min(4.0, Math.max(1.8, parsed)) : 1.8;
              onChangeInputs({ assumedFSI: clamped });
            }}
            className="w-full accent-[#18181B]"
          />
        </div>
      </div>

      {/* Compact Profit Summary */}
      <div className="rounded-xl border border-[#E5E2DC] bg-white p-3.5">
        <div className="text-[11px] font-semibold text-[#64625D] mb-2">Profit Summary</div>
        <div className="grid grid-cols-2 gap-2.5 text-xs tabular-nums">
          <div>
            <div className="text-[11px] text-[#64625D]">Expected Sales</div>
            <div className="font-bold text-[#18181B]">{formatCrores(base.expectedRevenue)}</div>
          </div>
          <div>
            <div className="text-[11px] text-[#64625D]">Total Cost</div>
            <div className="font-bold text-[#18181B]">{formatCrores(base.totalProjectCost)}</div>
          </div>
          <div>
            <div className="text-[11px] text-[#64625D]">Net Profit</div>
            <div
              className={`font-bold ${
                base.projectedProfit >= 0 ? 'text-[#166534]' : 'text-[#991B1B]'
              }`}
            >
              {formatCrores(base.projectedProfit)} ({base.marginOnRevenuePct.toFixed(1)}%)
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[#64625D]">Worst-Case Margin</div>
            <div
              className={`font-bold ${
                downside.marginOnRevenuePct >= inputs.targetProfitMarginPct
                  ? 'text-[#166534]'
                  : downside.marginOnRevenuePct >= 10
                  ? 'text-[#C2410C]'
                  : 'text-[#991B1B]'
              }`}
            >
              {downside.marginOnRevenuePct.toFixed(1)}%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
