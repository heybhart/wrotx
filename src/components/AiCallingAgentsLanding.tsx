import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHead } from './PageHead';
import {
  PlanInquiryModal,
  VOICE_RATES,
  formatInr,
  type AiPlanId,
  type VoiceTier,
} from './PlanInquiryModal';
import { SampleCallSlip } from './SampleCallSlip';
import { getServicePageMeta } from '../config/seo';
import { usePreviewModal } from '../context/PreviewModalContext';
import type { ServicePageData } from '../data/servicePagesData';
import rec1 from '../assets/recording 1.aac';
import rec2 from '../assets/Recording 2.aac';
import rec3 from '../assets/recording 3.aac';

interface AiCallingAgentsLandingProps {
  page: ServicePageData;
}

interface ScenarioItem {
  id: string;
  num: string;
  title: string;
  desc: string;
  header: string;
  result: string;
  messages: Array<[sender: 'c' | 'a', text: string]>;
}

const SCENARIOS: ScenarioItem[] = [
  {
    id: 'after-hours',
    num: '01',
    title: 'After-hours & overflow reception',
    desc: 'No caller hears a busy tone after 7 PM, on Sundays, or when your desk is occupied.',
    header: 'AFTER-HOURS · 10:12 PM',
    result: '✓ Booked · WhatsApp confirmation sent',
    messages: [
      ['c', 'Hello? Kya abhi koi hai? Mujhe appointment chahiye.'],
      ['a', 'Namaste! Boliye, main aapki kaise madad karun? Kaunse din aana chahenge?'],
      ['c', 'Kal shaam ko.'],
      ['a', 'Kal shaam 6:30 ka slot khaali hai. Book kar doon?'],
      ['c', 'Haan, kar do.'],
    ],
  },
  {
    id: 'lead-callback',
    num: '02',
    title: 'Instant lead callbacks',
    desc: 'Call web-form and Meta ad leads within 30 seconds to confirm budget and location.',
    header: 'LEAD CALLBACK · 28 SEC AFTER FORM',
    result: '✓ Lead qualified · options sent on WhatsApp',
    messages: [
      ['a', 'Hi! You just enquired about our 2 BHK flats. Is this a good time to talk?'],
      ['c', 'Yes, go ahead.'],
      ['a', 'Great. What budget and area are you looking at?'],
      ['c', 'Around 70 lakh, in Virar.'],
      ['a', 'Noted! I am sending matching options on WhatsApp right now.'],
    ],
  },
  {
    id: 'reminders',
    num: '03',
    title: 'Appointment reminders',
    desc: 'Fewer no-shows for clinics, labs, salons and service centres, with easy rescheduling.',
    header: 'REMINDER · DAY BEFORE',
    result: '✓ Rescheduled · calendar updated',
    messages: [
      ['a', 'Namaste! Kal shaam 6 baje aapka appointment hai. Confirm karun?'],
      ['c', 'Kal nahi, parso rakh do.'],
      ['a', 'Theek hai, parso shaam 6 baje reschedule kar diya hai.'],
      ['a', 'Confirmation aapko WhatsApp par bhej diya gaya hai.'],
    ],
  },
  {
    id: 'enquiries',
    num: '04',
    title: 'Real estate & education enquiries',
    desc: 'Handle weekend enquiry spikes smoothly in Hindi, English or mixed Hinglish.',
    header: 'ENQUIRY DESK · SUNDAY 11 AM',
    result: '✓ Details sent · counsellor call booked',
    messages: [
      ['c', 'Mujhe admission ke baare mein jaanna hai.'],
      ['a', 'Zaroor! Kaunsi class ke liye jaanna chahte hain?'],
      ['c', 'Class 9.'],
      ['a', 'Fees aur batch timings abhi WhatsApp par bhej di gayi hain. Counsellor se baat karni ho to bataiye.'],
      ['c', 'Haan, kal call karwa do.'],
    ],
  },
];

const VOICE_NOTES = [
  { label: 'Real estate enquiry · Hinglish', duration: '[1:05]', src: rec1 },
  { label: 'Clinic, after hours · Hindi', duration: '[0:48]', src: rec2 },
  { label: 'Appointment reminder · English', duration: '[0:36]', src: rec3 },
];

function formatAudioDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `[${mins}:${secs < 10 ? '0' : ''}${secs}]`;
}

