# M.6 — Walkthrough Notes (Read After Attempting)

You've built it. Now compare. This file is written to be opened **after** your attempt — architecture decisions recap, key snippets, the common mistakes (including the real story's own), and pointers to the exact lectures to revisit for every gap you find. Build first. Then open this. Then be honest with the rubric from M.1.

---

## Where We Left Off

In M.5 you built the data layer and the three data-driven pages: `types.ts`, `fetchBooks` with a mock fallback, the Books page with search, the Book Detail page (fetch by id, refresh-proof), and the Dashboard with computed stats. The app is complete (or as complete as 4 hours allowed). Now the question is: **did you make the same decisions the walkthrough recommends, and where are the gaps?** This file is the comparison.

---

## Broader Goal

By the end of this file you'll have:

- A recap of every architecture decision, with the "why" next to each.
- The key snippets in one place (AuthContext, fetchBooks, ProtectedRoute, Navbar, Dashboard stats).
- The common mistakes — including the real story's own.
- Pointers to the exact lectures to revisit for every gap.
- A "what I'd do differently" checklist for your next attempt.

---

## 1. Architecture Decisions Recap

Go through these one by one and check each against what you actually wrote. A mismatch isn't a failure — it's a gap to note.

### Data model
- **`Book` interface in `src/types.ts`** with `key` (required string), `title` (required string), and optional `author_name`, `first_publish_year`, `cover_i`, `subject`. `ratings_count` dropped (nothing renders it). → Revisit 1.5.2 (Props/Interfaces) and 1.8 (TypeScript Generics) if the typing felt off.
- **`AuthContextValues`** = `{ currentUser: string | null; login: (email) => void; logout: () => void }`. User is a plain string, not an object. → Revisit 2.6 (Context API).

### Data flow
- **One shared `fetchBooks(query)`** in `src/api/fetchBooks.ts`, with a `try/catch` falling back to `mockBooks` from `src/data/books.ts`. Every page calls it. → Revisit 2.2 (API Fetching with useEffect) and 2.3 (TanStack React Query — for the upgrade path).
- **Books page** fetches on first load (default query) and on Search button click. Search is server-side (API), not client-side filter.
- **Book Detail** fetches by id (refresh-proof); NotFound only as last resort.
- **Dashboard** fetches once with a fixed query ("fiction"); stats computed via `reduce` + `useMemo`.

### State / auth
- **`AuthContext`** holds `currentUser` (string or null), starting from `localStorage.getItem("user")` via a lazy initializer. `login` updates state + storage; `logout` uses `removeItem("user")` (not `clear()`) + state. → Revisit 2.6 (Context API) and 2.5.0 (Lifting State Up).
- **`ProtectedRoute`** returns `<Navigate to="/login" />` when no user, else children. → Revisit 3.3 (Protected Routes).
- **`Navbar`** conditional: Login link vs Dashboard + Logout (grouped in a fragment). → Revisit 1.6 (Children + Composition) and 1.11 (Conditional Rendering).

### Tooling
- Vite, React + TS, React Router, Tailwind, plain HTML validation, Context, built-in `fetch` + Search button. → Revisit 0.8 (Project Setup), 0.8.5 (The Four Scripts), 4.1.1 (Tailwind), 3.1 (React Router Basics).

---

## 2. Key Snippets (In One Place)

### AuthContext

```tsx
import { createContext, useContext, useState, type ReactNode } from "react";

type AuthContextValues = {
  currentUser: string | null;
  login: (email: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValues | undefined>(undefined);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<string | null>(() => {
    return localStorage.getItem("user");
  });

  function login(email: string) {
    setCurrentUser(email);
    localStorage.setItem("user", email);
  }

  function logout() {
    localStorage.removeItem("user");
    setCurrentUser(null);
  }

  return (
    <AuthContext value={{ currentUser, login, logout }}>
      {children}
    </AuthContext>
  );
}
```

### fetchBooks (with mock fallback)

