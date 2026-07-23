import Image from "next/image";
import { DevisForm } from "@/components/devis-form";
import { SectionHeading } from "@/components/section-heading";

const services = [
  {
    title: "Site vitrine",
    description: "Une présence web premium pensée pour transformer le trafic en demandes de contact.",
    image: "/images/service-vitrine.jpg",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M8 15h4" />
      </svg>
    ),
  },
  {
    title: "E-commerce",
    description: "Ventes, paiements et expérience d'achat optimisée pour convertir vos visiteurs.",
    image: "/images/service-ecommerce.jpg",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <circle cx="9" cy="20" r="1.5" />
        <circle cx="18" cy="20" r="1.5" />
        <path d="M2 4h2l2.5 12h11l2-8H6" />
      </svg>
    ),
  },
  {
    title: "Application sur mesure",
    description: "Des outils internes et des plateformes à forte valeur ajoutée, built pour la croissance.",
    image: "/images/service-app.jpg",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M9 9h6M9 13h4M9 17h2" />
      </svg>
    ),
  },
  {
    title: "SEO & maintenance",
    description: "Visibilité, performance et fiabilité : tout ce qu'il faut pour rester compétitif.",
    image: "/images/service-seo.jpg",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
  },
];

const stats = [
  { value: "+120", label: "Projets structurés" },
  { value: "24h", label: "Réponse moyenne" },
  { value: "100%", label: "Suivi clair" },
  { value: "4.9/5", label: "Satisfaction client" },
];

const process = [
  {
    step: "01",
    title: "Échange & cadrage",
    description: "Nous comprenons vos objectifs, votre audience et vos contraintes pour poser les bonnes bases.",
  },
  {
    step: "02",
    title: "Proposition & devis",
    description: "Un devis clair, des délais réalistes et un plan d'action transparent avant de démarrer.",
  },
  {
    step: "03",
    title: "Conception & développement",
    description: "Design premium, développement rigoureux et validations régulières tout au long du projet.",
  },
  {
    step: "04",
    title: "Lancement & suivi",
    description: "Mise en ligne, formation et accompagnement continu via le portail client Nexora.",
  },
];

const projects = [
  {
    category: "E-commerce",
    title: "Boutique premium",
    result: "+38% conversion",
    image: "/images/project-ecommerce.jpg",
  },
  {
    category: "PME",
    title: "Plateforme de prise de rendez-vous",
    result: "-45% temps de traitement",
    image: "/images/project-rdv.jpg",
  },
  {
    category: "Santé",
    title: "Portail patient & réservation",
    result: "+2x demandes",
    image: "/images/project-sante.jpg",
  },
  {
    category: "Finance",
    title: "Dashboard conseil",
    result: "Analyse temps réel",
    image: "/images/project-finance.jpg",
  },
];

const testimonials = [
  {
    quote: "Nexora Digital a su clarifier notre message et améliorer immédiatement l'image de marque sur le web.",
    author: "Jean-Marc N.",
    role: "Directeur commercial, PME",
    avatar: "/images/avatar-1.jpg",
  },
  {
    quote: "Le processus de devis et de suivi est fluide et rassurant pour nos équipes et nos clients.",
    author: "Aïcha B.",
    role: "Fondatrice, boutique en ligne",
    avatar: "/images/avatar-2.jpg",
  },
];

const partners = [
  "Digital Growth Lab",
  "Cameroon Commerce Hub",
  "Startup Network",
  "TechBridge Africa",
  "Innovate CM",
  "ScaleUp Hub",
];

const whyUs = [
  { title: "Pourquoi nous choisir ?", description: "Un accompagnement clair, rapide et orienté résultat." },
  { title: "Processus fiable", description: "Devis, suivi, pièces livrées et support dans un seul parcours." },
  { title: "Design premium", description: "Une esthétique moderne qui véhicule la confiance." },
  { title: "Support actif", description: "Une relation durable, sans ambiguïté ni perte de temps." },
];

