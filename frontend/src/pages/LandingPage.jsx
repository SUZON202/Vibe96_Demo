import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Flame,
  ArrowRight,
  ShieldCheck,
  UtensilsCrossed,
  Clock,
  BarChart3,
  CreditCard,
  Mail,
  Globe,
  CheckCircle2,
  Sun,
  Moon,
  Sparkles,
  TrendingUp,
  Layers,
} from "lucide-react";

import dashboardImg from "../assets/Dashboard page.png";
import storefrontImg from "../assets/homepage.png";
import menuImg from "../assets/menu page.png";
import reservationImg from "../assets/Reservation page.png";
import aboutImg from "../assets/About page.png";

const LIVE_APP_URL = "/demo";
const LIVE_ADMIN_URL = "/demo/login";
const LIVE_LOGIN_URL = "/demo/login";

// Vibe96 প্রজেক্ট/বাই লিংক এখানে বসাতে পারেন
const VIBE96_BUY_URL = "https://vibe96.com";

const ExternalLink = ({ href, className = "", children, ...props }) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      {...props}
    >
      {children}
    </a>
  );
};

const Vibe96BuyButton = ({ href = VIBE96_BUY_URL, darkMode = true }) => {
  const content = (
    <span className="inline-flex items-baseline gap-1.5 leading-none">
      <span
        className={`text-[11px] font-medium tracking-normal ${
          darkMode ? "text-slate-300" : "text-slate-600"
        }`}
      >
        Buy from
      </span>
      <span className="inline-flex items-baseline text-[17px] font-black tracking-tight sm:text-[18px]">
        <span className={darkMode ? "text-white" : "text-slate-900"}>Vibe</span>
        <span className="text-[#38bdf8]">96</span>
      </span>
    </span>
  );

  const classes = `inline-flex items-center justify-center rounded-xl border px-4 py-2.5 transition hover:-translate-y-0.5 ${
    darkMode
      ? "border-white/15 bg-[#12192b] hover:border-sky-400/60 hover:bg-[#172138]"
      : "border-slate-300 bg-white hover:border-sky-500 hover:bg-slate-50"
  }`;

  return (
    <ExternalLink href={href} className={classes}>
      {content}
    </ExternalLink>
  );
};

