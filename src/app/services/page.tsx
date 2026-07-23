import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";

const services = [
  {
    id: "vitrine",
    title: "Création de site vitrine",
    text: "Une présence web moderne pour présenter votre activité, rassurer vos visiteurs et générer des demandes.",
    image: "/images/service-vitrine.jpg",
    features: ["Design sur mesure", "Responsive mobile", "Formulaire de contact", "Optimisation SEO de base"],
  },
  {
    id: "ecommerce",
    title: "Site e-commerce",
    text: "Un parcours client fluide, pensé pour convertir les visiteurs en achats et fidéliser votre clientèle.",
    image: "/images/service-ecommerce.jpg",
    features: ["Catalogue produits", "Paiement sécurisé", "Gestion des commandes", "Analytics ventes"],
  },
  {
    id: "sur-mesure",
    title: "Développement sur mesure",
    text: "Des solutions adaptées à vos processus internes, votre business model et vos objectifs de croissance.",
    image: "/images/service-app.jpg",
    features: ["Architecture scalable", "API & intégrations", "Tableaux de bord", "Automatisations"],
  },
  {
    id: "mobile",
    title: "Application mobile",
    text: "Une expérience mobile rapide, engageante et pensée pour l'usage quotidien de vos utilisateurs.",
    image: "/images/service-app.jpg",
    features: ["iOS & Android", "UX native", "Notifications push", "Synchronisation cloud"],
  },
  {
    id: "design",
    title: "UI/UX Design",
    text: "Des interfaces élégantes, lisibles et orientées conversion pour une image de marque premium.",
    image: "/images/workspace.jpg",
    features: ["Wireframes & maquettes", "Design system", "Prototypage", "Tests utilisateurs"],
  },
  {
    id: "seo",
    title: "Maintenance & hébergement",
    text: "Performance, sécurité et tranquillité d'esprit pour que votre site reste compétitif dans la durée.",
    image: "/images/service-seo.jpg",
    features: ["Hébergement fiable", "Sauvegardes", "Mises à jour", "Support réactif"],
  },
];

export default function ServicesPage() {
  return (
    <main className="page-shell">
      <PageHero
        eyebrow="Services"
        title="Une offre complète pour construire votre présence digitale"
        description="Chaque service répond à une problématique concrète : crédibilité, conversion, organisation, performance."
        image="/images/service-vitrine.jpg"
        imageAlt="Services Nexora Digital"
        cta={{ href: "/contact", label: "Obtenir un devis" }}
      />

      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <section className="page-section">
          <div className="grid gap-8">
            {services.map((service, index) => (
              <article
                key={service.id}
                id={service.id}
                className="brand-card scroll-mt-28 overflow-hidden p-0"
              >
                <div className={`grid items-center gap-0 lg:grid-cols-2 ${index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                  <div className="relative min-h-[16rem] lg:min-h-[20rem] image-zoom-hover">
                    <Image src={service.image} alt={service.title} fill sizes="(max-width: 1024px) 100vw, 576px" className="image-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#021E4C]/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#021E4C]/10" />
                  </div>
                  <div className="p-8">
                    <span className="brand-badge">{String(index + 1).padStart(2, "0")}</span>
                    <h3 className="mt-4 text-2xl font-bold text-[#021E4C]">{service.title}</h3>
                    <p className="mt-3 leading-relaxed text-[#021E4C]/75">{service.text}</p>
                    <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-[#021E4C]/80">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#108E61]/15 text-[#108E61]">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3 w-3">
                              <path d="M5 12l5 5L20 7" />
                            </svg>
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="page-section pb-16">
          <SectionHeading
            eyebrow="Besoin d'un conseil ?"
            title="Nous vous aidons à choisir la bonne formule"
            description="Chaque projet est unique. Contactez-nous pour un échange gratuit et un devis adapté à vos objectifs."
          />
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="brand-button-primary">
              Demander un devis
            </Link>
            <Link href="/rendez-vous" className="brand-button-secondary">
              Planifier un rendez-vous
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
