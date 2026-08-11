import { Router } from 'express';
import store from '../db.js';

const router = Router();

router.get('/', (req, res) => {
  res.json(store.findAllBooks(req.query));
});

router.get('/:id', (req, res) => {
  const book = store.findBookById(req.params.id);
  if (!book) return res.status(404).json({ error: 'Book not found' });
  res.json(book);
});

router.post('/', (req, res) => {
  const { title, author, isbn, category, publishedYear, totalCopies, shelf } = req.body;

  if (!title?.trim() || !author?.trim() || !isbn?.trim() || !category) {
    return res.status(400).json({
      error: 'title, author, isbn, and category are required',
    });
  }

  const book = store.createBook({
    title: title.trim(),
    author: author.trim(),
    isbn: isbn.trim(),
    category,
    publishedYear: Number(publishedYear) || new Date().getFullYear(),
    totalCopies: Number(totalCopies) || 1,
    shelf: shelf?.trim() || 'Unassigned',
  });

  res.status(201).json(book);
});

router.patch('/:id', (req, res) => {
  const book = store.updateBook(req.params.id, req.body);
  if (!book) return res.status(404).json({ error: 'Book not found' });
  res.json(book);
});

router.delete('/:id', (req, res) => {
  const result = store.deleteBook(req.params.id);
  if (result === false) return res.status(404).json({ error: 'Book not found' });
  if (result?.error) return res.status(400).json({ error: result.error });
  res.status(204).send();
});

export default router;
