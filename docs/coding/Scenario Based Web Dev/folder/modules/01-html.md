# Module 1: HTML

**Level:** Beginner
**Goal:** Learn the HTML details that interviewers use to separate people who copy tutorials from people who understand the browser.

---

## Lesson 1.1: Semantic HTML and accessibility

### Concept
Use the element that *means* the thing. A `<button>` is focusable, works with Enter and Space, and is announced as a button by screen readers. A `<div>` does none of this for free.

### Interview scenario
> "A teammate made a clickable `<div onclick=...>`. What is wrong with it?"

### Common wrong answer
"Nothing, it works when I click it."

### Strong answer
It cannot be reached with the keyboard, does not respond to Enter/Space, and screen readers do not know it is a button. Best fix: use `<button>`. If you truly must use a div, add `role="button"`, `tabindex="0"`, and a keyboard handler, but that is reinventing the button.

### Code example
<!-- file: 01-html/clickable-div.html -->
```html
<!-- BAD: mouse only -->
<div class="btn" onclick="save()">Save</div>

<!-- GOOD: keyboard, screen reader, and mouse all work -->
<button type="button" onclick="save()">Save</button>

<!-- Only if you really cannot use a button -->
<div
  role="button"
  tabindex="0"
  onclick="save()"
  onkeydown="if (event.key === 'Enter' || event.key === ' ') save()"
>
  Save
</div>
```

### Key takeaways
- Pick elements by meaning: `button`, `a`, `nav`, `main`, `header`, `footer`, `label`.
- Links navigate (`<a>`), buttons do actions (`<button>`).

### Try it yourself
Press Tab through a page you built. Can you reach and use everything without a mouse?

---

## Lesson 1.2: Input types and attributes (the OTP scenario)

### Concept
Input attributes control the mobile keyboard, validation, and what the browser can auto-fill. Small attributes can fix big UX problems.

### Interview scenario (asked at OLX, per the reel)
> "Our OTP field has two problems. Users can type negative numbers, and when the OTP arrives by SMS the keyboard does not suggest it. Fix it."

### Common wrong answer
Add JavaScript to strip the minus sign, and ask users to type the code by hand.

### Strong answer
- The input is probably `type="number"`. That type allows `-`, `e`, and `.`, shows spinner arrows, and drops leading zeros (an OTP like `012345` becomes `12345`). OTPs are not really numbers, they are digit strings.
- Use `type="text"` with `inputmode="numeric"` (numeric keypad on phones) and `pattern="[0-9]*"`.
- Add `autocomplete="one-time-code"` so the phone can suggest the code from the incoming SMS right above the keyboard.

### Code example
<!-- file: 01-html/otp-input.html -->
```html
<!-- BEFORE: allows -5, e, spinner; no SMS suggestion -->
<input type="number" id="otp-bad" />

<!-- AFTER -->
<label for="otp">Enter the 6-digit code</label>
<input
  id="otp"
  name="otp"
  type="text"
  inputmode="numeric"
  pattern="[0-9]*"
  maxlength="6"
  autocomplete="one-time-code"
/>
```

### Key takeaways
- Use `type="number"` only for real quantities (age, count), never for OTP, phone, PIN, or card numbers.
- `inputmode` changes the keyboard. `autocomplete` enables auto-fill.
- Other useful values: `autocomplete="email"`, `"current-password"`, `"new-password"`, `"tel"`.

### Try it yourself
Open both inputs on your phone (use your PC's IP on the same Wi-Fi). Compare the keyboards.

---

## Lesson 1.3: `<script>`: normal vs `async` vs `defer`

### Concept
A normal `<script>` stops HTML parsing while it downloads and runs. That delays the page.

| Attribute | Download | Runs | Order kept? |
|---|---|---|---|
| none | Blocks parsing | Immediately | Yes |
| `async` | In parallel | As soon as downloaded (may interrupt parsing) | **No** |
| `defer` | In parallel | After HTML is fully parsed | **Yes** |

### Interview scenario
> "What is the difference between async and defer?"

### Strong answer
Both download in parallel without blocking the parser. `async` runs the moment it arrives, so order is not guaranteed, which is good for independent scripts like analytics. `defer` waits until parsing is done and keeps order, which is good for your app code that depends on the DOM and on other scripts.

### Code example
<!-- file: 01-html/script-loading.html -->
```html
<head>
  <!-- App code: needs the DOM and runs in order -->
  <script src="vendor.js" defer></script>
  <script src="app.js" defer></script>

  <!-- Independent: order does not matter -->
  <script src="analytics.js" async></script>
</head>
```

### Key takeaways
- Default for your own scripts: `defer`.
- `type="module"` scripts are deferred automatically.

### Try it yourself
Add `console.log(document.getElementById("x"))` in a normal script in `<head>` and in a `defer` one. Which finds the element?

---

## Lesson 1.4: Images: lazy loading, priority, and size

### Concept
Images are usually the biggest files on a page. The browser needs hints to load the right image at the right time.

### Interview scenario
> "You converted PNGs to WebP but the site is still slow. Why?" (from the reel)

### Strong answer
The problem is **priority**, not format. Browsers load images at low priority at first, so the main hero image (your LCP element) waits behind CSS and JavaScript. Add `fetchpriority="high"` to the hero image, and never put `loading="lazy"` on it. Use lazy loading only for images below the fold. Also set `width` and `height` so the page does not jump when the image arrives (that is CLS, covered in Module 6).

### Code example
<!-- file: 01-html/images.html -->
```html
<!-- Hero image: above the fold, load first -->
<img
  src="hero.webp"
  alt="Mountain at sunrise"
  width="1200"
  height="600"
  fetchpriority="high"
/>

<!-- Below the fold: load only when near the screen -->
<img
  src="gallery-1.webp"
  alt="Gallery photo 1"
  width="600"
  height="400"
  loading="lazy"
  decoding="async"
/>
```

### Key takeaways
- Hero image: `fetchpriority="high"`, no lazy.
- Other images: `loading="lazy"`.
- Always give `width` and `height`.

### Try it yourself
Run Lighthouse on a page, find the LCP element, and check whether it is lazy loaded by mistake.

---

## Lesson 1.5: Forms: submit behaviour and built-in validation

### Concept
A `<button>` inside a `<form>` is `type="submit"` by default. The browser also has free validation: `required`, `minlength`, `pattern`, `type="email"`.

### Interview scenario
> "My button inside a form reloads the page when I click it. Why?" and "How do you stop users double-submitting?"

### Strong answer
- The default button type is `submit`, so the form submits and reloads. Use `type="button"` for non-submit buttons, or call `event.preventDefault()` in the submit handler.
- To stop double-submits: disabling the button gives good UX, but it is **not** a real protection (a fast double click, a retry, or two tabs can still send two requests). The real fix is server-side with an idempotency key (Module 8, Lesson 8.5).

### Code example
<!-- file: 01-html/form-basics.html -->
```html
<form id="signup">
  <input type="email" name="email" required autocomplete="email" />
  <input type="password" name="password" minlength="8" required autocomplete="new-password" />

  <button type="submit">Create account</button>
  <button type="button" id="cancel">Cancel (will not submit)</button>
</form>

<script>
  document.getElementById("signup").addEventListener("submit", (event) => {
    event.preventDefault();            // stop the page reload
    const data = new FormData(event.target);
    console.log(Object.fromEntries(data));
  });
</script>
```

### Key takeaways
- Let the browser validate first, then validate again on the server.
- Disabling a button is UX, not security.

### Try it yourself
Remove `type="button"` from the Cancel button and watch what happens.
