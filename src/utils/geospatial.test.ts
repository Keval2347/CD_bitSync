import { describe, expect, it } from 'vitest';
import { computePolygonMetrics, validatePolygon } from './geospatial';

describe('validatePolygon & computePolygonMetrics', () => {
  it('accepts a valid ~100m x 100m square near Ahmedabad and computes expected area', () => {
    // At ~23°N: 0.000903 deg lat ≈ 100m, 0.000976 deg lng ≈ 100m -> ~10,000 m² ≈ 11,960 sq.yd
    const square: [number, number][] = [
      [23.0, 72.46],
      [23.0, 72.460976],
      [23.000903, 72.460976],
      [23.000903, 72.46],
    ];
    const v = validatePolygon(square);
    expect(v.valid).toBe(true);

    const metrics = computePolygonMetrics(square);
    expect(metrics.areaSqMeters).toBeGreaterThan(9500);
    expect(metrics.areaSqMeters).toBeLessThan(10500);
    expect(metrics.areaSqYards).toBeGreaterThan(11300);
    expect(metrics.areaSqYards).toBeLessThan(12600);
    expect(metrics.areaSqFeet).toBeCloseTo(metrics.areaSqYards * 9, 4);
  });

  it('rejects self-intersecting bow-tie polygons', () => {
    const bowtie: [number, number][] = [
      [23.0, 72.46],
      [23.001, 72.461],
      [23.001, 72.46],
      [23.0, 72.461],
    ];
    const v = validatePolygon(bowtie);
    expect(v.valid).toBe(false);
    expect(v.error).toContain('self-intersecting');
  });

  it('rejects fewer than 3 distinct points, tiny areas < 50 sq.yd, and out-of-range coordinates', () => {
    expect(validatePolygon([[23.0, 72.46], [23.0, 72.46], [23.001, 72.461]]).valid).toBe(false);
    expect(validatePolygon([[95, 72.46], [23.0, 72.461], [23.001, 72.46]]).valid).toBe(false);

    // ~2m x 2m square (~4.8 sq.yd < 50 sq.yd)
    const tiny: [number, number][] = [
      [23.0, 72.46],
      [23.0, 72.46002],
      [23.00002, 72.46002],
      [23.00002, 72.46],
    ];
    const tinyRes = validatePolygon(tiny);
    expect(tinyRes.valid).toBe(false);
    expect(tinyRes.error).toContain('too small');
  });
});
