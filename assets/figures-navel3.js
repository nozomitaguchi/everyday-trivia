// おへそ: ことば（trivia/navel-words.md）
// ほそ → ほぞ → へそ、臍の じ、ほぞを かむ、へそくり（あさの いとまき）、へそで ちゃを わかす、へそを まげる、でべそ、
// navel と くるまの こしき、オンファロス、belly button、にほんの へそ
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const N = window.AHA_NAVEL;
  const M = window.AHA_NAVEL2;
  if (!N || !M) return;
  const { T, go, line, kidFront, kNavel, navelUp, skin, RED, PUR, YEL, BRN, SKIN, SKL, WATER, PINK, INK, GRAY, GREEN } = N;
  const { BIG, card, book, person, BLUE, ORANGE, PALE } = M;
  const TL = window.AHA_TIMELINE || (() => ({ svg: '' }));

  // あさの いとを わに まいた もの（へそ）
  const skein = (x, y, r = 30) => `
    ${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${x}" cy="${y}" rx="${r - i * 4}" ry="${(r - i * 4) * 0.75}" style="fill:none;stroke:#c9b48a;stroke-width:3"/>`).join('')}
    <ellipse cx="${x}" cy="${y}" rx="${r * 0.3}" ry="${r * 0.22}" style="fill:#f7f0e0;stroke:#a8915f;stroke-width:1.2"/>`;
  // くるまの わ
  const wheel = (x, y, r = 44) => `
    <circle cx="${x}" cy="${y}" r="${r}" style="fill:none;stroke:#7a5a3a;stroke-width:6"/>
    ${[0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3; return line(`M${x} ${y}L${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}`, '#9c7a4f', 3); }).join('')}
    <circle cx="${x}" cy="${y}" r="${r * 0.22}" style="fill:${ORANGE};stroke:#7a5a3a;stroke-width:2"/>`;
  // ちゃがま（やかん）
  const kettle = (x, y) => `
    <path d="M${x - 24} ${y}C${x - 24} ${y - 26} ${x + 24} ${y - 26} ${x + 24} ${y}Z" style="fill:#8c979b;stroke:${INK};stroke-width:1.4"/>
    <path d="M${x + 22} ${y - 10}L${x + 36} ${y - 20}" style="stroke:#8c979b;stroke-width:5;stroke-linecap:round"/>
    <path d="M${x - 14} ${y - 22}C${x - 14} ${y - 36} ${x + 14} ${y - 36} ${x + 14} ${y - 22}" style="fill:none;stroke:${INK};stroke-width:2"/>
    ${[0, 1, 2].map(i => `<path d="M${x + 36 + i * 8} ${y - 28}q-4 -8 0 -14q4 -6 0 -12" style="fill:none;stroke:#b8c2c6;stroke-width:1.8"/>`).join('')}`;

  // ---------- いちばん うえ ----------
  F['navel-words'] = {
    alt: '「へそ」は むかし「ほそ」と いった。「へそくり」の「へそ」は、おへそでは なく、あさの いとを わに まいた もの「へそ」から きた',
    box: '0 0 320 200',
    svg: `
      ${skin(14, 30, 120, 110)}
      ${navelUp(74, 86, 16, 'in')}
      ${T(74, 166, 'おへそ＝むかしは ほそ', 'tx-s')}
      ${skein(236, 86, 44)}
      ${T(236, 166, 'へそくりの へそ＝いとまき', 'tx-s')}
      ${T(160, 192, 'おなじ おとでも べつの もの', 'tx-s')}`,
  };

  F['nwd-meaning'] = {
    alt: 'へそは、はらの ちゅうしんに ある ちいさな くぼみ。もう ひとつの いみは、ものの まんなか、だいじな ところ。「にほんれっとうの へそ」のように つかう',
    box: '0 0 320 200',
    svg: (() => {
      const [kx, ky] = kNavel(70, 190, 1.2);
      return `
      ${kidFront(70, 190, 1.2, { shirt: BLUE })}
      <circle cx="${kx}" cy="${ky}" r="11" style="fill:none;stroke:${RED};stroke-width:2.4"/>
      ${T(70, 30, 'おなかの まんなか', 'tx-s')}
      <path d="M190 150C176 120 196 90 214 70C232 50 262 40 280 52C270 70 262 96 250 122C238 146 214 160 190 150Z" style="fill:#cde2e8;stroke:${INK};stroke-width:1.4"/>
      <circle cx="236" cy="98" r="6" style="fill:${RED}"/>
      ${T(236, 30, 'ものの まんなか', 'tx-s')}
      ${T(236, 184, 'にほんれっとうの へそ', 'tx-s')}`;
    })(),
  };

  F['nwd-hoso'] = {
    alt: '「ほぞ」は むかし「ほそ」。720ねんの『にほんしょき』に「ほその なかに いつくさの たなつもの なれり」と ある',
    box: '0 0 320 190',
    svg: `
      ${book(26, 40, 120, 80)}
      ${T(86, 150, 'にほんしょき 720ねん', 'tx-s')}
      ${card(172, 40, 130, 40, PALE)}${T(237, 66, 'ほそ', 'tx-b')}
      ${go('M237 84L237 100', GRAY, 2)}
      ${card(172, 108, 130, 40, '#fffdf8')}${T(237, 134, 'ほぞ', 'tx-b')}
      ${T(160, 180, 'いまも「ほぞを かむ」に のこる', 'tx-s')}`,
  };

  F['nwd-heso'] = {
    alt: '「へそ」の かたちも ふるく、810ねんごろの きろくに ある。「ほぞ」の にごらない おと「ほそ」が かわって「へそ」に なった、と いわれる',
    box: '0 0 320 170',
    svg: `
      ${['ほそ', 'へそ'].map((w, i) => `${card(40 + i * 150, 40, 90, 50, i ? '#fffdf8' : PALE)}${T(85 + i * 150, 74, w, 'tx-b')}`).join('')}
      ${go('M140 65L182 65', GRAY, 2.5)}
      ${T(85, 118, 'にごらない', 'tx-s')}
      ${T(235, 118, '810ねんごろにも', 'tx-s')}
      ${T(160, 156, 'かわったと いわれる', 'tx-s')}`,
  };

  F['nwd-hozonoo'] = {
    alt: 'へその おも、むかしは「ほそのお」。へいあんじだいの『むらさきしきぶにっき』にも「おほぞの お」が でて くる。いまの いがくの ことばでは「さいたい」',
    box: '0 0 320 180',
    svg: `
      ${['ほそのお', 'へそのお', 'さいたい'].map((w, i) => `${card(14 + i * 102, 50, 90, 46, ['#f0e2b0', '#fffdf8', '#e4eef1'][i])}${T(59 + i * 102, 80, w, 'tx')}`).join('')}
      ${T(59, 124, 'むかし', 'tx-s')}${T(161, 124, 'いま', 'tx-s')}${T(263, 124, 'いがく', 'tx-s')}
      ${T(160, 164, 'むらさきしきぶにっきにも', 'tx-s')}`,
  };

  F['nwd-kanji'] = {
    alt: 'かんじの「臍」は、からだを あらわす「にくづき」と、おとを あらわす「齊（せい）」を くみあわせた じ',
    box: '0 0 320 200',
    svg: `
      ${BIG(70, 120, '臍', 96)}
      ${T(160, 108, '＝', 'tx-b')}
      ${card(194, 30, 110, 64, '#fbe3dc')}${BIG(226, 80, '月', 40)}${T(276, 68, 'からだ', 'tx-s')}
      ${card(194, 110, 110, 64, '#e4eef1')}${BIG(226, 160, '齊', 40)}${T(276, 148, 'おと', 'tx-s')}${T(276, 164, 'せい', 'tx-s')}
      ${T(70, 180, 'へそ', 'tx')}`,
  };

  F['nwd-hozo'] = {
    alt: '「ほぞを かむ」は こうかいする こと。じぶんの おへそは、くちで かもうと しても とどかない。ちゅうごくの ふるい れきしの ほん『しゅんじゅうさしでん』から',
    box: '0 0 320 200',
    svg: (() => {
      const [kx, ky] = kNavel(110, 190, 1.4);
      return `
      ${kidFront(110, 190, 1.4, { shirt: ORANGE })}
      ${go(`M110 ${ky - 74}C140 ${ky - 60} 140 ${ky - 20} ${kx + 10} ${ky - 4}`, GRAY, 2, '5 4')}
      <circle cx="${kx}" cy="${ky}" r="10" style="fill:none;stroke:${RED};stroke-width:2.2"/>
      ${T(190, 70, 'とどかない！', 'tx', 'start')}
      ${T(240, 120, 'あとから', 'tx-s')}${T(240, 138, 'くやんでも', 'tx-s')}${T(240, 156, 'おそい', 'tx-s')}`;
    })(),
  };

  F['nwd-heso-ito'] = {
    alt: '「へそ（綜麻）」は、つむいだ あさの いとを わに して なんじゅうにも まいた もの。はたおりに つかえるように した いとまき',
    box: '0 0 320 180',
    svg: `
      ${line('M20 60C50 40 70 80 100 60', '#c9b48a', 3)}
      ${T(60, 100, 'あさの いと', 'tx-s')}
      ${go('M110 60L138 60', GRAY, 2.5)}
      ${skein(200, 70, 46)}
      ${T(200, 150, 'わに まいた「へそ」', 'tx')}
      ${T(200, 170, 'はたおりに つかう', 'tx-s')}`,
  };

  F['nwd-hesokuri'] = {
    alt: '「へそくり」は、ひとに しられないように すこしずつ ためた おかね。いとを まいて ためた おかねの いみで、のちに おへその「臍」の じを あてた、と じしょは せつめいする',
    box: '0 0 320 190',
    svg: `
      ${skein(70, 80, 40)}
      ${go('M120 80L150 80', GRAY, 2.5)}
      <path d="M170 60H290V130H170Z" style="fill:#e8d3b0;stroke:#9c7a4f;stroke-width:1.6"/>
      ${[0, 1, 2].map(i => `<circle cx="${200 + i * 30}" cy="100" r="12" style="fill:${YEL};stroke:#8a6b2a;stroke-width:1.2"/>`).join('')}
      ${T(230, 84, 'こっそり', 'tx-s')}
      ${T(70, 150, 'いとまき', 'tx-s')}${T(230, 154, 'ためた おかね', 'tx-s')}
      ${T(160, 182, 'のちに「臍」の じを あてた', 'tx-s')}`,
  };

  F['nwd-cha'] = {
    alt: '「へそで ちゃを わかす」は、おかしくて たまらない こと。1774ねんの じょうるりにも でて くる。「へそが わらう」など いいかえも おおい',
    box: '0 0 320 190',
    svg: `
      ${skin(30, 60, 130, 100)}
      ${navelUp(95, 120, 14, 'in')}
      ${kettle(95, 104)}
      ${T(95, 40, 'わははは', 'tx')}
      ${['へそが わらう', 'へそが やどがえ', 'へそが さいこく'].map((w, i) => `${card(184, 40 + i * 44, 120, 32, PALE)}${T(244, 61 + i * 44, w, 'tx-s')}`).join('')}
      ${T(95, 182, '1774ねんにも', 'tx-s')}`,
  };

  F['nwd-mageru'] = {
    alt: '「へそを まげる」は きげんを そこねて いじを はる こと。「つむじを まげる」とも いう。「へそまがり」は すなおで ない こと',
    box: '0 0 320 180',
    svg: `
      <circle cx="80" cy="84" r="44" style="fill:${SKIN};stroke:${SKL};stroke-width:1.6"/>
      <path d="M58 76l12 4M102 76l-12 4" style="stroke:#33322e;stroke-width:2.4;stroke-linecap:round"/>
      <path d="M66 108q14 -8 28 0" style="fill:none;stroke:${SKL};stroke-width:2;stroke-linecap:round"/>
      <path d="M112 44l10 -10M118 54l14 -4" style="stroke:${RED};stroke-width:2.4;stroke-linecap:round"/>
      ${T(80, 158, 'ぷん！', 'tx')}
      ${card(170, 40, 136, 36, PALE)}${T(238, 64, 'へそを まげる', 'tx')}
      ${card(170, 86, 136, 36, '#fffdf8')}${T(238, 110, 'つむじを まげる', 'tx')}
      ${card(170, 132, 136, 36, '#e4eef1')}${T(238, 156, 'へそまがり', 'tx')}`,
  };

  F['nwd-debeso'] = {
    alt: '「でべそ」は、とびだした おへそ。じしょは「さいヘルニアの ぞくしょう」と して、うまれて 6かげつまでの こどもに おおい と かく。ふつうは しぜんに とじる',
    box: '0 0 320 180',
    svg: `
      ${skin(20, 40, 120, 100)}
      ${navelUp(80, 90, 18, 'in')}
      ${T(80, 166, 'くぼみ', 'tx-s')}
      ${skin(180, 40, 120, 100)}
      ${navelUp(240, 90, 18, 'out')}
      ${T(240, 166, 'でべそ', 'tx-s')}`,
  };

  F['nwd-nave'] = {
    alt: 'えいごの navel（へそ）は、ふるい えいごの nafela から。おおくの ことばで、へそは「ちゅうしん」の いみも もつ。くるまの わの まんなか nave とも つながって いるかも しれない',
    box: '0 0 320 200',
    svg: `
      ${skin(14, 40, 120, 110)}
      ${navelUp(74, 96, 16, 'in')}
      ${T(74, 30, 'ネーブル（へそ）', 'tx-s')}
      ${T(160, 100, '？', 'tx-b')}
      ${wheel(240, 96, 50)}
      ${T(240, 30, 'ネイブ（わの まんなか）', 'tx-s')}
      ${T(160, 184, 'どちらも「ちゅうしん」', 'tx')}`,
  };

  F['nwd-omphalos'] = {
    alt: 'ギリシャごの オンファロスは「へそ」で、のちに「ちゅうしん」。デルフォイの しんでんの まるい いしの なまえに なった。むかしの ひとは そこが せかいの ちゅうしんと かんがえた',
    box: '0 0 320 200',
    svg: `
      <path d="M120 40H200L196 52H124Z" style="fill:#e8e2d4;stroke:${INK};stroke-width:1.4"/>
      ${[0, 1, 2, 3].map(i => `<rect x="${126 + i * 20}" y="52" width="8" height="70" style="fill:#f2ede2;stroke:${INK};stroke-width:1"/>`).join('')}
      <path d="M110 122H210V132H110Z" style="fill:#e8e2d4;stroke:${INK};stroke-width:1.4"/>
      <path d="M134 176C134 142 186 142 186 176Z" style="fill:#c9c2b4;stroke:${INK};stroke-width:1.6"/>
      ${line('M146 160q14 -6 28 0', '#8c8578', 1.4)}
      ${T(160, 194, 'オンファロス（せかいの へそ）', 'tx-s')}
      ${T(54, 90, 'デルフォイ', 'tx-s')}${T(268, 90, 'ギリシャ', 'tx-s')}`,
  };

  F['nwd-belly-button'] = {
    alt: 'えいごの belly button は、belly（おなか）と button（ボタン）を あわせた ことばで、1877ねんから つかわれて いる。おなかに ついた ボタンに みたてた',
    box: '0 0 320 180',
    svg: `
      ${skin(20, 40, 110, 100)}
      ${navelUp(75, 90, 15, 'in')}
      ${T(75, 164, 'おなか', 'tx-s')}
      ${T(160, 98, '＋', 'tx-b')}
      <circle cx="240" cy="90" r="40" style="fill:${ORANGE};stroke:${INK};stroke-width:1.6"/>
      ${[[-10, -10], [10, -10], [-10, 10], [10, 10]].map(([dx, dy]) => `<circle cx="${240 + dx}" cy="${90 + dy}" r="5" style="fill:#fffdf8;stroke:${INK};stroke-width:1"/>`).join('')}
      ${T(240, 164, 'ボタン', 'tx-s')}`,
  };

  F['nwd-nishiwaki'] = TL([
    { y: '1919', t: 'ここが にほんの ちゅうしんの', t2: 'こうさてん、と しめす', c: 'pale' },
    { y: '1923', t: 'さんかくそくりょうで', t2: 'たしかめ、はしらを たてる', c: 'blue' },
    { y: '1977', t: 'にしわきしが', t2: '「にほんの へそ」を せんげん', c: 'red' },
    { y: '1990', t: 'ジーピーエスで はかりなおし、', t2: 'あたらしい こうさてん', c: 'green' },
    { y: '1994', t: 'あたらしい こうさてんに', t2: 'モニュメント', c: 'orange' },
  ], 'ひょうごけん にしわきしの「にほんの へそ」：とうけい135ど と ほくい35ど の せんが まじわる ところ。1919ねんに しめされ、1923ねんに はしら、1977ねんに せんげん、1990ねんに ジーピーエスで はかりなおし、1994ねんに モニュメント');

  F['nwd-look'] = {
    alt: '「へそ」の つく ことばを さがして、おなかの おへそ、いとまき、まんなかの 3つに わけて みる',
    box: '0 0 320 200',
    svg: `
      ${[['おなか', '#fbe3dc'], ['いとまき', PALE], ['まんなか', '#e4eef1']].map(([w, c], i) => `<rect x="${14 + i * 102}" y="90" width="90" height="80" rx="10" style="fill:${c};stroke:${INK};stroke-width:1.4"/>${T(59 + i * 102, 186, w, 'tx-s')}`).join('')}
      ${navelUp(59, 130, 14, 'in')}
      ${skein(161, 130, 28)}
      <circle cx="263" cy="130" r="26" style="fill:none;stroke:${INK};stroke-width:1.4"/><circle cx="263" cy="130" r="6" style="fill:${RED}"/>
      ${['へそのお', 'へそくり', 'にほんの へそ'].map((w, i) => `${card(14 + i * 102, 30, 90, 34, '#fffdf8', GRAY)}${T(59 + i * 102, 52, w, 'tx-s')}`).join('')}
      ${[0, 1, 2].map(i => go(`M${59 + i * 102} 68L${59 + i * 102} 84`, GRAY, 2)).join('')}`,
  };
})();
