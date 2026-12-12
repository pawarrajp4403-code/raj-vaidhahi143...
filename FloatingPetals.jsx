import React, { useMemo } from 'react';

export function FloatingPetals({ intensity = 'normal' }) {
  const count = intensity === 'celebrate' ? 22 : 14;

  const petals = useMemo(
    () =>
      Array.from({ length: count }).map((_, idx) => ({
        id: idx,
        left: `${(idx * 7.3 + (idx % 3) * 4) % 98}%`,
        size: 11 + (idx % 5) * 4,
        duration: `${11 + (idx % 6) * 2.4}s`,
        delay: `${-(idx * 1.3)}s`,
        drift: `${idx % 2 === 0 ? 52 : -48}px`,
        spin: `${240 + (idx % 4) * 90}deg`,
        kind: idx % 3, // 0: rose petal, 1: blush petal, 2: gold sparkle
      })),
    [count]
  );

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        contain: 'layout style',
        transform: 'translateZ(0)',
        zIndex: 20,
      }}
    >
      {petals.map((p) => (
        <span
          key={p.id}
          style={{
            position: 'absolute',
            top: '-10%',
            left: p.left,
            width: p.kind === 2 ? 7 : p.size,
            height: p.kind === 2 ? 7 : p.size * 1.25,
            borderRadius: p.kind === 2 ? '50%' : '75% 15% 75% 15%',
            background:
              p.kind === 0
                ? 'radial-gradient(circle at 30% 30%, #B83A56, #6F152E)'
                : p.kind === 1
                  ? 'radial-gradient(circle at 30% 30%, #FAD6DF, #DF8FA2)'
                  : 'radial-gradient(circle, #FFF4C8 0%, #D4AF37 70%)',
            boxShadow:
              p.kind === 2
                ? '0 0 12px rgba(243, 223, 172, 0.85)'
                : '0 4px 10px rgba(90, 15, 36, 0.14)',
            opacity: p.kind === 2 ? 0.72 : 0.6,
            '--drift-x': p.drift,
            '--spin-deg': p.spin,
            animation: `petalFall ${p.duration} linear ${p.delay} infinite`,
            willChange: 'transform, opacity',
            backfaceVisibility: 'hidden',
          }}
        />
      ))}
    </div>
  );
}
