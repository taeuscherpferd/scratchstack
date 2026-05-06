import { describe, expect, it } from "vitest";
import { createBlankNote } from "@/features/notes/services/noteFactory";

describe("createBlankNote", () => {
  it("uses app defaults for new note window and canvas state", () => {
    const note = createBlankNote({
      alwaysOnTopDefault: true,
      defaultCanvasWidth: 1600,
      defaultCanvasHeight: 900,
      defaultBackground: { type: "solid", color: "#f8fafc" },
    });

    expect(note.window.alwaysOnTop).toBe(true);
    expect(note.canvas.width).toBe(1600);
    expect(note.canvas.height).toBe(900);
    expect(note.canvas.background).toEqual({ type: "solid", color: "#f8fafc" });
  });
});
