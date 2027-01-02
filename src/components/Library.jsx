export default function Library({ families, kin, p, showNote, swatches, sys }) {
  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <h2 style={{ margin: '0', fontSize: 'clamp(32px, 4vw, 56px)', lineHeight: '1.05', letterSpacing: '-0.02em', fontWeight: '700' }}>
        The library <span style={{ fontFamily: 'var(--jp)', fontWeight: '900', letterSpacing: '0' }}>{sys.library}</span>
      </h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {families.map((f, i) => (
          <button
            key={i}
            onClick={f.pick}
            aria-pressed={f.sel}
            style={{
              minHeight: '44px',
              padding: '0 16px',
              borderRadius: '22px',
              background: f.bg,
              color: f.fg,
              fontWeight: '500',
              fontSize: '16px',
            }}
          >
            <span style={{ fontFamily: 'var(--jp)', fontWeight: '700' }}>{f.jp}</span> {f.en} {f.n}
          </button>
        ))}
      </div>
      <div className="library" style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'flex-start' }}>
        <div
          className="library-grid"
          style={{
            flex: '999 1 560px',
            minWidth: '0',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(112px, 26vw), 1fr))',
            gap: '4px',
          }}
        >
          {swatches.map((c, i) => (
            <button
              key={i}
              onClick={c.pick}
              aria-pressed={c.sel}
              aria-label={c.label}
              style={{
                aspectRatio: '6 / 5',
                boxSizing: 'border-box',
                padding: '10px',
                borderRadius: '6px',
                background: c.hex,
                color: c.fg,
                boxShadow: c.ring,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minWidth: '0',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--jp)',
                  fontWeight: '700',
                  fontSize: '14px',
                  lineHeight: '1.25',
                  wordBreak: 'keep-all',
                  overflowWrap: 'anywhere',
                }}
              >
                {c.jpw}
              </span>
              <span style={{ fontSize: '13px', fontVariantNumeric: 'tabular-nums' }}>{c.HEX}</span>
            </button>
          ))}
        </div>
        <aside className="detail" style={{ flex: '1 1 320px', position: 'sticky', top: '164px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div className="detail-head" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div
            className="detail-chip"
            style={{ aspectRatio: '3 / 2', borderRadius: '10px', background: p.hex, boxShadow: 'inset 0 0 0 1px rgba(11,12,15,0.12)' }}
          />
          <div className="detail-text" style={{ display: 'flex', flexDirection: 'column', gap: '14px', minWidth: '0' }}>
          <h3
            style={{
              margin: '6px 0 0',
              fontFamily: 'var(--jp)',
              fontWeight: '900',
              fontSize: '32px',
              lineHeight: '1.15',
              wordBreak: 'keep-all',
              overflowWrap: 'anywhere',
            }}
          >
            {p.jpw}
          </h3>
          <div style={{ fontWeight: '700', fontSize: '19px' }}>{p.line}</div>
          {showNote && <p style={{ margin: '0' }}>{p.note}</p>}
          <div style={{ fontVariantNumeric: 'tabular-nums', userSelect: 'all', fontWeight: '500' }}>{p.HEX}</div>
          </div>
          </div>
          <div className="detail-more" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {showNote && <p className="phone-only" style={{ margin: '0' }}>{p.note}</p>}
          <div style={{ fontSize: '15px', color: '#5a5e66' }}>{p.origin}</div>
          {p.oldHex && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginTop: '6px' }}>
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  flex: 'none',
                  borderRadius: '6px',
                  background: p.oldHex,
                  boxShadow: 'inset 0 0 0 1px rgba(11,12,15,0.12)',
                }}
              />
              <div style={{ lineHeight: '1.35' }}>
                <div style={{ fontSize: '15px', color: '#5a5e66' }}>Nearest traditional colour</div>
                <div>
                  <span style={{ fontFamily: 'var(--jp)', fontWeight: '700' }}>{p.oldJp}</span> {p.oldRomaji}, {p.oldEn}
                </div>
              </div>
            </div>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '6px' }}>
            <div style={{ fontSize: '15px', color: '#5a5e66' }}>Closest in the other systems</div>
            {kin.map((k, i) => (
              <button key={i} onClick={k.go} style={{ minHeight: '48px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span
                  style={{
                    width: '40px',
                    height: '40px',
                    flex: 'none',
                    borderRadius: '6px',
                    background: k.hex,
                    boxShadow: 'inset 0 0 0 1px rgba(11,12,15,0.12)',
                  }}
                />
                <span style={{ lineHeight: '1.3', minWidth: '0' }}>
                  <span style={{ fontFamily: k.font, fontWeight: '700' }}>{k.jp}</span> {k.en}
                  <span style={{ display: 'block', fontSize: '14px', color: '#5a5e66' }}>{k.name}</span>
                </span>
              </button>
            ))}
          </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
