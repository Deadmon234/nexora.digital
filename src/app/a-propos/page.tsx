import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";

const values = [
  { title: "Clarté", description: "Des parcours simples, des messages nets, zéro jargon inutile." },
  { title: "Confiance", description: "Transparence sur les délais, les livrables et le suivi de chaque étape." },
  { title: "Exécution", description: "Du design à la mise en ligne, une exigence constante sur la qualité." },
  { title: "Suivi durable", description: "Un accompagnement qui continue après le lancement de votre projet." },
];

const milestones = [
  { value: "2019", label: "Création de Nexora Digital" },
  { value: "+120", label: "Projets accompagnés" },
  { value: "15+", label: "Secteurs d'activité" },
  { value: "98%", label: "Clients satisfaits" },
];

export default function AboutPage() {
  return (
    <main className="page-shell">
      <PageHero
        eyebrow="À propos"
        title="Une agence digitale pensée pour inspirer confiance"
        description="Nexora Digital conçoit des expériences web et des plateformes qui rendent votre activité plus crédible, plus simple à gérer et plus rapide à développer."
        image="/images/team.jpg"
        imageAlt="Équipe Nexora Digital"
      />

      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <section className="page-section">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-[28px] border border-[#021E4C]/10 shadow-[var(--shadow-soft)] image-zoom-hover">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/workspace.jpg"
                  alt="Studio Nexora Digital"
                  fill
                  sizes="(max-width: 1024px) 100vw, 540px"
                  className="image-cover"
                />
              </div>
            </div>
            <div className="grid gap-5">
              <article className="brand-card">
                <h3 className="text-2xl font-bold text-[#021E4C]">Notre mission</h3>
                <p className="mt-3 leading-relaxed text-[#021E4C]/75">
                  Aider les entreprises à se positionner avec un esprit numérique premium, des interfaces rassurantes
                  et un accompagnement orienté résultat — du premier contact à la mise en ligne.
                </p>
              </article>
              <article className="brand-card">
                <h3 className="text-2xl font-bold text-[#021E4C]">Notre vision</h3>
                <p className="mt-3 leading-relaxed text-[#021E4C]/75">
                  Devenir la référence camerounaise en matière de solutions digitales claires, performantes et
                  accessibles aux PME, startups et organisations en croissance.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="page-section">
          <SectionHeading eyebrow="Chiffres clés" title="Une croissance bâtie sur la confiance" />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {milestones.map((item) => (
              <div key={item.label} className="stat-card text-center">
                <div className="text-3xl font-black text-[#0249AD]">{item.value}</div>
                <div className="mt-1 text-sm text-[#021E4C]/65">{item.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="page-section">
          <SectionHeading eyebrow="Valeurs" title="Ce qui guide chacun de nos projets" />
          <div className="grid gap-5 md:grid-cols-2">
            {values.map((value) => (
              <article key={value.title} className="brand-tile">
                <div className="mb-3 h-1 w-10 rounded-full bg-[linear-gradient(90deg,#0249AD,#54C755)]" />
                <h3 className="text-xl font-bold text-[#021E4C]">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#021E4C]/75">{value.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="page-section pb-16">
          <div className="showcase-banner image-zoom-hover">
            <Image src="/images/hero-main.jpg" alt="" fill sizes="1200px" className="image-cover" aria-hidden />
            <div className="showcase-banner-overlay" />
            <div className="relative z-10 flex min-h-[18rem] flex-col justify-center p-8 md:p-12">
              <h2 className="max-w-xl text-3xl font-black text-white md:text-4xl">Prêt à travailler avec nous ?</h2>
              <p className="mt-3 max-w-lg text-white/75">
                Discutons de votre projet et construisons ensemble une présence digitale à la hauteur de vos ambitions.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/contact" className="brand-button-primary">
                  Demander un devis
                </Link>
                <Link href="/rendez-vous" className="brand-button-secondary bg-white/10 text-white border-white/25 hover:bg-white/20 hover:text-white">
                  Prendre rendez-vous
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
