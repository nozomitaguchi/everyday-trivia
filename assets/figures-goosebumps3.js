// とりはだ（ことば・とりの かわ）: 「とりはだ」の ふるい れい、あわだつ・みのけが よだつ・そうけだつ、ぶんかちょうの ちょうさ、
// せかいの よびな、ホラー。とりにくの かわの ぶつぶつ（うほう）、うき、はねの きんにく、おゆの おんど。
// 1まいに ひとつの こと。ヘルパーは figures-goosebumps.js の window.AHA_GB。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const G = window.AHA_GB;
  const C = G.C;
  const CH = '#f2dcc0', CHD = '#dcbd98';
  const card = (x, y, w, h, fill = '#fbf6ea') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  const ng = (x, y, r = 11) => `<circle class="red" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2.4} ${y - r / 2.4}l${r / 1.2} ${r / 1.2}M${x + r / 2.4} ${y - r / 2.4}l-${r / 1.2} ${r / 1.2}"/>`;
  // a patch of plucked skin with bumps
  const skinPatch = (x, y, w, h, n = 6, m = 4, fill = CH) => {
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:${fill}"/>`;
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const cx = x + (i + 0.5 + (j % 2) * 0.5) * (w / (n + 0.5)), cy = y + (j + 0.5) * (h / m);
      s += `<circle cx="${cx}" cy="${cy}" r="4" style="fill:${CHD}"/><circle cx="${cx}" cy="${cy}" r="1.4" style="fill:#a8865e"/>`;
    }
    return s + `<rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>`;
  };
  // a plucked chicken drumstick shape (leg)
  const leg = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-40 -10Q-44 -44 -6 -46Q34 -46 40 -12Q42 10 18 24L10 50Q8 60 0 60Q-8 60 -10 50L-16 24Q-38 12 -40 -10Z" style="fill:${CH}"/>
    ${[[-20, -28], [0, -32], [20, -26], [-26, -8], [-6, -12], [14, -10], [30, -6], [-14, 8], [6, 6]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3" style="fill:${CHD}"/>`).join('')}
    <path class="ln thin" vector-effect="non-scaling-stroke" d="M-40 -10Q-44 -44 -6 -46Q34 -46 40 -12Q42 10 18 24L10 50Q8 60 0 60Q-8 60 -10 50L-16 24Q-38 12 -40 -10Z"/>
    <circle cx="-6" cy="66" r="7" class="white"/><circle cx="6" cy="66" r="7" class="white"/></g>`;
  // a goose (side, facing left)
  const goose = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-10 -10Q-14 -40 -20 -50Q-24 -60 -34 -56L-44 -52L-32 -48Q-26 -46 -26 -36Q-28 -16 -30 -6Q-40 10 -10 20H28Q44 16 44 0Q40 -14 20 -14Z" class="white"/>
    <path class="ln thin" vector-effect="non-scaling-stroke" d="M-10 -10Q-14 -40 -20 -50Q-24 -60 -34 -56L-44 -52L-32 -48Q-26 -46 -26 -36Q-28 -16 -30 -6Q-40 10 -10 20H28Q44 16 44 0Q40 -14 20 -14Z"/>
    <path d="M-44 -52L-52 -50L-44 -48Z" class="orange"/><circle cx="-30" cy="-52" r="1.6" class="coal"/>
    <path class="ln thin" vector-effect="non-scaling-stroke" d="M4 20v10M16 20v10" style="stroke:${C.warm}"/></g>`;
  // a hen
  const hen = (x, y, s = 1, c = '#e8dcc6') => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-24 -20Q-30 -34 -18 -38Q-6 -38 -6 -24Q10 -26 24 -40Q34 -24 28 -6Q20 16 -6 16Q-28 12 -24 -20Z" style="fill:${c}"/>
    <path class="ln thin" vector-effect="non-scaling-stroke" d="M-24 -20Q-30 -34 -18 -38Q-6 -38 -6 -24Q10 -26 24 -40Q34 -24 28 -6Q20 16 -6 16Q-28 12 -24 -20Z"/>
    <path d="M-20 -38q2 -8 6 -2q2 -8 6 0" class="red"/><path d="M-28 -30l-7 2l7 3Z" class="yellow"/><circle cx="-20" cy="-30" r="1.6" class="coal"/>
    <path d="M-24 -24q-2 6 2 8" class="red"/>
    <path class="ln thin" vector-effect="non-scaling-stroke" d="M-8 16v10M4 16v10" style="stroke:${C.warm}"/></g>`;
  const scroll = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="pale"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}"/><rect x="${x - 6}" y="${y - 4}" width="8" height="${h + 8}" rx="3" class="brown"/><rect x="${x + w - 2}" y="${y - 4}" width="8" height="${h + 8}" rx="3" class="brown"/>`;

  // ================= ことば：いちばん うえ =================
  F['goosebumps-words'] = {
    alt: 'はねを むしった とりの かわと、さむい ときの ひとの うで。どちらも ぶつぶつ して いて にて いるので 「とりはだ」と いう',
    box: '0 0 320 180',
    svg: `
      ${skinPatch(14, 30, 130, 90)}
      ${G.arm(176, 56, 130, 42)}${G.bumps([[196, 70], [214, 82], [232, 70], [250, 82], [268, 70], [286, 82]])}
      ${T(80, 144, 'とりの かわ', 'tx')}${T(240, 130, 'ひとの うで', 'tx')}
      ${T(160, 172, 'にて いるから 「とりはだ」', 'tx-b')}`,
  };

  F['gbw-kakaisho'] = {
    alt: '1362ねんごろの ほん『かかいしょう』。さむい ときに とりはだが たつ ことを いい、かんしでは 「けいひ（にわとりの かわ）」と いう、と かいて ある',
    box: '0 0 320 180',
    svg: `
      ${scroll(30, 40, 130, 90)}
      ${[50, 74, 98, 122, 140].map(x => `<path class="ln thin s-soft" d="M${x} 52V120"/>`).join('')}
      ${T(95, 156, '1362ねんごろ', 'tx')}
      ${G.flake(200, 50, 7)}${G.flake(226, 70, 5)}
      ${T(246, 108, 'さむい ときの', 'tx', 'middle')}${T(246, 128, 'とりはだ', 'tx-b')}
      ${T(246, 156, '＝ にわとりの かわ', 'tx-s')}`,
  };

  F['gbw-two-meanings'] = {
    alt: '「とりはだ」の ふたつの いみ。ひとつは さむさや こわさで ぶつぶつに なる こと。もうひとつは うまれつき ざらざら した はだ（さめはだ）',
    box: '0 0 320 180',
    svg: `
      ${card(8, 14, 148, 130)}${card(164, 14, 148, 130)}
      ${G.arm(24, 50, 116, 36)}${G.bumps([[40, 62], [58, 72], [76, 62], [94, 72], [112, 62], [128, 72]])}
      ${G.flake(60, 108, 6)}${G.flake(100, 112, 5)}
      ${T(82, 170, '1 さむくて ぶつぶつ', 'tx-s')}
      <rect x="180" y="50" width="116" height="36" rx="18" style="fill:${C.skin}"/>
      ${Array.from({ length: 30 }, (_, i) => `<circle cx="${190 + (i * 37) % 100}" cy="${58 + (i * 7) % 22}" r="1.4" style="fill:${C.skinD}"/>`).join('')}
      <rect class="ln thin" x="180" y="50" width="116" height="36" rx="18"/>
      ${T(238, 116, 'ざらざら', 'tx')}
      ${T(238, 170, '2 うまれつきの はだ', 'tx-s')}`,
  };

  F['gbw-family'] = {
    alt: 'とりはだの なかまの ことば。あわだつ：あわの つぶが できたよう（1245ねんの じしょ）。みのけが よだつ：「いよだつ」＝けが たつ（883ねん）。そうけだつ：ぜんしんの けが さかだつ（1548ねん）',
    box: '0 0 320 190',
    svg: `
      ${[['あわだつ', 'あわの つぶ', '1245', 'yellow'], ['みのけが よだつ', 'けが たつ', '883', 'blue'], ['そうけだつ', 'ぜんしんの け', '1548', 'orange']].map(([a, b, y, c], i) => `
        ${card(8, 8 + i * 60, 304, 52)}
        <circle class="${c}" cx="30" cy="${34 + i * 60}" r="9"/><circle class="ln thin" cx="30" cy="${34 + i * 60}" r="9"/>
        ${T(48, 30 + i * 60, a, 'tx', 'start')}${T(48, 48 + i * 60, b, 'tx-s', 'start')}${T(300, 40 + i * 60, y + 'ねん', 'tx', 'end')}`).join('')}`,
  };

  F['gbw-awa'] = {
    alt: 'あわは ちいさな こくもつの つぶ。けあなが もりあがった ひふが、あわの つぶを まいたように みえるので 「あわだつ」と いう',
    box: '0 0 320 180',
    svg: `
      <path d="M60 150Q64 90 70 40" style="stroke:${C.green};stroke-width:3;fill:none"/>
      ${Array.from({ length: 22 }, (_, i) => `<circle cx="${70 + Math.sin(i) * 10 + (i % 2 ? 6 : -6)}" cy="${40 + i * 3.2}" r="4" class="yellow"/>`).join('')}
      ${T(66, 172, 'あわ', 'tx')}
      ${A('M110 100H140')}
      <rect x="150" y="70" width="156" height="50" rx="10" style="fill:${C.skin}"/>
      ${Array.from({ length: 14 }, (_, i) => `<circle cx="${164 + (i % 7) * 22}" cy="${i < 7 ? 86 : 104}" r="4" style="fill:${C.skinD}"/>`).join('')}
      <rect class="ln thin" x="150" y="70" width="156" height="50" rx="10"/>
      ${T(228, 146, 'あわの つぶを まいたよう', 'tx-s')}`,
  };

  F['gbw-iyodatsu'] = {
    alt: '「いよだつ」の あたまの 「い」が へいあん じだいの おわりから おちはじめ、14せいき ぜんごには 「よだつ」に なった',
    box: '0 0 320 160',
    svg: `
      ${card(10, 30, 120, 60)}${T(70, 68, 'いよだつ', 'tx-b')}
      ${A('M140 60H176')}
      ${card(190, 30, 120, 60)}${T(250, 68, 'よだつ', 'tx-b')}
      <path class="ln s-red" d="M24 48l18 26" style="stroke-width:3"/>
      ${T(70, 116, '883ねん', 'tx-s')}${T(250, 116, '14せいき ぜんご', 'tx-s')}
      ${T(160, 146, 'あたまの 「い」が おちた', 'tx')}`,
  };

  F['gbw-heike'] = {
    alt: '「みのけが よだつ」は、さむさや こわさだけで なく、すばらしい ものに であって からだが こわばる ときにも つかった。へいけものがたりには、おいのりの こえに みのけが よだった ばめんが ある',
    box: '0 0 320 180',
    svg: `
      ${G.person(70, 140, 1.6, '#8f83bf')}
      <path d="M58 52l-4 -12M70 50v-12M82 52l4 -12" style="stroke:${C.hair};stroke-width:2.4;stroke-linecap:round"/>
      <path class="ln thin" d="M130 70q16 -10 0 -20M146 78q26 -18 0 -36M162 86q36 -26 0 -52"/>
      ${T(250, 60, 'こわい', 'tx')}${T(250, 84, 'さむい', 'tx')}${T(250, 108, 'すばらしい', 'tx')}
      <rect class="ln" x="206" y="92" width="88" height="24" rx="12" style="stroke:${C.muscle}"/>
      ${T(160, 172, 'おいのりの こえに みのけが よだつ', 'tx-s')}`,
  };

  F['gbw-survey'] = {
    alt: 'ぶんかちょうの ちょうさ（2001ねんど、2192にん）。「すばらしさに とりはだが たった」を つかう 22.8％、「おそろしさに」を つかう 46.8％、どちらも つかう 17.8％、どちらも つかわない 11.7％。こうねんそうは 「すばらしさに」が すくない',
    box: '0 0 320 200',
    svg: `
      ${[['すばらしさに', 22.8, 'orange'], ['おそろしさに', 46.8, 'blue'], ['どちらも', 17.8, 'green'], ['つかわない', 11.7, 'gray']].map(([w, v, c], i) => `
        ${T(100, 36 + i * 36, w, 'tx', 'end')}
        <rect class="${c}" x="110" y="${22 + i * 36}" width="${v * 3.4}" height="20" rx="4"/><rect class="ln thin" x="110" y="${22 + i * 36}" width="${v * 3.4}" height="20" rx="4"/>
        ${T(116 + v * 3.4, 37 + i * 36, v + '%', 'tx-s', 'start')}`).join('')}
      ${T(160, 178, 'ぶんかちょう 2001ねんど', 'tx-s')}
      ${T(160, 194, 'としうえの ひとほど 「すばらしさに」が すくない', 'tx-s')}`,
  };

  F['gbw-dict'] = {
    alt: 'じしょも かわった。「めいえんそうに とりはだが たつ」のように、ふかい かんどうの いみも のせる じしょが ふえた',
    box: '0 0 320 180',
    svg: `
      ${[['#c9634e', 30], ['#6a98bd', 76], ['#2e8a63', 122]].map(([c, x]) => `<rect x="${x}" y="40" width="36" height="100" rx="3" style="fill:${c}"/><rect class="ln thin" x="${x}" y="40" width="36" height="100" rx="3"/>`).join('')}
      ${T(94, 164, 'こくごじてん', 'tx-s')}
            <circle cx="252" cy="60" r="10" class="coal"/><path class="ln" d="M262 60V20l20 6"/>
      ${T(240, 130, 'めいえんそうに', 'tx')}${T(240, 150, 'とりはだが たつ', 'tx')}`,
  };

  F['gbw-world'] = {
    alt: 'せかいの よびな。えいごと ドイツごは ガチョウ、フランスごと スペインごは めんどり、ちゅうごくごと かんこくごは ニワトリの かわに たとえる',
    box: '0 0 320 200',
    svg: `
      ${card(8, 10, 96, 150)}${card(112, 10, 96, 150)}${card(216, 10, 96, 150)}
      ${goose(58, 80, 0.8)}${hen(160, 76, 1)}${hen(266, 76, 1, '#e0a060')}
      ${T(56, 120, 'ガチョウ', 'tx')}${T(160, 120, 'めんどり', 'tx')}${T(264, 120, 'ニワトリ', 'tx')}
      ${T(56, 140, 'えいご', 'tx-s')}${T(56, 154, 'ドイツご', 'tx-s')}${T(160, 140, 'フランスご', 'tx-s')}${T(160, 154, 'スペインご', 'tx-s')}${T(264, 140, 'ちゅうごくご', 'tx-s')}${T(264, 154, 'かんこくご', 'tx-s')}
      ${T(160, 188, 'どこでも とりの かわに たとえる', 'tx')}`,
  };

  F['gbw-plucked'] = {
    alt: 'はねを むしった とりの かわには、はねが ぬけた あとが ぶつぶつに のこる。せかいの ことばも この かわに たとえて いる',
    box: '0 0 320 180',
    svg: `
      ${skinPatch(20, 30, 160, 110)}
      ${[[210, 40, 20], [236, 60, -10], [262, 44, 30], [226, 96, 60], [270, 100, -30]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0q6 -18 0 -36q-6 18 0 36Z" class="white"/><path class="ln thin" d="M0 0q6 -18 0 -36q-6 18 0 36ZM0 0v-34"/></g>`).join('')}
      ${T(100, 166, 'はねの ぬけた あと', 'tx')}${T(250, 140, 'ぬけた はね', 'tx-s')}`,
  };

  F['gbw-english'] = {
    alt: 'えいごの よびなの うつりかわり。15せいき はじめ ヘンフレッシュ（めんどりの にく）、1761ねん グーススキン、1803ねん グースフレッシュ、1859ねん グースバンプス（じしょに よって 1933ねんとも）',
    box: '0 0 320 200',
    svg: `
      <path class="ln thin s-soft" d="M96 20V184"/>
      ${[['15せいき', 'ヘンフレッシュ', 'めんどり', 'yellow'], ['1761', 'グーススキン', 'ガチョウ', 'blue'], ['1803', 'グースフレッシュ', 'ガチョウ', 'blue'], ['1859', 'グースバンプス', '1933ねんとする じしょも', 'green']].map(([y, w, b, c], i) => `
        ${T(84, 36 + i * 44, y, 'tx-s', 'end')}
        <circle class="${c}" cx="96" cy="${31 + i * 44}" r="7"/><circle class="ln thin" cx="96" cy="${31 + i * 44}" r="7"/>
        ${T(112, 30 + i * 44, w, 'tx', 'start')}${T(112, 46 + i * 44, b, 'tx-s', 'start')}`).join('')}`,
  };

  F['gbw-horror'] = {
    alt: 'えいごの ホラー（きょうふ）は、ラテンごの ホレーレ（けが さかだつ・みぶるいする）から。いがくの ことば ホリピレーション（とりはだ）も ホレーレと ピルス（け）を あわせた ことば',
    box: '0 0 320 190',
    svg: `
      ${card(100, 12, 120, 46)}${T(160, 34, 'ホレーレ', 'tx-b')}${T(160, 50, 'けが さかだつ', 'tx-s')}
      ${A('M140 62L90 100')}${A('M180 62L230 100')}
      ${card(14, 106, 140, 56)}${T(84, 130, 'ホラー', 'tx-b')}${T(84, 150, 'きょうふ', 'tx-s')}
      ${card(166, 106, 140, 56)}${T(236, 130, 'ホリピレーション', 'tx')}${T(236, 150, 'とりはだ', 'tx-s')}
      ${T(160, 182, 'ホリピレーション ＝ ホレーレ ＋ ピルス（け）', 'tx-s')}`,
  };

  F['gbw-look'] = {
    alt: 'みてみよう。ほんや テレビで 「とりはだが たった」が でて きたら、さむさ・こわさ・かんどうの どれか、まえに よそうしてから たしかめる',
    box: '0 0 320 180',
    svg: `
      <rect x="20" y="30" width="120" height="90" rx="6" class="white"/><rect class="ln thin" x="20" y="30" width="120" height="90" rx="6"/>
      ${T(80, 70, '「とりはだが', 'tx')}${T(80, 92, 'たった」', 'tx')}
      ${A('M150 76H176')}
      ${[['さむさ', 'blue'], ['こわさ', 'purple'], ['かんどう', 'orange']].map(([w, c], i) => `<circle class="${c}" cx="198" cy="${44 + i * 32}" r="9"/><circle class="ln thin" cx="198" cy="${44 + i * 32}" r="9"/>${T(214, 49 + i * 32, w, 'tx', 'start')}`).join('')}
      ${T(160, 160, 'どれかな？ よそうしてから よむ', 'tx')}`,
  };

  // ================= とりの かわ：いちばん うえ =================
  F['goosebumps-chicken-skin'] = {
    alt: 'とりにくの かわの ぶつぶつを ルーペで みると、まんなかに はねが はえて いた あなが ある',
    box: '0 0 320 190',
    svg: `
      ${leg(90, 90, 1.3)}
      <circle cx="236" cy="84" r="60" style="fill:${CH}"/>
      ${[[210, 60], [250, 56], [226, 96], [266, 100], [200, 110]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="11" style="fill:${CHD}"/><circle cx="${a}" cy="${b}" r="4" style="fill:#a8865e"/>`).join('')}
      <circle class="ln" cx="236" cy="84" r="60"/>
      <path class="ln thin dash" d="M120 70L178 70"/>
      ${T(236, 166, 'はねの あった あな', 'tx')}`,
  };

  F['gbc-follicle'] = {
    alt: 'はねを ぬく まえと あと。はねの ねもとは うほうと いう ふくろに はいって いる。はねを ぬくと うほうは からっぽで くちが あいた まま のこる',
    box: '0 0 320 190',
    svg: `
      ${[0, 1].map(k => { const x = 20 + k * 160; return `
        <rect x="${x}" y="70" width="120" height="90" style="fill:${CH}"/><path class="ln thin" d="M${x} 70h${k ? 40 : 120}${k ? 'q8 0 10 8q4 16 10 16q6 0 10 -16q2 -8 10 -8h40' : ''}"/>
        <path d="M${x + 60} ${k ? 94 : 74}L${x + 56} 140" style="stroke:${CHD};stroke-width:16;stroke-linecap:round"/>
        ${k ? '' : `<path d="M${x + 60} 132L${x + 72} 20" style="stroke:#8a6446;stroke-width:3"/><path d="M${x + 72} 20q20 30 0 70q-18 -40 0 -70Z" class="white"/><path class="ln thin" d="M${x + 72} 20q20 30 0 70q-18 -40 0 -70Z"/>`}`; }).join('')}
      ${A('M146 110H174')}
      ${T(80, 182, 'はねが ある', 'tx-s')}${T(240, 182, 'からっぽの あな', 'tx-s')}
      ${T(240, 50, 'うほう', 'tx')}`,
  };

  F['gbc-fresh'] = {
    alt: 'とりにくの しんせんさ。あたらしい とりにくは けあなが もりあがって いる。あたらしく なくなると もりあがりが なくなり、かわの ひょうめんが つるつるに なる',
    box: '0 0 320 180',
    svg: `
      ${card(8, 20, 148, 120)}${card(164, 20, 148, 120)}
      <path d="M20 90H40Q46 90 48 80Q52 70 56 80Q58 90 64 90H84Q90 90 92 80Q96 70 100 80Q102 90 108 90H128Q134 90 136 80Q140 70 144 80" class="ln" style="fill:none"/>
      <path d="M176 90H300" class="ln"/>${[196, 236, 276].map(x => `<circle cx="${x}" cy="90" r="2" style="fill:#a8865e"/>`).join('')}
      ${T(82, 160, 'あたらしい：もりあがる', 'tx-s')}${T(238, 160, 'ふるい：つるつる', 'tx-s')}`,
  };

  F['gbc-tracts'] = {
    alt: 'とりの はねは、からだじゅうに ちらばって はえて いない。うきと いう おびのような ところに まとまって はえ、ほかは はねが ほとんど ない らくに なって いる',
    box: '0 0 320 200',
    svg: `
      <ellipse cx="160" cy="110" rx="80" ry="64" style="fill:${CH}"/>
      <path d="M160 58V162" style="stroke:#a8865e;stroke-width:22;opacity:.55;stroke-linecap:round"/>
      <path d="M100 74Q120 110 108 160M220 74Q200 110 212 160" style="stroke:#a8865e;stroke-width:16;opacity:.55;fill:none;stroke-linecap:round"/>
      <ellipse class="ln" cx="160" cy="110" rx="80" ry="64"/>
      <circle cx="160" cy="34" r="20" style="fill:${CH}"/><circle class="ln thin" cx="160" cy="34" r="20"/>
      ${T(278, 80, 'うき', 'tx', 'middle')}${T(278, 98, '（はねの おび）', 'tx-s')}
      <path class="ln thin" d="M252 86L222 100"/>
      ${T(44, 120, 'らく', 'tx')}${T(44, 138, '（はね なし）', 'tx-s')}
      <path class="ln thin" d="M70 124L130 120"/>`,
  };

  F['gbc-penguin'] = {
    alt: 'れいがい。ペンギン・ダチョウ・キーウィなどは、はねが からだじゅうに まんべんなく はえて いる。おおくは とばない とり',
    box: '0 0 320 190',
    svg: `
      <g transform="translate(160 100)">
        <ellipse cx="0" cy="0" rx="40" ry="62" class="coal"/><ellipse cx="0" cy="10" rx="28" ry="48" class="white"/>
        <circle cx="0" cy="-58" r="20" class="coal"/><circle cx="-6" cy="-60" r="3" class="white"/><path d="M-20 -56l-12 4l12 2Z" class="orange"/>
        ${Array.from({ length: 24 }, (_, i) => `<circle cx="${-22 + (i % 6) * 9}" cy="${-20 + Math.floor(i / 6) * 16}" r="1.6" style="fill:#a8865e"/>`).join('')}
      </g>
      ${T(160, 184, 'まんべんなく はえる（とばない とり）', 'tx-s')}
      ${T(54, 60, 'ペンギン', 'tx')}${T(266, 60, 'ダチョウや', 'tx-s')}${T(266, 76, 'キーウィも', 'tx-s')}`,
  };

  F['gbc-count'] = {
    alt: 'にくようの ニワトリ（ブロイラー）の はねは へいきんで 8000ぼん いじょう。うきは ひふの 75％ いじょうを おおう',
    box: '0 0 320 180',
    svg: `
      ${hen(80, 100, 2, '#fffdf8')}
      ${T(80, 166, 'ブロイラー', 'tx-s')}
      ${T(230, 64, '8000ぼん いじょう', 'tx-b')}
      <circle cx="230" cy="116" r="34" style="fill:${CH}"/>
      <path d="M230 116L230 82A34 34 0 1 1 196 116Z" style="fill:#a8865e;opacity:.6"/>
      <circle class="ln thin" cx="230" cy="116" r="34"/>
      ${T(230, 168, 'うきは ひふの 4ぶんの3 いじょう', 'tx-s')}`,
  };

  F['gbc-muscles'] = {
    alt: 'とりの はねの きんにく。1つの うほうから まわりの 4つの うほうへ 2ほんずつ のびて、はねを たてたり ねかせたり する',
    box: '0 0 320 200',
    svg: `
      <rect x="20" y="20" width="280" height="150" rx="12" style="fill:${CH}"/>
      ${[[160, 95], [90, 50], [230, 50], [90, 140], [230, 140]].map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="${i ? 13 : 15}" style="fill:${CHD}"/><circle class="ln thin" cx="${a}" cy="${b}" r="${i ? 13 : 15}"/><circle cx="${a}" cy="${b}" r="4" style="fill:#8a6446"/>`).join('')}
      ${[[90, 50], [230, 50], [90, 140], [230, 140]].map(([a, b]) => { const dx = a - 160, dy = b - 95, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, px = -uy * 4, py = ux * 4; return [1, -1].map(sg => `<path d="M${160 + ux * 16 + px * sg} ${95 + uy * 16 + py * sg}L${a - ux * 14 + px * sg} ${b - uy * 14 + py * sg}" style="stroke:${C.muscle};stroke-width:3.4;stroke-linecap:round"/>`).join(''); }).join('')}
      ${T(160, 190, '1つの うほうから まわりの 4つへ', 'tx-s')}`,
  };

  F['gbc-compare'] = {
    alt: 'ひとと とりの くらべ。ひとの りつもうきんは けあなと ひふの あさい ところを つなぐ 1ぽんの きんにく。とりの はねの きんにくは うほうどうしを あみのように つなぐ。さむい ひの とりは はねを たてて まるく ふくらむ',
    box: '0 0 320 200',
    svg: `
      ${card(8, 10, 148, 140)}${card(164, 10, 148, 140)}
      <g transform="translate(14 20) scale(0.88)">${G.skin(0, 0, true, false)}</g>
      ${T(82, 172, 'ひと：1ぽんの きんにく', 'tx-s')}
      ${G.sparrow(238, 80, 1.4, true)}
      ${T(238, 172, 'とり：まるく ふくらむ', 'tx-s')}
      ${T(160, 194, 'とりは はねどうしを あみで つなぐ', 'tx-s')}`,
  };

  F['gbc-scald'] = {
    alt: 'はねを ぬく ときの おゆ。わかい とりは やく52〜54ど で30〜75びょう、そとがわの かわが のこる。としを とった とりは やく60ど で そとがわの うすい かわが とれる。アヒルと ガチョウは やく71〜77ど で1〜2ふん',
    box: '0 0 320 196',
    svg: `
      ${[['わかい とり', 'やく 52〜54ど', 'pale'], ['としを とった とり', 'やく 60ど', 'yellow'], ['アヒル・ガチョウ', 'やく 71〜77ど', 'orange']].map(([a, b, c], i) => `
        ${card(8, 8 + i * 62, 304, 54)}
        <rect x="20" y="${18 + i * 62}" width="34" height="34" rx="4" class="${c}"/><rect class="ln thin" x="20" y="${18 + i * 62}" width="34" height="34" rx="4"/>
        <path class="ln thin" d="M28 ${26 + i * 62}q4 -6 0 -10M38 ${26 + i * 62}q4 -6 0 -10M48 ${26 + i * 62}q4 -6 0 -10"/>
        ${T(66, 34 + i * 62, a, 'tx', 'start')}${T(300, 46 + i * 62, b, 'tx', 'end')}`).join('')}`,
  };

  F['gbc-scald-skin'] = {
    alt: 'おゆの おんどと かわ。ひくい おんどでは そとがわの かわが のこる。たかい おんどでは いちばん そとがわの うすい そう（クチクラ）と きいろい そうが とれる',
    box: '0 0 320 186',
    svg: `
      ${[0, 1].map(k => { const x = 20 + k * 160; return `
        <rect x="${x}" y="80" width="120" height="50" style="fill:${CH}"/>
        ${k ? '' : `<rect x="${x}" y="68" width="120" height="12" class="yellow"/>`}
        <rect class="ln thin" x="${x}" y="${k ? 80 : 68}" width="120" height="${k ? 50 : 62}"/>`; }).join('')}
      ${T(80, 56, 'そとがわの そう', 'tx-s')}${T(80, 154, 'ひくい おんど：のこる', 'tx-s')}
      ${T(240, 154, 'たかい おんど：とれる', 'tx-s')}
      ${A('M146 100H174')}`,
  };

  F['gbc-color'] = {
    alt: '57どで120びょうと 60どで60びょうの くらべ。ひくい おんどでは かわが いたまず、そとがわの そうが のこる。たかい おんどでは うほうが よく ゆるみ、むねの かわは すこし しろっぽく きいろみが へる',
    box: '0 0 320 186',
    svg: `
      ${card(8, 10, 148, 140)}${card(164, 10, 148, 140)}
      ${T(82, 34, '57ど 120びょう', 'tx')}${T(238, 34, '60ど 60びょう', 'tx')}
      <rect x="32" y="54" width="100" height="56" rx="10" style="fill:#ecc98f"/><rect class="ln thin" x="32" y="54" width="100" height="56" rx="10"/>
      <rect x="188" y="54" width="100" height="56" rx="10" style="fill:#f6ead6"/><rect class="ln thin" x="188" y="54" width="100" height="56" rx="10"/>
      ${T(82, 134, 'きいろみが のこる', 'tx-s')}${T(238, 134, 'すこし しろっぽい', 'tx-s')}
      ${T(160, 176, 'たかい おんどほど はねは ぬけやすい', 'tx-s')}`,
  };

  F['gbc-look'] = {
    alt: 'みてみよう。スーパーで かわつきの てばさきや ももにくを パックの うえから みる。ぶつぶつの おおい ところと すくない ところが あるか。じぶんの うでの とりはだと くらべる。なまの にくには さわらない',
    box: '0 0 320 196',
    svg: `
      <rect x="14" y="40" width="160" height="110" rx="10" class="white"/>
      ${leg(94, 90, 0.9)}
      <rect x="14" y="40" width="160" height="110" rx="10" class="glass" style="opacity:.4"/><rect class="ln thin" x="14" y="40" width="160" height="110" rx="10"/>
      <circle cx="104" cy="74" r="28" class="ln" style="stroke:${C.blue}"/>
      ${G.arm(196, 80, 114, 36)}${G.bumps([[212, 92], [230, 102], [248, 92], [266, 102], [284, 92]])}
      ${T(94, 170, 'パックの うえから', 'tx-s')}${T(252, 140, 'じぶんの うで', 'tx-s')}
      ${ng(30, 30, 10)}${T(46, 34, 'なまの にくに さわらない', 'tx-s', 'start')}
      ${T(160, 190, 'ぶつぶつの おおい ところは？', 'tx')}`,
  };
})();
