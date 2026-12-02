// 虫めがね（3）：れきし（セネカの水の玉 → 読書石 → メガネ → レーウェンフックのレンズ1枚の顕微鏡 → 日本）、
// かたち（シートルーペの同心円＝フレネルレンズ、灯台の光の歴史）。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const C = {
    ray: '#d9893f', lens: '#cde2e8', red: '#c9634e', green: '#2e8a63', leaf: '#7fb36a', skin: '#f3d9c2', hair: '#4a3b30',
    sun: '#e5b844', paper: '#fffdf8', wood: '#b0835a', handle: '#b0835a', robe: '#8a6a4a', stone: '#a9a49a', metal: '#b9b4a8'
  };
  const ln = d => `<path class="ln thin" d="${d}"/>`;
  const ray = (pts, w = 2, c = C.ray) => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/>`;
  const A = (d, c = '#8a8f94', w = 2) => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;marker-end:url(#ah)"/>`;
  const dot = (x, y, r = 3.5, c = '#33322e') => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${c}"/>`;
  const panel = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:#ffffff" opacity="0.55"/><rect class="ln thin s-soft" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  const no = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#c9634e"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}M${x + r * 0.4} ${y - r * 0.4}l${-r * 0.8} ${r * 0.8}" style="stroke:#fff;stroke-width:2.2;stroke-linecap:round"/>`;
  const lensV = (x, cy, h, b) => { const d = `M${x} ${cy - h / 2}Q${x + b * 2} ${cy} ${x} ${cy + h / 2}Q${x - b * 2} ${cy} ${x} ${cy - h / 2}Z`; return `<path d="${d}" style="fill:${C.lens}" opacity="0.9"/>${ln(d)}`; };
  const glassFront = (cx, cy, r, ang = 45, inner = '') => {
    const a = ang * Math.PI / 180, x1 = cx + Math.cos(a) * (r + 2), y1 = cy + Math.sin(a) * (r + 2), x2 = cx + Math.cos(a) * (r * 2.1), y2 = cy + Math.sin(a) * (r * 2.1);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:${C.handle};stroke-width:${Math.max(6, r * 0.28)};stroke-linecap:round"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" style="fill:${C.lens}" opacity="0.55"/>${inner}
      <circle cx="${cx}" cy="${cy}" r="${r}" style="fill:none;stroke:#5b5a52;stroke-width:${Math.max(3, r * 0.1)}"/>`;
  };
  const sun = (x, y, r = 14) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.sun}"/>${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${x + Math.cos(a) * (r + 4)} ${y + Math.sin(a) * (r + 4)}L${x + Math.cos(a) * (r + 10)} ${y + Math.sin(a) * (r + 10)}" style="stroke:${C.sun};stroke-width:2.4;stroke-linecap:round"/>`; }).join('')}`;
  const lines = (x, y, w, n, gap = 12, c = '#c9c2b3', sw = 4) => Array.from({ length: n }, (_, i) => `<path d="M${x} ${y + i * gap}H${x + w}" style="stroke:${c};stroke-width:${sw};stroke-dasharray:6 4"/>`).join('');
  const paperR = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="fill:${C.paper}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>`;
  // ひと（よこ・みぎむき）。robe で ふくの いろ
  const person = (x, y, s = 1, robe = C.robe, beard = false, hood = false) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-15 0Q-16 -50 0 -58Q16 -50 15 0Z" style="fill:${robe}"/>${ln('M-15 0Q-16 -50 0 -58Q16 -50 15 0Z')}
      <path d="M4 -44L18 -34" style="fill:none;stroke:${C.skin};stroke-width:6;stroke-linecap:round"/>
      <circle cx="0" cy="-70" r="13" style="fill:${C.skin}"/><circle class="ln thin" cx="0" cy="-70" r="13"/>
      ${hood ? `<path d="M-15 -66Q-16 -90 0 -88Q14 -88 12 -78Q2 -84 -6 -80Q-10 -72 -15 -66Z" style="fill:${robe}"/>` : `<path d="M-13 -70Q-15 -86 0 -85Q12 -86 12 -77Q3 -81 -4 -78Q-8 -74 -13 -70Z" style="fill:#9a978e"/>`}
      ${beard ? `<path d="M-2 -62Q6 -52 12 -62Q8 -58 -2 -62Z" style="fill:#9a978e"/>` : ''}
      <circle cx="7" cy="-71" r="1.6" style="fill:#33322e"/></g>`;
  // まるい ガラスの たまに みず
  const globe = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:#e8f2f5"/>
      <path d="M${cx - r * 0.97} ${cy + r * 0.2}A${r} ${r} 0 0 0 ${cx + r * 0.97} ${cy + r * 0.2}Z" style="fill:#9cc3d6" opacity="0.85"/>
      <circle class="ln thin" cx="${cx}" cy="${cy}" r="${r}"/>
      <path d="M${cx - r * 0.5} ${cy - r * 0.5}Q${cx - r * 0.3} ${cy - r * 0.75} ${cx} ${cy - r * 0.78}" style="fill:none;stroke:#fff;stroke-width:2.5;stroke-linecap:round"/>`;
  const stoneDome = (cx, base, w, h) => `<path d="M${cx - w / 2} ${base}Q${cx - w / 2} ${base - h} ${cx} ${base - h}Q${cx + w / 2} ${base - h} ${cx + w / 2} ${base}Z" style="fill:${C.lens}" opacity="0.85"/>${ln(`M${cx - w / 2} ${base}Q${cx - w / 2} ${base - h} ${cx} ${base - h}Q${cx + w / 2} ${base - h} ${cx + w / 2} ${base}Z`)}`;
  // とうだい
  const lighthouse = (x, base, s = 1, lit = true) => `<g transform="translate(${x} ${base}) scale(${s})">
      <path d="M-18 0L-11 -96H11L18 0Z" style="fill:#fffdf8"/><path d="M-16 -24H16L15 -36H-15ZM-13 -60H13L12 -72H-12Z" style="fill:#c9634e"/>${ln('M-18 0L-11 -96H11L18 0Z')}
      <rect x="-12" y="-112" width="24" height="16" style="fill:${lit ? '#f0e2b0' : '#cde2e8'}"/><rect class="ln thin" x="-12" y="-112" width="24" height="16"/>
      <path d="M-14 -112L0 -124L14 -112Z" style="fill:#5b5a52"/></g>`;

  // ===================== れきし =====================
  F['magnifying-glass-history'] = {
    alt: 'みずの ガラスだま → みがいた いしの どくしょせき → レンズ 1まいの けんびきょう',
    box: '0 0 320 190',
    svg: `${globe(52, 92, 34)}${T(52, 150, 'みずの たま', 'tx-s')}${T(52, 166, '1せいき', 'tx-s')}
      ${A('M94 92H112')}
      ${paperR(118, 96, 84, 30)}${lines(126, 106, 68, 2, 10)}${stoneDome(160, 112, 56, 34)}${T(160, 150, 'どくしょせき', 'tx-s')}${T(160, 166, '13せいき', 'tx-s')}
      ${A('M208 92H226')}
      <rect x="244" y="54" width="44" height="76" rx="4" style="fill:${C.metal}"/><rect class="ln thin" x="244" y="54" width="44" height="76" rx="4"/><circle cx="266" cy="80" r="5" style="fill:${C.lens}"/><circle class="ln thin" cx="266" cy="80" r="5"/>
      ${T(266, 150, 'レンズ 1まいの', 'tx-s')}${T(266, 166, 'けんびきょう', 'tx-s')}`
  };
  F['mgh-before'] = {
    alt: 'むしめがねが なかった ころ、としを とって ちかくが みえにくく なった ひとは、めを ちかづけても じが ぼやけるだけ だった',
    box: '0 0 320 200',
    svg: `${person(100, 180, 1.3, C.robe, true, true)}
      ${paperR(140, 100, 70, 50)}
      <path d="M150 116H200M150 128H196M150 140H190" style="stroke:#9a978e;stroke-width:5;filter:blur(1.4px)" opacity="0.7"/>
      ${T(240, 70, 'ぼやける…', 'tx')}
      ${T(160, 196, 'ちかづけても よめない', 'tx-s')}`
  };
  F['mgh-seneca'] = {
    alt: 'ローマの セネカは、みずを みたした ガラスの たまを とおすと、ちいさく かすんだ じも おおきく はっきり みえると かいた',
    box: '0 0 320 210',
    svg: `${paperR(30, 120, 260, 70)}${lines(44, 136, 232, 4, 12, '#c9c2b3', 3)}
      ${globe(160, 110, 50)}
      <text x="160" y="136" text-anchor="middle" style="fill:#33322e;font:500 34px sans-serif">あ</text>
      ${T(160, 34, 'みずの ガラスだま', 'tx')}
      ${T(60, 206, 'セネカ（1せいき・ローマ）', 'tx-s', 'start')}`
  };
  F['mgh-water-ball'] = {
    alt: 'みずの たまは まんなかが あつく ふくらんで いて、とつレンズと おなじ ように ひかりを まげる',
    box: '0 0 320 190',
    svg: `${globe(90, 92, 56)}${A('M156 92H186')}${lensV(240, 92, 120, 12)}
      ${[-30, 0, 30].map(d => ray([[200, 92 + d], [240, 92 + d], [300, 92]], 1.4)).join('')}
      ${T(90, 176, 'みずの たま', 'tx-s')}${T(240, 176, 'とつレンズと おなじ', 'tx-s')}`
  };
  F['mgh-alhazen'] = {
    alt: '1000ねんごろの アラビアの がくしゃ イブン・アル＝ハイサムは、みがいた レンズが みえにくい ひとを たすけると かんがえた。その ほんは ラテンごに やくされ、しゅうどういんで よまれた',
    box: '0 0 320 200',
    svg: `${person(70, 184, 1.3, '#6a98bd', true)}
      ${lensV(118, 100, 40, 6)}
      <rect x="170" y="60" width="60" height="80" rx="3" style="fill:#2e8a63"/><rect class="ln thin" x="170" y="60" width="60" height="80" rx="3"/>
      ${T(200, 104, 'ひかり', 'tx-w')}
      ${A('M236 100H262')}
      <rect x="266" y="70" width="44" height="60" rx="3" style="fill:#b0835a"/><rect class="ln thin" x="266" y="70" width="44" height="60" rx="3"/>
      ${T(288, 150, 'ラテンご', 'tx-s')}${T(200, 160, 'ひかりの ほん', 'tx-s')}
      ${T(70, 198, '1000ねんごろ', 'tx-s')}`
  };
  F['mgh-reading-stone'] = {
    alt: '13せいきの イタリアの しゅうどうしは、すいしょうを はんきゅうに みがいた どくしょせきを、じの うえに じかに のせて よんだ',
    box: '0 0 320 200',
    svg: `${paperR(20, 120, 280, 64)}${lines(34, 134, 252, 4, 12, '#c9c2b3', 3)}
      ${stoneDome(160, 152, 120, 70)}
      <text x="160" y="146" text-anchor="middle" style="fill:#33322e;font:500 30px sans-serif">あ</text>
      ${T(160, 40, 'すいしょうの はんきゅう', 'tx')}${T(160, 60, 'じの うえに のせる', 'tx-s')}
      ${T(160, 198, 'どくしょせき（13せいき）', 'tx-s')}`
  };
  F['mgh-bacon'] = {
    alt: '1267〜68ねんごろ、イギリスの ロジャー・ベーコンは、ローマきょうこうに ほんと いっしょに レンズを 1つ おくった',
    box: '0 0 320 200',
    svg: `${person(60, 184, 1.3, '#5b5a52', false, true)}
      <rect x="100" y="110" width="48" height="60" rx="3" style="fill:#b0835a"/><rect class="ln thin" x="100" y="110" width="48" height="60" rx="3"/>
      ${lensV(170, 136, 34, 6)}
      ${A('M196 136H232')}
      ${person(270, 184, 1.3, '#fffdf8', false)}
      <path d="M258 98L270 80L282 98Z" style="fill:#e5b844"/>
      ${T(124, 186, 'ほん', 'tx-s')}${T(170, 186, 'レンズ', 'tx-s')}${T(270, 200, 'きょうこう', 'tx-s')}${T(60, 200, 'ベーコン', 'tx-s')}`
  };
  F['mgh-glasses'] = {
    alt: '1290ねんごろ、イタリアの ピサで めに かける メガネが できた。1306ねんの せっきょうに「まだ 20ねんに ならない」',
    box: '0 0 320 190',
    svg: `<circle cx="110" cy="84" r="34" style="fill:${C.lens}" opacity="0.7"/><circle cx="110" cy="84" r="34" style="fill:none;stroke:#7a5a3d;stroke-width:6"/>
      <circle cx="210" cy="84" r="34" style="fill:${C.lens}" opacity="0.7"/><circle cx="210" cy="84" r="34" style="fill:none;stroke:#7a5a3d;stroke-width:6"/>
      <path d="M138 104L160 140L182 104" style="fill:none;stroke:#7a5a3d;stroke-width:6;stroke-linecap:round"/>${dot(160, 140, 4, '#5b5a52')}
      ${T(160, 172, '1290ねんごろ・ピサ', 'tx')}`
  };
  F['mgh-leeuwenhoek'] = {
    alt: 'レーウェンフックの けんびきょうは、2まいの きんぞくの いたの あいだに ちいさな レンズを 1まい はさんだ だけ。ばいりつは 70ばいから 250ばいを こえた',
    box: '0 0 320 210',
    svg: `<rect x="96" y="30" width="80" height="150" rx="10" style="fill:${C.metal}"/><rect class="ln thin" x="96" y="30" width="80" height="150" rx="10"/>
      <circle cx="136" cy="70" r="7" style="fill:${C.lens}"/><circle class="ln thin" cx="136" cy="70" r="7"/>
      <path d="M176 110H196V60H206" style="fill:none;stroke:#5b5a52;stroke-width:3"/>${dot(208, 60, 4, '#c9634e')}
      <path d="M150 140H200" style="stroke:#5b5a52;stroke-width:4"/>
      ${A('M60 70H124')}${T(40, 60, 'レンズ', 'tx-s')}${T(40, 92, '1まい', 'tx-s')}
      ${T(250, 60, 'みる もの', 'tx-s', 'start')}
      ${T(160, 204, '70ばい〜250ばいいじょう', 'tx')}`
  };
  F['mgh-tiny-lens'] = {
    alt: 'その レンズは あつさ 1ミリくらい、ひょうめんの まがりの はんけいは 0.75ミリ。けんびきょう ぜんたいも ながさ 5センチ、はば 2.5センチほど',
    box: '0 0 320 200',
    svg: `${lensV(80, 96, 70, 16)}
      <path d="M58 140H102" style="stroke:#5b5a52;stroke-width:1.4"/>${T(80, 160, 'あつさ 1ミリくらい', 'tx-s')}
      ${T(80, 40, 'おおきく かくと', 'tx-s')}
      <rect x="200" y="50" width="40" height="80" rx="6" style="fill:${C.metal}"/><rect class="ln thin" x="200" y="50" width="40" height="80" rx="6"/>${dot(220, 70, 2.5, '#6a98bd')}
      <path d="M252 50V130" style="stroke:#5b5a52;stroke-width:1.4"/>${T(262, 94, '5センチ', 'tx-s', 'start')}
      <path d="M200 142H240" style="stroke:#5b5a52;stroke-width:1.4"/>${T(220, 160, 'はば 2.5センチ', 'tx-s')}
      ${T(160, 190, 'ふくらみが つよい ほど おおきく', 'tx')}`
  };
  F['mgh-japan-import'] = {
    alt: 'えどじだい、メガネや ぼうえんきょうなどの レンズの しなは はじめ がいこくから きた。のちに こくないでも つくられたが、めがねやの せんでんは「がいこくの しな」を うりもんくに した',
    box: '0 0 320 200',
    svg: `<path d="M20 120Q60 100 100 120T180 120" style="fill:none;stroke:#6a98bd;stroke-width:3"/>
      <path d="M40 100H100L92 116H48Z" style="fill:#b0835a"/>${ln('M40 100H100L92 116H48Z')}<path d="M70 100V70L92 92Z" style="fill:#fffdf8"/>${ln('M70 100V70L92 92Z')}
      ${A('M110 100H150')}
      <rect x="170" y="60" width="130" height="90" style="fill:#fffdf8"/><rect class="ln thin" x="170" y="60" width="130" height="90"/>
      <path d="M164 60L235 34L306 60Z" style="fill:#5b5a52"/>
      <circle cx="210" cy="104" r="12" style="fill:${C.lens}"/><circle cx="240" cy="104" r="12" style="fill:${C.lens}"/>
      <path class="ln thin" d="M198 104a12 12 0 1 0 24 0a12 12 0 1 0 -24 0M228 104a12 12 0 1 0 24 0a12 12 0 1 0 -24 0M222 104H228"/>
      ${T(235, 172, 'めがねや', 'tx-s')}${T(70, 150, 'ふねで きた', 'tx-s')}
      ${T(160, 194, 'せんでん：がいこくの しな', 'tx-s')}`
  };
  F['mgh-ieyasu'] = {
    alt: 'とくがわいえやすは べっこうの メガネを もって いた。1593ねんに いえやすから メガネを もらったと、きょうとの くげが にっきに かいた',
    box: '0 0 320 190',
    svg: `<circle cx="90" cy="80" r="30" style="fill:${C.lens}" opacity="0.7"/><circle cx="90" cy="80" r="30" style="fill:none;stroke:#a5703d;stroke-width:7"/>
      <circle cx="166" cy="80" r="30" style="fill:${C.lens}" opacity="0.7"/><circle cx="166" cy="80" r="30" style="fill:none;stroke:#a5703d;stroke-width:7"/>
      <path d="M120 80Q128 70 136 80" style="fill:none;stroke:#a5703d;stroke-width:6"/>
      ${paperR(220, 40, 80, 100)}${lines(232, 58, 56, 5, 14, '#9a978e', 2)}
      ${T(128, 140, 'べっこうの メガネ', 'tx-s')}${T(260, 160, '1593ねんの にっき', 'tx-s')}
      ${T(128, 176, 'とくがわいえやす', 'tx')}`
  };
  F['mgh-nagasaki-book'] = {
    alt: '1704ねん、おおさかで『ながさきむしめがね』という ほんが でた。このころには「むしめがね」という ことばが あった',
    box: '0 0 320 200',
    svg: `<rect x="110" y="20" width="110" height="150" rx="3" style="fill:#6a98bd"/><rect class="ln thin" x="110" y="20" width="110" height="150" rx="3"/>
      <rect x="176" y="32" width="30" height="110" style="fill:#fffdf8"/><rect class="ln thin" x="176" y="32" width="30" height="110"/>
      ${['な', 'が', 'さ', 'き', 'む', 'し'].map((c, i) => `<text class="tx-s" x="191" y="${48 + i * 16}" text-anchor="middle">${c}</text>`).join('')}
      ${T(56, 90, '1704ねん', 'tx-b')}
      ${glassFront(270, 90, 22, 45)}
      ${T(165, 192, '300ねん より まえの ほん', 'tx-s')}`
  };
  F['mgh-people'] = {
    alt: 'すこしずつ いまの かたちに した ひとたち。セネカ（みずの たま）、イブン・アル＝ハイサム（レンズの かんがえ）、しゅうどうし（どくしょせき）、ピサの しょくにん（メガネ）、レーウェンフック（けんびきょう）、フレネル（うすい レンズ）',
    box: '0 0 320 250',
    svg: `${[['セネカ', 'みずの たま'], ['アル＝ハイサム', 'レンズの かんがえ'], ['しゅうどうし', 'どくしょせき'], ['ピサの しょくにん', 'メガネ'], ['レーウェンフック', 'けんびきょう'], ['フレネル', 'うすい レンズ']].map(([n, w], i) => {
      const y = 22 + i * 38;
      return `<circle cx="30" cy="${y + 10}" r="11" style="fill:${['#e5b844', '#6a98bd', '#b0835a', '#e3aab2', '#2e8a63', '#e09d62'][i]}"/><circle class="ln thin" cx="30" cy="${y + 10}" r="11"/>
        ${T(50, y + 15, n, 'tx', 'start')}${T(306, y + 15, w, 'tx-s', 'end')}`;
    }).join('')}`
  };
  F['mgh-timeline'] = (window.AHA_TIMELINE || (() => ({ svg: '' })))([
    { y: '1せいき', t: 'セネカ：みずの たまで', t2: 'じが おおきく みえる' },
    { y: '1000ごろ', t: 'アル＝ハイサムの ひかりの ほん' },
    { y: '13せいき', t: 'しゅうどうしの どくしょせき', c: 'orange' },
    { y: '1267ごろ', t: 'ベーコンが レンズを おくる' },
    { y: '1290ごろ', t: 'ピサで メガネ' },
    { y: '1593', t: 'いえやすの メガネ' },
    { y: '1600だい', t: 'レーウェンフック', t2: 'レンズ 1まいの けんびきょう', c: 'orange' },
    { y: '1704', t: '『ながさきむしめがね』' },
    { y: '1823', t: 'フレネルレンズを とうだいに' },
  ], 'むしめがねの れきし。1せいき セネカの みずの たま、1000ねんごろ アル＝ハイサム、13せいき どくしょせき、1267ねんごろ ベーコンが レンズを おくる、1290ねんごろ ピサで メガネ、1593ねん いえやすの メガネ、1600ねんだい レーウェンフックの けんびきょう、1704ねん ながさきむしめがね、1823ねん フレネルレンズ');
  F['mgh-branch'] = {
    alt: 'みずの たま、みがいた いし、ガラスの レンズと、ふくらんだ かたちの くふうが すすみ、レンズ 1まいの どうぐから メガネと けんびきょうが わかれた',
    box: '0 0 320 210',
    svg: `${globe(40, 110, 22)}${A('M66 110H82')}${T(40, 150, 'みず', 'tx-s')}
      ${stoneDome(110, 122, 44, 28)}${A('M136 110H152')}${T(110, 150, 'いし', 'tx-s')}
      ${lensV(180, 110, 50, 8)}${T(180, 150, 'レンズ 1まい', 'tx-s')}
      ${A('M198 96L240 60')}${A('M198 124L240 160')}
      <circle cx="262" cy="50" r="12" style="fill:${C.lens}"/><circle cx="292" cy="50" r="12" style="fill:${C.lens}"/><path class="ln thin" d="M250 50a12 12 0 1 0 24 0a12 12 0 1 0 -24 0M280 50a12 12 0 1 0 24 0a12 12 0 1 0 -24 0"/>
      ${T(276, 82, 'メガネ', 'tx-s')}
      <rect x="264" y="150" width="24" height="34" rx="3" style="fill:${C.metal}"/><rect class="ln thin" x="264" y="150" width="24" height="34" rx="3"/>
      ${T(276, 200, 'けんびきょう', 'tx-s')}`
  };
  F['mgh-look'] = {
    alt: 'みてみよう：まるくて すきとおった コップに みずを いれ、しんぶんの じの うえに おいて よこから のぞく。まどぎわには おかない',
    box: '0 0 320 210',
    svg: `${paperR(20, 150, 280, 50)}${lines(34, 164, 252, 3, 12, '#c9c2b3', 3)}
      <path d="M110 60H190L184 170H116Z" style="fill:#e8f2f5"/><path d="M113 92H187L184 170H116Z" style="fill:#9cc3d6" opacity="0.85"/>${ln('M110 60H190L184 170H116Z')}
      <text x="150" y="140" text-anchor="middle" style="fill:#33322e;font:500 30px sans-serif">あ</text>
      <path d="M262 110Q240 96 218 110Q240 124 262 110Z" style="fill:#fffdf8"/>${ln('M262 110Q240 96 218 110Q240 124 262 110Z')}<circle cx="240" cy="110" r="5" style="fill:#4a3b30"/>
      ${A('M214 116L192 126')}
      ${T(60, 40, 'まどぎわ', 'tx-s')}${no(60, 64, 12)}${sun(30, 28, 8)}`
  };

  // ===================== かたち（フレネル） =====================
  // フレネルレンズの だんめん（よこから）：x まんなか、y、w はば、n みぞの かず
  const fresnelSec = (x, y, w, n, h = 22) => {
    let d = '';
    const step = w / 2 / n;
    for (let side of [-1, 1]) {
      for (let i = 0; i < n; i++) {
        const x0 = x + side * i * step, x1 = x + side * (i + 1) * step;
        const top = h * (0.3 + 0.7 * (i + 1) / n);
        d += `M${x0} ${y}L${x0} ${y - top * (1 - i / n * 0.0)}L${x1} ${y}Z`;
      }
    }
    return `<rect x="${x - w / 2}" y="${y}" width="${w}" height="6" style="fill:${C.lens}"/><path d="${d}" style="fill:${C.lens}"/><path class="ln thin" d="${d}M${x - w / 2} ${y}V${y + 6}H${x + w / 2}V${y}"/>`;
  };
  const sheet = (cx, cy, w, h, rings = 7) => `<rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="8" style="fill:${C.lens}" opacity="0.8"/><rect class="ln thin" x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="8"/>
      ${Array.from({ length: rings }, (_, i) => `<circle cx="${cx}" cy="${cy}" r="${(i + 1) * Math.min(w, h) / (2 * rings + 2)}" style="fill:none;stroke:#7fa9bb;stroke-width:1.1"/>`).join('')}`;

  F['magnifying-glass-fresnel'] = {
    alt: 'カードの ような うすい いたの むしめがね。ひかりに かざすと、まるい すじが なんじゅうにも みえる',
    box: '0 0 320 200',
    svg: `${sheet(160, 96, 200, 140, 9)}
      ${T(160, 190, 'うすい いたの むしめがね', 'tx')}`
  };
  F['mgf-fold'] = {
    alt: 'ふつうの とつレンズの ふくらんだ めんを、どうしんえんの ほそい みぞに おきかえる。みぞの 1ぽん 1ぽんが ひかりを まげ、おなじ しょうてんに あつめる',
    box: '0 0 320 230',
    svg: `${T(196, 44, 'ふつうの レンズ', 'tx', 'start')}
      <path d="M40 90Q110 30 180 90Z" style="fill:${C.lens}"/>${ln('M40 90Q110 30 180 90Z')}
      ${T(196, 64, 'ぶあつい', 'tx-s', 'start')}
      ${A('M110 100V124')}
      ${T(12, 140, 'フレネルレンズ', 'tx', 'start')}
      ${fresnelSec(110, 200, 140, 5, 18)}
      ${[-56, -28, 0, 28, 56].map(d => ray([[110 + d, 226], [110 + d, 196], [110, 150]], 1.3)).join('')}${dot(110, 150, 4, '#c9634e')}
      ${T(196, 194, 'みぞで まげる', 'tx-s', 'start')}${T(196, 210, 'うすい', 'tx-s', 'start')}`
  };
  F['mgf-why-thin'] = {
    alt: 'レンズの まんなかの あつい ところの ざいりょうは、おもさと ひかりの きゅうしゅうを ふやすだけ。ひょうめんの かたむきだけ のこして なかみを けずると うすく かるく なる',
    box: '0 0 320 200',
    svg: `<path d="M30 140Q110 50 190 140Z" style="fill:${C.lens}"/>
      <path d="M48 140L48 122L70 122L70 106L94 106L94 96L126 96L126 106L150 106L150 122L172 122L172 140Z" style="fill:#c9634e" opacity="0.35"/>
      ${ln('M30 140Q110 50 190 140Z')}
      ${T(110, 160, 'あかい ところは', 'tx-s')}${T(110, 176, 'いらない なかみ', 'tx-s')}
      ${A('M200 110H222')}
      ${fresnelSec(270, 140, 80, 3, 16)}
      ${T(270, 176, 'のこりを たたむ', 'tx-s')}
      ${T(160, 30, 'おもさと きゅうしゅうが へる', 'tx')}`
  };
  F['mgf-materials'] = {
    alt: 'ざいりょう。アクリルが いちばん よく つかわれ、めに みえる ひかりと しがいせんを よく とおす。ポリカーボネートは きびしい ばしょで。ビニールも ある',
    box: '0 0 320 200',
    svg: `${['アクリル', 'ポリカーボネート', 'ビニール'].map((n, i) => {
      const y = 30 + i * 56;
      return `<rect x="20" y="${y}" width="60" height="40" rx="5" style="fill:${['#cde2e8', '#f0e2b0', '#e3aab2'][i]}"/><rect class="ln thin" x="20" y="${y}" width="60" height="40" rx="5"/>
        ${T(94, y + 18, n, 'tx', 'start')}${T(94, y + 34, ['いちばん よく つかう', 'きびしい ばしょで', 'つかう ひかりで えらぶ'][i], 'tx-s', 'start')}`;
    }).join('')}${T(280, 60, 'いちばん', 'tx-s')}${T(280, 76, 'すきとおる', 'tx-s')}`
  };
  F['mgf-making'] = {
    alt: 'つくりかたの うつりかわり。さいしょは ガラスを てで けずって みがいた。つぎに とかした ガラスを かたに ながした。20せいきに プラスチックの しゃしゅつせいけいで ひろまった',
    box: '0 0 320 210',
    svg: `${panel(8, 14, 96, 180)}${panel(112, 14, 96, 180)}${panel(216, 14, 96, 180)}
      ${T(56, 36, 'てで けずる', 'tx-s')}<path d="M30 120H82" style="stroke:#5b5a52;stroke-width:2"/>${fresnelSec(56, 118, 50, 3, 14)}<rect x="62" y="70" width="26" height="12" rx="3" style="fill:#b0835a" transform="rotate(-20 75 76)"/>
      ${T(160, 36, 'ガラスを かたへ', 'tx-s')}<path d="M136 76Q146 70 150 92" style="fill:none;stroke:#e09d62;stroke-width:5;stroke-linecap:round"/><path d="M130 100H190V130H130Z" style="fill:#9a978e"/>${ln('M130 100H190V130H130Z')}
      ${T(264, 36, 'プラスチックを', 'tx-s')}${T(264, 52, 'かたに おしこむ', 'tx-s')}<path d="M236 100H292V130H236Z" style="fill:#9a978e"/>${ln('M236 100H292V130H236Z')}${A('M264 70V96', '#2e8a63', 2.4)}
      ${T(56, 176, 'さいしょ', 'tx-s')}${T(160, 176, 'つぎに', 'tx-s')}${T(264, 176, '20せいき', 'tx-s')}`
  };
  F['mgf-weak-point'] = {
    alt: 'フレネルレンズは ゆがみが おおきく、みえる かたちの きれいさは ふつうの レンズに かなわない',
    box: '0 0 320 200',
    svg: `${panel(8, 14, 148, 170)}${panel(164, 14, 148, 170)}
      ${T(82, 38, 'ふつうの レンズ', 'tx-s')}<circle cx="82" cy="104" r="50" style="fill:${C.lens}" opacity="0.6"/><circle class="ln thin" cx="82" cy="104" r="50"/>
      ${[84, 98, 112, 126].map(y => `<path d="M48 ${y}H116" style="stroke:#33322e;stroke-width:4"/>`).join('')}
      ${T(238, 38, 'フレネルレンズ', 'tx-s')}<circle cx="238" cy="104" r="50" style="fill:${C.lens}" opacity="0.6"/><circle class="ln thin" cx="238" cy="104" r="50"/>
      ${[84, 98, 112, 126].map((y, i) => `<path d="M204 ${y}Q238 ${y + (i - 1.5) * 6} 272 ${y}" style="fill:none;stroke:#33322e;stroke-width:4"/>`).join('')}
      ${[1, 2, 3].map(i => `<circle cx="238" cy="104" r="${i * 15}" style="fill:none;stroke:#7fa9bb;stroke-width:1"/>`).join('')}
      ${T(82, 174, 'くっきり', 'tx-s')}${T(238, 174, 'ゆがみが でる', 'tx-s')}`
  };
  F['mgf-old-lighthouse'] = {
    alt: 'フレネルの まえの とうだいは、おうめんの かがみと ガラスの レンズの あいだに あぶらの ランプを おいた。かがみは あまり きかず、レンズは にごって いた',
    box: '0 0 320 190',
    svg: `<path d="M60 40Q30 92 60 144" style="fill:none;stroke:#8a8f94;stroke-width:6"/>
      <path d="M100 116H124L118 132H106Z" style="fill:#b0835a"/>${ln('M100 116H124L118 132H106Z')}<path d="M112 116q-6 -12 0 -20q6 8 0 20Z" style="fill:#e09d62"/>
      ${lensV(190, 92, 100, 10)}<path d="M180 50Q186 92 180 134" style="stroke:#9a978e;stroke-width:6" opacity="0.5"/>
      ${ray([[112, 100], [190, 70], [300, 70]], 1.6)}${ray([[112, 100], [190, 112], [300, 112]], 1.6)}
      ${T(50, 170, 'かがみ', 'tx-s')}${T(112, 170, 'ランプ', 'tx-s')}${T(190, 170, 'にごった レンズ', 'tx-s')}`
  };
  F['mgf-half-light'] = {
    alt: 'フレネルが しらべると、とうだいの レンズは あつすぎて、ランプの ひかりの はんぶんしか とおりぬけて いなかった',
    box: '0 0 320 190',
    svg: `<circle cx="50" cy="92" r="12" style="fill:#e5b844"/>
      ${lensV(150, 92, 120, 24)}
      ${[-40, -20, 0, 20, 40].map(d => ray([[62, 92], [130, 92 + d]], 1.6)).join('')}
      ${[-20, 0, 20].map(d => ray([[170, 92 + d], [300, 92 + d]], 2.4)).join('')}
      ${T(150, 172, 'ぶあつい レンズ', 'tx-s')}${T(250, 52, 'はんぶん だけ', 'tx')}`
  };
  F['mgf-burning-glass'] = {
    alt: 'ひとりレンズは たいようの ひかりを 1てんに あつめる。フレネルは、とうだいでは その ぎゃくに、1てんの ランプの ひかりを へいこうな ひかりに すると かいた',
    box: '0 0 320 220',
    svg: `${T(12, 24, 'ひとりレンズ', 'tx', 'start')}${sun(30, 64, 9)}
      ${[-18, 0, 18].map(d => ray([[50, 64 + d], [140, 64 + d], [220, 64]], 1.4)).join('')}${lensV(140, 64, 60, 8)}${dot(220, 64, 4, '#c9634e')}
      <path d="M12 116H308" style="stroke:#d8d0bf;stroke-width:1"/>
      ${T(12, 138, 'とうだい（ぎゃく）', 'tx', 'start')}<circle cx="70" cy="176" r="7" style="fill:#e5b844"/>
      <g transform="rotate(90 150 176)">${fresnelSec(150, 176, 60, 3, 12)}</g>
      ${[-18, 0, 18].map(d => ray([[70, 176], [150, 176 + d], [300, 176 + d]], 1.4)).join('')}`
  };
  F['mgf-98'] = {
    alt: 'フレネルの レンズは 24この ガラスの プリズムを どうしんえんに ならべた もの。ランプの ひかりの ほぼ 98パーセントを あつめ、32キロ いじょう さきから みえた',
    box: '0 0 320 210',
    svg: `${[0, 1, 2, 3].map(i => `<circle cx="100" cy="100" r="${18 + i * 18}" style="fill:${i % 2 ? '#e8f2f5' : C.lens}"/>`).reverse().join('')}
      ${[1, 2, 3, 4].map(i => `<circle cx="100" cy="100" r="${i * 18}" style="fill:none;stroke:#7fa9bb;stroke-width:1.4"/>`).join('')}
      <circle cx="100" cy="100" r="7" style="fill:#e5b844"/>
      ${T(100, 196, '24この プリズム', 'tx-s')}
      ${T(250, 80, 'ほぼ 98%', 'tx-b')}${T(250, 102, 'の ひかり', 'tx-s')}
      ${T(250, 140, '32キロ いじょう', 'tx')}${T(250, 158, 'さきまで', 'tx-s')}`
  };
  F['mgf-cordouan'] = {
    alt: '1823ねん 7がつ、フレネルは さいしょの レンズを フランスの コルドゥアンとうだいに とりつけた。アイデアから ちょうど 3ねん',
    box: '0 0 320 220',
    svg: `<path d="M0 200Q80 190 160 200T320 200V220H0Z" style="fill:#9cc3d6"/>
      ${lighthouse(100, 200, 1.4)}
      ${ray([[118, 36], [300, 20]], 2.4, '#e5b844')}${ray([[118, 46], [300, 60]], 2.4, '#e5b844')}
      ${T(230, 110, '1823ねん 7がつ', 'tx-b')}${T(230, 134, 'コルドゥアンとうだい', 'tx-s')}${T(230, 152, 'アイデアから 3ねん', 'tx-s')}`
  };
  F['mgf-sizes'] = {
    alt: 'とうだいの フレネルレンズには いくつもの おおきさが あり、いちばん おおきいのは ちょっけい 1330ミリ、いちばん ちいさいのは 75ミリ。いまは えいしゃき、むしめがね、うちゅうせんにも つかわれる',
    box: '0 0 320 210',
    svg: `<circle cx="90" cy="96" r="66.5" style="fill:${C.lens}"/>${[1, 2, 3, 4].map(i => `<circle cx="90" cy="96" r="${i * 13}" style="fill:none;stroke:#7fa9bb;stroke-width:1"/>`).join('')}<circle class="ln thin" cx="90" cy="96" r="66.5"/>
      <circle cx="186" cy="158" r="3.75" style="fill:${C.lens}"/><circle class="ln thin" cx="186" cy="158" r="3.75"/>
      ${T(90, 186, '1330ミリ', 'tx')}${T(186, 186, '75ミリ', 'tx-s')}
      ${T(262, 40, 'いまは', 'tx-s')}${T(262, 60, 'えいしゃき', 'tx-s')}${T(262, 78, 'むしめがね', 'tx-s')}${T(262, 96, 'うちゅうせん', 'tx-s')}`
  };
  F['mgf-look'] = {
    alt: 'みてみよう：シートルーペを へやの あかりに かざして わっかを みる。ふつうの むしめがねと おなじ じを のぞきくらべ、ふちの ゆがみを くらべる。まどぎわには おかない',
    box: '0 0 320 210',
    svg: `${panel(8, 14, 148, 186)}${panel(164, 14, 148, 186)}
      <path d="M50 30H114" style="stroke:#e5b844;stroke-width:6;stroke-linecap:round"/>${T(82, 52, 'へやの あかり', 'tx-s')}
      ${sheet(82, 116, 96, 76, 6)}${T(82, 184, 'わっかを みる', 'tx-s')}
      ${glassFront(214, 100, 30, 45)}${sheet(272, 100, 54, 70, 4)}${T(238, 160, 'ふちを くらべる', 'tx-s')}
      ${no(220, 184, 9)}${T(258, 189, 'まどぎわ', 'tx-s')}`
  };
})();
