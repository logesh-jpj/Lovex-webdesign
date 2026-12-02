import { useEffect, useState } from 'react';
import { Menu, Sparkles, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/agencyData';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onGetQuote: () => void;
}

export function Navbar({ onGetQuote }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#D4AF37]/25 bg-[#071426]/88 backdrop-blur-xl shadow-[0_10px_35px_rgba(3,10,20,0.55)]'
          : 'border-b border-[#D4AF37]/10 bg-[#071426]/70 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#home"
          aria-label="LOVEX WEBDESIGN Home"
          className="rounded-lg focus-visible:outline-[#F5D76E]"
        >
          <BrandLogo />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative text-sm font-medium tracking-wide transition-colors duration-200 ${
                  isActive ? 'text-[#F5D76E]' : 'text-white/80 hover:text-[#F5D76E]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-[2px] bg-[#D4AF37] transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={onGetQuote}
            className="btn-gold inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm tracking-wide"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Get a Quote</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#0B1D33] text-[#F5D76E] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`overflow-hidden border-t border-[#D4AF37]/15 bg-[#071426]/95 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          mobileOpen ? 'max-h-[460px] opacity-100' : 'max-h-0 opacity-0 border-t-0'
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col space-y-1 px-4 py-4 sm:px-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={handleLinkClick}
                className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#0B1D33] text-[#F5D76E] border border-[#D4AF37]/30'
                    : 'text-white/85 hover:bg-[#0B1D33]/60 hover:text-[#F5D76E]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onGetQuote();
              }}
              className="btn-gold flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Get a Quote</span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
