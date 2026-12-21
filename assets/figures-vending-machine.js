// じどうはんばいきの絵（vnd- きほん、vnd-c- こうかを みわける、vnd-h- つめたい・あたたかい、vnd-a- じゅうしょの ステッカーと さいがい、vnd-hi- れきし、vnd-w- ことば）。部品は figures-kit2.js。
// 色の約束：じはんきの からだ＝うすい クリーム色（うえの おびは みどり）、つめたい＝あお、あたたかい＝あか、ねつ＝だいだいの なみせん、
// 100えん・にせもの＝ぎんいろ、500えん（いま）＝きんいろ、10えん＝どういろ、コイル・でんき＝むらさき、むかしの きの きかい＝ちゃいろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, box, kid, adult, ng, ok, chip, bar, say, flow, sun, clock } = window.AHA_KIT2;
  const BODY = '#f3efe4', EDGE = '#9aa5a9', DARK = '#3a3936', SILVER = '#c9cfd2', GOLD = '#d9b65a', COPPER = '#c98a5a', COIL = C.purple, HEAT = C.orange;
  const CANS = [C.red, C.orange, C.green, C.purple, C.blue, C.yellow, C.brown, C.pink];
  // かん（たて）。x,y は ひだりうえ
  const can = (x, y, w = 12, h = 20, col = C.red) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.5" style="fill:${col}"/><rect x="${x + 1}" y="${y}" width="${w - 2}" height="3" rx="1.5" style="fill:#e6e6e6"/>`;
  // じどうはんばいき（まえから）。x,y は ひだりうえ、はば100 たかさ150。o.hot(i): i ばんめの みほんが あたたかい？ o.sticker, o.band, o.free
  const vm = (x, y, s = 1, o = {}) => {
    const hot = o.hot || (() => false);
    let samples = '';
    for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) {
      const i = r * 4 + c, cx = 14 + c * 20, cy = 16 + r * 30;
      samples += can(cx, cy, 12, 18, o.cans ? o.cans[i] : CANS[i]) + `<rect x="${cx - 1}" y="${cy + 21}" width="14" height="5" rx="2" style="fill:${hot(i) ? C.red : C.blue}"/>`;
    }
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="0" y="0" width="100" height="150" rx="6" style="fill:${o.body || BODY};stroke:${EDGE};stroke-width:2"/>
      <rect x="0" y="0" width="100" height="9" rx="4" style="fill:${o.band || C.green}"/>
      <rect x="7" y="12" width="86" height="64" rx="3" style="fill:#ffffff;stroke:${EDGE};stroke-width:1"/>${samples}
      <rect x="10" y="84" width="50" height="12" rx="2" style="fill:${DARK}"/>${o.free ? `<text class="tx-s" x="35" y="94" text-anchor="middle" style="fill:#ffffff">むりょう</text>` : ''}
      <rect x="70" y="82" width="22" height="24" rx="3" style="fill:#dcdcd6;stroke:${EDGE};stroke-width:1"/><path d="M81 86v10" style="stroke:${DARK};stroke-width:2.5;stroke-linecap:round"/>
      <rect x="74" y="99" width="14" height="4" rx="2" style="fill:${EDGE}"/>
      <rect x="70" y="110" width="22" height="7" rx="2" style="fill:${DARK}"/>
      <rect x="10" y="122" width="68" height="20" rx="3" style="fill:${DARK}"/><path d="M12 126h64" style="stroke:#6b6a66;stroke-width:2"/>
      <rect x="82" y="126" width="12" height="12" rx="2" style="fill:#6b6a66"/>
      ${o.sticker ? `<rect x="12" y="100" width="40" height="16" rx="2" style="fill:#ffffff;stroke:${C.red};stroke-width:2"/><path d="M17 106h30M17 111h22" style="stroke:${EDGE};stroke-width:2"/>` : ''}</g>`;
  };
  // こうか
  const coin = (x, y, r = 14, col = SILVER, label = '', cls = 'tx-s') => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${col};stroke:#8a8f90;stroke-width:1.2"/>${label ? T(x, y + 4, label, cls) : ''}`;
  // 2しょくの 500えん
  const coin500 = (x, y, r = 15) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${GOLD};stroke:#8a8f90;stroke-width:1.2"/><circle cx="${x}" cy="${y}" r="${r * 0.62}" style="fill:${SILVER}"/>`;
  // コイル（よこから みた ぐるぐる）
  const coil = (x, y, n = 5, h = 30) => { let d = ''; for (let i = 0; i < n; i++) d += `<ellipse cx="${x + i * 7}" cy="${y}" rx="5" ry="${h / 2}" style="fill:none;stroke:${COIL};stroke-width:2.2"/>`; return d; };
  // うず
  const swirl = (x, y, r = 8, col = COIL) => `<path d="M${x + r} ${y}A${r} ${r} 0 1 1 ${x} ${y - r}M${x} ${y - r}l-3 -3M${x} ${y - r}l-3 3" style="fill:none;stroke:${col};stroke-width:2;stroke-linecap:round"/>`;
  // ねつの なみせん（うえむき）
  const heat = (x, y, n = 3, col = HEAT) => Array.from({ length: n }, (_, i) => `<path d="M${x + i * 10} ${y}q-5 -6 0 -12t0 -12" style="fill:none;stroke:${col};stroke-width:2.4;stroke-linecap:round"/>`).join('');
  // ゆきの けっしょう
  const snow = (x, y, r = 8, col = C.blue) => `<path d="M${x - r} ${y}h${2 * r}M${x - r / 2} ${y - r * 0.87}l${r} ${r * 1.73}M${x + r / 2} ${y - r * 0.87}l${-r} ${r * 1.73}" style="stroke:${col};stroke-width:2.2;stroke-linecap:round"/>`;
  // でんちゅう（ばんごうふだ つき）
  const pole = (x, y, h = 150) => `<rect x="${x - 5}" y="${y - h}" width="10" height="${h}" style="fill:#b9b4a8"/><rect x="${x - 9}" y="${y - h * 0.62}" width="18" height="12" rx="1" style="fill:#ffffff;stroke:${C.blue};stroke-width:1.5"/>`;
  // しんごうき（ポールと ばんごう）
  const signal = (x, y, h = 140) => `<rect x="${x - 3}" y="${y - h}" width="6" height="${h}" style="fill:#b9b4a8"/><rect x="${x - 26}" y="${y - h - 6}" width="52" height="18" rx="6" style="fill:#6b6a66"/>${[0, 1, 2].map(i => `<circle cx="${x - 16 + i * 16}" cy="${y - h + 3}" r="5" style="fill:${[C.green, C.yellow, C.red][i]}"/>`).join('')}<rect x="${x - 9}" y="${y - h * 0.3}" width="18" height="9" rx="1" style="fill:#ffffff;stroke:${C.blue};stroke-width:1.5"/>`;
  // ほどう
  const walk = (y = 176) => `<rect x="0" y="${y}" width="320" height="3" style="fill:#d9d6cc"/>`;
  // むしめがね
  const lens = (x, y, r = 16) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#ffffff;fill-opacity:.35;stroke:${DARK};stroke-width:2.5"/><path d="M${x + r * 0.7} ${y + r * 0.7}l${r * 0.7} ${r * 0.7}" style="stroke:${DARK};stroke-width:4;stroke-linecap:round"/>`;
  // おさつ
  const bill = (x, y, w = 70, h = 34) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="fill:#e6e1c8;stroke:${EDGE};stroke-width:1.2"/><circle cx="${x + w * 0.72}" cy="${y + h / 2}" r="${h * 0.3}" style="fill:none;stroke:${C.brown};stroke-width:1.2"/>`;
  // きの はこ（むかしの きかい）
  const woodbox = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="0" y="0" width="90" height="120" rx="3" style="fill:${C.brown}"/><rect x="0" y="0" width="90" height="120" rx="3" style="fill:none;stroke:#7a5a3c;stroke-width:2"/><rect x="10" y="10" width="70" height="14" rx="2" style="fill:#8a6544"/><path d="M38 17h14" style="stroke:${DARK};stroke-width:3;stroke-linecap:round"/><circle cx="32" cy="62" r="14" style="fill:#e8d6b8;stroke:#7a5a3c;stroke-width:2"/><circle cx="58" cy="74" r="9" style="fill:#e8d6b8;stroke:#7a5a3c;stroke-width:2"/><path d="M32 48v28M18 62h28M58 65v18M49 74h18" style="stroke:#7a5a3c;stroke-width:1.5"/><rect x="18" y="96" width="54" height="10" rx="2" style="fill:${DARK}"/></g>`;
  // きって と はがき
  const stamp = (x, y) => `<rect x="${x}" y="${y}" width="18" height="22" style="fill:${C.red};stroke:#ffffff;stroke-width:2;stroke-dasharray:2 2"/>`;
  const card = (x, y) => `<rect x="${x}" y="${y}" width="22" height="32" rx="1" style="fill:#fbf7ec;stroke:${EDGE};stroke-width:1.2"/><rect x="${x + 14}" y="${y + 3}" width="5" height="6" style="fill:${C.red}"/>`;
  // ひとつの ゆびさし（て）
  const hand = (x, y) => `<path d="M${x} ${y}q8 -4 14 0q4 4 0 8h-14z" style="fill:${C.skin}"/>`;
  // とけいの はんぶん（ごご1じ〜4じ）
  // ---------- きほん（vnd-） ----------
  F['vending-machine-basics'] = {
    alt: 'じどうはんばいき。うえに のみものの みほん、した に ボタン、みぎに おかねの いれぐち、したに とりだしぐち',
    svg: `${vm(112, 8, 1.1, { hot: i => i >= 6 })}
      ${L('M120 40H70')}${T(64, 44, 'みほん', 'tx-s', 'end')}
      ${L('M120 72H70')}${T(64, 76, 'ボタン', 'tx-s', 'end')}
      ${L('M214 106H244')}${T(248, 102, 'おかねの', 'tx-s', 'start')}${T(248, 116, 'いれぐち', 'tx-s', 'start')}
      ${L('M132 152H96')}${T(92, 156, 'とりだしぐち', 'tx-s', 'end')}
      ${L('M212 154H244')}${T(248, 158, 'おつり', 'tx-s', 'start')}`,
  };
  F['vnd-what'] = {
    alt: 'おかねを いれる、きかいが しらべる、しなものが でる、おつりが でる、の じゅんばん',
    svg: `${coin(40, 52, 12, SILVER)}${lens(112, 50, 13)}${can(181, 38, 16, 26, C.red)}${coin(256, 48, 9, SILVER)}${coin(270, 56, 9, COPPER)}
      ${flow(['いれる', 'しらべる', 'だす', 'おつり'], 108, 40, 74, 28)}
      ${cap('ひとの かわりに きかいが はたらく')}`,
  };
  F['vnd-column'] = {
    alt: 'じはんきの なかは、のみものが しゅるいごとに たての れつ「コラム」に つまれて いる。したから 1ぽんずつ でる',
    svg: `<rect x="70" y="10" width="140" height="160" rx="6" style="fill:${BODY};stroke:${EDGE};stroke-width:2"/>
      ${[0, 1, 2, 3].map(c => `<rect x="${82 + c * 30}" y="20" width="24" height="120" rx="3" style="fill:#ffffff;stroke:${EDGE};stroke-width:1"/>` + [0, 1, 2, 3, 4].map(r => `<rect x="${85 + c * 30}" y="${24 + r * 23}" width="18" height="20" rx="4" style="fill:${CANS[c]}"/>`).join('')).join('')}
      <rect x="82" y="148" width="114" height="16" rx="3" style="fill:${DARK}"/>
      ${A('M226 30V130')}${T(244, 70, 'コラム', 'tx', 'start')}${T(244, 88, '（たての', 'tx-s', 'start')}${T(244, 102, 'れつ）', 'tx-s', 'start')}
      ${cap('しゅるいごとに たてに つんで ある')}`,
  };
  F['vnd-size'] = {
    alt: 'ふつうの じはんきは たかさ 1830ミリ。おとなの せより すこし たかい',
    svg: `${adult(96, 54, 1.07, { shirt: C.green })}${vm(150, 20, 1.0, { hot: i => i >= 6 })}
      <path d="M266 20V170M260 20h12M260 170h12" style="stroke:${DARK};stroke-width:1.5"/>${T(276, 92, '1830', 'tx', 'start')}${T(276, 108, 'ミリ', 'tx-s', 'start')}
      ${walk(171)}${cap('おとなの せより たかい')}`,
  };
  F['vnd-check'] = {
    alt: 'いれた こうかは、きんぞくを でんきと じしゃくの センサーで、おおきさと あつさを ひかりの センサーで しらべる',
    svg: `<path d="M60 30V160" style="stroke:${EDGE};stroke-width:3"/><path d="M100 30V160" style="stroke:${EDGE};stroke-width:3"/>
      ${coin(80, 46, 14, SILVER)}${A('M80 64V84')}
      ${coil(34, 104, 3, 28)}${T(40, 146, 'きんぞく', 'tx-s')}
      <path d="M110 104h40" style="stroke:${C.yellow};stroke-width:3;stroke-dasharray:4 3"/><circle cx="156" cy="104" r="6" style="fill:${C.yellow}"/>${T(172, 98, 'ひかりで', 'tx-s', 'start')}${T(172, 112, 'おおきさ・あつさ', 'tx-s', 'start')}
      ${coin(80, 104, 14, SILVER)}
      ${ok(284, 60, 14)}${T(284, 92, 'ほんもの', 'tx-s')}
      ${cap('おかねを しらべる')}`,
  };
  F['vnd-hotcold'] = {
    alt: '1だいの じはんきに、つめたい のみもの（あお）と あたたかい のみもの（あか）。ひやした ねつで あたためる',
    svg: `${vm(110, 8, 1.1, { hot: i => i % 4 >= 2 })}
      ${snow(80, 50)}${T(70, 80, 'つめたい', 'tx-s')}${heat(236, 60)}${T(250, 80, 'あたたかい', 'tx-s')}
      <path d="M150 28q20 -16 40 0" style="fill:none;stroke:${HEAT};stroke-width:2.4;marker-end:url(#ah)"/>
      ${cap('つめたいと あたたかいが 1だいに')}`,
  };
  F['vnd-count'] = {
    alt: '2023ねんの おわりに、じはんきと じどうサービスきは あわせて やく 393まんだい、そのうち のみものの じはんきは やく 222まんだい',
    svg: `${bar(110, 54, 180, 30, C.gray, 'ぜんぶ', '')}${T(200, 74, '393まんだい', 'tx-w')}
      ${bar(110, 104, 102, 30, C.blue, 'のみもの', '222まんだい')}
      ${cap('2023ねんの おわりの かず')}`,
  };
  F['vnd-decline'] = {
    alt: 'じはんきは 2015ねんの やく 500まんだいから、2025ねんの やく 388まんだいへ へった',
    svg: `<path d="M40 160H280" style="stroke:${DARK};stroke-width:1.5"/>
      <rect x="80" y="40" width="50" height="120" rx="4" style="fill:${C.gray}"/>${T(105, 32, 'やく 500まん', 'tx-s')}${T(105, 178, '2015ねん', 'tx-s')}
      <rect x="190" y="67" width="50" height="93" rx="4" style="fill:${C.blue}"/>${T(215, 59, 'やく 388まん', 'tx-s')}${T(215, 178, '2025ねん', 'tx-s')}
      ${A('M140 70Q165 60 182 76')}
      ${cap('10ねんで へって きた', 196)}`,
  };
  F['vnd-gate'] = {
    alt: 'じはんきは こうかを、えきの かいさつは きっぷを、ひとの かわりに しらべる',
    svg: `${vm(30, 20, 0.8)}${T(70, 156, 'こうかを しらべる', 'tx-s')}
      <rect x="196" y="60" width="26" height="80" rx="4" style="fill:#e3e6e8;stroke:${EDGE};stroke-width:1.5"/><rect x="262" y="60" width="26" height="80" rx="4" style="fill:#e3e6e8;stroke:${EDGE};stroke-width:1.5"/>
      <rect x="222" y="92" width="18" height="8" rx="2" style="fill:${C.red}"/><rect x="244" y="92" width="18" height="8" rx="2" style="fill:${C.red}"/>
      <rect x="200" y="66" width="18" height="10" rx="1" style="fill:#e5d9a8"/>
      ${T(242, 156, 'きっぷを しらべる', 'tx-s')}
      ${cap('どちらも ひとの かわりに しらべる')}`,
  };
  F['vnd-look'] = {
    alt: 'ほどうから じはんきの みほんの かずと ボタンの かずを かぞえて くらべる',
    svg: `${vm(170, 22, 1.0, { hot: i => i >= 6 })}${kid(90, 98, 1, { shirt: C.yellow })}
      ${say(28, 20, 100, 30, '1、2、3…', 74, 72)}
      ${L('M110 92Q140 70 178 50', 'thin dash')}
      ${walk(176)}${cap('みほんと ボタンの かずを くらべる')}`,
  };
  F['vnd-drop'] = {
    alt: 'ボタンを おすと、れつの いちばん したの のみものが ガタンと とりだしぐちに おちる',
    svg: `<rect x="100" y="10" width="40" height="120" rx="3" style="fill:#ffffff;stroke:${EDGE};stroke-width:1.5"/>
      ${[0, 1, 2, 3].map(r => `<rect x="105" y="${16 + r * 26}" width="30" height="22" rx="5" style="fill:${C.red}"/>`).join('')}
      <rect x="150" y="128" width="26" height="20" rx="5" style="fill:${C.red}" transform="rotate(20 163 138)"/>
      ${A('M140 116Q156 120 158 126')}
      <rect x="90" y="150" width="140" height="22" rx="4" style="fill:${DARK}"/>
      ${T(250, 120, 'ガタン！', 'tx-b')}
      ${cap('したから でて くる')}`,
  };
  // ---------- こうかを みわける（vnd-c-） ----------
  F['vending-machine-coins'] = {
    alt: 'こうかが みちを ころがり、コイルと ひかりの センサーで しらべられる。ほんものは なかへ、ちがう ものは へんきゃくぐちへ',
    svg: `<path d="M30 40L150 90" style="stroke:${EDGE};stroke-width:4;stroke-linecap:round"/>
      ${coin(50, 36, 12, SILVER)}${coil(92, 50, 3, 22)}${T(98, 28, 'コイル', 'tx-s')}
      <path d="M140 52v24" style="stroke:${C.yellow};stroke-width:3;stroke-dasharray:4 3"/>${T(140, 44, 'ひかり', 'tx-s')}
      <path d="M150 90L210 120" style="stroke:${EDGE};stroke-width:4;stroke-linecap:round"/><path d="M150 90L116 128" style="stroke:${EDGE};stroke-width:4;stroke-linecap:round"/>
      ${ok(230, 128, 12)}${T(240, 160, 'なかへ', 'tx-s')}
      ${ng(104, 140, 10)}${T(104, 166, 'へんきゃくぐちへ', 'tx-s')}
      ${cap('かたちと きんぞくで みわける')}`,
  };
  F['vnd-c-two'] = {
    alt: 'てがかりは 2つ。1つは こうかの おおきさ（ちょっけい）と あつさ、もう1つは きんぞくの でんきの とおしかた',
    svg: `${coin(80, 80, 34, SILVER)}<path d="M46 130h68M46 124v12M114 124v12" style="stroke:${DARK};stroke-width:1.5"/>${T(80, 150, 'おおきさ・あつさ', 'tx-s')}
      <rect x="64" y="34" width="32" height="6" rx="2" style="fill:${SILVER};stroke:#8a8f90;stroke-width:1"/>${T(108, 41, 'あつさ', 'tx-s', 'start')}
      ${coin(240, 80, 34, SILVER)}${swirl(240, 80, 12)}${T(240, 150, 'きんぞくの せいしつ', 'tx-s')}
      ${cap('みわける てがかりは 2つ')}`,
  };
  F['vnd-c-coil'] = {
    alt: 'でんきを ながした コイルの そばを こうかが とおると、こうかの なかに うずの でんき（うずでんりゅう）が できる',
    svg: `${coil(40, 96, 6, 60)}${T(58, 150, 'コイル', 'tx')}
      <path d="M40 60q-14 -10 0 -22" style="fill:none;stroke:${COIL};stroke-width:2"/>${T(30, 34, 'でんき', 'tx-s')}
      ${A('M100 96H130')}
      ${coin(200, 96, 44, SILVER)}${swirl(186, 86, 10)}${swirl(214, 106, 10)}
      ${T(200, 160, 'うずの でんき', 'tx')}
      ${cap('こうかの なかに うずの でんき')}`,
  };
  F['vnd-c-metal'] = {
    alt: 'おなじ おおきさの こうかでも、きんぞくが ちがうと うずの でんきの ながれかたが ちがい、はかった あたいが ちがう',
    svg: `${coin(90, 80, 34, SILVER)}${swirl(90, 80, 16)}${coin(230, 80, 34, GOLD)}${swirl(230, 80, 7)}
      ${T(90, 134, 'きんぞく ア', 'tx-s')}${T(230, 134, 'きんぞく イ', 'tx-s')}
      ${T(160, 84, 'おなじ', 'tx-s')}${T(160, 98, 'おおきさ', 'tx-s')}
      ${T(160, 164, 'うずの ながれかたが ちがう', 'tx')}
      ${cap('なかみの ちがいが わかる')}`,
  };
  F['vnd-c-judge'] = {
    alt: 'はかった あたいを、おぼえて いる ほんものの あたいと くらべる。はんいに はいれば うけとり、はいらなければ へんきゃくぐちへ',
    svg: `<rect x="60" y="36" width="200" height="22" rx="4" style="fill:#e3e6e8"/><rect x="130" y="36" width="60" height="22" rx="4" style="fill:${C.green}"/>${T(160, 30, 'ほんものの はんい', 'tx-s')}
      <path d="M160 64V80" style="stroke:${DARK};stroke-width:2"/>
      ${coin(120, 110, 14, SILVER)}${ok(120, 110, 20)}${T(120, 148, 'うけとる', 'tx-s')}
      ${coin(220, 110, 14, '#b9b9b0')}${T(220, 148, 'へんきゃくぐちへ', 'tx-s')}${A('M236 104Q262 96 268 124')}
      ${cap('あわない ものは チャリンと もどす')}`,
  };
  F['vnd-c-bill'] = {
    alt: 'おさつは、せきがいせんと しがいせんの ひかりで よみ、インクの じきも しらべる',
    svg: `${bill(110, 80, 100, 44)}${A('M60 102H100')}
      <path d="M140 40V76" style="stroke:${C.red};stroke-width:3;stroke-dasharray:4 3"/>${T(140, 32, 'せきがいせん', 'tx-s')}
      <path d="M190 40V76" style="stroke:${C.purple};stroke-width:3;stroke-dasharray:4 3"/>${T(200, 32, 'しがいせん', 'tx-s', 'start')}
      <path d="M240 140a12 12 0 0 1 24 0v12h-7v-12a5 5 0 0 0 -10 0v12h-7z" style="fill:${C.red}"/>${T(276, 150, 'じき', 'tx-s', 'start')}
      ${A('M236 136L216 126')}
      ${cap('おさつは ひかりと じきで')}`,
  };
  F['vnd-c-same'] = {
    alt: '500えんの はくどうかと、かんこくの 500ウォン こうかは、どちらも ちょっけい 26.5ミリの ぎんいろ',
    svg: `${coin(100, 86, 40, SILVER, '500えん', 'tx')}${coin(220, 86, 40, SILVER, '500ウォン', 'tx')}
      <path d="M60 140h80M60 134v12M140 134v12M180 140h80M180 134v12M260 134v12" style="stroke:${DARK};stroke-width:1.5"/>
      ${T(100, 160, '26.5ミリ', 'tx-s')}${T(220, 160, '26.5ミリ', 'tx-s')}
      ${cap('おなじ おおきさの ぎんいろ')}`,
  };
  F['vnd-c-lever'] = {
    alt: 'けずった 500ウォンを いれると、きかいが 500えんと おもいこみ、へんきゃくレバーを おすと ほんものの 500えんが でて くる',
    svg: `${coin(50, 70, 16, '#b9b9b0')}${T(50, 108, 'けずった', 'tx-s')}${T(50, 122, 'がいこくの こうか', 'tx-s')}
      ${A('M74 70H112')}${vm(120, 14, 0.85)}
      <path d="M198 100l14 -8" style="stroke:${C.red};stroke-width:4;stroke-linecap:round"/>${T(254, 76, 'へんきゃく', 'tx-s')}${T(254, 90, 'レバー', 'tx-s')}
      ${A('M210 136H242')}${coin(264, 136, 16, SILVER, '500')}${T(264, 166, 'ほんもの', 'tx-s')}
      ${cap('1999ねん、すりかえが おおく おきた', 196)}`,
  };
  F['vnd-c-2000'] = {
    alt: '500えんだまは 1982ねんの はくどう（ぎんいろ）から、2000ねんに ニッケルおうどう（きんいろ）、2021ねんに 3そうの 2しょくへ',
    svg: `${coin(60, 80, 30, SILVER)}${T(60, 132, '1982ねん', 'tx-s')}${T(60, 148, 'はくどう', 'tx-s')}
      ${A('M96 80H124')}${coin(160, 80, 30, GOLD)}${T(160, 132, '2000ねん', 'tx-s')}${T(160, 148, 'ニッケルおうどう', 'tx-s')}
      ${A('M196 80H224')}${coin500(260, 80, 30)}${T(260, 132, '2021ねん', 'tx-s')}${T(260, 148, '2しょく', 'tx-s')}
      ${cap('きんぞくを かえて みわけやすく')}`,
  };
  F['vnd-c-limit'] = {
    alt: 'いちどに いれられる かずを きめて いる じはんきが ある。10えんだま 40まい、50えんと 100えんだま 4まい、500えんだま 3まいまで など',
    svg: `${coin(60, 44, 13, COPPER, '10')}${T(84, 49, '40まいまで', 'tx', 'start')}
      ${coin(60, 86, 13, SILVER, '100')}${T(84, 91, '4まいまで', 'tx', 'start')}${T(170, 91, '（50えんも）', 'tx-s', 'start')}
      ${coin500(60, 128, 13)}${T(84, 133, '3まいまで', 'tx', 'start')}
      ${cap('いちどに いれられる かずの れい')}`,
  };
  F['vnd-c-touch'] = {
    alt: 'ひとは ゆびで こうかの ふちの ギザギザを さわって みわけ、きかいは コイルで きんぞくの なかの でんきを みて みわける',
    svg: `${coin(80, 80, 32, SILVER)}${Array.from({ length: 24 }, (_, i) => { const a = i * 15 * Math.PI / 180; return `<path d="M${80 + 32 * Math.cos(a)} ${80 + 32 * Math.sin(a)}l${4 * Math.cos(a)} ${4 * Math.sin(a)}" style="stroke:#8a8f90;stroke-width:1.5"/>`; }).join('')}
      <path d="M112 110q14 -4 20 6q4 8 -6 10h-20z" style="fill:${C.skin}"/>${T(80, 146, 'ひと：ゆびで ギザ', 'tx-s')}
      ${coin(236, 80, 32, SILVER)}${swirl(236, 80, 12)}${coil(186, 80, 2, 30)}${T(236, 146, 'きかい：なかの でんき', 'tx-s')}
      ${cap('みわける てがかりが ちがう')}`,
  };
  F['vnd-c-look'] = {
    alt: '100えんだま、むかしの 500えんだま、いまの 500えんだまを ならべて、いろと おおきさを くらべる',
    svg: `${coin(70, 80, 23, SILVER, '100')}${coin(160, 80, 27, GOLD, '500')}${coin500(250, 80, 27)}
      ${T(70, 124, '100えん', 'tx-s')}${T(160, 124, 'まえの 500えん', 'tx-s')}${T(250, 124, 'いまの 500えん', 'tx-s')}
      ${T(160, 160, 'くちに いれない', 'tx-s')}
      ${cap('いろと おおきさを くらべる')}`,
  };
  // ---------- つめたい・あたたかい（vnd-h-） ----------
  F['vending-machine-hot-cold'] = {
    alt: 'ふゆの じはんきには、つめたい のみもの（あおい ふだ）と あたたかい のみもの（あかい ふだ）が ならぶ',
    svg: `${vm(110, 10, 1.1, { hot: i => i >= 4 })}
      ${snow(76, 54, 10)}${T(76, 84, 'つめたい', 'tx-s')}
      ${heat(234, 106)}${T(250, 120, 'あたたかい', 'tx-s')}
      ${L('M120 40H96')}${L('M214 86H238')}`,
  };
  F['vnd-h-out'] = {
    alt: 'ひやす きかいは、なかの ねつを そとへ はこびだす。だから うしろや よこが ぽかぽかに なる',
    svg: `<rect x="70" y="30" width="110" height="130" rx="6" style="fill:#e8f0f3;stroke:${EDGE};stroke-width:2"/>${snow(125, 90, 14)}${T(125, 130, 'なか', 'tx-s')}
      ${A('M150 70Q200 50 214 80')}${heat(226, 92)}${T(244, 116, 'ぽかぽか', 'tx-s')}
      ${T(244, 140, 'なかの ねつを そとへ', 'tx-s')}
      ${cap('ひやすと そとに ねつが でる')}`,
  };
  F['vnd-h-pump'] = {
    alt: 'ヒートポンプ。つめたい ほうから とった ねつを、れいばいが はこんで、あたたかい ほうの のみものを あたためる',
    svg: `<rect x="20" y="40" width="110" height="100" rx="6" style="fill:#dce9f0"/>${[0, 1, 2].map(i => can(36 + i * 28, 70, 16, 28, C.blue)).join('')}${T(75, 128, 'ひやす', 'tx')}
      <rect x="190" y="40" width="110" height="100" rx="6" style="fill:#f6ddd2"/>${[0, 1, 2].map(i => can(206 + i * 28, 70, 16, 28, C.red)).join('')}${T(245, 128, 'あたためる', 'tx')}
      <path d="M100 52Q160 10 220 52" style="fill:none;stroke:${HEAT};stroke-width:3;marker-end:url(#ah)"/>
      <path d="M220 152Q160 180 100 152" style="fill:none;stroke:${EDGE};stroke-width:2;stroke-dasharray:5 4;marker-end:url(#ah)"/>
      ${T(160, 24, 'ねつ', 'tx-s')}${T(160, 160, 'れいばい', 'tx-s')}
      ${cap('すてる ねつで あたためる', 196)}`,
  };
  F['vnd-h-half'] = {
    alt: '2013ねんの おわりに、ぜんこくの じはんき やく 250まんだいの うち、ヒートポンプしきは やく 130まんだいで、およそ はんぶん',
    svg: `<rect x="40" y="70" width="240" height="36" rx="6" style="fill:#e3e6e8"/><rect x="40" y="70" width="125" height="36" rx="6" style="fill:${HEAT}"/>
      ${T(102, 93, 'ヒートポンプ', 'tx-w')}${T(222, 93, 'そのほか', 'tx-s')}
      ${T(102, 130, 'やく 130まんだい', 'tx-s')}${T(160, 56, 'ぜんぶで やく 250まんだい', 'tx-s')}
      ${cap('2013ねん：およそ はんぶん')}`,
  };
  F['vnd-h-heater'] = {
    alt: 'ふゆは ヒートポンプだけでは ねつが たりず、ヒーターで たしていた。2013ねんから ヒーターを つかわない じはんきの かいはつが はじまった',
    svg: `${snow(40, 40, 9)}${T(40, 70, 'ふゆ', 'tx-s')}
      <rect x="80" y="40" width="80" height="100" rx="6" style="fill:#f6ddd2;stroke:${EDGE};stroke-width:1.5"/>
      <path d="M92 120q6 -10 12 0t12 0t12 0t12 0t12 0" style="fill:none;stroke:${C.red};stroke-width:3"/>${T(120, 104, 'ヒーター', 'tx-s')}${T(120, 158, 'でんきが たくさん', 'tx-s')}
      ${A('M172 90H204')}
      <rect x="214" y="40" width="80" height="100" rx="6" style="fill:#f6ddd2;stroke:${EDGE};stroke-width:1.5"/>${heat(240, 120)}${T(254, 158, 'ヒーター なし', 'tx-s')}${T(254, 64, '2013ねん〜', 'tx-s')}
      ${cap('ふゆは ヒーターで たして いた')}`,
  };
  F['vnd-h-zone'] = {
    alt: 'なかを ぜんぶ ひやさず、とりだしぐちに ちかい、まもなく うれる ぶんだけを ひやす',
    svg: `<rect x="90" y="14" width="140" height="160" rx="6" style="fill:${BODY};stroke:${EDGE};stroke-width:2"/>
      ${[0, 1, 2, 3].map(c => [0, 1, 2, 3, 4].map(r => `<rect x="${102 + c * 30}" y="${22 + r * 26}" width="20" height="22" rx="4" style="fill:${r >= 3 ? C.blue : '#d6d6d0'}"/>`).join('')).join('')}
      <rect x="96" y="96" width="128" height="52" rx="6" style="fill:none;stroke:${C.blue};stroke-width:2.5;stroke-dasharray:5 4"/>
      ${T(60, 112, 'ここ', 'tx', 'middle')}${T(60, 128, 'だけ', 'tx', 'middle')}${A('M76 120H92')}
      ${T(270, 60, 'まだ', 'tx-s')}${T(270, 74, 'ひやさない', 'tx-s')}
      ${cap('まもなく うれる ぶんだけ ひやす', 196)}`,
  };
  F['vnd-h-peak'] = {
    alt: '7がつから 9がつの ごご 1じから 4じは ひやすのを やすむ。ごぜんちゅうに ひやして おく',
    svg: `${sun(70, 60, 18)}${T(70, 112, '7〜9がつ', 'tx-s')}
      <circle cx="190" cy="80" r="44" style="fill:#ffffff;stroke:${EDGE};stroke-width:2"/>
      <path d="M190 80L${190 + 44 * Math.cos(-60 * Math.PI / 180)} ${80 + 44 * Math.sin(-60 * Math.PI / 180)}A44 44 0 0 1 ${190 + 44 * Math.cos(30 * Math.PI / 180)} ${80 + 44 * Math.sin(30 * Math.PI / 180)}Z" style="fill:${C.pale}"/>
      ${T(190 + 30 * Math.cos(-15 * Math.PI / 180), 80 + 30 * Math.sin(-15 * Math.PI / 180) + 4, 'やすみ', 'tx-s')}
      ${T(190, 32, '12', 'tx-s')}${T(242, 84, '3', 'tx-s')}${T(190, 138, '6', 'tx-s')}${T(138, 84, '9', 'tx-s')}
      ${snow(276, 70, 10)}${ng(276, 70, 14)}${T(276, 104, 'ひやさない', 'tx-s')}
      ${T(190, 160, 'ごご 1じ〜4じ', 'tx')}
      ${cap('なつの ごごは ひやすのを やすむ')}`,
  };
  F['vnd-h-vacuum'] = {
    alt: 'しんくうだんねつざい。ガラスの ほそい いとの わたを、くうきを ぬいた ふくろに いれて、きんぞくの フィルムで つつむ',
    svg: `<rect x="70" y="40" width="180" height="90" rx="10" style="fill:#d8dcde;stroke:${DARK};stroke-width:2"/>
      <rect x="80" y="50" width="160" height="70" rx="6" style="fill:#f4ecd6"/>
      ${Array.from({ length: 12 }, (_, i) => `<path d="M${88 + i * 13} 60q6 10 0 20t0 20q-4 6 2 12" style="fill:none;stroke:#cdb98a;stroke-width:1.4"/>`).join('')}
      ${T(160, 152, 'くうき なし ＝ ねつが つたわりにくい', 'tx-s')}
      ${L('M240 40L250 30')}${T(250, 24, 'きんぞくの フィルム', 'tx-s')}
      ${L('M86 64L52 46')}${T(46, 40, 'ガラスの', 'tx-s', 'end')}${T(46, 54, 'わた', 'tx-s', 'end')}
      ${cap('ねつを とおさない かべ')}`,
  };
  F['vnd-h-energy'] = {
    alt: 'じはんき 1だいが 1ねんに つかう でんきは、2014ねんには 2005ねんより 52.5パーセント すくなく なった',
    svg: `<path d="M50 150H270" style="stroke:${DARK};stroke-width:1.5"/>
      <rect x="90" y="40" width="50" height="110" rx="4" style="fill:${C.gray}"/>${T(115, 166, '2005ねん', 'tx-s')}
      <rect x="180" y="98" width="50" height="52" rx="4" style="fill:${C.green}"/>${T(205, 166, '2014ねん', 'tx-s')}
      <path d="M170 95H240" style="stroke:${DARK};stroke-width:1;stroke-dasharray:3 3"/>${T(244, 91, 'はんぶん', 'tx-s', 'start')}
      ${cap('1だいの でんきは はんぶんより すくなく', 196)}`,
  };
  F['vnd-h-ac'] = {
    alt: 'エアコンの だんぼうは そとの ねつを へやへ はこぶ。じはんきは つめたい のみものから とった ねつを あたたかい のみものへ はこぶ。どちらも ねつを はこぶ きかい',
    svg: `<rect x="14" y="70" width="50" height="40" rx="4" style="fill:#e3e6e8;stroke:${EDGE};stroke-width:1.5"/><circle cx="39" cy="90" r="12" style="fill:none;stroke:${EDGE};stroke-width:2"/>${T(39, 128, 'そと', 'tx-s')}
      ${A('M70 90H100')}<rect x="106" y="56" width="44" height="68" rx="4" style="fill:#f6ddd2"/>${T(128, 94, 'へや', 'tx-s')}
      ${T(84, 40, 'エアコン', 'tx')}
      <rect x="176" y="70" width="40" height="40" rx="4" style="fill:#dce9f0"/>${can(189, 78, 14, 24, C.blue)}${A('M222 90H252')}<rect x="258" y="70" width="40" height="40" rx="4" style="fill:#f6ddd2"/>${can(271, 78, 14, 24, C.red)}
      ${T(238, 40, 'じはんき', 'tx')}
      ${cap('どちらも ねつを はこぶ')}`,
  };
  F['vnd-h-look'] = {
    alt: 'なつの じはんきと ふゆの じはんきで、あたたかい みほん（あかい ふだ）の かずを くらべる',
    svg: `${vm(46, 14, 0.85, { hot: () => false })}${T(88, 162, 'なつ', 'tx')}
      ${vm(190, 14, 0.85, { hot: i => i >= 3 })}${T(232, 162, 'ふゆ', 'tx')}
      ${cap('あかい ふだの かずを くらべる', 196)}`,
  };
  // ---------- じゅうしょの ステッカーと さいがい（vnd-a-） ----------
  F['vending-machine-address'] = {
    alt: 'じはんきに はって ある じゅうしょの ステッカー。110ばんや 119ばんで いまの ばしょを つたえる めじるし',
    svg: `${vm(110, 10, 1.1, { sticker: true, hot: i => i >= 6 })}
      ${lens(104, 128, 20)}
      ${L('M60 70H112')}${T(56, 62, 'じゅうしょの', 'tx-s', 'end')}${T(56, 76, 'ステッカー', 'tx-s', 'end')}`,
  };
  F['vnd-a-sticker'] = {
    alt: 'でんわで 110ばんを する ときに、ちかくの じはんきの ステッカーの じゅうしょを よんで つたえる',
    svg: `${vm(190, 20, 1.0, { sticker: true })}${adult(110, 60, 1.0, { shirt: C.green })}
      <rect x="128" y="60" width="10" height="18" rx="2" style="fill:${DARK}"/>
      ${say(10, 14, 120, 30, 'ここの じゅうしょは…', 96, 50)}
      ${L('M118 70Q170 100 202 128', 'thin dash')}
      ${walk(176)}${cap('ステッカーで ばしょを つたえる')}`,
  };
  F['vnd-a-start'] = {
    alt: 'しょうぼうちょうが じはんきの メーカーに たのんだ ことから、じゅうしょの ステッカーが はじまった',
    svg: `<rect x="20" y="50" width="70" height="80" rx="4" style="fill:#f0e2b0;stroke:${EDGE};stroke-width:1.5"/><rect x="30" y="64" width="14" height="14" style="fill:#ffffff"/><rect x="58" y="64" width="14" height="14" style="fill:#ffffff"/><rect x="42" y="100" width="20" height="30" style="fill:${C.red}"/>${T(55, 150, 'しょうぼうちょう', 'tx-s')}
      ${say(100, 40, 92, 28, 'おねがい', 120, 80)}${A('M100 96H180')}
      <path d="M190 130V70l26 16V70l26 16V70l26 16v44Z" style="fill:#e3e6e8;stroke:${EDGE};stroke-width:1.5"/>${T(230, 150, 'メーカー', 'tx-s')}
      <rect x="276" y="90" width="34" height="22" rx="2" style="fill:#ffffff;stroke:${C.red};stroke-width:2"/>${A('M270 100H274')}
      ${cap('たのみから はじまった')}`,
  };
  F['vnd-a-three'] = {
    alt: 'ばしょの めじるしは 3つ。じはんきの じゅうしょの ステッカー、でんちゅうの ばんごうふだ（やく 3メートル）、しんごうきの ばんごう（やく 1.5メートル）',
    svg: `${vm(10, 70, 0.7, { sticker: true })}${T(45, 196, 'じはんき', 'tx-s')}
      ${pole(130, 176, 160)}${T(146, 84, 'やく', 'tx-s', 'start')}${T(146, 98, '3メートル', 'tx-s', 'start')}
      ${signal(215, 176, 130)}${T(215, 196, 'しんごうき', 'tx-s')}${T(233, 136, 'やく', 'tx-s', 'start')}${T(233, 150, '1.5メートル', 'tx-s', 'start')}
      ${T(130, 196, 'でんちゅう', 'tx-s')}${walk(176)}`,
  };
  F['vnd-a-phone'] = {
    alt: 'けいたいでんわから 110ばんを すると、だいたいの ばしょも けいさつに じどうで しらされる',
    svg: `<rect x="50" y="50" width="56" height="96" rx="8" style="fill:${DARK}"/><rect x="56" y="60" width="44" height="72" rx="3" style="fill:#dce9f0"/>
      <path d="M78 76a10 10 0 0 1 10 10c0 8 -10 18 -10 18s-10 -10 -10 -18a10 10 0 0 1 10 -10z" style="fill:${C.red}"/><circle cx="78" cy="86" r="3.5" style="fill:#ffffff"/>
      ${[1, 2, 3].map(i => `<path d="M${118 + i * 10} ${80 - i * 8}q${8 + i * 3} ${18 + i * 8} 0 ${36 + i * 16}" style="fill:none;stroke:${C.purple};stroke-width:2"/>`).join('')}
      <path d="M200 140V80l40 -24l40 24v60Z" style="fill:#e3e6e8;stroke:${EDGE};stroke-width:1.5"/>${T(240, 110, 'けいさつ', 'tx-s')}
      ${cap('だいたいの ばしょも つたわる')}`,
  };
  F['vnd-a-landmark'] = {
    alt: 'まちじゅうに あって うごかない じはんき、でんちゅう、しんごうきに じゅうしょや ばんごうが ついて いて、めじるしに なる',
    svg: `<rect x="20" y="20" width="280" height="150" rx="8" style="fill:#f4efe2"/>
      <path d="M20 95H300M160 20V170" style="stroke:#d9d6cc;stroke-width:16"/>
      ${vm(54, 40, 0.3)}<rect x="40" y="38" width="10" height="8" style="fill:#ffffff;stroke:${C.red};stroke-width:1.5"/>
      ${pole(196, 80, 50)}${pole(268, 160, 50)}
      ${signal(130, 150, 40)}
      ${vm(220, 112, 0.3)}
      ${T(70, 140, 'うごかない もの', 'tx-s')}
      ${cap('うごかない ものは めじるし')}`,
  };
  F['vnd-a-free'] = {
    alt: 'じしんや ていでんの ときに、むりょうで のみものを だす じはんき',
    svg: `${vm(110, 14, 1.05, { free: true, hot: i => i >= 6 })}
      <path d="M50 40l10 10l-10 10l10 10M270 40l-10 10l10 10l-10 10" style="fill:none;stroke:${EDGE};stroke-width:2.4"/>
      ${kid(256, 112, 0.8, { shirt: C.yellow })}${can(234, 150, 12, 18, C.blue)}
      ${cap('さいがいの ときに むりょうで')}`,
  };
  F['vnd-a-wire'] = {
    alt: 'ひじょうようの かぎで とびらを あけ、れつごとの くろい ワイヤーを ひくと、その れつの のみものが ぜんぶ でて くるので ふくろや はこで うける',
    svg: `<rect x="40" y="16" width="120" height="150" rx="6" style="fill:${BODY};stroke:${EDGE};stroke-width:2"/>
      ${[0, 1, 2].map(c => `<rect x="${52 + c * 34}" y="24" width="26" height="110" rx="3" style="fill:#ffffff;stroke:${EDGE};stroke-width:1"/>` + [0, 1, 2, 3].map(r => `<rect x="${55 + c * 34}" y="${30 + r * 26}" width="20" height="22" rx="4" style="fill:${CANS[c]}"/>`).join('')).join('')}
      <path d="M100 138Q140 150 190 132" style="fill:none;stroke:${DARK};stroke-width:2.5"/>${hand(190, 126)}
      <path d="M170 40h20l6 -6h8v12h-8l-6 -6" style="fill:${C.yellow}"/>${T(212, 30, 'ひじょうようの かぎ', 'tx-s', 'start')}
      <rect x="210" y="146" width="70" height="30" rx="3" style="fill:#d8c4a0"/>${can(226, 128, 12, 18, C.red)}${can(250, 134, 12, 18, C.red)}
      ${T(244, 110, 'ワイヤーを ひく', 'tx-s')}
      ${cap('れつごと ぜんぶ でる', 196)}`,
  };
  F['vnd-a-heavy'] = {
    alt: 'じはんきは おもい ぶひんを したの ほうに おいて、どっしり あんていさせて いる',
    svg: `<rect x="110" y="16" width="100" height="160" rx="6" style="fill:${BODY};stroke:${EDGE};stroke-width:2"/>
      <rect x="118" y="130" width="84" height="38" rx="4" style="fill:#6b6a66"/>${T(160, 154, 'おもい ぶひん', 'tx-w')}
      ${A('M160 98V124')}
      ${walk(176)}${ok(260, 60, 16)}${T(260, 96, 'たおれにくい', 'tx-s')}
      ${cap('おもい ものは したに', 196)}`,
  };
  F['vnd-a-look'] = {
    alt: 'ほどうから じはんきの じゅうしょの ステッカーと、でんちゅうの ばんごうふだを さがして くらべる',
    svg: `${vm(30, 26, 1.0, { sticker: true })}${kid(170, 98, 1, { shirt: C.yellow })}${pole(270, 176, 160)}
      ${L('M160 92Q100 110 72 124', 'thin dash')}${L('M180 92Q230 80 262 76', 'thin dash')}
      ${walk(176)}${cap('ほどうから 2つを さがす', 196)}`,
  };
  // ---------- れきし（vnd-hi-） ----------
  F['vending-machine-history'] = {
    alt: '1904ねんに たわらや たかしちが つくった、きってと はがきを うる きの きかい。でんきを つかわず、いれた こうかで からくりが うごく',
    svg: `${woodbox(110, 26, 1.1)}${coin(140, 14, 8, COPPER)}${A('M150 14H160')}
      ${stamp(234, 108)}${card(262, 98)}${A('M200 140Q220 140 232 126')}
      ${T(64, 80, 'からくり', 'tx-s')}${L('M76 84L136 98')}
      ${T(60, 160, '1904ねん', 'tx')}`,
  };
  F['vnd-hi-heron'] = {
    alt: '1せいきの ヘロンの きかい。おかねが さらに おちると、てこが かたむいて べんが ひらき、せいすいが でる',
    svg: `<rect x="60" y="30" width="120" height="130" rx="8" style="fill:#e8dcc4;stroke:#7a5a3c;stroke-width:2"/>
      ${coin(100, 22, 7, COPPER)}${A('M100 32V58')}
      <path d="M80 70h40" style="stroke:${DARK};stroke-width:3"/><path d="M120 70L170 60" style="stroke:${C.brown};stroke-width:4;stroke-linecap:round"/><circle cx="120" cy="70" r="4" style="fill:${DARK}"/>
      <path d="M160 60V110" style="stroke:${DARK};stroke-width:2"/>
      <path d="M180 120h30" style="stroke:${EDGE};stroke-width:5"/><path d="M212 124q4 14 0 28" style="fill:none;stroke:${C.water};stroke-width:4"/>
      ${T(100, 92, 'てこ', 'tx-s')}${T(70, 18, 'おかね', 'tx-s', 'end')}${T(250, 150, 'せいすい', 'tx-s')}
      ${cap('1せいき ヘロンの きかい')}`,
  };
  F['vnd-hi-london'] = {
    alt: '19せいきの おわり、ロンドンの えきの ホームに はがきを うる きかい。1888ねん、ニューヨークの えきに ガムを うる きかい',
    svg: `<rect x="40" y="40" width="70" height="100" rx="4" style="fill:#7a6a58"/>${card(64, 64)}${T(75, 30, 'ロンドン', 'tx-s')}${T(75, 160, 'はがき', 'tx-s')}
      <path d="M10 140H140" style="stroke:${DARK};stroke-width:3"/>
      <rect x="210" y="40" width="70" height="100" rx="4" style="fill:${C.red}"/><rect x="226" y="60" width="38" height="30" rx="3" style="fill:#ffffff"/>${T(245, 80, 'ガム', 'tx-s')}
      ${T(245, 30, 'ニューヨーク', 'tx-s')}${T(245, 160, '1888ねん', 'tx-s')}
      <path d="M180 140H310" style="stroke:${DARK};stroke-width:3"/>
      ${cap('えきに おかれた きかい', 196)}`,
  };
  F['vnd-hi-1904'] = {
    alt: '1904ねん、たわらや たかしちの きってと はがきを うる きの きかい。にほんに のこって いる いちばん ふるい じはんきと いわれる',
    svg: `${woodbox(40, 30, 1.05)}${stamp(170, 60)}${card(200, 54)}${T(210, 110, 'きってと はがき', 'tx-s')}
      ${T(210, 140, 'たわらや たかしち', 'tx')}${T(210, 160, '1904ねん', 'tx-s')}
      ${cap('でんきを つかわない からくり')}`,
  };
  F['vnd-hi-1911'] = {
    alt: '1911ねん、2だいめの きかいで とっきょ だい1942ごうを とった。たわらやは さいしょの てつの あかい ポストも つくった',
    svg: `<rect x="40" y="30" width="110" height="130" rx="4" style="fill:#fbf7ec;stroke:${EDGE};stroke-width:1.5"/>${T(95, 60, 'とっきょ', 'tx')}${T(95, 84, 'だい1942ごう', 'tx-s')}<circle cx="95" cy="124" r="16" style="fill:none;stroke:${C.red};stroke-width:2"/>
      <rect x="210" y="50" width="50" height="90" rx="25" style="fill:${C.red}"/><rect x="204" y="42" width="62" height="14" rx="7" style="fill:${C.red}"/><rect x="222" y="86" width="26" height="5" style="fill:${DARK}"/>
      ${T(235, 160, 'あかい ポスト', 'tx-s')}
      ${cap('1911ねん とっきょ、ポストも')}`,
  };
  F['vnd-hi-boom'] = {
    alt: 'せんごに じはんきが まちに ふえ、1960ねんだいに あかい じはんき、1970ねんだいに つめたいと あたたかいを 1だいで うる じはんきで いっきに ふえた',
    svg: `${vm(30, 20, 0.9, { body: '#f0cfc6', band: C.red })}${T(75, 176, '1960ねんだい', 'tx-s')}
      ${A('M134 90H178')}
      ${vm(190, 20, 0.9, { hot: i => i % 4 >= 2 })}${T(235, 176, '1970ねんだい', 'tx-s')}${heat(300, 60, 1)}${snow(184, 40, 7)}
      ${cap('せんごに まちに ふえた', 196)}`,
  };
  F['vnd-hi-1982'] = {
    alt: '1982ねん、じはんきが ひろまって、500えんさつに かわって 500えんだまが でた',
    svg: `${bill(30, 70, 80, 40)}${T(70, 130, '500えんさつ', 'tx-s')}
      ${A('M120 90H150')}${coin(180, 90, 26, SILVER, '500')}${T(180, 132, '500えんだま', 'tx-s')}
      ${A('M214 90H234')}${vm(244, 40, 0.6)}
      ${cap('1982ねん じはんきの ための こうか')}`,
  };
  F['vnd-hi-1999'] = {
    alt: '1999ねん、けずった がいこくの こうかで ほんものの 500えんだまを とる じけんが おおく おき、2000ねんに 500えんだまの きんぞくを かえた',
    svg: `${coin(50, 70, 20, '#b9b9b0')}<path d="M30 40l40 0" style="stroke:${DARK};stroke-width:3"/>${T(50, 110, '1999ねん', 'tx-s')}${T(50, 126, 'けずった こうか', 'tx-s')}
      ${A('M80 70H110')}${vm(118, 22, 0.7)}${T(153, 140, 'すりかえ', 'tx-s')}
      ${A('M196 70H226')}${coin(260, 70, 22, GOLD)}${T(260, 110, '2000ねん', 'tx-s')}${T(260, 126, 'きんぞくを かえる', 'tx-s')}
      ${cap('にせものとの きょうそう', 196)}`,
  };
  F['vnd-hi-pump'] = {
    alt: 'ヒーターで あたためる じはんきから、ひやした ねつを つかう ヒートポンプの じはんきへ。2013ねんには およそ はんぶんが ヒートポンプしき',
    svg: `<rect x="30" y="50" width="90" height="90" rx="6" style="fill:#f6ddd2"/><path d="M44 120q6 -10 12 0t12 0t12 0t12 0" style="fill:none;stroke:${C.red};stroke-width:3"/>${T(75, 80, 'ヒーター', 'tx-s')}
      ${A('M128 95H168')}
      <rect x="176" y="50" width="120" height="90" rx="6" style="fill:#f4efe2"/><rect x="184" y="60" width="46" height="70" rx="4" style="fill:#dce9f0"/><rect x="242" y="60" width="46" height="70" rx="4" style="fill:#f6ddd2"/>
      <path d="M210 70Q236 46 264 70" style="fill:none;stroke:${HEAT};stroke-width:2.6;marker-end:url(#ah)"/>${T(236, 156, 'ヒートポンプ', 'tx-s')}
      ${cap('2013ねんには およそ はんぶん')}`,
  };
  F['vnd-hi-2013'] = {
    alt: 'それまでの じはんきは ふゆの でんきの 6わり いじょうが ヒーター。2013ねんに ヒーターを つかわない じはんきの かいはつが はじまり、1ねんの でんきを 45パーセント へらした',
    svg: `<rect x="40" y="50" width="240" height="30" rx="5" style="fill:#e3e6e8"/><rect x="40" y="50" width="146" height="30" rx="5" style="fill:${C.red}"/>${T(113, 70, 'ヒーター', 'tx-w')}${T(160, 40, 'ふゆの でんき（それまで）', 'tx-s')}
      <rect x="40" y="120" width="240" height="30" rx="5" style="fill:#e3e6e8"/>${T(160, 140, 'ヒーター なし', 'tx')}${T(160, 112, '2013ねん〜 かいはつ', 'tx-s')}
      ${cap('6わり いじょうが ヒーターだった', 190)}`,
  };
  F['vnd-hi-sake'] = {
    alt: 'そとに おいた おさけの じはんきは だれでも かえて しまう。1995ねんに なくす ことを きめ、2024ねんには 9313だいに なった',
    svg: `${vm(24, 30, 0.8, { body: '#e7dccb', band: C.brown, cans: [C.yellow, C.yellow, C.brown, C.brown, C.yellow, C.brown, C.yellow, C.brown] })}${ng(64, 90, 30)}${T(64, 168, 'そとの おさけの じはんき', 'tx-s')}
      <path d="M150 150H300" style="stroke:${DARK};stroke-width:1.5"/>
      <rect x="170" y="40" width="40" height="110" rx="4" style="fill:${C.gray}"/>${T(190, 166, '1996ねん', 'tx-s')}${T(190, 32, '17まんだい いじょう おおい', 'tx-s')}
      <rect x="250" y="144" width="40" height="6" rx="2" style="fill:${C.brown}"/>${T(270, 136, '9313だい', 'tx-s')}${T(270, 166, '2024ねん', 'tx-s')}
      ${cap('だれでも かえる じはんきを へらす', 192)}`,
  };
  F['vnd-hi-table'] = {
    alt: 'ねんぴょう。1せいき ヘロン、1888ねん ガムの きかい、1904ねん たわらや たかしち、1982ねん 500えんだま、2013ねん ヒーターなしの じはんき',
    svg: `<path d="M20 90H300" style="stroke:${DARK};stroke-width:2"/>
      ${[['1せいき', 'ヘロン', 30], ['1888', 'ガム', 90], ['1904', 'たわらや', 150], ['1982', '500えん', 215], ['2013', 'ヒーターなし', 280]].map(([y, w, x], i) => `<circle cx="${x}" cy="90" r="7" style="fill:${[C.brown, C.red, C.brown, C.yellow, C.orange][i]}"/>${T(x, 70 - (i % 2) * 22, y, 'tx-s')}${T(x, 118 + (i % 2) * 22, w, 'tx-s')}`).join('')}
      ${cap('すこしずつ いまの かたちに')}`,
  };
  F['vnd-hi-look'] = {
    alt: 'じはんきの おかねを いれる くちを かぞえる。こうか、おさつ、カードや スマホ',
    svg: `${vm(30, 20, 1.0)}
      ${L('M122 94H176')}${coin(196, 60, 12, SILVER)}${T(226, 64, 'こうか', 'tx-s', 'start')}
      ${L('M122 113H176')}${bill(180, 96, 34, 18)}${T(226, 110, 'おさつ', 'tx-s', 'start')}
      <rect x="186" y="132" width="22" height="34" rx="4" style="fill:${DARK}"/>${T(226, 152, 'カード・スマホ', 'tx-s', 'start')}
      ${cap('いれぐちは いくつ？', 194)}`,
  };
  // ---------- ことば（vnd-w-） ----------
  F['vending-machine-words'] = {
    alt: '「じどうはんばいき」を みじかく して「じはんき」',
    svg: `${box(30, 50, 260, 44, '#e3e6e8')}${T(160, 79, 'じどう はんばい き', 'tx-b')}
      ${A('M160 102V126')}
      ${box(90, 134, 140, 40, '#dce9f0')}${T(160, 160, 'じはんき', 'tx-b')}`,
  };
  F['vnd-w-parts'] = {
    alt: '「じどう（ひとりでに うごく）」＋「はんばい（うる）」＋「き（きかい）」',
    svg: `${chip(60, 80, 'じどう', '#e3e6e8', 34, 'tx')}${T(110, 86, '＋', 'tx-b')}${chip(160, 80, 'はんばい', '#f6ddd2', 34, 'tx')}${T(210, 86, '＋', 'tx-b')}${chip(260, 80, 'き', '#dce9f0', 34, 'tx')}
      ${T(60, 134, 'ひとりでに', 'tx-s')}${T(160, 134, 'うる', 'tx-s')}${T(260, 134, 'きかい', 'tx-s')}
      ${cap('3つの ことばの くみあわせ')}`,
  };
  F['vnd-w-meiji'] = {
    alt: 'いまは「うごく」の じを つかう「じどう」。めいじの なまえは、ひとが「はたらく」の じを つかった「じどう」だった',
    svg: `<circle cx="80" cy="76" r="26" style="fill:none;stroke:${EDGE};stroke-width:8;stroke-dasharray:8 6"/>${T(80, 130, 'いま：うごく', 'tx')}
      <circle cx="236" cy="76" r="26" style="fill:none;stroke:${C.brown};stroke-width:8;stroke-dasharray:8 6"/>${kid(236, 60, 0.5, { shirt: C.yellow })}${T(236, 130, 'めいじ：はたらく', 'tx')}
      ${cap('むかしは ひとが「はたらく」の じ')}`,
  };
  F['vnd-w-vend'] = {
    alt: 'ラテンごの ウェヌム（うりもの）と ダーレ（あたえる）が くっついて ウェンデレ（うる）、そこから えいごの ベンド',
    svg: `${chip(56, 60, 'ウェヌム', '#f6ddd2', 32, 'tx-s')}${T(56, 108, 'うりもの', 'tx-s')}${T(104, 66, '＋', 'tx-b')}${chip(152, 60, 'ダーレ', '#dce9f0', 32, 'tx-s')}${T(152, 108, 'あたえる', 'tx-s')}
      ${A('M190 60H214')}${chip(258, 60, 'ベンド', '#f0e2b0', 34, 'tx')}${T(258, 108, 'うる', 'tx-s')}
      ${T(160, 150, 'ラテンご → えいご', 'tx-s')}
      ${cap('うりものとして さしだす')}`,
  };
  F['vnd-w-1889'] = {
    alt: 'ことばの きろく。1613ねんに ベンド、1888ねんに ガムの きかい、1889ねんに ベンディング・マシーン',
    svg: `<path d="M30 90H290" style="stroke:${DARK};stroke-width:2"/>
      <circle cx="60" cy="90" r="7" style="fill:${C.brown}"/>${T(60, 70, '1613ねん', 'tx-s')}${T(60, 118, 'ベンド', 'tx-s')}
      <circle cx="190" cy="90" r="7" style="fill:${C.red}"/>${T(190, 70, '1888ねん', 'tx-s')}${T(190, 118, 'ガムの きかい', 'tx-s')}
      <circle cx="262" cy="90" r="7" style="fill:${C.blue}"/>${T(262, 52, '1889ねん', 'tx-s')}${T(262, 140, 'ベンディング', 'tx-s')}${T(262, 154, 'マシーン', 'tx-s')}
      ${cap('きかいの すぐ あとに ことば')}`,
  };
  F['vnd-w-venal'] = {
    alt: 'おなじ ウェヌム（うりもの）から、えいごの ビーナル（おかねで うごく）も うまれた',
    svg: `${chip(70, 80, 'ウェヌム', '#f6ddd2', 34, 'tx-s')}${T(70, 134, 'うりもの', 'tx-s')}
      ${A('M110 66L170 44')}${A('M110 94L170 116')}
      ${chip(214, 40, 'ベンド', '#f0e2b0', 28, 'tx-s')}${T(268, 44, 'うる', 'tx-s', 'start')}
      ${chip(214, 124, 'ビーナル', '#e3e6e8', 30, 'tx-s')}${T(250, 158, 'おかねで うごく', 'tx-s')}
      ${cap('おなじ ねっこの ことば', 194)}`,
  };
  F['vnd-w-vendor'] = {
    alt: 'じはんきの せかいでは、きかいを「ベンダー」と よぶ ことが ある',
    svg: `${vm(110, 14, 1.0)}${say(214, 40, 90, 30, 'ベンダー', 200, 80)}
      ${cap('ぎょうかいの よびかた ベンダー')}`,
  };
  F['vnd-w-count'] = {
    alt: 'しなものを うる じはんきと、サービスを うる じどうサービスきを あわせて かぞえる。2023ねんの おわりに 393まんだい',
    svg: `${vm(30, 30, 0.7)}${T(65, 152, 'しなものを うる', 'tx-s')}${T(124, 90, '＋', 'tx-b')}
      <rect x="150" y="30" width="70" height="105" rx="6" style="fill:#e3e6e8;stroke:${EDGE};stroke-width:2"/><rect x="160" y="42" width="50" height="34" rx="3" style="fill:#dce9f0"/>${T(185, 152, 'サービスを うる', 'tx-s')}
      ${T(270, 90, '393まん', 'tx')}${T(270, 106, 'だい', 'tx-s')}
      ${cap('あわせて かぞえる', 194)}`,
  };
  F['vnd-w-law'] = {
    alt: 'くにの きまりの なかの じどうはんばいき。おさけの じどうはんばいき、しょうエネほうの とくていきき',
    svg: `<rect x="40" y="30" width="110" height="130" rx="4" style="fill:#fbf7ec;stroke:${EDGE};stroke-width:1.5"/>${T(95, 66, 'おさけの', 'tx-s')}${T(95, 82, 'じどう', 'tx-s')}${T(95, 98, 'はんばいき', 'tx-s')}${T(95, 140, 'こくぜいちょう', 'tx-s')}
      <rect x="170" y="30" width="110" height="130" rx="4" style="fill:#fbf7ec;stroke:${EDGE};stroke-width:1.5"/>${T(225, 66, 'しょうエネほう', 'tx-s')}${T(225, 90, 'とくてい きき', 'tx-s')}${T(225, 140, 'のみものの じはんき', 'tx-s')}
      ${cap('きまりの なかの ことば')}`,
  };
  F['vnd-w-look'] = {
    alt: 'じはんきの からだや おかねの いれぐちの まわりに かいて ある ことばを さがす',
    svg: `${vm(110, 14, 1.0)}${lens(190, 96, 20)}${lens(130, 40, 18)}
      ${T(60, 100, 'なんて', 'tx-s')}${T(60, 116, 'かいて ある？', 'tx-s')}
      ${cap('かいて ある ことばを さがす')}`,
  };
})();
