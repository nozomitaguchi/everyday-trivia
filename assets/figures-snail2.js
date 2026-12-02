// カタツムリとは何か（trivia/snail-basics.md）と、カタツムリは足が1本なのにどうやって進むのか（trivia/snail-crawl.md）の絵。
// 色の約束：から＝ちゃいろ、からだ＝はいいろがかった べーじゅ、ねばねば（ねんえき）＝みずいろ、なみ（あしの うらの きんにくの なみ）＝あか。
// ここの部品は window.AHA_SNAIL に出して、figures-snail3.js（れきし・ことば）でも使う。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const C = { shell: '#d9b07a', shellD: '#8a5a3a', baby: '#e3aab2', babyD: '#b86a78', body: '#cfc3ad', bodyD: '#8f8470', leaf: '#7fb069', leafD: '#4f8a3f', sky: '#eef5f7', warm: '#fbeee0', paper: '#faf6ec', cool: '#e4eef4', red: '#c9634e', blue: '#6a98bd', gray: '#8c8a80', mucus: '#cde2e8', mucusD: '#6a98bd', ink: '#4a463c', wall: '#e2ddd0', wallD: '#a9a395', glass: '#e8f2f5' };
  const f1 = n => (+n).toFixed(1);
  const panel = (x, y, w, h, fill, o = 0.6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill}" opacity="${o}"/>`;
  const arrow = (x1, y1, x2, y2, c = '#5b5a52', w = 2.2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 5 + w * 1.3;
    const p1 = [x2 - h * Math.cos(a - 0.5), y2 - h * Math.sin(a - 0.5)];
    const p2 = [x2 - h * Math.cos(a + 0.5), y2 - h * Math.sin(a + 0.5)];
    const bx = x2 - h * 0.7 * Math.cos(a), by = y2 - h * 0.7 * Math.sin(a);
    return `<path d="M${x1} ${y1}L${f1(bx)} ${f1(by)}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round"/><path d="M${x2} ${y2}L${f1(p1[0])} ${f1(p1[1])}L${f1(p2[0])} ${f1(p2[1])}Z" style="fill:${c}"/>`;
  };
  const spiralD = (cx, cy, r, turns = 2.6, from = 0.12) => {
    const n = Math.round(turns * 36), pts = [];
    for (let i = 0; i <= n; i++) {
      const t = from + (i / n) * (1 - from), th = t * turns * Math.PI * 2;
      pts.push(`${f1(cx + r * t * Math.cos(th + Math.PI))} ${f1(cy - r * t * Math.sin(th + Math.PI))}`);
    }
    return 'M' + pts.join('L');
  };
  const shell = (cx, cy, r, o = {}) => {
    const turns = o.turns || 2.6, baby = o.baby ?? r * 0.3;
    let g = `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:${o.fill || C.shell};stroke:${C.shellD};stroke-width:1.6"/>`;
    if (baby > 0) g += `<circle cx="${cx}" cy="${cy}" r="${f1(baby)}" style="fill:${C.baby};stroke:${C.babyD};stroke-width:1.2"/>`;
    g += `<path d="${spiralD(cx, cy, r * 0.94, turns)}" style="fill:none;stroke:${C.shellD};stroke-width:1.5;stroke-linecap:round"/>`;
    return g;
  };
  // カタツムリ（みぎむき）。x,y は あしの うらの まんなか
  const snail = (x, y, s = 1, o = {}) => {
    const bf = o.bodyFill || C.body;
    let g = `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o.op ?? 1}">`;
    g += `<path d="M-46 0C-48 -6 -40 -10 -28 -10L34 -12C44 -14 48 -22 50 -32C52 -38 62 -38 64 -30C66 -18 62 -4 50 0Z" style="fill:${bf};stroke:${C.bodyD};stroke-width:1.4;stroke-linejoin:round"/>`;
    if (!o.noTent) {
      g += `<path d="M56 -34L64 -60M51 -34L50 -56M62 -24L72 -28M60 -20L70 -18" style="fill:none;stroke:${C.bodyD};stroke-width:2.4;stroke-linecap:round"/>`;
      g += `<circle cx="64.5" cy="-61" r="3" style="fill:${C.ink}"/><circle cx="50" cy="-57" r="3" style="fill:${C.ink}"/>`;
    }
    if (!o.noShell) g += shell(4, -34, 28, { baby: o.baby ?? 0, fill: o.shellFill, turns: o.turns });
    g += '</g>';
    return g;
  };
  const slug = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-56 0C-60 -8 -50 -22 -20 -24C10 -26 40 -24 50 -30C54 -38 64 -38 66 -30C68 -18 62 -4 50 0Z" style="fill:#c2b08f;stroke:${C.bodyD};stroke-width:1.4"/><ellipse cx="18" cy="-16" rx="22" ry="7" style="fill:#b3a07e;stroke:${C.bodyD};stroke-width:1"/><path d="M58 -34L66 -58M53 -34L52 -54" style="fill:none;stroke:${C.bodyD};stroke-width:2.4;stroke-linecap:round"/><circle cx="66.5" cy="-59" r="3" style="fill:${C.ink}"/><circle cx="52" cy="-55" r="3" style="fill:${C.ink}"/></g>`;
  const leaf = (x, y, w, h, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 0C${w * 0.3} ${-h} ${w * 0.75} ${-h} ${w} 0C${w * 0.75} ${h} ${w * 0.3} ${h} 0 0Z" style="fill:${C.leaf};stroke:${C.leafD};stroke-width:1.3"/><path d="M2 0H${w - 4}" style="fill:none;stroke:${C.leafD};stroke-width:1.1"/></g>`;
  // めの マーク（みてみよう）
  const eye = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20 0C-10 -13 10 -13 20 0C10 13 -10 13 -20 0Z" style="fill:#fff;stroke:${C.ink};stroke-width:1.6"/><circle r="6" style="fill:${C.blue}"/><circle r="2.6" style="fill:${C.ink}"/></g>`;
  // あめつぶ
  const drop = (x, y, s = 1) => `<path d="M${x} ${y - 7 * s}C${x + 4 * s} ${y - 1 * s} ${x + 4 * s} ${y + 3 * s} ${x} ${y + 3 * s}C${x - 4 * s} ${y + 3 * s} ${x - 4 * s} ${y - 1 * s} ${x} ${y - 7 * s}Z" style="fill:${C.blue}" opacity="0.8"/>`;
  // たてに たてた から（とがった さきを うえ、くちを こちら）。dir=1 みぎまき（くちが みぎ）、-1 ひだりまき。x,y は そこの まんなか
  const upright = (x, y, s = 1, dir = 1, o = {}) => {
    const fill = o.fill || C.shell;
    return `<g transform="translate(${x} ${y}) scale(${dir * s} ${s})">
<circle cx="-5" cy="-98" r="5" style="fill:${o.baby === false ? fill : C.baby};stroke:${C.shellD};stroke-width:1.3"/>
<ellipse cx="-3" cy="-84" rx="13" ry="10" style="fill:${fill};stroke:${C.shellD};stroke-width:1.5"/>
<ellipse cx="-1" cy="-64" rx="23" ry="15" style="fill:${fill};stroke:${C.shellD};stroke-width:1.5"/>
<ellipse cx="0" cy="-32" rx="36" ry="28" style="fill:${fill};stroke:${C.shellD};stroke-width:1.6"/>
<ellipse cx="17" cy="-20" rx="14" ry="17" style="fill:#7a5236;stroke:${C.shellD};stroke-width:2.2"/>
<path d="M6 -6C14 2 28 0 31 -14" style="fill:none;stroke:#f3e4c8;stroke-width:2.2;stroke-linecap:round"/>
</g>`;
  };
  window.AHA_SNAIL = { T, C, f1, panel, arrow, shell, snail, slug, leaf, eye, drop, upright };

  // ================= きほん =================
  F['snail-basics'] = {
    alt: 'カタツムリは むしでは なく、りくに すむ まきがいの なかま。ながい しょっかくの さきに め、みじかい しょっかくで においを かぐ。からの なかの ふくろで くうきを すう',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.sky)}
