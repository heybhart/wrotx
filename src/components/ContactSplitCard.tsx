import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  LayoutGrid,
  Mail,
  Phone,
  Send,
  Sparkles,
  Zap,
} from 'lucide-react';
import { CONTACT_SERVICE_OPTIONS } from '../data/servicesData';
import { SITE_CONFIG, getWhatsappUrl } from '../config/site';

type PanelMode = 'contact' | 'preview';
type SubmissionTimestamps = { contact: number | null; preview: number | null };

const SUBMISSION_STORAGE_KEY = 'wrotx_contact_submissions_v1';
const LOCK_DURATION_MS = 24 * 60 * 60 * 1000;

const getActiveTimestamp = (val: unknown, now: number): number | null =>
  typeof val === 'number' && Number.isFinite(val) && val <= now && now - val < LOCK_DURATION_MS
    ? val
    : null;

const persistTimestamps = (next: SubmissionTimestamps) => {
  try {
    if (next.contact === null && next.preview === null) {
      window.localStorage.removeItem(SUBMISSION_STORAGE_KEY);
    } else {
      window.localStorage.setItem(SUBMISSION_STORAGE_KEY, JSON.stringify(next));
    }
  } catch {
    // Ignore storage write errors
  }
};

export const ContactSplitCard: React.FC = () => {
  const location = useLocation();
  const initialParams = new URLSearchParams(location.search);
  const initialMode: PanelMode =
    initialParams.get('mode') === 'preview' ? 'preview' : 'contact';
  const [mode, setMode] = useState<PanelMode>(initialMode);
  const [visibleLayer, setVisibleLayer] = useState<PanelMode | null>(initialMode);
  const isAnimatingRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactService, setContactService] = useState('');
  const [contactBrief, setContactBrief] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Free preview form state (pre-populated from query params if coming from a landing page CTA)
  const [previewBusiness, setPreviewBusiness] = useState(
    () => initialParams.get('business') || ''
  );
  const [previewIndustry, setPreviewIndustry] = useState(
    () => initialParams.get('industry') || ''
  );
  const [previewPhone, setPreviewPhone] = useState('');
  const [previewDesc, setPreviewDesc] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const queryMode = params.get('mode');
    if (queryMode === 'preview' || queryMode === 'contact') {
      setMode(queryMode);
      setVisibleLayer(queryMode);
    }
    if (params.has('business')) {
      setPreviewBusiness(params.get('business') || '');
    } else if (queryMode === 'preview') {
      setPreviewBusiness('');
    }
    if (params.has('industry')) {
      setPreviewIndustry(params.get('industry') || '');
    }

    // Ensure deep links to ?mode=preview land directly on the Free Preview card below the navbar
    if (queryMode === 'preview') {
      const scrollTimer = window.setTimeout(() => {
        const stage = document.getElementById('contact-split-stage');
        if (stage) {
          const top = stage.getBoundingClientRect().top + window.pageYOffset - 90;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 60);
      return () => window.clearTimeout(scrollTimer);
    }
  }, [location.search]);

  // One submission per mode per user for 24 hours
  const [submittedAt, setSubmittedAt] = useState<SubmissionTimestamps>({
    contact: null,
    preview: null,
  });

  // Floating toast state (used for validation / delivery errors)
  const [toast, setToast] = useState<{ text: string; isError?: boolean } | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SUBMISSION_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          const now = Date.now();
          const next: SubmissionTimestamps = {
            contact: getActiveTimestamp(parsed.contact, now),
            preview: getActiveTimestamp(parsed.preview, now),
          };
          setSubmittedAt(next);
          persistTimestamps(next);
        }
      }
    } catch {
      // Ignore storage access errors
    }

    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Automatically unlock once the 24-hour window elapses, even if the tab stays open
  useEffect(() => {
    const active = [submittedAt.contact, submittedAt.preview].filter(
      (ts): ts is number => ts !== null
    );
    if (active.length === 0) return;

    const now = Date.now();
    const nextExpiry = Math.min(...active.map((ts) => Math.max(0, ts + LOCK_DURATION_MS - now)));
    const unlockTimer = window.setTimeout(() => {
      const checkNow = Date.now();
      setSubmittedAt((prev) => {
        const next: SubmissionTimestamps = {
          contact: getActiveTimestamp(prev.contact, checkNow),
          preview: getActiveTimestamp(prev.preview, checkNow),
        };
        persistTimestamps(next);
        return next;
      });
    }, nextExpiry + 50);

    return () => window.clearTimeout(unlockTimer);
  }, [submittedAt]);

  const markSubmitted = (target: PanelMode) => {
    const now = Date.now();
    setSubmittedAt((prev) => {
      const next: SubmissionTimestamps = {
        contact: target === 'contact' ? now : getActiveTimestamp(prev.contact, now),
        preview: target === 'preview' ? now : getActiveTimestamp(prev.preview, now),
      };
      persistTimestamps(next);
      return next;
    });
  };

  const isLocked = (target: PanelMode) =>
    getActiveTimestamp(submittedAt[target], Date.now()) !== null;

  const submitted = {
    contact: submittedAt.contact !== null,
    preview: submittedAt.preview !== null,
  };

  const showToast = (text: string, isError = false) => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast({ text, isError });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  const switchMode = (newMode: PanelMode) => {
    if (mode === newMode || isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    setMode(newMode);

    if (reducedMotion) {
      setVisibleLayer(newMode);
      isAnimatingRef.current = false;
      return;
    }

    // Cross-fade out outgoing layer, then fade incoming layer in after 150ms stagger
    setVisibleLayer(null);
    timersRef.current.push(
      window.setTimeout(() => {
        setVisibleLayer(newMode);
      }, 150)
    );
    timersRef.current.push(
      window.setTimeout(() => {
        isAnimatingRef.current = false;
      }, 700)
    );
  };

  const submitBooking = async (
    target: PanelMode,
    payload: { name: string; phone: string; service: string; projectDetails: string },
    onSuccess: () => void
  ) => {
    setToast(null);
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || (data && data.success === false)) {
        throw new Error(
          (data && data.message) || 'Could not submit inquiry. Please try WhatsApp directly.'
        );
      }

      onSuccess();
      markSubmitted(target);
    } catch (err: any) {
      showToast(err?.message || 'Could not submit inquiry. Please try WhatsApp.', true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked('contact') || isSubmitting) return;
    if (!contactName.trim() || !contactPhone.trim() || !contactService) {
      showToast('Please fill in your name, phone, and service.', true);
      return;
    }

    await submitBooking(
      'contact',
      {
        name: contactName.trim(),
        phone: contactPhone.trim(),
        service: contactService,
        projectDetails: contactBrief.trim() || 'Submitted via Contact Us page split card',
      },
      () => {
        setContactName('');
        setContactPhone('');
        setContactService('');
        setContactBrief('');
      }
    );
  };

  const handlePreviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked('preview') || isSubmitting) return;
    if (
      !previewBusiness.trim() ||
      !previewIndustry.trim() ||
      !previewPhone.trim() ||
      !previewDesc.trim()
    ) {
      showToast('Please complete all preview fields.', true);
      return;
    }

    await submitBooking(
      'preview',
      {
        name: previewBusiness.trim(),
        phone: previewPhone.trim(),
        service: `Free Preview (${previewIndustry.trim()})`,
        projectDetails: previewDesc.trim(),
      },
      () => {
        setPreviewBusiness('');
        setPreviewIndustry('');
        setPreviewPhone('');
        setPreviewDesc('');
      }
    );
  };

  const isPreview = mode === 'preview';
  const isCurrentSubmitted = submitted[mode];
  const showContactContent = visibleLayer === 'contact';
  const showPreviewContent = visibleLayer === 'preview';

  return (
    <section className="w-full py-12 sm:py-16 px-5 sm:px-8 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Subtle Ambient Halo Elements (refracted through liquid glass card) */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#7fb812]/20 dark:bg-[#c9f36a]/10 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#00fe66]/18 dark:bg-[#00fe66]/10 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[300px] rounded-full bg-sky-400/15 dark:bg-[#7fb812]/10 blur-3xl pointer-events-none"
      />

      <div
        id="contact-split-stage"
        className="w-full max-w-[1180px] mx-auto flex flex-col items-center relative z-10"
      >
        {/* Top Toggle Switch Pills */}
        <div className="inline-flex items-center p-1.5 rounded-full bg-slate-100 dark:bg-slate-900/90 border border-slate-200/80 dark:border-white/10 backdrop-blur-md shadow-xs mb-6 gap-1.5 transition-all duration-300">
          <button
            type="button"
            onClick={() => switchMode('contact')}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full font-display text-xs sm:text-sm transition-all duration-300 cursor-pointer active:scale-95 ${
              !isPreview
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm font-bold'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-semibold'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#7fb812] dark:bg-[#c9f36a]" />
            <span>Contact Us</span>
          </button>

          <button
            type="button"
            onClick={() => switchMode('preview')}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full font-display text-xs sm:text-sm transition-all duration-300 cursor-pointer active:scale-95 ${
              isPreview
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm font-bold'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-semibold'
            }`}
          >
            <Zap size={15} className="text-[#006e2f] dark:text-[#4ae176]" />
            <span>Get Free Preview</span>
          </button>
        </div>

        {/* MASTER SPLIT CARD CONTAINER (Liquid Glass) */}
        <div
          id="card-stage"
          className={`w-full liquid-glass-card rounded-[32px] p-4 md:p-6 relative overflow-hidden transition-all duration-500 ${
            isPreview ? 'is-preview-mode' : ''
          } ${isCurrentSubmitted ? 'is-submitted-mode' : ''}`}
        >
          <div className="relative w-full min-h-[540px] grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* PANEL 1: White Content Side (Slides left <-> right smoothly) */}
            <div
              id="panel-white-content"
              className="w-full flex flex-col justify-between p-4 lg:p-6 ct-gpu-accel transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] relative"
            >
              <div className="relative w-full h-full flex flex-col justify-between">
                {/* STATE 1: Direct Contact Details */}
                <div
                  className={`ct-content-layer flex flex-col justify-between h-full gap-6 ${
                    showContactContent ? 'ct-layer-active' : 'ct-layer-inactive'
                  }`}
                >
                  <div className="flex flex-col gap-5">
                    <h2 className="ct-card-heading text-slate-900 dark:text-white">
                      Let&apos;s Build Your Digital Future
                    </h2>

                    {/* Contact Matrix */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                      <div className="flex items-start gap-3 p-3 rounded-xl bg-white/55 dark:bg-white/[0.06] border border-white/75 dark:border-white/10 backdrop-blur-sm hover:bg-white/75 dark:hover:bg-white/10 transition-colors">
                        <div className="w-9 h-9 rounded-lg bg-white/85 dark:bg-slate-800/90 flex items-center justify-center shrink-0 shadow-xs text-slate-900 dark:text-white">
                          <Phone size={18} />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Phone Direct
                          </span>
                          <a
                            href={`tel:${SITE_CONFIG.phones[0].tel}`}
                            className="font-display text-sm sm:text-[15px] text-slate-900 dark:text-white hover:text-[#D9480F] dark:hover:text-[#F97316] transition-colors font-bold truncate"
                          >
                            {SITE_CONFIG.phones[0].display}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-3 rounded-xl bg-white/55 dark:bg-white/[0.06] border border-white/75 dark:border-white/10 backdrop-blur-sm hover:bg-white/75 dark:hover:bg-white/10 transition-colors">
                        <div className="w-9 h-9 rounded-lg bg-white/85 dark:bg-slate-800/90 flex items-center justify-center shrink-0 shadow-xs text-slate-900 dark:text-white">
                          <Mail size={18} />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Inquiries
                          </span>
                          <a
                            href={`mailto:${SITE_CONFIG.email}`}
                            className="font-display text-sm sm:text-[15px] text-slate-900 dark:text-white hover:text-[#D9480F] dark:hover:text-[#F97316] transition-colors font-bold truncate"
                          >
                            {SITE_CONFIG.email}
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Social / Quick Channel Logos Row */}
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={getWhatsappUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="WhatsApp"
                        title="WhatsApp"
                        className="w-10 h-10 rounded-full bg-white/60 dark:bg-white/10 border border-white/75 dark:border-white/15 backdrop-blur-sm text-slate-800 dark:text-slate-200 hover:bg-[#25D366] hover:text-white hover:border-[#25D366] flex items-center justify-center transition-all shadow-xs"
                      >
                        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="currentColor" aria-hidden="true">
                          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-.984-.328-1.688-.641-2.969-1.281-4.906-4.266-5.047-4.453-.141-.188-1.203-1.594-1.203-3.047s.766-2.156 1.031-2.453c.266-.297.578-.375.766-.375.203 0 .391.016.563.016.172 0 .406-.063.641.484.25.578.828 2.016.906 2.156.078.141.125.313.031.5-.094.188-.141.313-.297.484-.141.172-.313.391-.438.516-.141.141-.297.297-.125.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.453.297.141.469.125.641-.063.172-.203.734-.859.938-1.156.203-.297.391-.25.656-.156.266.094 1.703.797 2 .953.297.141.484.219.563.344.078.125.078.719-.172 1.422z" />
                        </svg>
                      </a>
                      <a
                        href={SITE_CONFIG.sameAs[0]}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        title="LinkedIn"
                        className="w-10 h-10 rounded-full bg-white/60 dark:bg-white/10 border border-white/75 dark:border-white/15 backdrop-blur-sm text-slate-800 dark:text-slate-200 hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2] flex items-center justify-center transition-all shadow-xs"
                      >
                        <svg viewBox="0 0 24 24" className="w-[17px] h-[17px]" fill="currentColor" aria-hidden="true">
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                        </svg>
                      </a>
                      <Link
                        to="/portfolio"
                        aria-label="Portfolio"
                        title="Portfolio"
                        className="w-10 h-10 rounded-full bg-white/60 dark:bg-white/10 border border-white/75 dark:border-white/15 backdrop-blur-sm text-slate-800 dark:text-slate-200 hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-900 flex items-center justify-center transition-all shadow-xs"
                      >
                        <LayoutGrid size={17} />
                      </Link>
                      <Link
                        to="/work"
                        aria-label="Our Work"
                        title="Our Work"
                        className="w-10 h-10 rounded-full bg-white/60 dark:bg-white/10 border border-white/75 dark:border-white/15 backdrop-blur-sm text-slate-800 dark:text-slate-200 hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-900 flex items-center justify-center transition-all shadow-xs"
                      >
                        <Briefcase size={17} />
                      </Link>
                    </div>
                  </div>

                  {/* Trigger Preview Mode Button */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => switchMode('preview')}
                      className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#131b2e] dark:bg-white text-white dark:text-[#131b2e] hover:bg-[#283044] dark:hover:bg-slate-100 transition-all duration-200 shadow-md cursor-pointer active:scale-95"
                    >
                      <Sparkles
                        size={17}
                        className="text-[#c9f36a] dark:text-[#7fb812] group-hover:rotate-12 transition-transform"
                      />
                      <span className="font-display text-sm font-bold">
                        Get Free Preview Instead
                      </span>
                      <ArrowRight
                        size={16}
                        className="group-hover:translate-x-0.5 transition-transform"
                      />
                    </button>
                  </div>
                </div>

                {/* STATE 2: Free Preview Copy */}
                <div
                  className={`ct-content-layer flex flex-col justify-center h-full gap-7 ${
                    showPreviewContent ? 'ct-layer-active' : 'ct-layer-inactive'
                  }`}
                >
                  <div className="flex flex-col gap-4">
                    <h2 className="ct-card-heading text-slate-900 dark:text-white">
                      See Your Site
                      <br />
                      Before You Spend
                      <br />
                      <span className="text-[#7fb812] dark:text-[#c9f36a]">A Rupee.</span>
                    </h2>
                    <p className="font-sans text-[15px] sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-md">
                      Get a custom website preview for your business,
                      <br className="hidden sm:inline" /> delivered within 48 hours.
                    </p>
                  </div>

                  {/* Back Button */}
                  <div>
                    <button
                      type="button"
                      onClick={() => switchMode('contact')}
                      className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-slate-100/90 dark:bg-white/10 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-white/20 transition-colors font-display text-sm font-semibold cursor-pointer active:scale-95"
                    >
                      <ArrowLeft size={16} />
                      <span>Back to Direct Contact</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* PANEL 2: Vivid Lime Container matching HAPPEN accent (Slides right <-> left smoothly) */}
            <div
              id="panel-yellow-container"
              className="w-full bg-[#7fb812] dark:bg-[#c9f36a] text-[#131b2e] rounded-[26px] p-6 md:p-9 flex flex-col justify-between shadow-[0_12px_36px_rgba(127,184,18,0.28)] dark:shadow-[0_12px_36px_rgba(201,243,106,0.25)] ct-gpu-accel transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] relative overflow-hidden"
            >
              <div className="relative w-full h-full flex flex-col justify-between">
                {/* FORM 1: Contact Form */}
                <form
                  onSubmit={handleContactSubmit}
                  className={`ct-content-layer flex flex-col justify-between h-full gap-6 ${
                    showContactContent ? 'ct-layer-active' : 'ct-layer-inactive'
                  }`}
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-split-name"
                        className="font-display text-sm font-bold text-[#131b2e] tracking-tight"
                      >
                        Your name
                      </label>
                      <input
                        id="contact-split-name"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Name"
                        className="w-full px-4 py-3 rounded-xl bg-white/90 focus:bg-white text-[#131b2e] placeholder:text-slate-500 font-sans text-[15px] outline-none focus:ring-2 focus:ring-[#131b2e] transition-all shadow-xs"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-split-phone"
                        className="font-display text-sm font-bold text-[#131b2e] tracking-tight"
                      >
                        Your Phone
                      </label>
                      <input
                        id="contact-split-phone"
                        type="tel"
                        required
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        placeholder="Phone or WhatsApp"
                        className="w-full px-4 py-3 rounded-xl bg-white/90 focus:bg-white text-[#131b2e] placeholder:text-slate-500 font-sans text-[15px] outline-none focus:ring-2 focus:ring-[#131b2e] transition-all shadow-xs"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-split-service"
                        className="font-display text-sm font-bold text-[#131b2e] tracking-tight"
                      >
                        Services
                      </label>
                      <div className="relative">
                        <select
                          id="contact-split-service"
                          required
                          value={contactService}
                          onChange={(e) => setContactService(e.target.value)}
                          className="w-full appearance-none px-4 py-3 rounded-xl bg-white/90 focus:bg-white text-[#131b2e] font-sans text-[15px] outline-none focus:ring-2 focus:ring-[#131b2e] transition-all shadow-xs pr-10 cursor-pointer"
                        >
                          <option value="" disabled>
                            Select a service
                          </option>
                          {CONTACT_SERVICE_OPTIONS.map((opt) => (
                            <option key={opt.id} value={opt.label}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          size={19}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#131b2e]"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-split-brief"
                        className="font-display text-sm font-bold text-[#131b2e] tracking-tight"
                      >
                        Project brief <span className="font-normal opacity-80">(optional)</span>
                      </label>
                      <textarea
                        id="contact-split-brief"
                        rows={3}
                        value={contactBrief}
                        onChange={(e) => setContactBrief(e.target.value)}
                        placeholder="Tell us a little about what you want to build"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/90 focus:bg-white text-[#131b2e] placeholder:text-slate-500 font-sans text-[15px] outline-none focus:ring-2 focus:ring-[#131b2e] transition-all shadow-xs resize-none"
                      />
                    </div>
                  </div>

                  <div className="pt-4 flex items-center justify-between">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-6 rounded-full bg-white text-[#131b2e] font-display text-[15px] font-bold shadow-md hover:shadow-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-2 active:scale-95 group cursor-pointer disabled:opacity-60"
                    >
                      <span>{isSubmitting ? 'Sending...' : 'Submit'}</span>
                      <Send
                        size={16}
                        className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      />
                    </button>
                  </div>
                </form>

                {/* FORM 2: Free Interactive Draft */}
                <form
                  onSubmit={handlePreviewSubmit}
                  className={`ct-content-layer flex flex-col justify-between h-full gap-6 ${
                    showPreviewContent ? 'ct-layer-active' : 'ct-layer-inactive'
                  }`}
                >
                  <div className="flex flex-col gap-3.5">
                    <div className="flex items-center justify-between pb-1">
                      <span className="font-display text-base font-extrabold text-[#131b2e]">
                        Free Interactive Draft
                      </span>
                      <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-white/85 text-[#131b2e] font-bold uppercase tracking-wider">
                        48h Delivery
                      </span>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="preview-split-business"
                        className="font-display text-sm font-bold text-[#131b2e] tracking-tight"
                      >
                        Business Name
                      </label>
                      <input
                        id="preview-split-business"
                        type="text"
                        required
                        value={previewBusiness}
                        onChange={(e) => setPreviewBusiness(e.target.value)}
                        placeholder="Your Company or Brand Name"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/90 focus:bg-white text-[#131b2e] placeholder:text-slate-500 font-sans text-[15px] outline-none focus:ring-2 focus:ring-[#131b2e] transition-all shadow-xs"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="preview-split-industry"
                        className="font-display text-sm font-bold text-[#131b2e] tracking-tight"
                      >
                        Field / Industry
                      </label>
                      <input
                        id="preview-split-industry"
                        type="text"
                        required
                        value={previewIndustry}
                        onChange={(e) => setPreviewIndustry(e.target.value)}
                        placeholder="Clinic, Real Estate, Travel, E-commerce, SaaS"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/90 focus:bg-white text-[#131b2e] placeholder:text-slate-500 font-sans text-[15px] outline-none focus:ring-2 focus:ring-[#131b2e] transition-all shadow-xs"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="preview-split-phone"
                        className="font-display text-sm font-bold text-[#131b2e] tracking-tight"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="preview-split-phone"
                        type="tel"
                        required
                        value={previewPhone}
                        onChange={(e) => setPreviewPhone(e.target.value)}
                        placeholder="Phone or WhatsApp number"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/90 focus:bg-white text-[#131b2e] placeholder:text-slate-500 font-sans text-[15px] outline-none focus:ring-2 focus:ring-[#131b2e] transition-all shadow-xs"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="preview-split-desc"
                        className="font-display text-sm font-bold text-[#131b2e] tracking-tight"
                      >
                        Description
                      </label>
                      <textarea
                        id="preview-split-desc"
                        required
                        rows={2}
                        value={previewDesc}
                        onChange={(e) => setPreviewDesc(e.target.value)}
                        placeholder="Tell us about your business goals and what you need on your site"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/90 focus:bg-white text-[#131b2e] placeholder:text-slate-500 font-sans text-[15px] outline-none focus:ring-2 focus:ring-[#131b2e] transition-all shadow-xs resize-none"
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-6 rounded-full bg-white text-[#131b2e] font-display text-[15px] font-bold shadow-md hover:shadow-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-2 active:scale-95 group cursor-pointer disabled:opacity-70"
                    >
                      <span>{isSubmitting ? 'Sending...' : 'Request Free Preview'}</span>
                      <ArrowRight
                        size={17}
                        className="group-hover:translate-x-1 transition-transform text-[#006e2f]"
                      />
                    </button>
                  </div>
                </form>
              </div>

              {/* Feedback Toast */}
              {toast && (
                <div
                  role="status"
                  className={`absolute inset-x-4 bottom-4 p-3.5 rounded-2xl text-sm text-center shadow-xl flex items-center justify-center gap-2 z-20 ${
                    toast.isError
                      ? 'bg-[#ba1a1a] text-white'
                      : 'bg-[#131b2e] text-white'
                  }`}
                >
                  <CheckCircle2
                    size={18}
                    className={toast.isError ? 'text-white shrink-0' : 'text-[#6bff8f] shrink-0'}
                  />
                  <span>{toast.text}</span>
                </div>
              )}
            </div>

            {/* FULL-CARD LIME SUCCESS TAKEOVER (Expands smoothly on submission) */}
            <div
              id="panel-yellow-takeover"
              aria-live="polite"
              aria-hidden={!isCurrentSubmitted}
              className="bg-[#7fb812] dark:bg-[#c9f36a] text-[#131b2e] p-8 sm:p-12 flex flex-col items-center justify-center text-center shadow-[0_18px_48px_rgba(127,184,18,0.32)] dark:shadow-[0_18px_48px_rgba(201,243,106,0.28)]"
            >
              {isCurrentSubmitted && (
                <div className="max-w-xl mx-auto flex flex-col items-center">
                  <div className="ct-success-pop w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#131b2e] text-[#6bff8f] shadow-[0_18px_38px_rgba(19,27,46,0.25)] flex items-center justify-center mb-6">
                    <Check size={44} strokeWidth={3} />
                  </div>

                  <h2 className="ct-card-heading text-[#131b2e] mb-4">
                    {isPreview
                      ? 'Your Free Preview Request Has Been Sent.'
                      : 'Your Inquiry Has Been Sent.'}
                  </h2>

                  <p className="font-sans text-base sm:text-[17px] text-[#131b2e]/90 leading-relaxed font-medium mb-8">
                    {isPreview
                      ? 'Thank you for sharing your business brief with WrotX. Our team is reviewing your details and will send your custom 48-hour interactive preview directly on WhatsApp. Please wait for our response — you can send another request after 24 hours.'
                      : 'Thank you for reaching out to WrotX. Our team has received your inquiry and will get back to you on WhatsApp or phone shortly. Please wait for our response — you can send another inquiry after 24 hours.'}
                  </p>

                  {isPreview && !submitted.contact ? (
                    <button
                      type="button"
                      onClick={() => switchMode('contact')}
                      className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#131b2e] text-white hover:bg-[#283044] text-sm font-bold shadow-md transition-all cursor-pointer active:scale-95"
                    >
                      <span className="font-display font-bold">
                        Need a Direct Quote? Open Contact Form
                      </span>
                      <ArrowRight size={16} />
                    </button>
                  ) : !isPreview && !submitted.preview ? (
                    <button
                      type="button"
                      onClick={() => switchMode('preview')}
                      className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#131b2e] text-white hover:bg-[#283044] text-sm font-bold shadow-md transition-all cursor-pointer active:scale-95"
                    >
                      <Sparkles size={16} className="text-[#c9f36a]" />
                      <span className="font-display font-bold">
                        Also Request Your Free 48h Preview
                      </span>
                      <ArrowRight size={16} />
                    </button>
                  ) : (
                    <p className="font-mono text-xs uppercase tracking-wider text-[#131b2e]/85 font-bold">
                      Both your inquiry &amp; free preview request are queued with our team.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
