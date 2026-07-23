import { LoginForm } from "@/components/login-form";

export default function ConnexionPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-4xl px-6 py-10 lg:px-8">
        <header className="mb-8 rounded-3xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Connexion</p>
          <h1 className="mt-2 text-3xl font-black">Accès sécurisé aux espaces Nexora</h1>
        </header>
        <LoginForm />
      </div>
    </main>
  );
}
