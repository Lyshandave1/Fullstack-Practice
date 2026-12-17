# Full-Stack Auth Practice

A full-stack practice project for learning **React + TypeScript** on the frontend and **Express + bcrypt + JWT** authentication on the backend.

## Project Structure

```text
.
├── frontend/   # React + Vite + Tailwind CSS (http://localhost:5173)
└── backend/    # Express + TypeScript + JWT API (http://localhost:5000)
```

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Oxlint
- **Backend:** Node.js, Express 5, TypeScript (`tsx`), `bcrypt`, `jsonwebtoken`, `cors`

## Getting Started

Run the backend and frontend in separate terminals.

### 1. Backend (`http://localhost:5000`)

```bash
cd backend
npm install
npm run dev
```

### 2. Frontend (`http://localhost:5173`)

```bash
cd frontend
npm install
npm run dev
```

## API & Demo Credentials

- **Endpoint:** `POST http://localhost:5000/api/login`
- **Request Body:** `{ "email": "...", "password": "..." }`
- **Response:** `{ "token": "<jwt-token>" }` (expires in `1h`)

**Demo user (mocked in `backend/src/server.ts`):**
- **Email:** `admin@gmail.com`
- **Password:** `123456`

> Note: This is a practice/learning setup using an in-memory mock user and a hardcoded JWT secret. Do not use as-is in production.
