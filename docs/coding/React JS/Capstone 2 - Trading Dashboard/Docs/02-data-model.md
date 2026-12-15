# Data Model — Trading Dashboard

| | |
|---|---|
| **Version** | 1.0 |
| **Phase** | 1 (rough model), with a short preview of Phase 2 |
| **Depends on** | `01-SRS.md` |

---

## 1. How we found these things

The method, so you can repeat it on any project:

1. **Retell the story** in your own words. Every countable thing you mention (student, coin, trade) is a candidate. The doing words (buy, sell, sign up) become features, not tables.
2. For each candidate, ask: **does the app have to remember it after a refresh?**
3. If yes, ask: **can I rebuild it from other data?** If it can be rebuilt, it is **derived**. If not, it is **main data**.

Two small tests that helped:
- A **trade** is an event. It happened once and never changes. A **position** is a current state built from those events.
- A **detail about a thing** (starting cash, theme, fee) is a field on that thing, not a new table.

## 2. Main data (stored)

| Thing | What it is | Key details (no IDs or types yet) | Belongs to |
|---|---|---|---|
| **Trader** | A person with an account | username, password, nickname, joined date, current cash, theme, default coin, alert sound on or off, reset count, welcome note dismissed, watchlist (list of coins) | — |
| **Coin** | One of the 8 tradable coins | symbol, name | — (fixed list) |
| **Trade** | One buy or sell that happened | which trader, which coin, side (buy or sell), quantity, price, fee, time, realized P&L (sells only) | Trader, Coin |
| **Alert** | A price target a trader set | which trader, which coin, target price, above or below, on or off, when it fired | Trader, Coin |

Notes:
- **Fees, starting money, theme, resets** are details on the trader or trade, not their own things.
- **Watchlist** is just a list of coin symbols stored on the trader.
- **Coin** is main data, but because the 8 coins never change, in Phase 2 it becomes a constant in code and is not saved.
- **Live prices** are never stored. They stream in and live only in memory.

## 3. Derived data (calculated, not entered)

| Thing | Built from | How |
|---|---|---|
| **Position** (open holding) | Trades | Add up buys, subtract sells, per trader per coin. Quantity left, plus average entry price. |
| **Trade history** | Trades | The trades list, filtered and sorted for a screen. |
| **Equity** | Cash, positions, live prices | Cash + Σ quantity × live price |
| **Total P&L and return %** | Equity | (equity − 10,000) ÷ 10,000 |
| **Win rate** | Sell trades | Winning sells ÷ all sells |
| **Best / worst trade** | Sell trades | Highest and lowest realized P&L |
| **Leaderboard and rank** | All traders’ return % | Sort descending, take top 10, find the viewer’s position |
| **Alert firing** | Alert + live price | Compare price to target |

**Position is derived in principle, stored in practice.** You could rebuild it from trades every time, but recalculating a long history on every price tick is wasteful, and average entry price is handy to keep. Storing a calculated value as a shortcut is called a **cache**. Decide this in Phase 2. Trades stay the source of truth.

## 4. Relationships

```mermaid
erDiagram
    TRADER ||--o{ TRADE : makes
    TRADER ||--o{ ALERT : sets
    COIN ||--o{ TRADE : "is traded in"
    COIN ||--o{ ALERT : "is watched by"
    TRADER ||--o{ POSITION : "holds (derived)"
    COIN ||--o{ POSITION : "is held as (derived)"
```

In words:
- One trader has **many** trades and **many** alerts.
- Each trade and each alert points to **exactly one** coin.
- A position exists for each (trader, coin) pair where the trader still owns something.

## 5. Rules and formulas

Fee rate = 0.001 (0.1%). Cost basis includes the buy fee (SRS assumption A1).

**Buy**
- `orderValue = quantity × price`
- `fee = orderValue × 0.001`
- `totalCost = orderValue + fee` (must be ≤ cash)
- `cash = cash − totalCost`
- Position: `newQty = oldQty + quantity`
- Position: `newAvgEntry = (oldQty × oldAvgEntry + totalCost) ÷ newQty`

**Sell** (quantity must be ≤ quantity held)
- `orderValue = quantity × price`
- `fee = orderValue × 0.001`
- `proceeds = orderValue − fee`
- `cash = cash + proceeds`
- `realizedPnL = proceeds − quantity × avgEntry`
- Position: quantity drops. **Average entry does not change.** At zero quantity the position disappears.

