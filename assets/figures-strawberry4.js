// いちご（4）: れきし（trivia/strawberry-history.md）。ねんぴょう → ローマ → ルーヴル → もりの いちご 2しゅるい → バージニア → フレジエ → ふねの たび
// → めかぶ → ブレスト → ぐうぜんの かけあわせ → デュシェーヌ → パイナップル → スパイの はなし → ひとの ひょう → ながさき → めいじ → ふくば → ごえん
// → いしがき → とちぎ 1968 → ビニール → ひんしゅ → みてみよう。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const S = window.AHA_STRAWBERRY || {};
  const none = () => '';
  const T = S.T || ((x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`);
  const C = S.C || { red: '#c9634e', redD: '#9e4434', ach: '#e5b844', achD: '#a8842a', leaf: '#2e8a63', green: '#cfe4b5', embD: '#5f9a55', paper: '#faf6ec', pollen: '#e09d62', soil: '#e6d3b3', soilD: '#c9a77e', petalD: '#c9c3b2', sig: '#8f83bf' };
  const panel = S.panel || ((x, y, w, h, fill, o = 0.6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill}" opacity="${o}"/>`);
  const arrow = S.arrow || none, cross = S.cross || none, ring = S.ring || none, eye = S.eye || none;
  const berry = S.berry || none, flower = S.flower || none, ground = S.ground || none, plant = S.plant || none, pollenDot = S.pollenDot || none;
  const TL = window.AHA_TIMELINE || (() => ({ svg: '' }));
  const f1 = n => (+n).toFixed(1);
  const SEA = '#cde2e8', LAND = '#e8dcc0', LANDD = '#c9b48a';
  const bg = (h = 190) => panel(4, 4, 312, h - 8, C.paper, 0.9);
  const person = (x, g, col = '#6a98bd', h = 40) => {
    const s = h / 40;
    return `<g transform="translate(${x} ${g}) scale(${f1(s)})"><circle cx="0" cy="-34" r="6" style="fill:#f2d2b6;stroke:#9b7d63;stroke-width:1"/><path d="M-7 -27h14l2 15h-3l-1 12h-4l-1 -9l-1 9h-4l-1 -12h-3z" style="fill:${col};stroke:#4b4a42;stroke-width:0.8"/></g>`;
  };
  const book = (x, y, w, h, col = '#b0835a', label = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="fill:${col};stroke:#7d5a3a;stroke-width:1.2"/><rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" rx="2" style="fill:none;stroke:#f0e2b0;stroke-width:1"/>${label ? T(x + w / 2, y + h / 2 + 4, label, 'tx-k') : ''}`;
  const small = (x, y, s = 6) => `<ellipse cx="${x}" cy="${y}" rx="${s * 0.8}" ry="${s}" style="fill:${C.red};stroke:${C.redD};stroke-width:0.8"/><path d="M${x - s * 0.6} ${y - s * 0.8}h${s * 1.2}" style="stroke:${C.leaf};stroke-width:2"/>`;
  const ship = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-34 0h68l-10 14h-48z" style="fill:#b0835a;stroke:#7d5a3a;stroke-width:1.2"/><path d="M0 0v-44" style="stroke:#7d5a3a;stroke-width:2"/><path d="M2 -42l24 18h-24zM-2 -40l-20 26h20z" style="fill:#fff;stroke:#9fb4be;stroke-width:1"/></g>`;
  const pot = (x, g, s = 1) => `<g transform="translate(${x} ${g}) scale(${s})"><path d="M-12 0h24l-3 16h-18z" style="fill:#c9634e;stroke:#9e4434;stroke-width:1"/><path d="M0 0q-2 -10 -8 -14M0 0q2 -12 8 -14M0 0v-16" style="fill:none;stroke:${C.leaf};stroke-width:1.8"/><ellipse cx="-9" cy="-15" rx="5" ry="3" style="fill:${C.leaf}"/><ellipse cx="9" cy="-15" rx="5" ry="3" style="fill:${C.leaf}"/><ellipse cx="0" cy="-18" rx="4" ry="5" style="fill:${C.leaf}"/></g>`;
  const pineapple = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="10" rx="18" ry="26" style="fill:#e5b844;stroke:#a8842a;stroke-width:1.2"/><path d="M-14 -4l28 24M14 -4l-28 24M-16 10l26 22M16 10l-26 22" style="stroke:#a8842a;stroke-width:1"/><path d="M0 -16l-10 -22M0 -16l0 -26M0 -16l10 -22M0 -16l-16 -12M0 -16l16 -12" style="stroke:${C.leaf};stroke-width:3;stroke-linecap:round"/></g>`;
  const tunnel = (x, g, w) => `<path d="M${x} ${g}Q${x + w / 2} ${g - w * 0.55} ${x + w} ${g}" style="fill:#e3eef5;stroke:#9fb4be;stroke-width:1.6" opacity="0.85"/>`;

  F['strawberry-history'] = TL([
    { y: 'ローマ', t: 'もりの いちごを たべる' },
    { y: '1368', t: 'ルーヴルの にわに 1200かぶ' },
    { y: '1714', t: 'フレジエが チリから 5かぶ', c: 'red' },
    { y: '1766', t: 'デュシェーヌが かけあわせを みぬく', c: 'red' },
    { y: '1830ねんだい', t: 'オランダの ふねで にっぽんへ' },
    { y: '1900ごろ', t: 'はじめての ひんしゅ「ふくば」', c: 'green' },
    { y: '1901', t: 'くのうの いしがき いちご' },
    { y: '1960ごろ', t: 'ビニールで はやく そだてる', c: 'blue' },
    { y: '1996', t: '「とちおとめ」が とうろく', c: 'blue' },
  ], 'いちごの れきしの ねんぴょう。ローマの もりの いちご、1368ねん ルーヴル、1714ねん フレジエ、1766ねん デュシェーヌ、1830ねんごろ にっぽんへ、1900ねんごろ ふくば、1901ねん いしがき いちご、1960ねんごろ ビニール、1996ねん とちおとめ');

  F['sbh-rome'] = {
    alt: 'こだい ローマの しじんや はくぶつがくしゃが、もりの ちいさな いちご（フラガ）を ほんの すこし かきのこした',
    box: '0 0 320 190',
    svg: `${bg(190)}
      <rect x="30" y="40" width="120" height="96" rx="4" style="fill:#f0e2b0;stroke:#b0835a;stroke-width:1.4"/>
      ${[0, 1, 2, 3, 4].map(i => `<path d="M42 ${58 + i * 14}h${i === 2 ? 50 : 96}" style="stroke:#b0835a;stroke-width:2;stroke-linecap:round"/>`).join('')}
      ${T(118, 92, 'フラガ', 'tx-k')}
      ${ground(176, 140, 120, 20)}
      ${[0, 1, 2, 3].map(i => small(196 + i * 22, 132 - (i % 2) * 8, 6)).join('')}
      ${T(230, 104, 'もりの いちご', 'tx-s')}
      ${T(90, 160, 'ローマの ほん', 'tx-s')}
      ${T(160, 184, 'すこし かかれた だけ', 'tx-s')}`,
  };

  F['sbh-louvre'] = {
    alt: '1368ねん、フランスの おうさまの にわしが、パリの ルーヴルの にわに もりの いちごを 1200かぶ うえた',
    box: '0 0 320 190',
    svg: `${bg(190)}
      <path d="M40 80h240v-10l-20 -16h-200l-20 16z" style="fill:#e8dcc0;stroke:#b0835a;stroke-width:1.4"/>
      <rect x="40" y="80" width="240" height="40" style="fill:#f4ecd8;stroke:#b0835a;stroke-width:1.4"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${56 + i * 32}" y="88" width="12" height="22" rx="5" style="fill:#9fb4be"/>`).join('')}
      ${ground(20, 130, 280, 34)}
      ${Array.from({ length: 30 }, (_, i) => `<circle cx="${32 + (i % 15) * 18}" cy="${140 + Math.floor(i / 15) * 12}" r="4" style="fill:${C.leaf}"/>`).join('')}
      ${T(160, 184, '1368ねん ルーヴルに 1200かぶ', 'tx-s')}`,
  };

  F['sbh-wild'] = {
    alt: '1500ねんだいの おわりに にわで そだてて いたのは、もりの いちごと、ムスクのような かおりの いちごの 2つ。どちらも いまの いちごの おやでは ない',
    box: '0 0 320 180',
    svg: `${bg(180)}
      ${pot(90, 110, 2)}${small(110, 104, 7)}
      ${pot(230, 110, 2)}${small(250, 104, 7)}
      ${T(90, 162, 'もりの いちご', 'tx-s')}${T(230, 162, 'かおりの いちご', 'tx-s')}
      ${T(160, 32, '1500ねんだいの にわ', 'tx')}`,
  };

  F['sbh-virginiana'] = {
    alt: 'きた アメリカの バージニアいちごが、1600ねんだいの はじめに ヨーロッパへ わたった',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, SEA, 0.8)}
      <path d="M14 30q40 -10 70 20q10 40 -20 70q-30 10 -50 -20z" style="fill:${LAND};stroke:${LANDD}"/>
      <path d="M232 30q40 0 70 20v80q-40 10 -70 -20q-20 -40 0 -80z" style="fill:${LAND};stroke:${LANDD}"/>
      ${T(54, 140, 'きた アメリカ', 'tx-s')}${T(268, 150, 'ヨーロッパ', 'tx-s')}
      ${ship(160, 90, 0.8)}${arrow(90, 70, 226, 70)}
      ${small(60, 70, 7)}
      ${T(160, 30, 'バージニアいちご', 'tx')}${T(160, 168, '1600ねんだいの はじめ', 'tx-s')}`,
  };

  F['sbh-frezier'] = {
    alt: 'フランスの ぐんの じょうほうぶの ぎじゅつしゃ フレジエ。しょうにんの ふりを して スペインの とりでを しらべ、チリで みの おおきな チリいちごを あつめた',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${person(70, 150, '#6a98bd', 70)}
      <rect x="40" y="132" width="26" height="18" rx="2" style="fill:#b0835a"/>
      ${T(70, 176, 'フレジエ', 'tx')}
      <path d="M140 140v-50h24v-14h20v14h24v50z" style="fill:#d8cfb8;stroke:#9b8c6c;stroke-width:1.2"/>
      ${T(176, 164, 'とりで', 'tx-s')}
      ${small(256, 110, 10)}${small(280, 120, 9)}
      ${T(264, 164, 'チリいちご', 'tx-s')}
      ${T(160, 32, 'しょうにんの ふりを して しらべた', 'tx-s')}`,
  };

  F['sbh-voyage'] = {
    alt: '1714ねん 2がつ 19にち チリの コンセプシオンを でて、ブラジルと アゾレスに よって、8がつ 17にちに フランスの マルセイユに ついた。いきて いた かぶは 5つ',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, SEA, 0.8)}
      <path d="M40 40q30 0 40 40q10 60 -10 110h-30q-16 -80 0 -150z" style="fill:${LAND};stroke:${LANDD}"/>
      <path d="M230 14h80v70h-60q-30 -30 -20 -70z" style="fill:${LAND};stroke:${LANDD}"/>
      <path d="M60 160Q120 196 150 120T260 50" style="fill:none;stroke:#5b5a52;stroke-width:2;stroke-dasharray:5 4"/>
      <circle cx="60" cy="160" r="5" style="fill:${C.red}"/>${T(70, 184, 'チリ 2がつ', 'tx-s', 'start')}
      <circle cx="260" cy="50" r="5" style="fill:${C.red}"/>${T(256, 104, 'フランス 8がつ', 'tx-s')}
      ${ship(170, 110, 0.6)}
      ${[0, 1, 2, 3, 4].map(i => pot(176 + i * 24, 170, 0.8)).join('')}
      ${T(224, 196, 'いきて いた かぶ 5つ', 'tx-s')}`,
  };

  F['sbh-female'] = {
    alt: '5つの かぶは めしべ だけで かふんを つくらない「めかぶ」。ほかの いちごの かふんが つかないと みが ならない',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${[0, 1, 2, 3, 4].map(i => { const a = (-90 + i * 72) * Math.PI / 180; return `<circle cx="${f1(90 + Math.cos(a) * 31)}" cy="${f1(90 + Math.sin(a) * 31)}" r="25" style="fill:#fff;stroke:${C.petalD};stroke-width:1.2"/>`; }).join('')}
      <circle cx="90" cy="90" r="17" style="fill:${C.green};stroke:${C.embD};stroke-width:1"/>
      ${T(90, 160, 'めかぶの はな', 'tx-s')}${T(90, 176, 'かふんが ない', 'tx-s')}
      ${flower(240, 80, 40, { pollen: true })}
      ${[0, 1, 2].map(i => pollenDot(186 - i * 16, 70 + i * 8)).join('')}
      ${arrow(200, 90, 130, 94, C.pollen)}
      ${T(240, 144, 'ほかの いちごの', 'tx-s')}${T(240, 160, 'かふんが ひつよう', 'tx-s')}`,
  };

  F['sbh-brest'] = {
    alt: 'チリいちごが しょうばいとして そだったのは、フランスの ブルターニュの ブレストの まわり（プルガステル）だけ',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, SEA, 0.8)}
      <path d="M60 40h220v130h-200q-30 -40 -60 -40q20 -20 0 -40q20 -10 40 -50z" style="fill:${LAND};stroke:${LANDD}"/>
      ${T(200, 110, 'フランス', 'tx')}
      <circle cx="40" cy="96" r="6" style="fill:${C.red}"/>${ring(40, 96, 14)}
      ${T(68, 70, 'ブレスト', 'tx-s', 'start')}
      ${T(160, 182, 'ここ だけで そだった', 'tx-s')}`,
  };

  F['sbh-hybrid'] = {
    alt: 'チリいちごの はなに、ちかくの バージニアいちごの かふんが ついて、おもいがけず かけあわせの いちごが うまれた。にわしが おおきい みを えらんだ',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${small(60, 60, 14)}${T(60, 96, 'チリいちご', 'tx-s')}
      ${small(260, 60, 10)}${T(260, 96, 'バージニア', 'tx-s')}
      ${[0, 1, 2].map(i => pollenDot(220 - i * 20, 52 + i * 4)).join('')}
      ${arrow(236, 70, 90, 70, C.pollen)}
      ${arrow(160, 104, 160, 120)}
      ${berry(160, 150, 26)}
      ${T(250, 156, 'いまの いちご', 'tx')}`,
  };

  F['sbh-duchesne'] = {
    alt: '1766ねん、19さいの デュシェーヌが ほん『いちごの はくぶつし』で、あたらしい いちごは 2つの いちごの かけあわせだと みぬいた',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${person(70, 160, '#8f83bf', 76)}
      ${T(70, 182, 'デュシェーヌ', 'tx-s')}
      ${book(126, 40, 80, 100, '#b0835a', '')}
      ${T(166, 84, 'いちごの', 'tx-k')}${T(166, 102, 'はくぶつし', 'tx-k')}
      ${small(256, 60, 9)}${T(256, 84, '＋', 'tx-b')}${small(256, 106, 7)}
      ${arrow(256, 120, 256, 136)}${berry(256, 156, 14)}
      ${T(166, 160, '1766ねん', 'tx')}`,
  };

  F['sbh-pineapple'] = {
    alt: 'がくめい アナナッサは パイナップル（アナナス）の こと。かおりや あじ、かたちが にて いたから',
    box: '0 0 320 180',
    svg: `${bg(180)}
      ${berry(90, 96, 44)}
      ${T(160, 100, '＝？', 'tx-b')}
      ${pineapple(230, 96, 1.4)}
      ${T(90, 166, 'アナナッサ', 'tx')}${T(230, 166, 'アナナス', 'tx')}`,
  };

  F['sbh-spy'] = {
    alt: 'スパイが もちかえった いちご、と いう はなしは、ほぼ ほんとう。フレジエは ぐんの じょうほうぶで、しょうにんの ふりを して とりでを しらべた',
    box: '0 0 320 180',
    svg: `${bg(180)}
      <rect x="20" y="24" width="130" height="120" rx="8" style="fill:#f6dfc6"/>${T(85, 46, 'はなし', 'tx-k')}${T(85, 80, 'スパイが', 'tx-k')}${T(85, 98, 'もちかえった', 'tx-k')}
      <rect x="170" y="24" width="130" height="120" rx="8" style="fill:#dcefdc"/>${T(235, 46, 'きろく', 'tx-k')}${T(235, 80, 'じょうほうぶの', 'tx-k')}${T(235, 98, 'ぎじゅつしゃ', 'tx-k')}
      ${T(160, 168, 'ほぼ ほんとうの はなし', 'tx')}`,
  };

  F['sbh-people'] = {
    alt: 'いちごを いまの かたちに した ひとたち。1368ねん にわし、1714ねん フレジエ、1766ねん デュシェーヌ、1900ねんごろ ふくば はやと、1901ねん かわしま つねきち、1985・1996ねん とちぎけんの けんきゅうしゃ',
    box: '0 0 320 220',
    svg: `${bg(220)}
      ${[['1368', 'にわし', '1200かぶ'], ['1714', 'フレジエ', 'チリから'], ['1766', 'デュシェーヌ', 'みぬく'], ['1900ごろ', 'ふくば', 'ふくば いちご'], ['1901', 'かわしま', 'いしがき'], ['1985・96', 'とちぎ', 'ふゆの ひんしゅ']].map(([y, n, d], i) => `
        ${person(30, 40 + i * 32, ['#6a98bd', '#e09d62', '#8f83bf', '#2e8a63', '#b0835a', '#c9634e'][i], 26)}
        ${T(52, 34 + i * 32, y, 'tx-s', 'start')}${T(132, 34 + i * 32, n, 'tx', 'start')}${T(304, 34 + i * 32, d, 'tx-s', 'end')}`).join('')}`,
  };

  F['sbh-nagasaki'] = {
    alt: 'えどじだいの おわり（1830ねんだいと いわれる）、オランダの ふねで ながさきへ。はじめは みて たのしむ しょくぶつ',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, SEA, 0.8)}
      <path d="M200 20h110v160h-80q-20 -40 -40 -60q20 -40 10 -100z" style="fill:${LAND};stroke:${LANDD}"/>
      ${ship(110, 120, 1.2)}
      ${pot(150, 92, 1)}${small(156, 76, 4)}
      ${T(256, 90, 'ながさき', 'tx')}
      ${T(110, 170, 'オランダの ふね', 'tx-s')}
      ${T(256, 120, 'みて たのしむ', 'tx-s')}`,
  };

  F['sbh-meiji'] = {
    alt: 'めいじじだいに がいこくの ひんしゅが はいり、1900ねんごろ うる ための さいばいが はじまった。アメリカの ひんしゅは きこうに あわなかった',
    box: '0 0 320 180',
    svg: `${bg(180)}
      ${ground(14, 126, 292, 28)}
      ${plant(70, 126, 50)}${plant(130, 126, 50)}${plant(190, 126, 50)}
      ${cross(250, 96, 14)}${plant(250, 126, 40)}
      ${T(130, 160, 'うる ための はたけ', 'tx-s')}${T(250, 160, 'あわない', 'tx-s')}
      ${T(160, 30, '1900ねんごろ', 'tx')}`,
  };

  F['sbh-fukuba'] = {
    alt: 'ふくば はやとが しんじゅくぎょえんで、フランスの ひんしゅ ゼネラル・シャンジーを えらんで そだて、にっぽん はじめての ひんしゅ「ふくば」を つくった',
    box: '0 0 320 190',
    svg: `${bg(190)}
      <rect x="20" y="40" width="70" height="44" rx="4" style="fill:#e3eef5;stroke:#9fb4be"/>${T(55, 60, 'フランス', 'tx-k')}${T(55, 76, 'シャンジー', 'tx-k')}
      ${arrow(96, 62, 126, 62)}
      <path d="M136 100v-40l40 -24l40 24v40z" style="fill:#e3eef5;stroke:#9fb4be;stroke-width:1.4" opacity="0.9"/>
      ${person(176, 100, '#2e8a63', 40)}
      ${T(176, 124, 'しんじゅくぎょえん', 'tx-s')}
      ${arrow(222, 70, 246, 70)}${berry(276, 76, 22)}
      ${T(276, 124, 'ふくば', 'tx')}
      ${T(160, 170, '1900ねんごろ（しりょうで ちがう）', 'tx-s')}`,
  };

  F['sbh-goen'] = {
    alt: 'ふくばは はじめ こうしつに さしあげる いちごで そとに だされなかった。たいしょうじだいに ぜんこくへ。とちおとめや あまおうも ふくばを もとに うまれた',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${berry(60, 70, 24)}${T(60, 116, 'ふくば', 'tx')}
      ${[0, 1, 2, 3].map(i => `<path d="M88 70Q140 ${40 + i * 30} 196 ${34 + i * 34}" style="fill:none;stroke:#b9b2a2;stroke-width:1.6"/>${berry(214, 34 + i * 34, 11)}`).join('')}
      ${T(236, 38, 'とちおとめ', 'tx-s', 'start')}${T(236, 72, 'あまおう', 'tx-s', 'start')}${T(236, 106, 'にょほう', 'tx-s', 'start')}${T(236, 140, 'とよのか', 'tx-s', 'start')}
      ${T(60, 160, 'はじめは', 'tx-s')}${T(60, 176, 'そとに ださない', 'tx-s')}`,
  };

  F['sbh-ishigaki'] = {
    alt: 'くのうの いしがき いちご。いしがきの すきまに ついた かぶが、はたけの かぶより はやく みを つけた。1901ねんに いしがきの あいだに うえて ひろまった',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#eef5f7', 0.8)}
      <path d="M20 170L120 40H300V170Z" style="fill:#d8cfb8"/>
      ${Array.from({ length: 5 }, (_, r) => Array.from({ length: 6 }, (_, c) => `<rect x="${f1(30 + r * 20 + c * 30)}" y="${150 - r * 26}" width="26" height="20" rx="4" style="fill:#c9c3b2;stroke:#9b8c6c;stroke-width:1"/>`).join('')).join('')}
      ${[[80, 136], [130, 110], [180, 84], [230, 58]].map(([x, y]) => `${small(x, y, 6)}${small(x + 10, y + 4, 5)}`).join('')}
      ${T(250, 30, 'いしがきの すきま', 'tx-s')}
      ${T(90, 182, 'はたけより はやく みが なった', 'tx-s', 'start')}`,
  };

  F['sbh-tochigi1968'] = {
    alt: 'とちぎけんでは 1955ねんごろから ほんかくてきに つくりはじめ、1968ねんに 1まん3300トンで はじめて にっぽんいちに なった',
    box: '0 0 320 180',
    svg: `${bg(180)}
      <path d="M30 140L130 120L220 70L290 40" style="fill:none;stroke:#c9634e;stroke-width:3"/>
      <circle cx="30" cy="140" r="5" style="fill:#c9634e"/>${T(30, 162, '1955', 'tx-s')}
      <circle cx="220" cy="70" r="7" style="fill:#e5b844;stroke:#a8842a"/>${T(220, 98, '1968', 'tx-s')}
      ${T(190, 56, 'にっぽんいち', 'tx', 'end')}
      ${T(160, 174, '1968ねん 1まん3300トン', 'tx-s')}`,
  };

  F['sbh-vinyl'] = {
    alt: 'しょうわ 30ねんだいに ビニールの トンネルで はやく そだてる さいばいが ふえた。1960ねんだいまで 5〜6がつだった いちごが、ねんまつに とれるように',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#eef5f7', 0.8)}
      ${ground(10, 130, 300, 30)}
      ${tunnel(20, 130, 130)}${plant(54, 130, 30)}${plant(110, 130, 30)}
      <path d="M180 130v-70l60 -30l60 30v70z" style="fill:#e3eef5;stroke:#9fb4be;stroke-width:1.6" opacity="0.85"/>${plant(240, 130, 40)}${berry(254, 118, 8)}
      ${T(84, 160, 'ビニールの トンネル', 'tx-s')}${T(240, 160, 'おんしつ', 'tx-s')}
      ${T(160, 182, 'ふゆにも とれるように', 'tx-s')}`,
  };

  F['sbh-varieties'] = {
    alt: 'ひんしゅの うつりかわり。ほうこうわせ（1960ねん）、にょほう（1985ねん）、とちおとめ（1996ねん）、スカイベリー（2014ねん）。クリスマスケーキに まにあう ように',
    box: '0 0 320 190',
    svg: `${bg(190)}
      <path d="M24 100H296" style="stroke:#b9b2a2;stroke-width:3"/>
      ${[['1960', 'ほうこうわせ', 30], ['1985', 'にょほう', 110], ['1996', 'とちおとめ', 190], ['2014', 'スカイベリー', 270]].map(([y, n, x], i) => `${berry(x, 70, 12 + i * 2)}<circle cx="${x}" cy="100" r="5" style="fill:#c9634e"/>${T(x, 124, y, 'tx-s')}${T(x, 142, n, 'tx-s')}`).join('')}
      ${T(160, 180, 'クリスマスに まにあう ひんしゅへ', 'tx-s')}`,
  };

  F['sbh-look-variety'] = {
    alt: 'みてみよう。いちごの パックで ひんしゅの なまえを みて、なんしゅるい あるか かぞえる',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${[0, 1, 2].map(i => `<rect x="${24 + i * 96}" y="70" width="84" height="56" rx="6" style="fill:#e3eef5;stroke:#9fb4be"/>${[0, 1, 2].map(j => berry(44 + i * 96 + j * 22, 92, 9)).join('')}<rect x="${34 + i * 96}" y="108" width="64" height="14" rx="3" style="fill:#fff;stroke:#5b5a52;stroke-width:0.8"/>`).join('')}
      ${T(66, 120, 'とちおとめ', 'tx-k')}${T(162, 120, 'あまおう', 'tx-k')}${T(258, 120, '？', 'tx-k')}
      ${eye(160, 36)}
      ${T(160, 160, 'なんしゅるい みつかる？', 'tx')}`,
  };

  F['sbh-look-cake'] = {
    alt: 'みてみよう。クリスマスケーキの いちごと、はるの おみせの いちご。1960ねんだいまでは いちごは はるから はつなつの くだもの',
    box: '0 0 320 190',
    svg: `${bg(190)}
      <rect x="30" y="90" width="110" height="50" rx="6" style="fill:#fff;stroke:#c9c3b2;stroke-width:1.4"/>
      <rect x="30" y="110" width="110" height="8" style="fill:#f2c4bb"/>
      ${[0, 1, 2].map(i => berry(54 + i * 32, 80, 11)).join('')}
      ${T(85, 166, 'ふゆの ケーキ', 'tx-s')}
      <path d="M180 120h110l-10 30h-90z" style="fill:#e3eef5;stroke:#9fb4be"/>${[0, 1, 2, 3].map(i => berry(200 + i * 24, 112, 10)).join('')}
      ${T(235, 166, 'はるの おみせ', 'tx-s')}
      ${eye(160, 40)}`,
  };
})();
