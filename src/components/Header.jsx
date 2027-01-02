import Logo from './Logo.jsx';

export default function Header({ colours, count }) {
  return (
    <header className="site-header" style={{ background: '#ffffff', position: 'sticky', top: '0', zIndex: '11' }}>
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          boxSizing: 'border-box',
          height: '64px',
          padding: '0 clamp(24px, 4.5vw, 64px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '24px',
        }}
      >
        <Logo colours={colours} ground="#ffffff" height="30px" />
        <span style={{ fontWeight: '500', fontSize: 'clamp(13px, 1.1vw, 15px)', textAlign: 'right', lineHeight: '1.3', textWrap: 'balance' }}>{count}</span>
      </div>
    </header>
  );
}
