import React, { useMemo, useState } from 'react';
import { Printer, X } from 'lucide-react';
import type { CorridorId, CorridorPreset, ParcelCandidate } from '../types/terramargin';
import { computePolygonMetrics } from '../utils/geospatial';
import { computeAllScenarios } from '../utils/marginguard';
import { formatCrores, formatINR, formatIndianNumber } from '../utils/formatters';

interface ParcelComparisonModalProps {
  corridors: CorridorPreset[];
  initialPlotAId: string;
  initialPlotBId: string;
  onClose: () => void;
  onSelectPlotOnMap: (corridorId: CorridorId, parcelId: string) => void;
}

export const ParcelComparisonModal: React.FC<ParcelComparisonModalProps> = ({
  corridors,
  initialPlotAId,
  initialPlotBId,
  onClose,
  onSelectPlotOnMap,
}) => {
  const allParcels = useMemo<ParcelCandidate[]>(
    () => corridors.flatMap((c) => c.parcels),
    [corridors]
  );

  const [plotAId, setPlotAId] = useState<string>(initialPlotAId);
  const [plotBId, setPlotBId] = useState<string>(initialPlotBId);

  const parcelA = allParcels.find((p) => p.id === plotAId) ?? allParcels[0];
  const parcelB = allParcels.find((p) => p.id === plotBId) ?? allParcels[6] ?? allParcels[1];

  const evalPlot = (parcel: ParcelCandidate) => {
    const corridor = corridors.find((c) => c.id === parcel.corridorId)!;
    const metrics = computePolygonMetrics(parcel.polygon);
    const scenarios = computeAllScenarios(
      metrics.areaSqYards,
      parcel.financialDefaults,
      parcel.suggestedTerrainAllowanceLakhs
    );
    return { parcel, corridor, metrics, scenarios };
  };

  const evalA = evalPlot(parcelA);
  const evalB = evalPlot(parcelB);

  const bIsBetter =
    evalB.scenarios.base.marginOnRevenuePct >= evalA.scenarios.base.marginOnRevenuePct;
  const winner = bIsBetter ? evalB : evalA;

  const verdictLabel = (v: 'GO' | 'NEGOTIATE' | 'NO-GO', overpricedPct: number) =>
    v === 'GO'
      ? 'Top Pick — GO'
      : v === 'NEGOTIATE'
      ? `Negotiate (-${overpricedPct.toFixed(1)}%)`
      : 'High Risk / Walk Away';

  const rows = [
    {
      label: 'Plot Size & Shape',
      valA: `${formatIndianNumber(Math.round(evalA.metrics.areaSqYards))} sq. yd (${
        evalA.parcel.shapeLabel
      })`,
      valB: `${formatIndianNumber(Math.round(evalB.metrics.areaSqYards))} sq. yd (${
        evalB.parcel.shapeLabel
      })`,
    },
    {
      label: 'Area Growth',
      valA: evalA.corridor.growthSummaryLine,
      valB: evalB.corridor.growthSummaryLine,
    },
    {
      label: 'Drainage & Land Level',
      valA: evalA.parcel.terrainSummaryLine,
      valB: evalB.parcel.terrainSummaryLine,
    },
    {
      label: 'Seller Asking Price',
      valA: `${formatINR(evalA.parcel.financialDefaults.askingPricePerSqYd)}/sq. yd`,
      valB: `${formatINR(evalB.parcel.financialDefaults.askingPricePerSqYd)}/sq. yd`,
    },
    {
      label: 'Safe Max Land Price',
      valA: `${formatINR(Math.round(evalA.scenarios.base.maxViablePricePerSqYd))}/sq. yd`,
      valB: `${formatINR(Math.round(evalB.scenarios.base.maxViablePricePerSqYd))}/sq. yd`,
    },
    {
      label: 'Expected Net Profit',
      valA: `${evalA.scenarios.base.marginOnRevenuePct.toFixed(1)}% (${formatCrores(
        evalA.scenarios.base.projectedProfit
      )})`,
      valB: `${evalB.scenarios.base.marginOnRevenuePct.toFixed(1)}% (${formatCrores(
        evalB.scenarios.base.projectedProfit
      )})`,
    },
    {
      label: 'Worst-Case Margin',
      valA: `${evalA.scenarios.downside.marginOnRevenuePct.toFixed(1)}%`,
      valB: `${evalB.scenarios.downside.marginOnRevenuePct.toFixed(1)}%`,
    },
    {
      label: 'Verdict',
      valA: verdictLabel(evalA.scenarios.base.verdict, evalA.scenarios.base.overpricedPct),
      valB: verdictLabel(evalB.scenarios.base.verdict, evalB.scenarios.base.overpricedPct),
    },
  ];

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#18181B]/40 p-4 backdrop-blur-[2px]">
      <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#E5E2DC] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E2DC] pb-4">
          <div>
            <h2 className="text-base font-bold text-[#18181B]">Compare Any 2 Plots</h2>
            <p className="text-xs text-[#64625D] mt-0.5">
              Side-by-side comparison of land drainage, safe price ceiling, and worst-case margin
            </p>
          </div>

          <div className="flex items-center gap-2 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E2DC] bg-white px-3 py-1.5 text-xs font-semibold text-[#18181B] hover:bg-[#F7F6F2]"
            >
              <Printer className="h-3.5 w-3.5" />
              Print Brief
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1 rounded-lg bg-[#18181B] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#27272A]"
            >
              <X className="h-3.5 w-3.5" />
              Close
            </button>
          </div>
        </div>

        {/* Plot Selectors */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 no-print">
          <div>
            <label className="block text-[11px] font-medium text-[#64625D] mb-1">Plot 1</label>
            <select
              value={parcelA.id}
              onChange={(e) => setPlotAId(e.target.value)}
              className="w-full rounded-lg border border-[#E5E2DC] bg-[#F7F6F2] px-3 py-2 text-xs font-semibold text-[#18181B]"
            >
              {allParcels.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-[#64625D] mb-1">Plot 2</label>
            <select
              value={parcelB.id}
              onChange={(e) => setPlotBId(e.target.value)}
              className="w-full rounded-lg border border-[#E5E2DC] bg-[#F7F6F2] px-3 py-2 text-xs font-semibold text-[#18181B]"
            >
              {allParcels.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Recommended Winner Callout */}
        <div className="mt-4 rounded-xl border border-[#166534]/25 bg-[#166534]/5 p-3.5 text-xs text-[#18181B]">
          <span className="inline-flex rounded bg-[#166534] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white mr-2">
            Recommended Deal
          </span>
          <strong>{winner.parcel.name}</strong> delivers{' '}
          <strong className="tabular-nums">
            {winner.scenarios.base.marginOnRevenuePct.toFixed(1)}%
          </strong>{' '}
          expected profit with a safe ceiling of{' '}
          <strong className="tabular-nums">
            {formatINR(Math.round(winner.scenarios.base.maxViablePricePerSqYd))}/sq. yd
          </strong>
          .
        </div>

        {/* Comparison Table */}
        <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5E2DC]">
          <table className="w-full text-left text-xs tabular-nums">
            <thead className="bg-[#F7F6F2] text-[11px] font-semibold text-[#64625D] border-b border-[#E5E2DC]">
              <tr>
                <th className="px-4 py-3 w-1/3">Comparison Point</th>
                <th className="px-4 py-3 w-1/3">
                  {evalA.parcel.name}
                  {!bIsBetter && (
                    <span className="ml-2 rounded bg-[#166534] px-1.5 py-0.5 text-[10px] font-semibold text-white">
                      Stronger
                    </span>
                  )}
                </th>
                <th className="px-4 py-3 w-1/3">
                  {evalB.parcel.name}
                  {bIsBetter && (
                    <span className="ml-2 rounded bg-[#166534] px-1.5 py-0.5 text-[10px] font-semibold text-white">
                      Stronger
                    </span>
                  )}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E2DC]">
              {rows.map((r) => (
                <tr key={r.label}>
                  <td className="px-4 py-2.5 font-medium text-[#64625D]">{r.label}</td>
                  <td className="px-4 py-2.5 text-[#18181B]">{r.valA}</td>
                  <td className="px-4 py-2.5 text-[#18181B]">{r.valB}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex flex-wrap justify-end gap-2 no-print">
          <button
            type="button"
            onClick={() => {
              onSelectPlotOnMap(evalA.parcel.corridorId, evalA.parcel.id);
              onClose();
            }}
            className="rounded-lg border border-[#E5E2DC] bg-white px-3.5 py-2 text-xs font-semibold text-[#18181B] hover:bg-[#F7F6F2]"
          >
            Open {evalA.parcel.name}
          </button>
          <button
            type="button"
            onClick={() => {
              onSelectPlotOnMap(evalB.parcel.corridorId, evalB.parcel.id);
              onClose();
            }}
            className="rounded-lg bg-[#166534] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#14532D]"
          >
            Open {evalB.parcel.name}
          </button>
        </div>

        <p className="mt-4 border-t border-[#E5E2DC] pt-3 text-[10px] leading-relaxed text-[#64625D]">
          Indicative estimates only, based on static snapshot data (OSM &amp; Copernicus DEM: Dec
          2026; Dynamic World: 2020–Dec 2026). Not financial, legal or valuation advice. Verify
          title, zoning, GDCR and RERA compliance independently.
        </p>
      </div>
    </div>
  );
};
