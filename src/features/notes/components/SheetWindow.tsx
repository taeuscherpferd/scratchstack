import { useCallback } from "react";
import { CanvasSurface } from "@/features/drawing/components/CanvasSurface";
import { DrawingToolbar } from "@/features/drawing/components/DrawingToolbar";
import { useKeyboardShortcuts } from "@/features/drawing/hooks/useKeyboardShortcuts";
import { useAutosaveNote } from "@/features/notes/hooks/useAutosaveNote";
import { useReplaceActiveStrokes } from "@/stores/noteStore";
import { useHistoryStore } from "@/stores/historyStore";
import styles from "@/features/notes/components/SheetWindow.module.scss";

type SheetWindowProps = {
  onOpenStack: () => void;
};

export const SheetWindow = ({ onOpenStack }: SheetWindowProps) => {
  const replaceActiveStrokes = useReplaceActiveStrokes();
  const undo = useHistoryStore((state) => state.undo);
  const redo = useHistoryStore((state) => state.redo);
  const clear = useHistoryStore((state) => state.clear);

  useAutosaveNote();

  const applyHistoryResult = useCallback(
    (strokes: ReturnType<typeof undo>) => {
      if (strokes) {
        replaceActiveStrokes(strokes);
      }
    },
    [replaceActiveStrokes],
  );

  useKeyboardShortcuts({
    onUndo: () => applyHistoryResult(undo()),
    onRedo: () => applyHistoryResult(redo()),
    onClear: () => replaceActiveStrokes(clear()),
  });

  return (
    <section className={styles.window}>
      <CanvasSurface />
      <DrawingToolbar onOpenStack={onOpenStack} />
    </section>
  );
};
