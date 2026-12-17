# Module 0: How the Web Works (Foundation)

**Level:** Absolute beginner
**Goal:** Understand what happens between "typing a URL" and "seeing a page". Every later module builds on this.

---

## Lesson 0.1: What happens when you type a URL and press Enter?

### Concept
A website is not "sent" as one thing. Your browser makes a series of steps, and each step can be slow or fail.

### Interview scenario
> "What happens when you type `google.com` in the browser and press Enter?"

### Common wrong answer
"The server sends the website to my browser." (Too vague. It shows no understanding of the steps.)

### Strong answer
1. **DNS lookup:** the browser turns `google.com` into an IP address.
2. **Connection:** the browser opens a TCP connection and, for `https`, a TLS handshake (encryption).
3. **HTTP request:** the browser sends `GET / HTTP/1.1` to the server.
4. **HTTP response:** the server replies with HTML (status `200`).
5. **Parsing:** the browser reads the HTML top to bottom. Whenever it finds `<link>`, `<script>`, or `<img>`, it fetches those files too.
6. **Building the page:** HTML becomes the **DOM**, CSS becomes the **CSSOM**, together they form the render tree.
7. **Layout and paint:** the browser calculates sizes and positions, then draws pixels.
8. **JavaScript runs** and can change the DOM, which may trigger layout and paint again.

Mention where things go wrong: slow DNS, slow server (TTFB), big files, render-blocking CSS/JS. This is why a strong answer scores well.

### Code example: make a request yourself
<!-- file: 00-foundation/fetch-demo.js -->
```js
// Run with: node fetch-demo.js   (Node 18+ has fetch built in)
async function main() {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");

  console.log("Status:", response.status);              // 200
  console.log("Content-Type:", response.headers.get("content-type"));

  const data = await response.json();                   // parse the body as JSON
  console.log("Body:", data);
}

main();
```

### Key takeaways
- A page load is many small requests, not one.
- DOM (structure) and CSSOM (styles) are built separately, then combined.
- Say the steps in order and name what can be slow at each step.

### Try it yourself
Open any site, open DevTools, go to the **Network** tab, reload, and count how many requests one page makes.

---

## Lesson 0.2: HTTP methods, status codes, and headers

### Concept
HTTP is the language browsers and servers speak. A **request** has a method, a URL, headers, and sometimes a body. A **response** has a status code, headers, and a body.

| Method | Meaning | Has body? | Safe to repeat? |
|---|---|---|---|
| GET | Read data | No | Yes |
| POST | Create / trigger an action | Yes | **No** (repeating can create duplicates) |
| PUT | Replace a whole resource | Yes | Yes |
| PATCH | Change part of a resource | Yes | Usually |
| DELETE | Remove a resource | No | Yes |

| Status | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 301/302 | Redirect |
| 400 | Bad request (client sent something invalid) |
| 401 | Not logged in (not authenticated) |
| 403 | Logged in but not allowed (not authorized) |
| 404 | Not found |
| 409 | Conflict |
| 429 | Too many requests (rate limited) |
| 500 | Server error |

### Interview scenario
> "What is the difference between 401 and 403?" and "Why is POST dangerous to retry but GET is not?"

### Strong answer
- 401 means "I don't know who you are." 403 means "I know who you are, but you can't do this."
- Repeating a GET gives the same result and changes nothing. Repeating a POST can create a second order or a second payment. **This idea (idempotency) comes back in Modules 8 and 9.**

### Code example: a tiny server that returns different statuses
<!-- file: 00-foundation/status-server.js -->
```js
// Run with: node status-server.js
// Then visit http://localhost:3000/ok  /missing  /forbidden  /boom
const http = require("http");

const server = http.createServer((req, res) => {
  const send = (status, body) => {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(body));
  };

  if (req.url === "/ok") return send(200, { message: "All good" });
  if (req.url === "/forbidden") return send(403, { error: "You cannot do this" });
  if (req.url === "/boom") return send(500, { error: "Server crashed" });
  send(404, { error: "Not found" });
});

server.listen(3000, () => console.log("Listening on http://localhost:3000"));
```

### Key takeaways
- Know the groups: 2xx success, 3xx redirect, 4xx client mistake, 5xx server mistake.
- GET is safe to repeat, POST is not.

### Try it yourself
Add a `/created` route that returns `201`, then call it with `fetch` and print the status.

---

## Lesson 0.3: HTTP is stateless, so how does the server know who I am?

### Concept
Each request is independent. The server does not remember you. To stay logged in, the browser sends an identifier with every request, usually a **cookie** (or a token in a header).

### Interview scenario
> "After login, how does the server know a later request is from the same user?"

### Strong answer
On login the server creates a session (or a signed token) and sends it in a `Set-Cookie` header. The browser stores it and automatically attaches it to future requests to that site. The server reads it and looks up the user.

### Code example
<!-- file: 00-foundation/cookie-server.js -->
```js
// Run with: node cookie-server.js
// Visit http://localhost:3001 twice and watch the count change.
const http = require("http");
const visits = new Map(); // sessionId -> number of visits

function parseCookies(header = "") {
  return Object.fromEntries(
    header.split(";").filter(Boolean).map((c) => c.trim().split("="))
  );
}

http
  .createServer((req, res) => {
    const cookies = parseCookies(req.headers.cookie);
    let sessionId = cookies.sid;

    if (!sessionId || !visits.has(sessionId)) {
      sessionId = Math.random().toString(36).slice(2);
      visits.set(sessionId, 0);
      // HttpOnly: JavaScript in the page cannot read this cookie
      res.setHeader("Set-Cookie", `sid=${sessionId}; HttpOnly; SameSite=Lax; Path=/`);
    }

    visits.set(sessionId, visits.get(sessionId) + 1);
    res.end(`You have visited ${visits.get(sessionId)} time(s)`);
  })
  .listen(3001, () => console.log("Listening on http://localhost:3001"));
```

### Key takeaways
- HTTP forgets you between requests. Cookies or tokens fix that.
- `HttpOnly` and `SameSite` are cookie flags you will meet again in Module 7 (Security).

### Try it yourself
Open the page in a normal window and in a private window. Why are the counts different?

---

## Lesson 0.4: Reading the Network tab

### Concept
When someone says "the site is slow", you need to find *where*. The Network tab shows every request as a bar on a timeline (the **waterfall**).

### Interview scenario
> "A page loads slowly. Where do you start?"

### Strong answer
"I measure first. In DevTools I check the Network waterfall for large files, slow server responses, and requests that block others. Then I check the Performance tab for long JavaScript tasks. I don't guess."

### What to look for
- One very long first bar: slow server (TTFB).
- Huge image or JS files: compress, resize, split.
- Many requests in a row, each waiting for the last: something is blocking.

### Key takeaways
- Measure before you optimise.
- This habit is the base of Module 6 (Performance).

### Try it yourself
Throttle the network to "Slow 4G" in DevTools and reload your favourite site. What loads last?
