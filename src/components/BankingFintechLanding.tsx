import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight, Check, X, Plus, Minus } from 'lucide-react';
import { FintechHeroDashboard } from './FintechHeroDashboard';
import { Breadcrumb } from './Breadcrumb';
import { PageHead } from './PageHead';
import { getServicePageMeta } from '../config/seo';
import { SITE_CONFIG, getWhatsappUrl } from '../config/site';
import { usePreviewModal } from '../context/PreviewModalContext';
import type { ServicePageData } from '../data/servicePagesData';

interface BankingFintechLandingProps {
  page: ServicePageData;
}

function formatINR(val: number): string {
  return '₹' + Math.round(val).toLocaleString('en-IN');
}

export const BankingFintechLanding: React.FC<BankingFintechLandingProps> = ({ page }) => {
  const { openPreviewModal } = usePreviewModal();
  const meta = getServicePageMeta(page);
  const whatsappUrl = getWhatsappUrl(
    `Hi ${SITE_CONFIG.brandName}! I am interested in Software & Automation for Banking, NBFC & Finance Teams. Please share details.`
  );

  // Business Types Tab Switcher state
  const [activeTab, setActiveTab] = useState<number>(0);

  // Interactive EMI Calculator State
  const [loanAmount, setLoanAmount] = useState<number>(2500000);
  const [interestRate, setInterestRate] = useState<number>(9);
  const [loanPeriod, setLoanPeriod] = useState<number>(15);

  // FAQ Accordion State (preserving page.faqs)
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Calculate EMI
  const { monthlyEmi, totalPayment, totalInterest, principalRatio } = useMemo(() => {
    const p = loanAmount;
    const r = interestRate / 1200;
    const n = loanPeriod * 12;
    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = emi * n;
    const interest = total - p;
    const ratio = Math.min(100, Math.max(0, (p / total) * 100));
    return {
      monthlyEmi: emi,
      totalPayment: total,
      totalInterest: interest,
      principalRatio: ratio,
    };
  }, [loanAmount, interestRate, loanPeriod]);

  const scrollToKinds = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('kinds');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const BUSINESS_TABS = [
    {
      id: 'dsas',
      navLabel: 'Loan agents (DSAs)',
      title: 'Loan agents (DSAs) and mortgage advisors',
      description: 'Know where every application stands across every bank, without opening a spreadsheet.',
      pills: ['Document checklist for each applicant', 'Bank-wise status', 'Eligibility check on your phone'],
      rows: [
        { client: 'Sharma Traders', sub: 'Business loan', bank: 'HDFC Bank', status: 'Sanctioned', statusColor: 'bg-[#e3f4ed] text-[#12805c] dark:bg-emerald-950/60 dark:text-emerald-400' },
        { client: 'Priya Nair', sub: 'Home loan', bank: 'SBI', status: 'Documents pending', statusColor: 'bg-[#fbf0da] text-[#a8680a] dark:bg-amber-950/60 dark:text-amber-400' },
        { client: 'Amit Verma', sub: 'Personal loan', bank: 'Axis Bank', status: 'New enquiry', statusColor: 'bg-[#fde9dc] text-[#e8590c] dark:bg-orange-950/60 dark:text-orange-400' },
      ],
    },
    {
      id: 'wealth',
      navLabel: 'Wealth & insurance',
      title: 'Wealth, mutual fund and insurance advisors',
      description: 'A trusted online presence that brings in enquiries and keeps clients coming back.',
      pills: ['SIP and EMI calculators', 'Simple client investment summary', 'Automatic renewal reminders'],
      rows: [
        { client: 'Meera Shah', sub: 'SIP ₹10,000 a month', bank: 'Mutual fund', status: 'On track', statusColor: 'bg-[#e3f4ed] text-[#12805c] dark:bg-emerald-950/60 dark:text-emerald-400' },
        { client: 'K. Iyer', sub: 'Term insurance', bank: 'LIC', status: 'Renews in 12 days', statusColor: 'bg-[#fbf0da] text-[#a8680a] dark:bg-amber-950/60 dark:text-amber-400' },
        { client: 'Dev Joshi', sub: 'Health insurance', bank: 'Star Health', status: 'Renewed', statusColor: 'bg-[#e3f4ed] text-[#12805c] dark:bg-emerald-950/60 dark:text-emerald-400' },
      ],
    },
    {
      id: 'nbfcs',
      navLabel: 'NBFCs & credit societies',
      title: 'NBFCs and credit societies',
      description: 'Keep staff organised, approvals safe and EMI payments on time.',
      pills: ['Two-step approval for every loan', 'Each staff member sees only their work', 'WhatsApp reminders before EMI dates'],
      rows: [
        { client: 'Loan #2041', sub: 'Entered by Ravi', bank: '₹3.2 lakh', status: 'Waiting for approval', statusColor: 'bg-[#e6edfc] text-[#2b5fd9] dark:bg-blue-950/60 dark:text-blue-400' },
        { client: 'S. Kale', sub: 'EMI due in 3 days', bank: '₹8,500', status: 'Reminder sent', statusColor: 'bg-[#e3f4ed] text-[#12805c] dark:bg-emerald-950/60 dark:text-emerald-400' },
        { client: 'Auto EMI collection', sub: 'UPI', bank: 'Monthly', status: 'Active', statusColor: 'bg-[#e3f4ed] text-[#12805c] dark:bg-emerald-950/60 dark:text-emerald-400' },
      ],
    },
    {
      id: 'fintech',
      navLabel: 'Fintech businesses',
      title: 'New fintech businesses',
      description: 'Launch a clean, working product quickly, without big-agency monthly fees.',
      pills: ['Track payouts to partners', 'Match payments received and due', 'One-click Tally and Excel reports'],
      rows: [
        { client: 'Vendor payout', sub: 'Batch 118', bank: '₹4.1 lakh', status: 'Matched', statusColor: 'bg-[#e3f4ed] text-[#12805c] dark:bg-emerald-950/60 dark:text-emerald-400' },
        { client: 'UPI settlement', sub: 'Yesterday', bank: '₹2.7 lakh', status: 'Needs a check', statusColor: 'bg-[#fbf0da] text-[#a8680a] dark:bg-amber-950/60 dark:text-amber-400' },
        { client: 'Monthly report', sub: 'For Tally', bank: 'Excel', status: 'Ready', statusColor: 'bg-[#e6edfc] text-[#2b5fd9] dark:bg-blue-950/60 dark:text-blue-400' },
      ],
    },
  ];

  return (
    <>
      <PageHead meta={meta} />

      <div className="pb-20 relative bg-white dark:bg-[#090d16] text-[#10131a] dark:text-[#f8fafc] font-sans transition-colors duration-300">

        {/* =========================================================
            1. HERO SECTION
           ========================================================= */}
        <header className="pt-20 sm:pt-24 pb-10 sm:pb-14 bg-[radial-gradient(850px_550px_at_85%_0%,rgba(255,224,27,0.28),transparent_70%),radial-gradient(700px_500px_at_0%_90%,rgba(91,75,255,0.09),transparent_70%)] dark:bg-[radial-gradient(850px_550px_at_85%_0%,rgba(255,224,27,0.06),transparent_70%),radial-gradient(700px_500px_at_0%_90%,rgba(91,75,255,0.07),transparent_70%)]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-8 lg:gap-10 items-center">

              {/* Hero Left Content */}
              <div className="space-y-5">
                <Breadcrumb
                  items={[
                    { label: 'Home', to: '/' },
                    { label: 'Services', to: '/custom-software-development' },
                    { label: 'Banking & Fintech' },
                  ]}
                />

                <span className="inline-block bg-[#19d3f3] text-[#10131a] border-2 border-[#10131a] px-3 py-1 font-sans text-xs font-bold uppercase tracking-wider italic -rotate-2 shadow-[3px_3px_0px_#10131a]">
                  BANKING &amp; FINTECH
                </span>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] font-extrabold tracking-tight leading-[1.08] text-[#10131a] dark:text-white">
                  Software for Banking, NBFC &amp;{' '}
                  <u
                    className="no-underline text-inherit"
                    style={{
                      textDecoration: 'none',
                      background: 'linear-gradient(transparent 62%, #ffe01b 62%)',
                      WebkitBoxDecorationBreak: 'clone',
                      boxDecorationBreak: 'clone',
                    }}
                  >
                    Finance Teams in India
                  </u>
                </h1>

                <p className="font-sans text-base sm:text-lg text-[#596070] dark:text-slate-300 leading-relaxed max-w-[56ch]">
                  See every loan file in one screen. Collect KYC documents on WhatsApp. Give clients an EMI calculator on your website. All stored in your own account, and you own it fully.
                </p>

                {/* Hero CTAs */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-sans font-bold text-base text-[#10131a] bg-[#1ff27a] hover:bg-[#1de071] border-2 border-[#10131a] shadow-[4px_4px_0px_#10131a] transition-transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    <MessageCircle size={18} strokeWidth={2.4} />
                    <span>Chat on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={scrollToKinds}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-sans font-bold text-base text-[#10131a] dark:text-white bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border-2 border-[#10131a] dark:border-slate-300 shadow-[4px_4px_0px_#10131a] dark:shadow-[4px_4px_0px_#f8fafc] transition-transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span>See what we build</span>
                  </button>
                </div>

                {/* Facts Strip */}
                <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-3 text-xs sm:text-sm text-[#596070] dark:text-slate-400">
                  <div>
                    <b className="block text-xl sm:text-2xl font-extrabold font-display text-[#10131a] dark:text-white">
                      From ₹14,999
                    </b>
                    starting price
                  </div>
                  <div>
                    <b className="block text-xl sm:text-2xl font-extrabold font-display text-[#10131a] dark:text-white">
                      2 to 3 weeks
                    </b>
                    ready to use
                  </div>
                  <div>
                    <b className="block text-xl sm:text-2xl font-extrabold font-display text-[#10131a] dark:text-white">
                      60 days
                    </b>
                    free support
                  </div>
                </div>
              </div>

              {/* Hero Right Visual: Liquid Glass Fintech Dashboard */}
              <div className="flex justify-center lg:justify-end">
                <FintechHeroDashboard />
              </div>

            </div>
          </div>
        </header>

        {/* =========================================================
            2. AUDIENCE TICKER RIBBON (.who)
           ========================================================= */}
        <div className="bg-[#10131a] text-white py-4.5 overflow-x-auto">
          <div className="max-w-[1140px] mx-auto px-5 sm:px-6 flex flex-wrap items-center justify-between gap-y-3 gap-x-6 text-sm sm:text-[15px] font-display font-semibold whitespace-nowrap">
            <span><span className="text-[#ffe01b] mr-1.5">✦</span>Loan agents (DSAs)</span>
            <span><span className="text-[#ffe01b] mr-1.5">✦</span>NBFCs</span>
            <span><span className="text-[#ffe01b] mr-1.5">✦</span>Credit societies</span>
            <span><span className="text-[#ffe01b] mr-1.5">✦</span>Mutual fund advisors</span>
            <span><span className="text-[#ffe01b] mr-1.5">✦</span>Insurance advisors</span>
            <span><span className="text-[#ffe01b] mr-1.5">✦</span>Fintech startups</span>
          </div>
        </div>

        {/* =========================================================
            3. BEFORE & AFTER SECTION (.ba)
           ========================================================= */}
        <section className="py-20 sm:py-24">
          <div className="max-w-[1140px] mx-auto px-5 sm:px-6">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#10131a] dark:text-white leading-[1.1] mb-3 max-w-[22ch]">
              From scattered files to one clear screen
            </h2>
            <p className="font-sans text-base sm:text-lg text-[#596070] dark:text-slate-300 leading-relaxed max-w-[58ch] mb-9">
              Most finance teams run on Excel sheets, WhatsApp chats and memory. Here is what changes.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 rounded-3xl overflow-hidden border border-[#e7e9f0] dark:border-slate-800 shadow-sm">
              {/* Today Card */}
              <div className="p-8 sm:p-10 bg-[#f6f6f8] dark:bg-[#0c101d] border-b md:border-b-0 md:border-r border-[#e7e9f0] dark:border-white/10">
                <h3 className="font-display text-2xl font-bold text-[#10131a] dark:text-white mb-4">
                  Today
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 pt-3 border-t border-black/10 dark:border-white/10 text-[15.5px] text-[#596070] dark:text-slate-400">
                    <X size={18} className="text-[#c0392b] shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>Loan files hidden in Excel sheets</span>
                  </li>
                  <li className="flex items-start gap-3 pt-3 border-t border-black/10 dark:border-white/10 text-[15.5px] text-[#596070] dark:text-slate-400">
                    <X size={18} className="text-[#c0392b] shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>Chasing clients for PAN and ITR copies</span>
                  </li>
                  <li className="flex items-start gap-3 pt-3 border-t border-black/10 dark:border-white/10 text-[15.5px] text-[#596070] dark:text-slate-400">
                    <X size={18} className="text-[#c0392b] shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>"Which bank is this file with?"</span>
                  </li>
                  <li className="flex items-start gap-3 pt-3 border-t border-black/10 dark:border-white/10 text-[15.5px] text-[#596070] dark:text-slate-400">
                    <X size={18} className="text-[#c0392b] shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>EMIs quoted by hand, one by one</span>
                  </li>
                </ul>
              </div>

              {/* With WrotX Software Card */}
              <div className="p-8 sm:p-10 bg-[#fffbe0] dark:bg-[#111625]">
                <h3 className="font-display text-2xl font-bold text-[#10131a] dark:text-white mb-4">
                  With WrotX software
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 pt-3 border-t border-black/10 dark:border-white/10 text-[15.5px] text-[#10131a] dark:text-slate-200">
                    <Check size={18} className="text-[#12805c] shrink-0 mt-0.5" strokeWidth={3} />
                    <span>Every loan file visible on one screen</span>
                  </li>
                  <li className="flex items-start gap-3 pt-3 border-t border-black/10 dark:border-white/10 text-[15.5px] text-[#10131a] dark:text-slate-200">
                    <Check size={18} className="text-[#12805c] shrink-0 mt-0.5" strokeWidth={3} />
                    <span>WhatsApp reminders go out by themselves</span>
                  </li>
                  <li className="flex items-start gap-3 pt-3 border-t border-black/10 dark:border-white/10 text-[15.5px] text-[#10131a] dark:text-slate-200">
                    <Check size={18} className="text-[#12805c] shrink-0 mt-0.5" strokeWidth={3} />
                    <span>Bank-wise status, always up to date</span>
                  </li>
                  <li className="flex items-start gap-3 pt-3 border-t border-black/10 dark:border-white/10 text-[15.5px] text-[#10131a] dark:text-slate-200">
                    <Check size={18} className="text-[#12805c] shrink-0 mt-0.5" strokeWidth={3} />
                    <span>Clients calculate their own EMI online</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            4. BUSINESS TYPES INTERACTIVE SHOWCASE (#kinds)
           ========================================================= */}
        <section id="kinds" className="py-16 sm:py-20 border-t border-[#e7e9f0] dark:border-slate-800">
          <div className="max-w-[1140px] mx-auto px-5 sm:px-6">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#10131a] dark:text-white leading-[1.1] mb-3 max-w-[24ch]">
              Loan tracking and client software for every finance team
            </h2>
            <p className="font-sans text-base sm:text-lg text-[#596070] dark:text-slate-300 leading-relaxed max-w-[58ch] mb-10">
              Pick your kind of business to see what we build for it.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.4fr] gap-8 lg:gap-12 items-start">
              {/* Tab Buttons (Left) */}
              <div className="flex flex-col gap-1 w-full" role="tablist">
                {BUSINESS_TABS.map((tab, idx) => {
                  const isActive = activeTab === idx;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(idx)}
                      style={
                        isActive
                          ? {
                            background: 'linear-gradient(90deg, rgba(255, 224, 27, 0.3) 0%, rgba(255, 224, 27, 0) 100%)',
                          }
                          : {
                            background: 'transparent',
                          }
                      }
                      className={`text-left font-display font-bold text-lg sm:text-xl tracking-tight px-4 sm:px-4.5 py-3 sm:py-3.5 border-l-4 transition-all duration-200 cursor-pointer ${isActive
                        ? 'border-[#e8590c] text-[#10131a] dark:text-white'
                        : 'border-[#e7e9f0] dark:border-slate-800 text-[#596070] dark:text-slate-400 hover:text-[#10131a] dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700'
                        }`}
                    >
                      {tab.navLabel}
                    </button>
                  );
                })}
              </div>

              {/* Active Tab Content (Right) */}
              <div className="space-y-6">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#10131a] dark:text-white mb-2">
                    {BUSINESS_TABS[activeTab].title}
                  </h3>
                  <p className="font-sans text-base text-[#596070] dark:text-slate-300 leading-relaxed max-w-[56ch]">
                    {BUSINESS_TABS[activeTab].description}
                  </p>
                </div>

                {/* Feature Tags */}
                <div className="flex flex-wrap gap-2.5">
                  {BUSINESS_TABS[activeTab].pills.map((pill, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-white dark:bg-slate-800 text-[#10131a] dark:text-slate-200 border border-[#e7e9f0] dark:border-slate-700 shadow-sm"
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                {/* Status Table Box */}
                <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-[18px] border border-[#e7e9f0] dark:border-slate-800 shadow-sm overflow-hidden divide-y divide-[#e7e9f0] dark:divide-slate-800">
                  {BUSINESS_TABS[activeTab].rows.map((row, i) => (
                    <div
                      key={i}
                      className="grid grid-cols-[1.4fr_1fr_auto] gap-2.5 items-center px-4 sm:px-5 py-3.5 text-sm"
                    >
                      <div>
                        <div className="font-semibold text-[#10131a] dark:text-white">{row.client}</div>
                        <small className="block text-xs text-[#596070] dark:text-slate-400">{row.sub}</small>
                      </div>
                      <div className="text-xs sm:text-sm text-[#596070] dark:text-slate-300 font-medium">
                        {row.bank}
                      </div>
                      <div>
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${row.statusColor}`}>
                          {row.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            5. STEP-BY-STEP WORKFLOW JOURNEY (.jr)
           ========================================================= */}
        <section className="py-20 sm:py-24 bg-[#faf8f3] dark:bg-slate-900/40 border-y border-[#e7e9f0] dark:border-slate-800">
          <div className="max-w-[1140px] mx-auto px-5 sm:px-6">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#10131a] dark:text-white leading-[1.1] mb-3 max-w-[24ch]">
              Follow one loan file from enquiry to payout
            </h2>
            <p className="font-sans text-base sm:text-lg text-[#596070] dark:text-slate-300 leading-relaxed max-w-[58ch] mb-12">
              This is how the software works in daily life.
            </p>

            <div className="space-y-14 sm:space-y-16">
              {/* Row 01: The enquiry arrives */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 items-center pt-8 border-t border-[#e7e9f0] dark:border-slate-800">
                <div className="space-y-2">
                  <span className="font-display font-extrabold text-base text-[#e8590c]">01</span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#10131a] dark:text-white">
                    The enquiry arrives
                  </h3>
                  <p className="font-sans text-base text-[#596070] dark:text-slate-300 leading-relaxed">
                    A client fills a short form on your website. It appears on your screen with their name, loan type and amount. No missed leads.
                  </p>
                </div>
                <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-2xl p-5 border border-[#e7e9f0] dark:border-slate-700 shadow-sm text-sm space-y-2.5">
                  <div className="flex justify-between py-2 border-b border-[#e7e9f0] dark:border-slate-700">
                    <span className="font-medium text-[#10131a] dark:text-white">✓ Name</span>
                    <span className="text-[#596070] dark:text-slate-300">Priya Nair</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#e7e9f0] dark:border-slate-700">
                    <span className="font-medium text-[#10131a] dark:text-white">✓ Loan type</span>
                    <span className="text-[#596070] dark:text-slate-300">Home loan</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#e7e9f0] dark:border-slate-700">
                    <span className="font-medium text-[#10131a] dark:text-white">✓ Amount</span>
                    <span className="text-[#596070] dark:text-slate-300">₹48 lakh</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-semibold text-[#10131a] dark:text-white">Status</span>
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#fde9dc] text-[#e8590c] dark:bg-orange-950/60 dark:text-orange-400">
                      New enquiry
                    </span>
                  </div>
                </div>
              </div>

              {/* Row 02: Documents come in on WhatsApp (Reversed) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 items-center pt-8 border-t border-[#e7e9f0] dark:border-slate-800">
                <div className="md:order-2 space-y-2">
                  <span className="font-display font-extrabold text-base text-[#e8590c]">02</span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#10131a] dark:text-white">
                    Documents come in on WhatsApp
                  </h3>
                  <p className="font-sans text-base text-[#596070] dark:text-slate-300 leading-relaxed">
                    The client gets a polite reminder for every missing paper. When it arrives, it is ticked off the checklist.
                  </p>
                </div>
                <div className="md:order-1 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-2xl p-5 border border-[#e7e9f0] dark:border-slate-700 shadow-sm text-sm space-y-3">
                  <div className="max-w-[86%] p-3 rounded-2xl rounded-bl-sm bg-white dark:bg-slate-700 border border-[#e7e9f0] dark:border-slate-600 text-xs sm:text-sm">
                    Hi Priya, please share your ITR copy 🙏
                  </div>
                  <div className="max-w-[86%] p-3 rounded-2xl rounded-br-sm bg-[#dcf7e8] dark:bg-emerald-950/70 border border-[#bfe9d2] dark:border-emerald-800 text-xs sm:text-sm text-[#12805c] dark:text-emerald-300 ml-auto">
                    Sent!
                  </div>
                  <div className="pt-2 space-y-2 border-t border-[#e7e9f0] dark:border-slate-700 text-xs sm:text-sm">
                    <div className="flex justify-between">
                      <span className="font-medium text-[#10131a] dark:text-white">✓ PAN card</span>
                      <span className="text-[#12805c] dark:text-emerald-400 font-semibold">Received</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-[#10131a] dark:text-white">✓ Bank statement</span>
                      <span className="text-[#12805c] dark:text-emerald-400 font-semibold">Received</span>
                    </div>
                    <div className="flex justify-between text-[#596070] dark:text-slate-400">
                      <span>○ ITR copy</span>
                      <span>Waiting</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <div className="h-2 rounded-full bg-[#eceef4] dark:bg-slate-700 overflow-hidden">
                      <div className="h-full bg-[#12805c] rounded-full" style={{ width: '80%' }} />
                    </div>
                    <small className="block text-xs text-[#596070] dark:text-slate-400 mt-1.5 font-medium">
                      4 of 5 documents done
                    </small>
                  </div>
                </div>
              </div>

              {/* Row 03: Track every bank in one place */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 items-center pt-8 border-t border-[#e7e9f0] dark:border-slate-800">
                <div className="space-y-2">
                  <span className="font-display font-extrabold text-base text-[#e8590c]">03</span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#10131a] dark:text-white">
                    Track every bank in one place
                  </h3>
                  <p className="font-sans text-base text-[#596070] dark:text-slate-300 leading-relaxed">
                    See which bank holds which file, and what stage it is at. Your whole team sees the same truth.
                  </p>
                </div>
                <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-2xl p-5 border border-[#e7e9f0] dark:border-slate-700 shadow-sm text-sm space-y-3">
                  <div className="grid grid-cols-[80px_1fr_auto] gap-3 items-center py-2">
                    <span className="font-medium text-xs sm:text-sm text-[#10131a] dark:text-white">HDFC Bank</span>
                    <div className="h-2.5 bg-[#eceef4] dark:bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-[#5b4bff] rounded-full" style={{ width: '100%' }} />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#e3f4ed] text-[#12805c] dark:bg-emerald-950/60 dark:text-emerald-400">
                      Sanctioned
                    </span>
                  </div>
                  <div className="grid grid-cols-[80px_1fr_auto] gap-3 items-center py-2">
                    <span className="font-medium text-xs sm:text-sm text-[#10131a] dark:text-white">SBI</span>
                    <div className="h-2.5 bg-[#eceef4] dark:bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-[#5b4bff] rounded-full" style={{ width: '60%' }} />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#e6edfc] text-[#2b5fd9] dark:bg-blue-950/60 dark:text-blue-400">
                      Reviewing
                    </span>
                  </div>
                  <div className="grid grid-cols-[80px_1fr_auto] gap-3 items-center py-2">
                    <span className="font-medium text-xs sm:text-sm text-[#10131a] dark:text-white">Axis Bank</span>
                    <div className="h-2.5 bg-[#eceef4] dark:bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-[#5b4bff] rounded-full" style={{ width: '25%' }} />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#fbf0da] text-[#a8680a] dark:bg-amber-950/60 dark:text-amber-400">
                      Submitted
                    </span>
                  </div>
                </div>
              </div>

              {/* Row 04: Sanction, EMI and reports (Reversed) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 items-center pt-8 border-t border-[#e7e9f0] dark:border-slate-800">
                <div className="md:order-2 space-y-2">
                  <span className="font-display font-extrabold text-base text-[#e8590c]">04</span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#10131a] dark:text-white">
                    Sanction, EMI and reports
                  </h3>
                  <p className="font-sans text-base text-[#596070] dark:text-slate-300 leading-relaxed">
                    Tell the client the good news instantly. Send EMI reminders before every due date. Export reports for Tally in one click.
                  </p>
                </div>
                <div className="md:order-1 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-2xl p-5 border border-[#e7e9f0] dark:border-slate-700 shadow-sm text-sm space-y-3">
                  <div className="p-3.5 rounded-xl bg-white dark:bg-slate-700 border border-[#e7e9f0] dark:border-slate-600 text-xs sm:text-sm text-[#10131a] dark:text-white font-medium">
                    🎉 Your home loan is sanctioned!
                  </div>
                  <div className="p-3.5 rounded-xl bg-white dark:bg-slate-700 border border-[#e7e9f0] dark:border-slate-600 text-xs sm:text-sm text-[#596070] dark:text-slate-300">
                    Your EMI of ₹21,300 is due on the 5th.
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-[#e7e9f0] dark:border-slate-700 text-xs sm:text-sm">
                    <span className="font-semibold text-[#10131a] dark:text-white">Monthly report</span>
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#e6edfc] text-[#2b5fd9] dark:bg-blue-950/60 dark:text-blue-400">
                      Ready for Tally
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            6. INTERACTIVE EMI CALCULATOR
           ========================================================= */}
        <section className="py-20 sm:py-24">
          <div className="max-w-[1140px] mx-auto px-5 sm:px-6">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#10131a] dark:text-white leading-[1.1] mb-3 max-w-[24ch]">
              Try the EMI calculator your clients will use
            </h2>
            <p className="font-sans text-base sm:text-lg text-[#596070] dark:text-slate-300 leading-relaxed max-w-[58ch] mb-10">
              It sits on your website, matches your loan products, and sends every enquiry straight to you.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 rounded-[26px] overflow-hidden border border-[#e7e9f0] dark:border-slate-800 shadow-md">
              {/* Sliders Input Panel */}
              <div className="p-8 sm:p-10 bg-white dark:bg-slate-900 space-y-6">
                <div>
                  <div className="flex justify-between text-sm text-[#596070] dark:text-slate-400 mb-2">
                    <span>Loan amount</span>
                    <b className="text-[#10131a] dark:text-white font-display text-base font-bold">
                      {formatINR(loanAmount)}
                    </b>
                  </div>
                  <input
                    type="range"
                    min="100000"
                    max="10000000"
                    step="50000"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    aria-label="Loan amount"
                    className="w-full accent-[#5b4bff] h-2 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm text-[#596070] dark:text-slate-400 mb-2">
                    <span>Interest rate</span>
                    <b className="text-[#10131a] dark:text-white font-display text-base font-bold">
                      {interestRate}%
                    </b>
                  </div>
                  <input
                    type="range"
                    min="6"
                    max="20"
                    step="0.1"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    aria-label="Interest rate"
                    className="w-full accent-[#5b4bff] h-2 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm text-[#596070] dark:text-slate-400 mb-2">
                    <span>Loan period</span>
                    <b className="text-[#10131a] dark:text-white font-display text-base font-bold">
                      {loanPeriod} years
                    </b>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="30"
                    step="1"
                    value={loanPeriod}
                    onChange={(e) => setLoanPeriod(Number(e.target.value))}
                    aria-label="Loan period in years"
                    className="w-full accent-[#5b4bff] h-2 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
                  />
                </div>
              </div>

              {/* Output Panel (Yellow Box) */}
              <div className="p-8 sm:p-10 bg-[#ffe01b] text-[#10131a] flex flex-col justify-center">
                <p className="text-sm font-semibold text-[#4b4300] uppercase tracking-wider mb-1">
                  Your monthly EMI
                </p>
                <div className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[56px] tracking-tight leading-none text-[#10131a] mb-4">
                  {formatINR(monthlyEmi)}
                </div>

                {/* Proportion Bar */}
                <div className="h-2.5 rounded-full bg-white/70 overflow-hidden mb-2">
                  <div
                    className="h-full bg-[#10131a] rounded-full transition-all duration-300"
                    style={{ width: `${principalRatio}%` }}
                  />
                </div>

                <p className="text-sm font-semibold text-[#4b4300]">
                  Loan {formatINR(loanAmount)} · Interest {formatINR(totalInterest)}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            7. TRUST & SECURITY SECTION (.tr)
           ========================================================= */}
        <section className="py-14 sm:py-18">
          <div className="max-w-[1140px] mx-auto px-5 sm:px-6">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#10131a] dark:text-white leading-[1.1] mb-3 max-w-[24ch]">
              Your clients' documents stay private
            </h2>
            <p className="font-sans text-base sm:text-lg text-[#596070] dark:text-slate-300 leading-relaxed max-w-[58ch] mb-10">
              Finance work is full of sensitive papers. Our software makes sure only the right people see them.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              <div className="border-t-4 border-[#10131a] dark:border-white pt-4">
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#10131a] dark:text-white mb-2">
                  Each person sees their own clients
                </h3>
                <p className="font-sans text-sm text-[#596070] dark:text-slate-300 leading-relaxed">
                  Branch staff, agents and advisors each get a personal login.
                </p>
              </div>

              <div className="border-t-4 border-[#10131a] dark:border-white pt-4">
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#10131a] dark:text-white mb-2">
                  A record of every change
                </h3>
                <p className="font-sans text-sm text-[#596070] dark:text-slate-300 leading-relaxed">
                  See who updated a loan, and exactly when.
                </p>
              </div>

              <div className="border-t-4 border-[#10131a] dark:border-white pt-4">
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#10131a] dark:text-white mb-2">
                  Stored in your own account
                </h3>
                <p className="font-sans text-sm text-[#596070] dark:text-slate-300 leading-relaxed">
                  Your data belongs to you. We never hold it hostage.
                </p>
              </div>

              <div className="border-t-4 border-[#10131a] dark:border-white pt-4">
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#10131a] dark:text-white mb-2">
                  You own the software
                </h3>
                <p className="font-sans text-sm text-[#596070] dark:text-slate-300 leading-relaxed">
                  100% yours, with no monthly fee to keep using it.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            8. TIMELINE: READY IN 2 TO 3 WEEKS (.st)
           ========================================================= */}
        <section className="py-20 sm:py-24 bg-[#faf8f3] dark:bg-slate-900/40 border-y border-[#e7e9f0] dark:border-slate-800">
          <div className="max-w-[1140px] mx-auto px-5 sm:px-6">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#10131a] dark:text-white leading-[1.1] mb-12">
              Ready to use in 2 to 3 weeks
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
              {/* Step 1 */}
              <div className="relative space-y-3">
                <div className="w-8 h-8 rounded-full bg-[#ffe01b] border-2 border-[#10131a] flex items-center justify-center font-display font-black text-sm text-[#10131a] shadow-sm">
                  1
                </div>
                <h3 className="font-display text-xl font-extrabold text-[#10131a] dark:text-white">
                  Understand
                </h3>
                <p className="font-sans text-sm text-[#596070] dark:text-slate-300 leading-relaxed">
                  We learn who does what in your team and how a loan file moves.
                </p>
              </div>

              {/* Step 2 */}
              <div className="relative space-y-3">
                <div className="w-8 h-8 rounded-full bg-[#ffe01b] border-2 border-[#10131a] flex items-center justify-center font-display font-black text-sm text-[#10131a] shadow-sm">
                  2
                </div>
                <h3 className="font-display text-xl font-extrabold text-[#10131a] dark:text-white">
                  Secure
                </h3>
                <p className="font-sans text-sm text-[#596070] dark:text-slate-300 leading-relaxed">
                  We decide who sees what and set up your private account.
                </p>
              </div>

              {/* Step 3 */}
              <div className="relative space-y-3">
                <div className="w-8 h-8 rounded-full bg-[#ffe01b] border-2 border-[#10131a] flex items-center justify-center font-display font-black text-sm text-[#10131a] shadow-sm">
                  3
                </div>
                <h3 className="font-display text-xl font-extrabold text-[#10131a] dark:text-white">
                  Build
                </h3>
                <p className="font-sans text-sm text-[#596070] dark:text-slate-300 leading-relaxed">
                  Every week you see a working demo of your calculators and forms.
                </p>
              </div>

              {/* Step 4 */}
              <div className="relative space-y-3">
                <div className="w-8 h-8 rounded-full bg-[#ffe01b] border-2 border-[#10131a] flex items-center justify-center font-display font-black text-sm text-[#10131a] shadow-sm">
                  4
                </div>
                <h3 className="font-display text-xl font-extrabold text-[#10131a] dark:text-white">
                  Hand over
                </h3>
                <p className="font-sans text-sm text-[#596070] dark:text-slate-300 leading-relaxed">
                  We train your staff and support you free for 60 days.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            9. PRICING SECTION (#price)
           ========================================================= */}
        <section id="price" className="py-20 sm:py-24">
          <div className="max-w-[1140px] mx-auto px-5 sm:px-6">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#10131a] dark:text-white leading-[1.1] mb-8">
              Simple prices for finance software in India
            </h2>

            <div className="divide-y divide-[#e7e9f0] dark:divide-slate-800 border-y border-[#e7e9f0] dark:border-slate-800">
              {/* Plan 1 */}
              <button
                type="button"
                onClick={() => openPreviewModal('website')}
                className="w-full text-left grid grid-cols-1 sm:grid-cols-[1fr_auto_auto] gap-4 sm:gap-6 items-center py-6 px-3 hover:bg-[#fffbe0] dark:hover:bg-amber-950/20 transition-colors group cursor-pointer"
              >
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#10131a] dark:text-white group-hover:text-[#e8590c] transition-colors">
                    Financial advisory website
                  </h3>
                  <p className="font-sans text-sm sm:text-base text-[#596070] dark:text-slate-400">
                    A clean, trusted website with EMI and SIP calculators.
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <small className="block text-xs text-[#596070] dark:text-slate-400">from</small>
                  <span className="font-display font-extrabold text-2xl sm:text-3xl text-[#10131a] dark:text-white">
                    ₹6,999
                  </span>
                </div>
                <span className="hidden sm:inline-block text-xl text-[#596070] group-hover:translate-x-1 transition-transform">
                  <ArrowRight size={22} />
                </span>
              </button>

              {/* Plan 2 */}
              <button
                type="button"
                onClick={() => openPreviewModal('website')}
                className="w-full text-left grid grid-cols-1 sm:grid-cols-[1fr_auto_auto] gap-4 sm:gap-6 items-center py-6 px-3 hover:bg-[#fffbe0] dark:hover:bg-amber-950/20 transition-colors group cursor-pointer"
              >
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#10131a] dark:text-white group-hover:text-[#e8590c] transition-colors">
                    Loan and client tracking system
                  </h3>
                  <p className="font-sans text-sm sm:text-base text-[#596070] dark:text-slate-400">
                    Staff logins, document checklists and a record of every change.
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <small className="block text-xs text-[#596070] dark:text-slate-400">from</small>
                  <span className="font-display font-extrabold text-2xl sm:text-3xl text-[#10131a] dark:text-white">
                    ₹14,999
                  </span>
                </div>
                <span className="hidden sm:inline-block text-xl text-[#596070] group-hover:translate-x-1 transition-transform">
                  <ArrowRight size={22} />
                </span>
              </button>

              {/* Plan 3 */}
              <button
                type="button"
                onClick={() => openPreviewModal('website')}
                className="w-full text-left grid grid-cols-1 sm:grid-cols-[1fr_auto_auto] gap-4 sm:gap-6 items-center py-6 px-3 hover:bg-[#fffbe0] dark:hover:bg-amber-950/20 transition-colors group cursor-pointer"
              >
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#10131a] dark:text-white group-hover:text-[#e8590c] transition-colors">
                    Smart client onboarding on WhatsApp
                  </h3>
                  <p className="font-sans text-sm sm:text-base text-[#596070] dark:text-slate-400">
                    Automatic KYC document collection and reminders.
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <small className="block text-xs text-[#596070] dark:text-slate-400">from</small>
                  <span className="font-display font-extrabold text-2xl sm:text-3xl text-[#10131a] dark:text-white">
                    ₹19,999
                  </span>
                </div>
                <span className="hidden sm:inline-block text-xl text-[#596070] group-hover:translate-x-1 transition-transform">
                  <ArrowRight size={22} />
                </span>
              </button>
            </div>

            <p className="font-sans text-sm text-[#596070] dark:text-slate-400 mt-5">
              Every project includes full ownership of the software and 60 days of free support.
            </p>
          </div>
        </section>

        {/* =========================================================
            10. FAQ SECTION (Preserving exact FAQ content)
           ========================================================= */}
        <section className="py-16 sm:py-20 border-t border-[#e7e9f0] dark:border-slate-800">
          <div className="max-w-[820px] mx-auto px-5 sm:px-6">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#10131a] dark:text-white leading-[1.1] mb-8">
              Questions finance teams ask us
            </h2>

            <div className="divide-y divide-[#e7e9f0] dark:divide-slate-800 border-y border-[#e7e9f0] dark:border-slate-800">
              {page.faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={index} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full flex items-center justify-between gap-4 text-left font-display font-bold text-lg sm:text-xl text-[#10131a] dark:text-white cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span>{faq.question}</span>
                      <span className="text-[#e8590c] shrink-0 text-xl font-bold">
                        {isOpen ? <Minus size={20} strokeWidth={2.5} /> : <Plus size={20} strokeWidth={2.5} />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="mt-3 font-sans text-sm sm:text-base text-[#596070] dark:text-slate-300 leading-relaxed max-w-[64ch]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================
            11. FINAL BOTTOM CTA BANNER (.end)
           ========================================================= */}
        <div id="end" className="max-w-[1140px] mx-auto px-5 sm:px-6 pt-10 pb-16">
          <div className="rounded-[30px] p-10 sm:p-16 text-center bg-[#ffe01b] border-2 border-[#10131a] shadow-[8px_8px_0px_#5b4bff]">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#10131a] leading-tight mb-3 max-w-[20ch] mx-auto">
              See your own software before you pay
            </h2>
            <p className="font-sans text-base sm:text-lg text-[#4b4300] font-medium max-w-[50ch] mx-auto mb-8">
              Tell us how your team works today. We will send you a free preview.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => openPreviewModal('website')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-sans font-bold text-base text-[#10131a] bg-white hover:bg-slate-50 border-2 border-[#10131a] shadow-[4px_4px_0px_#10131a] transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Get free Preview</span>
              </button>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-sans font-bold text-base text-[#10131a] bg-[#1ff27a] hover:bg-[#1de071] border-2 border-[#10131a] shadow-[4px_4px_0px_#10131a] transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Contact Us</span>
                <ArrowRight size={18} strokeWidth={2.4} />
              </Link>
            </div>
          </div>
        </div>

      </div>
    </>
  );
};
