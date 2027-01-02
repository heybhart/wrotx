import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, MessageCircle, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export type AiPlanId = 'Starter' | 'Growth' | 'Scale' | 'Enterprise' | 'Custom';
export type VoiceTier = 'signature' | 'premium';

export const DEFAULT_VOICE_RATES: Record<VoiceTier, number> = {
  signature: 6,
  premium: 7,
};

export const formatInr = (amount: number): string =>
  `₹${amount.toLocaleString('en-IN')}`;

interface PlanInquiryModalProps {
  isOpen: boolean;
  initialPlan: AiPlanId;
  initialVoice?: VoiceTier;
  onClose: () => void;
}

export const PLAN_DETAILS: Record<
  AiPlanId,
  {
    label: string;
    credits?: number;
    setupFee?: number;
    periodLabel?: string;
    voiceRates?: Record<VoiceTier, number>;
  }
> = {
  Starter: { label: 'Starter (1,000 credits)', credits: 1000, setupFee: 15000 },
  Growth: { label: 'Growth (4,000 credits / month)', credits: 4000, setupFee: 7500, periodLabel: '/ month' },
  Scale: {
    label: 'Scale (10,000 credits / month)',
    credits: 10000,
    setupFee: 0,
    periodLabel: '/ month',
    voiceRates: { signature: 5.5, premium: 6.5 },
  },
  Enterprise: { label: 'Enterprise (10+ lines)' },
  Custom: { label: 'Customise my plan' },
};

export const getPlanVoiceRates = (planId: AiPlanId): Record<VoiceTier, number> =>
  PLAN_DETAILS[planId].voiceRates ?? DEFAULT_VOICE_RATES;

