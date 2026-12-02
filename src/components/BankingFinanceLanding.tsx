import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHead } from './PageHead';
import { getServicePageMeta } from '../config/seo';
import { SITE_CONFIG } from '../config/site';
import type { ServicePageData } from '../data/servicePagesData';

interface BankingFinanceLandingProps {
  page: ServicePageData;
}

type CalcMode = 0 | 1;

interface CalcConfig {
  label: string;
  l1: string;
  s1: [number, number, number, number];
  s2: [number, number, number, number];
  s3: [number, number, number, number];
  rl: string;
  p1: string;
  p2: string;
}

const CALC_CONFIGS: [CalcConfig, CalcConfig] = [
  {
    label: 'Loan EMI',
    l1: 'Loan amount',
    s1: [100000, 10000000, 50000, 2500000],
    s2: [5, 18, 0.05, 8.75],
    s3: [1, 30, 1, 20],
    rl: 'Monthly EMI',
    p1: 'Principal amount',
    p2: 'Total interest',
  },
  {
    label: 'Fixed Deposit',
    l1: 'Deposit amount',
    s1: [10000, 10000000, 10000, 500000],
    s2: [3, 10, 0.05, 7.25],
    s3: [1, 10, 1, 3],
    rl: 'Maturity amount',
    p1: 'Amount deposited',
    p2: 'Interest earned',
  },
];

const HERO_SAMPLE_RATES = [
  { period: '1 year', regular: '7.00%', senior: '7.50%' },
  { period: '2 years', regular: '7.25%', senior: '7.75%' },
  { period: '3 years', regular: '7.40%', senior: '7.90%' },
  { period: '5 years', regular: '7.50%', senior: '8.00%' },
];

const RATE_PERIODS = ['1 year', '2 years', '3 years', '5 years'];

const PILLARS = [
  {
    num: 'I',
    title: 'Safe by default',
    desc: 'No risky add-ons and no third-party ad trackers. Every page uses a secure connection, with strict safety settings built in.',
  },
  {
    num: 'II',
    title: 'You own everything',
    desc: 'All website files, designs and your domain are handed to your bank’s IT or compliance team. No vendor lock-in and no recurring platform fees.',
  },
  {
    num: 'III',
    title: '60 days of free support',
    desc: 'Help with rate updates, circular uploads and staff training after your website goes live.',
  },
];

const SEGMENTS = [
  {
    num: '01',
    tag: 'Banking',
    title: 'Co-operative banks & credit societies',
    desc: 'A digital branch with daily deposit rate charts, loan scheme details, annual report downloads and tender notices. Includes a branch and ATM finder, and sections ready for your required disclosures.',
  },
  {
    num: '02',
    tag: 'Lending',
    title: 'NBFCs & loan agents (DSAs)',
    desc: 'Loan enquiry pages for home loans, business loans and loan against property, with an instant EMI calculator and a short form that pre-checks each applicant.',
  },
  {
    num: '03',
    tag: 'Wealth',
    title: 'Wealth managers & investment advisors',
    desc: 'Authoritative pages for mutual fund advice, portfolio management and retirement planning, with SIP and lump-sum calculators and your required disclaimers.',
  },
  {
    num: '04',
    tag: 'Advisory',
    title: 'Chartered accountants & tax consultants',
    desc: 'Professional websites with GST and tax calculators, clear service guides, a consultation calendar and a safe way for clients to send documents.',
  },
];

const PACKAGE_ITEMS = [
  'Loan EMI, SIP and fixed deposit calculators',
  'Mobile-friendly rate charts for FD, RD, gold loans and home loans',
  'Branch and ATM finder with map directions and branch phone numbers',
  'Sections for your citizen charter, KYC guidelines and audited annual reports',
  'Secure connection on every page and no third-party trackers',
  'Easy staff screen or sheet to update rates and notices',
  'All website files handed over, plus 60 days of free support',
];

