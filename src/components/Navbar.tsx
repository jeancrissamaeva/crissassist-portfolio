import { useState } from 'react';
import { Menu, Moon, Sun, Monitor, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';
import { CrissAssistLogo } from './CrissAssistLogo';

export type ThemeMode = 'light' | 'dark' | 'system';

interface NavbarProps {
  themeMode: ThemeMode;
  onCycleTheme: () => void;
  activeSection: string;
  onSelectContact?: () => void;
}

export function Navbar({
  themeMode,
  onCycleTheme,
  activeSection,
  onSelectContact,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const themeLabel =
    themeMode === 'dark'
      ? 'Dark Mode'
      : themeMode === 'light'
        ? 'Light Mode'
        : 'System Mode';

  const ThemeIcon =
    themeMode === 'dark' ? Moon : themeMode === 'light' ? Sun : Monitor;

  return (
    <header className="sticky top-4 z-50 px-4">
      <div className="max-w-6xl mx-auto bg-surface/75 backdrop-blur-md border border-white/80 dark:border-outline-variant shadow-[0_6px_30px_rgba(38,57,75,0.08)] rounded-full px-4 sm:px-6 py-2 flex items-center justify-between gap-4 sm:gap-6 transition-colors duration-200">
        {/* Brand Wordmark */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="group whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full pr-1"
        >
          <CrissAssistLogo showMonogram size="md" />
        </a>

        {/* Primary Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-5 lg:gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`text-sm whitespace-nowrap shrink-0 transition-colors rounded px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isActive
                    ? 'text-primary-ink font-semibold'
                    : 'text-on-surface-variant font-medium hover:text-on-surface'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href="#contact"
            onClick={() => {
              setMobileOpen(false);
              onSelectContact?.();
            }}
            className="hidden sm:inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-surface/95 hover:bg-surface border border-outline-variant/80 text-secondary text-xs font-semibold transition-all shadow-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="w-6 h-6 rounded-full bg-white border border-outline-variant/50 flex items-center justify-center p-0.5 overflow-hidden shrink-0">
              <img
                src="./assets/aistudio/brand_logo_aeb8fe20.png"
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </span>
            Let&apos;s Talk
          </a>

          <div className="relative group">
            <button
              type="button"
              onClick={onCycleTheme}
              aria-label={`Toggle theme (current: ${themeLabel})`}
              className="w-9 h-9 rounded-full bg-surface-container hover:bg-primary-container-soft flex items-center justify-center text-secondary transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ThemeIcon className="w-4 h-4" aria-hidden="true" />
            </button>
            <span
              role="tooltip"
              className="absolute right-0 top-11 px-2.5 py-1 bg-inverse-surface text-inverse-on-surface text-[11px] font-mono rounded shadow-md opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap"
            >
              {themeLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden w-9 h-9 flex items-center justify-center text-secondary rounded-full hover:bg-primary-container-soft transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden max-w-5xl mx-auto mt-2 bg-surface/95 backdrop-blur-md border border-primary-container dark:border-outline-variant rounded-2xl shadow-xl p-4 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-container-soft text-primary-ink font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-2 border-t border-outline-variant/50">
            <a
              href="#contact"
              onClick={() => {
                setMobileOpen(false);
                onSelectContact?.();
              }}
              className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:opacity-95 transition-opacity"
            >
              Let&apos;s Talk
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
