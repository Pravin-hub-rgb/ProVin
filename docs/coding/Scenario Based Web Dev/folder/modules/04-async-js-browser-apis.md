# Module 4: Async JavaScript and Browser APIs

**Level:** Beginner to intermediate
**Goal:** Learn the built-in browser tools that most courses skip, like Broadcast Channel, and when to use each one.

---

## Lesson 4.1: Promises, `async/await`, and error handling

### Concept
A promise is a placeholder for a value that arrives later. It is *pending*, then *fulfilled* or *rejected*. `async/await` is a cleaner way to write the same thing.

### Interview scenario
> "You need data from three APIs. What is the difference between `Promise.all`, `allSettled`, `race`, and `any`?"

### Strong answer
- `Promise.all`: wait for all, **fails fast** if any one fails.
- `Promise.allSettled`: wait for all, never fails, gives each result (use when partial success is fine).
- `Promise.race`: first one to *finish* (success or failure) wins (good for timeouts).
- `Promise.any`: first one to *succeed* wins.

Also: run independent requests in parallel, not one after another with `await`.

### Code example
<!-- file: 04-async-browser-apis/promises.js -->
```js
// Run with: node promises.js
const wait = (ms, value, fail = false) =>
  new Promise((resolve, reject) =>
    setTimeout(() => (fail ? reject(new Error(value)) : resolve(value)), ms)
  );

async function main() {
  // Slow: sequential, takes about 600 ms
  console.time("sequential");
  await wait(200, "a"); await wait(200, "b"); await wait(200, "c");
  console.timeEnd("sequential");

  // Fast: parallel, takes about 200 ms
  console.time("parallel");
  const results = await Promise.all([wait(200, "a"), wait(200, "b"), wait(200, "c")]);
  console.timeEnd("parallel");
  console.log(results);

  // Partial success
  const settled = await Promise.allSettled([wait(100, "ok"), wait(100, "bad", true)]);
  console.log(settled.map((r) => r.status));   // ["fulfilled", "rejected"]

  // Always handle errors
  try {
    await wait(50, "boom", true);
  } catch (error) {
    console.log("Caught:", error.message);
  }
}

main();
```

### Key takeaways
- Independent requests go in `Promise.all`.
- Every `await` needs a `try/catch` somewhere above it.

### Try it yourself
Use `Promise.race` with a timeout promise so a slow request gives up after 2 seconds.

---

## Lesson 4.2: `fetch` and `AbortController` (cancel old requests)

### Concept
`fetch` does not reject on HTTP errors like 404 or 500. It only rejects on network failure. Check `response.ok`. `AbortController` lets you cancel a request that is no longer needed.

### Interview scenario
> "A user types fast in a search box. Sometimes the results shown are for an older word. Why, and how do you fix it?"

### Strong answer
It is a **race condition**. Request 1 (slow) can finish after request 2 (fast), so old results overwrite new ones. Fix: cancel the previous request with `AbortController` before starting a new one (plus debounce).

### Code example
<!-- file: 04-async-browser-apis/abortable-search.js -->
```js
// Browser or Node 18+
let currentController = null;

async function search(text) {
  currentController?.abort();                    // cancel the previous request
  currentController = new AbortController();

  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts?q=${encodeURIComponent(text)}`,
      { signal: currentController.signal }
    );
    if (!response.ok) throw new Error(`HTTP ${response.status}`);   // fetch does not do this for you
    const data = await response.json();
    console.log(`Results for "${text}":`, data.length);
  } catch (error) {
    if (error.name === "AbortError") return;     // expected, ignore
    console.error("Search failed:", error);
  }
}

search("a");
search("ab");
search("abc");    // only this one finishes; the first two are aborted
```

### Key takeaways
- Check `response.ok` yourself.
- Abort stale requests. The same idea appears in React effects (Module 5).

### Try it yourself
Add a 5-second timeout using `AbortSignal.timeout(5000)`.

---

## Lesson 4.3: Cross-tab logout with the Broadcast Channel API

### Concept
Tabs of the same site, in the same browser, can send messages to each other with `BroadcastChannel`. No server needed.

### Interview scenario (from the reel)
> "A user logs out in one tab. How do you log them out in all other open tabs immediately?"

### Common wrong answers
- WebSockets or Server-Sent Events: they need a server connection just to talk between two tabs in the *same browser*, which is wasteful.
- Polling every few seconds: wastes battery and network, and is not instant.

### Strong answer
Use `BroadcastChannel`. On logout, clear local auth state and post a `LOGOUT` message. Every other tab listens and logs itself out instantly. Same origin and same browser only.

Be honest about limits: this does not log out other *devices* (that needs server-side session invalidation), and the tab that sends the message does not receive its own message. The older fallback is the `storage` event, which fires in other tabs when `localStorage` changes.

### Code example
<!-- file: 04-async-browser-apis/auth-sync.mjs -->
```js
// auth-sync.mjs: import this in every page of your app
const authChannel = new BroadcastChannel("auth");

function clearSession() {
  localStorage.removeItem("user");          // or clear your app state / memory token
}

function redirectToLogin() {
  window.location.href = "/login";
}

export function logout() {
  clearSession();
  authChannel.postMessage({ type: "LOGOUT" });   // tell the other tabs
  redirectToLogin();
}

// Listen in every tab
authChannel.onmessage = (event) => {
  if (event.data?.type === "LOGOUT") {
    clearSession();
    redirectToLogin();
  }
};

