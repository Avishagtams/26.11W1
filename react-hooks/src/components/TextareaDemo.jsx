import { useTextarea } from "../hooks/useTextarea";

export default function TextareaDemo() {
  const { value, onChange, setValue, reset } = useTextarea("");

  return (
    <div>
      <h2>5. useTextarea</h2>
      <textarea value={value} onChange={onChange} rows={4} placeholder="Write a few lines..." />
      <p>Characters: {value.length}</p>
      <button onClick={() => setValue("Some default text")}>Set text</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}