${leaf(16, 168, 290, 20, 0)}
${snail(128, 164, 1.7)}
${T(280, 46, 'め', 'tx-s')}${arrow(272, 48, 248, 58, C.red, 1.6)}
${T(286, 132, 'においを', 'tx-s')}${T(286, 148, 'かぐ つの', 'tx-s')}${arrow(270, 120, 256, 118, C.red, 1.4)}
${T(70, 40, 'から（まきがい）', 'tx-s')}`,
  };

  F['snb-mollusk'] = {
    alt: 'カタツムリと ナメクジは、りくに すむ かいの なかま。ぶんるいでは なんたいどうぶつの ふくそくるいに はいる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper)}
<rect x="60" y="14" width="200" height="34" rx="10" style="fill:#f0e2b0;stroke:${C.shellD};stroke-width:1.2"/>${T(160, 37, 'なんたいどうぶつ', 'tx')}
${arrow(160, 50, 160, 66, '#5b5a52', 1.6)}
<rect x="60" y="68" width="200" height="34" rx="10" style="fill:#e8d6bc;stroke:${C.shellD};stroke-width:1.2"/>${T(160, 91, 'ふくそくるい（まきがい）', 'tx')}
${arrow(120, 104, 90, 122, '#5b5a52', 1.4)}${arrow(200, 104, 230, 122, '#5b5a52', 1.4)}
${snail(80, 172, 0.7)}${T(80, 186, 'カタツムリ', 'tx-s')}
${slug(234, 170, 0.7)}${T(234, 186, 'ナメクジ', 'tx-s')}`,
  };

  F['snb-species'] = {
    alt: 'にほんには やく 800しゅるいの りくの かいが いる。せかいには、みずから はなれて くらす カタツムリが やく 3まん5000しゅ いる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 150, 182, C.warm)}${panel(166, 4, 150, 182, C.cool)}
${T(79, 30, 'にほん', 'tx')}${T(241, 30, 'せかい', 'tx')}
${[0, 1, 2, 3].map(i => snail(40 + (i % 2) * 70, 90 + Math.floor(i / 2) * 50, 0.45)).join('')}
${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => snail(196 + (i % 3) * 44, 70 + Math.floor(i / 3) * 34, 0.3)).join('')}
${T(79, 176, 'やく 800しゅ', 'tx-b')}${T(241, 176, 'やく 3まん5000しゅ', 'tx-s')}`,
  };

  F['snb-tentacles'] = {
    alt: 'あたまには ながい しょっかくが 2ほん、みじかい しょっかくが 2ほん ある。ながい しょっかくの さきに めが ある',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.sky)}
<g transform="translate(40 30)">
<path d="M10 150C40 150 120 152 150 140C178 128 186 100 190 80C194 64 214 62 222 78C230 96 226 130 210 150Z" style="fill:${C.body};stroke:${C.bodyD};stroke-width:1.6"/>
<path d="M200 74L214 10M188 76L180 18" style="fill:none;stroke:${C.bodyD};stroke-width:5;stroke-linecap:round"/>
<circle cx="214.5" cy="8" r="6" style="fill:${C.ink}"/><circle cx="180" cy="16" r="6" style="fill:${C.ink}"/>
<path d="M218 104L246 96M214 114L244 118" style="fill:none;stroke:${C.bodyD};stroke-width:4;stroke-linecap:round"/>
</g>
${T(100, 40, 'ながい つの', 'tx-s')}${T(100, 56, '（さきに め）', 'tx-s')}${arrow(140, 48, 210, 50, C.red, 1.6)}
${T(296, 168, 'みじかい', 'tx-s')}${T(296, 184, 'つの', 'tx-s')}${arrow(292, 154, 286, 142, C.red, 1.6)}`,
  };

  F['snb-tentacle-table'] = {
    alt: 'ながい しょっかくは めで、あかるい くらいが わかる。みじかい しょっかくは えさの においを かぎ、えさに さわる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 150, 182, C.cool)}${panel(166, 4, 150, 182, C.warm)}
${T(79, 28, 'ながい つの', 'tx')}${T(241, 28, 'みじかい つの', 'tx')}
<path d="M79 140L79 70" style="stroke:${C.bodyD};stroke-width:6;stroke-linecap:round"/><circle cx="79" cy="66" r="8" style="fill:${C.ink}"/>
<path d="M40 50C50 40 60 40 66 48" style="fill:none;stroke:#e5b844;stroke-width:3"/>${T(40, 64, 'あかるい', 'tx-s')}
${T(79, 168, 'め', 'tx-b')}
<path d="M226 140C226 110 236 100 250 110" style="fill:none;stroke:${C.bodyD};stroke-width:6;stroke-linecap:round"/>
${leaf(254, 122, 44, 12, 10)}
${[0, 1, 2].map(i => `<path d="M${262 + i * 8} ${100 - i * 4}q4 -6 0 -12" style="fill:none;stroke:${C.leafD};stroke-width:1.6"/>`).join('')}
${T(241, 168, 'におい・さわる', 'tx-s')}`,
  };

  F['snb-smell'] = {
    alt: 'カタツムリは 4ほんの しょっかくで えさの においを かんじる。わたしたちが はなを つかうのと おなじ',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.sky)}
${snail(110, 160, 1.3)}
${leaf(220, 150, 80, 22, -8)}
${[0, 1, 2].map(i => `<path d="M${214 - i * 14} ${118 - i * 6}q6 -8 0 -16q-6 -8 0 -16" style="fill:none;stroke:${C.leafD};stroke-width:2" opacity="${0.9 - i * 0.2}"/>`).join('')}
${T(160, 30, 'においで えさを さがす', 'tx')}`,
  };

  F['snb-lung'] = {
    alt: 'りくの カタツムリは、からの なかの すきま（がいとうこう）を はいとして つかい、くうきで いきを する。ちが たくさん とおる ふくろ',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.cool)}
