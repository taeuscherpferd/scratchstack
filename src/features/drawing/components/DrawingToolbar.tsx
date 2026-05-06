import type { MouseEvent } from "react";
import {
  Brush,
  Clipboard,
  Copy,
  Eraser,
  FileImage,
  Layers,
  Pin,
  PinOff,
  Plus,
  RotateCcw,
  RotateCw,
  SquareDashed,
  Trash2,
} from "lucide-react";
import { writeImage } from "@tauri-apps/plugin-clipboard-manager";
import { save } from "@tauri-apps/plugin-dialog";
import { writeFile } from "@tauri-apps/plugin-fs";
import {
  blobToBytes,
  exportCanvasDocument,
  exportCanvasImage,
} from "@/features/drawing/engine/canvasExport";
import { ColorPicker } from "@/features/drawing/components/ColorPicker";
import { StrokeWidthPicker } from "@/features/drawing/components/StrokeWidthPicker";
import { setAlwaysOnTop } from "@/features/window/services/windowService";
import { useSelectedTool, useSetTool } from "@/stores/drawingStore";
import {
  useActiveNote,
  useCreateNote,
  useReplaceActiveStrokes,
  useSaveActiveNote,
  useUpdateActiveNote,
} from "@/stores/noteStore";
import { useCanRedo, useCanUndo, useHistoryStore } from "@/stores/historyStore";
import { IconButton } from "@/shared/components/IconButton";
import { Divider } from "@/shared/components/Divider";
import styles from "@/features/drawing/components/DrawingToolbar.module.scss";

type DrawingToolbarProps = {
  onOpenStack: () => void;
};

export const DrawingToolbar = ({ onOpenStack }: DrawingToolbarProps) => {
  const activeNote = useActiveNote();
  const selectedTool = useSelectedTool();
  const setTool = useSetTool();
  const createNote = useCreateNote();
  const saveActiveNote = useSaveActiveNote();
  const replaceActiveStrokes = useReplaceActiveStrokes();
  const updateActiveNote = useUpdateActiveNote();
  const canUndo = useCanUndo();
  const canRedo = useCanRedo();
  const undo = useHistoryStore((state) => state.undo);
  const redo = useHistoryStore((state) => state.redo);
  const clear = useHistoryStore((state) => state.clear);

  const applyStrokes = (strokes: ReturnType<typeof undo>) => {
    if (strokes) {
      replaceActiveStrokes(strokes);
    }
  };

  const handleClear = () => {
    replaceActiveStrokes(clear());
  };

  const handleTogglePin = async () => {
    if (!activeNote) {
      return;
    }

    const alwaysOnTop = !activeNote.window.alwaysOnTop;
    await setAlwaysOnTop(alwaysOnTop);
    updateActiveNote({
      ...activeNote,
      updatedAt: new Date().toISOString(),
      window: {
        ...activeNote.window,
        alwaysOnTop,
      },
    });
  };

  const handleToggleTransparentBackground = () => {
    if (!activeNote) {
      return;
    }

    const isTransparent = activeNote.canvas.background.type === "transparent";
    updateActiveNote({
      ...activeNote,
      updatedAt: new Date().toISOString(),
      canvas: {
        ...activeNote.canvas,
        background: isTransparent ? { type: "solid", color: "#ffffff" } : { type: "transparent" },
      },
    });
  };

  const handleExport = async () => {
    if (!activeNote) {
      return;
    }

    const path = await save({
      defaultPath: `${activeNote.title}.png`,
      filters: [{ name: "PNG image", extensions: ["png"] }],
    });

    if (!path) {
      return;
    }

    const blob = await exportCanvasDocument(activeNote.canvas);
    await writeFile(path, await blobToBytes(blob));
  };

  const handleCopy = async (event: MouseEvent<HTMLButtonElement>) => {
    if (!activeNote) {
      return;
    }

    const image = await exportCanvasImage(activeNote.canvas, {
      includeBackground: !event.altKey,
    });

    try {
      await writeImage(image);
    } finally {
      await image.close();
    }
  };

  return (
    <div className={styles.toolbar} aria-label="Drawing tools">
      <IconButton
        label={activeNote?.window.alwaysOnTop ? "Unpin" : "Pin"}
        isActive={activeNote?.window.alwaysOnTop ?? false}
        onClick={() => void handleTogglePin()}
      >
        {activeNote?.window.alwaysOnTop ? <PinOff size={18} /> : <Pin size={18} />}
      </IconButton>
      <Divider />
      <IconButton
        label="Pen"
        isActive={selectedTool === "pen"}
        onClick={() => setTool("pen")}
      >
        <Brush size={18} />
      </IconButton>
      <IconButton
        label="Eraser"
        isActive={selectedTool === "eraser"}
        onClick={() => setTool("eraser")}
      >
        <Eraser size={18} />
      </IconButton>
      <StrokeWidthPicker />
      <ColorPicker />
      <IconButton
        label="Transparent background"
        isActive={activeNote?.canvas.background.type === "transparent"}
        onClick={handleToggleTransparentBackground}
      >
        <SquareDashed size={18} />
      </IconButton>
      <Divider />
      <IconButton label="Undo" disabled={!canUndo} onClick={() => applyStrokes(undo())}>
        <RotateCcw size={18} />
      </IconButton>
      <IconButton label="Redo" disabled={!canRedo} onClick={() => applyStrokes(redo())}>
        <RotateCw size={18} />
      </IconButton>
      <IconButton label="Clear" onClick={handleClear}>
        <Trash2 size={18} />
      </IconButton>
      <Divider />
      <IconButton
        label="Copy PNG. Alt-click copies without background"
        onClick={(event) => void handleCopy(event)}
      >
        <Copy size={18} />
      </IconButton>
      <IconButton label="Export PNG" onClick={() => void handleExport()}>
        <FileImage size={18} />
      </IconButton>
      <IconButton label="New sheet" onClick={() => void createNote()}>
        <Plus size={18} />
      </IconButton>
      <IconButton label="Stack" onClick={onOpenStack}>
        <Layers size={18} />
      </IconButton>
      <IconButton label="Save now" onClick={() => void saveActiveNote()}>
        <Clipboard size={18} />
      </IconButton>
    </div>
  );
};
