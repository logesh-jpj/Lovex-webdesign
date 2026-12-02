import {
  BookOpen,
  Check,
  Film,
  Globe,
  Layers,
  MessageCircle,
  Video,
} from 'lucide-react';
import { SERVICES, type ServiceItem, getWhatsAppUrl } from '../data/agencyData';
import { Reveal } from './Reveal';

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  switch (name) {
    case 'globe':
      return <Globe className="h-6 w-6" aria-hidden="true" />;
    case 'film':
      return <Film className="h-6 w-6" aria-hidden="true" />;
    case 'video':
      return <Video className="h-6 w-6" aria-hidden="true" />;
    case 'book-open':
      return <BookOpen className="h-6 w-6" aria-hidden="true" />;
    case 'layers':
      return <Layers className="h-6 w-6" aria-hidden="true" />;
  }
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative border-t border-[#D4AF37]/15 bg-[#071426] navy-grid-bg py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF37]">
            WHAT WE OFFER
          </span>
          <h2
            className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            OUR <span className="text-[#F5D76E]">SERVICES</span>
          </h2>
          <div className="mx-auto mt-4 h-[2px] w-20 bg-[#D4AF37]" />
          <p className="mt-5 text-base text-white/75">
            Tailored digital solutions spanning web development, video production, and creative
            brand design.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <Reveal
              key={service.id}
              delayMs={index * 80}
              className={index >= 3 ? 'lg:col-span-1' : ''}
            >
              <article className="glass-card group flex h-full flex-col justify-between rounded-3xl p-7 hover:-translate-y-1.5">
                <div>
                  {/* Header row */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-13 w-13 items-center justify-center rounded-2xl border border-[#D4AF37]/35 bg-[#071426] text-[#F5D76E] transition-colors duration-300 group-hover:border-[#F5D76E] group-hover:bg-[#D4AF37]/15">
                      <ServiceIcon name={service.iconName} />
                    </div>
                    <span className="rounded-full border border-[#D4AF37]/30 bg-[#071426]/85 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#D4AF37]">
                      {service.code}
                    </span>
                  </div>

                  <h3
                    className="mt-6 text-xl font-bold tracking-wide text-white group-hover:text-[#F5D76E] transition-colors"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-white/75">
                    {service.description}
                  </p>

                  {/* Packages or Price Range */}
                  <div className="mt-6 border-t border-[#D4AF37]/15 pt-5">
                    {service.priceRange ? (
                      <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#071426]/70 p-4">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
                          Price Range
                        </p>
                        <p className="mt-1 text-xl font-bold text-[#F5D76E]">
                          {service.priceRange}
                        </p>
                      </div>
                    ) : (
                      <ul className="space-y-2.5">
                        {service.packages?.map((pkg) => (
                          <li
                            key={pkg.name}
                            className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-sm ${
                              pkg.highlighted
                                ? 'border-[#F5D76E]/55 bg-[#D4AF37]/12'
                                : 'border-[#D4AF37]/15 bg-[#071426]/65'
                            }`}
                          >
                            <span className="inline-flex items-center gap-2 font-medium text-white/90">
                              <Check className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                              <span>{pkg.name}</span>
                            </span>
                            <span className="font-bold text-[#F5D76E] whitespace-nowrap">
                              {pkg.price}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {/* WhatsApp CTA */}
                <div className="mt-7 pt-2">
                  <a
                    href={getWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-outline flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                    <span>Get This Service</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
