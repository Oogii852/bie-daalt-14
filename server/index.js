const express = require("express");
const app = express();
app.use(express.json());

// In-memory "database"
let books = [
  { id: 1, title: "Clean Code", author: "Robert Martin", year: 2008, genre: "Programming" },
  { id: 2, title: "The Pragmatic Programmer", author: "Andrew Hunt", year: 1999, genre: "Programming" },
  { id: 3, title: "Design Patterns", author: "Gang of Four", year: 1994, genre: "Programming" },
];
let nextId = 4;

// ── GET /books ─ list all books ─────────────────────────────────────────────
app.get("/books", (req, res) => {
  const { genre } = req.query;
  const result = genre
    ? books.filter((b) => b.genre.toLowerCase() === genre.toLowerCase())
    : books;
  res.json({ total: result.length, books: result });
});

// ── GET /books/:id ─ single book ────────────────────────────────────────────
app.get("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: "Book not found", id: req.params.id });
  res.json(book);
});

// ── POST /books ─ create book ───────────────────────────────────────────────
app.post("/books", (req, res) => {
  const { title, author, year, genre } = req.body;

  // Body validation → 400
  const missing = [];
  if (!title) missing.push("title");
  if (!author) missing.push("author");
  if (!year) missing.push("year");
  if (missing.length > 0) {
    return res.status(400).json({ error: "Missing required fields", missing });
  }
  if (typeof year !== "number" || year < 1000 || year > new Date().getFullYear()) {
    return res.status(400).json({ error: "Invalid year", year });
  }

  const book = { id: nextId++, title, author, year, genre: genre || "General" };
  books.push(book);
  res.status(201).json(book);
});

// ── PUT /books/:id ─ update book ────────────────────────────────────────────
app.put("/books/:id", (req, res) => {
  const idx = books.findIndex((b) => b.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Book not found" });

  const { title, author, year, genre } = req.body;
  if (year !== undefined && (typeof year !== "number" || year < 1000)) {
    return res.status(400).json({ error: "Invalid year" });
  }

  books[idx] = { ...books[idx], ...(title && { title }), ...(author && { author }), ...(year && { year }), ...(genre && { genre }) };
  res.json(books[idx]);
});

// ── DELETE /books/:id ─ delete book ─────────────────────────────────────────
app.delete("/books/:id", (req, res) => {
  const idx = books.findIndex((b) => b.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Book not found" });
  books.splice(idx, 1);
  res.status(204).send();
});

// ── GET /health ─ health check ──────────────────────────────────────────────
app.get("/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime(), timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`📚 Book API running on http://localhost:${PORT}`));

module.exports = app;
