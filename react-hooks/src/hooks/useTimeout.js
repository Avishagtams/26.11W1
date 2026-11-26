import { useEffect, useRef, useState } from "react";

export function useTimeout(callback, delayMs, enabled = true) {
  const savedCallback = useRef(callback);
  const [isScheduled, setIsScheduled] = useState(enabled);
  const [prevEnabled, setPrevEnabled] = useState(enabled);

  if (enabled !== prevEnabled) {
    setPrevEnabled(enabled);
    setIsScheduled(enabled);
  }

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!isScheduled) return;
    const id = setTimeout(() => {
      setIsScheduled(false);
      savedCallback.current();
    }, delayMs);
    return () => clearTimeout(id);
  }, [isScheduled, delayMs]);

  const start = () => setIsScheduled(true);
  const cancel = () => setIsScheduled(false);

  return { start, cancel, isScheduled };
}