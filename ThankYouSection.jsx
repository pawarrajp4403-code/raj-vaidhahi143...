import React from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';
import { MandalaBackdrop, OrnamentalDivider } from './RoyalOrnaments';

export function ThankYouSection({ closing, isGuestView, onOpenStudio }) {
  return (
    <footer
      className="section-shell section-ivory"
      style={{
        paddingBlock: 'clamp(4.5rem, 8vw, 7rem) clamp(5.5rem, 9vw, 6.5rem)',
        textAlign: 'center',
      }}
    >
      <MandalaBackdrop
        opacity={0.07}
        style={{
          position: 'absolute',
          width: 480,
          height: 480,
          top: '50%',
          left: '50%',
          marginTop: -240,
          marginLeft: -240,
        }}
      />

      <div className="container-royal" style={{ maxWidth: 720 }}>
        {/* Animated Floral Lotus Closing Emblem */}
        <motion.div
          initial={{ scale: 0.75, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ width: 112, height: 86, margin: '0 auto 1.2rem' }}
          aria-hidden="true"
        >
          <svg viewBox="0 0 120 90" fill="none" style={{ width: '100%', height: '100%' }}>
            <path
              d="M60 12 C68 32 72 52 60 72 C48 52 52 32 60 12 Z"
              fill="#6F152E"
              fillOpacity="0.88"
              stroke="#D4AF37"
              strokeWidth="1.5"
            />
            <path
              d="M60 72 C42 58 32 40 34 22 C46 30 56 48 60 72 Z"
              fill="#9A2546"
              fillOpacity="0.72"
              stroke="#D4AF37"
              strokeWidth="1.3"
            />
            <path
              d="M60 72 C78 58 88 40 86 22 C74 30 64 48 60 72 Z"
              fill="#9A2546"
              fillOpacity="0.72"
              stroke="#D4AF37"
              strokeWidth="1.3"
            />
            <path
              d="M60 72 C32 66 16 52 14 38 C28 42 46 54 60 72 Z"
              fill="#F6DCE1"
              stroke="#D4AF37"
              strokeWidth="1.2"
            />
            <path
              d="M60 72 C88 66 104 52 106 38 C92 42 74 54 60 72 Z"
              fill="#F6DCE1"
              stroke="#D4AF37"
              strokeWidth="1.2"
            />
            <circle cx="60" cy="76" r="4" fill="#D4AF37" />
          </svg>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
        >
          <p
            className="font-script"
            style={{
              margin: '0 0 0.2rem',
              fontSize: 'clamp(1.85rem, 4vw, 2.55rem)',
              color: 'var(--gold-deep)',
            }}
          >
            {closing.signOff}
          </p>

          <h2
            className="font-display"
            style={{
              margin: 0,
              fontSize: 'clamp(2rem, 5.5vw, 3.2rem)',
              fontWeight: 700,
              letterSpacing: '0.1em',
              color: 'var(--burgundy)',
            }}
          >
            {closing.coupleLine}
          </h2>

          <OrnamentalDivider />

          <p
            className="font-serif"
            style={{
              margin: '1.5rem auto 0',
              fontSize: 'clamp(1.18rem, 2.6vw, 1.55rem)',
              color: 'var(--ink-muted)',
              fontStyle: 'italic',
            }}
          >
            {closing.thankYouText}
          </p>

          {!isGuestView && (
            <div style={{ marginTop: '2.2rem' }}>
              <button
                type="button"
                onClick={() => onOpenStudio('general')}
                className="btn-royal-outline"
                style={{ padding: '0.55rem 1.2rem', fontSize: '0.73rem' }}
              >
                <SlidersHorizontal size={13} />
                <span>Customize Invitation</span>
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </footer>
  );
}
