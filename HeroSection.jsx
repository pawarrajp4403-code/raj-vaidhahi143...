import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Sparkles, MapPin, CalendarHeart } from 'lucide-react';
import { MandalaBackdrop, OrnamentalDivider, FloralCorner } from './RoyalOrnaments';

export function HeroSection({ couple }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="section-burgundy"
      style={{
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '6.2rem 1rem 4.2rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle Background Mandala & Floral Aura */}
      <MandalaBackdrop
        opacity={0.14}
        style={{
          position: 'absolute',
          width: 'min(900px, 155vw)',
          height: 'min(900px, 155vw)',
          top: '50%',
          left: '50%',
          marginTop: 'calc(min(900px, 155vw) / -2)',
          marginLeft: 'calc(min(900px, 155vw) / -2)',
        }}
      />

      {/* Soft Royal Arch Frame Overlay */}
      <div
        className="container-royal"
        style={{
          maxWidth: 880,
          padding: 'clamp(2.4rem, 6vw, 4.4rem) clamp(1.4rem, 5vw, 3.6rem)',
          borderRadius: '280px 280px 28px 28px',
          border: '1.5px solid rgba(212, 175, 55, 0.5)',
          background:
            'linear-gradient(180deg, rgba(90, 15, 36, 0.72) 0%, rgba(45, 6, 18, 0.88) 100%)',
          boxShadow:
            '0 32px 90px rgba(10, 1, 4, 0.65), inset 0 0 60px rgba(212, 175, 55, 0.12)',
          textAlign: 'center',
          position: 'relative',
        }}
      >
        <FloralCorner position="bottom-left" light />
        <FloralCorner position="bottom-right" light />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
        >
          <span
            className="font-display"
            style={{
              display: 'inline-block',
              color: '#F3DFAC',
              fontSize: 'clamp(0.72rem, 1.8vw, 0.9rem)',
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              marginBottom: '0.8rem',
            }}
          >
            ✦ Shubh Vivah Invitation ✦
          </span>

          <h2
            className="font-script"
            style={{
              margin: '0 0 0.6rem',
              fontSize: 'clamp(2rem, 5.2vw, 3.3rem)',
              fontWeight: 400,
              color: '#F6DCE1',
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.35)',
            }}
          >
            {couple.heroHeadline}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.18 }}
          style={{ margin: '1rem 0 1.2rem' }}
        >
          <h1
            className="font-display gold-foil-text"
            style={{
              margin: 0,
              fontSize: 'clamp(2.85rem, 9.5vw, 5.8rem)',
              fontWeight: 700,
              lineHeight: 1.03,
              letterSpacing: '0.1em',
              filter: 'drop-shadow(0 6px 22px rgba(0,0,0,0.45))',
            }}
          >
            {couple.groomName.toUpperCase()}
          </h1>

          <div
            className="font-script"
            style={{
              fontSize: 'clamp(2.2rem, 6vw, 3.4rem)',
              color: '#F3DFAC',
              lineHeight: 0.95,
              margin: '0.15rem 0',
            }}
          >
            &amp;
          </div>

          <h1
            className="font-display gold-foil-text"
            style={{
              margin: 0,
              fontSize: 'clamp(2.85rem, 9.5vw, 5.8rem)',
              fontWeight: 700,
              lineHeight: 1.03,
              letterSpacing: '0.1em',
              filter: 'drop-shadow(0 6px 22px rgba(0,0,0,0.45))',
            }}
          >
            {couple.brideName.toUpperCase()}
          </h1>
        </motion.div>

        <OrnamentalDivider light />

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.34 }}
          className="font-serif"
          style={{
            margin: '1.5rem auto 1.7rem',
            maxWidth: 580,
            fontSize: 'clamp(1.12rem, 2.5vw, 1.42rem)',
            lineHeight: 1.55,
            color: 'rgba(252, 249, 242, 0.92)',
          }}
        >
          {couple.heroSubtext}
        </motion.p>

        {/* Date Pill */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.48 }}
          style={{ marginBottom: '2rem' }}
        >
          <span className="placeholder-pill">
            <CalendarHeart size={14} />
            <span>{couple.weddingDateLabel}</span>
          </span>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.56 }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.95rem',
            justifyContent: 'center',
          }}
        >
          <button type="button" className="btn-royal-gold" onClick={() => scrollTo('ceremonies')}>
            <Sparkles size={16} />
            <span>Explore Ceremonies</span>
          </button>
          <button
            type="button"
            className="btn-royal-outline"
            onClick={() => scrollTo('venue')}
            style={{
              color: '#F6E7C1',
              borderColor: 'rgba(243, 223, 172, 0.55)',
              background: 'rgba(255, 255, 255, 0.05)',
            }}
          >
            <MapPin size={15} />
            <span>View Venue</span>
          </button>
        </motion.div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <motion.button
        type="button"
        onClick={() => scrollTo('couple')}
        aria-label="Scroll down to couple portraits"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          marginTop: '2.2rem',
          background: 'transparent',
          border: 'none',
          color: '#F3DFAC',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.25rem',
          zIndex: 3,
        }}
      >
        <span style={{ fontSize: '0.7rem', letterSpacing: '0.24em', textTransform: 'uppercase', opacity: 0.82 }}>
          Scroll to Explore
        </span>
        <ChevronDown size={22} />
      </motion.button>
    </section>
  );
}
