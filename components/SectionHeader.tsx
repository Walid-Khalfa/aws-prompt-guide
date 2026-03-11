interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export function SectionHeader({ title, subtitle, centered = false }: SectionHeaderProps) {
  return (
    <div className={`mb-16 ${centered ? "text-center flex flex-col items-center" : ""}`}>
      <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 font-display mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg md:text-xl text-slate-600 leading-relaxed max-w-3xl ${centered ? "mx-auto" : ""}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
