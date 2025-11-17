const express = require('express');
const cors = require('cors'); // optional but useful
const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json()); // parse JSON body

// In-memory "database"
let books = [
  { id: "1", title: "The Alchemist", author: "Paulo Coelho" },
  { id: "2", title: "Clean Code", author: "Robert C. Martin" }
];

// Helper to generate IDs
const generateId = () => Date.now().toString();

// Routes
app.get('/books', (req, res) => {
  res.json(books);
});

app.get('/books/:id', (req, res) => {
  const { id } = req.params;
  const book = books.find(b => b.id === id);
  if (!book) return res.status(404).json({ error: 'Book not found' });
  res.json(book);
});

app.post('/books', (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) {
    return res.status(400).json({ error: 'title and author are required' });
  }
  const newBook = { id: generateId(), title, author };
  books.push(newBook);
  res.status(201).json(newBook);
});

app.put('/books/:id', (req, res) => {
  const { id } = req.params;
  const { title, author } = req.body;
  const idx = books.findIndex(b => b.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Book not found' });

  if (title !== undefined) books[idx].title = title;
  if (author !== undefined) books[idx].author = author;

  res.json(books[idx]);
});

app.delete('/books/:id', (req, res) => {
  const { id } = req.params;
  const exists = books.some(b => b.id === id);
  if (!exists) return res.status(404).json({ error: 'Book not found' });
  books = books.filter(b => b.id !== id);
  res.status(204).send();
});

// health check
app.get('/', (req, res) => res.send('Books API is running'));

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
