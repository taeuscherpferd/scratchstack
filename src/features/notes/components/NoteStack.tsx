import { Copy, FileImage, Trash2, X } from "lucide-react";
import { useNotes, useDeleteNote, useLoadNote } from "@/stores/noteStore";
import { IconButton } from "@/shared/components/IconButton";
import styles from "@/features/notes/components/NoteStack.module.scss";

type NoteStackProps = {
  onClose: () => void;
};

export const NoteStack = ({ onClose }: NoteStackProps) => {
  const notes = useNotes();
  const loadNote = useLoadNote();
  const deleteNote = useDeleteNote();

  const handleOpen = async (id: string) => {
    await loadNote(id);
    onClose();
  };

  return (
    <aside className={styles.overlay} aria-label="Scratch stack">
      <section className={styles.panel}>
        <header className={styles.header}>
          <h1>Stack</h1>
          <IconButton label="Close stack" onClick={onClose}>
            <X size={18} />
          </IconButton>
        </header>
        <div className={styles.list}>
          {notes.map((note) => (
            <article className={styles.card} key={note.id}>
              <button className={styles.preview} onClick={() => void handleOpen(note.id)} type="button">
                <span>{note.title}</span>
                <small>{new Date(note.updatedAt).toLocaleString()}</small>
              </button>
              <div className={styles.actions}>
                <IconButton label="Duplicate note" disabled>
                  <Copy size={16} />
                </IconButton>
                <IconButton label="Export note" disabled>
                  <FileImage size={16} />
                </IconButton>
                <IconButton label="Delete note" onClick={() => void deleteNote(note.id)}>
                  <Trash2 size={16} />
                </IconButton>
              </div>
            </article>
          ))}
        </div>
      </section>
    </aside>
  );
};
