import { Router } from 'express';
import store from '../db.js';

const router = Router();

router.get('/', (req, res) => {
  res.json(store.findAllDoctors(req.query));
});

router.get('/:id', (req, res) => {
  const doctor = store.findDoctorById(req.params.id);
  if (!doctor) return res.status(404).json({ error: 'Doctor not found' });
  res.json(doctor);
});

router.post('/', (req, res) => {
  const { name, specialization, department, phone, email, experience, availability } = req.body;

  if (!name?.trim() || !specialization?.trim() || !department?.trim() || !phone?.trim()) {
    return res.status(400).json({
      error: 'name, specialization, department, and phone are required',
    });
  }

  const doctor = store.createDoctor({
    name: name.trim(),
    specialization: specialization.trim(),
    department: department.trim(),
    phone: phone.trim(),
    email: email?.trim() || '',
    experience: experience != null ? Number(experience) : 0,
    availability: availability || 'available',
  });

  res.status(201).json(doctor);
});

router.patch('/:id', (req, res) => {
  const doctor = store.updateDoctor(req.params.id, req.body);
  if (!doctor) return res.status(404).json({ error: 'Doctor not found' });
  res.json(doctor);
});

router.delete('/:id', (req, res) => {
  const deleted = store.deleteDoctor(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Doctor not found' });
  res.status(204).send();
});

export default router;
