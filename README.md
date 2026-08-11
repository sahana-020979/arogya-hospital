# Arogya Hospital — Hospital Management System

Full-stack hospital platform with patients, doctors, appointments, pharmacy (including Ayurvedic medicines), and complete records view.

## Stack

- **Backend:** Node.js, Express, JSON storage — `http://localhost:3001`
- **Frontend:** React 19, Vite — `http://localhost:5173`

The frontend proxies all `/api/*` requests to the backend automatically.

## Quick start (both together)

```bash
npm install
npm run install:all
npm run dev
```

This starts **backend on port 3001** and **frontend on port 5173** at the same time.

## Or run separately

**Terminal 1 — Backend:**
```bash
cd backend
npm install
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

> The sidebar shows **Backend connected · port 3001** when the API is live.

## API endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/dashboard/stats` | Hospital stats |
| GET | `/api/dashboard/all` | All data (patients, doctors, medicines, orders) |
| GET | `/api/patients` | List patients |
| POST | `/api/patients` | Add patient |
| GET | `/api/doctors` | List doctors |
| GET | `/api/appointments` | List appointments |
| GET | `/api/medicines` | List medicines (`?category=Ayurveda`) |
| GET | `/api/medicines/categories` | Medicine categories |
| GET | `/api/orders` | Pharmacy orders |
| POST | `/api/orders` | Place medicine order |

## Features

- Dashboard with all patients, doctors, medicines, appointments, orders
- All Records — full internal data view
- Pharmacy with 33 medicines (15 allopathic + 18 Ayurvedic)
- English / Telugu language support
- Indian patient & doctor names
