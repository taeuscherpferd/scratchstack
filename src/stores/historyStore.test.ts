import { beforeEach, describe, expect, it } from "vitest";
import { useHistoryStore } from "@/stores/historyStore";
import type { Stroke } from "@/features/drawing/model/strokeTypes";

function createStroke(id: string): Stroke {
  return {
    id,
    tool: "pen",
    color: "#111827",
    width: 3,
    opacity: 1,
    points: [{ x: 1, y: 1 }],
    createdAt: "2026-05-06T00:00:00.000Z",
  };
}

describe("historyStore", () => {
  beforeEach(() => {
    useHistoryStore.getState().initialize([]);
  });

  it("adds one history entry per stroke", () => {
    const stroke = createStroke("stroke_1");

    const strokes = useHistoryStore.getState().addStroke(stroke);

    expect(strokes).toEqual([stroke]);
    expect(useHistoryStore.getState().canUndo()).toBe(true);
  });

  it("undoes and redoes stroke changes", () => {
    const firstStroke = createStroke("stroke_1");
    const secondStroke = createStroke("stroke_2");

    useHistoryStore.getState().addStroke(firstStroke);
    useHistoryStore.getState().addStroke(secondStroke);

    expect(useHistoryStore.getState().undo()).toEqual([firstStroke]);
    expect(useHistoryStore.getState().redo()).toEqual([firstStroke, secondStroke]);
  });

  it("allows clear to be undone", () => {
    const stroke = createStroke("stroke_1");

    useHistoryStore.getState().addStroke(stroke);
    expect(useHistoryStore.getState().clear()).toEqual([]);

    expect(useHistoryStore.getState().undo()).toEqual([stroke]);
  });
});
