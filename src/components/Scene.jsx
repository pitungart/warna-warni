export default function Scene({ s, sys }) {
  return (
    <section className="part-palettes scene" style={{ display: 'flex', flexWrap: 'wrap', gap: '40px 64px', alignItems: 'center' }}>
      <div
        style={{
          flex: '3 1 520px',
          minWidth: '0',
          position: 'relative',
          aspectRatio: '4 / 3',
          borderRadius: '10px',
          overflow: 'hidden',
          background: s.f0,
        }}
      >
        <svg
          viewBox="0 0 800 600"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label={sys.sceneAlt}
          style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
        >
          <path d={s.d0} fill={s.f0} />
          <path d={s.d1} fill={s.f1} />
          <path d={s.d2} fill={s.f2} />
          <path d={s.d3} fill={s.f3} />
          <path d={s.d4} fill={s.f4} />
          <path d={s.d5} fill={s.f5} />
          <path d={s.seam} fill="none" stroke={s.seamColor} strokeWidth={s.seamWidth} strokeLinecap="round" strokeDasharray={s.seamDash} />
        </svg>
      </div>
      <div style={{ flex: '2 1 320px', display: 'flex', flexDirection: 'column', gap: '18px', alignItems: 'flex-start' }}>
        <h2 style={{ margin: '0', fontSize: 'clamp(32px, 4vw, 56px)', lineHeight: '1.05', letterSpacing: '-0.02em', fontWeight: '700' }}>
          {sys.sceneTitle} <span style={{ fontFamily: 'var(--jp)', fontWeight: '900', letterSpacing: '0' }}>{sys.sceneWord}</span>
        </h2>
        <p style={{ margin: '0', maxWidth: '46ch', fontSize: '18px' }}>{sys.sceneText}</p>
        <p style={{ margin: '0', maxWidth: '46ch', color: '#5a5e66' }}>{s.caption}</p>
        <button
          onClick={s.shake}
          style={{ minHeight: '44px', padding: '0 20px', borderRadius: '22px', background: '#0b0c0f', color: '#ffffff', fontWeight: '700' }}
        >
          {sys.sceneButton}
        </button>
      </div>
    </section>
  );
}
