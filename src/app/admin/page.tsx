import { AdminDashboard } from "@/components/admin-dashboard";

const adminSections = [
  "Clients",
  "Employés",
  "Services",
  "Devis",
  "Factures",
  "Paiements",
  "Projets",
  "Blog",
  "Portfolio",
  "Utilisateurs",
  "Statistiques",
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
        <header className="mb-8 rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Administration</p>
          <h1 className="mt-2 text-3xl font-black">Back-office Nexora Digital</h1>
          <p className="mt-2 text-slate-200">Gérez les clients, les services, les devis, les factures, les projets et la performance globale de votre activité.</p>
        </header>

        <AdminDashboard />

        <section className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-2xl font-bold">Modules de gestion</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {adminSections.map((section) => (
              <div key={section} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 text-slate-200">{section}</div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
