export type DebouncedAsync = {
  schedule: () => void;
  flush: () => Promise<void>;
  cancel: () => void;
};

export function createDebouncedAsync(
  action: () => Promise<void>,
  delayMs: number,
): DebouncedAsync {
  let timeoutId: number | undefined;

  const cancel = () => {
    if (timeoutId !== undefined) {
      window.clearTimeout(timeoutId);
      timeoutId = undefined;
    }
  };

  const flush = async () => {
    cancel();
    await action();
  };

  const schedule = () => {
    cancel();
    timeoutId = window.setTimeout(() => {
      void flush();
    }, delayMs);
  };

  return { schedule, flush, cancel };
}
