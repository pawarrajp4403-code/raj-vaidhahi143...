import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Sparkles, Music, Flame, Crown, Calendar, Clock, MapPin, Edit3 } from 'lucide-react';
import { OrnamentalDivider, FloralCorner } from './RoyalOrnaments';

const ICON_MAP = {
  sun: Sun,
  sparkles: Sparkles,
  music: Music,
  flame: Flame,
  crown: Crown,
};

const CARD_THEMES = {
  haldi: {
    glow: 'radial-gradient(circle at top right, rgba(242, 186, 61, 0.22), transparent 60%)',
    badgeBg: 'rgba(218, 155, 28, 0.14)',
  },
  mehendi: {
    glow: 'radial-gradient(circle at top right, rgba(46, 125, 84, 0.14), transparent 60%)',
    badgeBg: 'rgba(46, 125, 84, 0.12)',
  },
  sangeet: {
    glow: 'radial-gradient(circle at top right, rgba(138, 22, 54, 0.14), transparent 60%)',
    badgeBg: 'rgba(138, 22, 54, 0.11)',
  },
  wedding: {
    glow: 'radial-gradient(circle at top right, rgba(212, 175, 55, 0.24), transparent 60%)',
    badgeBg: 'rgba(212, 175, 55, 0.16)',
  },
  reception: {
    glow: 'radial-gradient(circle at top right, rgba(232, 180, 190, 0.34), transparent 60%)',
    badgeBg: 'rgba(207, 138, 153, 0.18)',
  },
};

export function CeremoniesSection({ ceremonies, isGuestView, onOpenStudio }) {
  return (
    <section id="ceremonies" className="section-shell section-ivory">
      <div className="container-royal">
        <div className="section-header">
          <div className="section-eyebrow">✦ Auspicious Festivities ✦</div>
          <h2 className="section-title" style={{ color: 'var(--burgundy)' }}>
            Wedding Ceremonies
          </h2>
          <OrnamentalDivider />
          <p className="section-subtitle">
            Each sacred celebration card uses clearly marked editable placeholders until final dates,
            timings, and venues are confirmed.
          </p>
          {!isGuestView && (
            <button
              type="button"
              onClick={() => onOpenStudio('ceremonies')}
              className="btn-royal-outline"
              style={{ marginTop: '1rem', padding: '0.45rem 1rem', fontSize: '0.72rem' }}
            >
              <Edit3 size={13} />
              <span>Edit Ceremonies</span>
            </button>
          )}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 305px), 1fr))',
            gap: '1.65rem',
            justifyContent: 'center',
          }}
        >
          {ceremonies.map((event, idx) => {
            const Icon = ICON_MAP[event.icon] || Sparkles;
            const theme = CARD_THEMES[event.id] || CARD_THEMES.wedding;

            return (
              <motion.article
                key={event.id || idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.07 }}
                className="royal-card"
                style={{
                  padding: 'clamp(1.45rem, 3vw, 2rem)',
                  backgroundImage: theme.glow,
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <FloralCorner position="top-left" />
                <FloralCorner position="bottom-right" />

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    marginBottom: '1rem',
                  }}
                >
                  <div
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: '14px',
                      background: 'linear-gradient(145deg, #6F152E, #3B0716)',
                      border: '1.5px solid #D4AF37',
                      color: '#F6E7C1',
                      display: 'grid',
                      placeItems: 'center',
                      boxShadow: '0 8px 18px rgba(59, 7, 22, 0.24)',
                    }}
                  >
                    <Icon size={22} />
                  </div>
                  <span
                    className="placeholder-pill"
                    style={{ background: theme.badgeBg }}
                  >
                    {event.sanskritTag || 'Editable Event'}
                  </span>
                </div>

                <h3
                  className="font-serif"
                  style={{
                    margin: '0 0 0.75rem',
                    fontSize: 'clamp(1.55rem, 2.8vw, 1.95rem)',
                    color: 'var(--burgundy)',
                    fontWeight: 600,
                    lineHeight: 1.15,
                  }}
                >
                  {event.name}
                </h3>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.52rem',
                    padding: '0.85rem 0.95rem',
                    borderRadius: '12px',
                    background: 'rgba(90, 15, 36, 0.04)',
                    border: '1px dashed rgba(182, 138, 40, 0.4)',
                    marginBottom: '0.95rem',
                    fontSize: '0.87rem',
                    color: 'var(--ink)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                    <Calendar size={15} color="#9C7420" style={{ flexShrink: 0 }} />
                    <span>{event.date}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                    <Clock size={15} color="#9C7420" style={{ flexShrink: 0 }} />
                    <span>{event.time}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                    <MapPin size={15} color="#9C7420" style={{ flexShrink: 0 }} />
                    <span>{event.venue}</span>
                  </div>
                </div>

                <p
                  style={{
                    margin: '0 0 1rem',
                    fontSize: '0.92rem',
                    color: 'var(--ink-muted)',
                    lineHeight: 1.65,
                    flexGrow: 1,
                  }}
                >
                  {event.description}
                </p>

                {event.dressCode && (
                  <div
                    style={{
                      paddingTop: '0.7rem',
                      borderTop: '1px solid rgba(212, 175, 55, 0.28)',
                      fontSize: '0.8rem',
                      color: 'var(--burgundy)',
                      fontWeight: 500,
                    }}
                  >
                    <strong style={{ color: 'var(--gold-deep)' }}>Attire Theme:</strong> {event.dressCode}
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
