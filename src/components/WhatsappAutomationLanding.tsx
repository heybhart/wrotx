import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHead } from './PageHead';
import { getServicePageMeta } from '../config/seo';
import { usePreviewModal } from '../context/PreviewModalContext';
import type { ServicePageData } from '../data/servicePagesData';

interface WhatsappAutomationLandingProps {
  page: ServicePageData;
}

interface ChatEntry {
  name: string;
  initial: string;
  subtitle: string;
  badge: string;
  badgeClass: string;
  preview: string;
  messages: Array<[sender: 'c' | 'b', text: string, time: string]>;
  summary: string;
}

const CHATS: ChatEntry[] = [
  {
    name: 'Priya',
    initial: 'P',
    subtitle: 'Ad lead',
    badge: 'Hot lead',
    badgeClass: 'wa-lo',
    preview: 'Hi, I saw your ad for 2 BHK…',
    messages: [
      ['c', 'Hi, I saw your ad for 2 BHK flats.', '10:02'],
      ['b', 'Hello Priya! 👋 Thanks for your interest. Which city are you looking in?', '10:02'],
      ['c', 'Thane.', '10:03'],
      ['b', 'Great! And what is your budget?', '10:03'],
      ['c', 'Around 70 lakh.', '10:03'],
      ['b', 'Perfect. Our expert Rohan will call you in 10 minutes. Here is the brochure 📄', '10:03'],
    ],
    summary: '✓ Lead saved to Google Sheets · Rohan alerted',
  },
  {
    name: 'Meera',
    initial: 'M',
    subtitle: 'Booking',
    badge: 'Booked',
    badgeClass: 'wa-lg',
    preview: 'Appointment chahiye kal…',
    messages: [
      ['c', 'Appointment chahiye kal.', '6:40'],
      ['b', 'Zaroor! Kal ke slots: 10:30 AM · 11:30 AM · 6:30 PM', '6:40'],
      ['c', '6:30 PM', '6:41'],
      ['b', 'Done ✅ Kal 6:30 PM confirmed. Reminder kal subah bhej diya jayega.', '6:41'],
    ],
    summary: '✓ Slot booked · reminder scheduled',
  },
  {
    name: 'Sharma Traders',
    initial: 'S',
    subtitle: 'Payment',
    badge: 'Payment due',
    badgeClass: 'wa-lbl',
    preview: 'Invoice #1042 sent',
    messages: [
      ['b', 'Hello Sharma Traders, your invoice #1042 of ₹42,000 is attached 📄', '9:15'],
      ['b', 'Pay securely with this UPI link 👇', '9:15'],
      ['c', 'Paid.', '9:40'],
      ['b', 'Thank you! Payment received ✅', '9:40'],
    ],
    summary: '✓ Marked as paid in your billing sheet',
  },
  {
    name: 'New customer',
    initial: 'N',
    subtitle: 'Enquiry',
    badge: 'Needs human',
    badgeClass: 'wa-lp',
    preview: 'Can I talk to someone?',
    messages: [
      ['c', 'Hi', '11:05'],
      ['b', 'Welcome to Sunrise Store! Ask me anything, or reply 1 for prices.', '11:05'],
      ['c', 'What are your timings?', '11:06'],
      ['b', 'We are open 10 AM to 9 PM, every day. Anything else?', '11:06'],
      ['c', 'Can I talk to someone?', '11:06'],
      ['b', 'Of course! Connecting you to our team now 🙂', '11:06'],
    ],
    summary: '✓ Handed over to a human',
  },
];

type RenderedItem =
  | { kind: 'msg'; sender: 'c' | 'b'; text: string; time: string }
  | { kind: 'typing' }
  | { kind: 'sys'; text: string; ok?: boolean };

const PACKAGE_ITEMS = [
  'Instant replies and smart questions in English, Hindi or Hinglish',
  'Setup of the official WhatsApp Business API and message templates, to keep your number safe',
  'Every enquiry saved automatically to Google Sheets, your customer list or email',
  'Optional AI that answers open questions naturally',
  'Your team can take over any chat at any time',
  'Payment and invoice links with Razorpay, UPI and your billing software',
  'A full written guide and 60 days of free support',
];

