// ファスナー：ひきてを うごかすだけで はが かみあう（trivia/zipper-slider.md）
// テープと はと スライダー → はの でっぱりと へこみ → たがいちがい → いれこ → スライダーの なか（うえと したの いた、まんなかの はしら）
// → ワイの じの みち → みちが せまく なって よせる → ななめの さきが すべって はいる → とおった ところだけ かみあう
// → はしらが わける → まげても はずれない → うえどめ・したどめ → ひきてを はなすと とまる つめ → しゅるい → れきし → みてみよう。
// 色の約束：ひだりの は＝あお、みぎの は＝だいだい、テープ＝うすき、スライダー＝はいいろ、まんなかの はしら＝むらさき、ひきて＝あか、つめ＝みどり、ばね＝きいろ。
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

  // ---------- いちばん うえ ----------
  F['zipper-slider'] = {
    alt: 'まえから みた ファスナー。あかい ひきての ついた スライダーを うえへ ひくと、したでは あおと だいだいの はが たがいちがいに かみあい、うえでは みぎと ひだりに わかれて いる',
    box: '0 0 320 230',
    svg: `${zipFront(130, 222, 30, 110)}
      ${arrow(200, 120, 200, 70, C.ink, 2.4)}${T(250, 98, 'ひっぱると', 'tx')}
      ${T(250, 40, 'わかれて いる', 'tx-s')}${lead(212, 36, 176, 40)}
      ${T(250, 196, 'かみあう', 'tx')}${lead(222, 192, 150, 196)}`,
  };

  F['zp-parts'] = {
    alt: 'ファスナーの ぶひんの なまえ。テープ、テープの ふちに ならぶ は（エレメント）、スライダー、ひきて、うえの はしの うえどめ、したの はしの したどめ',
    box: '0 0 320 260',
    svg: `${zipFront(120, 236, 30, 120, { s: 1 })}
      <rect x="${120 - 52}" y="20" width="8" height="7" rx="1.5" style="fill:${C.metalD}"/><rect x="${120 + 44}" y="20" width="8" height="7" rx="1.5" style="fill:${C.metalD}"/>
      <rect x="95" y="232" width="50" height="10" rx="3" style="fill:${C.metalD}"/>
      ${T(226, 24, 'うえどめ', 'tx-s', 'start')}${lead(222, 20, 174, 23)}
      ${T(226, 66, 'テープ', 'tx-s', 'start')}${lead(222, 62, 186, 62)}
      ${T(226, 92, 'は（エレメント）', 'tx-s', 'start')}${lead(222, 88, 168, 92)}
      ${T(226, 128, 'スライダー', 'tx-s', 'start')}${lead(222, 124, 150, 124)}
      ${T(226, 162, 'ひきて', 'tx-s', 'start')}${lead(222, 158, 128, 158)}
      ${T(226, 240, 'したどめ', 'tx-s', 'start')}${lead(222, 237, 146, 237)}`,
  };

  F['zp-element'] = {
    alt: 'ひとつの はを おおきく した え。ひだりは まえから みた かたちで、ねもとが テープの ふちを はさんで いる。みぎは よこから きった かたちで、うらがわが ぽこっと でっぱり、おもてがわが おなじ かたちに へこんで いる',
    box: '0 0 320 200',
    svg: `${panel(10, 10, 145, 180)}${panel(165, 10, 145, 180)}
      ${T(82, 30, 'まえから', 'tx-s')}${T(237, 30, 'よこから きると', 'tx-s')}
      <rect x="22" y="70" width="34" height="70" style="fill:${C.tape}"/><rect x="48" y="70" width="10" height="70" rx="5" style="fill:${C.tapeD}"/>
      <g transform="translate(110 105)">${el('L', 4)}</g>
      ${T(54, 168, 'テープを はさむ', 'tx-s')}${lead(50, 156, 54, 128)}
      ${T(118, 168, 'あたま', 'tx-s')}${lead(116, 156, 118, 118)}
      <path d="M180 96H226Q248 122 270 96H296V112H270Q248 138 226 112H180Z" style="fill:${C.L};stroke:${C.LD};stroke-width:1.4;stroke-linejoin:round"/>
      <rect x="180" y="96" width="22" height="16" style="fill:${C.LD}"/>
      ${T(248, 70, 'へこみ', 'tx-s')}${lead(248, 74, 248, 104)}
      ${T(248, 156, 'でっぱり', 'tx-s')}${lead(248, 144, 248, 126)}
      ${T(237, 182, 'どの はも おなじ かたち', 'tx-s')}`,
  };

  F['zp-stagger'] = {
    alt: 'かみあった ファスナーを ちかくで みた え。ひだりの あおい はと みぎの だいだいの はが、ひとつずつ たがいちがいに ならんで、あたまが まんなかで まざりあって いる',
    box: '0 0 320 200',
    svg: `<g transform="translate(0 0)">${chain(vert(120, 196), () => 0, 20, { s: 2.2, p: 8.6 })}</g>
      ${T(250, 50, 'ひだり', 'tx-s')}${T(250, 68, 'みぎ', 'tx-s')}<rect x="270" y="41" width="14" height="10" rx="2" style="fill:${C.L}"/><rect x="270" y="59" width="14" height="10" rx="2" style="fill:${C.R}"/>
      ${T(250, 120, 'ひとつずつ', 'tx')}${T(250, 142, 'たがいちがい', 'tx')}`,
  };

  // よこから みた はの くみ（いれこ）。x：まんなか、y：いちばん うえの は。
  const sideStack = (x, y, n, o = {}) => {
    const pitch = o.pitch || 14;
    let out = '';
    for (let i = n - 1; i >= 0; i--) {
      const L = i % 2 === 0, c = L ? C.L : C.R, d = L ? C.LD : C.RD, yy = y + i * pitch;
      const x0 = L ? x - 96 : x - 22, x1 = L ? x + 22 : x + 96;
      // うえに へこみ、したに でっぱり（まんなか ±14）
      const body = `M${x0} ${yy}H${x - 14}Q${x} ${yy + 9} ${x + 14} ${yy}H${x1}V${yy + 9}H${x + 14}Q${x} ${yy + 18} ${x - 14} ${yy + 9}H${x0}Z`;
      out += `<path d="${body}" style="fill:${c};stroke:${d};stroke-width:1.3;stroke-linejoin:round"/>`;
    }
    return out;
  };
  F['zp-nest'] = {
    alt: 'よこから みた はの ならび。あおと だいだいの はが かわりばんこに かさなり、うえの はの したの でっぱりが、すぐ したの はの へこみに すっぽり はいって いる',
    box: '0 0 320 210',
    svg: `${sideStack(130, 40, 9)}
      ${T(150, 26, 'カップを かさねたみたいに いれこ', 'tx-s')}
      ${T(278, 92, 'でっぱりが', 'tx-s')}${T(278, 108, 'となりの', 'tx-s')}${T(278, 124, 'へこみに', 'tx-s')}${lead(244, 104, 140, 104)}
      ${T(50, 196, 'ひだりの は', 'tx-s')}${T(200, 196, 'みぎの は', 'tx-s')}`,
  };

  F['zp-slider-inside'] = {
    alt: 'スライダーの なかみ。うえの いたを とると、うえと したの いたを まんなかの むらさきの はしら（あんないちゅう）が つないで いて、はしらの みぎと ひだりに はの とおる みちが ある。ひきては うえの いたに ついて いる',
    box: '0 0 320 256',
    svg: `${panel(10, 10, 140, 236)}
      ${T(80, 32, 'まえから', 'tx-s')}
      ${slider(80, 60, 1.6)}
      ${T(80, 226, 'ひきては うえの いたに', 'tx-s')}
      ${cut(232, 52, { s: 1.15, h: 150, dT: 18, extra: 20, above: 10 })}
      ${T(232, 26, 'うえの いたを とると', 'tx-s')}
      ${T(298, 112, 'はしら', 'tx-s')}${lead(290, 100, 242, 74)}
      ${T(232, 246, 'まんなかに はしら', 'tx-s')}`,
  };

  F['zp-y-in'] = {
    alt: 'スライダーの なかを おおきく した え。うえの みぎと ひだりの くち（かたぐち）から、あおい はと だいだいの はが 1れつずつ はいり、むらさきの はしらの りょうがわを とおって、したの 1ぽんの みちで であう。みちは ワイの じの かたち',
    box: '0 0 320 286',
    svg: `${cut(150, 50, { s: 1.6, h: 170, dT: 16, extra: 26 })}
      ${T(36, 30, 'かたぐち', 'tx-s')}${T(264, 30, 'かたぐち', 'tx-s')}
      ${arrow(70, 20, 96, 54, C.L, 2.4)}${arrow(230, 20, 204, 54, C.R, 2.4)}
      ${T(276, 236, 'うしろの くち', 'tx-s')}${lead(240, 232, 190, 222)}
      ${T(150, 280, 'みちは ワイの じ', 'tx')}`,
  };

  F['zp-y-merge'] = {
    alt: 'スライダーの なかで、みちが したへ いくほど せまく なり、ななめの かべに おされて みぎと ひだりの はが まんなかへ よって いく。やじるしで よせる むきを しめす',
    box: '0 0 320 286',
    svg: `${cut(150, 40, { s: 1.6, h: 190, dT: 16, extra: 24 })}
      ${arrow(46, 120, 78, 150, C.ink, 2.4)}${arrow(254, 120, 222, 150, C.ink, 2.4)}
      ${T(40, 92, 'ななめの', 'tx-s')}${T(40, 108, 'かべが', 'tx-s')}${T(262, 92, 'よせる', 'tx-s')}
      ${T(150, 280, 'せまく なる みちで まんなかへ', 'tx')}`,
  };

  F['zp-ride'] = {
    alt: 'よこから みた はが はいる ところ。うえの えでは、あたらしい はが ななめに かたむいて、さきの ななめの ところで したの はの うえを すべって いる。したの えでは、でっぱりが へこみに すっぽり はいって いる',
    box: '0 0 320 300',
    svg: `${panel(10, 10, 300, 136)}${panel(10, 154, 300, 136)}
      ${sideStack(130, 86, 3)}
      <g transform="rotate(-14 150 72)"><path d="M150 60H116Q130 69 144 60H226V69H144Q130 78 116 69H150Z" style="fill:${C.R};stroke:${C.RD};stroke-width:1.3;stroke-linejoin:round"/></g>
      ${arrow(184, 30, 160, 52, C.ink, 2.2)}
      ${T(268, 60, 'ななめの', 'tx-s')}${T(268, 78, 'さきが', 'tx-s')}${T(268, 96, 'すべって のる', 'tx-s')}
      ${sideStack(130, 208, 4)}
      ${ok(272, 196)}${T(272, 236, 'すっぽり', 'tx-s')}${T(272, 254, 'はいった', 'tx-s')}`,
  };

  F['zp-close'] = {
    alt: 'スライダーを うえへ ひく え。スライダーの したの くちから でた ところは、はが かみあった 1ぽんの れつ。まだ とおって いない うえの ほうは、みぎと ひだりに わかれた まま',
    box: '0 0 320 250',
    svg: `${zipFront(120, 244, 33, 128)}
      ${arrow(196, 140, 196, 96, C.ink, 2.4)}${T(250, 124, 'うえへ', 'tx')}
      ${T(250, 44, 'まだ', 'tx-s')}${T(250, 60, 'わかれて いる', 'tx-s')}${lead(214, 52, 166, 52)}
      ${T(250, 206, 'とおった ところだけ', 'tx-s')}${T(250, 222, 'かみあう', 'tx-s')}${lead(206, 214, 140, 214)}`,
  };

  F['zp-open'] = {
    alt: 'スライダーを したへ ひいて ひらく え。かみあった はの れつが むらさきの はしらに あたり、みぎと ひだりの かたぐちへ わかれて でて いく',
    box: '0 0 320 286',
    svg: `${cut(150, 50, { s: 1.6, h: 170, dT: 16, extra: 26, shift: 3 })}
      ${arrow(290, 120, 290, 180, C.ink, 2.4)}${T(290, 106, 'したへ', 'tx-s')}
      ${arrow(124, 64, 92, 26, C.L, 2.4)}${arrow(176, 64, 208, 26, C.R, 2.4)}
      ${T(46, 140, 'はしらが', 'tx-s')}${T(46, 156, 'わける', 'tx-s')}${lead(70, 148, 140, 80)}
      ${T(150, 280, 'みぎと ひだりの くちへ', 'tx')}`,
  };

  F['zp-bend'] = {
    alt: 'かみあった ファスナーを ゆみの ように まげた え。はは かみあった まま すこしずつ かたむいて いて、はずれて いない',
    box: '0 0 320 200',
    svg: (() => {
      const cx = 160, cy = 250, r = 170;
      const P = s => { const a = -Math.PI / 2 - 0.9 + s / r; return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a), tx: -Math.sin(a), ty: Math.cos(a) }; };
      return `${chain(P, () => 0, 44, { s: 1.4, p: 7 })}
        ${ok(160, 150)}${T(160, 182, 'まげても はずれない', 'tx')}`;
    })(),
  };

  F['zp-stops'] = {
    alt: 'ファスナーの りょうはし。うえの はしには みぎと ひだりの テープに ちいさな うえどめが あって、スライダーが ぬけない。したの はしの したどめは みぎと ひだりを つないで いて、スライダーを いちばん したまで さげても、ばらばらに ならない',
    box: '0 0 320 230',
    svg: `${panel(10, 10, 145, 210)}${panel(165, 10, 145, 210)}
      ${T(82, 30, 'うえの はし', 'tx-s')}${T(237, 30, 'したの はし', 'tx-s')}
      ${zipFront(82, 186, 15, 106, { k: 0 })}
      <rect x="54" y="68" width="9" height="9" rx="2" style="fill:${C.metalD}"/><rect x="101" y="68" width="9" height="9" rx="2" style="fill:${C.metalD}"/>
      ${arrow(130, 96, 130, 72, C.ink, 2)}
      ${T(82, 206, 'うえどめで とまる', 'tx-s')}
      ${zipFront(237, 184, 17, 46, { k: 0.26 })}
      <rect x="206" y="176" width="62" height="12" rx="3" style="fill:${C.metalD}"/>
      ${T(237, 206, 'したどめで つながる', 'tx-s')}`,
  };

  // よこから みた スライダーと つめ。lock：つめが はの あいだに はいって いる
  const lockSide = (x, y, lock) => {
    let out = '';
    for (let i = 0; i < 12; i++) {
      const L = i % 2 === 0;
      out += `<rect x="${x + i * 11}" y="${y}" width="7" height="16" rx="2" style="fill:${L ? C.L : C.R};stroke:${L ? C.LD : C.RD};stroke-width:1"/>`;
    }
    out += `<rect x="${x - 8}" y="${y + 6}" width="${12 * 11 + 8}" height="4" style="fill:${C.tapeD}"/>`;
    // スライダーの からだ（うえと したの いた）
    const bx = x + 26, bw = 80;
    out += `<rect x="${bx}" y="${y - 12}" width="${bw}" height="8" rx="2" style="fill:${C.sl};stroke:${C.slD};stroke-width:1.2"/>`;
    out += `<rect x="${bx}" y="${y + 20}" width="${bw}" height="8" rx="2" style="fill:${C.sl};stroke:${C.slD};stroke-width:1.2"/>`;
    out += `<rect x="${bx + bw - 6}" y="${y - 12}" width="6" height="40" style="fill:${C.sl};stroke:${C.slD};stroke-width:1.2"/>`;
    // つめ（ききの あいだ：x+5*11+7 〜 x+6*11）
    const gx = x + 5 * 11 + 7 + 2;
    const cy = lock ? y + 12 : y - 6;
    out += `<path d="M${gx - 3} ${cy - 18}H${gx + 3}V${cy - 4}L${gx} ${cy}L${gx - 3} ${cy - 4}Z" style="fill:${C.claw};stroke:#1f6346;stroke-width:1"/>`;
    // ばね
    const sy = lock ? y - 24 : y - 34;
    out += `<path d="M${bx + 8} ${y - 14}Q${gx} ${sy - 6} ${bx + bw - 10} ${y - 14}" style="fill:none;stroke:${C.spring};stroke-width:3.2;stroke-linecap:round"/>`;
    out += `<path d="M${gx} ${sy - 1}V${cy - 18}" style="stroke:${C.claw};stroke-width:2"/>`;
    // ひきて
    if (lock) out += `<rect x="${bx + 2}" y="${y - 32}" width="${bw - 4}" height="8" rx="4" style="fill:${C.tab};stroke:#9c4636;stroke-width:1"/>`;
    else out += `<g transform="rotate(-24 ${bx + 8} ${y - 34})"><rect x="${bx + 2}" y="${y - 40}" width="${bw - 4}" height="8" rx="4" style="fill:${C.tab};stroke:#9c4636;stroke-width:1"/></g>`;
    return out;
  };
  F['zp-autolock'] = {
    alt: 'よこから みた スライダーの なか。ひだりの えは ひきてを はなした ところで、きいろい ばねが みどりの つめを おして、つめが はと はの あいだに はいり、スライダーが とまる。みぎの えは ひきてを ひきあげた ところで、ばねが もちあがり、つめが ぬけて うごかせる',
    box: '0 0 320 250',
    svg: `${panel(10, 10, 300, 112)}${panel(10, 128, 300, 112)}
      ${lockSide(30, 70, true)}${T(250, 40, 'ひきてを はなす', 'tx-s')}${T(250, 58, '→ つめが はいる', 'tx-s')}${no(260, 86)}${T(260, 112, 'うごかない', 'tx-s')}
      ${lockSide(30, 192, false)}${T(250, 158, 'ひきてを ひく', 'tx-s')}${T(250, 176, '→ つめが ぬける', 'tx-s')}${ok(260, 206)}${T(260, 232, 'うごく', 'tx-s')}
      ${T(40, 34, 'ばね', 'tx-s')}${lead(52, 36, 70, 52)}${T(46, 112, 'つめ', 'tx-s')}${lead(56, 106, 92, 84)}`,
  };

  F['zp-types'] = {
    alt: 'ファスナーの はの 3つの しゅるい。きんいろの きんぞくの は、ナイロンの せんを らせんに まいた コイル、1つずつ かたちを つくった プラスチックの は',
    box: '0 0 320 220',
    svg: (() => {
      const metal = (cx) => {
        let o = `<path d="M${cx - 30} 40V180M${cx + 30} 40V180" style="stroke:${C.tape};stroke-width:16"/>`;
        for (let i = 0; i < 20; i++) { const L = i % 2 === 0, y = 44 + i * 7; o += L ? `<path d="M${cx - 22} ${y - 3}H${cx + 2}A3 3 0 0 1 ${cx + 2} ${y + 3}H${cx - 22}Z" style="fill:${C.metal};stroke:${C.metalD};stroke-width:1"/>` : `<path d="M${cx + 22} ${y - 3}H${cx - 2}A3 3 0 0 0 ${cx - 2} ${y + 3}H${cx + 22}Z" style="fill:#ddd6c2;stroke:${C.metalD};stroke-width:1"/>`; }
        return o;
      };
      const coil = (cx) => {
        let o = `<path d="M${cx - 30} 40V180M${cx + 30} 40V180" style="stroke:${C.tape};stroke-width:16"/>`;
        for (let i = 0; i < 20; i++) { const y = 44 + i * 7; o += `<path d="M${cx - 22} ${y - 2}Q${cx + 4} ${y - 4} ${cx + 4} ${y + 1}Q${cx + 2} ${y + 4} ${cx - 22} ${y + 3}" style="fill:none;stroke:${C.L};stroke-width:2.2;stroke-linecap:round"/>`; const y2 = y + 3.5; o += `<path d="M${cx + 22} ${y2 - 2}Q${cx - 4} ${y2 - 4} ${cx - 4} ${y2 + 1}Q${cx - 2} ${y2 + 4} ${cx + 22} ${y2 + 3}" style="fill:none;stroke:${C.R};stroke-width:2.2;stroke-linecap:round"/>`; }
        return o;
      };
      const plastic = (cx) => {
        let o = `<path d="M${cx - 30} 40V180M${cx + 30} 40V180" style="stroke:${C.tape};stroke-width:16"/>`;
        for (let i = 0; i < 14; i++) { const L = i % 2 === 0, y = 46 + i * 10; o += L ? `<rect x="${cx - 24}" y="${y - 4.5}" width="28" height="9" rx="4" style="fill:${C.L};stroke:${C.LD};stroke-width:1"/>` : `<rect x="${cx - 4}" y="${y - 4.5}" width="28" height="9" rx="4" style="fill:${C.R};stroke:${C.RD};stroke-width:1"/>`; }
        return o;
      };
      return `${metal(56)}${coil(160)}${plastic(264)}
        ${T(56, 26, 'きんぞく', 'tx-s')}${T(160, 26, 'コイル', 'tx-s')}${T(264, 26, 'プラスチック', 'tx-s')}
        ${T(56, 204, 'きんいろの は', 'tx-s')}${T(160, 204, 'らせんの せん', 'tx-s')}${T(264, 204, 'かたい は', 'tx-s')}`;
    })(),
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
  F['zp-judson'] = {
    alt: '1893ねんの ジャドソンの クラスプ・ロッカー。ひだりの テープの かぎを、みぎの テープの わっかに ひっかけて とめる',
    box: '0 0 320 210',
    svg: `${hookEye(110, 40, 8)}
      ${T(230, 60, '1893ねん', 'tx-b')}${T(230, 92, 'かぎと わっか', 'tx')}
      ${T(230, 124, 'かぎを', 'tx-s')}${T(230, 140, 'わっかに ひっかける', 'tx-s')}
      ${T(110, 200, 'クラスプ・ロッカー', 'tx-s')}`,
  };

  F['zp-hooks'] = {
    alt: 'かぎの とめぐの こまりごと。かぎが わっかから ぽんと はずれたり、とがった かぎが ぬのを ひっかけて やぶったり した。1913ねんの スンドバックの とっきょも、まだ かぎを わっかに とおす かたちだった',
    box: '0 0 320 210',
    svg: `${panel(10, 10, 145, 190)}${panel(165, 10, 145, 190)}
      ${hookEye(82, 50, 6, { pop: 2 })}
      <text class="tx-s" x="138" y="100" text-anchor="middle">ポン</text>
      ${T(82, 180, 'はずれる・やぶれる', 'tx-s')}
      ${T(237, 50, '1913ねん', 'tx-b')}${T(237, 80, 'スンドバックの', 'tx-s')}${T(237, 98, 'さいしょの とっきょ', 'tx-s')}
      ${T(237, 128, 'まだ かぎ', 'tx')}${no(237, 160, 11)}`,
  };

  F['zp-sundback'] = {
    alt: '1917ねんの スンドバックの とっきょの ファスナー。かぎを なくして、でっぱりと へこみの ある カップの かたちの はを たがいちがいに ならべ、ワイの じの みちの スライダーで かみあわせる',
    box: '0 0 320 230',
    svg: `${zipFront(100, 224, 28, 112)}
      ${T(232, 50, '1917ねん', 'tx-b')}${T(232, 82, 'かぎなし', 'tx')}
      ${T(232, 112, 'でっぱりと へこみの', 'tx-s')}${T(232, 130, 'カップの かたちの は', 'tx-s')}
      ${T(232, 170, 'ワイの じの みちの', 'tx-s')}${T(232, 188, 'スライダー', 'tx-s')}`,
  };

  F['zp-ww1'] = {
    alt: 'せんそうで うれはじめた ファスナー。ポケットの ない せいふくの すいへいが つかった ファスナーつきの おかねいれベルトと、1918ねんに かいぐんが 1まんちゃくぶん ちゅうもんした ひこうふく',
    box: '0 0 320 210',
    svg: `${panel(10, 10, 145, 190)}${panel(165, 10, 145, 190)}
      <rect x="24" y="86" width="118" height="34" rx="8" style="fill:#b0835a;stroke:#7d5a3a;stroke-width:1.3"/>
      <path d="M38 103H128" style="stroke:${C.metalD};stroke-width:4;stroke-dasharray:2 2"/>
      <rect x="120" y="96" width="10" height="14" rx="3" style="fill:${C.tab}"/>
      ${T(82, 50, 'おかねいれ', 'tx-s')}${T(82, 68, 'ベルト', 'tx-s')}${T(82, 160, 'すいへいが', 'tx-s')}${T(82, 178, 'つかった', 'tx-s')}
      <path d="M215 52h44l14 30-10 6-8-16v84h-16l-4-46-4 46h-16v-84l-8 16-10-6z" style="fill:#8f8873;stroke:#5f5a4a;stroke-width:1.3;stroke-linejoin:round"/>
      <path d="M237 54V112" style="stroke:${C.metal};stroke-width:3;stroke-dasharray:2 2"/>
      <circle cx="237" cy="40" r="10" style="fill:${C.skin}"/>
      ${T(237, 174, '1918ねん ひこうふく', 'tx-s')}${T(237, 192, '1まんちゃくぶん', 'tx-s')}`,
  };

  F['zp-goodrich'] = {
    alt: '1923ねん、グッドリッチの ファスナーつきの ゴムの ながぐつ。しめる ときの おとから ジッパーと なづけられた',
    box: '0 0 320 210',
    svg: `<path d="M70 30h56v104q0 6 6 10l50 18q12 6 12 18v8H64q-8 0-8-8V44q0-14 14-14z" style="fill:${C.boot};stroke:#3a332c;stroke-width:1.4;stroke-linejoin:round"/>
      <path d="M98 34V150" style="stroke:${C.metal};stroke-width:5;stroke-dasharray:2.5 2"/>
      <rect x="92" y="60" width="12" height="20" rx="4" style="fill:${C.tab}"/>
      <rect x="56" y="180" width="138" height="8" rx="3" style="fill:#3a332c"/>
      ${arrow(140, 110, 140, 52, C.ink, 2.2)}
      <text class="tx-b" x="172" y="70" text-anchor="middle">ジッ</text>
      ${T(262, 70, '1923ねん', 'tx-b')}${T(262, 104, 'ゴムの ながぐつ', 'tx-s')}${T(262, 136, 'おとから', 'tx-s')}${T(262, 158, '「ジッパー」', 'tx')}`,
  };

  F['zp-timeline'] = {
    alt: 'ファスナーの ねんぴょう。1893ねん かぎと わっかの クラスプ・ロッカー、1913ねん スンドバックの とっきょ まだ かぎ、1917ねん かぎなしの でっぱりと へこみ、1918ねん ひこうふく、1923ねん ジッパーと いう なまえ、1930ねんだい ズボンの まえあきに、1934ねん にほんで サンエスしょうかい',
    box: '0 0 320 300',
    svg: (() => {
      const rows = [
        ['1893', 'かぎと わっか', 'あまり うれない'],
        ['1913', 'スンドバックの とっきょ', 'まだ かぎ。ぬのを やぶる'],
        ['1917', 'かぎなしの でっぱりと へこみ', 'いまの かたちに'],
        ['1918', 'ひこうふくに', 'せんそうで うれはじめる'],
        ['1923', '「ジッパー」と いう なまえ', 'ゴムの ながぐつ'],
        ['1930ねんだい', 'ズボンの まえあきに', 'ボタンの かわり'],
        ['1934', 'にほんで サンエスしょうかい', 'のちの ワイケイケイ'],
      ];
      let o = `<path d="M70 22V286" style="stroke:${C.grayD};stroke-width:2"/>`;
      rows.forEach((r, i) => {
        const y = 32 + i * 38;
        o += `<circle cx="70" cy="${y}" r="5" style="fill:${i === 2 ? C.L : C.R}"/>`;
        o += T(60, y + 5, r[0], r[0].length > 4 ? 'tx-s' : 'tx', 'end');
        o += T(84, y + 1, r[1], 'tx', 'start') + T(84, y + 19, r[2], 'tx-s', 'start');
      });
      return o;
    })(),
  };

  F['zp-look'] = {
    alt: 'こどもが おとなと いっしょに、うわぎの ファスナーを ゆっくり うごかして みて いる。まるい ルーペの なかに、スライダーの うえの 2つの くちと したの 1つの くちが みえる。かおや ゆびを はさまないように という ちゅうい',
    box: '0 0 320 250',
    svg: `<path d="M40 70h80l14 120h-108z" style="fill:${C.coat};stroke:${C.coatD};stroke-width:1.4;stroke-linejoin:round"/>
      <circle cx="80" cy="46" r="20" style="fill:${C.skin}"/><path d="M60 42q2-22 22-22q18 0 18 18q-10-8-22-6q-10 2-18 10z" style="fill:${C.hair}"/>
      ${chain(vert(80, 190), s => (s > 70 ? (s - 70) * 0.2 : 0), 17, { s: 0.6, p: 6, tapeW: 10, tapeIn: 22 })}
      ${slider(80, 104, 0.5)}
      <circle cx="210" cy="104" r="64" style="fill:#ffffff;stroke:${C.grayD};stroke-width:3"/>
      ${cut(210, 64, { s: 0.95, h: 80, dT: 18, extra: 14, above: 8 })}
      <circle cx="210" cy="104" r="64" style="fill:none;stroke:${C.grayD};stroke-width:3"/>
      ${lead(98, 112, 150, 108)}
      ${T(210, 28, 'うえは くちが 2つ', 'tx-s')}${T(210, 190, 'したは 1つ', 'tx-s')}
      ${T(160, 222, 'おとなと いっしょに ゆっくり', 'tx-s')}
      ${T(160, 240, 'あご・ゆび・かみのけを はさまない', 'tx-s')}`,
  };
})();
