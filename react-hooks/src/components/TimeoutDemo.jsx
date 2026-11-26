import { useState } from "react";
import { useTimeout } from "../hooks/useTimeout";

export default function TimeoutDemo() {
  const [message, setMessage] = useState("");
  const { start, cancel, isScheduled } = useTimeout(
    () => setMessage("Time's up!"),
    2000,
    false
  );

  const handleStart = () => {
    setMessage("");
    start();
  };

  return (
    <div>
      <h2>8. useTimeout</h2>
      <p>Status: {isScheduled ? "Waiting..." : "Idle"}</p>
      <p>{message}</p>
      <button onClick={handleStart}>Start</button>
      <button onClick={cancel}>Cancel</button>
    </div>
  );
}