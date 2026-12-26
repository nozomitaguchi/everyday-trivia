// 場面の図：からだ その62（あくびの ことば・くしゃみ）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const SK = ['#f3cfae', '#e6b58e', '#fbe3cb'], HAIR = { b: ['#5a4334', '#7d604c'], k: ['#3f3834', '#6a5f58'], c: ['#7c5238', '#a3745a'] };
  HAIR.w = ['#f2efe4', '#fffdf8'];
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
  const YAWN = `<path d="M0 10C15 10 18 21 17 32C16 43 8 47 0 47S-16 43 -17 32C-18 21 -15 10 0 10Z" fill="#8e3b30"/><path d="M-13 39Q0 28 13 39Q9 46 0 46T-13 39Z" fill="#e58f86"/><path d="M-10 12.500Q0 9 10 12.500V17H-10Z" fill="${WHITE}"/>`;
  const brain = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-20 6C-28 0 -24 -14 -14 -14C-10 -24 4 -24 8 -17C20 -20 28 -8 22 2C26 12 14 20 6 15C0 22 -14 20 -20 6Z" fill="#e3a3a6"/><path d="M8 -17C20 -20 28 -8 22 2C26 12 14 20 6 15C16 8 18 -6 8 -17Z" fill="#cf8489"/><path d="M-12 -6q6 -6 10 0t9 -2M-14 6q5 -5 9 0t9 0M8 4q4 -5 9 -2" stroke="#b96b72" stroke-width="2.400" fill="none" stroke-linecap="round"/></g>`;
  const cp = (y, s, z = 13) => tag(160, y, s, undefined, undefined, z);
  const P = (d, c, x = '') => `<path d="${d}" fill="${c}"${x}/>`;
  const L = (d, c, w, x = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
  const YS = `<path d="M44 13C30 10 17 16 17 28C17 42 30 48 38 44C44 38 47 26 44 13Z" fill="#8e3b30"/><path d="M20 38C24 31 33 31 38 41C32 46 24 45 20 38Z" fill="#e58f86"/>`;
  const cur = (d, x, y, rot, c = '#c97f3e', w = 6, dash = '') => `${L(d, c, w, dash && ` stroke-dasharray="${dash}"`)}<path transform="translate(${x} ${y}) rotate(${rot})" d="M0 -9L8 5H-8Z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`;
  const mini = (x, y, s, o = {}) => {
    const { h = '#5a4334', t = '#6a98bd', m = 'n', long = false, body = true, k = SK, lite = false } = o;
    return `<g transform="translate(${x} ${y}) scale(${s})">${body ? P('M-27 50C-27 30 -16 25 0 25S27 30 27 50Z', t) : ''}${long ? P('M-23 0C-26 -31 26 -31 23 0L24 25H-24Z', h) : ''}${body ? P('M-6 14H6V27Q0 31 -6 27Z', k[1]) : ''}<circle r="20" fill="${k[0]}"/>${lite ? '' : P('M14 -14A20 20 0 0 1 -10 17.300C10 16 18 2 14 -14Z', k[1], ' opacity=".6"')}${P('M-21 1C-25 -32 25 -32 21 1C18 -9 12 -12 0 -12S-18 -9 -21 1Z', h)}${L('M-12.500 6h.1M12.500 6h.1', '#eda9a0', 6, ' opacity=".7"')}${m === 'y' || m === 'o' ? L('M-11 1q3.500 -5 7 0M4 1q3.500 -5 7 0', INK, 1.700) : L('M-7 0h.1M7 0h.1', INK, 4)}${m === 'y' ? `<ellipse cy="11" rx="5.500" ry="7" fill="#8e3b30"/><ellipse cy="15" rx="3.600" ry="2.600" fill="#e58f86"/>` : m === 'o' ? `<ellipse cy="11" rx="3" ry="3.800" fill="#8e3b30"/>` : L(m === 's' ? 'M-5 8Q0 13.500 5 8' : 'M-3.500 10H3.500', INK, 1.600)}</g>`;
  };
  const CAV = 'M74 19C65 17 61 5 50 -3C34 -15 4 -15 -12 -1C-24 11 -29 28 -29 46V80H-13C-14 66 -15 58 -11 52C-16 44 -14 34 -4 27C2 23 10 21.500 20 21.500H60C66 22.500 71 22 74 19Z';
  const cut = (x, y, s, o = {}) => {
    const { hair = 'b', cav = '#f4cdc9', line = '#d98f8b', eye = `<ellipse cx="47" cy="-27" rx="4.500" ry="6" fill="${INK}"/><circle cx="48.500" cy="-29.500" r="1.700" fill="${WHITE}"/>`, mouth = '', jaw = '', tongue = 'M57 41C48 31 20 29 5 35C-5 41 -11 53 -11 66C0 75 30 73 48 64C57 58 61 49 57 41Z', tube = true, extra = '', under = '', rot = 0, skin = SK } = o, [h, hl] = HAIR[hair];
    return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot})"><path d="M-72 134C-66 100 -58 70 -66 40C-94 22 -102 -12 -92 -44C-82 -84 -44 -100 -4 -98C38 -96 62 -72 64 -40C64 -30 62 -23 66 -14L83 9C86 16 82 21 74 21L68 23C67 27 73 29 74 33C75 37 70 39 66 40C72 42 73 47 70 51C66 55 66 58 68 64C70 76 62 84 48 84C34 84 26 84 21 88C16 94 17 110 20 134Z" fill="${skin[0]}"/><path d="M-72 134C-66 100 -58 70 -66 40C-60 56 -40 60 -44 134ZM48 84C34 84 26 84 21 88C16 94 17 110 20 134H12C8 110 8 92 14 84C24 78 48 80 60 78Q56 84 48 84Z" fill="${skin[1]}" opacity=".7"/>${under}<path d="${CAV}" fill="${cav}" stroke="${line}" stroke-width="2.500" stroke-linejoin="round"/><path d="M52 6C40 -4 20 -4 6 2M56 13C42 5 20 6 4 12" stroke="${line}" stroke-width="3.500" fill="none" stroke-linecap="round"/>${tube ? `<path d="M-13 80C-10 84 -4 82 -2 86V134H-15V88Q-17 82 -13 80Z" fill="#cfe5ee" stroke="#8fb3c4" stroke-width="2"/><path d="M-29 78H-17V134H-29Z" fill="#e8b0a6" stroke="${line}" stroke-width="2"/><path d="M-28 76H-14V84H-28Z" fill="${cav}"/>` : ''}<path d="M62 30C50 25 20 26 4 30C-4 34 -10 42 -10 52C-6 60 40 62 60 48Z" fill="#a85f58"/><path d="${tongue}" fill="#dc857a"/><path d="M8 40C22 34 42 35 52 42" stroke="#eba99f" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M57 25h7l-1 8h-5zM57 49h7l-1 -7h-5z" fill="${WHITE}"/>${jaw}${mouth}${eye}<circle cx="34" cy="-20" r="0" fill="none"/><path d="M64 -40C62 -72 38 -96 -4 -98C-44 -100 -82 -84 -92 -44C-102 -12 -94 22 -66 40C-54 42 -46 34 -46 24C-46 6 -44 -10 -36 -18C-24 -22 -8 -30 0 -44C16 -52 46 -56 64 -40Z" fill="${h}"/><path d="M-72 -46C-64 -68 -42 -82 -14 -84" stroke="${hl}" stroke-width="8" fill="none" stroke-linecap="round"/>${extra}</g>`;
  };
  const dust = (l, c = '#8a7a68') => `<path d="${l.map(([x, y]) => `M${x} ${y}l4 -2l3 4l-4 3z`).join('')}" fill="${c}"/>`;
  const arm = (d, c, dk, w = 15) => limb(d, dk, w + 3) + limb(d, c, w);
  const fist = (x, y, r = 8.5, k = 0) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${SK[k]}"/><path d="M${x - r * .5} ${y + 1}h${r}M${x - r * .4} ${y + 4}h${r * .8}" stroke="${SK[1]}" stroke-width="1.6" stroke-linecap="round"/>`;
  const R = (x, y, w, h, c, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${r ? ` rx="${r}"` : ''} fill="${c}"/>`;
  const pencil = (x, y, r, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-5 -46H5V-10H-5Z" fill="#e5b844"/><path d="M1 -46H5V-10H1Z" fill="#c99a35"/><path d="M-5 -10H5L0 2Z" fill="#f0dfb0"/><path d="M-1.700 -2H1.700L0 2Z" fill="${INK}"/><path d="M-5 -52H5V-45H-5Z" fill="#e3aab2"/></g>`;
  const X = (x, y, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/><path d="M${x - r * .4} ${y - r * .4}l${r * .8} ${r * .8}M${x + r * .4} ${y - r * .4}l${-r * .8} ${r * .8}" stroke="#c9634e" stroke-width="3.500" stroke-linecap="round"/>`;
  const cd = (x, y, w, h, c = WHITE, r = 8) => `<rect x="${x + 2}" y="${y + 3}" width="${w}" height="${h}" rx="${r}" fill="#2a2924" opacity=".15"/>${R(x, y, w, h, c, r)}`;
  const kj = (x, y, s, z, c = '') => T(x, y, s, z, c, 'middle', 700);
  const half = (x, y, c, w = 160, h = 260) => R(x, y, w, h, c);
  const band = (y, h, s, c = '#e2cba0', z = 14, f = '') => R(0, y, 320, h, c) + T(160, y + h / 2 + z * .36, s, z, f, 'middle', 700);
  const puff = (x, y, s = 1, r = 0, c = '#8cc3dd') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${L('M0 -9q9 -7 16 0t15 -3M4 3h22M0 14q9 6 16 0t14 2', c, 4)}</g>`;
  const OR = '#e08a4a', RED = '#c9634e';

  // ---------- あくびの れきし：みてみよう ----------
  {
    const palm = `${L('M42 101C52 84 40 62 24 48', '#7a6ca8', 30)}${L('M41 100C50 84 38 64 24 50', '#a99bd4', 24)}<ellipse cx="4" cy="33" rx="24" ry="15" fill="${SK[2]}" transform="rotate(14 4 33)"/>${L('M-17 24L6 28M-18 32L4 36M-13 40L6 43', SK[1], 2.4)}`;
    add('yh-look', '320 226', 'えほんや むかしの えで、あくびを して いる ひとを さがす。てで くちを かくして いるか、かくして いないか', `${bg(226, '#cf9f6d')}${L('M0 62H320M0 128H320', '#bd8a58', 2)}
      ${shadow(162, 182, 150, 9)}${P('M10 24Q86 6 160 22Q234 6 310 24V180Q234 164 160 184Q86 164 10 180Z', '#4f7b9e')}${P('M18 20Q90 4 160 20V176Q90 160 18 172Z', WHITE)}${P('M302 20Q230 4 160 20V176Q230 160 302 172Z', '#f3ecdc')}${P('M160 20Q150 18 144 17V173Q152 174 160 176Z', '#d9cfb8', ' opacity=".6"')}
      ${R(32, 27, 110, 114, '#e8d5a6', 4)}${P('M32 60Q60 44 86 56T142 50V31Q142 27 138 27H36Q32 27 32 31Z', '#f3e6c4')}${L('M44 32v104M52 32v104', '#d2b87c', 2)}
      ${R(178, 27, 110, 114, '#cfe6ee', 4)}${sun(266, 46, 9)}${P('M178 112Q230 98 288 112V137Q288 141 284 141H182Q178 141 178 137Z', '#a9c79b')}
      ${head(88, 80, .5, { hair: 'k', style: 'bun', eye: 'shut', mouth: 'none', top: '#a99bd4', topD: '#8a7bbd', extra: palm })}${head(232, 80, .5, { hair: 'c', style: 'spike', eye: 'shut', mouth: YAWN, top: '#e5b844', topD: '#c99a35' })}
      ${T(88, 159, 'かくす', 14, '', 'middle', 700)}${T(232, 159, 'かくさない', 14, '', 'middle', 700)}${tag(160, 207, 'えほんの なかで さがそう', undefined, undefined, 14)}`);
  }

  // ---------- あくびの ことば ----------
  const tatami = (y, h) => `${R(0, y, 320, h - y, '#c9b27c')}${R(0, y - 4, 320, 5, '#8a6449')}`;
  add('yk-akubu', '320 222', 'うごきの ことば「あくぶ（あくびを する）」が さきに あって、それが「あくび」と いう なまえに なった', `${bg(222, '#f1e4cb')}${R(0, 0, 320, 12, '#8a6449')}${tatami(170, 222)}${L('M0 196H320', '#b59c64', 2)}
    ${side(64, 88, .74, { hair: 'k', eye: 'shut', rot: -12, mouth: YS, top: '#5f9f7f', topD: '#4a8467' })}${L('M34 128C10 116 6 82 14 56', '#4a8467', 17)}${L('M34 128C12 116 8 82 15 58', '#6fae8e', 13)}${fist(16, 46, 8.5)}${puff(108, 90, .8, -14, '#8cc3dd')}
    ${R(80, 20, 104, 43, WHITE, 12)}${P('M104 60L98 72L116 60Z', WHITE)}${kj(132, 39, 'あくぶ', 17, RED)}${T(132, 55, '（あくびを する）', 11.5)}
    ${arrow(188, 108, 90, 20, OR, 10)}
    ${shadow(252, 164, 50, 5)}${R(202, 26, 100, 94, '#8a6449', 5)}${R(209, 33, 86, 80, '#dcebee', 2)}${P('M209 33H295L209 113Z', WHITE, ' opacity=".35"')}${head(252, 72, .33, { hair: 'k', eye: 'shut', mouth: YAWN, top: '#5f9f7f', topD: '#4a8467' })}
    ${cd(206, 126, 92, 32, '#f0cf73', 5)}${R(206, 126, 92, 5, '#f8e3a2', 3)}${kj(252, 150, 'あくび', 20)}
    ${tag(72, 194, 'うごきの ことば', undefined, undefined, 13)}${tag(252, 194, 'なまえ', undefined, undefined, 13)}`);

  add('yk-shinsen', '320 232', '898〜901ねんごろの かんじの じしょ『しんせんじきょう』に、かんじの おとを かりて「あ・く・ひ・す（あくびす）」と かいて ある', `${bg(232, '#9c6b46')}${L('M0 44H320M0 112H320M0 178H320', '#8a5b39', 2)}
    ${P('M18 24L160 18L166 184L20 188Z', '#2a2924', ' opacity=".18"')}${R(16, 16, 146, 166, '#4f6f8c', 3)}${R(20, 14, 142, 164, '#eadfc2', 2)}${R(20, 14, 138, 162, '#f8f0da', 2)}${L('M26 26v138', '#c9b98e', 1.5)}${L('M156 26l-8 0M156 62l-8 0M156 98l-8 0M156 134l-8 0M156 166l-8 0M148 14V176', '#c9634e', 2)}
    ${L('M54 22V168M110 22V168', '#d8c79a', 1.4)}${['阿', '久', '比', '須'].map((k, i) => T(76, 50 + i * 37, k, 30, '', 'middle', 700) + T(101, 46 + i * 37, 'あくひす'[i], 14, '#a34a38', 'middle', 700)).join('')}
    ${L('M124 34v8M124 50v12M124 72v6M124 88v14M124 112v9M136 34v12M136 56v7M136 72v14M136 96v6M38 34v9M38 54v12M38 78v6M38 94v12', '#a99f86', 4)}
    <g transform="translate(288 130) rotate(12)">${P('M-5 -34H5V20H-5Z', '#c49a5c')}${P('M1 -34H5V20H1Z', '#a67c42')}${P('M-5 20H5Q7 34 0 46Q-7 34 -5 20Z', '#3a3833')}${R(-6, 16, 12, 6, '#e5b844', 2)}</g>
    ${shadow(212, 176, 34, 6, .2)}${R(182, 134, 62, 40, '#4a4f52', 7)}${R(187, 139, 52, 30, '#2f3336', 5)}${P('M190 142H218L198 166H193Q190 166 190 163Z', '#5d6c75', ' opacity=".7"')}
    ${tag(240, 30, 'しんせんじきょう', undefined, undefined, 14)}${T(240, 60, '898〜901ねんごろ', 13, WHITE, 'middle', 700)}${tag(240, 86, 'かんじの おとを')}${tag(240, 108, 'かりて かく')}
    ${tag(160, 210, '「あくびす」＝ あくびを する', undefined, undefined, 14)}`);

  add('yk-makura', '320 236', '10せいきの おわりの『まくらのそうし』にも「あくび」が でて くる。1000ねん いじょう まえの ひとも ねむい とき あくびを した', `${bg(236, '#4d5680')}<circle cx="282" cy="34" r="16" fill="#f3e2a0"/>${P('M170 0V104H320V78Q250 92 190 74L190 0Z', '#3d466c')}${P('M170 96Q210 74 240 92T320 84V176H170Z', '#36405f')}
    ${R(0, 0, 176, 176, '#d9c08c')}${L('M0 14H176M0 26H176M0 38H176M0 50H176M0 62H176M0 74H176M0 86H176M0 98H176M0 110H176M0 122H176M0 134H176M0 146H176', '#c9ac72', 2)}${R(20, 0, 9, 176, '#8f5f8c')}${R(146, 0, 9, 176, '#8f5f8c')}${R(176, 0, 11, 176, '#7a4f38')}${R(0, 168, 320, 68, '#8a5f43')}${R(0, 168, 320, 7, '#a87a58')}
    ${shadow(90, 206, 88, 9, .25)}
    ${P('M52 66C40 110 34 160 16 200H48C64 160 66 110 70 80ZM118 66C126 110 134 150 150 194H124C112 150 104 110 102 80Z', '#3f3834')}
    ${P('M4 206C10 152 40 110 85 108C132 110 162 154 172 206Z', '#7a6ca8')}${P('M4 206C10 152 40 110 85 108C60 134 50 170 52 206Z', '#a99bd4')}${L('M30 205C36 166 52 136 82 116M142 205C134 166 118 136 90 116', '#e59f9b', 6)}${L('M40 205C46 170 60 142 84 120M132 205C126 170 112 142 88 120', '#f0cf73', 5)}${L('M50 205C54 174 66 148 85 126M122 205C118 174 106 148 87 126', '#c9634e', 6)}
    ${head(85, 70, .7, { body: false, hair: 'k', style: 'bangs', eye: 'shut', mouth: YAWN, rot: 4 })}
    ${P('M50 92C46 120 40 160 34 204H50C54 170 60 130 60 104ZM120 92C124 120 128 160 136 204H120C116 170 110 130 110 104Z', '#3f3834')}
    ${kj(225, 40, 'ふぁ〜あ', 17, '#f0cf73')}
    ${P('M196 196L262 188L274 208L206 218Z', '#2a2924', ' opacity=".25"')}${P('M194 190L258 182L272 202L206 212Z', '#e59f9b')}${P('M206 212L272 202V206L206 216Z', WHITE)}${P('M216 191L240 188L247 202L223 205Z', '#f8f0da')}${L('M225 192l6 10M233 191l6 10', '#7d6f60', 1.6)}
    ${tag(246, 152, 'まくらのそうし', 236, 194, 13)}${tag(246, 128, '10せいきの おわり')}${tag(246, 72, '1000ねん いじょう')}${tag(246, 94, 'まえの あくび')}`);

  add('yk-kanji', '320 240', '「欠」は ひとが くちを あいて たつ かたち。いきが ひとの うえから でて いく かたちを かたどった、と ふるい じしょは せつめい する', `${bg(240, '#dcebee')}${P('M0 150Q50 104 110 134T230 126T320 138V240H0Z', '#c3d9c0')}${P('M0 172Q90 154 180 168T320 164V240H0Z', '#a9c79b')}${R(0, 200, 320, 40, '#8fb583')}
    ${shadow(76, 200, 42, 6)}${P('M58 186H76V199H58ZM80 186H100Q104 193 102 199H80Z', INK)}
    ${P('M54 108C48 130 44 164 42 190H108C108 160 102 128 92 106Z', RED)}${P('M54 108C48 130 44 164 42 190H62C60 160 60 130 68 106Z', '#a34a38')}${R(50, 142, 53, 10, '#e5b844', 3)}${P('M66 100H86L80 126Z', WHITE)}
    ${L('M70 116C62 134 70 152 88 158', '#8b3f30', 19)}${L('M71 116C64 134 72 151 88 157', '#dd806c', 15)}<circle cx="94" cy="159" r="7" fill="${SK[0]}"/>
    ${P('M62 88H82V108Q72 114 62 106Z', SK[1])}${side(72, 72, .62, { body: false, hair: 'k', eye: 'shut', rot: -24, mouth: YS })}<circle cx="57" cy="33" r="9" fill="${HAIR.k[0]}"/>
    <g transform="translate(-3 7)">${L('M118 60C128 52 120 44 130 36S126 20 134 12M130 66C142 58 134 48 144 40S140 24 150 16M106 50C114 42 106 36 114 28S112 16 118 8', '#6aa9c9', 4.5)}</g>
    ${tag(166, 66, 'いき', 136, 55)}${arrow(184, 122, 90, 24, OR, 10)}
    ${cd(200, 34, 108, 132)}${kj(254, 130, '欠', 82)}${tag(160, 220, 'くちを あけて いきを はく', undefined, undefined, 14)}`);

  {
    const bowl = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${P('M-34 -10L-14 -10L-8 2L4 -4L8 -10H34C33 14 20 24 0 24S-33 14 -34 -10Z', '#6a98bd')}${P('M34 -10C33 14 20 24 0 24C-6 24 -12 23 -17 21C6 18 18 8 20 -10Z', '#4f7b9e')}${P('M-14 -10L-8 2L4 -4L8 -10L2 -7L-7 -2L-10 -10Z', '#dcebee')}${L('M-28 2Q-20 10 -8 11', '#a9cfe0', 3)}${R(-13, 23, 26, 6, '#4f7b9e', 2)}<g transform="translate(50 20) rotate(20)">${P('M-9 -5H9L4 7L-5 3Z', '#6a98bd')}${P('M9 -5L4 7L0 5L4 -5Z', '#4f7b9e')}</g></g>`;
    add('yk-ketsu', '320 256', '「欠（けん）」は あくび、「缺（けつ）」は かける。もとは べつの じ。いまは「缺」の かわりに「欠」を つかう', `${bg(256, '#f3e6d6')}${half(160, 0, '#dcebee', 160, 180)}${R(0, 166, 320, 16, '#c9a27c')}${R(0, 166, 320, 4, '#dcbb93')}
      ${cd(16, 20, 76, 84)}${kj(54, 82, '欠', 58)}${cd(228, 20, 76, 84)}${kj(266, 82, '缺', 58)}
      ${head(128, 116, .41, { hair: 'c', eye: 'shut', mouth: YAWN, top: '#e5b844', topD: '#c99a35' })}${bowl(204, 144, .72)}
      ${tag(54, 128, 'けん：あくび')}${tag(266, 122, 'けつ：かける')}${tag(160, 40, 'べつの じ')}
      ${R(0, 182, 320, 74, '#b98f63')}${cd(26, 192, 52, 54)}${T(52, 233, '缺', 38, '#a9a08f', 'middle', 700)}${arrow(112, 219, 90, 14, WHITE, 8)}${cd(120, 192, 52, 54)}${kj(146, 233, '欠', 38, RED)}
      ${T(248, 214, 'いまは「欠」が', 14, WHITE, 'middle', 700)}${T(248, 234, 'かわりに', 14, WHITE, 'middle', 700)}`);
  }

  add('yk-radical', '320 250', '「欠」が みぎに つく じ（歌・欧・欲・歓）は、おおくが くちの うごきと かんけいが ある。この みぎの ぶぶんを「あくび」と よぶ', `${bg(250, '#f3e6d6')}${R(6, 8, 308, 128, '#b0835a', 5)}${R(12, 14, 296, 116, '#3f7a63', 2)}${P('M12 14H190L90 130H12Z', '#4a8870', ' opacity=".6"')}${R(20, 130, 280, 7, '#c9a27c', 2)}${R(236, 126, 18, 5, WHITE, 2)}${R(260, 126, 12, 5, '#f0cf73', 2)}
    ${['歌', '欧', '欲', '歓'].map((k, i) => cd(22 + i * 71, 24, 63, 64, WHITE, 6) + R(54 + i * 71, 28, 28, 56, '#f7c98f', 5) + kj(53.5 + i * 71, 74, k, 50)).join('')}
    ${T(160, 114, 'みぎがわの「欠」＝「あくび」', 15, WHITE, 'middle', 700)}${R(0, 214, 320, 36, '#d8bd97')}${R(0, 210, 320, 5, WHITE)}
    ${side(44, 195, .5, { hair: 'c', style: 'tail', eye: 'shut', mouth: 'open', top: RED, topD: '#a34a38' })}
    <g transform="translate(2 8)">${L('M82 168v-16l12 -4v16', '#4f7fa8', 3)}<ellipse cx="79" cy="169" rx="4.500" ry="3.500" fill="#4f7fa8"/><ellipse cx="91" cy="165" rx="4.500" ry="3.500" fill="#4f7fa8"/></g>
    ${tag(206, 158, 'くちの うごきに かんけいする')}${tag(206, 180, 'じが おおい')}${tag(196, 226, 'うたう（歌）のも くちを あける')}`);

  add('yk-nobi', '320 236', '「欠伸（けんしん）」は あくびと せのび。1241ねんの しゃほんが のこる『みょうぎしょう』には「欠伸 アクビノビス」と ある', `${bg(236, '#dfe6f0')}${R(18, 14, 84, 62, WHITE, 3)}${R(23, 19, 35, 52, '#f7dfa6')}${R(62, 19, 35, 52, '#f7dfa6')}
    ${R(0, 190, 320, 46, '#d8bd97')}${arm('M42 154C20 134 18 84 32 48', '#6a98bd', '#4f7b9e', 14)}${arm('M98 154C120 134 122 84 108 48', '#8db4d2', '#4f7b9e', 14)}${fist(33, 39, 9)}${fist(107, 39, 9)}
    ${head(70, 104, .66, { hair: 'k', eye: 'shut', mouth: YAWN })}${P('M0 168Q70 152 142 168V206H0Z', '#7fb3cc')}${P('M0 168Q70 152 142 168V180Q70 166 0 180Z', '#b7dbe6')}
    ${cd(152, 14, 72, 72)}${kj(188, 68, '欠', 52)}${cd(236, 14, 72, 72)}${kj(272, 68, '伸', 52)}${tag(188, 104, 'あくび', undefined, undefined, 13)}${tag(272, 104, 'のび', undefined, undefined, 13)}
    ${P('M156 130H308V190H156Z', '#2a2924', ' opacity=".14"')}${R(152, 126, 154, 60, '#4f6f8c', 2)}${R(156, 126, 150, 57, '#f3e6c4', 2)}${L('M164 128v53', '#c9634e', 1.6, ' stroke-dasharray="7 5"')}${kj(234, 152, 'アクビノビス', 18)}${T(234, 173, '（1241ねんの しゃほん）', 12)}
    ${tag(160, 214, 'あくびと のびを いっしょに', undefined, undefined, 13)}`);

  add('yk-phrases', '320 230', '「なまあくび」は じゅうぶんに でない ちいさな あくび。「あくびを かみころす」は でそうな あくびを くちを とじて がまんする こと', `${half(0, 0, '#dcebee', 160, 230)}${half(160, 0, '#f0dfc6', 160, 230)}
    ${R(14, 16, 58, 46, WHITE, 3)}${R(18, 20, 23, 38, '#a9cfe0')}${R(45, 20, 23, 38, '#a9cfe0')}
    ${head(80, 92, .68, { hair: 'c', style: 'bob', eye: 'down', mouth: `<ellipse cy="28" rx="6.500" ry="6" fill="#8e3b30"/>`, top: '#e5b844', topD: '#c99a35' })}${puff(112, 114, .45, 0)}
    ${R(0, 150, 160, 80, '#c9a27c')}${R(0, 150, 160, 5, '#dcbb93')}${P('M44 146L78 150L112 146V160Q94 156 78 164Q62 156 44 160Z', WHITE)}
    ${R(256, 14, 50, 38, '#3f7a63', 2)}${L('M264 26h26M264 36h18', WHITE, 2.4)}
    ${head(240, 92, .68, { hair: 'k', eye: 'tight', mouth: `${L('M-11 30Q-5 25 0 30T11 30', INK, 3.4)}<ellipse cx="-33" cy="25" rx="13" ry="12" fill="#eda9a0" opacity=".8"/><ellipse cx="33" cy="25" rx="13" ry="12" fill="#eda9a0" opacity=".8"/>`, top: '#7d99a6', topD: '#5f7c8a' })}${tear(277, 98, .5, -14)}
    ${R(160, 150, 160, 80, '#a87a58')}${R(160, 150, 160, 5, '#c49472')}${L('M194 62l-8 -5M191 74h-9M286 62l8 -5M289 74h9', RED, 3)}${R(158, 0, 4, 230, WHITE)}
    ${tag(80, 184, 'なまあくび', undefined, undefined, 14)}${T(80, 214, 'ちいさい あくび', 13)}${tag(240, 184, 'あくびを かみころす', undefined, undefined, 13)}${T(240, 214, 'くちを とじて がまん', 13, WHITE)}`);

  {
    const pl = (i, a, b, c, art) => { const x = 8 + i * 77; return `${cd(x, 14, 73, 122, WHITE, 8)}<g transform="translate(${x + 4} 18)">${R(0, 0, 65, 68, c, 6)}${art}</g>${kj(x + 36.5, 107, a, 17)}${T(x + 36.5, 126, b, 12.5)}`; };
    add('yk-yawn', '320 250', 'えいごの yawn（ヨーン：あくび）は「くちを おおきく あける」と いう ふるい ねっこの ことば。おなじ なかまに gape（ぽかんと あける）、gap（すきま）、chasm（だいちの さけめ）が ある', `${bg(250, '#dcebee')}${R(0, 176, 320, 74, '#b08a5e')}${R(0, 174, 320, 7, '#8fb583')}
      ${L('M160 214C160 180 158 170 158 158C120 162 50 166 44 130M160 172C140 164 124 158 121 130M160 172C180 164 196 158 198 130M158 158C200 162 270 166 276 130', '#8a6449', 8)}${L('M160 214V160', '#8a6449', 14)}${L('M110 214C70 210 60 232 30 236M210 214C250 210 262 232 292 236M140 226C130 240 110 240 100 246M180 226C190 240 210 240 220 246', '#7a543a', 6)}
      ${pl(0, 'yawn', 'あくび', '#f7e0b8', head(32, 34, .42, { body: false, hair: 'c', eye: 'shut', mouth: YAWN }))}
      ${pl(1, 'gape', 'ぽかん', '#dfe9dc', head(32, 34, .42, { body: false, hair: 'k', style: 'bob', mouth: `<ellipse cy="31" rx="10" ry="12" fill="#8e3b30"/><path d="M-7 38Q0 32 7 38Q0 45 -7 38Z" fill="#e58f86"/>` }))}
      ${pl(2, 'gap', 'すきま', '#bfe0ee', `${P('M0 50H65V62Q65 68 59 68H6Q0 68 0 62Z', '#a9c79b')}${R(3, 14, 12, 46, '#c49a6c', 2)}${R(17, 14, 12, 46, '#b0835a', 2)}${R(42, 14, 12, 46, '#c49a6c', 2)}${R(56, 14, 7, 46, '#b0835a', 2)}${R(0, 24, 29, 4, '#8a6449')}${R(42, 24, 23, 4, '#8a6449')}${R(0, 46, 29, 4, '#8a6449')}${R(42, 46, 23, 4, '#8a6449')}`)}
      ${pl(3, 'chasm', 'さけめ', '#cfe6ee', `${P('M0 26H65V62Q65 68 59 68H6Q0 68 0 62Z', '#c49a6c')}${P('M0 24H22L26 28H0ZM65 24H46L42 28H65Z', '#8fb583')}${P('M22 24L28 36L24 48L31 58L30 68H40L38 58L44 46L40 36L46 24Z', '#5a4030')}${P('M22 24L28 36L24 48L31 58L30 68H25L26 60L19 48L23 37L17 28Z', '#a47a4e')}`)}
      ${R(76, 194, 168, 36, '#7a543a', 16)}${R(76, 192, 168, 34, '#f0cf73', 16)}${kj(160, 214, 'くちを おおきく あける', 14)}${tag(160, 158, 'みんな ひらく')}`);
  }

  add('yk-latin', '320 246', 'がくしゃの ことばでは あくびを oscitation（オシテーション）とも いう。ラテンごの os（くち）と citare（うごかす）を あわせた oscitare（あくびを する）から', `${bg(246, '#ead9b8')}${[[6, 0], [298, 0]].map(([x]) => R(x, 0, 16, 156, '#f8efdc') + R(x + 11, 0, 5, 156, '#d6c391') + R(x - 4, 0, 24, 8, WHITE)).join('')}${R(0, 156, 320, 90, '#a87a58')}${R(0, 154, 320, 5, '#c49472')}
    ${cd(30, 14, 82, 88, '#dcebee')}<g transform="translate(71 40)">${P('M-24 0C-14 -13 -6 -13 0 -9C6 -13 14 -13 24 0C14 17 -14 17 -24 0Z', RED)}${P('M-17 0Q0 -7 17 0Q0 11 -17 0Z', '#8e3b30')}${P('M-12 -2Q0 -7 12 -2L10 1H-10Z', WHITE)}</g>${kj(71, 78, 'os', 18)}${T(71, 95, 'くち', 13)}
    ${kj(126, 66, '＋', 20, RED)}
    ${cd(140, 14, 82, 88, '#dfe9dc')}<g transform="translate(181 38)">${P('M-18 -3C-10 -13 -4 -12 0 -9C4 -12 10 -13 18 -3Q0 -7 -18 -3ZM-18 5Q0 9 18 5C10 19 -10 19 -18 5Z', RED)}</g>${arrow(212, 21, 0, 9, OR, 5)}${arrow(212, 54, 180, 9, OR, 5)}${kj(181, 78, 'citare', 18)}${T(181, 95, 'うごかす', 13)}
    ${side(256, 122, .56, { hair: 'w', eye: 'shut', rot: -6, flip: true, mouth: YS, top: '#8f83bd', topD: '#7a6ca8' })}${R(0, 176, 320, 70, '#a87a58')}${R(0, 172, 320, 5, '#c49472')}
    ${arrow(126, 132, 180, 16, RED, 9)}${cd(28, 138, 196, 30, WHITE)}${T(126, 158, 'oscitare（あくびを する）', 14, '', 'middle', 700)}
    ${arrow(126, 194, 180, 12, WHITE, 8)}${cd(28, 200, 264, 32, '#f0cf73')}${T(160, 221, 'oscitation（オシテーション）', 16, '', 'middle', 700)}`);

  add('yk-look-radical', '320 236', 'かんじの じてんや きょうかしょで、みぎに「欠」が つく じを さがす。どの じが くちを あける うごきと つながって いるか、よそう してから しらべる', `${bg(236, '#dfe9dc')}${R(0, 74, 320, 162, '#d8b283')}${R(0, 72, 320, 5, '#e8caa0')}${L('M0 130H320M0 190H320', '#c69e6c', 2)}
    ${P('M10 80L206 72L214 200L8 200Z', '#2a2924', ' opacity=".15"')}${P('M10 72Q60 58 108 70Q158 58 208 72V192Q158 178 108 194Q60 178 10 192Z', RED)}${P('M16 66Q64 54 108 68V186Q64 172 16 182Z', WHITE)}${P('M202 66Q154 54 108 68V186Q154 172 202 182Z', '#f3ecdc')}
    ${R(63, 78, 30, 56, '#f7c98f', 5)}${kj(62, 125, '歌', 52)}${R(155, 78, 30, 56, '#f7c98f', 5)}${kj(154, 125, '歓', 52)}${L('M30 146h62M30 158h48M124 146h62M124 158h48', '#cfc6b2', 4)}
    ${side(278, 58, .54, { hair: 'c', eye: 'down', flip: true, mouth: 'o', top: '#e5b844', topD: '#c99a35' })}
    ${L('M262 178L296 210', '#7a543a', 13)}${L('M261 176L294 207', '#a4724d', 7)}<circle cx="234" cy="148" r="41" fill="#4f5d65"/><circle cx="234" cy="148" r="35" fill="#f7fbfb"/>${P('M206 138A30 30 0 0 1 226 119', 'none', ' stroke="#cfe3ea" stroke-width="5" stroke-linecap="round"')}${kj(234, 167, '欠', 50, RED)}${P('M282 220C276 210 280 198 290 196L302 192C312 196 318 208 314 222Z', SK[0])}${L('M288 200l10 8M294 196l10 8', SK[1], 2.4)}${P('M280 214L320 200V236H288Z', '#c99a35')}
    ${tag(114, 28, 'くちの うごき？ よそう して しらべる', undefined, undefined, 11.5)}${tag(144, 214, 'みぎに「欠」が ある じを さがそう', undefined, undefined, 13)}`);

  add('yk-look', '320 228', '「欠席」の「欠」と「欠伸（あくび）」の「欠」は おなじ かたち。もとは べつの じだった ことを おもいだす', `${half(0, 0, '#f3e6d6', 160, 228)}${half(160, 0, '#dcebee', 160, 228)}${R(0, 158, 320, 70, '#d8bd97')}${R(0, 154, 320, 5, WHITE)}
    ${[[18, '席', 0], [186, '伸', 1]].map(([x, k]) => `${cd(x, 14, 116, 66)}${R(x + 6, 20, 51, 54, '#f7c98f', 6)}${kj(x + 32, 64, '欠', 46, RED)}${kj(x + 84, 64, k, 46)}`).join('')}${kj(160, 54, '＝？', 17)}
    ${shadow(76, 174, 48, 5)}${L('M64 118V170M98 118V170', '#8a6449', 4)}${R(58, 92, 46, 24, '#c9a27c', 4)}${R(58, 136, 46, 6, '#b0835a', 2)}${L('M36 136V174M84 136V174', '#7d99a6', 4)}${P('M26 126H92L98 134H22Z', '#dcbb93')}${R(22, 134, 76, 7, '#b0835a', 2)}
    ${head(214, 124, .43, { hair: 'k', eye: 'shut', mouth: YAWN, top: '#5f9f7f', topD: '#4a8467' })}${puff(238, 132, .55, -8)}${R(170, 176, 90, 4, '#d8bd97')}${shadow(214, 188, 44, 5)}${L('M186 168V186M242 168V186', '#7d99a6', 4)}${P('M182 154H246L254 162H174Z', '#dcbb93')}${R(174, 162, 80, 7, '#b0835a', 2)}
    ${tag(137, 104, 'かける', undefined, undefined, 13)}${tag(284, 104, 'あくび', undefined, undefined, 13)}${tag(160, 208, 'かたちは おなじ、もとは べつ', undefined, undefined, 14)}`);

  // ---------- くしゃみ ----------
  const SNZ = `<path d="M44 16C32 13 20 18 19 28C19 39 29 45 36 42C42 37 46 27 44 16Z" fill="#8e3b30"/><path d="M22 36C26 30 33 31 38 38C33 44 26 43 22 36Z" fill="#e58f86"/>`;
  const FL = `<path d="M30 27H41" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  const rays = (x, y, s = 1, r = 0, c = OR) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${L('M4 -5L38 -18M6 0H46M4 5L38 18', c, 5)}</g>`;
  const wet = l => L(l.map(([x, y]) => `M${x} ${y}h.1`).join(''), '#8cc3dd', 7);
  const pollen = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e5b844"/><circle cx="${f1(x - r * .3)}" cy="${f1(y - r * .3)}" r="${f1(r * .5)}" fill="#f3d678"/>${L([...Array(8)].map((_, i) => { const a = i * Math.PI / 4; return `M${f1(x + r * Math.cos(a))} ${f1(y + r * Math.sin(a))}L${f1(x + r * 1.3 * Math.cos(a))} ${f1(y + r * 1.3 * Math.sin(a))}`; }).join(''), '#c99a35', f1(r * .24))}`;
  // ねんまくの ひょうめん：さいぼう・せんもう・はなみず。y は さいぼうの うえの はし
  const lining = (y, h, x0 = 0, k = 1) => { const w = 32 * k, n = Math.ceil((320 - x0) / w), g = 12 * k; return `${R(x0, y, 320 - x0, h, '#eeb3ad')}${[...Array(n)].map((_, i) => R(f1(x0 + i * w + 1.5), y, w - 3, h - 4, i % 2 ? '#f5c9c2' : '#f2beb6', 5) + `<ellipse cx="${f1(x0 + i * w + w / 2)}" cy="${f1(y + h * .55)}" rx="${7 * k}" ry="${5 * k}" fill="#d98f8b"/>`).join('')}${L([...Array(Math.floor((320 - x0) / g))].map((_, i) => `M${f1(x0 + 6 + i * g)} ${y}q${-1 * k} ${-10 * k} ${-7 * k} ${-18 * k}`).join(''), '#b9776c', 3 * k)}`; };

  add('snzb-warm', '320 236', 'はなの うちがわは ちが たくさん とおった ねんまくで、つめたい くうきを すばやく あたため、しめらせて から のどや はいへ おくる', `${bg(236, '#cfe0ec')}${P('M190 236V170Q250 150 320 164V236Z', WHITE)}<path d="M240 34h.1M292 66h.1M270 18h.1M306 24h.1M262 142h.1M300 136h.1M226 14h.1" stroke="${WHITE}" stroke-width="7" stroke-linecap="round"/>
    ${cut(92, 116, 1.5, { hair: 'c', cav: '#f7c4b4', extra: `${L('M56 -8C36 -23 2 -21 -16 -6C-29 7 -34 26 -35 60', '#e59a8e', 14)}${L('M56 -8C46 -16 40 -13 32 -19S18 -15 8 -18S-8 -8 -16 -7S-20 4 -28 8S-28 20 -34 26S-32 40 -36 46M32 -19l-6 -4M8 -18l3 5M-16 -7l-7 -1M-28 8l6 3M-34 26l-5 -4', '#c9634e', 2.6)}${L('M-4 24C14 25 38 24 58 25M46 2q-8 -4 -16 -3M48 9q-12 -5 -24 -2', '#c9634e', 2.6)}${L('M124 26C104 26 94 20 80 17', '#6a98bd', 6)}${L('M66 14C52 17 42 17 32 17', '#b9a7a0', 6)}${cur('M20 17C-4 17 -21 26 -21 58', -21, 64, 180, OR, 6)}<path d="M78 17L90 13L87 25Z" fill="#6a98bd" stroke="#6a98bd" stroke-width="2" stroke-linejoin="round"/>` })}
    ${tag(262, 108, 'つめたい くうき', 258, 151)}${tag(32, 152, 'のどへ', 56, 196, 13)}
    ${R(0, 204, 320, 32, '#e0a98c')}${T(160, 225, 'ちの ながれで ぽかぽか・しっとり', 14, '', 'middle', 700)}`);

  {
    const bit = (x, y, s = 1, r = 0) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M-7 -3L-1 -8L6 -5L8 3L1 8L-7 4Z" fill="#7d6f60"/><path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M-7 -3L-1 -8L6 -5L-1 1Z" fill="#a3937f"/>`;
    add('snzb-cilia', '320 216', 'ねんまくの ひょうめんには みじかい け（せんもう）が びっしり はえて いて、その うえの ねばねばの はなみずに ごみが つかまる。けが うごいて、はなみずを のどの ほうへ はこぶ', `${bg(216, '#fbe6dc')}${P('M0 0H320V22Q240 40 160 24T0 26Z', '#f2beb6')}
      ${P('M0 88Q40 80 80 87T160 86T240 87T320 84V118H0Z', '#a9d3e6')}${P('M0 88Q40 80 80 87T160 86T240 87T320 84V90Q280 86 240 93T160 92T80 93T0 94Z', '#d5ecf4')}${lining(136, 56)}
      ${bit(76, 97, 1.2)}${bit(138, 100, 1, 60)}${bit(212, 97, 1.4, 20)}${bit(276, 101, 1, 110)}${bit(248, 60, 1, 30)}${L('M249 72v8', '#a3937f', 2.4, ' stroke-dasharray="3 5"')}
      ${arrow(36, 60, -90, 40, OR, 10)}${tag(156, 60, 'のどの ほうへ はこぶ', undefined, undefined, 13)}
      ${R(0, 184, 320, 32, '#d98f8b')}${tag(76, 200, 'はなみずに ごみ', 76, 98)}${tag(228, 200, 'せんもう（みじかい け）', 233, 127)}`);
    add('snzb-backup', '320 250', 'せんもうは はなみずを ゆっくり はこぶ。じゃまものが おおくて まにあわない ときは、くしゃみで いっきに そとへ ふきとばす', `${bg(250, '#fbe6dc')}${P('M0 58Q40 52 80 57T160 56T240 57T320 55V78H0Z', '#a9d3e6')}${P('M0 58Q40 52 80 57T160 56T240 57T320 55V60Q280 57 240 62T160 61T80 62T0 63Z', '#d5ecf4')}${lining(90, 24, 0, .8)}${bit(188, 66, .9)}${bit(238, 67, .8, 50)}
      ${L('M160 67H106', '#c97f3e', 5)}${P('M94 67L108 59V75Z', '#c97f3e')}${tag(160, 24, 'ふだん：せんもうが ゆっくり', undefined, undefined, 13)}
      ${R(0, 114, 320, 136, '#f0c99c')}${P('M92 184L320 116V250Z', '#f9e4c4')}${P('M92 184L320 146V224Z', WHITE)}${R(0, 112, 320, 4, WHITE)}
      ${side(54, 184, .66, { hair: 'c', eye: 'tight', rot: 8, mouth: SNZ, top: '#e5b844', topD: '#c99a35' })}${rays(98, 194, 1.1)}
      ${[[156, 172, 1, 0], [172, 200, .8, 40], [194, 180, 1.1, 80], [214, 210, .9, 20], [230, 170, .8, 0], [252, 192, 1.2, 50], [280, 172, .9, 90], [284, 212, 1, 10], [304, 192, .9, 30]].map(a => bit(...a)).join('')}${wet([[164, 188], [184, 212], [208, 194], [238, 208], [262, 176], [270, 206], [302, 176], [300, 218]])}
      ${tag(196, 136, 'まにあわない：くしゃみ', undefined, undefined, 13)}`);
  }

  add('snzb-smell', '320 236', 'はなの なかの うえの ほうに、においの センサー「きゅうねんまく」が ある', `${bg(236, '#dfe9dc')}${R(0, 200, 320, 36, '#d8bd97')}${R(0, 197, 320, 5, WHITE)}${cut(102, 102, 1.02, { hair: 'k', extra: `${L('M4 -6C18 -13 36 -11 48 -1', '#b88a26', 10)}${L('M4 -7C18 -14 36 -12 48 -2', '#f0c94f', 7)}${L('M10 -4v6M20 -7v6M30 -6v6M40 -2v5', '#f0c94f', 3)}` })}
    ${shadow(262, 212, 34, 6)}${L('M262 168C262 150 262 140 260 124M262 170C252 156 248 152 240 150M262 170C272 156 278 150 288 146', '#5f9f7f', 5)}${P('M262 160q-16 -2 -18 -12q14 0 18 12M262 158q16 -4 18 -16q-14 2 -18 16', '#5f9f7f')}
    ${[[260, 116, 1], [236, 144, .75], [290, 140, .8]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map(a => `<ellipse transform="rotate(${a})" cy="-10" rx="8" ry="10" fill="${a % 144 ? '#a99bd4' : '#8f83bd'}"/>`).join('')}<circle r="6" fill="#f0cf73"/></g>`).join('')}
    ${P('M242 166H282L276 212H248Z', RED)}${P('M268 166H282L276 212H264Z', '#a34a38')}${R(239, 162, 46, 9, '#dd806c', 3)}
    ${L('M238 104C224 96 220 116 206 110S190 124 184 122M242 90C226 78 220 98 208 92S194 108 186 112M222 134C212 126 206 138 198 132', '#8f83bd', 3.4)}
    ${tag(236, 24, 'はなの なかの うえの ほう')}${tag(244, 50, 'においの センサー', 136, 90, 13)}`);

  add('snzb-vs-cough', '320 270', 'くしゃみと せきの ちがい。くしゃみは はなの ねんまくから はじまり、さんさしんけいが しらせて、はなから いきが でる。せきは のどや きかんから はじまり、めいそうしんけいが しらせて、くちから いきが でる', `${half(0, 0, '#dcebee')}${half(160, 0, '#f3e0c8')}
    ${cut(62, 108, .56, { hair: 'c', extra: `<ellipse cx="24" cy="3" rx="36" ry="17" fill="#f0c94f" opacity=".75"/>${L('M52 6C40 -4 20 -4 6 2M56 13C42 5 20 6 4 12', '#d98f8b', 3.5)}`, eye: `<path d="M40 -33L52 -26L40 -20" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` })}
    ${cut(222, 108, .56, { hair: 'k', extra: `<ellipse cx="-10" cy="100" rx="15" ry="30" fill="#f0c94f" opacity=".75"/>`, eye: `<path d="M39 -24Q47 -34 54 -24" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>` })}
    ${rays(108, 121, .9, 4)}${rays(263, 131, .95, 4)}
    ${R(0, 178, 160, 92, '#b9d6df')}${R(160, 178, 160, 92, '#e6c59a')}${R(158, 0, 4, 270, WHITE)}
    ${tag(80, 22, 'くしゃみ', undefined, undefined, 15)}${tag(240, 22, 'せき', undefined, undefined, 15)}
    ${T(80, 202, 'はじまり：はな', 14, '', 'middle', 700)}${T(240, 202, 'はじまり：のど・きかん', 13, '', 'middle', 700)}${T(80, 228, 'さんさしんけい', 14)}${T(240, 228, 'めいそうしんけい', 14)}${T(80, 254, 'でぐち：はな', 14, '', 'middle', 700)}${T(240, 254, 'でぐち：くち', 14, '', 'middle', 700)}`);

  add('snzb-nose-exit', '320 256', 'くしゃみでは、ためる ときに のどちんこが さがって はなの おくへの みちを いちど ふさぐ。こえの とびらが ひらくと、くうきが はなから いっきに でる', `${half(160, 0, '#f3e0c8')}
    ${cut(220, 118, .72, { hair: 'c', eye: `<path d="M40 -33L52 -26L40 -20" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, extra: `${L('M4 27C-4 28 -7 34 -6 42', '#b9503f', 10)}${L('M4 26C-4 27 -7 33 -6 41', '#dd806c', 5)}${L('M-15 82l-3 -6M-1 86l3 -6', '#b9503f', 6)}${L('M-8 132V90C-9 72 -21 62 -21 42C-21 20 -2 10 24 14C44 17 58 17 72 18', OR, 6)}` })}
    ${half(0, 0, '#dcebee')}
    ${cut(64, 118, .72, { hair: 'c', eye: `<path d="M40 -26Q47 -34 54 -26" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`, extra: `${L('M4 27C-8 27 -18 34 -25 46', '#b9503f', 10)}${L('M4 26C-8 26 -18 33 -24 44', '#dd806c', 5)}${L('M-14 86H-3', '#b9503f', 7)}${L('M-8 98h.1M-11 108h.1M-5 112h.1M-9 120h.1M-6 128h.1', '#6a98bd', 6)}` })}
    ${rays(276, 131, .85, 6)}
    ${R(0, 208, 160, 48, '#b9d6df')}${R(160, 208, 160, 48, '#e6c59a')}${R(158, 0, 4, 256, WHITE)}
    ${tag(80, 22, 'ためる', undefined, undefined, 15)}${tag(240, 22, 'ドカン', undefined, undefined, 15)}${tag(110, 194, 'こえの とびら', 58, 180, 11.5)}
    ${T(80, 237, 'のどちんこで ふさぐ', 14, '', 'middle', 700)}${T(240, 237, 'はなから いっきに', 14, '', 'middle', 700)}`);

  {
    const cedar = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${R(-4, -22, 8, 24, '#8a6449')}${P('M0 -100C6 -84 12 -66 17 -44Q22 -30 18 -20Q0 -10 -18 -20Q-22 -30 -17 -44C-12 -66 -6 -84 0 -100Z', '#6f9f6a')}${P('M0 -100C6 -84 12 -66 17 -44Q22 -30 18 -20Q10 -15 2 -14C10 -40 8 -70 0 -100Z', '#557f55')}${L('M-9 -62l5 4M-13 -42l6 4M-12 -26l6 4M2 -50l5 3M4 -30l6 3', '#b9a04c', 3.4)}</g>`;
    add('snzb-pollen-order', '320 220', 'かふんが はなに はいると、すぐに くしゃみと はなみず、すこし おくれて はなづまりが おこる', `${bg(220, '#dcebee')}${R(106, 0, 108, 146, '#f3dcbc')}${R(214, 0, 106, 146, '#dcd8ea')}${P('M0 112Q54 96 106 110V146H0Z', '#a9c79b')}${cedar(66, 112, .82)}${cedar(92, 118, .95)}
      ${side(36, 98, .44, { hair: 'c', top: '#e5b844', topD: '#c99a35', rot: -4 })}${pollen(66, 86, 4)}${pollen(72, 102, 5)}${pollen(44, 26, 5)}${pollen(20, 40, 4)}${pollen(68, 18, 4)}${pollen(38, 52, 3.5)}
      ${side(146, 98, .44, { hair: 'c', top: '#e5b844', topD: '#c99a35', rot: 10, eye: 'tight', mouth: SNZ })}${rays(175, 105, .7, 6)}${wet([[190, 84], [206, 92], [204, 122]])}${drop(171, 118, 4.5)}
      ${side(250, 98, .44, { hair: 'c', top: '#e5b844', topD: '#c99a35', eye: 'down', mouth: 'o', extra: `<ellipse cx="47" cy="8" rx="9" ry="8" fill="#dd7a68"/>` })}${L('M312 92C306 100 302 103 296 103', '#6a98bd', 5)}${X(286, 104, 9)}
      ${R(0, 146, 320, 74, '#e2cba0')}${L('M20 166H296', '#8a7a69', 5)}${P('M308 166L292 157V175Z', '#8a7a69')}<circle cx="53" cy="166" r="9" fill="#e5b844"/><circle cx="160" cy="166" r="9" fill="${RED}"/><circle cx="267" cy="166" r="9" fill="#4f7fa8"/>
      ${T(53, 196, 'かふん', 14, '', 'middle', 700)}${T(160, 194, 'くしゃみ', 14, '', 'middle', 700)}${T(160, 212, 'はなみず', 14, '', 'middle', 700)}${T(267, 196, 'はなづまり', 14, '', 'middle', 700)}${tag(160, 20, 'すぐ', undefined, undefined, 14)}${tag(267, 20, 'すこし あと', undefined, undefined, 14)}`);
  }

  {
    const his = l => l.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#e8763f"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="1.800" fill="#f8c3a0"/>`).join('');
    const nerve = (d, k) => L(d, '#b88a26', 7) + L(d, '#f0cf73', 4);
    add('snzb-histamine', '320 276', 'かふんしょうの ひとの はなでは、かふんに はんのうして からだの なかから ヒスタミンが でて、ねんまくの しんけいを しげきし、くしゃみが おこる。こうヒスタミンやくは、ヒスタミンが でても しょうじょうが でないように する', `${bg(276, '#dcebee')}${R(0, 86, 320, 92, '#f5c9c2')}${P('M0 86Q80 78 160 86T320 84V98Q240 92 160 98T0 98Z', '#eda6a4')}
      ${pollen(40, 34, 12)}${pollen(78, 20, 7)}${cur('M52 52L66 72', 70, 78, 145, '#8a7a69', 4.5)}
      ${nerve('M196 128C216 128 232 122 250 110S282 84 290 74M196 128l-12 -8M196 128l-12 9', 1)}
      <circle cx="84" cy="124" r="22" fill="#a698db"/>${P('M98 107A22 22 0 0 1 72 142.500C92 142 104 126 98 107Z', '#7f6fbd')}<circle cx="80" cy="124" r="8" fill="#6f5fae"/>${his([[70, 112], [92, 110], [96, 132], [70, 136], [116, 114], [122, 134], [138, 122], [156, 114], [160, 132]])}
      ${side(256, 54, .5, { hair: 'c', eye: 'tight', rot: 8, mouth: SNZ, body: false })}${rays(286, 63, .55, 6)}
      ${tag(150, 66, 'ヒスタミン', 139, 119)}${tag(78, 163, 'からだの さいぼう')}${tag(238, 156, 'しんけい', 224, 125)}${T(176, 32, 'くしゃみ！', 18, RED, 'middle', 700)}
      ${R(0, 178, 320, 98, '#a9c79b')}${R(0, 176, 320, 4, WHITE)}
      <g transform="translate(36 210) rotate(-28)">${R(-18, -8, 18, 16, RED, 8)}${R(-6, -8, 24, 16, WHITE, 8)}${R(-8, -8, 9, 16, RED)}${R(-14, -5, 26, 3, WHITE, 1.5)}</g>
      ${his([[82, 202], [96, 216], [110, 202], [124, 214], [80, 222]])}${P('M150 188Q162 188 168 184Q174 188 186 188C188 208 182 222 168 230C154 222 148 208 150 188Z', '#4f7fa8')}${P('M168 184Q174 188 186 188C188 208 182 222 168 230Z', '#3b6488')}${L('M160 206l6 7l11 -13', WHITE, 4)}
      ${nerve('M206 209C220 209 226 214 240 212M206 209l-9 -7M206 209l-9 7', 1)}${head(276, 212, .36, { hair: 'c', body: false })}
      ${T(160, 260, 'くすり：でても しょうじょうが でない', 14, '', 'middle', 700)}`);
  }

  add('snzb-bath', '320 236', 'おふろ あがりに からだが ひえると くしゃみが でて、その すぐ あとから みずのような はなみずが でる', `${half(0, 0, '#cfe6ee', 146, 236)}${L('M0 34H146M0 68H146M0 102H146M0 136H146M30 0V200M66 0V200M102 0V200M138 0V200', '#e9f4f8', 2)}${R(146, 0, 174, 236, '#f3e6d6')}${R(0, 196, 146, 40, '#a9bcc4')}${R(146, 192, 174, 44, '#d8bd97')}
    ${R(140, 0, 10, 200, '#c9a27c')}${R(268, 22, 42, 50, WHITE, 2)}${R(272, 26, 34, 42, '#46517c')}<path d="M280 36h.1M296 42h.1M286 54h.1M300 60h.1M278 62h.1" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/>
    ${P('M8 130H128L122 192Q120 200 110 200H26Q16 200 14 192Z', WHITE)}${P('M100 130H128L122 192Q120 200 110 200H88Q102 170 100 130Z', '#d9e3e6')}${R(2, 122, 132, 12, WHITE, 6)}${P('M14 122Q30 115 46 121T78 120T110 121T124 122Z', '#8cc3dd')}
    ${L('M38 108q8 -10 0 -20t0 -20M66 104q8 -10 0 -20t0 -20M94 108q8 -10 0 -20t0 -20', WHITE, 5)}
    ${arrow(172, 142, 90, 16, OR, 8)}
    ${side(222, 110, .74, { hair: 'c', eye: 'tight', rot: 8, mouth: SNZ, top: '#8db4d2', topD: '#6a98bd' })}${L('M200 188V166Q203 155 214 153H228Q240 155 243 166V188', '#d9b550', 15)}${L('M199 186V166Q202 154 213 152H227Q238 154 241 166V186', '#f0cf73', 12)}${L('M195 180h9M237 180h9', WHITE, 2.6)}
    ${rays(273, 122, .85, 6)}${drop(262, 131, 5.5)}${L('M178 108q-6 -5 0 -10t0 -10M286 104q6 -5 0 -10t0 -10', '#6a98bd', 3)}
    ${tag(72, 28, 'おふろ あがり', undefined, undefined, 13)}${tag(208, 28, 'ひえて くしゃみ', undefined, undefined, 13)}${tag(242, 214, 'すぐ あとに はなみず', 263, 135)}`);

  add('snzb-look', '320 246', 'みてみよう：くしゃみは はなから、せきは くちから。かぞくの くしゃみと せきで、いきが どこから でるか くらべる。はなに ゆびや ものを いれない', `${half(0, 0, '#dfe9dc')}${half(160, 0, '#f3e6d6')}${R(98, 40, 44, 34, WHITE, 2)}${R(102, 44, 36, 26, '#a9cfe0')}${plant(296, 190)}${R(0, 188, 320, 58, '#d8bd97')}${R(0, 185, 320, 5, WHITE)}
    ${side(60, 112, .76, { hair: 'k', eye: 'tight', rot: 6, mouth: FL, top: '#7d99a6', topD: '#5f7c8a' })}${side(220, 112, .76, { hair: 'c', style: 'long', eye: 'shut', rot: 6, mouth: SNZ, top: RED, topD: '#a34a38' })}
    ${rays(114, 122, .75, 8)}${rays(260, 142, .85, 10)}<circle cx="99" cy="122" r="14" fill="none" stroke="#4f7fa8" stroke-width="3" stroke-dasharray="5 4"/><circle cx="244" cy="137" r="17" fill="none" stroke="#4f7fa8" stroke-width="3" stroke-dasharray="5 4"/>${R(158, 0, 4, 206, WHITE)}
    ${R(0, 197, 320, 49, '#d8bd97')}${tag(76, 22, 'くしゃみ', undefined, undefined, 15)}${tag(240, 22, 'せき', undefined, undefined, 15)}${tag(126, 166, 'はな？', 104, 135, 13)}${tag(286, 176, 'くち？', 252, 152, 13)}
    ${X(48, 222, 11)}${T(182, 227, 'はなに ゆびや ものを いれない', 14, '', 'middle', 700)}`);

  add('sn-trigeminal', '320 240', 'はなの なかの かべ（ねんまく）には、かおの かんじを つたえる しんけい（さんさしんけい）の さきが ある。ほこりなどに きづくと、のうへ しらせる', `${bg(240, '#dcebee')}${P('M0 206H320V240H0Z', '#c9b27c')}${P('M190 0H320V206H190Z', '#e6f1f0')}
    ${cut(100, 106, .98, { hair: 'c', extra: `<ellipse cx="-30" cy="-46" rx="46" ry="36" fill="#fbe3cb"/>${brain(-30, -44, 1.6)}${['#b88a26', '#f0c94f'].map((c, i) => L('M58 5C46 -8 28 -12 8 -8C-4 -6 -14 -8 -20 -14M46 8C34 0 22 0 8 -7M22 12C16 4 10 0 2 -6', c, i ? 4 : 7)).join('')}<path d="M-28 -22L-12 -17L-22 -6Z" fill="#f0c94f" stroke="#b88a26" stroke-width="2" stroke-linejoin="round"/>${L('M58 5h.1M46 8h.1M22 12h.1', '#c9634e', 7)}` })}
    ${dust([[182, 120], [194, 132], [202, 116], [214, 126], [190, 108], [222, 112], [152, 121], [138, 119]])}${pollen(208, 140, 4)}${pollen(230, 128, 4)}${cur('M246 146C226 154 204 146 190 136', 184, 132, -54, '#6a98bd', 5)}
    ${tag(242, 26, 'はなの なかの みはりやく', undefined, undefined, 11.5)}${tag(242, 50, '（さんさしんけい）', 156, 110)}${tag(242, 172, 'ほこりや かふんに きづく', undefined, undefined, 11.5)}${tag(160, 222, 'しらせは のうへ', undefined, undefined, 14)}`);
})();
