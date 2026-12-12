import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { MandalaBackdrop, FloralCorner } from './RoyalOrnaments';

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
    }, 5500);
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

  return (
    <motion.div
      initial={{ opacity: 1, scale: 1 }}
      animate={
        stage === 'opening'
          ? { opacity: [1, 1, 0], scale: [1, 1, 1.025] }
          : { opacity: 1, scale: 1 }
      }
      transition={
        stage === 'opening'
          ? { duration: 5.5, times: [0, 0.81, 1], ease: [0.22, 1, 0.36, 1] }
          : undefined
      }
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 150,
        background:
          'radial-gradient(circle at 50% 28%, #6D142D 0%, #3E0817 55%, #1E030A 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem',
        overflow: 'hidden',
        willChange: 'transform, opacity',
        backfaceVisibility: 'hidden',
      }}
    >
      {/* Ambient Rotating Mandala behind Envelope */}
      <MandalaBackdrop
        opacity={0.14}
        style={{
          position: 'absolute',
          width: 'min(760px, 140vw)',
          height: 'min(760px, 140vw)',
        }}
      />

      {/* Floating Golden Sparkles */}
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

      {/* Top Sacred Heading */}
      <motion.p
        initial={{ opacity: 0, y: -12 }}
        animate={stage === 'opening' ? { opacity: 0, y: -18 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="font-display"
        style={{
          margin: '0 0 1.4rem',
          color: '#F3DFAC',
          fontSize: 'clamp(0.75rem, 2vw, 0.92rem)',
          letterSpacing: '0.32em',
          textTransform: 'uppercase',
          textAlign: 'center',
          position: 'relative',
          zIndex: 2,
        }}
      >
        ✦ {couple.envelopePrompt} ✦
      </motion.p>

      {/* 3D Royal Wedding Envelope */}
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 18 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'relative',
          width: 'min(520px, 92vw)',
          height: 'clamp(320px, 56vw, 370px)',
          perspective: 1600,
          zIndex: 3,
        }}
      >
        {/* Envelope Back Body */}
        <motion.div
          animate={stage === 'opening' ? { y: 36, opacity: 0.45 } : { y: 0, opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '20px',
            background: 'linear-gradient(150deg, #621128 0%, #3E0817 65%, #27040E 100%)',
            border: '1.5px solid rgba(212, 175, 55, 0.68)',
            boxShadow:
              '0 32px 80px rgba(8, 1, 3, 0.72), 0 0 42px rgba(212, 175, 55, 0.18), inset 0 0 28px rgba(212, 175, 55, 0.12)',
            overflow: 'hidden',
          }}
        >
          <FloralCorner position="top-left" light />
          <FloralCorner position="top-right" light />
          <FloralCorner position="bottom-left" light />
          <FloralCorner position="bottom-right" light />
        </motion.div>

        {/* Inner Rising Invitation Card — rises slowly and cleanly in full unobstructed view */}
        <motion.div
          animate={
            stage === 'opening'
              ? {
                  y: [0, -140, -56],
                  scale: [1, 1.04, 1.12],
                  boxShadow: '0 32px 85px rgba(10, 1, 4, 0.78)',
                }
              : { y: 0, scale: 1 }
          }
          transition={{
            duration: 2.25,
            delay: 1.35,
            times: [0, 0.52, 1],
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{
            position: 'absolute',
            left: '5%',
            right: '5%',
            top: '8%',
            bottom: '8%',
            borderRadius: '16px',
            background: 'linear-gradient(180deg, #FFFDF8 0%, #F7EFE0 100%)',
            border: '2px solid rgba(212, 175, 55, 0.85)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '1.6rem 1.35rem',
            zIndex: stage === 'opening' ? 5 : 2,
            willChange: 'transform',
            backfaceVisibility: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 9,
              border: '1px solid rgba(212, 175, 55, 0.42)',
              borderRadius: '10px',
              pointerEvents: 'none',
            }}
          />
          <FloralCorner position="top-left" />
          <FloralCorner position="top-right" />
          <FloralCorner position="bottom-left" />
          <FloralCorner position="bottom-right" />

          <span
            className="font-script"
            style={{
              color: '#8D5B14',
              fontSize: 'clamp(1.45rem, 4vw, 1.95rem)',
              lineHeight: 1.2,
            }}
          >
            {couple.envelopePrompt}
          </span>
          <h1
            className="font-display"
            style={{
              margin: '0.45rem 0 0.35rem',
              color: '#4A091B',
              fontSize: 'clamp(1.7rem, 5vw, 2.55rem)',
              fontWeight: 700,
              letterSpacing: '0.1em',
            }}
          >
            {couple.groomName} <span style={{ color: '#C6972C' }}>&amp;</span> {couple.brideName}
          </h1>
          <p
            className="font-serif"
            style={{
              margin: '0 0 0.35rem',
              color: '#6E4A53',
              fontSize: 'clamp(0.98rem, 2.4vw, 1.16rem)',
              fontStyle: 'italic',
            }}
          >
            Royal Wedding Celebration
          </p>
          <span
            className="font-display"
            style={{
              marginTop: '0.25rem',
              fontSize: '0.68rem',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: '#9C7420',
              fontWeight: 600,
            }}
          >
            ✦ Welcome With Warm Blessings ✦
          </span>
        </motion.div>

        {/* Left & Right Diagonal Pocket Folds — slide gently down as card presents clearly */}
        <motion.div
          aria-hidden="true"
          animate={stage === 'opening' ? { y: 84, opacity: 0.22 } : { y: 0, opacity: 1 }}
          transition={{ duration: 1.45, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '20px',
            overflow: 'hidden',
            zIndex: 3,
            pointerEvents: 'none',
            willChange: 'transform, opacity',
          }}
        >
          <svg viewBox="0 0 520 360" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
            <polygon points="0,0 265,195 0,360" fill="#4D0B1E" stroke="rgba(212,175,55,0.42)" strokeWidth="1.2" />
            <polygon points="520,0 255,195 520,360" fill="#43091A" stroke="rgba(212,175,55,0.42)" strokeWidth="1.2" />
            <polygon points="0,360 260,168 520,360" fill="#5A0F24" stroke="rgba(212,175,55,0.58)" strokeWidth="1.4" />
          </svg>
        </motion.div>

        {/* Top 3D Animated Flap — slow, smooth uncurl */}
        <motion.div
          animate={
            stage === 'opening'
              ? { rotateX: -178, opacity: 0.35 }
              : { rotateX: 0, opacity: 1 }
          }
          transition={{ duration: 1.65, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '58%',
            transformOrigin: 'top center',
            transformStyle: 'preserve-3d',
            zIndex: stage === 'opening' ? 1 : 4,
            pointerEvents: 'none',
            willChange: 'transform, opacity',
          }}
        >
          <svg viewBox="0 0 520 210" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
            <defs>
              <linearGradient id="flapGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#721430" />
                <stop offset="100%" stopColor="#3B0716" />
              </linearGradient>
            </defs>
            <polygon
              points="0,0 520,0 260,204"
              fill="url(#flapGrad)"
              stroke="#D4AF37"
              strokeOpacity="0.72"
              strokeWidth="1.8"
            />
          </svg>
        </motion.div>

        {/* Interactive Golden Wax Seal */}
        <motion.button
          type="button"
          onClick={handleOpen}
          aria-label="Break golden wax seal to open wedding invitation"
          animate={
            stage === 'opening'
              ? { scale: [1, 1.18, 0.85], opacity: [1, 1, 0], rotate: 18 }
              : { scale: [1, 1.035, 1] }
          }
          transition={
            stage === 'opening'
              ? { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
              : { duration: 3.0, repeat: Infinity, ease: 'easeInOut' }
          }
          style={{
            position: 'absolute',
            left: '50%',
            top: '51%',
            transform: 'translate(-50%, -50%)',
            width: 92,
            height: 92,
            borderRadius: '50%',
            border: '2px solid rgba(255, 245, 210, 0.8)',
            background:
              'radial-gradient(circle at 32% 30%, #FFF3C4 0%, #E3BC57 38%, #B58521 78%, #7C580F 100%)',
            boxShadow:
              '0 12px 30px rgba(0, 0, 0, 0.55), 0 0 28px rgba(212, 175, 55, 0.55), inset 0 2px 6px rgba(255, 255, 255, 0.65)',
            zIndex: 6,
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#3B0716',
            willChange: 'transform, opacity',
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: '50%',
              border: '1.2px dashed rgba(59, 7, 22, 0.42)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span className="font-display" style={{ fontSize: '1.1rem', fontWeight: 700, letterSpacing: '0.06em' }}>
              {groomInitial}♥{brideInitial}
            </span>
            <span style={{ fontSize: '0.52rem', letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 700 }}>
              Royal Seal
            </span>
          </div>
        </motion.button>
      </motion.div>

      {/* Bottom Details + OPEN INVITATION CTA */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={stage === 'opening' ? { opacity: 0, y: 14 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{
          marginTop: '1.65rem',
          textAlign: 'center',
          position: 'relative',
          zIndex: 4,
        }}
      >
        <p
          className="font-serif"
          style={{
            margin: '0 0 1.1rem',
            color: '#F6DCE1',
            fontSize: 'clamp(1.1rem, 2.8vw, 1.35rem)',
            letterSpacing: '0.06em',
          }}
        >
          {couple.groomName} &amp; {couple.brideName}
        </p>
        <button
          type="button"
          className="btn-royal-gold"
          onClick={handleOpen}
          disabled={stage !== 'sealed'}
        >
          <Sparkles size={16} />
          <span>Open Invitation</span>
        </button>
      </motion.div>

      {stage === 'opening' && (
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
