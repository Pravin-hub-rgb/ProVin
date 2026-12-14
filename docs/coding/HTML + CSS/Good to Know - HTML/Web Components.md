Everything you've built so far lives in one dialect: tags the browser already knows, styled by CSS you wrote globally. But there's an older itch behind that setup — the one that started this whole shelf's neighborhood: *what if a page could invent its own tags?* Not `<div>` pretending to be a clock with classes and a prayer, but `<analog-clock>` — a real element, with its own behavior, its own hidden internals, and styling that can't leak in or out. That's the promise of **Web Components**, and it's the one piece of "custom HTML" the browser ships natively.

## What They Actually Are

Web Components is an umbrella term for three standards that together let you register your own element:

- **Custom elements** — `document.createElement` plus a class: you tell the browser "the tag `<user-badge>` means this code," and every occurrence of it anywhere in the page runs your lifecycle callbacks (constructor, connected to the page, attribute changed, removed).
- **Shadow DOM** — a private subtree attached to your element. Styles from the page don't pierce in, styles from inside don't bleed out. Your component's internals are encapsulated by default — the same word frameworks use, except here it's the browser doing it, not a library.
- **Templates and slots** — `<template>` holds markup that isn't rendered until cloned, and `<slot>` is the hole the *page* fills with its own content, so the consumer writes `<user-badge name="Ada">…</user-badge>` and your component decides where that content lands.

One example carries all three:

```html
<script>
  class UserBadge extends HTMLElement {
    connectedCallback() {
      const name = this.getAttribute("name") ?? "Anonymous";
      this.attachShadow({ mode: "open" }).innerHTML = `
        <style> b { color: #2563eb; font-family: sans-serif; } </style>
        <span>👤 <b>${name}</b></span>`;
    }
  }
  customElements.define("user-badge", UserBadge);
</script>

<user-badge name="Ada"></user-badge>
```

Line by line: the class extends `HTMLElement` (so it behaves like any built-in tag); `connectedCallback` fires when the element enters the page; `attachShadow` gives it a private root where the `<style>` applies *only inside* — the page's `b { color: red }` can't reach in, and this `b` style can't reach out; `customElements.define` is the registration that makes `<user-badge>` legal. The `<b>` inside the shadow is invisible to your global stylesheet — that isolation is the whole point.

## Where You'll Meet Them — and Where You Won't

Check the support note honestly: custom elements, shadow DOM, and templates have been baseline in every evergreen browser since around 2020 — this is not experimental tech, and the date has been stable for years.

But here's the pragmatic part for your stack: **in a React or Next.js project, you almost never build them.** React components give you the same composition (props in, UI out, reuse across pages) with a toolchain you already have — and the interop goes both ways: real-world design systems often *wrap* web components in React, because a `<video-player>` web component works in a React app, a Vue app, a plain PHP page, and an email-style embed, with zero rewrites. That's the actual niche: **framework-agnostic widgets** — things meant to be dropped into pages you don't control (embeds, analytics UIs, design systems shared across teams on different stacks).

The failure mode to recognize: shadow DOM's style isolation cuts both ways. Your page's design tokens don't automatically reach inside (you pass them with CSS custom properties — which inherit *into* shadow roots, the one bridge the standards leave open), and a component with no slots forces its consumer to accept your markup as-is. Web components solve distribution, not architecture.

## What This Is NOT

It is not a replacement for React, and it is not the "learn this or fall behind" topic that buzzwords make it sound like — most junior and mid front-end roles never ask you to *write* one; they may ask "what's the difference between a web component and a React component," which is a concept question, not a coding one. And it's not HTML-only: the class inside is JavaScript all the way down — the "HTML" in Web Components is the *tag* you invent, not the language you implement it with.

---

## In Your Own Words

1. What does the Shadow DOM isolate, in one sentence each — in both directions — and what's the one standard channel that still crosses the boundary?

<details>
<summary>Show Answer</summary>

**Sample Answer:** Outward: styles defined inside the component can't affect the host page (your `b` styling can't restyle the rest of the site). Inward: the page's global CSS can't reach into the component's internals (your `b { color: red }` doesn't touch the badge). The channel that still crosses: CSS custom properties inherit into shadow roots, so the page can hand the component design tokens via `var(--token)`.

</details>

2. You're on a React team and someone asks whether to build a shared date-picker as a React component or a web component. What question decides it?

<details>
<summary>Show Answer</summary>

**Sample Answer:** "Who has to consume it?" If only this React app uses it, the React component wins — same composition model, no interop layer. If pages outside your stack must embed it (a marketing site on another framework, a widget customers drop into their own pages, multiple teams on different stacks), the web component wins: it's the browser's native format, framework-agnostic by construction, and React can still wrap it.

</details>

3. Why is `customElements.define` necessary — why doesn't the class alone make `<user-badge>` work?

<details>
<summary>Show Answer</summary>

**Sample Answer:** Because the browser only knows the tags it was built with; an undefined `<user-badge>` is parsed as an unknown element with no behavior. `customElements.define("user-badge", UserBadge)` is the registration step that maps the tag name to the class — from then on the browser instantiates your class for every occurrence, fires its lifecycle callbacks (constructor, `connectedCallback`, attribute changes), and treats it like any built-in element.

</details>
