import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { seedDoctors, seedPatients, seedAppointments, seedMedicines, seedExtraMedicines, seedAyurvedicMedicines, seedOrders, departments, medicineCategories } from './seed.js';
import { generateSizeOptions, resolveVariant, adjustVariantStock, ensureSizeOptions } from './medicineOptions.js';

const gynecologyDoctors = seedDoctors.filter((d) => d.department === 'Gynecology');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, '..', 'data');
const dataPath = path.join(dataDir, 'hospital.json');

if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

function migrate(data) {
  let changed = false;
  if (!data.medicines) {
    const now = new Date().toISOString();
    data.medicineCategories = medicineCategories;
    data.medicines = seedMedicines.map((m, i) => ({ id: i + 1, ...m, created_at: now }));
    data.orders = seedOrders.map((o, i) => ({ id: i + 1, ...o, created_at: now }));
    data.nextMedicineId = seedMedicines.length + 1;
    data.nextOrderId = seedOrders.length + 1;
    changed = true;
  }
  if (!data.medicineCategories) {
    data.medicineCategories = medicineCategories;
    changed = true;
  } else if (!data.medicineCategories.includes('Ayurveda')) {
    data.medicineCategories.push('Ayurveda');
    changed = true;
  }

  for (const cat of ['Neurology', 'Orthopedics', 'Gynecology']) {
    if (data.medicineCategories && !data.medicineCategories.includes(cat)) {
      data.medicineCategories.push(cat);
      changed = true;
    }
  }

  function addMissingMedicines(meds) {
    if (!data.medicines) return false;
    const existing = new Set(data.medicines.map((m) => m.name));
    let added = false;
    const now = new Date().toISOString();
    for (const med of meds) {
      if (!existing.has(med.name)) {
        data.medicines.push({ id: data.nextMedicineId, ...med, created_at: now });
        data.nextMedicineId += 1;
        existing.add(med.name);
        added = true;
      }
    }
    return added;
  }

  if (addMissingMedicines(seedExtraMedicines)) changed = true;

  if (data.medicines?.length) {
    for (const med of data.medicines) {
      if (!med.sizeOptions?.length) {
        med.sizeOptions = generateSizeOptions(med);
        changed = true;
      }
    }
  }

  const hasAyurveda = data.medicines?.some((m) => m.category === 'Ayurveda');
  if (data.medicines && !hasAyurveda) {
    if (addMissingMedicines(seedAyurvedicMedicines)) changed = true;
  }

  if (data.departments && !data.departments.includes('Gynecology')) {
    data.departments.push('Gynecology');
    changed = true;
  }

  const hasGynecologist = data.doctors?.some((d) => d.department === 'Gynecology');
  if (data.doctors && !hasGynecologist) {
    const now = new Date().toISOString();
    for (const doc of gynecologyDoctors) {
      data.doctors.push({ id: data.nextDoctorId, ...doc, created_at: now });
      data.nextDoctorId += 1;
    }
    changed = true;
  }

  if (changed) save(data);
  return data;
}

function load() {
  if (!fs.existsSync(dataPath)) {
    const now = new Date().toISOString();
    const data = {
      departments,
      medicineCategories,
      doctors: seedDoctors.map((d, i) => ({ id: i + 1, ...d, created_at: now })),
      patients: seedPatients.map((p, i) => ({ id: i + 1, ...p, created_at: now })),
      appointments: seedAppointments.map((a, i) => ({ id: i + 1, ...a, created_at: now })),
      medicines: seedMedicines.map((m, i) => ({ id: i + 1, ...m, created_at: now })),
      orders: seedOrders.map((o, i) => ({ id: i + 1, ...o, created_at: now })),
      nextDoctorId: seedDoctors.length + 1,
      nextPatientId: seedPatients.length + 1,
      nextAppointmentId: seedAppointments.length + 1,
      nextMedicineId: seedMedicines.length + 1,
      nextOrderId: seedOrders.length + 1,
    };
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
  }
  return migrate(JSON.parse(fs.readFileSync(dataPath, 'utf8')));
}

