# SRS — Trading Dashboard (Crypto Paper Trading)

| | |
|---|---|
| **Version** | 1.0 (from the discovery meeting) |
| **Date** | December 14, 2026 |
| **Client** | Priya, runs a beginner crypto education community |
| **Developer** | Saale |
| **Status** | Phase 1 — Understanding |

---

## 1. Purpose

Priya’s students want to practice crypto trading, but beginners keep losing real savings on their first trades. This product is a **practice trading app**: real live prices, fake money, no risk. Students trade, watch their results, and compete on a friendly leaderboard.

This document is the written agreement of **what we are building**. Anything not listed here is out of scope for version 1.

## 2. Product summary

- A browser-only paper trading app for **crypto spot markets**.
- Live prices streamed from Binance’s public market-data feed (no API key, no backend).
- Anyone can sign up. Everyone is the same kind of user. Priya has no special powers.
- Each trader starts with **$10,000** of practice money.
- A public all-time **leaderboard** ranks traders by percentage return.
- Hosted on Vercel as a portfolio demo. All data lives in the browser (localStorage).

## 3. Users and roles

| Role | Description |
|---|---|
| **Trader** | The only role. College students, young professionals, and Priya herself. Beginners, non-technical. |

There is **no admin role**. Nobody can see another trader’s private details. The only public information is a trader’s **nickname**, return %, win rate, and reset count on the leaderboard.

## 4. Scope

### In scope (v1)
- Sign up, log in, log out, one-click demo logins
- 8 fixed coins, live prices, candlestick charts with optional indicators
- Market buy and sell (spot, long only, partial sells allowed)
- Portfolio with live profit and loss, trade history with filters
- Watchlist, price alerts
- All-time leaderboard (top 10 + your own rank)
- Settings: theme, nickname, default coin, alert sound, reset account
- Dark and light theme, mobile-friendly layout

### Out of scope (v1)
- Stocks, forex, Indian markets, any non-crypto market
- Futures, options, leverage, margin, shorting
- Limit orders, stop-loss, take-profit, order book, bid/ask ladders
- Admin or monitoring role
- Email, password reset, social login
- Weekly or monthly leaderboards (needs scheduled jobs)
- Real multi-user data sharing between devices (needs a backend; see section 10)
- Real money, real exchange accounts

## 5. Functional requirements

### 5.1 Authentication (AUTH)

| ID | Requirement |
|---|---|
| AUTH-1 | A visitor can sign up with a **username**, **password**, and **nickname**. No email. |
| AUTH-2 | Username and nickname must each be **unique** (case-insensitive). Taken names show a clear error. |
| AUTH-3 | A trader can log in and log out. The session survives a page refresh. |
| AUTH-4 | The login page offers **“Login as Trader A / B / C”** buttons. One click, already seeded with trades. |
| AUTH-5 | Dashboard, Portfolio, History, and Settings are **protected**. Logged-out visitors are redirected to `/login`. |
| AUTH-6 | A trader can change their **nickname** in Settings (still unique). The username is fixed. There is **no password reset**. |

### 5.2 Market data (MKT)

| ID | Requirement |
|---|---|
| MKT-1 | The coin list is fixed: **BTC, ETH, SOL, BNB, ADA, DOT, XRP, DOGE** (traded against USDT). Traders cannot add coins. |
| MKT-2 | Every coin shows a **live price** and **24h % change**. BTC, ETH, SOL, and BNB always sit in a ticker at the top. |
| MKT-3 | The data endpoints come from environment variables, so the source can be swapped without code changes. |

### 5.3 Chart (CHART)

| ID | Requirement |
|---|---|
| CHART-1 | A **candlestick chart** for the selected coin loads recent history, then updates live so the current candle visibly forms. |
| CHART-2 | Timeframes: **1m, 5m, 15m, 1h, 1d**. |
| CHART-3 | Optional indicators, off by default: **SMA(20)** drawn on the chart, **RSI(14)** and **MACD** in separate panes below. |
| CHART-4 | The chart resizes with its container (desktop and phone). |

### 5.4 Trading (TRADE)

| ID | Requirement |
|---|---|
| TRADE-1 | **Buy**: market order at the current live price, paid from cash. |
| TRADE-2 | **Sell**: market order, only for a coin the trader **owns**. Partial or full. If they own none, Sell is disabled for that coin. |
| TRADE-3 | Before confirming, the form shows: live price, quantity, **fee**, **total**, and cash or holding available. |
| TRADE-4 | Validation: quantity must be positive; a buy cannot exceed available cash; a sell cannot exceed the quantity held; minimum order value $1. Errors are shown inline in plain language. |
| TRADE-5 | Buying a coin already held **adds to the position** and recalculates the weighted average entry price. |
| TRADE-6 | Every buy and sell is saved as a **trade**. Trades are never edited or deleted (except by account reset). |
| TRADE-7 | A flat **0.1% fee** applies to every buy and sell. It is shown before confirming. No other costs. |
| TRADE-8 | Buy and Sell are **disabled** whenever the live price feed is down or stale. |
| TRADE-9 | The trade executes at the **latest live price at the moment of confirming**. No slippage model. |

