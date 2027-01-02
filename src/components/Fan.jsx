import { useEffect, useId, useRef, useState } from 'react';

const rad = (d) => (d * Math.PI) / 180;
/* a slice of a ring around the fan's rivet, pointing up, `half` degrees to either side */
const slice = (r1, r0, half) => {
  const s = Math.sin(rad(half)),
    c = Math.cos(rad(half)),
    p = (r, k) => `${(k * r * s).toFixed(2)} ${(-r * c).toFixed(2)}`;
  return `M${p(r0, -1)}L${p(r1, -1)}A${r1} ${r1} 0 0 1 ${p(r1, 1)}L${p(r0, 1)}A${r0} ${r0} 0 0 0 ${p(r0, -1)}Z`;
};

export const Art = ({ s }) => (
  <>
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <path key={i} d={s['d' + i]} fill={s['f' + i]} />
    ))}
    <path d={s.seam} fill="none" stroke={s.seamColor} strokeWidth={s.seamWidth} strokeLinecap="round" strokeDasharray={s.seamDash} />
  </>
);

/* A folding fan. The chosen blade opens wide in the middle, two lie half shut on either side, the rest stay folded behind.
   blades: { key, label, bands: [{ to, fill, art }], text }, widths in degrees, lengths on a 390 wide drawing */
export default function Fan({ blades, at, pick, open, label, scale, r, wide, slim, step }) {
  const id = useId(),
    from = useRef(null),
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
      style={{ height: (r + 40) * scale }}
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
      <div className="fan-pivot" style={{ top: (r + 14) * scale, transform: `scale(${scale})` }}>
        {blades.map((b, i) => {
          const k = near(i),
            far = Math.abs(k),
            mid = k === 0,
            half = mid ? wide : slim,
            long = mid ? r + 12 : r,
            angle = k === 0 ? 0 : Math.sign(k) * (wide + slim - 1 + (Math.min(far, 3) - 1) * step) * spread,
            w = Math.ceil(2 * long * Math.sin(rad(half))) + 4;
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
                height: long,
                left: -w / 2,
                top: -long,
                zIndex: 9 - far,
                opacity: far > 2 ? 0 : 1,
                transform: `rotate(${angle + drag}deg)`,
              }}
            >
              <svg viewBox={`${-w / 2} ${-long} ${w} ${long}`} width={w} height={long} aria-hidden="true">
                <path d={slice(long, 8, half)} fill="#ffffff" />
                {b.bands.map((c, j) => {
                  const top = j ? b.bands[j - 1].to : 1,
                    a = long * top - (j ? 1.5 : 3),
                    z = long * c.to + 1.5,
                    d = slice(a, z, half - 0.45);
                  if (!c.art || far > 2) return <path key={j} d={d} fill={c.fill} />;
                  const size = Math.max((2 * a * Math.sin(rad(half))) / 800, (a - z * Math.cos(rad(half))) / 600) * (c.zoom ?? 1);
                  return (
                    <g key={j}>
                      <clipPath id={id + i + j}>
                        <path d={d} />
                      </clipPath>
                      <g clipPath={`url(#${id + i + j})`}>
                        <g transform={`translate(${-400 * size} ${-(a + z * Math.cos(rad(half))) / 2 - 300 * size}) scale(${size})`}>
                          <Art s={c.art()} />
                        </g>
                      </g>
                    </g>
                  );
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
