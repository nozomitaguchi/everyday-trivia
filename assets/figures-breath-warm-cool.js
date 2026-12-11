// はーっと ふーっ: おなじ いきで あたたかさは ほとんど おなじ。はーっは そのまま とどく、ふーっは へやの くうきを まきこみ、ての まわりの あたたかい くうきも ふきとばす。
// あたたかい いきは オレンジ、へやの ひんやりした くうきは あお。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const WARM = '#e09d62';
  const COOL = '#6a98bd';
  const RED = '#c9634e';
  const go = (d, col, w = 3.5, dash = '') => {
    const n = d.match(/-?\d+(\.\d+)?/g).map(Number);
    const x2 = n[n.length - 2], y2 = n[n.length - 1], x1 = n[n.length - 4], y1 = n[n.length - 3];
    const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), si = Math.sin(a);
    const L = 9 + w * 1.4, H = 4 + w;
    const tx = x2 + c * L * 0.5, ty = y2 + si * L * 0.5, bx = tx - c * L, by = ty - si * L;
    const head = `<path d="M${tx.toFixed(1)} ${ty.toFixed(1)}L${(bx - si * H).toFixed(1)} ${(by + c * H).toFixed(1)}L${(bx + si * H).toFixed(1)} ${(by - c * H).toFixed(1)}Z" style="fill:${col};stroke:none"/>`;
    return `<path d="${d}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round${dash ? `;stroke-dasharray:${dash}` : ''}"/>${head}`;
  };
  const line = (d, col, w = 3.5, dash = '') => `<path d="${d}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round${dash ? `;stroke-dasharray:${dash}` : ''}"/>`;

  // よこむきの かお（みぎむき）。(0,0) が あたまの まんなか。くちは (38,21)
  // o.open: おおきく あけた くち（はーっ）、o.o: すぼめた くち（ふーっ）
  const head = (x, y, s = 1, o = {}) => {
    const face = 'M-34-4C-36-30-16-46 6-46C28-46 42-30 42-12L48 0L42 4C42 10 41 14 37 16C39 22 36 28 28 30L16 32L14 46H-16L-18 28C-28 20-33 10-34-4Z';
    const mouth = o.open ? '<ellipse class="red" cx="37" cy="21" rx="5" ry="5.5"/>' : o.o ? '<ellipse class="red" cx="39" cy="21" rx="2.6" ry="2.6"/>' : '<path class="ln thin" d="M33 21h6"/>';
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path class="pale" d="${face}"/><path class="ln thin" d="${face}"/>
      <path class="brown" d="M-36-2C-40-34-14-50 8-50C30-50 46-34 42-16C34-30 18-36 2-34C-12-32-20-20-22-2Z"/>
      <circle class="coal" cx="26" cy="-12" r="2.6" style="stroke:none"/>${mouth}
      <ellipse class="pale" cx="-10" cy="2" rx="6" ry="9"/><ellipse class="ln thin" cx="-10" cy="2" rx="6" ry="9"/>
    </g>`;
  };
  const mouthAt = (x, y, s) => [x + 40 * s, y + 21 * s];
  // よこから みた て（てのひらを ひだりに むけて たてる）。(x,y) は てのひらの まんなか
  const hand = (x, y, s = 1, cls = 'pale') => {
    const d = 'M-8 34V-26Q-8-40 2-40Q12-40 12-26V34Q12 44 2 44Q-8 44-8 34Z';
    return `<g transform="translate(${x} ${y}) scale(${s})"><path class="${cls}" d="${d}"/><path class="ln thin" d="${d}"/><path class="ln thin" d="M-8 0q-10 -4 -10 -14q0 -6 6 -4l4 4"/></g>`;
  };
  // ゆらゆら した いき（あたたかい）
  const puff = (x0, y0, x1, dy, col = WARM, w = 3.5) => [-1, 0, 1].map(k => {
    const y = y0 + k * dy;
    const mx = (x0 + x1) / 2;
    return go(`M${x0} ${y0 + k * dy * 0.3}Q${mx} ${y - 8} ${x1} ${y}`, col, w);
  }).join('');
  // まっすぐ はやい いき
  const jet = (x0, y0, x1, col = WARM, w = 3) => [-4, 0, 4].map(k => go(`M${x0} ${y0 + k * 0.4}L${x1} ${y0 + k}`, col, w)).join('');
  // おんどけい
  const thermo = (x, y, lv, cls = 'orange') => `<rect class="white" x="${x - 6}" y="${y - 50}" width="12" height="56" rx="6"/><rect class="${cls}" x="${x - 3}" y="${y - lv}" width="6" height="${lv}"/><circle class="${cls}" cx="${x}" cy="${y + 8}" r="9"/><rect class="ln thin" x="${x - 6}" y="${y - 50}" width="12" height="56" rx="6"/><circle class="ln thin" cx="${x}" cy="${y + 8}" r="9"/>`;
  // うちわ
  const uchiwa = (x, y, r = 22) => `<circle class="glass" cx="${x}" cy="${y}" r="${r}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/><path class="brown" d="M${x - 2} ${y + r - 2}h4v30h-4z"/><path class="ln thin" d="M${x - 2} ${y + r - 2}h4v30h-4z"/>`;

  // ひとつの こま：はーっ か ふーっ
  const panel = (x0, kind) => {
    const s = 0.55, hx = x0 + 34, hy = 86;
    const [mx, my] = mouthAt(hx, hy, s);
    const hdx = x0 + 128;
    if (kind === 'ha') {
      return `${head(hx, hy, s, { open: true })}${puff(mx + 4, my, hdx - 14, 10)}${hand(hdx, my, 0.8, 'orange')}
        ${T(x0 + 80, 34, 'はーっ', 'tx-b')}${T(x0 + 80, 166, 'ぽかぽか', 'tx')}`;
    }
    return `${head(hx, hy, s, { o: true })}${jet(mx + 4, my, hdx - 14, COOL)}
      ${go(`M${x0 + 84} ${my - 34}L${x0 + 90} ${my - 10}`, COOL, 2.5)}${go(`M${x0 + 84} ${my + 34}L${x0 + 90} ${my + 10}`, COOL, 2.5)}
      ${hand(hdx, my, 0.8, 'glass')}
      ${T(x0 + 80, 34, 'ふーっ', 'tx-b')}${T(x0 + 80, 166, 'ひんやり', 'tx')}`;
  };

  F['breath-warm-cool'] = {
    alt: 'てに はーっと すると ぽかぽか、ふーっと すると ひんやり。おなじ いきなのに どうして？',
    svg: `
      ${panel(0, 'ha')}${panel(160, 'fu')}
      ${line('M160 20V150', '#8c979b', 1.5, '4 4')}
      ${T(160, 192, 'おなじ いきなのに どうして？', 'tx')}`,
  };

  F['bwc-same'] = {
    alt: 'くちから でる ときの いきの あたたかさは、はーっも ふーっも ほとんど おなじ',
    svg: `
      ${T(90, 30, 'はーっ', 'tx')}${thermo(90, 120, 40)}
      ${T(230, 30, 'ふーっ', 'tx')}${thermo(230, 120, 40)}
      ${line('M70 80H250', '#8c979b', 1.5, '4 4')}
      ${T(160, 74, 'おなじ', 'tx-s')}
      ${T(160, 168, 'くちから でる ときは', 'tx')}${T(160, 190, 'ほとんど おなじ あたたかさ', 'tx')}`,
  };

  F['bwc-palm'] = {
    alt: 'てのひらを しらべると、はーっでは てのひらが あたたまり、ふーっでは いきが あたっても あたたまらない',
    svg: `
      ${hand(90, 92, 1.3, 'orange')}${T(90, 30, 'はーっ', 'tx')}
      ${T(90, 170, 'あたたまる', 'tx')}
      ${hand(230, 92, 1.3, 'glass')}${T(230, 30, 'ふーっ', 'tx')}
      ${T(230, 170, 'あたたまらない', 'tx')}
      ${T(160, 194, 'てのひらの あたたかさを しらべると', 'tx-s')}`,
  };

  F['bwc-ha'] = {
    alt: 'くちを おおきく あけて はーっ。あたたかい いきが そのまま てのひらに あたる',
    svg: `
      ${head(70, 90, 0.9, { open: true })}
      ${puff(112, 109, 214, 16)}
      ${hand(236, 109, 1.1, 'orange')}
      ${T(160, 30, 'はーっ', 'tx-b')}
      ${T(160, 180, 'あたたかい いきが そのまま とどく', 'tx')}`,
  };

  F['bwc-slow'] = {
    alt: 'ゆっくりの いきは、あたたかさを てに わたす じかんが ある。てが ながく あたたかい',
    svg: `
      ${hand(240, 96, 1.2, 'orange')}
      ${[0, 1, 2].map(i => go(`M${70 + i * 44} 96L${98 + i * 44} 96`, WARM, 4)).join('')}
      <path d="M216 50Q206 96 216 142" style="fill:none;stroke:${WARM};stroke-width:6;stroke-linecap:round;opacity:.6"/>
      ${T(110, 70, 'ゆっくり', 'tx')}
      ${T(160, 180, 'あたたかさが てに うつる じかんが ある', 'tx-s')}`,
  };

  F['bwc-entrain'] = {
    alt: 'くちを すぼめて ふーっ。はやい いきが まわりの へやの くうきを まきこんで すすむので、てに つく ころには へやの くうきに ちかい',
    svg: `
      ${head(56, 90, 0.9, { o: true })}
      ${go('M100 109L150 109', WARM, 4)}
      ${line('M150 109L180 109', '#a99a8f', 4)}
      ${go('M180 109L212 109', COOL, 4)}
      ${[120, 160, 196].map(x => go(`M${x - 6} 60Q${x} 80 ${x + 8} 100`, COOL, 2.5) + go(`M${x - 6} 158Q${x} 138 ${x + 8} 118`, COOL, 2.5)).join('')}
      ${hand(240, 109, 1.1, 'glass')}
      ${T(160, 34, 'へやの くうきを まきこむ', 'tx')}
      ${T(160, 186, 'てに つく ころには ひんやり', 'tx')}`,
  };

  F['bwc-layer'] = {
    alt: 'ての まわりには、てで あたためられた くうきの うすい そうが ある。はやい いきは それを ふきとばすので、ねつが にげやすい',
    svg: `
      ${T(80, 26, 'しずかな とき', 'tx-s')}
      <path d="M58 52V138Q80 158 102 138V52Q80 30 58 52Z" style="fill:${WARM};opacity:.35;stroke:none"/>
      ${hand(80, 96, 1, 'pale')}
      ${T(80, 176, 'あたたかい くうきの そう', 'tx-s')}
      ${T(230, 26, 'ふーっ', 'tx-s')}
      ${[70, 96, 122].map(y => go(`M160 ${y}L212 ${y}`, COOL, 3)).join('')}
      <path d="M220 50V140" style="fill:none;stroke:${WARM};stroke-width:2;opacity:.6"/>
      ${hand(232, 96, 1, 'pale')}
      ${go('M252 70L290 56', WARM, 2.5)}${go('M252 122L290 136', WARM, 2.5)}
      ${T(230, 176, 'ふきとばされて うすく なる', 'tx-s')}`,
  };

  F['bwc-fan'] = {
    alt: 'うちわや せんぷうきで かぜを あてると すずしいのも、おなじ わけ',
    svg: `
      ${uchiwa(70, 80)}
      ${[70, 92, 114].map(y => go(`M104 ${y}Q140 ${y - 6} 186 ${y}`, COOL, 3)).join('')}
      ${hand(214, 92, 1.1, 'glass')}
      ${T(160, 30, 'ぱたぱた', 'tx')}
      ${T(160, 174, 'うちわで あおぐと すずしいのも', 'tx')}${T(160, 194, 'おなじ わけ', 'tx')}`,
  };

  F['bwc-moist'] = {
    alt: 'はく いきは もともと しめっている。だから、かわく ときに ひやす はたらきで かわる ぶんは すくない',
    svg: `
      ${head(64, 90, 0.9, { open: true })}
      ${puff(106, 109, 200, 14)}
      ${[[130, 92], [150, 120], [172, 98], [186, 126], [140, 106]].map(([x, y]) => `<path class="blue" d="M${x} ${y - 7}q5 7 0 11q-5 -4 0 -11z"/>`).join('')}
      ${T(160, 34, 'いきは しめっている', 'tx')}
      ${T(160, 180, 'かわいて ひやす ぶんは すくない', 'tx-s')}`,
  };

  F['bwc-expand'] = {
    alt: 'すぼめた くちから でた いきが ひろがって ひえる という せつめいも あるが、いけんが わかれている',
    svg: `
      ${head(56, 90, 0.9, { o: true })}
      <path d="M100 109L210 70V148Z" style="fill:${COOL};opacity:.25;stroke:none"/>
      ${line('M100 109L210 70M100 109L210 148', COOL, 2, '5 4')}
      ${go('M214 92L240 82', COOL, 2.5)}${go('M214 126L240 136', COOL, 2.5)}
      ${T(270, 116, '？', 'tx-b')}
      ${T(160, 30, 'ひろがって ひえる？', 'tx')}
      ${T(160, 184, 'いけんが わかれている', 'tx')}`,
  };

  F['bwc-look'] = {
    alt: 'てのひらに はーっと ふーっを して くらべる。すぼめた くちの すぐ まえに てを だすと どうなるか、よそう してから ためす',
    svg: `
      ${hand(60, 80, 0.9, 'orange')}${T(60, 30, 'はーっ', 'tx-s')}
      ${hand(130, 80, 0.9, 'glass')}${T(130, 30, 'ふーっ', 'tx-s')}
      ${T(95, 140, 'くらべる', 'tx')}
      ${line('M180 24V150', '#8c979b', 1.5, '4 4')}
      ${head(222, 80, 0.6, { o: true })}${hand(266, 93, 0.7, 'pale')}
      ${T(296, 60, '？', 'tx-b')}
      ${T(250, 140, 'すぐ まえだと？', 'tx')}
      ${T(160, 186, 'よそう してから ためそう', 'tx')}`,
  };
})();
