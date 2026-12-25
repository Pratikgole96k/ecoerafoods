import logoMark from '../assets/ecoera-logo-mark.png';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ variant = 'dark', compact = false }: BrandLogoProps) {
  const isLight = variant === 'light';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-white p-1 shadow-xs transition-colors ${
          isLight ? 'border-[#C6A15B]/55' : 'border-[#DCE7D8]'
        }`}
      >
        <img
          src={logoMark}
          alt="Ecoera Enterprises logo"
          width={44}
          height={44}
          decoding="async"
          className="h-full w-full object-contain"
        />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif text-[1.05rem] font-semibold tracking-[0.08em] uppercase sm:text-[1.15rem] ${
            isLight ? 'text-[#FFFFFF]' : 'text-[#173D2B]'
          }`}
        >
          ECOERA
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[0.65rem] font-medium tracking-[0.26em] uppercase ${
              isLight ? 'text-[#DEC38A]' : 'text-[#47784D]'
            }`}
          >
            Enterprises
          </span>
        )}
      </div>
    </div>
  );
}