export default function Home() {
  return (
    <main className="page-shell">
      {/* Hero */}
      <section className="hero-mesh mx-auto max-w-6xl px-6 pb-6 pt-6 lg:px-8 lg:pb-10 lg:pt-10">
        <div className="grid items-center gap-12 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
          <div className="reveal">
            <span className="brand-pill">
              <span className="inline-block h-2 w-2 rounded-full bg-[#54C755]" />
              Une plateforme conçue pour gagner la confiance dès le premier clic
            </span>
            <h1 className="mt-6 text-4xl font-black leading-[1.08] tracking-tight text-[#021E4C] md:text-6xl">
              Des sites qui{" "}
              <span className="bg-[linear-gradient(135deg,#0249AD,#108E61)] bg-clip-text text-transparent">
                convertissent
              </span>{" "}
              et un service client qui rassure.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#021E4C]/75">
              Nexora Digital accompagne les entreprises avec une expérience digitale claire, rapide et premium pour
              générer des demandes, gérer des projets et renforcer la confiance.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#contact" className="brand-button-primary">
                Demander un devis
              </a>
              <a href="#portfolio" className="brand-button-secondary">
                Voir nos réalisations
              </a>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="stat-card">
                  <div className="text-2xl font-black text-[#0249AD]">{stat.value}</div>
                  <div className="mt-1 text-sm text-[#021E4C]/65">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal hero-visual image-zoom-hover">
            <Image
              src="/images/hero-main.jpg"
              alt="Tableau de bord analytics et croissance digitale"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 540px"
              className="image-cover"
            />
            <div className="hero-visual-overlay" />
            <div className="hero-floating-card">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0249AD]">Plateforme Nexora</p>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {[
                  { label: "Devis", value: "En ligne" },
                  { label: "Portail", value: "Client 24/7" },
                  { label: "Admin", value: "Complet" },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl bg-[#0249AD]/5 px-3 py-2 text-center">
                    <div className="text-[10px] uppercase tracking-wider text-[#021E4C]/55">{item.label}</div>
                    <div className="text-sm font-bold text-[#021E4C]">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Showcase banner */}
        <section className="py-8 md:py-12">
          <div className="showcase-banner image-zoom-hover">
            <Image
              src="/images/team.jpg"
              alt="Équipe Nexora Digital en réunion de projet"
              fill
              sizes="(max-width: 1200px) 100vw, 1152px"
              className="image-cover"
            />
            <div className="showcase-banner-overlay" />
            <div className="relative z-10 flex h-full min-h-[22rem] flex-col justify-center p-8 md:p-12 lg:max-w-xl">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#54C755]">Notre approche</p>
              <h2 className="mt-3 text-3xl font-black leading-tight text-white md:text-4xl">
                Une agence proche de vos enjeux, du brief au lancement.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/75">
                Nous combinons design, développement et suivi client dans une seule expérience fluide — pensée pour les
                PME et startups qui veulent avancer vite, sans compromis sur la qualité.
              </p>
              <a href="/a-propos" className="mt-6 inline-flex w-fit rounded-full bg-white px-6 py-3 text-sm font-bold text-[#021E4C] transition hover:bg-white/90">
                Découvrir Nexora Digital
              </a>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-10 md:py-16">
          <SectionHeading
            eyebrow="Services"
            title="Des offres pensées pour la croissance numérique"
            description="Du site vitrine à l'application sur mesure, chaque prestation est conçue pour générer des résultats mesurables."
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <article
                key={service.title}
                className="brand-card group overflow-hidden p-0 transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-18px_rgba(2,73,173,0.2)]"
              >
                <div className="service-card-image image-zoom-hover">
                  <Image src={service.image} alt={service.title} fill sizes="(max-width: 768px) 100vw, 280px" className="image-cover" />
                </div>
                <div className="p-6">
                  <div className="service-icon float-icon -mt-10 relative z-10 border-2 border-white shadow-md">{service.icon}</div>
                  <h3 className="mt-4 text-xl font-bold text-[#021E4C]">{service.title}</h3>
                  <p className="mt-3 leading-relaxed text-[#021E4C]/75">{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Why us + workspace image */}
        <section className="py-10 md:py-16">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-[28px] border border-[#021E4C]/10 shadow-[var(--shadow-soft)] image-zoom-hover">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/workspace.jpg"
                  alt="Espace de travail moderne Nexora Digital"
                  fill
                  sizes="(max-width: 1024px) 100vw, 540px"
                  className="image-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#021E4C]/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">Studio digital</p>
                <p className="mt-1 text-lg font-bold">Conception, développement & suivi au même endroit</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {whyUs.map((item, index) => (
                <div
                  key={item.title}
                  className="brand-tile transition hover:-translate-y-0.5"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div className="mb-3 h-1 w-10 rounded-full bg-[linear-gradient(90deg,#0249AD,#54C755)]" />
                  <h3 className="text-lg font-bold text-[#021E4C]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#021E4C]/75">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-10 md:py-16">
          <SectionHeading
            eyebrow="Notre méthode"
            title="Un parcours clair, de l'idée au lancement"
            description="Quatre étapes structurées pour avancer sereinement, sans surprise ni zone d'ombre."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {process.map((step) => (
              <article key={step.step} className="process-step" data-step={step.step}>
                <h3 className="text-lg font-bold text-[#021E4C]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#021E4C]/75">{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Portfolio */}
        <section id="portfolio" className="py-10 md:py-16">
          <SectionHeading
            eyebrow="Réalisations"
            title="Des cas concrets, des résultats observables"
            description="Chaque projet est pensé pour répondre à un enjeu business précis."
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {projects.map((project) => (
              <article
                key={project.title}
                className="group overflow-hidden rounded-3xl border border-[#021E4C]/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="portfolio-image image-zoom-hover relative">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 280px"
                    className="image-cover"
                  />
                  <span className="absolute left-4 top-4 z-10 brand-badge bg-white/90 backdrop-blur">{project.category}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#021E4C]">{project.title}</h3>
                  <p className="mt-3 flex items-center gap-2 font-semibold text-[#108E61]">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                      <path d="M7 17l9.2-9.2M17 17V7H7" />
                    </svg>
                    {project.result}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-10 md:py-16">
          <SectionHeading eyebrow="Témoignages" title="La confiance se construit dans les détails" />
          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <blockquote
                key={testimonial.author}
                className="brand-section relative overflow-hidden bg-[linear-gradient(135deg,#ffffff,rgba(248,251,255,0.95))]"
              >
                <svg viewBox="0 0 24 24" className="absolute -right-2 -top-2 h-24 w-24 text-[#0249AD]/5" fill="currentColor">
                  <path d="M7.17 6A5.17 5.17 0 002 11.17V22h7v-7H7.17A5.17 5.17 0 017.17 6zM18.17 6A5.17 5.17 0 0013 11.17V22h7v-7h-2.83A5.17 5.17 0 0118.17 6z" />
                </svg>
                <p className="relative text-lg leading-relaxed text-[#021E4C]/85">&ldquo;{testimonial.quote}&rdquo;</p>
                <footer className="relative mt-5 flex items-center gap-4 border-t border-[#021E4C]/8 pt-4">
                  <div className="avatar-ring relative h-14 w-14 shrink-0">
                    <Image src={testimonial.avatar} alt={testimonial.author} fill sizes="56px" className="image-cover" />
                  </div>
                  <cite className="not-italic">
                    <span className="font-bold text-[#0249AD]">{testimonial.author}</span>
                    <span className="mt-0.5 block text-sm text-[#021E4C]/55">{testimonial.role}</span>
                  </cite>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        {/* Partners marquee */}
        <section className="py-10 md:py-16">
          <SectionHeading
            eyebrow="Partenaires"
            title="Des partenaires qui valorisent une présence digitale sérieuse"
          />
          <div className="overflow-hidden rounded-2xl border border-[#021E4C]/10 bg-white py-5 shadow-sm">
            <div className="marquee-track">
              {[...partners, ...partners].map((partner, index) => (
                <div
                  key={`${partner}-${index}`}
                  className="flex min-w-[220px] items-center justify-center gap-3 rounded-xl border border-[#021E4C]/8 bg-[#f8fbff] px-6 py-4"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0249AD]/10 text-xs font-black text-[#0249AD]">
                    {partner.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="text-sm font-semibold text-[#021E4C]/75">{partner}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="pb-16 pt-10 md:pb-20">
          <div className="relative overflow-hidden rounded-[28px] border border-[#0249AD]/15">
            <div className="absolute inset-0">
              <Image
                src="/images/workspace.jpg"
                alt=""
                fill
                sizes="1200px"
                className="image-cover opacity-20"
                aria-hidden
              />
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(2,73,173,0.08),rgba(84,199,85,0.05))]" />
            </div>
            <div className="relative grid gap-8 p-6 lg:grid-cols-[1fr_0.95fr] lg:p-8">
              <div>
                <SectionHeading
                  eyebrow="Contact"
                  title="Prêt à lancer votre projet ?"
                  description="Contactez Nexora Digital pour obtenir un devis, planifier un rendez-vous ou échanger sur vos besoins digitaux."
                />
                <div className="mt-2 space-y-4">
                  {[
                    { label: "Email", value: "nexora.digital.se@gmail.com", href: "mailto:nexora.digital.se@gmail.com" },
                    { label: "Téléphone", value: "+237 657 506 088", href: "tel:+237657506088" },
                    { label: "WhatsApp", value: "+237 652 236 142", href: "https://wa.me/237652236142" },
                  ].map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-4 rounded-2xl border border-[#021E4C]/10 bg-white/90 px-4 py-3 backdrop-blur transition hover:border-[#0249AD]/30 hover:bg-white"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0249AD]/10 text-sm font-bold text-[#0249AD]">
                        {item.label[0]}
                      </span>
                      <span>
                        <span className="block text-xs uppercase tracking-wider text-[#021E4C]/50">{item.label}</span>
                        <span className="font-semibold text-[#021E4C]">{item.value}</span>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
              <DevisForm />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
