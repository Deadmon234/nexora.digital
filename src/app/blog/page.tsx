import { SectionHeading } from "@/components/section-heading";

const posts = [
  { title: "Pourquoi un site web est indispensable ?", excerpt: "Un site bien pensé devient un outil de confiance et un vecteur de conversion." },
  { title: "Comment choisir un hébergement ?", excerpt: "Le bon hébergement garantit performance, sécurité et disponibilité de votre présence digitale." },
  { title: "SEO pour débutants", excerpt: "Les bonnes bases permettent d’augmenter la visibilité sans casser votre budget." },
  { title: "Conseils de cybersécurité", excerpt: "Quelques bonnes pratiques peuvent éviter des erreurs coûteuses pour votre entreprise." },
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
        <SectionHeading
          eyebrow="Blog"
          title="Des contenus pour mieux comprendre le digital"
          description="Des conseils, des bonnes pratiques et des réflexions utiles pour prendre de meilleures décisions sur votre présence web."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {posts.map((post) => (
            <article key={post.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-xl font-bold">{post.title}</h3>
              <p className="mt-3 text-slate-300">{post.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
