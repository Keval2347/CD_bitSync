import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { ArrowLeftRight, Compass, MousePointerClick, Printer } from 'lucide-react';
import type { CorridorId, CorridorPreset, MarginGuardInputs } from './types/terramargin';
import {
  buildCirclePolygon,
  computePolygonMetrics,
  recomputePoisForCentroid,
  resolveNearestCorridorContext,
  validatePolygon,
} from './utils/geospatial';
import { computeAllScenarios, generateExecutiveSummary } from './utils/marginguard';
import { formatCrores, formatINR, formatIndianNumber } from './utils/formatters';
import { MapViewport, type DrawShapeMode } from './components/MapViewport';
import { InspectorDrawer } from './components/InspectorDrawer';
import { CorridorSearchDropdown } from './components/CorridorSearchDropdown';
import { ErrorBoundary } from './components/ErrorBoundary';

const ParcelComparisonModal = lazy(() =>
  import('./components/ParcelComparisonModal').then((m) => ({ default: m.ParcelComparisonModal }))
);

const FALLBACK_INPUTS: MarginGuardInputs = {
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

export function App() {
  const [corridors, setCorridors] = useState<CorridorPreset[] | null>(null);
  const [dataError, setDataError] = useState<string | null>(null);

  const [selectedCorridorId, setSelectedCorridorId] = useState<CorridorId>('south-bopal');
  const [selectedParcelId, setSelectedParcelId] = useState<string>('sb-03');
  const [recentParcelIds, setRecentParcelIds] = useState<[string, string]>(['shela-01', 'sb-03']);

  const [customPolygon, setCustomPolygon] = useState<[number, number][] | null>(null);
  const [isCustomSelected, setIsCustomSelected] = useState(false);

  const [isDrawing, setIsDrawing] = useState(false);
  const [drawMode, setDrawMode] = useState<DrawShapeMode>('polygon');
  const [draftVertices, setDraftVertices] = useState<[number, number][]>([]);
  const [drawError, setDrawError] = useState<string | null>(null);

  const [drawerOpen, setDrawerOpen] = useState(true);
  const [showComparison, setShowComparison] = useState(false);

  const [baseLayer, setBaseLayer] = useState<'street' | 'satellite'>('street');
  const [showDynamicWorld, setShowDynamicWorld] = useState(true);
  const [showTerrainZone, setShowTerrainZone] = useState(true);

  const [inputs, setInputs] = useState<MarginGuardInputs>(FALLBACK_INPUTS);
  const [appliedDownsideAllowanceLakhs, setAppliedDownsideAllowanceLakhs] = useState<number>(0);

  useEffect(() => {
    let cancelled = false;
    void import('./data/ahmedabadCorridors')
      .then((mod) => {
        if (cancelled) return;
        const loaded = mod.AHMEDABAD_CORRIDORS;
        setCorridors(loaded);
        const sb = loaded.find((c) => c.id === 'south-bopal') ?? loaded[0];
        const sb03 = sb?.parcels.find((p) => p.id === 'sb-03') ?? sb?.parcels[0];
        if (sb && sb03) {
          setSelectedCorridorId(sb.id);
          setSelectedParcelId(sb03.id);
          setInputs(sb03.financialDefaults);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setDataError(err instanceof Error ? err.message : 'Failed to load parcel dataset.');
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const activeCorridor = useMemo(() => {
    if (!corridors || corridors.length === 0) return null;
    return corridors.find((c) => c.id === selectedCorridorId) ?? corridors[0];
  }, [corridors, selectedCorridorId]);

  const activePresetParcel = useMemo(() => {
    if (!activeCorridor) return null;
    return activeCorridor.parcels.find((p) => p.id === selectedParcelId) ?? activeCorridor.parcels[0];
  }, [activeCorridor, selectedParcelId]);

  const activePolygon = useMemo<[number, number][]>(() => {
    if (isCustomSelected && customPolygon && customPolygon.length >= 3) {
      return customPolygon;
    }
    return activePresetParcel?.polygon ?? [];
  }, [isCustomSelected, customPolygon, activePresetParcel]);

  const polygonMetrics = useMemo(() => computePolygonMetrics(activePolygon), [activePolygon]);

  const geoContext = useMemo(() => {
    if (!corridors || !activeCorridor || !activePresetParcel) return null;

    if (!isCustomSelected) {
      return {
        parcelName: activePresetParcel.name,
        preset: activeCorridor,
        terrainConcern: activePresetParcel.terrainConcern,
        terrainSummaryLine: activePresetParcel.terrainSummaryLine,
        suggestedTerrainAllowanceLakhs: activePresetParcel.suggestedTerrainAllowanceLakhs,
        pois: recomputePoisForCentroid(polygonMetrics.centroid, activeCorridor.pois),
      };
    }

    const resolved = resolveNearestCorridorContext(polygonMetrics.centroid, corridors);
    const refParcel = resolved.nearestCorridor.parcels[0];
    return {
      parcelName: `Custom Plot (near ${resolved.nearestCorridor.name})`,
      preset: resolved.nearestCorridor,
      terrainConcern: refParcel.terrainConcern,
      terrainSummaryLine: refParcel.terrainSummaryLine,
      suggestedTerrainAllowanceLakhs: refParcel.suggestedTerrainAllowanceLakhs,
      pois: resolved.recomputedPois,
    };
  }, [corridors, activeCorridor, activePresetParcel, isCustomSelected, polygonMetrics.centroid]);

  const scenarios = useMemo(
    () => computeAllScenarios(polygonMetrics.areaSqYards, inputs, appliedDownsideAllowanceLakhs),
    [polygonMetrics.areaSqYards, inputs, appliedDownsideAllowanceLakhs]
  );

  const customBaseScenario = useMemo(() => {
    if (!customPolygon || customPolygon.length < 3) return null;
    const cm = computePolygonMetrics(customPolygon);
    return computeAllScenarios(cm.areaSqYards, inputs, appliedDownsideAllowanceLakhs).base;
  }, [customPolygon, inputs, appliedDownsideAllowanceLakhs]);

  const printSummaryLines = useMemo(() => {
    if (!geoContext) return [];
    const hist = geoContext.preset.landCoverHistory;
    return generateExecutiveSummary({
      corridorName: geoContext.parcelName,
      plotAreaSqYd: polygonMetrics.areaSqYards,
      builtUp2020: hist[0].builtUp,
      builtUp2026: hist[hist.length - 1].builtUp,
      terrainConcern: geoContext.terrainConcern,
      base: scenarios.base,
      downside: scenarios.downside,
      targetMarginPct: inputs.targetProfitMarginPct,
      askingPricePerSqYd: inputs.askingPricePerSqYd,
      appliedDownsideAllowanceLakhs,
    });
  }, [
    geoContext,
    polygonMetrics.areaSqYards,
    scenarios,
    inputs.targetProfitMarginPct,
    inputs.askingPricePerSqYd,
    appliedDownsideAllowanceLakhs,
  ]);

  const handleSelectCorridor = (corridorId: CorridorId) => {
    if (!corridors) return;
    const corridor = corridors.find((c) => c.id === corridorId);
    if (!corridor) return;
    const firstParcel = corridor.parcels[0];
    setIsDrawing(false);
    setDraftVertices([]);
    setDrawError(null);
    setIsCustomSelected(false);
    setSelectedCorridorId(corridor.id);
    setSelectedParcelId(firstParcel.id);
    setInputs(firstParcel.financialDefaults);
    setAppliedDownsideAllowanceLakhs(0);
  };

  const handleSelectParcel = (parcelId: string) => {
    if (parcelId === 'custom') {
      setIsCustomSelected(true);
      setDrawerOpen(true);
      return;
    }
    if (!corridors) return;

    for (const corridor of corridors) {
      const found = corridor.parcels.find((p) => p.id === parcelId);
      if (found) {
        setIsDrawing(false);
        setDraftVertices([]);
        setDrawError(null);
        setIsCustomSelected(false);
        setSelectedCorridorId(corridor.id);
        setSelectedParcelId(found.id);
        setInputs(found.financialDefaults);
        setAppliedDownsideAllowanceLakhs(0);
        setDrawerOpen(true);
        setRecentParcelIds((prev) => (prev[1] === found.id ? prev : [prev[1], found.id]));
        return;
      }
    }
  };

  const handleStartDrawing = () => {
    setShowComparison(false);
    setIsDrawing(true);
    setDraftVertices([]);
    setDrawError(null);
  };

  const handleMapClickForDraw = (latlng: [number, number]) => {
    setDrawError(null);
    if (drawMode === 'circle') {
      setDraftVertices((prev) => (prev.length >= 2 ? [prev[0], latlng] : [...prev, latlng]));
    } else {
      setDraftVertices((prev) => [...prev, latlng]);
    }
  };

  const handleUndoDraftVertex = () => {
    setDrawError(null);
    setDraftVertices((prev) => prev.slice(0, -1));
  };

  const handleFinishDrawing = () => {
    let finalPoly: [number, number][] = [];
    if (drawMode === 'circle') {
      if (draftVertices.length < 2) {
        setDrawError('Click a center point and an outer radius point to finish the circle.');
        return;
      }
      finalPoly = buildCirclePolygon(draftVertices[0], draftVertices[1]);
    } else {
      finalPoly = draftVertices;
    }

    const validation = validatePolygon(finalPoly);
    if (!validation.valid) {
      setDrawError(validation.error ?? 'Invalid plot geometry.');
      return;
    }

    setDrawError(null);
    setCustomPolygon(finalPoly);
    setIsCustomSelected(true);
    setIsDrawing(false);
    setDraftVertices([]);
    setAppliedDownsideAllowanceLakhs(0);
    setDrawerOpen(true);
  };

  const handleClearDrawing = () => {
    setIsDrawing(false);
    setDraftVertices([]);
    setDrawError(null);
  };

  const handleUpdateInputs = (patch: Partial<MarginGuardInputs>) => {
    setInputs((prev) => ({ ...prev, ...patch }));
  };

  if (dataError) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-[#F7F6F2] p-6">
        <div className="max-w-md rounded-xl border border-[#E5E2DC] bg-white p-5 text-xs">
          <div className="font-bold text-[#991B1B]">Dataset Load Error</div>
          <p className="mt-1 text-[#64625D]">{dataError}</p>
        </div>
      </div>
    );
  }

  if (!corridors || !activeCorridor || !geoContext) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-[#F7F6F2] text-xs font-medium text-[#64625D]">
        Loading Ahmedabad parcel data…
      </div>
    );
  }

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#EFECE6] text-[#18181B] print-expand">
      {/* FULL-SCREEN INTERACTIVE MAP (100vw x 100vh) */}
      <div className="absolute inset-0 no-print">
        <ErrorBoundary
          title="Map Render Error"
          fallbackMessage="The interactive map hit an unexpected error. Click Try Again to restore the map."
        >
          <MapViewport
            corridorId={geoContext.preset.id}
            center={isCustomSelected ? polygonMetrics.centroid : activeCorridor.center}
            corridorParcels={activeCorridor.parcels}
            selectedParcelId={selectedParcelId}
            onSelectParcel={handleSelectParcel}
            customPolygon={customPolygon}
            selectedCustomActive={isCustomSelected}
            customBaseScenario={customBaseScenario}
            isDrawing={isDrawing}
            drawMode={drawMode}
            onChangeDrawMode={(m) => {
              setDrawMode(m);
              setDraftVertices([]);
              setDrawError(null);
            }}
            draftVertices={draftVertices}
            onMapClickForDraw={handleMapClickForDraw}
            onUndoDraftVertex={handleUndoDraftVertex}
            onFinishDrawing={handleFinishDrawing}
            onClearDrawing={handleClearDrawing}
            baseLayer={baseLayer}
            onToggleBaseLayer={setBaseLayer}
            showDynamicWorld={showDynamicWorld}
            onToggleDynamicWorld={() => setShowDynamicWorld((v) => !v)}
            showTerrainZone={showTerrainZone}
            onToggleTerrainZone={() => setShowTerrainZone((v) => !v)}
            pois={geoContext.pois}
            drawerOpen={drawerOpen}
          />
        </ErrorBoundary>
      </div>

      {/* INLINE POLYGON VALIDATION ERROR BANNER */}
      {drawError && (
        <div
          role="alert"
          className="fixed top-28 left-4 z-[550] max-w-md rounded-xl border border-[#991B1B]/30 bg-white px-3.5 py-2.5 text-xs font-medium text-[#991B1B] shadow-sm no-print"
        >
          {drawError}
        </div>
      )}

      {/* SLIM FLOATING TOP BAR */}
      <header className="fixed top-3 left-3 right-3 z-[500] pointer-events-none flex items-center justify-between gap-2 no-print">
        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E5E2DC] bg-white/95 px-2.5 py-1.5 backdrop-blur-sm shadow-sm">
          <div className="flex items-center gap-1.5 pr-1.5">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#18181B] text-white">
              <Compass className="h-3.5 w-3.5" />
            </div>
            <span className="text-xs font-bold tracking-tight text-[#18181B]">TerraMargin</span>
          </div>

          <span className="h-4 w-px bg-[#E5E2DC]" />

          <CorridorSearchDropdown
            corridors={corridors}
            selectedCorridorId={selectedCorridorId}
            selectedParcelId={selectedParcelId}
            isCustomSelected={isCustomSelected}
            onSelectCorridor={handleSelectCorridor}
            onSelectParcel={handleSelectParcel}
          />

          <span className="h-4 w-px bg-[#E5E2DC]" />

          <button
            type="button"
            onClick={handleStartDrawing}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition border ${
              isDrawing || isCustomSelected
                ? 'border-[#166534] bg-[#166534]/10 text-[#166534]'
                : 'border-[#E5E2DC] bg-white text-[#18181B] hover:bg-[#F7F6F2]'
            }`}
          >
            <MousePointerClick className="h-3.5 w-3.5" />
            Draw Custom Plot
          </button>
        </div>

        <div className="pointer-events-auto flex items-center gap-1.5 rounded-xl border border-[#E5E2DC] bg-white/95 p-1.5 backdrop-blur-sm shadow-sm">
          <button
            type="button"
            onClick={() => setShowComparison(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E2DC] bg-white px-2.5 py-1 text-xs font-semibold text-[#18181B] hover:bg-[#F7F6F2] transition"
          >
            <ArrowLeftRight className="h-3.5 w-3.5 text-[#64625D]" />
            Compare Plots
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E2DC] bg-white px-2.5 py-1 text-xs font-semibold text-[#18181B] hover:bg-[#F7F6F2] transition"
          >
            <Printer className="h-3.5 w-3.5 text-[#64625D]" />
            Print Brief
          </button>
        </div>
      </header>

      {/* THIN COLLAPSIBLE RIGHT-HAND FLOATING INSPECTOR DRAWER (350px) */}
      <div className="no-print">
        <InspectorDrawer
          open={drawerOpen}
          onToggleOpen={() => setDrawerOpen((o) => !o)}
          parcelName={geoContext.parcelName}
          plotAreaSqYd={polygonMetrics.areaSqYards}
          inputs={inputs}
          onChangeInputs={handleUpdateInputs}
          base={scenarios.base}
          downside={scenarios.downside}
          preset={geoContext.preset}
          terrainConcern={geoContext.terrainConcern}
          terrainSummaryLine={geoContext.terrainSummaryLine}
          suggestedTerrainAllowanceLakhs={geoContext.suggestedTerrainAllowanceLakhs}
          pois={geoContext.pois}
          appliedDownsideAllowanceLakhs={appliedDownsideAllowanceLakhs}
          onApplyDownsideAllowance={setAppliedDownsideAllowanceLakhs}
        />
      </div>

      {/* PRINT-ONLY FEASIBILITY BRIEF */}
      <section className="hidden print-only bg-white p-6 text-xs text-[#18181B] space-y-4">
        <div className="border-b border-[#E5E2DC] pb-3">
          <h1 className="text-lg font-bold">TerraMargin — Pre-Acquisition Brief</h1>
          <div className="mt-1 text-[#64625D]">
            {geoContext.parcelName} · {formatIndianNumber(Math.round(polygonMetrics.areaSqYards))}{' '}
            sq. yd · {inputs.projectType}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 border border-[#E5E2DC] rounded-lg p-3 tabular-nums">
          <div>
            <div className="text-[10px] text-[#64625D]">Verdict</div>
            <div className="font-bold">{scenarios.base.verdict}</div>
          </div>
          <div>
            <div className="text-[10px] text-[#64625D]">Asking Price</div>
            <div className="font-bold">{formatINR(Math.round(inputs.askingPricePerSqYd))}/sq. yd</div>
          </div>
          <div>
            <div className="text-[10px] text-[#64625D]">Safe Max Price</div>
            <div className="font-bold">
              {formatINR(Math.round(scenarios.base.maxViablePricePerSqYd))}/sq. yd
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 border border-[#E5E2DC] rounded-lg p-3 tabular-nums">
          <div>
            <div className="text-[10px] text-[#64625D]">Expected Sales</div>
            <div className="font-bold">{formatCrores(scenarios.base.expectedRevenue)}</div>
          </div>
          <div>
            <div className="text-[10px] text-[#64625D]">Total Cost</div>
            <div className="font-bold">{formatCrores(scenarios.base.totalProjectCost)}</div>
          </div>
          <div>
            <div className="text-[10px] text-[#64625D]">Expected / Worst Margin</div>
            <div className="font-bold">
              {scenarios.base.marginOnRevenuePct.toFixed(1)}% /{' '}
              {scenarios.downside.marginOnRevenuePct.toFixed(1)}%
            </div>
          </div>
        </div>

        <div>
          <h2 className="font-bold mb-1">Summary</h2>
          <ul className="list-disc pl-4 space-y-1">
            {printSummaryLines.map((line, idx) => (
              <li key={idx}>{line}</li>
            ))}
          </ul>
        </div>

        <div className="border-t border-[#E5E2DC] pt-3 text-[10px] text-[#64625D]">
          Indicative estimates only, based on static snapshot data (OSM &amp; Copernicus DEM: Dec
          2026; Dynamic World: 2020–Dec 2026). Not financial, legal or valuation advice. Verify
          title, zoning, GDCR and RERA compliance independently.
        </div>
      </section>

      {/* COMPARE ANY 2 PLOTS MODAL (LAZY LOADED) */}
      {showComparison && (
        <Suspense fallback={null}>
          <ParcelComparisonModal
            corridors={corridors}
            initialPlotAId={recentParcelIds[0]}
            initialPlotBId={recentParcelIds[1]}
            onClose={() => setShowComparison(false)}
            onSelectPlotOnMap={(_, parcelId) => handleSelectParcel(parcelId)}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
