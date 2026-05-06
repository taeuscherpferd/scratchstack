import { nanoid } from "nanoid";

export const createNoteId = () => `note_${nanoid()}`;

export const createStrokeId = () => `stroke_${nanoid()}`;
