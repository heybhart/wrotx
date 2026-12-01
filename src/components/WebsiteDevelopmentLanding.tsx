import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AvailableTemplates } from './AvailableTemplates';
import { PageHead } from './PageHead';
import { getServicePageMeta } from '../config/seo';
import { SITE_CONFIG, getWhatsappUrl } from '../config/site';
import type { ServicePageData } from '../data/servicePagesData';

interface WebsiteDevelopmentLandingProps {
  page: ServicePageData;
}

const WHO_TABS = [
  {
    label: 'Clinics & local services',
    title: 'Clinics, salons, CA firms and gyms across Mumbai',
    desc: 'Show up on Google, list your services clearly and let customers book on WhatsApp.',
    bullets: ['Service pages', 'Booking on WhatsApp', 'Google Maps'],
  },
  {
    label: 'Manufacturers & traders',
    title: 'Manufacturers, wholesalers and B2B traders',
    desc: 'For businesses in MIDC, Andheri, Bhiwandi and Navi Mumbai. Show your products and get bulk enquiries.',
    bullets: ['Product catalogue', 'ISO certificate', 'Bulk enquiry form'],
  },
  {
    label: 'Real estate',
    title: 'Real estate brokers and builders',
    desc: 'Give every project its own page with floor plans, photos, an EMI tool and site-visit booking.',
    bullets: ['Project pages', 'Floor plans', 'Site-visit booking'],
  },
  {
    label: 'Leaving a slow site',
    title: 'Companies tired of slow Wix and WordPress sites',
    desc: 'Get a lighter, faster website that stops wasting your ad money and keeps visitors on the page.',
    bullets: ['Opens in about 1 second', 'Fast on 4G', 'No plugin headaches'],
  },
];

const INCLUDED_ITEMS = [
  'Made for phones',
  'WhatsApp button',
  'Tap-to-call bar',
  'Enquiry form',
  'Ready for Google',
  'Easy text and photo updates',
  'Payment links (Razorpay, UPI)',
  'Google Maps',
];

const WEEK_STEPS = [
  { day: 'Day 1', title: 'Fixed quote', desc: 'You get a clear price and timeline before we start.' },
  { day: 'Day 2–3', title: 'Phone preview', desc: 'See your website on your own phone.' },
  { day: 'Day 4–6', title: 'Build and check', desc: 'We add forms, WhatsApp and Google setup, then test.' },
  { day: 'Day 7', title: 'Go live', desc: 'Your site launches on your domain with 60 days free support.' },
];

const FAQS = [
  {
    q: 'How much does a business website cost in Mumbai?',
    a: 'A mobile-friendly business website starts from ₹6,999. You get a fixed price before we begin, with no surprise charges.',
    defaultOpen: true,
  },
  {
    q: 'How long does it take to build a website?',
    a: 'Most websites go live in 1 week. You see a working preview on your own phone within the first few days.',
  },
  {
    q: 'Will my website show up on Google?',
    a: 'We set up every page so Google can clearly read each service you offer, with proper titles and descriptions. How high you rank depends on competition and time, but you start with a strong foundation.',
  },
  {
    q: 'Do I own my website?',
    a: 'Yes. We hand over all the website files, your domain and your hosting access. There are no monthly fees to us.',
  },
  {
    q: 'Can customers message me on WhatsApp from the website?',
    a: 'Yes. Every page has a WhatsApp button, a tap-to-call button and an enquiry form.',
  },
  {
    q: 'What if I want changes after launch?',
    a: 'You get 60 days of free support and a short training so your team can update text, prices and photos easily.',
  },
];

const PREVIEW_CATEGORIES = [
  { label: 'Clinic or salon', phrase: 'clinic or local service' },
  { label: 'Manufacturer or trader', phrase: 'manufacturing or trading business' },
  { label: 'Real estate', phrase: 'real estate business' },
  { label: 'Travel', phrase: 'travel business' },
  { label: 'Something else', phrase: 'business' },
];

