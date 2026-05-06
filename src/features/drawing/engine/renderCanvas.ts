import { renderStroke } from "@/features/drawing/engine/drawStroke";
import type { CanvasBackground, CanvasDocument } from "@/features/drawing/model/canvasTypes";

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

export function renderCanvas(canvas: HTMLCanvasElement, document: CanvasDocument): void {
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    return;
  }

  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();

  canvas.width = Math.max(1, Math.floor(rect.width * dpr));
  canvas.height = Math.max(1, Math.floor(rect.height * dpr));

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, rect.width, rect.height);
  renderBackground(ctx, document.background, rect.width, rect.height);

  for (const stroke of document.strokes) {
    renderStroke(ctx, stroke);
  }
}
