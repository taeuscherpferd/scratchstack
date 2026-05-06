import { useEffect } from "react";
import { renderCanvas } from "@/features/drawing/engine/renderCanvas";
import type { CanvasDocument } from "@/features/drawing/model/canvasTypes";

export function useCanvasRenderer(
  canvas: HTMLCanvasElement | null,
  document: CanvasDocument | null,
) {
  useEffect(() => {
    if (!canvas || !document) {
      return;
    }

    renderCanvas(canvas, document);
  }, [canvas, document]);
}
