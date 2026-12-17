import { useEffect, useRef, useState } from "react";

const cache = new Map();   // query -> results (simple in-memory cache)

export default function Autocomplete() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("idle");   // idle | loading | error
  const [activeIndex, setActiveIndex] = useState(-1);
  const debounceRef = useRef();

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      setStatus("idle");
      return;
    }

    if (cache.has(query)) {                // cache hit: instant
      setResults(cache.get(query));
      return;
    }

    const controller = new AbortController();
    debounceRef.current = setTimeout(async () => {
      try {
        setStatus("loading");
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/users?name_like=${encodeURIComponent(query)}`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error("HTTP " + res.status);
        const data = await res.json();
        cache.set(query, data);
        setResults(data);
        setStatus("idle");
      } catch (err) {
        if (err.name !== "AbortError") setStatus("error");
      }
    }, 300);

    return () => {                          // cleanup: cancel timer and request
      clearTimeout(debounceRef.current);
      controller.abort();
    };
  }, [query]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    if (e.key === "ArrowUp") setActiveIndex((i) => Math.max(i - 1, 0));
    if (e.key === "Enter" && results[activeIndex]) setQuery(results[activeIndex].name);
    if (e.key === "Escape") setResults([]);
  };

  return (
    <div>
      <input
        role="combobox"
        aria-expanded={results.length > 0}
        aria-controls="suggestions"
        value={query}
        onChange={(e) => { setQuery(e.target.value); setActiveIndex(-1); }}
        onKeyDown={onKeyDown}
        placeholder="Search users…"
      />
      {status === "loading" && <p>Loading…</p>}
      {status === "error" && <p>Something went wrong. Try again.</p>}
      <ul id="suggestions" role="listbox">
        {results.map((r, i) => (
          <li key={r.id} role="option" aria-selected={i === activeIndex}
              style={{ background: i === activeIndex ? "#def" : "transparent" }}>
            {r.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
