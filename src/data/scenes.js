/* Scene patterns: five path strings, one per palette role, on an 800 by 600 field */
export const box = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;
export const SCENES = {
  kr: () => {
    const d = ['', '', '', '', ''],
      seam = [];
    let n = 0;
    const cut = (x, y, w, h, k) => {
      if (k === 0 || (w < 130 && h < 130)) {
        d[(n * 3 + (n >> 2)) % 5] += box(x, y, w, h);
        seam.push(box(x, y, w, h));
        n++;
        return;
      }
      const r = [0.36, 0.62, 0.44, 0.7, 0.3, 0.55][(n + k * 2) % 6];
      if (w * 1.1 > h) {
        const a = Math.round(w * r);
        cut(x, y, a, h, k - 1);
        cut(x + a, y, w - a, h, k - 1);
      } else {
        const a = Math.round(h * r);
        cut(x, y, w, a, k - 1);
        cut(x, y + a, w, h - a, k - 1);
      }
    };
    cut(0, 0, 800, 600, 5);
    return { d, seam: seam.join(''), w: 3, dash: '9 5' };
  },
  cn: () => {
    const ridge = (y, amp, ph) => {
      let s = `M0 600V${y}`;
      for (let x = 0; x <= 800; x += 10)
        s += `L${x} ${(y - amp * (Math.abs(Math.sin(x / 97 + ph)) * 0.7 + Math.abs(Math.sin(x / 41 + ph * 2)) * 0.3)).toFixed(1)}`;
      return s + 'V600z';
    };
    return {
      d: ['', 'M610 80a62 62 0 1 0 .1 0z', ridge(370, 170, 0.6), ridge(470, 150, 2.1), ridge(575, 130, 4)],
      seam: 'M70 372H250M130 394H330M560 446H730M500 468H660M250 548H420',
      w: 15,
      dash: 'none',
    };
  },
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
};

