type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
};

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "center",
  as: Tag = "h2",
}: Props) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-2xl ${alignCls}`}>
      {eyebrow && (
        <p className="font-serif text-xs uppercase tracking-[0.4em] text-gold-dark">
          {eyebrow}
        </p>
      )}
      <Tag className="mt-3 font-serif text-3xl font-semibold leading-tight text-maroon sm:text-4xl lg:text-5xl">
        {title}
      </Tag>
      {description && (
        <p className="mt-5 text-base leading-relaxed text-ink/70 sm:text-lg">
          {description}
        </p>
      )}
      <div
        className={`mt-6 h-px w-20 bg-gold ${align === "center" ? "mx-auto" : ""}`}
        aria-hidden
      />
    </div>
  );
}

