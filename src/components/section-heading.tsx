type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-6 reveal">
      <p className="brand-eyebrow">{eyebrow}</p>
      <h2 className="brand-title">{title}</h2>
      {description ? <p className="brand-description">{description}</p> : null}
    </div>
  );
}
