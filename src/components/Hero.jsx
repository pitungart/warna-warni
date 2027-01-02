export default function Hero({ detailed, hero, sys }) {
  return (
    <section className="part-home hero" style={{ background: hero.bg, color: hero.fg }}>
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: '40px clamp(24px, 4.5vw, 64px) 56px',
          display: 'flex',
          flexDirection: 'column',
          gap: '40px',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '8px 32px', fontWeight: '500' }}>
          <span>{sys.line}</span>
          <span>
            {hero.name}, {hero.en}
          </span>
        </div>
        <h1
          style={{
            margin: '0',
            fontFamily: sys.heroFont,
            fontWeight: '900',
            fontSize: sys.heroSize,
            lineHeight: sys.heroLine,
            letterSpacing: sys.heroTrack,
            whiteSpace: 'nowrap',
          }}
        >
          {sys.word}
        </h1>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px 64px', alignItems: 'flex-start' }}>
          <p
            style={{
              margin: '0',
              flex: '1 1 300px',
              fontSize: 'clamp(24px, 2.5vw, 36px)',
              lineHeight: '1.22',
              fontWeight: '700',
              textWrap: 'balance',
            }}
          >
            {sys.tag}
          </p>
          <div style={{ flex: '2 1 420px', maxWidth: '66ch', fontSize: '18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <p style={{ margin: '0' }}>{sys.intro}</p>
            {detailed && <p style={{ margin: '0' }}>{sys.more}</p>}
          </div>
        </div>
      </div>
      <div className="hero-strip" style={{ display: 'flex', height: '72px' }}>
        {hero.rest.map((r, i) => (
          <div key={i} style={{ flex: '1', background: r.hex }} />
        ))}
      </div>
    </section>
  );
}
