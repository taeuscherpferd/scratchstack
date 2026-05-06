import { useEffect } from "react";

export function useCanvasResize(canvas: HTMLCanvasElement | null, onResize: () => void) {
  useEffect(() => {
    if (!canvas) {
      return;
    }

    const resizeObserver = new ResizeObserver(() => onResize());
    resizeObserver.observe(canvas);

    return () => resizeObserver.disconnect();
  }, [canvas, onResize]);
}
