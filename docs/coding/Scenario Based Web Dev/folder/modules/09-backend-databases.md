# Module 9: Backend and Databases (A Gentle Bridge to Full Stack)

**Level:** Intermediate
**Goal:** Learn the backend ideas that frontend interviews touch, so you can talk about the whole system. You don't need to be a backend expert yet.

**Setup note for the coding agent:** Create `code/09-backend/` as a small Node project: `npm init -y && npm install express`. Files named `*.js` here are plain Node scripts.

---

## Lesson 9.1: REST API design basics

### Concept
A REST API uses URLs for **things** (nouns) and HTTP methods for **actions**.

| Action | Request | Success status |
|---|---|---|
| List posts | `GET /posts` | 200 |
| Get one | `GET /posts/42` | 200 (404 if missing) |
| Create | `POST /posts` | 201 |
| Replace | `PUT /posts/42` | 200 |
| Update part | `PATCH /posts/42` | 200 |
| Delete | `DELETE /posts/42` | 204 |

### Interview scenario
> "Design the API for a todo app. What routes and status codes do you use?"

### Strong answer
Nouns in URLs (`/todos`, not `/getTodos`), methods for actions, correct status codes, validate input (return 400 with a helpful message), paginate lists, and version the API (`/v1/...`) when it may change.

### Code example
<!-- file: 09-backend/todos-api.js -->
```js
// Run with: node todos-api.js
const express = require("express");
const app = express();
app.use(express.json());

let todos = [{ id: 1, title: "Learn HTML", done: true }];
let nextId = 2;

app.get("/v1/todos", (req, res) => res.json(todos));

app.get("/v1/todos/:id", (req, res) => {
  const todo = todos.find((t) => t.id === Number(req.params.id));
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  res.json(todo);
});

app.post("/v1/todos", (req, res) => {
  const { title } = req.body;
  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "title is required" });   // validate on the server
  }
  const todo = { id: nextId++, title: title.trim(), done: false };
  todos.push(todo);
  res.status(201).json(todo);
});

app.patch("/v1/todos/:id", (req, res) => {
  const todo = todos.find((t) => t.id === Number(req.params.id));
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  if (typeof req.body.done === "boolean") todo.done = req.body.done;
  res.json(todo);
});

app.delete("/v1/todos/:id", (req, res) => {
  todos = todos.filter((t) => t.id !== Number(req.params.id));
  res.sendStatus(204);
});

app.listen(4200, () => console.log("Todos API on http://localhost:4200"));
```

### Key takeaways
- Nouns in URLs, verbs as HTTP methods.
- Always validate input and return meaningful status codes.

### Try it yourself
Add `GET /v1/todos?done=true` filtering and `?limit=&page=` pagination.

---

## Lesson 9.2: Idempotency on the server (recap)

### Concept
You built the full version in Lesson 8.5. Here is the backend summary to recite in an interview.

### Strong answer
- `GET`, `PUT`, `DELETE` are naturally idempotent. `POST` is not, so protect important POSTs (payments, orders) with an `Idempotency-Key`.
- Store `key -> response` and a request fingerprint. First request: process and save. Repeat with the same key: return the saved response. Same key, different body: reject. Request still running: return `409` (or wait).
- In production, store keys in a database or Redis with an expiry, and make "check, then insert" atomic (a unique constraint on the key), so two simultaneous requests can't both pass the check.

### Key takeaways
- The frontend creates the key. The backend enforces it.
- Atomic check-and-insert is what prevents the true race.

---

## Lesson 9.3: Rate limiting

### Concept
Rate limiting caps how many requests a client can make in a time window. It protects against abuse, brute-force login attempts, and accidental request storms.

### Interview scenario
> "How would you stop someone hammering your login or search endpoint?"

### Strong answer
Limit requests per IP or user. Return `429 Too Many Requests` with a `Retry-After` header. Common algorithms:
- **Fixed window:** N requests per minute. Simple, but allows bursts at window edges.
- **Sliding window:** smoother and fairer, slightly more work.
- **Token bucket:** tokens refill at a steady rate, allows short bursts. Widely used.

Across several servers, keep counters in a shared store such as Redis. Mention that the frontend should handle `429` by backing off (Lesson 8.6).

