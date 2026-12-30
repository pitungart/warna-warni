import { LOGO } from '../lib/logo.js';
import { contrast } from '../lib/colour.js';

/* the rings show the chosen colour as it is; a hairline holds their shape where it would melt into the ground */
export default function Logo({ ring, ink, ground, height }) {
  const faint = contrast(ring, ground) < 1.5;
  return (
    <svg viewBox={LOGO.viewBox} role="img" aria-label="warna" style={{ display: 'block', height, width: 'auto', flex: 'none', overflow: 'visible' }}>
      <path
        className="logo-ring"
        fill={ring}
        stroke={ink}
        strokeOpacity={faint ? 1 : 0}
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
        d={LOGO.ring}
      />
      <path fill={ink} d={LOGO.word} />
    </svg>
  );
}
