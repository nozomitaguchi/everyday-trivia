// くちびるの カサカサ: みずを とじこめる そうが うすい → あせや あぶらの でぐちが ない・すくない → ふゆの くうきは かわく → なめると つばが じょうはつして もっと かわく。
// 色の約束：くちびる＝あかピンク、ほおの はだ＝はだいろ、みず＝みずいろの しずく、かわいた くうき＝うすい きいろ、つば＝みずいろ、あかみ＝あか。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = 'thin') => `<path class="ln thin" d="${d}"/>`;
  const C = { lip: '#d98080', lipD: '#b85c5c', skin: '#f3d9c2', skinD: '#e2bfa0', water: '#8fb8d0', hair: '#4a3b30', red: '#c9634e', dry: '#f6e9c2' };

  // くちびる（まえから）。cracks: ひびの かず
  const lips = (x, y, s = 1, cracks = 0) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-50 0Q-30 -24 -10 -18Q0 -14 10 -18Q30 -24 50 0Q30 4 0 2Q-30 4 -50 0Z" style="fill:${C.lip};stroke:${C.lipD};stroke-width:1.5"/>
      <path d="M-50 0Q-30 4 0 2Q30 4 50 0Q30 26 0 26Q-30 26 -50 0Z" style="fill:${C.lip};stroke:${C.lipD};stroke-width:1.5"/>
      ${[...Array(cracks)].map((_, i) => `<path d="M${-30 + i * 15} ${10}l3 6l-2 4" style="fill:none;stroke:#8a3b3b;stroke-width:1.2"/><path d="M${-26 + i * 15} ${-12}l2 5" style="fill:none;stroke:#8a3b3b;stroke-width:1.2"/>`).join('')}
      ${cracks ? [...Array(4)].map((_, i) => `<path d="M${-36 + i * 22} ${18}l6 -2l-2 5z" style="fill:#f4e4e0"/>`).join('') : ''}</g>`;
  const drop = (x, y, s = 1, col = C.water) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -10Q8 0 6 5A6 6 0 0 1 -6 5Q-8 0 0 -10Z" style="fill:${col}"/>`;
  // はだの だんめん。sc: いちばん そとの そうの あつさ
  const skinSec = (x, y, w, sc, top) => `<rect x="${x}" y="${y}" width="${w}" height="${sc}" style="fill:#e8cfa8"/><rect x="${x}" y="${y + sc}" width="${w}" height="${70 - sc}" style="fill:${top}"/>`;
  const face = (x, y, s = 1, tongue = false, redRing = false) => `<g transform="translate(${x} ${y}) scale(${s})">
      <circle r="42" style="fill:${C.skin}"/><path d="M-42 -6Q-42 -46 0 -46Q42 -46 42 -8Q20 -30 -42 -6Z" style="fill:${C.hair}"/>
      <circle cx="-14" cy="-4" r="3" class="coal"/><circle cx="14" cy="-4" r="3" class="coal"/>
      ${redRing ? '<ellipse cx="0" cy="20" rx="20" ry="12" style="fill:#e8a090;opacity:.7"/>' : ''}
      <ellipse cx="0" cy="20" rx="11" ry="6" style="fill:${C.lip}"/>
      ${tongue ? '<path d="M-4 22Q0 32 6 22" style="fill:#e3aab2;stroke:#b85c5c;stroke-width:1"/>' : ''}</g>`;

  F['lips-chapped'] = {
    alt: 'ふゆの つめたい かぜ。くちびるが カサカサに なって、ひびが はいり、かわが むけて いる',
    svg: `<rect x="0" y="0" width="320" height="160" rx="10" style="fill:#e8f0f4"/>
      ${[30, 60, 90].map(y => `<path d="M10 ${y}q30 -10 60 0t60 0" style="fill:none;stroke:#9ec3cf;stroke-width:2"/>`).join('')}
      ${lips(200, 82, 1.6, 4)}
      ${T(160, 190, 'どうして カサカサ？', 'tx')}`,
  };

  F['lc-thin'] = {
    alt: 'はだの だんめんの くらべっこ。ほおの はだは いちばん そとの そうが あつく、くちびるは うすい',
    svg: `${skinSec(30, 50, 110, 18, C.skin)}${skinSec(180, 50, 110, 6, C.lip)}
      ${drop(85, 90, 1.2)}${drop(235, 90, 1.2)}${A('M235 80V38')}
      ${L('M146 58L160 30')}${T(160, 24, 'そとの そう', 'tx-s')}
      ${T(85, 144, 'ほお', 'tx-s')}${T(235, 144, 'くちびる', 'tx-s')}
      ${T(160, 182, 'くちびるの ふたは うすい', 'tx')}`,
  };

  F['lc-winter-lips'] = {
    alt: 'しっけの おおい なつの くちびるは しっとり、しっけの すくない ふゆの くちびるは かさかさ',
    svg: `<rect x="10" y="20" width="140" height="120" rx="10" style="fill:#e6f2ea"/><rect x="170" y="20" width="140" height="120" rx="10" style="fill:${C.dry}"/>
      ${lips(80, 80, 0.9)}${lips(240, 80, 0.9, 3)}
      ${drop(40, 44, 0.8)}${drop(120, 50, 0.8)}${drop(60, 120, 0.8)}
      ${T(80, 158, 'しめった くうき', 'tx-s')}${T(240, 158, 'かわいた くうき', 'tx-s')}
      ${T(160, 190, 'ふゆは かわきやすい', 'tx')}`,
  };

  F['lc-glands'] = {
    alt: 'ほおの はだには あせや あぶらの でぐちが あるが、くちびるには あせの でぐちが なく、あぶらの でぐちも すくない',
    svg: `${skinSec(30, 50, 110, 18, C.skin)}${skinSec(180, 50, 110, 6, C.lip)}
      <path d="M60 50v40q0 8 6 8" style="fill:none;stroke:#6a98bd;stroke-width:3"/><circle cx="68" cy="100" r="6" style="fill:#cde2e8;stroke:#6a98bd"/>
      <path d="M110 50v26" style="stroke:#e5b844;stroke-width:4"/><ellipse cx="110" cy="84" rx="9" ry="7" style="fill:#f0d36a"/>
      <circle cx="235" cy="88" r="14" style="fill:none;stroke:#9aa5a9;stroke-dasharray:4 4"/>${T(235, 92, '？', 'tx-s')}
      ${T(60, 144, 'あせ', 'tx-s')}${T(110, 144, 'あぶら', 'tx-s')}${T(235, 144, 'ない・すくない', 'tx-s')}
      ${T(160, 182, 'くちびるは でぐちが ない', 'tx')}`,
  };

  F['lc-water-loss'] = {
    alt: 'からだの ほかの ところより、くちびるからは みずが たくさん にげて いく',
    svg: `${skinSec(30, 90, 110, 18, C.skin)}${skinSec(180, 90, 110, 6, C.lip)}
      ${drop(85, 70, 0.9)}${A('M85 60V44')}
      ${[205, 235, 265].map(x => `${drop(x, 70, 0.9)}${A(`M${x} 60V36`)}`).join('')}
      ${T(85, 182, 'ほかの ところ', 'tx-s')}${T(235, 182, 'くちびる', 'tx-s')}
      ${T(160, 24, 'みずが にげやすい', 'tx')}`,
  };

  F['lc-winter-air'] = {
    alt: 'あたたかい くうきは みずを たくさん ふくめる。つめたい くうきは すこししか ふくめない。だんぼうで あたためても みずは ふえない',
    svg: `<rect x="20" y="30" width="120" height="100" rx="10" style="fill:#fbe3d0"/><rect x="180" y="30" width="120" height="100" rx="10" style="fill:#dbeaf2"/>
      ${[...Array(9)].map((_, i) => drop(44 + (i % 3) * 36, 60 + Math.floor(i / 3) * 26, 0.8)).join('')}
      ${drop(224, 80, 0.8)}${drop(260, 100, 0.8)}
      ${T(80, 148, 'あたたかい', 'tx-s')}${T(240, 148, 'つめたい', 'tx-s')}
      ${T(160, 184, 'つめたい くうきは みずが すくない', 'tx')}`,
  };

  F['lc-uv'] = {
    alt: 'たいようの しがいせんが くちびるに あたり、ひやけして みずが うばわれる',
    svg: `<circle cx="60" cy="50" r="24" style="fill:#e5b844"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M${60 + 30 * Math.cos(a * Math.PI / 180)} ${50 + 30 * Math.sin(a * Math.PI / 180)}l${8 * Math.cos(a * Math.PI / 180)} ${8 * Math.sin(a * Math.PI / 180)}" style="stroke:#e5b844;stroke-width:3"/>`).join('')}
      ${[0, 1, 2].map(i => `<path d="M${96 + i * 8} ${70 + i * 8}L${170 + i * 8} ${104 + i * 8}" style="stroke:#8f83bf;stroke-width:2;stroke-dasharray:5 4"/>`).join('')}
      ${lips(230, 120, 1, 2)}
      ${T(160, 184, 'ひやけでも かわく', 'tx')}`,
  };

  F['lc-lick'] = {
    alt: 'くちびるを なめると、つばで ぬれるが、つばが すぐ じょうはつして、まえより かわく',
    svg: `${face(60, 84, 0.9, true)}${A('M110 84H130')}
      ${lips(180, 84, 0.6)}${drop(170, 76, 0.6)}${drop(190, 78, 0.6)}${A('M214 84H234')}
      ${lips(272, 84, 0.6, 2)}${[262, 280].map(x => `<path d="M${x} 66q4 -8 0 -16" style="fill:none;stroke:#9ec3cf;stroke-width:2"/>`).join('')}
      ${T(60, 150, 'なめる', 'tx-s')}${T(180, 150, 'ぬれる', 'tx-s')}${T(272, 150, 'もっと かわく', 'tx-s')}
      ${T(160, 188, 'つばは すぐ じょうはつする', 'tx')}`,
  };

  F['lc-lick-cycle'] = {
    alt: 'なめる、ぬれて かわく、あかく むずむず する、また なめる、の くりかえし。くちの まわりが したの とどく かたちに あかく なる',
    svg: `${face(80, 92, 1.1, false, true)}
      ${[['なめる', 210, 40], ['かわく', 280, 92], ['むずむず', 210, 144]].map(([n, x, y]) => `<circle cx="${x}" cy="${y}" r="26" style="fill:#fbefe8;stroke:#c9634e"/>${T(x, y + 5, n, 'tx-s')}`).join('')}
      ${A('M236 50Q266 58 276 66')}${A('M276 118Q266 132 236 140')}${A('M186 132Q170 92 186 54')}
      ${T(80, 166, 'まわりも あかく', 'tx-s')}
      ${T(160, 194, 'なめる くせの くりかえし', 'tx')}`,
  };

  F['lc-care'] = {
    alt: 'ワセリンや リップクリームで くちびるに ふたを して、みずが にげないように する',
    svg: `<g transform="translate(70 90)"><rect x="-14" y="-10" width="28" height="56" rx="4" class="blue"/><rect x="-10" y="-34" width="20" height="26" rx="8" style="fill:#f4f4f4;stroke:#9aa5a9"/></g>
      ${lips(210, 86, 1.2)}<path d="M150 80Q180 58 210 64Q240 58 270 80" style="fill:none;stroke:#f0e2b0;stroke-width:6;opacity:.9"/>
      ${drop(210, 96, 0.8)}
      ${T(70, 160, 'リップ', 'tx-s')}${T(210, 136, 'ふたを する', 'tx-s')}
      ${T(160, 188, 'なめないで ぬる', 'tx')}`,
  };

  F['lc-look'] = {
    alt: 'かがみで くちびると ほおの はだを くらべる。かさかさ している ところは どこまでか みる。むけた かわは ひっぱらない',
    svg: `<rect x="60" y="14" width="200" height="140" rx="70" style="fill:#e6eef0;stroke:#9aa5a9;stroke-width:3"/>
      ${face(160, 84, 1.3)}
      ${L('M175 110L232 150')}${T(236, 160, 'くちびる', 'tx-s', 'start')}
      ${L('M190 84L262 64')}${T(266, 60, 'ほお', 'tx-s', 'start')}
      ${T(160, 190, 'かがみで くらべる', 'tx')}`,
  };
})();
