# Module 2: CSS

**Level:** Beginner
**Goal:** Answer the CSS questions that show up again and again, and know *why* the answer works.

---

## Lesson 2.1: Box model and units

### Concept
Every element is a box: **content, padding, border, margin**. By default `width` only covers the content, so adding padding makes the box bigger than you expect. `box-sizing: border-box` makes `width` include padding and border.

| Unit | Relative to | Use for |
|---|---|---|
| `px` | Fixed pixels | Borders, small fixed things |
| `rem` | Root font size | Font sizes, spacing (respects user settings) |
| `em` | Parent/current font size | Spacing inside a component |
| `%` | Parent size | Fluid widths |
| `vw` / `vh` | Viewport width / height | Full-screen sections |

### Interview scenario
> "I set `width: 100%` and added `padding: 20px`, and now the page scrolls sideways. Why?"

### Strong answer
With the default `content-box`, the padding is added *on top of* 100%, so the box is wider than its parent. Fix it with `box-sizing: border-box`, usually set globally.

### Code example
<!-- file: 02-css/box-model.html -->
```html
<style>
  /* The standard reset most projects use */
  *, *::before, *::after { box-sizing: border-box; }

  .parent { width: 300px; background: #eee; }
  .child  { width: 100%; padding: 20px; background: lightblue; }
  /* With border-box, .child stays exactly 300px wide */
</style>

<div class="parent"><div class="child">Fits perfectly</div></div>
```

### Key takeaways
- Put `box-sizing: border-box` on everything.
- Use `rem` for text so users who change their browser font size are respected.

### Try it yourself
Remove the reset and inspect `.child` in DevTools. See the box model diagram change.

---

## Lesson 2.2: Centering a div

### Interview scenario
> "How do you center a div horizontally and vertically?" (Asked at almost every level.)

### Strong answer
Give the modern answer first, then show you know the older ones:
1. **Flexbox:** `display:flex; justify-content:center; align-items:center;` on the parent.
2. **Grid:** `display:grid; place-items:center;` on the parent.
3. **Margin auto** (horizontal only, needs a width): `margin: 0 auto;`
4. **Absolute + transform** (older): `position:absolute; top:50%; left:50%; transform:translate(-50%,-50%);`

The parent needs a height (for example `min-height: 100vh`) for vertical centering to be visible.

### Code example
<!-- file: 02-css/centering.html -->
```html
<style>
  .flex-parent {
    min-height: 200px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #eee;
  }
  .grid-parent {
    min-height: 200px;
    display: grid;
    place-items: center;
    background: #ddd;
  }
  .box { padding: 16px; background: tomato; color: white; }
</style>

<div class="flex-parent"><div class="box">Flexbox</div></div>
<div class="grid-parent"><div class="box">Grid</div></div>
```

### Key takeaways
- Flex or grid first. Mention the others to show depth.

### Try it yourself
Center a card both ways, then make it responsive by resizing the window.

---

## Lesson 2.3: Ways to hide an element (asked very often)

### Concept
"Hidden" can mean different things: gone from the layout, invisible but still taking space, or hidden from eyes but still read by screen readers.

### Interview scenario (from the reel)
> "Tell me different ways to hide an element in CSS. What is the difference between them?"

### Strong answer (compare on three questions)

| Method | Takes space? | Clickable? | Screen readers see it? |
|---|---|---|---|
| `display: none` | No | No | No |
| `visibility: hidden` | **Yes** | No | No |
| `opacity: 0` | **Yes** | **Yes** (still receives clicks!) | **Yes** |
| `hidden` attribute | No (it is `display:none` by default) | No | No |
| Visually-hidden pattern (clip/off-screen) | Tiny or none | Focusable | **Yes** (intended) |

Also possible: `position:absolute; left:-9999px`, `transform: scale(0)`, `height:0; overflow:hidden`, `content-visibility: hidden`.

Pick by intent:
- Remove it completely: `display: none`.
- Keep layout stable (no jump): `visibility: hidden`.
- Fade animation: `opacity` (and add `pointer-events: none` if it must not be clickable).
- Text for screen readers only (like a skip link label): the visually-hidden pattern.

