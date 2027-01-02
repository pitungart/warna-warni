export default function Ideas({ concepts, sys }) {
  return (
    <section className="part-home ideas" style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
      <h2 style={{ margin: '0', fontSize: 'clamp(32px, 4vw, 56px)', lineHeight: '1.05', letterSpacing: '-0.02em', fontWeight: '700' }}>
        Ideas <span style={{ fontFamily: 'var(--jp)', fontWeight: '900', letterSpacing: '0' }}>{sys.ideas}</span>
      </h2>
      <div className="ideas-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '48px 40px' }}>
        {concepts.map((c, i) => (
          <article key={i} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h3 style={{ margin: '0', fontFamily: 'var(--jp)', fontWeight: '900', fontSize: '44px', lineHeight: '1.1' }}>{c.jp}</h3>
            <div style={{ fontWeight: '700', fontSize: '19px' }}>
              {c.romaji}: {c.en}
            </div>
            <p style={{ margin: '0', maxWidth: '46ch' }}>{c.text}</p>
            {c.old && (
              <div style={{ color: '#5a5e66', fontSize: '15px' }}>
                Where the old library has <span style={{ fontFamily: 'var(--jp)' }}>{c.old}</span>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
