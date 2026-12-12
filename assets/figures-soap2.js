// せっけん の つづき：せっけんとは なにか（trivia/soap-basics.md）と、せっけんの つくりかた（trivia/soap-making.md）の え。
// いろの やくそく：あぶら＝きいろ、アルカリ＝あお、せっけんの つぶ＝あかい あたま＋くろい しっぽ、グリセリン＝むらさき。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const f1 = n => (+n).toFixed(1);
  const ok = (x, y, r = 12) => `<circle class="green" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2} ${y}l${r / 3} ${r / 3} ${r / 2}-${r / 2}"/>`;
  const ng = (x, y, r = 12) => `<circle class="red" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2.4} ${y - r / 2.4}l${r / 1.2} ${r / 1.2}M${x + r / 2.4} ${y - r / 2.4}l-${r / 1.2} ${r / 1.2}"/>`;
  // くろい しっぽ（ぎざぎざ）。x,y から みぎへ ながさ len
  const zig = (x, y, len = 40, cls = '#33322e') => { let d = `M${x} ${y}`; for (let i = 0; i < len / 6; i++) d += `l3 ${i % 2 ? 3 : -3} 3 ${i % 2 ? -3 : 3}`; return `<path d="${d}" style="fill:none;stroke:${cls};stroke-width:2;stroke-linecap:round;stroke-linejoin:round"/>`; };
  // せっけんの つぶ（あかい あたま＋しっぽ）。ang は しっぽの むき
  const sm = (x, y, ang = 0, s = 1, head = 'red') => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)}) scale(${s})">${zig(5, 0, 30)}<circle class="${head}" cx="0" cy="0" r="5.5"/><circle class="ln thin" cx="0" cy="0" r="5.5"/></g>`;
  // あぶらの つぶ（グリセリンの むらさきの はしらに、しっぽ 3ぼん）
  const fat = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect class="purple" x="-8" y="-26" width="16" height="52" rx="6"/><rect class="ln thin" x="-8" y="-26" width="16" height="52" rx="6"/>
    ${[-17, 0, 17].map(dy => `<rect class="yellow" x="8" y="${dy - 5}" width="8" height="10" rx="2"/>${zig(16, dy, 42)}`).join('')}</g>`;
  const glycerin = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect class="purple" x="-8" y="-26" width="16" height="52" rx="6"/><rect class="ln thin" x="-8" y="-26" width="16" height="52" rx="6"/></g>`;
  // せっけん（かたまり）
  const bar = (x, y, w = 70, h = 34, cls = 'pink') => `<rect class="white" x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/><rect class="${cls}" x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="8" opacity=".6"/><rect class="ln" x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/>`;
  // せんざいの ボトル（うらの ラベルつき）
  const bottle = (x, y, cls = 'blue', label = '') => `<path class="${cls}" d="M${x + 14} ${y}h20v14h8q8 6 8 18v76q0 8-8 8h-36q-8 0-8-8v-76q0-12 8-18h8Z"/><path class="ln" d="M${x + 14} ${y}h20v14h8q8 6 8 18v76q0 8-8 8h-36q-8 0-8-8v-76q0-12 8-18h8Z"/>
    <rect class="white" x="${x + 2}" y="${y + 46}" width="44" height="52" rx="4"/><rect class="ln thin" x="${x + 2}" y="${y + 46}" width="44" height="52" rx="4"/>
    <path class="ln thin s-soft" d="M${x + 8} ${y + 72}h32M${x + 8} ${y + 80}h32M${x + 8} ${y + 88}h24"/>${label ? T(x + 24, y + 63, label, 'tx-k') : ''}`;
  // ヤシの き
  const palm = (x, y) => `<path d="M${x} ${y}q4 -40 -2 -70" style="fill:none;stroke:#b0835a;stroke-width:6;stroke-linecap:round"/>
    ${[[-34, -8], [-26, 10], [30, -6], [24, 12], [2, -26]].map(([dx, dy]) => `<path class="green" d="M${x - 2} ${y - 70}q${dx / 2} ${dy - 14} ${dx} ${dy}q${-dx / 3} -4 ${-dx} ${-dy}Z"/>`).join('')}
    <circle class="brown" cx="${x - 6}" cy="${y - 64}" r="5"/><circle class="brown" cx="${x + 3}" cy="${y - 62}" r="5"/>`;
  // うし
  const cow = (x, y) => `<g transform="translate(${x} ${y})"><rect class="white" x="-30" y="-24" width="54" height="30" rx="12"/><rect class="ln thin" x="-30" y="-24" width="54" height="30" rx="12"/>
    <path class="coal" d="M-14 -24q8 10 0 18q-10 0-10-10Z" style="stroke:none"/><ellipse class="white" cx="32" cy="-22" rx="12" ry="10"/><ellipse class="ln thin" cx="32" cy="-22" rx="12" ry="10"/>
    <ellipse class="pink" cx="38" cy="-18" rx="6" ry="4"/><path class="ln thin" d="M-24 6v14M-10 6v14M6 6v14M18 6v14M26 -32l-4 -6M36 -32l4 -6"/><circle cx="30" cy="-25" r="1.6" style="fill:#33322e"/></g>`;
  // かま（けん化がま）
  const kettle = (x, y, w = 110, h = 96, fill = '') => `<path class="gray" d="M${x} ${y}h${w}v${h - 20}q0 20 -20 20h${-(w - 40)}q-20 0 -20 -20Z"/>${fill}<path class="ln" d="M${x} ${y}h${w}v${h - 20}q0 20 -20 20h${-(w - 40)}q-20 0 -20 -20Z"/>`;
  const flame = (x, y) => `<path class="orange" d="M${x} ${y}q-8 -8 -2 -18q2 8 6 6q4 -6 0 -14q12 10 6 26Z"/><path class="ln thin" d="M${x} ${y}q-8 -8 -2 -18q2 8 6 6q4 -6 0 -14q12 10 6 26Z"/>`;
  const steam = (x, y) => `<path class="ln thin s-soft" d="M${x} ${y}q-6 -8 0 -16q6 -8 0 -16M${x + 14} ${y}q-6 -8 0 -16q6 -8 0 -16"/>`;
  const rowsFig = (head, rows, colX = [14, 150], alt) => {
    const h = 44 + rows.length * 44;
    return {
      alt,
      box: `0 0 320 ${h}`,
      svg: `${head.map((s, i) => T(colX[i], 22, s, 'tx-s', 'start')).join('')}
        ${rows.map((r, i) => { const y = 34 + i * 44; return `<rect class="${r.c || 'pale'}" x="6" y="${y}" width="308" height="38" rx="6" opacity=".55"/>${r.cells.map((s, j) => Array.isArray(s) ? `${T(colX[j], y + 16, s[0], 'tx-k', 'start')}${T(colX[j], y + 31, s[1], 'tx-k', 'start')}` : T(colX[j], y + 24, s, 'tx-k', 'start')).join('')}`; }).join('')}`,
    };
  };
  window.AHA_SOAP2 = { T, A, f1, ok, ng, zig, sm, fat, glycerin, bar, bottle, palm, cow, kettle, flame, steam, rowsFig };

  // ===================== せっけんとは なにか =====================
  F['soap-basics'] = {
    alt: 'あぶらに アルカリを まぜると、せっけんと グリセリンに わかれる。せっけんは あわを たてて よごれを おとす',
    box: '0 0 320 190',
    svg: `${fat(56, 80, 1.1)}
      ${T(66, 130, 'あぶら', 'tx')}
      <circle class="blue" cx="128" cy="60" r="9"/><circle class="ln thin" cx="128" cy="60" r="9"/><circle class="blue" cx="128" cy="86" r="9"/><circle class="ln thin" cx="128" cy="86" r="9"/><circle class="blue" cx="128" cy="112" r="9"/><circle class="ln thin" cx="128" cy="112" r="9"/>
      ${T(128, 140, 'アルカリ', 'tx-s')}
      ${A('M150 86h28')}
      ${bar(196, 44, 104, 46)}
      ${T(248, 108, 'せっけん', 'tx')}
      ${glycerin(290, 150, 0.6)}${T(276, 156, 'グリセリン', 'tx-s', 'end')}
      ${[[200, 30, 8], [218, 22, 6], [290, 30, 7]].map(([x, y, r]) => `<circle class="white" cx="${x}" cy="${y}" r="${r}"/><circle class="ln thin s-soft" cx="${x}" cy="${y}" r="${r}"/>`).join('')}`,
  };

  F['sbs-split'] = {
    alt: 'あぶらの つぶは、むらさきの はしらに しっぽが 3ぼん。アルカリを くわえると しっぽが はなれて あかい あたまが つき、せっけんの つぶ 3こと グリセリンに わかれる',
    box: '0 0 320 200',
    svg: `${fat(40, 92, 1)}
      ${T(58, 140, 'あぶら', 'tx')}
      ${T(58, 160, '（ゆし）', 'tx-s')}
      ${A('M112 92h34')}${T(129, 80, 'アルカリ', 'tx-s')}
      <circle class="blue" cx="129" cy="110" r="7"/><circle class="ln thin" cx="129" cy="110" r="7"/>
      ${[56, 92, 128].map(y => sm(196, y, 0, 1.2)).join('')}
      ${T(248, 30, 'せっけんの つぶ', 'tx-s')}
      ${glycerin(290, 172, 0.55)}${T(260, 178, 'グリセリン', 'tx-s', 'end')}
      ${T(214, 150, '× 3', 'tx-s', 'start')}`,
  };

  F['sbs-salt'] = {
    alt: '1823ねん、シュヴルールは、アルカリが あぶらを グリセリンと しぼうさんに わけると しめした。それまでは、あぶらが まるごと せっけんに なると おもわれて いた',
    box: '0 0 320 190',
    svg: `${T(80, 24, 'むかしの かんがえ', 'tx-s')}${T(240, 24, 'シュヴルール（1823）', 'tx-s')}
      <path d="M160 14V180" style="stroke:#c8c2b4;stroke-width:1.5;stroke-dasharray:3 5"/>
      ${fat(40, 76, 0.8)}${A('M100 76h14')}
      <rect class="pink" x="120" y="50" width="30" height="52" rx="8"/><rect class="ln thin" x="120" y="50" width="30" height="52" rx="8"/>
      ${T(80, 130, 'まるごと せっけん？', 'tx')}${ng(80, 156, 11)}
      ${fat(176, 76, 0.8)}${A('M232 76h12')}
      ${[56, 76, 96].map(y => zig(254, y, 36)).join('')}${T(272, 122, 'しぼうさん', 'tx-s')}
      ${glycerin(300, 150, 0.45)}${T(286, 156, 'グリセリン', 'tx-s', 'end')}
      ${ok(200, 156, 11)}`,
  };

  F['sbs-name'] = {
    alt: 'せいぶんの なまえは「しぼうさん」と、むすびついた きんぞくの なまえを あわせる。しぼうさんナトリウムは かたまりやすく、しぼうさんカリウムは みずに とけやすい',
    box: '0 0 320 190',
    svg: `${zig(20, 50, 48)}${T(46, 32, 'しぼうさん', 'tx-s')}
      ${T(90, 55, '＋', 'tx-b')}
      <circle class="red" cx="122" cy="50" r="12"/><circle class="ln thin" cx="122" cy="50" r="12"/>${T(122, 32, 'ナトリウム', 'tx-s')}
      ${A('M144 50h22')}${T(240, 55, 'しぼうさんナトリウム', 'tx-s')}
      ${zig(20, 130, 48)}${T(90, 135, '＋', 'tx-b')}
      <circle class="orange" cx="122" cy="130" r="12"/><circle class="ln thin" cx="122" cy="130" r="12"/>${T(122, 112, 'カリウム', 'tx-s')}
      ${A('M144 130h22')}${T(240, 135, 'しぼうさんカリウム', 'tx-s')}
      ${bar(206, 66, 68, 26)}${T(240, 106, 'かたまる', 'tx-s')}
      <path class="glass" d="M214 154h52l-6 30h-40Z"/><path class="ln thin" d="M214 154h52l-6 30h-40Z"/>${T(240, 150, 'とけやすい', 'tx-s')}`,
  };

  F['sbs-oils'] = {
    alt: 'せっけんの げんりょうの あぶらは、パームヤシや ココヤシなどの しょくぶつや、うしの あぶら',
    box: '0 0 320 170',
    svg: `${palm(60, 130)}${T(60, 156, 'ヤシの み', 'tx')}
      ${cow(220, 112)}${T(222, 156, 'うしの あぶら', 'tx')}
      <ellipse class="yellow" cx="140" cy="118" rx="20" ry="8"/><path class="yellow" d="M120 118v-26q20 -10 40 0v26Z"/><path class="ln thin" d="M120 92v26q20 10 40 0v-26M120 92q20 10 40 0"/>${T(140, 82, 'あぶら', 'tx-s')}`,
  };

  F['sbs-match'] = {
    alt: 'できた せっけんの つぶは、みずが すきな あたまと、あぶらが すきな しっぽの マッチぼうの かたち。あぶらの よごれを かこんで みずへ はこぶ',
    box: '0 0 320 170',
    svg: `${sm(40, 80, 0, 2.2)}
      ${T(40, 112, 'みずが すき', 'tx-s')}${T(104, 132, 'あぶらが すき', 'tx-s')}
      ${A('M150 80h20')}
      <rect class="glass" x="178" y="14" width="136" height="140" rx="10"/>
      <circle class="yellow" cx="246" cy="84" r="16"/><circle class="ln thin" cx="246" cy="84" r="16"/>
      ${Array.from({ length: 10 }, (_, i) => { const th = (2 * Math.PI * i) / 10; return sm(246 + 34 * Math.cos(th), 84 + 34 * Math.sin(th), (th * 180) / Math.PI + 180, 0.75); }).join('')}
      ${T(246, 146, 'よごれを かこむ', 'tx-s')}`,
  };

  F['sbs-three-kinds'] = rowsFig(['せんたくよう〜', 'よごれを おとす せいぶん'], [
    { cells: ['せっけん', 'せっけん だけ'], c: 'pink' },
    { cells: ['ふくごう せっけん', ['せっけんが 70％いじょう', '＋ほかの もの']], c: 'yellow' },
    { cells: ['ごうせい せんざい', ['せっけん いがいが', '30％より おおい']], c: 'blue' },
  ], [14, 140], 'せんたくようの せんざいの ひんめいは 3つ。せっけん だけなら せっけん、せっけんが 70％いじょうで ほかも まざれば ふくごうせっけん、せっけん いがいが 30％より おおいと ごうせいせんざい');

  F['sbs-kitchen'] = {
    alt: 'せっけんの わりあいの さかいめ。せんたくようは 70％、だいどころようは 60％',
    box: '0 0 320 170',
    svg: `${[['せんたくよう', 70, 52], ['だいどころよう', 60, 118]].map(([n, p, y]) => `${T(12, y - 14, n, 'tx', 'start')}
        <rect class="pink" x="12" y="${y - 4}" width="${f1(2.9 * p)}" height="22" rx="4"/><rect class="blue" x="${f1(12 + 2.9 * p)}" y="${y - 4}" width="${f1(2.9 * (100 - p))}" height="22" rx="4" opacity=".6"/>
        <rect class="ln thin" x="12" y="${y - 4}" width="290" height="22" rx="4"/>
        <path class="ln" d="M${f1(12 + 2.9 * p)} ${y - 10}v34"/>${T(12 + 2.9 * p, y + 38, p + '％', 'tx')}`).join('')}
      ${T(60, 160, 'せっけんの ぶん', 'tx-s')}${T(270, 160, 'ほかの もの', 'tx-s')}`,
  };

  F['sbs-1916'] = {
    alt: 'せっけんは なんぜんねんも まえから ある。ごうせいせんざいは 1916ねん ドイツで うまれた、100ねんほどの あたらしい もの',
    box: '0 0 320 150',
    svg: `<path class="ln" d="M14 80H306"/>
      ${[[24, 'まえ2500'], [230, '1916'], [300, 'いま']].map(([x, s]) => `<path class="ln thin" d="M${x} 72v16"/>${T(x, 106, s, 'tx-s')}`).join('')}
      <rect class="pink" x="24" y="44" width="276" height="18" rx="5"/>${T(110, 57, 'せっけん', 'tx-k')}
      <rect class="blue" x="230" y="20" width="70" height="18" rx="5"/>${T(265, 33, 'ごうせい', 'tx-k')}
      ${T(160, 134, 'ごうせいせんざいは、ずっと あたらしい', 'tx')}`,
  };

  F['sbs-law-split'] = {
    alt: 'からだや てを あらう せっけんは けしょうひん。せんたくようや だいどころようの せっけんは、かていようひんの ひょうじの きまり',
    box: '0 0 320 180',
    svg: `<path d="M160 14V170" style="stroke:#c8c2b4;stroke-width:1.5;stroke-dasharray:3 5"/>
      ${bar(44, 50, 72, 36, 'pink')}
      <path class="pale" d="M58 108q-10 -4 -4 -12h40q8 6 0 12Z"/><path class="ln thin" d="M58 108q-10 -4 -4 -12h40q8 6 0 12Z"/>
      ${T(80, 34, 'からだ・て', 'tx')}${T(80, 140, 'けしょうひん', 'tx-b')}${T(80, 160, '（やっきほう）', 'tx-s')}
      ${bottle(216, 24, 'blue')}
      ${T(240, 160, 'ひょうじの きまり', 'tx')}`,
  };

  F['sbs-quasi'] = {
    alt: 'ひふの さっきんや しょうどくに つかう せっけんは、けしょうひんでは なく いやくぶがいひん',
    box: '0 0 320 150',
    svg: `${bar(30, 50, 90, 42, 'green')}
      <path class="ln s-red" d="M68 71h14M75 64v14" style="stroke-width:3"/>
      ${A('M134 71h30')}
      <rect class="green" x="176" y="44" width="130" height="54" rx="10" opacity=".7"/>${T(241, 68, 'いやくぶがいひん', 'tx-k')}${T(241, 86, 'さっきん・しょうどく', 'tx-k')}
      ${T(160, 130, 'けしょうひんとは べつの なかま', 'tx')}`,
  };

  F['sbs-handmade-ng'] = {
    alt: 'せっけんづくりで つかう すいさんかナトリウムは げきぶつ。はだや めに つくと けがを する。いえで つくらない',
    box: '0 0 320 170',
    svg: `<rect class="white" x="40" y="40" width="70" height="90" rx="6"/><rect class="ln" x="40" y="40" width="70" height="90" rx="6"/>
      <rect class="red" x="48" y="62" width="54" height="30" rx="3"/>${T(75, 82, 'げきぶつ', 'tx-w')}
      ${T(75, 150, 'すいさんかナトリウム', 'tx-s')}
      <circle class="pale" cx="200" cy="72" r="26"/><circle class="ln thin" cx="200" cy="72" r="26"/><circle cx="190" cy="68" r="3" style="fill:#33322e"/><circle cx="210" cy="68" r="3" style="fill:#33322e"/>
      <path class="pale" d="M250 120q10 -26 30 -20l6 30h-34Z"/><path class="ln thin" d="M250 120q10 -26 30 -20l6 30h-34Z"/>
      ${ng(256, 54, 14)}${T(240, 150, 'め・はだに つくと けが', 'tx-s')}`,
  };

  F['sbs-ph-table'] = {
    alt: 'えきせいの ひょうじ。pH 11より おおきいと アルカリせい、8より おおきく 11いかで じゃくアルカリせい、6いじょう 8いかは ちゅうせい（ごうせいせんざい）',
    box: '0 0 320 160',
    svg: `${Array.from({ length: 9 }, (_, i) => { const v = 5 + i; const x = 16 + i * 32; return `<rect x="${x}" y="40" width="32" height="26" style="fill:${v <= 8 ? '#9cc49a' : v <= 11 ? '#8fb6d6' : '#8f83bf'}"/>${T(x, 84, v, 'tx-s')}`; }).join('')}
      <rect class="ln thin" x="16" y="40" width="288" height="26"/>
      <path class="ln" d="M112 32v42M208 32v42"/>
      ${T(64, 30, 'ちゅうせい', 'tx-s')}${T(160, 30, 'じゃくアルカリせい', 'tx-s')}${T(260, 30, 'アルカリせい', 'tx-s')}
      ${T(16, 104, 'pH', 'tx-s', 'start')}
      ${T(64, 130, 'ごうせいせんざい', 'tx-s')}${T(64, 146, 'だけ', 'tx-s')}${T(210, 138, 'せっけんは こちら', 'tx')}`,
  };

  F['sbs-ph-measured'] = {
    alt: 'しはんの せんたくよう せっけん 3しゅるいを とかした みずの pHは 9.67から 10.42。じゃくアルカリせいの まんなかあたり',
    box: '0 0 320 150',
    svg: `<rect x="16" y="60" width="288" height="18" rx="4" style="fill:#8fb6d6"/><rect class="ln thin" x="16" y="60" width="288" height="18" rx="4"/>
      ${[8, 9, 10, 11].map((v, i) => `<path class="ln thin" d="M${16 + i * 96} 78v8"/>${T(16 + i * 96, 102, v, 'tx-s')}`).join('')}
      ${[9.67, 10.37, 10.42].map((v, i) => { const x = 16 + (v - 8) * 96; return `<path class="ln" d="M${f1(x)} 54v-${14 + i * 12}"/><circle class="pink" cx="${f1(x)}" cy="${40 - i * 12}" r="6"/><circle class="ln thin" cx="${f1(x)}" cy="${40 - i * 12}" r="6"/>`; }).join('')}
      ${T(160, 128, 'せっけん 3しゅるい：9.67〜10.42', 'tx')}`,
  };

  F['sbs-wool-neutral'] = {
    alt: 'けや きぬの ふくを あらう せんざいは、あらう みずが ちゅうせいに なる もの',
    box: '0 0 320 160',
    svg: `<path class="purple" d="M60 40l-26 18 10 18 12-6v56h60v-56l12 6 10-18-26-18q-6 10-26 10t-26-10Z" opacity=".75"/><path class="ln" d="M60 40l-26 18 10 18 12-6v56h60v-56l12 6 10-18-26-18q-6 10-26 10t-26-10Z"/>
      <path class="ln thin s-soft" d="M66 84q20 8 48 0M66 100q20 8 48 0"/>${T(90, 150, 'け・きぬ', 'tx')}
      ${bottle(200, 6, 'green')}${T(224, 152, 'ちゅうせいの せんざい', 'tx')}`,
  };

  F['soap-sbs-look'] = {
    alt: 'せんざいの うらの ひょうじの「ひんめい」と「えきせい」を みて、せっけんか ごうせいせんざいか、よそうしてから くらべる',
    box: '0 0 320 200',
    svg: `${[[20, 'pink', 'せっけん', 'じゃくアルカリ'], [170, 'blue', 'ごうせい', 'ちゅうせい']].map(([x, c, a, b]) => `
      <rect class="white" x="${x}" y="20" width="130" height="130" rx="8"/><rect class="ln" x="${x}" y="20" width="130" height="130" rx="8"/>
      <rect class="${c}" x="${x + 8}" y="30" width="114" height="24" rx="4" opacity=".7"/>${T(x + 65, 47, 'ひんめい', 'tx-k')}
      ${T(x + 65, 76, a + '？', 'tx')}
      <rect class="${c}" x="${x + 8}" y="88" width="114" height="24" rx="4" opacity=".7"/>${T(x + 65, 105, 'えきせい', 'tx-k')}
      ${T(x + 65, 134, b + '？', 'tx-s')}`).join('')}
      ${T(160, 178, 'よそうしてから、うらを みる', 'tx')}${T(160, 194, 'くちに いれない', 'tx-s')}`,
  };

  // ===================== せっけんの つくりかた =====================
  F['soap-making'] = {
    alt: 'おおきな かまで あぶらと アルカリを にて、できた せっけんの もとを かためて、かたを おして せっけんに する',
    box: '0 0 320 180',
    svg: `${kettle(14, 50, 110, 90, `<rect class="yellow" x="16" y="74" width="106" height="44" opacity=".7"/>`)}${flame(60, 166)}${steam(100, 44)}
      ${T(50, 30, 'かまで にる', 'tx-s')}
      ${A('M134 100h26')}
      <rect class="pink" x="170" y="80" width="56" height="40" rx="4"/><rect class="ln thin" x="170" y="80" width="56" height="40" rx="4"/>${T(198, 140, 'もと', 'tx-s')}
      ${A('M232 100h18')}
      ${bar(254, 82, 56, 36)}${T(282, 140, 'せっけん', 'tx-s')}`,
  };

  F['smk-two-ways'] = {
    alt: 'つくりかたは 2つ。けんかほう（かまだき）は あぶらと アルカリを にて しおみずで とりだし、やく 1しゅうかん。ちゅうわほうは さきに あぶらを わけてから アルカリを くわえ、すうじかん',
    box: '0 0 320 200',
    svg: `${T(12, 26, 'けんかほう（かまだき）', 'tx', 'start')}
      ${fat(30, 62, 0.55)}${T(70, 66, '＋アルカリ', 'tx-s', 'start')}${A('M136 62h18')}
      ${kettle(162, 42, 52, 42)}${A('M222 62h18')}${bar(248, 48, 56, 28)}
      ${T(300, 100, 'やく 1しゅうかん', 'tx-s', 'end')}
      <path d="M10 112H310" style="stroke:#c8c2b4;stroke-width:1.5;stroke-dasharray:3 5"/>
      ${T(12, 134, 'ちゅうわほう', 'tx', 'start')}
      ${fat(30, 168, 0.55)}${A('M70 168h14')}
      ${[156, 168, 180].map(y => zig(92, y, 30)).join('')}${glycerin(140, 168, 0.45)}
      ${T(160, 172, '＋アルカリ', 'tx-s', 'start')}${A('M222 168h18')}${bar(248, 154, 56, 28)}
      ${T(300, 196, 'すうじかん', 'tx-s', 'end')}`,
  };

  F['smk-step1'] = {
    alt: 'けんかがまに あぶらを いれ、ねっして かきまぜながら、みずと すいさんかナトリウムを くわえる。おんどは 100どくらい',
    box: '0 0 320 200',
    svg: `${kettle(90, 60, 140, 110, `<rect class="yellow" x="92" y="96" width="136" height="60" opacity=".7"/>`)}
      <path class="ln" d="M160 30v100M140 130h40"/>${flame(150, 196)}${flame(176, 196)}
      ${[[60, 40, 'yellow', 'あぶら'], [260, 40, 'blue', 'アルカリ']].map(([x, y, c, s]) => `<rect class="${c}" x="${x - 26}" y="${y - 14}" width="52" height="24" rx="5"/><rect class="ln thin" x="${x - 26}" y="${y - 14}" width="52" height="24" rx="5"/>${T(x, y + 3, s, 'tx-k')}`).join('')}
      ${A('M70 58q10 20 26 30')}${A('M250 58q-10 20 -26 30')}
      ${T(270, 130, '100どくらい', 'tx-s')}${T(60, 130, 'かきまぜる', 'tx-s')}`,
  };

  F['smk-step2'] = {
    alt: 'しょくえんすいを くわえると、うえに せっけん、したに いらない ものを ふくんだ えき（せっけんあまみず）に わかれる。これが えんせき',
    box: '0 0 320 190',
    svg: `${kettle(80, 50, 140, 110, `<rect class="pink" x="82" y="70" width="136" height="36" opacity=".8"/><rect class="glass" x="82" y="106" width="136" height="50"/>`)}
      <path class="white" d="M40 24h40v18l-10 10h-20l-10-10Z"/><path class="ln thin" d="M40 24h40v18l-10 10h-20l-10-10Z"/>${T(60, 18, 'しおみず', 'tx-s')}
      ${A('M76 50q8 8 14 14')}
      ${T(260, 90, 'せっけん', 'tx', 'start')}${A('M256 86h-30')}
      ${T(260, 134, 'あまみず', 'tx', 'start')}${A('M256 130h-30')}
      ${T(150, 184, 'えんせき', 'tx-b')}`,
  };

  F['smk-step3'] = {
    alt: 'えんせきを 2かい くりかえすと、みずが やく 30％の、あつい うちは とろりと した じゅんどの たかい えきじょうの せっけん（ニートソープ）が できる',
    box: '0 0 320 170',
    svg: `${[0, 1].map(i => `${kettle(20 + i * 100, 40, 70, 64, `<rect class="pink" x="${22 + i * 100}" y="52" width="66" height="22" opacity=".8"/><rect class="glass" x="${22 + i * 100}" y="74" width="66" height="26"/>`)}${T(55 + i * 100, 30, (i + 1) + 'かいめ', 'tx-s')}`).join('')}
      ${A('M196 72h18')}
      <path class="pink" d="M228 40h70l-6 70q0 8-8 8h-42q-8 0-8-8Z" opacity=".9"/><path class="ln" d="M228 40h70l-6 70q0 8-8 8h-42q-8 0-8-8Z"/>
      <path class="pink" d="M262 118q-4 14 0 24q4-10 0-24" /><path class="ln thin" d="M262 118q-4 14 0 24"/>
      ${T(262, 158, 'ニートソープ', 'tx')}${T(150, 140, 'みず やく 30％', 'tx-s')}`,
  };

  F['smk-step4'] = {
    alt: 'しょくにんが やく 1しゅうかん、かまの なかを みつづける。60トン はいる かまが 11き ある こうじょうも ある',
    box: '0 0 320 190',
    svg: `${kettle(150, 40, 150, 120, `<rect class="pink" x="152" y="70" width="146" height="40" opacity=".8"/>`)}
      ${T(225, 30, '60トンの かま', 'tx-s')}
      <g transform="translate(90 168)"><path class="ln thin" d="M-6 0v-24M6 0v-24"/><path class="blue" d="M-14 -56h28l4 32h-36Z"/><path class="ln thin" d="M-14 -56h28l4 32h-36Z"/><circle class="pale" cx="0" cy="-70" r="13"/><circle class="ln thin" cx="0" cy="-70" r="13"/><path class="ln thin" d="M14 -50l30 -16"/></g>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect class="${i < 7 ? 'yellow' : 'pale'}" x="${12 + i * 18}" y="30" width="14" height="14" rx="3"/><rect class="ln thin" x="${12 + i * 18}" y="30" width="14" height="14" rx="3"/>`).join('')}
      ${T(76, 62, 'やく 1しゅうかん', 'tx-s')}`,
  };

  F['smk-step5'] = {
    alt: 'ニートソープを しんくう かんそうきで かわかして、みずの りょうを ととのえると「せっけんきじ」に なる',
    box: '0 0 320 160',
    svg: `<path class="pink" d="M20 50h60l-6 50q0 8-8 8h-32q-8 0-8-8Z" opacity=".9"/><path class="ln" d="M20 50h60l-6 50q0 8-8 8h-32q-8 0-8-8Z"/>${T(50, 132, 'ニートソープ', 'tx-s')}
      ${A('M88 80h20')}
      <rect class="gray" x="116" y="40" width="88" height="80" rx="10"/><rect class="ln" x="116" y="40" width="88" height="80" rx="10"/>
      <circle class="white" cx="160" cy="80" r="22"/><circle class="ln thin" cx="160" cy="80" r="22"/>${T(160, 140, 'かんそうき', 'tx-s')}
      ${A('M212 80h20')}
      ${[0, 1, 2].map(i => `<rect class="pink" x="${240 + (i % 2) * 22}" y="${62 + i * 12}" width="34" height="16" rx="3"/><rect class="ln thin" x="${240 + (i % 2) * 22}" y="${62 + i * 12}" width="34" height="16" rx="3"/>`).join('')}
      ${T(270, 132, 'せっけんきじ', 'tx-s')}`,
  };

  F['smk-neutral'] = {
    alt: 'ちゅうわほうでは、さきに あぶらを しぼうさんと グリセリンに わけ、しぼうさんに アルカリを くわえて せっけんに する。すうじかんで できる',
    box: '0 0 320 170',
    svg: `${fat(30, 80, 0.8)}${T(52, 130, 'あぶら', 'tx-s')}
      ${A('M92 80h18')}
      ${[60, 80, 100].map(y => zig(120, y, 36)).join('')}${T(140, 130, 'しぼうさん', 'tx-s')}
      ${glycerin(180, 80, 0.45)}${T(180, 112, '', 'tx-s')}
      <circle class="blue" cx="208" cy="80" r="8"/><circle class="ln thin" cx="208" cy="80" r="8"/>${T(208, 104, 'アルカリ', 'tx-s')}
      ${A('M222 80h16')}
      ${[60, 80, 100].map(y => sm(250, y, 0, 1)).join('')}${T(272, 130, 'せっけん', 'tx-s')}
      ${T(160, 160, 'すうじかんで できる', 'tx')}`,
  };

  F['smk-compare'] = {
    alt: 'かまだきは じかんと しょくにんの わざが いり、メーカーごとに ちがう できに なる。ちゅうわほうは みじかい じかんで たくさん、どこでも おなじ できに なる',
    box: '0 0 320 170',
    svg: `<path d="M160 14V160" style="stroke:#c8c2b4;stroke-width:1.5;stroke-dasharray:3 5"/>
      ${T(80, 26, 'かまだき', 'tx')}${T(240, 26, 'ちゅうわほう', 'tx')}
      ${bar(18, 50, 54, 30, 'pink')}${bar(86, 50, 54, 30, 'yellow')}${bar(52, 92, 54, 30, 'green')}
      ${T(80, 148, 'メーカーごとに ちがう', 'tx-s')}
      ${[0, 1, 2, 3].map(i => bar(178 + (i % 2) * 66, 50 + Math.floor(i / 2) * 40, 54, 30, 'blue')).join('')}
      ${T(240, 148, 'どこでも おなじ', 'tx-s')}`,
  };

  F['smk-drum'] = {
    alt: 'きかいねりでは、あつい せっけんの もとを つめたい ローラーに たらし、うすい そうを いっしゅんで かためる。かわかして みずを 12％まで さげる',
    box: '0 0 320 180',
    svg: `<path class="pink" d="M60 20h40l-10 30h-20Z"/><path class="ln thin" d="M60 20h40l-10 30h-20Z"/>${T(80, 14, 'あつい もと', 'tx-s')}
      <path class="pink" d="M80 50v20" style="stroke:#e3aab2;stroke-width:5"/>
      <circle class="glass" cx="110" cy="112" r="40"/><circle class="ln" cx="110" cy="112" r="40"/>
      <path d="M78 88a40 40 0 0 1 64 0" style="fill:none;stroke:#e3aab2;stroke-width:6"/>
      ${T(110, 116, 'つめたい', 'tx-s')}${T(110, 130, 'ローラー', 'tx-s')}
      ${A('M154 112h30')}
      ${[0, 1, 2, 3].map(i => `<path class="pink" d="M${200 + i * 26} ${100 + (i % 2) * 8}l18 -6 4 14 -18 6Z"/><path class="ln thin" d="M${200 + i * 26} ${100 + (i % 2) * 8}l18 -6 4 14 -18 6Z"/>`).join('')}
      ${T(250, 150, 'みず 12％まで', 'tx-s')}`,
  };

  F['smk-stamp'] = {
    alt: 'ミキサーで まぜ、おしだして ぼうの かたちに し、かたうちきで かたを おして きまった おおきさの せっけんに する',
    box: '0 0 320 180',
    svg: `<rect class="gray" x="10" y="60" width="90" height="50" rx="8"/><rect class="ln" x="10" y="60" width="90" height="50" rx="8"/><path class="ln thin" d="M24 85h60M34 72l40 26"/>${T(55, 130, 'おしだす', 'tx-s')}
      <rect class="pink" x="100" y="74" width="80" height="22" rx="4"/><rect class="ln thin" x="100" y="74" width="80" height="22" rx="4"/>${T(140, 66, 'ぼう', 'tx-s')}
      ${A('M184 85h14')}
      <rect class="gray" x="214" y="20" width="76" height="30" rx="4"/><rect class="ln" x="214" y="20" width="76" height="30" rx="4"/><path class="ln" d="M252 50v14"/>
      <path class="gray" d="M224 64h56v14h-56Z"/><path class="ln" d="M224 64h56v14h-56Z"/>${T(252, 14, 'かたうちき', 'tx-s')}
      ${bar(222, 86, 60, 30)}
      ${A('M252 52v8')}
      ${T(252, 140, 'かたを おす', 'tx')}`,
  };

  F['smk-frame'] = {
    alt: 'わくねりでは、せっけんの もとを わくに ながして ひやし かためる。とりだして きまった おおきさに きり、かわかしてから かたを おして つつむ',
    box: '0 0 320 170',
    svg: `<path class="pink" d="M20 20h36l-8 22h-20Z"/><path class="ln thin" d="M20 20h36l-8 22h-20Z"/>
      <rect class="glass" x="14" y="60" width="90" height="60" rx="4"/><rect class="pink" x="18" y="80" width="82" height="36" opacity=".85"/><rect class="ln" x="14" y="60" width="90" height="60" rx="4"/>
      ${A('M38 44v12')}${T(59, 140, 'わくで ひやす', 'tx-s')}
      ${A('M112 90h18')}
      <rect class="pink" x="138" y="70" width="70" height="40" rx="3"/><path class="ln thin" d="M161 70v40M184 70v40"/><rect class="ln thin" x="138" y="70" width="70" height="40" rx="3"/>${T(173, 140, 'きる', 'tx-s')}
      ${A('M214 90h18')}
      ${bar(240, 72, 66, 36)}${T(273, 140, 'かわかして かたうち', 'tx-s')}`,
  };

  F['smk-frame-days'] = {
    alt: 'わくに いれてから かたまるまで 1〜2にち、きった せっけんを 7〜20にち かわかして じゅくせい させる',
    box: '0 0 320 150',
    svg: `${Array.from({ length: 22 }, (_, i) => `<rect class="${i < 2 ? 'blue' : i < 9 ? 'yellow' : 'pale'}" x="${12 + i * 13.4}" y="50" width="11" height="30" rx="2" opacity="${i < 9 ? 1 : 0.7}"/>`).join('')}
      <rect class="ln thin" x="12" y="50" width="294" height="30" rx="2" style="stroke-dasharray:2 3"/>
      ${T(26, 40, '1〜2にち', 'tx-s', 'start')}${T(160, 40, '7〜20にち かわかす', 'tx-s')}
      ${T(12, 100, 'かたまる', 'tx-s', 'start')}${T(160, 100, 'じゅくせい', 'tx-s')}
      ${T(160, 134, 'きかいねりより じかんが かかる', 'tx')}`,
  };

  F['smk-two-shapes'] = {
    alt: 'きかいねりは きかいで ねって おしだし、かたを おす。わくねりは わくに ながして ひやし かため、きる。すきとおった せっけんは わくねり',
    box: '0 0 320 170',
    svg: `<path d="M160 14V160" style="stroke:#c8c2b4;stroke-width:1.5;stroke-dasharray:3 5"/>
      ${T(80, 26, 'きかいねり', 'tx')}${T(240, 26, 'わくねり', 'tx')}
      ${bar(40, 60, 80, 40, 'pink')}${T(80, 130, 'おしだして かたうち', 'tx-s')}
      <rect class="glass" x="196" y="54" width="88" height="48" rx="12"/><rect class="yellow" x="204" y="62" width="72" height="32" rx="8" opacity=".55"/><rect class="ln" x="196" y="54" width="88" height="48" rx="12"/>
      <path class="ln thin s-soft" d="M210 66l14 -6M214 74l18 -8"/>
      ${T(240, 130, 'ながして かためる', 'tx-s')}${T(240, 148, 'すきとおった せっけん', 'tx-s')}`,
  };

  F['smk-danger'] = {
    alt: 'せっけんづくりで まぜる すいさんかナトリウムは げきぶつ。こうじょうで きまった せつびと てじゅんで つくる。いえでは つくらない',
    box: '0 0 320 160',
    svg: `${kettle(20, 40, 90, 80, `<rect class="yellow" x="22" y="60" width="86" height="40" opacity=".7"/>`)}
      <rect class="red" x="120" y="30" width="66" height="26" rx="4"/>${T(153, 48, 'げきぶつ', 'tx-w')}
      ${A('M150 60q-10 14 -40 20')}
      <rect class="white" x="210" y="40" width="96" height="70" rx="8"/><rect class="ln" x="210" y="40" width="96" height="70" rx="8"/>
      ${T(258, 66, 'こうじょうで', 'tx-s')}${T(258, 84, 'きまった てじゅん', 'tx-s')}
      ${ng(65, 140, 11)}${T(84, 145, 'いえで つくらない', 'tx-s', 'start')}`,
  };

  F['smk-look'] = {
    alt: 'せっけんを おいた まま かたちを みる。ふくらみや ふちの まるみ、もようは かたうちで できた かたち。すきとおった せっけんと しろい せっけんを ならべ、どちらが わくねりか よそうする',
    box: '0 0 320 190',
    svg: `${bar(30, 60, 110, 52, 'pink')}<path class="ln thin s-soft" d="M50 86q35 -14 70 0"/>
      ${T(85, 46, 'ふちの まるみ', 'tx-s')}${A('M60 50q-14 6 -22 16')}
      <rect class="glass" x="180" y="60" width="110" height="52" rx="16"/><rect class="yellow" x="190" y="70" width="90" height="32" rx="10" opacity=".55"/><rect class="ln" x="180" y="60" width="110" height="52" rx="16"/>
      ${T(85, 136, 'しろい', 'tx')}${T(235, 136, 'すきとおった', 'tx')}
      ${T(160, 168, 'どちらが わくねり？', 'tx')}${T(160, 184, 'みるだけ', 'tx-s')}`,
  };
})();
