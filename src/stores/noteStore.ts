import { create } from "zustand";
import type { Stroke } from "@/features/drawing/model/strokeTypes";
import type { Note, NoteId, NoteSummary } from "@/features/notes/model/noteTypes";
import { createBlankNote } from "@/features/notes/services/noteFactory";
import { noteRepository } from "@/features/notes/services/noteRepository";
import { useHistoryStore } from "@/stores/historyStore";
import { useSettingsStore } from "@/stores/settingsStore";
import { nowIso } from "@/shared/utils/dates";

type StartupStatus = "loading" | "ready" | "error";

type NoteStore = {
  notes: NoteSummary[];
  activeNoteId: NoteId | null;
  activeNote: Note | null;
  startupStatus: StartupStatus;
  startupError: string | null;
  initializeLatestNote: () => Promise<void>;
  createNote: () => Promise<Note>;
  loadNote: (id: NoteId) => Promise<void>;
  saveActiveNote: () => Promise<void>;
  deleteNote: (id: NoteId) => Promise<void>;
  renameNote: (id: NoteId, title: string) => Promise<void>;
  refreshNotes: () => Promise<void>;
  addStrokeToActiveNote: (stroke: Stroke) => void;
  replaceActiveStrokes: (strokes: Stroke[]) => void;
  updateActiveNote: (note: Note) => void;
};

function withUpdatedStrokes(note: Note, strokes: Stroke[]): Note {
  return {
    ...note,
    updatedAt: nowIso(),
    canvas: {
      ...note.canvas,
      strokes,
    },
  };
}

async function persistAndRefresh(note: Note, set: (patch: Partial<NoteStore>) => void) {
  await noteRepository.writeNote(note);
  const notes = await noteRepository.listNotes();
  set({ notes });
}

function getNoteDefaults() {
  const settings = useSettingsStore.getState();

  return {
    alwaysOnTopDefault: settings.alwaysOnTopDefault,
    defaultCanvasWidth: settings.defaultCanvasWidth,
    defaultCanvasHeight: settings.defaultCanvasHeight,
    defaultBackground: settings.defaultBackground,
  };
}

export const useNoteStore = create<NoteStore>((set, get) => ({
  notes: [],
  activeNoteId: null,
  activeNote: null,
  startupStatus: "loading",
  startupError: null,
  initializeLatestNote: async () => {
    try {
      const notes = await noteRepository.listNotes();

      if (notes.length > 0) {
        const latestNote = await noteRepository.readNote(notes[0].id);
        useHistoryStore.getState().initialize(latestNote.canvas.strokes);
        set({
          notes,
          activeNote: latestNote,
          activeNoteId: latestNote.id,
          startupStatus: "ready",
          startupError: null,
        });
        return;
      }

      const note = createBlankNote(getNoteDefaults());
      await noteRepository.writeNote(note);
      useHistoryStore.getState().initialize(note.canvas.strokes);
      set({
        notes: [note],
        activeNote: note,
        activeNoteId: note.id,
        startupStatus: "ready",
        startupError: null,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown startup error.";
      set({ startupStatus: "error", startupError: message });
    }
  },
  createNote: async () => {
    const note = createBlankNote(getNoteDefaults());
    await noteRepository.writeNote(note);
    const notes = await noteRepository.listNotes();
    useHistoryStore.getState().initialize(note.canvas.strokes);
    set({ notes, activeNote: note, activeNoteId: note.id });
    return note;
  },
  loadNote: async (id) => {
    const note = await noteRepository.readNote(id);
    useHistoryStore.getState().initialize(note.canvas.strokes);
    set({ activeNote: note, activeNoteId: id });
  },
  saveActiveNote: async () => {
    const note = get().activeNote;

    if (!note) {
      return;
    }

    await persistAndRefresh(note, set);
  },
  deleteNote: async (id) => {
    await noteRepository.deleteNote(id);
    const notes = await noteRepository.listNotes();

    if (get().activeNoteId !== id) {
      set({ notes });
      return;
    }

    if (notes.length > 0) {
      const note = await noteRepository.readNote(notes[0].id);
      useHistoryStore.getState().initialize(note.canvas.strokes);
      set({ notes, activeNote: note, activeNoteId: note.id });
      return;
    }

    const note = createBlankNote(getNoteDefaults());
    await noteRepository.writeNote(note);
    useHistoryStore.getState().initialize(note.canvas.strokes);
    set({ notes: [note], activeNote: note, activeNoteId: note.id });
  },
  renameNote: async (id, title) => {
    const note = await noteRepository.readNote(id);
    const renamedNote = { ...note, title, updatedAt: nowIso() };
    await noteRepository.writeNote(renamedNote);

    if (get().activeNoteId === id) {
      set({ activeNote: renamedNote });
    }

    await get().refreshNotes();
  },
  refreshNotes: async () => {
    set({ notes: await noteRepository.listNotes() });
  },
  addStrokeToActiveNote: (stroke) => {
    const note = get().activeNote;

    if (!note) {
      return;
    }

    const strokes = useHistoryStore.getState().addStroke(stroke);
    set({ activeNote: withUpdatedStrokes(note, strokes) });
  },
  replaceActiveStrokes: (strokes) => {
    const note = get().activeNote;

    if (!note) {
      return;
    }

    set({ activeNote: withUpdatedStrokes(note, strokes) });
  },
  updateActiveNote: (note) => set({ activeNote: note, activeNoteId: note.id }),
}));

export const useActiveNote = () => useNoteStore((state) => state.activeNote);
export const useNotes = () => useNoteStore((state) => state.notes);
export const useStartupStatus = () => useNoteStore((state) => state.startupStatus);
export const useStartupError = () => useNoteStore((state) => state.startupError);
export const useInitializeLatestNote = () => useNoteStore((state) => state.initializeLatestNote);
export const useCreateNote = () => useNoteStore((state) => state.createNote);
export const useLoadNote = () => useNoteStore((state) => state.loadNote);
export const useSaveActiveNote = () => useNoteStore((state) => state.saveActiveNote);
export const useDeleteNote = () => useNoteStore((state) => state.deleteNote);
export const useAddStrokeToActiveNote = () =>
  useNoteStore((state) => state.addStrokeToActiveNote);
export const useReplaceActiveStrokes = () => useNoteStore((state) => state.replaceActiveStrokes);
export const useUpdateActiveNote = () => useNoteStore((state) => state.updateActiveNote);
