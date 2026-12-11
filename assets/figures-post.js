// ポストの てがみ: ゆうびんばんごうは きかいで わける ため。うけつけた きょくで いちどだけ よみ、みえない インクの しましま（バーコード）を いんじ。はいたつの きょくで くばる じゅんに ならべる。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const R = (x, y, w, h, c, rx = 0) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  const ok = (x, y, r = 12) => `<circle class="ln s-green" cx="${x}" cy="${y}" r="${r}" style="stroke-width:3"/>`;
  // ポスト
  const post = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect class="red" x="-22" y="-80" width="44" height="72" rx="10"/><rect class="ln thin" x="-22" y="-80" width="44" height="72" rx="10"/><rect class="coal" x="-14" y="-64" width="28" height="5" rx="2"/><path class="ln thin" d="M-6 -8v8M6 -8v8"/></g>`;
  // てがみ。bar=true で しましまつき
  const letter = (x, y, s = 1, bar = false, num = true) => {
    let o = `<g transform="translate(${x} ${y}) scale(${s})"><rect class="white" x="-30" y="-20" width="60" height="40" rx="2"/><rect class="ln thin" x="-30" y="-20" width="60" height="40" rx="2"/>`;
    if (num) o += [0, 1, 2, 3, 4, 5, 6].map(i => `<rect class="ln thin s-red" x="${-26 + i * 7}" y="-16" width="5" height="7"/>`).join('');
    o += '<path class="ln thin" d="M-18 0h30M-18 7h24"/>';
    if (bar) o += [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<path class="ln s-blue" d="M${-24 + i * 4} 12v${i % 3 ? 5 : 3}" style="stroke-width:1.6"/>`).join('');
    return o + '</g>';
  };
  // しわけの きかい
  const machine = (x, y, w = 90, label = '') => `${R(x, y, w, 50, 'gray', 6)}<circle class="glass" cx="${x + 20}" cy="${y + 20}" r="9"/><circle class="ln thin" cx="${x + 20}" cy="${y + 20}" r="9"/>${L(`M${x + 40} ${y + 16}h${w - 50}M${x + 40} ${y + 28}h${w - 50}`)}${label ? T(x + w / 2, y + 66, label, 'tx-s') : ''}`;
  const person = (x, y, s = 1, cls = 'blue') => `<g transform="translate(${x} ${y}) scale(${s})"><circle class="pale" cx="0" cy="-60" r="13"/><circle class="ln thin" cx="0" cy="-60" r="13"/><path class="ln thin" d="M-5 -62h2M3 -62h2M-4 -55c3 2 5 2 8 0"/><path class="${cls}" d="M-14 -44h28l4 40h-36Z"/><path class="ln thin" d="M-14 -44h28l4 40h-36Z"/><path class="ln thin" d="M-8 -4v20M8 -4v20"/></g>`;

  F['post-letter-journey'] = {
    alt: 'ポストに いれた てがみは、ゆうびんきょくの きかいで よまれて、くばる じゅんに ならんで とどく',
    svg: `
      ${post(40, 150, 1)}
      ${A('M70 110H96')}${machine(100, 80, 80)}
      ${A('M186 105H206')}
      ${[0, 1, 2].map(i => letter(240, 70 + i * 28, 0.6, true)).join('')}
      ${T(140, 160, 'ゆうびんきょく', 'tx-s')}${T(240, 160, 'くばる じゅん', 'tx-s')}
      ${T(160, 30, 'てがみは どう とどく？', 'tx')}`,
  };
  F['pl-zip-start'] = {
    alt: 'ゆうびんばんごうは 1968ねんに はじまった。きかいで よみとって わけられるように する ため',
    svg: `
      ${letter(80, 100, 1.6, false)}
      ${A('M140 100H176')}${machine(184, 75, 100, 'よみとって わける きかい')}
      ${T(160, 30, '1968ねん ゆうびんばんごう スタート', 'tx')}`,
  };
  F['pl-barcode'] = {
    alt: 'うけつけた ゆうびんきょくで、きかいが ばんごうと じゅうしょを よみ、すむ ところを あらわす しましまを、みえにくい とうめいな インクで いんじする',
    svg: `
      ${letter(50, 100, 1.1, false)}
      ${A('M90 100H112')}${machine(116, 75, 88)}
      ${A('M210 100H232')}${letter(270, 100, 1.1, true)}
      <path class="ln s-blue" d="M240 130h60" style="stroke-width:2"/>
      ${T(270, 150, 'とうめいな インクの', 'tx-s')}${T(270, 166, 'しましま', 'tx-s')}
      ${T(160, 30, 'いちどだけ よむ', 'tx')}`,
  };
  F['pl-read-once'] = {
    alt: 'じを よむのは さいしょの いちどだけ。そのあとの きかいは、しましまを よんで わける',
    svg: `
      ${letter(50, 100, 1, true)}
      ${[0, 1, 2].map(i => `${A(`M${84 + i * 80} 100h14`)}${machine(102 + i * 80, 76, 60)}`).join('')}
      ${T(160, 160, 'あとは しましまを よむだけ', 'tx')}`,
  };
  F['pl-video'] = {
    alt: 'きかいが すうじを よめなかった てがみは、がめんに うつった てがみの しゃしんを ひとが みて、すうじを うちこむ',
    svg: `
      ${R(40, 40, 140, 90, 'coal', 6)}${letter(110, 85, 1.2, false)}
      ${R(70, 140, 80, 16, 'gray', 3)}
      ${person(240, 170, 1.1)}
      ${T(110, 186, 'がめんの てがみ', 'tx-s')}
      ${T(240, 40, 'よめない', 'tx-s')}${T(240, 56, 'すうじを', 'tx-s')}${T(240, 72, 'ひとが うつ', 'tx-s')}`,
  };
  F['pl-customer'] = {
    alt: 'だす ひとが さきに しましまを いんじして だした てがみは、その しましまを よみとる',
    svg: `
      ${R(20, 70, 70, 60, 'gray', 6)}${L('M30 90h50M30 104h50')}${T(55, 150, 'いんさつ', 'tx-s')}
      ${A('M96 100H122')}${letter(170, 100, 1.4, true)}
      ${A('M218 100H240')}${machine(244, 75, 66)}
      ${T(160, 30, 'さいしょから しましま つき', 'tx-s')}`,
  };
  F['pl-order'] = {
    alt: 'くばる がわの ゆうびんきょくでは、しましまを よんで、てがみを くばる みちの じゅんに ならべる',
    svg: `
      ${[0, 1, 2, 3].map(i => `${R(30 + i * 70, 120, 50, 40, 'brown', 3)}<path class="red" d="M${25 + i * 70} 120l30 -24l30 24Z"/><path class="ln thin" d="M${25 + i * 70} 120l30 -24l30 24Z"/>${T(55 + i * 70, 178, String(i + 1) + 'ばん', 'tx-s')}`).join('')}
      ${A('M40 190H250')}
      ${[0, 1, 2, 3].map(i => letter(55 + i * 70, 50, 0.55, true, false)).join('')}
      ${T(160, 20, 'くばる じゅんに ならぶ', 'tx-s')}`,
  };
  F['pl-7digits'] = {
    alt: '1998ねん2がつ2にち、3けたか 5けただった ゆうびんばんごうを 7けたに した',
    svg: `
      ${[0, 1, 2, 3, 4].map(i => `<rect class="ln s-red" x="${30 + i * 20}" y="80" width="16" height="22"/>`).join('')}
      ${T(80, 130, '5けた', 'tx')}
      ${A('M146 92H176')}
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect class="ln s-red" x="${180 + i * 18}" y="80" width="14" height="22"/>`).join('')}
      ${T(242, 130, '7けた', 'tx')}
      ${T(160, 40, '1998ねん2がつ2にち', 'tx')}`,
  };
  F['pl-why7'] = {
    alt: '7けたに したのは、すむ ところ ぜんぶを しましまに して、くばる じゅんに ならべる ところまで きかいで できるように する ため',
    svg: `
      ${letter(60, 90, 1.3, true)}
      ${A('M110 90H140')}${machine(146, 65, 70)}
      ${A('M222 90H240')}
      ${[0, 1, 2].map(i => letter(276, 64 + i * 26, 0.55, true, false)).join('')}
      ${T(160, 160, 'ならべる ところまで きかいで', 'tx')}`,
  };
  F['pl-look'] = {
    alt: 'いえに とどいた はがきの ゆうびんばんごうの 7けたと、じゅうしょを くらべて みる',
    svg: `
      ${R(90, 30, 140, 150, 'white', 4)}
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect class="ln s-red" x="${104 + i * 17}" y="44" width="13" height="18"/>`).join('')}
      ${L('M200 80v80M180 80v70', 'thin')}
      ${T(160, 196, 'ばんごうと じゅうしょを くらべる', 'tx-s')}`,
  };
})();
