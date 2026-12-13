import React, { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ChevronDown, ChevronRight } from 'lucide-react';
import type { CorridorPreset, InfraPOI } from '../types/terramargin';

interface AreaProofTabProps {
  preset: CorridorPreset;
  pois: InfraPOI[];
}

export const AreaProofTab: React.FC<AreaProofTabProps> = ({ preset, pois }) => {
  const [showSources, setShowSources] = useState(false);

  const chartData = useMemo(
    () =>
      preset.landCoverHistory.map((pt) => ({
        year: pt.year,
        builtUp: Number(pt.builtUp.toFixed(1)),
      })),
    [preset.landCoverHistory]
  );

  const first = chartData[0];
  const last = chartData[chartData.length - 1];

  return (
    <div className="space-y-3.5">
      {/* Clean 2020–2026 Area Growth Chart */}
      <div className="rounded-xl border border-[#E5E2DC] bg-white p-3.5">
        <div className="mb-2">
          <h3 className="text-xs font-semibold text-[#18181B]">
            2020–2026 Area Growth
          </h3>
          <p className="text-[11px] text-[#64625D] tabular-nums">
            Built-up cover rose from <strong>{first.builtUp}%</strong> to{' '}
            <strong>{last.builtUp}%</strong>
          </p>
        </div>

        <div className="w-full" style={{ height: 180 }}>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={chartData} margin={{ top: 6, right: 6, left: -22, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E2DC" vertical={false} />
              <XAxis dataKey="year" tick={{ fontSize: 10, fill: '#64625D' }} axisLine={false} />
              <YAxis
                domain={[0, 100]}
                tickFormatter={(v) => `${v}%`}
                tick={{ fontSize: 10, fill: '#64625D' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                formatter={(value: unknown) => [`${Number(value).toFixed(1)}%`, 'Built-Up']}
                contentStyle={{
                  fontSize: '11px',
                  borderRadius: '8px',
                  borderColor: '#E5E2DC',
                }}
              />
              <Area
                type="monotone"
                dataKey="builtUp"
                stroke="#C2410C"
                fill="#C2410C"
                fillOpacity={0.18}
                strokeWidth={2}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Compact Nearest Landmarks */}
      <div className="rounded-xl border border-[#E5E2DC] bg-white overflow-hidden">
        <div className="border-b border-[#E5E2DC] px-3.5 py-2.5 text-xs font-semibold text-[#18181B]">
          Nearest Landmarks
        </div>
        <div className="divide-y divide-[#E5E2DC] text-xs">
          {pois.map((poi) => (
            <div key={poi.id} className="flex items-center justify-between gap-2 px-3.5 py-2">
              <span className="truncate text-[#18181B]" title={poi.name}>
                {poi.name}
              </span>
              <span className="shrink-0 font-semibold text-[#64625D] tabular-nums">
                {poi.distanceKm.toFixed(2)} km
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Collapsed Data Sources & Notes */}
      <div className="rounded-xl border border-[#E5E2DC] bg-white">
        <button
          type="button"
          onClick={() => setShowSources((v) => !v)}
          className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-[11px] font-semibold text-[#64625D] hover:text-[#18181B] transition"
        >
          <span>Data Sources &amp; Notes</span>
          {showSources ? (
            <ChevronDown className="h-3.5 w-3.5" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5" />
          )}
        </button>

        {showSources && (
          <div className="border-t border-[#E5E2DC] p-3 space-y-2 text-[11px] text-[#64625D]">
            <div className="font-semibold text-[#18181B]">Static Snapshot Dates (Data-as-of)</div>
            <ul className="space-y-0.5 text-[10px]">
              <li>• Parcel Boundaries &amp; POIs (OSM /api/0.6): Dec 2026</li>
              <li>• Built-Up Land-Cover History (Dynamic World 10m): 2020–Dec 2026</li>
              <li>• Terrain &amp; Drainage Elevations (Copernicus DEM via Open-Meteo): Dec 2026</li>
            </ul>
            {preset.evidenceReceipts.map((r) => (
              <div key={r.id} className="border-t border-[#E5E2DC]/60 pt-1.5">
                <div className="font-medium text-[#18181B]">
                  {r.indicator}: {r.dataSource}
                </div>
                <div>{r.resolutionConfidence}</div>
              </div>
            ))}
            <div className="rounded-lg bg-[#F7F6F2] p-2 text-[10px] leading-relaxed">
              Indicative estimates only, based on static snapshot data (OSM &amp; Copernicus DEM
              Dec 2026; Dynamic World 2020–Dec 2026). Not financial, legal or valuation advice.
              Verify title, zoning, GDCR and RERA compliance independently.
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
