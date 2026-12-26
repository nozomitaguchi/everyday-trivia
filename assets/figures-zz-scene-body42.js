// 場面の図：しゃっくりの れきし・ことば・とめかた
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  // かおの 部品（figures-zz-duet-body-all-09.js と おなじ かお）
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
  const CAV = 'M74 19C65 17 61 5 50 -3C34 -15 4 -15 -12 -1C-24 11 -29 28 -29 46V80H-13C-14 66 -15 58 -11 52C-16 44 -14 34 -4 27C2 23 10 21.500 20 21.500H60C66 22.500 71 22 74 19Z';
  const cut = (x, y, s, o = {}) => {
    const { hair = 'b', cav = '#f4cdc9', line = '#d98f8b', eye = `<ellipse cx="47" cy="-27" rx="4.500" ry="6" fill="${INK}"/><circle cx="48.500" cy="-29.500" r="1.700" fill="${WHITE}"/>`, mouth = '', jaw = '', tongue = 'M57 41C48 31 20 29 5 35C-5 41 -11 53 -11 66C0 75 30 73 48 64C57 58 61 49 57 41Z', tube = true, extra = '', under = '', rot = 0, skin = SK } = o, [h, hl] = HAIR[hair];
    return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot})"><path d="M-72 134C-66 100 -58 70 -66 40C-94 22 -102 -12 -92 -44C-82 -84 -44 -100 -4 -98C38 -96 62 -72 64 -40C64 -30 62 -23 66 -14L83 9C86 16 82 21 74 21L68 23C67 27 73 29 74 33C75 37 70 39 66 40C72 42 73 47 70 51C66 55 66 58 68 64C70 76 62 84 48 84C34 84 26 84 21 88C16 94 17 110 20 134Z" fill="${skin[0]}"/><path d="M-72 134C-66 100 -58 70 -66 40C-60 56 -40 60 -44 134ZM48 84C34 84 26 84 21 88C16 94 17 110 20 134H12C8 110 8 92 14 84C24 78 48 80 60 78Q56 84 48 84Z" fill="${skin[1]}" opacity=".7"/>${under}<path d="${CAV}" fill="${cav}" stroke="${line}" stroke-width="2.500" stroke-linejoin="round"/><path d="M52 6C40 -4 20 -4 6 2M56 13C42 5 20 6 4 12" stroke="${line}" stroke-width="3.500" fill="none" stroke-linecap="round"/>${tube ? `<path d="M-13 80C-10 84 -4 82 -2 86V134H-15V88Q-17 82 -13 80Z" fill="#cfe5ee" stroke="#8fb3c4" stroke-width="2"/><path d="M-29 78H-17V134H-29Z" fill="#e8b0a6" stroke="${line}" stroke-width="2"/><path d="M-28 76H-14V84H-28Z" fill="${cav}"/>` : ''}<path d="M62 30C50 25 20 26 4 30C-4 34 -10 42 -10 52C-6 60 40 62 60 48Z" fill="#a85f58"/><path d="${tongue}" fill="#dc857a"/><path d="M8 40C22 34 42 35 52 42" stroke="#eba99f" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M57 25h7l-1 8h-5zM57 49h7l-1 -7h-5z" fill="${WHITE}"/>${jaw}${mouth}${eye}<circle cx="34" cy="-20" r="0" fill="none"/><path d="M64 -40C62 -72 38 -96 -4 -98C-44 -100 -82 -84 -92 -44C-102 -12 -94 22 -66 40C-54 42 -46 34 -46 24C-46 6 -44 -10 -36 -18C-24 -22 -8 -30 0 -44C16 -52 46 -56 64 -40Z" fill="${h}"/><path d="M-72 -46C-64 -68 -42 -82 -14 -84" stroke="${hl}" stroke-width="8" fill="none" stroke-linecap="round"/>${extra}</g>`;
  };
  const tag2 = (cx, cy, a, b, pts = [], size = 12) => { const w = Math.max(a.length, b.length) * size + 16; return `<g class="lb">${pts.map(([x, y]) => `<path d="M${cx} ${cy}L${x} ${y}" stroke="${INK}" stroke-width="1.3"/><circle cx="${x}" cy="${y}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`).join('')}<rect x="${f1(cx - w / 2)}" y="${cy - 19}" width="${w}" height="38" rx="13" fill="${WHITE}"/>${T(cx, cy - 3, a, size)}${T(cx, cy + 13, b, size)}</g>`; };
  const clk = (x, y, r, h, m) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4f7b9e"/><path d="M${x} ${y - r}A${r} ${r} 0 0 1 ${x} ${y + r}Z" fill="#3f6586"/><circle cx="${x}" cy="${y}" r="${f1(r * .84)}" fill="${WHITE}"/>${[...Array(12)].map((_, i) => { const a = i * Math.PI / 6, k = i % 3 ? .74 : .7; return `<path d="M${f1(x + r * k * Math.sin(a))} ${f1(y - r * k * Math.cos(a))}L${f1(x + r * .78 * Math.sin(a))} ${f1(y - r * .78 * Math.cos(a))}" stroke="${i % 3 ? '#a9a79e' : INK}" stroke-width="${i % 3 ? 2 : 3}" stroke-linecap="round"/>`; }).join('')}<path d="M${x} ${y}L${f1(x + r * .4 * Math.sin(h))} ${f1(y - r * .4 * Math.cos(h))}" stroke="${INK}" stroke-width="${f1(r * .13)}" stroke-linecap="round"/><path d="M${x} ${y}L${f1(x + r * .62 * Math.sin(m))} ${f1(y - r * .62 * Math.cos(m))}" stroke="${INK}" stroke-width="${f1(r * .08)}" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="${f1(r * .1)}" fill="#c9634e"/>`;
  const TORSO = `<path d="M24 280C20 220 18 180 36 154C50 138 84 138 104 138C142 138 172 146 184 172C194 198 192 236 188 280Z" fill="#f3cfae"/><path d="M160 150C172 156 180 162 184 172C194 198 192 236 188 280H166C174 226 176 180 160 150Z" fill="#e6b58e"/><path d="M58 124C56 134 52 138 44 146L120 150C116 142 116 132 116 118Z" fill="#f3cfae"/><path d="M97 112C98 130 98 146 98 172" stroke="#8fb3c4" stroke-width="14" fill="none"/><path d="M97 110C98 130 98 146 98 172" stroke="#d9ecf3" stroke-width="10" fill="none"/><path d="M98 168L82 186M98 168L118 186" stroke="#8fb3c4" stroke-width="10" stroke-linecap="round"/><path d="M98 168L82 186M98 168L118 186" stroke="#d9ecf3" stroke-width="6" stroke-linecap="round"/><path d="M86 156C62 152 42 178 40 210C40 222 42 228 46 232C60 222 78 218 90 220C92 200 92 172 86 156Z" fill="#eda6a4" opacity=".92"/><path d="M112 156C136 150 162 176 166 208C167 222 164 228 160 232C146 222 126 218 110 220C106 200 106 172 112 156Z" fill="#e39592" opacity=".92"/><path d="M52 200C54 184 62 172 72 167" stroke="#f7ccc8" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M97 168L82 186M99 168L118 186" stroke="#d9ecf3" stroke-width="6" stroke-linecap="round"/><path d="M36 246C48 230 74 226 102 226S160 230 172 246C174 252 168 254 165 250C150 240 126 238 102 238S56 240 43 250C40 254 34 252 36 246Z" fill="#c9634e"/><path d="M36 246C48 230 74 226 102 226S160 230 172 246C156 236 128 232 102 232S52 236 36 246Z" fill="#e08a78"/>${arrow(102, 268, 180, 16, '#c9634e', 9)}<path d="M30 226l-8 -6M28 238h-10M176 226l8 -6" stroke="#c9634e" stroke-width="4" stroke-linecap="round"/>`;
  // ---------- このファイルの 部品 ----------
  const RED = '#c9634e', BL = '#6a98bd', GR = '#5f9f7f', YE = '#e5b844', PU = '#8f83bf', WOOD = '#cda97c', WD = '#a8764c';
  const P = (d, c, m = '') => `<path d="${d}" fill="${c}"${m}/>`;
  const L = (d, c, w = 2) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const C = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const R = (x, y, w, h, c, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${r ? ` rx="${r}"` : ''} fill="${c}"/>`;
  const at = (x, y, s, g, r = 0) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})">${g}</g>`;
  const card = (cx, y, w, rows, c = WHITE) => `<g class="lb"><rect x="${cx - w / 2}" y="${y}" width="${w}" height="${rows.length * 17 + 9}" rx="10" fill="${c}"/>${rows.map(([s, z = 12, f = '', b = ''], i) => T(cx, y + 17 + i * 17, s, z, f, 'middle', b)).join('')}</g>`;
  const burst = (x, y, s, t = 'ヒック', z = 14) => at(x, y, s, P('M-32 -27L-20 -17L-6 -31L0 -17L20 -27V-11L42 -9L28 3L38 19L16 17L6 33L-6 19L-26 27L-24 11L-44 5L-28 -7Z', YE) + P('M20 -27V-11L42 -9L28 3L38 19L16 17L6 33L-6 19C14 9 22 -7 20 -27Z', '#d1a230')) + (t ? T(x, y + z * .36, t, z, '', 'middle', 700) : '');
  const bub = (cx, cy, w, t, z = 16, c = INK, tx = cx) => P(`M${tx - 7} ${cy + 13}L${tx} ${cy + 26}L${tx + 8} ${cy + 13}Z`, WHITE) + R(cx - w / 2, cy - 16, w, 32, WHITE, 15) + T(cx, cy + z * .36, t, z, c, 'middle', 700);
  const jump = (x, y, w) => L(`M${x - w} ${y - 9}l-7 -5M${x - w - 2} ${y + 3}h-8M${x + w} ${y - 9}l7 -5M${x + w + 2} ${y + 3}h8`, RED, 3);
  const X = (x, y, r = 11) => C(x, y, r, RED) + L(`M${x - r * .38} ${y - r * .38}l${f1(r * .76)} ${f1(r * .76)}M${x + r * .38} ${y - r * .38}l${f1(-r * .76)} ${f1(r * .76)}`, '#fff', 2.6);
  const glass = (x, y, s, r = 0) => at(x, y, s, P('M-18 -26H18L13 26H-13Z', '#cfe5ee') + P('M-16 -8H16L13 26H-13Z', '#6fb0d2') + P('M-18 -26H-12L-8 26H-13Z', '#eef7fa') + P('M12 -26H18L13 26H8Z', '#a9cfde'), r);
  // かたい くだ。くちから みずへ。さきに べん
  const tool = (x1, y1, x2, y2, s = 1) => { const dx = x2 - x1, dy = y2 - y1, q = (k) => `${f1(x1 + dx * k)} ${f1(y1 + dy * k)}`; return L(`M${x1} ${y1}L${x2} ${y2}`, '#7f8b92', 9 * s) + L(`M${x1} ${y1}L${x2} ${y2}`, '#c3ccd0', 5 * s) + `<path d="M${q(0)}L${q(.1)}" stroke="#5d6c75" stroke-width="${11 * s}" stroke-linecap="round"/><path d="M${q(.9)}L${q(1.05)}" stroke="#e09d62" stroke-width="${13 * s}"/>`; };
  const TEAR = drop(-25, 18, 6) + drop(25, 18, 6), SOB = `<path d="M-9 31Q0 22 9 31" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const cry = (x, y, s, o = {}) => head(x, y, s, { eye: 'shut', mouth: 'o', extra: TEAR + (o.ex || ''), brow: `<path d="M-27 -9L-13 -14M27 -9L13 -14" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`, ...o });
  // ちいさい かお（むねまで）
  const mini = (x, y, s, o = {}) => { const { hair = '#5a4334', top = BL, skin = '#f3cfae', long = 0, beard = '', m = 'o', ex = '' } = o; return at(x, y, s, `${long ? P('M-13 -3C-14 -18 14 -18 13 -3L15 13H-15Z', hair) : ''}${P('M-19 32C-19 18 -10 14 0 14S19 18 19 32Z', top)}${P('M-4 8H4V15Q0 19 -4 15Z', '#e6b58e')}${C(0, 0, 12, skin)}${beard ? P('M-11 3C-11 20 11 20 11 3Q6 7 0 5.500Q-6 7 -11 3Z', beard) : ''}${P('M-12.500 1C-15 -15 -6 -16 0 -16S15 -15 12.500 1C11 -6 7 -8 1 -8S-10 -7 -12.500 1Z', hair)}${C(-4.500, 0, 1.500, INK)}${C(4.500, 0, 1.500, INK)}${C(-7.500, 4, 2, '#eda9a0')}${C(7.500, 4, 2, '#eda9a0')}${m === 'o' ? '<ellipse cy="7" rx="1.800" ry="2.300" fill="#8e3b30"/>' : L('M-3 6Q0 9 3 6', INK, 1.300)}${ex}`); };
  const pbag = (x, y, s, r = 0) => at(x, y, s, P('M-15 -20L-11 -17L-7 -20L-3 -17L1 -20L5 -17L9 -20L15 -18V22H-15Z', '#c99f6e') + P('M8 -19L15 -18V22H5Z', '#ab8152') + L('M-9 -8V14', '#dcb98c', 2.5), r);
  const scroll = (x, y, s) => at(x, y, s, P('M-16 -15H16V15H-16Z', '#f7e8c4') + P('M-20 -20H20V-14H-20ZM-20 14H20V20H-20Z', WD) + L('M-10 -7H10M-10 0H10M-10 7H5', '#b0986a', 2.4));
  const tadpole = (x, y, s) => at(x, y, s, L('M6 1Q14 -8 20 0T31 -2', '#55695c', 5) + `<ellipse cx="-3" rx="13" ry="10" fill="#55695c"/><ellipse cx="-5" cy="-3" rx="8" ry="5" fill="#7a9080"/>` + C(-9, -2, 2.4, WHITE) + C(-9.500, -2, 1.300, INK));
  const baby = (x, y, s) => at(x, y, s, P('M-17 32C-17 18 -10 13 0 13S17 18 17 32Z', WHITE) + C(0, 0, 12.500, '#f3cfae') + P('M-12.500 -1C-13 -16 13 -16 12.500 -1Q0 -8 -12.500 -1Z', '#a9cfdf') + L('M-8 -8L-10 -20M0 -11V-21M8 -8L10 -20', PU, 1.500) + C(-8, -8, 2.200, PU) + C(0, -10, 2.200, PU) + C(8, -8, 2.200, PU) + L('M-7 1q2.500 2.500 5 0M2 1q2.500 2.500 5 0', INK, 1.300) + '<ellipse cy="7" rx="1.800" ry="2.200" fill="#8e3b30"/>');
  const lav = `<path d="M-24 118C-22 90 -20 76 -18 66M24 118C22 90 20 76 18 66" stroke="#5d6c75" stroke-width="5" fill="none"/>`;
  const hat = '<path d="M-34 -48C-30 -84 -20 -106 0 -108C22 -108 32 -84 34 -48Q0 -62 -34 -48Z" fill="#3a3833"/><path d="M-24 -56C-22 -78 -14 -94 -4 -98" stroke="#6a6660" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-36 -50Q0 -64 36 -50L38 -40Q0 -54 -38 -40Z" fill="#54504a"/>';
  const window1 = (x, y, w, h) => R(x, y, w, h, WHITE, 3) + R(x + 4, y + 4, w - 8, h - 8, '#bcdcea') + R(x + w / 2 - 2, y, 4, h, WHITE);
  // ひらいた ほん
  const open = (x, y, w, h, c = '#7f5a40') => P(`M${x - 6} ${y + 6}H${x + w + 6}V${y + h + 8}H${x - 6}Z`, c) + P(`M${x} ${y + 3}Q${x + w * .25} ${y - 7} ${x + w / 2} ${y + 5}V${y + h + 3}Q${x + w * .25} ${y + h - 8} ${x} ${y + h}Z`, '#fbf1d9') + P(`M${x + w} ${y + 3}Q${x + w * .75} ${y - 7} ${x + w / 2} ${y + 5}V${y + h + 3}Q${x + w * .75} ${y + h - 8} ${x + w} ${y + h}Z`, '#f7e8c4') + P(`M${x + w / 2 - 9} ${y + 2}L${x + w / 2} ${y + 5}L${x + w / 2 + 9} ${y + 2}V${y + h}L${x + w / 2} ${y + h + 3}L${x + w / 2 - 9} ${y + h}Z`, '#e0cb9c');
  const column = (x, y, h, w = 22) => R(x - w / 2, y, w, h, '#efe8d8') + R(x + w / 6, y, w / 3, h, '#d6ccb6') + L(`M${x - w / 5} ${y + 8}V${y + h - 6}`, '#ddd3be', 2) + R(x - w / 2 - 5, y - 3, w + 10, 9, '#fbf6ea', 2) + R(x - w / 2 - 5, y + h - 6, w + 10, 8, '#d6ccb6', 2);

  // ========== しゃっくりの れきし ==========
  const ghost = (x, y, s) => at(x, y, s, `<path d="M-19 34C-19 18 -10 15 -6 12A13 13 0 1 1 6 12C10 15 19 18 19 34Z" fill="${WHITE}" opacity=".5"/><path d="M-19 34C-19 18 -10 15 -6 12A13 13 0 1 1 6 12C10 15 19 18 19 34" stroke="#8c979b" stroke-width="1.800" stroke-dasharray="4 3.500" fill="none"/>`);
  add('hh-fisst', '320 210', '2021ねん、かたい ストローで みずを つよく すってから のみこむ どうぐの ちょうさ。くらべる くみ（たいしょうぐん）は なかった', `
    ${bg(210, '#f3e6d6')}${P('M166 0H320V210H166Z', '#dfe5e3')}
    ${side(56, 84, .66, { mouth: 'o', top: GR, topD: '#477d63' })}
    <path d="M0 158H166V210H0Z" fill="${WOOD}"/><path d="M0 156H166V163H0Z" fill="#e6cda4"/>${shadow(138, 166, 22)}
    ${glass(138, 140, .95)}${tool(83, 102, 137, 156)}${arrow(100, 100, 315, 24, '#4f93b8', 7)}
    <path d="M166 158H320V210H166Z" fill="#b9c2c1"/>${ghost(200, 118, 1.15)}${ghost(243, 118, 1.15)}${ghost(286, 118, 1.15)}
    <path d="M176 158H310V166H176Z" fill="#8a9a9e"/><path d="M184 166h6v22h-6zM296 166h6v22h-6z" fill="#74858a"/>
    ${tag(56, 20, '2021ねん', null, null, 13)}${tag(66, 188, 'かたい ストロー', 108, 127)}
    ${tag(243, 24, 'くらべる くみ', null, null, 13)}${X(243, 62, 14)}${tag(243, 188, 'なかった', null, null, 14)}`);

  {
    const frame = (x, y, c, g, yr) => R(x - 44, y, 88, 66, '#8a5f3c', 3) + R(x - 44, y, 88, 4, WD, 2) + R(x - 38, y + 6, 76, 54, c) + g + (yr ? tag(x, y + 62, yr, null, null, 11.5) : '');
    const cap = (x, y, n, a, b, w = 100) => `<g class="lb">${R(x - w / 2, y, w, 49, '#fbf1d9', 5)}${T(x, y + 14, n, 11.5, '', 'middle', 700)}${T(x, y + 29, a, 11.5)}${T(x, y + 43, b, 11.5)}</g>`;
    add('hh-people', '320 272', 'しゃっくりに ついて わかって きた ひとたち。プラトン（とめかたを かいた）、オズボーン（68ねん）、ストラウスたち（2003ねん）、ホワイトヘッドたち（2019ねん）、アルバレス・セイフィたち（2021ねん）', `
      ${bg(272, '#a9c0b4')}${[...Array(8)].map((_, i) => R(i * 40, 0, 20, 272, '#b3c8bd')).join('')}
      ${frame(54, 8, '#e8d5a4', mini(40, 38, .95, { hair: '#d6d0c4', beard: '#d6d0c4', top: WHITE }) + scroll(74, 46, .7))}${cap(54, 82, 'プラトン', 'とめかたを', 'かいた')}
      ${frame(160, 8, '#cfe3ea', P('M122 56Q160 44 198 54V68H122Z', '#b9cf9a') + mini(160, 38, .95, { top: '#5f7fa0', ex: P('M-20 -8Q0 -14 20 -8Q12 -4 0 -5T-20 -8Z', '#d6b56e') + P('M-10 -9C-10 -20 10 -20 10 -9Q0 -12 -10 -9Z', '#f0dba6') }) + L('M136 32l-6 -4M134 41h-7M184 32l6 -4M186 41h7', RED, 2.6))}${cap(160, 82, 'オズボーン', '68ねんの', 'しゃっくり')}
      ${frame(266, 8, '#bcdcea', mini(249, 38, .8, { m: 's', top: '#8a7a69', hair: '#6a5f58' }) + mini(272, 40, .75, { m: 's', long: 1, top: RED }) + tadpole(285, 23, .4), '2003ねん')}${cap(266, 82, 'ストラウスたち', 'オタマジャクシ', 'せつ')}
      ${frame(96, 142, '#f6dcd8', mini(78, 172, .85, { m: 's', long: 1, hair: '#a3745a', top: WHITE }) + baby(112, 176, .8), '2019ねん')}${cap(96, 216, 'ホワイトヘッドたち', 'あかちゃんの', 'のうは', 114)}
      ${frame(226, 142, '#efe3b8', mini(206, 172, .82, { m: 's', hair: '#3f3834', top: GR }) + mini(229, 174, .8, { m: 's', top: '#5f7fa0', beard: '#5a4334' }) + tool(251, 156, 254, 186, .6) + glass(254, 184, .42), '2021ねん')}${cap(226, 216, 'アルバレスたち', 'ストローの', 'ちょうさ')}`);
  }
  {
    const rows = [
      ['きげんぜん', 'プラトン『きょうえん』', 'いき・うがい・くしゃみ', '#f0dfb6', '#c99a35', mini(0, -1, .95, { hair: '#d6d0c4', beard: '#d6d0c4', top: WHITE })],
      ['1922', 'オズボーンの しゃっくりが', 'はじまる（1990まで）', '#dfe9cf', GR, mini(0, 1, .9, { top: '#5f7fa0', ex: P('M-20 -8Q0 -14 20 -8Q12 -4 0 -5T-20 -8Z', '#d6b56e') + P('M-10 -9C-10 -20 10 -20 10 -9Q0 -12 -10 -9Z', '#f0dba6') })],
      ['2003', 'ストラウスたち', 'オタマジャクシせつ', '#d3e6ec', BL, P('M-20 4Q-10 0 0 4T20 4V20H-20Z', '#8dc3dc') + tadpole(-5, 3, .8)],
      ['2019', 'あかちゃんの', 'のうの なみ', '#f6dcd8', '#d98472', baby(0, 3, .85)],
      ['2021', 'ストローの どうぐの', 'ちょうさ', '#e6e0f0', PU, tool(-9, -15, 1, 9, .75) + glass(2, 6, .55)]
    ];
    add('hh-timeline', '320 260', 'しゃっくりの れきし。きげんぜん プラトンの きょうえん、1922ねん オズボーンの しゃっくり、2003ねん ストラウスたちの かせつ、2019ねん あかちゃんの のうの なみ、2021ねん ストローの どうぐの ちょうさ', `
      <clipPath id="f-hh-timeline-x"><circle r="20.500"/></clipPath>
      ${rows.map((r, i) => R(0, i * 52, 320, 52.5, r[3])).join('')}${L('M112 0V260', WHITE, 6)}
      ${rows.map((r, i) => { const y = 26 + i * 52; return C(112, y, 23.500, r[4]) + C(112, y, 21, '#f6efdd') + `<g transform="translate(112 ${y})"><g clip-path="url(#f-hh-timeline-x)">${r[5]}</g></g><g class="lb">${T(82, y + 5, r[0], i ? 18 : 13, '', 'end', 700)}${T(144, y - 3, r[1], 12.5, '', 'start')}${T(144, y + 14, r[2], 12.5, '', 'start')}</g>`; }).join('')}`);
  }
  add('hh-look', '320 220', 'みてみよう：しゃっくりを して いる ひとが いたら、すぐに とめようと せず、とけいで なんぷんで とまったかを みる。おどかさない、ふくろを かぶせない', `
    ${room(220, 174, '#dfe9dc', '#d8bd97')}${clk(160, 58, 44, 1.05, 5.2)}
    ${head(62, 118, .62, { top: YE, topD: '#c99a35', mouth: 'o' })}${jump(62, 114, 38)}${burst(56, 42, .8)}
    ${side(252, 118, .62, { flip: true, style: 'tail', hair: 'c', top: RED, topD: '#a84c39', rot: -10 })}
    ${card(266, 14, 92, [['なんぷんで', 13], ['とまった？', 13]])}
    <path d="M0 184H320V220H0Z" fill="${WOOD}"/><path d="M0 180H320V187H0Z" fill="#e6cda4"/>
    ${X(26, 203, 9)}${tag(86, 203, 'おどかさない', null, null, 12.5)}${X(176, 203, 9)}${tag(236, 203, 'ふくろは だめ', null, null, 12.5)}`);

  // ========== しゃっくりの ことば ==========
  add('hw-wamyosho', '320 210', 'へいあん じだいの じしょ『わみょうるいじゅしょう』（934ねんごろ）に、しゃっくりの なまえ「さくり」が でて くる', `
    ${bg(210, '#efe0bd')}${P('M0 0H320V9H0ZM0 9H9V150H0ZM112 9H120V150H112Z', WD)}${P('M9 9H112V74H9Z', '#c4d19c')}${L('M9 20H112M9 31H112M9 42H112M9 53H112M9 64H112', '#9db274', 2)}
    ${P('M0 146H320V210H0Z', '#a9b878')}${P('M0 146H320V150H0Z', '#5f7350')}${L('M0 196H320', '#5f7350', 3)}
    ${head(62, 130, .66, { hair: 'k', top: PU, topD: '#6f629f', mouth: 'o', extra: hat, brow: '<ellipse cx="-18" cy="-15" rx="5" ry="3" fill="#6a5f58"/><ellipse cx="18" cy="-15" rx="5" ry="3" fill="#6a5f58"/>' })}${jump(62, 128, 39)}
    ${P('M122 160H316V170H122Z', WD)}${P('M132 170h9v24h-9zM297 170h9v24h-9z', '#7d5434')}
    ${open(134, 44, 168, 108, '#7a5a78')}
    ${L('M146 58V136M160 57V138M174 57V130M188 58V138M202 60V128M294 58V136M234 58V134', '#b9a97f', 2.4)}
    ${R(249, 53, 32, 90, '#f6d98c', 5)}${T(265, 78, 'さ', 25, '', 'middle', 700)}${T(265, 107, 'く', 25, '', 'middle', 700)}${T(265, 135, 'り', 25, '', 'middle', 700)}
    ${tag(222, 24, 'しゃっくりの なまえ', 265, 56, 12.5)}${tag(219, 184, '934ねんごろの じしょ', null, null, 12.5)}`);

  add('hw-sakuru', '320 220', 'うごきの ことば「さくる」は、いきを きゅうに すいこむ こと、しゃっくりを する こと、しゃくりあげて なく こと', `
    ${bg(220, '#dcebee')}${P('M107 0H213V220H107Z', '#f3e6d6')}${P('M213 0H320V220H213Z', '#dcd9ea')}${P('M0 168H320V220H0Z', WOOD)}
    ${R(98, 10, 124, 38, '#7d5434', 6)}${R(98, 8, 124, 36, WD, 6)}${R(103, 12, 114, 28, '#f7e8c4', 4)}${T(160, 34, 'さくる', 22, '', 'middle', 700)}
    ${arrow(70, 60, 235, 22, '#c97f3e')}${arrow(160, 66, 180, 10, '#c97f3e')}${arrow(250, 60, 125, 22, '#c97f3e')}
    ${side(44, 112, .56, { mouth: 'o', top: GR, topD: '#477d63' })}${arrow(70, 127, 270, 18, '#4f93b8', 7)}
    ${head(160, 116, .56, { top: YE, topD: '#c99a35', mouth: 'o' })}${jump(160, 114, 35)}
    ${cry(266, 112, .56, { hair: 'c', style: 'bob', top: RED, topD: '#a84c39' })}
    ${card(54, 174, 98, [['いきを きゅうに'], ['すいこむ']])}${card(160, 174, 94, [['しゃっくりを'], ['する']])}${card(266, 174, 98, [['しゃくりあげて'], ['なく']])}`);

  add('hw-change', '320 200', 'なまえの かわりかた。さくり（934ねんごろ）→ しゃくり（1235〜38ねんの ほん）→ しゃっくり（いま）', `
    ${bg(200, '#e4ead9')}${window1(228, 8, 74, 40)}
    ${P('M4 118H102V200H4Z', '#b98a58')}${P('M4 114H102V122H4Z', '#dcb685')}${P('M110 130H210V200H110Z', '#b98a58')}${P('M110 126H210V134H110Z', '#dcb685')}${P('M218 142H316V200H218Z', '#b98a58')}${P('M218 138H316V146H218Z', '#dcb685')}
    ${P('M12 48H94V106H12Z', '#f7e8c4')}${P('M78 48H94V106H78Z', '#e6d0a0')}${P('M6 40H100V50H6ZM6 104H100V114H6Z', '#8f5f8c')}${P('M6 46H100V50H6ZM6 110H100V114H6Z', '#6d466b')}${T(53, 85, 'さくり', 21, '', 'middle', 700)}
    ${P('M116 62H204V126H116Z', '#6b8fb0')}${P('M116 62H126V126H116Z', '#46658a')}${L('M126 64V124M116 76h10M116 94h10M116 112h10', '#efe8d8', 1.6)}${R(131, 72, 68, 42, '#fbf1d9', 2)}${T(165, 100, 'しゃくり', 15.5, '', 'middle', 700)}
    ${R(222, 64, 92, 74, '#5d6c75', 8)}${R(227, 69, 82, 60, '#fffdf4', 4)}${R(227, 69, 82, 12, BL, 4)}${T(268, 111, 'しゃっくり', 15, '', 'middle', 700)}${C(268, 133.5, 2, '#a9b9c0')}
    ${next(105, 82)}${next(210, 94)}
    ${card(53, 134, 88, [['934ねんごろ', 12.5]])}${card(160, 146, 92, [['1235〜38ねん', 12.5]])}${card(267, 158, 50, [['いま', 13.5]])}`);

  {
    const block = (x, y, w, t, c, d, z = 24) => P(`M${x} ${y}l6 -6H${x + w + 6}V${y + 34}l-6 6Z`, d) + P(`M${x} ${y}l6 -6H${x + w + 6}l-6 6Z`, WHITE, ' opacity=".45"') + R(x, y, w, 40, c, 3) + R(x + 4, y + 4, w - 8, 32, '#fbf1d9', 3) + T(x + w / 2, y + 28.5, t, t === 'しゃ' ? 20 : z, '', 'middle', 700);
    const hi = ['#e29a86', RED], lo = ['#a9c7da', BL], ye = ['#efc95f', '#c99a35'];
    add('hw-sa-sha', '320 210', '「さ」が「しゃ」に かわり、ちいさい「っ」が はいって「しゃっくり」に なった', `
      ${bg(210, '#dcb685')}${L('M0 44H320M0 90H320M0 136H320M0 182H320', '#cda06c', 2)}${P('M0 24Q160 10 320 24V196Q160 208 0 196Z', '#9fc0a8')}${P('M0 32Q160 18 320 32V188Q160 200 0 188Z', '#b4d0ba')}
      ${shadow(68, 86, 58, 5)}${block(14, 42, 38, 'さ', ...hi)}${block(62, 42, 58, 'くり', ...lo)}${arrow(160, 62, 90, 20, '#c97f3e', 9)}
      ${shadow(240, 86, 70, 5)}${block(174, 42, 54, 'しゃ', ...hi)}${block(240, 42, 58, 'くり', ...lo)}
      ${arrow(236, 118, 180, 14, '#c97f3e', 9)}
      ${shadow(160, 170, 100, 6)}${block(66, 126, 54, 'しゃ', ...hi)}${block(133, 126, 34, 'っ', ...ye)}${block(180, 126, 58, 'くり', ...lo)}
      ${tag(160, 18, '「さ」が「しゃ」に', null, null, 13)}${tag(92, 105, 'ちいさい「っ」が はいった', 149, 124, 11.5)}`);
  }

  add('hw-sob', '320 230', 'ないた あとの「ヒクッ」も、しゃっくりの「ヒック」も、むかしは おなじ「さくり」と よんだ', `
    ${bg(230, '#cfe3ea')}${cloud(160, 28, .9)}${P('M0 128Q80 108 160 122T320 116V230H0Z', '#b9cf9a')}${tree(160, 134, 1.3)}${tree(12, 138, 1)}${tree(308, 138, 1)}
    ${cry(78, 114, .62, { style: 'bob', hair: 'c', top: RED, topD: '#a84c39', mouth: SOB })}${bub(78, 28, 72, 'ヒクッ', 17)}
    ${head(242, 114, .62, { top: YE, topD: '#c99a35', mouth: 'o' })}${jump(242, 112, 38)}${burst(242, 40, .85, 'ヒック', 15)}
    ${P('M0 172H320V230H0Z', '#8fb583')}
    ${tag(78, 165, 'ないた あとの', null, null, 12.5)}${tag(242, 165, 'しゃっくりの', null, null, 12.5)}
    ${P('M114 210h8v20h-8zM198 210h8v20h-8z', '#7d5434')}${R(82, 185, 156, 34, WD, 5)}${R(86, 189, 148, 26, '#f7e8c4', 3)}${T(160, 208, 'むかしは「さくり」', 13.5, '', 'middle', 700)}
    ${arrow(76, 203, 90, 26, '#c97f3e', 9)}${arrow(244, 203, 270, 26, '#c97f3e', 9)}`);

  add('hw-latin', '320 220', 'こだいローマの ことば「シングルトゥス」も、すすりなきと しゃっくりの りょうほうの いみ', `
    ${bg(220, '#bcdcea')}${cloud(44, 84, .7)}${P('M0 150Q80 128 160 140T320 132V220H0Z', '#c9cf9a')}
    ${column(16, 14, 176)}${column(160, 70, 120)}${column(304, 14, 176)}${R(0, 0, 320, 14, '#e6dcc6')}${R(0, 11, 320, 4, '#cfc3a8')}
    ${P('M0 184H320V220H0Z', '#d3c4a0')}${P('M0 184H320V189H0Z', '#efe5cb')}
    ${P('M66 20H258L254 72H70Z', '#a99f8b')}${P('M62 16H254L250 68H66Z', '#e4dbc7')}${P('M62 16H254V21H62Z', '#f6f0e2')}${T(158, 42, 'シングルトゥス', 19, '', 'middle', 700)}${T(158, 60, 'こだいローマの ことば', 12)}
    ${arrow(84, 94, 180, 18, '#c97f3e')}${arrow(236, 91, 180, 16, '#c97f3e')}
    ${cry(84, 134, .52, { hair: 'k', style: 'bob', top: '#f3ecdd', topD: '#d3c8b2' })}
    ${head(236, 134, .52, { hair: 'c', style: 'curl', top: '#f3ecdd', topD: '#d3c8b2', mouth: 'o' })}${jump(236, 132, 33)}
    ${tag(84, 203, 'すすりなき', null, null, 13)}${tag(236, 203, 'しゃっくり', null, null, 13)}`);

  add('hw-inhale', '320 214', 'しゃっくりの「ヒック」も、しゃくりあげる「ヒクッ」も、いきを きゅうに すいこむ ときに なる', `
    ${bg(214, '#d3e6ec')}${P('M0 150Q90 130 170 142T320 136V214H0Z', '#c5d8ae')}
    ${side(56, 104, .74, { mouth: 'o', top: YE, topD: '#c99a35' })}${side(264, 104, .74, { flip: true, style: 'long', hair: 'c', eye: 'shut', mouth: 'o', top: RED, topD: '#a84c39', extra: drop(26, 14, 6) })}
    ${arrow(92, 124, 270, 48, '#4f93b8', 10)}${arrow(228, 124, 90, 48, '#4f93b8', 10)}${L('M112 108Q126 104 140 108M208 108Q194 104 180 108M112 140Q126 144 140 140M208 140Q194 144 180 140', '#8dbbd3', 3)}
    ${burst(118, 38, .86, 'ヒック', 15)}${bub(204, 36, 68, 'ヒクッ', 16, INK, 222)}
    ${tag(160, 90, 'すう いき', null, null, 13)}
    ${P('M0 182H320V214H0Z', '#8fb583')}${tag(160, 198, 'すう ときに こえが でる', null, null, 13)}`);

  add('hw-medical', '320 232', 'おいしゃさんの ことばでは、にほんでは「きつぎゃく」、えいごでは「シングルトゥス」', `
    ${room(232, 172, '#dfece8', '#c9b492')}${R(142, 66, 36, 60, WHITE, 3)}${R(145, 69, 30, 54, '#eef3f2', 2)}${P('M157 78h6v7h7v6h-7v7h-6v-7h-7v-6h7z', GR)}${L('M151 108H169M151 115H165', '#a9b9c0', 2.4)}
    ${head(80, 114, .58, { hair: 'k', top: WHITE, topD: '#dfe3e2', extra: '' })}${at(80, 114, .58, lav + C(24, 112, 7, '#8d9ca4'))}
    ${head(240, 114, .58, { hair: 'c', style: 'bob', top: WHITE, topD: '#dfe3e2' })}${at(240, 114, .58, lav + C(24, 112, 7, '#8d9ca4'))}
    ${bub(80, 32, 108, 'きつぎゃく', 17, '#b8503c')}${bub(240, 32, 130, 'シングルトゥス', 16, '#b8503c')}
    ${P('M0 172H320V232H0Z', WOOD)}${P('M0 168H320V176H0Z', '#e6cda4')}
    ${tag(80, 188, 'にほん', null, null, 13)}${tag(240, 188, 'えいご', null, null, 13)}${tag(160, 214, 'おいしゃさんの よびな', null, null, 13)}`);

  add('hw-languages', '320 240', 'ほかの くにの しゃっくり。えいご ヒカップ、フランスご オケ、ドイツご シュルックアウフ。おとを まねた ことばが おおい', `
    ${bg(240, '#cfe3ea')}${P('M107 0H213V240H107Z', '#f3dfd0')}${P('M213 0H320V240H213Z', '#dbe6d0')}
    ${P('M76 62L87 40L98 62V190H76Z', '#c9ab78')}${P('M87 40L98 62V190H90Z', '#ad8d5c')}${C(87, 76, 9, WHITE)}${L('M87 76V70M87 76H91', INK, 1.6)}
    ${P('M190 190L198 92L200 56L202 92L210 190H204Q200 166 196 190Z', '#a98a6d')}${P('M194 126H206V131H194ZM196 96H204V100H196Z', '#86694f')}
    ${P('M276 190V92L298 64L320 92V190Z', '#f6ecd6')}${P('M270 96L298 60L320 88V98L298 72L276 100Z', '#b0573f')}${L('M280 100H320M280 124H320M298 100V148M280 124L298 100', '#8a5f3c', 3)}
    ${head(46, 118, .52, { mouth: 'o', hair: 'c', top: BL })}${head(152, 118, .52, { mouth: 'o', style: 'bob', hair: 'k', top: RED, topD: '#a84c39' })}${head(256, 118, .52, { mouth: 'o', style: 'curl', top: GR, topD: '#477d63' })}
    ${bub(50, 28, 84, 'ヒカップ', 16, INK, 46)}${bub(160, 28, 62, 'オケ', 17, INK, 152)}${bub(264, 28, 102, 'シュルックアウフ', 11.6, INK, 258)}
    ${P('M0 170H320V240H0Z', '#8fb583')}${tag(50, 184, 'えいご', null, null, 13)}${tag(160, 184, 'フランスご', null, null, 13)}${tag(266, 184, 'ドイツご', null, null, 13)}
    ${burst(42, 216, .62, 'ヒック', 11.5)}${tag(190, 217, 'おとを まねた なまえが おおい', null, null, 12.5)}`);

  {
    const paper = (x, y, r, t) => `<g transform="translate(${x} ${y}) rotate(${r})">${P('M-60 -22H64V28H-60Z', '#7d5434', ' opacity=".35"')}${P('M-64 -25L-30 -27L10 -24L62 -26L64 4L61 24L20 26L-20 23L-62 25L-60 0Z', '#f3e2b8')}${P('M44 -25L62 -26L64 4L61 24L40 25Q52 0 44 -25Z', '#e0c991')}${T(-2, 8, t, 22, '#4a3a2c', 'middle', 700)}</g>`;
    add('hw-hicket', '320 214', 'えいごの むかしの つづりは ばらばら。ヒケット、ヒコット、ヒコップ、ヒクップ。どれも おとを かいた もの', `
      ${bg(214, '#a97b52')}${L('M0 34H320M0 78H320M0 122H320M0 166H320', '#946842', 2)}
      ${paper(82, 38, -4, 'ヒケット')}${paper(236, 42, 3, 'ヒコット')}${paper(80, 104, 3, 'ヒコップ')}${paper(232, 108, -3, 'ヒクップ')}
      ${burst(38, 172, .75, 'ヒック', 13)}
      ${shadow(290, 200, 24)}${P('M272 176H306L312 200Q290 208 266 200Z', '#4f6f8c')}${P('M296 176H306L312 200Q304 204 296 204Z', '#3c5670')}<ellipse cx="289" cy="176" rx="13" ry="4" fill="#2f3336"/>${L('M289 176L304 142', '#fbf1d9', 2)}${P('M300 154C294 142 302 128 314 122C316 136 312 148 300 154Z', '#fbf1d9')}${P('M300 154L314 122C316 136 312 148 300 154Z', '#dccfb4')}
      ${tag(166, 164, '1500ねんだいの えいご', null, null, 12.5)}${tag(166, 192, 'どれも おとを かいた つづり', null, null, 12)}`);
  }

  add('hw-hiccough', '320 240', 'せきの「コフ」と おなじ なかまだと おもいこんだ つづりも うまれたが、よみかたは おなじ「ヒカップ」。じしょは まちがいと かいて いる', `
    ${bg(240, '#e9dfcf')}${P('M0 176H320V240H0Z', WOOD)}${P('M0 173H320V180H0Z', '#e6cda4')}
    ${R(8, 8, 146, 34, WHITE, 6)}${T(81, 30, '〜カップと かく', 14, '', 'middle', 700)}${R(166, 8, 146, 34, WHITE, 6)}${T(239, 30, '〜コフと かく', 14, '', 'middle', 700)}
    ${head(49, 108, .56, { mouth: 'o', top: YE, topD: '#c99a35' })}${jump(49, 106, 33)}
    ${side(278, 114, .56, { flip: true, eye: 'tight', mouth: 'open', top: BL })}${L('M248 122l-10 -4M247 130h-12M248 138l-10 4', '#8a9a9e', 3)}
    ${tag(236, 60, 'せきの なかま？', null, null, 12)}${X(302, 60, 10)}
    ${card(160, 84, 134, [['よみかたは どちらも', 12.5], ['ヒカップ', 15, '#b8503c', 700]])}
    ${open(62, 156, 196, 68)}${T(110, 194, 'じしょ', 17, '', 'middle', 700)}${L('M80 208H140', '#b9a97f', 2.4)}${T(208, 187, 'おもいこみの', 13)}${T(208, 206, 'まちがい', 15, '#b8503c', 'middle', 700)}`);

  add('hw-schluck', '320 224', 'ドイツごの じしょは、しゃっくりを「おもわず ぐいっと いきを すいこむ こと」と せつめい して いる', `
    ${bg(224, '#8a6449')}${[[6, 30, RED], [30, 22, GR], [48, 34, YE], [76, 26, BL], [102, 30, PU], [134, 22, WOOD], [152, 34, GR], [190, 26, RED], [212, 30, BL], [240, 34, '#d98472'], [272, 22, YE], [292, 26, PU]].map(([x, w, c]) => R(x, 0, w - 3, 30, c, 2)).join('')}
    ${P('M0 30H320V38H0Z', '#6d4c35')}${P('M0 150H320V224H0Z', '#c79a68')}${P('M0 150H320V156H0Z', '#dcb685')}${shadow(160, 190, 150, 8)}
    ${open(22, 28, 276, 150, '#4f6f8c')}
    ${T(88, 58, 'シュルックアウフ', 14, '#b8503c', 'middle', 700)}${T(36, 86, 'おもわず ぐいっと', 12.5, '', 'start')}${T(36, 105, 'いきを すいこむ', 12.5, '', 'start')}${T(36, 124, 'こと', 12.5, '', 'start')}${L('M36 140H138M36 150H138M36 160H104', '#cdbd92', 2.6)}
    ${R(174, 40, 114, 126, '#d3e6ec', 5)}<clipPath id="f-hw-schluck-x"><rect x="174" y="40" width="114" height="126" rx="5"/></clipPath><g clip-path="url(#f-hw-schluck-x)">${side(214, 108, .6, { mouth: 'o', top: GR, topD: '#477d63' })}</g>${arrow(242, 124, 270, 30, '#4f93b8', 9)}
    ${tag(236, 54, 'ぐいっと すう')}${tag(160, 204, 'ドイツごの じしょの せつめい', null, null, 13)}`);

  add('hw-look', '320 250', 'みてみよう：ないた あとの「ヒクッ」と しゃっくりの「ヒック」の おとを おもいだして くらべる。わらわせたり おどかしたり しない', `
    ${room(250, 184, '#e4dff0', '#d8bd97')}
    ${C(70, 66, 58, WHITE)}${C(250, 66, 58, WHITE)}${C(118, 116, 7, WHITE)}${C(202, 116, 7, WHITE)}${C(127, 129, 3.500, WHITE)}${C(193, 129, 3.500, WHITE)}
    ${cry(70, 56, .5, { body: false, style: 'bob', hair: 'c', mouth: SOB })}${head(250, 56, .5, { body: false, mouth: 'o' })}${jump(250, 56, 30)}
    ${T(70, 110, 'ヒクッ', 16, '', 'middle', 700)}${T(250, 110, 'ヒック', 16, '', 'middle', 700)}${T(160, 74, '？', 34, RED, 'middle', 700)}
    ${head(160, 142, .5, { style: 'twin', hair: 'k', mouth: 'flat', top: GR, topD: '#477d63' })}
    ${P('M0 194H320V250H0Z', WOOD)}${P('M0 190H320V197H0Z', '#e6cda4')}
    ${tag(160, 211, 'どちらも すう ときに なる？', null, null, 13)}${tag(160, 236, 'おどかさない・わらわせない', null, null, 12)}`);

  // ========== とめかた ==========
  const PUFF = `<path d="M-6 27H6" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  const puffEx = '<ellipse cx="-33" cy="22" rx="15" ry="13" fill="#f3cfae"/><ellipse cx="33" cy="22" rx="15" ry="13" fill="#eec09b"/><circle cx="-33" cy="21" r="8" fill="#eda9a0" opacity=".8"/><circle cx="33" cy="21" r="8" fill="#eda9a0" opacity=".8"/>';
  const sugar = (x, y, s) => at(x, y, s, `<ellipse cx="0" cy="8" rx="38" ry="8" fill="${WHITE}"/><ellipse cx="0" cy="7" rx="28" ry="5" fill="#dfe3e2"/>` + P('M-24 6C-28 -4 -22 -12 -10 -12S6 -6 4 6Z', '#b87f45') + P('M-22 5C-25 -3 -20 -9 -11 -9S3 -5 1 5Z', '#f0d8a6') + P('M8 7Q18 -10 30 7Z', '#fffdf8') + L('M14 3h.1M19 -1h.1M23 3h.1M18 5h.1', '#c5cdd0', 2));
  add('hm-list', '320 228', 'よく しられた とめかた。いきを とめる、かみぶくろを くちに あてる、みずを いそいで のむ、グラニューとうや かわいた パンを のみこむ', `
    ${bg(228, '#dcebee')}${R(160, 0, 160, 114, '#f3e6d6')}${R(0, 114, 160, 114, '#e4ead9')}${R(160, 114, 160, 114, '#f5e6c8')}
    ${head(50, 52, .5, { eye: 'shut', mouth: PUFF, extra: puffEx })}
    ${head(210, 52, .5, { style: 'bob', hair: 'c', mouth: 'none', top: RED, topD: '#a84c39' })}${pbag(210, 78, .85)}${C(196, 80, 5.500, '#f3cfae')}${C(224, 80, 5.500, '#e6b58e')}
    ${side(44, 173, .5, { eye: 'shut', mouth: 'none', top: GR, topD: '#477d63', rot: -8 })}${glass(74, 181, .52, -66)}${limb('M50 227C64 227 74 213 76 197', '#7ab594', 11)}${C(76, 192, 6, '#f3cfae')}
    ${head(210, 168, .5, { hair: 'k', mouth: 'open', top: YE, topD: '#c99a35' })}
    ${P('M158 0H162V228H158ZM0 112H320V116H0Z', '#c4ae88')}
    ${sugar(280, 208, .85)}
    ${card(118, 38, 72, [['いきを', 13], ['とめる', 13]])}${card(278, 38, 72, [['かみ', 13], ['ぶくろ', 13]])}${card(124, 134, 64, [['みずを', 13], ['いそいで', 13]])}${card(278, 142, 72, [['さとう', 13], ['パン', 13]])}`);

  add('hm-msd', '320 236', 'これらの おおくは きかないか、すこし きくだけ。ビニールぶくろは はなに はりついて いきが できなく なるので つかわない。おどかさない', `
    ${bg(236, '#dfe9dc')}${P('M0 84H320V92H0Z', WD)}${P('M0 92H320V97H0Z', '#c3cfc0')}
    ${glass(30, 63, .8)}${pbag(68, 65, .85)}${sugar(281, 74, .85)}${card(162, 24, 140, [['おおくは きかないか', 13], ['すこし きくだけ', 13]])}
    ${P('M0 188H320V236H0Z', WOOD)}${P('M0 185H320V192H0Z', '#e6cda4')}${shadow(74, 190, 40)}
    ${P('M44 122C38 150 34 176 42 188Q74 196 108 188C116 172 110 148 104 122L96 126L88 121L80 126L72 121L64 126L54 121Z', '#f4fafb', ' opacity=".85"')}${P('M56 116V130M92 116V130', '#fff')}${L('M58 124C54 104 70 104 68 124M82 124C80 104 96 104 92 124', '#c2d9e0', 4)}${L('M54 138C50 156 52 168 48 178M96 134C98 152 102 162 98 180M74 136C72 146 78 156 74 166', '#c2d9e0', 2.5)}
    ${X(116, 120, 13)}
    ${side(182, 150, .42, { eye: 'open', mouth: 'open', top: PU, topD: '#6f629f' })}${limb('M194 182L208 168M176 184L160 166', '#a59ad0', 8)}${C(210, 165, 5.500, '#f3cfae')}${C(158, 163, 5.500, '#f3cfae')}
    ${head(278, 150, .42, { hair: 'c', style: 'twin', mouth: 'wave', top: YE, topD: '#c99a35' })}${burst(228, 122, .62, 'わっ', 13)}${X(180, 110, 13)}
    ${P('M126 192H320V236H126Z', WOOD)}
    ${tag(74, 212, 'ビニールぶくろ', null, null, 13)}${tag(234, 212, 'おどかさない', null, null, 13)}`);

  add('hm-plato', '320 218', '2000ねん いじょう まえの プラトンの ほんでも、すすめられたのは いきを とめる、みずで うがい、くしゃみ だった', `
    ${bg(218, '#bcdcea')}${P('M0 130Q70 112 160 124T320 116V218H0Z', '#c9cf9a')}${R(0, 0, 320, 12, '#e6dcc6')}${column(34, 12, 174)}${column(286, 12, 174)}
    ${P('M0 182H320V218H0Z', '#d3c4a0')}${P('M0 182H320V187H0Z', '#efe5cb')}${shadow(160, 186, 140, 6)}
    ${R(20, 44, 280, 124, '#f7e8c4')}${P('M20 44H36V168H20ZM284 44H300V168H284Z', '#e0c991')}${R(10, 36, 12, 140, WD, 4)}${R(298, 36, 12, 140, WD, 4)}${R(17, 36, 5, 140, '#7d5434', 2)}${R(305, 36, 5, 140, '#7d5434', 2)}
    ${C(76, 94, 38, '#e3b98c')}${C(160, 94, 38, '#c9d8c2')}${C(244, 94, 38, '#c4d7e2')}
    ${head(76, 92, .44, { body: false, hair: 'k', style: 'curl', eye: 'shut', mouth: PUFF, extra: puffEx })}
    <g transform="rotate(-42 160 96)">${side(160, 96, .44, { body: false, style: 'short', hair: 'c', mouth: 'open' })}</g>${C(178, 89, 2.4, BL)}${C(182, 82, 1.8, BL)}${C(174, 80, 2, BL)}${P('M178 112H194Q194 126 186 126T178 112Z', '#b0573f')}${P('M179 112H193V115H179Z', '#6fb0d2')}
    ${side(236, 94, .44, { body: false, hair: 'k', style: 'short', eye: 'tight', mouth: 'open' })}${L('M259 101l10 -4M260 107h12M259 113l10 4', '#4f93b8', 3)}
    ${T(75, 152, 'いきを とめる', 11.5)}${T(160, 152, 'みずで うがい', 11.5)}${T(244, 152, 'くしゃみ', 11.5)}
    ${tag(160, 25, '2000ねん いじょう まえ', null, null, 12.5)}${tag(160, 201, 'プラトンの ほん', null, null, 13)}`);

  add('hm-natural', '320 210', 'ほとんどの しゃっくりは なにも しなくても すうふんで とまる。だから ためした あとに とまっても、ほうほうが きいたとは いえない', `
    ${bg(210, '#cfe3ea')}${cloud(60, 26, .8)}${cloud(268, 24, .7)}${P('M0 104Q90 88 170 100T320 94V210H0Z', '#b9cf9a')}${tree(128, 116, .9)}
    ${clk(170, 40, 30, 1.05, 3.6)}
    ${head(49, 100, .56, { top: YE, topD: '#c99a35', mouth: 'o' })}${jump(49, 98, 33)}${head(276, 100, .56, { top: YE, topD: '#c99a35' })}
    ${P('M0 150H320V210H0Z', '#8fb583')}${P('M0 156H320V170H0Z', '#e6d6ae')}
    ${[100, 126, 152, 178, 204].map(x => burst(x, 135, .32, '')).join('')}
    ${L('M232 162V116', '#7d5434', 4)}${P('M233 114L218 120L233 128Z', GR)}
    ${tag(276, 163, 'とまる', null, null, 13.5)}${tag(134, 190, 'なにも しなくても すうふんで', null, null, 13)}`);

  add('hm-control', '320 224', 'ためす くみと、ためさない くみを くらべる。この くらべる くみを「たいしょうぐん」と いう', `
    ${bg(224, '#dcebee')}${P('M160 0H320V224H160Z', '#f6e3dc')}${P('M0 134H160V224H0Z', '#b4cddb')}${P('M160 134H320V224H160Z', '#dfb9ae')}${R(158, 0, 4, 188, WHITE)}
    ${[[34, {}], [80, { long: true, hair: '#7c5238' }], [126, { hair: '#3f3834' }]].map(([x, o]) => shadow(x, 152, 18) + person(x, 152, 1.75, { ...o, top: BL, bottom: '#5a5f70', mouth: 'M-1 -27H1', arm: `<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L9 -15" stroke="${BL}" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>` }) + glass(x + 17, 124, .4) + C(x + 16, 127, 3, '#f3cfae')).join('')}
    ${[[194, {}], [240, { long: true, hair: '#7c5238' }], [286, { hair: '#3f3834' }]].map(([x, o]) => shadow(x, 152, 18) + person(x, 152, 1.75, { ...o, top: '#d9919c', bottom: '#5a5f70', mouth: 'M-1 -27H1' })).join('')}
    ${tag(80, 24, 'ためす くみ', null, null, 13.5)}${tag(240, 24, 'ためさない くみ', null, null, 13.5)}${tag(240, 172, 'たいしょうぐん', null, null, 13.5)}
    ${clk(40, 194, 20, .5, 2.2)}${tag(178, 204, 'とまる はやさを くらべる', null, null, 13)}`);

  add('hm-tool', '320 280', 'しらべた どうぐ。べんの ついた かたい くだで、コップの みずを つよく すいあげてから のみこむ。おうかくまくが ちぢみ、すぐあとに のどの ふたが しまる', `
    ${bg(280, '#dcebee')}${cut(154, 66, .62, { tube: false, tongue: 'M54 48C46 40 20 34 5 38C-5 43 -11 53 -11 66C0 75 30 75 46 68C54 62 58 54 54 48Z', mouth: '<path d="M56 31L78 27V45L56 47Z" fill="#a85f58"/>' })}
    <g transform="translate(50 0)">${TORSO}</g>
    ${P('M154 112Q142 98 134 107Q136 114 154 115Z', '#c9634e')}<circle cx="146" cy="110" r="15" fill="none" stroke="#c9634e" stroke-width="3"/>
    ${P('M246 196H320V280H246Z', WOOD)}${P('M242 192H320V200H242Z', '#e6cda4')}
    ${glass(281, 166, 1)}${tool(194, 89, 279, 180)}${arrow(222, 96, 317, 26, '#4f93b8', 8)}
    ${card(254, 16, 112, [['つよく すう', 13.5], ['→ のみこむ', 13.5]])}
    ${tag(292, 126, 'べん', 273, 174, 12.5)}
    ${tag2(52, 122, 'のどの ふたが', 'しまる', [[139, 107]])}${tag2(58, 256, 'おうかくまくが', 'ちぢむ', [[122, 231]])}`);

  {
    const k = .28, X0 = 58;
    const row = (y, n, t, c, d, ic, ghost = '') => T(X0, y, t, 12.5, '', 'start') + ghost + R(X0, y + 6, f1(n * k), 20, c, 3) + R(X0, y + 19, f1(n * k), 7, d, 3) + ic;
    const nn = (y, x, s) => T(x, y + 21, s, 14, '', 'start', 700);
    add('hm-study', '320 240', 'ちょうさの ようす。どうぐが ほしいと もうしこんだ ひと 674にん、どういした ひと 290にん、つかえた かいとう 249にん。ふつうの とめかたより きいたと こたえた ひとは 203にんの うち 183にん', `
      ${bg(240, '#c79a68')}${L('M0 60H320M0 120H320M0 180H320', '#b98a58', 2)}${R(8, 10, 306, 222, '#8a5f3c', 8)}${R(12, 12, 300, 216, '#fbf1d9', 5)}${R(126, 3, 68, 14, '#8d9ca4', 5)}${R(126, 3, 68, 5, '#b7c3c8', 3)}
      ${row(38, 674, 'もうしこみ', '#a9cfdf', '#8fbacb', P('M20 42H50V62H20Z', WHITE) + P('M20 42H50L35 54Z', '#dcd4cc') + L('M20 42L35 54L50 42', '#b0a596', 1.6))}${nn(38, 253, '674にん')}
      ${row(84, 290, 'どうい', '#7fb2cf', '#6a98bd', R(22, 86, 24, 28, WHITE, 2) + L('M26 93H42M26 99H42', '#b0a596', 2) + L('M27 107L31 111L40 103', GR, 3))}${nn(84, 146, '290にん')}
      ${row(130, 249, 'かいとう', '#5f8fb5', '#4f7b9e', R(22, 132, 24, 28, WHITE, 2) + C(28, 139, 2.4, RED) + C(28, 147, 2.4, RED) + C(28, 155, 2.4, RED) + L('M33 139H42M33 147H42M33 155H42', '#b0a596', 2))}${nn(130, 134, '249にん')}
      ${row(176, 183, 'きいたと こたえた', '#4fa07c', '#2e8a63', mini(34, 188, .72, { m: 's', top: YE }), R(X0, 182, f1(203 * k), 20, '#c9d6c4', 3))}${nn(176, 122, '183にん')}
      ${T(166, 221, '183にんは 203にんの うち', 12.5)}
      ${glass(270, 150, .95)}${tool(256, 90, 268, 160, .9)}${shadow(270, 176, 24, 4)}`);
  }
})();
