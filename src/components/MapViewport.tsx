import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { Check, Circle as CircleIcon, Pentagon, RotateCcw, Undo2 } from 'lucide-react';
import type { WaterFeature } from '../data/realOsmLayers';
import type {
  CorridorId,
  InfraPOI,
  ParcelCandidate,
  ScenarioResult,
} from '../types/terramargin';
import { buildCirclePolygon, computePolygonMetrics } from '../utils/geospatial';
import { CanvasHeatLayer } from '../utils/leafletHeatLayer';
import { computeScenario } from '../utils/marginguard';
import { formatINR, formatIndianNumber } from '../utils/formatters';

export type DrawShapeMode = 'polygon' | 'circle';

interface RealOsmLayersBundle {
  CORRIDOR_HEAT_POINTS: Record<CorridorId, [number, number, number][]>;
  CORRIDOR_LOW_ELEV_POINTS: Record<CorridorId, [number, number, number][]>;
  CORRIDOR_WATER_FEATURES: Record<CorridorId, WaterFeature[]>;
}

interface MapViewportProps {
  corridorId: CorridorId;
  center: [number, number];
  corridorParcels: ParcelCandidate[];
  selectedParcelId: string;
  onSelectParcel: (parcelId: string) => void;
  customPolygon: [number, number][] | null;
  selectedCustomActive: boolean;
  customBaseScenario: ScenarioResult | null;
  isDrawing: boolean;
  drawMode: DrawShapeMode;
  onChangeDrawMode: (mode: DrawShapeMode) => void;
  draftVertices: [number, number][];
  onMapClickForDraw: (latlng: [number, number]) => void;
  onUndoDraftVertex: () => void;
  onFinishDrawing: () => void;
  onClearDrawing: () => void;
  baseLayer: 'street' | 'satellite';
  onToggleBaseLayer: (layer: 'street' | 'satellite') => void;
  showDynamicWorld: boolean;
  onToggleDynamicWorld: () => void;
  showTerrainZone: boolean;
  onToggleTerrainZone: () => void;
  pois: InfraPOI[];
  drawerOpen: boolean;
}

const POI_COLORS: Record<InfraPOI['category'], string> = {
  highway: '#18181B',
  transit: '#2563EB',
  school: '#64625D',
  hospital: '#991B1B',
  water: '#0284C7',
};

const VERDICT_PALETTE = {
  GO: {
    color: '#166534',
    fillColor: '#86EFAC',
    label: 'Top Pick — GO',
  },
  NEGOTIATE: {
    color: '#D97706',
    fillColor: '#FDE68A',
    label: 'Negotiate Price',
  },
  'NO-GO': {
    color: '#DC2626',
    fillColor: '#FECACA',
    label: 'High Risk / Overpriced',
  },
} as const;

function getVerdictStyle(verdict: 'GO' | 'NEGOTIATE' | 'NO-GO', isSelected: boolean) {
  const palette = VERDICT_PALETTE[verdict];
  return {
    color: palette.color,
    fillColor: palette.fillColor,
    fillOpacity: isSelected ? 0.55 : 0.35,
    weight: isSelected ? 3.5 : 2,
    label: palette.label,
  };
}

function buildParcelTooltipNode(params: {
  title: string;
  subtitle: string;
  verdictLabel?: string;
  verdictColor?: string;
  safeMaxText?: string;
}): HTMLElement {
  const root = document.createElement('div');
  root.style.fontSize = '11px';
  root.style.lineHeight = '1.4';
  root.style.minWidth = '170px';

  const titleEl = document.createElement('div');
  titleEl.style.fontWeight = '700';
  titleEl.style.color = '#18181B';
  titleEl.textContent = params.title;
  root.appendChild(titleEl);

  const subEl = document.createElement('div');
  subEl.style.color = '#64625D';
  subEl.textContent = params.subtitle;
  root.appendChild(subEl);

  if (params.verdictLabel && params.verdictColor) {
    const verdictEl = document.createElement('div');
    verdictEl.style.marginTop = '3px';
    verdictEl.style.fontWeight = '700';
    verdictEl.style.color = params.verdictColor;
    verdictEl.textContent = params.verdictLabel;
    root.appendChild(verdictEl);
  }

  if (params.safeMaxText) {
    const maxEl = document.createElement('div');
    maxEl.style.color = '#18181B';
    maxEl.textContent = 'Safe Max: ';
    const strong = document.createElement('b');
    strong.textContent = params.safeMaxText;
    maxEl.appendChild(strong);
    root.appendChild(maxEl);
  }

  return root;
}

