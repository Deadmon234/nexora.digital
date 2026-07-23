import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";

const posts = [
  {
    title: "Pourquoi un site web est indispensable ?",
    excerpt: "Un site bien pensé devient un outil de confiance et un vecteur de conversion pour toute entreprise moderne.",
    category: "Stratégie",
    readTime: "5 min",
    date: "12 juin 2026",
    image: "/images/hero-main.jpg",
  },
  {
    title: "Comment choisir un hébergement ?",
    excerpt: "Le bon hébergement garantit performance, sécurité et disponibilité de votre présence digitale.",
    category: "Technique",
    readTime: "7 min",
    date: "28 mai 2026",
    image: "/images/service-seo.jpg",
  },
  {
    title: "SEO pour débutants",
    excerpt: "Les bonnes bases permettent d'augmenter la visibilité sans casser votre budget marketing.",
    category: "SEO",
    readTime: "6 min",
    date: "15 mai 2026",
    image: "/images/service-vitrine.jpg",
  },
  {
    title: "Conseils de cybersécurité",
    excerpt: "Quelques bonnes pratiques peuvent éviter des erreurs coûteuses pour votre entreprise en ligne.",
    category: "Sécurité",
    readTime: "4 min",
    date: "2 mai 2026",
    image: "/images/workspace.jpg",
  },
];

export default function BlogPage() {
  return (
    <main className="page-shell">
      <PageHero
        eyebrow="Blog"
        title="Des contenus pour mieux comprendre le digital"
        description="Conseils, bonnes pratiques et réflexions utiles pour prendre de meilleures décisions sur votre présence web."
        image="/images/service-vitrine.jpg"
        imageAlt="Blog Nexora Digital"
      />

      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <section className="page-section">
          <SectionHeading eyebrow="Articles récents" title="Actualités & guides pratiques" />
          <div className="grid gap-6 md:grid-cols-2">
            {posts.map((post) => (
              <article
                key={post.title}
                className="group overflow-hidden rounded-3xl border border-[#021E4C]/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="portfolio-image image-zoom-hover relative">
                  <Image src={post.image} alt={post.title} fill sizes="(max-width: 768px) 100vw, 560px" className="image-cover" />
                  <span className="absolute left-4 top-4 z-10 brand-badge bg-white/90 backdrop-blur">{post.category}</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-[#021E4C]/50">
                    <time>{post.date}</time>
                    <span>·</span>
                    <span>{post.readTime} de lecture</span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-[#021E4C] group-hover:text-[#0249AD]">{post.title}</h3>
                  <p className="mt-3 leading-relaxed text-[#021E4C]/75">{post.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#0249AD]">
                    Lire l&apos;article
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 transition group-hover:translate-x-0.5">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="page-section pb-16">
          <div className="brand-section bg-[linear-gradient(135deg,rgba(2,73,173,0.06),rgba(84,199,85,0.04))] text-center">
            <h2 className="text-2xl font-black text-[#021E4C]">Un projet en tête ?</h2>
            <p className="mx-auto mt-3 max-w-lg text-[#021E4C]/75">
              Nos articles vous informent, notre équipe vous accompagne. Contactez-nous pour concrétiser vos idées.
            </p>
            <Link href="/contact" className="brand-button-primary mt-6 inline-flex">
              Nous contacter
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
