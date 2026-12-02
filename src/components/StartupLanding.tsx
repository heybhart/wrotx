import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHead } from './PageHead';
import { getServicePageMeta } from '../config/seo';
import { SITE_CONFIG, getWhatsappUrl } from '../config/site';
import type { ServicePageData } from '../data/servicePagesData';

interface StartupLandingProps {
  page: ServicePageData;
}

const WALKTHROUGH_STEPS = [
  'A visitor sees the problem you solve',
  'They click to see your product in action',
  'They book a call, already convinced',
];

const PLANS = [
  {
    name: 'Starter',
    tagline: 'Best fit for small teams',
    features: ['Core features', 'Email support'],
  },
  {
    name: 'Growth',
    tagline: 'Best fit for growing teams',
    features: ['Everything in Starter', 'Team reports', 'Priority support'],
  },
  {
    name: 'Scale',
    tagline: 'Best fit for large teams',
    features: ['Everything in Growth', 'Custom set-up', 'Dedicated manager'],
  },
];

const INTEGRATIONS = [
  'Razorpay',
  'Stripe',
  'Cashfree',
  'HubSpot',
  'Notion',
  'Slack',
  'Google Sheets',
];

const FAQS = [
  {
    q: 'How much does a startup website cost in Mumbai?',
    a: 'Startup websites and landing pages start from ₹6,999. The final price depends on the number of pages and features, and you get a clear quote before we start.',
    defaultOpen: true,
  },
  {
    q: 'Can you connect our existing payment systems, forms or automation?',
    a: 'Yes. We connect Razorpay, Stripe, Cashfree, HubSpot, Notion, Slack, Google Sheets and custom connections, without slowing your website down.',
  },
  {
    q: 'Do we get full ownership of our website and files?',
    a: 'Yes. You get 100% of the website files, design and domain. There is no platform lock-in.',
  },
  {
    q: 'How quickly can we launch before a product announcement or investor pitch?',
    a: 'Most startup websites launch in 1 to 2 weeks. Tell us your deadline and we will plan the work backwards from it.',
  },
  {
    q: 'Can our marketing team edit text and images without a programmer?',
    a: 'Yes. We set the website up so your team can update text, images and offers easily, and we show them how.',
  },
];

const RELATED_SERVICES = [
  {
    to: '/website-development-mumbai',
    title: 'Website Development Mumbai',
    desc: 'Fast business websites from first call to launch',
  },
  {
    to: '/custom-software-development',
    title: 'Custom Software Development',
    desc: 'Build the product behind the website',
  },
  {
    to: '/ai-agent-development',
    title: 'AI Agent Development',
    desc: 'An assistant that answers visitors around the clock',
  },
  {
    to: '/whatsapp-automation',
    title: 'WhatsApp Automation',
    desc: 'Reply to every lead in seconds',
  },
];

