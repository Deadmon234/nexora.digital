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
    <main className="page-shell">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
        <header className="brand-card mb-8 reveal">
          <p className="brand-eyebrow">Administration</p>
          <h1 className="mt-2 text-3xl font-black text-[#021E4C]">Back-office Nexora Digital</h1>
          <p className="mt-2 text-[#021E4C]/75">Gérez les clients, les services, les devis, les factures, les projets et la performance globale de votre activité.</p>
        </header>

        <AdminDashboard />

        <section className="brand-section mt-8 reveal">
          <h2 className="text-2xl font-bold text-[#021E4C]">Modules de gestion</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {adminSections.map((section) => (
              <div key={section} className="rounded-2xl border border-[#021E4C]/10 bg-[#f8fbff] p-4 text-[#021E4C]">{section}</div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