export const PlanInquiryModal: React.FC<PlanInquiryModalProps> = ({
  isOpen,
  initialPlan,
  initialVoice = 'signature',
  onClose,
}) => {
  const [selectedPlan, setSelectedPlan] = useState<AiPlanId>(initialPlan);
  const [selectedVoice, setSelectedVoice] = useState<VoiceTier>(initialVoice);
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [website, setWebsite] = useState('');
  const [linesNeeded, setLinesNeeded] = useState('');
  const [monthlyMinutes, setMonthlyMinutes] = useState('');
  const [whatNeeded, setWhatNeeded] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setSelectedPlan(initialPlan);
    setSelectedVoice(initialVoice);
    setIsSubmitted(false);
    setErrorMessage('');
  }, [isOpen, initialPlan, initialVoice]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  const isEnterprise = selectedPlan === 'Enterprise';
  const isCustom = selectedPlan === 'Custom';
  const showLines = isEnterprise || isCustom;

  const planMeta = PLAN_DETAILS[selectedPlan];
  const planRates = getPlanVoiceRates(selectedPlan);
  const rate = planRates[selectedVoice];
  const voiceLabel = `${selectedVoice === 'signature' ? 'Signature' : 'Premium'} voice (${
    isEnterprise ? 'Custom' : `₹${rate}/min`
  })`;
  const creditsAmount = planMeta.credits !== undefined ? planMeta.credits * rate : null;
  const totalAmount =
    creditsAmount !== null && planMeta.setupFee !== undefined
      ? creditsAmount + planMeta.setupFee
      : null;

  const buildWhatsappUrl = () => {
    const lines = [
      `Hi ${SITE_CONFIG.brandName}! I submitted an AI Calling Plan enquiry.`,
      '',
      `Plan: ${planMeta.label}`,
      !isCustom ? `Voice: ${voiceLabel}` : null,
      creditsAmount !== null ? `Credits cost: ${formatInr(creditsAmount)}${planMeta.periodLabel ? ` ${planMeta.periodLabel}` : ''}` : null,
      totalAmount !== null ? `Total (with setup): ${formatInr(totalAmount)}` : null,
      `Name: ${name.trim()}`,
      `WhatsApp: ${whatsapp.trim()}`,
      businessName.trim() ? `Business name: ${businessName.trim()}` : null,
      businessType.trim() ? `Business type: ${businessType.trim()}` : null,
      website.trim() ? `Website: ${website.trim()}` : null,
      showLines && linesNeeded.trim() ? `Lines needed: ${linesNeeded.trim()}` : null,
      isCustom && monthlyMinutes.trim() ? `Monthly minutes: ${monthlyMinutes.trim()}` : null,
      isCustom && whatNeeded.trim() ? `Requirements: ${whatNeeded.trim()}` : null,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    return `https://wa.me/${SITE_CONFIG.phones[0].whatsapp}?text=${encodeURIComponent(lines)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !whatsapp.trim()) {
      setErrorMessage('Please enter your name and WhatsApp number.');
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);

    const detailLines = [
      `Plan: ${planMeta.label}`,
      !isCustom ? `Voice Tier: ${voiceLabel}` : null,
      creditsAmount !== null ? `Credits Cost: ${formatInr(creditsAmount)}${planMeta.periodLabel ? ` ${planMeta.periodLabel}` : ''}` : null,
      totalAmount !== null && planMeta.setupFee !== undefined
        ? `Total (with ${formatInr(planMeta.setupFee)} setup): ${formatInr(totalAmount)}`
        : null,
      `Business Name: ${businessName.trim() || 'Not provided'}`,
      `Business Type: ${businessType.trim() || 'Not provided'}`,
      `Website: ${website.trim() || 'Not provided'}`,
      showLines ? `Lines Needed: ${linesNeeded.trim() || 'Not specified'}` : null,
      isCustom ? `Monthly Minutes: ${monthlyMinutes.trim() || 'Not specified'}` : null,
      isCustom ? `What They Need: ${whatNeeded.trim() || 'Not specified'}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const response = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: whatsapp.trim(),
          service: `AI Calling Plan: ${planMeta.label}`,
          projectDetails: detailLines,
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || (data && data.success === false)) {
        throw new Error(data?.message || 'Could not send right now.');
      }

      setIsSubmitted(true);
    } catch (err: any) {
      setErrorMessage(
        err?.message || 'Could not send via email right now. You can message us on WhatsApp below.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50/70 dark:bg-slate-900/60 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 outline-none focus:border-[#0b232f] dark:focus:border-[#ffb800] transition-colors';

  const labelClass =
    'block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1';

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="plan-modal-title"
    >
      <div
        className="relative w-full max-w-[540px] bg-white dark:bg-[#0c101d] text-slate-900 dark:text-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-200 dark:border-white/10 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h2
              id="plan-modal-title"
              className="font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight"
            >
              {isCustom ? 'Customise your AI calling plan' : isEnterprise ? 'Contact sales' : `Start with ${selectedPlan}`}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Share your details once and our team gets your plan request right away.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close plan form"
            className="w-9 h-9 shrink-0 rounded-full border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X size={18} strokeWidth={2.2} />
          </button>
        </div>

        {isSubmitted ? (
          <div className="py-5 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Check size={30} strokeWidth={3} />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Enquiry sent!
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                We have received your request for <strong>{planMeta.label}</strong>
                {totalAmount !== null ? ` (${formatInr(totalAmount)} total incl. setup)` : ''} and will reach out to <strong>{whatsapp.trim()}</strong> shortly.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={buildWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 font-bold text-sm shadow-md transition-colors"
              >
                <MessageCircle size={18} strokeWidth={2.3} />
                <span>Send details on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5 text-left">
            {errorMessage && (
              <div className="p-3 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 text-xs border border-red-500/20 flex flex-col gap-2">
                <span>{errorMessage}</span>
                <a
                  href={buildWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold underline w-fit"
                >
                  Open WhatsApp instead →
                </a>
              </div>
            )}

            <div className={`grid grid-cols-1 ${!isCustom ? 'sm:grid-cols-2' : ''} gap-3`}>
              <div>
                <label htmlFor="plan-select" className={labelClass}>
                  Selected plan
                </label>
                <select
                  id="plan-select"
                  value={selectedPlan}
                  onChange={(e) => setSelectedPlan(e.target.value as AiPlanId)}
                  className={inputClass}
                >
                  {(Object.keys(PLAN_DETAILS) as AiPlanId[]).map((id) => (
                    <option key={id} value={id}>
                      {PLAN_DETAILS[id].label}
                    </option>
                  ))}
                </select>
              </div>
              {!isCustom && (
                <div>
                  <label htmlFor="plan-voice-select" className={labelClass}>
                    Voice tier
                  </label>
                  <select
                    id="plan-voice-select"
                    value={selectedVoice}
                    onChange={(e) => setSelectedVoice(e.target.value as VoiceTier)}
                    className={inputClass}
                  >
                    <option value="signature">
                      Signature voice {isEnterprise ? '(Custom)' : `(₹${planRates.signature} / min)`}
                    </option>
                    <option value="premium">
                      Premium voice {isEnterprise ? '(Custom)' : `(₹${planRates.premium} / min)`}
                    </option>
                  </select>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="plan-name" className={labelClass}>
                  Name *
                </label>
                <input
                  id="plan-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="plan-whatsapp" className={labelClass}>
                  WhatsApp number *
                </label>
                <input
                  id="plan-whatsapp"
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+91 98200 00000"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="plan-business-name" className={labelClass}>
                  Business name
                </label>
                <input
                  id="plan-business-name"
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Zenith Dental"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="plan-business-type" className={labelClass}>
                  Business type
                </label>
                <input
                  id="plan-business-type"
                  type="text"
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  placeholder="e.g. Clinic, Real estate, Travel"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="plan-website" className={labelClass}>
                Website
              </label>
              <input
                id="plan-website"
                type="text"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="https://yourbusiness.com"
                className={inputClass}
              />
            </div>

            {(showLines || isCustom) && (
              <div className={`grid grid-cols-1 ${isCustom ? 'sm:grid-cols-2' : ''} gap-3`}>
                {isCustom && (
                  <div>
                    <label htmlFor="plan-minutes" className={labelClass}>
                      Monthly minutes
                    </label>
                    <input
                      id="plan-minutes"
                      type="text"
                      value={monthlyMinutes}
                      onChange={(e) => setMonthlyMinutes(e.target.value)}
                      placeholder="e.g. 4,000 mins / month"
                      className={inputClass}
                    />
                  </div>
                )}
                {showLines && (
                  <div>
                    <label htmlFor="plan-lines" className={labelClass}>
                      Lines needed
                    </label>
                    <input
                      id="plan-lines"
                      type="text"
                      value={linesNeeded}
                      onChange={(e) => setLinesNeeded(e.target.value)}
                      placeholder={isEnterprise ? 'e.g. 10+ concurrent lines' : 'e.g. 4 concurrent lines'}
                      className={inputClass}
                    />
                  </div>
                )}
              </div>
            )}

            {isCustom && (
              <div>
                <label htmlFor="plan-needs" className={labelClass}>
                  What do you need?
                </label>
                <textarea
                  id="plan-needs"
                  rows={2}
                  value={whatNeeded}
                  onChange={(e) => setWhatNeeded(e.target.value)}
                  placeholder="Languages, inbound/outbound calls, CRM or WhatsApp sync..."
                  className={`${inputClass} resize-none`}
                />
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-6 rounded-full bg-[#ffb800] hover:bg-[#f0ad00] disabled:opacity-60 text-[#0b232f] font-bold text-sm shadow-[0_4px_0_#d89400] active:translate-y-0.5 transition-all cursor-pointer mt-1"
            >
              {isSubmitting ? 'Sending...' : 'Submit plan request'}
            </button>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
};
