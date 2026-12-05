export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface OpsTask {
  id: string;
  title: string;
  category: string;
  status: 'Done' | 'In Progress';
  timeSavedMins: number;
}

export interface Principle {
  id: string;
  title: string;
  description: string;
  icon: 'spa' | 'architecture' | 'verified';
}

export type ServiceInterest =
  | 'Technical Support'
  | 'Workflow Automation'
  | 'Website Development'
  | 'Dedicated Monthly Retainer';

export interface ServicePillar {
  id: string;
  title: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  interestValue: ServiceInterest;
  icon: 'support' | 'automation' | 'code';
}

export interface ProcessStage {
  step: string;
  title: string;
  summary: string;
  deliverables: string[];
  cadence: string;
}

export interface ToolchainCategory {
  id: string;
  group: 'engineering' | 'automation' | 'ops';
  title: string;
  icon: 'code' | 'zap' | 'users' | 'sliders' | 'server' | 'cpu';
  tools: string[];
}

export interface QuizOption {
  value: string;
  label: string;
  detail: string;
}

export interface QuizQuestion {
  id: 'q1' | 'q2' | 'q3';
  stepNumber: number;
  prompt: string;
  options: QuizOption[];
}

export interface QuizRecommendation {
  title: string;
  description: string;
  suggestedService: ServiceInterest;
  highlights: string[];
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'process', label: 'Process', href: '#process' },
  { id: 'tools', label: 'Tools', href: '#tools' },
  { id: 'quiz', label: 'Client Fit', href: '#quiz' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const TRUSTED_BRANDS = [
  { name: 'FlowScale', icon: 'hub' as const },
  { name: 'CodeCraft', icon: 'code' as const },
  { name: 'Zapify', icon: 'zap' as const },
  { name: 'CloudStack', icon: 'server' as const },
];

export const INITIAL_OPS_TASKS: OpsTask[] = [
  {
    id: 'task-1',
    title: 'Automated Zapier Webhook sync',
    category: 'Automation',
    status: 'Done',
    timeSavedMins: 140,
  },
  {
    id: 'task-2',
    title: 'Client Dashboard Redesign',
    category: 'Web Ops',
    status: 'In Progress',
    timeSavedMins: 210,
  },
  {
    id: 'task-3',
    title: 'Google Workspace SSO & DNS audit',
    category: 'Tech Support',
    status: 'Done',
    timeSavedMins: 95,
  },
];

export const BRAND_PRINCIPLES: Principle[] = [
  {
    id: 'calm',
    title: 'Calm',
    description:
      'Bringing clarity to complex technical chaos. We approach every troubleshooting session and process bottleneck with steady reassurance and structured problem-solving.',
    icon: 'spa',
  },
  {
    id: 'precise',
    title: 'Precise',
    description:
      'Meticulous attention to detail in every script, spreadsheet formula, and client communication. No loose ends, no half-measures—just clean, exact execution.',
    icon: 'architecture',
  },
  {
    id: 'reliable',
    title: 'Reliable',
    description:
      'Consistent follow-through you can bank on. Deadlines are respected, communication is proactive, and your digital infrastructure is maintained with unwavering dependability.',
    icon: 'verified',
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'technical-support',
    title: 'Technical Support',
    description:
      'Reliable tier-1/tier-2 troubleshooting, software stack maintenance, SaaS configuration, and prompt user assistance to keep your daily operations running without interruption.',
    bullets: [
      'SaaS tool administration & onboarding',
      'Helpdesk & ticketing triage',
      'Routine security & backup audits',
    ],
    ctaLabel: 'Inquire about Technical Support',
    interestValue: 'Technical Support',
    icon: 'support',
  },
  {
    id: 'workflow-automation',
    title: 'Workflow Automation',
    description:
      'Eliminate repetitive data entry and human error by connecting your favorite apps with custom Zapier, Make, and API integrations that save hours every single week.',
    bullets: [
      'Custom Zapier / Make scenarios',
      'CRM & database synchronization',
      'Automated client onboarding flows',
    ],
    ctaLabel: 'Automate Your Workflows',
    interestValue: 'Workflow Automation',
    icon: 'automation',
  },
  {
    id: 'website-development',
    title: 'Website Development',
    description:
      'Clean, responsive, lightning-fast landing pages, portfolio sites, and functional web interfaces built with modern HTML/CSS, Tailwind, and lightweight CMS solutions.',
    bullets: [
      'Responsive landing page creation',
      'Speed & accessibility optimization',
      'Content updates & site maintenance',
    ],
    ctaLabel: 'Build Your Web Presence',
    interestValue: 'Website Development',
    icon: 'code',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Discover',
    summary:
      'We audit your current tools, workflows, and pain points during an initial discovery call to pinpoint high-impact opportunities.',
    deliverables: [
      'Stack & permissions inventory',
      'Bottleneck & manual-hours map',
      'Quick-win priority brief',
    ],
    cadence: 'Days 1–2',
  },
  {
    step: '02',
    title: 'Plan',
    summary:
      'We deliver a clear scope of work, milestone timeline, and recommended toolchain architectures before touching a single line of code.',
    deliverables: [
      'Written scope & milestone schedule',
      'Integration data-flow blueprint',
      'Transparent retainer or sprint quote',
    ],
    cadence: 'Days 3–4',
  },
  {
    step: '03',
    title: 'Execute',
    summary:
      'Rigorous, precise implementation of automations, support systems, or web solutions with regular async progress updates.',
    deliverables: [
      'Staging builds & error-handled flows',
      'Loom async walkthrough updates',
      'Cross-browser & edge-case QA',
    ],
    cadence: 'Weeks 1–2',
  },
  {
    step: '04',
    title: 'Review',
    summary:
      'Final testing, client walkthrough, documentation handover, and ongoing retainer support options to keep everything humming.',
    deliverables: [
      'Recorded SOPs & Notion runbooks',
      'Live team Q&A handover',
      'Optional monthly maintenance plan',
    ],
    cadence: 'Handover & Ongoing',
  },
];

export const TOOLCHAIN_CATEGORIES: ToolchainCategory[] = [
  {
    id: 'development',
    group: 'engineering',
    title: 'Development',
    icon: 'code',
    tools: ['HTML5 / CSS3', 'JavaScript', 'Tailwind CSS', 'Git & GitHub'],
  },
  {
    id: 'automation',
    group: 'automation',
    title: 'Automation & Data',
    icon: 'zap',
    tools: [
      'Zapier',
      'Make.com',
      'Airtable',
      'Google Sheets / Apps Script',
    ],
  },
  {
    id: 'collaboration',
    group: 'ops',
    title: 'Collaboration',
    icon: 'users',
    tools: ['Slack', 'Notion', 'Asana / Trello', 'Loom'],
  },
  {
    id: 'tech-ops',
    group: 'ops',
    title: 'Technical Operations',
    icon: 'sliders',
    tools: ['Zendesk / Intercom', 'Stripe Billing', 'DNS & Domain Mgmt'],
  },
  {
    id: 'environments',
    group: 'engineering',
    title: 'Environments',
    icon: 'server',
    tools: ['WordPress / Webflow', 'Vercel / Netlify', 'Google Workspace Admin'],
  },
  {
    id: 'ai-assisted',
    group: 'automation',
    title: 'AI-Assisted',
    icon: 'cpu',
    tools: [
      'Claude & ChatGPT Prompting',
      'AI Content Structuring',
      'Workflow Prompt Engineering',
    ],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    stepNumber: 1,
    prompt: 'What is your primary operational bottleneck right now?',
    options: [
      {
        value: 'support',
        label:
          'Handling daily technical support tickets, customer inquiries, and SaaS maintenance.',
        detail: 'Helpdesk triage, user access, and recurring stack upkeep',
      },
      {
        value: 'automation',
        label:
          'Manual data entry and disconnected apps causing repetitive administrative drag.',
        detail: 'Zapier / Make pipelines, CRM sync, and automated reporting',
      },
      {
        value: 'web',
        label:
          'Needing a professional landing page or website built/updated quickly and cleanly.',
        detail: 'Responsive Tailwind UI, speed tuning, and CMS maintenance',
      },
    ],
  },
  {
    id: 'q2',
    stepNumber: 2,
    prompt: 'What is your preferred working cadence?',
    options: [
      {
        value: 'retainer',
        label:
          'Ongoing monthly retainer for continuous peace of mind and weekly support hours.',
        detail: 'Predictable weekly capacity with async updates and priority queue',
      },
      {
        value: 'project',
        label:
          'Fixed-scope project delivery (e.g. build an automation or setup a website).',
        detail: 'Defined deliverables, milestone timeline, and clean SOP handover',
      },
      {
        value: 'audit',
        label: 'One-time operational audit and cleanup consultation.',
        detail: 'Diagnostic review of tools, permissions, and quick-win fixes',
      },
    ],
  },
  {
    id: 'q3',
    stepNumber: 3,
    prompt: 'How soon are you looking to stabilize or launch?',
    options: [
      {
        value: 'immediate',
        label: 'Immediately — we have active bottlenecks we want resolved this week.',
        detail: 'Fast-track onboarding and priority discovery call',
      },
      {
        value: 'soon',
        label: 'Within 2–4 weeks — planning upcoming operations or a product launch.',
        detail: 'Structured scoping and toolchain blueprint ahead of launch',
      },
      {
        value: 'planning',
        label: 'Exploring options for Q2/Q3 — gathering clarity on scope and fit.',
        detail: 'Lightweight capability overview and tailored estimate',
      },
    ],
  },
];

export function getQuizRecommendation(answers: {
  q1: string;
  q2: string;
  q3: string;
}): QuizRecommendation {
  const { q1, q2, q3 } = answers;

  const urgencyNote =
    q3 === 'immediate'
      ? 'With immediate priority onboarding, we can kick off your discovery audit within 48 hours.'
      : q3 === 'soon'
        ? 'Starting with a structured 2-week roadmap keeps your launch milestones calm and predictable.'
        : 'We can start with a lightweight scope outline tailored for your Q2/Q3 operational calendar.';

  if (q2 === 'retainer') {
    if (q1 === 'support') {
      return {
        title: 'CrissAssist Technical Support Retainer',
        description: `Your operations will thrive with dedicated Tier-1/Tier-2 helpdesk management, SaaS upkeep, and reliable troubleshooting hours. ${urgencyNote}`,
        suggestedService: 'Dedicated Monthly Retainer',
        highlights: [
          'Dedicated weekly support & triage hours',
          'SaaS onboarding, Workspace & DNS administration',
          'Weekly async Loom & Notion status briefs',
        ],
      };
    }
    if (q1 === 'automation') {
      return {
        title: 'Dedicated Automation & Ops Retainer',
        description: `Ongoing monthly automation maintenance paired with continuous Zapier/Make refinements will reclaim 10+ hours every week. ${urgencyNote}`,
        suggestedService: 'Dedicated Monthly Retainer',
        highlights: [
          'Continuous Zapier / Make scenario monitoring',
          'Airtable & CRM data hygiene automation',
          'Iterative workflow expansions as your team grows',
        ],
      };
    }
    return {
      title: 'Web & Digital Operations Retainer',
      description: `A recurring retainer keeps your website updates, landing page experiments, and supporting operations running smoothly without bottlenecks. ${urgencyNote}`,
      suggestedService: 'Dedicated Monthly Retainer',
      highlights: [
        'Ongoing landing page & CMS updates',
        'Performance & accessibility monitoring',
        'Integrated form-to-CRM workflow upkeep',
      ],
    };
  }

  if (q2 === 'audit') {
    return {
      title: 'Operational Stack Audit & Cleanup Sprint',
      description: `A focused diagnostic engagement will map every disconnected tool, tighten permissions, and hand over a prioritized remediation blueprint. ${urgencyNote}`,
      suggestedService:
        q1 === 'automation'
          ? 'Workflow Automation'
          : q1 === 'web'
            ? 'Website Development'
            : 'Technical Support',
      highlights: [
        'Full SaaS, billing & permission inventory',
        'Actionable bottleneck & automation roadmap',
        'Immediate cleanup of critical configuration gaps',
      ],
    };
  }

  if (q1 === 'support') {
    return {
      title: 'Technical Support & Helpdesk Setup Sprint',
      description: `A fixed-scope support engineering sprint will organize your ticketing queues, SaaS admin SOPs, and backup workflows cleanly. ${urgencyNote}`,
      suggestedService: 'Technical Support',
      highlights: [
        'Zendesk / Intercom triage & macro setup',
        'Google Workspace & DNS hardening',
        'Documented Notion runbooks for your team',
      ],
    };
  }

  if (q1 === 'automation') {
    return {
      title: 'Workflow Automation & Integration Sprint',
      description: `You need custom Zapier/Make workflows and database syncing to eliminate repetitive data entry and save 10+ hours a week. ${urgencyNote}`,
      suggestedService: 'Workflow Automation',
      highlights: [
        'End-to-end Zapier / Make scenario build',
        'Error alerts & fallback handling included',
        'Airtable / CRM bidirectional synchronization',
      ],
    };
  }

  return {
    title: 'Website Development & Design Package',
    description: `A clean, lightning-fast responsive web presence built with Tailwind and modern standards will elevate your digital brand instantly. ${urgencyNote}`,
    suggestedService: 'Website Development',
    highlights: [
      'Responsive Tailwind CSS & React/CMS build',
      'Core Web Vitals & WCAG AA optimization',
      'Clean analytics & lead-capture integration',
    ],
  };
}
