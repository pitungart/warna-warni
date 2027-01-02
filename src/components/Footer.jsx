import Logo from './Logo.jsx';

export default function Footer({ colours, sys }) {
  return (
    <footer className="part-home" style={{ background: '#0b0c0f', color: '#ffffff' }}>
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: '72px clamp(24px, 4.5vw, 64px)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '40px',
        }}
      >
        <div style={{ flex: '1 0 100%' }}>
          <Logo colours={colours} ground="#0b0c0f" height="clamp(52px, 7vw, 100px)" />
        </div>
        <p
          style={{
            margin: '0',
            fontSize: 'clamp(26px, 3.2vw, 46px)',
            lineHeight: '1.15',
            letterSpacing: '-0.015em',
            fontWeight: '700',
            maxWidth: '22ch',
          }}
        >
          {sys.close}
        </p>
        <p style={{ margin: '0', maxWidth: '44ch', color: '#c0c4c8', fontSize: '15px' }}>
          Hex values are screen approximations, chosen by eye. Names marked as coined here are our own and appear in no colour standard.{' '}
          {sys.foot}
        </p>
      </div>
    </footer>
  );
}
