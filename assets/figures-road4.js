// どうろ 4: ことば（み＋ち、ぢ・じ、ちまた、道路、舗装、road と street）。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const K = window.AHA_RD;
  if (!K) return;
  const { T, A, dots, car, kid, ok, ng, drop } = K;
  // うえから みた みち（よこながの おび）
  const band = (x, y, w, h = 26, cls = 'gray') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>`;
  const card = (x, y, w, h, txt, cls = 'pale', tc = 'tx-k', size) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>
    <text class="${tc}" x="${x + w / 2}" y="${y + h / 2 + (size ? size / 3 : 6)}" text-anchor="middle"${size ? ` style="font-size:${size}px"` : ''}>${txt}</text>`;
  const house = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="red" d="M-22 -16L0 -36L22 -16Z"/><path class="ln thin" d="M-22 -16L0 -36L22 -16Z"/><rect class="pale" x="-17" y="-16" width="34" height="26"/><rect class="ln thin" x="-17" y="-16" width="34" height="26"/><rect class="brown" x="-5" y="-4" width="10" height="14"/></g>`;
  const hill = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="green" d="M-40 10Q0 -50 40 10Z"/><path class="ln thin" d="M-40 10Q0 -50 40 10Z"/></g>`;
  const man = (x, y, s = 1, cls = 'blue') => `<g transform="translate(${x} ${y}) scale(${s})"><circle class="pale" cx="0" cy="-48" r="9"/><circle class="ln thin" cx="0" cy="-48" r="9"/><path class="${cls}" d="M-10 -38h20l4 30h-28Z"/><path class="ln thin" d="M-10 -38h20l4 30h-28Z"/><path class="ln thin" d="M-5 -8v14M5 -8v14"/></g>`;

  F['road-words'] = {
    alt: '「みち」は、ていねいな「み」と、みちを あらわす むかしの ことば「ち」が くっついた ことば',
    box: '0 0 320 190',
    svg: `
      ${card(30, 40, 70, 60, 'み', 'yellow', 'tx-k', 36)}
      ${T(122, 80, '＋', 'tx-b')}
      ${card(144, 40, 70, 60, 'ち', 'glass', 'tx-k', 36)}
      ${T(236, 80, '＝', 'tx-b')}
      ${T(278, 84, 'みち', 'tx-b')}
      ${band(20, 132, 280, 22)}<path class="ln s-soft dash" d="M24 143H296"/>
      ${T(65, 122, 'ていねい', 'tx-s')}${T(179, 122, 'みち', 'tx-s')}`,
  };

  F['rd-w-michi'] = {
    alt: 'にほんこくごだいじてんは「みち」は「ち」に せっとうご「み」が ついた ことば と かく。だいじせんは「御（み）路（ち）」の いみ と かく',
    box: '0 0 320 190',
    svg: `
      <text class="tx-b" x="80" y="92" text-anchor="middle" style="font-size:52px">御</text>
      <text class="tx-b" x="160" y="92" text-anchor="middle" style="font-size:52px">路</text>
      ${T(80, 124, 'み', 'tx')}${T(160, 124, 'ち', 'tx')}
      ${A('M200 76h30')}
      ${T(270, 88, 'みち', 'tx-b')}
      ${T(160, 168, '「み」は ことばを ていねいに する', 'tx-s')}`,
  };

  F['rd-w-kojiki'] = {
    alt: '712ねんの こじきの うたに「当芸麻知（たぎまち）」。「ち」だけでも みちの こと',
    box: '0 0 320 200',
    svg: `
      <rect class="pale" x="40" y="24" width="96" height="150" rx="4"/><rect class="ln thin" x="40" y="24" width="96" height="150" rx="4"/>
      ${['当', '芸', '麻', '知'].map((c, i) => `<text class="tx-b" x="88" y="${58 + i * 34}" text-anchor="middle" style="font-size:26px">${c}</text>`).join('')}
      <rect class="yellow" x="68" y="132" width="40" height="34" rx="4" opacity=".55"/>
      ${T(200, 70, 'たぎま', 'tx', 'start')}${T(200, 88, '（ちめい）', 'tx-s', 'start')}
      ${T(200, 150, 'ち ＝ みち', 'tx-b', 'start')}
      <path class="ln thin" d="M112 150H192"/>
      ${T(88, 194, '712ねん こじき', 'tx-s')}`,
  };

  F['rd-w-ji'] = {
    alt: '「ち」は ことばの あとに つくと にごって「ぢ」「じ」に なる。あづまぢ、やまじ、いえじ、たびじ',
    box: '0 0 320 220',
    svg: `
      ${hill(60, 70, 0.9)}${band(110, 64, 70, 12, 'brown')}${T(250, 76, 'やま ＋ ち ＝ やまじ', 'tx-s')}
      ${house(60, 140, 0.9)}${band(110, 132, 70, 12, 'brown')}${T(250, 144, 'いえ ＋ ち ＝ いえじ', 'tx-s')}
      ${man(60, 214, 0.75, 'green')}${band(110, 194, 70, 12, 'brown')}${T(250, 206, 'たび ＋ ち ＝ たびじ', 'tx-s')}`,
  };

  F['rd-w-rendaku'] = {
    alt: 'まえの ことばに くっつくと おとが にごる（れんだく）。「ち」が「ぢ」「じ」に なる',
    box: '0 0 320 180',
    svg: `
      ${card(20, 50, 80, 50, 'たび', 'pale', 'tx-k', 24)}
      ${T(118, 82, '＋', 'tx-b')}
      ${card(136, 50, 50, 50, 'ち', 'glass', 'tx-k', 24)}
      ${A('M196 76h22')}
      ${card(226, 50, 80, 50, 'たびじ', 'yellow', 'tx-k', 22)}
      ${T(161, 132, 'にごる', 'tx')}
      <path class="ln s-red" d="M161 104v12" style="stroke-width:2"/>
      ${T(160, 164, 'ち → ぢ・じ', 'tx-s')}`,
  };

  F['rd-w-chimata'] = {
    alt: '「ちまた」は「みち（ち）の また」。みちの わかれる ところ。まちの にぎやかな ところの いみにも なった',
    box: '0 0 320 200',
    svg: `
      <path class="gray" d="M150 190V110L60 30h-30L130 120V190Z"/><path class="ln thin" d="M150 190V110L60 30h-30L130 120V190Z"/>
      <path class="gray" d="M130 190V110L230 30h30L150 120V190Z"/><path class="ln thin" d="M130 190V110L230 30h30L150 120V190Z"/>
      <circle class="yellow" cx="140" cy="112" r="16" opacity=".8"/>
      ${T(214, 122, 'ち（みち）の', 'tx', 'start')}${T(214, 142, 'また', 'tx-b', 'start')}
      <path class="ln thin" d="M158 116L208 126"/>`,
  };

  F['rd-w-shoku-nihongi'] = {
    alt: '「道路」の いちばん ふるい れいは、712ねんの できごとを かいた しょくにほんぎ。くにへ かえる ひとが たべものが なく、どうろで うえた。ふるくは「とうろ」とも よんだ',
    box: '0 0 320 200',
    svg: `
      ${band(10, 140, 300, 24, 'brown')}
      ${man(90, 138, 0.9, 'gray')}${man(130, 138, 0.9, 'gray')}
      ${T(240, 60, 'どうろ', 'tx-b')}${T(240, 84, '（とうろ とも）', 'tx-s')}
      ${T(160, 30, '712ねんの きろく', 'tx')}
      ${T(160, 190, 'くにへ かえる みち', 'tx-s')}`,
  };

  F['rd-w-1919'] = {
    alt: '1919ねんの どうろほうで、こくどう・ふけんどう・しちょうそんどうの くべつが きまった',
    box: '0 0 320 200',
    svg: `
      ${T(160, 26, '1919ねん どうろほう', 'tx')}
      ${band(30, 56, 260, 30, 'blue')}${T(160, 77, 'こくどう', 'tx-w')}
      ${band(60, 100, 200, 26, 'green')}${T(160, 119, 'ふけんどう', 'tx-w')}
      ${band(90, 140, 140, 22, 'gray')}${T(160, 156, 'しちょうそんどう', 'tx-k')}
      ${T(160, 190, 'みちに じゅんばんが ついた', 'tx-s')}`,
  };

  F['rd-w-hoso'] = {
    alt: '「ほそう」の いみには、ほこりと ぬかるみを ふせぐ ことが はいって いる',
    box: '0 0 320 200',
    svg: `
      <path class="brown" d="M10 130h130v24H10Z"/>${[30, 70, 110].map(x => `<ellipse class="blue" cx="${x}" cy="134" rx="14" ry="4" opacity=".7"/>`).join('')}
      <path class="ln thin s-soft" d="M30 110c8-10 16-10 24 0M80 104c8-10 16-10 24 0" style="stroke-width:2"/>
      ${T(75, 76, 'ほこり・ぬかるみ', 'tx-s')}
      ${A('M150 140h24')}
      <rect class="coal" x="184" y="130" width="126" height="24"/>
      ${ok(247, 96, 14)}
      ${T(75, 184, 'ほそう まえ', 'tx-s')}${T(247, 184, 'ほそう', 'tx')}`,
  };

  F['rd-w-road'] = {
    alt: 'えいごの ロードは、もとは「うまに のって でかけること・たび」。みちの いみに なったのは 1590ねんだい から。それまで みちは ウェイ と いった',
    box: '0 0 320 210',
    svg: `
      <g transform="translate(80 110)"><path class="brown" d="M-34 -10q0 -14 18 -14h28q14 0 18 -10l10 4q-4 14 -14 20v22h-8v-14h-38v14h-8v-16q-6 -2 -6 -6Z"/><path class="ln thin" d="M-34 -10q0 -14 18 -14h28q14 0 18 -10l10 4q-4 14 -14 20v22h-8v-14h-38v14h-8v-16q-6 -2 -6 -6Z"/>
      <circle class="pale" cx="-2" cy="-46" r="7"/><path class="blue" d="M-8 -38h12l2 14h-16Z"/></g>
      ${T(80, 160, 'むかし ＝ うまで たび', 'tx-s')}
      ${A('M150 104h24')}
      ${band(190, 98, 110, 22, 'gray')}
      ${T(245, 160, 'ロード ＝ みち', 'tx-s')}
      ${T(245, 82, '1590ねんだい〜', 'tx-s')}
      ${T(160, 200, 'それまで みちは「ウェイ」', 'tx')}`,
  };

  F['rd-w-street'] = {
    alt: 'えいごの ストリートは、ラテンごの ヴィア・ストラータ（しきつめた みち）から',
    box: '0 0 320 200',
    svg: `
      <g>${Array.from({ length: 5 }, (_, r) => Array.from({ length: 6 }, (_, c) => `<path class="gray" d="M${22 + c * 22 + (r % 2) * 11} ${60 + r * 18}h20v16h-20Z"/><path class="ln thin" d="M${22 + c * 22 + (r % 2) * 11} ${60 + r * 18}h20v16h-20Z"/>`).join('')).join('')}</g>
      ${T(90, 42, 'ヴィア・ストラータ', 'tx')}${T(90, 172, 'しきつめた みち', 'tx-s')}
      ${A('M176 104h26')}
      ${T(262, 108, 'ストリート', 'tx-b')}${T(262, 132, '（とおり）', 'tx-s')}`,
  };

  F['rd-w-look'] = {
    alt: 'ちずや あんないばんで「〜じ」「〜ろ」「〜みち」「〜どおり」の なまえを さがし、「路」を どう よむか よそうする',
    box: '0 0 320 210',
    svg: `
      <rect class="pale" x="20" y="20" width="280" height="140" rx="8"/><rect class="ln thin" x="20" y="20" width="280" height="140" rx="8"/>
      <rect class="white" x="20" y="63" width="280" height="14"/><rect class="white" x="103" y="20" width="14" height="140"/><rect class="white" x="213" y="20" width="14" height="140"/>
      <path class="ln thin" d="M20 63H300M20 77H300M103 20V160M117 20V160M213 20V160M227 20V160"/>
      <rect class="blue" x="130" y="94" width="72" height="30" rx="4"/>
      <text class="tx-w" x="166" y="115" text-anchor="middle">〇〇路</text>
      ${T(250, 120, 'じ？ ろ？', 'tx')}
      ${T(160, 192, 'よみかたを よそうしてから たしかめる', 'tx-s')}`,
  };
})();
