import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Camera } from 'lucide-react';
import { OrnamentalDivider, RoyalGroomIllustration } from './RoyalOrnaments';

export function CouplePortraits({ couple, portraits, isGuestView, onOpenStudio }) {
  const cards = [
    { key: 'groom', data: portraits.groom },
    { key: 'bride', data: portraits.bride },
  ];

  return (
    <section id="couple" className="section-shell section-ivory">
      <div className="container-royal">
        <div className="section-header">
          <div className="section-eyebrow">✦ The Royal Pair ✦</div>
          <h2 className="section-title" style={{ color: 'var(--burgundy)' }}>
            Meet the Groom &amp; Bride
          </h2>
          <OrnamentalDivider />
          <p className="section-subtitle">
            Illustrative royal wedding portraits crafted for the invitation preview. Both portraits
            remain fully editable so personal photographs of {couple.groomName} and {couple.brideName}{' '}
            can be added anytime.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: 'clamp(1.8rem, 4vw, 3.2rem)',
            maxWidth: 920,
            margin: '0 auto',
          }}
        >
          {cards.map(({ key, data }, index) => (
            <motion.article
              key={key}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: index * 0.14 }}
              className="royal-card"
              style={{
                padding: 'clamp(1.25rem, 3vw, 1.85rem)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
              }}
            >
              <div className="portrait-arch-wrap" style={{ width: '100%', maxWidth: 340 }}>
                <div className="portrait-arch-inner">
                  {data.imageUrl ? (
                    <img
                      src={data.imageUrl}
                      alt={`${data.name} — ${data.title}`}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <RoyalGroomIllustration />
                  )}

                  {/* Subtle bottom gradient overlay */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 'auto 0 0 0',
                      height: '28%',
                      background: 'linear-gradient(180deg, transparent, rgba(36, 4, 13, 0.72))',
                      pointerEvents: 'none',
                    }}
                  />
                </div>
              </div>

              <div style={{ marginTop: '1.35rem' }}>
                <span className="placeholder-pill">
                  <Sparkles size={12} />
                  <span>{data.badge}</span>
                </span>

                <p
                  className="font-display"
                  style={{
                    margin: '0.85rem 0 0.2rem',
                    fontSize: '0.78rem',
                    letterSpacing: '0.24em',
                    textTransform: 'uppercase',
                    color: 'var(--gold-deep)',
                    fontWeight: 600,
                  }}
                >
                  {data.title}
                </p>

                <h3
                  className="font-serif"
                  style={{
                    margin: 0,
                    fontSize: 'clamp(1.95rem, 3.6vw, 2.5rem)',
                    color: 'var(--burgundy)',
                    fontWeight: 600,
                    lineHeight: 1.1,
                  }}
                >
                  {data.name}
                </h3>

                <p
                  style={{
                    margin: '0.45rem 0 0',
                    fontSize: '0.92rem',
                    color: 'var(--ink-muted)',
                    fontWeight: 500,
                  }}
                >
                  {data.subtitle}
                </p>

                <p
                  style={{
                    margin: '0.6rem auto 0',
                    fontSize: '0.84rem',
                    color: 'var(--ink-muted)',
                    maxWidth: 320,
                    fontStyle: 'italic',
                  }}
                >
                  {data.caption}
                </p>

                {!isGuestView && (
                  <button
                    type="button"
                    onClick={() => onOpenStudio('portraits')}
                    className="btn-royal-outline"
                    style={{
                      marginTop: '1rem',
                      padding: '0.48rem 1rem',
                      fontSize: '0.72rem',
                    }}
                  >
                    <Camera size={13} />
                    <span>Replace {data.name} Photo</span>
                  </button>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
