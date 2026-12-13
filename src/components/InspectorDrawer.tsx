import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type {
  CorridorPreset,
  InfraPOI,
  MarginGuardInputs,
  ScenarioResult,
  TerrainConcernLevel,
} from '../types/terramargin';
import { formatCrores, formatINR, formatIndianNumber } from '../utils/formatters';
import { DealProfitTab } from './DealProfitTab';
import { AreaProofTab } from './AreaProofTab';

interface InspectorDrawerProps {
  open: boolean;
  onToggleOpen: () => void;
  parcelName: string;
  plotAreaSqYd: number;
  inputs: MarginGuardInputs;
  onChangeInputs: (patch: Partial<MarginGuardInputs>) => void;
  base: ScenarioResult;
  downside: ScenarioResult;
  preset: CorridorPreset;
  terrainConcern: TerrainConcernLevel;
  terrainSummaryLine: string;
  suggestedTerrainAllowanceLakhs: number;
  pois: InfraPOI[];
  appliedDownsideAllowanceLakhs: number;
  onApplyDownsideAllowance: (amountLakhs: number) => void;
}

export const InspectorDrawer: React.FC<InspectorDrawerProps> = ({
  open,
  onToggleOpen,
  parcelName,
  plotAreaSqYd,
  inputs,
  onChangeInputs,
  base,
  downside,
  preset,
  terrainConcern,
  terrainSummaryLine,
  suggestedTerrainAllowanceLakhs,
  pois,
  appliedDownsideAllowanceLakhs,
  onApplyDownsideAllowance,
}) => {
  const [activeTab, setActiveTab] = useState<'deal' | 'proof'>('deal');

  const verdictBadge =
    base.verdict === 'GO'
      ? {
          text: 'Top Pick — GO',
          cls: 'bg-[#166534]/10 text-[#166534] border-[#166534]/25',
          maxColor: 'text-[#166534]',
        }
      : base.verdict === 'NEGOTIATE'
      ? {
          text: 'Negotiate Price',
          cls: 'bg-[#C2410C]/10 text-[#C2410C] border-[#C2410C]/25',
          maxColor: 'text-[#C2410C]',
        }
      : {
          text: 'High Risk',
          cls: 'bg-[#991B1B]/10 text-[#991B1B] border-[#991B1B]/25',
          maxColor: 'text-[#991B1B]',
        };

  return (
    <>
      {/* Collapsed Expand Pill (shown when drawer is collapsed) */}
      {!open && (
        <button
          type="button"
          onClick={onToggleOpen}
          className="fixed top-16 right-4 z-[450] inline-flex items-center gap-1.5 rounded-xl border border-[#E5E2DC] bg-white/95 px-3 py-2 text-xs font-semibold text-[#18181B] shadow-sm backdrop-blur-sm hover:bg-[#F7F6F2] no-print"
        >
          <ChevronLeft className="h-4 w-4" />
          Open Inspector
        </button>
      )}

      {/* Thin Collapsible Right-Hand Floating Inspector Drawer (350px) */}
      <aside
        className={`fixed top-16 right-3 bottom-3 z-[450] w-[350px] max-w-[calc(100vw-24px)] flex flex-col rounded-2xl border border-[#E5E2DC] bg-[#F7F6F2] shadow-sm transition-transform duration-200 print-expand ${
          open ? 'translate-x-0' : 'translate-x-[380px] pointer-events-none'
        }`}
      >
        {/* TOP STICKY SUMMARY (Always Visible) */}
        <div className="shrink-0 rounded-t-2xl border-b border-[#E5E2DC] bg-white px-4 pt-3.5 pb-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span
                  className={`inline-flex rounded-md border px-2 py-0.5 text-[10px] font-bold tracking-wide ${verdictBadge.cls}`}
                >
                  {verdictBadge.text}
                </span>
                <span className="text-[11px] font-medium text-[#64625D] tabular-nums">
                  {formatIndianNumber(Math.round(plotAreaSqYd))} sq. yd
                </span>
              </div>
              <h2 className="mt-1 truncate text-sm font-bold text-[#18181B]" title={parcelName}>
                {parcelName}
              </h2>
            </div>

            <button
              type="button"
              onClick={onToggleOpen}
              title="Collapse sidebar"
              className="rounded-lg border border-[#E5E2DC] p-1 text-[#64625D] hover:bg-[#F7F6F2] hover:text-[#18181B] no-print"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Editable Asking Price + Side-by-Side Safe Max Price */}
          <div className="mt-2.5 grid grid-cols-2 gap-2.5">
            <div className="rounded-lg border border-[#E5E2DC] bg-[#F7F6F2]/70 px-2.5 py-2">
              <label className="block text-[10px] font-medium text-[#64625D]">
                Asking (₹/sq. yd)
              </label>
              <input
                type="number"
                min={0}
                step={500}
                value={Math.round(inputs.askingPricePerSqYd)}
                onChange={(e) => {
                  const raw = e.target.value;
                  const parsed = raw === '' ? 0 : Number(raw);
                  const clamped = Number.isFinite(parsed)
                    ? Math.min(2_000_000, Math.max(0, parsed))
                    : 0;
                  onChangeInputs({
                    askingPricePerSqYd: clamped,
                  });
                }}
                className="mt-0.5 w-full bg-transparent text-sm font-bold text-[#18181B] tabular-nums focus:outline-none"
              />
              <div className="text-[10px] text-[#64625D] tabular-nums">
                {formatCrores(base.landPurchasePrice)} total
              </div>
            </div>

            <div className="rounded-lg border border-[#E5E2DC] bg-white px-2.5 py-2">
              <div className="text-[10px] font-medium text-[#64625D]">Safe Max Price</div>
              <div
                className={`mt-0.5 text-sm font-bold tabular-nums ${verdictBadge.maxColor}`}
              >
                {formatINR(Math.round(base.maxViablePricePerSqYd))}
              </div>
              <div className="text-[10px] text-[#64625D] tabular-nums">
                at {inputs.targetProfitMarginPct}% target
              </div>
            </div>
          </div>

          {/* 1-Line Plain-English Negotiation Advice */}
          <p className="mt-2 text-[11px] leading-snug text-[#18181B]">
            {base.maxViablePricePerSqYd <= 0 ? (
              <span className="font-semibold text-[#991B1B]">
                Not viable at any land price under current sale rate &amp; cost assumptions.
              </span>
            ) : base.verdict === 'GO' ? (
              <>
                <strong className="text-[#166534] tabular-nums">
                  {formatINR(Math.round(Math.abs(base.negotiationDeltaPerSqYd)))}/sq. yd cushion
                </strong>{' '}
                below your safe ceiling.
              </>
            ) : (
              <>
                Negotiate{' '}
                <strong className="text-[#C2410C] tabular-nums">
                  -{formatINR(Math.round(base.negotiationDeltaPerSqYd))}/sq. yd
                </strong>{' '}
                ({formatCrores(base.negotiationDeltaTotal)}) to protect margin.
              </>
            )}
          </p>

          {/* 2 Clean Tabs */}
          <div className="mt-2.5 flex items-center gap-5 border-t border-[#E5E2DC] pt-0.5 no-print">
            <button
              type="button"
              onClick={() => setActiveTab('deal')}
              className={`relative py-2 text-xs font-semibold transition ${
                activeTab === 'deal' ? 'text-[#18181B]' : 'text-[#64625D] hover:text-[#18181B]'
              }`}
            >
              Deal &amp; Profit
              {activeTab === 'deal' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#18181B]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('proof')}
              className={`relative py-2 text-xs font-semibold transition ${
                activeTab === 'proof' ? 'text-[#18181B]' : 'text-[#64625D] hover:text-[#18181B]'
              }`}
            >
              Area Proof
              {activeTab === 'proof' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#18181B]" />
              )}
            </button>
          </div>
        </div>

        {/* SCROLLABLE TAB BODY */}
        <div className="flex-1 min-h-0 overflow-y-auto panel-scroll p-3.5 print-expand">
          {activeTab === 'deal' ? (
            <DealProfitTab
              growthSummaryLine={preset.growthSummaryLine}
              terrainConcern={terrainConcern}
              terrainSummaryLine={terrainSummaryLine}
              suggestedTerrainAllowanceLakhs={suggestedTerrainAllowanceLakhs}
              pois={pois}
              inputs={inputs}
              onChangeInputs={onChangeInputs}
              base={base}
              downside={downside}
              appliedDownsideAllowanceLakhs={appliedDownsideAllowanceLakhs}
              onApplyDownsideAllowance={onApplyDownsideAllowance}
            />
          ) : (
            <AreaProofTab preset={preset} pois={pois} />
          )}

          {/* Visible Screening Disclaimer & Data-As-Of Note */}
          <div className="mt-3.5 rounded-xl border border-[#E5E2DC] bg-white px-3 py-2.5 text-[10px] leading-relaxed text-[#64625D]">
            Indicative estimates only, based on static snapshot data (OSM &amp; Copernicus DEM: Dec
            2026; Dynamic World: 2020–Dec 2026). Not financial, legal or valuation advice. Verify
            title, zoning, GDCR and RERA compliance independently.
          </div>
        </div>
      </aside>
    </>
  );
};
