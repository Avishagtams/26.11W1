import { useState } from "react";
import { useInterval } from "../hooks/useInterval";

export default function IntervalDemo() {
  const [seconds, setSeconds] = useState(0);
  const { start, stop, isRunning } = useInterval(
    () => setSeconds((prev) => prev + 1),
    1000,
    false
  );

  return (
    <div>
      <h2>7. useInterval</h2>
      <p>Seconds: {seconds}</p>
      <p>Status: {isRunning ? "Running" : "Stopped"}</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={() => setSeconds(0)}>Reset</button>
    </div>
  );
}