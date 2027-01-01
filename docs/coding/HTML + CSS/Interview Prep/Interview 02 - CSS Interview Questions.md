# Doc Interview 02 — CSS Interview Questions

## Cheat Sheet (Quick Recall)

- Box model, specificity, flexbox vs grid.
- Positioning, responsive design, units.
- Transitions vs animations.
- CSS variables, media queries.

## Where We Are So Far

Interview 01 covered HTML. Now CSS interview questions.

## Broader Goal

The overall goal of the CSS section is styling and layout. Current step: interview prep.

## Main Content

### THINK

CSS interviews test fundamentals. Here are common CSS questions with answers. Review and practice explaining aloud.

### CONCEPT

**Q1. What is CSS, and why do we use it?**
CSS describes the look and layout of HTML. We use it to separate presentation from structure.

**Q2. Inline vs internal vs external CSS?**
Inline: `style` attribute. Internal: `<style>` in head. External: `.css` file via `<link>` (preferred).

**Q3. Advantages of external stylesheets?**
Reusability, caching, separation of concerns, maintainability.

**Q4. Relative vs absolute vs fixed vs sticky positioning?**
Relative: normal flow + offset. Absolute: relative to positioned ancestor. Fixed: relative to viewport. Sticky: scrolls then sticks.

**Q5. id vs class selectors?**
id: unique, `#name`. class: reusable, `.name`.

**Q6. Inline vs block-level in CSS?**
Inline: flows in text, no width/height. Block: new line, full width.

**Q7. Absolute vs relative units?**
Absolute: px, cm, pt. Relative: %, em, rem, vw, vh.

**Q8. Inline styles vs `<style>` block?**
Inline: on element. Style block: in head, reusable.

**Q9. CSS comments?**
`/* comment */`. Use for notes; not displayed.

**Q10. Inline vs inline-block vs flex?**
Inline: no width/height. Inline-block: inline flow + dimensions. Flex: flexbox container.

**Q11. Media queries?**
Apply CSS based on conditions (screen size, orientation).

**Q12. Transitions vs animations?**
Transitions: animate on state change. Animations: keyframe-based, can loop.

**Q13. min-width vs max-width vs min-height vs max-height?**
Constraints on dimensions.

**Q14. Types of CSS selectors?**
Element, class, ID, universal, attribute, pseudo-class, pseudo-element, combinators.

**Q15. `!important` vs inline styles?**
`!important` overrides all; inline has high specificity (1000).

**Q16. CSS Box Model?**
Content → padding → border → margin.

**Q17. Float vs Flexbox?**
Float: legacy text wrap. Flexbox: modern 1D layout.

**Q18. Grid vs Flexbox?**
Grid: 2D. Flexbox: 1D.

**Q19. Center a div horizontally and vertically?**
Flexbox: `justify-content: center; align-items: center;` or grid `place-items: center`.

**Q20. `display: flex` vs `display: inline-flex`?**
Flex: block-level container. Inline-flex: inline-level container.

**Q21. Auto margins vs Flexbox alignment?**
Auto margins center; flexbox aligns along axes.

**Q22. Media queries for responsive layouts?**
`@media (min-width: 768px) { ... }`.

**Q23. `overflow: hidden/scroll/auto`?**
hidden: clip. scroll: always scrollbar. auto: scrollbar when needed.

**Q24. Transitions: inline styles vs stylesheet?**
Both work; stylesheet preferred for maintainability.

**Q25. `object-fit` vs `background-size`?**
`object-fit` for `<img>`/`<video>`; `background-size` for CSS backgrounds.

**Q26. Responsive web design?**
Adapts to screen size (fluid layouts, media queries, flexible images).

**Q27. Margin vs padding?**
Margin: outside space. Padding: inside space.

### TEST

Review all 27 questions aloud.

## Common Mistakes

- Memorizing without understanding.
- Not practicing code examples.
- Ignoring accessibility.

## Try It Yourself

1. Answer each question aloud.
2. Code an example for each.
3. Mock interview with a peer.

## Summary

- 27 common CSS interview questions with answers.

## Next Step

CSS interview prep is complete. The HTML + CSS course is done. Keep building and practicing.

---

**In Your Own Words**

1. What is the CSS Box Model?

<details>
<summary>Sample Answer</summary>

**Answer:** Content → padding → border → margin.

</details>

