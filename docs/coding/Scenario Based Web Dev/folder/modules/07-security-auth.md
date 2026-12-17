# Module 7: Security and Auth for Frontend Developers

**Level:** Intermediate
**Goal:** Know the common attacks and the trade-offs behind "where do I store the token?" and "why does CORS fail?"

---

## Lesson 7.1: XSS (Cross-Site Scripting)

### Concept
XSS happens when an attacker gets **their JavaScript to run on your page**, usually through user-generated content (comments, names, URLs) that you insert into the page unsafely. That script can read anything your page JS can: `localStorage`, non-HttpOnly cookies, the DOM, and it can act as the user.

### Interview scenario
> "Users can post comments. How do you stop someone posting `<script>` or `<img onerror=...>` and attacking other users?"

### Strong answer
- Never insert untrusted text as HTML. Use `textContent` (or let React escape it, which it does by default).
- Be very careful with `innerHTML` and React's `dangerouslySetInnerHTML`. If you must render user HTML, sanitise it with a library like DOMPurify.
- Add a **Content Security Policy (CSP)** header as a second layer (restrict where scripts can load from, block inline scripts).
- Sanitise/validate on the **server** too.

### Code example
<!-- file: 07-security/xss.html -->
```html
<div id="out-bad"></div>
<div id="out-good"></div>

<script>
  const userInput = '<img src=x onerror="alert(\'XSS: attacker code is running\')">';

  // BAD: the browser parses it as HTML and runs the onerror handler
  document.getElementById("out-bad").innerHTML = userInput;

  // GOOD: it is shown as plain text
  document.getElementById("out-good").textContent = userInput;
</script>
```

<!-- file: 07-security/XssReact.jsx -->
```jsx
// npm install dompurify
import DOMPurify from "dompurify";

export default function Comment({ text, html }) {
  return (
    <div>
      {/* Safe: React escapes this automatically */}
      <p>{text}</p>

      {/* Dangerous unless sanitised first */}
      <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(html) }} />
    </div>
  );
}
```

### Key takeaways
- Treat all user input as hostile.
- `textContent` over `innerHTML`. Sanitise if you must render HTML. Add CSP.

### Try it yourself
Open `xss.html` and see which line triggers the alert.

---

## Lesson 7.2: Where do you store the auth token?

### Concept
A token proves who you are. Where you store it decides how it can be stolen.

| Storage | Stolen by XSS? | Sent automatically (CSRF risk)? |
|---|---|---|
| `localStorage` / `sessionStorage` | **Yes** (any script can read it) | No |
| `HttpOnly` cookie | **No** (JS cannot read it) | **Yes**, so you need CSRF protection |
| In memory (JS variable) | Harder, but XSS can still act while the page is open | No |

### Interview scenario
> "Where would you store a JWT in a web app, and why?"

### Common wrong answer
"In localStorage, it's easiest." (Or the opposite, a flat "cookies are always safer" with no mention of the trade-off.)

### Strong answer
Both choices have a trade-off, so state it. A common safer pattern: keep a short-lived access token **in memory**, and keep the long-lived refresh token in an **`HttpOnly`, `Secure`, `SameSite`** cookie. XSS can't steal the refresh token, and `SameSite` plus CSRF protection reduce the cookie risks. The biggest rule: prevent XSS in the first place, because if attackers run code on your page, most storage options are in trouble.

### Code example: server sets a safe cookie
<!-- file: 07-security/secure-cookie-server.js -->
```js
// npm install express
const express = require("express");
const app = express();

app.post("/login", (req, res) => {
  // ...verify the user's credentials first...
  const refreshToken = "pretend-this-is-a-long-random-token";

  res.cookie("refresh_token", refreshToken, {
    httpOnly: true,          // JavaScript cannot read it (blocks XSS theft)
    secure: true,            // sent only over HTTPS
    sameSite: "lax",         // not sent on most cross-site requests (reduces CSRF)
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/auth",           // only sent to auth endpoints
  });

  res.json({ accessToken: "short-lived-token-kept-in-memory" });
});

app.listen(3002, () => console.log("http://localhost:3002"));
```

### Key takeaways
- `HttpOnly` stops JavaScript from reading a cookie.
- `Secure` = HTTPS only. `SameSite` = limit cross-site sending.
- There is no perfect answer, so explain the trade-off.

### Try it yourself
In DevTools, Application tab, compare how you can read a normal cookie in the console but not an `HttpOnly` one.

---

## Lesson 7.3: CSRF (Cross-Site Request Forgery)

### Concept
Browsers attach cookies automatically. If you are logged in to `bank.com`, a malicious page can make your browser send a request to `bank.com` and your cookie goes along for the ride.

