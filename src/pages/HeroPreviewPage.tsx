import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MessageCircle, Sparkles } from 'lucide-react';
import studioImg from '../assets/hero-editorial-studio.jpg';
import glassImg from '../assets/hero-glass-sculpture.jpg';
import { TEMPLATES } from '../components/AvailableTemplates';

type ConceptId = 'studio' | 'glass' | 'showcase';

const CONCEPTS: { id: ConceptId; label: string; note: string }[] = [
  {
    id: 'studio',
    label: '01 · Editorial Studio',
    note: 'Sunlit laptop & phone studio photograph with warm travertine & clean refined buttons.',
  },
  {
    id: 'glass',
    label: '02 · Glass Sculpture',
    note: 'Minimal pearlescent glass layers blended seamlessly onto the sunlit canvas.',
  },
  {
    id: 'showcase',
    label: '03 · Live Work Card',
    note: 'Clean soft-elevated preview of your real deployed client sites with quiet tabs.',
  },
];

const DISPLAY_FONT = { fontFamily: '"Bricolage Grotesque", system-ui, sans-serif' };
const BODY_FONT = { fontFamily: '"Instrument Sans", system-ui, sans-serif' };

const SHOWCASE_ITEMS = [0, 3, 1, 4].map((i) => TEMPLATES[i]).filter(Boolean);

