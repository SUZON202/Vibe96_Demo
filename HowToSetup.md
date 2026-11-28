# How To Setup — Swad Grill

This guide provides step-by-step instructions to install, configure, and deploy **Swad Grill** locally, on an **Ubuntu VPS**, and using **Docker**.

---

## 1. Prerequisites
- **Node.js:** `v20.10.0` or higher and `npm`
- **Database:** MongoDB Atlas cluster or local MongoDB instance
- **Authentication & Payments:** Firebase project (Email/Password auth enabled) and Stripe test/live keys (optional for demo mode)

---

## 2. Environment Configuration
1. Copy the environment template files before running the application:
   ```bash
   cp .env.example .env
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env