import { FormEvent, useEffect, useState } from 'react';
import { Check, Clock, Copy, Globe, Mail, Send } from 'lucide-react';
import { ServiceInterest } from '../data/portfolioData';

interface ContactSectionProps {
  selectedService: ServiceInterest;
  onChangeService: (service: ServiceInterest) => void;
  prefilledMessage?: string;
}

const SERVICE_OPTIONS: ServiceInterest[] = [
  'Technical Support',
  'Workflow Automation',
  'Website Development',
  'Dedicated Monthly Retainer',
];

export function ContactSection({
  selectedService,
  onChangeService,
  prefilledMessage = '',
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(prefilledMessage);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (prefilledMessage) {
      setMessage(prefilledMessage);
    }
  }, [prefilledMessage]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('contact@crissassist.example');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Contact Details */}
        <div className="md:col-span-5 space-y-6">
          <span className="inline-block font-mono text-xs font-medium text-primary-ink uppercase tracking-widest">
            Get in Touch
          </span>
          <h2 className="font-display text-2xl sm:text-[32px] leading-tight font-semibold text-secondary tracking-tight text-balance">
            Let&apos;s discuss your operational needs.
          </h2>
          <p className="text-base text-on-surface-variant leading-relaxed">
            Whether you need a reliable technical assistant for ongoing support
            or a specific workflow automation built out, let&apos;s start a
            conversation.
          </p>

          <div className="space-y-4 pt-4">
            <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-surface/90 backdrop-blur-sm border border-outline-variant/80">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-primary-container-soft flex items-center justify-center text-primary-ink shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[11px] text-on-surface-variant uppercase tracking-wider">
                    Direct Email
                  </div>
                  <div className="font-medium text-sm text-secondary truncate">
                    contact@crissassist.example
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy contact email address"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-outline-variant text-xs font-medium text-secondary hover:bg-primary-container-soft transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-primary-ink" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-surface/90 backdrop-blur-sm border border-outline-variant/80">
              <div className="w-10 h-10 rounded-lg bg-primary-container-soft flex items-center justify-center text-primary-ink shrink-0">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <div className="font-mono text-[11px] text-on-surface-variant uppercase tracking-wider">
                  Response Time
                </div>
                <div className="font-medium text-sm text-secondary">
                  Within 24 business hours
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-surface/90 backdrop-blur-sm border border-outline-variant/80">
              <div className="w-10 h-10 rounded-lg bg-primary-container-soft flex items-center justify-center text-primary-ink shrink-0">
                <Globe className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <div className="font-mono text-[11px] text-on-surface-variant uppercase tracking-wider">
                  Operating Model
                </div>
                <div className="font-medium text-sm text-secondary">
                  Fully Remote &amp; Async Friendly
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form Card */}
        <div className="md:col-span-7">
          <div className="bg-surface/95 backdrop-blur-sm border border-outline-variant/80 rounded-3xl p-6 sm:p-8 shadow-[0_12px_36px_rgba(38,57,75,0.06)] relative">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-medium text-secondary uppercase tracking-wider"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full px-4 py-3 rounded-lg bg-background border border-outline-variant text-secondary placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs font-medium text-secondary uppercase tracking-wider"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@company.com"
                    className="w-full px-4 py-3 rounded-lg bg-background border border-outline-variant text-secondary placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="service-interest"
                  className="block font-mono text-xs font-medium text-secondary uppercase tracking-wider"
                >
                  Service Area of Interest
                </label>
                <select
                  id="service-interest"
                  value={selectedService}
                  onChange={(e) =>
                    onChangeService(e.target.value as ServiceInterest)
                  }
                  className="w-full px-4 py-3 rounded-lg bg-background border border-outline-variant text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-sm"
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-medium text-secondary uppercase tracking-wider"
                >
                  Project Details / Message *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me a bit about your current operations and what you're looking to achieve..."
                  className="w-full px-4 py-3 rounded-lg bg-background border border-outline-variant text-secondary placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-primary to-[#5a84a8] text-on-primary font-semibold text-sm sm:text-base hover:opacity-95 active:scale-[0.99] transition-all shadow-[0_8px_22px_rgba(66,107,140,0.28)] flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>Send Message</span>
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>

            {/* Confirmation Overlay */}
            {submitted && (
              <div
                role="status"
                aria-live="polite"
                className="absolute inset-0 bg-surface/95 backdrop-blur-md rounded-3xl p-8 flex flex-col items-center justify-center text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-primary-container text-secondary flex items-center justify-center">
                  <Check className="w-8 h-8" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-bold text-secondary">
                  Thank you for reaching out, {name || 'there'}!
                </h3>
                <p className="text-sm sm:text-base text-on-surface-variant max-w-md leading-relaxed">
                  Your inquiry for{' '}
                  <span className="font-semibold text-secondary">
                    {selectedService}
                  </span>{' '}
                  has been previewed. Since this is a portfolio showcase, no
                  message was transmitted externally.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-primary to-[#5a84a8] text-on-primary font-semibold text-sm hover:opacity-95 transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Send Another Message
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