const FAQS = [
  {
    q: 'How much does a WhatsApp chatbot for business cost in India?',
    a: 'WhatsApp automation and AI chatbot setups start from ₹19,999. Larger projects that connect several apps, or match payments automatically, are quoted based on the work involved.',
    defaultOpen: true,
  },
  {
    q: 'Do I have to pay Meta WhatsApp message charges separately?',
    a: 'Meta charges for WhatsApp conversations at its own rates, depending on how many messages you send. We explain the likely monthly cost during setup so there are no surprises.',
  },
  {
    q: 'Will automating WhatsApp get my business number blocked?',
    a: 'Not when it is done properly. We use the official WhatsApp Business API, approved message templates and permission-based messaging. We do not build bulk-spam tools.',
  },
  {
    q: 'Can WhatsApp automation connect with my website or software?',
    a: 'Yes. It can connect with your website, Google Sheets, your customer list (CRM), email alerts, Razorpay, UPI links, Tally and billing software.',
  },
  {
    q: 'Can my team still reply to customers personally?',
    a: 'Yes. Any team member can take over a chat at any time, and the automation steps aside.',
  },
  {
    q: 'Does it work in Hindi and Hinglish?',
    a: 'Yes. Replies and questions work in English, Hindi or Hinglish, based on what your customers use.',
  },
];

