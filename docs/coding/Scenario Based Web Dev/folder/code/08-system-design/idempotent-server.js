// Run with: npm install express && node idempotent-server.js
const express = require("express");
const { randomUUID } = require("crypto");

const app = express();
app.use(express.json());

// Simple CORS so a Vite dev server can call it
app.use((req, res, next) => {
  res.set("Access-Control-Allow-Origin", "*");
  res.set("Access-Control-Allow-Headers", "Content-Type, Idempotency-Key");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

// key -> { state: "processing" | "done", code, body, fingerprint }
// In production use a database or Redis, with an expiry time.
const store = new Map();
let chargeCount = 0;

app.post("/api/pay", (req, res) => {
  const key = req.get("Idempotency-Key");
  if (!key) return res.status(400).json({ error: "Idempotency-Key header is required" });

  const fingerprint = JSON.stringify(req.body);
  const existing = store.get(key);

  if (existing) {
    if (existing.fingerprint !== fingerprint) {
      return res.status(422).json({ error: "This key was already used with a different request" });
    }
    if (existing.state === "processing") {
      return res.status(409).json({ error: "A request with this key is already in progress" });
    }
    return res.status(existing.code).json(existing.body);   // replay the saved result
  }

  store.set(key, { state: "processing", fingerprint });

  // Pretend to talk to a payment provider (takes 1 second)
  setTimeout(() => {
    chargeCount++;
    const body = { paymentId: randomUUID(), amount: req.body.amount, status: "success", chargeCount };
    store.set(key, { state: "done", code: 201, body, fingerprint });
    res.status(201).json(body);
  }, 1000);
});

app.listen(4100, () => console.log("Payments API on http://localhost:4100"));
