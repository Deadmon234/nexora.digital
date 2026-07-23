import { SectionHeading } from "@/components/section-heading";

const values = [
  "Clarté",
  "Confiance",
  "Exécution",
  "Suivi durable",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
        <SectionHeading
          eyebrow="À propos"
          title="Nexora Digital, une agence pensée pour inspirer confiance"
          description="Nexora Digital conçoit des expériences web et des plateformes qui rendent votre activité plus crédible, plus simple à gérer et plus rapide à développer."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-2xl font-bold">Mission</h3>
            <p className="mt-3 text-slate-300">Aider les entreprises à se positionner avec un esprit numérique premium, des interfaces rassurantes et un accompagnement orienté résultat.</p>
          </article>
          <article className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-2xl font-bold">Vision</h3>
            <p className="mt-3 text-slate-300">Créer une plateforme qui allie image de marque, gestion projet, relation client et performance commerciale sur un seul écosystème.</p>
          </article>
        </div>

        <section className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-2xl font-bold">Valeurs</h3>
          <div className="mt-4 flex flex-wrap gap-3">
            {values.map((value) => (
              <span key={value} className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-cyan-300">{value}</span>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
