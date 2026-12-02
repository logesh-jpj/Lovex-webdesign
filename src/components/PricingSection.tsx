import { ArrowRight, Check, Crown, MessageCircle } from 'lucide-react';
import { SERVICES, getWhatsAppUrl } from '../data/agencyData';
import { Reveal } from './Reveal';

interface PricingSectionProps {
  onSelectService: (serviceTitle: string, packageLabel?: string) => void;
}

export function PricingSection({ onSelectService }: PricingSectionProps) {
  const webService = SERVICES[0];
  const videoEditing = SERVICES[1];
  const videoShoot = SERVICES[2];
  const menuService = SERVICES[3];
  const templateService = SERVICES[4];

  return (
    <section
      id="pricing"
      className="relative border-t border-[#D4AF37]/15 bg-[#0B1D33] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF37]">
            TRANSPARENT PACKAGES
          </span>
          <h2
            className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            INVESTMENT &amp; <span className="text-[#F5D76E]">PRICING</span>
          </h2>
          <div className="mx-auto mt-4 h-[2px] w-20 bg-[#D4AF37]" />
          <p className="mt-5 text-base font-medium text-[#F5D76E]/90">
            Choose Your Package – Let&apos;s Start Building!
          </p>
        </Reveal>

        {/* Website Development Tiers — Highlighting Premium Website */}
        <div className="mt-14">
          <Reveal>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-semibold tracking-[0.22em] text-[#D4AF37]">
                  {webService.code}
                </span>
                <h3
                  className="mt-1 text-2xl font-bold text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {webService.title}
                </h3>
              </div>
              <span className="rounded-full border border-[#D4AF37]/30 bg-[#071426] px-4 py-1.5 text-xs font-medium text-white/75">
                Responsive • Modern • Conversion-Focused
              </span>
            </div>
          </Reveal>

          <div className="grid items-stretch gap-7 lg:grid-cols-3">
            {webService.packages?.map((pkg, idx) => {
              const isHighlighted = Boolean(pkg.highlighted);
              return (
                <Reveal key={pkg.name} delayMs={idx * 90}>
                  <div
                    className={`relative flex h-full flex-col justify-between rounded-3xl p-7 transition-all duration-300 ${
                      isHighlighted
                        ? 'border-2 border-[#F5D76E] bg-gradient-to-b from-[#112947] to-[#071426] shadow-[0_0_45px_rgba(212,175,55,0.22)] lg:-translate-y-2'
                        : 'glass-card hover:-translate-y-1'
                    }`}
                  >
                    {isHighlighted && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F5D76E] px-4 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#071426] shadow-lg">
                        <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{pkg.badge ?? 'MOST POPULAR'}</span>
                      </div>
                    )}

                    <div>
                      <div className="flex items-center justify-between">
                        <h4 className="text-lg font-bold text-white">{pkg.name}</h4>
                        {isHighlighted && (
                          <span className="text-xs font-semibold text-[#F5D76E]">Recommended</span>
                        )}
                      </div>

                      <div className="mt-4 border-b border-[#D4AF37]/20 pb-5">
                        <p className="text-2xl font-bold text-[#F5D76E] sm:text-3xl">
                          {pkg.price}
                        </p>
                      </div>

                      <ul className="mt-5 space-y-3">
                        {pkg.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-sm text-white/80">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex flex-col gap-2.5">
                      <a
                        href={getWhatsAppUrl(
                          `Hello LOVEX WEBDESIGN, I want to start with the ${pkg.name} package (${pkg.price}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold ${
                          isHighlighted ? 'btn-gold' : 'btn-gold-outline'
                        }`}
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Book on WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => onSelectService(webService.title, `${pkg.name} (${pkg.price})`)}
                        className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold text-white/70 transition-colors hover:text-[#F5D76E]"
                      >
                        <span>Enquire via Form</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Video Editing & Video Editing + Shoot */}
        <div className="mt-14 grid gap-7 lg:grid-cols-2">
          {[videoEditing, videoShoot].map((service, sIdx) => (
            <Reveal key={service.id} delayMs={sIdx * 100}>
              <div className="glass-card flex h-full flex-col justify-between rounded-3xl p-7">
                <div>
                  <span className="text-xs font-semibold tracking-[0.22em] text-[#D4AF37]">
                    {service.code}
                  </span>
                  <h3
                    className="mt-1 text-2xl font-bold text-white"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/75">{service.description}</p>

                  <div className="mt-6 space-y-3">
                    {service.packages?.map((pkg) => (
                      <div
                        key={pkg.name}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D4AF37]/20 bg-[#071426]/80 px-4 py-3.5 transition-colors hover:border-[#F5D76E]/50"
                      >
                        <div>
                          <p className="font-semibold text-white">{pkg.name}</p>
                          <p className="text-xs text-white/60">{pkg.features[0]}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-lg font-bold text-[#F5D76E]">{pkg.price}</span>
                          <a
                            href={getWhatsAppUrl(
                              `Hello LOVEX WEBDESIGN, I am interested in ${service.title} – ${pkg.name} (${pkg.price}).`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-gold-outline rounded-lg px-3 py-1.5 text-xs font-semibold"
                          >
                            Select
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="btn-gold-outline flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
                  >
                    <span>Enquire About {service.title}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Menu Card Design & Creative Templates */}
        <div className="mt-7 grid gap-7 lg:grid-cols-2">
          {[menuService, templateService].map((service, sIdx) => (
            <Reveal key={service.id} delayMs={sIdx * 100}>
              <div className="glass-card flex h-full flex-col justify-between rounded-3xl p-7">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-semibold tracking-[0.22em] text-[#D4AF37]">
                        {service.code}
                      </span>
                      <h3
                        className="mt-1 text-2xl font-bold text-white"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {service.title}
                      </h3>
                    </div>
                    <span className="rounded-full border border-[#F5D76E]/45 bg-[#071426] px-4 py-1.5 text-sm font-bold text-[#F5D76E]">
                      {service.priceRange}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-white/75">
                    {service.description}
                  </p>

                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {service.packages?.[0]?.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs sm:text-sm text-white/80">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={getWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-outline inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                    <span>Get This Service</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title, service.priceRange)}
                    className="btn-gold inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm"
                  >
                    <span>Start Building</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Bottom Pricing CTA Banner */}
        <Reveal className="mt-12">
          <div className="glass-card flex flex-col items-center justify-between gap-6 rounded-3xl p-7 text-center sm:flex-row sm:text-left">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
                READY TO ELEVATE YOUR BRAND?
              </p>
              <h3
                className="mt-1.5 text-xl font-bold text-white sm:text-2xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Choose Your Package – Let&apos;s Start Building!
              </h3>
            </div>
            <a
              href={getWhatsAppUrl(
                "Hello LOVEX WEBDESIGN, I've reviewed your packages and would like to start building my project!"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold inline-flex shrink-0 items-center gap-2 rounded-full px-7 py-3.5 text-sm sm:text-base"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Start on WhatsApp</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
