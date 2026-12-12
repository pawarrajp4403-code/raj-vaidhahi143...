import React from 'react';

export function MandalaBackdrop({ className = '', style = {}, opacity = 0.08, spin = true }) {
  return (
    <svg
      viewBox="0 0 400 400"
      aria-hidden="true"
      className={className}
      style={{
        opacity,
        animation: spin ? 'gentleRotate 80s linear infinite' : undefined,
        willChange: spin ? 'transform' : undefined,
        transform: 'translateZ(0)',
        backfaceVisibility: 'hidden',
        pointerEvents: 'none',
        ...style,
      }}
    >
      <defs>
        <radialGradient id="mandalaGold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F6E7C1" />
          <stop offset="65%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9C7420" />
        </radialGradient>
      </defs>
      <g fill="none" stroke="url(#mandalaGold)" strokeWidth="1.2">
        <circle cx="200" cy="200" r="186" strokeDasharray="4 4" />
        <circle cx="200" cy="200" r="168" />
        <circle cx="200" cy="200" r="134" strokeDasharray="2 5" />
        <circle cx="200" cy="200" r="98" />
        <circle cx="200" cy="200" r="62" />
        <circle cx="200" cy="200" r="24" />
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i * 360) / 16;
          return (
            <g key={i} transform={`rotate(${angle} 200 200)`}>
              <path d="M200 14 Q216 42 200 72 Q184 42 200 14 Z" />
              <path d="M200 66 Q214 96 200 132 Q186 96 200 66 Z" />
              <path d="M200 138 Q208 160 200 176 Q192 160 200 138 Z" />
              <circle cx="200" cy="30" r="2.5" fill="#D4AF37" />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

export function OrnamentalDivider({ light = false }) {
  const stroke = light ? '#F3DFAC' : '#B68A28';
  const accent = light ? '#E5C57B' : '#5A0F24';

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.8rem',
        margin: '1rem auto 0',
      }}
      aria-hidden="true"
    >
      <span
        style={{
          height: '1px',
          width: 'clamp(44px, 12vw, 110px)',
          background: `linear-gradient(90deg, transparent, ${stroke})`,
        }}
      />
      <svg width="46" height="24" viewBox="0 0 46 24" fill="none">
        <path
          d="M23 2C26.5 7.5 31 11 37 12C31 13 26.5 16.5 23 22C19.5 16.5 15 13 9 12C15 11 19.5 7.5 23 2Z"
          stroke={stroke}
          strokeWidth="1.3"
          fill={accent}
          fillOpacity="0.18"
        />
        <circle cx="23" cy="12" r="2.8" fill={stroke} />
        <circle cx="4" cy="12" r="1.6" fill={stroke} />
        <circle cx="42" cy="12" r="1.6" fill={stroke} />
      </svg>
      <span
        style={{
          height: '1px',
          width: 'clamp(44px, 12vw, 110px)',
          background: `linear-gradient(90deg, ${stroke}, transparent)`,
        }}
      />
    </div>
  );
}

export function FloralCorner({ position = 'top-left', light = false }) {
  const color = light ? '#F3DFAC' : '#C6972C';
  const blush = light ? '#F6DCE1' : '#7A1B36';
  const transforms = {
    'top-left': 'none',
    'top-right': 'scaleX(-1)',
    'bottom-left': 'scaleY(-1)',
    'bottom-right': 'scale(-1)',
  };

  const posStyles = {
    'top-left': { top: 10, left: 10 },
    'top-right': { top: 10, right: 10 },
    'bottom-left': { bottom: 10, left: 10 },
    'bottom-right': { bottom: 10, right: 10 },
  };

  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      style={{
        position: 'absolute',
        pointerEvents: 'none',
        opacity: 0.72,
        transform: transforms[position],
        ...posStyles[position],
      }}
    >
      <path d="M6 48V18C6 11.3726 11.3726 6 18 6H48" stroke={color} strokeWidth="1.4" />
      <path d="M12 42V20C12 15.5817 15.5817 12 20 12H42" stroke={color} strokeWidth="0.9" strokeDasharray="2 3" />
      <path d="M16 16C20 10 28 11 26 18C19 20 14 20 16 16Z" fill={blush} fillOpacity="0.25" stroke={color} strokeWidth="1" />
      <circle cx="15" cy="15" r="2.5" fill={color} />
      <circle cx="29" cy="11" r="1.6" fill={color} />
      <circle cx="11" cy="29" r="1.6" fill={color} />
    </svg>
  );
}

/**
 * Bespoke Royal Indian Groom Vector Portrait Illustration
 * Displayed for the Groom when no custom photograph has been uploaded yet.
 */
