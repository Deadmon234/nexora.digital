"use client";

import { FormEvent, useEffect, useState } from "react";

type QuoteFormState = {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
};

const emptyState: QuoteFormState = {
  name: "",
  email: "",
  company: "",
  service: "Site vitrine",
  budget: "50 000 - 100 000 FCFA",
  message: "",
};

export function DevisForm() {
  const [form, setForm] = useState<QuoteFormState>(emptyState);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const stored = window.localStorage.getItem("nexora-devis");
    if (stored) {
      setSaved(true);
    }
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const response = await fetch("/api/quotes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error || "Le devis n'a pas pu être envoyé.");
      return;
    }

    window.localStorage.setItem("nexora-devis", JSON.stringify(form));
    await fetch("/api/notify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        channel: "email",
        contact: form.email,
        message: `Nouveau devis reçu pour ${form.company || form.name}.`,
      }),
    });
    await fetch("/api/notify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        channel: "whatsapp",
        contact: "+237652236142",
        message: `Nouveau devis de ${form.name} (${form.service}).`,
      }),
    });
    setSaved(true);
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-[#021E4C]/10 bg-white p-6 shadow-md shadow-[#0249AD]/5">
      <div className="grid gap-4 md:grid-cols-2">
        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="rounded-xl border border-[#021E4C]/10 bg-[#f8fbff] px-4 py-3 text-[#021E4C] placeholder:text-[#021E4C]/45 outline-none transition focus:border-[#0249AD] focus:ring-2 focus:ring-[#0249AD]/15"
          placeholder="Nom complet"
          required
        />
        <input
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          type="email"
          className="rounded-xl border border-[#021E4C]/10 bg-[#f8fbff] px-4 py-3 text-[#021E4C] placeholder:text-[#021E4C]/45 outline-none transition focus:border-[#0249AD] focus:ring-2 focus:ring-[#0249AD]/15"
          placeholder="Email"
          required
        />
        <input
          value={form.company}
          onChange={(e) => setForm({ ...form, company: e.target.value })}
          className="rounded-xl border border-[#021E4C]/10 bg-[#f8fbff] px-4 py-3 text-[#021E4C] placeholder:text-[#021E4C]/45 outline-none transition focus:border-[#0249AD] focus:ring-2 focus:ring-[#0249AD]/15"
          placeholder="Entreprise"
        />
        <select
          value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value })}
          className="rounded-xl border border-[#021E4C]/10 bg-[#f8fbff] px-4 py-3 text-[#021E4C] outline-none transition focus:border-[#0249AD] focus:ring-2 focus:ring-[#0249AD]/15"
        >
          <option>Site vitrine</option>
          <option>E-commerce</option>
          <option>Application sur mesure</option>
          <option>UI/UX Design</option>
          <option>SEO & maintenance</option>
        </select>
        <input
          value={form.budget}
          onChange={(e) => setForm({ ...form, budget: e.target.value })}
          className="rounded-xl border border-[#021E4C]/10 bg-[#f8fbff] px-4 py-3 text-[#021E4C] placeholder:text-[#021E4C]/45 outline-none transition focus:border-[#0249AD] focus:ring-2 focus:ring-[#0249AD]/15 md:col-span-2"
          placeholder="Budget estimé"
        />
        <textarea
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="min-h-32 rounded-xl border border-[#021E4C]/10 bg-[#f8fbff] px-4 py-3 text-[#021E4C] placeholder:text-[#021E4C]/45 outline-none transition focus:border-[#0249AD] focus:ring-2 focus:ring-[#0249AD]/15 md:col-span-2"
          placeholder="Décrivez votre projet"
          required
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="submit" className="rounded-xl bg-[#0249AD] px-4 py-3 font-bold text-white transition hover:bg-[#021E4C]">Envoyer le devis</button>
        {saved ? <span className="text-sm text-[#108E61]">Votre demande de devis a bien été enregistrée.</span> : null}
        {error ? <span className="text-sm text-rose-500">{error}</span> : null}
      </div>
    </form>
  );
}