function buildPoiTooltipNode(name: string, distanceKm: number): HTMLElement {
  const root = document.createElement('div');
  root.style.fontSize = '11px';
  const strong = document.createElement('strong');
  strong.textContent = name;
  root.appendChild(strong);
  root.appendChild(document.createTextNode(` (${distanceKm.toFixed(2)} km)`));
  return root;
}

function buildSimpleTextNode(text: string): HTMLElement {
  const span = document.createElement('span');
  span.textContent = text;
  return span;
}

export const MapViewport: React.FC<MapViewportProps> = ({
  corridorId,
  center,
  corridorParcels,
  selectedParcelId,
  onSelectParcel,
  customPolygon,
  selectedCustomActive,
  customBaseScenario,
  isDrawing,
  drawMode,
  onChangeDrawMode,
  draftVertices,
  onMapClickForDraw,
  onUndoDraftVertex,
  onFinishDrawing,
  onClearDrawing,
  baseLayer,
  onToggleBaseLayer,
  showDynamicWorld,
  onToggleDynamicWorld,
  showTerrainZone,
  onToggleTerrainZone,
  pois,
  drawerOpen,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const streetTileRef = useRef<L.TileLayer | null>(null);
  const satelliteTileRef = useRef<L.TileLayer | null>(null);
  const growthHeatRef = useRef<CanvasHeatLayer | null>(null);
  const drainageHeatRef = useRef<CanvasHeatLayer | null>(null);
  const overlayGroupRef = useRef<L.LayerGroup | null>(null);
  const drawGroupRef = useRef<L.LayerGroup | null>(null);

  const [osmLayers, setOsmLayers] = useState<RealOsmLayersBundle | null>(null);

  const isDrawingRef = useRef(isDrawing);
  const onMapClickForDrawRef = useRef(onMapClickForDraw);
  const onSelectParcelRef = useRef(onSelectParcel);
  const [centerLat, centerLng] = center;

  useEffect(() => {
    let cancelled = false;
    void import('../data/realOsmLayers').then((mod) => {
      if (!cancelled) {
        setOsmLayers({
          CORRIDOR_HEAT_POINTS: mod.CORRIDOR_HEAT_POINTS,
          CORRIDOR_LOW_ELEV_POINTS: mod.CORRIDOR_LOW_ELEV_POINTS,
          CORRIDOR_WATER_FEATURES: mod.CORRIDOR_WATER_FEATURES,
        });
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    isDrawingRef.current = isDrawing;
    onMapClickForDrawRef.current = onMapClickForDraw;
    onSelectParcelRef.current = onSelectParcel;
  }, [isDrawing, onMapClickForDraw, onSelectParcel]);

  // Initialize Full-Screen Leaflet Map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [23.0209, 72.4665],
      zoom: 15,
      zoomControl: false,
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    const street = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    });

    const satellite = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      {
        attribution:
          'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
        maxZoom: 19,
      }
    );

    street.addTo(map);

    const growthHeat = new CanvasHeatLayer([], {
      radius: 24,
      maxOpacity: 0.52,
      gradient: {
        0.0: 'rgba(0,0,0,0)',
        0.25: '#FDE68A',
        0.55: '#F59E0B',
        0.8: '#C2410C',
        1.0: '#991B1B',
      },
    });

    const drainageHeat = new CanvasHeatLayer([], {
      radius: 42,
      maxOpacity: 0.45,
      gradient: {
        0.0: 'rgba(0,0,0,0)',
        0.3: '#BAE6FD',
        0.65: '#0EA5E9',
        1.0: '#0369A1',
      },
    });

    const overlayGroup = L.layerGroup().addTo(map);
    const drawGroup = L.layerGroup().addTo(map);

    map.on('click', (e: L.LeafletMouseEvent) => {
      if (isDrawingRef.current) {
        onMapClickForDrawRef.current([e.latlng.lat, e.latlng.lng]);
      }
    });

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    resizeObserver.observe(containerRef.current);

    mapRef.current = map;
    streetTileRef.current = street;
    satelliteTileRef.current = satellite;
    growthHeatRef.current = growthHeat;
    drainageHeatRef.current = drainageHeat;
    overlayGroupRef.current = overlayGroup;
    drawGroupRef.current = drawGroup;

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Switch base tile layer
  useEffect(() => {
    const map = mapRef.current;
    const street = streetTileRef.current;
    const satellite = satelliteTileRef.current;
    if (!map || !street || !satellite) return;

    if (baseLayer === 'satellite') {
      if (map.hasLayer(street)) map.removeLayer(street);
      if (!map.hasLayer(satellite)) satellite.addTo(map);
    } else {
      if (map.hasLayer(satellite)) map.removeLayer(satellite);
      if (!map.hasLayer(street)) street.addTo(map);
    }
  }, [baseLayer]);

  // Toggle Real OSM Building-Density Growth Heatmap
  useEffect(() => {
    const map = mapRef.current;
    const heat = growthHeatRef.current;
    if (!map || !heat) return;

    const pts = osmLayers?.CORRIDOR_HEAT_POINTS[corridorId] ?? [];
    heat.setPoints(pts);

    if (showDynamicWorld && pts.length > 0) {
      if (!map.hasLayer(heat)) heat.addTo(map);
    } else if (map.hasLayer(heat)) {
      map.removeLayer(heat);
    }
  }, [corridorId, showDynamicWorld, osmLayers]);

  // Toggle Real Copernicus DEM Low-Elevation Drainage Heatmap
  useEffect(() => {
    const map = mapRef.current;
    const drain = drainageHeatRef.current;
    if (!map || !drain) return;

    const pts = osmLayers?.CORRIDOR_LOW_ELEV_POINTS[corridorId] ?? [];
    drain.setPoints(pts);

    if (showTerrainZone && pts.length > 0) {
      if (!map.hasLayer(drain)) drain.addTo(map);
    } else if (map.hasLayer(drain)) {
      map.removeLayer(drain);
    }
  }, [corridorId, showTerrainZone, osmLayers]);

  // Cursor style when drawing
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.getContainer().style.cursor = isDrawing ? 'crosshair' : '';
  }, [isDrawing]);

  // Pan to corridor / parcel center cleanly
  useEffect(() => {
    const map = mapRef.current;
    if (!map || isDrawing) return;
    map.setView([centerLat, centerLng], 15, { animate: true });
  }, [centerLat, centerLng, isDrawing]);

  // Render real OSM water features, POIs, and real road-bounded color-coded parcels
  useEffect(() => {
    const group = overlayGroupRef.current;
    if (!group) return;
    group.clearLayers();

    // Real OSM water bodies & canals when Drainage Zones is active
    if (showTerrainZone && osmLayers) {
      const waters = osmLayers.CORRIDOR_WATER_FEATURES[corridorId] ?? [];
      waters.forEach((wf) => {
        if (wf.isPoly) {
          L.polygon(wf.coords, {
            color: '#0284C7',
            weight: 1.5,
            fillColor: '#38BDF8',
            fillOpacity: 0.35,
          })
            .bindTooltip(() => buildSimpleTextNode(wf.name))
            .addTo(group);
        } else {
          L.polyline(wf.coords, {
            color: '#0284C7',
            weight: 2.5,
            opacity: 0.85,
          })
            .bindTooltip(() => buildSimpleTextNode(wf.name))
            .addTo(group);
        }
      });
    }

    // Minimal clickable landmark pins
    pois.forEach((poi) => {
      const color = POI_COLORS[poi.category];
      const marker = L.circleMarker([poi.lat, poi.lng], {
        radius: 5.5,
        color: '#FFFFFF',
        weight: 1.8,
        fillColor: color,
        fillOpacity: 0.9,
      });
      marker.bindTooltip(() => buildPoiTooltipNode(poi.name, poi.distanceKm), {
        direction: 'top',
      });
      marker.addTo(group);
    });

    // Render all real OSM road-bounded candidate parcels in corridor
    corridorParcels.forEach((parcel) => {
      const metrics = computePolygonMetrics(parcel.polygon);
      const baseResult = computeScenario(metrics.areaSqYards, parcel.financialDefaults, {
        name: 'Base',
        sellingPriceMultiplier: 1,
        constructionCostMultiplier: 1,
        extraSiteDevLakhs: 0,
      });

      const isSelected = !selectedCustomActive && parcel.id === selectedParcelId;
      const style = getVerdictStyle(baseResult.verdict, isSelected);

      const poly = L.polygon(parcel.polygon, {
        color: style.color,
        weight: style.weight,
        fillColor: style.fillColor,
        fillOpacity: style.fillOpacity,
      });

      poly.bindTooltip(
        () =>
          buildParcelTooltipNode({
            title: parcel.name,
            subtitle: `${formatIndianNumber(Math.round(metrics.areaSqYards))} sq. yd · ${
              parcel.shapeLabel
            }`,
            verdictLabel: style.label,
            verdictColor: style.color,
            safeMaxText: `${formatINR(Math.round(baseResult.maxViablePricePerSqYd))}/sq. yd`,
          }),
        { sticky: true }
      );

      poly.on('click', (e) => {
        L.DomEvent.stopPropagation(e);
        if (!isDrawingRef.current) {
          onSelectParcelRef.current(parcel.id);
        }
      });

      poly.addTo(group);
    });

    // Render Custom Drawn Plot if active
    if (customPolygon && customPolygon.length >= 3) {
      const customMetrics = computePolygonMetrics(customPolygon);
      const verdict = customBaseScenario?.verdict ?? 'GO';
      const style = getVerdictStyle(verdict, selectedCustomActive);

      const customPoly = L.polygon(customPolygon, {
        color: style.color,
        weight: style.weight,
        fillColor: style.fillColor,
        fillOpacity: style.fillOpacity,
      });

      customPoly.bindTooltip(
        () =>
          buildParcelTooltipNode({
            title: 'Custom Drawn Plot',
            subtitle: `${formatIndianNumber(Math.round(customMetrics.areaSqYards))} sq. yd`,
            verdictLabel: customBaseScenario ? style.label : undefined,
            verdictColor: customBaseScenario ? style.color : undefined,
            safeMaxText: customBaseScenario
              ? `${formatINR(Math.round(customBaseScenario.maxViablePricePerSqYd))}/sq. yd`
              : undefined,
          }),
        { sticky: true }
      );

      customPoly.on('click', (e) => {
        L.DomEvent.stopPropagation(e);
        if (!isDrawingRef.current) {
          onSelectParcelRef.current('custom');
        }
      });

      customPoly.addTo(group);
    }
  }, [
    corridorId,
    corridorParcels,
    selectedParcelId,
    customPolygon,
    selectedCustomActive,
    customBaseScenario,
    showTerrainZone,
    pois,
    osmLayers,
  ]);

  // Render live drawing preview (Polygon or Circle)
  useEffect(() => {
    const drawGroup = drawGroupRef.current;
    if (!drawGroup) return;
    drawGroup.clearLayers();

    if (!isDrawing || draftVertices.length === 0) return;

    if (drawMode === 'circle') {
      if (draftVertices.length === 1) {
        L.circleMarker(draftVertices[0], {
          radius: 6,
          color: '#FFFFFF',
          weight: 2,
          fillColor: '#166534',
          fillOpacity: 1,
        }).addTo(drawGroup);
      } else if (draftVertices.length >= 2) {
        const circleVerts = buildCirclePolygon(draftVertices[0], draftVertices[1]);
        L.polygon(circleVerts, {
          color: '#166534',
          weight: 2.5,
          fillColor: '#86EFAC',
          fillOpacity: 0.35,
        }).addTo(drawGroup);
      }
      return;
    }

    if (draftVertices.length >= 2) {
      L.polyline(draftVertices, {
        color: '#18181B',
        weight: 2,
        dashArray: '5 5',
      }).addTo(drawGroup);
    }

    if (draftVertices.length >= 3) {
      L.polygon(draftVertices, {
        color: '#166534',
        weight: 2,
        fillColor: '#86EFAC',
        fillOpacity: 0.3,
      }).addTo(drawGroup);
    }

    draftVertices.forEach((pt, idx) => {
      L.circleMarker(pt, {
        radius: 5,
        color: '#FFFFFF',
        weight: 2,
        fillColor: idx === 0 ? '#166534' : '#18181B',
        fillOpacity: 1,
      }).addTo(drawGroup);
    });
  }, [isDrawing, drawMode, draftVertices]);

  const canFinishDraw =
    drawMode === 'circle' ? draftVertices.length >= 2 : draftVertices.length >= 3;

  return (
    <div className="relative h-full w-full bg-[#EFECE6]">
      <div ref={containerRef} className="h-full w-full" />

      {/* FLOATING DRAWING CONTROLS (only shown when drawing custom plot) */}
      {isDrawing && (
        <div
          className="absolute top-16 left-4 z-[450] flex flex-wrap items-center gap-2 rounded-xl border border-[#E5E2DC] bg-white/95 px-3 py-2 backdrop-blur-sm text-xs shadow-sm no-print"
          onClick={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
        >
          <div className="inline-flex rounded-lg border border-[#E5E2DC] bg-[#F7F6F2] p-0.5">
            <button
              type="button"
              onClick={() => onChangeDrawMode('polygon')}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold ${
                drawMode === 'polygon'
                  ? 'bg-[#18181B] text-white'
                  : 'text-[#64625D] hover:text-[#18181B]'
              }`}
            >
              <Pentagon className="h-3 w-3" />
              Any Shape
            </button>
            <button
              type="button"
              onClick={() => onChangeDrawMode('circle')}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold ${
                drawMode === 'circle'
                  ? 'bg-[#18181B] text-white'
                  : 'text-[#64625D] hover:text-[#18181B]'
              }`}
            >
              <CircleIcon className="h-3 w-3" />
              Circle
            </button>
          </div>

          <span className="text-[11px] font-medium text-[#18181B]">
            {drawMode === 'circle'
              ? draftVertices.length === 0
                ? 'Click circle center on map'
                : draftVertices.length === 1
                ? 'Click edge to set radius'
                : 'Circle ready'
              : `Click corners (${draftVertices.length} pts)`}
          </span>

          <button
            type="button"
            onClick={onUndoDraftVertex}
            disabled={draftVertices.length === 0}
            className="inline-flex items-center gap-1 rounded-md border border-[#E5E2DC] bg-white px-2 py-1 text-[11px] font-medium text-[#18181B] hover:bg-[#F7F6F2] disabled:opacity-40"
          >
            <Undo2 className="h-3 w-3" />
            Undo
          </button>

          <button
            type="button"
            onClick={onFinishDrawing}
            disabled={!canFinishDraw}
            className="inline-flex items-center gap-1 rounded-md bg-[#166534] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#14532D] disabled:opacity-40"
          >
            <Check className="h-3 w-3" />
            Finish Plot
          </button>

          <button
            type="button"
            onClick={onClearDrawing}
            className="inline-flex items-center gap-1 rounded-md border border-[#E5E2DC] bg-white px-2 py-1 text-[11px] font-medium text-[#64625D] hover:bg-[#F7F6F2]"
          >
            <RotateCcw className="h-3 w-3" />
            Cancel
          </button>
        </div>
      )}

      {/* BOTTOM-LEFT: MAP LEGEND + LAYER PILL BAR */}
      <div
        className={`absolute bottom-4 left-4 z-[400] flex flex-col gap-2 no-print transition-all ${
          drawerOpen ? 'max-w-[calc(100%-390px)]' : 'max-w-[calc(100%-80px)]'
        }`}
        onClick={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="inline-flex w-fit flex-wrap items-center gap-3 rounded-lg border border-[#E5E2DC] bg-white/95 px-3 py-1.5 backdrop-blur-sm text-[11px] font-medium text-[#18181B]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#86EFAC] border border-[#166534]" />
            Top Suggested
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FDE68A] border border-[#D97706]" />
            Negotiate
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FECACA] border border-[#DC2626]" />
            High Risk / Overpriced
          </span>
        </div>

        <div className="inline-flex w-fit flex-wrap items-center gap-1 rounded-xl border border-[#E5E2DC] bg-white/95 p-1 backdrop-blur-sm text-xs">
          <button
            type="button"
            onClick={() => onToggleBaseLayer('street')}
            className={`rounded-lg px-2.5 py-1 font-medium transition ${
              baseLayer === 'street'
                ? 'bg-[#18181B] text-white'
                : 'text-[#64625D] hover:text-[#18181B]'
            }`}
          >
            Map
          </button>
          <button
            type="button"
            onClick={() => onToggleBaseLayer('satellite')}
            className={`rounded-lg px-2.5 py-1 font-medium transition ${
              baseLayer === 'satellite'
                ? 'bg-[#18181B] text-white'
                : 'text-[#64625D] hover:text-[#18181B]'
            }`}
          >
            Satellite
          </button>

          <span className="h-4 w-px bg-[#E5E2DC] mx-0.5" />

          <button
            type="button"
            onClick={onToggleDynamicWorld}
            className={`rounded-lg px-2.5 py-1 font-medium transition ${
              showDynamicWorld
                ? 'bg-[#F7F6F2] text-[#18181B] border border-[#18181B]/25'
                : 'text-[#64625D] hover:text-[#18181B]'
            }`}
          >
            Growth Heatmap
          </button>

          <button
            type="button"
            onClick={onToggleTerrainZone}
            className={`rounded-lg px-2.5 py-1 font-medium transition ${
              showTerrainZone
                ? 'bg-[#F7F6F2] text-[#18181B] border border-[#18181B]/25'
                : 'text-[#64625D] hover:text-[#18181B]'
            }`}
          >
            Drainage Zones
          </button>
        </div>
      </div>
    </div>
  );
};
