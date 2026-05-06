import { renderStroke } from "@/features/drawing/engine/drawStroke";
import type { CanvasBackground, CanvasDocument } from "@/features/drawing/model/canvasTypes";

export type CanvasViewport = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type CanvasRenderOptions = {
  viewport?: CanvasViewport;
};

function renderBackground(
  ctx: CanvasRenderingContext2D,
  background: CanvasBackground,
  width: number,
  height: number,
) {
  if (background.type === "transparent") {
    return;
  }

  if (background.type === "solid") {
    ctx.fillStyle = background.color;
    ctx.fillRect(0, 0, width, height);
    return;
  }

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
}

export function renderCanvas(
  canvas: HTMLCanvasElement,
  document: CanvasDocument,
  options: CanvasRenderOptions = {},
): void {
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    return;
  }

  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const viewport = options.viewport ?? {
    x: 0,
    y: 0,
    width: rect.width,
    height: rect.height,
  };

  canvas.width = Math.max(1, Math.ceil(viewport.width * dpr));
  canvas.height = Math.max(1, Math.ceil(viewport.height * dpr));

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, viewport.width, viewport.height);
  renderBackground(ctx, document.background, viewport.width, viewport.height);
  ctx.translate(-viewport.x, -viewport.y);

  for (const stroke of document.strokes) {
    renderStroke(ctx, stroke);
  }
}