### 5.5 Portfolio (PORT) — page `/portfolio`

| ID | Requirement |
|---|---|
| PORT-1 | Summary: **cash**, **total equity** (cash + open positions at live prices), **total P&L**, **return %**, **win rate**, **number of open positions**. |
| PORT-2 | Open positions table: coin, quantity, average entry, current price, value, unrealized P&L, P&L %, and a **Sell** action. Values update on every price tick. |
| PORT-3 | **Best trade** and **worst trade** cards, by realized P&L on sells. |

### 5.6 History (HIST) — page `/history`

| ID | Requirement |
|---|---|
| HIST-1 | Table of all trades: time, coin, side (BUY/SELL), price, quantity, fee, realized P&L (sells only). Newest first. |
| HIST-2 | Filters: coin, side, date range, profit or loss. |

### 5.7 Watchlist (WATCH)

| ID | Requirement |
|---|---|
| WATCH-1 | A trader can add or remove coins from a personal watchlist (from the fixed 8). |
| WATCH-2 | Each watchlist row shows live price and 24h % change, and selects that coin when clicked. |

### 5.8 Price alerts (ALERT)

| ID | Requirement |
|---|---|
| ALERT-1 | A trader creates an alert: **coin**, **target price**, **above or below**. |
| ALERT-2 | When the live price crosses the target, the app shows a notification (in-app, plus browser notification if permitted) and **switches the alert off** so it fires once. |
| ALERT-3 | Alerts can be listed, paused, resumed, and deleted. |
| ALERT-4 | If a target was crossed while the tab was in the background or asleep, the trader is told on return (“BTC went above 70,000 while you were away”). |
| ALERT-5 | Alerts are **notifications only**. There is no automatic selling. |

### 5.9 Leaderboard (LB) — shown on the Dashboard

| ID | Requirement |
|---|---|
| LB-1 | Shows the **top 10** traders, **all-time**, ranked by **return %**. Columns: rank, nickname, return %, win rate, reset count. |
| LB-2 | Shows a **total traders** counter. |
| LB-3 | Shows the logged-in trader’s **own rank** on one line below the list, even when outside the top 10. |
| LB-4 | A trader with **no trades yet** sees “Make your first trade to get ranked” instead of a rank. |
| LB-5 | Only the nickname is public. Usernames are never shown. |

### 5.10 Settings (SET) — page `/settings`

| ID | Requirement |
|---|---|
| SET-1 | **Theme** toggle: dark (default) or light, remembered. |
| SET-2 | **Default coin** shown when the dashboard opens. |
| SET-3 | **Alert sound** on or off. |
| SET-4 | **Change nickname** (AUTH-6). |
| SET-5 | **Reset account**: back to $10,000, trades and positions cleared, rank restarts, **reset count increases by one**. Needs confirmation. |
| SET-6 | **Clear all data**: wipes everything the app stored in this browser. Needs confirmation. |

### 5.11 Connection resilience (RES)

| ID | Requirement |
|---|---|
| RES-1 | If the live feed drops, show a clear banner (“Connection lost, trying to reconnect”) and **grey out** prices so they never look live. |
| RES-2 | Reconnect **automatically** with increasing delays. No page refresh needed. |
| RES-3 | On reconnect, the banner disappears and the chart **fills in missed candles**. |
| RES-4 | When a hidden tab becomes visible again, the app checks the feed, reloads recent candles, refreshes prices, and shows “Updating…” briefly. |

### 5.12 Empty states, onboarding, and legal (EMP, LEG)

| ID | Requirement |
|---|---|
| EMP-1 | Empty portfolio: “No trades yet. Pick a coin and make your first buy.” |
| EMP-2 | Empty history: friendly message instead of an empty table. |
| EMP-3 | No alerts yet: friendly message with a “New alert” button. |
| EMP-4 | First visit shows a short, **dismissible welcome note** (fake money, how buy and sell work, reset exists). It never returns once dismissed. |
| LEG-1 | A visible line states: **practice money, not financial advice; real trading carries real risk**. |

## 6. Business rules

| Rule | Definition |
|---|---|
| Starting cash | $10,000 |
| Fee | 0.1% of order value on every buy and sell, flat |
| Position type | Long only. Sell closes or reduces a long position. No shorting. |
| Cost basis | Average entry price **includes the buy fee** (see assumption A1) |
| Realized P&L (per sell) | Sell proceeds after fee, minus quantity × average entry |
| Unrealized P&L | (current price − average entry) × quantity |
| Equity | Cash + Σ (quantity × current price) |
| Return % | (equity − 10,000) ÷ 10,000 × 100 |
| Win rate | Sells with positive realized P&L ÷ total sells. Shown as “—” until the first sell. |
| Ranking | Highest return % first. Ties: higher equity, then earlier join date. Only traders with at least one trade are ranked. |

## 7. Non-functional requirements

