// みかんの なかは、どうして ちいさな ふくろ（ふさ）に わかれて いるの？（trivia/mikan-segments.md）
// ふさは はなの めしべの ねもと（しぼう）が そだった もの → しぼうは はじめから へやに わかれて いる（へやの かず＝ふさの かず）
// → はなびらが おちると しぼうが みに → ふくろの まくは へやの かべ → つぶつぶは かべから はえて へやを うめる → 3つの だんかい
// → たねは うちがわの かど → うんしゅうみかんに たねが ない わけ → へたの うらの ぼつぼつ＝ふさの かず → ほかの かんきつ → みてみよう。
// 色の約束：かわ＝だいだい、しぼう・わかい み＝みどり、ふくろの まく（へやの かべ）＝しろい ふちどり、つぶつぶ＝うすい だいだい、たね＝クリームに ちゃいろの ふち、かふん＝きいろ
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const C = {
    peel: '#e8913a', peelD: '#c9702a', albedo: '#fbf1dc', seg: '#f7bd62', segD: '#e3a04a', sac: '#f9cf86', sacD: '#e9ad5c',
    mem: '#fffdf8', memL: '#cdbb98', seed: '#f6eed6', seedD: '#a8814f', green: '#7fb48f', greenD: '#2e8a63', ovary: '#a9cf9a', room: '#eef6e6',
    petal: '#ffffff', petalL: '#c9c2b0', pollen: '#e5b844', red: '#c9634e', paper: '#faf6ec', sky: '#eef5f7', skin: '#f3d9c2',
    grape: '#f2d27a', grapeD: '#d9b04a', grapeIn: '#f4a98f', orange: '#ef9a3c', heta: '#efe0b4', wood: '#8a6a4a', knife: '#b8bec4',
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
  const cross = (x, y, r = 8) => `<path d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" style="stroke:${C.red};stroke-width:3.2;stroke-linecap:round"/>`;
  const check = (x, y) => `<path d="M${x - 8} ${y}L${x - 2} ${y + 7}L${x + 9} ${y - 7}" style="fill:none;stroke:${C.greenD};stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round"/>`;
  const P = (cx, cy, rr, a) => `${f1(cx + rr * Math.cos(a))} ${f1(cy + rr * Math.sin(a))}`;

  // よこぎりの だんめん。n＝ふさの かず、hollow＝まんなかが あいて いる、seeds＝たね、hi＝めだたせる ふさ
  const section = (cx, cy, r, o = {}) => {
    const n = o.n || 10, peel = o.peel || C.peel, flesh = o.flesh || C.seg, sacC = o.sac || C.sac;
    const pt = o.pt ?? 0.08, al = o.albedo ?? 0.08, rin = r * (1 - pt - al), r0 = r * (o.core ?? (o.hollow ? 0.15 : 0.1));
    let s = `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:${peel}"/><circle cx="${cx}" cy="${cy}" r="${f1(r * (1 - pt))}" style="fill:${C.albedo}"/>`;
    for (let i = 0; i < n; i++) {
      const g = Math.min(0.035, 0.6 / n);
      const a0 = (i / n) * Math.PI * 2 - Math.PI / 2 + g, a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2 - g;
      const hi = o.hi === i;
      s += `<path d="M${P(cx, cy, r0, a0)}L${P(cx, cy, rin, a0)}A${f1(rin)} ${f1(rin)} 0 0 1 ${P(cx, cy, rin, a1)}L${P(cx, cy, r0, a1)}Z" style="fill:${hi ? '#f2a64a' : flesh};stroke:${C.mem};stroke-width:${o.memW || 1.4}"/>`;
      if (o.sacs !== false) {
        const k = Math.max(2, Math.round(30 / n));
        for (let j = 0; j < k; j++) {
          const am = a0 + (a1 - a0) * ((j + 0.5) / k);
          for (const rr of [0.45, 0.7]) {
            const x = cx + (r0 + (rin - r0) * rr) * Math.cos(am), y = cy + (r0 + (rin - r0) * rr) * Math.sin(am);
            s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1((rin - r0) * 0.12)}" ry="${f1(Math.max(0.8, (rin - r0) * 0.04))}" transform="rotate(${f1(am * 180 / Math.PI)} ${f1(x)} ${f1(y)})" style="fill:${sacC}" opacity="0.9"/>`;
          }
        }
      }
      if (o.seeds && (o.seeds === true || o.seeds.includes(i))) {
        const am = (a0 + a1) / 2, rr = r0 + (rin - r0) * 0.2;
        const x = cx + rr * Math.cos(am), y = cy + rr * Math.sin(am);
        s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1((rin - r0) * 0.15)}" ry="${f1((rin - r0) * 0.08 + 0.6)}" transform="rotate(${f1(am * 180 / Math.PI)} ${f1(x)} ${f1(y)})" style="fill:${C.seed};stroke:${C.seedD};stroke-width:1.2"/>`;
      }
    }
    if (o.hollow) {
      const pts = [];
      for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 - Math.PI / 2; pts.push(P(cx, cy, r0 * 0.95, a)); pts.push(P(cx, cy, r0 * 0.55, a + Math.PI / n)); }
      s += `<circle cx="${cx}" cy="${cy}" r="${f1(r0)}" style="fill:${C.albedo}"/><path d="M${pts.join('L')}Z" style="fill:#fffaf0;stroke:${C.memL};stroke-width:1"/>`;
    } else {
      s += `<circle cx="${cx}" cy="${cy}" r="${f1(r0)}" style="fill:${C.albedo}"/>`;
    }
    s += `<circle ${ln} cx="${cx}" cy="${cy}" r="${r}"/>`;
    return s;
  };
  // しぼうの だんめん（みどり）。n＝へやの かず、へやの うちがわに ちいさな たねの もと
  const ovarySec = (cx, cy, r, n = 10) => {
    let s = `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:${C.ovary}"/>`;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 - Math.PI / 2;
      const x = cx + r * 0.55 * Math.cos(a), y = cy + r * 0.55 * Math.sin(a);
      s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(r * 0.24)}" ry="${f1(r * 0.13)}" transform="rotate(${f1(a * 180 / Math.PI)} ${f1(x)} ${f1(y)})" style="fill:${C.room};stroke:${C.greenD};stroke-width:1"/>`;
      const ox = cx + r * 0.4 * Math.cos(a), oy = cy + r * 0.4 * Math.sin(a);
      s += `<circle cx="${f1(ox)}" cy="${f1(oy)}" r="${f1(r * 0.05 + 0.6)}" style="fill:#ffffff;stroke:${C.greenD};stroke-width:0.8"/>`;
    }
    s += `<circle ${ln} cx="${cx}" cy="${cy}" r="${r}"/>`;
    return s;
  };
  // はな（うえから）
  const flower = (cx, cy, s = 1) => {
    let g = `<g transform="translate(${cx} ${cy}) scale(${s})">`;
    [0, 72, 144, 216, 288].forEach(a => { g += `<ellipse transform="rotate(${a}) translate(0 -22)" cx="0" cy="0" rx="10" ry="17" style="fill:${C.petal};stroke:${C.petalL};stroke-width:1.2"/>`; });
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g += `<path d="M0 0L${f1(12 * Math.cos(a))} ${f1(12 * Math.sin(a))}" style="stroke:#d8cfa0;stroke-width:1.2"/><circle cx="${f1(12 * Math.cos(a))}" cy="${f1(12 * Math.sin(a))}" r="2.2" style="fill:${C.pollen}"/>`; }
    g += `<circle r="6" style="fill:${C.green}"/><circle r="6" class="ln thin"/></g>`;
    return g;
  };
  // めしべ（よこから）。x,y は しぼうの まんなか
  const pistil = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -14L0 -52" style="stroke:${C.greenD};stroke-width:4;stroke-linecap:round"/><ellipse cx="0" cy="-56" rx="7" ry="5" style="fill:${C.pollen};stroke:#8a7a3a;stroke-width:1"/><ellipse cx="0" cy="0" rx="17" ry="15" style="fill:${C.ovary}"/><ellipse class="ln thin" cx="0" cy="0" rx="17" ry="15"/><path d="M-26 14Q0 22 26 14" style="fill:none;stroke:${C.greenD};stroke-width:3;stroke-linecap:round"/></g>`;
  // まるごとの みかん（うえから）。dots＝へたを とった あとの ぼつぼつの かず
  const wholeTop = (cx, cy, r, o = {}) => {
    let s = `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:${o.green ? C.green : C.peel}"/>`;
    [[-0.5, -0.3], [0.45, -0.45], [0.55, 0.3], [-0.35, 0.55], [0.1, 0.62], [-0.62, 0.15], [0.2, -0.65]].forEach(([a, b]) => { s += `<circle cx="${f1(cx + a * r)}" cy="${f1(cy + b * r)}" r="${f1(r * 0.03 + 0.6)}" style="fill:${C.peelD}" opacity="0.55"/>`; });
    if (o.dots) {
      const rd = r * (o.disc || 0.3);
      s += `<circle cx="${cx}" cy="${cy}" r="${f1(rd)}" style="fill:${C.heta};stroke:${C.peelD};stroke-width:1"/>`;
      for (let i = 0; i < o.dots; i++) { const a = i / o.dots * Math.PI * 2 - Math.PI / 2; s += `<circle cx="${f1(cx + rd * 0.66 * Math.cos(a))}" cy="${f1(cy + rd * 0.66 * Math.sin(a))}" r="${f1(rd * 0.12 + 0.5)}" style="fill:#d9b878;stroke:#a8814f;stroke-width:0.8"/>`; }
      s += `<circle cx="${cx}" cy="${cy}" r="${f1(rd * 0.18)}" style="fill:#d9b878"/>`;
    } else {
      s += `<circle cx="${cx}" cy="${cy}" r="${f1(r * 0.2)}" style="fill:${C.greenD}"/>`;
      [0, 72, 144, 216, 288].forEach(a => { s += `<ellipse transform="translate(${cx} ${cy}) rotate(${a}) translate(0 ${f1(-r * 0.2)})" rx="${f1(r * 0.07)}" ry="${f1(r * 0.12)}" style="fill:${C.greenD}"/>`; });
    }
    s += `<circle ${ln} cx="${cx}" cy="${cy}" r="${r}"/>`;
    return s;
  };
  // へた（とった もの、うらがえし）
  const hetaPiece = (x, y, r, n) => {
    let s = `<path d="M${x} ${y - r * 0.4}L${x} ${y - r * 1.6}" style="stroke:${C.wood};stroke-width:3;stroke-linecap:round"/>`;
    [0, 72, 144, 216, 288].forEach(a => { s += `<ellipse transform="translate(${x} ${y}) rotate(${a}) translate(0 ${f1(-r * 0.75)})" rx="${f1(r * 0.38)}" ry="${f1(r * 0.55)}" style="fill:${C.greenD}"/>`; });
    s += `<circle cx="${x}" cy="${y}" r="${f1(r * 0.75)}" style="fill:${C.heta};stroke:${C.greenD};stroke-width:1.2"/>`;
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 - Math.PI / 2; s += `<circle cx="${f1(x + r * 0.48 * Math.cos(a))}" cy="${f1(y + r * 0.48 * Math.sin(a))}" r="${f1(r * 0.09 + 0.5)}" style="fill:#d9b878;stroke:#a8814f;stroke-width:0.8"/>`; }
    return s;
  };
  // むいた みかん（よこから）
  const peeled = (cx, cy, rx, ry, n = 6) => {
    let s = `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" style="fill:${C.seg}"/>`;
    for (let i = 1; i < n; i++) { const k = -1 + 2 * i / n; s += `<path d="M${cx} ${cy - ry}Q${f1(cx + k * rx * 1.3)} ${cy} ${cx} ${cy + ry}" style="fill:none;stroke:${C.mem};stroke-width:2.4"/><path d="M${cx} ${cy - ry}Q${f1(cx + k * rx * 1.3)} ${cy} ${cx} ${cy + ry}" style="fill:none;stroke:${C.segD};stroke-width:0.8"/>`; }
    s += `<ellipse ${ln} cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
    return s;
  };
  // ふさ 1つ（よこから みた みかづき）。せなかが みぎ
  const seg = (x, y, h) => {
    const w = h * 0.6;
    const d = `M${x} ${y - h / 2}Q${f1(x + w * 1.9)} ${y} ${x} ${y + h / 2}Q${f1(x + w * 0.3)} ${y} ${x} ${y - h / 2}Z`;
    return `<path d="${d}" style="fill:${C.seg};stroke:${C.mem};stroke-width:2"/><path ${ln} d="${d}"/>`;
  };
  // へや 1つ（くさび がた、うえが せなか）。stage 0〜3 で つぶつぶが のびる
  const room = (cx, top, h, stage) => {
    const half = h * 0.42, bot = top + h;
    const d = `M${cx} ${bot}L${f1(cx - half)} ${f1(top + h * 0.12)}Q${cx} ${f1(top - h * 0.1)} ${f1(cx + half)} ${f1(top + h * 0.12)}Z`;
    let s = `<path d="${d}" style="fill:${stage === 0 ? C.room : '#fff4e2'}"/>`;
    const L = [0, 0.18, 0.45, 0.78][stage];
    if (L > 0) {
      const xs = [-0.6, -0.3, 0, 0.3, 0.6];
      xs.forEach(k => {
        const x0 = cx + k * half * 0.92, y0 = top + h * (0.12 - 0.2 * (1 - k * k) * 0.5) + 2;
        const len = h * L * (1 - 0.35 * Math.abs(k));
        s += `<path d="M${f1(x0)} ${f1(y0)}L${f1(x0 + (cx - x0) * 0.25 * L)} ${f1(y0 + len * 0.45)}" style="stroke:${C.sacD};stroke-width:1.4"/>`;
        s += `<ellipse cx="${f1(x0 + (cx - x0) * 0.3 * L)}" cy="${f1(y0 + len * 0.62)}" rx="${f1(2 + 5 * L)}" ry="${f1(len * 0.3 + 1)}" style="fill:${C.sac};stroke:${C.sacD};stroke-width:0.8"/>`;
      });
      if (stage >= 2) {
        [-1, 1].forEach(sd => {
          const x0 = cx + sd * half * 0.55, y0 = top + h * 0.48;
          const len = h * L * 0.3;
          s += `<ellipse cx="${f1(x0 - sd * len * 0.6)}" cy="${f1(y0 + 2)}" rx="${f1(len * 0.55 + 1)}" ry="${f1(2 + 3 * L)}" style="fill:${C.sac};stroke:${C.sacD};stroke-width:0.8"/>`;
        });
      }
    }
    s += `<path d="${d}" style="fill:none;stroke:${C.memL};stroke-width:3"/><path d="${d}" style="fill:none;stroke:${C.mem};stroke-width:1.6"/>`;
    return s;
  };
  // つぶつぶ 1つ（ふくろの なかの さいぼう つき）
  const sacBig = (x, y, h, o = {}) => {
    const bw = h * 0.28, st = h * 0.3;
    const d = `M${x - 2} ${y}L${x - 2} ${f1(y - st)}C${f1(x - bw)} ${f1(y - st - h * 0.12)} ${f1(x - bw)} ${f1(y - h)} ${x} ${f1(y - h)}C${f1(x + bw)} ${f1(y - h)} ${f1(x + bw)} ${f1(y - st - h * 0.12)} ${x + 2} ${f1(y - st)}L${x + 2} ${y}Z`;
    let s = `<path d="${d}" style="fill:${o.fill || C.sac}"/>`;
    const cs = o.cells || 0;
    if (cs) {
      const rr = o.cellR || 2.6;
      for (let iy = 0; iy < cs; iy++) for (let ix = -2; ix <= 2; ix++) {
        const yy = y - st - (h - st) * (iy + 0.5) / cs, wv = bw * 0.75 * Math.sin(Math.PI * (iy + 0.5) / cs);
        const xx = x + ix * wv / 2.2;
        if (Math.abs(xx - x) <= wv) s += `<circle cx="${f1(xx)}" cy="${f1(yy)}" r="${f1(rr)}" style="fill:none;stroke:${C.sacD};stroke-width:0.8"/>`;
      }
    }
    if (o.sugar) [[0, 0.3], [-0.4, 0.45], [0.4, 0.5], [0, 0.62], [-0.3, 0.75], [0.3, 0.78], [0, 0.88]].forEach(([fx, fy]) => { s += `<circle cx="${f1(x + fx * bw)}" cy="${f1(y - st - (h - st) * fy)}" r="2.4" style="fill:${C.pollen}"/>`; });
    s += `<path ${ln} d="${d}"/>`;
    return s;
  };
  const pollenDots = (x, y) => [[0, 0], [8, -5], [15, 2], [6, 7], [-7, 5], [-5, -6]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="2.6" style="fill:${C.pollen};stroke:#a8902a;stroke-width:0.6"/>`).join('');
  const knife = (x, y, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0L52 0Q60 -2 62 -9L0 -9Z" style="fill:${C.knife}"/><path class="ln thin" d="M0 0L52 0Q60 -2 62 -9L0 -9Z"/><rect x="-30" y="-10" width="30" height="11" rx="3" style="fill:${C.wood}"/></g>`;
  const lens = (x, y, r = 16) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#ffffff" opacity="0.35"/><circle cx="${x}" cy="${y}" r="${r}" style="fill:none;stroke:#5b5a52;stroke-width:3"/><path d="M${f1(x + r * 0.7)} ${f1(y + r * 0.7)}L${f1(x + r * 1.5)} ${f1(y + r * 1.5)}" style="stroke:${C.wood};stroke-width:6;stroke-linecap:round"/>`;
  const hand = (x, y, s = 1, flip = false) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><path d="M-30 18Q-12 8 -2 4Q8 0 12 6Q14 12 6 14L-4 18Q-14 26 -30 28Z" style="fill:${C.skin}"/><path ${ln} d="M-30 18Q-12 8 -2 4Q8 0 12 6Q14 12 6 14L-4 18Q-14 26 -30 28"/></g>`;

  F['mikan-segments'] = {
    alt: 'みかんの かわを むくと、なかは ちいさな ふくろ（ふさ）に わかれて いて、1つずつ はずせる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      ${peeled(118, 104, 70, 64, 7)}
      ${seg(236, 104, 96)}
      ${arrow(196, 70, 226, 62)}
      ${T(270, 38, 'ふさ', 'tx')}${T(286, 182, 'なぜ？', 'tx-b')}
      ${T(118, 190, 'むいた みかん', 'tx-s')}`,
  };

  F['ms-ovary'] = {
    alt: 'みかんの ふさは、はなの まんなかに ある めしべの ねもと（しぼう）が そだった もの',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.sky, 0.8)}
      ${flower(58, 88, 1.1)}${T(58, 166, 'みかんの はな', 'tx-s')}
      ${arrow(98, 88, 120, 88)}
      ${pistil(162, 112, 1.1)}
      ${T(196, 52, 'めしべ', 'tx-s', 'start')}
      ${T(162, 166, 'ねもと（しぼう）', 'tx-s')}
      ${arrow(204, 102, 236, 102)}
      ${wholeTop(272, 100, 30, { green: true })}${T(272, 166, 'みかんの み', 'tx-s')}`,
  };

  F['ms-rooms'] = {
    alt: 'しぼうを よこに きると、はじめから ちいさな へやに わかれて いる。へやの かずだけ、ふさが できる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      ${ovarySec(78, 92, 54, 10)}${T(78, 168, 'しぼう（はなの とき）', 'tx-s')}
      ${arrow(142, 92, 170, 92)}
      ${section(238, 92, 66, { n: 10, hollow: true })}${T(238, 176, 'みかん', 'tx-s')}
      ${T(160, 192, 'へやの かず ＝ ふさの かず', 'tx-s')}`,
  };

  F['ms-petal-fall'] = {
    alt: 'はなびらが おちると、のこった めしべの ねもと（しぼう）が みどりの ちいさな みに なって ふくらむ',
    box: '0 0 320 170',
    svg: `${panel(4, 4, 312, 162, C.sky, 0.8)}
      ${pistil(56, 98, 0.85)}
      ${[[-34, -10, -30], [30, -8, 40], [-30, 26, -60], [32, 24, 70]].map(([dx, dy, a]) => `<ellipse transform="translate(${56 + dx} ${98 + dy}) rotate(${a})" rx="8" ry="13" style="fill:${C.petal};stroke:${C.petalL};stroke-width:1.2"/>`).join('')}
      ${T(56, 152, 'さいた はな', 'tx-s')}
      ${arrow(96, 92, 120, 92)}
      ${pistil(160, 98, 0.85)}
      ${[[-30, 50, 80], [24, 52, -70], [2, 54, 10]].map(([dx, dy, a]) => `<ellipse transform="translate(${160 + dx} ${98 + dy - 10}) rotate(${a})" rx="7" ry="12" style="fill:${C.petal};stroke:${C.petalL};stroke-width:1.2" opacity="0.8"/>`).join('')}
      ${T(160, 24, 'はなびらが おちる', 'tx-s')}
      ${arrow(200, 92, 224, 92)}
      <ellipse cx="268" cy="96" rx="30" ry="27" style="fill:${C.green}"/><ellipse class="ln thin" cx="268" cy="96" rx="30" ry="27"/>
      <path d="M268 69L268 58" style="stroke:${C.greenD};stroke-width:3;stroke-linecap:round"/>
      ${T(268, 152, 'しぼうが みに', 'tx-s')}`,
  };

  F['ms-membrane'] = {
    alt: 'ふさの ふくろの うすい まくは、へやと へやを しきる かべ。なかに つぶつぶが つまって いる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      ${section(86, 100, 72, { n: 10, hi: 1 })}
      <circle cx="122" cy="44" r="14" style="fill:none;stroke:#5b5a52;stroke-width:1.6;stroke-dasharray:3 3"/>
      ${arrow(140, 46, 172, 64)}
      <g transform="translate(232 112)">
        <path d="M0 64L-46 -36Q0 -60 46 -36Z" style="fill:#fff4e2"/>
        ${[[-26, -26], [-8, -32], [10, -32], [28, -26], [-18, -6], [0, -10], [18, -6], [-8, 16], [8, 16], [0, 38]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="11" style="fill:${C.sac};stroke:${C.sacD};stroke-width:0.8"/>`).join('')}
        <path d="M0 64L-46 -36Q0 -60 46 -36Z" style="fill:none;stroke:${C.memL};stroke-width:5"/>
        <path d="M0 64L-46 -36Q0 -60 46 -36Z" style="fill:none;stroke:${C.mem};stroke-width:3"/>
      </g>
      ${arrow(296, 130, 262, 130)}${T(300, 120, 'まく', 'tx-s', 'end')}${T(300, 150, '（かべ）', 'tx-s', 'end')}
      ${T(232, 192, 'なかに つぶつぶ', 'tx-s')}`,
  };

  F['ms-sac-grow'] = {
    alt: 'つぶつぶは、へやの かべ（おもに せなかがわ）から ちいさな でっぱりとして はえて、のびて、へやを いっぱいに うめる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${room(58, 46, 100, 1)}${room(160, 46, 100, 2)}${room(262, 46, 100, 3)}
      ${arrow(98, 98, 118, 98)}${arrow(200, 98, 220, 98)}
      ${T(58, 30, 'せなか', 'tx-s')}
      ${T(58, 170, 'はなの ころ', 'tx-s')}${T(160, 170, 'のびる', 'tx-s')}${T(262, 170, 'いっぱい', 'tx-s')}`,
  };

  F['ms-stages'] = {
    alt: 'みが そだつ 3つの だんかい。1 つぶつぶの さいぼうが ふえる、2 さいぼうが ふくらんで みずが たまる、3 じゅくして あまく なる',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172)}
      ${sacBig(58, 140, 52, { cells: 6, cellR: 1.8 })}
      ${sacBig(160, 140, 96, { cells: 6, cellR: 4.6, fill: '#fbe3b8' })}
      ${sacBig(262, 140, 100, { fill: '#f7b24e', sugar: true })}
      ${arrow(90, 110, 112, 110)}${arrow(196, 110, 220, 110)}
      ${T(58, 162, '1 ふえる', 'tx-s')}${T(160, 162, '2 ふくらむ', 'tx-s')}${T(262, 162, '3 じゅくす', 'tx-s')}`,
  };

  F['ms-seed-place'] = {
    alt: 'たねの ある かんきつを よこに きると、たねは ふさの うちがわの かど（まんなかの ちかく）に ついて いる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      ${section(110, 100, 82, { n: 10, seeds: [0, 1, 3, 4, 6, 8, 9], peel: '#eaa53e', core: 0.12 })}
      ${arrow(232, 82, 128, 92)}${T(238, 78, 'たね', 'tx', 'start')}
      ${T(238, 104, 'まんなかに', 'tx-s', 'start')}${T(238, 122, 'ちかい かど', 'tx-s', 'start')}`,
  };

  F['ms-seedless'] = {
    alt: 'たねが できる ときは、かふんが めしべに ついて しぼうの なかで たねが そだつ。うんしゅうみかんは かふんが うまく できず、うけなくても しぼうが ふとって たねの ない みに なる',
    box: '0 0 320 210',
    svg: `${panel(4, 4, 312, 202)}
      ${T(80, 24, 'たねが できる', 'tx-s')}${T(240, 24, 'うんしゅうみかん', 'tx-s')}
      <path d="M160 14L160 196" style="stroke:#c9c2b0;stroke-width:1.4;stroke-dasharray:4 4"/>
      ${pollenDots(36, 46)}${arrow(56, 52, 72, 62)}${pistil(84, 112, 0.7)}
      ${arrow(84, 132, 84, 146)}
      ${section(84, 174, 22, { n: 8, seeds: true, sacs: false, pt: 0.1, albedo: 0.06 })}
      ${T(28, 112, 'かふん', 'tx-s', 'start')}
      ${pollenDots(196, 46)}${cross(204, 48, 12)}${pistil(244, 112, 0.7)}
      ${T(188, 80, 'できない', 'tx-s', 'start')}
      ${arrow(244, 132, 244, 146)}
      ${section(244, 174, 22, { n: 8, sacs: false, pt: 0.1, albedo: 0.06 })}
      ${T(216, 180, 'たね なし', 'tx-s', 'end')}${T(58, 180, 'たね あり', 'tx-s', 'end')}`,
  };

  F['ms-kishu'] = {
    alt: 'うんしゅうみかんの おやの きしゅうみかんは、みが ちいさく、たねが たくさん はいる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${section(82, 92, 44, { n: 9, seeds: true, sacs: false, pt: 0.1, albedo: 0.05, core: 0.12 })}
      ${T(82, 158, 'きしゅうみかん', 'tx-s')}${T(82, 176, 'ちいさい・たね たくさん', 'tx-s')}
      ${section(232, 92, 62, { n: 10, hollow: true })}
      ${T(232, 172, 'うんしゅうみかん', 'tx-s')}`,
  };

  F['ms-heta-dots'] = {
    alt: 'へたを とって うらを みると、ぼつぼつが わに なって ならんで いる。この ぼつぼつの かずと、ふさの かずは おなじ',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      ${wholeTop(82, 96, 62, { dots: 10, disc: 0.42 })}
      ${T(82, 182, 'へたを とった あと', 'tx-s')}
      ${arrow(152, 96, 176, 96)}
      ${section(244, 96, 62, { n: 10, hollow: true })}
      ${T(244, 182, 'ふさ', 'tx-s')}
      ${T(160, 26, 'ぼつぼつ ＝ ふさ', 'tx-s')}`,
  };

  F['ms-compare'] = {
    alt: 'ふさの かずは かんきつで ちがう。きんかんは 3〜5、かんきつの おおくは 8〜15、グレープフルーツや ぶんたんは 17〜18 の ことも ある',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${section(48, 96, 22, { n: 4, peel: '#f0a531', sacs: false, core: 0.14 })}
      ${T(48, 138, 'きんかん', 'tx-s')}${T(48, 156, '3〜5', 'tx-s')}
      ${section(138, 96, 46, { n: 10 })}
      ${T(138, 160, 'かんきつの おおく', 'tx-s')}${T(138, 178, '8〜15', 'tx-s')}
      ${section(256, 96, 56, { n: 17, peel: C.grape, flesh: C.grapeIn, sac: '#f8c4b2', core: 0.08 })}
      ${T(256, 168, 'グレープフルーツ', 'tx-s')}${T(256, 184, '17〜18の ことも', 'tx-s')}`,
  };

  F['ms-ten-bags'] = {
    alt: 'えひめけんの しりょうでは、ふさが 10 いじょう ある みかんが おいしい ようだ と いう',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      ${section(160, 86, 62, { n: 12, hollow: true })}
      ${T(160, 192, 'ふさ 10 いじょう', 'tx-s')}
      ${[...Array(12)].map((_, i) => { const a = (i + 0.5) / 12 * Math.PI * 2 - Math.PI / 2; return T(f1(160 + 76 * Math.cos(a)), f1(91 + 76 * Math.sin(a)), i + 1, 'tx-s'); }).join('')}`,
  };

  F['ms-center'] = {
    alt: 'よこに きった とき、みかんの なかまは まんなかが あいて いる ことが おおく、オレンジや グレープフルーツは まんなかが つまって いる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${section(84, 92, 62, { n: 10, hollow: true, core: 0.2 })}
      ${T(84, 172, 'みかん：あいて いる', 'tx-s')}
      ${section(238, 92, 62, { n: 11, peel: C.orange, core: 0.14 })}
      ${T(238, 172, 'オレンジ：つまって いる', 'tx-s')}`,
  };

  F['ms-look-count'] = {
    alt: 'みてみよう。へたを とって うらの ぼつぼつを かぞえる。つぎに かわを むいて ふさを かぞえ、おなじか くらべる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.sky, 0.8)}
      ${hetaPiece(62, 92, 30, 10)}
      ${T(62, 152, '1 へたの うら', 'tx-s')}${T(62, 170, 'ぼつぼつを かぞえる', 'tx-s')}
      ${arrow(110, 92, 134, 92)}
      ${peeled(200, 92, 52, 48, 10)}
      ${T(200, 162, '2 むいて ふさを かぞえる', 'tx-s')}
      ${T(276, 40, '？', 'tx-b')}${T(160, 188, 'おなじ かずかな？', 'tx-s')}`,
  };

  F['ms-look-center'] = {
    alt: 'みてみよう。おとなに よこに きって もらい、まんなかが あいて いるか、たねが うちがわの かどに あるかを むしめがねで みる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.sky, 0.8)}
      ${section(92, 96, 60, { n: 10, hollow: true, core: 0.2 })}
      ${section(228, 96, 60, { n: 10, seeds: [0, 2, 5, 7], peel: '#eaa53e', core: 0.13 })}
      ${lens(228, 96, 22)}
      ${T(92, 176, 'まんなかは？', 'tx-s')}${T(228, 176, 'たねは どこ？', 'tx-s')}
      ${knife(44, 30, 0)}${T(116, 26, 'きるのは おとな', 'tx-s', 'start')}`,
  };
})();
