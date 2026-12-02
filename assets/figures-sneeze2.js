// くしゃみ（2）: きほん（はなの しごと・せきとの ちがい）と、よくある ごかい
// すう いきは あお、だす いきは オレンジ、しらせは きいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const IN = '#6a98bd';
  const OUT = '#e09d62';
  const NERVE = '#e5b844';
  const RED = '#c9634e';
  const GRAY = '#8c979b';
  const GREEN = '#2e8a63';
  const go = (d, col, w = 3.5, dash = '') => {
    // M x y H x2 / M x y V y2 を L に なおして から やじるしの むきを きめる
    d = d.replace(/^M(-?[\d.]+) (-?[\d.]+)([HV])(-?[\d.]+)$/, (_, x, y, k, v) => (k === 'H' ? `M${x} ${y}L${v} ${y}` : `M${x} ${y}L${x} ${v}`));
    const n = d.match(/-?\d+(\.\d+)?/g).map(Number);
    const x2 = n[n.length - 2], y2 = n[n.length - 1], x1 = n[n.length - 4], y1 = n[n.length - 3];
    const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), si = Math.sin(a);
    const L = 9 + w * 1.4, H = 4 + w;
    const tx = x2 + c * L * 0.5, ty = y2 + si * L * 0.5, bx = tx - c * L, by = ty - si * L;
    const head = `<path d="M${tx.toFixed(1)} ${ty.toFixed(1)}L${(bx - si * H).toFixed(1)} ${(by + c * H).toFixed(1)}L${(bx + si * H).toFixed(1)} ${(by - c * H).toFixed(1)}Z" style="fill:${col};stroke:none"/>`;
    return `<path d="${d}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round${dash ? `;stroke-dasharray:${dash}` : ''}"/>${head}`;
  };
  const line = (d, col, w = 3.5, dash = '') => `<path d="${d}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round${dash ? `;stroke-dasharray:${dash}` : ''}"/>`;
  const ok = (x, y, r = 11) => `<circle class="green" cx="${x}" cy="${y}" r="${r}"/><path d="M${x - r * 0.45} ${y}l${r * 0.35} ${r * 0.38} ${r * 0.6}-${r * 0.7}" style="fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round"/>`;
  const cross = (x, y, r = 9) => `<path d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" style="stroke:${RED};stroke-width:4;stroke-linecap:round"/>`;
  const dust = (pts, cls = 'gray', r = 2.6) => pts.map(([x, y]) => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}" style="stroke:none"/>`).join('');
  const pollen = (x, y, r = 6) => {
    let d = '';
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; d += `M${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}l${(Math.cos(a) * 3).toFixed(1)} ${(Math.sin(a) * 3).toFixed(1)}`; }
    return `<circle class="yellow" cx="${x}" cy="${y}" r="${r}"/><path d="${d}" style="stroke:#b08a2a;stroke-width:1.6;stroke-linecap:round"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/>`;
  };
  const card = (x, y, w, h, cls = 'white') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/>`;
  // よこむきの かお（みぎむき）。(0,0) が あたまの まんなか。はなの さきは (48,0)、くちは (38,21)
  const head = (x, y, s = 1, o = {}) => {
    const face = 'M-34-4C-36-30-16-46 6-46C28-46 42-30 42-12L48 0L42 4C42 10 41 14 37 16C39 22 36 28 28 30L16 32L14 46H-16L-18 28C-28 20-33 10-34-4Z';
    const hair = o.hair || 'brown';
    const mouth = o.open ? '<ellipse class="red" cx="37" cy="21" rx="5" ry="4.5"/>' : o.o ? '<ellipse class="red" cx="38" cy="21" rx="3" ry="3"/>' : '<path class="ln thin" d="M33 21h6"/>';
    const eye = o.squint ? '<path class="ln thin" d="M21-13q5-4 10 0"/>' : '<circle class="coal" cx="26" cy="-12" r="2.6" style="stroke:none"/>';
    const tail = o.tail ? `<path class="${hair}" d="M-34-20c-16 0-20 16-14 30 2-10 6-16 14-18Z"/>` : '';
    return `<g transform="translate(${x} ${y}) scale(${s})">${tail}
      <path class="pale" d="${face}"/><path class="ln thin" d="${face}"/>
      <path class="${hair}" d="M-36-2C-40-34-14-50 8-50C30-50 46-34 42-16C34-30 18-36 2-34C-12-32-20-20-22-2Z"/>
      ${eye}${mouth}
      <ellipse class="pale" cx="-10" cy="2" rx="6" ry="9"/><ellipse class="ln thin" cx="-10" cy="2" rx="6" ry="9"/>
      ${o.sleeve ? '<path class="blue" d="M8 60C20 44 34 24 52 14C60 10 66 18 62 26C50 40 36 56 26 68Z"/><path class="ln thin" d="M8 60C20 44 34 24 52 14C60 10 66 18 62 26C50 40 36 56 26 68"/>' : ''}
      ${o.tissue ? '<path class="white" d="M34 -2L60 -6L64 34L36 34Z"/><path class="ln thin" d="M34 -2L60 -6L64 34L36 34Z"/>' : ''}
      ${o.pinch ? '<ellipse class="pale" cx="50" cy="2" rx="8" ry="11"/><ellipse class="ln thin" cx="50" cy="2" rx="8" ry="11"/><ellipse class="pale" cx="42" cy="24" rx="10" ry="7"/><ellipse class="ln thin" cx="42" cy="24" rx="10" ry="7"/>' : ''}
    </g>`;
  };
  // はなの なかの だんめん（みぎが はなの あな、ひだりが のど）
  const noseBox = (x = 0, y = 0) => `<g transform="translate(${x} ${y})">
      <path class="pale" d="M20 30H250C276 30 296 50 296 76C296 102 276 122 250 122H20Z"/><path class="ln thin" d="M20 30H250C276 30 296 50 296 76C296 102 276 122 250 122H20"/>
      <path class="glass" d="M20 50H246C262 50 274 62 274 76C274 90 262 102 246 102H20Z"/><path class="ln thin" d="M20 50H246C262 50 274 62 274 76C274 90 262 102 246 102H20"/>
    </g>`;
  const blast = (x, y, s = 1, col = OUT) => [-14, 0, 14].map((dy) => go(`M${x} ${y + dy * 0.3 * s}L${x + 44 * s} ${y + dy * s}`, col, 3)).join('');

  // ===================== きほん =====================
  F['sneeze-basics'] = {
    alt: 'はなは ふだん、くうきを あたため、しめらせ、ごみを はなみずで つかまえて のどへ はこぶ。それで おいつかないと、くしゃみで ふきとばす',
    box: '0 0 320 200',
    svg: `
      ${T(80, 22, 'ふだんの そうじ', 'tx')}${T(240, 22, 'おくのて', 'tx')}
      <path class="ln thin" d="M160 34v140" style="stroke-dasharray:3 4"/>
      ${head(70, 108, 0.95, { tail: true })}
      ${dust([[122, 106], [130, 100]])}${go('M140 104L124 106', IN, 3)}
      ${go('M70 150V172', '#b0835a', 2.5)}${T(80, 190, 'のどへ はこぶ', 'tx-s')}
      ${head(210, 108, 0.95, { tail: true, open: true, squint: true })}
      ${blast(260, 108, 0.9)}${dust([[302, 94], [306, 110], [298, 122]])}
      ${T(240, 190, 'ハクション！', 'tx-s')}`,
  };

  F['snzb-warm'] = {
    alt: 'はなの うちがわは ちが たくさん とおった ねんまくで、つめたい くうきを すばやく あたため、しめらせて から のどや はいへ おくる',
    box: '0 0 320 170',
    svg: `${noseBox(0, 6)}
      ${[62, 92, 122, 152, 182, 212].map((x) => line(`M${x} 44q8-4 16 0`, RED, 2)).join('')}
      ${[62, 92, 122, 152, 182, 212].map((x) => line(`M${x} 114q8 4 16 0`, RED, 2)).join('')}
      ${go('M300 82H250', IN, 4)}${go('M236 82H150', '#b6a07a', 4)}${go('M136 82H34', OUT, 4)}
      ${T(300, 22, 'つめたい くうき', 'tx-s', 'end')}
      ${T(40, 150, 'のどへ', 'tx-s', 'start')}${T(160, 150, 'ちの ながれで ぽかぽか・しっとり', 'tx-s')}`,
  };

  F['snzb-cilia'] = {
    alt: 'ねんまくの ひょうめんには みじかい け（せんもう）が びっしり はえて いて、その うえの ねばねばの はなみずに ごみが つかまる。けが うごいて、はなみずを のどの ほうへ はこぶ',
    box: '0 0 320 180',
    svg: `
      <rect class="pink" x="20" y="112" width="280" height="34" rx="6"/><rect class="ln thin" x="20" y="112" width="280" height="34" rx="6"/>
      ${Array.from({ length: 22 }, (_, i) => { const x = 30 + i * 12.4; return line(`M${x} 112q-4-10 -1-20`, '#b48a7a', 2); }).join('')}
      <path d="M20 84C80 76 240 76 300 84V94H20Z" style="fill:#cde2e8;opacity:.9"/><path class="ln thin" d="M20 84C80 76 240 76 300 84"/>
      ${dust([[90, 84], [150, 82], [212, 84], [250, 83]], 'coal', 3)}
      ${go('M260 60H70', '#b0835a', 3.5)}
      ${T(160, 46, 'のどの ほうへ はこぶ', 'tx')}
      ${T(300, 172, 'せんもう（みじかい け）', 'tx-s', 'end')}${T(20, 172, 'はなみずに ごみ', 'tx-s', 'start')}`,
  };

  F['snzb-smell'] = {
    alt: 'はなの なかの うえの ほうに、においの センサー「きゅうねんまく」が ある',
    box: '0 0 320 190',
    svg: `${head(140, 110, 1.4)}
      <path d="M150 74C170 66 190 66 204 72" style="fill:none;stroke:${NERVE};stroke-width:7;stroke-linecap:round"/>
      ${go('M296 50L212 70', GRAY, 2, '4 4')}
      ${T(298, 40, 'においの センサー', 'tx', 'end')}${T(298, 182, 'はなの なかの うえの ほう', 'tx-s', 'end')}
      ${[0, 1, 2].map((i) => line(`M${246 + i * 10} ${104 - i * 4}q6-6 0-12q-6-6 0-12`, '#8f83bf', 2)).join('')}`,
  };

  F['snzb-backup'] = {
    alt: 'せんもうは はなみずを ゆっくり はこぶ。じゃまものが おおくて まにあわない ときは、くしゃみで いっきに そとへ ふきとばす',
    box: '0 0 320 200',
    svg: `
      ${card(12, 14, 296, 74)}
      ${T(24, 38, 'ふだん：せんもうが ゆっくり', 'tx', 'start')}
      ${go('M210 64H70', '#b0835a', 3)}${dust([[230, 64], [242, 60]], 'coal', 3)}
      ${card(12, 106, 296, 80, 'pale')}
      ${T(24, 130, 'まにあわない：くしゃみ', 'tx-k', 'start')}
      ${dust([[60, 158], [74, 152], [88, 162], [102, 154], [80, 168], [96, 170], [66, 170]], 'coal', 3)}
      ${go('M120 160H280', OUT, 5)}`,
  };

  F['snzb-vs-cough'] = {
    alt: 'くしゃみと せきの ちがい。くしゃみは はなの ねんまくから はじまり、さんさしんけいが しらせて、はなから いきが でる。せきは のどや きかんから はじまり、めいそうしんけいが しらせて、くちから いきが でる',
    box: '0 0 320 230',
    svg: `
      ${T(80, 22, 'くしゃみ', 'tx-b')}${T(240, 22, 'せき', 'tx-b')}
      <path class="ln thin" d="M160 34v186" style="stroke-dasharray:3 4"/>
      ${head(66, 96, 0.9, { tail: true, squint: true })}
      <circle cx="104" cy="94" r="9" style="fill:${NERVE};opacity:.6"/>
      ${go('M114 92L150 86', OUT, 3.5)}
      ${head(220, 96, 0.9, { open: true, squint: true, hair: 'coal' })}
      <circle cx="226" cy="140" r="9" style="fill:${NERVE};opacity:.6"/>
      ${go('M260 116L300 120', OUT, 3.5)}
      ${T(80, 168, 'はじまり：はな', 'tx-s')}${T(240, 168, 'はじまり：のど・きかん', 'tx-s')}
      ${T(80, 188, 'さんさしんけい', 'tx-s')}${T(240, 188, 'めいそうしんけい', 'tx-s')}
      ${T(80, 208, 'でぐち：はな', 'tx-s')}${T(240, 208, 'でぐち：くち', 'tx-s')}`,
  };

  F['snzb-nose-exit'] = {
    alt: 'くしゃみでは、ためる ときに のどちんこが さがって はなの おくへの みちを いちど ふさぐ。こえの とびらが ひらくと、くうきが はなから いっきに でる',
    box: '0 0 320 190',
    svg: `
      ${T(80, 22, 'ためる', 'tx')}${T(240, 22, 'ドカン', 'tx')}
      <path class="ln thin" d="M160 34v140" style="stroke-dasharray:3 4"/>
      ${head(70, 104, 0.95, { tail: true })}
      <path d="M78 92C76 98 76 104 78 108" style="fill:none;stroke:${RED};stroke-width:6;stroke-linecap:round"/>
      ${T(80, 176, 'のどちんこで ふさぐ', 'tx-s')}
      ${head(214, 104, 0.95, { tail: true, squint: true })}
      ${blast(262, 104, 0.85)}
      ${T(240, 176, 'はなから いっきに', 'tx-s')}`,
  };

  F['snzb-pollen-order'] = {
    alt: 'かふんが はなに はいると、すぐに くしゃみと はなみず、すこし おくれて はなづまりが おこる',
    box: '0 0 320 150',
    svg: `
      ${go('M20 70H300', GRAY, 2.5)}
      ${pollen(30, 40, 8)}${T(30, 100, 'かふん', 'tx-s')}
      <circle class="orange" cx="120" cy="70" r="12"/>${T(120, 40, 'すぐ', 'tx-s')}${T(120, 104, 'くしゃみ', 'tx-s')}${T(120, 120, 'はなみず', 'tx-s')}
      <circle class="blue" cx="240" cy="70" r="12"/>${T(240, 40, 'すこし あと', 'tx-s')}${T(240, 104, 'はなづまり', 'tx-s')}`,
  };

  F['snzb-histamine'] = {
    alt: 'かふんしょうの ひとの はなでは、かふんに はんのうして からだの なかから ヒスタミンが でて、ねんまくの しんけいを しげきし、くしゃみが おこる。こうヒスタミンやくは、ヒスタミンが でても しょうじょうが でないように する',
    box: '0 0 320 200',
    svg: `
      <rect class="pink" x="14" y="110" width="292" height="30" rx="6"/><rect class="ln thin" x="14" y="110" width="292" height="30" rx="6"/>
      ${pollen(46, 60, 9)}${go('M58 72L82 100', GRAY, 2.5)}
      <circle class="purple" cx="110" cy="125" r="11"/><circle class="ln thin" cx="110" cy="125" r="11"/>
      ${[[140, 100], [152, 90], [164, 102]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" style="fill:#e5b844"/>`).join('')}
      ${line('M200 126C220 120 236 132 256 124C270 118 286 124 300 120', NERVE, 4)}
      ${go('M176 100L204 116', NERVE, 2.5)}
      ${T(152, 74, 'ヒスタミン', 'tx-s')}${T(110, 164, 'からだの さいぼう', 'tx-s')}${T(256, 164, 'しんけい', 'tx-s')}
      ${T(256, 82, 'くしゃみ！', 'tx')}${T(160, 190, 'くすり：でても しょうじょうが でない', 'tx-s')}`,
  };

  F['snzb-bath'] = {
    alt: 'おふろ あがりに からだが ひえると くしゃみが でて、その すぐ あとから みずのような はなみずが でる',
    box: '0 0 320 190',
    svg: `
      <path class="glass" d="M14 120H120V160C120 170 112 176 102 176H32C22 176 14 170 14 160Z"/><path class="ln thin" d="M14 120H120V160C120 170 112 176 102 176H32C22 176 14 170 14 160Z"/>
      ${[0, 1, 2].map((i) => line(`M${44 + i * 22} 108q6-8 0-16q-6-8 0-16`, GRAY, 2)).join('')}
      ${go('M128 120H160', GRAY, 2.5)}
      ${head(220, 92, 0.95, { open: true, squint: true, tail: true })}
      ${blast(268, 92, 0.7)}
      <path d="M262 110q4 10 0 18q-4-8 0-18Z" style="fill:#6a98bd"/>
      ${T(66, 30, 'おふろ あがり', 'tx')}${T(240, 30, 'ひえて くしゃみ', 'tx')}
      ${T(240, 170, 'すぐ あとに はなみず', 'tx-s')}`,
  };

  F['snzb-look'] = {
    alt: 'みてみよう：くしゃみは はなから、せきは くちから。かぞくの くしゃみと せきで、いきが どこから でるか くらべる。はなに ゆびや ものを いれない',
    box: '0 0 320 200',
    svg: `
      ${T(80, 22, 'くしゃみ', 'tx')}${T(240, 22, 'せき', 'tx')}
      <path class="ln thin" d="M160 34v130" style="stroke-dasharray:3 4"/>
      ${head(66, 98, 0.9, { tail: true, squint: true })}
      <circle cx="112" cy="98" r="16" style="fill:none;stroke:${OUT};stroke-width:3;stroke-dasharray:4 3"/>
      ${head(220, 98, 0.9, { open: true, squint: true, hair: 'coal' })}
      <circle cx="254" cy="118" r="16" style="fill:none;stroke:${OUT};stroke-width:3;stroke-dasharray:4 3"/>
      ${T(80, 162, 'はな？', 'tx-s')}${T(240, 162, 'くち？', 'tx-s')}
      ${T(160, 190, 'はなに ゆびや ものを いれない', 'tx-s')}`,
  };

  // ===================== よくある ごかい =====================
  F['sneeze-myths'] = {
    alt: 'くしゃみの うわさ：めが とびだす？ しんぞうが とまる？ びょうそく 100メートル？ どれも ほんとうでは ない',
    box: '0 0 320 200',
    svg: `
      ${head(160, 110, 1.1, { open: true, squint: true, tail: true })}
      ${card(8, 14, 104, 44)}${T(60, 42, 'めが とびだす？', 'tx-s')}
      ${card(208, 14, 104, 44)}${T(260, 42, 'しんぞうが？', 'tx-s')}
      ${card(8, 150, 104, 44)}${T(60, 178, 'びょうそく100m？', 'tx-s')}
      ${card(208, 150, 104, 44)}${T(260, 178, 'がまんしていい？', 'tx-s')}`,
  };

  F['snzm-eyes-close'] = {
    alt: 'くしゃみを すると、めは はんしゃで かってに とじる',
    box: '0 0 320 180',
    svg: `
      ${head(80, 96, 1, { tail: true })}${T(80, 170, 'くしゃみ まえ', 'tx-s')}
      ${go('M140 96H176', GRAY, 2.5)}
      ${head(234, 96, 1, { tail: true, squint: true, open: true })}
      <circle cx="262" cy="83" r="14" style="fill:none;stroke:${OUT};stroke-width:2.5;stroke-dasharray:4 3"/>
      ${T(240, 170, 'めが かってに とじる', 'tx-s')}`,
  };

  F['snzm-duct'] = {
    alt: 'めと くうきの とおりみちを つなぐのは、なみだを はなへ ながす ほそい くだ（びるいかん）だけ。くしゃみの くうきが めを おしだす みちは ない',
    box: '0 0 320 210',
    svg: `${head(130, 106, 1.5)}
      <path d="M170 92C176 104 180 112 188 120" style="fill:none;stroke:${IN};stroke-width:4;stroke-linecap:round;stroke-dasharray:5 3"/>
      ${go('M300 56L180 94', GRAY, 2, '4 4')}
      ${T(304, 44, 'なみだの くだ（びるいかん）', 'tx-s', 'end')}
      ${T(160, 202, 'めが とびだす みちは ない', 'tx')}`,
  };

  F['snzm-heart'] = {
    alt: 'くしゃみを すると むねの なかの あつりょくが あがって しんぞうが いっしゅん おされ、リズムが いっしゅん みだれる。でも しんぞうは とまらない',
    box: '0 0 320 180',
    svg: `
      <path class="red" d="M80 66C80 46 104 40 116 58C128 40 152 46 152 66C152 90 116 112 116 112C116 112 80 90 80 66Z"/>
      ${go('M50 76L74 80', GRAY, 2.5)}${go('M182 76L158 80', GRAY, 2.5)}
      ${T(116, 140, 'むねが ぎゅっ', 'tx-s')}
      <path d="M180 70H214L222 52L232 92L242 60L250 70H306" style="fill:none;stroke:${RED};stroke-width:3;stroke-linecap:round;stroke-linejoin:round"/>
      ${T(244, 120, 'リズムが いっしゅん ゆれる', 'tx-s')}
      ${T(160, 168, 'とまらない', 'tx')}`,
  };

  F['snzm-100'] = {
    alt: '「びょうそく 100メートル」は 20せいき なかばの ウェルズの すうじ。しずくの できかたの しきから おしはかった もので、じっけんしつで はかった ことは なかった',
    box: '0 0 320 170',
    svg: `
      ${card(16, 20, 288, 70)}
      ${T(160, 50, 'びょうそく 100メートル？', 'tx-b')}
      ${T(160, 74, 'しきから おしはかった すうじ', 'tx-s')}
      <path class="ln" d="M60 112H260" style="stroke-dasharray:6 5"/>
      ${T(160, 140, 'はかって いなかった', 'tx')}
      ${T(160, 160, '20せいき なかば・ウェルズ', 'tx-s')}`,
  };

  F['snzm-tang'] = {
    alt: '2013ねん、タンたちは 6にんの くしゃみを 1びょうに 2000コマの カメラで とった。くうきの かげが みえたのは 0.6メートルさきまで、いちばん はやくて びょうそく 4.5メートル',
    box: '0 0 320 190',
    svg: `
      ${head(56, 96, 0.85, { open: true, squint: true, tail: true })}
      <path d="M104 98C140 76 180 74 230 90C200 104 150 118 104 104Z" style="fill:${OUT};opacity:.35"/>
      <path d="M100 150H244" style="stroke:#5b5a52;stroke-width:2"/><path d="M100 144v12M244 144v12" style="stroke:#5b5a52;stroke-width:2"/>
      ${T(172, 172, '0.6メートル', 'tx')}
      <rect class="gray" x="262" y="40" width="44" height="30" rx="5"/><circle class="coal" cx="276" cy="55" r="9"/>
      ${T(284, 90, '1びょうに', 'tx-s')}${T(284, 104, '2000コマ', 'tx-s')}
      ${T(172, 50, 'びょうそく 4.5m', 'tx')}`,
  };

  F['snzm-bourouiba'] = {
    alt: 'ブルイバは、くしゃみのような つよい いきでは、いちばん はやい ときで びょうそく 10〜30メートルに なる ことが あると かいた。はかりかたが ちがうと、すうじも かわる',
    box: '0 0 320 170',
    svg: `${head(60, 90, 0.85, { open: true, squint: true, tail: true })}
      <path d="M106 92C150 64 220 60 300 80C250 110 170 124 106 100Z" style="fill:${OUT};opacity:.3"/>
      ${go('M112 92L180 84', OUT, 4)}
      ${T(220, 40, 'いちばん はやい とき', 'tx-s')}${T(220, 140, 'びょうそく 10〜30m', 'tx')}
      ${T(160, 164, 'はかりかたで すうじが かわる', 'tx-s')}`,
  };

  F['snzm-speeds'] = {
    alt: 'くしゃみの はやさの すうじ くらべ。ウェルズは びょうそく 100メートル（はかって いない）、ブルイバは 10〜30メートル（いちばん はやい とき）、タンたちは 4.5メートル（6にんを とって はかった）',
    box: '0 0 320 190',
    svg: (() => {
      const sc = 2.2, x0 = 90;
      const bar = (y, v, v2, label, sub, cls) => `${T(82, y + 12, label, 'tx-s', 'end')}
        <rect class="${cls}" x="${x0}" y="${y}" width="${(v2 || v) * sc}" height="18" rx="4" ${v2 ? 'opacity=".45"' : ''}/>
        ${v2 ? `<rect class="${cls}" x="${x0}" y="${y}" width="${v * sc}" height="18" rx="4"/>` : ''}
        ${T(x0 + (v2 || v) * sc + 6, y + 13, sub, 'tx-s', 'start')}`;
      return `${bar(24, 100, 0, 'ウェルズ', '', 'gray')}${T(304, 64, '100m（はかって いない）', 'tx-s', 'end')}
        ${bar(84, 10, 30, 'ブルイバ', '10〜30m', 'orange')}
        ${bar(134, 4.5, 0, 'タンたち', '4.5m', 'blue')}
        ${T(160, 182, '1びょうに すすむ きょり', 'tx-s')}`;
    })(),
  };

  F['snzm-hold-2018'] = {
    alt: 'はなを つまんで くちを とじて くしゃみを とめると、のどの おくを けがする ことが ある。2018ねんに ほうこくされた',
    box: '0 0 320 180',
    svg: `${head(120, 96, 1.2, { pinch: true, squint: true, tail: true })}
      ${cross(262, 60, 14)}
      ${T(262, 110, 'はなと くちを', 'tx')}${T(262, 130, 'ふさがない', 'tx')}
      ${T(160, 172, '2018ねんの ほうこく', 'tx-s')}`,
  };

  F['snzm-hold-2023'] = {
    alt: '2023ねん、かふんしょうで くるまを うんてん して いた ひとが、はなを つまんで くちを とじて くしゃみを とめ、きかんに 2ミリ×2ミリの あなが あいた',
    box: '0 0 320 190',
    svg: `${head(80, 90, 1, { pinch: true, squint: true, hair: 'coal' })}
      <path d="M66 136V178" style="stroke:#b48a7a;stroke-width:10;stroke-linecap:round;opacity:.6"/>
      <circle cx="66" cy="160" r="4" style="fill:${RED}"/>
      ${go('M200 150L80 160', GRAY, 2, '4 4')}
      ${T(206, 140, 'きかんに', 'tx', 'start')}${T(206, 160, '2ミリの あな', 'tx', 'start')}
      ${pollen(220, 56, 8)}${pollen(250, 44, 6)}
      ${T(240, 96, 'かふんしょうで うんてんちゅう', 'tx-s')}`,
  };

  F['snzm-sleeve'] = {
    alt: 'くしゃみは とめないで、そでの うちがわや ティッシュで くちと はなを おおって だす',
    box: '0 0 320 170',
    svg: `
      ${head(70, 86, 0.9, { sleeve: true, squint: true, tail: true })}${ok(130, 40, 10)}${T(80, 158, 'そで', 'tx')}
      ${head(220, 86, 0.9, { tissue: true, squint: true })}${ok(292, 40, 10)}${T(240, 158, 'ティッシュ', 'tx')}`,
  };

  F['snzm-look'] = {
    alt: 'みてみよう：かぞくが くしゃみを する とき、めが あいて いるか とじて いるか、よそうしてから みる。はなや くちを ふさいで とめない',
    box: '0 0 320 190',
    svg: `
      ${T(80, 26, 'よそう', 'tx')}${T(240, 26, 'たしかめる', 'tx')}
      <path class="ln thin" d="M160 38v120" style="stroke-dasharray:3 4"/>
      ${card(40, 60, 80, 70)}${T(80, 92, 'あく？', 'tx')}${T(80, 114, 'とじる？', 'tx')}
      ${head(220, 100, 0.85, { sleeve: true, squint: true, tail: true })}
      <circle cx="244" cy="90" r="13" style="fill:none;stroke:${OUT};stroke-width:2.5;stroke-dasharray:4 3"/>
      ${T(160, 182, 'はなと くちを ふさいで とめない', 'tx-s')}`,
  };
})();