const WEEK_TIMELINE = [
  {
    day: 'Day 1–2',
    title: 'Plan your schemes and disclosures',
    desc: 'We map your deposit schemes, loan products, required disclosures and branch list into a clear website structure.',
    pct: '25%',
    label: '25% complete',
  },
  {
    day: 'Day 3–4',
    title: 'Test the calculators and rate tables',
    desc: 'Your management tries the calculators, rate tables and enquiry forms on mobile and desktop before launch.',
    pct: '50%',
    label: '50% complete',
  },
  {
    day: 'Day 5–6',
    title: 'Safety checks and private forms',
    desc: 'We set up the secure connection and safety settings, and make sure customer enquiries go privately to the right person.',
    pct: '75%',
    label: '75% complete',
  },
  {
    day: 'Day 7',
    title: 'Launch and staff training',
    desc: 'Your website goes live. We train your staff on rate updates, hand over all files, and support you free for 60 days.',
    pct: '100%',
    label: 'Live',
  },
];

const FAQS = [
  {
    q: 'How much does a bank or finance website cost in Mumbai?',
    a: 'Banking and finance websites start from ₹6,999. The final price depends on the number of pages and modules such as calculators and rate charts, and you get a clear quote before we start.',
    defaultOpen: true,
  },
  {
    q: 'Can our staff update FD and loan interest rates without a developer?',
    a: 'Yes. We set up a simple staff screen or a sheet your branch officers can use to update daily FD, RD and loan rates, notices and circulars in seconds, with no coding.',
  },
  {
    q: 'Do we get full ownership of the website for our bank’s IT team?',
    a: 'Yes. We hand over all website files, designs and your domain to your IT or compliance team. There is no vendor lock-in and no recurring platform fee.',
  },
  {
    q: 'Are the calculators and forms compliant with RBI and SEBI guidelines?',
    a: 'We build the disclosure sections, disclaimers and notices that your compliance team provides, and your team approves the final wording before launch. Compliance rules differ by institution, so your own compliance officer should always review the content.',
  },
  {
    q: 'How fast can you launch a co-operative bank website?',
    a: 'Most finance websites go live in 1 week, with staff training and 60 days of free support after launch.',
  },
];

const RELATED_SERVICES = [
  {
    to: '/banking-fintech-solutions',
    title: 'Banking & FinTech Solutions',
    desc: 'Loan tracking and client software for finance teams',
  },
  {
    to: '/website-development-mumbai',
    title: 'Website Development Mumbai',
    desc: 'Fast business websites from first call to launch',
  },
  {
    to: '/whatsapp-automation',
    title: 'WhatsApp Automation',
    desc: 'Collect documents and send reminders automatically',
  },
  {
    to: '/portfolio',
    title: 'Portfolio & Live Demos',
    desc: 'Websites, AI agents and custom software',
  },
];

const formatInr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');

