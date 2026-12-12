import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, ExternalLink, Compass, Edit3 } from 'lucide-react';
import { OrnamentalDivider, FloralCorner } from './RoyalOrnaments';

export function VenueSection({ couple, venue, isGuestView, onOpenStudio }) {
  const query = (venue.mapQuery || '').trim();
  const hasRealMap = Boolean(venue.googleMapsEmbedUrl?.trim() || query);

  const embedUrl = venue.googleMapsEmbedUrl?.trim()
    ? venue.googleMapsEmbedUrl.trim()
    : query
      ? `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`
      : '';

  const directionsUrl = venue.directionsUrl?.trim()
    ? venue.directionsUrl.trim()
    : query
      ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`
      : '';

  const mapsViewUrl = query
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
    : '';

  return (
    <section id="venue" className="section-shell section-blush">
      <div className="container-royal">
        <div className="section-header">
          <div className="section-eyebrow">✦ Location &amp; Directions ✦</div>
          <h2 className="section-title" style={{ color: 'var(--burgundy)' }}>
            {venue.heading}
          </h2>
          <OrnamentalDivider />
          <p className="section-subtitle">
            {hasRealMap
              ? 'Follow the route below to arrive comfortably at our celebration.'
              : 'No invented address or fake map is displayed. Add the actual venue address to activate the live Google Map and navigation directions.'}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="royal-card"
          style={{
            padding: 'clamp(1.4rem, 3.5vw, 2.4rem)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: 'clamp(1.4rem, 3vw, 2.4rem)',
            alignItems: 'center',
          }}
        >
          <FloralCorner position="top-left" />
          <FloralCorner position="bottom-right" />

          {/* Venue Info Column */}
          <div>
            <span className="placeholder-pill">
              <MapPin size={13} />
              <span>{hasRealMap ? 'Confirmed Wedding Venue' : 'Venue Location Placeholder'}</span>
            </span>

            <h3
              className="font-serif"
              style={{
                margin: '1rem 0 0.65rem',
                fontSize: 'clamp(1.65rem, 3.2vw, 2.25rem)',
                color: 'var(--burgundy)',
                fontWeight: 600,
                lineHeight: 1.18,
              }}
            >
              {venue.venueName}
            </h3>

            <p
              style={{
                margin: '0 0 0.75rem',
                fontSize: '1rem',
                color: 'var(--ink)',
                lineHeight: 1.65,
              }}
            >
              {venue.fullAddress}
            </p>

            {venue.landmark && (
              <p
                style={{
                  margin: '0 0 1.45rem',
                  fontSize: '0.9rem',
                  color: 'var(--ink-muted)',
                  fontStyle: 'italic',
                }}
              >
                {venue.landmark}
              </p>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center' }}>
              {hasRealMap ? (
                <>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-royal-gold"
                    style={{ padding: '0.8rem 1.55rem', fontSize: '0.8rem' }}
                  >
                    <Navigation size={15} />
                    <span>Get Directions</span>
                  </a>
                  {mapsViewUrl && (
                    <a
                      href={mapsViewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-royal-outline"
                      style={{ padding: '0.78rem 1.3rem', fontSize: '0.78rem' }}
                    >
                      <ExternalLink size={14} />
                      <span>Open in Google Maps</span>
                    </a>
                  )}
                </>
              ) : (
                <>
                  <button
                    type="button"
                    disabled
                    className="btn-royal-gold"
                    title="Add venue address in Studio Editor to activate directions"
                    style={{ padding: '0.8rem 1.55rem', fontSize: '0.8rem' }}
                  >
                    <Navigation size={15} />
                    <span>Get Directions (Pending Venue)</span>
                  </button>
                  {!isGuestView && (
                    <button
                      type="button"
                      onClick={() => onOpenStudio('venue')}
                      className="btn-royal-outline"
                      style={{ padding: '0.76rem 1.25rem', fontSize: '0.76rem' }}
                    >
                      <Edit3 size={14} />
                      <span>Set Venue &amp; Map</span>
                    </button>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Map Embed OR Honest Royal Placeholder */}
          <div
            style={{
              borderRadius: '18px',
              overflow: 'hidden',
              border: '1.5px solid rgba(212, 175, 55, 0.5)',
              minHeight: 310,
              background: hasRealMap
                ? '#F4EAD8'
                : 'radial-gradient(circle at 50% 35%, #5A0F24 0%, #2B0510 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
            }}
          >
            {hasRealMap ? (
              <iframe
                title={`Google Maps location for ${venue.venueName}`}
                src={embedUrl}
                width="100%"
                height="330"
                style={{ border: 0, display: 'block' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div
                style={{
                  padding: '2rem 1.5rem',
                  textAlign: 'center',
                  color: '#FCF9F2',
                  maxWidth: 380,
                }}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    margin: '0 auto 1rem',
                    borderRadius: '50%',
                    border: '1.5px solid rgba(243, 223, 172, 0.6)',
                    background: 'rgba(212, 175, 55, 0.14)',
                    display: 'grid',
                    placeItems: 'center',
                    color: '#F6E7C1',
                  }}
                >
                  <Compass size={28} />
                </div>
                <div
                  className="font-serif"
                  style={{ fontSize: '1.38rem', color: '#F6E7C1', marginBottom: '0.45rem' }}
                >
                  Google Maps Embed Placeholder
                </div>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'rgba(252, 249, 242, 0.82)', lineHeight: 1.6 }}>
                  To ensure authentic directions, an interactive Google Map will activate automatically
                  once {couple.groomName} &amp; {couple.brideName}’s confirmed venue location is entered.
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
