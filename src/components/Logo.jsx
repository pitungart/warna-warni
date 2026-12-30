import { LOGO } from '../lib/logo.js';

export default function Logo({ ink = '#1E2A44', petal = '#A65F3A', height = '36px' }) {
  return (
    <svg viewBox={LOGO.viewBox} role="img" aria-label="warna" style={{ display: 'block', height, width: 'auto', flex: 'none' }}>
      <path fill={ink} d={LOGO.word} />
      <path fill={petal} d={LOGO.leaf} />
    </svg>
  );
}
