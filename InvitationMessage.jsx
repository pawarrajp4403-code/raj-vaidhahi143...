import React from 'react';
import { motion } from 'framer-motion';
import { MandalaBackdrop, OrnamentalDivider, FloralCorner } from './RoyalOrnaments';

export function InvitationMessage({ invitationMessage }) {
  return (
    <section className="section-shell section-burgundy" style={{ paddingBlock: 'clamp(4rem, 7vw, 6.2rem)' }}>
      <MandalaBackdrop
        opacity={0.09}
        style={{
          position: 'absolute',
          width: 520,
          height: 520,
          top: '50%',
          left: '50%',
          marginTop: -260,
          marginLeft: -260,
        }}
      />
      <div className="container-royal" style={{ maxWidth: 840 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          style={{
            position: 'relative',
            padding: 'clamp(2.2rem, 5vw, 3.8rem) clamp(1.4rem, 4.5vw, 3.5rem)',
            borderRadius: '24px',
            background: 'linear-gradient(160deg, rgba(111, 21, 46, 0.65), rgba(36, 4, 13, 0.88))',
            border: '1.5px solid rgba(212, 175, 55, 0.62)',
            boxShadow: '0 26px 70px rgba(8, 1, 3, 0.52), inset 0 0 32px rgba(212, 175, 55, 0.1)',
            textAlign: 'center',
          }}
        >
          <FloralCorner position="top-left" light />
          <FloralCorner position="top-right" light />
          <FloralCorner position="bottom-left" light />
          <FloralCorner position="bottom-right" light />

          <div className="section-eyebrow">✦ {invitationMessage.title} ✦</div>
          <OrnamentalDivider light />

          <div style={{ marginTop: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            {invitationMessage.paragraphs.map((text, idx) => (
              <p
                key={idx}
                className="font-serif"
                style={{
                  margin: 0,
                  fontSize: idx === 0 ? 'clamp(1.3rem, 3vw, 1.85rem)' : 'clamp(1.1rem, 2.5vw, 1.45rem)',
                  lineHeight: 1.62,
                  color: idx === 0 ? '#FFFDF8' : '#F3DFAC',
                  fontStyle: idx === 1 ? 'italic' : 'normal',
                }}
              >
                {text}
              </p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