| ID | Requirement |
|---|---|
| NFR-1 Responsive | Usable from 360px wide up. On phones the layout stacks and navigation moves to a bottom bar. |
| NFR-2 Performance | A price tick must only re-render components that show that price. Leaderboard recalculation is throttled to about once per second. |
| NFR-3 Accessibility | Keyboard reachable controls, labelled inputs, sufficient contrast. **Profit and loss never rely on colour alone**: always add a + or − sign or an up or down arrow. |
| NFR-4 Security | No secrets in the app. Endpoints via `VITE_` env vars. User text (nicknames) rendered as plain text only, never as HTML. Nickname limited to letters, numbers, and underscore. |
| NFR-5 Reliability | An error boundary around the chart and one around the whole app, so one failure never blanks the page. |
| NFR-6 Persistence | State saved with Zustand `persist` to localStorage under a versioned key. |
| NFR-7 Testing | Vitest and React Testing Library on the money math, indicators, store actions, and the WebSocket hook (mocked). |
| NFR-8 Browsers | Latest Chrome, Firefox, Safari, Edge. |
| NFR-9 Hosting | Static build on Vercel. No server code. |

## 8. Data source and technical constraints

- **Live feed:** Binance public market-data WebSocket. Default base `wss://data-stream.binance.vision`, kept in `VITE_BINANCE_WS_URL`. Fallback: `wss://stream.binance.com:9443`.
- **History:** Binance REST klines (`/api/v3/klines`), base in `VITE_BINANCE_REST_URL`.
- **Streams:** one combined ticker stream for all 8 coins (price, 24h change), plus one kline stream for the selected coin and timeframe. The combined-stream URL format gets verified in ticket T03.
- **Verified:** a plain HTML page connected to the `data-stream.binance.vision` kline stream and received live ticks on Saale’s network, with no backend.
- **Known limit:** Binance blocks some regions by IP. Viewers there may see a connection error. The env var lets us swap the source. The app must show a friendly error, not a blank screen.
- **Stack:** React 19, TypeScript, Vite, Tailwind, Zustand with persist, React Router v6 (layout with `Outlet`), TradingView Lightweight Charts, Vitest and RTL, Vercel.
- **Why Zustand over Redux Toolkit:** one developer, frequent small updates, many components reading slices of live price data, little boilerplate. Redux Toolkit would also work, but its structure pays off mainly with bigger teams and complex transitions.

## 9. Edge cases to handle

| Case | Expected behaviour |
|---|---|
| Feed drops mid-session | RES-1 to RES-3, trading disabled |
| Tab asleep for hours | RES-4, ALERT-4 |
| Sell with nothing owned | Sell disabled, helpful hint |
| Buy with too little cash | Inline error, no trade |
| Sell more than held | Inline error, no trade |
| Nickname or username taken | Inline error at sign-up |
| Brand new account | Empty states, welcome note, “Make your first trade” rank line |
| All shares sold | Position disappears from open positions |
| Reset account | Confirmation, then fresh $10,000, reset count +1 |
| Blocked region | Friendly “can’t reach price feed” message |
| Price not loaded yet | Skeleton or “—”, trading disabled |

## 10. Known limitations (to repeat in the README)

1. **Everything is stored in the browser.** Each browser has its own accounts. A real student on their own laptop will **not** appear on another person’s screen.
2. The leaderboard shows **seeded demo traders plus accounts created in that browser**. The “traders joined” counter includes the demo traders.
3. Authentication is **simulated**. Passwords sit in browser storage. This is fine for a demo and never acceptable for real money.
4. The upgrade path is a real backend (Node.js, Prisma, PostgreSQL), which would make accounts, trades, and the leaderboard truly shared.

## 11. Assumptions made by the developer (please review)

These came up during the work but were not explicitly decided in the meeting.

| # | Assumption |
|---|---|
| A1 | The buy fee is added to the cost basis, so average entry already includes fees. This keeps P&L consistent with cash. |
| A2 | Reset also clears trade history, but keeps the reset count. |
| A3 | The reset count is visible on the leaderboard next to the nickname. |
| A4 | Username is fixed. Only the nickname can change. |
| A5 | Username 3–20 characters. Password at least 6. Nickname 3–16 (letters, numbers, underscore). |
| A6 | Quantity input accepts up to 6 decimal places. Minimum order value is $1. |
| A7 | About 25 seeded demo traders, so “your rank” can land outside the top 10. Their positions are valued at live prices like everyone else. |
| A8 | Leaderboard lives as a panel on the Dashboard (home), not a separate page. |
| A9 | Browser notifications ask for permission only when the first alert is created. |
| A10 | Multiple browser tabs open at once are not synchronized in v1. |

## 12. Definition of done for the first working version (MVP)

A new visitor can **sign up, see live prices, buy a coin, see it in their portfolio with live profit and loss, and sell it**. Everything else (chart indicators, alerts, leaderboard, polish) comes after this works end to end.

## 13. Sign-off checklist

- [ ] Scope in section 4 matches the meeting
- [ ] Business rules in section 6 are agreed
- [ ] Assumptions A1–A10 reviewed
- [ ] Known limitations in section 10 accepted
