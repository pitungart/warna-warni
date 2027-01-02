import { Component } from 'react';
import Header from './components/Header.jsx';
import Tabs from './components/Tabs.jsx';
import Hero from './components/Hero.jsx';
import Ideas from './components/Ideas.jsx';
import Library from './components/Library.jsx';
import Palettes from './components/Palettes.jsx';
import Scene from './components/Scene.jsx';
import Wheel from './components/Wheel.jsx';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import { SYSTEMS } from './data/systems.js';
import { SCENES, box } from './data/scenes.js';
import { HARMONIES, dist, lum } from './lib/colour.js';
import { HAIR, RING, bars, chip, follow, harmony, nearest } from './lib/palette.js';
import { copyText, exportPalette } from './lib/export.js';
import { iconSvg } from './lib/logo.js';

export default class App extends Component {
  /* each tab remembers its own choices under its id */
  state = { sys: null, view: 'home', mode: 'triadic', neutrals: true, out: null, ...Object.fromEntries(SYSTEMS.map((q) => [q.id, {}])) };
  componentDidMount() {
    this.tint();
  }
  /* the browser tab's icon wears the palette too */
  tint() {
    const key = this.colours.join();
    if (this.tinted === key) return;
    this.tinted = key;
    const link = document.querySelector('link[rel=icon]');
    if (link) link.href = 'data:image/svg+xml,' + encodeURIComponent(iconSvg(this.colours));
  }
  componentDidUpdate(prev) {
    this.tint();
    if (prev && prev.system !== this.props.system) this.setState({ sys: null });
    /* keep the chosen tab in view where the tab row scrolls sideways */
    if (this.row && this.shown !== this.state.sys) {
      this.shown = this.state.sys;
      const t = this.row.querySelector('[aria-selected=true]');
      if (t) this.row.scrollLeft = t.offsetLeft - (this.row.clientWidth - t.offsetWidth) / 2;
    }
  }
  /* phones show one part at a time, always from its top */
  go = (view) => {
    this.setState({ view });
    window.scrollTo(0, 0);
  };
  values() {
    const st = this.state,
      y = SYSTEMS.find((q) => q.id === st.sys) ?? SYSTEMS.find((q) => q.name === this.props.system) ?? SYSTEMS[0];
    const s = { family: 'all', picked: y.start, mood: y.mood ?? y.pals[0].id, shuffled: null, led: null, turn: 0, base: y.base, logo: 'palette', ...st[y.id] };
    const setIn = (id, o) => this.setState((v) => ({ [id]: { ...v[id], ...o } }));
    const set = (o) => () => setIn(y.id, o);
    const depth = this.props.depth ?? 'detailed';
    const palOf = (q) => {
      const v = st[q.id];
      return v.shuffled ?? (q.pals.find((p) => p.id === (v.mood ?? q.mood)) ?? q.pals[0]).keys;
    };
    const mood = y.pals.find((p) => p.id === s.mood) ?? y.pals[0];
    const cur = s.led
      ? { jp: y.by[s.led].jp, id: 'lead', en: y.by[s.led].en + ', in the mood of ' + mood.en, keys: s.shuffled }
      : s.shuffled
        ? {
            jp: {
              jp: '偶然',
              kr: '우연',
              cn: '偶然',
              af: 'Bahati',
              id: 'Kebetulan',
              am: 'Por acaso',
              in: 'संयोग',
              ir: 'اتفاقی',
              mx: 'Por azar',
            }[y.id],
            id: 'shuffle',
            en: 'By chance',
            keys: s.shuffled,
          }
        : mood;
    const cols = cur.keys.map((k) => y.by[k]),
      p = y.by[s.picked];

    const order = [...cols].sort((a, b) => lum(b.hex) - lum(a.hex));
    const t = s.turn % cols.length;
    const roles =
      y.id === 'cn'
        ? (() => {
            const r = order.slice(1),
              sun = r.reduce((a, c) => (c.ch > a.ch ? c : a));
            return [order[0], sun, ...r.filter((c) => c !== sun)];
          })()
        : y.id === 'jp'
          ? (() => {
              const m = order.slice(1, -1),
                sun = m.reduce((a, c) => (c.ch > a.ch ? c : a)),
                o = m.filter((c) => c !== sun),
                gap = (c) =>
                  Math.hypot(...[1, 3, 5].map((i) => parseInt(c.hex.slice(i, i + 2), 16) - parseInt(sun.hex.slice(i, i + 2), 16)));
              if (gap(o[0]) < 110 && gap(o[1]) > gap(o[0])) o.reverse();
              return [o[0], sun, order[4], o[1], order[0]];
            })()
          : order;
    const turned = roles.map((_, i) => roles[(i + t) % roles.length]);
    const sc = (y.scene ??= SCENES[y.id]());

    const base = y.by[s.base],
      hm = HARMONIES.find((h) => h[0] === st.mode),
      wc = harmony(y, base, st.mode, st.neutrals),
      inPal = new Set(wc.map((c) => c.key));
    const wTitle = `${base.en}, ${hm[2].toLowerCase()}`;
    const bw = { jp: '白と黒', kr: '흑백', cn: '黑白' }[y.id] ?? '';
    const move = (e, i) => {
      const n = { ArrowRight: i + 1, ArrowLeft: i - 1 + SYSTEMS.length, Home: 0, End: SYSTEMS.length - 1 }[e.key];
      if (n === undefined) return;
      e.preventDefault();
      const k = n % SYSTEMS.length;
      this.setState({ sys: SYSTEMS[k].id });
      e.currentTarget.parentElement.querySelectorAll('[role=tab]')[k]?.focus();
    };

    const palKey = [y.id, ...cur.keys].join(),
      wheelKey = [y.id, st.mode, st.neutrals, s.base].join();
    const send =
      (key, ...a) =>
      () =>
        exportPalette(y, ...a).then(
          (o) => this.setState({ out: o && { ...o, key } }),
          () => this.setState({ out: { key, src: '', name: 'That did not work', svg: '', failed: true } }),
        );
    const shown = (key) => {
      const o = st.out;
      if (!o || o.key !== key) return null;
      return {
        ...o,
        text: o.failed
          ? 'The picture could not be made. Try once more.'
          : 'This preview cannot save files by itself. Right-click the picture, or hold it on a phone, and choose Save image. On the website the button saves the file straight away.',
        copyLabel: o.copied ? 'Copied' : 'Copy SVG code',
        copy: () => copyText(o.svg).then((ok) => ok && this.setState({ out: { ...o, copied: true } })),
        close: () => this.setState({ out: null }),
      };
    };

    /* the logo wears the palette, moving on with every turn of the picture, or the wheel's colours when the wheel was used last */
    const colours = (this.colours = (s.logo === 'wheel' ? wc : cols.map((_, i) => cols[(i + t) % cols.length])).map((c) => c.hex));

    return {
      colours,
      count: `${SYSTEMS.length} colour systems, ${SYSTEMS.reduce((n, q) => n + q.colors.length, 0).toLocaleString('en')} colours`,
      palOut: shown(palKey),
      wheelOut: shown(wheelKey),
      tabRow: (el) => {
        this.row = el;
      },
      jpFont: y.font,
      words: y.id === 'id' ? '0.09em' : 'normal',
      enFont: "'Albert Sans', 'Noto Sans', " + y.font,
      gap: { sparse: '176px', balanced: '128px', dense: '80px' }[this.props.density ?? 'balanced'],
      detailed: depth === 'detailed',
      showNote: depth !== 'minimal',
      sys: {
        name: y.name,
        word: y.word,
        line: y.line,
        tag: y.tag,
        intro: y.intro,
        more: y.more,
        ideas: y.ideas,
        library: y.library,
        palettes: y.palettes_,
        wheel: y.wheel,
        heroFont: y.heroFont,
        heroSize: y.heroSize,
        heroLine: y.heroLine ?? '1',
        dir: y.id === 'ir' ? 'rtl' : 'ltr',
        heroTrack: y.heroTrack,
        sceneTitle: y.sceneTitle,
        sceneWord: y.sceneWord,
        sceneText: y.sceneText,
        sceneButton: y.sceneButton,
        sceneAlt: y.sceneAlt,
        close: y.close,
        foot: y.foot,
      },
      tabs: SYSTEMS.map((q, i) => {
        const sel = q === y,
          strip = palOf(q).map((k) => q.by[k]);
        return {
          word: q.word,
          name: q.name,
          lang: q.lang,
          font: q.font,
          sel,
          tab: sel ? 0 : -1,
          bg: sel ? strip[0].hex : '#ffffff',
          fg: sel ? strip[0].fg : '#0b0c0f',
          strip: sel ? [strip[0]] : strip,
          pick: () => this.setState({ sys: q.id }),
          key: (e) => move(e, i),
        };
      }),
      hero: { bg: cols[0].hex, fg: cols[0].fg, name: cols[0].jp, en: cols[0].en, rest: cols.slice(1) },
      concepts: y.concepts.map((c) => ({ ...c, old: c.old ?? '', text: depth === 'minimal' ? c.short : c.long })),
      families: [['all', y.all, 'All'], ...y.fam].map(([id, jp, en]) => ({
        jp,
        en,
        n: id === 'all' ? y.colors.length : y.colors.filter((c) => c.family === id).length,
        ...chip(id === s.family),
        pick: set({ family: id }),
      })),
      swatches: y.colors
        .filter((c) => s.family === 'all' || c.family === s.family)
        .map((c) => ({ ...c, sel: c === p, ring: c === p ? RING : HAIR, pick: set(follow(y, c)) })),
      p,
      kin: SYSTEMS.filter((q) => q !== y)
        .map((q) => [q, ...nearest(p, q.colors)])
        .sort((a, b) => a[1] - b[1])
        .slice(0, 4)
        .map(([q, , c]) => {
          return {
            hex: c.hex,
            jp: c.jp,
            en: c.en,
            name: q.name,
            font: q.font,
            go: () => {
              setIn(q.id, { ...follow(q, c), family: 'all' });
              this.setState({ sys: q.id });
            },
          };
        }),
      pal: { jp: cur.jp, en: cur.en, cols: bars(cols) },
      moods: y.pals.map((m) => {
        const sel = (!s.shuffled || !!s.led) && m === mood;
        return {
          jp: m.jp,
          en: m.en,
          sel,
          ring: sel ? RING : HAIR,
          cols: m.keys.map((k) => y.by[k]),
          pick: set({ mood: m.id, shuffled: null, led: null, turn: 0, logo: 'palette' }),
        };
      }),
      shuffle: () => {
        const mix = (l) =>
          l
            .map((c) => [Math.random(), c])
            .sort((a, b) => a[0] - b[0])
            .map((c) => c[1]);
        const f = [];
        mix(y.colors.filter((c) => c.ch > 0.3 && c.l > 0.2)).forEach((c) => {
          if (f.length < 3 && f.every((o) => dist(o.h, c.h) > 28)) f.push(c);
        });
        const rest = (fn) => mix(y.colors.filter((c) => fn(c) && !f.includes(c)))[0];
        setIn(y.id, {
          logo: 'palette',
          shuffled: [...f, rest((c) => c.l < 0.25 && c.ch < 0.3), rest((c) => c.l > 0.88 && c.ch < 0.2)].map((c) => c.key),
          led: null,
          turn: 0,
        });
      },
      savePng: send(palKey, 'png', cur.id, cur.jp, cur.en, cols),
      saveSvg: send(palKey, 'svg', cur.id, cur.jp, cur.en, cols),
      s: {
        d0: box(0, 0, 800, 600),
        f0: turned[0].hex,
        ...Object.fromEntries(
          sc.d.flatMap((d, i) => {
            /* draw the ground role first */ const k = y.id === 'kr' || y.id === 'cn' || y.id === 'jp' ? i : 4 - i;
            return [
              ['d' + (i + 1), sc.d[k]],
              ['f' + (i + 1), turned[k].hex],
            ];
          }),
        ),
        seam: sc.seam,
        seamColor: y.id === 'af' || y.id === 'jp' ? turned[4].hex : turned[0].hex,
        seamWidth: sc.w,
        seamDash: sc.dash,
        caption:
          t === 0
            ? y.cap
            : 'The roles have moved on by ' +
              t +
              (t === 1 ? ' step.' : ' steps.') +
              ' ' +
              turned[0].jp +
              ' has taken over from ' +
              roles[0].jp +
              '.',
        shake: set({ turn: s.turn + 1, logo: 'palette' }),
      },
      harmonies: [
        ...HARMONIES.map(([id, jp, en]) => ({
          jp: jp[y.id] ?? '',
          en,
          ...chip(id === st.mode),
          pick: () => {
            this.setState({ mode: id });
            setIn(y.id, { logo: 'wheel' });
          },
        })),
        {
          jp: bw,
          en: st.neutrals ? 'White and black on' : 'White and black off',
          ...chip(st.neutrals),
          pick: () => this.setState({ neutrals: !st.neutrals }),
        },
      ],
      w: {
        jp: base.jp,
        title: wTitle,
        cols: wc,
        spokes: hm[3].map((o) => ({ deg: (base.h + o - 90).toFixed(1) + 'deg' })),
        dots: y.colors.map((c) => {
          const a = ((c.h - 90) * Math.PI) / 180,
            r = 4 + 43 * Math.sqrt(c.ch),
            b = c === base,
            i = inPal.has(c.key);
          return {
            hex: c.hex,
            label: c.label,
            base: b,
            x: (50 + r * Math.cos(a)).toFixed(2) + '%',
            y: (50 + r * Math.sin(a)).toFixed(2) + '%',
            size: b ? '32px' : i ? '26px' : '18px',
            z: b ? 3 : i ? 2 : 1,
            ring: i ? '0 0 0 2px #ffffff, 0 0 0 4px #0b0c0f' : '0 0 0 1px rgba(11,12,15,0.18)',
            pick: set({ base: c.key, logo: 'wheel' }),
          };
        }),
        png: send(wheelKey, 'png', 'wheel-' + st.mode, base.jp, wTitle, wc),
        svg: send(wheelKey, 'svg', 'wheel-' + st.mode, base.jp, wTitle, wc),
      },
    };
  }

