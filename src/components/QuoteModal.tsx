import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import {
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileCheck,
  FileText,
  Info,
  Mail,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import type { InquiryMode, Language, ServiceId } from '../types/portfolio';
import type { Translations } from '../i18n/translations';
import { siteConfig } from '../data/siteConfig';
import { servicePillars } from '../data/portfolioData';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { copyTextWithFallback } from '../utils/dom';

type ServiceChoice = ServiceId | 'custom';
type RoleType = 'fullTime' | 'partTime' | 'retainer';
type FormStatus = 'editing' | 'ready' | 'submitted';
type FieldErrors = { name?: string; email?: string; message?: string };
type CopyTarget = 'brief' | 'email';

interface QuoteDraft {
  mode: InquiryMode;
  name: string;
  email: string;
  company: string;
  selectedService: ServiceChoice;
  selectedRole: RoleType;
  referencePlate: string;
  budget: string;
  timeline: string;
  message: string;
}

const DRAFT_STORAGE_KEY = 'starryart:quote-draft:v1';
const VALID_SERVICES: ServiceChoice[] = [
  ...servicePillars.map((p) => p.id),
  'custom',
];
const VALID_ROLES: RoleType[] = ['fullTime', 'partTime', 'retainer'];
const DEFAULT_SERVICE: ServiceChoice = servicePillars[0]?.id ?? 'portrait';

function readDraft(): Partial<QuoteDraft> | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return null;

    const draft: Partial<QuoteDraft> = {};
    if (parsed.mode === 'freelance' || parsed.mode === 'remote') draft.mode = parsed.mode;
    if (typeof parsed.name === 'string') draft.name = parsed.name;
    if (typeof parsed.email === 'string') draft.email = parsed.email;
    if (typeof parsed.company === 'string') draft.company = parsed.company;
    if (
      typeof parsed.selectedService === 'string' &&
      VALID_SERVICES.includes(parsed.selectedService as ServiceChoice)
    ) {
      draft.selectedService = parsed.selectedService as ServiceChoice;
    }
    if (
      typeof parsed.selectedRole === 'string' &&
      VALID_ROLES.includes(parsed.selectedRole as RoleType)
    ) {
      draft.selectedRole = parsed.selectedRole as RoleType;
    }
    if (typeof parsed.referencePlate === 'string') {
      draft.referencePlate = parsed.referencePlate;
    }
    if (typeof parsed.budget === 'string') draft.budget = parsed.budget;
    if (typeof parsed.timeline === 'string') draft.timeline = parsed.timeline;
    if (typeof parsed.message === 'string') draft.message = parsed.message;
    return draft;
  } catch {
    return null;
  }
}

function writeDraft(draft: QuoteDraft): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // Ignore storage quota or privacy-mode restrictions.
  }
}

function clearDraft(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch {
    // Ignore storage restrictions.
  }
}

function getInitialDraftState(
  initialMode: InquiryMode,
  prefillCategory?: ServiceId,
  prefillSubject = ''
): QuoteDraft {
  const saved = readDraft();
  const trimmedPrefill = prefillSubject.trim();
  return {
    mode: initialMode,
    name: saved?.name ?? '',
    email: saved?.email ?? '',
    company: saved?.company ?? '',
    selectedService: prefillCategory ?? saved?.selectedService ?? DEFAULT_SERVICE,
    selectedRole: saved?.selectedRole ?? 'fullTime',
    referencePlate: trimmedPrefill || saved?.referencePlate || '',
    budget: saved?.budget ?? '',
    timeline: saved?.timeline ?? '',
    message: saved?.message ?? '',
  };
}

interface QuoteModalProps {
  open: boolean;
  initialMode: InquiryMode;
  prefillCategory?: ServiceId;
  prefillSubject?: string;
  lang: Language;
  t: Translations;
  onClose: () => void;
}

