import type { StrokePoint } from "@/features/drawing/model/strokeTypes";

export function getCanvasPoint(
  event: PointerEvent,
  canvas: HTMLCanvasElement,
  zoom: number,
): StrokePoint {
  const rect = canvas.getBoundingClientRect();
  const normalizedZoom = zoom > 0 ? zoom : 1;

  return {
    x: (event.clientX - rect.left) / normalizedZoom,
    y: (event.clientY - rect.top) / normalizedZoom,
    pressure: event.pressure > 0 ? event.pressure : undefined,
    timestamp: performance.now(),
  };
}
