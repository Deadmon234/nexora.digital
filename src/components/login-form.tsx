"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function LoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const response = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error || "Échec d’authentification");
      return;
    }

    window.localStorage.setItem("nexora-token", payload.token);
    window.localStorage.setItem("nexora-role", payload.user.role);
    router.push(payload.user.role === "admin" ? "/admin" : "/portail-client");
  };

  return (
    <form onSubmit={submit} className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <div className="grid gap-4">
        <input value={username} onChange={(e) => setUsername(e.target.value)} className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white" placeholder="Nom d'utilisateur" required />
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white" placeholder="Mot de passe" required />
        {error ? <p className="text-sm text-rose-300">{error}</p> : null}
        <button type="submit" className="rounded-xl bg-cyan-400 px-4 py-3 font-bold text-slate-950">Se connecter</button>
      </div>
    </form>
  );
}
