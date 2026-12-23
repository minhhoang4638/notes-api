const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let notes = [];
let nextId = 1;

function validateNote(title, content) {
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return 'Title is required';
  }
  if (content !== undefined && typeof content === 'string' && content.length > 1000) {
    return 'Content must be 1000 characters or fewer';
  }
  return null;
}

// 1. GET /api/notes (Hỗ trợ ?sort=newest|oldest và ?q=keyword)
app.get('/api/notes', (req, res) => {
  const { sort, q } = req.query;
  let result = [...notes];

  if (q) {
    const keyword = q.toLowerCase();
    result = result.filter(
      (n) =>
        n.title.toLowerCase().includes(keyword) ||
        (n.content && n.content.toLowerCase().includes(keyword))
    );
  }

  if (sort === 'newest') {
    result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else if (sort === 'oldest') {
    result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  }

  res.status(200).json(result);
});

// 2. GET /api/notes/:id
app.get('/api/notes/:id', (req, res) => {
  const note = notes.find((n) => n.id === parseInt(req.params.id));
  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }
  res.status(200).json(note);
});

// 3. POST /api/notes
app.post('/api/notes', (req, res) => {
  const { title, content = '' } = req.body;
  const error = validateNote(title, content);
  if (error) {
    return res.status(400).json({ error });
  }

  const now = new Date().toISOString();
  const newNote = {
    id: nextId++,
    title: title.trim(),
    content,
    createdAt: now,
    updatedAt: now,
  };

  notes.push(newNote);
  res.status(201).json(newNote);
});

// 4. PUT /api/notes/:id
app.put('/api/notes/:id', (req, res) => {
  const note = notes.find((n) => n.id === parseInt(req.params.id));
  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }

  const { title, content = note.content } = req.body;
  const error = validateNote(title, content);
  if (error) {
    return res.status(400).json({ error });
  }

  note.title = title.trim();
  note.content = content;
  note.updatedAt = new Date().toISOString();

  res.status(200).json(note);
});

// 5. DELETE /api/notes/:id
app.delete('/api/notes/:id', (req, res) => {
  const index = notes.findIndex((n) => n.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Note not found' });
  }

  const deleted = notes.splice(index, 1);
  res.status(200).json({ message: 'Note deleted', note: deleted[0] });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});