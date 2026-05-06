import type { Note } from "@/features/notes/model/noteTypes";
import type { AppSettings } from "@/features/settings/model/settingsTypes";
import { createNoteId } from "@/shared/utils/ids";
import { createScratchTitle, nowIso } from "@/shared/utils/dates";

type NoteDefaults = Pick<
  AppSettings,
  "alwaysOnTopDefault" | "defaultBackground" | "defaultCanvasHeight" | "defaultCanvasWidth"
>;

const fallbackDefaults: NoteDefaults = {
  alwaysOnTopDefault: false,
  defaultCanvasWidth: 1200,
  defaultCanvasHeight: 800,
  defaultBackground: { type: "solid", color: "#ffffff" },
};

export function createBlankNote(defaults: NoteDefaults = fallbackDefaults): Note {
  const createdAt = nowIso();

  return {
    id: createNoteId(),
    title: createScratchTitle(),
    createdAt,
    updatedAt: createdAt,
    canvas: {
      version: 1,
      width: defaults.defaultCanvasWidth,
      height: defaults.defaultCanvasHeight,
      background: defaults.defaultBackground,
      strokes: [],
    },
    window: {
      width: 900,
      height: 600,
      alwaysOnTop: defaults.alwaysOnTopDefault,
      zoom: 1,
    },
  };
}
