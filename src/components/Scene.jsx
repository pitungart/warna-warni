import { Cloth } from './Fan.jsx';

export default function Scene({ swatch }) {
  return (
    <section style={{ display: 'flex', flexWrap: 'wrap', gap: '40px 64px', alignItems: 'center' }}>
      <div
        className="swatch"
        role="img"
        aria-label={swatch.alt}
        style={{
          flex: '3 1 520px',
          minWidth: '0',
          aspectRatio: '4 / 3',
          borderRadius: '10px',
          overflow: 'hidden',
        }}
      >
        <Cloth art={swatch.art} w={400} h={300} />
      </div>
      <div style={{ flex: '2 1 320px', display: 'flex', flexDirection: 'column', gap: '18px', alignItems: 'flex-start' }}>
        <h2 style={{ margin: '0', fontSize: 'clamp(32px, 4vw, 56px)', lineHeight: '1.05', letterSpacing: '-0.02em', fontWeight: '700' }}>
          {swatch.title}{' '}
          <span style={{ display: 'inline-block', fontFamily: 'var(--jp)', fontWeight: '900', letterSpacing: '0' }}>{swatch.word}</span>
        </h2>
        <p style={{ margin: '0', maxWidth: '46ch', fontSize: '18px' }}>{swatch.text}</p>
        <p style={{ margin: '0', maxWidth: '46ch', color: '#5a5e66' }}>{swatch.caption}</p>
        <button
          onClick={swatch.shake}
          style={{ minHeight: '44px', padding: '0 20px', borderRadius: '22px', background: '#0b0c0f', color: '#ffffff', fontWeight: '700' }}
        >
          {swatch.button}
        </button>
      </div>
    </section>
  );
}
