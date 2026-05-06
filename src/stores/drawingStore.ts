import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { DrawingTool } from "@/features/drawing/model/strokeTypes";

export const defaultColorPalette = ["#111827", "#b42318", "#0f766e", "#1d4ed8"];

type DrawingStore = {
  tool: DrawingTool;
  color: string;
  colorPalette: string[];
  width: number;
  opacity: number;
  setTool: (tool: DrawingTool) => void;
  setColor: (color: string) => void;
  setColorPaletteColor: (index: number, color: string) => void;
  setWidth: (width: number) => void;
  setOpacity: (opacity: number) => void;
};

export const useDrawingStore = create<DrawingStore>()(
  persist(
    (set) => ({
      tool: "pen",
      color: "#111827",
      colorPalette: defaultColorPalette,
      width: 3,
      opacity: 1,
      setTool: (tool) => set({ tool, width: tool === "eraser" ? 18 : 3 }),
      setColor: (color) => set({ color }),
      setColorPaletteColor: (index, color) =>
        set((state) => ({
          color,
          colorPalette: state.colorPalette.map((paletteColor, colorIndex) =>
            colorIndex === index ? color : paletteColor,
          ),
        })),
      setWidth: (width) => set({ width }),
      setOpacity: (opacity) => set({ opacity }),
    }),
    {
      name: "scratchstack-drawing-options",
      partialize: (state) => ({
        tool: state.tool,
        color: state.color,
        colorPalette: state.colorPalette,
        width: state.width,
        opacity: state.opacity,
      }),
    },
  ),
);

export const useSelectedTool = () => useDrawingStore((state) => state.tool);
export const useSelectedColor = () => useDrawingStore((state) => state.color);
export const useColorPalette = () => useDrawingStore((state) => state.colorPalette);
export const useSelectedWidth = () => useDrawingStore((state) => state.width);
export const useSelectedOpacity = () => useDrawingStore((state) => state.opacity);
export const useSetTool = () => useDrawingStore((state) => state.setTool);
export const useSetColor = () => useDrawingStore((state) => state.setColor);
export const useSetColorPaletteColor = () =>
  useDrawingStore((state) => state.setColorPaletteColor);
export const useSetWidth = () => useDrawingStore((state) => state.setWidth);
export const useSetOpacity = () => useDrawingStore((state) => state.setOpacity);
