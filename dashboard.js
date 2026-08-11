import { Router } from 'express';
import store from '../db.js';

const router = Router();

router.get('/stats', (_req, res) => {
  res.json(store.getStats());
});

router.get('/departments', (_req, res) => {
  res.json(store.getDepartments());
});

router.get('/all', (_req, res) => {
  res.json(store.getAllData());
});

export default router;
