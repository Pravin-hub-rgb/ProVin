# M.2 — Planning: Requirements, Flow & Wireframes

Before you write a single line of code, you need to know exactly what you're building, who clicks what, and what each page shows. Planning first is the difference between a focused 4 hours and a chaotic one. This file walks that planning for BookShelf — requirements, user flow, wireframes — one idea at a time.

---

## Where We Left Off

In M.1 you read the brief, absorbed the six moves, and internalized the rubric. The brief's five requirements are settled in your head:

1. Fetch book data from the Open Library search API.
2. Book listing with search and filtering.
3. Book details page (dynamic route).
4. Dashboard with statistics.
5. Mock login + protected dashboard.

Now the question is: **what does each of those actually look like on screen, and how does a visitor move between them?** That's what this file answers. No code yet — just thinking.

---

## Broader Goal

By the end of this file you'll have, in plain words:

- The app restated in one or two sentences (your own words).
- The three user paths (browsing, dashboard, logout) as a story.
- A wireframe for every page — Login, Dashboard, Books, Book Detail, plus the shared shell — decided one page at a time.
- A settled decision that the Dashboard uses a **fixed query** and is separate from the Books search.

---

## Step 1 — Restate the App in Your Own Words

The first planning move is simple: say what the app is, in a sentence or two, without code. If you can't say it simply, you haven't understood it yet.

Here's the shape we arrived at. Read it, then say it back in your own words:

> A site where anyone can browse, search and open book details, but the stats are behind a fake login.

Two pieces of that need spelling out, because they decide everything downstream:

- **Books, search and details are open to everyone.** No login needed for `/books` or `/books/:id`.
- **Only the dashboard is locked.** `/dashboard` redirects to `/login` when you're logged out.

The brief's five requirements collapse into that one sentence. Everything else is implementation.

**Check your understanding:** say the whole thing once more, including the locking part. If it feels clear, we move to the paths a visitor takes.

---

## Step 2 — The User Flow (Three Paths)

A user flow is just the paths a visitor can take, told as a story, no code. Three paths cover BookShelf.

### Path 1 — The browsing visitor

They land on Home, click Books in the navbar, see a list of books, type in the search box and the list narrows, they click one card, and the Detail page opens showing that book. A back link returns them to the list.

One refinement that matters: the search is done **by the API**, not by filtering a list you already have. When the Books page first opens it shows a default set (a starter query like "lord of the rings" or "fiction"). When the user types something new, the app calls the API again with the new text and the new results replace the old ones. You can't load lakhs of books — which is why the API call has a `limit` of 12. So the page opens with a default set, and typing fetches fresh results.

### Path 2 — Someone who wants the dashboard

They type the dashboard address while logged out. They get redirected to the login page. They type dummy credentials, the app remembers "someone is logged in," and they land on the dashboard. From there a navbar link takes them to Books. If they were already logged in, they skip the redirect entirely and go straight to the stats.

One small detail: the app should remember where they were trying to go, so after login it sends them to the dashboard automatically. For this test that's optional — there's only one protected page, so sending them to the dashboard is enough.

### Path 3 — Logging out

Clears the login and sends them back to Login or Home.

**Check your understanding:** walk me through path 2 in plain words, from typing the dashboard address to finally seeing the stats, including what happens if they're not logged in. If that feels solid, we sketch the pages.

---

## Step 3 — Wireframes, One Page at a Time

Wireframes are just rough boxes describing what sits where on each page — no colors, no styling. We'll go one page at a time, in the order a visitor meets them.

### The shared shell (every page)

A navbar across the top with the app name on the left, then links, and a Login/Logout button on the right. Below it, the page content. The navbar never disappears because it lives in a `Layout` with an `<Outlet />`.

### Login page

The shared navbar stays on top. In the middle, a simple box (like a card): a heading that says Login, a username field, a password field, and one Login button.

Now, what should the navbar show on the Login page itself? Think it through:

- A logged-in user who types the login address gets redirected to the dashboard — they never even see this page.
- A logged-out visitor is already here, so a Login link makes no sense, and a Logout link makes no sense either.
- The Dashboard link isn't needed, since logged-in users never see this page.

