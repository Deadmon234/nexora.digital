import Image from "next/image";
import Link from "next/link";
import { DevisForm } from "@/components/devis-form";
import { PageHero } from "@/components/page-hero";

const contactItems = [
  {
    label: "Email",
    value: "nexora.digital.se@gmail.com",
    href: "mailto:nexora.digital.se@gmail.com",
    description: "Réponse sous 24h en moyenne",
  },
  {
    label: "Téléphone",
    value: "+237 657 506 088",
    href: "tel:+237657506088",
    description: "Du lundi au samedi, 8h–18h",
  },
  {
    label: "WhatsApp",
    value: "+237 652 236 142",
    href: "https://wa.me/237652236142",
    description: "Messages et appels vocaux",
  },
];

export default function ContactPage() {
  return (
    <main className="page-shell">
      <PageHero
        eyebrow="Contact"
        title="Parlons de votre projet"
        description="Nous sommes à l'écoute de vos besoins, de vos idées et des opportunités à transformer en solutions concrètes."
        image="/images/workspace.jpg"
        imageAlt="Contact Nexora Digital"
      />

      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <section className="page-section pb-16">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="space-y-5">
              <div className="brand-card">
                <h3 className="text-2xl font-bold text-[#021E4C]">Coordonnées</h3>
                <p className="mt-2 text-sm text-[#021E4C]/65">
                  Choisissez le canal qui vous convient. Notre équipe vous répond rapidement.
                </p>
                <div className="mt-5 space-y-3">
                  {contactItems.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex items-start gap-4 rounded-2xl border border-[#021E4C]/10 bg-[#f8fbff] px-4 py-4 transition hover:border-[#0249AD]/30 hover:bg-white"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0249AD]/10 text-sm font-bold text-[#0249AD]">
                        {item.label[0]}
                      </span>
                      <span>
                        <span className="block text-xs uppercase tracking-wider text-[#021E4C]/50">{item.label}</span>
                        <span className="font-semibold text-[#021E4C]">{item.value}</span>
                        <span className="mt-0.5 block text-xs text-[#021E4C]/55">{item.description}</span>
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="relative overflow-hidden rounded-[24px] border border-[#021E4C]/10 image-zoom-hover">
                <div className="relative aspect-[16/10]">
                  <Image
                    src="/images/team.jpg"
                    alt="Équipe Nexora Digital disponible pour vous accompagner"
                    fill
                    sizes="400px"
                    className="image-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#021E4C]/70 to-transparent" />
                <div className="absolute bottom-0 p-5 text-white">
                  <p className="text-sm font-semibold">Une équipe à votre écoute</p>
                  <p className="text-xs text-white/75">Yaoundé, Cameroun — projets locaux & internationaux</p>
                </div>
              </div>

              <Link href="/rendez-vous" className="brand-button-secondary inline-flex w-full justify-center">
                Préférez un rendez-vous ? Planifier un créneau
              </Link>
            </div>

            <div className="brand-card">
              <h3 className="text-2xl font-bold text-[#021E4C]">Demande de devis</h3>
              <p className="mt-2 text-sm text-[#021E4C]/65">Remplissez le formulaire et recevez une proposition personnalisée.</p>
              <div className="mt-6">
                <DevisForm />
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
