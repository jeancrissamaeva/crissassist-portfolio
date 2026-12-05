import { Code2, Network, Server, Zap } from 'lucide-react';
import { TRUSTED_BRANDS } from '../data/portfolioData';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-14 pb-16 md:pt-20 md:pb-20 bg-transparent bg-grid-pattern"
    >
      {/* Subtle Bottom Sky-Blue Gradient Wash matching reference layout */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-primary-container/35 via-primary-container/10 to-transparent pointer-events-none"
      />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Asymmetric Staggered Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-10 items-start">
          {/* Upper Left: Airy Availability & Brand Accent */}
          <div className="lg:col-span-5 flex flex-col items-start gap-2.5 pt-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface/90 border border-outline-variant/80 text-secondary font-mono text-[11px] tracking-wide shadow-xs">
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="w-2.5 h-2.5 text-primary-ink"
                fill="currentColor"
              >
                <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" />
              </svg>
              <span>Q2/Q3 Retainers Open</span>
            </div>
            <p className="font-mono text-xs text-primary-ink tracking-wide pl-1">
              Support <span aria-hidden="true">•</span> Automate{' '}
              <span aria-hidden="true">•</span> Build
            </p>
          </div>

          {/* Upper Right: Dominant Display Headline */}
          <div className="lg:col-span-7 text-left">
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[52px] font-bold text-secondary tracking-tight leading-[1.12] text-balance">
              Technical support and digital solutions —{' '}
              <span className="text-primary-ink">
                thoughtfully delivered.
              </span>
            </h1>
          </div>

          {/* Lower Left: Value Proposition + Pill CTAs */}
          <div className="lg:col-span-5 lg:pt-4 space-y-6 text-left">
            <p className="text-base sm:text-[17px] text-on-surface-variant leading-relaxed max-w-md">
              CrissAssist provides thoughtful technical and digital operations
              support, helping businesses organize workflows, handle technical
              tasks, and build practical digital solutions with absolute calm
              and precision.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 pl-2 pr-6 py-2.5 rounded-full bg-gradient-to-r from-primary to-[#5a84a8] text-on-primary font-semibold text-sm hover:opacity-95 active:scale-[0.98] transition-all shadow-[0_8px_22px_rgba(66,107,140,0.28)] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center p-1 overflow-hidden shrink-0">
                  <img
                    src="./assets/aistudio/brand_logo_aeb8fe20.png"
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </span>
                <span>Let&apos;s Work Together</span>
              </a>

              <a
                href="#services"
                className="px-6 py-3 rounded-full bg-surface/90 border border-outline-variant text-secondary font-semibold text-sm hover:bg-surface hover:border-primary transition-all shadow-xs whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Explore Services
              </a>
            </div>
          </div>

          {/* Lower Right Spacer for Airy Diagonal Balance */}
          <div className="hidden lg:block lg:col-span-7" aria-hidden="true" />
        </div>

        {/* Bottom-of-Hero Brand Support Strip */}
        <div className="pt-16 md:pt-20 pb-2 text-center">
          <p className="text-sm text-on-surface-variant font-medium mb-7">
            Brands &amp; teams we&apos;ve supported
          </p>
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 max-w-4xl mx-auto">
            {TRUSTED_BRANDS.map((brand) => {
              const Icon =
                brand.icon === 'hub'
                  ? Network
                  : brand.icon === 'code'
                    ? Code2
                    : brand.icon === 'zap'
                      ? Zap
                      : Server;
              return (
                <div
                  key={brand.name}
                  className="flex items-center gap-2 font-display font-bold text-base sm:text-lg text-secondary/85 hover:text-secondary transition-colors"
                >
                  <Icon
                    className="w-5 h-5 text-primary-ink"
                    aria-hidden="true"
                  />
                  <span>{brand.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
