import { CheckCircle2, ExternalLink, MapPin, Sparkles, UtensilsCrossed } from 'lucide-react';
import { PORTFOLIO_PROJECT } from '../data/agencyData';
import { Reveal } from './Reveal';

export function PortfolioSection() {
  return (
    <section
      id="portfolio"
      className="relative border-t border-[#D4AF37]/15 bg-[#071426] navy-grid-bg py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF37]">
            FEATURED PORTFOLIO
          </span>
          <h2
            className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            OUR WORK <span className="text-[#F5D76E]">SPEAKS FOR US</span>
          </h2>
          <div className="mx-auto mt-4 h-[2px] w-20 bg-[#D4AF37]" />
        </Reveal>

        {/* Single Completed Project Showcase Card */}
        <Reveal delayMs={100} className="mt-14">
          <article className="glass-card group overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              {/* Website Preview Screenshot Area */}
              <div className="lg:col-span-7">
                <div className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-[#071426] shadow-[0_25px_60px_rgba(2,8,18,0.8)] transition-transform duration-500 group-hover:scale-[1.015]">
                  {/* Browser Top Chrome */}
                  <div className="flex items-center justify-between border-b border-[#D4AF37]/20 bg-[#0B1D33] px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#D4AF37]/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    </div>
                    <div className="rounded-md border border-[#D4AF37]/25 bg-[#071426] px-3 py-1 text-[11px] font-medium tracking-wide text-[#F5D76E]">
                      https://kumaravilas.com
                    </div>
                    <span className="hidden text-[10px] uppercase tracking-widest text-white/45 sm:inline">
                      LIVE SITE
                    </span>
                  </div>

                  {/* Styled Website Preview Screenshot */}
                  <div className="relative bg-gradient-to-br from-[#09182D] via-[#0B1D33] to-[#071426] p-6 sm:p-8">
                    {/* Top Mini Nav */}
                    <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-4">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D4AF37]/50 bg-[#071426] text-[#F5D76E]">
                          <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div>
                          <p
                            className="text-xs font-bold tracking-[0.2em] text-[#F5D76E]"
                            style={{ fontFamily: 'var(--font-serif-luxury)' }}
                          >
                            HOTEL KUMARA VILAS
                          </p>
                          <p className="text-[10px] text-white/55">
                            Authentic South Indian Dining
                          </p>
                        </div>
                      </div>
                      <div className="hidden gap-4 text-[11px] text-white/70 sm:flex">
                        <span>Home</span>
                        <span>Menu</span>
                        <span>Specials</span>
                        <span className="text-[#F5D76E]">Visit</span>
                      </div>
                    </div>

                    {/* Preview Hero Inside Browser Frame */}
                    <div className="mt-6 grid gap-5 sm:grid-cols-12 items-center">
                      <div className="sm:col-span-7">
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/30 bg-[#071426]/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-[#D4AF37]">
                          <MapPin className="h-2.5 w-2.5" aria-hidden="true" />
                          Sundarapuram, Coimbatore
                        </span>
                        <h4
                          className="mt-3 text-xl font-bold leading-snug text-white sm:text-2xl"
                          style={{ fontFamily: 'var(--font-serif-luxury)' }}
                        >
                          Traditional Taste,{' '}
                          <span className="text-[#F5D76E]">Memorable Hospitality</span>
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-white/70">
                          Signature Ghee Roasts, Ghee Podi Idly, Seeraga Samba Biryani &amp;
                          authentic South Indian meals crafted fresh daily.
                        </p>
                        <div className="mt-4 flex gap-2">
                          <span className="rounded-md bg-[#D4AF37] px-3 py-1.5 text-[10px] font-bold text-[#071426]">
                            Explore Menu
                          </span>
                          <span className="rounded-md border border-[#D4AF37]/40 px-3 py-1.5 text-[10px] font-semibold text-[#F5D76E]">
                            Find Location
                          </span>
                        </div>
                      </div>

                      {/* Signature Dish Mini Cards */}
                      <div className="space-y-2.5 sm:col-span-5">
                        {[
                          { name: 'Kumaravilas Ghee Roast', tag: 'Signature' },
                          { name: 'Ghee Podi Idly', tag: 'Classic' },
                          { name: 'Seeraga Samba Biryani', tag: 'Specialty' },
                        ].map((dish) => (
                          <div
                            key={dish.name}
                            className="flex items-center justify-between rounded-xl border border-[#D4AF37]/20 bg-[#071426]/85 px-3 py-2.5"
                          >
                            <span className="text-[11px] font-medium text-white/90">
                              {dish.name}
                            </span>
                            <span className="text-[9px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                              {dish.tag}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Floating Milestone Badge */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#D4AF37]/15 pt-4 text-[11px] text-white/65">
                      <span>Built by LOVEX WEBDESIGN</span>
                      <span className="font-semibold text-[#F5D76E]">
                        Completed Client Launch
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Details */}
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/45 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#F5D76E]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    {PORTFOLIO_PROJECT.label}
                  </span>
                  <span className="rounded-full border border-[#D4AF37]/30 bg-[#071426] px-3.5 py-1 text-xs font-semibold text-white/85">
                    Project Value:{' '}
                    <span className="text-[#F5D76E] font-bold">{PORTFOLIO_PROJECT.value}</span>
                  </span>
                </div>

                <h3
                  className="mt-5 text-2xl font-bold tracking-wide text-white sm:text-3xl"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {PORTFOLIO_PROJECT.name}
                </h3>

                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                  {PORTFOLIO_PROJECT.category}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
                  {PORTFOLIO_PROJECT.description}
                </p>

                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                  {PORTFOLIO_PROJECT.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-white/85">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={PORTFOLIO_PROJECT.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm"
                  >
                    <span>Visit Website</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
