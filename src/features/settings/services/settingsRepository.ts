import type { AppSettings } from "@/features/settings/model/settingsTypes";

const settingsKey = "scratchstack-settings-document";

export const settingsRepository = {
  async readSettings(): Promise<Partial<AppSettings>> {
    const value = localStorage.getItem(settingsKey);
    return value ? (JSON.parse(value) as Partial<AppSettings>) : {};
  },

  async writeSettings(settings: AppSettings): Promise<void> {
    localStorage.setItem(settingsKey, JSON.stringify(settings));
  },
};
