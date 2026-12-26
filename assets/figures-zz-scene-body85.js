// 記事の中の説明図：のりものよい（れきしの つづき・ことば）
(() => {
  const { INK, WHITE, T, tag, num, arrow, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  // ---------- ひとの 部品（ほかの のりものよいの 図と おなじ 顔） ----------
  const f1 = n => +n.toFixed(1);
  const SK = ['#f3cfae', '#e6b58e', '#fbe3cb'], HAIR = { b: ['#5a4334', '#7d604c'], k: ['#3f3834', '#6a5f58'], c: ['#7c5238', '#a3745a'] };
  const eyes = (k, dx = 19, y = 2) => [-1, 1].map(s => { const x = s * dx; return k === 'none' ? '' : k === 'shut' ? `<path d="M${x - 7} ${y + 2}Q${x} ${y - 8} ${x + 7} ${y + 2}" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>` : k === 'down' ? `<path d="M${x - 7} ${y - 1}Q${x} ${y + 7} ${x + 7} ${y - 1}" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>` : k === 'tight' ? `<path d="M${x - s * -6} ${y - 6}L${x - s * 5} ${y}L${x - s * -6} ${y + 6}" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : `<ellipse cx="${x}" cy="${y}" rx="5" ry="6.200" fill="${INK}"/><circle cx="${x - 1.500}" cy="${y - 2.500}" r="1.900" fill="${WHITE}"/>`; }).join('');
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
    const { hair = 'b', style = 'short', eye = 'open', mouth = 'smile', top = '#6a98bd', topD = '#4f7b9e', rot = 0, body = true, flip = false, extra = '', skin = SK } = o, [h, hl] = HAIR[hair];
    const m = { smile: `<path d="M24 24Q31 31 38 25" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`, open: `<path d="M41 18C30 16 21 20 20 28C20 38 30 43 35 40C40 35 42 26 41 18Z" fill="#8e3b30"/><path d="M23 35C26 30 33 30 37 35C33 42 27 42 23 35Z" fill="#e58f86"/>`, o: `<ellipse cx="37" cy="27" rx="4.500" ry="6" fill="#8e3b30"/>`, none: '' }[mouth] ?? mouth;
    const e = { open: `<ellipse cx="24" cy="2" rx="4.500" ry="6.200" fill="${INK}"/><circle cx="24.500" cy="-.8" r="1.800" fill="${WHITE}"/>`, shut: `<path d="M17 4Q24 -5 30 4" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>`, down: `<path d="M17 1Q24 8 30 1" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>`, tight: `<path d="M18 -4L28 2L18 7" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` }[eye];
    return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${body ? `<path d="M-52 112C-54 74 -30 58 -4 58S44 76 46 112Z" fill="${top}"/><path d="M-52 112C-54 86 -44 70 -28 63C-36 80 -36 96 -32 112Z" fill="${topD}"/><path d="M-20 36H16V58Q0 72 -20 60Z" fill="${skin[1]}"/>` : ''}<g transform="rotate(${rot} 0 40)">${style === 'long' ? `<path d="M-6 -62C-46 -62 -66 -34 -62 4C-62 30 -66 44 -72 58C-50 66 -28 58 -18 40L4 -20Z" fill="${h}"/>` : style === 'tail' ? `<path d="M-44 -30C-74 -48 -96 -22 -84 26C-80 38 -72 40 -68 30C-66 8 -56 -4 -40 -10Z" fill="${h}"/><circle cx="-48" cy="-22" r="7" fill="#c9634e"/>` : ''}<path d="M0 -52C30 -52 46 -34 46 -10C46 -4 48 0 52 6C56 12 53 17 47 17C45 18 45 20 45 24C44 40 28 51 4 51C-28 51 -50 30 -50 0C-50 -32 -28 -52 0 -52Z" fill="${skin[0]}"/><path d="M45 24C44 40 28 51 4 51C-16 51 -32 43 -41 30C0 44 30 38 45 24Z" fill="${skin[1]}" opacity=".65"/><circle cx="17" cy="19" r="8.500" fill="#eda9a0" opacity=".75"/>${e}${m}<path d="M46 -14C36 -20 28 -28 24 -36C16 -24 6 -18 -6 -17C-6 -6 -10 0 -12 6C-24 6 -22 26 -10 24C-12 36 -20 43 -30 42C-48 34 -56 16 -56 -4C-56 -40 -30 -60 4 -60C30 -60 48 -40 46 -14Z" fill="${h}"/><path d="M-40 -24C-34 -40 -20 -50 0 -51" stroke="${hl}" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="-12" cy="14" rx="9" ry="11.500" fill="${skin[0]}"/><path d="M-15 8Q-7 9 -11 19" stroke="${skin[1]}" stroke-width="3" fill="none" stroke-linecap="round"/>${extra}</g></g>`;
  };
  const SICK = ['#dfe2ae', '#c2ca8c', '#eef0cf'];
  const limb = (d, c, w) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ink = (d, c = INK, w = 2.4) => limb(d, c, w);
  const tear = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 -14C7 -4 10 1 10 6A10 10 0 0 1 -10 6C-10 1 -7 -4 0 -14Z" fill="#8cc3dd"/><path d="M0 -14C7 -4 10 1 10 6A10 10 0 0 1 -5 14.500C4 12 6 0 0 -14Z" fill="#6aa9c9"/></g>`;
  const queasy = `<path d="M23 28q3.500 -5 7 0t7 0t6 -1" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const wry = '<path d="M-31 -14Q-20 -19 -11 -10M31 -14Q20 -19 11 -10" stroke="#4a3a30" stroke-width="3.400" fill="none" stroke-linecap="round"/>';
  const clip = (id, x, y, w, h, s, r = 0) => `<clipPath id="f-${id}-x"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><g clip-path="url(#f-${id}-x)">${s}</g>`;
  const bub = (x, y, w, lines, tx, ty, c = INK, size = 14) => { const h = lines.length * (size + 4) + 12; return `<path d="M${x - 9} ${y}L${tx} ${ty}L${x + 9} ${y}Z" fill="${WHITE}"/><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="15" fill="${WHITE}"/><g class="lb">${lines.map((s, i) => T(x, y - h / 2 + 6 + (size + 4) * (i + .5) + size * .36, s, size, c, 'middle', 700)).join('')}</g>`; };
  const tag2 = (cx, cy, a, b, w, tx, ty) => `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${INK}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>`}<rect x="${cx - w / 2}" y="${cy - 18}" width="${w}" height="36" rx="13" fill="${WHITE}"/>${T(cx, cy - 3, a, 12)}${T(cx, cy + 12.5, b, 12)}</g>`;
  const mark = (x, y, ok, r = 10) => `<circle cx="${x}" cy="${y}" r="${r + 1.8}" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${ok ? '#5f9f7f' : '#c9634e'}"/>${ink(ok ? `M${x - r * .45} ${y}l${r * .35} ${r * .38}l${r * .6} ${-r * .75}` : `M${x - r * .36} ${y - r * .36}l${r * .72} ${r * .72}m0 ${-r * .72}l${-r * .72} ${r * .72}`, WHITE, 2.6)}`;
  const brain = (x, y, s) => { const d = 'M-28 6C-38 0 -36 -14 -27 -16C-27 -27 -13 -31 -6 -25C1 -32 15 -31 18 -23C29 -23 36 -13 31 -5C36 4 30 13 20 12C14 19 3 18 -1 13C-9 20 -25 17 -28 6Z'; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="${d}" fill="${WHITE}" stroke="${WHITE}" stroke-width="7" stroke-linejoin="round"/><path d="${d}" fill="#e3a0a4"/><path d="M31 -5C36 4 30 13 20 12C14 19 3 18 -1 13C-9 20 -25 17 -28 6C-14 10 18 8 31 -5Z" fill="#cf8088" opacity=".6"/>${ink('M-20 -6q6 -9 11 -1t9 -3M4 -21q-3 7 3 10t10 -3M-14 6q7 -5 13 0M10 5q6 -6 13 -2', '#bb6b76', 2.4)}</g>`; };
  const LOOPS = ['M-10 14C-52 6 -62 -48 -32 -58C-4 -64 4 -24 -2 10', 'M4 10C6 -28 18 -62 48 -52C76 -40 54 4 12 16', 'M-10 13C-60 2 -42 -22 0 -22C44 -22 58 0 12 14'];
  const lab = (x, y, s, more = '') => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke-linecap="round"><path d="M10 22C38 20 50 34 44 50C36 66 10 62 12 44C14 32 32 32 31 44" stroke="#b8717c" stroke-width="15"/><path d="M10 22C38 20 50 34 44 50C36 66 10 62 12 44C14 32 32 32 31 44" stroke="#eab6bc" stroke-width="10"/>${LOOPS.map(d => `<path d="${d}" stroke="#5684aa" stroke-width="13"/><path d="${d}" stroke="#a8cbe0" stroke-width="8.500"/>`).join('')}<ellipse cx="1" cy="17" rx="19" ry="13" fill="#a8cbe0" stroke="#5684aa" stroke-width="2.300"/>${more}</g>`;
  const bone = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r + 4}" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="${r}" fill="#f2e4bd"/><path d="${[[-.7, -.3], [-.55, .5], [-.1, .82], [.72, .2], [.62, -.5], [-.3, -.85], [.45, .72], [-.8, .12]].map(([a, b]) => `M${f1(x + a * r)} ${f1(y + b * r)}h.1M${f1(x + a * r + 6)} ${f1(y + b * r + 5)}h.1`).join('')}" stroke="#dcc78f" stroke-width="4" stroke-linecap="round"/>`;
  const back = (x, y, s, o = {}) => { const { top = '#e5b844', topD = '#c99a35', hair = 'b', rot = 0, body = true } = o; return `<g transform="translate(${x} ${y}) scale(${s})">${body ? `<path d="M-66 130C-66 80 -40 66 0 66S66 80 66 130Z" fill="${top}"/><path d="M34 70C56 78 66 92 66 130H34C42 104 42 84 34 70Z" fill="${topD}"/>` : ''}<g transform="rotate(${rot} 0 50)"><path d="M-15 40H15V68Q0 78 -15 68Z" fill="${SK[1]}"/><ellipse cx="-50" cy="6" rx="10" ry="13" fill="${SK[0]}"/><ellipse cx="50" cy="6" rx="10" ry="13" fill="${SK[1]}"/><path d="M-52 0C-62 -44 -36 -68 0 -68S62 -44 52 0C54 30 34 52 0 54C-34 52 -54 30 -52 0Z" fill="${HAIR[hair][0]}"/>${ink('M-36 -38C-28 -50 -16 -56 -2 -57M-20 34q4 12 12 14M14 36q-2 9 -8 13', HAIR[hair][1], 5)}</g></g>`; };
  const seat = (x, y, s, c = '#b98052', d = '#96633b') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 -104Q-8 -120 6 -120Q18 -120 18 -106L20 -92H-6Z" fill="${d}"/><path d="M-14 -84Q-14 -96 0 -96H10Q22 -96 23 -84L30 -10H76Q88 -10 88 2V14H-2Q-10 14 -11 4Z" fill="${c}"/><path d="M-14 -84Q-14 -96 0 -96Q-2 -40 6 -2H88V14H-2Q-10 14 -11 4Z" fill="${d}"/></g>`;
  const seq = (n, f) => [...Array(n)].map((_, i) => f(i)).join('');
  const R = (x, y, w, h, c, r = 0, o = 1) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}"${r ? ` rx="${r}"` : ''} fill="${c}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const C = (x, y, r, c, m = '') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${c}"${m}/>`;
  const E = (x, y, a, b, c, m = '') => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(a)}" ry="${f1(b)}" fill="${c}"${m}/>`;
  const P = (d, c, m = '') => `<path d="${d}" fill="${c}"${m}/>`;
  const L = (d, c, w = 2, m = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${m}/>`;
  const at = (x, y, s, g, r = 0) => `<g transform="translate(${f1(x)} ${f1(y)})${r ? ` rotate(${r})` : ''}${s === 1 ? '' : ` scale(${s})`}">${g}</g>`;
  const lb = s => `<g class="lb">${s}</g>`;
  const wl = s => [...s].reduce((n, c) => n + (c === ' ' ? 0.35 : /[A-Za-z0-9+\-.%]/.test(c) ? 0.66 : 1), 0);
  const pill = (x, y, s, tx, ty, z = 12, c = WHITE, f = '') => { const w = wl(s) * z + 15; return lb(`${tx == null ? '' : `<path d="M${x} ${y}L${tx} ${ty}" stroke="${INK}" stroke-width="1.3"/><circle cx="${tx}" cy="${ty}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`}${R(x - w / 2, y - 10, w, 20, c, 10)}${T(x, f1(y + z * 0.36), s, z, f)}`); };
  const wheel = (x, y, r = 7) => C(x, y, r, '#3f4143') + C(x, y, r * 0.45, '#c9d3d8');
  const bus = (x, y, s, r) => at(x, y, s, `${R(-50, -50, 100, 43, '#2e8a63', 7)}${R(-50, -20, 100, 13, '#226b4c', 4)}${R(-46, -45, 92, 4, '#7fb58f', 2)}${seq(4, i => R(-44 + i * 18, -38, 14, 15, '#d3ecf3', 2))}${R(30, -38, 17, 25, '#d3ecf3', 2)}${R(46, -18, 4, 5, '#f2cf6b', 1)}${wheel(-28, -7)}${wheel(28, -7)}`, r);
  const ship = (x, y, s, r) => at(x, y, s, `${R(-8, -64, 14, 18, '#e5b844', 1)}${R(-8, -60, 14, 4, RED)}${R(-30, -47, 58, 21, WHITE, 2)}${R(12, -47, 16, 21, '#dcd8cc', 2)}${seq(4, i => C(-21 + i * 12, -37, 3.6, '#6a98bd'))}${P('M-50 -27H52L38 0H-38Z', RED)}${P('M22 -27H52L38 0H16Z', '#a64a3a')}${R(-47, -22, 94, 3, '#f3e6d6', 0, 0.7)}`, r);
  const car = (x, y, s) => at(x, y, s, `${P('M-28 -22Q-20 -42 -4 -42H8Q20 -42 30 -22Z', '#4f7fa8')}${P('M-22 -23Q-16 -37 -5 -37H-1V-23ZM3 -37H8Q17 -37 23 -23H3Z', '#d3ecf3')}${P('M-46 -8Q-47 -21 -36 -22L32 -23Q48 -20 47 -8Z', '#6a98bd')}${P('M-46 -8L-46 -13H47V-8Q46 -5 42 -5H-42Q-46 -5 -46 -8Z', '#4f7fa8')}${R(42, -17, 5, 5, '#f2cf6b', 2)}${wheel(-26, -7, 8)}${wheel(26, -7, 8)}`);
  const plane = (x, y, s) => at(x, y, s, `${P('M-48 -36H-38L-26 -20H-42Z', '#4f7fa8')}${P('M2 -24L-12 -40H-5L16 -24Z', '#8db3cd')}${P('M-46 -22Q-20 -27 26 -26Q46 -24 50 -16Q44 -9 24 -9Q-30 -10 -46 -22Z', WHITE)}${P('M-40 -18Q10 -12 50 -16Q44 -9 24 -9Q-26 -10 -40 -18Z', '#d5dee0')}${seq(5, i => C(-16 + i * 9, -20, 2, '#4f7fa8'))}${P('M36 -23Q43 -21 46 -18H36Z', '#4f7fa8')}${P('M0 -15H18L-6 3H-15Z', '#6a98bd')}`);
  const train = (x, y, s) => at(x, y, s, `${R(-50, -48, 100, 41, '#e5b844', 5)}${R(-50, -20, 100, 5, RED)}${R(-50, -15, 100, 8, '#c49a3c', 2)}${seq(4, i => R(-43 + i * 23, -41, 17, 16, '#d3ecf3', 2))}${wheel(-34, -5, 5)}${wheel(-20, -5, 5)}${wheel(20, -5, 5)}${wheel(34, -5, 5)}`);
  const pillMed = (x, y, s = 1, r = -20) => at(x, y, s, `${P('M0 -5H-7A5 5 0 0 0 -7 5H0Z', WHITE)}${P('M0 -5H7A5 5 0 0 1 7 5H0Z', '#e08a96')}${P('M-11.500 2Q-10 5 -7 5H7Q10 5 11.500 2Z', '#6b4a45', ' opacity=".2"')}`, r);
  const band = (y, h, c, s, z = 13, f = WHITE) => R(0, y, 320, h, c) + lb(T(160, y + h / 2 + z * 0.36, s, z, f, 'middle', 700));
  const RED = '#c9634e';
  const sick = (x, y, s, o = {}) => head(x, y, s, { skin: SICK, eye: 'down', mouth: 'wave', blush: '#a9b86a', extra: wry, ...o });
  // ちいさな ひと（(x, y) は 足もと）。k は かみ、q で あおい かお
  const mini = (x, y, s, c, k = '#5a4334', q = 0, more = '') => at(x, y, s, `${P('M-6 -14H6L5 0H.8L0 -9L-.8 0H-5Z', '#4f5f70')}${P('M-8 -12Q-9 -26 0 -26T8 -12Z', c)}${C(0, -32, 8, q ? SICK[0] : SK[0])}${P('M-8.500 -31Q-9 -41 0 -41T8.500 -31Q4 -36 -8.500 -31Z', k)}${L('M-3 -31h.1M3 -31h.1', INK, 2)}${L(q ? 'M-3 -27q1.500 -2 3 0t3 0' : 'M-2.500 -28Q0 -25.500 2.500 -28', INK, 1.1)}${more}`);
  const txt = (x, y, s, z = 13, f = INK, a = 'middle', w = 700) => lb(T(x, y, s, z, f, a, w));
  const sea = (y, c, a = 9, b = 400, n = 5) => { const w = 320 / n / 2; return P(`M0 ${y}q${w / 2} ${-a} ${w} 0${seq(n * 2 - 1, () => `t${w} 0`)}V${b}H0Z`, c); };
  const foam = (d, c = '#a8cbe0') => L(d, c, 3);
  const win = (x, y, w, h, c = '#cfe6ea') => R(x - 5, y - 5, w + 10, h + 10, '#b99b76', 4) + R(x, y, w, h, c, 2);
  // むかしの きしゃ：えんとつの ある きかんしゃと きゃくしゃ
  const loco = (x, y, s) => at(x, y, s, `${P('M-6 -58Q-18 -72 -4 -78Q0 -92 16 -84Q32 -92 36 -78Q22 -70 14 -72Q6 -62 -6 -58Z', '#eef0ec')}${R(-12, -52, 11, 24, '#3f4a52')}${R(-16, -56, 19, 6, '#5d6c75', 2)}${R(-24, -34, 58, 24, '#4a5a64', 6)}${R(-22, -32, 54, 6, '#71838d', 3)}${R(26, -54, 32, 44, RED, 2)}${R(48, -54, 10, 44, '#a64a3a')}${R(22, -58, 40, 6, '#7d352a', 2)}${R(32, -46, 16, 15, '#d3ecf3', 2)}${C(8, -41, 5, '#e0ba57')}${P('M-26 -10L-38 0H-24Z', '#7d352a')}${wheel(-12, -8, 8)}${wheel(8, -8, 8)}${wheel(42, -8, 8)}`);
  const coach = (x, y, s, c = '#8a5a35', d = '#6b4327') => at(x, y, s, `${R(-46, -52, 92, 6, d, 3)}${R(-43, -47, 86, 39, c)}${R(-43, -20, 86, 12, d)}${seq(4, i => R(-38 + i * 20, -41, 15, 17, '#d3ecf3', 2))}${wheel(-28, -6, 6)}${wheel(28, -6, 6)}`);
  // むかしの ほかけぶね
  const sail = (x, y, s, r = 0) => at(x, y, s, `${R(-2, -62, 4, 54, '#8a6449')}${P('M4 -60Q36 -40 32 -14H4Z', '#fbf3df')}${P('M20 -46Q36 -36 32 -14H22Q26 -30 20 -46Z', '#dccfae')}${P('M-4 -54Q-28 -34 -26 -14H-4Z', '#e6b0a2')}${P('M-42 -10H42Q36 10 24 12H-24Q-38 8 -42 -10Z', '#a8764c')}${P('M-38 0H38Q34 10 24 12H-24Q-34 9 -38 0Z', '#7f5636')}${R(-42, -11, 84, 3, '#c9985f', 1)}`, r);
  // ききゅう
  const balloon = (x, y, s) => at(x, y, s, `${P('M0 -74C26 -74 36 -54 34 -40C32 -24 16 -14 10 -4H-10C-16 -14 -32 -24 -34 -40C-36 -54 -26 -74 0 -74Z', '#e5b844')}${P('M0 -74C12 -74 14 -50 12 -34C10 -18 6 -12 4 -4H-4C-6 -12 -10 -18 -12 -34C-14 -50 -12 -74 0 -74Z', RED)}${P('M0 -74C26 -74 36 -54 34 -40C32 -24 16 -14 10 -4H4C18 -20 28 -46 0 -74Z', '#8a5a35', ' opacity=".2"')}${L('M-9 -4L-7 10M9 -4L7 10', '#7a5a3a', 1.6)}${R(-10, 10, 20, 13, '#b0835a', 2)}${R(3, 10, 7, 13, '#8f6641', 2)}`);
  const mount = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-62 0L-26 -44L4 0Z" fill="#9cc2a8"/><path d="M-26 -44L4 0H-14Z" fill="#82ad92"/><path d="M-34 0L14 -66L62 0Z" fill="#5f9f7f"/><path d="M14 -66L62 0H28Z" fill="#4a8468"/><path d="M14 -66L27 -48L19 -51L12 -45L5 -51L1 -48Z" fill="${WHITE}"/></g>`;

  // ================= れきし =================
  add('msh-irwin', '320 232', '1881ねん、アーウィンが ふなよいや きしゃよいを まとめて「モーション シックネス（うごきの びょうき）」と よんだ', `${bg(232, '#cfe3e4')}
    ${clip('msh-irwin-a', 0, 0, 158, 122, `${R(0, 0, 158, 122, '#c5e2ec')}${sun(24, 24, 10)}${P('M0 84Q30 66 70 82T158 74V122H0Z', '#8fb9d6')}${ship(104, 98, 1, -8)}${P('M0 98Q40 84 80 98T158 94V122H0Z', '#6a98bd')}${foam('M16 110q10 -7 20 0M104 108q10 -7 20 0')}${C(27, 68, 20, WHITE)}${sick(27, 70, .27, { hair: 'k', body: false })}`)}
    ${clip('msh-irwin-b', 162, 0, 158, 122, `${R(162, 0, 158, 122, '#dbe7d3')}${P('M162 74Q210 44 262 66T320 56V122H162Z', '#a9cba0')}${loco(206, 100, .78)}${coach(290, 100, .86)}${C(297, 46, 20, WHITE)}${sick(297, 48, .27, { hair: 'c', style: 'bob', body: false })}${R(162, 99, 158, 5, '#7d8a8f')}${R(162, 104, 158, 18, '#b99b76')}`)}
    ${R(158, 0, 4, 122, WHITE)}${R(0, 122, 320, 110, '#b98d61')}${R(0, 122, 320, 6, '#d8b287')}${L('M0 176H30M286 196H320M0 214H52', '#a67b50', 2)}
    ${P('M44 146L272 140L280 216L50 220Z', '#8f6641', ' opacity=".5"')}${P('M42 142L270 138L276 212L46 216Z', '#fbf3df')}${P('M42 142L270 138L271 146L42 150Z', '#e6d9b8')}
    ${arrow(108, 144, 160, 26)}${arrow(212, 144, 200, 26)}
    ${P('M262 200L304 150L310 155L269 206L260 209Z', '#4f7fa8')}${P('M262 200L269 206L260 209Z', INK)}
    ${txt(158, 178, 'うごきの びょうき', 19)}${txt(158, 201, '1881ねん', 14, '#8a5a35')}
    ${pill(78, 16, 'ふなよい', null, null, 13)}${pill(222, 16, 'きしゃよい', null, null, 13)}`);

  {
    const swirl = '<path d="M-19 3m-1 0a3 3 0 1 1 3 3a6 6 0 1 1 6 -6M19 3m-1 0a3 3 0 1 1 3 3a6 6 0 1 1 6 -6" stroke="#3a3833" stroke-width="2.600" fill="none" stroke-linecap="round"/>';
    const stool = (x, c) => `${E(x, 148, 32, 5, '#2a2924', ' opacity=".14"')}${R(x - 3, 126, 6, 18, '#6d7a80')}${P(`M${x - 20} 148Q${x} 136 ${x + 20} 148Z`, '#4a5a64')}${R(x - 24, 122, 48, 9, c, 4)}`;
    const spin = x => L(`M${x - 48} 100Q${x} 126 ${x + 46} 102`, '#e09d62', 4) + P(`M${x + 53} 95L${x + 51} 110L${x + 39} 102Z`, '#e09d62');
    const dots = (n, x0, y0, col, p, c, w, skip) => L(seq(n, i => i === skip ? '' : `M${f1(x0 + (i % col) * p)} ${f1(y0 + Math.floor(i / col) * p)}h.1`), c, w);
    const kid = (i, ok) => { const x = 184 + (i % 5) * 26, y = 181 + Math.floor(i / 5) * 25; return C(x, y, 9, ok ? '#5f9f7f' : RED) + (ok ? L(`M${x - 3} ${y - 1.500}h.1M${x + 3} ${y - 1.500}h.1`, WHITE, 2.6) + L(`M${x - 3} ${y + 3}q3 2.500 6 0`, WHITE, 1.500) : L(`M${x - .5} ${y}a2 2 0 1 1 2 2a4 4 0 1 1 3.500 -4`, WHITE, 1.700)); };
    add('msh-james', '320 270', '1882ねん ジェームズの しらべ。ハーバードの がくせいと せんせい 200にんで めが まわらなかったのは 1にん だけ。みみの きこえない こども 519にんは、めが まわらない か すこし だけの こが おおかった', `${bg(270, '#e9dcc6')}${R(162, 0, 158, 270, '#d9e4d6')}${R(0, 118, 162, 152, '#cfae84')}${R(162, 118, 158, 152, '#b3c7ac')}${R(0, 115, 320, 4, WHITE)}
      ${stool(80, '#a64a3a')}${stool(241, '#4f7fa8')}
      ${head(80, 74, .4, { eye: 'none', mouth: 'wave', hair: 'k', top: '#5d6c75', topD: '#4a5760', extra: swirl, rot: 8 })}${head(241, 74, .4, { top: '#e5b844', topD: '#c99a35', style: 'long', hair: 'c' })}
      ${spin(80)}${spin(241)}
      ${dots(200, 13.5, 160, 20, 7, RED, 5.4, 199)}${C(146.5, 223, 4.4, '#2e8a63', ` stroke="${WHITE}" stroke-width="1.500"`)}
      ${seq(10, i => kid(i, ![1, 5, 8].includes(i)))}
      ${txt(80, 17, 'がくせいと せんせい', 13)}${txt(80, 35, '200にん', 14, RED)}${txt(241, 17, 'きこえない こども', 13)}${txt(241, 35, '519にん', 14, '#226b4c')}
      ${pill(80, 250, 'めが まわらない 1にん', 146.500, 223, 12)}${lb(R(172, 225, 138, 37, WHITE, 13) + T(241, 240, 'まわらない・', 12) + T(241, 255, 'すこしが おおい', 12))}`);
  }

  add('msh-barany', '320 226', '1914ねんの ノーベル せいりがく・いがくしょうは、バーラーニの みみの おくの バランスの かかり（ぜんてい）の けんきゅうに。うけとったのは 1915ねん', `${bg(226, '#7a4a45')}${seq(8, i => R(i * 42, 0, 18, 176, '#6a3d3a'))}${R(0, 168, 320, 58, '#c9a27c')}${R(0, 166, 320, 5, '#e6c9a4')}
    ${P('M50 0H66L80 62H68ZM94 0H78L66 62H78Z', '#4f7fa8')}${P('M94 0H86L70 62H78Z', '#e5b844')}${C(73, 98, 41, '#b88f2f')}${C(72, 96, 40, '#e5b844')}${C(72, 96, 33, '#f0cf6c')}${L('M44 82Q50 66 66 64', '#fbeab4', 4)}
    ${txt(72, 94, 'ノーベル', 14, '#6e5210')}${txt(72, 112, 'しょう', 14, '#6e5210')}
    ${head(163, 100, .55, { hair: 'k', top: '#3f4a52', topD: '#2f383f', extra: '<path d="M-17 19Q-8 14 0 18Q8 14 17 19Q10 25 0 22Q-10 25 -17 19Z" fill="#3f3834"/>' })}<path d="M154 141L163 147L172 141L173 153L163 149L153 153Z" fill="${WHITE}"/>
    ${bone(258, 98, 46)}${lab(252, 100, .62)}
    ${P('M126 168H200V226H126Z', '#8f6641')}${P('M120 162H206V171H120Z', '#b0835a')}
    ${pill(258, 24, 'ぜんてい', 253, 111, 13)}${lb(R(4, 186, 118, 34, WHITE, 12) + T(63, 200, '1914ねんの しょう', 12) + T(63, 215, 'うけとりは 1915', 12))}${lb(R(214, 186, 96, 34, WHITE, 12) + T(262, 200, 'ぜんていの', 12) + T(262, 215, 'けんきゅう', 12))}${txt(163, 200, 'バーラーニ', 12.5, WHITE)}`);

  {
    const cs = ['#6a98bd', '#5f9f7f', '#8f83bf', '#e5b844', '#c9634e'], ks = ['#5a4334', '#3f3834', '#7c5238'];
    add('msh-gallaudet-link', '320 230', '1950ねんだいの おわり、みみの おくの バランスの かかりが こわれて いて よわない 11にんの からだを しらべた', `${bg(230, '#c5dbe4')}${cloud(40, 62, .8, '#e6f0f1')}
      ${P('M0 142Q50 108 110 136T230 128T320 136V230H0Z', '#8fb9d6')}
      <g transform="rotate(-6 130 150)">${L('M20 96H232', '#f3ead2', 3)}${seq(6, i => R(20 + i * 42, 96, 2.500, 42, '#f3ead2'))}${seq(5, i => mini(56 + i * 36, 128, 1.02, cs[(i + 2) % 5], ks[i % 3]))}${seq(6, i => mini(38 + i * 36, 150, 1.12, cs[i % 5], ks[(i + 1) % 3]))}${P('M2 136H262L238 192H28Z', '#e9ecea')}${P('M8 154H255L238 192H28Z', '#4f7fa8')}${P('M204 154H255L238 192H190Z', '#3f6c92')}${R(2, 134, 260, 5, WHITE, 2)}</g>
      ${P('M0 176Q40 156 90 172T180 166T270 172T320 166V230H0Z', '#6a98bd')}${foam('M30 190q12 -8 24 0M130 186q12 -8 24 0M212 190q12 -8 24 0')}
      ${P('M268 150H320V230H268Z', '#b0835a')}${R(264, 146, 56, 8, '#d0a87c')}${L('M268 176H320M268 200H320', '#8f6641', 2)}
      ${mini(296, 146, 1.3, '#f4f7f5', '#7a7470', 0, R(-13, -23, 9, 12, '#c99a35', 1) + R(-12, -22, 7, 10, WHITE) + C(-9, -13, 2, SK[0]))}
      ${bone(284, 44, 27)}${lab(281, 45, .36)}${L('M300 26l12 12M312 26l-12 12', WHITE, 7)}${L('M300 26l12 12M312 26l-12 12', RED, 4)}
      ${pill(122, 18, 'ギャローデットの 11にん', null, null, 14)}${pill(150, 213, 'よわない ひとを しらべて わかった', null, null, 13)}`);
  }

  {
    const row = (i, n, name, c, d, ic) => { const y = 62 + i * 42; return `${R(0, y - 19, 320, 38, i % 2 ? '#bcd9e6' : '#d3e6ee')}${ic(24, y)}${lb(T(43, y + 4.5, name, 12.5, INK, 'start'))}${R(156, y - 11, n * 4, 22, c, 3)}${R(156, y + 5, n * 4, 6, d, 3)}${txt(162 + n * 4, y + 5, n + '%', 14, INK, 'start')}`; };
    const cap = (a, b) => (x, y) => at(x, y, 1, `${P('M0 -7H-7A7 7 0 0 0 -7 7H0Z', a)}${P('M0 -7H7A7 7 0 0 1 7 7H0Z', b)}${L('M-7 -3.500H6', WHITE, 2)}`, -25);
    add('msh-pink', '320 226', '1943ねん カナダの ふなよいの くすりの ためし。すいへい 1000にん。くすりなしは 30%、にせの カプセルは 13%、ピンクの カプセルは 6% が ふなよい した', `${bg(226, '#d3e6ee')}
      ${row(0, 30, 'くすり なし', '#7d8a93', '#66727a', (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="#7d8a93" stroke-width="2" stroke-dasharray="3 3"/>`)}${row(1, 13, 'にせの カプセル', '#c4a877', '#a88c5c', cap('#e9dcc0', '#c4a877'))}${row(2, 6, 'ピンクの カプセル', '#dc8496', '#bb6577', cap('#f3c3cc', '#dc8496'))}
      ${sea(178, '#6a98bd', 9)}
      ${sick(276, 138, .42, { hair: 'k', top: '#f4f7f5', topD: '#dbe3e4', extra: wry + `<path d="M-44 -40H44L48 -58Q0 -82 -48 -58Z" fill="${WHITE}"/><path d="M-46 -40H46V-30H-46Z" fill="#3f5a78"/>` })}${P('M250 172L276 190L302 172L304 184L276 200L248 184Z', '#3f5a78')}
      ${sea(188, '#4f7fa8', 6)}${R(0, 0, 320, 40, '#3f5a78')}${txt(160, 17, 'ふなよい した ひと', 14, WHITE)}${txt(160, 33, 'すいへい 1000にん', 12, '#d3e6ee')}
      ${txt(160, 214, 'ベストと ペンフィールド（1943ねん）', 13, WHITE)}`);
  }

  {
    const tram = (x, f, id) => `${clip(id, x, 0, 158, 170, `${R(x, 0, 158, 170, id.endsWith('a') ? '#d5dcd6' : '#cfe6ea')}${seq(3, i => R(x + 4 + i * 54, 44 + (i % 2) * 14, 48, 100, i % 2 ? '#c9a998' : '#b98d7c') + seq(2, j => R(x + 12 + i * 54 + j * 18, 54 + (i % 2) * 14, 10, 12, '#e9dcc6')))}${L(`M${x} 38H${x + 158}M${x + 86} 60L${x + 110} 38`, '#5d6c75', 2.4)}${R(x, 142, 158, 28, '#a3a9a6')}${R(x, 156, 158, 3, '#6d7a80')}${R(x + 10, 58, 138, 9, '#c49a3c', 4)}${R(x + 14, 66, 130, 82, '#e5b844', 4)}${R(x + 14, 126, 130, 9, RED)}${R(x + 14, 135, 130, 13, '#c49a3c', 3)}${R(x + 24, 74, 66, 46, '#5a6f7c', 3)}${R(x + 100, 74, 34, 46, '#d3ecf3', 3)}`)}${clip(id + '2', x + 24, 74, 66, 46, f, 3)}${wheel(x + 42, 150, 9)}${wheel(x + 116, 150, 9)}`;
    const W = { style: 'bob', hair: 'c', top: '#8f83bf', topD: '#6f62a8' };
    add('msh-hives', '320 232', '1947ねん、じんましんの くすりを のんだ おんなの ひとが、いつもは よう ろめんでんしゃで よわなく なった。きもちが わるい かお から にこにこ へ', `${bg(232, '#8f6a4a')}${tram(0, sick(57, 100, .37, W), 'msh-hives-a')}${tram(162, head(219, 100, .37, W), 'msh-hives-b')}${R(158, 0, 4, 170, WHITE)}
      ${C(160, 110, 21, WHITE)}${pillMed(160, 104, 1.1)}${P('M152 114H162V110L171 117L162 124V120H152Z', '#c97f3e')}
      ${pill(79, 18, 'いままで', null, null, 13.5)}${pill(241, 18, 'くすりの あと', null, null, 13.5)}
      ${txt(160, 192, 'じんましんの くすりを のんだら よわない', 13.5, WHITE)}${txt(160, 215, 'ゲイと カーリナーが ためして いた くすり', 12, '#f6e6cf')}`);
  }

  {
    const grid = (x, n, bad) => { const p = i => `M${f1(x + (i % 20) * 6.8)} ${f1(189 + Math.floor(i / 20) * 7)}h.1`; return L(seq(n, i => i < bad ? '' : p(i)), '#f3cfae', 5.6) + (bad ? L(seq(bad, p), '#8fae4a', 5.6) : ''); };
    add('msh-ballou', '320 270', '1948ねん、へいたい 1376にんが ふねで ニューヨーク から ブレーマーハーフェンへ 10にち。くすりを のんだ 134にんは だれも よわず、にせの くすりの 123にんの うち 35にんが よった', `${bg(270, '#cfe3e4')}${cloud(118, 34, .8)}${cloud(224, 26, .6)}
      ${seq(6, i => R(2 + i * 9, [58, 40, 50, 28, 46, 62][i], 8, 80, i % 2 ? '#8797a9' : '#a9b6c4'))}${P('M26 28L30 18L34 28Z', '#a9b6c4')}${P('M0 94H60Q66 104 56 116H0Z', '#8fb08f')}
      ${R(278, 62, 14, 34, '#c98d6e')}${P('M275 63L285 48L295 63Z', '#a64a3a')}${R(293, 70, 22, 26, '#e9dcc6')}${P('M290 71L304 58L318 71Z', '#7d8a93')}${P('M262 94H320V116H268Q258 104 262 94Z', '#8fb08f')}
      ${sea(102, '#6a98bd', 5, 270)}
      ${at(156, 112, 1.05, `${P('M-62 -20H66L54 6H-50Z', '#8797a1')}${P('M34 -20H66L54 6H28Z', '#6d7c86')}${R(-34, -38, 60, 18, '#d5dcdc', 2)}${R(8, -38, 18, 18, '#b7c1c3', 2)}${R(-8, -56, 15, 18, '#c49a3c', 1)}${seq(6, i => C(-28 + i * 9, -29, 2.400, '#4f7fa8'))}${R(-48, -46, 2.500, 26, '#6d7c86')}${R(44, -46, 2.500, 26, '#6d7c86')}`)}
      ${sea(116, '#4f7fa8', 5, 270, 6)}${L('M90 140H244', WHITE, 3.4, ' stroke-dasharray="1 8"')}${P('M242 133L254 140L242 147Z', WHITE)}
      ${lb(T(6, 134, 'ニューヨーク', 12, WHITE, 'start', 700) + T(316, 129, 'ブレーマーハーフェン', 11.5, WHITE, 'end', 700))}${pill(156, 152, '10にちの こうかい', null, null, 12.5)}
      ${R(4, 164, 154, 102, '#3a6285', 9)}${R(162, 164, 154, 102, '#8a6a58', 9)}${txt(81, 180, 'くすり 134にん', 12.5, WHITE)}${txt(239, 180, 'にせの くすり 123にん', 12.5, WHITE)}
      ${grid(16.500, 134, 0)}${grid(174.500, 123, 35)}${pill(81, 251, 'よった ひと 0にん', null, null, 13)}${pill(239, 251, 'よった ひと 35にん', null, null, 13)}`);
  }

  {
    const box = (x, y, w, h, c, d, l, name) => `${E(x + w / 2 + 6, y + h, w / 2 + 6, 5, '#2a2924', ' opacity=".18"')}${P(`M${x} ${y}L${x + 10} ${y - 10}H${x + w + 10}L${x + w} ${y}Z`, l)}${P(`M${x + w} ${y}L${x + w + 10} ${y - 10}V${y + h - 10}L${x + w} ${y + h}Z`, d)}${R(x, y, w, h, c)}${R(x, y + 40, w, 5, l)}${txt(x + w / 2, y + 27, name, 16, WHITE)}`;
    add('msh-japan', '320 226', 'にほんでは、1952ねんに エーザイが トラベルミンを、1953ねんに たいしょうせいやくが センパアを うりはじめた', `${bg(226, '#e8dfca')}${R(0, 0, 320, 6, '#8a6449')}
      ${R(14, 46, 292, 5, '#a67b50')}${seq(13, i => R(20 + i * 22, 24 + (i % 3) * 3, 14, 22 - (i % 3) * 3, ['#8fb7cf', '#a9764c', '#d9b48a', '#9fc4a4'][i % 4], 2) + R(23 + i * 22, 20 + (i % 3) * 3, 8, 5, '#f3ead2', 1))}
      ${R(0, 148, 320, 78, '#a8764c')}${R(0, 142, 320, 8, '#d0a87c')}${seq(5, i => R(i * 66 + 4, 156, 58, 70, '#996841', 3))}
      ${box(16, 78, 122, 66, '#4f7fa8', '#3a6285', '#9cc3dc', 'トラベルミン')}${box(176, 78, 122, 66, '#2e8a63', '#226b4c', '#93c7a9', 'センパア')}
      ${bus(56, 143, .24)}${car(104, 143, .24)}${ship(214, 143, .24)}${plane(262, 141, .26)}
      ${lb(R(12, 164, 134, 42, WHITE, 12) + T(79, 181, '1952ねん', 14, '#3a6285', 'middle', 700) + T(79, 198, 'エーザイ', 12) + R(174, 164, 134, 42, WHITE, 12) + T(241, 181, '1953ねん', 14, '#226b4c', 'middle', 700) + T(241, 198, 'たいしょうせいやく', 12))}`);
  }

  add('msh-patch', '320 222', '1979ねん、アメリカで みみの うしろに はる よいどめが はじめて みとめられた', `${bg(222, '#c5e2ec')}${sun(26, 28, 11)}${cloud(286, 60, .7)}${sea(112, '#8fb9d6', 6, 170)}${sea(128, '#6a98bd', 6, 175, 4)}${foam('M190 144q12 -8 24 0M262 150q12 -8 24 0')}
    ${ship(266, 114, .5)}
    ${R(0, 170, 320, 52, '#b98d61')}${R(0, 160, 320, 5, WHITE)}${seq(8, i => R(10 + i * 43, 164, 4, 12, WHITE))}${R(0, 174, 320, 3, '#d8b287')}
    ${side(112, 98, 1.12, { hair: 'k', top: '#5f9f7f', topD: '#4a8468', extra: `<path d="M-19 0C-34 2 -40 16 -36 30C-33 40 -26 45 -16 42L-6 27Q-20 26 -20 12Z" fill="${SK[0]}"/><path d="M-36 30C-33 40 -26 45 -16 42L-12 33Q-26 38 -36 30Z" fill="${SK[1]}"/><circle cx="-26" cy="21" r="7.500" fill="#c9a877"/><circle cx="-26.500" cy="20.500" r="7" fill="#f7ecd2"/>` })}
    ${pill(47, 200, 'はる くすり', 82.900, 121, 13)}${lb(R(190, 176, 122, 40, WHITE, 13) + T(251, 193, 'アメリカで', 13) + T(251, 209, 'みとめられた', 13))}${txt(260, 24, '1979ねん', 17, '#3a6285')}`);

  {
    const sig = (d, c) => `<path d="${d}" stroke="${WHITE}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="1 7"/>`;
    const tip = (x, y, r, c) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 -9L8 5H-8Z" fill="${c}" stroke="${WHITE}" stroke-width="1.500"/>`;
    add('msh-reason', '320 256', 'かんかくの くいちがい せつ。め・みみの おく・からだの かんじの しらせが、のうの「いつもなら こう なるはず」と あわないと よう', `${bg(256, '#dfe8d9')}${win(210, 78, 96, 72, '#c5e2ec')}${P('M210 128Q232 104 256 122T306 114V150H210Z', '#a9cba0')}${P('M210 140Q246 124 306 138V150H210Z', '#76aa77')}${R(0, 216, 320, 40, '#4a8468')}
      ${R(-10, 96, 66, 124, '#8f83bf', 14)}${R(-10, 96, 20, 124, '#6f62a8', 8)}
      ${side(118, 116, .92, { skin: SICK, eye: 'down', mouth: queasy, top: '#e5b844', topD: '#c99a35' })}
      ${brain(114, 80, .86)}
      ${sig('M141 118Q146 100 136 95', '#4f7fa8')}${tip(134, 92, -45, '#4f7fa8')}${bone(98, 137, 15)}${lab(97, 138, .19)}${sig('M100 116L106 104', '#5f9f7f')}${tip(107, 101, 25, '#5f9f7f')}${sig('M140 200C194 180 192 102 152 84', '#c97f3e')}${tip(150, 82, -62, '#c97f3e')}
      ${bub(236, 34, 154, ['いつもなら', 'こう なるはず'], 142, 72, INK, 14)}${txt(48, 66, '？', 34, RED)}
      ${pill(204, 172, 'め', 141, 118, 13)}${pill(44, 160, 'みみの おく', 92, 142, 12.5)}${pill(236, 200, 'からだの かんじ', 140, 200, 12.5)}
      ${txt(160, 241, 'しらせが あわないと よう', 15, WHITE)}`);
  }

  add('msh-treisman', '320 232', '1977ねん トレイズマンの「どく」の かせつ。のりものよいは、もともと どくを たべた ときの からだの はんのう という かんがえ', `
    ${clip('msh-treisman-a', 0, 0, 158, 188, `${R(0, 0, 158, 188, '#b9d3b4')}${tree(20, 120, 2, '#4a8468')}${tree(140, 116, 2.200, '#5f9f7f')}${P('M0 114Q80 96 158 116V188H0Z', '#76aa77')}${sick(104, 106, .56, { style: 'curl', hair: 'k', top: '#c2a56e', topD: '#a3874f' })}
      ${E(40, 170, 28, 5, '#2a2924', ' opacity=".18"')}${P('M33 132H47L51 168Q40 174 29 168Z', '#f6f1e4')}${P('M42 132H47L51 168Q46 171 41 171Z', '#d9cfb4')}${P('M8 136Q10 100 40 100T72 136Q40 146 8 136Z', RED)}${P('M50 102Q70 108 72 136Q62 140 50 141Q62 124 50 102Z', '#a64a3a')}${C(26, 118, 5, WHITE)}${C(44, 111, 4, WHITE)}${C(54, 127, 5, WHITE)}${C(36, 131, 3.500, WHITE)}`)}
    ${clip('msh-treisman-b', 162, 0, 158, 188, `${R(162, 0, 158, 188, '#c8d3da')}${R(172, 42, 138, 90, '#5d6c75', 10)}${R(177, 47, 128, 80, '#cfe6ea', 7)}${P('M177 104Q210 82 250 98T305 92V127H177Z', '#8fbf8a')}${R(270, 88, 46, 100, '#8f83bf', 10)}${R(300, 88, 20, 100, '#6f62a8', 8)}${sick(232, 108, .5, { hair: 'c', style: 'bob', top: '#6a98bd', topD: '#4f7b9e' })}${R(162, 164, 158, 24, '#6d7a8b')}`)}
    ${R(158, 0, 4, 188, WHITE)}${C(160, 108, 19, WHITE)}${txt(160, 118, '＝', 24, RED)}
    ${pill(79, 20, 'どくきのこ', null, null, 14)}${pill(241, 20, 'のりもの', null, null, 14)}${pill(79, 174, 'はきけで まもる', null, null, 12.5)}${pill(241, 174, 'おなじ はんのう？', null, null, 12.5)}
    ${R(0, 188, 320, 44, '#4a8468')}${txt(160, 215, 'いちばん ささえられて いる かせつ', 14.5, WHITE)}`);

  {
    const koi = (x, y, r, c, d, l) => at(x, y, 1.12, `${P('M-36 0Q-52 -16 -62 -14Q-54 -2 -62 14Q-50 14 -36 2Z', d)}${P('M-8 -12Q4 -24 14 -19L16 -9Z', d)}${P('M4 11Q-2 22 -10 23L-6 10ZM-20 8L-28 17L-30 5Z', d)}${P('M-40 0Q-16 -17 12 -14Q32 -11 40 1Q30 13 10 14Q-18 14 -40 0Z', c)}${P('M-40 0Q0 6 40 1Q30 13 10 14Q-18 14 -40 0Z', l)}${L('M-24 -2q3 -3 6 0M-14 -4q3 -3 6 0M-4 -5q3 -3 6 0M-14 3q3 -3 6 0M-4 3q3 -3 6 0', d, 1.600)}${L('M17 -11Q23 0 17 11', d, 2)}${C(28, -3, 2.800, INK)}${C(27.200, -4, 1, WHITE)}${L('M37 5q5 2 5 6M33 8q3 3 2 6', d, 1.700)}`, r);
    add('msh-koi', '320 240', '1992ねん、もうり まもるさんと いっしょに 2ひきの コイが スペースシャトルで うちゅうへ。1ぴきは ふつう、1ぴきは みみの おくの じせきを とりのぞいて あった', `${bg(240, '#d5dcdf')}${R(0, 0, 320, 8, '#b5bfc4')}${seq(4, i => R(4 + i * 80, 12, 72, 66, '#e4e9ea', 5))}
      ${C(56, 47, 32, '#8797a1')}${clip('msh-koi-w', 29, 20, 54, 54, `${R(29, 20, 54, 54, '#26324a')}${C(70, 84, 38, '#6a98bd')}${P('M44 58Q56 48 66 56T84 54V60Q66 64 44 58Z', '#8fbf8a')}${L('M36 28h.1M50 36h.1M74 27h.1M40 48h.1', WHITE, 2)}`, 27)}
      ${R(6, 92, 308, 104, '#7d8a93', 10)}${R(14, 100, 142, 88, '#a8d3e2', 7)}${R(164, 100, 142, 88, '#a8d3e2', 7)}${P('M14 172Q50 164 86 172T156 170V181Q156 188 149 188H21Q14 188 14 181ZM164 172Q200 164 236 172T306 170V181Q306 188 299 188H171Q164 188 164 181Z', '#8cc0d4')}${L('M22 108V150M172 108V150', WHITE, 3, ' opacity=".7"')}${L('M36 160h.1M142 112h.1M134 118h.1M290 162h.1M296 154h.1M180 114h.1', WHITE, 5, ' opacity=".7"')}
      ${koi(92, 140, -5, '#e8944f', '#c46a2e', '#f0b27c')}${koi(242, 140, -5, '#f2e4bd', '#c9ab66', '#fbf3df')}
      ${C(288, 116, 13, WHITE)}${P('M281 116a7 5 0 1 0 14 0a7 5 0 1 0 -14 0', '#d9cfb4')}${L('M281 109l14 14M295 109l-14 14', RED, 3)}
      ${at(254, 50, 1, `${L('M-14 10L-30 0M14 10L30 -4', '#4f7fa8', 8)}${C(-32, -1, 4, SK[0])}${C(32, -6, 4, SK[0])}${L('M-5 26L-10 42M6 26L12 41', '#3f6c92', 9)}${R(-14, 2, 28, 29, '#4f7fa8', 9)}${R(4, 9, 7, 5, WHITE, 1)}${C(7.500, 11.500, 1.700, RED)}`, 12)}${head(258, 34, .3, { hair: 'k', body: false, rot: 8 })}
      ${pill(145, 33, 'もうり まもるさん', null, null, 12.5)}${pill(85, 181, 'ふつうの コイ', null, null, 12.5)}${pill(235, 181, 'じせきを とった コイ', null, null, 12)}
      ${R(0, 204, 320, 36, '#3f5a78')}${txt(160, 227, '1992ねん スペースラブ・ジェイ', 14.5, WHITE)}`);
  }

  {
    const bust = (x, y, s, c, k, more = '') => at(x, y, s, `${P('M-15 24Q-15 8 0 8T15 24Z', c)}${C(0, -3, 10.500, SK[0])}${P('M-11.500 -1Q-13 -16 0 -16T11.500 -1Q8 -8 3 -9Q-6 -8 -11.500 -1Z', k)}${L('M-4 -2h.1M4 -2h.1', INK, 2.600)}${L('M-3 3Q0 5.500 3 3', INK, 1.300)}${more}`);
    const must = k => P('M-5 2Q0 -1 5 2Q0 4.500 -5 2Z', k), wig = P('M-12 -4Q-17 0 -14 7Q-9 8 -10 0ZM12 -4Q17 0 14 7Q9 8 10 0Z', '#e6e2d6');
    const pigeon = P('M-14 7Q-6 -6 2 -7Q3 -13 9 -12Q13 -11 13 -7L17 -5L12 -4Q12 6 2 8Z', '#8797a9') + L('M0 8v5M4 8v5', '#cf6a4c', 1.800) + C(9, -8, 1.300, INK);
    const N = [['エラズマス', 'めの せつ', '#c9b0a8', b => b(0, 1, '#7a4f45', '#e6e2d6', wig), P('M-14 0Q0 -13 14 0Q0 13 -14 0Z', WHITE) + C(0, 0, 6, '#6a98bd') + C(0, 0, 2.800, INK)],
      ['フルーラン', 'ハトの じっけん', '#b4d3c0', b => b(0, 1, '#4a5a64', '#7a7470'), pigeon],
      ['アーウィン', 'なまえ', '#cdc6e2', b => b(0, 1, '#6f62a8', '#5a4334', must('#5a4334')), P('M-13 -7H13V8H-13Z', '#fbf3df') + L('M-9 -2H9M-9 3H4', '#8a6449', 1.800)],
      ['ジェームズ', 'きこえない こ', '#efcfae', b => b(0, 1, '#a86a3c', '#6b4327', P('M-9 1Q0 -2 9 1Q9 10 0 12T-9 1Z', '#6b4327') + L('M-2.500 4h5', '#f3cfae', 1.600)), P('M-6 9C-10 -2 -9 -13 1 -13C11 -13 12 -3 7 2C4 5 5 11 0 12Q-4 13 -6 9Z', '#f3cfae') + L('M-3 -3Q-2 -9 2 -8.500T5 -2Q1 0 1 4', '#cf9a76', 1.800)],
      ['バーラーニ', 'ノーベルしょう', '#b9d0e0', b => b(0, 1, '#3f4a52', '#3f3834', must('#3f3834')), P('M-7 -14H7L4 -3H-4Z', '#4f7fa8') + C(0, 4, 9, '#e5b844') + C(0, 4, 5.500, '#f0cf6c')],
      ['ベストたち', 'ピンクの カプセル', '#e6cccc', b => b(-8, .78, '#5d6c75', '#7c5238') + b(9, .78, '#4a8468', '#3f3834'), pillMed(0, 0, 1.250)],
      ['ゲイたち', 'ふねで ためす', '#afc6d8', b => b(-8, .78, '#f4f7f5', '#7a7470') + b(9, .78, '#f4f7f5', '#5a4334'), ship(0, 13, .34)],
      ['トレイズマン', 'どくの せつ', '#c0d8c0', b => b(0, 1, '#c99a35', '#5a4334', '<circle cx="-4" cy="-2" r="3.600" fill="none" stroke="#3a3833"/><circle cx="4" cy="-2" r="3.600" fill="none" stroke="#3a3833"/>'), P('M-4 0H4L5 12H-5Z', '#f6f1e4') + P('M-13 1Q-12 -13 0 -13T13 1Q0 5 -13 1Z', RED) + C(-5, -5, 2, WHITE) + C(4, -7, 2, WHITE)]];
    add('msh-people', '320 330', 'すこしずつ いまの かたちに した ひとたち。エラズマス・ダーウィン、フルーラン、アーウィン、ジェームズ、バーラーニ、ベストと ペンフィールド、ゲイと カーリナー、トレイズマン', `${bg(330, '#cfd9cf')}${R(0, 300, 320, 30, '#a8764c')}${R(0, 296, 320, 5, WHITE)}
      ${N.map(([n, d, c, b, ic], i) => { const x = 6 + (i % 2) * 157, y = 8 + Math.floor(i / 2) * 72; return at(x, y, 1, `${R(0, 0, 151, 64, '#f3ead2', 8)}${R(5, 7, 44, 50, '#b88f2f', 3)}${R(8.500, 10.500, 37, 43, c)}${b((dx, s, a, k, m) => bust(27 + dx, 53.500 - 24 * s, s, a, k, m))}${at(136, 19, .8, ic)}${lb(T(52, 24, n, n.length > 5 ? 11.5 : 12.5, INK, 'start', 700) + T(52, 51, d, 11.5, INK, 'start'))}`); }).join('')}
      ${txt(160, 320, 'すこしずつ わかって きた', 13, WHITE)}`);
  }

  {
    const box = (x, y, c, d, l, who) => `${P(`M${x} ${y}l7 -7h68l-7 7Z`, l)}${P(`M${x + 68} ${y}l7 -7v78l-7 7Z`, d)}${R(x, y, 68, 78, c)}${txt(x + 34, y + 20, who, 12, WHITE)}${R(x + 8, y + 50, 52, 20, WHITE, 3)}${txt(x + 34, y + 64.500, '？さい〜', 11.5)}`;
    add('msh-look', '320 262', 'みてみよう。ドラッグストアの よいどめの たなで、おとなようと こどもようの はこの「なんさいから」の ところを くらべる。てに とらずに みるだけ', `${bg(262, '#e4ece4')}${R(0, 0, 320, 30, '#5f9f7f')}${txt(160, 20, 'よいどめ', 14, WHITE)}
      ${R(0, 134, 320, 9, '#b99b76')}${R(0, 143, 320, 5, '#96794f')}${R(0, 30, 6, 210, '#b99b76')}${R(314, 30, 6, 210, '#b99b76')}${R(0, 222, 320, 40, '#4a8468')}
      ${[[10, '#8fb7cf', '#6f98b3'], [285, '#a9cba0', '#86ab7f']].map(([x, c, d]) => R(x, 70, 25, 64, c, 2) + R(x + 18, 70, 7, 64, d, 2)).join('')}
      ${box(78, 56, '#4f7fa8', '#3a6285', '#9cc3dc', 'おとなよう')}${box(178, 56, '#dc9a4e', '#b57836', '#f0c48c', 'こどもよう')}
      <ellipse cx="112" cy="116" rx="33" ry="15" fill="none" stroke="${RED}" stroke-width="3"/><ellipse cx="212" cy="116" rx="33" ry="15" fill="none" stroke="${RED}" stroke-width="3"/>
      ${back(50, 202, .5, { top: '#6a98bd', topD: '#4f7b9e', hair: 'k' })}${back(264, 212, .42, { rot: -6 })}
      ${pill(160, 166, 'なんさいから？', null, null, 13)}${L('M136 153L122 137M180 153L196 137', RED, 2.500)}
      ${txt(160, 247, 'くらべる・みるだけ', 15, WHITE)}`);
  }

  // ================= ことば =================
  add('msw-nausea', '320 270', 'ことばの たび。ギリシャごの ナウスィア（ふねの びょうき）→ ラテンごの ナウセア（ふなよい）→ えいごの ノーズィア（はく こと、はきけ）。1400ねんだいの はじめ から', `${bg(270, '#f0d9b8')}${R(0, 90, 320, 90, '#e6cfd0')}${R(0, 180, 320, 90, '#cfe3e4')}
    ${sea(68, '#8fb9d6', 5, 90)}${sea(158, '#7fa8cc', 5, 180)}${sea(248, '#6a98bd', 5, 270)}
    ${P('M0 90V62Q30 48 62 60T104 90Z', '#c9b184')}${P('M14 34L44 18L74 34Z', '#fbf3df')}${R(16, 34, 56, 5, '#e6d9b8')}${seq(5, i => R(19 + i * 11.500, 39, 6, 24, WHITE) + R(23 + i * 11.500, 39, 2, 24, '#d9cfb4'))}${R(12, 62, 64, 5, '#e6d9b8')}
    ${P('M0 180V156Q40 144 84 156L104 180Z', '#b9a184')}${P('M8 158V122Q44 104 82 122V158Z', '#dfc39a')}${P('M60 113Q74 117 82 122V158H60Z', '#c4a376')}${seq(4, i => P(`M${13 + i * 17} 158V146a5.500 6 0 0 1 11 0V158ZM${13 + i * 17} 139V131a5.500 5 0 0 1 11 0V139Z`, '#7f5f45'))}
    ${P('M0 270V244Q40 234 84 244L104 270Z', '#76aa77')}${R(34, 206, 18, 42, '#d9b87c')}${R(46, 206, 6, 42, '#b8955a')}${P('M32 206L43 188L54 206Z', '#5d6c75')}${C(43, 216, 6, WHITE)}${L('M43 212V216H46', INK, 1.300)}${R(4, 228, 30, 20, '#d9b87c')}${R(52, 228, 34, 20, '#c9a567')}${seq(3, i => R(8 + i * 9, 233, 4, 8, '#6d5a40') + R(57 + i * 10, 233, 4, 8, '#6d5a40'))}
    ${sail(130, 76, .62, -4)}${sail(130, 166, .62, 4)}${ship(130, 256, .5, -4)}
    ${[['ギリシャご', 'ナウスィア', 'ふねの びょうき', '#a86a3c'], ['ラテンご', 'ナウセア', 'ふなよい', '#6f62a8'], ['えいご', 'ノーズィア', 'はきけ', '#226b4c']].map(([a, b, c, k], i) => `${R(174, 8 + i * 90, 138, 66, WHITE, 11)}${lb(T(243, 23 + i * 90, a, 11.5, k) + T(243, 45 + i * 90, b, 18, INK, 'middle', 700) + T(243, 65 + i * 90, c, 13))}`).join('')}
    ${arrow(243, 96, 180, 14)}${arrow(243, 186, 180, 14)}${txt(228, 265, '1400ねんだい はじめ から', 12, WHITE)}`);

  add('msw-not-only-sea', '320 226', 'えいごの ノーズィアは、ごげんと ちがって、ふなよいだけを さす ことばとして つかわれた ことは ないらしい。ふねでも くるまでも、ふつうの はきけ', `${bg(226, '#cfe3e4')}
    ${clip('msw-not-only-sea-a', 0, 0, 105, 178, `${R(0, 0, 105, 178, '#c5e2ec')}${cloud(80, 58, .6)}${sea(118, '#8fb9d6', 6, 178)}<g transform="rotate(-7 52 130)">${sick(54, 92, .4, { hair: 'k', top: '#c9634e', topD: '#a64a3a' })}${P('M-8 122H112L98 156H12Z', '#a8764c')}${P('M-4 138H106L98 156H12Z', '#7f5636')}${R(-8, 120, 120, 5, '#c9985f')}</g>${sea(150, '#6a98bd', 6, 178, 6)}`)}
    ${clip('msw-not-only-sea-b', 108, 0, 104, 178, `${R(108, 0, 104, 178, '#dbe7d3')}${P('M108 104Q150 78 212 100V178H108Z', '#a9cba0')}${R(108, 142, 104, 36, '#8d9698')}${P('M112 112Q116 52 148 50H184Q206 56 212 112Z', '#4f7fa8')}${P('M120 112Q124 60 148 58H184Q200 62 206 112Z', '#d3ecf3')}${sick(160, 94, .36, { hair: 'c', style: 'bob', top: '#e5b844', topD: '#c99a35' })}${R(100, 108, 120, 40, '#6a98bd')}${R(100, 132, 120, 16, '#4f7fa8')}${R(150, 116, 18, 4, '#3a6285', 2)}${wheel(122, 150, 14)}${wheel(204, 150, 14)}`)}
    ${clip('msw-not-only-sea-c', 215, 0, 105, 178, `${R(215, 0, 105, 178, '#efe0cf')}${R(215, 136, 105, 42, '#c9a27c')}${win(272, 50, 36, 34, '#3f5a78')}${C(296, 62, 5, '#f2cf6b')}${R(214, 82, 8, 80, '#8f6641', 3)}${P('M222 100Q226 88 250 90T282 104V140H222Z', WHITE)}${sick(252, 104, .38, { style: 'curl', top: '#e6ecea', topD: '#cfd9d8' })}${P('M218 132Q268 118 330 132V164H218Z', '#8f83bf')}${P('M218 150H330V164H218Z', '#6f62a8')}${P('M218 132Q268 118 330 132V139Q268 126 218 139Z', '#e6e1f2')}`)}
    ${R(105, 0, 3, 178, WHITE)}${R(212, 0, 3, 178, WHITE)}
    ${pill(52, 20, 'ふねでも', null, null, 13)}${pill(160, 20, 'くるまでも', null, null, 13)}${pill(267, 20, 'いつでも', null, null, 13)}
    ${R(0, 178, 320, 48, '#4a8468')}${txt(160, 197, 'ノーズィア', 13, '#d3e6d6')}${txt(160, 216, 'はじめから ふつうの はきけ', 14.5, WHITE)}`);

  {
    const card = (x, y, n, d, c, ic) => `${R(x, y, 106, 74, WHITE, 10)}${R(x + 4, y + 4, 98, 34, c, 7)}${at(x + 53, y + 21, 1, ic)}${lb(T(x + 53, y + 53, n, 12.5, INK, 'middle', 700) + T(x + 53, y + 68, d, 11.5))}`;
    add('msw-nau', '320 262', '「ふね」を あらわす ナウ の なかまの ことば。ノーズィア（はきけ）、ノーティカル（こうかいの）、ネイビー（かいぐん）、ナビゲート（こうかいする）、アストロノート（うちゅうひこうし）、ノーチラス（オウムガイ）', `${bg(262, '#c5e2ec')}${cloud(160, 34, .7)}${sea(130, '#8fb9d6', 6, 262)}
      ${L('M112 46L150 104M208 46L170 104M112 131H132M208 131H188M112 216L144 160M208 216L176 160', WHITE, 3, ' stroke-dasharray="1 7"')}
      ${sail(160, 142, .98)}${sea(150, '#6a98bd', 5, 262)}
      ${card(4, 8, 'ノーズィア', 'はきけ', '#eef0cf', C(0, 1, 14, SICK[0]) + P('M-14.500 1Q-16 -16 0 -16T14.500 1Q8 -8 0 -8T-14.500 1Z', '#5a4334') + L('M-8 2q3 3 5 0M3 2q3 3 5 0M-5 9q2.500 -3 5 0t5 0', INK, 1.800))}
      ${card(210, 8, 'ノーティカル', 'こうかいの', '#d3e6ee', C(0, 0, 15, '#e5b844') + C(0, 0, 11.500, WHITE) + P('M0 -10L3.500 0H-3.500Z', RED) + P('M0 10L3.500 0H-3.500Z', '#4f7fa8'))}
      ${card(4, 94, 'ネイビー', 'かいぐん', '#dfe4e6', P('M-34 2H36L28 13H-28Z', '#7d8a93') + P('M10 2H36L28 13H6Z', '#66727a') + R(-14, -6, 24, 8, '#a9b4b9') + R(-6, -13, 11, 8, '#8d9ca4') + R(12, -3, 8, 5, '#66727a') + L('M19 -1L30 -4M0 -13V-16', '#66727a', 2))}
      ${card(210, 94, 'ナビゲート', 'こうかいする', '#f3e6d0', at(0, 0, 1, seq(4, i => `<path transform="rotate(${i * 45})" d="M0 -16V16" stroke="#8a5a35" stroke-width="3" stroke-linecap="round"/>`) + `<circle r="10" fill="none" stroke="#b0835a" stroke-width="4"/>` + C(0, 0, 3.500, '#e5b844')))}
      ${card(4, 180, 'アストロノート', 'うちゅうひこうし', '#2f3b57', L('M-38 -8h.1M-28 8h.1M32 -10h.1M40 6h.1M24 10h.1', '#f2e4bd', 2.200) + R(-14, 3, 28, 14, '#dfe4e6', 5) + C(0, -2, 13.500, WHITE) + R(-9.500, -9, 19, 13, SK[0], 6) + L('M-3.500 -3h.1M3.500 -3h.1', INK, 2.200) + L('M-2 0Q0 2 2 0', INK, 1.200))}
      ${card(210, 180, 'ノーチラス', 'オウムガイ', '#b9d8e4', P('M-17 2C-18 -12 -8 -17 1 -16C12 -15 18 -6 16 3L-4 8Q-6 -2 2 -3Q-2 -8 -7 -2T-8 13Q-16 11 -17 2Z', '#f3e6d0') + P('M16 3C16 -2 13 -6 8 -6C0 -5 -4 3 0 9C5 16 14 13 16 3Z', '#f3e6d0') + L('M-15 -4L-7 -2M-9 -13L-3 -5M2 -16L3 -5M12 -11L7 -4', '#c97048', 3.600) + P('M4 4L16 2Q18 9 12 13Q4 14 4 4Z', '#e0b08c') + L('M15 5q8 -1 13 2M15 8q7 1 11 5M12 11q4 3 6 5', '#d99c78', 2.600) + C(9, 6.500, 2.400, WHITE) + C(9, 6.500, 1.300, INK))}
      ${R(118, 172, 84, 34, '#3a6285', 12)}${txt(160, 194, 'ナウ ＝ ふね', 13, WHITE)}`);
  }

  add('msw-noise', '320 232', 'ノイズ（さわがしい おと）も ナウセアから きた という せつが ある。でも オックスフォードの じしょは うたがって いて、はっきり しない', `${bg(232, '#efe0cf')}
    ${clip('msw-noise-a', 0, 0, 122, 162, `${R(0, 0, 122, 162, '#c5e2ec')}${sea(104, '#8fb9d6', 7, 162)}<g transform="rotate(-8 60 130)">${sick(58, 92, .42, { hair: 'k', top: '#8f83bf', topD: '#6f62a8' })}${P('M-10 126H126L112 156H6Z', '#a8764c')}${R(-10, 124, 136, 5, '#c9985f')}</g>${sea(144, '#6a98bd', 6, 162, 6)}`)}
    ${clip('msw-noise-b', 198, 0, 122, 162, `${R(198, 0, 122, 162, '#f6dcae')}${R(198, 132, 122, 30, '#d8b287')}${head(262, 86, .42, { mouth: 'open', eye: 'shut', style: 'spike', top: '#c9634e', topD: '#a64a3a' })}${P('M232 128H292L288 160H236Z', RED)}${P('M276 128H292L288 160H273Z', '#a64a3a')}${E(262, 128, 31, 7, '#fbf3df')}${L('M232 104L254 126M294 102L272 125', '#8a5a35', 3.600)}${C(254, 126, 3.500, '#8a5a35')}${C(272, 125, 3.500, '#8a5a35')}${C(232, 105, 5, SK[0])}${C(294, 103, 5, SK[0])}${L('M214 52L204 44M210 70L200 70M308 50L316 42M310 68L318 68', RED, 4)}`)}
    ${L('M130 90H176', '#c97f3e', 5, ' stroke-dasharray="6 9"')}${P('M178 80L192 90L178 100Z', '#c97f3e')}${txt(160, 74, '？', 36, RED)}
    ${pill(61, 20, 'ナウセア', null, null, 14)}${pill(259, 20, 'ノイズ', null, null, 14)}${pill(61, 148, 'ふなよい', null, null, 12.5)}${pill(259, 149, 'さわがしい おと', null, null, 12)}
    ${R(0, 162, 320, 70, '#8f6641')}${R(0, 162, 320, 5, '#b98d61')}
    ${P('M10 180Q30 172 46 181Q62 172 82 180V222Q62 214 46 223Q30 214 10 222Z', '#3a6285')}${P('M14 178Q32 170 46 179V218Q32 210 14 218Z', WHITE)}${P('M46 179Q60 170 78 178V218Q60 210 46 218Z', '#ece6d8')}${L('M20 186q10 -4 20 0M20 194q10 -4 20 0M20 202q10 -4 20 0M52 186q10 -4 20 0M52 194q10 -4 20 0', '#a9a08e', 1.800)}
    ${txt(202, 190, 'ひとつの せつ', 14, WHITE)}${txt(202, 213, 'はっきり しない（じしょも うたがう）', 12, '#f6e6cf')}`);

  {
    const rows = [['1560ねんだい', 'シーシック', '#c5e2ec', y => sea(y + 38, '#8fb9d6', 4, y + 54) + sail(272, y + 40, .6, -8) + sea(y + 46, '#6a98bd', 3, y + 54)],
      ['1778ねん', 'マル・ド・メール', '#f3dcc0', y => sea(y + 36, '#8cc0d4', 4, y + 54) + `<g transform="translate(262 ${y + 34}) rotate(8)">${P('M-32 0H34L28 13H-26Z', '#9a6b45')}${R(-32, 3, 65, 3, '#e5b844')}${R(-15, -28, 2, 28, '#8a6449')}${R(9, -30, 2, 30, '#8a6449')}${P('M-26 -26H-6Q0 -14 -6 -4H-26Q-20 -14 -26 -26ZM0 -28H22Q28 -14 22 -4H0Q6 -14 0 -28Z', '#fbf3df')}</g>` + sea(y + 47, '#6aa9c9', 3, y + 54)],
      ['1785ねんごろ', 'エアシック', '#a8d0e2', y => cloud(222, y + 32, .6) + cloud(306, y + 18, .5) + balloon(268, y + 41, .5)],
      ['1881ねん', 'モーション シックネス', '#dbe7d3', y => P(`M0 ${y + 40}H320V${y + 54}H0Z`, '#76aa77') + L(`M212 ${y + 45}H320`, '#5d6c75', 2) + loco(258, y + 45, .46) + coach(296, y + 45, .4)],
      ['1908ねん', 'カーシック', '#ecdcc0', y => R(0, y + 40, 320, 14, '#a9a08e') + at(268, y + 49, .62, `${P('M-34 -10V-27H8V-17H34V-10Z', '#2e8a63')}${R(-34, -14, 68, 5, '#226b4c')}${L('M-30 -27V-52M8 -27V-50', '#5d4a35', 2)}${P('M-38 -56H14V-50H-38Z', '#5d4a35')}${R(-32, -36, 16, 12, '#7d352a', 3)}${L('M10 -28L2 -34', INK, 2.400)}${C(33, -20, 4, '#f2cf6b')}${[-22, 22].map(x => C(x, -7, 10, '#3f4143') + C(x, -7, 7, '#e9dcc6') + L(`M${x - 6} -7h12M${x} -13v12`, '#8a6449', 1.500)).join('')}`)]];
    add('msw-sick-table', '320 270', 'いろいろな「よい」の えいごと ねん。シーシック 1560ねんだい、マル・ド・メール 1778ねん、エアシック 1785ねんごろ、モーション シックネス 1881ねん、カーシック 1908ねん', `${rows.map(([a, b, c, g], i) => R(0, i * 54, 320, 54, c) + g(i * 54)).join('')}
      ${R(17, 0, 5, 270, WHITE)}${rows.map(([a, b], i) => { const y = i * 54, w = wl(b) * 14 + 18; return `${C(19.500, y + 27, 8, WHITE)}${C(19.500, y + 27, 5.500, RED)}${R(36, y + 6, Math.max(w, 104), 42, WHITE, 10)}${lb(T(45, y + 21, a, 12, '#a64a3a', 'start', 700) + T(45, y + 40, b, 14, INK, 'start', 700))}`; }).join('')}`);
  }

  add('msw-seasick', '320 226', 'シーシックは、1400ねんだい なかばには「うみの たびに うんざり」、1560ねんだい から「ふねの ゆれで はきけ」の いみ', `
    ${clip('msw-seasick-a', 0, 0, 158, 182, `${R(0, 0, 158, 182, '#f3dcc0')}${sun(30, 66, 12)}${R(0, 98, 158, 84, '#8cc0d4')}${L('M8 112h22M116 108h26M34 122h14', WHITE, 2.400)}${head(84, 88, .46, { hair: 'c', style: 'curl', eye: 'down', mouth: 'flat', top: '#a8764c', topD: '#7f5636', rot: 10, extra: '<path d="M-30 -12H-12M12 -12H30" stroke="#5a4334" stroke-width="3.400" stroke-linecap="round"/>' })}${R(0, 128, 158, 54, '#a8764c')}${R(0, 126, 158, 7, '#c9985f')}${L('M0 152H158', '#7f5636', 2)}${limb('M46 134Q56 128 62 108', '#a8764c', 14)}${limb('M46 134Q56 128 62 108', '#b98d61', 11)}${C(64, 108, 8, SK[0])}`)}
    ${clip('msw-seasick-b', 162, 0, 158, 182, `${R(162, 0, 158, 182, '#b9cdd8')}${cloud(200, 58, .8, '#e6ecee')}${cloud(296, 46, .8, '#e6ecee')}${P('M162 118Q200 82 240 114T320 100V182H162Z', '#8fb0c8')}<g transform="rotate(-13 241 140)">${R(276, 40, 6, 96, '#8a6449')}${P('M282 44Q316 64 312 112H282Z', '#fbf3df')}${sick(230, 96, .46, { hair: 'c', style: 'curl', top: '#a8764c', topD: '#7f5636' })}${P('M150 134H336L316 176H170Z', '#a8764c')}${P('M156 152H328L316 176H170Z', '#7f5636')}${R(150, 131, 186, 6, '#c9985f')}</g>${P('M162 166Q196 140 232 162T320 152V182H162Z', '#6a98bd')}`)}
    ${R(158, 0, 4, 182, WHITE)}${pill(79, 20, 'たびに うんざり', null, null, 13.5)}${pill(241, 20, 'ゆれて はきけ', null, null, 13.5)}
    ${C(160, 100, 14, WHITE)}${P('M155 91L168 100L155 109Z', '#c97f3e')}
    ${R(0, 182, 320, 44, '#3a6285')}${txt(79, 209, '1400ねんだい なかば', 13.5, WHITE)}${txt(241, 209, '1560ねんだい から', 13.5, WHITE)}`);

  add('msw-airsick', '320 236', 'エアシックの ことばは 1785ねんごろ から。ライトきょうだいの ひこうきが とんだ 1903ねんより 100ねん いじょう まえ', `${bg(236, '#bfe0ea')}${sun(296, 26, 10)}${cloud(24, 40, .7)}${cloud(150, 58, .8)}
    ${P('M0 150Q60 126 130 152V192H0Z', '#a9cba0')}${P('M0 168Q60 148 150 176V192H0Z', '#76aa77')}${P('M120 176Q200 140 320 158V192H120Z', '#ead6a6')}${P('M160 192Q230 164 320 172V192Z', '#dfc68e')}
    ${tree(18, 172, 1.1)}${tree(120, 176, .9, '#4a8468')}
    ${balloon(70, 112, 1.150)}${C(65, 119, 4.500, SK[0])}${C(76, 119, 4.500, SK[0])}${P('M60.500 118a4.500 4.500 0 0 1 9 0ZM71.500 118a4.500 4.500 0 0 1 9 0Z', '#5a4334')}
    ${at(246, 112, 1.050, `${R(-52, -34, 104, 5, '#fbf3df', 2)}${R(-52, -31, 104, 3, '#dccfae', 1)}${R(-52, -3, 104, 5, '#fbf3df', 2)}${R(-52, 0, 104, 3, '#dccfae', 1)}${L('M-46 -29V-3M-24 -29V-3M0 -29V-3M24 -29V-3M46 -29V-3', '#8a6449', 2)}${L('M-46 -29L-24 -3M-24 -29L-46 -3M24 -29L46 -3M46 -29L24 -3', '#a9a08e', 1)}${L('M-24 -28V-4M24 -28V-4', '#8a6449', 2)}${E(-14, -16, 2.500, 13, '#b0835a')}${E(14, -16, 2.500, 13, '#b0835a')}${P('M-9 -5H12V0H-9Z', '#4a5a64')}${C(-1, -9, 5.500, SK[0])}${P('M-7 -9Q-7 -16 -1 -16T5 -9Z', '#3f4a52')}${L('M-34 2L-30 14H30L34 2M-18 14V2M18 14V2', '#8a6449', 2.400)}`, -5)}
    ${R(0, 188, 320, 48, '#3a6285')}${L('M74 204H236', '#e09d62', 5)}${P('M234 196L248 204L234 212Z', '#e09d62')}${C(70, 204, 7, WHITE)}${C(70, 204, 4.500, RED)}${C(256, 204, 7, WHITE)}${C(256, 204, 4.500, '#e5b844')}
    ${txt(163, 226, '100ねん いじょう', 14, WHITE)}
    ${pill(74, 176, '1785ごろ ことば', null, null, 13)}${pill(250, 176, '1903 ひこうき', null, null, 13)}${pill(70, 16, 'エアシック', null, null, 13)}${pill(226, 44, 'ライトきょうだい', null, null, 12)}`);

  add('msw-motion', '320 236', '1881ねん、モーション シックネス（うごきの びょうき）という ことばが できた。ふなよいなどを まとめた なまえ', `${bg(236, '#b98d61')}${L('M0 44H320M0 104H320M0 164H320', '#a67b50', 2)}
    ${R(14, 14, 142, 126, '#2a2924', 10, .15)}${R(168, 14, 142, 126, '#2a2924', 10, .15)}${R(10, 10, 142, 126, WHITE, 10)}${R(164, 10, 142, 126, WHITE, 10)}
    ${clip('msw-motion-a', 16, 16, 130, 70, `${R(16, 16, 130, 70, '#c5e2ec')}${sea(66, '#8fb9d6', 6, 90)}<g opacity=".3">${ship(81, 76, .86, 14)}</g>${ship(81, 76, .86, -12)}${sea(76, '#6a98bd', 5, 90)}${L('M30 34Q24 44 30 54M132 34Q138 44 132 54', '#c97f3e', 4)}${P('M26 34L36 26L36 38ZM136 34L126 26L126 38Z', '#c97f3e')}`, 6)}
    ${clip('msw-motion-b', 170, 16, 130, 70, `${R(170, 16, 130, 70, '#e4ece4')}${sick(235, 54, .5, { hair: 'c', top: '#e5b844', topD: '#c99a35' })}${tear(268, 40, .5)}`, 6)}
    ${txt(81, 106, 'モーション', 16, '#3a6285')}${txt(81, 127, '＝ うごき', 14)}${txt(235, 106, 'シックネス', 16, '#6d8a34')}${txt(235, 127, '＝ びょうき', 14)}
    ${C(158, 74, 13, RED)}${L('M151 74H165M158 67V81', WHITE, 3.600)}
    ${arrow(158, 166, 180, 20, '#f2cf6b', 9)}${R(24, 168, 270, 58, '#2a2924', 12, .15)}${R(20, 164, 274, 58, '#6f62a8', 12)}${txt(157, 188, 'モーション シックネス', 18, WHITE)}${txt(157, 211, '1881ねん から', 14, '#e6e1f2')}`);

  add('msw-carsick', '320 252', 'カーシックは、1908ねん から じどうしゃの よいの いみ。その まえは きしゃの きゃくしゃの ゆれで ぐあいが わるく なる いみだった', `${bg(252, '#dbe7d3')}${cloud(270, 22, .7)}${P('M0 62Q70 34 160 58T320 46V108H0Z', '#a9cba0')}
    ${R(0, 104, 320, 8, '#b99b76')}${R(0, 101, 320, 4, '#7d8a8f')}
    ${R(8, 26, 190, 8, '#6b4327', 4)}${R(12, 33, 182, 60, '#a86a3c')}${R(12, 78, 182, 15, '#6b4327')}${seq(4, i => R(20 + i * 44, 40, 36, 34, '#6b4327', 3) + R(22 + i * 44, 42, 32, 30, '#d3ecf3', 2))}
    ${clip('msw-carsick-a', 66, 42, 32, 30, sick(82, 62, .27, { hair: 'k', top: '#5d6c75', topD: '#4a5760' }), 2)}${[40, 64, 142, 166].map(x => wheel(x, 94, 8)).join('')}${L('M194 90H214', '#5d6c75', 4)}${P('M212 33H330V93H212Z', '#a86a3c')}${R(208, 26, 120, 8, '#6b4327', 4)}${R(212, 78, 120, 15, '#6b4327')}${seq(3, i => R(220 + i * 44, 40, 36, 34, '#6b4327', 3) + R(222 + i * 44, 42, 32, 30, '#d3ecf3', 2))}${wheel(236, 94, 8)}${wheel(260, 94, 8)}
    ${R(0, 112, 320, 102, '#ecdcc0')}${P('M0 156Q90 130 180 150T320 140V214H0Z', '#c9b98e')}${R(0, 192, 320, 24, '#a9a08e')}
    ${at(214, 204, 1.300, `${L('M-30 -26V-60M12 -26V-58', '#5d4a35', 2)}${sick(-12, -44, .2, { hair: 'k', top: '#5d6c75', topD: '#4a5760' })}${P('M-36 -64H18V-58H-36Z', '#5d4a35')}${R(-34, -36, 12, 14, '#7d352a', 3)}${P('M-34 -10V-28H12V-19H36V-10Z', '#2e8a63')}${R(-34, -14, 70, 5, '#226b4c')}${L('M14 -30L6 -34M14 -30L18 -20', INK, 2)}${C(36, -21, 3.500, '#f2cf6b')}${[-22, 24].map(x => C(x, -8, 10, '#3f4143') + C(x, -8, 7.200, '#e9dcc6') + L(`M${x - 6} -8h12M${x} -14v12`, '#8a6449', 1.500)).join('')}`)}
    ${L('M160 170h-14M160 182h-18', WHITE, 3)}
    ${arrow(66, 156, 180, 26)}
    ${pill(100, 14, 'まえ：きしゃの しゃりょう', null, null, 13)}${pill(72, 174, '1908：じどうしゃ', null, null, 13)}
    ${R(0, 214, 320, 38, '#4a5a64')}${txt(160, 238, 'カーは きしゃの しゃりょうも さした', 14, WHITE)}`);

  add('msw-doyo', '320 250', 'いがくの なまえ。どうようびょう（ゆれうごく ことの びょう）と かそくどびょう（はやさや むきが かわる ことの びょう）。くるまよい・ふなよい・ひこうきよい を まとめた なまえ', `${bg(250, '#e2ebe6')}${R(0, 140, 320, 110, '#b7cbbf')}${R(0, 136, 320, 5, WHITE)}
    ${R(84, 8, 230, 118, '#8a6449', 6)}${R(89, 13, 220, 108, '#fbf8ee', 3)}
    ${R(96, 20, 101, 40, '#4f7fa8', 9)}${R(202, 20, 101, 40, '#2e8a63', 9)}${txt(146.500, 45, 'どうようびょう', 12.5, WHITE)}${txt(252.500, 45, 'かそくどびょう', 12.5, WHITE)}
    ${txt(146.500, 78, 'ゆれ うごく', 12.5)}${lb(T(252.500, 76, 'はやさ・むきが', 12, INK, 'middle', 700) + T(252.500, 91, 'かわる', 12, INK, 'middle', 700))}
    ${L('M114 100q8 -14 16 0t16 0t16 0t16 0', '#4f7fa8', 3.500)}${L('M222 108H252Q274 108 274 98', '#2e8a63', 3.500)}${P('M274 90L281 101H267Z', '#2e8a63')}
    ${head(42, 86, .52, { hair: 'k', top: '#f7faf8', topD: '#d9e2df', mouth: 'open' })}${L('M30 124Q30 138 42 140T54 124', '#5d6c75', 2.600)}${C(42, 141, 4, '#8d9ca4')}${limb('M70 138L88 118', '#e6ecea', 13)}${C(90, 115, 6, SK[0])}
    ${[['くるまよい', '#a9cba0'], ['ふなよい', '#a8d0e2'], ['ひこうきよい', '#cfe6f0']].map(([n, c], i) => { const x = 6 + i * 104; return clip('msw-doyo-' + 'abc'[i], x, 150, 100, 92, R(x, 150, 100, 92, c) + (i === 0 ? R(x, 204, 100, 38, '#8d9698') + car(x + 50, 212, .86) : i === 1 ? sea(196, '#8fb9d6', 5, 242) + ship(x + 50, 211, .72, -7) + sea(207, '#6a98bd', 5, 242) : cloud(x + 24, 172, .5) + cloud(x + 82, 206, .5) + plane(x + 50, 206, .86)), 10) + pill(x + 50, 228, n, null, null, 12.5); }).join('')}`);

  {
    const st = (x, y, s, c = '#a64a3a', d = '#7d352a') => at(x, y, s, `${P('M-24 40V-2Q-24 -14 -12 -14H12Q24 -14 24 -2V40Z', c)}${P('M12 -14Q24 -14 24 -2V40H14Z', d)}${L('M-16 -8H10', '#c97a68', 3)}`);
    add('msw-cinerama', '320 236', 'シネラマよい。えいがかんの おおきな がめんで けしきが うごくと、すわって いても よう ことが ある', `${bg(236, '#3d3540')}${P('M0 0H14V150L0 160ZM320 0H306V150L320 160Z', '#7d352a')}
      <clipPath id="f-msw-cinerama-x"><path d="M18 14Q160 36 302 14V136Q160 112 18 136Z"/></clipPath><g clip-path="url(#f-msw-cinerama-x)">${R(0, 0, 320, 150, '#bfe0ea')}${sun(64, 46, 9)}${cloud(120, 42, .7)}${cloud(250, 40, .8)}${mount(222, 98, .9)}${mount(84, 98, .7)}${P('M0 92Q80 80 160 92T320 88V150H0Z', '#8fbf8a')}${P('M148 92H172L250 150H70Z', '#8d9698')}${P('M159 94H161L163 104H157ZM156 110H164L167 132H153Z', WHITE)}${tree(48, 112, 1.200)}${tree(274, 114, 1.500, '#4a8468')}${L('M30 64H58M24 74H46M268 66H296M276 76H300', WHITE, 3)}</g>
      ${P('M18 14Q160 36 302 14L306 10Q160 32 14 10ZM18 136Q160 112 302 136L306 140Q160 116 14 140Z', '#241f28')}
      ${arrow(66, 82, -90, 34)}${arrow(254, 82, 90, 34)}
      ${[[44, 'k'], [102, 'c'], [218, 'b'], [276, 'k']].map(([x, h]) => back(x, 160, .27, { hair: h, body: false }) + st(x, 184, 1)).join('')}
      ${sick(160, 152, .36, { hair: 'b', top: '#e5b844', topD: '#c99a35' })}${st(160, 190, 1.050, '#b85a48', '#8f4336')}${tear(184, 136, .42)}
      ${R(0, 204, 320, 32, '#2b2530')}${txt(160, 225, 'すわって いても よう', 15, WHITE)}`);
  }
})();
