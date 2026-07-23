import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nexora Digital | Plateforme digitale professionnelle",
  description: "Site vitrine, portail client, services, devis et suivi de projets pour Nexora Digital.",
  icons: {
    icon: "/nexoradigital.png",
    shortcut: "/nexoradigital.png",
    apple: "/nexoradigital.png",
  },
  applicationName: "Nexora Digital",
  metadataBase: new URL("https://nexora-digital.local"),
};

export const viewport: Viewport = {
  themeColor: "#0249AD",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
