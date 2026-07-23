import Image from "next/image";
import Link from "next/link";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  cta?: { href: string; label: string };
};

export function PageHero({ eyebrow, title, description, image = "/images/hero-main.jpg", imageAlt = "", cta }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="page-hero-bg image-zoom-hover">
        <Image src={image} alt={imageAlt || title} fill priority sizes="100vw" className="image-cover" />
        <div className="page-hero-overlay" />
      </div>
      <div className="page-hero-content mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <p className="brand-eyebrow text-[#54C755]">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-black leading-tight tracking-tight text-white md:text-5xl">{title}</h1>
        {description ? <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/78">{description}</p> : null}
        {cta ? (
          <Link href={cta.href} className="brand-button-primary mt-8 inline-flex">
            {cta.label}
          </Link>
        ) : null}
      </div>
    </section>
  );
}