### Code example
<!-- file: 02-css/hide-elements.html -->
```html
<style>
  .d-none   { display: none; }
  .v-hidden { visibility: hidden; }
  .op-zero  { opacity: 0; }

  /* Hidden from eyes, still read by screen readers */
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
</style>

<button onclick="alert('I was clicked')" class="op-zero">Invisible but clickable!</button>
<p>Text before</p>
<p class="v-hidden">I still take space</p>
<p class="d-none">I take no space</p>
<p>Text after</p>
<button><span class="sr-only">Close dialog</span>X</button>
```

### Key takeaways
- Answer with a comparison, not just a list. The comparison is the point.
- `opacity: 0` elements are still clickable and still focusable. This is a classic trap.

### Try it yourself
Hover over the empty space where the `opacity: 0` button is. What happens to the cursor?

---

## Lesson 2.4: Positioning, `z-index`, and stacking contexts

### Concept
`z-index` only works on positioned elements (anything except `position: static`), and only compares elements **inside the same stacking context**. A stacking context is created by things like `position` + `z-index`, `opacity < 1`, `transform`, and `filter`.

### Interview scenario
> "I gave my modal `z-index: 9999` but it still appears behind the header. Why?"

### Common wrong answer
"Use a bigger number."

### Strong answer
The modal is probably inside a parent that creates its own stacking context. Inside that context, `9999` only competes with its siblings. The entire parent is stacked as one unit against the header. Fixes: move the modal to the top level of the page (frameworks do this with portals, for example `createPortal` in React), or remove the property that created the extra context (like `transform` on the parent).

Also know: `sticky` fails when an ancestor has `overflow: hidden/auto`, or when you forgot to set `top`.

### Code example
<!-- file: 02-css/stacking-context.html -->
```html
<style>
  header { position: relative; z-index: 10; background: navy; color: white; padding: 12px; }

  .wrapper { position: relative; z-index: 1; }   /* creates a context at level 1 */
  .modal   { position: absolute; z-index: 9999; background: gold; padding: 24px; top: -20px; }
  /* The modal is stuck inside .wrapper (level 1), so the header (level 10) wins. */
</style>

<header>Header (z-index: 10)</header>
<div class="wrapper">
  <div class="modal">Modal (z-index: 9999, still behind!)</div>
</div>
```

### Key takeaways
- `z-index` is a local contest, not a global scoreboard.
- Keep z-index values in a small documented scale (10, 20, 30...).

### Try it yourself
Set `.wrapper { z-index: auto; }` and see the modal jump in front.

---

## Lesson 2.5: Layout shift and responsive basics

### Concept
**CLS** (Cumulative Layout Shift) measures content jumping around as the page loads. Common causes: images without dimensions, late-loading banners, and web fonts swapping.

### Interview scenario
> "Users complain the button moves right when they try to tap it. What is happening and how do you fix it?"

### Strong answer
Something above the button loaded late and pushed it down (an image with no size, an ad, or a font swap). Reserve space in advance: set `width`/`height` or `aspect-ratio` on images and embeds, give banners a `min-height`, and use skeleton loaders the same size as the final content.

### Code example
<!-- file: 02-css/no-layout-shift.html -->
```html
<style>
  img { max-width: 100%; height: auto; }

  .video-box { aspect-ratio: 16 / 9; background: #ccc; }   /* space reserved */
  .banner    { min-height: 90px; }                         /* ad slot reserved */

  /* Mobile-first responsive layout */
  .cards { display: grid; gap: 16px; grid-template-columns: 1fr; }
  @media (min-width: 768px) {
    .cards { grid-template-columns: repeat(3, 1fr); }
  }
</style>

<img src="photo.jpg" width="800" height="450" alt="Photo" />
<div class="video-box"></div>
<div class="cards"><div>One</div><div>Two</div><div>Three</div></div>
```

### Key takeaways
- Reserve space before content arrives.
- Write mobile styles first, then add `min-width` media queries for bigger screens.

### Try it yourself
Throttle the network, reload a page without image sizes, and watch the layout jump. Then fix it.
