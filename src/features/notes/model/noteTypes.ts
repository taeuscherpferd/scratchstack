import type { CanvasDocument } from "@/features/drawing/model/canvasTypes";

export type NoteId = string;

export type NoteWindowState = {
  x?: number;
  y?: number;
  width: number;
  height: number;
  alwaysOnTop: boolean;
  zoom: number;
};

export type Note = {
  id: NoteId;
  title: string;
  createdAt: string;
  updatedAt: string;
  canvas: CanvasDocument;
  window: NoteWindowState;
  thumbnailPath?: string;
};

export type NoteSummary = {
  id: NoteId;
  title: string;
  createdAt: string;
  updatedAt: string;
  thumbnailPath?: string;
};
