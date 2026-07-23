import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { RendezVousForm } from "@/components/rendez-vous-form";

const benefits = [
  { title: "Conseil personnalisé", text: "Échange direct avec un expert sur vos objectifs digitaux." },
  { title: "Devis sur mesure", text: "Estimation claire adaptée à votre budget et vos délais." },
  { title: "Sans engagement", text: "Un premier rendez-vous gratuit pour cadrer votre projet." },
];

export default function ReservationPage() {
  return (
    <main className="page-shell">
      <PageHero
        eyebrow="Rendez-vous"
        title="Réservez un échange avec Nexora Digital"
        description="Planifiez un créneau pour discuter de votre projet, obtenir un conseil ou valider un cahier des charges."
        image="/images/project-rdv.jpg"
        imageAlt="Prise de rendez-vous Nexora Digital"
      />

      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <section className="page-section pb-16">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-5">
              <div className="grid gap-4">
                {benefits.map((benefit) => (
                  <article key={benefit.title} className="brand-tile">
                    <h3 className="font-bold text-[#021E4C]">{benefit.title}</h3>
                    <p className="mt-1 text-sm text-[#021E4C]/75">{benefit.text}</p>
                  </article>
                ))}
              </div>

              <div className="relative overflow-hidden rounded-[24px] border border-[#021E4C]/10 image-zoom-hover">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/images/team.jpg"
                    alt="Consultation avec l'équipe Nexora Digital"
                    fill
                    sizes="400px"
                    className="image-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#021E4C]/65 to-transparent" />
                <div className="absolute bottom-0 p-5 text-white">
                  <p className="font-semibold">Consultation en visio ou sur place</p>
                  <p className="text-sm text-white/75">Yaoundé & en ligne</p>
                </div>
              </div>
            </div>

            <div className="brand-card">
              <h2 className="text-2xl font-bold text-[#021E4C]">Formulaire de réservation</h2>
              <p className="mt-2 text-sm text-[#021E4C]/65">Sélectionnez un créneau et décrivez brièvement votre besoin.</p>
              <div className="mt-6">
                <RendezVousForm />
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
