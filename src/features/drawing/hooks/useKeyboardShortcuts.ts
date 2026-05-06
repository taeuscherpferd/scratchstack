import { useEffect } from "react";

type KeyboardShortcutHandlers = {
  onUndo: () => void;
  onRedo: () => void;
  onClear: () => void;
};

export function useKeyboardShortcuts({
  onUndo,
  onRedo,
  onClear,
}: KeyboardShortcutHandlers) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();

      if ((event.ctrlKey || event.metaKey) && key === "z" && !event.shiftKey) {
        event.preventDefault();
        onUndo();
      }

      if ((event.ctrlKey || event.metaKey) && (key === "y" || (key === "z" && event.shiftKey))) {
        event.preventDefault();
        onRedo();
      }

      if ((event.ctrlKey || event.metaKey) && key === "backspace") {
        event.preventDefault();
        onClear();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClear, onRedo, onUndo]);
}