${shell(150, 92, 70, { baby: 0, turns: 2.4 })}
<path d="M110 120C112 90 150 76 180 92C200 104 196 128 176 136C150 146 112 142 110 120Z" style="fill:#f3c6c0;stroke:${C.red};stroke-width:1.8" opacity="0.92"/>
${[0, 1, 2, 3].map(i => `<path d="M${124 + i * 14} ${130}C${130 + i * 14} ${116} ${126 + i * 14} ${104} ${136 + i * 14} ${96}" style="fill:none;stroke:${C.red};stroke-width:1.2"/>`).join('')}
${T(270, 60, 'はい', 'tx-b')}${arrow(256, 70, 196, 108, C.red, 1.8)}
${T(270, 160, 'ちが とおる', 'tx-s')}`,
  };

  F['snb-pneumostome'] = {
    alt: 'はいに くうきが でいりする あなが こきゅうこう。がいとうまくに あいた ちいさな あな',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.sky)}
${snail(150, 170, 1.9)}
<ellipse cx="196" cy="148" rx="5" ry="3.5" style="fill:${C.ink}"/>
<circle cx="196" cy="148" r="13" style="fill:none;stroke:${C.red};stroke-width:2.4"/>
${T(256, 40, 'いきの あな', 'tx')}${arrow(250, 50, 202, 136, C.red, 1.6)}`,
  };

  F['snb-radula'] = {
    alt: 'くちの なかの しぜつは、ちいさな はが ならんだ リボン。かみやすりの ように ざらざら して いて、はっぱを けずりとる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper)}
<rect x="30" y="70" width="170" height="54" rx="10" style="fill:#e8c9b8;stroke:${C.bodyD};stroke-width:1.4"/>
${[...Array(36)].map((_, i) => `<path d="M${40 + (i % 12) * 13} ${82 + Math.floor(i / 12) * 14}l4 -7 4 7z" style="fill:#fbf8ee;stroke:${C.bodyD};stroke-width:0.8"/>`).join('')}
${T(115, 56, 'ちいさな はが いっぱい', 'tx-s')}
${leaf(214, 104, 92, 30, 0)}
<path d="M214 96C226 84 240 92 236 104C232 116 220 114 214 112" style="fill:#fbf6ea;stroke:${C.leafD};stroke-width:1.2"/>
${arrow(196, 140, 222, 112, C.red, 1.6)}
${T(160, 168, 'やすりの ように けずる', 'tx')}`,
  };

  F['snb-mate'] = {
    alt: 'カタツムリには オスと メスが ない。2ひきが おたがいに せいしの ふくろを わたしあい、2ひきとも たまごを うめる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.warm)}
${snail(76, 120, 0.9)}
<g transform="translate(244 120) scale(-1 1)">${snail(0, 0, 0.9)}</g>
${arrow(146, 70, 174, 70, C.red, 1.8)}${arrow(174, 84, 146, 84, C.blue, 1.8)}
${T(163, 46, 'わたしあう', 'tx-s')}
<ellipse cx="90" cy="160" rx="7" ry="6" style="fill:#fbf8ee;stroke:#c9c2ae"/><ellipse cx="104" cy="162" rx="7" ry="6" style="fill:#fbf8ee;stroke:#c9c2ae"/>
<ellipse cx="218" cy="160" rx="7" ry="6" style="fill:#fbf8ee;stroke:#c9c2ae"/><ellipse cx="232" cy="162" rx="7" ry="6" style="fill:#fbf8ee;stroke:#c9c2ae"/>
${T(160, 182, 'どちらも たまごを うむ', 'tx-s')}`,
  };

  F['snb-dart'] = {
    alt: 'こうびの とき、れんしと よばれる やりのような ものを あいてに さす。れんしは たんさんカルシウムで できた ちいさな やり',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper)}
