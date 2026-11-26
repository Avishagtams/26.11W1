import { useKeyPress } from "../hooks/useKeyPress";

export default function KeyPressDemo() {
  const isShiftPressed = useKeyPress("Shift");
  const isEscapePressed = useKeyPress("Escape");

  return (
    <div>
      <h2>11. useKeyPress</h2>
      <p>Shift: {isShiftPressed ? "Pressed" : "Not pressed"}</p>
      <p>Escape: {isEscapePressed ? "Pressed" : "Not pressed"}</p>
    </div>
  );
}