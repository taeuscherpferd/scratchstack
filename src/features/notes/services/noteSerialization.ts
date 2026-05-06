import type { Note } from "@/features/notes/model/noteTypes";

export function serializeNote(note: Note): string {
  return JSON.stringify(note, null, 2);
}

export function parseNote(json: string): Note {
  const parsed = JSON.parse(json) as Note;

  if (!parsed.id || !parsed.canvas || parsed.canvas.version !== 1) {
    throw new Error("Invalid scratch note file.");
  }

  return parsed;
}
