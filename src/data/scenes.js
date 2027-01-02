/* Scene patterns: five path strings, one per palette role, on an 800 by 600 field */
export const box = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;
export const SCENES = {
  af: () => {
    const d = ['', '', '', '', ''],
      W = 100,
      H = 75,
      seam = [];
    for (let c = 0; c < 8; c++) {
      seam.push(`M${c * W} 0V600`);
      for (let r = 0; r < 8; r++) {
        const x = c * W,
          y = r * H;
        if ((r + c) % 2) {
          [0, 1, 2, 3, 4].forEach((i) => {
            d[[0, 4, 1, 4, 0][i]] += box(x + i * 20, y, 20, H);
          });
        } else {
          const k = ((r + c) / 2) % 2;
          d[4] += box(x, y, W, H);
          d[k ? 2 : 3] += box(x, y + 8, W, 12) + box(x, y + H - 20, W, 12);
          d[k ? 0 : 1] += box(x, y + 26, W, 23);
          d[k ? 3 : 2] += box(x + 20, y + 32, 15, 11) + box(x + 65, y + 32, 15, 11);
        }
      }
    }
    return { d, seam: seam.join(''), w: 3, dash: 'none' };
  },
  id: () => {
    const d = ['', '', '', '', ''],
      T = 100;
    const leaf = (x, y, a, b, sx, sy) => {
      const u = Math.SQRT1_2,
        X = (p, q) => (x + (p * sx + q * -sy) * u).toFixed(1),
        Y = (p, q) => (y + (p * sy + q * sx) * u).toFixed(1);
      return `M${X(-a, 0)} ${Y(-a, 0)}A${a} ${b} ${sx * sy > 0 ? 45 : -45} 1 0 ${X(a, 0)} ${Y(a, 0)}A${a} ${b} ${sx * sy > 0 ? 45 : -45} 1 0 ${X(-a, 0)} ${Y(-a, 0)}z`;
    };
    d[4] = box(0, 0, 800, 600);
    for (let r = -1; r <= 6; r++)
      for (let c = -1; c <= 8; c++) {
        const cx = c * T + 50,
          cy = r * T + 50,
          k = (((r + c) % 3) + 3) % 3;
        [
          [1, 1],
          [1, -1],
          [-1, 1],
          [-1, -1],
        ].forEach(([sx, sy]) => {
          const x = cx + sx * 25,
            y = cy + sy * 25;
          d[k + 1] += leaf(x, y, 30, 18, sx, sy);
          d[0] +=
            `M${x + sx * 6 - 4} ${y + sy * 6}a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z` +
            `M${x - sx * 6 - 4} ${y - sy * 6}a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z`;
        });
        d[0] += `M${cx - 5} ${cy}l5 -5l5 5l-5 5z`;
      }
    return { d, seam: '', w: 0, dash: 'none' };
  },
  mx: () => {
    const d = ['', '', '', '', box(0, 0, 800, 600)],
      S = 15;
    for (let x = 0; x < 800; x += 80) {
      d[3] += box(x + 10, 0, 8, 600);
      d[2] += box(x + 34, 0, 4, 600);
      d[1] += box(x + 58, 0, 8, 600);
    }
    const dia = (cx, cy, n) => {
      let s = '';
      for (let i = -n; i <= n; i++) {
        const w = (n - Math.abs(i) + 1) * S * 1.35;
        s += box(+(cx - w).toFixed(1), cy + i * S - S / 2, +(2 * w).toFixed(1), S + 0.4);
      }
      return s;
    };
    const nest = (cx, cy, N) => {
      [
        [3, 1],
        [2, 0.8],
        [1, 0.58],
        [0, 0.34],
      ].forEach(([k, f]) => {
        d[k] += dia(cx, cy, Math.round(N * f));
      });
    };
    nest(400, 300, 17);
    [
      [0, 0],
      [800, 0],
      [0, 600],
      [800, 600],
    ].forEach(([x, y]) => nest(x, y, 11));
    return { d, seam: '', w: 0, dash: 'none' };
  },
};
