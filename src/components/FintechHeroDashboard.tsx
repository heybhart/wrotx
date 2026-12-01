import React, { useState } from 'react';
import {
  Search,
  Bell,
  Eye,
  EyeOff,
  Copy,
  Check,
  Upload,
  Download,
  MoreHorizontal,
  ShoppingBag,
  Sparkles,
  Receipt,
  Star,
  Ticket,
  ArrowUpRight,
  X,
} from 'lucide-react';

export const FintechHeroDashboard: React.FC = () => {
  const [currency, setCurrency] = useState<'USD' | 'INR'>('INR');
  const [hideBalance, setHideBalance] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [activeNav, setActiveNav] = useState<string>('Overview');
  const [asivestStatus, setAsivestStatus] = useState<'pending' | 'confirmed' | 'dismissed'>('pending');

  const handleCopy = () => {
    navigator.clipboard?.writeText('90340222748');
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const getBalanceDisplay = () => {
    if (hideBalance) return '••••••••';
    if (currency === 'INR') return '₹76,40,250.00';
    return '$92,142.10';
  };

  return (
    <div className="w-full max-w-[490px] mx-auto select-none">
      {/* Liquid Glass Outer Shell with Complete Dark Mode UI Background */}
      <div className="relative rounded-[24px] sm:rounded-[28px] p-2.5 sm:p-3.5 bg-[radial-gradient(120%_120%_at_50%_0%,rgba(255,255,255,0.92)_0%,rgba(246,248,252,0.82)_100%)] dark:bg-[radial-gradient(120%_120%_at_50%_0%,#0f1422_0%,#060810_100%)] backdrop-blur-2xl border border-white/90 dark:border-white/10 shadow-[0_20px_45px_-12px_rgba(20,30,60,0.12),inset_0_1px_2px_rgba(255,255,255,0.95)] dark:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.85),inset_0_1px_1px_rgba(255,255,255,0.06)] transition-all duration-300">
        {/* Ambient Specular Refraction Glows */}
        <div className="pointer-events-none absolute -top-6 -right-6 w-36 h-36 rounded-full bg-[#9ef04d]/22 dark:bg-[#9ef04d]/10 blur-3xl transform-gpu" />
        <div className="pointer-events-none absolute -bottom-8 -left-8 w-40 h-40 rounded-full bg-[#38bdf8]/18 dark:bg-[#38bdf8]/08 blur-3xl transform-gpu" />

        {/* 1. TOP HEADER BAR */}
        <div className="relative z-10 flex items-center justify-between gap-1.5 pb-2.5 sm:pb-3 border-b border-slate-200/60 dark:border-white/10">
          {/* User Profile */}
          <div className="flex items-center gap-2">
            <div className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-full overflow-hidden border-2 border-white dark:border-slate-700 shadow-xs shrink-0 bg-slate-200">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80"
                alt="Siburian"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-400 to-rose-400 flex items-center justify-center text-white text-[11px] font-bold -z-10">
                S
              </div>
            </div>
            <span className="font-sans font-bold text-xs sm:text-[13px] text-slate-900 dark:text-white tracking-tight">
              Hello, Siburian
            </span>
          </div>

          {/* Navigation Pill Tabs */}
          <div className="hidden sm:flex items-center bg-white/70 dark:bg-[#121826] backdrop-blur-md p-0.5 rounded-full border border-white/90 dark:border-white/10 shadow-xs text-[11px] font-semibold">
            {['Overview', 'Wealth', 'Cards', 'Tools'].map((item) => {
              const isActive = activeNav === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setActiveNav(item)}
                  className={`px-2.5 py-0.5 rounded-full transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#9ef04d] text-slate-900 font-bold shadow-2xs'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/80 dark:bg-[#121826] backdrop-blur-md border border-white/90 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white shadow-2xs cursor-pointer transition-transform active:scale-95"
              aria-label="Search"
            >
              <Search size={12} strokeWidth={2.4} />
            </button>

            <button
              type="button"
              className="relative flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-white/80 dark:bg-[#121826] backdrop-blur-md border border-white/90 dark:border-white/10 text-slate-700 dark:text-slate-200 shadow-2xs cursor-pointer hover:bg-white dark:hover:bg-[#1a2336]"
              aria-label="Notifications"
            >
              <div className="relative">
                <Bell size={11} strokeWidth={2.4} />
                <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-red-500" />
              </div>
              <span className="text-[10px] font-bold font-mono">24</span>
            </button>
          </div>
        </div>

        {/* 2. TOP ROW CARDS (Balance + Rewards) */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-[1.42fr_1fr] gap-2 sm:gap-2.5 pt-2 sm:pt-2.5">
          {/* Card A: Active Balance Card */}
          <div className="relative rounded-[16px] p-2.5 sm:p-3 bg-white/90 dark:bg-[#0a0e17] backdrop-blur-md border border-white/95 dark:border-white/10 shadow-[0_6px_16px_-4px_rgba(20,30,60,0.06),inset_0_1px_1px_rgba(255,255,255,1)] dark:shadow-[0_6px_16px_-4px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.05)] flex flex-col justify-between">
            {/* Top row of Card A: Currency + Account Number */}
            <div className="flex items-center justify-between gap-1.5 mb-2">
              {/* Currency Selector Pill */}
              <div className="inline-flex items-center bg-slate-100 dark:bg-[#121826] p-0.5 rounded-full border border-slate-200/80 dark:border-white/10">
                {(['USD', 'INR'] as const).map((curr) => {
                  const isSel = currency === curr;
                  return (
                    <button
                      key={curr}
                      type="button"
                      onClick={() => setCurrency(curr)}
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold transition-all cursor-pointer ${
                        isSel
                          ? 'bg-white dark:bg-[#1d273d] text-slate-900 dark:text-white shadow-2xs'
                          : 'text-slate-400 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                      }`}
                    >
                      {curr === 'USD' && (
                        <svg className="w-3 h-2 rounded-2xs shrink-0" viewBox="0 0 640 480">
                          <path fill="#bd3d44" d="M0 0h640v480H0z" />
                          <path
                            stroke="#fff"
                            strokeWidth="37"
                            d="M0 55.4h640M0 129.2h640M0 203.1h640M0 276.9h640M0 350.8h640M0 424.6h640"
                          />
                          <path fill="#192f5d" d="M0 0h256v258.5H0z" />
                        </svg>
                      )}
                      {curr === 'INR' && (
                        <svg className="w-3 h-2 rounded-2xs shrink-0" viewBox="0 0 640 480">
                          <path fill="#ff9933" d="M0 0h640v160H0z" />
                          <path fill="#ffffff" d="M0 160h640v160H0z" />
                          <path fill="#138808" d="M0 320h640v160H0z" />
                          <circle cx="320" cy="240" r="40" fill="#000080" />
                          <circle cx="320" cy="240" r="32" fill="#ffffff" />
                          <circle cx="320" cy="240" r="14" fill="#000080" />
                        </svg>
                      )}
                      <span>{curr}</span>
                    </button>
                  );
                })}
              </div>

              {/* Account Number with Copy */}
              <div className="text-right">
                <span className="block text-[9px] text-slate-400 dark:text-slate-500 font-medium leading-none mb-0.5">
                  Account Number
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white cursor-pointer"
                  title="Copy account number"
                >
                  <span>90340222748</span>
                  {copied ? (
                    <Check size={10} className="text-emerald-500" />
                  ) : (
                    <Copy size={10} className="text-slate-400" />
                  )}
                </button>
              </div>
            </div>

            {/* Active Balance Amount */}
            <div className="my-0.5">
              <span className="block text-[10px] text-slate-400 dark:text-slate-500 font-medium mb-0.5">
                Active Balance
              </span>
              <div className="flex items-center gap-1.5">
                <span className="font-sans font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white tracking-tight">
                  {getBalanceDisplay()}
                </span>
                <button
                  type="button"
                  onClick={() => setHideBalance(!hideBalance)}
                  className="w-5 h-5 rounded-full hover:bg-slate-100 dark:hover:bg-[#141b2d] flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
                  aria-label="Toggle balance visibility"
                >
                  {hideBalance ? <EyeOff size={13} /> : <Eye size={13} />}
                </button>
              </div>
            </div>

            {/* Action Buttons Row */}
            <div className="relative flex items-center gap-1.5 mt-2.5 pt-0.5">
              <button
                type="button"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0d341a] hover:bg-[#082210] text-white text-[10px] font-semibold shadow-2xs cursor-pointer transition-transform active:scale-95"
              >
                <Upload size={11} strokeWidth={2.4} />
                <span>Transfer Balance</span>
              </button>

              <button
                type="button"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-white/10 text-slate-700 dark:text-slate-200 text-[10px] font-semibold hover:bg-slate-50 dark:hover:bg-[#192134] shadow-2xs cursor-pointer"
              >
                <Download size={11} strokeWidth={2.4} />
                <span>Request Balance</span>
              </button>

              <button
                type="button"
                className="w-6 h-6 rounded-full bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-white/10 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white cursor-pointer shadow-2xs"
                aria-label="More options"
              >
                <MoreHorizontal size={12} />
              </button>

              {/* Floating Quick Action Button (Lime Circle with ↗) */}
              <div className="absolute -right-1.5 -bottom-1.5 w-8 h-8 rounded-full bg-[#9ef04d] hover:bg-[#8ee43b] text-slate-900 flex items-center justify-center font-bold shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer border-2 border-white dark:border-[#0c101d]">
                <ArrowUpRight size={15} strokeWidth={2.6} />
              </div>
            </div>
          </div>

          {/* Card B: Your Rewards (Vibrant Lime Green Card) */}
          <div
            className="relative rounded-[16px] p-2.5 sm:p-3 text-slate-900 overflow-hidden shadow-[0_6px_16px_-4px_rgba(158,240,77,0.35),inset_0_1px_2px_rgba(255,255,255,0.7)] flex flex-col justify-between"
            style={{
              background:
                'linear-gradient(135deg, #a7f651 0%, #90eb33 50%, #76dd20 100%)',
            }}
          >
            {/* Liquid Glass Highlight Shine Overlay */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.5),transparent_65%)]" />

            {/* Background Sparkle Star Watermark */}
            <svg
              className="pointer-events-none absolute -right-3 -top-3 w-22 h-22 text-white/30"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
            </svg>

            {/* Header: Priority Badge + Menu */}
            <div className="relative z-10 flex items-center justify-between mb-1.5">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#0c2e17] text-[#9ef04d] text-[9px] font-extrabold tracking-wider uppercase shadow-2xs">
                <span>PRIORITY</span>
                <span className="text-[10px] leading-none">✦</span>
              </span>

              <button
                type="button"
                className="w-5 h-5 rounded-full bg-black/10 hover:bg-black/15 flex items-center justify-center text-slate-900 cursor-pointer"
                aria-label="Rewards menu"
              >
                <MoreHorizontal size={11} />
              </button>
            </div>

            {/* Rewards Amount */}
            <div className="relative z-10 my-0.5">
              <span className="block text-[10px] font-semibold text-[#1e5229] mb-0.5">
                Your Rewards
              </span>
              <div className="flex items-baseline flex-wrap gap-1">
                <span className="font-sans font-extrabold text-xl sm:text-[23px] text-[#0c2e17] tracking-tight leading-none">
                  $12,172.07
                </span>
                <span className="inline-block px-1.5 py-0.5 rounded-full bg-white/80 backdrop-blur-xs text-[#0c2e17] text-[8.5px] font-extrabold">
                  +40% this month
                </span>
              </div>
            </div>

            {/* Bottom 2 Widgets (Delibix Points + Voucher) */}
            <div className="relative z-10 grid grid-cols-2 gap-1.5 mt-2">
              {/* Delibix Points */}
              <div className="rounded-lg p-1.5 bg-white/55 backdrop-blur-md border border-white/70 shadow-2xs">
                <div className="flex items-center justify-between text-[9px] font-semibold text-[#1e5229] leading-none">
                  <span>Delibix Points</span>
                  <Eye size={9} className="text-[#1e5229]/70" />
                </div>
                <div className="flex items-center gap-1 font-bold text-[11px] text-[#0c2e17] mt-0.5">
                  <Star size={10} strokeWidth={2.4} fill="currentColor" />
                  <span>4,780</span>
                </div>
              </div>

              {/* Voucher */}
              <div className="rounded-lg p-1.5 bg-white/55 backdrop-blur-md border border-white/70 shadow-2xs">
                <div className="flex items-center justify-between text-[9px] font-semibold text-[#1e5229] leading-none">
                  <span>Voucher</span>
                  <Eye size={9} className="text-[#1e5229]/70" />
                </div>
                <div className="flex items-center gap-1 font-bold text-[11px] text-[#0c2e17] mt-0.5">
                  <Ticket size={10} strokeWidth={2.4} />
                  <span>124</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. BOTTOM ROW (Spending + Earning + Transactions) */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-2.5 pt-2 sm:pt-2.5">
          {/* Card 1: Spending */}
          <div className="rounded-[16px] p-2.5 bg-white/90 dark:bg-[#0a0e17] backdrop-blur-md border border-white/95 dark:border-white/10 shadow-[0_6px_16px_-4px_rgba(20,30,60,0.06),inset_0_1px_1px_rgba(255,255,255,1)] dark:shadow-[0_6px_16px_-4px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.05)] flex flex-col justify-between">
            {/* Top Bar */}
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1 text-[11px] font-bold text-slate-900 dark:text-white">
                <div className="w-4.5 h-4.5 rounded-full bg-slate-100 dark:bg-[#141b2d] flex items-center justify-center text-slate-700 dark:text-slate-300">
                  <ShoppingBag size={10} strokeWidth={2.4} />
                </div>
                <span>Spending</span>
              </div>
              <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-slate-100 dark:bg-[#141b2d] text-slate-600 dark:text-slate-300">
                April
              </span>
            </div>

            {/* Circular Gauge / Donut Ring */}
            <div className="flex flex-col items-center justify-center my-1">
              <div className="relative w-18 h-18 sm:w-20 sm:h-20 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  {/* Track circle */}
                  <circle
                    cx="50"
                    cy="50"
                    r="38"
                    className="text-slate-100 dark:text-[#182035] stroke-current"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  {/* Active Lime Progress Arc */}
                  <circle
                    cx="50"
                    cy="50"
                    r="38"
                    className="text-[#9ef04d] stroke-current"
                    strokeWidth="8"
                    strokeDasharray="238.7"
                    strokeDashoffset="138"
                    strokeLinecap="round"
                    fill="transparent"
                  />
                </svg>

                {/* Donut Center Numbers */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-sans font-extrabold text-xs sm:text-[13px] text-slate-900 dark:text-white leading-none">
                    $916.10
                  </span>
                  <span className="text-[9px] font-bold text-rose-500 mt-0.5">+12%</span>
                </div>
              </div>

              {/* Highlight Pill Banner */}
              <div className="w-full mt-1.5 py-0.5 px-1.5 rounded-full bg-slate-50 dark:bg-[#141b2d] border border-slate-100 dark:border-white/10 flex items-center justify-center gap-1 text-[9px] font-semibold text-slate-700 dark:text-slate-300">
                <Sparkles size={9} className="text-rose-500" />
                <span>
                  Rent spending is up <b className="text-rose-500 font-bold">8.4%</b>
                </span>
              </div>
            </div>

            {/* Spending Breakdown 2x2 */}
            <div className="grid grid-cols-2 gap-x-1 gap-y-0.5 text-[9px] text-slate-500 dark:text-slate-400 font-medium pt-1.5 border-t border-slate-100 dark:border-white/10">
              <div className="truncate">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#9ef04d] mr-0.5" />
                Rent <b className="text-slate-800 dark:text-slate-200 font-bold">$500</b>
              </div>
              <div className="truncate">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-sky-400 mr-0.5" />
                Trans. <b className="text-slate-800 dark:text-slate-200 font-bold">$217</b>
              </div>
              <div className="truncate">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400 mr-0.5" />
                Food <b className="text-slate-800 dark:text-slate-200 font-bold">$100</b>
              </div>
              <div className="truncate">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-purple-400 mr-0.5" />
                Ent. <b className="text-slate-800 dark:text-slate-200 font-bold">$100</b>
              </div>
            </div>
          </div>

          {/* Card 2: Earning */}
          <div className="rounded-[16px] p-2.5 bg-white/90 dark:bg-[#0a0e17] backdrop-blur-md border border-white/95 dark:border-white/10 shadow-[0_6px_16px_-4px_rgba(20,30,60,0.06),inset_0_1px_1px_rgba(255,255,255,1)] dark:shadow-[0_6px_16px_-4px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.05)] flex flex-col justify-between">
            {/* Top Bar with Target */}
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1 text-[11px] font-bold text-slate-900 dark:text-white">
                <div className="w-4.5 h-4.5 rounded-full bg-slate-100 dark:bg-[#141b2d] flex items-center justify-center text-slate-700 dark:text-slate-300">
                  <span className="text-[10px]">💰</span>
                </div>
                <span>Earning</span>
              </div>
              <div className="inline-flex items-center gap-1 px-1 py-0.2 rounded-sm text-[9px] font-bold text-slate-700 dark:text-slate-300 border-b-2 border-orange-500">
                <span>@ $8400</span>
              </div>
            </div>

            {/* Total Earning */}
            <div className="my-0.5">
              <span className="font-sans font-extrabold text-base sm:text-lg text-slate-900 dark:text-white tracking-tight leading-none block">
                $7,110.12
              </span>
              <span className="text-[9px] font-bold text-emerald-600 dark:text-emerald-400">
                +18% vs last month
              </span>
            </div>

            {/* Income Stream Bars */}
            <div className="space-y-1 pt-1 text-[9px]">
              {/* Investment */}
              <div>
                <div className="flex justify-between text-slate-500 dark:text-slate-400 font-medium mb-0.5">
                  <span>Investment</span>
                  <span className="font-bold text-slate-700 dark:text-slate-300">$2,000</span>
                </div>
                <div className="w-full h-1 bg-slate-100 dark:bg-[#141b2c] rounded-full overflow-hidden">
                  <div className="h-full bg-slate-300 dark:bg-slate-600 rounded-full" style={{ width: '28%' }} />
                </div>
              </div>

              {/* Salary (Featured with 51% badge) */}
              <div>
                <div className="flex justify-between text-slate-900 dark:text-white font-bold mb-0.5">
                  <span>Salary</span>
                  <span className="text-slate-900 dark:text-white">$4,000</span>
                </div>
                <div className="relative w-full h-1.5 bg-slate-100 dark:bg-[#141b2c] rounded-full flex items-center">
                  <div className="h-full bg-[#9ef04d] rounded-full" style={{ width: '51%' }} />
                  <span
                    className="absolute text-[7.5px] font-extrabold px-1 py-0.2 rounded-full bg-[#0c2e17] text-[#9ef04d] shadow-2xs"
                    style={{ left: '44%' }}
                  >
                    51%
                  </span>
                </div>
              </div>

              {/* Freelance */}
              <div>
                <div className="flex justify-between text-slate-500 dark:text-slate-400 font-medium mb-0.5">
                  <span>Freelance</span>
                  <span className="font-bold text-slate-700 dark:text-slate-300">$1,335</span>
                </div>
                <div className="w-full h-1 bg-slate-100 dark:bg-[#141b2c] rounded-full overflow-hidden">
                  <div className="h-full bg-slate-300 dark:bg-slate-600 rounded-full" style={{ width: '18%' }} />
                </div>
              </div>

              {/* Others */}
              <div>
                <div className="flex justify-between text-slate-500 dark:text-slate-400 font-medium mb-0.5">
                  <span>Others</span>
                  <span className="font-bold text-slate-700 dark:text-slate-300">$486</span>
                </div>
                <div className="w-full h-1 bg-slate-100 dark:bg-[#141b2c] rounded-full overflow-hidden">
                  <div className="h-full bg-slate-300 dark:bg-slate-600 rounded-full" style={{ width: '8%' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Transactions */}
          <div className="rounded-[16px] p-2.5 bg-white/90 dark:bg-[#0a0e17] backdrop-blur-md border border-white/95 dark:border-white/10 shadow-[0_6px_16px_-4px_rgba(20,30,60,0.06),inset_0_1px_1px_rgba(255,255,255,1)] dark:shadow-[0_6px_16px_-4px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.05)] flex flex-col justify-between">
            {/* Top Bar */}
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1 text-[11px] font-bold text-slate-900 dark:text-white">
                <div className="w-4.5 h-4.5 rounded-full bg-slate-100 dark:bg-[#141b2d] flex items-center justify-center text-slate-700 dark:text-slate-300">
                  <Receipt size={10} strokeWidth={2.4} />
                </div>
                <span>Transactions</span>
              </div>
              <button
                type="button"
                className="w-4.5 h-4.5 rounded-full hover:bg-slate-100 dark:hover:bg-[#141b2d] flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 cursor-pointer"
                aria-label="Transaction options"
              >
                <MoreHorizontal size={11} />
              </button>
            </div>

            {/* List of 4 Transactions */}
            <div className="space-y-1.5 text-[9.5px]">
              {/* Item 1: Asivest Subscriptions (Pending Confirmation Box) */}
              {asivestStatus !== 'dismissed' && (
                <div className="p-1 rounded-lg bg-slate-50 dark:bg-[#141b2d] border border-slate-200/70 dark:border-white/10 flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1 min-w-0">
                    <div className="w-5 h-5 rounded-full bg-slate-950 text-white flex items-center justify-center shrink-0">
                      <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 4L2 20h20L12 4zm0 5l5.5 9h-11L12 9z" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-slate-900 dark:text-white truncate leading-tight">
                        Asivest Subscriptions $300
                      </div>
                      <div
                        className={`text-[8.5px] font-semibold leading-none mt-0.5 ${
                          asivestStatus === 'confirmed' ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
                        }`}
                      >
                        {asivestStatus === 'confirmed' ? 'Confirmed ✓' : 'Payment confirmation'}
                      </div>
                    </div>
                  </div>

                  {asivestStatus === 'pending' ? (
                    <div className="flex items-center gap-0.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setAsivestStatus('confirmed')}
                        className="w-4.5 h-4.5 rounded-full bg-[#9ef04d] hover:bg-[#8ee43b] text-slate-950 flex items-center justify-center cursor-pointer shadow-2xs"
                        title="Confirm payment"
                      >
                        <Check size={9} strokeWidth={3} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setAsivestStatus('dismissed')}
                        className="w-4.5 h-4.5 rounded-full bg-slate-200 dark:bg-[#1e2842] text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white flex items-center justify-center cursor-pointer"
                        title="Dismiss"
                      >
                        <X size={8} strokeWidth={2.4} />
                      </button>
                    </div>
                  ) : (
                    <span className="text-[9px] font-bold text-emerald-600 dark:text-emerald-400 px-1 py-0.2 rounded-full bg-emerald-50 dark:bg-emerald-950/60">
                      Done
                    </span>
                  )}
                </div>
              )}

              {/* Item 2: Salary Payment (Meta) */}
              <div className="flex items-center justify-between gap-1 py-0.2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <div className="w-5 h-5 rounded-full bg-sky-50 dark:bg-sky-950/40 border border-sky-100 dark:border-sky-900/40 flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-[#0081fb]" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M16.96 5.86c-1.39 0-2.58.62-3.46 1.63-.88-1.01-2.07-1.63-3.46-1.63C6.72 5.86 4 8.58 4 11.93s2.72 6.07 6.04 6.07c1.39 0 2.58-.62 3.46-1.63.88 1.01 2.07 1.63 3.46 1.63 3.32 0 6.04-2.72 6.04-6.07s-2.72-6.07-6.04-6.07zm0 9.87c-2.11 0-3.82-1.7-3.82-3.8 0-2.11 1.71-3.8 3.82-3.8 2.11 0 3.82 1.7 3.82 3.8 0 2.1-1.71 3.8-3.82 3.8zm-9.92 0c-2.11 0-3.82-1.7-3.82-3.8 0-2.11 1.71-3.8 3.82-3.8 2.11 0 3.82 1.7 3.82 3.8 0 2.1-1.71 3.8-3.82 3.8z" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-slate-900 dark:text-white truncate">Salary Payment</div>
                    <div className="text-[8.5px] text-slate-400">Today, 09:00 AM</div>
                  </div>
                </div>
                <div className="font-mono font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
                  +$5,000.00
                </div>
              </div>

              {/* Item 3: Buy - Macbook Pro (Apple) */}
              <div className="flex items-center justify-between gap-1 py-0.2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <div className="w-5 h-5 rounded-full bg-slate-950 text-white flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.38c.62-.75 1.04-1.8 0.93-2.85-.9.04-1.99.6-2.64 1.35-.57.65-.99 1.68-.86 2.7 1 .08 2.03-.51 2.57-1.2" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-slate-900 dark:text-white truncate">Buy - Macbook Pro</div>
                    <div className="text-[8.5px] text-slate-400">Yesterday, 2:30 PM</div>
                  </div>
                </div>
                <div className="font-mono font-bold text-slate-900 dark:text-white shrink-0">
                  -$4,000.00
                </div>
              </div>

              {/* Item 4: Refund - Google Pay */}
              <div className="flex items-center justify-between gap-1 py-0.2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <div className="w-5 h-5 rounded-full bg-white dark:bg-[#121826] border border-slate-200 dark:border-white/10 flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-slate-900 dark:text-white truncate">Refund - Google Pay</div>
                    <div className="text-[8.5px] text-slate-400">Apr 1, 2026</div>
                  </div>
                </div>
                <div className="font-mono font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
                  +$120.00
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default FintechHeroDashboard;
