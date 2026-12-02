// せいでんき（2）: きほん（trivia/static-electricity-basics.md）と つかいみち（trivia/static-electricity-uses.md）。
// きほん: たまって うごかない でんき → ながれる でんきとの ちがい → どうたいと ぜつえんたい → おなじは はなれ、ちがうは ひきあう
// → はなれると よわい → かみのけ → ぶんきょく → ちかい ほうが かつ → ふうせん → おちる → みず → みてみよう。
// つかいみち: こまりもの → プリンターの 5だん → ゼログラフィー → カールソン → でんきしゅうじん → えんとつ → こなの とそう → しょくもう → みてみよう。
// 色の約束（figures-static.js と おなじ）：プラス＝あか、マイナス（でんし）＝あお、ひばな＝きいろ、みず＝みずいろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, ln, panel, pl, mi, arrow, kid, cross, ok, drop } = window.AHA_ST;
  const box = (x, y, w, h, fill = '#fffdf8', rx = 6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="fill:${fill}"/><rect ${ln} x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  // したじき（ななめの いた）
  const sheet = (x, y, w = 110, h = 16, rot = 0, fill = '#cfe0ea') => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="3" style="fill:${fill}"/><rect ${ln} x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="3"/></g>`;
  // かみくず
  const bit = (x, y, r = 0, s = 1) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M-7 -5L6 -6L8 4L-5 6Z" style="fill:#fffdf8;stroke:#5b5a52;stroke-width:1.2;stroke-linejoin:round"/>`;
  // ふうせん
  const balloon = (x, y, s = 1, fill = C.plus) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -34C20 -34 26 -16 22 0C18 14 8 22 0 24C-8 22 -18 14 -22 0C-26 -16 -20 -34 0 -34Z" style="fill:${fill}"/><path ${ln} d="M0 -34C20 -34 26 -16 22 0C18 14 8 22 0 24C-8 22 -18 14 -22 0C-26 -16 -20 -34 0 -34Z"/><path d="M-4 28L4 28L0 24Z" style="fill:${fill}"/><path d="M0 28Q6 44 -2 60" style="fill:none;stroke:#5b5a52;stroke-width:1.2"/><ellipse cx="-9" cy="-20" rx="4" ry="7" style="fill:#fff" opacity="0.45"/></g>`;
  // でんち
  const cell = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-14" y="-30" width="28" height="60" rx="4" style="fill:${C.green}"/><rect x="-14" y="10" width="28" height="20" rx="3" style="fill:#d9d4c7"/><rect ${ln} x="-14" y="-30" width="28" height="60" rx="4"/><rect x="-5" y="-36" width="10" height="6" rx="1.5" style="fill:${C.metal}"/><rect ${ln} x="-5" y="-36" width="10" height="6" rx="1.5"/><text class="tx-w" x="0" y="-8" text-anchor="middle">＋</text></g>`;
  // ひも状の でんせん（でんしが ながれる）
  const wire = d => `<path d="${d}" style="fill:none;stroke:#b0835a;stroke-width:5;stroke-linecap:round;stroke-linejoin:round"/>`;
  // ちいさな でんきゅう
  const bulb = (x, y, on = true) => `<circle cx="${x}" cy="${y}" r="13" style="fill:${on ? '#f6dc7a' : '#eee'}"/><circle ${ln} cx="${x}" cy="${y}" r="13"/><rect x="${x - 7}" y="${y + 11}" width="14" height="10" rx="2" style="fill:${C.metal}"/><rect ${ln} x="${x - 7}" y="${y + 11}" width="14" height="10" rx="2"/>${on ? [0, 60, 120, 180, 240, 300].map(d => { const a = (d - 90) * Math.PI / 180; return `<path d="M${(x + Math.cos(a) * 17).toFixed(1)} ${(y + Math.sin(a) * 17).toFixed(1)}L${(x + Math.cos(a) * 23).toFixed(1)} ${(y + Math.sin(a) * 23).toFixed(1)}" style="stroke:${C.sparkD};stroke-width:2;stroke-linecap:round"/>`; }).join('') : ''}`;
  // かべ
  const wall = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${C.wall}"/><path ${ln} d="M${x + w} ${y}V${y + h}"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${x + 6} ${y + 18 + i * 30}h${w - 14}" style="stroke:#d8ccb2;stroke-width:1"/>`).join('')}`;
  // ドラム（よこから みた まるい つつ）
  const drum = (x, y, r = 34, fill = '#8fb59a') => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${fill}"/><circle ${ln} cx="${x}" cy="${y}" r="${r}"/><circle cx="${x}" cy="${y}" r="5" style="fill:#5b5a52"/>`;
  const toner = (x, y, n = 6, sp = 7) => Array.from({ length: n }, (_, i) => `<circle cx="${x + (i % 3) * sp}" cy="${y + Math.floor(i / 3) * sp}" r="2.6" class="coal"/>`).join('');
  const laser = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" style="stroke:#e3584a;stroke-width:6;stroke-linecap:round" opacity="0.3"/><path d="M${x1} ${y1}L${x2} ${y2}" style="stroke:#c9634e;stroke-width:2;stroke-linecap:round"/>`;
  const plate = (x, y, w, h, sign = 'plus') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" style="fill:${sign === 'plus' ? '#e8b4a8' : '#b8cde0'}"/><rect ${ln} x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>`;
  const dust = (x, y, minus = true) => `<circle cx="${x}" cy="${y}" r="5" style="fill:#9a948a"/>${minus ? mi(x + 6, y - 6, 4) : ''}`;
  const fiber = (x, y, a = 0, len = 16, c = '#8f83bf') => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0V${-len}" style="stroke:${c};stroke-width:3;stroke-linecap:round"/>`;

  // ================= きほん =================
  F['static-electricity-basics'] = {
    alt: 'したじきで あたまを こすって もちあげると、かみのけが したじきに ついて くる。こすった したじきを かみくずに ちかづけると、かみくずが とびつく',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.dry, 0.5)}
      ${kid(80, 120, 1.2, C.coat, false)}
      ${[-12, -6, 0, 6, 12].map(h => `<path d="M${80 + h * 1.1} 102Q${80 + h * 1.3} 86 ${80 + h * 1.5} 74" style="fill:none;stroke:${C.hair};stroke-width:2.2;stroke-linecap:round"/>`).join('')}
      ${sheet(84, 66, 110, 14, -6)}
      ${T(84, 40, 'かみのけが つく', 'tx-s')}
      ${sheet(236, 92, 100, 14, 0)}
      ${[[214, 150, 10], [236, 158, -20], [258, 148, 30]].map(([x, y, r]) => bit(x, y, r)).join('')}
      ${[[222, 112, 15], [250, 116, -10]].map(([x, y, r]) => bit(x, y, r)).join('')}
      ${arrow(236, 140, 236, 122, '#5b5a52', 1.6)}
      ${T(236, 70, 'かみくずが とびつく', 'tx-s')}
      ${T(236, 188, 'どちらも せいでんき', 'tx')}`,
  };

  F['sb-what'] = {
    alt: 'せいでんきは、ものの おもてに たまった まま じっと して いる でんき。したじきの おもてに マイナスの つぶが とまって いる',
    box: '0 0 320 160',
    svg: `${sheet(160, 80, 240, 40, 0)}
      ${[70, 110, 150, 190, 230].map((x, i) => mi(x + (i % 2) * 8, 80 + (i % 2 ? -6 : 6), 8)).join('')}
      ${T(160, 34, 'おもてに たまって', 'tx')}
      ${T(160, 128, 'じっと うごかない でんき', 'tx-b')}`,
  };

  F['sb-static-vs-flow'] = {
    alt: 'ひだりは したじきに とまった ままの せいでんき。みぎは でんちから でんせんを とおって ずっと ながれて でんきゅうを つける でんき',
    box: '0 0 320 196',
    svg: `${panel(4, 4, 150, 188, '#e8e2d2', 0.6)}${panel(166, 4, 150, 188, C.waterL, 0.6)}
      ${T(79, 26, 'とまって いる', 'tx')}
      ${sheet(79, 90, 110, 26, 0)}${[50, 72, 94, 116].map(x => mi(x, 90, 7)).join('')}
      ${T(79, 150, 'せいでんき', 'tx-s')}
      ${T(241, 26, 'ながれて いる', 'tx')}
      ${wire('M206 112V66H276V86')}${wire('M206 132V150H276V122')}
      ${cell(206, 116, 0.6)}${bulb(276, 100)}
      ${[[226, 66], [252, 66], [240, 150]].map(([x, y]) => mi(x, y, 5)).join('')}
      ${arrow(232, 58, 252, 58, C.minus, 1.6)}${arrow(250, 160, 228, 160, C.minus, 1.6)}
      ${T(241, 186, 'でんちの でんき', 'tx-s')}`,
  };

  F['sb-conductor'] = {
    alt: 'きんぞくの なかでは でんしが じゆうに うごきまわる。ガラスの なかでは でんしが それぞれの げんしに しばられて うごかない',
    box: '0 0 320 180',
    svg: `${box(10, 30, 144, 110, '#d9dcdd')}${box(166, 30, 144, 110, '#e3eef2')}
      ${T(82, 22, 'きんぞく', 'tx')}${T(238, 22, 'ガラス', 'tx')}
      ${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<circle cx="${34 + c * 32}" cy="${56 + r * 30}" r="9" style="fill:#b9bfc2"/>`).join('')).join('')}
      ${[[48, 70, 30], [92, 98, -20], [128, 64, 10], [60, 120, 40]].map(([x, y, a]) => `${mi(x, y, 5)}${arrow(x + 6, y, x + 6 + 14 * Math.cos(a * Math.PI / 180), y + 14 * Math.sin(a * Math.PI / 180), C.minus, 1.3)}`).join('')}
      ${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => { const x = 190 + c * 32, y = 56 + r * 30; return `<circle cx="${x}" cy="${y}" r="9" style="fill:#bcd3dc"/><circle cx="${x}" cy="${y}" r="13" style="fill:none;stroke:#8aa8b8;stroke-width:1;stroke-dasharray:2 2"/>${mi(x + 12, y - 6, 3.5)}`; }).join('')).join('')}
      ${T(82, 162, 'でんしが うごける', 'tx-s')}${T(238, 162, 'でんしが うごけない', 'tx-s')}`,
  };

  F['sb-table'] = {
    alt: 'きんぞくは でんきを とおすので、せいでんきは すぐ にげる。ガラス・プラスチック・ぬのは でんきを とおさないので、せいでんきが その ばに とどまる',
    box: '0 0 320 170',
    svg: `${box(10, 14, 300, 66, '#eceeef')}${box(10, 90, 300, 66, '#fbf3df')}
      <rect x="26" y="30" width="54" height="34" rx="4" style="fill:${C.metal}"/><rect ${ln} x="26" y="30" width="54" height="34" rx="4"/>
      ${mi(98, 47, 6)}${arrow(106, 47, 140, 47, C.minus, 1.6)}
      ${T(226, 44, 'でんきを とおす', 'tx')}${T(226, 64, 'すぐ にげる', 'tx-s')}
      <rect x="20" y="108" width="20" height="30" rx="3" style="fill:#cfe0ea"/><rect ${ln} x="20" y="108" width="20" height="30" rx="3"/>
      <rect x="46" y="108" width="30" height="30" rx="3" style="fill:#e3aab2"/><rect ${ln} x="46" y="108" width="30" height="30" rx="3"/>
      <path d="M84 108h34v30h-34Z" style="fill:#c9b7e0"/><path ${ln} d="M84 108h34v30h-34Z"/><path d="M84 116h34M84 124h34M84 132h34" style="stroke:#8f83bf;stroke-width:1"/>
      ${mi(56, 102, 5)}${mi(30, 102, 5)}${mi(100, 102, 5)}
      ${T(226, 120, 'でんきを とおさない', 'tx')}${T(226, 140, 'その ばに とどまる', 'tx-s')}`,
  };

  F['sb-stay'] = {
    alt: 'きんぞくの スプーンに たまった でんきは てを とおって すぐ にげる。プラスチックの したじきに たまった でんきは とどまる',
    box: '0 0 320 170',
    svg: `${panel(4, 4, 150, 162, '#eceeef', 0.7)}${panel(166, 4, 150, 162, '#fbf3df', 0.7)}
      <path d="M40 40Q60 28 74 44Q78 52 70 58L118 130" style="fill:none;stroke:${C.metalD};stroke-width:9;stroke-linecap:round"/>
      ${mi(64, 44, 5)}${arrow(84, 76, 112, 116, C.minus, 1.6)}
      ${T(79, 154, 'きんぞく：にげる', 'tx-s')}
      ${sheet(241, 76, 120, 30, -8)}${[202, 228, 254, 280].map((x, i) => mi(x, 80 - i * 4, 6)).join('')}
      ${T(241, 154, 'プラスチック：たまる', 'tx-s')}`,
  };

  F['sb-repel-attract'] = {
    alt: 'プラスと プラス、マイナスと マイナスは しりぞけあう。プラスと マイナスは ひきあう',
    box: '0 0 320 190',
    svg: `${T(160, 20, 'おなじ どうし', 'tx')}
      ${pl(110, 46, 14)}${pl(210, 46, 14)}${arrow(92, 46, 64, 46, '#5b5a52')}${arrow(228, 46, 256, 46, '#5b5a52')}
      ${mi(110, 92, 14)}${mi(210, 92, 14)}${arrow(92, 92, 64, 92, '#5b5a52')}${arrow(228, 92, 256, 92, '#5b5a52')}
      ${T(296, 74, 'はなれる', 'tx-s', 'end')}
      ${T(160, 136, 'ちがう どうし', 'tx')}
      ${pl(96, 164, 14)}${mi(224, 164, 14)}${arrow(116, 164, 146, 164, '#5b5a52')}${arrow(204, 164, 174, 164, '#5b5a52')}
      ${T(296, 186, 'ひきあう', 'tx-s', 'end')}`,
  };

  F['sb-distance'] = {
    alt: 'でんきの ちからは はなれるほど よわく なる。きょりが 2ばいに なると、ちからは 4ぶんの1に なる',
    box: '0 0 320 180',
    svg: `${pl(40, 50, 12)}${mi(110, 50, 12)}
      <path d="M58 50H92" style="stroke:#5b5a52;stroke-width:8;stroke-linecap:round"/>
      ${T(210, 46, 'きょり 1', 'tx')}${T(210, 64, 'ちから 4', 'tx-s')}
      ${pl(40, 120, 12)}${mi(180, 120, 12)}
      <path d="M100 120H120" style="stroke:#5b5a52;stroke-width:2.5;stroke-linecap:round"/>
      ${T(250, 116, 'きょり 2', 'tx')}${T(250, 134, 'ちから 1', 'tx-s')}
      <path class="ln thin s-soft" d="M40 150H180" stroke-dasharray="4 4"/>
      ${T(160, 172, 'はなれると ぐっと よわく なる', 'tx-s')}`,
  };

  F['sb-hair'] = {
    alt: 'かみのけ 1ぽん 1ぽんが おなじ プラスの でんきを おびて、たがいに しりぞけあって ひろがって たつ',
    box: '0 0 320 190',
    svg: `${kid(160, 130, 1.5, C.coat, false)}
      ${[-40, -26, -12, 0, 12, 26, 40].map((a, i) => { const r = a * Math.PI / 180; const x1 = 160 + Math.sin(r) * 20, y1 = 108 - Math.cos(r) * 20, x2 = 160 + Math.sin(r) * 68, y2 = 108 - Math.cos(r) * 68; return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" style="stroke:${C.hair};stroke-width:2.4;stroke-linecap:round"/>${i % 2 ? pl(x2, y2 - 2, 5) : ''}`; }).join('')}
      ${arrow(110, 70, 90, 60, '#5b5a52', 1.4)}${arrow(210, 70, 230, 60, '#5b5a52', 1.4)}
      ${T(50, 104, 'おなじ', 'tx-s')}${T(50, 120, 'でんき', 'tx-s')}${T(270, 104, 'はなれ', 'tx-s')}${T(270, 120, 'あう', 'tx-s')}`,
  };

  F['sb-polarize'] = {
    alt: 'マイナスの したじきを ちかづけると、かみくずの なかで ちかい がわに プラス、とおい がわに マイナスが あつまる。かみくず ぜんたいは でんきを おびて いない まま',
    box: '0 0 320 180',
    svg: `${sheet(160, 34, 220, 22, 0)}${[80, 120, 160, 200, 240].map(x => mi(x, 34, 7)).join('')}
      <rect x="90" y="96" width="140" height="56" rx="4" style="fill:#fffdf8"/><rect ${ln} x="90" y="96" width="140" height="56" rx="4"/>
      ${[110, 140, 170, 200].map(x => pl(x + 4, 108, 6)).join('')}
      ${[110, 140, 170, 200].map(x => mi(x + 4, 140, 6)).join('')}
      ${T(282, 112, 'ちかい：＋', 'tx-s', 'middle')}${T(282, 144, 'とおい：−', 'tx-s', 'middle')}
      ${T(160, 174, 'かみくず（ぜんたいは ±0）', 'tx-s')}`,
  };

  F['sb-net-pull'] = {
    alt: 'ちかい がわの ひきあう ちからは つよく、とおい がわの しりぞけあう ちからは よわい。さしひきで かみくずは したじきに ひきよせられる',
    box: '0 0 320 190',
    svg: `${sheet(110, 30, 180, 20, 0)}${[50, 80, 110, 140, 170].map(x => mi(x, 30, 6)).join('')}
      <rect x="70" y="100" width="80" height="44" rx="4" style="fill:#fffdf8"/><rect ${ln} x="70" y="100" width="80" height="44" rx="4"/>
      ${pl(92, 110, 6)}${pl(128, 110, 6)}${mi(92, 134, 6)}${mi(128, 134, 6)}
      ${arrow(170, 108, 170, 66, C.plus, 4.5)}${T(186, 84, 'ひく（つよい）', 'tx-s', 'start')}
      ${arrow(170, 136, 170, 160, C.minus, 1.6)}${T(186, 156, 'おす（よわい）', 'tx-s', 'start')}
      ${T(160, 184, 'ちかい ほうが かつ → ひきよせられる', 'tx-s')}`,
  };

  F['sb-balloon-wall'] = {
    alt: 'こすって マイナスに なった ふうせんを かべに あてると、かべの ちかい がわに プラスが あつまって、ふうせんが かべに くっつく',
    box: '0 0 320 200',
    svg: `${wall(4, 4, 110, 192)}
      ${[40, 70, 100, 130].map(y => pl(102, y, 6)).join('')}
      ${balloon(150, 90, 1.6, '#e3aab2')}
      ${[[130, 60], [128, 96], [138, 124], [140, 70]].map(([x, y]) => mi(x, y, 6)).join('')}
      ${T(230, 60, 'こすった', 'tx', 'start')}${T(230, 78, 'ふうせん', 'tx', 'start')}
      ${T(60, 188, 'かべ', 'tx-s')}${T(230, 160, 'ぺたっ', 'tx-b', 'start')}`,
  };

  F['sb-fall'] = {
    alt: 'しめった ひは、ふうせんの でんきが くうきの なかの みずを とおって にげて いき、ふうせんが かべから おちる',
    box: '0 0 320 200',
    svg: `${panel(120, 4, 196, 192, C.waterL, 0.55)}${wall(4, 4, 110, 192)}
      ${balloon(150, 140, 1.3, '#e3aab2')}
      ${arrow(150, 70, 150, 98, '#5b5a52', 1.8)}
      <circle cx="150" cy="44" r="18" style="fill:none;stroke:#b0aa9c;stroke-width:1.5;stroke-dasharray:4 3"/>
      ${[[210, 60], [250, 100], [214, 150], [276, 40], [270, 160]].map(([x, y]) => drop(x, y, 1.5)).join('')}
      ${mi(186, 110, 5)}${arrow(194, 106, 214, 96, C.minus, 1.3)}
      ${T(250, 196, 'でんきが にげる', 'tx-s')}`,
  };

  F['sb-water'] = {
    alt: 'じゃぐちから ほそく でる みずの ながれに、こすった くしを ちかづけると、ながれが くしの ほうへ まがる',
    box: '0 0 320 200',
    svg: `<path d="M90 10H150V30H130V44H110V30H90Z" style="fill:${C.metal}"/><path ${ln} d="M90 10H150V30H130V44H110V30H90Z"/>
      <path d="M120 46Q120 110 170 186" style="fill:none;stroke:${C.water};stroke-width:6;stroke-linecap:round"/>
      <path d="M120 46V186" style="fill:none;stroke:${C.water};stroke-width:2;stroke-dasharray:3 5" opacity="0.8"/>
      <g transform="translate(222 120) rotate(-12)"><rect x="-40" y="-10" width="80" height="16" rx="3" style="fill:#e09d62"/><rect ${ln} x="-40" y="-10" width="80" height="16" rx="3"/>${[-30, -20, -10, 0, 10, 20, 30].map(x => `<path d="M${x} 6V18" style="stroke:#e09d62;stroke-width:3"/>`).join('')}</g>
      ${mi(206, 100, 5)}${mi(236, 94, 5)}
      ${T(250, 168, 'くし', 'tx-s')}${T(70, 120, 'まがる', 'tx-s')}`,
  };

  F['sb-look-hair'] = {
    alt: 'ふゆの かわいた ひに セーターを ぬいだら、かがみで かみのけが 1ぽんずつ はなれて ひろがって いないか みる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.dry, 0.5)}
      <rect x="150" y="20" width="140" height="170" rx="66" style="fill:#e3eef2"/><rect ${ln} x="150" y="20" width="140" height="170" rx="66"/>
      ${kid(220, 112, 1.2, C.coat, true)}
      ${kid(80, 124, 1.1, C.coat, true)}
      <path d="M14 186Q24 176 40 182Q52 186 60 180" style="fill:none;stroke:#8f83bf;stroke-width:9;stroke-linecap:round"/>
      ${T(80, 40, 'かがみで', 'tx')}${T(80, 58, 'みる', 'tx')}`,
  };

  F['sb-look-dust'] = {
    alt: 'プラスチックの したじきと きんぞくの じょうぎの おもてに、こまかい ほこりが ついて いるかを、さわらずに みくらべる',
    box: '0 0 320 180',
    svg: `${sheet(90, 80, 130, 70, 0)}
      <rect x="196" y="58" width="110" height="40" rx="3" style="fill:${C.metal}"/><rect ${ln} x="196" y="58" width="110" height="40" rx="3"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<path d="M${206 + i * 11} 58v${i % 2 ? 8 : 14}" style="stroke:#5b5a52;stroke-width:1.2"/>`).join('')}
      ${T(90, 140, 'したじき', 'tx')}${T(251, 140, 'じょうぎ', 'tx')}
      ${T(160, 30, 'どっちに おおい？', 'tx')}
      ${T(160, 172, 'よそうしてから みる（さわらない）', 'tx-s')}`,
  };

  // ================= つかいみち =================
  F['static-electricity-uses'] = {
    alt: 'せいでんきで くっつける ぎじゅつ。プリンターの くろい こな、えんとつの けむりの つぶ、こなの とりょう、たって くっつく ちいさな け',
    box: '0 0 320 200',
    svg: `${box(10, 10, 145, 85, '#f4f0e6')}${box(165, 10, 145, 85, '#eceeef')}${box(10, 105, 145, 85, '#fbf3df')}${box(165, 105, 145, 85, '#efe8f6')}
      ${drum(60, 50, 22)}<path d="M90 50H140" style="stroke:#5b5a52;stroke-width:3"/>${toner(96, 40, 6, 7)}
      ${T(82, 88, 'プリンター', 'tx-s')}
      ${plate(270, 20, 10, 60)}${[[200, 40], [220, 60], [240, 44]].map(([x, y]) => dust(x, y)).join('')}${arrow(248, 52, 264, 52, '#5b5a52', 1.4)}
      ${T(237, 88, 'くうきを きれいに', 'tx-s')}
      ${[[34, 150], [52, 140], [46, 162], [64, 156]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" style="fill:${C.plus}"/>`).join('')}<rect x="100" y="126" width="40" height="48" rx="4" style="fill:${C.plus}"/><rect ${ln} x="100" y="126" width="40" height="48" rx="4"/>
      ${T(82, 184, 'こなの とそう', 'tx-s')}
      <rect x="190" y="150" width="96" height="14" rx="2" style="fill:#d8cbea"/>${[200, 212, 224, 236, 248, 260, 272].map(x => fiber(x, 150, 0, 22)).join('')}
      ${T(237, 184, 'たつ ちいさな け', 'tx-s')}`,
  };

  F['su-trouble'] = {
    alt: 'プラスチックの こうじょうでは、せいでんきが ほこりを ひきつけて こまる。ほそい はりで プラスと マイナスの イオンを つくって でんきを うちけす',
    box: '0 0 320 190',
    svg: `${box(16, 96, 120, 50, '#cfe0ea')}${[30, 54, 78, 102, 122].map(x => mi(x, 110, 5)).join('')}
      ${[[40, 78], [80, 70], [112, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" style="fill:#9a948a"/>${arrow(x, y + 6, x, y + 14, '#5b5a52', 1)}`).join('')}
      ${cross(76, 168, 7)}${T(76, 34, 'ほこりが つく', 'tx-s')}
      <path d="M230 20V60" style="stroke:#5b5a52;stroke-width:3"/><path d="M226 60L230 74L234 60Z" style="fill:#5b5a52"/>
      ${pl(206, 98, 6)}${mi(230, 110, 6)}${pl(254, 96, 6)}${mi(214, 130, 6)}${pl(246, 128, 6)}
      ${box(176, 146, 120, 22, '#cfe0ea')}
      ${ok(296, 120, 7)}${T(236, 186, 'イオンで うちけす', 'tx-s')}`,
  };

  F['su-step1'] = {
    alt: 'レーザープリンターの 1だんめ。ひかりを かんじる つつ（かんこうたい ドラム）の おもてに でんきを おびさせる',
    box: '0 0 320 170',
    svg: `${drum(110, 84, 54)}
      ${Array.from({ length: 12 }, (_, i) => { const a = i * 30 * Math.PI / 180; return mi(110 + Math.cos(a) * 54, 84 + Math.sin(a) * 54, 5); }).join('')}
      ${T(240, 70, '1', 'tx-b')}${T(240, 94, 'つつに でんきを', 'tx')}${T(240, 112, 'おびさせる', 'tx')}
      ${T(110, 164, 'ひかりを かんじる つつ', 'tx-s')}`,
  };

  F['su-step2'] = {
    alt: 'レーザープリンターの 2だんめ。レーザーの ひかりで つつの おもてを なぞると、ひかりが あたった ところだけ でんきの ようすが かわる',
    box: '0 0 320 170',
    svg: `${drum(110, 84, 54)}
      ${Array.from({ length: 12 }, (_, i) => { const a = i * 30 * Math.PI / 180; return i === 11 || i === 0 || i === 1 ? '' : mi(110 + Math.cos(a) * 54, 84 + Math.sin(a) * 54, 5); }).join('')}
      <path d="M164 84A54 54 0 0 1 157 111" style="fill:none;stroke:#c9634e;stroke-width:5" opacity="0.6"/>
      ${laser(300, 30, 166, 80)}
      ${T(250, 120, '2', 'tx-b')}${T(250, 142, 'ひかりで えを かく', 'tx')}
      ${T(110, 164, 'あたった ところが かわる', 'tx-s')}`,
  };

  F['su-step3'] = {
    alt: 'レーザープリンターの 3だんめ。くろい こな（トナー）を かけると、ひかりで なぞった ところだけに せいでんきで くっつく',
    box: '0 0 320 170',
    svg: `${drum(110, 84, 54)}
      ${[0, 1, 2, 3, 4].map(i => { const a = (-30 + i * 15) * Math.PI / 180; return `<circle cx="${(110 + Math.cos(a) * 60).toFixed(1)}" cy="${(84 + Math.sin(a) * 60).toFixed(1)}" r="4" class="coal"/>`; }).join('')}
      <path d="M200 40h60l-10 40h-40Z" style="fill:#d9d4c7"/><path ${ln} d="M200 40h60l-10 40h-40Z"/>${toner(216, 54, 6, 8)}
      ${arrow(206, 84, 176, 84, '#5b5a52', 1.6)}
      ${T(240, 116, '3', 'tx-b')}${T(240, 138, 'こなが くっつく', 'tx')}
      ${T(110, 164, 'くろい こな（トナー）', 'tx-s')}`,
  };

  F['su-step4'] = {
    alt: 'レーザープリンターの 4だんめ。かみの うらがわから でんきを かけて、トナーを かみの おもてへ ひきうつす',
    box: '0 0 320 180',
    svg: `${drum(110, 60, 44)}
      <rect x="20" y="108" width="280" height="10" style="fill:#fffdf8"/><rect ${ln} x="20" y="108" width="280" height="10"/>
      ${[96, 108, 120].map(x => `<circle cx="${x}" cy="105" r="3.5" class="coal"/>`).join('')}
      ${[60, 100, 140, 180, 220].map(x => pl(x, 136, 6)).join('')}
      ${arrow(110, 128, 110, 112, '#5b5a52', 1.4)}${arrow(250, 112, 290, 112, '#5b5a52', 1.6)}
      ${T(240, 60, '4', 'tx-b')}${T(240, 82, 'かみへ うつす', 'tx')}
      ${T(160, 168, 'うらから でんきで ひっぱる', 'tx-s')}`,
  };

  F['su-step5'] = {
    alt: 'レーザープリンターの 5だんめ。あついローラーで ねつを くわえて、トナーを かみに しっかり くっつける',
    box: '0 0 320 170',
    svg: `${drum(110, 52, 30, '#e8a07a')}${drum(110, 120, 30, '#d9d4c7')}
      <rect x="20" y="82" width="280" height="8" style="fill:#fffdf8"/><rect ${ln} x="20" y="82" width="280" height="8"/>
      ${[180, 192, 204].map(x => `<rect x="${x}" y="78" width="8" height="4" class="coal"/>`).join('')}
      ${[0, 1, 2].map(i => `<path d="M${96 + i * 14} 16q4 -6 0 -12" style="fill:none;stroke:#c9634e;stroke-width:2;stroke-linecap:round"/>`).join('')}
      ${arrow(230, 86, 290, 86, '#5b5a52', 1.6)}
      ${T(250, 124, '5', 'tx-b')}${T(250, 146, 'ねつで かためる', 'tx')}
      ${T(110, 166, 'あつい ローラー', 'tx-s')}`,
  };

  F['su-xero'] = {
    alt: 'ゼログラフィーは ギリシャごの クセロス（かわいた）と グラフォス（かくこと）から。インクの えきでは なく、かわいた こなで うつす',
    box: '0 0 320 170',
    svg: `${box(16, 30, 130, 64, '#fbf3df')}${box(174, 30, 130, 64, '#eef3e6')}
      ${T(81, 56, 'クセロス', 'tx')}${T(81, 78, 'かわいた', 'tx-s')}
      ${T(239, 56, 'グラフォス', 'tx')}${T(239, 78, 'かくこと', 'tx-s')}
      <text class="tx-b" x="160" y="68" text-anchor="middle">＋</text>
      ${toner(122, 118, 6, 8)}${T(184, 130, 'かわいた こなで うつす', 'tx-s', 'start')}
      ${T(160, 160, 'ゼログラフィー', 'tx-b')}`,
  };

  F['su-carlson'] = {
    alt: '1938ねん、アメリカの チェスター・カールソンが せいでんきを つかって はじめて かわいた コピーに せいこうした。1947ねんに ハロイドしゃは ゼロックスと なまえを かえた',
    box: '0 0 320 180',
    svg: `<circle cx="70" cy="70" r="22" style="fill:${C.skin}"/><circle ${ln} cx="70" cy="70" r="22"/><path d="M48 66Q50 44 70 44Q90 44 92 66Q82 54 70 54Q58 54 48 66Z" style="fill:#7a6450"/>
      <path d="M38 140Q38 98 70 96Q102 98 102 140Z" style="fill:#6a7a8a"/><path ${ln} d="M38 140Q38 98 70 96Q102 98 102 140Z"/>
      ${box(150, 40, 70, 90, '#fffdf8', 2)}${[56, 70, 84, 98].map(y => `<path d="M162 ${y}h46" style="stroke:#33322e;stroke-width:3"/>`).join('')}
      ${arrow(226, 86, 246, 86, '#5b5a52', 1.6)}
      ${box(250, 40, 60, 90, '#fffdf8', 2)}${[56, 70, 84, 98].map(y => `<path d="M260 ${y}h40" style="stroke:#33322e;stroke-width:3"/>`).join('')}
      ${T(70, 166, 'カールソン', 'tx-s')}${T(230, 152, '1938ねん はじめての', 'tx-s')}${T(230, 168, 'かわいた コピー', 'tx-s')}`,
  };

  F['su-collector'] = {
    alt: 'でんきしゅうじん。はりの でんきょくで チリの つぶに マイナスの でんきを おびさせ、プラスの いたに ひきよせて あつめる',
    box: '0 0 320 180',
    svg: `${plate(40, 20, 240, 14, 'plus')}${plate(40, 146, 240, 14, 'plus')}
      ${[56, 120, 184, 248].map(x => pl(x + 12, 27, 5)).join('')}
      <path d="M40 90H280" style="stroke:#5b5a52;stroke-width:2"/>${[70, 130, 190, 250].map(x => `<path d="M${x} 90l-5 -8M${x} 90l5 8" style="stroke:#5b5a52;stroke-width:1.5"/>`).join('')}
      ${[[90, 66], [150, 112], [210, 64], [250, 118]].map(([x, y]) => dust(x, y)).join('')}
      ${arrow(96, 58, 96, 40, '#5b5a52', 1.3)}${arrow(156, 122, 156, 142, '#5b5a52', 1.3)}${arrow(216, 56, 216, 40, '#5b5a52', 1.3)}
      ${arrow(4, 90, 34, 90, C.water, 2)}${T(300, 94, 'きれい', 'tx-s', 'end')}
      ${T(160, 178, 'まんなかの はりで マイナスに', 'tx-s')}`,
  };

  F['su-esp'] = {
    alt: 'こうじょうの えんとつの てまえの おおきな でんきしゅうじんそうち。いたに あつめた チリを、たたいたり ゆらしたり して したに おとす',
    box: '0 0 320 206',
    svg: `${box(30, 50, 170, 100, '#e7e3d8')}
      ${[60, 100, 140, 180].map(x => `<rect x="${x - 4}" y="60" width="8" height="80" style="fill:#e8b4a8"/>`).join('')}
      ${[[70, 90], [110, 110], [150, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" style="fill:#9a948a"/>`).join('')}
      <path d="M86 150l12 22h-24Z" style="fill:#9a948a"/>${arrow(114, 152, 114, 170, '#5b5a52', 1.4)}${T(150, 178, 'チリを おとす', 'tx-s')}
      <path d="M40 44L48 34M52 44L58 34" style="stroke:#5b5a52;stroke-width:2"/>${T(62, 36, 'トントン', 'tx-s', 'start')}
      <rect x="240" y="20" width="34" height="130" style="fill:#c9b9a5"/><rect ${ln} x="240" y="20" width="34" height="130"/>
      ${arrow(200, 100, 236, 100, '#5b5a52', 1.6)}${arrow(4, 100, 26, 100, '#9a948a', 3)}
      <path d="M257 14q-6 -8 2 -12" style="fill:none;stroke:#b8b2a6;stroke-width:3" opacity="0.6"/>
      ${T(257, 172, 'えんとつ', 'tx-s')}${T(160, 198, '99%より おおく あつめる', 'tx-s')}`,
  };

  F['su-powder'] = {
    alt: 'せいでんふんたいとそう。とりょうの こなに マイナスの でんきを おびさせて ふきつけると、こな どうしが しりぞけあって ひろがり、アースに つないだ しなものに ひきよせられる',
    box: '0 0 320 190',
    svg: `<path d="M20 80h50l20 10l-20 10h-50Z" style="fill:${C.metal}"/><path ${ln} d="M20 80h50l20 10l-20 10h-50Z"/><path d="M40 100v40h14v-40" style="fill:${C.metal}"/><path ${ln} d="M40 100v40h14v-40"/>
      ${[[110, 90], [130, 74], [132, 108], [154, 62], [158, 92], [156, 122], [180, 52], [184, 80], [182, 108], [180, 134]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" style="fill:${C.plus}"/>${mi(x + 6, y - 6, 3)}`).join('')}
      <rect x="230" y="40" width="60" height="110" rx="6" style="fill:#e8b4a8"/><rect ${ln} x="230" y="40" width="60" height="110" rx="6"/>
      <path d="M260 150V172M246 172H274M250 178H270M255 184H265" style="stroke:#5b5a52;stroke-width:2"/>
      ${T(300, 172, 'アース', 'tx-s', 'start')}
      ${T(150, 160, 'こなが ひろがる', 'tx-s')}${T(260, 30, 'しなもの', 'tx-s')}`,
  };

  F['su-powder-merit'] = {
    alt: 'こなの とりょうの よいところ。あつい まくに しやすい。ゆうがいな ゆうきようざいを ほとんど つかわない',
    box: '0 0 320 160',
    svg: `${box(14, 20, 140, 120, '#fbf3df')}${box(166, 20, 140, 120, '#eef3e6')}
      <rect x="40" y="90" width="90" height="20" style="fill:#d9d4c7"/><rect x="40" y="70" width="90" height="20" style="fill:${C.plus}"/><rect ${ln} x="40" y="70" width="90" height="40"/>
      ${T(84, 46, 'あつい まく', 'tx')}
      <path d="M216 60h40v60h-40Z" style="fill:#cfe0ea"/><path ${ln} d="M216 60h40v60h-40Z"/><path d="M226 50h20v10h-20Z" style="fill:#9a948a"/>
      ${cross(236, 90, 12)}
      ${T(236, 46, 'ようざい', 'tx')}${T(236, 136, 'ほとんど つかわない', 'tx-s')}`,
  };

  F['su-flock'] = {
    alt: 'せいでんしょくもう。でんきを おびた 1ミリほどの ちいさな け（フロック）が せっちゃくざいを ぬった しなものに とんで いき、かならず めんに たいして まっすぐ たって くっつく',
    box: '0 0 320 190',
    svg: `${box(30, 14, 260, 20, '#d9d4c7')}${T(160, 28, 'たかい でんあつ', 'tx-s')}
      ${[[70, 60, 30], [120, 74, -20], [170, 56, 60], [220, 80, 10], [260, 62, -40], [100, 104, 0], [200, 108, 0], [150, 100, 0]].map(([x, y, a]) => `${fiber(x, y + 8, a, 14)}`).join('')}
      ${arrow(60, 90, 60, 122, '#5b5a52', 1.3)}${arrow(270, 90, 270, 122, '#5b5a52', 1.3)}
      <rect x="30" y="146" width="260" height="20" rx="2" style="fill:#e8b4a8"/><rect x="30" y="140" width="260" height="6" style="fill:#f0e2b0"/><rect ${ln} x="30" y="140" width="260" height="26" rx="2"/>
      ${[50, 66, 82, 98, 114, 130, 146, 162, 178, 194, 210, 226, 242, 258, 274].map(x => fiber(x, 140, 0, 14)).join('')}
      ${T(160, 184, 'せっちゃくざいに まっすぐ たつ', 'tx-s')}`,
  };

  F['su-flock-items'] = {
    alt: 'せいでんしょくもうが つかわれて いる もの。けの はえた おもちゃ、ほうせきばこ、カメラの レンズフードの うちがわ、こたつの ヒーターの カバー',
    box: '0 0 320 190',
    svg: `${box(10, 10, 145, 80, '#fbf3df')}${box(165, 10, 145, 80, '#efe8f6')}${box(10, 100, 145, 80, '#eceeef')}${box(165, 100, 145, 80, '#fbe9e4')}
      <ellipse cx="82" cy="52" rx="26" ry="20" style="fill:#c9a77e"/><circle cx="64" cy="34" r="8" style="fill:#c9a77e"/><circle cx="100" cy="34" r="8" style="fill:#c9a77e"/><circle cx="74" cy="48" r="2" class="coal"/><circle cx="90" cy="48" r="2" class="coal"/>
      ${T(82, 84, 'おもちゃ', 'tx-s')}
      <rect x="205" y="34" width="66" height="34" rx="3" style="fill:#8f83bf"/><path d="M205 34l8 -12h50l8 12Z" style="fill:#a99bd2"/><rect ${ln} x="205" y="34" width="66" height="34" rx="3"/>
      ${T(237, 84, 'ほうせきばこ', 'tx-s')}
      <path d="M50 140L66 122H100L116 140L100 158H66Z" class="coal"/><circle cx="83" cy="140" r="12" style="fill:#3f4650"/>
      ${T(82, 174, 'レンズフード', 'tx-s')}
      <rect x="200" y="122" width="76" height="34" rx="4" style="fill:#f0d6c8"/><rect ${ln} x="200" y="122" width="76" height="34" rx="4"/>${[212, 228, 244, 260].map(x => `<path d="M${x} 128v22" style="stroke:#c9634e;stroke-width:2" opacity="0.6"/>`).join('')}
      ${T(237, 174, 'こたつの カバー', 'tx-s')}`,
  };

  F['su-look'] = {
    alt: 'アクセサリーばこの うちがわの ふわふわの めんを、よこから ひかりに あてて みる。けが めんから まっすぐ たって いるか',
    box: '0 0 320 190',
    svg: `<rect x="30" y="70" width="200" height="90" rx="6" style="fill:#6c5ca8"/><rect ${ln} x="30" y="70" width="200" height="90" rx="6"/>
      <rect x="44" y="84" width="172" height="62" rx="4" style="fill:#8f83bf"/>
      <path d="M30 70L52 20H252L230 70Z" style="fill:#7a6cb3"/><path ${ln} d="M30 70L52 20H252L230 70Z"/>
      <circle cx="270" cy="120" r="34" style="fill:#fffdf8"/><circle ${ln} cx="270" cy="120" r="34"/>
      <rect x="244" y="132" width="52" height="10" style="fill:#8f83bf"/>${[250, 258, 266, 274, 282, 290].map(x => fiber(x, 132, 0, 18)).join('')}
      <path d="M198 116L236 118" class="ln thin s-soft"/>
      ${T(270, 176, 'まっすぐ？', 'tx-s')}${T(130, 180, 'よこから みる（さわらない）', 'tx-s')}`,
  };
})();
