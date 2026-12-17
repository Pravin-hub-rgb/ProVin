# Scenario Based Web Dev Roadmap

A beginner-friendly course that teaches **concepts** and then immediately tests them with **real interview scenarios**. Eleven modules, easy to hard, from "what happens when I press Enter" to designing a database that survived going viral.

## The Goal

Learn the web well enough that an interview question does not catch you out — not by memorising answers, but by understanding the thing the question is actually about. Every lesson hands you the question, the answer people give that fails, and the answer a senior developer gives instead.

## Setup and Tools

- **Editor:** VS Code.
- **Browser:** any modern browser (Chrome/Edge/Firefox) — most lessons can be tried in the DevTools console or a scratch `.html` file.
- **Node:** version 18 or newer for the JavaScript, async and backend lessons (`node --version` to check).
- **Code folder:** every lesson that carries a `<!-- file: ... -->` marker has its runnable version waiting in `code/<module>/`. Open those alongside the note rather than retyping from the screen.

## The Lesson Template

Every lesson in this course is built the same way, so once you have read one you already know how to read the rest:

1. **Concept** — the idea explained simply, with no scenario yet.
2. **Interview scenario** — the question exactly as an interviewer words it.
3. **Common wrong answer** — what most people say, and the specific reason it fails.
4. **Strong answer** — what a senior developer says instead, and why it lands.
5. **Code example** — usually a broken version next to a fixed one, with the difference commented.
6. **Key takeaways** — the short list you would recite in the room.
7. **Try it yourself** — one small task that proves you actually did the reading.

Step 3 is the part worth dwelling on. Knowing why an answer fails is what stops you giving a *different* wrong answer to a reworded question.

## The Course as a Tree

Read it top to bottom. Each module opens with the problem the previous one left open, so the order is the point.

```text
Scenario Based Web Dev
├── Module 0 — How the Web Works  (absolute beginner, no coding)
│   ├── 0.1 What happens when you type a URL and press Enter?
│   ├── 0.2 HTTP methods, status codes, and headers
│   ├── 0.3 HTTP is stateless, so how the server knows who I am
│   └── 0.4 Reading the Network tab
│
├── Module 1 — HTML  (beginner)
│   ├── 1.1 Semantic HTML and accessibility
│   ├── 1.2 Input types and attributes (the OTP scenario)
│   ├── 1.3 <script>: normal vs async vs defer
│   ├── 1.4 Images: lazy loading, priority, and size
│   └── 1.5 Forms: submit behaviour and built-in validation
│
├── Module 2 — CSS  (beginner)
│   ├── 2.1 Box model and units
│   ├── 2.2 Centering a div
│   ├── 2.3 Ways to hide an element (asked very often)
│   ├── 2.4 Positioning, z-index, and stacking contexts
│   └── 2.5 Layout shift and responsive basics
│
├── Module 3 — JavaScript Core  (beginner+)
│   ├── 3.1 parseInt vs Number (the OYO scenario)
│   ├── 3.2 var, let, const, and closures in loops
│   ├── 3.3 this
│   ├── 3.4 The event loop: what is the output?
│   ├── 3.5 Debounce and throttle
│   └── 3.6 Type coercion and silent gotchas
│
├── Module 4 — Async JS and Browser APIs  (intermediate)
│   ├── 4.1 Promises, async/await, and error handling
│   ├── 4.2 fetch and AbortController (cancel old requests)
│   ├── 4.3 Cross-tab logout with the Broadcast Channel API
│   ├── 4.4 Storage: which one and when?
│   ├── 4.5 IntersectionObserver instead of scroll listeners
│   └── 4.6 Web Workers and Service Workers (the big picture)
│
├── Module 5 — React  (intermediate)
│   ├── 5.1 State, re-renders, and keys
│   ├── 5.2 useEffect infinite loop (from the reel)
│   ├── 5.3 Stale closures
│   ├── 5.4 Fetch race conditions in effects
│   ├── 5.5 Rendering 10,000 rows (from the reel)
│   └── 5.6 memo, useMemo, useCallback: when do they actually help?
│
├── Module 6 — Web Performance  (intermediate)
│   ├── 6.1 Measure first: Core Web Vitals
│   ├── 6.2 Code splitting and the Tinder story (from the reel)
│   ├── 6.3 The LCP image: priority beats format (from the reel)
│   ├── 6.4 Fixing CLS (layout shift)
│   ├── 6.5 Fixing INP (slow interactions)
│   └── 6.6 A quick checklist for make this site faster
│
├── Module 7 — Security and Auth  (intermediate)
│   ├── 7.1 XSS (Cross-Site Scripting)
│   ├── 7.2 Where do you store the auth token?
│   ├── 7.3 CSRF (Cross-Site Request Forgery)
│   ├── 7.4 CORS and preflight requests
│   └── 7.5 Never trust the client
│
├── Module 8 — Frontend System Design  (intermediate+)
│   ├── 8.1 A framework for any frontend design question
│   ├── 8.2 Design a search autocomplete
│   ├── 8.3 Design an infinite-scroll feed
│   ├── 8.4 Optimistic UI (likes, comments, todos)
│   ├── 8.5 Double payment: the idempotency key (from the reel)
│   └── 8.6 Errors, retries, and offline
│
├── Module 9 — Backend and Databases  (intermediate+)
│   ├── 9.1 REST API design basics
│   ├── 9.2 Idempotency on the server (recap)
│   ├── 9.3 Rate limiting
│   ├── 9.4 Databases: indexes and the N+1 query problem
│   ├── 9.5 Pagination: offset vs cursor
│   ├── 9.6 Caching and the cache stampede
│   ├── 9.7 Your app went viral overnight. How do you scale the database? (from the reel)
│   └── 9.8 Auth on the backend: sessions vs JWT, and password basics
│
└── Module 10 — Capstone  (all levels)
    └── 10.0 Capstone: Mixed Scenarios, Cheat Sheet, and Study Plan

└── Scenario Based Web Dev Roadmap  (this file)
```

## How to Walk It

1. **Module 0 first, always.** It is the only module with no code, and everything after it assumes you can picture the round trip a request takes. Lesson 0.4 (the Network tab) is the tool you will come back to for the rest of the course.
2. **Answer before you read.** The single habit that makes this course work: hit the interview scenario, say your answer out loud or type it somewhere, *then* read the strong answer. Reading a strong answer cold feels like learning and is mostly just recognition.
3. **Keep the broken/fixed pairs side by side.** Most lessons show a wrong version next to a right one. The distance between them is the lesson — if you cannot explain the distance, you have not learned it yet.
4. **Do the Try it yourself task.** It is short on purpose. Every one of them is a variation of the scenario you just read, which is exactly the variation an interviewer will use.
5. **Modules 3 → 4 → 5 chain tightly.** Event loop, then promises, then React's rendering — each one explains the bugs the next one is about to show you. Do not shuffle them.
6. **Modules 8 and 9 are the ceiling.** By then you are designing rather than recalling, which is what "intermediate+" means on a job post. Come back to them once you have finished the rest.
7. **Module 10 is the exam.** Rapid-fire scenarios across everything, a one-page cheat sheet, and an eight-week part-time study plan. Use it for revision and mock interviews, not as a first read.

## What Carries Over

This course is deliberately frontend-shaped, but Modules 8 and 9 hand you the backend vocabulary that frontend interviews increasingly expect you to know — REST shape, indexes, caching, idempotency. Beyond interviews, the reading-a-URL, reading-the-Network-tab habit is the one that keeps paying: almost every production mystery resolves into "look at what actually went over the wire".