const StudioPhotoVisual: React.FC = () => (
  <div className="relative w-full">
    <div className="relative overflow-hidden rounded-[28px] border border-black/[0.06] dark:border-white/10 bg-[#EDEAE2] dark:bg-[#141A29] shadow-[0_32px_70px_-28px_rgba(30,27,20,0.28)] dark:shadow-[0_32px_70px_-28px_rgba(0,0,0,0.75)]">
      <img
        src={studioImg}
        alt="Clean sunlit laptop and smartphone showing a modern business website layout"
        className="w-full h-auto aspect-[4/3] object-cover block"
      />
      {/* Subtle bottom gradient for whisper-quiet glass caption */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/22 via-black/5 to-transparent"
      />
      <div className="absolute left-4 right-4 sm:left-5 sm:right-5 bottom-4 sm:bottom-5 flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/88 dark:bg-[#0f1626]/88 backdrop-blur-md border border-white/70 dark:border-white/15 px-3.5 py-1.5 text-xs font-medium text-[#111318] dark:text-white shadow-sm">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Fast on every phone · 1.2s load
        </div>
        <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white/88 dark:bg-[#0f1626]/88 backdrop-blur-md border border-white/70 dark:border-white/15 px-3 py-1.5 text-xs font-medium text-[#111318] dark:text-white shadow-sm">
          WhatsApp ready
        </div>
      </div>
    </div>
  </div>
);

const GlassSculptureVisual: React.FC = () => (
  <div className="relative w-full flex flex-col items-center">
    {/* Soft halo behind glass sculpture */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-8 top-6 bottom-12 rounded-full bg-[radial-gradient(circle,rgba(255,230,109,0.28)_0%,rgba(124,108,255,0.14)_45%,transparent_72%)] blur-2xl"
    />
    <div className="relative w-full rounded-[28px] overflow-hidden dark:border dark:border-white/10 dark:shadow-[0_30px_70px_-30px_rgba(0,0,0,0.8)]">
      <img
        src={glassImg}
        alt="Minimal translucent frosted glass layers representing fast, clean web engineering"
        className="w-full h-auto aspect-[4/3] object-cover block mix-blend-multiply dark:mix-blend-normal"
      />
    </div>

    {/* Quiet single-row caption bar beneath the sculpture */}
    <div className="relative mt-2 w-full max-w-[460px] grid grid-cols-3 divide-x divide-[#111318]/10 dark:divide-white/12 pt-4 border-t border-[#111318]/10 dark:border-white/10 text-center">
      <div className="px-2">
        <div
          style={DISPLAY_FONT}
          className="text-lg sm:text-xl font-bold text-[#111318] dark:text-white tabular-nums"
        >
          1.2 sec
        </div>
        <div className="text-[11.5px] text-[#647084] dark:text-slate-400">4G load</div>
      </div>
      <div className="px-2">
        <div
          style={DISPLAY_FONT}
          className="text-lg sm:text-xl font-bold text-[#111318] dark:text-white tabular-nums"
        >
          95+
        </div>
        <div className="text-[11.5px] text-[#647084] dark:text-slate-400">Speed score</div>
      </div>
      <div className="px-2">
        <div
          style={DISPLAY_FONT}
          className="text-lg sm:text-xl font-bold text-[#111318] dark:text-white tabular-nums"
        >
          100%
        </div>
        <div className="text-[11.5px] text-[#647084] dark:text-slate-400">Yours forever</div>
      </div>
    </div>
  </div>
);

const CleanShowcaseVisual: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const current = SHOWCASE_ITEMS[idx] ?? TEMPLATES[0];

  return (
    <div className="w-full rounded-[28px] bg-white/90 dark:bg-[#111827]/90 backdrop-blur-xl border border-[#111318]/[0.07] dark:border-white/10 p-3 shadow-[0_30px_70px_-28px_rgba(24,28,45,0.2)] dark:shadow-[0_30px_70px_-28px_rgba(0,0,0,0.8)]">
      {/* Main Display Canvas */}
      <div
        className="relative rounded-[20px] p-7 sm:p-8 min-h-[260px] flex flex-col justify-between text-white overflow-hidden transition-all duration-300"
        style={{ background: current.gradient }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/15 blur-2xl"
        />
        <div className="relative flex items-center justify-between gap-3">
          <span className="text-[11.5px] font-medium px-3 py-1 rounded-full bg-white/18 backdrop-blur-md border border-white/20">
            {current.category}
          </span>
          <a
            href={current.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-white text-[#111318] px-3.5 py-1.5 text-xs font-semibold hover:bg-white/90 transition-colors shrink-0"
          >
            View live
            <ArrowUpRight size={13} />
          </a>
        </div>

        <div className="relative mt-12">
          <h3
            style={DISPLAY_FONT}
            className="text-2xl sm:text-[32px] !font-bold !text-white tracking-[-0.025em] leading-[1.08]"
          >
            {current.heroTitle}
          </h3>
          <p className="mt-2 text-sm text-white/82 max-w-sm leading-relaxed">
            {current.heroSubtitle}
          </p>
        </div>
      </div>

      {/* Quiet Pill Tabs */}
      <div className="mt-3 px-1 pb-1 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {SHOWCASE_ITEMS.map((item, i) => {
            const label = item.name
              .split(' - ')[0]
              .replace('Real E-state (Meena Properties)', 'Meena')
              .replace('Saaranya Properties', 'Saaranya')
              .replace('Banking & Finance', 'Banking');
            const active = i === idx;
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => setIdx(i)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-[#111318] text-white dark:bg-white dark:text-[#111318]'
                    : 'text-[#647084] dark:text-slate-400 hover:bg-[#111318]/[0.05] dark:hover:bg-white/10'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
        <span className="text-[11px] text-[#647084] dark:text-slate-400 pr-2">
          Real builds
        </span>
      </div>
    </div>
  );
};

export const HeroPreviewPage: React.FC = () => {
  const [active, setActive] = useState<ConceptId>('studio');
  const activeMeta = CONCEPTS.find((c) => c.id === active) ?? CONCEPTS[0];

  return (
    <div
      style={BODY_FONT}
      className="min-h-screen bg-[#FCFBF8] dark:bg-[#090D16] text-[#111318] dark:text-slate-100 transition-colors"
    >
      <header
        className="relative pt-24 sm:pt-28 pb-16 sm:pb-20 overflow-hidden"
        style={{
          background:
            'radial-gradient(680px 460px at 84% 16%, rgba(255, 226, 118, 0.28), transparent 70%), radial-gradient(540px 380px at 8% 88%, rgba(167, 139, 250, 0.14), transparent 70%)',
        }}
      >
        {/* Minimal Preview Switcher */}
        <div className="max-w-[1180px] mx-auto px-6 mb-10 sm:mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div
              className="inline-flex flex-wrap items-center gap-1 rounded-full bg-white/80 dark:bg-[#111827]/80 backdrop-blur-md border border-[#111318]/[0.08] dark:border-white/10 p-1 shadow-[0_6px_20px_-10px_rgba(15,23,42,0.12)]"
              role="tablist"
              aria-label="Hero style preview"
            >
              {CONCEPTS.map((c) => {
                const isSelected = c.id === active;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActive(c.id)}
                    className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#111318] text-white dark:bg-white dark:text-[#111318] shadow-sm'
                        : 'text-[#5b6272] dark:text-slate-400 hover:text-[#111318] dark:hover:text-white'
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-[#647084] dark:text-slate-400 sm:text-right max-w-sm">
              {activeMeta.note}
            </p>
          </div>
        </div>

        {/* Refined Split Hero */}
        <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.02fr_1fr] gap-12 lg:gap-14 items-center">
          {/* Left Side — Same WrotX copy, cleaned & softened theme */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/85 dark:bg-white/[0.06] border border-[#111318]/[0.08] dark:border-white/12 px-3.5 py-1.5 text-xs font-medium text-[#525A6C] dark:text-slate-300 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.08)]">
              <Sparkles size={13} className="text-[#D99B00] dark:text-[#FFE066]" />
              <span>Website Development · Mumbai</span>
            </div>

            <h1
              style={DISPLAY_FONT}
              className="mt-5 text-[42px] sm:text-[56px] xl:text-[62px] !font-extrabold !leading-[1.03] tracking-[-0.035em] !text-[#111318] dark:!text-white"
            >
              Websites in Mumbai that{' '}
              <span className="relative inline-block whitespace-nowrap">
                <span className="relative z-10">bring enquiries</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 sm:bottom-1.5 h-3 sm:h-4 rounded-sm bg-[#FFE156]/80 dark:bg-[#FFE156]/30 -z-0"
                />
              </span>
            </h1>

            <p className="mt-5 text-[16.5px] sm:text-[18px] leading-[1.6] text-[#555E70] dark:text-slate-300 max-w-[46ch]">
              Fast business websites crafted to look sharp on every phone. Customers find you on
              Google and message you straight on WhatsApp.
            </p>

            {/* Refined Clean CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#10B96B] hover:bg-[#0EA35E] text-white px-6 py-3.5 text-[15px] font-semibold shadow-[0_12px_28px_-10px_rgba(16,185,107,0.55)] transition-all hover:-translate-y-0.5"
              >
                <MessageCircle size={17} strokeWidth={2.2} />
                Let&apos;s Talk
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 rounded-full bg-white dark:bg-white/[0.06] hover:bg-[#F5F4F0] dark:hover:bg-white/10 text-[#111318] dark:text-white border border-[#111318]/12 dark:border-white/15 px-6 py-3.5 text-[15px] font-semibold shadow-[0_4px_14px_-6px_rgba(15,23,42,0.12)] transition-all hover:-translate-y-0.5"
              >
                See live demos
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Clean Hairline Facts */}
            <div className="mt-10 pt-6 border-t border-[#111318]/[0.09] dark:border-white/10 grid grid-cols-3 gap-4 max-w-[440px]">
              <div>
                <div
                  style={DISPLAY_FONT}
                  className="text-xl sm:text-[23px] font-bold tracking-[-0.02em] text-[#111318] dark:text-white tabular-nums"
                >
                  ₹6,999
                </div>
                <div className="text-xs text-[#647084] dark:text-slate-400 mt-0.5">
                  starting price
                </div>
              </div>
              <div>
                <div
                  style={DISPLAY_FONT}
                  className="text-xl sm:text-[23px] font-bold tracking-[-0.02em] text-[#111318] dark:text-white"
                >
                  1 week
                </div>
                <div className="text-xs text-[#647084] dark:text-slate-400 mt-0.5">
                  to go live
                </div>
              </div>
              <div>
                <div
                  style={DISPLAY_FONT}
                  className="text-xl sm:text-[23px] font-bold tracking-[-0.02em] text-[#111318] dark:text-white"
                >
                  60 days
                </div>
                <div className="text-xs text-[#647084] dark:text-slate-400 mt-0.5">
                  free support
                </div>
              </div>
            </div>
          </div>

          {/* Right Side — Clean, Pretty Bespoke Visual */}
          <div className="w-full">
            {active === 'studio' && <StudioPhotoVisual />}
            {active === 'glass' && <GlassSculptureVisual />}
            {active === 'showcase' && <CleanShowcaseVisual />}
          </div>
        </div>
      </header>
    </div>
  );
};