So the Login page navbar is just the app name and a Books link. That's the clean, settled choice. (Hiding the Login link on the login page is a nice touch; leaving it is fine too — it just points where you already are.)

### Dashboard page

The navbar shows Books + Logout (and Dashboard, since logged-in users need a way back). Below it: total books count in a card at the top, then books per decade, then the top five subjects. Small numbers are expected — the fetch returns 12 books, so don't be surprised.

### Books page

A search box at the top, and below it a grid of book cards (3–4 per row). Each card shows the title, author, first publish year, and a cover image. The whole card is clickable and opens the details page. On first visit, a default set of books is shown; typing + Search fetches fresh results.

What goes on a card so a visitor can decide which book to click? Title is the must-have. Add author, first publish year, and cover image — the API gives all of those, so it costs almost nothing extra. If time is tight, the cover is the first thing to cut (swap in a plain grey box).

### Book Detail page

The navbar stays the same as on the Books page. Main content: a bigger cover on the left, and on the right the title, author, first publish year, and subjects. Plus a back link to the list.

### Home and NotFound

Home can be just a welcome heading with a link to Books — or skip it entirely and redirect `/` to `/books`. NotFound is a simple "Page not found" message with the navbar still visible and a link back to Books.

**Check your understanding:** describe the Book Detail page in your own words — what's on it, and how does the user get back to the list? If that feels settled, we move to the data and state decisions.

---

## Step 4 — Data and State Decisions

Three questions, one at a time.

### Where does the data come from?

The Open Library search API. The URL format is simple: take the search URL and add `.json`. The response is one object containing a list called `docs`, and each item in that list is one book with fields like `title`, `author_name` (a list — a book can have several authors), `first_publish_year`, `cover_i` (a cover id), `key` (the id), and `subject` (a list of words). Subjects come as a list per book, which is what you count for the dashboard's top five. That list can be long or missing for some books, so your counting should handle that.

### Where does the data live in the app?

- **Books page:** its own list of books (fetched on search) + the search text.
- **Book Detail page:** the single book (fetched by id from the API, so a refresh or a pasted URL still works).
- **Dashboard:** the full `Book[]` array, fetched once with a fixed query (e.g. "fiction"), then reduced into stats.

The dashboard does not display books themselves — only numbers calculated from them — but it still receives the full `Book` array to calculate from, so it reuses the `Book` type behind the scenes.

### How is login remembered?

`localStorage`, with the key `"user"`. The flow has two moments:

