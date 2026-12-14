The main path taught you the two workhorses of putting other things on a page: `<iframe>` for whole pages inside pages (with YouTube as the everyday case), and `<img>` for pictures (with `srcset` for picking the right file). This note covers the three extras that orbit those two — the attributes that make embedding *safe*, the tag that makes images *art-directed*, and the attribute that makes any element *editable*. All three are recognition-level: know what they're for, recognize the syntax, move on.

## `sandbox`: Locking the iframe's Jail Cell

An `<iframe>` loads someone else's page inside yours — and if that page runs script, its script runs with the power of *your* origin's reputation unless you say otherwise. The `sandbox` attribute is the set of locks:

```html
<iframe src="https://example.com/widget.html"
        sandbox="allow-scripts allow-same-origin"></iframe>
```

With no value at all, `sandbox` is maximum restriction: no scripts, no forms, no popups, no same-origin access — the embedded page is a static picture. Each `allow-*` token unlocks one capability: `allow-scripts` (run JavaScript), `allow-same-origin` (treat it as coming from its real origin — cookies and storage work), `allow-popups`, `allow-forms`, `allow-top-navigation` (let it change *your* page's URL — almost never given). The trap worth knowing: `allow-scripts` **plus** `allow-same-origin` on a same-origin iframe effectively removes the sandbox, because the page can reach out and touch the sandboxing parent — stacking those two on untrusted content is the mistake security questions are built to catch.

Related and newer: the `allow` attribute manages *permissions* instead (camera, microphone, autoplay — `<iframe allow="camera; microphone">`), which is why a modern YouTube embed carries `allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"`. Support: `sandbox` has been solid for well over a decade; `allow` replaced the older `allowfullscreen`-style attributes and is baseline in every current browser.

## `<picture>`: When One File Isn't Enough

`srcset` (which you met in `1.11`) solves *size* — same image, different resolutions. `<picture>` solves *choice* — different images depending on the screen or the browser:

```html
<picture>
  <source srcset="hero-wide.jpg" media="(min-width: 800px)">
  <source srcset="hero-narrow.jpg">
  <img src="hero-fallback.jpg" alt="Hikers at sunrise">
</picture>
```

Read it as a decision list the browser walks top to bottom: on a screen 800px or wider, use the wide crop; otherwise the narrow one; whatever the browser, the `<img>` inside is the final fallback — and it's also the element screen readers and old browsers see, so `alt` lives there, never on `<source>`. This is **art direction**: not the same photo at more pixels, but a *different crop* — the wide shot for desktop, the tight portrait for phones — because a resized desktop hero always crops something that matters. Format switching is the sibling use: `<source type="image/avif">` first, `type="image/webp"` second, `<img>` JPEG last, so each browser gets the newest format it understands and nobody gets a broken image.

Support: `<picture>` and `<source>` are baseline across all evergreen browsers and have been for years; the formats inside (AVIF, WebP) are now equally safe, with JPEG as the universal floor.

## `contenteditable`: An Attribute That Turns Any Element Into an Editor

```html
<div contenteditable="true">
  Click here and type — this div is now a text editor.
</div>
```

That's the whole feature: any element with `contenteditable` accepts typed input in place, and the browser handles selection, caret, copy-paste, and undo history. It's how "rich text" boxes on the web are built — a `contenteditable` div (or the older `<textarea>`-based editors layered on top) is what a comment box, a note app, or a CMS's editing surface actually is under the hood. Variants: `contenteditable=""` and `contenteditable="true"` both enable it; `contenteditable="plaintext-only"` (supported in all current browsers as of 2024–25) accepts text but strips pasted formatting — the sane default for note fields.

Two honest caveats. It's *editing markup*, not structured content: the browser will happily produce whatever nesting it feels like when someone pastes from Word — which is why serious editors rebuild the DOM on every input (the browser-repairs-your-markup problem from `1.25`, now with consequences). And it's not a form field: `contenteditable` content isn't submitted with a form — your JavaScript reads `element.innerText` and sends it yourself. The old `document.execCommand` API that powered this for years is deprecated; modern editors use `beforeinput` events and the Input Events spec instead — names to recognize if you ever open the source of an editor library.

## The Pattern Behind All Three

Each of these is the browser shipping behavior you'd otherwise script: `sandbox` is an iframe permission system declared in HTML, `<picture>` is responsive image *selection* (not just selection of resolution) declared in HTML, `contenteditable` is an editor surface declared in HTML. That's the same deal every file on this shelf keeps offering — recognize the declaration, know what it unlocks, and save the implementation for the day a job post actually needs it.

---

## In Your Own Words

1. Why is combining `allow-scripts` with `allow-same-origin` on a sandboxed iframe dangerous, and what's the safer pattern for untrusted content?

<details>
<summary>Show Answer</summary>

**Sample Answer:** Together they let the embedded script run *and* access its real origin — and if the iframe is same-origin with the parent (or can reach it), the script can reach out through the DOM and effectively escape the sandbox. The safer pattern: for untrusted content, drop `allow-same-origin` (keep scripts isolated from its own origin's cookies/storage), or don't embed it at all — maximum restriction is the zero-token default, and each `allow-*` should be justified individually.

</details>

2. `srcset` and `<picture>` both involve "picking an image." What's the difference in what they choose?

<details>
<summary>Show Answer</summary>

**Sample Answer:** `srcset` chooses between versions of the *same* image — different pixel widths of one asset, so the browser picks the sharpest file for the slot and density. `<picture>` chooses between *different images* — art-directed crops for different screen sizes, or different formats (AVIF → WebP → JPEG) per browser support. Same picture at more pixels vs a genuinely different file.

</details>

3. A `contenteditable` div's text doesn't get submitted with the form. How does its content reach the server, and what's the paste-related trap?

<details>
<summary>Show Answer</summary>

**Sample Answer:** It's not a form control, so your JavaScript must read it (`el.innerText` or `innerHTML`) and include it in the request yourself — fetch/XHR with the value in the body. The paste trap: people paste rich content from Word or the web, and the browser inserts whatever markup it brings, producing inconsistent nesting (the same class of repair problem as misnested HTML, but now inside an editable region) — which is why editors listen to `beforeinput`, sanitize, and often restrict paste to plaintext.

</details>
