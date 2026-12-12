import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarClock, Edit3 } from 'lucide-react';
import { MandalaBackdrop, OrnamentalDivider } from './RoyalOrnaments';

function computeTimeLeft(targetIso) {
  const targetMs = new Date(targetIso).getTime();
  if (Number.isNaN(targetMs)) {
    return { valid: false, days: 0, hours: 0, minutes: 0, seconds: 0, reached: false };
  }
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { valid: true, days: 0, hours: 0, minutes: 0, seconds: 0, reached: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { valid: true, days, hours, minutes, seconds, reached: false };
}

export function CountdownTimer({ couple, isGuestView, onOpenStudio }) {
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(couple.weddingDateISO));

  useEffect(() => {
    setTimeLeft(computeTimeLeft(couple.weddingDateISO));
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(couple.weddingDateISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [couple.weddingDateISO]);

  const boxes = [
    { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section id="countdown" className="section-shell section-burgundy">
      <MandalaBackdrop
        opacity={0.09}
        style={{
          position: 'absolute',
          width: 560,
          height: 560,
          top: '50%',
          left: '50%',
          marginTop: -280,
          marginLeft: -280,
        }}
      />

      <div className="container-royal" style={{ textAlign: 'center' }}>
        <div className="section-header" style={{ marginBottom: '2.2rem' }}>
          <div className="section-eyebrow">✦ Counting Every Auspicious Moment ✦</div>
          <h2 className="section-title gold-foil-text">Wedding Countdown</h2>
          <OrnamentalDivider light />
          <p className="section-subtitle">
            {couple.isDateConfirmed
              ? `Counting down to ${couple.weddingDateLabel}`
              : 'Live countdown powered by an editable placeholder wedding date until the auspicious muhurat is finalized.'}
          </p>
        </div>

        <div style={{ marginBottom: '1.8rem' }}>
          <span className="placeholder-pill">
            <CalendarClock size={14} />
            <span>{couple.weddingDateLabel}</span>
          </span>
        </div>

        {timeLeft.reached ? (
          <div
            className="font-script"
            style={{
              fontSize: 'clamp(2.2rem, 5vw, 3.2rem)',
              color: '#F6E7C1',
              padding: '1.5rem 0',
            }}
          >
            The Sacred Celebration Has Begun!
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(68px, 160px))',
              justifyContent: 'center',
              gap: 'clamp(0.7rem, 2.5vw, 1.5rem)',
            }}
          >
            {boxes.map((box, i) => (
              <motion.div
                key={box.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                style={{
                  padding: 'clamp(1.1rem, 3vw, 1.85rem) 0.5rem',
                  borderRadius: '18px',
                  background:
                    'linear-gradient(160deg, rgba(111, 21, 46, 0.85) 0%, rgba(36, 4, 13, 0.92) 100%)',
                  border: '1px solid rgba(212, 175, 55, 0.56)',
                  boxShadow:
                    '0 18px 36px rgba(10, 1, 4, 0.45), inset 0 0 22px rgba(212, 175, 55, 0.1)',
                }}
              >
                <div
                  className="font-display gold-foil-text"
                  style={{
                    fontSize: 'clamp(1.9rem, 5.5vw, 3.35rem)',
                    fontWeight: 700,
                    lineHeight: 1.05,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {box.value}
                </div>
                <div
                  style={{
                    marginTop: '0.45rem',
                    fontSize: 'clamp(0.68rem, 1.6vw, 0.82rem)',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: '#F6DCE1',
                    fontWeight: 500,
                  }}
                >
                  {box.label}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {!isGuestView && (
          <div style={{ marginTop: '1.9rem' }}>
            <button
              type="button"
              onClick={() => onOpenStudio('general')}
              className="btn-royal-outline"
              style={{
                color: '#F6E7C1',
                borderColor: 'rgba(243, 223, 172, 0.52)',
                background: 'rgba(255, 255, 255, 0.05)',
                padding: '0.52rem 1.2rem',
                fontSize: '0.74rem',
              }}
            >
              <Edit3 size={13} />
              <span>Edit Wedding Date</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
