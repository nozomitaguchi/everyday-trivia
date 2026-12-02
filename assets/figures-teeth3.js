// は（3）: まえば・けんし・おくばの かたち（trivia/teeth-shapes.md）。ひょう → 4つの ばしょ → きる・さく・すりつぶす → かむ ちから → ねっこの かず
// → にゅうきゅうしの あとは しょうきゅうし → ギザギザ → 「6ばん」 → FDI の ばんごう → サメ と ヒト → イヌ → ウシ → みてみよう。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const H = window.AHA_TEETH2 || {};
  const T = H.T || ((x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`);
  const A = H.A || (d => `<path class="arw" d="${d}"/>`);
  const L = H.L || ((d, cls = 'ln thin') => `<path class="${cls}" d="${d}"/>`);
  const none = () => '';
  const C = H.C || { enamel: '#fffdf8', dentin: '#f0dca0', paper: '#faf6ec', gum: '#e3aab2', skin: '#f3c9b5', mouth: '#9c4a3e' };
  const K = H.K || '#2a2924';
  const STK = H.STK || `stroke:${K};stroke-width:1.6;stroke-linejoin:round`;
  const bg = H.bg || none, side = H.side || none, mirror = H.mirror || none, face = H.face || none, ng = H.ng || none;
  const COL = { incisor: '#cde2e8', canine: '#e3aab2', premolar: '#f5c9a0', molar: '#cfe4b5' };
  const NAME = { incisor: 'せっし', canine: 'けんし', premolar: 'しょうきゅうし', molar: 'だいきゅうし' };

  // うえあごを したから みた はならび（16ほん）。まんなかから おくへ、みぎ と ひだり
  const ORDER = ['incisor', 'incisor', 'canine', 'premolar', 'premolar', 'molar', 'molar', 'molar'];
  const SIZE = { incisor: [9, 6], canine: [8, 8], premolar: [9, 9], molar: [12, 12] };
  const ANG = [84, 73, 62, 51, 40, 27, 13, -1];
  const archPos = (cx, cy, k, side_, rx = 96, ry = 128) => {
    const a = ANG[k] * Math.PI / 180;
    return [cx + side_ * Math.cos(a) * rx, cy - Math.sin(a) * ry];
  };
  const toothTop = (x, y, kind, fill, label = '') => {
    const [w, h] = SIZE[kind];
    const shape = kind === 'canine' ? `<path d="M${x} ${y - h}L${x + w} ${y}L${x} ${y + h}L${x - w} ${y}Z" style="fill:${fill};${STK}"/>`
      : `<rect x="${x - w}" y="${y - h}" width="${w * 2}" height="${h * 2}" rx="${kind === 'incisor' ? 2 : 5}" style="fill:${fill};${STK}"/>`;
    return shape + (label ? T(x, y + 4, label, 'tx-k') : '');
  };
  const arch = (cx, cy, o = {}) => {
    const out = [];
    [-1, 1].forEach(sd => ORDER.forEach((kind, k) => {
      if (o.only && !o.only(sd, k)) return;
      const [x, y] = archPos(cx, cy, k, sd);
      const lab = o.label ? o.label(sd, k) : '';
      out.push(toothTop(x, y, kind, o.fill ? o.fill(sd, k, kind) : COL[kind], lab));
    }));
    return out.join('');
  };

  F['ts-table'] = {
    alt: 'うえあごの かたがわの はの ならび。おとなの はは せっし 2・けんし 1・しょうきゅうし 2・だいきゅうし 3。こどもの はは せっし 2・けんし 1・にゅうきゅうし 2 で、しょうきゅうしは ない',
    box: '0 0 320 230',
    svg: `${bg(230)}
      ${T(16, 34, 'おとなの は（まんなか → おく）', 'tx', 'start')}
      ${ORDER.map((k, i) => side(30 + i * 37, 50, k, 0.62, COL[k])).join('')}
      ${T(16, 142, 'こどもの は', 'tx', 'start')}
      ${['incisor', 'incisor', 'canine', 'molar', 'molar'].map((k, i) => side(30 + i * 37, 158, k, 0.5, i > 2 ? COL.premolar : COL[k])).join('')}
      ${T(198, 182, '← にゅうきゅうし', 'tx-s', 'start')}
      ${T(198, 200, 'しょうきゅうしは ない', 'tx-s', 'start')}`,
  };
  F['ts-quadrant'] = {
    alt: 'うえあごを したから みた はならび。まんなかから せっし 2・けんし 1・しょうきゅうし 2・だいきゅうし 3 が ひだりと みぎに ある。したあごも おなじで、8ほん かける 4 で 32ほん',
    box: '0 0 320 250',
    svg: `${bg(250)}${arch(160, 168)}
      ${toothTop(28, 192, 'incisor', COL.incisor)}${T(42, 196, 'せっし', 'tx-s', 'start')}
      ${toothTop(28, 218, 'canine', COL.canine)}${T(42, 222, 'けんし', 'tx-s', 'start')}
      ${toothTop(118, 192, 'premolar', COL.premolar)}${T(132, 196, 'しょうきゅうし', 'tx-s', 'start')}
      ${toothTop(118, 218, 'molar', COL.molar)}${T(134, 222, 'だいきゅうし', 'tx-s', 'start')}
      ${T(300, 196, '8ほん × 4', 'tx', 'end')}${T(300, 220, '＝ 32ほん', 'tx', 'end')}
      ${T(20, 24, 'うえあご（したから みる）', 'tx-s', 'start')}`,
  };

  // ---------- しごと ----------
  const scissors = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0L40 -14M0 0L40 14" style="stroke:#6d6b62;stroke-width:4;stroke-linecap:round"/><circle cx="-8" cy="-8" r="7" style="fill:none;stroke:#c9634e;stroke-width:3"/><circle cx="-8" cy="8" r="7" style="fill:none;stroke:#c9634e;stroke-width:3"/></g>`;
  F['ts-incisor'] = {
    alt: 'まえば（せっし）は うすく、さきが まっすぐな は。ハサミの ように たべものを きる',
    box: '0 0 320 190',
    svg: `${bg(190)}${side(90, 40, 'incisor', 1.2, COL.incisor)}
      ${L('M70 40H110', 'ln s-red')}${T(90, 30, 'まっすぐな さき', 'tx-s')}
      ${scissors(190, 90)}
      ${T(230, 140, 'ハサミの ように', 'tx')}${T(230, 160, 'きる', 'tx-b')}`,
  };
  F['ts-canine'] = {
    alt: 'けんしは さきが 1つに とがった は。たべものを さく。ねっこは くちの なかで いちばん おおきく つよい',
    box: '0 0 320 210',
    svg: `${bg(210)}${side(90, 36, 'canine', 1.25, COL.canine)}
      ${T(200, 50, 'さきが とがる', 'tx', 'start')}${L('M196 46 104 30')}
      ${T(200, 80, '→ さく', 'tx-b', 'start')}
      ${T(200, 150, 'ねっこが いちばん', 'tx', 'start')}${T(200, 168, 'ながくて つよい', 'tx', 'start')}${L('M196 156 104 150')}`,
  };
  const usu = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-34 0H34L28 40H-28Z" style="fill:#b0835a;${STK}"/><ellipse cx="0" cy="0" rx="34" ry="9" style="fill:#d9b98e;${STK}"/><path d="M-4 -4L30 -40" style="stroke:#7a5a3a;stroke-width:6;stroke-linecap:round"/></g>`;
  F['ts-molar'] = {
    alt: 'おくば（きゅうし）は うえの めんが ひろく、でっぱりが 4〜5つ ある。うすの ように たべものを くだいて すりつぶす',
    box: '0 0 320 200',
    svg: `${bg(200)}${side(90, 50, 'molar', 1.25, COL.molar)}
      ${T(90, 32, 'でっぱり（こうとう）', 'tx-s')}
      ${usu(230, 96)}
      ${T(230, 166, 'うすの ように', 'tx')}${T(230, 186, 'すりつぶす', 'tx-b')}`,
  };
  F['ts-force'] = {
    alt: 'さいだいの かむ ちから。せっし やく 43キロ、しょうきゅうし やく 99キロ、だいいちだいきゅうし やく 121キロ。おくば ほど つよい',
    box: '0 0 320 220',
    svg: `${bg(220)}
      ${[['incisor', 43, 'せっし'], ['premolar', 99, 'しょうきゅうし'], ['molar', 121, 'だいきゅうし']].map(([k, v, n], i) => {
        const x = 70 + i * 90, h = v * 1.1;
        return `<rect x="${x - 22}" y="${180 - h}" width="44" height="${h}" rx="4" style="fill:${COL[k]};${STK}"/>${T(x, 172 - h, `やく ${v}キロ`, 'tx')}${T(x, 200, n, 'tx-s')}`;
      }).join('')}
      ${L('M24 180H296', 'ln')}
      ${T(24, 30, 'おくばほど つよい →', 'tx-s', 'start')}`,
  };

  // ---------- ねっこ ----------
  const rootsTooth = (x, y, kind, n, fill, lab, lab2 = '') => {
    const crown = { incisor: 'M-10 0H10L12 26Q12 34 6 36H-6Q-12 34-12 26Z', canine: 'M0 -4L11 10L12 28Q11 34 6 36H-6Q-11 34-12 28L-11 10Z', premolar: 'M-13 4Q-8 -3-3 5Q0 0 3 5Q8 -3 13 4L14 26Q13 34 8 36H-8Q-13 34-14 26Z', molar: 'M-20 5Q-15 -3-10 5Q-5 -1 0 5Q5 -1 10 5Q15 -3 20 5L21 26Q20 34 15 36H-15Q-20 34-21 26Z' }[kind];
    const w = kind === 'molar' ? 15 : kind === 'premolar' ? 9 : 7;
    const len = kind === 'canine' ? 74 : 56;
    const xs = n === 1 ? [0] : n === 2 ? [-w * 0.7, w * 0.7] : [-w, 0, w];
    const roots = xs.map(dx => `<path d="M${dx - 5} 34L${dx - 2} ${34 + len}Q${dx} ${38 + len} ${dx + 2} ${34 + len}L${dx + 5} 34Z" style="fill:${C.dentin};${STK}"/>`).join('');
    return `<g transform="translate(${x} ${y})">${roots}<path d="${crown}" style="fill:${fill};${STK}"/></g>${T(x, y + 120, lab, 'tx-s')}${T(x, y + 136, lab2, 'tx-s')}${T(x, y + 156, `${n}ほん`, 'tx')}`;
  };
  F['ts-roots'] = {
    alt: 'ねっこの かず。せっし 1ぽん、けんし 1ぽん、うえの だいいちしょうきゅうし 2ほん、したの だいきゅうし ふつう 2ほん、うえの だいきゅうし ふつう 3ぼん',
    box: '0 0 320 220',
    svg: `${bg(220)}
      ${rootsTooth(40, 30, 'incisor', 1, COL.incisor, 'せっし')}
      ${rootsTooth(98, 30, 'canine', 1, COL.canine, 'けんし')}
      ${rootsTooth(158, 30, 'premolar', 2, COL.premolar, 'うえの', 'しょう１')}
      ${rootsTooth(220, 30, 'molar', 2, COL.molar, 'したの', 'だい')}
      ${rootsTooth(280, 30, 'molar', 3, COL.molar, 'うえの', 'だい')}
      ${T(160, 210, 'しょう１ ＝ だいいちしょうきゅうし　だい ＝ だいきゅうし', 'tx-s')}`,
  };

  // ---------- いれかわり ----------
  F['ts-replace'] = {
    alt: 'こどもの おくば（にゅうきゅうし）の あとに はえるのは しょうきゅうし。だいきゅうしは どの はとも いれかわらず、いちばん おくに あたらしく はえる',
    box: '0 0 320 250',
    svg: `${bg(250)}
      ${T(16, 30, 'こどもの は', 'tx', 'start')}
      ${side(60, 44, 'canine', 0.55, COL.canine)}${side(110, 46, 'molar', 0.6, C.enamel)}${side(170, 46, 'molar', 0.66, C.enamel)}
      ${T(140, 30, 'にゅうきゅうし', 'tx-s')}
      ${A('M110 108V138')}${A('M170 108V138')}
      ${T(16, 136, 'おとなの は', 'tx', 'start')}
      ${side(60, 150, 'canine', 0.55, COL.canine)}${side(110, 150, 'premolar', 0.6, COL.premolar)}${side(170, 150, 'premolar', 0.6, COL.premolar)}${side(250, 150, 'molar', 0.66, COL.molar)}
      ${T(140, 238, 'しょうきゅうし', 'tx-s')}${T(250, 238, 'だいきゅうし', 'tx-s')}
      <path d="M226 50h48v44h-48z" style="fill:none;stroke:${K};stroke-width:1.4;stroke-dasharray:4 3"/>${T(250, 76, 'なにも', 'tx-s')}${T(250, 90, 'ない', 'tx-s')}
      ${A('M250 108V138')}${T(262, 128, 'あたらしく', 'tx-s', 'start')}`,
  };
  const edge = (x, y, wavy, fill, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24 ${wavy ? '6Q-16 -4-8 6Q0 -4 8 6Q16 -4 24 6' : '0H24'}L26 70Q26 84 14 88H-14Q-26 84-26 70Z${wavy ? '' : ''}" style="fill:${fill};${STK}" vector-effect="non-scaling-stroke"/></g>`;
  F['ts-mamelon'] = {
    alt: 'はえた ばかりの おとなの まえばの さきには、ちいさな なみの ような でっぱり（マメロン）が ある ことが おおい。かんで いるうちに すりへって まっすぐに なる。こどもの まえばには ない',
    box: '0 0 320 200',
    svg: `${bg(200)}
      ${edge(64, 40, true, C.enamel)}${T(64, 30, 'はえた ばかり', 'tx-s')}
      ${A('M100 84h26')}
      ${edge(164, 40, false, C.enamel)}${T(164, 30, 'すりへる', 'tx-s')}
      ${T(114, 156, 'おとなの まえば', 'tx')}
      <path d="M210 30V180" style="stroke:${K};stroke-width:1;stroke-dasharray:3 3"/>
      ${edge(262, 56, false, C.enamel, 0.8)}${T(262, 46, 'こどもの まえば', 'tx-s')}${T(262, 156, 'ギザギザ なし', 'tx')}`,
  };

  // ---------- ばんごう ----------
  F['ts-number'] = {
    alt: 'にっぽんの はの けんしんでは、おとなの はを まんなかから おくへ 1〜8、こどもの はを A〜E と かく。「6ばん」は まえから 6ばんめの だいいちだいきゅうし',
    box: '0 0 320 230',
    svg: `${bg(230)}${arch(110, 150, { only: sd => sd === 1, label: (sd, k) => `${k + 1}`, fill: (sd, k, kind) => (k === 5 ? '#e09d62' : COL[kind]) })}
      ${T(20, 40, 'おとなの は', 'tx', 'start')}${T(20, 60, 'まんなか → おく', 'tx-s', 'start')}${T(20, 78, '1 〜 8', 'tx-b', 'start')}
      ${T(20, 120, 'こどもの は', 'tx', 'start')}${T(20, 140, 'A 〜 E', 'tx-b', 'start')}
      ${T(20, 200, '6ばん ＝ だいいちだいきゅうし', 'tx', 'start')}
      ${L('M120 184 186 100')}`,
  };
  F['ts-fdi'] = {
    alt: 'せかいの はいしゃの だんたい FDI の ばんごう。1けためが ばしょで、その ひとから みて みぎうえ 1、ひだりうえ 2、ひだりした 3、みぎした 4（こどもの はは 5〜8）。2けためが まんなかから かぞえた じゅんばん。おとなの けんしは 13・23・33・43',
    box: '0 0 320 230',
    svg: `${bg(230)}
      <path d="M160 34V196M50 115H270" style="stroke:${K};stroke-width:2"/>
      ${[['1', 'みぎ うえ', 100, 70, '13'], ['2', 'ひだり うえ', 220, 70, '23'], ['4', 'みぎ した', 100, 160, '43'], ['3', 'ひだり した', 220, 160, '33']].map(([d, n, x, y, ex]) => `
        <circle cx="${x}" cy="${y}" r="22" style="fill:#cde2e8;${STK}"/>${T(x, y + 6, d, 'tx-b')}
        ${T(x, y + 40, n, 'tx-s')}${T(x + (x < 160 ? -40 : 40), y + 6, ex, 'tx', 'middle')}`).join('')}
      ${T(160, 24, 'はいしゃさんが むかいあって みた ところ', 'tx-s')}
      ${T(160, 220, 'まわりの かず ＝ けんしの ばんごう', 'tx-s')}`,
  };

  // ---------- どうぶつ ----------
  const row = (x, y, kinds, fill) => kinds.map((k, i) => side(x + i * 30, y, k, 0.48, fill || COL[k], false)).join('');
  F['ts-homodont'] = {
    alt: 'ヒトの はは ばしょに よって かたちが ちがう（いけいし）。サメの はは どれも おなじような かたち（どうけいし）',
    box: '0 0 320 200',
    svg: `${bg(200)}
      ${T(20, 34, 'ヒト：かたちが ちがう', 'tx', 'start')}
      ${row(40, 52, ['incisor', 'incisor', 'canine', 'premolar', 'premolar', 'molar', 'molar', 'molar'])}
      ${T(20, 124, 'サメ：みんな おなじ かたち', 'tx', 'start')}
      ${Array.from({ length: 9 }, (_, i) => `<path d="M${30 + i * 30} 170L${42 + i * 30} 140L${54 + i * 30} 170Z" style="fill:${C.enamel};${STK}"/>`).join('')}`,
  };
  F['ts-dog'] = {
    alt: 'イヌの おとなの はは 42ほん。せっし 12、けんし 4、しょうきゅうし 16、だいきゅうし 10。ヒトは 32ほん',
    box: '0 0 320 200',
    svg: `${bg(200)}
      ${[['せっし', 12, 'incisor'], ['けんし', 4, 'canine'], ['しょうきゅうし', 16, 'premolar'], ['だいきゅうし', 10, 'molar']].map(([n, d, k], i) => `
        ${T(22, 46 + i * 30, n, 'tx-s', 'start')}
        <rect x="110" y="${34 + i * 30}" width="${d * 8}" height="16" rx="3" style="fill:${COL[k]};${STK}"/>${T(116 + d * 8, 47 + i * 30, `${d}`, 'tx', 'start')}`).join('')}
      ${T(22, 172, 'イヌ 42ほん', 'tx-b', 'start')}${T(300, 172, 'ヒト 32ほん', 'tx', 'end')}`,
  };
  F['ts-cow'] = {
    alt: 'ウシや ヒツジには うえあごの まえばが ない。かわりに かたい はぐきの いた（ししょうばん）が ある',
    box: '0 0 320 200',
    svg: `${bg(200)}
      <path d="M40 60Q120 36 220 56L230 80Q140 70 50 90Z" style="fill:${C.gum};${STK}"/>
      ${T(140, 40, 'かたい いた（ししょうばん）', 'tx')}
      ${Array.from({ length: 4 }, (_, i) => `<path d="M${120 + i * 20} 104L${126 + i * 20} 86L${136 + i * 20} 88L${136 + i * 20} 108Z" style="fill:${C.enamel};${STK}"/>`).join('')}
      <path d="M40 110Q130 96 240 104L236 140Q140 130 46 148Z" style="fill:${C.gum};${STK}"/>
      ${T(150, 168, 'したの まえば', 'tx')}
      ${T(150, 188, 'うえの まえばは ない', 'tx-s')}`,
  };

  // ---------- みてみよう ----------
  F['ts-look-mirror'] = {
    alt: 'かがみの まえで「イー」として、まえば・けんし・おくばの さきの かたちを くらべる。まえばは まっすぐ、けんしは とがる、おくばは でこぼこ。ゆびは くちに いれない',
    box: '0 0 320 210',
    svg: `${bg(210)}${mirror(16, 20, 150, 170)}${face(91, 104, 54)}
      ${side(206, 40, 'incisor', 0.5, COL.incisor, false)}${T(230, 54, 'まっすぐ', 'tx-s', 'start')}
      ${side(206, 86, 'canine', 0.5, COL.canine, false)}${T(230, 100, 'とがる', 'tx-s', 'start')}
      ${side(206, 132, 'molar', 0.5, COL.molar, false)}${T(230, 146, 'でこぼこ', 'tx-s', 'start')}
      ${T(240, 196, 'みる だけ', 'tx-s')}${ng(290, 190)}`,
  };
  F['ts-look-mamelon'] = {
    alt: 'はえた ばかりの おとなの まえばと、となりの こどもの まえばを くらべる。どちらに ギザギザが あるか、よそうして から みる',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${edge(110, 50, true, C.enamel, 1.1)}${edge(200, 70, false, C.enamel, 0.85)}
      ${T(110, 160, 'おとなの まえば？', 'tx-s')}${T(200, 160, 'こどもの まえば？', 'tx-s')}
      ${T(160, 30, 'ギザギザは どっち？', 'tx')}`,
  };
})();
