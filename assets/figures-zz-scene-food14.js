// 場面の図：おこめが とどくまで・おこめの とぎかたと むせんまい・おもち（rice-to-table / rice-washing / rice-mochi-puff の説明図）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, shadow, cloud, sun, tree, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i));

  // おこめの 1つぶ（よこ 44、たて 26 が もと）。はいがは ひだりはし
  const BODY = 'M-22 1C-22 -9 -10 -13 1 -13C13 -13 22 -8 22 0C22 9 12 13 0 13C-12 13 -22 10 -22 1Z', LOW = 'M-22 1C-22 10 -12 13 0 13C12 13 22 9 22 0C17 6 9 8 0 8C-10 8 -18 6 -22 1Z';
  const CUT = 'M-20 -3C-18 -10 -9 -13 1 -13C13 -13 22 -8 22 0C22 9 12 13 0 13C-6 13 -10 12.5 -13 11.5C-12 6 -15 0 -20 -3Z', CUTLOW = 'M-13 11.5C-10 12.5 -6 13 0 13C12 13 22 9 22 0C17 6 9 8 0 8C-6 8 -10 7.5 -13 7Z';
  const KIND = {
    momi: `<path d="M-25 1C-22 -9 -10 -15 2 -15C14 -15 23 -8 29 -1C24 10 13 15 1 15C-11 15 -22 10 -25 1Z" fill="#dcb65c"/><path d="M-25 1C-22 10 -11 15 1 15C13 15 24 10 29 -1C20 6 10 9 0 9C-10 9 -19 6 -25 1Z" fill="#bd9440"/><path d="M-19 -3Q2 -12 23 -3M-20 3Q2 9 23 2" stroke="#a87f34" stroke-width="1.1" fill="none" stroke-linecap="round"/>`,
    gen: `<path d="${BODY}" fill="#c0905a"/><path d="${LOW}" fill="#a06a3a"/><path d="M-13 -7Q-4 -10.5 8 -8.5" stroke="#dcb688" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M-22 1C-22 7 -18 10.5 -13 11.7C-10 6 -13 -1 -21.5 -3Z" fill="#e8b84a"/>`,
    white: `<path d="${CUT}" fill="#fbf8ec"/><path d="${CUTLOW}" fill="#e2dac2"/>`
  };
  const grain = (k, x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})">${KIND[k]}</g>`;
  const TONE = { gen: ['#c0905a', '#a8743f', '#d3a873'], white: ['#fffdf8', '#e9e2cc', '#f5efdf'], momi: ['#dcb65c', '#bd9440', '#e9c877'], nuka: ['#b98048', '#a06a3a', '#cd9a63'] };
  const strokes = (pts, cols, l, w) => cols.map((c, i) => `<path d="${pts.filter((_, j) => j % cols.length === i).map(([x, y, a]) => `M${f1(x)} ${f1(y)}l${f1(Math.cos(a) * l)} ${f1(Math.sin(a) * l)}`).join('')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`).join('');
  const heap = (cx, cy, w, h, n, k, l = 4, sw = 3.4) => { const r = rnd(97 + n + w), pts = range(n, () => { const u = r() * 1.76 - .88; return [cx + u * w, cy - 2 - r() * (h - 5) * Math.sqrt(1 - u * u), r() * 3]; }); return `<path d="M${f1(cx - w)} ${cy}C${f1(cx - w * .9)} ${f1(cy - h * .8)} ${f1(cx - w * .45)} ${cy - h} ${cx} ${cy - h}S${f1(cx + w * .9)} ${f1(cy - h * .8)} ${f1(cx + w)} ${cy}Z" fill="${TONE[k][1]}"/>${strokes(pts, TONE[k], l, sw)}`; };
  const fill = (x, y, w, h, n, cols = TONE.white, l = 4, sw = 3.4, seed = 31) => { const r = rnd(seed + n); return strokes(range(n, () => [x + 3 + r() * (w - 8), y + 3 + r() * (h - 6), r() * 1.2 - .6]), cols, l, sw); };
  const pool = (cx, cy, rx, ry, n, cols = TONE.white, l = 4, sw = 3.6, seed = 21) => { const q = rnd(seed); return strokes(range(n, () => { const a = q() * 6.28, d = Math.sqrt(q()); return [cx - 2 + Math.cos(a) * d * rx, cy + Math.sin(a) * d * ry, q() * 3]; }), cols, l, sw); };
  const steam = (x, y, c = WHITE, n = 2) => `<path d="${range(n, i => `M${x + i * 16} ${y}c-6 -8 6 -12 0 -20`).join('')}" stroke="${c}" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".85"/>`;
  const table = (h, y, wall, top = '#d8bd97', hi = '#ead5b3') => `${bg(h, wall)}<rect y="${y}" width="320" height="${h - y}" fill="${top}"/><rect y="${y}" width="320" height="4" fill="${hi}"/>`;
  const lens = (x, y, r, c = '#e4eaee') => `<circle cx="${x}" cy="${y + 2}" r="${r + 5}" fill="#2a2924" opacity=".12"/><circle cx="${x}" cy="${y}" r="${r + 4}" fill="#5d6c75"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const win = (x, y, w = 60, h = 42) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${WHITE}"/><rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" fill="#a9cfe0"/><path d="M${x + w / 2} ${y + 4}V${y + h - 4}" stroke="${WHITE}" stroke-width="3"/>`;
  // ボウル：ふちの まんなかが (x, y)
  const tub = (x, y, r, h, c, water = '#f1ecdc') => `${shadow(x, y + h + 1, r * .8, r * .12)}<path d="M${x - r} ${y}C${x - r} ${f1(y + h * .7)} ${f1(x - r * .7)} ${y + h} ${f1(x - r * .4)} ${y + h}H${f1(x + r * .4)}C${f1(x + r * .7)} ${y + h} ${x + r} ${f1(y + h * .7)} ${x + r} ${y}Z" fill="${c[0]}"/><path d="M${f1(x + r * .55)} ${y}H${x + r}C${x + r} ${f1(y + h * .7)} ${f1(x + r * .7)} ${y + h} ${f1(x + r * .4)} ${y + h}H${f1(x + r * .15)}Q${f1(x + r * .55)} ${f1(y + h * .7)} ${f1(x + r * .55)} ${y}Z" fill="${c[1]}"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f1(r * .27)}" fill="${c[2]}"/><ellipse cx="${x}" cy="${f1(y + r * .03)}" rx="${f1(r * .91)}" ry="${f1(r * .22)}" fill="${water}"/>`;
  const STEEL = ['#b7c2c8', '#8fa0a9', '#dfe6e8'];
  // うえからの うで：そでの はしから てくびまで
  const reach = (x0, y0, x1, y1, c, w = 13) => `<path d="M${x0} ${y0}L${f1(x0 + (x1 - x0) * .55)} ${f1(y0 + (y1 - y0) * .55)}" stroke="${c}" stroke-width="${w + 4}" stroke-linecap="round"/><path d="M${f1(x0 + (x1 - x0) * .6)} ${f1(y0 + (y1 - y0) * .6)}L${x1} ${y1}" stroke="#f3cfae" stroke-width="${w}" stroke-linecap="round"/>`;
  const swirl = (x, y, r, c, w = 4) => `<path d="M${x - r} ${y + 3}C${x - r} ${y - r * .5} ${x + r} ${y - r * .5} ${x + r - 2} ${y + 1}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path d="M${x + r + 5} ${y - 4}L${x + r - 3} ${y + 9}L${x + r - 10} ${y - 3}Z" fill="${c}"/>`;

  // ---------- いね ----------
  const DG = '#5f9a4c', LG = '#8cc063';
  const clump = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 0Q-6 -26 -17 -44M3 0Q6 -26 18 -42M-1 0Q-2 -30 -7 -54" stroke="${DG}" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M1 0Q2 -30 1 -52M2 0Q4 -30 10 -52" stroke="${LG}" stroke-width="3.6" fill="none" stroke-linecap="round"/></g>`;
  const paddyBack = (y, c = '#a9c79a') => `<path d="M0 ${y - 12}Q80 ${y - 44} 170 ${y - 20}T320 ${y - 30}V${y + 12}H0Z" fill="${c}"/>`;

  add('rt-water', '320 216', 'たんぼのみずのりょうをかえて、いねをさむさからまもる', `
    ${bg(216, '#b4c4cd')}${cloud(58, 28, 1, '#94a7b2')}${cloud(286, 60, .9, '#a2b3bc')}${paddyBack(92, '#8fa897')}
    <path d="M120 58h42q9 0 9 -7t-8 -6M150 68h52q9 0 9 7t-8 6M226 50h30" stroke="#e6edf0" stroke-width="3" fill="none" stroke-linecap="round"/>
    <rect y="96" width="320" height="120" fill="#a9c0c6"/>
    ${[112, 154, 196, 238, 280].map((x, i) => clump(x, 180, i % 2 ? 1.6 : 1.7)).join('')}
    <path d="M60 122H320V182H60Z" fill="#6a98bd" opacity=".5"/><path d="M60 122H320" stroke="#e2eff5" stroke-width="3"/><path d="M100 160H312" stroke="#fffdf8" stroke-width="2" stroke-dasharray="6 5"/>
    <path d="M0 112H58Q74 114 82 142L94 178Q200 174 320 178V216H0Z" fill="#8f6f4a"/><path d="M0 112H58Q74 114 82 142L85 151Q70 124 54 120H0Z" fill="#7fae5c"/>
    <path d="M0 134H76V148H0Z" fill="#7d8f98"/><path d="M0 137H78V145H0Z" fill="#8fc0dc"/><path d="M76 137Q92 138 94 158L88 164Q86 146 76 145Z" fill="#cfe6f0"/>
    ${person(34, 112, 1.6, { top: '#e09d62', bottom: '#5a5f70' })}<path d="M24 69H44L42 76H26Z" fill="#c9634e"/>
    ${arrow(300, 126, 0, 28, '#fffdf8', 9)}
    ${tag(200, 26, 'さむい ひは みずを ふかく', null, null, 13)}${tag(174, 200, 'みずの りょうを かえて まもる', null, null, 13)}`);

  // ひりょう・くさとり・むし
  {
    const N = 21, st = range(N, i => { const u = (i - 10) / 10, k = i % 3 * 7; return [u, 82 + u * 58, 66 + Math.abs(u) * 34 + k]; });
    const stem = m => st.filter((_, i) => i % 2 === m).map(([u, x, y]) => `M${f1(82 + u * 9)} 200Q${f1(82 + u * 26)} ${f1(y + 60)} ${f1(x)} ${f1(y)}`).join('');
    const ear = st.map(([u, x, y]) => { const d = u < 0 ? -1 : 1; return `M${f1(x)} ${f1(y)}q${f1(d * 3)} -9 ${f1(d * 8)} -5t${d * 5} 13`; }).join('');
    add('rt-care', '320 240', 'ひりょうをやり、ざっそうをぬき、むしをふせいで、くきがのびてほが20ぽんあまりになるまでそだてる', `
      ${bg(240, '#dcebee')}${sun(296, 24, 11)}${paddyBack(96)}<rect y="92" width="320" height="100" fill="#8dbb74"/><path d="M0 104H320M0 118H320M0 136H320M0 158H320" stroke="#7aa863" stroke-width="5" stroke-dasharray="3 4"/>
      <path d="M0 178H320V240H0Z" fill="#a9cfe0"/><path d="M8 190H48M130 186H168M232 188H262" stroke="#e2eff5" stroke-width="3" stroke-linecap="round"/><path d="M0 204Q160 196 320 204V240H0Z" fill="#8f6f4a"/>
      <path d="${stem(0)}" stroke="${DG}" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="${stem(1)}" stroke="${LG}" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="${ear}" stroke="#b7a23f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="${ear}" stroke="#e3d272" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="2 4"/>
      ${person(200, 208, 1.9, { top: '#6a98bd', bottom: '#5a5f70', arm: '<path d="M-6 -21.5L-10 -14" stroke="#6a98bd" stroke-width="3.6" stroke-linecap="round"/><circle cx="-10.4" cy="-12.6" r="1.8" fill="#f3cfae"/><path d="M6 -21.5L14 -26" stroke="#6a98bd" stroke-width="3.6" stroke-linecap="round"/>' })}<path d="M182 135Q200 118 218 135Z" fill="#e6cd8a"/><path d="M178 135H222" stroke="#d3b566" stroke-width="5" stroke-linecap="round"/>
      <path d="M230 158q-8 -14 -15 -17M230 158q-1 -16 2 -24M230 158q8 -12 16 -13" stroke="#3f7d55" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M230 160q-5 6 -4 13M230 160v14M230 160q5 5 5 12" stroke="#e0cda6" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="230" cy="158" r="4" fill="#f3cfae"/>
      ${shadow(286, 212, 26, 4)}<path d="M266 166H306L309 210H263Z" fill="#fffdf8"/><path d="M294 166H306L309 210H296Z" fill="#dcd6c6"/><path d="M265 184H307.200L308 197H264Z" fill="#5f9f7f"/><path d="M268 166Q286 154 304 166Z" fill="#d9c9a4"/>${strokes([[272, 163, 0], [279, 161, 0], [286, 160, 0], [293, 161, 0], [299, 163, 0]], ['#f7f2e4'], .1, 5)}
      <g transform="translate(274 88)"><path d="M-9 -3L-15 -8M-9 4L-15 8M9 -3L15 -8M9 4L15 8M-3 -11L-6 -18M3 -11L6 -18" stroke="#5a6b3c" stroke-width="2.2" stroke-linecap="round"/><path d="M0 -13C6 -13 11 -7 10 0Q8 12 0 15Q-8 12 -10 0C-11 -7 -6 -13 0 -13Z" fill="#7a9445"/><path d="M-7 -3H7L0 9Z" fill="#a3b965"/><circle r="22" fill="none" stroke="#c9634e" stroke-width="4"/><path d="M-15.500 -15.500L15.500 15.500" stroke="#c9634e" stroke-width="4"/></g>
      ${tag(82, 24, 'ほが 20ぽん あまり', null, null, 13)}${tag(82, 222, 'くきが ふえる', 84, 172, 13)}${tag(200, 112, 'くさを ぬく', null, null, 12)}${tag(258, 50, 'むしを ふせぐ', null, null, 12)}${tag(282, 226, 'ひりょう', null, null, 12)}`);
  }

  // はな：ひらいた もみの なかから おしべ
  {
    const flower = (x, y, s, r = 0, open = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${open ? `<path d="M0 26C-24 18 -30 -4 -22 -24C-8 -14 2 6 0 26Z" fill="#8cb75c"/><path d="M0 26C24 18 30 -4 22 -24C8 -14 -2 6 0 26Z" fill="#a9cd74"/><path d="M0 20L-13 -18M0 20L-5 -25M0 20L5 -25M0 20L13 -18" stroke="#eef3dc" stroke-width="1.6"/><path d="M-14 -24v9M-5.500 -32v9M5.500 -32v9M14 -24v9" stroke="#fffdf8" stroke-width="5.500" stroke-linecap="round"/><path d="M0 22q-7 -4 -7 -12M0 22q7 -4 7 -12" stroke="#fffdf8" stroke-width="3.500" stroke-linecap="round" fill="none"/>` : '<path d="M0 26C-16 16 -14 -12 0 -26C14 -12 16 16 0 26Z" fill="#a9cd74"/><path d="M0 26C-16 16 -14 -12 0 -26C-6 -8 -6 10 0 26Z" fill="#8cb75c"/>'}</g>`;
    const ax = range(9, i => { const t = i / 8; return [44 + 84 * t, 62 - 74 * t + 118 * t * t]; });
    const sp = ax.slice(1).flatMap(([x, y], i) => [[x + 2, y - 11], [x + 11, y + 4], [x - 9, y + 11], [x + 1, y + 24], ...(i > 1 ? [[x + 9, y + 15]] : [])]).filter(([, y]) => y < 176);
    add('rt-flower', '320 232', '1ぽんのほに100〜200このしろいちいさなはながさく。ひらいているのはやく2じかん。ひとつのはながもみ1つぶになる', `
      ${bg(232, '#cfe0c4')}<path d="M0 150Q80 120 160 146T320 138V232H0Z" fill="#b4cfa0"/><path d="M200 232C190 180 170 160 150 150M240 232C246 190 262 170 280 164M12 232C10 190 4 170 0 160" stroke="#9dbf88" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M40 232C34 170 32 110 44 62" stroke="${DG}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M39 180C54 130 82 128 96 196" stroke="${LG}" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M${ax.map(p => p.map(f1).join(' ')).join('L')}" stroke="#7fae5c" stroke-width="3.500" fill="none" stroke-linejoin="round"/>
      <path d="${sp.map(([x, y]) => `M${f1(x)} ${f1(y)}l3 8`).join('')}" stroke="#86b054" stroke-width="8" stroke-linecap="round"/><path d="${sp.map(([x, y]) => `M${f1(x + 5)} ${f1(y - 1)}l3 -3M${f1(x + 7)} ${f1(y + 4)}l4 -1M${f1(x - 3)} ${f1(y + 4)}l-3 3`).join('')}" stroke="#fffdf8" stroke-width="3.400" stroke-linecap="round"/>
      <path d="M120 74L172 40L176 104Z" fill="${WHITE}" opacity=".45"/>${lens(206, 72, 40, '#e8f0dd')}${flower(206, 78, 1.150)}
      ${next(257, 72, '#c97f3e')}${grain('momi', 291, 72, .8, -6)}
      <circle cx="184" cy="162" r="27" fill="#5d6c75"/><circle cx="184" cy="162" r="23.500" fill="${WHITE}"/><path d="M184 162V138.500A23.500 23.500 0 0 1 204.400 150.200Z" fill="#efc95f"/><path d="M184 141v4M205 162h-4M184 183v-4M163 162h4" stroke="${INK}" stroke-width="2"/><path d="M184 162V146M184 162L196 155" stroke="${INK}" stroke-width="2.600" stroke-linecap="round"/>
      ${flower(240, 166, .72)}${next(266, 162, '#c97f3e')}${flower(294, 164, .72, 0, 0)}
      ${tag(94, 20, 'しろい はな 100〜200こ', null, null, 12)}${tag(270, 122, 'もみ 1つぶに', null, null, 12)}${tag(226, 208, 'ひらくのは やく 2じかん', null, null, 13)}`);
  }

  // コンバイン：ひだりへ すすみながら かる
  {
    const r = rnd(41), xs = range(17, i => 2 + i * 5.6 + r() * 3);
    add('rt-harvest', '320 224', 'コンバインでいねをかりながら、もみをはずす', `
      ${bg(224, '#d3e6ee')}${sun(38, 30, 12)}${cloud(250, 32, .9)}<path d="M0 86Q70 48 160 74T320 60V110H0Z" fill="#8fb08a"/><rect y="98" width="320" height="26" fill="#dcb65c"/><path d="M0 104H320M0 114H320" stroke="#c9a045" stroke-width="5" stroke-dasharray="4 4"/>
      <rect y="122" width="320" height="102" fill="#b8946a"/><path d="M130 178v-10M146 178v-9M274 184v-10M286 184v-10M298 184v-10M310 184v-10M280 172v-8M304 172v-8" stroke="#d9bd74" stroke-width="4" stroke-linecap="round"/><path d="M0 186H320V224H0Z" fill="#a27e55"/>
      <path d="${xs.map(x => `M${f1(x)} 188Q${f1(x + 1)} 140 ${f1(x + 3)} 108`).join('')}" stroke="#c4a94c" stroke-width="3" fill="none"/><path d="${xs.map((x, i) => `M${f1(x + 3)} ${108 + i % 3 * 3}q-5 -12 -11 -2t-3 16`).join('')}" stroke="#e6bf5a" stroke-width="5.500" fill="none" stroke-linecap="round"/><path d="${xs.map((x, i) => `M${f1(x + 3)} ${108 + i % 3 * 3}q-5 -12 -11 -2t-3 16`).join('')}" stroke="#bd9440" stroke-width="1.500" fill="none" stroke-dasharray="3 4"/>
      ${shadow(204, 192, 96, 6)}
      <path d="M96 182L114 176L150 124L168 134L132 186Z" fill="#a84c39"/><path d="M104 178L150 126M114 182L158 132" stroke="#e6bf5a" stroke-width="5" stroke-linecap="round"/><path d="M90 188L118 172L132 188Z" fill="#8d9ca4"/><path d="M90 188H132" stroke="#dfe6e8" stroke-width="3"/>
      <rect x="142" y="162" width="124" height="28" rx="14" fill="#3f4a50"/>${range(5, i => `<circle cx="${156 + i * 24}" cy="176" r="8" fill="#7d8f98"/>`).join('')}
      <path d="M146 112H264Q274 112 274 122V164H146Z" fill="#c9634e"/><path d="M146 152H274V164H146Z" fill="#a84c39"/><path d="M150 64H196V114H146Z" fill="#a84c39"/><path d="M154 69H191V106H151Z" fill="#cfe6f0"/>${person(173, 116, 1.050, { top: '#5f9f7f', legs: false })}<path d="M146 104H196V118H146Z" fill="#c9634e"/><rect x="144" y="60" width="58" height="7" rx="3" fill="#e09a8a"/>
      <rect x="202" y="104" width="62" height="50" rx="6" fill="#7d3a2d"/><rect x="205" y="107" width="56" height="44" rx="4" fill="#f3e6d6"/><rect x="209" y="113" width="48" height="14" rx="7" fill="#8d9ca4"/><path d="M215 111v18M224 111v18M233 111v18M242 111v18M251 111v18" stroke="#5d6c75" stroke-width="3" stroke-linecap="round"/>${strokes([[212, 135, .8], [222, 133, 1.300], [231, 137, .5], [241, 133, 1], [250, 136, .7]], ['#dcb65c'], 3, 4)}<path d="M208 149Q232 136 258 149Z" fill="#dcb65c"/>
      <path d="M272 126L296 142" stroke="#8d9ca4" stroke-width="11"/><path d="M296 146l5 14M302 146l10 12M292 148l1 14" stroke="#d9bd74" stroke-width="4" stroke-linecap="round"/>
      ${arrow(110, 206, -90, 24, '#fffdf8', 8)}
      ${tag(110, 84, 'かる', 112, 178, 13)}${tag(262, 82, 'もみを はずす', 233, 120, 12.500)}${tag(228, 206, 'かりながら もみを はずす', null, null, 13)}`);
  }

  // さぎょうごや：かんそうき → もみすりき → げんまい
  add('rt-dry-hull', '320 232', 'もみをかんそうきでかわかし、もみがらをとってげんまいにする。おこめのすいぶんはやく15%', `
    ${bg(232, '#d9c4a2')}<path d="M40 0V168M80 0V168M120 0V168M160 0V168M200 0V168M240 0V168M280 0V168" stroke="#cbb48e" stroke-width="2"/><rect y="164" width="320" height="68" fill="#a9a08f"/><rect y="164" width="320" height="4" fill="#c2baa9"/>
    ${shadow(60, 184, 52, 6)}<path d="M14 44L30 26H90L106 44Z" fill="#dfe6e8"/><rect x="14" y="44" width="92" height="138" rx="3" fill="#a9b9c0"/><rect x="88" y="44" width="18" height="138" fill="#8d9ca4"/>
    <rect x="22" y="54" width="60" height="78" rx="6" fill="#f7e3c4"/><clipPath id="rt-dry-hull-a"><rect x="22" y="54" width="60" height="78" rx="6"/></clipPath><g clip-path="url(#rt-dry-hull-a)">${fill(20, 72, 66, 34, 66, TONE.momi, 5, 4.500)}</g><path d="M34 128c-6 -7 6 -9 0 -17M52 128c-6 -7 6 -9 0 -17M70 128c-6 -7 6 -9 0 -17" stroke="#d9743c" stroke-width="4" fill="none" stroke-linecap="round"/>
    <rect x="22" y="140" width="60" height="34" rx="4" fill="#5d6c75"/><path d="M36 170C27 168 28 157 35 149C37 155 44 158 43 164Q42 170 36 170ZM56 170C47 168 48 157 55 149C57 155 64 158 63 164Q62 170 56 170Z" fill="#e0813c"/><path d="M36 170Q31 166 35 159Q40 164 36 170ZM56 170Q51 166 55 159Q60 164 56 170Z" fill="#f7d27a"/>
    ${next(116, 118)}
    ${shadow(178, 184, 44, 6)}${heap(174, 68, 30, 14, 30, 'momi')}<path d="M136 66H212L194 94H154Z" fill="#b7bdbf"/><path d="M190 66H212L194 94H184Z" fill="#8d9ca4"/><rect x="138" y="92" width="72" height="90" rx="6" fill="#5f9f7f"/><path d="M192 92H204Q210 92 210 98V176Q210 182 204 182H192Z" fill="#4b8467"/>
    <rect x="146" y="100" width="42" height="42" rx="5" fill="#f3ead4"/><circle cx="157" cy="121" r="9" fill="#5d6c75"/><circle cx="178" cy="121" r="9" fill="#5d6c75"/><circle cx="157" cy="121" r="3" fill="#b7bdbf"/><circle cx="178" cy="121" r="3" fill="#b7bdbf"/>${grain('momi', 167, 107, .24, 80)}${grain('gen', 167, 136, .24, 80)}
    <path d="M150 182V164H176V182Z" fill="#36624c"/>${heap(163, 184, 24, 13, 26, 'momi', 3, 2.400)}
    ${next(220, 118)}
    ${shadow(270, 184, 38, 6)}<path d="M240 116H302L308 182H234Z" fill="#c9a879"/><path d="M286 116H302L308 182H290Z" fill="#b08c5e"/>${heap(271, 118, 30, 18, 38, 'gen')}<path d="M239 114H303V122H239Z" fill="#ddc299"/>${grain('gen', 268, 152, 1.050, -6)}
    ${tag(60, 202, 'かわかす', null, null, 13)}${tag(170, 202, 'もみすり', null, null, 13)}${tag(270, 202, 'げんまい', null, null, 13)}${tag(244, 26, 'すいぶん やく 15%', 266, 104, 13)}${tag(140, 46, 'もみ', 164, 60, 12)}`);

  // せいまいこうじょう：のこる おもさ
  {
    const sack = (x, h, c, d, hi, k) => `${shadow(x, 178, 40, 5)}<path d="M${x - 31} ${176 - h}H${x + 31}L${x + 36} 176H${x - 36}Z" fill="${c}"/><path d="M${x + 14} ${176 - h}H${x + 31}L${x + 36} 176H${x + 18}Z" fill="${d}"/>${heap(x, 178 - h, 29, 15, 36, k)}<path d="M${x - 32} ${174 - h}H${x + 32}V${182 - h}H${x - 32}Z" fill="${hi}"/>`;
    add('rt-polish', '320 226', 'せいまいで、げんまいのぬかとはいがをけずる。のこるおもさはげんまいの90〜92%', `
      ${bg(226, '#cad8dc')}<rect y="30" width="320" height="10" fill="#b3c4ca"/><path d="M30 40V150M290 40V150" stroke="#b9c9cf" stroke-width="8"/><rect y="150" width="320" height="76" fill="#b9ad98"/><rect y="150" width="320" height="4" fill="#d0c6b3"/>
      ${sack(56, 74, '#c9a879', '#b08c5e', '#ddc299', 'gen')}${grain('gen', 54, 144, 1.200, -6)}
      ${next(104, 118)}
      ${shadow(162, 186, 52, 7)}<path d="M126 30H198L184 56H140Z" fill="#b7bdbf"/><path d="M178 30H198L184 56H172Z" fill="#8d9ca4"/><rect x="118" y="54" width="88" height="130" rx="8" fill="#4f7fa8"/><path d="M186 54H198Q206 54 206 62V176Q206 184 198 184H186Z" fill="#3f688c"/><circle cx="154" cy="94" r="29" fill="#3f688c"/><circle cx="154" cy="94" r="25" fill="#f3ead4"/>
      ${grain('gen', 154, 94, .82, -6)}<path d="M142 84Q152 80 170 88Q174 96 166 102Q150 108 142 102" fill="none" stroke="#fbf8ec" stroke-width="6" stroke-linecap="round"/><path d="M135 84A21 21 0 0 1 162 74M173 104A21 21 0 0 1 146 114" stroke="#c97f3e" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M160 68L170 77L158 80ZM148 120L138 111L150 108Z" fill="#c97f3e"/>
      <rect x="128" y="138" width="54" height="42" rx="4" fill="#2f4d68"/>${heap(155, 180, 25, 27, 44, 'nuka', .1, 3.600)}
      ${next(218, 118)}
      ${sack(270, 67.300, '#fffdf8', '#dcd6c6', '#f0e9d8', 'white')}<path d="M241 128H299L301 162H238.500Z" fill="#a9cfe0"/>${grain('white', 270, 145, 1.100, -6)}
      ${tag(56, 60, '100', null, null, 15)}${tag(270, 66, '90〜92', null, null, 15)}${tag(56, 200, 'げんまい', null, null, 13)}${tag(262, 200, 'しろい おこめ', null, null, 13)}${tag(155, 204, 'ぬか', 155, 172, 13)}${tag(162, 18, 'せいまいき', null, null, 13)}`);
  }

  // みちから みる：おくへ つづく れつ
  {
    const rows = [[118, .18, 13], [130, .28, 20], [148, .42, 30], [174, .58, 43]], VX = 120;
    const cl = (w, m) => rows.map(([y, s, d]) => range(33, i => i - 16).map(i => VX + i * d).filter(x => x > -8 && x < 328).map(x => m.map(([a, b]) => `M${Math.round(x + a * .3 * s)} ${y}l${f1(a * s * .7)} ${Math.round(-b * s)}`).join('')).join('')).map((d, i) => `<path d="${d}" stroke="${w}" stroke-width="${f1(rows[i][1] * 6)}" stroke-linecap="round"/>`).join('');
    add('rt-look-rows', '320 252', 'たんぼのそばをとおったら、みちからいねのかぶをみる。なえを4〜5ほんまとめてうえたかぶが、れつになってならんでいる。なつは、ほからでているしろいちいさなはなをさがす', `
      ${bg(252, '#cfe6ee')}${cloud(40, 30, .9)}<path d="M0 100Q80 70 170 94T320 86V112H0Z" fill="#a9c79a"/><rect y="106" width="320" height="90" fill="#a9cfe0"/><rect y="104" width="320" height="4" fill="#7fae5c"/>
      ${cl(DG, [[-15, 38], [15, 36]])}${cl(LG, [[-5, 46], [7, 46]])}
      <path d="M0 184H320V204H0Z" fill="#7fae5c"/><path d="M0 184H320V188H0Z" fill="#9cc47c"/><rect y="200" width="320" height="52" fill="#b5b0a6"/><path d="M0 230H320" stroke="#d6d2c8" stroke-width="4" stroke-dasharray="26 16"/>
      <path d="M206 158L170 86L262 80Z" fill="${WHITE}" opacity=".4"/><ellipse cx="206" cy="164" rx="22" ry="20" fill="none" stroke="${WHITE}" stroke-width="3"/>
      ${lens(182, 50, 38, '#dcebe4')}<path d="M148 66A38 38 0 0 0 216 66Z" fill="#a9cfe0"/><path d="M178 80Q172 50 160 32M186 80Q194 50 206 34M181 80Q180 46 172 24" stroke="${DG}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M182 80Q184 44 184 20M184 80Q188 46 196 24" stroke="${LG}" stroke-width="5" fill="none" stroke-linecap="round"/>
      ${lens(276, 50, 34, '#e8f0dd')}<path d="M258 78C256 50 262 26 278 32Q292 38 294 66" stroke="#7fae5c" stroke-width="3.500" fill="none"/><path d="M268 34l3 8M278 32l0 9M286 38l-2 9M291 47l-4 8M293 58l-4 7M274 44l1 7" stroke="#86b054" stroke-width="7" stroke-linecap="round"/><path d="M263 40l-4 2M272 28l0 -4M282 30l3 -4M292 38l5 -3M297 49l5 -1M298 60l5 1M268 48l-3 4M280 50l1 4" stroke="#fffdf8" stroke-width="4" stroke-linecap="round"/>
      ${person(60, 242, 2, { top: '#e0b04a', bottom: '#4f6f8c', arm: '<path d="M-6 -21.5L-8.6 -13.5" stroke="#e0b04a" stroke-width="3.6" stroke-linecap="round"/><circle cx="-8.9" cy="-12.2" r="1.8" fill="#f3cfae"/><path d="M6 -21.5L15 -27" stroke="#e0b04a" stroke-width="3.6" stroke-linecap="round"/><circle cx="16.6" cy="-28" r="1.9" fill="#f3cfae"/>' })}<path d="M42 170Q60 150 78 170Z" fill="#f0dca4"/><path d="M36 170H84" stroke="#dcc27c" stroke-width="5" stroke-linecap="round"/>
      ${tag(166, 106, '1かぶ 4〜5ほん', null, null, 12)}${tag(272, 106, 'しろい はな', null, null, 12)}${tag(190, 230, 'みちから れつを みる', null, null, 13)}`);
  }

  // ---------- とぎかた・むせんまい ----------
  add('wash-hadanuka', '320 240', 'しろいおこめのひょうめんにはこまかいみぞがたくさんあり、そこにねばるぬか（はだぬか）がつまっている。みずにいれるととけだしてしろくにごる', `
    ${table(240, 104, '#d5e3d8')}
    <path d="M62 44L150 40L190 156Z" fill="${WHITE}" opacity=".45"/>${grain('white', 56, 48, 1.700, -8)}<circle cx="66" cy="44" r="9" fill="none" stroke="#5d6c75" stroke-width="2.500"/>
    ${lens(226, 92, 70, '#dbe8ec')}<clipPath id="wash-hadanuka-a"><circle cx="226" cy="92" r="70"/></clipPath><g clip-path="url(#wash-hadanuka-a)"><path d="M150 64H302V110H150Z" fill="#b98048"/>${range(5, i => `<path d="M${163 + i * 31} 66l6 6M${158 + i * 31} 73l5 4M${166 + i * 31} 82l3 5" stroke="#8f5a2e" stroke-width="3" stroke-linecap="round"/>`).join('')}
      <path d="M150 170V92${range(5, i => `C${152 + i * 31} ${i ? 60 : 60} ${174 + i * 31 - 14} 54 ${168 + i * 31} 58S${173 + i * 31} 96 ${181 + i * 31} 96`).join('')}V170Z" fill="#fbf8ec"/><path d="M150 134Q226 118 302 134V170H150Z" fill="#ece4cf"/></g>
    ${tub(76, 146, 60, 48, STEEL, '#e4ddc8')}${pool(76, 152, 34, 4, 22)}<path d="M36 146q10 -7 20 0t20 0M84 141q8 -5 16 0t16 0" stroke="#fffdf8" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${T(212, 122, 'しろい おこめの', 13)}${T(212, 139, 'ひょうめん', 13)}<path d="M273 184V80" stroke="${INK}" stroke-width="1.300"/>${tag(230, 184, 'みぞに つまった はだぬか', null, null, 12)}<circle cx="273" cy="80" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>${tag(160, 220, 'みずに とけると しろく にごる', null, null, 13)}`);

  // のこった ぬかの おもさ：1g ＝ 180
  {
    const row = (y, v, c, d, n) => { const w = f1(v * 180); return `<rect x="84" y="${y - 6}" width="222" height="44" rx="6" fill="#8fa0a9"/><rect x="88" y="${y - 2}" width="214" height="36" rx="3" fill="#dfe6e8"/><rect x="94" y="${y}" width="${w}" height="32" fill="#a06a3a"/>${fill(93, y - 1, w + 4, 34, Math.round(w), TONE.nuka, .1, 4)}${shadow(44, y + 38, 28, 4)}<path d="M24 ${y - 6}H64L68 ${y + 37}H20Z" fill="${c}"/><path d="M52 ${y - 6}H64L68 ${y + 37}H54Z" fill="${d}"/><path d="M24 ${y - 13}H64V${y - 4}H24Z" fill="${d}"/>${grain('white', 43, y + 16, .72, -6)}${T(44, y + 56, n, 12.500)}`; };
    add('wash-residual', '320 222', 'おこめ100gにのこっていたぬかは、ふつうのはくまいでへいきん1.13g、むせんまいでへいきん0.24gだった（2001ねん、なごやし）', `
      ${bg(222, '#e3dcc9')}<path d="M0 0H320V34H0Z" fill="#cfd9c6"/><rect y="196" width="320" height="26" fill="#cbb58d"/>
      ${row(54, 1.13, '#e0b04a', '#c4933a', 'はくまい')}${row(134, .24, '#6a98bd', '#4f7fa8', 'むせんまい')}
      ${T(160, 23, 'おこめ 100gに のこった ぬか', 14)}${T(286, 75, '1.13g', 14, '#fffdf8', 'end', 700)}${T(146, 155, '0.24g', 15, '', 'start', 700)}${T(198, 213.5, '2001ねん なごやしの しらべ', 12.500)}`);
  }

  // てばやく / ゆっくり
  add('wash-quick', '320 228', 'おこめはあらっているあいだもみずをすう。ゆっくりだとぬかのとけたみずをすってぬかくさくなるので、てばやく、みずをかえて2〜3かいあらう', `
    ${bg(228, '#cfe0dd')}<rect y="120" width="172" height="108" fill="#d8bd97"/><rect y="120" width="172" height="4" fill="#ead5b3"/>
    <path d="M14 34H40Q56 34 56 48V62" stroke="#8fa0a9" stroke-width="9" fill="none"/><path d="M52 66V128" stroke="#8fc0dc" stroke-width="8" stroke-linecap="round" opacity=".9"/>
    ${tub(86, 134, 64, 52, STEEL, '#e9efe9')}${pool(88, 140, 42, 6, 44)}
    ${reach(164, 50, 104, 134, '#c9634e', 14)}<path d="M104 134l-9 5M104 134l-3 7M106 135l4 6" stroke="#f3cfae" stroke-width="5" stroke-linecap="round"/>${swirl(88, 124, 40, '#4f7fa8', 4.500)}
    <path d="M172 0H320V228H172Z" fill="#c7b48c"/><path d="M172 58q12 -8 25 0t25 0t25 0t25 0t25 0t25 0V228H172Z" fill="#d9c9a0"/>${fill(180, 66, 136, 116, 46, ['#a8743f', '#c08a52'], .1, 3.500)}
    ${grain('white', 246, 122, 1.800, -6)}<path d="M212 118C214 104 230 96 248 96Q234 112 236 142Q218 138 212 118Z" fill="#cda56c" opacity=".55"/>
    ${arrow(214, 100, 130, 14, '#8f5a2e', 6)}${arrow(280, 100, 230, 14, '#8f5a2e', 6)}${arrow(218, 146, 50, 14, '#8f5a2e', 6)}${arrow(280, 142, -50, 14, '#8f5a2e', 6)}
    ${tag(86, 208, 'てばやく 2〜3かい', null, null, 13)}${tag(108, 20, 'みずを かえて', null, null, 13)}${tag(246, 26, 'ゆっくりだと…', null, null, 13)}${tag(246, 180, 'ぬかの みずを すう', null, null, 12)}${T(246, 212, 'ぬかくさく なる', 13.500)}`);

  // むかしと いま
  add('wash-then-now', '320 232', 'むかしはせいまいがあまく、ぬかをごしごしとぎおとした。いまはぬかがほとんどのこらないので、シャカシャカとかるくまぜればよい', `
    ${bg(232, '#cfe0dd')}<rect width="158" height="232" fill="#c7a47c"/><path d="M0 40H158M0 80H158M0 120H158" stroke="#b5916a" stroke-width="2"/><rect x="158" width="4" height="232" fill="${WHITE}"/>
    ${win(170, 40, 50, 40)}<rect x="270" y="34" width="50" height="54" fill="#e09d62"/><path d="M272 36H318V86H272Z" fill="#edb988"/><path d="M280 58v10" stroke="#8a6449" stroke-width="3"/>
    <path d="M6 128V94Q6 82 24 82H36Q54 82 54 94V128Z" fill="#8a7a69"/><path d="M18 128V112Q30 100 42 112V128Z" fill="#4a3f38"/><path d="M8 82H52L48 70H12Z" fill="#3a3f42"/><rect x="6" y="66" width="48" height="6" rx="2" fill="#8a6449"/>
    ${person(96, 164, 2.500, { top: '#5b6f96', hair: '#3a3230', legs: false, mouth: 'M-1.6 -27H1.6', arm: '<path d="M-6 -21L-8 -12L-3 -5M6 -21L8 -12L3 -5" stroke="#4a5c80" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' })}<path d="M88 104l8 10l8 -10" stroke="#f3e6d6" stroke-width="4" fill="none"/>
    ${person(238, 164, 2.500, { top: '#5f9f7f', long: true, hair: '#6b4a35', legs: false, arm: '<path d="M-6 -21L-9 -13" stroke="#4b8467" stroke-width="3.8" stroke-linecap="round"/><path d="M6 -21L8 -12L3 -5" stroke="#4b8467" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' })}
    <rect y="156" width="158" height="76" fill="#96714e"/><rect y="156" width="158" height="4" fill="#b08a63"/><rect x="162" y="156" width="158" height="76" fill="#d9dfe0"/><rect x="162" y="156" width="158" height="4" fill="${WHITE}"/>
    ${tub(96, 152, 48, 38, ['#c08a52', '#9c6a3c', '#d9ab75'], '#cfb98a')}<path d="M60 174Q96 184 132 174" stroke="#7a5230" stroke-width="3" fill="none"/>${pool(96, 154, 28, 4, 16)}<path d="M88 151L92 140M104 151L100 140" stroke="#f3cfae" stroke-width="9" stroke-linecap="round"/>
    <path d="M40 152l8 -10l7 9l7 -10M152 152l-8 -10l-7 9l-7 -10" stroke="#c9634e" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${tub(238, 152, 48, 38, STEEL, '#eef1ea')}${pool(238, 154, 28, 4, 24)}<path d="M246 151L243 141" stroke="#f3cfae" stroke-width="8" stroke-linecap="round"/><path d="M212 146q10 -7 20 -3M256 143q10 0 14 5" stroke="#4f7fa8" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${tag(80, 20, 'むかし', null, null, 14)}${tag(240, 20, 'いま', null, null, 14)}${tag(80, 210, 'ごしごし とぐ', null, null, 13)}${tag(241, 210, 'シャカシャカ かるく', null, null, 13)}`);

  // おふろ 4.2はい
  {
    const bath = (x, k, i) => `<path d="M${x} 92H${x + 42}V112Q${x + 42} 126 ${x + 30} 126H${x + 12}Q${x} 126 ${x} 112Z" fill="#f3f5f3"/><clipPath id="wash-bathtubs-${i}"><path d="M${x + 3} 92H${x + 39}V112Q${x + 39} 123 ${x + 29} 123H${x + 13}Q${x + 3} 123 ${x + 3} 112Z"/></clipPath><g clip-path="url(#wash-bathtubs-${i})"><rect x="${x}" y="92" width="42" height="34" fill="#cfd9da"/><rect x="${x}" y="${f1(123 - 28 * k)}" width="42" height="30" fill="#7fb4d3"/><rect x="${x}" y="${f1(123 - 28 * k)}" width="42" height="2.500" fill="#d6ebf3"/></g><rect x="${x - 2}" y="88" width="46" height="5" rx="2.500" fill="${WHITE}"/><path d="M${x + 8} 126v5M${x + 34} 126v5" stroke="#8fa0a9" stroke-width="4"/>`;
    const fish = (x, y, s, c, d) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M20 0L36 -10Q32 0 36 10Z" fill="${d}"/><path d="M-26 1C-18 -13 6 -14 22 0C6 13 -18 13 -26 1Z" fill="${c}"/><path d="M-26 1C-18 13 6 13 22 0C6 5 -14 6 -26 1Z" fill="${d}"/><path d="M-6 -10Q4 -18 10 -8Z" fill="${d}"/><circle cx="-17" cy="-2" r="2" fill="${INK}"/></g>`;
    add('wash-bathtubs', '320 236', 'とぎじる2リットルをながすと、コイやフナがすめるみずにするのに、300リットルのおふろで4.2はいぶんのみずがいる（さいたまけん）', `
      ${bg(236, '#dbe9dc')}<path d="M0 90Q60 66 130 84T320 74V140H0Z" fill="#a9c79a"/><rect y="118" width="320" height="50" fill="#8dbb74"/><path d="M0 162Q80 152 160 160T320 156V236H0Z" fill="#6a98bd"/><path d="M0 162Q80 152 160 160T320 156V166Q240 168 160 170T0 172Z" fill="#a9cfe0"/>
      ${shadow(40, 132, 26, 4)}<path d="M19 74H61L56 131H24Z" fill="#dfe6e8" opacity=".9"/><path d="M20.300 88H59.700L56 131H24Z" fill="#efe8d2"/><path d="M48 88H59.700L56 131H46Z" fill="#dacfae"/><ellipse cx="40" cy="88" rx="19.700" ry="3.500" fill="#fbf8ec"/>
      ${next(72, 108)}${range(5, i => bath(84 + i * 46.500, i < 4 ? 1 : .2, i)).join('')}
      ${fish(70, 200, .9, '#e09d62', '#c97f3e')}${fish(262, 204, .72, '#8d9ca4', '#6f7f88')}<path d="M10 188h24M120 218h30M290 184h22" stroke="#a9cfe0" stroke-width="3" stroke-linecap="round"/>
      ${tag(160, 18, 'コイや フナが すめる みずに もどすには', null, null, 12)}${T(40, 48, 'とぎじる', 12.500)}${T(40, 65, '2リットル', 12.500)}${T(202, 48, 'おふろ（300リットル）', 12.500)}${T(202, 74, '4.2はいぶんの みず', 16, '', 'middle', 700)}${T(70, 226, 'コイ', 12.500, WHITE)}${T(262, 228, 'フナ', 12.500, WHITE)}`);
  }

  // 3とおりの つくりかた
  {
    const dot = (p, r = 5) => `<path d="${p.map(([x, y]) => `M${x} ${y}h.1`).join('')}" stroke="#a06a3a" stroke-width="${r}" stroke-linecap="round"/>`;
    const ball = (x, y, r, a) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e6c3cf"/><circle cx="${x - r * .25}" cy="${y - r * .3}" r="${r * .55}" fill="#f6e3ea"/>${dot([[x + r * .8 * Math.cos(a), y + r * .8 * Math.sin(a)], [x + r * Math.cos(a + .8), y + r * Math.sin(a + .8)], [x + r * Math.cos(a - .8), y + r * Math.sin(a - .8)]].map(p => p.map(f1)), 5)}`;
    const col = (x, c, t, h1, h2) => `<rect x="${x}" width="107" height="232" fill="${c}"/><rect x="${x}" y="164" width="107" height="68" fill="${t}"/>${shadow(x + 53, 168, 42, 5)}<path d="M${x + 14} 46Q${x + 53} 32 ${x + 92} 46V160Q${x + 53} 172 ${x + 14} 160Z" fill="#8fa0a9"/><path d="M${x + 20} 50Q${x + 53} 39 ${x + 86} 50V156Q${x + 53} 166 ${x + 20} 156Z" fill="#eef1ea"/>`;
    add('wash-methods', '320 232', 'むせんまいのつくりかたは3とおり。ぬかしき（はだぬかにはだぬかをくっつける）、タピオカしき（タピオカのつぶにくっつける）、みずあらいしき（あらってすぐかわかす）', `
      ${col(0, '#ecd9b8', '#cdaf84')}${col(106.500, '#d8dcea', '#a9b1cb')}${col(213, '#cde2e2', '#96bcc4')}
      <path d="M20 50L28 47V159L20 156ZM86 50L78 47V159L86 156Z" fill="#a06a3a"/>${dot([[29, 60], [28, 78], [30, 96], [28, 114], [30, 132], [28, 148], [77, 66], [78, 84], [76, 102], [78, 120], [76, 138], [78, 152]], 8)}
      ${grain('white', 50, 66, .7, -10)}${grain('white', 60, 94, .7, 30)}${grain('white', 47, 122, .7, -24)}${grain('white', 60, 146, .7, 12)}${dot([[36, 122], [35, 128], [71, 90]], 5)}
      ${ball(141, 66, 10, .6)}${ball(178, 74, 10, 2.600)}${ball(142, 112, 10, -.5)}${ball(178, 126, 10, 3.600)}${ball(148, 146, 9, -.3)}${grain('white', 159, 92, .74, -12)}${grain('white', 171, 150, .62, 14)}${grain('white', 160, 54, .62, 8)}
      <path d="M248 48H284L290 57H242Z" fill="#5d6c75"/><path d="M247 62v12M258 64v14M269 64v14M280 64v14M289 62v12" stroke="#5a9ac4" stroke-width="3.500" stroke-linecap="round"/>${grain('white', 254, 92, .66, -10)}${grain('white', 278, 90, .66, 16)}<path d="M233 104Q266 98 299 104" stroke="#b9c9cf" stroke-width="3" stroke-dasharray="4 4" fill="none"/>
      ${grain('white', 254, 120, .66, -10)}${grain('white', 279, 122, .66, 10)}<path d="M242 154c-5 -7 5 -9 0 -16M258 157c-5 -7 5 -9 0 -16M274 157c-5 -7 5 -9 0 -16M290 154c-5 -7 5 -9 0 -16" stroke="#d9743c" stroke-width="3.500" fill="none" stroke-linecap="round"/>
      ${[[53, 'ぬかしき'], [160, 'タピオカしき'], [266, 'みずあらいしき']].map(([x, t]) => tag(x, 20, t, null, null, 12)).join('')}${T(53, 192, 'ぬかに ぬかを', 12.500)}${T(53, 210, 'くっつけて とる', 12.500)}${T(160, 192, 'つぶに ぬかを', 12.500)}${T(160, 210, 'くっつけて とる', 12.500)}${T(266, 192, 'あらって', 12.500)}${T(266, 210, 'すぐ かわかす', 12.500)}`);
  }

  // あかしおの うみ
  add('wash-red-tide', '320 232', '1976ねん、せいまいきのかいしゃのしゃちょうのさいかけいじが、まえはきれいだったきたんかいきょうが、あかしおでおおわれているのをみた', `
    ${bg(232, '#dfe6e4')}${cloud(84, 30, .8)}${cloud(196, 48, .6)}
    <path d="M178 96Q206 62 240 66T320 50V104H178Z" fill="#7f9f8d"/><path d="M212 96Q250 76 320 72V104H200Z" fill="#6b8c79"/>
    <rect y="94" width="320" height="138" fill="#b9614a"/><rect y="94" width="320" height="8" fill="#6a98bd"/><path d="M0 102Q50 98 90 104T190 102T320 104V112H0Z" fill="#a5688a" opacity=".5"/>
    <path d="M120 122q30 -9 60 0t60 0t60 0M150 146q30 -9 60 0t60 0t60 0M170 176q30 -10 60 0t60 0t60 0" stroke="#d98a6e" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M130 134q24 -7 48 0M240 134q24 -7 48 0M214 162q24 -7 48 0M268 196q24 -7 48 0" stroke="#9c4a38" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M232 92L272 92L266 101H238Z" fill="${WHITE}"/><path d="M243 85H259V92H243Z" fill="#c9634e"/>
    <path d="M0 112Q50 104 92 128Q122 146 132 184Q140 214 158 232H0Z" fill="#8f7a5e"/><path d="M0 112Q50 104 92 128Q112 140 120 160Q80 134 0 134Z" fill="#7fae5c"/><path d="M0 134Q80 134 120 160L126 172Q80 146 0 146Z" fill="#a89270"/>
    ${tree(16, 116, 1.150)}${shadow(68, 134, 20, 3)}${person(68, 134, 1.850, { top: '#4f6f8c', bottom: '#5a5f70', hair: '#3a3230', mouth: 'M-1.8 -26.6Q0 -28 1.8 -26.6', arm: '<path d="M-6 -21.5L-8.6 -13.5M6 -21.5L16 -23" stroke="#4f6f8c" stroke-width="3.6" stroke-linecap="round"/><circle cx="-8.9" cy="-12.2" r="1.8" fill="#f3cfae"/><circle cx="18" cy="-23.200" r="1.900" fill="#f3cfae"/>' })}<path d="M64 95l4 6l4 -6z" fill="${WHITE}"/><path d="M68 100l-2 12l2 3l2 -3z" fill="#c9634e"/>
    ${tag(44, 168, 'わかやま', null, null, 13)}${tag(272, 40, 'あわじしま', 278, 74, 13)}${tag(226, 154, 'あかしお', null, null, 14)}${tag(214, 212, '1976ねん きたんかいきょう', null, null, 13)}`);

  // みずあらいの こうじょう：あらった みずが でる
  add('wash-factory-water', '320 232', 'さいしょにつくったのは、みずであらってかわかすむせんまい。とくきょもとったが、こうじょうからあらったみずがでてしまった', `
    ${bg(232, '#d3e6ee')}${cloud(288, 28, .8)}${paddyBack(112)}<path d="M0 104H320V232H0Z" fill="#9cba84"/>
    <path d="M14 66V50L64 28V50L114 28V50L164 28V50L214 28V66Z" fill="#8fa0a9"/><rect x="14" y="58" width="200" height="98" fill="#c3cfd4"/><rect x="22" y="66" width="184" height="82" fill="#f3ead4"/><rect x="22" y="142" width="184" height="6" fill="#a98a63"/>
    <path d="M38 74H88L94 84H32Z" fill="#5d6c75"/><path d="M40 90v12M52 92v13M64 92v13M76 92v13M88 90v12" stroke="#5a9ac4" stroke-width="3.500" stroke-linecap="round"/><path d="M28 110H98Q94 138 78 138H48Q32 138 28 110Z" fill="#8fa0a9"/><path d="M32 113H94Q90 128 63 128T32 113Z" fill="#e9e3cf"/>${pool(64, 118, 24, 4, 20)}
    ${next(106, 122)}<path d="M122 122H196V130H122Z" fill="#5d6c75"/>${heap(159, 122, 34, 14, 34, 'white')}<path d="M132 104c-6 -8 6 -10 0 -20M150 102c-6 -8 6 -10 0 -20M168 102c-6 -8 6 -10 0 -20M186 104c-6 -8 6 -10 0 -20" stroke="#d9743c" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M128 130v12M190 130v12" stroke="#5d6c75" stroke-width="4"/>
    <path d="M222 232Q214 186 236 172Q270 160 320 164V232Z" fill="#6a98bd"/><path d="M216 172Q250 176 256 232H222Q214 200 216 172Z" fill="#e6dec4"/><path d="M256 232Q252 190 238 176Q292 180 300 232Z" fill="#c6cdc0" opacity=".8"/>
    <path d="M62 136V172H216" stroke="#7d8f98" stroke-width="13" fill="none" stroke-linejoin="round"/><path d="M62 138V172H216" stroke="#e6dec4" stroke-width="6" fill="none"/><path d="M216 166Q234 168 238 192L226 196Q224 178 216 178Z" fill="#f3eedd"/>
    <path d="M288 204h20M284 184h24" stroke="#a9cfe0" stroke-width="3" stroke-linecap="round"/>
    <rect x="226" y="48" width="86" height="56" rx="3" fill="#b0835a"/><rect x="231" y="53" width="76" height="46" fill="#fbf1d9"/>${T(269, 72, 'とっきょは', 12)}${T(269, 90, 'とった', 12)}<circle cx="300" cy="100" r="7" fill="#c9634e"/>
    ${tag(100, 206, 'あらった みずが でて しまう', 150, 172, 12.500)}${tag(62, 18, 'あらって', null, null, 12.500)}${tag(168, 18, 'かわかす', null, null, 12.500)}`);

  // BGせいまい：かべに ついた ぬかに ぬかが つく
  {
    const bump = (x, y0, n, d, g = 13) => range(n, i => `M${x + (i % 2) * 3 * d} ${y0 + i * g}h.1`).join('');
    add('wash-bg', '320 240', '1991ねんのBGせいまいせいほう。しろいおこめをきんぞくのつつのなかではやくかきまぜると、ねばるはだぬかがかべにくっつき、そこへつぎのつぶのはだぬかもくっついてはがれる', `
      ${bg(240, '#d5dbe4')}<rect y="26" width="320" height="9" fill="#bcc5d1"/><rect y="186" width="320" height="54" fill="#a9a597"/><rect y="186" width="320" height="4" fill="#c2beb0"/>
      ${shadow(84, 196, 72, 8)}<path d="M16 40Q82 24 148 40V186Q82 202 16 186Z" fill="#8d9ca4"/><path d="M130 37L148 40V186L130 190Z" fill="#6f7f88"/><path d="M22 42L28 41V188L22 186Z" fill="#c9d3d7"/>
      <path d="M32 50Q82 40 132 50V178Q82 190 32 178Z" fill="#eef1ea"/><path d="M32 50L41 48V181L32 178ZM132 50L123 48V181L132 178Z" fill="#a06a3a"/><path d="${bump(41, 58, 10, 1)}${bump(123, 56, 10, -1)}" stroke="#a06a3a" stroke-width="9" stroke-linecap="round"/>
      <rect x="78" y="20" width="8" height="150" fill="#7d8f98"/><path d="M60 88L104 78V86L60 96ZM60 142L104 132V140L60 150Z" fill="#5d6c75"/>
      ${[[62, 66, 20], [102, 62, -30], [60, 118, 60], [104, 108, 12], [66, 168, -14], [102, 162, 40]].map(([x, y, r]) => grain('white', x, y, .66, r)).join('')}
      <path d="M64 110Q84 122 102 98" stroke="#4f7fa8" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M107 89L108 103L95 96Z" fill="#4f7fa8"/>
      <path d="M128 112L180 56L190 160Z" fill="${WHITE}" opacity=".45"/>${lens(238, 100, 62, '#eef1ea')}<clipPath id="wash-bg-a"><circle cx="238" cy="100" r="62"/></clipPath>
      <g clip-path="url(#wash-bg-a)"><rect x="172" y="30" width="26" height="140" fill="#8d9ca4"/><rect x="194" y="30" width="4" height="140" fill="#6f7f88"/><path d="M198 30H210Q216 40 210 50T212 70T210 90T213 110T210 130T212 170H198Z" fill="#a06a3a"/><path d="M203 52v.1M204 84v.1M203 120v.1M205 140v.1" stroke="#cd9a63" stroke-width="5" stroke-linecap="round"/></g>
      ${grain('white', 266, 92, 1.350, -8)}<path d="M212 97h.1M221 90h.1M221 103h.1M230 97h.1" stroke="#8f5a2e" stroke-width="11" stroke-linecap="round"/><path d="M211 95h.1M220 88h.1M220 101h.1M229 95h.1" stroke="#c08a52" stroke-width="5" stroke-linecap="round"/><path d="M256 72l-9 -9M268 68l-3 -10" stroke="#c9a27c" stroke-width="2.500" stroke-linecap="round"/>
      ${tag(238, 18, '1991ねん', null, null, 14)}${T(260, 130, 'はだぬか', 12.500)}<path d="M244 122L230 104" stroke="${INK}" stroke-width="1.300"/>${tag(84, 210, 'きんぞくの つつ', 23, 172, 12.500).replace('M84 210', 'M37 208')}${tag(238, 184, 'ぬかに ぬかが くっつく', null, null, 12.500)}`);
  }

  // こめの せい：はたけと かちく
  add('wash-komenosei', '320 228', 'とれたはだぬかは、ふつうならとぎじるでながれてしまう。それを「こめのせい」というひりょうや、かちくのえさにしている', `
    ${bg(228, '#dcebee')}${sun(24, 26, 11)}${cloud(292, 24, .7)}${paddyBack(98)}<rect y="94" width="320" height="134" fill="#a9c98c"/>
    <path d="M118 124H320V166H110Z" fill="#8f6f4a"/><path d="M116 134H320M113 148H320M111 160H320" stroke="#a8865e" stroke-width="4"/>
    ${[[208, 134], [240, 134], [272, 134], [304, 134], [200, 156], [234, 156], [268, 156], [302, 156]].map(([x, y]) => `<path d="M${x} ${y}C${x - 16} ${y - 2} ${x - 14} ${y - 14} ${x - 8} ${y - 16}C${x - 6} ${y - 24} ${x + 6} ${y - 24} ${x + 8} ${y - 16}C${x + 14} ${y - 14} ${x + 16} ${y - 2} ${x} ${y}Z" fill="#5f9f5f"/><path d="M${x} ${y - 2}C${x - 9} ${y - 6} ${x - 6} ${y - 17} ${x} ${y - 18}C${x + 6} ${y - 17} ${x + 9} ${y - 6} ${x} ${y - 2}Z" fill="#a9d07f"/>`).join('')}
    ${shadow(56, 166, 50, 6)}${heap(56, 166, 46, 42, 90, 'nuka', .1, 4.500)}
    ${shadow(146, 160, 30, 4)}<path d="M122 86H170L174 158H118Z" fill="#fbf1d9"/><path d="M156 86H170L174 158H159Z" fill="#dfd2b2"/><path d="M121 78H171V89H121Z" fill="#5f9f7f"/><path d="M120.500 104H171.500L173 138H119Z" fill="#5f9f7f"/>${T(146, 118, 'こめの', 12.500, WHITE, 'middle', 700)}${T(146, 133, 'せい', 12.500, WHITE, 'middle', 700)}
    ${arrow(112, 138, 60, 12, '#c97f3e', 6)}
    <path d="M0 184Q160 172 320 184V228H0Z" fill="#8db870"/>
    <g transform="translate(203 0)"><path d="M58 206v-22M66 208v-22M92 206v-22M100 208v-22" stroke="#dcd6c6" stroke-width="7"/><path d="M50 164Q76 156 102 164Q108 176 102 192H54Q46 178 50 164Z" fill="#fffdf8"/><path d="M66 161Q80 158 86 164Q84 178 72 176Q62 172 66 161ZM94 172Q100 168 105 172V184Q96 186 94 172Z" fill="#4a4543"/><path d="M103 166q8 8 3 24" stroke="#dcd6c6" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M54 162L34 172Q26 186 28 194Q32 200 42 196L56 186Z" fill="#fffdf8"/><path d="M40 169L34 172Q30 180 29 186L40 184Z" fill="#4a4543"/><path d="M48 166l8 -7M42 168l-3 -8" stroke="#d9c4a2" stroke-width="4" stroke-linecap="round"/><ellipse cx="34" cy="194" rx="8" ry="6" fill="#e3aab2"/><circle cx="41" cy="180" r="1.800" fill="${INK}"/></g>
    <path d="M194 200H250L244 216H200Z" fill="#b0835a"/>${heap(222, 201, 25, 9, 26, 'nuka', .1, 3.500)}
    ${arrow(184, 196, 105, 34, '#c97f3e', 6)}
    ${tag(62, 200, 'とれた はだぬか', 58, 150, 13)}${tag(146, 60, 'ひりょう', null, null, 13)}${tag(262, 98, 'はたけに', null, null, 12.500)}${tag(162, 214, 'えさに', null, null, 12.500)}${tag(160, 22, '「こめの せい」として つかう', null, null, 13)}`);

  // けんさ：ふって にごりを はかる
  add('wash-turbidity', '320 236', 'ぜんこくむせんまいきょうかいのきじゅん。みず400ミリリットルにおこめ3グラムをいれて50びょうふり、にごり（だくど）が28ppmいかならごうかく。てで4〜5かいといだのとおなじくらい', `
    ${table(236, 150, '#cddbe3', '#b9c9cf', '#dfe9ec')}<rect y="34" width="320" height="6" fill="#b4c5cf"/>
    ${shadow(66, 172, 32, 5)}<path d="M52 66H80V78Q94 84 94 98V162Q94 170 86 170H46Q38 170 38 162V98Q38 84 52 78Z" fill="#eaf4f6"/><path d="M41 104H91V160Q91 167 84 167H48Q41 167 41 160Z" fill="#cfdcd8"/><path d="M41 104H91V108H41Z" fill="#f3f8f6"/><rect x="49" y="54" width="34" height="15" rx="3" fill="#4f7fa8"/><path d="M46 92V158" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" opacity=".8"/>${pool(67, 158, 19, 6, 15)}${pool(68, 134, 16, 16, 6, TONE.white, 4, 3.600, 9)}
    <path d="M28 88q-12 18 0 38M20 96q-7 11 0 22M104 88q12 18 0 38M112 96q7 11 0 22" stroke="#4f7fa8" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    ${next(136, 122)}
    ${shadow(230, 172, 82, 6)}<rect x="154" y="84" width="150" height="86" rx="10" fill="#fbf8ec"/><path d="M154 150H304V160Q304 170 294 170H164Q154 170 154 160Z" fill="#d9d3c1"/><rect x="164" y="94" width="42" height="56" rx="5" fill="#5d6c75"/><path d="M173 98H197V146H173Z" fill="#dfe8e4"/><path d="M173 106H197V146H173Z" fill="#cdd8d2"/><path d="M164 124H173M197 124H206" stroke="#f2cf6b" stroke-width="4"/>
    <rect x="216" y="94" width="78" height="36" rx="5" fill="#3f4a50"/>${T(255, 119, '28ppm', 17, '#cfe8b0', 'middle', 700)}<circle cx="228" cy="142" r="5" fill="#5f9f7f"/><circle cx="244" cy="142" r="5" fill="#c9634e"/>
    ${tag(66, 22, '50びょう ふる', null, null, 13)}${tag(230, 22, 'にごりを はかる', null, null, 13)}${tag(222, 62, '28ppm いかで ごうかく', null, null, 13)}${T(82, 194, 'みず 400ミリリットル', 12.500)}${T(82, 212, 'おこめ 3グラム', 12.500)}${T(238, 194, 'てで 4〜5かい', 12.500)}${T(238, 212, 'といだのと おなじくらい', 12.500)}`);

  // おなじ 1カップでも
  {
    const cup = (x, g) => `${shadow(x, 150, 32, 5)}<path d="M${x - 34} 74H${x + 34}L${x + 27} 148H${x - 27}Z" fill="#eaf4f6"/>${g}<path d="M${x - 34} 74H${x + 34}L${x + 27} 148H${x - 27}Z" fill="#a9cfe0" opacity=".16"/><path d="M${x - 37} 71H${x + 37}V77H${x - 37}Z" fill="#fffdf8"/><path d="M${x - 26} 84L${x - 21} 140" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" opacity=".7"/>`;
    const ps = (x, nx, ny, dy, y0) => range(ny, j => range(nx, i => { const w = 56 - (ny - 1 - j) * 0 - j * (12 / ny); return [x - w / 2 + 1 + (i + (j % 2 ? .75 : .25)) * (w - 4) / nx, y0 + j * dy]; })).flat();
    const a = ps(54, 5, 6, 11.200, 85), b = ps(148, 5, 7, 9.800, 83);
    const g = (p, l, w) => `<path d="${p.map(([x, y], i) => `M${f1(x)} ${f1(y)}l${l} ${i % 2 ? 1.500 : -1.500}`).join('')}"${w} stroke-linecap="round"/>`;
    add('wash-water-more', '320 232', 'むせんまいははだぬかがないぶん、おなじ1カップでもおこめがおおくはいる。ふつうのカップではかったら、1カップにつきみずをおおさじ1〜2はいふやす', `
      ${table(232, 134, '#e6d3c0', '#c9a27c', '#e2c39e')}
      ${cup(53, g(a, 4, ' stroke="#b98048" stroke-width="10"') + g(a.map(([x, y]) => [x, y - .6]), 4, ' stroke="#fbf8ec" stroke-width="6"'))}
      ${cup(147, g(b, 4, ' stroke="#c4b990" stroke-width="9.600"') + g(b.map(([x, y]) => [x, y - .8]), 4, ' stroke="#fffdf8" stroke-width="7.600"'))}
      <path d="M210 128C208 112 222 104 254 104S300 112 298 128Q296 152 280 156H228Q212 152 210 128Z" fill="#5d6c75"/><ellipse cx="254" cy="122" rx="42" ry="12" fill="#8d9ca4"/><ellipse cx="254" cy="123" rx="37" ry="9.500" fill="#a9cfe0"/>
      <g transform="rotate(-14 262 70)"><path d="M284 66H322V73H284Z" fill="#b7bdbf"/><path d="M238 64H290Q288 84 264 84T238 64Z" fill="#b7bdbf"/><path d="M272 64H290Q288 84 264 84Q274 78 272 64Z" fill="#8d9ca4"/><ellipse cx="264" cy="64" rx="26" ry="6" fill="#dfe6e8"/><ellipse cx="264" cy="64.500" rx="22" ry="4.500" fill="#6a98bd"/></g><path d="M238 76Q232 88 238 120" stroke="#6a98bd" stroke-width="6" fill="none" stroke-linecap="round"/>
      ${tag(100, 22, 'おなじ 1カップでも', null, null, 13)}${T(53, 60, 'ふつうの はくまい', 11.500)}${T(147, 60, 'むせんまい', 12.500)}${tag(100, 172, 'むせんまいは', null, null, 13)}${T(100, 200, 'おこめが すこし おおい', 13)}${tag(258, 26, 'みずを ふやす', null, null, 13)}${tag(256, 172, 'おおさじ', null, null, 13)}${T(256, 200, '1〜2はい', 14)}`);
  }

  // 1かいめと 3かいめの みず
  {
    const glass = (x, c, d, e) => `${shadow(x, 190, 32, 5)}<path d="M${x - 31} 98H${x + 31}L${x + 25} 188H${x - 25}Z" fill="#eef5f6" opacity=".85"/><path d="M${x - 29.500} 112H${x + 29.500}L${x + 24} 185H${x - 24}Z" fill="${c}"/><path d="M${x + 13} 112H${x + 29.500}L${x + 24} 185H${x + 11}Z" fill="${d}"/><ellipse cx="${x}" cy="112" rx="29.500" ry="5" fill="${e}"/><path d="M${x - 22} 122L${x - 19} 172" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" opacity=".7"/>`;
    add('wash-look-compare', '320 236', 'おこめをとぐとき、1かいめのみずと3かいめのみずをならべてくらべる。どれくらいしろさがへるか、よそうしてからみる', `
      ${table(236, 150, '#b9cfd6', '#b98f66', '#d3ab82')}${win(14, 34, 58, 46)}<path d="M236 78H320V84H236Z" fill="#a98a63"/>${tub(280, 60, 24, 18, STEEL, '#cfd9da')}
      ${person(160, 176, 2.600, { top: '#e0b04a', legs: false, long: true, arm: '<path d="M-6 -21L-10 -13" stroke="#c4933a" stroke-width="3.6" stroke-linecap="round"/><path d="M6 -21L9.500 -15L5.500 -22" stroke="#c4933a" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="5" cy="-23.600" r="1.900" fill="#f3cfae"/>' })}
      <path d="M0 150H124L128 154H192L196 150H320V236H0Z" fill="#b98f66"/><path d="M0 150H320V154H0Z" fill="#d3ab82"/>
      ${glass(68, '#f3eedd', '#ddd5bb', '#fffdf8')}${glass(252, '#cddcdc', '#b3c7c9', '#e2ecec')}
      ${T(160, 192, '？', 30, WHITE, 'middle', 700)}
      ${tag(160, 20, 'しろさは どれくらい へる？', null, null, 13.500)}${tag(68, 212, '1かいめ', null, null, 13.500)}${tag(252, 212, '3かいめ', null, null, 13.500)}`);
  }

  // ふくろの もじを さがす
  add('wash-look-bag', '320 236', 'おこめのふくろで「むせんまい」のもじをさがす。たきかたのせつめいに、みずをおおめにすると書いてあるかみる', `
    ${table(236, 172, '#e3d9c4', '#c4a67c', '#dcc39c')}<rect y="66" width="320" height="7" fill="#b0835a"/><rect y="73" width="320" height="4" fill="#2a2924" opacity=".08"/><path d="M20 66V40Q20 34 26 34H44Q50 34 50 40V66Z" fill="#c9634e"/><path d="M18 30H52V38H18Z" fill="#a84c39"/><path d="M62 66V46H88V66Z" fill="#6a98bd"/><path d="M60 40H90V47H60Z" fill="#4f7fa8"/>
    ${person(44, 214, 2.700, { top: '#6a98bd', bottom: '#5a5f70', arm: '<path d="M-6 -21.5L-8.6 -13.5" stroke="#6a98bd" stroke-width="3.6" stroke-linecap="round"/><circle cx="-8.9" cy="-12.2" r="1.8" fill="#f3cfae"/><path d="M6 -21.5L15 -26" stroke="#6a98bd" stroke-width="3.6" stroke-linecap="round"/><circle cx="17" cy="-26.800" r="1.900" fill="#f3cfae"/>' })}
    ${shadow(172, 216, 66, 7)}<path d="M118 62Q172 54 226 62L234 214H110Z" fill="#e8c66a"/><path d="M204 60L226 62L234 214H208Z" fill="#cda548"/><path d="M116 52H228V66H116Z" fill="#c4933a"/><path d="M116 57H228" stroke="#e8c66a" stroke-width="2" stroke-dasharray="4 3"/>
    <rect x="124" y="78" width="96" height="30" rx="4" fill="#4f7fa8"/>${T(172, 99, 'むせんまい', 15, WHITE, 'middle', 700)}${grain('white', 154, 132, .8, -8)}${grain('white', 188, 134, .8, 10)}
    <rect x="124" y="154" width="96" height="50" rx="4" fill="#fffdf8"/>${T(158, 171, 'たきかた', 12)}<path d="M132 180H172M132 188H166M132 196H172" stroke="#b9b3a4" stroke-width="3" stroke-linecap="round"/>
    <path d="M206 178L222 100L268 178Z" fill="${WHITE}" opacity=".35"/><path d="M278 164L296 192" stroke="#7a4f34" stroke-width="10" stroke-linecap="round"/><circle cx="262" cy="130" r="44" fill="#5d6c75"/><circle cx="262" cy="130" r="39" fill="#fffdf8"/>${T(262, 122, 'みずは', 13.500)}${T(262, 142, 'おおめ？', 14)}<path d="M254 150h16l-2 10h-12z" fill="#6a98bd"/>
    ${tag(196, 26, '「むせんまい」の もじを さがそう', null, null, 13)}`);

  // ---------- おもち ----------
  const block = (x, y, w, h, d = 14, e = 9) => `<path d="M${x} ${y}L${x + d} ${y - e}H${x + w + d}L${x + w} ${y}Z" fill="#fffdf8"/><path d="M${x + w} ${y}L${x + w + d} ${y - e}V${y + h - e}L${x + w} ${y + h}Z" fill="#d6ccb4"/><path d="M${x} ${y}H${x + w}V${y + h}H${x}Z" fill="#f3ecda"/>`;
  const soft = (x, y, w, h) => `<path d="M${x - w} ${y}C${x - w * 1.04} ${y - h * .8} ${x - w * .5} ${y - h} ${x} ${y - h}S${x + w * 1.06} ${y - h * .8} ${x + w} ${y}Q${x} ${y + 6} ${x - w} ${y}Z" fill="#fffdf8"/><path d="M${x + w} ${y}C${x + w * 1.04} ${y - h * .5} ${x + w * .8} ${y - h * .8} ${x + w * .5} ${y - h * .9}C${x + w * .7} ${y - h * .4} ${x + w * .3} ${y - 2} ${x - w * .6} ${y + 2}Q${x} ${y + 6} ${x + w} ${y}Z" fill="#e6dec7"/>`;
  // えだわかれした でんぷん
  const BR = 'M0 26V-26M0 10l-12 -10l-6 -9M0 -4l13 -10l4 -9M0 18l11 -8M0 -16l-10 -9', BL = 124;
  const branch = (x, y, r, s, c = ['#a86428', '#e8a76e']) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${BR}" stroke="${c[0]}" stroke-width="5.500"/><path d="${BR}" stroke="${c[1]}" stroke-width="4.500" stroke-dasharray=".1 5.200"/></g>`;

  add('mp-make', '320 244', 'おもちの つくりかた。もちごめを みずに ひたし、せいろで むして、うすと きねで つくと、おもちに なる', `
    ${bg(244, '#dcebee')}${cloud(150, 40, .6)}<path d="M0 74Q70 52 150 70T320 60V110H0Z" fill="#a9c79a"/><rect y="100" width="320" height="144" fill="#d3b78c"/><path d="M0 122H320V126H0Z" fill="#c4a578"/>
    ${tub(70, 74, 42, 34, ['#c08a52', '#9c6a3c', '#d9ab75'], '#a9cfe0')}${pool(70, 76, 30, 5, 34)}<path d="M34 92Q70 102 106 92" stroke="#7a5230" stroke-width="3" fill="none"/>
    ${next(142, 80)}
    ${shadow(230, 112, 48, 5)}<path d="M196 90H264L270 112H190Z" fill="#7d6f60"/><path d="M212 112V101Q230 90 248 101V112Z" fill="#4a3f38"/><path d="M230 112C219 110 222 101 229 95C231 102 240 103 238 108Q236 112 230 112Z" fill="#e0813c"/><rect x="186" y="80" width="88" height="11" rx="4" fill="#4a4f52"/>
    <rect x="196" y="44" width="68" height="17" rx="2" fill="#d9ab75"/><rect x="196" y="63" width="68" height="17" rx="2" fill="#c9965c"/><path d="M196 52H264M196 71H264" stroke="#8a5f36" stroke-width="2"/><path d="M246 44H264V80H246Z" fill="#8a5f36" opacity=".25"/><rect x="190" y="37" width="80" height="8" rx="3" fill="#b07f48"/>${steam(206, 32, WHITE, 4)}
    ${shadow(120, 216, 50, 7)}${person(56, 212, 2, { top: '#4f7fa8', bottom: '#5a5f70', hair: '#3a3230', arm: '<path d="M-6 -21L5 -17M6 -21.500L15 -19" stroke="#3f688c" stroke-width="3.8" stroke-linecap="round"/><circle cx="7" cy="-16.500" r="1.900" fill="#f3cfae"/><circle cx="17" cy="-18.700" r="1.900" fill="#f3cfae"/>' })}<path d="M39 145Q56 138 73 145" stroke="${WHITE}" stroke-width="5" fill="none"/>
    <path d="M88 174H156L148 196H152V214H92V196H96Z" fill="#b0835a"/><path d="M136 174H156L148 196H152V214H134Z" fill="#8a6442"/><ellipse cx="122" cy="174" rx="34" ry="8" fill="#d3a97c"/><ellipse cx="122" cy="174" rx="26" ry="5.500" fill="#8a6442"/><path d="M98 174Q100 162 122 162T146 174Q122 181 98 174Z" fill="#fffdf8"/><path d="M130 163Q146 166 146 174Q136 178 124 178Q138 172 130 163Z" fill="#e6dec7"/>
    <path d="M62 180L122 148" stroke="#c9965c" stroke-width="6" stroke-linecap="round"/><path d="M111 132L128 124L144 160L127 168Z" fill="#d9ab75"/><path d="M120 128L128 124L144 160L136 164Z" fill="#b07f48"/><path d="M98 152l-6 -6M150 156l8 -5" stroke="#c9634e" stroke-width="3.500" stroke-linecap="round"/>
    ${next(182, 186)}
    ${shadow(252, 214, 58, 5)}<path d="M196 196H310L304 212H202Z" fill="#a87f55"/><path d="M196 196H310V201H196Z" fill="#c9a27c"/>${block(204, 180, 38, 16)}${block(252, 180, 38, 16)}${block(228, 159, 38, 16)}
    ${num(16, 40, 1)}${num(172, 60, 2)}${num(16, 150, 3)}${num(204, 158, 4)}
    ${tag(76, 20, 'もちごめを みずに', null, null, 12)}${tag(230, 124, 'せいろで むす', null, null, 12.500)}${tag(112, 230, 'うすと きねで つく', null, null, 12.500)}${tag(250, 230, 'おもち', null, null, 13)}`);

  // えだが からみあう
  add('mp-net', '320 240', 'もちごめの でんぷんは えだわかれした かたち。むして つくと、えだどうしが からみあって あみの めのように なる', `
    ${table(240, 148, '#b9cbb9', '#c9a27c', '#e2c39e')}
    <path d="M30 172L26 88L112 88Z" fill="${WHITE}" opacity=".35"/><path d="M262 178L176 92L296 92Z" fill="${WHITE}" opacity=".35"/>
    ${shadow(66, 186, 46, 6)}<path d="M20 172H112Q108 188 92 189H40Q24 188 20 172Z" fill="#6a98bd"/><path d="M84 172H112Q108 188 92 189H70Q84 184 84 172Z" fill="#4f7fa8"/>${heap(66, 173, 40, 20, 56, 'white', 5, 4.200)}
    ${lens(70, 82, 48, '#eef3e6')}${branch(68, 82, 14, 1.350)}
    ${arrow(166, 94, 90, 26, '#c97f3e', 8)}
    ${shadow(236, 188, 54, 6)}<path d="M182 180H290V188H182Z" fill="#a87f55"/>${soft(236, 180, 40, 24)}
    ${lens(238, 84, 62, '#eef3e6')}<clipPath id="mp-net-a"><circle cx="238" cy="84" r="62"/></clipPath><g clip-path="url(#mp-net-a)">${[[206, 58, 20], [240, 50, -40], [272, 74, 62], [208, 98, -58], [242, 90, 24], [270, 112, -20], [232, 126, 86]].map(([x, y, r], i) => branch(x, y, r, 1.050, i % 2 ? ['#7d6a35', '#dcc069'] : ['#a86428', '#e8a76e'])).join('')}</g>
    ${tag(146, 62, 'つく', null, null, 13)}${tag(80, 212, 'えだわかれした でんぷん', null, null, 11.500)}${tag(240, 212, 'からみあって あみの めに', null, null, 11.500)}`);

  // つきたてと かちかち
  add('mp-hard', '320 244', 'つきたての おもちは ゆげが でて やわらかい。じかんが たつと、でんぷんが みずを はなして ぎゅっと あつまり、かちかちに なる', `
    ${bg(244, '#8aa0bb')}<path d="M0 0H160V244H0Z" fill="#ecc9a4"/><path d="M0 100H160V244H0Z" fill="#c9a27c"/><path d="M160 100H320V244H160Z" fill="#7f7a90"/><path d="M0 100H160V104H0Z" fill="#e2c39e"/><path d="M160 100H320V104H160Z" fill="#9a95aa"/>
    <path d="M36 134L78 96L118 134Z" fill="${WHITE}" opacity=".35"/><path d="M204 134L246 96L286 134Z" fill="${WHITE}" opacity=".3"/>
    ${shadow(76, 108, 52, 6)}<path d="M22 98H130V107H22Z" fill="#a87f55"/>${soft(76, 98, 42, 34)}${steam(60, 56, WHITE, 3)}
    ${shadow(246, 108, 50, 6)}<path d="M192 98H300V107H192Z" fill="#6b5a4c"/>${block(204, 72, 72, 26, 16, 10)}<path d="M226 60l8 4l6 -3" stroke="#d6ccb4" stroke-width="1.500" fill="none"/>
    <circle cx="160" cy="52" r="19" fill="#5d6c75"/><circle cx="160" cy="52" r="16" fill="${WHITE}"/><path d="M160 52V41M160 52L168 56" stroke="${INK}" stroke-width="2.500" stroke-linecap="round"/>
    ${lens(78, 172, 42, '#dcebf0')}${branch(62, 164, 24, .74)}${branch(94, 180, -46, .74)}${[[82, 146], [104, 158], [76, 176], [52, 188], [84, 202], [108, 190], [44, 166]].map(([x, y]) => drop(x, y, 4, 0, '#4f86b4')).join('')}
    ${arrow(186, 172, 90, 44, '#fffdf8', 8)}
    ${lens(246, 172, 42, '#e9e6ee')}${branch(232, 172, 6, .82)}${branch(245, 172, 6, .82)}${branch(258, 172, 6, .82)}${[[218, 150], [280, 160], [274, 198]].map(([x, y]) => drop(x, y, 4, 0, '#4f86b4')).join('')}${drop(300, 156, 5, 0, '#bfe0f0')}${drop(306, 180, 5, 0, '#bfe0f0')}
    ${tag(56, 18, 'つきたて', null, null, 13)}${tag(258, 18, 'かちかち', null, null, 13)}${tag(160, 122, 'じかんが たつ', null, null, 12)}${T(76, 236, 'ほぐれた でんぷん', 12)}${T(242, 236, 'みずを はなして あつまる', 12, WHITE)}`);
})();
