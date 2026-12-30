/* Shown when the page sits inside a frame that blocks downloads */
export default function SavePanel({ out }) {
  return (
    <div
      role="status"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '24px 32px',
        alignItems: 'center',
        padding: '24px',
        borderRadius: '10px',
        background: '#eceef1',
      }}
    >
      <img
        src={out.src}
        alt={out.name}
        style={{
          display: 'block',
          flex: '1 1 280px',
          maxWidth: '460px',
          minWidth: '0',
          height: 'auto',
          borderRadius: '6px',
          userSelect: 'auto',
        }}
      />
      <div style={{ flex: '1 1 260px', display: 'flex', flexDirection: 'column', gap: '14px', alignItems: 'flex-start' }}>
        <div style={{ fontWeight: '700', fontSize: '19px', overflowWrap: 'anywhere' }}>{out.name}</div>
        <p style={{ margin: '0', maxWidth: '46ch' }}>{out.text}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {out.svg && (
            <button
              onClick={out.copy}
              style={{
                minHeight: '44px',
                padding: '0 20px',
                borderRadius: '22px',
                background: '#0b0c0f',
                color: '#ffffff',
                fontWeight: '700',
              }}
            >
              {out.copyLabel}
            </button>
          )}
          <button
            onClick={out.close}
            style={{ minHeight: '44px', padding: '0 20px', borderRadius: '22px', background: '#ffffff', fontWeight: '700' }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
