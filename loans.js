import { Router } from 'express';
import store from '../db.js';

const router = Router();

router.get('/', (req, res) => {
  res.json(store.findAllLoans(req.query));
});

router.get('/:id', (req, res) => {
  const loan = store.findLoanById(req.params.id);
  if (!loan) return res.status(404).json({ error: 'Loan not found' });
  res.json(loan);
});

router.post('/', (req, res) => {
  const { bookId, memberId, borrowDate, dueDate } = req.body;

  if (!bookId || !memberId || !dueDate) {
    return res.status(400).json({ error: 'bookId, memberId, and dueDate are required' });
  }

  const result = store.createLoan({ bookId, memberId, borrowDate, dueDate });
  if (result?.error) return res.status(400).json({ error: result.error });
  res.status(201).json(result);
});

router.patch('/:id', (req, res) => {
  const loan = store.updateLoan(req.params.id, req.body);
  if (!loan) return res.status(404).json({ error: 'Loan not found' });
  res.json(loan);
});

router.delete('/:id', (req, res) => {
  const deleted = store.deleteLoan(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Loan not found' });
  res.status(204).send();
});

export default router;