### Code example
<!-- file: 09-backend/rate-limit.js -->
```js
// Run with: node rate-limit.js   then refresh http://localhost:4300 quickly
const express = require("express");
const app = express();

const WINDOW_MS = 10_000; // 10 seconds
const LIMIT = 5;          // 5 requests per window per IP
const hits = new Map();   // ip -> { start, count }

function rateLimit(req, res, next) {
  const now = Date.now();
  const entry = hits.get(req.ip);

  if (!entry || now - entry.start >= WINDOW_MS) {
    hits.set(req.ip, { start: now, count: 1 });   // new window
    return next();
  }
  if (entry.count >= LIMIT) {
    const retryAfter = Math.ceil((entry.start + WINDOW_MS - now) / 1000);
    res.set("Retry-After", String(retryAfter));
    return res.status(429).json({ error: "Too many requests", retryAfterSeconds: retryAfter });
  }
  entry.count++;
  next();
}

app.get("/", rateLimit, (req, res) => res.json({ ok: true }));
app.listen(4300, () => console.log("http://localhost:4300"));
```

### Key takeaways
- 429 plus `Retry-After`.
- Know fixed window vs token bucket in one sentence each.

### Try it yourself
Change the limiter to a token bucket.

---

## Lesson 9.4: Databases: indexes and the N+1 query problem

### Concept
- An **index** is like a book's index: the database can jump straight to matching rows instead of scanning the whole table. Indexes speed up reads but slow down writes a little and use storage.
- **N+1 problem:** 1 query to get a list, then 1 extra query *per item* to get related data. 20 posts means 21 queries. It is slow and gets worse as the list grows.

### Interview scenario
> "Your posts page makes 101 database queries to show 100 posts. What is wrong?"

### Strong answer
It is an N+1 query problem: one query for the posts, then one per post to fetch its author. Fix it with a `JOIN` or by fetching all authors in one query (`WHERE id IN (...)`) and matching them in code. Then add an index on the join/filter columns (for example `posts.author_id`) and check with `EXPLAIN`.

### Code example
<!-- file: 09-backend/n-plus-one.sql -->
```sql
-- BAD: N+1 (1 query for posts, then 1 query PER post)
SELECT * FROM posts ORDER BY created_at DESC LIMIT 100;
SELECT * FROM users WHERE id = 1;
SELECT * FROM users WHERE id = 2;
-- ...98 more

-- GOOD option 1: one JOIN query
SELECT posts.id, posts.title, users.name AS author_name
FROM posts
JOIN users ON users.id = posts.author_id
ORDER BY posts.created_at DESC
LIMIT 100;

-- GOOD option 2: two queries total
SELECT * FROM posts ORDER BY created_at DESC LIMIT 100;
SELECT * FROM users WHERE id IN (1, 2, 3 /* ...the ids from the first result */);

-- Make filtering and joining fast
CREATE INDEX idx_posts_author_id ON posts (author_id);
CREATE INDEX idx_posts_created_at ON posts (created_at);

-- See how the database will run a query
EXPLAIN SELECT * FROM posts WHERE author_id = 5;
```

### Key takeaways
- Count your queries per request. Many small queries in a loop is a red flag.
- Index the columns you filter, join, and sort on. Don't index everything.

### Try it yourself
Install SQLite or Postgres, create 100k rows, and compare `EXPLAIN` before and after adding an index.

---

## Lesson 9.5: Pagination: offset vs cursor

### Interview scenario
> "Why is `LIMIT 20 OFFSET 100000` slow, and what is the alternative?"

### Strong answer
With `OFFSET`, the database still has to walk past the first 100,000 rows, so deep pages get slower. It also gives duplicates or skipped items if rows are added while the user pages. **Keyset (cursor) pagination** says "give me 20 rows after the last id I saw", which uses an index and stays fast and stable. The trade-off: you can't jump to "page 500" directly.

### Code example
<!-- file: 09-backend/pagination.sql -->
```sql
-- Offset pagination: simple, but slow for deep pages and unstable
SELECT * FROM posts ORDER BY id DESC LIMIT 20 OFFSET 100000;

-- Cursor (keyset) pagination: fast and stable
-- First page
SELECT * FROM posts ORDER BY id DESC LIMIT 20;
-- Next page: use the last id from the previous page (say, 98765) as the cursor
SELECT * FROM posts WHERE id < 98765 ORDER BY id DESC LIMIT 20;
```

### Key takeaways
- Feeds and infinite scroll: cursor pagination. Admin tables with page numbers: offset is fine.

### Try it yourself
Return `{ items, nextCursor }` from your todos API.

---

## Lesson 9.6: Caching and the cache stampede

### Concept
**Caching** keeps a copy of expensive results in fast storage (memory or Redis). The common pattern is **cache-aside**: check the cache, and on a miss load from the database, then save to the cache with a time-to-live (TTL).

### Interview scenario (from the reel)
> "A very popular item expires from the cache. Suddenly a million requests hit the database. What happened and how do you stop it?"

### Strong answer
That is a **cache stampede** (thundering herd): when a hot key expires, every request misses at the same moment and all of them go to the database. Fixes:
- **Single-flight / mutex lock:** only one request rebuilds the value, the others wait for it.
- **Add random jitter to TTLs** so many keys don't expire together.
- **Refresh before expiry** (serve slightly stale data while refreshing in the background).

