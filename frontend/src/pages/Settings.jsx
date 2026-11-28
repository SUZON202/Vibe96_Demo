import React, { useState, useEffect } from "react";
import {
  Settings as SettingsIcon,
  User,
  Store,
  Bell,
  Save,
  CreditCard,
  Mail,
  Palette,
  Globe,
  Key,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

const STORAGE_KEY = "swadgrill_admin_settings_v1";

const DEFAULT_CURRENCIES = [
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "BDT", symbol: "৳", name: "Bangladeshi Taka" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "GBP", symbol: "£", name: "British Pound" },
];

const DEFAULT_LANGUAGES = [
  { code: "en", name: "English" },
  { code: "bn", name: "Bengali (বাংলা)" },
  { code: "ar", name: "Arabic (العربية)" },
  { code: "es", name: "Spanish (Español)" },
];

export default function Settings() {
  const [activeSection, setActiveSection] = useState("branding");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  // 1. Branding Settings (Logo, Site Name, Colors)
  const [storeName, setStoreName] = useState("Swad Grill");
  const [siteTagline, setSiteTagline] = useState("Authentic Charcoal Grill & Fine Dining");
  const [logoUrl, setLogoUrl] = useState("");
  const [primaryColor, setPrimaryColor] = useState("#f97316");
  const [secondaryColor, setSecondaryColor] = useState("#101a2f");

  // 2. Admin Profile & Notifications
  const [adminName, setAdminName] = useState("Shafiq Suzon");
  const [adminEmail, setAdminEmail] = useState("admin@swad.com");
  const [notifications, setNotifications] = useState(true);
  const [emailOrderAlerts, setEmailOrderAlerts] = useState(true);

  // 3. Currency & Language Settings (Add & Switch)
  const [currencies, setCurrencies] = useState(DEFAULT_CURRENCIES);
  const [activeCurrency, setActiveCurrency] = useState("USD ($)");
  const [newCurrencyCode, setNewCurrencyCode] = useState("");
  const [newCurrencySymbol, setNewCurrencySymbol] = useState("");
  const [newCurrencyName, setNewCurrencyName] = useState("");

  const [languages, setLanguages] = useState(DEFAULT_LANGUAGES);
  const [activeLanguage, setActiveLanguage] = useState("en");
  const [newLangCode, setNewLangCode] = useState("");
  const [newLangName, setNewLangName] = useState("");

  // 4. SMTP (Email) Settings
  const [smtpHost, setSmtpHost] = useState("");
  const [smtpPort, setSmtpPort] = useState("587");
  const [smtpEncryption, setSmtpEncryption] = useState("TLS");
  const [smtpUsername, setSmtpUsername] = useState("");
  const [smtpPassword, setSmtpPassword] = useState("");
  const [smtpFromName, setSmtpFromName] = useState("Swad Grill");
  const [smtpFromEmail, setSmtpFromEmail] = useState("noreply@swad.com");

  // 5. Payment Gateway Settings
  const [stripeEnabled, setStripeEnabled] = useState(true);
  const [stripePublishableKey, setStripePublishableKey] = useState("");
  const [stripeSecretKey, setStripeSecretKey] = useState("");
  const [codEnabled, setCodEnabled] = useState(true);
  const [paypalClientId, setPaypalClientId] = useState("");

  // 6. Other Integrations & API Keys
  const [firebaseApiKey, setFirebaseApiKey] = useState("");
  const [firebaseAuthDomain, setFirebaseAuthDomain] = useState("");
  const [firebaseProjectId, setFirebaseProjectId] = useState("");
  const [googleMapsApiKey, setGoogleMapsApiKey] = useState("");
  const [analyticsMeasurementId, setAnalyticsMeasurementId] = useState("");

  const applySettingsData = (data) => {
    if (!data || typeof data !== "object") return;
    if (data.storeName) setStoreName(data.storeName);
    if (data.siteTagline !== undefined) setSiteTagline(data.siteTagline);
    if (data.logoUrl !== undefined) setLogoUrl(data.logoUrl);
    if (data.primaryColor) setPrimaryColor(data.primaryColor);
    if (data.secondaryColor) setSecondaryColor(data.secondaryColor);

    if (data.adminName) setAdminName(data.adminName);
    if (data.adminEmail) setAdminEmail(data.adminEmail);
    if (data.notifications !== undefined) setNotifications(Boolean(data.notifications));
    if (data.emailOrderAlerts !== undefined) setEmailOrderAlerts(Boolean(data.emailOrderAlerts));

    if (Array.isArray(data.currencies) && data.currencies.length > 0) {
      setCurrencies(data.currencies);
    }
    if (data.currency) setActiveCurrency(data.currency);
    if (data.activeCurrency) setActiveCurrency(data.activeCurrency);

    if (Array.isArray(data.languages) && data.languages.length > 0) {
      setLanguages(data.languages);
    }
    if (data.activeLanguage) setActiveLanguage(data.activeLanguage);

    if (data.smtpHost !== undefined) setSmtpHost(data.smtpHost);
    if (data.smtpPort !== undefined) setSmtpPort(data.smtpPort);
    if (data.smtpEncryption !== undefined) setSmtpEncryption(data.smtpEncryption);
    if (data.smtpUsername !== undefined) setSmtpUsername(data.smtpUsername);
    if (data.smtpPassword !== undefined) setSmtpPassword(data.smtpPassword);
    if (data.smtpFromName !== undefined) setSmtpFromName(data.smtpFromName);
    if (data.smtpFromEmail !== undefined) setSmtpFromEmail(data.smtpFromEmail);

    if (data.stripeEnabled !== undefined) setStripeEnabled(Boolean(data.stripeEnabled));
    if (data.stripePublishableKey !== undefined) setStripePublishableKey(data.stripePublishableKey);
    if (data.stripeSecretKey !== undefined) setStripeSecretKey(data.stripeSecretKey);
    if (data.codEnabled !== undefined) setCodEnabled(Boolean(data.codEnabled));
    if (data.paypalClientId !== undefined) setPaypalClientId(data.paypalClientId);

    if (data.firebaseApiKey !== undefined) setFirebaseApiKey(data.firebaseApiKey);
    if (data.firebaseAuthDomain !== undefined) setFirebaseAuthDomain(data.firebaseAuthDomain);
    if (data.firebaseProjectId !== undefined) setFirebaseProjectId(data.firebaseProjectId);
    if (data.googleMapsApiKey !== undefined) setGoogleMapsApiKey(data.googleMapsApiKey);
    if (data.analyticsMeasurementId !== undefined) setAnalyticsMeasurementId(data.analyticsMeasurementId);
  };

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    try {
      const cached = localStorage.getItem(STORAGE_KEY);
      if (cached) {
        applySettingsData(JSON.parse(cached));
      }
    } catch (e) {
      console.error("Local cache read error:", e);
    }

    const apiBase = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
    if (!apiBase) {
      if (isMounted) setLoading(false);
      return () => {
        isMounted = false;
      };
    }

    fetch(`${apiBase}/api/settings`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load settings from API");
        return res.json();
      })
      .then((data) => {
        if (isMounted && data && typeof data === "object") {
          applySettingsData(data);
        }
      })
      .catch(() => {
        // Offline or unreachable backend: use cached/default settings gracefully
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleAddCurrency = () => {
    const code = newCurrencyCode.trim().toUpperCase();
    const symbol = newCurrencySymbol.trim();
    const name = newCurrencyName.trim() || code;
    if (!code || !symbol) {
      setStatusMessage({
        type: "error",
        text: "Please enter both Currency Code (e.g. INR) and Symbol (e.g. ₹).",
      });
      return;
    }
    if (currencies.some((c) => c.code === code)) {
      setStatusMessage({
        type: "error",
        text: `Currency ${code} already exists in your list.`,
      });
      return;
    }
    const updated = [...currencies, { code, symbol, name }];
    setCurrencies(updated);
    setActiveCurrency(`${code} (${symbol})`);
    setNewCurrencyCode("");
    setNewCurrencySymbol("");
    setNewCurrencyName("");
    setStatusMessage({
      type: "success",
      text: `${code} (${symbol}) added and selected. Click "Save All Settings" to persist.`,
    });
  };

  const handleRemoveCurrency = (code) => {
    if (currencies.length <= 1) return;
    const updated = currencies.filter((c) => c.code !== code);
    setCurrencies(updated);
    if (activeCurrency.startsWith(code)) {
      setActiveCurrency(`${updated[0].code} (${updated[0].symbol})`);
    }
  };

  const handleAddLanguage = () => {
    const code = newLangCode.trim().toLowerCase();
    const name = newLangName.trim();
    if (!code || !name) {
      setStatusMessage({
        type: "error",
        text: "Please enter both Language Code (e.g. fr) and Language Name (e.g. French).",
      });
      return;
    }
    if (languages.some((l) => l.code === code)) {
      setStatusMessage({
        type: "error",
        text: `Language "${code}" already exists in your list.`,
      });
      return;
    }
    const updated = [...languages, { code, name }];
    setLanguages(updated);
    setActiveLanguage(code);
    setNewLangCode("");
    setNewLangName("");
    setStatusMessage({
      type: "success",
      text: `${name} (${code}) added and selected. Click "Save All Settings" to persist.`,
    });
  };

  const handleRemoveLanguage = (code) => {
    if (languages.length <= 1) return;
    const updated = languages.filter((l) => l.code !== code);
    setLanguages(updated);
    if (activeLanguage === code) {
      setActiveLanguage(updated[0].code);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatusMessage(null);

    const settingsData = {
      storeName,
      siteTagline,
      logoUrl,
      primaryColor,
      secondaryColor,
      currency: activeCurrency,
      activeCurrency,
      currencies,
      activeLanguage,
      languages,
      adminName,
      adminEmail,
      notifications,
      emailOrderAlerts,
      smtpHost,
      smtpPort,
      smtpEncryption,
      smtpUsername,
      smtpPassword,
      smtpFromName,
      smtpFromEmail,
      stripeEnabled,
      stripePublishableKey,
      stripeSecretKey,
      codEnabled,
      paypalClientId,
      firebaseApiKey,
      firebaseAuthDomain,
      firebaseProjectId,
      googleMapsApiKey,
      analyticsMeasurementId,
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settingsData));
    } catch (err) {
      console.error("Local save error:", err);
    }

    const apiBase = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
    if (!apiBase) {
      setSaving(false);
      setStatusMessage({
        type: "success",
        text: "All system settings saved successfully!",
      });
      return;
    }

    try {
      const res = await fetch(`${apiBase}/api/settings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settingsData),
      });
      if (res.ok) {
        const data = await res.json().catch(() => null);
        if (data && data.success) {
          setStatusMessage({
            type: "success",
            text: "All branding, SMTP, payment, currency, language, and API settings updated successfully!",
          });
        } else {
          setStatusMessage({
            type: "success",
            text: "Settings saved locally for this workspace session.",
          });
        }
      } else {
        setStatusMessage({
          type: "success",
          text: "Settings saved locally for this workspace session.",
        });
      }
    } catch {
      setStatusMessage({
        type: "success",
        text: "Settings saved locally. Connect backend API to sync across devices.",
      });
    } finally {
      setSaving(false);
    }
  };

  const tabs = [
    { id: "branding", label: "Branding & Store", icon: Palette },
    { id: "localization", label: "Currency & Language", icon: Globe },
    { id: "smtp", label: "SMTP (Email)", icon: Mail },
    { id: "payments", label: "Payment Gateways", icon: CreditCard },
    { id: "integrations", label: "API Keys & Integrations", icon: Key },
    { id: "profile", label: "Admin & Alerts", icon: User },
  ];

  return (
    <div className="mx-auto max-w-[1200px] space-y-6 p-4 sm:p-7 lg:p-9 pb-14">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-orange-500/10 text-orange-400 border border-orange-500/25">
            <SettingsIcon size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              System & Admin Settings
            </h1>
            <p className="mt-1 text-sm text-gray-400">
              Configure branding, SMTP email, payment gateways, currency, language, and API keys without touching code.
            </p>
          </div>
        </div>
      </div>

      {statusMessage && (
        <div
          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm ${
            statusMessage.type === "success"
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
              : "border-rose-500/30 bg-rose-500/10 text-rose-300"
          }`}
        >
          <div className="flex items-center gap-2.5">
            {statusMessage.type === "success" ? (
              <CheckCircle2 size={18} className="shrink-0 text-emerald-400" />
            ) : (
              <AlertCircle size={18} className="shrink-0 text-rose-400" />
            )}
            <span>{statusMessage.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            className="text-xs opacity-75 hover:opacity-100 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="flex flex-wrap gap-2 border-b border-white/[0.08] pb-3">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSection === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSection(tab.id)}
              className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition cursor-pointer ${
                isActive
                  ? "bg-orange-500 text-white shadow-md shadow-orange-500/20"
                  : "border border-white/[0.08] bg-[#101a2f] text-gray-300 hover:border-orange-500/40 hover:text-white"
              }`}
            >
              <Icon size={16} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-[#101a2f] py-16 text-gray-400">
          <Loader2 size={28} className="animate-spin text-orange-400 mb-3" />
          <p className="text-sm">Loading configuration settings...</p>
        </div>
      ) : (
        <form onSubmit={handleSave} className="space-y-6">
          {activeSection === "branding" && (
            <div className="rounded-2xl border border-white/[0.08] bg-[#101a2f] p-6 space-y-6">
              <div className="flex items-center gap-2 border-b border-white/[0.08] pb-4">
                <Store className="text-orange-400" size={20} />
                <div>
                  <h3 className="text-lg font-bold text-white">Branding & Store Identity</h3>
                  <p className="text-xs text-gray-400">
                    Customize site name, logo, tagline, and theme colors for your storefront and admin panel.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Site / Restaurant Name</label>
                  <input
                    type="text"
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                    placeholder="e.g. Swad Grill"
                    className="w-full rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-4 py-3 text-white focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Brand Tagline</label>
                  <input
                    type="text"
                    value={siteTagline}
                    onChange={(e) => setSiteTagline(e.target.value)}
                    placeholder="e.g. Authentic Charcoal Grill"
                    className="w-full rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-4 py-3 text-white focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <label className="text-sm font-medium text-gray-300">Brand Logo URL</label>
                  <input
                    type="text"
                    value={logoUrl}
                    onChange={(e) => setLogoUrl(e.target.value)}
                    placeholder="https://example.com/logo.png"
                    className="w-full rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-4 py-3 text-white focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Primary Accent Color</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="h-12 w-14 rounded-lg border border-white/[0.1] bg-[#0a0f1e] cursor-pointer"
                    />
                    <input
                      type="text"
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="flex-1 rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-4 py-3 text-white font-mono text-sm focus:border-orange-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Surface / Secondary Color</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={secondaryColor}
                      onChange={(e) => setSecondaryColor(e.target.value)}
                      className="h-12 w-14 rounded-lg border border-white/[0.1] bg-[#0a0f1e] cursor-pointer"
                    />
                    <input
                      type="text"
                      value={secondaryColor}
                      onChange={(e) => setSecondaryColor(e.target.value)}
                      className="flex-1 rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-4 py-3 text-white font-mono text-sm focus:border-orange-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSection === "localization" && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-white/[0.08] bg-[#101a2f] p-6 space-y-5">
                <div className="flex items-center gap-2 border-b border-white/[0.08] pb-4">
                  <Globe className="text-orange-400" size={20} />
                  <div>
                    <h3 className="text-lg font-bold text-white">Currency Settings</h3>
                    <p className="text-xs text-gray-400">
                      Switch active storefront currency or add new currencies for your region.
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Active Currency</label>
                  <select
                    value={activeCurrency}
                    onChange={(e) => setActiveCurrency(e.target.value)}
                    className="w-full sm:w-1/2 rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-4 py-3 text-white focus:border-orange-500 focus:outline-none"
                  >
                    {currencies.map((c) => (
                      <option key={c.code} value={`${c.code} (${c.symbol})`}>
                        {c.code} ({c.symbol}) — {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-wrap gap-2">
                  {currencies.map((c) => (
                    <span
                      key={c.code}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#0a0f1e] px-3 py-1.5 text-xs text-gray-200"
                    >
                      <strong>{c.code}</strong> ({c.symbol})
                      {currencies.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveCurrency(c.code)}
                          className="text-gray-400 hover:text-rose-400 cursor-pointer"
                          title="Remove currency"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2 border-t border-white/[0.06]">
                  <input
                    type="text"
                    value={newCurrencyCode}
                    onChange={(e) => setNewCurrencyCode(e.target.value)}
                    placeholder="Code (e.g. INR)"
                    className="rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-3.5 py-2.5 text-sm text-white focus:border-orange-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={newCurrencySymbol}
                    onChange={(e) => setNewCurrencySymbol(e.target.value)}
                    placeholder="Symbol (e.g. ₹)"
                    className="rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-3.5 py-2.5 text-sm text-white focus:border-orange-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={newCurrencyName}
                    onChange={(e) => setNewCurrencyName(e.target.value)}
                    placeholder="Name (e.g. Indian Rupee)"
                    className="rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-3.5 py-2.5 text-sm text-white focus:border-orange-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddCurrency}
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-medium text-white hover:bg-orange-500 transition cursor-pointer"
                  >
                    <Plus size={16} />
                    Add Currency
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#101a2f] p-6 space-y-5">
                <div className="flex items-center gap-2 border-b border-white/[0.08] pb-4">
                  <Globe className="text-orange-400" size={20} />
                  <div>
                    <h3 className="text-lg font-bold text-white">Language Settings</h3>
                    <p className="text-xs text-gray-400">
                      Switch default system language or add additional languages for customers.
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Default Active Language</label>
                  <select
                    value={activeLanguage}
                    onChange={(e) => setActiveLanguage(e.target.value)}
                    className="w-full sm:w-1/2 rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-4 py-3 text-white focus:border-orange-500 focus:outline-none"
                  >
                    {languages.map((lang) => (
                      <option key={lang.code} value={lang.code}>
                        {lang.name} ({lang.code.toUpperCase()})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-wrap gap-2">
                  {languages.map((lang) => (
                    <span
                      key={lang.code}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#0a0f1e] px-3 py-1.5 text-xs text-gray-200"
                    >
                      {lang.name} ({lang.code.toUpperCase()})
                      {languages.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveLanguage(lang.code)}
                          className="text-gray-400 hover:text-rose-400 cursor-pointer"
                          title="Remove language"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-white/[0.06]">
                  <input
                    type="text"
                    value={newLangCode}
                    onChange={(e) => setNewLangCode(e.target.value)}
                    placeholder="Language Code (e.g. fr)"
                    className="rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-3.5 py-2.5 text-sm text-white focus:border-orange-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={newLangName}
                    onChange={(e) => setNewLangName(e.target.value)}
                    placeholder="Language Name (e.g. French)"
                    className="rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-3.5 py-2.5 text-sm text-white focus:border-orange-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddLanguage}
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-medium text-white hover:bg-orange-500 transition cursor-pointer"
                  >
                    <Plus size={16} />
                    Add Language
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeSection === "smtp" && (
            <div className="rounded-2xl border border-white/[0.08] bg-[#101a2f] p-6 space-y-6">
              <div className="flex items-center gap-2 border-b border-white/[0.08] pb-4">
                <Mail className="text-orange-400" size={20} />
                <div>
                  <h3 className="text-lg font-bold text-white">SMTP (Email) Configuration</h3>
                  <p className="text-xs text-gray-400">
                    Configure outgoing mail server credentials for order receipts, password resets, and reservation alerts.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-sm font-medium text-gray-300">SMTP Host</label>
                  <input
                    type="text"
                    value={smtpHost}
                    onChange={(e) => setSmtpHost(e.target.value)}
                    placeholder="smtp.gmail.com or smtp.mailgun.org"
                    className="w-full rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-4 py-3 text-white focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">SMTP Port</label>
                  <input
                    type="text"
                    value={smtpPort}
                    onChange={(e) => setSmtpPort(e.target.value)}
                    placeholder="587"
                    className="w-full rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-4 py-3 text-white focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Encryption</label>
                  <select
                    value={smtpEncryption}
                    onChange={(e) => setSmtpEncryption(e.target.value)}
                    className="w-full rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-4 py-3 text-white focus:border-orange-500 focus:outline-none"
                  >
                    <option value="TLS">TLS (Port 587)</option>
                    <option value="SSL">SSL (Port 465)</option>
                    <option value="NONE">None (Port 25)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">SMTP Username</label>
                  <input
                    type="text"
                    value={smtpUsername}
                    onChange={(e) => setSmtpUsername(e.target.value)}
                    placeholder="your-smtp-user@domain.com"
                    className="w-full rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-4 py-3 text-white focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">SMTP Password / App Key</label>
                  <input
                    type="password"
                    value={smtpPassword}
                    onChange={(e) => setSmtpPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-4 py-3 text-white focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Sender From Name</label>
                  <input
                    type="text"
                    value={smtpFromName}
                    onChange={(e) => setSmtpFromName(e.target.value)}
                    placeholder="Swad Grill"
                    className="w-full rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-4 py-3 text-white focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <label className="text-sm font-medium text-gray-300">Sender From Email</label>
                  <input
                    type="email"
                    value={smtpFromEmail}
                    onChange={(e) => setSmtpFromEmail(e.target.value)}
                    placeholder="noreply@swad.com"
                    className="w-full rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-4 py-3 text-white focus:border-orange-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {activeSection === "payments" && (
            <div className="rounded-2xl border border-white/[0.08] bg-[#101a2f] p-6 space-y-6">
              <div className="flex items-center gap-2 border-b border-white/[0.08] pb-4">
                <CreditCard className="text-orange-400" size={20} />
                <div>
                  <h3 className="text-lg font-bold text-white">Payment Gateway Settings</h3>
                  <p className="text-xs text-gray-400">
                    Enable payment methods and configure live/sandbox API keys without editing source code.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#0a0f1e] p-4">
                <div>
                  <h4 className="text-sm font-semibold text-white">Enable Stripe Checkout</h4>
                  <p className="text-xs text-gray-400">Accept credit and debit card payments online via Stripe.</p>
                </div>
                <input
                  type="checkbox"
                  checked={stripeEnabled}
                  onChange={() => setStripeEnabled(!stripeEnabled)}
                  className="w-5 h-5 accent-orange-500 cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Stripe Publishable Key</label>
                  <input
                    type="text"
                    value={stripePublishableKey}
                    onChange={(e) => setStripePublishableKey(e.target.value)}
                    placeholder="pk_test_..."
                    className="w-full rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-4 py-3 text-white focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Stripe Secret Key</label>
                  <input
                    type="password"
                    value={stripeSecretKey}
                    onChange={(e) => setStripeSecretKey(e.target.value)}
                    placeholder="sk_test_..."
                    className="w-full rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-4 py-3 text-white focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <label className="text-sm font-medium text-gray-300">PayPal Client ID (Optional)</label>
                  <input
                    type="text"
                    value={paypalClientId}
                    onChange={(e) => setPaypalClientId(e.target.value)}
                    placeholder="Enter PayPal REST Client ID"
                    className="w-full rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-4 py-3 text-white focus:border-orange-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#0a0f1e] p-4">
                <div>
                  <h4 className="text-sm font-semibold text-white">Cash on Delivery / Pay at Counter</h4>
                  <p className="text-xs text-gray-400">Allow customers to pay cash upon pickup or table service.</p>
                </div>
                <input
                  type="checkbox"
                  checked={codEnabled}
                  onChange={() => setCodEnabled(!codEnabled)}
                  className="w-5 h-5 accent-orange-500 cursor-pointer"
                />
              </div>
            </div>
          )}

          {activeSection === "integrations" && (
            <div className="rounded-2xl border border-white/[0.08] bg-[#101a2f] p-6 space-y-6">
              <div className="flex items-center gap-2 border-b border-white/[0.08] pb-4">
                <Key className="text-orange-400" size={20} />
                <div>
                  <h3 className="text-lg font-bold text-white">API Keys & Third-Party Integrations</h3>
                  <p className="text-xs text-gray-400">
                    Manage Firebase authentication keys, Google Maps API, and analytics tracking IDs.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Firebase API Key</label>
                  <input
                    type="password"
                    value={firebaseApiKey}
                    onChange={(e) => setFirebaseApiKey(e.target.value)}
                    placeholder="AIzaSy..."
                    className="w-full rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-4 py-3 text-white focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Firebase Auth Domain</label>
                  <input
                    type="text"
                    value={firebaseAuthDomain}
                    onChange={(e) => setFirebaseAuthDomain(e.target.value)}
                    placeholder="your-project.firebaseapp.com"
                    className="w-full rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-4 py-3 text-white focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Firebase Project ID</label>
                  <input
                    type="text"
                    value={firebaseProjectId}
                    onChange={(e) => setFirebaseProjectId(e.target.value)}
                    placeholder="your-project-id"
                    className="w-full rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-4 py-3 text-white focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Google Maps Embed / Places API Key</label>
                  <input
                    type="password"
                    value={googleMapsApiKey}
                    onChange={(e) => setGoogleMapsApiKey(e.target.value)}
                    placeholder="AIzaSy..."
                    className="w-full rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-4 py-3 text-white focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <label className="text-sm font-medium text-gray-300">Google Analytics Measurement ID</label>
                  <input
                    type="text"
                    value={analyticsMeasurementId}
                    onChange={(e) => setAnalyticsMeasurementId(e.target.value)}
                    placeholder="G-XXXXXXXXXX"
                    className="w-full rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-4 py-3 text-white focus:border-orange-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {activeSection === "profile" && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-white/[0.08] bg-[#101a2f] p-6 space-y-6">
                <div className="flex items-center gap-2 border-b border-white/[0.08] pb-4">
                  <User className="text-orange-400" size={20} />
                  <h3 className="text-lg font-bold text-white">Admin Profile</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Admin Name</label>
                    <input
                      type="text"
                      value={adminName}
                      onChange={(e) => setAdminName(e.target.value)}
                      className="w-full rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-4 py-3 text-white focus:border-orange-500 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Admin Email</label>
                    <input
                      type="email"
                      value={adminEmail}
                      onChange={(e) => setAdminEmail(e.target.value)}
                      className="w-full rounded-xl border border-white/[0.08] bg-[#0a0f1e] px-4 py-3 text-white focus:border-orange-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#101a2f] p-6 space-y-4">
                <div className="flex items-center gap-2 border-b border-white/[0.08] pb-4">
                  <Bell className="text-orange-400" size={20} />
                  <h3 className="text-lg font-bold text-white">Notifications & Alerts</h3>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-medium text-white">Dashboard Order Alerts</h4>
                    <p className="text-xs text-gray-400">Show instant alerts when a new customer order arrives.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifications}
                    onChange={() => setNotifications(!notifications)}
                    className="w-5 h-5 accent-orange-500 cursor-pointer"
                  />
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-white/[0.06]">
                  <div>
                    <h4 className="text-sm font-medium text-white">SMTP Email Notifications</h4>
                    <p className="text-xs text-gray-400">Send automated order confirmation emails via configured SMTP.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={emailOrderAlerts}
                    onChange={() => setEmailOrderAlerts(!emailOrderAlerts)}
                    className="w-5 h-5 accent-orange-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600 disabled:opacity-60 transition shadow-lg shadow-orange-500/20 cursor-pointer"
            >
              {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
              {saving ? "Saving Settings..." : "Save All Settings"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}