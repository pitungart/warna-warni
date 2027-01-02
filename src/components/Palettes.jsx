import SavePanel from './SavePanel.jsx';

export default function Palettes({ moods, pal, palOut, savePng, saveSvg, shuffle, sys }) {
  return (
    <section className="part-palettes palettes" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div className="palette-head" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '20px' }}>
        <h2 style={{ margin: '0', fontSize: 'clamp(32px, 4vw, 56px)', lineHeight: '1.05', letterSpacing: '-0.02em', fontWeight: '700' }}>
          Palettes <span style={{ fontFamily: 'var(--jp)', fontWeight: '900', letterSpacing: '0' }}>{sys.palettes}</span>
        </h2>
        <div className="palette-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <button
            onClick={shuffle}
            style={{
              minHeight: '44px',
              padding: '0 20px',
              borderRadius: '22px',
              background: '#0b0c0f',
              color: '#ffffff',
              fontWeight: '700',
            }}
          >
            Shuffle a new one
          </button>
          <button
            onClick={savePng}
            style={{ minHeight: '44px', padding: '0 20px', borderRadius: '22px', background: '#eceef1', fontWeight: '700' }}
          >
            Save PNG
          </button>
          <button
            onClick={saveSvg}
            style={{ minHeight: '44px', padding: '0 20px', borderRadius: '22px', background: '#eceef1', fontWeight: '700' }}
          >
            Save SVG
          </button>
        </div>
      </div>
      {palOut && <SavePanel out={palOut} />}
      <div className="palette-name" style={{ fontSize: '22px', fontWeight: '700' }}>
        <span style={{ fontFamily: 'var(--jp)', fontWeight: '900' }}>{pal.jp}</span> {pal.en}
      </div>
      <div
        className="palette-bars"
        style={{ display: 'flex', flexWrap: 'wrap', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 0 0 1px rgba(11,12,15,0.12)' }}
      >
        {pal.cols.map((c, i) => (
          <div
            key={i}
            style={{
              flex: `${c.grow} 1 150px`,
              minHeight: '380px',
              boxSizing: 'border-box',
              padding: '20px 16px',
              background: c.hex,
              color: c.fg,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--jp)',
                fontWeight: '900',
                fontSize: '22px',
                lineHeight: '1.2',
                wordBreak: 'keep-all',
                overflowWrap: 'anywhere',
              }}
            >
              {c.jpw}
            </div>
            <div style={{ lineHeight: '1.35' }}>
              <div style={{ fontWeight: '500' }}>{c.sub}</div>
              <div style={{ fontVariantNumeric: 'tabular-nums', userSelect: 'all' }}>{c.HEX}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="palette-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: '24px 20px' }}>
        {moods.map((m, i) => (
          <button
            key={i}
            onClick={m.pick}
            aria-pressed={m.sel}
            style={{ display: 'flex', flexDirection: 'column', gap: '8px', justifyContent: 'flex-start' }}
          >
            <span style={{ display: 'flex', width: '100%', height: '44px', borderRadius: '6px', overflow: 'hidden', boxShadow: m.ring }}>
              {m.cols.map((k, i) => (
                <span key={i} style={{ flex: '1', background: k.hex }} />
              ))}
            </span>
            <span style={{ lineHeight: '1.3' }}>
              <span style={{ display: 'block', fontFamily: 'var(--jp)', fontWeight: '700' }}>{m.jp}</span>
              <span style={{ display: 'block', fontSize: '15px', color: '#5a5e66' }}>{m.en}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
