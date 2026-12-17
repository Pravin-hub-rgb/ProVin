// Server: always verify permission, no matter what the UI shows
function requireAdmin(req, res, next) {
  if (!req.user) return res.status(401).json({ error: "Please log in" });          // who are you?
  if (req.user.role !== "admin") return res.status(403).json({ error: "Forbidden" }); // not allowed
  next();
}

// app.delete("/api/users/:id", requireAdmin, deleteUserHandler);
module.exports = { requireAdmin };
