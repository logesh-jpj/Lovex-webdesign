import { ArrowRight, PlayCircle, Sparkles } from 'lucide-react';
import { Hero3DVisual } from './Hero3DVisual';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#071426] navy-grid-bg pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle Radial Gold & Navy Depth Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-96 w-96 rounded-full bg-[#D4AF37]/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/6 h-80 w-80 rounded-full bg-[#0B1D33] blur-[100px]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#0B1D33]/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#F5D76E]">
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
            <span>LOVEX WEBDESIGN • Digital Creative Agency</span>
          </div>

          <h1
            className="mt-6 text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            WE BUILD{' '}
            <span className="text-[#D4AF37]">DIGITAL EXPERIENCES</span>{' '}
            THAT GROW YOUR BRAND.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/78 sm:text-lg">
            From stunning websites to engaging video content, we transform your ideas into powerful
            digital experiences.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#services"
              className="btn-gold inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm sm:text-base"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="btn-gold-outline inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold sm:text-base"
            >
              <PlayCircle className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span>Start Your Project</span>
            </a>
          </div>

          {/* Core Agency Disciplines Bar */}
          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-[#D4AF37]/20 pt-7 sm:grid-cols-4">
            {[
              { label: 'Website', sub: 'Development' },
              { label: 'Video', sub: 'Editing & Shoot' },
              { label: 'Menu Card', sub: 'Luxury Design' },
              { label: 'Creative', sub: 'Brand Templates' },
            ].map((item) => (
              <div key={item.label} className="flex flex-col">
                <span className="text-sm font-semibold text-[#F5D76E]">{item.label}</span>
                <span className="text-xs text-white/65">{item.sub}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right 3D Agency Visual */}
        <div className="lg:col-span-5">
          <Hero3DVisual />
        </div>
      </div>
    </section>
  );
}