**Live numbers**
- `unrealizedPnL = (currentPrice − avgEntry) × quantity`
- `equity = cash + Σ (quantity × currentPrice)`
- `returnPct = (equity − 10,000) ÷ 10,000 × 100`

**Reset:** cash back to 10,000, trades and positions cleared, `resetCount + 1`. Alerts and settings are kept.

## 6. Worked example (use this as your first test case)

Fee 0.1%. Start with $10,000 cash.

| Step | Calculation | Result |
|---|---|---|
| Buy 2 ETH at 3,000 | value 6,000, fee 6.00 | cost 6,006.00, cash 3,994.00 |
| Buy 1 ETH at 3,300 | value 3,300, fee 3.30 | cost 3,303.30, cash 690.70 |
| Position now | 3 ETH, total cost 9,309.30 | **avg entry 3,103.10** |
| Sell 1 ETH at 3,500 | value 3,500, fee 3.50 | proceeds 3,496.50, cash 4,187.20 |
| Realized P&L | 3,496.50 − 1 × 3,103.10 | **+393.40** |
| Position now | 2 ETH | avg entry still 3,103.10 |
| ETH moves to 3,600 | unrealized (3,600 − 3,103.10) × 2 | **+993.80** |
| Equity | 4,187.20 + 2 × 3,600 | 11,387.20 |
| Return | (11,387.20 − 10,000) ÷ 10,000 | **+13.87%** |

Sanity check: equity gain 1,387.20 = realized 393.40 + unrealized 993.80. If your code does not match this, there is a bug.

## 7. Open questions

| # | Question | Default for now |
|---|---|---|
| Q1 | Store positions or recalculate each time? | Decide in the trade tickets. Start by recalculating from trades; cache only if it feels slow. |
| Q2 | Where do seeded demo traders live? | A static seed file, loaded into the store on first run. |
| Q3 | How do we version stored data so a later change doesn’t break old browsers? | Zustand `persist` version number plus a `migrate` function. |

---

# Phase 2 preview — technical draft

> This is a **draft** to read, not to type in today. Create each type in the ticket that first needs it (see `04-tickets.md`). Names and shapes can change.

Rules for turning the rough model into a technical one:
- Every thing that gets listed on screen needs a **unique ID** (for React keys and lookups). Use `crypto.randomUUID()`.
- Every field gets a **type**.
- Relationships become **ID references**: a trade stores `traderId` and `symbol`, not the whole trader.
- Money and quantities are `number` (fine for a simulator). Time is a number (`Date.now()`).

```ts
// src/types/trading.ts  (grow this file ticket by ticket)

export type Symbol =
  | 'BTCUSDT' | 'ETHUSDT' | 'SOLUSDT' | 'BNBUSDT'
  | 'ADAUSDT' | 'DOTUSDT' | 'XRPUSDT' | 'DOGEUSDT'

export type Side = 'BUY' | 'SELL'
export type AlertDirection = 'above' | 'below'
export type Theme = 'dark' | 'light'

export interface Trader {
  id: string
  username: string          // lowercase, unique, private
  password: string          // demo only, see SRS section 10
  nickname: string          // unique, public
  joinedAt: number
  cash: number
  resetCount: number
  watchlist: Symbol[]
  settings: {
    theme: Theme
    defaultSymbol: Symbol
    alertSound: boolean
    welcomeDismissed: boolean
  }
  isDemo: boolean           // seeded demo traders
}

export interface Trade {
  id: string
  traderId: string
  symbol: Symbol
  side: Side
  quantity: number
  price: number
  fee: number
  timestamp: number
  realizedPnL: number | null   // null for buys
}

export interface Alert {
  id: string
  traderId: string
  symbol: Symbol
  targetPrice: number
  direction: AlertDirection
  enabled: boolean
  firedAt: number | null
}

// Derived (calculated, maybe cached)
export interface Position {
  traderId: string
  symbol: Symbol
  quantity: number
  avgEntry: number
}

export interface LeaderboardRow {
  rank: number
  traderId: string
  nickname: string
  returnPct: number
  winRate: number | null
  resetCount: number
}
```

**Store shape (sketch):**

```ts
interface TradingState {
  // persisted
  traders: Trader[]
  trades: Trade[]
  alerts: Alert[]
  sessionTraderId: string | null

  // not persisted (live, in memory)
  prices: Record<Symbol, { price: number; changePct24h: number; updatedAt: number }>
  connection: 'connecting' | 'live' | 'reconnecting' | 'offline'
}
```

Persist only the first group. Live prices and connection status are rebuilt on every page load.
