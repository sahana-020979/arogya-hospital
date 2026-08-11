import { Router } from 'express';
import store from '../db.js';

const router = Router();

router.get('/', (req, res) => {
  res.json(store.findAllAppointments(req.query));
});

router.get('/:id', (req, res) => {
  const appointment = store.findAppointmentById(req.params.id);
  if (!appointment) return res.status(404).json({ error: 'Appointment not found' });
  res.json(appointment);
});

router.post('/', (req, res) => {
  const { patientId, doctorId, date, time, type, status, notes } = req.body;

  if (!patientId || !doctorId || !date || !time || !type) {
    return res.status(400).json({
      error: 'patientId, doctorId, date, time, and type are required',
    });
  }

  if (!store.findPatientById(patientId)) {
    return res.status(400).json({ error: 'Patient not found' });
  }
  if (!store.findDoctorById(doctorId)) {
    return res.status(400).json({ error: 'Doctor not found' });
  }

  const appointment = store.createAppointment({
    patientId: Number(patientId),
    doctorId: Number(doctorId),
    date,
    time,
    type,
    status: status || 'scheduled',
    notes: notes?.trim() || '',
  });

  res.status(201).json(appointment);
});

router.patch('/:id', (req, res) => {
  const appointment = store.updateAppointment(req.params.id, req.body);
  if (!appointment) return res.status(404).json({ error: 'Appointment not found' });
  res.json(appointment);
});

router.delete('/:id', (req, res) => {
  const deleted = store.deleteAppointment(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Appointment not found' });
  res.status(204).send();
});

export default router;
