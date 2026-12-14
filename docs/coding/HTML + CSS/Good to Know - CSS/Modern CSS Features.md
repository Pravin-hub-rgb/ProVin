CSS grew up quietly while this course was being written, and the growth falls into a pattern worth seeing before the individual features: for years, things that *should* have been one line of CSS took a preprocessor, a framework, or thirty lines of JavaScript. The last few releases of the language closed most of those gaps natively. This note walks the eight that interviews name and job posts assume — each one: what it changes, one example, and where it stands (checked December 2026: every feature below is baseline in all evergreen browsers — Chrome, Firefox, Safari, Edge — none of it needs a prefix or a polyfill).

## Values That Themselves Adapt: `clamp()`, `min()`, `max()`

A heading that's 16px on a phone and 48px on a desktop, smoothly, with no breakpoint at which it jumps: that's `clamp()` — *minimum, preferred, maximum*:

```css
h1 { font-size: clamp(1.6rem, 5vw, 3.5rem); }
```

Read it: "grow with the viewport (`5vw`), but never below `1.6rem` or above `3.5rem`." The middle value does the adapting; the outer two are the guardrails. `min()` and `max()` are the same idea in one flavor — `max(16px, 2vw)` is "2vw, unless that's under 16px, then 16px." Together they replaced a whole genre of breakpoint ladders that only existed to resize one piece of text — the fluid-type and fluid-spacing answers interviewers accept as "the modern way."

## Layouts That Read Their Own Room: Container Queries

Media queries ask *the viewport*: "is the screen narrow?" A card in a wide sidebar doesn't care about the screen — it cares about *its own container*:

```css
.card-slot { container-type: inline-size; }

@container (min-width: 400px) {
  .card { display: flex; }   /* only when THIS container is roomy */
}
```

Declare a container on the parent, then query it. The same card component now works in a narrow column and a wide panel *without knowing where the page put it* — responsive components instead of responsive pages. This is arguably the biggest shift in the language since Flexbox: it moves the question from "what device?" to "what space do I actually have?"

## Aspect Ratio Without the Math

```css
.video { aspect-ratio: 16 / 9; width: 100%; }
```

Give the width, get the height — no padding-top percentages, no fixed heights, no JavaScript. `aspect-ratio` is also the one-line fix for the image-box mismatch: it reserves the right box before any content arrives (the same job `width`/`height` attributes do for `<img>`, now for any box).

## Structure Where the Language Had None

**Logical properties** rename physical directions by *flow*: `margin-inline-start` instead of `margin-left`, `padding-block-end` instead of `padding-bottom`. The point isn't verbosity — it's that "start" follows the writing direction, so the same stylesheet works for right-to-left languages (and vertical layouts) without a single override. The physical names still work; the logical ones are what new code and design systems increasingly reach for.

**Subgrid** lets a grid item become a grid *for its own children* and align to the parent's tracks:

```css
.card-row { display: grid; grid-template-columns: repeat(3, 1fr); }
.card     { display: grid; grid-row: span 3; grid-template-rows: subgrid; }
```

The payoff: title, body, and footer rows line up across every card — even when one title wraps to two lines — because all cards share the *same* three row tracks. Before subgrid, you faked this with fixed heights and got it wrong the first time every layout changed.

## Organization: `@layer` and Native Nesting

**`@layer`** makes the cascade's source order explicit and controllable:

```css
@layer base, components, utilities;
@layer components { .btn { background: blue; } }   /* loses to utilities, always */
```

Layers are ranked by the declaration at the top — `utilities` beats `components` beats `base` no matter where the rules appear in the file. That's the architecture CSS-in-JS and Tailwind ecosystems had to invent: a predictable place for "my overrides" to always win, without `!important`.

**Native nesting** brings the preprocessor's best idea to the browser:

```css
.card {
  background: white;

  &:hover { box-shadow: 0 4px 12px rgb(0 0 0 / 0.15); }

  h2 { color: #111827; }
}
```

Same rules as Sass nesting — `&` is the parent selector — but this is the *browser's* parser: no build step, DevTools shows the structure you wrote, and custom properties and media queries can sit inside the block. (The one habit that carries over unchanged: nesting is for structure, not for depth — three levels is plenty.)

## The Selector the Language Waited For: `:has()`

```css
form:has(input:invalid) { border-color: red; }   /* the form that CONTAINS a bad field */
li:has(> a:checked)     { background: #fee2e2; } /* the item whose OWN link is checked */
```

`:has()` is "the parent selector" — every CSS joke about it was real for twenty years, because matching an ancestor based on its descendants required JavaScript. Now it's a selector: style the card that contains an image, the menu with an open item, the form with an error. Its practical uses overlap with the sibling combinators you know (`:has()` generalizes them), and its reputation — a selector engine cost, discussed when it shipped — has settled into "yes, ship it" in production code.

## The One-Sentence Versions (for the night before an interview)

`clamp()` makes a value fluid between two floors; container queries make a component responsive to its own box; `aspect-ratio` reserves a box from one ratio; logical properties write direction-agnostic CSS; subgrid aligns children to the parent's tracks; `@layer` ranks stylesheets without `!important`; nesting lives in the browser now; `:has()` is the parent selector that took two decades. None of these replace the core — they're the same box model, specificity, and layout rules you already know, wearing newer clothes. That's why they're on the shelf and the fundamentals are on the path: an interviewer who asks about `:has()` is really asking whether you understand *selectors*; one who asks about container queries is asking whether you understand *why media queries exist*.

---

## In Your Own Words

1. A card must work in a 300px sidebar and a 900px panel. Why is a container query the right tool where a media query is wrong, and what are the two lines that set it up?

<details>
<summary>Show Answer</summary>

**Sample Answer:** A media query asks about the viewport — but the card's layout depends on the space *its parent* gives it, which can be narrow on a wide screen (sidebar) or wide on a narrow one. A container query answers the real question. Setup: on the parent, `container-type: inline-size;` (declaring the query container), then `@container (min-width: 400px) { … }` for the rules that apply only when that container is roomy.

</details>

2. What problem does `@layer` solve that `!important` also *seems* to solve — and why is the layer the better answer?

<details>
<summary>Show Answer</summary>

**Sample Answer:** Both force one stylesheet to beat another. But `!important` inverts the cascade permanently — it's a per-rule arms race (once used, every later rule needs a bigger hammer), it can't be undone by ordinary rules, and it leaks into everything that inherits the property. `@layer` ranks *groups* of rules once, at the top of the file: utilities always beat components, overrides always win, no individual declaration is marked, and any layer can still be beaten by a later layer declaration — control without escalation.

</details>

3. `margin-left: 0` and `margin-inline-start: 0` — when do they differ, and why does the second exist?

<details>
<summary>Show Answer</summary>

**Sample Answer:** They differ the moment the writing direction changes: in a right-to-left language (Arabic, Hebrew) or a vertical flow, "left" is the wrong edge — `margin-inline-start: 0` targets the *start* edge, which is right in RTL. The physical name is fixed; the logical name follows the flow. The second exists so one stylesheet renders correctly in every writing direction without a mirrored override file — start/end vs left/right is the same idea as before/after in logical order.

</details>