const VOICE_NOTE_BARS = VOICE_NOTES.map((_, k) =>
  Array.from({ length: 34 }, (__, i) => ({
    height: `${(25 + Math.abs(Math.sin(i * 0.55 + k)) * 75).toFixed(2)}%`,
    delay: `${(-((i * 29 + k * 17) % 70) / 100).toFixed(2)}s`,
  }))
);

const INCLUDED_CHIPS = [
  'Natural Hindi, Hinglish & Indian English',
  'Works with your current business number',
  'Live transfer to your team',
  'WhatsApp & email summary after every call',
  'Strict rules on your prices & policies',
  'Books into your calendar & customer list',
  'Full testing before launch',
  '60 days free support',
];

const LAUNCH_STEPS = [
  {
    num: '01',
    title: 'Script & languages',
    desc: 'Greeting style, when to switch between Hindi and English, questions to ask, when to transfer.',
  },
  {
    num: '02',
    title: 'Voice & phone line',
    desc: 'We set up phone routing and teach the voice your local words.',
  },
  {
    num: '03',
    title: 'WhatsApp & lists',
    desc: 'Every call sends the number, summary and booked slot to your team.',
  },
  {
    num: '04',
    title: 'Live pilot',
    desc: 'Tested on real calls with your team, then handed over.',
  },
];

type PlanCardId = Exclude<AiPlanId, 'Custom'>;

interface PricingPlan {
  name: PlanCardId;
  desc: string;
  unit: string;
  credits?: number;
  setupFee?: number;
  stamp?: string;
  hot?: boolean;
  ctaLabel: string;
  specs: Array<[label: string, value: string]>;
  extraSpecs: Array<[label: string, value: string]>;
}

const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Starter',
    desc: 'Pay as you go, no long-term commitment.',
    unit: 'Month',
    credits: 1000,
    setupFee: 15000,
    ctaLabel: 'Add credits',
    specs: [
      ['One-time setup', '₹15,000'],
      ['Recharge', '1,000 credits'],
      ['Commitment', 'None'],
    ],
    extraSpecs: [
      ['Lines', '2'],
      ['Calling number', '1 free'],
      ['Credit validity', '30 days'],
    ],
  },
  {
    name: 'Growth',
    desc: 'Half the setup fee for regular calling.',
    unit: 'Month',
    credits: 2000,
    setupFee: 7500,
    stamp: 'RECOMMENDED',
    hot: true,
    ctaLabel: 'Start Growth',
    specs: [
      ['One-time setup', '₹7,500'],
      ['Recharge', '2,000 credits'],
      ['Commitment', '6 months'],
    ],
    extraSpecs: [
      ['Lines', '2'],
      ['Calling number', '1 free'],
      ['Credit validity', '6-month term'],
    ],
  },
  {
    name: 'Scale',
    desc: 'For high-volume calling teams.',
    unit: 'Month',
    credits: 5000,
    setupFee: 0,
    stamp: 'FREE SETUP',
    ctaLabel: 'Start Scale',
    specs: [
      ['One-time setup', '₹0'],
      ['Recharge', '5,000 / month'],
      ['Commitment', '6 months'],
    ],
    extraSpecs: [
      ['Lines', '2'],
      ['Calling number', '1 free'],
      ['Credit validity', '6-month term'],
    ],
  },
  {
    name: 'Enterprise',
    desc: 'For teams that need 10+ lines.',
    unit: 'priced around your volume',
    ctaLabel: 'Contact sales',
    specs: [
      ['One-time setup', 'Custom'],
      ['Recharge', 'Custom'],
      ['Commitment', 'Custom'],
    ],
    extraSpecs: [
      ['Lines', '10+'],
      ['Calling number', 'Included'],
      ['Credit validity', 'Custom'],
    ],
  },
];

const COMPARISON_ROWS: Array<{
  label: string;
  values: [string, string, string, string];
  highlightIdx?: number;
}> = [
  { label: 'Monthly credits', values: ['1,000', '2,000', '5,000', 'Custom'] },
  { label: 'Signature voice', values: ['₹6 / min', '₹6 / min', '₹6 / min', 'Custom'] },
  { label: 'Premium voice', values: ['₹7 / min', '₹7 / min', '₹7 / min', 'Custom'] },
  { label: 'One-time setup', values: ['₹15,000', '₹7,500', 'Free', 'Custom'], highlightIdx: 2 },
  { label: 'Commitment', values: ['None', '6 months', '6 months', 'Custom'] },
  { label: 'Calling lines', values: ['2', '2', '2', '10+'] },
  { label: 'Calling number', values: ['1 free', '1 free', '1 free', 'Included'] },
  { label: 'Credit validity', values: ['30 days', '6-month term', '6-month term', 'Custom'] },
];

