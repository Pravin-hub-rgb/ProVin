# Module 10: Capstone: Mixed Scenarios, Cheat Sheet, and Study Plan

**Level:** All levels combined
**Goal:** Practise choosing the right tool when you are not told which module the question comes from, just like in a real interview.

---

## Part A: Rapid-fire scenarios (try answering out loud first)

Each scenario has a short strong answer and a pointer to the lesson that explains it.

| # | Scenario | Strong answer in one breath | Lesson |
|---|---|---|---|
| 1 | User double-clicks "Pay Now". | Disable the button for UX, but send an idempotency key generated at checkout so the backend ignores duplicates. | 8.5 |
| 2 | Logout in one tab must log out all tabs. | `BroadcastChannel` posts a LOGOUT message, other tabs listen. No server needed (same browser only). | 4.3 |
| 3 | OTP field allows negatives and has no SMS suggestion. | `type="text" inputmode="numeric" autocomplete="one-time-code"`. | 1.2 |
| 4 | `parseInt("1,234")` gives 1. | It stops at the comma. Remove commas, then use `Number`. | 3.1 |
| 5 | Render 10,000 rows. | Server pagination or infinite scroll, or virtualization for browser data, plus `memo` and stable keys. | 5.5 |
| 6 | `useEffect` + setState loops forever. | No dependency array means it runs after every render. Add `[]` or correct deps. | 5.2 |
| 7 | App loads in 12 seconds, one big JS bundle. | Route-based code splitting, prefetch the next route, add a performance budget. | 6.2 |
| 8 | Moved to WebP but LCP is still slow. | Priority problem: `fetchpriority="high"` on the hero, never lazy load it. | 6.3 |
| 9 | Modal with `z-index: 9999` is behind the header. | Parent stacking context. Use a portal or fix the parent. | 2.4 |
| 10 | Ways to hide an element? | `display:none`, `visibility:hidden`, `opacity:0`, with a comparison of space, clicks, and accessibility. | 2.3 |
| 11 | Search results show an old query's data. | Race condition. Debounce plus abort the previous request. | 4.2 / 5.4 |
| 12 | Page freezes when parsing a big file. | Long main-thread task. Web Worker or chunked work. | 4.6 / 6.5 |
| 13 | Where do you store the JWT? | Trade-offs: localStorage (XSS risk) vs HttpOnly cookie (CSRF risk). Prefer short-lived memory token plus HttpOnly refresh cookie. | 7.2 |
| 14 | Works in Postman, fails in the browser (CORS). | The browser enforces CORS. The server must send the right headers and answer preflight. | 7.4 |
| 15 | Posts page makes 101 queries. | N+1. Use a JOIN or `IN` query, add indexes. | 9.4 |
| 16 | Deep pagination is slow. | Offset scans skipped rows. Use cursor/keyset pagination. | 9.5 |
| 17 | Hot cache key expires and the DB melts. | Cache stampede. Single-flight or lock, TTL jitter. | 9.6 |
| 18 | App went viral overnight. | Measure, fix queries/indexes, cache, scale app servers behind a load balancer, read replicas, queues. | 9.7 |
| 19 | Layout jumps as the page loads. | Reserve space: image dimensions, `aspect-ratio`, skeletons. | 2.5 / 6.4 |
| 20 | Network drops mid-use. | Clear error and offline states, retry with backoff and jitter for safe requests. | 8.6 |

---

## Part B: How to phrase answers like a senior developer

Interviewers listen for **reasoning**, not just the final fix. Use this shape:

1. **Name the problem** in one sentence ("This is a race condition.").
2. **Say why the obvious answer is not enough** ("Disabling the button doesn't stop a retry or a second tab.").
3. **Give the fix**, then **the trade-off** ("Cookies avoid XSS theft but need CSRF protection.").
4. **Mention how you'd verify** ("I'd check the Network tab / Lighthouse / a test.").

Phrases that help:
- "It depends on X. If X, I would..., otherwise..."
- "I would measure first."
- "The trade-off is..."
- "Edge cases I would handle: loading, error, empty, offline."

---

## Part C: One-page cheat sheet

**HTML:** semantic elements, `inputmode` / `autocomplete`, `defer` for scripts, `fetchpriority="high"` for the hero image, `loading="lazy"` below the fold, always set image width and height.

**CSS:** `box-sizing: border-box`, flex/grid centering, hiding = display / visibility / opacity (space, clicks, accessibility), `z-index` needs a stacking context, reserve space against layout shift.

**JavaScript:** `Number` vs `parseInt`, `let` in loops, arrow functions and `this`, sync then microtasks then macrotasks, debounce (last call wins) vs throttle (steady rate).

**Async and browser:** `Promise.all` for parallel work, check `response.ok`, `AbortController` for stale requests, `BroadcastChannel` for cross-tab messages, `IntersectionObserver` for lazy loading, Web Workers for heavy CPU work.

**React:** never mutate state, stable keys, dependency arrays, functional state updates, effect cleanup, virtualize huge lists, measure before using `memo`.

**Performance:** LCP 2.5 s, INP 200 ms, CLS 0.1. Measure, split code, prioritise the hero, prevent long tasks, set a budget.

**Security:** `textContent` over `innerHTML`, sanitise HTML, HttpOnly + Secure + SameSite cookies, CSRF tokens, CORS lives on the server, never trust the client.

**System design:** requirements, components, state, API, performance, edge cases, accessibility.

**Backend:** nouns in URLs, correct status codes, idempotency keys, rate limit (429), indexes, no N+1, cursor pagination, cache-aside, stampede protection, replicas lag.

---

## Part D: Suggested study plan (about 8 weeks, part time)

| Week | Focus | What to do |
|---|---|---|
| 1 | Modules 0 and 1 | Read, run every example, do the "Try it yourself" tasks. |
| 2 | Module 2 | Rebuild each CSS example from memory. |
| 3 | Module 3 | Write 10 "what does this print?" snippets and predict them. |
| 4 | Module 4 | Build the cross-tab logout demo and the infinite scroll list. |
| 5 | Module 5 | Reproduce each React bug on purpose, then fix it. |
| 6 | Modules 6 and 7 | Run Lighthouse on a real site. Fix one metric. |
| 7 | Module 8 | Design two features on paper using the 7-step framework. |
| 8 | Modules 9 and 10 | Build the todos API with validation, rate limiting, and cursor pagination. Do a mock interview with Part A. |

**Tip for a beginner going for a front end job:** Modules 0 to 7 are your priority. Modules 8 to 10 are a head start on your full stack goal, and they make you stand out because most front end candidates skip them.

---

## Part E: Final project ideas (pick one)

1. **Mini shop:** React frontend plus the Express backend. Includes a checkout with an idempotency key, a rate-limited login, and a paginated product list.
2. **Multi-tab notes app:** theme and login state synced across tabs with `BroadcastChannel`, notes stored in IndexedDB, works offline.
3. **Performance makeover:** take a deliberately slow page (huge images, one big bundle, layout shifts), fix it step by step, and record Lighthouse scores before and after.
