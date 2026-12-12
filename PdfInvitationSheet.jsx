import React from 'react';

/**
 * Offscreen printable A4 luxury royal wedding card rendered cleanly to PDF via html2canvas + jsPDF.
 */
export function PdfInvitationSheet({ config }) {
  const { couple, ceremonies, venue, invitationMessage, families, closing } = config;

  return (
    <div
      id="pdf-invitation-sheet"
      aria-hidden="true"
      style={{
        display: 'none',
        position: 'fixed',
        left: '-9999px',
        top: 0,
        width: '794px',
        background: '#FCF9F2',
        color: '#2A1017',
        padding: '38px',
        fontFamily: 'Cormorant Garamond, Georgia, serif',
      }}
    >
      <div
        style={{
          border: '2px solid #C6972C',
          padding: '28px 34px',
          background: 'linear-gradient(180deg, #FFFDF8 0%, #F7EEDF 100%)',
          position: 'relative',
        }}
      >
        <div style={{ border: '1px solid rgba(198, 151, 44, 0.45)', padding: '24px' }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '22px' }}>
            <div
              style={{
                fontFamily: 'Cinzel, serif',
                fontSize: '12px',
                letterSpacing: '0.28em',
                color: '#9C7420',
                textTransform: 'uppercase',
              }}
            >
              ✦ {couple.envelopePrompt} ✦
            </div>
            <div
              style={{
                marginTop: '8px',
                fontFamily: 'Great Vibes, cursive',
                fontSize: '28px',
                color: '#5A0F24',
              }}
            >
              {couple.heroHeadline}
            </div>
            <h1
              style={{
                margin: '6px 0',
                fontFamily: 'Cinzel, serif',
                fontSize: '40px',
                letterSpacing: '0.1em',
                color: '#4A091B',
              }}
            >
              {couple.groomName.toUpperCase()} &amp; {couple.brideName.toUpperCase()}
            </h1>
            <p style={{ margin: '6px auto 0', maxWidth: '520px', fontSize: '16px', color: '#5A3B43' }}>
              {couple.heroSubtext}
            </p>
            <div
              style={{
                marginTop: '10px',
                display: 'inline-block',
                padding: '4px 14px',
                border: '1px solid #C6972C',
                borderRadius: '999px',
                fontSize: '13px',
                color: '#7A5612',
              }}
            >
              {couple.weddingDateLabel}
            </div>
          </div>

          {/* Blessings Message */}
          <div
            style={{
              background: '#5A0F24',
              color: '#FCF9F2',
              padding: '18px 22px',
              borderRadius: '10px',
              textAlign: 'center',
              marginBottom: '20px',
              border: '1px solid #D4AF37',
            }}
          >
            {invitationMessage.paragraphs.map((p, idx) => (
              <p key={idx} style={{ margin: idx === 0 ? '0 0 6px' : 0, fontSize: '16px', lineHeight: 1.5 }}>
                {p}
              </p>
            ))}
          </div>

          {/* Ceremonies */}
          <h2
            style={{
              fontFamily: 'Cinzel, serif',
              fontSize: '16px',
              letterSpacing: '0.18em',
              textAlign: 'center',
              color: '#5A0F24',
              textTransform: 'uppercase',
              margin: '0 0 12px',
            }}
          >
            Wedding Ceremonies
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '10px',
              marginBottom: '20px',
            }}
          >
            {ceremonies.map((event) => (
              <div
                key={event.id}
                style={{
                  border: '1px solid rgba(198, 151, 44, 0.5)',
                  borderRadius: '8px',
                  padding: '10px 12px',
                  background: '#FFFFFF',
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '16px', color: '#4A091B' }}>{event.name}</div>
                <div style={{ fontSize: '13px', color: '#7A5612', marginTop: '3px' }}>
                  {event.date} • {event.time}
                </div>
                <div style={{ fontSize: '13px', color: '#5A3B43' }}>{event.venue}</div>
              </div>
            ))}
          </div>

          {/* Venue + Families */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px',
              marginBottom: '18px',
            }}
          >
            <div style={{ border: '1px solid rgba(198, 151, 44, 0.45)', borderRadius: '8px', padding: '12px', background: '#FFFFFF' }}>
              <div style={{ fontFamily: 'Cinzel, serif', fontSize: '13px', color: '#9C7420', fontWeight: 700 }}>
                {families.groomFamily.heading}
              </div>
              <div style={{ fontSize: '14px', marginTop: '4px' }}>
                <strong>Father:</strong> {families.groomFamily.fatherName}
              </div>
              <div style={{ fontSize: '14px' }}>
                <strong>Mother:</strong> {families.groomFamily.motherName}
              </div>
            </div>

            <div style={{ border: '1px solid rgba(198, 151, 44, 0.45)', borderRadius: '8px', padding: '12px', background: '#FFFFFF' }}>
              <div style={{ fontFamily: 'Cinzel, serif', fontSize: '13px', color: '#9C7420', fontWeight: 700 }}>
                {families.brideFamily.heading}
              </div>
              <div style={{ fontSize: '14px', marginTop: '4px' }}>
                <strong>Father:</strong> {families.brideFamily.fatherName}
              </div>
              <div style={{ fontSize: '14px' }}>
                <strong>Mother:</strong> {families.brideFamily.motherName}
              </div>
            </div>
          </div>

          {/* Venue */}
          <div
            style={{
              textAlign: 'center',
              borderTop: '1px solid rgba(198, 151, 44, 0.45)',
              paddingTop: '14px',
            }}
          >
            <div style={{ fontFamily: 'Cinzel, serif', fontSize: '13px', color: '#9C7420', letterSpacing: '0.14em' }}>
              WEDDING VENUE
            </div>
            <div style={{ fontSize: '17px', fontWeight: 700, color: '#4A091B', marginTop: '3px' }}>
              {venue.venueName}
            </div>
            <div style={{ fontSize: '14px', color: '#5A3B43' }}>{venue.fullAddress}</div>
          </div>

          {/* Footer Sign Off */}
          <div style={{ textAlign: 'center', marginTop: '18px', fontSize: '16px', color: '#5A0F24' }}>
            <em>{closing.signOff}</em> <strong>{closing.coupleLine}</strong> — {closing.thankYouText}
          </div>
        </div>
      </div>
    </div>
  );
}
