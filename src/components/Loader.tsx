import { useEffect, useState } from 'react';

export function Loader() {
  const [fading, setFading] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setFading(true), 850);
    const removeTimer = window.setTimeout(() => setHidden(true), 1300);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      aria-hidden={fading}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#071426] transition-opacity duration-500 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D4AF37]/50 bg-[#0B1D33] shadow-[0_0_40px_rgba(212,175,55,0.22)]">
          <svg width="34" height="34" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M14 14V50H32" stroke="#D4AF37" strokeWidth="5" strokeLinecap="square" />
            <path d="M28 14L50 50M50 14L28 50" stroke="#F5D76E" strokeWidth="4" strokeLinecap="square" />
          </svg>
        </div>

        <p
          className="text-xl font-bold tracking-[0.34em] text-[#F5D76E]"
          style={{ fontFamily: 'var(--font-serif-luxury)' }}
        >
          LOVEX
        </p>
        <p className="mt-1 text-[11px] font-medium tracking-[0.42em] text-white/65">
          WEBDESIGN
        </p>

        <div className="mt-6 h-[2px] w-40 overflow-hidden rounded-full bg-[#0B1D33]">
          <div className="animate-loader-line h-full w-full bg-gradient-to-r from-[#D4AF37] via-[#F5D76E] to-[#D4AF37]" />
        </div>
      </div>
    </div>
  );
}
