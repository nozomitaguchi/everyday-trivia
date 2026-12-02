// おへそ: さいたいけつ（trivia/navel-cord-blood.md）
// へそのおと たいばんに のこった ち → ちを つくる もとの さいぼう → ちの びょうきの ちりょう → きった あとに あつめる
// → どうい・きょうりょくする びょういん → マイナス196ど → HLA → りょうが すくない → 1988ねん → にほん → 6つの バンク → けんすう
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const N = window.AHA_NAVEL;
  const M = window.AHA_NAVEL2;
  if (!N || !M) return;
  const { T, go, line, cord, placenta, kidFront, RED, PUR, YEL, BRN, SKIN, SKL, WATER, PINK, INK, GRAY, GREEN } = N;
  const { card, person, clamp, cordH, baby, babyNavel, BLUE, ORANGE, PALE } = M;
  const TL = window.AHA_TIMELINE || (() => ({ svg: '' }));

  // ちの ふくろ（バッグ）
  const bag = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-22 -34H22V26C22 34 -22 34 -22 26Z" style="fill:${o.frozen ? '#e8eef2' : '#fffdf8'};stroke:${INK};stroke-width:1.4"/>
    <path d="M-18 -10H18V24C18 30 -18 30 -18 24Z" style="fill:${RED};opacity:${o.frozen ? 0.6 : 0.85}"/>
    <path d="M0 -34V-46" style="stroke:${INK};stroke-width:2"/>
    ${o.frozen ? `<path d="M-10 6l4 4M8 0l3 5M-2 16l4 3" style="stroke:#fff;stroke-width:1.6"/>` : ''}</g>`;
  // ちの さいぼう
  const rbc = (x, y, r = 9) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.8}" style="fill:${RED};stroke:#8a3f33;stroke-width:1"/><ellipse cx="${x}" cy="${y}" rx="${r * 0.4}" ry="${r * 0.3}" style="fill:#e08a78"/>`;
  const wbc = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#f2f0fa;stroke:${PUR};stroke-width:1.4"/><path d="M${x - 4} ${y - 2}q3 -4 6 0q3 4 0 6" style="fill:none;stroke:${PUR};stroke-width:2"/>`;
  const plt = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3" style="fill:${YEL};stroke:#a5832a;stroke-width:1"/>`;
  const stem = (x, y, r = 16) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${GREEN};opacity:.85;stroke:${INK};stroke-width:1.4"/><circle cx="${x}" cy="${y}" r="${r * 0.4}" style="fill:#d6eadf"/>`;
  // びょういんの たてもの
  const hospital = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-36" y="-60" width="72" height="60" style="fill:#fffdf8;stroke:${INK};stroke-width:1.4"/>
    <rect x="-8" y="-52" width="16" height="16" style="fill:${RED}"/><path d="M0 -50V-38M-6 -44H6" style="stroke:#fff;stroke-width:3"/>
    ${[-24, 12].map(dx => `<rect x="${dx}" y="-28" width="12" height="12" style="fill:#cde2e8;stroke:${INK};stroke-width:1"/>`).join('')}
    <rect x="-6" y="-16" width="12" height="16" style="fill:#c9a57a;stroke:${INK};stroke-width:1"/></g>`;

  // ---------- いちばん うえ ----------
  F['navel-cord-blood'] = {
    alt: 'へその おと たいばんに のこった あかちゃんの ち「さいたいけつ」には、ちを つくる もとの さいぼうが たくさん。あつめて こおらせ、ちの びょうきの ひとの ちりょうに つかう',
    box: '0 0 320 200',
    svg: `
      ${placenta(52, 78, 0.9, 0)}
      ${cord('M80 82C100 70 110 96 128 86', 7)}
      ${T(66, 128, 'たいばんと へそのお', 'tx-s')}
      ${go('M138 84L160 84', GRAY, 2.5)}
      ${bag(192, 92, 1)}
      ${T(192, 150, 'あつめる', 'tx-s')}
      ${go('M222 84L244 84', GRAY, 2.5)}
      ${hospital(280, 120, 0.8)}
      ${T(280, 150, 'ちりょうに', 'tx-s')}
      ${T(160, 186, 'いらなく なった ちが、ひとを たすける', 'tx-s')}`,
  };

  F['ncb-what'] = {
    alt: 'へその お（さいたい）と たいばんに ながれる あかちゃんの ちを「さいたいけつ」と いう。へその おの なかの 3ぼんの ちの みちに のこって いた ち',
    box: '0 0 320 180',
    svg: `
      ${placenta(60, 90, 1, 0)}
      ${cordH(94, 290, 90, 14)}
      <circle cx="200" cy="90" r="34" style="fill:#fffdf8;stroke:${INK};stroke-width:1.4"/>
      <circle cx="200" cy="90" r="26" style="fill:#e4eef1;stroke:#7f9fae;stroke-width:1.2"/>
      <circle cx="200" cy="80" r="8" style="fill:${RED}"/><circle cx="190" cy="98" r="5" style="fill:${PUR}"/><circle cx="210" cy="98" r="5" style="fill:${PUR}"/>
      ${T(60, 140, 'たいばん', 'tx-s')}${T(200, 146, 'へそのおの 3ぼんの ちの みち', 'tx-s')}
      ${T(160, 30, 'のこった ち＝さいたいけつ', 'tx')}`,
  };

  F['ncb-stem'] = {
    alt: 'さいたいけつには、せっけっきゅう・はっけっきゅう・けっしょうばんを つくりだす「ぞうけつかんさいぼう」が たくさん はいって いる',
    box: '0 0 320 200',
    svg: `
      ${stem(70, 100, 26)}
      ${T(70, 150, 'ぞうけつかんさいぼう', 'tx-s')}
      ${go('M102 90L180 50', GRAY, 2)}${go('M104 100L180 100', GRAY, 2)}${go('M102 110L180 150', GRAY, 2)}
      ${rbc(204, 50, 12)}${T(226, 55, 'せっけっきゅう', 'tx-s', 'start')}
      ${wbc(204, 100, 12)}${T(226, 105, 'はっけっきゅう', 'tx-s', 'start')}
      ${plt(204, 150)}${plt(196, 156)}${T(226, 155, 'けっしょうばん', 'tx-s', 'start')}
      ${T(160, 192, 'ちの いろいろな さいぼうの もと', 'tx-s')}`,
  };

  F['ncb-patients'] = {
    alt: 'さいたいけつは、はっけつびょうや さいせいふりょうせいひんけつなど、ちの びょうきの ひとの ちりょうに つかう。からだに いれて、あたらしい ちを つくれるように する',
    box: '0 0 320 200',
    svg: `
      ${bag(70, 70, 1)}
      ${line('M70 100V130C70 150 120 150 140 140', INK, 1.6)}
      <rect x="140" y="120" width="160" height="40" rx="10" style="fill:#e4eef1;stroke:${INK};stroke-width:1.4"/>
      <circle cx="166" cy="110" r="16" style="fill:${SKIN};stroke:${SKL};stroke-width:1.4"/>
      ${stem(230, 140, 9)}${rbc(256, 140, 7)}${rbc(274, 136, 7)}
      ${T(220, 60, 'あたらしい ちを', 'tx-s')}${T(220, 78, 'つくれるように', 'tx-s')}
      ${T(160, 192, 'ちの びょうきの ちりょう（さいたいけついしょく）', 'tx-s')}`,
  };

  F['ncb-collect'] = {
    alt: 'あかちゃんが ぶじに うまれて、へその おを きりはなした あとに、へその おと たいばんに のこった ちを あつめる。あかちゃんにも おかあさんにも いたみは ない',
    box: '0 0 320 200',
    svg: (() => {
      const [bx, by] = babyNavel(70, 80, 0.9);
      return `
      ${baby(70, 80, 0.9)}
      ${cord(`M${bx} ${by}C${bx + 10} ${by + 6} ${bx + 20} ${by + 4} ${bx + 26} ${by + 2}`, 6)}
      ${clamp(bx + 28, by + 2, 0)}
      ${T(70, 140, 'うまれて、きった あと', 'tx-s')}
      ${clamp(156, by + 2, 0)}
      ${cordH(160, 226, by + 2, 7)}
      ${placenta(256, by + 2, 0.75, 0)}
      ${line('M222 110V142', INK, 1.6)}
      ${bag(222, 168, 0.6)}
      ${T(268, 168, 'あつめる', 'tx-s', 'start')}
      ${T(160, 30, 'いたく ない', 'tx')}`;
    })(),
  };

  F['ncb-consent'] = {
    alt: 'ていきょうには おかあさんの どういが ひつよう。どこの びょういんでも できるわけでは なく、こうてきな さいたいけつバンクに ていきょうできる さんかの しせつで おさんを する ばあいに かぎられる',
    box: '0 0 320 200',
    svg: `
      <rect x="30" y="30" width="110" height="140" rx="6" style="fill:#fffdf8;stroke:${INK};stroke-width:1.4"/>
      ${T(85, 56, 'どういしょ', 'tx')}
      ${line('M44 76H126M44 92H126M44 108H110', '#cfc6b4', 2)}
      <path d="M50 140l10 10l20 -24" style="fill:none;stroke:${GREEN};stroke-width:4;stroke-linecap:round"/>
      ${T(85, 188, 'おかあさんの どうい', 'tx-s')}
      ${hospital(236, 130, 1.2)}
      ${T(236, 168, 'バンクと きょうりょくする', 'tx-s')}${T(236, 186, 'びょういんだけ', 'tx-s')}`,
  };

  F['ncb-freeze'] = {
    alt: 'あつめた さいたいけつは、えきたいちっその なかで、マイナス196どで こおらせて とって おく。こうてきな バンクでは さいだい 10ねんかん',
    box: '0 0 320 200',
    svg: `
      <rect x="90" y="40" width="140" height="130" rx="20" style="fill:#e4eef1;stroke:${INK};stroke-width:1.6"/>
      <rect x="80" y="30" width="160" height="22" rx="8" style="fill:#c9d4d9;stroke:${INK};stroke-width:1.4"/>
      ${bag(130, 116, 0.8, { frozen: true })}${bag(190, 116, 0.8, { frozen: true })}
      ${[0, 1, 2].map(i => `<path d="M${110 + i * 50} 70q6 -8 0 -16" style="fill:none;stroke:#b8c2c6;stroke-width:2"/>`).join('')}
      ${T(160, 192, 'マイナス196ど・さいだい10ねん', 'tx')}
      ${T(270, 100, 'えきたい', 'tx-s')}${T(270, 118, 'ちっそ', 'tx-s')}`,
  };

  F['ncb-hla'] = {
    alt: 'さいたいけついしょくは、こつずいの いしょくと ちがって、はっけっきゅうの かた（エイチエルエー）が ぜんぶ いっちしなくても よい。こおらせて あるので すばやく とどけられる',
    box: '0 0 320 200',
    svg: `
      ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${30 + i * 26}" y="40" width="20" height="30" rx="4" style="fill:${['#6a98bd', '#e09d62', '#8f83bf', '#2e8a63', '#e3aab2', '#e5b844'][i]}"/>`).join('')}
      ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${30 + i * 26}" y="80" width="20" height="30" rx="4" style="fill:${i === 2 ? '#c9c2b4' : ['#6a98bd', '#e09d62', '#8f83bf', '#2e8a63', '#e3aab2', '#e5b844'][i]}"/>`).join('')}
      ${T(30, 30, 'かた（エイチエルエー）', 'tx-s', 'start')}
      ${T(105, 134, 'ぜんぶ あわなくても よい', 'tx-s')}
      ${go('M210 90L240 90', GRAY, 2.5)}
      ${hospital(280, 110, 0.8)}
      ${T(270, 134, 'すばやく', 'tx-s')}${T(270, 152, 'とどく', 'tx-s')}
      ${T(160, 188, 'こおらせて あるから すぐ だせる', 'tx-s')}`,
  };

  F['ncb-small'] = {
    alt: '1にんの あかちゃんから あつめられる りょうは すくないので、からだの おおきな おとなには たりず、つかえない ことが ある',
    box: '0 0 320 200',
    svg: `
      ${bag(70, 100, 0.9)}
      ${T(70, 160, 'すこし', 'tx-s')}
      ${kidFront(170, 180, 0.9, { shirt: GREEN })}
      ${T(170, 196, 'こども', 'tx-s')}
      ${kidFront(260, 186, 1.35, { shirt: BLUE, hair: '#4a3a2e' })}
      ${T(90, 30, 'おとなには たりない ことも', 'tx-s')}`,
  };

  F['ncb-1988'] = {
    alt: 'さいしょの さいたいけつの いしょくは 1988ねん10がつ。ファンコニひんけつの おとこのこに、いもうとの こおらせて おいた さいたいけつを いしょく。あかちゃんの いもうとから こつずいを とらずに すんだ',
    box: '0 0 320 200',
    svg: `
      ${kidFront(70, 180, 1.1, { shirt: BLUE })}
      ${T(70, 196, 'おにいちゃん', 'tx-s')}
      ${bag(160, 96, 0.9, { frozen: true })}
      ${go('M216 96L194 96', GRAY, 2)}${go('M130 96L104 96', GRAY, 2)}
      ${T(160, 30, '1988ねん10がつ', 'tx')}
      ${baby(260, 110, 0.7)}
      ${T(254, 160, 'いもうと', 'tx-s')}
      ${T(254, 178, 'こつずいを とらずに', 'tx-s')}`,
  };

  F['ncb-japan'] = TL([
    { y: '1994', t: 'にほんで はじめての', t2: 'さいたいけついしょく（かぞく）', c: 'pale' },
    { y: '1995', t: 'かながわと きんきに', t2: 'さいたいけつバンク', c: 'blue' },
    { y: '1997', t: 'かぞくでない ひとどうしの', t2: 'いしょくが はじまる', c: 'green' },
    { y: '2014', t: 'あたらしい ほうりつが', t2: 'すべて うごきだす', c: 'orange' },
    { y: '2021', t: 'かぞくでない ひとどうしで', t2: 'あわせて 2まんけん', c: 'red' },
  ], 'にほんの さいたいけついしょく：1994ねん はじめて（かぞくの あいだ）、1995ねん バンク、1997ねん かぞくでない ひとどうし、2014ねん ほうりつ、2021ねん あわせて 2まんけん');

  F['ncb-banks'] = {
    alt: 'さいたいけつを とって おいて とどける しごとには、こうせいろうどうだいじんの きょかが いる。きょかを うけた バンクは ぜんこくに 6かしょ：ほっかいどう・かんとうこうしんえつ・ちゅうぶ・きんき・ひょうご・きゅうしゅう',
    box: '0 0 320 210',
    svg: `
      ${[['ほっかいどう', 260, 40], ['かんとう', 236, 96], ['ちゅうぶ', 186, 116], ['きんき', 146, 136], ['ひょうご', 106, 120], ['きゅうしゅう', 56, 168]].map(([n, x, y]) => `<circle cx="${x}" cy="${y}" r="9" style="fill:${RED};stroke:${INK};stroke-width:1.2"/>${T(x, y - 14, n, 'tx-s')}`).join('')}
      ${line('M56 168C90 150 120 128 146 136C170 128 210 104 236 96C246 76 256 56 260 40', GRAY, 1.4, '4 4')}
      ${card(20, 30, 120, 40, PALE)}${T(80, 56, 'くにの きょか', 'tx')}
      ${T(200, 200, 'きょかを うけた バンク 6かしょ', 'tx-s')}`,
  };

  F['ncb-count'] = {
    alt: '2024ねんど、かぞくでない ひとからの ぞうけつかんさいぼうの いしょくは 2338けん。その うち 1313けん、はんぶんより おおくが さいたいけつ',
    box: '0 0 320 170',
    svg: `
      <rect x="30" y="60" width="260" height="40" rx="6" style="fill:#e4eef1;stroke:${INK};stroke-width:1.2"/>
      <rect x="30" y="60" width="${(260 * 1313 / 2338).toFixed(1)}" height="40" rx="6" style="fill:${RED};opacity:.8"/>
      ${T(30 + 130 * 1313 / 2338, 86, '1313', 'tx-w')}
      ${T(30 + 260 * 1313 / 2338 + (260 - 260 * 1313 / 2338) / 2, 86, 'ほか', 'tx-k')}
      ${T(160, 40, '2024ねんど ぜんぶで 2338けん', 'tx')}
      ${T(100, 128, 'さいたいけつ', 'tx-s')}
      ${T(160, 158, 'はんぶんより おおい', 'tx-s')}`,
  };

  F['ncb-look'] = {
    alt: 'びょういんや やくしょ、けんけつルームの はりがみや パンフレットで「さいたいけつ」の もじを さがす。だれに むけて かいて あるか よむ。びょういんでは みるだけに して しずかに',
    box: '0 0 320 200',
    svg: `
      <rect x="40" y="24" width="140" height="150" rx="6" style="fill:#fffdf8;stroke:${INK};stroke-width:1.6"/>
      <rect x="54" y="40" width="112" height="30" rx="4" style="fill:${RED};opacity:.85"/>
      ${T(110, 61, 'さいたいけつ', 'tx-w')}
      ${line('M56 90H164M56 106H164M56 122H140', '#cfc6b4', 2)}
      ${bag(110, 154, 0.4)}
      <circle cx="244" cy="80" r="34" style="fill:none;stroke:${INK};stroke-width:3"/>
      ${line('M268 104L292 128', INK, 5)}
      ${T(244, 86, 'さがす', 'tx')}
      ${T(244, 160, 'みるだけ・しずかに', 'tx-s')}`,
  };
})();