export const StartupLanding: React.FC<StartupLandingProps> = ({ page }) => {
  const meta = getServicePageMeta(page);
  const whatsappUrl = getWhatsappUrl(
    "Hi WrotX! I am interested in Startup Website & Landing Page Development. Let's discuss our project."
  );

  // Walkthrough auto-cycle state (stops on user interaction)
  const [stepIdx, setStepIdx] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    timerRef.current = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % WALKTHROUGH_STEPS.length);
    }, 3000);
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, []);

  const handleSelectStep = (idx: number) => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setStepIdx(idx);
  };

  // Interactive Plan Finder slider state
  const [teamSize, setTeamSize] = useState(20);
  const planIndex = teamSize <= 10 ? 0 : teamSize <= 40 ? 1 : 2;
  const activePlan = PLANS[planIndex];
  const ratio = (teamSize - 5) / 75;
  const gaugeOffset = 471 * (1 - ratio);

  return (
    <>
      <PageHead meta={meta} />
      <article className="swx-page">
          <header className="swx-hero">
            <div className="swx-wrap">
              <div>
                <p className="swx-crumb">
                  <Link to="/">Home</Link> &rsaquo;{' '}
                  <Link to="/website-development-mumbai">Services</Link> &rsaquo; Startup Websites
                </p>
                <span className="swx-kk">Startup websites &amp; landing pages</span>
                <h1>
                  Websites That Turn Curious Visitors Into <em>Paying Customers</em>
                </h1>
                <p className="swx-lead">
                  Launch a startup website that opens in under a second and sends every enquiry
                  straight to your WhatsApp. Ready before your product announcement or investor
                  pitch.
                </p>
                <p style={{ marginTop: 30 }}>
                  <a
                    className="swx-btn"
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get free preview
                  </a>
                </p>
                <a className="swx-tel" href={`tel:${SITE_CONFIG.phones[0].tel}`}>
                  or call {SITE_CONFIG.phones[0].display}
                </a>
                <div className="swx-facts">
                  <div>
                    <b>From ₹6,999</b>starting price
                  </div>
                  <div>
                    <b>1–2 weeks</b>to launch
                  </div>
                  <div>
                    <b>100%</b>yours to keep
                  </div>
                </div>
              </div>

              <div
                className="swx-ob"
                aria-label="A startup website connected to WhatsApp alerts, payments, spreadsheets and a price calculator"
              >
                <div className="swx-orb">
                  <div className="swx-ring swx-r1" />
                  <div className="swx-ring swx-r2" />

                  <div className="swx-sp">
                    <div
                      className="swx-it"
                      style={{ '--a': '20deg', '--r': '155px' } as React.CSSProperties}
                    >
                      <div
                        className="swx-in"
                        style={{ '--a': '20deg', '--c': '#ff6a1a' } as React.CSSProperties}
                      >
                        Under 1 second
                      </div>
                    </div>
                    <div
                      className="swx-it"
                      style={{ '--a': '200deg', '--r': '155px' } as React.CSSProperties}
                    >
                      <div
                        className="swx-in"
                        style={{ '--a': '200deg' } as React.CSSProperties}
                      >
                        Price calculator
                      </div>
                    </div>
                  </div>

                  <div className="swx-sp swx-b">
                    <div
                      className="swx-it"
                      style={{ '--a': '70deg', '--r': '220px' } as React.CSSProperties}
                    >
                      <div
                        className="swx-in"
                        style={{ '--a': '70deg', '--c': '#16a34a' } as React.CSSProperties}
                      >
                        WhatsApp alert
                      </div>
                    </div>
                    <div
                      className="swx-it"
                      style={{ '--a': '185deg', '--r': '220px' } as React.CSSProperties}
                    >
                      <div
                        className="swx-in"
                        style={
                          { '--a': '185deg', '--c': 'var(--swx-ink)' } as React.CSSProperties
                        }
                      >
                        Razorpay
                      </div>
                    </div>
                    <div
                      className="swx-it"
                      style={{ '--a': '300deg', '--r': '220px' } as React.CSSProperties}
                    >
                      <div
                        className="swx-in"
                        style={{ '--a': '300deg', '--c': '#ff6a1a' } as React.CSSProperties}
                      >
                        Google Sheets
                      </div>
                    </div>
                  </div>

                  <div className="swx-disc">
                    <i />
                    <i />
                    <i />
                    <i />
                    <b>Your website</b>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <section id="earn" className="swx-band">
            <div className="swx-wrap">
              <span className="swx-kk">How it earns</span>
              <h2>
                Every part of your website has <em>a job</em>
              </h2>
              <p className="swx-lead">
                Nothing is there just to look pretty. Each piece moves a visitor one step closer to
                buying.
              </p>

              {/* 01 Interactive Walkthrough */}
              <div className="swx-f">
                <div>
                  <div className="swx-n">01</div>
                  <h3>Let visitors try before they call</h3>
                  <p>
                    Prospects click through your product or service on their own, so they arrive at
                    the sales call already convinced.
                  </p>
                  <ul>
                    <li>Click-through product tours</li>
                    <li>Fewer doubts, shorter sales calls</li>
                  </ul>
                </div>
                <div className="swx-v">
                  <div className="swx-d1">
                    <div className="swx-cap">{WALKTHROUGH_STEPS[stepIdx]}</div>
                    <div className="swx-dots">
                      {WALKTHROUGH_STEPS.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          aria-label={`Step ${idx + 1}`}
                          aria-pressed={stepIdx === idx}
                          onClick={() => handleSelectStep(idx)}
                        >
                          {idx + 1}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 02 Instant Enquiry Alerts */}
              <div className="swx-f">
                <div>
                  <div className="swx-n">02</div>
                  <h3>Every enquiry reaches you in seconds</h3>
                  <p>
                    The moment someone fills a form or taps your WhatsApp button, you or your sales
                    team get an alert on WhatsApp and email. Nothing gets lost.
                  </p>
                  <ul>
                    <li>Instant WhatsApp and email alerts</li>
                    <li>Saved automatically to your customer list or Google Sheets</li>
                  </ul>
                </div>
                <div className="swx-v">
                  <div className="swx-d2">
                    <i />
                    <i />
                    <i />
                    <div className="swx-bell">
                      <svg viewBox="0 0 54 54" fill="none">
                        <path
                          d="M27 7c-8 0-14 6-14 14v8l-4 7h36l-4-7v-8c0-8-6-14-14-14z"
                          fill="var(--swx-bell-fill)"
                        />
                        <path
                          d="M22 44a5 5 0 0 0 10 0"
                          stroke="#ff6a1a"
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                    <p>
                      New enquiry: B2B Fintech startup
                      <small>just now · sent to WhatsApp</small>
                    </p>
                  </div>
                </div>
              </div>

              {/* 03 Plan Finder */}
              <div className="swx-f">
                <div>
                  <div className="swx-n">03</div>
                  <h3>Plans that explain themselves</h3>
                  <p>
                    Confused buyers don&apos;t buy. We build interactive plan finders and feature
                    comparisons, so customers see which option fits them and say yes faster.
                  </p>
                  <ul>
                    <li>Smart plan finders</li>
                    <li>Clear feature comparisons</li>
                  </ul>
                </div>
                <div className="swx-v">
                  <div className="swx-d3">
                    <svg viewBox="0 0 360 200">
                      <path
                        d="M30 180 A150 150 0 0 1 330 180"
                        fill="none"
                        stroke="var(--swx-gauge-bg)"
                        strokeWidth="22"
                        strokeLinecap="round"
                      />
                      <path
                        d="M30 180 A150 150 0 0 1 330 180"
                        fill="none"
                        stroke="#ff6a1a"
                        strokeWidth="22"
                        strokeLinecap="round"
                        strokeDasharray="471"
                        strokeDashoffset={gaugeOffset}
                      />
                    </svg>
                    <div className="swx-pr">
                      <b>{activePlan.name}</b>
                      <small>{activePlan.tagline}</small>
                    </div>
                    <label htmlFor="swx-us">
                      How big is your team? <span>{teamSize} people</span>
                    </label>
                    <input
                      id="swx-us"
                      type="range"
                      min={5}
                      max={80}
                      value={teamSize}
                      onChange={(e) => setTeamSize(Number(e.target.value))}
                      aria-label="Team size"
                      style={{ '--p': `${ratio * 100}%` } as React.CSSProperties}
                    />
                    <ul className="swx-pf">
                      {activePlan.features.map((feat) => (
                        <li key={feat}>{feat}</li>
                      ))}
                    </ul>
                    <p className="swx-ex">Example plan finder for a software startup</p>
                  </div>
                </div>
              </div>

              {/* 04 Comparison Table */}
              <div className="swx-f">
                <div>
                  <div className="swx-n">04</div>
                  <h3>Show why you&apos;re the better choice</h3>
                  <p>
                    A side-by-side comparison helps buyers who are weighing options see your
                    strengths clearly, and overcome doubt faster.
                  </p>
                </div>
                <div className="swx-v">
                  <div className="swx-cmp">
                    <div className="swx-r swx-h">
                      <span />
                      <span>
                        <i>W</i>You (with WrotX)
                      </span>
                      <span>
                        <i>?</i>Many agencies
                      </span>
                    </div>
                    <div className="swx-r">
                      <b>Launch speed</b>
                      <span className="swx-y">Weeks, not months</span>
                      <span className="swx-z">Slow pacing</span>
                    </div>
                    <div className="swx-r">
                      <b>Ownership</b>
                      <span className="swx-y">100% yours</span>
                      <span className="swx-z">Platform lock-in</span>
                    </div>
                    <div className="swx-r">
                      <b>Support</b>
                      <span className="swx-y">Direct line to the team</span>
                      <span className="swx-z">Ticket queues</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Speedometer */}
          <section className="swx-section">
            <div className="swx-wrap swx-sd">
              <div className="swx-sw" aria-hidden="true">
                <div className="swx-hd" />
                <div className="swx-c" />
                <p>
                  Under 1 sec<small>to open</small>
                </p>
              </div>
              <div>
                <span className="swx-kk">Speed</span>
                <h2>
                  Opens before they think of <em>leaving</em>
                </h2>
                <p className="swx-lead">
                  Slow websites lose visitors in the first few seconds. We build light, fast pages
                  that open in well under a second on a good connection, so your first impression is
                  never a loading wheel.
                </p>
              </div>
            </div>
          </section>

          {/* Connects to your tools */}
          <section className="swx-section" style={{ paddingTop: 20 }}>
            <div className="swx-wrap">
              <span className="swx-kk">Connects to your tools</span>
              <div className="swx-cn">
                {INTEGRATIONS.map((tool, idx) => (
                  <React.Fragment key={tool}>
                    {idx > 0 && <i>/</i>}
                    <span>{tool}</span>
                  </React.Fragment>
                ))}
              </div>
              <p className="swx-lead" style={{ marginTop: 24 }}>
                Payments, forms and alerts plug into what you already use, without slowing your
                website down.
              </p>
            </div>
          </section>

          {/* How we launch */}
          <section className="swx-section" style={{ paddingTop: 20 }}>
            <div className="swx-wrap">
              <span className="swx-kk">How we launch</span>
              <h2>
                From idea to live in <em>1–2 weeks</em>
              </h2>
              <div className="swx-arc">
                <svg
                  viewBox="0 0 960 330"
                  role="img"
                  aria-label="Four steps: Plan, Design preview, Build and speed test, Launch"
                >
                  <path
                    d="M70 270 C190 270 220 205 340 205 S490 130 610 130 S760 55 880 55"
                    fill="none"
                    stroke="var(--swx-ring)"
                    strokeWidth="3"
                    strokeDasharray="3 9"
                    strokeLinecap="round"
                  />
                  <path
                    d="M70 270 C190 270 220 205 340 205 S490 130 610 130 S760 55 880 55"
                    fill="none"
                    stroke="#ff6a1a"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="1100"
                    strokeDashoffset="1100"
                  >
                    <animate
                      attributeName="stroke-dashoffset"
                      from="1100"
                      to="0"
                      dur="2.4s"
                      fill="freeze"
                      begin="0s"
                    />
                  </path>
                  <g fill="var(--swx-card)" stroke="var(--swx-ink)" strokeWidth="3">
                    <circle cx="70" cy="270" r="15" />
                    <circle cx="340" cy="205" r="15" />
                    <circle cx="610" cy="130" r="15" />
                  </g>
                  <circle
                    cx="880"
                    cy="55"
                    r="22"
                    fill="#ff6a1a"
                    stroke="var(--swx-ink)"
                    strokeWidth="3"
                  />
                  <g>
                    <text className="swx-t" x="70" y="310" textAnchor="start">
                      Plan
                    </text>
                    <text x="70" y="330" fontSize="13">
                      Your product, buyers, goal
                    </text>
                    <text className="swx-t" x="340" y="248" textAnchor="middle">
                      Design preview
                    </text>
                    <text x="340" y="268" textAnchor="middle" fontSize="13">
                      See a draft on your phone
                    </text>
                    <text className="swx-t" x="610" y="172" textAnchor="middle">
                      Build &amp; speed test
                    </text>
                    <text x="610" y="192" textAnchor="middle" fontSize="13">
                      Alerts, payments, calculators
                    </text>
                    <text className="swx-t" x="880" y="108" textAnchor="end">
                      Launch
                    </text>
                    <text x="880" y="128" textAnchor="end" fontSize="13">
                      Live on your domain
                    </text>
                  </g>
                </svg>
              </div>
              <ol className="swx-arcm">
                <li>
                  <b>Plan</b>Your product, buyers and goal
                </li>
                <li>
                  <b>Design preview</b>See a draft on your own phone
                </li>
                <li>
                  <b>Build &amp; speed test</b>Alerts, payments and calculators, connected and
                  tested
                </li>
                <li>
                  <b>Launch</b>Live on your domain
                </li>
              </ol>
            </div>
          </section>

          {/* Sun CTA */}
          <section className="swx-section" style={{ paddingTop: 40 }}>
            <div className="swx-wrap">
              <div className="swx-sun" id="start">
                <h2>
                  Ready to turn visitors into <em>paying customers?</em>
                </h2>
                <p>
                  Get a custom-designed website built around your startup. We will send you a free
                  preview first.
                </p>
                <a
                  className="swx-btn"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get free preview
                </a>
                <a className="swx-tel" href={`tel:${SITE_CONFIG.phones[0].tel}`}>
                  or book a founder call
                </a>
              </div>
            </div>
          </section>

          {/* FAQs & Related Links */}
          <section className="swx-section" style={{ paddingTop: 40 }}>
            <div className="swx-wrap swx-fq">
              <div>
                <h2>Questions we hear</h2>
                <p className="swx-lead">Still unsure? Call {SITE_CONFIG.phones[0].display}.</p>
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
            <div className="swx-wrap">
              <div className="swx-rel">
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

export default StartupLanding;
