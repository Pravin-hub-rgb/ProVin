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
