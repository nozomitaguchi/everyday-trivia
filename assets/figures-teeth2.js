// は（2）: なにで できて いるか（trivia/teeth-enamel.md）。4つの そう → エナメルしつ・ぞうげしつ・しずい・セメントしつ → いしの なかま 96 → ひょう
// → エナメルしょうちゅう → さんで とける → つくる さいぼうが いなく なる → ぞうげしつは つくりつづける → あつさ → いろ → みてみよう。
// ほかの はの ファイル（teeth3〜5）でも つかう どうぐを window.AHA_TEETH2 に おく。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, cls = 'ln thin') => `<path class="${cls}" d="${d}"/>`;
  const C = {
    enamel: '#fffdf8', dentin: '#f0dca0', pulp: '#d98a8a', cem: '#b0835a', bone: '#ece2c6', gum: '#e3aab2',
    paper: '#faf6ec', skin: '#f3c9b5', mouth: '#9c4a3e', cell: '#8f83bf', acid: '#6a98bd', stone: '#cfc8b8', adult: '#f7efd8',
  };
  const K = '#2a2924';
  const STK = `stroke:${K};stroke-width:1.6;stroke-linejoin:round`;
  const NS = 'vector-effect="non-scaling-stroke"';
  const panel = (x, y, w, h, fill = C.paper, o = 0.9) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill}" opacity="${o}"/>`;
  const bg = (h = 200) => panel(4, 4, 312, h - 8);

  // おくばを たてに きった ところ（ちゅうしん x、うえの はし y、ばいりつ s）。
  // o.hi: 'enamel' | 'dentin' | 'pulp' | 'cem' を こく、ほかを うすく。o.gum: はぐき と ほね を かく。o.cells: 'amelo' | 'odonto'
  const OUTER = 'M-60 60C-62 20-50 2-36 2C-24 2-14 14 0 12C14 14 24 2 36 2C50 2 62 20 60 60C58 80 52 88 48 96L40 170Q34 178 26 170L14 104Q0 96-14 104L-26 170Q-34 178-40 170L-48 96C-52 88-58 80-60 60Z';
  const INNER = 'M-50 62C-52 30-42 14-32 14C-22 14-12 24 0 22C12 24 22 14 32 14C42 14 52 30 50 62C52 76 50 86 48 96L40 170Q34 178 26 170L14 104Q0 96-14 104L-26 170Q-34 178-40 170L-48 96C-50 86-52 76-50 62Z';
  const PULP = 'M-26 52C-28 36-20 30-14 40Q0 46 14 40C20 30 28 36 26 52L24 80L32 152Q32 158 27 152L12 98Q0 92-12 98L-27 152Q-32 158-32 152L-24 80Z';
  const ROOTL = 'M-48 92L-40 170Q-34 178-26 170L-14 104Q0 96 14 104L26 170Q34 178 40 170L48 92';
  const molar = (x, y, s = 1, o = {}) => {
    const op = k => (o.hi && o.hi !== k ? 0.35 : 1);
    const out = [];
    if (o.gum !== false) {
      out.push(`<path d="M-92 100H92V188H-92Z" style="fill:${C.bone};${STK}" ${NS} opacity="${o.hi ? 0.6 : 1}"/>`);
    }
    out.push(`<path d="${OUTER}" style="fill:${C.enamel};${STK}" ${NS} opacity="${op('enamel')}"/>`);
    out.push(`<path d="${INNER}" style="fill:${C.dentin};${STK}" ${NS} opacity="${op('dentin')}"/>`);
    out.push(`<path d="${PULP}" style="fill:${C.pulp};${STK}" ${NS} opacity="${op('pulp')}"/>`);
    out.push(`<path d="${ROOTL}" style="fill:none;stroke:${C.cem};stroke-width:4" ${NS} opacity="${op('cem')}"/>`);
    if (o.pdl) out.push(`<path d="M-54 94L-46 174Q-34 186-20 172L-12 110M12 110L20 172Q34 186 46 174L54 94" style="fill:none;stroke:${K};stroke-width:1.2;stroke-dasharray:3 3" ${NS}/>`);
    if (o.nerve) out.push(`<path d="M-28 150L-18 90Q-10 60 0 50Q10 60 18 90L28 150" style="fill:none;stroke:#c9634e;stroke-width:2" ${NS}/>`);
    if (o.cells === 'amelo') out.push([-48, -34, -18, 0, 18, 34, 48].map((cx, i) => `<circle cx="${cx}" cy="${[16, 4, 6, 6, 6, 4, 16][i] - 8}" r="5" style="fill:${C.cell};stroke:${K};stroke-width:1" ${NS}/>`).join(''));
    if (o.cells === 'odonto') out.push([[-22, 44], [-24, 60], [-22, 76], [22, 44], [24, 60], [22, 76], [-8, 46], [8, 46]].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="4" style="fill:${C.cell};stroke:${K};stroke-width:1" ${NS}/>`).join(''));
    if (o.gum !== false) {
      out.push(`<path d="M-92 82Q-74 74-58 80L-52 108H-92Z" style="fill:${C.gum};${STK}" ${NS} opacity="${o.hi ? 0.6 : 1}"/>`);
      out.push(`<path d="M92 82Q74 74 58 80L52 108H92Z" style="fill:${C.gum};${STK}" ${NS} opacity="${o.hi ? 0.6 : 1}"/>`);
    }
    return `<g transform="translate(${x} ${y}) scale(${s})">${out.join('')}</g>`;
  };

  // かがみと かお（くちを あけて はが みえる）
  const mirror = (x, y, w = 150, h = 170) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" style="fill:#cde2e8;${STK}"/><rect x="${x + 8}" y="${y + 8}" width="${w - 16}" height="${h - 16}" rx="12" style="fill:#e7f1f3;stroke:none"/>`;
  const face = (cx, cy, r = 58, teeth = 'front') => {
    const mw = r * 1.0, mh = r * 0.42, my = cy + r * 0.3;
    let t = '';
    if (teeth === 'front') {
      t = [-3, -2, -1, 0, 1, 2].map(k => `<rect x="${cx + k * mw / 6.4 + 1}" y="${my - mh / 2 + 2}" width="${mw / 6.4 - 2}" height="${mh * 0.42}" rx="2" style="fill:${C.enamel};stroke:${K};stroke-width:0.8"/>`).join('');
      t += [-3, -2, -1, 0, 1, 2].map(k => `<rect x="${cx + k * mw / 6.4 + 1}" y="${my + mh / 2 - mh * 0.42 - 2}" width="${mw / 6.4 - 2}" height="${mh * 0.42}" rx="2" style="fill:${C.enamel};stroke:${K};stroke-width:0.8"/>`).join('');
    }
    return `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:${C.skin};${STK}"/>
      <path d="M${cx - r * 0.86} ${cy - r * 0.4}Q${cx} ${cy - r * 1.35} ${cx + r * 0.86} ${cy - r * 0.4}Q${cx} ${cy - r * 0.8} ${cx - r * 0.86} ${cy - r * 0.4}Z" style="fill:#5a4a3a;stroke:none"/>
      <circle class="coal" cx="${cx - r * 0.36}" cy="${cy - r * 0.12}" r="${r * 0.07}"/><circle class="coal" cx="${cx + r * 0.36}" cy="${cy - r * 0.12}" r="${r * 0.07}"/>
      <rect x="${cx - mw / 2}" y="${my - mh / 2}" width="${mw}" height="${mh}" rx="${mh / 2.4}" style="fill:${C.mouth};${STK}"/>${t}`;
  };
  const eye = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16 0Q0 -12 16 0Q0 12 -16 0Z" style="fill:#fffdf8;stroke:${K};stroke-width:1.6"/><circle cx="0" cy="0" r="5" class="coal"/></g>`;
  const ng = (x, y) => `<g transform="translate(${x} ${y})"><circle r="11" style="fill:#fffdf8;stroke:#c9634e;stroke-width:2.4"/><path d="M-7 -7L7 7" style="stroke:#c9634e;stroke-width:2.4"/></g>`;
  // はの そとがわから みた かたち（よこ むき）。kind: 'incisor' | 'canine' | 'premolar' | 'molar'
  const side = (x, y, kind, s = 1, fill = C.enamel, roots = true) => {
    const crown = {
      incisor: 'M-12 0H12L14 30Q14 40 8 44H-8Q-14 40-14 30Z',
      canine: 'M0 -6L14 14L15 34Q14 42 8 46H-8Q-14 42-15 34L-14 14Z',
      premolar: 'M-16 4Q-10 -4-4 6Q0 0 4 6Q10 -4 16 4L17 30Q16 40 10 44H-10Q-16 40-17 30Z',
      molar: 'M-26 6Q-20 -4-13 6Q-7 -2 0 6Q7 -2 13 6Q20 -4 26 6L27 30Q26 40 20 44H-20Q-26 40-27 30Z',
    }[kind];
    const root = {
      incisor: 'M-8 44L-4 96Q0 102 4 96L8 44Z',
      canine: 'M-8 46L-4 112Q0 118 4 112L8 46Z',
      premolar: 'M-10 44L-4 92Q0 98 4 92L10 44Z',
      molar: 'M-20 44L-16 88Q-12 94-8 88L-2 52H2L8 88Q12 94 16 88L20 44Z',
    }[kind];
    return `<g transform="translate(${x} ${y}) scale(${s})">${roots ? `<path d="${root}" style="fill:${C.dentin};${STK}" ${NS}/>` : ''}<path d="${crown}" style="fill:${fill};${STK}" ${NS}/></g>`;
  };
  // かたほうの あごを うえから みた はならび。list: [kind, fill?] を まんなかから おくへ
  window.AHA_TEETH2 = { T, A, L, C, K, STK, NS, panel, bg, molar, mirror, face, eye, ng, side };

  // ---------- 4つの そう ----------
  F['tm-enamel'] = {
    alt: 'エナメルしつは、はの みえる ところを おおう いちばん そとの そう。からだで いちばん かたいが、こわれても じぶんで なおす ちからは ほとんど ない',
    box: '0 0 320 230',
    svg: `${bg(230)}${molar(118, 20, 1, { hi: 'enamel' })}
      ${T(206, 40, 'エナメルしつ', 'tx-b', 'start')}${L('M202 46 170 36')}
      ${T(206, 64, 'からだで いちばん かたい', 'tx-s', 'start')}
      ${T(206, 84, 'でも じぶんで なおす', 'tx-s', 'start')}${T(206, 100, 'ちからは ほとんど ない', 'tx-s', 'start')}`,
  };
  F['tm-dentin'] = {
    alt: 'ぞうげしつは、エナメルしつの したに ある、ほねに にた そう。ほねよりも かたい',
    box: '0 0 320 230',
    svg: `${bg(230)}${molar(118, 20, 1, { hi: 'dentin' })}
      ${T(206, 70, 'ぞうげしつ', 'tx-b', 'start')}${L('M202 76 160 90')}
      ${T(206, 94, 'ほねより かたい', 'tx-s', 'start')}`,
  };
  F['tm-pulp'] = {
    alt: 'まんなかの しずいには、ちの くだと しんけいが ある。だから つめたい ものが しみる',
    box: '0 0 320 230',
    svg: `${bg(230)}${molar(118, 20, 1, { hi: 'pulp', nerve: true })}
      ${T(206, 70, 'しずい', 'tx-b', 'start')}${L('M202 76 136 76')}
      ${T(206, 94, 'ちの くだ・しんけい', 'tx-s', 'start')}
      ${T(206, 130, 'つめたい！', 'tx', 'start')}${T(206, 148, '→ しんけいが かんじる', 'tx-s', 'start')}
      <rect x="22" y="22" width="26" height="24" rx="4" style="fill:#cde2e8;${STK}"/><path d="M28 28l6 0" style="stroke:#fffdf8;stroke-width:2"/>${T(35, 62, 'こおり', 'tx-s')}`,
  };
  F['tm-cementum'] = {
    alt: 'はは そとから エナメルしつ、ぞうげしつ、しずい。ねっこは うすい セメントしつで おおわれ、まくで あごの ほねに つられて いる',
    box: '0 0 320 230',
    svg: `${bg(230)}${molar(110, 20, 1, { pdl: true })}
      ${T(200, 30, '1 エナメルしつ', 'tx', 'start')}${L('M192 26 160 26')}
      ${T(200, 60, '2 ぞうげしつ', 'tx', 'start')}${L('M192 56 150 72')}
      ${T(200, 90, '3 しずい', 'tx', 'start')}${L('M192 86 128 76')}
      ${T(200, 130, '4 セメントしつ', 'tx', 'start')}${L('M192 126 152 150')}
      ${T(200, 160, 'まく（しこんまく）', 'tx-s', 'start')}${L('M192 156 160 172')}
      ${T(200, 200, 'あごの ほね', 'tx-s', 'start')}
      ${T(40, 96, 'はぐき', 'tx-s', 'middle')}`,
  };

  // ---------- いしの なかま ----------
  const bar = (x, y, w, pct, label, fill) => `<rect x="${x}" y="${y}" width="${w}" height="24" rx="5" style="fill:#fffdf8;${STK}"/>
    <rect x="${x}" y="${y}" width="${w * pct / 100}" height="24" rx="5" style="fill:${fill};${STK}"/>
    ${T(x, y - 8, label, 'tx', 'start')}${T(x + w * pct / 100 - 8, y + 17, `${pct}`, 'tx-k', 'end')}`;
  F['tm-percent'] = {
    alt: 'エナメルしつは おもさの やく 96 パーセントが いしの なかまの せいぶん（ハイドロキシアパタイト）。ほかの かたい ところは 70 パーセントほど',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${bar(30, 50, 260, 96, 'エナメルしつ', C.stone)}
      ${bar(30, 118, 260, 70, 'ぞうげしつ・ほね', C.stone)}
      ${T(160, 172, 'いろの ぶぶん ＝ いしの なかまの せいぶん（％）', 'tx-s')}`,
  };
  const stack = (x, y, w, parts, label) => {
    let cx = x;
    return `${T(x, y - 8, label, 'tx', 'start')}${parts.map(([p, fill, t]) => {
      const pw = w * p / 100, r = `<rect x="${cx}" y="${y}" width="${pw}" height="26" style="fill:${fill};${STK}"/>${pw > 40 ? T(cx + pw / 2, y + 18, t, 'tx-k') : ''}`;
      cx += pw; return r;
    }).join('')}`;
  };
  F['tm-table'] = {
    alt: 'エナメルしつは いしの せいぶんが やく 96、たんぱくしつ やく 1、みず やく 3。ぞうげしつは いしの せいぶん やく 70、のこりは コラーゲンと みず',
    box: '0 0 320 200',
    svg: `${bg(200)}
      ${stack(20, 46, 280, [[96, C.stone, 'いしの せいぶん 96'], [1, '#e09d62', ''], [3, '#cde2e8', '']], 'エナメルしつ')}
      ${T(300, 92, 'たんぱくしつ 1・みず 3', 'tx-s', 'end')}${L('M290 80 296 74')}
      ${stack(20, 126, 280, [[70, C.stone, 'いしの せいぶん 70'], [30, '#f3e7cf', '']], 'ぞうげしつ')}
      ${T(300, 172, 'のこり 30 ＝ コラーゲンと みず', 'tx-s', 'end')}
      ${T(20, 192, 'おもさの わりあい（％）', 'tx-s', 'start')}`,
  };
  F['tm-rods'] = {
    alt: 'エナメルしつを ふかく ちかづいて みると、ほそながい けっしょうの たばが、ふとさ 4〜7 マイクロメートルの はしら（エナメルしょうちゅう）に なって ならんで いる',
    box: '0 0 320 210',
    svg: `${bg(210)}${molar(60, 40, 0.55, { gum: false })}
      <circle cx="60" cy="44" r="14" style="fill:none;stroke:#e09d62;stroke-width:2.4"/>
      <path d="M74 40L150 28M74 50L150 176" style="stroke:#e09d62;stroke-width:1.4;stroke-dasharray:4 3"/>
      <rect x="150" y="28" width="150" height="148" rx="10" style="fill:#fffdf8;stroke:#e09d62;stroke-width:2.4"/>
      ${Array.from({ length: 7 }, (_, i) => `<path d="M${164 + i * 19} 168V52Q${173 + i * 19} 40 ${182 + i * 19} 52V168" style="fill:${i % 2 ? '#f4efe2' : '#ebe4d2'};stroke:${K};stroke-width:1.2"/>`).join('')}
      ${T(225, 22, 'はの おもて がわ ↑', 'tx-s')}
      ${T(225, 196, 'ふとさ 4〜7 マイクロメートル', 'tx-s')}
      ${T(60, 150, 'エナメルしつ', 'tx-s')}`,
  };
  const bact = (x, y) => `<g transform="translate(${x} ${y})"><ellipse rx="9" ry="5" style="fill:#8f83bf;stroke:${K};stroke-width:1"/><circle cx="-3" cy="-1" r="1.2" class="coal"/><circle cx="3" cy="-1" r="1.2" class="coal"/></g>`;
  const drop = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -8Q6 0 6 4A6 6 0 0 1 -6 4Q-6 0 0 -8Z" style="fill:${C.acid};stroke:${K};stroke-width:1"/>`;
  F['tm-acid'] = {
    alt: 'ばいきんが さとうから さんを つくる。くちの なかが pH5.5 より すっぱく なると、エナメルしつの せいぶんが とけだす',
    box: '0 0 320 220',
    svg: `${bg(220)}
      <rect x="22" y="34" width="26" height="26" rx="3" style="fill:#fffdf8;${STK}"/>${T(35, 76, 'さとう', 'tx-s')}
      ${A('M54 47h28')}${bact(98, 47)}${bact(112, 58)}${T(106, 80, 'ばいきん', 'tx-s')}
      ${A('M128 47h28')}${drop(170, 47)}${drop(184, 54)}${T(178, 76, 'さん', 'tx-s')}
      ${A('M196 50 Q250 64 258 96')}
      <path d="M220 170V110Q258 92 296 110V170Z" style="fill:${C.enamel};${STK}"/>
      <path d="M244 104Q258 122 272 104" style="fill:${C.paper};stroke:${K};stroke-width:1.4;stroke-dasharray:3 2"/>
      ${T(258, 140, 'エナメル', 'tx-s')}${T(258, 192, 'とける', 'tx')}
      <rect x="26" y="104" width="22" height="94" rx="4" style="fill:#fffdf8;${STK}"/>
      <rect x="26" y="150" width="22" height="48" rx="4" style="fill:#e09d62;${STK}"/>
      ${T(56, 112, 'pH7', 'tx-s', 'start')}${T(56, 196, 'pH4', 'tx-s', 'start')}
      <path d="M20 150H96" style="stroke:#c9634e;stroke-width:2;stroke-dasharray:5 3"/>
      ${T(100, 146, 'pH5.5', 'tx', 'start')}${T(100, 164, 'これより すっぱいと', 'tx-s', 'start')}${T(100, 180, 'とけはじめる', 'tx-s', 'start')}`,
  };

  // ---------- なぜ なおらない ----------
  F['tm-ameloblast'] = {
    alt: 'エナメルしつを つくる エナメルがさいぼうは、はが くちに はえる ころに いなく なる。だから エナメルしつに あいた あなは もとに もどらない',
    box: '0 0 320 220',
    svg: `${bg(220)}
      ${molar(64, 66, 0.55, { gum: false, cells: 'amelo' })}
      ${T(64, 36, 'あごの なかで', 'tx-s')}${T(64, 54, 'つくって いる', 'tx-s')}
      ${A('M112 110h22')}
      ${molar(170, 66, 0.55, { gum: false })}
      ${T(170, 36, 'はえた', 'tx-s')}${T(170, 54, 'さいぼうは いない', 'tx-s')}
      ${A('M218 110h22')}
      <g transform="translate(272 66) scale(0.55)"><path d="${OUTER}" style="fill:${C.enamel};${STK}" ${NS}/><path d="${INNER}" style="fill:${C.dentin};${STK}" ${NS}/><path d="M-12 0Q0 30 14 2Q0 10-12 0Z" style="fill:#5a4a3a;stroke:${K};stroke-width:1.4" ${NS}/></g>
      ${T(272, 36, 'あなは', 'tx-s')}${T(272, 54, 'もどらない', 'tx-s')}
      <circle cx="40" cy="196" r="6" style="fill:${C.cell};stroke:${K};stroke-width:1"/>${T(52, 200, '＝ エナメルを つくる さいぼう', 'tx-s', 'start')}`,
  };
  F['tm-odontoblast'] = {
    alt: 'ぞうげしつを つくる ぞうげがさいぼうは、しずいの ふちに いっしょう のこり、ゆっくり ぞうげしつを つくりつづける。エナメルしつを つくる さいぼうは もう いない',
    box: '0 0 320 230',
    svg: `${bg(230)}${molar(110, 20, 1, { cells: 'odonto' })}
      ${T(196, 60, 'ぞうげしつを', 'tx', 'start')}${T(196, 78, 'つくる さいぼう', 'tx', 'start')}${L('M192 72 136 62')}
      ${T(196, 100, '→ いっしょう のこる', 'tx-s', 'start')}
      ${T(196, 24, 'エナメルしつを つくる', 'tx-s', 'start')}${T(196, 40, 'さいぼう → もう いない', 'tx-s', 'start')}`,
  };

  // ---------- あつさ ----------
  const MM = 70; // 1mm を 70 で かく
  F['tm-thickness'] = {
    alt: 'エナメルしつの あつさの へいきん。こどもの は 1.14 ミリ、おとなの は 2.58 ミリ。こどもの はは やく はんぶん',
    box: '0 0 320 200',
    svg: `${bg(200)}
      ${T(20, 40, 'こどもの は', 'tx', 'start')}
      <rect x="20" y="50" width="${1.14 * MM}" height="34" style="fill:${C.enamel};${STK}"/><rect x="${20 + 1.14 * MM}" y="50" width="${280 - 1.14 * MM}" height="34" style="fill:${C.dentin};${STK}"/>
      ${T(20 + 1.14 * MM / 2, 72, '1.14', 'tx-k')}
      ${T(20, 116, 'おとなの は', 'tx', 'start')}
      <rect x="20" y="126" width="${2.58 * MM}" height="34" style="fill:${C.enamel};${STK}"/><rect x="${20 + 2.58 * MM}" y="126" width="${280 - 2.58 * MM}" height="34" style="fill:${C.dentin};${STK}"/>
      ${T(20 + 2.58 * MM / 2, 148, '2.58', 'tx-k')}
      ${T(20, 184, 'しろ ＝ エナメルしつ（ミリ）', 'tx-s', 'start')}${T(300, 184, 'きいろ ＝ ぞうげしつ', 'tx-s', 'end')}`,
  };
  const smallTooth = (x, y, fill, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0Q-22 -40 0 -40Q22 -40 22 0L18 30Q0 38-18 30Z" style="fill:${fill};${STK}" ${NS}/></g>`;
  F['tm-color-baby'] = {
    alt: 'こどもの はは、おとなの はより いろが うすく、しろっぽい ことが おおい',
    box: '0 0 320 180',
    svg: `${bg(180)}${smallTooth(100, 100, '#fffdf8', 1.3)}${smallTooth(220, 100, '#f2e2b8', 1.5)}
      ${T(100, 160, 'こどもの は', 'tx')}${T(220, 160, 'おとなの は', 'tx')}
      ${T(100, 32, 'しろっぽい', 'tx-s')}${T(220, 32, 'すこし きいろっぽい', 'tx-s')}`,
  };
  F['tm-color'] = {
    alt: 'エナメルしつは はんとうめいで、あつさ 1ミリで ひかりの やく 70 パーセントを とおす。ぞうげしつは やく 30 パーセント。みえる はの いろは、すけて みえる ぞうげしつの いろ',
    box: '0 0 320 210',
    svg: `${bg(210)}
      ${T(140, 30, 'あつさ 1ミリ', 'tx-s')}
      <rect x="110" y="40" width="60" height="50" style="fill:${C.enamel};${STK}"/>${T(140, 70, 'エナメル', 'tx-k')}
      <path d="M24 65H104" style="stroke:#e5b844;stroke-width:12;stroke-linecap:round"/><path d="M178 65H226" style="stroke:#e5b844;stroke-width:8;stroke-linecap:round"/>
      ${T(236, 70, '70 とおる', 'tx', 'start')}
      <rect x="110" y="104" width="60" height="50" style="fill:${C.dentin};${STK}"/>${T(140, 134, 'ぞうげ', 'tx-k')}
      <path d="M24 129H104" style="stroke:#e5b844;stroke-width:12;stroke-linecap:round"/><path d="M178 129H226" style="stroke:#e5b844;stroke-width:3;stroke-linecap:round"/>
      ${T(236, 134, '30 とおる', 'tx', 'start')}
      ${eye(30, 186, 1)}${T(56, 190, 'みえる いろ ＝ すけた ぞうげしつの いろ', 'tx-s', 'start')}`,
  };

  // ---------- みてみよう ----------
  F['tm-look-color'] = {
    alt: 'かがみで まえばの いろを みる。すこし きいろっぽいのは、すけて みえる ぞうげしつの いろ。こどもの はと おとなの はが ならんで いたら、どちらが しろっぽいか くらべる',
    box: '0 0 320 210',
    svg: `${bg(210)}${mirror(20, 20, 160, 176)}${face(100, 104, 56)}
      ${T(196, 60, 'まえばの いろは？', 'tx', 'start')}
      ${T(196, 86, 'まっしろ？', 'tx-s', 'start')}${T(196, 104, 'すこし きいろ？', 'tx-s', 'start')}
      ${T(196, 140, 'くちに ゆびを', 'tx-s', 'start')}${T(196, 156, 'いれない', 'tx-s', 'start')}${ng(290, 146)}`,
  };
  F['tm-look-tooth'] = {
    alt: 'ぬけた こどもの はを よこから みる。そとがわの しろい エナメルしつは 1ミリくらいの あつさしか ない',
    box: '0 0 320 190',
    svg: `${bg(190)}
      <g transform="translate(120 96)"><path d="M-44 0Q-46 -56 0 -58Q46 -56 44 0L36 30Q0 44-36 30Z" style="fill:${C.enamel};${STK}"/><path d="M-36 2Q-38 -46 0 -48Q38 -46 36 2L30 26Q0 36-30 26Z" style="fill:${C.dentin};${STK}"/></g>
      ${T(120, 162, 'ぬけた こどもの は', 'tx-s')}
      ${L('M160 60 210 50')}${T(214, 48, 'しろい そう', 'tx', 'start')}${T(214, 68, '1ミリ くらい', 'tx-s', 'start')}
      ${T(214, 110, 'よそうして から', 'tx-s', 'start')}${T(214, 126, 'よこから みる', 'tx-s', 'start')}`,
  };
})();
