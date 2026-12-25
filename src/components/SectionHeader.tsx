interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  className = '',
}: SectionHeaderProps) {
  const isCenter = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div
      className={`${isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <div
          className={`mb-3 inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.2em] uppercase ${
            isDark ? 'text-[#DEC38A]' : 'text-[#47784D]'
          }`}
        >
          <span
            className={`h-px w-7 ${isDark ? 'bg-[#C6A15B]' : 'bg-[#C6A15B]'}`}
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
          {isCenter && (
            <span
              className={`h-px w-7 ${isDark ? 'bg-[#C6A15B]' : 'bg-[#C6A15B]'}`}
              aria-hidden="true"
            />
          )}
        </div>
      )}
      <h2
        className={`font-serif text-3xl leading-[1.18] font-medium tracking-[-0.015em] text-balance sm:text-4xl lg:text-[2.6rem] ${
          isDark ? 'text-[#FFFFFF]' : 'text-[#173D2B]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-[1.0625rem] ${
            isDark ? 'text-[#DCE7D8]/90' : 'text-[#5A635D]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
