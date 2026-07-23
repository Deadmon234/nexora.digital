import { SectionHeading } from "@/components/section-heading";

const services = [
  { title: "Création de site vitrine", text: "Une présence web moderne pour présenter votre activité et gagner la confiance." },
  { title: "Site e-commerce", text: "Un parcours client fluide, pensé pour convertir les visiteurs en achats." },
  { title: "Développement sur mesure", text: "Des solutions adaptées à vos processus internes et à votre business model." },
  { title: "Application mobile", text: "Une expérience mobile rapide, engageante et pensée pour l’usage quotidien." },
  { title: "UI/UX Design", text: "Des interfaces élégantes, lisibles et orientées conversion." },
  { title: "Maintenance & hébergement", text: "De la performance, de la sécurité et de la tranquillité d’esprit." },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          title="Une offre complète pour construire votre présence digitale"
          description="Chaque service est pensé pour répondre à une problématique concrète : crédibilité, conversion, organisation, suivi, performance."
        />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-xl font-bold">{service.title}</h3>
              <p className="mt-3 text-slate-300">{service.text}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
