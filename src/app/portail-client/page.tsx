import { ClientPortalDashboard } from "@/components/client-portal-dashboard";

const currentProjects = [
  { name: "Refonte de site vitrine", progress: 72, steps: "3/4 étapes" },
  { name: "Application CRM", progress: 48, steps: "2/5 étapes" },
];

const invoices = [
  { id: "FAC-2026-001", total: "250 000 FCFA", status: "Payée" },
  { id: "FAC-2026-002", total: "180 000 FCFA", status: "En attente" },
];

export default function ClientPortalPage() {
  return (
    <main className="page-shell">
      <section className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
        <header className="brand-card mb-8 reveal">
          <p className="brand-eyebrow">Portail Client</p>
          <h1 className="mt-2 text-3xl font-black text-[#021E4C]">Tableau de bord Nexora</h1>
          <p className="mt-2 text-[#021E4C]/75">Suivez l'évolution de vos projets, vos factures et vos demandes de support en un seul endroit.</p>
        </header>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="brand-card reveal">
            <div className="text-sm text-[#021E4C]/70">Projets en cours</div>
            <div className="mt-2 text-3xl font-bold text-[#0249AD]">02</div>
          </div>
          <div className="brand-card reveal">
            <div className="text-sm text-[#021E4C]/70">Factures</div>
            <div className="mt-2 text-3xl font-bold text-[#0249AD]">02</div>
          </div>
          <div className="brand-card reveal">
            <div className="text-sm text-[#021E4C]/70">Tickets ouverts</div>
            <div className="mt-2 text-3xl font-bold text-[#0249AD]">01</div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="brand-card reveal">
            <h2 className="text-2xl font-bold text-[#021E4C]">Mes projets</h2>
            <div className="mt-4 space-y-4">
              {currentProjects.map((project) => (
                <article key={project.name} className="rounded-2xl border border-[#021E4C]/10 bg-[#f8fbff] p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#021E4C]">{project.name}</span>
                    <span className="text-sm text-[#0249AD]">{project.steps}</span>
                  </div>
                  <div className="mt-3 h-3 rounded-full bg-[#021E4C]/10">
                    <div className="h-3 rounded-full bg-[#0249AD]" style={{ width: `${project.progress}%` }} />
                  </div>
                  <div className="mt-2 text-sm text-[#021E4C]/70">Progression : {project.progress}%</div>
                </article>
              ))}
            </div>
          </section>

          <section className="brand-card reveal">
            <h2 className="text-2xl font-bold text-[#021E4C]">Paiements & factures</h2>
            <div className="mt-4 space-y-3">
              {invoices.map((invoice) => (
                <div key={invoice.id} className="flex items-center justify-between rounded-2xl border border-[#021E4C]/10 bg-[#f8fbff] p-4">
                  <div>
                    <div className="font-semibold text-[#021E4C]">{invoice.id}</div>
                    <div className="text-sm text-[#021E4C]/70">{invoice.total}</div>
                  </div>
                  <span className="rounded-full bg-[#0249AD]/10 px-3 py-1 text-sm text-[#0249AD]">{invoice.status}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-8">
          <ClientPortalDashboard />
        </div>
      </section>
    </main>
  );
}
