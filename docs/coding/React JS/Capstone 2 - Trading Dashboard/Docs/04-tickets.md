# Trading Dashboard: Tickets v2 (Vertical Slices)

*The build plan, cut so that every ticket goes through data, logic and screen, and ends with something you can see and click. Same method as the Team Task Dashboard plan, adapted for live data and paper trading.*

|  |  |
| --- | --- |
| **Version** | 2.0 |
| **Approach** | Vertical slicing, with just-in-time slices and installs |
| **Tickets** | 20 (TR-1 to TR-20) |
| **Deploys** | First deploy at TR-2 (live prices on a Vercel URL); redeploy at each showable state |
| **Showable** | 1 after TR-5, 2 (MVP) after TR-9, 3 after TR-16, final after TR-20 |
| **Depends on** | `01-SRS.md`, `02-data-model.md`, `03-wireframe-userflow-design.md` |

---

## 1. Why vertical, in one minute

Same idea as your last project. Build one small feature through all layers at once, so each ticket ends with a screen you can test with your eyes.

| Part | Example for "buy a coin" |
| --- | --- |
| **Data** | `Trade` type, `trades` in the store |
| **Logic** | read the live price, check cash, apply the 0.1% fee, update cash |
| **Screen** | the Buy side of the trade panel, and the new position in the portfolio |

Slices and types are created **in the ticket whose screen first needs them**, never earlier.

---

## 2. The ordering rules

Same rules as the Team Task plan.

1. **Walk the chain backwards.** Start from a feature, ask what it needs, until you hit the bottom. The bottom is built first.
2. **Every ticket ends with something visible.** If you cannot see or click the result, the ticket is cut wrongly.
3. **Read before write.** Show seeded data first, then build the forms that create it. Here: a demo trader’s portfolio exists **before** the Buy form does.
4. **Happy path before edge cases.** Buy and sell work first, then connection drops and rule-breaking cases.
5. **Just-in-time everything.** Install a library, create a slice or write a type only when the current ticket needs it.
6. **Core loop early.** Sign up, buy, see live P&L, sell. That is the MVP.
7. **Extras late.** Indicators, watchlist, alerts, settings never block the core.
8. **Extract when used twice.** Build a shared component (empty state, toast, confirm dialog) the moment a second screen needs it.
9. **Name tickets by the visible outcome.**
10. **The early tickets are a dependency chain, not a phase.** Seeds, login, guard and shell come first, and each still ends with a screen.
11. **The trades list is the history.** There is no separate activity-log ticket. Every buy and sell is saved as a trade, and the History page just reads them.
12. **Tests live in the ticket.** Every ticket writes the tests for its own logic. There is no end-of-project testing phase.
13. **Deploy early.** This project deploys at **TR-2**, earlier than last time, on purpose. It settles your biggest worry right away: does the live feed work from a Vercel URL?

---

## 3. The dependency chain

Walking backwards from the big features:

| Feature | Needs | Which needs |
| --- | --- | --- |
| Leaderboard | every trader’s trades and live prices | seeded traders, portfolio math |
| Alerts | live prices, a logged-in trader | price stream, store |
| Candlestick chart | selected coin, kline history and stream | trade panel’s coin selector, price stream |
| Sell | positions to sell from | buy, trades |
| Buy | live price, cash, a logged-in trader | price stream, auth |
| Portfolio | trades and live prices | seeded trades, money math |
| Auth | traders to check against | traders slice, store |
| Live prices | a project that runs, a socket | setup |

Flip it and the build order falls out: **setup, live prices, traders, login, shell, portfolio (read), sign up, buy, sell, then the rest.**

---

## 4. Milestones (showable states)

| Showable | After | What you can show |
| --- | --- | --- |
| **1: Walking skeleton** | TR-5 | Click “Login as Trader A”, land in a real layout with a live price ticker, refresh without losing the session. Live on Vercel. |
| **2: MVP (core loop)** | TR-9 | Sign up, buy a coin, see it in the portfolio with live P&L, sell part or all. Fees and rules enforced. Redeploy. |
| **3: Full trading view** | TR-16 | Live candlestick chart with indicators, reconnect handling, history, watchlist, alerts, leaderboard. Redeploy. |
| **Final** | TR-20 | Settings, theme, reset, final audit, tests, live link, README. Final deploy. |

At each showable state, show someone (a friend plays Priya) and collect **feedback** before building on.

