// てんじブロック: せんの ブロックは すすむ むき、てんの ブロックは とまって きをつける、きいろは みえにくい ひとにも みえる いろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const R = (x, y, w, h, c, rx = 0) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  const ok = (x, y, r = 12) => `<circle class="ln s-green" cx="${x}" cy="${y}" r="${r}" style="stroke-width:3"/>`;
  const ng = (x, y, r = 11) => `<path class="ln s-red" d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" style="stroke-width:3"/>`;
  // せんの ブロック（うえから）。vertical=true で たての せん
  const lineBlk = (x, y, s = 40, vertical = true, cls = 'yellow') => {
    let o = R(x, y, s, s, cls, 2);
    for (let i = 0; i < 4; i++) {
      const p = s * (0.2 + i * 0.2);
      o += vertical
        ? `<rect class="ln thin" x="${x + p - 2}" y="${y + s * 0.12}" width="4" height="${s * 0.76}" rx="2"/>`
        : `<rect class="ln thin" x="${x + s * 0.12}" y="${y + p - 2}" width="${s * 0.76}" height="4" rx="2"/>`;
    }
    return o;
  };
  // てんの ブロック（うえから）
  const dotBlk = (x, y, s = 40, cls = 'yellow') => {
    let o = R(x, y, s, s, cls, 2);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) o += `<circle class="ln thin" cx="${x + s * (0.2 + i * 0.2)}" cy="${y + s * (0.2 + j * 0.2)}" r="${s * 0.05}"/>`;
    return o;
  };
  const person = (x, y, s = 1, cls = 'blue', cane = false) => `<g transform="translate(${x} ${y}) scale(${s})"><circle class="pale" cx="0" cy="-60" r="13"/><circle class="ln thin" cx="0" cy="-60" r="13"/><path class="ln thin" d="M-5 -62h2M3 -62h2M-4 -55c3 2 5 2 8 0"/><path class="${cls}" d="M-14 -44h28l4 40h-36Z"/><path class="ln thin" d="M-14 -44h28l4 40h-36Z"/><path class="ln thin" d="M-8 -4v20M8 -4v20"/>${cane ? '<path class="ln" d="M14 -30L34 16" style="stroke-width:3"/><path class="ln s-red" d="M30 6L34 16" style="stroke-width:3"/>' : ''}</g>`;

  F['tactile-block'] = {
    alt: 'みちの きいろい でこぼこ、てんじブロック。せんの ブロックと てんの ブロックの 2しゅるいが ある',
    svg: `
      <path class="gray" d="M0 0H320V200H0Z" opacity=".25"/>
      ${[0, 1, 2].map(i => lineBlk(140, 20 + i * 40, 40)).join('')}
      ${dotBlk(140, 140, 40)}
      ${T(90, 80, 'せん', 'tx', 'end')}${A('M96 76H134')}
      ${T(90, 166, 'てん', 'tx', 'end')}${A('M96 162H134')}
      ${T(250, 100, 'なんの', 'tx')}${T(250, 120, 'ため？', 'tx')}`,
  };
  F['tb-who'] = {
    alt: 'てんじブロックは、めの みえない ひとや みえにくい ひとが、あんぜんに あるく ための みちしるべ',
    svg: `
      <path class="gray" d="M0 150H320V200H0Z" opacity=".3"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<g transform="translate(${10 + i * 44} 156) scale(1 .35)">${lineBlk(0, 0, 44, false)}</g>`).join('')}
      ${person(150, 150, 1.1, 'blue', true)}
      ${A('M200 120H260')}
      ${T(160, 30, 'あしの うらと しろい つえで', 'tx-s')}${T(160, 48, 'でこぼこを かんじとる', 'tx-s')}`,
  };
  F['tb-line'] = {
    alt: 'せんの ブロックは「この むきに すすむ」。せんの むきが すすむ むき',
    svg: `
      ${[0, 1, 2, 3].map(i => lineBlk(60, 10 + i * 45, 45)).join('')}
      ${A('M150 170V30')}
      ${T(230, 90, 'この むきに', 'tx')}${T(230, 112, 'すすむ', 'tx')}`,
  };
  F['tb-dot'] = {
    alt: 'てんの ブロックは「あぶない ところや もくてきち。ここで とまって きを つける」。おうだんほどうの てまえや かいだんの うえと した',
    svg: `
      ${dotBlk(40, 60, 70)}
      ${T(75, 156, 'とまって', 'tx')}${T(75, 176, 'きを つける', 'tx')}
      ${[0, 1, 2, 3].map(i => `<path class="gray" d="M${170 + i * 30} ${70 + i * 22}h${150 - i * 30}v22h${-(150 - i * 30)}Z"/><path class="ln thin" d="M${170 + i * 30} ${70 + i * 22}h${150 - i * 30}"/>`).join('')}
      <g transform="translate(170 52) scale(1 .4)">${dotBlk(0, 0, 44)}</g>
      ${T(240, 40, 'かいだんの まえ', 'tx-s')}`,
  };
  F['tb-path'] = {
    alt: 'せんを たどって すすみ、てんで とまると、そのさきに おうだんほどうが ある',
    svg: `
      ${[0, 1, 2].map(i => lineBlk(20 + i * 40, 80, 40, false)).join('')}
      ${dotBlk(140, 80, 40)}
      ${[0, 1, 2, 3, 4].map(i => `<rect class="white" x="200" y="${60 + i * 18}" width="110" height="10"/><rect class="ln thin" x="200" y="${60 + i * 18}" width="110" height="10"/>`).join('')}
      <path class="coal" d="M196 50H320V150H196Z" opacity=".2"/>
      ${T(80, 70, 'すすむ', 'tx-s')}${T(160, 70, 'とまる', 'tx-s')}${T(258, 46, 'おうだんほどう', 'tx-s')}
      ${A('M30 150H170')}`,
  };
  F['tb-yellow'] = {
    alt: 'きいろなのは、まわりの みちとの あかるさの ちがいを おおきくして、みえにくい ひとにも みえるように する ため',
    svg: `
      <path class="gray" d="M10 40H150V160H10Z"/>${lineBlk(55, 75, 50, true, 'gray')}
      <path class="gray" d="M170 40H310V160H170Z"/>${lineBlk(215, 75, 50, true, 'yellow')}
      ${ng(80, 184)}${ok(240, 184)}
      ${T(80, 30, 'まわりと おなじ いろ', 'tx-s')}${T(240, 30, 'きいろ：よく みえる', 'tx-s')}`,
  };
  F['tb-jis'] = {
    alt: '2001ねんに、でこぼこの かたちや おおきさが きまりで そろえられた。まえは かたちが まちまちだった',
    svg: `
      ${dotBlk(30, 60, 50)}<rect class="yellow" x="90" y="60" width="50" height="50" rx="2"/><rect class="ln thin" x="90" y="60" width="50" height="50" rx="2"/>${[0, 1, 2].map(i => [0, 1, 2].map(j => `<circle class="ln thin" cx="${100 + i * 15}" cy="${70 + j * 15}" r="5"/>`).join('')).join('')}
      ${T(85, 40, 'まえ：まちまち', 'tx-s')}
      ${A('M150 85H176')}
      ${dotBlk(190, 60, 50)}${dotBlk(250, 60, 50)}
      ${T(250, 40, 'いま：おなじ かたち', 'tx-s')}
      ${T(160, 160, '2001ねんに きまりで そろえた', 'tx')}`,
  };
  F['tb-inner'] = {
    alt: 'えきの ホームには、てんの ブロックの うちがわに 1ぽん せんを たした ブロックが ある。せんの ある ほうが ホームの うちがわ',
    svg: `
      <path class="gray" d="M0 40H320V160H0Z" opacity=".3"/>
      <path class="coal" d="M0 160H320V200H0Z" opacity=".5"/><path class="ln" d="M0 178H320M0 192H320"/>
      ${T(160, 196, 'せんろ', 'tx-s')}
      ${[0, 1, 2, 3, 4].map(i => dotBlk(20 + i * 56, 110, 44)).join('')}
      ${[0, 1, 2, 3, 4].map(i => `<rect class="ln" x="${22 + i * 56}" y="100" width="40" height="4" rx="2" style="stroke-width:2"/>`).join('')}
      ${A('M160 90V60')}${T(160, 50, 'こっちが ホームの うちがわ', 'tx-s')}`,
  };
  F['tb-miyake'] = {
    alt: 'みやけ せいいちさんは、しろい つえで あるく ともだちを みて「あんぜんに あるける めじるしを つくりたい」と かんがえ、1965ねんに てんじブロックを かんがえた',
    svg: `
      ${person(80, 150, 1.1, 'green')}
      ${person(220, 150, 1.1, 'blue', true)}
      <path class="white" d="M100 30h120a10 10 0 0 1 10 10v24a10 10 0 0 1 -10 10h-80l-14 14v-14h-26a10 10 0 0 1 -10 -10v-24a10 10 0 0 1 10 -10Z"/><path class="ln thin" d="M100 30h120a10 10 0 0 1 10 10v24a10 10 0 0 1 -10 10h-80l-14 14v-14h-26a10 10 0 0 1 -10 -10v-24a10 10 0 0 1 10 -10Z"/>
      ${T(160, 50, 'あんぜんに あるける', 'tx-s')}${T(160, 66, 'めじるしを つくりたい', 'tx-s')}
      ${T(80, 190, 'みやけ せいいちさん', 'tx-s')}${T(220, 190, 'ともだち', 'tx-s')}`,
  };
  F['tb-history'] = (window.AHA_TIMELINE || (() => ({ svg: '' })))([
    { y: '1965', t: 'みやけ せいいちさんが', t2: 'てんじブロックを かんがえる' },
    { y: '1967', t: 'おかやまの こうさてんに', t2: 'せかいで はじめて しく', c: 'orange' },
    { y: '3がつ18にち', t: 'いまは', t2: '「てんじブロックの ひ」' },
    { y: '2001', t: 'でこぼこの かたちを', t2: 'きまりで そろえる' },
  ], 'てんじブロックのれきし。1965ねんにみやけせいいちさんがかんがえ、1967ねん3がつ18にちにおかやまのこうさてんにせかいではじめてしかれた。3がつ18にちはてんじブロックのひ。2001ねんにかたちをそろえた');
  F['tb-dont'] = {
    alt: 'てんじブロックの うえで たちどまったり、じてんしゃや にもつを おいたり しない。つまずいて とても あぶない',
    svg: `
      ${[0, 1, 2, 3, 4, 5].map(i => lineBlk(10 + i * 50, 120, 50, false)).join('')}
      <circle class="coal" cx="120" cy="120" r="18"/><circle class="coal" cx="180" cy="120" r="18"/><path class="ln" d="M120 120L150 96L180 120M150 96V84h12" style="stroke-width:3"/>
      ${ng(150, 70)}
      ${R(230, 96, 40, 30, 'brown', 3)}${ng(250, 80)}
      ${T(160, 194, 'ブロックの うえに おかない、とまらない', 'tx-s')}`,
  };
  F['tb-look'] = {
    alt: 'えきや ほどうで、せんの ブロックが てんの ブロックに かわる ところを さがし、その さきに なにが あるか みる。ブロックの うえでは とまらない',
    svg: `
      ${[0, 1].map(i => lineBlk(30 + i * 44, 80, 44, false)).join('')}${dotBlk(118, 80, 44)}
      <circle class="ln s-red" cx="140" cy="102" r="34" style="stroke-width:3"/>
      ${A('M180 102H210')}
      ${T(260, 86, 'おうだんほどう？', 'tx-s')}${T(260, 104, 'かいだん？', 'tx-s')}${T(260, 122, 'かいさつ？', 'tx-s')}
      ${T(160, 30, 'せんが てんに かわる ところ', 'tx-s')}
      ${T(160, 180, 'みるだけ。ブロックの うえでは とまらない', 'tx-s')}`,
  };
})();
