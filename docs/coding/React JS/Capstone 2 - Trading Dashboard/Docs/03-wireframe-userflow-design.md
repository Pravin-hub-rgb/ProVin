# Wireframes, User Flow and Design — Trading Dashboard

| | |
|---|---|
| **Version** | 1.0 |
| **Depends on** | `01-SRS.md`, `02-data-model.md` |

The design work has three levels. This document covers the first and sets up the second:

1. **Wireframe** — plain boxes showing where things go. *(sections 2–4)*
2. **Mockup** — the same layout with colours, fonts, and realistic content. *(section 6 gives the ingredients; build it in Figma or directly in Tailwind)*
3. **Prototype** — the mockup made clickable. *(optional for this project)*

---

## 1. Pages and routes

| Route | Page | Protected |
|---|---|---|
| `/login` | Log in and sign up | No |
| `/` | Dashboard (ticker, chart, trade panel, watchlist, alerts, leaderboard) | Yes |
| `/portfolio` | Portfolio | Yes |
| `/history` | Trade history | Yes |
| `/settings` | Settings | Yes |

Protected pages share one **Layout** (header, navigation, connection banner) rendered with React Router’s `Outlet`.

## 2. Wireframes — desktop (1024px and up)

### 2.1 Login

```
+--------------------------------------------------+
|                 TRADING DASHBOARD                |
|     Practice crypto trading. No real money.      |
|                                                  |
|            [ Log in ]  [ Sign up ]               |
|                                                  |
|   Username   [______________________]            |
|   Password   [______________________]            |
|   Nickname   [______________________]  (sign up) |
|                                                  |
|            [        Log in        ]              |
|                                                  |
|   ---------------- or ----------------           |
|   [Login as Trader A] [Trader B] [Trader C]      |
|                                                  |
|   Practice money only. Not financial advice.     |
+--------------------------------------------------+
```

### 2.2 Dashboard (home)

```
+------------------------------------------------------------------------------+
| LOGO   Dashboard  Portfolio  History  Settings       Cash $10,000  (nick) [Out]|
+------------------------------------------------------------------------------+
| ! Connection lost, trying to reconnect...      (only visible when offline)   |
+------------------------------------------------------------------------------+
| BTC 67,000 +1.2% | ETH 3,500 -0.4% | SOL 150 +2.0% | BNB 580 +0.3%           |
+--------------------------------------------------+---------------------------+
| Coin [BTC v]   1m  5m  15m  1h  1d               | TRADE                     |
| Indicators: [ ] SMA20  [ ] RSI14  [ ] MACD       |  [ Buy ] [ Sell ]         |
| +----------------------------------------------+ |  Live price   67,000.00   |
| |                                              | |  Quantity     [______]    |
| |            candlestick chart                 | |  Fee (0.1%)        $x.xx  |
| |                                              | |  Total             $x.xx  |
| |                                              | |  Available    $10,000.00  |
| +----------------------------------------------+ |  [   Confirm Buy   ]      |
| | RSI pane  (when toggled)                     | +---------------------------+
| +----------------------------------------------+ | WATCHLIST          [+ Add]|
| | MACD pane (when toggled)                     | |  BTC  67,000   +1.2%  [x] |
| +----------------------------------------------+ |  ETH   3,500   -0.4%  [x] |
+--------------------------------------------------+---------------------------+
| LEADERBOARD  All-time   |  28 traders joined     | ALERTS            [+ New] |
|  #  Nickname    Return   Win rate  Resets        |  BTC above 70,000  [on][x]|
|  1  CryptoRaj   +42.0%   71%       0             |  ETH below 3,000   [off][x]|
|  2  MoonWalker  +38.0%   64%       1             |                           |
|  ...                                             |                           |
| Your rank: 17  |  +5.0%                          |                           |
+--------------------------------------------------+---------------------------+
| Practice money, not financial advice. Real trading carries real risk.        |
+------------------------------------------------------------------------------+
```

