// やかんの ピー: ふえには あなが ふたつ → ひとつめの あなで ほそい ゆげの ながれ → ながれが ゆらぐ → ふたつめの かべに ぶつかって ぐっと おす
// → でていく ときに うずが できて おとに なる。わきはじめは あきびんと おなじ しくみ（ヘルムホルツ）。2013ねん ケンブリッジだいがく。
// 色の約束：ゆげの ながれ＝みずいろ・あお、おと＝あか、ふえ・やかん＝はいいろの きんぞく。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const C = { metal: '#b9c2c6', metalD: '#8c979b', steam: '#8fb8d0', steamD: '#6a98bd', skin: '#f3d9c2', hair: '#4a3b30', coat: '#2e8a63', red: '#c9634e', warm: '#e09d62' };

  // おとの しるし（あかい なみ）。dir=1 みぎむき
  const sound = (x, y, dir = 1, k = 1) => [0, 1, 2].map(i => `<path class="ln s-red" d="M${x + dir * i * 7 * k} ${y - (8 + i * 5) * k}q${dir * (6 + i * 3) * k} ${(8 + i * 5) * k} 0 ${(16 + i * 10) * k}" style="stroke-width:2"/>`).join('');
  // うず（くるくる）
  const swirl = (x, y, r = 8, cls = 's-blue') => `<path class="ln ${cls}" d="M${x} ${y}m${r} 0a${r} ${r} 0 1 1 ${-r * 1.2} ${-r * 0.6}a${r * 0.6} ${r * 0.6} 0 1 1 ${r * 0.5} ${r * 0.9}" style="stroke-width:2"/>`;
  // ちいさな ゆげ（しろい もや）
  const puff = (x, y, r = 10, o = 1) => {
    const cs = [[0, 0, 1], [-0.8, 0.25, 0.7], [0.8, 0.2, 0.75], [-0.3, -0.45, 0.7], [0.4, -0.4, 0.65]];
    const circ = cs.map(([dx, dy, k]) => `<circle cx="${x + dx * r}" cy="${y + dy * r}" r="${k * r}"/>`).join('');
    return `<g opacity="${o}"><g style="fill:none;stroke:#9aa5a9;stroke-width:3">${circ}</g><g style="fill:#ffffff">${circ}</g></g>`;
  };
  // ふえの ついた やかん（みぎうえむきの くち）。x,y は そこの まんなか。len は くちの ながさ。ふえの さきの いちを かえす
  const kettle = (x, y, s = 1, len = 1, whistle = true) => {
    const dx = 34 * len, dy = -34 * len;
    const tx = 30 + dx, ty = -32 + dy;
    const g = `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M26 -34L${26 + dx} ${-34 + dy}l7 5L38 -24Z" style="fill:${C.metal}"/><path class="ln thin" vector-effect="non-scaling-stroke" d="M26 -34L${26 + dx} ${-34 + dy}l7 5L38 -24"/>
      ${whistle ? `<g transform="translate(${tx} ${ty}) rotate(-45)"><rect x="-6" y="-9" width="16" height="18" rx="4" style="fill:${C.red}"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="-6" y="-9" width="16" height="18" rx="4"/><circle cx="10" cy="0" r="2.5" class="coal"/></g>` : ''}
      <path d="M-40 0Q-46 -40 -24 -54H24Q46 -40 40 0Z" style="fill:${C.metal}"/><path class="ln thin" vector-effect="non-scaling-stroke" d="M-40 0Q-46 -40 -24 -54H24Q46 -40 40 0Z"/>
      <path d="M-24 -54Q0 -64 24 -54" style="fill:${C.metalD}"/><circle cx="0" cy="-62" r="5" style="fill:#5b4636"/>
      <path class="ln thin" vector-effect="non-scaling-stroke" d="M-26 -56Q-30 -90 0 -92Q30 -90 26 -56"/>
      <path d="M-30 -20Q-34 -36 -22 -44" style="fill:none;stroke:#ffffff;stroke-width:3;stroke-linecap:round;opacity:.7"/></g>`;
    const k = Math.SQRT1_2 * 12;
    return { svg: g, tx: x + (tx + k) * s, ty: y + (ty - k) * s };
  };
  // こんろ
  const stove = (x, y, w = 110) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="14" rx="3" class="gray"/><rect class="ln thin" x="${x - w / 2}" y="${y}" width="${w}" height="14" rx="3"/>
    <path d="M${x - 22} ${y}q4 -8 0 -12q8 4 6 12M${x - 4} ${y}q4 -9 0 -14q9 5 6 14M${x + 14} ${y}q4 -8 0 -12q8 4 6 12" style="fill:${C.warm};stroke:${C.red};stroke-width:1.2"/>`;

  // ふえの だんめん（よこから きった ところ）。ゆげは ひだりから みぎへ。
  // くち（つつ）x 10..p1、いた1 x=p1、へや、いた2 x=p2。あなは y 92..108
  const P1 = 120, P2 = 196, HT = 93, HB = 107, TOP = 56, BOT = 144;
  const plate = x => `<rect class="gray" x="${x}" y="${TOP}" width="10" height="${HT - TOP}"/><rect class="ln thin" x="${x}" y="${TOP}" width="10" height="${HT - TOP}"/>
    <rect class="gray" x="${x}" y="${HB}" width="10" height="${BOT - HB}"/><rect class="ln thin" x="${x}" y="${HB}" width="10" height="${BOT - HB}"/>`;
  const section = (spout = true) => `
    ${spout ? `<rect class="gray" x="10" y="64" width="${P1 - 10}" height="8"/><rect class="ln thin" x="10" y="64" width="${P1 - 10}" height="8"/>
    <rect class="gray" x="10" y="128" width="${P1 - 10}" height="8"/><rect class="ln thin" x="10" y="128" width="${P1 - 10}" height="8"/>` : ''}
    <rect class="gray" x="${P1}" y="${TOP - 8}" width="${P2 + 10 - P1}" height="8"/><rect class="ln thin" x="${P1}" y="${TOP - 8}" width="${P2 + 10 - P1}" height="8"/>
    <rect class="gray" x="${P1}" y="${BOT}" width="${P2 + 10 - P1}" height="8"/><rect class="ln thin" x="${P1}" y="${BOT}" width="${P2 + 10 - P1}" height="8"/>
    ${plate(P1)}${plate(P2)}`;
  const jet = (x0, x1, wav = 0) => {
    if (!wav) return `<path d="M${x0} 100H${x1}" style="stroke:${C.steamD};stroke-width:6;stroke-linecap:round;fill:none"/>`;
    let d = `M${x0} 100`, n = 4, w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) d += `q${w / 4} ${(i % 2 ? 1 : -1) * wav * (i + 1) / n} ${w / 2} 0t${w / 2} 0`;
    return `<path d="${d}" style="stroke:${C.steamD};stroke-width:6;stroke-linecap:round;fill:none"/>`;
  };

  F['kettle-whistle'] = (() => {
    const k = kettle(130, 160, 1.15);
    return {
      alt: 'こんろの うえの、くちに ふえの ついた やかん。おゆが わくと ふえから ピーと おとが する。どうして なるの？',
      svg: `
      ${stove(130, 160, 130)}${k.svg}
      ${puff(k.tx + 14, k.ty - 10, 8, 0.8)}
      ${sound(k.tx + 22, k.ty + 4, 1, 1)}
      ${T(k.tx + 40, k.ty - 18, 'ピー', 'tx-b', 'start')}
      ${L(`M${k.tx + 30} ${k.ty + 46}L${k.tx + 4} ${k.ty + 14}`)}${T(k.tx + 34, k.ty + 60, 'ふえ', 'tx', 'start')}
      ${T(160, 194, 'どうして ピーと なるの？', 'tx')}`,
    };
  })();

  F['kwh-whistle-parts'] = {
    alt: 'ふえを よこから きった ところ。いたが にまい ならび、どちらの いたにも まんなかに あなが ある。いたの あいだは ちいさな へや',
    svg: `
      ${section(true)}
      ${T(60, 104, 'くち', 'tx-s')}
      ${L(`M${P1 + 5} 100L${P1 - 10} 36`)}${T(P1 - 14, 30, 'ひとつめの あな', 'tx-s', 'middle')}
      ${L(`M${P2 + 5} 100L${P2 + 30} 36`)}${T(P2 + 50, 30, 'ふたつめの あな', 'tx-s', 'middle')}
      ${T((P1 + P2 + 10) / 2, 128, 'へや', 'tx-s')}
      ${T(160, 182, 'ふえには あなが ふたつ ならぶ', 'tx')}`,
  };
  F['kwh-jet'] = {
    alt: 'くちを のぼって きた ゆげが、ずっと せまい ひとつめの あなを とおって、ほそい ゆげの ながれに なる',
    svg: `
      ${section(true)}
      ${[78, 100, 122].map(y => `<path class="ln s-blue" d="M18 ${y}H70Q100 ${y} ${P1 - 4} 100" style="fill:none;stroke-width:2"/>`).join('')}
      ${jet(P1 + 2, P2 - 6)}
      ${T(60, 160, 'ひろい ながれ', 'tx-s')}${T((P1 + P2) / 2 + 4, 34, 'ほそい ながれ', 'tx-s')}
      ${T(160, 186, 'ひとつめの あなで ほそく なる', 'tx')}`,
  };
  F['kwh-wobble'] = {
    alt: 'ほそい ゆげの ながれは、ホースの みずが とちゅうで みずたまに わかれて いくように、しぜんに ゆらいで くる',
    svg: `
      ${section(false)}
      ${jet(P1 + 2, P2 - 4, 10)}
      ${T((P1 + P2) / 2 + 4, 132, 'ゆらゆら', 'tx-s')}
      <path d="M14 36h30" style="stroke:#2e8a63;stroke-width:8;stroke-linecap:round"/>
      <path d="M44 36h26" style="stroke:${C.steamD};stroke-width:5;stroke-linecap:round"/>
      ${[0, 1, 2].map(i => `<circle cx="${78 + i * 9}" cy="${37 + i * 2}" r="${3.4 - i * 0.6}" style="fill:${C.steamD}"/>`).join('')}
      ${T(62, 62, 'ホースの みずも', 'tx-s')}
      ${T(160, 186, 'ながれは しぜんに ゆらぐ', 'tx')}`,
  };
  F['kwh-pulse'] = {
    alt: 'ゆらいだ ゆげの ながれが、ふたつめの いたの あなの まわりに ぶつかって、まわりの くうきを ぐっと おす',
    svg: `
      ${section(false)}
      ${jet(P1 + 2, P2 - 2, 10)}
      ${[[P2 - 2, 90], [P2 - 2, 112]].map(([x, y]) => `<path class="ln s-red" d="M${x - 4} ${y}l-10 ${y < 100 ? -8 : 8}M${x - 4} ${y}l-14 0" style="stroke-width:2"/>`).join('')}
      <circle class="ln s-red" cx="${P2 + 5}" cy="100" r="16" style="stroke-width:2"/>
      ${T(P2 + 5, 36, 'ここに ぶつかる', 'tx-s')}
      ${T(160, 186, 'ふたつめの かべに ぶつかって ぐっと おす', 'tx')}`,
  };
  F['kwh-vortex'] = {
    alt: 'その おす ちからで、ゆげが ふたつめの あなから でていく ときに ちいさな うずが できる。うずが おとの なみを だして ピーと なる',
    svg: `
      ${section(false)}
      ${jet(P1 + 2, P2 + 10, 6)}
      ${swirl(P2 + 30, 88, 8)}${swirl(P2 + 34, 114, 8)}${swirl(P2 + 58, 92, 9)}${swirl(P2 + 62, 112, 9)}
      ${sound(P2 + 84, 100, 1, 1.2)}
      ${T(P2 + 80, 50, 'ピー', 'tx-b')}
      ${T(P2 + 44, 140, 'うず', 'tx-s')}
      ${T(160, 186, 'でていく ときの うずが おとを だす', 'tx')}`,
  };
  F['kwh-bottle'] = {
    alt: 'あきびんの くちを よこから ふくと、ボーと なる。わきはじめの やかんの ふえも、これと おなじ しくみで なる',
    svg: `
      <path d="M140 170V96Q140 80 152 74V46h16V74Q180 80 180 96V170Z" class="glass"/><path class="ln thin" d="M140 170V96Q140 80 152 74V46h16V74Q180 80 180 96V170Z"/>
      <path d="M70 42Q120 36 150 44" class="ln s-blue" style="fill:none;stroke-width:2"/>${A('M100 40H146')}
      <circle cx="60" cy="44" r="10" style="fill:${C.skin}"/><circle class="ln thin" cx="60" cy="44" r="10"/>
      ${sound(190, 52, 1, 1)}${T(222, 40, 'ボー', 'tx-b', 'start')}
      ${T(160, 194, 'びんの くちを ふくと なる', 'tx')}`,
  };
  F['kwh-spring'] = {
    alt: 'ゆげが すくない わきはじめは、ふえの なかの くうきが ばねの ように おされては もどり、あなの ところの くうきが いったり きたり して ひとつの たかさで なる',
    svg: `
      ${section(false)}
      <path class="ln s-yellow" d="M${P1 + 14} 70${[0, 1, 2, 3, 4, 5, 6].map(i => `l8 ${i % 2 ? -8 : 8}`).join('')}" style="fill:none;stroke-width:2.5"/>
      ${T((P1 + P2 + 10) / 2, 98, 'ばね', 'tx-s')}
      ${A(`M${P2 + 18} 100H${P2 + 44}`)}${A(`M${P2 + 40} 100H${P2 + 14}`)}
      ${T(P2 + 16, 84, 'いったり きたり', 'tx-s', 'start')}
      ${T(160, 186, 'なかの くうきが ばねの やく', 'tx')}`,
  };
  F['kwh-two-ways'] = {
    alt: 'ゆげが すくない わきはじめは、びんと おなじ しくみで ひとつの たかさの おと。ゆげの はやさが ある ところを こえると、うずの おとに かわる',
    svg: `
      <rect class="pale" x="8" y="20" width="146" height="146" rx="8" opacity=".4"/><rect class="ln thin s-soft" x="8" y="20" width="146" height="146" rx="8"/>
      <rect class="pale" x="166" y="20" width="146" height="146" rx="8" opacity=".4"/><rect class="ln thin s-soft" x="166" y="20" width="146" height="146" rx="8"/>
      ${T(81, 42, 'わきはじめ', 'tx')}${T(239, 42, 'しっかり わく', 'tx')}
      <path d="M64 140V104Q64 96 72 92V74h12V92Q92 96 92 104V140Z" class="glass"/><path class="ln thin" d="M64 140V104Q64 96 72 92V74h12V92Q92 96 92 104V140Z"/>
      <path class="ln s-blue" d="M30 70Q54 66 70 72" style="fill:none;stroke-width:2"/>
      ${T(81, 158, 'びんと おなじ', 'tx-s')}
      ${jet(186, 230)}${swirl(244, 92, 8)}${swirl(248, 112, 8)}${swirl(272, 96, 9)}
      ${T(239, 158, 'うずの おと', 'tx-s')}
      ${T(160, 192, 'ゆげが はやく なると かわる', 'tx')}`,
  };
  F['kwh-pitch'] = (() => {
    const a = kettle(80, 150, 0.8, 0.8), b = kettle(220, 150, 0.8, 1.5);
    return {
      alt: 'ふえの おとの たかさは、あなの おおきさと かたち、くちの ながさで きまる。くちが ながい ほど ひくい おとに なる',
      svg: `
      ${a.svg}${b.svg}
      ${T(a.tx + 10, a.ty - 14, 'ピー', 'tx-s', 'start')}${T(b.tx + 10, b.ty - 14, 'ポー', 'tx-s', 'start')}
      ${T(80, 172, 'みじかい：たかい', 'tx-s')}${T(220, 172, 'ながい：ひくい', 'tx-s')}
      ${T(160, 194, 'くちが ながいほど ひくい おと', 'tx')}`,
    };
  })();
  F['kwh-history'] = {
    alt: '1800ねんだい、イギリスの レイリーきょうが せつめいしようとしたが、よく わからない ところが のこった。2013ねん、ケンブリッジだいがくの けんきゅうで しくみが わかった',
    svg: `
      ${L('M30 100H290', '')}
      <circle class="yellow" cx="80" cy="100" r="9"/><circle class="ln thin" cx="80" cy="100" r="9"/>
      <circle class="green" cx="240" cy="100" r="9"/><circle class="ln thin" cx="240" cy="100" r="9"/>
      ${T(80, 74, '1800ねんだい', 'tx')}${T(80, 132, 'レイリーきょう', 'tx-s')}${T(80, 150, 'よく わからない', 'tx-s')}
      ${T(240, 74, '2013ねん', 'tx')}${T(240, 132, 'ケンブリッジだいがく', 'tx-s')}${T(240, 150, 'しくみが わかった', 'tx-s')}
      ${T(160, 186, '100ねん いじょうの なぞ', 'tx')}`,
  };
  F['kwh-pipes'] = {
    alt: 'おなじような おとは、たてものの なかの パイプや、こわれた くるまの はいきの くだでも おきる。しくみが わかると しずかに する てがかりに なる',
    svg: `
      <rect class="pale" x="20" y="30" width="110" height="110" opacity=".5"/><rect class="ln thin" x="20" y="30" width="110" height="110"/>
      <path d="M40 140V70H110V40" style="fill:none;stroke:#8c979b;stroke-width:10"/>
      ${sound(116, 64, 1, 0.8)}
      ${T(75, 160, 'たてものの パイプ', 'tx-s')}
      <rect class="blue" x="180" y="80" width="110" height="40" rx="10"/><rect class="ln thin" x="180" y="80" width="110" height="40" rx="10"/>
      <circle class="coal" cx="205" cy="122" r="12"/><circle class="coal" cx="265" cy="122" r="12"/>
      <path d="M180 112H160" style="stroke:#8c979b;stroke-width:6"/>
      ${sound(154, 112, -1, 0.8)}
      ${T(235, 160, 'こわれた はいきの くだ', 'tx-s')}
      ${T(160, 194, 'おなじような おとが でる ところ', 'tx')}`,
  };
  F['kwh-wind'] = {
    alt: 'かぜで でんせんが ヒューと なるのは、せんの うしろに できる うず。やかんの ふえは、ゆげの ながれが あなの かべに ぶつかって できる うず。どちらも うずの おとだが、できかたは ちがう',
    svg: `
      ${T(80, 30, 'でんせん', 'tx')}
      ${[70, 86, 102].map(y => `<path class="ln s-blue" d="M12 ${y}H40" style="stroke-width:2"/>`).join('')}
      <circle class="coal" cx="54" cy="86" r="7"/>
      ${swirl(80, 78, 7)}${swirl(100, 94, 7)}${swirl(124, 78, 7)}
      ${T(80, 132, 'せんの うしろ', 'tx-s')}
      ${T(240, 30, 'やかんの ふえ', 'tx')}
      <rect class="gray" x="200" y="50" width="8" height="28"/><rect class="gray" x="200" y="94" width="8" height="28"/>
      <rect class="ln thin" x="200" y="50" width="8" height="28"/><rect class="ln thin" x="200" y="94" width="8" height="28"/>
      <path d="M172 86H198" style="stroke:${C.steamD};stroke-width:6;stroke-linecap:round"/>
      ${swirl(228, 76, 7)}${swirl(232, 98, 7)}${swirl(256, 82, 7)}
      ${T(240, 132, 'あなの かべ', 'tx-s')}
      ${T(160, 172, 'どちらも うずの おと', 'tx')}${T(160, 192, 'できかたは ちがう', 'tx-s')}`,
  };
  F['kwh-burn'] = (() => {
    const k = kettle(110, 160, 1);
    const hx = 250, hy = 70;
    return {
      alt: 'わいた やかんの くちからは、あつい ゆげが いきおいよく でる。ゆげは すうびょう ふれただけでも やけどする おそれが ある。てや かおを ちかづけない',
      svg: `
      ${stove(110, 160, 120)}${k.svg}
      ${puff(k.tx + 14, k.ty - 8, 9, 0.85)}${puff(k.tx + 34, k.ty - 22, 11, 0.6)}
      <path d="M${hx + 40} ${hy + 10}h-26q-10 0 -10 -8q0 -8 10 -8h-6q-8 0 -8 -7q0 -7 8 -7h30" style="fill:${C.skin}"/><path class="ln thin" d="M${hx + 40} ${hy + 10}h-26q-10 0 -10 -8q0 -8 10 -8h-6q-8 0 -8 -7q0 -7 8 -7h30"/>
      <circle class="red" cx="${hx - 18}" cy="${hy + 34}" r="13"/><path class="ln" style="stroke:#fff" d="M${hx - 24} ${hy + 28}l12 12M${hx - 12} ${hy + 28}l-12 12"/>
      ${T(160, 194, 'ゆげに てや かおを ちかづけない', 'tx')}`,
    };
  })();
  F['kwh-look'] = (() => {
    const k = kettle(240, 150, 0.6);
    return {
      alt: 'あきびんの くちを よこから ふいて、ボーと ならして みる。やかんは とおくから きくだけ。ピーと なったら おとなに しらせる',
      svg: `
      <circle cx="46" cy="70" r="16" style="fill:${C.skin}"/><circle class="ln thin" cx="46" cy="70" r="16"/>
      <path d="M30 66Q28 50 46 50Q60 50 62 62Q52 58 44 60Q38 66 30 66Z" style="fill:${C.hair}"/>
      <path d="M28 88Q24 130 30 150H62Q68 130 64 88Q46 82 28 88Z" style="fill:${C.coat}"/><path class="ln thin" d="M28 88Q24 130 30 150H62Q68 130 64 88Q46 82 28 88Z"/>
      <path d="M80 150V104Q80 94 88 90V74h12V90Q108 94 108 104V150Z" class="glass"/><path class="ln thin" d="M80 150V104Q80 94 88 90V74h12V90Q108 94 108 104V150Z"/>
      <path class="ln s-blue" d="M62 72Q76 70 88 74" style="fill:none;stroke-width:2"/>
      ${T(124, 64, 'ボー', 'tx', 'start')}
      ${stove(240, 150, 80)}${k.svg}
      ${T(k.tx, k.ty - 12, 'ピー', 'tx-s', 'middle')}
      ${L('M124 120H196', 'thin dash')}${T(160, 112, 'はなれて きく', 'tx-s')}
      ${T(160, 186, 'なったら おとなに しらせる', 'tx')}`,
    };
  })();
})();
