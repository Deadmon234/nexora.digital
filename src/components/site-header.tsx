"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header sticky top-0 z-50 border-b border-[#021E4C]/8 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/nexoradigital.png"
            alt="Nexora Digital"
            width={42}
            height={42}
            className="rounded-full border border-[#021E4C]/10 bg-white"
            priority
          />
          <div className="leading-tight">
            <span className="block text-lg font-black tracking-tight text-[#021E4C]">Nexora Digital</span>
            <span className="hidden text-[11px] font-medium uppercase tracking-[0.18em] text-[#0249AD]/70 sm:block">
              Agence web premium
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`site-nav-link ${isActive(pathname, item.href) ? "site-nav-link-active" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/rendez-vous" className="site-nav-cta-secondary">
            Rendez-vous
          </Link>
          <Link href="/contact" className="site-nav-cta-primary">
            Devis gratuit
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#021E4C]/10 text-[#021E4C] lg:hidden"
          aria-expanded={open}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {open ? (
        <div className="border-t border-[#021E4C]/8 bg-white px-6 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navigation mobile">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  isActive(pathname, item.href)
                    ? "bg-[#0249AD]/10 text-[#0249AD]"
                    : "text-[#021E4C]/80 hover:bg-[#f8fbff]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 grid gap-2 border-t border-[#021E4C]/8 pt-3">
              <Link href="/rendez-vous" onClick={() => setOpen(false)} className="site-nav-cta-secondary justify-center">
                Rendez-vous
              </Link>
              <Link href="/contact" onClick={() => setOpen(false)} className="site-nav-cta-primary justify-center">
                Devis gratuit
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
