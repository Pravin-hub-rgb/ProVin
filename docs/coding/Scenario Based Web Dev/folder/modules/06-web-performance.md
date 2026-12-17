# Module 6: Web Performance

**Level:** Intermediate
**Goal:** Learn to answer "the site is slow, what do you do?" with a method: measure, find the cause, apply the right fix.

---

## Lesson 6.1: Measure first: Core Web Vitals

### Concept
Google's Core Web Vitals are three user-focused metrics:

| Metric | Measures | "Good" target |
|---|---|---|
| **LCP** (Largest Contentful Paint) | How fast the biggest visible element (hero image or heading) appears | 2.5 s or less |
| **INP** (Interaction to Next Paint) | How quickly the page responds to clicks and taps | 200 ms or less |
| **CLS** (Cumulative Layout Shift) | How much content jumps around | 0.1 or less |

INP replaced the older FID metric in 2024. **Lab data** (Lighthouse, on your machine) is good for debugging. **Field data** (real users, via tools like Chrome UX Report or the `web-vitals` library) shows what users actually experience.

### Interview scenario
> "Our site feels slow. How do you approach it?"

### Strong answer
"I don't guess. I measure with Lighthouse and the Network and Performance tabs, and check real-user data if available. Then I match the problem to a metric: slow LCP means a late or heavy hero or slow server, high INP means long JavaScript tasks, high CLS means content without reserved space. I fix the biggest cause, then measure again."

### Code example: measure in your own app
<!-- file: 06-performance/web-vitals-logging.js -->
```js
// npm install web-vitals
import { onCLS, onINP, onLCP } from "web-vitals";

function report(metric) {
  // In real life, send to your analytics endpoint
  console.log(metric.name, Math.round(metric.value), metric.rating);
  // navigator.sendBeacon("/analytics", JSON.stringify(metric));
}

onLCP(report);
onINP(report);
onCLS(report);
```

### Key takeaways
- Name the three metrics and their targets.
- Method beats tricks: measure, diagnose, fix, re-measure.

### Try it yourself
Run Lighthouse on any site and write down its LCP element.

---

## Lesson 6.2: Code splitting and the Tinder story (from the reel)

### Concept
If your whole app is one JavaScript bundle, the user downloads code for pages they may never visit. **Code splitting** breaks the bundle into chunks that load only when needed.

### Interview scenario (from the reel)
> "Tinder's web app took about 12 seconds to load. What did they do to bring it to under 5?"

