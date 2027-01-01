# JavaScript Course Roadmap

Vin's learning path for JavaScript — the full course flow, from first setup to thinking like a real engineer. One lecture at a time, in the order the course teaches it.

This roadmap is the map. Lecture files land in each phase as they are written. Follow top to bottom; do not skip ahead.

## The Goal

Go from zero to writing real JavaScript: variables and types first, then the DOM and browser, then advanced ideas (closures, `this`, async), and finally the engineering habits that separate college code from product code.

## How This Course Is Taught

Every lecture follows the same shape as the CSS Module 5 notes:

1. Start from something you already know (a phone, a menu, a game score).
2. Hit a real problem with it.
3. Try the fix together.
4. Keep what worked; drop what did not.
5. End with practice and the confusions students actually hit.

Not cheat-sheet dumps. Not interview-only lists. Discussion first, syntax second.

## Setup and Tools

- **Editor:** VS Code.
- **Files:** `index.html` + `script.js` in one folder.
- **Run it:** Live Server (right-click the HTML → Open with Live Server).
- **Console:** DevTools (`F12` → Console). Your black screen is normal — the course joke, not a bug.

## Source of Truth

This path follows the four-part course:

| Part | Video focus | Our phases |
|------|-------------|------------|
| 1 | Foundations | Phases 1–4 |
| 2 | DOM, events, forms, timers, storage, projects | Phases 5–6 |
| 3 | Advanced JS (closures, `this`, OOP, async, fetch) | Phase 7 |
| 4 | Think like an engineer (patterns, performance, event loop) | Phase 8 |

If the course teaches it, it is in here. Order matches the course so notes and videos stay side by side.

---

## Phase 1 — Foundations Start

Video 1, opening stretch. Why JavaScript exists before you write a line of it. **(Lectures written.)**

- 1.1 Intro & who this is for (the problem-first philosophy, the like-button opener)
- 1.2 History (dead pages, Brendan Eich, Netscape, Mocha → JavaScript, the browser wars, the standard)
- 1.3 ECMAScript (the rulebook, ES5 vs ES6, "don't break the web", TC39 stages)
- 1.4 Engines & Runtimes (interpreter vs compiler, JIT, V8, Node.js, runtime = engine + tools)
- 1.5 Words vs Keywords (identifiers vs reserved words, hard walls vs soft bumps)
- 1.6 Setup (VS Code, three ways to write JS, script placement & defer, Live Server, console, debugging)

## Phase 2 — Variables & Scope

Video 1, the variable block. Containers first, then the rules that trip people up. **(Lectures written.)**

- 2.1 Variables mindset (game score, ATM — why memory exists)
- 2.2 var / let / const (when each one is right)
- 2.3.1 Three problems with `var` (window, function-scope, redeclare)
- 2.3.2 Naming variables (identifier rules, case styles, dot vs brackets)
- 2.4 Scope (global, block, function)
- 2.5 Reassignment vs redeclaration
- 2.6 TDZ & hoisting (`Cannot access before initialization`)
- 2.7 Variable confusions (`const` objects still mutate, `var` outside blocks)

## Phase 3 — Types, Operators, Control

Video 1, middle. What values look like, how you compare them, how you branch and repeat. **(Lectures written.)**

- 3.1 The 51 vs 4 moment (`"5"+1` glues, `"5"-1` does math, `NaN`, `typeof`, coercion)
- 3.2 Numbers, booleans and text (booleans in math, text-to-number rule, operator decides, left to right)
- 3.3 Arithmetic and unary operators (precedence taste, the six, negate / convert / `typeof`, `++`/`--` prefix vs postfix)
- 3.4 Assignment and comparison (`+=` shortcuts, `>=`, dictionary order for text)
- 3.5 Loose vs strict equality (`==` converts first, `===` never does, `NaN == NaN` is false)
- 3.6 Logical operators and ternary (`&&`, `||`, `!`, short-circuiting, `test ? a : b`)
- 3.7 Precedence (the full ladder, ties left to right, `typeof true + 7` = `"boolean7"`)
- 3.8 Truthy and falsy (test slots convert, five falsy values, the `"0"` trap)
- 3.9 If and switch (chain stops at first true, `break` vs fall-through, strict matching)
- 3.10 Loops (for / while / do...while, the infinite-loop trap, accumulators outside the braces)
- 3.11 Phase 3 wrap (dynamic typing named, parked list, embedded playground)
- 3.12 Interactive playground (sidebar entry — 7 labs, predict then Run)

