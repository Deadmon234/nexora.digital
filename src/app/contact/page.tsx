import { SectionHeading } from "@/components/section-heading";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Parlons de votre projet"
          description="Nous sommes à l’écoute de vos besoins, de vos idées et des opportunités à transformer en solutions concrètes."
        />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-2xl font-bold">Coordonnées</h3>
            <div className="mt-4 space-y-2 text-slate-300">
              <p>Email : nexora.digital.se@gmail.com</p>
              <p>Téléphone : +237657506088</p>
              <p>WhatsApp : +237652236142</p>
            </div>
          </div>

          <form className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="grid gap-4">
              <input className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-400" placeholder="Nom complet" />
              <input className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-400" placeholder="Email" />
              <textarea className="min-h-32 rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-400" placeholder="Votre demande" />
              <button className="rounded-xl bg-cyan-400 px-4 py-3 font-bold text-slate-950">Envoyer</button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
