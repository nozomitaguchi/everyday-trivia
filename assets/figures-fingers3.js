// ゆび（ポキッ）: かんせつが ポキッと なる わけ。かんせつの えき → とけた きたい → 1947ねんの すきま → 1971ねんの あわ → 2015ねんの エムアールアイ → 2018ねんの すうしき → かんせつえんの けんきゅう。
// 1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const SK = '#f0e2b0';
  const limb = (d, w = 18) => `<path class="ln" d="${d}" style="stroke-width:${w + 3}"/><path d="${d}" style="fill:none;stroke:${SK};stroke-width:${w};stroke-linecap:round"/>`;
  const ok = (x, y, r = 11) => `<circle class="green" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2} ${y}l${r / 3} ${r / 3} ${r / 2}-${r / 2}"/>`;
  const ng = (x, y, r = 11) => `<circle class="red" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2.4} ${y - r / 2.4}l${r / 1.2} ${r / 1.2}M${x + r / 2.4} ${y - r / 2.4}l-${r / 1.2} ${r / 1.2}"/>`;
  // ---------- ポキッ ----------
  // かんせつの だんめん（よこ）。gap: すきまの ひろさ、o.bub: あわ、o.cav: あな
  const joint = (x, y, gap = 6, o = {}) => `<g transform="translate(${x} ${y})">
    <path d="M-30 -30q${30 + gap / 2} -10 ${60 + gap} 0v60q-${30 + gap / 2} 10-${60 + gap} 0Z" style="fill:#cde2e8;opacity:.55"/>
    <path class="ln thin s-soft" d="M-30 -30q${30 + gap / 2} -10 ${60 + gap} 0M-30 30q${30 + gap / 2} 10 ${60 + gap} 0"/>
    <path class="white" d="M-120 -22h96q14 0 14 22t-14 22h-96Z"/><path class="ln thin" d="M-120 -22h96q14 0 14 22t-14 22h-96"/>
    <g transform="translate(${gap} 0)"><path class="white" d="M120 -22h-96q-14 0-14 22t14 22h96Z"/><path class="ln thin" d="M120 -22h-96q-14 0-14 22t14 22h96"/></g>
    ${o.cav ? `<ellipse cx="${gap / 2}" cy="0" rx="${Math.max(4, gap / 2 - 2)}" ry="${o.cav}" style="fill:#fff;stroke:#6a98bd;stroke-width:1.6"/>` : ''}
    ${o.bub ? [[-4, -16], [gap + 4, 14], [gap / 2, 0], [gap / 2 - 6, 18], [gap / 2 + 8, -18]].map(([bx, by]) => `<circle cx="${bx}" cy="${by}" r="5" style="fill:#fff;stroke:#6a98bd;stroke-width:1.6"/>`).join('') : ''}
  </g>`;

  F['finger-crack'] = {
    alt: 'ゆびを ポキッと ならす とき、なって いるのは ほねでは ない。かんせつの なかの ぬるぬるの えきの なかで、きゅうに あなが できる ときに おとが する',
    box: '0 0 320 170',
    svg: `${joint(150, 80, 22, { cav: 14 })}
      ${T(164, 140, 'ほねでは なく、えきの なかの あな', 'tx-s')}
      ${T(260, 40, 'ポキッ', 'tx-b')}`,
  };

  F['fcr-joint'] = {
    alt: 'ゆびの つけねなどの かんせつは、ほねと ほねの あいだを、とても すべりやすい えき（かつえき）が うるおして いる',
    box: '0 0 320 180',
    svg: `${joint(150, 80, 8)}
      ${T(60, 140, 'ほね', 'tx-s')}${T(250, 140, 'ほね', 'tx-s')}
      ${T(154, 32, 'すべりやすい えき', 'tx-s')}${A('M154 38v20')}
      ${T(154, 166, 'ほねと ほねの つなぎめ', 'tx-s')}`,
  };

  F['fcr-gas'] = {
    alt: 'えきの なかには きたいが とけこんで いる。かんせつが ひきはなされると、えきの おしつける ちからが さがり、とけて いた きたいが でて くる',
    box: '0 0 320 180',
    svg: `
      <g transform="translate(-4 0) scale(.5)">${joint(160, 120, 6)}</g>
      <g transform="translate(150 0) scale(.5)">${joint(160, 120, 30, { bub: true })}</g>
      ${A('M140 60h30')}
      ${T(76, 110, 'くっついて いる', 'tx-s')}${T(236, 110, 'ひきはなす', 'tx-s')}
      ${A('M196 30h-24')}${A('M276 30h24')}
      ${T(236, 130, 'きたいが でて くる', 'tx')}
      ${T(160, 168, 'とけて いた きたいが、あわに なる', 'tx-s')}`,
  };

  const xray = (x, y, gap, space) => `<g transform="translate(${x} ${y})">
    <rect x="-60" y="-50" width="120" height="100" rx="6" style="fill:#3a4048"/>
    <path d="M-50 -14H-16q10 0 10 14t-10 14H-50Z" style="fill:#e8eef2"/><path d="M44 -14H4q-10 0-10 14t10 14H44Z" transform="translate(${gap} 0)" style="fill:#e8eef2"/>
    ${space ? `<ellipse cx="${gap / 2 - 6}" cy="0" rx="${gap / 2 + 3}" ry="9" style="fill:#000"/>` : ''}</g>`;

  F['fcr-1947'] = {
    alt: '1947ねん、イギリスの ロストンと ウィーラー・ヘインズは、ゆびを ひっぱりながら レントゲンしゃしんを つづけて とり、なった あとの かんせつに「すきま」が ある ことを みた',
    box: '0 0 320 190',
    svg: `${xray(90, 80, 3, false)}${xray(230, 80, 12, true)}
      ${A('M154 80h14')}
      ${T(90, 150, 'なる まえ', 'tx-s')}${T(230, 150, 'なった あと', 'tx-s')}
      <circle class="ln s-red" cx="230" cy="80" r="16"/>
      ${T(160, 180, '1947ねん、レントゲンに すきま', 'tx')}`,
  };

  F['fcr-1971'] = {
    alt: '1971ねん、イギリスの アンズワースたちは、かんせつの なかの あわが つぶれる ときに おとが でると かんがえた',
    box: '0 0 320 170',
    svg: `
      <circle cx="80" cy="80" r="30" style="fill:#fff;stroke:#6a98bd;stroke-width:2"/>
      ${A('M120 80h40')}
      <circle cx="210" cy="80" r="10" style="fill:#fff;stroke:#6a98bd;stroke-width:2"/>
      <path class="ln thin s-red" d="M190 60l-10-10M230 60l10-10M190 100l-10 10M230 100l10 10"/>
      ${T(270, 70, 'パチン？', 'tx', 'start')}
      ${T(80, 132, 'あわ', 'tx-s')}${T(210, 132, 'つぶれる', 'tx-s')}
      ${T(160, 160, '1971ねんの かんがえ', 'tx-s')}`,
  };

  F['fcr-refractory'] = {
    alt: 'いちど なると、しばらく（15ふんから 20ぷんくらい）は おなじ かんせつは ならない',
    box: '0 0 320 180',
    svg: `
      <circle class="white" cx="90" cy="84" r="50"/><circle class="ln" cx="90" cy="84" r="50"/>
      <path d="M90 84V34A50 50 0 0 1 133 109Z" style="fill:#e5b844;opacity:.7"/>
      <path class="ln" d="M90 84V44M90 84l24 14"/>
      ${T(90, 160, '15〜20ぷん', 'tx')}
      ${T(230, 80, 'その あいだは', 'tx-s')}${T(230, 100, 'ならない', 'tx')}${'' }`,
  };

  F['fcr-mri'] = {
    alt: '2015ねん、カナダの アルバータだいがくの カウチャックたちは、ゆびを くだと ケーブルで ひっぱり、エムアールアイで 1びょうに 3.2まいの はやさで うつした',
    box: '0 0 320 200',
    svg: `
      <rect class="gray" x="60" y="40" width="120" height="120" rx="20"/><rect class="ln thin" x="60" y="40" width="120" height="120" rx="20"/>
      <circle class="white" cx="120" cy="100" r="36"/><circle class="ln thin" cx="120" cy="100" r="36"/>
      ${limb('M20 100H118', 16)}
      <path class="ln" d="M126 100H280"/>${A('M240 120h40')}
      ${T(120, 178, 'エムアールアイ', 'tx-s')}${T(260, 90, 'ひっぱる', 'tx-s')}
      ${T(260, 150, '1びょうに 3.2まい', 'tx-s')}`,
  };

  F['fcr-cavity'] = {
    alt: 'おとは、かんせつの めんが きゅうに はなれて、えきの なかに あなが できる ときに でて いた。あなは おとの あとも のこって いた',
    box: '0 0 320 230',
    svg: `
      ${[['ひっぱる', 6, 0], ['ポキッ', 22, 12], ['その あと', 22, 12]].map(([t, g, c], i) => `<g transform="translate(0 ${i * 70})"><g transform="translate(36 0) scale(.55)">${joint(150, 60, g, c ? { cav: c * 1.4 } : {})}</g>${T(270, 40, t, i === 1 ? 'tx' : 'tx-s', 'start')}</g>`).join('')}
      ${A('M300 50v40')}${A('M300 120v40')}
      ${T(150, 222, 'あなが できた ときに おと、あなは のこる', 'tx-s')}`,
  };

  F['fcr-2018'] = {
    alt: '2018ねんの すうしきの もでるでは、あわが すこしだけ つぶれれば、じっさいの おとが せつめい できた。それなら あわは おとの あとも のこれる',
    box: '0 0 320 180',
    svg: `
      <circle cx="80" cy="80" r="30" style="fill:#fff;stroke:#6a98bd;stroke-width:2"/>
      ${A('M120 80h40')}
      <circle cx="220" cy="80" r="22" style="fill:#fff;stroke:#6a98bd;stroke-width:2"/>
      <circle cx="220" cy="80" r="30" style="fill:none;stroke:#6a98bd;stroke-width:1.4;stroke-dasharray:3 3"/>
      ${T(80, 132, 'あわ', 'tx-s')}${T(220, 132, 'すこしだけ ちぢむ', 'tx-s')}
      ${T(160, 168, 'あわは のこったまま おとが でる？', 'tx-s')}`,
  };

  F['fcr-ultrasound'] = {
    alt: '2015ねん、アメリカで 40にんの 400の ゆびの かんせつを ちょうおんぱで しらべると、なった とき かんせつの なかに はなびのような あかるい ひかりが みえた',
    box: '0 0 320 190',
    svg: `
      <rect x="60" y="40" width="200" height="110" rx="10" style="fill:#3a4048"/>
      <path d="M80 110q80-30 160 0" style="fill:none;stroke:#8c979b;stroke-width:3"/>
      <circle cx="160" cy="90" r="10" style="fill:#fff"/>
      ${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M${160 + Math.cos(a * Math.PI / 180) * 14} ${90 + Math.sin(a * Math.PI / 180) * 14}l${Math.cos(a * Math.PI / 180) * 10} ${Math.sin(a * Math.PI / 180) * 10}" style="stroke:#fff;stroke-width:2"/>`).join('')}
      ${T(160, 172, 'ちょうおんぱで みた ひかり', 'tx-s')}`,
  };

  const hand2 = (cx, cy, s, cls) => `<g transform="translate(${cx} ${cy}) scale(${s})">
    ${[[-18, 60], [-6, 70], [6, 72], [18, 62]].map(([x, h]) => `<rect class="${cls}" x="${x - 6}" y="${-h}" width="12" height="${h}" rx="6"/><rect class="ln thin" x="${x - 6}" y="${-h}" width="12" height="${h}" rx="6"/>`).join('')}
    <rect class="${cls}" x="-26" y="-10" width="52" height="50" rx="14"/><rect class="ln thin" x="-26" y="-10" width="52" height="50" rx="14"/></g>`;

  F['fcr-unger'] = {
    alt: 'アメリカの いしゃ ドナルド・アンガーは、ひだりての ゆびだけを まいにち 60ねんいじょう ならし、みぎては ならさずに くらべた。2009ねんに イグ・ノーベルしょうを うけた',
    box: '0 0 320 200',
    svg: `
      ${hand2(100, 108, 1, 'pale')}${hand2(220, 108, 1, 'pale')}
      ${T(100, 24, 'ポキッ', 'tx-b')}${T(220, 24, 'ならさない', 'tx-s')}
      ${T(100, 172, 'ひだりて', 'tx')}${T(220, 172, 'みぎて', 'tx')}
      ${T(160, 194, '60ねんいじょう くらべた', 'tx-s')}`,
  };

  F['fcr-dewber'] = {
    alt: '2011ねんの けんきゅうでは、215にんを しらべ、ゆびを ならす ひとと ならさない ひとで、てなどの かんせつえんの ひとの わりあいは 18.1パーセントと 21.5パーセントで、ちがいが なかった',
    box: '0 0 320 204',
    svg: `
      <path class="ln thin s-soft" d="M40 150h240"/>
      <rect class="orange" x="80" y="${150 - 18.1 * 4}" width="50" height="${18.1 * 4}"/>${T(105, 150 - 18.1 * 4 - 8, '18.1', 'tx')}
      <rect class="blue" x="190" y="${150 - 21.5 * 4}" width="50" height="${21.5 * 4}"/>${T(215, 150 - 21.5 * 4 - 8, '21.5', 'tx')}
      ${T(105, 170, 'ならす ひと', 'tx-s')}${T(215, 170, 'ならさない ひと', 'tx-s')}
      ${T(160, 196, 'かんせつえんの ひとの わりあい（パーセント）', 'tx-s')}`,
  };

  F['fcr-castellanos'] = {
    alt: '1990ねんの けんきゅうでは、45さい いじょうの 300にんを しらべ、かんせつえんは ふえて いなかったが、よく ならす ひとには てが はれたり、にぎる ちからが よわかったり する ひとが おおかった',
    box: '0 0 320 210',
    svg: `
      ${hand2(80, 90, 0.9, 'pale')}
      <rect class="white" x="146" y="30" width="160" height="34" rx="8"/><rect class="ln thin" x="146" y="30" width="160" height="34" rx="8"/>${T(226, 52, 'かんせつえんは ふえない', 'tx-s')}
      <rect class="pink" x="146" y="76" width="160" height="34" rx="8"/><rect class="ln thin" x="146" y="76" width="160" height="34" rx="8"/>${T(226, 98, 'てが はれる ひとが おおい', 'tx-k')}
      <rect class="pink" x="146" y="122" width="160" height="34" rx="8"/><rect class="ln thin" x="146" y="122" width="160" height="34" rx="8"/>${T(226, 144, 'にぎる ちからが よわい', 'tx-k')}
      ${T(80, 160, '300にん', 'tx-s')}${T(80, 176, '（45さい いじょう）', 'tx-s')}
      ${T(160, 202, 'けんきゅうに よって けっかが ちがう', 'tx-s')}`,
  };

  F['fcr-percent'] = {
    alt: 'ゆびを ならす ひとは、しらべた あいてに よって 25パーセントから 54パーセント。4にんに 1にんから、2にんに 1にんより すこし おおいくらい',
    box: '0 0 320 190',
    svg: `
      ${Array.from({ length: 4 }, (_, i) => `<g transform="translate(${50 + i * 32} 0)"><circle class="${i === 0 ? 'orange' : 'pale'}" cx="0" cy="70" r="9"/><path class="${i === 0 ? 'orange' : 'pale'}" d="M-10 82h20l3 30h-26Z"/><circle class="ln thin" cx="0" cy="70" r="9"/></g>`).join('')}
      ${Array.from({ length: 4 }, (_, i) => `<g transform="translate(${200 + i * 32} 0)"><circle class="${i < 2 ? 'orange' : 'pale'}" cx="0" cy="70" r="9"/><path class="${i < 2 ? 'orange' : 'pale'}" d="M-10 82h20l3 30h-26Z"/><circle class="ln thin" cx="0" cy="70" r="9"/></g>`).join('')}
      ${T(98, 140, '4にんに 1にん', 'tx')}${T(98, 158, '（25パーセント）', 'tx-s')}
      ${T(248, 140, '2にんに 1にん ちょっと', 'tx')}${T(248, 158, '（54パーセント）', 'tx-s')}`,
  };

  F['fcr-look'] = {
    alt: 'たんさんの ペットボトルの ふたを あける とき、ふたを ゆるめた しゅんかんに あわが でて くるのを みる。なかの おしつける ちからが さがると、とけて いた きたいが でて くる',
    box: '0 0 320 210',
    svg: `
      <path class="glass" d="M70 60h40v14q20 12 20 36v80H50v-80q0-24 20-36Z"/><path class="ln thin" d="M70 60h40v14q20 12 20 36v80H50v-80q0-24 20-36Z"/>
      <rect class="red" x="68" y="44" width="44" height="16" rx="3"/>
      <path class="glass" d="M210 60h40v14q20 12 20 36v80H190v-80q0-24 20-36Z"/><path class="ln thin" d="M210 60h40v14q20 12 20 36v80H190v-80q0-24 20-36Z"/>
      <rect class="red" x="210" y="26" width="44" height="16" rx="3" transform="rotate(-14 232 34)"/>
      ${[[214, 160], [230, 140], [246, 170], [222, 120], [240, 100], [256, 130], [226, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" style="fill:#fff;stroke:#6a98bd;stroke-width:1.2"/>`).join('')}
      ${A('M140 120h36')}
      ${T(90, 204, 'あける まえ', 'tx-s')}${T(230, 204, 'ゆるめた しゅんかん', 'tx-s')}`,
  };
})();