<path d="M60 96L230 96L262 100L230 104L60 104Z" style="fill:#f4efe2;stroke:${C.gray};stroke-width:1.6"/>
${[0, 1, 2, 3].map(i => `<path d="M${120 + i * 26} 92L${130 + i * 26} 100L${120 + i * 26} 108" style="fill:none;stroke:${C.gray};stroke-width:1"/>`).join('')}
${T(160, 64, 'れんし（ちいさな やり）', 'tx')}
${T(160, 140, 'たんさんカルシウム', 'tx-s')}
${T(160, 160, 'からと おなじ ざいりょう', 'tx-s')}`,
  };

  F['snb-rain'] = {
    alt: 'はう ための ねばねばは ほとんど みず。しめった くうきなら みずが にげにくいので、よるや あめの ひに でて くる。かわいた ひは からに こもる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 150, 182, C.cool)}${panel(166, 4, 150, 182, C.warm)}
${[0, 1, 2, 3, 4, 5, 6].map(i => drop(24 + i * 18, 36 + (i % 3) * 14, 1.1)).join('')}
${snail(80, 150, 0.9)}${T(79, 178, 'あめ・よる', 'tx-s')}
<circle cx="276" cy="40" r="16" style="fill:#e5b844"/>
${shell(232, 128, 28, { baby: 0 })}
<ellipse cx="252" cy="148" rx="12" ry="7" style="fill:#fbfbf6;stroke:${C.gray}"/>
${T(241, 178, 'はれ：こもる', 'tx-s')}`,
  };

  F['snb-speed'] = {
    alt: 'イギリスの にわの カタツムリは、いちばん はやくて 1じかんに 1メートルほど。1にちに 25メートル うごく ことも ある',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.sky)}
