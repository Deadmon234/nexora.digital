import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
  { href: "/rendez-vous", label: "Rendez-vous" },
];

const serviceLinks = [
  { href: "/services#vitrine", label: "Site vitrine" },
  { href: "/services#ecommerce", label: "E-commerce" },
  { href: "/services#sur-mesure", label: "Application sur mesure" },
  { href: "/services#seo", label: "SEO & maintenance" },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto">
      <div className="footer-cta-band">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-10 lg:flex-row lg:items-center lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/80">Prêt à avancer ?</p>
            <h2 className="mt-2 text-2xl font-black tracking-tight md:text-3xl">
              Transformez votre présence digitale dès aujourd&apos;hui.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-full bg-white px-6 py-3 text-sm font-bold text-[#021E4C] transition hover:bg-white/90">
              Demander un devis
            </Link>
            <Link
              href="/rendez-vous"
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-bold text-white transition hover:border-white hover:bg-white/10"
            >
              Prendre rendez-vous
            </Link>
          </div>
        </div>
      </div>

      <div className="footer-shell">
        <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Link href="/" className="inline-flex items-center gap-3">
                <Image
                  src="/nexoradigital.png"
                  alt="Nexora Digital"
                  width={48}
                  height={48}
                  className="rounded-full border border-white/15 bg-white/5"
                />
                <span className="text-xl font-black tracking-tight text-gray-400">Nexora Digital</span>
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
                Agence digitale premium au Cameroun. Sites web, e-commerce, applications sur mesure et accompagnement
                complet pour entreprises qui veulent convertir et rassurer.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <a
                  href="mailto:nexora.digital.se@gmail.com"
                  className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/80 transition hover:border-[#54C755]/50 hover:text-[#54C755]"
                >
                  Email
                </a>
                <a
                  href="https://wa.me/237652236142"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/80 transition hover:border-[#54C755]/50 hover:text-[#54C755]"
                >
                  WhatsApp
                </a>
                <a
                  href="tel:+237657506088"
                  className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/80 transition hover:border-[#54C755]/50 hover:text-[#54C755]"
                >
                  Appeler
                </a>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white/45">Navigation</h3>
              <ul className="mt-4 space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="footer-link text-sm">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white/45">Services</h3>
              <ul className="mt-4 space-y-2.5">
                {serviceLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="footer-link text-sm">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white/45">Contact</h3>
              <ul className="mt-4 space-y-3 text-sm text-white/65">
                <li>
                  <span className="block text-xs uppercase tracking-wider text-white/40">Email</span>
                  <a href="mailto:nexora.digital.se@gmail.com" className="footer-link">
                    nexora.digital.se@gmail.com
                  </a>
                </li>
                <li>
                  <span className="block text-xs uppercase tracking-wider text-white/40">Téléphone</span>
                  <a href="tel:+237657506088" className="footer-link">
                    +237 657 506 088
                  </a>
                </li>
                <li>
                  <span className="block text-xs uppercase tracking-wider text-white/40">WhatsApp</span>
                  <a href="https://wa.me/237652236142" target="_blank" rel="noopener noreferrer" className="footer-link">
                    +237 652 236 142
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-divider mt-12 flex flex-col gap-4 pt-8 md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-white/45">© {year} Nexora Digital. Tous droits réservés.</p>
            <div className="flex flex-wrap gap-5 text-sm">
              <Link href="/contact" className="footer-link">
                Mentions légales
              </Link>
              <Link href="/contact" className="footer-link">
                Politique de confidentialité
              </Link>
              <Link href="/contact" className="footer-link">
                CGV
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
