# M.3 — Data Model & Decisions

Before any code, we settle the shapes. The `Book` interface, the auth model, the fetch strategy, and the tool choices — that's the contract every later file builds against. Planning done, data decided — now the code has a target.

---

## Where We Left Off

In M.2 we restated the app, walked the three user paths, sketched every wireframe, and locked the build order. We know what each page shows. Now the question is: **what shape does the data take, and how does it flow?** This file answers that — data models, fetch decisions, tool choices. Still no full code; just the contract.

---

## Broader Goal

By the end of this file you'll have, in plain words:

- The `Book` interface, derived field by field from the UI, with a reason for every field and every type.
- The auth model: `User` (a string) and `AuthContextValues` (user + login + logout).
- The fetch decisions: one shared `fetchBooks`, a mock fallback, who calls it, refresh-proof detail page.
- The local storage flow (load, login, logout).
- The tool choices and why.
- The settled build order.

---

## Step 1 — The `Book` Interface (Field by Field)

The details page is the broadest view of a book, so whatever it shows decides the model. The list pages just use a smaller slice of it. Start from the Books page card: it shows title, author, year, cover. Then widen to the details page: title, author, year, cover, subjects. So the model needs at least those.

Now walk the fields one at a time, each with a reason:

1. **`key`** — the id. Required, a string. The API calls it `key`, so keep that name (don't rename to `id`). Required because there's no book without an identity, and the details page needs it to fetch by id.
2. **`title`** — required, a string. A book with no title is meaningless; the card and detail page both show it.
3. **`author_name`** — optional, `string[]`. Optional because some books come back with no author listed. It's an array because a book can have multiple authors (the API returns a list). Each item is a string (a name).
4. **`first_publish_year`** — optional, a number. Optional because not every book has a year. It's a number (no quotes in the API sample: `1954`), not a string.
5. **`cover_i`** — optional, a number. Optional because some books have no cover. It's a number (the API sample shows `258027` without quotes). The UI builds the image address from this number; the image itself isn't stored.
6. **`subject`** — optional, `string[]`. Optional because some books have no subjects. It's an array of strings (a list of topic words), like `author_name`.

That's six fields. The brief's API link also asks for `ratings_count`, but nothing in your pages shows a rating, so drop it — don't carry fields you never render.

**One correction to catch:** when you first guessed, you said `cover_i` was "optional and a string." The type is a number — look back at the API sample where `cover_i` is `258027` with no quotes. Text would sit in quotes. That's how you tell.

So the interface:

```ts
// src/types.ts
export interface Book {
  key: string;                  // required — the id from the API
  title: string;                // required
  author_name?: string[];       // optional — list of author names
  first_publish_year?: number;  // optional
  cover_i?: number;             // optional — cover id (number, not string)
  subject?: string[];           // optional — list of topic words
}
```

**Check your understanding:** say in your own words why `author_name` is an array and why `cover_i` is a number, not a string. If that feels solid, we do the auth model.

---

## Step 2 — The Auth Model

Two pieces: what the app remembers about a logged-in user, and what the auth context offers.

**What to remember about a user:** just the email. You said "just an email, for now" — and that's enough. No name, no role, no token. So `User` is a plain string (the email), not an object. A plain string also makes storage simpler: it needs no JSON conversion.

**What the context offers:** three things — the current user (string or null), a `login` function, and a `logout` function. That's `AuthContextValues`:

```ts
type AuthContextValues = {
  currentUser: string | null;
  login: (email: string) => void;
  logout: () => void;
};
```

Note: `login` and `logout` return `void` (nothing), not `null`. `null` would mean "returns nothing meaningful" — `void` is the honest type for a function that just does work.

**The rule for what gets a type:** anything you pass around between components or functions gets a type. Anything private to one place doesn't. So:
- `Book` gets one (used by fetch, list, detail, dashboard).
- `User`/`currentUser` gets one (navbar, dashboard, login page all use it).
- The auth context shape gets one (describes what it offers).
- Local storage gets **no** type — it's only storage, not used directly by components.
- The login form fields get **no separate type** if you use plain HTML validation (Zod would describe them otherwise, but we dropped Zod).

**Check your understanding:** why does local storage not need its own type? (Answer: components never touch it directly — the context is the bridge, so the context carries the type.)

---

## Step 3 — Fetch Decisions

Three decisions, made in M.2, now stated as the contract.

### 1. One shared `fetchBooks` function

Every page calls the same function so the API address exists in one place. Reusability is the main reason; the bonus is that if the API address or fallback logic ever changes, you fix it in one place instead of hunting through three pages.

```ts
// src/api/fetchBooks.ts
import { mockBooks } from "../data/books";
import type { Book } from "../types";

export async function fetchBooks(query: string): Promise<Book[]> {
  try {
    const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=12&fields=key,title,author_name,first_publish_year,cover_i,subject`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`API responded ${res.status}`);
    const data = await res.json();
    return data.docs as Book[];
  } catch {
    return mockBooks; // documented fallback
  }
}
```

### 2. Mock fallback for API failure

If the API dies (like the real story), the app shows a hand-written list of ~10 books so it still works and you can still demonstrate every page. Searching for something that doesn't exist is **not** an error — the API answers normally with an empty list. A not-OK status (like 500) or a network failure is what triggers the fallback. Aim for ~10 mock books so search and the dashboard still look real.

```ts
// src/data/books.ts
import type { Book } from "../types";

