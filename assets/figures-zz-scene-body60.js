// 記事の中の図：あくび（あくびって なに・どうして うつるの・なんの ために でるの）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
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
    const { hair = 'b', style = 'short', eye = 'open', mouth = 'smile', top = '#6a98bd', topD = '#4f7b9e', rot = 0, body = true, flip = false, extra = '' } = o, [h, hl] = HAIR[hair];
    const m = { smile: `<path d="M24 24Q31 31 38 25" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`, open: `<path d="M41 18C30 16 21 20 20 28C20 38 30 43 35 40C40 35 42 26 41 18Z" fill="#8e3b30"/><path d="M23 35C26 30 33 30 37 35C33 42 27 42 23 35Z" fill="#e58f86"/>`, o: `<ellipse cx="37" cy="27" rx="4.500" ry="6" fill="#8e3b30"/>`, none: '' }[mouth] ?? mouth;
    const e = { open: `<ellipse cx="24" cy="2" rx="4.500" ry="6.200" fill="${INK}"/><circle cx="24.500" cy="-.8" r="1.800" fill="${WHITE}"/>`, shut: `<path d="M17 4Q24 -5 30 4" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>`, down: `<path d="M17 1Q24 8 30 1" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>`, tight: `<path d="M18 -4L28 2L18 7" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` }[eye];
    return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${body ? `<path d="M-52 112C-54 74 -30 58 -4 58S44 76 46 112Z" fill="${top}"/><path d="M-52 112C-54 86 -44 70 -28 63C-36 80 -36 96 -32 112Z" fill="${topD}"/><path d="M-20 36H16V58Q0 72 -20 60Z" fill="${SK[1]}"/>` : ''}<g transform="rotate(${rot} 0 40)">${style === 'long' ? `<path d="M-6 -62C-46 -62 -66 -34 -62 4C-62 30 -66 44 -72 58C-50 66 -28 58 -18 40L4 -20Z" fill="${h}"/>` : style === 'tail' ? `<path d="M-44 -30C-74 -48 -96 -22 -84 26C-80 38 -72 40 -68 30C-66 8 -56 -4 -40 -10Z" fill="${h}"/><circle cx="-48" cy="-22" r="7" fill="#c9634e"/>` : ''}<path d="M0 -52C30 -52 46 -34 46 -10C46 -4 48 0 52 6C56 12 53 17 47 17C45 18 45 20 45 24C44 40 28 51 4 51C-28 51 -50 30 -50 0C-50 -32 -28 -52 0 -52Z" fill="${SK[0]}"/><path d="M45 24C44 40 28 51 4 51C-16 51 -32 43 -41 30C0 44 30 38 45 24Z" fill="${SK[1]}" opacity=".65"/><circle cx="17" cy="19" r="8.500" fill="#eda9a0" opacity=".75"/>${e}${m}<path d="M46 -14C36 -20 28 -28 24 -36C16 -24 6 -18 -6 -17C-6 -6 -10 0 -12 6C-24 6 -22 26 -10 24C-12 36 -20 43 -30 42C-48 34 -56 16 -56 -4C-56 -40 -30 -60 4 -60C30 -60 48 -40 46 -14Z" fill="${h}"/><path d="M-40 -24C-34 -40 -20 -50 0 -51" stroke="${hl}" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="-12" cy="14" rx="9" ry="11.500" fill="${SK[0]}"/><path d="M-15 8Q-7 9 -11 19" stroke="${SK[1]}" stroke-width="3" fill="none" stroke-linecap="round"/>${extra}</g></g>`;
  };
  const limb = (d, c, w) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const tear = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 -14C7 -4 10 1 10 6A10 10 0 0 1 -10 6C-10 1 -7 -4 0 -14Z" fill="#8cc3dd"/><path d="M0 -14C7 -4 10 1 10 6A10 10 0 0 1 -5 14.500C4 12 6 0 0 -14Z" fill="#6aa9c9"/><ellipse cx="-4" cy="4" rx="2.200" ry="4" fill="${WHITE}"/></g>`;
  const clk = (x, y, r, h, m) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4f7b9e"/><path d="M${x} ${y - r}A${r} ${r} 0 0 1 ${x} ${y + r}Z" fill="#3f6586"/><circle cx="${x}" cy="${y}" r="${f1(r * .84)}" fill="${WHITE}"/>${[...Array(12)].map((_, i) => { const a = i * Math.PI / 6, k = i % 3 ? .74 : .7; return `<path d="M${f1(x + r * k * Math.sin(a))} ${f1(y - r * k * Math.cos(a))}L${f1(x + r * .78 * Math.sin(a))} ${f1(y - r * .78 * Math.cos(a))}" stroke="${i % 3 ? '#a9a79e' : INK}" stroke-width="${i % 3 ? 2 : 3}" stroke-linecap="round"/>`; }).join('')}<path d="M${x} ${y}L${f1(x + r * .4 * Math.sin(h))} ${f1(y - r * .4 * Math.cos(h))}" stroke="${INK}" stroke-width="${f1(r * .13)}" stroke-linecap="round"/><path d="M${x} ${y}L${f1(x + r * .62 * Math.sin(m))} ${f1(y - r * .62 * Math.cos(m))}" stroke="${INK}" stroke-width="${f1(r * .08)}" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="${f1(r * .1)}" fill="#c9634e"/>`;
  const YAWN = `<path d="M0 10C15 10 18 21 17 32C16 43 8 47 0 47S-16 43 -17 32C-18 21 -15 10 0 10Z" fill="#8e3b30"/><path d="M-13 39Q0 28 13 39Q9 46 0 46T-13 39Z" fill="#e58f86"/><path d="M-10 12.500Q0 9 10 12.500V17H-10Z" fill="${WHITE}"/>`;
  const brain = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-20 6C-28 0 -24 -14 -14 -14C-10 -24 4 -24 8 -17C20 -20 28 -8 22 2C26 12 14 20 6 15C0 22 -14 20 -20 6Z" fill="#e3a3a6"/><path d="M8 -17C20 -20 28 -8 22 2C26 12 14 20 6 15C16 8 18 -6 8 -17Z" fill="#cf8489"/><path d="M-12 -6q6 -6 10 0t9 -2M-14 6q5 -5 9 0t9 0M8 4q4 -5 9 -2" stroke="#b96b72" stroke-width="2.400" fill="none" stroke-linecap="round"/></g>`;
  const cp = (y, s, z = 13) => tag(160, y, s, undefined, undefined, z);
  const P = (d, c, x = '') => `<path d="${d}" fill="${c}"${x}/>`;
  const L = (d, c, w, x = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
  // 横むきの あくびの 口
  const YS = `<path d="M44 13C30 10 17 16 17 28C17 42 30 48 38 44C44 38 47 26 44 13Z" fill="#8e3b30"/><path d="M20 38C24 31 33 31 38 41C32 46 24 45 20 38Z" fill="#e58f86"/>`;
  // まがった 矢印。先は (x, y)、rot=0 で上むき
  const cur = (d, x, y, rot, c = '#c97f3e', w = 6, dash = '') => `${L(d, c, w, dash && ` stroke-dasharray="${dash}"`)}<path transform="translate(${x} ${y}) rotate(${rot})" d="M0 -9L8 5H-8Z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`;
  // 小さな 人（むねから上）。m: y あくび / o 小さく / n とじた口 / s にっこり
  const mini = (x, y, s, o = {}) => {
    const { h = '#5a4334', t = '#6a98bd', m = 'n', long = false, body = true, k = SK, lite = false } = o;
    return `<g transform="translate(${x} ${y}) scale(${s})">${body ? P('M-27 50C-27 30 -16 25 0 25S27 30 27 50Z', t) : ''}${long ? P('M-23 0C-26 -31 26 -31 23 0L24 25H-24Z', h) : ''}${body ? P('M-6 14H6V27Q0 31 -6 27Z', k[1]) : ''}<circle r="20" fill="${k[0]}"/>${lite ? '' : P('M14 -14A20 20 0 0 1 -10 17.300C10 16 18 2 14 -14Z', k[1], ' opacity=".6"')}${P('M-21 1C-25 -32 25 -32 21 1C18 -9 12 -12 0 -12S-18 -9 -21 1Z', h)}${L('M-12.500 6h.1M12.500 6h.1', '#eda9a0', 6, ' opacity=".7"')}${m === 'y' || m === 'o' ? L('M-11 1q3.500 -5 7 0M4 1q3.500 -5 7 0', INK, 1.700) : L('M-7 0h.1M7 0h.1', INK, 4)}${m === 'y' ? `<ellipse cy="11" rx="5.500" ry="7" fill="#8e3b30"/><ellipse cy="15" rx="3.600" ry="2.600" fill="#e58f86"/>` : m === 'o' ? `<ellipse cy="11" rx="3" ry="3.800" fill="#8e3b30"/>` : L(m === 's' ? 'M-5 8Q0 13.500 5 8' : 'M-3.500 10H3.500', INK, 1.600)}</g>`;
  };
  // たくさんの 人の あたま。下の段から k 人が あくび。(x, y) は 左下の 人
  const crowd = (x, y, cols, n, k, st) => {
    const rows = (a, b, dx, dy) => { let d = ''; for (let r = Math.floor(a / cols); r * cols < b; r++) { const i = Math.max(a, r * cols) - r * cols, j = Math.min(b, (r + 1) * cols) - r * cols - 1; d += `M${f1(x + i * st + dx)} ${f1(y - r * st + dy)}H${f1(x + j * st + dx + 0.6)}`; } return d; };
    const dots = (a, b, dy, w, c) => b > a ? L(rows(a, b, 0, dy), c, f1(w * st), ` stroke-dasharray="0 ${st}"`) : '';
    return dots(k, n, -st * .06, .88, '#a89d8d') + dots(k, n, st * .1, .62, '#e6dbc8') + dots(0, k, -st * .06, .94, '#c9634e') + dots(0, k, st * .1, .7, '#ffd9a0') + dots(0, k, st * .2, .32, '#8e3b30');
  };
  // テレビ
  const tv = (x, y, w, h, inner = '', c = '#dcebd6') => `${P(`M${x + w / 2 - 5} ${y + h}h10v9h-10zM${x + w / 2 - 20} ${y + h + 7}h40v5h-40z`, '#3d464b')}<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#4a555b"/><rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 10}" rx="2" fill="${c}"/>${inner}`;
  // ビデオの おとこの人
  const man = (x, y, s, m) => head(x, y, s, { hair: 'k', style: 'short', eye: m ? 'shut' : 'open', mouth: m ? YAWN : 'smile', top: '#7d99a6', topD: '#5f7c8a' });
  // 正面むきの いぬ（すわって あくび）。原点は あたまの まんなか
  const dog = (x, y, s, body = true) => `<g transform="translate(${x} ${y}) scale(${s})">${body ? `${L('M34 88C54 86 60 70 54 56', '#a56c3f', 10)}<ellipse cx="-29" cy="82" rx="17" ry="19" fill="#a56c3f"/><ellipse cx="29" cy="82" rx="17" ry="19" fill="#a56c3f"/>${P('M-26 24C-36 50 -30 80 -24 92H24C30 80 36 50 26 24Z', '#c08a55')}${P('M-14 34C-18 56 -12 70 0 74C12 70 18 56 14 34Z', '#f6e7cc')}${P('M-22 62H-5V96H-22ZM5 62H22V96H5Z', '#c98f58')}<ellipse cx="-14" cy="98" rx="12" ry="6" fill="#f6e7cc"/><ellipse cx="14" cy="98" rx="12" ry="6" fill="#f6e7cc"/>${P('M-24 32Q0 46 24 32L25 39Q0 53 -25 39Z', '#c9634e')}` : ''}
    <path d="M0 -31C22 -31 33 -17 33 0C33 20 20 31 0 31S-33 20 -33 0C-33 -17 -22 -31 0 -31Z" fill="#c98f58"/>${P('M-5 -31H5L6 -4H-6Z', '#f6e7cc')}<path d="M-22 -27C-40 -30 -48 -10 -43 12C-40 23 -31 20 -29 8C-28 -4 -26 -14 -22 -27ZM22 -27C40 -30 48 -10 43 12C40 23 31 20 29 8C28 -4 26 -14 22 -27Z" fill="#8a5636"/>
    <ellipse cy="24" rx="17" ry="18" fill="#f6e7cc"/><ellipse cy="24" rx="12" ry="14.500" fill="#8e3b30"/><path d="M-8 32Q0 20 8 32Q6 38 0 38T-8 32Z" fill="#e58f86"/>${P('M-18 13C-20 1 -8 -3 0 1C8 -3 20 1 18 13C15 20 5 18 0 13C-5 18 -15 20 -18 13Z', '#fbf1df')}<ellipse cy="1" rx="6.500" ry="4.500" fill="${INK}"/>${L('M-20 -8q5 -6 10 0M10 -8q5 -6 10 0', INK, 2.600)}</g>`;
  // チンパンジーの あたま（あくび）
  const chimp = (x, y, s, f = '#54433a', fd = '#42342d', body = false) => `<g transform="translate(${x} ${y}) scale(${s})">${body ? P('M-40 78C-42 44 -30 28 0 28S42 44 40 78Z', f) + P('M20 34C38 44 42 56 40 78H24C30 60 28 46 20 34Z', fd) : ''}<circle cx="-32" cy="-2" r="11" fill="#c99b7a"/><circle cx="32" cy="-2" r="11" fill="#b98a69"/><circle cx="-32" cy="-2" r="6" fill="#a87756"/><circle cx="32" cy="-2" r="6" fill="#a87756"/><path d="M0 -36C22 -36 32 -20 31 -2C30 18 18 30 0 30S-30 18 -31 -2C-32 -20 -22 -36 0 -36Z" fill="${f}"/>${P('M12 -34C28 -28 32 -14 31 -2C30 18 18 30 0 30C24 18 26 -10 12 -34Z', fd)}<path d="M0 -14C6 -22 23 -18 22 -4C21 4 22 6 23 14C23 30 12 38 0 38S-23 30 -23 14C-22 6 -21 4 -22 -4C-23 -18 -6 -22 0 -14Z" fill="#d9b08c"/>${L('M-17 -5q5 -6 10 0M7 -5q5 -6 10 0', INK, 2.500)}${L('M-2.500 5h.1M2.500 5h.1', '#7a5640', 2.600)}<ellipse cy="22" rx="12.500" ry="12" fill="#8e3b30"/><path d="M-9 27Q0 17 9 27Q7 33.500 0 33.500T-9 27Z" fill="#e58f86"/>${P('M-7 11.500Q0 9 7 11.500V15H-7Z', WHITE)}</g>`;
  const heart = (x, y, s, c = '#dc7d86') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 6C-10 -2 -14 -6 -14 -11C-14 -15 -11 -18 -7 -18C-4 -18 -2 -16 0 -14C2 -16 4 -18 7 -18C11 -18 14 -15 14 -11C14 -6 10 -2 0 6Z" fill="${c}"/>`;
  const win = (x, y, w, h, c = '#bfe0ee', i = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${WHITE}"/><rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" fill="${c}"/>${i}${P(`M${x + w / 2 - 1.500} ${y}h3v${h}h-3z`, WHITE)}`;
  const snow = (x, y, r = 8, c = WHITE) => L(`M${x} ${y - r}V${y + r}M${f1(x - r * .87)} ${f1(y - r / 2)}L${f1(x + r * .87)} ${f1(y + r / 2)}M${f1(x - r * .87)} ${f1(y + r / 2)}L${f1(x + r * .87)} ${f1(y - r / 2)}`, c, 2.600);
  const sofa = (x, y, w, c = '#8f83bd', d = '#7a6ca8') => `<rect x="${x + 8}" y="${y}" width="${w - 16}" height="62" rx="13" fill="${c}"/><rect x="${x + 8}" y="${y + 36}" width="${w - 16}" height="32" fill="${d}"/>`;
  const arms = (x, y, w, c = '#a99bd4') => `<rect x="${x}" y="${y}" width="20" height="46" rx="9" fill="${c}"/><rect x="${x + w - 20}" y="${y}" width="20" height="46" rx="9" fill="${c}"/>`;
  const MOM = { hair: 'b', style: 'bob', top: '#c9634e', topD: '#a34a38' }, BOY = { hair: 'b', style: 'spike', top: '#e5b844', topD: '#c99a35' }, DAD = { hair: 'k', style: 'short', top: '#6a98bd', topD: '#4f7b9e' }, GIRL = { hair: 'c', style: 'twin', top: '#5f9f7f', topD: '#477d63' };
  const yawn = { eye: 'shut', mouth: YAWN };

  // ========== あくびって なに？ ==========
  add('yb-animals', '320 250', 'あくびは、せぼねの ある どうぶつの 5つの なかま（さかな・りょうせいるい・はちゅうるい・とり・ほにゅうるい）すべてで みられる', `${bg(250, '#d5e8ec')}${cloud(196, 30, .8)}${P('M0 112Q70 96 160 106T320 98V250H0Z', '#b5d0a0')}${P('M0 138Q100 126 200 134T320 128V250H0Z', '#93b97f')}
    ${P('M0 154H132C138 178 130 202 116 214H0Z', '#7fb2cb')}${P('M0 154H132L131 161H0Z', '#b7dbe6')}${P('M0 206Q60 198 121 210L116 216H0Z', '#c9b48a')}${L('M14 208q-5 -10 0 -18t0 -16M106 208q5 -8 0 -16t2 -14', '#5f9f7f', 4)}
    ${P('M30 183L12 170Q17 183 12 197Z', '#c98440')}${P('M44 172Q54 160 68 172Z', '#c98440')}${P('M26 183C36 165 66 163 82 176L74 183L81 191C66 202 38 200 26 183Z', '#e8a552')}${P('M30 187C44 194 66 194 78 188L81 191C66 202 40 200 30 187Z', '#f5cf93')}${P('M82 176L74 183L81 191C85 187 85 180 82 176Z', '#8e3b30')}<circle cx="69" cy="176" r="2.600" fill="${INK}"/>${P('M50 182q-10 1 -11 9q9 0 13 -6z', '#c98440')}
    <ellipse cx="112" cy="156" rx="34" ry="6" fill="#4f8f66"/>${L('M90 150q-8 -14 6 -16M134 150q8 -14 -6 -16', '#5a9b58', 9)}<ellipse cx="112" cy="140" rx="21" ry="16" fill="#79b765"/><circle cx="102" cy="121" r="7" fill="#79b765"/><circle cx="122" cy="121" r="7" fill="#79b765"/><ellipse cx="112" cy="134" rx="15" ry="9.500" fill="#8e3b30"/><ellipse cx="112" cy="139" rx="9" ry="4" fill="#e58f86"/>${L('M98 121q4 -4 8 0M118 121q4 -4 8 0', INK, 2)}${L('M101 150l-3 6M123 150l3 6', '#5a9b58', 6)}
    <g transform="translate(-10 0)">${P('M150 206C152 186 170 180 190 182C212 176 232 188 232 206Z', '#a49c90')}${P('M196 182C214 178 232 188 232 206H214C216 196 210 188 196 182Z', '#8b8378')}${L('M162 172C144 172 140 184 146 196', '#a87f46', 6)}${L('M172 176l-6 9M184 176l2 9M200 174l-4 9M208 173l5 9', '#a87f46', 4.500)}${P('M158 173C170 160 196 160 212 166L230 154L226 164L234 174C216 178 178 182 158 175Z', '#c79a58')}${P('M230 154L216 166L234 174L225 164Z', '#8e3b30')}<circle cx="215" cy="161" r="1.900" fill="${INK}"/>${L('M176 167h.1M187 165h.1M198 166h.1', '#8f6a38', 4)}</g>
    ${L('M0 74C40 70 80 76 124 66M92 72L112 84', '#8a6449', 7)}${P('M116 64q10 -14 18 -4q-4 10 -18 4zM108 84q12 -4 14 6q-10 4 -14 -6z', '#5f9f7f')}${L('M54 62v10M62 62v10', '#c07a35', 2.600)}${P('M42 44L18 58L24 64L46 58Z', '#4f7b9e')}<ellipse cx="57" cy="48" rx="20" ry="15" fill="#6a98bd"/>${P('M50 60C62 66 76 58 77 46C70 56 60 58 50 60Z', '#f1e2c4')}<circle cx="71" cy="32" r="11.500" fill="#6a98bd"/>${P('M80 27L97 17L83 33L95 42L78 38Z', '#e5a13e')}${P('M81 29L88 28L83 33L88 38L80 37Z', '#8e3b30')}<circle cx="74" cy="29" r="2" fill="${INK}"/>${P('M40 46C50 38 62 42 64 50C56 58 44 56 40 46Z', '#4f7b9e')}
    ${shadow(265, 197, 34, 5)}${dog(265, 108, .88)}
    ${tag(154, 48, 'とり', 72, 44)}${tag(44, 228, 'さかな', 50, 190)}${tag(174, 118, 'かえる', 126, 128)}${tag(192, 208, 'とかげ', 180, 171)}${tag(265, 58, 'いぬ')}${T(196, 240, '5つの なかま ぜんぶで みられる', 13)}`);

  add('yb-dugong', '320 230', 'すいぞくかんの ジュゴンを やく 20じかん みて、みずの なかで あくびのような うごきを 14かい みつけた。いきを すわなくても あくびは できる', `${bg(230, '#3f6f8c')}${P('M0 14H320V176H0Z', '#7dbad0')}${P('M0 14H320V22H0Z', '#d6eef2')}${P('M50 22L96 22L60 176H0V150ZM180 22H214L200 176H140Z', '#a5d4e0', ' opacity=".45"')}${P('M0 156Q80 146 170 156T320 150V176H0Z', '#d9c79c')}${L('M296 156q-7 -12 0 -22t0 -22M308 156q6 -10 0 -20M12 158q6 -10 0 -20', '#4f8f77', 5)}
    ${P('M176 116C166 128 158 142 148 146C142 140 150 120 160 108Z', '#7b8a8f')}
    ${P('M74 86L44 66C34 59 24 56 14 58C20 72 28 82 38 92C28 102 22 114 20 128C34 124 50 112 74 100Z', '#8d9ca1')}
    ${P('M60 94C88 56 150 44 200 56C224 60 244 70 252 84C258 94 257 108 250 116L230 110L214 116L232 128C226 136 210 134 198 126C162 140 104 128 60 94Z', '#a3b0b3')}${P('M60 94C104 112 160 118 206 112L214 116L232 128C226 136 210 134 198 126C162 140 104 128 60 94Z', '#c3cdcd')}${P('M252 84C258 94 257 108 250 116L238 112C245 104 247 94 244 84Z', '#8d9ca1')}
    ${P('M236 112L214 116L232 128C238 124 240 118 236 112Z', '#8e3b30')}${P('M218 117Q227 116 232 126Z', '#e58f86')}${L('M218 82q4 -4 8 0', INK, 2.600)}${L('M243 76h.1M246 104h.1M250 98h.1M251 106h.1', '#5f6d72', 3)}${P('M190 116C186 134 176 150 164 154C158 146 164 124 176 110Z', '#8d9ca1')}
    ${L('M88 76C120 60 160 56 196 62', '#c3cdcd', 5, ' opacity=".6"')}
    ${P('M0 176H320V184H0Z', '#2f566e')}<g transform="translate(-26 0)">${P('M54 230C54 202 62 192 76 190A16 16 0 1 1 90 190C104 192 112 202 112 230Z', '#274a60')}${P('M120 230C120 212 126 206 135 204A11.500 11.500 0 1 1 147 204C156 206 162 212 162 230Z', '#274a60')}</g>
    ${tag(272, 42, 'ジュゴン', 214, 66)}${tag(232, 208, 'やく 20じかんで 14かい', undefined, undefined, 12)}${tag(82, 38, 'みずの なかで あくび')}`);

  add('yb-look', '320 256', 'あさ おきた ときや ねる まえに、かぞくの あくびを みる。めが ぎゅっと しまるか、なみだが でるか、のびも するか。はじまりから おわりまで かぞえて 6くらいか', `${room(256, 178, '#e6e3f0', '#cfa97a')}${win(176, 14, 62, 58, '#fbe3b0', sun(192, 50, 9))}
    <rect x="4" y="112" width="160" height="70" rx="10" fill="#b98a5c"/><rect x="26" y="106" width="104" height="50" rx="16" fill="${WHITE}"/>
    ${limb('M42 164C20 140 18 90 42 62', '#7a6ca8', 20)}${limb('M42 164C20 140 18 90 42 62', '#a99bd4', 15)}${limb('M114 164C138 140 140 90 116 62', '#7a6ca8', 19)}<circle cx="43" cy="56" r="9.500" fill="#fbdcc0"/><circle cx="116" cy="56" r="9.500" fill="#e6b58e"/>
    ${head(78, 102, .68, { hair: 'k', style: 'short', eye: 'tight', mouth: YAWN, top: '#a99bd4', topD: '#8f83bd', extra: tear(39, 18, .72) })}
    ${P('M0 172Q80 158 168 172V214H0Z', '#7fb2cb')}${P('M0 172Q80 158 168 172V182Q80 168 0 182Z', '#b7dbe6')}${P('M124 167Q150 169 168 172V214H136C140 196 136 180 124 167Z', '#6a9db8')}
    ${side(268, 148, .52, { ...BOY, hair: 'b', eye: 'open', mouth: 'o', flip: true })}
    ${[1, 2, 3, 4, 5, 6].map((n, i) => num(195 + i * 22, [106, 98, 93, 91, 92, 96][i] - 4, n)).join('')}
    ${tag(30, 24, 'のび', 43, 54)}${tag(163, 82, 'め', 93, 102)}${tag(174, 142, 'なみだ', 107, 116)}
    ${P('M0 206H320V256H0Z', '#c49b6b')}${cp(221, 'はじまりから おわりまで かぞえる')}${T(160, 248, '6くらいに なるかな？', 14, WHITE, 'middle', 700)}`);

  // ========== どうして うつるの？ ==========
  add('yw-sequence', '320 214', 'あくびは、くちをあけていきをふかくすい、いちばんおおきくあけたあと、みじかくはく。1かいでやく6びょう', `${bg(214, '#d9e9e4')}${P('M107 0H213V152H107Z', '#f3e2c4')}${P('M213 0H320V152H213Z', '#f3d6c4')}
    ${side(38, 82, .6, { ...BOY, hair: 'c', style: 'short', eye: 'open', mouth: 'open', top: '#5f9f7f', topD: '#477d63' })}${side(148, 82, .6, { hair: 'c', eye: 'tight', mouth: YS, rot: -8, top: '#5f9f7f', topD: '#477d63' })}${side(250, 82, .6, { hair: 'c', eye: 'shut', mouth: 'o', top: '#5f9f7f', topD: '#477d63' })}
    ${cur('M104 76C94 88 88 96 80 98', 72, 100, -98, '#4f86b0', 6)}${L('M102 98Q94 106 82 107M100 58Q94 72 80 82', '#8fb6d3', 3.500)}
    ${cur('M280 98L298 100', 304, 101, 96, '#e0803e', 6)}
    ${L('M198 74l7 -5M200 90h9M196 106l7 5', '#c9634e', 3.500)}
    ${tag(53, 20, 'ふかく すう')}${tag(160, 20, 'いちばん おおきく', undefined, undefined, 11.500)}${tag(267, 20, 'みじかく はく')}
    ${P('M0 149H320V214H0Z', '#b9cbb8')}<rect x="24" y="158" width="178" height="22" rx="6" fill="#4f86b0"/><rect x="206" y="158" width="90" height="22" rx="6" fill="#d9783a"/>${T(113, 173.500, 'すう ながい', 12.500, '#fff', 'middle', 700)}${T(251, 173.500, 'はく みじかい', 11.500, '#fff', 'middle', 700)}${T(160, 201, '1かい やく 6びょう', 15, '', 'middle', 700)}`);

  add('yw-fetus', '320 240', 'おかあさんのおなかのなかのあかちゃんも、はやければ12しゅうごろからあくびをしている', `${room(240, 208, '#e9e3d2', '#c9a27c')}${win(14, 16, 50, 62, '#bfe0ee', cloud(36, 46, .5))}${plant(26, 212)}
    ${side(104, 54, .6, { ...MOM, hair: 'b', style: 'tail', eye: 'down', mouth: 'smile', body: false })}${P('M92 74H114V94H92Z', SK[1])}
    ${P('M84 90C64 100 56 130 58 168L50 240H172C214 226 226 176 200 138C180 112 146 112 130 100C122 92 118 88 114 88Q102 98 92 88Z', '#5f9f7f')}${P('M84 90C64 100 56 130 58 168L50 240H84C76 190 74 130 98 94L92 88Z', '#477d63')}
    <circle cx="150" cy="166" r="61" fill="${WHITE}"/><circle cx="150" cy="166" r="56" fill="#dd9f9b"/><circle cx="150" cy="166" r="48" fill="#f3cbc0"/><circle cx="144" cy="160" r="36" fill="#f8ddd2" opacity=".7"/>
    ${L('M144 184C160 206 184 200 192 180', '#c97f86', 5)}
    ${P('M118 168C104 180 110 204 134 206C152 208 166 200 164 190C158 178 146 168 136 162Z', '#efbf9c')}${limb('M130 196C148 198 160 192 166 180C170 176 172 182 176 184', '#e2a985', 11)}${limb('M126 192C144 194 154 186 160 174C164 168 168 174 172 176', '#f8d6b8', 11)}
    <path d="M136 118C156 118 168 130 168 146C168 150 172 153 173 156C174 159 171 160 168 160C168 172 158 180 140 180C118 180 106 166 106 149C106 130 118 118 136 118Z" fill="#f8d6b8"/><path d="M168 160C168 172 158 180 140 180C126 180 116 174 111 166C134 174 156 170 168 160Z" fill="#efbf9c"/>
    <ellipse cx="160" cy="165" rx="6.500" ry="8" fill="#8e3b30"/><ellipse cx="160" cy="169.500" rx="4.500" ry="3" fill="#e58f86"/>${L('M149 148q5 -5 10 0', INK, 2.600)}<circle cx="146" cy="159" r="5" fill="#eda9a0" opacity=".8"/><ellipse cx="126" cy="156" rx="5" ry="6.500" fill="#efbf9c"/>${limb('M128 186C140 190 148 186 152 180', '#efbf9c', 9)}
    ${tag(246, 100, 'ふぁ〜', 163, 162, 14, '#a34a38')}${T(236, 32, 'おなかの なかでも', 13)}${T(236, 54, 'あくび', 18, '#a34a38', 'middle', 700)}${tag(256, 192, 'はやければ', undefined, undefined, 12)}${tag(253, 217, '12しゅう ごろから', undefined, undefined, 11.500)}`);

  const tank = (x, y, c, d, l) => `${shadow(x, y + 90, 22, 4)}<rect x="${x - 4}" y="${y - 12}" width="8" height="14" fill="#8b9598"/><rect x="${x - 9}" y="${y - 14}" width="18" height="6" rx="3" fill="#6b757a"/><path d="M${x - 18} ${y + 16}Q${x - 18} ${y} ${x} ${y}T${x + 18} ${y + 16}V${y + 90}H${x - 18}Z" fill="${c}"/><path d="M${x + 6} ${y}Q${x + 18} ${y + 2} ${x + 18} ${y + 16}V${y + 90}H${x + 6}Z" fill="${d}"/><rect x="${x - 12}" y="${y + 16}" width="5" height="62" rx="2.500" fill="${l}"/>`;
  const mask = c => `${P('M-22 14Q0 -4 22 14Q24 44 0 46Q-24 44 -22 14Z', c, ' opacity=".82"')}${L('M-21 18L-48 10M21 18L48 10', c, 4)}<circle cx="0" cy="38" r="7" fill="#7d99a6"/>`;
  add('yw-oxygen', '320 240', 'さんそ100％のくうきをすっても、あくびはへらない。にさんかたんそが3％や5％のくうきをすっても、あくびはふえない', `${bg(240, '#d3e5ee')}${P('M160 0H320V240H160Z', '#dde9cf')}${P('M0 150H320V240H0Z', '#c3b89f')}${P('M0 146H320V152H0Z', WHITE)}
    ${tank(30, 58, '#6a98bd', '#4f7b9e', '#a9cbe2')}${tank(190, 58, '#74ac7e', '#568b62', '#b4d6b2')}
    ${head(104, 82, .62, { ...BOY, hair: 'b', style: 'short', mouth: 'flat', extra: mask('#e6f4f8') })}${head(266, 82, .62, { hair: 'c', style: 'bob', top: '#8f83bd', topD: '#7a6ca8', mouth: 'flat', extra: mask('#eef6e4') })}
    ${L('M30 44C30 22 66 30 62 70C58 112 80 124 104 107', '#8b9598', 5)}${L('M190 44C190 22 228 30 224 70C220 112 242 124 266 107', '#8b9598', 5)}
    ${tag(41, 170, 'さんそ')}${T(41, 194, '100%', 14, '', 'middle', 700)}${tag(114, 170, 'あくびは')}${T(114, 194, 'へらない', 15, '#a34a38', 'middle', 700)}
    ${T(204, 167, 'にさん', 12)}${T(204, 181, 'かたんそ', 12)}${T(204, 198, '3%・5%', 14, '', 'middle', 700)}${tag(272, 170, 'あくびは')}${T(272, 194, 'ふえない', 15, '#a34a38', 'middle', 700)}${P('M159 0H161V206H159Z', WHITE)}
    ${cp(221, 'さんそが たりないから…では なさそう')}`);

  add('yw-video', '320 250', 'おとこのひとのあくびのビデオを5ふんみると、100にんのうち55にんがあくびをした。えがおのビデオでは21にんだった', `${bg(250, '#c4d0d8')}${P('M160 0H320V250H160Z', '#d8d3c0')}${P('M0 124H160V250H0Z', '#8d9daa')}${P('M160 124H320V250H160Z', '#ada489')}
    ${tv(26, 8, 108, 80, man(80, 42, .35, 1), '#f3e0b8')}${tv(186, 8, 108, 80, man(240, 42, .35, 0), '#cfe5d8')}
    ${tag(80, 113, 'あくびの ビデオ')}${tag(240, 113, 'えがおの ビデオ')}
    ${crowd(16, 214, 10, 100, 55, 9)}${crowd(176, 214, 10, 100, 21, 9)}
    ${T(130, 178, '55', 27, '#fff', 'middle', 700)}${T(130, 197, 'にん', 14, '#fff', 'middle', 700)}${T(290, 178, '21', 27, '', 'middle', 700)}${T(290, 197, 'にん', 14, '', 'middle', 700)}
    ${cp(236, '100にんの うち あくびを した ひと（5ふん）', 12)}`);

  add('yw-mask', '320 236', 'あくびのかおのくちだけをかくしても、かくさないかおとおなじくらいうつった。くちだけをみせても、えがおのビデオとかわらなかった', `${bg(236, '#dcd5e6')}${P('M0 160H320V236H0Z', '#a698bd')}
    ${[0, 1, 2].map(i => `${P(`M${8 + i * 105} 96H${102 + i * 105}V102H${8 + i * 105}Z`, '#b58d63')}`).join('')}
    ${tv(9, 8, 92, 78, man(55, 39, .345, 1), '#f3e0b8')}${tv(114, 8, 92, 78, man(160, 39, .345, 1) + `<rect x="140" y="41" width="40" height="17" rx="4" fill="#7f8c91"/><rect x="140" y="41" width="40" height="5" rx="2.500" fill="#a5b0b4"/>`, '#f3e0b8')}${tv(219, 8, 92, 78, `<rect x="243" y="27" width="44" height="40" rx="6" fill="${SK[0]}"/><g transform="translate(265 23) scale(.8)">${YAWN}</g>`, '#2f383d')}
    ${tag(55, 116, 'かお ぜんぶ', undefined, undefined, 12)}${tag(160, 116, 'くちを かくす', undefined, undefined, 12)}${tag(265, 116, 'くちだけ', undefined, undefined, 12)}
    ${mini(55, 153, .92, { t: '#e5b844', m: 'y' })}${mini(160, 153, .92, { t: '#5f9f7f', m: 'y', long: true, h: '#7c5238' })}${mini(265, 153, .92, { t: '#c9634e', m: 'n', h: '#3f3834' })}
    ${P('M0 184H320V236H0Z', '#8878a3')}${T(55, 202, 'うつる', 15, '#fff', 'middle', 700)}${T(160, 202, 'うつる', 15, '#fff', 'middle', 700)}${T(265, 202, 'うつりにくい', 14, '#fff', 'middle', 700)}${cp(221, 'かおと からだ ぜんたいの ようすで うつる', 12)}`);

  const book = (x, y, s, l = '', r = '', c = '#c9634e') => `<g transform="translate(${x} ${y}) scale(${s})">${P('M-40 -24Q-18 -32 0 -22Q18 -32 40 -24V28Q18 20 0 30Q-18 20 -40 28Z', c)}${P('M-36 -27Q-16 -34 0 -24V25Q-16 16 -36 23Z', WHITE)}${P('M36 -27Q16 -34 0 -24V25Q16 16 36 23Z', '#efe8d8')}${l}${r}</g>`;
  add('yw-read', '320 256', 'あくびのぶんしょうを5ふんよむと100にんのうち30にん、しゃっくりのぶんしょうでは11にんがあくびをした。あくびのことをかんがえると、30ぷんのうちに88にんがあくびをした', `${bg(256, '#e9d9b8')}${P('M107 0H213V256H107Z', '#cfdfe0')}${P('M213 0H320V256H213Z', '#dcd5e8')}${P('M0 116H107V256H0Z', '#c6ad7c')}${P('M107 116H213V256H107Z', '#9fbabd')}${P('M213 116H320V256H213Z', '#aea2c6')}
    ${mini(53, 32, .95, { t: '#6a98bd', m: 'n' })}${book(53, 66, .72, mini(-18, -3, .52, { m: 'y', body: false }), mini(18, -3, .52, { m: 'y', body: false, long: true, h: '#7c5238' }))}
    ${mini(160, 27, .95, { t: '#5f9f7f', m: 'n', long: true, h: '#7c5238' })}${book(160, 67, 1.15, '', '', '#4f7b9e')}${T(139.500, 66, 'ひっく', 11.5)}${T(180.500, 66, 'ひっく', 11.5)}
    ${mini(242, 52, .86, { t: '#c9634e', m: 'n', h: '#3f3834' })}<path d="M264 36C258 22 268 12 278 14C284 4 302 6 304 16C316 18 316 36 306 40C300 50 284 50 280 44C272 48 264 44 264 36Z" fill="${WHITE}"/><circle cx="263" cy="51" r="4" fill="${WHITE}"/><circle cx="257" cy="58" r="2.400" fill="${WHITE}"/>${mini(288, 29, .58, { m: 'y', body: false })}
    ${P('M0 86H320V118H0Z', '#f4efe6')}
    ${T(53, 99, 'あくびの', 12)}${T(53, 113, 'はなしを よむ', 12)}${T(160, 99, 'しゃっくりの', 12)}${T(160, 113, 'はなしを よむ', 12)}${T(266, 99, 'あくびを', 12)}${T(266, 113, 'かんがえる', 12)}
    ${crowd(17.5, 208, 10, 100, 30, 8)}${crowd(124, 208, 10, 100, 11, 8)}${crowd(230.5, 208, 10, 100, 88, 8)}
    ${[['30にん', 53, '5ふん'], ['11にん', 160, '5ふん'], ['88にん', 266, '30ぷん']].map(([a, x, b]) => T(x, 230, a, 17, '', 'middle', 700) + T(x, 246, `${b}で`, 12)).join('')}`);

  add('yw-hear', '320 230', 'かべのむこうでだれかがあくびをして、すがたはみえなくても、こえがきこえるだけで、あくびをしたくなる', `${bg(230, '#dfe6d3')}${P('M160 0H320V194H160Z', '#f0dcc6')}${P('M0 158H320V230H0Z', '#c9a06c')}${P('M0 154H320V159H0Z', WHITE)}
    ${sofa(0, 98, 132)}${head(70, 100, .68, { ...DAD, ...yawn })}${P('M0 183H150V230H0Z', '#c9a06c')}${arms(4, 140, 128)}
    ${P('M146 0H168V194H146Z', '#b7a48c')}${P('M146 0H151V194H146Z', '#d3c3ab')}${P('M163 0H168V194H163Z', '#9c8a73')}
    ${L('M180 74q9 14 0 28M190 66q14 22 0 44M200 58q19 30 0 60', '#c9634e', 4)}
    ${win(270, 14, 42, 48)}${head(258, 116, .56, { ...GIRL, ...yawn })}
    ${P('M196 176H320V184H196Z', '#a8764c')}${P('M204 184H212V212H204ZM304 184H312V212H304Z', '#8a5b38')}${P('M224 170h40l4 6h-48z', WHITE)}${L('M228 173h30', '#6a98bd', 2)}
    ${T(70, 32, 'ふぁ〜あ', 20, '#a34a38', 'middle', 700)}${T(232, 44, 'ふぁ〜', 15, '#a34a38', 'middle', 700)}
    ${P('M0 194H320V230H0Z', '#b98d5b')}${cp(212, 'すがたが みえなくても、きこえる だけで うつる', 12)}`);

  add('yw-closeness', '320 236', 'あくびは、かぞく、ともだち、しりあい、しらないひと、のじゅんにうつりやすかった', `${bg(236, '#cfe5ea')}${cloud(296, 58, .6)}${P('M0 150Q80 110 180 128T320 118V236H0Z', '#a9c79a')}${tree(306, 158, 1.1)}
    ${[['#c9634e', '#dd8a78', 86, { m: 'y', t: '#e5b844' }], ['#d99a3e', '#ecbf73', 110, { m: 'y', long: true, h: '#7c5238', t: '#5f9f7f' }], ['#5a9478', '#86b89d', 134, { m: 'o', t: '#8f83bd', h: '#3f3834' }], ['#7d8c94', '#a7b3b8', 158, { m: 'n', t: '#6b757a', h: '#3f3834' }]].map(([c, d, y, o], i) => { const x = 4 + i * 78; return mini(x + 39, y - 44, .9, o) + P(`M${x} ${y}H${x + 78}V204H${x}Z`, c) + P(`M${x} ${y}H${x + 78}V${y + 7}H${x}Z`, d) + num(x + 39, y + 17, i + 1); }).join('')}
    ${P('M0 184H320V236H0Z', '#7fa573')}${T(43, 200, 'かぞく', 13)}${T(121, 200, 'ともだち', 13)}${T(199, 200, 'しりあい', 13)}${T(277, 200, 'しらない ひと', 11.5)}
    ${tag(232, 24, 'うつりやすい じゅん', undefined, undefined, 12)}${cp(221, 'なかよしほど うつりやすい', 14)}`);

  const wedge = (x, y, r, a) => `<circle cx="${x}" cy="${y}" r="${r + 3}" fill="#4f7b9e"/><circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/>${P(`M${x} ${y}V${y - r}A${r} ${r} 0 ${a > Math.PI ? 1 : 0} 1 ${f1(x + r * Math.sin(a))} ${f1(y - r * Math.cos(a))}Z`, '#e8a552')}${L(`M${x} ${y}L${f1(x + r * .8 * Math.sin(a))} ${f1(y - r * .8 * Math.cos(a))}`, INK, 2.400)}`;
  add('yw-delay', '320 240', 'かぞくやともだちのあくびはすぐうつる。しりあいやしらないひとのあくびは、うつるまでにじかんがかかる', `${bg(240, '#efe0ca')}
    ${sofa(8, 48, 184)}${mini(52, 58, 1.02, { m: 'y', long: true, t: '#c9634e' })}${mini(148, 58, 1.02, { m: 'y', t: '#e5b844' })}${arms(4, 70, 192)}${P('M0 109H320V120H0Z', '#c9a06c')}
    ${cur('M78 60H110', 116, 60, 90)}${wedge(246, 66, 21, .7)}${T(290, 73, 'すぐ', 18, '#a34a38', 'middle', 700)}
    ${P('M0 120H320V240H0Z', '#c3d6dc')}${P('M20 150H300V206H20Z', '#e4eff2')}${P('M14 143H306V151H14Z', '#5f7c8a')}${P('M24 151H29V214H24ZM291 151H296V214H291Z', '#7d99a6')}
    ${mini(56, 176, .82, { m: 'y', t: '#7d99a6', h: '#3f3834' })}${mini(264, 176, .82, { m: 'y', t: '#e5b844' })}${P('M30 206H290V214H30Z', '#a8764c')}${P('M0 214H320V240H0Z', '#98a3a3')}${P('M44 214h6v12h-6zM270 214h6v12h-6z', '#8a5b38')}
    ${cur('M84 180H226', 234, 180, 90, '#c97f3e', 5, '1 10')}${wedge(158, 180, 17, 4.9)}
    ${tag(74, 18, 'かぞく・ともだち', undefined, undefined, 12.500)}${tag(98, 134, 'しりあい・しらない ひと', undefined, undefined, 12.500)}${tag(160, 226, 'じかんが かかる')}`);

  add('yw-dog', '320 240', 'いぬのまえでひとがあくびをすると、いぬもあくびをすることがある。しらないひとより、かいぬしのあくびのほうがよくうつった', `${bg(240, '#cfe5ea')}${cloud(150, 24, .9)}${P('M0 96Q80 78 170 92T320 84V240H0Z', '#a9c79a')}${tree(132, 98, .9)}${P('M0 150H320V240H0Z', '#8fb57c')}
    ${head(52, 72, .64, { ...DAD, ...yawn, top: '#e5b844', topD: '#c99a35' })}${head(270, 72, .64, { hair: 'c', style: 'bun', ...yawn, top: '#8b9598', topD: '#6b757a' })}
    ${shadow(160, 194, 38, 5)}${dog(160, 112, .82)}${L('M150 146C120 166 96 152 88 140', '#c9634e', 3)}
    ${cur('M92 62Q112 62 122 76', 126, 85, 152, '#c9634e', 7)}${cur('M230 62Q210 62 200 76', 195, 85, 208, '#8b8f92', 4, '1 8')}${heart(108, 50, .6, '#c9634e')}
    ${P('M0 150H100V196H0ZM220 150H320V196H220Z', '#7da36b')}${tag(50, 164, 'かいぬし')}${T(50, 190, 'よく うつる', 14, '', 'middle', 700)}${tag(270, 164, 'しらない ひと', undefined, undefined, 12)}${T(270, 190, 'うつりにくい', 14, '', 'middle', 700)}
    ${P('M0 200H320V240H0Z', '#6f9660')}${cp(220, '29ひき ちゅう 21ぴきが あくびを した しらべも', 11.500)}`);

  add('yw-chimp', '320 250', 'チンパンジーは、おなじむれのなかまがあくびをするビデオのほうが、しらないむれのチンパンジーのビデオより、よくあくびをした', `${bg(250, '#cfdcc4')}${P('M0 128H320V250H0Z', '#9dbb86')}${P('M0 122H320V130H0Z', '#8a6449')}${L('M20 0V122M300 0V122', '#a9805a', 9)}
    ${tv(14, 10, 104, 84, chimp(66, 46, .72, undefined, undefined, true).replace(/M-40 78C.*?Z/, 'M-40 45C-38 32 -26 28 0 28S38 32 40 45Z').replace(/M20 34C38.*?Z/, 'M20 33C34 34 38 38 40 45H26Z'), '#b5d6a6')}${tv(202, 10, 104, 84, chimp(254, 46, .72, '#6f5644', '#594335', true).replace(/M-40 78C.*?Z/, 'M-40 45C-38 32 -26 28 0 28S38 32 40 45Z').replace(/M20 34C38.*?Z/, 'M20 33C34 34 38 38 40 45H26Z'), '#e3cfa2')}
    ${tag(70, 124, 'おなじ むれの なかま', undefined, undefined, 11.500)}${tag(254, 124, 'しらない むれ', undefined, undefined, 12)}
    ${shadow(160, 218, 52, 6)}${chimp(160, 158, 1, undefined, undefined, true)}${limb('M130 196C118 206 120 216 132 217', '#42342d', 15)}${limb('M190 196C202 206 200 216 188 217', '#42342d', 15)}<ellipse cx="140" cy="219" rx="13" ry="6.500" fill="#d9b08c"/><ellipse cx="180" cy="219" rx="13" ry="6.500" fill="#c99b7a"/>
    ${cur('M56 142Q74 162 98 164', 108, 164, 92, '#c9634e', 7)}${cur('M264 142Q246 162 222 164', 212, 164, 268, '#7f8c91', 4, '1 8')}
    ${T(58, 196, 'よく うつる', 15, '', 'middle', 700)}${T(264, 196, 'うつりにくい', 14, '', 'middle', 700)}${P('M0 224H320V250H0Z', '#7f9f6a')}${T(160, 242, 'なかまの あくびが うつりやすい', 12.500)}`);

  add('yw-age', '320 250', 'となりでおとながあくびをしたとき、20にんのうち、1さいは0にん、2さいは1にん、3さいは2にん、4さいは7にん、5〜6さいは8にんがあくびをした', `${bg(250, '#dfe6d3')}${P('M0 84H320V250H0Z', '#d3b083')}${P('M0 80H320V85H0Z', WHITE)}<ellipse cx="78" cy="96" rx="66" ry="10" fill="#c9634e" opacity=".55"/>
    ${mini(50, 38, 1.12, { m: 'y', long: true, t: '#6a98bd' })}${mini(112, 60, .78, { m: 'n', t: '#e5b844', h: '#7c5238' })}${book(62, 86, .5)}
    ${P('M156 14H306Q314 14 314 22V60Q314 68 306 68H156Q148 68 148 60V22Q148 14 156 14Z', WHITE)}${T(231, 35, '20にんの うち、あくびが', 12.500)}${T(231, 55, 'うつった こども', 12.500)}
    ${[['0にん', '1さい', 0], ['1にん', '2さい', 1], ['2にん', '3さい', 2], ['7にん', '4さい', 7], ['8にん', '5〜6さい', 8]].map(([a, b, k], i) => { const x = 34 + i * 63; return `<rect x="${x - 29}" y="106" width="58" height="104" rx="9" fill="${k > 5 ? '#f6e3c0' : '#e6cda6'}"/>${crowd(x - 18.75, 180, 4, 20, k, 12.5)}${T(x, 204, a, 15, k > 5 ? '#a34a38' : '', 'middle', 700)}${T(x, 225, b, 12.5)}`; }).join('')}
    ${T(160, 244, '4さいごろから ぐっと ふえる', 13, '', 'middle', 700)}`);

  add('yw-age-video', '320 250', 'あくびのビデオをみせたしらべでは、5さいよりしたのこはだれもあくびをしなかった。おとなとおなじくらいうつるのは9〜11さいごろ', `${bg(250, '#d8e3ea')}${tv(12, 8, 78, 58, man(51, 33, .245, 1), '#f3e0b8')}${tag(208, 36, 'あくびの ビデオを みせると…', undefined, undefined, 12)}
    ${P('M0 112H106V190H0Z', '#b4c3cc')}${P('M106 112H220V190H106Z', '#ecd3a0')}${P('M220 112H320V190H220Z', '#e5a98f')}${P('M0 88H106V112H0Z', '#93a7b3')}${P('M106 88H220V112H106Z', '#d9ab56')}${P('M220 88H320V112H220Z', '#c9634e')}
    ${T(53, 105, 'うつらない', 13, '', 'middle', 700)}${T(163, 105, 'だんだん', 13, '', 'middle', 700)}${T(270, 105, 'おとなと おなじ', 11.5, '#fff', 'middle', 700)}
    ${[...Array(10)].map((_, i) => { const x = 35 + i * 28.500, s = .46 + i * .02; return mini(x, 172 - 50 * s, s, { lite: true, m: i < 3 ? 'n' : i < 7 ? 'o' : 'y', t: ['#5f9f7f', '#6a98bd', '#8f83bd'][i % 3], h: ['#5a4334', '#3f3834', '#7c5238'][i % 3], long: i % 2 === 1 }) + T(x - (i === 9 ? 2 : 0), 187, i + 2, 13, '', 'middle', 700); }).join('')}
    ${P('M0 172H320V174H0Z', WHITE)}${P('M0 192H320V250H0Z', '#8aa3b2')}${T(16, 187, 'さい', 11.5)}
    ${P('M20 232C20 212 70 206 82 220C88 228 86 238 80 242H26Z', '#f3e2a0')}<circle cx="38" cy="216" r="17" fill="${SK[0]}"/>${L('M34 200q4 -6 8 -1', '#7c5238', 3)}${L('M28 213q4 -5 8 0M41 213q4 -5 8 0', INK, 2)}<ellipse cx="38" cy="223" rx="4.500" ry="5.500" fill="#8e3b30"/>${L('M27 220h.1M49 220h.1', '#eda9a0', 5)}
    ${tag(198, 212, 'ひとりでに でる あくびは', undefined, undefined, 12.500)}${tag(198, 235, 'あかちゃんも する', undefined, undefined, 12.500)}`);

  add('yw-empathy', '320 236', 'あいてのきもちをかんじるちから（きょうかん）と、あくびがうつることがつながっている、とかんがえるひとがいる', `${bg(236, '#f6d9bd')}${sun(160, 126, 26)}${P('M0 132Q90 112 180 126T320 118V236H0Z', '#c3bd8c')}${P('M0 154H320V236H0Z', '#a8a878')}
    ${side(66, 104, .74, { ...DAD, hair: 'k', eye: 'shut', mouth: YS })}${side(247, 104, .74, { hair: 'c', style: 'tail', top: '#c9634e', topD: '#a34a38', eye: 'shut', mouth: 'open', flip: true })}
    ${L('M116 112Q160 142 204 112', '#c9634e', 4, ' stroke-dasharray="1 9"')}${heart(160, 88, 2.1)}<path d="M146 60C139 60 134 66 135 74" stroke="#f3c3c2" stroke-width="4" fill="none" stroke-linecap="round"/>${T(160, 84, '？', 26, '#fff', 'middle', 700)}
    ${T(160, 32, 'きょうかん？', 18, '#a34a38', 'middle', 700)}
    ${P('M0 180H320V236H0Z', '#8f8f60')}${cp(195, 'あいての きもちを かんじる ちから と')}${cp(219, 'つながって いる？')}`);

  add('yw-unknown', '320 236', '328にんをしらべても、うつりやすさのちがいのうち、ねんれいでせつめいできたのはほんのすこし。のこりのほとんどはまだわからない', `${bg(236, '#d3b083')}${P('M0 64H320V68H0ZM0 134H320V138H0Z', '#c29c6d')}
    ${shadow(100, 110, 88, 86, .13)}<circle cx="96" cy="102" r="86" fill="${WHITE}"/><circle cx="96" cy="102" r="78" fill="#dfe3e0"/><circle cx="96" cy="102" r="70" fill="#8d9aa3"/><path d="M96 172A70 70 0 0 0 157 67A78 78 0 0 1 96 172Z" fill="#7a8891"/>
    ${P('M96 102V32A70 70 0 0 1 129.720 40.660Z', '#dfe3e0')}<g transform="translate(5 -9)">${P('M96 102V32A70 70 0 0 1 129.720 40.660Z', '#e0803e')}${P('M96 32A70 70 0 0 1 129.720 40.660L126.500 46.500A63.500 63.500 0 0 0 96 38.500Z', '#f0b27a')}</g>
    ${T(90, 134, '？', 62, '#fff', 'middle', 700)}
    ${L('M112 52L188 46', INK, 1.4)}<circle cx="112" cy="52" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><rect x="188" y="24" width="126" height="44" rx="12" fill="${WHITE}"/>${T(251, 42, 'ねんれいで', 12)}${T(251, 59, 'せつめい できた ぶん', 11.5)}
    ${tag(249, 104, 'まだ わからない ぶん', 146, 116, 11.500)}
    ${mini(222, 162, .8, { m: 'n', t: '#5f9f7f' })}${mini(258, 162, .8, { m: 'y', long: true, t: '#c9634e', h: '#7c5238' })}${mini(294, 162, .8, { m: 'o', t: '#8f83bd', h: '#3f3834' })}
    ${P('M0 200H320V236H0Z', '#a98459')}${cp(218, '328にんを しらべた けっか')}`);

  add('yw-why', '320 236', 'あくびがなんのためにあるのかも、まだこたえはきまっていない。のうのおんどをさげるのでは、というかんがえがしらべられている', `${bg(236, '#5d6a92')}${P('M0 176H320V236H0Z', '#454f73')}<circle cx="160" cy="28" r="13" fill="#f3e2a0"/><circle cx="166" cy="24" r="11.500" fill="#5d6a92"/>${L('M24 150h.1M298 148h.1M118 20h.1M206 40h.1M44 132h.1M282 126h.1', '#f3e7b8', 3.500)}
    <rect x="10" y="12" width="102" height="100" rx="24" fill="${WHITE}"/><circle cx="112" cy="112" r="6" fill="${WHITE}"/><circle cx="121" cy="120" r="3.500" fill="${WHITE}"/><rect x="208" y="12" width="102" height="100" rx="24" fill="${WHITE}"/><circle cx="208" cy="112" r="6" fill="${WHITE}"/><circle cx="199" cy="120" r="3.500" fill="${WHITE}"/>
    ${brain(56, 42, .95)}${L('M22 36q5 -5 10 0M22 47q5 -5 10 0', '#6fb0cf', 3)}${snow(92, 36, 8, '#6fb0cf')}${T(61, 82, 'のうの おんどを', 12)}${T(61, 100, 'さげる？', 13, '#3f6586', 'middle', 700)}
    ${[['#e8a552', 232], ['#8fbf8a', 259], ['#d98a9a', 286]].map(([c, x]) => `<circle cx="${x}" cy="42" r="12" fill="${c}"/>${T(x, 47.5, '？', 15, '#fff', 'middle', 700)}`).join('')}${T(259, 82, 'やくめは', 12)}${T(259, 100, 'いくつも ある？', 12.500, '#3f6586', 'middle', 700)}
    ${head(160, 124, .72, { ...GIRL, hair: 'b', style: 'short', eye: 'shut', mouth: YAWN })}${P('M0 200H320V236H0Z', '#38415f')}${cp(217, 'まだ こたえは きまって いない', 14)}`);

  add('yw-look', '320 240', 'かぞくのあくびと、テレビにうつったしらないひとのあくび。どちらがうつりやすいか、3さいくらいのことと6さいくらいのこでもくらべる', `${room(240, 168, '#e4e8d8', '#c9a27c')}<ellipse cx="156" cy="196" rx="120" ry="16" fill="#b9cbb8"/>
    ${sofa(2, 92, 112, '#d9a05a', '#bd8443')}${head(54, 92, .6, { ...DAD, ...yawn })}${P('M4 163H108V176H4Z', '#a8713a')}${arms(0, 126, 112, '#e6b876')}
    ${P('M218 138H316V166H218Z', '#a8764c')}${P('M218 138H316V144H218Z', '#c9945f')}${tv(224, 50, 88, 74, head(268, 84, .28, { hair: 'c', style: 'bun', ...yawn, top: '#8b9598', topD: '#6b757a' }), '#cfe5d8')}
    ${mini(144, 124, 1.08, { t: '#c9634e', long: true, h: '#7c5238', m: 'n' })}${mini(190, 142, .84, { t: '#e5b844', m: 'n' })}${P('M112 176Q160 168 214 180V196H112Z', '#b9cbb8')}
    ${tag(138, 84, '6さい')}${tag(194, 107, '3さい')}
    ${T(54, 38, 'ふぁ〜あ', 17, '#a34a38', 'middle', 700)}${tag(56, 188, 'かぞくの あくび')}${tag(244, 188, 'しらない ひとの あくび', undefined, undefined, 11.500)}
    ${tag(236, 24, 'テレビ', 268, 53)}${P('M0 204H320V240H0Z', '#b08a62')}${cp(222, 'どっちが うつりやすい？', 15)}`);

  // ========== なんの ために でるの？ ==========
  const pack = (c, d, l) => `<rect x="-36" y="-50" width="72" height="27" rx="10" fill="${d}"/><rect x="-36" y="-50" width="72" height="22" rx="10" fill="${c}"/>${L('M-26 -43H8', l, 4)}`;
  const inBrain = (x, y, s) => `<circle cx="${x}" cy="${y}" r="${f1(27 * s)}" fill="${WHITE}" opacity=".92"/>${brain(x, y, s * .9)}`;
  add('yc-idea', '320 240', 'はなで いきを したり、おでこを ひやしたり すると のうの おんどが さがる。あくびが のうを ひやす ためなら、さきに ひやして おけば あくびは へるはず', `${bg(240, '#c9e0ea')}${P('M184 0H320V240H184Z', '#dfe8d2')}
    ${side(66, 98, .8, { ...DAD, hair: 'b', eye: 'shut', mouth: 'smile', top: '#5f9f7f', topD: '#477d63', extra: `<g transform="rotate(64 34 -30)"><rect x="14" y="-41" width="40" height="17" rx="7" fill="#4f86b0"/><rect x="14" y="-41" width="40" height="12" rx="6" fill="#8cc3dd"/></g>` })}${inBrain(52, 74, .95)}${snow(26, 20, 9)}${snow(130, 36, 10)}
    ${cur('M152 122Q134 124 122 116', 116, 111, -58, '#4f86b0', 5)}
    ${cur('M150 74H176', 184, 74, 90, '#e0803e', 8)}${T(160, 58, 'すると', 13)}
    ${head(262, 104, .66, { hair: 'b', style: 'short', eye: 'open', mouth: 'smile', top: '#5f9f7f', topD: '#477d63' })}<circle cx="218" cy="42" r="26" fill="${WHITE}"/><circle cx="226" cy="73" r="4" fill="${WHITE}"/><g opacity=".5">${mini(214, 42, .82, { m: 'y', body: false })}</g>${cur('M238 28V44', 238, 51, 180, '#c9634e', 5)}
    ${P('M0 168H320V240H0Z', '#8fae9f')}${tag(76, 178, 'さきに ひやす')}${tag(252, 178, 'あくびは へる？')}${T(160, 209, 'あくびが のうを ひやす ためなら', 13)}${T(160, 229, 'あくびは へる はず', 14, '', 'middle', 700)}`);

  add('yc-nose', '320 256', 'あくびの ビデオを みながら、ふつうか くちで いきを した ひとは 100にんの うち 50にんが あくびを した。はなだけで いきを した ひとは だれも あくびを しなかった', `${bg(256, '#eadcc4')}${P('M160 0H320V256H160Z', '#cfe0e4')}${P('M0 112H160V256H0Z', '#c9ab7c')}${P('M160 112H320V256H160Z', '#98b7bf')}
    ${side(42, 54, .52, { ...BOY, hair: 'c', eye: 'shut', mouth: YS })}${side(278, 54, .52, { hair: 'k', eye: 'open', mouth: 'none', top: '#8f83bd', topD: '#7a6ca8', flip: true, extra: L('M27 30H37', INK, 3) })}
    ${tv(124, 8, 72, 52, man(160, 30, .215, 1), '#f3e0b8')}${P('M112 74H208V82H112Z', '#a8764c')}${P('M120 82H126V112H120ZM194 82H200V112H194Z', '#8a5b38')}
    ${cur('M106 77Q96 78 88 74', 82, 72, -72, '#4f86b0', 4.500)}${cur('M222 86Q240 84 246 73', 249, 66, 18, '#4f86b0', 4.500)}
    ${tag(80, 124, 'ふつう・くちで いき')}${tag(240, 124, 'はなだけで いき')}
    ${crowd(16, 220, 10, 100, 50, 8.8)}${crowd(176, 220, 10, 100, 0, 8.8)}
    ${T(129, 184, '50', 27, '', 'middle', 700)}${T(129, 203, 'にん', 14, '', 'middle', 700)}${T(289, 184, '0', 27, '', 'middle', 700)}${T(289, 203, 'にん', 14, '', 'middle', 700)}
    ${cp(242, '100にんの うち あくびを した ひと', 12.500)}`);

  add('yc-pack', '320 226', 'おでこに つめたい パックを あてると あくびが すくなかった。あたたかい パックや、へやと おなじ おんどの パックでは ふつうに あくびを した', `${bg(226, '#c9e0ea')}${P('M107 0H213V226H107Z', '#f3cfb8')}${P('M213 0H320V226H213Z', '#e9e2cf')}
    ${head(53, 92, .66, { ...BOY, mouth: 'flat', extra: pack('#8cc3dd', '#4f86b0', WHITE) })}${head(160, 92, .66, { hair: 'c', style: 'bob', ...yawn, top: '#5f9f7f', topD: '#477d63', extra: pack('#dd7a62', '#a34a38', '#f3c3b2') })}${head(267, 92, .66, { hair: 'k', style: 'short', ...yawn, top: '#8f83bd', topD: '#7a6ca8', extra: pack('#d2c6ac', '#a89a7c', WHITE) })}
    ${snow(13, 44, 8)}${snow(95, 46, 7)}${L('M118 58q-5 -5 0 -10t0 -9M203 58q5 -5 0 -10t0 -9', '#d9783a', 3.200)}
    ${tag(53, 22, 'つめたい')}${tag(160, 22, 'あたたかい')}${tag(266, 22, 'へやと おなじ', undefined, undefined, 12)}
    ${P('M0 160H320V226H0Z', '#b79468')}${T(53, 183, 'すくない', 16, '#fff', 'middle', 700)}${T(160, 183, 'ふつう', 16, '#fff', 'middle', 700)}${T(267, 183, 'ふつう', 16, '#fff', 'middle', 700)}${cp(207, 'おでこに あてる パックと あくび')}`);

  add('yc-rat', '320 236', 'ラットの のうの おんどを はかると、あくびの まえに おんどが あがり、あくびの あとに へいきん 0.11ど さがって もとに もどった', `${bg(236, '#d5e0dc')}${P('M0 158H320V236H0Z', '#c2a077')}${P('M0 158H320V166H0Z', '#d9bb94')}
    <rect x="118" y="10" width="194" height="140" rx="10" fill="#4a555b"/><rect x="125" y="17" width="180" height="126" rx="4" fill="#f1f0e2"/>${P('M200 158H230L226 149H204Z', '#3d464b')}
    ${P('M139 128H296V130H139ZM139 34H141V130H139Z', '#8b9598')}${P('M196 58H226V129H196Z', '#f3cf9a')}
    ${L('M146 112C166 112 176 108 186 90S202 62 211 62S228 84 240 100S266 112 290 112', '#c9634e', 5)}<circle cx="211" cy="62" r="5" fill="#a34a38"/>
    ${T(211, 48, 'あくび', 13, '', 'middle', 700)}${T(161, 88, 'あがる', 12.500, '#a34a38', 'middle', 700)}${T(263, 88, 'さがる', 12.500, '#3f6586', 'middle', 700)}${T(172, 32, 'のうの おんど', 12)}
    <g transform="translate(2 15) scale(.92)">${shadow(62, 184, 54, 6)}${L('M22 170C2 172 0 190 22 192S56 200 70 194', '#d99c98', 5)}
    ${P('M14 172C12 140 36 122 62 128C74 118 92 116 100 128C108 132 114 138 118 144L108 152C106 160 98 164 90 164C90 174 84 182 74 183H30C20 184 15 180 14 172Z', '#c7c3bb')}${P('M14 172C40 178 70 172 90 160C92 172 84 182 74 183H30C20 184 15 180 14 172Z', '#a9a49b')}
    ${P('M118 144L104 151L110 163C114 162 116 158 115 155Z', '#8e3b30')}${P('M104 151L110 163C102 168 94 164 92 158Z', '#c7c3bb')}${P('M112 143h3v6h-3z', WHITE)}<circle cx="118" cy="143" r="3.200" fill="#d99c98"/><circle cx="76" cy="124" r="11" fill="#b5b0a7"/><circle cx="76" cy="124" r="7" fill="#e3aab2"/>${L('M97 136q4 -4 8 0', INK, 2.200)}${L('M106 146l-14 -2M106 149l-14 3', WHITE, 1.200)}
    ${L('M38 183h13M74 183h13', '#d99c98', 6)}</g>
    ${tag(44, 102, 'ラット', 50, 148)}${P('M0 200H320V236H0Z', '#a98459')}${cp(217, 'あとで へいきん 0.11ど さがった')}`);
})();
