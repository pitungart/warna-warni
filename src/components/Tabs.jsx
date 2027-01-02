export default function Tabs({ tabRow, tabs }) {
  return (
    <div
      role="tablist"
      className="tabs"
      ref={tabRow}
      aria-label="Colour system"
      style={{
        overflowX: 'auto',
        scrollbarWidth: 'none',
        position: 'sticky',
        top: '64px',
        zIndex: '10',
        background: '#ffffff',
        display: 'grid',
        gridAutoFlow: 'column',
        gridAutoColumns: 'minmax(88px, 1fr)',
      }}
    >
      {tabs.map((t, i) => (
        <button
          key={i}
          role="tab"
          onClick={t.pick}
          onKeyDown={t.key}
          aria-selected={t.sel}
          tabIndex={t.tab}
          style={{
            minWidth: '0',
            minHeight: '76px',
            boxSizing: 'border-box',
            padding: '12px clamp(10px, 1.2vw, 20px) 18px',
            position: 'relative',
            background: t.bg,
            color: t.fg,
            lineHeight: '1.2',
          }}
        >
          <span
            lang={t.lang}
            style={{
              display: 'block',
              fontFamily: t.font,
              fontWeight: '800',
              fontSize: 'clamp(17px, 1.6vw, 22px)',
              lineHeight: '28px',
              whiteSpace: 'nowrap',
            }}
          >
            {t.word}
          </span>
          <span style={{ display: 'block', fontWeight: '500', fontSize: 'clamp(13px, 1.1vw, 15px)' }}>{t.name}</span>
          <span aria-hidden="true" style={{ position: 'absolute', left: '0', right: '0', bottom: '0', height: '6px', display: 'flex' }}>
            {t.strip.map((k, i) => (
              <span key={i} style={{ flex: '1', background: k.hex }} />
            ))}
          </span>
        </button>
      ))}
    </div>
  );
}
