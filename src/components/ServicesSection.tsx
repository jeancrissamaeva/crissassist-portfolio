import { ArrowRight, ArrowUpRight, Check, Code2, Headset, Network } from 'lucide-react';
import { SERVICE_PILLARS, ServiceInterest } from '../data/portfolioData';

interface ServicesSectionProps {
  onSelectService: (interest: ServiceInterest) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="py-20 bg-surface/85 backdrop-blur-sm border-b border-outline-variant/60"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Sticky Heading Column (Reference: "Services for" split) */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
          <span className="inline-block font-mono text-xs font-medium text-primary-ink uppercase tracking-widest">
            Expertise &amp; Capabilities
          </span>
          <h2 className="font-display text-3xl sm:text-[36px] leading-[1.15] font-semibold text-secondary tracking-tight text-balance">
            Services built for clarity and calm execution
          </h2>
          <p className="text-base text-on-surface-variant leading-relaxed">
            Tailored support pillars designed to unburden founders, executives,
            and growing teams.
          </p>
          <p className="font-mono text-xs text-primary-ink tracking-wide pt-1">
            Support <span aria-hidden="true">•</span> Automate{' '}
            <span aria-hidden="true">•</span> Build
          </p>
        </div>

        {/* Right Frosted Service Cards Stack */}
        <div className="lg:col-span-8 space-y-6">
          {SERVICE_PILLARS.map((service) => {
            const Icon =
              service.icon === 'support'
                ? Headset
                : service.icon === 'automation'
                  ? Network
                  : Code2;
            return (
              <div
                key={service.id}
                className="relative overflow-hidden bg-surface border border-outline-variant/80 rounded-3xl p-7 sm:p-8 shadow-[0_12px_36px_rgba(38,57,75,0.06)] hover:border-primary/70 transition-all group"
              >
                {/* Delicate Top-Right Sky-Blue Gradient & Dot Matrix */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 right-0 w-72 h-52 bg-gradient-to-bl from-primary-container/40 via-primary-container/10 to-transparent bg-card-dots pointer-events-none"
                />

                <div className="relative space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-full bg-surface-container border border-outline-variant/60 text-primary-ink flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-secondary">
                        {service.title}
                      </h3>
                    </div>

                    <a
                      href="#contact"
                      onClick={() => onSelectService(service.interestValue)}
                      aria-label={`Inquire about ${service.title}`}
                      className="w-9 h-9 rounded-full bg-primary-container-soft text-primary-ink hover:bg-primary hover:text-on-primary flex items-center justify-center transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>

                  <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-2xl">
                    {service.description}
                  </p>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-outline-variant/50">
                    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm text-secondary">
                      {service.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-center gap-1.5">
                          <Check
                            className="w-3.5 h-3.5 text-primary-ink shrink-0"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href="#contact"
                      onClick={() => onSelectService(service.interestValue)}
                      className="inline-flex items-center gap-1.5 text-primary-ink font-semibold hover:underline text-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
