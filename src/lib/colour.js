export const HARMONIES = [
  ['complementary', { jp: '補色', kr: '보색', cn: '互补色' }, 'Complementary', [0, 180]],
  ['analogous', { jp: '類似色', kr: '유사색', cn: '类似色' }, 'Analogous', [0, -30, 30]],
  ['triadic', { jp: '三色', kr: '삼색', cn: '三色' }, 'Triadic', [0, 120, 240]],
  ['split', { jp: '分裂補色', kr: '분열보색', cn: '分裂互补' }, 'Split', [0, 150, 210]],
  ['tetradic', { jp: '四色', kr: '사색', cn: '四色' }, 'Tetradic', [0, 90, 180, 270]],
  ['mono', { jp: '同系色', kr: '동계색', cn: '同色系' }, 'One hue', [0]],
];
export const GROW = [2.6, 1.4, 1.8, 1, 1.6, 1.2];
export const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
export const lin = (h) => rgb(h).map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
export const lum = (h) => {
  const [r, g, b] = lin(h);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
export const lab = (h) => {
  const [r, g, b] = lin(h),
    f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116),
    x = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.9505),
    y = f(0.2126 * r + 0.7152 * g + 0.0722 * b),
    z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.089);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
};
export const chroma = (h) => {
  const v = rgb(h);
  return Math.max(...v) - Math.min(...v);
};
export const ink = (h) => ((lum(h) + 0.05) / 0.0537 >= 1.05 / (lum(h) + 0.05) ? '#0b0c0f' : '#ffffff');
export const hue = (h) => {
  const [r, g, b] = rgb(h),
    M = Math.max(r, g, b),
    d = M - Math.min(r, g, b);
  if (!d) return 0;
  const x = M === r ? ((g - b) / d) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (x * 60 + 360) % 360;
};
export const light = (h) => {
  const v = rgb(h);
  return (Math.max(...v) + Math.min(...v)) / 2;
};
export const dist = (a, b) => {
  const d = Math.abs(a - b) % 360;
  return Math.min(d, 360 - d);
};
