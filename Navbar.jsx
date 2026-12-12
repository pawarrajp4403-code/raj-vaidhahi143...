import React, { useEffect, useState } from 'react';
import { Menu, X, SlidersHorizontal } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'hero', label: 'Invitation' },
  { id: 'couple', label: 'Couple' },
  { id: 'story', label: 'Our Story' },
  { id: 'ceremonies', label: 'Ceremonies' },
  { id: 'venue', label: 'Venue' },
  { id: 'family', label: 'Families' },
  { id: 'gallery', label: 'Gallery' },
];

export function Navbar({ couple, isGuestView, onOpenStudio }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`royal-nav ${scrolled ? 'scrolled' : ''}`}>
      <div
        className="container-royal"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 66,
          gap: '1rem',
        }}
      >
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('hero');
          }}
          className="font-display"
          style={{
            textDecoration: 'none',
            color: '#F6E7C1',
            fontWeight: 700,
            fontSize: '1.08rem',
            letterSpacing: '0.16em',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            whiteSpace: 'nowrap',
          }}
        >
          <span>{couple.groomName}</span>
          <span style={{ color: '#D4AF37', fontSize: '0.95rem' }}>♥</span>
          <span>{couple.brideName}</span>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Main navigation" className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '1.15rem' }}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.id);
              }}
              style={{
                color: 'rgba(252, 249, 242, 0.88)',
                textDecoration: 'none',
                fontSize: '0.78rem',
                fontWeight: 500,
                letterSpacing: '0.11em',
                textTransform: 'uppercase',
                transition: 'color 0.25s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#F3DFAC')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(252, 249, 242, 0.88)')}
            >
              {item.label}
            </a>
          ))}

          {!isGuestView && (
            <button
              type="button"
              onClick={onOpenStudio}
              title="Edit wedding details and placeholders"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.4rem 0.8rem',
                borderRadius: '999px',
                border: '1px solid rgba(212, 175, 55, 0.5)',
                background: 'rgba(212, 175, 55, 0.14)',
                color: '#F6E7C1',
                fontSize: '0.74rem',
                fontWeight: 600,
                letterSpacing: '0.06em',
                cursor: 'pointer',
              }}
            >
              <SlidersHorizontal size={13} />
              <span>Studio</span>
            </button>
          )}
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          className="mobile-nav-toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          style={{
            background: 'rgba(212, 175, 55, 0.14)',
            border: '1px solid rgba(212, 175, 55, 0.45)',
            borderRadius: '10px',
            padding: '0.45rem',
            color: '#F6E7C1',
            cursor: 'pointer',
            display: 'none',
          }}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          style={{
            background: 'rgba(32, 4, 11, 0.98)',
            borderTop: '1px solid rgba(212, 175, 55, 0.26)',
            padding: '1rem 1.5rem 1.4rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.85rem',
          }}
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.id);
              }}
              style={{
                color: '#FCF9F2',
                textDecoration: 'none',
                fontSize: '0.92rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                padding: '0.25rem 0',
                borderBottom: '1px solid rgba(212, 175, 55, 0.14)',
              }}
            >
              {item.label}
            </a>
          ))}
          {!isGuestView && (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenStudio();
              }}
              className="btn-royal-gold"
              style={{ padding: '0.7rem 1.2rem', fontSize: '0.78rem', marginTop: '0.25rem' }}
            >
              <SlidersHorizontal size={14} />
              <span>Customize Details</span>
            </button>
          )}
        </div>
      )}

      <style>{`
        @media (max-width: 920px) {
          .desktop-nav { display: none !important; }
          .mobile-nav-toggle { display: inline-flex !important; }
        }
      `}</style>
    </header>
  );
}
