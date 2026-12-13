import * as turf from '@turf/turf';
import type { CorridorPreset, InfraPOI } from '../types/terramargin';
import { sqMetersToSqYards, sqYardsToSqFeet } from './formatters';

export interface PolygonMetrics {
  areaSqMeters: number;
  areaSqYards: number;
  areaSqFeet: number;
  perimeterMeters: number;
  centroid: [number, number]; // [lat, lng]
}

export interface PolygonValidationResult {
  valid: boolean;
  error?: string;
  areaSqYards?: number;
}

const MIN_PARCEL_SQ_YD = 50;
const MAX_PARCEL_SQ_YD = 5_000_000;

/**
 * Validates drawn polygon vertices for coordinate bounds, distinctness,
 * self-intersections (via turf.kinks), and plausible parcel area (50 to 5,000,000 sq.yd).
 */
export function validatePolygon(vertices: [number, number][]): PolygonValidationResult {
  if (!Array.isArray(vertices) || vertices.length < 3) {
    return { valid: false, error: 'Draw at least 3 points to form a closed plot.' };
  }

  for (let i = 0; i < vertices.length; i++) {
    const pt = vertices[i];
    if (!Array.isArray(pt) || pt.length < 2) {
      return { valid: false, error: 'Invalid plot coordinate detected.' };
    }
    const [lat, lng] = pt;
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
      return { valid: false, error: 'Plot coordinates must be finite numbers.' };
    }
    if (lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      return { valid: false, error: 'Plot coordinates are outside valid latitude/longitude bounds.' };
    }
  }

  // Require at least 3 distinct vertices
  const distinct = new Set(vertices.map(([lat, lng]) => `${lat.toFixed(7)},${lng.toFixed(7)}`));
  if (distinct.size < 3) {
    return { valid: false, error: 'Plot must have at least 3 distinct corners.' };
  }

  // Deduplicate consecutive identical points before building ring
  const cleaned: [number, number][] = [];
  for (const [lat, lng] of vertices) {
    const prev = cleaned[cleaned.length - 1];
    if (!prev || prev[0] !== lat || prev[1] !== lng) {
      cleaned.push([lat, lng]);
    }
  }
  if (cleaned.length < 3) {
    return { valid: false, error: 'Plot must have at least 3 distinct corners.' };
  }

  const ring = cleaned.map(([lat, lng]) => [lng, lat]);
  const first = ring[0];
  const last = ring[ring.length - 1];
  if (first[0] !== last[0] || first[1] !== last[1]) {
    ring.push([first[0], first[1]]);
  }

  const polygon = turf.polygon([ring]);
  const kinks = turf.kinks(polygon);
  if (kinks.features.length > 0) {
    return {
      valid: false,
      error: 'Plot boundary crosses itself (self-intersecting polygon). Undo or redraw corners in order.',
    };
  }

  const areaSqMeters = turf.area(polygon);
  const areaSqYards = sqMetersToSqYards(areaSqMeters);

  if (!Number.isFinite(areaSqYards) || areaSqYards <= 0) {
    return { valid: false, error: 'Plot has zero area. Place corners around an enclosed shape.' };
  }
  if (areaSqYards < MIN_PARCEL_SQ_YD) {
    return {
      valid: false,
      error: `Plot is too small (${Math.round(areaSqYards)} sq. yd). Minimum supported size is ${MIN_PARCEL_SQ_YD} sq. yd.`,
    };
  }
  if (areaSqYards > MAX_PARCEL_SQ_YD) {
    return {
      valid: false,
      error: `Plot exceeds maximum supported size (${MAX_PARCEL_SQ_YD.toLocaleString('en-IN')} sq. yd).`,
    };
  }

  return { valid: true, areaSqYards };
}

/**
 * Computes real geodesic area and perimeter using @turf/turf from [lat, lng][] vertices.
 */
export function computePolygonMetrics(vertices: [number, number][]): PolygonMetrics {
  const validation = validatePolygon(vertices);
  if (!validation.valid) {
    const firstValid = vertices.find(
      (v) => Number.isFinite(v?.[0]) && Number.isFinite(v?.[1]) && v[0] >= -90 && v[0] <= 90
    );
    return {
      areaSqMeters: 0,
      areaSqYards: 0,
      areaSqFeet: 0,
      perimeterMeters: 0,
      centroid: firstValid ?? [23.021, 72.4695],
    };
  }

  const ring = vertices.map(([lat, lng]) => [lng, lat]);
  const first = ring[0];
  const last = ring[ring.length - 1];
  if (first[0] !== last[0] || first[1] !== last[1]) {
    ring.push([first[0], first[1]]);
  }

  const polygon = turf.polygon([ring]);
  const areaSqMeters = turf.area(polygon);
  const line = turf.lineString(ring);
  const perimeterMeters = turf.length(line, { units: 'meters' });
  const center = turf.centroid(polygon).geometry.coordinates;

  const areaSqYards = sqMetersToSqYards(areaSqMeters);
  const areaSqFeet = sqYardsToSqFeet(areaSqYards);

  return {
    areaSqMeters,
    areaSqYards,
    areaSqFeet,
    perimeterMeters,
    centroid: [center[1], center[0]],
  };
}

/**
 * Converts a circle center [lat, lng] and edge point [lat, lng] into a smooth 32-point [lat, lng][] polygon.
 */
export function buildCirclePolygon(
  center: [number, number],
  edgePoint: [number, number]
): [number, number][] {
  const from = turf.point([center[1], center[0]]);
  const to = turf.point([edgePoint[1], edgePoint[0]]);
  const radiusKm = Math.max(turf.distance(from, to, { units: 'kilometers' }), 0.015);
  const circle = turf.circle(from, radiusKm, { steps: 32, units: 'kilometers' });
  const coords = circle.geometry.coordinates[0];
  return coords.slice(0, -1).map(([lng, lat]) => [lat, lng]);
}

/**
 * Recomputes exact geodesic distances from any parcel centroid to a corridor's POIs.
 */
export function recomputePoisForCentroid(
  centroid: [number, number],
  pois: InfraPOI[]
): InfraPOI[] {
  const targetPt = turf.point([centroid[1], centroid[0]]);
  return pois.map((poi) => {
    const pPt = turf.point([poi.lng, poi.lat]);
    const distKm = turf.distance(targetPt, pPt, { units: 'kilometers' });
    return {
      ...poi,
      distanceKm: Number(distKm.toFixed(2)),
    };
  });
}

/**
 * Finds the nearest pre-cached corridor to a custom drawn polygon centroid
 * and recalculates exact geodesic distances to that corridor's POIs.
 */
export function resolveNearestCorridorContext(
  centroid: [number, number],
  corridors: CorridorPreset[]
): {
  nearestCorridor: CorridorPreset;
  distanceToCorridorKm: number;
  recomputedPois: InfraPOI[];
} {
  const targetPt = turf.point([centroid[1], centroid[0]]);

  let best = corridors[0];
  let bestDist = Infinity;

  for (const c of corridors) {
    const cPt = turf.point([c.center[1], c.center[0]]);
    const d = turf.distance(targetPt, cPt, { units: 'kilometers' });
    if (d < bestDist) {
      bestDist = d;
      best = c;
    }
  }

  return {
    nearestCorridor: best,
    distanceToCorridorKm: Number(bestDist.toFixed(2)),
    recomputedPois: recomputePoisForCentroid(centroid, best.pois),
  };
}
