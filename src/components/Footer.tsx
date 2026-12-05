import { Globe } from 'lucide-react';
import { CrissAssistLogo } from './CrissAssistLogo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface/75 backdrop-blur-sm border-t border-outline-variant/70">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-6 py-8 max-w-7xl mx-auto gap-6">
        {/* Brand & Tagline */}
        <div className="space-y-1.5 text-center md:text-left">
          <div>
            <CrissAssistLogo showMonogram size="sm" />
          </div>
          <p className="text-sm text-secondary font-medium">
            Thoughtful support. Exceptional execution.
          </p>
          <p className="font-mono text-xs text-primary-ink">
            Support · Automate · Build
          </p>
        </div>

        {/* Quick Nav & Social */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
          <a
            href="#about"
            className="text-on-surface-variant hover:text-primary-ink transition-colors whitespace-nowrap"
          >
            About
          </a>
          <a
            href="#services"
            className="text-on-surface-variant hover:text-primary-ink transition-colors whitespace-nowrap"
          >
            Services
          </a>
          <a
            href="#process"
            className="text-on-surface-variant hover:text-primary-ink transition-colors whitespace-nowrap"
          >
            Process
          </a>
          <a
            href="#tools"
            className="text-on-surface-variant hover:text-primary-ink transition-colors whitespace-nowrap"
          >
            Tools
          </a>
          <a
            href="https://www.facebook.com/people/CrissAssist/61596587503752/"
            rel="noopener noreferrer"
            target="_blank"
            className="text-on-surface-variant hover:text-primary-ink transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <Globe className="w-4 h-4" aria-hidden="true" />
            <span>Facebook</span>
          </a>
        </div>

        {/* Copyright */}
        <div className="font-mono text-[11px] text-on-surface-variant text-center md:text-right">
          © {year} CrissAssist. All rights reserved. Professional Digital
          Operations.
        </div>
      </div>
    </footer>
  );
}
