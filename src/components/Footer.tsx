import { Phone } from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import { BRAND, NAV_ITEMS, getWhatsAppUrl } from '../data/agencyData';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="border-t border-[#D4AF37]/25 bg-[#050E1B] pt-14 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <BrandLogo />
            <p className="mt-4 text-sm font-medium tracking-wide text-[#F5D76E]">
              {BRAND.tagline}
            </p>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-white/60">
              Luxury websites, engaging video production, restaurant menu design, and creative
              templates crafted for modern brands.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
              Quick Links
            </h3>
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-white/75">
              {NAV_ITEMS.map((item, idx) => (
                <li key={item.id} className="inline-flex items-center gap-4">
                  <a
                    href={item.href}
                    className="transition-colors hover:text-[#F5D76E]"
                  >
                    {item.label}
                  </a>
                  {idx < NAV_ITEMS.length - 1 && (
                    <span aria-hidden="true" className="text-[#D4AF37]/35">
                      |
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li>
                <a
                  href={getWhatsAppUrl(`Hello ${BRAND.name}, I would like to connect.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#F5D76E]"
                >
                  <Phone className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#F5D76E]"
                >
                  <InstagramIcon className="h-4 w-4 text-[#D4AF37]" />
                  <span>{BRAND.instagramDisplay}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#D4AF37]/15 pt-6 text-center text-xs text-white/55 sm:flex-row">
          <p>© 2026 LOVEX WEBDESIGN. All Rights Reserved.</p>
          <p className="text-[#D4AF37]/80">{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
