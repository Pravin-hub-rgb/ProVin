import { memo, useCallback, useState } from "react";

const Row = memo(function Row({ label, onSelect }) {
  console.log("render Row:", label);           // watch the console
  return <button onClick={() => onSelect(label)}>{label}</button>;
});

export default function MemoDemo() {
  const [text, setText] = useState("");
  const [selected, setSelected] = useState("");

  // Without useCallback, a new function every render would defeat memo
  const handleSelect = useCallback((label) => setSelected(label), []);

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type: Rows should NOT re-render" />
      <p>Selected: {selected}</p>
      {["A", "B", "C"].map((l) => (
        <Row key={l} label={l} onSelect={handleSelect} />
      ))}
    </div>
  );
}
