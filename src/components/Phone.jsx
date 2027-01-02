import { useEffect, useRef, useState } from 'react';
import Logo from './Logo.jsx';
import Fan, { Cloth } from './Fan.jsx';
import Ideas from './Ideas.jsx';
import SavePanel from './SavePanel.jsx';
import Footer from './Footer.jsx';

const PARTS = [
  ['home', 'Home'],
  ['library', 'Library'],
  ['palettes', 'Palettes'],
  ['wheel', 'Wheel'],
];
const size = () => [window.innerWidth, window.innerHeight];
const jp = { fontFamily: 'var(--jp)' };

/* the largest size at which a name's longest word stays whole on the middle card */
const wide = (w) => [...w].reduce((n, c) => n + (c > '\u2e80' ? 1 : /[mw]/i.test(c) ? 0.95 : 0.64), 0);
const fit = (name) => Math.max(8, Math.min(20, 84 / Math.max(...name.split(/[\s\u200b]+/).map(wide))));
/* the same for the small cards, where there is no space to spare: each letter by its own width */
const LETTERS = [
  [/[\u2e80-\uffff]/, 1.02],
  [/[mwMW]/, 1],
  [/[A-Z]/, 0.8],
  [/[iljI.,'’]/, 0.36],
  [/[ftr]/, 0.48],
];
const snug = (name, most, room) =>
  Math.min(
    most,
    room /
      Math.max(...name.split(/[\s\u200b-]+/).map((w) => [...w].reduce((n, c) => n + (LETTERS.find(([k]) => k.test(c))?.[1] ?? 0.66), 0))),
  );
/* and along a side card, before the middle one covers it */
const spine = (name) => Math.max(10, Math.min(15, 122 / wide(name)));

/* The site on a phone: a fan to pick the country, and one part of its colours at a time */
export default function Phone({ v }) {
  const [part, setPart] = useState('home'),
    [[w, h], setSize] = useState(size);
  useEffect(() => {
    /* a phone's address bar slides in and out: only a new width is a new size */
    const fit = () => setSize((o) => (o[0] === window.innerWidth ? o : size()));
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
  const go = (p) => {
    setPart(p);
    window.scrollTo(0, 0);
  };
  const Part = { home: Home, library: Library, palettes: Palettes, wheel: Wheel }[part];
  return (
    <div className="phone" style={{ '--jp': v.jpFont, '--lead': v.hero.bg, fontFamily: v.enFont, wordSpacing: v.words }}>
      <header className="phone-top">
        <Logo colours={v.colours} ground="#ffffff" height="26px" />
        {part === 'home' ? (
          <span>1,872 colours</span>
        ) : (
          <button onClick={() => go('home')} aria-label={`${v.sys.name}. Back to the fan to change country`}>
            <b style={jp}>{v.sys.word}</b> {v.sys.name}
          </button>
        )}
      </header>
      <main key={part}>
        <Part v={v} go={go} w={w} h={h} />
      </main>
      <nav className="phone-nav" aria-label="Parts of the site">
        {PARTS.map(([id, name]) => (
          <button key={id} onClick={() => go(id)} aria-current={id === part ? 'page' : undefined}>
            <i />
            {name}
          </button>
        ))}
      </nav>
    </div>
  );
}

function Home({ v, go, w, h }) {
  const fan = v.fan(),
    at = fan.findIndex((q) => q.sel);
  return (
    <>
      <h1 className="tag">{v.sys.tag}</h1>
      <Fan
        label="Countries"
        scale={Math.min(w / 390, Math.max(0.78, (h - 262) / 440))}
        r={384}
        wide={108}
        slim={88}
        first={11.5}
        step={10}
        at={at}
        pick={(i) => fan[i].pick()}
        open={() => go('library')}
        blades={fan.map((q) => ({
          key: q.id,
          label: q.sel ? `${q.name}, open the library` : q.name,
          ink: q.cols[0].fg,
          bands: [{ h: 74, fill: q.cols[0].hex }, { h: 122, art: q.art }, ...q.cols.slice(1).map((c) => ({ h: 34, fill: c.hex }))],
          text: () => (
            <>
              <b lang={q.lang} className={q.word.length > 6 ? 'long' : undefined} style={{ fontFamily: q.font }}>
                {q.word}
              </b>
              <small className={q.name.length > 7 ? 'long' : undefined}>{q.name}</small>
            </>
          ),
        }))}
      />
      <div className="beads">
        {fan.map((q) => (
          <button key={q.id} onClick={q.pick} aria-label={q.name} aria-pressed={q.sel}>
            <i style={{ background: q.cols[0].hex }} />
          </button>
        ))}
      </div>
      <div className="story">
        <p>{v.sys.intro}</p>
        {v.detailed && <p>{v.sys.more}</p>}
      </div>
      <div className="ideas">
        <Ideas concepts={v.concepts} sys={v.sys} />
      </div>
      <Footer colours={v.colours} sys={v.sys} />
    </>
  );
}

const Chips = ({ items }) => (
  <div className="chips">
    {items.map((f, i) => (
      <button key={i} onClick={f.pick} aria-pressed={f.sel}>
        {f.jp && <b style={jp}>{f.jp}</b>} {f.en} {f.n}
      </button>
    ))}
  </div>
);

function Library({ v, w }) {
  const { p } = v,
    card = useRef(null),
    [gone, setGone] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => setGone(!e.isIntersecting), { rootMargin: '-90px 0px 0px' });
    o.observe(card.current);
    return () => o.disconnect();
  }, []);
  return (
    <>
      <section className="pick" ref={card} aria-label="Chosen colour">
        <i key={p.key} className="sun" style={{ background: p.hex }} />
        <h2 style={jp}>{p.jpw}</h2>
        <div className="line">
          <b>{p.line}</b> <span>{p.HEX}</span>
        </div>
        {v.showNote && <p>{p.note}</p>}
        <p className="soft">{p.origin}</p>
        <div className="kin" role="group" aria-label="Closest in the other systems">
          <span>Closest elsewhere</span>
          {v.kin.map((k) => (
            <button key={k.name} onClick={k.go} aria-label={`${k.name}: ${k.jp}, ${k.en}`}>
              <i style={{ background: k.hex }} />
              <small>{k.name}</small>
            </button>
          ))}
        </div>
      </section>
      <div className={'pinned' + (gone ? ' on' : '')} aria-hidden="true">
        <i style={{ background: p.hex }} />
        <b style={jp}>{p.jp}</b>
        <span>{p.HEX}</span>
      </div>
      <Chips items={v.families} />
      <div className="samples">
        {v.swatches.map((c) => (
          <button key={c.key} onClick={c.pick} aria-pressed={c.sel} aria-label={c.label}>
            <i style={{ background: c.hex }} />
            <b style={{ ...jp, fontSize: snug(c.jpw, 13, (w - 64) / 3 - 14) }}>{c.jpw}</b>
            <small>{c.HEX}</small>
          </button>
        ))}
      </div>
    </>
  );
}

function Palettes({ v, w }) {
  const { cols, jp: name, en } = v.pal,
    key = cols.map((c) => c.key).join(),
    [turn, setTurn] = useState({ key, at: 2 }),
    at = turn.key === key ? turn.at : 2;
  return (
    <>
      <div className="title">
        <h2 style={jp}>{name}</h2>
        <p>{en}</p>
      </div>
      <div className="spines">
        <Fan
          label="The five colours of this palette"
          scale={w / 390}
          r={286}
          wide={104}
          slim={84}
          first={16.5}
          step={14}
          at={at}
          pick={(i) => setTurn({ key, at: i })}
          blades={cols.map((c, i) => ({
            key: c.key,
            label: `${c.jp}, ${c.en}, ${c.HEX}`,
            ink: c.fg,
            bands: [
              { h: 142, fill: c.hex },
              { h: 91, art: v.weave(i) },
            ],
            text: (mid) => (
              <>
                <b style={{ ...jp, fontSize: mid ? fit(c.jpw) : spine(c.jp) }}>{mid ? c.jpw : c.jp}</b>
                {mid && <small>{c.en}</small>}
                {mid && <small>{c.HEX}</small>}
              </>
            ),
          }))}
        />
      </div>
      <div className="acts">
        <button className="ink" onClick={v.shuffle}>
          Shuffle
        </button>
        <button onClick={v.savePng}>Save PNG</button>
        <button onClick={v.saveSvg}>Save SVG</button>
      </div>
      {v.palOut && <SavePanel out={v.palOut} />}
      <div className="moods">
        {v.moods.map((m) => (
          <button
            key={m.en + m.jp}
            aria-pressed={m.sel}
            onClick={() => {
              m.pick();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span>
              {m.cols.map((k, i) => (
                <i key={i} style={{ background: k.hex }} />
              ))}
            </span>
            <b style={jp}>{m.jp}</b>
          </button>
        ))}
      </div>
      <section className="bolt">
        <div>
          <Cloth art={v.swatch.art} w={400} h={300} />
        </div>
        <h2>
          {v.swatch.title} <span style={jp}>{v.swatch.word}</span>
        </h2>
        <p>{v.swatch.text}</p>
        <div className="acts">
          <button className="ink" onClick={v.swatch.shake}>
            {v.swatch.button}
          </button>
        </div>
      </section>
    </>
  );
}

function Wheel({ v, w: screen }) {
  const { w } = v,
    n = w.cols.length > 5 ? 4 : w.cols.length,
    room = (screen - 46) / n - 2;
  /* the dots crowd, so a touch anywhere takes the nearest one */
  const touch = (e) => {
    if (e.target.tagName === 'BUTTON' && e.detail === 0) return;
    const b = e.currentTarget.getBoundingClientRect(),
      x = ((e.clientX - b.left) / b.width) * 100,
      y = ((e.clientY - b.top) / b.height) * 100,
      far = (d) => Math.hypot(parseFloat(d.x) - x, parseFloat(d.y) - y);
    w.dots.reduce((a, d) => (far(d) < far(a) ? d : a)).pick();
  };
  return (
    <>
      <Chips items={v.harmonies} />
      <div className="disc" onClick={touch}>
        {w.spokes.map((k, i) => (
          <i key={i} className="spoke" style={{ transform: `rotate(${k.deg})` }} />
        ))}
        {w.dots.map((d) => (
          <button
            key={d.label}
            onClick={(e) => e.detail === 0 && d.pick()}
            aria-pressed={d.base}
            aria-label={d.label}
            style={{
              left: d.x,
              top: d.y,
              width: d.base ? 42 : d.z === 2 ? 32 : 17,
              height: d.base ? 42 : d.z === 2 ? 32 : 17,
              background: d.hex,
              zIndex: d.z,
              boxShadow: d.z > 1 ? '0 0 0 3px #ffffff, 0 0 0 5px #16151a' : 'inset 0 0 0 1px rgba(11,12,15,0.1)',
            }}
          />
        ))}
      </div>
      <div className="title wheel-title">
        <h2 style={jp}>{w.jp}</h2>
        <p>{w.title}</p>
      </div>
      <div className="hand" style={{ '--n': n }}>
        {w.cols.map((c) => (
          <div key={c.key}>
            <i style={{ background: c.hex }} />
            <b style={{ ...jp, fontSize: snug(c.jpw, 12, room) }}>{c.jpw}</b>
            <small>{c.HEX}</small>
          </div>
        ))}
      </div>
      <div className="acts">
        <button onClick={w.png}>Save PNG</button>
        <button onClick={w.svg}>Save SVG</button>
      </div>
      {v.wheelOut && <SavePanel out={v.wheelOut} />}
    </>
  );
}