<path d="M30 130H290" style="stroke:${C.gray};stroke-width:2"/>
${[0, 1, 2, 3, 4].map(i => `<path d="M${30 + i * 65} 124V136" style="stroke:${C.gray};stroke-width:2"/>`).join('')}
${snail(90, 128, 0.6)}${arrow(130, 108, 280, 108, C.red, 2)}
${T(160, 70, '1じかんに 1メートル', 'tx')}
${T(160, 162, '1にちに 25メートル', 'tx-s')}${T(160, 178, 'うごく ことも', 'tx-s')}`,
  };

  F['snb-slug'] = {
    alt: 'ナメクジは、カタツムリの からが たいかした なかま。からを なくして、より うごきやすく なった',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper)}
${snail(80, 120, 0.9)}${T(84, 150, 'カタツムリ', 'tx-s')}
${arrow(140, 96, 186, 96, '#5b5a52', 2)}
${slug(238, 120, 0.9)}${T(238, 150, 'ナメクジ', 'tx-s')}
${T(160, 178, 'からを なくした', 'tx')}`,
  };

  F['snb-look'] = {
    alt: 'あめの ひ、さわらずに カタツムリの あたまを みる。ながい しょっかくの さきの くろい てんが め。みじかい しょっかくは したを むいて いるか',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.sky)}
