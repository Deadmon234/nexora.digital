export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-6 px-6 py-8 lg:grid-cols-3 lg:px-8">
        <div>
          <h3 className="text-lg font-bold text-white">Nexora Digital</h3>
          <p className="mt-2 text-sm">Plateforme web premium dédiée à la confiance, au suivi client et à la croissance des entreprises.</p>
        </div>
        <div>
          <h4 className="font-semibold text-white">Contact</h4>
          <ul className="mt-2 space-y-1 text-sm">
            <li>Email : nexora.digital.se@gmail.com</li>
            <li>Téléphone : +237657506088</li>
            <li>WhatsApp : +237652236142</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white">Navigation</h4>
          <ul className="mt-2 space-y-1 text-sm">
            <li>Accueil</li>
            <li>Services</li>
            <li>Portail client</li>
            <li>Administration</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
