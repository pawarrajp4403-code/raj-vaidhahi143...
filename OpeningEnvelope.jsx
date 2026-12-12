import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { MandalaBackdrop } from './RoyalOrnaments';

export function OpeningEnvelope({ couple, onBeforeOpen, onOpened }) {
  const [stage, setStage] = useState('sealed'); // 'sealed' | 'opening' | 'done'
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    if (onBeforeOpen) onBeforeOpen();
    setStage('opening');
    timerRef.current = window.setTimeout(() => {
      setStage('done');
      onOpened();
    }, 4850);
  };

  const handleSkip = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (stage === 'sealed' && onBeforeOpen) onBeforeOpen();
    setStage('done');
    onOpened();
  };

  if (stage === 'done') return null;

  const groomInitial = (couple.groomName || 'R').trim().charAt(0).toUpperCase();
  const brideInitial = (couple.brideName || 'V').trim().charAt(0).toUpperCase();
  const isOpening = stage === 'opening';

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={isOpening ? { opacity: [1, 1, 0] } : { opacity: 1 }}
      transition={
        isOpening
          ? { duration: 4.85, times: [0, 0.8, 1], ease: [0.22, 1, 0.36, 1] }
          : undefined
      }
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 150,
        background:
          'radial-gradient(circle at 50% 42%, #8F1B36 0%, #5B0F23 52%, #2B0510 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem',
        overflow: 'hidden',
        willChange: 'opacity',
        backfaceVisibility: 'hidden',
      }}
    >
      {/* Large Geometric Mandala Ring Backdrop */}
      <MandalaBackdrop
        opacity={0.18}
        style={{
          position: 'absolute',
          width: 'min(840px, 150vw)',
          height: 'min(840px, 150vw)',
        }}
      />

      {/* Ambient Golden Sparkles */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {[
          { top: '14%', left: '16%', delay: '0s' },
          { top: '22%', right: '18%', delay: '0.8s' },
          { bottom: '20%', left: '20%', delay: '1.4s' },
          { bottom: '16%', right: '15%', delay: '0.4s' },
          { top: '48%', left: '9%', delay: '1.1s' },
          { top: '46%', right: '9%', delay: '1.8s' },
        ].map((pos, idx) => (
          <span
            key={idx}
            style={{
              position: 'absolute',
              ...pos,
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: 'radial-gradient(circle, #FFF7D6 0%, #D4AF37 70%, transparent 100%)',
              boxShadow: '0 0 16px rgba(246, 231, 193, 0.9)',
              animation: `sparklePulse 3s ease-in-out ${pos.delay} infinite`,
            }}
          />
        ))}
      </div>

      {/* Top Invitation Text & Couple Script Header (fades smoothly when opening) */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={isOpening ? { opacity: 0, y: -14 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        style={{
          textAlign: 'center',
          marginBottom: 'clamp(1.2rem, 3vw, 1.85rem)',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <p
          className="font-display"
          style={{
            margin: '0 0 0.35rem',
            color: '#F3DFAC',
            fontSize: 'clamp(0.75rem, 2vw, 0.92rem)',
            letterSpacing: '0.32em',
            textTransform: 'uppercase',
          }}
        >
          {couple.envelopePrompt}
        </p>
        <div
          className="font-script"
          style={{
            fontSize: 'clamp(2.35rem, 6.2vw, 3.35rem)',
            color: '#FFF7E8',
            lineHeight: 1.08,
            textShadow: '0 4px 18px rgba(0, 0, 0, 0.28)',
          }}
        >
          {couple.groomName} &amp; {couple.brideName}
        </div>
      </motion.div>

      {/* 3D Physical Envelope Container (no overflow:hidden so flap & card rise cleanly above!) */}
      <motion.div
        initial={{ scale: 0.94, opacity: 0, y: 14 }}
        animate={
          isOpening
            ? { scale: 1, opacity: 1, y: 58 }
            : { scale: 1, opacity: 1, y: 0 }
        }
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'relative',
          width: 'min(430px, 88vw)',
          height: 'clamp(260px, 50vw, 295px)',
          perspective: 1400,
          zIndex: 4,
          willChange: 'transform',
        }}
      >
        {/* Layer 1: Envelope Back Body */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 1,
            borderRadius: '14px',
            background: 'linear-gradient(155deg, #841835 0%, #580D22 100%)',
            border: '1.5px solid rgba(235, 198, 114, 0.72)',
            boxShadow:
              '0 28px 65px rgba(15, 2, 6, 0.58), 0 0 36px rgba(212, 175, 55, 0.16)',
          }}
        />

        {/* Layer 2: Rising Ivory Invitation Card (tucked inside pocket, rises smoothly up) */}
        <motion.div
          animate={
            isOpening
              ? { y: -124 }
              : { y: 0 }
          }
          transition={{
            duration: 1.55,
            delay: 1.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            position: 'absolute',
            left: '6.5%',
            right: '6.5%',
            top: '6%',
            bottom: '6%',
            zIndex: 2,
            borderRadius: '10px',
            background: 'linear-gradient(180deg, #FFFFFF 0%, #FCF6EA 100%)',
            border: '1.5px solid rgba(212, 175, 55, 0.78)',
            boxShadow: '0 10px 30px rgba(28, 4, 10, 0.32)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-start',
            textAlign: 'center',
            padding: '1.25rem 1rem 0',
            willChange: 'transform',
            backfaceVisibility: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 7,
              border: '1px solid rgba(212, 175, 55, 0.34)',
              borderRadius: '6px',
              pointerEvents: 'none',
            }}
          />

          <span
            className="font-script"
            style={{
              fontSize: 'clamp(1.7rem, 4.8vw, 2.25rem)',
              color: '#5A0F24',
              lineHeight: 1.12,
            }}
          >
            {couple.groomName} &amp; {couple.brideName}
          </span>

          <div
            style={{
              width: 72,
              height: 1,
              margin: '0.42rem auto 0.48rem',
              background: 'linear-gradient(90deg, transparent, #C6972C, transparent)',
            }}
          />

          <span
            className="font-display"
            style={{
              fontSize: 'clamp(0.6rem, 1.5vw, 0.72rem)',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: '#9C7420',
              fontWeight: 600,
            }}
          >
            {couple.envelopePrompt}
          </span>
        </motion.div>

        {/* Layer 3: Stationary Front V-Pocket Folds (always stays in front of lower half of card) */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '14px',
            overflow: 'hidden',
            zIndex: 3,
            pointerEvents: 'none',
          }}
        >
          <svg viewBox="0 0 430 295" preserveAspectRatio="none" style={{ width: '100%', height: '100%', display: 'block' }}>
            <defs>
              <linearGradient id="pocketSide" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#941C3D" />
                <stop offset="100%" stopColor="#651027" />
              </linearGradient>
              <linearGradient id="pocketBottom" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#A62145" />
                <stop offset="100%" stopColor="#72142D" />
              </linearGradient>
            </defs>
            <polygon
              points="0,0 215,162 0,295"
              fill="url(#pocketSide)"
              stroke="rgba(243, 223, 172, 0.55)"
              strokeWidth="1.2"
            />
            <polygon
              points="430,0 215,162 430,295"
              fill="url(#pocketSide)"
              stroke="rgba(243, 223, 172, 0.55)"
              strokeWidth="1.2"
            />
            <polygon
              points="0,295 215,142 430,295"
              fill="url(#pocketBottom)"
              stroke="rgba(243, 223, 172, 0.68)"
              strokeWidth="1.35"
            />
          </svg>
        </div>

        {/* Layer 4: Top Triangular Flap — flips smoothly UP 180° above envelope */}
        <motion.div
          initial={{ rotateX: 0, zIndex: 5 }}
          animate={
            isOpening
              ? { rotateX: 180, zIndex: 1 }
              : { rotateX: 0, zIndex: 5 }
          }
          transition={{
            rotateX: { duration: 1.05, delay: 0.25, ease: [0.22, 1, 0.36, 1] },
            zIndex: { delay: 0.72, duration: 0.01 },
          }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '58%',
            transformOrigin: 'top center',
            transformStyle: 'preserve-3d',
            pointerEvents: 'none',
            willChange: 'transform',
          }}
        >
          <svg viewBox="0 0 430 172" preserveAspectRatio="none" style={{ width: '100%', height: '100%', display: 'block' }}>
            <defs>
              <linearGradient id="flapGradRef" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#9C1F41" />
                <stop offset="100%" stopColor="#681129" />
              </linearGradient>
            </defs>
            <polygon
              points="0,0 430,0 215,168"
              fill="url(#flapGradRef)"
              stroke="#E5C57B"
              strokeOpacity="0.82"
              strokeWidth="1.6"
            />
          </svg>
        </motion.div>

        {/* Layer 5: Interactive Golden Wax Seal */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '54%',
            transform: 'translate(-50%, -50%)',
            zIndex: 6,
          }}
        >
          <motion.button
            type="button"
            onClick={handleOpen}
            aria-label="Break golden wax seal to open wedding invitation"
            animate={
              isOpening
                ? { scale: [1, 1.15, 0.6], opacity: [1, 1, 0] }
                : { scale: [1, 1.035, 1] }
            }
            transition={
              isOpening
                ? { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
                : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
            }
            style={{
              width: 82,
              height: 82,
              borderRadius: '50%',
              border: '2px solid rgba(255, 248, 220, 0.85)',
              background:
                'radial-gradient(circle at 32% 30%, #FFF7D6 0%, #E7C363 40%, #C08F27 78%, #8C6413 100%)',
              boxShadow:
                '0 10px 26px rgba(0, 0, 0, 0.42), 0 0 28px rgba(243, 223, 172, 0.65), inset 0 2px 5px rgba(255, 255, 255, 0.72)',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#4A091B',
              willChange: 'transform, opacity',
            }}
          >
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                border: '1px solid rgba(74, 9, 27, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span className="font-serif" style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '0.04em' }}>
                {groomInitial}♥{brideInitial}
              </span>
            </div>
          </motion.button>
        </div>
      </motion.div>

      {/* Bottom OPEN INVITATION Pill CTA (fades cleanly when clicked) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={isOpening ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{
          marginTop: 'clamp(1.6rem, 3.8vw, 2.3rem)',
          textAlign: 'center',
          position: 'relative',
          zIndex: 4,
          pointerEvents: isOpening ? 'none' : 'auto',
        }}
      >
        <button
          type="button"
          className="btn-royal-gold"
          onClick={handleOpen}
          disabled={stage !== 'sealed'}
          style={{
            padding: '0.92rem 2.35rem',
            boxShadow: '0 10px 32px rgba(235, 198, 114, 0.42)',
          }}
        >
          <Sparkles size={16} />
          <span>Open Invitation</span>
        </button>
      </motion.div>

      {isOpening && (
        <button
          type="button"
          onClick={handleSkip}
          style={{
            position: 'fixed',
            bottom: 20,
            right: 20,
            zIndex: 10,
            background: 'rgba(36, 4, 13, 0.72)',
            border: '1px solid rgba(243, 223, 172, 0.45)',
            color: '#F6E7C1',
            borderRadius: '999px',
            padding: '0.4rem 0.9rem',
            fontSize: '0.75rem',
            cursor: 'pointer',
          }}
        >
          Continue →
        </button>
      )}
    </motion.div>
  );
}
