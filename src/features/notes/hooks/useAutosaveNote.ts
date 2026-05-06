import { useEffect, useMemo } from "react";
import { createDebouncedAsync } from "@/shared/utils/debounce";
import { useActiveNote, useSaveActiveNote } from "@/stores/noteStore";
import { useSettingsStore } from "@/stores/settingsStore";

export function useAutosaveNote() {
  const activeNote = useActiveNote();
  const saveActiveNote = useSaveActiveNote();
  const autosaveEnabled = useSettingsStore((state) => state.autosaveEnabled);
  const debouncedSave = useMemo(
    () => createDebouncedAsync(async () => saveActiveNote(), 500),
    [saveActiveNote],
  );

  useEffect(() => {
    if (!activeNote || !autosaveEnabled) {
      return;
    }

    debouncedSave.schedule();

    return () => debouncedSave.cancel();
  }, [activeNote, autosaveEnabled, debouncedSave]);
}
