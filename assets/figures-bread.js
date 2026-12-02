// パンの なかに あなが たくさん あるのは なぜ？（trivia/bread-holes.md）
// こねると グルテン → こねる ときに くうきの あわ（あなの もと）→ あとから くうきは はいらない、あわが わかれる
// → イーストが たんさんガスと アルコール → ガスは まず みずに とけ、それから あわへ → グルテンの まくが ふうせん、やく 3ばい
// → オーブンで かまのび → アルコール 78.4ど・みず 100ど → 60どを こえて かたまる → フォームから スポンジへ
// → しょくパンと フランスパン：ざいりょう・こねかた・のばしかた・6つに わけて かたへ・まいて きる → みてみよう。
// 色の約束：くうきの あわ＝しろ、たんさんガス＝あおい つぶ、アルコール＝むらさきの つぶ、みず＝みずいろ、イースト＝きいろ、グルテン＝ちゃいろの せん。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const C = {
    crust: '#c98a4b', crustD: '#a8692f', crumb: '#f7e9c8', crumbD: '#e4cc98', hole: '#ead39f', holeD: '#d9b878',
    dough: '#f3e3bd', doughD: '#d9c08a', air: '#ffffff', airL: '#9a9a90', co2: '#6a98bd', alc: '#8f83bf', water: '#cde2e8', waterD: '#8fbccb',
    yeast: '#e5b844', yeastD: '#b8902a', gluten: '#b0835a', paper: '#faf6ec', oven: '#5b5a52', hot: '#e09d62', red: '#c9634e', green: '#2e8a63',
    flour: '#ffffff', sugar: '#f4f1ea', milk: '#fbfaf5', oil: '#f0e2b0', salt: '#f2f2f2',
  };
  const ln = 'class="ln thin"';
  const f1 = n => (+n).toFixed(1);
  const panel = (x, y, w, h, fill = C.paper, o = 0.9) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill}" opacity="${o}"/>`;
  const arrow = (x1, y1, x2, y2, c = '#5b5a52', w = 2.2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 5 + w * 1.3;
    const p1 = [x2 - h * Math.cos(a - 0.5), y2 - h * Math.sin(a - 0.5)];
    const p2 = [x2 - h * Math.cos(a + 0.5), y2 - h * Math.sin(a + 0.5)];
    const bx = x2 - h * 0.7 * Math.cos(a), by = y2 - h * 0.7 * Math.sin(a);
    return `<path d="M${x1} ${y1}L${f1(bx)} ${f1(by)}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round"/><path d="M${x2} ${y2}L${f1(p1[0])} ${f1(p1[1])}L${f1(p2[0])} ${f1(p2[1])}Z" style="fill:${c}"/>`;
  };
  const cross = (x, y, r = 9) => `<path d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" style="stroke:${C.red};stroke-width:3.2;stroke-linecap:round"/>`;
  const check = (x, y) => `<path d="M${x - 8} ${y}L${x - 2} ${y + 7}L${x + 9} ${y - 7}" style="fill:none;stroke:${C.green};stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round"/>`;
  // きまった らんすう
  const rng = seed => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  // かたちの なかに あなを ならべる（inside(x, y, r) が true の ところ）
  const scatter = (bx, by, bw, bh, inside, n, rmin, rmax, seed, gap = 1.6, tries = 1600) => {
    const r = rng(seed), out = [];
    for (let i = 0; i < tries && out.length < n; i++) {
      const rr = rmin + (rmax - rmin) * Math.pow(r(), 1.6), x = bx + r() * bw, y = by + r() * bh;
      if (!inside(x, y, rr)) continue;
      if (out.some(p => Math.hypot(p.x - x, (p.y - y) * 1.15) < p.r + rr + gap)) continue;
      out.push({ x, y, r: rr, k: 0.7 + r() * 0.3, a: (r() - 0.5) * 40 });
    }
    return out;
  };
  const holeSvg = (ps, o = {}) => ps.map(p => {
    const rx = p.r * (o.sx || 1), ry = p.r * p.k * (o.sy || 1);
    return `<ellipse cx="${f1(p.x)}" cy="${f1(p.y)}" rx="${f1(rx)}" ry="${f1(ry)}" transform="rotate(${f1(p.a * (o.rot ?? 1))} ${f1(p.x)} ${f1(p.y)})" style="fill:${o.fill || C.hole}"/>` +
      (p.r > 2.2 ? `<path d="M${f1(p.x - rx * 0.8)} ${f1(p.y - ry * 0.25)}Q${f1(p.x)} ${f1(p.y - ry * 1.05)} ${f1(p.x + rx * 0.8)} ${f1(p.y - ry * 0.25)}" transform="rotate(${f1(p.a * (o.rot ?? 1))} ${f1(p.x)} ${f1(p.y)})" style="fill:none;stroke:${o.edge || C.holeD};stroke-width:${p.r > 5 ? 1.6 : 1}"/>` : '');
  }).join('');
  const bubbleSvg = ps => ps.map(p => `<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="${f1(p.r)}" style="fill:${C.air};stroke:${C.airL};stroke-width:1"/>`).join('');

  // しょくパン 1まい（かくしょく）。cx,cy は まんなか、w は はば
  const shokuPath = (cx, cy, w) => { const h = w * 1.02, x0 = cx - w / 2, y0 = cy - h / 2; return `M${f1(x0 + 6)} ${f1(y0 + h)}L${f1(x0 + 2)} ${f1(y0 + 14)}Q${f1(x0)} ${f1(y0)} ${f1(x0 + 16)} ${f1(y0 + 2)}L${f1(x0 + w - 16)} ${f1(y0 + 2)}Q${f1(x0 + w)} ${f1(y0)} ${f1(x0 + w - 2)} ${f1(y0 + 14)}L${f1(x0 + w - 6)} ${f1(y0 + h)}Z`; };
  const shokupan = (cx, cy, w, o = {}) => {
    const h = w * 1.02, x0 = cx - w / 2, y0 = cy - h / 2, b = Math.max(4, w * 0.05);
    let s = `<path d="${shokuPath(cx, cy, w)}" style="fill:${C.crust}"/>`;
    s += `<rect x="${f1(x0 + b + 2)}" y="${f1(y0 + b + 1)}" width="${f1(w - 2 * b - 4)}" height="${f1(h - 2 * b - 1)}" rx="${f1(b * 1.6)}" style="fill:${C.crumb}"/>`;
    if (o.holes !== false) {
      const ix = x0 + b + 4, iy = y0 + b + 3, iw = w - 2 * b - 8, ih = h - 2 * b - 5;
      const ps = scatter(ix, iy, iw, ih, (x, y, r) => x - r > ix && x + r < ix + iw && y - r > iy && y + r < iy + ih, o.n || Math.round(w * w / 38), w * 0.012 + 0.6, w * 0.028 + 1, o.seed || 7, 1.2);
      s += holeSvg(ps, { rot: 0.4 });
    }
    s += `<path ${ln} d="${shokuPath(cx, cy, w)}"/>`;
    return s;
  };
  // フランスパン（バゲット）の わぎり 1まい。rx,ry は だえん
  const baguette = (cx, cy, rx, ry, o = {}) => {
    const b = Math.max(4, ry * 0.12);
    let s = `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" style="fill:${C.crustD}"/><ellipse cx="${cx}" cy="${cy - 1}" rx="${f1(rx - b * 0.5)}" ry="${f1(ry - b * 0.5)}" style="fill:${C.crust}"/>`;
    s += `<ellipse cx="${cx}" cy="${cy}" rx="${f1(rx - b)}" ry="${f1(ry - b)}" style="fill:${C.crumb}"/>`;
    if (o.holes !== false) {
      const ix = rx - b - 3, iy = ry - b - 3;
      const inside = (x, y, r) => Math.pow((x - cx) / (ix - r), 2) + Math.pow((y - cy) / (iy - r), 2) < 1;
      const big = scatter(cx - ix, cy - iy, 2 * ix, 2 * iy, inside, o.nb || 7, ry * 0.1, ry * 0.26, (o.seed || 3) + 11, 3.5);
      const sm = scatter(cx - ix, cy - iy, 2 * ix, 2 * iy, (x, y, r) => inside(x, y, r) && !big.some(p => Math.hypot(p.x - x, p.y - y) < p.r + r + 2.5), o.ns || 26, ry * 0.025 + 0.6, ry * 0.07, o.seed || 3, 2);
      s += holeSvg([...big, ...sm], { rot: 1 });
    }
    s += `<ellipse ${ln} cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
    return s;
  };
  // きじの かたまり（あわ つき）
  const doughBlob = (cx, cy, rx, ry, o = {}) => {
    const d = `M${f1(cx - rx)} ${f1(cy + ry * 0.55)}Q${f1(cx - rx * 1.05)} ${f1(cy - ry * 0.7)} ${f1(cx - rx * 0.2)} ${f1(cy - ry)}Q${f1(cx + rx * 0.7)} ${f1(cy - ry * 1.02)} ${f1(cx + rx)} ${f1(cy - ry * 0.1)}Q${f1(cx + rx * 1.02)} ${f1(cy + ry * 0.62)} ${f1(cx + rx * 0.82)} ${f1(cy + ry)}L${f1(cx - rx * 0.86)} ${f1(cy + ry)}Q${f1(cx - rx * 0.98)} ${f1(cy + ry * 0.9)} ${f1(cx - rx)} ${f1(cy + ry * 0.55)}Z`;
    let s = `<path d="${d}" style="fill:${C.dough}"/>`;
    if (o.n) {
      const inside = (x, y, r) => Math.pow((x - cx) / (rx * 0.82 - r), 2) + Math.pow((y - cy - ry * 0.08) / (ry * 0.78 - r), 2) < 1;
      s += bubbleSvg(scatter(cx - rx, cy - ry, 2 * rx, 2 * ry, inside, o.n, o.rmin || 1.6, o.rmax || 3.4, o.seed || 5, o.gap ?? 2));
    }
    s += `<path ${ln} d="${d}"/>`;
    return s;
  };
  // ボウル
  const bowl = (cx, cy, w) => `<path d="M${cx - w / 2} ${cy}Q${cx - w / 2 + 6} ${cy + w * 0.42} ${cx} ${cy + w * 0.44}Q${cx + w / 2 - 6} ${cy + w * 0.42} ${cx + w / 2} ${cy}Z" style="fill:#cde2e8"/><path ${ln} d="M${cx - w / 2} ${cy}Q${cx - w / 2 + 6} ${cy + w * 0.42} ${cx} ${cy + w * 0.44}Q${cx + w / 2 - 6} ${cy + w * 0.42} ${cx + w / 2} ${cy}Z"/><path d="M${cx - w / 2 - 4} ${cy}L${cx + w / 2 + 4} ${cy}" style="stroke:#5b5a52;stroke-width:2.4;stroke-linecap:round"/>`;
  // イースト 1つぶ（めが でて いる）
  const yeast = (x, y, r = 10) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f1(r * 0.82)}" style="fill:${C.yeast};stroke:${C.yeastD};stroke-width:1.4"/><circle cx="${f1(x + r * 0.95)}" cy="${f1(y - r * 0.55)}" r="${f1(r * 0.38)}" style="fill:${C.yeast};stroke:${C.yeastD};stroke-width:1.2"/><circle cx="${f1(x - r * 0.25)}" cy="${f1(y + r * 0.05)}" r="${f1(r * 0.28)}" style="fill:${C.yeastD}" opacity="0.5"/>`;
  const gas = (x, y, r = 3) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" style="fill:${C.co2}"/>`;
  const alc = (x, y, r = 3) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" style="fill:${C.alc}"/>`;
  const sugarCube = (x, y, s = 9) => `<rect x="${f1(x - s / 2)}" y="${f1(y - s / 2)}" width="${s}" height="${s}" rx="1.5" style="fill:#fffaf0;stroke:#b0a890;stroke-width:1.2"/>`;
  // グルテンの あみ（ちゃいろの なみせん）
  const glutenNet = (x, y, w, h, seed = 2) => {
    const r = rng(seed); let s = '';
    for (let i = 0; i < 7; i++) {
      const yy = y + h * (i + 0.5) / 7; let d = `M${x} ${f1(yy)}`;
      for (let k = 1; k <= 6; k++) d += `Q${f1(x + w * (k - 0.5) / 6)} ${f1(yy + (r() - 0.5) * 14)} ${f1(x + w * k / 6)} ${f1(yy + (r() - 0.5) * 6)}`;
      s += `<path d="${d}" style="fill:none;stroke:${C.gluten};stroke-width:1.6;stroke-linecap:round" opacity="0.85"/>`;
    }
    for (let i = 0; i < 6; i++) {
      const xx = x + w * (i + 0.5) / 6;
      s += `<path d="M${f1(xx)} ${y}Q${f1(xx + (r() - 0.5) * 16)} ${f1(y + h / 2)} ${f1(xx + (r() - 0.5) * 6)} ${y + h}" style="fill:none;stroke:${C.gluten};stroke-width:1.2" opacity="0.6"/>`;
    }
    return s;
  };
  // おんどけい
  const thermo = (x, y, h, lv, marks = []) => {
    let s = `<rect x="${x - 6}" y="${y}" width="12" height="${h}" rx="6" style="fill:#ffffff;stroke:#5b5a52;stroke-width:1.6"/><circle cx="${x}" cy="${y + h + 6}" r="10" style="fill:${C.red};stroke:#5b5a52;stroke-width:1.6"/>`;
    s += `<rect x="${x - 3}" y="${f1(y + h * (1 - lv))}" width="6" height="${f1(h * lv + 6)}" style="fill:${C.red}"/>`;
    marks.forEach(([t, label, c]) => { const yy = y + h * (1 - t); s += `<path d="M${x + 6} ${f1(yy)}L${x + 14} ${f1(yy)}" style="stroke:${c || '#5b5a52'};stroke-width:2"/>${T(x + 18, f1(yy + 4), label, 'tx-s', 'start')}`; });
    return s;
  };
  // むしめがね
  const lens = (x, y, r = 16) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#ffffff" opacity="0.3"/><circle cx="${x}" cy="${y}" r="${r}" style="fill:none;stroke:#5b5a52;stroke-width:3"/><path d="M${f1(x + r * 0.7)} ${f1(y + r * 0.7)}L${f1(x + r * 1.5)} ${f1(y + r * 1.5)}" style="stroke:#8a6a4a;stroke-width:6;stroke-linecap:round"/>`;
  // ひとつの あわ（ふうせん）。まくは グルテン
  const film = (cx, cy, r, o = {}) => {
    let s = `<circle cx="${cx}" cy="${cy}" r="${r + 7}" style="fill:${C.dough}"/><circle cx="${cx}" cy="${cy}" r="${r}" style="fill:${C.air};stroke:${C.gluten};stroke-width:3"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${r + 3.5}" style="fill:none;stroke:${C.gluten};stroke-width:1.2;stroke-dasharray:5 3" opacity="0.8"/>`;
    if (o.gas) { const r2 = rng(o.seed || 4); for (let i = 0; i < o.gas; i++) { const a = r2() * 6.283, d = Math.sqrt(r2()) * (r - 5); s += gas(cx + d * Math.cos(a), cy + d * Math.sin(a), 2.6); } }
    return s;
  };

  // ── いちばん うえの え ──
  F['bread-holes'] = {
    alt: 'しょくパンと フランスパンを きった ところ。どちらも きりくちが ちいさな あなで いっぱい',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      ${shokupan(92, 96, 120, { seed: 21 })}
      ${baguette(234, 104, 70, 52, { seed: 5 })}
      ${T(92, 182, 'しょくパン')}${T(234, 182, 'フランスパン')}
      ${T(160, 24, 'あなが いっぱい！', 'tx')}`,
  };

  F['br-gluten'] = {
    alt: 'こむぎこに みずを くわえて こねると、こむぎこの 2しゅるいの たんぱくしつが みずと むすびついて、のびる あみ「グルテン」が できる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      <path d="M30 116Q56 66 82 116Z" style="fill:${C.flour};stroke:#b0a890;stroke-width:1.4"/>${T(56, 134, 'こむぎこ', 'tx-s')}
      <path d="M104 78Q114 92 114 102A10 10 0 0 1 94 102Q94 92 104 78Z" style="fill:${C.water};stroke:${C.waterD};stroke-width:1.4"/>${T(104, 134, 'みず', 'tx-s')}
      ${T(80, 156, 'たんぱくしつ 2しゅるい ＋ みず', 'tx-s')}
      ${arrow(132, 100, 168, 100)}${T(150, 88, 'こねる', 'tx-s')}
      <circle cx="240" cy="100" r="62" style="fill:${C.dough}"/>
      <clipPath id="br-g-c"><circle cx="240" cy="100" r="60"/></clipPath><g clip-path="url(#br-g-c)">${glutenNet(176, 40, 128, 120, 3)}</g>
      <circle ${ln} cx="240" cy="100" r="62"/>
      ${T(240, 180, 'のびる あみ「グルテン」', 'tx-s')}
      ${T(160, 24, 'ゴムの ように のびて もどる', 'tx-s')}`,
  };

  F['br-mix-air'] = {
    alt: 'ボウルで きじを こねると、そとの くうきが まきこまれ、きじの なかに ちいさな あわが ちらばる。この あわが あなの もと',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      ${bowl(92, 112, 140)}
      ${doughBlob(92, 112, 52, 26, { n: 0 })}
      <path d="M58 92Q92 70 126 92" style="fill:none;stroke:#5b5a52;stroke-width:2;stroke-dasharray:4 3"/>${arrow(118, 86, 128, 94)}
      ${arrow(70, 40, 80, 84, '#9a9a90', 2)}${arrow(112, 38, 102, 84, '#9a9a90', 2)}
      ${T(92, 30, 'くうき', 'tx-s')}
      ${T(92, 190, 'こねる', 'tx-s')}
      ${arrow(150, 108, 186, 108)}
      <circle cx="248" cy="106" r="58" style="fill:${C.dough}"/>
      ${bubbleSvg(scatter(190, 48, 116, 116, (x, y, r) => Math.hypot(x - 248, y - 106) < 52 - r, 26, 2.2, 4.6, 9, 3))}
      <circle ${ln} cx="248" cy="106" r="58"/>
      ${T(248, 182, 'ちいさな あわ ＝ あなの もと', 'tx-s')}`,
  };

  F['br-no-new-air'] = {
    alt: 'くうきが はいるのは こねる ときだけ。そのあと ガスぬきや のばす ときには あたらしい くうきは はいらず、すでに ある あわが わかれて かずが ふえる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 152, 192)}${panel(164, 4, 152, 192)}
      ${T(80, 26, 'こねる とき')}${T(240, 26, 'そのあと')}
      ${doughBlob(80, 112, 52, 34, { n: 8, rmin: 4, rmax: 6, seed: 3, gap: 5 })}
      ${arrow(80, 44, 80, 72, '#9a9a90', 2)}${check(108, 58)}${T(80, 176, 'くうきが はいる', 'tx-s')}
      ${doughBlob(240, 112, 52, 34, { n: 20, rmin: 2.2, rmax: 3.4, seed: 8, gap: 2.4 })}
      ${arrow(240, 44, 240, 72, '#9a9a90', 2)}${cross(268, 58)}
      ${T(240, 168, 'あたらしい くうきは なし', 'tx-s')}${T(240, 184, 'あわが わかれて ふえる', 'tx-s')}`,
  };

  F['br-yeast'] = {
    alt: 'イーストは ちいさな いきもの。とうを たべて、たんさんガスと アルコールを おなじ かずずつ だす。パンの イーストは 1グラムに 100おく',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      ${sugarCube(40, 96)}${sugarCube(52, 112)}${sugarCube(34, 120)}${T(44, 146, 'とう', 'tx-s')}
      ${arrow(66, 108, 104, 108)}
      ${yeast(150, 108, 34)}
      ${T(150, 168, 'イースト（パンこうぼ）', 'tx-s')}
      ${arrow(200, 90, 236, 70)}${arrow(200, 126, 236, 146)}
      ${gas(254, 66, 5)}${gas(270, 60, 5)}${gas(286, 70, 5)}${T(270, 46, 'たんさんガス', 'tx-s')}
      ${alc(254, 150, 5)}${alc(270, 144, 5)}${alc(286, 154, 5)}${T(270, 176, 'アルコール', 'tx-s')}
      ${T(160, 26, '1グラムに 100おくも いる', 'tx-s')}`,
  };

  const water = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:${C.water}"/>`;
  F['br-co2-water'] = {
    alt: 'イーストが だした たんさんガスは、まず きじの なかの みずに とける。みずが ガスで いっぱいに なってから、あわの なかに はいる',
    box: '0 0 320 210',
    svg: `${panel(4, 4, 152, 202)}${panel(164, 4, 152, 202)}
      ${T(80, 26, '① まず みずに とける', 'tx-s')}${T(240, 26, '② いっぱいに なると', 'tx-s')}
      ${water(16, 50, 128, 110)}
      <circle cx="104" cy="104" r="22" style="fill:${C.air};stroke:${C.airL};stroke-width:1.2"/>
      ${yeast(44, 128, 10)}${gas(60, 112)}${gas(48, 100)}${gas(70, 132)}${gas(36, 84)}
      ${T(80, 186, 'あわには まだ はいらない', 'tx-s')}
      ${water(176, 50, 128, 110)}
      <circle cx="264" cy="104" r="22" style="fill:${C.air};stroke:${C.airL};stroke-width:1.2"/>
      ${yeast(204, 128, 10)}
      ${[[220, 112], [208, 98], [230, 136], [196, 84], [222, 70], [240, 148], [196, 150], [236, 90], [214, 124]].map(([x, y]) => gas(x, y)).join('')}
      ${gas(258, 98)}${gas(270, 110)}${gas(262, 114)}${gas(272, 96)}
      ${arrow(234, 102, 246, 102, C.co2, 1.8)}
      ${T(240, 186, 'あわに はいって ふくらむ', 'tx-s')}`,
  };

  F['br-balloon'] = {
    alt: 'あわの なかに ガスが たまると、うちがわから おす ちからが つよく なる。あわの まくの ほねぐみは グルテンで、ふうせんの ように のびる。きじは やく 3ばいに ふくらむ',
    box: '0 0 320 210',
    svg: `${panel(4, 4, 312, 202)}
      ${film(92, 100, 44, { gas: 16, seed: 6 })}
      ${arrow(92, 48, 92, 30, C.co2, 2)}${arrow(92, 152, 92, 170, C.co2, 2)}${arrow(40, 100, 22, 100, C.co2, 2)}${arrow(144, 100, 162, 100, C.co2, 2)}
      ${T(92, 194, 'まく ＝ グルテン', 'tx-s')}
      ${doughBlob(204, 160, 18, 12)}${T(204, 190, 'まえ', 'tx-s')}
      ${arrow(228, 156, 244, 156)}
      ${doughBlob(276, 140, 34, 32, { n: 10, rmin: 2.4, rmax: 4, seed: 12 })}${T(276, 190, 'やく 3ばい', 'tx-s')}
      ${T(240, 40, 'ガスが おして', 'tx-s')}${T(240, 56, 'ふうせんの ように', 'tx-s')}${T(240, 72, 'のびる', 'tx-s')}`,
  };

  const ovenBox = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:${C.oven}"/><rect x="${x + 10}" y="${y + 10}" width="${w - 20}" height="${h - 20}" rx="6" style="fill:#3f3e38"/>` +
    `<path d="M${x + 18} ${y + 18}Q${x + 24} ${y + 14} ${x + 30} ${y + 18}T${x + 42} ${y + 18}T${x + 54} ${y + 18}" style="fill:none;stroke:${C.hot};stroke-width:2.4;stroke-linecap:round"/>` +
    `<path d="M${x + w - 54} ${y + 18}Q${x + w - 48} ${y + 14} ${x + w - 42} ${y + 18}T${x + w - 30} ${y + 18}T${x + w - 18} ${y + 18}" style="fill:none;stroke:${C.hot};stroke-width:2.4;stroke-linecap:round"/>`;
  F['br-oven-spring'] = {
    alt: 'オーブンに いれると、やきはじめに きじが さらに おおきく ふくらむ。これを「かまのび」と いう。みずに とけて いた たんさんガスが でて きて、あわを おす',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      ${ovenBox(16, 30, 176, 146)}
      <path d="M44 150L44 122Q44 88 104 86Q164 88 164 122L164 150Z" style="fill:${C.dough}"/>
      ${bubbleSvg(scatter(48, 92, 112, 56, (x, y, r) => y + r < 148 && Math.pow((x - 104) / (58 - r), 2) + Math.pow((y - 126) / (38 - r), 2) < 1 && y - r > 92, 16, 3, 5.5, 14, 3))}
      <path d="M64 150L64 132Q64 112 104 110Q144 112 144 132L144 150" style="fill:none;stroke:#ffffff;stroke-width:1.6;stroke-dasharray:4 3" opacity="0.9"/>
      <path ${ln} d="M44 150L44 122Q44 88 104 86Q164 88 164 122L164 150Z"/>
      <rect x="34" y="150" width="140" height="8" rx="2" style="fill:#9a9a90"/>
      ${T(104, 194, 'てんせん ＝ いれる まえ', 'tx-s')}
      ${T(254, 50, 'かまのび', 'tx')}
      ${film(254, 112, 22, { gas: 9, seed: 3 })}
      ${arrow(254, 82, 254, 68, C.co2, 1.8)}${arrow(226, 112, 212, 112, C.co2, 1.8)}${arrow(282, 112, 296, 112, C.co2, 1.8)}
      ${T(254, 160, 'とけて いた ガスが', 'tx-s')}${T(254, 176, 'でて きて おす', 'tx-s')}`,
  };

  F['br-steam'] = {
    alt: 'やきあがりに ちかづくと、アルコールと みずの ゆげが あわの なかを ささえる。アルコールは 78.4どで、みずは 100どで ふっとうするので、アルコールが さきに でて いく',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      ${thermo(54, 34, 120, 0.9, [[0.784, '78.4ど', C.alc], [1.0, '100ど', C.co2]])}
      ${T(60, 194, 'おんど', 'tx-s')}
      ${film(200, 110, 46)}
      ${[[186, 98], [204, 120], [214, 96], [192, 128]].map(([x, y]) => alc(x, y, 3.4)).join('')}
      ${[[180, 112], [222, 112], [200, 88], [210, 134]].map(([x, y]) => `<path d="M${x - 4} ${y + 3}Q${x - 6} ${y - 2} ${x - 2} ${y - 4}Q${x + 2} ${y - 8} ${x + 4} ${y - 2}" style="fill:none;stroke:${C.co2};stroke-width:2;stroke-linecap:round"/>`).join('')}
      ${arrow(234, 78, 262, 50, C.alc, 2)}${T(268, 46, 'さきに', 'tx-s', 'start')}${T(268, 62, 'アルコール', 'tx-s', 'start')}
      ${arrow(238, 140, 264, 164, C.co2, 2)}${T(266, 180, 'あとから', 'tx-s', 'start')}${T(266, 194, 'みずの ゆげ', 'tx-s', 'start')}`,
  };

  F['br-set'] = {
    alt: 'オーブンで 60どを こえると、でんぷんが のりの ように かたまり、グルテンも かたまる。きじが スポンジの ように かたまるので、あわの かたちが あなとして のこる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      ${thermo(34, 40, 110, 0.75, [[0.6, '60ど', C.red]])}
      <rect x="92" y="54" width="92" height="92" rx="10" style="fill:${C.dough}"/>
      ${bubbleSvg(scatter(96, 58, 84, 84, (x, y, r) => x - r > 98 && x + r < 178 && y - r > 60 && y + r < 140, 9, 6, 10, 21, 4))}
      ${[[108, 52], [138, 50], [168, 52]].map(([x, y]) => `<path d="M${x - 6} ${y}Q${x} ${y - 6} ${x + 6} ${y}" style="fill:none;stroke:#9a9a90;stroke-width:1.6"/>`).join('')}
      <rect ${ln} x="92" y="54" width="92" height="92" rx="10"/>
      ${T(138, 166, 'やわらかい', 'tx-s')}
      ${arrow(192, 100, 216, 100)}
      <rect x="222" y="54" width="92" height="92" rx="10" style="fill:${C.crumb}"/>
      ${holeSvg(scatter(226, 58, 84, 84, (x, y, r) => x - r > 228 && x + r < 308 && y - r > 60 && y + r < 140, 9, 6, 10, 21, 4).map(p => ({ ...p, k: 0.95, a: 0 })))}
      <rect x="222" y="54" width="92" height="92" rx="10" style="fill:none;stroke:${C.crust};stroke-width:4"/>
      ${T(268, 166, 'かたまって あなが のこる', 'tx-s')}
      ${T(180, 26, '60どを こえると でんぷんが かたまる', 'tx-s')}`,
  };

  F['br-sponge'] = {
    alt: 'やきあがる すこし まえに、あわと あわの あいだの うすい まくが やぶれて、となりと つながる。とじた あわの あつまりから、つながった あなの スポンジに かわる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      <rect x="16" y="42" width="120" height="110" rx="10" style="fill:${C.dough}"/>
      ${[[44, 72], [80, 66], [114, 76], [40, 112], [76, 106], [112, 120], [58, 138], [96, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" style="fill:${C.air};stroke:${C.gluten};stroke-width:2"/>`).join('')}
      <rect ${ln} x="16" y="42" width="120" height="110" rx="10"/>
      ${T(76, 172, 'とじた あわ', 'tx-s')}${T(76, 188, '（フォーム）', 'tx-s')}
      ${arrow(146, 98, 174, 98)}${T(160, 84, 'やぶれる', 'tx-s')}
      <rect x="184" y="42" width="120" height="110" rx="10" style="fill:${C.crumb}"/>
      ${[[212, 72], [248, 66], [282, 76], [208, 112], [244, 106], [280, 120], [226, 138], [264, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" style="fill:${C.hole}"/>`).join('')}
      ${[[230, 69, 0], [265, 71, 0], [210, 92, 90], [246, 86, 90], [281, 98, 90], [226, 109, 0], [262, 113, 0], [217, 125, 60], [254, 123, 60], [245, 139, 0]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="5" transform="rotate(${a} ${x} ${y})" style="fill:${C.hole}"/>`).join('')}
      <rect x="184" y="42" width="120" height="110" rx="10" style="fill:none;stroke:${C.crust};stroke-width:3"/>
      ${T(244, 172, 'つながった あな', 'tx-s')}${T(244, 188, '（スポンジ）', 'tx-s')}
      ${T(160, 26, 'やきあがる すこし まえ', 'tx-s')}`,
  };

  // ざいりょうの アイコン
  const item = (x, y, kind) => {
    const pile = c => `<path d="M${x - 14} ${y + 8}Q${x} ${y - 16} ${x + 14} ${y + 8}Z" style="fill:${c};stroke:#b0a890;stroke-width:1.2"/>`;
    if (kind === 'flour') return pile(C.flour);
    if (kind === 'salt') return pile(C.salt) + `<circle cx="${x - 3}" cy="${y}" r="1" style="fill:#9a9a90"/><circle cx="${x + 4}" cy="${y + 3}" r="1" style="fill:#9a9a90"/>`;
    if (kind === 'water') return `<path d="M${x} ${y - 14}Q${x + 10} ${y - 2} ${x + 10} ${y + 2}A10 10 0 0 1 ${x - 10} ${y + 2}Q${x - 10} ${y - 2} ${x} ${y - 14}Z" style="fill:${C.water};stroke:${C.waterD};stroke-width:1.2"/>`;
    if (kind === 'yeast') return yeast(x - 2, y, 9);
    if (kind === 'sugar') return sugarCube(x - 5, y + 2, 10) + sugarCube(x + 6, y + 2, 10) + sugarCube(x, y - 7, 10);
    if (kind === 'milk') return `<rect x="${x - 9}" y="${y - 12}" width="18" height="22" rx="2" style="fill:${C.milk};stroke:#9a9a90;stroke-width:1.2"/><path d="M${x - 9} ${y - 12}L${x} ${y - 18}L${x + 9} ${y - 12}" style="fill:${C.milk};stroke:#9a9a90;stroke-width:1.2"/><rect x="${x - 9}" y="${y - 4}" width="18" height="6" style="fill:#6a98bd"/>`;
    if (kind === 'oil') return `<rect x="${x - 12}" y="${y - 8}" width="24" height="16" rx="3" style="fill:${C.oil};stroke:#b8902a;stroke-width:1.2"/>`;
    return '';
  };
  F['br-ingredients'] = {
    alt: 'フランスパンは こむぎこ・みず・しお・イーストだけ。しょくパンには、さとう・ミルクの こな・あぶらも いれる ことが ある（いわての しけんの はいごう）',
    box: '0 0 320 260',
    svg: `${panel(4, 4, 312, 252)}
      ${baguette(80, 46, 30, 22, { holes: false })}${T(80, 84, 'フランスパン')}
      ${shokupan(240, 46, 40, { holes: false })}${T(240, 84, 'しょくパン')}
      <path d="M160 26L160 176" style="stroke:#d9d2bf;stroke-width:1.4"/>
      ${[['flour', 'こむぎこ'], ['water', 'みず'], ['salt', 'しお'], ['yeast', 'イースト']].map(([k, l], i) => { const x = 48 + (i % 2) * 64, y = 116 + Math.floor(i / 2) * 44; return item(x, y, k) + T(x, y + 24, l, 'tx-s'); }).join('')}
      ${[['flour', 'こむぎこ'], ['water', 'みず'], ['salt', 'しお'], ['yeast', 'イースト']].map(([k, l], i) => { const x = 208 + (i % 2) * 64, y = 116 + Math.floor(i / 2) * 44; return item(x, y, k) + T(x, y + 24, l, 'tx-s'); }).join('')}
      <rect x="14" y="190" width="292" height="58" rx="8" style="fill:#e5b844" opacity="0.25"/>
      ${T(24, 206, 'しょくパンには これも', 'tx-s', 'start')}
      ${[['sugar', 'さとう', 158], ['milk', 'ミルクの こな', 222], ['oil', 'あぶら', 284]].map(([k, l, x]) => item(x, 214, k) + T(x, 242, l, 'tx-s')).join('')}`,
  };

  F['br-mix-level'] = {
    alt: 'でんとうてきな フランスパンは こねるのを すこしで やめるので、あわが すくなく まくが あつい。よく こねるほど ねばりが つよく なり、くうきが たくさん はいる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 152, 192)}${panel(164, 4, 152, 192)}
      ${T(80, 26, 'すこし こねる', 'tx-s')}${T(80, 42, '（フランスパン）', 'tx-s')}${T(240, 26, 'よく こねる', 'tx-s')}
      <circle cx="80" cy="110" r="52" style="fill:${C.dough}"/>
      ${bubbleSvg([{ x: 58, y: 92, r: 7 }, { x: 98, y: 96, r: 6 }, { x: 72, y: 130, r: 7.5 }, { x: 106, y: 128, r: 5 }])}
      <circle ${ln} cx="80" cy="110" r="52"/>
      ${T(80, 180, 'あわ すくない・まく あつい', 'tx-s')}
      <circle cx="240" cy="110" r="52" style="fill:${C.dough}"/>
      ${bubbleSvg(scatter(188, 58, 104, 104, (x, y, r) => Math.hypot(x - 240, y - 110) < 47 - r, 30, 3, 5.5, 31, 2))}
      <circle ${ln} cx="240" cy="110" r="52"/>
      ${T(240, 180, 'くうきが たくさん', 'tx-s')}`,
  };

  const roller = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:#c9c4b4;stroke:#5b5a52;stroke-width:1.6"/><circle cx="${cx}" cy="${cy}" r="3" style="fill:#5b5a52"/>`;
  F['br-sheet'] = {
    alt: 'きじを 5ミリの すきまに とおして うすく のすと、あわの かずが おおく こまかく そろう。10ミリの すきまでは、あわが すくなく まくが あつく あらい',
    box: '0 0 320 240',
    svg: `${panel(4, 4, 312, 116)}${panel(4, 124, 312, 112)}
      ${roller(60, 40, 18)}${roller(60, 82, 18)}${T(84, 30, 'すきま 5ミリ', 'tx-s', 'start')}
      <path d="M20 54Q40 54 52 60L52 62Q40 72 20 72Z" style="fill:${C.dough}"/>
      <rect x="78" y="59" width="226" height="5" rx="2" style="fill:${C.dough};stroke:${C.doughD};stroke-width:1"/>
      ${arrow(120, 76, 160, 76)}
      <circle cx="240" cy="74" r="26" style="fill:${C.dough}"/>
      ${bubbleSvg(scatter(214, 48, 52, 52, (x, y, r) => Math.hypot(x - 240, y - 74) < 23 - r, 26, 1.6, 2.6, 41, 1.6))}
      <circle ${ln} cx="240" cy="74" r="26"/>${T(240, 114, 'あわが おおく こまかい', 'tx-s')}
      ${roller(60, 150, 18)}${roller(60, 198, 18)}${T(84, 144, 'すきま 10ミリ', 'tx-s', 'start')}
      <path d="M20 164Q40 164 52 169L52 179Q40 186 20 186Z" style="fill:${C.dough}"/>
      <rect x="78" y="169" width="226" height="10" rx="3" style="fill:${C.dough};stroke:${C.doughD};stroke-width:1"/>
      ${arrow(120, 196, 160, 196)}
      <circle cx="240" cy="190" r="26" style="fill:${C.dough}"/>
      ${bubbleSvg([{ x: 230, y: 182, r: 6 }, { x: 251, y: 188, r: 5 }, { x: 236, y: 202, r: 4.5 }])}
      <circle ${ln} cx="240" cy="190" r="26"/>${T(240, 228, 'あわが すくなく あらい', 'tx-s')}`,
  };

  const bar = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" style="fill:${C.dough};stroke:${C.doughD};stroke-width:1.2"/>`;
  const uShape = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-8 -14L-8 4Q-8 12 0 12Q8 12 8 4L8 -14" style="fill:none;stroke:${C.doughD};stroke-width:8.6;stroke-linecap:round"/><path transform="translate(${x} ${y}) scale(${s})" d="M-8 -14L-8 4Q-8 12 0 12Q8 12 8 4L8 -14" style="fill:none;stroke:${C.dough};stroke-width:6.4;stroke-linecap:round"/>`;
  F['br-shokupan-mold'] = {
    alt: '3きんの かくしょくパンは、きじを わざわざ 6つに わけ、ぼうの かたちに のばし、Uの じに して かたに つめる。1つが ちいさいので うすく のばせて、あわが ふえる',
    box: '0 0 320 210',
    svg: `${panel(4, 4, 312, 202)}
      ${doughBlob(40, 62, 26, 18)}${T(40, 98, 'きじ', 'tx-s')}
      ${arrow(72, 62, 92, 62)}
      ${[0, 1, 2, 3, 4, 5].map(i => doughBlob(108 + (i % 3) * 20, 50 + Math.floor(i / 3) * 22, 8, 7)).join('')}${T(128, 98, '6つに わける', 'tx-s')}
      ${arrow(162, 62, 182, 62)}
      ${bar(192, 48, 60, 10)}${bar(192, 66, 60, 10)}${T(222, 98, 'ぼうに のばす', 'tx-s')}
      ${arrow(260, 62, 276, 62)}${uShape(294, 62)}${T(294, 98, 'Uの じ', 'tx-s')}
      <path d="M48 120L48 182L272 182L272 120" style="fill:#d9d2bf;stroke:#5b5a52;stroke-width:2.4"/>
      ${[0, 1, 2, 3, 4, 5].map(i => uShape(70 + i * 36, 160, 1.15)).join('')}
      ${T(160, 200, 'かたに 6こ つめる', 'tx-s')}`,
  };

  F['br-roll-cut'] = {
    alt: 'のばした きじの なかで あわは よこに ながく のびる。それを ぼうに まいて、ちがう むきに きると、あわの かずが おおい めんが でて きて、きめの こまかい きりくちに なる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      <rect x="16" y="70" width="96" height="44" rx="4" style="fill:${C.dough};stroke:${C.doughD};stroke-width:1.2"/>
      ${[[28, 80], [52, 84], [80, 79], [100, 88], [36, 96], [66, 98], [92, 104], [26, 106], [56, 108]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="2.2" style="fill:${C.air};stroke:${C.airL};stroke-width:0.8"/>`).join('')}
      ${T(64, 58, 'あわが ながく のびる', 'tx-s')}
      ${arrow(118, 92, 140, 92)}${T(130, 128, 'まく', 'tx-s')}
      <ellipse cx="172" cy="92" rx="10" ry="22" style="fill:${C.doughD}"/><rect x="172" y="70" width="40" height="44" style="fill:${C.dough}"/><ellipse cx="212" cy="92" rx="10" ry="22" style="fill:${C.dough};stroke:${C.doughD};stroke-width:1.2"/>
      <path d="${(() => { let d = ''; for (let i = 0; i <= 60; i++) { const t = i / 60 * Math.PI * 6, r = 1 - i / 60; d += (i ? 'L' : 'M') + f1(212 + 8.5 * r * Math.cos(t)) + ' ' + f1(92 + 19 * r * Math.sin(t)); } return d; })()}" style="fill:none;stroke:${C.doughD};stroke-width:1.2"/>
      <path d="M224 58L224 126" style="stroke:${C.red};stroke-width:2;stroke-dasharray:4 3"/>${T(224, 50, 'きる', 'tx-s')}
      ${arrow(236, 92, 252, 92)}
      <circle cx="282" cy="92" r="28" style="fill:${C.dough}"/>
      ${bubbleSvg(scatter(254, 64, 56, 56, (x, y, r) => Math.hypot(x - 282, y - 92) < 25 - r, 34, 1.4, 2.3, 51, 1.3))}
      <circle ${ln} cx="282" cy="92" r="28"/>
      ${T(282, 140, 'あわの かずが', 'tx-s')}${T(282, 156, 'おおい めん', 'tx-s')}
      ${T(160, 184, 'まいて ちがう むきに きると、きめが こまかい', 'tx-s')}`,
  };

  F['br-compare-crumb'] = {
    alt: 'しょくパンは あなが こまかく そろって いるのが よい。フランスパンは おおきい あなと ちいさい あなが まじって いるのが よい',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 152, 192)}${panel(164, 4, 152, 192)}
      ${T(80, 26, 'しょくパン')}${T(240, 26, 'フランスパン')}
      <circle cx="80" cy="104" r="56" style="fill:${C.crumb}"/>
      ${holeSvg(scatter(24, 48, 112, 112, (x, y, r) => Math.hypot(x - 80, y - 104) < 52 - r, 120, 1.8, 3.2, 61, 1.6), { rot: 0.3 })}
      <circle ${ln} cx="80" cy="104" r="56"/>
      ${T(80, 178, 'こまかく そろう', 'tx-s')}
      <circle cx="240" cy="104" r="56" style="fill:${C.crumb}"/>
      ${(() => { const big = scatter(184, 48, 112, 112, (x, y, r) => Math.hypot(x - 240, y - 104) < 50 - r, 7, 7, 15, 71, 4); const sm = scatter(184, 48, 112, 112, (x, y, r) => Math.hypot(x - 240, y - 104) < 51 - r && !big.some(p => Math.hypot(p.x - x, p.y - y) < p.r + r + 3), 30, 1.8, 4, 72, 2.4); return holeSvg([...big, ...sm]); })()}
      <circle ${ln} cx="240" cy="104" r="56"/>
      ${T(240, 178, 'おおきい あなと ちいさい あな', 'tx-s')}`,
  };

  F['br-look-compare'] = {
    alt: 'みてみよう：しょくパンと フランスパンの きりくちを ならべて、どっちの あなが おおきいか、そろって いるかを よそうしてから みくらべる。パンを きるのは おとな',
    box: '0 0 320 210',
    svg: `${panel(4, 4, 312, 202)}
      <ellipse cx="160" cy="150" rx="146" ry="30" style="fill:#ffffff;stroke:#d9d2bf;stroke-width:2"/>
      ${shokupan(96, 106, 86, { seed: 33 })}
      ${baguette(226, 116, 52, 38, { seed: 9 })}
      ${lens(272, 64, 18)}
      ${T(160, 26, 'どっちの あなが そろってる？', 'tx')}
      ${T(160, 196, 'きるのは おとな・ナイフは さわらない', 'tx-s')}`,
  };

  F['br-look-sponge'] = {
    alt: 'みてみよう：きりくちの あなを むしめがねで のぞくと、あなの かべに すきまが あいて、となりの あなと つながって いる ところが ないか さがす',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      ${shokupan(76, 104, 104, { seed: 44 })}
      <circle cx="92" cy="96" r="14" style="fill:none;stroke:#5b5a52;stroke-width:2"/>
      <path d="M104 88L176 52M104 106L176 152" style="stroke:#9a9a90;stroke-width:1.4;stroke-dasharray:4 3"/>
      <circle cx="232" cy="102" r="64" style="fill:${C.crumb}"/>
      <ellipse cx="204" cy="88" rx="26" ry="20" style="fill:${C.hole}"/><ellipse cx="256" cy="90" rx="22" ry="18" style="fill:${C.hole}"/><ellipse cx="228" cy="132" rx="24" ry="16" style="fill:${C.hole}"/>
      <ellipse cx="231" cy="88" rx="8" ry="6" style="fill:${C.holeD}"/><ellipse cx="216" cy="111" rx="6" ry="7" style="fill:${C.holeD}"/>
      ${arrow(296, 40, 240, 82, C.red, 2)}
      <circle ${ln} cx="232" cy="102" r="64"/>
      <circle cx="232" cy="102" r="64" style="fill:none;stroke:#5b5a52;stroke-width:3.4"/>
      ${T(270, 184, 'つながって いる？', 'tx-s')}`,
  };
  window.AHA_BREAD = { T, C, panel, arrow, f1, cross, check, shokupan, baguette, doughBlob, bowl, yeast, gas, alc, lens, thermo, film, glutenNet, scatter, holeSvg, bubbleSvg, rng, sugarCube, ln };
})();
