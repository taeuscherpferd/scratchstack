export const nowIso = () => new Date().toISOString();

export const createScratchTitle = (date = new Date()) => {
  const datePart = date.toISOString().slice(0, 10);
  const timePart = date
    .toTimeString()
    .slice(0, 5)
    .replace(":", "-");

  return `Scratch ${datePart} ${timePart}`;
};
