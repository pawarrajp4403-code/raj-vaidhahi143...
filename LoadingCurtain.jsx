import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MandalaBackdrop } from './RoyalOrnaments';

export function LoadingCurtain({ isVisible, monogram = 'R & V' }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 200,
            background: 'radial-gradient(circle at center, #5A0F24 0%, #24040D 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#F6E7C1',
            padding: '1.5rem',
          }}
          aria-live="polite"
        >
          <div style={{ position: 'relative', width: 150, height: 150, display: 'grid', placeItems: 'center' }}>
            <MandalaBackdrop opacity={0.42} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
            <motion.div
              initial={{ scale: 0.82, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55 }}
              className="font-display gold-foil-text"
              style={{ fontSize: '2rem', fontWeight: 700, letterSpacing: '0.16em' }}
            >
              {monogram}
            </motion.div>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 0.88, y: 0 }}
            transition={{ delay: 0.15, duration: 0.45 }}
            className="font-serif"
            style={{ margin: '0.6rem 0 0', fontSize: '1.15rem', letterSpacing: '0.18em', textTransform: 'uppercase' }}
          >
            Preparing Your Royal Invitation
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
