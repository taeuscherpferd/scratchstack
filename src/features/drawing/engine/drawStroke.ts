import type { Stroke } from "@/features/drawing/model/strokeTypes";

export function renderStroke(ctx: CanvasRenderingContext2D, stroke: Stroke) {
  if (stroke.points.length === 0) {
    return;
  }

  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = stroke.width;
  ctx.globalAlpha = stroke.opacity;

  if (stroke.tool === "eraser") {
    ctx.globalCompositeOperation = "destination-out";
    ctx.strokeStyle = "rgba(0, 0, 0, 1)";
  } else {
    ctx.globalCompositeOperation = "source-over";
    ctx.strokeStyle = stroke.color;
  }

  const [first, ...rest] = stroke.points;

  ctx.beginPath();
  ctx.moveTo(first.x, first.y);

  if (rest.length === 0) {
    ctx.arc(first.x, first.y, stroke.width / 2, 0, Math.PI * 2);
    ctx.fillStyle = stroke.tool === "eraser" ? "rgba(0, 0, 0, 1)" : stroke.color;
    ctx.fill();
    ctx.restore();
    return;
  }

  for (let index = 0; index < rest.length - 1; index += 1) {
    const current = rest[index];
    const next = rest[index + 1];
    const midX = (current.x + next.x) / 2;
    const midY = (current.y + next.y) / 2;
    ctx.quadraticCurveTo(current.x, current.y, midX, midY);
  }

  if (rest.length === 1) {
    ctx.lineTo(rest[0].x, rest[0].y);
  }

  ctx.stroke();
  ctx.restore();
}
