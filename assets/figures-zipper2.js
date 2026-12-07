// ファスナー2：きほん（zipper-basics）・つくりかた（zipper-making）・れきし（zipper-history）・ことば（zipper-words）の絵
// 色の約束は figures-zipper.js と同じ：ひだりの は＝あお、みぎの は＝だいだい、テープ＝うすき、スライダー＝はいいろ、ひきて＝あか。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const f = v => (Math.round(v * 10) / 10).toString();
  const C = {
    L: '#6a98bd', LD: '#3f6f96', R: '#e09d62', RD: '#b06f37', tape: '#f0e2b0', tapeD: '#d6c48c', sl: '#b9bcc0', slD: '#7d8287', slL: '#e4e6e8',
    pil: '#8f83bf', tab: '#c9634e', claw: '#2e8a63', spring: '#e5b844', ink: '#5b5a52', ok: '#2e8a63', ng: '#c9634e', skin: '#f2c9a5', hair: '#5a4636',
    coat: '#8fb7a4', coatD: '#5f8f78', metal: '#c8c2b0', metalD: '#8f8873', boot: '#5a5048', paper: '#fffdf8', gray: '#c9c7bf', grayD: '#7d7b74', pale: '#cde2e8',
  };
  const arrow = (x1, y1, x2, y2, c = C.ink, w = 2.2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 5 + w * 1.3;
    const p1 = [x2 - h * Math.cos(a - 0.5), y2 - h * Math.sin(a - 0.5)];
    const p2 = [x2 - h * Math.cos(a + 0.5), y2 - h * Math.sin(a + 0.5)];
    const bx = x2 - h * 0.7 * Math.cos(a), by = y2 - h * 0.7 * Math.sin(a);
    return `<path d="M${f(x1)} ${f(y1)}L${f(bx)} ${f(by)}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round"/><path d="M${f(x2)} ${f(y2)}L${f(p1[0])} ${f(p1[1])}L${f(p2[0])} ${f(p2[1])}Z" style="fill:${c}"/>`;
  };
  const lead = (x1, y1, x2, y2) => `<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" style="fill:none;stroke:#8a8f94;stroke-width:1.1"/>`;
  const ok = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.ok}"/><circle cx="${x}" cy="${y}" r="${r * 0.45}" style="fill:none;stroke:#fff;stroke-width:2"/>`;
  const no = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.ng}"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}M${x + r * 0.4} ${y - r * 0.4}l${-r * 0.8} ${r * 0.8}" style="stroke:#fff;stroke-width:2;stroke-linecap:round"/>`;
  const panel = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:#ffffff" opacity="0.55"/><rect class="ln thin s-soft" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;

  // ひとつの は（まえから）。あたまが +x を むく。あたまの さきが x=4。
  const el = (side, s = 1) => {
    const c = side === 'L' ? C.L : C.R, d = side === 'L' ? C.LD : C.RD;
    return `<g transform="scale(${s})"><rect x="-17" y="-3" width="9" height="6" rx="1.2" style="fill:${d}"/><path d="M-9 -3H1.5A3 3 0 0 1 1.5 3H-9Z" style="fill:${c}"/><circle cx="0.6" cy="0" r="1.3" style="fill:${d}" opacity="0.7"/></g>`;
  };
  // ファスナーの くさり。P(s)={x,y,tx,ty}：まんなかの せん（s は うえむきに ふえる）。D(s)：ひらき（かたがわ）。
  // p：はの あいだ（かたがわは 2p ごと）。n：はの かず。
  const chain = (P, D, n, o = {}) => {
    const p = o.p || 7, sc = o.s || 1, s0 = o.s0 || 0;
    const side = (s, sg) => {
      const q = P(s), d = D(s);
      return [q.x + sg * q.ty * d, q.y - sg * q.tx * d];
    };
    const axis = (s, sg) => {
      const a = side(s - 0.5, sg), b = side(s + 0.5, sg);
      let tx = b[0] - a[0], ty = b[1] - a[1];
      const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
      return sg < 0 ? [-ty, tx] : [ty, -tx];
    };
    let tapes = '', els = '';
    for (const sg of [-1, 1]) {
      const pts = [];
      for (let s = s0 - p; s <= s0 + n * p + p; s += 2) {
        const q = side(s, sg), ax = axis(s, sg);
        pts.push(`${f(q[0] - ax[0] * (o.tapeIn || 24) * sc)} ${f(q[1] - ax[1] * (o.tapeIn || 24) * sc)}`);
      }
      tapes += `<path d="M${pts.join('L')}" style="fill:none;stroke:${C.tape};stroke-width:${f((o.tapeW || 18) * sc)};stroke-linejoin:round"/>`;
    }
    for (let k = 0; k <= n; k++) {
      const s = s0 + k * p, sg = k % 2 ? 1 : -1;
      if (o.range && (s < o.range[0] || s > o.range[1])) continue;
      const q = side(s, sg), ax = axis(s, sg);
      const deg = (Math.atan2(ax[1], ax[0]) * 180) / Math.PI;
      els += `<g transform="translate(${f(q[0])} ${f(q[1])}) rotate(${f(deg)})">${el(sg < 0 ? 'L' : 'R', sc)}</g>`;
    }
    return (o.noTape ? '' : tapes) + els;
  };
  const vert = (cx, yb) => s => ({ x: cx, y: yb - s, tx: 0, ty: -1 });
  // スライダー（まえから）。cx, yt：うえの はし（かたぐち）。h：たかさ。
  const slider = (cx, yt, s = 1, o = {}) => {
    const w1 = 30 * s, w2 = 23 * s, h = 40 * s;
    const body = `M${f(cx - w1)} ${f(yt)}L${f(cx + w1)} ${f(yt)}L${f(cx + w2)} ${f(yt + h)}L${f(cx - w2)} ${f(yt + h)}Z`;
    let out = `<path d="${body}" style="fill:${C.sl};stroke:${C.slD};stroke-width:1.3;stroke-linejoin:round"/>`;
    out += `<path d="M${f(cx - w1 + 4 * s)} ${f(yt + 4 * s)}L${f(cx + w1 - 4 * s)} ${f(yt + 4 * s)}" style="stroke:${C.slL};stroke-width:${f(2 * s)};stroke-linecap:round"/>`;
    if (o.tab !== false) {
      out += `<rect x="${f(cx - 4 * s)}" y="${f(yt + 6 * s)}" width="${f(8 * s)}" height="${f(10 * s)}" rx="${f(2 * s)}" style="fill:${C.slD}"/>`;
      out += `<rect x="${f(cx - 7 * s)}" y="${f(yt + 12 * s)}" width="${f(14 * s)}" height="${f(40 * s)}" rx="${f(5 * s)}" style="fill:${C.tab};stroke:#9c4636;stroke-width:1"/>`;
      out += `<rect x="${f(cx - 3 * s)}" y="${f(yt + 38 * s)}" width="${f(6 * s)}" height="${f(9 * s)}" rx="${f(3 * s)}" style="fill:#ffffff" opacity="0.8"/>`;
    }
    return out;
  };
  // まえから みた ファスナー全体。cx, yb：いちばん した、ys：スライダーの うえの はし（かたぐち）の たかさ（s で）。
  const zipFront = (cx, yb, n, sTop, o = {}) => {
    const sc = o.s || 1, k = o.k || 0.32, h = 40 * sc, d0 = 9 * sc;
    const sB = sTop - h;
    const D = s => (s <= sB ? 0 : s <= sTop ? d0 * Math.pow((s - sB) / h, 1.6) : d0 + (s - sTop) * k);
    return chain(vert(cx, yb), D, n, { s: sc, p: 7 * sc }) + (o.noSlider ? '' : slider(cx, yb - sTop, sc, o));
  };
  // スライダーの なかの ワイの みち（おおきく）。cx, yt：かたぐち、h：スライダーの たかさ、dT：かたぐちの ひらき。
  const cut = (cx, yt, o = {}) => {
    const sc = o.s || 1.6, h = o.h || 150, dT = (o.dT || 15) * sc, yb = yt + h, ym = yt + h * 0.72;
    const extra = o.extra || 40, k = 0.35;
    const P = vert(cx, yb + extra);
    const sM = extra + (yb - ym), sT = extra + h;
    const D = s => (s <= sM ? 0 : s <= sT ? dT * Math.pow((s - sM) / (sT - sM), 1.5) : dT + (s - sT) * k);
    const w1 = 38 * sc, w2 = 28 * sc;
    const body = `M${f(cx - w1)} ${f(yt)}L${f(cx + w1)} ${f(yt)}L${f(cx + w2)} ${f(yb)}L${f(cx - w2)} ${f(yb)}Z`;
    // みち（はが とおる ところ）
    let path = '';
    for (const sg of [-1, 1]) {
      const pts = [];
      for (let s = extra + 4 * sc; s <= sT; s += 3) {
        const d = D(s), y = yb + extra - s;
        pts.push(`${f(cx + sg * (d - 6.5 * sc))} ${f(y)}`);
      }
      path += `<path d="M${pts.join('L')}" style="fill:none;stroke:#f4f3ee;stroke-width:${f(24 * sc)};stroke-linejoin:round"/>`;
    }
    const nn = Math.floor((sT + (o.above === undefined ? 50 : o.above)) / (7 * sc));
    // そとの テープと は
    const out = chain(P, D, nn, { s: sc, p: 7 * sc, s0: o.shift || 0 });
    // スライダーの からだ（なかが みえるように うえの いたを とった ところ）
    let sl = `<path d="${body}" style="fill:${C.sl};stroke:${C.slD};stroke-width:1.4;stroke-linejoin:round"/>`;
    sl += path + chain(P, D, nn, { s: sc, p: 7 * sc, s0: o.shift || 0, noTape: true, range: [extra + 3 * sc, sT - 2 * sc] });
    // まんなかの はしら
    const py = yt + 8 * sc, ph = 26 * sc, pw = Math.max(5 * sc, dT - 12 * sc);
    sl += `<path d="M${f(cx)} ${f(py)}L${f(cx + pw)} ${f(py + ph * 0.45)}L${f(cx)} ${f(py + ph)}L${f(cx - pw)} ${f(py + ph * 0.45)}Z" style="fill:${C.pil};stroke:#5f5591;stroke-width:1.2"/>`;
    sl += `<path d="${body}" style="fill:none;stroke:${C.slD};stroke-width:1.6;stroke-linejoin:round"/>`;
    return out + sl;
  };

  // かぎと わっか
  const hookEye = (cx, y0, n, o = {}) => {
    let out = `<path d="M${cx - 34} ${y0 - 8}V${y0 + n * 18}M${cx + 34} ${y0 - 8}V${y0 + n * 18}" style="stroke:${C.tape};stroke-width:16"/>`;
    for (let i = 0; i < n; i++) {
      const y = y0 + i * 18;
      out += `<path d="M${cx - 26} ${y}H${cx + 6}Q${cx + 12} ${y} ${cx + 12} ${y + 5}Q${cx + 12} ${y + 9} ${cx + 6} ${y + 9}" style="fill:none;stroke:${C.metalD};stroke-width:2.4;stroke-linecap:round"/>`;
      const pop = o.pop === i;
      out += `<ellipse cx="${pop ? cx + 16 : cx + 10}" cy="${y + 5}" rx="${pop ? 6 : 6}" ry="5" style="fill:none;stroke:${C.R};stroke-width:2.4"/><path d="M${pop ? cx + 22 : cx + 16} ${y + 5}H${cx + 26}" style="stroke:${C.R};stroke-width:2.4"/>`;
    }
    return out;
  };

  const tag = (x, y, w, h, s, c = C.paper) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" style="fill:${c};stroke:${C.grayD};stroke-width:1.2"/>` + T(x + w / 2, y + h / 2 + 5, s, 'tx-k');
  // まっすぐ とじた チェーン（まえから）。cx, y0〜y1、w：はの はば
  const closed = (cx, y0, y1, o = {}) => {
    const p = o.p || 7, s = o.s || 1;
    return chain(s2 => ({ x: cx, y: y1 - s2, tx: 0, ty: -1 }), () => 0, Math.floor((y1 - y0) / p), { s, p, tapeW: o.tapeW || 18, tapeIn: o.tapeIn || 24 });
  };
  const person = (x, y, s = 1, shirt = C.coat) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-58" r="13" style="fill:${C.skin}"/><path d="M-13 -60q1-15 13-15q13 0 13 14q-6-6-13-5q-8 1-13 6z" style="fill:${C.hair}"/><path d="M-15 -42h30l5 42h-40z" style="fill:${shirt};stroke:${C.coatD};stroke-width:1.2;stroke-linejoin:round"/><path d="M-9 0v28M9 0v28" style="stroke:${C.grayD};stroke-width:5;stroke-linecap:round"/></g>`;
  const coin = (x, y, r, s) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#e5b844;stroke:#a88424;stroke-width:1.4"/>` + T(x, y + 4, s, 'tx-k');

  // ======================= きほん =======================
  F['zipper-basics'] = {
    alt: 'ファスナーの 3つの ぶひん。ぬのの テープ、テープの ふちに ならんだ は（エレメント）、ひきての ついた スライダー',
    box: '0 0 320 230',
    svg: `${zipFront(120, 222, 29, 110)}
      ${T(236, 40, 'テープ', 'tx', 'start')}${lead(232, 36, 182, 40)}
      ${T(236, 92, 'は', 'tx', 'start')}${T(236, 110, '（エレメント）', 'tx-s', 'start')}${lead(232, 90, 166, 90)}
      ${T(236, 150, 'スライダー', 'tx', 'start')}${lead(232, 146, 150, 120)}`,
  };

  F['zpb-jis'] = {
    alt: 'ファスナーの いちばん おおきな つかいみちは、ふくと かばん。うわぎと かばんの えに ファスナーが ついて いる。にほんの きかくの なまえは スライドファスナ',
    box: '0 0 320 220',
    svg: `<path d="M30 40h40l12 10l12-10h40l14 120h-132z" style="fill:${C.coat};stroke:${C.coatD};stroke-width:1.4;stroke-linejoin:round"/>
      <path d="M82 52V160" style="stroke:${C.metalD};stroke-width:4;stroke-dasharray:2 2"/><rect x="77" y="70" width="10" height="16" rx="3" style="fill:${C.tab}"/>
      <rect x="180" y="80" width="120" height="80" rx="10" style="fill:${C.brown || '#b0835a'};stroke:#7d5a3a;stroke-width:1.4"/>
      <path d="M210 80q30-40 60 0" style="fill:none;stroke:#7d5a3a;stroke-width:5"/>
      <path d="M188 96H292" style="stroke:${C.metalD};stroke-width:4;stroke-dasharray:2 2"/><rect x="250" y="96" width="10" height="16" rx="3" style="fill:${C.tab}"/>
      ${T(82, 182, 'ふく', 'tx')}${T(240, 182, 'かばん', 'tx')}
      ${T(160, 208, 'きかくの なまえ「スライドファスナ」', 'tx-s')}`,
  };

  F['zpb-three'] = {
    alt: 'ファスナーを 3つに わけた え。ポリエステルの テープ、しんちゅうの は、しんちゅうの スライダー',
    box: '0 0 320 200',
    svg: `<rect x="20" y="40" width="18" height="120" rx="3" style="fill:${C.tape};stroke:${C.tapeD}"/><rect x="44" y="40" width="18" height="120" rx="3" style="fill:${C.tape};stroke:${C.tapeD}"/>
      ${T(41, 26, 'テープ', 'tx')}${T(41, 182, 'ポリエステル', 'tx-s')}
      <text class="tx-b" x="88" y="106" text-anchor="middle">＋</text>
      ${[0, 1, 2, 3, 4].map(i => `<g transform="translate(150 ${56 + i * 22}) scale(1.6)">${el(i % 2 ? 'R' : 'L')}</g>`).join('')}
      ${T(140, 26, 'は', 'tx')}${T(140, 182, 'しんちゅう', 'tx-s')}
      <text class="tx-b" x="192" y="106" text-anchor="middle">＋</text>
      ${slider(256, 60, 1.1)}
      ${T(256, 26, 'スライダー', 'tx')}${T(256, 182, 'しんちゅう', 'tx-s')}`,
  };

  F['zpb-gear'] = {
    alt: 'スライダーが はを まげて、はぐるまのように かみあわせる。したの はぐるまの えと、ファスナーの はの かみあいを ならべた',
    box: '0 0 320 210',
    svg: (() => {
      const gear = (cx, cy, r, n, c, rot = 0) => {
        let d = '';
        for (let i = 0; i < n * 2; i++) {
          const a = (i / (n * 2)) * Math.PI * 2 + rot, rr = i % 2 ? r : r + 7;
          const a2 = ((i + 1) / (n * 2)) * Math.PI * 2 + rot;
          d += `${i ? 'L' : 'M'}${f(cx + rr * Math.cos(a))} ${f(cy + rr * Math.sin(a))}L${f(cx + rr * Math.cos(a2))} ${f(cy + rr * Math.sin(a2))}`;
        }
        return `<path d="${d}Z" style="fill:${c};stroke:#5b5a52;stroke-width:1"/><circle cx="${cx}" cy="${cy}" r="5" style="fill:#fff"/>`;
      };
      return `${panel(10, 10, 145, 190)}${panel(165, 10, 145, 190)}
        ${gear(58, 100, 26, 8, C.L)}${gear(107, 100, 26, 8, C.R, Math.PI / 8)}
        ${T(82, 172, 'はぐるま', 'tx')}
        ${zipFront(237, 186, 20, 100, { s: 0.8, k: 0.3 })}
        ${T(237, 30, 'ファスナー', 'tx')}`;
    })(),
  };

  F['zpb-types-table'] = {
    alt: 'はの 3つの しゅるいの ひょう。きんぞくの はは 1つずつ、コイルは せんを まく、じゅしの はは とかして かたで つくる',
    box: '0 0 320 200',
    svg: `${panel(10, 10, 300, 56)}${panel(10, 72, 300, 56)}${panel(10, 134, 300, 56)}
      <path d="M28 32H60A6 6 0 0 1 60 44H28Z" style="fill:${C.metal};stroke:${C.metalD};stroke-width:1.2"/>
      <path d="M26 100c6-14 12-14 12 0c0 14 12 14 12 0c0-14 12-14 12 0c0 14 12 14 12 0" style="fill:none;stroke:${C.L};stroke-width:3"/>
      <rect x="28" y="154" width="40" height="16" rx="8" style="fill:${C.R};stroke:${C.RD};stroke-width:1.2"/>
      ${T(100, 44, 'きんぞく', 'tx', 'start')}${T(300, 44, '1つずつ つける', 'tx-s', 'end')}
      ${T(100, 106, 'コイル', 'tx', 'start')}${T(300, 106, 'せんを まく', 'tx-s', 'end')}
      ${T(100, 168, 'ビスロン', 'tx', 'start')}${T(300, 168, 'とかして かたで', 'tx-s', 'end')}`,
  };

  F['zpb-three-kinds'] = {
    alt: 'きんぞくと じゅし。じゅしは さらに、コイルと ビスロンに わかれる',
    box: '0 0 320 190',
    svg: `${tag(120, 14, 80, 30, 'ファスナー')}
      <path d="M160 44V60M80 60H240M80 60V72M240 60V72" style="fill:none;stroke:${C.grayD};stroke-width:2"/>
      ${tag(40, 72, 80, 30, 'きんぞく', '#e8e2cf')}${tag(200, 72, 80, 30, 'じゅし', C.pale)}
      <path d="M240 102V116M190 116H290M190 116V128M290 116V128" style="fill:none;stroke:${C.grayD};stroke-width:2"/>
      ${tag(150, 128, 80, 30, 'コイル', C.pale)}${tag(240, 128, 72, 30, 'ビスロン', C.pale)}
      <path d="M58 140q8-8 16 0t16 0" style="fill:none;stroke:none"/>
      ${[0, 1, 2, 3].map(i => `<g transform="translate(${70 + (i % 2) * 14} ${130 + i * 12}) scale(1.1)">${el(i % 2 ? 'R' : 'L')}</g>`).join('')}`,
  };

  F['zpb-single-cont'] = {
    alt: 'たんどく エレメントと れんぞく エレメント。きんぞくの はは 1つずつ はなれて いる。コイルの はは 1ぽんの せんが つながって いる',
    box: '0 0 320 210',
    svg: `${panel(10, 10, 145, 190)}${panel(165, 10, 145, 190)}
      ${[0, 1, 2, 3, 4, 5].map(i => `<g transform="translate(92 ${50 + i * 20}) scale(1.6)">${el('L')}</g>`).join('')}
      <path d="M50 40V170" style="stroke:${C.tape};stroke-width:14"/>
      ${T(82, 182, '1つずつ はなれて いる', 'tx-s')}
      <path d="M210 40V170" style="stroke:${C.tape};stroke-width:14"/>
      <path d="M216 44${[0, 1, 2, 3, 4, 5, 6].map(i => `C270 ${46 + i * 18} 270 ${58 + i * 18} 216 ${62 + i * 18}`).join('')}" style="fill:none;stroke:${C.L};stroke-width:3"/>
      ${T(237, 182, '1ぽんの せんで つながる', 'tx-s')}
      ${T(82, 30, 'たんどく', 'tx')}${T(237, 30, 'れんぞく', 'tx')}`,
  };

  // ひらいた ファスナー（みぎと ひだりの テープ）。mode: 'stop' | 'open' | 'rev'
  const endView = (cx, mode) => {
    const yT = 50, yB = 176, gap = mode === 'stop' ? 10 : 18;
    let o = '';
    for (const sg of [-1, 1]) {
      const x = cx + sg * gap;
      o += `<path d="M${x + sg * 9} ${yT}V${yB}" style="stroke:${C.tape};stroke-width:14"/>`;
      for (let i = 0; i < 9; i++) o += `<rect x="${sg < 0 ? x - 1 : x - 6}" y="${yT + 4 + i * 13 + (sg > 0 ? 6 : 0)}" width="7" height="5" rx="1.5" style="fill:${sg < 0 ? C.L : C.R}"/>`;
    }
    if (mode === 'stop') o += `<rect x="${cx - 22}" y="${yB - 4}" width="44" height="10" rx="3" style="fill:${C.metalD}"/>` + slider(cx, yB - 40, 0.55);
    if (mode === 'open') o += `<rect x="${cx - gap - 4}" y="${yB - 22}" width="7" height="24" rx="2" style="fill:${C.metalD}"/><rect x="${cx + gap - 4}" y="${yB - 14}" width="16" height="18" rx="3" style="fill:${C.slD}"/>` + slider(cx + gap + 4, yB - 44, 0.45);
    if (mode === 'rev') o += `<rect x="${cx - gap - 4}" y="${yB - 22}" width="7" height="24" rx="2" style="fill:${C.metalD}"/>` + slider(cx + gap + 4, yB - 64, 0.45) + slider(cx + gap + 4, yB - 34, 0.45, { tab: false });
    return o;
  };
  F['zpb-ends'] = {
    alt: 'ファスナーの したの はしの 3つの くぶん。とめは したどめで つながったまま、ひらきは みぎと ひだりに わかれて かたほうに はこが ある、ぎゃくびらきは わかれて、スライダーが 2つ ある',
    box: '0 0 320 230',
    svg: `${panel(6, 10, 100, 210)}${panel(110, 10, 100, 210)}${panel(214, 10, 100, 210)}
      ${endView(56, 'stop')}${endView(160, 'open')}${endView(264, 'rev')}
      ${T(56, 32, 'とめ', 'tx')}${T(160, 32, 'ひらき', 'tx')}${T(264, 32, 'ぎゃくびらき', 'tx-s')}
      ${T(56, 204, 'つながる', 'tx-s')}${T(160, 204, 'わかれる', 'tx-s')}${T(264, 204, 'したからも', 'tx-s')}`,
  };

  F['zpb-two-sliders'] = {
    alt: 'スライダーが 2つ ついた とめの ファスナー。あたまどうしを むかいあわせた あたまあわせは おもに かばんに、おしりどうしの しりあわせは おもに ジャンプスーツに',
    box: '0 0 320 200',
    svg: `${panel(10, 10, 300, 85)}${panel(10, 103, 300, 85)}
      <path d="M30 46H290M30 62H290" style="stroke:${C.tape};stroke-width:12"/>
      <path d="M40 54H290" style="stroke:${C.metalD};stroke-width:4;stroke-dasharray:2 2"/>
      <g transform="translate(140 54) rotate(-90)">${slider(0, -14, 0.6, { tab: false })}</g><g transform="translate(180 54) rotate(90)">${slider(0, -14, 0.6, { tab: false })}</g>
      ${T(160, 86, 'あたまあわせ（かばん）', 'tx-s')}
      <path d="M30 138H290M30 154H290" style="stroke:${C.tape};stroke-width:12"/>
      <path d="M40 146H290" style="stroke:${C.metalD};stroke-width:4;stroke-dasharray:2 2"/>
      <g transform="translate(80 146) rotate(90)">${slider(0, -14, 0.6, { tab: false })}</g><g transform="translate(240 146) rotate(-90)">${slider(0, -14, 0.6, { tab: false })}</g>
      ${T(160, 180, 'しりあわせ（ジャンプスーツ）', 'tx-s')}`,
  };

  F['zpb-box'] = {
    alt: 'うわぎの ファスナーの したの はし。ほそい ちょうぼうを スライダーに とおして、はこぼうの はこの あなに さしこむと、みぎと ひだりが つながる',
    box: '0 0 320 240',
    svg: `<path d="M84 20V176" style="stroke:${C.tape};stroke-width:22"/><path d="M196 20V176" style="stroke:${C.tape};stroke-width:22"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<g transform="translate(108 ${30 + i * 14}) scale(1.2)">${el('L')}</g><g transform="translate(172 ${36 + i * 14}) scale(-1.2 1.2)">${el('R')}</g>`).join('')}
      <rect x="90" y="156" width="12" height="40" rx="3" style="fill:${C.metalD}"/>
      <rect x="178" y="156" width="12" height="30" rx="3" style="fill:${C.metalD}"/>
      <rect x="158" y="186" width="40" height="30" rx="4" style="fill:${C.slD};stroke:#555a5e;stroke-width:1.2"/>
      <rect x="166" y="192" width="12" height="10" rx="2" style="fill:#33322e"/>
      ${slider(184, 120, 0.7, { tab: false })}
      ${arrow(96, 214, 166, 200, C.tab, 2.4)}
      ${T(50, 200, 'ちょうぼう', 'tx-s')}${lead(70, 196, 88, 186)}
      ${T(264, 170, 'はこぼう', 'tx-s')}${lead(240, 166, 192, 170)}
      ${T(264, 210, 'はこ', 'tx-s')}${lead(250, 206, 200, 204)}
      ${T(264, 124, 'スライダー', 'tx-s')}${lead(238, 120, 210, 128)}
      ${T(160, 234, 'さしこむと つながる', 'tx-s')}`,
  };

  F['zpb-size'] = {
    alt: 'ファスナーの サイズの すうじは、かみあった はの おびの はば（チェーンはば）。3より 5、5より 8の ほうが はばが ひろい',
    box: '0 0 320 210',
    svg: `${closed(60, 30, 160, { s: 0.6, p: 4.5, tapeW: 9, tapeIn: 18 })}
      ${closed(160, 30, 160, { s: 0.9, p: 6.5, tapeW: 13, tapeIn: 22 })}
      ${closed(260, 30, 160, { s: 1.3, p: 9, tapeW: 17, tapeIn: 30 })}
      ${T(60, 194, '3', 'tx-b')}${T(160, 194, '5', 'tx-b')}${T(260, 194, '8', 'tx-b')}
      ${T(160, 20, 'すうじ ＝ チェーンの はば', 'tx-s')}`,
  };

  F['zpb-length'] = {
    alt: 'ファスナーの ながさの はかりかた。とじた まま、スライダーの あたまの はしから、したどめの さきまでを はかる',
    box: '0 0 320 230',
    svg: `${closed(130, 40, 200)}${slider(130, 34, 0.9)}
      <rect x="104" y="200" width="52" height="10" rx="3" style="fill:${C.metalD}"/>
      <path d="M200 34V210" style="stroke:${C.tab};stroke-width:2.2"/><path d="M190 34H210M190 210H210" style="stroke:${C.tab};stroke-width:2.2"/>
      ${T(214, 116, 'ここを', 'tx', 'start')}${T(214, 136, 'はかる', 'tx', 'start')}
      ${T(60, 30, 'スライダーの', 'tx-s')}${T(60, 46, 'あたま', 'tx-s')}${T(60, 222, 'したどめ', 'tx-s')}`,
  };

  F['zpb-pullhole'] = {
    alt: 'ひきての あなの 3つの わけ。ゆびで つかみやすい、ひきてが かるく なる、テープなどを とおして かざれる',
    box: '0 0 320 200',
    svg: `${[0, 1, 2].map(i => panel(8 + i * 103, 10, 98, 180)).join('')}
      ${[0, 1, 2].map(i => `<rect x="${42 + i * 103}" y="40" width="30" height="74" rx="10" style="fill:${C.tab};stroke:#9c4636;stroke-width:1.2"/><rect x="${51 + i * 103}" y="78" width="12" height="24" rx="6" style="fill:#fff"/>`).join('')}
      <path d="M40 120q10-30 20-24q10 4 4 20" style="fill:${C.skin};stroke:#c99c78;stroke-width:1.2"/>
      <path d="M260 102q10 40-10 70" style="fill:none;stroke:${C.purple || '#8f83bf'};stroke-width:5;stroke-linecap:round"/>
      ${T(57, 150, 'つかみやすい', 'tx-s')}${T(160, 150, 'かるく なる', 'tx-s')}${T(263, 186, 'かざれる', 'tx-s')}`,
  };

  F['zpb-earth'] = {
    alt: 'ワイケイケイの ファスナーは、1ねんに 300まんキロ いじょう。ちきゅう 1しゅうは やく 4まんキロなので、ちきゅう やく 75しゅうぶん',
    box: '0 0 320 210',
    svg: `<circle cx="110" cy="110" r="60" style="fill:${C.pale};stroke:${C.L};stroke-width:2"/>
      <path d="M78 80q20 10 14 30q-6 16 10 26M130 70q10 20 30 18M120 150q14-6 24 4" style="fill:none;stroke:${C.ok};stroke-width:6;stroke-linecap:round"/>
      ${[0, 1, 2, 3].map(i => `<ellipse cx="110" cy="110" rx="${70 + i * 6}" ry="${30 + i * 5}" transform="rotate(${-20 + i * 14} 110 110)" style="fill:none;stroke:${C.metalD};stroke-width:2;stroke-dasharray:3 2"/>`).join('')}
      ${T(250, 70, '1ねんに', 'tx')}${T(250, 96, '300まんキロ', 'tx-b')}
      ${T(250, 130, 'ちきゅう', 'tx')}${T(250, 156, 'やく 75しゅう', 'tx-b')}`,
  };

  F['zpb-look'] = {
    alt: 'うわぎと かばんの ファスナーを、したの はしで くらべる。うわぎには しかくい はこが ある。かばんは したどめで つながって いる。ひきてに あなが あるかも みる',
    box: '0 0 320 230',
    svg: `${panel(8, 10, 148, 210)}${panel(164, 10, 148, 210)}
      <path d="M30 40h44l8 8l8-8h44l10 130h-124z" style="fill:${C.coat};stroke:${C.coatD};stroke-width:1.4;stroke-linejoin:round"/>
      <path d="M82 50V170" style="stroke:${C.metalD};stroke-width:4;stroke-dasharray:2 2"/>
      <rect x="84" y="160" width="14" height="14" rx="2" style="fill:${C.slD}"/>
      <circle cx="90" cy="168" r="22" style="fill:none;stroke:${C.tab};stroke-width:2.4"/>
      ${T(82, 30, 'うわぎ', 'tx')}${T(82, 204, 'はこが ある？', 'tx-s')}
      <rect x="180" y="70" width="118" height="90" rx="10" style="fill:#b0835a;stroke:#7d5a3a;stroke-width:1.4"/>
      <path d="M190 88H288" style="stroke:${C.metalD};stroke-width:4;stroke-dasharray:2 2"/>
      <rect x="284" y="83" width="8" height="10" rx="2" style="fill:${C.metalD}"/>
      <circle cx="286" cy="88" r="16" style="fill:none;stroke:${C.tab};stroke-width:2.4"/>
      ${T(238, 30, 'かばん', 'tx')}${T(238, 204, 'つながって いる？', 'tx-s')}`,
  };

  // ======================= つくりかた =======================
  const ycross = (cx, cy, s = 1, c = C.metal, d = C.metalD) => `<path d="M${cx - 10 * s} ${cy - 16 * s}L${cx - 3 * s} ${cy - 16 * s}L${cx} ${cy - 6 * s}L${cx + 3 * s} ${cy - 16 * s}L${cx + 10 * s} ${cy - 16 * s}L${cx + 4 * s} ${cy + 2 * s}L${cx + 4 * s} ${cy + 16 * s}L${cx - 4 * s} ${cy + 16 * s}L${cx - 4 * s} ${cy + 2 * s}Z" style="fill:${c};stroke:${d};stroke-width:1.2;stroke-linejoin:round"/>`;
  // うえから みた 1つの はの かたち（あし 2ほんと あたま）
  const toothTop = (cx, cy, s = 1, c = C.metal, d = C.metalD, open = true) => {
    const g = open ? 6 : 2.5;
    return `<path d="M${cx - 10 * s} ${cy - 20 * s}L${cx - g * s} ${cy - 20 * s}L${cx - g * s} ${cy - 4 * s}L${cx + g * s} ${cy - 4 * s}L${cx + g * s} ${cy - 20 * s}L${cx + 10 * s} ${cy - 20 * s}L${cx + 8 * s} ${cy + 4 * s}Q${cx + 8 * s} ${cy + 16 * s} ${cx} ${cy + 16 * s}Q${cx - 8 * s} ${cy + 16 * s} ${cx - 8 * s} ${cy + 4 * s}Z" style="fill:${c};stroke:${d};stroke-width:1.2;stroke-linejoin:round"/>`;
  };
  // ワイの じの だんめんの ながい はりがね（ななめ うしろへ のびる）
  const yprism = (cx, cy, s, len) => {
    const P = [[-10, -16], [-3, -16], [0, -6], [3, -16], [10, -16], [4, 2], [4, 16], [-4, 16], [-4, 2]].map(([x, y]) => [cx + x * s, cy + y * s]);
    const dx = -len, dy = -len * 0.35;
    const back = P.map(([x, y]) => [x + dx, y + dy]);
    let o = '', area = 0;
    for (let i = 0; i < P.length; i++) { const j = (i + 1) % P.length; area += P[i][0] * P[j][1] - P[j][0] * P[i][1]; }
    const sgn = area > 0 ? 1 : -1;
    for (let i = 0; i < P.length; i++) {
      const j = (i + 1) % P.length;
      const ex = P[j][0] - P[i][0], ey = P[j][1] - P[i][1];
      const nx = sgn * ey, ny = -sgn * ex;
      if (nx * dx + ny * dy <= 0) continue;
      o += `<path d="M${f(P[i][0])} ${f(P[i][1])}L${f(P[j][0])} ${f(P[j][1])}L${f(back[j][0])} ${f(back[j][1])}L${f(back[i][0])} ${f(back[i][1])}Z" style="fill:#ddd6c2;stroke:${C.metalD};stroke-width:1;stroke-linejoin:round"/>`;
    }
    return o + `<path d="M${P.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}Z" style="fill:${C.metal};stroke:${C.metalD};stroke-width:1.2;stroke-linejoin:round"/>`;
  };
  F['zipper-making'] = {
    alt: 'ワイの じの かたちの ながい はりがねを うすく わぎりに すると、ファスナーの はが できる',
    box: '0 0 320 200',
    svg: `${yprism(190, 120, 2, 150)}
      ${[0, 1, 2].map(i => `<g transform="translate(${236 + i * 22} ${110 - i * 8})">${ycross(0, 0, 1.2)}</g>`).join('')}
      ${arrow(206, 120, 226, 116, C.ink, 2)}
      ${T(110, 176, 'ワイの じの はりがね', 'tx')}${T(262, 170, 'うすく きる', 'tx')}`,
  };

  F['zpm-roll'] = {
    alt: 'ながい きんぞくの せんを いくつもの ローラーに とおして、だんめんが ワイの じの かたちに なるまで のばす',
    box: '0 0 320 210',
    svg: `${[0, 1, 2].map(i => `<circle cx="${80 + i * 80}" cy="82" r="24" style="fill:${C.gray};stroke:${C.grayD};stroke-width:1.4"/><circle cx="${80 + i * 80}" cy="142" r="24" style="fill:${C.gray};stroke:${C.grayD};stroke-width:1.4"/>`).join('')}
      <path d="M10 112H310" style="stroke:${C.metalD};stroke-width:9;stroke-linecap:round"/>
      <path d="M10 112H310" style="stroke:${C.metal};stroke-width:5;stroke-linecap:round"/>
      ${arrow(20, 184, 300, 184, C.ink, 2)}
      <circle cx="30" cy="30" r="9" style="fill:${C.metal};stroke:${C.metalD}"/>${T(46, 35, 'まるい せん', 'tx-s', 'start')}
      ${ycross(220, 30, 0.8)}${T(236, 35, 'ワイの じ', 'tx-s', 'start')}
      ${T(160, 204, 'ローラーで すこしずつ', 'tx-s')}`,
  };

  F['zpm-cut'] = {
    alt: 'ワイの じの せんを、うえと したの はで、きまった あつさに 1つずつ きる。とっきょの れいでは あつさ 0.75ミリ',
    box: '0 0 320 210',
    svg: `${yprism(160, 130, 1.3, 120)}
      <rect x="160" y="40" width="40" height="64" rx="3" style="fill:${C.gray};stroke:${C.grayD};stroke-width:1.4"/>
      ${arrow(180, 22, 180, 40, C.tab, 2.4)}
      <rect x="160" y="152" width="40" height="34" rx="3" style="fill:${C.gray};stroke:${C.grayD};stroke-width:1.4"/>
      ${ycross(240, 130, 1.3)}
      <path d="M232 168H248" style="stroke:${C.tab};stroke-width:2"/>
      ${T(240, 190, '0.75ミリ', 'tx')}${T(70, 194, 'ワイの じの せん', 'tx-s')}${T(250, 52, 'うえの は', 'tx-s')}${T(250, 74, '（パンチ）', 'tx-s')}`,
  };

  F['zpm-press'] = {
    alt: 'きった はの あたまを うえから おして、やまの かたちの でっぱりを つける。うらは へこむ',
    box: '0 0 320 210',
    svg: `${panel(10, 10, 145, 190)}${panel(165, 10, 145, 190)}
      ${toothTop(82, 110, 2.2)}
      <circle cx="82" cy="128" r="12" style="fill:none;stroke:${C.tab};stroke-width:2.4;stroke-dasharray:4 3"/>
      ${T(82, 36, 'まるの ところを', 'tx-s')}${T(82, 52, 'うえから おす', 'tx-s')}
      ${T(82, 190, 'あたまを おす', 'tx-s')}
      <path d="M190 120H220Q237 92 254 120H284" style="fill:none;stroke:${C.metalD};stroke-width:3"/>
      <path d="M190 132H220Q237 104 254 132H284" style="fill:none;stroke:${C.metalD};stroke-width:3;stroke-dasharray:3 2"/>
      ${T(237, 76, 'でっぱり', 'tx-s')}${T(237, 160, 'うらは へこむ', 'tx-s')}
      ${T(237, 190, 'よこから みた ところ', 'tx-s')}`,
  };

  F['zpm-clinch'] = {
    alt: 'はの 2ほんの あしで テープの ふちの ふとい ところを はさみ、よこから おして かしめて とめる',
    box: '0 0 320 210',
    svg: `<rect x="40" y="96" width="240" height="20" rx="4" style="fill:${C.tape};stroke:${C.tapeD}"/>
      <rect x="40" y="90" width="240" height="8" rx="4" style="fill:${C.tapeD}"/>
      ${toothTop(160, 92, 2.4, C.metal, C.metalD, false)}
      <rect x="90" y="54" width="34" height="40" rx="3" style="fill:${C.gray};stroke:${C.grayD}"/>${arrow(124, 74, 132, 74, C.tab, 2.4)}
      <rect x="196" y="54" width="34" height="40" rx="3" style="fill:${C.gray};stroke:${C.grayD}"/>${arrow(196, 74, 188, 74, C.tab, 2.4)}
      ${T(160, 150, 'テープの しんを はさむ', 'tx')}${T(160, 176, 'よこから おして とめる', 'tx-s')}
      ${T(60, 132, 'テープ', 'tx-s')}`,
  };

  F['zpm-shear'] = {
    alt: 'せんを きる とき、われめは あしの あたりから、うえの はの がわと したの はの がわの りょうほうから はじまり、さいごに あたまが ちぎれる',
    box: '0 0 320 210',
    svg: `${ycross(160, 100, 4)}
      <path d="M134 168l8-10l-4-6l8-8M186 168l-8-10l4-6l-8-8" style="fill:none;stroke:${C.tab};stroke-width:2.4;stroke-linejoin:round"/>
      <path d="M134 40l6 10l-4 6l6 8M186 40l-6 10l4 6l-6 8" style="fill:none;stroke:${C.tab};stroke-width:2.4;stroke-linejoin:round"/>
      ${T(60, 40, 'あしから', 'tx-s')}${T(60, 56, 'われはじめる', 'tx-s')}
      ${T(270, 40, 'うえと したの', 'tx-s')}${T(270, 56, 'はの りょうほうから', 'tx-s')}
      ${T(60, 180, 'さいごに', 'tx-s')}${T(60, 196, 'あたまが ちぎれる', 'tx-s')}`,
  };

  F['zpm-flat'] = {
    alt: 'たいらな きんぞくの いたから、はの かたちを うちぬく ほうほうも ある。スンドバックの 1916ねんの きかいも いたから うちぬいた',
    box: '0 0 320 200',
    svg: `<rect x="20" y="50" width="280" height="80" rx="4" style="fill:#ddd6c2;stroke:${C.metalD};stroke-width:1.2"/>
      ${[0, 1, 2, 3].map(i => `<g transform="translate(${60 + i * 64} 92) rotate(90)">${toothTop(0, 0, 1.2, '#f4f1e8', C.metalD)}</g>`).join('')}
      <g transform="translate(252 92) rotate(90)">${toothTop(0, 0, 1.2, C.metal, C.metalD)}</g>
      ${T(160, 34, 'たいらな いたから うちぬく', 'tx')}${T(160, 158, '1916ねん スンドバックの きかい', 'tx-s')}`,
  };

  F['zpm-scrap'] = {
    alt: 'いたから うちぬくと、はの まわりの いたが のこって すてる。ワイの じの せんを わぎりに すれば、すてる ところが ない',
    box: '0 0 320 220',
    svg: `${panel(10, 10, 145, 200)}${panel(165, 10, 145, 200)}
      <rect x="30" y="50" width="104" height="80" rx="3" style="fill:#ddd6c2;stroke:${C.metalD}"/>
      ${[0, 1].map(i => `<g transform="translate(${60 + i * 44} 90) rotate(90)">${toothTop(0, 0, 1.2, '#fffdf8', C.metalD)}</g>`).join('')}
      ${no(82, 156, 11)}${T(82, 190, 'のこりが でる', 'tx-s')}
      ${yprism(240, 100, 1, 50)}
      ${[0, 1].map(i => `<g transform="translate(${266 + i * 18} ${96 - i * 6})">${ycross(0, 0, 0.8)}</g>`).join('')}
      ${ok(237, 156, 11)}${T(237, 190, 'すてる ところが ない', 'tx-s')}`,
  };

  F['zpm-sl'] = {
    alt: 'スンドバックの エス・エルきかい（くずの でない きかい）。ワイの じの はりがねから はを きりだして くぼみを うつ。さいしょの 1ねんで 1にちに すうひゃくフィート つくった',
    box: '0 0 320 210',
    svg: `<rect x="40" y="60" width="150" height="100" rx="8" style="fill:${C.gray};stroke:${C.grayD};stroke-width:1.4"/>
      <circle cx="80" cy="96" r="18" style="fill:#fff;stroke:${C.grayD}"/><circle cx="140" cy="96" r="18" style="fill:#fff;stroke:${C.grayD}"/>
      <path d="M10 130H40" style="stroke:${C.metalD};stroke-width:5"/>
      ${closed(250, 40, 190, { s: 0.7, p: 5, tapeW: 10, tapeIn: 18 })}
      ${arrow(190, 120, 222, 120, C.ink, 2)}
      ${T(115, 186, 'エス・エル（くずが でない）', 'tx-s')}${T(115, 46, 'はりがね → は', 'tx-s')}${T(250, 30, '1にち すうひゃくフィート', 'tx-s')}`,
  };

  F['zpm-coil'] = {
    alt: 'コイルファスナーは、じゅしの せんを らせんに まいて はに する。1つずつ きりわけない',
    box: '0 0 320 200',
    svg: `<circle cx="60" cy="100" r="40" style="fill:${C.pale};stroke:${C.L};stroke-width:2"/><circle cx="60" cy="100" r="12" style="fill:#fff;stroke:${C.L}"/>
      <path d="M100 100H130" style="stroke:${C.L};stroke-width:3"/>
      <path d="M130 100${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `c6 -26 14 -26 14 0`).join('')}" style="fill:none;stroke:${C.L};stroke-width:3"/>
      ${T(60, 168, 'じゅしの せん', 'tx-s')}${T(200, 60, 'らせんに まく', 'tx')}${T(200, 150, '1ぽんで つながる', 'tx-s')}`,
  };

  F['zpm-inject'] = {
    alt: 'ビスロンは、とかした じゅしを テープの ふちに いれて、かたの なかで はの かたちに かためる',
    box: '0 0 320 210',
    svg: `<path d="M140 20h40v40l-12 14h-16l-12-14z" style="fill:${C.gray};stroke:${C.grayD};stroke-width:1.4"/>
      <path d="M160 74V96" style="stroke:${C.R};stroke-width:6"/>
      <rect x="40" y="96" width="240" height="44" rx="6" style="fill:${C.slL};stroke:${C.grayD};stroke-width:1.4"/>
      <path d="M40 150H280" style="stroke:${C.tape};stroke-width:14"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${64 + i * 36}" y="110" width="22" height="34" rx="8" style="fill:${C.R};stroke:${C.RD}"/>`).join('')}
      ${T(230, 40, 'とかした じゅし', 'tx-s')}${T(160, 184, 'かたの なかで はの かたちに', 'tx-s')}${T(160, 202, 'テープの ふちに つく', 'tx-s')}`,
  };

  F['zpm-slider-machine'] = {
    alt: 'スライダーづくり。てさぎょうでは 1にちに 300こだった。1953ねんの きかいでは 1ぷんに 500こ',
    box: '0 0 320 210',
    svg: `${panel(10, 10, 145, 190)}${panel(165, 10, 145, 190)}
      ${person(82, 140, 0.9)}
      ${slider(126, 110, 0.4, { tab: false })}
      ${T(82, 36, 'てで', 'tx')}${T(82, 172, '1にち 300こ', 'tx')}
      <rect x="186" y="60" width="102" height="64" rx="6" style="fill:${C.gray};stroke:${C.grayD}"/>
      ${[0, 1, 2, 3].map(i => slider(200 + i * 26, 132, 0.3, { tab: false })).join('')}
      ${T(237, 36, '1953ねん', 'tx')}${T(237, 172, '1ぷん 500こ', 'tx')}`,
  };

  F['zpm-integrated'] = {
    alt: 'ざいりょうから せいひんまで じぶんで つくる。どうを のばす こうじょう、テープを おる こうじょう、ファスナーを つくる きかいまで',
    box: '0 0 320 210',
    svg: `${tag(14, 30, 92, 34, 'どうの ごうきん')}${tag(114, 30, 92, 34, 'テープ')}${tag(214, 30, 92, 34, 'きかい')}
      <path d="M60 64V92M160 64V92M260 64V92M60 92H260M160 92V114" style="fill:none;stroke:${C.grayD};stroke-width:2"/>
      ${arrow(160, 100, 160, 120, C.ink, 2)}
      ${closed(160, 124, 196, { s: 0.7, p: 5, tapeW: 10, tapeIn: 18 })}
      ${T(60, 84, '1949ねん', 'tx-s')}${T(160, 84, '1949ねん', 'tx-s')}
      ${T(250, 160, 'ひとつの ながれ', 'tx-s')}`,
  };

  F['zpm-look'] = {
    alt: 'きんぞくの ファスナーと コイルの ファスナーを ならべて くらべる。きんぞくは おなじ かたちの はが 1つずつ、コイルは 1ぽんの せんが つながる',
    box: '0 0 320 220',
    svg: `${panel(8, 10, 148, 200)}${panel(164, 10, 148, 200)}
      ${closed(82, 40, 170, { s: 0.9, p: 6.5, tapeW: 13, tapeIn: 22 })}
      <path d="M220 40V170M254 40V170" style="stroke:${C.tape};stroke-width:12"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(i => `<path d="M224 ${44 + i * 10}q20 -4 20 2q-2 4 -20 4" style="fill:none;stroke:${C.L};stroke-width:2"/><path d="M250 ${49 + i * 10}q-20 -4 -20 2q2 4 20 4" style="fill:none;stroke:${C.R};stroke-width:2"/>`).join('')}
      ${T(82, 30, 'きんぞく', 'tx')}${T(237, 30, 'コイル', 'tx')}
      ${T(82, 196, '1つずつ？', 'tx-s')}${T(237, 196, 'つながる？', 'tx-s')}`,
  };

  // ======================= れきし =======================
  const boot = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0h40v70q0 6 6 9l34 12q10 4 10 14v5H-6q-6 0-6-6V8q0-8 12-8z" style="fill:${C.boot};stroke:#3a332c;stroke-width:1.4;stroke-linejoin:round"/></g>`;
  F['zipper-history'] = {
    alt: 'ひもや かぎを 1つずつ とめる くつから、ファスナーで いちどに しめる くつへ',
    box: '0 0 320 200',
    svg: `${boot(40, 40, 1)}
      ${[0, 1, 2, 3, 4].map(i => `<path d="M40 ${52 + i * 12}l12 6M52 ${52 + i * 12}l-12 6" style="stroke:#e8e2cf;stroke-width:2"/>`).join('')}
      ${arrow(150, 100, 190, 100, C.ink, 2.4)}
      ${boot(214, 40, 1)}
      <path d="M232 44V130" style="stroke:${C.metal};stroke-width:4;stroke-dasharray:2 2"/>
      ${T(80, 176, '1つずつ', 'tx')}${T(254, 176, 'いちどに', 'tx')}`,
  };

  F['zph-before'] = {
    alt: 'ファスナーの ない ころ。くつの ひもを むすんだり、ボタンや かぎを 1つずつ とめたり して いた',
    box: '0 0 320 200',
    svg: `${[0, 1, 2].map(i => panel(8 + i * 103, 10, 98, 180)).join('')}
      ${boot(36, 40, 0.6)}${[0, 1, 2, 3].map(i => `<path d="M36 ${46 + i * 8}l8 4M44 ${46 + i * 8}l-8 4" style="stroke:#e8e2cf;stroke-width:1.6"/>`).join('')}
      ${[0, 1, 2, 3].map(i => `<circle cx="160" cy="${50 + i * 26}" r="8" style="fill:#e8e2cf;stroke:${C.metalD}"/><circle cx="157" cy="${48 + i * 26}" r="1.5" style="fill:${C.metalD}"/><circle cx="163" cy="${52 + i * 26}" r="1.5" style="fill:${C.metalD}"/>`).join('')}
      ${hookEye(263, 44, 5)}
      ${T(57, 170, 'ひも', 'tx')}${T(160, 170, 'ボタン', 'tx')}${T(263, 170, 'かぎ', 'tx')}`,
  };

  F['zph-howe'] = {
    alt: '1851ねんの ハウの とっきょ。ふくの りょうはしの ぼうの うえを、ひもで つながった とめがねが すべって、とじたり ひらいたり する。かみあう はは まだ ない',
    box: '0 0 320 210',
    svg: `<path d="M70 30V180M150 30V180" style="stroke:${C.tape};stroke-width:16"/>
      <path d="M80 30V180M140 30V180" style="stroke:${C.metalD};stroke-width:4"/>
      ${[0, 1, 2, 3, 4].map(i => `<rect x="74" y="${46 + i * 28}" width="14" height="12" rx="3" style="fill:none;stroke:${C.R};stroke-width:2.4"/><rect x="132" y="${46 + i * 28}" width="14" height="12" rx="3" style="fill:none;stroke:${C.R};stroke-width:2.4"/>`).join('')}
      <path d="M88 52L132 80M88 80L132 108M88 108L132 136M88 136L132 164" style="stroke:${C.L};stroke-width:2"/>
      ${T(240, 60, '1851ねん', 'tx-b')}${T(240, 92, 'ハウ', 'tx')}${T(240, 124, 'ひもで つないだ', 'tx-s')}${T(240, 142, 'とめがねが すべる', 'tx-s')}`,
  };

  F['zph-guide'] = {
    alt: 'ジャドソンの とっきょの うごく あんない。まえの くちは 2つの みちに わかれ、うしろで 1つの みちに あわさる。いまの スライダーの せんぞ',
    box: '0 0 320 210',
    svg: `<path d="M80 30L240 30L210 180L110 180Z" style="fill:${C.sl};stroke:${C.slD};stroke-width:1.4;stroke-linejoin:round"/>
      <path d="M110 30Q140 120 160 180M210 30Q180 120 160 180" style="fill:none;stroke:#f4f3ee;stroke-width:20;stroke-linecap:round"/>
      <path d="M160 40L176 80L160 110L144 80Z" style="fill:${C.pil};stroke:#5f5591"/>
      ${arrow(110, 14, 130, 60, C.L, 2.2)}${arrow(210, 14, 190, 60, C.R, 2.2)}${arrow(160, 160, 160, 204, C.ink, 2.2)}
      ${T(40, 60, '2つの', 'tx-s')}${T(40, 76, 'みち', 'tx-s')}${T(270, 160, '1つに', 'tx-s')}${T(270, 176, 'あわさる', 'tx-s')}`,
  };

  F['zph-1891-1893'] = {
    alt: 'ジャドソンの とっきょ。1891ねんに だして、1893ねんに みとめられた。どちらの としも まちがいでは ない',
    box: '0 0 320 180',
    svg: `<path d="M30 90H290" style="stroke:${C.grayD};stroke-width:2"/>
      <circle cx="80" cy="90" r="8" style="fill:${C.L}"/><circle cx="240" cy="90" r="8" style="fill:${C.R}"/>
      ${T(80, 62, '1891ねん', 'tx-b')}${T(80, 124, 'とっきょを だす', 'tx-s')}
      ${T(240, 62, '1893ねん', 'tx-b')}${T(240, 124, 'みとめられる', 'tx-s')}${T(240, 142, 'ばんぱくに だす', 'tx-s')}
      ${arrow(96, 90, 222, 90, C.ink, 2)}`,
  };

  F['zph-europe'] = {
    alt: '1911ねん、ヨーロッパでも にた とめぐの とっきょが とられたが、つくられる ことは なかったらしい',
    box: '0 0 320 180',
    svg: `<rect x="40" y="30" width="110" height="130" rx="6" style="fill:${C.paper};stroke:${C.grayD}"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M56 ${54 + i * 16}H134" style="stroke:${C.gray};stroke-width:3"/>`).join('')}
      ${T(95, 22, 'とっきょ', 'tx-s')}
      ${T(230, 60, '1911ねん', 'tx-b')}${T(230, 92, 'ヨーロッパ', 'tx')}
      ${T(230, 124, 'つくられなかった', 'tx-s')}${T(230, 140, 'らしい', 'tx-s')}`,
  };

  F['zph-per-inch'] = {
    alt: 'スンドバックは、とめぐの かずを 1インチ（やく 2.5センチ）に 4つから 10に ふやして、ちいさな はに した',
    box: '0 0 320 232',
    svg: `${panel(10, 10, 145, 190)}${panel(165, 10, 145, 190)}
      <path d="M40 50H60M40 150H60" style="stroke:${C.tab};stroke-width:2"/><path d="M50 50V150" style="stroke:${C.tab};stroke-width:2"/>
      ${[0, 1, 2, 3].map(i => `<rect x="70" y="${52 + i * 25}" width="50" height="20" rx="4" style="fill:${C.metal};stroke:${C.metalD}"/>`).join('')}
      <path d="M195 50H215M195 150H215" style="stroke:${C.tab};stroke-width:2"/><path d="M205 50V150" style="stroke:${C.tab};stroke-width:2"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<rect x="${226 + (i % 2) * 14}" y="${51 + i * 10}" width="40" height="8" rx="2" style="fill:${C.metal};stroke:${C.metalD}"/>`).join('')}
      ${T(82, 34, '4つ', 'tx-b')}${T(237, 34, '10', 'tx-b')}
      ${T(160, 222, '1インチ（やく 2.5センチ）に', 'tx-s')}`,
  };

  F['zph-boots'] = {
    alt: '1917ねん かいぐんの ひこうふく、1923ねん ゴムの ながぐつと ジッパーと いう なまえ、1920ねんだいの おわりから ふくに',
    box: '0 0 320 210',
    svg: `${[0, 1, 2].map(i => panel(8 + i * 103, 10, 98, 190)).join('')}
      <path d="M38 50h38l10 22-8 4-6-12v64h-12l-3-36-3 36h-12v-64l-6 12-8-4z" style="fill:#8f8873;stroke:#5f5a4a;stroke-width:1.2;stroke-linejoin:round"/>
      ${boot(142, 50, 0.6)}<path d="M150 52V100" style="stroke:${C.metal};stroke-width:3;stroke-dasharray:2 2"/>
      <path d="M240 50h46l10 90h-66z" style="fill:${C.pink || '#e3aab2'};stroke:#b97f88;stroke-width:1.2"/><path d="M263 54V134" style="stroke:${C.metalD};stroke-width:3;stroke-dasharray:2 2"/>
      ${T(57, 30, '1917', 'tx')}${T(160, 30, '1923', 'tx')}${T(263, 30, '1920ねんだい', 'tx-s')}
      ${T(57, 170, 'ひこうふく', 'tx-s')}${T(160, 170, 'ながぐつ', 'tx-s')}${T(160, 188, '「ジッパー」', 'tx-s')}${T(263, 170, 'ふくに', 'tx-s')}`,
  };

  F['zph-people'] = {
    alt: 'すこしずつ いまの かたちに した ひとたち。ハウ、ジャドソン、スンドバック、グッドリッチしゃ、よしだただお',
    box: '0 0 320 250',
    svg: (() => {
      const rows = [['1851', 'ハウ', 'すべる とめがね'], ['1891', 'ジャドソン', 'うごく あんない'], ['1913〜', 'スンドバック', 'ちいさな は'], ['1923', 'グッドリッチしゃ', '「ジッパー」'], ['1934〜', 'よしだ ただお', 'きかいで つくる']];
      return rows.map((r, i) => {
        const y = 14 + i * 46;
        return `${panel(10, y, 300, 40)}${T(54, y + 25, r[0], 'tx')}${T(150, y + 25, r[1], 'tx')}${T(300, y + 25, r[2], 'tx-s', 'end')}`;
      }).join('');
    })(),
  };

  F['zph-gamaguchi'] = {
    alt: '1917ねん、がいこくから かえった しんしが ファスナーつきの さいふを おみやげに もちかえった。1927ねん ひろしまで チャックじるしの さいふが つくられた',
    box: '0 0 320 210',
    svg: `${panel(10, 10, 145, 190)}${panel(165, 10, 145, 190)}
      ${person(60, 140, 0.9, '#5a5048')}
      <rect x="90" y="96" width="50" height="34" rx="6" style="fill:#b0835a;stroke:#7d5a3a"/><path d="M94 104H136" style="stroke:${C.metalD};stroke-width:3;stroke-dasharray:2 2"/>
      ${T(82, 34, '1917ねん', 'tx')}${T(82, 186, 'おみやげの さいふ', 'tx-s')}
      <rect x="196" y="80" width="84" height="56" rx="8" style="fill:#c9634e;stroke:#9c4636"/><path d="M204 92H272" style="stroke:${C.metal};stroke-width:4;stroke-dasharray:2 2"/>
      ${T(238, 120, 'チャック', 'tx-w')}
      ${T(237, 34, '1927ねん', 'tx')}${T(237, 186, 'ひろしまで つくる', 'tx-s')}`,
  };

  F['zph-hand'] = {
    alt: 'てさぎょうの ファスナーづくり。1938ねんの こうじょうでも、1にちに 80から 100ぽんしか つくれなかった',
    box: '0 0 320 210',
    svg: `${person(70, 150, 1.1)}
      <rect x="20" y="150" width="140" height="10" rx="3" style="fill:#b0835a"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${190 + i * 14} 40V160" style="stroke:${C.tape};stroke-width:6"/><path d="M${190 + i * 14} 44V156" style="stroke:${C.metalD};stroke-width:2;stroke-dasharray:2 2"/>`).join('')}
      ${T(240, 184, '1にち 80〜100ぽん', 'tx')}${T(80, 190, 'てで くみたてる', 'tx-s')}`,
  };

  F['zph-price'] = {
    alt: '1947ねん、よしだは 1ぽん 9セントで うると いったが、アメリカの かいつけにんは アメリカせいを 7セント40で うれると いった',
    box: '0 0 320 200',
    svg: `${panel(10, 10, 145, 180)}${panel(165, 10, 145, 180)}
      ${coin(82, 96, 34, '9セント')}${T(82, 36, 'よしだ', 'tx')}${T(82, 168, 'にほんせい', 'tx-s')}
      ${coin(237, 96, 34, '7セント40')}${T(237, 36, 'かいつけにん', 'tx')}${T(237, 168, 'アメリカせい', 'tx-s')}`,
  };

  F['zph-machine'] = {
    alt: '1950ねん、アメリカの チェーンマシンが 4だい とどいた。はを テープに つけて ファスナーの おびを つくる きかい',
    box: '0 0 320 210',
    svg: `${[0, 1, 2, 3].map(i => `<rect x="${16 + i * 76}" y="70" width="64" height="70" rx="6" style="fill:${C.gray};stroke:${C.grayD};stroke-width:1.4"/><circle cx="${48 + i * 76}" cy="96" r="12" style="fill:#fff;stroke:${C.grayD}"/><path d="M${48 + i * 76} 140V170" style="stroke:${C.tape};stroke-width:8"/><path d="M${48 + i * 76} 142V170" style="stroke:${C.metalD};stroke-width:2;stroke-dasharray:2 2"/>`).join('')}
      ${T(160, 40, '1950ねん 4だい', 'tx-b')}${T(160, 196, 'はを テープに つける きかい', 'tx-s')}`,
  };

  F['zph-cm6'] = {
    alt: 'ワイケイケイが じぶんで つくった きかい。1959ねん シーエムスリー、1964ねん シーエムシックス。シーエムシックスは 2011ねんに きかいいさんに えらばれた',
    box: '0 0 320 210',
    svg: `<rect x="40" y="50" width="150" height="110" rx="8" style="fill:${C.gray};stroke:${C.grayD};stroke-width:1.4"/>
      <circle cx="90" cy="96" r="20" style="fill:#fff;stroke:${C.grayD}"/><rect x="130" y="80" width="40" height="50" rx="4" style="fill:${C.slL};stroke:${C.grayD}"/>
      ${T(115, 186, 'シーエム6（1964ねん）', 'tx-s')}
      <path d="M250 50l10 20h22l-18 13 7 22-21-13-21 13 7-22-18-13h22z" style="fill:#e5b844;stroke:#a88424"/>
      ${T(250, 140, '2011ねん', 'tx')}${T(250, 160, 'きかいいさん', 'tx')}`,
  };

  F['zph-timeline'] = window.AHA_TIMELINE([
    { y: '1851', t: 'ハウの すべる とめがね' },
    { y: '1891', t: 'ジャドソンが とっきょを だす', t2: '1893ねんに みとめられる' },
    { y: '1914', t: 'かぎなしの「フックレス2ごう」', c: 'blue' },
    { y: '1917', t: 'かいぐんの ひこうふくに' },
    { y: '1923', t: '「ジッパー」と いう なまえ' },
    { y: '1927', t: 'ひろしまで「チャックじるし」', c: 'red' },
    { y: '1934', t: 'よしだ ただおが 3にんで はじめる', c: 'red' },
    { y: '1950', t: 'アメリカの きかい 4だい', c: 'red' },
    { y: '1964', t: 'じぶんで つくった シーエム6', c: 'red' },
  ], 'ファスナーの ねんぴょう。1851ねん ハウ、1891ねん ジャドソンが とっきょを だし 1893ねんに みとめられる、1914ねん かぎなしの フックレス2ごう、1917ねん ひこうふく、1923ねん ジッパーと いう なまえ、1927ねん ひろしまで チャックじるし、1934ねん よしだただおが はじめる、1950ねん アメリカの きかい 4だい、1964ねん シーエム6');

  F['zph-look'] = {
    alt: 'いえの くつや かばんや うわぎで、しめるのに ひも・ボタン・かぎ・ファスナーの どれを つかって いるか かぞえる',
    box: '0 0 320 210',
    svg: `${[['ひも', 0], ['ボタン', 1], ['かぎ', 2], ['ファスナー', 3]].map(([s, i]) => `${panel(10, 14 + i * 46, 300, 40)}${T(70, 39 + i * 46, s, 'tx')}${[0, 1, 2, 3, 4].map(k => `<rect x="${160 + k * 26}" y="${24 + i * 46}" width="18" height="20" rx="3" style="fill:none;stroke:${C.grayD};stroke-width:1.4"/>`).join('')}`).join('')}
      ${T(160, 204, 'いくつ あるかな', 'tx-s')}`,
  };

  // ======================= ことば =======================
  F['zipper-words'] = {
    alt: 'おなじ ものに 3つの なまえ。ファスナー、チャック、ジッパー',
    box: '0 0 320 200',
    svg: `${zipFront(70, 194, 22, 90, { s: 0.85 })}
      ${tag(150, 30, 150, 34, 'ファスナー')}${tag(150, 82, 150, 34, 'チャック')}${tag(150, 134, 150, 34, 'ジッパー')}`,
  };

  F['zpw-fastener'] = {
    alt: 'ファスナーは えいごの とめぐ。イギリスなどでは スライドファスナー、アメリカでは ジッパー',
    box: '0 0 320 200',
    svg: `${tag(20, 30, 130, 34, 'ファスナー')}${T(85, 84, 'とめぐ', 'tx')}
      ${tag(170, 30, 130, 34, 'スライド')}${T(235, 84, 'すべらせる', 'tx')}
      ${T(85, 140, 'イギリスなど', 'tx-s')}${T(85, 160, 'スライドファスナー', 'tx')}
      ${T(235, 140, 'アメリカ', 'tx-s')}${T(235, 160, 'ジッパー', 'tx')}`,
  };

  F['zpw-jis'] = {
    alt: 'にほんの きかくの なまえは のばす せんの ない スライドファスナ。きかくの なかでは みじかく ファスナと よぶ',
    box: '0 0 320 180',
    svg: `<rect x="40" y="20" width="240" height="130" rx="8" style="fill:${C.paper};stroke:${C.grayD}"/>
      ${T(160, 52, 'ジス エス 3015', 'tx-s')}${T(160, 86, 'スライドファスナ', 'tx-b')}
      <circle cx="252" cy="80" r="14" style="fill:none;stroke:${C.tab};stroke-width:2.4"/>
      ${T(160, 126, 'みじかく「ファスナ」', 'tx')}${T(160, 170, 'さいごの「ー」が ない', 'tx-s')}`,
  };

  F['zpw-zip'] = {
    alt: '1923ねん、ゴムの ながぐつに つけた ファスナーを、しめる ときの ジッと いう おとから ジッパーと なづけた',
    box: '0 0 320 200',
    svg: `${boot(60, 40, 1)}<path d="M78 44V130" style="stroke:${C.metal};stroke-width:4;stroke-dasharray:2 2"/>
      ${arrow(110, 110, 110, 60, C.ink, 2)}
      <text class="tx-b" x="150" y="80" text-anchor="middle">ジッ</text>
      ${T(250, 70, '1923ねん', 'tx-b')}${T(250, 104, 'ながぐつの', 'tx-s')}${T(250, 124, 'なまえ', 'tx-s')}${T(250, 160, '「ジッパー」', 'tx')}`,
  };

  F['zpw-chuck'] = {
    alt: 'チャックは きんちゃくを もじった なまえ。ひもを しぼって くちを とじる きんちゃくぶくろと、チャックじるしの さいふ',
    box: '0 0 320 210',
    svg: `${panel(10, 10, 145, 190)}${panel(165, 10, 145, 190)}
      <path d="M50 80q-14 70 32 90q46-20 32-90z" style="fill:${C.purple || '#8f83bf'};stroke:#5f5591;stroke-width:1.4"/>
      <path d="M52 80q30-14 60 0" style="fill:none;stroke:#e5b844;stroke-width:4"/>
      ${T(82, 40, 'きん「ちゃく」', 'tx')}
      <rect x="196" y="80" width="84" height="56" rx="8" style="fill:#c9634e;stroke:#9c4636"/><path d="M204 92H272" style="stroke:${C.metal};stroke-width:4;stroke-dasharray:2 2"/>
      ${T(238, 120, 'チャック', 'tx-w')}${T(237, 40, '1927ねん', 'tx')}${T(237, 176, 'チャックじるし', 'tx-s')}
      ${arrow(140, 110, 186, 110, C.ink, 2)}`,
  };

  F['zpw-dict'] = {
    alt: 'じしょの チャックには 2つの いみ。きかいで ものを しめつけて とめる どうぐ（えいごの チャック）と、ファスナーの こと',
    box: '0 0 320 210',
    svg: `${panel(10, 10, 145, 190)}${panel(165, 10, 145, 190)}
      <circle cx="82" cy="96" r="40" style="fill:${C.gray};stroke:${C.grayD};stroke-width:1.4"/>
      ${[0, 1, 2].map(i => `<rect x="76" y="58" width="12" height="26" rx="2" transform="rotate(${i * 120} 82 96)" style="fill:${C.grayD}"/>`).join('')}<circle cx="82" cy="96" r="8" style="fill:${C.metal}"/>
      ${T(82, 166, 'しめつける どうぐ', 'tx-s')}${T(82, 184, '（えいごの チャック）', 'tx-s')}
      ${closed(237, 40, 150, { s: 0.8, p: 6, tapeW: 12, tapeIn: 20 })}
      ${T(237, 172, 'ファスナーの こと', 'tx-s')}
      ${T(82, 34, '1', 'tx-b')}${T(237, 34, '2', 'tx-b')}`,
  };

  F['zpw-trademark'] = {
    alt: 'かいしゃの しょうひんの なまえが、みんなの ことばに なった。チャックじるしから チャック、グッドリッチの しょうひょうから ジッパー',
    box: '0 0 320 200',
    svg: `${tag(20, 30, 120, 34, 'チャックじるし')}${arrow(150, 47, 186, 47, C.ink, 2)}${tag(196, 30, 104, 34, 'チャック')}
      ${tag(20, 90, 120, 34, 'グッドリッチ')}${arrow(150, 107, 186, 107, C.ink, 2)}${tag(196, 90, 104, 34, 'ジッパー')}
      ${T(80, 160, 'しょうひんの なまえ', 'tx-s')}${T(248, 160, 'みんなの ことば', 'tx-s')}
      ${T(160, 190, 'ビスロンも ワイケイケイの しょうひょう', 'tx-s')}`,
  };

  F['zpw-mushi'] = {
    alt: 'ファスナーの はは エレメント、また むしとも よぶ。もちては ひきて',
    box: '0 0 320 210',
    svg: `${zipFront(110, 202, 26, 100)}
      ${T(230, 60, 'エレメント', 'tx', 'start')}${T(230, 80, '＝ むし', 'tx', 'start')}${lead(226, 64, 150, 60)}
      ${T(230, 160, 'ひきて', 'tx', 'start')}${lead(226, 156, 118, 140)}`,
  };

  F['zpw-world'] = {
    alt: 'せかいの よびな。アメリカは ジッパー、イギリスなどは スライドファスナー、フランスごは フェルメチュール・ア・グリシェール、ドイツごは ライスフェアシュルース、イタリアごは キウズーレ・ランポ、ちゅうごくごは ラーリェン、ちゅうべいは シェレス・レランパゴス',
    box: '0 0 320 260',
    svg: (() => {
      const rows = [['アメリカ', 'ジッパー'], ['イギリスなど', 'スライドファスナー'], ['フランスご', 'フェルメチュール・ア・グリシェール'], ['ドイツご', 'ライスフェアシュルース'], ['イタリアご', 'キウズーレ・ランポ'], ['ちゅうごくご', 'ラーリェン'], ['ちゅうべい', 'シェレス・レランパゴス']];
      return rows.map((r, i) => `${T(14, 30 + i * 34, r[0], 'tx-s', 'start')}${T(306, 30 + i * 34, r[1], r[1].length > 14 ? 'tx-s' : 'tx', 'end')}<path d="M14 ${40 + i * 34}H306" style="stroke:${C.gray};stroke-width:1"/>`).join('');
    })(),
  };

  F['zpw-lightning'] = {
    alt: 'メキシコなど ちゅうべいでは、ファスナーを いなずまを あらわす シェレス・レランパゴスと よぶ',
    box: '0 0 320 200',
    svg: `<path d="M110 20L70 100H104L80 180L150 80H112L140 20Z" style="fill:#e5b844;stroke:#a88424;stroke-width:1.4;stroke-linejoin:round"/>
      ${T(240, 70, 'ちゅうべい', 'tx')}${T(240, 104, '「いなずま」', 'tx-b')}${T(240, 140, 'シェレス・', 'tx-s')}${T(240, 158, 'レランパゴス', 'tx-s')}`,
  };

  F['zpw-look'] = {
    alt: 'ふくの タグや おみせの ふだに、ファスナー・ジッパー・チャックの どれが かいて あるか みる',
    box: '0 0 320 200',
    svg: `<path d="M30 40h60l20 20v110h-80z" style="fill:${C.paper};stroke:${C.grayD};stroke-width:1.4"/><circle cx="96" cy="58" r="5" style="fill:#fff;stroke:${C.grayD}"/>
      ${T(70, 100, 'ファスナー', 'tx-s')}${T(70, 124, '？', 'tx-b')}
      <rect x="150" y="50" width="150" height="90" rx="6" style="fill:#fff;stroke:${C.grayD};stroke-width:1.4"/>
      ${T(225, 84, 'ジッパー', 'tx')}${T(225, 116, 'チャック', 'tx')}
      ${T(160, 186, 'どの なまえが かいて あるかな', 'tx-s')}`,
  };
})();
