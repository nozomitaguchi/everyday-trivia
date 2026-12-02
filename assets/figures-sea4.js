// うみ (4): how people measured the salt of the sea — Aristotle, Boyle, Halley and Joly, constant proportions, chlorinity, conductivity, Argo and satellites.
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const SEA = '#9cc3d8', DEEP = '#4f7fa6', SKY = '#eaf2f6';
  const rect = (x, y, w, h, fill, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="fill:${fill}"/>`;
  const frame = (x, y, w, h, rx = 0) => `<rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="fill:none"/>`;
  const wave = (x1, x2, y, c = '#5f8fae') => { let d = `M${x1} ${y}`; for (let x = x1; x < x2; x += 20) d += `q5 -4 10 0t10 0`; return `<path d="${d}" style="fill:none;stroke:${c};stroke-width:1.2"/>`; };
  const sun = (x, y, r = 12) => {
    let d = '';
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; d += `M${(x + Math.cos(a) * (r + 4)).toFixed(1)} ${(y + Math.sin(a) * (r + 4)).toFixed(1)}L${(x + Math.cos(a) * (r + 9)).toFixed(1)} ${(y + Math.sin(a) * (r + 9)).toFixed(1)}`; }
    return `<circle class="yellow" cx="${x}" cy="${y}" r="${r}"/><path d="${d}" style="stroke:#e5b844;stroke-width:2;stroke-linecap:round;fill:none"/>`;
  };
  const salt = (x, y, s = 4) => `<rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" transform="rotate(20 ${x} ${y})" style="fill:#ffffff;stroke:#77736a;stroke-width:.9"/>`;
  const salts = (pts, s) => pts.map(([x, y]) => salt(x, y, s)).join('');
  const person = (x, y, s = 1, cls = 'blue', hair = '#6b5a48') => `<g transform="translate(${x} ${y}) scale(${s})">
    <circle class="pale" cx="0" cy="-52" r="11"/><circle class="ln thin" cx="0" cy="-52" r="11"/>
    <path d="M-11 -54q11-14 22 0" style="fill:${hair}"/>
    <path class="${cls}" d="M-12 -38h24l4 38h-32Z"/><path class="ln thin" d="M-12 -38h24l4 38h-32Z"/></g>`;
  const kid = (x, y, s = 1, cls = 'blue') => `<g transform="translate(${x} ${y}) scale(${s})">
    <circle class="brown" cx="0" cy="-30" r="8"/><circle class="ln thin" cx="0" cy="-30" r="8"/>
    <path class="${cls}" d="M-8 -21h16l2 18h-20Z"/><path class="ln thin" d="M-8 -21h16l2 18h-20Z"/></g>`;
  const ship = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path class="brown" d="M-60 0h120l-14 18h-92Z"/><path class="ln thin" d="M-60 0h120l-14 18h-92Z"/>
    <path class="ln" d="M-30 0v-56M10 0v-62M44 0v-44"/>
    <path class="white" d="M-28 -52h24v40h-24ZM12 -58h26v46h-26ZM46 -40h18v30h-18Z"/><path class="ln thin" d="M-28 -52h24v40h-24ZM12 -58h26v46h-26ZM46 -40h18v30h-18Z"/>
    <rect class="gray" x="-12" y="-22" width="10" height="22"/></g>`;
  const beaker = (x, y, fill, w = 40, h = 50) => `<path d="M${x} ${y}v${h}a4 4 0 0 0 4 4h${w - 8}a4 4 0 0 0 4-4v-${h}" style="fill:${fill}"/><path class="ln" d="M${x} ${y - 10}v${h + 10}a4 4 0 0 0 4 4h${w - 8}a4 4 0 0 0 4-4v-${h + 10}" style="fill:none"/>`;

  // ================= いちばん上 =================
  F['sea-history'] = {
    alt: 'うみの しおの はかりかたの うつりかわり。なめて かわかす、おもさで くらべる、ぎんで はかる、でんきで はかる、じんこうえいせいで はかる',
    svg: `
      ${[['かわかす', '#f0e2b0'], ['おもさ', '#e3aab2'], ['ぎん', '#d8d8d8'], ['でんき', '#e5b844'], ['うちゅう', '#8f83bf']].map(([t, c], i) => `
        <circle cx="${36 + i * 62}" cy="60" r="26" style="fill:${c}"/><circle class="ln thin" cx="${36 + i * 62}" cy="60" r="26"/>
        ${T(36 + i * 62, 108, t, 'tx-s')}`).join('')}
      ${[0, 1, 2, 3].map(i => A(`M${64 + i * 62} 60h6`)).join('')}
      ${salts([[28, 60], [36, 54], [44, 62]], 5)}
      <path d="M90 66h30M105 66V48l-8 6h16z" class="ln thin"/>
      <circle cx="160" cy="60" r="10" style="fill:#fff;stroke:#77736a"/>
      <path d="M216 46l-8 16h10l-8 16" style="fill:none;stroke:#3a3934;stroke-width:2.4"/>
      <rect x="272" y="54" width="20" height="12" class="white"/><path d="M262 60h10M292 60h10" style="stroke:#fff;stroke-width:4"/>
      ${T(160, 140, 'むかし → いま', 'tx')}`,
    box: '0 0 320 152',
  };

  // ================= アリストテレス =================
  F['shist-aristotle'] = {
    alt: 'アリストテレスは、きれいな みずだけが まいにち そらへ のぼって じょうきに なり、みずを しおからく する つちっぽい ものが こされるように のこる と かんがえた',
    svg: `
      ${rect(0, 0, 320, 90, SKY)}${rect(0, 90, 320, 70, SEA)}${wave(0, 320, 92)}${sun(280, 30, 12)}
      <path d="M100 86c-6-14 6-20 0-34M140 86c-6-14 6-20 0-34M180 86c-6-14 6-20 0-34" style="fill:none;stroke:#6a98bd;stroke-width:1.8;stroke-dasharray:2 3"/>
      ${T(140, 36, 'みずだけ のぼる', 'tx-s')}
      ${salts([[90, 120], [120, 130], [150, 118], [180, 132], [210, 122], [240, 134]], 5)}
      ${T(160, 152, 'つちっぽい ものが のこる', 'tx-w')}
      ${person(40, 86, 0.8, 'white', '#ddd')}`,
    box: '0 0 320 162',
  };

  // ================= ろうの うつわ =================
  F['shist-wax'] = {
    alt: 'アリストテレスは、ろうで つくった うつわを うみに しずめると、ろうの かべから しみこんだ みずは まみずに なる、とも かいた',
    svg: `
      ${rect(0, 40, 320, 120, SEA)}${wave(0, 320, 42)}
      <path d="M120 70h80v60a10 10 0 0 1-10 10h-60a10 10 0 0 1-10-10Z" style="fill:#f0e2b0"/>
      <path class="ln" d="M120 70h80v60a10 10 0 0 1-10 10h-60a10 10 0 0 1-10-10Z" style="fill:none"/>
      <path d="M128 110h64v18a6 6 0 0 1-6 6h-52a6 6 0 0 1-6-6Z" style="fill:#dbeef5"/>
      ${A('M100 110h18')}${A('M220 110h-18')}
      ${T(160, 96, 'ろうの うつわ', 'tx-s')}${T(160, 180, '「なかの みずは まみず」と かいた', 'tx-s')}`,
    box: '0 0 320 190',
  };

  // ================= ボイルの ほん =================
  F['shist-boyle-book'] = {
    alt: '1674ねん、イギリスの ボイルが うみの しおからさに ついての ほんを だした。かがくで うみを しらべた さいしょの ほんの ひとつ',
    svg: `
      <path d="M90 30h70v110h-70Z" class="pale"/><path d="M160 30h70v110h-70Z" class="white"/>
      <path class="ln" d="M90 30h140v110H90ZM160 30v110"/>
      ${[50, 62, 74, 86, 98].map(y => `<path class="ln thin" d="M100 ${y}h50M170 ${y}h50"/>`).join('')}
      ${rect(176, 106, 40, 22, SEA, 3)}
      ${T(160, 164, '1674ねん ボイル', 'tx')}${person(52, 140, 0.9, 'coal', '#8a7a68')}`,
    box: '0 0 320 176',
  };

  // ================= ひじゅうけい =================
  F['shist-hydrometer'] = {
    alt: 'ボイルは じょうはつさせて しおを はかる やりかたに まんぞく できず、ガラスの うき（ひじゅうけい）で みつどを くらべた。しおからい みずほど うきが たかく うく',
    svg: `
      ${beaker(50, 50, '#dbeef5', 70, 90)}${beaker(200, 50, SEA, 70, 90)}
      <g transform="translate(85 74)"><rect x="-4" y="-40" width="8" height="60" class="white"/><circle cx="0" cy="34" r="12" class="glass"/><path class="ln thin" d="M-4 -40h8v62M0 22a12 12 0 1 1 -0.1 0"/></g>
      <g transform="translate(235 60)"><rect x="-4" y="-40" width="8" height="60" class="white"/><circle cx="0" cy="34" r="12" class="glass"/><path class="ln thin" d="M-4 -40h8v62M0 22a12 12 0 1 1 -0.1 0"/></g>
      ${T(85, 170, 'まみず', 'tx-s')}${T(235, 170, 'しおみず', 'tx-s')}
      ${T(235, 14, 'たかく うく', 'tx-s')}`,
    box: '0 0 320 180',
  };

  // ================= ハレーの とけい =================
  F['shist-halley'] = {
    alt: 'ハレーの かんがえ。おなじ ばしょで おなじ おもさの みずの しおを はかって おき、なんびゃくねんか たってから また はかれば、しおが ふえた ぶんから ちきゅうの としが わかる',
    svg: `
      ${beaker(30, 60, SEA, 50, 60)}${salts([[46, 104], [60, 100]], 5)}${T(55, 150, 'いま', 'tx-s')}
      ${A('M98 96h50')}${T(123, 84, 'なんびゃくねん', 'tx-s')}
      ${beaker(166, 60, SEA, 50, 60)}${salts([[178, 104], [190, 98], [202, 106], [184, 110], [196, 112]], 5)}${T(191, 150, 'のち', 'tx-s')}
      <circle cx="270" cy="90" r="30" class="white"/><circle class="ln" cx="270" cy="90" r="30"/><path class="ln" d="M270 90V68M270 90l14 8"/>
      ${T(270, 150, 'うみの とけい？', 'tx-s')}`,
    box: '0 0 320 162',
  };

  // ================= ジョリーの みつもり =================
  F['shist-joly'] = {
    alt: '1899ねん、アイルランドの ジョリーが うみに たまった ナトリウムの りょうから、ちきゅうの としを 8000まん〜9000まんねんと みつもった',
    svg: `
      ${rect(20, 60, 140, 80, SEA, 6)}${frame(20, 60, 140, 80, 6)}${salts([[40, 80], [70, 96], [100, 84], [130, 110], [56, 120], [110, 126]], 6)}
      ${T(90, 160, 'たまった ナトリウム', 'tx-s')}
      ${A('M170 100h30')}
      ${T(256, 92, '8000まん〜', 'tx-b')}${T(256, 116, '9000まんねん', 'tx-b')}
      ${T(256, 160, '1899ねん ジョリー', 'tx-s')}`,
    box: '0 0 320 174',
  };

  // ================= ジョリーの まちがい =================
  F['shist-joly-wrong'] = {
    alt: 'ほんとうの ちきゅうの としは なんじゅうおくねんで、ジョリーの かずは 45ぶんの 1ほど。しおの いちぶが うみの そこに つもって でて いく ことを かんがえて いなかった',
    svg: `
      ${rect(0, 20, 320, 110, SEA)}${wave(0, 320, 22)}
      <path d="M0 130q80-14 160 0t160 0V160H0Z" style="fill:#c9b48a"/>
      ${A('M40 40v40')}${T(60, 50, 'かわから はいる', 'tx-s', 'start')}
      ${A('M240 90v40')}${T(232, 80, 'そこに つもる', 'tx-s', 'end')}
      ${salts([[240, 140], [252, 144], [262, 138], [230, 146]], 5)}
      ${T(160, 184, 'でて いく しおを わすれて いた', 'tx')}`,
    box: '0 0 320 194',
  };

  // ================= マルセ：ぎんで しずめる =================
  F['shist-marcet'] = {
    alt: 'マルセは、かいすいの なかの えんそを しょうさんぎんと いう くすりで しろい つぶに して しずめ、はかった。どこの うみでも なかみの わりあいは おなじでは ないかと さいしょに いった',
    svg: `
      ${beaker(110, 60, SEA, 100, 80)}
      ${salts([[140, 128], [156, 132], [172, 126], [188, 134], [150, 136], [180, 138]], 6)}
      <path d="M180 20l-20 30" class="ln"/><path d="M156 50a4 4 0 1 0 8 0l-4-8Z" class="white"/><path class="ln thin" d="M156 50a4 4 0 1 0 8 0l-4-8Z"/>
      ${T(230, 30, 'しょうさんぎん', 'tx-s', 'start')}
      ${T(160, 166, 'えんそが しろい つぶに なって しずむ', 'tx-s')}`,
    box: '0 0 320 178',
  };

  // ================= フォルヒハンマー：わりあいは おなじ =================
  F['shist-forchhammer'] = {
    alt: 'しおの こさは うみに よって ちがっても、しおの なかの せいぶんどうしの わりあいは どこでも ほぼ おなじ（いっていひの げんり）',
    svg: `
      ${[[60, 'うすい うみ', 70], [160, 'ふつう', 100], [260, 'こい うみ', 130]].map(([x, t, h]) => `
        <rect x="${x - 26}" y="${150 - h}" width="52" height="${h * 0.6}" style="fill:#6a98bd"/>
        <rect x="${x - 26}" y="${150 - h * 0.4}" width="52" height="${h * 0.3}" style="fill:#8fb4d0"/>
        <rect x="${x - 26}" y="${150 - h * 0.1}" width="52" height="${h * 0.1}" style="fill:#e09d62"/>
        <rect class="ln thin" x="${x - 26}" y="${150 - h}" width="52" height="${h}" style="fill:none"/>
        ${T(x, 170, t, 'tx-s')}`).join('')}
      ${T(160, 194, 'ぜんぶの りょうは ちがう、わりあいは おなじ', 'tx-s')}`,
    box: '0 0 320 204',
  };

  // ================= チャレンジャーごう =================
  F['shist-challenger'] = {
    alt: '1872〜1876ねん、イギリスの ちょうさせん チャレンジャーごうが せかいの うみを めぐり、あつめた 77の かいすいを ディトマーが 1884ねんに しらべた。どこの うみでも わりあいは ほとんど おなじだった',
    svg: `
      ${rect(0, 0, 320, 110, SKY)}${rect(0, 110, 320, 70, DEEP)}${wave(0, 320, 112, '#fff')}
      ${ship(140, 104, 1)}
      <path d="M90 112v50" style="stroke:#fff;stroke-width:1.2"/><rect x="84" y="160" width="12" height="16" class="white"/>
      ${[0, 1, 2, 3, 4].map(i => `<rect x="${230 + (i % 3) * 22}" y="${40 + Math.floor(i / 3) * 30}" width="12" height="22" rx="3" style="fill:${SEA}"/><rect class="ln thin" x="${230 + (i % 3) * 22}" y="${40 + Math.floor(i / 3) * 30}" width="12" height="22" rx="3" style="fill:none"/>`).join('')}
      ${T(270, 22, '77の かいすい', 'tx-s')}
      ${T(200, 150, 'チャレンジャーごう', 'tx-w')}`,
    box: '0 0 320 180',
  };

  // ================= クヌーセンの しき =================
  F['shist-knudsen'] = {
    alt: 'わりあいが おなじなら、えんその りょうだけ はかれば ぜんたいが わかる。えんぶん ＝ 1.805 × えんそりょう ＋ 0.030。この しきは やく 65ねん つかわれた',
    svg: `
      ${beaker(30, 50, SEA, 60, 70)}
      <path d="M60 8v30" class="ln"/><path d="M54 8h12v12h-12Z" class="white"/><path class="ln thin" d="M54 8h12v12h-12Z"/>
      ${T(60, 150, 'えんそだけ はかる', 'tx-s')}
      ${A('M104 88h24')}
      <rect x="136" y="56" width="174" height="64" rx="8" class="pale"/><rect class="ln thin" x="136" y="56" width="174" height="64" rx="8" style="fill:none"/>
      ${T(223, 82, 'えんぶん ＝', 'tx-s')}${T(223, 106, '1.805×えんそ＋0.030', 'tx')}
      ${T(223, 150, 'やく 65ねん つかわれた', 'tx-s')}`,
    box: '0 0 320 162',
  };

  // ================= でんきの とおりやすさ =================
  F['shist-conductivity'] = {
    alt: 'しおが とけた みずほど でんきを とおしやすい。いまの えんぶんは、でんきの とおりやすさで きめる（じつようえんぶん）。たんいは ない',
    svg: `
      ${beaker(30, 60, '#dbeef5', 90, 70)}${beaker(190, 60, SEA, 90, 70)}
      <path d="M60 30v80M90 30v80M220 30v80M250 30v80" class="ln"/>
      <path d="M60 30h30M220 30h30" class="ln"/>
      <circle cx="75" cy="22" r="8" style="fill:#f4f1e6"/><circle class="ln thin" cx="75" cy="22" r="8"/>
      <circle cx="235" cy="22" r="8" class="yellow"/><circle class="ln thin" cx="235" cy="22" r="8"/>
      <path d="M235 4v-4M249 12l4-3M221 12l-4-3" style="stroke:#e5b844;stroke-width:2"/>
      ${T(75, 160, 'まみず：とおしにくい', 'tx-s')}${T(235, 160, 'しおみず：とおしやすい', 'tx-s')}`,
    box: '0 0 320 172',
  };

  // ================= TEOS-10：グラムで あらわす =================
  F['shist-teos'] = {
    alt: '2009ねん、あたらしい かいすいの しき TEOS-10 が きまり、えんぶんは ふたたび かいすい 1キログラムあたり なんグラムで あらわす ことに なった',
    svg: `
      ${beaker(40, 50, SEA, 80, 80)}${T(80, 156, 'かいすい 1キログラム', 'tx-s')}
      ${A('M134 94h30')}
      <path d="M190 120c10-26 50-26 60 0Z" style="fill:#fff;stroke:#77736a;stroke-width:1.2"/>${salts([[206, 112], [220, 106], [234, 112]], 5)}
      ${T(220, 156, 'しおは なんグラム？', 'tx-s')}
      ${T(160, 26, '2009ねん TEOS-10', 'tx')}`,
    box: '0 0 320 166',
  };

  // ================= アルゴフロート =================
  F['shist-argo'] = {
    alt: 'アルゴフロートは やく 10にちごとに ふかさ 2000メートルまで しずみ、すいおん・えんぶん・あつりょくを はかりながら 7じかんほどで うきあがる。せかいで 3000だい いじょう',
    svg: `
      ${rect(0, 0, 320, 30, SKY)}${rect(0, 30, 320, 160, SEA)}<path d="M0 110h320v80H0Z" style="fill:${DEEP}"/>${wave(0, 320, 32)}
      <path d="M60 30C70 80 80 150 100 170C130 150 150 80 160 30" style="fill:none;stroke:#fff;stroke-width:1.6;stroke-dasharray:4 4"/>
      ${A('M150 70l6-24')}
      <g transform="translate(100 170)"><rect x="-5" y="-22" width="10" height="34" rx="5" class="yellow"/><rect class="ln thin" x="-5" y="-22" width="10" height="34" rx="5" style="fill:none"/><path class="ln thin" d="M0 -22v-8"/></g>
      ${T(200, 60, 'はかりながら うく', 'tx-w', 'start')}
      ${T(14, 184, '2000m', 'tx-w', 'start')}
      ${T(250, 160, '10にちごと', 'tx-w')}`,
    box: '0 0 320 190',
  };

  // ================= じんこうえいせい =================
  F['shist-satellite'] = {
    alt: '2009ねんに ヨーロッパの えいせい SMOS、2011ねんに アメリカと アルゼンチンの えいせい アクエリアスが うちあげられ、うちゅうから うみの ひょうめんの えんぶんを はかった',
    svg: `
      ${rect(0, 0, 320, 120, '#2f3c58')}
      <path d="M0 120q160-40 320 0V170H0Z" style="fill:${SEA}"/>
      <g transform="translate(160 50)"><rect x="-10" y="-8" width="20" height="16" class="white"/><rect class="ln thin" x="-10" y="-8" width="20" height="16" style="fill:none"/>
        <rect x="-60" y="-6" width="46" height="12" class="blue"/><rect x="14" y="-6" width="46" height="12" class="blue"/><path class="ln thin" d="M-60 -6h46v12h-46ZM14 -6h46v12h-46Z"/></g>
      <path d="M160 60L120 128M160 60L200 128" style="stroke:#e5b844;stroke-dasharray:3 3"/>
      ${T(60, 30, '2009 スモス', 'tx-w')}${T(260, 30, '2011 アクエリアス', 'tx-w')}
      ${T(160, 156, 'うみの ひょうめんの えんぶん', 'tx-s')}`,
    box: '0 0 320 170',
  };

  // ================= ひとびとの ひょう =================
  F['shist-people'] = {
    alt: 'うみの しおの はかりかたを すこしずつ かえた ひとたち。むかしは かんがえる・おもさで くらべる、1800ねんだいは ぎんで せいぶんを わける、1900ねんだい いこうは えんその しき・でんき・ロボット・えいせい',
    svg: `
      ${[['〜1700ねんだい', 'かんがえる・おもさ', '#f0e2b0'], ['1800ねんだい', 'ぎんで わける', '#dcdcdc'], ['1900ねん〜', 'でんき・ロボット・えいせい', '#cde2e8']].map(([y, t, c], i) => `
        <rect x="16" y="${16 + i * 52}" width="288" height="42" rx="6" style="fill:${c}"/><rect class="ln thin" x="16" y="${16 + i * 52}" width="288" height="42" rx="6" style="fill:none"/>
        ${T(30, 42 + i * 52, y, 'tx-k', 'start')}${T(292, 42 + i * 52, t, 'tx-k', 'end')}`).join('')}`,
    box: '0 0 320 176',
  };

  // ================= ねんぴょう =================
  F['shist-timeline'] = (window.AHA_TIMELINE || (() => ({ svg: '' })))([
    { y: 'まえ4せいき', t: 'アリストテレス', t2: 'みずだけ のぼり つちが のこる', c: 'gray' },
    { y: '1674', t: 'ボイル', t2: 'おもさ（みつど）で くらべる' },
    { y: '1715', t: 'ハレー', t2: 'うみの しおを とけいに' },
    { y: '1819', t: 'マルセ', t2: 'わりあいは どこも おなじ？' },
    { y: '1865', t: 'フォルヒハンマー', t2: 'いっていひの げんり' },
    { y: '1884', t: 'ディトマー', t2: 'チャレンジャーごうの 77の みず', c: 'blue' },
    { y: '1899', t: 'ジョリー', t2: 'ちきゅうの とし（まちがい）', c: 'red' },
    { y: '1902ごろ', t: 'クヌーセン', t2: 'えんそりょうの しき' },
    { y: '1978', t: 'じつようえんぶん', t2: 'でんきで はかる', c: 'green' },
    { y: '2000', t: 'アルゴけいかく', t2: 'ロボットで はかる', c: 'green' },
    { y: '2009', t: 'スモス・TEOS-10', t2: 'えいせい・グラムに もどる', c: 'purple' },
  ], 'うみの しおの はかりかたの ねんぴょう。まえ4せいき アリストテレス、1674ねん ボイル、1715ねん ハレー、1819ねん マルセ、1865ねん フォルヒハンマー、1884ねん ディトマー、1899ねん ジョリー、1902ねんごろ クヌーセン、1978ねん じつようえんぶん、2000ねん アルゴ、2009ねん スモスと TEOS-10');

  // ================= みてみよう：たまご =================
  F['shist-look'] = {
    alt: 'みてみよう。おとなと いっしょに、みずだけの コップと しおを とかした コップに なまたまごを そっと いれ、どちらで うくか よそうしてから みる。さわったら てを あらい、しおみずは のまない',
    svg: `
      ${rect(14, 14, 292, 150, '#fffdf8', 8)}${frame(14, 14, 292, 150, 8)}
      ${beaker(60, 50, '#dbeef5', 70, 80)}${beaker(190, 50, SEA, 70, 80)}
      <ellipse cx="95" cy="118" rx="12" ry="15" style="fill:#f6ecd6"/><ellipse class="ln thin" cx="95" cy="118" rx="12" ry="15"/>
      <ellipse cx="225" cy="62" rx="12" ry="15" style="fill:#f6ecd6"/><ellipse class="ln thin" cx="225" cy="62" rx="12" ry="15"/>
      ${T(95, 156, 'みずだけ', 'tx-s')}${T(225, 156, 'しおみず', 'tx-s')}
      ${T(160, 186, 'どっちで うくかな？ てを あらおう', 'tx-s')}`,
    box: '0 0 320 196',
  };
})();
