import { useState } from 'react';
import { Check } from 'lucide-react';
import { PROCESS_STAGES } from '../data/portfolioData';

export function ProcessSection() {
  const [selectedStep, setSelectedStep] = useState<string>('01');
  const activeStage =
    PROCESS_STAGES.find((s) => s.step === selectedStep) ?? PROCESS_STAGES[0];

  return (
    <section
      id="process"
      className="py-20 bg-surface/65 backdrop-blur-sm border-y border-outline-variant/60"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="inline-block font-mono text-xs font-medium text-primary-ink uppercase tracking-widest">
            Engagement Workflow
          </span>
          <h2 className="font-display text-2xl sm:text-[32px] leading-tight font-semibold text-secondary tracking-tight text-balance">
            How We Collaborate Together
          </h2>
          <p className="text-base text-on-surface-variant leading-relaxed">
            A transparent, 4-stage methodology designed to eliminate guesswork
            and ensure seamless project delivery.
          </p>
        </div>

        {/* 4 Stages Interactive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {PROCESS_STAGES.map((stage) => {
            const isSelected = stage.step === selectedStep;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setSelectedStep(stage.step)}
                aria-pressed={isSelected}
                className={`text-left rounded-2xl p-6 space-y-3 border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isSelected
                    ? 'bg-primary-container-soft border-primary shadow-[0_8px_24px_rgba(38,57,75,0.08)]'
                    : 'bg-surface/90 border-outline-variant/80 hover:border-primary/60 shadow-xs'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-primary-ink font-bold tabular-nums">
                    {stage.step}
                  </span>
                  <span className="font-mono text-[11px] text-on-surface-variant">
                    {stage.cadence}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-secondary">
                  {stage.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {stage.summary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Stage Deliverables Strip */}
        <div className="mt-6 bg-surface/95 border border-outline-variant/80 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
          <div>
            <span className="font-mono text-xs text-primary-ink font-semibold uppercase tracking-wider">
              Stage {activeStage.step} Deliverables · {activeStage.title}
            </span>
            <p className="text-sm text-on-surface-variant mt-1">
              Key outputs delivered during {activeStage.cadence}:
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {activeStage.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-secondary font-medium"
              >
                <Check
                  className="w-4 h-4 text-primary-ink shrink-0"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
