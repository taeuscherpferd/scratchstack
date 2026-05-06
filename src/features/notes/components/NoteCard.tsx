import type { NoteSummary } from "@/features/notes/model/noteTypes";

type NoteCardProps = {
  note: NoteSummary;
};

export const NoteCard = ({ note }: NoteCardProps) => {
  return <span>{note.title}</span>;
};
