// ふたごの しもんの絵（接頭辞 twp-）。部品は figures-kit2.js。
// 色の約束：すじ＝ちゃいろ、たんてん（いきどまり）＝あか、ぶんきてん（ふたまた）＝あお、ゆびさきの ふくらみ＝ももいろ。
// F['twin-fingerprints'] と F['twin-fingerprints-compare'] は figures-observations.js に ある。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, ng, ok, bar, face } = window.AHA_KIT2;
  const RIDGE = '#9b6b4a', END = '#c9634e', FORK = '#6a98bd', PAD = '#f3c9c2', SKIN = '#f3d9c2';
  const rs = (d, w = 2.2) => `<path d="${d}" style="fill:none;stroke:${RIDGE};stroke-width:${w};stroke-linecap:round"/>`;
  const tip = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-34 50V-10Q-34 -50 0 -50Q34 -50 34 -10V50Z" style="fill:${SKIN}"/></g>`;
  // かたの もよう（x,y まんなか）
  const arch = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 1, 2, 3, 4, 5].map(i => rs(`M-28 ${30 - i * 9}Q0 ${12 - i * 12} 28 ${30 - i * 9}`)).join('')}</g>`;
  const loopP = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 1, 2, 3, 4].map(i => rs(`M-28 ${36 - i * 4}Q${-6 + i * 3} ${30 - i * 6} ${10 - i * 2} ${-6 + i * 6}Q${10 - i * 2} ${-30 + i * 6} ${-6 + i * 3} ${-24 + i * 6}Q${-28 + i * 3} ${-10 + i * 2} -28 ${12 + i * 2}`)).join('')}</g>`;
  const whorl = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[6, 12, 18, 24, 30].map(r => `<ellipse cx="0" cy="0" rx="${r * 0.9}" ry="${r}" style="fill:none;stroke:${RIDGE};stroke-width:2.2"/>`).join('')}</g>`;

  F['twp-types'] = {
    alt: 'しもんの おおきな ながれは アーチ・ループ・うずまきの 3つに わけられる',
    svg: `${[[60, 'アーチ', arch], [160, 'ループ', loopP], [260, 'うずまき', whorl]].map(([x, s, f]) => `${tip(x, 96, 1.1)}${f(x, 96, 1)}${T(x, 172, s, 'tx-s')}`).join('')}
      ${cap('とおくで みる かたちは 3つ')}`,
  };
  F['twp-minutiae'] = {
    alt: 'すじが とちゅうで おわる たんてんと、1ぽんが 2ほんに わかれる ぶんきてん',
    svg: `${rs('M20 60H300', 4)}${rs('M20 140H300', 4)}${rs('M20 100H130', 4)}<circle cx="132" cy="100" r="9" style="fill:none;stroke:${END};stroke-width:3"/>
      ${rs('M180 100H220', 4)}${rs('M220 100Q240 100 300 84', 4)}${rs('M220 100Q240 100 300 116', 4)}<circle cx="222" cy="100" r="9" style="fill:none;stroke:${FORK};stroke-width:3"/>
      ${T(132, 84, 'たんてん', 'tx-s')}${T(222, 84, 'ぶんきてん', 'tx-s')}
      ${cap('とまる ところと わかれる ところ')}`,
  };
  F['twp-pad'] = {
    alt: 'ゆびさきの ふくらみが さゆう たいしょうだと うずまきや アーチ、かたむくと ループ、ひくいと アーチに なりやすい',
    svg: `${[[60, 'たいしょう', 0, 'うずまき'], [160, 'かたむく', 1, 'ループ'], [260, 'ひくい', 2, 'アーチ']].map(([x, s, k, r]) => `${tip(x, 100, 1)}<ellipse cx="${x + (k === 1 ? 10 : 0)}" cy="${k === 2 ? 110 : 96}" rx="${k === 2 ? 22 : 22}" ry="${k === 2 ? 8 : 20}" style="fill:${PAD}"/>${T(x, 34, s, 'tx-s')}${T(x, 172, r, 'tx-s')}`).join('')}
      ${cap('ふくらみの かたちで かたが きまる')}`,
  };
  F['twp-weeks'] = {
    alt: 'すじは おなかの なかの 10しゅうごろから できはじめ、16しゅうごろまで ひろがる。とくちょうてんは 15〜17しゅうに きまる',
    svg: `<path d="M30 100H290" style="stroke:${C.gray};stroke-width:3"/>${[[60, '10しゅう'], [190, '16しゅう'], [260, '24しゅう']].map(([x, s]) => `<circle cx="${x}" cy="100" r="6" style="fill:${C.gray}"/>${T(x, 130, s, 'tx-s')}`).join('')}
      <rect x="60" y="70" width="130" height="16" rx="6" style="fill:${RIDGE}"/>${T(125, 62, 'すじが ひろがる', 'tx-s')}<rect x="164" y="40" width="40" height="16" rx="6" style="fill:${FORK}"/>${T(210, 53, 'とくちょうてん', 'tx-s', 'start')}
      ${cap('おなかの なかで きまる')}`,
  };
  F['twp-chance'] = {
    alt: 'とくちょうてんの ばしょは そのときの たくさんの ちからで きまり、すこしの ずれで ばしょが かわる',
    svg: `${[0, 1].map(k => { const x0 = 30 + k * 150, fx = 70 + k * 40; return `${rs(`M${x0} 60H${x0 + 120}`, 3)}${rs(`M${x0} 130H${x0 + 120}`, 3)}${rs(`M${x0} 95H${x0 + fx - 30}`, 3)}${rs(`M${x0 + fx - 30} 95Q${x0 + fx - 20} 95 ${x0 + 120} 80`, 3)}${rs(`M${x0 + fx - 30} 95Q${x0 + fx - 20} 95 ${x0 + 120} 110`, 3)}<circle cx="${x0 + fx - 30}" cy="95" r="8" style="fill:none;stroke:${FORK};stroke-width:3"/>`; }).join('')}
      ${T(90, 40, 'ふたごの ひとり', 'tx-s')}${T(240, 40, 'もう ひとり', 'tx-s')}${T(160, 160, 'わかれる ばしょが ずれる', 'tx-s')}
      ${cap('ちいさな ずれで かわる')}`,
  };
  F['twp-diff'] = {
    alt: 'いちらんせいの ふたごでも、かなり ちがう かたの しもんに なる ことが よく ある',
    svg: `${face(90, 40, 0.9)}${face(230, 40, 0.9)}${tip(90, 116, 0.9)}${whorl(90, 116, 0.85)}${tip(230, 116, 0.9)}${loopP(230, 116, 0.85)}
      ${T(160, 46, 'そっくり', 'tx-s')}
      ${cap('かたまで ちがう ことも')}`,
  };
  F['twp-stats'] = {
    alt: 'かたが おなじに なる わりあい：2008ねんの けんきゅうで ふたご 42％・ほかの ひと 25％、2012ねんの けんきゅうで いちらんせい 74％・でたらめな 2ほん 32％',
    svg: `${T(160, 30, '2008ねん', 'tx-s')}${bar(110, 38, 42 * 2, 18, C.pink, 'ふたご', '42%')}${bar(110, 62, 25 * 2, 18, C.grayL, 'ほか', '25%')}
      ${T(160, 102, '2012ねん', 'tx-s')}${bar(110, 110, 74 * 2, 18, C.pink, 'いちらんせい', '74%')}${bar(110, 134, 32 * 2, 18, C.grayL, 'でたらめ', '32%')}
      ${cap('ふたごは かたが そろいやすい')}`,
  };
  F['twp-machine'] = {
    alt: 'しもんを くらべる ソフトは いちらんせいの ふたごも みわけられたが、すこしだけ まちがえやすかった',
    svg: `<rect x="110" y="50" width="100" height="70" rx="8" style="fill:#e6eef0;stroke:${C.gray};stroke-width:2"/>${tip(60, 100, 0.7)}${whorl(60, 100, 0.6)}${tip(260, 100, 0.7)}${whorl(260, 98, 0.62)}
      ${A('M88 90H106')}${A('M232 90H214')}${T(160, 92, 'べつの ひと', 'tx-s')}${ok(160, 150, 12)}
      ${cap('きかいでも みわけられる')}`,
  };
  F['twp-police'] = {
    alt: 'しもんは「ばんにんふどう（おなじ ひとは いない）」「しゅうせいふへん（いっしょう かわらない）」',
    svg: `${tip(70, 100, 1.1)}${whorl(70, 100, 1)}<rect x="140" y="50" width="160" height="40" rx="8" style="fill:${C.pale}"/>${T(220, 76, 'ばんにんふどう', 'tx')}<rect x="140" y="104" width="160" height="40" rx="8" style="fill:${C.pale}"/>${T(220, 130, 'しゅうせいふへん', 'tx')}
      ${cap('みんな ちがって いっしょう かわらない')}`,
  };
})();