${[0, 1, 2, 3].map(i => drop(30 + i * 30, 30 + (i % 2) * 12, 1)).join('')}
${leaf(16, 170, 240, 18, 0)}
${snail(120, 166, 1.4)}
<circle cx="210" cy="80" r="14" style="fill:none;stroke:${C.red};stroke-width:2.4"/>
<circle cx="214" cy="135" r="14" style="fill:none;stroke:${C.blue};stroke-width:2.4"/>
${eye(276, 106, 1)}
${T(270, 50, 'くろい てん', 'tx-s')}`,
  };

  // ================= あるきかた =================
  // あしの うら（したから みた）。stripes の いちに あかい なみ
  const sole = (x, y, w, h, waves = [], o = {}) => {
    let g = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" style="fill:${C.body};stroke:${C.bodyD};stroke-width:1.5"/>`;
    waves.forEach(p => { g += `<rect x="${f1(x + w * p - 5)}" y="${y + 4}" width="10" height="${h - 8}" rx="4" style="fill:${C.red}" opacity="${o.op ?? 0.75}"/>`; });
    return g;
  };
  // よこから みた あしの ちょっと（なみの ところが うく）
  const sideFoot = (x, y, w, waves = []) => {
    let d = `M${x} ${y}`;
    const n = 80;
    for (let i = 0; i <= n; i++) {
      const xx = x + (w * i) / n;
      let lift = 0;
      waves.forEach(p => { const dx = (xx - (x + w * p)) / 14; lift += 7 * Math.exp(-dx * dx); });
      d += `L${f1(xx)} ${f1(y - lift)}`;
    }
    return `<path d="${d}L${x + w} ${y - 26}C${x + w * 0.7} ${y - 34} ${x + w * 0.3} ${y - 34} ${x} ${y - 26}Z" style="fill:${C.body};stroke:${C.bodyD};stroke-width:1.5;stroke-linejoin:round"/>`;
  };

  F['snail-crawl'] = {
    alt: 'カタツムリの あしは おなかの したの おおきな 1まい。あしの うらを、うしろから まえへ きんにくの なみが はしって すすむ',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.sky)}
