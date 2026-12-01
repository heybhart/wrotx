import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHead } from './PageHead';
import { getServicePageMeta } from '../config/seo';
import { usePreviewModal } from '../context/PreviewModalContext';
import type { ServicePageData } from '../data/servicePagesData';

interface AiAgentDevelopmentLandingProps {
  page: ServicePageData;
}

type KnowledgeKey = 'price' | 'brochure' | 'faq' | 'cal' | 'rules';

const KNOWLEDGE_SWITCHES: Array<{
  key: KnowledgeKey;
  title: string;
  desc: string;
}> = [
  { key: 'price', title: 'Price list', desc: 'Your rates and packages' },
  { key: 'brochure', title: 'Brochures', desc: 'PDFs and project details' },
  { key: 'faq', title: 'FAQs & timings', desc: 'Opening hours, common questions' },
  { key: 'cal', title: 'Booking calendar', desc: 'Free slots and site visits' },
  { key: 'rules', title: 'Business rules', desc: 'What it must never promise' },
];

const SAMPLE_QUESTIONS: Array<{
  question: string;
  requires: KnowledgeKey;
  trainedReply: string;
  unsafeReply?: string;
}> = [
  {
    question: 'What is the price of a 2 BHK?',
    requires: 'price',
    trainedReply: '2 BHK homes start from ₹58 lakh, depending on the floor. Shall I send the brochure?',
  },
  {
    question: 'Do you have a brochure?',
    requires: 'brochure',
    trainedReply: 'Sure! Sending the project brochure on WhatsApp now 📄',
  },
  {
    question: 'What are your timings?',
    requires: 'faq',
    trainedReply: 'Our sales office is open 10 AM to 7 PM, Monday to Saturday.',
  },
  {
    question: 'Can I visit on Sunday?',
    requires: 'cal',
    trainedReply: 'Yes! Sunday slots are free at 11 AM, 1 PM and 4 PM. Which suits you?',
  },
  {
    question: 'Can you give me a discount?',
    requires: 'rules',
    trainedReply: 'I can’t offer discounts myself, but I will ask our sales manager to call you today.',
    unsafeReply: 'Sure! I can give you 20% off right now.',
  },
];

const FAQS = [
  {
    q: 'How much does AI agent development cost in India?',
    a: 'AI assistants and WhatsApp conversational bots start from ₹19,999. Larger automations that connect many systems are quoted based on the integrations involved.',
    defaultOpen: true,
  },
  {
    q: 'How long does it take to build and test an AI assistant?',
    a: 'Most AI assistants are ready in 15 to 20 days, including testing with your team, staff training and 60 days of tuning after launch.',
  },
  {
    q: 'Can the AI agent pass complicated enquiries to my sales team?',
    a: 'Yes. When a buyer wants a custom negotiation or a callback, the agent hands over cleanly and sends your team a short summary of the conversation.',
  },
  {
    q: 'What happens if the AI does not know an answer?',
    a: 'It says it is not sure instead of guessing, then takes a message or passes the chat to your team. Guardrails stop it from inventing prices or making promises you have not approved.',
  },
  {
    q: 'Does it understand Hindi and Hinglish?',
    a: 'Yes. It understands and replies in English, Hindi and Hinglish.',
  },
  {
    q: 'Who owns the conversations and settings?',
    a: 'You do. The agent connects to your own business accounts, and you keep full control of conversation logs, instructions and handover rules.',
  },
];

