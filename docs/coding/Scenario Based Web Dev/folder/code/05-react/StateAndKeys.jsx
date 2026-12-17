import { useState } from "react";

export default function StateAndKeys() {
  const [items, setItems] = useState([
    { id: 1, text: "Learn HTML" },
    { id: 2, text: "Learn CSS" },
  ]);

  const addBroken = () => {
    items.push({ id: Date.now(), text: "Broken add" }); // mutation: UI will NOT update
    setItems(items);                                    // same reference
  };

  const addCorrect = () => {
    setItems([...items, { id: Date.now(), text: "Correct add" }]); // new array
  };

  return (
    <div>
      <button onClick={addBroken}>Add (broken)</button>
      <button onClick={addCorrect}>Add (correct)</button>
      <ul>
        {items.map((item) => (
          // stable id as key, NOT the index
          <li key={item.id}>
            {item.text} <input placeholder="type here" />
          </li>
        ))}
      </ul>
    </div>
  );
}
