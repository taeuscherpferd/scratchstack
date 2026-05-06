export type DrawingTool = "pen" | "eraser";

export type StrokePoint = {
  x: number;
  y: number;
  pressure?: number;
  timestamp?: number;
};

export type Stroke = {
  id: string;
  tool: DrawingTool;
  color: string;
  width: number;
  opacity: number;
  points: StrokePoint[];
  createdAt: string;
};