### Code example (runnable)
<!-- file: 09-backend/cache-stampede.js -->
```js
// Run with: node cache-stampede.js
const cache = new Map();      // key -> { value, expiresAt }
const inFlight = new Map();   // key -> Promise (the single shared rebuild)
let dbCalls = 0;

async function slowDatabaseQuery(key) {
  dbCalls++;
  await new Promise((r) => setTimeout(r, 200));   // pretend it is slow
  return `value-for-${key}`;
}

async function getWithCache(key, ttlMs = 1000) {
  const hit = cache.get(key);
  if (hit && hit.expiresAt > Date.now()) return hit.value;     // cache hit

  if (inFlight.has(key)) return inFlight.get(key);             // someone is already loading it: wait

  const promise = (async () => {
    try {
      const value = await slowDatabaseQuery(key);
      cache.set(key, { value, expiresAt: Date.now() + ttlMs });
      return value;
    } finally {
      inFlight.delete(key);
    }
  })();

  inFlight.set(key, promise);
  return promise;
}

async function main() {
  // 100 simultaneous requests for the same missing key
  await Promise.all(Array.from({ length: 100 }, () => getWithCache("viral-reel")));
  console.log("Database calls with single-flight:", dbCalls);   // 1, not 100
}

main();
```

### Key takeaways
- Cache-aside plus TTL is the default.
- Stampede fixes: single-flight or lock, TTL jitter, refresh ahead.
- This runs inside one process. Across many servers, use a distributed lock (for example Redis `SET key value NX PX ...`).

### Try it yourself
Comment out the `inFlight` check and watch `dbCalls` jump to 100.

---

## Lesson 9.7: "Your app went viral overnight. How do you scale the database?" (from the reel)

### Interview scenario
> "Your app suddenly gets 100x traffic. What do you do?"

### Strong answer: go step by step, cheapest first
1. **Measure** where the bottleneck is (CPU, database, network). Use monitoring and slow query logs.
2. **Quick wins:** add missing indexes, fix N+1 queries, add pagination.
3. **Vertical scaling:** a bigger machine (more RAM, CPU, faster disk). Easy, but it has a ceiling and a single point of failure.
4. **Caching** (Redis, CDN) for read-heavy data. Most apps read far more than they write.
5. **Horizontal scaling of app servers** behind a **load balancer** (servers must be stateless, so sessions live in a shared store).
6. **Read replicas:** writes go to the **primary** database, reads are served by **replicas**. Warning: replicas lag slightly behind, so right after a user writes something, read *that* from the primary ("read your own writes"), or they will see old data.
7. **Handle spikes safely:** rate limiting, queues for slow jobs (emails, video processing), and protection against cache stampede (Lesson 9.6).
8. **Later, if still needed:** sharding (splitting data across databases) or moving specific workloads to specialised stores. It is complex, so it is a last resort.

### Key takeaways
- Order matters: measure, optimise, cache, scale out, then the heavy options.
- Always mention the trade-offs (replication lag, cache invalidation, added complexity).

### Try it yourself
Draw the architecture: Browser, CDN, Load Balancer, App servers, Redis, Primary DB, Replicas.

---

## Lesson 9.8: Auth on the backend: sessions vs JWT, and password basics

### Interview scenario
> "Sessions or JWT? And how do you store passwords?"

### Strong answer
- **Session:** the server stores session data and gives the browser a random id in a cookie. Easy to revoke (delete the session). Needs shared storage when you have many servers.
- **JWT:** a signed token containing claims; the server can verify it without a lookup. Hard to revoke before expiry, so keep access tokens short-lived and rotate refresh tokens.
- Neither is "always better". Sessions are often simpler and safer for ordinary web apps.
- **Passwords:** never store plain text or a fast hash like MD5/SHA-1 alone. Use a slow, salted password hash such as **bcrypt**, **scrypt**, or **argon2**.

### Code example
<!-- file: 09-backend/password-hashing.js -->
```js
// Run with: npm install bcryptjs && node password-hashing.js
const bcrypt = require("bcryptjs");

async function main() {
  const password = "my-secret-password";

  const hash = await bcrypt.hash(password, 12);   // 12 = work factor (higher = slower = safer)
  console.log("Stored in DB:", hash);              // different every time (random salt included)

  console.log("Correct password:", await bcrypt.compare(password, hash));   // true
  console.log("Wrong password:", await bcrypt.compare("guess", hash));      // false
}

main();
```

### Key takeaways
- Use a slow, salted hash. Never invent your own crypto.
- Explain the revoke trade-off between sessions and JWTs.

### Try it yourself
Hash the same password twice and see why the two hashes differ.
