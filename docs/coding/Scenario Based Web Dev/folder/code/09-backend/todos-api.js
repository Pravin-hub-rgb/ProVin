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
