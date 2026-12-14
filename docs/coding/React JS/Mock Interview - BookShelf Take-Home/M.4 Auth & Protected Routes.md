# M.4 — Auth & Protected Routes

The decisions from M.3 are now code. We write the `AuthContext` (state starting from storage, login/logout updating both), wire it into `main.tsx`, build `ProtectedRoute` with `Navigate`, and wire the `Navbar` and login redirect. The contract from M.3 is what makes this straightforward. The auth layer is the spine of the app — once it's solid, the rest is data and pages.

---

## Where We Left Off

In M.3 we settled the shapes: the `Book` interface, the auth model (`currentUser: string | null`, `login`, `logout`), the fetch decisions, the local storage flow, the tools, and the build order. Now we implement the auth piece — the spine that every other page depends on for the protected dashboard.

---

## Broader Goal

By the end of this file you'll have, working end to end:

- `AuthContext` / `AuthProvider` / `useAuth` — state starting from `localStorage`, login and logout updating both state and storage.
- The provider wrapped around the app in `main.tsx`.
- `ProtectedRoute` — redirects to `/login` when there's no user, otherwise renders its children.
- The login page redirecting to `/dashboard` after success (via `useNavigate`).
- The `Navbar` switching between Login and Dashboard+Logout.
- A clear mental model of `Navigate` (component) vs `useNavigate` (hook) vs `Link`.

---

## Step 1 — The `AuthContext` (Full Code)

Write this in `src/AuthContext.tsx`. It's the spine — read it line by line.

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
    localStorage.removeItem("user");   // not clear() — only remove your own key
    setCurrentUser(null);
  }

  return (
    <AuthContext value={{ currentUser, login, logout }}>
      {children}
    </AuthContext>
  );
}
```

**Line by line:**

- `type AuthContextValues` — the shape: `currentUser` (string or null), `login` (takes an email, returns nothing → `void`), `logout` (returns nothing → `void`).
- `createContext<AuthContextValues | undefined>(undefined)` — the container, default `undefined` (no provider yet). The `| undefined` is TypeScript's way of saying "either the real object or undefined."
- `useAuth` — the custom hook: `useContext` + guard. The guard throws if used outside the provider, turning a useless `Cannot read properties of undefined` into a clear message. After the guard, TypeScript knows `ctx` is the real object.
- `useState<string | null>(() => localStorage.getItem("user"))` — lazy initializer (runs once, on first render). Reads the saved email or `null`. No JSON needed because the user is a plain string.
- `login` — updates **both** state and storage, so the screen re-renders AND a refresh keeps you logged in.
- `logout` — `removeItem("user")` (not `clear()`, which wipes everything stored for the site) + `setCurrentUser(null)`.
- The return wraps `children` in `<AuthContext value={...}>` — React 19 syntax, no `.Provider` needed.

**Two fixes to apply** (if you wrote it the first time like the transcript):

1. `logout` used `localStorage.clear()` — change to `removeItem("user")`.
2. The error message said "ThemeProvider" — change to "AuthProvider".

**Checkpoint:** file compiles, no red underlines. The provider doesn't render anything visible yet — that's Step 2. ✅

---

## Step 2 — Wire the Provider in `main.tsx`

The provider must wrap the whole app so every page and the navbar can reach it. Either order works as long as the pages are inside it.

```tsx
// src/main.tsx
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";
import { AuthProvider } from "./AuthContext";

createRoot(document.getElementById("root")!).render(
  <AuthProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </AuthProvider>
);
```

**Checkpoint:** save → app still runs, no console errors. The auth context is now available everywhere, but nothing reads it yet. ✅

---

## Step 3 — `ProtectedRoute` (The Gate)

A small component that wraps the dashboard. It reads `currentUser` from `useAuth`. If there's a user, show the children (the dashboard). If not, redirect to login.

```tsx
// src/ProtectedRoute.tsx
import { Navigate } from "react-router";
import { useAuth } from "./AuthContext";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { currentUser } = useAuth();
  if (!currentUser) return <Navigate to="/login" />;
  return <>{children}</>;
}
```

**Line by line:**

- `Navigate` (capital N) — the **component** that redirects during render. You return it; React handles the redirect.
- `if (!currentUser) return <Navigate to="/login" />;` — no user → redirect.
- `return <>{children}</>;` — user exists → render the wrapped page (a fragment so children stay grouped).

Now wire it into your routes. Where you previously had:

```tsx
<Route path="/dashboard" element={<Dashboard />} />
```

change to:

```tsx
<Route path="/dashboard" element={
  <ProtectedRoute>
    <Dashboard />
  </ProtectedRoute>
} />
```

**Checkpoint:** log out (or clear `localStorage`), then type `/dashboard` in the address bar. You should land on `/login`. Then log in and confirm you reach the dashboard. ✅

---

## Step 4 — The Redirect Distinction (`Navigate` vs `useNavigate` vs `Link`)

Three tools, three jobs. This is the part that trips everyone.

- **`Link`** — a clickable anchor. Use it for navigation the user triggers by clicking (`<Link to="/books">Books</Link>`).
- **`useNavigate`** — a hook that gives you a **function**. Use it inside an event handler, after something happens (button press, finished request): `const navigate = useNavigate(); navigate("/dashboard");`.
- **`Navigate`** (capital N) — a **component**. Use it when you're deciding what to render: `if (!user) return <Navigate to="/login" />;`.

Rule of thumb: **inside a function that runs after an event → `useNavigate`. When deciding what to render → `Navigate`.** (There's also a `redirect()` function, but it's for loaders/actions — a data-router feature you won't need here.)

**The login redirect (after success):**

```tsx
// src/LoginPage.tsx
import { useNavigate } from "react-router";
import { useAuth } from "./AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();                 // stop the page from reloading
    const email = (e.currentTarget.elements.namedItem("email") as HTMLInputElement).value;
    login(email);
    navigate("/dashboard");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="email" type="email" required />
      <input name="password" type="password" required />
      <button type="submit">Login</button>
    </form>
  );
}
```

**Checkpoint:** log in with any email → you land on `/dashboard`. Refresh → you stay logged in (storage + state). ✅

---

## Step 5 — The `Navbar` (Conditional Rendering)

The navbar switches between Login (logged out) and Dashboard + Logout (logged in). Read `currentUser` from `useAuth`.

```tsx
// src/Navbar.tsx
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
            <button className="cursor-pointer hover:underline" onClick={logout}>
              logout
            </button>
          </>
        ) : (
          <Link to="/login">login</Link>
        )}
      </div>
    </nav>
  );
}
```

**Three things to notice:**

1. **`Books` link always shows** — books are open to everyone.
2. **`Dashboard` + `logout` only when logged in** — grouped in a **fragment** (`<>...</>`). A ternary branch must return a single element; two siblings side by side error. The fragment groups them without adding anything to the page.
3. **`logout` is a button, not a link** — it calls the `logout` function (which clears state + storage). It doesn't need an explicit redirect: if you're on the dashboard, `ProtectedRoute` bounces you to `/login` on its own; on other pages you just stay put.

**Checkpoint:** log in → navbar shows Books, Dashboard, logout. Log out → navbar shows Books, login. ✅

---

## Step 6 — Login Page Redirect (Already-Logged-In Users)

If someone is already logged in and types `/login`, they shouldn't see the form — they should bounce to the dashboard. Use `Navigate` (deciding what to render):

```tsx
// src/LoginPage.tsx (updated)
import { useNavigate, Navigate } from "react-router";
import { useAuth } from "./AuthContext";