- **On load:** read storage into state (or `null` if nothing's there). State is what the screen reacts to; storage is just the backup for refreshes.
- **On login:** update both state and storage.
- **On logout:** clear both.

Why keep state at all instead of reading storage every time a component needs the user? Two reasons: state changes trigger re-renders (so the navbar flips from Login to Logout instantly — local storage alone doesn't do that), and it's simpler.

**Check your understanding:** say the order of those three moments (on load, on login, on logout) in your own words. If that feels solid, we pick the tools.

---

## Step 5 — Tools

One decision at a time, you tell me your pick first.

- **Build/run:** Vite (`bunx create-vite` or `npm create vite@latest`), React with TypeScript.
- **Routing:** React Router (nested routes with `Outlet`, dynamic route with the id from the address, redirecting with `Navigate`).
- **Styling:** Tailwind.
- **Forms:** plain HTML `required` + `type="email"` — a fake login with two fields doesn't need React Hook Form or Zod. Adding extra libraries under time pressure is how these tests go wrong.
- **State:** Context API for the login user only. The books don't need to be shared — each page fetches its own.
- **Fetching:** built-in `fetch`. Axios and TanStack Query both give more convenience, but a library you can't recall under a clock is a risk, and the brief's own sample uses `fetch`. You'd write a bit more by hand (a `try/catch` plus a few state values), but that's learnable on the go.

One more decision — rate limiting. Open Library's default limit for non-identified requests is **1 request per second**. So fetching on every keystroke could get you throttled. Two fixes: a **Search button** (one click, one request — simplest, safest for a timed test) or a **debounce** (wait ~0.5s after the last keystroke, then fetch). The button is the pick for the first version; upgrade to debounce only if time allows.

**Check your understanding:** in your own words, why the Search button over debounce for the first version? If that feels settled, we lock the build order.

---

## Step 6 — Build Order (The Plan Before Coding)

From the timebox in M.1, the order is:

1. **Scaffold** — create-vite React-TS project, Tailwind setup, route skeleton with `Layout` + `Navbar` + `Outlet`, all six routes as placeholders. Verify `npm run dev` shows six routes.
2. **Data layer** — `types.ts` (`Book` interface), `src/data/books.ts` (mock ~10 books), `src/api/fetchBooks.ts` (one shared function with mock fallback).
3. **Books page** — search input + Search button, fetch on click, grid of cards (cover, title, author, year), whole card links to `/books/:id`.
4. **Book Detail page** — read `:id` from URL, fetch that book, render details, back link, NotFound fallback.
5. **Auth + protected dashboard** — `AuthContext` + `LoginPage` + `ProtectedRoute` around `Dashboard`. Numbers at least visible (even if basic).
6. **Dashboard stats** — `reduce` + `useMemo` (total, per decade, top 5 subjects); decade filter if the clock allows.
7. **Submission polish** — error boundary, lint + build, deploy, README.

If you fall behind, cut from the "should have" list (decade filter, cover images → placeholder `<div>`, animation) — never from the last 30 minutes, which are your grade.

---

## What This File Is NOT

- It's not code. No file written yet — this is the thinking that makes the code easy.
- It's not a new concept. Every tool here (fetch, `reduce`, `useMemo`, Context, React Router) is something you already learned. The brief is answerable with batches 1–7.
- It's not the auth implementation. The auth context and protected route are M.4.

---

## Common Mistakes (Planning Stage)

1. **Starting with the book card.** The skeleton comes first — every page as a placeholder before any page is real.
2. **Treating the Dashboard search as the same as the Books search.** They're separate: fixed query vs live search.
3. **Forgetting the refresh case on Book Detail.** Passing data through the click is nice; fetching by id is what survives a refresh or a pasted URL.
4. **Skipping the plan.** "I'll figure it out as I go" is how the real candidate ran out of time.

---

## In Your Own Words

1. In one or two sentences, what is BookShelf, including which parts are locked behind login?

   <details>
   <summary>Sample Answer</summary>

   A site where anyone can browse, search and open book details, but the stats dashboard is behind a fake login. Only `/dashboard` is protected; `/books` and `/books/:id` are open to everyone.
   </details>

2. Walk me through path 2 — the dashboard visitor — from typing the address to seeing the stats.

   <details>
   <summary>Sample Answer</summary>

   They type the dashboard address while logged out → redirected to `/login` → type dummy credentials → app remembers "someone is logged in" → lands on `/dashboard` showing stats. If already logged in, they skip the redirect and go straight to the stats.
   </details>

3. Describe the Books page wireframe — what's on it and where?

   <details>
   <summary>Sample Answer</summary>

   Search box at the top, grid of book cards below (3–4 per row). Each card: cover image, title, author, first publish year. Whole card clickable → details page. First visit shows a default set; typing + Search fetches fresh results.
   </details>

4. Why is the Dashboard's query fixed instead of using whatever the user last searched?

   <details>
   <summary>Sample Answer</summary>

   To keep the stats stable and the build simple. The Books page owns live search; the Dashboard owns one fixed query (e.g. "fiction") so its numbers never change and there's less to break. Keeping them separate means less to build and fewer things that can break.
   </details>

5. Why the Search button over a debounce for the first version?

   <details>
   <summary>Sample Answer</summary>

   Open Library's default limit is 1 request/sec for non-identified clients, so per-keystroke fetching risks throttling. A Search button = one click, one request — simplest to get right under a clock. Debounce is the upgrade if time allows.
   </details>

---

## What's Next

M.3 — Data Model & Decisions. Before any code, we settle the shapes: the `Book` interface (derived from the UI, field by field), the auth model, the fetch strategy, and the tool choices. That's the contract every later file builds against. Planning done, data decided — now the code has a target.