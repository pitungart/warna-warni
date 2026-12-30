import { LOGO, dress } from '../lib/logo.js';

export default function Logo({ colours, ground, height }) {
  const c = dress(colours, ground);
  return (
    <svg
      className="logo"
      viewBox={LOGO.viewBox}
      role="img"
      aria-label="warna"
      style={{ display: 'block', height, width: 'auto', flex: 'none', overflow: 'visible' }}
    >
      <path fill={c.ring} stroke={c.line ?? c.ring} strokeWidth={c.line ? 1.5 : 0} vectorEffect="non-scaling-stroke" d={LOGO.ring} />
      {['w', 'stem', 'r', 'n'].map((k) => (
        <path key={k} fill={c[k]} d={LOGO[k]} />
      ))}
    </svg>
  );
}
