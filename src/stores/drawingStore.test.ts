import { beforeEach, describe, expect, it } from "vitest";
import { defaultColorPalette, useDrawingStore } from "@/stores/drawingStore";

describe("drawingStore", () => {
  beforeEach(() => {
    useDrawingStore.setState({
      tool: "pen",
      color: defaultColorPalette[0],
      colorPalette: defaultColorPalette,
      width: 3,
      opacity: 1,
    });
  });

  it("updates a palette color and selects the new color", () => {
    const customColor = "#f97316";

    useDrawingStore.getState().setColorPaletteColor(1, customColor);

    expect(useDrawingStore.getState().colorPalette).toEqual([
      defaultColorPalette[0],
      customColor,
      defaultColorPalette[2],
      defaultColorPalette[3],
    ]);
    expect(useDrawingStore.getState().color).toBe(customColor);
  });
});