Dashboard states to design:

| State | What changes |
|---|---|
| Offline | Banner shown, prices grey, Buy/Sell disabled, chart keeps last candles |
| Updating | Small “Updating…” label near the ticker after a tab returns |
| Selling nothing owned | Sell tab disabled, hint: “You don’t own any BTC yet” |
| First visit | Dismissible welcome note above the ticker |
| No trades yet | Rank line reads “Make your first trade to get ranked” |

### 2.3 Portfolio

```
+------------------------------------------------------------------------------+
| (header, same as dashboard)                                                  |
+------------------------------------------------------------------------------+
| Equity $11,387.20 | Total P&L +$1,387.20 | Return +13.87% | Win rate 100%    |
| Cash $4,187.20    | Open positions 1                                         |
+------------------------------+-----------------------------------------------+
| BEST TRADE  ETH  +$393.40    | WORST TRADE  --                               |
+------------------------------+-----------------------------------------------+
| OPEN POSITIONS                                                               |
| Coin | Qty | Avg entry | Price | Value    | P&L       | P&L %   |          |
| ETH  | 2   | 3,103.10  | 3,600 | 7,200.00 | +993.80   | +16.0%  | [Sell]   |
+------------------------------------------------------------------------------+
| Empty state: "No trades yet. Pick a coin and make your first buy." [Go trade]|
+------------------------------------------------------------------------------+
```

### 2.4 History

```
+------------------------------------------------------------------------------+
| Filters: Coin [All v]  Side [All v]  From [date] To [date]  Result [All v]   |
+------------------------------------------------------------------------------+
| Time              | Coin | Side | Price    | Qty | Fee   | Realized P&L       |
| 12 Dec 10:42      | ETH  | SELL | 3,500.00 | 1   | 3.50  | +393.40            |
| 12 Dec 10:30      | ETH  | BUY  | 3,300.00 | 1   | 3.30  | --                 |
| 12 Dec 10:15      | ETH  | BUY  | 3,000.00 | 2   | 6.00  | --                 |
+------------------------------------------------------------------------------+
| Empty state: "Nothing here yet. Your trades will show up here."              |
+------------------------------------------------------------------------------+
```

### 2.5 Settings

```
+------------------------------------------------------------------------------+
| SETTINGS                                                                     |
|  Theme             ( ) Dark   ( ) Light                                      |
|  Default coin      [BTC v]                                                   |
|  Alert sound       [ on / off ]                                              |
|  Nickname          [CryptoRaj______]  [Save]                                 |
|  Username          saale            (cannot be changed)                      |
|                                                                              |
|  DANGER ZONE                                                                 |
|  [ Reset account ]    Back to $10,000. Clears trades. Reset count +1.        |
|  [ Clear all data ]   Wipes everything stored in this browser.               |
+------------------------------------------------------------------------------+
```

Both danger buttons open a confirmation dialog first.

## 3. Wireframes — mobile (under 768px)

Layout stacks in this order, and navigation becomes a **bottom tab bar**.

```
+------------------------+
| LOGO        (nick) [Out]|
+------------------------+
| ! Connection lost...   |
+------------------------+
| BTC 67,000 +1.2% >>>   |  (ticker scrolls sideways)
+------------------------+
| Coin [BTC v]           |
| 1m 5m 15m 1h 1d        |
| [ ] SMA [ ] RSI [ ] MACD|
| +--------------------+ |
| |      chart         | |
| +--------------------+ |
+------------------------+
| TRADE  [Buy] [Sell]    |
| Price / Qty / Fee /    |
| Total / Available      |
| [   Confirm Buy   ]    |
+------------------------+
| WATCHLIST              |
+------------------------+
| ALERTS                 |
+------------------------+
| LEADERBOARD (top 10)   |
| Your rank line         |
+------------------------+
| Dash | Port | Hist | Set|  (bottom bar)
+------------------------+
```