const FAQS = [
  {
    q: 'How much does an AI calling agent cost in India?',
    a: 'WrotX charges a one-time setup fee of ₹15,000. Calls use prepaid credits at ₹6 per minute, so 500 minutes cost ₹3,000 and 1,000 minutes cost ₹6,000.',
    defaultOpen: true,
  },
  {
    q: 'Can the voice agent speak both Hindi and English?',
    a: 'Yes. It speaks Hindi, Hinglish and Indian English, and can switch language during the call to match the caller.',
  },
  {
    q: 'Can it transfer the call to a human staff member?',
    a: 'Yes. For urgent or complex calls, it can transfer the caller live to your team’s mobile number.',
  },
  {
    q: 'How long does setup take?',
    a: 'Most voice agents are tested and live within 15 to 20 days, with 60 days of free support after launch.',
  },
  {
    q: 'Can it work with my existing business phone number?',
    a: 'Yes. It works alongside your existing business number or an Indian virtual phone line.',
  },
  {
    q: 'What if the AI does not know an answer?',
    a: 'It follows a script with strict rules for your prices and policies, so it never guesses. If it is unsure, it takes a message or transfers the call to your team.',
  },
];

export const AiCallingAgentsLanding: React.FC<AiCallingAgentsLandingProps> = ({ page }) => {
  const { openPreviewModal } = usePreviewModal();
  const [activePlanModal, setActivePlanModal] = useState<{
    plan: AiPlanId;
    voice: VoiceTier;
  } | null>(null);
  const [planVoices, setPlanVoices] = useState<Record<PlanCardId, VoiceTier>>({
    Starter: 'signature',
    Growth: 'signature',
    Scale: 'signature',
    Enterprise: 'signature',
  });
  const [expandedPlans, setExpandedPlans] = useState<Record<PlanCardId, boolean>>({
    Starter: false,
    Growth: false,
    Scale: false,
    Enterprise: false,
  });
  const meta = getServicePageMeta(page);

  // Scenarios animated chat playback
  const [activeScenario, setActiveScenario] = useState(0);
  const [visibleMessages, setVisibleMessages] = useState(0);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scenario = SCENARIOS[activeScenario];

    if (reducedMotion) {
      setVisibleMessages(scenario.messages.length);
      setShowResult(true);
      return;
    }

    setVisibleMessages(0);
    setShowResult(false);

    const timers: number[] = [];
    const stepMs = 750;
    scenario.messages.forEach((_, idx) => {
      timers.push(
        window.setTimeout(() => {
          setVisibleMessages(idx + 1);
        }, idx * stepMs + 150)
      );
    });

    timers.push(
      window.setTimeout(() => {
        setShowResult(true);
      }, scenario.messages.length * stepMs + 250)
    );

    timers.push(
      window.setTimeout(() => {
        setActiveScenario((prev) => (prev + 1) % SCENARIOS.length);
      }, scenario.messages.length * stepMs + 3200)
    );

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [activeScenario]);

  // Voice note cards playback
  const [activeVoiceIndex, setActiveVoiceIndex] = useState<number | null>(null);
  const [voiceDurations, setVoiceDurations] = useState<Record<number, string>>({});
  const [voiceNoteHint, setVoiceNoteHint] = useState('');
  const audioElsRef = useRef<Array<HTMLAudioElement | null>>([]);

  useEffect(() => {
    return () => {
      audioElsRef.current.forEach((au) => {
        au?.pause();
      });
    };
  }, []);

  const handleToggleVoice = (idx: number) => {
    audioElsRef.current.forEach((au, key) => {
      if (au && key !== idx) {
        au.pause();
      }
    });

    const audio = audioElsRef.current[idx];
    if (!audio) return;

    setVoiceNoteHint('');
    if (audio.paused) {
      audio
        .play()
        .then(() => setActiveVoiceIndex(idx))
        .catch(() => setVoiceNoteHint('Tap play again to listen to this call sample.'));
    } else {
      audio.pause();
      setActiveVoiceIndex(null);
    }
  };

  // Phone input for CTA WhatsApp link
  const [phoneInput, setPhoneInput] = useState('');
  const trimmedPhone = phoneInput.trim();
  const demoWhatsappUrl =
    'https://wa.me/919322208664?text=' +
    encodeURIComponent(
      'Hi WrotX! I would like to request a live demo of an AI calling agent.' +
        (trimmedPhone ? ` My number is ${trimmedPhone}.` : '')
    );

  const currentScenario = SCENARIOS[activeScenario];

  return (
    <>
      <PageHead meta={meta} />

      <div className="aca-page">
        <header className="aca-hero">
          <div className="aca-wrap">
            <div>
              <p className="aca-crumb">
                <Link to="/">Home</Link> › AI Calling Agents India
              </p>
              <h1>
                AI Calling Agents for Indian Businesses in <em>Hindi &amp; English</em>
              </h1>
              <p className="aca-lead">
                Answer every inbound call and follow up on leads in seconds. Natural Hindi, Hinglish
                and Indian English voice agents that never get tired, busy or put anyone on hold.
              </p>
              <div className="aca-hero-actions">
                <button
                  type="button"
                  className="aca-btn"
                  onClick={() => openPreviewModal('voice')}
                >
                  Request live demo
                </button>
                <a
                  href="#plans"
                  className="aca-btn-sec"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('plans')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  View plans
                </a>
              </div>
              <div className="aca-facts">
                <div>
                  <b>₹15,000</b>one-time setup
                </div>
                <div>
                  <b>₹6</b>per calling minute
                </div>
                <div>
                  <b>15–20 days</b>to go live
                </div>
                <div>
                  <b>60 days</b>free support
                </div>
              </div>
            </div>

            <SampleCallSlip />
          </div>
        </header>

        <div className="aca-vs">
          <div className="aca-g">
            <div className="aca-old">
              <div className="aca-in">
                <span className="aca-tag">The old way</span>
                <h2>Press 1 for waiting. Press 2 for more waiting.</h2>
                <ul>
                  <li>Press 1 for sales</li>
                  <li>Press 2 for support</li>
                  <li>Press 3 to hear this menu again</li>
                  <li>Your call is important to us</li>
                </ul>
              </div>
            </div>
            <div className="aca-new">
              <div className="aca-in">
                <span className="aca-tag">With a WrotX voice agent</span>
                <h2>
                  Just talk. It <em>understands.</em>
                </h2>
                <ul>
                  <li>“Namaste, boliye!”</li>
                  <li>Understands Hindi, Hinglish and English</li>
                  <li>Answers, books and follows up</li>
                  <li>Summary lands on your WhatsApp</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <section id="jobs" className="aca-section">
          <div className="aca-wrap">
            <span className="aca-pill">What it does</span>
            <h2>
              One voice agent. <em>Four jobs.</em>
            </h2>
            <p className="aca-lead">Tap a job and watch a real-style call play out.</p>
            <div className="aca-sn">
              <div className="aca-sb">
                {SCENARIOS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={activeScenario === idx}
                    onClick={() => setActiveScenario(idx)}
                  >
                    <b>{item.num}</b>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
              <div className="aca-chat" aria-live="polite">
                <div className="aca-ch">{currentScenario.header}</div>
                {currentScenario.messages.map(([sender, text], idx) => (
                  <div
                    key={`${currentScenario.id}-${idx}`}
                    className={`aca-m ${sender === 'a' ? 'aca-a' : ''} ${
                      idx < visibleMessages ? 'aca-on' : ''
                    }`}
                  >
                    {text}
                  </div>
                ))}
                <div className={`aca-res ${showResult ? 'aca-on' : ''}`}>
                  {currentScenario.result}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="aca-section aca-lock">
          <div className="aca-wrap aca-lk">
            <div>
              <span className="aca-pill">After every call</span>
              <h2>
                Your phone <em>buzzes</em> with the result
              </h2>
              <p className="aca-lead">
                You get a short summary and a recording link on WhatsApp or email, the booking goes
                in your calendar, and the caller is added to your customer list (CRM). No guesswork.
              </p>
            </div>
            <div className="aca-nots">
              <div className="aca-nt1">
                <small>
                  <span>WhatsApp</span>
                  <span>now</span>
                </small>
                <b>📞 New call · Rahul S.</b>
                Wants Saturday appointment. Booked 11:00 AM ✓{' '}
                <span style={{ color: 'var(--aca-teal)', fontWeight: 600 }}>▶ 1:24 recording</span>
              </div>
              <div className="aca-nt1">
                <small>
                  <span>Calendar</span>
                  <span>now</span>
                </small>
                <b>11:00 AM · Rahul S.</b>
                Appointment added automatically
              </div>
              <div className="aca-nt1">
                <small>
                  <span>Customer list</span>
                  <span>now</span>
                </small>
                <b>New lead added</b>
                Priya · 2 BHK, Virar · budget around ₹70 L
              </div>
            </div>
          </div>
        </section>

        <section className="aca-section">
          <div className="aca-wrap aca-spd">
            <div className="aca-ring" aria-hidden="true">
              <svg viewBox="0 0 240 240">
                <circle className="aca-bg" cx="120" cy="120" r="110" />
                <circle className="aca-fg" cx="120" cy="120" r="110" />
              </svg>
              <b>
                30s
                <small>to first call</small>
              </b>
            </div>
            <div>
              <span className="aca-pill">Speed to lead</span>
              <h2>
                Your lead hasn’t even <em>closed the tab.</em>
              </h2>
              <p className="aca-lead">
                Many leads wait hours for a callback, and by then they have called someone else.
                Your voice agent rings within about 30 seconds of a form being filled, while your
                business is still fresh in their mind.
              </p>
            </div>
          </div>
        </section>

        <div className="aca-mq" aria-hidden="true">
          <div>
            <span className="aca-dv">नमस्ते</span>
            <span>Hello</span>
            <span>Namaste ji</span>
            <span className="aca-dv">बोलिए</span>
            <span>How can I help?</span>
            <span>Kaise hain aap?</span>
            <span className="aca-dv">धन्यवाद</span>
            <span>Thank you</span>
            <span className="aca-dv">नमस्ते</span>
            <span>Hello</span>
            <span>Namaste ji</span>
            <span className="aca-dv">बोलिए</span>
            <span>How can I help?</span>
            <span>Kaise hain aap?</span>
            <span className="aca-dv">धन्यवाद</span>
            <span>Thank you</span>
          </div>
        </div>

        <section className="aca-section">
          <div className="aca-wrap">
            <span className="aca-pill">Hear it</span>
            <h2>
              Press play. <em>No sales pitch.</em>
            </h2>
            <p className="aca-lead">Short voice notes from real-style calls.</p>
            <div className="aca-vn">
              {VOICE_NOTES.map((note, idx) => {
                const isOn = activeVoiceIndex === idx;
                return (
                  <div
                    key={note.label}
                    className="aca-vc"
                    data-src={note.src}
                    data-on={isOn ? '1' : '0'}
                  >
                    <audio
                      ref={(el) => {
                        audioElsRef.current[idx] = el;
                      }}
                      src={note.src}
                      preload="metadata"
                      onLoadedMetadata={(e) => {
                        const dur = e.currentTarget.duration;
                        if (Number.isFinite(dur) && dur > 0) {
                          setVoiceDurations((prev) => ({
                            ...prev,
                            [idx]: formatAudioDuration(dur),
                          }));
                        }
                      }}
                      onEnded={() => setActiveVoiceIndex(null)}
                    />
                    <small>{note.label}</small>
                    <div className="aca-vb">
                      <button
                        type="button"
                        aria-label={`Play call ${idx + 1}`}
                        onClick={() => handleToggleVoice(idx)}
                      >
                        {isOn ? '❚❚' : '▶'}
                      </button>
                      <div className="aca-w">
                        {VOICE_NOTE_BARS[idx].map((bar, bIdx) => (
                          <i
                            key={bIdx}
                            style={
                              {
                                height: bar.height,
                                '--s': bar.delay,
                              } as React.CSSProperties
                            }
                          />
                        ))}
                      </div>
                      <span>{voiceDurations[idx] ?? note.duration}</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="aca-note">{voiceNoteHint}</p>
          </div>
        </section>

        <section className="aca-section" style={{ paddingTop: 0 }}>
          <div className="aca-wrap">
            <span className="aca-pill">Included</span>
            <h2>
              What you get with <em>every agent</em>
            </h2>
            <div className="aca-cp">
              {INCLUDED_CHIPS.map((chip) => (
                <span key={chip}>{chip}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="aca-section" style={{ paddingTop: 0 }}>
          <div className="aca-wrap">
            <span className="aca-pill">How we launch</span>
            <h2>
              On air in <em>15–20 days</em>
            </h2>
            <div className="aca-st">
              {LAUNCH_STEPS.map((step) => (
                <div key={step.num} data-n={step.num}>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="plans" className="aca-plans">
          <div className="aca-plans-inner">
            <header>
              <h2 className="aca-plans-title">
                Plans for every <span>calling volume</span>
              </h2>
              <p className="aca-plans-sub">
                AI voice calling that never asks for a chai break. 1 credit = 1 minute of calling.
              </p>
            </header>

            <div className="aca-plans-grid">
              {PRICING_PLANS.map((plan) => {
                const voice = planVoices[plan.name];
                const rate = VOICE_RATES[voice];
                const isCustomPlan = plan.credits === undefined || plan.setupFee === undefined;
                const creditsTotal = !isCustomPlan ? plan.credits! * rate : null;
                const grandTotal = !isCustomPlan ? creditsTotal! + plan.setupFee! : null;
                const isExpanded = expandedPlans[plan.name];
                const extraId = `plan-extra-${plan.name.toLowerCase()}`;

                return (
                  <section
                    key={plan.name}
                    className={`aca-plan-wrap ${plan.hot ? 'aca-plan-hot' : ''}`}
                  >
                    <div className="aca-plan-slip">
                      {plan.stamp && <span className="aca-plan-stamp">{plan.stamp}</span>}
                      <div className="aca-plan-head">
                        <h3>{plan.name}</h3>
                        <p className="aca-plan-desc">{plan.desc}</p>
                      </div>
                      <div className="aca-plan-price-block">
                        <div className="aca-plan-price">
                          {!isCustomPlan ? `${plan.credits!.toLocaleString('en-IN')} credits /` : 'Custom'}
                          <small>{plan.unit}</small>
                        </div>
                      </div>
                      <div className="aca-voice-box" role="group" aria-label={`${plan.name} voice options`}>
                        <div className="aca-voice-title">
                          {isCustomPlan ? 'Voice pricing' : 'Choose your voice'}
                        </div>
                        {(['signature', 'premium'] as const).map((tier) => {
                          const selected = voice === tier;
                          const label = tier === 'signature' ? 'Signature voice' : 'Premium voice';
                          const tierPrice = isCustomPlan ? 'Custom' : `₹${VOICE_RATES[tier]} / min`;
                          return (
                            <button
                              key={tier}
                              type="button"
                              aria-pressed={selected}
                              onClick={() =>
                                setPlanVoices((prev) => ({ ...prev, [plan.name]: tier }))
                              }
                              className={`aca-voice-opt ${selected ? 'is-selected' : ''}`}
                            >
                              <span className="aca-voice-name">
                                <i className="aca-voice-dot" aria-hidden="true" />
                                {label}
                              </span>
                              <b>{tierPrice}</b>
                            </button>
                          );
                        })}
                      </div>
                      <dl className="aca-details">
                        {plan.specs.map(([label, value]) => (
                          <div key={label} className="aca-plan-row">
                            <dt>{label}</dt>
                            <dd>{value}</dd>
                          </div>
                        ))}
                      </dl>
                      {isExpanded && (
                        <dl id={extraId} className="aca-details aca-extra">
                          {plan.extraSpecs.map(([label, value]) => (
                            <div key={label} className="aca-plan-row">
                              <dt>{label}</dt>
                              <dd>{value}</dd>
                            </div>
                          ))}
                        </dl>
                      )}
                      <button
                        type="button"
                        className="aca-more-toggle"
                        aria-expanded={isExpanded}
                        aria-controls={extraId}
                        onClick={() =>
                          setExpandedPlans((prev) => ({ ...prev, [plan.name]: !prev[plan.name] }))
                        }
                      >
                        <span>{isExpanded ? 'View less details' : 'View more details'}</span>
                        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <path
                            d="m3 6 5 5 5-5"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                      <div className="aca-plan-total">
                        <div className="aca-total-label">
                          Total
                          <small>
                            {creditsTotal !== null && plan.setupFee !== undefined
                              ? `${formatInr(creditsTotal)} + ${formatInr(plan.setupFee)} setup`
                              : 'Tailored to your requirements'}
                          </small>
                        </div>
                        <strong>{grandTotal !== null ? formatInr(grandTotal) : 'Custom'}</strong>
                      </div>
                      <button
                        type="button"
                        className="aca-plan-btn"
                        onClick={() => setActivePlanModal({ plan: plan.name, voice })}
                      >
                        {plan.ctaLabel}
                      </button>
                    </div>
                  </section>
                );
              })}
            </div>

            <section className="aca-comparison" id="compare">
              <div className="aca-comparison-head">
                <div>
                  <h3>Compare plan details</h3>
                  <p>See what&apos;s included across every plan.</p>
                </div>
              </div>
              <div className="aca-comparison-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Plan details</th>
                      <th>Starter</th>
                      <th>Growth</th>
                      <th>Scale</th>
                      <th>Enterprise</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARISON_ROWS.map((row) => (
                      <tr key={row.label}>
                        <td>{row.label}</td>
                        {row.values.map((val, idx) => (
                          <td
                            key={idx}
                            className={row.highlightIdx === idx ? 'aca-compare-hl' : undefined}
                          >
                            {val}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <div className="aca-plan-custom">
              <div>
                <div className="aca-plan-custom-title">Need a plan stitched to your size?</div>
                <div className="aca-plan-custom-sub">
                  Tell us your call volume, lines and budget. We’ll customise any plan.
                </div>
              </div>
              <button
                type="button"
                className="aca-plan-custom-btn"
                onClick={() => setActivePlanModal({ plan: 'Custom', voice: 'signature' })}
              >
                Customise my plan
              </button>
            </div>

            <div className="aca-plan-meta">
              <span>15–20 days to go live</span>
              <span>60 days free support</span>
              <span>₹500 / month per extra line</span>
            </div>

            <p className="aca-plan-note">
              Prices are before GST. Starter credits are valid for 30 days, and unused credits carry
              forward when you recharge on time. Growth and Scale credits carry forward month to
              month and expire at the end of the 6-month term; a monthly recharge is mandatory. On
              all three plans, a missed due date gets a 7-day grace period, then calling pauses. If
              still unpaid 21 days later, the free number is disconnected, and Starter credits
              expire. Leaving Growth or Scale before 6 months means paying the waived setup fee for
              the remaining months.
            </p>
          </div>
        </section>

        <section className="aca-section" style={{ paddingTop: '56px' }}>
          <div className="aca-wrap">
            <div className="aca-cta" id="demo">
              <span className="aca-pill aca-cta-pill">Free live demo</span>
              <h2>
                Let your phone ring for the <em>right reasons</em>
              </h2>
              <p className="aca-lead">
                Share your number and we will arrange a live call from an AI agent built for your
                business.
              </p>
              <div className="aca-tc">
                <input
                  id="ph"
                  type="tel"
                  inputMode="tel"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  placeholder="Your mobile number"
                  aria-label="Your mobile number"
                />
                <a
                  className="aca-btn"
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

        <section className="aca-section" style={{ paddingTop: 0 }}>
          <div className="aca-wrap aca-fq">
            <div>
              <h2>Questions we hear</h2>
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

          <div className="aca-wrap">
            <div className="aca-rel">
              <Link to="/ai-agent-development">
                <div>
                  AI Agent Development
                  <small>Add website and chat assistants to your voice agent</small>
                </div>
                →
              </Link>
              <Link to="/whatsapp-automation">
                <div>
                  WhatsApp Automation
                  <small>Follow up every call with a WhatsApp brochure</small>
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
              <Link to="/contact">
                <div>
                  Talk to Team
                  <small>Request a live demo for your industry</small>
                </div>
                →
              </Link>
            </div>
          </div>
        </section>
      </div>

      <PlanInquiryModal
        isOpen={activePlanModal !== null}
        initialPlan={activePlanModal?.plan ?? 'Starter'}
        initialVoice={activePlanModal?.voice ?? 'signature'}
        onClose={() => setActivePlanModal(null)}
      />
    </>
  );
};
