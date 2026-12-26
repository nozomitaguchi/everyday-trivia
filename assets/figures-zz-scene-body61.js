// 記事の中の図：あくび（なんの ために でるの：気温・どうぶつ、あくびの 歴史）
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
  const book = (x, y, s, l = '', r = '', c = '#c9634e') => `<g transform="translate(${x} ${y}) scale(${s})">${P('M-40 -24Q-18 -32 0 -22Q18 -32 40 -24V28Q18 20 0 30Q-18 20 -40 28Z', c)}${P('M-36 -27Q-16 -34 0 -24V25Q-16 16 -36 23Z', WHITE)}${P('M36 -27Q16 -34 0 -24V25Q16 16 36 23Z', '#efe8d8')}${l}${r}</g>`;
  const wedge = (x, y, r, a) => `<circle cx="${x}" cy="${y}" r="${r + 3}" fill="#4f7b9e"/><circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/>${P(`M${x} ${y}V${y - r}A${r} ${r} 0 ${a > Math.PI ? 1 : 0} 1 ${f1(x + r * Math.sin(a))} ${f1(y - r * Math.cos(a))}Z`, '#e8a552')}${L(`M${x} ${y}L${f1(x + r * .8 * Math.sin(a))} ${f1(y - r * .8 * Math.cos(a))}`, INK, 2.400)}`;
  HAIR.g = ['#a9a49b', '#cfcbc2']; HAIR.w = ['#e6e0d2', '#fffdf8'];
  const B = (x, y, s, z = 14, c = '') => T(x, y, s, z, c, 'middle', 700);
  const cactus = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${L('M0 0V-52M0 -18H-15V-34M0 -26H14V-42', '#4f8f6c', 10)}${L('M-2 -2V-52M-17 -20V-34M12 -28V-42', '#7db58f', 2.5)}</g>`;
  const adobe = (x, y, w, h, c = '#d99f72', d = '#bd8258') => `${P(`M${x} ${y - h}Q${x + w / 2} ${y - h - 5} ${x + w} ${y - h}V${y}H${x}Z`, c)}${P(`M${x + w * .72} ${y - h - 2}L${x + w} ${y - h}V${y}H${x + w * .72}Z`, d)}${L(`M${x + 6} ${y - h + 9}h.1M${x + 16} ${y - h + 9}h.1M${x + 26} ${y - h + 9}h.1`, '#8a5b38', 4)}`;
  const spire = (x, y, s, snowy) => `<g transform="translate(${x} ${y}) scale(${s})">${P('M-10 0V-52L0 -100L10 -52V0Z', '#a39a8e')}${P('M0 -100L10 -52V0H2Z', '#847b71')}${P('M10 0V-34H56V0Z', '#b9afa1')}${P('M8 -34L18 -60H50L60 -34Z', snowy ? '#f7fafb' : '#c98a4c')}${snowy ? '' : L('M16 -40l6 -7l6 7l6 -7l6 7l6 -7l6 7M18 -50l5 -5l5 5l5 -5l5 5l5 -5l5 5', '#f0d79c', 2.5)}${P('M18 0V-18Q22 -25 26 -18V0ZM33 0V-18Q37 -25 41 -18V0ZM-4 -36V-48Q0 -54 4 -48V-36ZM-4 0V-18Q0 -25 4 -18V0Z', '#6b6259')}</g>`;
  const therm = (x, y, h, f, c) => `<rect x="${x - 6}" y="${y - h}" width="12" height="${h + 4}" rx="6" fill="${WHITE}"/><circle cx="${x}" cy="${y + 5}" r="9" fill="${WHITE}"/><circle cx="${x}" cy="${y + 5}" r="6" fill="${c}"/>${L(`M${x} ${y + 2}V${f1(y - (h - 7) * f)}`, c, 5)}`;
  const sweat = `${tear(-40, -14, .55)}${tear(38, 34, .55)}`;

  // ========== なんの ために でるの：きおん ==========
  add('yc-tucson', '320 262', 'さばくの まち ツーソンで 160にんを しらべた。ふゆ（やく 22ど）は ほぼ はんぶんの ひとが あくびを したが、なつ（やく 37ど、たいおんくらい）は 4ぶんの1より すくなかった', `${bg(262, '#c5dde8')}${P('M160 0H320V262H160Z', '#f7d9a2')}${P('M0 92L34 66L62 82L104 58L160 88V120H0Z', '#a99db0')}${P('M160 88L200 62L236 84L276 60L320 86V120H160Z', '#cf9a78')}
    ${P('M0 112Q80 104 160 112V262H0Z', '#cdb084')}${P('M160 112Q240 104 320 112V262H160Z', '#dba968')}${sun(194, 48, 9)}
    ${cactus(20, 118, .9)}${cactus(188, 118, .9)}${therm(138, 100, 52, .55, '#c9634e')}${therm(300, 100, 52, .925, '#c9634e')}
    ${mini(82, 84, .95, { m: 'y', t: '#5f7c8a' })}${mini(242, 84, .95, { m: 'n', t: '#fbeed2', long: true, h: '#7c5238' })}${tear(259, 74, .4)}${tear(224, 88, .4)}
    ${P('M0 128H160V262H0Z', '#b89a6d')}${P('M160 128H320V262H160Z', '#c98f4e')}
    ${tag(80, 20, 'ふゆ やく 22ど')}${tag(240, 20, 'なつ やく 37ど')}${T(250, 44, 'たいおんくらい', 11.5)}
    ${crowd(14, 198, 10, 80, 36, 8.4)}${crowd(174, 198, 10, 80, 18, 8.4)}
    ${B(128, 162, 'ほぼ', 14)}${B(128, 182, 'はんぶん', 14)}${B(287, 154, '4ぶんの1', 13)}${B(287, 172, 'より', 13)}${B(287, 190, 'すくない', 13)}
    ${cp(221, 'アメリカ・ツーソン（さばくの まち）', 12.5)}${B(160, 250, '160にんを しらべた', 13)}`);

  add('yc-five-min', '320 266', 'なつの ツーソンでは、そとに でて さいしょの 5ふんは 100にんの うち 40にん ちかくが あくびを したが、そのあとは 10にんより すくなく なった', `${bg(266, '#f7dca8')}${P('M100 96L150 62L190 84L240 56L320 90V130H100Z', '#d3a07c')}${sun(292, 44, 12)}${P('M0 114H320V250H0Z', '#dba968')}
    ${adobe(0, 122, 112, 100)}${P('M14 48H52V122H14Z', '#5b4436')}${P('M52 48L66 54V126L52 122Z', '#5f9f7f')}<circle cx="62" cy="90" r="2" fill="#f2cf6b"/>
    ${mini(92, 86, .92, { m: 'y', t: '#6a98bd' })}${cactus(184, 122, .7)}${cactus(292, 122, .8)}${mini(232, 86, .92, { m: 'n', t: '#6a98bd' })}${cur('M124 92H142', 150, 92, 90, '#c97f3e', 5)}
    ${P('M0 124H160V266H0Z', '#c08a4c')}${P('M160 124H320V266H160Z', '#a9834f')}
    ${wedge(22, 144, 12, .5236)}<g transform="rotate(30 184 144)">${wedge(184, 144, 12, 3.6)}</g>
    ${tag(98, 144, 'さいしょの 5ふん')}${tag(250, 144, 'そのあと')}
    ${crowd(20, 228, 10, 100, 39, 6.6)}${crowd(180, 228, 10, 100, 9, 6.6)}
    ${B(120, 195, '40にん', 14)}${B(120, 214, 'ちかく', 14)}${B(280, 195, '10にん', 14)}${B(280, 214, 'みまん', 14)}
    ${cp(249, 'なつの そとで（100にん あたり）', 12.5)}`);

  add('yc-vienna', '320 256', 'さむい まち ウィーンでは はんたいに、ふゆ（1.4ど）は 100にんの うち やく 18にん、なつ（19.4ど）は やく 42にんで、ふゆの ほうが すくなかった', `${bg(256, '#b9ccda')}${P('M160 0H320V256H160Z', '#cfe6ea')}${spire(32, 122, .92, 1)}${spire(192, 122, .92, 0)}${tree(304, 126, 1.2)}${P('M0 114Q80 106 160 114V130H0Z', '#f3f7f8')}${P('M160 114Q240 106 320 114V130H160Z', '#a9c79a')}
    ${snow(12, 60, 5)}${snow(70, 44, 6)}${snow(148, 56, 6)}${snow(100, 90 - 40, 4)}${sun(300, 52, 11)}
    ${mini(118, 88, .92, { m: 'n', t: '#4f6f8c' })}${P('M98 106Q118 116 138 106V115Q118 125 98 115Z', '#c9634e')}${mini(268, 88, .92, { m: 'y', t: '#e5b844' })}
    ${P('M0 126H160V256H0Z', '#8fa9ba')}${P('M160 126H320V256H160Z', '#86aa7b')}
    ${tag(92, 20, 'ふゆ 1.4ど')}${tag(250, 20, 'なつ 19.4ど')}
    ${crowd(14, 216, 10, 100, 18, 8.4)}${crowd(174, 216, 10, 100, 42, 8.4)}
    ${T(126, 160, 'やく', 13)}${B(126, 186, '18', 25)}${B(126, 205, 'にん', 14)}${T(286, 160, 'やく', 13)}${B(286, 186, '42', 25)}${B(286, 205, 'にん', 14)}
    ${cp(239, 'オーストリア・ウィーン（100にん あたり）', 12)}`);

  {
    const X = t => 26 + t * 7, Y = p => 168 - p * 2.4;
    const pt = (t, p, c, m) => `${L(`M${f1(X(t))} ${168}V${f1(Y(p))}`, c, 3, ' stroke-dasharray="1 6"')}<circle cx="${f1(X(t))}" cy="${f1(Y(p))}" r="10" fill="${c}"/>${mini(f1(X(t)), f1(Y(p)), .38, { m, body: false, h: '#5a4334' })}`;
    add('yc-window', '320 252', 'ふたつの まちを ならべると、あくびが おおかったのは どちらも 20ど ぜんご。あつすぎても さむすぎても へった', `<defs><linearGradient id="f-yc-window-g"><stop offset="0" stop-color="#bcd6e6"/><stop offset=".5" stop-color="#dbe9cf"/><stop offset="1" stop-color="#f6cf9c"/></linearGradient></defs><rect width="320" height="252" fill="url(#f-yc-window-g)"/>
    ${P('M0 154Q60 142 116 158L110 200H0Z', '#eef5f7')}${P('M116 158Q170 146 226 158V200H110Z', '#9fc28c')}${P('M226 158Q270 146 320 154V200H222Z', '#dba968')}<rect x="134" y="32" width="66" height="136" rx="10" fill="#6fae74" opacity=".32"/>
    ${snow(20, 28, 7)}${snow(62, 62, 6)}${snow(92, 34, 5)}${sun(296, 34, 13)}${cactus(262, 164, .75)}${tree(120, 164, .9)}${P('M66 166L78 136L90 166Z', '#6d9a83')}${P('M71 153L78 136L85 153Z', WHITE)}
    ${P('M0 168H320V252H0Z', '#c0b79c')}${P('M0 168H320V171H0Z', '#8a7f69')}${[0, 10, 20, 30, 40].map(t => L(`M${X(t)} 168v7`, '#6b6259', 2) + T(X(t), 189, t, 13)).join('')}
    ${pt(1.4, 18.3, '#4f86b0', 'n')}${pt(19.4, 41.7, '#4f86b0', 'y')}${pt(22, 45, '#d9783a', 'y')}${pt(37, 23, '#d9783a', 'n')}
    ${B(48, 100, 'さむすぎ', 13)}${B(278, 82, 'あつすぎ', 13)}${tag(168, 20, '20ど ぜんごが おおい')}
    ${L('M112 116V84', '#c9634e', 5)}${P('M112 74L120 88H104Z', '#c9634e')}${T(111, 64, 'あくび', 12)}${T(160, 207, 'きおん（ど）', 12)}
    <circle cx="72" cy="230" r="7" fill="#4f86b0"/>${T(84, 234.5, 'ウィーン', 13, '', 'start')}<circle cx="184" cy="230" r="7" fill="#d9783a"/>${T(196, 234.5, 'ツーソン', 13, '', 'start')}`);
  }

  add('yc-compare', '320 260', 'ツーソンは ふゆ（22ど）が おおく、なつ（37ど）が すくない。ウィーンは なつ（19.4ど）が おおく、ふゆ（1.4ど）が すくない', `${bg(260, '#b98a5c')}${L('M0 60H320M0 128H320M0 196H320', '#a97a4d', 2)}
    ${[[10, 'ツーソン'], [168, 'ウィーン']].map(([x, n], i) => `<g transform="rotate(${i ? 1 : -1} ${x + 71} 120)"><rect x="${x + 3}" y="17" width="142" height="182" rx="5" fill="#7d5836" opacity=".45"/><rect x="${x}" y="12" width="142" height="182" rx="5" fill="#fbf1df"/><rect x="${x + 7}" y="38" width="128" height="92" fill="${i ? '#cfe6ea' : '#c5dde8'}"/><rect x="${x + 7}" y="136" width="128" height="52" fill="${i ? '#b9ccda' : '#f7d08f'}"/>
    ${i ? spire(x + 26, 130, .74) + tree(x + 126, 130, .7) + P(`M${x + 7} 122h128v8h-128z`, '#a9c79a') + P(`M${x + 7} 178h128v10h-128z`, '#f3f7f8') + snow(x + 18, 150, 6) : P(`M${x + 7} 108l30 -20l28 14l34 -22l36 22v28h-128z`, '#b3a3ae') + P(`M${x + 7} 120h128v10h-128z`, '#cdb084') + cactus(x + 26, 126, .85) + P(`M${x + 7} 178h128v10h-128z`, '#dba968') + sun(x + 20, 150, 7)}
    ${mini(x + 86, 92, .9, { m: 'y', t: i ? '#e5b844' : '#5f7c8a' }).replace(/50C-27/, '42C-27').replace(/27 50Z/, '27 42Z')}${mini(x + 40, 159, .58, { m: 'n', t: i ? '#4f6f8c' : '#fbeed2' })}
    ${B(x + 71, 30, n, 15)}</g>`).join('')}
    ${tag(80, 53, 'おおい ふゆ 22ど', undefined, undefined, 12)}${tag(240, 53, 'おおい なつ 19.4ど', undefined, undefined, 11.5)}
    ${T(107, 158, 'すくない', 12.5)}${T(265, 158, 'すくない', 12.5)}${T(107, 176, 'なつ 37ど', 12.5)}${T(265, 176, 'ふゆ 1.4ど', 12.5)}
    ${B(160, 219, 'あくびが おおかった きせつは', 13, '#fff')}${cp(239, 'どちらも 20ど ぜんご', 14)}`);

  // ========== どうぶつと くらべる ==========
  const rat = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s}) translate(-62 -156)">${L('M22 170C2 172 0 190 22 192S56 200 70 194', '#d99c98', 5)}${P('M14 172C12 140 36 122 62 128C74 118 92 116 100 128C108 132 114 138 118 144L108 152C106 160 98 164 90 164C90 174 84 182 74 183H30C20 184 15 180 14 172Z', '#c7c3bb')}${P('M14 172C40 178 70 172 90 160C92 172 84 182 74 183H30C20 184 15 180 14 172Z', '#a9a49b')}${P('M118 144L104 151L110 163C114 162 116 158 115 155Z', '#8e3b30')}${P('M104 151L110 163C102 168 94 164 92 158Z', '#c7c3bb')}<circle cx="118" cy="143" r="3.200" fill="#d99c98"/><circle cx="76" cy="124" r="13" fill="#b5b0a7"/><circle cx="76" cy="124" r="8.500" fill="#e3aab2"/>${L('M97 136q4 -4 8 0', INK, 3)}${L('M38 183h13M74 183h13', '#d99c98', 6)}</g>`;
  const camel = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${L('M-20 6L-21 32M12 6L11 32', '#a5763f', 5)}${P('M-30 0C-31 -12 -26 -17 -21 -15C-20 -28 -8 -28 -6 -15C-4 -28 8 -28 10 -14C16 -13 19 -9 22 -7C28 -8 28 -20 28 -27L38 -23C38 -8 34 6 20 9C6 13 -14 13 -24 9C-28 7 -30 4 -30 0Z', '#c99a5c')}${P('M-30 0C-20 6 10 8 32 -4C28 5 25 8 20 9C6 13 -14 13 -24 9C-28 7 -30 4 -30 0Z', '#ad7f45')}${P('M-21 -15C-20 -28 -8 -28 -6 -15ZM-5 -15C-4 -28 8 -28 10 -14Z', '#a5763f')}${L('M-26 4L-28 32M18 6L19 32', '#c99a5c', 5.5)}${L('M-29 32h4M18 32h4M-22 32h4M10 32h4', '#7d5836', 4)}${L('M-29 -4Q-35 4 -32 11', '#a5763f', 3)}${P('M39 -31L52 -36L48 -19L38 -20Z', '#8e3b30')}${P('M27 -26C25 -36 34 -40 40 -39L54 -42C58 -41 58 -36 55 -34L41 -29L38 -22Z', '#c99a5c')}${P('M32 -26L40 -24L49 -22C52 -19 49 -16 46 -16L33 -18Z', '#ad7f45')}${P('M29 -37l-3 -7l7 4z', '#a5763f')}${L('M37 -35q3 -3 6 -1', INK, 2)}</g>`;
  {
    const row = (y, c, d, nm, w, tx, bs, bc, art) => `${P(`M0 ${y}H320V${y + 56}H0Z`, c)}${P(`M0 ${y + 46}H320V${y + 56}H0Z`, d)}${art}<rect x="126" y="${y + 18}" width="${w}" height="20" rx="4" fill="${bc}"/><rect x="126" y="${y + 18}" width="${w}" height="6" rx="3" fill="#fff" opacity=".25"/>${brain(126 + w + 6 + 27 * bs, y + 28, bs)}${T(76, y + 32, nm, 12.5, '', 'start')}${tx ? T(126 + w / 2 + (w < 30 ? 56 : 0), y + 32.5, tx, 12.5, w < 30 ? '' : '#fff', 'middle', 700) : ''}`;
    add('yc-duration', '320 262', 'あくびの ながさ。マウスは 0.8びょう、いぬ、ラクダ、ひとは 6.5びょうで いちばん ながい。あくびが ながい どうぶつほど のうが おおきい', `${row(0, '#e6dfc9', '#cdbf9b', 'マウス', 16, '0.8びょう', .12, '#c97f3e', rat(38, 33, .48))}${row(56, '#cfe0c0', '#9dbb86', 'いぬ', 88, '', .32, '#c97f3e', `${dog(40, 86, .62, false)}`)}${row(112, '#f5dfae', '#dcb475', 'ラクダ', 112, '', .55, '#c97f3e', camel(34, 143, .72))}${row(168, '#cfe0ea', '#9fbccb', 'ひと', 130, '6.5びょう', .92, '#c9634e', head(38, 196, .37, { ...BOY, ...yawn, body: false }))}
    ${P('M0 224H320V262H0Z', '#b79468')}${cp(243, 'あくびが ながい ほど のうが おおきい', 13)}`);
  }

  add('yc-birds', '320 250', 'とりの あくびは、おなじくらいの のうの おおきさの ほにゅうるいより みじかい。とりの ちは まわりの くうきで はやく ひえるので、みじかくて たりる', `${bg(250, '#cfe5ea')}${cloud(280, 26, .7)}${P('M0 118Q80 104 170 116T320 108V250H0Z', '#a9c79a')}
    ${P('M0 142C50 134 90 136 132 146L130 156C90 148 50 148 0 156Z', '#8a6449')}
    ${P('M28 120L2 142L14 146L40 132Z', '#3f5a70')}${L('M58 134v10M70 134v10', '#c98440', 3)}${P('M24 122C24 96 44 82 62 82C64 62 84 54 98 64C104 70 104 78 100 86C100 118 82 138 56 138C38 138 26 132 24 122Z', '#5b7f9c')}${P('M30 118C38 98 58 94 70 102C68 122 48 132 26 132C24 128 26 122 30 118Z', '#3f5a70')}${P('M100 86C100 118 82 138 56 138C80 130 88 108 86 92Z', '#cfdbe0')}
    ${P('M101 72L112 72L104 82Z', '#8e3b30')}${P('M98 65L122 58L103 76Z', '#e0a040')}${P('M102 77L118 90L98 86Z', '#c98440')}${L('M89 72q4 -4 8 0', INK, 2.4)}
    ${cur('M8 60Q22 56 34 66', 41, 73, 130, '#4f86b0', 5)}${cur('M6 90Q12 88 16 92', 20, 99, 145, '#4f86b0', 5)}
    ${shadow(246, 146, 46, 6)}<circle cx="202" cy="124" r="9" fill="${WHITE}"/>${P('M204 138C198 108 222 94 246 100C260 104 268 118 266 144H212C206 144 204 142 204 138Z', '#b58c66')}${P('M212 144C202 128 214 114 230 118C244 122 246 136 240 144Z', '#9c734f')}${P('M252 74C238 62 230 42 236 34C246 34 258 54 262 72ZM262 72C256 54 258 34 266 30C274 38 274 58 270 74Z', '#b58c66')}${P('M242 42C250 48 256 60 258 70C250 64 242 52 242 42Z', '#e3aab2')}
    ${P('M286 92L272 98L282 112C288 110 289 102 286 92Z', '#8e3b30')}${P('M242 92C240 74 256 66 270 70C282 74 290 84 289 92L274 99L281 112C262 118 244 110 242 92Z', '#c79f78')}${P('M250 108C260 116 266 126 264 144H254C248 132 246 118 250 108Z', '#d8b893')}${P('M282 94h4v6h-4z', WHITE)}${L('M270 84q4 -4 8 0', INK, 2.4)}${L('M228 144h16M254 144h12', '#d8b893', 6)}<circle cx="289" cy="90" r="2.500" fill="#d99c98"/>
    <circle cx="140" cy="42" r="15" fill="${WHITE}"/>${brain(140, 42, .44)}<circle cx="202" cy="42" r="15" fill="${WHITE}"/>${brain(202, 42, .44)}${L('M127 36L90 58M216 50L250 76', WHITE, 3)}${B(171, 47, '=', 17)}
    ${tag(152, 14, 'のうの おおきさが おなじくらいでも', undefined, undefined, 11.5)}
    ${P('M0 158H160V250H0Z', '#7ea9bf')}${P('M160 158H320V250H160Z', '#c9a77c')}${tag(66, 170, 'とり')}${tag(240, 170, 'ほにゅうるい')}
    <rect x="18" y="188" width="34" height="18" rx="4" fill="#fff3c9"/>${B(88, 202, 'みじかい', 14)}<rect x="174" y="188" width="84" height="18" rx="4" fill="#fff3c9"/>${B(288, 202, 'ながい', 14)}
    ${cp(229, 'とりの ちは くうきで はやく ひえる', 12.5)}`);

  // ========== まだ きまって いない・みて みよう ==========
  add('yc-debate', '320 236', 'のうを ひやす せつに はんたいする けんきゅうしゃも いる。ねむさや たいくつを まわりに つたえる やくめの ほうが だいじ、と いう かんがえも ある', `${bg(236, '#dcd6c4')}${P('M0 0H320V8H0Z', '#b0835a')}${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${132 + i * 8}" y="${i % 2 ? 92 : 96}" width="7" height="${i % 2 ? 40 : 36}" fill="${['#c9634e', '#5f9f7f', '#e5b844', '#6a98bd', '#8f83bd', '#c98440', '#5a9478'][i]}"/>`).join('')}${P('M126 132H194V137H126Z', '#8a5b38')}
    <rect x="8" y="10" width="136" height="72" rx="16" fill="${WHITE}"/>${P('M56 78L58 94L76 78Z', WHITE)}${brain(56, 34, .8)}${snow(98, 34, 11, '#6a98bd')}
    <rect x="176" y="10" width="136" height="72" rx="16" fill="${WHITE}"/>${P('M264 78L262 94L244 78Z', WHITE)}${mini(212, 36, .74, { m: 'y', body: false })}${L('M233 28q5 8 0 16M241 24q8 12 0 24', '#c9634e', 3)}${mini(272, 36, .74, { m: 'n', body: false, long: true, h: '#7c5238' })}
    ${T(76, 72, 'のうを ひやす', 13)}${T(244, 72, 'ねむいと つたえる', 13)}
    ${head(62, 138, .56, { hair: 'k', style: 'short', top: '#5f9f7f', topD: '#477d63', mouth: 'flat' })}${head(258, 138, .56, { hair: 'c', style: 'bob', top: '#8f83bd', topD: '#7a6ca8', mouth: 'flat' })}
    <circle cx="160" cy="58" r="13" fill="#c9634e"/>${B(160, 65, '？', 18, '#fff')}
    ${P('M0 188H320V236H0Z', '#a8764c')}${P('M0 188H320V195H0Z', '#c99b6b')}${P('M130 188l6 -8h50l6 8z', WHITE)}${L('M142 184h34', '#a9b9c0', 2)}${cp(215, 'まだ いけんが わかれて いる')}`);

  add('yc-look-heat', '320 236', 'あつい ひに そとから かえって きた ときと、すずしい へやで くつろいで いる とき。かぞくの あくびが どちらで おおいか、よそう してから きに する', `${bg(236, '#ead9bd')}${P('M0 0H160V170H0Z', '#d9b98f')}${P('M160 0H320V170H160Z', '#d3e3ea')}${P('M12 14H112V160H12Z', '#8a5b38')}${P('M18 20H106V160H18Z', '#bfe0ee')}${sun(38, 42, 12)}${P('M18 118Q60 106 106 116V160H18Z', '#a9c79a')}${tree(94, 124, .9)}${P('M106 20L124 12V168L106 160Z', '#a8764c')}<circle cx="119" cy="96" r="2.600" fill="#f2cf6b"/>
    ${head(66, 102, .56, { ...DAD, mouth: 'flat', top: '#e08a4c', topD: '#c06f36', blush: '#e58a78', extra: sweat })}
    <rect x="236" y="12" width="74" height="24" rx="5" fill="${WHITE}"/>${P('M242 29H304V33H242Z', '#a9b9c0')}${L('M250 42q-5 7 0 13M272 42q-5 7 0 13M294 42q-5 7 0 13', '#6a98bd', 3)}${plant(180, 166)}
    ${sofa(182, 84, 134, '#7fa58f', '#668a76')}${head(250, 102, .54, { ...MOM, top: '#6a98bd', topD: '#4f7b9e', eye: 'shut' })}${arms(178, 122, 142, '#9cbfa9')}
    ${P('M0 158H160V236H0Z', '#a98a6a')}${P('M160 162H320V236H160Z', '#c9a27c')}${P('M157 0H163V236H157Z', WHITE)}
    <circle cx="140" cy="36" r="12" fill="#c9634e"/>${B(140, 42, '？', 16, '#fff')}<circle cx="196" cy="58" r="12" fill="#c9634e"/>${B(196, 64, '？', 16, '#fff')}
    ${tag(80, 182, 'あつい そとから')}${tag(240, 182, 'すずしい へや')}${cp(214, 'どっちで あくびが おおい？', 14)}`);

  const cat = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${L('M22 62C42 62 44 44 36 34', '#c98440', 8)}${P('M-22 66C-24 38 -14 22 0 22S24 38 22 66Z', '#d99a5c')}${P('M-9 34C-11 52 -7 62 0 62S11 52 9 34Z', '#fbf1df')}<ellipse cx="-10" cy="66" rx="9" ry="5" fill="#fbf1df"/><ellipse cx="10" cy="66" rx="9" ry="5" fill="#fbf1df"/>${P('M-24 -8L-22 -32L-8 -21H8L22 -32L24 -8Z', '#d99a5c')}${P('M-19 -16L-18 -25L-11 -19ZM19 -16L18 -25L11 -19Z', '#e3aab2')}<ellipse rx="26" ry="22" fill="#d99a5c"/>${L('M0 -20v7M-7 -19v5M7 -19v5', '#b06f35', 2.600)}<ellipse cy="13" rx="9.500" ry="10.500" fill="#8e3b30"/><ellipse cy="19" rx="6" ry="3.500" fill="#e58f86"/>${P('M-12 4C-10 -2 -3 -2 0 1C3 -2 10 -2 12 4C10 9 3 8 0 5C-3 8 -10 9 -12 4Z', '#fbf1df')}${P('M-3 -2H3L0 2Z', '#c9707a')}${L('M-17 -5q4 -5 8 0M9 -5q4 -5 8 0', INK, 2.300)}</g>`;
  add('yc-look', '320 264', 'いぬや ねこの あくびの ながさを とおくから みて かぞえ、かぞくの あくびと くらべる。どうぶつには ちかづかず、みる だけ', `${room(264, 118, '#e9dfc8', '#cfa97a')}${win(116, 14, 66, 54, '#bfe0ee', cloud(148, 44, .6))}
    ${sofa(206, 48, 112, '#7fa58f', '#668a76')}${head(262, 74, .54, { ...MOM, ...yawn })}${arms(202, 84, 118, '#9cbfa9')}${P('M202 129H320V150H202Z', '#cfa97a')}
    <ellipse cx="66" cy="152" rx="64" ry="13" fill="#c9634e"/><ellipse cx="66" cy="150" rx="54" ry="9" fill="#dd8a78"/>${dog(44, 78, .7)}${cat(104, 108, .58)}
    ${head(172, 164, .5, { ...BOY, eye: 'open', mouth: 'o' })}${tag(246, 168, '1、2、3…', undefined, undefined, 13)}
    ${tag(56, 22, 'いぬの あくび')}${tag(254, 22, 'かぞくの あくび')}${T(160, 92, 'くらべる', 13)}${cur('M136 102H128', 122, 102, -90, '#c97f3e', 4)}${cur('M184 102H192', 198, 102, 90, '#c97f3e', 4)}${L('M136 102H184', '#c97f3e', 4)}
    ${P('M0 214H320V264H0Z', '#b18552')}${cp(229, 'とおくから みて かぞえる', 13)}${T(160, 256, '（ちかづかない）', 13)}`);

  // ========== あくびの れきし ==========
  const beard = c => P('M-49 4C-48 40 -30 68 0 72S48 40 49 4C42 14 30 16 17 13Q0 5 -17 13C-30 16 -42 14 -49 4Z', c);
  const ruff = `<ellipse cy="60" rx="46" ry="14" fill="#e4ddcc"/><ellipse cy="57" rx="46" ry="13" fill="${WHITE}"/>${L('M-36 58l4 7M-20 62l3 7M0 64v7M20 62l-3 7M36 58l-4 7', '#cfc7b4', 3)}`;
  const cap = c => P('M-54 -30C-62 -62 -30 -80 6 -78C46 -78 66 -54 54 -30Q0 -46 -54 -30Z', c);
  const wig = `<g fill="#e6e0d2"><circle cx="-52" cy="-2" r="13"/><circle cx="-54" cy="20" r="13"/><circle cx="52" cy="-2" r="13"/><circle cx="54" cy="20" r="13"/></g>${L('M-56 -2q4 -5 8 0M-58 20q4 -5 8 0M48 -2q4 -5 8 0M50 20q4 -5 8 0', '#bdb5a3', 3)}`;
  const wisp = (x, y, s, f = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${P('M-34 26C-20 26 -22 4 -14 -8C-6 -24 18 -26 26 -10C34 6 24 24 8 24C-6 24 -14 34 -34 26Z', '#e8eef6', ' opacity=".92"')}${f ? L('M2 -4h.1M14 -4h.1', '#6b7690', 4) + L('M4 5q4 4 8 0', '#6b7690', 2.200) : ''}</g>`;
  const cross = (x, y, s, c = '#e5b844') => L(`M${x} ${y - 15 * s}V${y + 17 * s}M${x - 11 * s} ${y - 4 * s}H${x + 11 * s}`, c, 5 * s);

  add('yh-hippocrates', '320 262', 'こだいギリシャの ヒポクラテスの なで つたわる ほん。からだの なかに たまった くうきが ひとかたまりに なって のぼり、くちを こじあけるので あくびが でる、と かんがえた', `${bg(262, '#bfe0ee')}${P('M0 118H320V150H0Z', '#7fb2cb')}${cloud(30, 34, .7)}
    ${P('M168 80L244 80L320 80V92H168Z', '#e9dfc8')}${[182, 232, 282].map(x => P(`M${x} 92h22v90h-22z`, '#f6eedd') + P(`M${x + 14} 92h8v90h-8z`, '#d9ccb0') + P(`M${x - 4} 90h30v7h-30z`, '#e9dfc8')).join('')}${P('M0 182H320V262H0Z', '#d9c7a0')}${P('M0 182H320V188H0Z', '#efe3c6')}
    ${P('M66 96H112V112H66Z', SK[1])}${P('M30 222C28 150 32 116 64 106Q89 118 114 106C146 116 150 150 148 222Z', '#f6eedd')}${P('M114 106C146 116 150 150 148 222H124C130 180 130 130 114 106Z', '#d9ccb0')}${L('M40 128C70 146 104 170 128 214', '#c9634e', 7)}
    ${head(89, 60, .66, { hair: 'k', style: 'curl', ...yawn, body: false })}
    ${P('M80 94C76 110 82 118 76 130C58 142 52 160 54 180C58 206 122 206 124 180C126 160 118 142 102 130C96 118 102 110 98 94Z', '#a9d3e6')}${P('M102 130C118 142 126 160 124 180C122 200 90 204 72 197C112 196 114 160 102 130Z', '#86bcd4')}
    <g fill="${WHITE}" opacity=".9"><circle cx="72" cy="182" r="10"/><circle cx="106" cy="183" r="9"/><circle cx="68" cy="160" r="7"/><circle cx="110" cy="161" r="7"/><circle cx="78" cy="140" r="4.500"/><circle cx="100" cy="139" r="4.500"/></g>
    ${cur('M89 188V120', 89, 108, 0, '#e0803e', 7)}
    ${B(244, 24, 'からだの なかの', 13)}${B(244, 43, 'くうきが のぼって', 13)}${B(244, 65, 'くちを あける？', 15, '#a34a38')}
    ${head(238, 150, .5, { hair: 'g', style: 'short', mouth: beard('#cfcbc2') + L('M-8 24Q0 30 8 24', INK, 3), top: '#8fb0c4', topD: '#6f93a9' })}${P('M262 176H308V210H262Z', '#fbf1d9')}${P('M258 172H312V179H258ZM258 208H312V215H258Z', '#c9a27c')}${L('M268 187h34M268 194h34M268 201h22', '#b79f78', 2)}<circle cx="261" cy="194" r="6" fill="${SK[0]}"/>
    ${P('M0 211H320V262H0Z', '#c4ad82')}${tag(82, 236, 'こだい ギリシャ')}${tag(238, 236, 'ヒポクラテス', undefined, undefined, 13)}`);

  add('yh-soul', '320 236', '590ねんごろ ペストの とき、あくびや くしゃみで たましいが でて いくと かんがえ、くちの まえで じゅうじを きった、と いう いいつたえ', `${bg(236, '#5a6a8f')}<circle cx="292" cy="30" r="13" fill="#f3e6b8"/>${L('M20 22h.1M150 18h.1M236 34h.1M14 70h.1M306 84h.1', '#f3e6b8', 3)}
    ${P('M196 196V120L222 96L248 120V196ZM252 196V136L286 108L320 136V196Z', '#46547a')}${P('M190 122L222 90L254 122ZM246 138L286 102L326 138Z', '#38456a')}${P('M214 126h16v20h-16zM276 146h20v20h-20z', '#f2cf6b')}${P('M221 126h2v20h-2zM285 146h2v20h-2z', '#38456a')}
    ${side(66, 92, .9, { hair: 'b', eye: 'shut', mouth: YS, top: '#a5764a', topD: '#855a34', extra: P('M-58 -14C-64 -58 -30 -78 6 -74C36 -72 52 -50 46 -28Q0 -44 -58 -14Z', '#7a8f62') })}
    ${wisp(152, 82, .95)}${L('M112 116Q118 112 122 106', '#e8eef6', 5)}
    ${limb('M88 182C112 200 134 192 141 170', '#a5764a', 17)}<circle cx="143" cy="164" r="8.500" fill="${SK[0]}"/>${limb('M143 160L146 148', SK[0], 5)}${cross(150, 134, .85)}
    ${B(246, 60, 'たましいが', 13, WHITE)}${B(246, 80, 'でて いく？', 15, '#ffe2a0')}${tag(238, 166, 'くちの まえで じゅうじ', 154, 131, 12)}
    ${P('M0 194H320V236H0Z', '#3d4868')}${cp(215, '590ねんごろの いいつたえ')}`);

  add('yh-hand', '320 260', 'あくびが でる ときは、てで くちを ふさぐ。たましいが にげたり、わるい ものが はいったり しないように と いう かんがえも あった', `${bg(260, '#e6b98a')}${P('M12 200V92C12 50 60 44 98 14C136 44 184 50 184 92V200Z', '#f6e3bf')}${P('M26 200V98C26 62 66 56 98 32C130 56 170 62 170 98V200Z', '#bfdfe2')}${P('M206 0H320V246H206Z', '#8fa08c')}${P('M222 14H304V120H222Z', '#6f826d')}${P('M228 20H298V114H228Z', '#c9d3b4')}
    ${head(98, 114, .78, { hair: 'k', style: 'short', eye: 'shut', mouth: YAWN, top: '#c9634e', topD: '#a34a38' })}${limb('M144 200C152 176 142 158 122 146', '#a34a38', 23)}${limb('M126 150L118 144', SK[1], 15)}${P('M76 128C74 121 82 119 88 121L116 124C128 128 130 144 124 152C114 160 90 156 82 152C76 148 77 134 76 128Z', '#fbdcc0')}${L('M81 130L104 133M80 138L104 141M83 146L104 148', '#dba783', 2.200)}
    ${[[34, 112], [40, 146]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#7a6ca8"/>${L(`M${x - 8} ${y - 6}l3 2M${x - 8} ${y + 6}l3 -2M${x} ${y - 10}v3M${x} ${y + 10}v-3`, '#7a6ca8', 2)}${L(`M${x - 2} ${y - 1}h.1M${x + 3} ${y - 1}h.1`, WHITE, 2.500)}`).join('')}${L('M52 118l8 3M54 142l8 -3', '#7a6ca8', 3)}
    ${head(263, 72, .5, { hair: 'c', style: 'short', eye: 'shut', mouth: 'o', top: '#4a5560', topD: '#363f48', extra: ruff })}${P('M210 114H316V126H210Z', '#5d705b')}${limb('M296 126C300 116 298 110 294 104', '#363f48', 11)}<circle cx="293" cy="100" r="5.500" fill="${SK[0]}"/>${cross(293, 82, .62)}
    ${P('M0 176H206V246H0Z', '#c98f5c')}${P('M206 136H320V246H206Z', '#5d705b')}
    ${B(98, 197, 'てで くちを ふさぐ', 14)}${tag(98, 160 + 57, 'イスラム・インド')}${tag(263, 150, 'モンテーニュ')}${B(263, 182, 'じゅうじを', 13, WHITE)}${B(263, 200, 'きる', 13, WHITE)}${P('M0 230H320V260H0Z', '#8a5b38')}${cp(245, 'むかしからの さほう')}`);

  add('yh-galateo', '320 236', '16せいき イタリアの れいぎさほうの ほん『ガラテオ』。することの ない あつまりで だれかが あくびを すると、ほかの ひとも たいてい まねを する', `${bg(236, '#e2c39a')}${P('M118 160V54C118 24 152 24 152 54V160ZM176 160V54C176 24 210 24 210 54V160ZM234 160V54C234 24 268 24 268 54V160ZM292 160V54C292 24 326 24 326 54V160Z', '#bfe0ee')}${P('M118 110L152 98V160H118ZM176 104L210 112V160H176ZM234 108L268 98V160H234ZM292 104L320 98V160H292Z', '#8fb57c')}
    ${P('M116 60h4v100h-4zM174 60h4v100h-4z', '#c9a27c')}
    ${head(148, 100, .46, { hair: 'k', style: 'short', ...yawn, top: '#c9634e', topD: '#a34a38', extra: cap('#a34a38') + ruff })}${head(217, 108, .46, { hair: 'c', style: 'bun', ...yawn, top: '#5f9f7f', topD: '#477d63', extra: ruff })}${head(283, 100, .46, { hair: 'b', style: 'short', ...yawn, top: '#8f83bd', topD: '#7a6ca8', extra: cap('#5d4f8c') + ruff })}
    ${tag(148, 48, 'ふぁ〜あ', undefined, undefined, 13)}${cur('M172 66Q180 60 187 63', 193, 68, 125, '#c9634e', 4.500)}${cur('M236 66Q244 58 251 59', 257, 63, 120, '#c9634e', 4.500)}
    ${P('M0 154H320V236H0Z', '#a8764c')}${P('M0 154H320V161H0Z', '#c99b6b')}
    ${P('M14 40H102L108 46V176H20L14 170Z', '#f1e7d0')}${P('M10 34H102V170H10Z', '#c9634e')}${P('M10 34H20V170H10Z', '#a34a38')}<rect x="28" y="44" width="66" height="116" rx="3" fill="none" stroke="#f0d79c" stroke-width="2"/>
    ${B(61, 72, 'ガラテオ', 14.5, WHITE)}${T(61, 104, 'れいぎ', 13, WHITE)}${T(61, 123, 'さほうの', 13, WHITE)}${T(61, 142, 'ほん', 13, WHITE)}
    ${tag(214, 180, 'たいてい まねを する')}${cp(214, '16せいき イタリア')}`);

  add('yh-dupleix', '320 240', '1626ねん、フランスの デュプレクスは「ひとが あくびを するのを みると、なぜ じぶんも あくびを するのか」と といを たてた', `${bg(240, '#d6c6a6')}${P('M12 14H92V106H12Z', '#8a5b38')}${P('M18 20H86V100H18Z', '#bfe0ee')}${L('M18 40L38 20M18 60L58 20M18 80L78 20M18 100L86 32M38 100L86 52M58 100L86 72M86 60L46 20M86 80L26 20M78 100L18 40M58 100L18 60M38 100L18 80', '#9dbcc8', 1.500)}
    ${head(62, 104, .58, { hair: 'k', style: 'short', ...yawn, top: '#7d8c94', topD: '#5f6d74', extra: ruff })}
    ${side(188, 106, .62, { hair: 'c', eye: 'shut', mouth: YS, top: '#7a5a8c', topD: '#5e436e', flip: true, extra: `<ellipse cx="-4" cy="60" rx="40" ry="12" fill="${WHITE}"/>${L('M-34 60v6M-18 63v7M0 64v7M18 62v7', '#cfc7b4', 3)}` })}
    ${cur('M104 104H132', 140, 104, 90, '#c9634e', 6)}
    <rect x="198" y="10" width="114" height="52" rx="16" fill="${WHITE}"/>${P('M224 58L218 72L240 58Z', WHITE)}${B(255, 32, 'なぜ うつるの', 13)}${B(255, 51, 'だろう？', 13)}
    ${P('M0 164H320V240H0Z', '#8a5b38')}${P('M0 164H320V172H0Z', '#a8764c')}${P('M236 158L300 154L308 168L240 172Z', '#fbf1d9')}${L('M246 162l44 -3M248 167l30 -2', '#b79f78', 1.800)}${P('M300 160C296 136 304 122 314 112C314 132 310 146 303 160Z', '#f1ede2')}${L('M300 164L310 120', '#b7ae9c', 1.500)}
    ${tag(270, 90, 'デュプレクス', undefined, undefined, 12)}${B(262, 119, '1626ねん', 14)}${cp(206, 'ひとの あくびを みると…', 14)}`);

  add('yh-gorter', '320 246', '1755ねん、デ・ホルテルは「ちの めぐりを はやく したい」「のうの ちが たりない」から あくびが でると かんがえた。この かんがえは 200ねん つづいた', `${bg(246, '#c9d6cf')}${P('M0 158H320V246H0Z', '#a8764c')}${P('M0 154H320V160H0Z', WHITE)}${L('M30 18L18 190M146 18L158 190', '#8a5b38', 6)}<rect x="14" y="10" width="148" height="160" rx="4" fill="#c9a27c"/><rect x="20" y="16" width="136" height="148" rx="2" fill="#fbeed2"/>
    ${P('M88 24C120 24 134 46 132 68C132 74 136 80 141 88C143 92 140 95 134 95C134 101 135 106 134 112C132 120 122 122 112 121L112 136C120 140 134 144 140 152V160H40C42 150 54 142 66 138V112C52 102 46 86 46 68C46 42 62 24 88 24Z', '#edc7a4')}${brain(88, 62, 1.35)}
    ${L('M88 158V116', '#b8483c', 9)}${L('M88 116V88', '#c9634e', 3)}${L('M88 88L78 80M88 92L99 82', '#c9634e', 2)}<g fill="#f0b0a4"><circle cx="88" cy="150" r="2.200"/><circle cx="88" cy="138" r="2.200"/><circle cx="88" cy="125" r="2.200"/></g>
    ${tag(44, 34, 'のう', 72, 54)}
    ${head(238, 106, .56, { hair: 'w', style: 'bob', mouth: 'flat', top: '#4f6f8c', topD: '#3d5870', extra: wig })}${P('M228 136H248L244 152H232Z', WHITE)}${limb('M208 162C192 154 182 140 172 126', '#4f6f8c', 14)}<circle cx="170" cy="122" r="6.500" fill="${SK[0]}"/>${L('M170 122L150 108', '#8a5b38', 3)}
    ${B(238, 26, '1755ねん', 16)}${tag(238, 46, 'デ・ホルテル', undefined, undefined, 13)}
    ${P('M176 166H320V246H176Z', '#8a5b38')}${P('M0 196H320V246H0Z', '#8a5b38')}${tag(64, 182, 'ちが たりない？', 88, 104, 12.5)}
    ${[...Array(12)].map((_, i) => P(`M${14 + i * 12.5} ${i % 3 ? 210 : 206}h10v${i % 3 ? 28 : 32}h-10z`, ['#c9634e', '#5f9f7f', '#e5b844', '#6a98bd'][i % 4])).join('')}${P('M8 238H172V242H8Z', '#5b3c26')}${cur('M178 222H190', 198, 222, 90, '#f0b27a', 6)}${B(262, 220, '200ねん', 21, '#ffe2a0')}${B(262, 238, 'つづいた', 13, WHITE)}`);

  add('yh-haller', '320 240', '18せいき スイスの ハラーは「ねむい とき あくびを するのは、ちの ながれが おそく なった はいを すっきり させる ため」と かいた', `${bg(240, '#bfe0ee')}${P('M130 122L186 50L214 84L252 34L320 118V200H130Z', '#8fa6b8')}${P('M186 50L170 71L182 68L190 76L199 66ZM252 34L232 60L244 57L252 68L262 55L274 61Z', '#f7fafb')}${P('M0 122Q90 96 180 122T320 116V240H0Z', '#8fb57c')}${P('M276 142V126L292 114L308 126V142Z', '#b0835a')}${P('M270 128L292 110L314 128Z', '#8a5b38')}
    ${P('M80 82H112V112H80Z', SK[1])}${P('M16 240C16 150 22 118 66 106Q96 118 126 106C170 118 176 150 176 240Z', '#e8d9b5')}${P('M126 106C170 118 176 150 176 240H150C154 180 150 130 126 106Z', '#cbb88d')}
    ${head(96, 50, .62, { hair: 'c', style: 'short', eye: 'shut', mouth: YAWN, body: false })}
    ${L('M96 98V134M96 134L80 146M96 134L112 146', '#f6e7d8', 8)}${P('M84 122C64 118 46 150 46 178C46 198 58 200 72 192C86 186 88 180 88 164Z', '#e3a3a6')}${P('M108 122C128 118 146 150 146 178C146 198 134 200 120 192C106 186 104 180 104 164Z', '#d9959a')}${L('M96 134L78 150L66 168M78 150L80 172M96 134L114 150L126 168M114 150L112 172', '#f3c9c4', 3.500)}
    ${L('M54 186C62 176 66 180 74 184M138 186C130 176 126 180 118 184', '#b8483c', 3.500, ' stroke-dasharray="1 6"')}
    ${tag(30, 128, 'はい', 58, 160)}
    ${P('M0 202H320V240H0Z', '#a8764c')}${P('M0 202H320V208H0Z', '#c99b6b')}
    ${B(256, 24, '18せいき スイス', 13)}${P('M206 150H292L297 154V206H211L206 201Z', '#f1e7d0')}${P('M202 146H290V202H202Z', '#5a7a5e')}${P('M202 146H212V202H202Z', '#456249')}${B(251, 180, 'ハラー', 16, WHITE)}${tag(160, 222, 'ちの ながれが おそい はいを すっきり？', undefined, undefined, 12.5)}`);

  // じてんの ひらいた ページ
  const dict = (x, y, w, h, c, d) => `${P(`M${x - 6} ${y + 6}H${x + w * 2 + 6}V${y + h + 8}H${x - 6}Z`, c)}${P(`M${x} ${y + 4}Q${x + w * .6} ${y - 8} ${x + w} ${y + 4}V${y + h}Q${x + w * .6} ${y + h - 10} ${x} ${y + h}Z`, WHITE)}${P(`M${x + w} ${y + 4}Q${x + w * 1.4} ${y - 8} ${x + w * 2} ${y + 4}V${y + h}Q${x + w * 1.4} ${y + h - 10} ${x + w} ${y + h}Z`, '#f3ecdb')}${P(`M${x + w - 5} ${y + 2}L${x + w} ${y + 4}L${x + w + 7} ${y + 1}V${y + h - 3}L${x + w} ${y + h}L${x + w - 5} ${y + h - 2}Z`, d)}`;
  const lines = (x, y, w, n, st = 11) => L([...Array(n)].map((_, i) => `M${x} ${y + i * st}h${i % 3 === 2 ? w * .6 : w}`).join(''), '#cfc7b4', 3);
  add('yh-dictionary', '320 244', 'いまの こくごじてんにも「ちの なかの さんその ふそく、のうの ひんけつ…で おこる」と ふるい かんがえが のこって いる。さんその せつは じっけんで たしかめられなかった', `${bg(244, '#c99b6b')}${L('M0 50H320M0 110H320M0 170H320', '#b98a5c', 2)}
    ${shadow(140, 176, 130, 9)}${dict(16, 20, 122, 142, '#4f7b9e', '#d9cfb8')}
    ${P('M26 54H130V136H26Z', '#ffeeb5')}${B(78, 46, 'あくび', 17)}${T(78, 74, 'ちの なかの', 12.5)}${T(78, 91, 'さんその ふそく', 12.5)}${T(78, 109, 'のうの ひんけつ', 12.5)}${T(78, 127, '…で おこる', 12.5)}${lines(150, 34, 92, 11)}
    ${P('M268 66H292V94L312 140Q314 150 304 150H256Q246 150 248 140L268 94Z', '#dcebee')}${P('M260 112H300L312 140Q314 150 304 150H256Q246 150 248 140Z', '#8cc3dd')}${P('M264 62H296V68H264Z', '#a9b9c0')}<circle cx="272" cy="130" r="4" fill="${WHITE}"/><circle cx="288" cy="122" r="3" fill="${WHITE}"/><circle cx="286" cy="138" r="2.500" fill="${WHITE}"/>${L('M270 116L290 136M290 116L270 136', '#c9634e', 6)}
    ${P('M0 178H320V244H0Z', '#8a5b38')}${tag(160, 178, 'ふるい かんがえの なごり', 122, 132, 13)}${T(160, 212, 'さんその せつは じっけんでは', 13, WHITE)}${B(160, 232, 'たしかめられなかった', 14, '#ffe2a0')}`);

  // ライオンと さかな
  const lion = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="46" fill="#a5672f"/>${P([...Array(12)].map((_, i) => { const a = i * Math.PI / 6, p = (r, t) => `${f1(r * Math.sin(a + t))} ${f1(-r * Math.cos(a + t))}`; return `M${p(40, -.26)}L${p(56, 0)}L${p(40, .26)}Z`; }).join(''), '#a5672f')}<circle cx="-24" cy="-26" r="10" fill="#dba55c"/><circle cx="24" cy="-26" r="10" fill="#dba55c"/><circle r="32" fill="#e8b96e"/>${P('M18 -26C40 -6 30 26 0 32C18 14 22 -6 18 -26Z', '#d19c4e')}<ellipse cy="18" rx="15" ry="17" fill="#8e3b30"/>${P('M-10 9L-7 17L-4 9ZM4 9L7 17L10 9Z', WHITE)}<path d="M-10 27Q0 16 10 27Q7 34 0 34T-10 27Z" fill="#e58f86"/>${P('M-17 8C-18 -2 -7 -5 0 -1C7 -5 18 -2 17 8C13 14 4 13 0 9C-4 13 -13 14 -17 8Z', '#fbf1df')}${P('M-6 -6H6L0 1Z', '#6b4a35')}${L('M-19 -9q5 -6 10 0M9 -9q5 -6 10 0', INK, 2.600)}</g>`;
  add('yh-heusner', '320 270', '1946ねん、ボストンの ホイスナーは、ひとと どうぶつの あくびを まとめた。ほんとうの あくびと のびは サルの なかまと にくを たべる どうぶつで みられ、さかなの くちを あける うごきは ひとの あくびの くちに にて いる', `${bg(270, '#8a5b38')}${tag(160, 17, '1946ねん ホイスナー', undefined, undefined, 13)}
    <rect x="8" y="32" width="150" height="92" rx="6" fill="#c5dfb8"/><rect x="162" y="32" width="150" height="92" rx="6" fill="#f3d79c"/><rect x="8" y="148" width="150" height="88" rx="6" fill="#86bcd4"/><rect x="162" y="148" width="150" height="88" rx="6" fill="#f0dcc6"/>
    ${L('M10 108Q80 96 156 104', '#8a6449', 8)}${P('M10 34h50q-10 22 -26 14q-14 12 -24 4zM156 34h-30q4 20 16 14q6 8 14 2z', '#6fa574')}${chimp(83, 70, .74, '#8a6242', '#6f4c31')}${P('M162 106Q236 96 312 106V118Q312 124 306 124H168Q162 124 162 118Z', '#d3a659')}${lion(237, 76, .74)}
    ${tag(83, 112, 'サルの なかま', undefined, undefined, 12)}${tag(237, 118 - 4, 'にくを たべる どうぶつ', undefined, undefined, 11.5)}${B(160, 141, 'ほんとうの あくびと のび', 13, '#ffe2a0')}
    ${P('M8 214Q80 204 158 214V230Q158 236 152 236H14Q8 236 8 230Z', '#d9c79c')}${L('M20 214q-6 -10 0 -20t0 -16', '#4f8f77', 4)}${P('M54 186L32 170Q38 186 32 202Z', '#4f7b9e')}${P('M64 170Q82 152 98 168Z', '#4f7b9e')}${P('M48 186C62 162 96 160 116 176L104 185L115 196C96 210 62 210 48 186Z', '#6a98bd')}${P('M52 191C70 200 92 200 107 189L115 196C96 210 64 208 52 191Z', '#a9cbe2')}${P('M116 176L104 185L115 196C121 190 121 181 116 176Z', '#8e3b30')}<circle cx="100" cy="176" r="3" fill="${INK}"/><circle cx="130" cy="172" r="3" fill="#d6eef2"/><circle cx="137" cy="162" r="4" fill="#d6eef2"/>
    ${side(222, 184, .5, { ...BOY, hair: 'k', style: 'short', eye: 'shut', mouth: YS, body: false })}${P('M205 206H232V236H205Z', SK[1])}${P('M178 236C178 222 196 215 218 216C244 216 258 224 258 236Z', '#e5b844')}
    ${tag(74, 224, 'さかな', undefined, undefined, 12)}${tag(284, 224, 'ひと', undefined, undefined, 12)}${B(160, 257, 'くちの うごきが にて いる', 14, '#ffe2a0')}`);

  add('yh-provine', '320 246', '1980ねんだい、アメリカの プロヴァインは あくびを じっけんで しらべた。あくびの ビデオを みた ひとの おおくが 5ふん いないに あくびを した', `${room(246, 160, '#d8d3c0', '#a98a6a')}
    ${P('M26 146H138V156H26Z', '#a8764c')}${P('M34 156H42V192H34ZM122 156H130V192H122Z', '#8a5b38')}${L('M82 34L62 8M82 34L106 6', '#6b757a', 2.500)}<rect x="22" y="32" width="120" height="114" rx="10" fill="#8a6a4f"/><rect x="22" y="32" width="120" height="10" rx="5" fill="#a5825f"/><rect x="30" y="44" width="84" height="74" rx="14" fill="#f3e0b8"/><svg x="30" y="44" width="84" height="74" viewBox="30 44 84 74">${man(72, 84, .42, 1)}</svg><circle cx="128" cy="58" r="6" fill="#d9ccb0"/><circle cx="128" cy="78" r="6" fill="#d9ccb0"/>${L('M122 98h12M122 105h12M122 112h12', '#5b4436', 2.500)}<rect x="34" y="126" width="80" height="14" rx="3" fill="#5b4436"/><rect x="42" y="130" width="42" height="5" rx="2" fill="#2f383d"/><circle cx="102" cy="133" r="3" fill="#c9634e"/>
    ${wedge(180, 30, 17, .5236)}${tag(258, 30, '5ふん いないに', undefined, undefined, 13)}
    ${mini(196, 92, .86, { m: 'y', t: '#5f9f7f', long: true, h: '#7c5238' })}${mini(246, 88, .86, { m: 'y', t: '#6a98bd' })}${mini(294, 92, .86, { m: 'n', t: '#e08a4c', h: '#3f3834' })}${mini(172 + 46, 146, 1.02, { m: 'y', t: '#c9634e', h: '#3f3834' })}${mini(272, 146, 1.02, { m: 'y', t: '#8f83bd', long: true })}
    ${cur('M146 88H153', 161, 88, 90, '#c9634e', 5)}
    ${P('M176 188H314V200H176Z', '#6b757a')}${P('M0 192H320V246H0Z', '#8d7355')}${cp(219, 'プロヴァイン（1986ねん）', 14)}`);

  const chimpS = (x, y, s, body) => chimp(x, y, s, undefined, undefined, body).replace(/<ellipse cy="22"[\s\S]*?(<path d="M-7 11[^>]*>)/, L('M-11 24Q0 28 11 24', '#7a5640', 2.600)).replace(/<path d="M-17 -5[^>]*>/, L('M-11 -5h.1M11 -5h.1', INK, 6.500));
  add('yh-matsuzawa', '320 260', '2004ねん、きょうと だいがく れいちょうるい けんきゅうじょの まつざわ てつろう きょうじゅたち。メスの チンパンジー 6とうは、ほんものの あくびの ビデオで へいきん 10かい、あくびで ない ビデオで 4.7かい あくびを した。3さいの こどもは 0かい', `${bg(260, '#d3e2d0')}${P('M0 0H320V8H0Z', '#8b9598')}${L('M14 8V190M66 8V190', '#a9805a', 7)}${L('M0 60H92M0 34H60', '#8a6449', 7)}${L('M70 8Q82 30 74 56', '#c9a06c', 3)}${P('M0 184H320V260H0Z', '#9dbb86')}
    ${chimp(48, 128, .92, undefined, undefined, true)}${L('M28 184C20 190 22 198 32 198M68 184C76 190 74 198 64 198', '#42342d', 12)}
    <rect x="100" y="14" width="138" height="184" rx="6" fill="#f3ecd8"/>${P('M106 176H232V178H106Z', '#8a7f69')}
    ${P('M116 76H154V176H116Z', '#d9783a')}${P('M146 76H154V176H146Z', '#b95f28')}${P('M184 129H222V176H184Z', '#4f86b0')}${P('M214 129H222V176H214Z', '#3f6f93')}
    ${B(135, 71, '10かい', 15)}${B(203, 124, '4.7かい', 15)}
    <rect x="110" y="20" width="50" height="35" rx="4" fill="#4a555b"/><rect x="113" y="23" width="44" height="29" rx="2" fill="#b5d6a6"/>${chimp(135, 37, .34)}<rect x="178" y="70" width="50" height="37" rx="4" fill="#4a555b"/><rect x="181" y="73" width="44" height="31" rx="2" fill="#b5d6a6"/>${chimpS(203, 88, .34)}
    ${chimpS(282, 148, .56, true)}${L('M270 184C264 188 266 194 272 194M294 184C300 188 298 194 292 194', '#42342d', 8)}
    ${P('M0 200H320V260H0Z', '#7fa06b')}${tag(54, 214, 'おとな 6とう', undefined, undefined, 12)}${T(135, 192, 'あくび', 12.5)}${T(203, 192, 'ちがう', 12.5)}${tag(276, 214, '3さい：0', undefined, undefined, 12)}${T(169, 218, 'へいきん', 12.5)}
    ${cp(244, '2004ねん きょうと だいがく')}`);

  const PEOPLE = [
    ['こだい', 'ヒポクラテス', 'からだの くうき', '#d5e8ec', { m: 'n', t: '#f6eedd', h: '#a9a49b' }, 'M-20 3C-19 18 -10 28 0 28S19 18 20 3C12 7 6 5 0 5S-12 7 -20 3Z'],
    ['1626', 'デュプレクス', 'なぜ うつる？', '#ecdcc0', { m: 'n', t: '#7a5a8c', h: '#7c5238' }, 'ruff'],
    ['1755', 'デ・ホルテル', 'ちが たりない', '#d6e4d2', { m: 'n', t: '#4f6f8c', h: '#e6e0d2', long: true }, ''],
    ['1958', 'バルビゼ', 'レントゲン', '#cfdae2', { m: 'n', t: '#fffdf8', h: '#3f3834' }, 'glass'],
    ['1986・1987', 'プロヴァイン', 'さんそ せつ ×', '#f3dcc4', { m: 's', t: '#c98440' }, ''],
    ['2004', 'まつざわ', 'チンパンジー', '#d9e6c6', { m: 's', t: '#5f9f7f', h: '#3f3834' }, ''],
    ['2007', 'ギャラップ', 'のうを ひやす', '#cfe5ef', { m: 's', t: '#6a98bd', h: '#7c5238' }, 'two'],
  ];
  add('yh-people', '320 344', 'あくびの なぞに ちかづいた ひとたち。こだい ヒポクラテス、1626ねん デュプレクス、1755ねん デ・ホルテル、1958ねん バルビゼ、1986・1987ねん プロヴァイン、2004ねん まつざわ、2007ねん ギャラップ', PEOPLE.map(([yr, n, w, c, o, ex], i) => {
    const y = i * 48, m = y + 22;
    return P(`M0 ${y}H320V${y + 56}H0Z`, c) + (ex === 'two' ? mini(48, m + 1, .68, { m: 's', t: '#c9634e', h: '#a9a49b' }) + mini(22, m, .72, o) : mini(34, m - 1, .8, o)) + (ex[0] === 'M' ? `<path transform="translate(34 ${m - 1}) scale(.8)" d="${ex}" fill="#cfcbc2"/>${L(`M31 ${m + 8}h6`, INK, 1.4)}` : ex === 'ruff' ? `<ellipse cx="34" cy="${m + 19}" rx="18" ry="5" fill="${WHITE}"/>` : ex === 'glass' ? `<circle cx="28.500" cy="${m - 1}" r="5" fill="none" stroke="#5f6d74" stroke-width="1.500"/><circle cx="39.500" cy="${m - 1}" r="5" fill="none" stroke="#5f6d74" stroke-width="1.500"/>` : '') + P(`M0 ${y + 43}H320V${y + 48}H0Z`, '#a8764c') + T(74, y + 17, yr, 12, '#6b5a48', 'start', 700) + T(74, y + 35, n, 14, '', 'start', 700) + tag(252, y + 22, w, undefined, undefined, 12.5);
  }).join('') + P('M0 336H320V344H0Z', '#8a5b38'));

  // ねんぴょうの 小さな 絵（原点が まんなか、半径 17）
  const IC = [
    P('M-12 -7L0 -14L12 -7ZM-10 -5h4v13h-4zM-2 -5h4v13h-4zM6 -5h4v13h-4zM-13 9h26v3h-26z', '#c9a26a'),
    wisp(-1, 0, .42),
    `<g transform="scale(.6)">${mini(0, 1, 1, { m: 'y', body: false })}</g>`,
    brain(0, 0, .5),
    `<g>${chimp(0, -1, .34, '#8a6242', '#6f4c31')}</g>`,
    `${P('M-11 -13H11V13H-11Z', '#24333f')}${P('M-1 -10C7 -10 8 -3 7 0L9 3H7V7H1V12H-5V4C-11 -1 -9 -10 -1 -10Z', '#8cb0c4')}<ellipse cx="-1" cy="6" rx="2" ry="3.500" fill="#f0b0a4"/>`,
    `${P('M-7 -4Q-7 -10 0 -10T7 -4V13H-7Z', '#6a98bd')}${P('M-3 -14h6v4h-6z', '#6b757a')}${L('M-9 -8L9 10M9 -8L-9 10', '#c9634e', 3.500)}`,
    chimp(0, -1, .34),
    brain(-3, 2, .42) + snow(8, -7, 5, '#4f86b0'),
    `${P('M-15 -5L-9 0L-15 6L-6 3C2 9 12 7 14 1C15 -5 6 -9 -2 -6L-9 -2Z', '#a3b0b3')}${P('M12 4L6 4L11 8Z', '#8e3b30')}${L('M7 -2h.1', INK, 2.500)}`,
  ];
  const YRS = [['こだい', 'ヒポクラテス', 'からだの くうき'], ['590ごろ', 'いいつたえ', 'たましいが でる'], ['1626', 'デュプレクス', 'なぜ うつる？'], ['1755', 'デ・ホルテル', 'のうの ちが たりない'], ['1946', 'ホイスナー', 'どうぶつの あくび'], ['1958', 'バルビゼ', '0.5びょうごとの レントゲン'], ['1987', 'プロヴァイン', 'さんその せつ ×'], ['2004', 'まつざわ', 'チンパンジーに うつる'], ['2007', 'ギャラップ', 'のうを ひやす せつ'], ['2021', 'みえ だいがく', 'ジュゴンの あくび']];
  add('yh-timeline', '320 490', 'あくびの ねんぴょう。こだい ヒポクラテス、590ねんごろ たましいの いいつたえ、1626ねん デュプレクス、1755ねん デ・ホルテル、1946ねん ホイスナー、1958ねん バルビゼ、1987ねん プロヴァイン、2004ねん まつざわ、2007ねん ギャラップ、2021ねん ジュゴン', `${bg(490, '#cfe0c0')}${P('M0 0H320V98Q160 106 0 98Z', '#e6cf9f')}${P('M0 98Q160 106 320 98V194Q160 202 0 194Z', '#ddd0bd')}${P('M0 194Q160 202 320 194V338Q160 346 0 338Z', '#cbd9e0')}
    ${L(`M96 0V26${YRS.map((_, i) => i ? `Q${i % 2 ? 106 : 86} ${3 + i * 48} 96 ${26 + i * 48}` : '').join('')}V490`, '#b79468', 14)}${L('M96 0V490', '#f3e6c8', 2, ' stroke-dasharray="6 9"')}
    ${YRS.map(([y, n, d], i) => { const cy = 27 + i * 48; return `<circle cx="96" cy="${cy}" r="20" fill="${['#8a6449', '#5a6a8f', '#7a5a8c', '#5f9f7f', '#c98440', '#4f7b9e', '#c9634e', '#5f9f7f', '#6a98bd', '#4f7b9e'][i]}"/><circle cx="96" cy="${cy}" r="17" fill="${i === 1 ? '#5a6a8f' : i === 9 ? '#d6eef2' : '#fbf1df'}"/><g transform="translate(96 ${cy})">${IC[i]}</g>${T(70, cy + 5, y, 13.5, '', 'end', 700)}${T(124, cy - 3, n, 13.5, '', 'start', 700)}${T(124, cy + 14, d, 12.5, '', 'start')}`; }).join('')}`);

  add('yh-look-dict', '320 240', 'いえの こくごじてんで「あくび」を ひいて、でる わけが なんと かいて あるか みる', `${room(240, 150, '#dbe6d0', '#a8764c')}${win(16, 14, 60, 60, '#bfe0ee', cloud(42, 48, .55))}${P('M218 60H312V66H218Z', '#a8764c')}${['#c9634e', '#e5b844', '#5f9f7f', '#6a98bd', '#8f83bd', '#c98440'].map((c, i) => P(`M${224 + i * 13} ${i % 2 ? 26 : 30}h11v${i % 2 ? 34 : 30}h-11z`, c)).join('')}
    ${head(150, 78, .66, { ...GIRL, eye: 'down', mouth: 'o' })}
    ${P('M0 142H320V240H0Z', '#c99b6b')}${P('M0 142H320V148H0Z', '#dbb385')}
    ${P('M44 146L160 140L276 146L296 204H24Z', '#5a9478')}${P('M52 144Q110 130 160 142L160 196Q100 186 32 198Z', WHITE)}${P('M268 144Q210 130 160 142L160 196Q220 186 288 198Z', '#f3ecdb')}${P('M156 141L160 142L165 141V195L160 196L155 195Z', '#d9cfb8')}
    ${B(100, 162, 'あくび', 14)}${T(98, 182, 'わけは…？', 13)}${L('M178 154h74M176 164h82M174 174h60M174 184h92', '#cfc7b4', 3)}
    ${L('M256 192L286 214', '#8a5b38', 8)}<circle cx="230" cy="168" r="33" fill="#c9634e"/><circle cx="230" cy="168" r="28" fill="#eef8fa"/>${B(230, 174, 'あくび', 16)}${L('M212 154Q218 146 228 145', WHITE, 3)}
    <circle cx="294" cy="218" r="9" fill="${SK[0]}"/>${tag(66, 100, 'こくごじてん', 38, 172, 12.5)}
    ${P('M0 208H320V240H0Z', '#8a5b38')}${cp(224, 'なんと かいて あるかな？')}`);
})();
