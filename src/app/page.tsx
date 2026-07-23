import { DevisForm } from "@/components/devis-form";

const services = [
  {
    title: "Site vitrine",
    description: "Une présence web premium pensée pour transformer le trafic en demandes de contact.",
  },
  {
    title: "E-commerce",
    description: "Ventes, paiements et expérience d'achat optimisée pour convertir vos visiteurs.",
  },
  {
    title: "Application sur mesure",
    description: "Des outils internes et des plateformes à forte valeur ajoutée, built pour la croissance.",
  },
  {
    title: "SEO & maintenance",
    description: "Visibilité, performance et fiabilité : tout ce qu'il faut pour rester compétitif.",
  },
];

const projects = [
  { category: "E-commerce", title: "Boutique premium", result: "+38% conversion" },
  { category: "PME", title: "Plateforme de prise de rendez-vous", result: "-45% temps de traitement" },
  { category: "Santé", title: "Portail patient & réservation", result: "+2x demandes" },
  { category: "Finance", title: "Dashboard conseil", result: "Analyse temps réel" },
];

const testimonials = [
  {
    quote: "Nexora Digital a su clarifier notre message et améliorer immédiatement l'image de marque sur le web.",
    author: "Client PME",
  },
  {
    quote: "Le processus de devis et de suivi est fluide et rassurant pour nos équipes et nos clients.",
    author: "Founder d'une boutique",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
        <section className="grid items-center gap-10 py-14 lg:grid-cols-[1.2fr_0.8fr] lg:py-20">
          <div>
            <span className="inline-flex rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-1 text-sm font-semibold text-cyan-300">
              Une plateforme conçue pour gagner la confiance dès le premier clic
            </span>
            <h1 className="mt-6 text-4xl font-black tracking-tight text-white md:text-6xl">
              Des sites qui convertissent et un service client qui rassure.
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-slate-300">
              Nexora Digital accompagne les entreprises avec une expérience digitale claire, rapide et premium pour générer des demandes, gérer des projets et renforcer la confiance.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#contact" className="rounded-full bg-cyan-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-cyan-300">Demander un devis</a>
              <a href="#portfolio" className="rounded-full border border-white/15 px-6 py-3 font-bold text-white transition hover:bg-white/10">Voir nos réalisations</a>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-2xl font-bold text-cyan-300">+120</div>
                <div className="text-sm text-slate-300">Projets structurés</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-2xl font-bold text-cyan-300">24h</div>
                <div className="text-sm text-slate-300">Réponse moyenne</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-2xl font-bold text-cyan-300">100%</div>
                <div className="text-sm text-slate-300">Suivi clair</div>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-cyan-400/20 bg-gradient-to-br from-cyan-500/20 to-slate-900 p-6 shadow-2xl shadow-cyan-950/30">
            <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-5">
              <p className="text-sm uppercase text-cyan-300">Synthèse du projet</p>
              <div className="mt-6 space-y-4">
                <div className="rounded-xl bg-white/5 p-4">
                  <div className="text-slate-400">Dévis en ligne</div>
                  <div className="text-lg font-semibold">Simplifié & rapide</div>
                </div>
                <div className="rounded-xl bg-white/5 p-4">
                  <div className="text-slate-400">Portail client</div>
                  <div className="text-lg font-semibold">Suivi, factures, tickets</div>
                </div>
                <div className="rounded-xl bg-white/5 p-4">
                  <div className="text-slate-400">Administration</div>
                  <div className="text-lg font-semibold">Gestion complète du business</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="py-8 md:py-14">
          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Services</p>
            <h2 className="mt-2 text-3xl font-bold">Des offres pensées pour la croissance numérique</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <article key={service.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <div className="mb-4 h-10 w-10 rounded-full bg-cyan-400/20" />
                <h3 className="text-xl font-bold text-white">{service.title}</h3>
                <p className="mt-3 text-slate-300">{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-4 py-8 md:grid-cols-2 lg:grid-cols-4 md:py-14">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-bold">Pourquoi nous choisir ?</h3>
            <p className="mt-3 text-slate-300">Un accompagnement clair, rapide et orienté résultat.</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-bold">Processus fiable</h3>
            <p className="mt-3 text-slate-300">Devis, suivi, pièces livrées et support dans un seul parcours.</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-bold">Design premium</h3>
            <p className="mt-3 text-slate-300">Une esthétique moderne qui véhicule la confiance.</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-bold">Support actif</h3>
            <p className="mt-3 text-slate-300">Une relation durable, sans ambiguïté ni perte de temps.</p>
          </div>
        </section>

        <section id="portfolio" className="py-8 md:py-14">
          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Réalisations</p>
            <h2 className="mt-2 text-3xl font-bold">Des cas concrets, des résultats observables</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {projects.map((project) => (
              <article key={project.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <span className="text-sm font-semibold text-cyan-300">{project.category}</span>
                <h3 className="mt-3 text-xl font-bold">{project.title}</h3>
                <p className="mt-2 text-slate-300">{project.result}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="py-8 md:py-14">
          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Témoignages</p>
            <h2 className="mt-2 text-3xl font-bold">La confiance se construit dans les détails</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <blockquote key={testimonial.author} className="rounded-3xl border border-white/10 bg-white/5 p-6 text-slate-200">
                <p className="text-lg">“{testimonial.quote}”</p>
                <footer className="mt-4 font-semibold text-cyan-300">{testimonial.author}</footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section className="py-8 md:py-14">
          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Partenaires</p>
            <h2 className="mt-2 text-3xl font-bold">Des partenaires qui valorisent une présence digitale sérieuse</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center text-slate-200">Digital Growth Lab</div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center text-slate-200">Cameroon Commerce Hub</div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center text-slate-200">Startup Network</div>
          </div>
        </section>

        <section id="contact" className="py-8 md:py-14">
          <div className="grid gap-6 rounded-[28px] border border-cyan-400/20 bg-cyan-400/10 p-6 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Contact</p>
              <h2 className="mt-2 text-3xl font-bold">Prêt à lancer votre projet ?</h2>
              <p className="mt-3 max-w-xl text-slate-200">
                Contactez Nexora Digital pour obtenir un devis, planifier un rendez-vous ou échanger sur vos besoins digitaux.
              </p>
              <div className="mt-5 space-y-2 text-slate-100">
                <p>Email : nexora.digital.se@gmail.com</p>
                <p>Téléphone : +237657506088</p>
                <p>WhatsApp : +237652236142</p>
              </div>
            </div>
            <DevisForm />
          </div>
        </section>
      </section>
    </main>
  );
}
