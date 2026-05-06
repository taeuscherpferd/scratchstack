import { useEffect, useState } from "react";
import { SheetWindow } from "@/features/notes/components/SheetWindow";
import { NoteStack } from "@/features/notes/components/NoteStack";
import { setAlwaysOnTop } from "@/features/window/services/windowService";
import {
  useActiveNote,
  useInitializeLatestNote,
  useStartupError,
  useStartupStatus,
} from "@/stores/noteStore";
import styles from "@/app/AppShell.module.scss";

export const AppShell = () => {
  const startupStatus = useStartupStatus();
  const startupError = useStartupError();
  const initializeLatestNote = useInitializeLatestNote();
  const activeNote = useActiveNote();
  const [isStackOpen, setIsStackOpen] = useState(false);
  const isTransparent = activeNote?.canvas.background.type === "transparent";

  useEffect(() => {
    void initializeLatestNote();
  }, [initializeLatestNote]);

  useEffect(() => {
    if (activeNote) {
      void setAlwaysOnTop(activeNote.window.alwaysOnTop);
    }
  }, [activeNote?.window.alwaysOnTop]);

  if (startupStatus === "loading") {
    return <main className={styles.centered}>Loading scratch paper...</main>;
  }

  if (startupStatus === "error") {
    return (
      <main className={styles.centered}>
        <div className={styles.errorPanel}>
          <h1>ScratchStack could not open</h1>
          <p>{startupError}</p>
        </div>
      </main>
    );
  }

  return (
    <main className={`${styles.shell} ${isTransparent ? styles.shellTransparent : ""}`}>
      <SheetWindow onOpenStack={() => setIsStackOpen(true)} />
      {isStackOpen ? <NoteStack onClose={() => setIsStackOpen(false)} /> : null}
    </main>
  );
};
