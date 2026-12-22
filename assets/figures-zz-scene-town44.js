// 場面の図：まちのなか その44（ひじょうぐち：おおきさ・いろ・ひかる マーク、ビルの しくみ）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, bg, shadow, cloud, sun, tree, drop, arrow, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const n1 = v => +v.toFixed(1);
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  const tg = (cx, cy, s, tx, ty, z = 12, c = INK) => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 15); return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${c}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${c}" stroke="${WHITE}" stroke-width="1.200"/>`}<rect x="${n1(cx - w / 2)}" y="${cy - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(cx, n1(cy + z * 0.36), s, z)}</g>`; };
  const box = (x, y, w, h, c) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c}"/>`;
  const at = (x, y, r, s, p) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${p}</g>`;
  const mt = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const back = (x, y, s, o = {}) => { const { top = '#5f97c4', bottom = '#4a5a70', hair = '#5a4334', skin = '#f3cfae', arm = [[-8.6, -13.5], [8.6, -13.5]] } = o; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="${bottom}"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-6 -21.500L${arm[0].join(' ')}M6 -21.500L${arm[1].join(' ')}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/>${arm.map(a => `<circle cx="${a[0]}" cy="${a[1] + (a[1] < -21 ? -1.3 : 1.3)}" r="1.900" fill="${skin}"/>`).join('')}<path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/><circle cy="-31" r="8.400" fill="${skin}"/><path d="M-8.900 -30C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.900 -30C8.500 -25.500 5 -23.800 0 -23.800S-8.500 -25.500 -8.900 -30Z" fill="${hair}"/></g>`; };
  const NAVY = '#36506b', GOLD = '#fbe08a', RED = '#d9503f', BLU = '#3f78ab', CH = '#e5b844', STD = '#8496a0', TR = '#4f5d65', TEAL = '#35606a', PLUM = '#5b5276', BRN = '#6b4a33', MOSS = '#47684a', ORG = '#d98a3c', SK = '#f3cfae', SKG = '#a9b8be', PT = '#4f6f8c';
  const band2 = (h, y, a, b, c = NAVY, z = 16) => box(0, y, 320, h - y, c) + B(160, y + 21, a, WHITE, z) + B(160, y + 40, b, GOLD, 13.5);
  const hatOf = (h, c) => ({ mage: mt('M-4 -8.800Q4 -12 8 -5.200Q3 -6 -2 -3.500Z', '#e3c3a6') + `<path d="M-8 -7Q-6 -12.500 1 -11" stroke="#33302d" stroke-width="3.200" fill="none" stroke-linecap="round"/>`, bun: `<circle cx="-7.500" cy="-8" r="4.500" fill="${c}"/><path d="M-12 -11L-3 -5" stroke="#c9634e" stroke-width="1.600" stroke-linecap="round"/>`, band: '<path d="M-9 -3.500L8 -3.800" stroke="#e9d9a8" stroke-width="2.400"/>', wide: `<path d="M-9 -2Q-14 2 -11 6T-11 13Q-6 16 -3 11L-2 2Z" fill="#6b4a35"/><path d="M-6 -7Q-6 -16 0 -16T7 -7Z" fill="${c}"/><ellipse cy="-6.500" rx="14.500" ry="2.800" fill="${c}"/><path d="M-5 -9Q-14 -16 -15 -8Q-10 -11 -5 -7Z" fill="#e6dcc4"/>`, bowl: `<path d="M-8 -6Q-8 -15 0 -15T8 -6Z" fill="${c}"/><path d="M-11 -5.500H12" stroke="${c}" stroke-width="2.600" stroke-linecap="round"/>`, helm: `<path d="M-9.500 -2Q-10 -12 0 -12T9 -4Z" fill="${c}"/>`, tokin: `<path d="M-8.500 -4Q-8 -12 0 -12Q7 -12 8 -5Z" fill="#33302d"/><path d="M-8 -8Q-13 -17 -6 -18Q0 -17 -1 -10Z" fill="#33302d"/>`, flat: `<ellipse cx="-1" cy="-8.500" rx="12" ry="4.500" fill="${c}"/><path d="M-7 -11Q-15 -18 -17 -10Q-12 -12 -7 -8Z" fill="#f1e9d6"/>`, tri: `<path d="M-7 -7Q-7 -15 0 -15T7 -7Z" fill="${c}"/><path d="M-14 -11Q-8 -3 0 -4.500Q9 -4 14 -9Q4 -7 -2 -8Z" fill="${c}"/>`, mous: `<path d="M5 3.600Q8 2.600 9.500 4.800" stroke="${c}" stroke-width="2.200" stroke-linecap="round" fill="none"/>` }[h] || '');
  // よこむきの ひと。原点は こし、あしの うらは y=19.3。robe は きもの、skirt は スカート、sit は せいざ
  const kid = (x, y, s, o = {}) => {
    const { flip = 1, coat, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', long = false, armN = [[0, -13], [3, -7], [6, -2]], legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], robe, obi = '#e9d9a8', skirt, sit, hat, hc = '#4a4f5c', happy = false, head = 0, ex = '', sock, puff } = o, R = robe || top;
    const leg = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${bottom}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${sock ? `<path d="${pl(l.slice(-2))}" stroke="${sock}" stroke-width="5" stroke-linecap="round"/>` : ''}<path d="M${e[0] - 0.5} ${e[1] + 1.5}h4" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const e = armN[armN.length - 1];
    return `<g transform="translate(${n1(x)} ${n1(y)}) scale(${s * flip} ${s})">${sit ? mt('M-6 -3Q-11 0 -10 7H14Q16 1 6 -2Z', R) + mt('M-10 4H14V7H-10Z', INK).replace('/>', ' opacity=".18"/>') : robe ? mt('M-5.500 0L-6 17H7L6 0Z', R) + mt('M-6 17H7L5.500 19.300H-5Z', INK) : leg(legF) + leg(legN)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${R}"/>${puff ? `<ellipse cx=".500" cy="3" rx="8" ry="6" fill="${puff}"/><path d="M-3 0V7M4 0V7" stroke="#e5b844" stroke-width="1.500"/>` : ''}${coat ? mt('M-5 -3H5.500L8 10H-8Z', coat) : ''}${skirt ? mt('M-5 -3H5.500L8 17H-9Z', skirt) : ''}${robe ? box(-5.2, -6, 10.8, 5, obi) + mt('M-1 -18L5 -11L5.400 -14L3 -18Z', WHITE) : ''}<g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${SK}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${SK}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${SK}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/>${hatOf(hat, hat === 'bun' ? hair : hc)}</g><path d="${pl(armN)}" stroke="${R}" stroke-width="${robe ? 6 : 4.4}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${pl(armN)}" stroke="${INK}" stroke-width="${robe ? 6 : 4.4}" opacity=".1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${SK}"/>${ex}</g>`;
  };
  const stand = ([x, y], s, o = {}) => kid(x, y - 19.3 * s, s, { armN: [[1, -13], [7, -12], [12, -15]], ...o });
  const win = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${WHITE}"/>${box(x + 4, y + 4, w - 8, h - 8, '#bfe0ec')}`;
  // ながさの せん
  const dh = (a, b, y, c = BLU, t = 6) => `<path d="M${n1(a)} ${y}H${n1(b)}M${n1(a)} ${y - t}v${2 * t}M${n1(b)} ${y - t}v${2 * t}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
  const dv = (x, a, b, c = RED, t = 6) => `<path d="M${x} ${n1(a)}V${n1(b)}M${x - t} ${n1(a)}h${2 * t}M${x - t} ${n1(b)}h${2 * t}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
  const q = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${CH}"/>${B(x, n1(y + r * 0.42), '？', INK, n1(r * 1.25))}`;

  const KID = { top: '#e58f86', bottom: PT, long: true, hair: '#6b4a35' }, BOY = { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36' }, YEL = { top: '#e0b040', bottom: '#c9634e', long: true, hair: '#6b4a35' }, GRN = { top: '#5f9f7f', bottom: '#6b5a4c', hair: '#5a4334' };
  const ng = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${RED}"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}m0 ${-r * 0.8}l${-r * 0.8} ${r * 0.8}" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`;
  const RUN = c => `<circle cx="4.500" cy="-14.500" r="3.700" fill="${c}"/><g stroke="${c}" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M1 -8L-2 1" stroke-width="6"/><path d="M2 -8.500L8 -4L12 -7M0 -9L-7 -8L-10 -2" stroke-width="3"/><path d="M-1 1L6 5L4 13M-3 1L-6 8L-14 9" stroke-width="3.800"/></g>`;
  const G = '#1f9d6b';
  // ひじょうぐちの はこ・いた。(x, y) が中心、72×41 を s ばい。w=しろ（こっち）、f=-1 で ひだりむき、fr='' で わくなし、g は じの いろ、wc は しろの いろ
  const sign = (x, y, s = 1, { w = 0, f = 1, fr = '#7d8d96', g = G, wc = WHITE } = {}) => `<g transform="translate(${x} ${y}) scale(${n1(s * f * 100) / 100} ${s})">${fr ? `<rect x="-39" y="-23" width="78" height="46" rx="4" fill="${fr}"/>` : ''}<rect x="-36" y="-20.500" width="72" height="41" rx="2.500" fill="${w ? wc : g}"/>${w ? `<g transform="translate(-14 1.500)">${RUN(g)}</g><path d="M7 0H28M20 -8L28.500 0L20 8" stroke="${g}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="M8 15.500V-15.500H28V15.500" stroke="${wc}" stroke-width="4" fill="none"/><g transform="translate(-11 1.500)">${RUN(wc)}</g>`}</g>`;
  const glow = (id, x, y, rx, ry, c = '#bdf0d2', o = 0.9) => `<defs><radialGradient id="${id}"><stop offset=".35" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${id})"/>`;
  // とびら。(x, y) が ひだりうえ
  const door = (x, y, w, h, c = ['#8d9ca4', '#b9c6ca', '#a3b2b8']) => box(x - 4, y - 4, w + 8, h + 4, c[0]) + box(x, y, w, h, c[1]) + box(n1(x + w * 0.86), y, n1(w * 0.14), h, c[2]) + box(n1(x + w * 0.16), n1(y + h * 0.12), n1(w * 0.3), n1(h * 0.42), '#dcebee') + `<path d="M${n1(x + w * 0.78)} ${n1(y + h * 0.55)}h-9" stroke="#5d6c75" stroke-width="3.500" stroke-linecap="round"/>`;
  const cap = (h, y, s, c, z = 17) => box(0, y, 320, h - y, c) + B(160, n1((y + h) / 2 + z * 0.36), s, WHITE, z);

  const TILT = '#1b7a55', CEIL = c => box(0, 0, 320, 12, '#f8f4e8') + box(0, 12, 320, 4, c || '#d2c9b5');
  // とけい。min ぶんを ぬる
  const clock = (x, y, r, min, c = ORG) => { const a = min / 60 * 2 * Math.PI, k = r * 0.8; return `<circle cx="${x}" cy="${y}" r="${r}" fill="#5d6c75"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.88)}" fill="${WHITE}"/>${min >= 60 ? `<circle cx="${x}" cy="${y}" r="${n1(k)}" fill="${c}"/>` : `<path d="M${x} ${y}V${n1(y - k)}A${n1(k)} ${n1(k)} 0 ${min > 30 ? 1 : 0} 1 ${n1(x + k * Math.sin(a))} ${n1(y - k * Math.cos(a))}Z" fill="${c}"/>`}<path d="${[...Array(12)].map((_, i) => { const t = i * Math.PI / 6; return `M${n1(x + r * 0.84 * Math.sin(t))} ${n1(y - r * 0.84 * Math.cos(t))}L${n1(x + r * 0.68 * Math.sin(t))} ${n1(y - r * 0.68 * Math.cos(t))}`; }).join('')}" stroke="${INK}" stroke-width="1.500"/><path d="M${x} ${n1(y - r * 0.7)}V${y}L${n1(x + r * 0.62 * Math.sin(a))} ${n1(y - r * 0.62 * Math.cos(a))}" stroke="${INK}" stroke-width="2.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; };
  const puff = (x, y, s, o = 0.5, c = '#d5d9da') => `<path transform="translate(${x} ${y}) scale(${s})" opacity="${o}" d="M-40 12Q-56 10 -52 -2Q-48 -13 -34 -9Q-28 -24 -10 -18Q2 -28 16 -16Q32 -22 38 -8Q54 -6 50 6Q46 14 32 12Z" fill="${c}"/>`;
  // しかくい はこ。(x, y) が中心、h が ひょうじの たて。w=1 は つうろ（しろじに みどり）
  const sq = (x, y, h, w = 0) => at(x, y, 0, n1(h / 41 * 100) / 100, `<rect x="-23.500" y="-23.500" width="47" height="47" rx="3.500" fill="#7d8d96"/>${box(-20.5, -20.5, 41, 41, w ? WHITE : G)}` + (w ? `<g transform="translate(-9 1.500) scale(.72)">${RUN(G)}</g><path d="M3 1H15M10 -5L16 1L10 7" stroke="${G}" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="M5 15.500V-13H17V15.500" stroke="${WHITE}" stroke-width="3.500" fill="none"/><g transform="translate(-7.500 2) scale(.76)">${RUN(WHITE)}</g>`));
  // てんじょうの しろい あかり。(x, y) は てんじょうの めん
  const lamp = (x, y, w = 34) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="9" rx="3" fill="#b9c6cb"/><rect x="${x - w / 2 + 4}" y="${y + 4}" width="${w - 8}" height="7" rx="3" fill="#fffbe0"/>`;
  const beam = (x, y, a, b, h, o = 0.5) => mt(`M${x - a} ${y}L${x - b} ${h}H${x + b}L${x + a} ${y}Z`, '#ffeeb0').replace('/>', ` opacity="${o}"/>`);
  const WALK = { legN: [[1, 0], [5, 8], [7, 17]], legF: [[-1, 0], [-4, 9], [-7, 16]] };
  const go = (x, y, l, c = '#fbe08a', f = 1) => `<path d="M${x} ${y}h${l * f}M${x + (l - 9) * f} ${y - 9}l${10 * f} 9l${-10 * f} 9" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const S = (x, y, s, z = 14, c = INK) => T(x, y, s, z, c, 'start', 700);
  const rep = (n, f) => [...Array(n)].map((_, i) => f(i)).join('');

  const GS = { w: 1, fr: '', g: '#1f7a4d', wc: '#c8f2a4' };
  // ちっこうの マーク（ひかる みどり）。(x, y) が中心
  const gs = (id, x, y, s, f = 1) => glow(id, x, y, n1(60 * s), n1(42 * s), '#c8f2a4', 0.7) + sign(x, y, s, { ...GS, f });
  const op = (p, o) => p.replace(/\/>/g, ` opacity="${o}"/>`);
  const dash = (d, c = G, w = 4, a = '1 9') => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${a}" fill="none" stroke-linecap="round"/>`;
  const vee = (x, y, c = CH) => `<path d="M${x} ${y - 11}l15 11l-15 11z" fill="${c}" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`;
  const plant = (x, y, s = 1) => at(x, y, 0, s, mt('M0 -14C-16 -20 -18 -36 -13 -42C-4 -36 0 -26 0 -14C0 -28 5 -40 14 -40C18 -30 12 -18 0 -14Z', '#5f9f7f') + mt('M0 -14C0 -28 5 -40 14 -40C10 -30 6 -20 0 -14Z', '#72b08f') + mt('M-10 -16H10L7 0H-7Z', '#b0835a') + mt('M4 -16H10L7 0H3Z', '#94683f'));

  // ---------- ちいさくても あかるい ----------
  add('exit-bright-small', '320 252', '1994ねんに、ひょうじのめんをとてもあかるくしたこうきどゆうどうとうができた。ちいさくてもあかるければおなじくらいめだつ', `
    ${bg(252, '#b9bfae')}${box(0, 0, 320, 12, '#d3d5c6')}${box(0, 12, 320, 4, '#a3a893')}${box(0, 170, 320, 36, '#948b72')}${box(0, 166, 320, 5, '#827a62')}
    <path d="M48 16V38M128 16V38M250 16V46" stroke="#7d8d96" stroke-width="3"/>
    <rect x="17" y="36" width="142" height="54" rx="4" fill="#66757d"/>${box(21, 40, 134, 46, '#4d8a6e')}${at(76, 65, 0, 1, RUN('#bccdbd'))}<path d="M94 81V45H113V81" stroke="#bccdbd" stroke-width="4" fill="none"/>
    ${glow('exit-bright-small-g', 250, 67, 78, 62, '#d6ffdf', 1)}${sq(250, 67, 36)}${B(184, 72, '＝', INK, 26)}
    ${tg(88, 112, 'おおきくて くらい', null, null, 13)}${tg(248, 124, 'ちいさくて あかるい', null, null, 13)}
    ${shadow(166, 200, 24, 4)}${back(166, 200, 1.7, KID)}
    ${band2(252, 206, 'おなじくらい めだつ', '1994ねん こうきど ゆうどうとう', TILT, 18)}`);

  // ---------- まがりかど ----------
  add('exit-place-corner', '320 260', 'つうろゆうどうとうは、ろうかのまがりかどなどにつける。ゆかのちかくにつけるものもある', `
    ${bg(260, '#f4f0e2')}${mt('M80 150H250L320 229V260H0V213Z', '#bfae8c')}${box(80, 50, 180, 100, '#e3decd')}${mt('M0 -1L80 50V150L0 213Z', '#cfc9b4')}${mt('M0 205L80 146V151L0 213Z', '#a99a7c')}${box(80, 146, 180, 5, '#a99a7c')}
    ${mt('M96 160H262V152H90Z', '#d3c4a3')}${mt('M244 34L320 -14V229L244 169Z', '#d6d0bc')}${mt('M244 164L320 222V229L244 169Z', '#a99a7c')}${mt('M242 34H248V170H242Z', '#f7f3e6')}
    ${mt('M24 40L56 56V168L24 190Z', '#a97b55')}${mt('M29 49L52 60V166L29 183Z', '#bd8d63')}<circle cx="47" cy="117" r="2.500" fill="#5d4a3a"/>
    ${glow('exit-place-corner-g', 162, 82, 84, 40, '#ffffff', 0.9)}${sign(162, 80, 1.05, { w: 1 })}${gs('exit-place-corner-l', 162, 132, 0.54)}
    <path d="M150 196Q152 166 184 164H226M216 155l11 9l-11 9" stroke="${G}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${shadow(112, 204, 22, 4)}${back(112, 204, 1.7, BOY)}
    ${tg(262, 100, 'まがりかど', 245, 134, 13)}${tg(190, 26, 'つうろ ゆうどうとう', 190, 58, 12.5)}
    ${band2(260, 212, 'まがりかどで むきを しめす', 'ゆかの ちかくに つける ものも ある', TILT, 17)}`);

  // ---------- えきと おみせ ----------
  add('exit-sizes-look', '320 250', 'おおきなえきとちかくのおみせで、マークのおおきさをくらべる。ひろいばしょほどおおきいかよそうしてからたしかめる', `
    ${box(0, 0, 202, 210, '#d5e0e4')}${CEIL()}${box(0, 160, 202, 48, '#a9b2b0')}
    ${box(24, 116, 154, 44, '#c5d0d3')}${box(24, 116, 154, 7, '#5f9f7f')}${rep(5, i => `<rect x="${31 + i * 30}" y="128" width="22" height="16" rx="2" fill="#5f7f90"/>`)}${box(0, 158, 202, 4, '#e5c84c')}
    ${box(4, 16, 18, 168, '#eceee8')}${box(16, 16, 6, 168, '#b9c4c6')}${box(180, 16, 18, 168, '#eceee8')}${box(192, 16, 6, 168, '#b9c4c6')}
    <path d="M62 16V32M140 16V32" stroke="#93a3aa" stroke-width="4"/>${glow('exit-sizes-look-a', 101, 66, 100, 62)}${sign(101, 66, 1.65)}
    ${shadow(66, 194, 14, 3)}${stand([66, 193], 1.02, { ...BOY, ...WALK })}${shadow(140, 196, 14, 3)}${back(140, 196, 1.2, KID)}
    ${box(202, 0, 118, 208, '#f3e0c2')}${box(202, 0, 118, 12, '#fbf0dc')}${box(202, 12, 118, 4, '#d8c09a')}${box(202, 168, 118, 40, '#b98f62')}${box(202, 164, 118, 5, '#8a6449')}
    ${box(212, 78, 44, 88, '#a97b55')}${rep(3, j => box(216, 82 + j * 28, 36, 24, '#ecd7b2') + rep(3, i => `<rect x="${218 + i * 11.5}" y="${88 + j * 28}" width="9" height="18" rx="2" fill="${['#c9634e', '#5f9f7f', '#e5b844', '#6a98bd'][(i + j * 2) % 4]}"/>`))}
    ${glow('exit-sizes-look-b', 288, 66, 38, 28)}${sign(288, 66, 0.45)}${door(271, 92, 34, 74, ['#6f4c33', '#a97b55', '#8d6544'])}${shadow(260, 198, 14, 3)}${stand([260, 197], 1.1, { ...YEL, head: -10 })}
    ${box(200, 0, 4, 208, WHITE)}${tg(38, 118, 'えき', null, null, 15)}${tg(238, 40, 'おみせ', null, null, 15)}
    ${cap(250, 208, 'ひろい ほど おおきい？', TILT, 19)}`);

  // ---------- みどりの じ ----------
  add('exit-green-sign', '320 256', 'みどりのじにしろいひとのマークのましたが、ひなんぐち（ひじょうぐち）', `
    ${bg(256, '#ead9c6')}${CEIL()}${box(0, 176, 320, 34, '#a97b6a')}${box(0, 172, 320, 5, '#8a6449')}${rep(9, i => box(8 + i * 38, 128, 30, 44, '#e0cbb4'))}
    ${glow('exit-green-sign-g', 160, 60, 118, 66)}${box(112, 106, 96, 72, '#8a6449')}${box(118, 111, 84, 67, '#cfe8f0')}${mt('M118 148Q150 136 202 146V178H118Z', '#8fb583')}${mt('M140 178L156 146H168L188 178Z', '#e3d3ae')}${tree(134, 160, 0.7)}${mt('M202 111L240 120V190L202 178Z', '#b9896a')}${mt('M202 111L208 112V180L202 178Z', '#d3a583')}<path d="M232 152v10" stroke="#5d4a3a" stroke-width="3" stroke-linecap="round"/>${op(mt('M118 178H202L236 208H92Z', '#fff3c4'), 0.6)}
    ${sign(160, 58, 1.8)}
    ${shadow(54, 202, 20, 3)}${stand([54, 201], 1.45, { ...KID, happy: true, head: -14, armN: [[1, -13], [8, -16], [15, -21]] })}
    ${tg(272, 100, 'みどりの じ', 220, 72, 14)}
    ${cap(256, 210, 'ここが でぐち', TILT, 20)}`);

  // ---------- しろの じ ----------
  add('exit-white-sign', '320 246', 'しろのじにみどりのひととやじるしは、でぐちのあるほうこうをおしえる', `
    ${bg(246, '#d9e2e2')}${CEIL()}${box(0, 168, 320, 36, '#a9b0a4')}${box(0, 164, 320, 5, '#8f978b')}${rep(2, i => win(142 + i * 44, 104, 36, 40))}
    <path d="M44 16V28M116 16V28" stroke="#93a3aa" stroke-width="3"/>${glow('exit-white-sign-a', 80, 66, 104, 62, '#ffffff', 0.9)}${sign(80, 64, 1.6, { w: 1 })}
    ${glow('exit-white-sign-b', 280, 74, 56, 40)}${sign(280, 74, 0.78)}${door(260, 100, 40, 66)}
    ${go(166, 66, 62, G)}${shadow(66, 194, 20, 3)}${stand([66, 193], 1.35, { ...BOY, ...WALK, head: -8 })}${dash('M104 188H258', TILT, 5, '1 12')}
    ${tg(188, 38, 'しろの じ', 130, 44, 14)}${tg(282, 38, 'でぐち', null, null, 14)}
    ${cap(246, 204, 'やじるしの ほうに でぐち', TILT, 18)}`);

  // ---------- こくじ ----------
  add('exit-kokuji-colors', '320 256', 'しょうぼうちょうのこくじで、ひなんぐちゆうどうとうはみどりいろのじ、つうろゆうどうとうはしろいろのじときまっている。みどりのいろあいもきめてある', `
    ${bg(256, '#c39a6a')}<path d="M0 40H320M0 96H320M0 152H320M0 208H320" stroke="#b1885a" stroke-width="2"/>${box(0, 0, 320, 34, NAVY)}${B(160, 23, 'こくじ ＝ くにの きまり', WHITE, 16.5)}
    ${op(mt('M18 52H314V178H18Z', INK), 0.18)}<path d="M10 46H310V172H10Z" fill="#4f6f8c"/>${mt('M16 44Q90 36 160 48V170Q90 158 16 166Z', '#fbf6e8')}${mt('M304 44Q230 36 160 48V170Q230 158 304 166Z', '#f3ecd8')}${op(mt('M160 48L148 46V168L160 170L172 168V46Z', '#8a7a5a'), 0.25)}
    ${sign(82, 86, 1.25, { fr: '#cfd3cc' })}${sign(238, 86, 1.25, { w: 1, fr: '#b9c4bd' })}
    ${B(82, 132, 'ひなんぐち', INK, 13)}${B(82, 151, 'みどりいろの じ', TILT, 14)}${B(238, 132, 'つうろ', INK, 13)}${B(238, 151, 'しろいろの じ', INK, 14)}
    ${[['#2a9a63', -13], ['#1f9d6b', 0], ['#16865b', 13]].map(([c, r]) => at(48, 236, r, 1, `<rect x="-12" y="-54" width="24" height="54" rx="3" fill="${WHITE}"/>${box(-9, -51, 18, 34, c)}`)).join('')}<circle cx="48" cy="230" r="2.500" fill="#8a7a5a"/>
    <rect x="92" y="194" width="220" height="42" rx="10" fill="${TILT}"/>${B(202, 212, 'みどりの いろあいも', WHITE, 14)}${B(202, 229, 'きまって いる', GOLD, 13.5)}`);

  // ---------- あんぜんの いろ ----------
  add('exit-safety-colors', '320 256', 'あんぜんしょくのきかくで、みどりはあんぜんなじょうたい・すすめのいろ。ひじょうぐちやひなんばしょのひょうしきにつかう', `
    ${box(0, 34, 146, 176, '#e6e2d4')}${box(146, 34, 174, 176, '#cfe6ee')}${cloud(196, 58, 0.6)}${mt('M146 140Q220 118 320 136V210H146Z', '#a9c79a')}${mt('M146 184Q230 160 320 178V210H146Z', '#8fb583')}${tree(168, 156, 1)}
    ${box(0, 176, 146, 34, '#c2b294')}${box(0, 172, 146, 5, '#a99a7c')}${glow('exit-safety-colors-g', 72, 74, 70, 44)}${sign(72, 74, 1.1)}${door(52, 108, 42, 66)}${box(142, 34, 6, 176, '#b9a98a')}
    ${box(230, 116, 6, 80, '#8d9ca4')}<rect x="200" y="62" width="66" height="66" rx="5" fill="${WHITE}"/><rect x="203" y="65" width="60" height="60" rx="3" fill="${G}"/><ellipse cx="233" cy="110" rx="23" ry="8" fill="none" stroke="${WHITE}" stroke-width="4"/>${at(234, 92, 0, 1, RUN(WHITE))}
    ${shadow(282, 202, 14, 3)}${stand([282, 201], 1.15, { ...KID, flip: -1, happy: true, head: -12 })}
    ${tg(72, 194, 'ひじょうぐち', null, null, 13)}${tg(208, 194, 'ひなん ばしょ', null, null, 13)}
    ${box(0, 0, 320, 38, G)}${B(160, 25, 'みどり ＝ あんぜんな じょうたい・すすめ', WHITE, 14.5)}${cap(256, 210, 'きかくで きまった いろ', TILT, 18)}`);

  // ---------- あかと みどり ----------
  const ext = (x, y, s, w) => { const c = w ? [WHITE, WHITE, WHITE, WHITE] : ['#c9402f', '#e0705c', '#97301f', '#3a3f42']; return at(x, y, 0, s, `<rect x="-11" y="-42" width="22" height="42" rx="6" fill="${c[0]}"/>${w ? '' : `<rect x="-8" y="-38" width="4" height="34" rx="2" fill="${c[1]}"/><path d="M5 -42Q11 -42 11 -36V-6Q11 0 5 0Z" fill="${c[2]}"/>${box(-7, -28, 13, 14, WHITE)}`}<path d="M-4 -42V-48H4V-42Z" fill="${c[3]}"/><path d="M-3 -49L-12 -52M-3 -51L-11 -58" stroke="${c[3]}" stroke-width="3" stroke-linecap="round"/><path d="M4 -47Q18 -46 17 -28V-14" stroke="${c[3]}" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M17 -14l-2.500 9h5z" fill="${c[3]}"/>`); };
  add('exit-red-vs-green', '320 256', 'あかはぼうか・きんしのいろで、しょうかきのひょうしきにつかう。みどりはにげるみちのいろ', `
    ${box(0, 0, 158, 206, '#f0dccb')}${box(158, 0, 162, 206, '#dde8df')}${CEIL()}${box(0, 172, 320, 34, '#b9a68a')}${box(0, 168, 320, 5, '#99876c')}
    <rect x="45" y="30" width="68" height="68" rx="4" fill="${WHITE}"/><rect x="49" y="34" width="60" height="60" rx="2" fill="#c9402f"/>${ext(77, 91, 0.86, 1)}
    ${shadow(79, 188, 26, 4)}<rect x="56" y="180" width="46" height="8" rx="3" fill="#7d8d96"/>${ext(79, 182, 1.35)}
    ${glow('exit-red-vs-green-g', 240, 62, 80, 50)}${sign(240, 62, 1.25)}${door(216, 100, 48, 70)}${op(mt('M216 172H264L280 206H200Z', '#dcefd9'), 0.7)}
    ${box(0, 206, 158, 50, '#a8382a')}${box(158, 206, 162, 50, TILT)}${B(79, 227, 'あか：ひを けす', WHITE, 15)}${B(79, 246, 'ぼうか・きんしの いろ', GOLD, 12)}${B(239, 227, 'みどり：にげる みち', WHITE, 14.5)}${B(239, 246, 'やくめが ちがう', GOLD, 12)}${box(156, 0, 4, 256, WHITE)}`);

  // ---------- めで たどる ----------
  {
    const shop = (x, w, c, d, k) => box(x, 70, w, 104, '#fbf3df') + box(x + 5, 100, w - 10, 74, '#f6dfae') + rep(3, i => `<rect x="${n1(x + 10 + i * (w - 20) / 3)}" y="${132 - (i % 2) * 8}" width="${n1((w - 32) / 3)}" height="${28 + (i % 2) * 8}" rx="3" fill="${k[i]}"/>`) + box(x + 5, 160, w - 10, 14, '#b98f62') + rep(6, i => box(n1(x + i * w / 6), 80, n1(w / 6), 14, i % 2 ? d : c));
    add('exit-colors-look', '320 252', 'しろいじのやじるしのさきに、みどりのじのはこがあるか、めでたどる。そのましたにドアがあるかもみる', `
    ${bg(252, '#e9dfcd')}${CEIL()}${box(0, 174, 320, 34, '#cbb898')}${box(0, 174, 320, 5, '#b9a47e')}
    ${shop(8, 98, '#c9634e', '#f3e6d6', ['#6a98bd', '#e5b844', '#5f9f7f'])}${shop(116, 98, '#5f9f7f', '#f3e6d6', ['#c9634e', '#b7a5cf', '#e58f86'])}
    <path d="M42 16V26M82 16V26M254 16V32M286 16V32" stroke="#93a3aa" stroke-width="3"/>${glow('exit-colors-look-a', 62, 46, 62, 36, '#ffffff', 0.9)}${sign(62, 46, 0.95, { w: 1 })}${glow('exit-colors-look-b', 270, 54, 62, 44)}${sign(270, 54, 1.05)}
    ${dash('M108 48H220', '#c97f3e', 5, '1 10')}${mt('M216 39L230 48L216 57Z', '#c97f3e')}${door(248, 94, 44, 80)}${q(270, 156, 12)}
    ${shadow(134, 204, 22, 4)}${stand([134, 202], 1.6, { ...KID, head: -16, happy: true, armN: [[1, -13], [8, -17], [15, -22]] })}
    ${tg(170, 32, 'めで たどる', null, null, 13)}${tg(58, 192, 'やじるしの さき', null, null, 12)}${tg(264, 192, 'したに ドア？', null, null, 13)}
    ${cap(252, 208, 'めで たどって みよう', TILT, 18.5)}`);
  }

  // ---------- けむりは うえに ----------
  add('glow-smoke-ceiling', '320 252', 'かじのけむりはてんじょうにたまり、たかいところのゆうどうとうがみえにくくなる。ゆかのちかくのマークはみえる', `
    ${bg(252, '#5b6878')}${box(0, 0, 320, 12, '#454f5e')}${box(0, 172, 320, 36, '#3f4957')}${box(0, 168, 320, 5, '#8693a1')}${rep(8, i => box(i * 42 - 6, 104, 40, 30, '#64727f') + box(i * 42 - 6, 136, 40, 30, '#64727f'))}
    ${door(40, 92, 46, 76, ['#4f5d72', '#8494a4', '#6d7d8e'])}${sign(63, 56, 1.15)}
    ${puff(60, 28, 1.7, 0.95, '#a7adb0')}${puff(180, 24, 1.8, 0.95, '#a7adb0')}${puff(296, 30, 1.6, 0.95, '#a7adb0')}${puff(70, 58, 1.35, 0.62, '#b7bcbe')}${puff(180, 60, 1.5, 0.55, '#b7bcbe')}${puff(290, 58, 1.3, 0.5, '#b7bcbe')}${puff(20, 72, 0.9, 0.4, '#c3c7c8')}${puff(236, 78, 1, 0.35, '#c3c7c8')}
    ${gs('glow-smoke-ceiling-a', 138, 146, 0.8, -1)}${gs('glow-smoke-ceiling-b', 262, 146, 0.8, -1)}
    ${tg(250, 40, 'けむり', 204, 34, 14)}${tg(162, 88, 'みえにくい', 98, 60, 13)}${tg(202, 192, 'みえる', 158, 160, 14)}
    ${band2(252, 206, 'けむりは てんじょうに たまる', 'ゆかの ちかくなら けむりの したで みえる', TILT, 17)}`);

  // ---------- でんしの わな ----------
  {
    const el = (x, y, r = 11, o = 1) => `<g opacity="${o}"><circle cx="${x}" cy="${y}" r="${r}" fill="#e5a93a"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="${r - 2}" fill="#f7cf62"/><circle cx="${x - 4}" cy="${y - 4}" r="3" fill="#fff3c4"/></g>`;
    const wave = (x, y, r, c) => at(x, y, r, 1, `<path d="M0 0q4 -7 8 0t8 0t8 0" stroke="${c}" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M24 -5.500l9 4l-7 6.500z" fill="${c}"/>`);
    add('glow-electron-trap', '320 262', 'ひかりがあたると、でんしがたかいところへもちあがり、わなにつかまる。すこしずつもどりながらひかりをだす', `
    ${bg(262, '#23424a')}${mt('M0 0H320V88H0Z', '#2c525a')}${mt('M0 176H320V262H0Z', '#4d8275')}${box(0, 176, 320, 6, '#7ab59a')}
    ${mt('M96 80H132V96Q132 118 154 118H170Q192 118 192 96V80H236V176H96Z', '#3b6d68')}${mt('M96 80H132V96Q132 118 154 118H170Q192 118 192 96V80H236V87H199V98Q199 125 170 125H154Q125 125 125 98V87H96Z', '#7ab59a')}${op(mt('M222 87H236V176H222Z', INK), 0.15)}
    ${at(26, 30, -30, 1, mt('M-12 -8H12L18 14H-18Z', '#c9ced0') + mt('M4 -8H12L18 14H8Z', '#9aa5a9') + `<ellipse cy="14" rx="18" ry="5" fill="#fff3b8"/>`)}${wave(40, 62, 66, '#ffe48a')}${wave(24, 70, 74, '#ffe48a')}
    ${el(70, 162)}${arrow(70, 74, 0, 58, '#f0b27a', 8)}${el(70, 54, 11, 0.55)}<path d="M88 48Q132 36 154 74M144 70l11 6l3 -12" stroke="#f0b27a" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${el(162, 104)}<path d="M178 92Q206 48 252 62" stroke="#f0b27a" stroke-width="4" stroke-dasharray="2 8" fill="none" stroke-linecap="round"/>${arrow(258, 150, 180, 66, '#9fe08a', 8)}${el(258, 165)}${glow('glow-electron-trap-g', 292, 122, 44, 50, '#c8f2a4', 0.7)}${wave(274, 92, -8, '#c8f2a4')}${wave(276, 118, 0, '#c8f2a4')}${wave(274, 144, 8, '#c8f2a4')}
    ${tg(104, 24, 'たかい ところ', null, null, 12)}${tg(32, 120, 'ひかり', null, null, 13)}${tg(162, 150, 'わな', 162, 121, 14)}${tg(58, 196, 'でんし', 68, 166, 13)}${tg(262, 36, 'ゆっくり ひかる', null, null, 13)}${tg(180, 196, 'ひくい ところ', null, null, 12)}
    ${band2(262, 212, 'わなに つかまって ためておく', 'すこしずつ もどりながら ひかる', '#1b5b50', 17)}`);
  }

  // ---------- ひかりが いる ----------
  add('glow-needs-light', '320 256', 'ちっこうはひかりをあてないとひからない。あかりで20ぷんてらしてから、けして20ぷんあとのあかるさでしらべる', `
    ${box(0, 0, 160, 208, '#f1e6cd')}${box(160, 0, 160, 208, '#26324a')}${box(0, 0, 160, 12, '#fbf5e4')}${box(160, 0, 160, 12, '#1b2436')}${box(0, 172, 160, 36, '#c9ae84')}${box(160, 172, 160, 36, '#1f2a3b')}${box(0, 168, 160, 5, '#a98a63')}${box(160, 168, 160, 5, '#46566f')}
    ${beam(62, 28, 22, 58, 168, 0.95)}${lamp(62, 14, 54)}${sign(62, 126, 1.15, { ...GS, wc: '#d3e6b4' })}
    <rect x="195" y="14" width="54" height="9" rx="3" fill="#46566f"/><rect x="199" y="18" width="46" height="7" rx="3" fill="#6b7a94"/>${glow('glow-needs-light-g', 222, 126, 78, 58, '#c8f2a4', 0.75)}${sign(222, 126, 1.15, GS)}
    ${clock(130, 56, 24, 20)}${clock(290, 56, 24, 20, '#6b8fb0')}
    ${tg(80, 188, 'あかりを あてる', null, null, 13)}${tg(222, 72, 'まだ ひかる？', null, null, 12.5)}${tg(240, 188, 'あかりを けす', null, null, 13)}
    ${mt('M150 116l18 12l-18 12z', CH)}${box(0, 208, 160, 48, '#8a6a2c')}${box(160, 208, 160, 48, '#36506b')}${B(80, 238, '20ぷん てらす', WHITE, 16.5)}${B(240, 238, 'けして 20ぷん あと', WHITE, 15.5)}`);

  // ---------- ひかる ぬりものの れきし ----------
  {
    const R = 66, cl = 'glow-history-c', C = '#c8f2a4';
    const dial = (b, c) => box(0, 0, 92, 56, b) + mt('M33 0H59L56 14H36ZM36 42H56L59 56H33Z', '#7a4a35') + `<circle cx="46" cy="28" r="20" fill="#9aa5a9"/><circle cx="46" cy="28" r="17" fill="#20262c"/>` + rep(12, i => { const t = i * Math.PI / 6; return `<circle cx="${n1(46 + 13.5 * Math.sin(t))}" cy="${n1(28 - 13.5 * Math.cos(t))}" r="1.700" fill="${c}"/>`; }) + `<path d="M46 28V18M46 28L53 32" stroke="${c}" stroke-width="2.600" stroke-linecap="round"/>`;
    const ray = (n, c, w) => `<path d="${['M70 16l12 -6M72 28h14M70 40l12 6M22 16l-12 -6M20 28H6M22 40l-12 6', 'M72 28h8M20 28h-8'][n]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="4 4"/>`;
    const pics = [dial('#4a3f4a', '#d5ef9a') + ray(0, '#f0b27a', 3), dial('#3f4a5a', '#c0dc9a') + ray(1, '#f0b27a', 2.5),
      box(0, 0, 92, 56, '#2b3950') + `<path d="M14 0V24M14 24l-3 5M14 24l3 5" stroke="#56627e" stroke-width="2"/>` + glow('glow-history-a', 50, 28, 30, 24, C, 0.4) + mt('M50 11L55 23L68 24L58 32L61 45L50 38L39 45L42 32L32 24L45 23Z', '#93b886'),
      box(0, 0, 92, 56, '#26324a') + box(0, 48, 92, 8, '#1b2436') + glow('glow-history-b', 46, 27, 52, 36, C, 1) + sign(46, 27, 0.8, GS)];
    const tx = [['むかし', 'ラジウム いり', 'ほうしゃせんで ひかる'], ['つぎ', 'プロメチウム いり', 'よわい ほうしゃせんで ひかる'], ['つぎ', 'りゅうか あえん', 'ひかるのは 30ぷん〜2じかん'], ['1993ねん', 'エヌやこう（やく10ばい）', 'ほうしゃせいの ものを つかわない']];
    add('glow-history', `320 ${R * 4}`, 'ひかるぬりもののうつりかわり。ラジウム、プロメチウム、りゅうかあえん、1993ねんのエヌやこう', `
    <clipPath id="${cl}"><rect width="92" height="56" rx="6"/></clipPath>${bg(R * 4, '#e6eadb')}${[1, 3].map(i => box(0, i * R, 320, R, '#d5decb')).join('')}${box(11, 0, 8, R * 4, '#7fa58a')}
    ${pics.map((p, i) => `<g transform="translate(30 ${i * R + 5})" clip-path="url(#${cl})">${p}</g><circle cx="15" cy="${i * R + 33}" r="7" fill="${WHITE}"/><circle cx="15" cy="${i * R + 33}" r="4.500" fill="${i === 3 ? G : CH}"/>` + S(130, i * R + 20, tx[i][0], 13, i === 3 ? TILT : '#a8442f') + S(130, i * R + 38, tx[i][1], 14) + T(130, i * R + 55, tx[i][2], 11.5, '', 'start')).join('')}`);
  }

  // ---------- 1993ねん ----------
  {
    const jar = (x, y, c, d) => `<rect x="${x - 23}" y="${y - 52}" width="46" height="52" rx="7" fill="#7f93a8" opacity=".45"/>` + mt(`M${x - 19} ${y - 34}Q${x} ${y - 42} ${x + 19} ${y - 34}V${y - 8}Q${x + 19} ${y - 4} ${x + 15} ${y - 4}H${x - 15}Q${x - 19} ${y - 4} ${x - 19} ${y - 8}Z`, c) + `<rect x="${x - 25}" y="${y - 60}" width="50" height="10" rx="3" fill="${d}"/><path d="M${x - 17} ${y - 46}V${y - 14}" stroke="${WHITE}" stroke-width="3" opacity=".35" stroke-linecap="round"/>`;
    add('glow-nemoto-1993', '320 260', '1993ねん、ねもととくしゅかがくがエヌやこうをつくった。それまでよりやく10ばいあかるく、やく10ばいながくひかる', `
    ${bg(260, '#26324a')}${box(14, 20, 74, 5, '#46566f')}${[22, 38, 56, 70].map((x, i) => `<rect x="${x}" y="${i % 2 ? 2 : 6}" width="11" height="${i % 2 ? 18 : 14}" rx="2" fill="#3a4862"/>`).join('')}
    ${glow('glow-nemoto-1993-g', 196, 78, 104, 80, '#c8f2a4', 0.85)}${box(0, 108, 320, 14, '#5b6b84')}${box(0, 108, 320, 4, '#7486a0')}${box(0, 122, 320, 92, '#1f2a3b')}
    ${jar(72, 108, '#5f7f68', '#56627e')}${jar(196, 108, '#d2f9ac', '#6b8f7c')}${stand([276, 144], 1.5, { top: '#e4ebee', coat: '#d3dde1', bottom: '#46586a', hair: '#3f3a36', flip: -1, happy: true, armN: [[1, -13], [9, -15], [17, -17]] })}${box(232, 118, 88, 58, '#1f2a3b')}${box(232, 108, 88, 14, '#5b6b84')}${box(232, 108, 88, 4, '#7486a0')}
    ${tg(72, 36, 'それまで', null, null, 13)}${tg(186, 28, 'エヌやこう', null, null, 14)}
    ${S(14, 142, 'それまで', 12.5, '#d5dcc8')}${box(14, 148, 29, 12, '#7f9f7c')}${S(14, 178, 'エヌやこう', 12.5, '#d8f7b8')}${box(14, 184, 290, 16, '#b8e986')}${box(14, 184, 290, 5, '#d8f7b8')}${B(159, 197, 'やく 10ばい', '#1b5b3f', 13.5)}${S(108, 142, 'あかるさも ひかる ながさも', 13, GOLD)}
    ${cap(260, 214, '1993ねん にほんの かいしゃが つくった', TILT, 15.5)}`);
  }

  // ---------- なくせない ----------
  add('glow-not-replace', '320 252', 'ちっこうしきのひょうしきがあっても、つうろゆうどうとうをなくすことはできない。でんきのゆうどうとうをおぎなうもの', `
    ${bg(252, '#cfd8dc')}${CEIL('#a9b5ba')}${box(0, 174, 320, 34, '#939c9c')}${box(0, 170, 320, 5, '#7c8686')}
    <path d="M36 16V34H50M80 16V28M132 16V28" stroke="#5d6c75" stroke-width="3" fill="none"/>${glow('glow-not-replace-a', 106, 56, 100, 54, '#ffffff', 0.95)}${sign(106, 56, 1.35, { w: 1 })}
    ${B(106, 112, '＋', TILT, 28)}${glow('glow-not-replace-b', 106, 144, 56, 38, '#d8f7b8', 0.9)}${sign(106, 144, 0.88, GS)}
    ${shadow(214, 198, 22, 3)}${stand([214, 196], 1.55, { ...YEL, ...WALK, armN: [[1, -13], [5, -8], [10, -9]] })}${go(256, 158, 44, TILT)}
    ${tg(238, 40, 'でんきの ゆうどうとう', 158, 50, 12.5)}${tg(36, 144, 'ちっこう', 73, 144, 13)}
    ${band2(252, 206, 'なくすのでは なく、おぎなう', 'でんきの ゆうどうとうは なくせない', TILT, 17.5)}`);

  // ---------- たかさ くらべ ----------
  add('glow-look', '320 256', 'えきで、ゆかのちかくやかべのひくいところのみどりのマークをさがし、てんじょうのゆうどうとうとたかさをくらべる', `
    ${bg(256, '#d8e3e6')}${CEIL()}${box(0, 172, 320, 38, '#b3bab4')}${box(0, 168, 320, 5, '#8f9a98')}${rep(9, i => box(i * 38 - 14, 116, 36, 24, '#c8d6da') + box(i * 38 - 14, 142, 36, 24, '#c8d6da'))}${box(0, 108, 320, 5, '#6a98bd')}
    <path d="M134 16V32M186 16V32" stroke="#93a3aa" stroke-width="3"/>${glow('glow-look-a', 160, 58, 90, 52)}${sign(160, 58, 1.3)}
    ${gs('glow-look-b', 48, 148, 0.72)}${gs('glow-look-c', 272, 148, 0.72, -1)}
    ${dv(222, 58, 170, RED, 6)}${dv(94, 148, 170, RED, 6)}
    ${shadow(158, 202, 24, 4)}${back(158, 202, 1.85, KID)}
    ${tg(52, 58, 'たかい', 112, 58, 14)}${tg(48, 192, 'ひくい', null, null, 14)}${tg(254, 192, 'でんせんは ある？', 266, 160, 12)}
    ${cap(256, 210, 'たかさを くらべよう', TILT, 19)}`);

  // ---------- えきの ゆか ----------
  {
    const V = [170, 88], P = (x, y, k) => `${n1(V[0] + (x - V[0]) * k)} ${n1(V[1] + (y - V[1]) * k)}`;
    const quad = (a, b, k1, k2, c) => mt(`M${P(...a, k1)}L${P(...b, k1)}L${P(...b, k2)}L${P(...a, k2)}Z`, c);
    add('glow-station-floor', '320 256', 'ちかのえきでは、てんじょうのちかくのゆうどうとうのほかに、ゆかやかべのひくいところにもみどりのマークやおびがある', `
    ${bg(256, '#c3ced0')}${quad([-10, -30], [350, -30], 0.3, 1.2, '#e6e9e2')}${quad([-10, 214], [350, 214], 0.3, 1.2, '#a3aaa6')}${quad([-10, -30], [-10, 214], 0.3, 1.2, '#cbd8da')}${quad([350, -30], [350, 214], 0.3, 1.2, '#b7c6ca')}${quad([-10, 60], [-10, 74], 0.3, 1.2, '#6a98bd')}${quad([350, 60], [350, 74], 0.3, 1.2, '#5b87aa')}
    ${mt(`M${P(-10, -30, 0.3)}L${P(350, -30, 0.3)}L${P(350, 214, 0.3)}L${P(-10, 214, 0.3)}Z`, '#8d9a9c')}${rep(5, i => box(132, 92 + i * 7, 76, 4, i % 2 ? '#a9b5b5' : '#c3cccb'))}${[0.42, 0.68].map(k => quad([120, -30], [220, -30], k, k + 0.12, '#fffbe0')).join('')}
    ${quad([20, 214], [44, 214], 0.3, 1.2, '#b8e986')}${quad([296, 214], [320, 214], 0.3, 1.2, '#b8e986')}
    ${[0.48, 0.78].map(k => at(n1(V[0] - 180 * k), n1(V[1] + 82 * k), 0, k, `<g transform="matrix(.62 -.3 0 1 0 0)">${glow('glow-station-floor-' + k * 100, 0, 0, 46, 34, '#d8f7b8', 0.9)}${sign(0, 0, 0.85, GS)}</g>`)).join('')}
    <path d="M150 0V40M206 0V40" stroke="#93a3aa" stroke-width="3"/>${glow('glow-station-floor-t', 178, 62, 84, 48)}${sign(178, 60, 1.05)}
    ${shadow(204, 196, 20, 4)}${back(204, 196, 1.5, BOY)}
    ${tg(238, 22, 'てんじょうの ちかく', 206, 42, 12.5)}${tg(92, 100, 'かべの ひくい ところ', 34, 140, 12.5)}${tg(122, 190, 'ゆかの おび', 72, 181, 13)}
    ${cap(256, 210, 'ちかの えきの みどりの マーク', TILT, 17.5)}`);
  }

  // ---------- ビルの しくみ ----------
  const GR = (y, h, c = '#cdbb99', d = '#b8a582') => box(0, y, 320, h, c) + box(0, y, 320, 5, d);
  const brick = (id, c = '#b8604c', d = '#d9a08c') => `<defs><pattern id="${id}" width="20" height="14" patternUnits="userSpaceOnUse">${box(0, 0, 20, 14, c)}<path d="M0 .7H20M0 7.700H20M4 0V7M14 7V14" stroke="${d}" stroke-width="1.200"/></pattern></defs>`;
  const down = (x, y, l, w = 8) => arrow(x, y, 180, l, '#f0a04a', w);
  const city = (y, c = '#bfd4da') => mt(`M0 ${y}V${y - 66}H26V${y - 44}H50V${y}ZM268 ${y}V${y - 54}H290V${y - 82}H320V${y}Z`, c);

  add('bl-wall-bearing', '320 262', 'れんがのたてものは、かべそのものがやねやゆかのおもさをささえる。まどはちいさい', `
    ${brick('bl-wall-bearing-b')}${bg(262, '#dcebee')}${cloud(40, 36, 0.8)}${cloud(286, 40, 0.7)}${GR(196, 66)}
    ${box(76, 66, 168, 134, 'url(#bl-wall-bearing-b)')}${op(box(232, 66, 12, 134, INK), 0.15)}${mt('M62 70L92 24H228L258 70Z', '#7a5a48')}${mt('M62 70L92 24H104L78 70Z', '#94705a')}${box(62, 68, 196, 5, '#5f4537')}
    ${box(152, 74, 66, 124, '#f8efdc')}${box(152, 74, 66, 5, '#e3d3b4')}${box(142, 130, 86, 8, '#a97b55')}${box(142, 130, 86, 3, '#c9a27c')}${box(142, 194, 86, 6, '#a97b55')}
    ${box(160, 110, 26, 4, '#8a6449')}${box(162, 114, 3, 16, '#8a6449')}${box(181, 114, 3, 16, '#8a6449')}${stand([204, 130], 0.78, { ...KID, flip: -1 })}${stand([176, 194], 0.86, { ...BOY })}${plant(206, 194, 0.6)}
    ${[88, 148].map(y => box(106, y - 4, 24, 34, '#e3cdb4') + box(109, y, 18, 27, '#8dbbd3') + box(117, y, 2, 27, '#e3cdb4')).join('')}
    ${down(90, 188, 88)}${down(231, 188, 88)}
    ${tg(32, 92, 'おもさ', 86, 108, 14)}${tg(286, 104, 'かべ', 236, 142, 14)}${tg(36, 162, 'まど', 112, 164, 14)}
    ${band2(262, 212, 'かべが おもさを ささえる', 'だから まどは ちいさい', '#8f4334', 18)}`);

  {
    // あつみは 30センチ＝6.6、2メートル＝44（たてより よこを おおきく かく）
    const Y0 = 36, H = 11.5, w = i => n1(6.6 + (44 - 6.6) * i / 15), L = 112, Rr = 268;
    add('bl-monadnock', '320 278', 'れんがでささえた16かいだてのビルでは、かべのあつさがうえで30センチ、したで2メートルになった', `
    ${brick('bl-monadnock-b')}${bg(278, '#dcebee')}${cloud(48, 124, 0.8)}${GR(220, 58)}${city(220)}
    ${box(L, Y0, Rr - L, 184, '#f8efdc')}${rep(16, i => (i % 2 ? '' : box(L, n1(Y0 + i * H), Rr - L, H, '#f0dfc0')) + box(L, n1(Y0 + i * H + H - 2), Rr - L, 2, '#a97b55') + rep(3, j => box(170 + j * 16, n1(Y0 + i * H + 3), 7, 5, ['#8dbbd3', '#e5b844', '#8dbbd3'][(i + j) % 3])))}
    <path d="M${L} ${Y0}${rep(16, i => `H${n1(L + w(i))}v${H}`)}H${L}ZM${Rr} ${Y0}${rep(16, i => `H${n1(Rr - w(i))}v${H}`)}H${Rr}Z" fill="url(#bl-monadnock-b)"/>${box(106, 30, 168, 7, '#8f4334')}
    <path d="M${L} 26h6.600M${L} 20v10M${L + 6.6} 20v10" stroke="${RED}" stroke-width="2.500" stroke-linecap="round"/>${dh(L, L + 44, 228, RED, 6)}
    ${dv(288, 36, 220, BLU, 6)}${tg(288, 128, '16かい', null, null, 12)}
    ${B(52, 24, 'うえ', INK, 13)}${B(52, 43, '30センチ', RED, 17)}${B(52, 186, 'した', INK, 13)}${B(52, 206, '2メートル', RED, 17)}
    ${tg(212, 98, 'かべの だんめん', null, null, 12)}
    ${cap(278, 238, 'たかいほど したの かべが あつい', '#8f4334', 17)}`);
  }

  // ほねぐみ。xs＝はしら、ys＝はり（うえから）、yb＝じめん。おくの ほねぐみは (dx, dy) ずらす
  const frame = (xs, ys, yb, w = 9, dx = 24, dy = -14) => {
    const col = (o, p, c, d) => xs.map(x => box(x + o - w / 2, ys[0] + p, w, yb - ys[0], c) + box(n1(x + o + w * 0.18), ys[0] + p, n1(w * 0.32), yb - ys[0], d)).join('');
    const bm = (o, p, c, d) => ys.map(y => box(xs[0] + o - w / 2, y + p - 4, xs[xs.length - 1] - xs[0] + w, 8, c) + box(xs[0] + o - w / 2, y + p + 1, xs[xs.length - 1] - xs[0] + w, 3, d)).join('');
    return (dx ? col(dx, dy, '#a9b7bd', '#93a3aa') + bm(dx, dy, '#a9b7bd', '#93a3aa') + `<path d="${xs.map(x => ys.map(y => `M${x} ${y}l${dx} ${dy}`).join('')).join('')}" stroke="#8d9ca4" stroke-width="5"/>` : '') + bm(0, 0, '#6f838d', '#566a74') + col(0, 0, '#8496a0', '#5d6c75');
  };
  add('bl-frame', '320 262', 'いまのビルは、はしらとはりをくんだかごのようなほねぐみがおもさをうけとめる', `
    ${bg(262, '#d5e6ea')}${cloud(34, 34, 0.7)}${city(200)}${GR(198, 64)}
    ${sun(286, 34, 13)}
    ${frame([80, 132, 184, 236], [66, 96, 126, 156], 202)}
    ${[80, 132, 184, 236].map(x => mt(`M${x - 11} 200H${x + 11}L${x + 14} 210H${x - 14}Z`, '#a59676')).join('')}
    ${stand([106, 122], 0.52, { top: '#e0b040', hat: 'helm', hc: '#f0c94a' })}${stand([158, 152], 0.52, { top: '#6a98bd', hat: 'helm', hc: '#f0c94a', flip: -1 })}
    ${tg(34, 104, 'はしら', 78, 112, 14)}${T(34, 130, '（たて）', 12.5)}${tg(284, 140, 'はり', 214, 127, 14)}${T(284, 166, '（よこ）', 12.5)}
    ${cap(262, 214, 'ほねぐみが ぜんぶの おもさを もつ', NAVY, 16)}`);

  add('bl-load-path', '320 278', 'ゆかのおもさは、はりからはしらへ、はしらからしたのはしらへつたわり、さいごにじめんのしたのくいへとどく', `
    ${bg(278, '#dcebee')}${cloud(36, 40, 0.7)}${mt('M0 168H320V278H0Z', '#b99b76')}${box(0, 168, 320, 6, '#8fb583')}${mt('M0 232Q80 222 160 232T320 230V278H0Z', '#8f7a62')}<path d="M30 200h8M60 214h6M270 196h8M296 218h7" stroke="#a5865f" stroke-width="4" stroke-linecap="round"/>
    ${rep(4, i => box(84, 18 + i * 38, 152, 38, i % 2 ? '#fbf1d9' : '#f6e6c8') + box(80, 48 + i * 38, 160, 3, '#c9a27c'))}
    ${frame([84, 160, 236], [18, 55, 93, 131], 170, 11, 0, 0)}
    ${box(72, 168, 176, 14, '#a9b2b0')}${box(72, 168, 176, 4, '#c5cccb')}${[84, 160, 236].map(x => box(x - 7, 182, 14, 62, '#8d9ca4') + box(x + 2, 182, 5, 62, '#6f7f88') + mt(`M${x - 7} 244H${x + 7}L${x} 252Z`, '#6f7f88')).join('')}
    ${stand([122, 48], 0.52, KID)}${stand([200, 48], 0.52, { ...BOY, flip: -1 })}${box(104, 72, 26, 4, '#8a6449')}${box(107, 76, 3, 12, '#8a6449')}${box(124, 76, 3, 12, '#8a6449')}${plant(212, 88, 0.55)}${box(188, 108, 28, 18, '#a97b55')}${stand([122, 126], 0.52, YEL)}
    ${arrow(152, 55, 90, 34, '#f0a04a', 6)}${arrow(168, 55, 270, 34, '#f0a04a', 6)}${down(160, 88, 20, 6)}${down(160, 126, 22, 7.5)}${down(160, 164, 22, 9)}${down(160, 240, 44, 9)}
    ${tg(36, 72, 'ゆか', 96, 49, 13)}${tg(284, 34, 'はり', 212, 55, 13)}${tg(284, 108, 'はしら', 238, 112, 13)}${tg(284, 188, 'きそ', 240, 176, 13)}${tg(284, 222, 'くい', 237, 216, 13)}
    ${tg(38, 218, 'じめん', null, null, 13)}
    ${cap(278, 252, 'ゆか → はり → はしら → くい', NAVY, 16)}`);

  add('bl-curtain-wall', '320 262', 'ほねぐみがおもさをもつので、そとのかべはあめやかぜをふせぐかわでよく、おおきなガラスにできる', `
    ${bg(262, '#c5d6dd')}${cloud(270, 32, 1.1, '#93a3aa')}${cloud(40, 30, 0.7, '#dfe8ea')}${GR(200, 62, '#a9b2a4', '#939c8e')}
    ${box(56, 42, 160, 160, '#e9dfc8')}${rep(4, i => box(56, 74 + i * 40, 160, 4, '#c9a27c'))}
    ${stand([75, 74], 0.6, KID)}${stand([118, 154], 0.6, BOY)}${plant(76, 114, 0.6)}${stand([156, 114], 0.62, YEL)}${plant(157, 74, 0.6)}${plant(77, 194, 0.65)}
    ${frame([56, 96, 136, 176, 216], [40, 80, 120, 160], 204, 7, 0, 0)}
    ${rep(4, j => rep(2, i => `<rect x="${139 + i * 41}" y="${39 + j * 41}" width="39" height="39" fill="#8fc4de" opacity=".5"/>` + op(mt(`M${146 + i * 41} ${78 + j * 41}L${164 + i * 41} ${39 + j * 41}H${173 + i * 41}L${155 + i * 41} ${78 + j * 41}Z`, WHITE), 0.45)))}<path d="M138 38V203M179 38V203M221 38V203M138 38H221M138 79H221M138 120H221M138 161H221" stroke="#e8f1f3" stroke-width="2.500"/>
    ${[[250, 66], [282, 84], [304, 62], [256, 112], [292, 122], [268, 152], [306, 160]].map(p => drop(p[0], p[1], 4, 30, '#4f7fa8')).join('')}
    <path d="M312 100H254Q240 100 240 88Q242 80 250 83M306 140H250Q236 140 235 152Q238 160 245 156" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${tg(84, 22, 'ほねぐみ', 96, 60, 14)}${tg(190, 22, 'ガラスの かわ', 200, 56, 14)}${tg(272, 188, 'あめ・かぜ', null, null, 13)}
    ${band2(262, 212, 'かべは あめと かぜを ふせぐ「かわ」', 'だから おおきな ガラスに できる', '#2f6080', 15.5)}`);

  add('bl-need-elevator', '320 270', 'なんじゅっかいものビルはかいだんだけではあがれない。おちないエレベーターがひつようだった', `
    ${bg(270, '#cfe5ec')}${GR(208, 62)}${cloud(160, 30, 0.7)}
    ${box(16, 14, 130, 198, '#8a6449')}${rep(5, i => { const y = 20 + i * 38.4, b = n1(y + 35); return box(22, n1(y), 118, 35, i % 2 ? '#f6e6c8' : '#fbf1d9') + mt(`M${i % 2 ? 44 : 112} ${b}${rep(6, () => `v-5.8h${i % 2 ? 11 : -11}`)}V${b}Z`, '#b98f62'); })}
    ${box(174, 14, 130, 198, '#4f6f8c')}${rep(5, i => { const y = 20 + i * 38.4; return box(180, n1(y), 118, 35, i % 2 ? '#f6e6c8' : '#fbf1d9') + plant(197, n1(y + 35), 0.5) + box(276, n1(y + 21), 14, 14, ['#c9634e', '#6a98bd', '#e5b844'][i % 3]); })}
    ${box(214, 14, 50, 198, '#5d6c75')}<path d="M218 14V212M260 14V212" stroke="#8d9ca4" stroke-width="2"/><path d="M236 14V72M242 14V72" stroke="#20262c" stroke-width="2"/><rect x="218" y="70" width="42" height="52" rx="3" fill="#e09d62"/>${box(222, 76, 34, 42, '#fff6dc')}${stand([239, 118], 0.72, { ...KID, happy: true })}${arrow(239, 134, 0, 28, '#f0c94a', 8)}
    ${stand([127, 131.8], 0.66, { ...BOY, flip: -1, head: 16, armN: [[1, -13], [6, -7], [4, 0]] })}${[[113, 101], [111, 109]].map(p => drop(p[0], p[1], 3)).join('')}
    ${tg(66, 112, 'ふう ふう…', null, null, 13)}
    ${box(0, 214, 160, 56, BRN)}${box(160, 214, 160, 56, NAVY)}${B(80, 237, 'かいだんだけ', WHITE, 16)}${B(80, 257, 'たかくて あがれない', GOLD, 12)}${B(240, 237, 'エレベーター', WHITE, 16)}${B(240, 257, 'おちないから のれる', GOLD, 12)}`);

  {
    const bld = (k, c, o) => { const x = y => k * Math.pow((200 - y) / 172, 2); const p = y => n1(x(y)); return `<path d="M44 200Q${n1(44)} 114 ${44 + k} 28H${88 + k}Q88 114 88 200Z" fill="${c}"${o ? ` opacity="${o}"` : ''}/>`; };
    add('bl-earthquake-check', '320 258', '60メートルをこえるビルは、じしんのゆれかたをコンピューターでけいさんしてたしかめる', `
    ${box(0, 0, 164, 208, '#d5e6ea')}${mt('M0 200V150H22V200ZM118 200V160H146V200Z', '#bfd4da')}${box(0, 198, 164, 12, '#b8a582')}
    ${bld(-17, '#7fa9c4', 0.45)}${bld(17, '#7fa9c4', 0.45)}${box(44, 28, 44, 172, '#5f8aa8')}${box(78, 28, 10, 172, '#4a7290')}<path fill="#cfe6ef" d="${rep(16, i => `M48 ${33 + i * 10}h27v5h-27z`)}"/>
    <path d="M27 14H12M18 8l-7 6l7 6M105 14h15M114 8l7 6l-7 6" stroke="${ORG}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${dv(120, 74, 199, RED, 6)}<path d="M20 74H120" stroke="${RED}" stroke-width="2" stroke-dasharray="5 4"/>
    ${box(160, 0, 160, 210, '#f1e6d2')}${box(160, 180, 160, 30, '#b98f62')}${box(158, 0, 4, 210, WHITE)}
    ${box(170, 142, 144, 7, '#c39a6a')}${box(176, 149, 6, 46, '#8a6449')}${box(302, 149, 6, 46, '#8a6449')}
    ${box(222, 130, 14, 9, '#5d6c75')}<rect x="212" y="138" width="34" height="4" rx="2" fill="#7d8d96"/><rect x="174" y="58" width="112" height="74" rx="5" fill="#4a545a"/>${box(179, 63, 102, 64, '#dcf0f3')}<path d="M179 95H281M245 63V127" stroke="#b9d3da" stroke-width="1.500"/><path d="M184 95l8 -14l9 28l9 -32l9 30l8 -20l7 12l6 -4" stroke="${RED}" stroke-width="3" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M256 122Q256 96 250 72H262Q266 96 266 122Z" fill="#7fa9c4"/><path d="M256 122V72H268V122Z" fill="#5f8aa8"/>
    ${shadow(296, 202, 16, 3)}${stand([292, 201], 1.42, { top: '#5f9f7f', bottom: '#46586a', hair: '#3f3a36', flip: -1, armN: [[1, -13], [9, -14], [15, -19]] })}
    ${tg(66, 14, 'ゆれかた', null, null, 12)}${tg(115, 48, '60メートル', null, null, 12)}${tg(238, 34, 'コンピューター', 226, 60, 13.5)}
    ${band2(258, 210, '60メートルを こえる ビルは', 'けいさんして たしかめる', NAVY, 17)}`);
  }
})();
