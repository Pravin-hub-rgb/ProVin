# Module 8: Frontend System Design (Beginner Friendly)

**Level:** Intermediate
**Goal:** Learn to answer open-ended "design this feature" questions with a clear structure. You are not expected to know everything, you are expected to think in an organised way.

---

## Lesson 8.1: A framework for any frontend design question

### Interview scenario
> "Design a search autocomplete / a news feed / a chat window."

### Strong answer: use these steps every time
1. **Clarify requirements:** What are the features? How many users or items? Mobile too? Slow networks? Accessibility?
2. **Break into components:** draw boxes (SearchInput, SuggestionList, SuggestionItem).
3. **Decide state:** what is local state, what is shared, what comes from the server?
4. **Define the API/data flow:** request and response shape, pagination, caching.
5. **Performance:** debounce, caching, virtualization, lazy loading.
6. **Edge cases:** loading, empty, error, offline, race conditions, double submit.
7. **Accessibility and testing:** keyboard use, screen readers, what you would test.

### Key takeaways
- The process matters more than a perfect design. Say your assumptions out loud.
- Always mention loading, error, and empty states. Many candidates forget them.

### Try it yourself
Pick any app on your phone and write these seven steps for one feature.

---

## Lesson 8.2: Design a search autocomplete

### Interview scenario
> "Design the search box on an e-commerce site that shows suggestions as you type."

### Strong answer
- **Components:** `SearchBox` (input), `SuggestionList`, `SuggestionItem`.
- **Typing:** debounce about 300 ms so you don't call the API on every key.
- **Race conditions:** abort the previous request (Lesson 4.2) so old results can't overwrite new ones.
- **Caching:** keep a `Map` of `query -> results` so repeated searches are instant.
- **Minimum length:** don't search for fewer than 2 characters.
- **Keyboard:** arrow keys to move, Enter to select, Escape to close.
- **Accessibility:** use the combobox pattern: `role="combobox"`, `aria-expanded`, `aria-activedescendant`, and a `role="listbox"` for the list.
- **Backend help:** the server can use prefix matching and rate limit this endpoint.

### Code example
<!-- file: 08-system-design/Autocomplete.jsx -->
```jsx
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
```

### Key takeaways
- Debounce + abort + cache + keyboard + accessibility: five words that cover most of the answer.

### Try it yourself
Add "highlight the matching part of each suggestion" and "recent searches when the box is empty".

---

## Lesson 8.3: Design an infinite-scroll feed

### Interview scenario
> "Design a social media feed (like Instagram or X)."

