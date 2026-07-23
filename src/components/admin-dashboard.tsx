"use client";

import { useEffect, useState } from "react";

const metrics = [
  { label: "CA mensuel", value: "1.2M FCFA" },
  { label: "Nouveaux clients", value: "18" },
  { label: "Projets en cours", value: "12" },
  { label: "Demandes de devis", value: "07" },
  { label: "Tickets ouverts", value: "05" },
  { label: "Taux de satisfaction", value: "94%" },
];

const pipeline = [
  { name: "Devis", completed: 72 },
  { name: "Design", completed: 88 },
  { name: "Développement", completed: 61 },
  { name: "Paiements", completed: 79 },
];

type Quote = {
  id: number;
  name: string;
  email: string;
  company: string | null;
  service: string;
  budget: string | null;
  message: string;
  status: string;
  created_at: string;
};

export function AdminDashboard() {
  const [quotes, setQuotes] = useState<Quote[]>([]);

  useEffect(() => {
    fetch("/api/quotes")
      .then((response) => response.json())
      .then((payload) => {
        if (payload.ok) {
          setQuotes(payload.quotes);
        }
      })
      .catch(() => {
        setQuotes([]);
      });
  }, []);

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {metrics.map((metric) => (
          <article key={metric.label} className="rounded-3xl border border-[#021E4C]/10 bg-white p-5 shadow-sm">
            <div className="text-sm text-[#021E4C]/70">{metric.label}</div>
            <div className="mt-2 text-2xl font-bold text-[#0249AD]">{metric.value}</div>
          </article>
        ))}
      </section>

      <section className="rounded-3xl border border-[#021E4C]/10 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-[#021E4C]">Pipeline de projets</h2>
        <div className="mt-5 space-y-4">
          {pipeline.map((step) => (
            <div key={step.name}>
              <div className="mb-2 flex items-center justify-between text-sm text-[#021E4C]/70">
                <span>{step.name}</span>
                <span>{step.completed}%</span>
              </div>
              <div className="h-3 rounded-full bg-[#021E4C]/10">
                <div className="h-3 rounded-full bg-[#0249AD]" style={{ width: `${step.completed}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-[#021E4C]/10 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-[#021E4C]">Demandes de devis persistées</h2>
        <div className="mt-4 space-y-3">
          {quotes.length === 0 ? (
            <p className="text-[#021E4C]/70">Aucune demande pour le moment.</p>
          ) : (
            quotes.map((quote) => (
              <article key={quote.id} className="rounded-2xl border border-[#021E4C]/10 bg-[#f8fbff] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-semibold text-[#021E4C]">{quote.name}</div>
                    <div className="text-sm text-[#021E4C]/70">{quote.service} • {quote.company || "Sans entreprise"}</div>
                  </div>
                  <a href={`/api/invoice/${quote.id}`} target="_blank" className="rounded-full bg-[#0249AD] px-3 py-1 text-sm font-bold text-white">PDF</a>
                </div>
                <p className="mt-2 text-sm text-[#021E4C]/70">{quote.message}</p>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
