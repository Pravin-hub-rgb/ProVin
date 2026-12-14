Four odds and ends share this note, and they share more than a folder: each is something you'll meet in job posts, legacy code, or an interviewer's name-drop — worth recognizing on sight, not worth deep study before the core is solid. In order: roles that supplement semantics, structured data beyond the JSON-LD you already wrote, JavaScript that runs off the main thread, and the tags the web retired.

## ARIA Roles: The Vocabulary for What HTML Lacks

You met the first rule of ARIA in `1.26` — *don't use ARIA if a native element does the job* — so this shelf file covers the second half: the cases where no native tag fits, and the handful of roles that come up constantly.

A role is a machine-readable statement of what an element *is*: `role="button"` on a `<div>` says "announce me as a button" (but note what it does *not* give you — keyboard handling and click semantics are still your job, which is exactly why the native `<button>` remains the better answer). The roles worth recognizing:

- **`role="alert"` / `role="status"`** — live regions: insert content inside them and screen readers announce it without focus changing. The pattern behind every "form saved!" toast.
- **`role="dialog"` with `aria-modal="true"`** — what you'd hand-build if `<dialog>` didn't exist; now mostly a fallback story.
- **`role="navigation"`, `role="main"`, `role="banner"`** — the explicit versions of `<nav>`, `<main>`, `<header>`, needed only when you *can't* use the real tag (a `<div>` inside a widget, say).
- **`aria-label`, `aria-labelledby`, `aria-hidden="true"`** — the three attributes around every role: a name for things without text, and a way to hide decorative subtrees from the reader entirely.

The mental model: **ARIA is a translation layer into the accessibility tree** — the parallel structure assistive tech actually navigates. Get the native elements right and you never need the translation; reach for roles only where the translation is genuinely missing. Support: ARIA itself is ancient and universal — but *which* roles and attributes are honored varies by screen reader, which is one more reason native-first beats role-first.

## Structured Data: Beyond the JSON-LD Block

`1.20` already gave you the version that matters — a `<script type="application/ld+json">` block in Schema.org vocabulary, validated by Google's Rich Results Test. The wider picture is short: that JSON-LD is one of *three* historical ways to attach structured data, the other two being **microdata** (attributes like `itemscope`/`itemprop` written directly on the elements — visible in the markup, harder to maintain) and **RDFa** (a similar attribute approach from an earlier era). JSON-LD won: it's what Google recommends, what every documentation example uses, and what you'll see in production — so the recognition-level takeaway is simply *if you meet `itemscope` in old markup, it's the same idea as your JSON-LD block, in the losing format.*

The other half of the topic is vocabulary breadth: Schema.org defines types far beyond `Article` — `Product`, `Recipe`, `Event`, `FAQPage`, `Organization`, `LocalBusiness` — each with its own properties, each unlocking a different rich result (price stars, cooking times, event dates). You don't memorize them; you match the type to the page and let the validator tell you what's missing.

## Web Workers: JavaScript That Leaves the Main Thread

Every script you've written runs on the **main thread** — the same thread that draws frames and handles clicks. Give it a heavy loop and the page freezes: input stops, animations stutter, because the browser can't paint while your code computes. A **web worker** is a second thread your page can spawn, running its own JavaScript in the background:

```js
// main.js
const worker = new Worker("heavy.js");
worker.postMessage({ numbers: [1, 2, 3, 4] });
worker.onmessage = (e) => console.log("sum:", e.data);   // "sum: 10"

// heavy.js  (separate file, no DOM access)
self.onmessage = (e) => {
  const sum = e.data.numbers.reduce((a, b) => a + b, 0);
  self.postMessage(sum);
};
```

The contract, in one line each: `postMessage` **copies** data to the other side (structured clone — no shared objects), the worker has **no access to the DOM** (there's no `document` on that thread), and work that must update the UI sends a message back to the main thread, which does the rendering. That's the pattern behind every "processing…" spinner: heavy parsing, image filtering, or data crunching in a worker, results delivered by message. Recognition level: know *why* (main thread = frame budget) and *what* (messages, no DOM); the scheduling libraries built on top (Comlink, worker pools) are names for later.

## Obsolete Elements: The Tags the Web Retired

View-source of any page from around 2008 and you'll meet the graveyard: `<center>`, `<font color="red">`, `<big>`, `<strike>`, `<marquee>`, `<blink>`, plus presentational attributes like `align` and `bgcolor`. They were removed from the HTML standard (around HTML5's finalization) for one reason that by now you can state without memorizing: **they describe appearance, not meaning** — and appearance is CSS's job. `<center>` became `text-align: center` or `margin: auto`; `<font>` became a `color` declaration; `<marquee>` became an animation (or, better, nothing).

Browsers still render most of them — compatibility is why the graveyard isn't empty — so the two real skills are: (1) when you meet them in old code or a legacy codebase, know the modern replacement instantly (it's always "a CSS property you already own"), and (2) understand *why* they were cut, because that's the interview version: presentational markup locked style into the document, blocked reuse (the same content couldn't be restyled for another design), and mixed two jobs the platform had already separated. `<blink>` and `<marquee>` are the famous punchlines; `<center>` and `<font>` are the ones you'll actually encounter.

---

## In Your Own Words

1. A teammate adds `role="button"` to a `<div onclick>` and calls it accessible. What did the role fix, and what did it leave broken — and what's the first-rule alternative?

<details>
<summary>Show Answer</summary>

**Sample Answer:** The role fixes the *announcement* — screen readers now say "button." Left broken: keyboard access (a `<div>` isn't focusable, and `Enter`/`Space` fire nothing), plus focus styling and native press behavior — role changes the label, not the behavior. The first-rule alternative: use `<button>` and style it — the native tag carries role, keyboard handling, and announcements together, which is why "don't use ARIA if a native element fits" comes first.

</details>

2. Why does a long loop on the main thread freeze the page, and what's the worker's two-message contract for not freezing it?

<details>
<summary>Show Answer</summary>

**Sample Answer:** The main thread does everything — run script, handle input, paint frames — so a loop that never yields blocks painting and event handling: the page freezes. The worker contract: send the heavy input with `postMessage` (data is copied, not shared), get the result back with `postMessage` on the worker side and `onmessage` on the main side; the worker never touches the DOM, so rendering continues smoothly while it computes.

</details>

3. Give the modern CSS replacement for each: `<center>`, `<font color="…">`, `<marquee>`.

<details>
<summary>Show Answer</summary>

**Sample Answer:** `<center>` → `text-align: center` on the container (or `margin: 0 auto` for a block's horizontal centering). `<font color="…">` → `color: …` in a stylesheet rule (ideally on a class, not a selector-by-tag habit). `<marquee>` → a `@keyframes` animation — or, more often, nothing, since moving text is usually a design mistake; the point of all three replacements is the same: appearance lives in CSS, meaning lives in markup.

</details>