As reported in the reel (based on Tinder's public engineering write-up, exact numbers may vary between sources): their JavaScript was one huge bundle. They:
1. Used **route-based code splitting** (each page its own chunk), cutting the initial payload dramatically.
2. **Prefetched** the next likely page's chunk in the background.
3. Set a **performance budget** (about 155 KB of main JavaScript and 20 KB of CSS) so the bundle can't silently grow again.

### Strong answer
Explain the cause (one giant bundle blocks everything), then the three fixes above, and say what each one buys: smaller first load, faster next navigation, and protection against regressions.

### Code example
<!-- file: 06-performance/RouteSplitting.jsx -->
```jsx
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// Each import() becomes its own JS file, downloaded only when needed
const Home = lazy(() => import("./pages/Home"));
const Settings = lazy(() => import("./pages/Settings"));

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>{" "}
        <Link
          to="/settings"
          // Prefetch the chunk as soon as the user shows intent
          onMouseEnter={() => import("./pages/Settings")}
        >
          Settings
        </Link>
      </nav>

      <Suspense fallback={<p>Loading…</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
```

<!-- file: 06-performance/vite.config.js -->
```js
// A simple performance budget in Vite: warn when a chunk is bigger than 155 KB
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 155, // in KB (the default is 500)
  },
});
```

### Key takeaways
- Split by route first, then by heavy components (charts, editors, maps).
- Prefetch what users are likely to open next.
- Enforce a budget (warnings in the build, or Lighthouse CI) so performance does not slowly decay.

### Try it yourself
Run `npm run build` and look at the list of output chunks. Which is the biggest?

---

## Lesson 6.3: The LCP image: priority beats format (from the reel)

### Concept
Browsers don't know which image is your hero. Images start at low priority, so the hero waits behind CSS and JavaScript.

### Interview scenario
> "You moved all images from PNG to WebP, but LCP is still bad. Why?"

### Strong answer
The bottleneck is **priority and discovery**, not file format. Tell the browser the hero image is critical: add `fetchpriority="high"`, make sure it is in the initial HTML (not injected by JavaScript later), never lazy load it, and optionally `<link rel="preload">` it. Smaller formats like WebP or AVIF still help, but they are the second step.

### Code example
<!-- file: 06-performance/lcp-hero.html -->
```html
<head>
  <!-- Optional: start downloading the hero before the parser even reaches the <img> -->
  <link rel="preload" as="image" href="hero.webp" fetchpriority="high" />
</head>
<body>
  <!-- Above the fold: high priority, NOT lazy -->
  <img src="hero.webp" alt="Our product" width="1200" height="600" fetchpriority="high" />

  <!-- Below the fold: lazy -->
  <img src="feature.webp" alt="Feature" width="600" height="400" loading="lazy" />
</body>
```

### Key takeaways
- Hero image: `fetchpriority="high"`, never `loading="lazy"`.
- Lazy loading is only for below-the-fold content.
- LCP has four parts: server time, discovery delay, download time, render delay. Find which one is largest.

### Try it yourself
Lighthouse tells you the LCP element and warns if it was lazy loaded. Check your own page.

---

## Lesson 6.4: Fixing CLS (layout shift)

### Interview scenario
> "Our CLS score is 0.4. Where do you look?"

### Strong answer
Find what moves (the Performance panel highlights layout shifts, and Lighthouse lists the shifting elements). The usual causes and fixes:
- Images and iframes without dimensions: set `width` and `height` or `aspect-ratio`.
- Ads and banners injected late: reserve a `min-height`.
- Web fonts swapping: use `font-display: swap` with a similar fallback font (or `optional`).
- Content inserted above existing content: insert below, or reserve space with a skeleton.

### Code example
<!-- file: 06-performance/cls-fixes.html -->
```html
<style>
  @font-face {
    font-family: "Brand";
    src: url("/fonts/brand.woff2") format("woff2");
    font-display: swap;            /* show fallback text immediately */
  }
  body { font-family: "Brand", system-ui, sans-serif; }

  .skeleton { min-height: 120px; background: linear-gradient(90deg, #eee, #f7f7f7, #eee); }
  .ad-slot  { min-height: 250px; }
</style>

<div class="ad-slot"><!-- ad loads here later, no jump --></div>
<div class="skeleton"><!-- replaced by the real card, same height --></div>
<img src="team.jpg" width="800" height="500" alt="Team" />
```

### Key takeaways
- Reserve space before content arrives.
- Never insert new content above what the user is already looking at.

### Try it yourself
Disable cache in DevTools, throttle the network, and watch which elements shift.

---

## Lesson 6.5: Fixing INP (slow interactions)

### Concept
INP is bad when JavaScript keeps the main thread busy so the page can't respond to a click. The enemy is the **long task** (50 ms or more).

### Interview scenario
> "Clicking 'Filter' freezes the page for half a second. How do you fix it?"

### Strong answer
Find the long task in the Performance panel. Then: do less work (memoise, avoid re-rendering huge lists, virtualize), do the work later or in pieces (yield to the main thread between chunks), or move it off-thread to a Web Worker. In React, `useDeferredValue` or `startTransition` keep urgent updates like typing responsive.

### Code example
<!-- file: 06-performance/yield-to-main.js -->
```js
// Process a huge array without freezing the UI
const yieldToMain = () => new Promise((resolve) => setTimeout(resolve, 0));

async function processInChunks(items, handleItem, chunkSize = 500) {
  for (let i = 0; i < items.length; i += chunkSize) {
    items.slice(i, i + chunkSize).forEach(handleItem);
    await yieldToMain();      // let the browser handle clicks and paint
  }
}

// Usage
const data = Array.from({ length: 100_000 }, (_, i) => i);
let total = 0;
processInChunks(data, (n) => { total += n; }).then(() => console.log("done", total));
```

<!-- file: 06-performance/DeferredSearch.jsx -->
```jsx
import { useDeferredValue, useMemo, useState } from "react";

export default function DeferredSearch({ items }) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);   // lags behind while typing is busy

  const results = useMemo(
    () => items.filter((x) => x.toLowerCase().includes(deferredQuery.toLowerCase())),
    [items, deferredQuery]
  );

  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" />
      <p>{results.length} results</p>
    </div>
  );
}
```

### Key takeaways
- Long tasks block interactions.
- Break up, defer, or move work off the main thread.

### Try it yourself
Record a Performance profile while clicking a slow button and find the red long-task bar.

---

## Lesson 6.6: A quick checklist for "make this site faster"

1. **Measure** (Lighthouse, Network, Performance).
2. **Send less:** compress, minify, split code, remove unused libraries, modern image formats, correct image sizes (`srcset`).
3. **Send smarter:** CDN, HTTP caching (`Cache-Control`), compression (gzip/brotli).
4. **Prioritise:** `defer` scripts, `fetchpriority` on the hero, preload critical assets, lazy load the rest.
5. **Reserve space** (CLS) and **keep the main thread free** (INP).
6. **Protect the gain:** performance budgets and Lighthouse CI.
