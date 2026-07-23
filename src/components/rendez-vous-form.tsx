"use client";

import { FormEvent, useState } from "react";

export function RendezVousForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-[#021E4C]/10 bg-white p-6 shadow-md shadow-[#0249AD]/5">
      <div className="grid gap-4 md:grid-cols-2">
        <input className="rounded-xl border border-[#021E4C]/10 bg-[#f8fbff] px-4 py-3 text-[#021E4C] placeholder:text-[#021E4C]/45 outline-none transition focus:border-[#0249AD] focus:ring-2 focus:ring-[#0249AD]/15" placeholder="Nom complet" required />
        <input className="rounded-xl border border-[#021E4C]/10 bg-[#f8fbff] px-4 py-3 text-[#021E4C] placeholder:text-[#021E4C]/45 outline-none transition focus:border-[#0249AD] focus:ring-2 focus:ring-[#0249AD]/15" placeholder="Téléphone" required />
        <input type="date" className="rounded-xl border border-[#021E4C]/10 bg-[#f8fbff] px-4 py-3 text-[#021E4C] outline-none transition focus:border-[#0249AD] focus:ring-2 focus:ring-[#0249AD]/15" required />
        <select className="rounded-xl border border-[#021E4C]/10 bg-[#f8fbff] px-4 py-3 text-[#021E4C] outline-none transition focus:border-[#0249AD] focus:ring-2 focus:ring-[#0249AD]/15" required>
          <option>09:00</option>
          <option>11:00</option>
          <option>14:00</option>
          <option>16:00</option>
        </select>
        <textarea className="min-h-28 rounded-xl border border-[#021E4C]/10 bg-[#f8fbff] px-4 py-3 text-[#021E4C] placeholder:text-[#021E4C]/45 outline-none transition focus:border-[#0249AD] focus:ring-2 focus:ring-[#0249AD]/15 md:col-span-2" placeholder="Objet du rendez-vous" required />
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="submit" className="rounded-xl bg-[#0249AD] px-4 py-3 font-bold text-white transition hover:bg-[#021E4C]">Réserver le rendez-vous</button>
        {submitted ? <span className="text-sm text-[#108E61]">Votre demande de rendez-vous a bien été prise en compte.</span> : null}
      </div>
    </form>
  );
}