const LandingPage = () => {
  const [darkMode, setDarkMode] = useState(true);

  const heroMetrics = [
    { label: "Order & Kitchen Flow", value: "Real-Time", note: "Live status tracking" },
    { label: "Admin Control Panel", value: "SwadPanel", note: "Orders, menu & settings" },
    { label: "Payments & SMTP", value: "No-Code", note: "Configurable in dashboard" },
  ];

  const keyFeatures = [
    {
      icon: UtensilsCrossed,
      title: "Menu & Product Management",
      desc: "Manage restaurant dishes, categories, pricing, and product availability smoothly from one place.",
    },
    {
      icon: Clock,
      title: "Order & Kitchen Tracking",
      desc: "Track customer orders, review order details, and keep kitchen and delivery workflows organized.",
    },
    {
      icon: BarChart3,
      title: "Sales & Performance Analytics",
      desc: "Monitor revenue trends, top-selling items, customer growth, and channel performance at a glance.",
    },
    {
      icon: CreditCard,
      title: "Payment Gateway Configuration",
      desc: "Set up payment options cleanly through admin settings without modifying source code.",
    },
    {
      icon: Mail,
      title: "SMTP Email Settings",
      desc: "Configure SMTP credentials and order notifications directly inside the admin dashboard.",
    },
    {
      icon: Globe,
      title: "Branding, Currency & Language",
      desc: "Customize brand identity, colors, currencies, and language preferences for different markets.",
    },
  ];

  const galleryShots = [
    {
      tag: "01 • DASHBOARD",
      title: "SwadPanel Overview & Analytics",
      desc: "Centralized workspace for orders, products, customers, and sales metrics.",
      image: dashboardImg,
    },
    {
      tag: "02 • STOREFRONT",
      title: "Restaurant Storefront Experience",
      desc: "Modern hero, brand storytelling, table reservations, and menu navigation.",
      image: storefrontImg,
    },
    {
      tag: "03 • MENU",
      title: "Menu & Dish Ordering Flow",
      desc: "Browse categories, pricing, dish details, and smooth cart checkout.",
      image: menuImg,
    },
    {
      tag: "04 • RESERVATION",
      title: "Table Reservation & Hours",
      desc: "Easy table booking form with guest count, date/time selection, and schedule.",
      image: reservationImg,
    },
    {
      tag: "05 • ABOUT & STORY",
      title: "The Swad Grill Experience",
      desc: "Showcasing charcoal grilling craft, hospitality, and restaurant story.",
      image: aboutImg,
    },
  ];

  const benefits = [
    "Launch a modern restaurant storefront and SwadPanel admin workspace quickly",
    "Configure SMTP, payment gateways, branding, currency, and integrations without touching code",
    "Consistent sidebar layout with clear loading states, alerts, and empty-state handling",
    "Responsive interface built for desktop, tablet, and mobile screens",
  ];

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode
          ? "bg-[#090d16] text-slate-100"
          : "bg-slate-50 text-slate-900"
      }`}
    >
      {/* Top Navbar */}
      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-xl ${
          darkMode
            ? "border-white/10 bg-[#090d16]/85"
            : "border-slate-200/80 bg-white/85"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 via-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/25">
              <Flame className="h-5 w-5" />
            </div>
            <span className="text-xl font-extrabold tracking-tight">
              SWAD<span className="text-orange-500">GRILL</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-semibold md:flex">
            <a href="#features" className="transition hover:text-orange-500">
              Key Features
            </a>
            <a href="#screenshots" className="transition hover:text-orange-500">
              Screenshots
            </a>
            <a href="#benefits" className="transition hover:text-orange-500">
              Benefits
            </a>
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label="Toggle theme"
              className={`rounded-xl border p-2.5 transition ${
                darkMode
                  ? "border-white/15 bg-white/5 text-amber-400 hover:bg-white/10"
                  : "border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <Link
              to={LIVE_APP_URL}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:-translate-y-0.5 hover:brightness-110 sm:px-5"
            >
              <span>Live demo</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Vibe96BuyButton href={VIBE96_BUY_URL} darkMode={darkMode} />
          </div>
        </div>
      </header>

      <main>
        {/* 1. Hero Section */}
        <section className="relative overflow-hidden py-16 sm:py-24">
          <div className="pointer-events-none absolute -top-24 left-1/4 -z-10 h-96 w-96 rounded-full bg-orange-500/15 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 right-1/4 -z-10 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl" />

          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              <div
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold tracking-wide ${
                  darkMode
                    ? "border-orange-500/30 bg-orange-500/10 text-orange-300"
                    : "border-orange-500/25 bg-orange-50 text-orange-700"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>FULL-STACK MERN • RESTAURANT & ADMIN SUITE</span>
              </div>

              <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
                Complete Restaurant{" "}
                <span className="bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 bg-clip-text text-transparent">
                  Ordering & Admin
                </span>{" "}
                Platform
              </h1>

              <p
                className={`mt-6 text-base leading-relaxed sm:text-lg ${
                  darkMode ? "text-slate-300" : "text-slate-600"
                }`}
              >
                Built with React, Node.js, Express, MongoDB, and Firebase Auth.
                Run your restaurant storefront, manage menu items and orders, and
                configure SMTP, payments, branding, currency, and language from
                SwadPanel.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to={LIVE_APP_URL}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-orange-500/25 transition hover:-translate-y-0.5 hover:brightness-110 sm:text-base"
                >
                  <span>Live demo</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to={LIVE_ADMIN_URL}
                  className={`inline-flex items-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-semibold transition sm:text-base ${
                    darkMode
                      ? "border-white/15 bg-white/5 text-white hover:bg-white/10"
                      : "border-slate-300 bg-white text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  <ShieldCheck className="h-4 w-4 text-orange-500" />
                  <span>Admin Panel Demo</span>
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6 text-xs font-medium text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  React + Tailwind + Node + MongoDB
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  Firebase Auth & Role Access
                </span>
              </div>
            </div>

            {/* Hero Right Visual: Clean Workspace Preview */}
            <div className="lg:col-span-6">
              <div
                className={`overflow-hidden rounded-3xl border p-5 shadow-2xl transition ${
                  darkMode
                    ? "border-white/10 bg-gradient-to-b from-[#131c31] to-[#0e1525]"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500/15 text-orange-400">
                      <Layers className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">Swad Grill Suite</p>
                      <p
                        className={`text-xs ${
                          darkMode ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        Storefront + SwadPanel Admin
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400">
                    <TrendingUp className="h-3.5 w-3.5" />
                    <span>Ready</span>
                  </span>
                </div>

                <div className="overflow-hidden rounded-2xl border border-white/10">
                  <img
                    src={dashboardImg}
                    alt="SwadPanel Dashboard and Workspace Preview"
                    className="h-56 w-full object-cover sm:h-64"
                  />
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3">
                  {heroMetrics.map((m) => (
                    <div
                      key={m.label}
                      className={`rounded-2xl border p-3 ${
                        darkMode
                          ? "border-white/10 bg-[#0a0f1d]"
                          : "border-slate-200 bg-slate-50"
                      }`}
                    >
                      <p className="text-xs font-extrabold text-orange-400 sm:text-sm">
                        {m.value}
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold">
                        {m.label}
                      </p>
                      <p
                        className={`mt-0.5 text-[10px] ${
                          darkMode ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        {m.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Key Features Section */}
        <section
          id="features"
          className={`border-t py-20 ${
            darkMode ? "border-white/10" : "border-slate-200 bg-white"
          }`}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-wider text-orange-500 uppercase">
                KEY FEATURES
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Everything needed for restaurant operations & admin control
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {keyFeatures.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className={`group rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                      darkMode
                        ? "border-white/10 bg-white/[0.03] hover:border-orange-500/40 hover:bg-white/[0.05]"
                        : "border-slate-200 bg-slate-50 hover:border-orange-400"
                    }`}
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/15 text-orange-500 transition group-hover:bg-orange-500 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold">{feat.title}</h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        darkMode ? "text-slate-400" : "text-slate-600"
                      }`}
                    >
                      {feat.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Screenshots Section (5 Views) */}
        <section
          id="screenshots"
          className={`border-t py-20 ${
            darkMode ? "border-white/10" : "border-slate-200"
          }`}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold tracking-wider text-orange-500 uppercase">
                  DASHBOARD & STOREFRONT SCREENSHOTS
                </span>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Designed for clarity across storefront & admin panel
                </h2>
              </div>
              <Link
                to={LIVE_APP_URL}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-500 hover:underline"
              >
                <span>Explore Live Demo</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {galleryShots.map((shot) => (
                <div
                  key={shot.title}
                  className={`overflow-hidden rounded-3xl border p-4 shadow-xl transition hover:-translate-y-1 hover:border-orange-500/40 ${
                    darkMode
                      ? "border-white/10 bg-[#111827]"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="overflow-hidden rounded-2xl border border-white/10">
                    <img
                      src={shot.image}
                      alt={shot.title}
                      className="h-52 w-full object-cover sm:h-56"
                    />
                  </div>
                  <div className="mt-4 px-1">
                    <span className="text-[10px] font-extrabold tracking-widest text-orange-400 uppercase">
                      {shot.tag}
                    </span>
                    <h3 className="mt-1 text-base font-bold">{shot.title}</h3>
                    <p
                      className={`mt-1 text-xs sm:text-sm ${
                        darkMode ? "text-slate-400" : "text-slate-600"
                      }`}
                    >
                      {shot.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Benefits Section */}
        <section
          id="benefits"
          className={`border-t py-20 ${
            darkMode ? "border-white/10" : "border-slate-200 bg-white"
          }`}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div
              className={`rounded-3xl border p-8 sm:p-10 ${
                darkMode
                  ? "border-white/10 bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-transparent"
                  : "border-orange-200 bg-orange-50/70"
              }`}
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <span className="text-xs font-bold tracking-wider text-orange-500 uppercase">
                    BENEFITS
                  </span>
                  <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                    Built to save development time and simplify store setup
                  </h2>

                  <ul className="mt-6 space-y-3.5 text-sm sm:text-base">
                    {benefits.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-3.5 lg:col-span-4 lg:items-end">
                  <Link
                    to={LIVE_APP_URL}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-4 text-base font-bold text-white shadow-lg shadow-orange-500/25 transition hover:brightness-110 sm:w-auto"
                  >
                    <span>Live demo</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    to={LIVE_LOGIN_URL}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-semibold transition sm:w-auto ${
                      darkMode
                        ? "border-white/15 bg-white/5 text-white hover:bg-white/10"
                        : "border-slate-300 bg-white text-slate-900 hover:bg-slate-100"
                    }`}
                  >
                    <span>Open Admin Login</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer (No Contact Details / Social Links) */}
      <footer
        className={`border-t py-8 text-sm ${
          darkMode
            ? "border-white/10 text-slate-400"
            : "border-slate-200 text-slate-600"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p className="font-semibold">
            Swad Grill — Restaurant Ordering & Admin Management System
          </p>
          <Link
            to={LIVE_APP_URL}
            className="font-semibold text-orange-500 hover:underline"
          >
            Live demo →
          </Link>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;