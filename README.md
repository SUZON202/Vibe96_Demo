# Swad Grill — Restaurant Ordering & Admin Management Platform

Swad Grill is a full-stack restaurant storefront and **SwadPanel** administrative dashboard built with React, Vite, Tailwind CSS, Node.js, Express, MongoDB, and Firebase Authentication.

## Who It Is For
- **Restaurant Owners & Managers:** Manage menu items, monitor orders, review sales analytics, and configure store branding, currency, SMTP, payment gateways, and API keys without modifying code.
- **Guests & Diners:** Browse the menu, reserve tables, place orders, and track order status on desktop, tablet, and mobile screens.
- **Developers & Agencies:** Customize or extend a modular React + Vite storefront and Express + MongoDB backend suite.

## Key Features
- **Restaurant Storefront:** Hero showcase, menu browsing, table reservation flow, brand story, and contact pages.
- **SwadPanel Admin Dashboard:** Revenue overview, order and customer metrics, recent orders table, top products, and quick actions.
- **Demo & Role Access:** Supports demo admin access and **One-Click Admin Demo** on `/demo/login`, plus role-aware route protection.
- **No-Code Store Settings:** Dedicated tabs for Branding & Store, Currency & Language, SMTP (Email), Payment Gateways, API Keys & Integrations, and Admin & Alerts.

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS, React Router, Lucide React
- **Backend & API:** Node.js, Express, MongoDB (with reference schema/seed scripts in `database/`)
- **Authentication & Payments:** Firebase Authentication and Stripe integration

## Live Demo
- **Live URL:** `https://swad-grill-vibe96.vercel.app/`
- **Admin Demo Entry:** Visit `/demo/login` and use **One-Click Admin Demo** to explore the SwadPanel workspace.

## Screenshots
1. **Landing & Platform Overview (`/`)** — Key features, screenshots showcase, benefits, and direct demo/admin links.
2. **SwadPanel Dashboard (`/demo/dashboard`)** — Summary KPI cards, revenue chart, sales by channel, and recent orders.
3. **Admin Settings (`/demo/dashboard/settings`)** — Branding, currency, SMTP, payment gateways, and API key configuration.
4. **Storefront & Menu (`/demo`, `/demo/menu`)** — Charcoal grill showcase, dish catalog, and ordering flow.
5. **Table Reservation (`/demo/reservation`)** — Guest booking form and dining schedule.

## Database & Setup
- See [HowToSetup.md](./HowToSetup.md) for local, VPS, and Docker setup instructions.
- Reference schema and sample seed scripts are available in `database/schema.sql` and `database/seed.sql`.

## License
Commercial / Vibe96 Standard License — subject to the terms of your Vibe96 listing agreement.