function save(data) {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

function loadData() {
  return load();
}

const store = {
  getStats() {
    const data = loadData();
    const today = new Date().toISOString().slice(0, 10);
    const todayAppointments = data.appointments.filter((a) => a.date === today);
    return {
      totalPatients: data.patients.length,
      admittedPatients: data.patients.filter((p) => p.status === 'admitted').length,
      totalDoctors: data.doctors.length,
      availableDoctors: data.doctors.filter((d) => d.availability === 'available').length,
      totalAppointments: data.appointments.length,
      todayAppointments: todayAppointments.length,
      scheduledToday: todayAppointments.filter((a) => a.status === 'scheduled').length,
      departments: data.departments.length,
      totalMedicines: data.medicines?.length || 0,
      totalOrders: data.orders?.length || 0,
      pendingOrders: data.orders?.filter((o) => o.status === 'pending').length || 0,
    };
  },

  getDepartments() {
    return loadData().departments;
  },

  getAllData() {
    const data = loadData();
    return {
      stats: this.getStats(),
      departments: data.departments,
      patients: data.patients,
      doctors: data.doctors,
      appointments: data.appointments.map((a) => ({
        ...a,
        patientName: data.patients.find((p) => p.id === a.patientId)?.name || 'Unknown',
        doctorName: data.doctors.find((d) => d.id === a.doctorId)?.name || 'Unknown',
        department: data.doctors.find((d) => d.id === a.doctorId)?.department || '',
      })),
      medicines: data.medicines || [],
      orders: (data.orders || []).map((o) => this.enrichOrder(o, data)),
    };
  },

  findAllPatients(filters = {}) {
    const { search, status, bloodGroup } = filters;
    let patients = loadData().patients;

    if (status) patients = patients.filter((p) => p.status === status);
    if (bloodGroup) patients = patients.filter((p) => p.bloodGroup === bloodGroup);
    if (search) {
      const q = search.toLowerCase();
      patients = patients.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.condition.toLowerCase().includes(q) ||
          p.phone.includes(q) ||
          p.address.toLowerCase().includes(q)
      );
    }

    return patients.sort((a, b) => a.name.localeCompare(b.name));
  },

  findPatientById(id) {
    return loadData().patients.find((p) => p.id === Number(id));
  },

  createPatient(patient) {
    const data = loadData();
    const newPatient = { id: data.nextPatientId, ...patient, created_at: new Date().toISOString() };
    data.patients.unshift(newPatient);
    data.nextPatientId += 1;
    save(data);
    return newPatient;
  },

  updatePatient(id, updates) {
    const data = loadData();
    const index = data.patients.findIndex((p) => p.id === Number(id));
    if (index === -1) return null;
    data.patients[index] = { ...data.patients[index], ...updates };
    save(data);
    return data.patients[index];
  },

  deletePatient(id) {
    const data = loadData();
    const index = data.patients.findIndex((p) => p.id === Number(id));
    if (index === -1) return false;
    data.patients.splice(index, 1);
    data.appointments = data.appointments.filter((a) => a.patientId !== Number(id));
    if (data.orders) data.orders = data.orders.filter((o) => o.patientId !== Number(id));
    save(data);
    return true;
  },

  findAllDoctors(filters = {}) {
    const { search, department, availability } = filters;
    let doctors = loadData().doctors;

    if (department) doctors = doctors.filter((d) => d.department === department);
    if (availability) doctors = doctors.filter((d) => d.availability === availability);
    if (search) {
      const q = search.toLowerCase();
      doctors = doctors.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.specialization.toLowerCase().includes(q) ||
          d.department.toLowerCase().includes(q)
      );
    }

    return doctors.sort((a, b) => a.name.localeCompare(b.name));
  },

  findDoctorById(id) {
    return loadData().doctors.find((d) => d.id === Number(id));
  },

  createDoctor(doctor) {
    const data = loadData();
    const newDoctor = { id: data.nextDoctorId, ...doctor, created_at: new Date().toISOString() };
    data.doctors.unshift(newDoctor);
    data.nextDoctorId += 1;
    save(data);
    return newDoctor;
  },

  updateDoctor(id, updates) {
    const data = loadData();
    const index = data.doctors.findIndex((d) => d.id === Number(id));
    if (index === -1) return null;
    data.doctors[index] = { ...data.doctors[index], ...updates };
    save(data);
    return data.doctors[index];
  },

  deleteDoctor(id) {
    const data = loadData();
    const index = data.doctors.findIndex((d) => d.id === Number(id));
    if (index === -1) return false;
    data.doctors.splice(index, 1);
    data.appointments = data.appointments.filter((a) => a.doctorId !== Number(id));
    save(data);
    return true;
  },

  findAllAppointments(filters = {}) {
    const { search, status, date, doctorId, patientId } = filters;
    const data = loadData();
    let appointments = data.appointments.map((a) => ({
      ...a,
      patientName: data.patients.find((p) => p.id === a.patientId)?.name || 'Unknown',
      doctorName: data.doctors.find((d) => d.id === a.doctorId)?.name || 'Unknown',
      department: data.doctors.find((d) => d.id === a.doctorId)?.department || '',
    }));

    if (status) appointments = appointments.filter((a) => a.status === status);
    if (date) appointments = appointments.filter((a) => a.date === date);
    if (doctorId) appointments = appointments.filter((a) => a.doctorId === Number(doctorId));
    if (patientId) appointments = appointments.filter((a) => a.patientId === Number(patientId));
    if (search) {
      const q = search.toLowerCase();
      appointments = appointments.filter(
        (a) =>
          a.patientName.toLowerCase().includes(q) ||
          a.doctorName.toLowerCase().includes(q) ||
          a.notes.toLowerCase().includes(q)
      );
    }

    return appointments.sort((a, b) => {
      const dateCompare = b.date.localeCompare(a.date);
      return dateCompare !== 0 ? dateCompare : a.time.localeCompare(b.time);
    });
  },

  findAppointmentById(id) {
    const data = loadData();
    const appointment = data.appointments.find((a) => a.id === Number(id));
    if (!appointment) return null;
    return {
      ...appointment,
      patientName: data.patients.find((p) => p.id === appointment.patientId)?.name,
      doctorName: data.doctors.find((d) => d.id === appointment.doctorId)?.name,
    };
  },

  createAppointment(appointment) {
    const data = loadData();
    const newAppointment = { id: data.nextAppointmentId, ...appointment, created_at: new Date().toISOString() };
    data.appointments.unshift(newAppointment);
    data.nextAppointmentId += 1;
    save(data);
    return this.findAppointmentById(newAppointment.id);
  },

  updateAppointment(id, updates) {
    const data = loadData();
    const index = data.appointments.findIndex((a) => a.id === Number(id));
    if (index === -1) return null;
    data.appointments[index] = { ...data.appointments[index], ...updates };
    save(data);
    return this.findAppointmentById(id);
  },

  deleteAppointment(id) {
    const data = loadData();
    const index = data.appointments.findIndex((a) => a.id === Number(id));
    if (index === -1) return false;
    data.appointments.splice(index, 1);
    save(data);
    return true;
  },

  getMedicineCategories() {
    return loadData().medicineCategories || medicineCategories;
  },

  findAllMedicines(filters = {}) {
    const { search, category, availability } = filters;
    let medicines = loadData().medicines || [];

    if (category) medicines = medicines.filter((m) => m.category === category);
    if (availability === 'in-stock') medicines = medicines.filter((m) => m.stock > 0);
    if (availability === 'out-of-stock') medicines = medicines.filter((m) => m.stock === 0);
    if (search) {
      const q = search.toLowerCase();
      medicines = medicines.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.genericName.toLowerCase().includes(q) ||
          m.category.toLowerCase().includes(q)
      );
    }

    return medicines.map(ensureSizeOptions).sort((a, b) => a.name.localeCompare(b.name));
  },

  findMedicineById(id) {
    const medicine = loadData().medicines?.find((m) => m.id === Number(id));
    return medicine ? ensureSizeOptions(medicine) : null;
  },

  createMedicine(medicine) {
    const data = loadData();
    const withOptions = ensureSizeOptions(medicine);
    const newMedicine = { id: data.nextMedicineId, ...withOptions, created_at: new Date().toISOString() };
    data.medicines.unshift(newMedicine);
    data.nextMedicineId += 1;
    save(data);
    return newMedicine;
  },

  enrichOrderItems(items, data) {
    return items.map((item) => {
      const medicine = data.medicines.find((m) => m.id === item.medicineId);
      const size = item.size || medicine?.sizeOptions?.[0]?.size || medicine?.unit || '';
      return {
        ...item,
        medicineName: medicine?.name || 'Unknown',
        unit: size,
        size,
      };
    });
  },

  enrichOrder(order, data) {
    return {
      ...order,
      patientName: data.patients.find((p) => p.id === order.patientId)?.name || 'Unknown',
      items: this.enrichOrderItems(order.items, data),
    };
  },

  findAllOrders(filters = {}) {
    const { search, status, patientId } = filters;
    const data = loadData();
    let orders = (data.orders || []).map((o) => this.enrichOrder(o, data));

    if (status) orders = orders.filter((o) => o.status === status);
    if (patientId) orders = orders.filter((o) => o.patientId === Number(patientId));
    if (search) {
      const q = search.toLowerCase();
      orders = orders.filter(
        (o) =>
          o.patientName.toLowerCase().includes(q) ||
          o.items.some((i) => i.medicineName.toLowerCase().includes(q))
      );
    }

    return orders.sort((a, b) => b.orderDate.localeCompare(a.orderDate));
  },

  findOrderById(id) {
    const data = loadData();
    const order = data.orders?.find((o) => o.id === Number(id));
    if (!order) return null;
    return this.enrichOrder(order, data);
  },

  createOrder({ patientId, items }) {
    const data = loadData();
    const patient = data.patients.find((p) => p.id === patientId);
    if (!patient) return { error: 'Patient not found' };

    const orderItems = [];
    let total = 0;

    for (const item of items) {
      const medicine = data.medicines.find((m) => m.id === Number(item.medicineId));
      if (!medicine) return { error: `Medicine not found: ${item.medicineId}` };

      const quantity = Number(item.quantity) || 1;
      if (!medicine.sizeOptions?.length) medicine.sizeOptions = generateSizeOptions(medicine);
      const variant = resolveVariant(medicine, item.size);
      if (variant.stock < quantity) {
        return { error: `Insufficient stock for ${medicine.name} (${variant.size})` };
      }

      const linePrice = variant.price;
      orderItems.push({ medicineId: medicine.id, size: variant.size, quantity, price: linePrice });
      total += linePrice * quantity;
      adjustVariantStock(medicine, variant.size, -quantity);
    }

    const newOrder = {
      id: data.nextOrderId,
      patientId,
      items: orderItems,
      total,
      status: 'pending',
      orderDate: new Date().toISOString().slice(0, 10),
      created_at: new Date().toISOString(),
    };

    data.orders.unshift(newOrder);
    data.nextOrderId += 1;
    save(data);
    return this.enrichOrder(newOrder, data);
  },

  updateOrder(id, updates) {
    const data = loadData();
    const index = data.orders.findIndex((o) => o.id === Number(id));
    if (index === -1) return null;

    if (updates.status === 'cancelled' && data.orders[index].status !== 'cancelled') {
      for (const item of data.orders[index].items) {
        const medicine = data.medicines.find((m) => m.id === item.medicineId);
        if (medicine) adjustVariantStock(medicine, item.size, item.quantity);
      }
    }

    data.orders[index] = { ...data.orders[index], ...updates };
    save(data);
    return this.enrichOrder(data.orders[index], data);
  },

  deleteOrder(id) {
    const data = loadData();
    const index = data.orders.findIndex((o) => o.id === Number(id));
    if (index === -1) return false;

    const order = data.orders[index];
    if (order.status !== 'cancelled') {
      for (const item of order.items) {
        const medicine = data.medicines.find((m) => m.id === item.medicineId);
        if (medicine) adjustVariantStock(medicine, item.size, item.quantity);
      }
    }

    data.orders.splice(index, 1);
    save(data);
    return true;
  },
};

export default store;