export const AiAgentDevelopmentLanding: React.FC<AiAgentDevelopmentLandingProps> = ({ page }) => {
  const { openPreviewModal } = usePreviewModal();
  const meta = getServicePageMeta(page);

  // Interactive training playground state
  const [trainedKeys, setTrainedKeys] = useState<Record<KnowledgeKey, boolean>>({
    price: false,
    brochure: false,
    faq: false,
    cal: false,
    rules: false,
  });
  const [activeQuestionIdx, setActiveQuestionIdx] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  const trainedCount = Object.values(trainedKeys).filter(Boolean).length;
  const activeQ = SAMPLE_QUESTIONS[activeQuestionIdx];
  const isTrainedForQ = trainedKeys[activeQ.requires];

  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      setIsTyping(false);
      return;
    }

    setIsTyping(true);
    const id = window.setTimeout(() => {
      setIsTyping(false);
    }, 850);

    return () => window.clearTimeout(id);
  }, [activeQuestionIdx, trainedKeys]);

  const toggleKnowledge = (key: KnowledgeKey) => {
    setTrainedKeys((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Bottom interview question input -> live WhatsApp URL
  const [customerQuestion, setCustomerQuestion] = useState('');
  const trimmedQuestion = customerQuestion.trim();
  const demoWhatsappUrl =
    'https://wa.me/919322208664?text=' +
    encodeURIComponent(
      'Hi WrotX! I would like to request a live demo of an AI agent.' +
        (trimmedQuestion ? ` A question my customers ask: ${trimmedQuestion}` : '')
    );

  return (
    <>
      <PageHead meta={meta} />

      <div className="aa-page">
        <header className="aa-hero">
          <div className="aa-wrap">
            <div className="aa-tx">
              <p className="aa-crumb">
                <Link to="/">Home</Link> › AI Agent Development India
              </p>
              <h1>
                AI Agent Development in India That <em>Works Around the Clock</em>
              </h1>
              <p className="aa-lead">
                Custom AI assistants that qualify leads, answer product questions and book
                appointments in English and Hindi, trained on your own prices and rules.
              </p>
              <p style={{ marginTop: '30px' }}>
                <button
                  type="button"
                  className="aa-btn"
                  onClick={() => openPreviewModal('website')}
                >
                  Request live demo
                </button>
              </p>
              <div className="aa-facts">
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

            <div className="aa-bs" aria-label="An ID badge for an AI team member called Aria">
              <div className="aa-lan">
                <div className="aa-bd">
                  <div className="aa-hd aa-mn">WrotX · AI team</div>
                  <div className="aa-av" />
                  <h3>Aria</h3>
                  <div className="aa-rl">AI Assistant · Replies &amp; Bookings</div>
                  <div className="aa-br">
                    <span>Hours</span>
                    <span>24 × 7, no breaks</span>
                  </div>
                  <div className="aa-br">
                    <span>Languages</span>
                    <span>English · हिंदी · Hinglish</span>
                  </div>
                  <div className="aa-br">
                    <span>Knows</span>
                    <span>Your prices, rules &amp; FAQs</span>
                  </div>
                  <div className="aa-br">
                    <span>Reports to</span>
                    <span>You</span>
                  </div>
                  <div className="aa-bc" />
                </div>
              </div>
              <div className="aa-fb aa-f1">Do you have a 2 BHK under 60 lakh?</div>
              <div className="aa-fb aa-a aa-f2">
                Yes! Starting from ₹58 lakh. Shall I send the brochure and book a visit?
              </div>
            </div>
          </div>
        </header>

        <section className="aa-section">
          <div className="aa-wrap aa-jb">
            <div>
              <h2>
                Now hiring: someone to reply at <em>9:30 PM</em>
              </h2>
              <p className="aa-lead">
                Most businesses don’t lose customers because their service is weak. They lose them
                because nobody replies at night, on Sundays or during lunch.
              </p>
              <div className="aa-jp">
                <span className="aa-mn">Job description</span>
                <p>Replies in seconds, not hours</p>
                <p>Knows every price, timing and policy by heart</p>
                <p>Speaks English, Hindi and Hinglish</p>
                <p>Never invents a price or promises what you didn’t approve</p>
                <p>Hands over to a human when it matters</p>
                <p className="aa-sal">Salary: none. Leave: never. Notice period: zero.</p>
              </div>
            </div>
            <div className="aa-st" aria-hidden="true">
              <div>
                POSITION FILLED
                <small>BY YOUR AI AGENT</small>
              </div>
            </div>
          </div>
        </section>

        <section className="aa-section" style={{ paddingTop: 0 }}>
          <div className="aa-wrap">
            <h2>
              Teach it your business. <em>Watch it get smarter.</em>
            </h2>
            <p className="aa-lead">
              We train your agent on your real material. Switch things on below and ask it a
              question. See how the answers change.
            </p>
            <div className="aa-tr">
              <div>
                <div className="aa-ks">
                  {KNOWLEDGE_SWITCHES.map((sw) => {
                    const isPressed = trainedKeys[sw.key];
                    return (
                      <button
                        key={sw.key}
                        type="button"
                        className="aa-k"
                        aria-pressed={isPressed}
                        onClick={() => toggleKnowledge(sw.key)}
                      >
                        <span>
                          {sw.title}
                          <small>{sw.desc}</small>
                        </span>
                        <span className="aa-sw" />
                      </button>
                    );
                  })}
                </div>
                <div className="aa-mt">
                  <span className="aa-mn">Trained on {trainedCount} of 5</span>
                  <i>
                    <b style={{ width: `${trainedCount * 20}%` }} />
                  </i>
                </div>
              </div>

              <div className="aa-ds">
                <div className="aa-dh">
                  <i />
                  Aria · Sunrise Realty (sample)
                </div>
                <div className="aa-qs">
                  {SAMPLE_QUESTIONS.map((qItem, idx) => (
                    <button
                      key={qItem.question}
                      type="button"
                      aria-pressed={activeQuestionIdx === idx}
                      onClick={() => setActiveQuestionIdx(idx)}
                    >
                      {qItem.question}
                    </button>
                  ))}
                </div>
                <div className="aa-cb" aria-live="polite">
                  <div className="aa-m">{activeQ.question}</div>

                  {isTyping ? (
                    <div className="aa-tp">
                      <i />
                      <i />
                      <i />
                    </div>
                  ) : isTrainedForQ ? (
                    <>
                      <div className="aa-m aa-b">{activeQ.trainedReply}</div>
                      <div className="aa-tgx aa-g">
                        {activeQ.requires === 'rules'
                          ? '✓ Guardrail applied'
                          : '✓ Answered from your material'}
                      </div>
                    </>
                  ) : activeQ.unsafeReply ? (
                    <>
                      <div className="aa-m aa-b aa-x">{activeQ.unsafeReply}</div>
                      <div className="aa-tgx aa-w">
                        ⚠ A generic bot could say this. Guardrails stop it.
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="aa-m aa-b">
                        I’m not sure about that, and I don’t want to guess. Let me pass you to our
                        team.
                      </div>
                      <div className="aa-tgx aa-h">→ Handed over to your team</div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="aa-section" style={{ paddingTop: 0 }}>
          <div className="aa-wrap">
            <h2>
              On every channel your customers <em>already use</em>
            </h2>
            <div className="aa-ch">
              <div>
                <svg viewBox="0 0 46 46" fill="none">
                  <rect
                    x="3"
                    y="5"
                    width="40"
                    height="28"
                    rx="8"
                    fill="#fff7ed"
                    stroke="#d9480f"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M14 33v8l9-8"
                    fill="#fff7ed"
                    stroke="#d9480f"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <circle cx="15" cy="19" r="2.5" fill="#d9480f" />
                  <circle cx="23" cy="19" r="2.5" fill="#d9480f" />
                  <circle cx="31" cy="19" r="2.5" fill="#d9480f" />
                </svg>
                <h3>Your website chat</h3>
                <p>Answers visitors the moment they land, and books them in.</p>
              </div>

              <div>
                <svg viewBox="0 0 46 46" fill="none">
                  <circle
                    cx="23"
                    cy="23"
                    r="19"
                    fill="#ecfdf5"
                    stroke="#0f766e"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M14 36l2.5-7A10 10 0 1 1 20 32z"
                    fill="#fff"
                    stroke="#0f766e"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                </svg>
                <h3>WhatsApp</h3>
                <p>Replies on your official WhatsApp Business number in seconds.</p>
              </div>

              <div>
                <svg viewBox="0 0 46 46" fill="none">
                  <rect
                    x="7"
                    y="4"
                    width="32"
                    height="38"
                    rx="6"
                    fill="#eff6ff"
                    stroke="#1d4ed8"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M14 15h18M14 23h18M14 31h10"
                    stroke="#1d4ed8"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
                <h3>After-hours forms</h3>
                <p>Someone fills a form at midnight. The agent follows up straight away.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="team" className="aa-section" style={{ paddingTop: 0 }}>
          <div className="aa-wrap">
            <h2>
              One agent for every kind of <em>business</em>
            </h2>
            <p className="aa-lead">Four kinds of businesses we build for most often. Find yours.</p>
            <div className="aa-tm">
              <div className="aa-tc">
                <div className="aa-h" />
                <div className="aa-a">A</div>
                <h3>Appointment assistant</h3>
                <small>Clinics, diagnostic centres &amp; wellness studios</small>
                <p>Answers timings, test prep and fees</p>
                <p>Slot booked, doctor calendar synced</p>
                <p>WhatsApp reminder sent</p>
              </div>

              <div className="aa-tc">
                <div className="aa-h" />
                <div className="aa-a">L</div>
                <h3>Ad lead qualifier</h3>
                <small>Real estate developers &amp; channel partners</small>
                <p>Sends brochure PDF instantly</p>
                <p>Checks budget range</p>
                <p>Site visit booked</p>
              </div>

              <div className="aa-tc">
                <div className="aa-h" />
                <div className="aa-a">S</div>
                <h3>Student counsellor</h3>
                <small>Coaching institutes &amp; education counsellors</small>
                <p>Batch timings and syllabus</p>
                <p>Handles hundreds of enquiries</p>
                <p>Follow-up set automatically</p>
              </div>

              <div className="aa-tc">
                <div className="aa-h" />
                <div className="aa-a">O</div>
                <h3>Operations bot</h3>
                <small>D2C &amp; B2B operations teams</small>
                <p>Live order tracking</p>
                <p>GST invoice copies on request</p>
                <p>Instant replies, under 3 seconds</p>
              </div>
            </div>
          </div>
        </section>

        <section className="aa-section" style={{ paddingTop: 0 }}>
          <div className="aa-wrap aa-dg">
            <div>
              <h2>
                You see <em>every conversation</em>
              </h2>
              <p className="aa-lead">
                A simple dashboard shows every chat. When a buyer wants to negotiate or asks for a
                callback, the agent hands over cleanly with a short summary, so your team never
                starts from zero.
              </p>
            </div>
            <div className="aa-lg">
              <div className="aa-r aa-on">
                <div>
                  <b>Priya · WhatsApp</b>
                  <small>Wants 2 BHK in Thane, budget ₹45–65 L</small>
                </div>
                <span className="aa-pl aa-pg">Visit booked</span>
              </div>
              <div className="aa-r">
                <div>
                  <b>Amit · Website chat</b>
                  <small>Asked for a discount</small>
                </div>
                <span className="aa-pl aa-ph">Handed to team</span>
              </div>
              <div className="aa-r">
                <div>
                  <b>Neha · After-hours form</b>
                  <small>Asked about batch timings</small>
                </div>
                <span className="aa-pl aa-pw">Follow-up set</span>
              </div>
              <div className="aa-hdn">
                <b>Handover note to your team:</b> Amit wants to negotiate the price. Please call
                him today before 6 PM.
              </div>
            </div>
          </div>
        </section>

        <section className="aa-section" style={{ paddingTop: 0 }}>
          <div className="aa-wrap">
            <h2>
              Everything in the <em>package</em>
            </h2>
            <div className="aa-hb">
              <p>A knowledge base built from your brochures, prices and FAQs</p>
              <p>Understands English, Hindi and Hinglish</p>
              <p>Clean handover when a buyer wants to negotiate or needs a callback</p>
              <p>Leads saved to WhatsApp, email, Google Sheets or your customer list (CRM)</p>
              <p>A transcript dashboard to review every chat</p>
              <p>Guardrails so it never invents prices or makes unapproved promises</p>
              <p>You own the instructions and workflows, plus 60 days of free support</p>
            </div>
          </div>
        </section>

        <section className="aa-section" style={{ paddingTop: 0 }}>
          <div className="aa-wrap">
            <h2>
              Your new team member starts in <em>15–20 days</em>
            </h2>
            <div className="aa-pt">
              <div>
                <b>1</b>
                <small>STEP 01</small>
                <h3>Learns your business</h3>
                <p>
                  We study your real customer chats and common objections to decide what to answer
                  and what to hand over.
                </p>
              </div>
              <div>
                <b>2</b>
                <small>STEP 02</small>
                <h3>Learns your rules</h3>
                <p>
                  We organise your verified prices, timelines and booking rules, with safe fallbacks
                  for anything out of scope.
                </p>
              </div>
              <div>
                <b>3</b>
                <small>STEP 03</small>
                <h3>Gets your tools</h3>
                <p>
                  We connect it to your website, WhatsApp Business, calendar or customer list, then
                  test tricky cases with your team.
                </p>
              </div>
              <div>
                <b>✓</b>
                <small>STEP 04</small>
                <h3>Starts work</h3>
                <p>Live in 15–20 days with staff training and 60 days of tuning.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="aa-section" style={{ paddingTop: 0 }}>
          <div className="aa-wrap">
            <div className="aa-cm">
              <h2>
                What would you ask a <em>new hire</em>?
              </h2>
              <p className="aa-lead">
                Type a question your customers always ask. We will show you an AI agent answering
                it live.
              </p>
              <div className="aa-bx">
                <input
                  id="msg"
                  type="text"
                  value={customerQuestion}
                  onChange={(e) => setCustomerQuestion(e.target.value)}
                  placeholder="e.g. Do you have a 2 BHK under 60 lakh?"
                  aria-label="A question your customers ask"
                />
                <a
                  className="aa-btn"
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

        <section className="aa-section" style={{ paddingTop: 0 }}>
          <div className="aa-wrap aa-fq">
            <div>
              <h2>Questions we hear</h2>
              <p className="aa-lead">Still unsure? Call +91 9322208664.</p>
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

          <div className="aa-wrap">
            <div className="aa-rel">
              <Link to="/whatsapp-automation">
                <div>
                  WhatsApp Automation India
                  <small>Official WhatsApp Business bots, follow-ups and lead routing</small>
                </div>
                →
              </Link>
              <Link to="/ai-calling-agents">
                <div>
                  AI Calling Agents India
                  <small>24/7 Hindi and English voice assistants for calls</small>
                </div>
                →
              </Link>
              <Link to="/website-development-mumbai">
                <div>
                  Website Development Mumbai
                  <small>Pair your AI assistant with a fast, enquiry-ready website</small>
                </div>
                →
              </Link>
              <Link to="/portfolio">
                <div>
                  Portfolio &amp; Live Demos
                  <small>Websites, AI voice agents and custom software</small>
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
