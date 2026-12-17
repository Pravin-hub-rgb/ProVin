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
