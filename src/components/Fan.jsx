import { useEffect, useRef, useState } from 'react';

/* a cloth cut to fill w by h */
export const Cloth = ({ art, x, y, w, h }) => {
  const {
      box: [W, H],
      marks,
    } = art(),
    k = Math.max(w / W, h / H);
  return (
    <svg x={x} y={y} width={w} height={h} viewBox={`${(W - w / k) / 2} ${(H - h / k) / 2} ${w / k} ${h / k}`}>
      {marks.map(([ink, d, line, at, dash], i) => (
        <path
          key={i}
          d={d}
          transform={at}
          {...(line ? { fill: 'none', stroke: ink, strokeWidth: line, strokeDasharray: dash, strokeLinecap: 'round' } : { fill: ink })}
        />
      ))}
    </svg>
  );
};

/* A fan of sample cards on one rivet. The chosen blade stands taller in the middle, two show on either side, the rest wait behind.
   blades: { key, label, ink, text, bands: [{ h, fill, art }] }, sizes on a 390 wide drawing, first and step in degrees */
export default function Fan({ blades, at, pick, open, label, scale, r, wide, slim, first, step }) {
  const from = useRef(null),
    [drag, setDrag] = useState(0),
    [spread, setSpread] = useState(0),
    n = blades.length,
    turn = (k) => (((at + k) % n) + n) % n,
    near = (i) => {
      const k = (((i - at) % n) + n) % n;
      return k > n / 2 ? k - n : k;
    };
  /* it unfolds when it comes into view */
  useEffect(() => {
    const t = setTimeout(() => setSpread(1), 60);
    return () => clearTimeout(t);
  }, []);
  const end = (e) => {
    if (!from.current) return;
    const dx = e.clientX - from.current.x;
    setDrag(0);
    from.current = { done: Math.abs(dx) > 8 };
    if (Math.abs(dx) > 24) pick(turn(-Math.sign(dx) * Math.max(1, Math.min(2, Math.round(Math.abs(dx) / 90)))));
  };
  return (
    <div
      className="fan"
      role="group"
      aria-label={label}
      style={{ height: (r + 54) * scale }}
      onPointerDown={(e) => {
        from.current = { x: e.clientX };
      }}
      onPointerMove={(e) => {
        if (from.current?.x === undefined) return;
        const dx = e.clientX - from.current.x;
        if (Math.abs(dx) > 8) setDrag(Math.max(-12, Math.min(12, dx / 9)));
      }}
      onPointerUp={end}
      onPointerCancel={() => {
        from.current = null;
        setDrag(0);
      }}
    >
      <div className="fan-pivot" style={{ top: (r + 18) * scale, transform: `scale(${scale})` }}>
        {blades.map((b, i) => {
          const k = near(i),
            far = Math.abs(k),
            mid = k === 0,
            w = mid ? wide : slim,
            long = mid ? r + 14 : r,
            angle = k === 0 ? 0 : Math.sign(k) * (first + (Math.min(far, 3) - 1) * step) * spread;
          let y = 4;
          return (
            <button
              key={b.key}
              className={'blade' + (from.current?.x !== undefined ? ' held' : '') + (far > 2 ? ' folded' : '')}
              aria-label={b.label}
              aria-current={mid || undefined}
              tabIndex={far > 2 ? -1 : 0}
              aria-hidden={far > 2 || undefined}
              onClick={() => {
                if (from.current?.done) return;
                mid ? open?.() : pick(i);
              }}
              style={{
                width: w,
                height: long + 26,
                left: -w / 2,
                top: -long,
                transformOrigin: `50% ${long}px`,
                zIndex: 9 - far,
                opacity: far > 2 ? 0 : 1,
                transform: `rotate(${angle + drag}deg)`,
              }}
            >
              <svg width={w} height={long + 26} aria-hidden="true">
                <rect width={w} height={long + 26} rx="7" fill="#ffffff" />
                {b.bands.map((c, j) => {
                  const h = c.h + (mid && j === 0 ? 14 : 0),
                    at = { x: 4, y, width: w - 8, height: h };
                  y += h + 3;
                  if (c.art && far < 4) return <Cloth key={j} art={c.art} x={4} y={at.y} w={w - 8} h={h} />;
                  return <rect key={j} {...at} rx={j ? 1.5 : 4} fill={c.fill ?? '#ffffff'} />;
                })}
              </svg>
              <span className={'blade-text ' + (mid ? 'mid' : k < 0 ? 'left' : 'right')} style={{ color: b.ink }}>
                {b.text(mid)}
              </span>
            </button>
          );
        })}
        <span className="rivet" />
      </div>
    </div>
  );
}
