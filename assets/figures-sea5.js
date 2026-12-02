// うみ (5): words — うみ＝おおみ?, lakes called うみ (近江・遠江), わた・わたつみ, the kanji 海 and 洋, 潮と汐, sea and ocean.
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const SEA = '#9cc3d8', DEEP = '#4f7fa6', SKY = '#eaf2f6', LAKE = '#b9d7e6', LAND = '#d9cfa8';
  const rect = (x, y, w, h, fill, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="fill:${fill}"/>`;
  const frame = (x, y, w, h, rx = 0) => `<rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="fill:none"/>`;
  const wave = (x1, x2, y, c = '#5f8fae') => { let d = `M${x1} ${y}`; for (let x = x1; x < x2; x += 20) d += `q5 -4 10 0t10 0`; return `<path d="${d}" style="fill:none;stroke:${c};stroke-width:1.2"/>`; };
  const card = (x, y, w, h, big, small, fill = '#fffdf8', bc = 'tx-b') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:none"/>${T(x + w / 2, y + h / 2 + (small ? -2 : 4), big, bc)}${small ? T(x + w / 2, y + h - 10, small, 'tx-s') : ''}`;
  const salt = (x, y, s = 4) => `<rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" transform="rotate(20 ${x} ${y})" style="fill:#ffffff;stroke:#77736a;stroke-width:.9"/>`;
  const scroll = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="pale"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" style="fill:none"/><rect x="${x - 6}" y="${y - 4}" width="6" height="${h + 8}" rx="3" class="brown"/><rect x="${x + w}" y="${y - 4}" width="6" height="${h + 8}" rx="3" class="brown"/>`;
  // simple Japan outline pieces for the map figures (not to scale)
  const sun = (x, y, r = 10) => `<circle class="yellow" cx="${x}" cy="${y}" r="${r}"/>`;
  const kid = (x, y, s = 1, cls = 'blue') => `<g transform="translate(${x} ${y}) scale(${s})">
    <circle class="brown" cx="0" cy="-30" r="8"/><circle class="ln thin" cx="0" cy="-30" r="8"/>
    <path class="${cls}" d="M-8 -21h16l2 18h-20Z"/><path class="ln thin" d="M-8 -21h16l2 18h-20Z"/></g>`;

  // ================= いちばん上 =================
  F['sea-words'] = {
    alt: 'うみ、かい、よう、しお。うみを あらわす いろいろな ことば',
    svg: `
      ${rect(0, 0, 320, 70, SKY)}${rect(0, 70, 320, 80, SEA)}${wave(0, 320, 72)}
      ${card(16, 92, 66, 46, 'うみ', '')}${card(92, 92, 66, 46, '海', 'かい')}${card(168, 92, 66, 46, '洋', 'よう')}${card(244, 92, 66, 46, '潮', 'しお')}
      ${sun(280, 34, 12)}`,
    box: '0 0 320 150',
  };

  // ================= おおみ → うみ =================
  F['sword-oomi'] = {
    alt: '「うみ」は「おおみ（おおきな みず）」が つまった ことば、と いう せつが ある。たしかな ことは わかって いない',
    svg: `
      ${card(20, 40, 110, 60, 'おおみ', 'おおきな みず')}
      ${A('M140 70h40')}${T(160, 58, 'つまる？', 'tx-s')}
      ${card(190, 40, 110, 60, 'うみ', '')}
      ${T(160, 130, 'せつの ひとつ（たしかでは ない）', 'tx-s')}`,
    box: '0 0 320 142',
  };

  // ================= こじきの「宇美」 =================
  F['sword-kojiki'] = {
    alt: '712ねんの こじきの うたには、うみを「宇美」と かいた れいが ある。「う」と「み」の おとの かんじを かりて いる',
    svg: `
      ${scroll(70, 30, 180, 100)}
      ${T(160, 70, '伊勢の', 'tx-b')}${T(160, 104, '宇美', 'tx-b')}
      <path d="M140 112h12M168 112h12" class="ln thin"/>${T(146, 128, 'う', 'tx-s')}${T(174, 128, 'み', 'tx-s')}
      ${T(160, 158, '712ねん こじき', 'tx-s')}`,
    box: '0 0 320 170',
  };

  // ================= みずうみも うみ =================
  F['sword-lake'] = {
    alt: '「うみ」には おおきな ぬまや みずうみと いう いみも あり、とくに びわこを さす ことが おおい',
    svg: `
      ${rect(0, 0, 320, 160, LAND)}
      <path d="M150 20c20 10 30 40 24 70s-4 50-24 56c-20-10-14-40-16-70s0-46 16-56Z" style="fill:${LAKE}"/>
      <path class="ln thin" d="M150 20c20 10 30 40 24 70s-4 50-24 56c-20-10-14-40-16-70s0-46 16-56Z"/>
      ${T(230, 80, 'びわこ', 'tx', 'start')}${T(230, 100, '＝ うみ', 'tx-s', 'start')}
      ${T(70, 80, 'しょっぱく', 'tx-s')}${T(70, 96, 'ない', 'tx-s')}`,
    box: '0 0 320 160',
  };

  // ================= おうみと とおとうみ =================
  F['sword-omi'] = {
    alt: 'みやこに ちかい あわうみ（びわこ）が「おうみ」、みやこから とおい あわうみ（はまなこ）が「とおとうみ」。むかしの くにの なまえに なった',
    svg: `
      ${rect(0, 0, 320, 170, LAND)}
      <path d="M0 150q80-16 160-4t160-10V170H0Z" style="fill:${SEA}"/>
      <circle cx="40" cy="70" r="8" class="red"/><circle class="ln thin" cx="40" cy="70" r="8"/>${T(40, 98, 'みやこ', 'tx-s')}
      <path d="M100 40c10 6 14 22 10 38s-4 22-12 24c-8-6-6-20-8-36s2-22 10-26Z" style="fill:${LAKE}"/><path class="ln thin" d="M100 40c10 6 14 22 10 38s-4 22-12 24c-8-6-6-20-8-36s2-22 10-26Z"/>
      <path d="M250 112c12 0 18 10 14 20s-18 10-24 2s0-22 10-22Z" style="fill:${LAKE}"/><path class="ln thin" d="M250 112c12 0 18 10 14 20s-18 10-24 2s0-22 10-22Z"/>
      ${T(100, 24, 'ちかい あわうみ', 'tx-s')}${T(100, 124, 'おうみ', 'tx')}
      ${T(250, 96, 'とおい あわうみ', 'tx-s')}${T(250, 164, 'とおとうみ', 'tx-w')}
      <path d="M48 70h40" class="ln thin" style="stroke-dasharray:3 3"/><path d="M48 74Q150 110 236 122" class="ln thin" style="fill:none;stroke-dasharray:3 3"/>`,
    box: '0 0 320 172',
  };

  // ================= あわい うみ と しょっぱい うみ =================
  F['sword-awaumi'] = {
    alt: 'しょっぱい ほんとうの うみに たいして、しょっぱく ない みずうみを「あわい うみ（あわうみ）」と いいわけて いた',
    svg: `
      ${rect(20, 30, 130, 90, LAKE, 8)}${frame(20, 30, 130, 90, 8)}
      ${rect(170, 30, 130, 90, SEA, 8)}${frame(170, 30, 130, 90, 8)}
      ${[[200, 60], [230, 80], [260, 56], [214, 100], [270, 96]].map(([x, y]) => salt(x, y, 6)).join('')}
      ${T(85, 80, 'あわうみ', 'tx-b')}${T(235, 80, 'うみ', 'tx-b')}
      ${T(85, 142, 'しょっぱく ない', 'tx-s')}${T(235, 142, 'しょっぱい', 'tx-s')}`,
    box: '0 0 320 154',
  };

  // ================= わた =================
  F['sword-wata'] = {
    alt: 'うみには「わた（のちに わだ）」と いう ふるい よびなも あり、720ねんの にほんしょきに「海（わた）」の れいが ある',
    svg: `
      ${scroll(70, 30, 180, 90)}
      ${T(160, 82, '海', 'tx-b')}${T(196, 82, '（わた）', 'tx-s')}
      ${T(160, 150, '720ねん にほんしょき', 'tx-s')}`,
    box: '0 0 320 162',
  };

  // ================= わたつみ =================
  F['sword-watatsumi'] = {
    alt: '「わたつみ」の「つ」は「の」と いう いみ。わた（うみ）の かみ、つまり うみを おさめる かみの こと。そこから うみ そのものの いみにも なった',
    svg: `
      ${rect(0, 60, 320, 100, SEA)}${wave(0, 320, 62)}
      ${card(20, 6, 80, 50, 'わた', 'うみ')}${card(120, 6, 60, 50, 'つ', 'の')}${card(200, 6, 100, 50, 'み', 'かみ')}
      <g transform="translate(160 130)"><circle cx="0" cy="-22" r="12" class="pale"/><circle class="ln thin" cx="0" cy="-22" r="12"/><path d="M-16 -8h32l6 30h-44Z" class="white"/><path class="ln thin" d="M-16 -8h32l6 30h-44Z"/><path class="ln" d="M24 -30v52M18 -30l6-8 6 8"/></g>
      ${T(60, 140, 'うみの かみ', 'tx-w')}`,
    box: '0 0 320 166',
  };

  // ================= かんじ「海」 =================
  F['sword-kanji'] = {
    alt: '「海」は、みずを あらわす さんずいと、おとを あらわす「毎（まい）」を くみあわせた じ',
    svg: `
      ${card(20, 30, 80, 80, '氵', 'みず')}${T(116, 76, '＋', 'tx-b')}${card(132, 30, 80, 80, '毎', 'おと「まい」')}${T(228, 76, '＝', 'tx-b')}${card(244, 30, 64, 80, '海', '')}`,
    box: '0 0 320 128',
  };

  // ================= せつもんかいじ =================
  F['sword-setsumon'] = {
    alt: 'ちゅうごくの ふるい じてん せつもんかいじは「海」を「てんの いけで、たくさんの かわを うけいれる もの」と せつめいした',
    svg: `
      ${rect(0, 0, 320, 170, '#f3ead0')}
      <path d="M90 170c20-40 120-40 140 0Z" style="fill:${SEA}"/>
      ${[40, 100, 160, 220, 280].map((x, i) => `<path d="M${x} 10C${x} 60 ${120 + i * 20} 100 ${130 + i * 15} 140" style="fill:none;stroke:#6a98bd;stroke-width:3;stroke-linecap:round"/>`).join('')}
      ${T(160, 192, 'たくさんの かわを うけいれる', 'tx-s')}`,
    box: '0 0 320 202',
  };

  // ================= よう =================
  F['sword-yo'] = {
    alt: '「洋」は さんずいと おとの「羊（よう）」で、ひろいと いう いみ。にほんごでは ひろく おおきい うみ、そこから がいこく（とくに せいよう）の いみにも なった。ようふくの「よう」',
    svg: `
      ${card(16, 20, 64, 64, '洋', '')}${A('M88 52h16')}
      ${card(112, 20, 88, 64, 'ひろい うみ', '')}${A('M206 52h16')}
      ${card(228, 20, 80, 64, 'がいこく', '')}
      <g transform="translate(268 140)"><path d="M-22 -30h44l6 14-10 4v32h-36v-32l-10-4Z" class="blue"/><path class="ln thin" d="M-22 -30h44l6 14-10 4v32h-36v-32l-10-4Z"/><path class="ln thin" d="M0 -30v50"/></g>
      ${T(170, 140, 'ようふくの「よう」', 'tx-s')}`,
    box: '0 0 320 176',
  };

  // ================= たいよう・うみ・かいよう =================
  F['sword-ocean-sea'] = {
    alt: 'たいようは おおきい うみ。たいへいよう・たいせいよう・インドようが さんたいよう。たいようを さらに こまかく わけて、りくに かこまれた ところを「うみ（かい）」と よぶ。にほんかい など',
    svg: `
      ${rect(0, 0, 320, 170, DEEP)}
      <path d="M40 20c40 10 60 40 50 80s-30 50-40 60" style="fill:none"/>
      <path d="M190 10c30 20 40 60 24 90s-50 40-60 70H320V0H200Z" style="fill:${LAND}"/>
      <path d="M210 66h40v10h-40Z" style="fill:${SEA}"/><ellipse cx="268" cy="72" rx="34" ry="28" style="fill:${SEA}"/><ellipse class="ln thin" cx="268" cy="72" rx="34" ry="28"/>
      ${T(70, 90, 'たいよう', 'tx-w')}${T(70, 110, '（ひろい）', 'tx-w')}
      ${T(268, 77, 'うみ', 'tx-k')}
      ${T(262, 150, 'りく', 'tx-k')}`,
    box: '0 0 320 170',
  };

  // ================= たいへいよう =================
  F['sword-pacific'] = {
    alt: 'マゼランは 1520〜1521ねんに みなみの たいへいようを よこぎった とき、おだやかな こうかいだったので「へいわな うみ」と なづけた。ちゅうごくで「ねいかい」、のちに「たいへいかい」、めいじの ころに「たいへいよう」として さだまった',
    svg: `
      ${rect(0, 0, 320, 110, SKY)}${rect(0, 60, 320, 50, SEA)}
      <path d="M0 62q20-2 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" style="fill:none;stroke:#5f8fae;stroke-width:1"/>
      <g transform="translate(160 58)"><path class="brown" d="M-30 0h60l-8 12h-44Z"/><path class="ln" d="M0 0v-40"/><path class="white" d="M2 -38h22v30h-22Z"/><path class="ln thin" d="M2 -38h22v30h-22Z"/></g>
      ${T(160, 100, 'おだやか → へいわな うみ', 'tx-w')}
      ${card(14, 124, 90, 36, 'ねいかい', '', '#fffdf8', 'tx')}${A('M108 142h8')}${card(120, 124, 90, 36, 'たいへいかい', '', '#fffdf8', 'tx')}${A('M214 142h8')}${card(226, 124, 84, 36, 'たいへいよう', '', '#fffdf8', 'tx')}`,
    box: '0 0 320 166',
  };

  // ================= ちょうせき =================
  F['sword-chouseki'] = {
    alt: 'かんじの「潮」は あさの しお、「汐」は ゆうがたの しお。ちょうせきは、さんずいに あさと ゆうと かくように、1にち 2かい しおが みちひき する こと',
    svg: `
      ${card(20, 20, 130, 90, '潮', '')}${card(170, 20, 130, 90, '汐', '')}
      <circle cx="40" cy="40" r="10" class="yellow"/>
      <circle cx="190" cy="40" r="10" class="orange"/>
      ${T(85, 132, 'あさの しお', 'tx-s')}${T(235, 132, 'ゆうがたの しお', 'tx-s')}
      ${T(160, 160, 'さんずい＋あさ、さんずい＋ゆう', 'tx-s')}`,
    box: '0 0 320 170',
  };

  // ================= sea =================
  F['sword-sea'] = {
    alt: 'えいごの シーは、ふるい えいごの「みずが ひろがる ところ・うみ・みずうみ・いけ」から。その まえの ゆらいは わかって いない',
    svg: `
      ${card(20, 30, 80, 60, 'sea', 'シー')}
      ${A('M108 60h20')}
      ${card(136, 30, 90, 60, 'sǣ', 'ふるい えいご')}
      ${A('M234 60h20')}
      ${card(262, 30, 46, 60, '？', '')}
      ${T(160, 120, 'うみ・みずうみ・いけ も「sǣ」', 'tx-s')}`,
    box: '0 0 320 134',
  };

  // ================= オーケアノス =================
  F['sword-okeanos'] = {
    alt: 'えいごの オーシャンは ギリシャごの オーケアノスから。ギリシャしんわの オーケアノスは、ちきゅうを とりまく おおきな かわを おさめる かみ',
    svg: `
      <circle cx="160" cy="84" r="72" style="fill:${SEA}"/><circle cx="160" cy="84" r="52" style="fill:${LAND}"/>
      <circle class="ln thin" cx="160" cy="84" r="72"/><circle class="ln thin" cx="160" cy="84" r="52"/>
      ${A('M226 50a72 72 0 0 1 4 30')}
      ${T(160, 80, 'しられた', 'tx-s')}${T(160, 96, 'りく', 'tx-s')}
      ${T(160, 176, 'まわりを ながれる おおきな かわ', 'tx-s')}
      ${T(276, 28, 'オーケアノス', 'tx-s')}`,
    box: '0 0 320 186',
  };

  // ================= みてみよう：〜かい と 〜よう =================
  F['sword-look'] = {
    alt: 'みてみよう。ちずや ちきゅうぎで、なまえの おわりが「〜かい」の ところと「〜よう」の ところを さがして、どちらが ひろいか くらべる',
    svg: `
      ${rect(14, 14, 292, 150, DEEP, 8)}
      <path d="M180 14c20 30 20 70 0 100s-10 50 10 50H306V14Z" style="fill:${LAND}"/>
      <path d="M190 80h40v10h-40Z" style="fill:${SEA}"/><ellipse cx="252" cy="86" rx="32" ry="26" style="fill:${SEA}"/>
      ${frame(14, 14, 292, 150, 8)}
      <circle cx="80" cy="90" r="30" style="fill:none;stroke:#fff;stroke-width:2"/><circle cx="252" cy="86" r="20" style="fill:none;stroke:#c9634e;stroke-width:2"/>
      ${T(80, 94, '〜よう', 'tx-w')}${T(252, 90, '〜かい', 'tx-k')}
      ${T(160, 188, 'どっちが ひろいかな？', 'tx')}`,
    box: '0 0 320 198',
  };

  // ================= みてみよう：びわこと はまなこ =================
  F['sword-look-map'] = {
    alt: 'みてみよう。にほん ちずで びわこと はまなこを さがし、みやこ（きょうと）から ちかいのは どちらか、ものさしで はかって たしかめる',
    svg: `
      ${rect(14, 14, 292, 140, '#f3ead0', 8)}${frame(14, 14, 292, 140, 8)}
      <circle cx="60" cy="80" r="7" class="red"/><circle class="ln thin" cx="60" cy="80" r="7"/>${T(60, 104, 'きょうと', 'tx-s')}
      <path d="M100 50c8 4 12 18 8 30s-4 18-10 20c-6-4-4-16-6-28s2-18 8-22Z" style="fill:${LAKE}"/><path class="ln thin" d="M100 50c8 4 12 18 8 30s-4 18-10 20c-6-4-4-16-6-28s2-18 8-22Z"/>
      <path d="M244 104c10 0 14 8 10 16s-14 8-18 2s0-18 8-18Z" style="fill:${LAKE}"/><path class="ln thin" d="M244 104c10 0 14 8 10 16s-14 8-18 2s0-18 8-18Z"/>
      ${T(100, 40, 'びわこ', 'tx-s')}${T(244, 96, 'はまなこ', 'tx-s')}
      <rect x="40" y="128" width="230" height="14" rx="2" class="yellow" transform="rotate(0)"/><rect class="ln thin" x="40" y="128" width="230" height="14" rx="2" style="fill:none"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<path class="ln thin" d="M${48 + i * 20} 128v6"/>`).join('')}
      ${T(160, 176, 'どっちが ちかいかな？', 'tx')}`,
    box: '0 0 320 186',
  };
})();
