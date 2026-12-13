import L from 'leaflet';

export interface HeatLayerOptions {
  radius?: number;
  maxOpacity?: number;
  gradient?: Record<number, string>;
}

const DEFAULT_GRADIENT: Record<number, string> = {
  0.0: 'rgba(0,0,0,0)',
  0.25: '#FEF08A',
  0.5: '#F59E0B',
  0.75: '#C2410C',
  1.0: '#991B1B',
};

function buildPalette(gradient: Record<number, string>): Uint8ClampedArray {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 1;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new Uint8ClampedArray(256 * 4);

  const grad = ctx.createLinearGradient(0, 0, 256, 0);
  Object.entries(gradient).forEach(([stop, color]) => {
    grad.addColorStop(Number(stop), color);
  });
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 1);
  return ctx.getImageData(0, 0, 256, 1).data;
}

/**
 * Custom HTML5 Canvas Kernel Density Heatmap Layer for Leaflet.
 * Renders real coordinate clusters smoothly without circular blob artifacts.
 */
export class CanvasHeatLayer extends L.Layer {
  private points: [number, number, number][];
  private radius: number;
  private maxOpacity: number;
  private palette: Uint8ClampedArray;
  private canvas: HTMLCanvasElement | null = null;
  private circleStamp: HTMLCanvasElement | null = null;
  private mapInstance: L.Map | null = null;

  constructor(points: [number, number, number][], options: HeatLayerOptions = {}) {
    super();
    this.points = points;
    this.radius = options.radius ?? 26;
    this.maxOpacity = options.maxOpacity ?? 0.58;
    this.palette = buildPalette(options.gradient ?? DEFAULT_GRADIENT);
  }

  setPoints(points: [number, number, number][]): void {
    this.points = points;
    this.redraw();
  }

  private buildStamp(r: number): HTMLCanvasElement {
    const stamp = document.createElement('canvas');
    const size = r * 2;
    stamp.width = size;
    stamp.height = size;
    const ctx = stamp.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(r, r, 0, r, r, r);
      grad.addColorStop(0, 'rgba(0,0,0,0.45)');
      grad.addColorStop(0.55, 'rgba(0,0,0,0.18)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    }
    return stamp;
  }

  onAdd(map: L.Map): this {
    this.mapInstance = map;
    const pane = map.getPane('overlayPane');
    if (!pane) return this;

    const canvas = L.DomUtil.create('canvas', 'leaflet-zoom-hide') as HTMLCanvasElement;
    canvas.style.position = 'absolute';
    canvas.style.pointerEvents = 'none';
    pane.appendChild(canvas);

    this.canvas = canvas;
    this.circleStamp = this.buildStamp(this.radius);

    map.on('moveend zoomend resize', this.redraw, this);
    this.redraw();
    return this;
  }

  onRemove(map: L.Map): this {
    map.off('moveend zoomend resize', this.redraw, this);
    if (this.canvas && this.canvas.parentNode) {
      this.canvas.parentNode.removeChild(this.canvas);
    }
    this.canvas = null;
    this.mapInstance = null;
    return this;
  }

  redraw = (): void => {
    const map = this.mapInstance;
    const canvas = this.canvas;
    const stamp = this.circleStamp;
    if (!map || !canvas || !stamp) return;

    const size = map.getSize();
    if (size.x === 0 || size.y === 0) return;

    const topLeft = map.containerPointToLayerPoint([0, 0]);
    L.DomUtil.setPosition(canvas, topLeft);

    canvas.width = size.x;
    canvas.height = size.y;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, size.x, size.y);

    if (this.points.length === 0) return;

    // Scale radius gently with zoom so street-level detail stays crisp
    const zoom = map.getZoom();
    const scale = Math.max(0.55, Math.min(1.35, Math.pow(2, (zoom - 15) * 0.45)));
    const drawR = Math.round(this.radius * scale);

    for (let i = 0; i < this.points.length; i++) {
      const [lat, lng, weight] = this.points[i];
      const pt = map.latLngToContainerPoint([lat, lng]);
      if (pt.x < -drawR || pt.y < -drawR || pt.x > size.x + drawR || pt.y > size.y + drawR) {
        continue;
      }
      ctx.globalAlpha = Math.min(Math.max(weight, 0.15), 1);
      ctx.drawImage(stamp, pt.x - drawR, pt.y - drawR, drawR * 2, drawR * 2);
    }

    ctx.globalAlpha = 1;
    const img = ctx.getImageData(0, 0, size.x, size.y);
    const data = img.data;
    const maxA = Math.round(255 * this.maxOpacity);

    for (let i = 0; i < data.length; i += 4) {
      const alpha = data[i + 3];
      if (alpha === 0) continue;
      // Boost contrast slightly for clear density gradients
      const idx = Math.min(255, Math.round(alpha * 1.35));
      const pIdx = idx * 4;
      data[i] = this.palette[pIdx];
      data[i + 1] = this.palette[pIdx + 1];
      data[i + 2] = this.palette[pIdx + 2];
      data[i + 3] = Math.min(maxA, Math.round((idx / 255) * maxA * 1.15));
    }

    ctx.putImageData(img, 0, 0);
  };
}
