// 牛乳の絵（mlb- きほん、mlw- しろい わけ、mlm- つくりかた、mlp- パック、mlh- れきし、mlwd- ことば）。部品は figures-kit2.js。
// 色の約束：ぎゅうにゅう＝しろ（うすい はいいろの ふち）、うし＝しろと くろ、ちぶさ＝もも、パック＝しろと あお、ねつ＝だいだい・あか、ひえ＝みずいろ、むかし＝ちゃいろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, kid, adult, face, drop, dot, star, ng, ok, chip, bar, say, sun, moon, clock, flow } = window.AHA_KIT2;
  const MILK = '#ffffff', EDGE = '#b9c2c5', CBLUE = '#6a98bd', COW = '#3d3633', UDDER = '#e3aab2', HOT = '#e09d62', COOL = '#cde2e8', TIN = '#c4cbcd', GRASS = '#cfe3c2';
  const yearTag = (x, y, s) => { const w = s.length * 10 + 30; return `<rect x="${x - w / 2}" y="${y - 16}" width="${w}" height="26" rx="13" style="fill:${C.pale}"/>${T(x, y + 2, s, 'tx-s')}`; };
  // ぎゅうにゅうパック（まえから）。x,y は ほんたいの ひだりうえ、w はば、h たかさ。o.notch: へこみ、o.label: もじ、o.col: おびの いろ
  const carton = (x, y, w = 60, h = 90, o = {}) => {
    const fin = y - w * 0.42 - 10, col = o.col || CBLUE;
    const notch = o.notch ? `<path d="M${x + w - 12} ${fin}a6 6 0 0 0 12 0" style="fill:${o.bg || '#ffffff'}"/>` : '';
    return `<path d="M${x} ${y}L${x + w / 2} ${y - w * 0.42}L${x + w} ${y}Z" style="fill:#eef3f6;stroke:${EDGE};stroke-width:1.5"/>
      <rect x="${x + 2}" y="${fin}" width="${w - 4}" height="10" rx="1" style="fill:#f6f8f9;stroke:${EDGE};stroke-width:1.5"/>${notch}
      <rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${MILK};stroke:${EDGE};stroke-width:1.5"/>
      <rect x="${x}" y="${y + h * 0.42}" width="${w}" height="${h * 0.3}" style="fill:${col}"/>
      ${o.label ? T(x + w / 2, y + h * 0.42 + h * 0.15 + 5, o.label, 'tx-w') : ''}`;
  };
  // ガラスの コップ
  const cup = (x, y, w = 44, h = 60, fill = MILK, lvl = 0.75) => `<path d="M${x} ${y}L${x + 5} ${y + h}H${x + w - 5}L${x + w} ${y}Z" style="fill:#f3f7f8;stroke:${EDGE};stroke-width:2"/>
      <path d="M${x + (1 - lvl) * 5 + 1.5} ${y + h * (1 - lvl)}L${x + 6} ${y + h - 1.5}H${x + w - 6}L${x + w - (1 - lvl) * 5 - 1.5} ${y + h * (1 - lvl)}Z" style="fill:${fill}"/>`;
  // ぎゅうにゅうびん
  const bottle = (x, y, s = 1, fill = MILK, glass = '#e9f1f3') => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-14 0Q-16 -20 -10 -34V-44H10V-34Q16 -20 14 0V40Q14 46 8 46H-8Q-14 46 -14 40Z" style="fill:${glass};stroke:${EDGE};stroke-width:2"/>
      <path d="M-11 -8Q-12 -20 -8 -30H8Q12 -20 11 -8V38Q11 42 7 42H-7Q-11 42 -11 38Z" style="fill:${fill}"/>
      <rect x="-12" y="-50" width="24" height="8" rx="3" style="fill:${C.red}"/></g>`;
  // ホルスタイン（よこ、みぎむき）
  const cow = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="-40" y="10" width="9" height="34" rx="3" style="fill:#f2f2f2;stroke:${COW};stroke-width:1.5"/><rect x="-24" y="10" width="9" height="34" rx="3" style="fill:#f2f2f2;stroke:${COW};stroke-width:1.5"/>
      <rect x="18" y="10" width="9" height="34" rx="3" style="fill:#f2f2f2;stroke:${COW};stroke-width:1.5"/><rect x="32" y="10" width="9" height="34" rx="3" style="fill:#f2f2f2;stroke:${COW};stroke-width:1.5"/>
      <rect x="-50" y="-26" width="100" height="46" rx="20" style="fill:#f7f7f7;stroke:${COW};stroke-width:1.5"/>
      <path d="M-34 -24q14 6 8 22q-10 6 -20 -4q-4 -12 12 -18zM6 -26q18 0 22 14q-8 14 -24 6q-8 -10 2 -20zM-10 4q10 -2 14 8l-4 8h-18q-2 -10 8 -16z" style="fill:${COW}"/>
      ${o.udder === false ? '' : `<path d="M-8 18q6 14 18 0z" style="fill:${UDDER}"/><path d="M-4 22v6M0 23v6M4 22v6" style="stroke:${UDDER};stroke-width:3;stroke-linecap:round"/>`}
      <path d="M-50 -14q-10 6 -8 22" style="fill:none;stroke:${COW};stroke-width:2"/>
      <g transform="translate(58 -26)"><rect x="-12" y="-6" width="26" height="34" rx="11" style="fill:#f7f7f7;stroke:${COW};stroke-width:1.5"/><path d="M-12 4q6 -12 18 -10q2 8 -6 12z" style="fill:${COW}"/>
      <rect x="-12" y="16" width="26" height="14" rx="7" style="fill:${UDDER}"/><circle cx="6" cy="4" r="2" class="coal"/><path d="M-12 -4l-8 -6M12 -4l6 -8" style="stroke:${COW};stroke-width:3;stroke-linecap:round"/></g></g>`;
  const calf = (x, y, s = 0.55) => cow(x, y, s, { udder: false });
  const ladle = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0L40 -46" style="stroke:${C.brown};stroke-width:4;stroke-linecap:round"/><path d="M-14 -2a14 10 0 0 0 28 0z" style="fill:${MILK};stroke:${C.gray};stroke-width:2"/></g>`;
  const can = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0V-56Q-22 -64 -12 -66V-74H12V-66Q22 -64 22 -56V0Z" style="fill:${TIN};stroke:${C.gray};stroke-width:2"/><rect x="-14" y="-80" width="28" height="8" rx="3" style="fill:${C.gray}"/></g>`;
  const truck = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-70" y="-40" width="100" height="36" rx="18" style="fill:#dfe6e9;stroke:${C.gray};stroke-width:2"/>
      <rect x="32" y="-36" width="34" height="32" rx="5" style="fill:${CBLUE}"/><rect x="44" y="-32" width="16" height="12" rx="2" style="fill:${COOL}"/>
      <circle cx="-46" cy="0" r="9" class="coal"/><circle cx="-12" cy="0" r="9" class="coal"/><circle cx="50" cy="0" r="9" class="coal"/></g>`;
  const thermo = (x, y, col = C.red, lvl = 0.7) => `<rect x="${x - 6}" y="${y - 50}" width="12" height="52" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><circle cx="${x}" cy="${y + 6}" r="10" style="fill:${col}"/><rect x="${x - 3}" y="${y - 50 + 50 * (1 - lvl)}" width="6" height="${50 * lvl}" style="fill:${col}"/>`;
  const particles = (x, y, w, h, n, r, col, seed = 1) => { let s = seed, out = ''; for (let i = 0; i < n; i++) { s = (s * 9301 + 49297) % 233280; const px = x + (s / 233280) * w; s = (s * 9301 + 49297) % 233280; const py = y + (s / 233280) * h; out += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${r}" style="fill:${col}"/>`; } return out; };
  const bowl = (x, y, w = 70, fill = MILK) => `<path d="M${x - w / 2} ${y}Q${x - w / 2} ${y + w * 0.45} ${x} ${y + w * 0.45}Q${x + w / 2} ${y + w * 0.45} ${x + w / 2} ${y}Z" style="fill:${fill};stroke:${C.gray};stroke-width:2"/>`;
  const fire = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0q-12 -10 -4 -24q2 8 8 10q-2 -10 6 -18q8 14 2 32z" style="fill:${HOT}"/>`;
  const label = (x, y, w, rows) => `<rect x="${x}" y="${y}" width="${w}" height="${rows.length * 18 + 10}" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>${rows.map((r, i) => `${i ? `<path d="M${x} ${y + 5 + i * 18}H${x + w}" style="stroke:#dfe4e6;stroke-width:1"/>` : ''}${T(x + 8, y + 19 + i * 18, r, 'tx-s', 'start')}`).join('')}`;

  // ---------- きほん（mlb-） ----------
  F['milk-basics'] = {
    alt: 'しろと くろの もようの うしと、コップの ぎゅうにゅう。ぎゅうにゅうは うしの おちち',
    svg: `<rect x="0" y="150" width="320" height="30" style="fill:${GRASS}"/>${cow(120, 104, 1.15)}${cup(240, 92, 50, 66)}
      ${cap('うしの おちちが ぎゅうにゅうに')}`,
  };
  F['mlb-raw'] = {
    alt: 'しぼった ままの おちち「せいにゅう」を、あぶらの つぶを こまかく して、ねつで さっきんすると「ぎゅうにゅう」',
    svg: `${chip(56, 80, 'せいにゅう', '#f3f6f7', 36)}${A('M96 80H124')}${chip(162, 80, 'こまかく', C.waterL, 32)}${A('M198 80H222')}${chip(262, 80, 'さっきん', '#f6dcc4', 32)}
      ${carton(240, 140, 44, 30, { label: '' })}${T(160, 150, 'せいにゅう 100％', 'tx-s')}
      ${cap('しぼった ままの おちちだけで つくる')}`,
  };
  F['mlb-calf'] = {
    alt: 'うしは こうしを うんで はじめて おちちを だす。うんだ あと 300〜330にち しぼって、2〜3かげつ やすむ',
    svg: `<rect x="0" y="130" width="320" height="40" style="fill:${GRASS}"/>${cow(84, 96, 0.85)}${calf(240, 112)}
      ${T(240, 40, 'こうしが うまれて', 'tx-s')}${T(240, 58, 'はじめて でる', 'tx-s')}
      ${cap('こうしを うむと おちちが でる')}`,
  };
  F['mlb-daily'] = {
    alt: 'おちちを しぼるのは あさと ゆうがたの 1にち 2かい。1とうで 1にち 20〜30リットル',
    svg: `${sun(60, 50, 16)}${T(60, 96, 'あさ', 'tx-s')}${moon(140, 50, 16)}${T(140, 96, 'ゆうがた', 'tx-s')}
      ${[0, 1, 2].map(i => `<rect x="${200 + i * 36}" y="40" width="28" height="56" rx="4" style="fill:${MILK};stroke:${EDGE};stroke-width:2"/>`).join('')}${T(250, 120, '20〜30リットル', 'tx-s')}
      ${cap('1にち 2かい しぼる')}`,
  };
  F['mlb-udder'] = {
    alt: 'ちぶさは 4つの へやに わかれ、ちくびも 4つ。1リットルの ぎゅうにゅうに 400〜500リットルの ちが ながれる',
    svg: `<path d="M30 40H130Q140 100 80 110Q20 100 30 40Z" style="fill:${UDDER}"/><path d="M80 44V104M34 72H126" style="stroke:#ffffff;stroke-width:3;stroke-dasharray:5 4"/>
      ${[44, 66, 94, 116].map(x => `<rect x="${x - 4}" y="${x < 80 ? 104 : 104}" width="8" height="18" rx="4" style="fill:${UDDER}"/>`).join('')}${T(80, 146, '4つの へや', 'tx-s')}
      <path d="M170 70q20 -20 40 0t40 0" style="fill:none;stroke:${C.red};stroke-width:6"/>${T(220, 50, 'ち 400〜500リットル', 'tx-s')}${A('M220 90V112')}${cup(200, 116, 40, 40)}${T(276, 146, '1リットル', 'tx-s')}
      ${cap('おちちは ちから つくられる')}`,
  };
  F['mlb-holstein'] = {
    alt: 'にほんの にゅうぎゅうは やく 136まんとう。その やく 99％が しろと くろの ホルスタイン。せいにゅうの はんぶん いじょうは ほっかいどう',
    svg: `${cow(90, 84, 0.85)}${T(90, 150, 'ホルスタイン', 'tx-s')}${T(90, 170, 'やく 99％', 'tx-s')}
      <path d="M210 60l30 -18l34 6l14 20l-20 18l-30 -4l-22 6z" style="fill:${C.green}"/>${T(250, 120, 'ほっかいどう', 'tx-s')}${T(250, 140, 'はんぶん いじょう', 'tx-s')}
      ${cap('しろと くろの うしが ほとんど')}`,
  };
  F['mlb-parts'] = {
    alt: 'せいにゅうの なかみは みずが 87.4％。のこりは にゅうとう、しぼう、たんぱくしつ、ミネラル',
    svg: `<rect x="30" y="50" width="260" height="40" rx="6" style="fill:${COOL}"/><rect x="257" y="50" width="33" height="40" rx="6" style="fill:${C.yellow}"/>
      ${T(140, 76, 'みず 87.4％', 'tx')}${A('M273 96V116')}${T(240, 136, 'にゅうとう・しぼう', 'tx-s')}${T(240, 156, 'たんぱくしつ・ミネラル', 'tx-s')}
      ${cap('9わり ちかくが みず')}`,
  };
  F['mlb-kinds'] = {
    alt: 'ぎゅうにゅう、ていしぼう、ちょうせい、かこうにゅう、にゅういんりょう。パックの「しゅるいべつ」で わかる',
    svg: `${carton(20, 70, 50, 70)}${carton(95, 70, 50, 70, { col: C.green })}${carton(170, 70, 50, 70, { col: C.orange })}${carton(245, 70, 50, 70, { col: C.brown })}
      ${T(45, 160, 'ぎゅうにゅう', 'tx-s')}${T(120, 180, 'ていしぼう', 'tx-s')}${T(195, 160, 'かこうにゅう', 'tx-s')}${T(270, 180, 'にゅういんりょう', 'tx-s')}
      `,
  };
  F['mlb-drink'] = {
    alt: 'かこうにゅうに いれて よいのは、にゅうせいひんと みずだけ。コーヒーや かじゅうを いれると にゅういんりょう',
    svg: `${chip(60, 70, 'せいにゅう', '#f3f6f7', 30)}${T(108, 76, '＋', 'tx-b')}${chip(156, 70, 'バター', C.pale, 30)}${A('M194 70H218')}${T(224, 76, 'かこうにゅう', 'tx-s', 'start')}
      ${chip(60, 140, 'せいにゅう', '#f3f6f7', 30)}${T(108, 146, '＋', 'tx-b')}${chip(156, 140, 'コーヒー', '#c9a27a', 30)}${A('M194 140H218')}${T(224, 146, 'にゅういんりょう', 'tx-s', 'start')}
      `,
  };
  F['mlb-baby'] = {
    alt: 'ぎゅうにゅうを のみものとして のむのは 1さいを すぎてから',
    svg: `${face(90, 90, 1.4, { mouth: 'o' })}${T(90, 140, '1さい まで', 'tx-s')}${ng(130, 60, 10)}
      ${kid(230, 50, 0.95)}${cup(256, 98, 26, 32)}${T(230, 146, '1さいを すぎたら', 'tx-s')}
      ${cap('のむのは 1さいを すぎてから')}`,
  };
  F['mlb-look'] = {
    alt: 'パックの よこの いっかつひょうじで「しゅるいべつ」「にゅうしぼうぶん」「むしにゅうこけいぶん」を みつける',
    svg: `${carton(30, 70, 70, 96)}${label(130, 34, 170, ['しゅるいべつ ぎゅうにゅう', 'むしにゅうこけいぶん ？', 'にゅうしぼうぶん ？', 'さっきん ？'])}
      ${A('M126 70L104 90')}
      ${cap('3つの ぎょうを さがそう')}`,
  };

  // ---------- しろい わけ（mlw-） ----------
  F['milk-white'] = {
    alt: 'ぎゅうにゅうの なかには ちいさな つぶが たくさん。ひかりが つぶに あたって あちこちに はねかえるので しろく みえる',
    svg: `<circle cx="160" cy="92" r="70" style="fill:#f7f9fa;stroke:${C.gray};stroke-width:2"/>${particles(100, 40, 120, 104, 80, 3, '#c7cfd2', 3)}${particles(104, 44, 112, 96, 14, 7, C.pale, 7)}
      ${cap('ちいさな つぶが ひかりを はねかえす')}`,
  };
  F['mlw-count'] = {
    alt: 'ぎゅうにゅう 1ミリリットルに カゼインの つぶが やく 15ちょうこ、しぼうの つぶが 20おく〜60おくこ',
    svg: `${drop(70, 90, 4, '#f3f6f7')}<path transform="translate(70 90) scale(4)" d="M0 -10Q8 0 6 5A6 6 0 0 1 -6 5Q-8 0 0 -10Z" style="fill:none;stroke:${EDGE};stroke-width:0.5"/>${T(70, 160, '1ミリリットル', 'tx-s')}
      ${A('M120 90H150')}${particles(160, 30, 140, 110, 70, 2.5, '#b9c3c7', 5)}${particles(164, 34, 130, 100, 10, 7, C.pale, 9)}
      ${T(230, 158, 'カゼイン 15ちょう', 'tx-s')}${T(230, 176, 'しぼう 20おく〜60おく', 'tx-s')}`,
  };
  F['mlw-scatter'] = {
    alt: 'みずの なかの ちいさな つぶに ひかりが あたると、まっすぐ すすめず、あちこちへ はねかえる。これが しろく みえる わけ',
    svg: `${sun(40, 60, 14)}<path d="M60 70L140 96" style="stroke:${C.yellow};stroke-width:4"/>${[[160, 100], [190, 80], [180, 130], [220, 110], [240, 70], [250, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" style="fill:#d6dcde"/>`).join('')}
      ${['M150 98L120 140', 'M170 98L200 50', 'M198 82L260 40', 'M188 132L160 170', 'M228 112L300 120', 'M248 72L300 50', 'M258 142L300 170'].map(d => `<path d="${d}" style="stroke:${C.yellow};stroke-width:3;stroke-dasharray:6 4"/>`).join('')}
      ${cap('ひかりが あちこちへ はねかえる')}`,
  };
  F['mlw-skim'] = {
    alt: 'あぶらを ぬいた だっしにゅうも しろい。だから しろさの もとは おもに カゼインの つぶ',
    svg: `${cup(60, 60, 54, 80)}${T(87, 162, 'ぎゅうにゅう', 'tx-s')}${cup(200, 60, 54, 80)}${T(227, 162, 'あぶらを ぬいても', 'tx-s')}
      ${ok(227, 36, 12)}${T(160, 104, '＝', 'tx-b')}
      ${cap('あぶらを ぬいても しろい')}`,
  };
  F['mlw-casein'] = {
    alt: 'ぎゅうにゅうの たんぱくしつの やく 8わりが カゼイン。のこりは ホエイ。カゼインは あつまって ちいさな かたまり（ミセル）に なる',
    svg: `${Array.from({ length: 10 }, (_, i) => `<rect x="${30 + i * 20}" y="40" width="18" height="30" rx="3" style="fill:${i < 8 ? C.yellow : COOL}"/>`).join('')}
      ${T(110, 92, 'カゼイン 8わり', 'tx-s')}${T(210, 92, 'ホエイ', 'tx-s')}
      ${particles(240, 110, 40, 40, 26, 4, C.yellow, 4)}<circle cx="260" cy="130" r="26" style="fill:none;stroke:${C.gray};stroke-width:1.5"/>${T(160, 140, 'あつまって ミセルに', 'tx-s')}
      ${cap('たんぱくしつの 8わりは カゼイン')}`,
  };
  F['mlw-fat'] = {
    alt: 'しぼった ままの しぼうの つぶは おおきさが ばらばら。こうじょうで くだいて 2マイクロメートル いかに する',
    svg: `${[[40, 60, 16], [74, 90, 8], [56, 120, 22], [96, 60, 5], [100, 128, 10]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.pale};stroke:#d7c58e"/>`).join('')}${T(70, 162, 'せいにゅう', 'tx-s')}
      ${A('M130 96H180')}${particles(196, 50, 100, 90, 40, 3, C.pale, 11)}${T(246, 162, 'こまかく', 'tx-s')}
      ${cap('あぶらの つぶを こまかく くだく')}`,
  };
  F['mlw-lactose'] = {
    alt: 'にゅうとうは みずに とけて いるので みえない。さとうみずと おなじ',
    svg: `${cup(60, 60, 54, 80, COOL)}${T(87, 162, 'さとうみず', 'tx-s')}${cup(200, 60, 54, 80)}${T(227, 162, 'にゅうとうは とけて いる', 'tx-s')}
      ${T(160, 40, 'とけると みえない', 'tx-s')}`,
  };
  F['mlw-others'] = {
    alt: 'とうめいな ものが ちいさな つぶに なると しろく みえる。ぎゅうにゅう、マヨネーズ、ゆき',
    svg: `${cup(30, 60, 50, 70)}${T(55, 150, 'ぎゅうにゅう', 'tx-s')}
      <path d="M140 130Q130 80 160 60Q190 80 180 130Z" style="fill:#fbf4dc;stroke:${EDGE};stroke-width:2"/>${T(160, 150, 'マヨネーズ', 'tx-s')}
      <path d="M220 130Q230 90 260 90Q290 90 300 130Z" style="fill:#ffffff;stroke:${EDGE};stroke-width:2"/>${star(250, 70, 7, '#cfe2ea')}${star(280, 60, 6, '#cfe2ea')}${T(260, 150, 'ゆき', 'tx-s')}
      ${cap('つぶに なると しろく みえる')}`,
  };
  F['mlw-look'] = {
    alt: 'ぎゅうにゅうと ていしぼう ぎゅうにゅうを おなじ たかさまで いれて ならべる。マヨネーズと サラダあぶらも くらべる',
    svg: `${cup(30, 60, 46, 70)}${cup(90, 60, 46, 70)}${T(83, 150, 'どっちが しろい？', 'tx-s')}
      <path d="M190 130Q180 90 206 74Q232 90 222 130Z" style="fill:#fbf4dc;stroke:${EDGE};stroke-width:2"/>${cup(244, 74, 40, 56, '#f4e6a6')}${T(240, 150, 'あぶらと マヨネーズ', 'tx-s')}
      ${cap('ならべて くらべよう')}`,
  };

  // ---------- つくりかた（mlm-） ----------
  F['milk-making'] = {
    alt: 'ぼくじょうで しぼって ひやし、タンクローリーで こうじょうへ。こうじょうで さっきんして パックに つめる',
    svg: `${cow(56, 60, 0.45)}${A('M96 70H116')}${truck(178, 86, 0.75)}${A('M240 70H256')}${carton(262, 80, 40, 56)}
      ${T(50, 130, 'しぼる', 'tx-s')}${T(170, 130, 'はこぶ', 'tx-s')}${T(282, 156, 'つめる', 'tx-s')}
      ${cap('ぼくじょうから こうじょうへ')}`,
  };
  F['mlm-milking'] = {
    alt: 'ちちしぼりは あさと ゆうがたの 1にち 2かい',
    svg: `${cow(110, 90, 0.95)}${sun(250, 50, 14)}${moon(290, 50, 12)}${T(270, 96, '1にち 2かい', 'tx-s')}
      ${cap('あさと ゆうがたに しぼる')}`,
  };
  F['mlm-cool'] = {
    alt: 'しぼった せいにゅうは すぐ 10ど いかに ひやし、ひえた まま はこぶ',
    svg: `<rect x="40" y="50" width="100" height="90" rx="40" style="fill:#e3edf0;stroke:${C.gray};stroke-width:2"/>${star(90, 95, 12, COOL)}${T(90, 160, 'ひやす タンク', 'tx-s')}
      ${thermo(200, 120, CBLUE, 0.35)}${T(250, 100, '10ど いか', 'tx')}
      ${cap('すぐに ひやす')}`,
  };
  F['mlm-check'] = {
    alt: 'こうじょうで うけいれる せいにゅうを 10こうもく いじょう しらべる。おんど、におい、おもさ、きんの かず、くすり',
    svg: `<rect x="30" y="40" width="110" height="110" rx="10" style="fill:#f3f6f7;stroke:${C.gray};stroke-width:2"/>${cup(62, 70, 46, 60)}
      ${label(160, 30, 140, ['おんど 10ど いか', 'におい・あじ', 'おもさ（ひじゅう）', 'きんの かず', 'くすりが ない'])}
      ${cap('10こうもく いじょう しらべる')}`,
  };
  F['mlm-homo'] = {
    alt: 'つよい あつりょくで あぶらの つぶを くだくと うきにくく なり、うえに クリームの そうが できない',
    svg: `${cup(30, 50, 54, 90)}<rect x="37" y="74" width="40" height="12" style="fill:${C.pale}"/>${T(57, 160, 'クリームが うく', 'tx-s')}
      <rect x="120" y="66" width="60" height="50" rx="8" style="fill:#dfe6e9;stroke:${C.gray};stroke-width:2"/>${A('M150 30V62')}${T(150, 136, 'つよく おす', 'tx-s')}
      ${cup(220, 50, 54, 90)}${particles(230, 76, 34, 56, 22, 2, '#e8d9a6', 2)}${T(247, 160, 'うかない', 'tx-s')}
      ${A('M92 92H114')}${A('M186 92H212')}`,
  };
  F['mlm-uht'] = {
    alt: 'うっている ぎゅうにゅうの 9わり いじょうは、120〜150どで 2〜3びょう だけ あたためる',
    svg: `${thermo(70, 120, C.red, 0.9)}${T(70, 160, '120〜150ど', 'tx-s')}${clock(170, 90, 26, 0, 0)}${T(170, 140, '2〜3びょう', 'tx-s')}
      ${fire(260, 120, 1.6)}${fire(240, 124, 1.1)}
      ${cap('とても あつく、みじかく')}`,
  };
  F['mlm-fill'] = {
    alt: 'かみを つつの かたちに して そこを とじ、ぎゅうにゅうを いれてから うえを とじる。ぎりぎりまで つめて くうきに ふれない',
    svg: `<rect x="40" y="60" width="50" height="90" style="fill:#ffffff;stroke:${EDGE};stroke-width:2"/>${T(65, 170, 'つつに', 'tx-s')}
      ${A('M100 104H120')}<rect x="130" y="60" width="50" height="90" style="fill:#ffffff;stroke:${EDGE};stroke-width:2"/><rect x="132" y="64" width="46" height="84" style="fill:#f1f4f5"/>${A('M155 28V56')}${T(155, 170, 'いれる', 'tx-s')}
      ${A('M190 104H210')}${carton(222, 80, 54, 70, { notch: true })}${T(249, 170, 'とじる', 'tx-s')}`,
  };
  F['mlm-table'] = {
    alt: 'さっきんの しかた。ひくい おんどは ながく、たかい おんどは みじかく あたためる',
    svg: `${bar(110, 40, 60, 20, '#f2c9a0', 'ひくい', '63ど 30ぷん')}${bar(110, 80, 120, 20, HOT, 'たかい', '72ど 15びょう')}${bar(110, 120, 180, 20, C.red, 'とても たかい', '')}${T(200, 134, '120ど いじょう 2びょう', 'tx-w')}
      ${cap('たかい おんどは みじかく')}`,
  };
  F['mlm-label'] = {
    alt: 'いっかつひょうじの「さっきん」の ぎょうに、おんどと じかんが かいて ある',
    svg: `${label(60, 40, 200, ['しゅるいべつ ぎゅうにゅう', 'さっきん 130ど 2びょうかん', 'ないようりょう 1000ミリリットル'])}<rect x="60" y="63" width="200" height="18" style="fill:none;stroke:${C.red};stroke-width:2.5"/>
      ${cap('「さっきん」の ぎょう')}`,
  };
  F['mlm-ll'] = {
    alt: 'ロングライフぎゅうにゅうは「じょうおんほぞんかのう」。あけるまでは れいぞうこに いれなくて よい',
    svg: `${carton(60, 70, 60, 90, { col: C.green })}${T(90, 182, 'じょうおんで おける', 'tx-s')}
      <rect x="180" y="40" width="90" height="130" rx="8" style="fill:#e6eff2;stroke:${C.gray};stroke-width:2"/>${star(225, 90, 12, COOL)}${ng(225, 120, 14)}${T(225, 182, 'あけるまでは', 'tx-s')}`,
  };
  F['mlm-nonhomo'] = {
    alt: 'つぶを くださない ノンホモぎゅうにゅうは、うえに クリームの そうが できる',
    svg: `${bottle(110, 100, 1.4)}<rect x="96" y="76" width="28" height="18" style="fill:${C.pale}"/>${A('M150 84H190')}${T(240, 88, 'クリームの そう', 'tx-s')}
      ${cap('うえに クリームが うく')}`,
  };
  F['mlm-open'] = {
    alt: 'きげんは あけずに 10ど いかで ひやした ときの もの。あけたら はやめに のむ。においや かたまりが あったら のまない',
    svg: `${carton(40, 80, 54, 80)}${thermo(140, 130, CBLUE, 0.35)}${T(140, 170, '10ど いか', 'tx-s')}
      ${cup(210, 80, 50, 64)}${T(235, 170, 'はやめに のむ', 'tx-s')}
      `,
  };
  F['mlm-look'] = {
    alt: 'パックの いっかつひょうじで「さっきん」の ぎょうを さがし、なんどで なんびょうか よむ',
    svg: `${carton(30, 70, 66, 96)}${label(120, 50, 180, ['さっきん ？ど ？びょう'])}${A('M116 64L100 84')}
      ${T(210, 120, 'ほかの ぎゅうにゅうと', 'tx-s')}${T(210, 140, 'くらべて みよう', 'tx-s')}
      `,
  };

  // ---------- パック（mlp-） ----------
  F['milk-pack'] = {
    alt: 'ぎゅうにゅうパックの やねの てっぺんの はしに、はんげつの かたちの へこみが ある',
    svg: `${carton(110, 90, 100, 90, { notch: true, label: 'ぎゅうにゅう' })}<circle cx="204" cy="${90 - 42 - 10}" r="16" style="fill:none;stroke:${C.red};stroke-width:2.5"/>
      ${T(270, 40, 'へこみ', 'tx')}`,
  };
  F['mlp-notch'] = {
    alt: 'てっぺんの はんげつの へこみを ゆびで さわると、みなくても ぎゅうにゅうだと わかる',
    svg: `${carton(60, 100, 120, 64, { notch: true })}<path d="M176 34q10 -26 30 -20l40 10" style="fill:none;stroke:${C.skinD};stroke-width:12;stroke-linecap:round"/>
      ${T(250, 80, 'さわると わかる', 'tx-s')}
      ${cap('さわって ぎゅうにゅうと わかる')}`,
  };
  F['mlp-open'] = {
    alt: 'へこみの はんたいがわが あけぐち',
    svg: `${carton(90, 110, 140, 56, { notch: true })}${T(240, 30, 'へこみ', 'tx-s')}${A('M230 34L220 44')}${T(70, 30, 'あけぐち', 'tx-s')}${A('M80 36L100 50')}
      ${cap('はんたいがわが あけぐち')}`,
  };
  F['mlp-only'] = {
    alt: 'へこみが あるのは しゅるいべつ「ぎゅうにゅう」の 500ミリリットル いじょうの パックだけ。ジュースや ていしぼうには ない',
    svg: `${carton(30, 70, 70, 80, { notch: true })}${T(65, 168, 'ぎゅうにゅう', 'tx-s')}${T(65, 188, 'ある', 'tx-s')}
      ${carton(130, 70, 70, 80, { col: C.green })}${T(165, 168, 'ていしぼう', 'tx-s')}${T(165, 188, 'ない', 'tx-s')}
      ${carton(230, 70, 70, 80, { col: C.orange })}${T(265, 168, 'ジュース', 'tx-s')}${T(265, 188, 'ない', 'tx-s')}`,
  };
  F['mlp-survey'] = {
    alt: 'めの ふじゆうな ひとへの ちょうさで、ぎゅうにゅうと ほかの のみものを くべつしたい という こえが 76.8％。2001ねんから へこみ',
    svg: `${adult(70, 50, 0.9, { eyes: 'closed' })}<path d="M98 120l40 30" style="stroke:${C.gray};stroke-width:3"/>
      ${say(150, 30, 150, 40, 'くべつ したい')}${bar(160, 100, 106, 18, C.blue, '', '76.8％')}${yearTag(220, 154, '2001ねんから')}`,
  };
  F['mlp-bulge'] = {
    alt: '1リットルパックの なかの すんぽうは 70×70×194ミリで やく 950ミリリットル。ぎゅうにゅうを つめると ふくらんで 1リットルに',
    svg: `${carton(50, 70, 70, 100)}${T(85, 186, 'やく 950ミリリットル', 'tx-s')}${A('M140 120H180')}
      <path d="M200 70L235 40L270 70Z" style="fill:#eef3f6;stroke:${EDGE};stroke-width:1.5"/><path d="M200 70Q194 120 200 170H270Q276 120 270 70Z" style="fill:${MILK};stroke:${EDGE};stroke-width:1.5"/><path d="M196 112H274V140H196Z" style="fill:${CBLUE}"/>${T(235, 186, '1000ミリリットルに', 'tx-s')}`,
  };
  F['mlp-light'] = {
    alt: 'あつい かみと ひかりを とおしにくい インクで、ひかりで あじが かわるのを ふせぐ',
    svg: `${sun(50, 50, 16)}${['M70 64L120 90', 'M74 50L124 70', 'M66 78L116 108'].map(d => `<path d="${d}" style="stroke:${C.yellow};stroke-width:3"/>`).join('')}
      <rect x="126" y="40" width="20" height="120" style="fill:#dfe6e9;stroke:${C.gray};stroke-width:2"/>${cup(200, 80, 50, 64)}${ok(225, 50, 12)}
      ${cap('ひかりを とおしにくい かみ')}`,
  };
  F['mlp-recycle'] = {
    alt: 'つかった パックは「あらって、ひらいて、かわかして」だす',
    svg: `${flow(['あらう', 'ひらく', 'かわかす'], 90, 60, 100, 34, [COOL, '#f3f6f7', C.pale])}
      ${cap('あらって、ひらいて、かわかす')}`,
  };
  F['mlp-label'] = {
    alt: 'パックの いっかつひょうじには、しゅるいべつ・しょうひんめい・さっきん・ないようりょう・きげん などを まとめて かく',
    svg: `${label(40, 20, 240, ['しゅるいべつ', 'むしにゅうこけいぶん・にゅうしぼうぶん', 'げんざいりょうめい', 'さっきん', 'ないようりょう', 'きげん・ほぞんほうほう', 'せいぞうしょ'])}
      `,
  };
  F['mlp-others'] = {
    alt: 'さわって わかる しるしは ほかにも ある。ぎゅうにゅうパックの へこみ、こうかの ふちの ギザギザ、てすりの てんじ',
    svg: `${carton(26, 100, 60, 60, { notch: true })}${T(56, 180, 'へこみ', 'tx-s')}
      <circle cx="160" cy="110" r="34" style="fill:#e8c77e"/>${Array.from({ length: 36 }, (_, i) => { const a = i * 10 * Math.PI / 180; return `<path d="M${160 + 34 * Math.cos(a)} ${110 + 34 * Math.sin(a)}l${4 * Math.cos(a)} ${4 * Math.sin(a)}" style="stroke:#b08a3e;stroke-width:2"/>`; }).join('')}${T(160, 180, 'ギザギザ', 'tx-s')}
      <path d="M220 100H300" style="stroke:${C.brown};stroke-width:12;stroke-linecap:round"/>${[0, 1, 2].map(i => `<circle cx="${244 + i * 10}" cy="100" r="2" style="fill:#ffffff"/>`).join('')}${T(260, 180, 'てんじ', 'tx-s')}
      ${T(160, 36, 'さわって わかる しるし', 'tx')}`,
  };
  F['mlp-look'] = {
    alt: 'ぎゅうにゅうパックと ジュースの パックを ならべ、やねの てっぺんに へこみが あるか くらべる',
    svg: `${carton(50, 90, 80, 80, { notch: true })}${carton(190, 90, 80, 80, { col: C.orange, label: 'ジュース' })}
      ${T(90, 186, 'ある？', 'tx-s')}${T(230, 186, 'ない？', 'tx-s')}${T(160, 30, 'てっぺんを くらべよう', 'tx-s')}`,
  };

  // ---------- れきし（mlh-） ----------
  F['milk-history'] = {
    alt: 'ぎゅうにゅうの れきし。むかしは につめた「そ」、ひしゃくで はかりうり、びんで はいたつ、いまは かみパック',
    svg: `${bowl(50, 100, 64, '#f1e0b8')}${T(50, 150, 'そ', 'tx-s')}${ladle(130, 110, 0.9)}${T(130, 150, 'はかりうり', 'tx-s')}
      ${bottle(210, 100, 0.9)}${T(210, 160, 'びん', 'tx-s')}${carton(260, 90, 40, 56)}${T(280, 160, 'パック', 'tx-s')}
      ${cap('くすりから まいあさの 1ぽんへ')}`,
  };
  F['mlh-asuka'] = {
    alt: '645〜654ねん、うみを わたって きた ひとが てんのうに ぎゅうにゅうを けんじょうした',
    svg: `${adult(90, 50, 0.9, { shirt: C.purple })}<path d="M120 120h40" style="stroke:${C.brown};stroke-width:4"/>${bowl(140, 106, 34)}
      ${adult(230, 50, 0.9, { shirt: C.red })}${yearTag(160, 30, '645〜654ねん')}
      ${cap('とくべつな ひとの のみもの')}`,
  };
  F['mlh-so'] = {
    alt: '「そ」は ぎゅうにゅうを 7〜8じかん につめて 10ぶんの 1に して かためた もの。ほぞんが きき、くすりに した',
    svg: `${bowl(80, 90, 90)}${fire(70, 150, 1)}${fire(90, 150, 1.2)}${T(80, 74, '7〜8じかん', 'tx-s')}
      ${A('M140 110H180')}<rect x="200" y="96" width="70" height="30" rx="4" style="fill:#e9cf94;stroke:${C.brown};stroke-width:1.5"/>${T(235, 150, '10ぶんの 1', 'tx-s')}
      ${cap('につめて かためた「そ」')}`,
  };
  F['mlh-michinaga'] = {
    alt: 'そは みぶんの たかい ひとだけが たべられた。ふじわらの みちながは びょうきの とき そと みつを あわせて のんだ',
    svg: `${adult(100, 46, 1, { shirt: C.purple })}<rect x="160" y="110" width="40" height="24" rx="4" style="fill:#e9cf94"/>${T(180, 152, 'そ', 'tx-s')}${T(240, 126, '＋ みつ', 'tx-s')}
      ${cap('みぶんの たかい ひとだけ')}`,
  };
  F['mlh-1728'] = {
    alt: '1728ねん、とくがわ よしむねが しろい うしを とりよせ、ちばの みねおかで かった',
    svg: `<rect x="0" y="130" width="320" height="40" style="fill:${GRASS}"/>${yearTag(80, 40, '1728ねん')}<g transform="translate(190 96) scale(0.9)"><rect x="-50" y="-26" width="100" height="46" rx="20" style="fill:#fbfbfb;stroke:${C.gray};stroke-width:1.5"/>${[-40, -24, 18, 32].map(x => `<rect x="${x}" y="10" width="9" height="34" rx="3" style="fill:#fbfbfb;stroke:${C.gray};stroke-width:1.5"/>`).join('')}<rect x="46" y="-32" width="26" height="34" rx="11" style="fill:#fbfbfb;stroke:${C.gray};stroke-width:1.5"/></g>
      ${T(80, 90, 'しろい うし', 'tx-s')}${T(80, 110, 'ちばの みねおか', 'tx-s')}
      ${cap('よしむねの しろい うし')}`,
  };
  F['mlh-1866'] = {
    alt: '1866ねん、まえだ とめきちが よこはまで ぼくじょうを ひらき、6とうの うしで ぎゅうにゅうを しぼって うった',
    svg: `${yearTag(70, 40, '1866ねん')}${[[170, 70], [240, 70], [160, 120], [230, 120], [200, 160], [270, 160]].map(([x, y]) => cow(x, y, 0.3)).join('')}
      ${T(70, 100, 'よこはまの', 'tx-s')}${T(70, 120, 'ぼくじょう', 'tx-s')}
      ${cap('6とうの うしで はじめる')}`,
  };
  F['mlh-ladle'] = {
    alt: '1870ねんごろは、ブリキの かんから ひしゃくで 90ミリリットルずつ はかって うった',
    svg: `${can(90, 150, 1.2)}${ladle(170, 110, 1.1)}${cup(220, 100, 40, 48)}${T(240, 166, '90ミリリットル', 'tx-s')}${yearTag(90, 36, '1870ねんごろ')}
      ${cap('ひしゃくで はかって うる')}`,
  };
  F['mlh-bottle'] = {
    alt: '1887ねんごろから、びんに いれて いえに くばるように なった。はじめは あおや みどりの いろつきの びんが おおかった',
    svg: `${bottle(70, 96, 1.2, MILK, '#bcd9c4')}${bottle(130, 96, 1.2, MILK, '#b7cbe0')}${T(100, 172, 'いろつきの びん', 'tx-s')}
      ${kid(240, 70, 0.9, { shirt: C.orange })}${yearTag(240, 40, '1887ねんごろ')}
      ${cap('びんで くばる')}`,
  };
  F['mlh-1928'] = {
    alt: '1928ねん、とうきょうで さっきんが ぎむに なり、いろつきの びんが きんしされた。1951ねんには とうめいな びんが ぎむに',
    svg: `${bottle(70, 110, 1.2, MILK, '#bcd9c4')}${ng(70, 100, 22)}${T(70, 176, 'いろつき', 'tx-s')}
      ${bottle(160, 110, 1.2)}${ok(160, 30, 12)}${T(160, 176, 'とうめい', 'tx-s')}${thermo(250, 120, C.red, 0.8)}${T(250, 176, 'さっきん', 'tx-s')}
      ${yearTag(250, 34, '1928ねん')}`,
  };
  F['mlh-school'] = {
    alt: '1920ねん、とうきょうの こうじまち しょうがっこうで はじめての ミルクきゅうしょく',
    svg: `${kid(70, 60, 0.9)}${kid(150, 60, 0.9, { shirt: C.green, hair: 'pony' })}${bottle(110, 140, 0.7)}${bottle(190, 140, 0.7)}${yearTag(250, 50, '1920ねん')}
      ${cap('がっこうで ミルク')}`,
  };
  F['mlh-uht'] = {
    alt: '1957ねん、みやぎで にほん はじめての ちょうこうおん さっきんの ぎゅうにゅう',
    svg: `${yearTag(80, 50, '1957ねん')}${thermo(80, 140, C.red, 0.95)}${T(160, 110, 'とても あつく', 'tx-s')}${T(160, 130, 'みじかく', 'tx-s')}${carton(230, 90, 54, 70)}
      ${cap('ちょうこうおん さっきん')}`,
  };
  F['mlh-paper'] = {
    alt: '1962ねんごろから かみの ようきが つかわれ、1964ねんの とうきょう オリンピックの ころ ひろまった',
    svg: `<path d="M60 140L100 60L140 140Z M100 60L120 120" style="fill:#e7eef1;stroke:${EDGE};stroke-width:2"/>${T(100, 166, 'さんかく', 'tx-s')}
      ${carton(200, 90, 60, 70, { notch: false })}${T(230, 186, 'やねがた', 'tx-s')}${yearTag(160, 34, '1962ねんごろ')}
      `,
  };
  F['mlh-2001'] = {
    alt: '2001ねんから やねに へこみ、2007ねんから プラスチックの ようきも つかえるように なった',
    svg: `${carton(50, 90, 70, 80, { notch: true })}${yearTag(85, 30, '2001ねん')}
      <path d="M210 60H250V70Q262 78 262 96V160Q262 168 254 168H206Q198 168 198 160V96Q198 78 210 70Z" style="fill:#f3f6f7;stroke:${EDGE};stroke-width:2"/>${yearTag(230, 30, '2007ねん')}${T(230, 188, 'プラスチック', 'tx-s')}`,
  };
  F['mlh-table'] = {
    alt: 'ねんぴょう。645ねんごろ けんじょう、1728ねん よしむね、1866ねん まえだ とめきち、1887ねんごろ びん、1928ねん さっきん、1957ねん ちょうこうおん、1962ねんごろ かみパック',
    svg: `<path d="M20 100H300" style="stroke:${C.gray};stroke-width:3"/>${[['645', 'けんじょう'], ['1728', 'よしむね'], ['1866', 'ぼくじょう'], ['1887', 'びん'], ['1928', 'さっきん'], ['1957', 'あつく'], ['1962', 'かみ']].map(([y, s], i) => { const x = 32 + i * 43; return `<circle cx="${x}" cy="100" r="6" style="fill:${i < 2 ? C.brown : i < 5 ? C.orange : CBLUE}"/>${T(x, i % 2 ? 136 : 80, y, 'tx-s')}${T(x, i % 2 ? 154 : 62, s, 'tx-s')}`; }).join('')}
      ${cap('くすりから まいにちの のみものへ')}`,
  };
  F['mlh-look'] = {
    alt: 'びんの ぎゅうにゅうと かみパックの ぎゅうにゅうを ならべ、なかが みえるか くらべる',
    svg: `${bottle(100, 110, 1.4)}${T(100, 186, 'みえる？', 'tx-s')}${carton(190, 90, 70, 86)}${T(225, 192, 'みえない？', 'tx-s')}`,
  };

  // ---------- ことば（mlwd-） ----------
  F['milk-words'] = {
    alt: '「ぎゅうにゅう」は うしの ちち。えいごでは ミルク',
    svg: `${cow(90, 90, 0.8)}${T(90, 160, 'うし', 'tx')}${T(150, 100, '＋', 'tx-b')}${cup(180, 70, 44, 56)}${T(202, 160, 'ちち', 'tx')}
      ${T(270, 100, 'ミルク', 'tx-b')}
      ${cap('うしの ちちで ぎゅうにゅう')}`,
  };
  F['mlwd-1462'] = {
    alt: '「ぎゅうにゅう」と いう ことばは 1462ねんの ほんに でて くる',
    svg: `<rect x="90" y="40" width="140" height="110" rx="4" style="fill:#f4ead2;stroke:${C.brown};stroke-width:2"/><path d="M160 40V150" style="stroke:${C.brown};stroke-width:1.5"/>
      ${[0, 1, 2, 3].map(i => `<path d="M${210 - i * 14} 56V136" style="stroke:#a08868;stroke-width:2;stroke-dasharray:6 4"/>`).join('')}${T(124, 100, 'ぎゅうにゅう', 'tx-s')}${yearTag(160, 176, '1462ねん')}`,
  };
  F['mlwd-milk'] = {
    alt: 'じしょでは「ミルク」は「ぎゅうにゅう」と おなじ いみの ことば',
    svg: `${chip(90, 90, 'ぎゅうにゅう', '#f3f6f7', 46)}${T(160, 98, '＝', 'tx-b')}${chip(230, 90, 'ミルク', '#f3f6f7', 46)}
      ${cap('おなじ いみの ことば')}`,
  };
  F['mlwd-melg'] = {
    alt: 'ミルクは「ぬぐう、こする、ちちを しぼる」と いう ふるい ことばから。ちちしぼりの ての うごき',
    svg: `<path d="M60 40q20 -6 40 0v50q-20 30 -40 0z" style="fill:${UDDER}"/><path d="M80 90v20" style="stroke:${UDDER};stroke-width:8;stroke-linecap:round"/>
      <path d="M50 70q20 10 40 6" style="fill:none;stroke:${C.skinD};stroke-width:14;stroke-linecap:round"/>${drop(80, 130, 1.2, '#f3f6f7')}<path transform="translate(80 130) scale(1.2)" d="M0 -10Q8 0 6 5A6 6 0 0 1 -6 5Q-8 0 0 -10Z" style="fill:none;stroke:${EDGE}"/>
      ${A('M140 90H170')}${T(240, 80, 'しぼる', 'tx-b')}${T(240, 110, '↓', 'tx')}${T(240, 140, 'ミルク', 'tx-b')}
      ${cap('しぼる ての うごきから')}`,
  };
  F['mlwd-langs'] = {
    alt: 'ドイツごの ミルヒ、オランダごの メルク、ロシアごの マラコーも なかまの ことば',
    svg: `${[['ミルク', 'えいご'], ['ミルヒ', 'ドイツご'], ['メルク', 'オランダご'], ['マラコー', 'ロシアご']].map(([a, b], i) => `${chip(45 + i * 77, 80, a, '#f3f6f7', 32)}${T(45 + i * 77, 136, b, 'tx-s')}`).join('')}
      ${cap('にた おとの なかま')}`,
  };
  F['mlwd-galaxy'] = {
    alt: 'あまのがわは えいごで ミルキーウェイ（ちちの みち）。ギャラクシーも ギリシャごの「ちち」から',
    svg: `<rect x="0" y="0" width="320" height="176" rx="8" style="fill:${C.night}"/><path d="M-10 150Q120 40 330 20" style="fill:none;stroke:#eef2f6;stroke-width:34;opacity:.55"/>
      ${[[40, 30], [90, 140], [150, 30], [210, 150], [270, 90], [300, 140], [60, 90]].map(([x, y]) => star(x, y, 4, '#f6e7a8')).join('')}
      ${T(200, 120, 'ミルキーウェイ', 'tx-w')}${T(200, 140, '（ちちの みち）', 'tx-w')}
      ${cap('あまのがわは ちちの みち')}`,
  };
  F['mlwd-emulsion'] = {
    alt: 'にゅうかは えいごで エマルション。ラテンごの「しぼりだす」から。ぎゅうにゅうも マヨネーズも にゅうか',
    svg: `${cup(40, 60, 50, 70)}<path d="M150 130Q140 80 170 60Q200 80 190 130Z" style="fill:#fbf4dc;stroke:${EDGE};stroke-width:2"/>
      ${T(250, 80, 'エマルション', 'tx')}${T(250, 104, '＝しぼりだす', 'tx-s')}
      ${cap('どちらも にゅうか')}`,
  };
  F['mlwd-five'] = {
    alt: 'ちち、らく、しょうそ、じゅくそ、だいご。だいごが いちばん うえ',
    svg: `${[['ちち', '#ffffff'], ['らく', '#fbf3df'], ['しょうそ', '#f6e7bd'], ['じゅくそ', '#f0d896'], ['だいご', C.yellow]].map(([s, c], i) => `<rect x="${20 + i * 58}" y="${140 - i * 22}" width="52" height="${30 + i * 22}" rx="4" style="fill:${c};stroke:${C.gray};stroke-width:1.5"/>${T(46 + i * 58, 162, s, 'tx-s')}`).join('')}
      ${star(278, 36, 10)}
      ${cap('だいごが いちばん うえ')}`,
  };
  F['mlwd-calpis'] = {
    alt: 'だいごは サンスクリットごの サルピルマンダから。カルピスの なまえも サルピルから',
    svg: `${chip(80, 80, 'サルピル', C.pale, 40)}${A('M126 80H190')}${chip(240, 80, 'カルピス', '#f3f6f7', 40)}
      ${T(80, 140, 'だいごの もとの ことば', 'tx-s')}${T(240, 140, 'のみものの なまえ', 'tx-s')}
      `,
  };
  F['mlwd-look'] = {
    alt: 'よぞらや ずかんの あまのがわを みて、ぎゅうにゅうを こぼした ように みえるか かんがえる',
    svg: `<rect x="20" y="20" width="180" height="150" rx="8" style="fill:${C.night}"/><path d="M20 140Q100 60 200 40" style="fill:none;stroke:#eef2f6;stroke-width:26;opacity:.55"/>
      ${[[50, 40], [160, 130], [120, 50]].map(([x, y]) => star(x, y, 4, '#f6e7a8')).join('')}${cup(240, 80, 46, 60)}${T(262, 164, 'にてる？', 'tx-s')}`,
  };
})();
