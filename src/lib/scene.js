import { SCENES } from '../data/scenes.js';
import { CLOTHS } from '../data/cloths.js';
import { lum } from './colour.js';

/* the picture's paths and fills, ready to draw in an 800 by 600 box. Roles run from light to dark */
function paint(y, roles) {
  const sc = (y.scene ??= SCENES[y.id]());
  return [
    /* the ground, the darkest role, goes first */
    ...[4, 3, 2, 1, 0].map((k) => [roles[k].hex, sc.d[k]]),
    ...(sc.seam ? [[roles[y.id === 'af' ? 4 : 0].hex, sc.seam, sc.w, undefined, sc.dash]] : []),
  ];
}

/* the country's cloth in a palette: marks to draw, and the box they fill. Every turn lets the next colour lead */
export function cloth(y, cols, turn = 0, W = 200, H = 240) {
  const made = CLOTHS[y.id];
  if (!made) {
    const roles = [...cols].sort((a, b) => lum(b.hex) - lum(a.hex));
    return {
      box: [800, 600],
      marks: paint(
        y,
        roles.map((_, i) => roles[(i + turn) % roles.length]),
      ),
    };
  }
  /* the ground is the darkest colour that does not lead, so the motif always stands clear of it */
  const lead = cols[turn % cols.length],
    [light, mid, deep, dark] = cols.filter((c) => c !== lead).sort((p, q) => lum(q.hex) - lum(p.hex));
  const ink = { l: lead.hex, a: light.hex, b: mid.hex, c: deep.hex, g: dark.hex };
  if (y.id === 'am') Object.assign(ink, { c: light.hex, a: mid.hex, b: deep.hex });
  const kept = (y.cloth ??= {});
  return { box: [W, H], marks: (kept[W] ??= made(W, H)).map(([k, d, w, at]) => [ink[k], d, w, at]) };
}
