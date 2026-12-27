import { useEffect, useState } from 'react';
import { Briefcase, CheckCircle2, Mail, Send, Sparkles, X } from 'lucide-react';
import type { InquiryMode, Language } from '../types/portfolio';
import type { Translations } from '../i18n/translations';
import { siteConfig } from '../data/siteConfig';
import { servicePillars } from '../data/portfolioData';

interface QuoteModalProps {
  open: boolean;
  initialMode: InquiryMode;
  prefillSubject?: string;
  lang: Language;
  t: Translations;
  onClose: () => void;
}

export function QuoteModal({
  open,
  initialMode,
  prefillSubject = '',
  lang,
  t,
  onClose,
}: QuoteModalProps) {
  const [mode, setMode] = useState<InquiryMode>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [serviceOrRole, setServiceOrRole] = useState('');
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    setMode(initialMode);
    setSubmitted(false);
    setError(null);
    if (prefillSubject) {
      setServiceOrRole(prefillSubject);
    } else if (initialMode === 'freelance') {
      setServiceOrRole(servicePillars[0]?.title[lang] ?? 'Portrait & Fashion Retouching');
    } else {
      setServiceOrRole('Full-Time Remote Photo Editor');
    }
  }, [open, initialMode, prefillSubject, lang]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const isFreelance = mode === 'freelance';

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(
      `[Starry Art — ${isFreelance ? 'Project Quote' : 'Remote Role'}] ${serviceOrRole || name}`
    );
    const bodyLines = [
      `Type: ${isFreelance ? 'Freelance Commission' : 'Remote Role Inquiry'}`,
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Studio/Company: ${company}` : '',
      serviceOrRole ? `${isFreelance ? 'Service' : 'Role'}: ${serviceOrRole}` : '',
      budget ? `${isFreelance ? 'Budget/Volume' : 'Compensation'}: ${budget}` : '',
      timeline ? `${isFreelance ? 'Turnaround' : 'Start Date'}: ${timeline}` : '',
      '',
      message,
    ].filter(Boolean);
    return `mailto:${siteConfig.contact.email}?subject=${subject}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(t.quoteModal.errorRequired);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError(t.quoteModal.errorEmail);
      return;
    }

    setSubmitting(true);
    try {
      if (siteConfig.contact.formEndpoint) {
        const res = await fetch(siteConfig.contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            mode,
            name: name.trim(),
            email: email.trim(),
            company: company.trim(),
            serviceOrRole: serviceOrRole.trim(),
            budget: budget.trim(),
            timeline: timeline.trim(),
            message: message.trim(),
            language: lang,
          }),
        });
        if (!res.ok) throw new Error('SUBMIT_FAILED');
      } else {
        await new Promise((resolve) => setTimeout(resolve, 420));
      }
      setSubmitted(true);
    } catch {
      setError(t.quoteModal.errorSubmit);
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setError(null);
    setMessage('');
    setBudget('');
    setTimeline('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.quoteModal.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04080f]/86 p-4 sm:p-6 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[18px] border border-[#d8b25a]/32 bg-[#0d1928] p-6 sm:p-8 shadow-[0_32px_90px_rgba(0,0,0,0.85)] text-start"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.quoteModal.close}
          className="absolute end-5 top-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#ebe5d8]/18 bg-[#122031] text-[#ebe5d8] transition-colors hover:border-[#d8b25a] hover:bg-[#d8b25a] hover:text-[#0b1522]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <h2 className="font-display text-[2rem] sm:text-[2.25rem] font-medium leading-tight text-[#f5f0e5] pe-10">
          {t.quoteModal.title}
        </h2>
        <p className="mt-1.5 text-[0.9rem] text-[#bec7d3]">{t.quoteModal.subtitle}</p>

        {/* Dual-mode tabs */}
        <div
          role="tablist"
          aria-label={t.quoteModal.title}
          className="mt-6 grid grid-cols-2 gap-1 rounded-full border border-[#ebe5d8]/14 bg-[#08111c] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={isFreelance}
            onClick={() => {
              setMode('freelance');
              setSubmitted(false);
              setError(null);
            }}
            className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full py-2.5 text-[0.82rem] font-medium transition-colors ${
              isFreelance
                ? 'bg-[#d8b25a] text-[#0b1522]'
                : 'text-[#c3cbd6] hover:text-[#f5f0e5]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.quoteModal.tabFreelance}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={!isFreelance}
            onClick={() => {
              setMode('remote');
              setSubmitted(false);
              setError(null);
            }}
            className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full py-2.5 text-[0.82rem] font-medium transition-colors ${
              !isFreelance
                ? 'bg-[#d8b25a] text-[#0b1522]'
                : 'text-[#c3cbd6] hover:text-[#f5f0e5]'
            }`}
          >
            <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.quoteModal.tabRemote}</span>
          </button>
        </div>

        {submitted ? (
          <div className="mt-8 rounded-[14px] border border-[#6dc89d]/35 bg-[#102421]/60 p-7 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[#80d6ae]" aria-hidden="true" />
            <h3 className="mt-4 font-display text-[1.7rem] text-[#f5f0e5]">
              {t.quoteModal.successTitle}
            </h3>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-[#cfd9d4]">
              {t.quoteModal.successMessage}
            </p>
            {!siteConfig.contact.formEndpoint && (
              <p className="mt-3 text-[0.8rem] text-[#e7c978]">
                {t.quoteModal.successMailtoHint}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={buildMailtoUrl()}
                className="inline-flex items-center gap-2 rounded-full bg-[#d8b25a] px-5 py-2.5 text-[0.84rem] font-semibold text-[#0b1522] transition-colors hover:bg-[#e7c978]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{t.quoteModal.openMailClient}</span>
              </a>
              <button
                type="button"
                onClick={resetForm}
                className="cursor-pointer rounded-full border border-[#ebe5d8]/24 px-5 py-2.5 text-[0.84rem] text-[#ebe5d8] transition-colors hover:border-[#d8b25a]"
              >
                {t.quoteModal.sendAnother}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="quote-name" className="block text-[0.8rem] font-medium text-[#dce2ea]">
                  {t.quoteModal.nameLabel}
                </label>
                <input
                  id="quote-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.quoteModal.namePlaceholder}
                  className="mt-1.5 w-full rounded-[10px] border border-[#ebe5d8]/18 bg-[#08111d] px-3.5 py-2.5 text-[0.88rem] text-[#f2ece0] placeholder:text-[#6f7e90] focus:border-[#e7c978] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="quote-email" className="block text-[0.8rem] font-medium text-[#dce2ea]">
                  {t.quoteModal.emailLabel}
                </label>
                <input
                  id="quote-email"
                  type="email"
                  dir="ltr"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.quoteModal.emailPlaceholder}
                  className="mt-1.5 w-full rounded-[10px] border border-[#ebe5d8]/18 bg-[#08111d] px-3.5 py-2.5 text-[0.88rem] text-[#f2ece0] placeholder:text-[#6f7e90] focus:border-[#e7c978] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="quote-company" className="block text-[0.8rem] font-medium text-[#dce2ea]">
                  {isFreelance ? t.quoteModal.companyLabelFreelance : t.quoteModal.companyLabelRemote}
                </label>
                <input
                  id="quote-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={t.quoteModal.companyPlaceholder}
                  className="mt-1.5 w-full rounded-[10px] border border-[#ebe5d8]/18 bg-[#08111d] px-3.5 py-2.5 text-[0.88rem] text-[#f2ece0] placeholder:text-[#6f7e90] focus:border-[#e7c978] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="quote-service" className="block text-[0.8rem] font-medium text-[#dce2ea]">
                  {isFreelance ? t.quoteModal.serviceLabel : t.quoteModal.roleLabel}
                </label>
                {isFreelance ? (
                  <select
                    id="quote-service"
                    value={serviceOrRole}
                    onChange={(e) => setServiceOrRole(e.target.value)}
                    className="mt-1.5 w-full rounded-[10px] border border-[#ebe5d8]/18 bg-[#08111d] px-3.5 py-2.5 text-[0.88rem] text-[#f2ece0] focus:border-[#e7c978] focus:outline-none"
                  >
                    {servicePillars.map((p) => (
                      <option key={p.id} value={p.title[lang]}>
                        {p.title[lang]}
                      </option>
                    ))}
                    <option value="Custom Campaign / Retainer">Custom Campaign / Retainer</option>
                  </select>
                ) : (
                  <select
                    id="quote-service"
                    value={serviceOrRole}
                    onChange={(e) => setServiceOrRole(e.target.value)}
                    className="mt-1.5 w-full rounded-[10px] border border-[#ebe5d8]/18 bg-[#08111d] px-3.5 py-2.5 text-[0.88rem] text-[#f2ece0] focus:border-[#e7c978] focus:outline-none"
                  >
                    <option value="Full-Time Remote Photo Editor">Full-Time Remote Photo Editor</option>
                    <option value="Part-Time Retoucher / Colorist">Part-Time Retoucher / Colorist</option>
                    <option value="Ongoing Studio Retainer">Ongoing Studio Retainer</option>
                  </select>
                )}
              </div>

              <div>
                <label htmlFor="quote-budget" className="block text-[0.8rem] font-medium text-[#dce2ea]">
                  {isFreelance ? t.quoteModal.budgetLabel : t.quoteModal.compensationLabel}
                </label>
                <input
                  id="quote-budget"
                  type="text"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="mt-1.5 w-full rounded-[10px] border border-[#ebe5d8]/18 bg-[#08111d] px-3.5 py-2.5 text-[0.88rem] text-[#f2ece0] focus:border-[#e7c978] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="quote-timeline" className="block text-[0.8rem] font-medium text-[#dce2ea]">
                  {isFreelance ? t.quoteModal.timelineLabel : t.quoteModal.startDateLabel}
                </label>
                <input
                  id="quote-timeline"
                  type="text"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="mt-1.5 w-full rounded-[10px] border border-[#ebe5d8]/18 bg-[#08111d] px-3.5 py-2.5 text-[0.88rem] text-[#f2ece0] focus:border-[#e7c978] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="quote-message" className="block text-[0.8rem] font-medium text-[#dce2ea]">
                {isFreelance ? t.quoteModal.messageLabelFreelance : t.quoteModal.messageLabelRemote}
              </label>
              <textarea
                id="quote-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.quoteModal.messagePlaceholder}
                className="mt-1.5 w-full resize-y rounded-[10px] border border-[#ebe5d8]/18 bg-[#08111d] px-3.5 py-2.5 text-[0.88rem] text-[#f2ece0] placeholder:text-[#6f7e90] focus:border-[#e7c978] focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-[0.82rem] text-[#f0a296]">
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <a
                href={buildMailtoUrl()}
                className="inline-flex items-center gap-2 text-[0.8rem] text-[#c3cbd6] transition-colors hover:text-[#e7c978]"
              >
                <Mail className="h-3.5 w-3.5 text-[#d8b25a]" aria-hidden="true" />
                <span>{t.quoteModal.openMailClient}</span>
              </a>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#d8b25a] px-6 py-3 text-[0.86rem] font-semibold text-[#0b1522] transition-colors hover:bg-[#e7c978] disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {submitting
                    ? t.quoteModal.submitting
                    : isFreelance
                      ? t.quoteModal.submitFreelance
                      : t.quoteModal.submitRemote}
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