export const BankingFinanceLanding: React.FC<BankingFinanceLandingProps> = ({ page }) => {
  const meta = getServicePageMeta(page);

  // Loan EMI / Fixed Deposit Calculator state
  const [calcMode, setCalcMode] = useState<CalcMode>(0);
  const [amount, setAmount] = useState(CALC_CONFIGS[0].s1[3]);
  const [rate, setRate] = useState(CALC_CONFIGS[0].s2[3]);
  const [years, setYears] = useState(CALC_CONFIGS[0].s3[3]);

  const handleModeChange = (nextMode: CalcMode) => {
    const cfg = CALC_CONFIGS[nextMode];
    setCalcMode(nextMode);
    setAmount(cfg.s1[3]);
    setRate(cfg.s2[3]);
    setYears(cfg.s3[3]);
  };

  const cfg = CALC_CONFIGS[calcMode];
  const pPct = ((amount - cfg.s1[0]) / (cfg.s1[1] - cfg.s1[0])) * 100;
  const rPct = ((rate - cfg.s2[0]) / (cfg.s2[1] - cfg.s2[0])) * 100;
  const yPct = ((years - cfg.s3[0]) / (cfg.s3[1] - cfg.s3[0])) * 100;

  let mainVal = 0;
  let interestVal = 0;
  if (calcMode === 0) {
    const monthlyRate = rate / 1200;
    const months = years * 12;
    const emi =
      (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);
    mainVal = emi;
    interestVal = emi * months - amount;
  } else {
    const maturity = amount * Math.pow(1 + rate / 400, 4 * years);
    mainVal = maturity;
    interestVal = maturity - amount;
  }

  const share = amount + interestVal > 0 ? amount / (amount + interestVal) : 1;

  // Interactive Staff Rate Publisher state
  const [publishedRates, setPublishedRates] = useState([7.0, 7.25, 7.4, 7.5]);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [draftRate, setDraftRate] = useState(7.0);
  const [flashRow, setFlashRow] = useState<number | null>(null);
  const [flashSeq, setFlashSeq] = useState(0);
  const [statusMsg, setStatusMsg] = useState('Showing today’s rates');

  const handleSelectPeriod = (idx: number) => {
    setSelectedIdx(idx);
    setDraftRate(publishedRates[idx]);
  };

  const adjustRate = (delta: number) => {
    setDraftRate((prev) => Math.min(12, Math.max(3, Math.round((prev + delta) * 100) / 100)));
  };

  const handlePublishRate = () => {
    setPublishedRates((prev) => prev.map((r, i) => (i === selectedIdx ? draftRate : r)));
    setFlashRow(selectedIdx);
    setFlashSeq((s) => s + 1);
    setStatusMsg('✓ Updated just now');
  };

  return (
    <>
      <PageHead meta={meta} />
      <article className="bfw-page">
        <header className="bfw-hero">
          <div className="bfw-wrap">
            <div>
              <p className="bfw-crumb">
                <Link to="/">Home</Link> &rsaquo;{' '}
                <Link to="/website-development-mumbai">Services</Link> &rsaquo; Banking &amp; Finance
              </p>
              <span className="bfw-kk">Banking &amp; finance websites</span>
              <h1>
                Banking, NBFC &amp; Finance Website Development in <em>Mumbai</em>
              </h1>
              <p className="bfw-lead">
                Safe, trustworthy websites for co-operative banks, credit societies, NBFCs and
                financial advisors. Loan calculators, rate charts and disclosure pages, live in 1
                week.
              </p>
              <p style={{ marginTop: 30 }}>
                <Link className="bfw-btn" to="/contact?mode=preview">
                  Get free preview
                </Link>
              </p>
              <div className="bfw-facts">
                <div>
                  <b>From ₹6,999</b>starting price
                </div>
                <div>
                  <b>1 week</b>to go live
                </div>
                <div>
                  <b>60 days</b>free support
                </div>
              </div>
            </div>

            <div className="bfw-hv" aria-label="A bank website showing today's fixed deposit rates">
              <div className="bfw-arch">
                <div className="bfw-lk">
                  <svg viewBox="0 0 16 16" fill="none">
                    <rect x="3" y="7" width="10" height="7" rx="2" fill="var(--bfw-g)" />
                    <path
                      d="M5 7V5a3 3 0 0 1 6 0v2"
                      stroke="var(--bfw-g)"
                      strokeWidth="1.8"
                    />
                  </svg>
                  Secure connection
                </div>
                <h4>Fixed Deposit rates</h4>
                <small>Sample rates · updated today, 9:30 AM</small>
                <table className="bfw-rt">
                  <thead>
                    <tr>
                      <th>Period</th>
                      <th>Rate p.a.</th>
                      <th>Senior citizens</th>
                    </tr>
                  </thead>
                  <tbody>
                    {HERO_SAMPLE_RATES.map((row) => (
                      <tr key={row.period}>
                        <td>{row.period}</td>
                        <td>{row.regular}</td>
                        <td>{row.senior}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="bfw-stp">
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
        </header>

        {/* Why WrotX */}
        <section className="bfw-section" style={{ paddingTop: 30 }}>
          <div className="bfw-wrap">
            <span className="bfw-kk">Why WrotX</span>
            <h2>
              Trust is built <em>before</em> anyone walks in
            </h2>
            <p className="bfw-lead">
              Depositors and loan applicants judge a bank by its website: how fast it opens, how
              clear the rates are, and how honest the calculators feel.
            </p>
            <div className="bfw-pl">
              {PILLARS.map((item) => (
                <div key={item.num}>
                  <b>{item.num}</b>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Calculators */}
        <section className="bfw-section" style={{ paddingTop: 0 }}>
          <div className="bfw-wrap">
            <span className="bfw-kk">Try the calculators</span>
            <h2>
              Calculators your customers will <em>actually use</em>
            </h2>
            <p className="bfw-lead">
              Built into your website and tuned to your own schemes. Move the sliders.
            </p>

            <div className="bfw-cg">
              <div>
                <div className="bfw-tb">
                  {CALC_CONFIGS.map((modeCfg, idx) => (
                    <button
                      key={modeCfg.label}
                      type="button"
                      aria-pressed={calcMode === idx}
                      onClick={() => handleModeChange(idx as CalcMode)}
                    >
                      {modeCfg.label}
                    </button>
                  ))}
                </div>

                <div className="bfw-sl">
                  <label htmlFor="bfw-s1">
                    <span>{cfg.l1}</span>
                    <b>{formatInr(amount)}</b>
                  </label>
                  <input
                    id="bfw-s1"
                    type="range"
                    min={cfg.s1[0]}
                    max={cfg.s1[1]}
                    step={cfg.s1[2]}
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    style={{ '--p': `${pPct}%` } as React.CSSProperties}
                  />
                  <small>
                    <span>{formatInr(cfg.s1[0])}</span>
                    <span>{formatInr(cfg.s1[1])}</span>
                  </small>
                </div>

                <div className="bfw-sl">
                  <label htmlFor="bfw-s2">
                    <span>Interest rate (% a year)</span>
                    <b>{rate.toFixed(2)}%</b>
                  </label>
                  <input
                    id="bfw-s2"
                    type="range"
                    min={cfg.s2[0]}
                    max={cfg.s2[1]}
                    step={cfg.s2[2]}
                    value={rate}
                    onChange={(e) => setRate(Number(e.target.value))}
                    style={{ '--p': `${rPct}%` } as React.CSSProperties}
                  />
                  <small>
                    <span>{cfg.s2[0]}%</span>
                    <span>{cfg.s2[1]}%</span>
                  </small>
                </div>

                <div className="bfw-sl">
                  <label htmlFor="bfw-s3">
                    <span>Period (years)</span>
                    <b>
                      {years} {years === 1 ? 'year' : 'years'}
                    </b>
                  </label>
                  <input
                    id="bfw-s3"
                    type="range"
                    min={cfg.s3[0]}
                    max={cfg.s3[1]}
                    step={cfg.s3[2]}
                    value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                    style={{ '--p': `${yPct}%` } as React.CSSProperties}
                  />
                  <small>
                    <span>{cfg.s3[0]} yr</span>
                    <span>{cfg.s3[1]} yr</span>
                  </small>
                </div>
              </div>

              <div className="bfw-dn">
                <svg viewBox="0 0 200 200" aria-hidden="true">
                  <circle cx="100" cy="100" r="80" stroke="var(--bfw-donut-bg)" />
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    stroke="var(--bfw-g)"
                    strokeDasharray={`${502.65 * share} 502.65`}
                    strokeDashoffset="0"
                    transform="rotate(-90 100 100)"
                  />
                </svg>
                <div className="bfw-dc">
                  <small>{cfg.rl}</small>
                  <b>{formatInr(mainVal)}</b>
                </div>
                <div className="bfw-lg">
                  <span>
                    <i style={{ background: 'var(--bfw-g)' }} />
                    <div>
                      <small>{cfg.p1}</small>
                      <b>{formatInr(amount)}</b>
                    </div>
                  </span>
                  <span>
                    <i style={{ background: 'var(--bfw-donut-bg)' }} />
                    <div>
                      <small>{cfg.p2}</small>
                      <b>{formatInr(interestVal)}</b>
                    </div>
                  </span>
                </div>
                <p className="bfw-ex">Example figures. Your own schemes and rates go here.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Who we build for */}
        <section id="who" className="bfw-section" style={{ paddingTop: 0 }}>
          <div className="bfw-wrap">
            <span className="bfw-kk">Who we build for</span>
            <h2>
              One website for every kind of <em>finance business</em>
            </h2>
            <p className="bfw-lead">
              Built for banks, lenders and advisors across Mumbai and India.
            </p>
            <div className="bfw-ld">
              <div className="bfw-lh">
                <span>No.</span>
                <span>Your business</span>
                <span>What your website shows</span>
              </div>
              {SEGMENTS.map((seg) => (
                <div key={seg.num} className="bfw-lr">
                  <span className="bfw-n">{seg.num}</span>
                  <div>
                    <small>{seg.tag}</small>
                    <h3>{seg.title}</h3>
                  </div>
                  <p>{seg.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Staff-friendly demo */}
        <section className="bfw-section" style={{ paddingTop: 0 }}>
          <div className="bfw-wrap">
            <span className="bfw-kk">Staff-friendly</span>
            <h2>
              Update rates in <em>seconds</em>, no developer
            </h2>
            <p className="bfw-lead">
              Your branch officers use a simple screen or sheet. The public website changes straight
              away. Try it below.
            </p>
            <div className="bfw-sd">
              <div className="bfw-pn">
                <h4>Staff screen</h4>
                <small>Branch officer · sample</small>
                <label htmlFor="bfw-pr">Which rate?</label>
                <select
                  id="bfw-pr"
                  value={selectedIdx}
                  onChange={(e) => handleSelectPeriod(Number(e.target.value))}
                >
                  {RATE_PERIODS.map((label, idx) => (
                    <option key={label} value={idx}>
                      FD · {label}
                    </option>
                  ))}
                </select>
                <label>New rate (% a year)</label>
                <div className="bfw-st">
                  <button
                    type="button"
                    aria-label="Decrease rate"
                    onClick={() => adjustRate(-0.05)}
                  >
                    −
                  </button>
                  <b>{draftRate.toFixed(2)}%</b>
                  <button
                    type="button"
                    aria-label="Increase rate"
                    onClick={() => adjustRate(0.05)}
                  >
                    +
                  </button>
                </div>
                <button type="button" className="bfw-btn" onClick={handlePublishRate}>
                  Publish to website
                </button>
              </div>

              <div className="bfw-ar" aria-hidden="true">
                →
              </div>

              <div className="bfw-pn bfw-pb bfw-bd">
                <h4>Your public website</h4>
                <small>What customers see</small>
                <table>
                  <thead>
                    <tr>
                      <th>Period</th>
                      <th>Rate p.a.</th>
                    </tr>
                  </thead>
                  <tbody>
                    {publishedRates.map((r, idx) => (
                      <tr
                        key={`${idx}-${flashRow === idx ? flashSeq : 0}`}
                        className={flashRow === idx ? 'bfw-fl' : undefined}
                      >
                        <td>{RATE_PERIODS[idx]}</td>
                        <td>{r.toFixed(2)}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="bfw-up">{statusMsg}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Everything in the package */}
        <section className="bfw-section" style={{ paddingTop: 0 }}>
          <div className="bfw-wrap">
            <span className="bfw-kk">What’s inside</span>
            <h2>
              Everything in the <em>package</em>
            </h2>
            <div className="bfw-ix">
              {PACKAGE_ITEMS.map((item) => (
                <p key={item}>
                  <span>{item}</span>
                  <i />
                  <b>✓</b>
                </p>
              ))}
            </div>
            <p className="bfw-lead" style={{ marginTop: 22, fontSize: 16 }}>
              Fast on mobile too, built to open in about a second on 4G across Maharashtra and India.
            </p>
          </div>
        </section>

        {/* 1 week day by day */}
        <section className="bfw-section" style={{ paddingTop: 0 }}>
          <div className="bfw-wrap">
            <span className="bfw-kk">How it goes live</span>
            <h2>
              Live in <em>1 week</em>, day by day
            </h2>
            <div className="bfw-dy">
              {WEEK_TIMELINE.map((step) => (
                <div key={step.day} className="bfw-dr">
                  <b>{step.day}</b>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                  <div>
                    <div className="bfw-pbar">
                      <i style={{ width: step.pct }} />
                    </div>
                    <small>{step.label}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Door CTA */}
        <section className="bfw-section" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <div className="bfw-wrap">
            <div className="bfw-door">
              <h2>
                Ready to upgrade your <em>digital presence</em>?
              </h2>
              <p>
                Get a free interactive preview made for your bank, NBFC or advisory practice.
              </p>
              <Link className="bfw-btn" to="/contact?mode=preview">
                Get free preview
              </Link>
              <a className="bfw-tel" href={`tel:${SITE_CONFIG.phones[0].tel}`}>
                or schedule a consultation
              </a>
            </div>
            <div className="bfw-base" />
          </div>
        </section>

        {/* FAQs & Related Links */}
        <section className="bfw-section">
          <div className="bfw-wrap bfw-fq">
            <div>
              <h2>Questions we hear</h2>
            </div>
            <div>
              {FAQS.map((item) => (
                <details key={item.q} open={item.defaultOpen}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
          <div className="bfw-wrap">
            <div className="bfw-rel">
              {RELATED_SERVICES.map((rel) => (
                <Link key={rel.to} to={rel.to}>
                  <div>
                    {rel.title}
                    <small>{rel.desc}</small>
                  </div>
                  →
                </Link>
              ))}
            </div>
          </div>
        </section>
      </article>
    </>
  );
};

export default BankingFinanceLanding;
