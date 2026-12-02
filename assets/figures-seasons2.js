// きせつ の つづき：むかしの ひとは どうやって とうじを みつけた？（trivia/seasons-history.md）と、
// 「なつ」「ふゆ」「きせつ」の ことば（trivia/seasons-words.md）の え。
// いろの やくそく：なつ＝あか、ふゆ＝あお、ひかり＝きいろ、かげ＝はいいろ、むかしの どうぐ＝ちゃいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const SH = window.AHA_SHADOW;
  if (!SH) return;
  const { T, A, sun, ground, kid } = SH;
  const LY = '#e5b844', SUM = '#c9634e', WIN = '#6a98bd', WOOD = '#b0835a', SHC = '#4f565b', GRN = '#2e8a63';
  const f1 = n => (+n).toFixed(1);
  const rad = d => (d * Math.PI) / 180;
  const divider = (x = 160) => `<path d="M${x} 14V186" style="stroke:#c8c2b4;stroke-width:1.5;stroke-dasharray:3 5"/>`;
  const noSun = (x, y) => `${sun(x, y, 9)}<circle cx="${x}" cy="${y}" r="20" style="fill:none;stroke:${SUM};stroke-width:3"/><path d="M${x - 14} ${y - 14}l28 28" style="stroke:${SUM};stroke-width:3;stroke-linecap:round"/>`;
  // たてた ぼう（ひょう）。あしもと x,gy、たかさ h
  const pole = (x, gy, h, w = 6) => `<rect x="${f1(x - w / 2)}" y="${f1(gy - h)}" width="${w}" height="${f1(h)}" rx="1.5" style="fill:${WOOD}"/><rect class="ln thin" x="${f1(x - w / 2)}" y="${f1(gy - h)}" width="${w}" height="${f1(h)}" rx="1.5"/>`;
  // じめんの めもり（けい）
  const scale = (x0, x1, gy, n = 10) => `<rect x="${x0}" y="${gy}" width="${x1 - x0}" height="8" rx="2" style="fill:#d8c8a4"/>${Array.from({ length: n + 1 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `<path d="M${f1(x)} ${gy}v${i % 5 ? 4 : 8}" style="stroke:#6b5a3a;stroke-width:1.2"/>`; }).join('')}`;
  // かげ（じめんの うえの はいいろの おび）
  const shadowBar = (x, gy, len, o = 0.6) => `<rect x="${f1(x)}" y="${gy - 3}" width="${f1(len)}" height="6" rx="3" style="fill:${SHC};opacity:${o}"/>`;
  // おひるの かげの ながさ（ぼうの たかさ h、たいようの たかさ alt）
  const shLen = (h, alt) => h / Math.tan(rad(alt));
  // ほん・まきもの
  const book = (x, y, w, h, label, cls = 'pale') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><path class="ln thin" d="M${x + 8} ${y}V${y + h}"/>${label ? T(x + w / 2 + 4, y + h / 2 + 5, label, 'tx-k') : ''}`;
  // こよみ（カレンダー）の 1まい
  const calPage = (x, y, w, h, top, big, cls = 'red') => `<rect class="white" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/><rect class="${cls}" x="${x}" y="${y}" width="${w}" height="20" rx="4"/><rect class="${cls}" x="${x}" y="${y + 12}" width="${w}" height="8"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>${T(x + w / 2, y + 15, top, 'tx-k')}${T(x + w / 2, y + h / 2 + 18, big, 'tx-b')}`;
  // ひと（はかる ひと）
  const person = (x, y, s = 1, cls = 'brown') => `<g transform="translate(${x} ${y}) scale(${s})">
    <path class="ln thin" d="M-4 -12v12M4 -12v12M-9 -28l-8 10M9 -28l8 10"/>
    <path class="${cls}" d="M-10 -30h20l3 18h-26Z"/><path class="ln thin" d="M-10 -30h20l3 18h-26Z"/>
    <circle class="pale" cx="0" cy="-40" r="9"/><circle class="ln thin" cx="0" cy="-40" r="9"/></g>`;
  const box = '0 0 320 200';

  // ================= れきし：かげの ながさで とうじを みつける =================
  F['seasons-history'] = {
    alt: 'まっすぐ たてた ぼうの おひるの かげを まいにち はかる。かげが いちばん ながく なる ひが とうじ',
    box,
    svg: `${ground(150)}
      ${sun(54, 104, 12)}
      ${pole(150, 150, 96)}
      ${scale(150, 300, 150)}
      ${shadowBar(150, 150, 146)}
      ${person(118, 150, 1)}
      ${T(226, 140, 'おひるの かげ', 'tx-s')}
      ${T(160, 186, 'かげが いちばん ながい ひ ＝ とうじ', 'tx')}`,
  };

  F['szh-gnomon'] = {
    alt: 'けいひょうは、まっすぐ たてた ぼう（ひょう）と、じめんの めもりで、おひるの かげの ながさを はかる どうぐ',
    box,
    svg: `${ground(150)}
      ${sun(60, 60, 12)}
      <path d="M72 70L150 54" style="stroke:${LY};stroke-width:2;stroke-dasharray:4 4"/>
      ${pole(150, 150, 96)}
      ${scale(150, 300, 150)}
      ${shadowBar(150, 150, 120)}
      ${T(178, 60, 'ぼう（ひょう）', 'tx', 'start')}${A('M176 64H160')}
      ${T(226, 186, 'めもりで かげを はかる', 'tx-s')}
      ${T(60, 100, 'おひる', 'tx-s')}`,
  };

  {
    const h = 70;
    const s = shLen(h, 77.8), w = shLen(h, 30.9);
    F['szh-longest'] = {
      alt: 'おなじ ぼうでも、おひるの かげは なつ（げし）が いちばん みじかく、ふゆ（とうじ）が いちばん ながい',
      box,
      svg: `${ground(150, 8, 106)}${ground(150, 114, 312)}
        ${sun(36, 44, 10)}${pole(60, 150, h, 5)}${shadowBar(60, 150, s)}
        ${sun(132, 112, 10)}${pole(162, 150, h, 5)}${shadowBar(162, 150, w)}
        ${T(84, 34, 'げし', 'tx')}${T(230, 34, 'とうじ', 'tx')}
        ${T(56, 176, 'いちばん みじかい', 'tx-s')}${T(214, 176, 'いちばん ながい', 'tx-s')}
        ${divider(110)}`,
    };
  }

  F['szh-8shaku'] = {
    alt: 'ふつうは 8しゃく（やく 2.4メートル）の ぼうを つかった。じゅじれきでは 40しゃくの おおきな ぼう',
    box,
    svg: `${ground(170)}
      ${pole(70, 170, 30, 5)}${T(70, 190, '8しゃく', 'tx-s')}
      ${pole(170, 170, 150, 8)}${T(170, 190, '40しゃく', 'tx-s')}
      ${kid(110, 170, 0.5, 'yellow')}
      ${T(250, 70, 'ぼうが たかいと', 'tx-s')}${T(250, 88, 'かげも ながく', 'tx-s')}${T(250, 106, 'なる', 'tx-s')}`,
  };

  F['szh-08mm'] = {
    alt: '8しゃくの ぼうでも、とうじの まえの ひと とうじの ひの かげの ながさの ちがいは やく 0.8ミリメートル',
    box,
    svg: `${ground(140)}
      ${scale(30, 290, 140, 20)}
      ${shadowBar(30, 140, 236, 0.45)}${shadowBar(30, 128, 238, 0.7)}
      ${T(30, 120, '12がつ 21にち', 'tx-s', 'start')}${T(30, 166, '12がつ 22にち', 'tx-s', 'start')}
      <circle cx="267" cy="134" r="22" style="fill:none;stroke:${SUM};stroke-width:2"/>
      ${T(267, 96, 'ちがいは', 'tx-s')}${T(267, 186, 'やく 0.8ミリ', 'tx')}`,
  };

  F['szh-keifu'] = {
    alt: 'けいふは、どうの いたに ちいさな あなを あけた どうぐ。ぼやけた かげの さきを、くっきりした ひかりの てんで はかる',
    box,
    svg: `${ground(160)}
      ${sun(40, 40, 10)}
      <path d="M50 50L180 128" style="stroke:${LY};stroke-width:2"/>
      <rect x="168" y="100" width="24" height="40" rx="2" style="fill:${WOOD}" transform="rotate(-30 180 120)"/>
      <rect class="ln thin" x="168" y="100" width="24" height="40" rx="2" transform="rotate(-30 180 120)"/>
      <circle cx="180" cy="120" r="3" style="fill:#fff;stroke:#2a2924;stroke-width:1"/>
      <path d="M180 120L210 160" style="stroke:${LY};stroke-width:2"/>
      <circle cx="210" cy="160" r="5" style="fill:${LY}"/>
      ${T(232, 96, 'ちいさな あな', 'tx-s', 'start')}${A('M230 100L190 116')}
      ${T(236, 178, 'ひかりの てん', 'tx-s', 'start')}`,
  };

  F['szh-senmyo'] = {
    alt: 'にっぽんは 862ねんから、ちゅうごくの せんみょうれきを もとに こよみを つくりつづけた。800ねんいじょう おなじ やりかた',
    box,
    svg: `<path class="ln thin s-soft" d="M30 110H290"/>
      <rect x="40" y="96" width="230" height="28" rx="6" style="fill:#e8d6bc"/>
      ${T(155, 115, 'せんみょうれき', 'tx-k')}
      ${T(40, 150, '862ねん', 'tx-s')}${T(270, 150, '1684ねん', 'tx-s')}
      ${T(155, 70, '800ねんいじょう おなじ こよみの けいさん', 'tx')}`,
  };

  F['szh-eclipse'] = {
    alt: '1675ねんの にっしょく。じゅじれきでは「おこらない」、せんみょうれきでは「おこる」。ほんとうに おこった',
    box,
    svg: `<circle cx="160" cy="80" r="34" class="yellow"/><circle cx="178" cy="72" r="30" class="coal"/>
      ${T(160, 140, '1675ねんの にっしょく', 'tx')}
      ${T(70, 172, 'じゅじれき：なし', 'tx-s')}${T(250, 172, 'せんみょうれき：あり', 'tx-s')}
      ${T(160, 192, '→ ほんとうに おこった', 'tx-s')}`,
  };

  {
    const h1 = 12, h2 = 120;
    F['szh-8sun-8shaku'] = {
      alt: 'しぶかわはるみは さいしょ 8すん（やく 24センチ）の ぼうで はかって いた。8しゃくの ぼうは その 10ばいの たかさ',
      box,
      svg: `${ground(160)}
        ${pole(70, 160, h1, 4)}${shadowBar(70, 160, 13)}
        ${pole(170, 160, h2, 7)}${shadowBar(170, 160, 130)}
        ${T(78, 184, '8すん', 'tx')}${T(230, 184, '8しゃく（10ばい）', 'tx')}
        ${T(70, 130, 'やく 24センチ', 'tx-s')}${T(240, 60, 'やく 2.4メートル', 'tx-s')}`,
    };
  }

  F['szh-umekoji'] = {
    alt: '1684ねんから 1686ねん、きょうとの うめこうじで、とうじの まえと あとの なんじゅうにちも、おひるの かげを はかりつづけた',
    box,
    svg: `${ground(150)}
      ${pole(110, 150, 90)}${scale(110, 280, 150)}${shadowBar(110, 150, 150)}
      ${person(80, 150, 1)}${person(300, 150, 0.9, 'blue')}
      ${calPage(170, 20, 50, 56, '12がつ', 'とうじ', 'blue')}
      ${T(100, 30, 'まえも', 'tx-s')}${T(260, 30, 'あとも', 'tx-s')}
      ${T(160, 186, 'なんじゅうにちも まいにち はかる', 'tx')}`,
  };

  F['szh-jokyo'] = {
    alt: '1684ねん、はるみの こよみは「じょうきょうれき」と なまえが つき、1685ねんから つかわれた。にっぽんじんが はじめて つくった こよみの けいさん',
    box,
    svg: `${book(110, 40, 100, 120, '', 'pale')}
      ${T(164, 92, 'じょうきょう', 'tx-k')}${T(164, 112, 'れき', 'tx-k')}
      ${T(62, 182, '1684ねん なまえ', 'tx-s')}${T(250, 182, '1685ねん つかいはじめ', 'tx-s')}`,
  };

  F['szh-2jo'] = {
    alt: '18せいきの おわり、ばくふの てんもんだいには たかさ 2じょう（やく 6メートル）の ぼうが たてられ、ばくまつまで つかわれた',
    box,
    svg: `${ground(176)}
      ${pole(110, 176, 150, 9)}${scale(110, 300, 176)}
      ${kid(70, 176, 0.6, 'yellow')}
      ${T(200, 60, '2じょう', 'tx-b')}${T(200, 84, 'やく 6メートル', 'tx-s')}
      ${T(70, 196, 'ひと', 'tx-s')}`,
  };

  F['szh-meiji'] = {
    alt: '1872ねん（めいじ5ねん）、12がつ3にちを めいじ6ねんの 1がつ1にちに した。たいようれきに かわった',
    box,
    svg: `${calPage(40, 50, 90, 100, 'めいじ5ねん', '12/3', 'gray')}
      ${calPage(190, 50, 90, 100, 'めいじ6ねん', '1/1', 'red')}
      ${A('M140 100H180')}
      ${T(160, 186, 'つぎの ひが、あたらしい としの はじめ', 'tx-s')}`,
  };

  F['szh-pay'] = {
    alt: 'たいようれきに すると うるうづきが なくなり、2かしかない 12がつも きゅうりょうを はらわず、2かげつぶんを せつやくした',
    box,
    svg: `${calPage(30, 40, 80, 96, 'うるうづき', 'なし', 'gray')}
      ${calPage(130, 40, 80, 96, '12がつ', '2か', 'gray')}
      <circle cx="262" cy="88" r="28" class="yellow"/><circle class="ln thin" cx="262" cy="88" r="28"/>${T(262, 94, 'おかね', 'tx-k')}
      ${T(160, 172, 'きゅうりょう 2かげつぶんを せつやく', 'tx')}`,
  };

  F['szh-today'] = {
    alt: 'いまは かげではなく けいさんで、2026ねんの とうじは 12がつ22にち 5じ50ぷん、と ふんまで きまって いる',
    box,
    svg: `${calPage(40, 40, 100, 110, '2026ねん 12がつ', '22', 'blue')}
      <circle cx="226" cy="95" r="44" class="white"/><circle class="ln" cx="226" cy="95" r="44"/>
      <path d="M226 95L${f1(226 + Math.cos(rad(5.833 * 30 - 90)) * 22)} ${f1(95 + Math.sin(rad(5.833 * 30 - 90)) * 22)}" style="stroke:#2a2924;stroke-width:2.6;stroke-linecap:round"/>
      <path d="M226 95L${f1(226 + Math.cos(rad(50 * 6 - 90)) * 33)} ${f1(95 + Math.sin(rad(50 * 6 - 90)) * 33)}" style="stroke:#2a2924;stroke-width:1.6;stroke-linecap:round"/>
      ${T(226, 166, '5じ 50ぷん', 'tx')}
      ${T(90, 176, 'とうじ', 'tx')}`,
  };

  F['szh-timeline'] = (window.AHA_TIMELINE || (() => ({ svg: '' })))([
        { y: '862', t: 'ちゅうごくの せんみょうれきを', t2: 'つかいはじめる', c: 'gray' },
        { y: '1675', t: 'にっしょくの よそうが はずれる', c: 'gray' },
        { y: '1684', t: 'はるみ、8しゃくの ぼうで', t2: 'とうじの かげを はかる', c: 'brown' },
        { y: '1685', t: 'じょうきょうれきを', t2: 'つかいはじめる', c: 'brown' },
        { y: '1700ねんだい', t: 'たかさ 2じょうの ぼう', c: 'brown' },
        { y: '1873', t: 'たいようれきに かわる', c: 'red' },
        { y: 'いま', t: 'けいさんで ふんまで わかる', c: 'blue' },
      ], 'とうじを みつける れきし。862ねん せんみょうれき、1675ねん にっしょくの よそうが はずれる、1684ねん はるみが 8しゃくの ぼうで はかる、1685ねん じょうきょうれき、1700ねんだいの おわりに 2じょうの ぼう、1873ねん たいようれき、いまは けいさん');

  F['szh-people'] = (window.AHA_TIMELINE || (() => ({ svg: '' })))([
        { y: 'むかし', t: 'ふつうは 8しゃくの ぼう', c: 'gray' },
        { y: 'むかし', t: 'じゅじれき：40しゃくの ぼう', c: 'gray' },
        { y: '1684', t: 'しぶかわはるみ：', t2: 'きょうとで なんじゅうにちも はかる', c: 'brown' },
        { y: '1700ねんだい', t: 'ばくふの てんもんかた：', t2: '2じょうの ぼう', c: 'brown' },
        { y: '1872', t: 'めいじの せいふ：たいようれき', c: 'red' },
        { y: 'いま', t: 'こくりつてんもんだい：けいさん', c: 'blue' },
      ], 'すこしずつ いまの かたちに した ひとたち。ふつうは 8しゃくの ぼう、ちゅうごくの じゅじれきの 40しゃくの ぼう、しぶかわはるみ、ばくふの てんもんかた、めいじの せいふ、こくりつてんもんだい');

  F['szh-look'] = {
    alt: 'こうていや こうえんで、おなじ ぼうの おひるの かげが、タイルの なんまいめまで とどくか かぞえ、つきごとに くらべる。おひさまは みない',
    box,
    svg: `${ground(150)}
      ${Array.from({ length: 9 }, (_, i) => `<rect x="${110 + i * 22}" y="150" width="22" height="30" style="fill:none;stroke:#b9ab8c;stroke-width:1.2"/>`).join('')}
      ${pole(110, 150, 80)}
      ${shadowBar(110, 150, 74, 0.35)}${shadowBar(110, 158, 150, 0.6)}
      ${T(150, 132, '11がつ', 'tx-s')}${T(260, 132, '12がつ', 'tx-s')}
      ${A('M186 196H256')}
      ${noSun(48, 50)}${T(48, 86, 'みない', 'tx-s')}
      ${T(60, 140, 'なんまいめ？', 'tx-s')}`,
  };

  // ================= ことば =================
  F['seasons-words'] = {
    alt: '「なつ」と「ふゆ」は、まんようしゅうの ころから ある ことば。「きせつ」「しき」は あとから つかわれた',
    box,
    svg: `<rect class="red" x="30" y="40" width="110" height="80" rx="10"/>${T(85, 92, 'なつ', 'tx-w')}
      <rect class="blue" x="180" y="40" width="110" height="80" rx="10"/>${T(235, 92, 'ふゆ', 'tx-w')}
      ${T(160, 160, 'いつから ある ことば？', 'tx')}`,
  };

  F['szw-hiyu'] = {
    alt: '「ふゆ」は「ひゆ（ひえる）」が かわった ことば、と いわれて いる',
    box,
    svg: `<rect class="glass" x="30" y="50" width="100" height="70" rx="10"/><rect class="ln thin" x="30" y="50" width="100" height="70" rx="10"/>${T(80, 92, 'ひゆ', 'tx-b')}
      ${A('M140 85H180')}
      <rect class="blue" x="190" y="50" width="100" height="70" rx="10"/>${T(240, 92, 'ふゆ', 'tx-w')}
      ${T(80, 146, '（ひえる）', 'tx-s')}
      ${T(160, 180, '…と いわれて いる', 'tx-s')}`,
  };

  F['szw-fuyu-many'] = {
    alt: 'ふゆの もとの ことばには、ひゆ（ひえる）、ふるう、ふゆ（ふえる）など、いくつもの せつが ある',
    box,
    svg: `<rect class="blue" x="120" y="20" width="80" height="44" rx="8"/>${T(160, 48, 'ふゆ', 'tx-w')}
      ${['ひゆ（ひえる）', 'ふるう', 'ふゆ（ふえる）'].map((s, i) => `<rect class="white" x="${14 + i * 102}" y="120" width="94" height="40" rx="8"/><rect class="ln thin" x="${14 + i * 102}" y="120" width="94" height="40" rx="8"/>${T(61 + i * 102, 145, s, 'tx-s')}<path class="ln thin s-soft" d="M${61 + i * 102} 120L160 66"/>`).join('')}
      ${T(160, 186, 'せつが いくつも ある', 'tx-s')}`,
  };

  F['szw-natsu'] = {
    alt: '「なつ」も、「あつ（あつい）」「なる（みのる）」「ねつ」など、いくつもの せつが ある',
    box,
    svg: `<rect class="red" x="120" y="20" width="80" height="44" rx="8"/>${T(160, 48, 'なつ', 'tx-w')}
      ${['あつ（あつい）', 'なる（みのる）', 'ねつ'].map((s, i) => `<rect class="white" x="${14 + i * 102}" y="120" width="94" height="40" rx="8"/><rect class="ln thin" x="${14 + i * 102}" y="120" width="94" height="40" rx="8"/>${T(61 + i * 102, 145, s, 'tx-s')}<path class="ln thin s-soft" d="M${61 + i * 102} 120L160 66"/>`).join('')}
      ${T(160, 186, 'こちらも せつが いくつも', 'tx-s')}`,
  };

  F['szw-tateyama'] = {
    alt: 'まんようしゅうの うた。たかい たてやまには、ふゆも なつも なく ゆきが ふりつもって いる、と うたう。「ふゆ」「なつ」を かんじの おとを かりて かいた',
    box,
    svg: `<path class="white" d="M30 160L120 40L170 100L210 60L300 160Z"/><path class="ln" d="M30 160L120 40L170 100L210 60L300 160Z"/>
      <path class="glass" d="M98 70L120 40L142 70L130 64L120 74L110 64Z"/>
      ${T(160, 186, 'ふゆ なつと わくことも なく', 'tx')}
      <rect class="pale" x="226" y="14" width="80" height="44" rx="6"/><rect class="ln thin" x="226" y="14" width="80" height="44" rx="6"/>
      ${T(266, 34, '布由 ＝ ふゆ', 'tx-k')}${T(266, 52, '奈都 ＝ なつ', 'tx-k')}`,
  };

  F['szw-inyo'] = {
    alt: 'にほんしょき（720ねん）には、「陰」に「ふゆ」、「陽」に「なつ」と よみが ついた ところが ある',
    box,
    svg: `${book(70, 30, 180, 120, '', 'pale')}
      ${T(140, 80, '陰', 'tx-b')}${T(140, 104, 'ふゆ', 'tx-s')}
      ${T(200, 80, '陽', 'tx-b')}${T(200, 104, 'なつ', 'tx-s')}
      ${T(160, 182, 'にほんしょき（720ねん）', 'tx')}`,
  };

  F['szw-shiki'] = {
    alt: '「しき（四季）」は、はる・なつ・あき・ふゆの 4つの きせつ。げんじものがたりにも でて くる',
    box,
    svg: `${['はる', 'なつ', 'あき', 'ふゆ'].map((s, i) => `<rect class="${['pink', 'red', 'orange', 'blue'][i]}" x="${20 + i * 72}" y="50" width="64" height="64" rx="10"/>${T(52 + i * 72, 88, s, 'tx-k')}`).join('')}
      ${T(160, 152, 'しき ＝ 4つの きせつ', 'tx')}
      ${T(160, 178, 'げんじものがたりにも でて くる', 'tx-s')}`,
  };

  F['szw-kisetsu'] = {
    alt: '「きせつ」は、いちねんを てんきの うつりかわりで わけた もの。1160ねんごろの かんしに つかわれた れいが ある',
    box,
    svg: `<path class="ln thin s-soft" d="M20 100H300"/>
      ${['pink', 'red', 'orange', 'blue'].map((c, i) => `<rect class="${c}" x="${20 + i * 70}" y="86" width="70" height="28"/>`).join('')}
      <rect class="ln thin" x="20" y="86" width="280" height="28"/>
      ${T(160, 60, 'てんきの うつりかわりで わける', 'tx')}
      ${T(160, 150, 'ほんちょうむだいし（1160ねんごろ）', 'tx-s')}
      ${T(160, 172, '「季節光陰…」', 'tx-s')}`,
  };

  F['szw-season-meaning'] = {
    alt: '「きせつ」は のちに、なにかが さかんに なる じき（シーズン）や、はいくの きご の いみにも つかわれた',
    box,
    svg: `<rect class="white" x="20" y="40" width="130" height="90" rx="10"/><rect class="ln thin" x="20" y="40" width="130" height="90" rx="10"/>
      ${T(85, 80, 'さかんな じき', 'tx')}${T(85, 104, '（シーズン）', 'tx-s')}
      <rect class="white" x="170" y="40" width="130" height="90" rx="10"/><rect class="ln thin" x="170" y="40" width="130" height="90" rx="10"/>
      ${T(235, 80, 'はいくの', 'tx')}${T(235, 104, 'きご', 'tx')}
      ${T(160, 170, 'いみが ひろがった', 'tx-s')}`,
  };

  F['szw-old-new'] = {
    alt: 'いまの なつは 6がつから 8がつ。むかしの こよみ（きゅうれき）では 4がつから 6がつが なつ',
    box,
    svg: `${Array.from({ length: 12 }, (_, i) => `<rect x="${16 + i * 24}" y="60" width="22" height="26" rx="3" style="fill:${i >= 5 && i <= 7 ? SUM : '#efe6d2'}"/>${T(27 + i * 24, 78, String(i + 1), 'tx-k')}`).join('')}
      ${T(160, 46, 'いま：6〜8がつ', 'tx')}
      ${Array.from({ length: 12 }, (_, i) => `<rect x="${16 + i * 24}" y="130" width="22" height="26" rx="3" style="fill:${i >= 3 && i <= 5 ? '#e09d62' : '#efe6d2'}"/>${T(27 + i * 24, 148, String(i + 1), 'tx-k')}`).join('')}
      ${T(160, 118, 'きゅうれき：4〜6がつ', 'tx')}
      ${T(160, 182, '（きゅうれきの つきは、いまの つきと ずれる）', 'tx-s')}`,
  };

  F['szw-look'] = {
    alt: 'ふゆの あさ「てが ひえる」と こえに だして、「ひゆ」と「ふゆ」の おとを くらべて みる',
    box,
    svg: `${kid(90, 170, 1.4, 'blue', true)}
      <rect class="white" x="140" y="40" width="160" height="60" rx="14"/><rect class="ln thin" x="140" y="40" width="160" height="60" rx="14"/>
      <path class="white" d="M150 96L128 112L168 98Z"/>
      ${T(220, 76, 'て が ひえる', 'tx-b')}
      ${T(220, 140, 'ひゆ ・ ふゆ', 'tx')}${T(220, 162, 'おとを くらべる', 'tx-s')}`,
  };
})();