---

## 5. Just-in-time installs

| Install | In ticket |
| --- | --- |
| Vite, React, TypeScript, Tailwind, Oxlint, Prettier | TR-1 |
| Zustand, Vitest, React Testing Library | TR-2 |
| React Router, React Hook Form, Zod | TR-4 |
| lightweight-charts | TR-10 |

No animation library. The price flash is plain CSS.

---

## 6. The tickets

Each ticket lists: **Depends on**, **Builds** (data, logic, screen), **You will see** (the visual test) and **Done when**.

### TR-1: See a running app with Tailwind

**Depends on:** nothing.

**Builds:** Vite with React and TypeScript (strict mode, no `any`), Tailwind with dark mode driven by a class on `<html>`, the colour tokens from document 03 section 6.1 as CSS variables, Oxlint and Prettier, `.env.example` (`VITE_BINANCE_WS_URL`, `VITE_BINANCE_REST_URL`) with `.env` in `.gitignore`, and a Git repository with a first commit. Feature folders are created just-in-time as tickets need them, never upfront and never empty.

**You will see:** a placeholder page on the dark background, using your token colours.

**Done when:**

- [ ] The dev server runs.
- [ ] `npm run build` creates `dist` without errors.
- [ ] Toggling the `dark` class on `<html>` in DevTools flips the page between the dark and light tokens.

---

### TR-2: See live prices ticking in a ticker

**Depends on:** TR-1.

**Builds:**

- *Data:* `Symbol` type and the `COINS` constant (the 8 coins), `prices` and `connection` in a Zustand store (**not persisted**).
- *Logic:* `useBinanceWebSocket` opens one combined ticker stream for all 8 coins, using the URL from the env var. A pure `parseTicker` function turns each message into price and 24h change, and the hook writes it to the store. The socket closes on unmount. Installs Zustand, Vitest and React Testing Library here. **A “—” placeholder is shown until the first tick (first use of a loading state).**
- *Screen:* `PriceTicker` with BTC, ETH, SOL and BNB: price, 24h change with a `+`/`−` sign and ▲/▼, tabular digits. One Zustand selector per ticker item.

**You will see:** four prices ticking on their own, first on localhost, then on a Vercel URL.

**Done when:**

- [ ] **Verify the combined-stream URL format** in a tiny test page first, the same way you tested the kline stream.
- [ ] Prices tick on localhost, and switching the env var to the fallback URL still works.
- [ ] A test covers `parseTicker`.
- [ ] DevTools → Network → WS shows exactly one open socket.
- [ ] **First deploy to Vercel.** Prices tick on the live URL.

**Watch out:** React StrictMode mounts effects twice in development. Make sure cleanup closes the first socket, or you will see two connections.

---

### TR-3: See seeded demo traders survive a refresh

**Depends on:** TR-2.

**Builds:**

- *Data:* `Trader` type, `traders` stored as an object keyed by id, about 25 seeded demo traders (username, password, nickname, `isDemo: true`, cash 10,000 for now).
- *Logic:* Zustand `persist` (version 1) with `partialize`, so **only** `traders` is saved and never prices or connection. Selector `selectTraderById`.
- *Screen:* a **temporary** page listing traders (nickname, cash) with a temporary “add test trader” button.

**You will see:** the seeded traders, and a test trader that survives a refresh (proof that persistence works).

**Done when:**

- [ ] Seed data loads on first run only.
- [ ] Data survives a refresh.
- [ ] DevTools → Application → Local Storage shows traders but **no prices**.
- [ ] A test covers `selectTraderById`.

**Watch out:** the store holds live data and saved data side by side. If you forget `partialize`, every tick is written to localStorage.

---

### TR-4: Log in as a demo trader and stay logged in

**Depends on:** TR-3.

**Builds:**

- *Data:* `sessionTraderId` in the store (null when logged out), persisted.
- *Logic:* `logIn(username, password)` with a case-insensitive username, `logInAsDemo(id)`, `logOut`, `selectCurrentTrader`. Installs React Router, React Hook Form and Zod here.
- *Screen:* login page (React Hook Form with a Zod rule, friendly error), **“Login as Trader A / B / C” buttons**, and a placeholder home reading “Hello, nickname” with a logout button.

**You will see:** one click logs you in as a demo trader, a wrong password shows a friendly message, a refresh keeps you in, logout works.