export function RoyalGroomIllustration() {
  return (
    <svg
      viewBox="0 0 420 560"
      role="img"
      aria-label="Illustrative Royal Indian Groom Portrait in Ivory Sherwani and Turban"
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <defs>
        <linearGradient id="palaceSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6F152E" />
          <stop offset="55%" stopColor="#460A1B" />
          <stop offset="100%" stopColor="#24040D" />
        </linearGradient>
        <radialGradient id="goldenHalo" cx="50%" cy="38%" r="45%">
          <stop offset="0%" stopColor="#F8E7B9" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#D4AF37" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sherwaniSilk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFDF8" />
          <stop offset="55%" stopColor="#F4E9D2" />
          <stop offset="100%" stopColor="#DFCCA6" />
        </linearGradient>
        <linearGradient id="goldBrooch" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF0BD" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9C7420" />
        </linearGradient>
      </defs>

      {/* Royal Palace Arch Backdrop */}
      <rect width="420" height="560" fill="url(#palaceSky)" />
      <circle cx="210" cy="210" r="175" fill="url(#goldenHalo)" />

      {/* Palace Jharokha Arch Lines */}
      <path
        d="M52 560 V220 C52 115 126 56 210 38 C294 56 368 115 368 220 V560"
        fill="rgba(252,249,242,0.04)"
        stroke="#D4AF37"
        strokeOpacity="0.48"
        strokeWidth="2"
      />
      <path
        d="M72 560 V226 C72 132 138 78 210 62 C282 78 348 132 348 226 V560"
        fill="none"
        stroke="#F3DFAC"
        strokeOpacity="0.24"
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />

      {/* Subtle Palace Hanging Garland Strands */}
      {[100, 145, 275, 320].map((x, idx) => (
        <g key={x} opacity="0.62">
          <line x1={x} y1="60" x2={x} y2={idx % 2 === 0 ? 155 : 132} stroke="#D4AF37" strokeWidth="1" />
          <circle cx={x} cy={idx % 2 === 0 ? 160 : 137} r="5.5" fill="#F29F3D" />
          <circle cx={x} cy={idx % 2 === 0 ? 142 : 119} r="4.5" fill="#FFFDF8" />
        </g>
      ))}

      {/* Groom Shoulders & Royal Ivory Sherwani */}
      <path
        d="M74 560 C82 435 122 372 172 355 L210 374 L248 355 C298 372 338 435 346 560 Z"
        fill="url(#sherwaniSilk)"
        stroke="#D4AF37"
        strokeWidth="2"
      />
      {/* Sherwani Zari Placket & Buttons */}
      <path d="M210 368 V560" stroke="#C6972C" strokeWidth="3" />
      {[396, 428, 460, 492, 524].map((y) => (
        <circle key={y} cx="210" cy={y} r="4.2" fill="url(#goldBrooch)" stroke="#7A5612" strokeWidth="0.8" />
      ))}

      {/* Royal Draped Dupatta / Stole */}
      <path
        d="M132 380 C162 435 196 476 238 560 H168 C132 496 106 446 102 405 Z"
        fill="#6F152E"
        fillOpacity="0.86"
        stroke="#D4AF37"
        strokeWidth="1.5"
      />

      {/* Emerald & Pearl Layered Mala Necklace */}
      <path
        d="M174 358 Q210 420 246 358"
        fill="none"
        stroke="#FCF9F2"
        strokeWidth="4.5"
        strokeDasharray="1 6"
        strokeLinecap="round"
      />
      <path
        d="M164 364 Q210 448 256 364"
        fill="none"
        stroke="#D4AF37"
        strokeWidth="2"
      />
      <circle cx="210" cy="408" r="6" fill="#1E6B52" stroke="#F3DFAC" strokeWidth="1.5" />

      {/* Neck & Groom Face Silhouette */}
      <rect x="192" y="318" width="36" height="46" rx="14" fill="#D8A47F" />
      <path
        d="M164 242 C164 196 256 196 256 242 C256 294 236 334 210 334 C184 334 164 294 164 242 Z"
        fill="#E3B38E"
      />
      {/* Groom Gentle Smile & Facial Shading */}
      <path d="M180 244 Q192 238 202 244" stroke="#4D2618" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M218 244 Q228 238 240 244" stroke="#4D2618" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M196 292 Q210 302 224 292" stroke="#8C4838" strokeWidth="2.4" fill="none" strokeLinecap="round" />

      {/* Royal Ivory & Champagne Gold Safa (Turban) */}
      <path
        d="M148 228 C144 176 174 142 210 142 C248 142 278 176 272 228 C252 214 168 214 148 228 Z"
        fill="url(#sherwaniSilk)"
        stroke="#D4AF37"
        strokeWidth="2"
      />
      {/* Turban Diagonal Pleats */}
      <path d="M154 205 Q210 172 268 202" fill="none" stroke="#D4AF37" strokeWidth="1.8" />
      <path d="M160 184 Q212 154 264 186" fill="none" stroke="#C6972C" strokeWidth="1.4" />
      <path d="M174 164 Q212 146 250 166" fill="none" stroke="#D4AF37" strokeWidth="1.2" />

      {/* Ornate Golden Kalgi Feather Brooch */}
      <path
        d="M236 164 C248 122 276 104 282 108 C276 132 256 154 242 170 Z"
        fill="url(#goldBrooch)"
        stroke="#FFF4CC"
        strokeWidth="1"
      />
      <circle cx="237" cy="168" r="8" fill="#5A0F24" stroke="#F6E7C1" strokeWidth="2" />
      <circle cx="237" cy="168" r="3" fill="#F6E7C1" />
    </svg>
  );
}
