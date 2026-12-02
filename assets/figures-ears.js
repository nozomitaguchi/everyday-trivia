// みみ：きほん（3つの へや・5つの だん・3つの ほねの やくめ・かぎゅう・かたむきの かかり）と、じかん（ツーン）。
// 色の約束：ひふ＝はだいろ、あたまの ほね＝クリーム、ちゅうじの くうき＝みずいろ、ないじの えき＝あお、
// こまく＝あおはいいろ、みみの ほね＝しろ、しんけい＝きいろ、じかん（くだ）＝ももいろ、おと＝むらさきの なみ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const C = {
    skin: '#f3d9c2', skinD: '#e2b896', bone: '#f2e9d2', boneD: '#d9c9a2', air: '#e3eff4', fluid: '#9cc3d9', fluidD: '#6a98bd',
    drum: '#7d97ab', oss: '#fffdf8', nerve: '#e5b844', tube: '#e3aab2', tubeD: '#c9808c', sound: '#8f83bf', red: '#c9634e',
    green: '#2e8a63', hair: '#4a3b30', gray: '#8a8f94', cloth: '#6a98bd', top: '#2e8a63'
  };
  const ln = (d, w = 1.4) => `<path d="${d}" style="fill:none;stroke:#3a3934;stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/>`;
  const sh = (d, fill) => `<path d="${d}" style="fill:${fill}"/>${ln(d)}`;
  const A = (d, c = C.gray, w = 2.2) => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;marker-end:url(#ah)"/>`;
  const dash = d => `<path d="${d}" style="fill:none;stroke:#7a786f;stroke-width:1.1;stroke-dasharray:2 3"/>`;
  const badge = (x, y, n, c = C.red) => `<circle cx="${x}" cy="${y}" r="10" style="fill:${c}"/>${T(x, y + 5, n, 'tx-w')}`;
  const wave = (x, y, n = 3, h = 10, c = C.sound, gap = 9) => Array.from({ length: n }, (_, i) => `<path d="M${x + i * gap} ${y - h}q6 ${h} 0 ${h * 2}" style="fill:none;stroke:${c};stroke-width:2.2;stroke-linecap:round" opacity="${1 - i * 0.22}"/>`).join('');
  const ok = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.green}"/><path d="M${x - r * 0.45} ${y}l${r * 0.3} ${r * 0.35}l${r * 0.55} ${-r * 0.65}" style="fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"/>`;
  const no = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.red}"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}M${x + r * 0.4} ${y - r * 0.4}l${-r * 0.8} ${r * 0.8}" style="stroke:#fff;stroke-width:2;stroke-linecap:round"/>`;

  // うずまき（かぎゅう）。cx,cy まんなか、r そとがわの はんけい、turns まきの かず
  const spiral = (cx, cy, r, turns = 2.5, w = 7, c = C.fluid) => {
    const pts = [];
    const N = 120;
    for (let i = 0; i <= N; i++) {
      const t = i / N, a = Math.PI + t * turns * 2 * Math.PI, rr = r * (1 - t * 0.82);
      pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`);
    }
    const d = 'M' + pts.join('L');
    return `<path d="${d}" style="fill:none;stroke:#3a3934;stroke-width:${w + 2.6};stroke-linecap:round;stroke-linejoin:round"/><path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/>`;
  };
  // はんきかん（3つの わ）
  const canals = (x, y, s = 1, c = C.fluid) => `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="-16" rx="12" ry="16" style="fill:none;stroke:#3a3934;stroke-width:7.6"/><ellipse cx="0" cy="-16" rx="12" ry="16" style="fill:none;stroke:${c};stroke-width:5"/>
    <ellipse cx="18" cy="-6" rx="14" ry="9" style="fill:none;stroke:#3a3934;stroke-width:7.6"/><ellipse cx="18" cy="-6" rx="14" ry="9" style="fill:none;stroke:${c};stroke-width:5"/>
    <ellipse cx="-10" cy="-4" rx="8" ry="14" transform="rotate(-30 -10 -4)" style="fill:none;stroke:#3a3934;stroke-width:7.6"/><ellipse cx="-10" cy="-4" rx="8" ry="14" transform="rotate(-30 -10 -4)" style="fill:none;stroke:${c};stroke-width:5"/>
    <ellipse cx="4" cy="8" rx="11" ry="8" style="fill:${c}"/>${ln('M-7 8a11 8 0 1 0 22 0a11 8 0 1 0 -22 0')}</g>`;
  // みみの ほね 3つ（つち・きぬた・あぶみ）。x,y は こまくに つく ところ
  const ossicles = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    ${sh('M0 -14Q6 -22 12 -16Q14 -8 10 -2L4 14Q2 18 0 14Z', C.oss)}
    ${sh('M10 -16Q20 -20 26 -12Q30 -4 24 0L30 12Q28 16 25 12L18 2Q12 -2 10 -10Z', C.oss)}
    ${sh('M28 10L40 4L48 -4L50 12L40 18Z', C.oss)}${ln('M36 8L46 2M38 14L48 10')}</g>`;
  // みみの だんめん（ぜんたい）。320x200 の なかに かく
  // o.hl: 'outer' | 'middle' | 'inner' | 'tube' を こく する。o.tube: じかんを かく
  const section = (o = {}) => {
    const { hl = '', tube = true, nerve = true, dim = false } = o;
    const op = k => (hl && hl !== k ? 0.35 : 1);
    let h = '';
    // あたまの ほね
    h += `<path d="M108 20H312V196H108Q96 150 112 120Q100 80 108 20Z" style="fill:${C.bone}"/>`;
    for (let i = 0; i < 30; i++) { const px = 120 + (i * 53) % 186, py = 28 + (i * 37) % 160; h += `<circle cx="${px}" cy="${py}" r="1.5" style="fill:${C.boneD}"/>`; }
    // そとの みみ（じかい）
    h += `<g opacity="${op('outer')}">`;
    h += sh('M64 40Q20 34 16 84Q14 120 40 148Q52 160 60 150Q66 140 58 128Q46 112 52 96Q58 86 66 92', C.skin);
    h += ln('M50 60Q30 70 34 100Q38 122 50 132');
    h += `<path d="M58 96H148V114H58Z" style="fill:#fbfaf5"/>${ln('M58 96Q100 92 148 94')}${ln('M58 114Q100 118 148 116')}`;
    h += '</g>';
    // ちゅうじ
    h += `<g opacity="${op('middle')}">`;
    h += sh('M150 70H198V140H150Z', C.air);
    h += `<path d="M149 86L151 124" style="stroke:${C.drum};stroke-width:4;stroke-linecap:round"/>`;
    h += ossicles(151, 98, 0.95);
    h += '</g>';
    // じかん
    if (tube) h += `<g opacity="${op('tube')}">${sh('M168 140L180 140Q200 166 236 190L226 196Q190 172 168 140Z', C.tube)}</g>`;
    // ないじ
    h += `<g opacity="${op('inner')}">`;
    h += canals(222, 72, 0.9);
    h += spiral(240, 122, 26, 2.5, 6);
    h += `<path d="M198 104L214 112" style="stroke:${C.fluidD};stroke-width:5;stroke-linecap:round"/>`;
    if (nerve) h += `<path d="M252 118Q276 108 306 112" style="fill:none;stroke:#3a3934;stroke-width:5.6;stroke-linecap:round"/><path d="M252 118Q276 108 306 112" style="fill:none;stroke:${C.nerve};stroke-width:3.4;stroke-linecap:round"/>`;
    h += '</g>';
    return h;
  };
  const sectionBox = '0 0 320 230';

  F['ear-basics'] = {
    alt: 'みみの だんめん。ひだりから、そとの みみ（じかいと みみの あな）、こまくの おくの くうきの へや（ちゅうじ）と 3つの ちいさな ほね、えきの はいった カタツムリの かたちの かぎゅうと 3つの わ（ないじ）。かぎゅうから のうへ しんけいが のびる',
    box: sectionBox,
    svg: `${section()}
      <rect x="10" y="200" width="96" height="24" rx="6" style="fill:${C.skin}"/>${T(58, 217, 'がいじ', 'tx-k')}
      <rect x="128" y="200" width="70" height="24" rx="6" style="fill:${C.air}"/>${T(163, 217, 'ちゅうじ', 'tx-k')}
      <rect x="206" y="200" width="100" height="24" rx="6" style="fill:${C.fluid}"/>${T(256, 217, 'ないじ', 'tx-k')}
      ${T(296, 104, 'のうへ', 'tx-s', 'end')}`
  };

  F['ea-outer'] = {
    alt: 'そとの みみ（がいじ）だけを こく した だんめん。かおの よこの じかいが じょうごの ように おとを あつめ、みみの あなへ みちびく',
    box: sectionBox,
    svg: `${section({ hl: 'outer' })}
      ${wave(2, 104, 3, 12)}
      ${A('M24 104H90', '#8f83bf')}
      ${T(40, 22, 'じかい', 'tx')}${dash('M40 28L36 50')}
      ${T(100, 140, 'みみの あな', 'tx-s')}
      ${T(160, 218, 'じょうごの ように おとを あつめる', 'tx')}`
  };

  F['ea-middle'] = {
    alt: 'ちゅうじだけを こく した だんめん。こまくの おくの くうきの へやに、3つの ちいさな ほねが つながって ならぶ。したに はなへ つながる くだ（じかん）',
    box: sectionBox,
    svg: `${section({ hl: 'middle' })}
      ${T(150, 40, 'こまく', 'tx-s', 'end')}${dash('M146 44L149 84')}
      ${T(196, 40, '3つの ほね', 'tx-s')}${dash('M190 46L170 90')}
      ${T(176, 162, 'くうき', 'tx-s')}
      ${T(160, 218, 'こまくと くうきの へやと 3つの ほね', 'tx')}`
  };

  F['ea-inner'] = {
    alt: 'ないじだけを こく した だんめん。えきの はいった カタツムリの から のような かぎゅうと、かたむきや かいてんを かんじる 3つの わ',
    box: sectionBox,
    svg: `${section({ hl: 'inner' })}
      ${T(264, 38, 'かいてん・かたむき', 'tx-s')}
      ${T(240, 170, 'かぎゅう（えき）', 'tx-s')}
      ${T(160, 218, 'なかは えきで いっぱい', 'tx')}`
  };

  // 5つの だん
  const step = (n, text, extra, hl) => ({
    box: sectionBox,
    svg: `${section({ hl })}${badge(18, 20, n)}${T(36, 25, text, 'tx', 'start')}${extra}`
  });
  F['ea-step1'] = Object.assign(step(1, 'おとの なみが こまくを ゆらす', `${wave(4, 104, 3, 12)}${A('M30 104H138', C.sound)}<path d="M145 86Q154 105 145 124" style="fill:none;stroke:${C.red};stroke-width:2;stroke-dasharray:3 3"/>`, 'outer'),
    { alt: 'だん1。おとの なみが みみの あなを とおって、いちばん おくの こまくを ゆらす' });
  F['ea-step2'] = Object.assign(step(2, '3つの ほねが ゆれを おおきく', `${A('M156 66Q176 54 196 70', C.red)}${T(176, 50, 'おおきく', 'tx-s')}`, 'middle'),
    { alt: 'だん2。こまくの ゆれが 3つの ちいさな ほねに つたわり、ほねが ゆれを おおきく する' });
  F['ea-step3'] = Object.assign(step(3, 'かぎゅうの えきが なみうつ', `${A('M200 104L216 112', C.red)}<path d="M226 152q6 -6 12 0t12 0t12 0" style="fill:none;stroke:${C.red};stroke-width:2"/>`, 'inner'),
    { alt: 'だん3。あぶみこつが かぎゅうの いりぐちを おし、なかの えきが なみうつ' });
  F['ea-step4'] = {
    alt: 'だん4。えきの なみで、ゆうもうさいぼうの うえの けが ゆれ、さいぼうに でんきの しんごうが うまれる',
    box: '0 0 320 210',
    svg: `${badge(18, 20, 4)}${T(36, 25, 'けが ゆれて でんきが おきる', 'tx', 'start')}
      <rect x="20" y="150" width="280" height="22" rx="4" style="fill:${C.fluid}"/>${ln('M20 150H300')}
      ${[70, 160, 250].map((x, i) => `
        <path d="M${x - 18} 150V96Q${x - 18} 84 ${x} 84Q${x + 18} 84 ${x + 18} 96V150Z" style="fill:#f6dfc4"/>${ln(`M${x - 18} 150V96Q${x - 18} 84 ${x} 84Q${x + 18} 84 ${x + 18} 96V150`)}
        <circle cx="${x}" cy="118" r="7" style="fill:#d9b98f"/>
        ${[-10, -4, 2, 8].map((d, j) => `<path d="M${x + d} 84l${i === 1 ? 6 : 0} -${12 + j * 4}" style="stroke:#3a3934;stroke-width:2;stroke-linecap:round"/>`).join('')}
        ${i === 1 ? `<path d="M${x + 22} 120l8 -6l-4 10l8 -4" style="fill:none;stroke:${C.nerve};stroke-width:3;stroke-linecap:round;stroke-linejoin:round"/>` : ''}`).join('')}
      <path d="M40 70q12 -10 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0" style="fill:none;stroke:${C.fluidD};stroke-width:2"/>
      ${T(160, 194, 'ゆうもうさいぼう', 'tx-s')}
      ${T(206, 78, 'ゆれる', 'tx-s', 'start')}`
  };
  F['ea-step5'] = Object.assign(step(5, 'しんけいが のうへ はこぶ', `${A('M262 108Q284 96 310 100', C.nerve, 3)}<circle cx="300" cy="62" r="14" style="fill:#f0d6dc"/>${ln('M286 62a14 14 0 1 0 28 0a14 14 0 1 0 -28 0')}${T(300, 44, 'のう', 'tx-s')}`, 'inner'),
    { alt: 'だん5。ちょうしんけいが でんきの しんごうを のうへ はこび、のうが わかる おとに する' });

  // くうきから みずへは おとが はいりにくい
  F['ea-reflect'] = {
    alt: 'くうきと みずの さかいめ。くうきから きた おとの ほとんどが はねかえされ、みずに はいるのは やく 0.1パーセント だけ',
    box: '0 0 320 200',
    svg: `<rect x="160" y="20" width="150" height="150" style="fill:${C.fluid}" opacity="0.7"/>${ln('M160 20V170', 2)}
      ${T(84, 40, 'くうき', 'tx')}${T(236, 40, 'みず', 'tx')}
      ${wave(18, 96, 3, 12)}
      <path d="M44 96H154" style="fill:none;stroke:${C.sound};stroke-width:10;stroke-linecap:round"/>
      <path d="M150 104Q110 140 74 148" style="fill:none;stroke:${C.sound};stroke-width:9;stroke-linecap:round"/><path d="M78 136L52 152L82 160Z" style="fill:${C.sound}"/>
      ${A('M166 96H220', C.sound, 1.6)}
      ${T(90, 186, 'ほとんど はねかえる', 'tx-s')}
      ${T(236, 122, 'やく 0.1％', 'tx')}${T(236, 140, 'だけ はいる', 'tx-s')}`
  };

  // おおきな こまく → ちいさな まど
  F['ea-area'] = {
    alt: 'ひだりに おおきな まるい こまく（ちょっけい やく 9ミリ）、みぎに ちいさな あぶみこつの そこ。めんせきは やく 20たい 1。おおきな めんで うけた ちからを ちいさな めんに あつめるので、おす つよさが おおきく なる',
    box: '0 0 320 200',
    svg: `<circle cx="90" cy="94" r="62" style="fill:#e6eef2"/>${ln('M28 94a62 62 0 1 0 124 0a62 62 0 1 0 -124 0', 2)}
      <ellipse cx="250" cy="94" rx="16" ry="8" style="fill:${C.oss}"/>${ln('M234 94a16 8 0 1 0 32 0a16 8 0 1 0 -32 0', 2)}
      ${A('M156 94H222', C.red, 3)}
      ${T(90, 176, 'こまく', 'tx')}${T(90, 192, 'ちょっけい やく 9ミリ', 'tx-s')}
      ${T(250, 128, 'あぶみこつの そこ', 'tx-s')}
      ${T(250, 60, 'つよく おす', 'tx')}
      ${T(190, 30, 'めんせき やく 20 : 1', 'tx')}`
  };

  // てこ
  F['ea-lever'] = {
    alt: 'てこの え。ささえの ひだりの うでが ながく、みぎが みじかい。ながさの ひは やく 1.3。めんせきの さと あわせて、あぶみこつの そこの おす つよさは すくなくとも 17ばいに なる',
    box: '0 0 320 190',
    svg: `<path d="M150 120L138 150H162Z" style="fill:${C.boneD}"/>${ln('M150 120L138 150H162Z')}
      <rect x="40" y="112" width="200" height="8" rx="3" style="fill:${C.oss}" transform="rotate(-4 150 116)"/>${ln('M40 120L240 106', 1.4)}
      ${A('M50 70V104', C.red, 3)}${T(50, 62, 'こまくから', 'tx-s')}
      ${A('M232 112V146', C.red, 4)}${T(250, 136, 'あぶみこつへ', 'tx-s', 'start')}
      <path d="M44 134H148" style="stroke:#5b5a52;stroke-width:1.2"/>${T(96, 148, 'ながい うで', 'tx-s')}
      <path d="M152 134H226" style="stroke:#5b5a52;stroke-width:1.2"/>${T(190, 148, 'みじかい', 'tx-s')}
      ${T(160, 30, 'うでの ながさ やく 1.3 : 1', 'tx')}
      ${T(160, 182, 'あわせて 17ばい いじょう', 'tx-b')}`
  };

  // 3つの ほねの おおきさ（1ミリ＝20）
  F['ea-bones'] = {
    alt: 'ものさしの うえの 3つの ほね。つちこつ やく 9ミリ、きぬたこつ やく 7ミリ、あぶみこつ やく 3.3ミリ。あぶみこつは からだで いちばん ちいさい ほね',
    box: '0 0 320 210',
    svg: `<rect x="20" y="170" width="200" height="24" rx="3" style="fill:#f0e2b0"/>${ln('M20 170H220V194H20Z')}
      ${Array.from({ length: 11 }, (_, i) => `<path d="M${20 + i * 20} 170v${i % 5 === 0 ? 12 : 7}" style="stroke:#3a3934;stroke-width:1.2"/>`).join('')}
      ${T(20, 206, '0', 'tx-s')}${T(120, 206, '5', 'tx-s')}${T(220, 206, '10ミリ', 'tx-s')}
      <g transform="translate(20 30)">${sh('M0 10Q10 -6 30 4L150 10Q176 14 180 22Q170 30 150 28L40 26Q10 30 0 10Z', C.oss)}</g>
      ${T(250, 52, 'つちこつ', 'tx', 'start')}${T(250, 68, 'やく 9ミリ', 'tx-s', 'start')}
      <g transform="translate(20 84)">${sh('M0 14Q20 -4 70 2Q120 6 140 20Q120 30 90 26L40 28Q8 30 0 14Z', C.oss)}</g>
      ${T(250, 102, 'きぬたこつ', 'tx', 'start')}${T(250, 118, 'やく 7ミリ', 'tx-s', 'start')}
      <g transform="translate(20 132)">${sh('M0 0H66L60 26H6Z', C.oss)}<path d="M12 6H54L50 20H16Z" style="fill:#f6efe1"/>${ln('M12 6H54L50 20H16Z')}</g>
      ${T(100, 150, 'あぶみこつ やく 3.3ミリ', 'tx-s', 'start')}
      ${T(100, 164, 'からだで いちばん ちいさい', 'tx-s', 'start')}`
  };

  // かぎゅうは 2かいはん
  F['ea-coil'] = {
    alt: 'ひだり：2かいはん まいた かぎゅう。みぎ：まきを ほどくと ながさは 1インチ（やく 2.5センチ）ちかく',
    box: '0 0 320 190',
    svg: `${spiral(80, 92, 56, 2.5, 10)}
      ${T(80, 176, '2かいはん まき', 'tx')}
      ${A('M150 92H176')}
      <path d="M190 92H300" style="stroke:#3a3934;stroke-width:12.6;stroke-linecap:round"/><path d="M190 92H300" style="stroke:${C.fluid};stroke-width:10;stroke-linecap:round"/>
      <path d="M190 116H300" style="stroke:#5b5a52;stroke-width:1.2"/><path d="M190 110V122M300 110V122" style="stroke:#5b5a52;stroke-width:1.2"/>
      ${T(245, 140, 'ほどくと', 'tx-s')}${T(245, 158, 'やく 2.5センチ ちかく', 'tx')}`
  };

  // ねもとは たかい おと、おくは ひくい おと
  F['ea-tonotopy'] = {
    alt: 'まきを ほどいた かぎゅう。いりぐちに ちかい ねもとは たかい おと（あかちゃんの なきごえ）、てっぺんに ちかい おくは ひくい おと（たいこ）に いちばん よく こたえる',
    box: '0 0 320 190',
    svg: `<path d="M30 76L290 88V100L30 116Z" style="fill:${C.fluid}"/>${ln('M30 76L290 88V100L30 116Z')}
      ${T(40, 64, 'いりぐち（ねもと）', 'tx-s', 'start')}${T(290, 74, 'おく', 'tx-s', 'end')}
      <path d="M40 134q4 -12 8 0t8 0t8 0t8 0t8 0t8 0" style="fill:none;stroke:${C.sound};stroke-width:2"/>
      ${T(66, 162, 'たかい おと', 'tx')}${T(66, 178, 'なきごえ など', 'tx-s')}
      <path d="M210 134q14 -16 28 0t28 0" style="fill:none;stroke:${C.sound};stroke-width:2"/>
      ${T(244, 162, 'ひくい おと', 'tx')}${T(244, 178, 'たいこ など', 'tx-s')}
      ${dash('M66 116V126')}${dash('M244 100V126')}`
  };

  // ゆうもうさいぼうの かず
  F['ea-haircells'] = {
    alt: 'うちがわの ゆうもうさいぼうは 1れつで 3500こ、そとがわの ゆうもうさいぼうは 3れつで やく 12000こ',
    box: '0 0 320 180',
    svg: `${Array.from({ length: 12 }, (_, i) => `<circle cx="${36 + i * 22}" cy="58" r="6" style="fill:${C.nerve}"/>${ln(`M${30 + i * 22} 58a6 6 0 1 0 12 0a6 6 0 1 0 -12 0`)}`).join('')}
      ${T(160, 36, 'うちがわ 1れつ：3500こ', 'tx')}
      ${[0, 1, 2].map(r => Array.from({ length: 12 }, (_, i) => `<circle cx="${36 + i * 22 + r * 6}" cy="${104 + r * 16}" r="6" style="fill:#e09d62"/>${ln(`M${30 + i * 22 + r * 6} ${104 + r * 16}a6 6 0 1 0 12 0a6 6 0 1 0 -12 0`)}`).join('')).join('')}
      ${T(160, 168, 'そとがわ 3れつ：やく 12000こ', 'tx')}`
  };

  // きこえる はんい
  F['ea-range'] = {
    alt: 'わかい みみは 1びょうに 20かい（20ヘルツ）から 2まんかい（2まんヘルツ）ふるえる おとまで きこえる。としを とると、たかい おとの ほうから きこえにくく なりやすい',
    box: '0 0 320 170',
    svg: `${T(30, 34, 'ひくい', 'tx-s', 'start')}${T(290, 34, 'たかい', 'tx-s', 'end')}
      <rect x="30" y="50" width="260" height="22" rx="6" style="fill:${C.fluid}"/>${ln('M36 50H284Q290 50 290 56V66Q290 72 284 72H36Q30 72 30 66V56Q30 50 36 50Z')}
      ${T(30, 90, '20ヘルツ', 'tx-s', 'start')}${T(290, 90, '2まんヘルツ', 'tx-s', 'end')}
      ${T(160, 66, 'わかい みみ', 'tx-k')}
      <rect x="30" y="114" width="180" height="22" rx="6" style="fill:#cde2e8"/>${ln('M36 114H204Q210 114 210 120V130Q210 136 204 136H36Q30 136 30 130V120Q30 114 36 114Z')}
      <path d="M216 125H288" style="stroke:#9a948a;stroke-width:2;stroke-dasharray:4 4"/>
      ${T(120, 130, 'としを とると', 'tx-k')}
      ${T(252, 156, 'たかい おとから', 'tx-s')}`
  };

  // こわれた ゆうもうさいぼうは もどらない
  F['ea-noise'] = {
    alt: 'ひだり：けが ならんだ ゆうもうさいぼう。みぎ：おおきすぎる おとを ながく きいて、けが たおれた ゆうもうさいぼう。いちど こわれると もどらない',
    box: '0 0 320 190',
    svg: `${[60, 230].map((x, k) => `
      <rect x="${x - 50}" y="120" width="100" height="16" rx="3" style="fill:${C.fluid}"/>
      ${[-30, 0, 30].map(d => `<path d="M${x + d - 10} 120V92Q${x + d - 10} 82 ${x + d} 82Q${x + d + 10} 82 ${x + d + 10} 92V120Z" style="fill:#f6dfc4"/>${ln(`M${x + d - 10} 120V92Q${x + d - 10} 82 ${x + d} 82Q${x + d + 10} 82 ${x + d + 10} 92V120`)}
        ${[-5, 0, 5].map(e => k === 0 ? `<path d="M${x + d + e} 82v-14" style="stroke:#3a3934;stroke-width:2;stroke-linecap:round"/>` : `<path d="M${x + d + e} 82l${8 + e} -6" style="stroke:#3a3934;stroke-width:2;stroke-linecap:round"/>`).join('')}`).join('')}`).join('')}
      ${ok(60, 160)}${no(230, 160)}
      ${T(60, 186, 'ふつう', 'tx-s')}${T(230, 186, 'いちど こわれると もどらない', 'tx-s')}
      <path d="M120 22h14l14 -12v40l-14 -12h-14z" style="fill:#8a8f94"/>${wave(156, 28, 3, 10, C.red)}
      ${T(230, 34, 'おおきすぎる おと', 'tx-s')}`
  };

  // かたむきの かかり
  F['ea-balance'] = {
    alt: 'ないじの 3つの わ（はんきかん）は あたまの かいてんを、そばの 2つの ふくろ（きゅうけいのう・らんけいのう）は まっすぐの うごきと じゅうりょくに たいする あたまの むきを かんじる',
    box: '0 0 320 200',
    svg: `${canals(110, 110, 2.4)}
      ${A('M60 30Q110 6 160 30', C.red)}${T(110, 18, 'くるっと まわる', 'tx-s')}
      ${T(250, 70, 'はんきかん', 'tx')}${T(250, 88, '（3つの わ）', 'tx-s')}${T(250, 104, '→ かいてん', 'tx-s')}
      ${dash('M150 76L210 76')}
      ${T(250, 140, '2つの ふくろ', 'tx')}${T(250, 158, '→ かたむき・', 'tx-s')}${T(250, 174, 'まっすぐの うごき', 'tx-s')}
      ${dash('M140 132L200 144')}`
  };

  // こつでんどう
  F['ea-bonecond'] = {
    alt: 'じぶんの こえは 2つの みちで きこえる。くちから でて みみの あなを とおる みちと、あたまの ほねを ふるわせて ないじに とどく みち（こつでんどう）',
    box: '0 0 320 200',
    svg: `<path d="M120 30Q60 30 56 90Q54 120 70 136L66 168H150Q160 150 168 140Q186 140 188 124L184 112L196 104L184 84Q190 30 120 30Z" style="fill:${C.skin}"/>${ln('M120 30Q60 30 56 90Q54 120 70 136L66 168H150Q160 150 168 140Q186 140 188 124L184 112L196 104L184 84Q190 30 120 30Z')}
      <path d="M90 84Q76 80 76 98Q76 112 90 110" style="fill:${C.skinD}"/>${ln('M90 84Q76 80 76 98Q76 112 90 110')}
      <circle cx="160" cy="76" r="3" style="fill:#33322e"/>
      ${wave(200, 118, 2, 8)}
      ${A('M214 130Q240 170 150 180Q80 180 82 120', C.sound, 2)}
      ${A('M180 118Q130 110 98 100', C.red, 2.6)}
      ${T(260, 170, 'くうきの みち', 'tx-s')}
      ${T(150, 104, 'ほねの みち', 'tx-s')}
      ${T(160, 22, 'じぶんの こえは 2つの みちで', 'tx')}`
  };

  // みてみよう：かがみで みみを みる
  F['ea-look'] = {
    alt: 'かがみに うつった じぶんの よこがお。みえるのは じかいと みみの あなの いりぐちだけ。こまく・3つの ほね・かぎゅうは あたまの ほねの なかで みえない。みみの あなには なにも いれない',
    box: '0 0 320 210',
    svg: `<rect x="20" y="20" width="150" height="170" rx="16" style="fill:#cde2e8"/>${ln('M36 20H154Q170 20 170 36V174Q170 190 154 190H36Q20 190 20 174V36Q20 20 36 20Z', 2)}
      <path d="M95 50Q140 50 144 100Q146 130 128 146L132 174H60Q56 150 52 140Q38 138 38 124L44 112L34 104L46 86Q40 50 95 50Z" style="fill:${C.skin}"/>${ln('M95 50Q140 50 144 100Q146 130 128 146L132 174H60Q56 150 52 140Q38 138 38 124L44 112L34 104L46 86Q40 50 95 50Z')}
      <path d="M114 84Q132 80 132 100Q132 116 116 114" style="fill:${C.skinD}"/>${ln('M114 84Q132 80 132 100Q132 116 116 114')}
      <circle cx="120" cy="100" r="3" style="fill:#33322e"/>
      ${T(250, 50, 'みえる', 'tx')}${T(250, 68, 'じかい・あなの いりぐち', 'tx-s')}${ok(196, 46, 8)}
      ${T(250, 110, 'みえない', 'tx')}${T(250, 128, 'こまく・ほね・かぎゅう', 'tx-s')}${no(196, 106, 8)}
      ${dash('M140 100L200 66')}
      ${T(240, 170, 'あなには なにも', 'tx-s')}${T(240, 186, 'いれない', 'tx-s')}`
  };

  // ---------- じかん（ツーン） ----------
  // よこがおの あたま（みぎむき）と、みみから はなの おくへの くだ
  const headSide = (x, y, s = 1, o = {}) => {
    const { tube = true, baby = false, tubeColor = C.tube } = o;
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 -70Q-56 -70 -60 -14Q-62 18 -44 36L-48 70H34Q40 52 46 42Q66 42 68 26L64 14L76 6L64 -14Q70 -70 0 -70Z" style="fill:${C.skin}"/>${ln('M0 -70Q-56 -70 -60 -14Q-62 18 -44 36L-48 70H34Q40 52 46 42Q66 42 68 26L64 14L76 6L64 -14Q70 -70 0 -70Z')}
      ${baby ? '' : `<path d="M0 -76Q-58 -76 -64 -20Q-54 -46 -20 -50Q20 -54 40 -40Q60 -46 66 -20Q70 -76 0 -76Z" style="fill:${C.hair}"/>`}
      <path d="M-30 -14Q-46 -18 -46 0Q-46 14 -30 12" style="fill:${C.skinD}"/>${ln('M-30 -14Q-46 -18 -46 0Q-46 14 -30 12')}
      <circle cx="40" cy="-20" r="3" style="fill:#33322e"/>
      ${tube ? `<path d="M-26 0Q0 8 30 18" style="fill:none;stroke:#3a3934;stroke-width:6.6;stroke-linecap:round"/><path d="M-26 0Q0 8 30 18" style="fill:none;stroke:${tubeColor};stroke-width:4;stroke-linecap:round"/>` : ''}
    </g>`;
  };

  F['ear-tube'] = {
    alt: 'こどもの よこがお。みみの おくの へやから、はなと のどの おくへ、ほそい くだ（じかん）が つながって いる',
    box: '0 0 320 222',
    svg: `${headSide(130, 110, 1.3)}
      ${T(40, 40, 'みみ', 'tx')}${dash('M54 46L84 104')}
      ${T(270, 70, 'はなの おく', 'tx')}${dash('M246 76L176 128')}
      ${T(160, 216, 'じかん（ほそい くだ）', 'tx')}${dash('M150 200L130 122')}`
  };

  F['et-where'] = {
    alt: 'みみの だんめん。ちゅうじの くうきの へやの したから、ももいろの くだ（じかん）が ななめ したへ のび、はなの おく（じょういんとう）に つながる',
    box: sectionBox,
    svg: `${section({ hl: 'tube' })}
      ${T(300, 188, 'はなの おくへ', 'tx-s', 'end')}
      ${T(150, 172, 'じかん', 'tx')}
      ${T(160, 218, 'ちゅうじと はなの おくを つなぐ くだ', 'tx')}`
  };

  F['et-length'] = {
    alt: 'おとなの じかんの ながさは 31から 40ミリで、へいきん 36ミリ。ものさしと くらべる',
    box: '0 0 320 160',
    svg: `<path d="M30 70Q160 50 290 78" style="fill:none;stroke:#3a3934;stroke-width:12.6;stroke-linecap:round"/><path d="M30 70Q160 50 290 78" style="fill:none;stroke:${C.tube};stroke-width:10;stroke-linecap:round"/>
      ${T(30, 50, 'ちゅうじ', 'tx-s')}${T(290, 58, 'はなの おく', 'tx-s')}
      <rect x="30" y="100" width="260" height="22" rx="3" style="fill:#f0e2b0"/>${ln('M30 100H290V122H30Z')}
      ${Array.from({ length: 37 }, (_, i) => `<path d="M${30 + i * 260 / 36} 100v${i % 10 === 0 ? 10 : i % 5 === 0 ? 7 : 4}" style="stroke:#3a3934;stroke-width:1"/>`).join('')}
      ${T(30, 138, '0', 'tx-s')}${T(30 + 260 * 10 / 36, 138, '10', 'tx-s')}${T(30 + 260 * 20 / 36, 138, '20', 'tx-s')}${T(30 + 260 * 30 / 36, 138, '30', 'tx-s')}
      ${T(160, 24, 'おとなで へいきん 36ミリ', 'tx')}${T(160, 156, '（31〜40ミリ）', 'tx-s')}`
  };

  // とじて いる くだと、ひらいた くだ
  const tubeLine = (x, y, open, w = 120) => open
    ? `<path d="M${x} ${y}H${x + w}" style="stroke:#3a3934;stroke-width:16.6;stroke-linecap:round"/><path d="M${x} ${y}H${x + w}" style="stroke:${C.tube};stroke-width:14;stroke-linecap:round"/><path d="M${x + 6} ${y}H${x + w - 6}" style="stroke:#fbfaf5;stroke-width:6;stroke-linecap:round"/>`
    : `<path d="M${x} ${y}H${x + w}" style="stroke:#3a3934;stroke-width:16.6;stroke-linecap:round"/><path d="M${x} ${y}H${x + w}" style="stroke:${C.tube};stroke-width:14;stroke-linecap:round"/><path d="M${x + 6} ${y}H${x + w - 6}" style="stroke:${C.tubeD};stroke-width:1.6"/>`;
  F['et-open'] = {
    alt: 'うえ：ふだんの じかんは ぴったり とじて いる。した：つばを のみこむときや あくびの ときだけ ひらいて、くうきが とおる',
    box: '0 0 320 190',
    svg: `${T(20, 34, 'ふだん：とじて いる', 'tx', 'start')}${tubeLine(40, 62, false, 220)}
      ${T(20, 112, 'ごっくん・あくび：ひらく', 'tx', 'start')}${tubeLine(40, 142, true, 220)}
      ${A('M240 142H70', C.gray, 2)}
      ${T(150, 178, 'そとの くうきが ちゅうじへ', 'tx-s')}`
  };

  // こまくが うちがわへ おされる
  F['et-drum'] = {
    alt: 'ちゅうじの なかの きあつが そとの きあつより ひくいと、そとから おされて こまくが うちがわへ ふくらむ。これが みみの ツーンの しょうたい',
    box: '0 0 320 200',
    svg: `<rect x="160" y="40" width="120" height="120" rx="6" style="fill:${C.air}"/>${ln('M160 40H274Q280 40 280 46V154Q280 160 274 160H160')}
      <path d="M160 40Q186 100 160 160" style="fill:none;stroke:${C.drum};stroke-width:5;stroke-linecap:round"/>
      ${[70, 100, 130].map(y => A(`M70 ${y}H${y === 100 ? 150 : 140}`, C.red, 3)).join('')}
      ${T(80, 36, 'そとの きあつ', 'tx')}${T(80, 150, 'つよく おす', 'tx-s')}
      ${T(226, 100, 'ちゅうじ', 'tx')}${T(226, 118, 'きあつが ひくい', 'tx-s')}
      ${T(186, 186, 'こまくが へこむ → ツーン', 'tx')}`
  };

  // ひこうきの なかは やまの うえ
  F['et-cabin'] = {
    alt: 'たかい ところを とぶ ひこうきの なかの きあつは やく 0.8きあつで、ひょうこう やく 2000メートルの やまの うえと おなじ。きあつが かわるのは りりくの あとと ちゃくりくの まえの 15〜30ぷん',
    box: '0 0 320 200',
    svg: `<path d="M10 180L90 70L120 100L160 50L230 180Z" style="fill:#b7c9a8"/>${ln('M10 180L90 70L120 100L160 50L230 180Z')}
      <path d="M150 60L160 50L172 66Z" style="fill:#fffdf8"/>
      <g transform="translate(212 52)"><path d="M0 0H80Q96 0 96 8Q96 16 80 16H0Q-8 16 -8 8Q-8 0 0 0Z" style="fill:#fffdf8"/>${ln('M0 0H80Q96 0 96 8Q96 16 80 16H0Q-8 16 -8 8Q-8 0 0 0Z')}
        <path d="M40 8L20 34H34L60 8Z" style="fill:#cde2e8"/>${ln('M40 8L20 34H34L60 8Z')}<path d="M0 0L-8 -14H4L14 0Z" style="fill:#cde2e8"/>${ln('M0 0L-8 -14H4L14 0Z')}
        ${[16, 28, 40, 52, 64].map(x => `<circle cx="${x}" cy="7" r="2" style="fill:#6a98bd"/>`).join('')}</g>
      ${dash('M206 60L172 60')}
      ${T(266, 104, 'きないは', 'tx')}${T(266, 122, 'やく 0.8きあつ', 'tx')}
      ${T(266, 146, '2000メートルの', 'tx-s')}${T(266, 160, 'やまと おなじ', 'tx-s')}
      ${T(160, 196, 'のぼりと くだりの 15〜30ぷんに かわる', 'tx-s')}`
  };

  F['et-updown'] = {
    alt: 'ひこうきの とびかた。のぼる ときに こまる ことは めったに なく、こまるのは たいてい おりる とき',
    box: '0 0 320 180',
    svg: `<path d="M20 150Q60 150 100 60H220Q260 150 300 150" style="fill:none;stroke:#8a8f94;stroke-width:3;stroke-dasharray:6 5"/>
      <path d="M20 160H300" style="stroke:#3a3934;stroke-width:1.4"/>
      ${T(30, 30, 'のぼる', 'tx', 'start')}${T(30, 46, 'めったに こまらない', 'tx-s', 'start')}${ok(30, 70, 9)}
      ${T(290, 30, 'おりる', 'tx', 'end')}${T(290, 46, 'たいてい ここ', 'tx-s', 'end')}
      <circle cx="260" cy="104" r="14" style="fill:#f3d9c2"/>${ln('M246 104a14 14 0 1 0 28 0a14 14 0 1 0 -28 0')}${T(260, 109, '！', 'tx')}`
  };

  F['et-lock'] = {
    alt: 'おりる ときは そとの きあつが あがり、ちゅうじの なかが そとより ひくく なる。その さで、じかんが ぎゅっと とじた まま に なる。つばを のんで あけて やる',
    box: '0 0 320 190',
    svg: `<rect x="20" y="40" width="90" height="90" rx="6" style="fill:${C.air}"/>${ln('M20 40H104Q110 40 110 46V124Q110 130 104 130H20Z')}
      ${T(65, 84, 'ちゅうじ', 'tx-k')}${T(65, 102, 'ひくい', 'tx-s')}
      ${tubeLine(110, 120, false, 160)}
      ${[150, 200, 250].map(x => A(`M${x} 70V108`, C.red, 2.6) + A(`M${x} 172V134`, C.red, 2.6)).join('')}
      ${T(200, 50, 'そとの きあつが たかい', 'tx-s')}
      ${T(190, 188, 'くだが とじた まま', 'tx')}`
  };

  F['et-cold'] = {
    alt: 'かぜや アレルギーで はなの ねんまくが はれると、じかんの いりぐちが ふさがって ひらかなく なる',
    box: '0 0 320 194',
    svg: `${T(80, 30, 'ふつう', 'tx')}${T(240, 30, 'かぜの とき', 'tx')}
      <rect x="20" y="50" width="120" height="90" rx="10" style="fill:#f6dfc4"/>${ln('M30 50H130Q140 50 140 60V130Q140 140 130 140H30Q20 140 20 130V60Q20 50 30 50Z')}
      <circle cx="80" cy="95" r="16" style="fill:#3a3934"/>${ok(80, 156, 8)}
      <rect x="180" y="50" width="120" height="90" rx="10" style="fill:#f6dfc4"/>${ln('M190 50H290Q300 50 300 60V130Q300 140 290 140H190Q180 140 180 130V60Q180 50 190 50Z')}
      <circle cx="240" cy="95" r="16" style="fill:#3a3934"/>
      <path d="M216 74Q240 66 264 74Q270 95 264 116Q240 124 216 116Q210 95 216 74Z" style="fill:#e3aab2"/>${ln('M216 74Q240 66 264 74Q270 95 264 116Q240 124 216 116Q210 95 216 74Z')}
      ${no(240, 156, 8)}
      ${T(80, 182, 'くだの いりぐち', 'tx-s')}${T(240, 182, 'はれて ふさがる', 'tx-s')}`
  };

  F['et-swallow'] = {
    alt: 'ツーンと したら：1 つばを のみこむ、2 あくびを する、3 それでも だめなら はなを つまんで、はなから そっと いきを おくる（みみぬき）。つよく しない',
    box: '0 0 320 190',
    svg: `${badge(20, 30, 1, C.green)}${T(38, 35, 'つばを ごっくん', 'tx', 'start')}
      ${badge(20, 80, 2, C.green)}${T(38, 85, 'あくびを する', 'tx', 'start')}
      ${badge(20, 130, 3, '#e09d62')}${T(38, 128, 'はなを つまんで', 'tx', 'start')}${T(38, 146, 'そっと いきを おくる', 'tx', 'start')}
      ${headSide(250, 110, 0.8)}
      ${T(160, 182, 'つよく しない', 'tx-s')}`
  };

  F['et-baby'] = {
    alt: 'あかちゃんは じぶんで みみぬきが できないので、ミルクを のませたり おしゃぶりを くわえさせたり する。のみこむ たびに じかんが ひらく',
    box: '0 0 320 190',
    svg: `${headSide(110, 104, 1.1, { baby: true })}
      <g transform="translate(196 92) rotate(-12)"><rect x="0" y="-12" width="70" height="24" rx="8" style="fill:#fffdf8"/>${ln('M8 -12H62Q70 -12 70 -4V4Q70 12 62 12H8Q0 12 0 4V-4Q0 -12 8 -12Z')}
        <rect x="6" y="-8" width="44" height="16" rx="4" style="fill:#fffdf8"/><path d="M6 -2H50V8H6Z" style="fill:#f6f1e3"/>
        <path d="M0 -6Q-14 -4 -16 0Q-14 4 0 6Z" style="fill:#e5b844"/>${ln('M0 -6Q-14 -4 -16 0Q-14 4 0 6Z')}</g>
      ${T(250, 50, 'ごくごく', 'tx')}
      ${T(160, 184, 'のみこむ たびに くだが ひらく', 'tx')}`
  };

  // こどもと おとなの くだの かたむき
  F['et-angle'] = {
    alt: 'うまれた ばかりの あかちゃんの じかんは すいへいから やく 10ど しか かたむいて いない。おとなは 30〜40ど かたむいて いる。こどもの くだは ぜんたいが みじかい',
    box: '0 0 320 190',
    svg: `${T(80, 30, 'あかちゃん', 'tx')}${T(240, 30, 'おとな', 'tx')}
      <path d="M20 80H140" style="stroke:#9a948a;stroke-width:1.2;stroke-dasharray:4 4"/>
      <path d="M30 80L120 96" style="stroke:#3a3934;stroke-width:10.6;stroke-linecap:round"/><path d="M30 80L120 96" style="stroke:${C.tube};stroke-width:8;stroke-linecap:round"/>
      ${T(80, 130, 'やく 10ど', 'tx')}${T(80, 148, 'ほぼ よこ', 'tx-s')}
      <path d="M180 60H300" style="stroke:#9a948a;stroke-width:1.2;stroke-dasharray:4 4"/>
      <path d="M190 60L290 126" style="stroke:#3a3934;stroke-width:10.6;stroke-linecap:round"/><path d="M190 60L290 126" style="stroke:${C.tube};stroke-width:8;stroke-linecap:round"/>
      ${T(240, 150, '30〜40ど', 'tx')}
      ${T(30, 66, 'みみ', 'tx-s')}${T(190, 46, 'みみ', 'tx-s')}
      ${T(160, 182, 'こどもの くだは みじかい', 'tx-s')}`
  };

  F['et-kids'] = {
    alt: 'あかちゃんや ちいさな こは じかんが ちいさいので、ひこうきで みみが いたく なりやすい',
    box: '0 0 320 210',
    svg: `${headSide(90, 110, 0.85, { baby: true })}${headSide(235, 106, 1.15)}
      ${T(90, 204, 'ちいさな くだ', 'tx-s')}${T(235, 204, 'おとなの くだ', 'tx-s')}
      ${T(90, 30, 'いたく なりやすい', 'tx')}`
  };

  F['et-diver'] = {
    alt: 'みずに もぐる ダイバーも、ふかく もぐるほど まわりの あつりょくが あがるので、ひこうきが おりる ときと おなじ ことが おきる',
    box: '0 0 320 200',
    svg: `<rect x="10" y="30" width="300" height="160" style="fill:#cde2e8"/><path d="M10 30q15 -6 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0" style="fill:none;stroke:#6a98bd;stroke-width:2"/>
      <g transform="translate(140 120) rotate(30)"><ellipse cx="0" cy="0" rx="34" ry="12" style="fill:#3a3934"/><circle cx="38" cy="-2" r="11" style="fill:${C.skin}"/>${ln('M27 -2a11 11 0 1 0 22 0a11 11 0 1 0 -22 0')}<rect x="-20" y="-20" width="30" height="10" rx="4" style="fill:#e5b844"/></g>
      ${A('M60 60V170', C.red, 2.6)}${T(60, 54, 'ふかい ほど', 'tx-s')}
      ${[90, 130, 170].map((y, i) => `<path d="M${250 - i * 8} ${y}h${30 + i * 16}" style="stroke:${C.red};stroke-width:${1.5 + i};stroke-linecap:round"/>`).join('')}
      ${T(270, 72, 'おす ちから', 'tx-s')}`
  };

  F['et-look'] = {
    alt: 'みてみよう。ひこうきや たかい ビルの エレベーターで、のぼる ときと おりる ときの どちらで みみが ツーンと するか よそうして くらべる。みみぬきは つよく しない',
    box: '0 0 320 190',
    svg: `<rect x="30" y="30" width="90" height="130" rx="6" style="fill:#d9dde0"/>${ln('M36 30H114Q120 30 120 36V154Q120 160 114 160H36Q30 160 30 154V36Q30 30 36 30Z')}
      <path d="M75 30V160" style="stroke:#3a3934;stroke-width:1.4"/>
      ${A('M150 120V60', C.green, 3)}${T(150, 140, 'のぼり', 'tx-s')}
      ${A('M200 60V120', C.red, 3)}${T(200, 140, 'くだり', 'tx-s')}
      ${T(250, 96, 'どっち？', 'tx-b')}
      ${T(160, 182, 'ツーンと したら ごっくん', 'tx')}`
  };
})();
