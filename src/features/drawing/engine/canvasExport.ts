import { Image as TauriImage } from "@tauri-apps/api/image";
import { renderCanvas, type CanvasViewport } from "@/features/drawing/engine/renderCanvas";
import type { CanvasDocument } from "@/features/drawing/model/canvasTypes";

type PixelBounds = {
  left: number;
  top: number;
  right: number;
  bottom: number;
};

type CanvasExportOptions = {
  includeBackground?: boolean;
};

const exportCanvasClassName = "scratchstack-export-canvas";

function createExportCanvas(width: number, height: number): HTMLCanvasElement {
  const canvas = window.document.createElement("canvas");
  canvas.className = exportCanvasClassName;
  canvas.style.height = `${height}px`;
  canvas.style.left = "-10000px";
  canvas.style.position = "fixed";
  canvas.style.top = "0";
  canvas.style.width = `${width}px`;
  window.document.body.append(canvas);
  return canvas;
}

function renderExportCanvas(document: CanvasDocument, viewport: CanvasViewport): HTMLCanvasElement {
  const canvas = createExportCanvas(viewport.width, viewport.height);
  renderCanvas(canvas, document, { viewport });
  return canvas;
}

function findContentPixelBounds(imageData: ImageData): PixelBounds | undefined {
  let left = imageData.width;
  let top = imageData.height;
  let right = -1;
  let bottom = -1;

  for (let y = 0; y < imageData.height; y += 1) {
    for (let x = 0; x < imageData.width; x += 1) {
      const alpha = imageData.data[(y * imageData.width + x) * 4 + 3];

      if (alpha === 0) {
        continue;
      }

      left = Math.min(left, x);
      top = Math.min(top, y);
      right = Math.max(right, x);
      bottom = Math.max(bottom, y);
    }
  }

  if (right < left || bottom < top) {
    return undefined;
  }

  return { left, top, right, bottom };
}

function pixelBoundsToViewport(bounds: PixelBounds, dpr: number): CanvasViewport {
  return {
    x: bounds.left / dpr,
    y: bounds.top / dpr,
    width: (bounds.right - bounds.left + 1) / dpr,
    height: (bounds.bottom - bounds.top + 1) / dpr,
  };
}

function getFullCanvasViewport(document: CanvasDocument): CanvasViewport {
  return {
    x: 0,
    y: 0,
    width: document.width,
    height: document.height,
  };
}

function getContentViewport(document: CanvasDocument): CanvasViewport {
  const maskDocument: CanvasDocument = {
    ...document,
    background: { type: "transparent" },
  };
  const maskCanvas = renderExportCanvas(maskDocument, getFullCanvasViewport(document));
  const ctx = maskCanvas.getContext("2d");

  if (!ctx) {
    maskCanvas.remove();
    return getFullCanvasViewport(document);
  }

  const bounds = findContentPixelBounds(ctx.getImageData(0, 0, maskCanvas.width, maskCanvas.height));
  const dpr = maskCanvas.width / document.width;
  maskCanvas.remove();

  if (!bounds) {
    return getFullCanvasViewport(document);
  }

  return pixelBoundsToViewport(bounds, dpr);
}

function getRenderDocument(document: CanvasDocument, includeBackground: boolean): CanvasDocument {
  if (includeBackground) {
    return document;
  }

  return {
    ...document,
    background: { type: "transparent" },
  };
}

function renderCroppedExportCanvas(
  document: CanvasDocument,
  options: CanvasExportOptions = {},
): HTMLCanvasElement {
  const viewport = getContentViewport(document);
  const renderDocument = getRenderDocument(document, options.includeBackground ?? true);
  return renderExportCanvas(renderDocument, viewport);
}

export function exportCanvasDocument(document: CanvasDocument): Promise<Blob> {
  const canvas = renderCroppedExportCanvas(document);

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      canvas.remove();

      if (blob) {
        resolve(blob);
      } else {
        reject(new Error("Unable to create PNG export."));
      }
    }, "image/png");
  });
}

export async function exportCanvasImage(
  document: CanvasDocument,
  options: CanvasExportOptions = {},
): Promise<TauriImage> {
  const canvas = renderCroppedExportCanvas(document, options);
  const ctx = canvas.getContext("2d");
  canvas.remove();

  if (!ctx) {
    throw new Error("Unable to read PNG export pixels.");
  }

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  return TauriImage.new(new Uint8Array(imageData.data), canvas.width, canvas.height);
}

export async function blobToBytes(blob: Blob): Promise<Uint8Array> {
  return new Uint8Array(await blob.arrayBuffer());
}

export function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Unable to convert PNG to data URL."));
      }
    });
    reader.addEventListener("error", () => reject(new Error("Unable to read PNG export.")));
    reader.readAsDataURL(blob);
  });
}