**Done when:**

- [ ] AUTH-3 and AUTH-4 behave as written.
- [ ] Wrong credentials never crash the page.
- [ ] A test covers login success, login failure and demo login.

**Watch out:** store only the trader’s **id** in the session, never a copy of the trader.

---

### TR-5: See the real app shell behind a guard

**Depends on:** TR-4.

**Builds:**

- *Logic:* `ProtectedRoute` redirects logged-out visitors to `/login`, and logged-in visitors skip `/login`.
- *Screen:* `Layout` using `Outlet`: header (nickname, cash, logout), navigation, the `PriceTicker`, a footer with the disclaimer line, and a **bottom tab bar on phones**. Placeholder pages for Dashboard, Portfolio, History and Settings. **Delete the temporary traders page.**

**You will see:** log in and land inside the real layout with live prices at the top. Open `/portfolio` logged out and get sent to login. At 360px, navigation becomes a bottom bar.

**Done when:**

- [ ] AUTH-5 and LEG-1 behave as written.
- [ ] Session survives a refresh on every page.
- [ ] A test covers the guard (logged out redirects, logged in renders).
- [ ] Redeploy.

**Showable 1 happens here.**

---

### TR-6: See a demo trader’s portfolio with live P&L

**Depends on:** TR-5.

**Builds:**

- *Data:* `Trade` and `Position` types, `trades` in the store. Seeds are now **generated by replaying a list of orders per demo trader through the pure money functions** (including some sells), so seeded cash always matches seeded trades. Bump the persist version to 2 so old seeds are replaced.
- *Logic:* `utils/trading.ts` with pure functions: fee, buy cost, sell proceeds, weighted average entry, realized P&L. `getPositions(trades)` derives open positions. `usePortfolio` (with `useMemo`) returns equity, total P&L, return %, win rate, best and worst trade. **Extract `PriceChange` (sign, arrow, colour) now, because the ticker and the portfolio both need it.**
- *Screen:* Portfolio page: summary row, open positions table with live values, best and worst trade cards.

**You will see:** log in as Trader A and watch value and P&L move with every tick. Log in as Trader B and see different holdings.

**Done when:**

- [ ] PORT-1, PORT-2 and PORT-3 behave as written.
- [ ] Tests reproduce the worked example in document 02, section 6: average entry 3,103.10, realized P&L +393.40, return +13.87% at ETH 3,600.
- [ ] A test proves each seeded trader’s cash equals the cash recomputed from their trades.
- [ ] A tick on one coin does not re-render the whole page.

**Watch out:** no maths inside components. Every money calculation goes through `utils/trading.ts`. If the ticket feels too big, split it: money maths, seeds and tests first, then the screen.

---

### TR-7: Sign up and land on an empty portfolio

**Depends on:** TR-6.

**Builds:**

- *Data:* `settings.welcomeDismissed` on the trader.
- *Logic:* `signUp` with case-insensitive uniqueness for username and nickname, 10,000 starting cash, automatic login. Zod rules: username 3 to 20, password 6 or more, nickname 3 to 16 (letters, numbers, underscore).
- *Screen:* the sign-up tab on the login page, the **empty portfolio message (first use, so build the reusable `EmptyState` here)**, and a dismissible welcome note.

**You will see:** create an account, land on “No trades yet”, read the welcome note, dismiss it, refresh, and it stays gone.

**Done when:**

- [ ] AUTH-1, AUTH-2, EMP-1 and EMP-4 behave as written.
- [ ] Taken usernames and nicknames show a clear message.
- [ ] A test covers sign-up rules and a new trader starting with 10,000 cash and no trades.

**Watch out:** compare names in lower case, but display them as typed. Render nicknames as plain text only.

---

### TR-8: Buy a coin and see it in your portfolio

**Depends on:** TR-7.

**Builds:**

- *Data:* `selectedSymbol` in the store (in memory).
- *Logic:* store action `buy(symbol, quantity)`. It reads the **latest price inside the action**, validates (positive quantity, at most 6 decimals, order of at least $1, enough cash, price loaded), uses the pure functions from TR-6, reduces cash and appends a trade.
- *Screen:* Dashboard `/`: coin selector and `TradePanel` (Buy side) showing live price, quantity, fee, total, available cash, inline errors and Confirm. **First toast, so build the reusable `Toast` here.**

