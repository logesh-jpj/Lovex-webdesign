import {
  BadgeIndianRupee,
  CheckCircle2,
  Clapperboard,
  MonitorSmartphone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/agencyData';
import { Reveal } from './Reveal';

const WHY_ICONS = [
  BadgeIndianRupee,
  Sparkles,
  MonitorSmartphone,
  Clapperboard,
  ShieldCheck,
  CheckCircle2,
];

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="relative border-t border-[#D4AF37]/15 bg-[#0B1D33] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF37]">
            THE LOVEX ADVANTAGE
          </span>
          <h2
            className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            WHY <span className="text-[#F5D76E]">CHOOSE US?</span>
          </h2>
          <div className="mx-auto mt-4 h-[2px] w-20 bg-[#D4AF37]" />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = WHY_ICONS[idx];
            return (
              <Reveal key={item.title} delayMs={idx * 75}>
                <div className="glass-card group flex h-full flex-col rounded-2xl p-6 hover:-translate-y-1">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#071426] text-[#F5D76E] transition-colors group-hover:border-[#F5D76E] group-hover:bg-[#D4AF37]/15">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-[#F5D76E] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-white/75">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
