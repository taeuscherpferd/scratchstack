import { useCallback, useMemo, useState } from "react";
import { useCanvasRenderer } from "@/features/drawing/hooks/useCanvasRenderer";
import { useCanvasResize } from "@/features/drawing/hooks/useCanvasResize";
import { usePointerDrawing } from "@/features/drawing/hooks/usePointerDrawing";
import { useActiveNote, useAddStrokeToActiveNote } from "@/stores/noteStore";
import type { CanvasDocument } from "@/features/drawing/model/canvasTypes";
import styles from "@/features/drawing/components/CanvasSurface.module.scss";

export const CanvasSurface = () => {
  const activeNote = useActiveNote();
  const addStrokeToActiveNote = useAddStrokeToActiveNote();
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null);
  const [resizeVersion, setResizeVersion] = useState(0);
  const requestRerender = useCallback(() => {
    setResizeVersion((version) => version + 1);
  }, []);
  const zoom = activeNote?.window.zoom ?? 1;
  const isTransparent = activeNote?.canvas.background.type === "transparent";
  const { activeStroke, startStroke, continueStroke, endStroke, cancelStroke } = usePointerDrawing({
    canvas,
    zoom,
    onCompleteStroke: addStrokeToActiveNote,
  });

  const renderedDocument = useMemo<CanvasDocument | null>(() => {
    if (!activeNote) {
      return null;
    }

    return {
      ...activeNote.canvas,
      strokes: activeStroke
        ? [...activeNote.canvas.strokes, activeStroke]
        : activeNote.canvas.strokes,
    };
  }, [activeNote, activeStroke, resizeVersion]);

  useCanvasRenderer(canvas, renderedDocument);
  useCanvasResize(canvas, requestRerender);

  const preventContextMenu = useCallback((event: React.MouseEvent<HTMLCanvasElement>) => {
    event.preventDefault();
  }, []);

  if (!activeNote) {
    return <section className={styles.surface} />;
  }

  return (
    <section className={styles.surface}>
      <canvas
        ref={setCanvas}
        className={`${styles.canvas} ${isTransparent ? styles.transparentCanvas : ""}`}
        onContextMenu={preventContextMenu}
        onPointerCancel={cancelStroke}
        onPointerDown={startStroke}
        onPointerMove={continueStroke}
        onPointerUp={endStroke}
      />
    </section>
  );
};
