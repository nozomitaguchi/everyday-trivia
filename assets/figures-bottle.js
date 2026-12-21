// ガラスびんの絵（vbb- きほん、vbm- なにでできてる、vbk- つくりかた、vbp- おと、vbc- いろ、vbh- れきし、vbw- ことば）。部品は figures-kit2.js。
// 色の約束：むしょくの ガラス＝みずいろ、ちゃいろの びん＝ちゃいろ、みず・ビール＝あお／きいろ、とけた ガラス・ねつ＝だいだい、しがいせん＝むらさき、くうき＝しろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, drop, dot, star, ng, ok, chip, bar, say, flow, sun, clock } = window.AHA_KIT2;
  const clockF = (x, y) => clock(x, y, 26, 3, 40);
  const GL = '#d6e9ee', GLS = '#7c9aa6', BR = '#9a6a3c', BRS = '#6e4a28', GRN = '#7fb79a', GRNS = '#4f8a6c', HOT = '#e09d62', HOTL = '#f3c48f', UV = '#8f83bf';
  // びんの かたち（そこの まんなかが x,y）。kind: beer|jar|milk|wine|sake
  const SHAPE = {
    beer: 'M-26 0V-70Q-26 -92 -9 -102V-128H9V-102Q26 -92 26 -70V0Z',
    jar: 'M-30 0V-78Q-30 -88 -22 -90V-100H22V-90Q30 -88 30 -78V0Z',
    milk: 'M-22 0V-58Q-22 -80 -13 -92V-104H13V-92Q22 -80 22 -58V0Z',
    wine: 'M-22 0V-84Q-22 -100 -8 -110V-140H8V-110Q22 -100 22 -84V0Z',
  };
  const bot = (x, y, s = 1, o = {}) => {
    const k = o.kind || 'beer', col = o.col || GL, st = o.st || GLS;
    const lv = o.water ? `<rect x="${k === 'jar' ? -28 : k === 'milk' ? -20 : -24}" y="${-o.water}" width="${k === 'jar' ? 56 : k === 'milk' ? 40 : 48}" height="${o.water - 2}" style="fill:${o.wcol || C.water};opacity:.85"/>` : '';
    const lid = k === 'jar' && o.lid !== false ? `<rect x="-25" y="-108" width="50" height="12" rx="3" style="fill:${o.lidcol || C.red}"/>` : '';
    const cap0 = (k === 'beer' || k === 'wine') && o.cap ? `<rect x="-11" y="${k === 'wine' ? -146 : -134}" width="22" height="8" rx="2" style="fill:${o.cap}"/>` : '';
    const lab = o.label ? `<rect x="${k === 'jar' ? -26 : -20}" y="-56" width="${k === 'jar' ? 52 : 40}" height="28" rx="3" style="fill:#ffffff;opacity:.9"/>${T(0, -37, o.label, 'tx-s')}` : '';
    const shine = `<path d="M${k === 'jar' ? -20 : -16} -12V${k === 'milk' ? -50 : -66}" style="stroke:#ffffff;stroke-width:4;stroke-linecap:round;opacity:.7"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="${SHAPE[k]}" style="fill:${col};stroke:${st};stroke-width:${o.sw || 2.5}"/>${lv}${lab}${shine}${lid}${cap0}</g>`;
  };
  const yearTag = (x, y, s, fill = C.pale) => { const w = s.length * 9 + 26; return `<rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="24" rx="12" style="fill:${fill}"/>${T(x, y + 2, s, 'tx-s')}`; };
  const flame = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0Q-12 -12 -4 -26Q-2 -16 4 -18Q0 -30 8 -38Q18 -20 10 0Z" style="fill:${HOT}"/>`;
  const gob = (x, y, s = 1) => `<rect x="${x - 9 * s}" y="${y - 16 * s}" width="${18 * s}" height="${32 * s}" rx="${9 * s}" style="fill:${HOT};stroke:#c97a3a;stroke-width:1.5"/>`;
  const mold = (x, y, w, h, open = false) => open
    ? `<rect x="${x - w / 2 - 14}" y="${y}" width="14" height="${h}" rx="3" style="fill:${C.gray}"/><rect x="${x + w / 2}" y="${y}" width="14" height="${h}" rx="3" style="fill:${C.gray}"/>`
    : `<rect x="${x - w / 2 - 10}" y="${y}" width="10" height="${h}" rx="3" style="fill:${C.gray}"/><rect x="${x + w / 2}" y="${y}" width="10" height="${h}" rx="3" style="fill:${C.gray}"/><rect x="${x - w / 2 - 10}" y="${y + h}" width="${w + 20}" height="10" rx="3" style="fill:#7d878b"/>`;
  const sandPile = (x, y, col = C.pale, st = C.brown) => `<path d="M${x - 36} ${y}Q${x} ${y - 46} ${x + 36} ${y}Z" style="fill:${col};stroke:${st};stroke-width:1.5"/>${[0, 1, 2, 3, 4].map(i => `<circle cx="${x - 16 + i * 8}" cy="${y - 8 - (i % 2) * 8}" r="1.6" style="fill:${st}"/>`).join('')}`;
  const shards = (x, y, col = GL, st = GLS) => [[-20, 0], [-4, -10], [10, 2], [24, -6], [-12, -22], [8, -24]].map(([dx, dy], i) => `<path d="M${x + dx} ${y + dy}l12 -4l-2 12z" transform="rotate(${i * 40} ${x + dx} ${y + dy})" style="fill:${col};stroke:${st};stroke-width:1.2"/>`).join('');
  const eye = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="9" style="fill:#ffffff;stroke:${C.hair};stroke-width:2"/><circle cx="${x + 3}" cy="${y}" r="5" style="fill:${C.hair}"/>`;
  const table = (y = 160) => `<rect x="20" y="${y}" width="280" height="8" rx="3" style="fill:${C.brown}"/>`;
  const uvRay = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" style="stroke:${UV};stroke-width:3;stroke-dasharray:6 4"/>`;

  // ---------- きほん（vbb-） ----------
  F['bottle-basics'] = {
    alt: 'ガラスびんが 3ぼん。ビールの ちゃいろい びん、ジャムの びん、ぎゅうにゅうの びん',
    svg: `${bot(70, 168, 1, { kind: 'beer', col: BR, st: BRS, cap: C.yellow })}${bot(160, 168, 1, { kind: 'jar', water: 70, wcol: C.red })}${bot(250, 168, 1, { kind: 'milk', water: 90, wcol: '#ffffff' })}
      ${cap('すなを とかした ガラスの いれもの')}`,
  };
  F['vbb-recipe'] = {
    alt: 'けいしゃ・ソーダばい・せっかいせき・カレットを とかして ガラスびんに する',
    svg: `${sandPile(46, 92)}${T(46, 112, 'けいしゃ', 'tx-s')}${sandPile(120, 92, '#ffffff', C.gray)}${T(120, 112, 'ソーダばい', 'tx-s')}${sandPile(46, 160, '#e6e1d6', C.gray)}${T(46, 180, 'せっかいせき', 'tx-s')}${shards(120, 150)}${T(120, 180, 'カレット', 'tx-s')}
      ${A('M170 120H206')}${bot(256, 170, 0.95, { kind: 'beer' })}
      ${T(160, 26, 'ソーダせっかいガラス', 'tx-s')}`,
  };
  F['vbb-fast'] = {
    alt: '1ぽんは すうびょうで かたちに なり、1だいの きかいで 1ぷんに 600ぼん いじょう',
    svg: `${[0, 1, 2, 3, 4, 5, 6].map(i => bot(40 + i * 40, 150, 0.6, { kind: 'beer' })).join('')}<rect x="10" y="150" width="300" height="10" rx="5" style="fill:${C.gray}"/>
      ${A('M40 40H280')}${T(160, 32, '1ぷんに 600ぼん いじょう', 'tx-s')}
      ${cap('1ぽん すうびょう')}`,
  };
  F['vbb-two-ways'] = {
    alt: 'リターナブルびんは あらって また つめる。ワンウェイびんは くだいて カレットに し、げんりょうに もどす',
    svg: `${bot(60, 110, 0.6, { kind: 'beer', col: BR, st: BRS })}${T(60, 132, 'リターナブル', 'tx-s')}
      <path d="M90 60Q130 30 150 70" class="arw" style="fill:none"/>${T(150, 92, 'あらう', 'tx-s')}<path d="M150 100Q130 140 90 112" class="arw" style="fill:none"/>
      ${bot(230, 100, 0.6, { kind: 'jar' })}${T(230, 120, 'ワンウェイ', 'tx-s')}${A('M230 126V134')}${shards(230, 160)}
      ${cap('なんども つかう ／ くだいて もどす')}`,
  };
  F['vbb-trips'] = {
    alt: 'リターナブルびんが つかわれる かいすう。ビールびん やく16かい、ぎゅうにゅうびん やく15かい、へいきん やく10かい、いっしょうびん 2〜3かい',
    svg: `${bar(110, 34, 192, 20, BR, 'ビール', '16')}${bar(110, 66, 180, 20, '#e8e8e8', 'ぎゅうにゅう', '15')}${bar(110, 98, 120, 20, C.gray, 'へいきん', '10')}${bar(110, 130, 30, 20, GRN, 'いっしょうびん', '2〜3')}
      ${cap('なんかい つかう？')}`,
  };
  F['vbb-colors'] = {
    alt: 'びんの いろの わりあい。むしょく 45、ちゃいろ 43、その ほか 12',
    svg: `<rect x="30" y="70" width="117" height="50" style="fill:${GL};stroke:${GLS};stroke-width:1.5"/><rect x="147" y="70" width="112" height="50" style="fill:${BR}"/><rect x="259" y="70" width="31" height="50" style="fill:${GRN}"/>
      ${T(88, 60, 'むしょく 45', 'tx-s')}${T(203, 60, 'ちゃいろ 43', 'tx-s')}${T(274, 142, 'そのほか 12', 'tx-s')}
      ${cap('むしょく・ちゃいろ・その ほか')}`,
  };
  F['vbb-lighter'] = {
    alt: '1ぽんの へいきんの おもさは、50ねん まえの はんぶん いか',
    svg: `<path d="M60 140H260" style="stroke:${C.gray};stroke-width:4"/><path d="M160 140V80" style="stroke:${C.gray};stroke-width:4"/><path d="M70 112L250 96" style="stroke:#7d878b;stroke-width:5;stroke-linecap:round"/>
      ${bot(96, 110, 0.55, { kind: 'beer', sw: 5 })}${bot(226, 96, 0.55, { kind: 'beer', sw: 2 })}${T(96, 160, '50ねん まえ', 'tx-s')}${T(226, 160, 'いま', 'tx-s')}
      ${cap('はんぶん いかの おもさ')}`,
  };
  F['vbb-beer-milk'] = {
    alt: 'ビールの ちゅうびんは 470グラムから 380グラムに、ぎゅうにゅうびんは 244グラムから 122グラムに。ひょうめんを コーティングして つよく する',
    svg: `${bot(48, 150, 0.8, { kind: 'beer', col: BR, st: BRS, sw: 5 })}${A('M78 100H96')}${bot(124, 150, 0.8, { kind: 'beer', col: BR, st: C.purple, sw: 3 })}${T(48, 172, '470g', 'tx-s')}${T(124, 172, '380g', 'tx-s')}
      ${bot(206, 150, 0.9, { kind: 'milk', sw: 5 })}${A('M232 100H250')}${bot(276, 150, 0.9, { kind: 'milk', st: C.purple, sw: 3 })}${T(206, 172, '244g', 'tx-s')}${T(276, 172, '122g', 'tx-s')}
      ${T(160, 26, 'うすく して コーティング', 'tx-s')}`,
  };
  F['vbb-mark'] = {
    alt: 'びんの そこには、つくった かいしゃと こうじょうを あらわす しるしが ある',
    svg: `<ellipse cx="160" cy="100" rx="90" ry="62" style="fill:${GL};stroke:${GLS};stroke-width:3"/><ellipse cx="160" cy="100" rx="70" ry="46" style="fill:none;stroke:${GLS};stroke-width:1.5;stroke-dasharray:3 4"/>
      <circle cx="160" cy="92" r="16" style="fill:none;stroke:${C.blue};stroke-width:3"/><path d="M150 92H170M160 82V102" style="stroke:${C.blue};stroke-width:3"/>${T(160, 126, 'かいしゃの しるし', 'tx-s')}
      ${cap('そこに つくった かいしゃの しるし')}`,
  };
  F['vbb-vs-pet'] = {
    alt: 'ガラスびんは すなから、ペットボトルは プラスチックから できて いる',
    svg: `${bot(90, 160, 1, { kind: 'beer' })}${T(90, 182, 'ガラス', 'tx-s')}
      <path d="M210 160V70Q210 56 222 50V34H238V50Q250 56 250 70V160Z" style="fill:#eef6f8;stroke:${C.blue};stroke-width:2"/><rect x="220" y="26" width="20" height="10" rx="2" style="fill:${C.orange}"/>${T(230, 182, 'プラスチック', 'tx-s')}
      ${T(160, 100, 'ちがう', 'tx-s')}`,
  };
  F['vbb-look'] = {
    alt: 'テーブルに おいた びんの そこを、よこから のぞいて しるしを さがす。もちあげない',
    svg: `${table(150)}${bot(110, 150, 0.9, { kind: 'jar', water: 50, wcol: C.red })}${bot(220, 150, 0.9, { kind: 'beer', col: BR, st: BRS })}
      ${eye(40, 140)}${A('M58 142H80')}<circle cx="110" cy="146" r="10" style="fill:none;stroke:${C.red};stroke-width:2.5"/>
      ${cap('そこの しるしを さがそう')}`,
  };

  // ---------- なにでできてる（vbm-） ----------
  F['bottle-materials'] = {
    alt: 'すな・ソーダばい・せっかいせき・カレットが ガラスびんの もと',
    svg: `${sandPile(50, 120)}${sandPile(120, 120, '#ffffff', C.gray)}${sandPile(190, 120, '#e6e1d6', C.gray)}${shards(262, 116)}
      ${T(50, 142, 'すな', 'tx-s')}${T(120, 142, 'ソーダばい', 'tx-s')}${T(190, 142, 'せっかいせき', 'tx-s')}${T(262, 142, 'カレット', 'tx-s')}
      ${cap('この 4つが ガラスびんの もと')}`,
  };
  F['vbm-three'] = {
    alt: 'げんりょうは けいしゃ（SiO2）、ソーダばい（Na2CO3）、せっかいせき（CaCO3）と カレット',
    svg: `${sandPile(50, 110)}${sandPile(125, 110, '#ffffff', C.gray)}${sandPile(200, 110, '#e6e1d6', C.gray)}${shards(270, 106)}
      ${T(50, 132, 'けいしゃ', 'tx-s')}${T(125, 132, 'ソーダばい', 'tx-s')}${T(200, 132, 'せっかいせき', 'tx-s')}${T(270, 132, 'カレット', 'tx-s')}
      ${T(50, 156, 'SiO2', 'tx-s')}${T(125, 156, 'Na2CO3', 'tx-s')}${T(200, 156, 'CaCO3', 'tx-s')}
      ${cap('3つの げんりょうと くだいた びん')}`,
  };
  // あみの ほねぐみ（つぶを せんで つなぐ）
  const net = (x, y, extra = '') => { const pts = [[0, 0], [30, -14], [60, 0], [30, 18], [0, 36], [60, 36], [90, 18], [90, -14]]; const ed = [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [3, 5], [2, 6], [6, 5], [2, 7], [7, 6]];
    return ed.map(([a, b]) => `<path d="M${x + pts[a][0]} ${y + pts[a][1]}L${x + pts[b][0]} ${y + pts[b][1]}" style="stroke:${GLS};stroke-width:3"/>`).join('') + pts.map(([px, py]) => `<circle cx="${x + px}" cy="${y + py}" r="7" style="fill:${C.blue}"/>`).join('') + extra; };
  F['vbm-sand'] = {
    alt: 'けいしゃの にさんかケイソが ガラスの ほねぐみに なる。とかした なかで いちばん おおい',
    svg: `${net(100, 70)}${T(160, 150, 'ほねぐみ（けいしゃ）', 'tx-s')}
      ${cap('すなが ほねぐみに なる')}`,
  };
  F['vbm-soda'] = {
    alt: 'ソーダばいを いれると、とける おんどが さがる。でも ソーダだけだと みずに とけやすい',
    svg: `${T(80, 40, 'すなだけ', 'tx-s')}<rect x="60" y="50" width="40" height="110" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="66" y="56" width="28" height="98" rx="4" style="fill:${C.red}"/>${T(80, 176, 'とても あつい', 'tx-s')}
      ${T(230, 40, '＋ソーダ', 'tx-s')}<rect x="210" y="50" width="40" height="110" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="216" y="100" width="28" height="54" rx="4" style="fill:${C.orange}"/>${T(230, 176, 'ひくい おんどで', 'tx-s')}
      ${A('M120 105H190')}${T(155, 92, 'さがる', 'tx-s')}`,
  };
  F['vbm-lime'] = {
    alt: 'せっかいが ないと、みずや しっけが ガラスを すこしずつ とかす。せっかいが あると つよく、みずに つよい',
    svg: `${net(30, 70)}${drop(40, 40, 1.4)}${drop(80, 34, 1.4)}${ng(120, 40)}${T(75, 150, 'せっかい なし', 'tx-s')}
      ${net(190, 70, '')}<circle cx="220" cy="74" r="5" style="fill:${C.orange}"/><circle cx="250" cy="74" r="5" style="fill:${C.orange}"/>${drop(200, 40, 1.4)}${ok(280, 40)}${T(235, 150, 'せっかい あり', 'tx-s')}
      ${cap('せっかいで みずに つよく')}`,
  };
  F['vbm-table'] = {
    alt: 'できた ガラスの せいぶん。にさんかケイソ 70〜73、さんかナトリウム 12〜14、さんかカルシウム 10〜12',
    svg: `${bar(130, 40, 146, 26, C.blue, 'ケイソ', '70〜73')}${bar(130, 80, 26, 26, '#ffffff', 'ナトリウム', '12〜14')}<rect x="130" y="80" width="26" height="26" rx="4" style="fill:none;stroke:${C.gray}"/>${bar(130, 120, 22, 26, C.orange, 'カルシウム', '10〜12')}
      ${cap('どの かいしゃも ほぼ おなじ')}`,
  };
  F['vbm-color-mold'] = {
    alt: 'いろは すこし いれる ふくげんりょうで、かたちは かながたで かえる',
    svg: `${bot(60, 150, 0.8, { kind: 'beer' })}${A('M90 100H108')}${bot(140, 150, 0.8, { kind: 'beer', col: BR, st: BRS })}${T(100, 176, 'いろ＝ふくげんりょう', 'tx-s')}
      ${mold(240, 50, 56, 100)}${bot(240, 150, 0.8, { kind: 'jar' })}${T(240, 176, 'かたち＝かながた', 'tx-s')}`,
  };
  F['vbm-cullet'] = {
    alt: 'つかいおわった びんを くだいた カレット。いまは げんりょうの 75 いじょうが カレット',
    svg: `${bot(50, 130, 0.7, { kind: 'beer' })}${A('M80 100H110')}${shards(150, 110)}${T(150, 140, 'カレット', 'tx-s')}
      <circle cx="250" cy="96" r="44" style="fill:${C.pale}"/><path d="M250 96L250 52A44 44 0 1 1 206 96Z" style="fill:${GL};stroke:${GLS};stroke-width:2"/>${T(258, 112, '75', 'tx-b')}
      ${cap('げんりょうの 4ぶんの3 いじょう')}`,
  };
  F['vbm-uses'] = {
    alt: 'いろで わけた カレットは、びん・だんねつざい（グラスウール）・ほそうの ブロックに なる',
    svg: `${shards(50, 100)}${T(50, 128, 'カレット', 'tx-s')}${A('M80 90L130 50')}${A('M80 96H130')}${A('M80 104L130 146')}
      ${bot(160, 70, 0.4, { kind: 'beer' })}${T(220, 56, 'びん', 'tx-s')}
      <rect x="140" y="82" width="50" height="28" rx="6" style="fill:${C.yellow}"/>${T(240, 102, 'グラスウール', 'tx-s')}
      <rect x="140" y="134" width="22" height="16" style="fill:${C.brown}"/><rect x="164" y="134" width="22" height="16" style="fill:${C.gray}"/>${T(240, 148, 'ほそうの ブロック', 'tx-s')}
      ${cap('びんの ほかにも なる')}`,
  };
  F['vbm-co2'] = {
    alt: 'ソーダばいと せっかいせきは とかす ときに ぶんかいして にさんかたんそを だす',
    svg: `<rect x="70" y="90" width="180" height="70" rx="10" style="fill:#c9c2b8"/><rect x="86" y="110" width="148" height="40" rx="6" style="fill:${HOT}"/>
      ${[0, 1, 2].map(i => `<circle cx="${110 + i * 50}" cy="40" r="18" style="fill:#e8e8e8"/>${T(110 + i * 50, 45, 'CO2', 'tx-s')}`).join('')}${A('M135 86V64')}${A('M185 86V64')}
      ${T(160, 136, 'ソーダばい・せっかいせき', 'tx-s')}
      ${cap('とかすと CO2 が でる')}`,
  };
  F['vbm-co2-less'] = {
    alt: 'カレットを 76 つかうと、にさんかたんそは 28 へる',
    svg: `${bar(110, 56, 180, 30, '#cfcfcf', 'カレット なし', '')}${bar(110, 110, 130, 30, GL, 'カレット 76', '28 へる')}<rect x="240" y="110" width="50" height="30" rx="4" style="fill:none;stroke:${C.gray};stroke-dasharray:4 3"/>
      ${T(200, 40, 'CO2 の りょう', 'tx-s')}
      ${cap('カレットで CO2 が へる')}`,
  };
  F['vbm-look'] = {
    alt: 'まちの ごみの わけかたの ひょうを みて、びんが いくつの いろに わかれるか かぞえる',
    svg: `<rect x="40" y="30" width="130" height="140" rx="8" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${T(105, 54, 'ごみの わけかた', 'tx-s')}
      ${[0, 1, 2].map(i => `<rect x="56" y="${70 + i * 30}" width="20" height="20" rx="3" style="fill:${[GL, BR, GRN][i]};stroke:${GLS}"/><path d="M84 ${80 + i * 30}H150" style="stroke:${C.gray};stroke-width:3"/>`).join('')}
      ${kid(240, 90, 1)}${T(276, 76, '？', 'tx-b')}
      ${cap('いくつの いろかな')}`,
  };
  // ---------- つくりかた（vbk-） ----------
  F['bottle-making'] = {
    alt: 'とけた ガラスの かたまりを かたに おとし、くうきで ふくらませて びんに する',
    svg: `${gob(50, 70, 1.2)}${A('M50 96V120')}${mold(50, 120, 30, 50)}${A('M84 140H116')}${mold(160, 50, 64, 120)}${bot(160, 170, 0.9, { kind: 'beer', col: HOTL, st: HOT })}${A('M160 20V40')}${T(200, 30, 'くうき', 'tx-s')}
      ${A('M204 140H236')}${bot(270, 170, 0.9, { kind: 'beer' })}`,
  };
  F['vbk-step-melt'] = {
    alt: '1 げんりょうを ようかいろで 1600どちかくまで あつく して とかす。ろは 10〜16ねん つかえる',
    svg: `<rect x="40" y="60" width="240" height="90" rx="14" style="fill:#c9c2b8"/><rect x="60" y="86" width="200" height="50" rx="8" style="fill:${HOT}"/>${flame(100, 84, 0.8)}${flame(160, 84, 0.8)}${flame(220, 84, 0.8)}
      ${T(160, 40, '1600ど ちかく', 'tx')}${T(160, 170, 'ようかいろ', 'tx-s')}
      ${T(28, 28, '1', 'tx-b')}`,
  };
  F['vbk-step-gob'] = {
    alt: '2 とけた ガラスを きまった おもさの まるい はしらの かたまり「ゴブ」に きって、あらがたに おとす',
    svg: `<rect x="110" y="20" width="100" height="30" rx="6" style="fill:#c9c2b8"/><path d="M150 50H170V60H150Z" style="fill:${HOT}"/>
      <path d="M134 66L156 64M186 66L164 64" style="stroke:#4a4a4a;stroke-width:4;stroke-linecap:round"/>${gob(160, 96)}${A('M160 116V130')}
      ${mold(160, 134, 34, 40)}${T(250, 100, 'ゴブ', 'tx')}${T(250, 160, 'あらがた', 'tx-s')}
      ${T(28, 28, '2', 'tx-b')}`,
  };
  F['vbk-step-press'] = {
    alt: '3 ぼう「プランジャ」で おして、びんの もとの かたち「パリソン」を つくる',
    svg: `${mold(160, 70, 44, 90)}<path d="M138 160V100Q138 80 150 72H170Q182 80 182 100V160Z" style="fill:${HOT}"/><path d="M152 172V110Q152 100 160 100Q168 100 168 110V172Z" style="fill:${C.gray};stroke:#5f686b;stroke-width:2"/>${A('M160 196V178')}
      ${T(250, 110, 'パリソン', 'tx')}${T(250, 176, 'プランジャ', 'tx-s')}
      ${T(28, 28, '3', 'tx-b')}`,
  };
  F['vbk-step-flip'] = {
    alt: '4 パリソンを 180ど ひっくりかえして「しあげがた」に うつす。じぶんの おもさで そこまで のびる',
    svg: `<g transform="translate(80 110) rotate(180)"><path d="M-20 30V-10Q-20 -28 -10 -34H10Q20 -28 20 -10V30Z" style="fill:${HOT}"/></g>
      <path d="M110 60Q160 10 200 60" class="arw" style="fill:none"/>${T(155, 30, '180ど', 'tx-s')}
      ${mold(240, 50, 60, 120)}<path d="M220 60H260V70Q262 90 262 130Q250 150 240 150Q228 150 218 130Q218 90 220 70Z" style="fill:${HOT}"/>${A('M240 120V146')}
      ${T(240, 190, 'しあげがた', 'tx-s')}${T(28, 28, '4', 'tx-b')}`,
  };
  F['vbk-step-blow'] = {
    alt: '5 くちから たかい あつりょくの くうきを ふきこみ、かたに おしつけて びんの かたちに する',
    svg: `${mold(160, 44, 64, 130)}${bot(160, 174, 1, { kind: 'beer', col: HOTL, st: HOT })}${A('M160 14V40')}${A('M140 110H112')}${A('M180 110H208')}
      ${T(240, 26, 'くうき', 'tx-s')}${T(268, 150, 'かなかた', 'tx-s')}
      ${T(28, 28, '5', 'tx-b')}`,
  };
  F['vbk-step-fast'] = {
    alt: '6 1ぽんは やく すうびょう。おおいと 1だいで 1ぷんに 600ぼん いじょう',
    svg: `${[0, 1, 2, 3, 4, 5].map(i => bot(50 + i * 44, 156, 0.6, { kind: 'beer', col: i < 2 ? HOTL : GL, st: i < 2 ? HOT : GLS })).join('')}<rect x="20" y="156" width="290" height="10" rx="5" style="fill:${C.gray}"/>${A('M40 170H290')}
      ${T(160, 40, '1ぷんに 600ぼん いじょう', 'tx')}
      ${T(28, 28, '6', 'tx-b')}`,
  };
  F['vbk-step-anneal'] = {
    alt: '7 「じょれいろ」で ゆっくり さます。うすい どうは あつい そこより はやく ひえて、ひずみが のこると われる',
    svg: `<rect x="20" y="70" width="280" height="80" rx="12" style="fill:#f6e3cf;stroke:${C.orange};stroke-width:2"/>
      ${[0, 1, 2, 3, 4].map(i => bot(60 + i * 50, 140, 0.45, { kind: 'beer', col: [HOTL, '#f0d5b0', '#e6ddc8', '#dde5e3', GL][i], st: GLS })).join('')}${A('M40 164H280')}
      ${T(60, 60, 'あつい', 'tx-s')}${T(260, 60, 'つめたい', 'tx-s')}${T(160, 184, 'ゆっくり（やく 60ぷん）', 'tx-s')}
      ${T(28, 28, '7', 'tx-b')}`,
  };
  F['vbk-knurl'] = {
    alt: 'びんの そこの じめんに ふれる わの ところに、ちいさな とっき「ナーリング」が ある',
    svg: `<ellipse cx="160" cy="96" rx="110" ry="56" style="fill:${GL};stroke:${GLS};stroke-width:3"/><ellipse cx="160" cy="96" rx="84" ry="40" style="fill:#e8f2f5;stroke:${GLS};stroke-width:1.5"/>
      ${Array.from({ length: 36 }, (_, i) => { const a = i * 10 * Math.PI / 180; return `<circle cx="${(160 + 97 * Math.cos(a)).toFixed(1)}" cy="${(96 + 48 * Math.sin(a)).toFixed(1)}" r="2.6" style="fill:${GLS}"/>`; }).join('')}
      ${T(160, 100, 'ナーリング', 'tx')}
      ${cap('そこの わに ちいさな つぶつぶ')}`,
  };
  F['vbk-conveyor'] = {
    alt: 'できた ばかりの びんは コンベヤに ふれて、そこに こまかい きずが できやすい。でこぼこの もようで ふせぐ',
    svg: `<rect x="20" y="130" width="280" height="12" rx="6" style="fill:${C.gray}"/>${[0, 1, 2].map(i => `<circle cx="${50 + i * 110}" cy="136" r="5" style="fill:#7d878b"/>`).join('')}
      ${bot(90, 130, 0.7, { kind: 'beer', col: HOTL, st: HOT })}${A('M120 100H150')}${bot(230, 130, 0.7, { kind: 'beer' })}
      ${[0, 1, 2, 3, 4].map(i => `<circle cx="${216 + i * 7}" cy="128" r="2" style="fill:${GLS}"/>`).join('')}${ok(272, 70, 12)}
      ${cap('でこぼこで そこの きずを ふせぐ')}`,
  };
  F['vbk-thin'] = {
    alt: '900ミリリットルの ぎゅうにゅうびんは 460グラムから 280グラムに。どうの あつさは 3.0ミリから 1.8ミリに',
    svg: `${bot(90, 160, 1.15, { kind: 'milk', sw: 7 })}${bot(230, 160, 1.15, { kind: 'milk', sw: 4 })}${A('M134 100H186')}
      ${T(90, 182, '460g・3.0mm', 'tx-s')}${T(230, 182, '280g・1.8mm', 'tx-s')}
      ${T(160, 24, 'やく 4わり かるく', 'tx-s')}`,
  };
  F['vbk-sim'] = {
    alt: 'あつさが 1.5ミリより うすいと、ぶつかった ところの ちからが きゅうに おおきく なる。コンピューターで けいさんして しらべる',
    svg: `<rect x="30" y="40" width="130" height="100" rx="8" style="fill:#2f3d55"/><rect x="80" y="140" width="30" height="16" style="fill:${C.gray}"/>
      ${bot(95, 130, 0.62, { kind: 'beer', col: '#2f3d55', st: C.yellow })}
      <path d="M190 150H300M190 150V40" style="stroke:${C.gray};stroke-width:2"/><path d="M200 140Q260 136 270 100Q278 70 284 46" style="fill:none;stroke:${C.red};stroke-width:3"/>
      ${T(245, 170, 'うすい →', 'tx-s')}${T(214, 40, 'ちから', 'tx-s')}
      ${cap('1.5mm より うすいと あぶない')}`,
  };
  F['vbk-pet'] = {
    alt: 'ガラスびんも ペットボトルも、さきに ちいさな もとの かたちを つくり、かたの なかで くうきで ふくらませる',
    svg: `<path d="M50 60Q50 40 60 40H70Q80 40 80 60V100Q65 112 50 100Z" style="fill:${HOT}"/>${A('M90 80H118')}${bot(150, 130, 0.75, { kind: 'beer' })}${T(100, 160, 'ガラスびん', 'tx-s')}
      <path d="M200 60V96Q210 106 220 96V60Z" style="fill:#bfe0ea;stroke:${C.blue};stroke-width:2"/><rect x="198" y="52" width="24" height="10" style="fill:${C.blue}"/>${A('M230 80H250')}
      <path d="M262 130V80Q262 70 272 66V52H284V66Q294 70 294 80V130Z" style="fill:#eef6f8;stroke:${C.blue};stroke-width:2"/>${T(250, 160, 'ペットボトル', 'tx-s')}
      ${cap('ちいさな もとを ふくらませる')}`,
  };
  F['vbk-look'] = {
    alt: 'テーブルに おいた びんの そこの ふちを よこから のぞいて、つぶつぶを さがす',
    svg: `${table(140)}${bot(120, 140, 0.8, { kind: 'jar', water: 40, wcol: C.orange })}${bot(220, 140, 0.8, { kind: 'beer', col: BR, st: BRS })}
      ${eye(40, 130)}${A('M58 132H86')}${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${100 + i * 8}" cy="138" r="2" style="fill:${GLS}"/>`).join('')}
      ${cap('そこの ふちの つぶつぶを みよう')}`,
  };

  // ---------- おと（vbp-） ----------
  const spoon = (x, y, r = -30) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="0" y="-3" width="60" height="6" rx="3" style="fill:${C.brown}"/><ellipse cx="-6" cy="0" rx="10" ry="7" style="fill:${C.brown}"/></g>`;
  const waves = (x, y, n = 3, gap = 8, col = C.blue) => Array.from({ length: n }, (_, i) => `<path d="M${x + i * gap} ${y - 10 - i * 3}q6 ${10 + i * 3} 0 ${20 + i * 6}" style="fill:none;stroke:${col};stroke-width:2.5"/>`).join('');
  F['vbp-tap'] = {
    alt: 'みずが すくない びんと おおい びんを きの スプーンで たたく。たかいのは みずが すくない ほう',
    svg: `${bot(90, 160, 1, { water: 34 })}${bot(220, 160, 1, { water: 100 })}${spoon(40, 110, -20)}${spoon(170, 110, -20)}
      ${waves(122, 80)}${T(150, 50, 'たかい', 'tx-s')}${waves(252, 80, 3, 14)}${T(280, 50, 'ひくい', 'tx-s')}
      ${cap('たたくと みずが すくない ほうが たかい')}`,
  };
  F['vbp-tap-why'] = {
    alt: 'たたくと ガラスが ふるえる。みずが おおいと ガラスが ふるえにくく、ゆっくり ふるえて ひくい おと',
    svg: `${bot(90, 160, 1, { water: 34 })}<path d="M58 70V150M122 70V150" style="stroke:${C.red};stroke-width:2;stroke-dasharray:3 3"/>${T(90, 184, 'ブルブル はやい', 'tx-s')}
      ${bot(230, 160, 1, { water: 100 })}<path d="M200 80V150M260 80V150" style="stroke:${C.red};stroke-width:2;stroke-dasharray:8 6"/>${T(230, 184, 'ゆっくり', 'tx-s')}
      ${T(160, 28, 'ふるえるのは ガラス', 'tx-s')}`,
  };
  F['vbp-blow'] = {
    alt: 'くちを よこから ふくと、みずが おおい ほうが たかい。なかの くうきが すくないから',
    svg: `${bot(90, 170, 1, { water: 34 })}${bot(220, 170, 1, { water: 100 })}${A('M40 40H80')}${A('M170 40H210')}
      ${T(90, 110, 'くうき おおい', 'tx-s')}${T(275, 80, 'くうき', 'tx-s')}${T(275, 100, 'すくない', 'tx-s')}${T(90, 192, 'ひくい', 'tx-s')}${T(220, 192, 'たかい', 'tx-s')}`,
  };
  F['vbp-spring'] = {
    alt: 'くびの くうきが おもり、どうの くうきが ばね。おもりが ばねに つながったように いったり きたり',
    svg: `${bot(80, 176, 1.1)}<rect x="70" y="40" width="20" height="26" style="fill:${C.orange}"/><path d="M80 70q14 6 0 12t0 12t0 12t0 12t0 12" style="fill:none;stroke:${C.blue};stroke-width:3"/>${A('M98 44V30')}${A('M98 60V74')}
      <rect x="190" y="40" width="40" height="30" style="fill:${C.orange}"/><path d="M210 70q16 6 0 12t0 12t0 12t0 12t0 12" style="fill:none;stroke:${C.blue};stroke-width:3"/><rect x="180" y="130" width="60" height="8" style="fill:${C.gray}"/>
      ${T(270, 58, 'おもり', 'tx-s')}${T(270, 104, 'ばね', 'tx-s')}
      ${cap('くびの くうきが いったり きたり')}`,
  };
  F['vbp-small-room'] = {
    alt: 'みずを たすと くうきの へやが せまく なり、ばねが かたく なって はやく ふるえる',
    svg: `${bot(90, 176, 1.1, { water: 30 })}<path d="M80 74q12 5 0 10t0 10t0 10t0 10t0 10t0 10t0 10" style="fill:none;stroke:${C.blue};stroke-width:3"/>${T(90, 194, 'ひろい へや', 'tx-s')}
      ${bot(230, 176, 1.1, { water: 96 })}<path d="M220 74q16 3 0 6t0 6t0 6" style="fill:none;stroke:${C.red};stroke-width:3"/>${T(230, 194, 'せまい へや', 'tx-s')}
      ${T(160, 24, 'せまい ほど かたい ばね', 'tx-s')}`,
  };
  F['vbp-130hz'] = {
    alt: '1リットルの びんで くびの だんめん 3へいほうセンチ、ながさ 5センチなら やく 130ヘルツ。まんなかの ドの ひとつ したの ド ちかく',
    svg: `${bot(70, 170, 1.1)}${T(70, 190, '1リットル', 'tx-s')}
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${140 + i * 20}" y="80" width="19" height="70" style="fill:${i === 0 ? C.yellow : '#ffffff'};stroke:${C.gray};stroke-width:1.5"/>`).join('')}${[0, 1, 3, 4, 5].map(i => `<rect x="${153 + i * 20}" y="80" width="12" height="42" style="fill:#4a4a4a"/>`).join('')}
      ${T(150, 170, 'ド', 'tx-s')}${T(220, 50, 'やく 130ヘルツ', 'tx')}`,
  };
  F['vbp-others'] = {
    alt: 'せまい くちと くうきの へやが あると おとが でる。ギターの どう、やかんの ふえ、みみに あてた かい',
    svg: `<ellipse cx="60" cy="120" rx="34" ry="44" style="fill:${C.orange}"/><circle cx="60" cy="110" r="12" style="fill:#5b4636"/><rect x="54" y="20" width="12" height="60" style="fill:${C.brown}"/>${T(60, 182, 'ギター', 'tx-s')}
      <path d="M130 150Q126 100 160 96Q194 100 190 150Z" style="fill:${C.gray}"/><path d="M188 120L214 100" style="stroke:${C.gray};stroke-width:8"/><rect x="146" y="88" width="28" height="8" rx="3" style="fill:#5f686b"/>${T(170, 182, 'やかん', 'tx-s')}
      <path d="M250 150Q236 110 262 96Q296 92 292 130Q288 156 250 150Z" style="fill:${C.pink}"/><path d="M262 110q14 -4 18 10q-2 14 -16 12" style="fill:none;stroke:#b87c86;stroke-width:2"/>${T(266, 182, 'かい', 'tx-s')}
      ${T(160, 30, 'くちと くうきの へや', 'tx-s')}`,
  };

  // ---------- いろ（vbc-） ----------
  F['bottle-color'] = {
    alt: 'ちゃいろの ビールびんが ひかりを ふせいで いる',
    svg: `${sun(50, 46, 18)}${uvRay(70, 60, 150, 100)}${uvRay(70, 70, 150, 120)}${bot(180, 176, 1.1, { col: BR, st: BRS, water: 90, wcol: C.yellow, cap: C.yellow })}
      ${cap('ちゃいろで ひかりを ふせぐ')}`,
  };
  F['vbc-three'] = {
    alt: 'たべものや おさけを いためる もとは、ひかり・おんど・さんその 3つ',
    svg: `${sun(60, 70, 18)}${T(60, 130, 'ひかり', 'tx')}<rect x="150" y="40" width="20" height="70" rx="10" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><circle cx="160" cy="112" r="14" style="fill:${C.red}"/>${T(160, 150, 'おんど', 'tx')}
      ${chip(260, 76, 'O2', '#e8e8e8', 28, 'tx')}${T(260, 130, 'さんそ', 'tx')}
      ${cap('いためる もとは 3つ')}`,
  };
  F['vbc-change'] = {
    alt: 'ひかりが あたると、いやな におい・にがみ・いろが つくなどの へんかが おこる',
    svg: `${sun(50, 50, 16)}${uvRay(68, 62, 110, 90)}${bot(140, 170, 0.9, { col: GL, water: 80, wcol: C.yellow })}
      ${face(250, 90, 1.3, { mouth: 'sour' })}<path d="M200 70q6 -8 0 -16M212 66q6 -8 0 -16" style="fill:none;stroke:${C.gray};stroke-width:2"/>
      ${cap('におい・にがみ・いろが かわる')}`,
  };
  F['vbc-uv'] = {
    alt: 'しなしつを わるく するのは ひかり ぜんぶでは なく しがいせん',
    svg: `${sun(50, 100, 22)}<path d="M80 70L280 70" style="stroke:${C.yellow};stroke-width:6"/>${T(180, 60, 'みえる ひかり', 'tx-s')}
      ${uvRay(80, 130, 280, 130)}${T(180, 156, 'しがいせん', 'tx')}${ng(296, 130, 10)}
      ${cap('わるいのは しがいせん')}`,
  };
  F['vbc-test'] = {
    alt: 'いろいろな いろの びんで しがいせんの とおりやすさを くらべると、ちゃいろが いちばん とおさなかった',
    svg: `${bot(60, 160, 0.8)}${bot(160, 160, 0.8, { col: GRN, st: GRNS })}${bot(260, 160, 0.8, { col: BR, st: BRS })}
      ${uvRay(20, 70, 50, 120)}${A('M70 130L90 150')}${uvRay(120, 70, 150, 120)}${A('M170 130L184 144')}${uvRay(220, 70, 248, 110)}${T(60, 186, 'とおる', 'tx-s')}${T(160, 186, 'すこし', 'tx-s')}${T(260, 186, 'いちばん すくない', 'tx-s')}`,
  };
  F['vbc-shade'] = {
    alt: 'ちゃいろでも ひゃくパーセントは ふせげないので、すずしく くらい ところに しまう',
    svg: `<rect x="160" y="40" width="130" height="130" rx="8" style="fill:#5b4636"/><rect x="170" y="50" width="110" height="110" rx="4" style="fill:#3a2e24"/>${bot(225, 150, 0.7, { col: BR, st: BRS })}
      ${sun(50, 50, 16)}${uvRay(68, 66, 120, 110)}${bot(100, 160, 0.7, { col: BR, st: BRS })}${T(100, 184, 'ひなたは ×', 'tx-s')}${T(225, 184, 'くらい ところ', 'tx-s')}`,
  };
  F['vbc-share'] = {
    alt: 'びんの いろの わりあい。むしょく 45、ちゃいろ 43、その ほか 12',
    svg: `${bot(70, 150, 1)}${bot(160, 150, 1, { col: BR, st: BRS })}${bot(250, 150, 1, { col: GRN, st: GRNS })}
      ${T(70, 176, 'むしょく 45', 'tx-s')}${T(160, 176, 'ちゃいろ 43', 'tx-s')}${T(250, 176, 'その ほか 12', 'tx-s')}`,
  };
  F['vbc-shades'] = {
    alt: 'ちゃいろの びんは うすく すると いろの みえかたが かわる。ビールがいしゃごとに ちゃいろの きじゅんが ちがう',
    svg: `${bot(50, 150, 0.8, { col: '#7d5530', st: BRS })}${bot(120, 150, 0.8, { col: BR, st: BRS })}${bot(190, 150, 0.8, { col: '#b8875a', st: BRS })}${bot(260, 150, 0.8, { col: '#8a5a2c', st: BRS })}
      ${T(160, 30, 'おなじ ちゃいろでも ちがう', 'tx-s')}
      ${cap('かいしゃごとに ちゃいろが ちがう')}`,
  };
  F['vbc-sort'] = {
    alt: 'くだいた カレットは むしょく・ちゃいろ・その ほかの いろに わける',
    svg: `${[[GL, GLS, 'むしょく'], [BR, BRS, 'ちゃいろ'], [GRN, GRNS, 'その ほか']].map(([c, s, n], i) => `<path d="M${40 + i * 100} 100H${120 + i * 100}L${110 + i * 100} 160H${50 + i * 100}Z" style="fill:#eef1f2;stroke:${C.gray};stroke-width:2"/>${shards(80 + i * 100, 140, c, s)}${T(80 + i * 100, 88, n, 'tx-s')}`).join('')}
      ${cap('いろで わける')}`,
  };
  F['vbc-ketchup'] = {
    alt: 'ケチャップの チューブは、さんそを とおさない 5つの そうを かさねて なかみを まもる',
    svg: `<path d="M60 60Q60 40 90 40H130Q160 40 160 60V150Q110 170 60 150Z" style="fill:${C.red}"/><rect x="96" y="20" width="28" height="22" rx="4" style="fill:#ffffff;stroke:${C.gray}"/>
      ${[0, 1, 2, 3, 4].map(i => `<rect x="200" y="${60 + i * 16}" width="90" height="14" style="fill:${[C.yellow, C.pale, C.blue, C.pale, C.yellow][i]}"/>`).join('')}${T(245, 160, '5つの そう', 'tx-s')}${A('M164 100H194')}
      ${chip(40, 120, 'O2', '#e8e8e8', 18)}${ng(40, 120, 18)}
      ${cap('いれもので なかみを まもる')}`,
  };
  F['vbc-look'] = {
    alt: 'おみせの たなで ビールや にほんしゅの びんの いろを みて、ちゃいろが いくつ あるか かぞえる',
    svg: `<rect x="20" y="140" width="280" height="8" style="fill:${C.brown}"/><rect x="20" y="60" width="280" height="6" style="fill:${C.brown}"/>
      ${[BR, GRN, BR, GL, BR].map((c, i) => bot(50 + i * 56, 140, 0.55, { col: c, st: c === BR ? BRS : c === GRN ? GRNS : GLS })).join('')}
      ${T(160, 40, 'ちゃいろは いくつ？', 'tx')}
      ${cap('たなの びんを かぞえよう')}`,
  };
  // ---------- れきし（vbh-） ----------
  const pipe = (x, y, len = 110, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="0" y="-3" width="${len}" height="6" rx="3" style="fill:#7d878b"/></g>`;
  const person = (x, y, s = 1, o = {}) => adult(x, y, s, o);
  F['bottle-history'] = {
    alt: 'くだの さきの ガラスに いきを ふきこむ ひとと、びんを つくる きかい',
    svg: `${person(60, 50, 0.9, { shirt: C.blue })}${pipe(80, 66, 70)}<circle cx="160" cy="66" r="14" style="fill:${HOT}"/>
      <rect x="200" y="60" width="100" height="90" rx="8" style="fill:${C.gray}"/>${[0, 1, 2].map(i => bot(222 + i * 28, 140, 0.35)).join('')}
      ${cap('ふく ひとから きかいへ')}`,
  };
  F['vbh-mesopotamia'] = {
    alt: '4000ねん いじょう まえ、メソポタミアで すなと アルカリを まぜて ガラスが つくられた',
    svg: `${sandPile(70, 130)}${T(70, 150, 'すな', 'tx-s')}${T(130, 110, '＋', 'tx-b')}${sandPile(190, 130, '#ffffff', C.gray)}${T(190, 150, 'アルカリ', 'tx-s')}${A('M230 110H254')}<circle cx="280" cy="106" r="18" style="fill:${GRN};opacity:.8"/>
      ${yearTag(160, 50, '4000ねん いじょう まえ')}
      ${cap('メソポタミアで うまれた')}`,
  };
  F['vbh-core'] = {
    alt: 'ふきガラスの まえは、あとで とりのぞく しんの まわりに ガラスを まいて うつわを つくった。じかんが かかった',
    svg: `<rect x="90" y="40" width="8" height="120" rx="3" style="fill:#7d878b"/><path d="M76 70Q76 52 94 52Q112 52 112 70V130Q94 146 76 130Z" style="fill:#c9b79a"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M74 ${72 + i * 10}Q94 ${78 + i * 10} 114 ${72 + i * 10}" style="fill:none;stroke:${[C.blue, C.yellow][i % 2]};stroke-width:5"/>`).join('')}
      ${clockF(220, 80)}${T(220, 130, 'じかんが かかる', 'tx-s')}
      ${cap('しんの まわりに まく')}`,
  };
  F['vbh-blowpipe'] = {
    alt: 'きげんぜん 1せいき、くだの さきに ガラスを まきとって いきで ふくらませる ふきガラスが うまれた',
    svg: `${person(60, 40, 1, { shirt: C.green })}${pipe(84, 60, 110)}<circle cx="214" cy="60" r="${26}" style="fill:${HOT}"/><path d="M200 50q14 -8 24 4" style="fill:none;stroke:#ffffff;stroke-width:3"/>
      ${A('M100 44H150')}${yearTag(230, 140, 'きげんぜん 1せいき')}
      ${cap('いきで ふくらませる')}`,
  };
  F['vbh-shosoin'] = {
    alt: 'しょうそういんの「はくるりのへい」は、にほんに のこる いちばん ふるい ガラスびん',
    svg: `<path d="M100 130H220L200 110H120Z" style="fill:${C.brown}"/><path d="M110 110V70L160 46L210 70V110Z" style="fill:#c9a27a"/>
      <path d="M160 46L96 72H224Z" style="fill:#5b4636"/>${bot(270, 160, 0.6, { kind: 'wine', col: '#f4f7f6' })}
      ${T(160, 160, 'しょうそういん', 'tx-s')}
      ${cap('いちばん ふるい ガラスびん')}`,
  };
  F['vbh-hand'] = {
    alt: 'きかいの まえは、しょくにんが とけた ガラスを きんぞくの かたに ふきこんで 1ぽんずつ つくった',
    svg: `${person(70, 40, 1, { shirt: C.blue })}${pipe(94, 70, 76, 30)}${mold(190, 96, 40, 64)}${bot(190, 160, 0.55, { kind: 'beer', col: HOTL, st: HOT })}
      ${T(260, 80, '1ぽんずつ', 'tx-s')}
      ${cap('かたに ふきこむ')}`,
  };
  F['vbh-boy'] = {
    alt: 'マイケル・オーエンスは 10さいで ガラスこうじょうで はたらいた。あつく、きつく、あぶない しごと',
    svg: `${kid(110, 70, 1.1, { shirt: C.brown })}<rect x="180" y="80" width="110" height="80" rx="10" style="fill:#c9c2b8"/><rect x="200" y="100" width="70" height="40" rx="20" style="fill:${HOT}"/>
      ${drop(140, 70, 1, C.water)}${yearTag(110, 40, '10さい')}
      ${cap('こどもも はたらいて いた')}`,
  };
  F['vbh-owens'] = {
    alt: '1903ねん、オーエンスが しょうぎょうてきに せいこうした はじめての ぜんじどう せいびんきを つくった',
    svg: `<circle cx="160" cy="110" r="60" style="fill:${C.gray}"/>${[0, 1, 2, 3, 4, 5].map(i => { const a = i * 60 * Math.PI / 180; return `<rect x="${(160 + 52 * Math.cos(a) - 10).toFixed(1)}" y="${(110 + 52 * Math.sin(a) - 16).toFixed(1)}" width="20" height="32" rx="4" style="fill:#7d878b"/>`; }).join('')}<circle cx="160" cy="110" r="16" style="fill:#5f686b"/>
      ${bot(280, 170, 0.55)}${yearTag(60, 40, '1903ねん')}
      ${cap('ぜんじどうの きかい')}`,
  };
  F['vbh-ar'] = {
    alt: 'AR がたは 1にちに へいきん 50400ぼん。1912ねんごろから びんが やすく たくさん でまわった',
    svg: `${[0, 1, 2, 3, 4, 5, 6].map(i => bot(46 + i * 38, 160, 0.45)).join('')}${[0, 1, 2, 3, 4, 5, 6].map(i => bot(64 + i * 38, 108, 0.45)).join('')}
      ${T(160, 34, '1にち 50400ぽん', 'tx')}
      ${cap('やすく たくさん')}`,
  };
  F['vbh-children'] = {
    alt: '1913ねん、ぜんこく じどうろうどう いいんかいは、きかいが ほうりつより こどもの ろうどうを なくしたと のべた',
    svg: `${kid(80, 70, 1)}${kid(130, 76, 0.9, { shirt: C.pink })}<path d="M180 120L220 120" class="arw"/>
      <rect x="230" y="60" width="70" height="90" rx="8" style="fill:${C.gray}"/>${bot(265, 140, 0.4)}${yearTag(160, 40, '1913ねん')}
      ${cap('こどもは がっこうへ')}`,
  };
  F['vbh-is'] = {
    alt: '1912ねん ガラスを きって おくる そうち、1924ねん ヘンリー・イングルの IS マシン。くかくが べつべつに うごく',
    svg: `${[0, 1, 2, 3].map(i => `<rect x="${40 + i * 62}" y="80" width="54" height="80" rx="6" style="fill:${C.gray}"/>${bot(67 + i * 62, 150, 0.4)}${gob(67 + i * 62, 60 - (i % 2) * 10, 0.6)}`).join('')}
      ${yearTag(80, 30, '1912ねん')}${yearTag(240, 30, '1924ねん')}
      ${cap('くかくが べつべつに うごく')}`,
  };
  F['vbh-today'] = {
    alt: 'いまも ゴブを かたに おとして くうきで ふくらませる。1だいで 1ぷんに 600ぼん いじょう',
    svg: `${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${20 + i * 36}" y="70" width="32" height="70" rx="4" style="fill:${C.gray}"/>`).join('')}${[0, 1, 2, 3, 4, 5, 6, 7].map(i => bot(36 + i * 36, 168, 0.3)).join('')}
      ${T(160, 40, '1ぷんに 600ぼん いじょう', 'tx')}
      ${cap('いまの こうじょう')}`,
  };
  F['vbh-shinagawa'] = {
    alt: '1873ねん、にわまさつねが とうきょう・しながわに にほん はじめての せいようしきの ガラスこうじょう「こうぎょうしゃ」を つくった',
    svg: `<rect x="80" y="70" width="160" height="80" style="fill:#c9a27a"/><path d="M70 72L160 34L250 72Z" style="fill:#5b4636"/><rect x="210" y="20" width="18" height="50" style="fill:#7d5a39"/>
      ${[0, 1, 2].map(i => `<rect x="${100 + i * 46}" y="90" width="28" height="30" style="fill:${C.waterL}"/>`).join('')}${yearTag(160, 172, '1873ねん しながわ')}`,
  };
  F['vbh-beer'] = {
    alt: '1888ねん、しながわ ガラスがいしゃが にほんで はじめて ビールびんを たいりょうに つくった',
    svg: `${[0, 1, 2, 3, 4, 5].map(i => bot(50 + i * 44, 150, 0.6, { col: BR, st: BRS })).join('')}${yearTag(160, 34, '1888ねん')}
      ${cap('にほんで はじめての ビールびん')}`,
  };
  F['vbh-table'] = {
    alt: 'ねんぴょう。4000ねん いじょう まえ ガラス、きげんぜん 1せいき ふきガラス、1888ねん にほんの ビールびん、1903ねん オーエンス、1912ねん ゴブ、1924ねん IS マシン',
    svg: `<path d="M20 100H300" style="stroke:${C.gray};stroke-width:4"/>
      ${[['むかし', 'ガラス'], ['1せいき', 'ふく'], ['1888', 'ビール'], ['1903', 'じどう'], ['1924', 'IS']].map(([y, w], i) => `<circle cx="${40 + i * 60}" cy="100" r="8" style="fill:${[GRN, HOT, BR, C.gray, C.blue][i]}"/>${T(40 + i * 60, 80, y, 'tx-s')}${T(40 + i * 60, 128, w, 'tx-s')}`).join('')}
      ${cap('すこしずつ いまの かたちへ')}`,
  };
  F['vbh-look'] = {
    alt: 'おなじ しょうひんの びんを 2ほん ならべて、かたちや たかさが そっくりか よこから くらべる',
    svg: `${table(150)}${bot(120, 150, 0.95, { kind: 'jar', water: 60, wcol: C.red })}${bot(200, 150, 0.95, { kind: 'jar', water: 60, wcol: C.red })}
      <path d="M80 54H240" style="stroke:${C.red};stroke-width:2;stroke-dasharray:6 4"/>${eye(40, 100)}
      ${cap('そっくり おなじ かな')}`,
  };

  // ---------- ことば（vbw-） ----------
  F['bottle-words'] = {
    alt: '「瓶」の じは「びん」「かめ」「へい」と よむ',
    svg: `<text x="90" y="120" text-anchor="middle" class="tx-b" style="font-size:72px">瓶</text>
      ${chip(200, 60, 'びん', GL, 28, 'tx')}${chip(260, 110, 'かめ', C.pale, 28, 'tx')}${chip(200, 160, 'へい', C.pink, 28, 'tx')}`,
  };
  F['vbw-readings'] = {
    alt: '「瓶」の おんよみは ビン（とうおん）、ヘイ（かんおん）、ビョウ（ごおん）。くんよみは かめ',
    svg: `<text x="60" y="130" text-anchor="middle" class="tx-b" style="font-size:72px">瓶</text>
      ${[['ビン', 'とうおん'], ['ヘイ', 'かんおん'], ['ビョウ', 'ごおん'], ['かめ', 'くんよみ']].map(([a, b], i) => `<rect x="130" y="${24 + i * 40}" width="170" height="32" rx="8" style="fill:${[GL, C.pale, C.pink, '#e8e8e8'][i]}"/>${T(170, 46 + i * 40, a, 'tx')}${T(250, 46 + i * 40, b, 'tx-s')}`).join('')}`,
  };
  F['vbw-toon'] = {
    alt: 'とうおんは、ごおん・かんおんの あとで ちゅうごくから つたわった よみかた。しょうにんや ぜんの おぼうさんが つたえた',
    svg: `<path d="M30 140Q160 40 290 140" style="fill:none;stroke:${C.blue};stroke-width:3;stroke-dasharray:8 6"/>${A('M270 126L290 140')}
      ${T(50, 170, 'ちゅうごく', 'tx-s')}${T(270, 170, 'にほん', 'tx-s')}<path d="M140 100L160 80L180 100Z" style="fill:${C.brown}"/><rect x="138" y="100" width="44" height="14" rx="4" style="fill:${C.brown}"/>
      ${T(160, 40, 'あとから きた よみかた', 'tx-s')}
      ${cap('いす の「す」も おなじ なかま')}`,
  };
  F['vbw-kame'] = {
    alt: '「かめ」は そこが ふかく くちの ひろい つちや やきものの うつわ。715ねんごろの ほんに でて くる',
    svg: `<path d="M70 60H150Q170 80 166 120Q160 160 110 162Q60 160 54 120Q50 80 70 60Z" style="fill:#b0835a"/><ellipse cx="110" cy="60" rx="40" ry="8" style="fill:#7d5a39"/>${T(110, 186, 'かめ（くち ひろい）', 'tx-s')}
      ${bot(240, 162, 0.9)}${T(240, 186, 'びん（くち ほそい）', 'tx-s')}`,
  };
  F['vbw-bin'] = {
    alt: '「びん」は えきたいを いれる ガラスなどの うつわ。とくに ほそながく くちの せまい もの。1563ねんの ほんに でて くる',
    svg: `${bot(90, 170, 1.1, { kind: 'wine', water: 70 })}<path d="M78 30H102" style="stroke:${C.red};stroke-width:3"/>${A('M120 32H150')}${T(200, 36, 'くちが せまい', 'tx-s')}
      <rect x="170" y="90" width="110" height="60" rx="4" style="fill:${C.pale}"/>${T(225, 116, 'ぎょくじんしょう', 'tx-s')}${T(225, 138, '1563ねん', 'tx-s')}`,
  };
  F['vbw-hei'] = {
    alt: '「へい」は どうが ほそながく くちの ちいさな つぼ。しょうそういんの「はくるりのへい」',
    svg: `${bot(110, 170, 1, { kind: 'wine', col: '#f4f7f6' })}${T(110, 192, 'はくるりのへい', 'tx-s')}
      <rect x="190" y="70" width="100" height="60" rx="4" style="fill:${C.pale}"/>${T(240, 96, '1072〜73ねんの', 'tx-s')}${T(240, 118, 'ほんに でる', 'tx-s')}`,
  };
  F['vbw-cask'] = {
    alt: 'えいごの bottle は、ラテンごの buttis（たる）に「ちいさい」が ついた ことば',
    svg: `<ellipse cx="90" cy="100" rx="52" ry="60" style="fill:${C.brown}"/><path d="M42 70H138M42 130H138" style="stroke:#5b4636;stroke-width:5"/>${T(90, 186, 'buttis（たる）', 'tx-s')}
      ${A('M154 100H190')}${T(172, 86, 'ちいさい', 'tx-s')}${bot(240, 160, 0.9, { col: '#d9b98c', st: BRS })}${T(240, 186, 'bottle', 'tx-s')}`,
  };
  F['vbw-butler'] = {
    alt: 'しつじの butler も、もとは boteille（ワインの いれもの）の「さけの かかり」',
    svg: `${person(110, 40, 1, { shirt: '#3a3a3a' })}<rect x="140" y="110" width="50" height="6" rx="2" style="fill:${C.gray}"/>${bot(166, 110, 0.4, { kind: 'wine', col: GRN, st: GRNS })}
      ${T(250, 80, 'butler', 'tx')}${T(250, 110, 'さけの かかり', 'tx-s')}`,
  };
  F['vbw-baby'] = {
    alt: 'ほにゅうびんの いみの bottle は 1848ねんから きろくが ある',
    svg: `<rect x="130" y="70" width="60" height="100" rx="18" style="fill:#f4f7f6;stroke:${C.blue};stroke-width:2"/><rect x="128" y="56" width="64" height="16" rx="4" style="fill:${C.pink}"/><path d="M146 56Q146 30 160 26Q174 30 174 56Z" style="fill:${C.yellow}"/>
      <rect x="136" y="110" width="48" height="56" rx="10" style="fill:#ffffff"/>${yearTag(250, 110, '1848ねん')}
      ${cap('ほにゅうびんも bottle')}`,
  };
  F['vbw-look'] = {
    alt: 'じしょで「瓶」を ひいて、よみかたが いくつ あるか かぞえる。かびん、かめ、いっしょうびん',
    svg: `<rect x="30" y="40" width="130" height="120" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M95 40V160" style="stroke:${C.gray}"/>
      <text x="62" y="110" text-anchor="middle" class="tx-b" style="font-size:40px">瓶</text>${[0, 1, 2].map(i => `<path d="M106 ${70 + i * 24}H150" style="stroke:${C.gray};stroke-width:3"/>`).join('')}
      ${T(240, 60, 'かびん', 'tx-s')}${T(240, 100, 'かめ', 'tx-s')}${T(240, 140, 'いっしょうびん', 'tx-s')}
      ${cap('よみかたは いくつ？')}`,
  };
})();
