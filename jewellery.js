import { Router } from 'express';
import store from '../db.js';

const router = Router();

router.get('/', (req, res) => {
  const items = store.findAll(req.query);
  res.json(items);
});

router.get('/categories', (_req, res) => {
  res.json(store.getCategories());
});

router.get('/materials', (_req, res) => {
  res.json(store.getMaterials());
});

router.get('/stats', (_req, res) => {
  res.json(store.getStats());
});

router.get('/:id', (req, res) => {
  const item = store.findById(req.params.id);
  if (!item) return res.status(404).json({ error: 'Item not found' });
  res.json(item);
});

router.post('/', (req, res) => {
  const { name, category, material, gemstone, description, price, stock, icon, image } = req.body;

  if (!name?.trim() || !category?.trim() || !material?.trim() || !description?.trim() || price == null) {
    return res.status(400).json({
      error: 'name, category, material, description, and price are required',
    });
  }

  const item = store.create({
    name: name.trim(),
    category: category.trim(),
    material: material.trim(),
    gemstone: gemstone?.trim() || null,
    description: description.trim(),
    price: Number(price),
    stock: stock != null ? Number(stock) : 10,
    icon: icon?.trim() || '💎',
    image: image?.trim() || null,
  });

  res.status(201).json(item);
});

router.delete('/:id', (req, res) => {
  const deleted = store.delete(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Item not found' });
  res.status(204).send();
});

export default router;
