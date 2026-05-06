import { useCallback, useRef, useState } from "react";
import { getCanvasPoint } from "@/features/drawing/engine/pointerUtils";
import type { Stroke } from "@/features/drawing/model/strokeTypes";
import {
  useSelectedColor,
  useSelectedOpacity,
  useSelectedTool,
  useSelectedWidth,
} from "@/stores/drawingStore";
import { createStrokeId } from "@/shared/utils/ids";
import { nowIso } from "@/shared/utils/dates";

type PointerDrawingOptions = {
  canvas: HTMLCanvasElement | null;
  zoom: number;
  onCompleteStroke: (stroke: Stroke) => void;
};

export function usePointerDrawing({
  canvas,
  zoom,
  onCompleteStroke,
}: PointerDrawingOptions) {
  const tool = useSelectedTool();
  const color = useSelectedColor();
  const width = useSelectedWidth();
  const opacity = useSelectedOpacity();
  const [activeStroke, setActiveStroke] = useState<Stroke | null>(null);
  const activeStrokeRef = useRef<Stroke | null>(null);

  const startStroke = useCallback(
    (event: React.PointerEvent<HTMLCanvasElement>) => {
      if (!canvas) {
        return;
      }

      event.currentTarget.setPointerCapture(event.pointerId);
      const point = getCanvasPoint(event.nativeEvent, canvas, zoom);
      const stroke = {
        id: createStrokeId(),
        tool,
        color,
        width,
        opacity,
        points: [point],
        createdAt: nowIso(),
      };

      activeStrokeRef.current = stroke;
      setActiveStroke(stroke);
    },
    [canvas, color, opacity, tool, width, zoom],
  );

  const continueStroke = useCallback(
    (event: React.PointerEvent<HTMLCanvasElement>) => {
      if (!canvas) {
        return;
      }

      const stroke = activeStrokeRef.current;

      if (!stroke) {
        return;
      }

      const nextStroke = {
        ...stroke,
        points: [
          ...stroke.points,
          getCanvasPoint(event.nativeEvent, canvas, zoom),
        ],
      };

      activeStrokeRef.current = nextStroke;
      setActiveStroke(nextStroke);
    },
    [canvas, zoom],
  );

  const endStroke = useCallback(
    (event: React.PointerEvent<HTMLCanvasElement>) => {
      event.currentTarget.releasePointerCapture(event.pointerId);
      const stroke = activeStrokeRef.current;
      activeStrokeRef.current = null;
      setActiveStroke(null);

      if (stroke && stroke.points.length > 0) {
        onCompleteStroke(stroke);
      }
    },
    [onCompleteStroke],
  );

  return {
    activeStroke,
    startStroke,
    continueStroke,
    endStroke,
    cancelStroke: endStroke,
  };
}
