import Logo from './Logo.jsx';

export default function Header({ count }) {
  return (
    <header style={{ background: '#ffffff' }}>
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          boxSizing: 'border-box',
          minHeight: '80px',
          padding: '16px clamp(24px, 4.5vw, 64px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '24px',
        }}
      >
        <Logo ink="#1E2A44" petal="#A65F3A" height="36px" />
        <span style={{ fontWeight: '500', fontSize: '15px', textAlign: 'right', lineHeight: '1.3', textWrap: 'balance' }}>{count}</span>
      </div>
    </header>
  );
}
