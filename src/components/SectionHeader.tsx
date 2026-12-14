interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
}: SectionHeaderProps) {
  return (
    <div className="mb-10 sm:mb-12">
      <div className="mb-3 flex items-center gap-3">
        <span className="font-mono text-xs font-medium tracking-wider text-[#477A65]">
          {index}
        </span>
        <span className="h-px w-6 bg-[#C5A45B]/70" aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#858D88]">
          {eyebrow}
        </span>
      </div>
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <h2 className="font-serif text-3xl font-medium tracking-tight text-[#252B28] sm:text-4xl">
          {title}
        </h2>
        {subtitle && (
          <p className="max-w-md text-sm leading-relaxed text-[#525B56] md:text-right">
            {subtitle}
          </p>
        )}
      </div>
      <div className="mt-6 h-px w-full bg-[#E8ECE9]" aria-hidden="true" />
    </div>
  );
}
