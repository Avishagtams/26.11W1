import { useCounter } from "../hooks/useCounter";

export default function CounterDemo() {
  const { value, inc, dec, reset } = useCounter(0);

  return (
    <div>
      <h2>2. useCounter</h2>
      <p>Value: {value}</p>
      <button onClick={dec}>-</button>
      <button onClick={inc}>+</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}