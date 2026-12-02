// ほし（2）: ほしって なに？（trivia/star-basics.md）と ほしの いろ（trivia/star-colors.md）
// きほん：ほしは じぶんで ひかる とおい たいよう → わくせいと つきは はねかえす → ひるも ほしは ある
// → めで みえる かず・とうきゅう → まちでは みえない → せいざの かたちも かわる
// いろ：ひょうめんの おんどで いろが きまる → ウィーンの へんいそく → みどりの ほしは ない → OBAFGKM
// 色の約束：よぞら＝こい あい、ひるの そら＝みずいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const W = (x, y, s, a = 'middle', size = 11) => `<text x="${x}" y="${y}" text-anchor="${a}" style="fill:#eef0f6;font:500 ${size}px 'Zen Kaku Gothic New',system-ui,sans-serif">${s}</text>`;
  const K = (x, y, s, a = 'middle', size = 11) => `<text x="${x}" y="${y}" text-anchor="${a}" style="fill:#2a2924;font:500 ${size}px 'Zen Kaku Gothic New',system-ui,sans-serif">${s}</text>`;
  const SKY = '#1b2440';
  const DAY = '#a9cfe3';
  const STAR = '#f3d36b';
  const INK = '#5b5a52';
  const GRAY = '#8c979b';
  const RED = '#c9634e';
  const BLUE = '#6a98bd';
  const SKIN = '#f3d2b5';
  const SUN = '#f0b44a';
  // ほしの いろ（あか → あおじろ）
  const SC = { red: '#e0735a', orange: '#f0a35a', yellow: '#f6dc7a', white: '#f7f5ec', blue: '#bcd6f2' };

  const head = (x2, y2, x1, y1, col, w) => {
    const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), si = Math.sin(a);
    const L = 9 + w * 1.4, H = 4 + w;
    const tx = x2 + c * L * 0.5, ty = y2 + si * L * 0.5, bx = tx - c * L, by = ty - si * L;
    return `<path d="M${tx.toFixed(1)} ${ty.toFixed(1)}L${(bx - si * H).toFixed(1)} ${(by + c * H).toFixed(1)}L${(bx + si * H).toFixed(1)} ${(by - c * H).toFixed(1)}Z" style="fill:${col};stroke:none"/>`;
  };
  const go = (d, col, w = 2.4, dash = '') => {
    const n = d.match(/-?\d+(\.\d+)?/g).map(Number);
    const x2 = n[n.length - 2], y2 = n[n.length - 1], x1 = n[n.length - 4], y1 = n[n.length - 3];
    return `<path d="${d}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round${dash ? `;stroke-dasharray:${dash}` : ''}"/>${head(x2, y2, x1, y1, col, w)}`;
  };
  const line = (d, col, w = 2, dash = '') => `<path d="${d}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round${dash ? `;stroke-dasharray:${dash}` : ''}"/>`;
  const sky = (x, y, w, h, rx = 12, col = SKY) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="fill:${col}"/>`;
  const panel = (x, y, w, h, fill = '#ffffff', o = 0.9) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:${fill}" opacity="${o}"/>`;
  const star = (x, y, r = 8, col = STAR) => {
    const k = r * 0.28;
    return `<path d="M${x} ${y - r}L${x + k} ${y - k}L${x + r} ${y}L${x + k} ${y + k}L${x} ${y + r}L${x - k} ${y + k}L${x - r} ${y}L${x - k} ${y - k}Z" style="fill:${col}"/><circle cx="${x}" cy="${y}" r="${(r * 0.32).toFixed(1)}" style="fill:#fffbe6"/>`;
  };
  const dot = (x, y, r = 1.6, col = '#eef0f6') => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${col}"/>`;
  const glow = (x, y, r, col) => `<circle cx="${x}" cy="${y}" r="${r * 1.8}" style="fill:${col};opacity:.25"/><circle cx="${x}" cy="${y}" r="${r}" style="fill:${col}"/>`;
  const sun = (x, y, r = 20) => `${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return line(`M${(x + c * (r + 4)).toFixed(1)} ${(y + s * (r + 4)).toFixed(1)}L${(x + c * (r + 11)).toFixed(1)} ${(y + s * (r + 11)).toFixed(1)}`, SUN, 3); }).join('')}<circle cx="${x}" cy="${y}" r="${r}" style="fill:${SUN};stroke:#c98a2a;stroke-width:1.4"/>`;
  const eye = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 0Q0 -12 14 0Q0 12 -14 0Z" style="fill:#ffffff;stroke:${INK};stroke-width:1.6"/><circle cx="0" cy="0" r="5" style="fill:#5b4a3a"/><circle cx="1.6" cy="-1.6" r="1.6" style="fill:#ffffff"/></g>`;
  const ground = (x, y, w, h = 16) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:#3d5a45"/>`;
  const kid = (x, y, s = 1, o = {}) => {
    const shirt = o.shirt || '#e09d62';
    const L = (d, c, w) => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/>`;
    const tail = o.tail ? `<path d="M14 -116c14-4 20 8 14 22-2-8-6-12-12-14Z" style="fill:#7a5236"/>` : '';
    const arm = o.point ? L('M12 -74L30 -104', SKIN, 7) : L('M12 -74L18 -46', SKIN, 7);
    return `<g transform="translate(${x} ${y}) scale(${s})">${L('M-7 -40L-8 0', '#4d5b7a', 9)}${L('M7 -40L8 0', '#4d5b7a', 9)}
      <rect x="-15" y="-80" width="30" height="44" rx="10" style="fill:${shirt}"/>
      ${L('M-12 -74L-18 -46', SKIN, 7)}${arm}${tail}
      <circle cx="0" cy="-102" r="18" style="fill:${SKIN};stroke:#5b4a3a;stroke-width:1.4"/>
      <path d="M-18 -104C-18 -124 18 -124 18 -104C10 -114-10 -114-18 -104Z" style="fill:#7a5236"/>
      <circle cx="-6" cy="-105" r="2.2" style="fill:#33322e"/><circle cx="6" cy="-105" r="2.2" style="fill:#33322e"/>
      <ellipse cx="0" cy="-93" rx="3" ry="2.4" style="fill:#7a3a2e"/></g>`;
  };
  const warn = (y, a, b) => `<rect x="14" y="${y}" width="312" height="44" rx="10" style="fill:#fbe7d4;stroke:#e09d62;stroke-width:1.4"/>
      <path d="M38 ${y + 10}l12 22H26Z" style="fill:#e5b844;stroke:#a5832a;stroke-width:1.2"/>${K(38, y + 29, '！', 'middle', 11)}
      ${T(186, y + 18, a, 'tx-s')}${T(186, y + 36, b, 'tx-s')}`;

  // ======================= きほん =======================
  F['star-basics'] = {
    alt: 'よぞらの ほしは、たいようと おなじ「じぶんで ひかる」てんたい。とても とおいので ちいさな てんに みえる',
    box: '0 0 340 230',
    svg: `
      ${sky(0, 0, 340, 230, 14)}
      ${star(60, 46, 9)}${star(130, 30, 6)}${star(220, 60, 7)}${star(300, 34, 10)}${star(270, 110, 5)}${star(90, 120, 6)}
      ${dot(30, 90)}${dot(170, 80)}${dot(320, 150)}${dot(200, 140)}${dot(40, 170)}${dot(150, 180)}${dot(238, 150)}
      <circle cx="300" cy="34" r="26" style="fill:none;stroke:#eef0f6;stroke-width:1.2;stroke-dasharray:3 3"/>
      ${line('M282 52L214 132', '#eef0f6', 1.2, '3 3')}
      <circle cx="170" cy="170" r="48" style="fill:#2a3558;stroke:#eef0f6;stroke-width:1.2"/>
      ${sun(170, 166, 22)}
      ${W(280, 196, 'ちかくで みると', 'middle', 11)}${W(280, 212, 'たいよう', 'middle', 11)}
      ${W(60, 204, 'じぶんで ひかる', 'middle', 12)}`,
  };

  F['stb-self'] = {
    alt: 'こうせいは、なかの かくゆうごうで エネルギーを つくって、じぶんで かがやく。たいようも こうせいの ひとつで、まんなかで すいその かくゆうごうが おきて いる',
    box: '0 0 340 220',
    svg: `
      ${panel(0, 0, 340, 220, '#fdf3dc', 1)}
      <circle cx="120" cy="110" r="74" style="fill:${SUN};stroke:#c98a2a;stroke-width:1.6"/>
      <circle cx="120" cy="110" r="26" style="fill:#fff0b8;stroke:#c98a2a;stroke-width:1.2;stroke-dasharray:3 3"/>
      ${K(120, 106, 'まんなかで', 'middle', 10)}${K(120, 120, 'かくゆうごう', 'middle', 10)}
      ${go('M150 80L180 52', RED, 2.4)}${go('M150 140L180 168', RED, 2.4)}${go('M88 80L60 52', RED, 2.4)}${go('M88 140L60 168', RED, 2.4)}
      ${go('M200 110L228 110', RED, 2.6)}
      ${T(282, 92, 'ひかりと', 'tx')}${T(282, 110, 'ねつが でる', 'tx')}
      ${T(282, 150, 'たいようも', 'tx-s')}${T(282, 166, 'こうせいの ひとつ', 'tx-s')}
      ${T(120, 210, 'すいその げんしが ぶつかって かわる', 'tx-s')}`,
  };

  F['stb-near-far'] = {
    alt: 'ちきゅうから たいようまでは ひかりで やく8ふん（1おく4960まんキロ）。よぞらで いちばん あかるい シリウスまでは 8.6こうねん。1こうねんは 9ちょう4600おくキロ。シリウスは たいようより 50まんばい いじょう とおい',
    box: '0 0 340 200',
    svg: `
      ${panel(0, 0, 340, 200, '#eef3f7', 1)}
      ${line('M30 100H150', INK, 2)}${line('M150 92l8 16M160 92l8 16', INK, 1.6)}${line('M170 100H300', INK, 2, '6 5')}
      <circle cx="30" cy="100" r="9" style="fill:${BLUE};stroke:#3f6d8f;stroke-width:1.2"/>
      ${T(30, 128, 'ちきゅう', 'tx-s')}
      ${sun(100, 100, 12)}
      ${T(100, 70, 'たいよう', 'tx-s')}${T(66, 150, 'ひかりで', 'tx-s')}${T(66, 166, 'やく8ふん', 'tx')}
      ${star(306, 100, 11, '#dfe9f5')}
      ${T(300, 70, 'シリウス', 'tx-s')}${T(250, 150, 'ひかりで', 'tx-s')}${T(250, 166, '8.6ねん', 'tx')}
      ${T(170, 30, '1こうねん＝ひかりが 1ねんで すすむ みちのり', 'tx-s')}
      ${T(170, 192, 'シリウスは たいようの 50まんばい いじょう とおい', 'tx-s')}`,
  };

  F['stb-reflect'] = {
    alt: 'わくせいや つきは じぶんでは ひからず、たいようの ひかりを はねかえして ひかる。つきの あかるい ところは、たいようの ひかりが あたって いる ばしょ',
    box: '0 0 340 220',
    svg: `
      ${sky(0, 0, 340, 220, 14)}
      ${sun(40, 80, 22)}${W(40, 130, 'たいよう', 'middle', 11)}
      <circle cx="200" cy="56" r="20" style="fill:#3a3f55"/><path d="M200 36A20 20 0 0 0 200 76Z" style="fill:#f1ecd8"/>
      ${W(200, 98, 'つき', 'middle', 11)}
      <circle cx="270" cy="140" r="14" style="fill:#5a4a3a"/><path d="M270 126A14 14 0 0 0 270 154Z" style="fill:#e8b98a"/>
      ${W(270, 172, 'わくせい', 'middle', 11)}
      ${go('M70 74L176 58', STAR, 2.2)}${go('M70 92L252 136', STAR, 2.2)}
      ${go('M186 72L132 182', '#f1ecd8', 1.8, '4 3')}${go('M258 150L150 190', '#e8b98a', 1.8, '4 3')}
      ${ground(0, 196, 340, 24)}${eye(140, 196, 0.7)}
      ${W(230, 210, 'はねかえった ひかりが めに', 'middle', 10)}`,
  };

  F['stb-kinds'] = {
    alt: 'くらべる。こうせい（ほし）は じぶんで ひかり、いちも あかるさも ほとんど かわらない。わくせいは たいようの ひかりを かえし、せいざの あいだを うごく。つきも ひかりを かえし、まいにち かたちと いちが かわる',
    box: '0 0 340 220',
    svg: `
      ${panel(0, 0, 340, 220, '#eef3f7', 1)}
      ${T(70, 22, '', 'tx-s')}${T(170, 22, 'ひかりかた', 'tx-s')}${T(275, 22, 'うごき', 'tx-s')}
      ${line('M10 32H330', GRAY, 1)}${line('M10 94H330', GRAY, 1)}${line('M10 156H330', GRAY, 1)}
      <rect x="20" y="40" width="44" height="46" rx="8" style="fill:${SKY}"/>${star(42, 63, 13)}
      ${T(100, 68, 'こうせい', 'tx', 'middle')}${T(170, 68, 'じぶんで', 'tx-s')}${T(170, 82, 'ひかる', 'tx-s')}${T(275, 68, 'ほとんど', 'tx-s')}${T(275, 82, 'かわらない', 'tx-s')}
      <rect x="20" y="102" width="44" height="46" rx="8" style="fill:${SKY}"/><circle cx="42" cy="125" r="12" style="fill:#5a4a3a"/><path d="M42 113A12 12 0 0 0 42 137Z" style="fill:#e8b98a"/>
      ${T(100, 130, 'わくせい', 'tx', 'middle')}${T(170, 130, 'ひかりを', 'tx-s')}${T(170, 144, 'かえす', 'tx-s')}${go('M240 136Q262 112 300 128', INK, 2)}
      <rect x="20" y="164" width="44" height="46" rx="8" style="fill:${SKY}"/><circle cx="42" cy="187" r="12" style="fill:#3a3f55"/><path d="M42 175A12 12 0 0 1 42 199A6 12 0 0 0 42 175Z" style="fill:#f1ecd8"/>
      ${T(100, 192, 'つき', 'tx', 'middle')}${T(170, 192, 'ひかりを', 'tx-s')}${T(170, 206, 'かえす', 'tx-s')}${T(275, 192, 'かたちが', 'tx-s')}${T(275, 206, 'かわる', 'tx-s')}`,
  };

  F['stb-fixed'] = {
    alt: '「こうせい」の なまえは、みかけの いちや あかるさが ほとんど かわらない ことから、つきや わくせいと くべつして つけられた。ほしの ならびは かわらず、わくせいは その あいだを うごいて いく',
    box: '0 0 340 200',
    svg: `
      ${sky(0, 0, 166, 200, 12)}${sky(174, 0, 166, 200, 12)}
      ${W(83, 22, 'ある よる', 'middle', 12)}${W(257, 22, 'なんにちか あと', 'middle', 12)}
      ${[[40, 60], [80, 80], [120, 56], [60, 130], [110, 140]].map(p => star(p[0], p[1], 6)).join('')}
      ${[[214, 60], [254, 80], [294, 56], [234, 130], [284, 140]].map(p => star(p[0], p[1], 6)).join('')}
      ${line('M40 60L80 80L120 56M80 80L60 130M80 80L110 140', '#eef0f6', 1, '3 3')}
      ${line('M214 60L254 80L294 56M254 80L234 130M254 80L284 140', '#eef0f6', 1, '3 3')}
      <circle cx="56" cy="100" r="5" style="fill:#f3e2b0"/><circle cx="270" cy="108" r="5" style="fill:#f3e2b0"/>
      ${go('M232 104L262 107', '#f3e2b0', 1.6, '3 3')}
      ${W(83, 176, 'ならびは おなじ', 'middle', 11)}${W(257, 176, 'わくせいだけ うごく', 'middle', 11)}`,
  };

  F['stb-daytime'] = {
    alt: 'ひるまでも そらには ほしが ある。みえないのは、ほしよりも そらの ほうが あかるいから。くうきの ちいさな つぶに たいようの ひかりが あたって、いろいろな ほうこうに はねかえるので、そらが あかるく みえる',
    box: '0 0 340 220',
    svg: `
      ${sky(0, 0, 340, 220, 14, DAY)}
      ${sun(52, 50, 20)}
      ${[[180, 40], [250, 70], [300, 30], [210, 110], [290, 120]].map(p => `<g opacity=".35">${star(p[0], p[1], 7, '#ffffff')}</g>`).join('')}
      ${[[120, 120], [150, 150], [100, 170], [170, 120]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3" style="fill:#3f6d8f"/>`).join('')}
      ${go('M70 72L116 116', '#c98a2a', 2)}
      ${go('M124 124L140 104', '#3f6d8f', 1.6)}${go('M124 124L144 132', '#3f6d8f', 1.6)}${go('M150 150L132 160', '#3f6d8f', 1.6)}${go('M150 150L166 170', '#3f6d8f', 1.6)}${go('M100 170L80 152', '#3f6d8f', 1.6)}
      ${K(250, 160, 'ほしは ある', 'middle', 12)}${K(250, 178, 'でも そらが まぶしい', 'middle', 11)}
      ${K(120, 206, 'くうきの つぶで ひかりが ちらばる', 'middle', 11)}`,
  };

  F['stb-day-scope'] = {
    alt: '1とうせいの ような あかるい ほしなら、ぼうえんきょうを つかうと ひるまでも みられる。うちゅうには くうきが ないので、ひるでも そらは くろい',
    box: '0 0 340 200',
    svg: `
      ${sky(0, 0, 200, 200, 12, DAY)}${sky(208, 0, 132, 200, 12, '#0d1120')}
      ${star(150, 40, 8, '#ffffff')}
      <g transform="rotate(-38 70 150)"><rect x="40" y="138" width="90" height="22" rx="6" style="fill:#d9dbe0;stroke:${INK};stroke-width:1.4"/><rect x="126" y="134" width="14" height="30" rx="3" style="fill:#b8bcc4;stroke:${INK};stroke-width:1.2"/></g>
      ${line('M72 160L60 196M72 160L92 196', INK, 2)}
      ${line('M118 104L146 48', '#ffffff', 1.4, '3 3')}
      ${K(100, 186, 'ぼうえんきょうで', 'middle', 11)}
      ${K(150, 70, '1とうせい', 'middle', 11)}
      ${sun(274, 60, 16)}${star(236, 130, 5, '#eef0f6')}${star(310, 150, 6, '#eef0f6')}${dot(250, 170)}${dot(300, 106)}
      ${W(274, 186, 'うちゅうは ひるも くろい', 'middle', 10)}`,
  };

  F['stb-count'] = {
    alt: '1とうせいから 6とうせいまでの ほしは、そら ぜんぶで やく8600こ。ちへいせんより うえに でて いるのは はんぶんの やく4300こ。ひくい ほしは みえにくいので、いちどに みえるのは やく3000こ',
    box: '0 0 340 210',
    svg: `
      ${panel(0, 0, 340, 210, '#eef3f7', 1)}
      ${[['そら ぜんぶ', 8600, '#6a98bd'], ['ちへいせんの うえ', 4300, '#8fb5d2'], ['いちどに みえる', 3000, '#e5b844']].map((r, i) => {
        const y = 36 + i * 54, w = r[1] / 8600 * 190;
        return `${T(12, y + 4, r[0], 'tx-s', 'start')}<rect x="12" y="${y + 12}" width="${w.toFixed(1)}" height="22" rx="5" style="fill:${r[2]}"/>${T(12 + w + 8, y + 28, 'やく' + r[1] + 'こ', 'tx', 'start')}`;
      }).join('')}
      ${T(170, 200, '6とうせいまで（めで みえる いちばん くらい ほし）', 'tx-s')}`,
  };

  F['stb-magnitude'] = {
    alt: 'ほしの あかるさは「とうきゅう」で あらわす。いちばん あかるい ほしを 1とうせい、めで みえる いちばん くらい ほしを 6とうせいと した。1とう ちがうと やく2.5ばい、5とう ちがうと 100ばい。1とうせいは 21こ',
    box: '0 0 340 200',
    svg: `
      ${sky(0, 0, 340, 200, 14)}
      ${[1, 2, 3, 4, 5, 6].map((m, i) => { const x = 36 + i * 54, r = [16, 11, 8, 5.6, 4, 2.8][i]; return `${glow(x, 70, r, '#fff6d6')}${W(x, 122, m + 'とう', 'middle', 12)}`; }).join('')}
      ${go('M50 142C70 156 74 156 86 144', STAR, 1.8)}${W(70, 172, 'やく2.5ばい', 'middle', 11)}
      ${line('M36 186H306', '#eef0f6', 1.2)}${line('M36 180v12M306 180v12', '#eef0f6', 1.2)}
      ${W(220, 172, '1とうと 6とうで 100ばい', 'middle', 12)}
      ${W(36, 30, 'あかるい', 'start', 11)}${W(306, 30, 'くらい', 'end', 11)}`,
  };

  F['stb-city'] = {
    alt: 'まちの あかりの ひかりが、くうきの なかの ちりや すいてきに はねかえされて、めに とどく。だから おおきな まちでは ほしが ほとんど みえず、そら ぜんたいが しろっぽく みえる',
    box: '0 0 340 220',
    svg: `
      <rect x="0" y="0" width="166" height="220" rx="12" style="fill:#4b5470"/><rect x="174" y="0" width="166" height="220" rx="12" style="fill:${SKY}"/>
      <rect x="0" y="80" width="166" height="100" style="fill:#c9b98a;opacity:.25"/>
      ${star(40, 30, 5)}${star(120, 50, 6)}
      ${[[200, 30], [240, 50], [300, 24], [320, 70], [210, 90], [270, 100], [230, 130], [300, 140]].map((p, i) => i % 3 ? dot(p[0], p[1], 1.8) : star(p[0], p[1], 5)).join('')}
      ${dot(260, 30)}${dot(190, 60)}${dot(280, 70)}${dot(250, 160)}${dot(320, 110)}
      <rect x="10" y="150" width="36" height="50" style="fill:#2a2f3d"/><rect x="52" y="130" width="30" height="70" style="fill:#2a2f3d"/><rect x="110" y="160" width="46" height="40" style="fill:#2a2f3d"/>
      ${[[18, 160], [30, 172], [58, 140], [70, 156], [120, 170], [138, 180]].map(p => `<rect x="${p[0]}" y="${p[1]}" width="6" height="6" style="fill:#f3d36b"/>`).join('')}
      ${line('M96 200V150', '#cfd3da', 2)}<circle cx="96" cy="148" r="5" style="fill:#fff3c0"/>
      ${go('M96 140L96 96', '#fff3c0', 1.6, '3 3')}${go('M100 94L128 120', '#fff3c0', 1.4, '3 3')}${dot(98, 92, 2.4, '#e8dcc0')}
      ${ground(0, 200, 166, 20)}${ground(174, 200, 166, 20)}
      ${W(83, 214, 'まち：しろっぽい', 'middle', 11)}${W(257, 214, 'くらい ところ', 'middle', 11)}`,
  };

  F['stb-constellation'] = {
    alt: 'こうせいは とても とおいので、すうねんや すうじゅうねんでは いちが ほとんど かわらない。でも なんまんねん、なんじゅうまんねんと たつと、せいざの かたちも まるっきり かわる',
    box: '0 0 340 200',
    svg: `
      ${sky(0, 0, 340, 200, 12)}${line('M170 10V170', '#eef0f6', 1, '4 4')}
      ${W(83, 22, 'いま', 'middle', 12)}${W(257, 22, 'なんまんねんも あと', 'middle', 12)}
      ${[[30, 70], [62, 90], [96, 96], [130, 110], [140, 150], [104, 160], [70, 130]].map(p => star(p[0], p[1], 6)).join('')}
      ${line('M30 70L62 90L96 96L130 110L140 150L104 160L96 96', '#eef0f6', 1, '3 3')}
      ${[[200, 90], [240, 70], [270, 120], [316, 100], [300, 170], [250, 150], [220, 140]].map(p => star(p[0], p[1], 6)).join('')}
      ${line('M200 90L240 70L270 120L316 100L300 170L250 150L270 120', '#eef0f6', 1, '3 3')}
      ${W(170, 192, 'ほしは すこしずつ ばらばらに うごく', 'middle', 11)}`,
  };

  F['stb-halley'] = {
    alt: '1718ねん、ハレーは じぶんが はかった ほしの いちを、やく1900ねん まえの ヒッパルコスの きろくと くらべた。シリウスは やく0.5ど、アークツルスは やく1ど みなみへ ずれて いた。これを「こゆううんどう」の はっけんと いう',
    box: '0 0 340 220',
    svg: `
      ${sky(0, 0, 340, 220, 14)}
      ${W(170, 22, '1718ねん ハレーが くらべた', 'middle', 12)}
      <circle cx="90" cy="70" r="8" style="fill:none;stroke:#eef0f6;stroke-width:1.4;stroke-dasharray:3 3"/>${star(90, 104, 9, '#dfe9f5')}
      ${go('M90 80L90 92', STAR, 1.8)}${W(90, 136, 'シリウス', 'middle', 11)}${W(90, 152, 'やく0.5ど', 'middle', 12)}
      <circle cx="240" cy="56" r="8" style="fill:none;stroke:#eef0f6;stroke-width:1.4;stroke-dasharray:3 3"/>${star(240, 118, 9, '#f0b07a')}
      ${go('M240 66L240 104', STAR, 1.8)}${W(240, 150, 'アークツルス', 'middle', 11)}${W(240, 166, 'やく1ど', 'middle', 12)}
      ${line('M20 184H320', '#eef0f6', 0.8)}
      <circle cx="40" cy="202" r="6" style="fill:none;stroke:#eef0f6;stroke-width:1.4;stroke-dasharray:3 3"/>${W(52, 206, 'ヒッパルコスの きろく', 'start', 10)}
      ${star(206, 202, 6)}${W(218, 206, 'ハレーの とき', 'start', 10)}
      ${W(320, 92, 'みなみ', 'end', 10)}${go('M312 100L312 124', '#eef0f6', 1.4)}`,
  };

  F['stb-look'] = {
    alt: 'みてみよう。はれた よる、いえの まどから、いちばん あかるい ほしを 1つ みつけて、まわりに みえる ほしを かぞえる。なんこ みえるか よそうしてから。ベランダに でる ときは おとなと いっしょに、てすりには ちかづかない',
    box: '0 0 340 270',
    svg: `
      ${sky(0, 0, 340, 210, 14)}
      <rect x="20" y="16" width="300" height="150" rx="6" style="fill:none;stroke:#d9dbe0;stroke-width:6"/>${line('M170 16V166', '#d9dbe0', 4)}
      ${star(110, 70, 11)}<circle cx="110" cy="70" r="40" style="fill:none;stroke:#f3d36b;stroke-width:1.2;stroke-dasharray:4 4"/>
      ${dot(84, 50)}${dot(140, 60)}${dot(96, 100)}${dot(130, 94)}${dot(250, 50)}${dot(230, 110)}${dot(290, 90)}
      ${W(110, 136, '1、2、3…', 'middle', 12)}${W(250, 140, 'なんこ みえる？', 'middle', 12)}
      <rect x="0" y="166" width="340" height="44" style="fill:#5a4a3a"/>
      ${kid(110, 206, 0.36, { point: true, tail: true })}${kid(150, 206, 0.42, { shirt: '#2e8a63' })}
      ${warn(218, 'へやの まどから。ベランダは おとなと', 'てすりには ちかづかない')}`,
  };

  // ======================= いろ =======================
  F['star-colors'] = {
    alt: 'ほしの いろは すこしずつ ちがう。あかい ほしは ほしの なかでは ぬるく、しろや あおじろい ほしは とても あつい',
    box: '0 0 340 220',
    svg: `
      ${sky(0, 0, 340, 220, 14)}
      ${glow(60, 70, 12, SC.red)}${glow(130, 120, 9, SC.orange)}${glow(200, 60, 10, SC.yellow)}${glow(260, 130, 11, SC.white)}${glow(300, 56, 12, SC.blue)}
      ${dot(30, 160)}${dot(100, 40)}${dot(170, 170)}${dot(230, 30)}${dot(320, 180)}
      ${line('M40 190H300', '#eef0f6', 1)}
      ${W(40, 210, 'ぬるい', 'start', 12)}${W(300, 210, 'あつい', 'end', 12)}${go('M120 205L220 205', '#eef0f6', 1.6)}`,
  };

  F['stc-scale'] = {
    alt: 'ほしの いろは ひょうめんの おんどで きまる。あかい ほど おんどが ひくく、あおい ほど たかい。ベテルギウスは あかい がわ、シリウスは あおい がわ',
    box: '0 0 340 170',
    svg: `
      <defs><linearGradient id="scg" x1="0" x2="1"><stop offset="0" stop-color="${SC.red}"/><stop offset=".3" stop-color="${SC.orange}"/><stop offset=".55" stop-color="${SC.yellow}"/><stop offset=".75" stop-color="${SC.white}"/><stop offset="1" stop-color="${SC.blue}"/></linearGradient></defs>
      ${panel(0, 0, 340, 170, SKY, 1)}
      <rect x="20" y="60" width="300" height="30" rx="8" style="fill:url(#scg)"/>
      ${glow(40, 34, 8, SC.red)}${W(56, 38, 'ベテルギウス', 'start', 11)}
      ${glow(300, 34, 8, SC.blue)}${W(284, 38, 'シリウス', 'end', 11)}
      ${go('M150 116L40 116', '#e0735a', 2.4)}${go('M190 116L300 116', '#8fb5d2', 2.4)}
      ${W(60, 144, 'おんどが ひくい', 'start', 12)}${W(300, 144, 'おんどが たかい', 'end', 12)}`,
  };

  F['stc-table'] = {
    alt: 'くらべる。ベテルギウスは あかで やく3600ケルビン、たいようは きいろっぽい しろで やく5800ケルビン、シリウスは あおじろくて やく1まん400ケルビン、リゲルは しろで やく1まん1000ケルビン',
    box: '0 0 340 250',
    svg: `
      ${panel(0, 0, 340, 250, SKY, 1)}
      ${[['ベテルギウス', 3600, SC.red], ['たいよう', 5800, SC.yellow], ['シリウス', 10400, SC.blue], ['リゲル', 11000, SC.white]].map((r, i) => {
        const y = 34 + i * 50, w = r[1] / 11000 * 150;
        return `${glow(26, y + 6, 9, r[2])}${W(46, y + 10, r[0], 'start', 12)}<rect x="150" y="${y - 4}" width="${w.toFixed(1)}" height="20" rx="4" style="fill:${r[2]}"/>${W(150, y + 32, 'やく' + r[1] + 'ケルビン', 'start', 10)}`;
      }).join('')}
      ${W(170, 242, 'ぼうの ながさ＝ひょうめんの おんど', 'middle', 10)}`,
  };

  F['stc-kelvin'] = {
    alt: 'ケルビン（K）は おんどの たんい。ふだん つかう セッシ（℃）に やく273を たした かず。0℃は やく273ケルビン。ほしの おんどは、はかりかたで すうじが すこし ちがう',
    box: '0 0 340 200',
    svg: `
      ${panel(0, 0, 340, 200, '#eef3f7', 1)}
      ${[[90, 'セッシ', '0', '100'], [250, 'ケルビン', '273', '373']].map(c => `
        <rect x="${c[0] - 10}" y="30" width="20" height="120" rx="10" style="fill:#ffffff;stroke:${INK};stroke-width:1.4"/>
        <circle cx="${c[0]}" cy="156" r="16" style="fill:${RED};stroke:${INK};stroke-width:1.4"/><rect x="${c[0] - 5}" y="80" width="10" height="70" style="fill:${RED}"/>
        ${T(c[0], 22, c[1], 'tx')}
        ${line(`M${c[0] + 12} 50h10M${c[0] + 12} 110h10`, INK, 1.4)}
        ${T(c[0] + 28, 54, c[3], 'tx-s', 'start')}${T(c[0] + 28, 114, c[2], 'tx-s', 'start')}`).join('')}
      ${go('M140 110L216 110', GRAY, 1.8)}${T(178, 100, '＋273', 'tx')}
      ${T(170, 192, 'みずが こおる＝0℃＝やく273ケルビン', 'tx-s')}`,
  };

  const spec = (y0, h) => `<defs><linearGradient id="rbw" x1="0" x2="1"><stop offset="0" stop-color="#8f83bf"/><stop offset=".2" stop-color="#6a98bd"/><stop offset=".45" stop-color="#7fbf7a"/><stop offset=".65" stop-color="#e5d84a"/><stop offset=".8" stop-color="#e09d62"/><stop offset="1" stop-color="#c9634e"/></linearGradient></defs><rect x="40" y="${y0}" width="270" height="${h}" rx="3" style="fill:url(#rbw)"/>`;
  F['stc-wien'] = {
    alt: 'どんな ものも、おんどに あわせた ひかりを だして いて、いちばん つよく でる はちょうが ある。おんどが たかい ほど、いちばん つよい ひかりは はちょうが みじかい あおい がわに うつる（ウィーンの へんいそく）',
    box: '0 0 340 220',
    svg: `
      ${panel(0, 0, 340, 220, '#ffffff', 1)}
      ${line('M40 170H316M40 170V24', INK, 1.6)}
      ${spec(176, 10)}
      ${line('M40 168C70 40 110 36 150 80S260 150 312 160', '#6a98bd', 2.6)}
      ${line('M40 169C120 150 170 100 220 106S290 140 312 150', '#c9634e', 2.6)}
      <circle cx="96" cy="44" r="4" style="fill:#6a98bd"/><circle cx="224" cy="104" r="4" style="fill:#c9634e"/>
      ${T(112, 36, 'あつい ほし', 'tx-s', 'start')}${T(240, 96, 'ぬるい ほし', 'tx-s', 'start')}
      ${T(30, 20, 'つよさ', 'tx-s', 'start')}
      ${T(60, 204, 'あお（みじかい）', 'tx-s', 'start')}${T(312, 204, 'あか（ながい）', 'tx-s', 'end')}`,
  };

  F['stc-hot-cool'] = {
    alt: 'おんどの たかい ほしは、はちょうの みじかい あおい ひかりを おおく だし、おんどの ひくい ほしは、はちょうの ながい あかい ひかりを おおく だす',
    box: '0 0 340 200',
    svg: `
      ${sky(0, 0, 166, 200, 12)}${sky(174, 0, 166, 200, 12)}
      ${glow(83, 80, 20, SC.blue)}${glow(257, 80, 20, SC.red)}
      ${[0, 60, 120, 180, 240, 300].map((a, i) => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return line(`M${(83 + c * 30).toFixed(1)} ${(80 + s * 30).toFixed(1)}L${(83 + c * 50).toFixed(1)} ${(80 + s * 50).toFixed(1)}`, i < 4 ? '#8fb5ef' : '#e0735a', 3); }).join('')}
      ${[0, 60, 120, 180, 240, 300].map((a, i) => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return line(`M${(257 + c * 30).toFixed(1)} ${(80 + s * 30).toFixed(1)}L${(257 + c * 50).toFixed(1)} ${(80 + s * 50).toFixed(1)}`, i < 4 ? '#e0735a' : '#8fb5ef', 3); }).join('')}
      ${W(83, 162, 'あつい ほし', 'middle', 12)}${W(83, 180, 'あおい ひかりが おおい', 'middle', 10)}
      ${W(257, 162, 'ぬるい ほし', 'middle', 12)}${W(257, 180, 'あかい ひかりが おおい', 'middle', 10)}`,
  };

  F['stc-sun-peak'] = {
    alt: 'たいようの ひかりは、はちょう やく0.5マイクロメートル（1ミリの 2000ぶんの1）の めに みえる ひかりで いちばん つよく なる。ここから、たいようの ひょうめんの おんどは やく5800ケルビンと わかる',
    box: '0 0 340 210',
    svg: `
      ${panel(0, 0, 340, 210, '#ffffff', 1)}
      ${line('M40 160H316M40 160V24', INK, 1.6)}
      ${spec(166, 10)}
      ${line('M40 158C80 70 120 34 160 40S260 120 312 140', SUN, 3)}
      ${line('M156 40V160', GRAY, 1.2, '4 4')}
      ${sun(70, 56, 12)}
      ${T(200, 34, 'ここが いちばん つよい', 'tx-s', 'start')}
      ${T(156, 196, 'やく0.5マイクロメートル', 'tx-s')}
      ${T(250, 90, '→ やく5800ケルビン', 'tx')}`,
  };

  F['stc-no-green'] = {
    alt: 'みどりいろを いちばん つよく だす ほしは おんどが 6000どぐらい。でも あかや あおの ひかりも いっしょに たくさん だす。あか・あお・みどりが まざると しろく みえるので、みどりいろの ほしは ない',
    box: '0 0 340 210',
    svg: `
      ${panel(0, 0, 340, 210, '#ffffff', 1)}
      <circle cx="74" cy="80" r="34" style="fill:#e0735a;opacity:.75"/><circle cx="114" cy="80" r="34" style="fill:#6fbf6a;opacity:.75"/><circle cx="94" cy="114" r="34" style="fill:#6a98d8;opacity:.75"/>
      <circle cx="94" cy="92" r="10" style="fill:#ffffff"/>
      ${T(44, 40, 'あか', 'tx-s')}${T(144, 40, 'みどり', 'tx-s')}${T(94, 166, 'あお', 'tx-s')}
      ${go('M156 96L204 96', GRAY, 2)}
      <rect x="210" y="40" width="116" height="110" rx="12" style="fill:${SKY}"/>
      ${glow(268, 90, 16, SC.white)}
      ${W(268, 136, 'しろく みえる', 'middle', 12)}
      ${T(170, 196, 'みどりだけを だす ほしは ない', 'tx')}`,
  };

  const SPEC = [['O', '#a9c6f5'], ['B', '#bcd6f2'], ['A', '#e6eef8'], ['F', '#f7f5ec'], ['G', '#f6dc7a'], ['K', '#f0a35a'], ['M', '#e0735a']];
  F['stc-obafgkm'] = {
    alt: 'ほしの ひかりの もようで ほしを わける「OBAFGKM」。ハーバードだいがくの キャノンが 1901ねんに だした。O から M へ、ひょうめんの おんどが たかい じゅんに ならび、O がたは あおじろく、M がたは あかい',
    box: '0 0 340 180',
    svg: `
      ${panel(0, 0, 340, 180, SKY, 1)}
      ${SPEC.map((s, i) => { const x = 34 + i * 45; return `${glow(x, 74, 14, s[1])}<text x="${x}" y="79" text-anchor="middle" style="fill:#2a2924;font:700 14px Quicksand,system-ui,sans-serif">${s[0]}</text>`; }).join('')}
      ${go('M300 126L40 126', '#eef0f6', 1.8)}
      ${W(40, 150, 'おんどが たかい', 'start', 11)}${W(304, 150, 'ひくい', 'end', 11)}
      ${W(170, 28, '1901ねん キャノン（ハーバード）', 'middle', 12)}`,
  };

  F['stc-sun-g2'] = {
    alt: '1918ねんから24ねんに、ピッカリングと キャノンは 30まん ちかい ほしを わけて「ヘンリー・ドレーパー せいひょう」と して だした。たいようは「G2V がた」と かく',
    box: '0 0 340 200',
    svg: `
      ${panel(0, 0, 340, 200, '#fdf3dc', 1)}
      <rect x="20" y="40" width="70" height="96" rx="4" style="fill:#7a5236"/><rect x="34" y="34" width="70" height="96" rx="4" style="fill:#9a6a44"/><rect x="48" y="28" width="70" height="96" rx="4" style="fill:#b0835a;stroke:${INK};stroke-width:1.2"/>
      ${line('M58 52h50M58 64h50M58 76h50M58 88h50', '#fdf3dc', 1.4)}
      ${T(70, 158, '30まん ちかい', 'tx-s')}${T(70, 174, 'ほしの ひょう', 'tx-s')}${T(70, 192, '1918〜24ねん', 'tx-s')}
      ${sun(240, 80, 30)}
      <rect x="200" y="140" width="80" height="30" rx="8" style="fill:#ffffff;stroke:${INK};stroke-width:1.2"/>
      <text x="240" y="161" text-anchor="middle" style="fill:#2a2924;font:700 16px Quicksand,system-ui,sans-serif">G2V</text>
      ${T(240, 192, 'たいようの かた', 'tx-s')}`,
  };

  F['stc-dim'] = {
    alt: 'ひとの めは、くらい ひかりほど いろを かんじなく なる。ぼうえんきょうを つかうと、ほしの いろは ぐんと みやすく なる。いろが わかるのは あかるい ほしだけ',
    box: '0 0 340 200',
    svg: `
      ${sky(0, 0, 340, 200, 14)}
      ${glow(70, 60, 13, SC.red)}${W(70, 96, 'あかるい ほし', 'middle', 11)}${W(70, 112, 'いろが わかる', 'middle', 11)}
      ${glow(190, 60, 3, '#cfd3da')}${W(190, 96, 'くらい ほし', 'middle', 11)}${W(190, 112, 'しろっぽい', 'middle', 11)}
      ${glow(190, 60, 1, SC.orange)}
      <g transform="rotate(-30 280 150)"><rect x="250" y="140" width="70" height="18" rx="5" style="fill:#d9dbe0;stroke:${INK};stroke-width:1.2"/></g>
      ${glow(300, 50, 8, SC.orange)}${W(290, 96, 'ぼうえんきょう', 'middle', 11)}${W(290, 112, 'なら みやすい', 'middle', 11)}
      ${eye(70, 160, 0.8)}${eye(190, 160, 0.8)}`,
  };

  F['stc-prism'] = {
    alt: 'あかるい ほしが ちへいせんの ちかくに ある とき、あか・みどり・しろと いろが すばやく かわって みえる ことが ある。ちきゅうの たいきが プリズムの ように はたらき、いろごとに まがりかたが ちがうから。ちへいせんに ちかい ほど めだつ',
    box: '0 0 340 210',
    svg: `
      ${sky(0, 0, 340, 210, 14)}
      <rect x="0" y="60" width="340" height="110" style="fill:#6a98bd;opacity:.3"/>
      ${star(310, 40, 9, '#dfe9f5')}
      ${line('M302 46L240 80', '#ffffff', 2)}
      ${line('M240 80L60 150', '#e0735a', 2)}${line('M240 80L60 156', '#7fbf7a', 2)}${line('M240 80L60 162', '#8fb5ef', 2)}
      ${ground(0, 170, 340, 40)}${eye(52, 156, 0.8)}
      ${W(180, 76, 'くうきが プリズムの ように', 'middle', 11)}
      ${W(100, 196, 'あか・みどり・しろ…と ちらつく', 'middle', 11)}`,
  };

  F['stc-look'] = {
    alt: 'みてみよう。ふゆの よる、おとなと いっしょに オリオンざを さがす。うえの ほうの ベテルギウスと したの ほうの リゲルは、いろの ちがいが はっきりした 2つの 1とうせい。どちらが あかく、どちらが しろいか、よそうしてから たしかめる。くるまの みちや ベランダの てすりの ちかくでは みない',
    box: '0 0 340 290',
    svg: `
      ${sky(0, 0, 340, 230, 14)}
      ${glow(120, 40, 9, SC.red)}${W(120, 22, 'ベテルギウス', 'middle', 11)}
      ${star(220, 46, 6)}${star(130, 160, 5)}
      ${star(160, 104, 5)}${star(176, 98, 5)}${star(192, 92, 5)}
      ${glow(232, 168, 9, SC.white)}${W(232, 196, 'リゲル', 'middle', 11)}
      ${line('M120 40L160 104M220 46L192 92M160 104L130 160M192 92L232 168', '#eef0f6', 1, '3 3')}
      ${W(300, 100, 'どっちが', 'middle', 12)}${W(300, 118, 'あかい？', 'middle', 12)}
      ${kid(50, 226, 0.5, { point: true, tail: true })}${kid(84, 226, 0.58, { shirt: '#2e8a63' })}
      ${warn(240, 'よるは おとなと。くるまの みちでは みない', 'ベランダの てすりにも ちかよらない')}`,
  };
})();
