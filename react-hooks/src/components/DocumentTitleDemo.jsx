import { useInput } from "../hooks/useInput";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function DocumentTitleDemo() {
  const { value, onChange } = useInput("Custom Hooks");
  useDocumentTitle(value);

  return (
    <div>
      <h2>9. useDocumentTitle</h2>
      <input value={value} onChange={onChange} />
      <p>Look at the browser tab title</p>
    </div>
  );
}