**You will see:** sign up, buy 0.5 ETH, watch cash drop, open Portfolio and see the position with live P&L. Buy more and watch the average entry blend.

**Done when:**

- [ ] TRADE-1, 3, 4, 5, 6, 7 and 9 behave as written.
- [ ] Tests cover rejected inputs and the blended average (2 ETH at 3,000 plus 1 at 3,300 gives 3,103.10).
- [ ] Trades survive a refresh.
- [ ] Confirm is disabled while the price has not loaded.

**Watch out:** the store action is the gatekeeper, not the form. The form helps the user, but the action enforces the rules.

---

### TR-9: Sell part or all and see realized P&L

**Depends on:** TR-8.

**Builds:**

- *Logic:* store action `sell(symbol, quantity)` computes proceeds and realized P&L, raises cash, appends a SELL trade. Average entry never changes on a sell. A position at zero disappears.
- *Screen:* the Sell side of `TradePanel` with a Max button, **disabled with a hint when the coin is not owned**. A Sell button on each portfolio row selects that coin and opens the Sell side.

**You will see:** sell half of a position and watch it shrink with the same average entry. Sell the rest and watch it disappear. Cash goes up, and the best trade card fills in.

**Done when:**

- [ ] TRADE-2 behaves as written.
- [ ] Tests cover partial sell, full sell, overselling rejected, and realized P&L of +393.40 from the worked example.
- [ ] The full worked example in document 02 reproduces exactly, end to end.
- [ ] Redeploy.

**Showable 2 (MVP) happens here.** Have a friend play Priya and try it cold.

---

### TR-10: See a candlestick chart forming live

**Depends on:** TR-8.

**Builds:**

- *Data:* `Candle` type.
- *Logic:* installs lightweight-charts. `fetchKlines` loads about 100 candles over REST, with a pure `mapKline` that converts Binance’s array into a candle. `useKlineStream(symbol, interval)` opens the kline stream and feeds `series.update()`. Cleanup on every change.
- *Screen:* `TradingChart` and `ChartPanel` on the dashboard: timeframe buttons (1m, 5m, 15m, 1h, 1d), resize with a `ResizeObserver`. **Build the reusable `ErrorBoundary` here (first screen likely to crash) and wrap the chart with a friendly fallback and a retry button.**

**You will see:** the last candle’s close, high and low move live, a new candle starts when the minute ends, and switching coin or timeframe redraws the chart.

**Done when:**

- [ ] CHART-1, CHART-2 and CHART-4 behave as written.
- [ ] A test covers `mapKline`.
- [ ] Switching coin or timeframe leaves exactly one kline socket open.
- [ ] Chart colours come from your tokens.

**Watch out:** use `setData` for the history and `update` for each live tick. Mixing them up wipes the chart on every tick.

---

### TR-11: Lose the connection and recover safely

**Depends on:** TR-10.

**Builds:**

- *Logic:* full connection statuses (`connecting`, `live`, `reconnecting`, `offline`), reconnect with a growing delay and a cap, stale detection (no message for N seconds counts as down). A `usePageVisible` hook that, when the tab returns, checks the feed, reloads recent candles and shows “Updating…”. **`buy` and `sell` refuse when the feed is not live.**
- *Screen:* **offline banner in `Layout` (first use)**, prices greyed with a stale marker, Buy and Sell disabled, candles backfilled after reconnect.

**You will see:** set DevTools to offline and watch the banner appear, prices go grey and trading lock. Go back online and it recovers without a refresh. Leave a tab hidden for a few minutes and watch it catch up.

**Done when:**

- [ ] RES-1 to RES-4 and TRADE-8 behave as written.
- [ ] A test with a mocked WebSocket shows a drop changes the status and schedules a reconnect.
- [ ] A test shows the store refuses trades when the feed is not live.

**Watch out:** reset the retry delay after a successful connect, and cap it, or you will create a reconnect storm.

---

### TR-12: See your trade history with filters

**Depends on:** TR-9 (can swap with TR-13 or TR-14).

**Builds:** *Logic:* `filterTrades` as a pure function (coin, side, date range, profit or loss). *Screen:* History page with the table, newest first, filter bar, and the reusable `EmptyState`.

**You will see:** every buy and sell in order, with realized P&L on sells and “--” on buys. Combine filters and watch the list shrink.

**Done when:**

