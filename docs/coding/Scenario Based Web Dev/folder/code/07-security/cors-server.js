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
