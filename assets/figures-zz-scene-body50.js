// 記事の中の説明図：かゆみ（ふゆの はだ・れきし・ことば）と ねむり（きほん）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const SK = ['#f3cfae', '#e6b58e', '#fbe3cb'], HAIR = { b: ['#5a4334', '#7d604c'], k: ['#3f3834', '#6a5f58'], c: ['#7c5238', '#a3745a'] };
  const eyes = (k, dx = 19, y = 2) => [-1, 1].map(s => { const x = s * dx; return k === 'shut' ? `<path d="M${x - 7} ${y + 2}Q${x} ${y - 8} ${x + 7} ${y + 2}" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>` : k === 'down' ? `<path d="M${x - 7} ${y - 1}Q${x} ${y + 7} ${x + 7} ${y - 1}" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>` : k === 'tight' ? `<path d="M${x - s * -6} ${y - 6}L${x - s * 5} ${y}L${x - s * -6} ${y + 6}" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : `<ellipse cx="${x}" cy="${y}" rx="5" ry="6.200" fill="${INK}"/><circle cx="${x - 1.500}" cy="${y - 2.500}" r="1.900" fill="${WHITE}"/>`; }).join('');
  const MOUTH = {
    smile: `<path d="M-10 23Q0 33 10 23" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    open: `<path d="M-13 20H13C13 34 7 40 0 40S-13 34 -13 20Z" fill="#8e3b30"/><path d="M-8 35Q0 28 8 35Q5 40 0 40T-8 35Z" fill="#e58f86"/><path d="M-10 20H10V23.500H-10Z" fill="${WHITE}"/>`,
    o: `<ellipse cy="28" rx="6" ry="7.500" fill="#8e3b30"/>`,
    wave: `<path d="M-12 28q4 -6 8 0t8 0t8 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    flat: `<path d="M-7 27H7" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
    none: '',
  };
  const head = (x, y, s, o = {}) => {
    const { hair = 'b', style = 'short', eye = 'open', mouth = 'smile', top = '#6a98bd', topD = '#4f7b9e', body = true, rot = 0, blush = '#eda9a0', brow = '', extra = '', skin = SK } = o, [h, hl] = HAIR[hair];
    const back = style === 'bob' ? `<path d="M-58 -6C-62 -52 -34 -70 0 -70S62 -52 58 -6C58 20 60 34 52 46H-52C-60 34 -58 20 -58 -6Z" fill="${h}"/>` : style === 'twin' ? `<path d="M-48 -34C-78 -44 -90 -18 -80 14C-66 18 -54 0 -46 -16ZM48 -34C78 -44 90 -18 80 14C66 18 54 0 46 -16Z" fill="${h}"/><circle cx="-52" cy="-28" r="7" fill="#e5b844"/><circle cx="52" cy="-28" r="7" fill="#e5b844"/>` : style === 'bun' ? `<circle cy="-74" r="18" fill="${h}"/>` : '';
    const front = style === 'short' ? 'M-52 0C-62 -44 -36 -70 2 -70S62 -44 52 0C50 -10 47 -18 41 -27C28 -22 8 -23 -6 -36C-12 -25 -32 -21 -42 -19C-47 -13 -50 -7 -52 0Z' : style === 'spike' ? 'M-52 0C-60 -22 -58 -42 -46 -52L-44 -66L-28 -62L-18 -76L-2 -66L14 -76L22 -63L40 -66L42 -52C58 -42 58 -20 52 0C50 -12 46 -20 40 -30L26 -24L14 -34L0 -24L-14 -34L-26 -24L-40 -30C-46 -20 -50 -12 -52 0Z' : style === 'curl' ? 'M-52 2C-66 -4 -66 -22 -56 -28C-62 -44 -48 -56 -38 -54C-34 -70 -14 -74 -4 -66C8 -78 28 -72 32 -60C48 -62 60 -46 55 -32C66 -24 64 -4 52 2C50 -10 48 -18 40 -26C30 -18 20 -32 8 -25C-4 -18 -14 -34 -26 -24C-36 -20 -48 -14 -52 2Z' : 'M-52 4C-60 -44 -36 -70 0 -70S60 -44 52 4C51 -8 50 -14 46 -20C16 -14 -16 -14 -46 -20C-50 -14 -51 -8 -52 4Z';
    return `<g transform="translate(${x} ${y}) scale(${s})">${body ? `<path d="M-66 122C-66 80 -40 66 0 66S66 80 66 122Z" fill="${top}"/><path d="M34 70C56 78 66 92 66 122H30C40 102 42 84 34 70Z" fill="${topD}"/><path d="M-15 40H15V66Q0 80 -15 66Z" fill="${skin[1]}"/>` : ''}<g transform="rotate(${rot} 0 40)">${back}<ellipse cx="-49" cy="6" rx="10" ry="13" fill="${skin[0]}"/><ellipse cx="49" cy="6" rx="10" ry="13" fill="${skin[1]}"/><path d="M-49 -8C-49 -40 -28 -56 0 -56S49 -40 49 -8C49 30 28 50 0 50S-49 30 -49 -8Z" fill="${skin[0]}"/><path d="M40 -36C46 -28 49 -20 49 -8C49 30 28 50 0 50C-10 50 -19 47 -27 42C14 44 46 12 40 -36Z" fill="${skin[1]}" opacity=".65"/><circle cx="-31" cy="18" r="8" fill="${blush}" opacity=".7"/><circle cx="31" cy="18" r="8" fill="${blush}" opacity=".7"/>${eyes(eye)}${brow}<path d="M-3 13Q0 16 3 13" stroke="${skin[1]}" stroke-width="3" fill="none" stroke-linecap="round"/>${MOUTH[mouth] ?? mouth}<path d="${front}" fill="${h}"/><path d="M-38 -44C-30 -55 -18 -61 -4 -62" stroke="${hl}" stroke-width="6" fill="none" stroke-linecap="round"/>${extra}</g></g>`;
  };
  const side = (x, y, s, o = {}) => {
    const { hair = 'b', style = 'short', eye = 'open', mouth = 'smile', top = '#6a98bd', topD = '#4f7b9e', rot = 0, body = true, flip = false, extra = '' } = o, [h, hl] = HAIR[hair];
    const m = { smile: `<path d="M24 24Q31 31 38 25" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`, open: `<path d="M41 18C30 16 21 20 20 28C20 38 30 43 35 40C40 35 42 26 41 18Z" fill="#8e3b30"/><path d="M23 35C26 30 33 30 37 35C33 42 27 42 23 35Z" fill="#e58f86"/>`, o: `<ellipse cx="37" cy="27" rx="4.500" ry="6" fill="#8e3b30"/>`, none: '' }[mouth] ?? mouth;
    const e = { open: `<ellipse cx="24" cy="2" rx="4.500" ry="6.200" fill="${INK}"/><circle cx="24.500" cy="-.8" r="1.800" fill="${WHITE}"/>`, shut: `<path d="M17 4Q24 -5 30 4" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>`, down: `<path d="M17 1Q24 8 30 1" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>`, tight: `<path d="M18 -4L28 2L18 7" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` }[eye];
    return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${body ? `<path d="M-52 112C-54 74 -30 58 -4 58S44 76 46 112Z" fill="${top}"/><path d="M-52 112C-54 86 -44 70 -28 63C-36 80 -36 96 -32 112Z" fill="${topD}"/><path d="M-20 36H16V58Q0 72 -20 60Z" fill="${SK[1]}"/>` : ''}<g transform="rotate(${rot} 0 40)">${style === 'long' ? `<path d="M-6 -62C-46 -62 -66 -34 -62 4C-62 30 -66 44 -72 58C-50 66 -28 58 -18 40L4 -20Z" fill="${h}"/>` : style === 'tail' ? `<path d="M-44 -30C-74 -48 -96 -22 -84 26C-80 38 -72 40 -68 30C-66 8 -56 -4 -40 -10Z" fill="${h}"/><circle cx="-48" cy="-22" r="7" fill="#c9634e"/>` : ''}<path d="M0 -52C30 -52 46 -34 46 -10C46 -4 48 0 52 6C56 12 53 17 47 17C45 18 45 20 45 24C44 40 28 51 4 51C-28 51 -50 30 -50 0C-50 -32 -28 -52 0 -52Z" fill="${SK[0]}"/><path d="M45 24C44 40 28 51 4 51C-16 51 -32 43 -41 30C0 44 30 38 45 24Z" fill="${SK[1]}" opacity=".65"/><circle cx="17" cy="19" r="8.500" fill="#eda9a0" opacity=".75"/>${e}${m}<path d="M46 -14C36 -20 28 -28 24 -36C16 -24 6 -18 -6 -17C-6 -6 -10 0 -12 6C-24 6 -22 26 -10 24C-12 36 -20 43 -30 42C-48 34 -56 16 -56 -4C-56 -40 -30 -60 4 -60C30 -60 48 -40 46 -14Z" fill="${h}"/><path d="M-40 -24C-34 -40 -20 -50 0 -51" stroke="${hl}" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="-12" cy="14" rx="9" ry="11.500" fill="${SK[0]}"/><path d="M-15 8Q-7 9 -11 19" stroke="${SK[1]}" stroke-width="3" fill="none" stroke-linecap="round"/>${extra}</g></g>`;
  };
  const limb = (d, c, w) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

  const worry = `<path d="M-27 -9L-13 -14M27 -9L13 -14" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  // ---------- 部品 ----------
  const S1 = '#f3cfae', S2 = '#e6b58e', S3 = '#fbe3cb', ITCH = '#e08a3c', PAIN = '#c9634e', GOLD = '#e5b844';
  const B = (x, y, s, size = 13.5, c = '') => T(x, y, s, size, c, 'middle', 700);
  const L = (d, c, w = 3, o = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${o}/>`;
  const P = (d, c, o = '') => `<path d="${d}" fill="${c}"${o}/>`;
  const C = (x, y, r, c, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"${o}/>`;
  // 2だんの 名札
  const tag2 = (cx, cy, a, b, tx, ty, size = 12) => {
    const w = Math.max(a.replace(/ /g, '').length + (a.split(' ').length - 1) * .35, b.replace(/ /g, '').length + (b.split(' ').length - 1) * .35) * size + 15;
    return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${INK}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>`}<rect x="${f1(cx - w / 2)}" y="${cy - 17}" width="${f1(w)}" height="34" rx="12" fill="${WHITE}"/>${T(cx, cy - 3, a, size)}${T(cx, cy + 12, b, size)}</g>`;
  };
  // ひだりから のびる うで。(x, y) は てくびの まんなか。sl は そでの いろ
  const arm = (x, y, s = 1, sl = '#6a98bd', sd = '#4f7b9e', b = -260) => `<g transform="translate(${x} ${y}) scale(${s})">${limb('M14 -12L42 -27', S1, 12)}${[[62, 13], [74, 5], [77, -4], [70, -13]].map(([e, v]) => limb(`M34 ${v * .9}L${e} ${v}`, S2, 11) + limb(`M34 ${v * .9 - .8}L${e} ${v - .8}`, S1, 9)).join('')}${P(`M${b} -34C${f1(b * .58)} -34 ${f1(b * .23)} -22 0 -16C14 -20 34 -21 42 -15C48 -6 48 8 42 16C32 22 12 20 0 17C${f1(b * .23)} 26 ${f1(b * .58)} 34 ${b} 34Z`, S1)}${P(`M${b} 14C${f1(b * .58)} 14 ${f1(b * .23)} 10 0 5C14 10 32 12 45 6C45 10 44 13 42 16C32 22 12 20 0 17C${f1(b * .23)} 26 ${f1(b * .58)} 34 ${b} 34Z`, S2)}${sl ? P(`M${b} -40H-118C-112 -20 -112 20 -118 38H${b}Z`, sl) + P(`M${b} 18H-115C-116 26 -117 32 -118 38H${b}Z`, sd) : ''}</g>`;
  // みぎうえから のびて かく て。(x, y) は つめの さき
  const claw = (x, y, s = 1, sl = '#6a98bd', rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${limb('M58 -38L150 -96', S2, 27)}${limb('M57 -40L149 -98', S1, 23)}${sl ? limb('M98 -65L160 -104', sl, 32) : ''}${limb('M56 -24Q44 -10 34 -6', S2, 11)}${P('M28 -48C40 -60 64 -58 72 -46C78 -34 70 -18 56 -14C42 -12 26 -30 28 -48Z', S1)}${P('M74 -40C76 -28 68 -17 56 -14C48 -13 40 -18 35 -25C50 -22 64 -26 74 -40Z', S2)}${[[30, 4, 50, -28], [20, 4, 42, -33], [10, 2, 36, -39], [0, 0, 32, -46]].map(([a, b, c, d]) => limb(`M${c} ${d}Q${a + 8} ${d - 1} ${a} ${b - 5}`, S2, 11) + limb(`M${c} ${d - 1}Q${a + 7} ${d - 2} ${a - .5} ${b - 6}`, S1, 9) + `<ellipse cx="${a - 1}" cy="${b - 3}" rx="2.600" ry="3.600" fill="#fbeee4"/>`).join('')}</g>`;
  // かゆい ところ：あかい まると むずむず
  const itchy = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="15" ry="8" fill="#eda08f" opacity=".7"/><ellipse rx="8" ry="4.500" fill="#d9705e"/>${L('M-20 -8q-7 -3 -4 -10M-9 -13q-5 -5 1 -11M5 -13q6 -5 0 -11M18 -9q7 -2 5 -10', ITCH, 3)}</g>`;
  // のう（ひだりむき）。はば 約100
  const brain = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${P('M10 18C14 28 14 36 13 44H26C26 34 28 28 30 20Z', '#e2c08c')}${P('M18 20C28 12 46 14 46 24C46 34 28 38 20 32Z', '#d98f86')}${L('M26 22Q36 20 42 24M25 28Q34 27 41 29', '#c2766d', 1.6)}${P('M-46 6C-52 -10 -44 -28 -28 -32C-14 -42 14 -42 28 -32C44 -28 52 -10 46 6C44 18 30 20 20 18C10 26 -8 24 -14 20C-28 24 -44 18 -46 6Z', '#efb8ad')}${P('M46 6C44 18 30 20 20 18C10 26 -8 24 -14 20C-28 24 -44 18 -46 6C-30 16 -16 10 -4 12C14 14 36 12 47 -6Q48 0 46 6Z', '#dd9a90')}${L('M-34 -22Q-24 -18 -28 -6T-38 6M-14 -34Q-20 -24 -10 -18T-14 -4M4 -36Q0 -26 8 -20T4 -6Q-6 2 -22 6M24 -30Q16 -22 24 -14T20 0M40 -18Q32 -16 34 -4T26 8', '#cf857a', 2.2)}</g>`;
  // しんけい
  const nerve = (d, w = 4) => L(d, '#c99a35', w + 2) + L(d, '#f3cf5e', w - .5);
  const grain = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#c08f22"/><circle cx="${f1(x - r * .15)}" cy="${f1(y - r * .2)}" r="${f1(r * .8)}" fill="#f0c94e"/>`;
  // ひふの だんめん。y が おもて、e が ひょうひの した
  const section = (y, e, h) => `${P(`M0 ${y}Q40 ${y - 5} 80 ${y}T160 ${y}T240 ${y}T320 ${y}V${h}H0Z`, '#f8ddd0')}${P(`M0 ${y}Q40 ${y - 5} 80 ${y}T160 ${y}T240 ${y}T320 ${y}V${e}Q300 ${e + 9} 280 ${e}T240 ${e}T200 ${e}T160 ${e}T120 ${e}T80 ${e}T40 ${e}T0 ${e}Z`, '#ebb993')}${P(`M0 ${y}Q40 ${y - 5} 80 ${y}T160 ${y}T240 ${y}T320 ${y}V${y + 8}Q280 ${y + 13} 240 ${y + 8}T160 ${y + 8}T80 ${y + 8}T0 ${y + 8}Z`, S3)}${P(`M0 ${h - 16}Q40 ${h - 24} 80 ${h - 16}T160 ${h - 16}T240 ${h - 16}T320 ${h - 16}V${h}H0Z`, '#f2d9a0')}`;
  const cap = (x, y, s, c = '', size = 14) => T(x, y, s, size, c, 'middle', 700);
  // かわいた ひふの こな
  const flakes = a => a.map(([x, y, r = 0]) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M-5 1L-1 -4L5 -2L3 3L-2 4Z" fill="${WHITE}"/>`).join('');
  const cracks = d => L(d, '#bd8157', 2.2);
  const steam = (x, y, c = '#fffdf8') => L(`M${x} ${y}q-6 -7 0 -14t0 -14`, c, 4, ' opacity=".8"');
  const snowWin = (x, y, w, h) => `<rect x="${x - 5}" y="${y - 5}" width="${w + 10}" height="${h + 10}" rx="3" fill="${WHITE}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#9fbdd4"/>${P(`M${x} ${y + h * .8}q${w / 2} -${h * .2} ${w} 0V${y + h}H${x}Z`, '#eef4f7')}<path d="M${x + w / 2} ${y}v${h}" stroke="${WHITE}" stroke-width="4"/>${[[.18, .2], [.3, .5], [.68, .28], [.84, .55], [.62, .62]].map(([a, b]) => C(f1(x + w * a), f1(y + h * b), 2.4, WHITE)).join('')}`;
  // イラクサ。(x, y) は ねもと、たかさ 約130
  const nleaf = (id, x, y, s, r) => `<use href="#${id}" transform="translate(${x} ${y}) rotate(${r}) scale(${s})"/>`;
  const leafDef = id => `<defs><g id="${id}"><path d="M0 0L4 -9L12 -10L15 -17L23 -15L27 -20L34 -15L40 -15L44 -9L54 0L44 9L40 13L34 13L27 18L23 14L15 16L12 10L4 9Z" fill="#6fae6c"/><path d="M0 0L4 9L12 10L15 16L23 14L27 18L34 13L40 13L44 9L54 0Z" fill="#4f8f55"/><path d="M2 0H48M14 0L20 -9M26 0L32 -8M14 0L20 8M26 0L32 7" stroke="#a9d39a" stroke-width="1.800" stroke-linecap="round"/></g></defs>`;
  const nettle = (id, x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${L('M0 0V-118', '#4f8f55', 5)}${L('M-3 -14h-6M3 -24h6M-3 -46h-6M3 -58h6M-3 -78h-6M3 -88h6', '#e8f1d8', 1.6)}${[[-34, .92], [-66, .8], [-94, .6]].map(([v, k]) => nleaf(id, 0, v, k, -14) + nleaf(id, 0, v, k, 194)).join('')}${nleaf(id, 0, -112, .42, -40)}${nleaf(id, 0, -112, .42, 220)}${nleaf(id, 0, -112, .4, -90)}</g>`;
  // ネズミ（みぎむき）。(x, y) は あしもとの まんなか
  const mouse = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${o.flip ? -s : s} ${s})">${shadow(4, 1, 62, 5)}${L('M-50 -12C-74 -4 -84 -14 -92 -26', '#dca7a0', 4.5)}${C(47, -52, 10, '#a79f95')}${P('M-46 -6C-66 -26 -46 -60 -10 -60C10 -60 24 -52 34 -50C50 -50 64 -36 76 -24C78 -19 74 -16 68 -15C54 -10 44 -12 34 -8C20 -2 -30 0 -46 -6Z', '#c9c1b6')}${P('M-46 -6C-58 -18 -58 -32 -50 -42C-46 -22 -10 -14 34 -18C50 -20 66 -18 76 -20C76 -17 72 -16 68 -15C54 -10 44 -12 34 -8C20 -2 -30 0 -46 -6Z', '#ada496')}${L(o.paw ? 'M-36 -2h16M-20 -1h14M22 -2h10M34 -14L44 -24' : 'M-36 -2h16M-20 -1h14M22 -2h10M34 -2h10', '#e5b3ab', 6)}${C(33, -53, 13, '#b7aea2')}${C(33, -52, 8.5, '#e8b9b2')}${C(56, -32, 3.4, INK)}${C(57, -33.5, 1.1, WHITE)}${C(76, -22, 3.4, '#d98f86')}${L('M66 -22L84 -30M67 -20L86 -20M66 -18L83 -12', '#8d847a', 1.2)}${o.extra || ''}</g>`;
  const CORD = 'M40 -40C26 -46 6 -52 -10 -52C-32 -52 -46 -40 -50 -22';

  // ========== ふゆの はだ ==========
  {
    const leg = x => `${P(`M${x - 23} 34H${x + 23}C${x + 22} 60 ${x + 18} 70 ${x + 18} 86C${x + 22} 104 ${x + 21} 126 ${x + 12} 178H${x - 12}C${x - 21} 126 ${x - 22} 104 ${x - 18} 86C${x - 18} 70 ${x - 22} 60 ${x - 23} 34Z`, S1)}${P(`M${x + 6} 34H${x + 23}C${x + 22} 60 ${x + 18} 70 ${x + 18} 86C${x + 22} 104 ${x + 21} 126 ${x + 12} 178H${x}C${x + 8} 130 ${x + 12} 80 ${x + 6} 34Z`, S2)}${L(`M${x - 9} 82q9 -7 18 0M${x - 8} 93q8 5 16 0`, '#cf9870', 2.2)}${P(`M${x - 13} 172H${x + 13}V198H${x - 13}Z`, WHITE)}${L(`M${x - 12} 179H${x + 12}`, '#c9634e', 3)}${P(`M${x - 19} 208C${x - 20} 192 ${x - 10} 188 ${x} 188S${x + 20} 192 ${x + 19} 208Q${x} 214 ${x - 19} 208Z`, '#5f9f7f')}${P(`M${x - 19} 204Q${x} 210 ${x + 19} 204V208Q${x} 214 ${x - 19} 208Z`, '#3f7a5d')}`;
    add('ikd-legs', '320 240', 'ひざより したの あしは、ひふが かさかさ むけやすい', `${room(240, 176, '#ecdccb', '#c39a6c')}${snowWin(18, 24, 62, 70)}
      ${shadow(160, 212, 74, 8)}${leg(130)}${leg(190)}
      ${P('M98 0H222V52Q192 60 163 50L160 34L157 50Q128 60 98 52Z', '#5f82a3')}${P('M163 50L160 34V0H222V52Q192 60 163 50Z', '#4f6f8c')}
      ${cracks('M122 112l6 7l-4 9M128 119l8 -3M136 138l-6 8l4 8M124 154l5 6M184 108l5 8l-5 8M189 116l8 2M196 134l-7 8l5 8M186 158l5 5')}
      ${flakes([[118, 122, 10], [138, 128, 40], [122, 142, -20], [140, 156, 15], [179, 132, 30], [199, 124, -15], [181, 150, 8], [200, 152, 50], [106, 134, 20], [216, 142, -30], [104, 164, 45], [218, 168, 12]])}
      <path d="M100 88H224" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="6 5"/>
      ${tag(268, 88, 'ひざ', 208, 88, 13)}${arrow(268, 146, 180, 28, '#e09d62', 9)}${tag(48, 140, 'かさかさ', 118, 122, 12)}
      ${cap(160, 233, 'すねは かわきやすい', '#fff')}`);

    add('ikd-cream', '320 244', 'おふろから でたら すぐに ほしつざいを ぬると、ひふの みずを たもちやすい', `${bg(244, '#d5e6e6')}
      <path d="M0 24H320M0 58H320M0 92H320M34 0V126M80 0V126M126 0V126M172 0V126M218 0V126M264 0V126M310 0V126" stroke="#e6f1f0" stroke-width="2"/>
      ${head(62, 66, .46, { body: false, eye: 'shut', extra: P('M-44 -44C-40 -78 40 -78 44 -44Q0 -58 -44 -44Z', WHITE) + P('M10 -69C30 -66 42 -56 44 -44Q24 -52 4 -51Z', '#dfe6e6') })}
      ${P('M8 86H116V108Q114 126 98 126H26Q10 126 8 108Z', '#f7f3ea')}${P('M8 106H116Q114 126 98 126H26Q10 126 8 108Z', '#d9d2c4')}<rect x="3" y="82" width="118" height="9" rx="4.500" fill="${WHITE}"/>${steam(18, 72)}${steam(106, 70)}${steam(92, 36)}
      ${arrow(154, 60, 90, 20, '#c97f3e', 9)}
      <g transform="translate(320 0) scale(-1 1)">${arm(100, 90, .72, '#e5b844', '#c99632')}</g>
      ${L('M242 87q7 -9 14 0t14 0', WHITE, 7)}
      <g transform="translate(274 44) rotate(38)">${P('M-13 -30H13L10 14H-10Z', '#6a98bd')}${P('M3 -30H13L10 14H2Z', '#4f7b9e')}<rect x="-14" y="-34" width="28" height="6" rx="2" fill="#86aeca"/><rect x="-7" y="14" width="14" height="9" rx="2" fill="${WHITE}"/>${C(0, -8, 5, WHITE)}</g>
      <g transform="translate(0 14)">${section(130, 184, 230)}${P('M0 130Q40 125 80 130T160 130T240 130T320 130V120Q280 114 240 119T160 119T80 119T0 119Z', WHITE)}${P('M0 130Q40 125 80 130T160 130T240 130T320 130V127Q280 121 240 126T160 126T80 126T0 126Z', '#dfe8ea')}
      ${[[40, 160], [76, 172], [112, 158], [150, 171], [188, 159], [228, 172], [286, 160]].map(([x, y]) => drop(x, y, 6)).join('')}</g>
      ${tag(272, 208, 'ひふの みず', 228, 188)}${tag(62, 208, 'ほしつざい', 34, 137)}
      ${cap(160, 238, 'おふろの あと すぐ ぬる')}`);

    add('ikd-look', '320 250', 'みてみよう。ふゆに、じぶんの すねを さわって かさかさ して いないか たしかめる', `${room(250, 192, '#dfe5ea', '#cfa679')}${snowWin(222, 22, 78, 66)}
      <ellipse cx="140" cy="216" rx="112" ry="13" fill="#b85c49"/>
      ${P('M66 160H122V214H112V172H78V214H66Z', '#8a5b38')}<rect x="58" y="156" width="74" height="10" rx="4" fill="#b98450"/>
      ${P('M70 134H134V158H80Q70 150 70 134Z', '#4a8468')}${limb('M100 146H164', '#46607a', 32)}
      ${P('M156 138H192C196 160 192 188 188 206H168C164 190 158 172 156 158Z', S1)}${P('M182 138H192C196 160 192 188 188 206H179C184 184 186 160 182 138Z', S2)}
      ${side(104, 66, .66, { hair: 'b', eye: 'down', mouth: 'o', top: '#5f9f7f', topD: '#4a8468', rot: 14 })}
      ${limb('M100 144H168', '#5f82a3', 30)}<path d="M152 128H186Q198 132 196 156H152Z" fill="#5f82a3"/><rect x="152" y="152" width="46" height="11" rx="5" fill="#86a5c0"/>
      ${P('M164 200H190C204 202 216 208 216 218H164Z', '#e5b844')}${P('M164 212H215L216 218H164Z', '#c99632')}
      ${cracks('M170 172l5 6l-4 7M184 188l-5 5')}${flakes([[166, 178, 10], [192, 170, 30], [174, 194, -20], [200, 188, 45], [156, 192, 15]])}
      ${limb('M104 116L142 130', '#4a8468', 21)}${limb('M146 134L176 168', S2, 12)}${limb('M146 133L175 167', S1, 10)}${P('M168 160C176 156 188 164 190 174C190 182 182 184 176 180C170 176 164 168 168 160Z', S1)}${L('M180 170l8 6M177 175l7 5', S2, 2)}
      ${tag(258, 146, 'かさかさ？', 191, 170, 13)}
      ${cap(160, 243, 'すねを さわって みよう')}`);
  }

  // ========== かゆみの れきし ==========
  {
    const col = (x, h) => `<rect x="${x - 13}" y="22" width="26" height="${h - 22}" fill="#efe6d4"/><rect x="${x + 3}" y="22" width="10" height="${h - 22}" fill="#d5c8ae"/>${L(`M${x - 6} 30V${h - 8}M${x} 30V${h - 8}`, '#dccfb7', 2)}<rect x="${x - 19}" y="14" width="38" height="10" rx="3" fill="#f7f0e0"/><rect x="${x - 18}" y="${h - 8}" width="36" height="9" rx="2" fill="#d5c8ae"/>`;
    const laurel = L('M-50 -28Q0 -52 50 -28', '#4f8f55', 4) + [[-46, -32, -60], [-32, -39, -30], [-17, -43, -12], [17, -43, 12], [32, -39, 30], [46, -32, 60]].map(([x, y, r]) => `<ellipse transform="translate(${x} ${y}) rotate(${r})" cx="0" cy="-5" rx="5" ry="10" fill="#6fae6c"/>`).join('');
    add('ikr-rome', '320 244', 'やく 1900ねん まえ、ローマの れきしかが、こうていの ひふの かゆい びょうきの ような ようすを かきのこした', `${bg(244, '#b9d5e0')}${P('M0 134Q60 116 130 130T320 122V170H0Z', '#a9bd93')}${P('M0 0H320V14H0Z', '#e2d6bf')}${col(24, 166)}${col(302, 166)}
      <rect y="164" width="320" height="80" fill="#cbb896"/>
      ${C(140, 92, 5, WHITE)}${C(154, 82, 7, WHITE)}${P('M168 82C158 62 172 42 188 44C196 26 226 24 236 34C254 24 282 36 280 56C296 66 292 92 276 96C272 114 246 118 234 110C218 120 192 114 188 104C174 104 166 94 168 82Z', WHITE)}
      ${head(230, 68, .4, { hair: 'k', style: 'curl', mouth: 'wave', brow: worry, top: '#8f6aa0', topD: '#76548a', extra: laurel + `<ellipse cx="-30" cy="20" rx="11" ry="8" fill="#de7f6c" opacity=".75"/><ellipse cx="34" cy="16" rx="9" ry="7" fill="#de7f6c" opacity=".75"/>` })}
      ${L('M196 74q-6 -4 -1 -9M200 62q-6 -5 0 -10M264 74q6 -4 1 -9M260 62q6 -5 0 -10', ITCH, 3)}
      ${side(72, 98, .64, { hair: 'k', style: 'curl', eye: 'down', top: '#f3ecdf', topD: '#d8cdb8' })}${L('M52 142Q72 152 84 168M62 138Q86 150 96 166', '#cbbfa8', 3)}
      ${P('M22 182H298L304 194H16Z', '#a8764c')}<rect x="16" y="194" width="288" height="9" fill="#8a5b38"/>${P('M34 203H50V244H34ZM270 203H286V244H270Z', '#7a4f30')}
      ${P('M112 170H238L246 188H104Z', '#f6ecd0')}${L('M126 175H176M123 180H168', '#a8916a', 2.2)}<ellipse cx="108" cy="180" rx="7" ry="11" fill="#e0cf9f"/><ellipse cx="242" cy="180" rx="7" ry="11" fill="#e0cf9f"/>
      ${limb('M88 158L132 168', '#e2d8c5', 18)}${limb('M136 168L158 168', S1, 11)}${C(163, 168, 7.5, S1)}${L('M184 144L169 179', '#8a6a3c', 3.4)}${L('M158 171L168 172', S2, 5)}
      ${tag(262, 134, 'こうてい', 248, 104)}${tag(60, 40, 'れきしか', 66, 58)}
      ${tag(160, 226, 'やく 1900ねん まえ ローマの きろく', null, null, 13)}`);

    add('ikr-1660', '320 244', '1660ねん、いしゃの ハーフェンレッファーが、かゆみを「かきたく なる ひふの いやな かんじ」と まとめた。いまも つかわれる', `${bg(244, '#8f7460')}<path d="M0 0H320V20H0Z" fill="#6d5546"/>
      <rect x="14" y="34" width="50" height="62" rx="3" fill="#5a4437"/><rect x="19" y="39" width="40" height="52" fill="#cfe0dc"/><path d="M39 39V91M19 65H59" stroke="#5a4437" stroke-width="3"/>
      ${head(98, 96, .7, { hair: 'c', style: 'bob', top: '#4a4650', topD: '#38353f', extra: L('M-14 21Q-6 17 0 20Q6 17 14 21', '#7c5238', 5) })}
      ${P('M66 146Q98 132 130 146L124 170L100 154L98 154L74 170Z', WHITE)}${P('M100 154L98 140Q116 138 130 146L124 170Z', '#dfe0dc')}
      <rect y="186" width="320" height="58" fill="#6a4a34"/><rect y="182" width="320" height="8" fill="#a8764c"/>
      ${P('M168 38H306V174H168Z', '#7a4f30')}${P('M174 34H300V168H174Z', '#fbf3dc')}${P('M300 34V168H174V163H294V34Z', '#e6d6ac')}
      ${T(234, 78, '「かきたく なる', 15, '', 'middle', 700)}${T(234, 101, 'ひふの', 15, '', 'middle', 700)}${T(234, 124, 'いやな かんじ」', 15, '', 'middle', 700)}
      ${L('M184 142q8 -4 14 0t14 0t10 0', '#8a7f74', 2.4)}
      ${limb('M130 168L166 172', '#38353f', 20)}<rect x="164" y="161" width="9" height="21" rx="3" fill="${WHITE}"/>${C(183, 170, 9, S1)}${P('M190 158C186 136 158 118 146 116C146 134 164 152 188 162Z', '#e9eef0')}${L('M150 120Q174 138 191 160L222 143', '#a7b3b8', 2)}${L('M182 166L193 163', S2, 6)}
      <rect x="28" y="158" width="12" height="24" rx="2" fill="#f7efd9"/>${P('M20 180H48L44 188H24Z', '#c99632')}${C(34, 148, 14, '#f2cf6b', ' opacity=".25"')}${P('M34 138Q41 148 38 154Q34 159 30 154Q27 148 34 138Z', '#f2b84b')}
      ${tag(160, 216, '1660ねんの ことば', null, null, 14)}`);

    const it = '#e08a3c';
    add('ikr-1997', '320 244', '1997ねん、ひとの ひふに かゆみ せんようの しんけいが あると わかった', `${bg(244, '#d3e3e4')}
      ${P('M156 52L0 104H320L188 52Z', WHITE, ' opacity=".55"')}
      ${arm(218, 48, .74, '#6a98bd', '#4f7b9e', -330)}<circle cx="172" cy="49" r="16" fill="none" stroke="${WHITE}" stroke-width="4.500"/><circle cx="172" cy="49" r="19" fill="none" stroke="#5d6c75" stroke-width="2.500"/>
      ${section(106, 152, 244)}
      ${['M140 246C140 214 112 204 104 180C98 162 78 156 70 132M104 180C102 160 100 150 100 130M104 180C110 162 126 154 130 132'].map(d => L(d, '#f6d9a8', 13, ' opacity=".7"') + L(d, '#b5642a', 7) + L(d, '#f0a04f', 4)).join('')}
      ${[[70, 130], [100, 128], [130, 130]].map(([x, y]) => C(x, y, 5, '#b5642a') + C(x - .6, y - .8, 3.6, '#f5b76a')).join('')}
      ${['M182 246C182 214 212 206 220 180C224 162 244 156 250 132M220 180C218 160 216 150 218 130'].map(d => L(d, '#8f9aa0', 6) + L(d, '#c3cbce', 3.2)).join('')}
      ${L('M62 100q-6 -4 0 -9t0 -9M92 98q-6 -4 0 -9t0 -9M122 100q-6 -4 0 -9t0 -9', it, 3)}${P('M238 78L226 95H235L229 111L247 90H238L245 78Z', PAIN)}
      ${tag(170, 90, 'かゆみ', null, null, 12)}${tag(280, 92, 'いたみ', null, null, 12)}
      ${tag2(61, 216, 'かゆみ せんようの', 'しんけい', 107, 188)}${tag(260, 216, 'いたみの しんけい', 214, 192, 11.5)}
      ${tag(268, 16, '1997ねん', null, null, 13)}`);

    // うけて：コップの かたち
    const cup = (x, y, r = 0, c = '#8f6aa8') => `<g transform="translate(${x} ${y}) rotate(${r})">${P('M-10 -11C-2 -9 -1 9 -10 11C2 15 12 10 14 3H24V-3H14C12 -10 2 -15 -10 -11Z', c)}</g>`;
    add('ikr-2007', '320 240', '2007ねん、ネズミの せきずいで、かゆみの あいずを うけとる しくみが みつかった', `${bg(240, '#dbe7e4')}<rect y="186" width="320" height="54" fill="#b9c8ca"/><rect y="182" width="320" height="7" fill="#eef3f2"/>
      <path d="M0 40H62V46H0Z" fill="#b99b76"/>${P('M12 40V22H20V12H28V22L38 40Z', '#9fc4d6')}${P('M14 40V31H33L38 40Z', '#6fae9a')}
      ${P('M90 122L196 54V152L98 138Z', WHITE, ' opacity=".6"')}${mouse(106, 188, 1.12, { extra: L(CORD, WHITE, 9) + L(CORD, '#c99a35', 6) + L(CORD, '#f3cf5e', 3) + L('M-18 -14q-5 -4 0 -9M-10 -10q2 -6 -3 -10M-4 -14q6 -3 3 -9', ITCH, 2.8) + L('M-12 -26V-42', ITCH, 2.6, ' stroke-dasharray="1 5"') })}
      <circle cx="95" cy="130" r="10" fill="none" stroke="#5d6c75" stroke-width="2.500"/>
      <circle cx="236" cy="104" r="64" fill="#5d6c75"/><circle cx="236" cy="104" r="59" fill="#f6e2d2"/>
      ${P('M238 45H262Q288 58 293 88V120Q288 150 262 157H238Z', '#fbeec4')}${P('M262 51Q288 58 293 88V120Q288 150 262 157Z', '#efd98f')}
      ${cup(236, 74)}${cup(236, 104)}${cup(236, 134)}
      ${C(227, 104, 7, ITCH)}${C(225, 102, 2.2, '#f7c48c')}${C(227, 74, 7, ITCH)}${C(225, 72, 2.2, '#f7c48c')}${C(200, 124, 7, ITCH)}${C(198, 122, 2.2, '#f7c48c')}${C(194, 90, 7, ITCH)}${C(192, 88, 2.2, '#f7c48c')}${arrow(219, 128, 76, 9, '#c97f3e', 5)}
      ${tag(110, 58, 'かゆみの あいず', 194, 90)}${tag(238, 20, 'せきずいの うけて', 252, 74)}${tag(44, 88, 'せきずい', 72, 137)}
      ${tag(94, 20, '2007ねん', null, null, 13)}
      ${cap(160, 222, 'かゆみの あいずを うけとる')}`);

    const road = (x0, c, gap) => `<rect x="${x0 + 8}" y="150" width="144" height="26" rx="6" fill="${WHITE}" opacity=".75"/>${gap ? L(`M${x0 + 20} 163H${x0 + 58}`, c, 8) + L(`M${x0 + 104} 163H${x0 + 140}`, '#d3c6b4', 8) + `<circle cx="${x0 + 81}" cy="163" r="10" fill="none" stroke="#8f6aa8" stroke-width="2.500" stroke-dasharray="4 3.500"/>` : L(`M${x0 + 20} 163H${x0 + 130}`, c, 8) + P(`M${x0 + 128} 152L${x0 + 144} 163L${x0 + 128} 174Z`, c)}`;
    add('ikr-pain', '320 244', 'うけての ない ネズミは あまり かかなかった。でも いたみには ふつうに はんのうした', `${bg(244, '#f3dfbf')}<path d="M160 0H320V244H160Z" fill="#efd0c6"/><rect y="124" width="160" height="120" fill="#d9b98a"/><rect x="160" y="124" width="160" height="120" fill="#cf9f90"/><path d="M158 0H162V204H158Z" fill="${WHITE}"/>
      ${mouse(80, 134, .78, { extra: L('M-26 -66q-7 -5 0 -10M-10 -70q-6 -5 0 -10M6 -68q6 -5 0 -10', ITCH, 4) + L('M50 -20q5 4 9 1', INK, 1.6) })}
      ${mouse(238, 134, .78, { paw: true, extra: L('M52 -54L56 -66M66 -48L76 -58M74 -38L88 -42', PAIN, 4) + P('M28 -26L20 -14H27L22 -3L36 -18H28L34 -26Z', PAIN) })}
      ${road(0, ITCH, true)}${road(160, PAIN, false)}
      ${tag(80, 24, 'かゆみ', null, null, 14)}${tag(240, 24, 'いたみ', null, null, 14)}
      ${tag(80, 192, 'あまり かかない', null, null, 13)}${tag(240, 192, 'ふつうに はんのう', null, null, 13)}
      ${tag(80, 48, 'うけてが ない', null, null, 11.5)}
      <rect y="210" width="320" height="34" fill="#8a6a58"/>${cap(160, 232, 'かゆみと いたみは べつの みち', '#fff')}`);

    add('ikr-look', '320 240', 'みてみよう。かゆみの しくみを しらべて いる けんきゅうの ニュースを おとなと さがす', `${room(240, 190, '#e3ead9', '#c79f72')}
      <rect x="16" y="22" width="56" height="8" fill="#a8764c"/>${P('M20 22V2H28V22ZM30 22V0H40V22Z', '#c9634e')}${P('M42 22V4H50V22Z', '#6a98bd')}${plant(62, 22)}
      ${head(96, 78, .68, { hair: 'k', style: 'bob', top: '#c9634e', topD: '#a94d3b', eye: 'down', rot: 6 })}
      ${head(246, 98, .6, { hair: 'c', style: 'spike', top: '#e5b844', topD: '#c99632', eye: 'down', mouth: 'open', rot: -6 })}
      <rect y="172" width="320" height="10" fill="#d8ae7c"/><rect y="182" width="320" height="58" fill="#a8764c"/>
      <rect x="100" y="112" width="122" height="78" rx="8" fill="#4a5459"/><rect x="106" y="118" width="110" height="66" rx="3" fill="#eef5f6"/><rect x="106" y="118" width="110" height="18" rx="3" fill="#6a98bd"/>${T(161, 131.500, 'ニュース', 12, '#fff', 'middle', 700)}
      <rect x="112" y="141" width="42" height="37" rx="3" fill="#f8ddd0"/>${P('M112 141H154V152Q144 156 133 152T112 152Z', '#ebb993')}${nerve('M133 178V166L122 154M133 166L144 154M133 166V153', 2.6)}
      ${L('M162 146H208M162 155H202M162 164H208M162 173H190', '#8fa3ad', 3)}
      ${limb('M62 156Q72 176 92 170', '#a94d3b', 17)}${C(100, 166, 9, S1)}${limb('M276 156Q266 180 236 171', '#c99632', 15)}${C(224, 168, 8, S1)}
      ${cap(160, 219, 'けんきゅうの ニュースを さがそう', '#fff')}`);
  }

  // ========== ことば ==========
  {
    const say = (x, y, w, h, tx, ty, s, size = 17) => `${P(`M${x - 12} ${y + h / 2 - 5}L${tx} ${ty}L${x + 8} ${y + h / 2 - 5}Z`, WHITE)}<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${WHITE}"/>${T(x, y + size * .36, s, size, '', 'middle', 700)}`;
    add('itw-motokashi', '320 240', '「かゆい」には、おもうように ならず もどかしい と いう いみも ある', `${room(240, 170, '#d9e4e8', '#c79f72')}<rect x="20" y="24" width="60" height="58" rx="4" fill="${WHITE}"/><rect x="25" y="29" width="50" height="48" fill="#f2d9a0"/>${P('M25 77L44 52L56 66L64 58L75 70V77Z', '#8fb583')}
      ${head(122, 96, .82, { hair: 'c', style: 'spike', top: '#5f9f7f', topD: '#4a8468', eye: 'tight', mouth: 'wave', brow: worry })}
      <rect y="194" width="320" height="46" fill="#a8764c"/><rect y="188" width="320" height="8" fill="#d8ae7c"/>
      <rect x="99" y="140" width="46" height="50" rx="9" fill="#cfe6ee"/><rect x="133" y="140" width="12" height="50" rx="6" fill="#a9cbd8"/>${[[110, 180, '#c9634e'], [122, 182, '#e5b844'], [134, 180, '#8f83bf'], [115, 170, '#5f9f7f'], [128, 170, '#e09d62'], [121, 160, '#c9634e']].map(([x, y, c]) => C(x, y, 6, c)).join('')}<rect x="96" y="130" width="52" height="13" rx="4" fill="#e09d62"/>${L('M104 134V140M113 134V140M131 134V140M140 134V140', '#b9733a', 2)}
      ${limb('M72 178Q68 152 88 144', '#4a8468', 20)}${limb('M172 178Q178 152 156 144', '#4a8468', 20)}${P('M84 134C92 124 114 124 116 132C116 140 100 148 92 148C82 148 80 140 84 134Z', S1)}${P('M160 134C152 124 130 124 128 132C128 140 144 148 152 148C162 148 164 140 160 134Z', S2)}${L('M100 130l12 1M100 136l12 0M144 130l-12 1M144 136l-12 0', '#cf9870', 1.8)}
      ${L('M58 122q-6 6 0 12M48 118q-9 10 0 20M188 122q6 6 0 12M198 118q9 10 0 20', '#c97f3e', 3)}
      ${say(238, 50, 130, 44, 172, 88, 'もどかしい')}
      ${cap(160, 224, 'かゆい＝もどかしい', '#fff', 15)}`);

    const welt = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r + 3}" ry="${f1(r * .72 + 2)}" fill="#e89c8d"/><ellipse cx="${x}" cy="${y - 1}" rx="${r}" ry="${f1(r * .66)}" fill="#f3b9ab"/><ellipse cx="${x - 1}" cy="${y - 1.5}" rx="${f1(r * .55)}" ry="${f1(r * .34)}" fill="#fbe2d8"/>`;
    const spots = welt(-88, -6, 13) + welt(-58, 6, 10) + welt(-34, -7, 9) + welt(-112, 12, 8);
    const a2 = (sl, sd) => `<g transform="translate(92 162) scale(.8)">${arm(0, 0, 1, '', '', -200)}${spots}${P('M-200 -40H-126C-120 -20 -120 20 -126 38H-200Z', sl)}${P('M-200 18H-123C-124 26 -125 32 -126 38H-200Z', sd)}</g>`;
    add('itw-nettle', '320 244', 'イラクサの とげの けに さされた ひぶくれに、じんましんの みためが にて いる', `${bg(244, '#cfe3e2')}${P('M0 112Q80 96 160 110V244H0Z', '#a9c79a')}<rect x="160" width="160" height="244" fill="#f1dfc9"/>
      ${leafDef('f-itw-nettle-x')}${nettle('f-itw-nettle-x', 104, 134, .92)}${nettle('f-itw-nettle-x', 36, 128, .62)}
      <rect x="204" y="20" width="74" height="70" rx="4" fill="${WHITE}"/><rect x="209" y="25" width="64" height="60" fill="#c5e0ea"/><path d="M241 25V85" stroke="${WHITE}" stroke-width="4"/>${P('M196 14H222Q218 60 200 98H192ZM286 14H262Q266 60 284 98H292Z', '#8fb0a0')}
      ${a2('#6a98bd', '#4f7b9e')}<g transform="translate(320 0) scale(-1 1)">${a2('#e5b844', '#c99632')}</g>
      <rect y="208" width="320" height="36" fill="#86694f"/><path d="M158 0H162V208H158Z" fill="${WHITE}"/>
      <circle cx="160" cy="112" r="17" fill="${WHITE}"/>${L('M152 107H168M152 117H168', '#c97f3e', 4.5)}
      ${tag(48, 22, 'イラクサ', 88, 50)}${tag(62, 196, 'さされた あと', null, null, 12)}${tag(258, 196, 'じんましん', null, null, 12)}
      ${cap(160, 231, 'さされた あとに にて いる', '#fff')}`);

    // とげの け。もとが ふくらみ、なかに しる
    const hair = (x, y, r, s) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${P('M-13 4C-15 -8 -9 -14 -5 -22L-1.200 -70Q0 -73 1.200 -70L5 -22C9 -14 15 -8 13 4Z', '#dcebc4')}${P('M-8 0C-10 -8 -5 -13 -3 -22L-.6 -56H.6L3 -22C5 -13 10 -8 8 0Q0 4 -8 0Z', '#e5b844')}${P('M2 -22L.6 -56L1 -66L5 -22C9 -14 15 -8 13 4H6C9 -8 5 -14 2 -22Z', '#a9c98a', ' opacity=".7"')}${P('M-15 8C-15 0 15 0 15 8Z', '#5f9f5f')}</g>`;
    add('itw-ira', '320 244', 'イラは いたみの ある しげきの こと。とげの けには ギさんが ふくまれる', `${bg(244, '#c4dcc0')}${C(40, 60, 34, '#d6e8cf')}${C(286, 176, 42, '#b3d0b0')}${C(262, 40, 22, '#d6e8cf')}
      ${leafDef('f-itw-ira-x')}<g opacity=".5">${nleaf('f-itw-ira-x', -42, 236, 2.2, -18)}</g>
      ${hair(142, 172, -78, 1)}${hair(146, 118, -70, .8)}${hair(182, 88, 66, .9)}${hair(182, 150, 74, 1.25)}
      ${P('M140 244C146 160 144 80 150 0H180C178 80 182 160 188 244Z', '#6fae6c')}${P('M166 0H180C178 80 182 160 188 244H170C172 160 168 80 166 0Z', '#4f8f55')}${L('M155 0C150 80 152 160 148 244', '#a9d39a', 3)}
      ${limb('M334 96L298 116', S2, 40)}${limb('M334 92L296 113', S1, 34)}${P('M284 104C288 99 295 98 299 101L291 113C286 114 282 109 284 104Z', '#fbeee4')}
      ${L('M270 98L262 88M284 86L280 74M272 142L266 152', PAIN, 4)}
      ${tag(76, 34, 'イラ＝いたい しげき', null, null, 13)}
      ${tag(256, 194, 'ギさん', 207, 145, 13)}${tag(50, 124, 'とげの け', 100, 164, 13)}
      ${tag(160, 226, 'とげの けに ギさん', null, null, 14)}`);

    add('itw-english', '320 240', 'えいごの イッチは、やりたくて むずむずする きもちの いみも ある', `${bg(240, '#cfe6ee')}${sun(286, 32, 13)}${cloud(38, 32, .8)}${P('M0 136Q90 116 180 132T320 126V240H0Z', '#a9c79a')}${P('M0 166Q120 150 320 168V240H0Z', '#8fb583')}
      ${L('M222 178V112H306V178', WHITE, 6)}<path d="M236 114V170M250 114V170M264 114V170M278 114V170M292 114V170M224 126H304M224 140H304M224 154H304M224 168H304" stroke="${WHITE}" stroke-width="1.300" opacity=".8"/>
      ${head(94, 104, .8, { hair: 'b', style: 'twin', top: '#c9634e', topD: '#a94d3b', mouth: 'open' })}
      ${L('M22 126q-8 -6 0 -12t0 -12M10 142q-8 -6 0 -12M166 126q8 -6 0 -12t0 -12M178 142q8 -6 0 -12', ITCH, 3.6)}
      ${C(94, 182, 23, WHITE)}${P('M94 173l9 6.500l-3.500 10.500h-11l-3.500 -10.500zM74 170l6 -7l5 5l-3 8l-8 1zM114 170l-6 -7l-5 5l3 8l8 1zM81 201l1 -8l8 1l2 8zM107 201l-1 -8l-8 1l-2 8z', '#4a5459')}${P('M108 164A23 23 0 0 1 94 205A23 23 0 0 1 82 201.500C104 200 112 184 108 164Z', '#2a2924', ' opacity=".12"')}
      ${limb('M50 172Q44 192 66 192', '#c9634e', 18)}${limb('M138 172Q144 192 122 192', '#a94d3b', 18)}${C(74, 190, 9, S1)}${C(114, 190, 9, S2)}
      ${say(226, 56, 118, 42, 146, 90, 'やりたい！')}
      <rect y="210" width="320" height="30" fill="#5f8a62"/>${cap(160, 230, 'イッチ＝かゆい、やりたくて むずむず', '#fff', 13.5)}`);

    add('itw-look', '320 240', 'みてみよう。ずかんや こうえんの あんないで イラクサを さがす。みつけても さわらない', `${bg(240, '#d5e8ea')}${cloud(150, 26, .8)}${tree(196, 122, 1.4)}${tree(20, 118, 1.2, '#74ad86')}${P('M0 118Q160 100 320 118V240H0Z', '#b3cf9f')}${P('M104 240C120 190 160 150 186 114H214C214 160 236 196 262 240Z', '#dcc79f')}
      ${leafDef('f-itw-look-x')}${nettle('f-itw-look-x', 66, 186, 1.02)}${nettle('f-itw-look-x', 26, 200, .6)}${nettle('f-itw-look-x', 100, 202, .46)}
      ${P('M282 96H288V160H282Z', '#8a5b38')}<rect x="250" y="44" width="62" height="56" rx="4" fill="#a8764c"/><rect x="255" y="49" width="52" height="46" rx="2" fill="#fbf3dc"/><g transform="translate(270 92) scale(.32)">${nettle('f-itw-look-x', 0, 0, 1)}</g>${L('M284 60H301M284 70H301M284 80H296', '#a8916a', 2.6)}
      ${shadow(200, 206, 20)}${shadow(246, 206, 26)}${person(248, 206, 2.1, { hair: '#3f3834', top: '#5f9f7f', bottom: '#5a5f70' })}${person(196, 206, 1.5, { hair: '#7c5238', long: true, top: '#e5b844', bottom: '#c9634e', arm: `<path d="M-6 -21L-7 -15M6 -21L7 -15" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-5" cy="-14" r="1.900" fill="#f3cfae"/><circle cx="5" cy="-14" r="1.900" fill="#f3cfae"/><path d="M-6 -20H6V-10H-6Z" fill="#4f7b9e"/><path d="M-4.500 -18.500H4.500V-11.500H-4.500Z" fill="#8fbf8a"/>` })}
      <g transform="translate(146 92)">${C(0, 0, 21, WHITE)}${limb('M0 8V-1M-7 0V-6M-2.500 -2V-11M2.500 -2V-11M7 0V-8M-7 3L-11 -1', S2, 4.6)}${P('M-9 -1H9V6Q7 14 0 14T-9 6Z', S2)}<circle r="19" fill="none" stroke="${PAIN}" stroke-width="4"/><path d="M-13 -13L13 13" stroke="${PAIN}" stroke-width="4"/></g>
      ${tag(62, 32, 'イラクサ', 66, 72, 13)}${tag(280, 28, 'あんない', null, null, 12)}${tag(152, 166, 'ずかん', 189, 183, 12)}
      <rect y="212" width="320" height="28" fill="#5f8a62"/>${cap(160, 231, 'イラクサは みるだけ', '#fff')}`);
  }

  // ========== ねむり ==========
  {
    const SH = '#a9c9df', DP = '#3f5f8f', RM = '#8f83bf';
    const night = (h, c = '#454f78') => `${bg(h, c)}<path d="M22 40h.1M58 24h.1M300 52h.1M142 20h.1M186 44h.1M246 18h.1" stroke="#f3e7b8" stroke-width="3.500" stroke-linecap="round"/>`;
    const moon = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M4 -16A16 16 0 1 0 14 9A13 13 0 0 1 4 -16Z" fill="#f0e2b0"/>`;
    const zz = (x, y, s = 1) => T(x, y, 'Z', 13 * s, '#f3e7b8', 'middle', 700) + T(x + 14 * s, y - 13 * s, 'Z', 17 * s, '#f3e7b8', 'middle', 700);
    // よこから みた ベッド。もとの おおきさは x14〜308、y126〜226
    const bed = (c, l, d, o = {}) => `<path d="M14 126H26V226H14Z" fill="#8a5b38"/><path d="M296 158H308V226H296Z" fill="#8a5b38"/><path d="M20 196H304V214H20Z" fill="#a8764c"/><path d="M26 178H298V198H26Z" fill="#e9e2d2"/><path d="M34 156C50 148 88 148 104 156C112 164 110 178 104 184H34C26 176 26 164 34 156Z" fill="${WHITE}"/>${head(76, 157, .62, { body: false, eye: 'down', mouth: 'smile', rot: -8, ...o })}<path d="M104 186C100 160 128 148 170 148C230 146 290 154 298 178V198H104Z" fill="${c}"/><path d="M104 186C100 160 128 148 146 149C126 156 120 172 122 198H104Z" fill="${l}"/>${L('M160 164Q210 156 270 166M176 182Q220 176 284 184', d, 3.5)}`;
    const star = (x, y, s = 1, c = '#e5b844') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -10L3 -3.500L10 -3L4.500 2L6 9L0 5.500L-6 9L-4.500 2L-10 -3L-3 -3.500Z" fill="${c}"/>`;
    const Kid = { hair: 'b', style: 'short' };

    // うえから みた ベッド
    const topBed = (x, c, l, d, o) => `<rect x="${x - 43}" y="54" width="86" height="12" rx="4" fill="#8a5b38"/><rect x="${x - 41}" y="64" width="82" height="136" rx="6" fill="#efe8d8"/><rect x="${x - 32}" y="70" width="64" height="40" rx="12" fill="${WHITE}"/>${head(x, 94, .42, { ...Kid, body: false, eye: 'down', ...o })}<path d="M${x - 45} 122Q${x} 114 ${x + 45} 122V200Q${x} 206 ${x - 45} 200Z" fill="${c}"/><path d="M${x - 45} 122Q${x} 114 ${x + 45} 122V136Q${x} 128 ${x - 45} 136Z" fill="${l}"/>${L(`M${x - 26} 152Q${x - 20} 172 ${x - 28} 190M${x + 20} 150Q${x + 28} 170 ${x + 22} 192`, d, 3)}`;
    add('slb-stages', '320 240', 'ねむりには、あさい ねむり、ふかい ねむり、ゆめを みる レムすいみんが ある', `<rect width="107" height="240" fill="#7c86ad"/><rect x="107" width="106" height="240" fill="#2f3a63"/><rect x="213" width="107" height="240" fill="#5f5890"/>
      ${topBed(54, SH, '#d6e6f0', '#86aeca', { rot: 8, mouth: 'flat' })}${topBed(160, '#4a72a8', '#86aeca', '#35568a', { mouth: 'o' })}${topBed(266, RM, '#c3b8e0', '#6f63a3', { rot: -6 })}
      ${T(54, 48, 'z', 14, '#f3e7b8', 'middle', 700)}${T(140, 48, 'Z', 15, '#f3e7b8', 'middle', 700)}${T(158, 40, 'Z', 21, '#f3e7b8', 'middle', 700)}${T(181, 32, 'Z', 27, '#f3e7b8', 'middle', 700)}
      ${cloud(266, 28, 1.25)}${star(260, 26, .9)}${C(285, 50, 3.6, WHITE)}${C(281, 60, 2.4, WHITE)}
      ${B(54, 167, 'あさい', 15)}${B(160, 167, 'ふかい', 15, '#fff')}${B(266, 167, 'レム', 15, '#fff')}
      ${tag(54, 220, 'うとうと', null, null, 13)}${tag(160, 220, 'ぐっすり', null, null, 13)}${tag(266, 220, 'ゆめ', null, null, 13)}`);

    // 90ぷん＝60。4まわり
    const X = 56, W = 60, U = 72, D = 150, dp = [150, 150, 124, 104];
    const rems = [8, 13, 18, 20];
    let pts = `M${X} ${U}`, rem = '';
    dp.forEach((d, i) => { const a = X + i * W, b = a + W; pts += `C${a + 8} ${U} ${a + 8} ${d} ${a + 22} ${d}S${b - rems[i] - 10} ${U} ${b - rems[i]} ${U}H${b}`; rem += L(`M${b - rems[i]} ${U}H${b}`, '#c3b0f0', 10); });
    add('slb-cycle', '320 250', 'あさい ねむり、ふかい ねむり、レムすいみんの ひとまわりは やく 90ぷん。よるの あいだに なんかいも くりかえす', `<defs><linearGradient id="f-slb-cycle-x"><stop offset=".6" stop-color="#454f78"/><stop offset="1" stop-color="#c98f86"/></linearGradient></defs><rect width="320" height="250" fill="url(#f-slb-cycle-x)"/><path d="M70 14h.1M112 34h.1M152 16h.1M196 32h.1" stroke="#f3e7b8" stroke-width="3" stroke-linecap="round"/>
      ${moon(30, 28, .9)}${sun(296, 34, 11)}
      <rect y="172" width="320" height="78" fill="#4b4358"/>
      ${P(`${pts}V172H${X}Z`, '#2f3a63', ' opacity=".55"')}<path d="M${X} ${U}H296M${X} ${D}H296" stroke="#fffdf8" stroke-width="1" stroke-dasharray="3 5" opacity=".6"/>
      ${L(pts, '#a9c9df', 4)}${rem}
      ${tag(28, 72, 'あさい', null, null, 11.5)}${tag(28, 150, 'ふかい', null, null, 11.5)}
      ${L(`M${X} 60V52H${X + W}V60`, '#f0c46a', 2.6)}${tag(136, 34, 'ひとまわり やく 90ぷん', 86, 52, 12)}
      ${tag(262, 128, 'レム', 226, 72, 12)}
      ${[0, 1, 2, 3].map(i => arrow(X + i * W + 52, 161, 90, 34, '#f0c46a', 5)).join('')}
      <g transform="translate(84 110) scale(.5)">${bed('#6a98bd', SH, '#4f7b9e')}</g>
      ${cap(160, 241, 'よるに なんかいも くりかえす', '#fff')}`);

    // 1じかん＝11.5
    const hr = 11.5, bar = (x, y, h, t, c1, c2) => `<rect x="${x}" y="${y}" width="${f1(t * hr)}" height="${h}" rx="7" fill="${c2}"/><path d="M${x + 7} ${y}H${f1(x + c1 * hr)}V${y + h}H${x + 7}Q${x} ${y + h} ${x} ${y + h - 7}V${y + 7}Q${x} ${y} ${x + 7} ${y}Z" fill="${RM}"/><rect x="${x + 5}" y="${y + 4}" width="${f1(t * hr - 10)}" height="4" rx="2" fill="#fff" opacity=".25"/>`;
    add('slb-baby', '320 240', 'あかちゃんは 1にち 16〜18じかん ねて、はんぶんが レムすいみん。おとなは 7〜8じかん', `${bg(240, '#e4e0ee')}<rect y="98" width="320" height="6" fill="#cfa679"/><rect y="104" width="320" height="136" fill="#d6dfe8"/><rect y="200" width="320" height="40" fill="#b98f66"/>
      <g>${P('M8 50H92V98H8Z', '#f7f3ea')}<ellipse cx="50" cy="66" rx="36" ry="15" fill="${WHITE}"/><g transform="translate(36 48) rotate(-10) scale(.34)"><ellipse cx="-47" cy="6" rx="10" ry="12" fill="${S1}"/><ellipse cx="47" cy="6" rx="10" ry="12" fill="${S2}"/><path d="M-50 0C-50 -36 -28 -52 0 -52S50 -36 50 0C50 32 28 48 0 48S-50 32 -50 0Z" fill="${S1}"/>${P('M-8 -51C-6 -66 14 -66 12 -54C10 -46 2 -48 4 -54Z', '#7c5238')}${eyes('down', 19, 6)}${C(-30, 22, 8, '#eda9a0')}${C(30, 22, 8, '#eda9a0')}<path d="M-6 28Q0 33 6 28" stroke="${INK}" stroke-width="3" fill="none"/></g>${P('M54 66C58 50 86 52 90 66V84H54Z', '#f2cf6b')}
        <path d="M6 66H94M16 68V98M28 68V98M40 68V98M52 68V98M64 68V98M76 68V98M88 68V98" stroke="#b98450" stroke-width="4" stroke-linecap="round"/><path d="M6 40V100M94 40V100" stroke="#a8764c" stroke-width="6" stroke-linecap="round"/></g>
      ${bar(106, 58, 28, 17, 8.5, '#4a72a8')}${tag(204, 38, '16〜18じかん', null, null, 14)}${T(155, 77, 'はんぶん', 12.5, '#fff', 'middle', 700)}
      <g transform="translate(2 121) scale(.32)">${bed('#5f9f7f', '#a7cdb6', '#4a8468', { hair: 'k' })}</g>
      ${bar(106, 158, 28, 7.5, 1.5, '#4a72a8')}${tag(248, 172, '7〜8じかん', null, null, 14)}
      ${tag(50, 15, 'あかちゃん', null, null, 13)}${tag(46, 138, 'おとな', null, null, 13)}
      ${cap(160, 226, 'むらさきが レムすいみん', '#fff')}`);

    // 1じかん＝24。22じが x40、4じが x184
    add('slb-temp', '320 240', 'たいおんは あけがたの 4じごろ いちばん ひくく なる', `<defs><linearGradient id="f-slb-temp-x"><stop offset="0" stop-color="#3f4870"/><stop offset=".55" stop-color="#6b6791"/><stop offset="1" stop-color="#f0bd92"/></linearGradient></defs><rect width="320" height="240" fill="url(#f-slb-temp-x)"/><path d="M66 20h.1M98 40h.1M20 62h.1M154 18h.1" stroke="#f3e7b8" stroke-width="3" stroke-linecap="round"/>${moon(30, 34, .9)}
      <circle cx="286" cy="182" r="22" fill="#f2cf6b"/>
      ${P('M0 178Q80 166 160 176T320 172V240H0Z', '#4d5a6b')}${P('M52 178V160L70 146L88 160V178Z', '#38425a')}<rect x="64" y="161" width="11" height="11" fill="#f2cf6b"/>
      ${P('M38 64C90 66 132 142 184 142C222 142 252 96 290 80V176H38Z', '#e9a35f', ' opacity=".28"')}${L('M38 64C90 66 132 142 184 142C222 142 252 96 290 80', '#f0a45c', 5)}
      <path d="M184 146V188" stroke="${WHITE}" stroke-width="2" stroke-dasharray="4 4"/>${C(184, 142, 7, WHITE)}${C(184, 142, 4.5, '#6a98bd')}
      ${C(184, 74, 25, '#8a7f9c')}${C(184, 74, 22, WHITE)}${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(a => `<path transform="rotate(${a} 184 74)" d="M184 55v3" stroke="#8a7f74" stroke-width="2"/>`).join('')}<path d="M184 74V60" stroke="${INK}" stroke-width="2.600" stroke-linecap="round"/><path d="M184 74L193 79.200" stroke="${PAIN}" stroke-width="4" stroke-linecap="round"/>
      <g transform="translate(130 50)"><rect x="-6" y="-40" width="12" height="58" rx="6" fill="${WHITE}"/><rect x="-2.500" y="-14" width="5" height="34" fill="${PAIN}"/>${C(0, 22, 9, WHITE)}${C(0, 22, 6, PAIN)}</g>
      ${tag(70, 118, 'たいおん', 80, 79)}
      ${tag(40, 200, 'よる', null, null, 13)}${tag(184, 200, '4じ', null, null, 13)}${tag(284, 200, 'あさ', null, null, 13)}
      ${cap(160, 231, 'あけがたに いちばん ひくい', '#fff')}`);

    add('slb-deep', '320 244', 'いちばん ふかい ねむりの とき、からだを そだてる ホルモンが でる', `${night(244, '#2f3a63')}<rect y="206" width="320" height="38" fill="#3d3548"/>${moon(28, 74, .8)}
      <rect x="196" y="16" width="108" height="112" rx="6" fill="#efe3c6"/><rect x="196" y="16" width="14" height="112" rx="5" fill="#e5b844"/>${L([28, 40, 52, 64, 76, 88, 100, 112].map((y, i) => `M197 ${y}h${i % 2 ? 6 : 10}`).join(''), '#8a5b38', 1.8)}
      ${person(232, 120, 1.2, { top: '#6a98bd', bottom: '#4f6f8c' })}${person(266, 120, 1.9, { top: '#6a98bd', bottom: '#4f6f8c' })}${arrow(294, 40, 0, 74, '#2e8a63', 6)}
      <g transform="translate(0 6)">${bed('#4a72a8', '#86aeca', '#35568a', { mouth: 'o' })}</g>
      ${[[112, 156], [130, 164], [150, 160], [170, 172], [192, 162], [214, 176], [236, 164], [256, 178], [276, 172], [140, 184], [198, 188]].map(([x, y], i) => C(x, y + 2, 7, '#f2cf6b', ' opacity=".25"') + C(x, y + 2, i % 2 ? 3.4 : 4.4, '#f5d777')).join('')}
      ${zz(100, 122)}
      ${tag(74, 28, 'ふかい ねむり', null, null, 13)}${tag(122, 60, 'そだてる ホルモン', 150, 162, 12)}
      ${cap(160, 238, 'ふかい ねむりで そだつ ホルモン', '#fff')}`);

    add('slb-rem', '320 250', 'レムすいみんの ときに ゆめを みる。レムすいみんは まなぶ ことや おぼえる ことに だいじ', `${night(250, '#544d85')}<rect y="196" width="320" height="54" fill="#463c5c"/>
      ${P('M128 74C112 60 122 38 142 40C146 20 176 14 192 24C206 8 240 10 250 24C274 16 298 32 292 52C308 66 298 92 276 92C264 108 234 106 224 98C206 110 178 106 170 96C148 102 130 92 128 74Z', WHITE)}${P('M140 72C130 60 138 48 150 50C156 32 178 26 192 36C208 20 236 22 246 36C266 30 284 40 280 54C292 66 284 82 268 80C256 94 234 92 222 86C204 96 182 92 172 84C154 90 140 84 140 72Z', '#c9e2ee')}
      ${C(112, 106, 6, WHITE)}${C(100, 118, 4, WHITE)}
      ${P('M172 64C176 44 212 38 234 54C240 58 246 58 250 50C248 44 244 42 240 40C248 38 254 42 256 46C260 40 266 40 272 42C268 46 264 50 260 52C258 68 244 80 220 80H192C180 80 170 74 172 64Z', '#6a98bd')}${P('M172 66C184 72 206 74 226 70C220 78 206 80 192 80C180 80 172 74 172 66Z', '#e6eef2')}${C(186, 62, 2.4, INK)}${L('M202 42q0 -8 -6 -9M202 42q0 -8 6 -9', '#8cc3dd', 3)}${star(158, 62, .7)}${star(272, 68, .7)}
      ${bed(RM, '#c3b8e0', '#6f63a3')}
      <g transform="translate(222 146)">${P('M-32 -10Q-16 -18 0 -10Q16 -18 32 -10V16Q16 8 0 16Q-16 8 -32 16Z', WHITE)}${P('M0 -10Q16 -18 32 -10V16Q16 8 0 16Z', '#e3ddd0')}<path d="M-34 -8V20Q-16 12 0 20Q16 12 34 20V-8" stroke="#c9634e" stroke-width="3" fill="none"/>${C(-16, 0, 6, PAIN)}${L('M8 -4Q16 -8 25 -5M8 4Q16 0 25 3', '#8a7f74', 2.2)}</g>
      ${L('M182 142C166 128 140 128 124 144', '#f0c46a', 5)}<path d="M116 152L119 137L131 147Z" fill="#f0c46a"/>
      ${tag(74, 36, 'レムすいみん', null, null, 13)}${tag(276, 112, 'ゆめ', 262, 87, 13)}
      ${cap(160, 240, 'まなぶ こと、おぼえる ことに だいじ', '#fff', 13.5)}`);

    // 1じかん＝14
    const row = (y, lo, hi, c, l, d, o, age, extra = '') => { const x = 92, k = 14; return `<rect x="24" y="${y + 24}" width="${68 + hi * k + 2}" height="9" rx="3" fill="#a8764c"/><rect x="34" y="${y + 4}" width="58" height="21" rx="9" fill="${WHITE}"/>${head(66, y + 6, .3, { body: false, eye: 'down', ...o })}<path d="M${x} ${y}H${x + hi * k - 6}Q${x + hi * k} ${y} ${x + hi * k} ${y + 6}V${y + 26}H${x}Z" fill="${l}"/><rect x="${x}" y="${y}" width="${lo * k}" height="26" fill="${c}"/><path d="M${x} ${y + 26}h${hi * k}v-4h-${hi * k}z" fill="${d}" opacity=".5"/>${T(x + lo * k / 2, y + 18, `${lo}〜${hi}じかん`, 14, '#fff', 'middle', 700)}${tag(142, y - 16, age, null, null, 12.5)}${extra}`; };
    add('slb-hours', '320 250', 'ひつような ねむりの じかん。3〜5さいは ひるねも いれて 10〜13じかん、6〜13さいは 9〜12じかん、14〜17さいは 8〜10じかん', `${bg(250, '#dfe3f0')}<rect y="215" width="320" height="35" fill="#5d5880"/><rect y="81" width="320" height="1.500" fill="#c4c9de"/><rect y="148" width="320" height="1.500" fill="#c4c9de"/>${moon(30, 24, .7)}
      ${row(44, 10, 13, '#7c6fb3', '#b7aedb', '#54488a', { hair: 'c', style: 'twin' }, '3〜5さい', tag(236, 28, 'ひるねも いれて', null, null, 12))}
      ${row(112, 9, 12, '#4f7fa8', '#a3c3da', '#335a7c', { hair: 'b' }, '6〜13さい')}
      ${row(180, 8, 10, '#4a8468', '#a2cbb2', '#2f6048', { hair: 'k', style: 'spike' }, '14〜17さい')}
      ${cap(160, 238, 'ひつような ねむりの じかん', '#fff')}`);

    add('slb-short', '320 240', 'ねむりが たりないと、ちゅういが つづかず、きげんが かわりやすく、まなぶ ことが むずかしく なる', `${bg(240, '#e6e2d3')}<rect x="54" y="14" width="212" height="92" rx="4" fill="#a8764c"/><rect x="60" y="20" width="200" height="80" fill="#4d7a66"/>
      ${head(160, 92, .84, { eye: 'none', mouth: 'wave', top: '#6a98bd', brow: `<path d="M-27 -1H-11M11 -1H27" stroke="${INK}" stroke-width="3.400" stroke-linecap="round"/><path d="M-24 0A5 6 0 0 0 -14 0ZM14 0A5 6 0 0 0 24 0Z" fill="${INK}"/><path d="M-25 9q6 4 12 0M13 9q6 4 12 0" stroke="#b98d9a" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M-27 -14L-12 -10M27 -14L12 -10" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>` })}
      <rect y="186" width="320" height="54" fill="#b98450"/><rect y="180" width="320" height="8" fill="#dcb483"/>
      ${P('M112 172Q136 164 160 172Q184 164 208 172L214 186Q186 178 160 186Q134 178 106 186Z', WHITE)}${P('M160 172Q184 164 208 172L214 186Q186 178 160 186Z', '#e3ddd0')}${L('M172 174Q186 171 198 174M124 175Q138 171 150 175', '#a99f92', 2)}
      ${limb('M104 176Q96 140 118 122', '#4f7b9e', 18)}${C(121, 118, 10, S1)}${limb('M206 180Q214 176 198 174', '#4f7b9e', 16)}${C(192, 173, 8, S2)}
      ${cloud(50, 54, 1.25, '#fffdf8')}${L('M36 52h.1M50 52h.1M64 52h.1', '#8a7f9c', 6)}
      ${L('M252 60c-10 -12 12 -20 20 -8s-12 24 -22 12s14 -28 28 -14s-8 28 -20 22', PAIN, 3.6)}
      <g transform="translate(268 140)">${P('M-24 -6Q-12 -12 0 -6Q12 -12 24 -6V16Q12 10 0 16Q-12 10 -24 16Z', WHITE)}${P('M0 -6Q12 -12 24 -6V16Q12 10 0 16Z', '#e3ddd0')}<path d="M-26 -4V19Q-12 13 0 19Q12 13 26 19V-4" stroke="#4f7fa8" stroke-width="3" fill="none"/></g>${T(256, 128, '？', 17, '#c97f3e', 'middle', 700)}${T(282, 126, '？', 21, '#c97f3e', 'middle', 700)}
      ${tag(50, 88, 'ぼんやり', null, null, 13)}${tag(268, 92, 'いらいら', null, null, 13)}${tag(267, 172, 'おぼえにくい', null, null, 13)}
      ${cap(160, 219, 'ねむりが たりないと…', '#fff')}`);

    add('slb-guide', '320 244', 'しょうがくせいは 9〜12じかん、ちゅうがくせいと こうこうせいは 8〜10じかん ねるのが よい', `${bg(244, '#f6dfb9')}${sun(160, 40, 15)}${cloud(40, 30, .7)}${cloud(282, 34, .8)}${P('M0 150V104H40V90H92V150ZM234 150V86H290V104H320V150Z', '#dcc3a0')}<path d="M52 102h10v12h-10zM72 102h10v12h-10zM248 100h10v12h-10zM268 100h10v12h-10z" fill="#c5e0ea"/>${tree(120, 152, 1.1)}${tree(206, 152, 1)}<rect y="148" width="320" height="96" fill="#b7b1a4"/><rect y="148" width="320" height="8" fill="#d8d2c4"/>
      ${shadow(78, 186, 26)}<rect x="58" y="126" width="40" height="38" rx="8" fill="#a94d3b"/>${person(78, 186, 2.35, { top: '#e5b844', bottom: '#4f6f8c' })}${L('M67 131V146M89 131V146', '#c9634e', 5)}
      ${shadow(228, 186, 20)}${shadow(272, 186, 20)}${person(228, 186, 2.75, { hair: '#3f3834', top: '#3f4f6c', bottom: '#33405a' })}${P('M222 121L228 136L234 121Z', WHITE)}${person(273, 186, 2.75, { hair: '#7c5238', long: true, top: '#6d7f74', bottom: '#4a5a50' })}${P('M267 121L273 136L279 121Z', WHITE)}${P('M271 127H275L276 138L273 141L270 138Z', PAIN)}
      <g transform="translate(153 138) rotate(-5)"><rect x="-20" y="-28" width="42" height="56" rx="3" fill="#4f7fa8"/><rect x="-20" y="-28" width="7" height="56" rx="3" fill="#335a7c"/>${moon(4, -6, .7)}${L('M-6 14H16M-3 20H13', WHITE, 2.4)}</g>
      ${tag(78, 78, 'しょうがくせい', null, null, 12)}${tag(246, 58, 'ちゅう・こうこうせい', null, null, 12)}
      ${tag(78, 202, '9〜12じかん', null, null, 15)}${tag(250, 202, '8〜10じかん', null, null, 15)}
      ${tag(153, 178, 'ガイド', null, null, 11.5)}
      <rect y="217" width="320" height="27" fill="#6d6a7c"/>${cap(160, 235, 'くにの すいみん ガイド', '#fff')}`);

    add('slb-routine', '320 262', 'まいにち おなじ じかんに ねる。ねる まえは はを みがき、えほんを よみ、1じかん まえには がめんを けす', `<rect width="160" height="131" fill="#e9d6bd"/><rect x="160" width="160" height="131" fill="#cfe3e4"/><rect y="131" width="160" height="131" fill="#e6d3df"/><rect x="160" y="131" width="160" height="131" fill="#454f78"/>
      <rect y="96" width="160" height="35" fill="#b98f66"/><g transform="translate(80 66)"><rect x="-44" y="-30" width="88" height="60" rx="7" fill="#4a5459"/><rect x="-38" y="-25" width="76" height="50" rx="3" fill="#2d3538"/>${P('M-38 25L-6 -25H14L-18 25Z', '#3d474b')}</g><path d="M60 46L100 86M100 46L60 86" stroke="${PAIN}" stroke-width="7" stroke-linecap="round"/>
      <path d="M160 40H320M160 76H320M200 0V131M240 0V131M280 0V131" stroke="#e0eeee" stroke-width="2"/>${head(240, 56, .56, { hair: 'c', style: 'twin', top: '#e5b844', topD: '#c99632', mouth: '<path d="M-13 20H13C13 32 7 37 0 37S-13 32 -13 20Z" fill="#8e3b30"/><path d="M-11 20H11V27H-11Z" fill="#fffdf8"/>' })}${L('M240 70H274', '#5f9f7f', 5)}<rect x="233" y="64" width="17" height="5" rx="2" fill="${WHITE}"/>${limb('M276 108L278 80', '#e5b844', 13)}${C(276, 71, 7, S1)}
      ${head(80, 184, .54, { hair: 'c', style: 'twin', top: '#e5b844', topD: '#c99632', eye: 'down' })}<rect y="238" width="160" height="24" fill="#a97c96"/>${P('M34 206Q58 198 80 208Q102 198 126 206V240Q102 232 80 242Q58 232 34 240Z', '#c9634e')}${P('M38 202Q60 194 80 204Q100 194 122 202V235Q100 227 80 237Q60 227 38 235Z', WHITE)}${P('M80 204Q100 194 122 202V235Q100 227 80 237Z', '#e9e2d2')}${sun(58, 212, 5)}${P('M44 230Q58 218 74 231Q58 224 44 230Z', '#5f9f7f')}${L('M89 210Q100 206 113 209M89 219Q100 215 113 218', '#a99f92', 2.2)}${C(36, 222, 7, S1)}${C(124, 222, 7, S2)}
      <path d="M176 150h.1M300 146h.1M284 184h.1" stroke="#f3e7b8" stroke-width="3" stroke-linecap="round"/>${C(240, 166, 23, '#e5b844')}${C(240, 166, 19, WHITE)}<path d="M240 166L230.500 171.500M240 166V153" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <rect x="160" y="232" width="160" height="30" fill="#3d3548"/><g transform="translate(166 129) scale(.48)">${bed('#e5b844', '#f3dc98', '#c99632', { hair: 'c', style: 'bob' })}</g>
      <path d="M158 0H162V262H158Z" fill="${WHITE}"/><path d="M0 129H320V133H0Z" fill="${WHITE}"/>
      ${tag(80, 18, '1じかん まえ', null, null, 12)}${tag(80, 114, 'がめんは けす', null, null, 13)}${tag(240, 118, 'はみがき', null, null, 13)}${tag(80, 250, 'えほん', null, null, 13)}${tag(240, 250, 'おなじ じかんに ねる', null, null, 12.5)}`);
  }
})();
