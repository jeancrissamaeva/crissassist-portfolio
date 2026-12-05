import { useState } from 'react';
import {
  BadgeCheck,
  CheckCircle2,
  Clock,
  Compass,
  Leaf,
  Plus,
  RotateCcw,
} from 'lucide-react';
import {
  BRAND_PRINCIPLES,
  INITIAL_OPS_TASKS,
  OpsTask,
} from '../data/portfolioData';

const SAMPLE_EXTRA_TASKS: Omit<OpsTask, 'id'>[] = [
  {
    title: 'Notion SOP Knowledge Base Sync',
    category: 'Operations',
    status: 'Done',
    timeSavedMins: 85,
  },
  {
    title: 'Stripe Webhook Billing Alert',
    category: 'Automation',
    status: 'In Progress',
    timeSavedMins: 110,
  },
  {
    title: 'Landing Page Core Web Vitals Audit',
    category: 'Web Ops',
    status: 'Done',
    timeSavedMins: 120,
  },
];

export function AboutSection() {
  const [tasks, setTasks] = useState<OpsTask[]>(INITIAL_OPS_TASKS);
  const [sampleIndex, setSampleIndex] = useState(0);

  const toggleTaskStatus = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === 'Done' ? 'In Progress' : 'Done',
            }
          : task,
      ),
    );
  };

  const handleAddSampleTask = () => {
    const nextSample = SAMPLE_EXTRA_TASKS[sampleIndex % SAMPLE_EXTRA_TASKS.length];
    const newTask: OpsTask = {
      ...nextSample,
      id: `custom-${Date.now()}`,
    };
    setTasks((prev) => [newTask, ...prev].slice(0, 4));
    setSampleIndex((prev) => prev + 1);
  };

  const handleResetTasks = () => {
    setTasks(INITIAL_OPS_TASKS);
    setSampleIndex(0);
  };

  const completedCount = tasks.filter((t) => t.status === 'Done').length;
  const totalMinutesSaved = tasks
    .filter((t) => t.status === 'Done')
    .reduce((acc, t) => acc + t.timeSavedMins, 0);
  const efficiencyGain = (34.0 + completedCount * 4.25).toFixed(1);

  return (
    <section
      id="about"
      className="py-20 bg-surface/75 backdrop-blur-sm border-y border-outline-variant/60"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Editorial Copy + Brand Voice Principles */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <span className="inline-block font-mono text-xs font-medium text-primary-ink uppercase tracking-widest">
              Brand Voice · About CrissAssist
            </span>
            <h2 className="font-display text-2xl sm:text-[32px] leading-tight font-semibold text-secondary tracking-tight text-balance">
              Thoughtful support, backed by technical understanding.
            </h2>
            <p className="text-base text-on-surface-variant leading-relaxed">
              In a fast-paced digital landscape, operational friction drains
              your energy. CrissAssist acts as your calm, reliable partner to
              stabilize, streamline, and scale your day-to-day operations.
            </p>
          </div>

          <div className="divide-y divide-outline-variant/60 border-t border-outline-variant/60">
            {BRAND_PRINCIPLES.map((principle) => {
              const Icon =
                principle.icon === 'spa'
                  ? Leaf
                  : principle.icon === 'architecture'
                    ? Compass
                    : BadgeCheck;
              return (
                <div
                  key={principle.id}
                  className="py-4 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-full bg-surface-container border border-outline-variant/70 text-primary-ink flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-base font-semibold text-secondary">
                      {principle.title}
                    </h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Interactive Operations Console Card */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden bg-surface/95 backdrop-blur-md border border-outline-variant rounded-3xl p-5 sm:p-7 shadow-[0_14px_42px_rgba(38,57,75,0.08)] space-y-5 text-left">
            <div
              aria-hidden="true"
              className="absolute top-0 right-0 w-72 h-56 bg-gradient-to-bl from-primary-container/35 via-primary-container/10 to-transparent bg-card-dots pointer-events-none"
            />

            {/* Window Title Bar */}
            <div className="relative flex items-center justify-between border-b border-outline-variant/60 pb-4">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="w-3 h-3 rounded-full bg-error inline-block" />
                <span className="w-3 h-3 rounded-full bg-primary-container inline-block" />
                <span className="w-3 h-3 rounded-full bg-primary inline-block" />
              </div>
              <span className="font-mono text-xs text-on-surface-variant">
                criss-assist-ops.exe
              </span>
            </div>

            {/* Active Task Stream */}
            <div className="relative bg-surface-low/90 p-4 rounded-2xl border border-outline-variant/60 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs text-primary-ink font-semibold tracking-wider uppercase">
                    Live Task Queue
                  </span>
                  <span className="px-2.5 py-0.5 bg-primary-container text-secondary rounded-full font-mono text-[11px] font-semibold">
                    Active · {completedCount}/{tasks.length} Done
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleAddSampleTask}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface border border-outline-variant text-xs font-medium text-secondary hover:border-primary transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    Queue Task
                  </button>
                  {tasks.length !== INITIAL_OPS_TASKS.length ||
                  tasks[0]?.id !== INITIAL_OPS_TASKS[0].id ? (
                    <button
                      type="button"
                      onClick={handleResetTasks}
                      aria-label="Reset sample task queue"
                      className="p-1.5 rounded-full bg-surface border border-outline-variant text-on-surface-variant hover:text-secondary transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
              </div>

              <div className="space-y-2">
                {tasks.map((task) => {
                  const isDone = task.status === 'Done';
                  return (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => toggleTaskStatus(task.id)}
                      title="Click to toggle task status"
                      className="w-full flex items-center justify-between gap-3 text-sm bg-surface p-3 rounded-xl border border-outline-variant/60 hover:border-primary/70 transition-colors text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <span className="flex items-center gap-2.5 text-secondary font-medium min-w-0">
                        {isDone ? (
                          <CheckCircle2
                            className="w-4 h-4 text-primary-ink shrink-0"
                            aria-hidden="true"
                          />
                        ) : (
                          <Clock
                            className="w-4 h-4 text-primary-ink shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <span className="truncate">{task.title}</span>
                      </span>
                      <span className="flex items-center gap-3 shrink-0">
                        <span className="hidden sm:inline font-mono text-[11px] text-on-surface-variant">
                          {task.category}
                        </span>
                        <span
                          className={`font-mono text-[11px] font-semibold whitespace-nowrap ${
                            isDone
                              ? 'text-on-surface-variant'
                              : 'text-primary-ink'
                          }`}
                        >
                          {task.status}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mini Metrics Grid */}
            <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-secondary-surface text-white p-4 rounded-2xl">
                <div className="font-mono text-[11px] tracking-wider uppercase opacity-80">
                  Efficiency Gain
                </div>
                <div className="font-display text-2xl font-bold mt-1 tabular-nums">
                  +{efficiencyGain}%
                </div>
                <div className="font-mono text-[11px] opacity-85 mt-1 tabular-nums">
                  Avg. workflow speedup ({totalMinutesSaved}m reclaimed)
                </div>
              </div>
              <div className="bg-surface-low p-4 rounded-2xl border border-outline-variant/60">
                <div className="font-mono text-[11px] tracking-wider uppercase text-on-surface-variant">
                  System Status
                </div>
                <div className="font-display text-2xl font-bold text-secondary mt-1 tabular-nums">
                  99.9%
                </div>
                <div className="font-mono text-[11px] text-primary-ink mt-1 font-semibold">
                  All ops nominal · Click any task to toggle
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
