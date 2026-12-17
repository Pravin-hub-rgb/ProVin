import { useEffect, useMemo, useState } from "react";

// 1) BROKEN: no dependency array + setState = infinite loop
export function BrokenCounter() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    setCount(count + 1);          // runs after every render, triggers another render...
  });
  return <p>{count}</p>;
}

// 2) FIXED: empty array = run once after the first render
export function FixedCounter() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    setCount((c) => c + 1);
  }, []);
  return <p>{count}</p>;
}

// 3) BROKEN: object created during render is "new" every time
export function BrokenObjectDep() {
  const [data, setData] = useState(null);
  const options = { page: 1 };                 // new object on every render
  useEffect(() => {
    setData({ loadedAt: Date.now() });         // causes a re-render, which makes a new options...
  }, [options]);
  return <p>{String(data?.loadedAt)}</p>;
}

// 4) FIXED: depend on primitive values (or memoize the object)
export function FixedObjectDep() {
  const [data, setData] = useState(null);
  const page = 1;
  const options = useMemo(() => ({ page }), [page]);
  useEffect(() => {
    setData({ loadedAt: Date.now(), page: options.page });
  }, [options]);
  return <p>{String(data?.loadedAt)}</p>;
}
