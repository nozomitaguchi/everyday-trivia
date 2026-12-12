// かんでんち（2）：きほん（trivia/battery-basics.md）と しるし（trivia/battery-marks.md）
// きほん：かがくでんちと ぶつりでんち → いちじと にじ → マンガンと アルカリの なかの ならび → たん1〜たん5 → おなじ 1.5ボルト → ＋の でっぱり → かず。
// しるし：なまえの 4つの ぶぶん → きごう → かたち → ばんごう → ボタンでんち → しようすいしょうきげん → リサイクルマーク。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const R = (x, y, w, h, cls, rx = 4) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  // たての でんち（＋が うえ）。x は まんなか、y は うえの はし（でっぱりの した）
  const cell = (x, y, w = 30, h = 76, cls = 'green', lab = '') => `
    <rect class="gray" x="${x - w * 0.18}" y="${y - 6}" width="${w * 0.36}" height="7" rx="2"/><rect class="ln thin" x="${x - w * 0.18}" y="${y - 6}" width="${w * 0.36}" height="7" rx="2"/>
    <rect class="${cls}" x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="4"/>
    <rect class="pale" x="${x - w / 2}" y="${y}" width="${w}" height="${Math.min(14, h * 0.2)}" rx="3"/>
    <rect class="ln thin" x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="4"/>
    ${T(x, y + Math.min(14, h * 0.2) - 2, '＋', 'tx-k')}
    ${lab ? `<text class="tx-w" x="${x}" y="${y + h / 2 + 8}" text-anchor="middle" style="font-size:${w < 26 ? 9 : 11}px">${lab}</text>` : ''}`;
  const ok = (x, y) => `<circle class="green" cx="${x}" cy="${y}" r="11"/><circle cx="${x}" cy="${y}" r="5" style="fill:none;stroke:#fff;stroke-width:2.4"/>`;
  const ng = (x, y) => `<circle class="red" cx="${x}" cy="${y}" r="11"/><path d="M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10" style="stroke:#fff;stroke-width:2.4;stroke-linecap:round"/>`;
  const sun = (x, y, r = 14) => `<circle class="yellow" cx="${x}" cy="${y}" r="${r}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(d => `<path class="ln thin" transform="rotate(${d} ${x} ${y})" d="M${x} ${y - r - 4}v-7"/>`).join('')}`;
  const bolt = (x, y, s = 1) => `<path class="yellow" transform="translate(${x} ${y}) scale(${s})" d="M4 -14L-6 2h6l-4 12L8 -2h-6Z"/><path class="ln thin" transform="translate(${x} ${y}) scale(${s})" d="M4 -14L-6 2h6l-4 12L8 -2h-6Z"/>`;
  // パッケージ（ぶらさげる かみの だい）
  const pack = (x, y, w, h, title, sub = '') => `
    ${R(x, y, w, h, 'white', 8)}<circle class="ln thin" cx="${x + w / 2}" cy="${y + 10}" r="4"/>
    ${T(x + w / 2, y + 30, title, 'tx-s')}${sub ? T(x + w / 2, y + h - 10, sub, 'tx-s') : ''}`;
  // よこむき でんちの しるし（ラベルの もじ）
  const hcell = (x, y, w, h, cls, txt, tcls = 'tx-w') => `
    <rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/><rect class="pale" x="${x + w - 12}" y="${y}" width="12" height="${h}" rx="3"/>
    <rect class="gray" x="${x + w}" y="${y + h / 2 - 4}" width="5" height="8" rx="1.5"/><rect class="ln thin" x="${x + w}" y="${y + h / 2 - 4}" width="5" height="8" rx="1.5"/>
    <rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>
    <text class="${tcls}" x="${x + (w - 12) / 2}" y="${y + h / 2 + 5}" text-anchor="middle">${txt}</text>`;

  // ================= きほん =================
  F['battery-basics'] = {
    alt: 'かんでんちの なかま。ふとい たんいちから ほそい たんごまで ならんで いる。どれも 1.5ボルト',
    box: '0 0 320 190',
    svg: `
      ${cell(52, 50, 46, 84, 'green')}${cell(116, 66, 36, 68, 'green')}${cell(172, 65, 20, 69, 'green')}${cell(220, 73, 14, 61, 'green')}${cell(266, 93, 16, 41, 'green')}
      <path class="ln thin s-soft" d="M20 134h280"/>
      ${T(160, 168, 'どれも 1.5ボルト', 'tx')}`,
  };

  F['bb-kinds'] = {
    alt: 'でんちは おおきく ふたつ。なかの ざいりょうが かわって でんきを つくる かがくでんち（かんでんち・じゅうでんち）と、ひかりなどを でんきに かえる ぶつりでんち（たいようでんち）',
    box: '0 0 320 200',
    svg: `
      ${T(160, 22, 'でんち', 'tx-b')}
      <path class="ln thin s-soft" d="M160 30v12M80 42h160M80 42v12M240 42v12"/>
      ${R(14, 56, 132, 124, 'white', 10)}${R(174, 56, 132, 124, 'white', 10)}
      ${T(80, 76, 'かがくでんち', 'tx')}${T(240, 76, 'ぶつりでんち', 'tx')}
      ${cell(48, 98, 22, 50, 'green')}${cell(112, 98, 22, 50, 'blue')}
      ${T(48, 166, 'かんでんち', 'tx-s')}${T(114, 166, 'じゅうでん', 'tx-s')}
      ${sun(204, 106, 11)}
      <path class="blue" d="M228 118h56l-8 26h-56Z"/><path class="ln thin" d="M228 118h56l-8 26h-56Z"/>
      <path class="ln thin" d="M242 118l-6 26M256 118l-6 26M270 118l-6 26M224 131h56"/>
      ${T(240, 166, 'たいようでんち', 'tx-s')}`,
  };

  F['bb-chem'] = {
    alt: 'かがくでんちは、プラスに なる もの、マイナスに なる もの、その あいだの えき（でんかいえき）の みっつで できて いる。ざいりょうが かわる ときに でんきが でる',
    box: '0 0 320 190',
    svg: `
      ${R(40, 40, 240, 100, 'white', 10)}
      <rect class="gray" x="56" y="54" width="64" height="72" rx="6"/><rect class="ln thin" x="56" y="54" width="64" height="72" rx="6"/>
      <rect class="glass" x="124" y="54" width="72" height="72"/>
      <rect class="coal" x="200" y="54" width="64" height="72" rx="6"/>
      ${T(88, 95, 'マイナス', 'tx-k')}${T(160, 95, 'えき', 'tx-k')}<text class="tx-w" x="232" y="95" text-anchor="middle">プラス</text>
      ${bolt(160, 26, 1.2)}
      ${T(160, 168, 'ざいりょうが かわると でんきが でる', 'tx')}`,
  };

  F['bb-primary'] = {
    alt: 'いちじでんちは つかいきり。にじでんちは じゅうでんして くりかえし つかえる。かんでんちも ボタンでんちも いちじでんち',
    box: '0 0 320 200',
    svg: `
      ${R(12, 16, 140, 170, 'white', 10)}${R(168, 16, 140, 170, 'white', 10)}
      ${T(82, 40, 'いちじでんち', 'tx')}${T(238, 40, 'にじでんち', 'tx')}
      ${T(82, 58, 'つかいきり', 'tx-s')}${T(238, 58, 'じゅうでんできる', 'tx-s')}
      ${cell(54, 82, 22, 56, 'green')}
      <circle class="gray" cx="104" cy="118" r="16"/><circle class="ln thin" cx="104" cy="118" r="16"/><circle class="ln thin" cx="104" cy="118" r="11"/>
      ${T(54, 166, 'かんでんち', 'tx-s')}${T(104, 166, 'ボタン', 'tx-s')}
      ${cell(212, 82, 22, 56, 'blue')}
      <path class="arw" d="M248 132a22 22 0 1 0 0 -40"/>
      ${bolt(270, 112, 0.9)}
      ${T(238, 166, 'くりかえし つかう', 'tx-s')}`,
  };

  // マンガンと アルカリの だんめん
  const secMn = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect class="gray" x="-40" y="0" width="80" height="140" rx="6"/><rect class="ln thin" x="-40" y="0" width="80" height="140" rx="6"/>
    <rect class="coal" x="-32" y="8" width="64" height="124" rx="4" opacity=".75"/>
    <rect class="coal" x="-6" y="-8" width="12" height="136" rx="3"/>
    <rect class="gray" x="-9" y="-14" width="18" height="8" rx="2"/><rect class="ln thin" x="-9" y="-14" width="18" height="8" rx="2"/></g>`;
  const secAl = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect class="gray" x="-40" y="0" width="80" height="140" rx="6"/><rect class="ln thin" x="-40" y="0" width="80" height="140" rx="6"/>
    <rect class="coal" x="-34" y="6" width="68" height="128" rx="4"/>
    <rect class="white" x="-20" y="14" width="40" height="114" rx="4"/>
    <rect class="pale" x="-17" y="17" width="34" height="108" rx="3"/>
    <rect class="yellow" x="-2.5" y="40" width="5" height="96" rx="2"/>
    <rect class="gray" x="-9" y="-8" width="18" height="8" rx="2"/><rect class="ln thin" x="-9" y="-8" width="18" height="8" rx="2"/></g>`;

  F['bb-manganese'] = {
    alt: 'マンガンかんでんちの なか。そとがわの あえんの かんが マイナスで、いれものも かねて いる。なかに くろい にさんかマンガン、まんなかの たんそぼうが プラスの でんきを あつめる',
    box: '0 0 320 210',
    svg: `
      ${secMn(110, 40, 1.05)}
      ${T(200, 40, 'たんそぼう', 'tx', 'start')}<path class="ln thin s-soft" d="M196 36H118"/>
      ${T(200, 104, 'にさんか', 'tx', 'start')}${T(200, 120, 'マンガン', 'tx', 'start')}<path class="ln thin s-soft" d="M196 108H134"/>
      ${T(200, 170, 'あえんの かん', 'tx', 'start')}${T(200, 186, '＝マイナス', 'tx-s', 'start')}<path class="ln thin s-soft" d="M196 166H152"/>
      ${T(110, 206, 'マンガンかんでんち', 'tx-s')}`,
  };

  F['bb-alkaline'] = {
    alt: 'アルカリかんでんちの なか。そとがわの てつの かんが プラスの でんきを あつめ、すぐ うちがわに くろい にさんかマンガン。まんなかに あえんの こなの ゲルが あり、しんちゅうの ぼうが マイナスの でんきを あつめる。マンガンかんでんちとは ならびが はんたい',
    box: '0 0 320 210',
    svg: `
      ${secAl(110, 40, 1.05)}
      ${T(200, 36, 'てつの かん', 'tx', 'start')}${T(200, 52, '＝プラス', 'tx-s', 'start')}<path class="ln thin s-soft" d="M196 40H152"/>
      ${T(200, 90, 'にさんか', 'tx', 'start')}${T(200, 106, 'マンガン', 'tx', 'start')}<path class="ln thin s-soft" d="M196 94H143"/>
      ${T(200, 140, 'あえんの こな', 'tx', 'start')}${T(200, 156, '＝マイナス', 'tx-s', 'start')}<path class="ln thin s-soft" d="M196 144H122"/>
      ${T(200, 186, 'しんちゅう', 'tx-s', 'start')}<path class="ln thin s-soft" d="M196 182H114"/>
      ${T(110, 206, 'アルカリかんでんち', 'tx-s')}`,
  };

  F['bb-compare'] = {
    alt: 'ならべて くらべる。マンガンかんでんちは あえんが そと、アルカリかんでんちは あえんが なか',
    box: '0 0 320 210',
    svg: `
      ${secMn(84, 36, 0.95)}${secAl(236, 36, 0.95)}
      ${T(84, 190, 'あえんが そと', 'tx')}${T(236, 190, 'あえんが なか', 'tx')}
      ${T(84, 206, 'マンガン', 'tx-s')}${T(236, 206, 'アルカリ', 'tx-s')}
      <rect x="42" y="36" width="84" height="138" rx="6" style="fill:none;stroke:#c9634e;stroke-width:2;stroke-dasharray:4 3"/>
      <rect x="221" y="50" width="30" height="112" rx="3" style="fill:none;stroke:#c9634e;stroke-width:2;stroke-dasharray:4 3"/>`,
  };

  F['bb-can'] = {
    alt: 'マンガンかんでんちでは、つかわれて へって いく あえんが いれものに なって いる。アルカリかんでんちの てつの かんは はんのうに かかわらない ので、えきが もれにくい',
    box: '0 0 320 200',
    svg: `
      <g transform="translate(80 40)">
        <rect class="gray" x="-36" y="0" width="72" height="120" rx="6"/>
        <path class="white" d="M-36 60q10 -6 18 2t20 -2t18 4t16 -4v62h-72Z" opacity=".9"/>
        <rect class="ln thin" x="-36" y="0" width="72" height="120" rx="6"/>
      </g>
      ${T(80, 182, 'あえんの かんが へる', 'tx-s')}
      <g transform="translate(240 40)">
        <rect class="gray" x="-36" y="0" width="72" height="120" rx="6"/><rect class="ln thin" x="-36" y="0" width="72" height="120" rx="6"/>
        <rect class="coal" x="-30" y="6" width="60" height="108" rx="4"/>
      </g>
      ${ok(268, 34)}
      ${T(240, 182, 'てつの かんは そのまま', 'tx-s')}`,
  };

  F['bb-use'] = {
    alt: 'アルカリかんでんちは ざいりょうが おおく ながもち。もけいの じどうしゃ、でんどうはブラシ、ストロボのように、つづけて おおきな でんきが いる ものに むいて いる',
    box: '0 0 320 190',
    svg: `
      <g transform="translate(60 92)">
        <path class="red" d="M-44 0v-16q0-6 6-6h14l10-14h28l12 14h14q8 0 8 8v14Z"/><path class="ln thin" d="M-44 0v-16q0-6 6-6h14l10-14h28l12 14h14q8 0 8 8v14Z"/>
        <circle class="coal" cx="-26" cy="2" r="9"/><circle class="coal" cx="26" cy="2" r="9"/></g>
      ${T(60, 130, 'もけいの くるま', 'tx-s')}
      <g transform="translate(160 54)">
        <rect class="blue" x="-9" y="20" width="18" height="60" rx="8"/><rect class="ln thin" x="-9" y="20" width="18" height="60" rx="8"/>
        <rect class="white" x="-4" y="-6" width="8" height="28" rx="3"/><rect class="ln thin" x="-4" y="-6" width="8" height="28" rx="3"/>
        <path class="ln thin" d="M-4 -2h-6M-4 4h-6M-4 10h-6"/></g>
      ${T(160, 152, 'はブラシ', 'tx-s')}
      <g transform="translate(258 70)">
        <rect class="gray" x="-30" y="0" width="60" height="40" rx="6"/><rect class="ln thin" x="-30" y="0" width="60" height="40" rx="6"/>
        <rect class="white" x="-20" y="-16" width="40" height="16" rx="3"/><rect class="ln thin" x="-20" y="-16" width="40" height="16" rx="3"/>
        <path class="ln thin s-yellow" d="M-26 -24l-8 -8M0 -26v-10M26 -24l8 -8"/></g>
      ${T(258, 130, 'ストロボ', 'tx-s')}
      ${T(160, 178, 'つづけて おおきな でんきが いる もの', 'tx')}`,
  };

  F['bb-sizes'] = {
    alt: 'たんいちから たんごまでの おおきさくらべ。たんいちが いちばん ふとくて ながく、たんごが いちばん ちいさい。おおきさは こくさいきかくで きまって いる',
    box: '0 0 320 200',
    svg: `
      <path class="ln thin s-soft" d="M16 156h288"/>
      ${cell(48, 72, 46, 84, 'green')}${T(48, 178, 'たん1', 'tx')}
      ${cell(112, 88, 36, 68, 'green')}${T(112, 178, 'たん2', 'tx')}
      ${cell(166, 87, 20, 69, 'green')}${T(166, 178, 'たん3', 'tx')}
      ${cell(212, 95, 14, 61, 'green')}${T(212, 178, 'たん4', 'tx')}
      ${cell(260, 115, 16, 41, 'green')}${T(260, 178, 'たん5', 'tx')}
      ${T(160, 30, 'ふとさも ながさも ちがう', 'tx')}`,
  };

  F['bb-max'] = {
    alt: 'きかくで きまって いるのは おおきさの いちばん おおきい ところ。だから どの かいしゃの たんさんでも、おなじ でんちの はこに はいる',
    box: '0 0 320 190',
    svg: `
      ${R(70, 50, 180, 70, 'pale', 8)}
      <rect class="white" x="84" y="64" width="152" height="42" rx="4"/><rect class="ln thin dash" x="84" y="64" width="152" height="42" rx="4"/>
      ${hcell(96, 72, 56, 26, 'green', '')}${hcell(166, 72, 56, 26, 'blue', '')}
      ${T(160, 38, 'でんちの はこ', 'tx-s')}
      ${T(160, 148, 'おおきさの うえの かぎりが おなじ', 'tx')}
      ${T(160, 168, 'どの かいしゃの でんちも はいる', 'tx-s')}`,
  };

  F['bb-volt'] = {
    alt: 'たんいちも たんよんも おなじ 1.5ボルト。ざいりょうの しゅるいは おなじで、りょうが ちがう。おおきい ほうが たくさん つかえる',
    box: '0 0 320 200',
    svg: `
      ${cell(90, 40, 54, 110, 'green')}${cell(230, 76, 22, 74, 'green')}
      <rect class="gray" x="70" y="62" width="40" height="80" rx="3" opacity=".5"/>
      <rect class="gray" x="223" y="94" width="14" height="50" rx="2" opacity=".5"/>
      ${T(90, 176, 'たん1：ざいりょう たくさん', 'tx-s')}${T(230, 176, 'たん4：すこし', 'tx-s')}
      ${T(160, 100, '1.5V', 'tx-b')}${T(160, 120, 'どちらも おなじ', 'tx-s')}
      ${T(90, 196, 'ながもち', 'tx-s')}`,
  };

  F['bb-double'] = {
    alt: 'おなじ つかいかたなら、でんちの おおきさを 2ばいに すると、つかえる じかんは 2ばいより ながく なる',
    box: '0 0 320 180',
    svg: `
      ${cell(46, 70, 24, 50, 'green')}${cell(46, 30, 34, 90, 'green')}
      ${T(46, 146, 'おおきさ', 'tx-s')}${T(46, 162, '2ばい', 'tx-s')}
      ${A('M80 80h30')}
      <rect class="blue" x="130" y="48" width="60" height="22" rx="4"/>${T(198, 64, 'ちいさい', 'tx-s', 'start')}
      <rect class="green" x="130" y="98" width="140" height="22" rx="4"/>
      <path class="ln thin s-red" d="M250 92v34"/>${T(250, 140, '2ばいの ところ', 'tx-s')}
      ${T(214, 164, 'つかえる じかんは 2ばいより ながい', 'tx-s')}`,
  };

  F['bb-plus'] = {
    alt: 'かんでんちの プラスは でっぱって いて、マイナスは たいら。でんきを とりだしやすく、むきを まちがえにくい',
    box: '0 0 320 180',
    svg: `
      ${hcell(80, 70, 150, 46, 'green', '')}
      <circle class="red" cx="243" cy="93" r="14" opacity=".25"/>
      ${T(244, 52, 'でっぱり＝プラス', 'tx')}<path class="ln thin s-soft" d="M240 58v20"/>
      ${T(74, 52, 'たいら＝マイナス', 'tx')}<path class="ln thin s-soft" d="M82 58v12"/>
      ${T(160, 150, 'むきを まちがえにくい', 'tx')}`,
  };

  // きかいの ＋の せってん：まんなかに せってん、うえと したに かべ（リブ）
  const plusContact = (x) => `<rect class="pale" x="${x - 10}" y="62" width="10" height="56" rx="2"/><rect class="ln thin" x="${x - 10}" y="62" width="10" height="56" rx="2"/>
    <rect class="pale" x="${x}" y="64" width="8" height="12" rx="1"/><rect class="ln thin" x="${x}" y="64" width="8" height="12" rx="1"/>
    <rect class="pale" x="${x}" y="104" width="8" height="12" rx="1"/><rect class="ln thin" x="${x}" y="104" width="8" height="12" rx="1"/>
    <circle class="yellow" cx="${x + 2}" cy="90" r="4"/><circle class="ln thin" cx="${x + 2}" cy="90" r="4"/>`;
  F['bb-contact'] = {
    alt: 'きかいの プラスの せってんの まわりに かべを つけると、でっぱった プラスだけが とどき、さかさに いれた でんちの たいらな マイナスは とどかない。ぎゃくに いれた ときの じこを ふせげる',
    box: '0 0 320 190',
    svg: `
      ${T(80, 30, 'ただしい むき', 'tx')}${T(240, 30, 'さかさ', 'tx')}
      ${plusContact(26)}
      <g transform="translate(160 0) scale(-1 1)">${hcell(26, 76, 96, 28, 'green', '')}</g>
      ${T(80, 146, 'でっぱりが とどく', 'tx-s')}
      ${plusContact(186)}
      ${hcell(196, 76, 96, 28, 'green', '')}
      <path class="ln thin s-red" d="M190 90h4"/>
      ${T(240, 146, 'たいらな ほうは とどかない', 'tx-s')}
      ${T(160, 176, 'かべで まちがいを ふせぐ', 'tx')}`,
  };

  F['bb-numbers'] = {
    alt: '2025ねんどに うれた いちじでんちは 34おくこあまり。アルカリかんでんちは 13おく 7800まんこ、マンガンかんでんちは 4おく 8100まんこ',
    box: '0 0 320 190',
    svg: `
      ${T(160, 26, '2025ねんどに うれた かず', 'tx')}
      ${T(20, 66, 'アルカリ', 'tx', 'start')}<rect class="orange" x="92" y="52" width="200" height="20" rx="4"/>${T(288, 88, '13おく 7800まん', 'tx-s', 'end')}
      ${T(20, 120, 'マンガン', 'tx', 'start')}<rect class="green" x="92" y="106" width="70" height="20" rx="4"/>${T(166, 142, '4おく 8100まん', 'tx-s', 'start')}
      ${T(160, 176, 'いちじでんち ぜんぶで 34おく 2500まん', 'tx-s')}`,
  };

  F['battery-bb-look'] = {
    alt: 'でんちうりばで、たんいち・たんさん・たんよんの パッケージを ならべて みる。ふとさも ながさも ちがうのに、どれも 1.5ボルトと かいて あるかな',
    box: '0 0 320 210',
    svg: `
      ${pack(14, 20, 92, 150, 'たん1', '1.5V')}${cell(60, 64, 40, 66, 'green')}
      ${pack(114, 20, 92, 150, 'たん3', '1.5V')}${cell(146, 60, 15, 70, 'green')}${cell(174, 60, 15, 70, 'green')}
      ${pack(214, 20, 92, 150, 'たん4', '1.5V')}${cell(248, 66, 12, 62, 'green')}${cell(272, 66, 12, 62, 'green')}
      <circle class="ln thin s-red" cx="60" cy="160" r="15"/><circle class="ln thin s-red" cx="160" cy="160" r="15"/><circle class="ln thin s-red" cx="260" cy="160" r="15"/>
      ${T(160, 198, 'どれも おなじ でんあつ？', 'tx')}`,
  };

  // ================= しるし =================
  const big = (x, y, chars) => chars.map((c, i) => `<rect class="${c.c}" x="${x + c.x}" y="${y}" width="${c.w}" height="40" rx="6"/><rect class="ln thin" x="${x + c.x}" y="${y}" width="${c.w}" height="40" rx="6"/><text class="tx-b" x="${x + c.x + c.w / 2}" y="${y + 27}" text-anchor="middle" style="fill:#2a2924">${c.t}</text>`).join('');

  F['battery-marks'] = {
    alt: 'でんちの ラベルに かいて ある「LR6」。でんちの なまえで、なかの ざいりょう・かたち・おおきさが わかる',
    box: '0 0 320 170',
    svg: `
      ${hcell(30, 50, 240, 64, 'orange', '')}
      ${T(140, 94, 'LR6', 'tx-b')}
      ${T(150, 150, 'でんちの なまえ', 'tx')}`,
  };

  F['bm-parts'] = {
    alt: 'でんちの なまえは 4つの ぶぶん。ちょくれつの かず、なかの ざいりょうの きごう、かたちの きごう、おおきさの すうじ。LR6 では さいしょの かずは かかない',
    box: '0 0 320 200',
    svg: `
      ${big(40, 50, [{ t: '（1）', x: 0, w: 52, c: 'white' }, { t: 'L', x: 62, w: 52, c: 'pale' }, { t: 'R', x: 124, w: 52, c: 'glass' }, { t: '6', x: 186, w: 52, c: 'pink' }])}
      ${T(66, 116, 'つないだ', 'tx-s')}${T(66, 130, 'かず', 'tx-s')}
      ${T(128, 116, 'ざいりょう', 'tx-s')}
      ${T(190, 116, 'かたち', 'tx-s')}
      ${T(252, 116, 'おおきさ', 'tx-s')}
      <path class="ln thin s-red" d="M42 48l48 44"/>
      ${T(160, 168, 'ひとつの でんちでは（1）は かかない', 'tx-s')}`,
  };

  F['bm-letters'] = {
    alt: 'さいしょの もじは なかの ざいりょう。もじなしは マンガンかんでんち、L は アルカリかんでんち、C は リチウム、S は さんかぎん、P は くうきあえん、H は ニッケルすいそ（じゅうでん）',
    box: '0 0 320 200',
    svg: `
      ${[['なし', 'マンガン', 'green'], ['L', 'アルカリ', 'orange'], ['C', 'リチウム', 'blue'], ['S', 'さんかぎん', 'gray'], ['P', 'くうきあえん', 'pink'], ['H', 'ニッケル', 'purple']].map((r, i) => {
        const x = i % 2 ? 168 : 14, y = 22 + Math.floor(i / 2) * 58;
        return `${R(x, y, 138, 46, 'white', 8)}<rect class="${r[2]}" x="${x + 6}" y="${y + 6}" width="44" height="34" rx="6"/><text class="${r[0] === 'なし' ? 'tx-k' : 'tx-w'}" x="${x + 28}" y="${y + 28}" text-anchor="middle"${r[0] === 'なし' ? ' style="fill:#fff"' : ''}>${r[0]}</text>${T(x + 58, y + 28, r[1], r[1].length > 5 ? 'tx-s' : 'tx', 'start')}`;
      }).join('')}`,
  };

  F['bm-lr6'] = {
    alt: 'おなじ たんさんでも、アルカリかんでんちは LR6、マンガンかんでんちは R6。マンガンには ざいりょうの もじが つかない',
    box: '0 0 320 180',
    svg: `
      ${hcell(20, 34, 196, 44, 'orange', 'LR6')}${T(300, 62, 'アルカリ', 'tx-s', 'end')}
      ${hcell(20, 104, 196, 44, 'green', 'R6')}${T(300, 132, 'マンガン', 'tx-s', 'end')}
      ${T(140, 170, 'おなじ たんさん', 'tx-s')}`,
  };

  F['bm-iec'] = {
    alt: 'こくさいきかくでも、L は あえん・アルカリ・にさんかマンガン。マンガンかんでんちは、もじで あらわす きまりの れいがい',
    box: '0 0 320 180',
    svg: `
      ${R(20, 24, 280, 120, 'white', 10)}
      ${T(160, 48, 'こくさいきかく', 'tx')}
      <rect class="orange" x="40" y="64" width="40" height="32" rx="6"/><text class="tx-w" x="60" y="86" text-anchor="middle">L</text>
      ${T(92, 86, 'あえん・アルカリ・マンガン', 'tx-s', 'start')}
      <rect class="green" x="40" y="104" width="40" height="32" rx="6"/>
      ${T(92, 126, 'マンガンかんでんちは れいがい', 'tx-s', 'start')}
      ${T(160, 168, 'なかみが ちがうと なまえも ちがう', 'tx-s')}`,
  };

  F['bm-shape'] = {
    alt: 'つぎの もじは かたち。R は まるい かたちで、つつがたも ボタンも コインも はいる。F は かくがた・ひらがた',
    box: '0 0 320 200',
    svg: `
      <rect class="glass" x="16" y="16" width="44" height="36" rx="6"/><rect class="ln thin" x="16" y="16" width="44" height="36" rx="6"/>${T(38, 40, 'R', 'tx-b')}
      ${T(70, 40, 'まるい', 'tx', 'start')}
      ${cell(54, 82, 22, 58, 'green')}
      <ellipse class="gray" cx="120" cy="120" rx="22" ry="8"/><rect class="gray" x="98" y="112" width="44" height="8"/><ellipse class="gray" cx="120" cy="112" rx="22" ry="8"/><ellipse class="ln thin" cx="120" cy="112" rx="22" ry="8"/>
      ${T(54, 168, 'つつ', 'tx-s')}${T(120, 168, 'コイン', 'tx-s')}
      <rect class="pale" x="186" y="16" width="44" height="36" rx="6"/><rect class="ln thin" x="186" y="16" width="44" height="36" rx="6"/>${T(208, 40, 'F', 'tx-b')}
      ${T(240, 40, 'かく', 'tx', 'start')}
      <rect class="blue" x="216" y="80" width="56" height="60" rx="4"/><rect class="ln thin" x="216" y="80" width="56" height="60" rx="4"/>
      ${T(244, 168, 'しかく', 'tx-s')}
      <path class="ln thin s-soft" d="M168 70v100"/>`,
  };

  F['bm-numbers'] = {
    alt: 'すうじは おおきさの ばんごう。R1 は たんご、R03 は たんよん、R6 は たんさん、R14 は たんに、R20 は たんいち。すうじの じゅんと おおきさの じゅんは おなじでは ない',
    box: '0 0 320 210',
    svg: `
      <path class="ln thin s-soft" d="M12 150h296"/>
      ${cell(36, 115, 14, 35, 'green')}${T(36, 172, 'R1', 'tx')}${T(36, 190, 'たん5', 'tx-s')}
      ${cell(92, 98, 12, 52, 'green')}${T(92, 172, 'R03', 'tx')}${T(92, 190, 'たん4', 'tx-s')}
      ${cell(148, 91, 17, 59, 'green')}${T(148, 172, 'R6', 'tx')}${T(148, 190, 'たん3', 'tx-s')}
      ${cell(208, 92, 31, 58, 'green')}${T(208, 172, 'R14', 'tx')}${T(208, 190, 'たん2', 'tx-s')}
      ${cell(274, 78, 40, 72, 'green')}${T(274, 172, 'R20', 'tx')}${T(274, 190, 'たん1', 'tx-s')}
      ${T(160, 30, 'R6 は 6ミリでは ない', 'tx')}${T(160, 52, 'いちばん ちいさいのは R1', 'tx-s')}`,
  };

  F['bm-number-table'] = {
    alt: 'R1 は ちょっけい 12ミリ たかさ 30ミリ、R03 は 10.5ミリと 44.5ミリ。R1 の ほうが ふといが みじかい',
    box: '0 0 320 190',
    svg: `
      ${cell(100, 92, 30, 72, 'green')}${T(100, 186, 'R1：12×30.2', 'tx-s')}
      ${cell(220, 58, 26, 106, 'green')}${T(220, 186, 'R03：10.5×44.5', 'tx-s')}
      ${T(100, 70, 'ふとくて みじかい', 'tx-s')}${T(220, 36, 'ほそくて ながい', 'tx-s')}`,
  };

  F['bm-coin'] = {
    alt: 'ボタンでんちの CR2032。CR は リチウム、20 は ちょっけい 20ミリ、32 は たかさ 3.2ミリ',
    box: '0 0 320 200',
    svg: `
      <ellipse class="gray" cx="110" cy="122" rx="70" ry="22"/><rect class="gray" x="40" y="104" width="140" height="18"/><ellipse class="gray" cx="110" cy="104" rx="70" ry="22"/>
      <ellipse class="ln thin" cx="110" cy="104" rx="70" ry="22"/><path class="ln thin" d="M40 104v18M180 104v18"/><path class="ln thin" d="M40 122a70 22 0 0 0 140 0"/>
      ${T(110, 110, 'CR2032', 'tx-k')}
      <path class="ln thin s-red" d="M40 160h140M40 154v12M180 154v12"/>${T(110, 182, 'ちょっけい 20ミリ', 'tx-s')}
      <path class="ln thin s-red" d="M196 104v18M190 104h12M190 122h12"/>${T(208, 118, 'たかさ 3.2ミリ', 'tx-s', 'start')}
      ${big(196, 30, [{ t: 'CR', x: 0, w: 44, c: 'blue' }, { t: '20', x: 48, w: 34, c: 'pink' }, { t: '32', x: 86, w: 34, c: 'pale' }])}`,
  };

  F['bm-coin-volt'] = {
    alt: 'おなじくらいの おおきさでも、CR の リチウムコインでんちは 3ボルト、LR の アルカリボタンでんちは 1.5ボルト。きごうが ちがえば でんあつも ちがう',
    box: '0 0 320 170',
    svg: `
      <circle class="gray" cx="90" cy="80" r="44"/><circle class="ln thin" cx="90" cy="80" r="44"/>${T(90, 86, 'CR', 'tx-b')}
      <circle class="gray" cx="230" cy="80" r="36"/><circle class="ln thin" cx="230" cy="80" r="36"/>${T(230, 86, 'LR', 'tx-b')}
      ${T(90, 150, '3.0V', 'tx-b')}${T(230, 150, '1.5V', 'tx-b')}`,
  };

  F['bm-date'] = {
    alt: 'でんちに かいて ある「06-2032」は しようすいしょうきげん。つき・ねんの じゅんで、2032ねん 6がつの こと。「06-32」と かく ことも ある',
    box: '0 0 320 190',
    svg: `
      ${hcell(30, 34, 240, 54, 'orange', '')}
      <rect class="white" x="60" y="46" width="130" height="30" rx="4"/><rect class="ln thin" x="60" y="46" width="130" height="30" rx="4"/>${T(125, 67, '06-2032', 'tx')}
      ${T(84, 116, 'つき', 'tx-s')}${T(146, 116, 'ねん', 'tx-s')}<path class="ln thin s-soft" d="M84 104v-24M146 104v-24"/>
      ${T(160, 150, '2032ねん 6がつ', 'tx-b')}
      ${T(160, 176, '「06-32」も おなじ', 'tx-s')}`,
  };

  F['bm-date-meaning'] = {
    alt: 'しようすいしょうきげんは、この ひまでに つかいはじめれば ちゃんと うごく という めやす。すぎても つかえない という いみでは ない',
    box: '0 0 320 180',
    svg: `
      <path class="ln thin s-soft" d="M20 90h280"/>
      <circle class="red" cx="200" cy="90" r="8"/>${T(200, 66, 'きげん', 'tx')}
      <rect class="green" x="20" y="100" width="180" height="16" rx="4" opacity=".8"/>${T(110, 140, 'つかいはじめると よい', 'tx-s')}
      <rect class="gray" x="200" y="100" width="100" height="16" rx="4" opacity=".6"/>${T(250, 140, 'つかえない', 'tx-s')}${T(250, 156, 'わけでは ない', 'tx-s')}
      ${cell(40, 30, 16, 40, 'green')}`,
  };

  F['bm-jis'] = {
    alt: 'むかしの ジスには しようすいしょうきげんの きじゅんが あったが、2022ねんに けされた。いまは それぞれの かいしゃが きめて いる',
    box: '0 0 320 190',
    svg: `
      ${R(20, 30, 120, 110, 'white', 8)}${T(80, 56, 'ジス', 'tx')}
      <path class="ln thin" d="M36 74h88M36 92h88M36 110h88"/><path class="ln s-red" d="M32 88l96 8"/>
      ${T(80, 166, '2022ねんに けした', 'tx-s')}
      ${A('M150 85h24')}
      ${R(186, 30, 52, 52, 'white', 8)}${R(250, 30, 52, 52, 'white', 8)}${R(218, 92, 52, 52, 'white', 8)}
      ${T(212, 62, 'A', 'tx')}${T(276, 62, 'B', 'tx')}${T(244, 124, 'C', 'tx')}
      ${T(244, 166, 'かいしゃごとに きめる', 'tx-s')}`,
  };

  F['bm-years'] = {
    alt: 'パナソニックの アルカリかんでんちは 10ねん、マンガンかんでんちの たんいちと たんには 3ねん。しまって いても 1ねんに すこしずつ しぜんに へる',
    box: '0 0 320 190',
    svg: `
      ${T(20, 40, 'アルカリ', 'tx', 'start')}<rect class="orange" x="96" y="26" width="200" height="20" rx="4"/>${T(292, 64, '10ねん', 'tx-s', 'end')}
      ${T(20, 98, 'マンガン', 'tx', 'start')}<rect class="green" x="96" y="84" width="60" height="20" rx="4"/>${T(162, 99, '3ねん', 'tx-s', 'start')}
      <path class="ln thin s-soft" d="M20 128h280"/>
      ${T(160, 156, '1ねんに 3〜5パーセント', 'tx')}${T(160, 176, 'しぜんに へる（あつい ところは もっと）', 'tx-s')}`,
  };

  const arrows3 = (x, y, r = 22) => [0, 120, 240].map(d => `<path class="ln s-green" transform="rotate(${d} ${x} ${y})" d="M${x - r * 0.5} ${y - r * 0.8}a${r} ${r} 0 0 1 ${r * 0.95} ${r * 0.25}"/><path class="green" transform="rotate(${d} ${x} ${y})" d="M${x + r * 0.5} ${y - r * 0.6}l-1 -9l9 6Z"/>`).join('');
  F['bm-recycle'] = {
    alt: 'じゅうでんできる ちいさな でんちには、やじるしが まわる リサイクルマークが ついて いる。かいしゅうの めじるし',
    box: '0 0 320 190',
    svg: `
      ${cell(90, 40, 40, 100, 'blue')}
      ${arrows3(90, 92, 14)}
      ${T(90, 170, 'じゅうでんちに ある', 'tx-s')}
      ${arrows3(230, 90, 34)}
      ${T(230, 170, 'リサイクルマーク', 'tx')}`,
  };

  F['bm-trash'] = {
    alt: 'かんでんちには リサイクルマークが ない。つかいおわった かんでんちは、ほとんどが しちょうそんに あつめられる。だしかたは まちの きまりに したがう',
    box: '0 0 320 190',
    svg: `
      ${cell(70, 40, 40, 100, 'green')}${T(70, 170, 'かんでんち', 'tx-s')}
      ${A('M110 92h40')}
      <path class="gray" d="M176 60h80l-8 100h-64Z"/><path class="ln thin" d="M176 60h80l-8 100h-64Z"/><rect class="gray" x="170" y="48" width="92" height="12" rx="3"/><rect class="ln thin" x="170" y="48" width="92" height="12" rx="3"/>
      ${T(216, 112, 'まちで', 'tx-k')}${T(216, 128, 'あつめる', 'tx-k')}
      ${T(216, 182, 'まちの きまりで だす', 'tx-s')}`,
  };

  F['bm-look'] = {
    alt: 'うりばで アルカリと マンガンの たんさんの パッケージを ならべ、LR6 と R6 の もじを さがす。たんよんなら なんと かいて あるか よそうする。しようすいしょうきげんも くらべる',
    box: '0 0 320 210',
    svg: `
      ${pack(24, 20, 124, 150, 'アルカリ', '')}${hcell(40, 66, 84, 26, 'orange', 'LR6')}
      <rect class="white" x="44" y="112" width="84" height="22" rx="4"/><rect class="ln thin" x="44" y="112" width="84" height="22" rx="4"/>${T(86, 128, '03-2034', 'tx-s')}
      ${pack(172, 20, 124, 150, 'マンガン', '')}${hcell(188, 66, 84, 26, 'green', 'R6')}
      <rect class="white" x="192" y="112" width="84" height="22" rx="4"/><rect class="ln thin" x="192" y="112" width="84" height="22" rx="4"/>${T(234, 128, '？？-？？', 'tx-s')}
      <rect x="34" y="60" width="104" height="38" rx="8" style="fill:none;stroke:#c9634e;stroke-width:2"/><rect x="182" y="60" width="104" height="38" rx="8" style="fill:none;stroke:#c9634e;stroke-width:2"/>
      ${T(160, 196, 'たんよんなら なんて かいて ある？', 'tx')}`,
  };
})();
