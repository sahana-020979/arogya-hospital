import express from 'express';
import cors from 'cors';
import dashboardRouter from './routes/dashboard.js';
import patientsRouter from './routes/patients.js';
import doctorsRouter from './routes/doctors.js';
import appointmentsRouter from './routes/appointments.js';
import medicinesRouter from './routes/medicines.js';
import ordersRouter from './routes/orders.js';
import './db.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/dashboard', dashboardRouter);
app.use('/api/patients', patientsRouter);
app.use('/api/doctors', doctorsRouter);
app.use('/api/appointments', appointmentsRouter);
app.use('/api/medicines', medicinesRouter);
app.use('/api/orders', ordersRouter);

app.listen(PORT, () => {
  console.log(`Arogya Hospital API running on http://localhost:${PORT}`);
});
