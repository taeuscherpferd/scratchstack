import type { Stroke } from "@/features/drawing/model/strokeTypes";

export type CanvasBackground =
  | { type: "solid"; color: string }
  | { type: "transparent" }
  | { type: "grid"; color: string; spacing: number }
  | { type: "dots"; color: string; spacing: number };

export type CanvasDocument = {
  version: 1;
  width: number;
  height: number;
  background: CanvasBackground;
  strokes: Stroke[];
};
