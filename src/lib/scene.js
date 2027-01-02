import { SCENES, box } from '../data/scenes.js';
import { CLOTHS } from '../data/cloths.js';
import { lum } from './colour.js';

/* which colour of a palette plays which part in the country's picture */
export function rolesOf(y, cols) {
  const order = [...cols].sort((a, b) => lum(b.hex) - lum(a.hex));
  if (y.id === 'cn') {
    const r = order.slice(1),
      sun = r.reduce((a, c) => (c.ch > a.ch ? c : a));
    return [order[0], sun, ...r.filter((c) => c !== sun)];
  }
  if (y.id === 'jp') {
    const m = order.slice(1, -1),
      sun = m.reduce((a, c) => (c.ch > a.ch ? c : a)),
      o = m.filter((c) => c !== sun),
      gap = (c) => Math.hypot(...[1, 3, 5].map((i) => parseInt(c.hex.slice(i, i + 2), 16) - parseInt(sun.hex.slice(i, i + 2), 16)));
    if (gap(o[0]) < 110 && gap(o[1]) > gap(o[0])) o.reverse();
    return [o[0], sun, order[4], o[1], order[0]];
  }
  return order;
}

/* the picture's paths and fills, ready to draw in an 800 by 600 box */
export function paint(y, roles) {
  const sc = (y.scene ??= SCENES[y.id]());
  return {
    d0: box(0, 0, 800, 600),
    f0: roles[0].hex,
    ...Object.fromEntries(
      sc.d.flatMap((d, i) => {
        /* draw the ground role first */
        const k = y.id === 'kr' || y.id === 'cn' || y.id === 'jp' ? i : 4 - i;
        return [
          ['d' + (i + 1), sc.d[k]],
          ['f' + (i + 1), roles[k].hex],
        ];
      }),
    ),
    seam: sc.seam,
    seamColor: y.id === 'af' || y.id === 'jp' ? roles[4].hex : roles[0].hex,
    seamWidth: sc.w,
    seamDash: sc.dash,
  };
}

/* the country's cloth in a palette: marks to draw, and the box they fill */
export function cloth(y, cols) {
  const made = CLOTHS[y.id];
  if (!made) {
    const s = paint(y, rolesOf(y, cols));
    return {
      box: [800, 600],
      marks: [
        ...[0, 1, 2, 3, 4, 5].map((i) => [s['f' + i], s['d' + i]]),
        ...(s.seam ? [[s.seamColor, s.seam, s.seamWidth, undefined, s.seamDash]] : []),
      ],
    };
  }
  /* the head of the blade already wears the lead colour, so the ground is the darkest of the others */
  const [lead, ...rest] = cols,
    [c, b, a, g] = [...rest].sort((p, q) => lum(q.hex) - lum(p.hex));
  const ink = { l: lead.hex, a: c.hex, b: b.hex, c: a.hex, g: g.hex };
  if (y.id === 'am') Object.assign(ink, { c: c.hex, a: b.hex, b: a.hex });
  return { box: [200, 240], marks: (y.cloth ??= made()).map(([k, d, w, at]) => [ink[k], d, w, at]) };
}
