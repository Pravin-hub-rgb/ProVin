# Module 5: React

**Level:** Beginner to intermediate
**Goal:** Understand why React behaves the way it does, so you can answer scenario questions instead of memorising.

**Setup note for the coding agent:** Use a Vite React project (`npm create vite@latest react-lessons -- --template react`). Each `.jsx` file in `code/05-react/` is one self-contained component. Import it into `App.jsx` to try it.

---

## Lesson 5.1: State, re-renders, and keys

### Concept
React re-renders a component when its state or props change. State must be treated as **read-only**: always create a new value. `key` helps React match list items between renders.

### Interview scenario
> "Why does my UI not update when I `push` to an array in state?" and "Why is using the array index as `key` a problem?"

### Strong answer
- React compares the old and new state by reference. Mutating the same array (`push`) keeps the same reference, so React sees no change. Create a new array: `setItems([...items, newItem])`.
- With index keys, if you insert or delete an item, the keys shift, so React reuses the wrong component instances (inputs keep the wrong text, animations misfire). Use a **stable unique id**.

### Code example
<!-- file: 05-react/StateAndKeys.jsx -->
```jsx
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
```

### Key takeaways
- Never mutate state. Copy, then change the copy.
- Keys must be stable and unique among siblings.

### Try it yourself
Switch the `key` to the index, type in the first input, then delete the first item. Watch what happens to the text.

---

## Lesson 5.2: `useEffect` infinite loop (from the reel)

### Concept
An effect with **no dependency array** runs after *every* render. If the effect sets state, that causes another render, which runs the effect again: an infinite loop.

### Interview scenario
> "Why does updating state inside `useEffect` sometimes cause an infinite loop?"

### Strong answer
Without a dependency array, the effect runs after each render. Updating state triggers a re-render, which runs the effect again, forever. Fix by passing a dependency array: `[]` to run once on mount, or `[value]` to run when `value` changes.

A second, sneakier cause: an **object or array in the dependencies** that is recreated on every render. React sees a "new" value each time and re-runs the effect.

### Code example
<!-- file: 05-react/EffectLoop.jsx -->
```jsx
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
```

### Key takeaways
- Always think about the dependency array.
- Prefer primitives (numbers, strings) in dependencies.
- Use the functional update `setCount(c => c + 1)` when the new value depends on the old one.

### Try it yourself
Open the browser console on `BrokenCounter` (it may freeze the tab, so try it carefully). Then add the `[]`.

---

## Lesson 5.3: Stale closures

### Concept
Each render has its own copy of variables. A function created in one render (like an interval callback) keeps seeing **that render's** values, even after state changes.

### Interview scenario
> "My `setInterval` inside `useEffect` always logs the initial `count` value, even though the button updates it. Why?"

### Strong answer
The effect ran once (`[]`) and the interval callback captured `count` from that first render, where it was `0`. It is a stale closure. Fixes: use the functional update form (`setCount(c => c + 1)`), include `count` in the dependencies (and clean up the interval), or keep the latest value in a `useRef`.

### Code example
<!-- file: 05-react/StaleClosure.jsx -->
```jsx
import { useEffect, useRef, useState } from "react";

export default function StaleClosure() {
  const [count, setCount] = useState(0);
  const latestCount = useRef(count);
  latestCount.current = count;                        // always points to the newest value

  useEffect(() => {
    const id = setInterval(() => {
      console.log("stale:", count);                   // always 0 (captured once)
      console.log("fresh (ref):", latestCount.current); // always current
      // setCount(count + 1);                          // BUG: would stay stuck at 1
      setCount((c) => c + 1);                          // OK: gets the latest value
    }, 1000);
    return () => clearInterval(id);                    // cleanup on unmount
  }, []);

  return <button onClick={() => setCount(count + 10)}>Count: {count}</button>;
}
```

### Key takeaways
- A closure remembers values from the render where it was created (this connects to Lesson 3.2).
- Fix with functional updates, correct dependencies, or a ref.
- Always return a cleanup function for timers and listeners.

