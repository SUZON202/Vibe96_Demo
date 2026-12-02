# CLAUDE.md — AI Coding Guide for Swad Grill

## Project Overview
**Swad Grill** is a full-stack restaurant storefront, table reservation, and **SwadPanel** admin management platform built with React, Vite (`7.3.1`), Tailwind CSS, Node.js, Express, MongoDB, and Firebase Authentication.

## Architecture
- **Frontend (`frontend/`):** React + Vite single-page application using React Router for storefront routes (`/demo`, `/demo/menu`, `/demo/reservation`, `/demo/order-tracking`), landing overview (`/`), demo login (`/demo/login`), and protected admin console routes (`/demo/dashboard`, `/demo/dashboard/orders`, `/demo/dashboard/products`, `/demo/dashboard/customers`, `/demo/dashboard/analytics`, `/demo/dashboard/settings`).
- **Backend (`backend/`):** Node.js (`>=20.10.0`) + Express 5 CommonJS REST API connected to MongoDB (`mongodb` native driver), Firebase Admin SDK for token verification, and Stripe for payments.
- **Database (`database/` & `backend/database/`):** MongoDB serves as the primary runtime database (`users`, `menu_items`, `orders`, `reservations`, `settings`). Reference SQL schema and seed scripts are provided in `database/schema.sql` and `database/seed.sql`.

## Folder Map
- `frontend/src/pages/` — Storefront, authentication, landing, and SwadPanel admin pages
- `frontend/src/providers/` — React context providers (`AuthProvider.jsx`)
- `frontend/src/routes/` — Route configuration and guards (`Routes.jsx`, `ProtectedRoute.jsx`)
- `backend/index.js` — Express application entry point, middleware setup, and route mounting
- `backend/config/` — Database and Firebase/SDK configuration helpers
- `backend/middleware/` — Authentication, role authorization, and rate-limiting middleware
- `backend/routes/` — Modular REST API endpoints (menu, orders, reservations, payments, settings, users)
- `database/` — `schema.sql` and `seed.sql` reference scripts

## Coding Conventions & Security Rules
- **No Secrets in Code:** Never commit `.env` files, real API keys, or Firebase Admin service account JSON files; always use environment variables and `.env.example`.
- **Server-Side Integrity:** Always calculate and verify order totals/prices on the server from database item records rather than trusting client-submitted prices.
- **Route Protection:** Protect all mutating and administrative API endpoints with Firebase token verification and role checks (`admin`).
- **Frontend Patterns:** Keep functional components modular, handle loading/empty/error states gracefully, and avoid hardcoded credentials.

## How to Run, Build & Test
1. **Start Backend API:**
   ```bash
   cd backend
   npm install
   npm start