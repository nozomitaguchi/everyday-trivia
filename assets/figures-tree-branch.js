// きの のびかたと えだの たかさの絵（接頭辞 tbh-）。部品は figures-kit2.js。
// 色の約束：みき・えだ＝ちゃいろ、ことし のびた ところ＝きみどり、けいせいそう＝きいろ、えだの つけね＝あかい てん、は＝みどり。
// F['tree-branch-height'] と F['tree-branch-height-compare'] は figures-observations.js に ある。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, ng, ok, sun } = window.AHA_KIT2;
  const WOOD = '#b0835a', NEW = '#8cc56a', CAMB = '#e5b844', BARK = '#7a5a3c', LEAF = '#2e8a63';
  const ground = (y = 170) => `<rect x="0" y="${y}" width="320" height="6" rx="3" style="fill:#e7d7b8"/>`;
  const leaves = (x, y, r = 16) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${LEAF};opacity:.85"/>`;
  // き 1ぽん（x: みきの まんなか、h: たかさ、grow: ことし のびた ぶん）
  const tree = (x, h, grow = 0, o = {}) => {
    const top = 170 - h;
    return `<path d="M${x} 170V${top}" style="stroke:${WOOD};stroke-width:${o.w || 10};stroke-linecap:round"/>
      ${grow ? `<path d="M${x} ${top}V${top - grow}" style="stroke:${NEW};stroke-width:${(o.w || 10) - 3};stroke-linecap:round"/>` : ''}
      <path d="M${x} 120L${x + 36} 100" style="stroke:${WOOD};stroke-width:5;stroke-linecap:round"/>${leaves(x + 40, 98, 12)}
      <circle cx="${x}" cy="120" r="5" style="fill:${C.red}"/>${leaves(x, top - grow - 6, 18)}`;
  };

  F['tbh-tip'] = {
    alt: 'きが ながく のびるのは えだや ねの さきと わきの め。さきの せいちょうてんで あたらしい さいぼうを つくる',
    svg: `${ground()}<path d="M160 170V70" style="stroke:${WOOD};stroke-width:12;stroke-linecap:round"/><path d="M160 70V34" style="stroke:${NEW};stroke-width:9;stroke-linecap:round"/>
      <path d="M160 110L214 84" style="stroke:${WOOD};stroke-width:6;stroke-linecap:round"/><path d="M214 84L236 74" style="stroke:${NEW};stroke-width:5;stroke-linecap:round"/>
      <circle cx="160" cy="30" r="8" style="fill:none;stroke:${C.red};stroke-width:3"/><circle cx="240" cy="72" r="8" style="fill:none;stroke:${C.red};stroke-width:3"/>
      ${T(100, 36, 'せいちょうてん', 'tx-s')}${T(270, 110, 'わきの め', 'tx-s')}
      ${cap('ながく なるのは さきっぽ')}`,
  };
  F['tbh-nail'] = {
    alt: 'みきに うった くぎは きが のびても うえに あがらない。えだの つけねの たかさも おなじ',
    svg: `${ground()}${tree(90, 100)}${tree(230, 100, 34)}
      <path d="M82 140h14M222 140h14" style="stroke:${C.gray};stroke-width:4"/><path d="M20 140H300" style="stroke:${C.gray};stroke-width:1;stroke-dasharray:4 4"/>
      ${T(90, 24, 'まえ', 'tx-s')}${T(256, 22, 'あと', 'tx-s', 'start')}${T(300, 132, 'くぎ', 'tx-s', 'end')}
      ${cap('くぎも つけねも あがらない')}`,
  };
  F['tbh-cambium'] = {
    alt: 'じゅひの すぐ したに けいせいそうが あり、うちがわに もくぶ、そとがわに しぶを つくって ふとる',
    svg: `<circle cx="120" cy="96" r="76" style="fill:${BARK}"/><circle cx="120" cy="96" r="66" style="fill:${CAMB}"/><circle cx="120" cy="96" r="62" style="fill:#e9cfa2"/>
      ${[50, 38, 26, 14].map(r => `<circle cx="120" cy="96" r="${r}" style="fill:none;stroke:${WOOD};stroke-width:1.5"/>`).join('')}
      ${L('M188 66L236 50')}${T(240, 54, 'じゅひ', 'tx-s', 'start')}${L('M184 96L236 96')}${T(240, 100, 'けいせいそう', 'tx-s', 'start')}${L('M160 130L236 142')}${T(240, 146, 'もくぶ', 'tx-s', 'start')}
      ${cap('じゅひの うちがわで ふとる')}`,
  };
  F['tbh-direction'] = {
    alt: 'せいちょうてんは うえしたの むきに、けいせいそうは よこの むきに さいぼうを つくる',
    svg: `${ground()}<rect x="140" y="50" width="40" height="120" rx="6" style="fill:${WOOD}"/>
      <path d="M160 46V16" class="arw"/>${T(210, 30, 'のびる', 'tx-s')}
      <path d="M140 120H100" class="arw"/><path d="M180 120H220" class="arw"/>${T(260, 124, 'ふとる', 'tx-s')}
      ${cap('のびる むきと ふとる むきは ちょっかく')}`,
  };
  F['tbh-ring'] = {
    alt: 'けいせいそうは はるから なつに はたらき ふゆは やすむので ねんりんが できる',
    svg: `<circle cx="110" cy="96" r="70" style="fill:#e9cfa2;stroke:${BARK};stroke-width:6"/>${[60, 48, 36, 24, 12].map(r => `<circle cx="110" cy="96" r="${r}" style="fill:none;stroke:${WOOD};stroke-width:2.5"/>`).join('')}
      ${sun(230, 60, 12)}${T(256, 64, 'はたらく', 'tx-s', 'start')}<circle cx="230" cy="120" r="10" style="fill:#cde2e8"/>${T(256, 124, 'やすむ', 'tx-s', 'start')}
      ${cap('やすむと すじが できる')}`,
  };
  F['tbh-shade'] = {
    alt: 'しげった はやしで ひが あたらなく なった したえだは ひかりの ちからが おちて かれる',
    svg: `${ground()}${sun(290, 24, 12)}${[80, 160, 240].map(x => `<path d="M${x} 170V40" style="stroke:${WOOD};stroke-width:9"/>${leaves(x, 40, 34)}`).join('')}
      <path d="M160 130L196 118" style="stroke:#8a7a68;stroke-width:4"/><path d="M196 118l8 -6M190 120l4 8" style="stroke:#8a7a68;stroke-width:2"/>
      ${T(226, 140, 'かれえだ', 'tx-s')}<rect x="40" y="90" width="240" height="70" style="fill:#555;opacity:.12"/>
      ${cap('ひかげの したえだは かれる')}`,
  };
  F['tbh-knot'] = {
    alt: 'いきた えだから できる ふしは まわりと つながる いきぶし、かれた えだからの ふしは つながらない しにぶし',
    svg: `<rect x="30" y="50" width="120" height="100" rx="4" style="fill:#e9cfa2"/>${[0, 1, 2, 3].map(i => `<path d="M30 ${62 + i * 24}Q90 ${50 + i * 24 + (i === 1 || i === 2 ? 8 : 0)} 150 ${62 + i * 24}" style="fill:none;stroke:${WOOD};stroke-width:1.5"/>`).join('')}<ellipse cx="90" cy="100" rx="14" ry="10" style="fill:${WOOD}"/>
      <rect x="170" y="50" width="120" height="100" rx="4" style="fill:#e9cfa2"/>${[0, 1, 2, 3].map(i => `<path d="M170 ${62 + i * 24}H290" style="stroke:${WOOD};stroke-width:1.5"/>`).join('')}<ellipse cx="230" cy="100" rx="14" ry="10" style="fill:#4a3626;stroke:#2c1f14;stroke-width:3"/>
      ${T(90, 40, 'いきぶし', 'tx')}${T(230, 40, 'しにぶし', 'tx')}${T(90, 172, 'つながる', 'tx-s')}${T(230, 172, 'つながらない', 'tx-s')}
      ${cap('えだの あとが ふしに なる')}`,
  };
  F['tbh-prune'] = {
    alt: 'えだうちは したえだを みきの つけねの ちかくで きる。きりくちは ふつう 1〜2ねんで じゅひに おおわれる',
    svg: `<path d="M80 168V20" style="stroke:${WOOD};stroke-width:30"/><ellipse cx="98" cy="110" rx="6" ry="12" style="fill:#e9cfa2;stroke:${BARK};stroke-width:2"/>
      ${A('M120 110H160')}
      <path d="M220 168V20" style="stroke:${WOOD};stroke-width:30"/><ellipse cx="238" cy="110" rx="4" ry="9" style="fill:#e9cfa2;stroke:${BARK};stroke-width:5"/>
      ${T(100, 150, 'きった すぐ', 'tx-s', 'start')}${T(256, 150, '1〜2ねん', 'tx-s', 'start')}
      ${cap('きりくちを じゅひが つつむ')}`,
  };
  F['tbh-scar'] = {
    alt: 'こうえんの きの みきで、えだを きった あとが まるく じゅひに つつまれかけて いる ところを、さわらずに みて さがす',
    svg: `<rect x="60" y="22" width="110" height="148" style="fill:${WOOD}"/><path d="M78 22V170M152 22V170" style="stroke:${BARK};stroke-width:3;stroke-dasharray:14 8"/>
      <ellipse cx="115" cy="94" rx="30" ry="34" style="fill:${BARK}"/><ellipse cx="115" cy="94" rx="17" ry="20" style="fill:#ecd9b8"/><ellipse cx="115" cy="94" rx="8" ry="10" style="fill:none;stroke:${WOOD};stroke-width:2"/>
      ${T(246, 76, 'きった あと', 'tx-s')}${L('M200 80L134 90')}${T(246, 126, 'じゅひの ふち', 'tx-s')}${L('M196 122L144 108')}
      ${cap('まるい あとを さがそう')}`,
  };
})();
