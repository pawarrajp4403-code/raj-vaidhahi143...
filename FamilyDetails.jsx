import React from 'react';
import { motion } from 'framer-motion';
import { Users, Edit3 } from 'lucide-react';
import { OrnamentalDivider, FloralCorner } from './RoyalOrnaments';

export function FamilyDetails({ families, isGuestView, onOpenStudio }) {
  const familyList = [
    { key: 'groomFamily', data: families.groomFamily },
    { key: 'brideFamily', data: families.brideFamily },
  ];

  return (
    <section id="family" className="section-shell section-blush">
      <div className="container-royal">
        <div className="section-header">
          <div className="section-eyebrow">✦ With Love &amp; Blessings ✦</div>
          <h2 className="section-title" style={{ color: 'var(--burgundy)' }}>
            Our Cherished Families
          </h2>
          <OrnamentalDivider />
          <p className="section-subtitle">
            All parent names and family member details are editable placeholders until finalized.
          </p>
          {!isGuestView && (
            <button
              type="button"
              onClick={() => onOpenStudio('families')}
              className="btn-royal-outline"
              style={{ marginTop: '1rem', padding: '0.45rem 1rem', fontSize: '0.72rem' }}
            >
              <Edit3 size={13} />
              <span>Edit Family Details</span>
            </button>
          )}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: 'clamp(1.5rem, 4vw, 2.6rem)',
            maxWidth: 980,
            margin: '0 auto',
          }}
        >
          {familyList.map(({ key, data }, idx) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: idx * 0.12 }}
              className="royal-card"
              style={{
                padding: 'clamp(1.6rem, 3.5vw, 2.4rem)',
                textAlign: 'center',
              }}
            >
              <FloralCorner position="top-left" />
              <FloralCorner position="top-right" />

              <div
                style={{
                  width: 52,
                  height: 52,
                  margin: '0 auto 0.9rem',
                  borderRadius: '50%',
                  background: 'linear-gradient(145deg, #6F152E, #3B0716)',
                  border: '1.5px solid #D4AF37',
                  color: '#F6E7C1',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <Users size={22} />
              </div>

              <span className="placeholder-pill">{data.subheading}</span>

              <h3
                className="font-serif"
                style={{
                  margin: '0.85rem 0 1.25rem',
                  fontSize: 'clamp(1.75rem, 3.2vw, 2.2rem)',
                  color: 'var(--burgundy)',
                  fontWeight: 600,
                }}
              >
                {data.heading}
              </h3>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.9rem',
                  padding: '1.1rem',
                  borderRadius: '14px',
                  background: 'rgba(90, 15, 36, 0.04)',
                  border: '1px solid rgba(212, 175, 55, 0.3)',
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '0.72rem',
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: 'var(--gold-deep)',
                      fontWeight: 600,
                    }}
                  >
                    Father&apos;s Name
                  </div>
                  <div className="font-serif" style={{ fontSize: '1.22rem', color: 'var(--burgundy)', fontWeight: 600 }}>
                    {data.fatherName}
                  </div>
                </div>

                <div>
                  <div
                    style={{
                      fontSize: '0.72rem',
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: 'var(--gold-deep)',
                      fontWeight: 600,
                    }}
                  >
                    Mother&apos;s Name
                  </div>
                  <div className="font-serif" style={{ fontSize: '1.22rem', color: 'var(--burgundy)', fontWeight: 600 }}>
                    {data.motherName}
                  </div>
                </div>

                <div style={{ borderTop: '1px dashed rgba(182, 138, 40, 0.35)', paddingTop: '0.8rem' }}>
                  <div
                    style={{
                      fontSize: '0.72rem',
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: 'var(--gold-deep)',
                      fontWeight: 600,
                      marginBottom: '0.35rem',
                    }}
                  >
                    Family Members
                  </div>
                  <ul
                    style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.3rem',
                      color: 'var(--ink-muted)',
                      fontSize: '0.94rem',
                    }}
                  >
                    {(data.members || []).map((member, mIdx) => (
                      <li key={mIdx}>{member}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
