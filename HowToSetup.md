# How To Setup — Swad Grill

This guide provides complete, end-to-end instructions to install, configure, seed, build, and run **Swad Grill** on a clean machine locally or using **Docker**.

---

## 1. Prerequisites
- **Node.js:** `v20.10.0` or higher (`npm` included)
- **Frontend Build Tool:** React + Vite (`7.3.1`)
- **Database:** MongoDB Atlas cluster or local MongoDB (`v6.0+`)
- **Authentication & Payments:** Firebase project (Email/Password authentication enabled) and Stripe test/live keys (optional when demo mode is active)

---

## 2. Environment Configuration
1. Copy the environment template files into active `.env` files before starting the application or Docker containers:
   ```bash
   cp .env.example .env
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env