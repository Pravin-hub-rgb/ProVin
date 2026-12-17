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
