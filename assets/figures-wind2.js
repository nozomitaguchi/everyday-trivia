// ふく かぜ (2): れきし（かぜを はかって きた れきし）と しるし（てんきよほうの ふうそくの かず）。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const box = (x, y, w, h, cls = 'white', rx = 6) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  const timeline = window.AHA_TIMELINE;
  const ground = (y = 170, x1 = 10, x2 = 310) => L(`M${x1} ${y}H${x2}`, '');
  // wind lines blowing to the right (dir 1) or left (-1)
  const gust = (x, y, w = 50, dir = 1) => {
    const e = x + w * dir;
    return `<path class="ln thin s-blue" d="M${x} ${y}H${e - 8 * dir}q${8 * dir} 0 ${8 * dir}-6t${-6 * dir}-6"/>`;
  };
  // a flag on a pole; dir = 1 flutters right, -1 left, 0 hangs
  const flag = (x, y, dir = 1, h = 60, cls = 'red') => {
    const top = y - h;
    const cloth = dir === 0
      ? `<path class="${cls}" d="M${x} ${top}q6 14 2 30h-6Z"/>`
      : `<path class="${cls}" d="M${x} ${top}q${18 * dir} -5 ${36 * dir} 2v20q${-18 * dir} -6 ${-36 * dir} -2Z"/><path class="ln thin" d="M${x} ${top}q${18 * dir} -5 ${36 * dir} 2v20q${-18 * dir} -6 ${-36 * dir} -2Z"/>`;
    return `${L(`M${x} ${y}V${top - 4}`, '')}${cloth}`;
  };
  const tree = (x, y, s = 1, lean = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="brown" d="M-4 0h8l-1 -34h-6Z"/><path class="ln thin" d="M-4 0h8l-1 -34h-6Z"/><ellipse class="green" cx="${lean}" cy="-48" rx="22" ry="20"/><ellipse class="ln thin" cx="${lean}" cy="-48" rx="22" ry="20"/></g>`;
  const smoke = (x, y, lean = 0) => `<path class="ln s-soft" d="M${x} ${y}c${lean * 0.2} -14 ${lean * 0.5 - 6} -22 ${lean * 0.6} -34s${lean * 0.3 + 6} -22 ${lean} -34" style="stroke-width:4;opacity:.6"/>`;
  const person = (x, y, s = 1, cls = 'blue') => `<g transform="translate(${x} ${y}) scale(${s})"><circle class="pale" cx="0" cy="-60" r="13"/><circle class="ln thin" cx="0" cy="-60" r="13"/><path class="ln thin" d="M-5 -62h2M3 -62h2M-4 -55c3 2 5 2 8 0"/><path class="${cls}" d="M-14 -44h28l4 40h-36Z"/><path class="ln thin" d="M-14 -44h28l4 40h-36Z"/><path class="ln thin" d="M-8 -4v30M8 -4v30"/></g>`;
  // ship with n sails up (0..3) on a mast
  const ship = (x, y, sails = 3, s = 1) => {
    const sh = [];
    for (let i = 0; i < 3; i++) {
      const sy = -30 - i * 26;
      if (i < sails) sh.push(`<path class="white" d="M-22 ${sy}h44l-4 -22h-36Z"/><path class="ln thin" d="M-22 ${sy}h44l-4 -22h-36Z"/>`);
      else sh.push(`<path class="pale" d="M-20 ${sy - 22}h40v4h-40Z"/><path class="ln thin" d="M-20 ${sy - 22}h40v4h-40Z"/>`);
    }
    return `<g transform="translate(${x} ${y}) scale(${s})"><path class="brown" d="M-44 -16h88l-12 18h-64Z"/><path class="ln thin" d="M-44 -16h88l-12 18h-64Z"/>${L('M0 -16V-112')}${sh.join('')}</g>`;
  };
  // cup anemometer with n cups
  const cups = (x, y, n = 4, r = 34, s = 1) => {
    let g = '';
    for (let i = 0; i < n; i++) {
      const a = (i * 2 * Math.PI) / n - Math.PI / 2, cx = (Math.cos(a) * r).toFixed(1), cy = (Math.sin(a) * r * 0.45).toFixed(1);
      g += `${L(`M0 0L${cx} ${cy}`)}<circle class="gray" cx="${cx}" cy="${cy}" r="9"/><circle class="ln thin" cx="${cx}" cy="${cy}" r="9"/><path class="coal" d="M${(+cx - 5).toFixed(1)} ${cy}a5 5 0 0 0 10 0Z" style="stroke:none"/>`;
    }
    return `<g transform="translate(${x} ${y}) scale(${s})">${g}${L('M0 0V70', '')}</g>`;
  };
  // propeller vane anemometer (aerovane)
  const vane = (x, y, s = 1, pl = 70) => `<g transform="translate(${x} ${y}) scale(${s})">
    ${L(`M0 0V${pl}`, '')}
    <path class="white" d="M-36 -8h56q8 0 8 8t-8 8h-56Z"/><path class="ln thin" d="M-36 -8h56q8 0 8 8t-8 8h-56Z"/>
    <path class="gray" d="M-36 -2l-24 -18v40l24 -18Z"/><path class="ln thin" d="M-36 -2l-24 -18v40l24 -18Z"/>
    <ellipse class="blue" cx="34" cy="-14" rx="5" ry="16"/><ellipse class="blue" cx="34" cy="14" rx="5" ry="16"/><ellipse class="ln thin" cx="34" cy="-14" rx="5" ry="16"/><ellipse class="ln thin" cx="34" cy="14" rx="5" ry="16"/>
    <circle class="coal" cx="32" cy="0" r="4"/></g>`;
  // ultrasonic anemometer: arms with sensor heads
  const sonic = (x, y, s = 1, pl = 70) => `<g transform="translate(${x} ${y}) scale(${s})">
    ${L(`M0 0V${pl}`, '')}${L('M-30 0H30', '')}
    ${L('M-30 0V-40M30 0V-40', '')}
    <rect class="gray" x="-36" y="-52" width="12" height="16" rx="3"/><rect class="gray" x="24" y="-52" width="12" height="16" rx="3"/>
    <rect class="ln thin" x="-36" y="-52" width="12" height="16" rx="3"/><rect class="ln thin" x="24" y="-52" width="12" height="16" rx="3"/></g>`;
  const dial = (x, y, label, val, cls = 'blue') => `${box(x, y, 82, 42, 'white', 8)}${T(x + 41, y + 17, label, 'tx-s')}${T(x + 41, y + 35, val, 'tx')}`;

  // ================= れきし =================
  F['wind-history'] = timeline([
    { y: 'まえ50ごろ', t: 'アテネの「かぜの とう」', t2: '（かざみで むきを みる）' },
    { y: '1450', t: 'かぜで かたむく いた', t2: '（アルベルティ）' },
    { y: '1806', t: 'ほの はりかたで 0〜12', t2: '（ビューフォート）', c: 'orange' },
    { y: '1838', t: 'イギリスかいぐんが つかう' },
    { y: '1846', t: '4つの おわんを まわす', t2: '（ロビンソン）', c: 'orange' },
    { y: '1906', t: '0〜12に ふうそくを わりあてる', t2: '（シンプソン）' },
    { y: '1926', t: 'おわんを 3つに', t2: '（パターソン）' },
    { y: '1975', t: 'にほんで プロペラがたへ', c: 'orange' },
  ], 'かぜをはかるれきし。きげんぜん50ねんごろのかぜのとう、1450ねんかたむくいた、1806ねんビューフォートのひょう、1838ねんかいぐんがつかう、1846ねん4つのおわん、1906ねんふうそくをわりあてる、1926ねん3つのおわん、1975ねんにほんでプロペラがた');

  F['wh-tower'] = {
    alt: 'アテネのかぜのとう。8かくけいのとうのてっぺんに、うみのかみトリトンのかたちのかざみがあり、かべにはかぜがひとのすがたでほられている',
    svg: `
      <path class="pale" d="M110 176V70h100v106Z"/><path class="ln thin" d="M110 176V70h100v106Z"/>
      ${L('M143 70V176M177 70V176')}
      <path class="gray" d="M104 70l56 -26 56 26Z"/><path class="ln thin" d="M104 70l56 -26 56 26Z"/>
      ${L('M160 44V22', '')}
      <path class="orange" d="M146 22q14 -10 28 0q-6 4 -14 3q-8 1 -14 -3Z"/><path class="ln thin" d="M146 22q14 -10 28 0q-6 4 -14 3q-8 1 -14 -3Z"/>
      <circle class="white" cx="126" cy="88" r="7"/><circle class="white" cx="160" cy="88" r="7"/><circle class="white" cx="194" cy="88" r="7"/>
      ${L('M126 95v10M160 95v10M194 95v10')}
      ${T(250, 26, 'トリトンの', 'tx-s', 'start')}${T(250, 40, 'かざみ', 'tx-s', 'start')}${A('M246 30L180 22')}
      ${T(250, 90, 'かぜの', 'tx-s', 'start')}${T(250, 104, 'ほりもの', 'tx-s', 'start')}${A('M246 94L202 90')}
      ${T(160, 194, 'まえ50ねんごろ（アテネ）', 'tx')}`,
  };

  F['wh-alberti'] = {
    alt: '1450ねんにアルベルティがかきのこしたふうそくけい。かぜをうけていたがかたむき、そのかたむきでかぜのちからをあらわす',
    svg: `
      ${L('M80 40H240', '')}${L('M160 40V20', '')}
      <path class="brown" d="M176 44l40 70h-16l-40 -70Z"/><path class="ln thin" d="M176 44l40 70h-16l-40 -70Z"/>
      <path class="ln thin s-soft dash" d="M160 44v80"/>
      <path class="ln thin" d="M160 120a76 76 0 0 0 46 -10"/>
      ${T(200, 140, 'かたむき', 'tx-s')}
      ${gust(40, 80, 70)}${gust(30, 100, 70)}${gust(44, 120, 60)}
      ${T(60, 68, 'かぜ', 'tx-s')}
      ${T(160, 180, 'つよいほど、いたが よく かたむく', 'tx')}`,
  };

  F['wh-hooke'] = {
    alt: 'はねやプロペラのついたふうそくけいは、おそらくふうしゃからうまれた。フックが1670ねんごろからつかった',
    svg: `
      <path class="pale" d="M50 170l10 -80h20l10 80Z"/><path class="ln thin" d="M50 170l10 -80h20l10 80Z"/>
      <g transform="translate(70 84)">${[0, 90, 180, 270].map(a => `<path class="white" transform="rotate(${a})" d="M0 0l-6 -44h12Z"/><path class="ln thin" transform="rotate(${a})" d="M0 0l-6 -44h12Z"/>`).join('')}<circle class="coal" r="4"/></g>
      ${T(70, 192, 'ふうしゃ', 'tx-s')}
      ${A('M120 110H170')}
      ${T(145, 100, 'おそらく', 'tx-s')}
      ${L('M240 170V96', '')}
      <g transform="translate(240 90)">${[0, 120, 240].map(a => `<path class="blue" transform="rotate(${a})" d="M0 0l-5 -30h10Z"/><path class="ln thin" transform="rotate(${a})" d="M0 0l-5 -30h10Z"/>`).join('')}<circle class="coal" r="3"/></g>
      ${T(240, 192, 'プロペラの ふうそくけい', 'tx-s')}
      ${T(160, 28, 'フック（1670ねんごろから）', 'tx')}`,
  };

  F['wh-logbook'] = {
    alt: 'ふうそくけいのないふねのうえでは、かぜのつよさをことばでこうかいにっしにかいた。ビューフォートはそのきろくのしかたにふまんをもった',
    svg: `
      ${box(70, 50, 180, 120, 'pale', 4)}${L('M160 50V170')}
      ${[0, 1, 2, 3].map(i => L(`M82 ${78 + i * 22}h66M172 ${78 + i * 22}h66`, 'thin s-soft')).join('')}
      ${T(115, 76, 'つよい かぜ', 'tx-s')}${T(205, 98, 'よわい かぜ？', 'tx-s')}
      ${T(160, 36, 'こうかいにっし', 'tx')}
      ${T(160, 190, 'ことばで かく しか なかった', 'tx')}`,
  };

  F['wh-beaufort'] = {
    alt: '1806ねん、ぐんかんウーリッジごうのかんちょうビューフォートが、かぜのつよさを0から12のかずでかくかいきゅうをつくった',
    svg: `
      ${person(70, 150, 1.1, 'blue')}
      <path class="coal" d="M52 72h36l-4 -12h-28Z"/>
      ${box(120, 40, 170, 120, 'white', 4)}
      ${T(205, 62, 'かぜの つよさ', 'tx')}
      ${[0, 3, 6, 9, 12].map((n, i) => `${T(150, 86 + i * 16, String(n), 'tx-s')}${L(`M168 ${82 + i * 16}h${20 + n * 6}`, 's-blue')}`).join('')}
      ${T(160, 190, '1806ねん ビューフォート', 'tx')}`,
  };

  F['wh-sails'] = {
    alt: 'ビューフォートのかいきゅうはかぜのはやさではなく、ふねのほをどれだけはれるかをあらわしていた。かぜがつよいほど、はれるほがへる',
    svg: `
      ${ship(70, 150, 3, 0.95)}${ship(160, 150, 2, 0.95)}${ship(250, 150, 1, 0.95)}
      ${T(70, 174, 'よわい かぜ', 'tx-s')}${T(160, 174, 'つよい', 'tx-s')}${T(250, 174, 'もっと つよい', 'tx-s')}
      ${T(160, 194, 'はれる ほの かずで かぜを よむ', 'tx')}`,
  };

  F['wh-1838'] = {
    alt: '1838ねん12がつ、イギリスかいぐんほんぶが、すべてのかいぐんのこうかいにっしでこのかいきゅうをつかうときめた',
    svg: `
      ${[0, 1, 2].map(i => `${box(40 + i * 86, 60, 70, 90, 'pale', 4)}${T(75 + i * 86, 92, 'かぜ', 'tx-s')}${T(75 + i * 86, 114, i === 0 ? '5' : i === 1 ? '7' : '3', 'tx-b')}`).join('')}
      ${T(160, 40, 'どの ふねも おなじ ものさし', 'tx')}
      ${T(160, 180, '1838ねん かいぐんが きめる', 'tx')}`,
  };

  F['wh-steam'] = {
    alt: 'ふねのかたちがかわり、じょうきのちからがひろまると、ほのはりかたをめやすにできなくなり、かいきゅうをなおすひつようがでた',
    svg: `
      <g transform="translate(160 140)">
        <path class="coal" d="M-80 -10h160l-20 26h-120Z"/>
        <path class="white" d="M-50 -10v-24h80v24Z"/><path class="ln thin" d="M-50 -10v-24h80v24Z"/>
        <path class="red" d="M-20 -34v-36h18v36Z"/><path class="ln thin" d="M-20 -34v-36h18v36Z"/>
      </g>
      ${smoke(149, 70, -50)}
      ${T(160, 178, 'じょうきせんには ほが ない', 'tx')}
      ${T(160, 198, 'ほで よむ ひょうが つかえない', 'tx')}`,
    box: '0 0 320 208',
  };

  F['wh-simpson'] = {
    alt: '1906ねん、シンプソンがイギリスのかいがんとないりくのかんそくじょのかんそくから、かいきゅうごとのかぜのはやさをわりあてた',
    svg: `
      ${T(90, 40, 'かいきゅう', 'tx')}${T(230, 40, 'ふうそく', 'tx')}
      ${[[0, '0〜0.2'], [3, '3.4〜5.4'], [6, '10.8〜13.8']].map(([n, v], i) => `${box(60, 56 + i * 40, 60, 28, 'pale', 6)}${T(90, 75 + i * 40, String(n), 'tx')}${A(`M128 ${70 + i * 40}H170`)}${box(178, 56 + i * 40, 104, 28, 'glass', 6)}${T(230, 75 + i * 40, v, 'tx-k')}`).join('')}
      ${T(160, 192, '1906ねん シンプソン（m/s）', 'tx')}`,
  };

  F['wh-beaufort-land'] = {
    alt: 'りくのめやす。ふうりょく0はけむりがまっすぐのぼる、3はこえだがうごきはたがかるくひらく、6はおおえだがうごきでんせんがなる、9はいえにすこしそんがいがでる',
    box: '0 0 320 210',
    svg: `
      ${[0, 1, 2, 3].map(i => {
        const x = 40 + i * 80;
        const lean = [0, 6, 14, 22][i];
        const obj = i === 0 ? smoke(x, 150, 0) : i === 1 ? flag(x - 10, 150, 1, 56) : tree(x, 150, 1, lean);
        return `${obj}${T(x, 176, 'ふうりょく' + [0, 3, 6, 9][i], 'tx-s')}${T(x, 196, ['けむり まっすぐ', 'はた ひらく', 'えだ うごく', 'いえに そんがい'][i], 'tx-s')}`;
      }).join('')}
      ${gust(170, 40, 40)}${gust(250, 34, 50)}${gust(250, 54, 50)}
      ${L('M10 150H310', '')}`,
  };

  F['wh-robinson'] = {
    alt: '1846ねん、アーマーてんもんだいのロビンソンが、4つのおわんがかぜでまわるふうそくけいをつくった',
    svg: `
      ${cups(160, 80, 4, 52, 1.2)}
      <path class="ln thin s-soft" d="M90 52a80 30 0 0 1 140 0" marker-end="url(#ah)"/>
      ${gust(20, 100, 50)}${gust(30, 120, 40)}
      ${T(160, 30, 'クルクル まわる かずで はかる', 'tx')}
      ${T(160, 190, '1846ねん ロビンソン', 'tx')}`,
  };

  F['wh-3cup'] = {
    alt: '1926ねん、カナダきしょうきょくのパターソンが、おわんを3つにしたふうそくけいをとりいれた',
    svg: `
      ${cups(90, 80, 4, 40, 1)}${T(90, 170, '4つ', 'tx')}
      ${A('M150 100H180')}
      ${cups(240, 80, 3, 40, 1)}${T(240, 170, '3つ', 'tx')}
      ${T(160, 30, '1926ねん パターソン（カナダ）', 'tx')}`,
  };

  F['wh-propeller'] = {
    alt: 'いまのきしょうだいのふうしゃがたふうこうふうそくけい。どうたいとびよくでかぜのむきを、プロペラのかいてんすうでかぜのはやさをはかる',
    svg: `
      ${vane(160, 90, 1.5, 50)}
      ${gust(250, 70, -40)}${gust(260, 96, -40)}
      ${T(80, 40, 'びよく：むき', 'tx-s')}${A('M84 46L90 76')}
      ${T(240, 40, 'プロペラ：はやさ', 'tx-s')}${A('M232 46L214 62')}
      ${T(160, 194, 'まいびょう 90メートルまで', 'tx')}`,
  };

  F['wh-ultrasonic'] = {
    alt: 'アメダスのちょうおんぱしきふうこうふうそくけい。おとがくうきをつたわるはやさがかぜでかわることをつかう。うごくぶぶんがない',
    svg: `
      ${sonic(160, 100, 1.4, 32)}
      <path class="ln s-purple dash" d="M118 34H200"/>${A('M196 34H202')}
      ${T(160, 24, 'おと', 'tx-s')}
      ${gust(40, 70, 50)}
      ${T(160, 160, 'おいかぜだと おとが はやく とどく', 'tx-s')}
      ${T(160, 190, 'うごく ぶぶんが ないので こおらない', 'tx')}`,
  };

  F['wh-1875'] = {
    alt: '1875ねん6がつ1にち、とうきょうきしょうだいでじしんのかんそくがはじまり、5かにきしょうかんそくがはじまった',
    svg: `
      ${box(60, 50, 90, 100, 'white', 4)}<rect class="red" x="60" y="50" width="90" height="22"/>${T(105, 66, '6がつ', 'tx-w')}${T(105, 116, '1', 'tx-b')}${T(105, 140, 'じしん', 'tx-s')}
      ${box(170, 50, 90, 100, 'white', 4)}<rect class="blue" x="170" y="50" width="90" height="22"/>${T(215, 66, '6がつ', 'tx-w')}${T(215, 116, '5', 'tx-b')}${T(215, 140, 'きしょう', 'tx-s')}
      ${T(160, 32, '1875ねん とうきょうきしょうだい', 'tx')}
      ${T(160, 180, 'ふうそくの きろくも この つきから', 'tx')}`,
  };

  F['wh-japan-change'] = {
    alt: 'にほんのふうそくけいのうつりかわり。へいきんのふうそくは1961ねんに4つのおわんから3つに、1975ねんにプロペラのふうしゃがたへ',
    svg: `
      ${cups(60, 70, 4, 30, 0.9)}${T(60, 150, '4つ', 'tx-s')}
      ${A('M100 90H124')}${T(112, 80, '1961', 'tx-s')}
      ${cups(160, 70, 3, 30, 0.9)}${T(160, 150, '3つ', 'tx-s')}
      ${A('M196 90H214')}${T(205, 80, '1975', 'tx-s')}
      ${vane(286, 70, 0.8)}${T(272, 150, 'プロペラ', 'tx-s')}
      ${T(160, 28, 'へいきんの ふうそくを はかる どうぐ', 'tx')}
      ${T(160, 184, 'しゅんかんふうそくは 1961〜66ねんに', 'tx-s')}${T(160, 198, 'ふうあつけいから プロペラへ', 'tx-s')}`,
    box: '0 0 320 210',
  };

  F['wh-japan-now'] = {
    alt: 'いまは、きしょうだいではふうしゃがた、アメダスではちょうおんぱしきがつかわれている。やく100ねんつづいたおわんのふうそくけいは1975ねんにおわった',
    svg: `
      ${vane(90, 84, 1, 60)}${T(90, 164, 'きしょうだい', 'tx')}
      ${sonic(230, 100, 1, 44)}${T(230, 164, 'アメダス', 'tx')}
      ${T(160, 30, 'いまの ふうそくけい', 'tx')}
      ${T(160, 188, 'おわんは やく 100ねんで おわり', 'tx-s')}`,
  };

  F['wh-people'] = {
    alt: 'すこしずついまのかたちにしたひとたち。アルベルティ、ビューフォート、ロビンソン、シンプソン、パターソン、にほんのきしょうちょう',
    box: '0 0 320 230',
    svg: `
      ${[['1450', 'アルベルティ', 'いた'], ['1806', 'ビューフォート', 'ほの ひょう'], ['1846', 'ロビンソン', 'おわん4つ'], ['1906', 'シンプソン', 'ふうそくを つける'], ['1926', 'パターソン', 'おわん3つ'], ['1975', 'きしょうちょう', 'プロペラ']].map(([y, n, d], i) => `
        <circle class="${i % 2 ? 'orange' : 'yellow'}" cx="30" cy="${24 + i * 36}" r="8"/><circle class="ln thin" cx="30" cy="${24 + i * 36}" r="8"/>
        ${T(48, 29 + i * 36, y, 'tx', 'start')}${T(96, 29 + i * 36, n, 'tx', 'start')}${T(306, 29 + i * 36, d, 'tx-s', 'end')}`).join('')}
      ${L('M30 32V196', 'thin s-soft')}`,
  };

  F['wh-look'] = {
    alt: 'みてみよう。けむり、きのえだ、はたのようすをみて、いまふうりょくいくつかよそうしてから、てんきよほうのふうそくとくらべる',
    svg: `
      ${tree(70, 150, 1, 10)}${flag(150, 150, 1, 60)}
      ${gust(172, 56, 34)}${gust(176, 76, 30)}
      ${box(220, 60, 86, 64, 'white', 8)}${T(263, 82, 'よそう', 'tx-s')}${T(263, 108, 'ふうりょく ？', 'tx-s')}
      ${A('M263 128V146')}
      ${dial(222, 150, 'よほう', '？m/s')}
      ${ground(150, 20, 200)}
      ${T(100, 180, 'えだと はたを みる', 'tx')}`,
    box: '0 0 320 200',
  };

  F['wh-look-propeller'] = {
    alt: 'みてみよう。くうこうやきしょうだいのそばで、はしらのうえにプロペラとびよくのついたふうそくけいがないか、そとからみる。しきちにははいらない',
    svg: `
      ${L('M20 170H300', '')}
      <path class="ln thin s-soft dash" d="M40 170V120h240v50"/>
      ${T(160, 160, 'しきちには はいらない', 'tx-s')}
      ${L('M220 120V60', '')}${vane(220, 50, 0.6)}
      ${person(80, 196, 0.8, 'green')}
      <path class="ln thin dash s-soft" d="M86 134L200 60"/>
      ${T(160, 28, 'はしらの うえを みあげる', 'tx')}`,
    box: '0 0 320 210',
  };

  // ================= しるし（ふうそくの かず） =================
  F['wind-speed'] = {
    alt: 'てんきよほうのふうそくは、10ぷんかんのへいきん。しゅんかんふうそくは3びょうのへいきんで、へいきんより1.5ばいくらいおおきいことがおおい',
    svg: `
      ${L('M30 160H300', '')}${L('M30 160V40', '')}
      <path class="ln s-blue" d="M30 120l12 -10 10 14 10 -30 10 20 12 -8 10 16 10 -26 10 10 12 -4 10 18 12 -36 10 30 10 -12 12 6 10 -20 10 14 12 -6 10 10 12 -16 10 8 10 -4 10 6 12 -10 10 4"/>
      <path class="ln s-red" d="M30 110H296" style="stroke-dasharray:8 5"/>
      ${T(296, 128, 'へいきん', 'tx-s', 'end')}
      <circle class="orange" cx="152" cy="78" r="6"/>${T(160, 70, 'しゅんかん', 'tx-s', 'start')}
      ${T(165, 186, 'じかん（10ぷん）', 'tx-s')}
      ${T(40, 32, 'ふうそく', 'tx-s', 'start')}`,
  };

  F['ws-10min'] = {
    alt: 'ふうそく10メートルは、1びょうで10メートルすすむはやさ。てんきよほうのふうそくは10ぷんかんのへいきん',
    svg: `
      ${L('M30 120H290', '')}
      ${[0, 1, 2, 3, 4, 5].map(i => L(`M${40 + i * 48} 114v12`)).join('')}
      ${T(40, 144, '0', 'tx-s')}${T(280, 144, '10メートル', 'tx-s')}
      ${gust(40, 96, 236)}
      ${T(160, 80, '1びょうで 10メートル', 'tx')}
      ${box(80, 156, 160, 32, 'pale', 8)}${T(160, 177, '10ぷんかん ならす', 'tx')}
      ${T(160, 40, '1じかんで 36キロメートル', 'tx-s')}`,
  };

  F['ws-max'] = {
    alt: 'さいだいふうそくは、10ぷんかんへいきんふうそくのうち、いちばんおおきかったあたい',
    svg: `
      ${L('M30 160H300', '')}
      ${[4, 6, 5, 8, 7, 9, 6, 5].map((h, i) => `<rect class="${h === 9 ? 'orange' : 'glass'}" x="${40 + i * 32}" y="${160 - h * 12}" width="22" height="${h * 12}"/><rect class="ln thin" x="${40 + i * 32}" y="${160 - h * 12}" width="22" height="${h * 12}"/>`).join('')}
      ${T(211, 44, 'さいだいふうそく', 'tx-s')}
      ${T(160, 184, '1ぼん＝10ぷんかんの へいきん', 'tx-s')}`,
  };

  F['ws-3sec'] = {
    alt: 'しゅんかんふうそくは、0.25びょうごとのあたいを3びょうかんへいきんしたもの（12このへいきん）。2007ねん12がつ4かからいまのやりかた',
    svg: `
      ${[...Array(12)].map((_, i) => { const h = [5, 7, 6, 9, 8, 6, 7, 10, 8, 7, 6, 8][i]; return `<rect class="glass" x="${40 + i * 20}" y="${130 - h * 8}" width="14" height="${h * 8}"/><rect class="ln thin" x="${40 + i * 20}" y="${130 - h * 8}" width="14" height="${h * 8}"/>`; }).join('')}
      <path class="ln s-red" d="M36 74H280" style="stroke-dasharray:8 5"/>
      ${T(282, 70, 'へいきん', 'tx-s', 'start')}
      ${L('M30 130H290', '')}
      ${T(160, 152, '0.25びょうごと × 12こ ＝ 3びょう', 'tx-s')}
      ${T(160, 30, 'しゅんかんふうそく', 'tx')}
      ${T(160, 184, '2007ねんから この やりかた', 'tx')}`,
  };

  F['ws-gust'] = {
    alt: 'さいだいしゅんかんふうそくは、しゅんかんふうそくのうちいちばんおおきかったあたい',
    svg: `
      ${L('M30 160H300', '')}
      <path class="ln s-blue" d="M30 130l14 -6 12 10 12 -18 12 8 12 -4 12 12 12 -50 12 40 12 -8 12 4 12 -10 12 6 12 -14 12 10 12 -6 12 4 12 -8 12 6 12 -2"/>
      <circle class="orange" cx="114" cy="80" r="7"/>
      ${T(124, 70, 'さいだいしゅんかんふうそく', 'tx-s', 'start')}
      ${T(160, 186, 'いっしゅんの いちばん つよい かぜ', 'tx')}`,
  };

  F['ws-ratio'] = {
    alt: 'しゅんかんふうそくは、へいきんふうそくの1.5ばいくらいになることがおおく、3ばいいじょうになることもある',
    svg: `
      ${L('M40 170H290', '')}
      <rect class="glass" x="70" y="110" width="50" height="60"/><rect class="ln thin" x="70" y="110" width="50" height="60"/>${T(95, 102, '10', 'tx')}${T(95, 190, 'へいきん', 'tx-s')}
      <rect class="orange" x="150" y="80" width="50" height="90"/><rect class="ln thin" x="150" y="80" width="50" height="90"/>${T(175, 72, '15', 'tx')}${T(175, 190, '1.5ばい', 'tx-s')}
      <rect class="red" x="230" y="0" width="50" height="170" opacity=".55"/><rect class="ln thin dash" x="230" y="0" width="50" height="170"/>${T(255, 190, '3ばいも', 'tx-s')}
      ${T(255, 90, '30', 'tx')}`,
    box: '0 -10 320 210',
  };

  F['ws-10m'] = {
    alt: 'かぜをはかるどうぐは、たいらでひらけたばしょに、とうやはしらをたてて、じめんから10メートルのたかさにつけるのがひょうじゅん',
    svg: `
      ${L('M20 176H300', '')}
      ${L('M160 176V44', '')}${vane(160, 40, 0.6)}
      ${L('M200 176V44', 'thin s-soft')}${L('M194 44h12M194 176h12', 'thin s-soft')}
      ${T(210, 114, '10メートル', 'tx', 'start')}
      ${tree(60, 176, 0.6)}${tree(270, 176, 0.5)}
      ${T(160, 196, 'たいらで ひらけた ばしょ', 'tx-s')}`,
    box: '0 0 320 206',
  };

  F['ws-direction'] = {
    alt: 'かざむきはかぜのふいてくるほうこう。きたかぜは、きたからみなみへふくかぜ',
    svg: `
      <circle class="white" cx="96" cy="100" r="62"/><circle class="ln thin" cx="96" cy="100" r="62"/>
      ${T(96, 30, 'きた', 'tx')}${T(96, 182, 'みなみ', 'tx')}${T(28, 104, 'にし', 'tx', 'end')}${T(164, 104, 'ひがし', 'tx', 'start')}
      <path class="ln s-blue" d="M96 50V140" style="stroke-width:4"/><path class="blue" d="M96 154l-9 -16h18Z"/>
      ${T(266, 70, 'きたから', 'tx')}${T(266, 90, 'ふいて くる', 'tx')}
      ${T(266, 124, '＝ きたかぜ', 'tx')}`,
  };

  F['ws-36'] = {
    alt: '36ほういは、きたをきじゅんにとけいまわりに36にわけたもの。きしょうだいのデータでは、きたかぜは36とかく',
    svg: `
      <circle class="white" cx="160" cy="96" r="56"/><circle class="ln thin" cx="160" cy="96" r="56"/>
      ${[...Array(36)].map((_, i) => { const a = (i * 10 - 90) * Math.PI / 180; return L(`M${(160 + Math.cos(a) * 48).toFixed(1)} ${(96 + Math.sin(a) * 48).toFixed(1)}L${(160 + Math.cos(a) * 56).toFixed(1)} ${(96 + Math.sin(a) * 56).toFixed(1)}`); }).join('')}
      ${T(160, 30, '36（きた）', 'tx-s')}${T(222, 100, '9（ひがし）', 'tx-s', 'start')}${T(160, 170, '18（みなみ）', 'tx-s')}${T(98, 100, '27（にし）', 'tx-s', 'end')}
      <path class="ln thin s-soft" d="M172 62a36 36 0 0 1 22 22" marker-end="url(#ah)"/>
      ${T(160, 196, 'きたから とけいまわりに 36', 'tx')}`,
    box: '0 0 320 206',
  };

  F['ws-words'] = {
    alt: 'よほうのことば。ややつよいかぜ10から15、つよいかぜ15から20、ひじょうにつよいかぜ20から30、もうれつなかぜ30いじょう（まいびょうメートル）',
    box: '0 0 320 220',
    svg: `
      ${[['ややつよい かぜ', '10〜15', 'かさが させない', 'yellow'], ['つよい かぜ', '15〜20', 'でんせんが なる', 'orange'], ['ひじょうに つよい', '20〜30', 'たって いられない', 'red'], ['もうれつな かぜ', '30〜', 'そとは とても きけん', 'purple']].map(([n, v, d, c], i) => `
        <rect class="${c}" x="16" y="${16 + i * 50}" width="${124 + i * 20}" height="36" rx="6"/>${T(24, 39 + i * 50, n, 'tx-k', 'start')}
        ${T(310, 32 + i * 50, v + ' m/s', 'tx', 'end')}${T(310, 48 + i * 50, d, 'tx-s', 'end')}`).join('')}`,
  };

  F['ws-record'] = {
    alt: 'とうきょうでいちばんつよかったしゅんかんふうそくは、1938ねん9がつ1にちのまいびょう46.7メートル',
    svg: `
      ${L('M40 170H290', '')}
      <rect class="red" x="120" y="40" width="80" height="130"/><rect class="ln thin" x="120" y="40" width="80" height="130"/>
      ${T(160, 30, '46.7メートル（まいびょう）', 'tx')}
      <rect class="glass" x="220" y="142" width="50" height="28"/><rect class="ln thin" x="220" y="142" width="50" height="28"/>${T(245, 134, '10', 'tx-s')}
      ${T(160, 192, '1938ねん9がつ1にち とうきょう', 'tx')}`,
    box: '0 0 320 204',
  };

  F['ws-look'] = {
    alt: 'みてみよう。てんきよほうで、さいだいふうそくとさいだいしゅんかんふうそくのふたつのかずをさがし、しゅんかんのほうが1.5ばいくらいおおきいかくらべる',
    svg: `
      ${box(40, 40, 240, 120, 'white', 10)}
      ${T(160, 66, 'あしたの かぜ', 'tx')}
      ${T(70, 100, 'さいだい ふうそく', 'tx-s', 'start')}${T(250, 100, '？ m/s', 'tx', 'end')}
      ${T(70, 132, 'さいだい しゅんかん', 'tx-s', 'start')}${T(250, 132, '？ m/s', 'tx', 'end')}
      ${T(160, 186, 'しゅんかんの ほうが おおきい？', 'tx')}`,
  };

  F['ws-look-flag'] = {
    alt: 'みてみよう。きたかぜのひ、はたはきたからふいてくるかぜで、みなみのほうへなびいているか',
    svg: `
      ${T(40, 40, 'きた', 'tx')}${T(280, 40, 'みなみ', 'tx')}
      ${gust(40, 70, 90)}${gust(40, 92, 80)}
      ${flag(180, 160, 1, 90)}
      ${L('M20 160H300', '')}
      ${T(160, 186, 'はたは みなみへ なびく？', 'tx')}`,
  };
})();