${snail(150, 92, 1.5)}
<path d="M20 100H300" style="stroke:${C.wallD};stroke-width:2"/>
${sole(76, 124, 168, 34, [0.2, 0.45, 0.7])}
${arrow(100, 174, 230, 174, C.red, 2)}
${T(42, 146, 'しっぽ', 'tx-s')}${T(280, 146, 'あたま', 'tx-s')}`,
  };

  F['snc-wave'] = {
    alt: 'あしの すべる ぶぶんを、うしろの はしから まえの はしへ、ちぢむ なみが つぎつぎに すすむ',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper)}
${[0, 1, 2].map(r => `${sole(50, 24 + r * 52, 220, 30, [0.15 + r * 0.1, 0.45 + r * 0.1, 0.75 + r * 0.1].filter(p => p < 0.95))}${T(36, 44 + r * 52, ['1', '2', '3'][r], 'tx-s')}`).join('')}
${T(56, 182, 'しっぽ', 'tx-s', 'start')}${T(264, 182, 'あたま', 'tx-s', 'end')}
${arrow(130, 178, 196, 178, C.red, 2)}`,
  };

  F['snc-sole'] = {
    alt: 'あしが ほそながく、からに おおわれて いない カタツムリや ナメクジでは、この うしろから まえへ すすむ なみが みられる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 150, 182, C.cool)}${panel(166, 4, 150, 182, C.warm)}
${snail(80, 90, 0.9)}${slug(244, 90, 0.85)}
${sole(26, 118, 108, 24, [0.3, 0.65])}${sole(186, 118, 112, 24, [0.3, 0.65])}
${T(79, 168, 'カタツムリ', 'tx-s')}${T(241, 168, 'ナメクジ', 'tx-s')}`,
  };

  F['snc-interwave'] = {
    alt: 'なみと なみの あいだの ところは、じめんに たいして とまって いる。あしの どこかは いつも じめんに くっついた まま',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper)}
<rect x="20" y="132" width="280" height="10" style="fill:${C.mucus}"/>
<path d="M20 142H300" style="stroke:${C.wallD};stroke-width:3"/>
${sideFoot(40, 132, 240, [0.3, 0.7])}
${[0.12, 0.5, 0.88].map(p => `<path d="M${f1(40 + 240 * p - 18)} 150H${f1(40 + 240 * p + 18)}" style="stroke:${C.green || '#2e8a63'};stroke-width:4;stroke-linecap:round"/>`).join('')}
${T(160, 174, 'みどり：とまって いる', 'tx-s')}
${T(160, 40, 'なみの あいだは じめんに ぴたっ', 'tx-s')}`,
  };

  F['snc-lift'] = {
    alt: 'なみが とおる ところでは、あしの うらが すこし もちあがる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper)}
<rect x="20" y="132" width="280" height="10" style="fill:${C.mucus}"/>
<path d="M20 142H300" style="stroke:${C.wallD};stroke-width:3"/>
${sideFoot(40, 132, 240, [0.5])}
<circle cx="160" cy="124" r="20" style="fill:none;stroke:${C.red};stroke-width:2.4"/>
${arrow(160, 70, 160, 100, C.red, 1.8)}
${T(160, 56, 'なみの ところは うく', 'tx')}
${arrow(140, 172, 190, 172, C.red, 1.8)}${T(250, 176, 'まえへ', 'tx-s')}`,
  };

  F['snc-yield'] = {
    alt: 'ねばねばには さかいめの ちからが ある。それより よわい ちからでは かたまりの ように ふんばり、つよい ちからが かかると ながれだす',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 150, 182, C.cool)}${panel(166, 4, 150, 182, C.warm)}
${T(79, 28, 'よわく おす', 'tx')}${T(241, 28, 'つよく おす', 'tx')}
<rect x="34" y="110" width="90" height="30" rx="6" style="fill:${C.mucus};stroke:${C.mucusD};stroke-width:1.6"/>
${arrow(54, 98, 78, 98, '#5b5a52', 1.4)}
${T(79, 168, 'ふんばる', 'tx-b')}
<path d="M196 110H270C290 110 296 126 290 140H196Z" style="fill:${C.mucus};stroke:${C.mucusD};stroke-width:1.6"/>
<path d="M288 132C298 140 300 152 292 160" style="fill:none;stroke:${C.mucusD};stroke-width:3;stroke-linecap:round"/>
${arrow(206, 96, 264, 96, C.red, 2.6)}
${T(241, 168, 'ながれる', 'tx-b')}`,
  };

  F['snc-two-faces'] = {
    alt: 'とまって いる ところの ねばねばは よわい ちからで のりの ように ふんばり、まえへ うごく なみの ところの ねばねばは つよい ちからで えきの ように ながれる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper)}
<rect x="20" y="132" width="280" height="10" style="fill:${C.mucus}"/>
<rect x="138" y="128" width="44" height="14" style="fill:#9cc3d6"/>
<path d="M20 142H300" style="stroke:${C.wallD};stroke-width:3"/>
${sideFoot(40, 128, 240, [0.5])}
${T(80, 170, 'のり', 'tx-b')}${arrow(80, 154, 80, 140, '#2e8a63', 1.6)}
${T(160, 170, 'えき', 'tx-b')}${arrow(160, 154, 160, 140, C.red, 1.6)}
${T(240, 170, 'のり', 'tx-b')}${arrow(240, 154, 240, 140, '#2e8a63', 1.6)}`,
  };

  F['snc-heal'] = {
    alt: 'ながれた あとの ねばねばは、0.1びょうも かからずに また ゲルの あみめに もどる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.cool)}
<g>${[...Array(5)].map((_, i) => `<path d="M${30 + i * 16} 70L${38 + i * 16} 110L${46 + i * 16} 70" style="fill:none;stroke:${C.mucusD};stroke-width:1.6"/>`).join('')}</g>
${T(70, 140, 'あみめ', 'tx-s')}
${arrow(118, 90, 142, 90, '#5b5a52', 1.6)}
${[...Array(5)].map((_, i) => `<path d="M${152 + i * 10} ${70 + i * 8}h22" style="stroke:${C.mucusD};stroke-width:1.6"/>`).join('')}
${T(170, 140, 'ながれる', 'tx-s')}
${arrow(206, 90, 230, 90, '#5b5a52', 1.6)}
<g>${[...Array(5)].map((_, i) => `<path d="M${240 + i * 12} 70L${246 + i * 12} 110L${252 + i * 12} 70" style="fill:none;stroke:${C.mucusD};stroke-width:1.6"/>`).join('')}</g>
${T(268, 140, 'もどる', 'tx-s')}
${T(160, 176, '0.1びょうより はやく', 'tx')}`,
  };

  F['snc-thrust'] = {
    alt: 'とまって いる ところが のりで ふんばるから、なみの ところが まえへ ずれて いける。さかいめの ちからが まえへ すすむ ちからを うむ',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper)}
