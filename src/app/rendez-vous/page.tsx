import { RendezVousForm } from "@/components/rendez-vous-form";

export default function ReservationPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
        <header className="mb-8 rounded-3xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Rendez-vous</p>
          <h1 className="mt-2 text-3xl font-black">Réservez un échange avec Nexora Digital</h1>
          <p className="mt-2 text-slate-300">Planifiez un créneau pour discuter de votre projet, obtenir un conseil ou valider un cahier des charges.</p>
        </header>

        <RendezVousForm />
      </div>
    </main>
  );
}
