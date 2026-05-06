import { getCurrentWindow } from "@tauri-apps/api/window";

export async function setAlwaysOnTop(value: boolean) {
  await getCurrentWindow().setAlwaysOnTop(value);
}
