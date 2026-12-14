# M.5 — Data Layer, Books, Detail & Dashboard

The auth spine is solid: login persists, the dashboard is protected, the navbar switches. Now the app needs its data: the `Book` type, a `fetchBooks` with a mock fallback, the Books page with search, the Book Detail page, and the Dashboard with computed stats. That's the last build step before submission polish. The contract from M.3 is what makes this straightforward — types first, then fetch, then pages. Code time.

---

## Where We Left Off

In M.4 we built the auth layer: `AuthContext` (state from storage, login/logout updating both), the provider in `main.tsx`, `ProtectedRoute` with `Navigate`, the login redirect via `useNavigate`, and the conditional `Navbar`. Now we build everything that touches data: the `Book` type, the fetch function, and the three data-driven pages (Books, Book Detail, Dashboard).

---

## Broader Goal

By the end of this file you'll have, working end to end:

- `src/types.ts` with the `Book` interface.
- `src/data/books.ts` with ~10 mock books (fallback).
- `src/api/fetchBooks.ts` with a `try/catch` and mock fallback.
- The Books page: search input + Search button, grid of cards, whole card links to `/books/:id`.
- The Book Detail page: read `:id`, fetch by id, render details, back link, NotFound fallback.
- The Dashboard: fetch with a fixed query, stats via `reduce` + `useMemo` (total, per decade, top 5 subjects), stat cards.

---

## Step 1 — `types.ts` (The `Book` Interface)

Write the contract first. One file, one interface, every field with a reason.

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

**Line by line:**

- `export interface Book` — exported so every file imports the same type.
- `key: string` — required. The API calls it `key`; keep that name so fetch-by-id works without mapping.
- `title: string` — required. A book with no title is meaningless.
- `author_name?: string[]` — optional (some books have no author). Array because a book can have multiple authors.
- `first_publish_year?: number` — optional; number (no quotes in the API sample).
- `cover_i?: number` — optional; number (no quotes). The UI builds the image URL from this number.
- `subject?: string[]` — optional; array of topic words. Used for the dashboard's top subjects.

**Checkpoint:** file compiles; no red underlines. Nothing renders yet — this is just the contract. ✅

---

## Step 2 — `src/data/books.ts` (Mock Fallback)

~10 hand-written books, same shape as the API returns. Used when the API is down.

```ts
// src/data/books.ts
import type { Book } from "../types";

export const mockBooks: Book[] = [
  { key: "/works/OL82563W", title: "Harry Potter and the Philosopher's Stone", author_name: ["J. K. Rowling"], first_publish_year: 1997, cover_i: 15155833, subject: ["Fantasy", "Magic"] },
  { key: "/works/OL27448W", title: "The Lord of the Rings", author_name: ["J. R. R. Tolkien"], first_publish_year: 1954, cover_i: 258027, subject: ["Fantasy", "Adventure"] },
  { key: "/works/OL45804W", title: "1984", author_name: ["George Orwell"], first_publish_year: 1949, cover_i: 7222246, subject: ["Dystopia", "Politics"] },
  // ...7 more, varying decades and subjects so the dashboard stats look real
];
```

**Checkpoint:** file compiles. Mock data in place; nothing uses it yet. ✅

---

## Step 3 — `src/api/fetchBooks.ts` (Shared Fetch + Fallback)