export const WebsiteDevelopmentLanding: React.FC<WebsiteDevelopmentLandingProps> = ({ page }) => {
  const meta = getServicePageMeta(page);
  const heroWhatsappUrl = getWhatsappUrl(
    `Hi ${SITE_CONFIG.brandName}, I want to build a business website in Mumbai. Please share details.`
  );

  // "Built for businesses like yours" tab switcher
  const [activeWhoTab, setActiveWhoTab] = useState(0);

  // Final preview box interactive state
  const [previewTypeIdx, setPreviewTypeIdx] = useState(0);
  const [businessName, setBusinessName] = useState('');

  const trimmedName = businessName.trim();
  const previewWhatsappUrl = getWhatsappUrl(
    `Hi WrotX, I run a ${PREVIEW_CATEGORIES[previewTypeIdx].phrase}${
      trimmedName ? ` called ${trimmedName}` : ''
    }. Please send me a free website preview.`
  );

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 90;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <>
      <PageHead meta={meta} />

      <div className="wm-page">
        <header className="wm-hero">
          <div className="wm-wrap">
            <div>
              <p className="wm-crumb">
                <Link to="/">Home</Link> › Website Development Mumbai
              </p>
              <h1>
                Website Development in Mumbai That <u>Brings You Enquiries</u>
              </h1>
              <p className="wm-lead">
                Fast business websites that look great on every phone. Customers find you on Google
                and message you on WhatsApp.
              </p>
              <div className="wm-cta">
                <a
                  className="wm-btn wm-w"
                  href={heroWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat on WhatsApp
                </a>
                <a
                  className="wm-btn wm-s"
                  href="#templates"
                  onClick={(e) => scrollToSection(e, 'templates')}
                >
                  See live demos
                </a>
              </div>
              <div className="wm-facts">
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

            <div className="wm-stage" aria-label="A business website shown on a laptop and a phone">
              <div className="wm-brw wm-glass">
                <div className="wm-bt">
                  <s />
                  <s />
                  <s />
                  <span>🔒 sunrisedental.in</span>
                </div>
                <div className="wm-sx">
                  <div className="wm-sn">
                    <b>Sunrise Dental</b>
                    <span>Services</span>
                    <span>About</span>
                    <span>Contact</span>
                    <u>Enquire</u>
                  </div>
                  <div className="wm-hb">
                    <div>
                      <h4>Smile with confidence in Andheri</h4>
                      <p>Gentle care for the whole family.</p>
                      <div className="wm-bb">
                        <span className="wm-wb">Book on WhatsApp</span>
                        <span className="wm-cb">Call now</span>
                      </div>
                    </div>
                    <div className="wm-arch" />
                  </div>
                  <div className="wm-sv">
                    <span>Cleaning</span>
                    <span>Braces</span>
                    <span>Implants</span>
                  </div>
                </div>
              </div>

              <div className="wm-phone">
                <div className="wm-notch" />
                <div className="wm-ph">
                  <small>Sunrise Dental</small>
                  <h4>Smile with confidence</h4>
                  <div className="wm-pw">Book on WhatsApp</div>
                  <div className="wm-pc">Call now</div>
                </div>
              </div>

              <div className="wm-co wm-c1">⚡ Loads in 1.2 sec</div>
              <div className="wm-co wm-c2">WhatsApp button</div>
              <div className="wm-co wm-c3">📱 Works on every phone</div>
            </div>
          </div>
        </header>

        <section className="wm-section">
          <div className="wm-wrap">
            <h2>Built for businesses like yours</h2>
            <div className="wm-chips" role="tablist">
              {WHO_TABS.map((tab, idx) => (
                <button
                  key={tab.label}
                  type="button"
                  role="tab"
                  aria-selected={activeWhoTab === idx}
                  onClick={() => setActiveWhoTab(idx)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {WHO_TABS.map((tab, idx) => (
              <div key={tab.label} className="wm-kp" hidden={activeWhoTab !== idx}>
                <div>
                  <h3>{tab.title}</h3>
                  <p className="wm-lead">{tab.desc}</p>
                  <ul>
                    {tab.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>

                {idx === 0 && (
                  <div className="wm-vis wm-glass">
                    <small>Book a slot today</small>
                    <div className="wm-row">
                      <span>10:30 AM</span>
                      <span className="wm-on">11:00 AM</span>
                      <span>11:30 AM</span>
                    </div>
                    <div className="wm-row">
                      <span className="wm-wa2">Book on WhatsApp</span>
                    </div>
                  </div>
                )}

                {idx === 1 && (
                  <div className="wm-vis wm-glass">
                    <small>Bulk enquiry</small>
                    <div className="wm-row">
                      <span>Catalogue PDF</span>
                      <span>ISO certificate</span>
                      <span className="wm-on">500 units</span>
                    </div>
                    <div className="wm-row">
                      <span className="wm-wa2">Request a quote</span>
                    </div>
                  </div>
                )}

                {idx === 2 && (
                  <div className="wm-vis wm-glass">
                    <small>Sample EMI per month</small>
                    <div className="wm-big">₹41,200</div>
                    <div className="wm-row">
                      <span className="wm-wa2">Book a site visit</span>
                    </div>
                  </div>
                )}

                {idx === 3 && (
                  <div className="wm-vis wm-glass">
                    <small>Sample phone speed score</small>
                    <div className="wm-row">
                      <span className="wm-pill wm-o">Old site 38</span>
                      <span className="wm-pill wm-g">WrotX site 95</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        <div className="wm-speed">
          <div className="wm-wrap">
            <h2>Slow websites lose customers before they load</h2>
            <p className="wm-lead">
              When someone taps your link on a phone, they decide in seconds. We build light, fast
              websites so they stay.
            </p>
            <div className="wm-sp">
              <div className="wm-bars">
                <div className="wm-slow">
                  <span>
                    Typical template website <b>5.2 sec</b>
                  </span>
                  <i />
                </div>
                <div className="wm-fast">
                  <span>
                    WrotX website <b>1.2 sec</b>
                  </span>
                  <i />
                </div>
              </div>
              <div>
                <div className="wm-rings">
                  <div>
                    <div className="wm-ring wm-r1">
                      <b>38</b>
                    </div>
                    <p>Template site</p>
                  </div>
                  <div>
                    <div className="wm-ring wm-r2">
                      <b>95</b>
                    </div>
                    <p>WrotX site</p>
                  </div>
                </div>
              </div>
            </div>
            <p className="wm-note">Example figures for illustration. Results vary by website.</p>
          </div>
        </div>

        {/* Preserve exact existing AvailableTemplates horizontal showcase styling */}
        <section id="templates" className="wm-section">
          <div className="wm-wrap">
            <AvailableTemplates
              title="Pick a design. See it live."
              subtitle="Ready-made looks for Indian businesses. We customise every one for you."
            />
          </div>
        </section>

        <section className="wm-section" style={{ paddingTop: 0 }}>
          <div className="wm-wrap">
            <h2>Everything your business needs</h2>
            <div className="wm-inc">
              {INCLUDED_ITEMS.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="wm-section" style={{ paddingTop: 0 }}>
          <div className="wm-wrap">
            <h2>From first call to live in 1 week</h2>
            <div className="wm-wk">
              {WEEK_STEPS.map((st) => (
                <div key={st.day}>
                  <b>{st.day}</b>
                  <h3>{st.title}</h3>
                  <p>{st.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="wm-section" style={{ paddingTop: 0 }}>
          <div className="wm-wrap">
            <h2>You own it. Fully.</h2>
            <div className="wm-own">
              <div>
                <b>100%</b>
                <span>Website files, design and domain are yours</span>
              </div>
              <div>
                <b>₹0</b>
                <span>Monthly fees to keep it running</span>
              </div>
              <div>
                <b>60 days</b>
                <span>Free help after launch</span>
              </div>
              <div>
                <b>1 week</b>
                <span>From first call to live</span>
              </div>
            </div>
            <p className="wm-areas">
              <b>Serving all of Mumbai:</b> Andheri, Borivali, Bandra, Dadar, Thane, Navi Mumbai,
              Bhiwandi and Vasai-Virar.
            </p>
          </div>
        </section>

        <section className="wm-section" style={{ paddingTop: 0 }}>
          <div className="wm-wrap">
            <h2>One fair price. No monthly fees.</h2>
            <div className="wm-pr wm-glass">
              <div className="wm-l">
                <small>Business website, starting from</small>
                <div className="wm-big">₹6,999</div>
                <p>Pay once. Live in 1 week. 60 days free support.</p>
                <a className="wm-btn wm-s" href="#end" onClick={(e) => scrollToSection(e, 'end')}>
                  Get free Preview
                </a>
              </div>
              <div>
                <ul>
                  <li>
                    <span>WrotX</span>
                    <b>One-time price</b>
                  </li>
                  <li>
                    <span>Website files and domain</span>
                    <b>Yours to keep</b>
                  </li>
                  <li>
                    <span>Plugin and platform fees</span>
                    <b>₹0</b>
                  </li>
                  <li>
                    <span>Typical agency retainer</span>
                    <s>Every month</s>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="wm-section" style={{ paddingTop: 0 }}>
          <div className="wm-wrap" style={{ maxWidth: '840px' }}>
            <h2 style={{ maxWidth: 'none' }}>Questions we hear</h2>
            <div style={{ marginTop: '22px' }}>
              {FAQS.map((faq) => (
                <details key={faq.q} open={faq.defaultOpen}>
                  <summary>{faq.q}</summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <div className="wm-wrap" id="end" style={{ paddingBottom: '72px' }}>
          <div className="wm-fin">
            <div>
              <h2>See your website before you pay</h2>
              <p className="wm-lead">
                Tell us about your business. Within a few days, you will see your own website on
                your phone.
              </p>
              <ol className="wm-fs">
                <li>
                  <b>1</b>Tell us what you do
                </li>
                <li>
                  <b>2</b>Get your preview on WhatsApp
                </li>
                <li>
                  <b>3</b>Love it? Go live in a week
                </li>
              </ol>
            </div>

            <div className="wm-ff wm-glass">
              <small>I run a…</small>
              <div className="wm-fc">
                {PREVIEW_CATEGORIES.map((cat, idx) => (
                  <button
                    key={cat.label}
                    type="button"
                    aria-pressed={previewTypeIdx === idx}
                    onClick={() => setPreviewTypeIdx(idx)}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
              <small>Business name</small>
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g. Mehta & Co."
                aria-label="Business name"
              />
              <a
                className="wm-btn wm-w"
                href={previewWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get my free preview on WhatsApp
              </a>
              <p>Free. No payment needed to see your preview.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