Mobile rules:
- Tables on Portfolio and History become **cards**, one per row, or scroll sideways inside their own container. The page body never scrolls sideways.
- Touch targets at least 44px tall.
- The Confirm button stays reachable without scrolling past the keyboard.

## 4. User flows

### 4.1 Entry and authentication

```mermaid
flowchart TD
    A["Visit any page"] --> B{"Logged in?"}
    B -- "No" --> C["Redirect to /login"]
    B -- "Yes" --> D["Show requested page"]
    C --> E{"Choose"}
    E -- "Log in" --> F["Enter username and password"]
    E -- "Sign up" --> G["Enter username, password, nickname"]
    E -- "Demo button" --> H["Log in as seeded trader"]
    F --> I{"Valid?"}
    I -- "No" --> F
    I -- "Yes" --> D
    G --> J{"Names free?"}
    J -- "No" --> G
    J -- "Yes" --> K["Create account with 10,000 cash"]
    K --> L["Dashboard with welcome note"]
    H --> D
```

### 4.2 First trade (the MVP path)

```mermaid
flowchart TD
    A["Dashboard"] --> B["See live prices"]
    B --> C["Pick a coin"]
    C --> D["Choose Buy and enter quantity"]
    D --> E["See price, fee, total"]
    E --> F{"Enough cash and feed live?"}
    F -- "No" --> G["Inline error or disabled button"]
    G --> D
    F -- "Yes" --> H["Confirm Buy"]
    H --> I["Trade saved, cash reduced, position created"]
    I --> J["Open Portfolio"]
    J --> K["See live P&L"]
    K --> L["Sell all or part"]
    L --> M["Realized P&L saved, cash increased"]
    M --> N["See it in History"]
```

### 4.3 Sell rules

```mermaid
flowchart TD
    A["Choose Sell"] --> B{"Own this coin?"}
    B -- "No" --> C["Sell disabled with hint"]
    B -- "Yes" --> D["Enter quantity"]
    D --> E{"Quantity at most held?"}
    E -- "No" --> F["Inline error"]
    F --> D
    E -- "Yes" --> G["Confirm Sell"]
    G --> H{"All sold?"}
    H -- "Yes" --> I["Position removed"]
    H -- "No" --> J["Position shrinks, avg entry unchanged"]
```

### 4.4 Price alert

```mermaid
flowchart TD
    A["Tap New alert"] --> B["Pick coin, price, above or below"]
    B --> C["Alert saved and on"]
    C --> D{"Live price crosses target?"}
    D -- "No" --> D
    D -- "Yes, tab open" --> E["Notify now, alert turns off"]
    D -- "Yes, tab was asleep" --> F["Notify on return: went above while you were away"]
```

### 4.5 Connection drop and recovery

```mermaid
flowchart TD
    A["Feed drops"] --> B["Banner shown, prices grey, trading disabled"]
    B --> C["Retry with growing delay"]
    C --> D{"Reconnected?"}
    D -- "No" --> C
    D -- "Yes" --> E["Banner hides, prices live"]
    E --> F["Reload recent candles to fill gaps"]
    F --> G["Trading enabled"]
```

### 4.6 Reset

```mermaid
flowchart TD
    A["Settings"] --> B["Reset account"]
    B --> C{"Confirm?"}
    C -- "No" --> A
    C -- "Yes" --> D["Cash 10,000, trades and positions cleared"]
    D --> E["Reset count plus one"]
    E --> F["Rank line: Make your first trade to get ranked"]
```

## 5. Copy deck (exact wording from the client meeting)

