import { LOGO } from './logo.js';
import { contrast } from './colour.js';
import { bars } from './palette.js';

export const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
/* measure with the real font, then shrink a label until it fits its bar */
export const ruler = document.createElement('canvas').getContext('2d');
export function fit(text, max, room, weight, font) {
  ruler.font = `${weight} 100px ${font}`;
  return Math.min(max, (room / Math.max(1, ruler.measureText(text).width)) * 100).toFixed(1);
}
export function svgOf(y, ring, jp, en, cols, css = '') {
  const W = 1600,
    H = 1000,
    b = bars(cols),
    sum = b.reduce((a, c) => a + c.grow, 0),
    font = `${y.font.replace(/, sans-serif$/, '')}, 'Noto Sans', sans-serif`,
    f = `font-family="${font}"`;
  let x = 0;
  const g = b
    .map((c) => {
      const w = (c.grow / sum) * W,
        room = w - 48;
      const s = `<g transform="translate(${x.toFixed(2)},0)" fill="${c.fg}"><rect width="${(w + 0.5).toFixed(2)}" height="${H}" fill="${c.hex}"/><text x="28" y="66" font-size="${fit(c.jp, 34, room, 900, font)}" font-weight="900">${esc(c.jp)}</text><text x="28" y="${H - 66}" font-size="${fit(c.sub, 24, room, 500, font)}" font-weight="500">${esc(c.sub)}</text><text x="28" y="${H - 32}" font-size="24" font-weight="500">${c.HEX}</text></g>`;
      x += w;
      return s;
    })
    .join('');
  const sys = `${y.word}, ${y.name}`,
    title = `${jp}  ${en}`,
    k = 0.34,
    lw = LOGO.width * k;
  const mark = `<g transform="translate(${(W - 28 - lw).toFixed(1)},1053) scale(${k})"><path fill="${ring}"${contrast(ring, '#ffffff') < 1.5 ? ' stroke="#26231F" stroke-width="4"' : ''} d="${LOGO.ring}"/><path fill="#26231F" d="${LOGO.word}"/></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="1140" viewBox="0 0 ${W} 1140" ${f}>${css && `<style>${css}</style>`}<rect width="${W}" height="1140" fill="#ffffff"/>${g}<text x="28" y="1084" font-size="${fit(title, 40, 980, 900, font)}" font-weight="900" fill="#0b0c0f">${esc(title)}</text><text x="${(W - 28 - lw - 32).toFixed(1)}" y="1084" text-anchor="end" font-size="${fit(sys, 24, 300, 500, font)}" font-weight="500" fill="#5a5e66">${esc(sys)}</text>${mark}</svg>`;
}
export const dataUrl = (blob) =>
  new Promise((ok, no) => {
    const r = new FileReader();
    r.onload = () => ok(r.result);
    r.onerror = no;
    r.readAsDataURL(blob);
  });
/* a picture cannot reach the page's web fonts, so the few letters it needs travel inside it */
export const fontCache = {};
export function fontCss(y, text) {
  const names = [...new Set([...(y.font.match(/'[^']+'/g) ?? []).map((n) => n.slice(1, -1)), 'Noto Sans'])],
    letters = [...new Set(text)].sort().join(''),
    key = names + letters;
  const load = async (signal) => {
    const q = names.map((n) => 'family=' + n.replace(/ /g, '+') + ':wght@500;' + (n === 'Plus Jakarta Sans' ? 800 : 900)).join('&');
    const res = await fetch('https://fonts.googleapis.com/css2?' + q + '&text=' + encodeURIComponent(letters), { signal });
    if (!res.ok) throw new Error('fonts ' + res.status);
    let css = await res.text();
    const urls = [...new Set([...css.matchAll(/url\(([^)]+)\)/g)].map((m) => m[1].replace(/["']/g, '')))];
    const files = await Promise.all(
      urls.map(async (u) => {
        const r = await fetch(u, { signal });
        if (!r.ok) throw new Error('font ' + r.status);
        return dataUrl(await r.blob());
      }),
    );
    urls.forEach((u, i) => {
      css = css.split(u).join(files[i]);
    });
    return css;
  };
  return (fontCache[key] ??= (async () => {
    const stop = new AbortController(),
      timer = setTimeout(() => stop.abort(), 6000);
    try {
      return await load(stop.signal);
    } catch {
      delete fontCache[key];
      return ''; /* offline: installed fonts stand in */
    } finally {
      clearTimeout(timer);
    }
  })());
}
export async function rasterise(svg, scale = 2) {
  const img = new Image();
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  await img.decode();
  /* fonts inside a picture load a moment after it does: draw until three small proofs in a row look the same */
  const t = document.createElement('canvas');
  t.width = 800;
  t.height = 570;
  const proof = t.getContext('2d', { willReadFrequently: true });
  for (let same = 0, last = '', n = 0; same < 3 && n < 25; n++) {
    proof.drawImage(img, 0, 0, t.width, t.height);
    const now = t.toDataURL();
    same = now === last ? same + 1 : 0;
    last = now;
    await new Promise((r) => setTimeout(r, 80));
  }
  const c = document.createElement('canvas');
  c.width = 1600 * scale;
  c.height = 1140 * scale;
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return new Promise((ok, no) => c.toBlob((b) => (b ? ok(b) : no(new Error('No picture came back'))), 'image/png'));
}
export function download(blob, name) {
  const url = URL.createObjectURL(blob),
    a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
/* inside another page's frame the browser may refuse downloads without a word, so the picture is shown there instead */
export const framed = () => {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
};
export async function exportPalette(y, ring, kind, id, jp, en, cols) {
  await document.fonts?.ready;
  const text = cols.map((c) => c.jp + c.sub + c.HEX).join('') + jp + en + y.word + y.name + ', ';
  const svg = svgOf(y, ring, jp, en, cols, await fontCss(y, text)),
    name = `warna-${y.name.toLowerCase()}-${id}.${kind}`;
  const blob = kind === 'svg' ? new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }) : await rasterise(svg);
  if (!framed()) {
    download(blob, name);
    return null;
  }
  return { src: await dataUrl(blob), name, svg: kind === 'svg' ? svg : '' };
}

export async function copyText(t) {
  try {
    await navigator.clipboard.writeText(t);
    return true;
  } catch {
    /* older browsers and some frames */
  }
  const a = document.createElement('textarea');
  a.value = t;
  a.style.cssText = 'position:fixed;opacity:0';
  document.body.appendChild(a);
  a.select();
  try {
    return document.execCommand('copy');
  } finally {
    a.remove();
  }
}
