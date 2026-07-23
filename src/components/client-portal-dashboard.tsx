"use client";

import { useState } from "react";

const initialTickets = [
  { title: "Correction sur le formulaire", status: "Ouvert" },
  { title: "Besoin d’un devis complémentaire", status: "En cours" },
];

const paymentMethods = ["Mobile Money", "Carte bancaire", "Virement bancaire"];

export function ClientPortalDashboard() {
  const [tickets, setTickets] = useState(initialTickets);
  const [ticketTitle, setTicketTitle] = useState("");

  const addTicket = () => {
    if (!ticketTitle.trim()) return;
    setTickets([{ title: ticketTitle, status: "Ouvert" }, ...tickets]);
    setTicketTitle("");
  };

  return (
    <div className="space-y-6">
      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-[#021E4C]/10 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-[#021E4C]">Paiements</h2>
          <div className="mt-4 grid gap-3">
            {paymentMethods.map((method) => (
              <div key={method} className="rounded-2xl border border-[#021E4C]/10 bg-[#f8fbff] p-4 text-[#021E4C]">{method}</div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-[#021E4C]/10 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-[#021E4C]">Tickets de support</h2>
          <div className="mt-4 space-y-3">
            {tickets.map((ticket) => (
              <div key={ticket.title} className="flex items-center justify-between rounded-2xl border border-[#021E4C]/10 bg-[#f8fbff] p-4">
                <span className="text-[#021E4C]">{ticket.title}</span>
                <span className="text-sm text-[#0249AD]">{ticket.status}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-3">
            <input
              value={ticketTitle}
              onChange={(e) => setTicketTitle(e.target.value)}
              className="flex-1 rounded-xl border border-[#021E4C]/10 bg-[#f8fbff] px-4 py-3 text-[#021E4C] placeholder:text-[#021E4C]/45 outline-none transition focus:border-[#0249AD] focus:ring-2 focus:ring-[#0249AD]/15"
              placeholder="Créer un ticket"
            />
            <button onClick={addTicket} className="rounded-xl bg-[#0249AD] px-4 py-3 font-bold text-white transition hover:bg-[#021E4C]">Ajouter</button>
          </div>
        </div>
      </section>
    </div>
  );
}
