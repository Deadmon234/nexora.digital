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
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-2xl font-bold">Paiements</h2>
          <div className="mt-4 grid gap-3">
            {paymentMethods.map((method) => (
              <div key={method} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 text-slate-200">{method}</div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-2xl font-bold">Tickets de support</h2>
          <div className="mt-4 space-y-3">
            {tickets.map((ticket) => (
              <div key={ticket.title} className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                <span>{ticket.title}</span>
                <span className="text-sm text-cyan-300">{ticket.status}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-3">
            <input
              value={ticketTitle}
              onChange={(e) => setTicketTitle(e.target.value)}
              className="flex-1 rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-400"
              placeholder="Créer un ticket"
            />
            <button onClick={addTicket} className="rounded-xl bg-cyan-400 px-4 py-3 font-bold text-slate-950">Ajouter</button>
          </div>
        </div>
      </section>
    </div>
  );
}
