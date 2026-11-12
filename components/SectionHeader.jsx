export function SectionHeader({ title, subtitle, linkText, linkHref }) {
  return (
    <div className="flex flex-col lg:flex-row justify-between items-end gap-6 mb-10">
      <div>
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
      {linkText && linkHref && (
        <a
          href={linkHref}
          className="text-sm font-semibold text-black hover:underline underline-offset-4 transition-colors"
        >
          {linkText} →
        </a>
      )}
    </div>
  );
}
