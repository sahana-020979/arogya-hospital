import { Router } from 'express';
import store from '../db.js';

const router = Router();

router.get('/categories', (_req, res) => {
  res.json(store.getMedicineCategories());
});

router.get('/', (req, res) => {
  res.json(store.findAllMedicines(req.query));
});

router.get('/:id', (req, res) => {
  const medicine = store.findMedicineById(req.params.id);
  if (!medicine) return res.status(404).json({ error: 'Medicine not found' });
  res.json(medicine);
});

router.post('/', (req, res) => {
  const { name, genericName, category, price, stock, unit, description, prescriptionRequired } = req.body;

  if (!name?.trim() || !category?.trim() || price == null) {
    return res.status(400).json({ error: 'name, category, and price are required' });
  }

  const medicine = store.createMedicine({
    name: name.trim(),
    genericName: genericName?.trim() || '',
    category: category.trim(),
    price: Number(price),
    stock: stock != null ? Number(stock) : 50,
    unit: unit?.trim() || '1 pack',
    description: description?.trim() || '',
    prescriptionRequired: !!prescriptionRequired,
  });

  res.status(201).json(medicine);
});

export default router;