## Phase 4 — Functions, Arrays, Objects

Video 1, closing stretch. The tools you will use every day — and the object block that leads into DOM. **(Lectures written.)**

- 4.1 Functions — write it once (declare vs call, parameters, return, the grade chain collapsed)
- 4.2 Arrays and objects (the quiet lie, labeled pairs, methods, `const` locking)
- 4.3 References — one object, many names (value copy vs reference copy)
- 4.4 Copying the tools (manual copy, `Object.keys`, shallow trap, `structuredClone`)
- 4.5 The array toolkit (mutators in pair order, splice, readers, the falsy-zero trap)
- 4.6 Three ways to write a function (declaration → expression → arrow → hoisting)
- 4.7 Sort and the comparator (text by default, `a - b`'s sign, three shapes)
- 4.8 Callbacks and pure functions (higher-order, inline, purity)
- 4.9 Guard clauses (bad cases first, `||` ordering)
- 4.10 Filter, map, and reduce (fresh start, chaining one at a time)
- 4.11 Destructuring, spread, and rest (seven places, the shallow wall, `?.`)
- 4.12 Object entries and values (the three-move plan collapses)
- 4.13 Empty values and converting (`null` vs `undefined`, `Number`/`String`/`Boolean`, NaN detection)
- 4.14 Strings (never-changes law, split/join, backticks, `toLowerCase` returns, slice vs splice)
- 4.15 Math and default parameters (rounding, the dice recipe, the self-filling slot)
- 4.16 Comparing objects (`===` on references, the hand-built comparer, recursion deferred)
- 4.17 Freeze, delete, Set, and Map (the silent lock, unique values, honest keys)
- 4.18 JSON (text that travels, stringify/parse, the second deep-copy way)
- 4.19 Loops and grid arrays (`forEach`, `reverse`, grids, `for...of` fresh start)
- 4.20 instanceof and phase wrap (`typeof`'s blind spot, the three leftovers home)
- 4.21 Interactive playground (sidebar entry — 37 questions across 10 topics, predict then reveal)

## Phase 5 — DOM & Events

Video 2, first half. The page stops being static. **(Lectures written.)**

- 5.1 The live DOM tree (file vs tree, `console.dir`, View Page Source vs Inspect)
- 5.2 Selecting elements (`querySelector` family, CSS selectors, NodeList)
- 5.3 The text trio (`textContent` vs `innerText` vs `innerHTML`)
- 5.4 Attributes (get / set / remove, the `disabled` presence quirk)
- 5.5 Creating and removing elements (`createElement`, `appendChild`, `before`/`after`/`remove`)
- 5.6 Styling from JavaScript (`style` + camelCase, `classList`, inline beats class)
- 5.7 Events fundamentals (listener, the event object, `input` vs `change`, named handlers)
- 5.8 Common events (hover pair, file picker + `change`, the `on...` menu)
- 5.9 Bubbling and capturing (the round trip, `e.target`, the `true` switch)
- 5.10 Delegation (one listener on the parent, `matches` guard, future children + DOM lab)
- 5.11 Forms and the submit event (`preventDefault`, read at submit, trim, the browser's layer)
- 5.12 Validation layers (attributes → JavaScript → backend, branching, on-page messages)
- 5.13 Regex (slashes as syntax, `.test`, pins, the two-rule password)
- 5.14 Timers (`setTimeout` / `setInterval`, clear partners, ids)
- 5.15 The engine (call stack, Web APIs, callback queue, event loop)
- 5.16 The countdown build (three bugs: stacked timers, `disabled` quirk, off-by-one)
- 5.19 Live search filter (data → `filter` → render: `showUsers(list)`, clear-first, `input`)
- 5.20 Profile Card Builder (the full app: validation, delegation, sync, counter, hint, bar)
- 5.21 Phase 5 wrap (the nine-point recap, the spine of the phase)

## Phase 6 — Storage & Projects

Video 2, second half. Remember data, then build the projects on top of it. **(Lectures written.)**

- 6.1 The page that forgets (localStorage, the four methods, `getItem`'s `null`, strings in / strings out)
- 6.2 Strings only (the string rule, JSON round trip, safe-load pattern, read → parse → push → stringify → set)
- 6.3 Cleaning house (`removeItem` vs `clear`, the origin wall, delete-one via `filter` + rewrite, item ids)
- 6.4 Session storage (same API, one tab's lifetime, the duplicate-tab trap)
- 6.5 Cookies (`document.cookie`, `max-age`, `getCookie`, sent on every request)
- 6.6 Choosing the shelf (three questions, the comparison table, scenarios + storage lab)
- 6.7 Theme preference (matchMedia, saved wins over system, live OS changes)
- 6.8 Call-reminder stack (form → storage → render, three-card pile, up/down, filters)
- 6.9 Phase 6 wrap (the walk back + storage Q&A)

## Phase 7 — Advanced JS

Video 3. The ideas interviews and real apps actually use. **(Lectures written.)**

- 7.1 The box the engine builds (execution context, two phases, lexical scoping)
- 7.2 Closures (the remember-what-it-was-made-in rule, private state, configured factories)
- 7.3 Closure projects (click limiter, toast notifications)
- 7.4 Currying (the factory trick generalized: functions configured by their inputs)
- 7.5 Memoization (a closure that hides a cache; speed vs memory, honestly)
- 7.6 The `this` keyword (call site decides, arrows borrow the written location)
- 7.7 call / apply / bind (pin the receiver when the call site is wrong)
- 7.8 User manager (form, validation, bind on submit, arrow `this` on remove)
- 7.9 OOP (constructors, `new`, prototypes, classes, inheritance)
- 7.10 How JavaScript runs (call stack, Web APIs, task queue, event loop)
- 7.11 Error handling (throw, try/catch/finally, propagation, recovery)
- 7.12 Async (callbacks → promises → microtasks → async/await)
- 7.13 Promise combinators (`all`, `allSettled`, `race`, `any`)
- 7.14 Fetch and the random-user card (four beats, `res.ok`, loading/error states)
- 7.15 Phase 7 wrap (the walk back + Q&A)

## Phase 8 — Engineer Mindset

Video 4. College code vs product code. **(Lectures written.)**

- 8.1 Design patterns (module, revealing module, factory, observer)
- 8.2 Modules import / export (named vs default, `type="module"`, dynamic `import()`)
- 8.3 Performance (debounce, throttle, lazy load, code splitting)
- 8.4 DOM performance & memory leaks
- 8.5 WeakMap & WeakSet (weak keys, hidden data, no leaks)
- 8.6 Separation of concerns & custom `map`
- 8.7 Call stack, Web APIs, event loop
- 8.8 Generators & yield (pause mid-function, lazy sequences)
- 8.9 Symbol (a primitive that is its own identity)
- 8.10 Interview prep & site performance wrap-up

---

## What This Path Is NOT

- Not the old interview-first phase list (that lives under **JavaScript** until it is removed).
- Not a React or backend course — those are separate subjects.
- Not optional deep-dives beyond the syllabus (Proxy, Reflect, the iterator protocol) — those can come later as extras if needed. Currying, memoization, generators, WeakMap and Symbol now have their own lectures (7.4, 7.5, 8.5, 8.8, 8.9).

## What Carries Over

Everything here feeds React, Next.js, and any backend that runs JavaScript. Variables and types never go out of date. DOM skills make frameworks feel smaller. Closures, `this`, and async are the same ideas with different syntax later. The engineering phase (performance, event loop, patterns) is what senior code reviews care about.

## How to Use This Roadmap

1. Open **Phase 1**, lecture 1.1, and go in order.
2. Watch the matching course segment, then read the lecture (or the other way around — same order either way).
3. Do the practice and confusion blocks at the end of each lecture before moving on.
4. Projects in Phases 6 and 7 are not optional — build them.
5. When a phase is empty in the sidebar, that file is not written yet — the roadmap above is still the plan.

*End of roadmap.*