export const WhatsappAutomationLanding: React.FC<WhatsappAutomationLandingProps> = ({ page }) => {
  const { openPreviewModal } = usePreviewModal();
  const meta = getServicePageMeta(page);

  // Interactive WhatsApp Inbox state
  const [activeChat, setActiveChat] = useState(0);
  const [takenOver, setTakenOver] = useState(false);
  const [feed, setFeed] = useState<RenderedItem[]>([]);
  const [runKey, setRunKey] = useState(0);
  const autoCycleRef = useRef(true);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    clearTimers();
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const chat = CHATS[activeChat];

    if (reducedMotion) {
      const immediate: RenderedItem[] = chat.messages.map(([sender, text, time]) => ({
        kind: 'msg',
        sender,
        text,
        time,
      }));
      immediate.push({ kind: 'sys', text: chat.summary, ok: true });
      setFeed(immediate);
      return;
    }

    setFeed([]);
    let elapsed = 300;

    chat.messages.forEach(([sender, text, time]) => {
      if (sender === 'b') {
        const start = elapsed;
        timersRef.current.push(
          window.setTimeout(() => {
            setFeed((prev) => [...prev, { kind: 'typing' }]);
          }, start)
        );
        timersRef.current.push(
          window.setTimeout(() => {
            setFeed((prev) => [
              ...prev.filter((item) => item.kind !== 'typing'),
              { kind: 'msg', sender, text, time },
            ]);
          }, start + 850)
        );
        elapsed += 1900;
      } else {
        const start = elapsed;
        timersRef.current.push(
          window.setTimeout(() => {
            setFeed((prev) => [...prev, { kind: 'msg', sender, text, time }]);
          }, start)
        );
        elapsed += 1100;
      }
    });

    timersRef.current.push(
      window.setTimeout(() => {
        setFeed((prev) => [...prev, { kind: 'sys', text: chat.summary, ok: true }]);
        if (autoCycleRef.current) {
          timersRef.current.push(
            window.setTimeout(() => {
              setActiveChat((prev) => (prev + 1) % CHATS.length);
            }, 5200)
          );
        }
      }, elapsed + 300)
    );

    return () => clearTimers();
  }, [activeChat, runKey]);

  const handleSelectChat = (idx: number) => {
    autoCycleRef.current = false;
    setTakenOver(false);
    if (idx === activeChat) {
      setRunKey((k) => k + 1);
    } else {
      setActiveChat(idx);
    }
  };

  const handleTakeOver = () => {
    if (!takenOver) {
      autoCycleRef.current = false;
      clearTimers();
      setTakenOver(true);
      setFeed((prev) => [
        ...prev.filter((item) => item.kind !== 'typing'),
        { kind: 'sys', text: 'You joined the chat. Automation is paused.' },
      ]);
    } else {
      setTakenOver(false);
      setRunKey((k) => k + 1);
    }
  };

  // Package ticks IntersectionObserver reveal
  const packageRef = useRef<HTMLDivElement>(null);
  const [tickedCount, setTickedCount] = useState(0);

  useEffect(() => {
    const el = packageRef.current;
    if (!el) return;

    if (!('IntersectionObserver' in window)) {
      setTickedCount(PACKAGE_ITEMS.length);
      return;
    }

    const tickTimers: number[] = [];
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          PACKAGE_ITEMS.forEach((_, idx) => {
            tickTimers.push(
              window.setTimeout(() => {
                setTickedCount((prev) => Math.max(prev, idx + 1));
              }, idx * 350)
            );
          });
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    obs.observe(el);
    return () => {
      obs.disconnect();
      tickTimers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  // Business message input for bottom CTA
  const [businessMsg, setBusinessMsg] = useState('');
  const trimmedMsg = businessMsg.trim();
  const demoWhatsappUrl =
    'https://wa.me/919322208664?text=' +
    encodeURIComponent(
      'Hi WrotX! I would like to request a live demo of WhatsApp automation.' +
        (trimmedMsg ? ` About my business: ${trimmedMsg}` : '')
    );

  const currentChat = CHATS[activeChat];

  return (
    <>
      <PageHead meta={meta} />

      <div className="wa-page">
        <header className="wa-hero">
          <div className="wa-wrap">
            <div>
              <p className="wa-crumb">
                <Link to="/">Home</Link> › WhatsApp Automation India
              </p>
              <h1>
                WhatsApp Automation &amp; Chatbots Built for <em>Indian Businesses</em>
              </h1>
              <p className="wa-lead">
                Turn incoming WhatsApp enquiries into qualified leads and booked calls. Every
                customer gets a reply in seconds, even at 10 PM on a Sunday.
              </p>
              <p style={{ marginTop: '30px' }}>
                <button
                  type="button"
                  className="wa-btn"
                  onClick={() => openPreviewModal('website')}
                >
                  Request live demo
                </button>
              </p>
              <div className="wa-facts">
                <div>
                  <b>From ₹19,999</b>starting price
                </div>
                <div>
                  <b>15–20 days</b>to go live
                </div>
                <div>
                  <b>60 days</b>free support
                </div>
              </div>
            </div>

            <div className="wa-win" aria-label="A WhatsApp inbox where automation replies to customers">
              <div className="wa-wl">
                <div className="wa-cl">
                  {CHATS.map((chat, idx) => (
                    <button
                      key={chat.name}
                      type="button"
                      aria-pressed={activeChat === idx}
                      onClick={() => handleSelectChat(idx)}
                    >
                      <b>{chat.name}</b>
                      <small>{chat.preview}</small>
                      <span className={`wa-lb ${chat.badgeClass}`}>{chat.badge}</span>
                    </button>
                  ))}
                </div>

                <div className="wa-cv">
                  <div className="wa-ch">
                    <div className="wa-av">{currentChat.initial}</div>
                    <div>
                      <b>{currentChat.name}</b>
                      <small>{takenOver ? '● You are chatting' : '● Replying automatically'}</small>
                    </div>
                    <button
                      type="button"
                      className="wa-tk"
                      aria-pressed={takenOver}
                      onClick={handleTakeOver}
                    >
                      {takenOver ? 'Resume bot' : 'Take over chat'}
                    </button>
                  </div>

                  <div className="wa-ms" aria-live="polite">
                    {feed.map((item, idx) => {
                      if (item.kind === 'typing') {
                        return (
                          <div key={`typing-${idx}`} className="wa-ty">
                            <i />
                            <i />
                            <i />
                          </div>
                        );
                      }
                      if (item.kind === 'sys') {
                        return (
                          <div
                            key={`sys-${idx}`}
                            className={`wa-sy ${item.ok ? 'wa-ok' : ''}`}
                          >
                            {item.text}
                          </div>
                        );
                      }
                      const isBot = item.sender === 'b';
                      return (
                        <div key={`msg-${idx}`} className={`wa-m ${isBot ? 'wa-b' : ''}`}>
                          {item.text}
                          <i>
                            {item.time}
                            {isBot ? <b> ✓✓</b> : null}
                          </i>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
              <span className="wa-fc wa-fc1">✓ Lead saved to Google Sheets</span>
              <span className="wa-fc wa-fc2">🔔 Sales team alerted</span>
            </div>
          </div>
        </header>

        <section className="wa-section" style={{ paddingTop: '20px' }}>
          <div className="wa-wrap">
            <h2>
              Leads don’t wait. <em>Neither should you.</em>
            </h2>
            <p className="wa-lead">
              A customer messages at 9:47 PM. By morning they have messaged three other businesses.
              Here is who replies first.
            </p>
            <div className="wa-rc">
              <div className="wa-rr wa-s">
                <span>
                  A busy team <small>whenever someone has time</small>
                </span>
                <div>
                  <i />
                </div>
              </div>
              <div className="wa-rr wa-f">
                <span>
                  Your WhatsApp automation <small>in seconds</small>
                </span>
                <div>
                  <i />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="uses" className="wa-section" style={{ paddingTop: 0 }}>
          <div className="wa-wrap">
            <h2>
              Four things it does for you, <em>every day</em>
            </h2>
            <p className="wa-lead">
              Each one starts when a customer does something, and ends with your team knowing
              exactly what to do.
            </p>
            <div className="wa-rp">
              <div className="wa-rw">
                <div>
                  <h3>Ad leads</h3>
                  <small>Click-to-WhatsApp campaigns</small>
                </div>
                <div className="wa-fw">
                  <b>Customer taps your Instagram or Facebook ad</b>
                  <i>→</i>
                  <b>Instant greeting</b>
                  <i>→</i>
                  <b>2–3 questions: city, budget, timing</b>
                  <i>→</i>
                  <b>Right salesperson alerted</b>
                </div>
              </div>

              <div className="wa-rw">
                <div>
                  <h3>Bookings</h3>
                  <small>Appointments and site visits</small>
                </div>
                <div className="wa-fw">
                  <b>Customer asks for a slot</b>
                  <i>→</i>
                  <b>Picks from free times</b>
                  <i>→</i>
                  <b>Instant confirmation</b>
                  <i>→</i>
                  <b>Reminder before the visit</b>
                </div>
              </div>

              <div className="wa-rw">
                <div>
                  <h3>Payments</h3>
                  <small>Invoices, dispatch, reminders</small>
                </div>
                <div className="wa-fw">
                  <b>Order is placed</b>
                  <i>→</i>
                  <b>GST invoice PDF sent</b>
                  <i>→</i>
                  <b>UPI payment link</b>
                  <i>→</i>
                  <b>Polite reminder if unpaid</b>
                </div>
              </div>

              <div className="wa-rw">
                <div>
                  <h3>Team inbox</h3>
                  <small>One number, many people</small>
                </div>
                <div className="wa-fw">
                  <b>Chats arrive on one official number</b>
                  <i>→</i>
                  <b>Sorted by city or category</b>
                  <i>→</i>
                  <b>Right team member replies</b>
                  <i>→</i>
                  <b>No chat is lost</b>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="wa-section" style={{ paddingTop: 0 }}>
          <div className="wa-wrap">
            <h2>
              Messages that <em>send themselves</em>
            </h2>
            <p className="wa-lead">
              Write them once. They go out at the right moment, to the right person.
            </p>
            <div className="wa-cg">
              <div>
                <small>Welcome</small>
                <p>Hi Priya! 👋 Thanks for contacting Sunrise Realty. How can we help today?</p>
              </div>
              <div>
                <small>Slot booked</small>
                <p>✅ Booked! Tuesday, 6:30 PM at our Andheri clinic. Reply 2 to reschedule.</p>
              </div>
              <div>
                <small>Invoice</small>
                <p>📄 Invoice #1042 for ₹42,000 is attached. Pay in one tap with this UPI link.</p>
              </div>
              <div>
                <small>Payment reminder</small>
                <p>A gentle reminder: your payment of ₹42,000 is due tomorrow. Thank you! 🙏</p>
              </div>
              <div>
                <small>Renewal</small>
                <p>Your policy renews in 5 days. Tap here to renew without any paperwork.</p>
              </div>
              <div>
                <small>Review request</small>
                <p>Thanks for visiting us! How was your experience? ⭐⭐⭐⭐⭐</p>
              </div>
            </div>
          </div>
        </section>

        <section className="wa-section" style={{ paddingTop: 0 }}>
          <div className="wa-wrap">
            <h2>
              Every enquiry lands <em>where you already work</em>
            </h2>
            <p className="wa-lead">
              No copying and pasting. WhatsApp talks to the tools your team already uses.
            </p>
            <div className="wa-hub">
              <svg
                viewBox="0 0 820 400"
                role="img"
                aria-label="WhatsApp connects to Google Sheets, your customer list, Razorpay and UPI, Tally and billing, email alerts and your website"
              >
                <g stroke="#bfe5cd" strokeWidth="2" strokeDasharray="6 6" fill="none">
                  <path d="M410 200 L130 70" />
                  <path d="M410 200 L130 200" />
                  <path d="M410 200 L130 330" />
                  <path d="M410 200 L690 70" />
                  <path d="M410 200 L690 200" />
                  <path d="M410 200 L690 330" />
                </g>
                <circle cx="410" cy="200" r="74" fill="#18a558" />
                <circle
                  cx="410"
                  cy="200"
                  r="92"
                  fill="none"
                  stroke="#18a558"
                  strokeOpacity=".25"
                  strokeWidth="2"
                />
                <text
                  x="410"
                  y="196"
                  textAnchor="middle"
                  style={{
                    fill: '#fff',
                    fontFamily: 'Lexend, system-ui, sans-serif',
                    fontSize: '19px',
                    fontWeight: 600,
                  }}
                >
                  Your
                </text>
                <text
                  x="410"
                  y="220"
                  textAnchor="middle"
                  style={{
                    fill: '#fff',
                    fontFamily: 'Lexend, system-ui, sans-serif',
                    fontSize: '19px',
                    fontWeight: 600,
                  }}
                >
                  WhatsApp
                </text>
                <g className="wa-hub-nodes" fill="#fff" stroke="#dfe9ec" strokeWidth="1.5">
                  <rect x="30" y="46" width="200" height="48" rx="24" />
                  <rect x="30" y="176" width="200" height="48" rx="24" />
                  <rect x="30" y="306" width="200" height="48" rx="24" />
                  <rect x="590" y="46" width="200" height="48" rx="24" />
                  <rect x="590" y="176" width="200" height="48" rx="24" />
                  <rect x="590" y="306" width="200" height="48" rx="24" />
                </g>
                <text x="130" y="76" textAnchor="middle">
                  Google Sheets
                </text>
                <text x="130" y="206" textAnchor="middle">
                  Your customer list (CRM)
                </text>
                <text x="130" y="336" textAnchor="middle">
                  Email alerts
                </text>
                <text x="690" y="76" textAnchor="middle">
                  Razorpay &amp; UPI links
                </text>
                <text x="690" y="206" textAnchor="middle">
                  Tally &amp; billing software
                </text>
                <text x="690" y="336" textAnchor="middle">
                  Your website
                </text>
              </svg>
            </div>
          </div>
        </section>

        <section className="wa-section" style={{ paddingTop: 0 }}>
          <div className="wa-wrap">
            <h2>
              Built to keep your number <em>safe</em>
            </h2>
            <p className="wa-lead">
              Cheap bulk-message tools can get your number banned. We build the safe, official kind.
            </p>
            <div className="wa-sf">
              <div className="wa-sr">
                <span>Official WhatsApp Business API</span>
                <span className="wa-sw" />
              </div>
              <div className="wa-sr">
                <span>Approved message templates</span>
                <span className="wa-sw" />
              </div>
              <div className="wa-sr">
                <span>Only people who message you or agree to hear from you</span>
                <span className="wa-sw" />
              </div>
              <div className="wa-sr">
                <span>Your team can take over any chat</span>
                <span className="wa-sw" />
              </div>
              <div className="wa-sr wa-off">
                <span>Bought phone number lists</span>
                <span className="wa-sw" />
              </div>
              <div className="wa-sr wa-off">
                <span>Bulk blasting to strangers</span>
                <span className="wa-sw" />
              </div>
            </div>
          </div>
        </section>

        <section className="wa-section" style={{ paddingTop: 0 }}>
          <div className="wa-wrap">
            <h2>
              The full package, <em>ticked off</em>
            </h2>
            <div className="wa-pk" ref={packageRef}>
              {PACKAGE_ITEMS.map((item, idx) => (
                <p key={item} className={idx < tickedCount ? 'wa-on' : ''}>
                  {item}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section className="wa-section" style={{ paddingTop: 0 }}>
          <div className="wa-wrap">
            <h2>
              From messy chats to clean automation in <em>15–20 days</em>
            </h2>
            <div className="wa-sp">
              <div>
                <b>✓</b>
                <small>Step 01</small>
                <h3>Audit your chats</h3>
                <p>
                  We review the top 10 questions your team answers every day and plan the ideal
                  flow.
                </p>
              </div>
              <div>
                <b>✓✓</b>
                <small>Step 02</small>
                <h3>Connect &amp; templates</h3>
                <p>
                  We set up your official WhatsApp Business connection and approved message
                  templates.
                </p>
              </div>
              <div className="wa-r">
                <b>✓✓</b>
                <small>Step 03</small>
                <h3>Build the bot</h3>
                <p>
                  We build the chat flow, AI backup replies and the lead logging to your sheet or
                  customer list.
                </p>
              </div>
              <div className="wa-r">
                <b>✓✓</b>
                <small>Step 04</small>
                <h3>Test &amp; go live</h3>
                <p>Tested end to end with your team, then 60 days of free support.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="wa-section" style={{ paddingTop: 0 }}>
          <div className="wa-wrap">
            <div className="wa-cm">
              <h2>
                Send a message. See it <em>reply</em>.
              </h2>
              <p className="wa-lead">
                Tell us about your business and we will show the automation working on your own
                WhatsApp.
              </p>
              <div className="wa-bx">
                <input
                  id="msg"
                  type="text"
                  value={businessMsg}
                  onChange={(e) => setBusinessMsg(e.target.value)}
                  placeholder="e.g. I run a clinic in Thane"
                  aria-label="Tell us about your business"
                />
                <a
                  className="wa-btn"
                  href={demoWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Request live demo
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="wa-section" style={{ paddingTop: 0 }}>
          <div className="wa-wrap wa-fq">
            <div>
              <h2>Questions we hear</h2>
              <p className="wa-lead">Still unsure? Call +91 9322208664.</p>
            </div>
            <div>
              {FAQS.map((faq) => (
                <details key={faq.q} open={faq.defaultOpen}>
                  <summary>{faq.q}</summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="wa-wrap">
            <div className="wa-rel">
              <Link to="/ai-agent-development">
                <div>
                  AI Agent Development India
                  <small>Train AI assistants on your prices, catalogue and FAQs</small>
                </div>
                →
              </Link>
              <Link to="/ai-calling-agents">
                <div>
                  AI Calling Agents
                  <small>Follow up on form leads by phone in Hindi and English</small>
                </div>
                →
              </Link>
              <Link to="/custom-software-development">
                <div>
                  Custom Software Development
                  <small>Connect WhatsApp updates to GST billing and order systems</small>
                </div>
                →
              </Link>
              <Link to="/blog/whatsapp-automation-for-business">
                <div>
                  Blog: WhatsApp Automation Guide
                  <small>What automation can and cannot do for Indian businesses</small>
                </div>
                →
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
