import { useMemo, useState } from 'react';
import { ArrowLeftRight, Compass, MousePointerClick, Printer } from 'lucide-react';
import { AHMEDABAD_CORRIDORS } from './data/ahmedabadCorridors';
import type { CorridorId, MarginGuardInputs } from './types/terramargin';
import {
  buildCirclePolygon,
  computePolygonMetrics,
  recomputePoisForCentroid,
  resolveNearestCorridorContext,
} from './utils/geospatial';
import { computeAllScenarios } from './utils/marginguard';
import { MapViewport, type DrawShapeMode } from './components/MapViewport';
import { InspectorDrawer } from './components/InspectorDrawer';
import { ParcelComparisonModal } from './components/ParcelComparisonModal';
import { CorridorSearchDropdown } from './components/CorridorSearchDropdown';

export function App() {
  const initialCorridor = AHMEDABAD_CORRIDORS[1]; // South Bopal
  const initialParcel = initialCorridor.parcels[2]; // South Bopal SB-03 (Highland Core, GO)

  const [selectedCorridorId, setSelectedCorridorId] = useState<CorridorId>(initialCorridor.id);
  const [selectedParcelId, setSelectedParcelId] = useState<string>(initialParcel.id);
  const [recentParcelIds, setRecentParcelIds] = useState<[string, string]>([
    'shela-01',
    'sb-03',
  ]);

  const [customPolygon, setCustomPolygon] = useState<[number, number][] | null>(null);
  const [isCustomSelected, setIsCustomSelected] = useState(false);

  const [isDrawing, setIsDrawing] = useState(false);
  const [drawMode, setDrawMode] = useState<DrawShapeMode>('polygon');
  const [draftVertices, setDraftVertices] = useState<[number, number][]>([]);

  const [drawerOpen, setDrawerOpen] = useState(true);
  const [showComparison, setShowComparison] = useState(false);

  // Map Layer Toggles
  const [baseLayer, setBaseLayer] = useState<'street' | 'satellite'>('street');
  const [showDynamicWorld, setShowDynamicWorld] = useState(true);
  const [showTerrainZone, setShowTerrainZone] = useState(true);

  // Financial inputs & safety buffer
  const [inputs, setInputs] = useState<MarginGuardInputs>(initialParcel.financialDefaults);
  const [appliedDownsideAllowanceLakhs, setAppliedDownsideAllowanceLakhs] = useState<number>(0);

  const activeCorridor = useMemo(
    () => AHMEDABAD_CORRIDORS.find((c) => c.id === selectedCorridorId) ?? AHMEDABAD_CORRIDORS[0],
    [selectedCorridorId]
  );

  const activePresetParcel = useMemo(
    () =>
      activeCorridor.parcels.find((p) => p.id === selectedParcelId) ?? activeCorridor.parcels[0],
    [activeCorridor, selectedParcelId]
  );

  const activePolygon = useMemo<[number, number][]>(() => {
    if (isCustomSelected && customPolygon && customPolygon.length >= 3) {
      return customPolygon;
    }
    return activePresetParcel.polygon;
  }, [isCustomSelected, customPolygon, activePresetParcel]);

  const polygonMetrics = useMemo(() => computePolygonMetrics(activePolygon), [activePolygon]);

  // Resolve corridor context (for custom plot, auto-match nearest corridor)
  const geoContext = useMemo(() => {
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

    const resolved = resolveNearestCorridorContext(polygonMetrics.centroid, AHMEDABAD_CORRIDORS);
    const refParcel = resolved.nearestCorridor.parcels[0];
    return {
      parcelName: `Custom Plot (near ${resolved.nearestCorridor.name})`,
      preset: resolved.nearestCorridor,
      terrainConcern: refParcel.terrainConcern,
      terrainSummaryLine: refParcel.terrainSummaryLine,
      suggestedTerrainAllowanceLakhs: refParcel.suggestedTerrainAllowanceLakhs,
      pois: resolved.recomputedPois,
    };
  }, [isCustomSelected, activePresetParcel, activeCorridor, polygonMetrics.centroid]);

  // Financial scenarios
  const scenarios = useMemo(
    () =>
      computeAllScenarios(
        polygonMetrics.areaSqYards,
        inputs,
        appliedDownsideAllowanceLakhs
      ),
    [polygonMetrics.areaSqYards, inputs, appliedDownsideAllowanceLakhs]
  );

  const customBaseScenario = useMemo(() => {
    if (!customPolygon || customPolygon.length < 3) return null;
    const cm = computePolygonMetrics(customPolygon);
    return computeAllScenarios(cm.areaSqYards, inputs, appliedDownsideAllowanceLakhs).base;
  }, [customPolygon, inputs, appliedDownsideAllowanceLakhs]);

  // Handlers
  const handleSelectCorridor = (corridorId: CorridorId) => {
    const corridor = AHMEDABAD_CORRIDORS.find((c) => c.id === corridorId);
    if (!corridor) return;
    const firstParcel = corridor.parcels[0];
    setIsDrawing(false);
    setDraftVertices([]);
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

    for (const corridor of AHMEDABAD_CORRIDORS) {
      const found = corridor.parcels.find((p) => p.id === parcelId);
      if (found) {
        setIsDrawing(false);
        setDraftVertices([]);
        setIsCustomSelected(false);
        setSelectedCorridorId(corridor.id);
        setSelectedParcelId(found.id);
        setInputs(found.financialDefaults);
        setAppliedDownsideAllowanceLakhs(0);
        setDrawerOpen(true);
        setRecentParcelIds((prev) =>
          prev[1] === found.id ? prev : [prev[1], found.id]
        );
        return;
      }
    }
  };

  const handleStartDrawing = () => {
    setShowComparison(false);
    setIsDrawing(true);
    setDraftVertices([]);
  };

  const handleMapClickForDraw = (latlng: [number, number]) => {
    if (drawMode === 'circle') {
      setDraftVertices((prev) => (prev.length >= 2 ? [prev[0], latlng] : [...prev, latlng]));
    } else {
      setDraftVertices((prev) => [...prev, latlng]);
    }
  };

  const handleUndoDraftVertex = () => {
    setDraftVertices((prev) => prev.slice(0, -1));
  };

  const handleFinishDrawing = () => {
    let finalPoly: [number, number][] = [];
    if (drawMode === 'circle') {
      if (draftVertices.length < 2) return;
      finalPoly = buildCirclePolygon(draftVertices[0], draftVertices[1]);
    } else {
      if (draftVertices.length < 3) return;
      finalPoly = draftVertices;
    }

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
  };

  const handleUpdateInputs = (patch: Partial<MarginGuardInputs>) => {
    setInputs((prev) => ({ ...prev, ...patch }));
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#EFECE6] text-[#18181B] print-expand">
      {/* FULL-SCREEN INTERACTIVE MAP (100vw x 100vh) */}
      <div className="absolute inset-0 no-print">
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
      </div>

      {/* SLIM FLOATING TOP BAR */}
      <header className="fixed top-3 left-3 right-3 z-[500] pointer-events-none flex items-center justify-between gap-2 no-print">
        {/* Left Brand + Corridor Switcher + Draw */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E5E2DC] bg-white/95 px-2.5 py-1.5 backdrop-blur-sm shadow-sm">
          <div className="flex items-center gap-1.5 pr-1.5">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#18181B] text-white">
              <Compass className="h-3.5 w-3.5" />
            </div>
            <span className="text-xs font-bold tracking-tight text-[#18181B]">TerraMargin</span>
          </div>

          <span className="h-4 w-px bg-[#E5E2DC]" />

          <CorridorSearchDropdown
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

        {/* Right Compare Plots + Print Brief */}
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

      {/* COMPARE ANY 2 PLOTS MODAL */}
      {showComparison && (
        <ParcelComparisonModal
          initialPlotAId={recentParcelIds[0]}
          initialPlotBId={recentParcelIds[1]}
          onClose={() => setShowComparison(false)}
          onSelectPlotOnMap={(_, parcelId) => handleSelectParcel(parcelId)}
        />
      )}
    </div>
  );
}

export default App;
