// かさ の つづき（1）：かさとは なにか（trivia/umbrella-basics.md）の え。
// ほかの かさの え（figures-umbrella3.js, figures-umbrella4.js）でも つかう どうぐを window.AHA_UMBKIT に おく。
// 色の約束：なかぼう＝はいいろ、おやぼね＝あお、うけぼね＝だいだい、したろくろ＝あか、ぬの＝うすき。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const f = v => (+v).toFixed(1);
  const rad = d => (d * Math.PI) / 180;
  const C = {
    shaft: '#8a8f94', rib: '#6a98bd', str: '#e09d62', run: '#c9634e', notch: '#8f83bf', ok: '#2e8a63', ng: '#c9634e',
    cloth: '#f0e2b0', clothD: '#d9c48a', skin: '#f3d9c2', wood: '#b0835a', woodD: '#7d5a3a', hair: '#5a4a3a',
    shirt: '#6a98bd', shirt2: '#e3aab2', pale: '#cde2e8', water: '#6a98bd', yellow: '#e5b844', red: '#c9634e', green: '#2e8a63',
    purple: '#8f83bf', gray: '#b9bdc0', grayD: '#6f757a', paper: '#c9634e', bamboo: '#b5a05a', white: '#ffffff', vinyl: '#e8eef0'
  };
  const ln = d => `<path class="ln thin" vector-effect="non-scaling-stroke" d="${d}"/>`;
  const shape = (d, fill) => `<path d="${d}" style="fill:${fill}"/>${ln(d)}`;
  const panel = (x, y, w, h, fill = '#ffffff', o = 0.55) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill}" opacity="${o}"/><rect class="ln thin s-soft" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  const A = (d, c = '#8a8f94', w = 2.2) => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;marker-end:url(#ah)"/>`;
  const bar = (x1, y1, x2, y2, c, w = 4) => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" style="stroke:${c};stroke-width:${w};stroke-linecap:round"/>`;
  const lead = (x1, y1, x2, y2) => `<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" style="fill:none;stroke:#8a8f94;stroke-width:1.1"/>`;
  const dot = (x, y, r, c) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" style="fill:${c}"/>`;
  const no = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.ng}"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}M${x + r * 0.4} ${y - r * 0.4}l${-r * 0.8} ${r * 0.8}" style="stroke:#fff;stroke-width:2;stroke-linecap:round"/>`;
  const ok = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.ok}"/><circle cx="${x}" cy="${y}" r="${r * 0.45}" style="fill:none;stroke:#fff;stroke-width:2"/>`;
  const sun = (x, y, r = 12) => `${Array.from({ length: 8 }, (_, i) => { const a = rad(i * 45); return bar(x + Math.cos(a) * (r + 3), y + Math.sin(a) * (r + 3), x + Math.cos(a) * (r + 8), y + Math.sin(a) * (r + 8), C.yellow, 2.4); }).join('')}<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.yellow}"/>`;
  const cloud = (x, y, s = 1, c = '#c9cdd0') => `<path d="M${f(x - 26 * s)} ${f(y + 8 * s)}Q${f(x - 34 * s)} ${f(y - 6 * s)} ${f(x - 18 * s)} ${f(y - 8 * s)}Q${f(x - 12 * s)} ${f(y - 22 * s)} ${f(x + 4 * s)} ${f(y - 16 * s)}Q${f(x + 20 * s)} ${f(y - 24 * s)} ${f(x + 24 * s)} ${f(y - 6 * s)}Q${f(x + 36 * s)} ${f(y - 2 * s)} ${f(x + 28 * s)} ${f(y + 8 * s)}Z" style="fill:${c}"/>`;
  const rain = (x, y, w, h, n = 6) => Array.from({ length: n }, (_, i) => bar(x + (w * i) / (n - 1), y + (i % 2) * 8, x + (w * i) / (n - 1) - 3, y + (i % 2) * 8 + h * 0.4, C.water, 1.8)).join('');
  const drop = (x, y, r = 5, c = C.water) => `<path d="M${f(x)} ${f(y - r * 1.8)}Q${f(x + r * 1.1)} ${f(y - r * 0.4)} ${f(x + r)} ${f(y + r * 0.2)}A${r} ${r} 0 0 1 ${f(x - r)} ${f(y + r * 0.2)}Q${f(x - r * 1.1)} ${f(y - r * 0.4)} ${f(x)} ${f(y - r * 1.8)}Z" style="fill:${c}"/>`;

  // よこから みた ひらいた かさ（cx：なかぼう、yN：てっぺん、w：はば の はんぶん、h：ふくらみ、H：なかぼうの ながさ）
  const side = (cx, yN, w, o = {}) => {
    const h = o.h || w * 0.42, H = o.H || w * 1.1, n = o.n || 4, cl = o.cloth || C.cloth, cd = o.clothD || C.clothD;
    let s = '';
    const yE = yN + h;
    // ぬの（ふちは なみがた）
    let back = '';
    for (let i = n * 2; i > 0; i--) {
      const x0 = cx - w + (2 * w * i) / (n * 2), x1 = cx - w + (2 * w * (i - 1)) / (n * 2);
      back += `Q${f((x0 + x1) / 2)} ${f(yE - 7 * (w / 70))} ${f(x1)} ${f(yE)}`;
    }
    s += `<path d="M${f(cx - w)} ${f(yE)}Q${f(cx - w * 0.8)} ${f(yN)} ${f(cx)} ${f(yN)}Q${f(cx + w * 0.8)} ${f(yN)} ${f(cx + w)} ${f(yE)}${back}Z" style="fill:${cl};stroke:${cd};stroke-width:1.2"/>`;
    // ほねの すじ
    if (o.ribs !== false) for (let i = 1; i < n * 2; i++) {
      const x = cx - w + (2 * w * i) / (n * 2);
      s += `<path d="M${f(cx)} ${f(yN)}Q${f(cx + (x - cx) * 0.7)} ${f(yN + h * 0.15)} ${f(x)} ${f(yE)}" style="fill:none;stroke:${cd};stroke-width:1"/>`;
    }
    if (o.shaft !== false) {
      s += bar(cx, yN - 10, cx, yN + H, C.shaft, 3);
      s += `<path d="M${f(cx)} ${f(yN + H)}v6q0 10 -9 10q-7 0 -7 -7" style="fill:none;stroke:${o.handle || C.wood};stroke-width:4.5;stroke-linecap:round"/>`;
    }
    if (o.tips) for (let i = 0; i <= n * 2; i += 1) if (i % 1 === 0) s += dot(cx - w + (2 * w * i) / (n * 2), yE, 2.4, o.tipC || C.woodD);
    return s;
  };
  // とじた ながい かさ（たて）。x：なかぼう、y：いしづきの さき、L：ながさ
  const closed = (x, y, L = 150, o = {}) => {
    const cl = o.cloth || C.rib, w = o.w || 11;
    let s = bar(x, y, x, y + L, C.shaft, 3);
    s += shape(`M${f(x)} ${f(y + 10)}Q${f(x + w)} ${f(y + L * 0.45)} ${f(x + w * 0.8)} ${f(y + L * 0.7)}L${f(x + 2)} ${f(y + L * 0.74)}L${f(x - 2)} ${f(y + L * 0.74)}L${f(x - w * 0.8)} ${f(y + L * 0.7)}Q${f(x - w)} ${f(y + L * 0.45)} ${f(x)} ${f(y + 10)}Z`, cl);
    if (o.band !== false) s += `<rect x="${f(x - w * 0.85)}" y="${f(y + L * 0.42)}" width="${f(w * 1.7)}" height="6" rx="2" style="fill:${o.bandC || C.notch}"/>`;
    s += `<path d="M${f(x)} ${f(y + L)}v6q0 12 -11 12q-8 0 -8 -8" style="fill:none;stroke:${o.handle || C.wood};stroke-width:5;stroke-linecap:round"/>`;
    return s;
  };
  // うえから みた ひらいた かさ（n ほん）
  const top = (cx, cy, r, n = 8, o = {}) => {
    const cl = o.cloth || C.cloth, cd = o.clothD || C.clothD;
    let d = '';
    for (let i = 0; i < n; i++) {
      const a0 = rad(-90 + (360 * i) / n), a1 = rad(-90 + (360 * (i + 1)) / n), am = (a0 + a1) / 2;
      const p0 = [cx + r * Math.cos(a0), cy + r * Math.sin(a0)], p1 = [cx + r * Math.cos(a1), cy + r * Math.sin(a1)];
      const q = [cx + r * 0.86 * Math.cos(am), cy + r * 0.86 * Math.sin(am)];
      d += (i === 0 ? `M${f(p0[0])} ${f(p0[1])}` : '') + `Q${f(q[0])} ${f(q[1])} ${f(p1[0])} ${f(p1[1])}`;
    }
    let s = `<path d="${d}Z" style="fill:${cl};stroke:${cd};stroke-width:1.2"/>`;
    for (let i = 0; i < n; i++) {
      const a = rad(-90 + (360 * i) / n);
      s += `<path d="M${f(cx)} ${f(cy)}L${f(cx + r * Math.cos(a))} ${f(cy + r * Math.sin(a))}" style="stroke:${o.ribC || C.rib};stroke-width:${o.rw || 1.8}"/>`;
      if (o.tips !== false) s += dot(cx + r * Math.cos(a), cy + r * Math.sin(a), o.tr || 2.6, C.woodD);
    }
    s += dot(cx, cy, o.cr || 4, C.notch);
    return s;
  };
  // ひと（かんたん）
  const person = (x, yFoot, h, body, o = {}) => {
    const hr = h * 0.12, tp = yFoot - h;
    let s = `<circle cx="${f(x)}" cy="${f(tp + hr)}" r="${f(hr)}" style="fill:${C.skin}"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="${f(x)}" cy="${f(tp + hr)}" r="${f(hr)}"/>`;
    s += `<path d="M${f(x - hr)} ${f(tp + hr * 0.7)}Q${f(x)} ${f(tp - hr * 0.3)} ${f(x + hr)} ${f(tp + hr * 0.7)}" style="fill:${o.hair || C.hair}"/>`;
    s += shape(`M${f(x - h * 0.13)} ${f(tp + hr * 2.2)}H${f(x + h * 0.13)}L${f(x + h * 0.16)} ${f(yFoot - h * 0.36)}H${f(x - h * 0.16)}Z`, body);
    s += `<path d="M${f(x - h * 0.07)} ${f(yFoot - h * 0.36)}V${f(yFoot)}M${f(x + h * 0.07)} ${f(yFoot - h * 0.36)}V${f(yFoot)}" style="stroke:#5a5a5a;stroke-width:${f(h * 0.06)};stroke-linecap:round"/>`;
    return s;
  };
  // かさを さす ひと
  const holder = (x, yFoot, h, body, o = {}) => {
    const w = o.w || h * 0.55, yN = yFoot - h - h * 0.32;
    return person(x, yFoot, h, body, o) + side(x + (o.dx || 0), yN, w, { H: h * 0.62, n: o.n || 4, cloth: o.cloth, clothD: o.clothD, handle: o.handle }) +
      `<path d="M${f(x + h * 0.1)} ${f(yFoot - h * 0.66)}L${f(x + (o.dx || 0))} ${f(yN + h * 0.55)}" style="stroke:${C.skin};stroke-width:${f(h * 0.07)};stroke-linecap:round"/>`;
  };
  // ラベル（ふだ）
  const tag = (x, y, w, h, lines, o = {}) => shape(`M${x} ${y}H${x + w}V${y + h}H${x}Z`, o.fill || '#ffffff') +
    lines.map((t, i) => T(x + w / 2, y + 18 + i * 16, t, i === 0 && o.bold ? 'tx' : 'tx-s')).join('');
  // わがさ（よこ）：ほねが たくさん
  const wagasa = (cx, yN, w, o = {}) => {
    const h = w * 0.45, cl = o.cloth || C.paper;
    let s = `<path d="M${f(cx - w)} ${f(yN + h)}Q${f(cx - w * 0.75)} ${f(yN)} ${f(cx)} ${f(yN)}Q${f(cx + w * 0.75)} ${f(yN)} ${f(cx + w)} ${f(yN + h)}Q${f(cx)} ${f(yN + h * 0.82)} ${f(cx - w)} ${f(yN + h)}Z" style="fill:${cl}"/>`;
    if (o.janome) s += `<path d="M${f(cx - w * 0.5)} ${f(yN + h * 0.38)}Q${f(cx)} ${f(yN + h * 0.2)} ${f(cx + w * 0.5)} ${f(yN + h * 0.38)}" style="fill:none;stroke:#fff;stroke-width:${f(w * 0.12)}"/>`;
    for (let i = 1; i < 14; i++) { const x = cx - w + (2 * w * i) / 14; s += `<path d="M${f(cx)} ${f(yN)}L${f(x)} ${f(yN + h * 0.95)}" style="stroke:#7d3a2c;stroke-width:0.7;opacity:0.6"/>`; }
    s += bar(cx, yN - 6, cx, yN + w * 1.05, C.bamboo, 3);
    for (let i = -3; i <= 3; i++) s += `<path d="M${f(cx)} ${f(yN + h + 14)}L${f(cx + i * w * 0.12)} ${f(yN + h * 0.93)}" style="stroke:${C.bamboo};stroke-width:0.9"/>`;
    return s;
  };
  window.AHA_UMBKIT = { T, f, rad, C, ln, shape, panel, A, bar, lead, dot, no, ok, sun, cloud, rain, drop, side, closed, top, person, holder, tag, wagasa };

  // ===== trivia/umbrella-basics.md =====
  F['umbrella-basics'] = {
    alt: 'ひらいた かさを よこから みた え。てっぺんの いしづき、ぬの、ほねの さきの つゆさき、まんなかの なかぼう、したの てもと。うえから あめが ふって いる',
    box: '0 0 320 200',
    svg: `${cloud(80, 28, 0.9)}${cloud(240, 24, 0.8)}${rain(40, 40, 240, 30, 9)}
      ${side(160, 70, 100, { H: 104, n: 4, tips: true })}
      ${T(214, 58, 'いしづき', 'tx-s')}${lead(188, 56, 164, 62)}
      ${T(36, 136, 'つゆさき', 'tx-s')}${lead(44, 126, 60, 113)}
      ${T(214, 98, 'ぬの', 'tx-s')}
      ${T(216, 150, 'なかぼう', 'tx-s')}${lead(194, 146, 164, 146)}
      ${T(206, 186, 'てもと', 'tx-s')}${lead(186, 182, 162, 182)}`
  };
  F['umb-sashigasa'] = {
    alt: 'ひだり：あたまに かぶる かさ（かぶりがさ）。みぎ：てに もって さす かさ（さしがさ）。どちらも「かさ」',
    box: '0 0 320 200',
    svg: `${panel(8, 8, 148, 184)}${panel(164, 8, 148, 184)}
      ${person(82, 168, 92, C.shirt)}
      <path d="M44 86L82 60L120 86Q82 80 44 86Z" style="fill:${C.bamboo}"/>${ln('M44 86L82 60L120 86Q82 80 44 86Z')}
      ${T(82, 30, 'かぶる', 'tx')}${T(82, 186, 'かぶりがさ（笠）', 'tx-s')}
      ${holder(232, 168, 82, C.shirt2, { dx: 8 })}
      ${T(238, 30, 'てに もつ', 'tx')}${T(238, 186, 'さしがさ（傘）', 'tx-s')}`
  };
  F['umb-parts-count'] = {
    alt: 'かさの おもな ぶひんは ぬの・ほね・てもとの 3つ。ほかにも つゆさき、ろくろ、はじき、バンド、ボタンなど こまかい ぶひんが あって、ぜんぶで 40〜50こ',
    box: '0 0 320 190',
    svg: `${T(160, 22, 'ぜんぶで 40〜50こ', 'tx')}
      ${shape('M24 70Q60 40 96 70Q60 64 24 70Z', C.cloth)}${T(60, 92, 'ぬの', 'tx-s')}
      ${bar(120, 50, 180, 78, C.rib, 4)}${bar(150, 64, 140, 84, C.str, 3)}${T(150, 100, 'ほね', 'tx-s')}
      <path d="M250 44v24q0 16 -14 16q-10 0 -10 -10" style="fill:none;stroke:${C.wood};stroke-width:6;stroke-linecap:round"/>${T(244, 104, 'てもと', 'tx-s')}
      <path d="M16 116H304" style="stroke:#c8c2b4;stroke-width:1.2;stroke-dasharray:3 4"/>
      ${T(160, 136, 'こまかい ぶひんも たくさん', 'tx-s')}
      ${dot(40, 162, 4, C.woodD)}${T(40, 182, 'つゆさき', 'tx-s')}
      <rect x="90" y="155" width="16" height="14" rx="3" style="fill:${C.run}"/>${T(98, 182, 'ろくろ', 'tx-s')}
      <path d="M150 154L158 168H150Z" style="fill:${C.ok}"/>${T(154, 182, 'はじき', 'tx-s')}
      <rect x="196" y="158" width="28" height="7" rx="2" style="fill:${C.notch}"/>${T(210, 182, 'バンド', 'tx-s')}
      <circle cx="270" cy="162" r="6" style="fill:${C.yellow}"/>${ln('M266 162h8')}${T(270, 182, 'ボタン', 'tx-s')}`
  };
  F['umb-top'] = {
    alt: 'かさの てっぺんを おおきく した え。いちばん うえの いしづき、その したの じんがさ、ぬのを まとめる きくの はなの かたちの きくざ。うちがわには てんしと いう まるい ぬの',
    box: '0 0 320 200',
    svg: `<path d="M20 186Q80 80 160 70Q240 80 300 186" style="fill:${C.cloth};stroke:${C.clothD};stroke-width:1.2"/>
      ${bar(160, 22, 160, 70, C.shaft, 5)}
      <path d="M152 30Q160 14 168 30Z" style="fill:${C.grayD}"/>
      <path d="M140 64Q160 44 180 64Z" style="fill:${C.rib}"/>${ln('M140 64Q160 44 180 64Z')}
      ${Array.from({ length: 8 }, (_, i) => { const a = rad(-180 + i * 25.7); return `<ellipse cx="${f(160 + Math.cos(a) * 18)}" cy="${f(72 + Math.sin(a) * 6)}" rx="6" ry="3.5" style="fill:${C.shirt2}"/>`; }).join('')}
      ${T(214, 28, 'いしづき', 'tx-s')}${lead(206, 24, 168, 24)}
      ${T(232, 52, 'じんがさ', 'tx-s')}${lead(224, 48, 182, 58)}
      ${T(84, 96, 'きくざ', 'tx-s')}${lead(100, 92, 142, 76)}
      <path d="M126 150Q160 128 194 150" style="fill:none;stroke:${C.white};stroke-width:10;opacity:0.9"/>
      ${T(160, 176, 'うちがわに てんし（まるい ぬの）', 'tx-s')}${lead(160, 164, 160, 146)}`
  };
  F['umb-tsuyusaki'] = {
    alt: 'ひらいた かさを うえから みた え。ほねの さきの ちいさな つぶが つゆさき。ぬのの ふちを ほねの さきに とめて いて、ほねの かずだけ ならぶ',
    box: '0 0 320 200',
    svg: `${top(130, 100, 82, 8)}
      <circle cx="${f(130 + 82 * Math.cos(rad(-45)))}" cy="${f(100 + 82 * Math.sin(rad(-45)))}" r="9" style="fill:none;stroke:${C.red};stroke-width:2"/>
      ${T(268, 40, 'つゆさき', 'tx')}${lead(252, 46, 196, 44)}
      ${T(268, 120, 'ほねの', 'tx-s')}${T(268, 136, 'かずだけ', 'tx-s')}${T(268, 152, 'ある', 'tx-s')}`
  };
  F['umb-dabo'] = {
    alt: 'あおい おやぼねと だいだいの うけぼねが つながる ところを おおきく した え。この かんせつが「だぼ」。ここを ちゅうしんに うけぼねが まわる',
    box: '0 0 320 180',
    svg: `${bar(30, 60, 290, 60, C.rib, 6)}
      ${bar(170, 66, 110, 160, C.str, 5)}
      <circle cx="170" cy="64" r="11" style="fill:${C.gray}"/><circle cx="170" cy="64" r="4" style="fill:#ffffff;stroke:#555;stroke-width:1.2"/>
      <path d="M118 128A60 60 0 0 1 148 110" style="fill:none;stroke:#8a8f94;stroke-width:1.6;stroke-dasharray:3 3;marker-end:url(#ah)"/>
      ${T(206, 106, 'だぼ（かんせつ）', 'tx')}${lead(196, 96, 178, 72)}
      ${T(60, 44, 'おやぼね', 'tx-s')}${T(84, 170, 'うけぼね', 'tx-s')}`
  };
  F['umb-band'] = {
    alt: 'とじた かさを まく 2しゅるいの バンド。すその つゆさきを まとめる くちネームバンドと、まんなかの ふくらみを まとめる どうネームバンド',
    box: '0 0 320 170',
    svg: `<g transform="rotate(-90 160 100)">${closed(160, 10, 170, { band: false })}</g>
      <rect x="128" y="88" width="9" height="24" rx="2" style="fill:${C.notch}"/>
      <rect x="186" y="92" width="9" height="16" rx="2" style="fill:${C.purple}"/>
      ${T(132, 144, 'どうネームバンド', 'tx-s')}${lead(132, 132, 132, 114)}
      ${T(214, 56, 'くちネームバンド', 'tx-s')}${lead(200, 62, 190, 90)}
      ${T(70, 76, 'いしづき', 'tx-s')}`
  };
  F['umb-kinds'] = {
    alt: 'かさの 4しゅるい。あまがさ（あめ）、せいうけんよう あまがさ（あめと ひざし）、せいうけんよう ひがさ（ひざしと かるい あめ）、ひがさ（ひざしだけ）',
    box: '0 0 320 196',
    svg: `${[['あまがさ', 'r'], ['せいう', 'rs', 'けんよう', 'あまがさ'], ['せいう', 'sr', 'けんよう', 'ひがさ'], ['ひがさ', 's']].map((k, i) => {
      const x = 42 + i * 79;
      let s = panel(x - 36, 8, 72, 180);
      if (k[1].includes('r')) s += rain(x - 22, 22, 44, 26, k[1] === 'sr' ? 3 : 5);
      if (k[1].includes('s')) s += sun(k[1] === 's' ? x : x + 20, 30, k[1] === 's' ? 9 : 6);
      s += side(x, 74, 30, { H: 50, n: 2, cloth: k[1] === 's' ? C.shirt2 : k[1] === 'rs' ? C.pale : k[1] === 'sr' ? '#f3c9b0' : C.cloth });
      s += T(x, 148, k[0], 'tx-s') + (k[2] ? T(x, 164, k[2], 'tx-s') + T(x, 180, k[3], 'tx-s') : '');
      return s;
    }).join('')}`
  };
  F['umb-seiu'] = {
    alt: 'せいうけんようは 2しゅるい。あまがさに ひよけの かこうを たした もの と、ひがさに すこし あめよけの ちからを たした もの',
    box: '0 0 320 170',
    svg: `${panel(8, 8, 148, 154)}${panel(164, 8, 148, 154)}
      ${side(56, 50, 28, { H: 40, n: 2 })}${T(100, 70, '＋', 'tx-b')}${sun(132, 66, 10)}
      ${T(82, 130, 'あまがさ ＋ ひよけ', 'tx-s')}${T(82, 148, '＝せいうけんよう あまがさ', 'tx-s')}
      ${side(212, 50, 28, { H: 40, n: 2, cloth: C.shirt2 })}${T(256, 70, '＋', 'tx-b')}${rain(276, 52, 22, 30, 3)}
      ${T(238, 130, 'ひがさ ＋ かるい あめ', 'tx-s')}${T(238, 148, '＝せいうけんよう ひがさ', 'tx-s')}`
  };
  F['umb-shapes'] = {
    alt: 'かさの かたち。ながい「ながかさ」と、みじかく たためる「おりがさ（おりたたみがさ）」。ひらきかたは、てで ひらく「てびらき」と、ボタンで ひらく「ジャンプ」',
    box: '0 0 320 212',
    svg: `${closed(60, 12, 150)}${T(60, 202, 'ながかさ', 'tx-s')}
      ${closed(140, 86, 76, { w: 12, cloth: C.green })}${T(138, 202, 'おりがさ', 'tx-s')}
      <path d="M190 20V186" style="stroke:#c8c2b4;stroke-width:1.2;stroke-dasharray:3 4"/>
      ${T(256, 34, 'ひらきかた', 'tx')}
      <path d="M222 70h28" style="stroke:${C.skin};stroke-width:8;stroke-linecap:round"/>${A('M236 96V62', C.run)}${T(236, 116, 'てびらき', 'tx-s')}
      <circle cx="286" cy="80" r="9" style="fill:${C.yellow}"/>${ln('M282 80h8')}${T(286, 116, 'ジャンプ', 'tx-s')}${T(286, 60, 'ポン', 'tx-s')}`
  };
  F['umb-size'] = {
    alt: 'かさの おおきさは、おやぼねの ながさで いう。てもとから いしづきまでの ぜんぶの ながさでは ない。60センチの かさでも、ぜんぶは もっと ながい',
    box: '0 0 320 210',
    svg: `${side(150, 40, 110, { H: 120, n: 4 })}
      <path d="M150 40Q${f(150 + 110 * 0.6)} 40 260 86" style="fill:none;stroke:${C.rib};stroke-width:4"/>
      <path d="M150 26Q${f(150 + 110 * 0.62)} 24 ${f(268)} 74" style="fill:none;stroke:${C.ok};stroke-width:2;marker-start:url(#ah);marker-end:url(#ah)"/>
      ${T(236, 22, 'おやぼねの ながさ', 'tx-s')}
      <path d="M40 30V176" style="fill:none;stroke:#8a8f94;stroke-width:1.6;marker-start:url(#ah);marker-end:url(#ah)"/>
      ${T(28, 204, 'ぜんぶの ながさ では ない', 'tx-s', 'start')}${no(52, 104, 7)}`
  };
  F['umb-label'] = {
    alt: 'かさの ラベルの れい。きじの そせい（ポリエステル100％など）、おやぼねの ながさ、つかうときの ちゅうい（つよい かぜの ときは つかわない など）、ひょうじした かいしゃの なまえ',
    box: '0 0 320 190',
    svg: `${shape('M50 14H300V176H50Z', '#ffffff')}
      ${T(160, 38, 'ラベルの れい', 'tx')}
      ${[['きじ', 'ポリエステル 100％'], ['おやぼね', '60 センチ'], ['ちゅうい', 'つよい かぜでは つかわない'], ['ひょうじしゃ', 'かいしゃの なまえ']].map((r, i) =>
      `<rect x="70" y="${50 + i * 30}" width="80" height="22" rx="4" style="fill:${[C.pale, C.cloth, '#f3c9b0', '#e7e2d6'][i]}"/>${T(110, 66 + i * 30, r[0], 'tx-k')}${T(158, 66 + i * 30, r[1], 'tx-s', 'start')}`).join('')}`
  };
  F['umb-rib-count'] = {
    alt: 'うえから みた かさの ほねの かず。4ほんの しかくい パラソル、いちばん おおい 8ほん、ほねの おおい 24ほんの かさ。8ほんの かさは、ほねに つよい きんぞくを つかう',
    box: '0 0 320 180',
    svg: `${(() => { let s = ''; const r = 42;
      // 4ほん：しかく
      s += `<rect x="18" y="38" width="84" height="84" rx="4" style="fill:${C.cloth};stroke:${C.clothD};stroke-width:1.2"/>${ln('M18 38L102 122M102 38L18 122')}`;
      s += top(160, 80, r, 8, { rw: 3 }) + top(260, 80, r, 24, { rw: 1, tr: 1.4, tips: true });
      return s; })()}
      ${T(60, 146, '4ほん', 'tx')}${T(160, 146, '8ほん', 'tx')}${T(260, 146, '24ほん', 'tx')}
      ${T(160, 170, 'いちばん おおい', 'tx-s')}${T(60, 170, 'しかくい パラソル', 'tx-s')}${T(260, 170, 'たけんがさ', 'tx-s')}
      <circle cx="160" cy="80" r="50" style="fill:none;stroke:${C.ok};stroke-width:2;stroke-dasharray:4 3"/>`
  };
  F['umb-materials'] = {
    alt: 'おやぼねの ざいりょうの わりあい。てつが 7わり、グラスファイバーが やく 2わり、カーボンファイバーが やく 1わり。かるい アルミは うけぼねや なかぼうに',
    box: '0 0 320 170',
    svg: `${T(160, 24, 'おやぼねの ざいりょう', 'tx')}
      <rect x="20" y="40" width="196" height="34" rx="4" style="fill:${C.grayD}"/>${T(118, 62, 'てつ 7わり', 'tx-w')}
      <rect x="216" y="40" width="56" height="34" style="fill:${C.green}"/>${T(244, 62, 'ガラス', 'tx-w')}
      <rect x="272" y="40" width="28" height="34" rx="4" style="fill:#3a3a3a"/>
      ${T(244, 94, 'グラスファイバー 2わり', 'tx-s')}${T(284, 112, 'カーボン 1わり', 'tx-s')}
      ${bar(40, 140, 120, 140, C.gray, 6)}${T(80, 130, 'アルミ', 'tx-s')}${T(160, 162, 'アルミは かるいので うけぼねや なかぼうに', 'tx-s')}`
  };
  F['umb-import'] = {
    alt: '2023ねんに にっぽんへ ゆにゅうされた おりたたみがさは 2240まんぼん。その やく 9わりが ちゅうごくで つくられた。ながかさは 2015ねんに 1おくほんを こえて いた',
    box: '0 0 320 190',
    svg: `${T(160, 22, '2023ねん おりたたみがさ 2240まんぼん', 'tx')}
      ${Array.from({ length: 10 }, (_, i) => closed(36 + i * 27, 36, 62, { w: 9, cloth: i < 9 ? C.red : C.rib, band: false })).join('')}
      ${T(160, 146, 'あか＝ちゅうごくで つくった（やく 9わり）', 'tx-s')}
      ${T(160, 172, 'ながかさは 2015ねんに 1おくほん いじょう', 'tx-s')}`
  };
  F['umb-lost'] = {
    alt: '2025ねんに とうきょうで ひろわれた かさは 33まん1882てん。もちぬしに かえったのは 4671てんだけ',
    box: '0 0 320 190',
    svg: `${T(160, 22, 'ひろわれた かさ（とうきょう 2025ねん）', 'tx')}
      <rect x="30" y="40" width="260" height="34" rx="4" style="fill:${C.rib}"/>${T(160, 62, '33まん1882てん', 'tx-w')}
      <rect x="30" y="98" width="${f(260 * 4671 / 331882 + 2)}" height="34" rx="2" style="fill:${C.ok}"/>${T(44, 120, 'もちぬしに かえった 4671てん', 'tx', 'start')}
      ${T(160, 164, 'ほとんどは、さがしに こない', 'tx-s')}`
  };
  F['umb-look'] = {
    alt: 'とじた かさの ラベルを みる。おやぼねの ながさと きじの そせいを よむ。すその つゆさきを かぞえると ほねの かずが わかる。かさは ひらかず、いしづきを ひとに むけない',
    box: '0 0 320 210',
    svg: `${T(90, 30, 'ひらかない', 'tx-s')}${no(40, 26, 7)}
      ${T(230, 30, 'さきを ひとに むけない', 'tx-s')}
      <g transform="rotate(-90 140 100)">${closed(140, 10, 190)}</g>
      <circle cx="188" cy="100" r="20" style="fill:none;stroke:${C.ok};stroke-width:2;stroke-dasharray:4 3"/>
      ${T(200, 146, 'つゆさきを かぞえる', 'tx-s')}
      ${tag(30, 140, 116, 52, ['おやぼね 60センチ', 'ポリエステル 100％'])}${lead(90, 140, 110, 112)}`
  };
})();
