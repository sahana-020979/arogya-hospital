import { Router } from 'express';
import store from '../db.js';

const router = Router();

router.get('/', (req, res) => {
  res.json(store.findAllOrders(req.query));
});

router.get('/:id', (req, res) => {
  const order = store.findOrderById(req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
});

router.post('/', (req, res) => {
  const { patientId, items } = req.body;

  if (!patientId || !items?.length) {
    return res.status(400).json({ error: 'patientId and items are required' });
  }

  const result = store.createOrder({ patientId: Number(patientId), items });
  if (result.error) return res.status(400).json({ error: result.error });
  res.status(201).json(result);
});

router.patch('/:id', (req, res) => {
  const order = store.updateOrder(req.params.id, req.body);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
});

router.delete('/:id', (req, res) => {
  const result = store.deleteOrder(req.params.id);
  if (result?.error) return res.status(400).json({ error: result.error });
  if (!result) return res.status(404).json({ error: 'Order not found' });
  res.status(204).send();
});

export default router;
