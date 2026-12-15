# Tickets — Trading Dashboard

| | |
|---|---|
| **Version** | 1.0 |
| **Phase** | 2 — Developing |
| **Depends on** | `01-SRS.md`, `02-data-model.md`, `03-wireframe-userflow-design.md` |

---

## How these tickets work

- **Vertical, not horizontal.** Each ticket delivers something you can run and see, and depends on the one before it. No “build all types first” or “make all folders first”.
- **Create folders and types only when a ticket needs them.** The first ticket that needs `hooks/` creates it. The first ticket that needs a type adds just that type.
- **Two milestones:**
  - **MVP after T06:** sign up, live prices, buy, portfolio with live P&L, sell.
  - **Feature complete after T15.** T16–T19 harden and ship.
- **Write tests when you write the logic**, not at the end. T18 is a final sweep, not the first time you test.
- **Commit once per ticket.** If a ticket surprises you (a screen needs data you never stored), update the Phase 1 documents.
- Each ticket ends with **In your own words**: explain it without looking.

## Ticket map

| # | Ticket | Covers |
|---|---|---|
| T01 | Scaffold and first deploy | NFR-9 |
| T02 | Sign up, log in, protected layout | AUTH-1, 2, 3, 5 |
| T03 | Live prices and ticker | MKT-1, 2, 3 |
| T04 | Buy a coin | TRADE-1, 3, 4, 5, 6, 7, 9 |
| T05 | Portfolio with live P&L | PORT-1, 2, 3 |
| T06 | Sell (partial and full) — **MVP** | TRADE-2 |
| T07 | Trade history and filters | HIST-1, 2 |
| T08 | Candlestick chart, live | CHART-1, 2, 4 |
| T09 | Connection resilience | RES-1 to 4, TRADE-8 |
| T10 | Watchlist | WATCH-1, 2 |
| T11 | Indicators | CHART-3 |
| T12 | Price alerts | ALERT-1 to 5 |
| T13 | Seeded demo traders and demo login | AUTH-4 |
| T14 | Leaderboard | LB-1 to 5 |
| T15 | Settings, theme, reset | SET-1 to 6, AUTH-6 |
| T16 | Empty states, onboarding, disclaimer, responsive polish | EMP, LEG, NFR-1, NFR-3 |
| T17 | Error boundaries and security pass | NFR-4, NFR-5 |
| T18 | Test sweep | NFR-7 |
| T19 | Deploy and README | NFR-9, section 10 of SRS |

## Folder growth (so you can check yourself)

| Folder or file | First needed in |
|---|---|
| `src/`, `App.tsx`, `main.tsx`, `index.css` | T01 |
| `src/pages/`, `src/components/Layout.tsx`, `src/store/` | T02 |
| `src/types/trading.ts` | T02 (starts with `Trader`, grows) |
| `src/hooks/` | T03 |
| `src/utils/` (money math) | T04 |
| `src/components/__tests__/` | T04 (first money test) |
| `src/utils/indicators.ts` | T11 |
| `src/data/seedTraders.ts` | T13 |

---

## T01 — Scaffold and first deploy

**Depends on:** nothing
**Covers:** NFR-9

**Goal:** an empty app that is already live on Vercel, so deployment is never a last-minute surprise.

**Build**
- `bunx create-vite` with React and TypeScript. Set up Tailwind with dark mode driven by a class on `<html>`.
- One placeholder page: “Trading Dashboard”.
- Put the colour tokens from document 03, section 6.1, in as CSS variables.
- `.env.example` with `VITE_BINANCE_WS_URL` and `VITE_BINANCE_REST_URL`.
- Push to GitHub, connect Vercel.

**Done when**
- The placeholder page loads at a Vercel URL.
- Toggling the `dark` class on `<html>` changes background and text colours.

**In your own words:** why deploy an empty app on day one?

---

## T02 — Sign up, log in, protected layout

**Depends on:** T01
**Covers:** AUTH-1, 2, 3, 5

**Goal:** a person can create an account, log in, refresh, and stay logged in. Logged-out visitors can’t see the app.