export function QuoteModal({
  open,
  initialMode,
  prefillCategory,
  prefillSubject = '',
  lang,
  t,
  onClose,
}: QuoteModalProps) {
  const initialDraft = getInitialDraftState(initialMode, prefillCategory, prefillSubject);

  const [mode, setMode] = useState<InquiryMode>(initialDraft.mode);
  const [name, setName] = useState(initialDraft.name);
  const [email, setEmail] = useState(initialDraft.email);
  const [company, setCompany] = useState(initialDraft.company);
  const [selectedService, setSelectedService] = useState<ServiceChoice>(
    initialDraft.selectedService
  );
  const [selectedRole, setSelectedRole] = useState<RoleType>(initialDraft.selectedRole);
  const [referencePlate, setReferencePlate] = useState(initialDraft.referencePlate);
  const [budget, setBudget] = useState(initialDraft.budget);
  const [timeline, setTimeline] = useState(initialDraft.timeline);
  const [message, setMessage] = useState(initialDraft.message);

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<FormStatus>('editing');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [showDiscardConfirm, setShowDiscardConfirm] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState<{
    target: CopyTarget;
    ok: boolean;
  } | null>(null);

  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const keepEditingBtnRef = useRef<HTMLButtonElement>(null);
  const tabFreelanceRef = useRef<HTMLButtonElement>(null);
  const tabRemoteRef = useRef<HTMLButtonElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const prevOpenRef = useRef(false);

  const isRtl = lang === 'ar';
  const isFreelance = mode === 'freelance';
  const hasEndpoint = Boolean(siteConfig.contact.formEndpoint.trim());
  const isDirty = Boolean(
    name.trim() ||
      email.trim() ||
      company.trim() ||
      budget.trim() ||
      timeline.trim() ||
      message.trim()
  );

  useFocusTrap(open, panelRef, closeBtnRef);

  // Sync draft + incoming trigger context when the modal opens (supports kept-mounted callers too).
  useEffect(() => {
    const justOpened = open && !prevOpenRef.current;
    prevOpenRef.current = open;
    if (!justOpened) return;

    const hydrated = getInitialDraftState(initialMode, prefillCategory, prefillSubject);
    setMode(hydrated.mode);
    setName(hydrated.name);
    setEmail(hydrated.email);
    setCompany(hydrated.company);
    setSelectedService(hydrated.selectedService);
    setSelectedRole(hydrated.selectedRole);
    setReferencePlate(hydrated.referencePlate);
    setBudget(hydrated.budget);
    setTimeline(hydrated.timeline);
    setMessage(hydrated.message);
    setStatus('editing');
    setFieldErrors({});
    setSubmitError(null);
    setShowDiscardConfirm(false);
    setCopyFeedback(null);
  }, [open, initialMode, prefillCategory, prefillSubject]);

  // Persist draft in sessionStorage while editing or reviewing a locally prepared brief.
  useEffect(() => {
    if (!open || status === 'submitted') return;
    if (isDirty) {
      writeDraft({
        mode,
        name,
        email,
        company,
        selectedService,
        selectedRole,
        referencePlate,
        budget,
        timeline,
        message,
      });
    } else {
      clearDraft();
    }
  }, [
    open,
    status,
    isDirty,
    mode,
    name,
    email,
    company,
    selectedService,
    selectedRole,
    referencePlate,
    budget,
    timeline,
    message,
  ]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (showDiscardConfirm) {
      keepEditingBtnRef.current?.focus();
    }
  }, [showDiscardConfirm]);

  const requestClose = useCallback(() => {
    if (isDirty && status === 'editing') {
      setShowDiscardConfirm(true);
      return;
    }
    setShowDiscardConfirm(false);
    onClose();
  }, [isDirty, status, onClose]);

  const handleDiscardAndClose = useCallback(() => {
    clearDraft();
    setName('');
    setEmail('');
    setCompany('');
    setSelectedService(DEFAULT_SERVICE);
    setSelectedRole('fullTime');
    setReferencePlate('');
    setBudget('');
    setTimeline('');
    setMessage('');
    setFieldErrors({});
    setSubmitError(null);
    setStatus('editing');
    setShowDiscardConfirm(false);
    setCopyFeedback(null);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showDiscardConfirm) {
          setShowDiscardConfirm(false);
        } else {
          requestClose();
        }
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, showDiscardConfirm, requestClose]);

  if (!open) return null;

  const getServiceDisplayLabel = (): string => {
    if (selectedService === 'custom') return t.quoteModal.serviceOptions.custom;
    const pillar = servicePillars.find((p) => p.id === selectedService);
    return pillar ? pillar.title[lang] : selectedService;
  };

  const getRoleDisplayLabel = (): string => t.quoteModal.roleOptions[selectedRole];

  const buildPlainBrief = (): string => {
    const bl = t.quoteModal.briefLabels;
    const selectionLabel = isFreelance ? getServiceDisplayLabel() : getRoleDisplayLabel();
    const headerLines = [
      `${bl.typeLabel}: ${isFreelance ? bl.typeFreelance : bl.typeRemote}`,
      referencePlate.trim() ? `${bl.referenceLabel}: ${referencePlate.trim()}` : '',
      name.trim() ? `${bl.nameLabel}: ${name.trim()}` : '',
      email.trim() ? `${bl.emailLabel}: ${email.trim()}` : '',
      company.trim() ? `${bl.companyLabel}: ${company.trim()}` : '',
      `${isFreelance ? bl.serviceLabel : bl.roleLabel}: ${selectionLabel}`,
      budget.trim()
        ? `${isFreelance ? bl.budgetLabel : bl.compensationLabel}: ${budget.trim()}`
        : '',
      timeline.trim()
        ? `${isFreelance ? bl.timelineLabel : bl.startDateLabel}: ${timeline.trim()}`
        : '',
    ].filter(Boolean);

    const body = message.trim();
    return body ? `${headerLines.join('\n')}\n\n${body}` : headerLines.join('\n');
  };

  const buildMailtoUrl = (): string => {
    const bl = t.quoteModal.briefLabels;
    const selectionLabel = isFreelance ? getServiceDisplayLabel() : getRoleDisplayLabel();
    const subjectBase = isFreelance ? bl.subjectFreelance : bl.subjectRemote;
    const subjectTag = referencePlate.trim() || selectionLabel || name.trim();
    const subject = encodeURIComponent(
      subjectTag ? `[${subjectBase}] ${subjectTag}` : subjectBase
    );
    return `mailto:${siteConfig.contact.email}?subject=${subject}&body=${encodeURIComponent(
      buildPlainBrief()
    )}`;
  };

  const renderTitle = () => {
    if (lang !== 'ar' || !t.quoteModal.title.includes(siteConfig.brandName)) {
      return t.quoteModal.title;
    }
    const parts = t.quoteModal.title.split(siteConfig.brandName);
    return parts.map((part, idx) => (
      <Fragment key={idx}>
        {part}
        {idx < parts.length - 1 && (
          <span dir="ltr" className="font-latin-display bidi-isolate">
            {siteConfig.brandName}
          </span>
        )}
      </Fragment>
    ));
  };

  const handleCopy = async (target: CopyTarget, value: string) => {
    const ok = await copyTextWithFallback(value);
    setCopyFeedback({ target, ok });
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setCopyFeedback(null);
      copyTimerRef.current = null;
    }, 3200);
  };

  const switchMode = (nextMode: InquiryMode) => {
    setMode(nextMode);
    setStatus('editing');
    setSubmitError(null);
    setCopyFeedback(null);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const moveNext = isRtl ? e.key === 'ArrowLeft' : e.key === 'ArrowRight';
    const movePrev = isRtl ? e.key === 'ArrowRight' : e.key === 'ArrowLeft';

    if (e.key === 'Home') {
      e.preventDefault();
      switchMode('freelance');
      tabFreelanceRef.current?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      switchMode('remote');
      tabRemoteRef.current?.focus();
    } else if (moveNext || movePrev) {
      e.preventDefault();
      const targetMode: InquiryMode = mode === 'freelance' ? 'remote' : 'freelance';
      switchMode(targetMode);
      (targetMode === 'freelance' ? tabFreelanceRef : tabRemoteRef).current?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setCopyFeedback(null);

    const nextErrors: FieldErrors = {};
    if (!name.trim()) nextErrors.name = t.quoteModal.errorName;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      nextErrors.email = t.quoteModal.errorEmail;
    }

    if (!message.trim()) nextErrors.message = t.quoteModal.errorMessage;

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    setFieldErrors({});
    if (!hasEndpoint) {
      setStatus('ready');
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = siteConfig.contact.formEndpoint.trim();
      const selectionLabel = isFreelance ? getServiceDisplayLabel() : getRoleDisplayLabel();
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          mode,
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          serviceId: isFreelance ? selectedService : undefined,
          roleType: !isFreelance ? selectedRole : undefined,
          serviceOrRole: selectionLabel,
          referencePlate: referencePlate.trim() || undefined,
          budget: budget.trim(),
          timeline: timeline.trim(),
          message: message.trim(),
          language: lang,
        }),
      });
      if (!res.ok) throw new Error('SUBMIT_FAILED');
      clearDraft();
      setStatus('submitted');
    } catch {
      setSubmitError(t.quoteModal.errorSubmit);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditOrStartAnother = () => {
    if (status === 'submitted') {
      setName('');
      setEmail('');
      setCompany('');
      setBudget('');
      setTimeline('');
      setMessage('');
      setReferencePlate('');
    }
    setStatus('editing');
    setFieldErrors({});
    setSubmitError(null);
    setCopyFeedback(null);
  };

  const getCopyStatusMessage = (): string => {
    if (!copyFeedback) return '';
    if (!copyFeedback.ok) return t.quoteModal.copyFallback;
    return copyFeedback.target === 'brief'
      ? t.quoteModal.briefCopied
      : t.quoteModal.emailCopied;
  };

  const copyMessage = getCopyStatusMessage();

  const fieldBaseClass =
    'mt-1.5 min-h-[44px] w-full rounded-[4px] border bg-[#08111d] px-3.5 py-2.5 text-[0.9rem] text-[#f2ece0] placeholder:text-[#7d8da0] transition-colors focus:border-[#e7c978] focus-visible:outline-2 focus-visible:outline-[#e7c978] focus-visible:outline-offset-2';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={requestClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04080f]/86 p-3 sm:p-6 backdrop-blur-md"
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[4px] border border-[#d8b25a]/34 bg-[#0c1725] p-5 sm:p-8 text-start shadow-[0_32px_90px_rgba(0,0,0,0.85),inset_0_0_0_1px_rgba(242,220,155,0.08)]"
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={requestClose}
          aria-label={t.quoteModal.close}
          className="absolute end-4 top-4 sm:end-6 sm:top-6 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[4px] border border-[#d8b25a]/26 bg-[#122031] text-[#ebe5d8] transition-colors hover:border-[#d8b25a] hover:bg-[#d8b25a] hover:text-[#0b1522]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <h2
          id="quote-modal-title"
          className="font-display text-[1.9rem] sm:text-[2.2rem] font-medium leading-tight text-[#f5f0e5] pe-16 text-balance"
        >
          {renderTitle()}
        </h2>
        <p className="mt-1.5 text-[0.9rem] leading-relaxed text-[#bec7d3] text-pretty">
          {t.quoteModal.subtitle}
        </p>

        {/* Inline unsaved-draft confirmation bar */}
        {showDiscardConfirm && (
          <div
            role="alert"
            className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[4px] border border-[#e7c978]/50 bg-[#1e1b13] px-4 py-3"
          >
            <p className="text-[0.86rem] text-[#f5ebd1]">{t.quoteModal.discardConfirm}</p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                ref={keepEditingBtnRef}
                type="button"
                onClick={() => setShowDiscardConfirm(false)}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[4px] border border-[#ebe5d8]/26 bg-[#122031] px-4 text-[0.82rem] font-medium text-[#f5f0e5] transition-colors hover:border-[#d8b25a]"
              >
                {t.quoteModal.discardKeep}
              </button>
              <button
                type="button"
                onClick={handleDiscardAndClose}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[4px] bg-[#b85a4e] px-4 text-[0.82rem] font-semibold text-[#fdf7f5] transition-colors hover:bg-[#cd6b5e]"
              >
                {t.quoteModal.discardDrop}
              </button>
            </div>
          </div>
        )}

        {/* Dual-mode ARIA tablist */}
        <div
          role="tablist"
          aria-label={t.quoteModal.title}
          className="mt-6 grid grid-cols-2 gap-1 rounded-[4px] border border-[#d8b25a]/22 bg-[#08111c] p-1"
        >
          <button
            ref={tabFreelanceRef}
            id="tab-freelance"
            type="button"
            role="tab"
            aria-selected={isFreelance}
            aria-controls="panel-inquiry"
            tabIndex={isFreelance ? 0 : -1}
            onClick={() => switchMode('freelance')}
            onKeyDown={handleTabKeyDown}
            className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-[3px] px-3 py-2 text-[0.84rem] font-medium transition-colors ${
              isFreelance
                ? 'bg-[#d8b25a] text-[#0b1522]'
                : 'text-[#c3cbd6] hover:text-[#f5f0e5]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.quoteModal.tabFreelance}</span>
          </button>

          <button
            ref={tabRemoteRef}
            id="tab-remote"
            type="button"
            role="tab"
            aria-selected={!isFreelance}
            aria-controls="panel-inquiry"
            tabIndex={!isFreelance ? 0 : -1}
            onClick={() => switchMode('remote')}
            onKeyDown={handleTabKeyDown}
            className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-[3px] px-3 py-2 text-[0.84rem] font-medium transition-colors ${
              !isFreelance
                ? 'bg-[#d8b25a] text-[#0b1522]'
                : 'text-[#c3cbd6] hover:text-[#f5f0e5]'
            }`}
          >
            <Briefcase className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.quoteModal.tabRemote}</span>
          </button>
        </div>

        <div
          id="panel-inquiry"
          role="tabpanel"
          aria-labelledby={isFreelance ? 'tab-freelance' : 'tab-remote'}
          className="mt-6"
        >
          {status === 'submitted' ? (
            <div className="rounded-[4px] border border-[#6dc89d]/40 bg-[#0f2421]/70 p-6 sm:p-8 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#80d6ae]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-[1.7rem] text-[#f5f0e5] text-balance">
                {t.quoteModal.successTitle}
              </h3>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-[#cfd9d4] text-pretty">
                {t.quoteModal.successMessage}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleEditOrStartAnother}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[4px] border border-[#ebe5d8]/24 px-5 py-2.5 text-[0.86rem] font-medium text-[#ebe5d8] transition-colors hover:border-[#d8b25a] hover:text-[#e7c978]"
                >
                  {t.quoteModal.sendAnother}
                </button>
              </div>
            </div>
          ) : status === 'ready' ? (
            <div className="rounded-[4px] border border-[#d8b25a]/38 bg-[#101e30] p-6 sm:p-7 text-center">
              <FileCheck className="mx-auto h-10 w-10 text-[#e7c978]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-[1.7rem] text-[#f5f0e5] text-balance">
                {t.quoteModal.readyTitle}
              </h3>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-[#cbd3de] text-pretty">
                {t.quoteModal.readyMessage}
              </p>

              <p className="mt-4 text-[0.88rem] font-medium text-[#e7c978]">
                <span dir="ltr" className="bidi-isolate select-all">
                  {siteConfig.contact.email}
                </span>
              </p>

              <div className="mt-5 text-start">
                <label
                  htmlFor="quote-brief-preview"
                  className="block text-[0.78rem] font-medium text-[#cbd3de]"
                >
                  {t.quoteModal.briefPreviewLabel}
                </label>
                <textarea
                  id="quote-brief-preview"
                  readOnly
                  rows={5}
                  value={buildPlainBrief()}
                  aria-label={t.quoteModal.briefPreviewLabel}
                  className="mt-1.5 w-full resize-none rounded-[4px] border border-[#d8b25a]/26 bg-[#08111d] px-3.5 py-2.5 text-[0.82rem] leading-relaxed text-[#e5e9ef] focus:border-[#e7c978] focus-visible:outline-2 focus-visible:outline-[#e7c978] focus-visible:outline-offset-2"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                <a
                  href={buildMailtoUrl()}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] bg-[#d8b25a] px-5 py-2.5 text-[0.86rem] font-semibold text-[#0b1522] transition-colors hover:bg-[#e7c978]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{t.quoteModal.openMailClient}</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy('brief', buildPlainBrief())}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-[#d8b25a]/34 bg-[#0b1522] px-4 py-2.5 text-[0.84rem] font-medium text-[#f2ece0] transition-colors hover:border-[#e7c978]"
                >
                  {copyFeedback?.target === 'brief' && copyFeedback.ok ? (
                    <Check className="h-4 w-4 text-[#e7c978]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4 text-[#d8b25a]" aria-hidden="true" />
                  )}
                  <span>
                    {copyFeedback?.target === 'brief' && copyFeedback.ok
                      ? t.quoteModal.briefCopied
                      : t.quoteModal.copyBrief}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy('email', siteConfig.contact.email)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-[#ebe5d8]/22 px-4 py-2.5 text-[0.84rem] font-medium text-[#ebe5d8] transition-colors hover:border-[#d8b25a]"
                >
                  {copyFeedback?.target === 'email' && copyFeedback.ok ? (
                    <Check className="h-4 w-4 text-[#e7c978]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4 text-[#c3cbd6]" aria-hidden="true" />
                  )}
                  <span>
                    {copyFeedback?.target === 'email' && copyFeedback.ok
                      ? t.quoteModal.emailCopied
                      : t.quoteModal.copyEmail}
                  </span>
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleEditOrStartAnother}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[4px] px-4 text-[0.84rem] font-medium text-[#c3cbd6] underline decoration-[#d8b25a]/40 underline-offset-4 transition-colors hover:text-[#f5f0e5]"
                >
                  {t.quoteModal.sendAnother}
                </button>
                <button
                  type="button"
                  onClick={handleDiscardAndClose}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[4px] border border-[#ebe5d8]/22 px-4 text-[0.84rem] font-medium text-[#ebe5d8] transition-colors hover:border-[#d8b25a] hover:text-[#e7c978]"
                >
                  {t.quoteModal.clearAndClose}
                </button>
              </div>

              <p
                role="status"
                aria-live="polite"
                className={`mt-2 min-h-[1.25rem] text-[0.8rem] ${
                  copyFeedback && !copyFeedback.ok ? 'text-[#f0c97e]' : 'text-[#e7c978]'
                }`}
              >
                {copyMessage}
              </p>
            </div>
          ) : (
            <form noValidate onSubmit={handleSubmit} className="space-y-4">
              {!isFreelance && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-[4px] border border-[#d8b25a]/22 bg-[#101e30]/80 px-3.5 py-2">
                  <span className="min-w-0 text-[0.82rem] font-medium text-[#dce2ea]">
                    <span className="bidi-isolate">{siteConfig.founderName}</span>
                  </span>
                  <a
                    href={siteConfig.contact.cvUrl}
                    download
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-[4px] border border-[#ebe5d8]/22 bg-[#0b1522] px-3.5 text-[0.82rem] font-medium text-[#ebe5d8] transition-colors hover:border-[#d8b25a] hover:text-[#e7c978]"
                  >
                    <Download className="h-4 w-4 text-[#d8b25a]" aria-hidden="true" />
                    <span>{t.quoteModal.downloadCv}</span>
                  </a>
                </div>
              )}

              <p className="text-[0.75rem] text-[#9faab8]">{t.quoteModal.requiredLegend}</p>

              {referencePlate && (
                <div className="flex items-center justify-between gap-2 rounded-[4px] border border-[#d8b25a]/32 bg-[#101e30] ps-3.5 pe-1 py-1">
                  <p className="min-w-0 text-[0.84rem] text-[#f2ece0]">
                    <span className="font-medium text-[#e7c978]">
                      {t.quoteModal.referencePlateLabel}:
                    </span>{' '}
                    <span className="break-words">{referencePlate}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setReferencePlate('')}
                    aria-label={`${t.quoteModal.referencePlateLabel}: ${referencePlate} — ${t.quoteModal.close}`}
                    className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[4px] text-[#c3cbd6] transition-colors hover:bg-[#1a2d44] hover:text-[#f5f0e5]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quote-name"
                    className="block text-[0.82rem] font-medium text-[#dce2ea]"
                  >
                    {t.quoteModal.nameLabel}
                    <span aria-hidden="true" className="ms-0.5 text-[#e7c978]">
                      *
                    </span>
                  </label>
                  <input
                    ref={nameRef}
                    id="quote-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? 'quote-name-error' : undefined}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (fieldErrors.name) {
                        setFieldErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    placeholder={t.quoteModal.namePlaceholder}
                    className={`${fieldBaseClass} ${
                      fieldErrors.name ? 'border-[#e88a7d]' : 'border-[#ebe5d8]/20'
                    }`}
                  />
                  {fieldErrors.name && (
                    <p
                      id="quote-name-error"
                      role="alert"
                      className="mt-1.5 text-[0.8rem] text-[#f2a69b]"
                    >
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quote-email"
                    className="block text-[0.82rem] font-medium text-[#dce2ea]"
                  >
                    {t.quoteModal.emailLabel}
                    <span aria-hidden="true" className="ms-0.5 text-[#e7c978]">
                      *
                    </span>
                  </label>
                  <input
                    ref={emailRef}
                    id="quote-email"
                    type="email"
                    dir="ltr"
                    required
                    autoComplete="email"
                    value={email}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? 'quote-email-error' : undefined}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (fieldErrors.email) {
                        setFieldErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    placeholder={t.quoteModal.emailPlaceholder}
                    className={`${fieldBaseClass} ${
                      fieldErrors.email ? 'border-[#e88a7d]' : 'border-[#ebe5d8]/20'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p
                      id="quote-email-error"
                      role="alert"
                      className="mt-1.5 text-[0.8rem] text-[#f2a69b]"
                    >
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quote-company"
                    className="block text-[0.82rem] font-medium text-[#dce2ea]"
                  >
                    {isFreelance
                      ? t.quoteModal.companyLabelFreelance
                      : t.quoteModal.companyLabelRemote}{' '}
                    <span className="font-normal text-[#8f9cad]">
                      {t.quoteModal.optionalTag}
                    </span>
                  </label>
                  <input
                    id="quote-company"
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={t.quoteModal.companyPlaceholder}
                    className={`${fieldBaseClass} border-[#ebe5d8]/20`}
                  />
                </div>

                <div>
                  {isFreelance ? (
                    <>
                      <label
                        htmlFor="quote-service"
                        className="block text-[0.82rem] font-medium text-[#dce2ea]"
                      >
                        {t.quoteModal.serviceLabel}
                      </label>
                      <select
                        id="quote-service"
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value as ServiceChoice)}
                        className={`${fieldBaseClass} border-[#ebe5d8]/20`}
                      >
                        {servicePillars.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.title[lang]}
                          </option>
                        ))}
                        <option value="custom">{t.quoteModal.serviceOptions.custom}</option>
                      </select>
                    </>
                  ) : (
                    <>
                      <label
                        htmlFor="quote-role"
                        className="block text-[0.82rem] font-medium text-[#dce2ea]"
                      >
                        {t.quoteModal.roleLabel}
                      </label>
                      <select
                        id="quote-role"
                        value={selectedRole}
                        onChange={(e) => setSelectedRole(e.target.value as RoleType)}
                        className={`${fieldBaseClass} border-[#ebe5d8]/20`}
                      >
                        <option value="fullTime">{t.quoteModal.roleOptions.fullTime}</option>
                        <option value="partTime">{t.quoteModal.roleOptions.partTime}</option>
                        <option value="retainer">{t.quoteModal.roleOptions.retainer}</option>
                      </select>
                    </>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quote-budget"
                    className="block text-[0.82rem] font-medium text-[#dce2ea]"
                  >
                    {isFreelance
                      ? t.quoteModal.budgetLabel
                      : t.quoteModal.compensationLabel}{' '}
                    <span className="font-normal text-[#8f9cad]">
                      {t.quoteModal.optionalTag}
                    </span>
                  </label>
                  <input
                    id="quote-budget"
                    type="text"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder={
                      isFreelance
                        ? t.quoteModal.budgetPlaceholder
                        : t.quoteModal.compensationPlaceholder
                    }
                    className={`${fieldBaseClass} border-[#ebe5d8]/20`}
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-timeline"
                    className="block text-[0.82rem] font-medium text-[#dce2ea]"
                  >
                    {isFreelance
                      ? t.quoteModal.timelineLabel
                      : t.quoteModal.startDateLabel}{' '}
                    <span className="font-normal text-[#8f9cad]">
                      {t.quoteModal.optionalTag}
                    </span>
                  </label>
                  <input
                    id="quote-timeline"
                    type="text"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    placeholder={
                      isFreelance
                        ? t.quoteModal.timelinePlaceholder
                        : t.quoteModal.startDatePlaceholder
                    }
                    className={`${fieldBaseClass} border-[#ebe5d8]/20`}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="quote-message"
                  className="block text-[0.82rem] font-medium text-[#dce2ea]"
                >
                  {isFreelance
                    ? t.quoteModal.messageLabelFreelance
                    : t.quoteModal.messageLabelRemote}
                  <span aria-hidden="true" className="ms-0.5 text-[#e7c978]">
                    *
                  </span>
                </label>
                <textarea
                  ref={messageRef}
                  id="quote-message"
                  rows={4}
                  required
                  value={message}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? 'quote-message-error' : undefined}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (fieldErrors.message) {
                      setFieldErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  placeholder={
                    isFreelance
                      ? t.quoteModal.messagePlaceholder
                      : t.quoteModal.messagePlaceholderRemote
                  }
                  className={`${fieldBaseClass} resize-y ${
                    fieldErrors.message ? 'border-[#e88a7d]' : 'border-[#ebe5d8]/20'
                  }`}
                />
                {fieldErrors.message && (
                  <p
                    id="quote-message-error"
                    role="alert"
                    className="mt-1.5 text-[0.8rem] text-[#f2a69b]"
                  >
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {submitError && (
                <p role="alert" className="text-[0.84rem] text-[#f2a69b]">
                  {submitError}
                </p>
              )}

              {!hasEndpoint && (
                <p className="flex items-start gap-2 rounded-[4px] border border-[#d8b25a]/18 bg-[#0f1d2e] px-3 py-2.5 text-[0.8rem] leading-relaxed text-[#cbd3de]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#d8b25a]" aria-hidden="true" />
                  <span>{t.quoteModal.preSubmitNote}</span>
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={buildMailtoUrl()}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] border border-[#ebe5d8]/20 px-3.5 text-[0.82rem] font-medium text-[#d5dce5] transition-colors hover:border-[#d8b25a] hover:text-[#e7c978]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#d8b25a]" aria-hidden="true" />
                    <span>{t.quoteModal.openMailClient}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy('brief', buildPlainBrief())}
                    className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-[#ebe5d8]/20 px-3.5 text-[0.82rem] font-medium text-[#d5dce5] transition-colors hover:border-[#d8b25a] hover:text-[#e7c978]"
                  >
                    {copyFeedback?.target === 'brief' && copyFeedback.ok ? (
                      <Check className="h-3.5 w-3.5 text-[#e7c978]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-[#d8b25a]" aria-hidden="true" />
                    )}
                    <span>
                      {copyFeedback?.target === 'brief' && copyFeedback.ok
                        ? t.quoteModal.briefCopied
                        : t.quoteModal.copyBrief}
                    </span>
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-[4px] bg-[#d8b25a] px-6 py-2.5 text-[0.88rem] font-semibold text-[#0b1522] transition-colors hover:bg-[#e7c978] disabled:opacity-50"
                >
                  {hasEndpoint ? (
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {submitting
                      ? t.quoteModal.submitting
                      : isFreelance
                        ? t.quoteModal.submitFreelance
                        : t.quoteModal.submitRemote}
                  </span>
                </button>
              </div>

              <p
                role="status"
                aria-live="polite"
                className={`min-h-[1.15rem] text-[0.8rem] ${
                  copyFeedback && !copyFeedback.ok ? 'text-[#f0c97e]' : 'text-[#e7c978]'
                }`}
              >
                {copyMessage}
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