One function, every page calls it. `try/catch` with mock fallback.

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
    return mockBooks; // documented fallback — swap point for the live API
  }
}
```

**Line by line:**

- `encodeURIComponent(query)` — safely encodes spaces/special chars in the search text.
- `if (!res.ok) throw` — a non-2xx response (e.g. 500) throws, so we fall back. Searching for a nonexistent term is *not* an error — the API returns an empty list normally.
- `data.docs as Book[]` — the API's `docs` array is typed loosely; we assert it's `Book[]`.
- `catch { return mockBooks; }` — on any failure (bad status, network error), return the mock data so the app keeps working.

**Checkpoint:** file compiles. Fetch function ready; nothing calls it yet. ✅

---

## Step 4 — The Books Page (Search + Grid)

Search input + Search button (one click, one request — Open Library's 1 req/sec limit). Grid of cards; whole card links to `/books/:id`. Default query on first load.

```tsx
// src/BooksPage.tsx
import { useState, useEffect } from "react";
import { Link } from "react-router";
import { fetchBooks } from "../api/fetchBooks";
import type { Book } from "../types";

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [query, setQuery] = useState("lord of the rings");
  const [loading, setLoading] = useState(false);

  async function search() {
    setLoading(true);
    const data = await fetchBooks(query);
    setBooks(data);
    setLoading(false);
  }

  useEffect(() => { search(); }, []);   // default set on first load

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">Books</h1>
      <div className="flex gap-2 mb-6">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-400"
        />
        <button
          onClick={search}
          className="rounded-lg bg-slate-900 px-4 py-2 text-white hover:bg-slate-700"
        >
          Search
        </button>
      </div>
      {loading ? (
        <p>Loading…</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {books.map((book) => (
            <Link key={book.key} to={`/books/${encodeURIComponent(book.key)}`} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md">
              <div className="h-40 bg-slate-100 rounded mb-2 flex items-center justify-center text-slate-400">
                {book.cover_i ? "cover" : "no cover"}
              </div>
              <h2 className="font-semibold">{book.title}</h2>
              <p className="text-sm text-slate-600">{book.author_name?.join(", ")}</p>
              <p className="text-xs text-slate-400">{book.first_publish_year}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
```

**Line by line:**

- `useState<Book[]>([])` — the list of books, typed.
- `useState("lord of the rings")` — the search text, with a default so the page isn't empty on first load.
- `search()` — calls `fetchBooks(query)`, stores the result. Reused by both the effect (first load) and the button (manual search).
- `useEffect(() => { search(); }, [])` — fetch the default set once on mount. Empty deps = run once.
- `key={book.key}` — the API's key is the unique id; use it as the React key.
- `to={`/books/${encodeURIComponent(book.key)}`}` — the whole card is a link to the detail page; encode the key since it contains slashes.
- `book.author_name?.join(", ")` — optional chaining + join (authors is an array).
- Cover: a placeholder `<div>` for now (Move 4's "cut cover images" fallback). Swap in a real `<img>` later if time allows.

**Checkpoint:** save → page loads with default books; typing + Search updates the grid; clicking a card navigates to `/books/:id`. ✅

---

## Step 5 — The Book Detail Page (Dynamic Route + Fetch by Id)

Read `:id` from the URL, fetch that book, render details, back link, NotFound fallback. Handles refresh and direct URL paste.

```tsx
// src/BookDetailPage.tsx
import { useParams, Link } from "react-router";
import { useState, useEffect } from "react";
import { fetchBooks } from "../api/fetchBooks";
import type { Book } from "../types";

export default function BookDetailPage() {
  const { id } = useParams();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) { setNotFound(true); setLoading(false); return; }
    (async () => {
      const decoded = decodeURIComponent(id);
      const results = await fetchBooks(decoded);
      const found = results.find((b) => b.key === decoded);
      if (found) setBook(found);
      else setNotFound(true);
      setLoading(false);
    })();
  }, [id]);

  if (loading) return <div className="mx-auto max-w-5xl px-4 py-8">Loading…</div>;
  if (notFound || !book) return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <p>Book not found.</p>
      <Link to="/books" className="text-blue-600 hover:underline">Back to books</Link>
    </div>
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <Link to="/books" className="text-blue-600 hover:underline mb-4 inline-block">← Back to books</Link>
      <div className="flex gap-6">
        <div className="w-40 h-56 bg-slate-100 rounded flex items-center justify-center text-slate-400 shrink-0">
          {book.cover_i ? "cover" : "no cover"}
        </div>
        <div>
          <h1 className="text-2xl font-bold">{book.title}</h1>
          <p className="text-slate-600">{book.author_name?.join(", ")}</p>
          <p className="text-sm text-slate-400">First published: {book.first_publish_year ?? "unknown"}</p>
          {book.subject && (
            <div className="mt-4 flex flex-wrap gap-2">
              {book.subject.map((s) => (
                <span key={s} className="rounded-full bg-slate-100 px-3 py-1 text-xs">{s}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
```

**Line by line:**

- `useParams()` — gets the `:id` from the URL (e.g. `/books/OL27448W` → `id = "OL27448W"`).
- `decodeURIComponent(id)` — reverses the encoding from the Books page link.
- `fetchBooks(decoded)` — reuses the same fetch function; if the API is down, the mock list is searched.
- `results.find((b) => b.key === decoded)` — find the one book matching the id.
- If found → set book; else → `notFound = true`.
- `book.first_publish_year ?? "unknown"` — nullish coalescing for missing year.
- `book.subject?.map(...)` — only render subjects if they exist.

**Checkpoint:** click a card → detail page shows that book. Refresh the detail page → still shows (fetch by id). Type a bad id in the URL → NotFound + back link. ✅

---

## Step 6 — The Dashboard (Fixed Query + Stats)

Fetch once with a fixed query (e.g. "fiction"). Compute total, books per decade, top 5 subjects via `reduce` (+ `useMemo` so it doesn't recompute on every render). Stat cards.

```tsx
// src/DashboardPage.tsx
import { useState, useEffect, useMemo } from "react";
import { fetchBooks } from "../api/fetchBooks";
import type { Book } from "../types";

export default function DashboardPage() {
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    fetchBooks("fiction").then(setBooks);
  }, []);

  const stats = useMemo(() => {
    const total = books.length;
    const byDecade: Record<string, number> = {};
    const subjectCount: Record<string, number> = {};

    for (const b of books) {
      if (b.first_publish_year) {
        const decade = `${Math.floor(b.first_publish_year / 10) * 10}s`;
        byDecade[decade] = (byDecade[decade] ?? 0) + 1;
      }
      for (const s of b.subject ?? []) {
        subjectCount[s] = (subjectCount[s] ?? 0) + 1;
      }
    }

    const topSubjects = Object.entries(subjectCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    return { total, byDecade, topSubjects };
  }, [books]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Total books</p>
          <p className="text-3xl font-bold">{stats.total}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Decades</p>
          <p className="text-3xl font-bold">{Object.keys(stats.byDecade).length}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Top subjects</p>
          <p className="text-3xl font-bold">{stats.topSubjects.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="font-semibold mb-2">Books per decade</h2>
          <ul className="text-sm">
            {Object.entries(stats.byDecade).map(([decade, count]) => (
              <li key={decade} className="flex justify-between">
                <span>{decade}</span>
                <span>{count}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="font-semibold mb-2">Top 5 subjects</h2>
          <ul className="text-sm">
            {stats.topSubjects.map(([subject, count]) => (
              <li key={subject} className="flex justify-between">
                <span>{subject}</span>
                <span>{count}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
```

**Line by line:**

- `fetchBooks("fiction")` — fixed query, so stats are stable and never change with the Books page search.
- `useMemo(..., [books])` — recomputes only when `books` changes, not on every render.
- `Math.floor(year / 10) * 10` + `"s"` — turns 1954 into "1950s".
- `byDecade[decade] = (byDecade[decade] ?? 0) + 1` — increment per book, defaulting missing to 0.
- `subjectCount[s] = (subjectCount[s] ?? 0) + 1` — count subjects across all books.
- `Object.entries(...).sort((a,b) => b[1]-a[1]).slice(0,5)` — top 5 subjects by count.

**Checkpoint:** log in → `/dashboard` shows total, decades, top subjects computed from real data. Logged out → redirected to `/login`. ✅

---

## Step 7 — Wire Routes + Error Boundary (Submission Polish)

Make sure `App.tsx` (or your router config) includes all routes, and wrap them in an error boundary (7.1) so one bad book record doesn't white-screen the app.

```tsx
// src/App.tsx
import { Routes, Route } from "react-router";
import Layout from "./Layout";
import HomePage from "./HomePage";
import BooksPage from "./BooksPage";
import BookDetailPage from "./BookDetailPage";
import LoginPage from "./LoginPage";
import DashboardPage from "./DashboardPage";
import NotFoundPage from "./NotFoundPage";
import ProtectedRoute from "./ProtectedRoute";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/books/:id" element={<BookDetailPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
```

**Checkpoint:** `npm run lint` and `npm run build` both pass. Click through the rubric from M.1: app opens, `/books` lists real data, search filters live, clicking a book opens details, `/dashboard` while logged out redirects, logging in shows computed stats, unknown URL → NotFound with navbar visible. ✅

---

## What This File Is NOT

- It's not the brief or strategy. That's M.1.
- It's not the planning/data decisions. Those are M.2/M.3.
- It's not the auth implementation. That's M.4.
- It's not the submission package (README, deploy). That's Move 6 in M.1 — do it in the last 30 minutes.

---

## Common Mistakes (Build Stage)

1. **Forgetting `encodeURIComponent` in the fetch URL** — spaces break the request.
2. **Using `data.docs` without the `as Book[]` cast** — TypeScript complains about the loose API type.
3. **Not handling missing `subject`/`author_name`** — use optional chaining (`?.`) and `??` defaults.
4. **Hardcoding stats instead of computing them** — the rubric checks that stats are derived via `reduce`, not literals.
5. **Fetching on every keystroke** — use a Search button (1 req/sec limit).
6. **Not handling the refresh case on Book Detail** — must fetch by id, not reuse passed data.
7. **Skipping the error boundary** — one bad record white-screens the whole app in the evaluator's browser.
8. **Leaving `npm run build` broken** — an app that fails its own build in front of an evaluator is a rough start.

---

## In Your Own Words

1. In one sentence: how does `fetchBooks` decide between returning API data and the mock fallback?

   <details>
   <summary>Sample Answer</summary>

   It tries the fetch inside a `try`; if `res.ok` is false (throws) or the request throws (network error), the `catch` returns `mockBooks`. A search with no results is not an error — the API returns an empty list normally.
   </details>

2. Why does the Book Detail page need to fetch by id instead of reusing the book passed through the click?

   <details>
   <summary>Sample Answer</summary>

   Because a refresh or a directly-pasted URL loses the passed data. Fetching by id from the API survives both cases. NotFound is only the last resort, for a truly invalid id.
   </details>

3. Why is the Dashboard query fixed ("fiction") instead of using the user's last search?

   <details>
   <summary>Sample Answer</summary>

   To keep stats stable and the build simple. The Books page owns live search; the Dashboard owns one fixed query so its numbers never change. Less to build, fewer things to break.
   </details>

4. What does `useMemo` do in the Dashboard, and why is it worth it?

   <details>
   <summary>Sample Answer</summary>

   It memoizes the computed stats so they only recompute when `books` changes, not on every render. Without it, the reduce + sort + slice re-runs on every render (e.g. on any state change), wasting work.
   </details>

5. Name one thing you'd cut first if you were running out of time, and what you'd document in the README instead.

   <details>
   <summary>Sample Answer</summary>

   Decade filtering on the Books page (keep the dashboard's decade stats, which show the same skill) — or cover images (swap in a placeholder `<div>`). Document it in the README's "what I'd add with more time" section; a documented gap reads as senior, half-built everything reads as nothing.
   </details>

---

## What's Next

M.6 — Walkthrough Notes (Read After Attempting). You've built it. Now compare. M.6 holds the architecture decisions recap, key snippets, common mistakes (including the real story's own), and pointers to the exact lectures to revisit for every gap you find. Build first. Then open M.6. Then be honest with the rubric. That's the whole rehearsal.