### Interview scenario
> "If we store the session in a cookie, how do you prevent CSRF?"

### Strong answer
- Set cookies to `SameSite=Lax` or `Strict`, so the browser doesn't send them on cross-site requests.
- Use **CSRF tokens**: the server gives the page a random token, and every state-changing request (POST/PUT/DELETE) must send it back in a header. An attacker's page can't read it.
- Never change data with `GET` requests.
- Check the `Origin` header on the server.

### Code example
<!-- file: 07-security/csrf-token.js -->
```js
// Client side: send the token with every state-changing request
async function postWithCsrf(url, body) {
  const csrfToken = document.querySelector('meta[name="csrf-token"]').content;

  const response = await fetch(url, {
    method: "POST",
    credentials: "include",                       // send cookies
    headers: {
      "Content-Type": "application/json",
      "X-CSRF-Token": csrfToken,                  // an attacker's page cannot read this value
    },
    body: JSON.stringify(body),
  });
  return response.json();
}
```

### Key takeaways
- CSRF abuses automatic cookie sending. XSS abuses unsafe HTML. Do not mix them up.
- `SameSite` plus CSRF tokens is the standard combination.

### Try it yourself
Explain in your own words why `localStorage` tokens (sent manually in a header) are not vulnerable to CSRF, but are vulnerable to XSS.

---

## Lesson 7.4: CORS and preflight requests

### Concept
By default, a browser blocks a page on `app.example.com` from reading responses from `api.other.com`. **CORS** is how the *server* says "I allow that origin". CORS is enforced by the **browser**, not the server, which is why the same request works in Postman or curl.

### Interview scenario
> "My API call works in Postman but the browser shows a CORS error. Why, and how do you fix it?"

### Strong answer
Postman is not a browser, so it ignores CORS. The browser checks the response headers (`Access-Control-Allow-Origin`). Fix it **on the server**: allow the specific frontend origin. For "non-simple" requests (JSON `Content-Type`, custom headers, `PUT`/`DELETE`), the browser first sends an `OPTIONS` **preflight** request asking permission, so the server must answer it correctly. If you send cookies (`credentials: "include"`), the server must return a specific origin (not `*`) and `Access-Control-Allow-Credentials: true`.

The frontend cannot "fix" CORS, except in development with a dev proxy.

### Code example
<!-- file: 07-security/cors-server.js -->
```js
// npm install express
const express = require("express");
const app = express();

const ALLOWED_ORIGIN = "http://localhost:5173";   // your frontend (Vite default)

app.use((req, res, next) => {
  res.set("Access-Control-Allow-Origin", ALLOWED_ORIGIN);   // not "*" when using cookies
  res.set("Access-Control-Allow-Credentials", "true");
  res.set("Access-Control-Allow-Headers", "Content-Type, Idempotency-Key, X-CSRF-Token");
  res.set("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");

  if (req.method === "OPTIONS") return res.sendStatus(204);  // answer the preflight
  next();
});

app.get("/api/hello", (req, res) => res.json({ message: "CORS is configured" }));

app.listen(4000, () => console.log("API on http://localhost:4000"));
```

### Key takeaways
- CORS is a browser rule. The fix lives on the server.
- Know what a preflight (`OPTIONS`) request is.
- Wildcard `*` and credentials cannot be combined.

### Try it yourself
Call the API from a page on a different port with and without the CORS middleware, and read the console error.

---

## Lesson 7.5: Never trust the client

### Concept
Anything running in the browser can be changed by the user: disabled buttons, hidden fields, JavaScript checks, prices, even "isAdmin". Frontend validation is for **UX**, backend validation is for **security**.

### Interview scenario
> "You hid the Admin button for normal users. Is that secure?"

### Strong answer
No. Hiding a button only affects the UI. The API endpoint must check the user's permissions on every request. Similarly, never put secrets in frontend code: environment variables bundled into a frontend app (for example `VITE_*` or `NEXT_PUBLIC_*`) are public. API keys that must stay secret belong on the server.

### Code example
<!-- file: 07-security/server-side-check.js -->
```js
// Server: always verify permission, no matter what the UI shows
function requireAdmin(req, res, next) {
  if (!req.user) return res.status(401).json({ error: "Please log in" });          // who are you?
  if (req.user.role !== "admin") return res.status(403).json({ error: "Forbidden" }); // not allowed
  next();
}

// app.delete("/api/users/:id", requireAdmin, deleteUserHandler);
module.exports = { requireAdmin };
```

### Key takeaways
- Client checks = convenience. Server checks = security.
- Frontend env vars are public.
- 401 = not logged in, 403 = logged in but not allowed.

### Try it yourself
In DevTools, edit the DOM to enable a disabled button. What stops a bad action now?
