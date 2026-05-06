import {
  BaseDirectory,
  exists,
  mkdir,
  readDir,
  readTextFile,
  remove,
  writeFile,
  writeTextFile,
} from "@tauri-apps/plugin-fs";
import type { Note, NoteId, NoteSummary } from "@/features/notes/model/noteTypes";
import { parseNote, serializeNote } from "@/features/notes/services/noteSerialization";

const notesDirectory = "notes";
const noteFileName = "note.json";

const noteDirectoryPath = (id: NoteId) => `${notesDirectory}/${id}`;
const noteFilePath = (id: NoteId) => `${noteDirectoryPath(id)}/${noteFileName}`;
const exportFilePath = (id: NoteId) => `${noteDirectoryPath(id)}/export.png`;

async function ensureNotesDirectory() {
  await mkdir(notesDirectory, {
    baseDir: BaseDirectory.AppData,
    recursive: true,
  });
}

async function readNote(id: NoteId): Promise<Note> {
  const text = await readTextFile(noteFilePath(id), { baseDir: BaseDirectory.AppData });
  return parseNote(text);
}

function toSummary(note: Note): NoteSummary {
  return {
    id: note.id,
    title: note.title,
    createdAt: note.createdAt,
    updatedAt: note.updatedAt,
    thumbnailPath: note.thumbnailPath,
  };
}

export const noteRepository = {
  async listNotes(): Promise<NoteSummary[]> {
    await ensureNotesDirectory();
    const entries = await readDir(notesDirectory, { baseDir: BaseDirectory.AppData });
    const notes: NoteSummary[] = [];

    for (const entry of entries) {
      if (!entry.isDirectory) {
        continue;
      }

      const path = noteFilePath(entry.name);

      if (await exists(path, { baseDir: BaseDirectory.AppData })) {
        const note = await readNote(entry.name);
        notes.push(toSummary(note));
      }
    }

    return notes.sort((first, second) => second.updatedAt.localeCompare(first.updatedAt));
  },

  readNote,

  async writeNote(note: Note): Promise<void> {
    await mkdir(noteDirectoryPath(note.id), {
      baseDir: BaseDirectory.AppData,
      recursive: true,
    });
    await writeTextFile(noteFilePath(note.id), serializeNote(note), {
      baseDir: BaseDirectory.AppData,
    });
  },

  async deleteNote(id: NoteId): Promise<void> {
    await remove(noteDirectoryPath(id), {
      baseDir: BaseDirectory.AppData,
      recursive: true,
    });
  },

  async writeExportPng(id: NoteId, bytes: Uint8Array): Promise<string> {
    await mkdir(noteDirectoryPath(id), {
      baseDir: BaseDirectory.AppData,
      recursive: true,
    });
    const path = exportFilePath(id);
    await writeFile(path, bytes, { baseDir: BaseDirectory.AppData });
    return path;
  },
};
