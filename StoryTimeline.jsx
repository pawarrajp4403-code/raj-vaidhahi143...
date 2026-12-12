import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Edit3 } from 'lucide-react';
import { OrnamentalDivider, FloralCorner } from './RoyalOrnaments';

export function StoryTimeline({ couple, story, isGuestView, onOpenStudio }) {
  return (
    <section id="story" className="section-shell section-blush">
      <div className="container-royal">
        <div className="section-header">
          <div className="section-eyebrow">✦ {story.subheading} ✦</div>
          <h2 className="section-title" style={{ color: 'var(--burgundy)' }}>
            {story.heading}
          </h2>
          <OrnamentalDivider />
          <p className="section-subtitle">
            Every chapter below is an editable placeholder waiting for {couple.groomName} &amp;{' '}
            {couple.brideName}’s own words.
          </p>
          {!isGuestView && (
            <button
              type="button"
              onClick={() => onOpenStudio('story')}
              className="btn-royal-outline"
              style={{ marginTop: '1rem', padding: '0.45rem 1rem', fontSize: '0.72rem' }}
            >
              <Edit3 size={13} />
              <span>Edit Our Story</span>
            </button>
          )}
        </div>

        <div className="timeline-wrapper">
          <div className="timeline-spine" aria-hidden="true" />

          {story.milestones.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <motion.div
                key={item.id || idx}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: idx * 0.08 }}
                className={`timeline-row ${isLeft ? 'left' : 'right'}`}
              >
                <div className="timeline-node" aria-hidden="true">
                  <Heart size={15} fill="#D4AF37" color="#F6E7C1" />
                </div>

                <div className="royal-card timeline-card">
                  <FloralCorner position="top-right" />
                  <span className="placeholder-pill" style={{ marginBottom: '0.75rem' }}>
                    <Sparkles size={11} />
                    <span>{item.era}</span>
                  </span>
                  <h3
                    className="font-serif"
                    style={{
                      margin: '0 0 0.5rem',
                      fontSize: 'clamp(1.45rem, 2.8vw, 1.85rem)',
                      color: 'var(--burgundy)',
                      fontWeight: 600,
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.95rem',
                      color: 'var(--ink-muted)',
                      lineHeight: 1.7,
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        .timeline-wrapper {
          position: relative;
          max-width: 960px;
          margin: 0 auto;
          padding: 0.5rem 0;
        }
        .timeline-spine {
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 2px;
          transform: translateX(-50%);
          background: linear-gradient(180deg, transparent, #D4AF37 12%, #B68A28 88%, transparent);
        }
        .timeline-row {
          position: relative;
          display: flex;
          width: 100%;
          margin-bottom: 2.2rem;
        }
        .timeline-row:last-child {
          margin-bottom: 0;
        }
        .timeline-row.left {
          justify-content: flex-start;
          padding-right: calc(50% + 2.2rem);
        }
        .timeline-row.right {
          justify-content: flex-end;
          padding-left: calc(50% + 2.2rem);
        }
        .timeline-node {
          position: absolute;
          left: 50%;
          top: 1.6rem;
          transform: translateX(-50%);
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: linear-gradient(145deg, #6F152E, #3B0716);
          border: 2px solid #D4AF37;
          box-shadow: 0 0 18px rgba(212, 175, 55, 0.45);
          display: grid;
          place-items: center;
          z-index: 2;
        }
        .timeline-card {
          width: 100%;
          padding: clamp(1.35rem, 3vw, 1.9rem);
        }
        @media (max-width: 780px) {
          .timeline-spine {
            left: 18px;
          }
          .timeline-node {
            left: 18px;
          }
          .timeline-row.left,
          .timeline-row.right {
            justify-content: flex-start;
            padding-left: 3.4rem;
            padding-right: 0;
          }
        }
      `}</style>
    </section>
  );
}
