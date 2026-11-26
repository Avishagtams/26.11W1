import { useCounter } from "../hooks/useCounter";
import { usePrevious } from "../hooks/usePrevious";

export default function PreviousDemo() {
  const { value, inc, dec } = useCounter(0);
  const previousValue = usePrevious(value);

  return (
    <div>
      <h2>6. usePrevious</h2>
      <p>Current: {value}</p>
      <p>Previous: {previousValue === undefined ? "none" : previousValue}</p>
      <button onClick={dec}>-</button>
      <button onClick={inc}>+</button>
    </div>
  );
}