**Build**
- `types/trading.ts` with just `Trader` (and the small types it needs).
- `store/tradingStore.ts`: Zustand with `persist`, holding `traders` and `sessionTraderId`. Actions: `signUp`, `logIn`, `logOut`.
- `pages/Login.tsx` with the log in and sign up tabs.
- `components/Layout.tsx`: header, nav links, logout button, `Outlet`.
- Router in `App.tsx`: `/login` public; `/` placeholder dashboard behind a protected route.
- Validation: username 3–20, password 6 or more, nickname 3–16 (letters, numbers, underscore). Unique username and nickname, case-insensitive.

**Done when**
- Sign up with a taken username or nickname shows an inline error.
- After login, a refresh keeps you logged in. After logout, `/` redirects to `/login`.
- New traders start with `cash: 10000`.

**In your own words:** what makes a route “protected”, and where does the session live?

---

## T03 — Live prices and ticker

**Depends on:** T02
**Covers:** MKT-1, 2, 3

**Goal:** live prices flowing from Binance into the store, shown in a ticker.

**Build**
- Add `Symbol` and the coin list constant (8 coins) to types.
- `hooks/useBinanceWebSocket.ts`: connects to the base URL from the env var, subscribes to the ticker stream for all 8 coins, parses messages, writes to the store.
- **First, verify the combined-stream URL format** in a tiny test page, as you did with the kline stream.
- Store: add `prices` and `connection` (not persisted, see data model).
- `components/PriceTicker.tsx`: BTC, ETH, SOL, BNB with price and 24h change, `+`/`−` sign and ▲/▼.
- Use a Zustand **selector** per ticker item, so one coin’s tick doesn’t re-render the others.

**Done when**
- Prices change on screen on their own, with tabular digits.
- Switching the env var to the fallback URL still works.
- Closing the page closes the WebSocket (no leak).

**In your own words:** why must live prices stay out of `persist`?

---

## T04 — Buy a coin

**Depends on:** T03
**Covers:** TRADE-1, 3, 4, 5, 6, 7, 9

**Goal:** a trader buys a coin at the live price. Cash goes down, a trade is recorded.

**Build**
- Add `Trade` and `Position` to types.
- `utils/trading.ts`: pure functions for fee, buy cost, and weighted average entry. **Pure functions, no React.**
- Store: `trades`, plus a `buy(symbol, quantity)` action that reads the live price at the moment of the call, validates, updates cash, and adds a trade.
- A `getPositions(traderId)` selector that derives positions from trades.
- `components/TradePanel.tsx` (Buy side only for now): coin selector, quantity, live price, fee, total, available cash, inline errors, Confirm.
- **Tests:** buy cost and weighted average entry, using the worked example in document 02, section 6.

**Done when**
- Buying 2 ETH then 1 ETH matches the worked example (avg entry 3,103.10).
- Not enough cash, zero or negative quantity, order under $1, or no price yet: all blocked with a plain message.
- Trades persist across refresh.

**In your own words:** why is a trade never edited, and why is a position derived?

---

## T05 — Portfolio with live P&L

**Depends on:** T04
**Covers:** PORT-1, 2, 3

**Goal:** see holdings and profit or loss update with every tick.

**Build**
- `pages/Portfolio.tsx` and route.
- `hooks/usePortfolio.ts`: derives positions, equity, total P&L, return %, with `useMemo` on trades and prices.
- Summary row, open positions table, best and worst cards (they show “--” until a sell exists).
- Gains and losses use colour **plus** sign or arrow.

**Done when**
- After the T04 example, equity and return match the table in document 02 (when ETH is 3,600 in a test).
- Numbers move live as prices move.
- The page doesn’t re-render unrelated components on each tick.

**In your own words:** what does `useMemo` save you here, and what would break it?

---

## T06 — Sell (partial and full) — MVP

**Depends on:** T05
**Covers:** TRADE-2

**Goal:** close the loop: sign up, buy, see it, sell it.

**Build**
- Store: `sell(symbol, quantity)` action. Computes proceeds, realized P&L, updates cash, appends a SELL trade.
- Extend `utils/trading.ts` with sell math.
- `TradePanel`: Sell tab. Disabled with a hint when the coin isn’t owned. Max button for the held quantity.
- Portfolio: **Sell** button per row (opens the panel with that coin, or sells all after confirmation).
- **Tests:** partial sell keeps avg entry, full sell removes the position, realized P&L matches +393.40 from the worked example, overselling is rejected.

**Done when**
- The full worked example in document 02 reproduces exactly.
- Best and worst trade cards now fill in.

**MVP reached.** Demo this path end to end before building anything else.