| Where | Text |
|---|---|
| Offline banner | Connection lost, trying to reconnect |
| Updating label | Updating… |
| Empty portfolio | No trades yet. Pick a coin and make your first buy. |
| Empty history | Nothing here yet. Your trades will show up here. |
| No alerts | No alerts yet. Get notified when a coin hits your price. |
| Unranked | Make your first trade to get ranked |
| Cannot sell | You don’t own any {coin} yet |
| Not enough cash | Not enough cash for this order |
| Too much to sell | You only hold {qty} {coin} |
| Taken name | That {username / nickname} is already taken |
| Welcome note | This is practice money, so nothing here is real. Buy a coin to start, sell whenever you like, and reset any time from Settings. |
| Disclaimer | Practice money, not financial advice. Real trading carries real risk. |
| Alert on return | {Coin} went {above / below} {price} while you were away |

## 6. Design tokens

### 6.1 Colour palette

Calm and muted, so **green and red** are the only strong colours on screen. Hex values are a starting point; check contrast when you build the mockup.

| Token | Dark (default) | Light | Used for |
|---|---|---|---|
| `bg` | `#0B0E14` | `#F5F7FB` | Page background |
| `surface` | `#131824` | `#FFFFFF` | Panels and cards |
| `surface-2` | `#1B2232` | `#EEF1F7` | Inputs, table stripes, hover |
| `border` | `#263049` | `#D8DEEA` | Dividers, outlines |
| `text` | `#E6EAF2` | `#0F1729` | Main text |
| `text-muted` | `#8A94A8` | `#5B657A` | Labels, secondary text |
| `accent` | `#4F8CFF` | `#2563EB` | Buttons, links, selected states |
| `profit` | `#22C55E` | `#15803D` | Gains, Buy button, up candles |
| `loss` | `#F6465D` | `#D92D45` | Losses, Sell button, down candles |
| `warning` | `#F5A524` | `#B7791F` | Offline banner, “updating” |
| `disabled` | `#5B657A` | `#9AA3B5` | Greyed-out prices, disabled buttons |

Implementation notes:
- Define these as CSS variables on `:root` and `:root.dark` (or Tailwind theme colours), so a theme switch only changes the class on `<html>`.
- The chart library takes its own colour options. Pass the same tokens in, and update them when the theme changes.

### 6.2 Typography

| Use | Font |
|---|---|
| UI text | Inter (fallback `system-ui, sans-serif`) |
| Prices and numbers | Same font with **tabular numbers** (`tabular-nums` in Tailwind) so digits don’t jiggle on every tick |

### 6.3 Spacing and shape

- 4px spacing scale (Tailwind default).
- Panels: `surface` background, 1px `border`, 12px rounded corners, 16px padding.
- Buttons: 8px radius, 40px tall (44px on mobile).

### 6.4 Rules for numbers and colour

- Gains: `profit` colour **plus** a `+` sign or ▲. Losses: `loss` colour **plus** a `−` sign or ▼. Never colour alone.
- Prices briefly flash green or red on change, then fade. Disable the flash for people who prefer reduced motion.
- Show money with 2 decimals, quantities with up to 6, large numbers with thousands separators.
- Offline: prices turn `disabled` grey and gain a small “stale” marker.

### 6.5 Component states to cover

| Component | States |
|---|---|
| Buy/Sell buttons | default, hover, focus, disabled (offline, no holding, invalid) |
| Inputs | default, focus, error with message |
| Ticker item | live, flashing up, flashing down, stale |
| Table row | default, hover, empty |
| Banner | hidden, offline, updating |
| Toast | success, info (alert fired), error |

## 7. Accessibility checklist

- Every input has a visible label.
- Everything works with the keyboard, with a visible focus ring.
- Banner and toasts use `aria-live` so screen readers announce them.
- Chart has a text summary nearby (coin, latest price, 24h change).
- Check colour contrast for text on each surface in both themes.

## 8. Next steps for the design

1. Redraw sections 2.2 and 3 in Figma as a **mockup** with the palette above (optional but great for the portfolio).
2. Link the screens into a **prototype**: login → dashboard → buy → portfolio → sell.
3. Build the screens in Tailwind, ticket by ticket, using these tokens.
