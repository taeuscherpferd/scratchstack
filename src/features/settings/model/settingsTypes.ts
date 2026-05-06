import type { CanvasBackground } from "@/features/drawing/model/canvasTypes";

export type AppSettings = {
  alwaysOnTopDefault: boolean;
  defaultCanvasWidth: number;
  defaultCanvasHeight: number;
  defaultBackground: CanvasBackground;
  autosaveEnabled: boolean;
  globalHotkey?: string;
};
