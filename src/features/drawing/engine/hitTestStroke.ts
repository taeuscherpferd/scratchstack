import type { Stroke, StrokePoint } from "@/features/drawing/model/strokeTypes";

export function hitTestStroke(_stroke: Stroke, _point: StrokePoint) {
  return false;
}
