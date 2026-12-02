import { Award, Cpu, Handshake, Palette } from 'lucide-react';
import { ABOUT_HIGHLIGHTS } from '../data/agencyData';
import { Reveal } from './Reveal';

const PILLAR_ICONS = [Palette, Cpu, Award, Handshake];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-[#D4AF37]/15 bg-[#0B1D33] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Narrative */}
          <Reveal className="lg:col-span-6">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF37]">
              WHO WE ARE
            </span>
            <h2
              className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              ABOUT <span className="text-[#F5D76E]">LOVEX WEBDESIGN</span>
            </h2>
            <div className="mt-4 h-[2px] w-20 bg-[#D4AF37]" />

            <p className="mt-6 text-base leading-relaxed text-white/80 sm:text-lg">
              LOVEX WEBDESIGN is a creative digital service agency focused on helping businesses
              build a strong online presence. We combine modern website development, professional
              video editing, creative video production and graphic design to help brands stand out
              in the digital world.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <span
                  key={item.title}
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#071426]/80 px-4 py-2 text-xs font-semibold tracking-wide text-[#F5D76E]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                  {item.title}
                </span>
              ))}
            </div>
          </Reveal>

          {/* Right 4 Highlight Pillars */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = PILLAR_ICONS[idx];
              return (
                <Reveal key={item.title} delayMs={idx * 90}>
                  <article className="glass-card h-full rounded-2xl p-6 hover:-translate-y-1">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#071426] text-[#F5D76E]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
