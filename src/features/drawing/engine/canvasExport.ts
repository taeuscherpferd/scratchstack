import { Image as TauriImage } from "@tauri-apps/api/image";
import { renderCanvas } from "@/features/drawing/engine/renderCanvas";
import type { CanvasDocument } from "@/features/drawing/model/canvasTypes";

function renderExportCanvas(document: CanvasDocument): HTMLCanvasElement {
  const canvas = window.document.createElement("canvas");
  canvas.style.width = `${document.width}px`;
  canvas.style.height = `${document.height}px`;
  window.document.body.append(canvas);
  renderCanvas(canvas, document);
  return canvas;
}

export function exportCanvasDocument(document: CanvasDocument): Promise<Blob> {
  const canvas = renderExportCanvas(document);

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

export async function exportCanvasImage(document: CanvasDocument): Promise<TauriImage> {
  const canvas = renderExportCanvas(document);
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
