import React, { useEffect, useRef, useState } from 'react';
import rec1 from '../assets/recording 1.aac';
import rec2 from '../assets/Recording 2.aac';
import rec3 from '../assets/recording 3.aac';
import rec4 from '../assets/Recording 4.aac';

interface CallSlip {
  t: string;
  a: string;
  l: string;
  s: string;
  d: string;
  n: string;
  audio: string;
}

const CALL_SLIPS: Record<string, { label: string; data: CallSlip }> = {
  re: {
    label: 'Real estate',
    data: {
      t: 'Meta lead · Real estate',
      a: 'Namaste Amit ji! Main WrotX real estate desk se bol raha hoon. Would you like to visit the sample flat this Saturday at 4 PM?',
      l: 'Yes, Saturday 4 PM works. Is parking included?',
      s: 'Booked',
      d: 'Sat, 4:00 PM · site visit',
      n: 'Calendar invite and WhatsApp recap sent',
      audio: rec1,
    },
  },
  dc: {
    label: 'Dental clinic',
    data: {
      t: 'Web form · Dental clinic',
      a: 'Good afternoon Priya, aapne teeth whitening ke liye enquiry ki thi. Kya Thursday 11 baje clinic mein consultation rakh doon?',
      l: 'Haan, 11 baje theek hai. Fees kitni hogi?',
      s: 'Booked',
      d: 'Thu, 11:00 AM · consultation',
      n: 'Reminder and clinic location sent on WhatsApp',
      audio: rec2,
    },
  },
  tr: {
    label: 'Travel agency',
    data: {
      t: 'Inbound call · Travel agency',
      a: 'Hello Rahul, you asked about a Goa trip for four people. Shall I send two package options on WhatsApp right now?',
      l: 'Yes please. Our budget is around ₹60,000.',
      s: 'Qualified',
      d: '₹60,000 budget · 4 travellers',
      n: 'Two packages sent, lead assigned to an agent',
      audio: rec3,
    },
  },
  ed: {
    label: 'Coaching institute',
    data: {
      t: 'Admission form · Coaching institute',
      a: 'Hi, welcome to WrotX Institute. Are you looking for the right classes to help you excel in your studies? I am here to help you with courses, batches, fees, and demo class bookings.',
      l: 'Yes, please share Class 10 batch timings and demo booking.',
      s: 'Booked',
      d: 'Tomorrow, 5:00 PM · demo class',
      n: 'Batch details sent on WhatsApp',
      audio: rec4,
    },
  },
};

export const SampleCallSlip: React.FC = () => {
  const [activeCallKey, setActiveCallKey] = useState<string>('re');
  const [isPrinting, setIsPrinting] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [isStamped, setIsStamped] = useState<boolean>(false);
  const [audioProgress, setAudioProgress] = useState<number>(0);
  const [currentWordIndex, setCurrentWordIndex] = useState<number>(-1);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const activeSlip = CALL_SLIPS[activeCallKey]?.data || CALL_SLIPS.re.data;
  const words = activeSlip.a.split(' ');

  const handleLangChange = (key: string) => {
    if (key === activeCallKey) return;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setHasStarted(false);
    setIsStamped(false);
    setAudioProgress(0);
    setCurrentWordIndex(-1);
    setActiveCallKey(key);
    setIsPrinting(true);
  };

  const togglePlayPause = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      // Starting or replaying resets the stamp to pending until words finish
      if (isStamped || audioProgress >= 1) {
        audioRef.current.currentTime = 0;
        setAudioProgress(0);
        setCurrentWordIndex(-1);
        setIsStamped(false);
      }
      setHasStarted(true);
      audioRef.current.play().catch(() => {});
    }
  };

  const handleAudioTimeUpdate = () => {
    if (!audioRef.current) return;
    const dur = audioRef.current.duration || 1;
    const cur = audioRef.current.currentTime;
    const p = Math.min(1, Math.max(0, cur / dur));
    setAudioProgress(p);
    setCurrentWordIndex(Math.min(words.length - 1, Math.floor(p * words.length)));
    if (p >= 0.98 && !isStamped) {
      setIsStamped(true);
    }
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
    setAudioProgress(1);
    setCurrentWordIndex(words.length);
    setIsStamped(true);
  };

  useEffect(() => {
    if (!isPrinting) return;
    const timer = window.setTimeout(() => setIsPrinting(false), 600);
    return () => window.clearTimeout(timer);
  }, [isPrinting]);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      audio?.pause();
    };
  }, []);

  return (
    <div className="pf-call-demo">
      <audio
        ref={audioRef}
        src={activeSlip.audio}
        onTimeUpdate={handleAudioTimeUpdate}
        onEnded={handleAudioEnded}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        preload="metadata"
      />

      <div className="pf-lang" role="group" aria-label="Business type">
        {Object.entries(CALL_SLIPS).map(([key, item]) => (
          <button
            key={key}
            type="button"
            aria-pressed={activeCallKey === key}
            onClick={() => handleLangChange(key)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="pf-slipw">
        <div
          className={`pf-slip pf-slip-clickable ${isPrinting ? 'print' : ''} ${
            isStamped ? 'is-stamp-impact' : ''
          }`}
          aria-live="polite"
          onClick={togglePlayPause}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              togglePlayPause();
            }
          }}
          aria-label={`${isPlaying ? 'Pause' : 'Play'} sample call recording`}
        >
          <div className="pf-top pf-mono flex items-center justify-between">
            <span>Sample call · {activeSlip.t}</span>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#f0480f] select-none">
              {isPlaying ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-[#f0480f] animate-ping" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <span className="text-[#f0480f]">▶</span>
                  <span>Click to play</span>
                </>
              )}
            </div>
          </div>

          <div className="w-full bg-slate-100 dark:bg-slate-200 h-1 rounded-full overflow-hidden mt-3 mb-1">
            <div
              className="bg-[#f0480f] h-full transition-all duration-100"
              style={{ width: `${Math.round(audioProgress * 100)}%` }}
            />
          </div>

          <p className={`pf-ag pf-ag-sync ${isPlaying || audioProgress > 0 ? 'sync-active' : ''}`}>
            <small className="pf-mono">AI agent</small>
            &ldquo;
            {words.map((word, wIdx) => {
              let cls = '';
              if (isPlaying || audioProgress > 0) {
                if (wIdx < currentWordIndex || audioProgress >= 1) {
                  cls = 'on';
                } else if (wIdx === currentWordIndex) {
                  cls = 'cur';
                }
              }
              return (
                <span key={wIdx} className={cls}>
                  {word}{' '}
                </span>
              );
            })}
            &rdquo;
          </p>

          <p className="pf-ld">&ldquo;{activeSlip.l}&rdquo;</p>

          <div className="pf-end">
            <span
              className={`pf-stamp ${
                isStamped ? 'is-stamped' : hasStarted ? 'is-pending' : ''
              }`}
            >
              {activeSlip.s}
            </span>
            <span>
              <b>{activeSlip.d}</b>
              <br />
              <span className="pf-mut">{activeSlip.n}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