- [ ] HIST-1, HIST-2 and EMP-2 behave as written.
- [ ] A test covers combined filters.

---

### TR-13: Build a watchlist

**Depends on:** TR-8 (can swap with TR-12 or TR-14).

**Builds:**

- *Data:* `watchlist: Symbol[]` on the trader.
- *Logic:* add and remove with no duplicates. Clicking a row sets `selectedSymbol`.
- *Screen:* `Watchlist` panel using `PriceChange`, and an add menu listing coins not yet watched.

**You will see:** add ETH and SOL, watch them tick, click one and see the chart and trade panel switch to it.

**Done when:**

- [ ] WATCH-1 and WATCH-2 behave as written.
- [ ] A test covers add, remove and no duplicates.
- [ ] The list survives a refresh.

**Watch out:** adding a field to a persisted type means bumping the persist version and writing a small `migrate` that gives existing traders `watchlist: []`. Otherwise old browsers crash on `undefined`.

---

### TR-14: Switch indicators on and off

**Depends on:** TR-10 (can swap with TR-12 or TR-13).

**Builds:** *Logic:* `utils/indicators.ts` with pure `sma`, `rsi` and `macd` over arrays of closes. **Write the tests first**, against small hand-calculated arrays. *Screen:* three toggles, off by default. SMA(20) draws on the main chart, RSI(14) and MACD in panes below. Values stay current as live candles arrive.

**You will see:** toggle each one on and off and watch the lines and panes appear and update.

**Done when:**

- [ ] CHART-3 behaves as written.
- [ ] Tests match hand-calculated values.

---

### TR-15: Set a price alert and get notified

**Depends on:** TR-11, TR-8.

**Builds:**

- *Data:* `Alert` type, `alerts` in the store.
- *Logic:* create, toggle and delete. `usePriceAlerts` compares each price update to enabled alerts. When a target is crossed, it fires **once** and switches the alert off. **It reuses `usePageVisible` from TR-11** to check on tab return and report “went above 70,000 while you were away”. The browser permission is requested when the first alert is created.
- *Screen:* Alerts panel (reusing `EmptyState`), the create form (coin, target, above or below), an in-app toast and a browser notification.

**You will see:** set an alert just above the current price, wait for it to cross, and see it fire once and switch off.

**Done when:**

- [ ] ALERT-1 to ALERT-5 and EMP-3 behave as written.
- [ ] Tests cover crossing above and below, and firing only once.
- [ ] Alerts survive a refresh.

**Watch out:** same persist rule as TR-13. New persisted field means a version bump and a migrate.

---

### TR-16: See the leaderboard and your own rank

**Depends on:** TR-9, TR-6.

**Builds:**

- *Logic:* pure `buildLeaderboard(traders, trades, prices)` that **reuses the equity function from TR-6**. Ranks by return %, ties by higher equity then earlier join, and leaves traders with no trades unranked. `useLeaderboard` recalculates at most about once a second.
- *Screen:* `Leaderboard` panel on the dashboard: top 10 (rank, nickname, return %, win rate, reset count), a traders-joined counter, your own rank line, and “Make your first trade to get ranked” for new accounts. Nicknames only.

**You will see:** rankings shift as prices move. Log in as a trader outside the top 10 and see your rank line. Sign up fresh and see the unranked message.

**Done when:**

- [ ] LB-1 to LB-5 behave as written.
- [ ] Tests cover ranking order, ties, unranked traders and win rate with no sells (shows “—”).
- [ ] Usernames never appear anywhere on the board.
- [ ] Redeploy.

**Showable 3 happens here.**

---

### TR-17: Change your settings and switch theme

**Depends on:** TR-16 (can swap with TR-18).

**Builds:**

- *Data:* `settings` grows to include `theme`, `defaultSymbol` and `alertSound` (version bump and migrate).
- *Logic:* theme toggle flips the `dark` class and updates chart colours. Default coin sets the initial `selectedSymbol`. Alert sound is read by the alerts hook. `changeNickname` keeps nicknames unique.
- *Screen:* Settings page.

**You will see:** switch to light mode and watch the whole app, including the chart, change and stay changed after a refresh. Change your nickname and see it on the leaderboard.

**Done when:**

- [ ] SET-1 to SET-4 and AUTH-6 behave as written.
- [ ] A test covers nickname uniqueness (keeping your own current nickname is allowed).

---

