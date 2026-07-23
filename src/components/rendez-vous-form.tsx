"use client";

import { FormEvent, useState } from "react";

export function RendezVousForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <div className="grid gap-4 md:grid-cols-2">
        <input className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-400" placeholder="Nom complet" required />
        <input className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-400" placeholder="Téléphone" required />
        <input type="date" className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white" required />
        <select className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white" required>
          <option>09:00</option>
          <option>11:00</option>
          <option>14:00</option>
          <option>16:00</option>
        </select>
        <textarea className="min-h-28 rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-400 md:col-span-2" placeholder="Objet du rendez-vous" required />
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="submit" className="rounded-xl bg-cyan-400 px-4 py-3 font-bold text-slate-950">Réserver le rendez-vous</button>
        {submitted ? <span className="text-sm text-emerald-300">Votre demande de rendez-vous a bien été prise en compte.</span> : null}
      </div>
    </form>
  );
}
