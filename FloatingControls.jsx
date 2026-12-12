import React, { useEffect, useRef, useState } from 'react';
import {
  Music,
  VolumeX,
  Share2,
  Download,
  ArrowUp,
  MessageCircle,
  Loader2,
  Check,
} from 'lucide-react';
import { downloadInvitationPdf } from './pdfExporter';

export function FloatingControls({ couple, musicConfig, musicOn, onToggleMusic }) {
  const [showBackTop, setShowBackTop] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [toast, setToast] = useState('');
  const toastTimerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToastMsg = (msg) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(''), 2800);
  };

  const toggleMusic = async () => {
    const ok = await onToggleMusic();
    if (!ok && !musicOn) {
      showToastMsg('Unable to start audio in this browser.');
    }
  };

  const getGuestShareUrl = () => {
    const url = new URL(window.location.href);
    url.searchParams.set('guest', '1');
    url.hash = '';
    return url.toString();
  };

  const handleWhatsAppShare = () => {
    const shareUrl = getGuestShareUrl();
    const message = [
      `✨ *Royal Wedding Invitation* ✨`,
      ``,
      `*${couple.groomName} ❤️ ${couple.brideName}*`,
      `"${couple.heroHeadline}"`,
      ``,
      `Together with our families, we warmly invite you to bless and celebrate our wedding journey!`,
      ``,
      `Open your digital invitation here:`,
      shareUrl,
    ].join('\n');

    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  const handleShareLink = async () => {
    const shareUrl = getGuestShareUrl();
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${couple.groomName} ❤️ ${couple.brideName} — Wedding Invitation`,
          text: couple.heroSubtext,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard copy if user cancels native share or unsupported
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      showToastMsg('Invitation link copied!');
    } catch {
      showToastMsg('Share URL ready in address bar.');
    }
  };

  const handlePdfDownload = async () => {
    setPdfLoading(true);
    try {
      const safeGroom = (couple.groomName || 'Raj').replace(/[^a-z0-9-_]+/gi, '-');
      const safeBride = (couple.brideName || 'Vaidhahi').replace(/[^a-z0-9-_]+/gi, '-');
      await downloadInvitationPdf(
        'pdf-invitation-sheet',
        `${safeGroom}-${safeBride}-Wedding-Invitation.pdf`
      );
      showToastMsg('Invitation PDF downloaded!');
    } catch (err) {
      showToastMsg(err.message || 'Could not generate PDF.');
    } finally {
      setPdfLoading(false);
    }
  };

  return (
    <>
      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          style={{
            position: 'fixed',
            bottom: 84,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 130,
            padding: '0.6rem 1.2rem',
            borderRadius: '999px',
            background: '#24040D',
            border: '1px solid #D4AF37',
            color: '#F6E7C1',
            fontSize: '0.84rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            boxShadow: '0 14px 30px rgba(0,0,0,0.45)',
          }}
        >
          <Check size={15} color="#D4AF37" />
          <span>{toast}</span>
        </div>
      )}

      {/* Left Bottom: Music ON/OFF Pill + Share / PDF Quick Dock */}
      <div
        style={{
          position: 'fixed',
          bottom: 'max(14px, env(safe-area-inset-bottom))',
          left: 14,
          zIndex: 80,
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.55rem',
          maxWidth: 'calc(100vw - 140px)',
        }}
      >
        <button
          type="button"
          onClick={toggleMusic}
          aria-pressed={musicOn}
          title={musicConfig?.subtitle || 'Toggle Indian Instrumental Music'}
          style={dockPillStyle(musicOn)}
        >
          {musicOn ? <Music size={15} /> : <VolumeX size={15} />}
          <span>{musicOn ? 'Music ON' : 'Music OFF'}</span>
          {musicOn && (
            <span style={{ display: 'inline-flex', alignItems: 'flex-end', gap: 2, height: 12 }}>
              {[0, 0.2, 0.4].map((d, i) => (
                <span
                  key={i}
                  style={{
                    width: 2.5,
                    height: 11,
                    background: '#3B0716',
                    borderRadius: 2,
                    animation: `eqBounce 0.75s ease-in-out ${d}s infinite`,
                  }}
                />
              ))}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={handleShareLink}
          aria-label="Share invitation link"
          style={dockPillStyle(false)}
        >
          <Share2 size={15} />
          <span className="dock-label">Share</span>
        </button>

        <button
          type="button"
          onClick={handlePdfDownload}
          disabled={pdfLoading}
          aria-label="Download invitation as PDF"
          style={dockPillStyle(false)}
        >
          {pdfLoading ? <Loader2 size={15} className="spin-icon" /> : <Download size={15} />}
          <span className="dock-label">{pdfLoading ? 'Creating...' : 'Save PDF'}</span>
        </button>
      </div>

      {/* Right Bottom: Floating WhatsApp Share + Back to Top */}
      <div
        style={{
          position: 'fixed',
          bottom: 'max(14px, env(safe-area-inset-bottom))',
          right: 14,
          zIndex: 80,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: '0.65rem',
        }}
      >
        {showBackTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              border: '1px solid rgba(243, 223, 172, 0.65)',
              background: 'rgba(36, 4, 13, 0.88)',
              color: '#F6E7C1',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
              boxShadow: '0 10px 24px rgba(0,0,0,0.35)',
              backdropFilter: 'blur(8px)',
            }}
          >
            <ArrowUp size={18} />
          </button>
        )}

        <button
          type="button"
          onClick={handleWhatsAppShare}
          aria-label="Share invitation on WhatsApp"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.72rem 1.05rem',
            borderRadius: '999px',
            border: '1.5px solid rgba(246, 231, 193, 0.72)',
            background: 'linear-gradient(135deg, #1E6E46 0%, #25D366 100%)',
            color: '#FFFFFF',
            fontWeight: 600,
            fontSize: '0.8rem',
            cursor: 'pointer',
            boxShadow: '0 14px 32px rgba(15, 58, 35, 0.42)',
          }}
        >
          <MessageCircle size={17} />
          <span className="dock-label">WhatsApp</span>
        </button>
      </div>

      <style>{`
        @media (max-width: 520px) {
          .dock-label { display: none; }
        }
      `}</style>
    </>
  );
}

function dockPillStyle(active) {
  return {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.42rem',
    padding: '0.62rem 0.95rem',
    borderRadius: '999px',
    border: '1px solid rgba(212, 175, 55, 0.65)',
    background: active
      ? 'linear-gradient(135deg, #F3DFAC 0%, #D4AF37 100%)'
      : 'rgba(36, 4, 13, 0.88)',
    color: active ? '#3B0716' : '#F6E7C1',
    fontSize: '0.78rem',
    fontWeight: 600,
    cursor: 'pointer',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 10px 26px rgba(10, 1, 4, 0.38)',
  };
}