// Fallback for very old browsers: the storage event
window.addEventListener("storage", (event) => {
  if (event.key === "user" && event.newValue === null) {
    redirectToLogin();
  }
});
```

<!-- file: 04-async-browser-apis/broadcast-demo.html -->
```html
<!-- Open this file in TWO tabs (serve it with: npx serve .), click Send in one -->
<button id="send">Send "hello" to other tabs</button>
<ul id="log"></ul>

<script>
  const channel = new BroadcastChannel("demo");
  document.getElementById("send").onclick = () =>
    channel.postMessage({ text: "hello", at: new Date().toLocaleTimeString() });

  channel.onmessage = (event) => {
    const li = document.createElement("li");
    li.textContent = `Got "${event.data.text}" at ${event.data.at}`;   // textContent is XSS-safe
    document.getElementById("log").append(li);
  };
</script>
```

### Key takeaways
- Same browser, same origin, no server: `BroadcastChannel`.
- Different devices need the server.
- In React, create the channel in `useEffect` and call `channel.close()` in the cleanup.

### Try it yourself
Also sync a "theme changed" event (dark/light) across tabs.

---

## Lesson 4.4: Storage: which one and when?

### Interview scenario
> "Where would you store a theme preference? A shopping cart? An auth token? A large offline dataset?"

### Strong answer

| Storage | Size | Lifetime | Sent to server automatically? | Readable by JS? |
|---|---|---|---|---|
| `localStorage` | ~5 MB | Until cleared | No | Yes |
| `sessionStorage` | ~5 MB | Until the tab closes | No | Yes |
| Cookies | ~4 KB | Set by you | **Yes, on every request** | No if `HttpOnly` |
| IndexedDB | Large (hundreds of MB+) | Until cleared | No | Yes (async) |

- Theme: `localStorage`.
- Form draft for one tab: `sessionStorage`.
- Session or auth: an `HttpOnly` cookie (Module 7 explains why).
- Big offline data: IndexedDB.
- `localStorage` is synchronous and only stores strings, so do not store huge data there.

### Code example
<!-- file: 04-async-browser-apis/storage.js -->
```js
// Browser only
localStorage.setItem("theme", "dark");
console.log(localStorage.getItem("theme"));          // "dark"

// Only strings! Objects need JSON
const cart = [{ id: 1, qty: 2 }];
localStorage.setItem("cart", JSON.stringify(cart));
const saved = JSON.parse(localStorage.getItem("cart") ?? "[]");
console.log(saved);

// Always guard: storage can throw (private mode, quota full)
function safeSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    console.warn("Could not save:", error.name);
  }
}
safeSet("draft", "hello");
```

### Key takeaways
- Never put secrets in `localStorage`.
- Wrap storage calls in `try/catch`.

### Try it yourself
Open two tabs, change `localStorage` in one, and listen for the `storage` event in the other.

---

## Lesson 4.5: `IntersectionObserver` instead of scroll listeners

### Concept
`IntersectionObserver` tells you when an element enters or leaves the screen, without running code on every scroll event.

### Interview scenario
> "How do you implement lazy loading or infinite scroll efficiently?"

### Strong answer
Do not listen to `scroll` and measure positions on every event, that is heavy and janky. Observe a "sentinel" element at the bottom of the list with `IntersectionObserver`. When it becomes visible, load the next page.

### Code example
<!-- file: 04-async-browser-apis/infinite-scroll.html -->
```html
<ul id="list"></ul>
<div id="sentinel" style="height: 1px"></div>

<script>
  let page = 0;
  const list = document.getElementById("list");

  function loadMore() {
    for (let i = 0; i < 20; i++) {
      const li = document.createElement("li");
      li.textContent = `Item ${page * 20 + i + 1}`;
      list.append(li);
    }
    page++;
  }

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) loadMore();     // sentinel is visible: load next batch
  }, { rootMargin: "200px" });                      // start loading a bit early

  loadMore();
  observer.observe(document.getElementById("sentinel"));
</script>
```

### Key takeaways
- Sentinel plus `IntersectionObserver` is the standard infinite-scroll pattern.
- Also used for lazy images, "animate when visible", and view tracking.

### Try it yourself
Stop loading after page 10 and show "No more items".

---

## Lesson 4.6: Web Workers and Service Workers (the big picture)

### Concept
- **Web Worker:** runs JavaScript on a separate thread so heavy work does not freeze the page. Workers cannot touch the DOM.
- **Service Worker:** a script that sits between your page and the network. It enables offline mode, caching, and push notifications.

### Interview scenario
> "Your page freezes for 3 seconds when the user uploads a big CSV and you parse it. What do you do?"

### Strong answer
Parsing runs on the main thread, which also handles clicks and painting, so the UI is blocked. Move the heavy work into a Web Worker and send the result back with `postMessage`. (Second option: break the work into small chunks and yield between them.)

### Code example
<!-- file: 04-async-browser-apis/worker-main.js -->
```js
// main.js (runs on the page)
const worker = new Worker("worker.js");

worker.onmessage = (event) => {
  console.log("Sum from worker:", event.data);
};

worker.postMessage({ count: 500_000_000 });   // UI stays responsive meanwhile
```

<!-- file: 04-async-browser-apis/worker.js -->
```js
// worker.js (runs on a separate thread)
self.onmessage = (event) => {
  let sum = 0;
  for (let i = 0; i < event.data.count; i++) sum += i;
  self.postMessage(sum);
};
```

### Key takeaways
- Heavy CPU work: Web Worker.
- Offline and caching: Service Worker.
- Neither can access the DOM directly.

### Try it yourself
Run the loop on the main thread and try clicking a button while it runs. Then move it to the worker.