export default function LoginPage() {
  const { currentUser, login } = useAuth();
  const navigate = useNavigate();

  if (currentUser) return <Navigate to="/dashboard" />;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = (e.currentTarget.elements.namedItem("email") as HTMLInputElement).value;
    login(email);
    navigate("/dashboard");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="email" type="email" required />
      <input name="password" type="password" required />
      <button type="submit">Login</button>
    </form>
  );
}
```

**Checkpoint:** log in, then type `/login` in the address bar → you land on `/dashboard` without seeing the form. ✅

---

## What This File Is NOT

- It's not the data layer. `types.ts`, `fetchBooks.ts`, and the pages are M.5.
- It's not the planning. Requirements, flow, wireframes, tools are M.2/M.3.
- It's not the brief. That's M.1.

---

## Common Mistakes (Auth Stage)

1. **`localStorage.clear()` in logout** — wipes everything stored for the site. Use `removeItem("user")`.
2. **Calling `useNavigate("/dashboard")` with the path inside** — `useNavigate` takes no arguments; it returns a function you call with the path.
3. **Using `Navigate` inside an event handler** — `Navigate` is for render-time decisions; for post-event redirects use `useNavigate`.
4. **Forgetting `e.preventDefault()`** — the form reloads the page and wipes state.
5. **Using `.Provider` on React 19** — the context object itself is the provider. (If you're on React 18, you'd need `AuthContext.Provider`.)
6. **Two siblings in one ternary branch without a fragment** — React allows only one element per branch; wrap them in `<>...</>`.
7. **Forgetting the guard in `useAuth`** — without it, a missing provider crashes with `Cannot read properties of undefined`.

---

## In Your Own Words

1. In one sentence: what does `ProtectedRoute` do, and which React Router component makes the redirect happen?

   <details>
   <summary>Sample Answer</summary>

   It wraps a page and checks `currentUser` from `useAuth`; if there's no user it returns the `Navigate` component (capital N) with `to="/login"`, otherwise it renders its children. `Navigate` is the component that redirects during render.
   </details>

2. You need to redirect the user after a button click. Do you use `Navigate` or `useNavigate`? Why?

   <details>
   <summary>Sample Answer</summary>

   `useNavigate` — it gives you a function to call inside the event handler. `Navigate` is for deciding what to render, not for reacting to events.
   </details>

3. Why does the `Navbar` use a fragment (`<>...</>`) in the logged-in branch?

   <details>
   <summary>Sample Answer</summary>

   A ternary branch must return a single element. The logged-in branch needs two (Dashboard link + Logout button), so they're grouped in a fragment, which adds nothing to the page.
   </details>

4. Why is the auth user a plain string (email) instead of an object?

   <details>
   <summary>Sample Answer</summary>

   The app only needs the email, so a string is enough — no JSON conversion for storage, and a simpler type. An object only pays off if you later add more fields (name, role, etc.).
   </details>

5. What two things must `logout` do, and in what order doesn't matter?

   <details>
   <summary>Sample Answer</summary>

   Clear storage (`removeItem("user")`) and clear state (`setCurrentUser(null)`). Order doesn't matter much, but both must happen so a refresh doesn't log you back in.
   </details>

---

## What's Next

M.5 — Data Layer, Books, Detail & Dashboard. The auth spine is solid: login persists, the dashboard is protected, the navbar switches. Now the app needs its data: the `Book` type, a `fetchBooks` with a mock fallback, the Books page with search, the Book Detail page, and the Dashboard with computed stats. That's the last build step before submission polish. The contract from M.3 is what makes this straightforward — types first, then fetch, then pages. Code time.