# Alumni Engagement Platform (MERN) — Contribution-Based Obligation Model

This project implements an **Alumni Engagement Platform** with a **contribution-based obligation model**:

- Alumni need **3 contribution units** to unlock advanced features (e.g., hosting events/workshops).
- Backend: **Node.js + Express + MongoDB (Mongoose)** + **JWT auth**
- Frontend: **React (Vite)** + **react-router**

## Backend (API)

### Setup

1) Create an env file:

- Copy `backend/env.example` → `backend/.env` (or set variables in your shell)

2) Install + run:

```bash
cd backend
npm install
npm run dev
```

### Environment variables

- `PORT`: default `5000`
- `MONGO_URI`: Mongo connection string
- `JWT_SECRET`: JWT signing secret

### Key API endpoints

- **Auth**
  - `POST /api/auth/register`
  - `POST /api/auth/login`
- **Profiles**
  - `PUT /api/alumni/profile` (alumni only)
  - `PUT /api/student/profile` (student only)
- **Search**
  - `GET /api/alumni/search?skill=&cgpa=` (auth required)
- **Chat (stub)**
  - `POST /api/chat/message` (auth required)
- **Events**
  - `POST /api/events` (alumni only + **contribution check**)
  - `GET /api/events` (auth required)
- **Contribution**
  - `POST /api/contribution` (admin only; records & increments units)
  - `GET /api/contribution/me` (alumni only)

## Frontend (React)

### Setup

1) (Optional) Configure API base URL:

- Copy `frontend/env.example` → `frontend/.env`

2) Install + run:

```bash
cd frontend
npm install
npm run dev
```

### What to expect

- **Login/Register**
- **Role-based dashboard**
  - Alumni dashboard shows **progress bar**: “You have completed X/3 required contributions”
  - If insufficient units: advanced actions are **disabled** + tooltip
- Pages:
  - Alumni Search
  - Chat (stub)
  - Events (create event requires 3 units for alumni)
  - Contribution Status (alumni)
  - Admin: Verify Contribution (`/admin/contribution`)

## Run Without Errors (Step-by-step)

### 1) Prerequisites

- Install **Node.js 22.12+** (or latest LTS)
- Install **MongoDB Community Server** locally OR create **MongoDB Atlas** cluster

### 2) Environment files (already created)

- `backend/.env`
  - `PORT=5000`
  - `MONGO_URI=mongodb://localhost:27017/alumni_engagement` (local Mongo)
  - `JWT_SECRET=change_me_local_only`
- `frontend/.env`
  - `VITE_API_BASE_URL=http://localhost:5000`

### 3) Start MongoDB

If using local MongoDB:

- Start MongoDB service from Windows Services (`MongoDB Server`) OR run `mongod`
- Keep it running before backend start

If using MongoDB Atlas:

- Replace `MONGO_URI` in `backend/.env` with your Atlas URI:
  - `mongodb+srv://<username>:<password>@<cluster-url>/<dbName>?retryWrites=true&w=majority`
- In Atlas Network Access, allow your IP (or `0.0.0.0/0` for testing)

### 4) Start backend

```bash
cd backend
npm install
npm run dev
```

Expected logs:

- `MongoDB connected`
- `Server running on port 5000`

### 5) Start frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

If you still see `Failed to fetch`, backend is not running or MongoDB is not connected.

## Deployment (Vercel + MongoDB)

This codebase is best deployed as:

- **Frontend** on Vercel
- **Backend** on Render/Railway/other Node host
- **Database** on MongoDB Atlas

### Why not backend on Vercel directly?

Current backend uses a long-running Express server (`app.listen(...)` in `backend/server.js`), while Vercel expects serverless functions. So deploy backend to a Node server host unless you convert backend to serverless.

### Recommended deployment flow

1) Deploy MongoDB on Atlas
- Create cluster and database user
- Copy connection string

2) Deploy backend (Render/Railway)
- Root directory: `backend`
- Build command: `npm install`
- Start command: `npm start`
- Env vars:
  - `PORT=5000` (or platform-provided port)
  - `MONGO_URI=<atlas-uri>`
  - `JWT_SECRET=<strong-random-secret>`

3) Deploy frontend on Vercel
- Root directory: `frontend`
- Build command: `npm run build`
- Output directory: `dist`
- Env var in Vercel:
  - `VITE_API_BASE_URL=https://<your-backend-domain>`

4) Redeploy frontend after setting env var
- Test login/register from live site