### Try it yourself
Remove the cleanup and navigate away. What happens to the interval? (Hint: it keeps running.)

---

## Lesson 5.4: Fetch race conditions in effects

### Concept
When a prop (like a user id) changes quickly, several requests are in flight. They can finish in any order. The last response to *arrive* is not always the last one you *asked for*.

### Interview scenario
> "A profile page sometimes shows the wrong user's data after clicking through users quickly. Why?"

### Strong answer
Race condition. Request for user 1 was slow, user 2 was fast. User 2's data rendered first, then user 1's late response overwrote it. Fix by cleaning up the effect: either an `ignore` flag or `AbortController` (better, since it cancels the network request).

### Code example
<!-- file: 05-react/UserProfile.jsx -->
```jsx
import { useEffect, useState } from "react";

export default function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setUser(null);
    setError(null);

    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(setUser)
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message); // ignore our own cancel
      });

    return () => controller.abort();   // cleanup runs when userId changes or on unmount
  }, [userId]);

  if (error) return <p>Error: {error}</p>;
  if (!user) return <p>Loading…</p>;
  return <h2>{user.name}</h2>;
}
```

### Key takeaways
- Every effect that fetches should have a cleanup.
- Always handle three states: loading, error, success.
- In real projects, libraries like TanStack Query or SWR handle this for you. Know the manual way so you can explain it.

### Try it yourself
Make a row of buttons (user 1 to 10) and click them fast. Remove the cleanup and see if you can reproduce the bug.

---

## Lesson 5.5: Rendering 10,000 rows (from the reel)

### Concept
Rendering 10,000 DOM nodes is slow because the browser must create, lay out, and paint all of them, and every re-render touches them again. The key idea: **only render what the user can see**.

### Interview scenario
> "How would you render a list of 10,000 rows in React?"

### Common wrong answer
"Just use `.map()`."

### Strong answer
Pick the technique by where the data lives:
1. **Data comes from the server:** pagination (offset or, better, cursor) or infinite scroll. Don't fetch 10,000 rows at once.
2. **Data is already in the browser (thousands of rows):** **list virtualization / windowing**. Render only the visible rows (about 15 to 20) plus a small buffer, and swap them as you scroll. Libraries: `react-window`, `@tanstack/react-virtual`.
3. **Keep re-renders cheap:** stable unique `key`s, `React.memo` on the row component, and `useDeferredValue` for the search filter so typing stays smooth.

### Code example: a tiny windowing implementation (no library)
<!-- file: 05-react/VirtualList.jsx -->
```jsx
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
```

<!-- file: 05-react/VirtualListDemo.jsx -->
```jsx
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
```

### Key takeaways
- Server data: paginate or infinite scroll. Browser data: virtualize.
- Say the combo out loud in the interview: "pagination or virtualization, plus memo and stable keys".
- DOM nodes are the cost, not the array.

### Try it yourself
Render the same 10,000 items with a plain `.map()` and compare using the DevTools Performance tab.

---

## Lesson 5.6: `memo`, `useMemo`, `useCallback`: when do they actually help?

### Concept
When a parent re-renders, all its children re-render too, even if their props did not change. `React.memo` skips a child when its props are shallow-equal. But inline objects and functions are new on every render, which breaks `memo`.

### Interview scenario
> "I wrapped my child in `React.memo` but it still re-renders. Why?"

### Strong answer
The parent passes a new function or object each render, so the props are never equal. Stabilise them with `useCallback` / `useMemo`. But don't add these everywhere: they cost memory and complexity. Measure first, and use them for expensive children or for values used in dependency arrays.

### Code example
<!-- file: 05-react/MemoDemo.jsx -->
```jsx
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
```

### Key takeaways
- `memo` + stable props = skipped re-renders.
- Measure with the React DevTools Profiler before optimising.

### Try it yourself
Replace `handleSelect` with an inline arrow function and watch the console while typing.
