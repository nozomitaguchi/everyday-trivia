// はな（きほん・においの しくみ・ことば）の絵。
// 色の約束：くうき＝みずいろ、はなの なかの ねんまく＝ピンク、においの つぶ＝むらさき・オレンジ・みどりの まる、しんけい＝きいろ、ほね＝うす きいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const C = { skin: '#f3d9c2', skinD: '#e2bfa3', hair: '#4a3b30', muc: '#eab0b4', mucD: '#d98a90', air: '#9cc6d8', nerve: '#e5b844', bone: '#efe3c8', cart: '#cfe0ea', o1: '#8f83bf', o2: '#e09d62', o3: '#2e8a63' };
  const ok = (x, y) => `<circle cx="${x}" cy="${y}" r="10" style="fill:none;stroke:#2e8a63;stroke-width:3"/>`;
  const ng = (x, y) => `<path d="M${x - 8} ${y - 8}L${x + 8} ${y + 8}M${x + 8} ${y - 8}L${x - 8} ${y + 8}" style="stroke:#c9634e;stroke-width:3.5;stroke-linecap:round"/>`;
  // あたまの よこがお（みぎむき）と はなの なかの だんめん。opt.smell で てんじょうを きいろく
  const headSec = (x, y, s = 1, opt = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-80 -90Q-80 -130 -10 -130Q60 -130 70 -70L74 -40L98 -6Q100 0 92 2L76 6L78 30Q78 50 56 54L40 56V90H-60Q-90 40 -80 -90Z" style="fill:${C.skin}"/>
      <path d="M20 -40Q60 -44 84 -4L76 6Q50 10 20 8Z" style="fill:${C.muc}"/>
      ${[-24, -10, 4].map((yy, i) => `<path d="M${30 + i * 4} ${yy}Q${52} ${yy - 6} ${70 - i * 6} ${yy + 4}" style="fill:none;stroke:${C.mucD};stroke-width:5;stroke-linecap:round"/>`).join('')}
      ${opt.smell ? `<path d="M26 -42Q46 -48 62 -40" style="fill:none;stroke:${C.nerve};stroke-width:7;stroke-linecap:round"/><path d="M36 -46V-70M46 -47V-74M56 -45V-68" style="stroke:${C.nerve};stroke-width:2"/>` : ''}
      <path d="M20 8Q0 30 -6 90" style="fill:none;stroke:${C.muc};stroke-width:14"/>
      <circle cx="40" cy="-70" r="4" class="coal"/></g>`;
  const face = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="56" ry="66" style="fill:${C.skin}"/><path d="M-56 -14Q-56 -76 0 -76Q56 -76 56 -14Q40 -56 -56 -14Z" style="fill:${C.hair}"/><circle cx="-20" cy="-8" r="4" class="coal"/><circle cx="20" cy="-8" r="4" class="coal"/><path d="M-2 -4Q-12 16 -6 20Q0 24 8 20" class="ln"/><path d="M-12 36Q0 42 12 36" class="ln"/></g>`;
  const dots = (x, y, cols, r = 5) => cols.map((c, i) => `<circle cx="${x + (i % 3) * 14}" cy="${y + Math.floor(i / 3) * 14}" r="${r}" style="fill:${c}"/>`).join('');

  // ---------- きほん ----------
  F['nose-basics'] = {
    alt: 'かおの まんなかの はな。いきの いりぐちで、くうきを あたため、しめらせ、きれいに して、においも かぐ',
    svg: `${face(90, 104, 1.2)}<path d="M150 60H210" style="stroke:${C.air};stroke-width:6"/>${A('M210 60H160')}
      ${T(250, 56, 'あたためる', 'tx-s')}${T(250, 84, 'しめらせる', 'tx-s')}${T(250, 112, 'きれいに', 'tx-s')}${T(250, 140, 'においを かぐ', 'tx-s')}`,
  };
  F['nsb-shape'] = {
    alt: 'はなの かたち。うえの ほうは かたい ほね、したの ほうは まがる なんこつ',
    svg: `<path d="M120 30Q110 100 70 150Q80 168 120 166Q150 168 160 150" style="fill:${C.skin}"/>
      <path d="M120 30Q114 70 100 96L130 96Z" style="fill:${C.bone}"/><path d="M100 96Q84 130 72 150Q90 164 120 162L130 96Z" style="fill:${C.cart}"/>
      ${T(220, 70, 'ほね（かたい）', 'tx-s')}${L('M180 66L124 72')}${T(220, 130, 'なんこつ', 'tx-s')}${T(220, 148, '（まがる）', 'tx-s')}${L('M180 128L112 128')}`,
  };
  F['nsb-septum'] = {
    alt: 'はなの なかは まんなかの かべで みぎと ひだりに わかれて いる。かべは ほねと なんこつで できて いる',
    svg: `<ellipse cx="160" cy="110" rx="110" ry="70" style="fill:${C.skin}"/><ellipse cx="110" cy="120" rx="34" ry="22" style="fill:#6b2a2a"/><ellipse cx="210" cy="120" rx="34" ry="22" style="fill:#6b2a2a"/>
      <rect x="152" y="70" width="16" height="70" rx="6" style="fill:${C.cart}"/>${T(160, 190, 'まんなかの かべ', 'tx-s')}${L('M160 176V142')}`,
  };
  F['nsb-turbinates'] = {
    alt: 'はなの なかの よこの かべから、ほねの ひだが 3だん でて いる。くうきは ひだの あいだを とおる',
    svg: `${headSec(120, 120, 1)}<path d="M140 80H240" style="stroke:${C.air};stroke-width:3;stroke-dasharray:6 5"/>${T(260, 60, 'ひだが 3だん', 'tx-s')}${L('M236 66L192 92')}`,
  };
  F['nsb-warm'] = {
    alt: 'つめたい くうきが はなを とおる あいだに、あたためられ、しめらされる',
    svg: `${[0, 1, 2].map(i => `<circle cx="${40 + i * 20}" cy="100" r="7" style="fill:#cde2e8"/>`).join('')}${T(60, 136, 'つめたい', 'tx-s')}${T(60, 152, 'かわいた', 'tx-s')}
      <rect x="110" y="70" width="100" height="60" rx="20" style="fill:${C.muc}"/>${A('M90 100H230')}
      ${[0, 1, 2].map(i => `<circle cx="${250 + i * 20}" cy="100" r="7" style="fill:#f0c8a0"/>`).join('')}${T(270, 136, 'あたたかい', 'tx-s')}${T(270, 152, 'しめった', 'tx-s')}`,
  };
  F['nsb-clean'] = {
    alt: 'はなみずの ねばねばが ちりを つかまえ、こまかい けが はなみずを はこぶ',
    svg: `<rect x="20" y="110" width="280" height="40" style="fill:${C.muc}"/><rect x="20" y="96" width="280" height="14" style="fill:#f7e7a8;opacity:.8"/>
      ${Array.from({ length: 18 }, (_, i) => `<path d="M${30 + i * 15} 110q3 -10 7 -12" style="stroke:${C.mucD};stroke-width:2;fill:none"/>`).join('')}
      ${[60, 130, 200].map(x => `<circle cx="${x}" cy="94" r="5" class="gray"/>`).join('')}${A('M120 70H220')}${T(160, 60, 'ちりを はこぶ', 'tx-s')}${T(160, 178, 'ねばねばと こまかい け', 'tx-s')}`,
  };
  F['nsb-smell'] = {
    alt: 'においを かんじる ところは はなの なかの いちばん うえ',
    svg: `${headSec(120, 120, 1, { smell: true })}${T(260, 40, 'においの センサー', 'tx-s')}${L('M218 44L166 62')}`,
  };
  F['nsb-sinus'] = {
    alt: 'はなの まわりの ほねの なかには「ふくびくう」と いう くうどうが 4しゅるい ある',
    svg: `${face(160, 110, 1.3)}<ellipse cx="160" cy="34" rx="22" ry="10" style="fill:#cde2e8;opacity:.9"/><ellipse cx="128" cy="124" rx="18" ry="14" style="fill:#cde2e8;opacity:.9"/><ellipse cx="192" cy="124" rx="18" ry="14" style="fill:#cde2e8;opacity:.9"/><rect x="152" y="82" width="16" height="16" rx="4" style="fill:#cde2e8;opacity:.9"/>
      ${T(270, 120, 'くうどう', 'tx-s')}`,
  };
  F['nsb-voice'] = {
    alt: 'はなを つまんで「ま・み・む」と いうと こえが かわる。はなは こえを ひびかせる',
    svg: `${face(90, 104, 1)}<path d="M80 100h20" style="stroke:${C.skinD};stroke-width:10;stroke-linecap:round"/>${T(220, 80, 'まみむ', 'tx-b')}${A('M190 100V130')}${T(220, 150, 'ばびぶ？', 'tx-b')}`,
  };
  F['nsb-look'] = {
    alt: 'みてみよう。さむい ひの そとで、はなから すった いきと くちから すった いきで、のどの つめたさを くらべる',
    svg: `${face(90, 104, 1)}<path d="M80 78Q60 60 30 64" style="fill:none;stroke:${C.air};stroke-width:4"/><path d="M90 140Q60 160 30 150" style="fill:none;stroke:${C.air};stroke-width:4;stroke-dasharray:5 4"/>
      ${T(230, 80, 'はな：ほんわか？', 'tx-s')}${T(230, 150, 'くち：ひやっ？', 'tx-s')}`,
  };

  // ---------- においの しくみ ----------
  F['nose-smell'] = {
    alt: 'パンの においの つぶが ういて きて、はなの なかの うえに とどく',
    svg: `<path d="M20 150Q20 110 70 110Q120 110 120 150Z" style="fill:#e0b070"/>${dots(40, 70, [C.o2, C.o1, C.o3, C.o2, C.o1], 5)}${A('M80 70Q140 40 180 70')}
      ${headSec(240, 130, 0.8, { smell: true })}`,
  };
  F['nsm-path'] = {
    alt: 'においの つぶ → はなの いちばん うえの センサー → ほねの あなを とおる しんけい → のうの「きゅうきゅう」',
    svg: `<rect x="20" y="130" width="280" height="30" style="fill:${C.muc}"/>${[60, 120, 180, 240].map(x => `<path d="M${x} 130V80" style="stroke:${C.nerve};stroke-width:4"/>`).join('')}
      <rect x="20" y="96" width="280" height="12" style="fill:${C.bone}"/><ellipse cx="160" cy="54" rx="130" ry="22" style="fill:#f7d9a0"/>
      ${dots(100, 168, [C.o1, C.o2, C.o3], 5)}${T(160, 58, 'のう（きゅうきゅう）', 'tx-s')}${T(306, 104, 'ほね', 'tx-s', 'end')}${T(306, 192, 'センサー', 'tx-s', 'end')}`,
  };
  F['nsm-receptors'] = {
    alt: 'においを うけとる センサーの いでんしは やく 1000しゅるい。ひとつの さいぼうには 1しゅるいの センサーだけ',
    svg: `${[C.o1, C.o2, C.o3, '#c9634e', '#6a98bd', '#e3aab2'].map((c, i) => `<g transform="translate(${40 + i * 48} 110)"><ellipse rx="14" ry="22" style="fill:${C.muc}"/><path d="M0 -22V-40" style="stroke:${c};stroke-width:4"/><path d="M-6 -46L0 -40L6 -46" style="fill:none;stroke:${c};stroke-width:3"/></g>`).join('')}
      ${T(160, 170, 'さいぼう 1つに センサー 1しゅるい', 'tx-s')}${T(160, 30, 'センサーは やく 1000しゅるい', 'tx')}`,
  };
  F['nsm-pattern'] = {
    alt: 'においは、どの センサーが はんのう したかの くみあわせ（もよう）で みわける',
    svg: `${['バナナ', 'コーヒー'].map((s, j) => `${T(60, 64 + j * 70, s, 'tx-s')}${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${110 + i * 30}" y="${46 + j * 70}" width="22" height="26" rx="4" style="fill:${(j === 0 ? [1, 0, 1, 1, 0, 0] : [0, 1, 1, 0, 0, 1])[i] ? '#e5b844' : '#eee'}"/>`).join('')}`).join('')}
      ${T(200, 180, 'ひかった くみあわせで わかる', 'tx-s')}`,
  };
  F['nsm-glomeruli'] = {
    alt: 'おなじ センサーの さいぼうからの せんは、のうの いりぐちの おなじ ばしょに あつまる。その ばしょは やく 2000',
    svg: `${[C.o1, C.o2, C.o3].map((c, i) => `${[0, 1, 2].map(j => `<circle cx="${40 + j * 60 + i * 18}" cy="${160 - i * 6}" r="7" style="fill:${c}"/><path d="M${40 + j * 60 + i * 18} ${152 - i * 6}Q${120} ${110} ${100 + i * 60} 64" style="fill:none;stroke:${c};stroke-width:2"/>`).join('')}<circle cx="${100 + i * 60}" cy="54" r="16" style="fill:${c};opacity:.6"/>`).join('')}
      ${T(270, 58, 'あつまる', 'tx-s')}${T(270, 76, 'ばしょ', 'tx-s')}`,
  };
  F['nsm-trillion'] = {
    alt: '2014ねん、まぜた においの ちがいを みわける じっけんから「1ちょう いじょう」と けいさん された。2015ねんに「その けいさんは まちがい」と いう はんろんも でた',
    svg: `${[0, 1, 2].map(i => `<g transform="translate(${60 + i * 40} 100)"><rect x="-10" y="-30" width="20" height="56" rx="4" class="glass"/><rect class="ln thin" x="-10" y="-30" width="20" height="56" rx="4"/><rect x="-10" y="0" width="20" height="26" style="fill:${i === 1 ? C.o2 : C.o1};opacity:.7"/></g>`).join('')}
      ${T(100, 160, 'ちがう 1ぽんは？', 'tx-s')}${T(250, 80, '1ちょう？', 'tx-b')}${T(250, 120, 'はんろんも', 'tx-s')}${T(250, 140, 'ある', 'tx-s')}`,
  };
  F['nsm-taste'] = {
    alt: 'したで わかる あじは 5つ。いちごや ラズベリーの あじの ちがいは、はなで かぐ においで わかる',
    svg: `<path d="M30 120Q30 70 90 70Q150 70 150 120Z" style="fill:${C.muc}"/>${T(90, 146, 'した：あじは 5つ', 'tx-s')}${T(90, 166, 'あまい・しょっぱい', 'tx-s')}${T(90, 184, 'すっぱい・にがい・うまみ', 'tx-s')}
      ${headSec(260, 120, 0.6, { smell: true })}${T(260, 190, 'はな：においで ちがいが わかる', 'tx-s')}`,
  };
  F['nsm-cold'] = {
    alt: 'かぜで はなが つまると においが わかりにくく、たべものの あじが うすく かんじる',
    svg: `${headSec(110, 120, 0.9)}<rect x="132" y="88" width="40" height="20" rx="8" style="fill:#f7e7a8"/>${ng(200, 60)}
      ${T(250, 120, 'においが', 'tx-s')}${T(250, 138, 'とどかない', 'tx-s')}`,
  };
  F['nsm-age'] = {
    alt: '50さいを すぎると、においと あじを かんじる ちからは だんだん よわく なる',
    svg: `${[[60, 1], [160, 1], [260, 0.6]].map(([x, o], i) => `<rect x="${x - 30}" y="${150 - [90, 90, 54][i]}" width="60" height="${[90, 90, 54][i]}" rx="6" style="fill:#e5b844;opacity:${o}"/>`).join('')}
      ${T(60, 176, 'こども', 'tx-s')}${T(160, 176, 'おとな', 'tx-s')}${T(260, 176, '50さい〜', 'tx-s')}`,
  };
  F['nsm-look'] = {
    alt: 'みてみよう。はなを つまんで ジュースを ひとくち、つぎに はなを はなして ひとくち。なんの あじか わかるか くらべる',
    svg: `${face(80, 104, 0.9)}<path d="M72 100h16" style="stroke:${C.skinD};stroke-width:10;stroke-linecap:round"/>${T(80, 190, 'つまむ：？', 'tx-s')}
      ${face(230, 104, 0.9)}${T(230, 190, 'はなす：わかる！', 'tx-s')}<rect x="270" y="110" width="24" height="40" rx="4" class="orange"/>`,
  };

  // ---------- れきし（はなを かむ もの） ----------
  const box = (x, y, w = 70, h = 40) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:#d8e8f0;stroke:#6a8a9a;stroke-width:2"/><path d="M${x + w / 2 - 10} ${y}q10 -22 20 0" style="fill:#fff;stroke:#bbb;stroke-width:1.5"/>`;
  const sheet = (x, y, r = 0) => `<rect x="${x}" y="${y}" width="40" height="44" rx="2" transform="rotate(${r} ${x + 20} ${y + 22})" style="fill:#fffaf0;stroke:#c9b99a;stroke-width:1.5"/>`;
  F['nose-history'] = {
    alt: 'はなを かむ ものの うつりかわり。ぬの、かみ（はながみ・ちりがみ）、すてられる ティッシュ',
    svg: `<path d="M20 150H300" class="ln"/>
      <rect x="30" y="70" width="60" height="50" rx="4" style="fill:#c9634e;opacity:.7"/>${T(60, 176, 'ぬの', 'tx-s')}
      ${sheet(140, 72)}${sheet(146, 76, 8)}${T(165, 176, 'かみ', 'tx-s')}
      ${box(230, 88)}${T(265, 176, 'ティッシュ', 'tx-s')}${A('M96 96H130')}${A('M194 96H222')}`,
  };
  F['nsh-hanagami'] = {
    alt: 'むかしの にほんでは、はなを かむ うすい かみを ふところに いれて もちあるいた。「はながみ」「ちりがみ」「かいし」と よぶ',
    svg: `${face(90, 104, 1)}<path d="M40 170Q90 150 140 170V200H40Z" style="fill:#5a6f8f"/>${sheet(80, 150, -6)}
      ${T(230, 70, 'はながみ', 'tx-b')}${T(230, 106, 'ちりがみ', 'tx-s')}${T(230, 130, 'かいし', 'tx-s')}`,
  };
  F['nsh-1615'] = {
    alt: '1615ねん、フランスの サントロペに とまった にほんの つかいの ひとたちは、かみで はなを かんで すてた',
    svg: `<path d="M10 150Q80 140 160 150T310 150V200H10Z" style="fill:#9cc6d8"/><path d="M40 120H130L120 146H52Z" style="fill:#8a6a4a"/><path d="M84 120V50L120 110Z" style="fill:#fffaf0;stroke:#999"/>
      ${face(220, 80, 0.7)}${sheet(244, 84, 10)}${T(220, 180, '1615ねん フランス', 'tx-s')}`,
  };
  F['nsh-cellucotton'] = {
    alt: 'せんそうの とき、よく すいこむ かみの わたが、ガスマスクの フィルターに つかわれた',
    svg: `<rect x="40" y="70" width="90" height="70" rx="6" style="fill:#fffaf0;stroke:#c9b99a;stroke-width:2"/>${[0, 1, 2, 3].map(i => `<path d="M48 ${84 + i * 14}H122" style="stroke:#e3d6bc;stroke-width:3"/>`).join('')}${T(85, 166, 'すいこむ かみ', 'tx-s')}
      ${A('M140 104H180')}<circle cx="240" cy="100" r="40" style="fill:#7d8a6a"/><circle cx="226" cy="90" r="10" style="fill:#cde2e8"/><circle cx="254" cy="90" r="10" style="fill:#cde2e8"/><circle cx="240" cy="130" r="14" class="gray"/>${T(240, 170, 'フィルター', 'tx-s')}`,
  };
  F['nsh-1924'] = {
    alt: '1924ねん、クリネックスは けしょうを ふきとる かみとして うりだされた',
    svg: `${face(90, 104, 1)}<ellipse cx="70" cy="110" rx="12" ry="8" style="fill:#fff"/>${sheet(112, 96, -20)}
      ${T(230, 70, '1924ねん', 'tx-b')}${T(230, 110, 'けしょうを', 'tx-s')}${T(230, 130, 'ふきとる かみ', 'tx-s')}`,
  };
  F['nsh-letters'] = {
    alt: 'かった ひとから「はなを かむのに つかって いる」と いう てがみが たくさん きた',
    svg: `${[0, 1, 2].map(i => `<g transform="translate(${30 + i * 40} ${60 + i * 12}) rotate(${-8 + i * 8})"><rect width="80" height="56" rx="3" style="fill:#fffaf0;stroke:#999;stroke-width:1.5"/><path d="M0 0L40 30L80 0" style="fill:none;stroke:#999;stroke-width:1.5"/></g>`).join('')}
      ${T(250, 80, 'はなを', 'tx-s')}${T(250, 100, 'かんでるよ！', 'tx-s')}${T(250, 150, '1930ねん〜', 'tx-b')}`,
  };
  F['nsh-popup'] = {
    alt: '1929ねん、1まい ひくと つぎの 1まいが でて くる はこが できた',
    svg: `${box(110, 100, 100, 60)}${A('M160 80V40')}${T(160, 30, '1まい ひくと', 'tx-s')}${T(160, 188, 'つぎが でて くる', 'tx-s')}`,
  };
  F['nsh-1964'] = {
    alt: '1964ねん、にほんでも ティッシュが うりだされた。100くみ 200まいで 80えんや 100えん。そのころは ちりがみが ふつうで、たかかった',
    svg: `${box(50, 90, 90, 50)}${T(95, 170, '1964ねん', 'tx-b')}${T(230, 80, 'ティッシュ', 'tx-s')}${T(230, 100, '80〜100えん', 'tx-s')}
      ${sheet(212, 120)}${sheet(218, 124, 6)}${T(230, 190, 'ちりがみが ふつう', 'tx-s')}`,
  };
  F['nsh-window'] = {
    alt: '1971ねん、とりだしぐちに とうめいな フィルムを はった はこが できて、いまの かたちに なった',
    svg: `<rect x="80" y="80" width="160" height="70" rx="4" style="fill:#d8e8f0;stroke:#6a8a9a;stroke-width:2"/><rect x="120" y="98" width="80" height="20" rx="10" style="fill:#fff;opacity:.85;stroke:#9cc6d8;stroke-width:2"/><path d="M160 108L160 108" style="stroke:#999;stroke-width:2"/>
      ${T(160, 60, '1971ねん', 'tx-b')}${T(160, 180, 'とうめいな フィルム', 'tx-s')}`,
  };
  F['nsh-now'] = {
    alt: 'いまの にほんでは、ひとり 1ねんに やく 3.6キロの ティッシュを つかう。1964ねんの 105ばい',
    svg: `${[0, 1, 2, 3, 4].map(i => box(40 + i * 50, 120 - (i % 2) * 6, 44, 30)).join('')}${T(160, 60, 'ひとり 1ねんに', 'tx-s')}${T(160, 86, 'やく 3.6キロ', 'tx-b')}${T(160, 180, '5こ セットは 1984ねん', 'tx-s')}`,
  };
  F['nsh-look'] = {
    alt: 'みてみよう。ティッシュの はこの とりだしぐちと、1まいが 2まい かさなって いるかを みる',
    svg: `${box(50, 90, 100, 56)}${sheet(200, 70)}${sheet(212, 76)}${T(100, 180, 'とりだしぐち', 'tx-s')}${T(230, 160, '2まい かさなってる？', 'tx-s')}`,
  };

  // ---------- ことば ----------
  F['nose-words'] = {
    alt: '「はな」は、かおの いちばん さきに でて いる「はし」から',
    svg: `<path d="M60 40Q50 110 30 150Q60 168 90 160" style="fill:${C.skin};stroke:${C.skinD};stroke-width:2"/><circle cx="30" cy="150" r="10" style="fill:none;stroke:#c9634e;stroke-width:3"/>
      ${T(210, 90, 'はな ＝ はし（端）', 'tx-b')}${T(210, 126, 'かおの いちばん さき', 'tx-s')}`,
  };
  F['nsw-kojiki'] = {
    alt: '712ねんの こじきに「みはなを あらいたまいし」と ある。かみさまが はなを あらった ところ',
    svg: `<rect x="40" y="30" width="120" height="150" rx="4" style="fill:#efe3c8"/><rect class="ln thin" x="40" y="30" width="120" height="150" rx="4"/>${T(100, 70, 'こじき', 'tx-s')}${T(100, 100, '712ねん', 'tx-s')}${T(100, 140, 'みはなを あらう', 'tx-s')}
      ${[0, 1, 2].map(i => `<path d="M${210 + i * 16} 80q-6 10 0 16q6 -6 0 -16z" style="fill:#9cc6d8"/>`).join('')}`,
  };
  F['nsw-kanji'] = {
    alt: 'かんじの「鼻」の うえの「自」は はなの かたちの え。したの「畀」は おとを あらわす',
    svg: `<text class="tx-b" x="90" y="130" text-anchor="middle" style="font-size:80px">鼻</text>${T(220, 80, '自 ＝ はなの え', 'tx')}${T(220, 130, '畀 ＝ おと', 'tx')}`,
  };
  F['nsw-nose'] = {
    alt: 'えいごの ノーズは、ふるい えいごの ノズから。ノストリル（はなの あな）は「はな」と「あな」を あわせた ことば',
    svg: `${['ノズ', 'ノーズ'].map((s, i) => `<rect x="${40 + i * 130}" y="50" width="100" height="40" rx="8" class="${i ? 'yellow' : 'pale'}"/>${T(90 + i * 130, 76, s, 'tx-s')}`).join('')}${A('M144 70H166')}
      ${T(90, 114, 'ふるい えいご', 'tx-s')}${T(220, 114, 'いま', 'tx-s')}${T(160, 160, 'ノストリル ＝ はな ＋ あな', 'tx')}`,
  };
  F['nsw-look'] = {
    alt: 'みてみよう。「はな」の つく ことばを あつめて、かおの「鼻」か、さく「花」か、わけて みる',
    svg: `${face(70, 104, 0.8)}<g transform="translate(250 100)">${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${Math.cos(i * 1.256) * 16}" cy="${Math.sin(i * 1.256) * 16}" rx="12" ry="8" transform="rotate(${i * 72} ${Math.cos(i * 1.256) * 16} ${Math.sin(i * 1.256) * 16})" class="pink"/>`).join('')}<circle r="8" class="yellow"/></g>
      ${T(70, 180, '鼻', 'tx-b')}${T(250, 180, '花', 'tx-b')}${T(160, 100, 'どっち？', 'tx')}`,
  };
})();