Object.assign(SCENES, {
  am: () => {
    const d = ['', '', '', '', box(0, 0, 800, 600)];
    const ball = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
    for (let r = 0; r < 12; r++)
      for (let c = 0; c < 15; c++) {
        const n = (r * 37 + c * 53 + r * c * 7) % 97,
          x = c * 58 + (r % 2) * 29 + (n % 13) - 6,
          y = r * 54 + (n % 11) - 5;
        d[n % 17 === 0 ? 1 : n % 3 === 0 ? 2 : 3] += ball(x, y, 24 + (n % 10));
      }
    return { d, seam: 'M-60 90C120 40 230 90 250 210S330 420 470 390S600 200 700 250S800 470 880 520', w: 74, dash: 'none' };
  },
  in: () => {
    const d = ['', '', '', '', box(0, 0, 800, 600)],
      pt = (cx, cy, r, a) => `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
    const ring = (cx, cy, n, r0, r1, w, off) => {
      let s = '';
      for (let i = 0; i < n; i++) {
        const a = ((i + off) * 2 * Math.PI) / n,
          m = r0 + (r1 - r0) * 0.55;
        s += `M${pt(cx, cy, r0, a)}Q${pt(cx, cy, m, a - w)} ${pt(cx, cy, r1, a)}Q${pt(cx, cy, m, a + w)} ${pt(cx, cy, r0, a)}z`;
      }
      return s;
    };
    const dots = (cx, cy, n, R, r, off) => {
      let s = '';
      for (let i = 0; i < n; i++) {
        const a = ((i + off) * 2 * Math.PI) / n,
          x = cx + R * Math.cos(a),
          y = cy + R * Math.sin(a);
        s += `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
      }
      return s;
    };
    const mandala = (cx, cy, k) => {
      d[3] += ring(cx, cy, 16, 60 * k, 272 * k, 0.3, 0);
      d[2] += ring(cx, cy, 16, 60 * k, 206 * k, 0.3, 0.5);
      d[1] += ring(cx, cy, 16, 40 * k, 146 * k, 0.32, 0);
      d[0] +=
        ring(cx, cy, 8, 0, 84 * k, 0.5, 0) +
        dots(cx, cy, 16, 232 * k, 6 * k, 0) +
        dots(cx, cy, 16, 176 * k, 4.5 * k, 0.5) +
        dots(cx, cy, 16, 252 * k, 5 * k, 0.5);
    };
    mandala(400, 300, 1);
    [
      [0, 0],
      [800, 0],
      [0, 600],
      [800, 600],
    ].forEach(([x, y]) => mandala(x, y, 0.72));
    return { d, seam: '', w: 0, dash: 'none' };
  },
  ir: () => {
    const d = ['', '', '', '', box(0, 0, 800, 600)],
      T = 133.33;
    const star = (cx, cy, R) => {
      let s = '';
      for (let i = 0; i < 16; i++) {
        const a = (i * Math.PI) / 8,
          r = i % 2 ? R * 0.7654 : R;
        s += `${i ? 'L' : 'M'}${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
      }
      return s + 'z';
    };
    for (let r = 0; r <= 5; r++)
      for (let c = 0; c <= 6; c++) {
        const x = c * T,
          y = r * T - 33;
        d[3] += star(x, y, T / 2 - 1);
        d[(r + c) % 2 ? 1 : 2] += star(x, y, T * 0.36);
        d[0] += star(x, y, T * 0.17);
        d[2] += star(x + T / 2, y + T / 2, T * 0.13);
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
});

Object.assign(SCENES, {
  /* a bathhouse mural. Roles: sky, sun, mountain, sea, and the lightest for snow, cloud and wave lines */
  jp: () => {
    const R = 200 / 3,
      top = 420,
      p = (x, y) => x.toFixed(1) + ' ' + y.toFixed(1);
    const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0z`;
    const pill = (x, y, w, h) => `M${x + h / 2} ${y}h${w - h}a${h / 2} ${h / 2} 0 0 1 0 ${h}h${h - w}a${h / 2} ${h / 2} 0 0 1 0 ${-h}z`;
    /* how far an arc of radius r shows before the scales in front cover it */
    const reach = (r) => {
      let a = 0;
      while (a < Math.PI / 2) {
        const x = r * Math.sin(a),
          y = -r * Math.cos(a);
        if (Math.hypot(x - R, y - R / 2) < R || Math.hypot(x, y - R) < R) break;
        a += 0.01;
      }
      return a;
    };
    const band = (cx, cy, r1, r2) => {
      const a = reach(r1),
        b = reach(r2),
        at = (r, t) => p(cx + r * Math.sin(t), cy - r * Math.cos(t));
      return `M${at(r1, -a)}A${r1} ${r1} 0 0 1 ${at(r1, a)}L${at(r2, b)}A${r2} ${r2} 0 0 0 ${at(r2, -b)}z`;
    };
    let sea = `M0 ${top}h800v${600 - top}h-800z`,
      light = '';
    for (let r = 0; r < 8; r++)
      for (let c = -1; c <= 6; c++) {
        const x = c * 2 * R + (r % 2) * R,
          y = top + (r * R) / 2;
        if (r < 2) sea += disc(x, y, R);
        light += band(x, y, R * 0.86, R) + band(x, y, R * 0.58, R * 0.72) + band(x, y, R * 0.3, R * 0.44);
      }
    const fuji =
      'M-60 430C150 372 268 236 338 112Q349 100 362 107L378 101L396 108L414 100L430 107Q443 100 454 112C524 236 650 372 860 430z';
    const snow =
      'M338 112Q349 100 362 107L378 101L396 108L414 100L430 107Q443 100 454 112C470.1 140.5 489.2 169.7 511.5 198.4L484 186L470 222L449 190L428 246L404 196L380 232L360 190L336 216L322 188L280.5 198.4C302.8 169.7 321.9 140.5 338 112z';
    let seam = '';
    for (let x = 100; x < 800; x += 100) seam += `M${x} 0V600`;
    for (let y = 100; y < 600; y += 100) seam += `M0 ${y}H800`;
    return {
      d: [
        '',
        disc(636, 150, 74),
        fuji,
        sea,
        snow + pill(36, 92, 170, 26) + pill(84, 126, 176, 26) + pill(566, 232, 170, 26) + pill(640, 266, 220, 26) + light,
      ],
      seam,
      w: 1.5,
      dash: 'none',
    };
  },
});
