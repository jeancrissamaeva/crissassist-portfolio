import { useState } from 'react';
import {
  Code2,
  Cpu,
  Server,
  SlidersHorizontal,
  Users,
  Zap,
} from 'lucide-react';
import { TOOLCHAIN_CATEGORIES } from '../data/portfolioData';

type FilterGroup = 'all' | 'engineering' | 'automation' | 'ops';

const FILTER_OPTIONS: { id: FilterGroup; label: string }[] = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'engineering', label: 'Web & Environments' },
  { id: 'automation', label: 'Automation & AI' },
  { id: 'ops', label: 'Ops & Collaboration' },
];

export function ToolchainSection() {
  const [activeGroup, setActiveGroup] = useState<FilterGroup>('all');

  const visibleCategories =
    activeGroup === 'all'
      ? TOOLCHAIN_CATEGORIES
      : TOOLCHAIN_CATEGORIES.filter((cat) => cat.group === activeGroup);

  return (
    <section id="tools" className="py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-10">
          <span className="inline-block font-mono text-xs font-medium text-primary-ink uppercase tracking-widest">
            Technical Proficiency
          </span>
          <h2 className="font-display text-2xl sm:text-[32px] leading-tight font-semibold text-secondary tracking-tight text-balance">
            The CrissAssist Toolchain
          </h2>
          <p className="text-base text-on-surface-variant leading-relaxed">
            Tested, enterprise-grade software and platforms mastered to
            streamline your operations.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex justify-center mb-10">
          <div
            role="tablist"
            aria-label="Filter toolchain categories"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 bg-surface-container/90 backdrop-blur-sm rounded-full border border-outline-variant/60"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeGroup === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveGroup(option.id)}
                  className={`px-4 py-2 text-xs font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isSelected
                      ? 'bg-surface text-secondary shadow-sm font-semibold'
                      : 'text-on-surface-variant hover:text-secondary'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Categorized Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((category) => {
            const Icon =
              category.icon === 'code'
                ? Code2
                : category.icon === 'zap'
                  ? Zap
                  : category.icon === 'users'
                    ? Users
                    : category.icon === 'sliders'
                      ? SlidersHorizontal
                      : category.icon === 'server'
                        ? Server
                        : Cpu;

            return (
              <div
                key={category.id}
                className="bg-surface/92 backdrop-blur-sm border border-outline-variant/80 rounded-2xl p-6 space-y-4 shadow-[0_8px_28px_rgba(38,57,75,0.05)] hover:border-primary/70 transition-colors"
              >
                <h3 className="font-display text-lg font-semibold text-secondary flex items-center gap-2.5">
                  <Icon
                    className="w-5 h-5 text-primary-ink shrink-0"
                    aria-hidden="true"
                  />
                  <span>{category.title}</span>
                </h3>
                <div className="flex flex-wrap gap-2 pt-1">
                  {category.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1.5 bg-primary-container-soft text-secondary font-mono text-xs rounded-lg border border-outline-variant/70"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