### TR-18: Reset your account or clear all data

**Depends on:** TR-17 (can swap with TR-17).

**Builds:**

- *Logic:* `resetAccount` sets cash to 10,000, removes the trader’s trades, adds 1 to `resetCount` and keeps alerts and settings. `clearAllData` wipes the persisted state, logs out, and reseeds on reload.
- *Screen:* a danger zone on Settings. **The first confirmation dialog is built here, and the second button reuses it, so extract `ConfirmDialog` in this ticket.**

**You will see:** reset, confirm, and watch cash go back to 10,000, the portfolio go empty and the leaderboard show your reset count.

**Done when:**

- [ ] SET-5 and SET-6 behave as written.
- [ ] Tests cover reset (cash, trades, count) and that alerts and settings survive it.
- [ ] Both actions need confirmation.

---

### TR-19: Final audit

**Depends on:** all features.

**Builds:** no new features. The app-root `ErrorBoundary` (the same component from TR-10), a friendly “can’t reach the price feed” message for blocked regions, and a final audit pass: keyboard use with visible focus, contrast WCAG AA in both themes, input labels and page titles, `aria-live` on banner and toasts, a text summary for the chart, reduced-motion respect for price flashes, 360px phone check, safe rendering of user text (no `dangerouslySetInnerHTML`), only `VITE_` env vars and no secrets in Git, clean console.

**You will see:** the whole app works from the keyboard, looks right on a phone in both themes, and shows a friendly message when the feed is unreachable.

**Done when:**

- [ ] NFR-3, NFR-4 and NFR-5 are met.
- [ ] No console warnings.
- [ ] First load is under 3 seconds.

---

### TR-20: Final deploy and docs

**Depends on:** all tickets.

**Builds:** final Vercel deploy, and the README: what it is, live link, a GIF of the candle forming, demo logins, stack and **why** (Zustand over Redux Toolkit), how to run it, folder structure, the honest limits from SRS section 10 (browser-only data, seeded demo traders, simulated auth), the upgrade path (Node.js, Prisma, PostgreSQL), plus the v2 ideas (admin role, weekly leaderboard, stop-loss).

**Done when:**

- [ ] All tests pass (each written in its own ticket).
- [ ] The live link works on a phone and a desktop.
- [ ] A stranger can run the project from the README alone.
- [ ] A recruiter can click “Login as Trader A” and see live data in ten seconds.

---

## 7. Planned rework checkpoints

Vertical slicing means you **revisit earlier code on purpose**. This is refactoring, and it is normal.

| Earlier code | Grows in | What changes |
| --- | --- | --- |
| Temporary traders page (TR-3) | TR-5 | Deleted |
| Seeds with plain cash (TR-3) | TR-6 | Regenerated by replaying orders through the money functions, persist version bumped |
| Placeholder dashboard (TR-5) | TR-8, TR-10, TR-13, TR-15, TR-16 | Panels are added one by one |
| Ticker’s price display (TR-2) | TR-6 | `PriceChange` extracted when the portfolio needs it |
| Money functions (TR-6) | TR-8, TR-9, TR-16 | Reused by buy, sell and the leaderboard, never copied |
| `selectedSymbol` (TR-8) | TR-13, TR-17 | Watchlist click and default coin both set it |
| `buy` and `sell` (TR-8, TR-9) | TR-11 | Gain the “feed must be live” guard |
| Socket hook (TR-2) | TR-10, TR-11 | Kline stream added next to the ticker stream, then both get reconnect and status |
| Visibility handler (TR-11) | TR-15 | Alerts reuse it |
| Persisted types (TR-3) | TR-7, TR-13, TR-15, TR-17 | Each new field gets a version bump and a migrate |
| `EmptyState` (TR-7) | TR-12, TR-15 | Reused, not copied |
| `ErrorBoundary` (TR-10) | TR-19 | Wrapped around the whole app |

Add an item to your dev log when you do each one.

---

## 8. Scenarios we thought through

