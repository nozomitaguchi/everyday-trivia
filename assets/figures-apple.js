// りんごの絵（aplb- きほん、apls- たねと つぎき、aplm- みつ、aplc- ちゃいろく なる、aplh- れきし、aplw- ことば）。部品は figures-kit2.js。
// 色の約束：りんごの かわ＝あか、み＝うすい クリーム、しん（しぼう）＝こい クリーム、たね＝こげちゃ、みつ＝きいろ、ちゃいろく なった ところ＝ちゃ、はっぱ＝みどり、
// ははの き＝あか、ちちの き（かふん）＝きいろ、さんそ＝みずいろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, drop, dot, star, bug, ng, ok, chip, bar, say, flow, sun } = window.AHA_KIT2;
  const RED = '#c9634e', REDD = '#a84a38', FLESH = '#f8f0d4', CORE = '#ead9a2', SEED = '#5b3a24', STEM = '#6b4a2f', MITSU = '#e9c95a', BRN = '#b98a5a', GRN = '#8fbf4a', OXY = '#8fb8d0';
  // まるごとの りんご（まんなかが x,y）
  const apple = (x, y, s = 1, col = RED, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 -24C-10 -34 -36 -30 -38 -6C-40 18 -20 38 -8 36C-4 35 -2 33 0 33C2 33 4 35 8 36C20 38 40 18 38 -6C36 -30 10 -34 0 -24Z" style="fill:${col}"/>
      <path d="M-24 -14Q-26 -4 -22 4" style="fill:none;stroke:#ffffff;stroke-width:4;stroke-linecap:round;opacity:.55"/>
      <path d="M0 -24Q2 -34 6 -40" style="fill:none;stroke:${STEM};stroke-width:3.5;stroke-linecap:round"/>
      ${o.leaf === false ? '' : `<path d="M5 -34Q18 -46 30 -38Q18 -28 5 -34Z" style="fill:${C.green}"/>`}${o.label ? T(0, 6, o.label, 'tx-w') : ''}</g>`;
  // たてに きった りんご（ほそながい しんと たね）
  const halfV = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 -24C-10 -34 -36 -30 -38 -6C-40 18 -20 38 -8 36C-4 35 -2 33 0 33C2 33 4 35 8 36C20 38 40 18 38 -6C36 -30 10 -34 0 -24Z" style="fill:${RED}"/>
      <path d="M0 -20C-9 -29 -32 -26 -34 -6C-35 15 -18 33 -8 31C-3 30 3 30 8 31C18 33 35 15 34 -6C32 -26 9 -29 0 -20Z" style="fill:${o.flesh || FLESH}"/>
      <path d="M0 -14C-12 -10 -14 12 0 22C14 12 12 -10 0 -14Z" style="fill:${o.core || CORE};stroke:#d2bd7e;stroke-width:1.2"/>
      <ellipse cx="-4" cy="4" rx="2.6" ry="5" style="fill:${SEED}"/><ellipse cx="4" cy="4" rx="2.6" ry="5" style="fill:${SEED}"/>
      <path d="M0 -24Q2 -34 6 -40" style="fill:none;stroke:${STEM};stroke-width:3.5;stroke-linecap:round"/></g>`;
  // よこに きった りんご（ほしの かたちの しん）。o.mitsu: みつ、o.brown: ちゃいろ の こさ 0〜1
  const halfH = (x, y, r = 40, o = {}) => {
    const pts = Array.from({ length: 10 }, (_, i) => { const a = (i * 36 - 90) * Math.PI / 180, rr = i % 2 ? r * 0.16 : r * 0.42; return `${(x + rr * Math.cos(a)).toFixed(1)} ${(y + rr * Math.sin(a)).toFixed(1)}`; }).join('L');
    const seeds = Array.from({ length: 5 }, (_, i) => { const a = (i * 72 - 90) * Math.PI / 180; return `<ellipse cx="${(x + r * 0.26 * Math.cos(a)).toFixed(1)}" cy="${(y + r * 0.26 * Math.sin(a)).toFixed(1)}" rx="${(r * 0.055).toFixed(1)}" ry="${(r * 0.1).toFixed(1)}" transform="rotate(${i * 72} ${(x + r * 0.26 * Math.cos(a)).toFixed(1)} ${(y + r * 0.26 * Math.sin(a)).toFixed(1)})" style="fill:${SEED}"/>`; }).join('');
    const mitsu = o.mitsu ? Array.from({ length: 5 }, (_, i) => { const a = (i * 72 - 54) * Math.PI / 180; return `<ellipse cx="${(x + r * 0.45 * Math.cos(a)).toFixed(1)}" cy="${(y + r * 0.45 * Math.sin(a)).toFixed(1)}" rx="${(r * 0.22 * o.mitsu).toFixed(1)}" ry="${(r * 0.16 * o.mitsu).toFixed(1)}" style="fill:${MITSU};opacity:.75"/>`; }).join('') : '';
    return `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${RED}"/><circle cx="${x}" cy="${y}" r="${r - 4}" style="fill:${FLESH}"/>${o.brown ? `<circle cx="${x}" cy="${y}" r="${r - 4}" style="fill:${BRN};opacity:${o.brown}"/>` : ''}${mitsu}<path d="M${pts}Z" style="fill:${CORE};stroke:#d2bd7e;stroke-width:1"/>${seeds}`;
  };
  const leaf = (x, y, s = 1, r = 0) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0Q14 -14 30 -4Q14 10 0 0Z" style="fill:${C.green}"/>`;
  const flower = (x, y, s = 1, mid = C.yellow) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-10" rx="7" ry="10" transform="rotate(${a})" style="fill:#fbeef0;stroke:${C.pink};stroke-width:1.2"/>`).join('')}<circle r="5" style="fill:${mid}"/></g>`;
  const tree = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 0V-40Q-7 -46 -14 -52M7 0V-40Q7 -46 14 -52" style="fill:none;stroke:${STEM};stroke-width:7;stroke-linecap:round"/><rect x="-7" y="-46" width="14" height="46" style="fill:${STEM}"/>
      <ellipse cx="0" cy="-74" rx="48" ry="34" style="fill:${o.leaves || '#7bb07a'}"/>${(o.fruit || []).map(([fx, fy]) => `<circle cx="${fx}" cy="${fy}" r="7" style="fill:${o.fcol || RED}"/>`).join('')}${(o.flowers || []).map(([fx, fy]) => flower(fx, fy, 0.5)).join('')}</g>`;
  const beeF = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-4" cy="-12" rx="8" ry="6" style="fill:#e6f0f4;stroke:${C.gray}"/><ellipse cx="6" cy="-12" rx="8" ry="6" style="fill:#e6f0f4;stroke:${C.gray}"/><ellipse rx="14" ry="9" style="fill:${C.yellow}"/><path d="M-4 -8V8M4 -8V8" style="stroke:#3a3a3a;stroke-width:3"/><circle cx="13" cy="-2" r="5" style="fill:#3a3a3a"/></g>`;
  const banana = (x, y, s = 1, col = C.yellow, spots = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 -6Q0 30 40 -10Q42 -14 38 -14Q0 14 -36 -14Q-42 -12 -40 -6Z" style="fill:${col};stroke:#c99a2a;stroke-width:1.2"/><path d="M38 -14l6 -6" style="stroke:${STEM};stroke-width:4;stroke-linecap:round"/>${Array.from({ length: spots }, (_, i) => `<circle cx="${-26 + i * 9}" cy="${(i % 2 ? 2 : -2) + 4}" r="2.4" style="fill:#5b3a24"/>`).join('')}</g>`;
  const yearTag = (x, y, s, fill = C.pale) => { const w = String(s).length * 8.5 + 22; return `<rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="24" rx="12" style="fill:${fill}"/>${T(x, y + 2, s, 'tx-s')}`; };
  const book = (x, y, w = 70, h = 90, col = C.pale) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:${col};stroke:${C.brown};stroke-width:2"/>${[0, 1, 2, 3].map(i => `<path d="M${x + 12} ${y + 22 + i * 15}H${x + w - 12}" style="stroke:${C.brown};stroke-width:2;opacity:.6"/>`).join('')}`;
  const bagF = (x, y, s = 1, col = '#e8dcc0') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 -30H22L26 30H-26Z" style="fill:${col};stroke:${C.brown};stroke-width:1.5"/><path d="M-22 -30L-10 -40H10L22 -30" style="fill:${col};stroke:${C.brown};stroke-width:1.5"/></g>`;
  const sapling = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-50" style="stroke:${STEM};stroke-width:4;stroke-linecap:round"/>${leaf(0, -50, 0.6, -40)}${leaf(0, -36, 0.6, -150)}${leaf(0, -24, 0.55, -30)}<path d="M-14 0H14" style="stroke:${C.brown};stroke-width:4;stroke-linecap:round"/></g>`;
  const pin = (x, y, col = RED) => `<path d="M${x} ${y}c-8 -10 -10 -14 -10 -18a10 10 0 0 1 20 0c0 4 -2 8 -10 18z" style="fill:${col}"/><circle cx="${x}" cy="${y - 18}" r="4" style="fill:#ffffff"/>`;
  const chrom = (x, y, h, col, mark) => `<rect x="${x - 6}" y="${y}" width="12" height="${h}" rx="6" style="fill:${col}"/>${mark ? `<rect x="${x - 7}" y="${y + mark}" width="14" height="10" rx="3" style="fill:${C.green}"/>` : ''}`;
  const glass = (x, y, col = C.waterL, label = '') => `<path d="M${x - 26} ${y - 56}L${x - 20} ${y}H${x + 20}L${x + 26} ${y - 56}Z" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M${x - 24} ${y - 40}L${x - 20} ${y}H${x + 20}L${x + 24} ${y - 40}Z" style="fill:${col};opacity:.8"/>${label ? T(x, y + 18, label, 'tx-s') : ''}`;
  const mix = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
  const slice = (x, y, s = 1, b = 0) => halfV(x, y - 4, s * 0.62, { flesh: mix(FLESH, BRN, b), core: mix(CORE, '#9a6a3a', b) });
  const sb = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 34C-14 26 -26 8 -24 -8C-22 -20 -10 -22 0 -19C10 -22 22 -20 24 -8C26 8 14 26 0 34Z" style="fill:#d9453a"/>${[[-12, -6], [0, -8], [12, -6], [-8, 6], [6, 6], [-2, 18], [14, 8], [-14, 8]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="1.2" ry="2" style="fill:#f0d27a"/>`).join('')}<path d="M-16 -18Q-8 -28 0 -20Q8 -28 16 -18Q8 -16 0 -20Q-8 -16 -16 -18Z" style="fill:${C.green}"/></g>`;

  // ---------- きほん（aplb-） ----------
  F['apple-basics'] = {
    alt: 'あかい りんごと、たてに きった りんご。まんなかに しんと たね',
    svg: `${apple(100, 96, 1.7)}${halfV(226, 100, 1.6)}${cap('きに なる くだもの')}`,
  };
  F['aplb-tree'] = {
    alt: 'りんごの き。はるに しろい はなが さき、あきに あかい みが なる',
    svg: `${tree(90, 168, 1, { flowers: [[-26, -84], [0, -96], [24, -80], [-10, -66], [30, -62]] })}${T(90, 30, 'はる', 'tx')}
      ${A('M150 110H176')}${tree(236, 168, 1, { fruit: [[-26, -80], [0, -94], [24, -78], [-10, -62], [30, -60]] })}${T(236, 30, 'あき', 'tx')}${cap('はるに はな、あきに み')}`,
  };
  F['aplb-parts'] = {
    alt: 'たてに きった りんご。たべる しろい みは はなの ねもとの だい（かたく）、しんは めしべの ねもと（しぼう）',
    svg: `${halfV(100, 98, 1.8)}
      ${L('M150 74H196', 'thin')}${T(200, 70, 'しろい み', 'tx', 'start')}${T(200, 88, 'はなの ねもとの だい', 'tx-s', 'start')}
      ${L('M110 112H196', 'thin')}${T(200, 116, 'しん', 'tx', 'start')}${T(200, 134, 'めしべの ねもと', 'tx-s', 'start')}${cap('たべるのは はなの だい')}`,
  };
  F['aplb-mother'] = {
    alt: 'みと しんは ははの きの からだ。たねだけが ははと ちちの こども',
    svg: `${halfV(110, 96, 1.9)}${L('M116 104L196 70', 'thin')}${T(200, 66, 'たね', 'tx', 'start')}${T(200, 84, 'はは＋ちち', 'tx-s', 'start')}
      ${L('M150 120L196 124', 'thin')}${T(200, 122, 'み・しん', 'tx', 'start')}${T(200, 140, 'ははの き だけ', 'tx-s', 'start')}
      ${cap('あじは ははの きの まま')}`,
  };
  F['aplb-bee'] = {
    alt: 'マメコバチが べつの ひんしゅの はなの かふんを はこぶ',
    svg: `${flower(70, 90, 2)}${T(70, 140, 'ふじの はな', 'tx-s')}${flower(250, 90, 2, '#f0d27a')}${T(250, 140, 'べつの ひんしゅ', 'tx-s')}
      ${beeF(160, 66, 1.3)}${A('M214 80Q190 56 178 62')}${A('M140 70Q120 66 104 82')}${T(160, 112, 'マメコバチ', 'tx-s')}${cap('かふんは べつの ひんしゅから')}`,
  };
  F['aplb-aomori'] = {
    alt: '2024ねんの にほんの りんご 60まん9200トンの うち、あおもりけんが 37まん500トン。やく 6わり',
    svg: `<rect x="30" y="70" width="260" height="40" rx="8" style="fill:#eef1f2"/><rect x="30" y="70" width="158" height="40" rx="8" style="fill:${RED}"/>
      ${T(109, 96, 'あおもり 6わり', 'tx-w')}${T(240, 96, 'ほか', 'tx-s')}${T(160, 52, 'にほんの りんご（2024ねん）', 'tx-s')}${T(160, 140, '60まん9200トンの うち 37まん500トン', 'tx-s')}
      ${cap('あおもりけんで やく 6わり')}`,
  };
  F['aplb-world'] = {
    alt: '2024ねんの せかいの りんごは 9788まんトン、ちゅうごくが 5129まんトン。ひんしゅは 1まん ちかく',
    svg: `${bar(110, 56, 190, 26, C.gray, 'せかい', '')}${T(205, 74, '9788まんトン', 'tx-w')}${bar(110, 98, 100, 26, RED, 'ちゅうごく', '5129まんトン')}
      ${apple(40, 150, 0.45)}${apple(66, 150, 0.45, C.yellow)}${apple(92, 150, 0.45, GRN)}${T(190, 156, 'ひんしゅは 1まん ちかく', 'tx-s')}${cap('せかいの りんご（2024ねん）')}`,
  };
  F['aplb-ethylene'] = {
    alt: 'じゅくすと エチレンを だす なかま（りんご）と、ださない なかま（いちご、みかん）',
    svg: `${box(16, 30, 140, 130, '#f6e3df')}${box(164, 30, 140, 130, '#eef1f2')}${T(86, 52, 'だす なかま', 'tx')}${T(234, 52, 'ださない なかま', 'tx')}
      ${apple(86, 112, 0.8)}${[0, 1, 2].map(i => `<circle cx="${120 + i * 8}" cy="${80 - i * 10}" r="4" style="fill:none;stroke:${C.gray};stroke-width:1.5"/>`).join('')}${T(124, 150, 'エチレン', 'tx-s')}
      ${sb(206, 108, 0.9)}<circle cx="264" cy="114" r="20" style="fill:${C.orange}"/>
      ${cap('りんごは エチレンを だす')}`,
  };
  F['aplb-core'] = {
    alt: 'りんごの まんなかに ちいさな たね',
    svg: `${halfH(160, 96, 66)}${cap('まんなかに たね')}`,
  };
  F['aplb-look'] = {
    alt: 'りんごを よこに きって、しんと みを くらべ、たねを かぞえる',
    svg: `${halfH(100, 96, 60)}${L('M118 82L190 56', 'thin')}${T(196, 54, 'しん', 'tx', 'start')}${L('M140 120L190 132', 'thin')}${T(196, 136, 'しろい み', 'tx', 'start')}
      ${T(250, 92, 'たねは いくつ？', 'tx-s')}${cap('よこに きって かぞえよう')}`,
  };

  // ---------- たねと つぎき（apls-） ----------
  F['apple-seeds'] = {
    alt: 'ふじの たねを まいて そだてても、ちがう りんごが なる',
    svg: `${apple(56, 90, 1, RED, { label: 'ふじ' })}${A('M100 90H124')}<ellipse cx="146" cy="90" rx="6" ry="10" style="fill:${SEED}"/>${A('M162 90H186')}
      ${tree(248, 150, 0.9, { fruit: [[-24, -78], [4, -90], [24, -70], [-8, -60]], fcol: C.yellow })}${T(296, 60, '？', 'tx-b')}${cap('たねからは おなじに ならない')}`,
  };
  F['apls-cross'] = {
    alt: 'たねは めしべ（はは）と かふん（ちち）の りょうほうを うけつぐ',
    svg: `${flower(70, 74, 2)}${T(70, 120, 'はは（めしべ）', 'tx-s')}<circle cx="250" cy="74" r="20" style="fill:${C.yellow}"/>${[0, 1, 2, 3, 4].map(i => `<circle cx="${236 + i * 7}" cy="${66 + (i % 2) * 12}" r="3" style="fill:#e2a92a"/>`).join('')}${T(250, 120, 'ちち（かふん）', 'tx-s')}
      ${A('M100 110L146 140')}${A('M222 110L176 140')}<ellipse cx="160" cy="146" rx="8" ry="13" style="fill:${SEED}"/>${T(188, 152, 'たね', 'tx-s')}${cap('たねは ふたりの こども')}`,
  };
  F['apls-father'] = {
    alt: 'ふじの みの なかの たねの ちちは、べつの ひんしゅ',
    svg: `${halfV(90, 100, 1.8)}${T(90, 172, 'ふじの み', 'tx-s')}${L('M98 108L176 80', 'thin')}${T(180, 76, 'たね', 'tx', 'start')}${T(180, 98, 'はは＝ふじ', 'tx-s', 'start')}${T(180, 118, 'ちち＝べつの', 'tx-s', 'start')}${T(180, 136, '　　 ひんしゅ', 'tx-s', 'start')}
      ${cap('たねの ちちは ふじでは ない')}`,
  };
  F['apls-diverse'] = {
    alt: 'じぶんの かふんだけだと こどもが にすぎて、びょうきで いっせいに やられやすい',
    svg: `${box(14, 30, 142, 120, '#f6e3df')}${box(164, 30, 142, 120, '#e3efe6')}${T(85, 52, 'じぶんの かふん', 'tx-s')}${T(235, 52, 'べつの かふん', 'tx-s')}
      ${[0, 1, 2, 3].map(i => apple(40 + i * 30, 100, 0.42)).join('')}${ng(85, 128, 10)}
      ${[RED, C.yellow, GRN, '#d98a5a'].map((c, i) => apple(190 + i * 30, 100, 0.42, c)).join('')}${ok(235, 128, 10)}${cap('ばらばらの ほうが つよい')}`,
  };
  F['apls-graft'] = {
    alt: 'つぎき。えらんだ ふじの えだを、マルバカイドウの だいぎに つなぐ',
    svg: `<path d="M160 180V110" style="stroke:${STEM};stroke-width:12;stroke-linecap:round"/><path d="M160 110V40" style="stroke:#8a6040;stroke-width:9;stroke-linecap:round"/>${leaf(160, 60, 0.8, -40)}${leaf(160, 76, 0.8, -150)}
      <rect x="148" y="104" width="24" height="12" rx="3" style="fill:${C.pale};stroke:${C.brown}"/>${L('M176 56H200', 'thin')}${T(204, 60, 'ふじの えだ', 'tx', 'start')}${L('M176 110H200', 'thin')}${T(204, 114, 'つなぐ', 'tx', 'start')}
      ${L('M168 150H200', 'thin')}${T(204, 146, 'だいぎ', 'tx', 'start')}${T(204, 164, 'マルバカイドウ など', 'tx-s', 'start')}${cap('えだを ねに つなぐ')}`,
  };
  F['apls-original'] = {
    alt: '1939ねんに ふじさき（あおもり）で かけあわせ、げんぼくは いまも もりおかの はたけに',
    svg: `${yearTag(60, 50, '1939ねん')}${pin(60, 120)}${T(60, 140, 'ふじさき', 'tx-s')}${T(60, 156, '（あおもり）', 'tx-s')}${A('M100 100H180')}
      ${tree(240, 160, 0.95, { fruit: [[-24, -78], [4, -90], [24, -70], [-8, -60]] })}${T(240, 30, 'いまも もりおかに', 'tx-s')}${cap('ふじの もとの き')}`,
  };
  F['apls-chiaki'] = {
    alt: 'ちあきは やく 7500ぼんの なえから 1ぽんを えらんだ。かけあわせから みが なるまで やく 7ねん、とうろくまで やく 14ねん',
    svg: `${Array.from({ length: 36 }, (_, i) => sapling(24 + (i % 12) * 16, 46 + Math.floor(i / 12) * 26, 0.32)).join('')}${A('M214 70H236')}${sapling(266, 96, 0.9)}${star(266, 28, 10)}
      ${T(110, 128, 'やく 7500ぼん', 'tx')}${T(266, 120, '1ぽん', 'tx')}${T(160, 162, 'みが なるまで 7ねん、とうろくまで 14ねん', 'tx-s')}${cap('なんぜんぼんから 1ぽん')}`,
  };
  F['apls-sport'] = {
    alt: '1ぽんの きの ある えだだけが かわる えだがわり。いろの よい ふじ',
    svg: `${tree(130, 172, 1.2, { fruit: [[-34, -78], [-20, -98], [-6, -64], [-36, -58]], fcol: '#d98a5a' })}
      ${[[24, -92], [34, -72], [16, -60]].map(([fx, fy]) => `<circle cx="${130 + fx * 1.2}" cy="${172 + fy * 1.2}" r="9" style="fill:${REDD}"/>`).join('')}<circle cx="164" cy="78" r="34" style="fill:none;stroke:${C.red};stroke-width:2.5;stroke-dasharray:5 4"/>
      ${T(252, 70, 'この えだだけ', 'tx-s')}${T(252, 88, 'いろが こい', 'tx-s')}${cap('えだがわり')}`,
  };
  F['apls-clone'] = {
    alt: 'さくら（ソメイヨシノ）も つぎき、バナナも こかぶで ふやす。もとが 1ぽんだから みんな おなじ',
    svg: `${tree(70, 150, 0.8, { leaves: '#f3c6cf' })}${T(70, 172, 'さくら', 'tx-s')}${tree(160, 150, 0.8, { fruit: [[-20, -70], [10, -80], [20, -60]] })}${T(160, 172, 'りんご', 'tx-s')}
      <path d="M250 150V96" style="stroke:#7a9a4a;stroke-width:10"/><path d="M250 100Q220 70 214 50M250 100Q280 70 290 52M250 104Q240 76 252 44" style="fill:none;stroke:${C.green};stroke-width:8;stroke-linecap:round"/><path d="M276 150V128" style="stroke:#7a9a4a;stroke-width:6"/>${T(256, 172, 'バナナ', 'tx-s')}
      ${cap('たねを つかわず ふやす')}`,
  };
  F['apls-look'] = {
    alt: 'うりばで ふじを おやに もつ ひんしゅ（ちあき、シナノスイート）を さがす',
    svg: `${apple(60, 96, 1, RED, { label: 'ふじ' })}${A('M100 96H130')}${apple(170, 72, 0.8, '#d0574a')}${T(214, 76, 'ちあき', 'tx', 'start')}${apple(170, 132, 0.8, '#b84a3c')}${T(214, 136, 'シナノスイート', 'tx-s', 'start')}
      ${cap('ふじの こどもを さがそう')}`,
  };

  // ---------- みつ（aplm-） ----------
  F['apple-mitsu'] = {
    alt: 'よこに きった りんご。しんの まわりに きいろく すきとおった みつ',
    svg: `${halfH(160, 96, 72, { mitsu: 1 })}${cap('すきとおった ところが みつ')}`,
  };
  F['aplm-sorbitol'] = {
    alt: 'はっぱで できた とうが ソルビトールの かたちで みへ はこばれ、かとうや ブドウとうに かわる',
    svg: `${leaf(20, 80, 2, -20)}${sun(36, 34, 12)}${T(50, 112, 'はっぱ', 'tx-s')}${A('M86 80H146')}${T(116, 64, 'ソルビトール', 'tx-s')}
      ${apple(190, 84, 1.1)}${A('M232 84H246')}${T(288, 76, 'かとう', 'tx-s')}${T(288, 98, 'ブドウとう', 'tx-s')}${cap('はっぱの とうが みへ')}`,
  };
  F['aplm-gap'] = {
    alt: 'さいぼうが とうで いっぱいに なると、ソルビトールが さいぼうの すきまに あふれ、みずを すいよせる',
    svg: `${[0, 1, 2].map(i => [0, 1, 2].map(j => `<rect x="${60 + i * 70}" y="${36 + j * 46}" width="62" height="38" rx="10" style="fill:${FLESH};stroke:#d2bd7e;stroke-width:2"/>`).join('')).join('')}
      <path d="M124 36V174M194 36V174M60 78H262M60 124H262" style="stroke:${MITSU};stroke-width:8;opacity:.8"/>${[[124, 60], [194, 100], [124, 150], [160, 78], [230, 124]].map(([x, y]) => drop(x, y, 0.7, OXY)).join('')}
      ${T(91, 60, 'いっぱい', 'tx-s')}${cap('すきまに あふれて みずを よぶ')}`,
  };
  F['aplm-clear'] = {
    alt: 'みつは みずが しみたように みえる ところ。びょうきでは ない',
    svg: `${halfH(110, 96, 64, { mitsu: 1.1 })}${L('M140 80L206 62', 'thin')}${T(212, 58, 'みつ', 'tx', 'start')}${T(212, 78, 'みずが しみた', 'tx-s', 'start')}${T(212, 94, 'ように みえる', 'tx-s', 'start')}${ok(224, 130, 11)}${T(240, 135, 'びょうきでない', 'tx-s', 'start')}
      ${cap('みつしょうじょう')}`,
  };
  F['aplm-sweet'] = {
    alt: 'さとうの あまさを 100と すると、ソルビトールは 60くらい、かとうは 115〜173',
    svg: `${bar(110, 46, 100, 24, C.gray, 'さとう', '100')}${bar(110, 84, 60, 24, MITSU, 'ソルビトール', '60くらい')}${bar(110, 122, 150, 24, C.orange, 'かとう', '')}${T(258, 160, '115〜173', 'tx-s', 'end')}
      ${cap('みつは あまくない')}`,
  };
  F['aplm-sign'] = {
    alt: 'みつは さむく なるまで きの うえで じゅくした しるし',
    svg: `${tree(100, 170, 1.1, { fruit: [[-26, -80], [2, -96], [26, -78], [-8, -62]] })}${[0, 1, 2, 3, 4].map(i => `<path d="M${200 + i * 20} ${30 + (i % 2) * 14}l4 6l-4 6l-4 -6z" style="fill:#cde2e8;stroke:${C.blue}"/>`).join('')}${T(240, 76, 'さむく なるまで', 'tx-s')}
      ${halfH(244, 124, 30, { mitsu: 1 })}${cap('きの うえで じゅくした しるし')}`,
  };
  F['aplm-variety'] = {
    alt: 'ふじや スターキングは みつが はいりやすく、つがるや おうりんは はいりにくい',
    svg: `${halfH(80, 90, 48, { mitsu: 1.1 })}${T(80, 158, 'ふじ', 'tx')}${T(80, 176, 'はいりやすい', 'tx-s')}
      ${halfH(240, 90, 48)}${T(240, 158, 'おうりん・つがる', 'tx-s')}${T(240, 176, 'はいりにくい', 'tx-s')}`,
  };
  F['aplm-fade'] = {
    alt: 'しまって おくと ソルビトールが かとうに かわり、みつは だんだん きえる',
    svg: `${halfH(60, 92, 40, { mitsu: 1.1 })}${A('M106 92H126')}${halfH(170, 92, 40, { mitsu: 0.6 })}${A('M216 92H236')}${halfH(274, 92, 40)}
      ${T(60, 152, 'とった とき', 'tx-s')}${T(274, 152, 'しばらく あと', 'tx-s')}${cap('しまうと みつは きえる')}`,
  };
  F['aplm-place'] = {
    alt: 'いちごは さきに、りんごは しんの まわりに とうが たまる。ばしょで ちがう',
    svg: `${sb(86, 88, 1.7)}${L('M90 142L120 150', 'thin')}${T(124, 154, 'あまい', 'tx-s', 'start')}
      ${T(86, 182, 'いちご：さき', 'tx-s')}${halfH(232, 104, 52, { mitsu: 1.1 })}${T(232, 178, 'りんご：しんの まわり', 'tx-s')}${cap('')}`,
  };
  F['aplm-nir'] = {
    alt: 'てで もてる きんせきがいせんの きかいで、きらずに みつを しらべる',
    svg: `${apple(110, 100, 1.4)}<rect x="196" y="70" width="70" height="44" rx="8" style="fill:${C.gray}"/><rect x="206" y="78" width="40" height="18" rx="3" style="fill:#cde2e8"/><path d="M196 92H160" style="stroke:${C.purple};stroke-width:3;stroke-dasharray:4 4"/>
      ${T(231, 134, 'きかい', 'tx-s')}${cap('きらずに みつを しらべる')}`,
  };
  F['aplm-look'] = {
    alt: 'ふじと おうりんを よこに きって、みつの おおさを くらべる',
    svg: `${halfH(84, 88, 50, { mitsu: 1 })}${T(84, 160, 'ふじ', 'tx')}${T(160, 92, '？', 'tx-b')}${halfH(236, 88, 50)}${T(236, 160, 'おうりん', 'tx')}${cap('よそうしてから きって みよう')}`,
  };

  // ---------- ちゃいろく なる（aplc-） ----------
  F['apple-brown'] = {
    alt: 'きった ばかりの りんごと、しばらく おいて ちゃいろく なった りんご',
    svg: `${slice(90, 100, 2.2)}${A('M144 96H176')}${slice(232, 100, 2.2, 0.75)}${T(90, 172, 'きった すぐ', 'tx-s')}${T(232, 172, 'しばらく あと', 'tx-s')}${cap('きりくちが ちゃいろに')}`,
  };
  F['aplc-three'] = {
    alt: 'ポリフェノールと こうそと さんその 3つが そろうと ちゃいろく なる',
    svg: `${chip(64, 70, 'ポリフェノール', FLESH, 44, 'tx-s')}${chip(160, 70, 'こうそ', '#f0d27a', 38)}${chip(256, 70, 'さんそ', '#cde2e8', 38)}
      ${A('M80 116L140 140')}${A('M160 112V134')}${A('M240 116L180 140')}<rect x="120" y="140" width="80" height="30" rx="10" style="fill:${BRN}"/>${T(160, 160, 'ちゃいろ', 'tx-w')}${cap('')}`,
  };
  F['aplc-cell'] = {
    alt: 'ちゃいろく なるのは きったり きずが ついた ところ。かわの ままの りんごは ちゃいろく ならない',
    svg: `${apple(80, 88, 1.2)}${ok(80, 144, 10)}${T(80, 168, 'かわの まま', 'tx-s')}${slice(230, 100, 2.0, 0.7)}${T(230, 168, 'きりくち', 'tx-s')}${cap('きった ところだけ かわる')}`,
  };
  F['aplc-procyanidin'] = {
    alt: 'りんごの ポリフェノールの やく 6わりは プロシアニジン',
    svg: `<circle cx="120" cy="96" r="60" style="fill:#eef1f2"/><path d="M120 96L120 36A60 60 0 1 1 84.7 144.5Z" style="fill:${BRN}"/>${T(150, 110, '6わり', 'tx-w')}
      ${T(196, 80, 'プロシアニジン', 'tx-s', 'start')}${L('M170 86H194', 'thin')}${cap('ポリフェノールの なかみ')}`,
  };
  F['aplc-salt'] = {
    alt: 'きった りんごを しおみずに つけると いろが かわりにくい',
    svg: `${glass(100, 150, C.waterL, 'しおみず')}${slice(100, 118, 1.2)}${A('M140 110H180')}${slice(236, 110, 2.2)}${ok(236, 150, 10)}${cap('しおみずで しろい まま')}`,
  };
  F['aplc-factory'] = {
    alt: 'ジュースや カットりんごの こうじょうでは、さんかぼうしざいを いれる ことが ある',
    svg: `<rect x="40" y="70" width="110" height="80" style="fill:#d9dee0"/><path d="M40 70L70 46V70L100 46V70L130 46V70" style="fill:#d9dee0"/><rect x="128" y="30" width="14" height="40" style="fill:${C.gray}"/>
      <rect x="176" y="64" width="64" height="80" rx="6" style="fill:#f4e2a6;stroke:${C.gray};stroke-width:2"/>${T(208, 108, 'ジュース', 'tx-s')}${slice(270, 110, 1.4)}${T(220, 166, 'さんかぼうしざい', 'tx-s')}${cap('こうじょうの くふう')}`,
  };
  F['aplc-88'] = {
    alt: '88ひんしゅを すりおろして 24じかん。ちゃいろく ならないのは ちゆき だけ、ふじは いちばん こい',
    svg: `${[['ちゆき', 0], ['メロー', 0.1], ['つがる', 0.25], ['むつ', 0.6], ['ふじ', 0.9]].map(([n, b], i) => `<circle cx="${44 + i * 58}" cy="90" r="24" style="fill:${FLESH};stroke:#d2bd7e;stroke-width:1.5"/><circle cx="${44 + i * 58}" cy="90" r="24" style="fill:${BRN};opacity:${b}"/>${T(44 + i * 58, 134, n, 'tx-s')}`).join('')}
      ${T(160, 44, '88ひんしゅ・24じかん ご', 'tx-s')}${cap('ひんしゅで こんなに ちがう')}`,
  };
  F['aplc-table'] = {
    alt: 'ちゃいろく なりかた。ならない：ちゆき、すこし：つがるなど、とても：ふじなど',
    svg: `${[['ならない', 'ちゆき', 0], ['すこし', 'つがる など', 0.25], ['とても', 'ふじ など', 0.9]].map(([a, b, o], i) => `<rect x="30" y="${34 + i * 46}" width="260" height="38" rx="8" style="fill:#eef1f2"/>${slice(66, 62 + i * 46, 0.9, o)}${T(130, 58 + i * 46, a, 'tx', 'start')}${T(206, 58 + i * 46, b, 'tx-s', 'start')}`).join('')}`,
  };
  F['aplc-chiyuki'] = {
    alt: 'ちゆきは こうそが よわく、ポリフェノールも すくない。ふじと くらべて ちゃいろく ならない',
    svg: `${slice(90, 90, 2.0)}${T(90, 152, 'ちゆき', 'tx')}${T(90, 170, 'こうそが よわい', 'tx-s')}${slice(232, 90, 2.0, 0.85)}${T(232, 152, 'ふじ', 'tx')}${cap('せかいでも めずらしい')}`,
  };
  F['aplc-chromosome'] = {
    alt: 'りんごの せんしょくたい 17くみの うち 5ばん、16ばん、17ばんに ちゃいろく なりにくい かたが ある',
    svg: `${Array.from({ length: 17 }, (_, i) => chrom(24 + i * 16.5, 50, 70 - (i % 4) * 8, [4, 15, 16].includes(i) ? '#e4a397' : '#d9dee0', [4, 15, 16].includes(i) ? 24 : 0)).join('')}
      ${T(90, 150, '5', 'tx-s')}${T(272, 150, '16', 'tx-s')}${T(289, 150, '17', 'tx-s')}${L('M90 140V128M272 140V128M289 140V128', 'thin')}${T(160, 36, '17くみ', 'tx-s')}${cap('3かしょで きまる')}`,
  };
  F['aplc-banana'] = {
    alt: 'バナナの かわの ちゃいろい てんも、おなじ こうその はたらき',
    svg: `${slice(80, 96, 2.0, 0.7)}${T(80, 168, 'りんごは み', 'tx-s')}${T(160, 100, '＝', 'tx-b')}${banana(244, 96, 1.4, C.yellow, 7)}${T(244, 168, 'バナナは かわ', 'tx-s')}${cap('おなじ こうそで ちゃいろに')}`,
  };
  F['aplc-look'] = {
    alt: 'そのまま、みず、しおみず、ラップで つつむ の 4つで、30ぷん ごの いろを くらべる',
    svg: `${[['そのまま', 0], ['みず', 1], ['しおみず', 1], ['ラップ', 0]].map(([n, g], i) => `${g ? glass(44 + i * 77, 130, C.waterL) : ''}${slice(44 + i * 77, g ? 98 : 110, 1.1)}${i === 3 ? `<rect x="${44 + i * 77 - 28}" y="${82}" width="56" height="36" rx="8" style="fill:#e6eef0;opacity:.6;stroke:${C.gray}"/>` : ''}${T(44 + i * 77, 156, n, 'tx-s')}`).join('')}
      ${T(160, 36, '30ぷん ご、どれが しろい？', 'tx-s')}${cap('よそうして くらべよう')}`,
  };

  // ---------- れきし（aplh-） ----------
  F['apple-history'] = {
    alt: 'むかしの ちいさな わりんごから、めいじの なえぎ、そして いまの ふじへ',
    svg: `${apple(50, 100, 0.55, '#d98a5a')}${T(50, 140, 'わりんご', 'tx-s')}${A('M80 100H104')}${sapling(140, 124, 1)}${T(140, 140, '1875ねん', 'tx-s')}${A('M174 100H198')}${apple(254, 90, 1.1, RED, { label: 'ふじ' })}${T(254, 150, '1962ねん', 'tx-s')}
      ${cap('りんごの れきし')}`,
  };
  F['aplh-wa'] = {
    alt: 'にっぽんに もとから あった ちいさな わりんごと、いまの おおきな りんご',
    svg: `${apple(90, 110, 0.6, '#d98a5a')}${T(90, 150, 'わりんご', 'tx')}${T(90, 168, 'ちいさい', 'tx-s')}${apple(228, 96, 1.5)}${T(228, 168, 'いまの りんご', 'tx')}${cap('むかしの りんごは ちいさい')}`,
  };
  F['aplh-1875'] = {
    alt: '1875ねん 4がつ、あおもりけんちょうの しきちに 3ぼんの なえぎを うえた',
    svg: `${yearTag(70, 40, '1875ねん')}<rect x="170" y="44" width="120" height="70" style="fill:#e8e2d4;stroke:${C.gray}"/><path d="M164 46L230 20L296 46Z" style="fill:${C.gray}"/>${T(230, 90, 'けんちょう', 'tx-s')}
      ${sapling(70, 160, 1)}${sapling(120, 160, 1)}${sapling(170, 160, 1)}<path d="M40 160H200" style="stroke:${C.brown};stroke-width:3"/>${cap('3ぼんの なえぎ')}`,
  };
  F['aplh-kikuchi'] = {
    alt: 'きくち たてえ（1846〜1918ねん）は、りんごの なえぎを はじめて ひとびとに くばった',
    svg: `${adult(70, 64, 0.9, { shirt: C.blue })}${A('M110 110H150')}${kid(190, 80, 0.7)}${kid(240, 84, 0.7, { shirt: C.green })}${sapling(214, 172, 0.7)}${sapling(264, 172, 0.7)}
      ${T(70, 26, 'きくち たてえ', 'tx-s')}${cap('なえぎを くばった ひと')}`,
  };
  F['aplh-tonosaki'] = {
    alt: 'とのさき かしち（1859〜1924ねん）は、ふくろかけ、ボルドーえき、せんていで びょうきと むしの ききを のりこえた',
    svg: `${adult(50, 62, 0.85, { shirt: C.brown })}${T(56, 26, 'とのさき かしち', 'tx-s')}
      ${bagF(130, 96, 1)}${T(130, 146, 'ふくろかけ', 'tx-s')}<path d="M196 70h16v40h-16z" style="fill:#7fa7c9"/><path d="M200 70v-10h8v10" style="fill:${C.gray}"/>${T(204, 146, 'ボルドーえき', 'tx-s')}
      <path d="M276 120V60M276 84l18 -14M276 100l-16 -12" style="stroke:${STEM};stroke-width:4;stroke-linecap:round"/><path d="M290 72l10 -6" style="stroke:${C.red};stroke-width:3"/>${T(280, 146, 'せんてい', 'tx-s')}${cap('りんごの かみさま')}`,
  };
  F['aplh-bag'] = {
    alt: '1905ねんに ふくろかけが はじまった。みに ふくろを かぶせて まもる',
    svg: `${yearTag(70, 40, '1905ねん')}<path d="M160 30Q200 40 240 30" style="fill:none;stroke:${STEM};stroke-width:6;stroke-linecap:round"/><path d="M200 36V52" style="stroke:${STEM};stroke-width:2"/>${bagF(200, 92, 1.3)}
      ${bug(90, 110, 1.4)}${ng(90, 110, 18)}${cap('ふくろで みを まもる')}`,
  };
  F['aplh-kokko'] = {
    alt: 'めいじに アメリカから きた こっこう と こうぎょく が、やく 100ねん にほんの りんごの ちゅうしん',
    svg: `${apple(90, 76, 1.1, '#c96a4e')}${T(90, 128, 'こっこう', 'tx')}${apple(220, 76, 1.1, '#b8323a')}${T(220, 128, 'こうぎょく', 'tx')}${A('M40 150H280')}${T(160, 174, 'やく 100ねん', 'tx')}
      ${cap('')}`,
  };
  F['aplh-1968'] = {
    alt: '1963ねんの バナナの ゆにゅう じゆうかと、1968ねんの みかんの だいほうさくで、こっこうと こうぎょくの ねだんが さがった',
    svg: `${banana(60, 60, 0.9)}${T(60, 96, '1963ねん', 'tx-s')}<circle cx="60" cy="134" r="16" style="fill:${C.orange}"/><circle cx="82" cy="140" r="14" style="fill:${C.orange}"/>${T(70, 172, '1968ねん', 'tx-s')}
      ${A('M120 100H160')}${apple(210, 80, 0.8, '#c96a4e')}<path d="M246 60L276 120" style="stroke:${C.red};stroke-width:4"/>${A('M270 108L278 124')}${T(220, 140, 'ねだんが さがる', 'tx-s')}${cap('となりの くだものが ふえた')}`,
  };
  F['aplh-war'] = {
    alt: '1939ねんに かけあわせ。せんそうちゅう はたけは むぎや じゃがいもに なったが、きは かくれて まもられた',
    svg: `${yearTag(60, 40, '1939ねん')}${tree(70, 170, 0.8, { leaves: '#7bb07a' })}<path d="M140 150h140" style="stroke:${C.brown};stroke-width:3"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${150 + i * 22} 150V120" style="stroke:#c9a64a;stroke-width:3"/><ellipse cx="${150 + i * 22}" cy="116" rx="3" ry="8" style="fill:#e5b844"/>`).join('')}
      ${T(210, 100, 'むぎの はたけ', 'tx-s')}${T(70, 186, '', 'tx-s')}${cap('せんそうを こえた き')}`,
  };
  F['aplh-1962'] = {
    alt: '1962ねん、ふじさきまちと ふじさんから「ふじ」と なづけた',
    svg: `${yearTag(60, 40, '1962ねん')}<path d="M190 120L240 50L290 120Z" style="fill:#9aa5a9"/><path d="M226 70L240 50L254 70L246 66L240 74L234 66Z" style="fill:#ffffff"/>${T(240, 140, 'ふじさん', 'tx-s')}
      ${apple(110, 104, 1.2, RED, { label: 'ふじ' })}${T(110, 160, 'ふじさきまち', 'tx-s')}${cap('「ふじ」と なづける')}`,
  };
  F['aplh-share'] = {
    alt: 'にほんの りんごに しめる ふじの わりあい。1977ねん やく 2わり、1987ねん やく 4わり、1999ねん 5わり',
    svg: `${[['1977', 40], ['1987', 80], ['1999', 100]].map(([y, h], i) => `<rect x="${70 + i * 80}" y="${150 - h}" width="44" height="${h}" rx="4" style="fill:${RED}"/>${T(92 + i * 80, 168, y + 'ねん', 'tx-s')}${T(92 + i * 80, 142 - h, ['2わり', '4わり', '5わり'][i], 'tx-s')}`).join('')}
      ${cap('ふじが ふえて いった')}`,
  };
  F['aplh-world'] = {
    alt: '2001ねん、ちゅうごくでも たくさん つくられ せかいいちの ひんしゅに。ちゅうごくの やく 6わり、かんこくの やく 7わり',
    svg: `${yearTag(60, 40, '2001ねん')}${star(60, 80, 14)}<circle cx="190" cy="96" r="60" style="fill:#cde2e8"/><path d="M160 70Q190 50 220 76Q230 110 196 130Q166 120 160 70Z" style="fill:#a9cf9a"/>
      ${apple(196, 94, 0.6)}${T(286, 70, 'ちゅうごく', 'tx-s')}${T(286, 88, '6わり', 'tx-s')}${T(286, 120, 'かんこく', 'tx-s')}${T(286, 138, '7わり', 'tx-s')}${cap('せかいいちの ひんしゅ')}`,
  };
  F['aplh-table'] = {
    alt: 'ねんぴょう。1875 なえぎ、1905 ふくろかけ、1939 かけあわせ、1962 ふじ、2001 せかいいち',
    svg: `<path d="M24 96H296" style="stroke:${C.gray};stroke-width:3"/>${[['1875', 'なえぎ'], ['1905', 'ふくろ'], ['1939', 'かけあわせ'], ['1962', 'ふじ'], ['2001', 'せかいいち']].map(([y, s], i) => `<circle cx="${40 + i * 60}" cy="96" r="7" style="fill:${RED}"/>${T(40 + i * 60, 78, y, 'tx-s')}${T(40 + i * 60, 124, s, 'tx-s')}`).join('')}
      ${cap('すこしずつ いまの かたちに')}`,
  };
  F['aplh-look'] = {
    alt: 'うりばで ふじと ほかの ひんしゅの かずを くらべる。となりの バナナや みかんも みる',
    svg: `<rect x="20" y="100" width="280" height="14" rx="4" style="fill:${C.brown}"/>${[0, 1, 2, 3].map(i => apple(40 + i * 28, 86, 0.45)).join('')}${T(82, 136, 'ふじ', 'tx-s')}${apple(170, 86, 0.45, '#b8323a')}${T(170, 136, 'こうぎょく', 'tx-s')}
      ${banana(236, 86, 0.6)}<circle cx="282" cy="88" r="12" style="fill:${C.orange}"/>${T(258, 136, 'となり', 'tx-s')}${cap('うりばで かぞえよう')}`,
  };

  // ---------- ことば（aplw-） ----------
  F['apple-words'] = {
    alt: '「りうこう」から「りんご」へ。えいごでは アップル',
    svg: `${T(70, 70, 'りうこう', 'tx-b')}${A('M118 64H146')}${T(210, 70, 'りんご', 'tx-b')}${apple(210, 124, 0.8)}${T(70, 130, 'アップル', 'tx')}${cap('りんごの ことば')}`,
  };
  F['aplw-reading'] = {
    alt: '934ねんごろの じしょでは「りうこう」。そこから「りんきん」「りんご」へ',
    svg: `${book(20, 40, 70, 90)}${T(55, 150, '934ねんごろ', 'tx-s')}${chip(140, 84, 'りうこう', C.pale, 32)}${A('M176 84H190')}${chip(222, 70, 'りんきん', C.pale, 30)}${chip(278, 110, 'りんご', '#f6d3cc', 30)}${A('M246 88L258 98')}${cap('よみが かわった')}`,
  };
  F['aplw-variants'] = {
    alt: 'りんごの ほかの よみ。りむき、りんき',
    svg: `${apple(70, 96, 1.2)}${chip(170, 70, 'りむき', C.pale, 30)}${chip(250, 70, 'りんき', C.pale, 30)}${chip(210, 130, 'りんきん', C.pale, 32)}${cap('いろいろな よみかた')}`,
  };
  F['aplw-1478'] = {
    alt: '1478ねんの きゅうちゅうの にっきに「りんこ」が とどいたと かいて ある',
    svg: `${yearTag(70, 40, '1478ねん')}<rect x="40" y="62" width="160" height="96" rx="4" style="fill:#f4ecdc;stroke:${C.brown};stroke-width:2"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${180 - i * 26} 74V146" style="stroke:${C.brown};stroke-width:2;opacity:.5"/>`).join('')}${T(120, 116, 'りんこ', 'tx-b')}
      ${apple(254, 110, 0.7, '#d98a5a')}${cap('むかしの にっき')}`,
  };
  F['aplw-season'] = {
    alt: 'りんごの みは あき、りんごの はなは はる、あおりんごは なつの きご',
    svg: `${flower(60, 80, 1.8)}${T(60, 136, 'はな＝はる', 'tx-s')}${apple(160, 84, 0.9, GRN)}${T(160, 136, 'あおりんご＝なつ', 'tx-s')}${apple(260, 84, 0.9)}${T(260, 136, 'み＝あき', 'tx-s')}${cap('はいくの きせつ')}`,
  };
  F['aplw-ao'] = {
    alt: 'みどりの りんごを「あおりんご」と よぶ。あおしんごうも みどり',
    svg: `${apple(90, 96, 1.4, GRN)}${T(90, 160, 'あおりんご', 'tx')}<rect x="190" y="70" width="100" height="40" rx="20" style="fill:#5f686b"/><circle cx="210" cy="90" r="12" style="fill:${C.green}"/><circle cx="240" cy="90" r="12" style="fill:#8a8a7a"/><circle cx="270" cy="90" r="12" style="fill:#8a6a6a"/>${T(240, 160, 'あおしんごう', 'tx')}
      ${cap('みどりを「あお」と よぶ')}`,
  };
  F['aplw-aeppel'] = {
    alt: 'むかしの えいごの アッペルは、りんごだけでなく くだもの ぜんぶを さした',
    svg: `${T(160, 40, 'アッペル', 'tx-b')}<ellipse cx="160" cy="112" rx="130" ry="50" style="fill:#f6e3df"/>${apple(90, 110, 0.6)}<circle cx="140" cy="116" r="14" style="fill:${C.orange}"/>${banana(200, 110, 0.5)}<circle cx="250" cy="112" r="10" style="fill:${C.purple}"/><circle cx="262" cy="120" r="10" style="fill:${C.purple}"/>
      ${cap('くだもの ぜんぶ')}`,
  };
  F['aplw-paradise'] = {
    alt: 'ナツメヤシは「ゆびの りんご」、バナナは「らくえんの りんご」と よばれた',
    svg: `${[0, 1, 2].map(i => `<ellipse cx="${60 + i * 18}" cy="90" rx="8" ry="18" style="fill:#8a5a34"/>`).join('')}${T(78, 140, 'ゆびの りんご', 'tx-s')}${T(78, 158, '（ナツメヤシ）', 'tx-s')}
      ${banana(236, 90, 1.2)}${T(236, 140, 'らくえんの りんご', 'tx-s')}${T(236, 158, '（バナナ）', 'tx-s')}${cap('ほかの くだものも りんご')}`,
  };
  F['aplw-other'] = {
    alt: 'トマトは「あいの りんご」、いちごの がくめいは パイナップルに にた ことから',
    svg: `<circle cx="80" cy="90" r="34" style="fill:#d9453a"/><path d="M66 60l14 8l14 -8l-6 12l10 4l-18 0l-6 8l-4 -8z" style="fill:${C.green}"/>${T(80, 146, 'あいの りんご', 'tx-s')}
      ${sb(216, 100, 1.1)}${A('M250 100H264')}<ellipse cx="290" cy="104" rx="16" ry="24" style="fill:${C.yellow}"/><path d="M290 80l-8 -14M290 80v-16M290 80l8 -14" style="stroke:${C.green};stroke-width:4"/>${T(250, 146, 'いちご→パイナップル', 'tx-s')}
      ${cap('しって いる ものに たとえる')}`,
  };
  F['aplw-eye'] = {
    alt: 'めの りんご は いちばん たいせつな もの。ひとみを まるい たまと かんがえた',
    svg: `<ellipse cx="120" cy="92" rx="70" ry="38" style="fill:#ffffff;stroke:${C.hair};stroke-width:3"/><circle cx="120" cy="92" r="26" style="fill:#6a5040"/><circle cx="120" cy="92" r="12" style="fill:#222"/>
      ${L('M146 92H210', 'thin')}${T(216, 86, 'ひとみ', 'tx', 'start')}${T(216, 106, '＝まるい たま', 'tx-s', 'start')}${cap('いちばん たいせつな もの')}`,
  };
  F['aplw-fuji'] = {
    alt: 'ひんしゅの なまえ ふじは、ふじさきまちの ふじ と ふじさんから',
    svg: `${pin(70, 110)}${T(70, 134, 'ふじさきまち', 'tx-s')}${T(140, 90, '＋', 'tx-b')}<path d="M180 120L220 60L260 120Z" style="fill:#9aa5a9"/><path d="M208 78L220 60L232 78L226 74L220 82L214 74Z" style="fill:#ffffff"/>${T(220, 140, 'ふじさん', 'tx-s')}
      ${A('M262 96H276')}${apple(294, 96, 0.4)}${cap('「ふじ」の なまえ')}`,
  };
  F['aplw-look'] = {
    alt: 'ジュースの はこの アップル の じを さがす。パイナップルの えいごにも ある？',
    svg: `<rect x="40" y="40" width="80" height="120" rx="6" style="fill:#f4e2a6;stroke:${C.gray};stroke-width:2"/>${apple(80, 86, 0.6)}${T(80, 134, 'アップル', 'tx-s')}
      <rect x="190" y="70" width="90" height="90" rx="6" style="fill:#e3e7e8;stroke:${C.gray};stroke-width:2"/><ellipse cx="235" cy="70" rx="45" ry="8" style="fill:#eef1f2;stroke:${C.gray}"/>${T(235, 112, 'パイン', 'tx-s')}${T(235, 132, 'アップル？', 'tx-s')}${cap('ことばを さがそう')}`,
  };
})();
