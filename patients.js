import { Router } from 'express';
import store from '../db.js';

const router = Router();

router.get('/', (req, res) => {
  res.json(store.findAllPatients(req.query));
});

router.get('/:id', (req, res) => {
  const patient = store.findPatientById(req.params.id);
  if (!patient) return res.status(404).json({ error: 'Patient not found' });
  res.json(patient);
});

router.post('/', (req, res) => {
  const { name, age, gender, bloodGroup, phone, email, address, condition, status, admissionDate } = req.body;

  if (!name?.trim() || age == null || !gender || !bloodGroup || !phone?.trim() || !condition?.trim()) {
    return res.status(400).json({
      error: 'name, age, gender, bloodGroup, phone, and condition are required',
    });
  }

  const patient = store.createPatient({
    name: name.trim(),
    age: Number(age),
    gender,
    bloodGroup,
    phone: phone.trim(),
    email: email?.trim() || '',
    address: address?.trim() || '',
    condition: condition.trim(),
    status: status || 'outpatient',
    admissionDate: admissionDate || new Date().toISOString().slice(0, 10),
  });

  res.status(201).json(patient);
});

router.patch('/:id', (req, res) => {
  const patient = store.updatePatient(req.params.id, req.body);
  if (!patient) return res.status(404).json({ error: 'Patient not found' });
  res.json(patient);
});

router.delete('/:id', (req, res) => {
  const deleted = store.deletePatient(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Patient not found' });
  res.status(204).send();
});

export default router;
