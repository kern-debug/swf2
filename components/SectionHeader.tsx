interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeader({
  label,
  title,
  subtitle,
  centered = true,
}: SectionHeaderProps) {
  return (
    <div className={centered ? "text-center" : ""}>
      {label && (
        <span className="inline-block text-xs font-700 tracking-widest uppercase text-primary-blue mb-3">
          {label}
        </span>
      )}
      <h2 className="text-[1.625rem] leading-tight font-800 text-deep-blue text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-text-muted text-balance">
          {subtitle}
        </p>
      )}
    </div>
  );
}