2. Flexbox vs Grid?

<details>
<summary>Sample Answer</summary>

**Answer:** Flexbox = 1D; Grid = 2D.

</details>

3. What is specificity?

<details>
<summary>Sample Answer</summary>

**Answer:** The rule determining which CSS declaration applies (universal < type < class < ID < inline < !important).

</details>

4. How to center a div both ways?

<details>
<summary>Sample Answer</summary>

**Answer:** Flexbox: `justify-content: center; align-items: center;`.

</details>

5. What is responsive web design?

<details>
<summary>Sample Answer</summary>

**Answer:** Adapting layout to different screen sizes (fluid + media queries).

</details>

## What It Is NOT

- ❌ Memorization is **not** understanding.
- ❌ CSS is **not** a programming language.
- ❌ Answers are **not** a substitute for practice.

---

## Predict the Output — CSS Code Tracing

For each snippet, predict the winning value, the spacing, or the layout **before** opening the trace.

### C1 — ID vs class vs element specificity

```html
<style>
  #title { color: red; }
  .title { color: blue; }
  h1 { color: green; }
</style>
<h1 id="title" class="title">Hello</h1>
```

<details>
<summary>Trace & answer</summary>

Specificity ranks **ID (1-0-0) > class (0-1-0) > element (0-0-1)**, regardless of the order rules are written.

**Result:** the heading is **red** (`#title` wins).

📖 Lesson: Interview 02 Q15/Q16, specificity cheat line.

</details>

### C2 — Same specificity, source order decides

```css
.box { color: red; }
.box { color: blue; }
```

<details>
<summary>Trace & answer</summary>

Both selectors have identical specificity, so the cascade falls back to **source order**: the later rule wins.

**Result:** `.box` text is **blue**.

📖 Lesson: cascade order in Interview 02.

</details>

### C3 — `!important` beats inline styles

```html
<style>
  #x { color: blue; }
  p  { color: green !important; }
</style>
<p id="x" style="color: red;">Text</p>
```

<details>
<summary>Trace & answer</summary>

Normal order: inline style (`1-0-0-0`) beats ID (`1-0-0`) beats class/element. But an `!important` declaration in a stylesheet overrides **all normal declarations**, including inline ones.

**Result:** text is **green**. (Only an inline `!important` would beat the stylesheet `!important`.)

📖 Lesson: Interview 02 Q15.

</details>

### C4 — Adjacent vertical margins collapse

```html
<style>
  .a { margin-bottom: 30px; }
  .b { margin-top: 20px; }
</style>
<div class="a">A</div>
<div class="b">B</div>
```

<details>
<summary>Trace & answer</summary>

The bottom margin of `.a` and the top margin of `.b` are adjacent vertical margins; they **collapse into one** whose size is the larger of the two (they do not add).

**Result:** the gap between A and B is **30px**, not 50px. (Horizontal margins never collapse; padding/border on a parent can also prevent collapse.)

📖 Lesson: Interview 02 Q27 margin vs padding, box model Q16.

</details>

### C5 — `display: none` vs `visibility: hidden`

```html
<div class="one" style="display:none">One</div>
<div class="two" style="visibility:hidden">Two</div>
<div class="three">Three</div>
```

<details>
<summary>Trace & answer</summary>

- `display: none` removes the element from layout entirely — it takes **no space**, and children are hidden too.
- `visibility: hidden` keeps the element's box and its space — it is invisible but still occupies room.

**Result:** "Three" moves up to where "One" was; an empty gap the height of "Two" remains between the top and "Three".

📖 Lesson: Interview 02 Q23 overflow/display family.

</details>

### C6 — Absolute positioning's containing block

```html
<div class="outer" style="position: relative; height: 200px; width: 300px;">
  <div class="inner" style="position: absolute; top: 10px; right: 10px;">X</div>
</div>
```

<details>
<summary>Trace & answer</summary>

An absolutely positioned element is placed relative to its **nearest positioned ancestor** (an ancestor with `relative`, `absolute`, `fixed`, or `sticky`). `.outer` is `relative`, so it is the containing block.

**Result:** the `X` sits **10px from the top and 10px from the right of `.outer`** (the 300×200 box), not of the viewport. Without `position: relative` on `.outer`, it would position against the initial containing block (viewport/page).

📖 Lesson: Interview 02 Q4 positioning.

</details>