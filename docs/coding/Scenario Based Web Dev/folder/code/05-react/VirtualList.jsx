import { useState } from "react";

const ROW_HEIGHT = 40;      // every row is the same height
const VIEW_HEIGHT = 400;    // height of the scrolling box
const OVERSCAN = 5;         // extra rows above/below to avoid blank flashes

export default function VirtualList({ items }) {
  const [scrollTop, setScrollTop] = useState(0);

  const start = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - OVERSCAN);
  const end = Math.min(
    items.length,
    Math.ceil((scrollTop + VIEW_HEIGHT) / ROW_HEIGHT) + OVERSCAN
  );

  return (
    <div
      style={{ height: VIEW_HEIGHT, overflow: "auto", border: "1px solid #ccc" }}
      onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
    >
      {/* This tall empty box makes the scrollbar behave as if all rows exist */}
      <div style={{ height: items.length * ROW_HEIGHT, position: "relative" }}>
        {items.slice(start, end).map((item, i) => (
          <div
            key={item.id}
            style={{
              position: "absolute",
              top: (start + i) * ROW_HEIGHT,
              height: ROW_HEIGHT,
              width: "100%",
              boxSizing: "border-box",
              padding: "8px",
            }}
          >
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
}