  render() {
    const v = this.values();
    return (
      <div
        className={'app view-' + this.state.view}
        style={{
          '--jp': v.jpFont,
          background: '#ffffff',
          color: '#0b0c0f',
          fontFamily: v.enFont,
          fontSize: '17px',
          lineHeight: '1.55',
          wordSpacing: v.words,
          width: '100%',
          overflowX: 'clip',
        }}
      >
        <Header colours={v.colours} count={v.count} />
        <Tabs tabRow={v.tabRow} tabs={v.tabs} />
        <div role="tabpanel" aria-label={v.sys.name}>
          <Hero detailed={v.detailed} hero={v.hero} sys={v.sys} />
          <main
            style={{
              maxWidth: '1440px',
              margin: '0 auto',
              boxSizing: 'border-box',
              padding: `${v.gap} clamp(24px, 4.5vw, 64px)`,
              display: 'flex',
              flexDirection: 'column',
              gap: v.gap,
            }}
          >
            <Ideas concepts={v.concepts} sys={v.sys} />{' '}
            <Library families={v.families} kin={v.kin} p={v.p} showNote={v.showNote} swatches={v.swatches} sys={v.sys} />{' '}
            <Palettes
              moods={v.moods}
              pal={v.pal}
              palOut={v.palOut}
              savePng={v.savePng}
              saveSvg={v.saveSvg}
              shuffle={v.shuffle}
              sys={v.sys}
            />{' '}
            <Scene s={v.s} sys={v.sys} /> <Wheel harmonies={v.harmonies} sys={v.sys} w={v.w} wheelOut={v.wheelOut} />
          </main>
        </div>
        <Footer colours={v.colours} sys={v.sys} />
        <Nav view={this.state.view} go={this.go} />
      </div>
    );
  }
}
