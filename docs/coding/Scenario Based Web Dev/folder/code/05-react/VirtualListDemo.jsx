import { useMemo } from "react";
import VirtualList from "./VirtualList";

export default function VirtualListDemo() {
  // 10,000 items, but only ~20 DOM nodes exist at any moment
  const items = useMemo(
    () => Array.from({ length: 10_000 }, (_, i) => ({ id: i, name: `Row ${i + 1}` })),
    []
  );
  return <VirtualList items={items} />;
}
