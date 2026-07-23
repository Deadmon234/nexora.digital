import Image from "next/image";
import { LoginForm } from "@/components/login-form";

export default function ConnexionPage() {
  return (
    <main className="page-shell">
      <div className="mx-auto grid max-w-6xl gap-0 px-6 py-10 lg:grid-cols-2 lg:px-8 lg:py-16">
        <div className="hidden lg:block">
          <div className="relative h-full min-h-[32rem] overflow-hidden rounded-[28px] border border-[#021E4C]/10 image-zoom-hover">
            <Image
              src="/images/workspace.jpg"
              alt="Espace Nexora Digital"
              fill
              sizes="540px"
              className="image-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#021E4C]/80 via-[#021E4C]/30 to-transparent" />
            <div className="absolute bottom-0 p-8 text-white">
              <Image src="/nexoradigital.png" alt="Nexora Digital" width={56} height={56} className="rounded-full border border-white/20" />
              <h1 className="mt-4 text-3xl font-black">Espace sécurisé</h1>
              <p className="mt-2 max-w-sm text-white/75">
                Connectez-vous pour accéder à votre espace personnel et suivre l&apos;avancement de vos projets.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center lg:pl-10">
          <div className="brand-card reveal">
            <p className="brand-eyebrow">Connexion</p>
            <h2 className="mt-2 text-3xl font-black text-[#021E4C]">Accédez à votre espace</h2>
            <p className="mt-2 text-sm text-[#021E4C]/65">Identifiants fournis lors de la création de votre compte client.</p>
            <div className="mt-6">
              <LoginForm />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
