// クモ（きほん）: こんちゅうでは ない、からだ 2つ・あし 8ほん・しょっかくの かわりに しょくし、め 8こ、こうがいしょうか、しょはい、えきの ちからで あしを のばす、だっぴ、しゅるいの かず、どく、ごかい。
// 1まいに ひとつの こと。figures-spider.js の window.AHA_SPIDER を つかう。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const S = window.AHA_SPIDER;
  const BODY = '#e5b844', HEAD = '#7a6a52', LEG = '#4a4840', ANT = '#b0835a';
  const card = (x, y, w, h, c = 'white') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  const ok = (x, y, r = 11) => `<circle class="green" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2} ${y}l${r / 3} ${r / 3} ${r / 2}-${r / 2}"/>`;
  const ng = (x, y, r = 11) => `<circle class="red" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2.4} ${y - r / 2.4}l${r / 1.2} ${r / 1.2}M${x + r / 2.4} ${y - r / 2.4}l-${r / 1.2} ${r / 1.2}"/>`;
  // うえから みた アリ（あたまが うえ）。からだ 3つ、あし 6ぽん、しょっかく
  const ant = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-4 -30q-8 -12 -14 -14M4 -30q8 -12 14 -14" style="fill:none;stroke:${LEG};stroke-width:1.8;stroke-linecap:round"/>
      <path d="M-4 -6q-16 -8 -22 -16M-4 -2q-18 0 -26 4M-4 2q-14 8 -20 18M4 -6q16 -8 22 -16M4 -2q18 0 26 4M4 2q14 8 20 18" style="fill:none;stroke:${LEG};stroke-width:2;stroke-linecap:round"/>
      <ellipse cx="0" cy="-22" rx="7" ry="7" style="fill:${ANT}"/><ellipse class="ln thin" cx="0" cy="-22" rx="7" ry="7"/>
      <ellipse cx="0" cy="-3" rx="6" ry="10" style="fill:${ANT}"/><ellipse class="ln thin" cx="0" cy="-3" rx="6" ry="10"/>
      <ellipse cx="0" cy="20" rx="9" ry="12" style="fill:${ANT}"/><ellipse class="ln thin" cx="0" cy="20" rx="9" ry="12"/></g>`;
  // まえから みた ハエトリグモの かお（8つの め）
  const jumperFace = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-40 10q-30 6 -44 30M-36 20q-20 14 -26 36M40 10q30 6 44 30M36 20q20 14 26 36" style="fill:none;stroke:${LEG};stroke-width:4;stroke-linecap:round"/>
      <ellipse cx="0" cy="6" rx="46" ry="38" style="fill:${HEAD}"/><ellipse class="ln" cx="0" cy="6" rx="46" ry="38"/>
      <circle class="coal" cx="-14" cy="4" r="12"/><circle class="coal" cx="14" cy="4" r="12"/>
      <circle cx="-17" cy="0" r="3.5" style="fill:#fff"/><circle cx="11" cy="0" r="3.5" style="fill:#fff"/>
      <circle class="coal" cx="-33" cy="0" r="5"/><circle class="coal" cx="33" cy="0" r="5"/>
      <circle class="coal" cx="-26" cy="-22" r="3"/><circle class="coal" cx="26" cy="-22" r="3"/>
      <circle class="coal" cx="-18" cy="-30" r="3.5"/><circle class="coal" cx="18" cy="-30" r="3.5"/>
      <path d="M-10 30q-4 10 -2 16M10 30q4 10 2 16" style="fill:none;stroke:${LEG};stroke-width:5;stroke-linecap:round"/></g>`;

  // ================= いちばん うえ =================
  F['spider-basics'] = {
    alt: 'クモの からだは 2つに わかれ、あしは 8ほん。アリなどの こんちゅうは からだが 3つで あしが 6ぽん',
    box: '0 0 320 200',
    svg: `
      ${S.spiderTop(90, 100, 1.5)}
      ${ant(236, 104, 1.5)}
      ${T(90, 186, 'クモ：2つ・8ほん', 'tx')}${T(236, 186, 'アリ：3つ・6ぽん', 'tx')}`,
  };

  // ================= こんちゅうでは ない =================
  F['sbs-not-insect'] = {
    alt: 'クモは「むし」と よばれるが こんちゅうでは ない。しょっかくの ある ばしょに、ハサミの ような きょうかくが ある',
    box: '0 0 320 190',
    svg: `
      ${card(20, 30, 130, 120, 'pale')}${card(170, 30, 130, 120)}
      ${T(85, 22, 'こんちゅう', 'tx')}${T(235, 22, 'クモ', 'tx')}
      <path d="M78 96q-14 -26 -26 -34M92 96q14 -26 26 -34" style="fill:none;stroke:${LEG};stroke-width:2.2;stroke-linecap:round"/>
      <circle cx="85" cy="106" r="16" style="fill:${ANT}"/><circle class="ln thin" cx="85" cy="106" r="16"/>
      ${T(85, 142, 'しょっかく', 'tx-s')}
      <circle cx="235" cy="106" r="20" style="fill:${HEAD}"/><circle class="ln thin" cx="235" cy="106" r="20"/>
      <path d="M226 88q-6 -14 2 -22l4 6M244 88q6 -14 -2 -22l-4 6" style="fill:#4a4840;stroke:${LEG};stroke-width:3;stroke-linecap:round"/>
      ${T(235, 142, 'きょうかく（ハサミ）', 'tx-s')}
      ${T(160, 178, 'おなじ ばしょに ちがう もの', 'tx-s')}`,
  };

  F['sbs-compare'] = {
    alt: 'くらべると、クモは からだ 2つ・あし 8ほん・しょっかくなし。こんちゅうは からだ 3つ・あし 6ぽん・しょっかくと はねが ある',
    box: '0 0 320 210',
    svg: `
      ${S.spiderTop(80, 92, 1.3)}${ant(240, 96, 1.3)}
      <path class="ln thin s-soft" d="M160 20v170"/>
      ${T(80, 168, 'からだ 2つ', 'tx-s')}${T(80, 184, 'あし 8ほん', 'tx-s')}${T(80, 200, 'しょっかく なし', 'tx-s')}
      ${T(240, 168, 'からだ 3つ', 'tx-s')}${T(240, 184, 'あし 6ぽん', 'tx-s')}${T(240, 200, 'しょっかく あり', 'tx-s')}`,
  };

  F['sbs-body'] = {
    alt: 'クモの からだは、あたまと むねが くっついた とうきょうぶと、ふくぶ。あいだは ほそい ふくへいで つながる',
    box: '0 0 320 200',
    svg: `
      <ellipse cx="110" cy="100" rx="40" ry="34" style="fill:${HEAD}"/><ellipse class="ln" cx="110" cy="100" rx="40" ry="34"/>
      <rect x="148" y="94" width="18" height="12" rx="5" style="fill:${HEAD}"/><rect class="ln thin" x="148" y="94" width="18" height="12" rx="5"/>
      <ellipse cx="216" cy="100" rx="54" ry="44" style="fill:${BODY}"/><ellipse class="ln" cx="216" cy="100" rx="54" ry="44"/>
      ${T(110, 40, 'とうきょうぶ', 'tx')}${T(110, 56, '（あたま＋むね）', 'tx-s')}${A('M110 62v10')}
      ${T(216, 40, 'ふくぶ（おなか）', 'tx')}${A('M216 46v10')}
      ${T(157, 170, 'ふくへい', 'tx')}${A('M157 156v-44')}
      ${T(160, 192, 'くびれは ひとつ', 'tx-s')}`,
  };

  const leg7 = (x0, y0) => {
    const pts = [[0, 0], [18, -6], [34, -10], [70, -40], [90, -34], [128, 4], [158, 20], [182, 32]];
    const P = pts.map(([dx, dy]) => [x0 + dx, y0 + dy]);
    let s = '';
    for (let i = 0; i < 7; i++) s += `<path d="M${P[i].join(' ')}L${P[i + 1].join(' ')}" style="fill:none;stroke:${i === 3 || i === 5 ? '#c9634e' : LEG};stroke-width:6;stroke-linecap:round"/>`;
    P.slice(1, 7).forEach(p => { s += `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" class="white"/><circle class="ln thin" cx="${p[0]}" cy="${p[1]}" r="3.5"/>`; });
    return s;
  };
  F['sbs-legs'] = {
    alt: 'クモの あしは 4ついで 8ほん。1ぽんの あしは 7つの ふしで できて いて、しつせつと せきせつは こんちゅうの あしには ない',
    box: '0 0 320 190',
    svg: `
      <ellipse cx="44" cy="120" rx="28" ry="24" style="fill:${HEAD}"/><ellipse class="ln" cx="44" cy="120" rx="28" ry="24"/>
      ${leg7(66, 112)}
      ${T(170, 40, 'しつせつ', 'tx-s')}${A('M166 46l-4 18')}
      ${T(250, 92, 'せきせつ', 'tx-s')}${A('M244 98l-30 22')}
      ${T(160, 166, '1ぽんの あしに ふしが 7つ', 'tx')}
      ${T(160, 184, 'あかい ところは こんちゅうに ない ふし', 'tx-s')}`,
  };

  F['sbs-palps'] = {
    alt: 'あたまの まえに ある 1ついの しょくしは、あしが かわった もの。さわったり、えものを もったり する。オスでは さきが ふくらむ',
    box: '0 0 320 200',
    svg: `
      ${S.spiderTop(90, 120, 1.3)}
      <path d="M84 84q-6 -14 -14 -18M96 84q6 -14 14 -18" style="fill:none;stroke:#c9634e;stroke-width:3.5;stroke-linecap:round"/>
      ${T(90, 40, 'しょくし', 'tx')}${A('M90 46v14')}
      ${S.spiderTop(236, 120, 1.3)}
      <path d="M230 84q-6 -14 -14 -18M242 84q6 -14 14 -18" style="fill:none;stroke:#c9634e;stroke-width:3.5;stroke-linecap:round"/>
      <circle class="red" cx="215" cy="65" r="6"/><circle class="red" cx="257" cy="65" r="6"/>
      ${T(236, 40, 'オスは さきが まるい', 'tx-s')}
      ${T(90, 192, 'メス', 'tx-s')}${T(236, 192, 'オス', 'tx-s')}`,
  };

  F['sbs-fangs'] = {
    alt: 'きょうかくの さきには するどい きばが あり、くだの ように なった きばの さきから どくが でる',
    box: '0 0 320 190',
    svg: `
      <ellipse cx="160" cy="60" rx="60" ry="34" style="fill:${HEAD}"/><ellipse class="ln" cx="160" cy="60" rx="60" ry="34"/>
      <path d="M134 84q-6 30 6 48M186 84q6 30 -6 48" style="fill:none;stroke:${LEG};stroke-width:14;stroke-linecap:round"/>
      <path d="M140 132q4 20 18 22M180 132q-4 20 -18 22" style="fill:none;stroke:#33322e;stroke-width:5;stroke-linecap:round"/>
      <circle class="green" cx="160" cy="158" r="4"/><circle class="green" cx="166" cy="166" r="3"/>
      ${T(60, 112, 'きょうかく', 'tx-s')}${A('M84 110l40 -4')}
      ${T(260, 150, 'きば', 'tx-s')}${A('M248 150l-66 0')}
      ${T(160, 184, 'きばの さきから どく', 'tx-s')}`,
  };

  // ================= め =================
  F['sbs-eyes'] = {
    alt: 'クモの めは ふつう 8こ（ときに 6こや もっと すくない）の たんがん。こんちゅうの ような ふくがんは ない',
    box: '0 0 320 190',
    svg: `
      <ellipse cx="96" cy="96" rx="56" ry="46" style="fill:${HEAD}"/><ellipse class="ln" cx="96" cy="96" rx="56" ry="46"/>
      ${[[-30, -16], [-12, -22], [12, -22], [30, -16], [-26, 0], [-8, -6], [8, -6], [26, 0]].map(([dx, dy]) => `<circle class="coal" cx="${96 + dx}" cy="${96 + dy}" r="6"/>`).join('')}
      ${T(96, 34, 'クモ：たんがん 8こ', 'tx-s')}
      <circle cx="232" cy="96" r="30" style="fill:${ANT}"/><circle class="ln" cx="232" cy="96" r="30"/>
      <ellipse class="coal" cx="210" cy="92" rx="12" ry="18"/><ellipse class="coal" cx="254" cy="92" rx="12" ry="18"/>
      ${[0, 1, 2].map(i => `<path d="M${204 + i * 4} 80v24M${248 + i * 4} 80v24" style="stroke:#fff;stroke-width:.6;opacity:.6"/>`).join('')}
      ${T(240, 34, 'こんちゅう：ふくがん', 'tx-s')}
      ${T(160, 176, 'クモには ふくがんが ない', 'tx-s')}`,
  };

  F['sbs-jumping-eyes'] = {
    alt: 'ハエトリグモは まえを むいた おおきな 2つの めが くるまの ライトの よう。きょりが よく わかり、えものに とびかかる',
    box: '0 0 320 200',
    svg: `
      ${jumperFace(130, 100, 1.4)}
      ${T(268, 56, 'おおきな め', 'tx')}${A('M246 62l-82 32')}
      ${T(280, 150, 'まわりにも', 'tx-s')}${T(280, 164, 'ちいさな め', 'tx-s')}${A('M250 146l-64 -46')}
      ${T(160, 192, 'ハエトリグモの かお（まえから）', 'tx-s')}`,
  };

  // ================= たべかた・いき・あし =================
  F['sbs-digest'] = {
    alt: 'クモは えものに きばを さして どくを いれ、からだの そとで とかしてから しるを すう（こうがいしょうか）',
    box: '0 0 320 190',
    svg: `
      ${S.spiderSide(270, 100, 1.4)}
      <ellipse class="green" cx="120" cy="96" rx="34" ry="16" opacity=".55"/><ellipse class="ln thin" cx="120" cy="96" rx="34" ry="16"/>
      <path class="ln thin" d="M100 88l-10 -14M112 86l-4 -16M134 86l6 -14"/>
      <circle class="green" cx="160" cy="104" r="4"/><circle class="green" cx="168" cy="110" r="3"/>
      ${T(120, 50, 'えもの', 'tx')}${T(260, 50, 'クモ', 'tx')}
      ${T(30, 150, '1 どくで とかす', 'tx-s', 'start')}${T(30, 168, '2 とけた しるを すう', 'tx-s', 'start')}`,
  };

  F['sbs-booklung'] = {
    alt: 'しょはいは、うすい ふくろが ほんの ページの ように なんまいも かさなった いきを する ところ。おなかの したに ある',
    box: '0 0 320 190',
    svg: `
      <ellipse cx="90" cy="96" rx="62" ry="50" style="fill:${BODY}"/><ellipse class="ln" cx="90" cy="96" rx="62" ry="50"/>
      <rect class="pale" x="62" y="118" width="22" height="12" rx="3"/><rect class="ln thin" x="62" y="118" width="22" height="12" rx="3"/>
      ${T(90, 34, 'おなか（したから）', 'tx-s')}
      ${A('M88 124l90 -20')}
      ${[0, 1, 2, 3, 4, 5].map(i => `<path class="pale" d="M${190 + i * 6} ${60 + i * 8}h80l-6 14h-80Z"/><path class="ln thin" d="M${190 + i * 6} ${60 + i * 8}h80l-6 14h-80Z"/>`).join('')}
      ${T(248, 160, 'ページの ように かさなる', 'tx-s')}
      ${T(248, 40, 'しょはい', 'tx')}`,
  };

  F['sbs-hydraulic'] = {
    alt: 'クモの あしの 2つの かんせつには、あしを のばす きんにくが ない。からだの えきを おして、その ちからで のばす',
    box: '0 0 320 190',
    svg: `
      <ellipse cx="60" cy="110" rx="34" ry="28" style="fill:${HEAD}"/><ellipse class="ln" cx="60" cy="110" rx="34" ry="28"/>
      <path d="M92 104L150 60L210 92L270 140" style="fill:none;stroke:${LEG};stroke-width:12;stroke-linecap:round;stroke-linejoin:round"/>
      <path d="M92 104L150 60L210 92L270 140" style="fill:none;stroke:#cde2e8;stroke-width:6;stroke-linecap:round;stroke-linejoin:round"/>
      <circle class="red" cx="150" cy="60" r="7"/><circle class="red" cx="210" cy="92" r="7"/>
      ${A('M80 90l50 -26')}${A('M170 72l28 14')}
      ${T(60, 160, 'えきを おす', 'tx-s')}
      ${T(200, 40, 'のばす きんにくが ない', 'tx-s')}
      ${T(160, 182, 'みずいろ：からだの えき', 'tx-s')}`,
  };

  F['sbs-molt'] = {
    alt: 'クモは すがたを かえず、なんかいか かわを ぬいで（だっぴ）おとなに なる',
    box: '0 0 320 180',
    svg: `
      ${S.spiderTop(50, 90, 0.7)}${A('M78 90h20')}
      ${S.spiderTop(140, 90, 0.95)}${A('M176 90h20')}
      ${S.spiderTop(250, 90, 1.25)}
      <g opacity=".45">${S.spiderTop(190, 150, 0.6)}</g>
      ${T(160, 28, 'かわを ぬいで おおきく なる', 'tx')}
      ${T(150, 172, 'ぬいだ かわ', 'tx-s', 'end')}`,
  };

  // ================= かず =================
  F['sbs-count'] = {
    alt: 'せかいの クモは 139か・4539ぞく・54355しゅ（2026ねん11がつの もくろく）。2024ねん5がつには 52000しゅ いじょうだった',
    box: '0 0 320 190',
    svg: `
      <rect class="yellow" x="40" y="${160 - 104}" width="80" height="104" rx="4"/><rect class="ln thin" x="40" y="${160 - 104}" width="80" height="104" rx="4"/>
      <rect class="orange" x="190" y="${160 - 109}" width="80" height="109" rx="4"/><rect class="ln thin" x="190" y="${160 - 109}" width="80" height="109" rx="4"/>
      ${T(80, 44, '52000しゅ いじょう', 'tx-s')}${T(230, 40, '54355しゅ', 'tx')}
      ${T(80, 178, '2024ねん5がつ', 'tx-s')}${T(230, 178, '2026ねん11がつ', 'tx-s')}
      <path class="ln thin s-soft" d="M20 160h280"/>`,
  };

  F['sbs-count-japan'] = {
    alt: 'にほんには やく 1600しゅの クモが いる。2018ねん6がつには 61か 1659しゅ',
    box: '0 0 320 170',
    svg: `
      <path class="green" d="M210 30l20 10l-6 22l14 18l-10 18l-24 10l-20 24l-30 12l-24 -6l20 -18l26 -10l16 -26l-6 -24Z" opacity=".7"/>
      ${T(90, 70, 'にほん', 'tx')}${T(90, 96, 'やく 1600しゅ', 'tx-b')}
      ${T(90, 122, '（2018ねん：1659しゅ）', 'tx-s')}`,
  };

  // ================= どく =================
  F['sbs-venom'] = {
    alt: 'ほとんど すべての クモは どくを もつが、ほとんどは ひとには がいが ない。クモの どくは えものを うごけなく する ため',
    box: '0 0 320 180',
    svg: `
      ${S.spiderTop(90, 90, 1.1)}
      <ellipse class="green" cx="170" cy="70" rx="14" ry="8" opacity=".6"/>${T(170, 50, 'えもの', 'tx-s')}
      ${A('M120 80l34 -6')}
      <circle class="pale" cx="250" cy="70" r="16"/><circle class="ln thin" cx="250" cy="70" r="16"/>
      <path class="blue" d="M234 88h32l6 44h-44Z"/><path class="ln thin" d="M234 88h32l6 44h-44Z"/>
      ${T(250, 160, 'ひとには', 'tx-s')}${T(250, 174, 'ほとんど がいが ない', 'tx-s')}
      ${T(110, 160, 'どくは えもの ようじ', 'tx-s')}`,
  };

  F['sbs-kabaki'] = {
    alt: 'カバキコマチグモは にほんの クモで いちばん どくが つよい。ススキの はを ちまきの ような かたちに おって すみかに する',
    box: '0 0 320 190',
    svg: `
      <path class="green" d="M60 170Q120 100 140 20" style="fill:none;stroke:#2e8a63;stroke-width:5"/>
      <path class="green" d="M140 60l40 30l-46 16Z"/><path class="ln thin" d="M140 60l40 30l-46 16Z"/>
      <path class="green" d="M140 60l-6 46" style="stroke:#1e5a40;stroke-width:1.2"/>
      ${T(230, 70, 'ススキの はを', 'tx-s')}${T(230, 86, 'ちまきの かたちに', 'tx-s')}
      ${T(230, 130, 'カバキコマチグモ', 'tx')}${T(230, 148, 'にほんで どくが つよい', 'tx-s')}
      ${T(230, 176, 'みつけても さわらない', 'tx-s')}`,
  };

  F['sbs-seaka'] = {
    alt: 'セアカゴケグモは がいこくから はいって きた クモで、1995ねんに おおさかで みつかった。くろい からだに あかい もよう。すでで さわらない',
    box: '0 0 320 190',
    svg: `
      <path d="M100 86q-30 -30 -54 -26M100 92q-34 -6 -60 4M100 98q-30 14 -50 34M104 104q-20 26 -26 50M120 86q30 -30 54 -26M120 92q34 -6 60 4M120 98q30 14 50 34M116 104q20 26 26 50" style="fill:none;stroke:#33322e;stroke-width:2.6;stroke-linecap:round"/>
      <circle class="coal" cx="110" cy="80" r="10"/>
      <ellipse class="coal" cx="110" cy="112" rx="22" ry="24"/>
      <path class="red" d="M104 96h12l-2 12h4l-4 18h-8l-4 -18h4Z"/>
      ${T(240, 60, 'セアカゴケグモ', 'tx')}${T(240, 80, '1995ねん おおさかで', 'tx-s')}
      ${T(240, 110, 'とくていがいらいせいぶつ', 'tx-s')}
      ${ng(196, 148)}${T(214, 152, 'すでで さわらない', 'tx-s', 'start')}`,
  };

  F['sbs-pest'] = {
    alt: 'クモは たはたけの がいちゅうを たべる てんてき。いえの アシダカグモは ゴキブリを たべる',
    box: '0 0 320 190',
    svg: `
      <path class="green" d="M20 150h130" style="stroke:#2e8a63;stroke-width:3"/>
      ${[30, 60, 90, 120].map(x => `<path d="M${x} 150v-50M${x} 120l-12 -10M${x} 110l12 -12" style="fill:none;stroke:#2e8a63;stroke-width:2"/>`).join('')}
      ${S.spiderTop(80, 90, 0.6)}
      ${T(85, 40, 'たんぼや はたけで', 'tx-s')}${T(85, 176, 'がいちゅうを たべる', 'tx-s')}
      ${S.spiderTop(230, 96, 1.0)}
      <ellipse class="brown" cx="270" cy="150" rx="16" ry="9"/><ellipse class="ln thin" cx="270" cy="150" rx="16" ry="9"/>
      ${T(232, 40, 'アシダカグモ', 'tx-s')}${T(232, 176, 'ゴキブリを たべる', 'tx-s')}`,
  };

  // ================= ごかい =================
  F['sbs-myth-swallow'] = {
    alt: '「ねて いる あいだに 1ねんに 8ひき クモを のむ」は つくりばなし。いきや しんぞう、いびきの ゆれは クモに とって きけんの あいず',
    box: '0 0 320 190',
    svg: `
      <rect class="blue" x="30" y="110" width="180" height="30" rx="8" opacity=".5"/>
      <circle class="pale" cx="70" cy="100" r="18"/><circle class="ln thin" cx="70" cy="100" r="18"/>
      <path class="ln thin" d="M64 100h4M76 100h4"/>
      ${[0, 1, 2].map(i => `<path class="ln thin s-soft" d="M${96 + i * 14} ${80 - i * 6}q6 6 0 12"/>`).join('')}
      ${S.spiderTop(260, 100, 0.7, 90)}${A('M236 70l20 -10')}
      ${T(246, 150, 'ゆれで にげる', 'tx-s')}
      ${ng(120, 40)}${T(170, 44, '8ひき のむ？', 'tx', 'start')}
      ${T(120, 168, 'いきや いびきの ゆれ', 'tx-s')}`,
  };

  F['sbs-myth-daddy'] = {
    alt: 'あしの ながい ユウレイグモが せかいいちの どくグモと いう はなしに こんきょは ない。にて いる ザトウムシは クモでは なく、めは ふつう 1つい',
    box: '0 0 320 200',
    svg: `
      <path d="M80 90q-40 -50 -66 -40M80 92q-50 -10 -70 10M80 94q-40 30 -60 70M82 98q-14 40 -20 80M96 90q40 -50 66 -40M96 92q50 -10 70 10M96 94q40 30 60 70M94 98q14 40 20 80" style="fill:none;stroke:${LEG};stroke-width:1.4"/>
      <ellipse cx="88" cy="86" rx="7" ry="6" style="fill:${HEAD}"/><ellipse cx="88" cy="100" rx="6" ry="10" style="fill:#c8b89a"/><ellipse class="ln thin" cx="88" cy="100" rx="6" ry="10"/>
      ${T(88, 24, 'ユウレイグモ', 'tx')}${T(88, 196, 'からだ 2つ・め 8こ', 'tx-s')}
      <path d="M232 100q-40 -50 -66 -40M232 100q-50 -10 -70 10M232 100q-40 30 -60 70M232 100q-14 40 -20 80M240 100q40 -50 66 -40M240 100q50 -10 70 10M240 100q40 30 60 70M240 100q14 40 20 80" style="fill:none;stroke:${LEG};stroke-width:1.4"/>
      <ellipse class="brown" cx="236" cy="100" rx="12" ry="10"/><ellipse class="ln thin" cx="236" cy="100" rx="12" ry="10"/>
      <circle class="coal" cx="233" cy="94" r="2"/><circle class="coal" cx="239" cy="94" r="2"/>
      ${T(236, 24, 'ザトウムシ', 'tx')}${T(236, 196, 'くびれなし・め 2こ', 'tx-s')}`,
  };

  F['sbs-relatives'] = {
    alt: 'クモの なかま（クモがたるい）には、クモの ほかに サソリ、ザトウムシ、ダニが いる',
    box: '0 0 320 180',
    svg: `
      ${T(160, 26, 'クモがたるい', 'tx')}
      ${S.spiderTop(50, 92, 0.7)}${T(50, 160, 'クモ', 'tx-s')}
      <g transform="translate(130 92)">
        <ellipse class="brown" cx="0" cy="0" rx="10" ry="20"/><path d="M0 18q0 20 10 26q10 2 8 -10" style="fill:none;stroke:#b0835a;stroke-width:5;stroke-linecap:round"/>
        <path d="M-6 -18q-14 -10 -14 -20M6 -18q14 -10 14 -20" style="fill:none;stroke:#b0835a;stroke-width:4"/>
        <path class="ln thin" d="M-8 -8l-14 -4M-8 0l-14 2M-8 8l-12 8M8 -8l14 -4M8 0l14 2M8 8l12 8"/></g>${T(130, 160, 'サソリ', 'tx-s')}
      <g transform="translate(205 96)"><ellipse class="brown" cx="0" cy="0" rx="8" ry="7"/><path class="ln thin" d="M-4 0q-20 -24 -30 -10M-4 2q-24 0 -28 20M4 0q20 -24 30 -10M4 2q24 0 28 20"/></g>${T(205, 160, 'ザトウムシ', 'tx-s')}
      <g transform="translate(275 96)"><ellipse class="red" cx="0" cy="0" rx="9" ry="11"/><path class="ln thin" d="M-7 -4l-8 -6M-8 0l-9 0M-7 4l-8 6M-5 8l-6 8M7 -4l8 -6M8 0l9 0M7 4l8 6M5 8l6 8"/></g>${T(275, 160, 'ダニ', 'tx-s')}`,
  };

  // ================= みてみよう =================
  F['sbs-look'] = {
    alt: 'クモを みつけたら、すこし はなれて からだの くびれと あしの かずを かぞえる。ちかくの アリと くらべる。さわらない',
    box: '0 0 320 200',
    svg: `
      <rect class="pale" x="160" y="20" width="140" height="150" rx="6"/><rect class="ln thin" x="160" y="20" width="140" height="150" rx="6"/>
      ${S.spiderTop(230, 80, 0.9)}
      ${ant(230, 146, 0.7)}
      ${S.kid(60, 170, 1.6)}
      <path class="ln thin s-soft dash" d="M78 112L190 80"/>
      ${T(230, 190, 'あしは なんぼん？', 'tx-s')}
      ${T(60, 194, 'はなれて みる', 'tx-s')}`,
  };

  F['sbs-look-eyes'] = {
    alt: 'ハエトリグモを みつけたら、あたまの まえに おおきな めが 2つ ならんで いるかを みる。てを ちかづけない',
    box: '0 0 320 190',
    svg: `
      ${jumperFace(110, 96, 1.1)}
      <circle class="ln s-red" cx="110" cy="100" r="40" style="fill:none;stroke-width:2.5"/>
      ${T(250, 80, 'まえの おおきな', 'tx-s')}${T(250, 96, 'め 2つ', 'tx')}
      ${T(250, 140, 'みる だけ', 'tx-s')}${ok(250, 162, 9)}`,
  };
  F['sbs-pillbug-same'] = {
    alt: 'クモと ダンゴムシは、どちらも「むし」と よばれる けれど こんちゅうの なかまでは ない',
    svg: `<circle cx="90" cy="88" r="14" style="fill:#3a3a3a"/><circle cx="90" cy="112" r="18" style="fill:#3a3a3a"/>${[-1,1].map(s=>[0,1,2,3].map(i=>`<path d="M90 ${86+i*6} l${s*28} ${-14+i*10} l${s*10} ${12}" style="fill:none;stroke:#3a3a3a;stroke-width:2"/>`).join('')).join('')}${T(90, 160, 'クモ（あし 8ほん）', 'tx-s')}<path d="M190 118 a44 34 0 0 1 88 0 Z" style="fill:#6b7077"/><path d="M204 118 v-22 M220 118 v-30 M236 118 v-33 M252 118 v-30 M268 118 v-22" style="stroke:#9aa0a6;stroke-width:2"/>${T(234, 160, 'ダンゴムシ（あし 14ほん）', 'tx-s')}${T(160, 34, 'どちらも こんちゅうでは ない', 'tx-s')}`,
  };
})();
