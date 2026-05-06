import { create } from "zustand";
import type { Stroke } from "@/features/drawing/model/strokeTypes";

type HistoryStore = {
  past: Stroke[][];
  present: Stroke[];
  future: Stroke[][];
  initialize: (strokes: Stroke[]) => void;
  commit: (strokes: Stroke[]) => void;
  addStroke: (stroke: Stroke) => Stroke[];
  undo: () => Stroke[] | null;
  redo: () => Stroke[] | null;
  clear: () => Stroke[];
  canUndo: () => boolean;
  canRedo: () => boolean;
};

export const useHistoryStore = create<HistoryStore>((set, get) => ({
  past: [],
  present: [],
  future: [],
  initialize: (strokes) => set({ past: [], present: strokes, future: [] }),
  commit: (strokes) =>
    set((state) => ({
      past: [...state.past, state.present],
      present: strokes,
      future: [],
    })),
  addStroke: (stroke) => {
    const nextStrokes = [...get().present, stroke];
    get().commit(nextStrokes);
    return nextStrokes;
  },
  undo: () => {
    const { past, present, future } = get();

    if (past.length === 0) {
      return null;
    }

    const previous = past[past.length - 1];
    set({
      past: past.slice(0, -1),
      present: previous,
      future: [present, ...future],
    });

    return previous;
  },
  redo: () => {
    const { past, present, future } = get();

    if (future.length === 0) {
      return null;
    }

    const next = future[0];
    set({
      past: [...past, present],
      present: next,
      future: future.slice(1),
    });

    return next;
  },
  clear: () => {
    get().commit([]);
    return [];
  },
  canUndo: () => get().past.length > 0,
  canRedo: () => get().future.length > 0,
}));

export const useCanUndo = () => useHistoryStore((state) => state.past.length > 0);
export const useCanRedo = () => useHistoryStore((state) => state.future.length > 0);
export const useHistoryActions = () =>
  useHistoryStore((state) => ({
    initialize: state.initialize,
    addStroke: state.addStroke,
    undo: state.undo,
    redo: state.redo,
    clear: state.clear,
  }));
