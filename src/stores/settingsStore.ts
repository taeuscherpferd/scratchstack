import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AppSettings } from "@/features/settings/model/settingsTypes";

type SettingsStore = AppSettings & {
  loadSettings: () => Promise<void>;
  updateSettings: (patch: Partial<AppSettings>) => Promise<void>;
};

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      alwaysOnTopDefault: false,
      defaultCanvasWidth: 1200,
      defaultCanvasHeight: 800,
      defaultBackground: { type: "solid", color: "#ffffff" },
      autosaveEnabled: true,
      loadSettings: async () => undefined,
      updateSettings: async (patch) => {
        set(patch);
      },
    }),
    { name: "scratchstack-settings" },
  ),
);
