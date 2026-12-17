import { useDeferredValue, useMemo, useState } from "react";

export default function DeferredSearch({ items }) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);   // lags behind while typing is busy

  const results = useMemo(
    () => items.filter((x) => x.toLowerCase().includes(deferredQuery.toLowerCase())),
    [items, deferredQuery]
  );

  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" />
      <p>{results.length} results</p>
    </div>
  );
}