**In your own words:** after a partial sell, which numbers change and which stay the same?

---

## T07 — Trade history and filters

**Depends on:** T06
**Covers:** HIST-1, 2

**Build**
- `pages/History.tsx` and route.
- Table, newest first. Filters: coin, side, date range, profit or loss.
- Keep the filter logic in a small pure function so it can be tested.

**Done when**
- Each filter works alone and combined.
- Buys show “--” in the P&L column.

**In your own words:** why does a filter belong in a pure function?

---

## T08 — Candlestick chart, live

**Depends on:** T03
**Covers:** CHART-1, 2, 4

**Goal:** the candle visibly forms.

**Build**
- Install `lightweight-charts`.
- `components/TradingChart.tsx`: creates the chart in a ref, loads about 100 candles from REST klines, then applies live kline updates with `series.update()`.
- `components/ChartPanel.tsx`: coin selector and timeframe buttons (1m, 5m, 15m, 1h, 1d). Changing either reloads history and resubscribes.
- Resize with a `ResizeObserver`. Clean up the chart and the socket on unmount.
- Map Binance’s kline array into the chart’s candle shape in one small utility.

**Done when**
- The latest candle’s close, high, and low change live. A new candle starts when the interval ends.
- Changing coin or timeframe does not leave old sockets open.
- Resizing the window resizes the chart.

**In your own words:** what is the difference between `setData` and `update`, and when do you use each?

---

## T09 — Connection resilience

**Depends on:** T08
**Covers:** RES-1, 2, 3, 4, TRADE-8

**Build**
- Extend `useBinanceWebSocket`: statuses (`connecting`, `live`, `reconnecting`, `offline`), reconnect with growing delay and a cap.
- A stale check: if no message arrives for N seconds, treat the feed as down.
- Banner in `Layout`. Prices grey out when not live.
- Buy and Sell disabled when not live (the **store actions** also refuse, not just the buttons).
- On reconnect: reload recent candles to fill gaps.
- On `visibilitychange` to visible: check the feed, reload candles, show “Updating…” briefly.
- **Tests:** mock WebSocket. Simulate a drop, assert the status changes and a reconnect is scheduled.

**Done when**
- Turning off your network shows the banner, greys the prices, disables trading. Turning it back on recovers with no refresh.
- A tab left hidden for a few minutes catches up on return.

**In your own words:** why must the store refuse trades too, not only the button?

---

## T10 — Watchlist

**Depends on:** T04
**Covers:** WATCH-1, 2

**Build**
- Add `watchlist` to the trader. Actions: `addToWatchlist`, `removeFromWatchlist`.
- `components/Watchlist.tsx`: rows with live price and 24h change. Click selects the coin on the chart and trade panel. Add menu lists coins not yet watched.

**Done when** the list persists per trader and updates live.

**In your own words:** why is the watchlist stored on the trader and not as its own table?

---

## T11 — Indicators

**Depends on:** T08
**Covers:** CHART-3

**Build**
- `utils/indicators.ts`: `sma`, `rsi`, `macd` as pure functions over arrays of closes.
- **Write tests first** against small hand-calculated arrays.
- Chart toggles: SMA(20) as a line on the main chart, RSI(14) and MACD in panes below. Off by default.
- Keep indicators current as live candles update (recalculate only the tail where you can).

**Done when** toggling each indicator on and off works, and values match your tests.

**In your own words:** why do RSI and MACD need their own panes while SMA doesn’t?

---

## T12 — Price alerts

**Depends on:** T04
**Covers:** ALERT-1 to 5

**Build**
- Add `Alert` to types. Store actions: create, toggle, delete.
- `hooks/usePriceAlerts.ts`: on each price update, compare against enabled alerts. When crossed, fire once and switch the alert off.
- Alerts panel on the dashboard. In-app toast, plus the browser Notification API (ask for permission when the first alert is created). Sound if enabled in settings.
- Catch-up: when the tab becomes visible, check alerts against the fresh price and say “went above/below … while you were away”.
- **Tests:** crossing logic for above and below, fires only once.

**Done when** alerts survive refresh, fire once, and the catch-up message appears after a hidden-tab test.

**In your own words:** what is the difference between an alert and a stop-loss, and why only alerts for v1?

---

## T13 — Seeded demo traders and demo login

**Depends on:** T06
**Covers:** AUTH-4

