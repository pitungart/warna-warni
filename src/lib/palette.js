import { GROW, HARMONIES, dist } from './colour.js';

export const HAIR = 'inset 0 0 0 1px rgba(11,12,15,0.12)';
export const RING = '0 0 0 3px #ffffff, 0 0 0 6px #0b0c0f';
export const chip = (sel) => ({ sel, bg: sel ? '#0b0c0f' : '#eceef1', fg: sel ? '#ffffff' : '#0b0c0f' });
export const bars = (cols) => cols.map((c, i) => ({ ...c, grow: GROW[i % GROW.length] }));
export const nearest = (c, list) =>
  list.reduce(
    (a, b) => {
      const [L, A, B] = b.lab.map((v, i) => v - c.lab[i]),
        tint = c.ch > 0.1,
        d = Math.hypot(L * 0.6, A, B) + (tint ? (b.ch < 0.07 ? 30 : dist(b.h, c.h) * 0.4) : 0);
      return d < a[0] ? [d, b] : a;
    },
    [1e9, null],
  );

/* the strongest colour of a palette speaks for it in the logo */
export const vivid = (y, keys) => keys.reduce((a, k) => (y.by[k].ch > y.by[a].ch ? k : a));

/* a library colour leads: the palette closest to it takes it in, in place of its nearest colour */
export function follow(y, c) {
  const [, near, m] = y.pals
    .map((m) => [
      ...nearest(
        c,
        m.keys.map((k) => y.by[k]),
      ),
      m,
    ])
    .reduce((a, b) => (b[0] < a[0] ? b : a));
  return {
    picked: c.key,
    base: c.key,
    led: c.key,
    logo: c.key,
    mood: m.id,
    shuffled: [c.key, ...m.keys.filter((k) => k !== near.key && k !== c.key)],
    turn: 0,
  };
}

export function harmony(y, base, mode, neutrals) {
  const C = y.colors,
    used = new Set([base.key]),
    out = [base];
  const add = (c) => {
    if (c && !used.has(c.key)) {
      used.add(c.key);
      out.push(c);
    }
  };
  if (mode === 'mono') {
    const list = C.filter((c) => c !== base && c.ch > 0.06 && dist(c.h, base.h) < 18).sort((a, b) => a.l - b.l);
    const n = Math.min(4, list.length);
    for (let i = 0; i < n; i++) add(list[Math.round((i * (list.length - 1)) / Math.max(1, n - 1))]);
  } else {
    HARMONIES.find((h) => h[0] === mode)[3]
      .slice(1)
      .forEach((off) => {
        const t = (base.h + off + 360) % 360;
        const score = (c) => dist(c.h, t) / 60 + 0.6 * Math.abs(c.l - base.l) + 0.4 * Math.abs(c.ch - base.ch);
        add(C.filter((c) => !used.has(c.key) && c.ch >= 0.08).sort((a, b) => score(a) - score(b))[0]);
      });
  }
  if (neutrals) {
    const near = (f) => C.filter((c) => !used.has(c.key) && f(c)).sort((a, b) => dist(a.h, base.h) - dist(b.h, base.h))[0];
    add(near((c) => c.l > 0.9 && c.ch < 0.16));
    add(near((c) => c.l < 0.2 && c.ch < 0.14));
  }
  return out;
}
