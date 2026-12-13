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

/**
 * Computes real geodesic area and perimeter using @turf/turf from [lat, lng][] vertices.
 */
export function computePolygonMetrics(vertices: [number, number][]): PolygonMetrics {
  if (vertices.length < 3) {
    const fallbackCenter: [number, number] = vertices[0] ?? [23.021, 72.4695];
    return {
      areaSqMeters: 0,
      areaSqYards: 0,
      areaSqFeet: 0,
      perimeterMeters: 0,
      centroid: fallbackCenter,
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
  // Remove closing duplicate vertex for consistency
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