**Build**
- `data/seedTraders.ts`: about 25 traders with nicknames, trades, and resulting cash, generated deterministically.
- Load seeds into the store on first run only (versioned, so it never overwrites real accounts).
- Login page: “Login as Trader A / B / C” buttons.

**Done when**
- One click logs in as a trader that already has positions and history.
- Seeded positions show live P&L like any other account.
- Clearing data and reloading restores the seeds.

**In your own words:** why are seeded traders marked `isDemo`?

---

## T14 — Leaderboard

**Depends on:** T13
**Covers:** LB-1 to 5

**Build**
- `utils/leaderboard.ts`: pure function. Input: traders, trades, prices. Output: ranked rows with return %, win rate, reset count. Ties and unranked rules from the SRS.
- `hooks/useLeaderboard.ts`: memoised, recalculated at most about once per second.
- `components/Leaderboard.tsx`: top 10, total traders counter, your own rank line, unranked message.
- **Tests:** ranking order, ties, unranked traders, win rate with no sells.

**Done when**
- Rankings change live as prices move.
- A trader outside the top 10 sees their rank. A new account sees “Make your first trade to get ranked”.
- Only nicknames appear.

**In your own words:** why is the leaderboard calculated, not stored?

---

## T15 — Settings, theme, reset

**Depends on:** T14
**Covers:** SET-1 to 6, AUTH-6

**Build**
- `pages/Settings.tsx` and route.
- Theme toggle that flips the `dark` class on `<html>` and persists. Also update the chart colours.
- Default coin (used on dashboard load), alert sound, nickname change (unique).
- Reset account and Clear all data, each behind a confirmation dialog.
- **Tests:** reset clears trades and positions, restores cash, increments reset count, keeps alerts and settings.

**Done when** every setting survives refresh and both danger actions require confirmation.

**In your own words:** what is the difference between “reset account” and “clear all data”?

---

## T16 — Empty states, onboarding, disclaimer, responsive polish

**Depends on:** T15
**Covers:** EMP-1 to 4, LEG-1, NFR-1, NFR-3

**Build**
- Empty states for portfolio, history, and alerts, using the copy in document 03.
- Dismissible welcome note, remembered per trader.
- Disclaimer line in the layout footer.
- Mobile layout from document 03 section 3: stacked panels, bottom tab bar, tables as cards or contained scroll.
- Accessibility pass: labels, focus rings, `aria-live` on the banner and toasts, text summary for the chart, reduced-motion respect for price flashes.

**Done when** the app is comfortable at 360px wide and passes your keyboard-only walk-through.

**In your own words:** why do empty states matter to a first-time user?

---

## T17 — Error boundaries and security pass

**Depends on:** T16
**Covers:** NFR-4, NFR-5

**Build**
- Error boundary around the chart, and one around the whole app, each with a friendly fallback and a retry button.
- A clear “can’t reach the price feed” message for blocked regions.
- Security review: no `dangerouslySetInnerHTML`, nickname rendered as text only, env vars only `VITE_` and public, no secrets committed, `.env` in `.gitignore`.

**Done when** forcing an error inside the chart shows the fallback while the rest of the app keeps working.

**In your own words:** what does an error boundary catch, and what does it not?

---

## T18 — Test sweep

**Depends on:** T17
**Covers:** NFR-7

**Build**
- Review what exists, then fill gaps: store actions, edge cases (all sold, tiny quantities, floating-point rounding), the WebSocket hook, the TradePanel and Leaderboard components with RTL.
- Aim for confidence in the **money math and state**, not a coverage number.

**Done when** `bun run test` passes and you can name the three riskiest pieces of logic and where their tests are.

**In your own words:** what did you choose not to test, and why?

---

## T19 — Deploy and README

**Depends on:** T18
**Covers:** NFR-9, SRS section 10

**Build**
- Production build check, final Vercel deploy, env vars set in Vercel.
- README with: what it is, screenshots or a GIF of the candle forming, live link, tech stack and **why** (Zustand vs Redux Toolkit), how to run, features, folder structure, and a **“Known limitations”** section copied from SRS section 10 (browser-only data, demo traders, simulated auth, upgrade path to Node, Prisma, and PostgreSQL).
- Demo instructions for recruiters: click “Login as Trader A”.

**Done when** a stranger can open the link, click a demo button, and see a live chart and leaderboard within ten seconds.

**In your own words:** how would you explain this project in two minutes to an interviewer?
