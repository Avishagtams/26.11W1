import { useEffect, useRef, useState } from "react";

export function useInterval(callback, intervalMs, enabled = true) {
  const savedCallback = useRef(callback);
  const [isRunning, setIsRunning] = useState(enabled);
  const [prevEnabled, setPrevEnabled] = useState(enabled);

  if (enabled !== prevEnabled) {
    setPrevEnabled(enabled);
    setIsRunning(enabled);
  }

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => savedCallback.current(), intervalMs);
    return () => clearInterval(id);
  }, [isRunning, intervalMs]);

  const start = () => setIsRunning(true);
  const stop = () => setIsRunning(false);

  return { start, stop, isRunning };
}