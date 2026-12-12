import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X, Sparkles } from 'lucide-react';
import { OrnamentalDivider } from './RoyalOrnaments';

export function PhotoGallery({ gallery }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef(null);

  const count = gallery.length;
  const current = gallery[activeIndex] || gallery[0];

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % count);

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') setActiveIndex((prev) => (prev - 1 + count) % count);
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev + 1) % count);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, count]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 45) goPrev();
    else if (delta < -45) goNext();
    touchStartX.current = null;
  };

  return (
    <section id="gallery" className="section-shell section-ivory" style={{ paddingBottom: 'clamp(4rem, 7vw, 6.5rem)' }}>
      <div className="container-royal">
        <div className="section-header">
          <div className="section-eyebrow">✦ Visual Splendour ✦</div>
          <h2 className="section-title" style={{ color: 'var(--burgundy)' }}>
            Royal Wedding Gallery
          </h2>
          <OrnamentalDivider />
          <p className="section-subtitle">
            Swipe or browse through our illustrative AI wedding decor previews. Tap any photograph to
            expand in full-screen lightbox view.
          </p>
        </div>
      </div>

      {/* Full-Width Responsive Horizontal Slider */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{
          position: 'relative',
          width: 'min(1320px, 95vw)',
          margin: '0 auto',
          borderRadius: '24px',
          overflow: 'hidden',
          border: '1.5px solid rgba(212, 175, 55, 0.58)',
          boxShadow: '0 28px 70px rgba(36, 4, 13, 0.25)',
          background: '#24040D',
        }}
      >
        <div
          style={{
            display: 'flex',
            transform: `translate3d(-${activeIndex * 100}%, 0, 0)`,
            willChange: 'transform',
            backfaceVisibility: 'hidden',
            transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {gallery.map((item, idx) => (
            <div
              key={item.id || idx}
              onClick={() => setLightboxOpen(true)}
              style={{
                minWidth: '100%',
                position: 'relative',
                aspectRatio: '16 / 9',
                maxHeight: '72vh',
                cursor: 'zoom-in',
                overflow: 'hidden',
              }}
            >
              <img
                src={item.src}
                alt={item.title}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 'auto 0 0 0',
                  padding: 'clamp(1.2rem, 4vw, 2.4rem)',
                  background: 'linear-gradient(180deg, transparent 0%, rgba(22, 2, 8, 0.88) 100%)',
                  color: '#FCF9F2',
                }}
              >
                <span className="placeholder-pill" style={{ background: 'rgba(36, 4, 13, 0.72)', color: '#F6E7C1' }}>
                  <Sparkles size={11} />
                  <span>{item.tag || 'Illustrative Placeholder'}</span>
                </span>
                <h3
                  className="font-serif"
                  style={{
                    margin: '0.55rem 0 0.2rem',
                    fontSize: 'clamp(1.3rem, 3vw, 2rem)',
                    color: '#F6E7C1',
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ margin: 0, fontSize: 'clamp(0.82rem, 1.8vw, 0.96rem)', opacity: 0.88, maxWidth: 680 }}>
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Previous / Next Controls */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous gallery photo"
          style={sliderNavBtnStyle('left')}
        >
          <ChevronLeft size={22} />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next gallery photo"
          style={sliderNavBtnStyle('right')}
        >
          <ChevronRight size={22} />
        </button>

        {/* Lightbox Expand Trigger */}
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="View image in full screen lightbox"
          style={{
            position: 'absolute',
            top: 14,
            right: 14,
            zIndex: 4,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            padding: '0.45rem 0.85rem',
            borderRadius: '999px',
            border: '1px solid rgba(243, 223, 172, 0.55)',
            background: 'rgba(36, 4, 13, 0.75)',
            color: '#F6E7C1',
            fontSize: '0.74rem',
            cursor: 'pointer',
            backdropFilter: 'blur(6px)',
          }}
        >
          <Expand size={14} />
          <span>Lightbox</span>
        </button>
      </div>

      {/* Thumbnail Strip + Dots */}
      <div
        className="container-royal"
        style={{
          marginTop: '1.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.75rem',
          flexWrap: 'wrap',
        }}
      >
        {gallery.map((item, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={item.id || idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Select gallery slide ${idx + 1}: ${item.title}`}
              style={{
                padding: 0,
                width: 78,
                height: 48,
                borderRadius: '10px',
                overflow: 'hidden',
                border: active ? '2px solid #D4AF37' : '1px solid rgba(90, 15, 36, 0.25)',
                opacity: active ? 1 : 0.6,
                transform: active ? 'scale(1.06)' : 'scale(1)',
                transition: 'all 0.25s ease',
                cursor: 'pointer',
                boxShadow: active ? '0 8px 18px rgba(212, 175, 55, 0.35)' : 'none',
              }}
            >
              <img
                src={item.src}
                alt=""
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </button>
          );
        })}
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && current && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-backdrop"
            onClick={() => setLightboxOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'relative',
                width: 'min(1120px, 95vw)',
                maxHeight: '90vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close lightbox"
                style={{
                  position: 'absolute',
                  top: -46,
                  right: 0,
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  border: '1px solid rgba(243, 223, 172, 0.6)',
                  background: 'rgba(59, 7, 22, 0.9)',
                  color: '#F6E7C1',
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={20} />
              </button>

              <img
                src={current.src}
                alt={current.title}
                style={{
                  maxWidth: '100%',
                  maxHeight: '76vh',
                  borderRadius: '16px',
                  border: '1.5px solid rgba(212, 175, 55, 0.65)',
                  objectFit: 'contain',
                  boxShadow: '0 24px 60px rgba(0, 0, 0, 0.7)',
                }}
              />

              <div style={{ textAlign: 'center', color: '#FCF9F2', marginTop: '0.9rem' }}>
                <div className="font-serif" style={{ fontSize: '1.35rem', color: '#F6E7C1' }}>
                  {current.title}
                </div>
                <div style={{ fontSize: '0.88rem', opacity: 0.85 }}>{current.caption}</div>
              </div>

              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous lightbox photo"
                style={sliderNavBtnStyle('left')}
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next lightbox photo"
                style={sliderNavBtnStyle('right')}
              >
                <ChevronRight size={22} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function sliderNavBtnStyle(side) {
  return {
    position: 'absolute',
    top: '50%',
    [side]: 'clamp(10px, 2vw, 18px)',
    transform: 'translateY(-50%)',
    width: 44,
    height: 44,
    borderRadius: '50%',
    border: '1px solid rgba(243, 223, 172, 0.65)',
    background: 'rgba(36, 4, 13, 0.78)',
    color: '#F6E7C1',
    display: 'grid',
    placeItems: 'center',
    cursor: 'pointer',
    zIndex: 5,
    backdropFilter: 'blur(6px)',
    transition: 'background 0.25s ease, transform 0.25s ease',
  };
}
