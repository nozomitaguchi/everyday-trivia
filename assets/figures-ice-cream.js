// アイスクリームの絵（接頭辞 icr-：きほんは icr-、しくみ icr-sf-、つくりかた icr-mk-、しるし icr-lb-、れきし icr-hi-、ことば icr-wd-）。部品は figures-kit2.js。
// 色の約束：バニラアイス＝うすい クリームいろ、いちご＝ももいろ、こおり・つめたい＝みずいろ・あお、あぶらの つぶ＝きいろ、
// くうきの あわ＝しろい まる（はいいろの ふち）、しお＝しろい しかく、ねつ＝あか、ミルク＝しろと みずいろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, drop, dot, star, ng, ok, sun, chip, bar, say, flow, clock } = window.AHA_KIT2;
  const VAN = '#f6ecc8', VANS = '#d9c690', STR = '#e3aab2', CHO = '#6b4a35', ICE = '#e3f1f6', ICEL = '#8fb8d0';
  // カップの アイス
  const cupI = (x, y, s = 1, fill = VAN, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-34 -10H34L26 30H-26Z" style="fill:${o.cup || '#ffffff'};stroke:${C.gray};stroke-width:2"/>
      ${o.lid ? `<rect x="-38" y="-18" width="76" height="10" rx="3" style="fill:${o.lid}"/>` : `<path d="M-32 -10Q-30 -30 -10 -28Q0 -40 12 -28Q32 -30 32 -10Z" style="fill:${fill};stroke:${VANS};stroke-width:1.5"/>`}
      ${o.label ? T(0, 14, o.label, 'tx-s') : ''}</g>`;
  // コーン
  const cone = (x, y, s = 1, fill = VAN) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-20 0L0 52L20 0Z" style="fill:#e2b46e;stroke:#b98d3e;stroke-width:1.5"/><path d="M-14 10L8 30M-6 2L14 18M14 6L-8 30" style="stroke:#b98d3e;stroke-width:1"/>
      <circle cx="0" cy="-10" r="22" style="fill:${fill};stroke:${VANS};stroke-width:1.5"/></g>`;
  // アイスキャンディー
  const pop = (x, y, s = 1, fill = C.orange) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="30" width="8" height="26" rx="3" style="fill:#e2c79a"/><rect x="-18" y="-30" width="36" height="64" rx="14" style="fill:${fill}"/></g>`;
  // ぎゅうにゅうパック
  const milk = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16 -20L-10 -32H10L16 -20V30H-16Z" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="-16" y="0" width="32" height="14" style="fill:${C.waterL}"/></g>`;
  const sugar = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20 12L0 -12L20 12Z" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>${[[-8, 6], [0, -2], [8, 6]].map(([a, b]) => `<rect x="${a - 2}" y="${b - 2}" width="4" height="4" style="fill:${C.grayL};stroke:${C.gray};stroke-width:.6"/>`).join('')}</g>`;
  const salt = (x, y, n = 8, w = 40) => [...Array(n)].map((_, i) => `<rect x="${x + ((i * 17) % w)}" y="${y + ((i * 11) % 18)}" width="5" height="5" style="fill:#ffffff;stroke:${C.gray};stroke-width:.7"/>`).join('');
  // こおりの けっしょう（ろっかく）
  const hex = (x, y, r = 6, fill = ICE) => `<path d="M${x - r} ${y}L${x - r / 2} ${y - r * 0.87}L${x + r / 2} ${y - r * 0.87}L${x + r} ${y}L${x + r / 2} ${y + r * 0.87}L${x - r / 2} ${y + r * 0.87}Z" style="fill:${fill};stroke:${ICEL};stroke-width:1"/>`;
  const bub = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#ffffff;stroke:${C.gray};stroke-width:1"/>`;
  const fatd = (x, y, r = 3) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.yellow}"/>`;
  const iceCube = (x, y, w = 40) => `<rect x="${x}" y="${y}" width="${w}" height="${w}" rx="6" style="fill:${ICE};stroke:${ICEL};stroke-width:2"/><path d="M${x + 6} ${y + 8}l10 -2" style="stroke:#ffffff;stroke-width:3;stroke-linecap:round"/>`;
  const thermo = (x, y, h = 80, lvl = 0.3, col = C.blue) => `<rect x="${x - 6}" y="${y - h}" width="12" height="${h}" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/><rect x="${x - 3}" y="${y - h * lvl}" width="6" height="${h * lvl}" style="fill:${col}"/><circle cx="${x}" cy="${y + 6}" r="10" style="fill:${col};stroke:${C.gray};stroke-width:1.5"/>`;
  const tank = (x, y, w = 90, h = 80, fill = VAN) => `<path d="M${x} ${y}h${w}v${h - 16}q0 16 -16 16h${-(w - 32)}q-16 0 -16 -16z" style="fill:#dfe5e7;stroke:${C.gray};stroke-width:2"/><path d="M${x + 6} ${y + h * 0.4}h${w - 12}v${h * 0.6 - 18}q0 12 -12 12h${-(w - 36)}q-12 0 -12 -12z" style="fill:${fill}"/>`;
  const label = (x, y, w, h, lines) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>${lines.map((s, i) => T(x + 10, y + 20 + i * 18, s, i === 0 ? 'tx' : 'tx-s', 'start')).join('')}`;
  const snow = (x, y, r = 6) => `<path d="M${x - r} ${y}H${x + r}M${x} ${y - r}V${y + r}M${x - r * 0.7} ${y - r * 0.7}L${x + r * 0.7} ${y + r * 0.7}M${x + r * 0.7} ${y - r * 0.7}L${x - r * 0.7} ${y + r * 0.7}" style="stroke:${C.blue};stroke-width:1.8;stroke-linecap:round"/>`;
  // れいとうこ
  const freezer = (x, y, w = 90, h = 110) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="${x + 8}" y="${y + 8}" width="${w - 16}" height="${h - 16}" rx="4" style="fill:${ICE}"/>`;
  // ておけ フリーザー（おけ＋つつ）
  const tub = (x, y, s = 1, crank = false) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-50 -30H50L42 40H-42Z" style="fill:${C.brown};stroke:#7a5636;stroke-width:2"/>
      ${[-30, -10, 10, 30].map(k => `<path d="M${k} -30L${k * 0.85} 40" style="stroke:#7a5636;stroke-width:1"/>`).join('')}
      <rect x="-18" y="-46" width="36" height="70" rx="4" style="fill:#c9cfd2;stroke:${C.gray};stroke-width:2"/>
      ${[[-36, -20], [-30, 0], [28, -16], [34, 6], [-34, 20], [30, 24]].map(([a, b]) => hex(a, b, 6)).join('')}${salt(-40, -26, 5, 14)}${salt(22, -26, 5, 14)}
      ${crank ? `<path d="M0 -46V-62H30V-50" style="fill:none;stroke:#5b4636;stroke-width:5;stroke-linecap:round"/>` : ''}</g>`;

  // ================= きほん（icr-） =================
  F['ice-cream-basics'] = {
    alt: 'カップの アイスと コーンの アイスと アイスキャンディー',
    svg: `${cupI(80, 110, 1.5)}${cone(170, 90, 1.4, STR)}${pop(250, 92, 1.1, C.orange)}
      ${cap('ミルクと さとうを こおらせた おかし')}`,
  };
  F['icr-ingredients'] = {
    alt: 'おもな ざいりょうは ぎゅうにゅう・クリームなどの ミルクと、さとう',
    svg: `${milk(60, 90, 1.4)}${T(60, 150, 'ミルク', 'tx-s')}${T(110, 96, '＋', 'tx-b')}${sugar(160, 92, 1.6)}${T(160, 150, 'さとう', 'tx-s')}${A('M196 92H220')}${cupI(264, 100, 1.2)}
      ${cap('ミルクと さとうが もと')}`,
  };
  F['icr-stabilizer'] = {
    alt: 'かたちを たもつ あんていざいと、あぶらと みずを まぜる にゅうかざいが すこし はいる',
    svg: `${box(20, 40, 130, 110, '#f4f1e6')}${T(85, 66, 'あんていざい', 'tx')}<path d="M50 120q35 -40 70 0" style="fill:none;stroke:${C.green};stroke-width:4"/>${T(85, 140, 'かたちを たもつ', 'tx-s')}
      ${box(170, 40, 130, 110, '#f4f1e6')}${T(235, 66, 'にゅうかざい', 'tx')}${fatd(210, 104, 7)}${drop(258, 106, 1.6)}<path d="M218 104H248" style="stroke:${C.gray};stroke-width:2;stroke-dasharray:3 2"/>${T(235, 140, 'あぶらと みずを まぜる', 'tx-s')}
      ${cap('すこしだけ はいる もの')}`,
  };
  const four = [['アイスクリーム', 15, 8], ['アイスミルク', 10, 3], ['ラクトアイス', 3, 0]];
  F['icr-four'] = {
    alt: 'にゅうこけいぶん 15パーセントいじょう（にゅうしぼうぶん 8パーセントいじょう）は アイスクリーム、10パーセントいじょうは アイスミルク、3パーセントいじょうは ラクトアイス',
    svg: `${four.map(([n, a, b], i) => `${T(108, 54 + i * 44, n, 'tx-s', 'end')}<rect x="116" y="${40 + i * 44}" width="150" height="22" rx="5" style="fill:${C.grayL};stroke:${C.gray}"/><rect x="116" y="${40 + i * 44}" width="${a * 8}" height="22" rx="5" style="fill:${C.waterL};stroke:${ICEL}"/>${b ? `<rect x="116" y="${40 + i * 44}" width="${b * 8}" height="22" rx="5" style="fill:${C.yellow}"/>` : ''}${T(274, 56 + i * 44, a + '％', 'tx-s', 'start')}`).join('')}
      ${fatd(124, 178, 5)}${T(134, 182, 'にゅうしぼう', 'tx-s', 'start')}<rect x="210" y="173" width="10" height="10" style="fill:${C.waterL};stroke:${ICEL}"/>${T(226, 182, 'にゅうこけいぶん', 'tx-s', 'start')}`,
  };
  F['icr-hyoka'] = {
    alt: 'ミルクが ほとんど はいって いない かじゅうの アイスキャンディーや かきごおりは「ひょうか」',
    svg: `${pop(80, 92, 1.3, C.orange)}<path d="M180 150h90l-10 -30h-70z" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M186 120q40 -60 78 0z" style="fill:${STR}"/>
      ${T(80, 176, 'アイスキャンディー', 'tx-s')}${T(225, 176, 'かきごおり', 'tx-s')}
      ${cap('ミルクが ほとんど ない＝ひょうか', 196)}`,
  };
  const inside = (x, y, w, h, n = 14) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:${VAN};stroke:${VANS};stroke-width:2"/>
      ${[...Array(n)].map((_, i) => hex(x + 12 + ((i * 37) % (w - 24)), y + 12 + ((i * 23) % (h - 24)), 5)).join('')}
      ${[...Array(n)].map((_, i) => bub(x + 18 + ((i * 29) % (w - 30)), y + 16 + ((i * 41) % (h - 30)), 4)).join('')}
      ${[...Array(n)].map((_, i) => fatd(x + 10 + ((i * 53) % (w - 20)), y + 10 + ((i * 31) % (h - 20)), 2.5)).join('')}`;
  F['icr-inside'] = {
    alt: 'かくだいすると、こまかい こおりの けっしょう・あぶらの つぶ・くうきの あわが むらなく ちらばって いる',
    svg: `${cupI(56, 110, 1.1)}<circle cx="70" cy="80" r="14" style="fill:none;stroke:${C.gray};stroke-width:2"/>${L('M84 76L150 48')}${L('M84 86L150 150')}
      ${inside(150, 40, 150, 112, 12)}
      ${hex(170, 170, 5)}${T(180, 174, 'こおり', 'tx-s', 'start')}${bub(226, 170, 4)}${T(234, 174, 'あわ', 'tx-s', 'start')}${fatd(268, 170, 3)}${T(274, 174, 'あぶら', 'tx-s', 'start')}
      ${cap('つぶと あわが まざって いる', 194)}`,
  };
  F['icr-overrun'] = {
    alt: 'ミックス 1リットルに くうき 1リットルを ふくませて 2リットルに すると オーバーラン 100パーセント',
    svg: `<rect x="30" y="80" width="60" height="70" style="fill:${VAN};stroke:${VANS};stroke-width:2"/>${T(60, 170, 'ミックス 1L', 'tx-s')}${T(110, 120, '＋', 'tx-b')}
      <rect x="130" y="80" width="60" height="70" style="fill:#ffffff;stroke:${C.gray};stroke-width:2;stroke-dasharray:4 3"/>${[0, 1, 2, 3, 4].map(i => bub(146 + (i % 3) * 14, 96 + i * 10, 5)).join('')}${T(160, 170, 'くうき 1L', 'tx-s')}${A('M200 116H220')}
      <rect x="230" y="40" width="64" height="110" style="fill:${VAN};stroke:${VANS};stroke-width:2"/>${[...Array(10)].map((_, i) => bub(242 + (i % 3) * 18, 54 + i * 9, 4)).join('')}${T(262, 170, '2L', 'tx-s')}
      ${cap('くうき 100％の アイス')}`,
  };
  F['icr-temp'] = {
    alt: 'アイスクリームの たべごろは マイナス8〜14ど。ほぞんは マイナス18ど いか。ソフトクリームは マイナス5〜7ど',
    svg: `${L('M60 30V170')}${[[-5, 'ソフト −5〜7ど'], [-11, 'たべごろ −8〜14ど'], [-18, 'ほぞん −18ど いか']].map(([t, s], i) => `<circle cx="60" cy="${30 - t * 7}" r="6" style="fill:${[STR, VAN, C.blue][i]};stroke:${C.gray}"/>${T(78, 35 - t * 7, s, 'tx', 'start')}`).join('')}
      ${cupI(270, 120, 0.9)}
      ${cap('おんどで かたさが かわる')}`,
  };
  F['icr-30c'] = {
    alt: 'アイスが いちばん おいしいと おもう きおんは「30どくらい」が 33.6パーセントで いちばん おおい',
    svg: `${sun(60, 60, 20)}${T(60, 120, '30ど くらい', 'tx')}
      ${bar(160, 50, 140 * 0.336 / 0.336 * 0.8, 24, C.orange, '', '')}${T(170, 44, '30ど くらい 33.6％', 'tx-s', 'start')}
      ${bar(160, 100, 112 * 0.246 / 0.336, 24, C.yellow, '', '')}${T(170, 94, '25ど くらい 24.6％', 'tx-s', 'start')}
      ${cap('あつい ひの アイスは おいしい')}`,
  };
  F['icr-kiin'] = {
    alt: 'つめたい アイスを いそいで たべると、あたまが キーンと する ことが ある',
    svg: `${face(120, 100, 2.2, { eyes: 'closed', mouth: 'flat' })}<path d="M86 50l-10 -14M100 44l-4 -16M140 44l4 -16M154 50l10 -14" style="stroke:${C.red};stroke-width:3;stroke-linecap:round"/>
      ${cone(236, 90, 1.2)}${T(120, 30, 'キーン', 'tx-b')}
      ${cap('いそぐと あたまが キーン')}`,
  };
  F['icr-label-choc'] = {
    alt: 'アイスの「しゅるいべつ」も チョコの「めいしょう」も、なかみの りょうで なまえが きまる',
    svg: `${label(20, 50, 130, 80, ['しゅるいべつ', 'ラクトアイス'])}${label(170, 50, 130, 80, ['めいしょう', 'じゅんチョコレート'])}
      ${T(85, 150, 'アイス', 'tx-s')}${T(235, 150, 'チョコ', 'tx-s')}
      ${cap('なかみの りょうで なまえが きまる')}`,
  };
  F['icr-look'] = {
    alt: 'バニラの カップ、モナカ、アイスキャンディーで「しゅるいべつ」を くらべる',
    svg: `${cupI(60, 90, 1.1, VAN, { lid: '#c9cfd2' })}<rect x="118" y="66" width="80" height="50" rx="6" style="fill:#c8955a"/>${[0, 1, 2].map(i => `<path d="M${128 + i * 24} 70v42" style="stroke:#a87440;stroke-width:2"/>`).join('')}${pop(260, 80, 0.9)}
      ${T(60, 150, '？', 'tx-b')}${T(158, 150, '？', 'tx-b')}${T(260, 150, '？', 'tx-b')}
      ${cap('しゅるいべつは どれ？')}`,
  };
  F['icr-look-choc'] = {
    alt: 'アイスの「しゅるいべつ」と チョコの「めいしょう」を ならべて くらべる',
    svg: `${cupI(80, 100, 1.4, VAN, { lid: '#c9cfd2' })}${T(80, 118, 'しゅるいべつ', 'tx-s')}
      <rect x="180" y="64" width="110" height="70" rx="6" style="fill:${CHO}"/><rect x="190" y="76" width="90" height="26" rx="4" style="fill:#ffffff"/>${T(235, 94, 'めいしょう', 'tx-s')}
      ${cap('アイスと チョコの うらを くらべる')}`,
  };

  // ================= しくみ（icr-sf-） =================
  F['ice-cream-soft'] = {
    alt: 'かちかちの こおりには スプーンが はいらないが、アイスには すっと はいる',
    svg: `${iceCube(30, 80, 70)}<path d="M74 40L60 84" style="stroke:${C.gray};stroke-width:6;stroke-linecap:round"/>${ng(100, 60, 12)}
      ${cupI(220, 120, 1.6)}<path d="M236 50L222 92" style="stroke:${C.gray};stroke-width:6;stroke-linecap:round"/>${ok(262, 60, 12)}
      ${cap('こおりは かちかち、アイスは すっ')}`,
  };
  F['icr-sf-ice'] = {
    alt: 'せいひょうざらの こおりは、みずが ぜんたい ひとつながりの かたまりに なった もの',
    svg: `<rect x="40" y="70" width="240" height="70" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${[0, 1, 2, 3, 4].map(i => iceCube(50 + i * 46, 78, 40)).join('')}
      ${cap('ひとつながりの かちかちの かたまり')}`,
  };
  F['icr-sf-churn'] = {
    alt: 'くうきを いれながら はやく かきまぜ、いそいで ひやして はんぶん こおらせると、こおりの けっしょうが こまかく なる',
    svg: `${tank(30, 60, 120, 100, VAN)}<path d="M90 40V140M66 130h48" style="stroke:${C.gray};stroke-width:5;stroke-linecap:round"/><path d="M60 110q30 -18 60 0" class="arw"/>
      ${snow(30, 50)}${snow(150, 50)}${A('M160 110H186')}
      <circle cx="244" cy="110" r="50" style="fill:${VAN};stroke:${VANS};stroke-width:2"/>${[...Array(16)].map((_, i) => hex(214 + ((i * 13) % 60), 82 + ((i * 17) % 56), 3.5)).join('')}
      ${cap('まぜながら ひやすと つぶが こまかい')}`,
  };
  F['icr-sf-bubble'] = {
    alt: 'くうきの あわと あぶらの つぶが まざって いるので、つめたさが つたわりにくく、やわらかい',
    svg: `${inside(30, 40, 170, 120, 16)}${A('M222 100H206')}${T(268, 90, 'つめたさが', 'tx-s')}${T(268, 108, 'つたわりにくい', 'tx-s')}
      ${cap('あわと あぶらで やわらかい')}`,
  };
  F['icr-sf-bread'] = {
    alt: 'くうきの あわで やわらかく するのは、パンの なかの ちいさな あなと おなじ かんがえかた',
    svg: `${inside(20, 50, 120, 90, 10)}${T(80, 160, 'アイス', 'tx-s')}${T(160, 100, '＝', 'tx-b')}
      <path d="M190 140V80q0 -30 50 -30t50 30v60z" style="fill:#e8c48a;stroke:#b98d3e;stroke-width:2"/><path d="M200 140V84q0 -22 40 -22t40 22v56z" style="fill:#f6e6c0"/>${[[214, 90], [236, 100], [258, 88], [226, 120], [262, 122], [244, 80]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3.5" style="fill:#e6cc96"/>`).join('')}${T(240, 160, 'パン', 'tx-s')}
      ${cap('あわで やわらかく する')}`,
  };
  F['icr-sf-sugar'] = {
    alt: 'みずに さとうや しおが とけると、こおる おんどが 0どより さがる。マイナスでも こおらない みずが のこる',
    svg: `${drop(60, 90, 4)}${T(60, 150, 'みず 0どで こおる', 'tx-s')}
      <path d="M190 60h80v90h-80z" style="fill:${C.waterL};stroke:${ICEL};stroke-width:2"/>${[[204, 80], [230, 96], [252, 76], [214, 120], [244, 128]].map(([x, y]) => `<rect x="${x}" y="${y}" width="6" height="6" style="fill:#ffffff;stroke:${C.gray}"/>`).join('')}${T(230, 170, 'さとう いり 0どより ひくい', 'tx-s')}
      ${cap('とけて いると こおりにくい')}`,
  };
  F['icr-sf-gum'] = {
    alt: 'あんていざいは したざわりを なめらかに し、かたちを くずれにくく する。にゅうかざいは あぶらと みずを むらなく まぜる',
    svg: `${cupI(80, 120, 1.5)}${T(80, 52, 'かたちが くずれにくい', 'tx-s')}
      ${fatd(200, 90, 8)}${drop(250, 92, 2)}<path d="M212 90H238" style="stroke:${C.green};stroke-width:3"/>${T(225, 140, 'あぶらと みずを まぜる', 'tx-s')}
      ${cap('あんていざいと にゅうかざい')}`,
  };
  F['icr-sf-soft'] = {
    alt: 'ソフトクリームは マイナス5〜7ど、ジェラートは くうき 20〜40パーセントで マイナス8〜10ど、アイスクリームは マイナス8〜14ど',
    svg: `<g transform="translate(60 90)"><path d="M-20 10L0 62L20 10Z" style="fill:#e2b46e"/><path d="M-24 10q24 -10 48 0q-4 -16 -22 -18q14 -10 -2 -24q-16 14 -2 24q-18 2 -22 18z" style="fill:${VAN};stroke:${VANS}"/></g>
      ${cupI(160, 120, 1.1, STR)}${cupI(260, 120, 1.1)}
      ${T(60, 40, 'ソフト', 'tx-s')}${T(60, 172, '−5〜7ど', 'tx-s')}${T(160, 64, 'ジェラート', 'tx-s')}${T(160, 172, '−8〜10ど', 'tx-s')}${T(260, 64, 'アイスクリーム', 'tx-s')}${T(260, 172, '−8〜14ど', 'tx-s')}
      ${cap('おんどと くうきが ちがう', 194)}`,
  };
  F['icr-sf-grow'] = {
    alt: 'れいとうこの とびらの あけしめで おんどが あがったり さがったり すると、こおりの けっしょうが おおきく なって ざらざらに',
    svg: `${freezer(20, 40, 80, 110)}<path d="M100 40l20 14v100l-20 -4" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>
      <circle cx="170" cy="96" r="34" style="fill:${VAN};stroke:${VANS}"/>${[...Array(10)].map((_, i) => hex(150 + ((i * 13) % 40), 80 + ((i * 17) % 34), 3)).join('')}${A('M210 96H226')}
      <circle cx="264" cy="96" r="34" style="fill:${VAN};stroke:${VANS}"/>${[[250, 84], [276, 88], [258, 110], [282, 108]].map(([x, y]) => hex(x, y, 9)).join('')}
      ${T(170, 150, 'こまかい', 'tx-s')}${T(264, 150, 'おおきい', 'tx-s')}
      ${cap('あけしめで つぶが そだつ')}`,
  };
  F['icr-sf-refreeze'] = {
    alt: 'とけかけた アイスを また こおらせると、こおりの けっしょうが おおきく なって じゃりじゃりに なる',
    svg: `${cupI(60, 110, 1.2)}<path d="M28 100q10 20 0 40M90 100q-6 20 4 36" style="fill:none;stroke:${VANS};stroke-width:4;stroke-linecap:round"/>${sun(40, 40, 12)}${A('M110 110H136')}
      ${freezer(146, 60, 60, 80)}${A('M214 110H234')}
      ${cupI(270, 110, 1.1)}${[[256, 92], [276, 96], [288, 88]].map(([x, y]) => hex(x, y, 7)).join('')}${T(270, 156, 'じゃりじゃり', 'tx-s')}
      ${cap('とけて また こおると じゃりじゃり')}`,
  };
  F['icr-sf-look'] = {
    alt: 'れいとうこから だした ばかりの アイスと こおりに、スプーンを そっと あてて くらべる',
    svg: `${cupI(90, 120, 1.4)}<path d="M104 52L92 96" style="stroke:${C.gray};stroke-width:6;stroke-linecap:round"/>
      ${iceCube(200, 90, 60)}<path d="M240 52L232 88" style="stroke:${C.gray};stroke-width:6;stroke-linecap:round"/>
      ${T(160, 40, 'どっちが はいる？', 'tx')}
      ${cap('スプーンを そっと あてて くらべる')}`,
  };
  F['icr-sf-look-ice'] = {
    alt: 'アイスの あわと、こおりの しろい ところの あわを みくらべる',
    svg: `${inside(30, 50, 120, 100, 8)}<rect x="180" y="50" width="110" height="100" rx="10" style="fill:${ICE};stroke:${ICEL};stroke-width:2"/><ellipse cx="235" cy="100" rx="30" ry="26" style="fill:#ffffff"/>${[[226, 92], [244, 100], [232, 110]].map(([x, y]) => bub(x, y, 3)).join('')}
      ${T(90, 170, 'アイス', 'tx-s')}${T(235, 170, 'こおり', 'tx-s')}
      ${cap('あわは どっちが おおい？', 194)}`,
  };

  // ================= つくりかた（icr-mk-） =================
  F['ice-cream-making'] = {
    alt: 'ざいりょうを まぜて ひやし、くうきを いれて はんぶん こおらせ、カップに つめて かためる',
    svg: `${flow(['まぜる', 'ひやす', 'こおらす', 'かためる'], 70, 44, 77, 30, ['#f6d9c8', '#e3f1f6', '#f6ecc8', '#cde2e8'])}
      ${milk(44, 130, 0.8)}${thermo(121, 150, 40, 0.3)}${tank(178, 110, 50, 40)}${cupI(275, 130, 0.8)}
      ${cap('12の こうていで できる')}`,
  };
  F['icr-mk-weigh'] = {
    alt: 'ぎゅうにゅう・クリーム・さとう・あぶらを つくりかたどおりに はかる',
    svg: `<rect x="100" y="120" width="120" height="16" rx="4" style="fill:${C.gray}"/><rect x="140" y="136" width="40" height="20" style="fill:${C.gray}"/><rect x="146" y="140" width="28" height="12" style="fill:#ffffff"/>
      ${milk(130, 90, 0.9)}${sugar(190, 104, 1.1)}${T(260, 90, 'はかる', 'tx')}
      ${cap('つくりかたどおりに はかる')}`,
  };
  F['icr-mk-mix'] = {
    alt: '30〜70どに あたためながら とかして まぜ、アイスクリームミックスに する',
    svg: `${tank(80, 60, 130, 100, VAN)}<path d="M145 30V140M120 130h50" style="stroke:${C.gray};stroke-width:5;stroke-linecap:round"/>
      ${[100, 145, 190].map(x => `<path d="M${x} 186q-6 -6 0 -12q6 -6 0 -12" style="fill:none;stroke:${C.red};stroke-width:3"/>`).join('')}
      ${thermo(262, 140, 90, 0.6, C.red)}${T(262, 30, '30〜70ど', 'tx-s')}
      ${T(145, 50, 'ミックス', 'tx-s')}`,
  };
  F['icr-mk-filter'] = {
    alt: 'ミックスを こして、まざった ごみを とりのぞく',
    svg: `<path d="M110 50h100l-30 50v40h-40v-40z" style="fill:#dfe5e7;stroke:${C.gray};stroke-width:2"/><path d="M118 62h84" style="stroke:${C.gray};stroke-width:2;stroke-dasharray:2 3"/>
      <path d="M160 30v20" style="stroke:${VANS};stroke-width:8"/><path d="M160 140v20" style="stroke:${VANS};stroke-width:6"/>
      ${dot(140, 70, 4, '#777')}${dot(178, 72, 3, '#777')}${T(250, 70, 'ごみ', 'tx-s')}${L('M236 70H186')}
      ${cap('こして ごみを とる')}`,
  };
  F['icr-mk-homo'] = {
    alt: 'きんしつか：なかの せいぶんを こまかく くだいて、むらの ない じょうたいに する',
    svg: `<rect x="20" y="50" width="110" height="100" rx="8" style="fill:${VAN};stroke:${VANS}"/>${[[44, 76, 14], [90, 90, 18], [60, 124, 12]].map(([x, y, r]) => fatd(x, y, r)).join('')}
      ${A('M140 100H176')}
      <rect x="186" y="50" width="110" height="100" rx="8" style="fill:${VAN};stroke:${VANS}"/>${[...Array(30)].map((_, i) => fatd(198 + (i % 6) * 17, 62 + Math.floor(i / 6) * 18, 3)).join('')}
      ${cap('こまかく くだいて むらを なくす')}`,
  };
  F['icr-mk-pasteur'] = {
    alt: 'さっきんして、0〜5どまで ひやす',
    svg: `${tank(40, 60, 100, 90, VAN)}${[60, 90, 120].map(x => `<path d="M${x} 176q-6 -6 0 -12q6 -6 0 -12" style="fill:none;stroke:${C.red};stroke-width:3"/>`).join('')}${T(90, 48, 'さっきん', 'tx-s')}
      ${A('M150 104H176')}${tank(186, 60, 100, 90, VAN)}${snow(210, 46)}${snow(262, 46)}${T(236, 166, '0〜5ど', 'tx')}
      ${cap('きんを なくして ひやす', 194)}`,
  };
  F['icr-mk-age'] = {
    alt: '0〜5どの まま しばらく ねかせる（エージング）',
    svg: `${tank(100, 60, 120, 100, VAN)}${snow(90, 50)}${snow(230, 50)}${clock(270, 110, 24, 3, 0)}${T(160, 40, 'しばらく ねかせる', 'tx')}
      ${cap('0〜5どで ねかせる')}`,
  };
  F['icr-mk-freeze'] = {
    alt: 'フリージング：くうきを ふくませながら はやく かきまぜ、いそいで ひやして はんぶん こおらせる',
    svg: `<rect x="40" y="70" width="200" height="60" rx="30" style="fill:#c9cfd2;stroke:${C.gray};stroke-width:2"/><rect x="56" y="82" width="168" height="36" rx="18" style="fill:${VAN}"/>
      ${[0, 1, 2, 3, 4].map(i => `<path d="M${74 + i * 34} 84l12 32" style="stroke:${C.gray};stroke-width:4"/>`).join('')}${[...Array(6)].map((_, i) => bub(80 + i * 26, 100, 3)).join('')}
      ${snow(60, 50)}${snow(140, 50)}${snow(220, 50)}${A('M246 100H270')}${T(290, 92, 'くうき', 'tx-s')}${T(290, 108, '＋', 'tx-s')}
      ${cap('まぜながら はんぶん こおらせる')}`,
  };
  F['icr-mk-fill'] = {
    alt: 'やわらかい うちに カップや コーンに つめる',
    svg: `<path d="M150 30v40l-10 14h20l-10 -14" style="fill:#c9cfd2;stroke:${C.gray};stroke-width:2"/><path d="M150 84q-8 10 0 20" style="fill:none;stroke:${VAN};stroke-width:10"/>
      <rect x="20" y="150" width="280" height="10" rx="5" style="fill:${C.gray}"/>${[60, 150, 240].map((x, i) => i === 1 ? cupI(x, 130, 0.9) : cupI(x, 130, 0.9, VAN, { lid: '#ffffff' })).join('')}
      ${cap('やわらかい うちに つめる', 186)}`,
  };
  F['icr-mk-harden'] = {
    alt: 'マイナス30ど いかの きゅうそくれいとうしつで かためる',
    svg: `<rect x="60" y="40" width="200" height="120" rx="8" style="fill:${ICE};stroke:${C.blue};stroke-width:2"/>${[0, 1, 2].map(i => cupI(110 + i * 50, 120, 0.7, VAN, { lid: '#ffffff' })).join('')}
      ${[90, 160, 230].map(x => snow(x, 66, 8)).join('')}${T(160, 184, 'マイナス30ど いか', 'tx')}`,
  };
  F['icr-mk-check'] = {
    alt: 'おもさや まざりものを しらべ、けんさしつでは せいぶんや びせいぶつも しらべる',
    svg: `${cupI(70, 120, 1.2, VAN, { lid: '#ffffff' })}<rect x="34" y="150" width="72" height="10" style="fill:${C.gray}"/>
      <circle cx="210" cy="90" r="40" style="fill:#ffffff;stroke:${C.gray};stroke-width:4"/><path d="M238 118l26 26" style="stroke:${C.gray};stroke-width:8;stroke-linecap:round"/>${[[196, 80], [220, 96], [204, 104]].map(([x, y]) => dot(x, y, 3, C.green)).join('')}
      ${cap('おもさや きんを しらべる')}`,
  };
  F['icr-mk-store'] = {
    alt: 'マイナス25ど いかの れいとうそうこに しまう',
    svg: `<path d="M40 160V70l120 -40l120 40v90z" style="fill:${ICE};stroke:${C.blue};stroke-width:2"/>${[0, 1, 2, 3].map(i => `<rect x="${70 + i * 50}" y="110" width="40" height="40" style="fill:#d7c7a8;stroke:#b0957a"/>`).join('')}
      ${snow(160, 80, 8)}${T(160, 186, 'マイナス25ど いか', 'tx')}`,
  };
  F['icr-mk-truck'] = {
    alt: 'マイナス18ど いかの れいとうしゃで おみせへ はこぶ',
    svg: `<rect x="40" y="70" width="170" height="80" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M210 96h46l24 26v28h-70z" style="fill:${C.blue}"/><rect x="226" y="102" width="28" height="18" style="fill:${ICE}"/>
      <circle cx="80" cy="152" r="14" style="fill:#555"/><circle cx="250" cy="152" r="14" style="fill:#555"/>${snow(90, 100, 10)}${T(140, 116, '−18ど いか', 'tx')}
      ${cap('つめたい まま はこぶ', 192)}`,
  };
  F['icr-mk-old'] = {
    alt: 'むかしは こおりと しおで かこんだ つつを てで まわした。1920ねんに にほんでも こうじょうの フリーザーで つくりはじめた',
    svg: `${tub(80, 110, 1)}${T(80, 176, 'むかし', 'tx-s')}${A('M146 100H176')}
      <rect x="190" y="60" width="110" height="80" rx="8" style="fill:#c9cfd2;stroke:${C.gray};stroke-width:2"/><circle cx="220" cy="100" r="20" style="fill:${VAN};stroke:${C.gray}"/><rect x="250" y="76" width="36" height="20" style="fill:#ffffff"/>${T(245, 176, '1920ねん〜', 'tx-s')}
      ${cap('ひやしながら まぜるのは おなじ')}`,
  };
  F['icr-mk-look'] = {
    alt: 'カップの ふたや うらに「ようれいとう（マイナス18ど いかで ほぞん）」と こうじょうの なまえが かいて あるか みる',
    svg: `<ellipse cx="160" cy="100" rx="120" ry="60" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${T(160, 86, 'ようれいとう', 'tx')}${T(160, 108, '（−18ど いかで ほぞん）', 'tx-s')}${T(160, 130, 'せいぞうしょ …', 'tx-s')}
      <rect x="86" y="70" width="148" height="44" rx="6" style="fill:none;stroke:${C.red};stroke-width:2.5"/>
      ${cap('ふたの もじを よむ')}`,
  };
  F['icr-mk-look-choc'] = {
    alt: 'チョコの はこにも、つくった こうじょうや かいしゃの なまえが かいて あるか くらべる',
    svg: `${cupI(80, 110, 1.4, VAN, { lid: '#c9cfd2' })}<rect x="180" y="60" width="110" height="80" rx="6" style="fill:${CHO}"/><rect x="190" y="104" width="90" height="26" style="fill:#ffffff"/>${T(235, 122, 'せいぞうしゃ', 'tx-s')}
      ${cap('かいしゃの なまえを くらべる')}`,
  };

  // ================= しるし（icr-lb-） =================
  F['ice-cream-label'] = {
    alt: 'ヨーグルトには きげんの ひにちが あるが、アイスの カップには ない',
    svg: `${cupI(80, 110, 1.4, '#ffffff', { lid: '#ffffff', cup: '#ffffff' })}<rect x="40" y="128" width="80" height="18" style="fill:#ffffff;stroke:${C.gray}"/>${T(80, 142, '2026.12.30', 'tx-s')}${T(80, 176, 'ヨーグルト', 'tx-s')}
      ${cupI(240, 110, 1.4, VAN, { lid: '#c9cfd2' })}<rect x="200" y="128" width="80" height="18" style="fill:#ffffff;stroke:${C.gray}"/>${T(240, 142, '？', 'tx-s')}${T(240, 176, 'アイス', 'tx-s')}
      ${cap('アイスには ひにちが ない', 196)}`,
  };
  F['icr-lb-18'] = {
    alt: 'マイナス18ど いかなら きんが ふえず、ひんしつが ほとんど かわらない',
    svg: `${thermo(60, 150, 110, 0.2)}${T(80, 140, '−18ど', 'tx-b', 'start')}
      ${freezer(170, 40, 110, 120)}${cupI(225, 110, 1)}${[[200, 70], [250, 66]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="7" style="fill:#9fb08a"/></g>${ng(x, y, 9)}`).join('')}
      ${cap('きんが ふえない')}`,
  };
  F['icr-lb-law'] = {
    alt: 'しょくひんひょうじきじゅんで、アイスクリームるいは きげんを しょうりゃく できる',
    svg: `<rect x="40" y="40" width="140" height="120" rx="4" style="fill:#f5ecd6;stroke:#c9b48a;stroke-width:2"/>${T(110, 70, 'くにの きまり', 'tx')}${T(110, 100, 'アイスは', 'tx-s')}${T(110, 120, 'きげんを かかなくて', 'tx-s')}${T(110, 140, 'よい', 'tx-s')}
      ${cupI(250, 110, 1.3, VAN, { lid: '#c9cfd2' })}${ok(250, 60, 14)}
      ${cap('きげんを かかなくて よい')}`,
  };
  F['icr-lb-yoreito'] = {
    alt: 'きげんを かかない かわりに「ようれいとう（マイナス18ど いかで ほぞん）」と かく',
    svg: `${label(40, 60, 240, 70, ['ようれいとう', '（−18ど いかで ほぞん）'])}${snow(270, 50, 10)}
      ${cap('ほぞんの しかたを かく')}`,
  };
  F['icr-lb-kind'] = {
    alt: '「しゅるいべつ」には、アイスクリーム・アイスミルク・ラクトアイス・ひょうかの どれかが かいて ある',
    svg: `${['アイスクリーム', 'アイスミルク', 'ラクトアイス', 'ひょうか'].map((s, i) => `<rect x="${20 + (i % 2) * 150}" y="${44 + Math.floor(i / 2) * 60}" width="130" height="44" rx="8" style="fill:${[C.waterL, '#e8f1f4', '#f4f1e6', '#fbe5d6'][i]}"/>${T(85 + (i % 2) * 150, 72 + Math.floor(i / 2) * 60, s, 'tx')}`).join('')}
      ${cap('4つの どれか')}`,
  };
  F['icr-lb-solids'] = {
    alt: 'むしにゅうこけいぶん・にゅうしぼうぶん・しょくぶつせいしぼうぶんを しょうすう だい1いまで かく',
    svg: `${label(30, 40, 260, 110, ['むしにゅうこけいぶん  10.0％', 'にゅうしぼうぶん  8.0％', 'しょくぶつせいしぼうぶん  0.0％'])}
      ${sub('かずは れい', 168)}${cap('ミルクと あぶらの りょう')}`,
  };
  F['icr-lb-raw'] = {
    alt: 'げんざいりょうは おおい じゅんに かき、てんかぶつは「／」の あと。アレルギーの もとに なる 9ひんもくは かならず かく',
    svg: `${label(20, 40, 280, 70, ['げんざいりょうめい', 'にゅうせいひん、さとう …／あんていざい …'])}
      ${['にゅう', 'たまご', 'こむぎ'].map((s, i) => chip(70 + i * 90, 140, s, '#fbe5d6', 24, 'tx-s')).join('')}
      ${cap('おおい じゅん、アレルギーも', 194)}`,
  };
  F['icr-lb-germ'] = {
    alt: 'きんの かずの きまり：アイスクリームは 1グラム 10まん いか、アイスミルクと ラクトアイスは 5まん いか',
    svg: `${bar(140, 56, 120, 26, C.green, 'アイスクリーム', '10まん')}
      ${bar(140, 100, 60, 26, '#6fb08f', 'アイスミルク', '5まん')}${bar(140, 144, 60, 26, '#9cc9ae', 'ラクトアイス', '5まん')}
      ${sub('1グラムあたりの きんの かず（いか）', 36)}`,
  };
  F['icr-lb-1951'] = {
    alt: '1950ねんに こうせいしょうが きまりを だし、1951ねんから つかわれた。1971ねんに いまの かたち、1975ねんに ひょうじの きまり',
    svg: `${L('M20 110H300')}${[['1950', 'きまり'], ['1951', 'つかいはじめ'], ['1971', 'いまの かたち'], ['1975', 'ひょうじ']].map(([y, s], i) => `<circle cx="${50 + i * 74}" cy="110" r="6" style="fill:${C.blue}"/>${T(50 + i * 74, 90, y, 'tx')}${T(50 + i * 74, 136, s, 'tx-s')}`).join('')}
      ${cap('せいぶんの きまりの れきし')}`,
  };
  F['icr-lb-home'] = {
    alt: 'いえの れいとうこは あけしめで おんどが かわりやすいので、はやめに たべる',
    svg: `${freezer(30, 40, 90, 120)}<path d="M120 40l26 16v110l-26 -6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>
      ${L('M170 140l20 -40l20 30l20 -50l20 40l20 -20', 's-red')}${T(230, 160, 'あがったり さがったり', 'tx-s')}
      ${cap('はやめに たべよう')}`,
  };
  F['icr-lb-tofu'] = {
    alt: 'とうふの パックの ひょうじも、みえない なかみを しらせる',
    svg: `<rect x="30" y="60" width="120" height="80" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="40" y="70" width="100" height="60" style="fill:#fbf8ee"/>${T(90, 160, 'とうふ', 'tx-s')}
      ${label(170, 50, 130, 90, ['ひょうじ', 'ぎょうこざい…', 'きげん…'])}
      ${cap('ひょうじで なかみが わかる')}`,
  };
  F['icr-lb-look'] = {
    alt: 'アイスの カップと ヨーグルトや ぎゅうにゅうの パックを ならべて、ひにちが あるか くらべる',
    svg: `${cupI(70, 110, 1.3, VAN, { lid: '#c9cfd2' })}${milk(170, 110, 1.4)}<rect x="152" y="80" width="36" height="12" style="fill:#ffffff;stroke:${C.red}"/>${cupI(260, 110, 1.1, '#ffffff', { lid: '#ffffff' })}
      ${T(70, 164, 'アイス', 'tx-s')}${T(170, 164, 'ぎゅうにゅう', 'tx-s')}${T(260, 164, 'ヨーグルト', 'tx-s')}
      ${cap('ひにちが あるか くらべる', 192)}`,
  };
  F['icr-lb-look-tofu'] = {
    alt: 'とうふの パックの ほぞんの おんどと、アイスの マイナス18ど いかを くらべる',
    svg: `<rect x="30" y="60" width="120" height="80" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${T(90, 104, 'ほぞん ？ど', 'tx-s')}
      ${cupI(240, 110, 1.4, VAN, { lid: '#c9cfd2' })}${T(240, 170, '−18ど いか', 'tx-s')}
      ${cap('ほぞんの おんどを くらべる')}`,
  };

  // ================= れきし（icr-hi-） =================
  F['ice-cream-history'] = {
    alt: 'むかしは こおりと しおで かこんだ おけで てで まわした。いまは こうじょうで つくる',
    svg: `${tub(80, 110, 1, true)}${T(80, 176, 'むかし', 'tx-s')}${A('M146 100H176')}${cupI(250, 110, 1.4)}${T(250, 176, 'いま', 'tx-s')}
      ${cap('てで まわして つくった')}`,
  };
  F['icr-hi-rome'] = {
    alt: 'ローマの こうていが やまから ゆきを はこばせた、という はなしは いいつたえ',
    svg: `<path d="M20 160L90 50L160 160Z" style="fill:#d7dfe2"/><path d="M68 84L90 50L112 84Q90 92 68 84Z" style="fill:#ffffff"/>
      ${adult(220, 70, 0.8, { shirt: C.purple })}${say(170, 20, 130, 36, 'いいつたえ', 220, 64)}
      ${cap('むかしの はなしは いいつたえ')}`,
  };
  F['icr-hi-sharbat'] = {
    alt: 'アラビアの のみもの「シャルバト」が、イタリアの「ソルベット」に なった',
    svg: `<path d="M60 70h40l-6 60h-28z" style="fill:#f6d9c8;stroke:${C.gray};stroke-width:2"/>${T(80, 156, 'シャルバト', 'tx-s')}${A('M120 100H180')}
      <path d="M220 110q20 -40 40 0z" style="fill:${STR}"/><path d="M216 110h48l-8 20h-32z" style="fill:#ffffff;stroke:${C.gray}"/>${T(240, 156, 'ソルベット', 'tx-s')}
      ${cap('のみものから こおった おかしへ')}`,
  };
  F['icr-hi-salt'] = {
    alt: 'こおりに しおを まぜると、こおる おんどが さがり、0どより つめたく なる',
    svg: `${[[40, 80], [80, 70], [60, 110], [100, 106]].map(([x, y]) => iceCube(x, y, 34)).join('')}${salt(50, 150, 8, 70)}
      ${A('M150 110H180')}${thermo(230, 150, 110, 0.18)}${T(254, 130, '0どより', 'tx-s', 'start')}${T(254, 148, 'ひくい', 'tx-s', 'start')}
      ${cap('こおり＋しお で もっと つめたい')}`,
  };
  F['icr-hi-tin'] = {
    alt: 'ブリキの つつを こおりと しおで かこみ、てで まわしながら 5ふんごとに かきとった',
    svg: `${tub(110, 110, 1.2)}<path d="M110 54q20 -14 40 0" class="arw"/>
      ${clock(250, 80, 24, 0, 5)}${T(250, 130, '5ふんごとに', 'tx-s')}${T(250, 148, 'かきとる', 'tx-s')}
      ${cap('てで まわして つくった')}`,
  };
  F['icr-hi-johnson'] = {
    alt: '1843ねん、ナンシー・ジョンソンの フリーザー。うえの ハンドルで まんなかの はねを まわす',
    svg: `${tub(100, 120, 1.2, true)}<path d="M100 68v70" style="stroke:#5b4636;stroke-width:3"/><path d="M92 80q16 10 0 20q16 10 0 20" style="fill:none;stroke:#5b4636;stroke-width:3"/>
      ${T(240, 60, '1843ねん', 'tx')}${T(240, 90, 'ハンドルで', 'tx-s')}${T(240, 108, 'はねを まわす', 'tx-s')}
      ${cap('はねだけ まわす')}`,
  };
  F['icr-hi-blanket'] = {
    alt: 'こおりと しおを つめた おけを もうふで くるむと、こおりと しおが すくなくて すむ',
    svg: `${tub(110, 110, 1.1, true)}<path d="M50 80q-10 50 10 80h100q20 -30 10 -80" style="fill:${C.red};opacity:.55"/>
      ${T(250, 90, 'もうふで', 'tx-s')}${T(250, 108, 'くるむ', 'tx-s')}
      ${cap('こおりと しおが すくなくて すむ')}`,
  };
  F['icr-hi-fussell'] = {
    alt: '1851ねん、ボルティモアの フッセルが アイスを こうじょうで つくって うりはじめた',
    svg: `<rect x="40" y="70" width="170" height="90" style="fill:#e8e1da;stroke:${C.gray}"/><path d="M40 70l42 -30l42 30l42 -30l44 30" style="fill:#d9cfc4;stroke:${C.gray}"/>
      ${[0, 1, 2].map(i => tub(80 + i * 50, 130, 0.4, true)).join('')}${A('M216 116H236')}${cupI(270, 120, 0.9)}
      ${T(160, 30, '1851ねん', 'tx')}
      ${cap('こうじょうで つくって うる')}`,
  };
  F['icr-hi-1860'] = {
    alt: '1860ねん、アメリカへ いった しせつだんが、はじめて アイスを たべた。「あじは いたって あまく」',
    svg: `${adult(80, 70, 0.9, { shirt: '#3c3c3c' })}${cupI(150, 130, 0.8)}${say(180, 40, 130, 44, 'とても あまい', 120, 80)}
      ${T(240, 130, '1860ねん', 'tx')}
      ${cap('はじめて たべた にほんじん')}`,
  };
  F['icr-hi-risley'] = {
    alt: '1865ねん、リズリーが よこはまで アイスの みせを ひらいた',
    svg: `<rect x="60" y="70" width="200" height="90" style="fill:#f5ecd6;stroke:#c9b48a;stroke-width:2"/><path d="M50 70h220l-20 -30h-180z" style="fill:${C.red}"/><rect x="140" y="100" width="40" height="60" style="fill:#c9b48a"/>
      ${T(160, 30, '1865ねん よこはま', 'tx')}
      ${cap('よこはまの アイスの みせ')}`,
  };
  F['icr-hi-1869'] = {
    alt: '1869ねん、まちだふさぞうが よこはまの ばしゃみちで「あいすくりん」を うった。ねだんは つきの きゅうりょうの はんぶん ほど',
    svg: `<rect x="30" y="60" width="140" height="100" style="fill:#f5ecd6;stroke:#c9b48a;stroke-width:2"/><path d="M20 60h160l-14 -24h-132z" style="fill:#3c6a8a"/>${T(100, 100, 'あいすくりん', 'tx')}${cupI(100, 140, 0.6)}
      <circle cx="250" cy="96" r="44" style="fill:${C.yellow};stroke:#b98d3e;stroke-width:3"/>${T(250, 92, 'げっきゅうの', 'tx-s')}${T(250, 110, 'はんぶん', 'tx-s')}
      ${cap('1869ねん よこはまの あいすくりん')}`,
  };
  F['icr-hi-1902'] = {
    alt: '1902ねん、ぎんざの しせいどうの ソーダファウンテンで 1ぱい 25せん',
    svg: `<rect x="40" y="110" width="180" height="50" style="fill:#e8e1da;stroke:${C.gray}"/>${cupI(90, 96, 0.8)}<path d="M170 60h20l-4 50h-12z" style="fill:${C.waterL};stroke:${C.gray}"/>
      ${T(260, 80, '1902ねん', 'tx')}${T(260, 110, '25せん', 'tx-b')}
      ${cap('ぎんざで たかい アイス')}`,
  };
  F['icr-hi-1920'] = {
    alt: '1920ねん、ふじしょくりょうひんこうぎょうが アメリカの フリーザーで こうじょうせいさんを はじめた',
    svg: `<rect x="30" y="70" width="170" height="90" style="fill:#e8e1da;stroke:${C.gray}"/><rect x="170" y="30" width="16" height="40" style="fill:${C.gray}"/>
      <rect x="60" y="100" width="90" height="50" rx="6" style="fill:#c9cfd2;stroke:${C.gray}"/><circle cx="86" cy="125" r="14" style="fill:${VAN}"/>${A('M206 116H230')}${cupI(270, 120, 0.9)}
      ${T(160, 30, '1920ねん', 'tx', 'end')}
      ${cap('にほんでも こうじょうで')}`,
  };
  F['icr-hi-1964'] = {
    alt: '1951ねんから せいぶんの きまり。1964ねんに 5がつ9かが アイスクリームの ひに',
    svg: `<rect x="40" y="40" width="110" height="110" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="40" y="40" width="110" height="28" style="fill:${C.red}"/>${T(95, 60, '5がつ', 'tx-w')}${T(95, 116, '9', 'tx-b')}
      ${cone(230, 84, 1.1, STR)}${T(230, 166, '1964ねんから', 'tx-s')}
      ${cap('アイスクリームの ひ')}`,
  };
  F['icr-hi-table'] = {
    alt: 'ねんぴょう：1843 フリーザー、1851 こうじょう、1869 あいすくりん、1902 しせいどう、1920 にほんの こうじょう、1951 きまり',
    svg: `${L('M20 100H300')}
      ${[['1843', 'ハンドル'], ['1851', 'こうじょう'], ['1869', 'あいすくりん'], ['1902', '25せん'], ['1920', 'にほんで'], ['1951', 'きまり']].map(([y, s], i) => `<circle cx="${36 + i * 50}" cy="100" r="6" style="fill:${i < 2 ? C.blue : C.red}"/>${T(36 + i * 50, i % 2 ? 132 : 80, y, 'tx-s')}${T(36 + i * 50, i % 2 ? 150 : 62, s, 'tx-s')}`).join('')}
      ${cap('すこしずつ いまの アイスに')}`,
  };
  F['icr-hi-look'] = {
    alt: 'ハンドルしきの フリーザーで、いれものが まわるのか、はねだけが まわるのか みる',
    svg: `${tub(100, 120, 1.2, true)}${T(230, 80, 'いれもの？', 'tx')}${T(230, 110, 'はね？', 'tx')}${T(230, 140, 'どっちが まわる？', 'tx-s')}
      ${cap('なにが まわるか みる')}`,
  };
  F['icr-hi-look-road'] = {
    alt: 'ゆきの ひに みちに まく とうけつぼうしざいも、しおの なかまで、こおる おんどを さげる',
    svg: `<rect x="0" y="130" width="320" height="40" style="fill:#9a9a9a"/>${salt(40, 132, 14, 240)}
      <rect x="230" y="70" width="60" height="60" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${T(260, 104, 'しお', 'tx-s')}${snow(60, 50, 8)}${snow(120, 70, 6)}${snow(180, 44, 7)}
      ${cap('ふゆの みちでも しおで とかす')}`,
  };

  // ================= ことば（icr-wd-） =================
  F['ice-cream-words'] = {
    alt: '「アイスクリーム」は えいごの アイス（こおり）と クリーム',
    svg: `${iceCube(40, 70, 56)}${T(68, 162, 'アイス', 'tx')}${T(120, 104, '＋', 'tx-b')}${milk(170, 96, 1.3)}${T(170, 162, 'クリーム', 'tx')}${A('M200 100H226')}${cupI(270, 110, 1)}
      ${cap('こおり＋クリーム')}`,
  };
  F['icr-wd-iced'] = {
    alt: '1680ねんだいは「アイスト クリーム（こおらせた クリーム）」、1744ねんに「アイス クリーム」',
    svg: `${chip(80, 90, 'アイスト', '#e3f1f6', 44, 'tx')}${T(80, 150, '1680ねんだい', 'tx-s')}${A('M130 90H186')}${chip(240, 90, 'アイス', VAN, 44, 'tx')}${T(240, 150, '1744ねん', 'tx-s')}
      ${cap('こおらせた クリーム')}`,
  };
  F['icr-wd-icecrin'] = {
    alt: 'めいじの よこはまでは「あいすくりん」と よんだ',
    svg: `<rect x="60" y="40" width="200" height="110" rx="4" style="fill:#f5ecd6;stroke:#c9b48a;stroke-width:2"/>${T(160, 92, 'あいすくりん', 'tx-b')}${T(160, 124, '1869ねん よこはま', 'tx-s')}
      ${cap('むかしの よびかた')}`,
  };
  F['icr-wd-four'] = {
    alt: '「アイスクリーム」と かけるのは、ミルクが おおい ものだけ',
    svg: `${cupI(80, 110, 1.4, VAN, { lid: C.waterL, label: '' })}${T(80, 70, 'アイスクリーム', 'tx-s')}${ok(80, 150, 12)}
      ${cupI(240, 110, 1.4, VAN, { lid: '#f4f1e6', label: '' })}${T(240, 70, 'ラクトアイス', 'tx-s')}
      ${cap('ミルクが おおい ものだけ')}`,
  };
  F['icr-wd-soft'] = {
    alt: 'ソフトクリームは かためずに やわらかい まま だす つくりかたの なまえ。ジェラートも ほうりつの なまえでは ない',
    svg: `<g transform="translate(90 80)"><path d="M-20 10L0 62L20 10Z" style="fill:#e2b46e"/><path d="M-24 10q24 -10 48 0q-4 -16 -22 -18q14 -10 -2 -24q-16 14 -2 24q-18 2 -22 18z" style="fill:${VAN};stroke:${VANS}"/></g>
      ${T(90, 166, 'ソフト＝やわらかい', 'tx-s')}${cupI(240, 110, 1.2, STR)}${T(240, 166, 'ジェラート', 'tx-s')}
      ${cap('ほうりつの なまえでは ない', 192)}`,
  };
  F['icr-wd-sherbet'] = {
    alt: 'シャーベットは、アラビアごの「のみもの」から、ペルシャご・トルコごを とおって きた',
    svg: `${flow(['アラビア', 'ペルシャ', 'トルコ', 'えいご'], 90, 44, 77, 30, ['#f6d9c8', '#f4ece6', '#e8e1da', '#e3f1f6'])}
      ${T(160, 150, 'もとは「のみもの」', 'tx')}
      ${cap('のみものの ことばから')}`,
  };
  F['icr-wd-sorbetto'] = {
    alt: 'こおった デザートの ソルベットは イタリアで うまれたらしく、えいごでは 1760ねん',
    svg: `<path d="M120 110q40 -60 80 0z" style="fill:${STR}"/><path d="M112 110h96l-14 34h-68z" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>
      ${T(160, 40, 'ソルベット', 'tx-b')}${T(160, 166, 'えいごで 1760ねん', 'tx-s')}
      ${cap('イタリアの こおった デザート', 192)}`,
  };
  F['icr-wd-cone'] = {
    alt: 'アイスを いれる コーンは「とがった もの」の ことば。1909ねんから',
    svg: `${cone(110, 80, 1.8)}${T(230, 80, 'コーン', 'tx-b')}${T(230, 110, '＝とがった もの', 'tx-s')}${T(230, 140, '1909ねん', 'tx-s')}
      ${cap('とがった かたちの なまえ')}`,
  };
  F['icr-wd-0509'] = {
    alt: '1964ねんから 5がつ9かは アイスクリームの ひ。アイスを のべ 2まんこ くばった',
    svg: `<rect x="40" y="40" width="110" height="110" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="40" y="40" width="110" height="28" style="fill:${C.red}"/>${T(95, 60, '5がつ', 'tx-w')}${T(95, 116, '9', 'tx-b')}
      ${[0, 1, 2].map(i => cone(200 + i * 40, 90, 0.7, [VAN, STR, '#c9a78f'][i])).join('')}${T(240, 166, 'のべ 2まんこ', 'tx-s')}
      ${cap('5がつ9かは アイスクリームの ひ', 192)}`,
  };
  F['icr-wd-choc'] = {
    alt: 'チョコレートも カカオが おおく ないと「チョコレート」と なのれない',
    svg: `${cupI(80, 110, 1.3, VAN, { lid: C.waterL })}${T(80, 160, 'アイスクリーム', 'tx-s')}
      <rect x="180" y="70" width="110" height="70" rx="5" style="fill:${CHO}"/>${[1, 2].map(i => `<path d="M${180 + i * 36.7} 72v66" style="stroke:#4a3426;stroke-width:1.5;opacity:.5"/>`).join('')}${T(235, 160, 'チョコレート', 'tx-s')}
      ${cap('なまえに なかみの きまり')}`,
  };
  F['icr-wd-look'] = {
    alt: 'しょうひんの なまえに「ソフト」「ジェラート」と ついた アイスの「しゅるいべつ」を みる',
    svg: `${cupI(90, 110, 1.5, STR, { lid: '#ffffff' })}${T(90, 128, 'ジェラート', 'tx-s')}${label(170, 60, 130, 70, ['しゅるいべつ', '？'])}${A('M146 96H166')}
      ${cap('なまえと しゅるいべつを くらべる')}`,
  };
  F['icr-wd-look-choc'] = {
    alt: 'チョコの はこの「めいしょう」と しょうひんの なまえを くらべる',
    svg: `<rect x="30" y="60" width="130" height="80" rx="6" style="fill:${CHO}"/>${T(95, 106, 'しょうひんめい', 'tx-w')}${A('M168 100H186')}${label(190, 60, 110, 80, ['めいしょう', '？'])}
      ${cap('チョコでも くらべる')}`,
  };
})();
