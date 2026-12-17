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
