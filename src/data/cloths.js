/* The cloth on every country's blade of the phone fan, and under every palette, in a field of W by H.
   Three countries already have their cloth as a picture (batik, kente, sarape); these are the other six.
   Each returns marks back to front: [ink, path, stroke width, transform]. Inks: g ground, l lead, a b c the rest. */
const box = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;
const dot = (x, y, r) => `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
const ring = (x, y, n, R, r, off = 0) =>
  Array.from({ length: n }, (_, i) => {
    const a = ((i + off) * 2 * Math.PI) / n;
    return dot(x + R * Math.cos(a), y + R * Math.sin(a), r);
  }).join('');
/* offset rows, like bricks */
const rows = (W, H, w, h, draw) => {
  for (let r = -1; r * h < H + 20; r++) for (let c = -1; c * w < W + 40; c++) draw(c * w + (r % 2 ? w / 2 : 0), r * h, r, c);
};

export const CLOTHS = {
  /* asanoha, the hemp leaf stitched on sashiko and printed on kimono */
  jp: (W, H) => {
    const s = 50,
      h = s * 0.866;
    const at = (x, y, r, a) => [x + r * Math.cos((a * Math.PI) / 180), y + r * Math.sin((a * Math.PI) / 180)].map((v) => v.toFixed(1)),
      hex = ['', '', ''];
    let line = '';
    for (let r = -1; r * h < H + s; r++)
      for (let c = -2; c * s < W + 2 * s; c++) {
        const x = c * s + (r % 2 ? s / 2 : 0),
          y = r * h,
          /* the leaves dyed in three colours, no two alike side by side */
          k = (((c - Math.floor(r / 2) - r) % 3) + 3) % 3;
        hex[k] += 'M' + [0, 1, 2, 3, 4, 5].map((i) => at(x, y, s / Math.sqrt(3), 30 + i * 60)).join('L') + 'z';
        for (let i = 0; i < 6; i++)
          line +=
            `M${x} ${y.toFixed(1)}L${at(x, y, s / Math.sqrt(3), 30 + i * 60)}` +
            (i < 3 ? `M${x} ${y.toFixed(1)}L${at(x, y, s, i * 60)}` : '');
      }
    return [
      ['g', hex[0]],
      ['l', hex[1]],
      ['c', hex[2]],
      ['a', line, 2],
    ];
  },
  /* yunjin, the cloud brocade of Nanjing */
  cn: (W, H) => {
    const out = [['g', box(0, 0, W, H)]];
    rows(W, H, 100, 50, (x, y, r, c) => {
      const ink = ['a', 'l', 'b'][(((r + c) % 3) + 3) % 3],
        at = `translate(${x + 50} ${y + 25})`;
      out.push([
        ink,
        dot(-17, 2, 13) + dot(17, 2, 13) + dot(0, -8, 16) + box(-17, 2, 34, 13) + 'M14 8C34 8 34 18 47 12C40 24 22 22 10 15Z',
        0,
        at,
      ]);
      out.push(['g', 'M-17 9a7 7 0 1 1 6 -9M17 9a7 7 0 1 0 -6 -9M-7 -4a8 8 0 1 1 13 2a4 4 0 0 1 -6 -3', 2.6, at]);
    });
    return out;
  },
  /* bandhani, tied in knots before the dye */
  in: (W, H) => {
    let big = '',
      small = '',
      eye = '',
      net = '';
    rows(W, H, 66, 40, (x, y) => {
      eye += dot(x + 33, y + 20, 5);
      big += ring(x + 33, y + 20, 10, 12, 2.3);
      small += ring(x + 33, y + 20, 16, 20, 2, 0.5);
      for (let i = 1; i < 7; i++)
        net += dot(x + i * 5.2, y + 20 - 40 + (i * 40) / 7 + 3, 1.3) + dot(x + 66 - i * 5.2, y + 20 - 40 + (i * 40) / 7 + 3, 1.3);
    });
    return [
      ['g', box(0, 0, W, H)],
      ['b', net],
      ['a', small],
      ['l', big],
      ['c', eye],
    ];
  },
  /* saekdong, the striped sleeves of a hanbok, with plum blossom pressed on in gold leaf */
  kr: (W, H) => {
    const out = [];
    let x = -19,
      bloom = '',
      heart = '',
      leaf = '';
    while (x < W)
      [
        ['l', 38],
        ['a', 5],
        ['b', 12],
        ['c', 12],
        ['a', 5],
        ['g', 38],
        ['a', 5],
        ['c', 12],
        ['b', 12],
        ['a', 5],
      ].forEach(([ink, w]) => {
        out.push([ink, box(x, 0, w + 0.3, H)]);
        if (w === 38)
          for (let y = ink === 'l' ? 22 : -2; y < H + 10; y += 48) {
            bloom += ring(x + 19, y, 5, 7.2, 5.2, -0.25);
            heart += dot(x + 19, y, 3.2);
            leaf += `M${x + 19} ${y + 17}l4.5 7l-4.5 7l-4.5 -7z`;
          }
        x += w;
      });
    return [...out, ['a', bloom + leaf], ['g', heart]];
  },
  /* termeh from Yazd, woven with boteh */
  ir: (W, H) => {
    const boteh = 'M0 25C-17 25 -22 8 -13 -6C-6 -17 3 -18 7 -30C18 -24 12 -12 14 -3C21 11 15 25 0 25Z',
      out = [['g', box(0, 0, W, H)]];
    let bud = '';
    rows(W, H, 50, 62, (x, y, r, c) => {
      const k = r % 2 ? -1 : 1,
        at = (z, dx = 0, dy = 0) => `translate(${x + 25 + dx * k} ${y + 31 + dy}) scale(${z * k} ${z})`,
        p = (((c + r) % 2) + 2) % 2;
      out.push([p ? 'l' : 'a', boteh, 0, at(1)]);
      out.push(['g', boteh, 0, at(0.74, 0, 3)]);
      out.push([p ? 'a' : 'b', boteh, 0, at(0.56, 0, 5)]);
      out.push([p ? 'b' : 'l', dot(0, 9, 5), 0, at(1)]);
      bud += ring(x, y + 31, 4, 4, 2, 0.5);
    });
    return [...out, ['a', bud]];
  },
  /* kené, the painted and embroidered lines of Shipibo-Conibo cloth */
  am: (W, H) => {
    const T = 80,
      step = (n) => {
        /* a diamond climbed in steps */
        const u = 8;
        let s = `M0 ${-n * u}`;
        const go = (dx, dy, first) => {
          for (let i = 0; i < n; i++) s += first ? `h${dx * u}v${dy * u}` : `v${dy * u}h${dx * u}`;
        };
        go(1, 1, true);
        go(-1, 1, false);
        go(-1, -1, true);
        go(1, -1, false);
        return s + 'z';
      },
      out = [['c', box(0, 0, W, H)]];
    rows(W, H, T, T / 2, (x, y, r, c) => {
      const at = `translate(${x + 20} ${y + 40})`;
      out.push(['g', step(4), 5, at]);
      out.push([(r + c) % 2 ? 'l' : 'a', step(2), 3, at]);
      out.push(['g', 'M0 -8V8M-8 0H8', 4, at]);
      out.push(['b', dot(40, 0, 3.4), 0, at]);
    });
    return out;
  },
};
