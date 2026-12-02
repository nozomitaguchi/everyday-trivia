// しゃっくり（2）：きほん（おうかくまくと くびから くる しんけい）、れきし（プラトンの『きょうえん』から あかちゃんの のうはまで）、
// きろく（68ねんの しゃっくり）、とめかた（なにも しなくても とまる・たいしょうぐん）。いろの やくそくは figures-hiccup.js と おなじ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const IN = '#6a98bd';
  const OUT = '#e09d62';
  const NERVE = '#e5b844';
  const RED = '#c9634e';
  const BROWN = '#b0835a';
  const PURPLE = '#8f83bf';
  const GRAY = '#8c979b';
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
  const ok = (x, y, r = 11) => `<circle class="green" cx="${x}" cy="${y}" r="${r}"/><path d="M${x - r * 0.45} ${y}l${r * 0.35} ${r * 0.38} ${r * 0.6}-${r * 0.7}" style="fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round"/>`;
  const cross = (x, y, r = 9) => `<path d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" style="stroke:${RED};stroke-width:4;stroke-linecap:round"/>`;
  const q = (x, y) => `<circle class="white" cx="${x}" cy="${y}" r="11"/><circle class="ln thin" cx="${x}" cy="${y}" r="11"/>${T(x, y + 5, '？', 'tx-s')}`;
  // ピクッ の ぎざぎざ
  const jolt = (x, y, s = 1) => `<path d="M${x} ${y}l${6 * s} ${-8 * s} ${4 * s} ${6 * s} ${6 * s} ${-9 * s}" style="fill:none;stroke:${RED};stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round"/>`;
  // ばくはつの ふきだし（ヒック！ の まわり）
  const burst = (x, y, r = 30, cls = 'yellow') => {
    let d = '';
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2, rr = i % 2 ? r * 0.72 : r;
      d += `${i ? 'L' : 'M'}${(x + Math.cos(a) * rr * 1.35).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)}`;
    }
    return `<path class="${cls}" d="${d}Z"/><path class="ln thin" d="${d}Z"/>`;
  };

  // よこむきの かお（みぎむき）。(0,0) が あたまの まんなか
  const head = (x, y, s = 1, o = {}) => {
    const face = 'M-34-4C-36-30-16-46 6-46C28-46 42-30 42-12L48 0L42 4C42 10 41 14 37 16C39 22 36 28 28 30L16 32L14 46H-16L-18 28C-28 20-33 10-34-4Z';
    const hair = o.hair || 'brown';
    const mouth = o.open ? '<ellipse class="red" cx="37" cy="21" rx="5" ry="4.5"/>' : o.puff ? '<path class="ln thin" d="M34 21h5"/><ellipse class="pink" cx="30" cy="14" rx="9" ry="7" opacity=".8"/>' : '<path class="ln thin" d="M33 21h6"/>';
    const eye = o.closed ? '<path class="ln thin" d="M21-12q5 4 10 0"/>' : '<circle class="coal" cx="26" cy="-12" r="2.6" style="stroke:none"/>';
    const tail = o.tail ? `<path class="${hair}" d="M-34-20c-16 0-20 16-14 30 2-10 6-16 14-18Z"/>` : '';
    return `<g transform="translate(${x} ${y}) scale(${s})">${tail}
      <path class="pale" d="${face}"/><path class="ln thin" d="${face}"/>
      <path class="${hair}" d="M-36-2C-40-34-14-50 8-50C30-50 46-34 42-16C34-30 18-36 2-34C-12-32-20-20-22-2Z"/>
      ${eye}${mouth}
      <ellipse class="pale" cx="-10" cy="2" rx="6" ry="9"/><ellipse class="ln thin" cx="-10" cy="2" rx="6" ry="9"/>
    </g>`;
  };

  // からだの よこの だんめん。あたまの まんなかは (110,62)、せいもんは (108,112)
  // o.dia: 'rest'（ゆるむ）| 'down'（ちぢんで さがる）| 'spasm'（かってに ピクッ）
  // o.glottis: 'open' | 'closed'、o.lung: 'big'
  const GX = 108, GY = 112;
  const diaPath = (st) => st === 'rest' ? 'M44 228C80 196 140 196 196 228' : 'M44 240C80 222 140 222 196 240';
  const torso = (o = {}) => {
    const outline = 'M62 68C58 30 84 14 110 14C138 14 156 30 158 52L168 64L158 70C158 78 156 82 152 84C154 90 152 98 144 100L132 104L130 124H180C196 124 206 136 206 152V256H34V152C34 136 44 124 60 124H90L88 102C72 96 64 84 62 68Z';
    const nasal = 'M160 66C150 56 130 54 118 58L114 68C128 70 148 72 160 68Z';
    const mouth = 'M150 84C140 80 128 79 118 82L118 88C128 90 142 90 150 86Z';
    const big = o.lung === 'big';
    const ry = big ? 38 : 31, rx = big ? 23 : 20, cy = big ? 180 : 172;
    const dia = o.dia || 'rest';
    const glot = o.glottis === 'closed'
      ? `<path d="M${GX - 8} ${GY}H${GX + 8}" style="stroke:${RED};stroke-width:5;stroke-linecap:round"/>`
      : `<path d="M${GX - 8} ${GY}h4M${GX + 4} ${GY}h4" style="stroke:${RED};stroke-width:4;stroke-linecap:round"/>`;
    return `<path class="pale" d="${outline}"/><path class="ln thin" d="${outline}"/>
      <path d="M62 68C58 30 84 14 110 14C134 14 150 26 156 42C140 30 120 28 100 32C84 36 74 50 72 68Z" style="fill:${BROWN}"/>
      <path class="glass" d="${nasal}"/><path class="ln thin" d="${nasal}"/>
      <path style="fill:#f3c9c0" d="${mouth}"/><path class="ln thin" d="${mouth}"/>
      <path d="M116 62C108 66 106 82 108 98V150" style="fill:none;stroke:#b48a7a;stroke-width:11;stroke-linecap:round;opacity:.5"/>
      <path d="M108 148L94 162M108 148L124 162" style="fill:none;stroke:#b48a7a;stroke-width:7;stroke-linecap:round;opacity:.6"/>
      <ellipse class="pink" cx="${92 - (big ? 3 : 0)}" cy="${cy}" rx="${rx}" ry="${ry}" opacity=".85"/>
      <ellipse class="pink" cx="${126 + (big ? 3 : 0)}" cy="${cy}" rx="${rx}" ry="${ry}" opacity=".85"/>
      ${glot}
      <path d="${diaPath(dia)}" style="fill:none;stroke:${dia === 'spasm' ? RED : BROWN};stroke-width:${dia === 'spasm' ? 5.5 : 4.5};stroke-linecap:round"/>
      <circle class="coal" cx="140" cy="44" r="3" style="stroke:none"/>`;
  };
  // のうと えんずい（からだの だんめんの あたまに かさねる）
  const brain = (glow = false) => `
    <path class="pink" d="M68 46C64 28 80 18 98 18C118 18 132 26 134 38C130 48 116 52 100 52C86 54 72 56 68 46Z" opacity=".8"/>
    <path class="ln thin" d="M68 46C64 28 80 18 98 18C118 18 132 26 134 38C130 48 116 52 100 52C86 54 72 56 68 46Z"/>
    <rect x="80" y="48" width="12" height="34" rx="6" style="fill:${PURPLE};stroke:#5c5290;stroke-width:1.2"/>
    ${glow ? `<circle cx="86" cy="66" r="16" style="fill:none;stroke:${PURPLE};stroke-width:2;stroke-dasharray:3 3"/>` : ''}`;


  const sun = (x, y, r = 14) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#e5b844"/>${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${x + Math.cos(a) * (r + 4)} ${y + Math.sin(a) * (r + 4)}L${x + Math.cos(a) * (r + 10)} ${y + Math.sin(a) * (r + 10)}" style="stroke:#e5b844;stroke-width:2.4;stroke-linecap:round"/>`; }).join('')}`;
  const panel = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:#ffffff" opacity="0.55"/><rect class="ln thin s-soft" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  const no = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#c9634e"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}M${x + r * 0.4} ${y - r * 0.4}l${-r * 0.8} ${r * 0.8}" style="stroke:#fff;stroke-width:2.2;stroke-linecap:round"/>`;
  const clock = (x, y, r = 22, h = 0) => `<circle class="white" cx="${x}" cy="${y}" r="${r}"/><circle class="ln" cx="${x}" cy="${y}" r="${r}"/>
    ${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${(x + Math.cos(a) * r * 0.8).toFixed(1)} ${(y + Math.sin(a) * r * 0.8).toFixed(1)}L${(x + Math.cos(a) * r * 0.92).toFixed(1)} ${(y + Math.sin(a) * r * 0.92).toFixed(1)}" style="stroke:#5b5a52;stroke-width:1.4"/>`; }).join('')}
    <path d="M${x} ${y}V${y - r * 0.7}" style="stroke:#33322e;stroke-width:2.4;stroke-linecap:round"/>
    <path d="M${x} ${y}L${(x + Math.sin(h) * r * 0.55).toFixed(1)} ${(y - Math.cos(h) * r * 0.55).toFixed(1)}" style="stroke:${RED};stroke-width:2;stroke-linecap:round"/>`;
  // まえから みた むね（ろっこつ・はい・おうかくまく）。cx まんなか
  const chestFront = (cx, cy, s = 1, o = {}) => `<g transform="translate(${cx} ${cy}) scale(${s})">
    <path class="pale" d="M-70 -90Q-74 -110 -40 -116H40Q74 -110 70 -90L76 70Q40 92 0 92Q-40 92 -76 70Z"/><path class="ln thin" d="M-70 -90Q-74 -110 -40 -116H40Q74 -110 70 -90L76 70Q40 92 0 92Q-40 92 -76 70Z"/>
    <ellipse class="pink" cx="-30" cy="-30" rx="26" ry="${o.big ? 52 : 46}" opacity=".85"/><ellipse class="pink" cx="30" cy="-30" rx="26" ry="${o.big ? 52 : 46}" opacity=".85"/>
    <path d="M0 -112V-40" style="stroke:#b48a7a;stroke-width:8;stroke-linecap:round;opacity:.5"/>
    ${[-80, -58, -36, -14].map(y => `<path d="M-64 ${y}Q0 ${y + 18} 64 ${y}" style="fill:none;stroke:#d8c6b2;stroke-width:3"/>`).join('')}
    <path d="${o.down ? 'M-66 34Q0 14 66 34' : 'M-66 30Q0 -20 66 30'}" style="fill:none;stroke:${o.spasm ? RED : BROWN};stroke-width:${o.spasm ? 6 : 5};stroke-linecap:round"/>
  </g>`;
  // ぶた（よこ）
  const pig = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="0" rx="34" ry="22" style="fill:#e3aab2"/><ellipse class="ln thin" cx="0" cy="0" rx="34" ry="22"/>
    <circle cx="30" cy="-6" r="14" style="fill:#e3aab2"/><circle class="ln thin" cx="30" cy="-6" r="14"/>
    <ellipse cx="42" cy="-4" rx="6" ry="5" style="fill:#d48f99"/><circle cx="41" cy="-5" r="1" style="fill:#33322e"/><circle cx="44" cy="-5" r="1" style="fill:#33322e"/>
    <circle cx="32" cy="-11" r="1.8" style="fill:#33322e"/><path d="M24 -18l4 -8l5 7Z" style="fill:#d48f99"/>
    <path d="M-20 18v10M-6 20v10M8 20v10M20 18v10" style="stroke:#d48f99;stroke-width:5;stroke-linecap:round"/>
    <path d="M-34 -4q-8 -6 -4 -12q4 4 -2 8" style="fill:none;stroke:#d48f99;stroke-width:2"/></g>`;
  // ストロー（かたい くだ）と コップ
  const cup = (x, y, w = 40, h = 50) => `<path d="M${x - w / 2} ${y - h}H${x + w / 2}L${x + w / 2 - 5} ${y}H${x - w / 2 + 5}Z" style="fill:#e8f2f5"/><path d="M${x - w / 2 + 2} ${y - h * 0.6}H${x + w / 2 - 2}L${x + w / 2 - 5} ${y}H${x - w / 2 + 5}Z" style="fill:#9cc3d6"/>${`<path class="ln thin" d="M${x - w / 2} ${y - h}L${x - w / 2 + 5} ${y}H${x + w / 2 - 5}L${x + w / 2} ${y - h}"/>`}`;
  const scroll = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:#f0e2b0"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}"/>
    <rect x="${x - 6}" y="${y - 4}" width="8" height="${h + 8}" rx="3" style="fill:#b0835a"/><rect x="${x + w - 2}" y="${y - 4}" width="8" height="${h + 8}" rx="3" style="fill:#b0835a"/>`;
  const bodyPerson = (x, y, s = 1, robe = '#6a98bd', o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-16 0Q-18 -52 0 -60Q18 -52 16 0Z" style="fill:${robe}"/><path class="ln thin" d="M-16 0Q-18 -52 0 -60Q18 -52 16 0Z"/>
    ${o.lie ? '' : '<path d="M4 -46L18 -34" style="fill:none;stroke:#f3d9c2;stroke-width:6;stroke-linecap:round"/>'}
    <circle class="pale" cx="0" cy="-74" r="14"/><circle class="ln thin" cx="0" cy="-74" r="14"/>
    <path class="${o.hair || 'brown'}" d="M-14 -74Q-16 -92 0 -90Q14 -91 13 -80Q4 -86 -4 -82Q-9 -78 -14 -74Z"/>
    ${o.wreath ? '<path d="M-14 -84Q0 -96 14 -84" style="fill:none;stroke:#2e8a63;stroke-width:4;stroke-dasharray:4 2"/>' : ''}
    <circle class="coal" cx="7" cy="-75" r="1.7" style="stroke:none"/></g>`;

  // ===================== きほん（おうかくまく） =====================
  F['hiccup-basics'] = {
    alt: 'むねと おなかの さかいに ある ドームの かたちの きんにく「おうかくまく」。うごかす しんけいは くびから のびて くる',
    box: '0 0 320 240',
    svg: `${chestFront(130, 122, 0.95)}
      ${line('M108 20V140', NERVE, 3)}${line('M152 20V140', NERVE, 3)}
      ${T(262, 42, 'くびから', 'tx-s')}${T(262, 58, 'しんけい', 'tx')}${line('M156 30H230', GRAY, 1.5, '2 3')}
      ${T(262, 152, 'おうかくまく', 'tx')}${line('M196 150H222', GRAY, 1.5, '2 3')}`
  };
  F['hcb-start'] = {
    alt: 'しゃっくりは、おうかくまくが じぶんの いしと かんけいなく ピクッと けいれんする ことから はじまる',
    box: '0 0 320 230',
    svg: `${chestFront(120, 120, 0.9, { spasm: true })}${jolt(50, 140)}${jolt(170, 140)}
      ${burst(262, 70, 24)}${T(262, 76, 'ヒック', 'tx')}
      ${T(262, 160, 'かってに', 'tx-s')}${T(262, 178, 'ピクッ', 'tx-b')}`
  };
  F['hcb-dome'] = {
    alt: 'おうかくまくは、むねの いちばん したに ある ドームの かたちの きんにく。てあしと おなじ こっかくきんの なかま',
    box: '0 0 320 220',
    svg: `<path d="M40 170Q160 40 280 170" style="fill:#e8c9a6;stroke:${BROWN};stroke-width:5"/>
      <path d="M40 170H280" style="stroke:#d8c6b2;stroke-width:2;stroke-dasharray:4 4"/>
      ${T(160, 140, 'ドーム', 'tx-b')}${T(160, 30, 'うえ：むね（はい・しんぞう）', 'tx-s')}${T(160, 200, 'した：おなか（い・かんぞう）', 'tx-s')}`
  };
  F['hcb-inhale'] = {
    alt: 'おうかくまくが ちぢむと したへ うごき、むねの なかが ひろがって いきを すう。ゆるむと うえへ もどって いきを はく',
    box: '0 0 330 220',
    svg: `${T(82, 20, 'すう', 'tx')}${T(250, 20, 'はく', 'tx')}
      ${chestFront(82, 120, 0.62, { down: true, big: true })}${go('M82 52V40', IN, 3)}${go('M82 130V146', BROWN, 3.5)}
      ${chestFront(250, 120, 0.62)}${go('M250 40V52', OUT, 3)}${go('M250 146V130', BROWN, 3.5)}
      <path class="ln thin" d="M166 30v170" style="stroke-dasharray:3 4"/>
      ${T(82, 206, 'ちぢんで さがる', 'tx-s')}${T(250, 206, 'ゆるんで あがる', 'tx-s')}`
  };
  F['hcb-wall'] = {
    alt: 'おうかくまくは むねと おなかを わける しきり。たべものが とおる しょくどうは、おうかくまくの いちぶの きんにくに かこまれて いて、のみこむ ときにも はたらく',
    box: '0 0 320 220',
    svg: `<path d="M30 130Q160 50 290 130" style="fill:none;stroke:${BROWN};stroke-width:8"/>
      <rect x="150" y="20" width="20" height="170" rx="8" style="fill:#e3aab2"/><rect class="ln thin" x="150" y="20" width="20" height="170" rx="8"/>
      <circle cx="160" cy="88" r="20" style="fill:none;stroke:${RED};stroke-width:2.4;stroke-dasharray:4 3"/>
      <circle cx="160" cy="44" r="7" style="fill:#e09d62"/>${go('M160 56V70', OUT, 2.5)}
      ${T(196, 40, 'しょくどう', 'tx-s', 'start')}${T(222, 150, 'かこむ きんにく', 'tx-s', 'start')}${line('M182 96L218 140', GRAY, 1.5, '2 3')}
      ${T(70, 60, 'むね', 'tx')}${T(70, 180, 'おなか', 'tx')}`
  };
  F['hcb-auto'] = {
    alt: 'ふだんの いきは、のうの したの ほうの のうかんに ある いきの ちゅうすうが かってに うごかす。わざと いきを とめたり うたったり する ときは、じぶんで かえられる',
    box: '0 0 330 262',
    svg: `<g transform="translate(-24 0)">${torso({ dia: 'rest' })}${brain(true)}
      ${line('M92 52L118 16H214', GRAY, 1.5, '2 3')}</g>
      ${T(262, 22, 'のうかん', 'tx')}${T(262, 40, 'かってに うごかす', 'tx-s')}
      ${T(262, 160, 'うたう・とめる', 'tx-s')}${T(262, 178, 'じぶんでも', 'tx-s')}${T(262, 196, 'かえられる', 'tx-s')}`
  };
  F['hcb-nerve'] = {
    alt: 'おうかくまくを うごかす「おうかくしんけい」は、くびの たかさの せきずい（C3〜C5）から でて、ながい みちのりを おりて、おうかくまくに はいる',
    box: '0 0 320 260',
    svg: `<rect x="40" y="16" width="16" height="230" rx="6" style="fill:#e8dccb"/>
      ${Array.from({ length: 12 }, (_, i) => `<rect x="36" y="${20 + i * 19}" width="24" height="13" rx="3" style="fill:#d8c6b2"/>`).join('')}
      <rect x="36" y="58" width="24" height="51" rx="3" style="fill:none;stroke:${NERVE};stroke-width:3"/>
      ${T(18, 88, 'くび', 'tx-s')}
      ${line('M60 84Q120 90 130 140T150 210', NERVE, 4)}
      <path d="M90 214Q180 170 290 214" style="fill:none;stroke:${BROWN};stroke-width:6;stroke-linecap:round"/>
      ${T(230, 60, 'C3〜C5 から', 'tx')}${T(230, 80, 'でる しんけい', 'tx-s')}
      ${T(230, 244, 'おうかくまく', 'tx')}`
  };
  F['hcb-why-neck'] = {
    alt: 'おなかの あかちゃんの ころ、おうかくまくの きんにくの もとは くびの たかさの たいせつ（C3〜C5）から きて、しんけいと いっしょに たびを する',
    box: '0 0 320 230',
    svg: `<path d="M60 40Q20 70 40 140Q60 200 120 210Q180 210 190 160Q200 110 160 80Q140 40 100 30Z" style="fill:#f3d9c2"/><path class="ln thin" d="M60 40Q20 70 40 140Q60 200 120 210Q180 210 190 160Q200 110 160 80Q140 40 100 30Z"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${58 + i * 4}" y="${60 + i * 18}" width="14" height="10" rx="3" style="fill:${i >= 1 && i <= 3 ? '#e09d62' : '#e8c9a6'}"/>`).join('')}
      ${go('M80 96L130 150', BROWN, 3)}${go('M86 104L132 160', NERVE, 2.5)}
      ${T(260, 70, 'くびの たいせつ', 'tx-s')}${T(260, 88, 'C3〜C5', 'tx')}
      ${T(260, 150, 'きんにくの もとと', 'tx-s')}${T(260, 168, 'しんけいが', 'tx-s')}${T(260, 186, 'いっしょに たび', 'tx-s')}`
  };
  F['hcb-descent'] = {
    alt: 'マウスの たいじで しらべると、おうかくまくは くびの たかさで できて、11.5にちめに くびの いちばん した、12.5にちめに むねの 5ばんめ、13.5にちめに むねの そこまで おりる',
    box: '0 0 320 250',
    svg: `<rect x="40" y="16" width="20" height="220" rx="6" style="fill:#e8dccb"/>
      ${Array.from({ length: 14 }, (_, i) => `<rect x="36" y="${18 + i * 15.5}" width="28" height="11" rx="3" style="fill:#d8c6b2"/>`).join('')}
      ${[[52, 'はじめ', 'くび C3〜C5'], [112, '11.5にちめ', 'C8'], [158, '12.5にちめ', 'T5'], [218, '13.5にちめ', 'むねの そこ']].map(([y, d, w], i) => `
        <path d="M70 ${y}Q100 ${y - 10} 130 ${y}" style="fill:none;stroke:${BROWN};stroke-width:5;stroke-linecap:round;opacity:${0.4 + i * 0.2}"/>
        ${T(150, y + 5, d, 'tx', 'start')}${T(306, y + 5, w, 'tx-s', 'end')}`).join('')}
      ${go('M104 64V200', GRAY, 2, '4 4')}`
  };
  F['hcb-mammal'] = {
    alt: 'おうかくまくが むねの そこまで おりても、しんけいは うまれた くびの せきずいに つながった まま。だから くびから ながい しんけいが のびて いる。ろんぶんは おうかくまくを ほにゅうるいの きんにくと よぶ',
    box: '0 0 320 230',
    svg: `<rect x="40" y="16" width="16" height="200" rx="6" style="fill:#e8dccb"/>
      <circle cx="48" cy="70" r="10" style="fill:none;stroke:${NERVE};stroke-width:3"/>
      ${line('M58 70Q140 80 150 190', NERVE, 4)}
      <path d="M80 196Q160 160 240 196" style="fill:none;stroke:${BROWN};stroke-width:6;stroke-linecap:round"/>
      <path d="M80 70Q110 60 140 70" style="fill:none;stroke:${BROWN};stroke-width:4;stroke-dasharray:4 4;opacity:.6"/>
      ${go('M150 80V170', GRAY, 1.6, '3 3')}
      ${T(240, 50, 'うまれた ところ', 'tx-s')}${T(240, 66, 'くび', 'tx')}
      ${T(260, 130, 'ほにゅうるいの', 'tx-s')}${T(260, 146, 'きんにく', 'tx-s')}`
  };
  F['hcb-look'] = {
    alt: 'みてみよう：ねて いる かぞくを そっと みて、いきを すう とき むねと おなかの どちらが おおきく うごくか、よそうしてから みくらべる。おこさない、さわらない',
    box: '0 0 320 200',
    svg: `<rect x="20" y="120" width="280" height="40" rx="10" style="fill:#e3aab2"/>
      <path d="M40 120Q60 96 110 100Q170 90 200 104Q240 96 270 120Z" style="fill:#f0e2b0"/><path class="ln thin" d="M40 120Q60 96 110 100Q170 90 200 104Q240 96 270 120"/>
      <circle class="pale" cx="54" cy="104" r="16"/><circle class="ln thin" cx="54" cy="104" r="16"/>
      ${T(140, 86, 'むね？', 'tx-s')}${T(214, 86, 'おなか？', 'tx-s')}${go('M140 92V82', IN, 2)}${go('M214 92V82', IN, 2)}
      ${T(80, 72, 'Z z z', 'tx-s')}
      ${T(160, 30, 'よそう してから みる', 'tx')}${T(160, 186, 'おこさない・さわらない', 'tx-s')}`
  };

  // ===================== れきし =====================
  F['hiccup-history'] = {
    alt: 'しゃっくりの れきし。むかしの ほんに しゃっくりと とめかた → 68ねん とまらなかった しゃっくり → あかちゃんの のうの なみの けんきゅう',
    box: '0 0 320 190',
    svg: `${scroll(20, 50, 70, 80)}${T(55, 160, 'むかしの ほん', 'tx-s')}
      ${go('M100 90H118', GRAY, 2)}
      ${clock(160, 90, 30, 1.6)}${T(160, 160, '68ねん', 'tx-s')}
      ${go('M200 90H218', GRAY, 2)}
      <circle class="pale" cx="268" cy="90" r="26"/><circle class="ln thin" cx="268" cy="90" r="26"/>
      ${[0, 1, 2].map(i => `<circle cx="${256 + i * 12}" cy="72" r="3" style="fill:${PURPLE}"/>`).join('')}
      ${T(268, 160, 'あかちゃんの', 'tx-s')}${T(268, 176, 'のうの なみ', 'tx-s')}`
  };
  F['hh-symposium'] = {
    alt: 'プラトンの『きょうえん』。えんかいで はなす ばんの アリストファネスが、たべすぎか ほかの げんいんで しゃっくりが とまらなく なり、はなせなく なる',
    box: '0 0 320 210',
    svg: `<rect x="20" y="150" width="280" height="14" rx="4" style="fill:#b0835a"/>
      ${bodyPerson(90, 150, 1.1, '#fffdf8', { wreath: true })}${bodyPerson(230, 150, 1.1, '#e5b844', { wreath: true, hair: 'coal' })}
      <ellipse cx="160" cy="146" rx="22" ry="6" style="fill:#e09d62"/>
      ${burst(150, 40, 20)}${T(150, 46, 'ヒック', 'tx-s')}${line('M132 52L104 66', GRAY, 1.5, '2 3')}
      ${T(90, 190, 'アリストファネス', 'tx-s')}${T(230, 190, 'エリュクシマコス', 'tx-s')}
      ${T(160, 206, 'たべすぎか、ほかの げんいんで', 'tx-s')}`
  };
  F['hh-advice'] = {
    alt: 'エリュクシマコスの すすめかた。1 いきを ながく とめる。2 だめなら みずで うがい。3 しつこいときは はなを くすぐって くしゃみ',
    box: '0 0 320 230',
    svg: `${[['1', 'いきを ながく とめる'], ['2', 'だめなら みずで うがい'], ['3', 'しつこいなら くしゃみ']].map(([n, t], i) => {
      const y = 20 + i * 70;
      return `${panel(10, y, 300, 60)}${T(30, y + 38, n, 'tx-b')}${T(60, y + 36, t, 'tx', 'start')}
        ${i === 0 ? `<g transform="translate(262 ${y + 52}) scale(.42)">${head(0, -50, 1, { puff: true })}</g>` : ''}
        ${i === 1 ? cup(264, y + 52, 28, 36) : ''}
        ${i === 2 ? `<path d="M252 ${y + 40}q8 -16 24 -18" style="fill:none;stroke:#b0835a;stroke-width:3"/><path d="M276 ${y + 22}q6 -4 10 2q-4 6 -10 -2Z" style="fill:#f0e2b0"/>` : ''}`;
    }).join('')}`
  };
  F['hh-sneeze'] = {
    alt: 'アリストファネスは「くしゃみを くりかえして、やっと とまった。くしゃみを したとたん とまった」と はなす',
    box: '0 0 320 200',
    svg: `<g transform="translate(110 112) scale(1.1)">${head(0, 0, 1, { open: true })}</g>
      ${[0, 1, 2, 3, 4].map(i => `<circle cx="${180 + i * 14}" cy="${130 - (i % 2) * 8}" r="${4 - i * 0.5}" style="fill:#9cc3d6"/>`).join('')}
      ${burst(240, 60, 24)}${T(240, 66, 'ハクション', 'tx-s')}
      ${T(160, 190, 'くしゃみで ピタッと とまった', 'tx')}`
  };
  F['hh-same-today'] = {
    alt: 'いまの とめかたも、いきを とめる・かみぶくろ・みずを いそいで のむ・さとうを のみこむ など。おおくは きかないか、すこし きくだけ',
    box: '0 0 320 210',
    svg: `${panel(10, 14, 140, 180)}${panel(170, 14, 140, 180)}
      ${T(80, 38, 'むかし', 'tx')}${T(80, 70, 'いきを とめる', 'tx-s')}${T(80, 96, 'うがい', 'tx-s')}${T(80, 122, 'くしゃみ', 'tx-s')}
      ${T(240, 38, 'いま', 'tx')}${T(240, 70, 'いきを とめる', 'tx-s')}${T(240, 96, 'かみぶくろ', 'tx-s')}${T(240, 122, 'みずを いそいで', 'tx-s')}${T(240, 148, 'さとうを のみこむ', 'tx-s')}
      ${T(160, 206, 'おおくは きかないか、すこしだけ', 'tx-s')}`
  };
  F['hh-osborne'] = {
    alt: '1922ねん、アメリカの のうじょうで ぶたを もちあげようと して ころんだ オズボーンさんは、1ぷんに 20〜40かいの しゃっくりが 1990ねんまで 68ねん つづいた',
    box: '0 0 320 200',
    svg: `${pig(90, 120, 1.1)}<path d="M20 150H300" style="stroke:#b0835a;stroke-width:2"/>
      ${clock(232, 86, 34, 2)}
      ${T(232, 150, '68ねん', 'tx-b')}${T(90, 180, '1922ねん', 'tx-s')}${T(232, 180, '1990ねんまで', 'tx-s')}`
  };
  F['hh-glottis-35'] = {
    alt: '2003ねん、ストラウスたちは しゃっくりを「きゅうに いきを すい、すぐあとに せいもんが しまる こと」と まとめた。しまるのは すいはじめて やく 0.035びょう ご',
    box: '0 0 320 200',
    svg: `<path d="M30 140H290" style="stroke:#5b5a52;stroke-width:2"/>
      <path d="M60 140V60" style="stroke:${IN};stroke-width:3"/>${T(60, 50, 'すいはじめ', 'tx-s')}
      <path d="M250 140V60" style="stroke:${RED};stroke-width:3"/>${T(250, 50, 'せいもんが しまる', 'tx-s')}
      ${go('M66 100H240', IN, 3)}
      ${T(155, 170, 'やく 0.035びょう', 'tx-b')}${T(155, 192, '（35ミリびょう）', 'tx-s')}`
  };
  F['hh-tadpole'] = {
    alt: 'ストラウスたちの かせつ。オタマジャクシは みずを すいこんで えらに おくる とき、はいに みずが はいらないように せいもんを しめる。この うごきが しゃっくりの なごりでは ないか',
    box: '0 0 320 200',
    svg: `<ellipse cx="110" cy="100" rx="40" ry="30" style="fill:#5b6b5a"/><path d="M148 100Q190 70 230 100Q190 130 148 100Z" style="fill:#7d8d7a"/>
      <circle cx="90" cy="90" r="4" style="fill:#fff"/><circle cx="90" cy="90" r="2" style="fill:#33322e"/>
      ${go('M30 104H66', IN, 3)}${T(40, 86, 'みず', 'tx-s')}
      <path d="M104 118H124" style="stroke:${RED};stroke-width:4;stroke-linecap:round"/>
      ${T(114, 156, 'せいもんを しめる', 'tx-s')}
      ${q(270, 60)}${T(270, 100, 'しゃっくりの', 'tx-s')}${T(270, 116, 'なごり？', 'tx-s')}
      ${T(160, 190, 'たしかめられた こたえでは ない', 'tx-s')}`
  };
  F['hh-newborn'] = {
    alt: '2019ねん、UCLの ホワイトヘッドたちは はやく うまれた あかちゃん 13にんの あたまに のうはの でんきょくを つけた。しゃっくりの たびに のうの ひょうめんに おおきな なみが でた',
    box: '0 0 320 210',
    svg: `<circle class="pale" cx="90" cy="96" r="44"/><circle class="ln thin" cx="90" cy="96" r="44"/>
      ${[[-24, 60], [0, 54], [24, 60], [-36, 84], [36, 84]].map(([dx, y]) => `<circle cx="${90 + dx}" cy="${y}" r="5" style="fill:${PURPLE}"/>`).join('')}
      <path class="ln thin" d="M74 110q8 6 16 0"/><circle class="coal" cx="76" cy="96" r="2" style="stroke:none"/><circle class="coal" cx="104" cy="96" r="2" style="stroke:none"/>
      ${line('M150 100H180L188 70L196 130L204 60L212 120L220 100H300', PURPLE, 2.4)}
      ${T(226, 52, 'おおきな なみ', 'tx-s')}
      ${T(90, 170, '13にんの あかちゃん', 'tx-s')}${T(226, 170, 'しゃっくりの たびに', 'tx-s')}`
  };
  F['hh-fisst'] = {
    alt: '2021ねん、かたい ストローで みずを つよく すってから のみこむ どうぐの ちょうさ。くらべる くみ（たいしょうぐん）は なかった',
    box: '0 0 320 210',
    svg: `${cup(90, 170, 50, 70)}<path d="M96 60L92 160" style="stroke:#8a8f94;stroke-width:8;stroke-linecap:round"/><circle cx="96" cy="70" r="5" style="fill:#e09d62"/>
      ${go('M94 150V80', IN, 2.5)}
      ${panel(170, 40, 140, 120)}${T(240, 70, 'くらべる くみ', 'tx-s')}${no(240, 104, 16)}${T(240, 144, 'なかった', 'tx')}
      ${T(90, 200, 'かたい ストロー', 'tx-s')}`
  };
  F['hh-people'] = {
    alt: 'しゃっくりに ついて わかって きた ひとたち。プラトン（とめかたを かいた）、オズボーン（68ねん）、ストラウスたち（2003ねん）、ホワイトヘッドたち（2019ねん）、アルバレス・セイフィたち（2021ねん）',
    box: '0 0 320 210',
    svg: `${[['プラトン', 'とめかたを かいた'], ['オズボーン', '68ねんの しゃっくり'], ['ストラウスたち', 'オタマジャクシせつ'], ['ホワイトヘッドたち', 'あかちゃんの のうは'], ['アルバレスたち', 'ストローの ちょうさ']].map(([n, w], i) => {
      const y = 20 + i * 38;
      return `<circle cx="28" cy="${y + 10}" r="11" style="fill:${['#e5b844', '#e3aab2', '#2e8a63', '#8f83bf', '#6a98bd'][i]}"/><circle class="ln thin" cx="28" cy="${y + 10}" r="11"/>
        ${T(48, y + 15, n, 'tx', 'start')}${T(308, y + 15, w, 'tx-s', 'end')}`;
    }).join('')}`
  };
  F['hh-timeline'] = (window.AHA_TIMELINE || (() => ({ svg: '' })))([
    { y: 'きげんぜん', t: 'プラトン『きょうえん』', t2: 'いき・うがい・くしゃみ' },
    { y: '1922', t: 'オズボーンの しゃっくりが', t2: 'はじまる（1990まで）', c: 'orange' },
    { y: '2003', t: 'ストラウスたち', t2: 'オタマジャクシせつ' },
    { y: '2019', t: 'あかちゃんの のうの なみ' },
    { y: '2021', t: 'ストローの どうぐの ちょうさ' },
  ], 'しゃっくりの れきし。きげんぜん プラトンの きょうえん、1922ねん オズボーンの しゃっくり、2003ねん ストラウスたちの かせつ、2019ねん あかちゃんの のうの なみ、2021ねん ストローの どうぐの ちょうさ');
  F['hh-look'] = {
    alt: 'みてみよう：しゃっくりを して いる ひとが いたら、すぐに とめようと せず、とけいで なんぷんで とまったかを みる。おどかさない、ふくろを かぶせない',
    box: '0 0 320 200',
    svg: `${clock(90, 96, 50, 0.8)}
      ${burst(220, 70, 22)}${T(220, 76, 'ヒック', 'tx-s')}
      ${T(220, 130, 'なんぷんで', 'tx')}${T(220, 150, 'とまった？', 'tx')}
      ${T(160, 190, 'おどかさない・ふくろは だめ', 'tx-s')}`
  };

  // ===================== きろく =====================
  F['hiccup-record'] = {
    alt: 'いちばん ながい しゃっくりは 68ねん。1ぷんに 20〜40かい',
    box: '0 0 320 190',
    svg: `${clock(90, 90, 52, 2.2)}${burst(232, 60, 26)}${T(232, 66, 'ヒック', 'tx')}
      ${T(232, 130, '68ねん', 'tx-b')}${T(232, 152, '1ぷんに 20〜40かい', 'tx-s')}`
  };
  F['hr-hog'] = {
    alt: '1922ねん 6がつ 13にち、ネブラスカしゅうの のうじょうで、ぶたの おもさを はかろうと もちあげて ころんだ ときから、しゃっくりが はじまった',
    box: '0 0 320 200',
    svg: `<path d="M20 160H300" style="stroke:#b0835a;stroke-width:2"/>
      ${pig(170, 130, 1.1)}${bodyPerson(80, 160, 1.1, '#6a98bd')}
      ${burst(80, 40, 18)}${T(80, 46, 'ヒック', 'tx-s')}
      ${T(260, 40, '1922ねん', 'tx')}${T(260, 58, '6がつ13にち', 'tx-s')}
      ${T(160, 190, 'ぶたを もちあげて ころんだ', 'tx-s')}`
  };
  F['hr-rate'] = {
    alt: '1ぷんに 20かいなら 3びょうに 1かい、40かいなら 1.5びょうに 1かい。ひるも よるも つづいた',
    box: '0 0 320 210',
    svg: `${T(20, 34, '1ぷんに 20かい', 'tx', 'start')}
      ${Array.from({ length: 5 }, (_, i) => `<circle cx="${40 + i * 60}" cy="64" r="8" style="fill:${RED}"/>`).join('')}${T(300, 94, '3びょうに 1かい', 'tx-s', 'end')}
      ${T(20, 130, '1ぷんに 40かい', 'tx', 'start')}
      ${Array.from({ length: 9 }, (_, i) => `<circle cx="${40 + i * 30}" cy="160" r="8" style="fill:${RED}"/>`).join('')}${T(300, 190, '1.5びょうに 1かい', 'tx-s', 'end')}`
  };
  F['hr-count'] = {
    alt: 'いっしょうの しゃっくりの かず。ギネスの きじは 4おく2000まんかいより おおい、スミソニアンしは およそ 4おく3000まんかい と みつもる',
    box: '0 0 320 190',
    svg: `${panel(10, 20, 140, 140)}${panel(170, 20, 140, 140)}
      ${T(80, 46, 'ギネス', 'tx-s')}${T(80, 96, '4おく', 'tx-b')}${T(80, 118, '2000まんかい', 'tx')}${T(80, 140, 'より おおい', 'tx-s')}
      ${T(240, 46, 'スミソニアン', 'tx-s')}${T(240, 96, 'およそ 4おく', 'tx-b')}${T(240, 118, '3000まんかい', 'tx')}
      ${T(160, 182, 'しりょうで すこし ちがう', 'tx-s')}`
  };
  F['hr-stop'] = {
    alt: '1990ねん 2がつの ある あさ、しゃっくりは やっと とまった。りゆうは わからない',
    box: '0 0 320 190',
    svg: `${sun(70, 70, 18)}<path d="M20 120H140" style="stroke:#e5b844;stroke-width:2"/>
      ${burst(230, 70, 26, 'white')}${T(230, 76, 'ヒック', 'tx-s')}${cross(230, 70, 30)}
      ${T(80, 150, '1990ねん 2がつ', 'tx')}${T(80, 170, 'ある あさ', 'tx-s')}${T(230, 150, 'とまった', 'tx')}${T(230, 170, 'りゆうは ふめい', 'tx-s')}`
  };
  F['hr-life'] = {
    alt: 'しゃっくりが つづくあいだも、2かい けっこんし、8にんの こどもを そだてた。オマハへ 4かい ちりょうに いったが、いえに かえると もどった。いちばん ながく とまったのは 50じかん',
    box: '0 0 320 210',
    svg: `${Array.from({ length: 8 }, (_, i) => `<g transform="translate(${30 + i * 36} 110) scale(.55)">${bodyPerson(0, 0, 1, ['#6a98bd', '#e3aab2', '#2e8a63', '#e5b844'][i % 4])}</g>`).join('')}
      ${T(160, 140, '8にんの こども', 'tx')}
      ${panel(20, 156, 280, 44)}${T(160, 176, 'オマハへ 4かい → いえで もどる', 'tx-s')}${T(160, 194, 'いちばん ながい やすみは 50じかん', 'tx-s')}`
  };
  F['hr-theory'] = {
    alt: 'みた いしゃの ひとりは、ころんだ ときに、しゃっくりを おさえる はたらきの のうの ちいさな ぶぶんが こわれたのでは ないかと かんがえた。たしかめられた こたえでは ない',
    box: '0 0 330 262',
    svg: `<g transform="translate(-24 0)">${torso({ dia: 'spasm' })}${brain(true)}${jolt(60, 226)}${jolt(164, 226)}
      ${line('M92 52L118 16H214', GRAY, 1.5, '2 3')}</g>
      ${q(262, 26)}${T(262, 64, 'おさえる ところが', 'tx-s')}${T(262, 82, 'こわれた？', 'tx-s')}
      ${T(262, 180, 'いしゃの', 'tx-s')}${T(262, 198, 'かんがえの ひとつ', 'tx-s')}`
  };
  F['hr-names'] = {
    alt: 'しゃっくりの つづく ながさと よびな。すうふんは ふつう。2にちより ながいと じぞくせい。1かげつより ながいと なんちせい。どちらも まれ',
    box: '0 0 320 200',
    svg: `<path d="M20 120H300" style="stroke:#5b5a52;stroke-width:2"/>
      ${[[40, 'すうふん', 'ふつう', '#2e8a63'], [160, '2にち より', 'じぞくせい', '#e5b844'], [270, '1かげつ より', 'なんちせい', '#c9634e']].map(([x, a, b, c]) => `<circle cx="${x}" cy="120" r="9" style="fill:${c}"/>${T(x, 96, a, 'tx-s')}${T(x, 152, b, 'tx')}`).join('')}
      ${T(215, 180, 'どちらも まれ', 'tx-s')}`
  };
  F['hr-doctor'] = {
    alt: 'しゃっくりが 2〜3にち いじょう つづく ときは、ほかに きに なる ことが なくても、いしゃに みて もらう',
    box: '0 0 320 200',
    svg: `${bodyPerson(90, 180, 1.3, '#6a98bd')}${bodyPerson(230, 180, 1.3, '#fffdf8', { hair: 'coal' })}
      <rect x="222" y="120" width="16" height="8" rx="2" style="fill:#c9634e"/>
      ${T(160, 40, '2〜3にち つづいたら', 'tx')}${T(160, 60, 'おいしゃさんへ', 'tx-b')}`
  };
  F['hr-look'] = {
    alt: 'みてみよう：とけいの びょうしんを みながら、3びょうに 1かい（1ぷんに 20かい）と 1.5びょうに 1かい（1ぷんに 40かい）の はやさを くらべる',
    box: '0 0 320 200',
    svg: `${clock(90, 96, 60, 0)}
      ${T(230, 70, '3びょうに 1かい', 'tx')}${T(230, 90, '＝ 1ぷんに 20かい', 'tx-s')}
      ${T(230, 130, '1.5びょうに 1かい', 'tx')}${T(230, 150, '＝ 1ぷんに 40かい', 'tx-s')}`
  };

  // ===================== とめかた =====================
  F['hiccup-remedies'] = {
    alt: 'しゃっくりの とめかたは ほんとうに きくのか？ ためした あとに とまっても、ほうって おいても とまったかも しれない',
    box: '0 0 320 190',
    svg: `${cup(70, 140, 50, 70)}${T(70, 168, 'ためした', 'tx-s')}
      ${go('M110 110H140', GRAY, 2)}${clock(180, 104, 30, 1.2)}${go('M220 110H250', GRAY, 2)}
      ${q(280, 104)}${T(280, 150, 'ほんとうに', 'tx-s')}${T(280, 168, 'きいた？', 'tx-s')}`
  };
  F['hm-list'] = {
    alt: 'よく しられた とめかた。いきを とめる、かみぶくろを くちに あてる、みずを いそいで のむ、グラニューとうや かわいた パンを のみこむ',
    box: '0 0 320 200',
    svg: `${panel(8, 14, 148, 82)}${panel(164, 14, 148, 82)}${panel(8, 104, 148, 82)}${panel(164, 104, 148, 82)}
      <g transform="translate(60 80) scale(.38)">${head(0, -60, 1, { puff: true })}</g>${T(110, 60, 'いきを', 'tx-s')}${T(110, 76, 'とめる', 'tx-s')}
      <path d="M190 40H230V84H190Z" style="fill:#c9a27a"/><path class="ln thin" d="M190 40H230V84H190Z"/>${T(272, 60, 'かみ', 'tx-s')}${T(272, 76, 'ぶくろ', 'tx-s')}
      ${cup(50, 170, 30, 44)}${T(110, 150, 'みずを', 'tx-s')}${T(110, 166, 'いそいで', 'tx-s')}
      ${[0, 1, 2, 3, 4].map(i => `<rect x="${190 + (i % 3) * 8}" y="${150 + Math.floor(i / 3) * 8}" width="6" height="6" style="fill:#fffdf8;stroke:#8a8f94"/>`).join('')}${T(272, 150, 'さとう', 'tx-s')}${T(272, 166, 'パン', 'tx-s')}`
  };
  F['hm-msd'] = {
    alt: 'これらの おおくは きかないか、すこし きくだけ。ビニールぶくろは はなに はりついて いきが できなく なるので つかわない。おどかさない',
    box: '0 0 320 200',
    svg: `${panel(10, 14, 300, 64)}${T(160, 40, 'おおくは きかないか', 'tx')}${T(160, 62, 'すこし きくだけ', 'tx')}
      <path d="M60 110Q50 160 70 180H130Q150 160 140 110Z" style="fill:#e8f2f5" opacity=".8"/><path class="ln thin" d="M60 110Q50 160 70 180H130Q150 160 140 110Z"/>
      ${no(140, 110, 14)}${T(100, 196, 'ビニールぶくろ', 'tx-s')}
      ${burst(240, 140, 22, 'white')}${T(240, 146, 'わっ', 'tx-s')}${no(272, 116, 14)}${T(240, 196, 'おどかさない', 'tx-s')}`
  };
  F['hm-plato'] = {
    alt: '2000ねん いじょう まえの プラトンの ほんでも、すすめられたのは いきを とめる、みずで うがい、くしゃみ だった',
    box: '0 0 320 190',
    svg: `${scroll(30, 40, 90, 110)}${[0, 1, 2, 3, 4].map(i => `<path d="M42 ${60 + i * 18}H108" style="stroke:#b8a77a;stroke-width:3"/>`).join('')}
      ${T(230, 60, 'いきを とめる', 'tx')}${T(230, 96, 'みずで うがい', 'tx')}${T(230, 132, 'くしゃみ', 'tx')}
      ${T(75, 176, 'プラトンの ほん', 'tx-s')}`
  };
  F['hm-natural'] = {
    alt: 'ほとんどの しゃっくりは なにも しなくても すうふんで とまる。だから ためした あとに とまっても、ほうほうが きいたとは いえない',
    box: '0 0 320 200',
    svg: `<path d="M30 120H290" style="stroke:#5b5a52;stroke-width:2"/>
      ${[40, 70, 100, 130, 160].map(x => `<circle cx="${x}" cy="120" r="6" style="fill:${RED}"/>`).join('')}
      <path d="M200 100V140" style="stroke:#2e8a63;stroke-width:3"/>${T(200, 90, 'とまる', 'tx-s')}
      ${T(100, 160, 'なにも しなくても', 'tx-s')}${T(100, 176, 'すうふんで', 'tx-s')}
      ${clock(260, 60, 24, 1.4)}`
  };
  F['hm-control'] = {
    alt: 'ためす くみと、ためさない くみを くらべる。この くらべる くみを「たいしょうぐん」と いう',
    box: '0 0 320 210',
    svg: `${panel(8, 14, 148, 170)}${panel(164, 14, 148, 170)}
      ${T(82, 38, 'ためす くみ', 'tx')}${[0, 1, 2].map(i => `<g transform="translate(${44 + i * 38} 130) scale(.6)">${bodyPerson(0, 0, 1, '#6a98bd')}</g>`).join('')}${cup(82, 166, 22, 28)}
      ${T(238, 38, 'ためさない くみ', 'tx')}${[0, 1, 2].map(i => `<g transform="translate(${200 + i * 38} 130) scale(.6)">${bodyPerson(0, 0, 1, '#e3aab2')}</g>`).join('')}
      ${T(238, 166, 'たいしょうぐん', 'tx-s')}
      ${T(160, 204, 'とまる はやさを くらべる', 'tx-s')}`
  };
  F['hm-tool'] = {
    alt: 'しらべた どうぐ。べんの ついた かたい くだで、コップの みずを つよく すいあげてから のみこむ。おうかくまくが ちぢみ、すぐあとに のどの ふたが しまる',
    box: '0 0 330 262',
    svg: `<g transform="translate(-24 0)">${torso({ dia: 'down', glottis: 'closed', lung: 'big' })}
      ${go('M120 200L120 226', BROWN, 3.5)}
      <path d="M150 84L262 182" style="stroke:#8a8f94;stroke-width:8;stroke-linecap:round"/><circle cx="246" cy="168" r="5" style="fill:#e09d62"/>
      ${go('M226 144L170 96', IN, 2.5)}</g>
      ${cup(240, 190, 50, 60)}
      ${T(270, 40, 'つよく すう', 'tx')}${T(270, 58, '→ のみこむ', 'tx-s')}
      ${T(60, 254, 'おうかくまくが ちぢむ', 'tx-s')}`
  };
  F['hm-study'] = {
    alt: 'ちょうさの ようす。どうぐが ほしいと もうしこんだ ひと 674にん、どういした ひと 290にん、つかえた かいとう 249にん。ふつうの とめかたより きいたと こたえた ひとは 203にんの うち 183にん',
    box: '0 0 320 220',
    svg: `${[[674, 'もうしこみ'], [290, 'どうい'], [249, 'かいとう'], [183, 'きいたと こたえた']].map(([n, l], i) => {
      const y = 24 + i * 46, w = n / 674 * 200;
      return `${T(20, y + 2, l, 'tx-s', 'start')}<rect x="20" y="${y + 8}" width="${w}" height="20" rx="4" style="fill:${['#cde2e8', '#9cc3d6', '#6a98bd', '#2e8a63'][i]}"/>
        ${T(28 + w, y + 23, n + 'にん', 'tx', 'start')}`;
    }).join('')}
      ${T(160, 210, '183にんは 203にんの うち', 'tx-s')}`
  };
  F['hm-limits'] = {
    alt: 'ろんぶんは「ほぼ 92パーセントで とまった」と かくが、こたえは じぶんで つけた 5だんかい、くらべる くみも ない。とっきょは けんきゅうしゃが もつ。だから この かずだけで きくとは いえない',
    box: '0 0 320 220',
    svg: `${T(160, 34, 'ほぼ 92%？', 'tx-b')}
      ${[['じぶんで つけた 5だんかい', 30], ['くらべる くみが ない', 64], ['とっきょは けんきゅうしゃ', 98]].map(([t, dy]) => `${q(40, 60 + dy)}${T(64, 65 + dy, t, 'tx', 'start')}`).join('')}
      ${T(160, 206, 'この かずだけで きくとは いえない', 'tx-s')}`
  };
  F['hm-look'] = {
    alt: 'みてみよう：かぞくが しゃっくりを したら、なんぷんで とまったかを なんかいか きろくする。おどかさない、ふくろは かぶせない',
    box: '0 0 320 210',
    svg: `${clock(70, 90, 46, 1)}
      <rect x="150" y="30" width="150" height="130" rx="4" style="fill:#fffdf8"/><rect class="ln thin" x="150" y="30" width="150" height="130" rx="4"/>
      ${['1かいめ　＿＿ふん', '2かいめ　＿＿ふん', '3かいめ　＿＿ふん'].map((t, i) => T(166, 64 + i * 30, t, 'tx', 'start')).join('')}
      ${T(160, 198, 'おどかさない・ふくろは だめ', 'tx-s')}`
  };
})();
