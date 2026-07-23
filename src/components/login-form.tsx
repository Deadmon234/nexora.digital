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
    <form onSubmit={submit} className="rounded-3xl border border-[#021E4C]/10 bg-white p-6 shadow-md shadow-[#0249AD]/5">
      <div className="grid gap-4">
        <input value={username} onChange={(e) => setUsername(e.target.value)} className="rounded-xl border border-[#021E4C]/10 bg-[#f8fbff] px-4 py-3 text-[#021E4C] placeholder:text-[#021E4C]/45 outline-none transition focus:border-[#0249AD] focus:ring-2 focus:ring-[#0249AD]/15" placeholder="Nom d'utilisateur" required />
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="rounded-xl border border-[#021E4C]/10 bg-[#f8fbff] px-4 py-3 text-[#021E4C] placeholder:text-[#021E4C]/45 outline-none transition focus:border-[#0249AD] focus:ring-2 focus:ring-[#0249AD]/15" placeholder="Mot de passe" required />
        {error ? <p className="text-sm text-rose-500">{error}</p> : null}
        <button type="submit" className="rounded-xl bg-[#0249AD] px-4 py-3 font-bold text-white transition hover:bg-[#021E4C]">Se connecter</button>
      </div>
    </form>
  );
}
