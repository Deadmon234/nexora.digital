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
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
        <header className="mb-8 rounded-3xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Portail Client</p>
          <h1 className="mt-2 text-3xl font-black">Tableau de bord Nexora</h1>
          <p className="mt-2 text-slate-300">Suivez l'évolution de vos projets, vos factures et vos demandes de support en un seul endroit.</p>
        </header>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <div className="text-sm text-slate-300">Projets en cours</div>
            <div className="mt-2 text-3xl font-bold text-cyan-300">02</div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <div className="text-sm text-slate-300">Factures</div>
            <div className="mt-2 text-3xl font-bold text-cyan-300">02</div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <div className="text-sm text-slate-300">Tickets ouverts</div>
            <div className="mt-2 text-3xl font-bold text-cyan-300">01</div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-2xl font-bold">Mes projets</h2>
            <div className="mt-4 space-y-4">
              {currentProjects.map((project) => (
                <article key={project.name} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{project.name}</span>
                    <span className="text-sm text-cyan-300">{project.steps}</span>
                  </div>
                  <div className="mt-3 h-3 rounded-full bg-white/10">
                    <div className="h-3 rounded-full bg-cyan-400" style={{ width: `${project.progress}%` }} />
                  </div>
                  <div className="mt-2 text-sm text-slate-300">Progression : {project.progress}%</div>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-2xl font-bold">Paiements & factures</h2>
            <div className="mt-4 space-y-3">
              {invoices.map((invoice) => (
                <div key={invoice.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                  <div>
                    <div className="font-semibold">{invoice.id}</div>
                    <div className="text-sm text-slate-300">{invoice.total}</div>
                  </div>
                  <span className="rounded-full bg-cyan-400/20 px-3 py-1 text-sm text-cyan-300">{invoice.status}</span>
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
