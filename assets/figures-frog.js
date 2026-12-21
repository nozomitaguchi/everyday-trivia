// カエルの絵（fgb- きほん、fgt- オタマジャクシの しっぽ、fgc- なきごえ、fgs- くっつく ゆびと した、fgh- れきし、fgw- ことば）。部品は figures-kit2.js。
// 色の約束：カエル＝きみどり（こい みどりの ふち）、おなか＝うすい きいろ、ヒキガエル＝ちゃいろ、オタマジャクシ＝こい はいいろ、みず＝みずいろ、なきぶくろ＝うすい クリーム、ねんえき＝みずいろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, box, kid, adult, face, drop, dot, star, ng, ok, chip, bar, say, sun, moon, flow } = window.AHA_KIT2;
  const FROG = '#8cc084', FROGD = '#4f8f4a', BELLY = '#eef0d0', TOAD = '#b58a5c', TOADD = '#7d5a39', TAD = '#5f5a50', SAC = '#f3ecd0', MUC = '#9cc6dc';
  // よこむきの カエル（みぎむき）。o.col: からだの いろ、o.sac: のどの ふくろの おおきさ、o.cheek: ほおの ふくろ、o.flip: ひだりむき
  const frog = (x, y, s = 1, o = {}) => {
    const col = o.col || FROG, dk = o.dk || FROGD;
    const sac = o.sac ? `<ellipse cx="34" cy="10" rx="${o.sac}" ry="${o.sac * 0.8}" style="fill:${SAC};stroke:${dk};stroke-width:1.5"/>` : '';
    const cheek = o.cheek ? `<circle cx="22" cy="2" r="${o.cheek}" style="fill:${SAC};stroke:${dk};stroke-width:1.5"/>` : '';
    return `<g transform="translate(${x} ${y}) scale(${o.flip ? -s : s} ${s})">
      <ellipse cx="-4" cy="2" rx="32" ry="19" transform="rotate(-12 -4 2)" style="fill:${col};stroke:${dk};stroke-width:2"/>
      <ellipse cx="24" cy="-6" rx="18" ry="13" style="fill:${col};stroke:${dk};stroke-width:2"/>
      <path d="M8 8Q24 18 40 2" style="fill:${BELLY};stroke:none"/>
      <path d="M-22 4Q-40 10 -26 22Q-8 26 4 20" style="fill:${col};stroke:${dk};stroke-width:2"/>
      <path d="M-26 22L-40 24M-26 22L-34 28M2 20L14 22" style="stroke:${dk};stroke-width:2.5;stroke-linecap:round"/>
      <path d="M16 8L18 20L26 21" style="fill:none;stroke:${dk};stroke-width:3;stroke-linecap:round"/>
      <circle cx="28" cy="-18" r="7" style="fill:${col};stroke:${dk};stroke-width:2"/><circle cx="29" cy="-18" r="3.6" class="coal"/>
      <path d="M22 0Q32 4 41 -4" style="fill:none;stroke:${dk};stroke-width:1.5"/>${sac}${cheek}</g>`;
  };
  // オタマジャクシ（みぎむき）。o.tail: しっぽの ながさ、o.hind / o.front: あし
  const tad = (x, y, s = 1, o = {}) => {
    const tl = o.tail === undefined ? 44 : o.tail, col = o.col || TAD, tc = o.tailCol || col;
    const tail = tl > 0 ? `<path d="M-10 -6Q${-10 - tl * 0.5} -12 ${-10 - tl} 0Q${-10 - tl * 0.5} 10 -10 6Z" style="fill:${tc};opacity:0.85"/>` : '';
    const hind = o.hind ? `<path d="M-8 6L-14 16L-6 18" style="fill:none;stroke:${col};stroke-width:${o.hind};stroke-linecap:round"/>` : '';
    const front = o.front ? `<path d="M6 6L8 15L13 16" style="fill:none;stroke:${col};stroke-width:3;stroke-linecap:round"/>` : '';
    return `<g transform="translate(${x} ${y}) scale(${s})">${tail}${hind}${front}<ellipse cx="2" cy="0" rx="14" ry="10" style="fill:${col}"/><circle cx="9" cy="-4" r="2.2" style="fill:#ffffff"/></g>`;
  };
  const water = (y = 110, h = 90) => `<rect x="0" y="${y}" width="320" height="${h}" style="fill:${C.waterL}"/>`;
  const leaf = (x, y, s = 1, r = 0) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0Q30 -26 60 0Q30 26 0 0Z" style="fill:${C.green}"/><path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0H56" style="stroke:#1f6b4a;stroke-width:1.5"/>`;
  const yearTag = (x, y, s) => { const w = s.length * 10 + 26; return `<rect x="${x - w / 2}" y="${y - 16}" width="${w}" height="26" rx="13" style="fill:${C.pale}"/>${T(x, y + 2, s, 'tx-s')}`; };
  const hexes = (x0, y0, r, nx, ny, fill = FROG) => { let s = ''; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const cx = x0 + i * r * 1.8 + (j % 2) * r * 0.9, cy = y0 + j * r * 1.56; let d = ''; for (let k = 0; k < 6; k++) { const a = (60 * k + 30) * Math.PI / 180; d += `${k ? 'L' : 'M'}${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`; } s += `<path d="${d}Z" style="fill:${fill};stroke:${MUC};stroke-width:${r * 0.18}"/>`; } return s; };
  const ear = (x, y) => `<path d="M${x} ${y}q10 -6 10 4q0 8 -8 10" style="fill:none;stroke:${C.gray};stroke-width:3;stroke-linecap:round"/>`;
  const notes = (x, y) => `<path d="M${x} ${y}v-22l12 -4v22" style="fill:none;stroke:${C.purple};stroke-width:2.5"/><ellipse cx="${x - 4}" cy="${y}" rx="5" ry="4" style="fill:${C.purple}"/><ellipse cx="${x + 8}" cy="${y - 4}" rx="5" ry="4" style="fill:${C.purple}"/>`;
  const waves = (x, y, n = 3, col = C.orange) => Array.from({ length: n }, (_, i) => `<path d="M${x + i * 9} ${y - 10 - i * 4}q${6 + i * 3} ${10 + i * 4} 0 ${20 + i * 8}" style="fill:none;stroke:${col};stroke-width:2.5;stroke-linecap:round"/>`).join('');
  const book = (x, y, w = 60, h = 76, col = C.brown) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:${col}"/><rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="2" style="fill:${C.pale}"/>`;
  const fly = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="4" class="coal"/><ellipse cx="${x - 2}" cy="${y - 5}" rx="5" ry="3" style="fill:#e6eef0;stroke:${C.gray}"/><ellipse cx="${x + 3}" cy="${y - 5}" rx="5" ry="3" style="fill:#e6eef0;stroke:${C.gray}"/>`;
  const glass = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:#e6f1f4;stroke:${C.gray};stroke-width:3"/>`;
  // まえから みた ゆび（まるい さき）
  const finger = (x, y, len, ang, col = FROG, pad = 6) => { const r = ang * Math.PI / 180, ex = x + len * Math.cos(r), ey = y + len * Math.sin(r); return `<path d="M${x} ${y}L${ex.toFixed(1)} ${ey.toFixed(1)}" style="stroke:${col};stroke-width:5;stroke-linecap:round"/><circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="${pad}" style="fill:${col};stroke:${FROGD};stroke-width:1.5"/>`; };

  // ---------- きほん（fgb-） ----------
  F['frog-basics'] = {
    alt: 'みどりの カエルが すわって いる。うしろあしが ながく、めが うえに ついて いる',
    svg: `${leaf(40, 140, 2.6, -6)}${frog(160, 104, 1.9)}${cap('しっぽの ない、とぶ いきもの')}`,
  };
  F['fgb-amphibian'] = {
    alt: 'みずの なかで えらで いきを する オタマジャクシと、りくに あがって はいで いきを する カエル',
    svg: `${water(96, 80)}${tad(90, 136, 1.4)}${T(90, 112, 'こども：みず', 'tx-s')}${A('M130 128Q160 90 196 92')}
      <path d="M190 96H320" style="stroke:${C.brown};stroke-width:6"/>${frog(250, 66, 1.1)}${T(250, 30, 'おとな：りくでも', 'tx-s')}
      ${cap('みずと りくの「りょうせいるい」')}`,
  };
  F['fgb-notail'] = {
    alt: 'カエルの からだは あたまと どうだけで、しっぽが ない。トカゲには しっぽが ある',
    svg: `${frog(96, 92, 1.5)}<rect x="40" y="56" width="60" height="70" rx="10" style="fill:none;stroke:${C.blue};stroke-width:2;stroke-dasharray:5 4"/><rect x="104" y="48" width="56" height="50" rx="10" style="fill:none;stroke:${C.orange};stroke-width:2;stroke-dasharray:5 4"/>
      ${T(70, 146, 'どう', 'tx-s')}${T(132, 40, 'あたま', 'tx-s')}${ng(30, 112, 10)}${T(30, 140, 'しっぽ', 'tx-s')}
      <path d="M200 110Q220 90 250 100Q280 110 300 96Q304 120 280 118Q250 122 230 120L200 128Q186 120 200 110Z" style="fill:${C.brown}"/>${T(256, 148, 'トカゲは しっぽ あり', 'tx-s')}
      ${cap('「むびもく」＝しっぽが ない')}`,
  };
  F['fgb-feet'] = {
    alt: 'まえあしは ゆびが 4ほん、うしろあしは ゆびが 5ほんで、ゆびの あいだに みずかきが ある',
    svg: `<g>${[-150, -115, -80, -45].map(a => finger(90, 120, 42, a, FROG, 5)).join('')}<ellipse cx="90" cy="128" rx="20" ry="12" style="fill:${FROG};stroke:${FROGD};stroke-width:2"/></g>${T(90, 160, 'まえあし 4ほん', 'tx-s')}
      <path d="${[-110, -95, -80, -65, -45].map((a, i) => { const r = a * Math.PI / 180, l = [64, 74, 76, 70, 54][i] - 6; return `${i ? 'L' : 'M'}${(226 + l * Math.cos(r)).toFixed(1)} ${(130 + l * Math.sin(r)).toFixed(1)}`; }).join('')}L226 130Z" style="fill:${C.waterL};stroke:${C.blue};stroke-width:1.5"/>
      <g>${[-110, -95, -80, -65, -45].map((a, i) => finger(226, 130, [64, 74, 76, 70, 54][i], a, FROG, 5)).join('')}<ellipse cx="226" cy="136" rx="22" ry="12" style="fill:${FROG};stroke:${FROGD};stroke-width:2"/></g>${T(226, 166, 'うしろあし 5ほん＋みずかき', 'tx-s')}
      ${cap('まえは 4ほん、うしろは 5ほん')}`,
  };
  F['fgb-count'] = {
    alt: 'せかいの りょうせいるい 9169しゅの うち、カエルは 8085しゅで やく 9わり。イモリ・サンショウウオは 848しゅ、アシナシイモリは 236しゅ',
    svg: `${bar(120, 40, 176, 26, FROG, 'カエル', '')}${T(208, 58, '8085', 'tx-w')}
      ${bar(120, 84, 19, 26, C.orange, 'イモリなど', '848')}
      ${bar(120, 128, 6, 26, C.purple, 'アシナシイモリ', '236')}
      ${cap('りょうせいるいの やく 9わりが カエル')}`,
  };
  F['fgb-toad'] = {
    alt: 'すらりと した カエルは フロッグ、ずんぐりした ヒキガエルの ような ものは トードと よぶ ことが おおい',
    svg: `${frog(84, 96, 1.3)}${T(84, 150, 'フロッグ', 'tx')}
      ${frog(236, 100, 1.4, { col: TOAD, dk: TOADD })}${[0, 1, 2, 3, 4].map(i => dot(212 + i * 9, 90 + (i % 2) * 6, 3, TOADD)).join('')}${T(236, 150, 'トード', 'tx')}
      ${cap('えいごでは 2つの よびかた')}`,
  };
  F['fgb-skin'] = {
    alt: 'カエルは はいだけで なく、しめった ひふからも さんそを とりいれる。ひふは ねんえきで ぬれて いる',
    svg: `${frog(150, 100, 2)}${[0, 1, 2, 3, 4].map(i => drop(100 + i * 26, 56 + (i % 2) * 10, 0.9, MUC)).join('')}
      ${A('M40 60Q70 70 92 82')}${T(42, 50, 'さんそ', 'tx-s')}${A('M290 60Q260 70 230 80')}${T(286, 50, 'さんそ', 'tx-s')}
      ${T(160, 24, 'ひふは ねんえきで ぬるぬる', 'tx-s')}
      ${cap('ひふでも いきを する')}`,
  };
  F['fgb-sunny'] = {
    alt: 'はれた ひ、ヒキガエルは しめった つちの なか、アマガエルは きの はの かげ、トノサマガエルは いけの みずの なかに いる',
    svg: `${sun(296, 24, 12)}<rect x="0" y="120" width="110" height="60" style="fill:${C.brown}"/>${frog(56, 146, 0.8, { col: TOAD, dk: TOADD })}${T(56, 112, 'つちの なか', 'tx-s')}
      ${leaf(118, 60, 1.6, 10)}${frog(160, 92, 0.6)}${T(160, 132, 'はの かげ', 'tx-s')}
      <rect x="220" y="110" width="100" height="70" style="fill:${C.waterL}"/>${frog(268, 146, 0.8, { col: '#7fae6c' })}${T(268, 102, 'みずの なか', 'tx-s')}
      ${cap('かわく ひは かくれる')}`,
  };
  F['fgb-heart'] = {
    alt: 'さかなの しんぞうは 2へや、カエルは 3へや（しんぼう 2つと しんしつ 1つ）、ひとは 4へや',
    svg: `${[[60, 2, 'さかな'], [160, 3, 'カエル'], [260, 4, 'ひと']].map(([x, n, s]) => {
      const cells = n === 2 ? `<rect x="${x - 26}" y="60" width="52" height="34" rx="8" style="fill:${C.pink}"/><rect x="${x - 26}" y="98" width="52" height="34" rx="8" style="fill:${C.red}"/>`
        : n === 3 ? `<rect x="${x - 30}" y="60" width="28" height="34" rx="8" style="fill:${C.pink}"/><rect x="${x + 2}" y="60" width="28" height="34" rx="8" style="fill:${C.pink}"/><rect x="${x - 30}" y="98" width="60" height="34" rx="8" style="fill:${C.red}"/>`
          : `<rect x="${x - 30}" y="60" width="28" height="34" rx="8" style="fill:${C.pink}"/><rect x="${x + 2}" y="60" width="28" height="34" rx="8" style="fill:${C.pink}"/><rect x="${x - 30}" y="98" width="28" height="34" rx="8" style="fill:${C.red}"/><rect x="${x + 2}" y="98" width="28" height="34" rx="8" style="fill:${C.red}"/>`;
      return `${cells}${T(x, 48, s, 'tx-s')}${T(x, 156, n + 'へや', 'tx')}`; }).join('')}
      ${cap('カエルの しんぞうは 3へや')}`,
  };
  F['fgb-tongue'] = {
    alt: 'カエルが したを のばして むしを つかまえる',
    svg: `${frog(110, 110, 1.6)}<path d="M176 96Q220 70 250 64" style="fill:none;stroke:${C.pink};stroke-width:7;stroke-linecap:round"/><circle cx="252" cy="63" r="8" style="fill:${C.pink}"/>${fly(266, 56)}
      ${cap('したで むしを ぺたっ')}`,
  };
  F['fgb-survive'] = {
    alt: 'たまごが 1000こ あったら、かえるのは やく 618こ、オタマジャクシの じきを いきのびるのは やく 72こ、りくに あがれるのは やく 45こ',
    svg: `${bar(110, 34, 180, 22, C.grayL, 'たまご', '')}${T(200, 50, '1000', 'tx-s')}
      ${bar(110, 66, 111, 22, C.waterL, 'かえる', '618')}
      ${bar(110, 98, 13, 22, C.blue, 'オタマジャクシ', '72')}
      ${bar(110, 130, 8, 22, FROG, 'りくへ', '45')}
      ${cap('おとなに なれるのは ひとにぎり')}`,
  };
  F['fgb-look'] = {
    alt: 'カエルを さわらずに しゃしんに とって、まえあしと うしろあしの ゆびの かずと みずかきを みる',
    svg: `${frog(110, 110, 1.6)}<rect x="200" y="50" width="70" height="100" rx="10" style="fill:${C.night}"/><rect x="206" y="58" width="58" height="76" rx="4" style="fill:${C.waterL}"/>${frog(236, 102, 0.6)}<circle cx="235" cy="142" r="4" style="fill:#ffffff"/>
      ${ok(110, 140, 12)}${T(150, 40, 'ゆびの かずを みる', 'tx-s')}
      ${cap('さわらずに しゃしんで みる')}`,
  };

  // ---------- オタマジャクシの しっぽ（fgt-） ----------
  F['fgt-hind'] = {
    alt: 'しっぽの つけねから、うしろあしが ちいさく はえて くる',
    svg: `${water(0, 180)}${tad(170, 96, 3, { hind: 3 })}<circle cx="136" cy="134" r="26" style="fill:none;stroke:${C.red};stroke-width:2.5"/>${T(80, 168, 'うしろあし', 'tx-s')}
      ${cap('まず うしろあしが でる')}`,
  };
  F['fgt-inside'] = {
    alt: 'まえあしは からだの なかで そだつ。おなかがわの ひふは うすく、まえあしが すけて みえる',
    svg: `${water(0, 180)}<g transform="translate(160 96) scale(3)"><path d="M-10 -6Q-30 -12 -50 0Q-30 10 -10 6Z" style="fill:${TAD};opacity:0.85"/><ellipse cx="2" cy="0" rx="14" ry="10" style="fill:${TAD}"/><ellipse cx="4" cy="3" rx="9" ry="5" style="fill:#a8a090"/><path d="M2 2L5 7L9 7" style="fill:none;stroke:${FROG};stroke-width:1.6;stroke-linecap:round"/><path d="M-8 6L-14 16L-6 18" style="fill:none;stroke:${TAD};stroke-width:3;stroke-linecap:round"/></g>
      ${T(250, 160, 'すけて みえる まえあし', 'tx-s')}${L('M200 148L176 112')}
      ${cap('まえあしは ひふの うちがわで そだつ')}`,
  };
  F['fgt-leftfirst'] = {
    alt: 'うえから みた オタマジャクシ。ひだりの まえあしは ひだりの えらあなから さきに でる。みぎは ひふを やぶって 1にち ほど おくれる',
    svg: `${water(0, 180)}<g transform="translate(160 88)"><path d="M-6 30Q-14 62 0 80Q14 62 6 30Z" style="fill:${TAD};opacity:0.85"/><ellipse cx="0" cy="0" rx="34" ry="40" style="fill:${TAD}"/><circle cx="-14" cy="-24" r="4" style="fill:#ffffff"/><circle cx="14" cy="-24" r="4" style="fill:#ffffff"/>
      <circle cx="-30" cy="14" r="5" class="coal"/><path d="M-32 12L-56 0L-62 6" style="fill:none;stroke:${FROG};stroke-width:6;stroke-linecap:round"/></g>
      ${T(70, 64, 'ひだり：あなから', 'tx-s')}${T(258, 64, 'みぎ：あとから', 'tx-s')}${T(258, 84, '（1にち ほど おそい）', 'tx-s')}<path d="M220 98L198 104" style="stroke:${C.gray};stroke-width:2;stroke-dasharray:4 3"/>
      ${cap('ひだりの まえあしが さきに でる')}`,
  };
  F['fgt-mouth'] = {
    alt: 'オタマジャクシは いけの かべの もを くちを うごかして たべる。まえあしが そろうと はが なくなり たべなく なる',
    svg: `<rect x="0" y="0" width="150" height="180" style="fill:${C.waterL}"/><rect x="0" y="0" width="16" height="180" style="fill:${C.green}"/><g transform="translate(46 90) scale(-1.6 1.6)"><path d="M-10 -6Q-32 -12 -54 0Q-32 10 -10 6Z" style="fill:${TAD};opacity:0.85"/><ellipse cx="2" cy="0" rx="14" ry="10" style="fill:${TAD}"/></g>${T(80, 150, 'もを たべる', 'tx-s')}
      ${A('M160 90H186')}${tad(250, 90, 1.6, { hind: 3, front: true, tail: 24 })}<circle cx="276" cy="88" r="12" style="fill:none;stroke:${C.red};stroke-width:2"/>${T(250, 150, 'はが なくなる', 'tx-s')}
      ${cap('くちも かわる')}`,
  };
  F['fgt-shrink'] = {
    alt: 'しっぽは きれて おちずに、すこしずつ みじかく なる。たべない あいだの えいようにも なる',
    svg: `${water(0, 180)}${[[60, 50], [160, 26], [262, 6]].map(([x, t], i) => tad(x + 20, 92, 1.2, { tail: t, hind: 3, front: i > 0 })).join('')}${A('M98 130H128')}${A('M200 130H230')}
      ${T(60, 150, 'ながい', 'tx-s')}${T(160, 150, 'みじかい', 'tx-s')}${T(262, 150, 'ほとんど ない', 'tx-s')}
      ${cap('しっぽは すこしずつ ちぢむ')}`,
  };
  F['fgt-hormone'] = {
    alt: 'のどの こうじょうせんから でる ホルモンが ふえると、しっぽが ちぢむ あいずに なる',
    svg: `${water(0, 180)}${tad(170, 96, 3.2, { hind: 3 })}<circle cx="196" cy="122" r="7" style="fill:${C.orange}"/>${T(250, 160, 'こうじょうせん', 'tx-s')}${L('M216 150L200 130')}
      ${[0, 1, 2, 3].map(i => dot(150 - i * 22, 96 + (i % 2) * 8, 4, C.orange)).join('')}${A('M120 70H40')}${T(80, 60, 'ホルモン', 'tx-s')}
      ${cap('あいずは「こうじょうせん ホルモン」')}`,
  };
  F['fgt-two'] = {
    alt: 'さいぼうが じぶんから しぬ「じさつせつ」と、まわりから こわされる「たさつせつ」',
    svg: `${box(16, 30, 136, 120, C.grayL)}<circle cx="84" cy="84" r="26" style="fill:${C.pink}"/>${waves(70, 84, 2, C.red)}${T(84, 136, 'じぶんから', 'tx-s')}
      ${box(168, 30, 136, 120, C.grayL)}<circle cx="236" cy="84" r="26" style="fill:${C.pink}"/>${[0, 60, 120, 180, 240, 300].map(a => { const r = a * Math.PI / 180; return `<path d="M${(236 + 44 * Math.cos(r)).toFixed(1)} ${(84 + 44 * Math.sin(r)).toFixed(1)}L${(236 + 30 * Math.cos(r)).toFixed(1)} ${(84 + 30 * Math.sin(r)).toFixed(1)}" class="arw"/>`; }).join('')}${T(236, 136, 'まわりから', 'tx-s')}
      ${cap('2つの かんがえかた')}`,
  };
  F['fgt-immune'] = {
    alt: 'おとなの カエルの からだを まもる さいぼうが、オタマジャクシの しっぽを よそものとして たいじする という かんがえ',
    svg: `${water(0, 180)}${tad(200, 96, 2.6, { hind: 3, front: true, tail: 60 })}${[0, 1, 2].map(i => `<circle cx="${70 + i * 30}" cy="${70 + (i % 2) * 40}" r="11" style="fill:${C.purple}"/><circle cx="${66 + i * 30}" cy="${67 + (i % 2) * 40}" r="2" style="fill:#ffffff"/><circle cx="${74 + i * 30}" cy="${67 + (i % 2) * 40}" r="2" style="fill:#ffffff"/>`).join('')}
      ${say(16, 18, 120, 30, 'よそもの だ！', 70, 58)}
      ${cap('しっぽを まもりの さいぼうが たいじ？')}`,
  };
  F['fgt-regrow'] = {
    alt: 'オタマジャクシの しっぽが きれても、1しゅうかん ほどで また およげる しっぽが はえる',
    svg: `${water(0, 180)}${tad(80, 80, 1.5, { tail: 12 })}<path d="M46 72V88" style="stroke:${C.red};stroke-width:2;stroke-dasharray:3 3"/>${T(80, 130, 'きれた', 'tx-s')}
      ${A('M130 80H186')}${T(158, 66, '1しゅうかん', 'tx-s')}${tad(262, 80, 1.5)}${T(250, 130, 'また はえた', 'tx-s')}
      ${cap('きれた しっぽは また はえる')}`,
  };
  F['fgt-red'] = {
    alt: 'ヤゴが いっしょに いると、アマガエルの オタマジャクシの しっぽが あざやかな だいだいいろに なる',
    svg: `${water(0, 180)}${tad(90, 70, 1.6)}${T(90, 112, 'ふつう', 'tx-s')}
      ${tad(240, 70, 1.6, { tailCol: '#e07a3a' })}<g transform="translate(240 140)"><ellipse rx="26" ry="9" style="fill:#7a6a3a"/><circle cx="26" cy="0" r="8" style="fill:#7a6a3a"/><path d="M-6 6L-14 16M4 6L0 18M12 6L16 16" style="stroke:#7a6a3a;stroke-width:2"/></g>${T(176, 146, 'ヤゴ', 'tx-s')}${T(240, 112, 'しっぽが だいだい', 'tx-s')}
      ${cap('ヤゴが いると しっぽが あかく')}`,
  };
  F['fgt-land'] = {
    alt: 'まえあしが そろい しっぽが みじかく なると、ひらおよぎで およぎ、やく 2センチの こガエルが いけを はなれる',
    svg: `${water(100, 80)}<path d="M180 100Q230 70 320 76V100Z" style="fill:${C.brown}"/>${tad(90, 130, 1.5, { tail: 18, hind: 4, front: true })}${A('M130 118Q170 96 200 86')}${frog(240, 72, 0.6)}
      ${L('M222 92H258')}${T(240, 108, 'やく 2センチ', 'tx-s')}
      ${cap('こガエルが りくへ')}`,
  };
  F['fgt-look'] = {
    alt: 'しっぽの ながい じゅんに しゃしんを ならべ、ひだりの まえあしだけ でて いる こを さがす',
    svg: `${[0, 1, 2, 3].map(i => `<rect x="${12 + i * 76}" y="40" width="68" height="70" rx="6" style="fill:${C.waterL};stroke:${C.gray}"/>${tad(56 + i * 76, 76, 0.9, { tail: [44, 34, 20, 6][i], hind: i ? 3 : 0, front: i > 1 })}`).join('')}
      <rect x="164" y="36" width="76" height="78" rx="8" style="fill:none;stroke:${C.red};stroke-width:3"/>${T(202, 136, 'ひだりだけ？', 'tx-s')}
      ${cap('しっぽの ながい じゅんに ならべよう')}`,
  };

  // ---------- なきごえ（fgc-） ----------
  F['frog-call'] = {
    alt: 'カエルが くちを とじた まま、のどの したの なきぶくろを ふくらませて なく',
    svg: `${leaf(30, 140, 2.8, -4)}${frog(150, 100, 2, { sac: 13 })}${notes(260, 70)}
      ${cap('くちを とじて、のどを ふくらませる')}`,
  };
  F['fgc-male'] = {
    alt: 'オスが ないて、メスを よぶ',
    svg: `${water(130, 50)}${frog(100, 100, 1.4, { sac: 11 })}${T(100, 160, 'オス', 'tx')}${notes(170, 70)}${A('M184 52H214')}${frog(260, 104, 1.4, { flip: true })}${T(260, 160, 'メス', 'tx')}
      ${cap('オスが メスを よぶ')}`,
  };
  F['fgc-air'] = {
    alt: 'くちを とじた まま、はいと くち・なきぶくろの あいだで くうきを いったり きたり させ、こえたいを ふるわせる',
    svg: `<ellipse cx="110" cy="110" rx="56" ry="34" style="fill:${FROG};opacity:0.5"/><ellipse cx="96" cy="114" rx="22" ry="16" style="fill:${C.pink}"/>${T(96, 152, 'はい', 'tx-s')}
      <circle cx="210" cy="118" r="28" style="fill:${SAC};stroke:${FROGD};stroke-width:2"/>${T(212, 166, 'なきぶくろ', 'tx-s')}
      <path d="M150 80H180" style="stroke:${C.red};stroke-width:5"/>${T(166, 68, 'こえたい', 'tx-s')}
      ${A('M118 100Q160 70 196 100')}${A('M200 130Q160 150 120 124')}
      ${cap('くうきを いったり きたり')}`,
  };
  F['fgc-sac'] = {
    alt: 'なきぶくろが ちいさいと こえも ちいさく、おおきいと こえが おおきく ひびく',
    svg: `${frog(80, 100, 1.3, { sac: 6 })}${notes(140, 70)}${T(80, 156, 'ちいさい ふくろ', 'tx-s')}
      ${frog(220, 100, 1.3, { sac: 14 })}${notes(276, 60)}${notes(300, 90)}${T(220, 156, 'おおきい ふくろ', 'tx-s')}
      ${cap('ふくろが おおきいほど よく ひびく')}`,
  };
  F['fgc-where'] = {
    alt: 'アマガエルや モリアオガエルは のどの したに 1つ、トノサマガエルや ダルマガエルは ほおの りょうがわに 2つ なきぶくろが ある',
    svg: `${frog(84, 96, 1.4, { sac: 12 })}${T(84, 150, 'のどの した', 'tx-s')}${T(84, 170, 'アマガエル など', 'tx-s')}
      ${frog(236, 96, 1.4, { col: '#7fae6c', cheek: 9 })}${T(236, 150, 'ほおの りょうがわ', 'tx-s')}${T(236, 170, 'トノサマガエル など', 'tx-s')}
      ${cap('ふくろの ばしょは しゅるいで ちがう')}`,
  };
  F['fgc-toad'] = {
    alt: 'ヒキガエルには なきぶくろが なく、くちに ためた くうきで なく',
    svg: `${frog(150, 100, 1.9, { col: TOAD, dk: TOADD })}${[0, 1, 2, 3, 4, 5].map(i => dot(110 + i * 11, 92 + (i % 2) * 8, 3.5, TOADD)).join('')}
      <circle cx="220" cy="118" r="20" style="fill:none;stroke:${C.gray};stroke-width:2;stroke-dasharray:4 3"/>${ng(220, 118, 10)}${T(250, 160, 'ふくろ なし', 'tx-s')}
      ${cap('ヒキガエルは くちの くうきで なく')}`,
  };
  F['fgc-release'] = {
    alt: 'まだ たまごを うむ じゅんびが できて いない メスは「かいじょおん」を だして オスから にげる',
    svg: `${frog(110, 104, 1.4, { sac: 9 })}${T(110, 156, 'オス', 'tx-s')}${frog(230, 104, 1.4)}${T(230, 156, 'メス', 'tx-s')}
      ${say(190, 20, 110, 32, 'いまは だめ', 236, 70)}${A('M284 98H314')}
      ${cap('メスの「かいじょおん」')}`,
  };
  F['fgc-click'] = {
    alt: 'アフリカツメガエルは みずの なかで、くっついた 2まいの まるい なんこつが はがれる ときの カチッと いう おとで なく',
    svg: `${water(0, 180)}<ellipse cx="90" cy="96" rx="34" ry="12" style="fill:${C.pale};stroke:${C.brown};stroke-width:2"/><ellipse cx="90" cy="76" rx="34" ry="12" style="fill:${C.pale};stroke:${C.brown};stroke-width:2"/>${T(90, 134, 'くっついて いる', 'tx-s')}
      ${A('M140 86H176')}<ellipse cx="236" cy="110" rx="34" ry="12" style="fill:${C.pale};stroke:${C.brown};stroke-width:2"/><ellipse cx="236" cy="56" rx="34" ry="12" style="fill:${C.pale};stroke:${C.brown};stroke-width:2"/>${star(236, 84, 12, C.yellow)}${T(290, 90, 'カチッ', 'tx-s')}
      ${cap('くうきを つかわず カチッ')}`,
  };
  F['fgc-water'] = {
    alt: 'ツチガエルは りくでは なきぶくろを ふくらませ、みずの なかでは ふくらませずに おなかを ちぢめて なく',
    svg: `<rect x="0" y="0" width="150" height="120" style="fill:#fffaf0"/><rect x="0" y="120" width="150" height="60" style="fill:${C.brown}"/>${frog(76, 96, 1.2, { col: '#8c8a5c', dk: '#5d5a35', sac: 9 })}${T(76, 150, 'りく', 'tx-s')}
      <rect x="170" y="0" width="150" height="180" style="fill:${C.waterL}"/>${frog(244, 96, 1.2, { col: '#8c8a5c', dk: '#5d5a35' })}${A('M244 140V120')}${T(244, 160, 'おなかを ちぢめる', 'tx-s')}
      ${cap('みずの なかでも なく ツチガエル')}`,
  };
  F['fgc-ai'] = {
    alt: 'よるの たんぼの ろくおんから、エーアイが 5しゅの カエルの こえを ききわける',
    svg: `<rect x="0" y="0" width="320" height="180" style="fill:${C.night}"/>${moon(286, 30, 12)}<rect x="30" y="80" width="50" height="70" rx="8" style="fill:${C.gray}"/><circle cx="55" cy="100" r="12" style="fill:${C.grayL}"/>${T(55, 170, 'ろくおん', 'tx-w')}
      ${A('M90 110H130')}${[0, 1, 2, 3, 4].map(i => `<rect x="${144 + i * 34}" y="${100 - [20, 34, 14, 40, 26][i]}" width="20" height="${[20, 34, 14, 40, 26][i] * 2}" rx="4" style="fill:${[FROG, C.yellow, C.orange, C.pink, C.blue][i]}"/>`).join('')}${T(226, 160, '5しゅるいを ききわけ', 'tx-w')}
      ${cap('こえで しゅるいが わかる')}`,
  };
  F['fgc-rain'] = {
    alt: 'くもが でて きて、あめの まえに アマガエルが なく。くうきが おす ちから（きあつ）の かわりかたを かんじて いると かんがえられて いる',
    svg: `<ellipse cx="110" cy="40" rx="60" ry="22" style="fill:${C.gray}"/><ellipse cx="170" cy="46" rx="50" ry="20" style="fill:${C.gray}"/>${[0, 1, 2].map(i => drop(240 + i * 22, 40 + i * 10, 0.9)).join('')}
      ${leaf(60, 140, 2.4, -6)}${frog(140, 118, 1.2, { sac: 10 })}${notes(200, 110)}${T(260, 150, 'きあつの かわり？', 'tx-s')}
      ${cap('あめの まえに なく ことが ある')}`,
  };
  F['fgc-look'] = {
    alt: 'よる、おとなと いっしょに たんぼの そばで カエルの こえを きく',
    svg: `<rect x="0" y="0" width="320" height="180" style="fill:${C.night}"/>${moon(40, 30, 12)}<rect x="0" y="134" width="320" height="46" style="fill:#3e5a46"/>
      ${adult(100, 60, 0.75, { shirt: C.blue })}${kid(146, 82, 0.75)}${ear(160, 84)}${notes(240, 120)}${notes(286, 110)}
      ${cap('よるの たんぼで きいて みよう')}`,
  };

  // ---------- くっつく ゆびと した（fgs-） ----------
  F['frog-sticky'] = {
    alt: 'まどガラスに アマガエルが はりついて いる。ゆびの さきが まるく ふくらんで いる',
    svg: `${glass(40, 10, 240, 160)}<g transform="translate(160 92) rotate(-90)">${frog(0, 0, 1.6)}</g>${[[-30, -20], [28, -24], [-36, 40], [30, 42]].map(([dx, dy]) => `<circle cx="${160 + dx}" cy="${92 + dy}" r="6" style="fill:${FROG};stroke:${FROGD};stroke-width:1.5"/>`).join('')}
      ${cap('ゆびの さきが まるい')}`,
  };
  F['fgs-hex'] = {
    alt: 'ゆびさきを けんびきょうで みると、ちょっけい やく 10マイクロメートルの ろっかっけいの さいぼうが タイルの ように ならび、あいだに みぞが ある',
    svg: `${finger(50, 150, 60, -60, FROG, 16)}<circle cx="80" cy="98" r="20" style="fill:none;stroke:${C.red};stroke-width:2"/>${L('M98 90L150 40')}${L('M98 108L150 160')}
      <clipPath id="fgsHexClip"><circle cx="230" cy="100" r="74"/></clipPath><g clip-path="url(#fgsHexClip)">${hexes(150, 20, 15, 7, 8)}</g><circle cx="230" cy="100" r="74" style="fill:none;stroke:${C.red};stroke-width:2"/>
      ${cap('ろっかっけいの タイルと みぞ')}`,
  };
  F['fgs-pegs'] = {
    alt: 'ろっかっけいの さいぼうの ひょうめんには、さらに こまかい でっぱりが びっしり ならんで いる',
    svg: `${hexes(30, 60, 26, 2, 2)}<circle cx="60" cy="60" r="16" style="fill:none;stroke:${C.red};stroke-width:2"/>${L('M76 54L150 30')}${L('M76 70L150 160')}
      <rect x="150" y="30" width="150" height="130" rx="10" style="fill:${C.grayL}"/>${Array.from({ length: 48 }, (_, i) => `<circle cx="${164 + (i % 8) * 18 + (Math.floor(i / 8) % 2) * 9}" cy="${44 + Math.floor(i / 8) * 21}" r="6" style="fill:${FROG}"/>`).join('')}
      ${cap('もっと こまかい でっぱり')}`,
  };
  F['fgs-gland'] = {
    alt: 'みぞに ねんえきを だす あなが ひらいて いて、ゆびさきは いつも ぬれて いる',
    svg: `${hexes(36, 36, 20, 7, 4)}${[[96, 60], [168, 92], [240, 60], [132, 124]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" style="fill:${C.blue}"/>${drop(x + 10, y + 12, 0.7, MUC)}`).join('')}
      ${T(160, 170, 'あおい まる：ねんえきの でぐち', 'tx-s')}
      ${cap('みぞから ねんえきが でる')}`,
  };
  F['fgs-gap'] = {
    alt: 'ゆびと ガラスの あいだの えきの あつさは、まんなかの あたいで 6ナノメートルしか ない',
    svg: `<rect x="20" y="120" width="280" height="16" style="fill:#e6f1f4;stroke:${C.gray};stroke-width:2"/>${T(160, 156, 'ガラス', 'tx-s')}
      ${[0, 1, 2, 3, 4].map(i => `<path d="M${40 + i * 52} 118V70Q${66 + i * 52} 56 ${88 + i * 52} 70V118" style="fill:${FROG};stroke:${FROGD};stroke-width:1.5"/>`).join('')}<rect x="20" y="117" width="280" height="3" style="fill:${MUC}"/>
      ${say(170, 12, 140, 32, 'すきまは 6ナノメートル', 200, 112)}
      ${cap('ほとんど じかに さわって いる')}`,
  };
  F['fgs-friction'] = {
    alt: 'ぬれて いるのに すべらない。すべりにくさは ねんえきの ねばりでは なく、ガラスに じかに さわった さいぼうの まさつから うまれる',
    svg: `<rect x="20" y="120" width="280" height="16" style="fill:#e6f1f4;stroke:${C.gray};stroke-width:2"/>${[0, 1, 2, 3].map(i => `<path d="M${60 + i * 52} 118V80Q${82 + i * 52} 66 ${104 + i * 52} 80V118" style="fill:${FROG};stroke:${FROGD};stroke-width:1.5"/>`).join('')}
      ${A('M150 40H260')}${T(204, 30, 'ひっぱる', 'tx-s')}<path d="M70 126H230" style="stroke:${C.red};stroke-width:3;stroke-dasharray:6 4"/>${T(150, 162, 'じかの まさつで とまる', 'tx-s')}
      ${cap('ぬれて いるのに すべらない')}`,
  };
  F['fgs-upside'] = {
    alt: 'つるつるの はの うらに さかさまに ぶらさがる カエル。ゆびを めんに ぴったり よせる',
    svg: `<path d="M20 40Q160 0 300 40Q160 60 20 40Z" style="fill:${C.green}"/><g transform="translate(160 86) scale(1 -1)">${frog(0, 0, 1.6)}</g>${[110, 140, 186, 212].map(x => `<circle cx="${x}" cy="48" r="6" style="fill:${FROG};stroke:${FROGD};stroke-width:1.5"/>`).join('')}
      ${cap('さかさまでも つかまれる')}`,
  };
  F['fgs-three'] = {
    alt: 'くっつく しくみの くらべ。きゅうばんは くうきを ぬく、カエルの ゆびは ぬれた えき、ヤモリの ゆびは ほそい け',
    svg: `${box(10, 20, 96, 130, C.grayL)}<path d="M28 110Q58 70 88 110Z" style="fill:${C.waterL};stroke:${C.blue};stroke-width:2"/><rect x="54" y="66" width="8" height="24" style="fill:${C.blue}"/>${T(58, 136, 'くうきを ぬく', 'tx-s')}${T(58, 40, 'きゅうばん', 'tx-s')}
      ${box(112, 20, 96, 130, C.grayL)}<circle cx="160" cy="90" r="22" style="fill:${FROG};stroke:${FROGD};stroke-width:2"/>${drop(160, 120, 1, MUC)}${T(160, 136, 'ぬれた えき', 'tx-s')}${T(160, 40, 'カエル', 'tx-s')}
      ${box(214, 20, 96, 130, C.grayL)}<rect x="236" y="74" width="52" height="24" rx="10" style="fill:${C.brown}"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${240 + i * 5} 98v14" style="stroke:${TOADD};stroke-width:1.5"/>`).join('')}${T(262, 136, 'ほそい け', 'tx-s')}${T(262, 40, 'ヤモリ', 'tx-s')}
      ${cap('くっつく しくみは 3しゅるい')}`,
  };
  F['fgs-tongue'] = {
    alt: 'カエルの したは、ひとの まばたきの 5ばいの はやさで のびる',
    svg: `${frog(70, 110, 1.3)}<path d="M120 100Q190 70 250 64" style="fill:none;stroke:${C.pink};stroke-width:7;stroke-linecap:round"/><circle cx="252" cy="63" r="8" style="fill:${C.pink}"/>${fly(268, 56)}
      ${face(270, 140, 0.8, { eyes: 'closed' })}${T(200, 160, 'まばたきの 5ばい はやい', 'tx-s')}
      ${cap('したは あっと いう まに のびる')}`,
  };
  F['fgs-saliva'] = {
    alt: 'カエルの つばは、えものに ぶつかると さらさらに なって すきまに ながれこみ、そのあと はちみつより ねばく なる',
    svg: `<circle cx="90" cy="96" r="40" style="fill:${C.pink}"/>${[0, 1, 2, 3].map(i => drop(64 + i * 18, 80 + (i % 2) * 22, 1, MUC)).join('')}${T(90, 160, 'ぶつかる：さらさら', 'tx-s')}
      ${A('M140 96H180')}<circle cx="240" cy="96" r="40" style="fill:${C.pink}"/><path d="M210 80Q230 130 250 70Q262 120 276 90" style="fill:none;stroke:${C.yellow};stroke-width:6;stroke-linecap:round"/>${T(240, 160, 'そのあと：ねばねば', 'tx-s')}
      ${cap('つばが かわる')}`,
  };
  F['fgs-look'] = {
    alt: 'いえの なかから まどガラスごしに、カエルの ゆびさきと おふろの きゅうばんフックを くらべて みる',
    svg: `${glass(20, 16, 130, 124)}${[[60, 50], [100, 60], [64, 110], [108, 106]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" style="fill:${FROG};stroke:${FROGD};stroke-width:1.5"/>`).join('')}${T(86, 160, 'カエルの ゆび', 'tx-s')}
      ${glass(170, 16, 130, 124)}<circle cx="235" cy="78" r="38" style="fill:${C.waterL};stroke:${C.blue};stroke-width:2"/><circle cx="235" cy="78" r="10" style="fill:${C.blue}"/>${T(236, 160, 'きゅうばん', 'tx-s')}
      ${cap('ガラスごしに くらべよう')}`,
  };

  // ---------- れきし（fgh-） ----------
  F['frog-history'] = {
    alt: 'カエルと、けんびきょう、でんち、ノーベルしょうの メダル。カエルは かがくの じっけんに つかわれて きた',
    svg: `${frog(70, 110, 1.3)}<rect x="140" y="70" width="18" height="60" rx="4" style="fill:${C.gray}"/><rect x="132" y="128" width="40" height="10" rx="3" style="fill:${C.gray}"/><path d="M158 80L180 70" style="stroke:${C.gray};stroke-width:8"/>
      <rect x="204" y="70" width="26" height="60" rx="4" style="fill:${C.yellow}"/><rect x="211" y="62" width="12" height="8" style="fill:${C.gray}"/><circle cx="276" cy="100" r="22" style="fill:${C.yellow}"/>${star(276, 100, 10, C.orange)}
      ${cap('カエルが おしえて くれた こと')}`,
  };
  F['fgh-1661'] = {
    alt: '1661ねん、マルピーギが カエルの はいで、どうみゃくと じょうみゃくが つながって いる ところを みた',
    svg: `${yearTag(60, 30, '1661ねん')}<ellipse cx="160" cy="100" rx="70" ry="52" style="fill:${C.pink}"/>
      <path d="M100 80Q160 60 220 80" style="fill:none;stroke:${C.red};stroke-width:5"/><path d="M100 120Q160 140 220 120" style="fill:none;stroke:${C.blue};stroke-width:5"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${120 + i * 20} ${75 - (i % 2) * 3}Q${126 + i * 20} 100 ${120 + i * 20} ${127 + (i % 2) * 3}" style="fill:none;stroke:${C.purple};stroke-width:2"/>`).join('')}
      ${T(268, 78, 'どうみゃく', 'tx-s')}${T(268, 130, 'じょうみゃく', 'tx-s')}
      ${cap('はいの なかで つながって いた')}`,
  };
  F['fgh-galvani'] = {
    alt: '1780ねんだい、ガルヴァーニの じっけんで カエルの あしが ぴくっと うごいた',
    svg: `${yearTag(80, 30, '1780ねんだい')}<path d="M150 60L140 120L130 160M170 60L180 120L190 160" style="fill:none;stroke:${FROG};stroke-width:12;stroke-linecap:round"/>
      <path d="M100 80L136 110" style="stroke:${C.orange};stroke-width:4"/><path d="M220 80L184 110" style="stroke:${C.gray};stroke-width:4"/>${star(160, 110, 12, C.yellow)}${waves(200, 140, 2, C.red)}
      ${T(270, 60, 'ぴくっ', 'tx')}
      ${cap('「どうぶつでんき」と よんだ')}`,
  };
  F['fgh-volta'] = {
    alt: 'ボルタは 2しゅるいの きんぞくから でんきが うまれると かんがえ、どうと あえんと ぬれた ぬのを つみかさねた でんたいを つくった',
    svg: `${yearTag(70, 30, '1799ねん')}${[0, 1, 2, 3, 4, 5].map(i => `<rect x="130" y="${50 + i * 21}" width="60" height="6" style="fill:${C.orange}"/><rect x="130" y="${56 + i * 21}" width="60" height="6" style="fill:${C.gray}"/><rect x="130" y="${62 + i * 21}" width="60" height="6" style="fill:${C.waterL}"/>`).join('')}
      ${T(244, 70, 'どう', 'tx-s', 'start')}${T(244, 96, 'あえん', 'tx-s', 'start')}${T(244, 122, 'ぬれた ぬの', 'tx-s', 'start')}<rect x="226" y="62" width="10" height="8" style="fill:${C.orange}"/><rect x="226" y="88" width="10" height="8" style="fill:${C.gray}"/><rect x="226" y="114" width="10" height="8" style="fill:${C.waterL}"/>
      ${cap('でんちの もとに なった')}`,
  };
  F['fgh-krogh'] = {
    alt: '1929ねん、クローは しらべる もんだいに ぴったりの どうぶつを えらぶと よいと かいた。カエル、ネズミ、ハエ',
    svg: `${yearTag(70, 30, '1929ねん')}${frog(70, 110, 1)}<g transform="translate(160 110)"><ellipse rx="26" ry="16" style="fill:${C.gray}"/><circle cx="22" cy="-12" r="8" style="fill:${C.gray}"/><path d="M-26 0Q-44 4 -50 -8" style="fill:none;stroke:${C.gray};stroke-width:3"/></g>${fly(250, 110)}
      ${T(70, 150, 'カエル', 'tx-s')}${T(160, 150, 'ネズミ', 'tx-s')}${T(250, 150, 'ハエ', 'tx-s')}
      ${cap('もんだいに ぴったりの どうぶつ')}`,
  };
  F['fgh-1927'] = {
    alt: '1927ねん、アシュハイムと ツォンデクは、おしっこを こどもの ネズミに ちゅうしゃして にんしんを みわける ほうほうを はっぴょうした',
    svg: `${yearTag(70, 30, '1927ねん')}<rect x="60" y="70" width="40" height="70" rx="6" style="fill:${C.pale};stroke:${C.gray};stroke-width:2"/><rect x="64" y="100" width="32" height="36" rx="4" style="fill:${C.yellow}"/>
      ${A('M112 104H170')}<g transform="translate(230 110)"><ellipse rx="34" ry="20" style="fill:${C.gray}"/><circle cx="30" cy="-14" r="10" style="fill:${C.gray}"/><path d="M-34 0Q-54 4 -60 -10" style="fill:none;stroke:${C.gray};stroke-width:3"/></g>
      ${cap('はじめは ネズミで しらべた')}`,
  };
  F['fgh-1930s'] = {
    alt: '1930ねんだいには、ウサギや カエルに たまごを うませる けんさが できた。でも おかねと じかんが かかり、なんにちも まった',
    svg: `${yearTag(80, 30, '1930ねんだい')}${frog(80, 110, 1.1)}${A('M130 110H160')}${[0, 1, 2, 3].map(i => `<circle cx="${180 + i * 12}" cy="120" r="5" style="fill:${TAD}"/>`).join('')}
      <rect x="240" y="60" width="64" height="70" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${T(272, 82, 'なんにちも', 'tx-s')}<path d="M252 96H292M252 108H292M252 120H292" style="stroke:${C.grayL};stroke-width:5"/>
      ${cap('たかくて おそい けんさ')}`,
  };
  F['fgh-1960'] = {
    alt: '1960ねん、ワイドと ゲムツェルが どうぶつを つかわない けんさを つくった。はやくて やすい',
    svg: `${yearTag(70, 30, '1960ねん')}${frog(70, 116, 0.9)}${ng(70, 116, 30)}
      ${A('M120 112H160')}<rect x="180" y="70" width="110" height="70" rx="8" style="fill:${C.grayL}"/>${[0, 1, 2].map(i => `<circle cx="${206 + i * 30}" cy="104" r="12" style="fill:${[C.blue, C.pink, C.yellow][i]}"/>`).join('')}${T(236, 160, 'ぶっしつの はんのう', 'tx-s')}
      ${cap('どうぶつの いらない けんさへ')}`,
  };
  F['fgh-1962'] = {
    alt: '1962ねん、ガードンは カエルの じゅせいらんの かくを とりのぞき、オタマジャクシの ちょうの さいぼうの かくを いれた。たまごは そだって カエルに なった',
    svg: `${yearTag(60, 26, '1962ねん')}${tad(62, 110, 1)}<circle cx="66" cy="112" r="5" style="fill:${C.red}"/>${A('M72 112H106')}
      <circle cx="140" cy="110" r="28" style="fill:${C.pale};stroke:${C.brown};stroke-width:2"/><circle cx="140" cy="110" r="7" style="fill:${C.red}"/>${T(140, 158, 'たまご', 'tx-s')}
      ${A('M176 110H210')}${frog(262, 108, 1)}${T(262, 158, 'カエルに', 'tx-s')}${T(54, 150, 'ちょうの かく', 'tx-s')}
      ${cap('ちょうの さいぼうから カエル')}`,
  };
  F['fgh-2012'] = {
    alt: '2012ねん、ガードンと やまなかしんやが ノーベルしょうを うけた。カエルの じっけんから 50ねんご',
    svg: `${yearTag(70, 30, '2012ねん')}<circle cx="160" cy="98" r="44" style="fill:${C.yellow}"/><circle cx="160" cy="98" r="34" style="fill:none;stroke:${C.orange};stroke-width:3"/>${star(160, 98, 16, C.orange)}
      ${adult(56, 70, 0.7, { shirt: C.blue })}${adult(266, 70, 0.7, { shirt: C.green })}
      ${cap('50ねんごの ノーベルしょう')}`,
  };
  F['fgh-table'] = {
    alt: 'ねんぴょう。1661ねん はい、1780ねんだい あし、1799ねん でんち、1930ねんだい けんさ、1962ねん ちょうの さいぼう、2012ねん ノーベルしょう',
    svg: `<path d="M20 100H300" style="stroke:${C.gray};stroke-width:4"/>${[[30, '1661', 'はい'], [80, '1780', 'あし'], [130, '1799', 'でんち'], [180, '1930', 'けんさ'], [230, '1962', 'ちょう'], [285, '2012', 'しょう']].map(([x, y, s], i) => `<circle cx="${x}" cy="100" r="8" style="fill:${[C.pink, FROG, C.orange, C.yellow, C.purple, C.blue][i]}"/>${T(x, i % 2 ? 140 : 76, y, 'tx-s')}${T(x, i % 2 ? 160 : 56, s, 'tx-s')}`).join('')}
      ${cap('カエルで わかった こと')}`,
  };
  F['fgh-look'] = {
    alt: 'みずそうの オタマジャクシを よこと したから みて、すけて みえる まえあしを さがす',
    svg: `<rect x="40" y="30" width="240" height="120" rx="8" style="fill:${C.waterL};stroke:${C.gray};stroke-width:3"/>${tad(150, 80, 2, { hind: 3 })}
      ${kid(300, 110, 0.6)}${face(140, 172, 0.6)}${A('M150 160V140')}${T(60, 20, 'よこから', 'tx-s')}
      ${cap('したから のぞいて みよう', 196)}`,
    box: '0 0 320 200',
  };

  // ---------- ことば（fgw-） ----------
  F['frog-words'] = {
    alt: 'だいどころの おたまと オタマジャクシは かたちが にて いる',
    svg: `<ellipse cx="90" cy="110" rx="34" ry="24" style="fill:${C.gray}"/><path d="M118 100L230 40" style="stroke:${C.gray};stroke-width:8;stroke-linecap:round"/>${T(90, 160, 'おたま', 'tx')}
      ${tad(250, 120, 2)}${T(240, 160, 'オタマジャクシ', 'tx')}
      ${cap('かたちが そっくり')}`,
  };
  F['fgw-unknown'] = {
    alt: '「かえる」と「かわず」の ごげんは いくつも せつが あって きまって いない',
    svg: `${chip(100, 90, 'かえる', FROG, 40, 'tx')}${chip(220, 90, 'かわず', C.waterL, 40, 'tx')}${T(160, 40, '？', 'tx-b')}${T(60, 40, '？', 'tx-b')}${T(270, 40, '？', 'tx-b')}
      ${cap('どこから きたかは わからない')}`,
  };
  F['fgw-shoki'] = {
    alt: '「にほんしょき」と いう ふるい ほんに、「かへる」と いう ことばが でて くる',
    svg: `${book(40, 50)}${T(70, 90, 'にほん', 'tx-s')}${T(70, 108, 'しょき', 'tx-s')}${A('M110 90H150')}${frog(220, 110, 1.1)}${say(170, 30, 100, 30, 'かへる', 214, 80)}
      ${cap('ふるい ほんの「かへる」')}`,
  };
  F['fgw-kaede'] = {
    alt: 'かえでの きは、むかし「かえるで（かえるの て）」と よばれた',
    svg: `<path transform="translate(90 100) scale(1.2)" d="M0 40L0 10L-30 -4L-12 -6L-20 -30L-4 -18L0 -44L4 -18L20 -30L12 -6L30 -4L0 10" style="fill:${C.red}"/>${T(90, 168, 'かえで', 'tx')}
      <g>${[-150, -115, -80, -45].map(a => finger(230, 130, 46, a, FROG, 6)).join('')}<ellipse cx="230" cy="136" rx="20" ry="12" style="fill:${FROG};stroke:${FROGD};stroke-width:2"/></g>${T(230, 168, 'かえるの て', 'tx')}
      ${cap('「かえるで」から「かえで」へ')}`,
  };
  F['fgw-kawazu'] = {
    alt: 'ふだんの ことばは「かえる」、うたで つかう ことばは「かわず」',
    svg: `${kid(80, 70, 0.8)}${say(20, 16, 120, 30, 'かえる だ！', 80, 60)}${T(80, 170, 'ふだん', 'tx-s')}
      <rect x="190" y="30" width="90" height="120" rx="4" style="fill:${C.pale};stroke:${C.brown};stroke-width:2"/><path d="M262 44V136M244 44V110M226 44V126" style="stroke:${C.brown};stroke-width:2;stroke-dasharray:6 4"/>${T(236, 170, 'うた：かわず', 'tx-s')}
      ${cap('ふだんと うたで よびわけた')}`,
  };
  F['fgw-kajika'] = {
    alt: 'うたの「かわず」は、きれいな こえで なく カジカガエルの ことも あった。やまぶきの はなと いっしょに よまれた',
    svg: `<rect x="0" y="120" width="320" height="60" style="fill:${C.waterL}"/><ellipse cx="120" cy="124" rx="40" ry="12" style="fill:${C.gray}"/>${frog(120, 104, 1, { col: '#9a8e6e', dk: '#6a5e40' })}${notes(170, 90)}
      ${[0, 1, 2, 3, 4].map(i => `<circle cx="${240 + (i % 3) * 22}" cy="${50 + Math.floor(i / 3) * 26 + (i % 2) * 6}" r="9" style="fill:${C.yellow}"/>`).join('')}<path d="M250 130Q256 90 262 50" style="fill:none;stroke:${C.green};stroke-width:3"/>${T(262, 150, 'やまぶき', 'tx-s')}
      ${cap('こえを めでた カジカガエル')}`,
  };
  F['fgw-kairu'] = {
    alt: 'むろまちじだいより あと、はなしことばでは「かいる」とも いった',
    svg: `${chip(90, 90, 'かえる', FROG, 40, 'tx')}${A('M140 90H180')}${chip(230, 90, 'かいる', C.pale, 40, 'tx')}${T(160, 40, 'むろまちじだい より あと', 'tx-s')}
      ${cap('おとが かわった「かいる」')}`,
  };
  F['fgw-kanji'] = {
    alt: 'かんじの「かえる」は、いきものを あらわす「むしへん」と、おとを あらわす「けい」を くみあわせた じ。なきごえから なづけたと いう',
    svg: `<rect x="40" y="50" width="70" height="80" rx="8" style="fill:${C.grayL}"/>${T(75, 96, 'むし', 'tx')}${T(75, 150, 'いきもの', 'tx-s')}${T(130, 96, '＋', 'tx-b')}
      <rect x="150" y="50" width="70" height="80" rx="8" style="fill:${C.pale}"/>${T(185, 96, 'ケイ', 'tx')}${T(185, 150, 'おと', 'tx-s')}${notes(270, 100)}
      ${cap('なきごえから できた じ')}`,
  };
  F['fgw-otama'] = {
    alt: 'えどじだいに、りょうりの しゃくしに かたちが にて いる ことから「おたまじゃくし」と よばれた。むかしは「かえるこ」',
    svg: `${yearTag(70, 30, 'えどじだい')}<ellipse cx="80" cy="110" rx="30" ry="20" style="fill:${C.gray}"/><path d="M106 100L190 60" style="stroke:${C.gray};stroke-width:7;stroke-linecap:round"/>
      ${tad(250, 116, 1.7)}${T(160, 160, 'むかしは「かえるこ」', 'tx-s')}
      ${cap('しゃくしに にて いるから')}`,
  };
  F['fgw-otaga'] = {
    alt: '「おたがじゃくし」から きたと いう せつも ある。でも ほうげんの ちずでは わかやまと しがに 1かしょずつ しか なかった',
    svg: `<path d="M60 40Q120 20 190 50Q250 70 270 120Q230 150 170 140Q100 150 60 120Q40 80 60 40Z" style="fill:${C.grayL};stroke:${C.gray};stroke-width:2"/>${dot(150, 110, 7, C.red)}${dot(176, 96, 7, C.red)}${T(132, 134, 'わかやま', 'tx-s')}${T(208, 86, 'しが', 'tx-s')}
      ${cap('「オタガジャクシ」は 2かしょだけ')}`,
  };
  F['fgw-note'] = {
    alt: 'がくふの おんぷや、びっくりマークも「おたまじゃくし」と よばれる',
    svg: `${[60, 76, 92, 108, 124].map(y => `<path d="M30 ${y}H200" style="stroke:${C.gray};stroke-width:1.5"/>`).join('')}${[[60, 108], [100, 92], [140, 100], [180, 84]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="6" class="coal"/><path d="M${x + 7} ${y}V${y - 40}" style="stroke:#4a4a4a;stroke-width:2"/>`).join('')}
      <rect x="250" y="40" width="14" height="70" rx="6" class="coal"/><circle cx="257" cy="128" r="9" class="coal"/>
      ${cap('おんぷも「おたまじゃくし」')}`,
  };
  F['fgw-frog'] = {
    alt: 'えいごの フロッグは、ふるい えいごの フロッガから。もとは「はねる もの」と いう いみだったと かんがえられて いる',
    svg: `${chip(70, 80, 'フロッガ', C.pale, 40, 'tx-s')}${A('M114 80H150')}${chip(200, 80, 'フロッグ', FROG, 40, 'tx-s')}
      ${frog(250, 140, 0.7)}<path d="M150 150Q200 110 228 136" style="fill:none;stroke:${C.gray};stroke-width:2;stroke-dasharray:4 4"/>${T(90, 150, '「はねる もの」？', 'tx-s')}
      ${cap('はねる ものの なまえ？')}`,
  };
  F['fgw-toad'] = {
    alt: 'ずんぐりした ヒキガエルの ような ものは、えいごで トードと よぶ ことが おおい',
    svg: `${frog(160, 100, 2, { col: TOAD, dk: TOADD })}${[0, 1, 2, 3, 4, 5].map(i => dot(118 + i * 11, 92 + (i % 2) * 8, 3.5, TOADD)).join('')}${T(160, 172, 'トード', 'tx')}
      ${cap('ずんぐりした カエルは トード')}`,
  };
  F['fgw-look'] = {
    alt: 'だいどころの おたまと、オタマジャクシの しゃしんと、がくふの おんぷを ならべて くらべる',
    svg: `<ellipse cx="60" cy="110" rx="26" ry="18" style="fill:${C.gray}"/><path d="M82 100L130 60" style="stroke:${C.gray};stroke-width:6;stroke-linecap:round"/>
      ${tad(180, 110, 1.4)}<ellipse cx="270" cy="120" rx="12" ry="9" class="coal"/><path d="M281 120V60" style="stroke:#4a4a4a;stroke-width:3"/>
      ${T(60, 160, 'おたま', 'tx-s')}${T(170, 160, 'オタマジャクシ', 'tx-s')}${T(272, 160, 'おんぷ', 'tx-s')}
      ${cap('ならべて くらべよう')}`,
  };
})();
