// 記事の中の図：からだ その43（しゃっくりの とめかた・きろく、げっぷの きほん）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const SK = ['#f3cfae', '#e6b58e', '#fbe3cb'], HAIR = { b: ['#5a4334', '#7d604c'], k: ['#3f3834', '#6a5f58'], c: ['#7c5238', '#a3745a'], g: ['#b9b6ae', '#d8d5cd'] };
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
  const worry = `<path d="M-27 -9L-13 -14M27 -9L13 -14" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  const clk = (x, y, r, h, m) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4f7b9e"/><path d="M${x} ${y - r}A${r} ${r} 0 0 1 ${x} ${y + r}Z" fill="#3f6586"/><circle cx="${x}" cy="${y}" r="${f1(r * .84)}" fill="${WHITE}"/>${[...Array(12)].map((_, i) => { const a = i * Math.PI / 6, k = i % 3 ? .74 : .7; return `<path d="M${f1(x + r * k * Math.sin(a))} ${f1(y - r * k * Math.cos(a))}L${f1(x + r * .78 * Math.sin(a))} ${f1(y - r * .78 * Math.cos(a))}" stroke="${i % 3 ? '#a9a79e' : INK}" stroke-width="${i % 3 ? 2 : 3}" stroke-linecap="round"/>`; }).join('')}<path d="M${x} ${y}L${f1(x + r * .4 * Math.sin(h))} ${f1(y - r * .4 * Math.cos(h))}" stroke="${INK}" stroke-width="${f1(r * .13)}" stroke-linecap="round"/><path d="M${x} ${y}L${f1(x + r * .62 * Math.sin(m))} ${f1(y - r * .62 * Math.cos(m))}" stroke="${INK}" stroke-width="${f1(r * .08)}" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="${f1(r * .1)}" fill="#c9634e"/>`;
  // ---------- このファイルの部品 ----------
  // 2行の字の名札
  const tag2 = (cx, cy, a, b, tx, ty, size = 12) => { const w = Math.max(...[a, b].map(t => [...t].reduce((n, c) => n + (c === ' ' ? .35 : 1), 0))) * size + 16; return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${INK}" stroke-width="1.3"/><circle cx="${tx}" cy="${ty}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`}<rect x="${f1(cx - w / 2)}" y="${cy - 19}" width="${f1(w)}" height="38" rx="13" fill="${WHITE}"/>${T(cx, cy - 3, a, size)}${T(cx, cy + 13, b, size)}</g>`; };
  // ヒックの ほし
  const hic = (x, y, s, t = 'ヒック') => `<g transform="translate(${x} ${y}) scale(${s}) translate(-237 -58)"><path d="M206 30L218 40L232 26L238 40L258 30L258 46L280 48L266 60L276 76L254 74L244 90L232 76L212 84L214 68L194 62L210 50Z" fill="#e5b844"/><path d="M258 30L258 46L280 48L266 60L276 76L254 74L244 90L232 76C252 66 260 50 258 30Z" fill="#d1a230"/></g>${t ? T(x, y + 5.5 * s, t, f1(Math.max(12, 16 * s)), '', 'middle', 700) : ''}`;
  // くうきの つぶ
  const airs = (a, c = '#a9d3e6') => a.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${WHITE}" stroke-width="1.5"/>`).join('');
  // い。原点は いりぐち。体の正面から見た形（出口は むかって左した）
  const stom = (x, y, s, o = {}) => { const { open = false, food = '#c98a5c', bits = '#e5b844', gate = true, sx = s } = o; return `<g transform="translate(${x} ${y}) scale(${sx} ${s})"><path d="M-6 0C-2 -6 8 -6 14 -2C34 -10 54 4 54 30C54 58 32 80 4 78C-10 77 -20 72 -22 64C-20 56 -12 58 -6 52C2 42 0 18 -6 0Z" fill="#e39a96"/><path d="M28 -4C46 -4 54 12 54 30C54 58 32 80 4 78C38 66 50 32 28 -4Z" fill="#cf827f"/><path d="M0 28H46C46 54 28 72 4 70C-8 69 -14 66 -14 63C2 60 6 46 0 28Z" fill="${food}"/><path d="M-2 2C4 0 10 2 14 6C30 -2 46 10 46 30H1C2 20 1 12 -2 2Z" fill="#dff0f6"/>${bits ? `<path d="M10 42h.1M26 48h.1M14 58h.1M34 38h.1" stroke="${bits}" stroke-width="7" stroke-linecap="round"/>` : ''}${gate ? `<path d="${open ? 'M-10 -3L-17 -6M9 -6L15 -10' : 'M-10 -4L10 -6'}" stroke="#c9634e" stroke-width="6" stroke-linecap="round"/>` : ''}</g>`; };
  // しょくどう
  const pipe = (d, w = 11) => limb(d, '#d98f8b', w + 5) + limb(d, '#f9dcd8', w);
  // 正面の からだ（ふく）。原点は くびの ねもと
  const trunk = (x, y, s, c, d) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-13 -16H13V8H-13Z" fill="${SK[1]}"/><path d="M-66 150C-72 70 -66 14 -36 5Q-22 1 -14 0Q0 8 14 0Q22 1 36 5C66 14 72 70 66 150Z" fill="${c}"/><path d="M36 5C66 14 72 70 66 150H46C52 90 54 40 36 5Z" fill="${d}"/></g>`;
  const wood = (y, h, c = '#c99f6d', l = '#e0bd8e') => `<path d="M0 ${y}H320V${h}H0Z" fill="${c}"/><path d="M0 ${y}H320V${y + 7}H0Z" fill="${l}"/>`;
  const win = (x, y, w, h, sky, inn = '') => `<rect x="${x - 5}" y="${y - 5}" width="${w + 10}" height="${h + 10}" rx="3" fill="${WHITE}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${sky}"/>${inn}<path d="M${x + w / 2} ${y}V${y + h}" stroke="${WHITE}" stroke-width="4"/>`;
  const glass = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20 -60H20L15 0H-15Z" fill="#e6f2f0"/><path d="M-18.500 -44H18.500L14.500 -3H-14.500Z" fill="#8fcf9e"/><path d="M9 -44H18.500L14.500 -3H8Z" fill="#6fb482"/><ellipse cy="-44" rx="18.500" ry="3" fill="#c4e8c9"/>${[[-8, -12, 3], [2, -20, 2.5], [-6, -30, 3], [8, -34, 2.5], [6, -10, 2], [-1, -40, 2]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#e3f5e8" stroke="${WHITE}"/>`).join('')}</g>`;
  const say = (x, y, rx, ry, t, tx, ty, size = 16, c = '#c9634e') => `<path d="M${x - 9} ${y}L${tx} ${ty}L${x + 9} ${y}Z" fill="${WHITE}"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${WHITE}"/>${T(x, y + size * .36, t, size, c, 'middle', 700)}`;
  const JP = 'stroke="#c9634e" stroke-width="3.5" fill="none" stroke-linecap="round"/>';

  // ---------- しゃっくりの とめかた ----------
  add('hm-limits', '320 220', 'ろんぶんは「ほぼ 92パーセントで とまった」と かくが、こたえは じぶんで つけた 5だんかい、くらべる くみも ない。とっきょは けんきゅうしゃが もつ。だから この かずだけで きくとは いえない', `${bg(220, '#c99f6d')}<path d="M0 52H320M0 118H320M0 182H320" stroke="#b98d5b" stroke-width="2"/>
    <g transform="rotate(-5 66 100)"><rect x="17" y="27" width="104" height="142" fill="#9c7447" opacity=".45"/><rect x="13" y="22" width="104" height="142" fill="${WHITE}"/><path d="M25 38H86M25 46H70" stroke="#a9a79e" stroke-width="4"/><path d="M25 122H104M25 131H104M25 140H104M25 149H76" stroke="#d6d2c6" stroke-width="3.5"/></g>
    <circle cx="64" cy="87" r="39" fill="#dcecf1" stroke="#4f7b9e" stroke-width="6"/><path d="M36 74A32 32 0 0 1 60 56" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M93 117L118 144" stroke="#3f6586" stroke-width="12" stroke-linecap="round"/>${T(64, 78, 'ほぼ', 13)}${T(65, 103, '92%？', 21, '#c9634e', 'middle', 700)}
    ${[16, 72, 128].map((y, i) => `<path d="M136 ${y + 4}H312V${y + 52}H136Z" fill="#9c7447" opacity=".45"/><rect x="134" y="${y}" width="176" height="50" fill="${['#f6e3a8', '#cfe3ea', '#f3d3cb'][i]}"/>`).join('')}
    ${[0, 1, 2, 3, 4].map(i => `<circle cx="${147 + i * 12}" cy="41" r="4.800" fill="${i < 4 ? '#e09d62' : WHITE}"/>`).join('')}<path d="M183 36L196 23L200 27L187 40L181 42Z" fill="#5f9f7f"/>
    ${person(152, 118, .85)}<rect x="172" y="82" width="26" height="34" rx="5" fill="none" stroke="#7f9fb5" stroke-width="2" stroke-dasharray="4 3"/>${T(185, 105, '？', 16, '#4f7b9e')}
    <rect x="144" y="135" width="46" height="34" fill="${WHITE}"/><path d="M150 143H184M150 150H176" stroke="#a9a79e" stroke-width="3"/><path d="M175 160l-3 14l6 -3l6 3l-3 -14z" fill="#a84a3a"/><circle cx="178" cy="159" r="7" fill="#c9634e"/>
    ${T(208, 37, 'じぶんで つけた', 12.5, '', 'start')}${T(208, 54, '5だんかい', 12.5, '', 'start')}${T(208, 93, 'くらべる くみが', 12.5, '', 'start')}${T(208, 110, 'ない', 12.5, '', 'start')}${T(208, 149, 'とっきょは', 12.5, '', 'start')}${T(208, 166, 'けんきゅうしゃ', 12.5, '', 'start')}
    ${tag(160, 201, 'この かずだけで きくとは いえない', undefined, undefined, 13)}`);

  add('hm-look', '320 220', 'みてみよう：かぞくが しゃっくりを したら、なんぷんで とまったかを なんかいか きろくする。おどかさない、ふくろは かぶせない', `${bg(220, '#dfe9db')}
    ${head(66, 108, .72, { hair: 'c', style: 'bob', mouth: 'o', top: '#e09d62', topD: '#c97f3e' })}<path d="M20 92l-9 -4M20 106h-10M112 92l9 -4M112 106h10" ${JP}${hic(56, 31, .72)}
    ${clk(133, 44, 26, 5.2, 0.7)}
    ${wood(170, 220)}
    <g transform="rotate(3 240 100)"><rect x="172" y="28" width="134" height="136" rx="4" fill="#8a9a80" opacity=".5"/><rect x="168" y="22" width="134" height="138" rx="4" fill="#4f7b9e"/><rect x="174" y="28" width="122" height="126" fill="${WHITE}"/><path d="M182 68H288M182 100H288" stroke="#cfdde2" stroke-width="2"/>${[40, 60, 80, 100, 120, 140].map(y => `<path d="M164 ${y}h9" stroke="#8c979b" stroke-width="3" stroke-linecap="round"/>`).join('')}
      ${[1, 2, 3].map(i => T(184, 26 + i * 32, i + 'かいめ', 13.5, '', 'start') + `<path d="M234 ${27 + i * 32}h28" stroke="${INK}" stroke-width="1.6"/>` + T(278, 26 + i * 32, 'ふん', 13)).join('')}</g>
    <path d="M196 146L262 149V159L196 156L184 150Z" fill="#e5b844"/><path d="M262 149L272 149.500V159.500L262 159Z" fill="#c9634e"/><path d="M196 146V156L184 150Z" fill="#f0dba6"/>
    <g transform="translate(34 196)"><path d="M-14 -14L-10 -17L-5 -14L0 -17L5 -14L10 -17L14 -14L12 15H-12Z" fill="#e8d2a6"/><path d="M6 -14L10 -17L14 -14L12 15H5Z" fill="#d0b27c"/><path d="M-15 -13L15 13M15 -13L-15 13" stroke="#c9634e" stroke-width="4" stroke-linecap="round"/></g>
    ${tag(186, 197, 'おどかさない・ふくろは だめ', undefined, undefined, 13)}`);

  // ---------- しゃっくりの きろく ----------
  const hat = '<path d="M-78 -26C-50 -42 50 -42 78 -26C56 -16 -56 -16 -78 -26Z" fill="#e6c98a"/><path d="M-40 -32C-42 -70 -30 -80 0 -80S42 -70 40 -32Q0 -42 -40 -32Z" fill="#f0dba6"/><path d="M22 -76C36 -70 42 -60 40 -32Q32 -35 22 -36Z" fill="#d6b56e"/><path d="M-41 -40Q0 -50 41 -40V-31Q0 -42 -41 -31Z" fill="#8a5b38"/>';
  add('hr-hog', '320 230', '1922ねん 6がつ 13にち、ネブラスカしゅうの のうじょうで、ぶたの おもさを はかろうと もちあげて ころんだ ときから、しゃっくりが はじまった', `${bg(230, '#cfe3ea')}${cloud(196, 56, .7)}<path d="M0 92Q90 74 190 88T320 82V230H0Z" fill="#b9cf9a"/><path d="M0 136Q160 122 320 134V230H0Z" fill="#d9c27c"/>
    <path d="M242 96V62L278 40L314 62V96Z" fill="#c9634e"/><path d="M278 40L314 62V96H278Z" fill="#a84a3a"/><path d="M236 66L278 38L320 66L317 71L278 46L240 71Z" fill="${WHITE}"/><path d="M266 72H290V96H266Z" fill="#7a3a30"/>
    <path d="M0 116H232M0 128H232" stroke="#a87c4f" stroke-width="4"/><path d="M20 108V136M70 108V136M120 108V136M170 108V136M220 108V136" stroke="#8a6449" stroke-width="6"/>
    ${shadow(96, 194, 86, 8)}${shadow(246, 190, 54, 7)}
    <path d="M56 138C40 146 34 164 32 184" stroke="#4f7b9e" stroke-width="15" fill="none" stroke-linecap="round"/><circle cx="31" cy="188" r="8" fill="${SK[1]}"/>
    <path d="M44 146C48 128 82 126 92 142L104 192H64C52 184 42 166 44 146Z" fill="#6a98bd"/><path d="M58 160L96 154L106 194H68Z" fill="#46658a"/><path d="M62 134L70 164M84 132L90 160" stroke="#46658a" stroke-width="7"/>
    ${limb('M84 184L128 160L160 180', '#3a5678', 21)}${limb('M80 186L136 186', '#46658a', 22)}<path d="M150 170L166 162Q176 166 172 176L156 190Z" fill="#6e4a33"/><path d="M138 175H150V164Q160 162 162 170V197H138Z" fill="#8a5b38"/>
    ${limb('M86 144C98 138 108 132 114 122', '#6a98bd', 14)}<circle cx="116" cy="118" r="8" fill="${SK[0]}"/>
    ${side(66, 98, .6, { body: false, rot: -14, mouth: 'open', eye: 'tight' })}<g transform="translate(46 40) rotate(-20) scale(.5) translate(0 30)">${hat}</g>
    <g transform="translate(246 152)"><path d="M-24 14L-28 36M-8 18L-10 36" stroke="#cf8f96" stroke-width="11" stroke-linecap="round"/><path d="M14 18L16 36M28 14L34 34" stroke="#cf8f96" stroke-width="11" stroke-linecap="round"/><path d="M-42 -6q-12 -2 -10 -10q6 -6 8 2t-10 4" stroke="#d48f99" stroke-width="3" fill="none"/><path d="M-44 0C-44 -24 -18 -30 6 -28C34 -28 46 -14 46 0C46 18 26 26 0 26S-44 20 -44 0Z" fill="#eab0b6"/><path d="M-43 6C-36 18 20 20 45 4C42 20 22 26 0 26C-24 26 -42 20 -43 6Z" fill="#d48f99"/><circle cx="42" cy="-14" r="19" fill="#eab0b6"/><path d="M28 -28L26 -44L42 -33ZM44 -34L56 -44L58 -28Z" fill="#d48f99"/><ellipse cx="58" cy="-10" rx="9" ry="8" fill="#d98f9a"/><circle cx="56" cy="-10" r="1.600" fill="#8e5560"/><circle cx="61" cy="-10" r="1.600" fill="#8e5560"/><circle cx="45" cy="-20" r="2.600" fill="${INK}"/></g>
    ${hic(140, 74, .85)}
    <rect x="204" y="8" width="104" height="24" rx="12" fill="${WHITE}"/>${T(256, 25, '1922ねん', 15, '#c9634e', 'middle', 700)}${tag(145, 20, '6がつ 13にち')}${tag(160, 214, 'ぶたを もちあげて ころんだ', undefined, undefined, 12.5)}`);

  add('hr-rate', '320 220', '1ぷんに 20かいなら 3びょうに 1かい、40かいなら 1.5びょうに 1かい。ひるも よるも つづいた', `${bg(220, '#f3e6d6')}<path d="M0 60H320V220H0Z" fill="#e9d6bd"/>
    ${win(12, 11, 60, 38, '#bfe0ec', `${sun(30, 26, 8)}<path d="M12 49V42Q42 34 72 42V49Z" fill="#a9c98a"/>`)}${win(248, 11, 60, 38, '#3f5478', `<path d="M298 17A9 9 0 1 0 305 31A8 8 0 0 1 298 17Z" fill="#f2df9a"/><path d="M256 20h.1M268 32h.1M260 38h.1" stroke="${WHITE}" stroke-width="2.5" stroke-linecap="round"/><path d="M248 49V44Q278 38 308 44V49Z" fill="#33506a"/>`)}${tag(160, 30, 'ひるも よるも つづいた', undefined, undefined, 12.5)}
    ${[[68, 20, 60, 5, '3びょうに 1かい'], [144, 40, 30, 9, '1.5びょうに 1かい']].map(([y, n, d, k, t]) => `<rect x="10" y="${y + 3}" width="300" height="68" rx="9" fill="#c9ab84"/><rect x="10" y="${y}" width="300" height="68" rx="9" fill="${WHITE}"/>${T(22, y + 21, `1ぷんに ${n}かい`, 14.5, '#c9634e', 'start', 700)}${T(298, y + 21, t, 13, '', 'end')}<path d="M28 ${y + 58}H292" stroke="#9aa5a9" stroke-width="2"/>${[...Array(13)].map((_, i) => `<path d="M${40 + i * 20} ${y + 54}v8" stroke="#9aa5a9" stroke-width="1.6"/>`).join('')}${[...Array(k)].map((_, i) => hic(40 + i * d, y + 42, .34, '')).join('')}`).join('')}`);

  add('hr-count', '320 220', 'いっしょうの しゃっくりの かず。ギネスの きじは 4おく2000まんかいより おおい、スミソニアンしは およそ 4おく3000まんかい と みつもる', `${bg(220, '#cfdcd2')}<path d="M0 0H320V20H0Z" fill="#a87c4f"/><path d="M0 20H320V26H0Z" fill="#8a6449"/>${wood(158, 220)}
    ${shadow(84, 180, 74, 8)}${shadow(240, 180, 72, 8)}
    <path d="M18 40H144Q152 40 152 48V178H18Z" fill="#2f6a50"/><path d="M26 34H140Q146 34 146 40V170H26Z" fill="${WHITE}"/><path d="M14 38Q14 32 22 32H136V172H14Z" fill="#5f9f7f"/><path d="M14 38Q14 32 22 32H28V172H14Z" fill="#3f7d62"/><rect x="33" y="64" width="99" height="82" rx="4" fill="${WHITE}"/>
    ${T(82, 54, 'ギネスの きじ', 13, '#fff')}${T(83, 91, '4おく', 23, '#c9634e', 'middle', 700)}${T(83, 113, '2000まんかい', 13, '', 'middle', 700)}${T(83, 135, 'より おおい', 13)}
    <path d="M182 38L310 34L314 176L186 178Z" fill="#dcd6c8"/><path d="M178 34L306 30L310 172L182 174Z" fill="#6a98bd"/><path d="M178 34L186 34L190 174L182 174Z" fill="#4f7b9e"/><path d="M196 66L298 63L300 146L198 148Z" fill="${WHITE}"/>
    ${T(246, 53, 'スミソニアンし', 13, '#fff')}${T(248, 85, 'およそ', 12.5)}${T(248, 110, '4おく', 23, '#c9634e', 'middle', 700)}${T(248, 133, '3000まんかい', 13.5, '', 'middle', 700)}
    ${tag(160, 201, 'しりょうで すこし ちがう', undefined, undefined, 13)}`);

  add('hr-stop', '320 220', '1990ねん 2がつの ある あさ、しゃっくりは やっと とまった。りゆうは わからない', `${bg(220, '#f3e6d6')}<path d="M0 0H320V220H0Z" fill="#f2d9b8" opacity=".5"/>
    ${win(20, 42, 96, 84, '#f6d9a6', `<circle cx="50" cy="88" r="28" fill="#f7e2a0"/><circle cx="50" cy="88" r="17" fill="#f2c04f"/><path d="M20 126V96Q50 86 116 98V126Z" fill="#eef4f5"/><path d="M20 126V112Q70 100 116 114V126Z" fill="#d7e5ea"/><path d="M98 100V74M98 84l8 -7M98 90l-8 -8" stroke="#8a6f5a" stroke-width="3" stroke-linecap="round"/>`)}
    <path d="M22 134L120 134L176 220H60Z" fill="#f7e2a0" opacity=".45"/>
    <rect x="124" y="112" width="104" height="90" rx="10" fill="#a87c4f"/><rect x="132" y="122" width="88" height="60" rx="16" fill="${WHITE}"/><path d="M196 122H204Q220 122 220 138V180H200Z" fill="#dcd6c8"/>
    ${head(176, 108, .66, { hair: 'g', mouth: 'smile', top: '#8fb8a4', topD: '#6d9a85', extra: `<path d="M-30 -14Q-20 -20 -11 -15M30 -14Q20 -20 11 -15" stroke="#b9b6ae" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-36 30l6 3M36 30l-6 3" stroke="#dca07c" stroke-width="2.500" stroke-linecap="round"/>` })}
    <path d="M96 220C98 186 120 176 176 178S256 186 258 220Z" fill="#6a98bd"/><path d="M206 179C240 182 256 190 258 220H226C228 200 220 188 206 179Z" fill="#4f7b9e"/><path d="M104 192Q176 176 250 192L246 184Q176 170 110 184Z" fill="${WHITE}"/>
    <g opacity=".75">${hic(276, 96, .8, '')}</g>${T(276, 101, 'ヒック', 13, '', 'middle', 700)}<path d="M252 72L300 120M300 72L252 120" stroke="#c9634e" stroke-width="5" stroke-linecap="round" opacity=".85"/>
    ${tag(114, 18, '1990ねん 2がつの ある あさ', undefined, undefined, 12.5)}${tag(276, 144, 'とまった', undefined, undefined, 13)}${tag(262, 206, 'りゆうは ふめい')}`);

  const kidc = [['#c9634e', 'k'], ['#e5b844', 'b'], ['#5f9f7f', 'c'], ['#e3aab2', 'b'], ['#8f83bf', 'k'], ['#e09d62', 'c'], ['#6a98bd', 'b'], ['#f0dba6', 'c']];
  add('hr-life', '320 250', 'しゃっくりが つづくあいだも、2かい けっこんし、8にんの こどもを そだてた。オマハへ 4かい ちりょうに いったが、いえに かえると もどった。いちばん ながく とまったのは 50じかん', `${bg(250, '#cfe3ea')}${cloud(250, 30, .8)}<path d="M0 96Q160 80 320 96V250H0Z" fill="#b9cf9a"/>
    <path d="M18 128V66H142V128Z" fill="#f0e2c4"/><path d="M110 66H142V128H110Z" fill="#dcc9a2"/><path d="M8 70L34 36H126L152 70Z" fill="#a84a3a"/><path d="M28 78h20v20h-20zM112 78h20v20h-20z" fill="#7fa9bd"/><path d="M68 82H92V128H68Z" fill="#8a5b38"/>
    <path d="M0 146Q160 136 320 146V176H0Z" fill="#a9c284"/>
    ${person(36, 158, 1.45, { top: '#6a98bd', bottom: '#46658a', mouth: 'M-.8 -26.500a.8 1 0 1 0 1.600 0a.8 1 0 1 0 -1.600 0' })}<g transform="translate(36 158) scale(1.45)"><path d="M-14 -36.500Q0 -41 14 -36.500Q0 -33.500 -14 -36.500Z" fill="#e6c98a"/><path d="M-7.500 -37.500C-8 -44 -6 -46 0 -46S8 -44 7.500 -37.500Q0 -39.500 -7.500 -37.500Z" fill="#f0dba6"/></g>
    ${kidc.map(([c, h], i) => person(80 + i * 26, 160 + (i % 2) * 4, [1.02, .96, .92, .86, .8, .74, .68, .6][i], { top: c, hair: HAIR[h][0], long: i % 2 === 1, bottom: i % 2 ? '#8a7a69' : '#4f6f8c' })).join('')}
    ${hic(54, 84, .5, '')}${T(54, 88, 'ヒック', 12, '', 'middle', 700)}
    <path d="M0 176H320V250H0Z" fill="#8c979b"/><path d="M0 176H320V180H0Z" fill="#d8d0b4"/>
    <path d="M268 176V154H282V176ZM284 176V142H300V176ZM302 176V158H316V176Z" fill="#c4b594"/><path d="M288 148h3v4h-3zM293 148h3v4h-3zM288 158h3v4h-3zM293 158h3v4h-3z" fill="#f7efd8"/>
    <g transform="translate(34 206)"><path d="M-24 2V-6H-12L-6 -18H12L15 -6L25 -4V2Z" fill="#3f6586"/><path d="M-8 -7L-4 -15H2V-7ZM5 -7V-15H10L12 -7Z" fill="#dcebee"/><circle cx="-14" cy="3" r="6.500" fill="#3a3833"/><circle cx="15" cy="3" r="6.500" fill="#3a3833"/><circle cx="-14" cy="3" r="2.500" fill="#cfd4d2"/><circle cx="15" cy="3" r="2.500" fill="#cfd4d2"/></g>
    ${tag(228, 76, 'けっこん 2かい')}${tag(228, 104, 'こどもは 8にん')}${tag(190, 201, 'オマハへ 4かい → いえで もどる', undefined, undefined, 12)}${tag(160, 232, 'いちばん ながい やすみは 50じかん', undefined, undefined, 12)}`);

  add('hr-theory', '320 250', 'みた いしゃの ひとりは、ころんだ ときに、しゃっくりを おさえる はたらきの のうの ちいさな ぶぶんが こわれたのでは ないかと かんがえた。たしかめられた こたえでは ない', `${room(250, 222, '#d8e6e2', '#c9ab84')}
    <circle cx="206" cy="166" r="7" fill="${WHITE}"/><circle cx="222" cy="178" r="4.500" fill="${WHITE}"/><rect x="10" y="10" width="190" height="208" rx="40" fill="${WHITE}"/>
    <g transform="translate(98 112) scale(.86)"><path d="M-72 118C-66 96 -58 70 -66 40C-94 22 -102 -12 -92 -44C-82 -84 -44 -100 -4 -98C38 -96 62 -72 64 -40C64 -30 62 -23 66 -14L83 9C86 16 82 21 74 21L68 23C67 27 73 29 74 33C75 37 70 39 66 40C72 42 73 47 70 51C66 55 66 58 68 64C70 76 62 84 48 84C34 84 26 84 21 88C16 94 17 104 20 118Z" fill="${SK[0]}"/><path d="M-72 118C-66 96 -58 70 -66 40C-60 56 -40 60 -44 118Z" fill="${SK[1]}"/>
      <path d="M-34 14C-30 26 -28 44 -30 60C-32 84 -32 100 -32 118H-14C-14 90 -12 60 -8 40C-6 28 -4 20 -4 10Z" fill="#c9b8dc"/><path d="M-72 2C-74 20 -62 32 -46 30C-34 28 -30 16 -36 4Z" fill="#cf827f"/><path d="M-70 10Q-54 16 -36 12M-66 20Q-52 24 -37 20" stroke="#b86c6a" stroke-width="2.500" fill="none"/>
      <path d="M-80 -20C-88 -58 -52 -86 -12 -86C30 -86 54 -62 50 -36C48 -18 32 -10 14 -8C8 4 -14 10 -34 4C-54 12 -76 2 -80 -20Z" fill="#eaa8a4"/><path d="M50 -36C48 -18 32 -10 14 -8C8 4 -14 10 -34 4C-54 12 -76 2 -80 -20C-60 -6 -30 -10 -8 -18C16 -22 40 -24 50 -36Z" fill="#d98f8b"/><path d="M-62 -30C-56 -46 -42 -42 -40 -28M-46 -66C-30 -70 -22 -58 -30 -46M-10 -74C4 -70 6 -56 -6 -48M-20 -26C-10 -36 4 -34 10 -24M22 -66C34 -58 32 -46 20 -42" stroke="#c97a77" stroke-width="3.500" fill="none" stroke-linecap="round"/>
      <circle cx="-22" cy="44" r="8" fill="#8f83bf"/><path d="M-27 40l6 4l-4 3l7 4" stroke="${WHITE}" stroke-width="2.200" fill="none" stroke-linejoin="round"/><circle cx="-22" cy="44" r="18" fill="none" stroke="#6f629f" stroke-width="3" stroke-dasharray="6 4"/><path d="M42 -13Q50 -6 56 -13" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/></g>
    ${head(262, 164, .66, { hair: 'k', mouth: 'flat', top: '#f7f5ee', topD: '#dcd9ce', eye: 'open', brow: worry })}<path d="M248 209L262 226L276 209V218L262 240L248 218Z" fill="#6a98bd"/>
    <path d="M238 222C238 242 250 246 252 250M286 222V250" stroke="#5a5f70" stroke-width="3" fill="none"/>
    ${T(262, 112, '？', 30, '#c9634e', 'middle', 700)}${tag2(82, 226, 'おさえる ところが', 'こわれた？', 79, 150)}${tag2(259, 40, 'いしゃの', 'かんがえの ひとつ')}`);

  // カレンダー。d は しるしを つける日の数、ぜんぶで 30
  const cal = (x, y, w, d) => { const c = w / 6; return `<rect x="${x - w / 2 + 2}" y="${y + 3}" width="${w}" height="${w}" rx="4" fill="#2a2924" opacity=".14"/><rect x="${x - w / 2}" y="${y}" width="${w}" height="${w}" rx="4" fill="${WHITE}"/><path d="M${x - w / 2} ${y + 13}V${y + 4}q0 -4 4 -4H${x + w / 2 - 4}q4 0 4 4V${y + 13}Z" fill="#c9634e"/>${[...Array(30)].map((_, i) => `<rect x="${f1(x - w / 2 + 3 + (i % 6) * (c - 1))}" y="${f1(y + 17 + Math.floor(i / 6) * (c - 2.2))}" width="${f1(c - 3)}" height="${f1(c - 4)}" rx="1.500" fill="${i < d ? '#e5b844' : '#dde3e0'}"/>`).join('')}`; };
  add('hr-names', '320 240', 'しゃっくりの つづく ながさと よびな。すうふんは ふつう。2にちより ながいと じぞくせい。1かげつより ながいと なんちせい。どちらも まれ', `${room(240, 176, '#dcebee', '#d8bd97')}
    ${clk(54, 52, 30, 5.6, 1)}${cal(160, 22, 60, 3)}${cal(266, 22, 60, 30)}${next(103, 52)}${next(210, 52)}
    ${tag(54, 101, 'すうふん', undefined, undefined, 13)}${tag2(160, 108, '2にちより', 'ながい')}${tag2(266, 108, '1かげつより', 'ながい')}
    ${[[54, '#5f9f7f', 'b'], [160, '#e5b844', 'c'], [266, '#c9634e', 'k']].map(([x, c, h], i) => shadow(x, 187, 16, 3) + person(x, 187, 1.25, { top: c, hair: HAIR[h][0], long: i === 1, mouth: i ? 'M-.8 -26.500a.8 1 0 1 0 1.600 0a.8 1 0 1 0 -1.600 0' : undefined }) + (i ? `<path d="M${x - 15} 146l-6 -3M${x - 15} 153h-7M${x + 15} 146l6 -3M${x + 15} 153h7" stroke="#c9634e" stroke-width="2.500" stroke-linecap="round"/>` : '')).join('')}
    ${tag(54, 206, 'ふつう', undefined, undefined, 13.5)}${tag(160, 206, 'じぞくせい', undefined, undefined, 13.5)}${tag(266, 206, 'なんちせい', undefined, undefined, 13.5)}${T(213, 233, 'どちらも まれ', 12.5)}`);

  add('hr-doctor', '320 220', 'しゃっくりが 2〜3にち いじょう つづく ときは、ほかに きに なる ことが なくても、いしゃに みて もらう', `${room(220, 186, '#dfeae6', '#c3cfc9')}
    <rect x="132" y="66" width="56" height="62" rx="3" fill="${WHITE}"/><path d="M132 66h56v12h-56z" fill="#5f9f7f"/><path d="M140 92l6 6l6 -10M164 92h16M140 112l6 6l6 -10M164 112h16" stroke="#9aa5a9" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${side(74, 114, .82, { hair: 'c', mouth: 'open', top: '#e5b844', topD: '#c79a2e' })}<path d="M26 98l-9 -4M24 114h-10M28 130l-8 4" ${JP}
    ${side(250, 108, .88, { hair: 'k', flip: true, mouth: 'smile', top: '#f7f5ee', topD: '#dcd9ce' })}<path d="M262 162C256 186 240 194 236 176" stroke="#5a5f70" stroke-width="3.500" fill="none"/>
    ${limb('M264 196C240 208 200 200 166 186', '#dcd9ce', 23)}${limb('M264 194C240 206 200 198 166 184', '#f7f5ee', 19)}<path d="M238 180C214 202 172 196 124 190" stroke="#5a5f70" stroke-width="3.500" fill="none"/><circle cx="150" cy="182" r="11" fill="${SK[0]}"/><path d="M144 178L128 184" stroke="${SK[0]}" stroke-width="8" stroke-linecap="round"/><circle cx="114" cy="188" r="10" fill="#8c979b"/><circle cx="114" cy="188" r="6" fill="#dfe6e8"/>
    ${hic(38, 48, .62)}${wood(202, 220)}
    ${tag(160, 19, '2〜3にち つづいたら おいしゃさんへ', undefined, undefined, 13)}`);

  const face = (x, y, n) => `<circle cx="${x + 2}" cy="${y + 4}" r="62" fill="#2a2924" opacity=".12"/><circle cx="${x}" cy="${y}" r="62" fill="${n > 20 ? '#c97f3e' : '#4f7b9e'}"/><circle cx="${x}" cy="${y}" r="56" fill="${WHITE}"/>${[...Array(n)].map((_, i) => { const a = i * 2 * Math.PI / n; return `<circle cx="${f1(x + 48 * Math.sin(a))}" cy="${f1(y - 48 * Math.cos(a))}" r="3.200" fill="#c9634e"/>`; }).join('')}${[...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `<path d="M${f1(x + 36 * Math.sin(a))} ${f1(y - 36 * Math.cos(a))}L${f1(x + 40 * Math.sin(a))} ${f1(y - 40 * Math.cos(a))}" stroke="#8c979b" stroke-width="2.400"/>`; }).join('')}<path d="M${x} ${y}L${x - 13} ${y - 13}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M${x} ${y}L${x - 25} ${y + 14}" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/><path d="M${x} ${y + 12}V${y - 41}" stroke="#c9634e" stroke-width="2.200" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="4" fill="#c9634e"/>`;
  add('hr-look', '320 260', 'みてみよう：とけいの びょうしんを みながら、3びょうに 1かい（1ぷんに 20かい）と 1.5びょうに 1かい（1ぷんに 40かい）の はやさを くらべる', `${bg(260, '#f3e6d6')}
    ${face(82, 74, 20)}${face(238, 74, 40)}
    ${head(160, 204, .52, { hair: 'b', style: 'spike', top: '#5f9f7f', topD: '#457a5f', mouth: 'open', body: true })}<path d="M0 246H320V260H0Z" fill="#c99f6d"/><path d="M0 244H320V250H0Z" fill="#e0bd8e"/>
    <path d="M124 204h-10M196 204h10" ${JP}
    ${tag(76, 154, '3びょうに 1かい', undefined, undefined, 12.5)}${T(62, 184, '1ぷんに 20かい', 13)}${tag(239, 154, '1.5びょうに 1かい', undefined, undefined, 12.5)}${T(258, 184, '1ぷんに 40かい', 13)}`);

  // ---------- げっぷの きほん ----------
  // 体の中の色の地。ろっこつの うすい かげ
  const inner = h => `${bg(h, '#f0c9ae')}<path d="M0 0H320V${h}H262C296 ${h * .6} 290 60 250 0Z" fill="#e8b999"/><path d="M-10 40C40 30 70 44 84 66M-10 84C30 74 60 86 74 106M330 40C290 30 262 44 252 66M330 84C296 74 270 86 262 106" stroke="#f6dac4" stroke-width="13" fill="none" stroke-linecap="round" opacity=".75"/>`;

  add('brp-swallow', '320 240', 'たべたり のんだり する たびに、すこしの くうきも いっしょに のみこんで いる', `${room(240, 200, '#dfe9db', '#d8bd97')}${win(20, 26, 58, 54, '#cfe3ea', cloud(48, 50, .6))}
    ${trunk(152, 112, .98, '#6a98bd', '#4f7b9e')}${head(152, 62, .84, { body: false, mouth: 'open' })}
    ${pipe('M152 112C152 128 146 134 152 146')}${stom(152, 148, .72, { gate: false })}
    ${airs([[152, 121, 4], [150, 139, 3.5], [166, 158, 4], [178, 160, 4.5]])}<path d="M150 130h.1M156 152h.1" stroke="#c98a5c" stroke-width="7" stroke-linecap="round"/>
    ${airs([[208, 84, 5], [219, 75, 4], [222, 90, 3.5]])}
    ${limb('M100 140C84 160 88 180 100 190', '#4f7b9e', 19)}<circle cx="100" cy="194" r="10" fill="${SK[0]}"/>
    <path d="M0 212H320V240H0Z" fill="#c99f6d"/><path d="M0 210H320V217H0Z" fill="#e0bd8e"/>
    ${limb('M212 146C236 168 238 138 224 112', '#6a98bd', 19)}<path d="M176 92L214 104" stroke="#8c979b" stroke-width="4.500" stroke-linecap="round"/><ellipse cx="174" cy="91" rx="11" ry="6" fill="#b9c3c6" transform="rotate(17 174 91)"/><path d="M165 88q9 -8 18 5z" fill="#c98a5c"/><circle cx="222" cy="107" r="10" fill="${SK[0]}"/>
    <path d="M34 188H98C96 208 84 212 66 212S36 208 34 188Z" fill="#c9634e"/><path d="M76 188H98C96 208 84 212 72 212C82 206 82 198 76 188Z" fill="#a84a3a"/><ellipse cx="66" cy="188" rx="32" ry="6" fill="#e0a86c"/><path d="M54 178q-5 -6 0 -11t0 -11M74 178q-5 -6 0 -11t0 -11" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${tag(264, 70, 'くうき', 208, 84)}${tag(270, 178, 'いぶくろ', 185, 180)}${tag(160, 227, 'のむ たびに くうきも すこし はいる', undefined, undefined, 12.5)}`);

  add('brp-float', '320 240', 'くうきは かるいので、いの なかで たべものや のみものの うえに あつまる', `${inner(240)}
    ${pipe('M126 -10C126 14 120 24 126 38', 24)}${stom(126, 40, 2, { gate: false })}
    ${airs([[156, 66, 9], [178, 60, 11], [199, 76, 8], [146, 82, 7], [172, 84, 7], [150, 120, 5], [186, 132, 6], [168, 108, 5]])}${arrow(166, 118, 0, 24, '#4f93b8', 8)}
    <path d="M128 166l16 -7l8 13l-15 7z" fill="#e5b844"/><circle cx="196" cy="116" r="8" fill="#5f9f7f"/><circle cx="194" cy="114" r="3" fill="#8fcf9e"/><path d="M122 124q9 -8 16 1q-2 11 -14 9z" fill="#c9634e"/>
    ${tag(276, 52, 'くうき', 199, 76, 13)}${tag2(268, 148, 'たべもの・', 'のみもの', 200, 142, 13)}${tag(160, 224, 'くうきは うえに あつまる', undefined, undefined, 13.5)}`);

  add('brp-stretch', '320 230', 'くうきが たまると いぶくろが のびる。すると いの いりぐちの きんにくが ゆるんで くうきを にがす', `${bg(230, '#f0e2c4')}<path d="M0 190H320V230H0Z" fill="#dcc394"/>
    ${trunk(76, 24, 1.02, '#8fb8a4', '#6d9a85')}${trunk(240, 24, 1.02, '#6a98bd', '#4f7b9e')}<path d="M0 190H320V230H0Z" fill="#dcc394"/><path d="M0 188H320V194H0Z" fill="#e9d6ab"/>
    <path d="M63 -4H89V24H63ZM227 -4H253V24H227Z" fill="${SK[1]}"/>${pipe('M76 -10V30C76 52 70 60 70 84')}${stom(70, 88, .86, { sx: .8 })}${airs([[88, 100, 4], [98, 104, 4.5]])}
    ${pipe('M240 -10V28C240 52 218 50 218 74', 13)}${stom(218, 80, 1.18, { open: true })}${airs([[236, 94, 6], [252, 92, 7], [266, 104, 5.5], [244, 108, 5], [226, 90, 4.5], [218, 72, 5], [227, 50, 5], [239, 34, 5], [240, 14, 4.5]])}
    <path d="M288 104l9 -5M292 122h10M284 146l8 5M206 116l-9 -2" stroke="#c9634e" stroke-width="3.500" stroke-linecap="round"/>
    ${arrow(272, 5, 0, 17, '#4f93b8', 7)}${next(156, 122)}
    ${tag(76, 178, 'とじて いる')}${tag(240, 190, 'のびると ゆるむ')}${tag(160, 214, 'いが のびると いりぐちが ゆるむ', undefined, undefined, 12.5)}`);

  add('brp-gate', '320 230', 'しょくどうの いちばん したの きんにくが ゆるんで、くうきの にげみちが ひらく', `${inner(230)}
    <path d="M-10 240V196C30 150 70 138 112 134V126H208V134C262 138 296 156 330 196V240Z" fill="#cf827f"/><path d="M8 240C30 176 80 154 126 150H194C250 154 290 176 308 240Z" fill="#dff0f6"/>
    <path d="M112 -10V136H132V-10ZM188 -10V136H208V-10Z" fill="#e39a96"/><path d="M200 -10V136H208V-10Z" fill="#cf827f"/><path d="M130 -10H190V152H130Z" fill="#f9dcd8"/><path d="M144 -10V80M176 -10V80" stroke="#efc4be" stroke-width="4" stroke-linecap="round"/>
    ${[-1, 1].map(d => `<g transform="translate(160 0) scale(${d} 1)"><path d="M30 104C22 108 20 116 22 124S24 142 34 144H62C70 140 72 110 62 104Z" fill="#c9634e"/><path d="M36 112H60M34 121H63M35 130H62" stroke="#e08a78" stroke-width="3.500" stroke-linecap="round"/></g>`).join('')}
    ${airs([[160, 176, 17], [118, 186, 13], [204, 184, 14], [238, 172, 10], [160, 122, 14], [158, 62, 13], [162, 20, 11]])}
    ${arrow(92, 60, 0, 48, '#4f93b8', 11)}
    ${tag(268, 38, 'しょくどう', 196, 52, 13)}${tag(274, 108, 'ゆるむ', 214, 122, 13)}${tag(48, 172, 'くうき', 114, 184, 13)}${tag(160, 214, 'いの いりぐちが ゆるむ', undefined, undefined, 13.5)}`);

  // 横むきの 頭と しょくどう（burp-basics と おなじ形）
  const cutHead = cut(108, 66, .62, { tube: false, tongue: 'M54 48C46 40 20 34 5 38C-5 43 -11 53 -11 66C0 75 30 75 46 68C54 62 58 54 54 48Z', mouth: '<path d="M56 31L78 27V45L56 47Z" fill="#a85f58"/>' });
  add('brp-up', '320 250', 'くうきは しょくどうを のぼって、のどを とおり くちから でる', `${bg(250, '#cfe3d8')}<path d="M0 0H320V20H0Z" fill="#b9d3c5"/><path d="M204 42h100v6h-100z" fill="#a87c4f"/><path d="M216 42V26h20v16zM243 42V22h12v20zM262 42V30h30v12z" fill="#e6cda4"/>
    <g transform="translate(-34 -4) scale(1.22)">${cutHead}<path d="M40 220C34 186 36 166 54 150C68 133 92 133 108 132C140 132 168 142 178 168C184 184 184 200 182 220Z" fill="#e09d62"/><path d="M52 150C36 166 34 186 40 220H62C56 190 58 164 70 142Q58 144 52 150Z" fill="#c97f3e"/>${pipe('M94 108C98 126 94 148 114 160', 10)}${stom(114, 160, .9, { open: true })}${airs([[136, 176, 5], [148, 178, 4.5], [126, 172, 4.5], [109, 156, 4.2], [98, 142, 4.2], [97, 126, 4.2], [94, 110, 4], [97, 96, 4], [116, 84, 3.5], [134, 86, 3.5], [150, 88, 3.5]])}</g>
    ${arrow(56, 146, 4, 26, '#4f93b8', 8)}<path d="M172 102C182 92 192 100 200 94M172 110C184 108 192 114 200 110" stroke="#7fb8d6" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${say(256, 102, 50, 23, 'ゲフッ', 204, 102, 19)}
    ${tag(214, 148, 'のど', 82, 116, 13)}${tag(250, 178, 'しょくどう', 86, 160, 13)}${tag(192, 66, 'くち', 148, 104, 13)}${wood(224, 250)}${tag(160, 236, 'しょくどうを のぼって くちへ', undefined, undefined, 13)}`);

  add('brp-most', '320 250', 'のみこんだ くうきの ほとんどは げっぷで でる。ちょうへ すすむのは ごく すこし', `${bg(250, '#cfe3ea')}${cloud(40, 50, .8)}${cloud(286, 126, .7)}
    ${trunk(146, 90, 1.25, '#e5b844', '#c79a2e')}${head(146, 51, .66, { body: false, mouth: 'open', hair: 'c', style: 'bob' })}
    <path d="M124 188C108 190 100 198 104 208C110 220 184 200 192 214C198 228 118 214 114 230C112 242 170 238 200 240" stroke="#c98a86" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M124 188C108 190 100 198 104 208C110 220 184 200 192 214C198 228 118 214 114 230C112 242 170 238 200 240" stroke="#f0bab4" stroke-width="10" fill="none" stroke-linecap="round"/>
    ${pipe('M146 90V118', 12)}${stom(146, 120, .92, { open: true })}
    ${airs([[160, 132, 5], [172, 128, 5], [184, 136, 5], [170, 140, 4.5], [156, 142, 4], [146, 116, 4.5], [146, 102, 4.5]])}
    ${airs([[108, 200, 4]])}
    <path d="M158 64C190 80 206 70 214 50L204 48L228 20L240 54L230 52C222 86 192 98 156 78Z" fill="#7fb8d6"/>${airs([[182, 82, 5], [198, 76, 5.5], [210, 66, 5], [219, 54, 5.5], [226, 40, 5], [252, 34, 6], [264, 20, 5], [246, 14, 4.5], [270, 44, 4.5], [282, 30, 5.5], [258, 56, 4]])}
    ${tag2(268, 86, 'ほとんどは', 'げっぷで でる', undefined, undefined, 12.5)}${arrow(76, 222, 180, 16, '#c97f3e', 5)}${tag2(48, 176, 'ごく すこし', 'ちょうへ', 108, 200, 12.5)}`);

  add('brp-lying', '320 230', 'おきて いると くうきは げっぷで でやすい。ねて いると くうきは いの さきの ちょうの ほうへ すすみやすい', `${bg(230, '#cfe3ea')}<path d="M126 0H320V230H126Z" fill="#4f6584"/><path d="M0 178H126V230H0Z" fill="#d8bd97"/><path d="M126 178H320V230H126Z" fill="#8f7f6c"/><path d="M288 18A14 14 0 1 0 300 40A13 13 0 0 1 288 18Z" fill="#f2df9a"/><path d="M160 24h.1M206 42h.1M246 20h.1" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>${sun(20, 24, 10)}
    ${trunk(64, 88, .78, '#6a98bd', '#4f7b9e')}${head(64, 52, .56, { body: false, mouth: 'o' })}${pipe('M64 86V114', 8)}${stom(64, 116, .66, { open: true })}${airs([[76, 124, 4], [86, 124, 4], [64, 114, 3.5], [64, 100, 3.5], [96, 62, 4], [104, 48, 4.5]])}${arrow(108, 28, 14, 14, '#4f93b8', 6)}<path d="M0 182H126V230H0Z" fill="#d8bd97"/><path d="M0 178H126V184H0Z" fill="#ead6b4"/>
    <path d="M136 164H314V184H136Z" fill="#dcebee"/><path d="M136 176H314V184H136Z" fill="#b9cfd6"/><rect x="138" y="146" width="44" height="22" rx="9" fill="${WHITE}"/>
    <path d="M182 164C178 138 190 122 216 118C250 112 282 122 320 134V166H190Z" fill="#6a98bd"/><path d="M184 164Q196 154 320 156V166H184Z" fill="#4f7b9e"/>
    <g transform="translate(163 130) rotate(-90) scale(.5)"><g transform="scale(1 1)">${side(0, 0, 1, { body: false, eye: 'down', mouth: 'smile' })}</g></g>
    ${pipe('M186 146C196 150 204 150 212 148', 7)}<path d="M212 141C222 126 252 124 262 134C268 130 280 130 288 134V142C278 140 268 142 262 148C250 162 220 162 212 152Z" fill="#e39a96"/><path d="M216 142C226 130 250 130 260 139C268 134 280 134 290 137V140C278 138 270 139 260 143Z" fill="#dff0f6"/><path d="M216 143H260C250 158 224 158 216 149Z" fill="#c98a5c"/>
    ${airs([[230, 137, 3.8], [241, 135, 4], [252, 138, 3.5], [266, 138, 3], [278, 136, 3]])}${arrow(306, 137, 90, 14, '#e5b844', 6)}
    ${tag2(64, 206, 'おきて いる：', 'げっぷ')}${tag(224, 206, 'ねて いる：ちょうへ', undefined, undefined, 13)}${tag(278, 98, 'ちょうへ', 278, 136)}${tag(192, 78, 'くうき', 241, 135)}`);

  add('brp-causes', '320 260', 'はやぐい、たべながら しゃべる、ガム、たんさん。くうきを たくさん のみこむ もとに なる', `${bg(260, '#f3e0c0')}<path d="M160 0H320V114H160Z" fill="#cfe3d8"/><path d="M0 114H160V228H0Z" fill="#cfe3ea"/><path d="M160 114H320V228H160Z" fill="#f3d3cb"/>
    ${side(60, 48, .56, { mouth: 'open', eye: 'tight', top: '#c9634e', topD: '#a84a3a' })}<path d="M96 66H140C138 86 128 90 118 90S98 86 96 66Z" fill="#6a98bd"/><path d="M122 66H140C138 86 128 90 120 90Q130 82 122 66Z" fill="#4f7b9e"/><path d="M98 66C100 50 134 50 138 66Z" fill="${WHITE}"/><path d="M86 58L122 34M88 62L128 42" stroke="#a87c4f" stroke-width="3" stroke-linecap="round"/><path d="M20 32H6M18 46H2M20 60H8" stroke="#e09d62" stroke-width="4" stroke-linecap="round"/>
    ${side(218, 48, .56, { mouth: 'open', hair: 'c', style: 'tail', top: '#5f9f7f', topD: '#457a5f' })}<path d="M250 58L264 36V50Z" fill="${WHITE}"/><ellipse cx="284" cy="34" rx="27" ry="18" fill="${WHITE}"/><path d="M273 34h.1M284 34h.1M295 34h.1" stroke="#5a5f70" stroke-width="6" stroke-linecap="round"/><path d="M262 78H308Q300 88 285 88T262 78Z" fill="${WHITE}"/><path d="M268 78Q285 58 302 78Z" fill="#e0a86c"/>
    ${head(70, 164, .56, { hair: 'k', style: 'spike', top: '#e5b844', topD: '#c79a2e', mouth: '<circle cy="34" r="19" fill="#eda9b8"/><circle cx="-6" cy="27" r="5" fill="#fbe0e6"/>' })}<g transform="translate(130 160) rotate(14)"><rect x="-11" y="-20" width="22" height="38" rx="2" fill="#a9c9b0"/><path d="M-11 -4H11V18H-11Z" fill="#5f9f7f"/><rect x="-8" y="-30" width="7" height="12" fill="#eda9b8"/><rect x="1" y="-27" width="7" height="9" fill="#eda9b8"/></g>
    ${side(218, 164, .56, { mouth: 'o', hair: 'b', top: '#8f83bf', topD: '#6f629f' })}${glass(282, 212, 1.05)}<path d="M284 198L268 144L241 178" stroke="${WHITE}" stroke-width="4.500" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
    ${wood(228, 260)}${tag(80, 102, 'はやぐい', undefined, undefined, 13)}${tag(238, 103, 'たべながら しゃべる', undefined, undefined, 12)}${tag(80, 215, 'ガム', undefined, undefined, 13)}${tag(218, 215, 'たんさん', undefined, undefined, 13)}${tag(160, 247, 'くうきを たくさん のみこむ もと', undefined, undefined, 13)}`);

  add('brp-co2-burp', '320 220', 'たんさんの げっぷには、のみこんだ くうきの ほかに、たんさんの ガスも まじる', `${bg(220, '#f0e2c4')}<path d="M0 0H320V14H0Z" fill="#e2cfa8"/>
    ${side(66, 88, .86, { mouth: 'open', top: '#e09d62', topD: '#c97f3e' })}
    <path d="M108 110L146 92C136 60 164 40 190 48C206 22 252 22 264 48C296 42 316 68 300 92C314 120 286 140 262 130C246 150 206 150 194 132C168 142 142 128 146 108Z" fill="${WHITE}"/>
    ${T(224, 62, 'げっぷ', 17, '#c9634e', 'middle', 700)}
    ${airs([[168, 78, 8], [184, 94, 9], [166, 102, 7], [236, 84, 7], [206, 114, 7], [250, 126, 6]])}${airs([[204, 82, 7], [256, 78, 8], [274, 92, 9], [222, 100, 8], [250, 104, 8], [286, 76, 6], [226, 122, 6]], '#8fcf9e')}
    ${wood(172, 220)}${shadow(116, 200, 24, 4)}${glass(116, 200, 1.05)}
    ${tag(178, 164, 'くうき', 184, 94, 12.5)}${tag(264, 164, 'たんさんの ガス', 274, 92, 11.5)}${tag(238, 204, 'ふたつの ガスが まじる', undefined, undefined, 12.5)}`);

  add('brp-normal', '320 220', 'げっぷは だれにでも ある ふつうの こと。よぶんな くうきを だして いる', `${room(220, 190, '#f3e6d6', '#d8bd97')}<path d="M160 0V14" stroke="#8a6449" stroke-width="3"/><path d="M140 26Q142 12 160 12T180 26Z" fill="#e5b844"/><path d="M60 0" />
    ${head(58, 122, .66, { hair: 'k', mouth: 'o', top: '#5f9f7f', topD: '#457a5f' })}${head(160, 132, .56, { hair: 'c', style: 'twin', mouth: 'o', eye: 'shut', top: '#e5b844', topD: '#c79a2e' })}${head(262, 122, .62, { hair: 'g', style: 'bun', mouth: 'o', eye: 'shut', top: '#8f83bf', topD: '#6f629f' })}
    ${say(74, 46, 28, 16, 'げぷ', 62, 74, 15)}${say(160, 66, 25, 15, 'げぷ', 160, 88, 14)}${say(236, 42, 28, 16, 'げぷ', 254, 66, 15)}
    ${airs([[84, 146, 4.5], [94, 138, 3.5], [102, 128, 3], [184, 154, 4], [192, 146, 3.2], [288, 144, 4.5], [298, 136, 3.5], [306, 126, 3]])}
    ${wood(182, 220)}${[[58, '#6a98bd'], [262, '#c9634e']].map(([x, c]) => `<path d="M${x - 20} 172H${x + 20}Q${x + 16} 188 ${x} 188T${x - 20} 172Z" fill="${c}"/><path d="M${x - 17} 172Q${x} 158 ${x + 17} 172Z" fill="${WHITE}"/>`).join('')}<ellipse cx="160" cy="184" rx="32" ry="6" fill="${WHITE}"/><path d="M138 183Q142 170 158 172T182 183Z" fill="#c98a5c"/>
    ${tag(160, 205, 'げっぷは からだの ふつうの はたらき', undefined, undefined, 13)}`);

  add('brp-hiccup', '320 250', 'げっぷは くうきが くちから でる。しゃっくりは おうかくまくが ピクッと して こえの とびらが とじる。べつの もの', `${bg(250, '#cfe3ea')}<path d="M160 0H320V250H160Z" fill="#f3e3b4"/>
    ${trunk(80, 92, .92, '#6a98bd', '#4f7b9e')}${head(80, 54, .62, { body: false, mouth: 'open' })}${pipe('M76 92V130', 9)}${stom(76, 134, .7, { open: true })}${airs([[88, 143, 4], [98, 142, 4.5], [76, 128, 4], [76, 112, 4], [76, 98, 3.5]])}${arrow(54, 110, 0, 22, '#dff0f6', 7)}
    ${trunk(240, 92, .92, '#e09d62', '#c97f3e')}${head(240, 54, .62, { body: false, mouth: 'o', hair: 'c', style: 'bob' })}
    <path d="M240 84V118M240 118L226 130M240 118L254 130" stroke="#8fb3c4" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M240 84V118M240 118L226 130M240 118L254 130" stroke="#dff0f6" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M232 98H248" stroke="#8e3b30" stroke-width="6" stroke-linecap="round"/>
    <path d="M230 116C212 114 198 134 196 164C206 158 220 156 232 157C234 144 234 128 230 116Z" fill="#eda6a4"/><path d="M250 116C268 114 282 134 284 164C274 158 260 156 248 157C246 144 246 128 250 116Z" fill="#e39592"/><path d="M194 176Q208 160 240 160T286 176" stroke="#c9634e" stroke-width="7" fill="none" stroke-linecap="round"/>${arrow(240, 201, 180, 13, '#c9634e', 8)}<path d="M186 168l-8 -4M185 178h-9M294 168l8 -4M295 178h9" ${JP}
    <path d="M0 204H160V250H0Z" fill="#b5d0da"/><path d="M160 204H320V250H160Z" fill="#e6cf90"/>
    <circle cx="160" cy="54" r="19" fill="${WHITE}"/>${T(160, 62, '≠', 23, '#c9634e', 'middle', 700)}
    ${tag(282, 118, 'とびら', 246, 98, 11.5)}${tag(80, 217, 'げっぷ', undefined, undefined, 13.5)}${tag(240, 217, 'しゃっくり', undefined, undefined, 13.5)}${T(80, 241, 'いの くうきが でる', 12.5)}${T(240, 241, 'おうかくまくが ピクッ', 12.5)}`);

  add('brp-fart', '320 270', 'げっぷは のみこんだ くうき。おならは のみこんだ くうきと、ちょうの さいきんが つくる ガス', `${bg(270, '#dfe9db')}${cloud(54, 50, .8)}<path d="M0 214Q160 202 320 214V270H0Z" fill="#a9c284"/>${shadow(152, 230, 50, 6)}
    <path d="M130 184H176L170 226H136Z" fill="#46658a"/><path d="M130 184H146L148 226H136Z" fill="#3a5678"/><path d="M136 222H172Q186 224 184 232H136Z" fill="#6e4a33"/>
    <path d="M122 190C112 160 112 122 124 104C132 92 164 90 174 104C190 126 194 160 184 190C170 198 136 198 122 190Z" fill="#6a98bd"/><path d="M122 190C112 160 112 122 124 104Q128 98 136 96C124 124 126 164 136 195Q128 194 122 190Z" fill="#4f7b9e"/>
    ${limb('M127 110C112 124 108 142 111 158', '#3f6586', 14)}<circle cx="111" cy="164" r="7" fill="${SK[1]}"/>${side(150, 58, .66, { body: false, mouth: 'open' })}<path d="M140 88H160V98Q150 104 140 98Z" fill="${SK[1]}"/>
    ${pipe('M150 94V114', 7)}${stom(150, 115, .5, { open: true })}${airs([[158, 121, 3.2], [165, 121, 3.2], [150, 112, 2.8], [150, 102, 2.8]])}
    <path d="M140 148C130 152 134 160 146 160H170C182 162 180 172 168 173H146C134 174 130 180 126 186" stroke="#c98a86" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M140 148C130 152 134 160 146 160H170C182 162 180 172 168 173H146C134 174 130 180 126 186" stroke="#f0bab4" stroke-width="9" fill="none" stroke-linecap="round"/>
    ${airs([[142, 160, 2.8], [166, 173, 2.8]])}${airs([[154, 160, 2.8], [174, 165, 2.8], [150, 173, 2.8], [136, 176, 2.8]], '#c7b25a')}
    ${airs([[196, 80, 5], [208, 72, 6], [206, 88, 4.5], [222, 82, 5]])}
    ${airs([[106, 188, 4.5], [84, 194, 4.5]])}${airs([[95, 180, 5.5], [94, 198, 5], [80, 182, 4]], '#c7b25a')}
    ${arrow(240, 62, 40, 14, '#4f93b8', 7)}${arrow(56, 206, 235, 13, '#8c7628', 7)}
    ${tag(264, 42, 'うえ：げっぷ', undefined, undefined, 13)}${tag(58, 224, 'した：おなら', undefined, undefined, 13)}${tag2(262, 110, 'のみこんだ', 'くうき', 165, 121)}${tag2(258, 172, 'ちょうの', 'さいきんの ガス', 174, 165)}${tag(160, 254, 'くちから でる ガスと おしりから でる ガス', undefined, undefined, 12)}`);

  add('brp-look', '320 220', 'たんさんを のんだ あと、なんぷんで げっぷが でるか とけいで みる', `${bg(220, '#f3d9c8')}<path d="M0 0H320V12H0Z" fill="#e6c3ac"/>
    ${clk(252, 62, 42, 3.6, 1.6)}<path d="M206 40A52 52 0 0 1 250 10" stroke="#c97f3e" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M248 4L260 10L249 17Z" fill="#c97f3e"/>
    ${head(150, 104, .72, { hair: 'k', style: 'curl', mouth: 'o', top: '#5f9f7f', topD: '#457a5f' })}
    ${say(118, 28, 34, 16, 'げぷ？', 142, 54, 14)}
    ${wood(172, 220)}${shadow(58, 194, 30, 5)}${glass(58, 194, 1.5)}
    ${tag(252, 126, 'なんぷん？', undefined, undefined, 14)}${tag(196, 205, 'のんでから なんぷんで でるか みよう', undefined, undefined, 12)}`);
})();
