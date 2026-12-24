// 場面の図 food11：さとう・いちご・たまご・パン の各話の1枚目
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  // 人に帽子などを足す。more は person と同じ座標（足もとが 0,0）
  const P = (x, y, s, o, more = '') => person(x, y, s, o) + (more ? `<g transform="translate(${x} ${y}) scale(${s})">${more}</g>` : '');
  // ふきだし（字つき）
  const say = (cx, cy, s, tx, ty, size = 14) => {
    const w = [...s].length * size + 18;
    return `<g class="lb"><path d="M${cx - 6} ${cy + 8}L${tx} ${ty}L${cx + 7} ${cy + 8}Z" fill="${WHITE}"/><rect x="${cx - w / 2}" y="${cy - 14}" width="${w}" height="27" rx="12" fill="${WHITE}"/>${T(cx, cy + size * 0.34, s, size, '', 'middle', 700)}</g>`;
  };
  const era = (x, y, s, w = [...s].reduce((n, c) => n + (/\d/.test(c) ? 7.800 : 12), 0) + 12) => `<g class="lb"><rect x="${x}" y="${y}" width="${w}" height="18" rx="9" fill="#4f7fa8"/>${T(x + w / 2, y + 13.3, s, 12, '#fff', 'middle', 700)}</g>`;
  // いちご（高さ約 48）
  const seeds = [[-11, -8], [-3, -9], [6, -9], [13, -5], [-13, 0], [-6, 0], [2, 0], [9, 2], [-9, 8], [-1, 8], [6, 10], [-4, 15], [2, 17]];
  const BODY = 'M0 -16C8 -21 19 -17 19 -6C19 7 8 19 0 23C-8 19 -19 7 -19 -6C-19 -17 -8 -21 0 -16Z';
  const berry = (x, y, s, r = 0, c = '#d2563f', d = '#b5402f', sd = '#eccb6c') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="${BODY}" fill="${c}"/><path d="M0 23C8 19 19 7 19 -6C19 -14 14 -18 9 -18.500C14 -8 11 10 0 23Z" fill="${d}"/><path d="${seeds.map(([a, b]) => `M${a} ${b}v2`).join('')}" stroke="${sd}" stroke-width="1.800" stroke-linecap="round"/><path d="M0 -14C-5 -9 -12 -8 -17 -11C-12 -14 -8 -18 -3 -18.500C-2 -22 0 -25 3 -27L5 -25C3 -22 2.500 -20 3 -18.500C8 -18 12 -14 17 -11C12 -8 5 -9 0 -14Z" fill="#4f9a72"/></g>`;
  const heap = (x, y, w, h, c = WHITE, d = '#e4e4e2') => `<path d="M${x - w} ${y}C${x - w * 0.6} ${y - h * 0.3} ${x - w * 0.4} ${y - h} ${x} ${y - h}S${x + w * 0.6} ${y - h * 0.3} ${x + w} ${y}Q${x} ${y + 5} ${x - w} ${y}Z" fill="${c}"/><path d="M${x} ${y - h}C${x + w * 0.4} ${y - h} ${x + w * 0.6} ${y - h * 0.3} ${x + w} ${y}Q${x + w * 0.5} ${y + 3} ${x + w * 0.2} ${y + 2}C${x + w * 0.4} ${y - h * 0.4} ${x + w * 0.2} ${y - h * 0.8} ${x} ${y - h}Z" fill="${d}"/>`;
  // きまった散らばり
  const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const grains = (n, seed, f, size, c) => { const r = rnd(seed); let p = ''; while (n--) { const [a, b] = f(r(), r()); p += `M${a.toFixed(0)} ${b.toFixed(0)}h${size}v${size}h-${size}z`; } return `<path d="${p}" fill="${c}"/>`; };

  // ---------- さとうは どこへ ----------
  {
    const glass = (x, inside) => `${shadow(x, 184, 44, 6)}<path d="M${x - 40} 70H${x + 40}L${x + 32} 184H${x - 32}Z" fill="#e9f4f6"/><path d="M${x - 38} 94H${x + 38}L${x + 31} 178H${x - 31}Z" fill="#a9d3e2"/><path d="M${x + 16} 94H${x + 38}L${x + 31} 178H${x + 13}Z" fill="#8fc0d4"/><ellipse cx="${x}" cy="94" rx="38" ry="5" fill="#c9e5ee"/>${inside}<path d="M${x - 33} 76L${x - 27} 172" stroke="${WHITE}" stroke-width="5" stroke-linecap="round" opacity=".7"/>`;
    add('sugar-dissolve', '320 240', 'みずに いれた さとうが、かきまぜると みえなく なる。どこへ きえたの？', `
      ${room(240, 150, '#e6ebdc', '#cda27a')}<path d="M0 206H320V240H0Z" fill="#b98a63"/>
      <rect x="112" y="14" width="96" height="62" rx="4" fill="#cfe6ec"/><path d="M160 14V76M112 45H208" stroke="${WHITE}" stroke-width="4"/><rect x="106" y="74" width="108" height="6" rx="2" fill="${WHITE}"/>
      ${glass(70, `${heap(70, 176, 27, 22)}${grains(16, 7, (a, b) => [50 + a * 40, 112 + b * 42], 3, WHITE)}`)}
      <path d="M279 36L245 160" stroke="#8d9ca4" stroke-width="5" stroke-linecap="round"/>
      ${glass(250, `<path d="M258 113L245 161" stroke="#7fa6b8" stroke-width="5" stroke-linecap="round"/><ellipse cx="244" cy="163" rx="9" ry="6" fill="#7fa6b8"/><path d="M226 121Q250 135 274 120M232 141Q250 151 268 140" stroke="#d9eef4" stroke-width="3" fill="none" stroke-linecap="round"/>`)}
      <path d="M279 36L263 94" stroke="#b7c3c8" stroke-width="5" stroke-linecap="round"/>
      ${arrow(200, 130, 90, 62, '#e09d62', 9)}
      ${tag(70, 46, 'さとう', 70, 164, 13)}${tag(161, 108, 'かきまぜる')}
      ${T(230, 60, '？', 34, '#b8503c', 'middle', 700)}
      ${T(160, 228, 'さとうは どこへ きえた？', 14)}`);
  }

  // ---------- さとうを つくる ----------
  {
    const cell = (x, y, w, n, t, c, art) => `<rect x="${x}" y="${y}" width="${w}" height="126" rx="8" fill="${c}"/><path d="M${x} ${y + 88}h${w}v30q0 8 -8 8h-${w - 16}q-8 0 -8 -8z" fill="#c9b594"/>${art}${num(x + 14, y + 14, n)}${tag(x + w / 2, y + 112, t, null, null, 13)}`;
    const cane = (x, y, r, l = 40) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-4" y="-${l}" width="8" height="${l}" rx="2" fill="#a9c46c"/><rect x="1" y="-${l}" width="3" height="${l}" fill="#86a34f"/><path d="M-4.500 -10h9M-4.500 -22h9M-4.500 -34h9" stroke="#e3ecb4" stroke-width="2"/></g>`;
    const roll = (x, y, r, c = '#8a9aa3') => `<circle cx="${x}" cy="${y}" r="${r}" fill="#667780"/><circle cx="${x}" cy="${y}" r="${r - 3}" fill="${c}"/><circle cx="${x - 3}" cy="${y - 3}" r="${r * 0.5}" fill="#b4c0c6"/><circle cx="${x}" cy="${y}" r="3" fill="#4f5d65"/>`;
    add('sugar-making', '320 304', 'さとうきびから さとう：くだく → しぼる → すませる → にて けっしょうに する → けっしょうと みつを わける', `
      ${bg(304, '#8fa6a8')}
      ${cell(8, 8, 98, 1, 'くだく', '#dfeae0', `${cane(48, 56, -18, 42)}${cane(60, 56, 4, 46)}${cane(70, 56, 22, 42)}
        <path d="M28 44L38 60H80L90 44Z" fill="#7b8e98"/><path d="M72 44H90L80 60H70Z" fill="#667780"/><rect x="36" y="58" width="46" height="30" rx="3" fill="#8a9aa3"/><rect x="68" y="58" width="14" height="30" fill="#74858e"/>
        <path d="M59 62l3 4 5 -1 0 5 5 2 -4 4 2 5 -5 0 -2 4 -4 -3 -4 3 -2 -4 -5 0 2 -5 -4 -4 5 -2 0 -5 5 1z" fill="#dfe6e8"/><circle cx="59" cy="74" r="3" fill="#667780"/>
        ${heap(59, 104, 30, 13, '#c5d58c', '#a2b765')}`)}
      ${cell(111, 8, 98, 2, 'しぼる', '#e6ebda', `<path d="M114 54L150 60L150 66L114 66Z" fill="#c5d58c"/><path d="M160 61H206V66H160Z" fill="#d9c99a"/>
        ${roll(158, 41, 19)}${roll(158, 82, 19)}<g transform="matrix(-1 0 0 1 316 0)"><path d="M140 32a21 21 0 0 1 22 -13" stroke="#e09d62" stroke-width="3" fill="none"/><path d="M160 13l9 5 -8 6z" fill="#e09d62"/></g>
        ${drop(134, 74, 3.500, 0, '#a7bd5a')}${drop(141, 88, 3, 0, '#a7bd5a')}${drop(180, 86, 3, 0, '#a7bd5a')}<path d="M126 97H190L184 108H132Z" fill="#667780"/><path d="M129 97H187L186 100H130Z" fill="#a7bd5a"/>`)}
      ${cell(214, 8, 98, 3, 'すます', '#dce8ec', `<path d="M230 34H292V84Q292 94 282 94H240Q230 94 230 84Z" fill="#667780"/><path d="M234 42H288V76H234Z" fill="#dfe5a2"/><path d="M234 76H288V84Q288 90 282 90H240Q234 90 234 84Z" fill="#8a7a45"/>
        ${grains(16, 5, (a, b) => [238 + a * 46, 58 + b * 19], 2.500, '#8a7a45')}<path d="M288 50H302V84" stroke="#667780" stroke-width="7" fill="none"/><path d="M286 50H302V88" stroke="#dfe5a2" stroke-width="3.500" fill="none"/>
        ${arrow(247, 71, 180, 12, '#fffdf8', 4)}${arrow(276, 71, 180, 12, '#fffdf8', 4)}`)}
      ${next(105, 60)}${next(208, 60)}
      ${cell(8, 140, 98, 4, 'にる', '#f3dfc6', `<path d="M57 162V148H94" stroke="#7b8e98" stroke-width="8" fill="none"/><path d="M57 160V148H94" stroke="#a9b6bc" stroke-width="3" fill="none"/>
        <path d="M34 176Q34 158 57 158T80 176V212Q80 230 57 230T34 212Z" fill="#7b8e98"/><path d="M39 178Q39 164 57 164T75 178V210Q75 225 57 225T39 210Z" fill="#fbead3"/><path d="M39 186Q48 182 57 186T75 186V210Q75 225 57 225T39 210Z" fill="#c98f4e"/>
        ${grains(17, 11, (a, b) => [42 + a * 27, 191 + b * 21], 4, '#fbf1d9')}<path d="M48 180q-3 -4 0 -8M58 180q-3 -4 0 -8M68 180q-3 -4 0 -8" stroke="#b7c3c8" stroke-width="2.200" fill="none" stroke-linecap="round"/>
        <path d="M40 226l-5 9M74 226l5 9" stroke="#667780" stroke-width="4"/>`)}
      ${cell(111, 140, 201, 5, 'わける', '#e6e2ee', `<path d="M130 172H196V222Q196 230 188 230H138Q130 230 130 222Z" fill="#667780"/><path d="M135 172H191V225H135Z" fill="#4f5d65"/>
        <path d="M143 176H183V219H143Z" fill="#b7bdbf"/><path d="M143 176H151V219H143ZM175 176H183V219H175Z" fill="#ecd9ae"/><path d="M151 176H156V219H151ZM170 176H175V219H170Z" fill="#f6e8c6"/><path d="M163 164V224" stroke="#3f4a50" stroke-width="4"/>
        <path d="M137 186v12M137 204v14M189 182v14M189 202v14" stroke="#c57f35" stroke-width="3" stroke-linecap="round"/>
        <path d="M147 167a17 5 0 1 0 31 -2" stroke="#e09d62" stroke-width="3" fill="none"/><path d="M174 167l7 -8 4 10z" fill="#e09d62"/>
        <path d="M196 184H214V196" stroke="#667780" stroke-width="7" fill="none"/><path d="M196 222H258" stroke="#667780" stroke-width="7"/>
        ${heap(232, 211, 25, 20, '#ecd9ae', '#d5bb84')}<path d="M206 210H258L254 217H210Z" fill="#8a9aa3"/>
        <path d="M264 204H300L297 228Q296 232 292 232H272Q268 232 267 228Z" fill="#e9f4f6"/><path d="M266 212H298L296 228H268Z" fill="#b8702c"/><path d="M286 212H298L296 228H287Z" fill="#9b5a20"/><path d="M256 222H262V211H270" stroke="#c57f35" stroke-width="3" fill="none"/>`)}
      ${tag(250, 160, 'けっしょう', 232, 196)}${tag(290, 184, 'みつ', 281, 220)}
      ${next(105, 192)}
      <rect y="272" width="320" height="32" fill="#d9c4a2"/>${T(160, 293, 'げんりょうとうが できるまで', 14)}`);
  }

  // ---------- さとうの しゅるい ----------
  {
    const dish = (x, y, w, c = '#6f9fbb', d = '#55839f') => `${shadow(x, y + 13, w * 0.8, 4)}<path d="M${x - w} ${y}H${x + w}Q${x + w * 0.8} ${y + 14} ${x + w * 0.45} ${y + 14}H${x - w * 0.45}Q${x - w * 0.8} ${y + 14} ${x - w} ${y}Z" fill="${c}"/><path d="M${x + w * 0.4} ${y}H${x + w}Q${x + w * 0.8} ${y + 14} ${x + w * 0.45} ${y + 14}H${x + w * 0.1}Q${x + w * 0.4} ${y + 10} ${x + w * 0.4} ${y}Z" fill="${d}"/>`;
    const inHeap = (x, y, w, h) => (a, b) => { const k = (a - 0.5) * 1.3; return [x + k * w, y - 3 - b * (h * (1 - Math.abs(k) * 1.4) - 4)]; };
    const cube = (x, y) => `<path d="M${x - 10} ${y - 5}L${x} ${y - 10}L${x + 10} ${y - 5}L${x} ${y}Z" fill="${WHITE}"/><path d="M${x - 10} ${y - 5}V${y + 6}L${x} ${y + 11}V${y}Z" fill="#ebe9e4"/><path d="M${x + 10} ${y - 5}V${y + 6}L${x} ${y + 11}V${y}Z" fill="#d3d2cf"/>`;
    const rock = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 4L-7 -7L3 -11L11 -3L8 8L-4 10Z" fill="#dcedf2"/><path d="M3 -11L11 -3L8 8L1 0Z" fill="#a9c9d6"/><path d="M-7 -7L3 -11L1 0Z" fill="${WHITE}"/><path d="M-10 4L1 0L-4 10Z" fill="#bcd8e2"/></g>`;
    const lump = (x, y, s, c = '#7a4a2b') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-11 6L-9 -5L0 -9L10 -5L11 5L2 9Z" fill="${c}"/><path d="M-9 -5L0 -9L10 -5L1 -1Z" fill="#9c6640"/><path d="M10 -5L11 5L2 9L1 -1Z" fill="#5f3820"/></g>`;
    const shelf = y => `<rect y="${y}" width="320" height="9" fill="#b98a63"/><rect y="${y + 9}" width="320" height="5" fill="#96694a"/>`;
    add('sugar-kinds', '320 256', 'さとうには いろいろな しゅるいが ある。じょうはくとう、グラニューとう、さんおんとう、くろざとう、わさんぼん、かくざとう、こおりざとう', `
      ${bg(256, '#c98f86')}<path d="M0 0H320V12H0Z" fill="#96694a"/><path d="M0 12H320V22H0Z" fill="#a86f67" opacity=".5"/>${shelf(94)}<rect y="108" width="320" height="10" fill="#a86f67" opacity=".5"/>${shelf(216)}<rect y="230" width="320" height="26" fill="#a86f67"/>
      ${heap(56, 81, 36, 40)}<path d="M34 72q6 -4 9 0M47 58q6 -5 11 -1M52 74q5 -4 9 0" stroke="#dddbd5" stroke-width="2" fill="none" stroke-linecap="round"/>${dish(56, 80, 40)}
      ${heap(160, 81, 36, 36, '#eef3f5', '#d3dce0')}${grains(34, 3, inHeap(159, 80, 36, 36), 3.500, WHITE)}${grains(16, 19, inHeap(161, 80, 36, 36), 3, '#b9c9d1')}${dish(160, 80, 40, '#5f9f7f', '#4a8468')}
      ${heap(264, 81, 36, 38, '#dcb684', '#c2965f')}${grains(18, 23, inHeap(263, 80, 36, 38), 2.500, '#b98a52')}${dish(264, 80, 40, '#e5b844', '#c79a2c')}
      ${lump(27, 192, 1.100)}${lump(52, 194, 1)}${lump(40, 178, 1.100)}${dish(40, 202, 32, '#e6d8bd', '#cbb993')}
      ${heap(115, 203, 27, 25, '#efdfbd', '#dcc79a')}${dish(115, 202, 32, '#7a4a4a', '#5f3838')}
      ${cube(181, 191)}${cube(201, 191)}${cube(191, 176)}${dish(191, 202, 32, '#6f9fbb', '#55839f')}
      ${rock(257, 192, 1.150)}${rock(283, 192, 1.100)}${rock(270, 175, 1.200)}${dish(272, 202, 32, '#8c86ae', '#726c94')}
      ${tag(56, 106, 'じょうはくとう')}${tag(160, 106, 'グラニューとう')}${tag(264, 106, 'さんおんとう')}
      ${tag(40, 234, 'くろざとう', null, null, 11.500)}${tag(115, 234, 'わさんぼん', null, null, 11.500)}${tag(191, 234, 'かくざとう', null, null, 11.500)}${tag(272, 234, 'こおりざとう', null, null, 11.500)}`);
  }

  // ---------- さとうの れきし ----------
  {
    const jar = (x, y, c, d) => `<path d="M${x - 9} ${y - 25}H${x + 9}V${y - 21}Q${x + 15} ${y - 17} ${x + 14} ${y - 9}Q${x + 13} ${y} ${x + 8} ${y}H${x - 8}Q${x - 13} ${y} ${x - 14} ${y - 9}Q${x - 15} ${y - 17} ${x - 9} ${y - 21}Z" fill="${c}"/><path d="M${x + 4} ${y - 25}H${x + 9}V${y - 21}Q${x + 15} ${y - 17} ${x + 14} ${y - 9}Q${x + 13} ${y} ${x + 8} ${y}H${x + 3}Q${x + 10} ${y - 12} ${x + 4} ${y - 21}Z" fill="${d}"/><path d="M${x - 11} ${y - 28}Q${x} ${y - 33} ${x + 11} ${y - 28}V${y - 24}H${x - 11}Z" fill="#e9dcc0"/>`;
    const J = [['#8a6a4f', '#6d5140'], ['#7f9a8a', '#66806f'], ['#a9785a', '#8a5f45'], ['#6f7f88', '#596870']];
    add('sugar-history', '320 256', 'むかしの にほんでは、さとうは とても めずらしく、たべものでは なく くすりとして つかわれた', `
      ${bg(256, '#dcc7a0')}<path d="M0 0H320V14H0ZM12 0H24V176H12ZM296 0H308V176H296Z" fill="#8a5f42"/><rect y="176" width="320" height="80" fill="#b48a5e"/><path d="M0 194H320M0 216H320" stroke="#a0774d" stroke-width="1.500"/>
      <rect x="178" y="24" width="112" height="124" fill="#a0744e"/><rect x="184" y="30" width="100" height="112" fill="#7d5639"/><path d="M184 66H284V72H184ZM184 108H284V114H184Z" fill="#a0744e"/>
      ${[0, 1, 2].map(i => jar(202 + i * 32, 66, ...J[i])).join('')}${[0, 1, 2].map(i => jar(202 + i * 32, 108, ...J[(i + 2) % 4])).join('')}
      <rect x="40" y="38" width="84" height="66" fill="#c5dbc0"/><path d="M40 86Q66 68 90 82T124 78V104H40Z" fill="#8fb58a"/><path d="M61 38V104M82 38V104M103 38V104" stroke="#8a5f42" stroke-width="4"/>
      ${P(80, 210, 2.050, { top: '#8c6aa0', hair: '#2f2b28', legs: false, arm: '<path d="M-6 -21L-10 -13L-2 -10M6 -21L11 -13L4 -10" stroke="#765689" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>', mouth: 'M-1.500 -27Q0 -24.600 1.500 -27Q0 -27.600 -1.500 -27' }, '<path d="M-7.500 -37C-7 -43 7 -43 7.500 -37Q0 -40 -7.500 -37Z" fill="#2f2b28"/><path d="M-3.500 -41L-4 -48Q0 -51 4 -48L3.500 -41Z" fill="#3a3632"/><path d="M-3 -24L0 -19L3 -24" stroke="#e9dcc0" stroke-width="1.600" fill="none"/>')}
      ${shadow(160, 224, 120, 8)}<path d="M40 184H282L290 194H32Z" fill="#a85a45"/><path d="M32 194H290V202H32Z" fill="#8a4434"/><path d="M50 202H62V224H50ZM260 202H272V224H260Z" fill="#743728"/>
      <path d="M112 180H170L164 187H118Z" fill="#c9a45a"/>${heap(141, 181, 20, 18)}
      <path d="M141 157v-7M124 162l-4 -6M158 162l4 -6" stroke="#fff3c4" stroke-width="3" stroke-linecap="round"/>
      <g transform="translate(238 188) scale(1.450)">${jar(0, 0, '#cfd8cf', '#aebcb0')}</g><g class="lb"><rect x="219" y="160" width="38" height="18" rx="2" fill="#f6ecd2"/>${T(238, 173.500, 'くすり', 11.500, '', 'middle', 700)}</g>
      <path d="M178 181H204L199 187H183Z" fill="#8a6a4f"/><path d="M188 178L206 166" stroke="#c9a45a" stroke-width="3" stroke-linecap="round"/>
      ${tag(151, 128, 'さとう', 141, 171, 13)}${tag(82, 24, 'とても めずらしい', null, null, 13)}
      ${T(160, 249, 'むかしは くすりだった', 14)}`);
  }

  // ---------- さとうと いう ことば ----------
  add('sugar-words', '320 250', '「さとう」の じには 「すな」が はいって いる。むかしは 「さとう」の さを ちがう じで かいた', `
      ${bg(250, '#cfe6ec')}<path d="M0 58H160V92H0Z" fill="#7fb4cc"/><path d="M12 68h22M60 76h26M112 66h20" stroke="#cfe6ec" stroke-width="2.500" stroke-linecap="round"/><path d="M0 90Q80 82 160 92V206H0Z" fill="#e3cc98"/>${cloud(30, 30, 0.7)}
      <path d="M160 0H320V206H160Z" fill="#f0d9cc"/><path d="M160 116H320V206H160Z" fill="#c69a74"/><rect x="160" y="112" width="160" height="5" fill="${WHITE}"/><rect x="157" width="6" height="206" fill="${WHITE}"/>
      ${shadow(78, 164, 60, 7)}${heap(76, 164, 56, 52, '#d9b978', '#bf9b5a')}${grains(50, 9, (a, b) => { const k = (a - 0.5) * 1.3; return [75 + k * 56, 160 - b * 48 * (1 - Math.abs(k) * 1.4)]; }, 2.500, '#a98546')}
      <path d="M124 124L142 100" stroke="#c9634e" stroke-width="5" stroke-linecap="round"/><path d="M136 93L149 103" stroke="#c9634e" stroke-width="6" stroke-linecap="round"/><path d="M112 130L122 118L134 127L124 146Q114 150 109 144Z" fill="#6a98bd"/><path d="M124 120L134 127L124 146Q120 148 117 147Z" fill="#4f7fa8"/>
      ${shadow(240, 172, 56, 7)}${heap(240, 160, 50, 46, '#fdfcf8', '#dcdedd')}${grains(50, 9, (a, b) => { const k = (a - 0.5) * 1.3; return [239 + k * 50, 156 - b * 42 * (1 - Math.abs(k) * 1.4)]; }, 2.500, '#bcc6ca')}
      <path d="M184 158H296Q290 176 268 176H212Q190 176 184 158Z" fill="#5f9f7f"/><path d="M260 158H296Q290 176 268 176H244Q260 170 260 158Z" fill="#4a8468"/>
      <path d="M176 22H286V84H176Z" fill="#f6ecd2"/><rect x="170" y="18" width="8" height="70" rx="3" fill="#8a5f42"/><rect x="284" y="18" width="8" height="70" rx="3" fill="#8a5f42"/>
      <g class="lb"><rect x="188" y="29" width="25" height="27" rx="4" fill="#e9b9a6"/>${T(200, 49, '？', 19, '#8e3b30', 'middle', 700)}${T(219, 50, 'とう', 21, '', 'start', 700)}${T(231, 75, 'むかしは ちがう じ', 11.500)}</g>
      ${tag(76, 190, 'すな', null, null, 14)}${tag(240, 192, 'さとう', null, null, 14)}
      <rect y="206" width="320" height="44" fill="#d9b978"/>${T(160, 224, '「さとう」の じに「すな」が はいって いる', 13)}${T(160, 242, 'すなみたいな つぶ', 13)}`);

  // ---------- いちごの つぶ ----------
  {
    const leaf = (x, y, r, s, c = '#5f9f7f', d = '#4a8468') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0L-10 -8L-17 -10L-17 -20L-20 -28L-14 -34L-10 -43L0 -46Z" fill="${c}"/><path d="M0 0L10 -8L17 -10L17 -20L20 -28L14 -34L10 -43L0 -46Z" fill="${d}"/><path d="M0 -4V-40M0 -14l-9 -7M0 -14l9 -7M0 -26l-9 -7M0 -26l9 -7" stroke="#9cc9a0" stroke-width="1.300" fill="none"/></g>`;
    add('strawberry-seeds', '320 256', 'いちごの そとの つぶつぶ。ひとつぶ だけ わったら、なかには なにが ある？', `
      ${bg(256, '#d5e8ea')}${cloud(196, 28, 0.8)}<path d="M0 62Q160 40 320 62V256H0Z" fill="#a9c7a0"/><path d="M0 92H320V256H0Z" fill="#8a6449"/><path d="M0 92H320V104Q160 118 0 104Z" fill="#a57a58"/>
      <path d="M0 176Q80 160 160 176T320 172V256H0Z" fill="#755239"/>
      ${leaf(30, 84, -50, 1.300)}${leaf(156, 80, 62, 1.200)}${leaf(58, 62, -22, 1.250, '#6aab88')}${leaf(136, 60, 26, 1.200, '#6aab88')}
      <path d="M94 -2Q98 20 93 44" stroke="#7fb58d" stroke-width="5" fill="none" stroke-linecap="round"/>${shadow(94, 208, 52, 7, 0.24)}
      ${berry(92, 118, 3.750)}<path d="M48 78Q36 96 40 122" stroke="#eb9a86" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle cx="88.300" cy="151.500" r="11" fill="none" stroke="${WHITE}" stroke-width="3"/><path d="M96 143L191 82M98 157L196 170" stroke="${WHITE}" stroke-width="2" opacity=".85"/>
      <circle cx="238" cy="124" r="62" fill="${WHITE}"/><circle cx="238" cy="124" r="57" fill="#e27a62"/><path d="M238 67A57 57 0 0 1 238 181A72 72 0 0 0 238 67Z" fill="#d2563f"/>
      <g transform="rotate(-14 210 126)"><path d="M218 90C200 92 190 112 194 132C197 148 207 158 216 160L211 148L217 137L210 124L217 111L211 101Z" fill="#e5b844"/><path d="M218 90C200 92 190 112 194 132C197 148 207 158 216 160C204 142 202 108 218 90Z" fill="#f2d587"/></g>
      <g transform="rotate(14 266 126)"><path d="M258 90C276 92 286 112 282 132C279 148 269 158 260 160L265 148L259 137L266 124L259 111L265 101Z" fill="#cf9f33"/><path d="M270 97C282 106 284 122 282 132C279 148 269 158 260 160C274 142 278 116 270 97Z" fill="#b5852a"/></g>
      ${T(238, 137, '？', 34, '#fffdf8', 'middle', 700)}
      ${tag(90, 234, 'いちごの つぶつぶ', null, null, 13)}${tag(238, 204, 'ひとつぶ わったら', null, null, 13)}${tag(238, 232, 'なかには なに？', null, null, 14)}`);

    // ---------- いちごの さき ----------
    add('strawberry-tip', '320 250', 'いちごは さきっぽから あかく なり、さきっぽの ほうが あまい', `
      <defs><linearGradient id="strawberry-tip-a" x1="0" y1="0" x2="0" y2="1"><stop offset=".22" stop-color="#f4ead2"/><stop offset=".5" stop-color="#eba48f"/><stop offset=".72" stop-color="#d2563f"/></linearGradient><linearGradient id="strawberry-tip-b" x1="0" y1="0" x2="0" y2="1"><stop offset=".22" stop-color="#e2d3b4"/><stop offset=".5" stop-color="#d58a74"/><stop offset=".72" stop-color="#b5402f"/></linearGradient></defs>
      ${bg(250, '#dcebee')}<path d="M0 0H320V150H0Z" fill="#e8f2f3"/><path d="M-10 60Q160 -40 330 60M60 0V150M160 0V150M260 0V150" stroke="#b9ccd2" stroke-width="4" fill="none"/>
      <rect y="150" width="320" height="100" fill="#c9b594"/><path d="M130 150L70 250H250L190 150Z" fill="#dccba9"/>
      <path d="M0 40H320V60H0Z" fill="#5d4433"/><path d="M0 52H320V84Q160 92 0 84Z" fill="#fffdf8"/><path d="M0 74H320V84Q160 92 0 84Z" fill="#d9dfe0"/>
      ${leaf(22, 52, -30, 1.100)}${leaf(58, 50, 12, 1)}${leaf(188, 52, -26, 1.100)}${leaf(236, 52, 8, 1.150)}${leaf(292, 54, 32, 1.100)}${leaf(82, 54, -24, 1.100, '#6aab88')}${leaf(138, 54, 26, 1.150, '#6aab88')}
      <path d="M112 50Q124 60 121 84" stroke="#7fb58d" stroke-width="5" fill="none"/>${shadow(110, 232, 50, 7, 0.16)}
      ${berry(108, 144, 3.300, 0, 'url(#strawberry-tip-a)', 'url(#strawberry-tip-b)', '#c79a2c')}
      <path d="M208 78V96M272 78V92" stroke="#7fb58d" stroke-width="3"/>${berry(207, 107, 0.650, 0, '#f4ead2', '#dccfae', '#b5a55f')}${berry(270, 104, 0.650, 0, '#bfd08e', '#9db56c', '#6f8a45')}
      ${tag(240, 141, 'へたの ほう', 148, 118, 13)}${tag(240, 163, 'しろっぽい', null, null, 13)}
      ${tag(240, 194, 'さきから あかく', null, null, 13)}${tag(240, 219, 'さきが あまい', 112, 212, 13)}
      <path d="M46 214V152" stroke="#c9634e" stroke-width="5" stroke-linecap="round"/><path d="M46 140L55 155H37Z" fill="#c9634e"/>`);

    // ---------- いちごの れきし ----------
    {
      const W = 98, XS = [8, 111, 214], Hc = 128;
      const cell = (i, y, lab, lines, art) => { const x = XS[i % 3]; return `<g transform="translate(${x} ${y})"><rect width="${W}" height="${Hc}" rx="8" fill="#f6ead2"/><g clip-path="url(#strawberry-history-c)">${art}</g>${era(4, 4, lab)}<g class="lb">${lines.map((l, k) => T(49, (lines.length === 2 ? 98 : 93) + k * 14.500, l, 11.500)).join('')}</g></g>`; };
      const sky = (c, g, y = 58) => `<rect width="98" height="80" fill="${c}"/><rect y="${y}" width="98" height="${80 - y}" fill="${g}"/>`;
      const U = (id, x, y, s) => `<use href="#strawberry-history-${id}" transform="translate(${x} ${y}) scale(${s})"/>`, bush = (x, y, s, n = 1) => U(n ? 'b' : 'g', x, y, s), str = (x, y, s) => U('s', x, y, s);
      const bush0 = (x, y, s, n = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0C-12 2 -15 -7 -9 -10C-9 -17 -1 -18 0 -13C2 -18 10 -17 9 -10C15 -7 12 2 0 0Z" fill="#4f9a72"/><path d="M0 0C12 2 15 -7 9 -10C10 -14 7 -17 4 -16Q6 -6 0 0Z" fill="#3f8260"/>${n ? '<circle cx="-6" cy="-3" r="2.600" fill="#d2563f"/><circle cx="5" cy="-6" r="2.600" fill="#d2563f"/><circle cx="1" cy="-1" r="2.600" fill="#d2563f"/>' : ''}</g>`;
      const ship = (x, y, s, flag) => `<g transform="translate(${x} ${y}) scale(${s})"><use href="#strawberry-history-v"/>${flag}</g>`;
      const sea = '<path d="M0 60q8 -4 16 0t16 0 16 0 16 0 16 0 18 0V80H0Z" fill="#6a98bd"/><path d="M8 70h16M46 73h18M74 67h12" stroke="#a9c9dc" stroke-width="2" stroke-linecap="round"/>';
      const wig = '<path d="M-9 -31Q-12 -24 -8 -21L-6 -28ZM9 -31Q12 -24 8 -21L6 -28Z" fill="#efe9df"/><path d="M-3 -24L0 -19L3 -24Z" fill="#fffdf8"/>';
      const treeB = (x, y, s) => tree(x, y, s, '#7fae86');
      add('strawberry-history', '320 418', 'いちごの れきしの ねんぴょう。ローマの もりの いちご、1368ねん ルーヴル、1714ねん フレジエ、1766ねん デュシェーヌ、1830ねんだい にっぽんへ、1900ねんごろ ふくば、1901ねん いしがき いちご、1960ねんごろ ビニール、1996ねん とちおとめ', `
        <defs><clipPath id="strawberry-history-c"><path d="M0 80V8Q0 0 8 0H90Q98 0 98 8V80Z"/></clipPath><g id="strawberry-history-v"><path d="M-12 -4V-40M8 -4V-36" stroke="#6b4a35" stroke-width="2.500"/><path d="M-24 -36Q-14 -31 -2 -36Q3 -23 -2 -11Q-14 -7 -24 -11Q-19 -23 -24 -36Z" fill="#fffdf8"/><path d="M0 -32Q8 -28 18 -32Q23 -22 18 -11Q8 -7 0 -11Q5 -22 0 -32Z" fill="#efe3cc"/><path d="M-32 -8H28L22 6H-24Z" fill="#8a5f42"/><path d="M-32 -8H28L26.500 -4H-30Z" fill="#b0835a"/></g><g id="strawberry-history-b">${bush0(0, 0, 1)}</g><g id="strawberry-history-g">${bush0(0, 0, 1, 0)}</g><g id="strawberry-history-s">${berry(0, 0, 1)}</g></defs>${bg(418, '#d9b3a4')}
        ${cell(0, 8, 'ローマ', ['もりの', 'いちごを', 'たべる'], `${sky('#d7e6cf', '#a9bf82', 60)}${treeB(76, 62, 1.500)}${treeB(16, 60, 0.900)}${P(48, 75, 1.050, { top: '#fffdf8', bottom: '#e8dcc6', arm: '<path d="M-6 -21L-9 -14M6 -21L11 -23" stroke="#f3cfae" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' }, '<path d="M-6 -23L6 -12L5 -6H-6Z" fill="#fffdf8"/><path d="M-5.500 -23L6.500 -13V-10L-6.500 -20Z" fill="#c9634e"/><circle cx="12" cy="-25" r="2.600" fill="#d2563f"/><path d="M10 -27.500h4" stroke="#4f9a72" stroke-width="1.500"/>')}${bush(22, 76, 0.850)}${bush(74, 77, 0.850)}`)}
        ${cell(1, 8, '1368', ['ルーヴルの', 'にわに', '1200かぶ'], `${sky('#cfe3ec', '#a9c587', 52)}<path d="M34 52V24H88V52Z" fill="#e6d8bd"/><path d="M28 52V26H42V52ZM80 52V26H94V52Z" fill="#d3c19d"/><path d="M26 27L35 9L44 27ZM78 27L87 9L96 27Z" fill="#6f7f98"/><path d="M42 25L47 16H75L80 25Z" fill="#8493ab"/><path d="M47 31h5v8h-5zM58 31h5v8h-5zM69 31h5v8h-5z" fill="#6f7f88"/><path d="M56 52V46Q61 41 66 46V52Z" fill="#6b4a35"/>${[0, 1, 2, 3, 4].map(i => bush(13 + i * 18, 65, 0.550) + bush(13 + i * 18, 78, 0.620)).join('')}`)}
        ${cell(2, 8, '1714', ['フレジエが', 'チリから', '5かぶ'], `<rect width="98" height="80" fill="#cfe3ec"/>${ship(56, 60, 1, '<path d="M-12 -44h10l-3 3 3 3h-10z" fill="#6a98bd"/>')}${sea}${[0, 1, 2, 3, 4].map(i => `<path d="M${33 + i * 10} 52h7l-1 6h-5z" fill="#c98558"/>${bush(36.500 + i * 10, 53, 0.420, 0)}`).join('')}`)}
        ${cell(3, 144, '1766', ['デュシェーヌが', 'かけあわせを', 'みぬく'], `${sky('#e6dcec', '#b98a63', 62)}<rect x="66" y="10" width="26" height="32" fill="#cfe6ec"/><path d="M79 10V42M66 26H92" stroke="#fffdf8" stroke-width="2.500"/>${P(40, 80, 1.300, { top: '#4f6f8c', hair: '#efe9df' }, wig)}<rect y="65" width="98" height="15" fill="#a57a58"/><path d="M50 63L62 60L74 63V71L62 68L50 71Z" fill="#fffdf8"/><path d="M53 65l6 -2M65 63l6 2" stroke="#8a7a69" stroke-width="1.200"/>${str(13, 66, 0.360)}${str(86, 65, 0.460)}`)}
        ${cell(4, 144, '1830ねんだい', ['オランダの', 'ふねで', 'にっぽんへ'], `<rect width="98" height="80" fill="#f3d9bd"/><path d="M58 60L76 38L84 40L98 28V60Z" fill="#8fae8c"/>${ship(38, 62, 0.850, '<path d="M-12 -46h14v3h-14z" fill="#c9634e"/><path d="M-12 -43h14v3h-14z" fill="#fffdf8"/><path d="M-12 -40h14v3h-14z" fill="#4f7fa8"/>')}${sea}<path d="M68 62H98V80H74Z" fill="#c9b27e"/><path d="M76 62V50H94V62Z" fill="#f3e6d6"/><path d="M71 51L78 42H92L99 51Z" fill="#5d6c75"/><rect x="82" y="54" width="6" height="8" fill="#8a5f42"/>`)}
        ${cell(5, 144, '1900ごろ', ['はじめての', 'ひんしゅ', '「ふくば」'], `${sky('#dfe9dc', '#8a6449', 60)}<path d="M8 60V38L49 24L90 38V60Z" fill="#e4f2f3"/><path d="M8 60V38L49 24L90 38V60M29 60V31M49 60V24M69 60V31M8 46H90" stroke="#a9b9c0" stroke-width="2" fill="none"/>${bush(18, 74, 0.900)}${bush(82, 74, 0.900)}${str(49, 58, 0.820)}`)}
        ${cell(6, 280, '1901', ['くのうの', 'いしがき いちご'], `<rect width="98" height="80" fill="#cfe3ec"/><path d="M0 80V36L98 22V80Z" fill="#9a8f80"/>${[0, 1, 2].map(r => [0, 1, 2, 3, 4].map(c => { const x = c * 22 - (r % 2) * 11 + 1, y = 39 + r * 15 - c * 3; return `<path d="M${x} ${y + 2}l5 -3 12 -1 3 5 -2 8 -15 1z" fill="${(r + c) % 2 ? '#c3bbad' : '#b3aa9a'}"/>`; }).join('')).join('')}${[[20, 50], [44, 62], [66, 44], [86, 60], [18, 78], [62, 78]].map(([x, y]) => bush(x, y, 0.620)).join('')}`)}
        ${cell(7, 280, '1960ごろ', ['ビニールで', 'はやく そだてる'], `${sky('#dcebee', '#a57a58', 50)}<path d="M0 50Q30 38 60 48T98 44V54H0Z" fill="#9fbf96"/>${[[25, 78, 1], [73, 78, 1]].map(([x, y]) => `<path d="M${x - 21} ${y}L${x - 10} 54H${x + 10}L${x + 21} ${y}Z" fill="#755239"/>${bush(x, 60, 0.450)}${bush(x - 2, 68, 0.600)}${bush(x + 1, 78, 0.850)}<path d="M${x - 21} ${y}Q${x - 22} 46 ${x} 46T${x + 21} ${y}Z" fill="#fffdf8" opacity=".38"/><path d="M${x - 21} ${y}Q${x - 22} 46 ${x} 46T${x + 21} ${y}" stroke="#fffdf8" stroke-width="2" fill="none"/><path d="M${x - 14} 62Q${x - 12} 53 ${x - 5} 51" stroke="#fffdf8" stroke-width="2.500" fill="none" stroke-linecap="round"/>`).join('')}`)}
        ${cell(8, 280, '1996', ['「とちおとめ」が', 'とうろく'], `${sky('#f1cfc9', '#c98f86', 56)}<path d="M12 44H86L80 76H18Z" fill="#e9f4f6"/><path d="M12 44H86L85 50H13Z" fill="#fffdf8"/>${str(30, 46, 0.560)}${str(50, 45, 0.560)}${str(70, 46, 0.560)}${str(38, 60, 0.560)}${str(60, 60, 0.560)}<path d="M15 60H83L80 76H18Z" fill="#cde2e8" opacity=".6"/>`)}<path d="${[8, 144, 280].map(y => [106, 209].map(x => `M${x} ${y + 33}l7 7l-7 7z`).join('')).join('')}" fill="#c97f3e" stroke="#c97f3e" stroke-width="2" stroke-linejoin="round"/>`);
    }

    // ---------- いちごと いう ことば ----------
    {
      const wild = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${leaf(0, 0, -48, 0.450)}${leaf(0, 0, 48, 0.450)}${leaf(0, -2, 0, 0.500, '#6aab88')}${[[-9, 1], [7, 3], [-1, -7]].map(([a, b]) => `<g transform="translate(${a} ${b})"><circle r="4.500" fill="#d2563f"/><circle cx="-1.500" cy="-1.500" r="1.700" fill="#eb9a86"/><circle cx="1.800" cy="1.500" r="1.600" fill="#b5402f"/></g>`).join('')}</g>`;
      add('strawberry-words', '320 262', '「いちご」と いう ことばの うつりかわり。むかしは「いちびこ」、やがて「いちご」。えいごは ストロベリー', `
        ${bg(262, '#d7e6cf')}<path d="M0 104Q50 74 104 96T206 90V262H0Z" fill="#a9c587"/><path d="M0 146Q100 130 206 146V262H0Z" fill="#8fb070"/>${tree(16, 112, 1.700, '#6f9f78')}${tree(196, 104, 1.200, '#7fae86')}
        <path d="M206 0H320V262H206Z" fill="#cfe0ee"/><path d="M206 108Q262 88 320 104V262H206Z" fill="#b7cf96"/><path d="M206 150Q262 140 320 150V262H206Z" fill="#a08058"/><path d="M262 104V74H304V104Z" fill="#efe3cc"/><path d="M256 76L268 58H298L310 76Z" fill="#a5563f"/><rect x="278" y="84" width="10" height="20" fill="#7a5338"/><rect x="203" width="6" height="262" fill="${WHITE}"/>
        ${shadow(52, 200, 24, 4)}${P(52, 200, 1.800, { top: '#f6ecd2', bottom: '#e0cfa8', hair: '#2f2b28' }, '<path d="M-11 -34a4 5 0 1 1 1 9zM11 -34a4 5 0 1 0 -1 9z" fill="#2f2b28"/><path d="M-7 -17H7V-14H-7Z" fill="#c9634e"/><path d="M-5 -23L0 -17L5 -23" stroke="#c9634e" stroke-width="1.200" fill="none"/>')}
        ${shadow(150, 200, 24, 4)}${P(150, 200, 1.600, { top: '#d98472', bottom: '#8c6aa0', hair: '#2f2b28', long: true, arm: '<path d="M-6 -21L-9 -14M6 -21L11 -22" stroke="#d98472" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="12" cy="-22.500" r="1.900" fill="#f3cfae"/>' }, '<path d="M-5 -23L0 -17L5 -23" stroke="#fffdf8" stroke-width="1.600" fill="none"/><circle cx="13" cy="-26" r="2.600" fill="#d2563f"/><path d="M11 -28.500h4" stroke="#4f9a72" stroke-width="1.400"/>')}
        ${wild(16, 206, 0.950)}${wild(92, 208, 1)}${wild(190, 208, 0.850)}
        ${shadow(248, 200, 24, 4)}${P(248, 200, 1.750, { top: '#6a98bd', bottom: '#6b4a35', hair: '#d9a94e', arm: '<path d="M-6 -21L-9 -13M6 -21L10 -17L14 -20" stroke="#6a98bd" stroke-width="3.800" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="15" cy="-21" r="1.900" fill="#f3cfae"/>' }, '<path d="M-10 -37H10L7 -40Q6 -45 0 -45T-7 -40Z" fill="#a5563f"/>')}${berry(283, 151, 0.850)}
        ${say(52, 84, 'いちびこ', 54, 116, 15)}${say(150, 84, 'いちご', 150, 128, 16)}${say(264, 40, 'ストロベリー', 252, 114, 13)}${next(103, 84)}
        ${tag(52, 222, 'むかし', null, null, 12.500)}${tag(150, 222, 'やがて', null, null, 12.500)}${tag(264, 222, 'えいご', null, null, 12.500)}
        <rect y="236" width="320" height="26" fill="#d9b978"/>${T(160, 254, 'なまえは どこから？', 14)}`);
    }
  }

  // ---------- たまご ----------
  // たまご（たて）。高さ 40*s、(x, y) が下
  const EG = 'M0 -40C9 -40 15 -25 15 -15C15 -5 8 0 0 0S-15 -5 -15 -15C-15 -25 -9 -40 0 -40Z';
  const egg = (x, y, s, c = '#e9c9a4', d = '#d1a77c', l = '#f6e2c8', r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="${EG}" fill="${c}"/><path d="M3 -39.500C10 -37 15 -24 15 -15C15 -5 8 0 0 0C-4 0 -8 -1 -10.500 -3C6 -3 12 -18 3 -39.500Z" fill="${d}"/><ellipse cx="-6" cy="-27" rx="3" ry="6" transform="rotate(18 -6 -27)" fill="${l}"/></g>`;
  const WH = ['#fbf8f1', '#dfdcd6', '#ffffff'], BR = ['#c98a5e', '#a96c45', '#dfa981'];
  const pack = (x, y, n, w, eggs) => `<path d="M${x - w / 2} ${y - 22}H${x + w / 2}L${x + w / 2 - 5} ${y}H${x - w / 2 + 5}Z" fill="#a9c6d2"/>${Array.from({ length: n }, (_, i) => eggs(x - w / 2 + (i + 0.5) * (w / n), i)).join('')}<path d="M${x - w / 2} ${y - 22}${Array.from({ length: n }, () => `q${w / n / 2} 10 ${w / n} 0`).join('')}L${x + w / 2 - 5} ${y}H${x - w / 2 + 5}Z" fill="#d6e9ef" opacity=".85"/><path d="M${x - w / 2 - 2} ${y - 24}H${x + w / 2 + 2}" stroke="#eef7f9" stroke-width="2.500" opacity=".8"/>`;
  const chick = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 -2V6M5 -2V6M-9 6H-3M2 6H8" stroke="#d98a4a" stroke-width="2.200" stroke-linecap="round"/><path d="M-24 -20C-20 -14 -16 -16 -12 -18C-8 -26 14 -24 14 -10C14 0 6 2 -2 2C-14 2 -22 -8 -24 -20Z" fill="#f0cd5c"/><path d="M14 -10C14 0 6 2 -2 2C-8 2 -13 -1 -17 -5C0 0 8 -6 10 -20Q14 -16 14 -10Z" fill="#dcb03f"/><circle cx="8" cy="-25" r="11.500" fill="#f5d977"/><path d="M18 -28L26 -24L18 -21Z" fill="#d98a4a"/><circle cx="11" cy="-27" r="1.800" fill="${INK}"/><circle cx="8" cy="-21" r="2.400" fill="#e9a88a"/><path d="M-10 -12Q-2 -18 3 -10Q-3 -2 -10 -12Z" fill="#dcb03f"/></g>`;

  add('egg-supermarket-chick', '320 256', 'スーパーで かった たまごを あたためたら、ひよこは うまれるのかな？', `
    ${bg(256, '#f3e2cc')}<path d="M0 0H138V206H0Z" fill="#dfe9ec"/><path d="M0 0H138V26H0Z" fill="#5f9f7f"/><path d="M0 26${'q11.500 12 23 0'.repeat(6)}V20H0Z" fill="#4a8468"/>
    <path d="M10 50H128V206H10Z" fill="#8fa6b0"/><path d="M16 56H122V200H16Z" fill="#eef5f6"/><path d="M16 56H122V62H16Z" fill="#fffdf0"/><path d="M12 112H126V119H12ZM12 172H126V179H12Z" fill="#b4c3ca"/>
    ${[[34, '#c9634e'], [52, '#6a98bd'], [70, '#e5b844']].map(([x, c]) => `<path d="M${x - 7} 112V84L${x - 4} 78H${x + 4}L${x + 7} 84V112Z" fill="${WHITE}"/><rect x="${x - 7}" y="91" width="14" height="12" fill="${c}"/>`).join('')}<path d="M86 112V92H116V112Z" fill="#e6b25a"/><path d="M86 92H116V98H86Z" fill="#f3d089"/>
    ${pack(69, 172, 5, 98, (x, i) => egg(x, 168, 0.720))}
    <rect y="206" width="138" height="50" fill="#b9c3c6"/><path d="M138 178H320V256H138Z" fill="#c69a74"/><rect x="138" y="174" width="182" height="5" fill="${WHITE}"/><rect x="135" width="6" height="256" fill="${WHITE}"/>
    <path d="M178 24H288Q306 24 306 48V76Q306 102 284 102H190Q172 102 172 78V48Q172 24 190 24Z" fill="${WHITE}"/><circle cx="236" cy="113" r="7" fill="${WHITE}"/><circle cx="236" cy="127" r="4.500" fill="${WHITE}"/>
    ${chick(208, 88, 1.250)}${T(269, 80, 'ひよこ？', 16, '#b8503c', 'middle', 700)}
    ${shadow(236, 216, 62, 7)}<path d="M178 196Q172 214 192 216H280Q300 214 294 196Q286 206 236 206T178 196Z" fill="#55839f"/>
    ${egg(236, 206, 1.550)}<path d="M178 196Q200 190 208 196Q236 210 264 196Q276 190 294 196Q296 212 280 216H192Q174 212 178 196Z" fill="#7fa9c4"/><path d="M190 204l8 6M208 206l8 7M228 208l4 7M250 208l-4 7M268 205l-7 7M284 202l-8 8" stroke="#55839f" stroke-width="2.500" stroke-linecap="round"/>
    ${[[196, 186, 0], [276, 186, 0]].map(([x, y]) => `<path d="M${x} ${y}q-7 -7 0 -14t0 -14" stroke="#e08a55" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}
    ${arrow(174, 146, 90, 28, '#e08a55', 9)}
    ${tag(69, 228, 'スーパーの たまご', null, null, 13)}${tag(236, 236, 'あたためると', null, null, 13)}`);

  // ---------- たまごの れきし ----------
  {
    const cock = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 -10V0M7 -10V0M-3 0h6M7 0h6M-3 0h-4M7 0h-4" stroke="#d9a04a" stroke-width="2.600" stroke-linecap="round"/><path d="M-16 -22C-34 -22 -42 -38 -34 -54C-28 -62 -20 -60 -18 -54C-24 -50 -22 -38 -8 -34Z" fill="#2f6655"/><path d="M-16 -24C-28 -28 -32 -40 -26 -50C-22 -54 -17 -52 -16 -48C-20 -44 -16 -36 -6 -34Z" fill="#4f8f78"/><path d="M-20 -30C-16 -38 -4 -34 4 -42L10 -54H24C24 -40 26 -28 20 -18C12 -6 -8 -4 -16 -16Z" fill="#b5603a"/><path d="M24 -46C24 -34 26 -26 20 -18C12 -6 -8 -4 -16 -16C2 -10 16 -18 14 -46Z" fill="#93482a"/><path d="M8 -46C8 -62 24 -64 26 -54C27 -46 22 -38 22 -32C14 -28 4 -34 2 -40Z" fill="#e0a04f"/><path d="M-10 -26Q2 -34 10 -24Q2 -12 -10 -26Z" fill="#6b3524"/><path d="M10 -58C6 -66 11 -70 14 -65C15 -73 21 -72 21 -65C25 -70 29 -65 26 -58Z" fill="#d2563f"/><path d="M27 -54L35 -51L27 -48Z" fill="#e5b844"/><path d="M26 -48Q31 -42 26 -39Q22 -42 24 -48Z" fill="#d2563f"/><circle cx="21" cy="-54" r="1.700" fill="${INK}"/></g>`;
    const hut = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-44 0L-8 -50H8L44 0Z" fill="#c9a868"/><path d="M8 -50L44 0H14L0 -50Z" fill="#aa8748"/><path d="M-13 -54L13 -46M13 -54L-13 -46" stroke="#7d5639" stroke-width="4" stroke-linecap="round"/><path d="M-12 0V-18Q0 -26 12 -18V0Z" fill="#5a4334"/><path d="M-36 -6L-10 -44M-26 -4L-6 -44" stroke="#e0c78c" stroke-width="1.500"/></g>`;
    const old = '<path d="M-7 -17H7V-14H-7Z" fill="#8a5f42"/>';
    add('egg-history', '320 262', 'むかし ニワトリは みて たのしむ とりだった。いまは まいにち たまごを たべる', `
      ${bg(262, '#d7e6ee')}${cloud(118, 30, 0.700)}<path d="M0 98Q40 66 90 90T160 82V210H0Z" fill="#a9c587"/>${hut(38, 118, 0.900)}<path d="M0 116Q80 108 160 118V210H0Z" fill="#c9b27e"/>
      ${shadow(116, 184, 28, 5)}${cock(114, 184, 1.120)}
      ${P(24, 202, 1.750, { top: '#efe3cc', bottom: '#d9c4a2', hair: '#2f2b28', arm: '<path d="M-6 -21L-9 -14M6 -21L12 -25" stroke="#efe3cc" stroke-width="3.600" stroke-linecap="round" fill="none"/><circle cx="13" cy="-26" r="1.900" fill="#f3cfae"/>' }, old)}
      ${P(64, 204, 1.300, { top: '#d9a48a', bottom: '#d9c4a2', hair: '#2f2b28', long: true }, old)}
      
      <path d="M160 0H320V210H160Z" fill="#f3e2cc"/><rect x="178" y="18" width="54" height="48" rx="3" fill="#cfe6ec"/><path d="M205 18V66M178 42H232" stroke="${WHITE}" stroke-width="3"/><path d="M280 0V26" stroke="#7d6f60" stroke-width="2"/><path d="M264 40Q280 14 296 40Z" fill="#e5b844"/>
      ${P(268, 176, 2, { top: '#6a98bd', legs: false, long: true, hair: '#6b4a35', mouth: 'M-2.400 -27.800Q0 -24.600 2.400 -27.800Z' })}
      <path d="M160 152H320V210H160Z" fill="#b98a63"/><path d="M160 152H320V160H160Z" fill="#cda27a"/>
      ${pack(204, 166, 4, 74, x => egg(x, 162, 0.720))}
      ${shadow(262, 182, 44, 6)}<ellipse cx="262" cy="178" rx="42" ry="11" fill="${WHITE}"/><ellipse cx="262" cy="177" rx="32" ry="7.500" fill="#dbe6ea"/><path d="M236 177Q238 169 252 171Q264 166 276 171Q290 172 286 179Q274 186 262 182Q240 185 236 177Z" fill="${WHITE}"/><path d="M252 176Q253 167 263 167T274 176Q263 181 252 176Z" fill="#eeb03c"/><path d="M257 172q2 -3 6 -3" stroke="#f9dc94" stroke-width="2" fill="none" stroke-linecap="round"/>
      <rect x="157" width="6" height="210" fill="${WHITE}"/><circle cx="160" cy="104" r="13" fill="${WHITE}"/>${next(157, 104)}
      <path d="M0 210H160V262H0Z" fill="#b39a63"/><path d="M160 210H320V262H160Z" fill="#a57a58"/>
      ${era(58, 214, 'むかし')}${tag(80, 246, 'みて たのしむ とり', null, null, 12)}${era(222, 214, 'いま')}${tag(240, 246, 'まいにち たべる', null, null, 12)}`);
  }

  // ---------- たまごと いう ことば ----------
  add('egg-words', '320 256', 'むかしは「かいご」、いまは「たまご」。えいごでは エッグ', `
    ${bg(256, '#dcc7a0')}<path d="M0 0H100V10H0ZM14 0H24V160H14Z" fill="#8a5f42"/><path d="M34 26H92V84H34Z" fill="#f6ecd2"/><path d="M53 26V84M73 26V84M34 45H92M34 65H92" stroke="#a57a58" stroke-width="2.500"/>
    <path d="M100 0H214V170H100Z" fill="#cfe0d6"/><path d="M214 0H320V170H214Z" fill="#c8d5e6"/><path d="M214 24H320M214 58H320M214 92H320M214 126H320M246 0V24M290 0V24M230 24V58M270 24V58M310 24V58M246 58V92M290 58V92M230 92V126M270 92V126M310 92V126" stroke="#dbe4f0" stroke-width="3"/><rect x="97" width="6" height="170" fill="${WHITE}"/><rect x="211" width="6" height="170" fill="${WHITE}"/>
    ${P(54, 178, 2.200, { top: '#8a6a4f', hair: '#2f2b28', legs: false }, '<path d="M-3 -41Q0 -47 3 -41Z" fill="#2f2b28"/><path d="M-5 -24L0 -17L5 -24" stroke="#f6ecd2" stroke-width="2" fill="none"/>')}
    ${P(157, 178, 2.200, { top: '#e5b844', legs: false, long: true, hair: '#6b4a35' })}
    ${P(266, 178, 2.200, { top: '#c9634e', legs: false, hair: '#d9a94e' }, '<path d="M-5 -24H5V-21H-5Z" fill="#f6ecd2"/>')}
    <path d="M0 158H320V256H0Z" fill="#b98a63"/><path d="M0 158H320V168H0Z" fill="#cda27a"/>
    ${[[54, '#7a4a4a', '#5f3838'], [157, '#5f9f7f', '#4a8468'], [266, '#6f9fbb', '#55839f']].map(([x, c, d]) => `${shadow(x, 206, 26, 5)}${egg(x, 196, 1.150)}<path d="M${x - 19} 183H${x + 19}Q${x + 17} 197 ${x + 5} 199L${x + 11} 206H${x - 11}L${x - 5} 199Q${x - 17} 197 ${x - 19} 183Z" fill="${c}"/><path d="M${x + 8} 183H${x + 19}Q${x + 17} 197 ${x + 5} 199L${x + 11} 206H${x + 2}Q${x + 9} 196 ${x + 8} 183Z" fill="${d}"/>`).join('')}
    ${say(54, 62, 'かいご', 54, 86, 17)}${say(157, 62, 'たまご', 157, 86, 17)}${say(266, 62, 'エッグ', 266, 86, 17)}
    ${tag(54, 230, 'むかし', null, null, 14)}${tag(157, 230, 'いま', null, null, 14)}${tag(266, 230, 'えいご', null, null, 14)}`);

  // ---------- たまごの いろ ----------
  {
    const yolk = (x, y, c, d, l, b) => `${shadow(x, y + 27, 44, 6)}<ellipse cx="${x}" cy="${y}" rx="55" ry="31" fill="${b}"/><path d="M${x - 55} ${y}A55 31 0 0 0 ${x + 55} ${y}Q${x + 50} ${y + 36} ${x} ${y + 38}T${x - 55} ${y}Z" fill="${b}"/><ellipse cx="${x}" cy="${y}" rx="55" ry="31" fill="#fff" opacity=".28"/><ellipse cx="${x}" cy="${y + 1}" rx="49" ry="26" fill="#eef1ea"/><path d="M${x - 42} ${y + 2}Q${x - 38} ${y - 18} ${x - 12} ${y - 17}Q${x + 14} ${y - 24} ${x + 36} ${y - 10}Q${x + 46} ${y + 8} ${x + 24} ${y + 18}Q${x - 6} ${y + 26} ${x - 28} ${y + 17}Q${x - 42} ${y + 12} ${x - 42} ${y + 2}Z" fill="#fffef6"/><ellipse cx="${x}" cy="${y + 2}" rx="21" ry="15" fill="${d}"/><ellipse cx="${x}" cy="${y - 1}" rx="21" ry="15" fill="${c}"/><path d="M${x - 13} ${y - 5}Q${x - 9} ${y - 11} ${x - 1} ${y - 11}" stroke="${l}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`;
    add('egg-colors', '320 254', 'しろい たまご（しろだま）と、ちゃいろい たまご（あかだま）。きみの いろも こい ものと うすい ものが ある', `
      ${bg(254, '#a9c3b4')}<path d="M0 0H320V46H0Z" fill="#c4d6ca"/><rect y="42" width="320" height="5" fill="${WHITE}"/><rect y="47" width="320" height="207" fill="#c69a74"/><path d="M0 96H320M0 150H320M0 204H320" stroke="#b5895f" stroke-width="2"/>
      ${plant(24, 44)}<path d="M52 44V24H70V44Z" fill="#6a98bd"/><path d="M56 24L53 6M61 24V4M66 24L70 8" stroke="#8a5f42" stroke-width="3" stroke-linecap="round"/>
      ${shadow(83, 170, 72, 9)}<path d="M12 128Q10 78 83 76T154 128Z" fill="#8a5f42"/>
      ${egg(42, 138, 1.300, ...WH, -12)}${egg(66, 128, 1.150, ...WH, 6)}${egg(124, 138, 1.300, ...BR, 12)}${egg(100, 128, 1.150, ...BR, -6)}${egg(62, 148, 1.350, ...WH, 5)}${egg(105, 148, 1.350, ...BR, -4)}
      <path d="M8 124Q83 142 158 124L146 162Q142 172 130 172H36Q24 172 20 162Z" fill="#b98352"/><path d="M8 124Q83 142 158 124L156 132Q83 150 10 132Z" fill="#d5a472"/><path d="M34 142l3 26M56 145l2 26M83 146v26M110 145l-2 26M132 142l-3 26M16 150Q83 166 150 150" stroke="#97673c" stroke-width="2.500" fill="none"/>
      ${yolk(244, 92, '#e27f2b', '#c0611a', '#f7b679', '#6f9fbb')}${yolk(244, 180, '#f5dc7c', '#dcbd55', '#fdf3c4', '#6f9fbb')}
      ${tag(42, 60, 'しろだま', 60, 108, 13)}${tag(124, 60, 'あかだま', 108, 104, 13)}
      ${tag(244, 48, 'こい きみ', 244, 88, 13)}${tag(244, 230, 'うすい きみ', 244, 184, 13)}
      ${tag(83, 208, 'なにで きまる？', null, null, 14)}`);
  }

  // ---------- パン ----------
  // あな：[x, y, 直径] を大きさごとにまとめて、丸い点の線でかく
  const holes = (list, c) => { const m = {}; for (const [x, y, d] of list) (m[d] ||= []).push(`M${x} ${y}h.1`); return Object.entries(m).map(([d, p]) => `<path d="${p.join('')}" stroke="${c}" stroke-width="${d}" stroke-linecap="round"/>`).join(''); };
  const fine = (() => { const r = rnd(77), a = []; for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) a.push([Math.round(-29 + i * 7.2 + r() * 3.4), Math.round(-27 + j * 7 + r() * 3.4), [2, 2, 3, 3, 4][Math.floor(r() * 5)]]); return a; })();
  // しょくパンの きりくち。(x, y) がまんなか、はば 80*s
  const slice = (x, y, s, hs = fine) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-32 -39H32Q41 -39 41 -30Q41 -24 38 -21V33Q38 39 32 39H-32Q-38 39 -38 33V-21Q-41 -24 -41 -30Q-41 -39 -32 -39Z" fill="#b9743a"/><path d="M-31 -34H31Q36 -34 36 -29Q36 -25 33 -22V30Q33 34 29 34H-29Q-33 34 -33 30V-22Q-36 -25 -36 -29Q-36 -34 -31 -34Z" fill="#f8e8c6"/>${hs ? holes(hs, '#dcbf8d') : '<path d="M-20 -18h.1M4 -24h.1M22 -10h.1M-8 -4h.1M12 8h.1M-22 14h.1M0 22h.1M22 24h.1" stroke="#dcbf8d" stroke-width="5" stroke-linecap="round"/>'}</g>`;
  const anpan = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20 0C-20 -11 -11 -16 0 -16S20 -11 20 0Q18 5 0 5T-20 0Z" fill="#b9743a"/><path d="M-19 -3C-18 -12 -10 -16 0 -16C9 -16 15 -13 17 -8Q8 -1 -6 -1Q-14 -1 -19 -3Z" fill="#d08e4d"/><path d="M-3 -12h.1M1 -13.500h.1M4 -11h.1M0 -10h.1" stroke="#5a3a26" stroke-width="1.800" stroke-linecap="round"/><path d="M-13 -8Q-10 -12 -6 -13" stroke="#eabb80" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;

  {
    const big = [[-34, -8, 9], [-20, 12, 11], [-6, -14, 13], [14, 8, 14], [30, -10, 9], [36, 8, 7], [-40, 8, 6], [2, 20, 7], [22, 22, 6], [-26, -20, 6], [12, -24, 5], [-12, 4, 5], [28, 4, 4], [4, -2, 4], [-30, 22, 4], [-46, 0, 4], [20, -10, 4], [-18, -8, 4], [44, -2, 4], [-6, 26, 3], [30, -20, 3], [-38, -16, 3]];
    add('bread-holes', '320 250', 'しょくパンと フランスパンを きった ところ。どちらも きりくちが ちいさな あなで いっぱい', `
      ${room(250, 78, '#dfe9dc', '#cda27a')}<rect x="20" y="0" width="100" height="56" fill="#cfe6ec"/><path d="M70 0V56M20 28H120" stroke="${WHITE}" stroke-width="4"/><rect x="14" y="54" width="112" height="6" fill="${WHITE}"/>
      ${shadow(160, 214, 158, 10)}<path d="M20 88H300L316 208H4Z" fill="#a5703f"/><path d="M20 88H300L315 202H5Z" fill="#c08a55"/><path d="M16 118H304M12 150H308M8 178H312" stroke="#b07c49" stroke-width="2"/>
      <path d="M26 96Q28 76 46 74H118Q140 74 142 92V110H26Z" fill="#a9662f"/><path d="M30 88Q34 76 46 74H118Q134 74 140 84Q90 78 30 88Z" fill="#cf9050"/>
      <path d="M176 112Q186 78 222 72L294 58Q314 56 314 74Q314 88 298 96L236 122Z" fill="#b9743a"/><path d="M182 98Q194 78 222 72L294 58Q308 57 312 66Q260 78 182 98Z" fill="#d59a58"/><path d="M212 76L226 92M238 69L252 84M264 64L278 78" stroke="#f3d6a0" stroke-width="6" stroke-linecap="round"/>
      ${shadow(80, 197, 54, 6, 0.2)}${slice(80, 146, 1.280)}
      ${shadow(234, 190, 56, 7, 0.2)}<ellipse cx="232" cy="147" rx="66" ry="44" fill="#a9662f"/><ellipse cx="231" cy="146" rx="60" ry="38.500" fill="#f8e8c6"/><g transform="translate(231 146) scale(1.120 1)">${holes(big, '#d3b27c')}${holes(big.filter(h => h[2] > 5).map(([x, y, d]) => [x + 1, y + 1.5, d - 3]), '#e7cf9e')}</g>
      ${tag(222, 30, 'あなが いっぱい！', null, null, 15)}
      ${tag(80, 230, 'しょくパン', null, null, 14)}${tag(232, 230, 'フランスパン', null, null, 14)}`);
  }

  // ---------- パンの れきし ----------
  {
    const flat = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="3" rx="24" ry="6.500" fill="#a9662f"/><ellipse rx="24" ry="6.500" fill="#d9a262"/><path d="M-12 -1h3M2 2h4M10 -2h3M-4 -3h3" stroke="#8a5430" stroke-width="2.500" stroke-linecap="round"/></g>`;
    const loaf = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20 0C-22 -16 -12 -24 0 -24S22 -16 20 0Q0 5 -20 0Z" fill="#b9743a"/><path d="M-19 -6C-18 -18 -10 -24 0 -24C6 -24 11 -22 14 -18Q4 -8 -19 -6Z" fill="#d59a58"/></g>`;
    const flame = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0C-12 0 -14 -10 -8 -17C-7 -13 -5 -13 -4 -16C-4 -24 1 -27 3 -32C6 -24 14 -18 12 -8Q10 0 0 0Z" fill="#e08a3c"/><path d="M0 0C-6 0 -7 -6 -3 -10C-1 -8 1 -11 2 -15C6 -10 8 0 0 0Z" fill="#f5cf62"/></g>`;
    add('bread-history', '320 330', 'パンの れきし。ひらたい パンから、エジプトの ふくらむ パン、にほんの あんパンと しょくパンへ', `
      ${bg(330, '#d9c4a2')}<defs><clipPath id="bread-history-a"><rect x="8" y="8" width="148" height="142" rx="8"/></clipPath><clipPath id="bread-history-b"><rect x="164" y="8" width="148" height="142" rx="8"/></clipPath><clipPath id="bread-history-c"><rect x="8" y="158" width="304" height="134" rx="8"/></clipPath></defs>
      <g clip-path="url(#bread-history-a)"><rect x="8" y="8" width="148" height="142" fill="#f3d9bd"/>${sun(132, 32, 10)}<path d="M8 66Q50 44 92 62T156 54V150H8Z" fill="#dcb98a"/><path d="M8 90Q80 80 156 92V150H8Z" fill="#c69a6b"/><path d="M120 86q3 -14 1 -22M126 86q-1 -12 4 -20M133 87q2 -9 7 -15" stroke="#a8a05a" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M121 64v-7M130 66l3 -7M140 72l4 -6" stroke="#cbb04f" stroke-width="4" stroke-linecap="round"/>
        ${P(38, 128, 1.500, { top: '#a9785a', bottom: '#8a5f42', hair: '#3a2c24', arm: '<path d="M-6 -21L-9 -14M6 -21L13 -17" stroke="#f3cfae" stroke-width="3.400" stroke-linecap="round" fill="none"/>' }, '<path d="M-6 -23L6 -14V-10L-7 -19Z" fill="#d9b98a"/>')}
        ${shadow(102, 132, 42, 6)}${flame(90, 128, 0.850)}${flame(114, 128, 0.850)}<path d="M66 134Q64 120 72 118T82 134ZM122 134Q122 118 130 118T140 134ZM80 137Q82 127 91 127T102 137ZM102 137Q104 127 113 127T124 137Z" fill="#8a8178"/><path d="M68 124q3 -4 6 -4M125 124q3 -4 6 -4" stroke="#b5ada2" stroke-width="2.500" stroke-linecap="round" fill="none"/><path d="M64 112H140L136 119H68Z" fill="#6f675f"/><path d="M64 112L74 107H130L140 112Z" fill="#989085"/>${flat(102, 105, 1.150)}</g>
      <g clip-path="url(#bread-history-b)"><rect x="164" y="8" width="148" height="142" fill="#cfe6ec"/><path d="M178 82L222 34L266 82Z" fill="#e3c07c"/><path d="M222 34L266 82H234Z" fill="#c49c55"/><path d="M256 82L284 52L312 82Z" fill="#d8b36c"/><path d="M284 52L314 82H292Z" fill="#b98f4b"/><path d="M164 82H312V150H164Z" fill="#e6cd97"/><path d="M164 82H312V88Q240 96 164 88Z" fill="#8fb070"/>
        ${P(192, 134, 1.550, { top: '#f3cfae', skin: '#d9a57c', bottom: '#fffdf8', hair: '#2f2b28', long: true, arm: '<path d="M-6 -21L-9 -14M6 -21L13 -16" stroke="#d9a57c" stroke-width="3.400" stroke-linecap="round" fill="none"/>' }, '<path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500H-7L-7.200 -20Q-7 -23.500 -5 -24Z" fill="#d9a57c"/><path d="M-6 -24Q0 -15 6 -24L4 -25Q0 -20 -4 -25Z" fill="#4f7fa8"/><path d="M-7 -13.500H7L8 -5H-8Z" fill="#fffdf8"/><path d="M-7 -13.500H7V-11.500H-7Z" fill="#e5b844"/>')}
        ${shadow(260, 136, 46, 6)}<path d="M214 114H306V134H214Z" fill="#b98a63"/><path d="M212 108H308V115H212Z" fill="#d3a67c"/>${loaf(236, 107, 0.920)}${loaf(280, 107, 0.920)}${loaf(258, 108, 1)}</g>
      <g clip-path="url(#bread-history-c)"><rect x="8" y="158" width="304" height="134" fill="#f3e6d6"/><path d="M8 158H312V170H8Z" fill="#7d5639"/>${[0, 1, 2, 3].map(i => `<path d="M${16 + i * 27} 168h26v26q-13 4 -26 0z" fill="#4f6f8c"/>`).join('')}<path d="M134 178H304V184H134Z" fill="#a0744e"/>
        <path d="M158 178V166M208 178V166" stroke="#c9a27c" stroke-width="5"/>
        ${P(58, 272, 1.850, { top: '#fffdf8', bottom: '#5a5f70', hair: '#3f3a36' }, '<path d="M-9 -36H9L10 -44Q7 -49 0 -48Q-7 -49 -10 -44Z" fill="#fffdf8"/><path d="M-9 -38H9V-35.500H-9Z" fill="#dfdcd6"/><path d="M-5 -22H5L6 -8H-6Z" fill="#dbe6ea"/>')}
        <path d="M8 262H312V292H8Z" fill="#a0744e"/><path d="M8 256H312V264H8Z" fill="#c08a55"/>
        ${shadow(150, 256, 44, 4)}${anpan(128, 251, 1.050)}${anpan(172, 251, 1.050)}${anpan(150, 244, 1.150)}
        ${shadow(256, 256, 46, 4)}<path d="M240 200H292Q302 200 302 208Q302 213 299 215V256H240Z" fill="#a9662f"/><path d="M226 200H292Q300 200 301 206H226Z" fill="#cf9050"/>${slice(243, 228, 0.720, null)}</g>
      ${next(156.500, 78)}<path d="M231 151H245L238 158Z" fill="#c97f3e" stroke="#c97f3e" stroke-width="3" stroke-linejoin="round"/>
      ${tag(56, 22, 'ひらたい', null, null, 13)}${tag(276, 22, 'エジプト', null, null, 12)}${tag(205, 22, 'ふくらむ', null, null, 13)}
      ${tag(158, 206, 'にほんの パン', null, null, 13)}${tag(150, 278, 'あんパン', null, null, 13)}${tag(256, 278, 'しょくパン', null, null, 13)}
      ${T(160, 316, 'やく 1まん4せん ねん まえ → いま', 14)}`);
  }

  // ---------- パンと いう ことば ----------
  add('bread-words', '320 256', '「パン」は ポルトガルごの パォンから。えいごでは ブレッド', `
    ${bg(256, '#cfe6ec')}${cloud(36, 28, 0.900)}<path d="M130 66Q160 36 212 52V90H130Z" fill="#8fb58a"/><path d="M0 62H212V170H0Z" fill="#6a98bd"/><path d="M10 76h22M168 78h26M96 128h20M4 134h16M100 148h18" stroke="#a9c9dc" stroke-width="2.500" stroke-linecap="round"/>
    <g transform="translate(104 86) scale(1.050)"><path d="M-16 -6V-52M14 -6V-46" stroke="#6b4a35" stroke-width="3"/><path d="M-32 -48Q-18 -42 -2 -48Q4 -31 -2 -16Q-18 -10 -32 -16Q-26 -31 -32 -48Z" fill="#fffdf8"/><path d="M-10 -46L-2 -48Q4 -31 -2 -16L-10 -13Q-4 -30 -10 -46Z" fill="#e4dfd2"/><path d="M4 -43Q14 -38 27 -43Q32 -30 27 -16Q14 -10 4 -16Q9 -30 4 -43Z" fill="#fffdf8"/><path d="M-42 -16H-28V-8H24L36 -14L28 8H-34Z" fill="#8a5f42"/><path d="M-42 -16H-28V-8H24L36 -14L34 -7H-38Z" fill="#b0835a"/></g>
    <path d="M0 166H212V226H0Z" fill="#c9b594"/><path d="M0 166H212V173H0Z" fill="#dccba9"/><path d="M40 173V190M100 173V190M160 173V190M0 190H212M20 190V208M80 190V208M140 190V208" stroke="#b7a27e" stroke-width="2" fill="none"/>
    <path d="M212 0H320V226H212Z" fill="#e6dcec"/><path d="M212 0H320V22H212Z" fill="#d5c8de"/><rect x="238" y="34" width="0" height="0"/><path d="M212 160H320V226H212Z" fill="#b98a63"/><rect x="212" y="156" width="108" height="5" fill="${WHITE}"/><rect x="209" width="6" height="226" fill="${WHITE}"/>
    ${shadow(44, 208, 26, 4)}${P(44, 208, 1.850, { top: '#a5563f', bottom: '#d9a94e', hair: '#6b4a35', arm: '<path d="M-6 -21L-9 -13M6 -21L11 -16L15 -19" stroke="#a5563f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="16" cy="-20" r="1.900" fill="#f3cfae"/>' }, '<path d="M-13 -36Q0 -41 13 -36L9 -38Q8 -47 0 -47T-9 -38Z" fill="#5a4334"/><path d="M7 -44Q13 -50 16 -46Q13 -42 8 -40Z" fill="#fffdf8"/><path d="M-7 -23Q0 -18 7 -23L6 -25H-6Z" fill="#fffdf8"/>')}
    <g transform="translate(76 166)"><path d="M-13 0C-15 -11 -8 -16 0 -16S15 -11 13 0Q0 4 -13 0Z" fill="#b9743a"/><path d="M-12 -5C-11 -12 -7 -16 0 -16Q6 -16 9 -12Q2 -5 -12 -5Z" fill="#d59a58"/></g>
    ${shadow(158, 208, 26, 4)}${P(158, 208, 1.850, { top: '#6f8f7f', bottom: '#5a5f70', hair: '#2f2b28' }, '<path d="M-3 -41Q-2 -46 0 -46T3 -41Z" fill="#2f2b28"/><path d="M-5 -24L0 -17L5 -24" stroke="#fffdf8" stroke-width="1.600" fill="none"/><path d="M-7 -15H7V-12.500H-7Z" fill="#3f4a50"/><path d="M-7 -12.500H7L6 -4H-6Z" fill="#5a5f70"/>')}
    ${P(246, 196, 1.850, { top: '#6a98bd', bottom: '#6b4a35', hair: '#d9a94e', long: true })}
    <path d="M222 180H310V208H222Z" fill="#8a5f42"/><path d="M220 174H312V182H220Z" fill="#a57a58"/>${slice(292, 153, 0.480, null)}
    ${say(42, 102, 'パォン', 40, 124, 16)}${say(160, 102, 'パン', 158, 128, 18)}${say(264, 94, 'ブレッド', 250, 118, 16)}
    ${arrow(127, 105, 90, 36, '#e09d62', 7)}
    <path d="M0 214H212V256H0Z" fill="#b39a72"/><path d="M212 214H320V256H212Z" fill="#8a5f42"/><rect x="209" y="214" width="6" height="42" fill="${WHITE}"/>
    ${tag(46, 235, 'ポルトガル', null, null, 13)}${tag(158, 235, 'にほん', null, null, 13)}${tag(266, 235, 'えいご', null, null, 13)}`);

  // ---------- しょくパンの ふくろ ----------
  add('bread-loaf', '320 250', 'しょくパンの ふくろに「1きん」と「1きんは 340グラム いじょうです」と かいて ある', `
    ${room(250, 142, '#dfe9dc', '#c69a74')}<path d="M0 214H320V250H0Z" fill="#a57a58"/><path d="M0 208H320V215H0Z" fill="#d3a67c"/>
    <rect x="22" y="16" width="70" height="64" rx="4" fill="#cfe6ec"/><path d="M57 16V80M22 48H92" stroke="${WHITE}" stroke-width="4"/><rect x="16" y="78" width="82" height="6" rx="2" fill="${WHITE}"/>
    ${plant(292, 142)}
    ${shadow(162, 204, 126, 10, 0.2)}
    <path d="M42 86Q48 72 64 72H232Q262 74 266 96L272 188Q272 204 256 204H54Q38 204 38 188Z" fill="#e4f0f3"/>
    <path d="M120 88H246Q258 88 258 97Q258 103 254 106V193H120Z" fill="#a9662f"/><path d="M110 88H246Q256 88 258 95H110Z" fill="#cf9050"/><path d="M178 95V193M200 95V193M222 95V193M244 95V193" stroke="#8f5426" stroke-width="2"/>
    ${slice(108, 141, 1.340, fine)}
    <path d="M42 86Q48 72 64 72H232Q262 74 266 96L272 188Q272 204 256 204H54Q38 204 38 188Z" fill="#dff0f5" opacity=".3"/>
    <path d="M262 84Q276 92 282 104L304 90Q300 108 304 126L282 116Q276 130 268 136Z" fill="#cfe2e8"/><path d="M284 104L304 90Q302 100 302 108Z" fill="#eef7f9"/><rect x="274" y="100" width="12" height="20" rx="2" fill="#6a98bd"/><path d="M280 105V115" stroke="#cfe2e8" stroke-width="2" stroke-linecap="round"/>
    <path d="M50 92Q53 80 66 79M262 104L267 180M214 78H236" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/>
    <rect x="158" y="106" width="98" height="82" rx="6" fill="#fffdf8"/><path d="M164 106H250Q256 106 256 112V132H158V112Q158 106 164 106Z" fill="#c9634e"/>
    <g class="lb">${T(207, 125, '1きん', 18, '#fff', 'middle', 700)}${T(207, 148, '1きんは', 13)}${T(207, 164, '340グラム', 13, '', 'middle', 700)}${T(207, 180, 'いじょうです', 13)}</g>
    ${tag(160, 234, 'しょくパンの ふくろ', null, null, 13)}`);
})();
