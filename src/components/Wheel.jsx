import SavePanel from './SavePanel.jsx';

export default function Wheel({ harmonies, sys, w, wheelOut }) {
  return (
    <section className="part-wheel wheel" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <h2 style={{ margin: '0', fontSize: 'clamp(32px, 4vw, 56px)', lineHeight: '1.05', letterSpacing: '-0.02em', fontWeight: '700' }}>
        Colour wheel <span style={{ fontFamily: 'var(--jp)', fontWeight: '900', letterSpacing: '0' }}>{sys.wheel}</span>
      </h2>
      <div className="chips" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {harmonies.map((h, i) => (
          <button
            key={i}
            onClick={h.pick}
            aria-pressed={h.sel}
            style={{
              minHeight: '44px',
              padding: '0 16px',
              borderRadius: '22px',
              background: h.bg,
              color: h.fg,
              fontWeight: '500',
              fontSize: '16px',
            }}
          >
            <span style={{ fontFamily: 'var(--jp)', fontWeight: '700' }}>{h.jp}</span> {h.en}
          </button>
        ))}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '48px 64px', alignItems: 'center' }}>
        <div style={{ flex: '1 1 340px', maxWidth: '580px', position: 'relative', aspectRatio: '1' }}>
          <svg viewBox="0 0 100 100" aria-hidden="true" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}>
            <g fill="none" stroke="#d5d8dd" strokeWidth="0.25">
              <circle cx="50" cy="50" r="49.5" />
              <circle cx="50" cy="50" r="33" />
              <circle cx="50" cy="50" r="16" />
            </g>
          </svg>
          {w.spokes.map((k, i) => (
            <div
              key={i}
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: '49.5%',
                height: '2px',
                marginTop: '-1px',
                background: '#0b0c0f',
                transformOrigin: '0 50%',
                transform: `rotate(${k.deg})`,
              }}
            />
          ))}
          {w.dots.map((d, i) => (
            <button
              key={i}
              onClick={d.pick}
              aria-pressed={d.base}
              aria-label={d.label}
              className="dot"
              style={{
                position: 'absolute',
                left: d.x,
                top: d.y,
                width: d.size,
                height: d.size,
                transform: 'translate(-50%, -50%)',
                borderRadius: '50%',
                background: d.hex,
                boxShadow: d.ring,
                zIndex: d.z,
              }}
            />
          ))}
        </div>
        <div style={{ flex: '1 1 420px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ fontSize: '22px', fontWeight: '700', lineHeight: '1.3' }}>
            <span style={{ fontFamily: 'var(--jp)', fontWeight: '900' }}>{w.jp}</span> {w.title}
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              borderRadius: '10px',
              overflow: 'hidden',
              boxShadow: '0 0 0 1px rgba(11,12,15,0.12)',
            }}
          >
            {w.cols.map((c, i) => (
              <div
                key={i}
                style={{
                  minHeight: '76px',
                  boxSizing: 'border-box',
                  padding: '12px 20px',
                  background: c.hex,
                  color: c.fg,
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '4px 20px',
                }}
              >
                <span>
                  <span style={{ fontFamily: 'var(--jp)', fontWeight: '900', fontSize: '19px' }}>{c.jp}</span> {c.en}
                </span>
                <span style={{ fontVariantNumeric: 'tabular-nums', userSelect: 'all' }}>{c.HEX}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <button
              onClick={w.png}
              style={{ minHeight: '44px', padding: '0 20px', borderRadius: '22px', background: '#eceef1', fontWeight: '700' }}
            >
              Save PNG
            </button>
            <button
              onClick={w.svg}
              style={{ minHeight: '44px', padding: '0 20px', borderRadius: '22px', background: '#eceef1', fontWeight: '700' }}
            >
              Save SVG
            </button>
          </div>
          {wheelOut && <SavePanel out={wheelOut} />}
          <p style={{ margin: '0', maxWidth: '52ch', color: '#5a5e66' }}>
            Pick a colour in the library, or any dot here, as the first voice. Hue runs around the wheel, strength runs outward, and the
            greys gather in the middle.
          </p>
        </div>
      </div>
    </section>
  );
}
