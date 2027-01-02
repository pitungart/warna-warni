/* The bar at the foot of a phone screen: one part of the page at a time */
const ICONS = {
  home: 'M4 11 12 4l8 7v9H4z',
  library: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  palettes: 'M4 4h16v4H4zM4 10h16v4H4zM4 16h16v4H4z',
  wheel: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 6a3 3 0 1 1 0 6 3 3 0 0 1 0-6z',
};
const ITEMS = [
  ['home', 'Home'],
  ['library', 'Library'],
  ['palettes', 'Palettes'],
  ['wheel', 'Wheel'],
];

export default function Nav({ view, go }) {
  return (
    <nav className="phone-nav" aria-label="Parts of the page">
      {ITEMS.map(([id, label]) => (
        <button key={id} onClick={() => go(id)} aria-current={id === view ? 'page' : undefined}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d={ICONS[id]} fill="currentColor" fillRule="evenodd" />
          </svg>
          {label}
        </button>
      ))}
    </nav>
  );
}
