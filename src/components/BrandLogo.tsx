interface BrandLogoProps {
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/45 bg-[#0B1D33] shadow-[0_0_20px_rgba(212,175,55,0.18)]">
        <svg
          width="24"
          height="24"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M14 14V50H32"
            stroke="#D4AF37"
            strokeWidth="5"
            strokeLinecap="square"
          />
          <path
            d="M28 14L50 50M50 14L28 50"
            stroke="#F5D76E"
            strokeWidth="4"
            strokeLinecap="square"
          />
        </svg>
      </div>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className="text-base sm:text-lg font-bold tracking-[0.2em] text-[#F5D76E]"
            style={{ fontFamily: 'var(--font-serif-luxury)' }}
          >
            LOVEX
          </span>
          <span className="mt-1 text-[10px] sm:text-[11px] font-semibold tracking-[0.34em] text-white/85">
            WEBDESIGN
          </span>
        </div>
      )}
    </div>
  );
}