| Question | Answer |
| --- | --- |
| Why live prices before login? | It is the riskiest thing in the project. Proving it works, and works on Vercel, removes the wall you were worried about |
| Why seeds and portfolio before the Buy form? | Read before write: you see real P&L moving before building anything that creates it |
| Why sign-up after the portfolio? | A new account needs an empty portfolio to land on, so the empty state is born with the sign-up |
| Why is TR-6 the biggest ticket? | Money maths, seeds and the portfolio all depend on each other. If it feels too big, ship the maths, seeds and tests first, then the screen |
| Why buy before sell? | You can’t sell what you don’t own, so sell depends on buy |
| Why the chart after the MVP? | The core loop works without it, and the chart is a large, separate slice with its own socket |
| Why resilience after the chart? | Happy path first. The feed has to exist before you can test losing it |
| Why do `buy` and `sell` check the feed, not just the buttons? | A disabled button can be bypassed or lag behind. The store action enforces the rule |
| Why is there no history ticket for logging? | Trades are the history. The History page only reads them |
| Why leaderboard so late? | It needs everyone’s trades and live prices, so it can only mean something after buy and sell work |
| Why settings late? | The defaults are enough to build everything else. Theme and reset never block the core |
| Why a final audit with no features? | It is a check, not a layer. Features finished earlier get verified together |
| Why tests in every ticket? | Saving tests for the end is a testing phase. The money maths especially needs tests the moment it is written |
| Which tickets can swap? | TR-12, TR-13 and TR-14 in any order, and TR-17 with TR-18 |
| A ticket feels too big? | Split it along data, logic and screen, and ship the smaller part first |
| A requirement changes? | Add a new ticket. Do not rewrite finished ones silently |
| Stuck for hours? | Write the problem in the dev log, shrink the ticket, and move to a smaller piece |

---

## 9. Definition of Done (every ticket)

- [ ] Works on a phone (360px) and on desktop.
- [ ] No TypeScript errors, and no `any`.
- [ ] No errors or warnings in the console.
- [ ] Loading, empty and error states handled where relevant.
- [ ] Usable with the keyboard, with visible focus.
- [ ] Money maths goes through `utils/trading.ts`, never inline in a component.
- [ ] Live data (prices, connection) is never written to localStorage.
- [ ] Tests for the new logic pass (written in this ticket).
- [ ] A dev log entry written if anything went wrong or was learned.
- [ ] Committed with a clear message, for example `TR-8: add buy`.

---

## 10. What is different from the Team Task plan, and why

| Team Task plan | This plan | Why |
| --- | --- | --- |
| Admin and employee roles, role guards | One role, the guard only checks “logged in” | Business B: a public practice app |
| Redux Toolkit with redux-persist | Zustand with `persist` and `partialize` | Frequent small live updates, less boilerplate, and live data must stay out of storage |
| First deploy at TD-5 | First deploy at TR-2 | Proves the live feed works on Vercel immediately |
| History log grows with each action | The trades list is the history | A trade is an event that never changes |
| Seed users, then forms | Seed traders **with trades**, then sign-up and buy | Read before write, applied to money |
| Library at TD-14 and TD-15 | One library, lightweight-charts at TR-10 | Chart is the star feature, not a bolt-on |
| Everything driven by the user | Half the data arrives by itself | A socket needs cleanup, reconnect and tests with a mock |

---

## 11. Vocabulary

| Word | Meaning |
| --- | --- |
| **Vertical slice** | One feature built through data, logic and screen |
| **Walking skeleton** | The thinnest end-to-end version that runs (here, login to a live-ticker layout) |
| **MVP** | Minimum viable product: sign up, buy, portfolio, sell |
| **WebSocket** | A connection that stays open so the server can push updates |
| **Tick** | One price update arriving from the feed |
| **Candle (kline)** | One time slice of price: open, high, low, close |
| **Spot** | Buying the real coin outright, with no borrowing |
| **Long** | Profiting when the price goes up. The only position type here |
| **Market order** | Buy or sell immediately at the current price |
| **Position** | What you currently hold in one coin, with its average entry price |
| **Realized P&L** | Profit or loss locked in by a sell |
| **Unrealized P&L** | Profit or loss on holdings you still own |
| **Equity** | Cash plus the live value of all positions |
| **Pure function** | Same input, same output, no side effects. Easy to test |
| **Migrate** | Code that upgrades old saved data to the new shape |
| **Refactoring** | Improving earlier code without changing what it does |
| **Dependency** | Something that must exist before another thing can be built |
| **Happy path** | The normal flow where nothing goes wrong |

---

## 12. Next steps

1. Start a **dev log** file in the project.
2. Read the **SRS** once more, section 6 (business rules) and section 11 (assumptions).
3. Begin **TR-1**.