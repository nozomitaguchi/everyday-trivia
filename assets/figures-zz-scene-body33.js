// 場面の図：はなみずの いろ（cm）・さむさと かぜ（ct）・こどもの はと おとなの は（bt）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  // 顔と はなの 断面は figures-zz-duet-body-all-09.js と おなじ 絵に そろえる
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
  const CAV = 'M74 19C65 17 61 5 50 -3C34 -15 4 -15 -12 -1C-24 11 -29 28 -29 46V80H-13C-14 66 -15 58 -11 52C-16 44 -14 34 -4 27C2 23 10 21.500 20 21.500H60C66 22.500 71 22 74 19Z';
  const cut = (x, y, s, o = {}) => {
    const { hair = 'b', cav = '#f4cdc9', line = '#d98f8b', eye = `<ellipse cx="47" cy="-27" rx="4.500" ry="6" fill="${INK}"/><circle cx="48.500" cy="-29.500" r="1.700" fill="${WHITE}"/>`, mouth = '', jaw = '', tongue = 'M57 41C48 31 20 29 5 35C-5 41 -11 53 -11 66C0 75 30 73 48 64C57 58 61 49 57 41Z', tube = true, extra = '', under = '', rot = 0, skin = SK } = o, [h, hl] = HAIR[hair];
    return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot})"><path d="M-72 134C-66 100 -58 70 -66 40C-94 22 -102 -12 -92 -44C-82 -84 -44 -100 -4 -98C38 -96 62 -72 64 -40C64 -30 62 -23 66 -14L83 9C86 16 82 21 74 21L68 23C67 27 73 29 74 33C75 37 70 39 66 40C72 42 73 47 70 51C66 55 66 58 68 64C70 76 62 84 48 84C34 84 26 84 21 88C16 94 17 110 20 134Z" fill="${skin[0]}"/><path d="M-72 134C-66 100 -58 70 -66 40C-60 56 -40 60 -44 134ZM48 84C34 84 26 84 21 88C16 94 17 110 20 134H12C8 110 8 92 14 84C24 78 48 80 60 78Q56 84 48 84Z" fill="${skin[1]}" opacity=".7"/>${under}<path d="${CAV}" fill="${cav}" stroke="${line}" stroke-width="2.500" stroke-linejoin="round"/><path d="M52 6C40 -4 20 -4 6 2M56 13C42 5 20 6 4 12" stroke="${line}" stroke-width="3.500" fill="none" stroke-linecap="round"/>${tube ? `<path d="M-13 80C-10 84 -4 82 -2 86V134H-15V88Q-17 82 -13 80Z" fill="#cfe5ee" stroke="#8fb3c4" stroke-width="2"/><path d="M-29 78H-17V134H-29Z" fill="#e8b0a6" stroke="${line}" stroke-width="2"/><path d="M-28 76H-14V84H-28Z" fill="${cav}"/>` : ''}<path d="M62 30C50 25 20 26 4 30C-4 34 -10 42 -10 52C-6 60 40 62 60 48Z" fill="#a85f58"/><path d="${tongue}" fill="#dc857a"/><path d="M8 40C22 34 42 35 52 42" stroke="#eba99f" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M57 25h7l-1 8h-5zM57 49h7l-1 -7h-5z" fill="${WHITE}"/>${jaw}${mouth}${eye}<circle cx="34" cy="-20" r="0" fill="none"/><path d="M64 -40C62 -72 38 -96 -4 -98C-44 -100 -82 -84 -92 -44C-102 -12 -94 22 -66 40C-54 42 -46 34 -46 24C-46 6 -44 -10 -36 -18C-24 -22 -8 -30 0 -44C16 -52 46 -56 64 -40Z" fill="${h}"/><path d="M-72 -46C-64 -68 -42 -82 -14 -84" stroke="${hl}" stroke-width="8" fill="none" stroke-linecap="round"/>${extra}</g>`;
  };
  const tag2 = (cx, cy, a, b, pts = [], size = 12) => { const w = Math.max(a.length, b.length) * size + 16; return `<g class="lb">${pts.map(([x, y]) => `<path d="M${cx} ${cy}L${x} ${y}" stroke="${INK}" stroke-width="1.3"/><circle cx="${x}" cy="${y}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`).join('')}<rect x="${f1(cx - w / 2)}" y="${cy - 19}" width="${w}" height="38" rx="13" fill="${WHITE}"/>${T(cx, cy - 3, a, size)}${T(cx, cy + 13, b, size)}</g>`; };
  const goo = (x, y, s, a, b) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -14C7 -4 10 1 10 6A10 10 0 0 1 -10 6C-10 1 -7 -4 0 -14Z" fill="${a}"/><path d="M0 -14C7 -4 10 1 10 6A10 10 0 0 1 -5 14.500C4 12 6 0 0 -14Z" fill="${b}"/><ellipse cx="-4" cy="4" rx="2.200" ry="4" fill="${WHITE}"/></g>`;
  const tissue = (x, y, blob) => `<g transform="translate(${x} ${y})"><path d="M-40 16C-46 6 -38 -2 -36 -12C-26 -10 -22 -22 -10 -20C0 -28 10 -18 20 -21C24 -12 38 -12 38 -2C46 6 40 14 36 20C22 18 14 26 0 22C-14 27 -28 18 -40 16Z" fill="${WHITE}"/><path d="M38 -2C46 6 40 14 36 20C22 18 14 26 0 22C-14 27 -28 18 -40 16C-20 14 20 20 38 -2ZM-10 -20C-8 -12 -14 -8 -18 -6M20 -21C16 -12 22 -8 26 -8" fill="#e4e0d6"/>${blob}</g>`;
  const wet = (a, b) => `<path d="M-17 4C-18 -6 -6 -10 2 -9C12 -10 20 -3 17 5C14 13 2 12 -4 13C-12 14 -17 11 -17 4Z" fill="${a}"/><path d="M17 5C14 13 2 12 -4 13C-12 14 -17 11 -17 4C-6 10 10 8 17 5Z" fill="${b}"/><path d="M-10 -2Q-5 -6 1 -5" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const g = (x, y, s, b, r = 0) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})">${b}</g>`;
  const B = (x, y, s, z = 13, c = '', a = 'middle') => T(x, y, s, z, c, a, 700);
  const t0 = (x, y, s, z = 12.5) => tag(x, y, s, null, null, z);
  const MU = [['#c4e4f0', '#94c8de'], ['#f6e59a', '#e3c65c'], ['#b9cf83', '#92ad58']];
  const RED = { hair: 'b', top: '#c9634e', topD: '#a34a38', mouth: 'wave', blush: '#e5877c' };
  const vir = (x, y, r) => g(x, y, f1(r / 10) , '<path d="M0 -14V14M-14 0H14M-10 -10L10 10M-10 10L10 -10" stroke="#6f629f" stroke-width="2.600"/><path d="M0 -15h.1M0 15h.1M-15 0h.1M15 0h.1M-10.500 -10.500h.1M10.500 10.500h.1M-10.500 10.500h.1M10.500 -10.500h.1" stroke="#8f83bf" stroke-width="6" stroke-linecap="round"/><circle r="10" fill="#8f83bf"/><path d="M4 -9A10 10 0 0 1 -5 8.700A12 12 0 0 0 4 -9Z" fill="#6f629f"/><circle cx="-4" cy="-4" r="2" fill="#cfc7ea"/>');
  const flake = (x, y, s, c = WHITE) => g(x, y, s, `<path d="M0 -8V8M-7 -4L7 4M-7 4L7 -4" stroke="${c}" stroke-width="2.600" stroke-linecap="round"/>`);
  const ng = (x, y, r = 12) => g(x, y, r / 12, `<circle r="13.500" fill="${WHITE}"/><circle r="12" fill="#c9634e"/><path d="M-5 -5L5 5M5 -5L-5 5" stroke="#fff" stroke-width="3.200" stroke-linecap="round"/>`);
  const shield = (x, y, s, c = '#5f9f7f', d = '#477d63') => g(x, y, s, `<path d="M0 -17L15 -11V-2C15 9 8 16 0 20C-8 16 -15 9 -15 -2V-11Z" fill="${c}"/><path d="M0 -17L15 -11V-2C15 9 8 16 0 20Z" fill="${d}"/><path d="M-9 -7V0" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity=".7"/>`);
  const window_ = (x, y, w, h, c) => `<rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" rx="2" fill="${WHITE}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><path d="M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}" stroke="${WHITE}" stroke-width="3"/>`;
  // つめたい みずの おけに いれた あし。(x, y) は おけの そこの まんなか
  const basin = (x, y, s, cold) => g(x, y, s, `<ellipse cx="0" cy="1" rx="46" ry="6" fill="#2a2924" opacity=".14"/>${cold ? '' : ''}<path d="M-13 -78H9V-20C10 -14 28 -13 30 -4H-13Z" fill="#f3cfae"/><path d="M-13 -78H-4V-4H-13Z" fill="#e6b58e"/><path d="M-17 -86H13V-62H-17Z" fill="#4f6f8c"/><path d="M-17 -86H-6V-62H-17Z" fill="#3f5a73"/>${cold ? `<path d="M-46 -36H46L38 0H-38Z" fill="#7fb7d2" opacity=".72"/><ellipse cy="-36" rx="46" ry="6" fill="#cfeaf4" opacity=".85"/><path d="M-13 -44H9V-34H-13Z" fill="#f3cfae"/><path d="M-13 -44H-4V-34H-13Z" fill="#e6b58e"/><path d="M-37 -42l11 -3l3 9l-11 3ZM20 -41l10 -2l3 8l-10 3Z" fill="#f4fbfd"/><path d="M-34 -34l11 -2v3l-10 3ZM23 -33l10 -3v3l-9 3Z" fill="#a9d3e4"/><path d="M-49 -37H-43L-36 0H-39ZM43 -37H49L39 0H36Z" fill="#e5b844"/><path d="M-39 -4H39L38 1H-38Z" fill="#c99a35"/>` : `<path d="M-20 -8H32Q38 -8 38 1H-20Z" fill="#c9634e"/><path d="M-20 -4H38V1H-20Z" fill="#a34a38"/><path d="M4 -20Q28 -20 33 -7H2Z" fill="#d98472"/>`}`);
  // みずぎで さむい ひと
  const swim = (x, y, s) => g(x, y, s, `${person(0, 0, 1, { bottom: '#f3cfae', top: '#4f7fa8', mouth: 'M-3 -26.800l1.500 -1.200l1.500 1.200l1.500 -1.200l1.500 1.200', arm: '<path d="M-6 -21.500L-9 -15L-3 -15.500M6 -21.500L9 -15L3 -16" stroke="#f3cfae" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/>' })}<path d="M-7 -13.500H7L6 -7.500H1L0 -9L-1 -7.500H-6Z" fill="#4f7fa8"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="#e6b58e" stroke-width="3.400" stroke-linecap="round"/><path d="M-9 -15L-1 -15.500M9 -15L1 -17" stroke="#e6b58e" stroke-width="3.200" stroke-linecap="round"/>`);
  const goggle = '';

  // ---------- こうきんやくは きかない ----------
  const capsule = (x, y, s, r) => g(x, y, s, `<rect x="-20" y="-9" width="40" height="18" rx="9" fill="${WHITE}"/><path d="M0 -9H-11A9 9 0 0 0 -11 9H0Z" fill="#e09d62"/><path d="M-20 0A9 9 0 0 0 -11 9H11A9 9 0 0 0 20 0Q0 6 -20 0Z" fill="#2a2924" opacity=".12"/><path d="M-12 -4H12" stroke="#fff" stroke-width="2.600" stroke-linecap="round" opacity=".7"/>`, r);
  add('cm-antibiotic', '320 226', 'はなみずがこくても、きいろでもみどりでも、かぜのはなみずにこうきんやくはきかない', `${bg(226, '#dfe9dc')}
    ${window_(20, 18, 62, 52, '#cfe3ea')}<rect x="236" y="14" width="66" height="50" rx="3" fill="#c9a27c"/><path d="M242 20H296V58H242Z" fill="#f3e6d6"/><path d="M269 27V51M257 39H281" stroke="#c9634e" stroke-width="7"/>
    ${head(160, 62, .72, { hair: 'k', top: WHITE, topD: '#e0ddd2', mouth: 'flat', extra: '' })}<path d="M144 112L160 136L176 112" fill="#8fc2a6"/><path d="M136 116C136 138 150 142 150 134M184 116C184 130 178 136 172 136" stroke="#5d6c75" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M0 132H320V226H0Z" fill="#cda97c"/><path d="M0 130H320V138H0Z" fill="#e6cda4"/>
    ${[44, 118, 192].map((x, i) => shadow(x, 178, 32, 4) + g(x, 162, .78, tissue(0, 0, wet(...MU[i])))).join('')}
    ${shadow(272, 178, 32, 4)}${g(266, 150, 1, '<path d="M-17 -14H17V26Q0 31 -17 26Z" fill="#d99a55"/><path d="M6 -14H17V26Q12 29 4 29Q10 6 6 -14Z" fill="#b97b3d"/><path d="M-19 -24H19V-12Q0 -8 -19 -12Z" fill="#fffdf8"/><path d="M-17 0Q0 4 17 0V16Q0 20 -17 16Z" fill="#fbf1d9"/>')}${capsule(296, 172, .7, -24)}${ng(284, 143, 13)}
    ${tag(260, 98, 'こうきんやく', 258, 130)}
    ${t0(160, 205, 'どの いろでも こうきんやくは きかない', 13)}`);

  // ---------- なんにち つづいた？ ----------
  add('cm-tendays', '320 266', 'はなみずが10から14にちよりながくつづくときはしょうにかにそうだん。いろよりにっすうをみる', `${room(266, 214, '#dcebee', '#d8bd97')}
    <rect x="25" y="13" width="274" height="104" rx="5" fill="#2a2924" opacity=".12"/><rect x="22" y="9" width="276" height="104" rx="5" fill="${WHITE}"/><path d="M22 36V14Q22 9 27 9H293Q298 9 298 14V36Z" fill="#6a98bd"/>${B(160, 28, 'つづいた にっすうを みる', 14, '#fff')}
    ${Array.from({ length: 14 }, (_, i) => { const x = 27 + (i % 7) * 38.2, y = 41 + (i / 7 | 0) * 35, o = i > 9; return `<rect x="${f1(x)}" y="${y}" width="36" height="33" rx="3" fill="${o ? '#f0b27a' : '#eef0ea'}"/>${T(f1(x + 11), y + 15, i + 1, 12, '', 'middle', i === 9 || i === 13 ? 700 : '')}${g(f1(x + 26), y + 20, .52, `<path d="M0 -14C7 -4 10 1 10 6A10 10 0 0 1 -10 6C-10 1 -7 -4 0 -14Z" fill="${o ? '#c97f3e' : '#94c8de'}"/>`)}`; }).join('')}
    ${shadow(84, 232, 40)}${shadow(240, 232, 42)}
    ${person(62, 232, 2.050, { top: '#e09d62', bottom: '#5a5f70', long: true, hair: '#6b4a35' })}${person(103, 233, 1.500, { top: '#c9634e', bottom: '#4f6f8c', mouth: 'M-2.200 -26.800l1.500 -1.200l1.500 1.200l1.500 -1.200' })}<ellipse cx="103" cy="191" rx="2.600" ry="4" fill="#94c8de"/>
    ${person(240, 232, 2.100, { top: WHITE, bottom: '#5f9f7f', hair: '#3f3834' })}<path d="M232 183C231 196 238 200 240 199S249 196 248 183" stroke="#5d6c75" stroke-width="2.200" fill="none"/><circle cx="240" cy="200" r="3.200" fill="#5d6c75"/>
    ${tag(158, 132, '10にち', 127, 103)}${tag(282, 134, '14にち', 280, 104)}
    ${t0(160, 249, 'ながく つづいたら そうだん', 13)}`);

  // ---------- いろの 表 ----------
  {
    const neu = (x, y, s, grain) => g(x, y, s, `<path d="M-20 -6C-20 -18 -8 -23 3 -21C16 -20 23 -10 21 2C20 15 9 22 -3 21C-15 21 -21 8 -20 -6Z" fill="#fdf6ec"/><path d="M12 -18C20 -13 22 -6 21 2C20 15 9 22 -3 21C-8 21 -12 19 -15 15C4 18 16 4 12 -18Z" fill="#e6d8c6"/><path d="M-11 -3C-12 -10 -4 -12 -2 -6C0 -2 4 -2 5 -6C8 -12 15 -8 13 -1C11 6 5 5 2 4C-2 4 -9 5 -11 -3Z" fill="#8f83bf"/>${grain ? '<path d="M-12 8h.1M-4 13h.1M5 12h.1M13 9h.1M-13 -11h.1M2 -15h.1M12 -13h.1" stroke="#2e8a63" stroke-width="5.500" stroke-linecap="round"/>' : ''}`);
    const rows = [['とうめい', 'ひきはじめ', 'みずと ねんえき', '#dcebee'], ['しろ・きいろ', '2〜3にちめ', 'こうちゅうきゅう', '#fbeecb'], ['みどりっぽい', 'なおりかけ', 'みどりの こうそ', '#dcebd6']];
    add('cm-table', '320 246', 'はなみずのいろとそのもと。とうめいはひきはじめで、みずとねんえき。しろきいろは2から3にちめでこうちゅうきゅう、みどりはなおりかけでみどりのこうそ', `${bg(246, '#dcebee')}
      ${rows.map(([a, b, c, k], i) => { const y = i * 82; return `<svg y="${y}" width="320" height="82" viewBox="0 0 320 82"><rect width="320" height="82" fill="${k}"/><path d="M0 74H320V82H0Z" fill="#cda97c"/><path d="M0 72H320V75H0Z" fill="#e6cda4"/>${head(33, 36, .46, { ...RED, eye: i === 1 ? 'down' : 'open', mouth: i === 2 ? 'smile' : 'wave', extra: goo(-7, 20, .7, ...MU[i]) })}${g(94, 59, .62, tissue(0, 0, wet(...MU[i])))}${B(127, 29, a, 14.5, '', 'start')}${T(127, 53, b, 13, '', 'start')}
        ${i ? neu(266, 31, 1.050, i === 2) : g(266, 34, 1.200, goo(0, 0, 1.100, ...MU[0]))}</svg><g class="lb">${T(266, y + 68, c, 11.500)}</g>`; }).join('')}`);
  }

  // ---------- ティッシュの いろを みくらべる ----------
  add('cold-cm-look', '320 226', 'はなをかんだティッシュのいろを、1にちめ、3にちめ、なおりかけでみくらべる', `${bg(226, '#c99f70')}<path d="M0 52H320M0 118H320M0 184H320" stroke="#b98c5c" stroke-width="2"/><path d="M90 0V52M220 52V118M60 118V184M250 184V226" stroke="#b98c5c" stroke-width="2"/>
    <g transform="rotate(-1.500 160 90)"><path d="M16 20H310V158H16Z" fill="#2a2924" opacity=".14"/><path d="M12 16H306V154H12Z" fill="#f7efdc"/><path d="M110 24V146M208 24V146" stroke="#d9c4a2" stroke-width="2.500" stroke-dasharray="6 5"/>
    ${['1にちめ', '3にちめ', 'なおりかけ'].map((s, i) => `${g(61 + i * 98, 84, 1, `${shadow(3, 19, 40, 8, .12)}${tissue(0, 0, wet(...MU[i]))}`, [0, 6, -5][i])}${B(61 + i * 98, 44, s, 14)}<circle cx="${61 + i * 98}" cy="130" r="11" fill="#ebe0c8"/><path d="M${54 + i * 98} 134q3 -12 5 -4t4 -3t5 -1" stroke="${MU[i][1]}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g>
    ${g(280, 144, 1, '<path d="M34 60C42 40 42 22 30 10C20 0 6 -4 -4 2C-12 7 -12 16 -4 18L6 19C0 24 2 32 10 33C10 42 14 52 16 62Z" fill="#f3cfae"/><path d="M34 60C42 40 42 22 30 10C36 30 30 48 16 62Z" fill="#e6b58e"/><path d="M8 82C8 68 14 58 18 54L42 60V82Z" fill="#c9634e"/><path d="M-15 -4L-7 -8L18 14L12 20Z" fill="#92ad58"/><path d="M-15 -4L-7 -8L-22 -15Z" fill="#6f8a3c"/><path d="M-5 9C2 4 12 8 16 14" stroke="#e6b58e" stroke-width="2.600" fill="none" stroke-linecap="round"/>')}
    ${t0(136, 196, 'いろが かわるのは なんにちめ？', 13.500)}`);

  // ---------- ひやす だけ・ウイルス ----------
  add('ct-bathing', '320 236', 'ひやされただけのひとはかぜをひかず、ウイルスをいれたひとはかぜをひいた', `<rect width="160" height="236" fill="#b9d3e2"/><rect y="172" width="160" height="64" fill="#8fb0c4"/><rect x="160" width="160" height="236" fill="#f6e2c6"/><rect x="160" y="172" width="160" height="64" fill="#cfa87c"/><path d="M0 170H157V174H0Z" fill="#dcebf2"/><path d="M163 170H320V174H163Z" fill="${WHITE}"/><path d="M157 0H163V236H157Z" fill="${WHITE}"/>
    ${window_(16, 24, 40, 50, '#7fa6c2')}${flake(26, 38, .7)}${flake(46, 60, .7)}${flake(118, 30, 1.100)}${flake(140, 62, .8)}${flake(24, 112, .9)}${flake(136, 116, .9)}
    <ellipse cx="82" cy="188" rx="46" ry="8" fill="#d3eaf4"/><ellipse cx="78" cy="187" rx="30" ry="4.500" fill="#f0f9fc"/>${swim(82, 187, 3.300)}${drop(52, 142, 4)}${drop(112, 150, 4)}${drop(66, 166, 3.500)}${drop(99, 170, 3.500)}
    <path d="M46 92q-6 6 0 12t0 12M118 92q6 6 0 12t0 12" stroke="#5f8fb0" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    <rect x="178" y="112" width="26" height="60" fill="#b0835a"/><rect x="174" y="107" width="34" height="7" rx="2" fill="#c9a27c"/>${g(191, 103, .4, tissue(0, 0, wet(...MU[0])))}
    ${shadow(246, 188, 36, 5)}${person(246, 187, 3.300, { top: '#e5b844', bottom: '#4f6f8c', mouth: 'M-3 -26.200l1.500 -1.200l1.500 1.200l1.500 -1.200l1.500 1.200' })}<circle cx="246" cy="94" r="4" fill="#e08a78" opacity=".8"/>${goo(240, 104, .5, ...MU[0])}<path d="M238 120H254V127H238Z" fill="#f3cfae" opacity="0"/>
    ${vir(284, 48, 12)}${vir(302, 88, 8)}${vir(212, 40, 7)}${vir(288, 116, 6)}
    ${t0(80, 216, 'ひやす だけ：ひかない')}${t0(240, 216, 'ウイルス：ひいた')}`);

  // ---------- はなの なかは 33〜35℃ ----------
  const thermo = (x, y, lv, c, d) => g(x, y, 1, `<rect x="-8" y="-52" width="16" height="66" rx="8" fill="${WHITE}"/><circle cy="18" r="13" fill="${WHITE}"/><circle cy="18" r="9" fill="${c}"/><rect x="-3.500" y="${-lv}" width="7" height="${lv + 14}" rx="3" fill="${c}"/><path d="M3 11A9 9 0 0 1 -3 26.500Q6 22 3 11Z" fill="${d}"/><path d="M4 -42H8M4 -32H8M4 -22H8M4 -12H8" stroke="#8a8f90" stroke-width="1.600"/>`);
  add('ct-nose-temp', '320 262', 'からだのしんはやく37ど、はなのなかは33から35ど', `${bg(262, '#dfe9dc')}<path d="M196 0H320V262H196Z" fill="#cfe0dc"/><path d="M0 262C2 214 30 200 62 192H122C160 200 182 218 186 262Z" fill="#6a98bd"/><path d="M140 262C146 228 138 206 118 192H122C160 200 182 218 186 262Z" fill="#4f7b9e"/>
    ${cut(104, 84, .84, { cav: '#a9d6ea', line: '#6fa9c8', under: '<path d="M-64 134C-58 100 -50 66 -44 50L16 60L10 134Z" fill="#f0a68c" opacity=".5"/>' })}
    <path d="M42 262C40 226 60 208 88 208S136 226 134 262Z" fill="#e8806a" opacity=".55"/><path d="M58 262C58 238 70 224 88 224S118 238 118 262Z" fill="#d9583f" opacity=".75"/>
    <path d="M214 98C202 92 196 96 186 95M216 112C204 108 196 110 186 108" stroke="#5f9cbd" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    ${thermo(294, 76, 24, '#5f9cbd', '#417b9c')}${thermo(294, 204, 40, '#c9634e', '#a34a38')}
    ${tag2(234, 48, 'はなの なか', '33〜35℃', [[140, 90]], 12.500)}${tag2(230, 200, 'からだの しん', '37℃', [[92, 240]], 12.500)}`);

  // ---------- 33℃と 37℃で そだてる ----------
  {
    const box = (x, c, d, t, v) => `${shadow(x + 66, 186, 70, 6)}<rect x="${x}" y="38" width="132" height="146" rx="8" fill="#eceee8"/><path d="M${x + 116} 38H${x + 124}Q${x + 132} 38 ${x + 132} 46V176Q${x + 132} 184 ${x + 124} 184H${x + 112}Z" fill="#cdd3d0"/><rect x="${x + 9}" y="70" width="112" height="104" rx="5" fill="${d}"/><path d="M${x + 9} 144H${x + 121}V169Q${x + 121} 174 ${x + 116} 174H${x + 14}Q${x + 9} 174 ${x + 9} 169Z" fill="${c}"/><rect x="${x + 36}" y="45" width="58" height="20" rx="4" fill="#3f4a50"/>${B(x + 65, 60.500, t, 15, '#fbe6a8')}<circle cx="${x + 18}" cy="55" r="4" fill="#5f9f7f"/><circle cx="${x + 108}" cy="55" r="4" fill="#e09d62"/>
      <ellipse cx="${x + 65}" cy="145" rx="50" ry="21" fill="#2a2924" opacity=".12"/><path d="M${x + 15} 124V136C${x + 15} 164 ${x + 115} 164 ${x + 115} 136V124Z" fill="#dff0f4"/><path d="M${x + 15} 130V136C${x + 15} 164 ${x + 115} 164 ${x + 115} 136V130C${x + 112} 156 ${x + 18} 156 ${x + 15} 130Z" fill="#b9d8e0"/><ellipse cx="${x + 65}" cy="122" rx="50" ry="22" fill="#f4fafb"/><ellipse cx="${x + 65}" cy="123" rx="45" ry="18.500" fill="#f3c9c0"/>${v.map(([a, b, r]) => vir(x + 65 + a, 121 + b, r)).join('')}`;
    add('ct-culture', '320 226', 'ライノウイルスは37どよりひくいおんどでよくふえる。いまも33どくらいでそだてる', `${bg(226, '#d5e3e0')}<path d="M0 0H320V26H0Z" fill="#bfd2ce"/><path d="M0 24H320V29H0Z" fill="${WHITE}"/><rect y="180" width="320" height="46" fill="#a9b7b6"/><rect y="177" width="320" height="6" fill="#e3e9e6"/>
      ${box(16, '#a9cfe0', '#d3e7ee', '33℃', [[-30, -3, 6], [-12, -10, 6], [9, -11, 6], [29, -5, 6], [-19, 8, 6], [1, 3, 6.500], [20, 9, 6]])}${box(172, '#eec49a', '#f8e3ca', '37℃', [[-12, -3, 6], [16, 5, 6]])}
      ${t0(82, 207, 'よく ふえる', 13)}${t0(238, 207, 'あまり ふえない', 13)}`);
  }
  // はなの おくの さいぼう。うえに こまかい け。(x, y) は ひだりうえ
  const cell = (x, y, w = 36, h = 48, face = 's') => `<path d="M${x + 7} ${y + 2}q-2 -6 1 -11M${x + 14} ${y + 2}q-2 -6 1 -11M${x + 21} ${y + 2}q-2 -6 1 -11M${x + 28} ${y + 2}q-2 -6 1 -11" stroke="#e39a96" stroke-width="2.200" fill="none" stroke-linecap="round"/><rect x="${x + 1}" y="${y}" width="${w - 2}" height="${h}" rx="7" fill="#f4bdb4"/><path d="M${x + w - 10} ${y}H${x + w - 8}Q${x + w - 1} ${y} ${x + w - 1} ${y + 7}V${y + h - 7}Q${x + w - 1} ${y + h} ${x + w - 8} ${y + h}H${x + 8}Q${x + w - 8} ${y + h - 6} ${x + w - 10} ${y}Z" fill="#e39a96"/><path d="M${x + 12} ${y + 17}h.1M${x + 23} ${y + 17}h.1" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="${face === 's' ? `M${x + 14} ${y + 23}q3.500 4 7 0` : `M${x + 14} ${y + 26}q3.500 -4 7 0`}" stroke="${INK}" stroke-width="1.800" fill="none" stroke-linecap="round"/><ellipse cx="${x + 17}" cy="${y + 37}" rx="7" ry="5" fill="#c97f7c"/>`;
  add('ct-interferon', '320 232', '37どではさいぼうがまもりのぶっしつインターフェロンをよくだし、33どではまもりがよわく、ウイルスがよくふえる', `<rect width="160" height="232" fill="#fae0c0"/><rect x="160" width="160" height="232" fill="#cfe4ee"/><path d="M0 178H160V232H0Z" fill="#d9786a"/><path d="M160 178H320V232H160Z" fill="#b98a92"/><path d="M158.500 0H161.500V232H158.500Z" fill="${WHITE}"/>
    ${[6, 43, 80, 117].map(x => cell(x, 140)).join('')}${[167, 204, 241, 278].map(x => cell(x, 140, 36, 48, 'n')).join('')}
    ${[24, 61, 98, 135].map(x => shield(x, 104, .95)).join('')}${[24, 61, 98, 135].map((x, i) => i % 2 ? '' : '').join('')}${[42, 80, 117].map(x => `<path d="M${x} 128v.1M${x} 119v.1" stroke="#5f9f7f" stroke-width="4" stroke-linecap="round"/>`).join('')}
    ${vir(120, 60, 8)}
    ${shield(186, 116, .5, '#b7cfc0', '#9ab8a6')}${vir(184, 62, 10)}${vir(214, 88, 11)}${vir(218, 40, 8)}${vir(248, 62, 12)}${vir(254, 104, 9)}${vir(282, 42, 9)}${vir(294, 78, 11)}${vir(288, 114, 8)}
    ${tag(60, 30, 'インターフェロン', 54, 98)}
    ${t0(80, 211, '37℃：まもりが つよい', 11.700)}${t0(240, 211, '33℃：まもりが よわい', 11.700)}`);

  // ---------- まもりを なくすと ----------
  {
    const tube = (x, h, lite = 0) => `<path d="M${x - 13} 70V170Q${x - 13} 178 ${x - 5} 178H${x + 5}Q${x + 13} 178 ${x + 13} 170V70Z" fill="#f4fafb"/><rect x="${x - 10}" y="${175 - h}" width="20" height="${h}" fill="#8f83bf"/>${lite ? `<rect x="${x - 10}" y="${175 - lite}" width="20" height="${lite - h}" fill="#c3bbe0"/>` : ''}${h > 50 ? `<path d="M${x + 4} ${175 - h}H${x + 10}V175H${x + 4}Z" fill="#6f629f"/>` : ''}<path d="M${x - 8} 78V166" stroke="${WHITE}" stroke-width="3" opacity=".6"/><rect x="${x - 16}" y="65" width="32" height="7" rx="3" fill="#c9dbe0"/>`;
    const half = (x, c, d, title, n, sh, a) => `<rect x="${x}" width="160" height="246" fill="${c}"/><rect x="${x}" y="182" width="160" height="64" fill="${d}"/>${B(x + 80, 23, title, 13)}<path d="M${x + 6} 172H${x + 112}V182H${x + 6}Z" fill="#b0835a"/><path d="M${x + 6} 172H${x + 112}V175H${x + 6}Z" fill="#c9a27c"/>${tube(x + 32, 100)}${tube(x + 84, ...n)}${vir(x + 32, 48, 8)}${vir(x + 84, 48, sh ? 3.500 : 5.500)}${g(x + 118, 98, .94, cell(0, 0, 36, 48, sh ? 's' : 'n'))}${sh ? shield(x + 136, 154, .72) : `<path transform="translate(${x + 136} 154) scale(.72)" d="M0 -17L15 -11V-2C15 9 8 16 0 20C-8 16 -15 9 -15 -2V-11Z" fill="none" stroke="#8a7a69" stroke-width="2.600" stroke-dasharray="5 4"/>`}<g class="lb">${B(x + 32, 198, '33℃', 13)}${B(x + 84, 198, '37℃', 13)}</g>${t0(x + 80, 222, a, 13)}`;
    add('ct-knockout', '320 246', 'まもりがはたらかないさいぼうでは、37どでもウイルスがよくふえ、おんどのさはやく100ばいから5から9ばいにちぢまった', `${half(0, '#dfe9dc', '#c5d6c0', 'ふつうの さいぼう', [1], 1, 'さ やく100ばい')}${half(160, '#f3e2d2', '#dcc2a4', 'まもり なし', [11, 20], 0, 'さ 5〜9ばい')}<path d="M158.500 0H161.500V246H158.500Z" fill="${WHITE}"/>`);
  }

  // ---------- あしを ひやす じっけん ----------
  {
    const crowd = (y, n, c) => { const p = i => `M${f1(121 + (i % 18) * 10.600)} ${y + (i / 18 | 0) * 12.500}h.1`, a = Array.from({ length: 90 }, (_, i) => i); return `<path d="${a.filter(i => i >= n).map(p).join('')}" stroke="${WHITE}" stroke-width="9" stroke-linecap="round"/><path d="${a.filter(i => i < n).map(p).join('')}" stroke="${c}" stroke-width="9.600" stroke-linecap="round"/>`; };
    add('ct-feet', '320 246', '2005ねんのじっけん。あしをひやしたくみは90にんちゅう13にん、ひやさなかったくみは90にんちゅう5にんが、4から5にちのうちにかぜをひいたとこたえた', `<rect width="320" height="107" fill="#bcd6e4"/><rect y="88" width="320" height="20" fill="#8fb0c4"/><rect y="107" width="320" height="106" fill="#f3dfc0"/><rect y="192" width="320" height="54" fill="#cfa87c"/>
      ${basin(56, 100, .96, 1)}${basin(50, 206, .96, 0)}${flake(18, 24, .9)}${flake(98, 44, .8)}
      ${B(116, 27, 'ひやした', 14, '', 'start')}${B(308, 27, '13/90', 17, '#a34a38', 'end')}${crowd(43, 13, '#c9634e')}
      ${B(116, 128, 'ひやさない', 14, '', 'start')}${B(308, 128, '5/90', 17, '#a34a38', 'end')}${crowd(142, 5, '#c9634e')}
      ${t0(160, 229, '4〜5にちで かぜと こたえた ひと', 13)}`);
  }

  // ---------- はなの けっかんが しぼむ？ ----------
  add('ct-vasoconstriction', '320 236', 'からだのひょうめんがきゅうにひえると、はんしゃではなのけっかんがしぼみ、まもりがよわまるのではないか、というかせつ', `${room(236, 192, '#e4e0ee', '#cfb08a')}
    <rect x="22" y="146" width="66" height="9" rx="3" fill="#b0835a"/><path d="M28 154V206M80 154V206" stroke="#8a6449" stroke-width="6"/>
    ${shadow(98, 216, 42, 6)}<path d="M44 146H88Q100 146 100 158V180" stroke="#4f6f8c" stroke-width="18" fill="none" stroke-linejoin="round"/><path d="M100 178V206" stroke="#f3cfae" stroke-width="13"/><path d="M96 202H116Q122 204 121 210H94Z" fill="#f3cfae"/>
    <path d="M62 188H136L128 216H70Z" fill="#7fb7d2" opacity=".75"/><ellipse cx="99" cy="188" rx="37" ry="5" fill="#cfeaf4" opacity=".8"/><path d="M93.500 180H106.500V190H93.500Z" fill="#f3cfae"/><path d="M69 183l9 -2l3 8l-9 2ZM116 184l9 -2l2 7l-9 2Z" fill="#f4fbfd"/><path d="M59 187H65L73 216H69ZM133 187H139L129 216H125Z" fill="#e5b844"/><path d="M69 212H129L128 217H70Z" fill="#c99a35"/>
    ${person(58, 188, 2.700, { legs: false, top: '#5f9f7f', mouth: 'M-2.200 -26.800l1.500 -1.200l1.500 1.200l1.500 -1.200' })}
    ${flake(130, 168, .9, '#5f8fb0')}${flake(146, 192, .7, '#5f8fb0')}
    <path d="M118 178C126 150 118 128 98 114" stroke="${WHITE}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M118 178C126 150 118 128 98 114" stroke="#5f8fb0" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-dasharray="1 7"/><path d="M92 109L105 110L98 121Z" fill="#5f8fb0"/>
    <path d="M62 110L190 42L190 164Z" fill="${WHITE}" opacity=".5"/><circle cx="226" cy="104" r="75" fill="${WHITE}"/><circle cx="226" cy="104" r="70" fill="#f6c7bd"/><path d="M160 80A70 70 0 0 1 292 80Q226 66 160 80Z" fill="#fbdcd4"/>
    <path d="M157 91C180 82 270 82 295 91A70 70 0 0 1 295 117C270 126 180 126 157 117A70 70 0 0 1 157 91Z" fill="#e89a90"/><path d="M157 92C185 90 200 100 226 100S268 90 295 92V116C268 118 252 109 226 109S185 118 157 116Z" fill="#c9634e"/><path d="M158 97C185 95 200 103 226 103S268 95 295 97" stroke="#e8907e" stroke-width="2.600" fill="none"/>
    ${arrow(226, 96, 180, 15, '#5f8fb0', 8)}${arrow(226, 113, 0, 15, '#5f8fb0', 8)}${shield(264, 150, .5, '#b7cfc0', '#9ab8a6')}${shield(188, 150, .5, '#b7cfc0', '#9ab8a6')}
    ${t0(50, 26, 'かせつ', 15)}${t0(232, 214, 'はなの けっかんが しぼむ？', 12)}`);

  // ---------- がっこうが はじまると ----------
  add('ct-school', '320 240', 'イスラエルのこどものかぜは、まいとし9がつにやまがあった。がっこうがはじまって2しゅうかんでいちばんたかくなった', `${bg(240, '#cfe6ee')}${sun(296, 26, 11)}${cloud(250, 68, .7)}
    <path d="M0 172H320V240H0Z" fill="#d9c08f"/>
    <path d="M10 104H92V172H10Z" fill="#f3e6d0"/><path d="M78 104H92V172H78Z" fill="#dcc9a8"/><path d="M4 98H98V106H4Z" fill="#c9634e"/><path d="M36 98V78L51 66L66 78V98Z" fill="#f8efdc"/><path d="M32 80L51 63L70 80Z" fill="#c9634e"/><circle cx="51" cy="86" r="6" fill="${WHITE}"/><path d="M51 82.500V86H54" stroke="${INK}" stroke-width="1.500" fill="none"/><path d="M17 114h12v13h-12zM35 114h12v13h-12zM55 114h12v13h-12zM17 136h12v13h-12zM72 114h8v13h-8zM72 136h8v13h-8z" fill="#8dbbd3"/><path d="M41 142H61V172H41Z" fill="#8a6449"/>
    <path d="M100 172C122 168 130 64 152 64C176 64 178 146 216 160C244 168 280 170 320 170V172Z" fill="#c9634e" opacity=".35"/><path d="M0 170H100C122 168 130 64 152 64C176 64 178 146 216 160C244 168 280 169 320 169" stroke="#c9634e" stroke-width="4.500" fill="none" stroke-linecap="round"/>
    <circle cx="152" cy="64" r="6" fill="${WHITE}"/><circle cx="152" cy="64" r="4" fill="#c9634e"/>
    <path d="M100 176V54" stroke="${INK}" stroke-width="1.600" stroke-dasharray="4 4"/>
    <path d="M100 48H140" stroke="#e09d62" stroke-width="5" stroke-linecap="round"/><path d="M152 48L138 40V56Z" fill="#e09d62"/>
    ${person(152, 172, 1.250, { top: '#e5b844', mouth: 'M-2.200 -26.800l1.500 -1.200l1.500 1.200l1.500 -1.200' })}${goo(149, 139, .3, ...MU[0])}${person(131, 174, 1.050, { top: '#6a98bd', long: true, mouth: 'M-2.200 -26.800l1.500 -1.200l1.500 1.200l1.500 -1.200' })}${person(174, 174, 1.050, { top: '#5f9f7f', hair: '#3f3834', mouth: 'M-2.200 -26.800l1.500 -1.200l1.500 1.200l1.500 -1.200' })}${vir(186, 92, 6)}${vir(204, 116, 5)}${vir(118, 82, 5)}
    ${person(270, 170, 1.100, { top: '#e09d62' })}
    ${tag(100, 196, 'がっこうが はじまる', 100, 172)}${t0(174, 24, '2しゅうかんで やま', 13)}${t0(250, 220, 'まいとし 9がつ', 13)}`);

  // ---------- さむい そとの はなみず ----------
  add('ct-skier', '320 240', 'つめたいくうきがはなのしんけいをしげきして、はんしゃではなのけっかんがふくらみ、はなみずがでる。かぜとはべつのこと', `${bg(240, '#a9c6da')}<path d="M150 150L226 62L262 104L288 78L320 118V240H150Z" fill="#c9dbe6"/><path d="M226 62L208 84L222 92L232 84L246 90L262 104ZM288 78L274 92L288 96L302 94Z" fill="${WHITE}"/><path d="M0 196Q90 160 190 176T320 158V240H0Z" fill="#eef5f8"/>${tree(296, 170, .9, '#6f9f93')}${tree(274, 174, .7, '#6f9f93')}${tree(14, 192, .9, '#6f9f93')}
    <path d="M0 240C4 210 30 200 62 192H122C160 200 176 212 182 240Z" fill="#c9634e"/><path d="M132 240C136 218 132 204 118 192H122C160 200 176 212 182 240Z" fill="#a34a38"/>
    ${cut(104, 92, .86, { mouth: '', extra: `<path d="M58 6C42 -8 14 -10 -8 6C-20 16 -22 34 -22 50" stroke="#c9634e" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M52 12C38 4 20 4 6 10" stroke="#c9634e" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M50 0C36 -8 14 -8 -4 4" stroke="#e8907e" stroke-width="2.500" fill="none" stroke-linecap="round"/>
      <path d="M-98 -34C-100 -86 -56 -110 -6 -108C40 -106 68 -82 68 -48Z" fill="#5f9f7f"/><path d="M-98 -34C-100 -70 -80 -94 -52 -102C-70 -82 -74 -60 -70 -36Z" fill="#477d63"/><path d="M-102 -44L68 -60Q74 -60 74 -54V-44L-98 -22Q-104 -24 -102 -44Z" fill="#8fc2a6"/>
      <path d="M-94 -20L30 -34V-20L-92 -4Z" fill="#3f4a50"/><path d="M26 -42Q50 -48 72 -42Q76 -26 72 -14Q50 -8 30 -12Q22 -28 26 -42Z" fill="#e5b844"/><path d="M32 -37Q50 -42 67 -37Q70 -27 67 -19Q50 -14 35 -17Q29 -28 32 -37Z" fill="#7fb7d2"/><path d="M39 -32L48 -34" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/>` })}
    <path d="M38 192C60 206 104 206 126 190L130 208C104 224 58 224 34 210Z" fill="#e5b844"/><path d="M38 206C62 218 104 216 129 202L130 208C104 224 58 224 34 210Z" fill="#c99a35"/>
    ${goo(170, 124, .72, ...MU[0])}${goo(172, 152, .56, ...MU[0])}
    ${[[88, 300], [106, 312]].map(([y, x]) => `<path d="M${x} ${y}Q${x - 30} ${y - 10} ${x - 56} ${y}T196 ${y}" stroke="#4f86ab" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M186 ${y}L199 ${y - 7}V${y + 7}Z" fill="#4f86ab"/>`).join('')}${flake(214, 30, 1)}${flake(296, 30, .9)}${flake(258, 124, .8)}${flake(222, 128, .8)}${flake(186, 22, .7)}
    ${t0(252, 58, 'つめたい くうき')}${tag(236, 212, 'かぜでは ない はなみず', 173, 128)}`);

  // ---------- わかった こと ----------
  add('ct-table', '320 250', 'わかったこと。ひやすだけではかぜにならない。33どはまもりがよわくよくふえる。あしをひやすとすうじつごにかぜとこたえたひとがふえた', `<rect width="320" height="84" fill="#bcd6e4"/><rect y="70" width="320" height="14" fill="#8fb0c4"/><rect y="83" width="320" height="84" fill="#dcd6ea"/><rect y="153" width="320" height="14" fill="#c97f7c"/><rect y="166" width="320" height="84" fill="#f3dfc0"/><rect y="236" width="320" height="14" fill="#cfa87c"/>
    ${swim(56, 78, 1.650)}${flake(24, 24, .8)}${flake(92, 34, .8)}${flake(88, 58, .6)}
    ${[16, 53, 90].map(x => g(x - 6, 124, .92, cell(0, 0, 36, 40, 'n'))).join('')}${vir(26, 104, 7)}${vir(48, 98, 6)}${vir(70, 106, 7.500)}${vir(94, 99, 6)}
    ${basin(58, 246, .78, 1)}
    ${B(126, 32, '1968', 17, '#4f5f73', 'start')}${T(126, 57, 'ひやす だけ → ならない', 14, '', 'start')}
    ${B(126, 115, '2015', 17, '#4f5f73', 'start')}${T(126, 140, '33℃ → よく ふえる', 14, '', 'start')}
    ${B(126, 198, '2005', 17, '#4f5f73', 'start')}${T(126, 223, 'あし → すこし ふえた', 14, '', 'start')}`);

  // ---------- はなみずの つづく ながさ ----------
  {
    const kid = (x, y, s, o) => head(x, y, s, { hair: 'c', mouth: 'flat', ...o });
    add('cold-ct-look', '320 254', 'さむいそとからかえったときのはなみずは、へやにはいるとすぐとまるか。かぜのはなみずはなんにちもつづく。2つをくらべる', `<svg width="320" height="128" viewBox="0 0 320 128"><rect width="148" height="128" fill="#a9c6da"/><path d="M0 92Q70 74 148 90V128H0Z" fill="#eef5f8"/>${tree(18, 98, .9, '#6f9f93')}${flake(22, 24, .9)}${flake(116, 22, .8)}
      ${kid(70, 58, .62, { top: '#5f9f7f', topD: '#477d63', blush: '#e5877c', extra: goo(-7, 22, .8, ...MU[0]) + `<path d="M-54 -22C-58 -58 -30 -74 0 -74S58 -58 54 -22Z" fill="#c9634e"/><path d="M-57 -30H57V-14H-57Z" fill="#e8907e"/><circle cy="-78" r="11" fill="${WHITE}"/>` })}
      <rect x="148" width="172" height="128" fill="#f6e2c6"/><path d="M148 0H172V128H148Z" fill="#b0835a"/><path d="M152 4H168V128H152Z" fill="#c9a27c"/><circle cx="165" cy="72" r="2.600" fill="#6b4a35"/><path d="M276 82h32v36h-32z" fill="#8a8f90"/><path d="M280 88h24v24h-24z" fill="#e8806a"/><path d="M284 74q4 -5 0 -10t0 -10M298 74q4 -5 0 -10t0 -10" stroke="#e09d62" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M172 118H320V128H172Z" fill="#cfa87c"/>${kid(224, 56, .62, { mouth: 'smile', top: '#5f9f7f', topD: '#477d63' })}</svg>
      ${arrow(142, 60, 90, 18, '#e09d62', 9)}
      <svg y="128" width="320" height="126" viewBox="0 0 320 126"><rect width="320" height="126" fill="#dfe3ee"/><path d="M0 96H320V126H0Z" fill="#8fa9c4"/>${[0, 1, 2, 3].map(i => `<rect x="${8 + i * 77}" y="10" width="73" height="82" rx="6" fill="${WHITE}"/><path d="M${8 + i * 77} 24V16Q${8 + i * 77} 10 ${14 + i * 77} 10H${75 + i * 77}Q${81 + i * 77} 10 ${81 + i * 77} 16V24Z" fill="#c9634e"/>${head(44.500 + i * 77, 60, .44, { hair: 'c', mouth: 'wave', body: false, blush: '#e5877c', eye: i % 2 ? 'down' : 'open', extra: goo(-7, 22, .85, ...MU[[0, 1, 1, 2][i]]) })}`).join('')}</svg>
      ${t0(246, 112, 'すぐ とまる？', 13)}${t0(160, 237, 'かぜは なんにちも', 13)}`);
  }
  // ---------- あごの なか ----------
  // こどもの は。(x, y) は はの くび、L は ねの ながさ
  const milk = (x, y, L, s = 1, r = 0) => g(x, y, s, `${L > 45 ? `<path d="M-12 -4C-11 24 -7 ${L - 10} -2 ${L}Q0 ${L + 3} 2 ${L}C7 ${L - 10} 11 24 12 -4Z" fill="#f0e2bf"/><path d="M4 -4C5 20 4 ${L - 12} 0 ${L + 1}Q1 ${L + 1} 2 ${L}C7 ${L - 10} 11 24 12 -4Z" fill="#dcc896"/>` : `<path d="M-12 -4L${-11 + L * .12} ${L - 2}Q-6 ${L + 3} -3 ${L - 1}T3 ${L}T${11 - L * .12} ${L - 2}L12 -4Z" fill="#f0e2bf"/><path d="M4 -4L4 ${L}Q8 ${L + 2} ${11 - L * .12} ${L - 2}L12 -4Z" fill="#dcc896"/>`}<path d="M-19 -44C-20 -52 -14 -54 0 -54S20 -52 19 -44C18 -26 16 -10 12 0Q0 4 -12 0C-16 -10 -18 -26 -19 -44Z" fill="${WHITE}"/><path d="M6 -53.800C16 -53.500 20 -51 19 -44C18 -26 16 -10 12 0Q8 1.500 3 2C10 -14 13 -34 6 -53.800Z" fill="#dfe2de"/>`, r);
  // おとなの は。(x, y) は はの てっぺん。R は できた ねの ながさ
  const big = (x, y, R = 0, sac = 1) => g(x, y, 1, `${sac ? '<ellipse cy="29" rx="38" ry="34" fill="#f3d2b4"/><ellipse cy="29" rx="38" ry="34" fill="none" stroke="#e08f98" stroke-width="3.500"/>' : ''}${R ? `<path d="M-19 48L${-19 + R * .18} ${54 + R}Q0 ${58 + R} ${19 - R * .18} ${54 + R}L19 48Z" fill="#f0e2bf"/><path d="M6 48L4 ${56 + R}Q12 ${56 + R} ${19 - R * .18} ${54 + R}L19 48Z" fill="#dcc896"/>` : ''}<path d="M-28 11C-29 2 -21 0 0 0S29 2 28 11C27 28 24 40 19 54Q0 60 -19 54C-24 40 -27 28 -28 11Z" fill="#cde2e8"/><path d="M8 0C23 .5 29 3 28 11C27 28 24 40 19 54Q10 57 2 57C16 38 18 16 8 0Z" fill="#a3c3cd"/><path d="M-19 12V28" stroke="${WHITE}" stroke-width="5" stroke-linecap="round"/>`);
  const SPOT = [[16, 140], [94, 132], [110, 168], [96, 206], [220, 130], [232, 206], [222, 172], [306, 138], [100, 222], [214, 220], [12, 218], [310, 216]];
  const boneB = H => `<path d="M0 112Q80 106 160 112T320 110V${H}H0Z" fill="#f0dfb0"/><path d="M0 112Q80 106 160 112T320 110V117Q240 121 160 119T0 119Z" fill="#fbf4e2"/><path d="${SPOT.map(([x, y]) => `M${x} ${y}h.1M${x + 9} ${y + 6}h.1`).join('')}" stroke="#d9c38a" stroke-width="5" stroke-linecap="round"/>`;
  const gumB = `<path d="M-11 78C8 78 22 92 46 92S84 78 103 78S136 92 160 92S198 78 217 78S250 92 274 92S312 78 331 78V111Q240 116 160 112T0 113Z" fill="#e59a98"/>`;
  const gumF = () => `<path d="M-11 80C8 80 22 94 46 94S84 80 103 80S136 94 160 94S198 80 217 80S250 94 274 94S312 80 331 80V89C312 89 298 102 274 102S236 89 217 89S184 102 160 102S122 89 103 89S70 102 46 102S8 89 -11 89Z" fill="#f2bcb8" opacity=".9"/>`;
  const side2 = (bud = 1) => `<g opacity=".72">${[46, 274].map(x => (bud ? big(x, 164) : '') + milk(x, 94, 58)).join('')}</g>`;
  const jaw = (H, sky, mid, bud = 1) => `${bg(H, sky)}${gumB}${boneB(H)}${side2(bud)}${mid}${gumF()}`;
  const ttl = (n, s) => num(22, 20, n) + B(39, 25, s, 15, '', 'start');
  add('bt-step-grow', '320 238', '1. おとなのはは、こどものはのすぐした、あごのほねのなかでそだつ', `${jaw(238, '#dcebee', big(160, 166) + milk(160, 94, 58))}<path d="M116 178v-14M204 210v-14M116 164l-4 5M116 164l4 5" stroke="none"/>
    ${ttl(1, 'したで そだつ')}${tag(228, 32, 'こどもの は', 172, 58)}${tag(110, 146, 'おとなの は', 142, 186)}`);
  add('bt-step-melt', '320 238', '2. おとなのはがうえへうごいてくると、こどものはのねがすこしずつとけて、みじかくなる', `${jaw(238, '#e3ecd9', big(160, 144, 14) + milk(160, 94, 27))}${[[146, 126], [160, 130], [174, 126], [152, 134], [168, 135]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.900" fill="#dcc896"/>`).join('')}
    ${ttl(2, 'ねが とける')}${tag(228, 32, 'こどもの は', 172, 58)}${tag(106, 130, 'ねが みじかく', 156, 115)}${arrow(214, 142, 0, 34, '#c9634e', 10)}${tag(211, 198, 'うえへ')}${tag(125, 224, 'おとなの は', 146, 182)}`);
  add('bt-step-wobble', '320 238', '3. ねがほとんどなくなると、はぐきだけでとまっているので、ぐらぐらうごく', `${jaw(238, '#f6e6c8', big(160, 108, 38) + `<g opacity=".4">${milk(160, 94, 7, 1, 13)}</g>` + milk(160, 94, 7, 1, -9))}
    <path d="M126 50Q118 62 122 76M115 46Q105 62 110 80M199 50Q207 62 203 76M210 46Q220 62 215 80" stroke="#c9634e" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    ${ttl(3, 'ぐらぐら')}${tag(228, 26, 'こどもの は', 163, 52)}${tag(94, 136, 'はぐき', 110, 102)}${tag(222, 138, 'おとなの は', 178, 136)}`);
  add('bt-step-out', '320 238', '4. こどものはがぬけると、あいたところからおとなのはがでてくる', `${jaw(238, '#dcebee', big(160, 62, 60, 0))}
    ${g(222, 52, .78, milk(0, 14, 7), 28)}<path d="M186 54Q192 34 204 32" stroke="#e09d62" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M212 30L201 25L203 39Z" fill="#e09d62"/>
    ${arrow(116, 126, 0, 32, '#c9634e', 10)}${ttl(4, 'ぬけて、はえる')}${tag(270, 22, 'ぬけた は', 230, 40)}${tag(102, 54, 'おとなの は', 144, 78)}`);

  // ---------- ねを とかす さいぼう ----------
  // とかす さいぼう：かくが いくつも ある
  const eat = (x, y, s, r = 0, c = '#a79ad0', d = '#8f83bf') => g(x, y, s, `<path d="M-19 -9Q-15 -13 -11 -9T-4 -9T4 -9T11 -9T19 -9C24 4 14 16 0 16S-24 4 -19 -9Z" fill="${c}"/><path d="M19 -9C24 4 14 16 0 16Q-8 16 -13 12C8 14 18 2 15 -11Z" fill="${d}"/><path d="M-9 8h.1M0 10h.1M9 7h.1" stroke="#5d5190" stroke-width="5.500" stroke-linecap="round"/><path d="M-6 -1h.1M6 -1h.1" stroke="${INK}" stroke-width="3.400" stroke-linecap="round"/>`, r);
  add('bt-cells', '320 250', 'ねをとかすのは、はのかたいところをとかすさいぼう（はしさいぼう）。ほねをとかすさいぼうとちがうかは、まだはっきりしない', `<svg width="320" height="250" viewBox="0 0 320 250"><rect width="320" height="250" fill="#dcebee"/>
    <path d="M0 60C30 60 40 70 62 70S96 60 120 60H320V100H0Z" fill="#e59a98"/><path d="M0 98Q160 90 320 98V250H0Z" fill="#f0dfb0"/><path d="M0 98Q160 90 320 98V107Q160 99 0 107Z" fill="#fbf4e2"/>
    ${g(62, 70, .92, big(0, 62) + milk(0, 0, 30))}<path d="M0 62C30 62 40 72 62 72S96 62 120 62H320V71H120C96 71 84 80 62 80S30 71 0 71Z" fill="#f2bcb8" opacity=".9"/><path d="M48 104h.1M62 108h.1M76 104h.1" stroke="#8f83bf" stroke-width="8" stroke-linecap="round"/>
    <circle cx="62" cy="102" r="23" fill="none" stroke="#e09d62" stroke-width="3"/><path d="M66 79L200 36M66 125L200 176" stroke="#e09d62" stroke-width="2.500"/></svg>
    <circle cx="220" cy="106" r="80" fill="#e09d62"/><clipPath id="f-bt-cells-x"><circle cx="220" cy="106" r="76"/></clipPath><g clip-path="url(#f-bt-cells-x)"><rect x="140" y="24" width="160" height="164" fill="#f6dfc2"/><path d="M162 20H280V70Q276 96 262 98Q252 84 243 98Q232 114 221 100Q210 86 199 100Q186 108 176 90Q164 84 162 60Z" fill="#f0e2bf"/><path d="M246 20H280V70Q276 96 262 98Q256 88 249 92Q256 60 246 20Z" fill="#dcc896"/><path d="M178 34v26M196 30v38M214 34v30" stroke="#fbf4e2" stroke-width="4" stroke-linecap="round"/><path d="M140 172Q220 134 300 172V188H140Z" fill="#cde2e8"/><path d="M140 172Q220 134 300 172" stroke="#e08f98" stroke-width="5" fill="none"/>
    ${eat(184, 113, .95, 14)}${eat(223, 121, 1)}${eat(262, 113, .95, -14)}<path d="M205 108h.1M243 108h.1M170 98h.1M278 96h.1" stroke="#dcc896" stroke-width="4.500" stroke-linecap="round"/></g>
    ${tag(256, 154, 'とかす さいぼう', 226, 130)}
    <path d="M0 200H320V250H0Z" fill="#dcc690"/>${eat(26, 224, .9, 0, '#e0b08a', '#c99368')}${B(54, 230, '？', 16)}${T(192, 220, 'ほねを とかす さいぼうと ちがう？', 13)}${T(192, 239, 'まだ わからない', 13)}`);

  // ---------- とかす あいず ----------
  add('bt-signal', '320 250', 'とかしはじめるあいずは、そだっているおとなのはをつつむふくろなどからでるとかんがえられている', `${bg(250, '#e4e0ee')}<path d="M0 34Q80 22 160 36T320 32V74H0Z" fill="#e59a98"/><path d="M0 70Q160 62 320 70V250H0Z" fill="#f0dfb0"/><path d="M0 70Q160 62 320 70V80Q160 72 0 80Z" fill="#fbf4e2"/><path d="M22 106h.1M36 114h.1M60 96h.1M290 100h.1M276 112h.1M24 204h.1M40 214h.1M294 200h.1M280 214h.1M248 92h.1" stroke="#d9c38a" stroke-width="6" stroke-linecap="round"/>
    ${milk(160, 40, 34, 1.600)}<path d="M0 38Q80 26 130 42Q160 50 190 42Q240 28 320 36V48Q240 42 190 54Q160 60 130 54Q80 40 0 50Z" fill="#f2bcb8" opacity=".9"/>
    <g transform="translate(160 148) scale(1.550)"><ellipse cy="29" rx="41" ry="34" fill="#f3d2b4"/><ellipse cy="29" rx="41" ry="34" fill="none" stroke="#e08f98" stroke-width="5"/></g>${g(160, 153, 1.420, '<path d="M-28 11C-29 2 -21 0 0 0S29 2 28 11C27 28 24 40 19 54Q0 60 -19 54C-24 40 -27 28 -28 11Z" fill="#cde2e8"/><path d="M8 0C23 .5 29 3 28 11C27 28 24 40 19 54Q10 57 2 57C16 38 18 16 8 0Z" fill="#a3c3cd"/><path d="M-19 12V28" stroke="#fffdf8" stroke-width="5" stroke-linecap="round"/>')}
    ${eat(134, 111, .8, 10)}${eat(162, 116, .82)}${eat(190, 111, .8, -10)}
    ${[[104, 162, 116, 128], [216, 162, 206, 128]].map(([a, b, c, d], i) => `<path d="M${a} ${b}Q${i ? 230 : 90} 140 ${c} ${d + 4}" stroke="#e09d62" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="1 8.500"/><path transform="translate(${c} ${d}) rotate(${i ? -42 : 42})" d="M0 -8L8 5H-8Z" fill="#e09d62"/>`).join('')}
    ${tag(268, 18, 'こどもの は', 180, 20)}${tag(56, 146, 'あいず', 96, 146, 13)}${tag(263, 118, 'とかす さいぼう', 197, 113)}${tag2(50, 226, 'おとなの', 'はの ふくろ', [[103, 217]])}`);

  // ---------- したに おとなの はが ない ----------
  add('bt-no-successor', '320 262', 'したにおとなのはがないこどものはも、いつかはぬける', `${jaw(262, '#e3ecd9', milk(160, 94, 32))}<rect x="98" y="152" width="124" height="46" rx="18" fill="#f8efd2"/><rect x="98" y="152" width="124" height="46" rx="18" fill="none" stroke="#b99a5a" stroke-width="2.500" stroke-dasharray="6 5"/>${T(160, 179.500, 'おとなの はが ない', 12.500)}
    ${[[147, 131], [160, 135], [173, 131]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#c9ae70"/>`).join('')}<path d="M193 74Q204 62 198 46" stroke="#e09d62" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="1 8"/><path d="M194 36L190 49L204 47Z" fill="#e09d62"/>
    <path d="M0 229H320V262H0Z" fill="#dcc690"/>${T(160, 250.5, 'おす だけでは せつめい できない', 13)}${t0(160, 19, 'それでも いつかは ぬける', 13)}`);

  // ---------- かおの おおきさと は ----------
  {
    // うえの はが n ほん ならぶ くち
    const grin = (n, w, h) => { const W = n * w; return `<path d="M${-W / 2 - 3} 19H${W / 2 + 3}C${W / 2 + 1} 36 ${W / 4} 41 0 41S${-W / 2 - 1} 36 ${-W / 2 - 3} 19Z" fill="#8e3b30"/><path d="M-12 37Q0 31 12 37Q6 41 0 41T-12 37Z" fill="#e58f86"/>${Array.from({ length: n }, (_, i) => `<rect x="${f1(-W / 2 + i * w + .4)}" y="19" width="${f1(w - .8)}" height="${h}" rx="1.800" fill="${WHITE}"/>`).join('')}`; };
    add('bt-face-size', '320 246', 'ちいさいかおには、ちいさなはがちょうどはいる。かおがおおきくなると、おおきくて、おおくのはがはいる', `${bg(246, '#cfe3e2')}<path d="${[40, 80, 120, 160].map(y => `M0 ${y}H320`).join('')}${[40, 80, 120, 160, 200, 240, 280].map(x => `M${x} 0V190`).join('')}" stroke="#dfeeec" stroke-width="2.500"/>
      <path d="M0 186H320V246H0Z" fill="#b9a184"/><path d="M0 184H320V192H0Z" fill="#e6dcc8"/>
      ${head(76, 112, .64, { hair: 'c', style: 'curl', top: '#e5b844', topD: '#c99a35', mouth: grin(6, 7, 8) })}${head(226, 88, 1.060, { hair: 'c', style: 'short', top: '#6a98bd', topD: '#4f7b9e', mouth: grin(8, 7, 9.500), blush: '#eebfae' })}
      <path d="M0 192H320V246H0Z" fill="#b9a184"/><path d="M0 188H320V194H0Z" fill="#e6dcc8"/>
      ${arrow(152, 116, 90, 22, '#e09d62', 11)}${tag2(76, 219, 'ちいさい かお', 'ちいさい は', [], 13)}${tag2(226, 219, 'おおきい かお', 'おおきい は', [], 13)}`);
  }

  // ---------- はの かず ----------
  {
    // ならびを うえから。half は おくから まえへ [はば, あつみ]
    const arch = (cx, cy, rx, ry, half, c, d, wis) => {
      const all = [...half, ...[...half].reverse()], sum = all.reduce((n, a) => n + a[0], 0), P = t => [cx + rx * Math.sin(t), cy - ry * Math.cos(t)], M = 1.75, pts = [[P(-M), 0]];
      for (let i = 1; i <= 400; i++) { const p = P(-M + i * M / 200), q = pts[i - 1]; pts.push([p, q[1] + Math.hypot(p[0] - q[0][0], p[1] - q[0][1])]); }
      const L = pts[400][1]; let at = 0;
      return all.map(([w, h], i) => { const m = (at + w / 2) / sum * L; at += w; const k = Math.max(1, pts.findIndex(p => p[1] >= m)), [a] = pts[k - 1], [b] = pts[Math.min(400, k + 1)], r = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, W = w / sum * L - 1, o = wis && (!i || i === all.length - 1);
        return `<g transform="translate(${f1(a[0])} ${f1(a[1])}) rotate(${f1(r)})"><rect x="${f1(-W / 2)}" y="${-h / 2}" width="${f1(W)}" height="${h}" rx="${f1(Math.min(W, h) * .38)}" fill="${o ? '#f3c4bf' : c}"${o ? ' stroke="#8a4f4c" stroke-width="1.600" stroke-dasharray="3 2.500"' : ''}/>${o ? '' : h > 11 ? `<path d="M${f1(-W * .22)} 0H${f1(W * .22)}M0 -2.500V2.500" stroke="${d}" stroke-width="2" stroke-linecap="round"/>` : `<path d="M${f1(-W * .25)} ${h * .22}H${f1(W * .25)}" stroke="${d}" stroke-width="2" stroke-linecap="round"/>`}</g>`; }).join('');
    };
    const plate = (cx, cy, rx, ry, b) => `<path d="M${cx - rx - 15} ${b}V${cy}A${rx + 15} ${ry + 15} 0 0 1 ${cx + rx + 15} ${cy}V${b}Q${cx + rx} ${b + 9} ${cx + rx - 15} ${b}V${cy}A${rx - 15} ${ry - 15} 0 0 0 ${cx - rx + 15} ${cy}V${b}Q${cx - rx} ${b + 9} ${cx - rx - 15} ${b}Z" fill="#e59a98"/><path d="M${cx - rx + 15} ${b}V${cy}A${rx - 15} ${ry - 15} 0 0 1 ${cx + rx - 15} ${cy}V${b}Z" fill="#c9736f"/><path d="M${cx - rx + 21} ${b}V${cy + 6}A${rx - 21} ${ry - 24} 0 0 1 ${cx + rx - 21} ${cy + 6}V${b}Z" fill="#e58f86"/><path d="M${cx} ${cy - ry + 44}V${b - 6}" stroke="#c9736f" stroke-width="3" stroke-linecap="round"/>`;
    add('bt-count', '320 256', 'こどものはは、うえとしたで20ぽん。おとなのはは28〜32ほん。いちばんおくのおやしらずは、はえるひととはえないひとがいる', `<rect width="142" height="256" fill="#f6e6c8"/><rect x="142" width="178" height="256" fill="#d3e4e6"/>
      ${plate(71, 112, 42, 52, 140)}${arch(71, 112, 42, 52, [[13, 14], [11, 12.500], [8, 10], [7, 8], [6.500, 8]], WHITE, '#d9d6c8')}
      ${plate(231, 118, 60, 72, 156)}${arch(231, 122, 60, 76, [[14, 15], [14.500, 16], [15, 16], [10, 13], [10, 12.500], [10, 11.500], [9, 9.500], [8, 9]], '#f1f8fa', '#a3c3cd', 1)}
      ${t0(160, 19, 'かたほうの あごを うえから みると', 13)}
      ${B(71, 192, 'こどもの は', 15)}${T(71, 214, 'うえ10・した10', 13)}${B(71, 236, '＝ 20ぽん', 14)}
      ${B(231, 212, 'おとなの は', 15)}${B(231, 236, '28〜32ほん', 14)}${tag(278, 184, 'おやしらず', 290, 128)}`);
  }
})();