### Strong answer
- **Data fetching:** **cursor-based pagination** (`?cursor=abc&limit=20`). Offset pagination breaks when new posts arrive at the top and shifts every page.
- **Triggering:** `IntersectionObserver` on a sentinel near the bottom (Lesson 4.5).
- **Rendering:** many items means virtualize or recycle off-screen items to keep the DOM small.
- **Images/videos:** lazy load, reserve space (aspect ratio) to avoid layout shift, autoplay only the visible video.
- **State:** keep loaded pages in a cache (TanStack Query's `useInfiniteQuery` does this), keep scroll position when navigating back.
- **UX:** loading skeletons, "new posts" banner rather than jumping the list, retry button on error, "you're all caught up".

### Code example
<!-- file: 08-system-design/Feed.jsx -->
```jsx
import { useCallback, useEffect, useRef, useState } from "react";

// Fake API: returns 20 posts per page and a cursor for the next page
async function fetchPosts(cursor = 0) {
  await new Promise((r) => setTimeout(r, 500));   // pretend network delay
  const items = Array.from({ length: 20 }, (_, i) => ({ id: cursor + i, text: `Post ${cursor + i + 1}` }));
  return { items, nextCursor: cursor + 20 < 100 ? cursor + 20 : null };
}

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [cursor, setCursor] = useState(0);
  const [loading, setLoading] = useState(false);
  const sentinelRef = useRef(null);

  const loadMore = useCallback(async () => {
    if (loading || cursor === null) return;
    setLoading(true);
    const { items, nextCursor } = await fetchPosts(cursor);
    setPosts((prev) => [...prev, ...items]);
    setCursor(nextCursor);
    setLoading(false);
  }, [loading, cursor]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) loadMore(); },
      { rootMargin: "300px" }
    );
    if (sentinelRef.current) observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [loadMore]);

  return (
    <div>
      {posts.map((p) => <article key={p.id} style={{ padding: 24, borderBottom: "1px solid #ddd" }}>{p.text}</article>)}
      {loading && <p>Loading…</p>}
      {cursor === null && <p>You're all caught up.</p>}
      <div ref={sentinelRef} style={{ height: 1 }} />
    </div>
  );
}
```

### Key takeaways
- Cursor pagination + IntersectionObserver + virtualization + reserved space.
- Mention both the data side and the rendering side.

### Try it yourself
Add a "pull to refresh" or a "new posts available" button at the top.

---

## Lesson 8.4: Optimistic UI (likes, comments, todos)

### Concept
Update the screen **immediately**, send the request in the background, and **roll back** if it fails. It makes the app feel instant.

### Interview scenario
> "When a user taps Like, the heart should turn red instantly, even on a slow network. How do you do it?"

### Strong answer
Update local state first, then call the API. If the request fails, revert the state and show a small error. Prevent out-of-order results by ignoring responses that are not for the latest action, and keep the server as the source of truth (refetch when needed).

### Code example
<!-- file: 08-system-design/LikeButton.jsx -->
```jsx
import { useState } from "react";

async function sendLike(liked) {
  await new Promise((r) => setTimeout(r, 800));
  if (Math.random() < 0.3) throw new Error("Network error");   // 30% failure to test rollback
  return { liked };
}

export default function LikeButton() {
  const [liked, setLiked] = useState(false);
  const [error, setError] = useState("");

  const toggle = async () => {
    const previous = liked;
    setLiked(!previous);        // 1) update instantly (optimistic)
    setError("");
    try {
      await sendLike(!previous); // 2) tell the server
    } catch {
      setLiked(previous);       // 3) roll back on failure
      setError("Could not save your like. Try again.");
    }
  };

  return (
    <div>
      <button onClick={toggle} aria-pressed={liked}>{liked ? "❤️ Liked" : "🤍 Like"}</button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
```

### Key takeaways
- Optimistic = update first, confirm later, roll back on error.
- Best for low-risk actions (likes, toggles). Not for payments.

### Try it yourself
Click Like many times quickly. What happens if two requests overlap? Add a guard.

---

## Lesson 8.5: Double payment: the idempotency key (from the reel)

### Concept
A request can be sent twice: a double click, a retry after a timeout, a flaky network, two tabs. For actions like payments, doing it twice is a disaster. An **idempotent** operation gives the same result no matter how many times you send it.

### Interview scenario (from the reel)
> "A user double-clicks 'Pay Now'. How do you prevent a double payment?"

### Common wrong answer
"Disable the button after the first click." That is good UX, but not enough: a very fast double click, a retry, or a second tab can still send two requests.

### Strong answer (senior)
Generate an **idempotency key** (a unique id like a UUID) **when the checkout page opens** and send it with the payment request in a header, for example `Idempotency-Key`. The **backend** stores the key and the result of the first request. If the same key arrives again, the backend does **not** charge again, it returns the saved result. So duplicate requests become harmless.

Extra points:
- Still disable the button and show a spinner, for UX.
- The key must be created **once per attempt/checkout**, not once per click. Create a new one if the user changes the cart or starts a new checkout.
- Backend: store keys with a time limit (for example 24 hours) in a database or Redis, and handle "same key, request still in progress" (return 409 or wait). If the same key arrives with a *different* body, reject it with an error.

### Code example: client
<!-- file: 08-system-design/CheckoutButton.jsx -->
```jsx
import { useMemo, useState } from "react";

export default function CheckoutButton({ amount }) {
  // Created ONCE when the checkout page mounts, not per click
  const idempotencyKey = useMemo(() => crypto.randomUUID(), []);
  const [status, setStatus] = useState("idle");   // idle | paying | paid | error
  const [message, setMessage] = useState("");

  const pay = async () => {
    if (status === "paying") return;   // UX guard (not the real protection)
    setStatus("paying");
    try {
      const res = await fetch("http://localhost:4100/api/pay", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": idempotencyKey,   // same key on every retry of this checkout
        },
        body: JSON.stringify({ amount }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Payment failed");
      setStatus("paid");
      setMessage(`Payment ${data.paymentId} succeeded`);
    } catch (err) {
      setStatus("error");
      setMessage(err.message);
    }
  };

  return (
    <div>
      <button onClick={pay} disabled={status === "paying" || status === "paid"}>
        {status === "paying" ? "Processing…" : `Pay ₹${amount}`}
      </button>
      {message && <p>{message}</p>}
    </div>
  );
}
```

### Code example: backend
<!-- file: 08-system-design/idempotent-server.js -->
```js
// Run with: npm install express && node idempotent-server.js
const express = require("express");
const { randomUUID } = require("crypto");

const app = express();
app.use(express.json());

// Simple CORS so a Vite dev server can call it
app.use((req, res, next) => {
  res.set("Access-Control-Allow-Origin", "*");
  res.set("Access-Control-Allow-Headers", "Content-Type, Idempotency-Key");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

// key -> { state: "processing" | "done", code, body, fingerprint }
// In production use a database or Redis, with an expiry time.
const store = new Map();
let chargeCount = 0;

app.post("/api/pay", (req, res) => {
  const key = req.get("Idempotency-Key");
  if (!key) return res.status(400).json({ error: "Idempotency-Key header is required" });

  const fingerprint = JSON.stringify(req.body);
  const existing = store.get(key);

  if (existing) {
    if (existing.fingerprint !== fingerprint) {
      return res.status(422).json({ error: "This key was already used with a different request" });
    }
    if (existing.state === "processing") {
      return res.status(409).json({ error: "A request with this key is already in progress" });
    }
    return res.status(existing.code).json(existing.body);   // replay the saved result
  }

  store.set(key, { state: "processing", fingerprint });

  // Pretend to talk to a payment provider (takes 1 second)
  setTimeout(() => {
    chargeCount++;
    const body = { paymentId: randomUUID(), amount: req.body.amount, status: "success", chargeCount };
    store.set(key, { state: "done", code: 201, body, fingerprint });
    res.status(201).json(body);
  }, 1000);
});

app.listen(4100, () => console.log("Payments API on http://localhost:4100"));
```

### Key takeaways
- Disabling the button is UX. The idempotency key is the real protection.
- Key per checkout attempt, stored on the server with the first result.
- The same idea protects any "create" POST: orders, bookings, transfers.

### Try it yourself
Send the same `curl` request with the same `Idempotency-Key` three times and watch `chargeCount` stay at 1.

---

## Lesson 8.6: Errors, retries, and offline

### Interview scenario
> "What should happen when the network drops while the user is using your app?"

### Strong answer
- Show clear states: loading, error with a Retry button, and an offline banner.
- **Retry with exponential backoff and jitter** (wait 1 s, 2 s, 4 s plus a random bit) so many clients don't hammer a recovering server.
- Only auto-retry **safe or idempotent** requests (this is where idempotency keys let you retry POSTs safely).
- Optionally queue writes while offline and sync later. Service Workers and IndexedDB make this possible.

### Code example
<!-- file: 08-system-design/retry-backoff.js -->
```js
// Run with: node retry-backoff.js
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchWithRetry(doRequest, { retries = 3, baseDelay = 500 } = {}) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await doRequest();
    } catch (error) {
      if (attempt >= retries) throw error;                       // give up
      const delay = baseDelay * 2 ** attempt + Math.random() * 200; // 500, 1000, 2000 + jitter
      console.log(`Attempt ${attempt + 1} failed. Retrying in ${Math.round(delay)} ms`);
      await sleep(delay);
    }
  }
}

// Demo: a request that fails twice, then works
let calls = 0;
fetchWithRetry(async () => {
  calls++;
  if (calls < 3) throw new Error("Network error");
  return "Success on call " + calls;
}).then(console.log);

// In the browser, also listen for connection changes:
// window.addEventListener("offline", () => showBanner("You are offline"));
// window.addEventListener("online", () => hideBanner());
```

### Key takeaways
- Retry with backoff and jitter, but only when it is safe.
- Design the error and offline states, not just the happy path.

### Try it yourself
Use DevTools "Offline" mode on your own app and write down everything that breaks.
