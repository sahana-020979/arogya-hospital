import { Router } from 'express';
import store from '../db.js';

const router = Router();

router.get('/', (req, res) => {
  res.json(store.findAllMembers(req.query));
});

router.get('/:id', (req, res) => {
  const member = store.findMemberById(req.params.id);
  if (!member) return res.status(404).json({ error: 'Member not found' });
  res.json(member);
});

router.post('/', (req, res) => {
  const { name, email, phone, membershipType, status, joinDate } = req.body;

  if (!name?.trim() || !email?.trim() || !phone?.trim()) {
    return res.status(400).json({ error: 'name, email, and phone are required' });
  }

  const member = store.createMember({
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    membershipType: membershipType || 'standard',
    status: status || 'active',
    joinDate: joinDate || new Date().toISOString().slice(0, 10),
  });

  res.status(201).json(member);
});

router.patch('/:id', (req, res) => {
  const member = store.updateMember(req.params.id, req.body);
  if (!member) return res.status(404).json({ error: 'Member not found' });
  res.json(member);
});

router.delete('/:id', (req, res) => {
  const result = store.deleteMember(req.params.id);
  if (result === false) return res.status(404).json({ error: 'Member not found' });
  if (result?.error) return res.status(400).json({ error: result.error });
  res.status(204).send();
});

export default router;