<rect x="20" y="132" width="280" height="10" style="fill:${C.mucus}"/>
<path d="M20 142H300" style="stroke:${C.wallD};stroke-width:3"/>
${sideFoot(40, 132, 240, [0.5])}
${arrow(150, 100, 210, 100, C.red, 2.6)}
${arrow(96, 156, 60, 156, '#2e8a63', 2)}${arrow(260, 156, 224, 156, '#2e8a63', 2)}
${T(160, 64, 'まえへ', 'tx')}
${T(160, 180, 'うしろで ふんばる', 'tx-s')}`,
  };

  F['snc-wall'] = {
    alt: 'ねばねばが のりの ように はたらくので、まっすぐ たった かべも、さかさまの てんじょうも はえる。きゅうばんでは なく、のりで はりつく',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper)}
<rect x="20" y="14" width="22" height="166" style="fill:${C.wall};stroke:${C.wallD}"/>
<g transform="translate(42 150) rotate(-90) scale(1 -1)">${snail(0, 0, 0.75)}</g>
<rect x="150" y="14" width="160" height="20" style="fill:${C.wall};stroke:${C.wallD}"/>
<g transform="translate(232 34) scale(1 -1)">${snail(0, 0, 0.75)}</g>
${T(104, 176, 'かべ', 'tx')}${T(232, 176, 'さかさま', 'tx')}`,
  };

  F['snc-water'] = {
    alt: 'ねばねばは 95パーセントいじょうが みずで、しおなども すこし とけて いる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.cool)}
<rect x="100" y="30" width="120" height="130" rx="10" style="fill:#fff;stroke:${C.gray};stroke-width:1.6"/>
<rect x="102" y="38" width="116" height="120" rx="8" style="fill:${C.mucus}"/>
<rect x="102" y="32" width="116" height="6" style="fill:#e5b844"/>
${T(160, 104, 'みず', 'tx-b')}
${T(268, 40, 'しお など', 'tx-s')}${arrow(250, 46, 222, 36, '#5b5a52', 1.3)}
${T(160, 182, '95パーセントいじょうが みず', 'tx-s')}`,
  };

  F['snc-cost'] = {
    alt: 'ナメクジの なかまで しらべると、ねばねばづくりに つかう エネルギーは からだぜんたいの やく 3ぶんの1。いちばん エネルギーが かかる あるきかた',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.warm)}
<circle cx="110" cy="96" r="60" style="fill:#f0e2b0;stroke:${C.shellD};stroke-width:1.4"/>
<path d="M110 96L110 36A60 60 0 0 1 162 126Z" style="fill:${C.mucus};stroke:${C.mucusD};stroke-width:1.4"/>
${T(240, 70, 'ねばねばづくり', 'tx-s')}${T(240, 88, 'やく 3ぶんの1', 'tx')}
${arrow(196, 80, 150, 80, C.mucusD, 1.6)}
${T(160, 180, 'からだぜんたいの エネルギー', 'tx-s')}`,
  };

  F['snc-speed'] = {
    alt: 'ゆっくりでも、ほとんど どんな めんでも おちずに すすめる。いちばん はやくて 1じかんに 1メートルほど',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.sky)}
<rect x="250" y="20" width="22" height="150" style="fill:${C.wall};stroke:${C.wallD}"/>
${snail(110, 160, 0.8)}
<g transform="translate(250 110) rotate(-90)">${snail(0, 0, 0.6)}</g>
<path d="M20 160H250" style="stroke:${C.wallD};stroke-width:2"/>
${T(120, 50, '1じかんに 1メートル', 'tx')}
${T(120, 182, 'ゆっくり、でも おちない', 'tx-s')}`,
  };

  F['snc-look'] = {
    alt: 'まどガラスに はりついた カタツムリを はんたいがわから みる。あしの うらの なみの しまは、しっぽから あたまの ほうへ うごく。さわらず、はがさない',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.glass, 0.9)}
<rect x="40" y="14" width="200" height="166" style="fill:none;stroke:${C.gray};stroke-width:3"/>
${sole(70, 80, 140, 44, [0.25, 0.55, 0.85])}
<circle cx="214" cy="86" r="4" style="fill:${C.bodyD}"/>
${arrow(90, 146, 200, 146, C.red, 2)}
${T(70, 70, 'しっぽ', 'tx-s', 'start')}${T(210, 70, 'あたま', 'tx-s', 'end')}
${eye(282, 102, 1.1)}
${T(282, 150, 'うらから', 'tx-s')}`,
  };
})();