```ts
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

### ProtectedRoute

```tsx
import { Navigate } from "react-router";
import { useAuth } from "./AuthContext";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { currentUser } = useAuth();
  if (!currentUser) return <Navigate to="/login" />;
  return <>{children}</>;
}
```

### Navbar

```tsx
import { Link } from "react-router";
import { useAuth } from "./AuthContext";

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  return (
    <nav className="border-b-2 p-2 flex justify-between">
      <Link to="/books" className="font-bold">BookShelf</Link>
      <div className="flex gap-4">
        <Link to="/books">Books</Link>
        {currentUser ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <button className="cursor-pointer hover:underline" onClick={logout}>logout</button>
          </>
        ) : (
          <Link to="/login">login</Link>
        )}
      </div>
    </nav>
  );
}
```

### Dashboard stats (reduce + useMemo)

```tsx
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
```

---

## 3. Common Mistakes (Including the Real Story's Own)

1. **No plan before coding.** The real candidate built feature after feature and ran out of time. Move 1 (skeleton first) and Move 3 (timebox by the hour) exist to prevent this.
2. **API failure with no fallback.** The real assignment's API was dead. Mock the data immediately and document it — the fallback is engineering judgment, not a hack, but only if you say so.
3. **`localStorage.clear()` in logout** — wipes everything stored for the site. Use `removeItem("user")`.
4. **Using `Navigate` inside an event handler** — `Navigate` is for render-time decisions; post-event redirects use `useNavigate`.
5. **Forgetting `e.preventDefault()`** — the form reloads the page and wipes state.
6. **Two siblings in one ternary branch without a fragment** — React allows only one element per branch.
7. **Hardcoding stats instead of computing them** — the rubric checks that stats are derived via `reduce`, not literals.
8. **Fetching on every keystroke** — Open Library's default limit is 1 req/sec; use a Search button.
9. **Not handling the refresh case on Book Detail** — must fetch by id, not reuse passed data.
10. **Skipping the error boundary** — one bad book record white-screens the whole app in the evaluator's browser.
11. **Leaving `npm run build` broken** — an app that fails its own build in front of an evaluator is a rough start.
12. **Gold-plating** — adding Redux/Zustand/TanStack Query when the brief asks for one user value. Real take-homes reward matching the brief.
13. **No README / no deploy** — the submission package (Move 6) is your grade, not slack time.

---

## 4. Pointers to Revisit (For Every Gap)

For each gap you found in the rubric, here's where to go:

| Gap | Revisit |
|---|---|
| TypeScript interfaces / types | 1.5.1 (Interface), 1.8 (Generics) |
| Props / conditional rendering | 1.5.2 (Props), 1.11 (Conditional Rendering + Filter) |
| Lists and keys | 1.9 (Array State + List Rendering), 1.10 (Lists, Keys) |
| useEffect + fetch | 2.1 (useEffect Basics), 2.2 (API Fetching with useEffect) |
| TanStack React Query (upgrade path) | 2.3 (TanStack React Query) |
| useRef | 2.4 (useRef) |
| Context API | 2.6 (Context API) |
| Lifting state up | 2.5.0 (Lifting State Up) |
| React Router (nested, dynamic, protected) | 3.1, 3.2, 3.3 |
| Tailwind | 4.1.1 (Tailwind CSS and Responsive Design) |
| Performance (useMemo, useCallback, lazy) | 5.1, 5.2, 5.3, 5.6 |
| Custom hooks / generics | 6.1, 6.2 |
| Error boundaries / security / testing / deploy | 7.1, 7.2, 7.3, 7.5 |
| Project understanding / architecture | 8.0–8.9 (Batch 8) |
| The real assignment story + strategy | M.1 (this series) |

---

## 5. What I'd Do Differently (Checklist for Next Time)

- [ ] Read the brief twice before touching the keyboard.
- [ ] Build the route skeleton (all six routes as placeholders) in the first 20 minutes.
- [ ] Rank requirements (must / should / cut) before building.
- [ ] Set a real timer and timebox by the hour.
- [ ] Pre-settle four Tailwind patterns and reuse them.
- [ ] Drill the mock fallback (10 books, same shape) before the clock starts.
- [ ] Write `types.ts` first, then `fetchBooks`, then pages.
- [ ] Use a Search button, not per-keystroke fetch.
- [ ] Fetch Book Detail by id (refresh-proof).
- [ ] Keep auth as Context + `localStorage` (no Redux/Zustand).
- [ ] Wrap routes in an error boundary.
- [ ] Reserve the last 30 minutes for lint + build + deploy + README.
- [ ] Write the README's "what works / what's mocked / what I'd add" section.
- [ ] Be honest with the 8-box rubric.
- [ ] Open M.6 only after the attempt, to compare — not to copy.

---

## In Your Own Words

1. Name three things you'd revisit in the course if your `Book` typing felt off, and why.

   <details>
   <summary>Sample Answer</summary>

   1.5.1 (Interface) for the `interface` syntax and optional `?` fields; 1.8 (TypeScript Generics) if the `Book[]` / `Promise<Book[]>` typing felt unclear; 2.6 (Context API) if the `AuthContextValues` shape was confusing. The pointers in §4 map every gap to its lecture.
   </details>

2. You finished at 3:45 with the decade filter half-built. What's the right move?

   <details>
   <summary>Sample Answer</summary>

   Cut it, remove the half-built code so it doesn't break the build, and document it in the README's "what I'd add with more time." A documented gap reads as senior; a half-built filter that breaks `npm run build` reads as junior.
   </details>

3. The evaluator opens your deployed URL and the app white-screens. What's the most likely cause, and what should have prevented it?

   <details>
   <summary>Sample Answer</summary>

   Most likely a runtime error in a component (e.g. reading a missing field without optional chaining) or a failed build. An error boundary (7.1) around the routes would have caught it and shown a fallback instead of a white screen. Lint + build passing before submission would have caught the rest.
   </details>

4. Why is the README's "what I'd add with more time" section a strength, not an apology?

   <details>
   <summary>Sample Answer</summary>

   It shows you know what's missing and have a sense of priority — which reads as senior judgment. It also turns cut features into documented, intentional gaps rather than silent failures. Pair it with the mock-fallback line and the evaluator sees engineering judgment, not just code.
   </details>

5. In one sentence: what's the single biggest lesson of the real assignment story?

   <details>
   <summary>Sample Answer</summary>

   The API failing wasn't what cost them — running out of a plan was. Mocking the data was the right call; what was missing was the strategy: what to build first, what to cut, and how to submit showing judgment.
   </details>

---

## What's Next

That's the whole rehearsal — M.1 (brief + strategy), M.2 (planning), M.3 (data model), M.4 (auth), M.5 (build), M.6 (compare). Run the rubric from M.1 honestly, note every gap, and revisit the lectures in §4. Then do it again with a fresh 4-hour timer. The second attempt is where the strategy becomes yours. Build first. Then compare. That's the whole loop.