export const mockBooks: Book[] = [
  { key: "/works/OL82563W", title: "Harry Potter and the Philosopher's Stone", author_name: ["J. K. Rowling"], first_publish_year: 1997, cover_i: 15155833, subject: ["Fantasy"] },
  // ...9 more
];
```

Document it in the README: "`fetchBooks()` falls back to a mock dataset in `src/data/books.ts` if the API is unreachable (shape matches the API response)."

### 3. Who calls `fetchBooks`

- **Books page:** on first load (default query) and on every Search button click (live query).
- **Dashboard:** once, with a fixed query (e.g. "fiction").
- **Book Detail page:** by id. When someone opens a book's address, fetch that book from the API. If it finds it, show it; only if nothing comes back, show NotFound. This is what makes a refresh or a pasted URL work — passing data through the click is nice but doesn't survive a refresh.

**Check your understanding:** why does the Book Detail page fetch by id instead of reusing data passed through the click? (Answer: a refresh or a directly-pasted URL loses the passed data.)

---

## Step 4 — Local Storage Flow

Three moments, in order:

1. **On load:** read storage into state (or `null` if nothing's there). `useState(() => localStorage.getItem("user"))` — the lazy initializer runs once.
2. **On login:** update both state and storage (`setCurrentUser(email)` + `localStorage.setItem("user", email)`).
3. **On logout:** clear both — `localStorage.removeItem("user")` (not `clear()`, which wipes everything) + `setCurrentUser(null)`.

State is what the screen reacts to (re-renders on change). Storage is just the backup for refreshes.

---

## Step 5 — Tool Choices (Recap)

| Concern | Choice | Why |
|---|---|---|
| Build/run | Vite (`create-vite`) | Fast, no config, brief mentions it |
| Language | React + TypeScript | Already decided for the course |
| Routing | React Router | Nested routes, dynamic `:id`, `Navigate` |
| Styling | Tailwind | 4.1.1; pre-build 4 patterns (Move 4) |
| Forms | Plain HTML `required` + `type="email"` | Fake login with 2 fields; no extra libs under time pressure |
| State | Context API | One user value; no Redux/Zustand needed |
| Fetching | Built-in `fetch` | No install, brief uses it, no syntax to recall under a clock |
| Search trigger | Search button (not debounce) | 1 req/sec limit; button = 1 click, 1 request |

---

## Step 6 — Build Order (The Contract)

1. **Scaffold** — create-vite React-TS, Tailwind, route skeleton (Layout + Navbar + Outlet, six placeholder routes). Verify `npm run dev`.
2. **Data layer** — `types.ts` (`Book`), `src/data/books.ts` (mock), `src/api/fetchBooks.ts`.
3. **Books page** — search input + Search button, fetch on click, grid of cards, card links to `/books/:id`.
4. **Book Detail page** — read `:id`, fetch by id, render details, back link, NotFound fallback.
5. **Auth + protected dashboard** — `AuthContext` + `LoginPage` + `ProtectedRoute` around `Dashboard`. Numbers at least visible.
6. **Dashboard stats** — `reduce` + `useMemo` (total, per decade, top 5 subjects); decade filter if time allows.
7. **Submission polish** — error boundary, lint + build, deploy, README.

Cut from the "should have" list if behind — never from the last 30 minutes.

---

## What This File Is NOT

- It's not code. No file written yet — this is the contract that makes the code easy.
- It's not a new concept. Every tool here (fetch, `reduce`, `useMemo`, Context, React Router) is something you already learned.
- It's not the auth implementation. The auth context and protected route are M.4.

---

## Common Mistakes (Decisions Stage)

1. **Renaming `key` to `id`.** The API calls it `key`; keep that name so the fetch-by-id works without mapping.
2. **Typing `cover_i` as a string.** It's a number (no quotes in the sample). The UI builds the image URL from the number.
3. **Carrying `ratings_count` into the type.** Nothing renders it — drop fields you never use.
4. **Using `localStorage.clear()` in logout.** Wipes everything stored for the site; use `removeItem("user")`.
5. **Typing `login`/`logout` as returning `null`.** They return `void`.
6. **Adding Redux/Zustand/TanStack Query.** The brief asks for one user value; Context covers it. Gold-plating reads as not reading the requirements.

---

## In Your Own Words

1. In your own words, why is the `Book` interface's `key` field required and named `key` (not `id`)?

   <details>
   <summary>Sample Answer</summary>

   It's required because there's no book without an identity, and the details page needs it to fetch by id. It's named `key` because that's what the API calls it — keeping the name avoids a mapping step when fetching by id.
   </details>

2. Why is `cover_i` a number and not a string, and how can you tell from the API sample?

   <details>
   <summary>Sample Answer</summary>

   The API sample shows `258027` with no quotes around it — that's how you tell. Text would sit in quotes. The UI builds the image address from this number.
   </details>

3. Why does the app keep the user in React state instead of reading `localStorage` every time a component needs it?

   <details>
   <summary>Sample Answer</summary>

   State changes trigger re-renders (so the navbar flips Login → Logout instantly); local storage alone doesn't do that. State is what the screen reacts to; storage is just the backup for refreshes. It's also simpler to read from state.
   </details>

4. Why `removeItem("user")` instead of `clear()` in logout?

   <details>
   <summary>Sample Answer</summary>

   `clear()` wipes everything stored for the site, not just the login. `removeItem("user")` deletes only your entry, so anything else saved for the site stays put.
   </details>

5. Why built-in `fetch` over TanStack Query / Axios for this test?

   <details>
   <summary>Sample Answer</summary>

   No install needed, the brief's own sample uses `fetch`, and a library you can't recall under a clock is a risk. You write a bit more by hand (try/catch + a few state values), but that's learnable on the go. Upgrade later if time allows.
   </details>

---

## What's Next

M.4 — Auth & Protected Routes. The decisions are now code. We write the `AuthContext` (state starting from storage, login/logout updating both), wire it into `main.tsx`, build `ProtectedRoute` with `Navigate`, and wire the `Navbar` and login redirect. The contract from M.3 is what makes this straightforward. The auth layer is the spine of the app — once it's solid, the rest is data and pages.