// クラゲの絵（jfb- きほん、jfg- そだちかた、jfs- さすしくみ、jfh- れきし（ひかる クラゲ）、jfw- ことば）。部品は figures-kit2.js。
// 色の約束：クラゲ＝うすい むらさき（ふちは こい むらさき）、い・わっか＝ももいろ、ポリプ＝うすい ちゃいろ、うみ＝みずいろ、どく・はり＝あか、ひかり（GFP）＝みどり、しがいせん＝むらさきの てんせん。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, box, kid, adult, face, drop, dot, star, ng, ok, chip, bar, say, sun, moon, flow } = window.AHA_KIT2;
  const JEL = '#e6dcf0', JELD = '#9d86c0', GUT = '#e3aab2', POL = '#e2c9a4', POLD = '#a98055', SEA = '#cde2e8', SEAD = '#2f4f6a', GLOW = '#4fc26b';
  // クラゲ（よこから）。o.rings: よっつの わっか、o.tent: しょくしゅの ながさ、o.glow: ふちが ひかる、o.squeeze: かさを とじた かたち
  const jelly = (x, y, s = 1, o = {}) => {
    const sq = o.squeeze ? 0.75 : 1, w = 40 * sq, h = o.squeeze ? 44 : 36;
    const bell = `<path d="M${-w} 0Q${-w} ${-h} 0 ${-h}Q${w} ${-h} ${w} 0Q${w / 2} -6 0 -3Q${-w / 2} -6 ${-w} 0Z" style="fill:${o.col || JEL};stroke:${JELD};stroke-width:2"/>`;
    const rings = o.rings === false ? '' : [[-9, -14], [9, -14], [-16, -22], [16, -22]].slice(0, 4).map(([dx, dy]) => `<circle cx="${dx * sq}" cy="${dy * (h / 36)}" r="5" style="fill:none;stroke:${GUT};stroke-width:3"/>`).join('');
    const tl = o.tent === undefined ? 22 : o.tent;
    const tent = tl ? Array.from({ length: 9 }, (_, i) => { const tx = -w + 4 + i * (2 * w - 8) / 8; return `<path d="M${tx.toFixed(1)} -1q3 ${tl / 3} 0 ${tl / 1.5}t0 ${tl / 3}" style="fill:none;stroke:${JELD};stroke-width:1.2"/>`; }).join('') : '';
    const arms = o.arms ? `<path d="M-6 -2q-4 14 2 30M6 -2q4 14 -2 30" style="fill:none;stroke:${GUT};stroke-width:4;stroke-linecap:round"/>` : '';
    const glow = o.glow ? Array.from({ length: 9 }, (_, i) => `<circle cx="${(-w + 4 + i * (2 * w - 8) / 8).toFixed(1)}" cy="-2" r="3" style="fill:${GLOW}"/>`).join('') : '';
    return `<g transform="translate(${x} ${y}) scale(${s})">${tent}${arms}${bell}${rings}${glow}</g>`;
  };
  // ポリプ（いわに くっついて くちが うえ）
  const polyp = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 0Q-7 -20 -10 -32H10Q7 -20 5 0Z" style="fill:${POL};stroke:${POLD};stroke-width:1.5"/><ellipse cx="0" cy="-33" rx="11" ry="4" style="fill:${POL};stroke:${POLD};stroke-width:1.5"/>${[-10, -6, -2, 2, 6, 10].map(dx => `<path d="M${dx} -35q${dx * 0.6} -10 ${dx * 1.4} -18" style="fill:none;stroke:${POLD};stroke-width:1.3"/>`).join('')}</g>`;
  // ストロビラ（おさらの とう）
  const strob = (x, y, n = 6, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 0V-14H5V0Z" style="fill:${POL};stroke:${POLD};stroke-width:1.5"/>${Array.from({ length: n }, (_, i) => `<path d="M-14 ${-16 - i * 9}Q0 ${-8 - i * 9} 14 ${-16 - i * 9}L10 ${-22 - i * 9}Q0 ${-16 - i * 9} -10 ${-22 - i * 9}Z" style="fill:${JEL};stroke:${JELD};stroke-width:1.3"/>`).join('')}</g>`;
  // エフィラ（うえから、ほしがた）。fill: 0〜1 で きれこみの うまりかた
  const ephyra = (x, y, r = 20, fill = 0) => { let d = ''; const n = 8; for (let i = 0; i < n * 2; i++) { const a = (i * Math.PI) / n - Math.PI / 2; const rr = i % 2 ? r * (0.45 + 0.5 * fill) : r; d += `${i ? 'L' : 'M'}${(x + rr * Math.cos(a)).toFixed(1)} ${(y + rr * Math.sin(a)).toFixed(1)}`; } return `<path d="${d}Z" style="fill:${JEL};stroke:${JELD};stroke-width:1.5;stroke-linejoin:round"/><circle cx="${x}" cy="${y}" r="${r * 0.25}" style="fill:${GUT}"/>`; };
  // うえから みた ミズクラゲ（よっつの わっか）
  const topJelly = (x, y, r = 50) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${JEL};stroke:${JELD};stroke-width:2"/>${[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => `<circle cx="${x + a * r * 0.28}" cy="${y + b * r * 0.28}" r="${r * 0.2}" style="fill:none;stroke:${GUT};stroke-width:${r * 0.09}"/>`).join('')}`;
  const sea = (y = 0, h = 180, col = SEA) => `<rect x="0" y="${y}" width="320" height="${h}" style="fill:${col}"/>`;
  const rock = (x, y, w = 80) => `<path d="M${x - w / 2} ${y + 14}Q${x - w / 2 + 6} ${y} ${x} ${y}Q${x + w / 2 - 6} ${y} ${x + w / 2} ${y + 14}Z" style="fill:${C.gray}"/>`;
  const yearTag = (x, y, s) => { const w = s.length * 10 + 26; return `<rect x="${x - w / 2}" y="${y - 16}" width="${w}" height="26" rx="13" style="fill:${C.pale}"/>${T(x, y + 2, s, 'tx-s')}`; };
  // さすしかけ（カプセル）。state: 'rest'|'fire'
  const capsule = (x, y, s = 1, state = 'rest') => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="16" ry="22" style="fill:#fff7e6;stroke:${C.brown};stroke-width:2"/>
      ${state === 'rest' ? `<path d="M0 -18q10 4 0 8q-10 4 0 8q10 4 0 8q-10 4 0 8" style="fill:none;stroke:${C.red};stroke-width:2"/><path d="M-6 -22H6" style="stroke:${C.purple};stroke-width:4"/>` : `<path d="M0 -22V-70" style="stroke:${C.red};stroke-width:2.5"/><path d="M-4 -40l4 -6l4 6M-4 -54l4 -6l4 6" style="fill:none;stroke:${C.red};stroke-width:1.5"/>`}</g>`;
  const glass = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" style="fill:${SEA};stroke:${C.gray};stroke-width:3"/>`;
  const book = (x, y, w = 60, h = 76, col = C.brown) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:${col}"/><rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="2" style="fill:${C.pale}"/>`;
  const uv = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" style="stroke:${C.purple};stroke-width:3;stroke-dasharray:6 5"/>`;

  // ---------- きほん（jfb-） ----------
  F['jellyfish-basics'] = {
    alt: 'すきとおった かさの ミズクラゲが うみを ただよう。かさの なかに よっつの わっかが みえる',
    svg: `${sea(0, 180)}${jelly(160, 96, 2.2, { tent: 26 })}${cap('ほねも のうも ない、ただよう いきもの')}`,
  };
  F['jfb-family'] = {
    alt: 'クラゲ、イソギンチャク、サンゴは みんな しほうどうぶつの なかま。7600しゅ あまり',
    svg: `${sea(0, 180)}${jelly(70, 80, 1.1)}${T(70, 140, 'クラゲ', 'tx-s')}
      <g transform="translate(160 120)"><rect x="-16" y="-30" width="32" height="30" rx="8" style="fill:${C.orange}"/>${[-14, -8, -2, 4, 10, 14].map(dx => `<path d="M${dx} -30q${dx * 0.4} -16 ${dx} -24" style="fill:none;stroke:${C.orange};stroke-width:4;stroke-linecap:round"/>`).join('')}</g>${T(160, 140, 'イソギンチャク', 'tx-s')}
      <g transform="translate(252 120)"><path d="M0 0V-40M0 -20L-18 -38M0 -26L16 -46M-18 -38L-24 -50M16 -46L26 -54" style="stroke:${C.pink};stroke-width:7;stroke-linecap:round"/></g>${T(252, 140, 'サンゴ', 'tx-s')}
      ${T(160, 166, 'みんな「しほう」を もつ なかま', 'tx-s')}
      ${cap('しほうどうぶつ 7600しゅ あまり')}`,
  };
  F['jfb-two'] = {
    alt: 'くちを うえに むけて くっつく ポリプと、くちを したに むけて ただよう クラゲ',
    svg: `${sea(0, 180)}${rock(90, 130, 100)}${polyp(90, 132, 2)}${A('M90 44V22')}${T(118, 30, 'くち', 'tx-s')}${T(90, 166, 'ポリプ', 'tx')}
      ${jelly(236, 74, 1.4, { rings: false, arms: true })}${A('M236 118V140')}${T(262, 140, 'くち', 'tx-s')}${T(236, 166, 'クラゲ', 'tx')}
      ${cap('くちが うえ と くちが した')}`,
  };
  F['jfb-jelly'] = {
    alt: 'かさは かんてんの ような しつで ほねが ない。なかに たべものを まわす くだと、たまごや せいしを つくる ところが ある',
    svg: `${jelly(160, 130, 2.8, { tent: 0, rings: false })}<path d="M160 40V126M110 112Q130 80 160 76Q190 80 210 112" style="fill:none;stroke:${C.orange};stroke-width:2.5"/>${[[-1], [1]].map(([a]) => `<ellipse cx="${160 + a * 32}" cy="92" rx="12" ry="7" style="fill:${GUT}"/>`).join('')}
      ${T(292, 70, 'くだ', 'tx-s')}${L('M248 74L206 90')}${T(60, 30, 'たまごを つくる', 'tx-s')}${L('M70 38L122 86')}${ng(160, 160, 8)}${T(200, 166, 'ほね なし', 'tx-s')}
      ${cap('かんてんの ような かさ')}`,
  };
  F['jfb-mouth'] = {
    alt: 'くちは かさの したの まんなか。プランクトンを たべ、こうもんが ないので たべのこしも くちから だす',
    svg: `${sea(0, 180)}${jelly(150, 80, 2, { rings: false, tent: 0 })}<path d="M140 76v24h20v-24" style="fill:${GUT}"/><circle cx="150" cy="104" r="5" style="fill:${C.red}"/>
      ${[0, 1, 2].map(i => dot(110 + i * 16, 150 - i * 6, 3, C.green)).join('')}${A('M140 150Q144 128 148 112')}${A('M158 112Q170 136 200 146')}
      ${T(92, 168, 'たべもの', 'tx-s')}${T(236, 160, 'のこりも くちから', 'tx-s')}
      ${cap('くちは 1つで、でぐちも かねる')}`,
  };
  F['jfb-four'] = {
    alt: 'ミズクラゲを うえから みると、よっつの はなびらの ような もようが ある。これは い',
    svg: `${sea(0, 180)}${topJelly(160, 92, 66)}${T(270, 40, 'よっつの い', 'tx-s')}${L('M250 48L190 72')}
      ${cap('よっつの わっかは「い」')}`,
  };
  F['jfb-nerve'] = {
    alt: 'クラゲには のうが なく、しんけいの さいぼうが あみの めの ように からだじゅうに ひろがって いる',
    svg: `${jelly(160, 140, 2.8, { tent: 0, rings: false })}${(() => { const pts = [[110, 120], [140, 112], [180, 112], [210, 120], [120, 96], [160, 90], [200, 96], [140, 74], [180, 74], [160, 50]]; const ed = [[0, 1], [1, 2], [2, 3], [0, 4], [1, 4], [1, 5], [2, 5], [2, 6], [3, 6], [4, 7], [5, 7], [5, 8], [6, 8], [7, 9], [8, 9]]; return ed.map(([a, b]) => `<path d="M${pts[a][0]} ${pts[a][1]}L${pts[b][0]} ${pts[b][1]}" style="stroke:${C.orange};stroke-width:2"/>`).join('') + pts.map(([x, y]) => dot(x, y, 4, C.orange)).join(''); })()}
      ${ng(40, 60, 12)}${T(40, 92, 'のう', 'tx-s')}
      ${cap('しんけいの あみが ひろがる')}`,
  };
  F['jfb-eye'] = {
    alt: 'しょくしゅの つけねに、ひかりを かんじる がんてんと、かたむきを かんじる へいこうきが ある',
    svg: `${jelly(160, 120, 2.4, { rings: false, tent: 14 })}${dot(72, 118, 5, C.red)}${dot(248, 118, 5, C.red)}
      ${T(50, 30, 'がんてん', 'tx-s')}${T(50, 48, '（ひかり）', 'tx-s')}${L('M54 56L70 112')}${T(272, 30, 'へいこうき', 'tx-s')}${T(272, 48, '（かたむき）', 'tx-s')}${L('M266 56L250 112')}
      ${cap('かさの ふちに めの ような ところ')}`,
  };
  F['jfb-swim'] = {
    alt: 'かさを ひらいたり とじたり して すこし およぐが、ほとんどは しおの ながれに はこばれる',
    svg: `${sea(0, 180)}${jelly(70, 110, 1.3)}${A('M70 60V36')}${jelly(140, 90, 1.3, { squeeze: true })}
      ${[0, 1, 2].map(i => `<path d="M${190 + i * 0} ${60 + i * 34}H300" class="arw" style="stroke:${SEAD}"/>`).join('')}${T(250, 52, 'しおの ながれ', 'tx-s')}
      ${cap('およげるのは すこし')}`,
  };
  F['jfb-big'] = {
    alt: 'エチゼンクラゲは かさの ちょっけいが 1メートル、おもさが 150キロを こえる ものも いる。おとなと くらべる',
    svg: `${sea(0, 180)}${jelly(120, 110, 2.4, { rings: false, tent: 16, col: '#e9d6b8' })}${L('M24 116H216')}${T(120, 166, '1メートル', 'tx')}
      ${adult(266, 50, 0.9, { shirt: C.blue })}
      ${cap('1メートルの エチゼンクラゲ')}`,
  };
  F['jfb-look'] = {
    alt: 'すいぞくかんの すいそうで、ミズクラゲの よっつの わっかと しょくしゅを みる',
    svg: `${glass(40, 14, 200, 150)}${jelly(110, 80, 1.2)}${jelly(180, 120, 1, { squeeze: true })}${kid(276, 90, 0.75)}
      ${cap('わっかと しょくしゅを みよう')}`,
  };

  // ---------- そだちかた（jfg-） ----------
  F['jfg-planula'] = {
    alt: 'じゅせいらんから うまれた プラヌラが みずの なかを およいで、かべに くっつく',
    svg: `${sea(0, 180)}<rect x="290" y="0" width="30" height="180" style="fill:${C.gray}"/>${[[60, 60], [140, 100], [230, 80]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="6" style="fill:${POL};stroke:${POLD}"/>`).join('')}${A('M76 66Q110 80 126 96')}${A('M156 100Q200 90 216 82')}${A('M246 80H284')}
      ${T(140, 150, 'プラヌラ', 'tx')}
      ${cap('およいで、かべに くっつく')}`,
  };
  F['jfg-polyp'] = {
    alt: 'くっついた プラヌラは しょくしゅを ひろげた ポリプに なる。おおきさ やく 1ミリ',
    svg: `${sea(0, 180)}${rock(160, 140, 220)}${polyp(160, 142, 2.3)}${T(256, 60, 'やく 1ミリ', 'tx-s')}
      ${cap('しょくしゅを ひろげた ポリプ')}`,
  };
  F['jfg-split'] = {
    alt: 'ポリプは ぶんれつして ふえる',
    svg: `${sea(0, 180)}${rock(160, 140, 280)}${polyp(70, 142, 1.8)}${A('M110 110H140')}${polyp(180, 142, 1.8)}${polyp(236, 142, 1.8)}
      ${cap('ポリプは わかれて ふえる')}`,
  };
  F['jfg-strobila'] = {
    alt: 'みずが ひえると、ポリプは たてに のびて よこむきの くびれが はいり、おさらの とう ストロビラに なる。やく 3ミリ',
    svg: `${sea(0, 180)}${rock(90, 140, 120)}${polyp(90, 142, 1.8)}<rect x="130" y="40" width="40" height="22" rx="6" style="fill:#ffffff"/>${T(150, 56, 'ひえる', 'tx-s')}${A('M130 100H170')}
      ${rock(236, 140, 120)}${strob(236, 142, 7, 1.5)}${T(236, 30, 'ストロビラ（やく 3ミリ）', 'tx-s')}
      ${cap('おさらの とう')}`,
  };
  F['jfg-ephyra'] = {
    alt: 'ストロビラの うえから じゅんに、おさらの ような こクラゲ エフィラが 1まいずつ はがれて およぎだす。やく 2ミリ',
    svg: `${sea(0, 180)}${rock(110, 140, 120)}${strob(110, 142, 5, 1.5)}${A('M130 60Q170 40 200 50')}${ephyra(230, 60, 24)}${ephyra(276, 110, 18)}
      ${T(250, 160, 'エフィラ（やく 2ミリ）', 'tx-s')}
      ${cap('1まいが 1ぴきに')}`,
  };
  F['jfg-round'] = {
    alt: 'エフィラは ふちに ふかい きれこみが あって ほしの かたち。そだつと まるい かさに ちかづく',
    svg: `${sea(0, 180)}${ephyra(60, 90, 34, 0)}${A('M100 90H122')}${ephyra(160, 90, 34, 0.5)}${A('M200 90H222')}${topJelly(262, 90, 36)}
      ${T(60, 150, 'ほしがた', 'tx-s')}${T(262, 150, 'まるい かさ', 'tx-s')}
      ${cap('ほしがたから まるへ')}`,
  };
  F['jfg-grow'] = {
    alt: '10がつに うまれた ミズクラゲが、やく 2かげつで かさの ちょっけい やく 10センチに なった',
    svg: `${sea(0, 180)}${ephyra(60, 100, 8)}${T(60, 140, '10がつ', 'tx-s')}${A('M84 100H130')}${T(108, 86, '2かげつ', 'tx-s')}${jelly(220, 110, 1.6)}${L('M156 150H284')}${T(220, 168, 'やく 10センチ', 'tx-s')}
      ${cap('2かげつで 10センチ')}`,
  };
  F['jfg-compare'] = {
    alt: 'クラゲは くっつく かたちから ただよう かたちへ、カエルは およぐ オタマジャクシから とぶ カエルへ',
    svg: `${box(10, 16, 300, 70, SEA)}${polyp(50, 80, 0.85)}${A('M80 52H120')}${jelly(170, 66, 0.8)}${T(250, 56, 'クラゲ', 'tx')}
      ${box(10, 96, 300, 70, C.grayL)}<g transform="translate(64 132)"><path d="M-10 -5Q-30 -10 -44 0Q-30 10 -10 5Z" style="fill:#5f5a50"/><ellipse cx="2" cy="0" rx="13" ry="9" style="fill:#5f5a50"/></g>${A('M80 132H120')}<g transform="translate(170 136)"><ellipse rx="22" ry="12" style="fill:#8cc084"/><circle cx="16" cy="-10" r="5" style="fill:#8cc084"/><circle cx="17" cy="-10" r="2.5" class="coal"/></g>${T(250, 136, 'カエル', 'tx')}
      ${cap('すがたを かえて そだつ')}`,
  };
  F['jfg-look'] = {
    alt: 'とうの いちばん うえの おさらと、はなれたばかりの 1ぴきの ふちの きれこみを くらべる',
    svg: `${sea(0, 180)}${rock(90, 140, 120)}${strob(90, 142, 6, 1.6)}<circle cx="90" cy="54" r="22" style="fill:none;stroke:${C.red};stroke-width:2.5"/>${ephyra(230, 80, 30)}<circle cx="230" cy="80" r="40" style="fill:none;stroke:${C.red};stroke-width:2.5"/>
      ${T(160, 40, '？', 'tx-b')}
      ${cap('ふちの きれこみを くらべよう')}`,
  };

  // ---------- さす しくみ（jfs-） ----------
  F['jellyfish-sting'] = {
    alt: 'クラゲの しょくしゅに、めに みえない ほど ちいさな しほうが びっしり ならんで いる',
    svg: `${sea(0, 180)}${jelly(80, 60, 1.3, { tent: 50 })}<circle cx="80" cy="120" r="22" style="fill:none;stroke:${C.red};stroke-width:2"/>${L('M102 112L170 60')}${L('M102 128L170 160')}
      <circle cx="240" cy="110" r="66" style="fill:#ffffff;stroke:${C.red};stroke-width:2"/><path d="M200 50Q230 110 210 170" style="fill:none;stroke:${JELD};stroke-width:30;opacity:0.5"/>${[0, 1, 2, 3, 4].map(i => capsule(212 + (i % 2) * 18, 68 + i * 22, 0.45)).join('')}
      ${cap('しょくしゅに ならぶ ちいさな はり')}`,
  };
  F['jfs-tentacle'] = {
    alt: 'しほうは しさいぼうの なかに 1こずつ はいって いて、とくに しょくしゅに おおい。えさを とる ためと みを まもる ため',
    svg: `<path d="M20 100Q160 60 300 100" style="fill:none;stroke:${JEL};stroke-width:60;stroke-linecap:round"/><path d="M20 100Q160 60 300 100" style="fill:none;stroke:${JELD};stroke-width:2"/>${[0, 1, 2, 3, 4, 5].map(i => capsule(50 + i * 44, 92 - Math.sin((i + 0.5) / 6 * Math.PI) * 18, 0.55)).join('')}
      ${T(160, 156, 'しさいぼうに 1こずつ', 'tx-s')}
      ${cap('しょくしゅに しほうが ならぶ')}`,
  };
  F['jfs-capsule'] = {
    alt: 'しほうは たまごがたの ふくろで、なかに ながい しし（いと）が くるくる まきこまれて いる',
    svg: `${capsule(140, 100, 3)}${T(250, 70, 'まきこまれた いと', 'tx-s')}${L('M216 76L156 90')}${T(250, 140, 'ふくろ', 'tx-s')}${L('M232 136L188 120')}${T(250, 30, 'とめがね', 'tx-s')}${L('M222 36L158 34')}
      ${cap('ふくろの なかに ながい いと')}`,
  };
  F['jfs-fire'] = {
    alt: 'しげきを うけると、いとが うらがえしに とびだして あいてに ささり、どくを ちゅうしゃする',
    svg: `${capsule(70, 110, 1.6)}${T(70, 168, 'まえ', 'tx-s')}${A('M110 110H150')}${capsule(210, 126, 1.6, 'fire')}<rect x="180" y="0" width="60" height="14" rx="4" style="fill:${C.skin}"/>${[0, 1, 2].map(i => drop(220 + i * 8, 48 + i * 8, 0.6, C.red)).join('')}${T(280, 90, 'どく', 'tx-s')}
      ${cap('いとが とびだして ささる')}`,
  };
  F['jfs-trigger'] = {
    alt: 'とめがねの ような もので とめて あり、さわる・でんき・かがくの しげきで はずれると はっしゃする と かんがえられて いる',
    svg: `${capsule(100, 110, 2.2)}<path d="M74 58H126" style="stroke:${C.purple};stroke-width:6"/>${T(100, 40, 'とめがね', 'tx-s')}
      ${chip(230, 50, 'さわる', C.grayL, 26)}${chip(276, 100, 'でんき', C.pale, 26)}${chip(230, 148, 'かがく', C.pink, 26)}${A('M204 58L136 62')}
      ${cap('とめがねが はずれて はっしゃ')}`,
  };
  F['jfs-once'] = {
    alt: 'しほうは 1かい はっしゃすると、もとには もどらない',
    svg: `${capsule(80, 130, 1.5, 'fire')}${A('M120 110H170')}${capsule(230, 130, 1.5, 'fire')}<path d="M190 70Q230 40 270 70" class="arw"/>${ng(230, 56, 12)}${T(236, 30, 'もどらない', 'tx-s')}
      ${cap('1かい きりの つかいすて')}`,
  };
  F['jfs-types'] = {
    alt: 'しほうの かたちは いろいろで、20から 30しゅるいほど に わけられて いる',
    svg: `${[[50, 0.9, 16, 22], [110, 0.9, 12, 26], [170, 0.9, 20, 18], [230, 0.9, 14, 20], [280, 0.9, 18, 24]].map(([x, s, rx, ry]) => `<ellipse cx="${x}" cy="90" rx="${rx}" ry="${ry}" style="fill:#fff7e6;stroke:${C.brown};stroke-width:2"/><path d="M${x} ${90 - ry + 4}q${rx / 2} 4 0 8q${-rx / 2} 4 0 8q${rx / 2} 4 0 8" style="fill:none;stroke:${C.red};stroke-width:1.5"/>`).join('')}
      ${T(160, 146, 'じしょで 20あまり〜やく 30', 'tx-s')}
      ${cap('かたちは いろいろ')}`,
  };
  F['jfs-venom'] = {
    alt: 'どくの なかみは しゅるいで ちがう。むかしは せいたいアミン、いまは ペプチド（アミノさんが いくつか つながった もの）が ちゅうしんと かんがえられて いる',
    svg: `${T(80, 40, 'むかし', 'tx-s')}<circle cx="80" cy="90" r="20" style="fill:${C.yellow}"/>${T(80, 140, 'アミン', 'tx-s')}
      ${A('M120 90H160')}${T(234, 40, 'いま', 'tx-s')}${[0, 1, 2, 3, 4].map(i => `<circle cx="${194 + i * 20}" cy="${90 + (i % 2) * 10}" r="9" style="fill:${[C.red, C.orange, C.pink, C.purple, C.blue][i]}"/>`).join('')}<path d="M194 90L214 100L234 90L254 100L274 90" style="fill:none;stroke:#4a4a4a;stroke-width:1.5"/>${T(234, 140, 'ペプチド', 'tx-s')}
      ${cap('いまは ペプチドが ちゅうしん')}`,
  };
  F['jfs-katsuo'] = {
    alt: 'カツオノエボシは 1ぴきでは なく むれ（ぐんたい）。うきぶくろは やく 10センチ、しょくしゅは のびると 30メートルにも なる',
    svg: `${sea(40, 140)}<path d="M100 42Q130 10 180 30Q190 42 170 46H110Z" style="fill:#a9c4ef;stroke:${C.blue};stroke-width:2"/>${[110, 124, 138, 152, 166].map(x => `<path d="M${x} 46q4 40 -2 80t4 50" style="fill:none;stroke:${C.purple};stroke-width:2"/>`).join('')}
      ${L('M100 22H180')}${T(140, 16, 'やく 10センチ', 'tx-s')}${T(250, 110, 'のびると', 'tx-s')}${T(250, 130, '30メートル', 'tx')}
      ${cap('カツオノエボシは むれ')}`,
  };
  F['jfs-compare'] = {
    alt: 'クラゲの しほうは とめがねで とめて おき、はずれると いっきに でる。カエルの ゆびは ぬれた えきで くっつく。しくみで わけて みる',
    svg: `${box(14, 20, 140, 130, SEA)}${capsule(84, 96, 1.4)}${T(84, 40, 'クラゲ', 'tx-s')}${T(84, 140, 'ためて いっきに', 'tx-s')}
      ${box(166, 20, 140, 130, C.grayL)}<circle cx="236" cy="90" r="24" style="fill:#8cc084;stroke:#4f8f4a;stroke-width:2"/>${drop(236, 124, 1, '#9cc6dc')}${T(236, 40, 'カエルの ゆび', 'tx-s')}${T(236, 140, 'ぬれて くっつく', 'tx-s')}
      ${cap('しくみで わけて みる')}`,
  };
  F['jfs-look'] = {
    alt: 'すいぞくかんで ガラスごしに クラゲの しょくしゅを みる。うみの クラゲは うちあげられて いても さわらない',
    svg: `${glass(14, 14, 150, 130)}${jelly(90, 60, 1.1, { tent: 50 })}${ok(30, 30, 10)}
      <rect x="180" y="120" width="140" height="40" style="fill:${C.pale}"/>${jelly(250, 134, 0.8, { tent: 0, rings: false })}${ng(250, 104, 12)}${T(250, 172, 'はまでも さわらない', 'tx-s')}
      ${cap('みる だけに しよう')}`,
  };

  // ---------- れきし（jfh-） ----------
  F['jellyfish-history'] = {
    alt: 'くらい うみで、かさの ふちが みどりに ひかる オワンクラゲ',
    svg: `${sea(0, 180, SEAD)}${jelly(160, 100, 2.4, { glow: true, rings: false, col: '#d9e6ef' })}${cap('ひかる クラゲの ひみつ')}`,
  };
  F['jfh-1956'] = {
    alt: '1956ねんごろ、しもむらさんは なごやだいがくで、ウミホタルの ひかる ぶっしつを けっしょうに した',
    svg: `${yearTag(70, 30, '1956ねんごろ')}<ellipse cx="90" cy="110" rx="26" ry="16" style="fill:#c9b48a"/><circle cx="90" cy="110" r="30" style="fill:none;stroke:#7fb2e8;stroke-width:4;opacity:0.7"/>${T(90, 160, 'ウミホタル', 'tx-s')}
      ${A('M134 110H170')}${[0, 1, 2].map(i => `<path d="M${200 + i * 30} 130l10 -30l10 30z" style="fill:#d8e8f4;stroke:${C.blue};stroke-width:1.5"/>`).join('')}${T(230, 160, 'けっしょう', 'tx-s')}
      ${cap('ひかる ぶっしつを けっしょうに')}`,
  };
  F['jfh-1960'] = {
    alt: '1960ねん、しもむらさんは てがみで さそわれて アメリカの プリンストンへ',
    svg: `${yearTag(70, 30, '1960ねん')}<rect x="40" y="70" width="70" height="50" rx="4" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M40 70L75 100L110 70" style="fill:none;stroke:${C.gray};stroke-width:2"/>${T(75, 144, 'てがみ', 'tx-s')}
      ${A('M126 96H170')}<path d="M190 130V80L230 56L270 80V130Z" style="fill:${C.pale};stroke:${C.brown};stroke-width:2"/><rect x="220" y="100" width="20" height="30" style="fill:${C.brown}"/>${T(230, 154, 'プリンストン', 'tx-s')}
      ${cap('アメリカへ')}`,
  };
  F['jfh-1961'] = {
    alt: '1961ねんから、なつに なると フライデーハーバーの ふなつきばで、ながれて くる オワンクラゲを 1にち やく 3000びき あつめた',
    svg: `${sea(80, 100)}<rect x="0" y="70" width="140" height="14" style="fill:${C.brown}"/>${adult(110, 22, 0.45, { shirt: C.blue })}${yearTag(50, 26, '1961ねん〜')}
      ${[0, 1, 2, 3, 4].map(i => jelly(170 + i * 30, 120 + (i % 2) * 20, 0.45, { glow: false })).join('')}${A('M300 104H180')}
      ${T(230, 176, '1にち やく 3000びき', 'tx-s')}
      ${cap('ながれて くる クラゲを あつめる', 196)}`,
  };
  F['jfh-1962'] = {
    alt: '1962ねん、ひかる たんぱくしつ イクオリンを とりだし、そのとちゅうで しがいせんを あてると みどりに ひかる GFPに きづいた',
    svg: `${yearTag(70, 30, '1962ねん')}<rect x="50" y="70" width="40" height="70" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="54" y="104" width="32" height="32" rx="4" style="fill:#9fc8ea"/>${T(70, 160, 'イクオリン', 'tx-s')}
      <rect x="190" y="70" width="40" height="70" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="194" y="104" width="32" height="32" rx="4" style="fill:${GLOW}"/>${uv(130, 60, 186, 100)}${T(140, 50, 'しがいせん', 'tx-s')}${T(210, 160, 'ジーエフピー', 'tx-s')}
      ${star(256, 96, 10, GLOW)}
      ${cap('みどりに ひかる たんぱくしつ')}`,
  };
  F['jfh-850k'] = {
    alt: '1961ねんから 1988ねんまでに あつめた オワンクラゲは やく 85まんびき',
    svg: `${Array.from({ length: 40 }, (_, i) => jelly(24 + (i % 10) * 30, 50 + Math.floor(i / 10) * 30, 0.32, { rings: false, tent: 10 })).join('')}
      ${T(160, 170, '1961〜1988ねん', 'tx-s')}
      ${cap('やく 85まんびき')}`,
  };
  F['jfh-tag'] = {
    alt: 'GFPを ほかの たんぱくしつに くっつけて めじるしに する。せんちゅうの 6つの さいぼうを ひからせた',
    svg: `<path d="M30 110Q90 70 160 100T300 96" style="fill:none;stroke:#e9d6b8;stroke-width:26;stroke-linecap:round"/>${[[70, 94], [110, 86], [150, 98], [190, 104], [230, 96], [268, 94]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" style="fill:${GLOW}"/>`).join('')}
      ${T(160, 150, 'せんちゅうの 6つの さいぼう', 'tx-s')}
      ${cap('ひかる めじるしを つける')}`,
  };
  F['jfh-uses'] = {
    alt: 'しんけいの さいぼうが そだつ ようすや、がんの さいぼうが ひろがる ようすを、ひかりで おいかけられる',
    svg: `<circle cx="90" cy="96" r="18" style="fill:${GLOW}"/>${[0, 60, 120, 180, 240, 300].map(a => { const r = a * Math.PI / 180; return `<path d="M${90 + 18 * Math.cos(r)} ${96 + 18 * Math.sin(r)}l${36 * Math.cos(r)} ${36 * Math.sin(r)}" style="stroke:${GLOW};stroke-width:3"/>`; }).join('')}${T(90, 160, 'しんけいの さいぼう', 'tx-s')}
      ${[[220, 90], [244, 76], [256, 104], [276, 86], [232, 116]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" style="fill:${GLOW};opacity:0.8"/>`).join('')}${T(246, 160, 'ひろがる さいぼう', 'tx-s')}
      ${cap('みえなかった ものが みえる')}`,
  };
  F['jfh-2008'] = {
    alt: '2008ねん、しもむらさん、チャルフィーさん、チエンさんの 3にんが ノーベルかがくしょうを うけた',
    svg: `${yearTag(70, 30, '2008ねん')}${adult(80, 60, 0.7, { shirt: C.blue })}${adult(160, 60, 0.7, { shirt: C.green })}${adult(240, 60, 0.7, { shirt: C.orange })}<circle cx="160" cy="40" r="16" style="fill:${C.yellow}"/>${star(160, 40, 8, C.orange)}
      ${cap('3にんで ノーベルしょう')}`,
  };
  F['jfh-fluor'] = {
    alt: 'GFPも けいこうとうの けいこうたいも、めに みえない しがいせんを うけて、めに みえる ひかりを だす',
    svg: `${box(14, 20, 140, 130, C.grayL)}${uv(30, 40, 70, 80)}<rect x="66" y="76" width="40" height="40" rx="6" style="fill:${GLOW}"/>${[0, 1, 2].map(i => `<path d="M${110 + i * 6} ${90 + i * 8}l${20} ${-6 + i * 6}" style="stroke:${GLOW};stroke-width:3"/>`).join('')}${T(84, 140, 'ジーエフピー', 'tx-s')}
      ${box(166, 20, 140, 130, C.grayL)}<rect x="180" y="76" width="112" height="24" rx="12" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${uv(236, 40, 236, 74)}${[0, 1, 2].map(i => `<path d="M${200 + i * 36} 104v20" style="stroke:${C.yellow};stroke-width:3"/>`).join('')}${T(236, 140, 'けいこうとう', 'tx-s')}
      ${cap('みえない ひかりを みえる ひかりに')}`,
  };
  F['jfh-table'] = {
    alt: 'ねんぴょう。1956ねん けっしょう、1960ねん アメリカへ、1962ねん GFP、1988ねんまでに 85まんびき、2008ねん ノーベルしょう',
    svg: `<path d="M20 100H300" style="stroke:${C.gray};stroke-width:4"/>${[[36, '1956', 'けっしょう'], [96, '1960', 'アメリカ'], [156, '1962', 'ジーエフピー'], [216, '1988', '85まん'], [280, '2008', 'しょう']].map(([x, y, s], i) => `<circle cx="${x}" cy="100" r="8" style="fill:${[C.blue, C.brown, GLOW, JELD, C.yellow][i]}"/>${T(x, i % 2 ? 140 : 76, y, 'tx-s')}${T(x, i % 2 ? 160 : 56, s, 'tx-s')}`).join('')}
      ${cap('ひかる クラゲの けんきゅう')}`,
  };
  F['jfh-look'] = {
    alt: 'ずかんで オワンクラゲの しゃしんを みて、ひかる ところを さがす。きえて いる けいこうとうの くだの うちがわの しろい ぬりも みる',
    svg: `${book(30, 40, 120, 100)}${jelly(90, 100, 0.9, { glow: true, rings: false })}
      <rect x="180" y="80" width="120" height="22" rx="11" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${T(240, 130, 'けいこうとう', 'tx-s')}${T(240, 60, 'さわらずに みる', 'tx-s')}
      ${cap('ひかる ところを さがそう')}`,
  };

  // ---------- ことば（jfw-） ----------
  F['jellyfish-words'] = {
    alt: 'よるの うみに つきが うつって、そのそばに まるい クラゲが うかぶ。「うみの つき」',
    svg: `${sea(0, 180, SEAD)}${moon(250, 40, 18)}<ellipse cx="250" cy="130" rx="26" ry="8" style="fill:${C.pale};opacity:0.7"/>${jelly(110, 120, 1.4, { col: '#e9e2f4' })}
      ${cap('うみの つきの ような いきもの')}`,
  };
  F['jfw-kojiki'] = {
    alt: '712ねんの「こじき」に、できたばかりの くにが「くらげの ように ただよって いた」と かかれて いる',
    svg: `<rect x="120" y="70" width="200" height="90" style="fill:${SEA}"/>${yearTag(70, 30, '712ねん')}${book(30, 60, 70, 90)}${T(65, 104, 'こじき', 'tx-s')}
      <path d="M150 130Q200 90 250 120Q290 140 300 110" style="fill:none;stroke:${C.brown};stroke-width:5;opacity:0.6"/>${jelly(210, 120, 0.8, { rings: false })}
      ${cap('「くらげなす ただよへる」')}`,
  };
  F['jfw-nobone'] = {
    alt: 'クラゲは むかしから ほねの ない ものの たとえ',
    svg: `${jelly(100, 120, 1.6, { tent: 16 })}${ng(100, 70, 12)}${T(100, 40, 'ほね', 'tx-s')}
      <path d="M220 60V140M200 80L240 100M200 120L240 100" style="stroke:#e8e2d0;stroke-width:8;stroke-linecap:round"/>${T(220, 160, 'ほね', 'tx-s')}
      ${cap('ほねの ない ものの たとえ')}`,
  };
  F['jfw-suibo'] = {
    alt: '「すいぼ（みずの はは）」は、クラゲの ちゅうごくでの なまえ',
    svg: `<rect x="40" y="50" width="70" height="80" rx="8" style="fill:${SEA}"/>${T(75, 96, 'みず', 'tx')}<rect x="120" y="50" width="70" height="80" rx="8" style="fill:${C.pink}"/>${T(155, 96, 'はは', 'tx')}
      ${A('M200 90H226')}${jelly(270, 104, 0.8)}${T(116, 156, 'ちゅうごくの なまえ', 'tx-s')}
      ${cap('「みずの はは」と かく')}`,
  };
  F['jfw-umitsuki'] = {
    alt: '「うみの つき」は、うみに うつった つきに にて いる ことから。918ねんごろの くすりの ほんに でて くる',
    svg: `<rect x="0" y="0" width="320" height="90" style="fill:${C.night}"/>${moon(90, 40, 16)}${sea(90, 90, SEAD)}<ellipse cx="90" cy="130" rx="26" ry="10" style="fill:${C.pale};opacity:0.7"/>${T(90, 168, 'うつった つき', 'tx-w')}
      ${topJelly(236, 130, 32)}${T(236, 176, 'クラゲ', 'tx-w')}
      ${cap('うみの つきに にて いる', 196)}`,
  };
  F['jfw-kigo'] = {
    alt: 'はいくでは「くらげ」は なつの きご',
    svg: `${sun(60, 50, 18)}${sea(110, 70)}${jelly(200, 130, 0.9)}<rect x="250" y="20" width="44" height="120" rx="4" style="fill:${C.pale};stroke:${C.brown};stroke-width:2"/><path d="M272 34V126" style="stroke:${C.brown};stroke-width:2;stroke-dasharray:6 5"/>
      ${cap('くらげは なつの きご')}`,
  };
  F['jfw-jelly'] = {
    alt: 'えいごの ジェリーフィッシュは、ジェリー（ゼリー）と フィッシュ（さかな）を あわせた ことば。1796ねんから',
    svg: `<path d="M40 120L56 70H104L120 120Z" style="fill:#f4b8a0;stroke:${C.red};stroke-width:2"/>${T(80, 150, 'ゼリー', 'tx-s')}${T(140, 100, '＋', 'tx-b')}
      <path d="M170 96Q200 70 230 96Q200 122 170 96ZM230 96L250 80V112Z" style="fill:${C.blue}"/>${T(206, 150, 'さかな', 'tx-s')}${T(254, 100, '＝', 'tx-b')}${jelly(290, 100, 0.6, { tent: 14 })}
      ${cap('ジェリーフィッシュ（1796ねん〜）')}`,
  };
  F['jfw-medusa'] = {
    alt: 'メデューサは 1758ねんに リンネが なかまの なまえに つかった。ながい しょくしゅから',
    svg: `${yearTag(70, 30, '1758ねん')}${book(40, 60, 70, 90, C.green)}${T(75, 108, 'リンネ', 'tx-s')}
      ${jelly(220, 56, 1.3, { tent: 60, rings: false })}${T(220, 170, 'ながい しょくしゅ', 'tx-s')}
      ${cap('メデューサ（まもる ひと）')}`,
  };
  F['jfw-eboshi'] = {
    alt: 'カツオノエボシは、はつガツオの きせつに あらわれ、うきぶくろが えぼしに にて いる ことから',
    svg: `<path d="M40 110Q60 40 110 50Q120 80 100 110Z" style="fill:#3d3d3d"/>${T(80, 140, 'えぼし', 'tx-s')}
      <path d="M150 90Q170 60 200 70Q210 84 196 90Z" style="fill:#a9c4ef;stroke:${C.blue};stroke-width:2"/>${[160, 172, 184].map(x => `<path d="M${x} 90q4 20 0 40" style="fill:none;stroke:${C.purple};stroke-width:2"/>`).join('')}${T(176, 150, 'カツオノエボシ', 'tx-s')}
      <path d="M236 100Q266 80 296 100Q266 120 236 100ZM236 100L224 90V110Z" style="fill:${C.blue}"/>${T(266, 140, 'はつガツオ', 'tx-s')}
      ${cap('えぼしに にて、カツオの きせつに')}`,
  };
  F['jfw-look'] = {
    alt: 'みずに うつる つきと、すいぞくかんの ミズクラゲの まるい かさを くらべる',
    svg: `<rect x="10" y="20" width="140" height="130" rx="8" style="fill:${C.night}"/><ellipse cx="80" cy="96" rx="30" ry="12" style="fill:${C.pale};opacity:0.8"/>${T(80, 136, 'みずの つき', 'tx-w')}
      ${glass(170, 20, 140, 130)}${topJelly(240, 84, 36)}${T(240, 140, 'ミズクラゲ', 'tx-s')}
      ${cap('どこが にて いるかな')}`,
  };
})();
