// 場面の図：まちのなか その42（ひじょうぐちの でんち・てんけん・マークの れきし）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, bg, shadow, person, cloud, add } = window.AHA_SCENE;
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
  // かぶりもの・かみがた。あたまの まんなかが 原点、みぎむき
  const hatOf = (h, c) => ({ mage: mt('M-4 -8.800Q4 -12 8 -5.200Q3 -6 -2 -3.500Z', '#e3c3a6') + `<path d="M-8 -7Q-6 -12.500 1 -11" stroke="#33302d" stroke-width="3.200" fill="none" stroke-linecap="round"/>`, bun: `<circle cx="-7.500" cy="-8" r="4.500" fill="${c}"/><path d="M-12 -11L-3 -5" stroke="#c9634e" stroke-width="1.600" stroke-linecap="round"/>`, band: '<path d="M-9 -3.500L8 -3.800" stroke="#e9d9a8" stroke-width="2.400"/>', wide: `<path d="M-9 -2Q-14 2 -11 6T-11 13Q-6 16 -3 11L-2 2Z" fill="#6b4a35"/><path d="M-6 -7Q-6 -16 0 -16T7 -7Z" fill="${c}"/><ellipse cy="-6.500" rx="14.500" ry="2.800" fill="${c}"/><path d="M-5 -9Q-14 -16 -15 -8Q-10 -11 -5 -7Z" fill="#e6dcc4"/>`, bowl: `<path d="M-8 -6Q-8 -15 0 -15T8 -6Z" fill="${c}"/><path d="M-11 -5.500H12" stroke="${c}" stroke-width="2.600" stroke-linecap="round"/>`, helm: `<path d="M-9.500 -2Q-10 -12 0 -12T9 -4Z" fill="${c}"/>`, mous: `<path d="M5 3.600Q8 2.600 9.500 4.800" stroke="${c}" stroke-width="2.200" stroke-linecap="round" fill="none"/>` }[h] || '');
  // よこむきの ひと。原点は こし、あしの うらは y=19.3。robe は きもの、skirt は スカート、sit は せいざ
  const kid = (x, y, s, o = {}) => {
    const { flip = 1, coat, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', long = false, armN = [[0, -13], [3, -7], [6, -2]], legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], robe, obi = '#e9d9a8', skirt, sit, hat, hc = '#4a4f5c', happy = false, head = 0, ex = '' } = o, R = robe || top;
    const leg = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${bottom}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${e[0] - 0.5} ${e[1] + 1.5}h4" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const e = armN[armN.length - 1];
    return `<g transform="translate(${n1(x)} ${n1(y)}) scale(${s * flip} ${s})">${sit ? mt('M-6 -3Q-11 0 -10 7H14Q16 1 6 -2Z', R) + mt('M-10 4H14V7H-10Z', INK).replace('/>', ' opacity=".18"/>') : robe ? mt('M-5.500 0L-6 17H7L6 0Z', R) + mt('M-6 17H7L5.500 19.300H-5Z', INK) : leg(legF) + leg(legN)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${R}"/>${coat ? mt('M-5 -3H5.500L8 10H-8Z', coat) : ''}${skirt ? mt('M-5 -3H5.500L8 17H-9Z', skirt) : ''}${robe ? box(-5.2, -6, 10.8, 5, obi) + mt('M-1 -18L5 -11L5.400 -14L3 -18Z', WHITE) : ''}<g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${SK}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${SK}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${SK}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/>${hatOf(hat, hat === 'bun' ? hair : hc)}</g><path d="${pl(armN)}" stroke="${R}" stroke-width="${robe ? 6 : 4.4}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${pl(armN)}" stroke="${INK}" stroke-width="${robe ? 6 : 4.4}" opacity=".1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${SK}"/>${ex}</g>`;
  };
  const stand = ([x, y], s, o = {}) => kid(x, y - 19.3 * s, s, { armN: [[1, -13], [7, -12], [12, -15]], ...o });
  const win = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${WHITE}"/>${box(x + 4, y + 4, w - 8, h - 8, '#bfe0ec')}`;
  // ながさの せん
  const dh = (a, b, y, c = BLU, t = 6) => `<path d="M${n1(a)} ${y}H${n1(b)}M${n1(a)} ${y - t}v${2 * t}M${n1(b)} ${y - t}v${2 * t}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
  const dv = (x, a, b, c = RED, t = 6) => `<path d="M${x} ${n1(a)}V${n1(b)}M${x - t} ${n1(a)}h${2 * t}M${x - t} ${n1(b)}h${2 * t}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
  const q = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${CH}"/>${B(x, n1(y + r * 0.42), '？', INK, n1(r * 1.25))}`;

  const KID = { top: '#e58f86', bottom: PT, long: true, hair: '#6b4a35' }, BOY = { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36' }, YEL = { top: '#e0b040', bottom: '#c9634e', long: true, hair: '#6b4a35' }, GRN = { top: '#5f9f7f', bottom: '#6b5a4c', hair: '#5a4334' };
  const ok = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4f9a6a"/><path d="M${x - r * 0.45} ${y}l${r * 0.33} ${r * 0.36}l${r * 0.6} ${-r * 0.7}" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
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
  const MAN = { top: '#6b8f9c', bottom: '#46586a', hat: 'helm', hc: '#f0c94a', hair: '#3f3a36' };
  const bolt = (x, y, s = 1, c = '#fff3b8') => `<path transform="translate(${x} ${y}) scale(${s})" d="M3 -12L-7 2H-1L-4 12L7 -3H1Z" fill="${c}"/>`;
  // でんち（2ほんを たばねた もの）。(x, y) が中心、96×24。lv は たまりぐあい
  const batt = (x, y, s = 1, c = ['#3f8f5a', '#6fb98a', '#2f6f46'], lv = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[-48, 1].map((X, i) => `<rect x="${X}" y="-12" width="45" height="24" rx="4" fill="${lv * 2 > i + 0.5 ? c[0] : '#93a3aa'}"/><rect x="${X + 1}" y="-9" width="43" height="6" rx="3" fill="${lv * 2 > i + 0.5 ? c[1] : '#c3ced3'}"/><rect x="${X + 38}" y="-12" width="7" height="24" rx="2" fill="${lv * 2 > i + 0.5 ? c[2] : '#74848c'}"/><rect x="${X + 45}" y="-5" width="4" height="10" rx="1.500" fill="#b9c6cb"/>`).join('')}</g>`;
  // なかを みせた はこ。main は たてものの でんき、でないときは でんち
  const unit = (x, y, s, main) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-84" y="-76" width="168" height="140" rx="7" fill="#6f8089"/><rect x="-84" y="-76" width="168" height="134" rx="7" fill="#8fa0a8"/>${sign(0, -14, 1.9, { fr: '' })}<rect x="-68" y="-71" width="136" height="11" rx="4" fill="#5d6c75"/>${mt([...Array(11)].map((_, i) => `M${-63 + i * 12} -68h6v5h-6z`).join(''), '#ffe98a')}<rect x="-72" y="29" width="144" height="27" rx="3" fill="#dfe8eb"/>${box(-72, 29, 144, 5, '#b9c6cb')}${batt(4, 43, 0.92, undefined, main ? 0.5 : 1)}<g fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M-84 43H-42M-77 43V-65H-68" stroke="${main ? '#ffb73d' : '#56646c'}"/><path d="M50 43H77V-65H68" stroke="${main ? '#56646c' : '#ffb73d'}"/></g>${main ? mt('M-50 36L-38 43L-50 50ZM-83 6L-77 -6L-71 6Z', '#d9503f') : mt('M71 6L77 -6L83 6Z', '#d9503f')}</g>`;
  // とけい。min ぶんを ぬる
  const clock = (x, y, r, min, c = ORG) => { const a = min / 60 * 2 * Math.PI, k = r * 0.8; return `<circle cx="${x}" cy="${y}" r="${r}" fill="#5d6c75"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.88)}" fill="${WHITE}"/>${min >= 60 ? `<circle cx="${x}" cy="${y}" r="${n1(k)}" fill="${c}"/>` : `<path d="M${x} ${y}V${n1(y - k)}A${n1(k)} ${n1(k)} 0 ${min > 30 ? 1 : 0} 1 ${n1(x + k * Math.sin(a))} ${n1(y - k * Math.cos(a))}Z" fill="${c}"/>`}<path d="${[...Array(12)].map((_, i) => { const t = i * Math.PI / 6; return `M${n1(x + r * 0.84 * Math.sin(t))} ${n1(y - r * 0.84 * Math.cos(t))}L${n1(x + r * 0.68 * Math.sin(t))} ${n1(y - r * 0.68 * Math.cos(t))}`; }).join('')}" stroke="${INK}" stroke-width="1.500"/><path d="M${x} ${n1(y - r * 0.7)}V${y}L${n1(x + r * 0.62 * Math.sin(a))} ${n1(y - r * 0.62 * Math.cos(a))}" stroke="${INK}" stroke-width="2.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; };
  const btn = (x, y, s = 1) => `<rect x="${n1(x - 3 * s)}" y="${n1(y - 6 * s)}" width="${6 * s}" height="${12 * s}" rx="${2 * s}" fill="#a84c39"/><rect x="${n1(x - 1 * s)}" y="${n1(y - 5 * s)}" width="${4 * s}" height="${10 * s}" rx="${1.5 * s}" fill="${RED}"/>`;
  const steps = (x, y, h, w = 34) => `<path d="M${x - w / 2 + 6} ${y - h}L${x - w / 2} ${y}M${x + w / 2 - 6} ${y - h}L${x + w / 2} ${y}" stroke="#a97b55" stroke-width="4" stroke-linecap="round"/>${[...Array(Math.max(0, Math.round(h / 20) - 1))].map((_, i) => box(x - w / 2 + 3, n1(y - 20 * (i + 1)), w - 6, 4, '#c39a6a')).join('')}<rect x="${x - w / 2 + 1}" y="${y - h - 4}" width="${w - 2}" height="6" rx="2" fill="#c39a6a"/>`;

  // ---------- ふだん ----------
  add('exit-batt-normal', '320 248', 'ふだんはたてもののでんきでひかりながら、でんちをじゅうでんしている', `
    ${bg(248, '#efe6d3')}${CEIL()}<path d="M150 16L110 204H314L254 16Z" fill="#fff8dd" opacity=".7"/>${box(144, 8, 116, 8, '#fffdf0')}${box(0, 200, 320, 8, '#c2b294')}
    ${glow('exit-batt-normal-g', 206, 100, 132, 92)}<path d="M28 16V143H124" stroke="#c79a68" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M28 16V143H124" stroke="#ffb73d" stroke-width="3.500" fill="none" stroke-linejoin="round"/><rect x="12" y="78" width="32" height="38" rx="4" fill="#5d7f97"/><rect x="12" y="78" width="32" height="32" rx="4" fill="#7ea3bb"/>${bolt(28, 95)}
    ${unit(206, 100, 1, 1)}
    ${tg(62, 40, 'たてものの でんき', 28, 62, 12)}${tg(214, 184, 'じゅうでんちゅう', 188, 145, 14)}
    ${cap(248, 206, 'ひかりながら じゅうでん', TILT, 18)}`);

  // ---------- ていでん ----------
  add('exit-batt-blackout', '320 256', 'ていでんすると、じどうででんちにきりかわってすぐひかる。でんきがもどるともとにもどる', `
    ${bg(256, '#28344a')}${box(0, 0, 320, 12, '#36435c')}${box(0, 12, 320, 4, '#1d2638')}${box(104, 8, 116, 8, '#56627e')}${box(0, 186, 320, 26, '#1d2638')}${box(0, 182, 320, 5, '#36435c')}
    ${glow('exit-batt-blackout-g', 166, 86, 150, 106, '#8fe8b8', 0.8)}<path d="M28 16V126H98" stroke="#56627e" stroke-width="6" fill="none" stroke-linejoin="round"/><rect x="12" y="66" width="32" height="38" rx="4" fill="#47556f"/><rect x="12" y="66" width="32" height="32" rx="4" fill="#5d6b87"/>${bolt(28, 83, 1, '#8793ab')}${ng(28, 83, 12)}
    ${unit(166, 89, 0.86, 0)}
    ${stand([266, 204], 1.75, { ...GRN, flip: -1, head: -8, armN: [[1, -13], [3, -7], [5, -1]] })}${stand([296, 206], 1.1, { ...KID, flip: -1, happy: true, head: -12, armN: [[1, -13], [6, -14], [11, -18]] })}
    ${tg(52, 34, 'ていでん', 28, 60, 13, '#8a6a1f')}${tg(170, 166, 'でんちに きりかわる', 168, 129, 13.5)}
    ${band2(256, 210, 'ていでん → でんちで すぐ ひかる', 'でんきが もどると、もとに もどる', TILT, 17)}`);

  // ---------- でんちの しゅるい ----------
  {
    const aa = (x, y, r) => at(x, y, r, 1, `<rect x="-30" y="-8" width="58" height="16" rx="3" fill="#d5dadb"/><rect x="-30" y="-8" width="44" height="16" rx="3" fill="#6a98bd"/><rect x="-30" y="-6" width="58" height="4" rx="2" fill="${WHITE}" opacity=".5"/><rect x="28" y="-3.500" width="4" height="7" rx="1.500" fill="#93a3aa"/>`);
    const lead = (x, y) => `<path d="M${x + 58} ${y - 5}q16 -2 14 14t16 16M${x + 58} ${y + 5}q8 2 8 12t16 14" stroke="${RED}" stroke-width="2.500" fill="none"/><path d="M${x + 58} ${y + 5}q8 2 8 12t16 14" stroke="${INK}" stroke-width="2.500" fill="none"/>`;
    add('exit-batt-nimh', '320 256', 'でんちはニッケルすいそでんち。たん3のじゅうでんち2ほんぶんほどのでんあつ。まえはニッケルカドミウムでんちだった', `
    ${bg(256, '#d9b98d')}<path d="M0 52H320M0 108H320M0 164H320" stroke="#c9a677" stroke-width="2.500"/>${mt('M12 34H168V150H12Z', '#a9865a').replace('/>', ' opacity=".35"/>')}<rect x="8" y="28" width="156" height="118" rx="8" fill="#5f9f7f"/><rect x="8" y="28" width="156" height="113" rx="8" fill="#79b796"/><rect x="180" y="28" width="132" height="118" rx="8" fill="#a99a86"/><rect x="180" y="28" width="132" height="113" rx="8" fill="#c0b29d"/>
    ${lead(66, 76)}${shadow(72, 98, 58, 5)}${batt(68, 78, 1.1)}${shadow(246, 98, 50, 5)}${batt(244, 78, 1, ['#8a7a69', '#b3a390', '#6b5a4c'])}<path d="M190 56L300 102" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>
    ${tg(86, 28, 'いま', null, null, 14.5)}${tg(246, 28, 'まえ', null, null, 14.5)}${B(86, 130, 'ニッケルすいそ', INK, 16)}${B(246, 130, 'ニッケルカドミウム', INK, 13)}
    ${shadow(56, 192, 40, 4)}${aa(50, 170, 0)}${aa(56, 188, 0)}${T(206, 176, 'たん3の じゅうでんち', 14.5, INK, 'middle', 700)}${T(206, 196, '2ほんぶん くらいの でんあつ', 14.5, INK, 'middle', 700)}
    ${cap(256, 210, 'くりかえし じゅうでん できる でんち', TILT, 16.5)}`);
  }

  // ---------- 20ぷんと 60ぷん ----------
  {
    const rm = (x, y, w, h, s = 0.42) => box(x, y, w, h, '#f6eed9') + door(x + w / 2 - 7, y + h - 22, 14, 22) + sign(x + w / 2, y + h - 22 - 12 * s * 2.3, s);
    add('exit-20-60', '320 268', 'ふつうのたてものは20ぷんいじょう、おおきなたてものやちかがい、ちかのえきは60ぷんいじょうひかる', `
    ${bg(268, '#cfe6ee')}${cloud(300, 122, 0.5)}${box(0, 146, 320, 72, '#a98a63')}${box(0, 146, 320, 8, '#8f979a')}
    ${box(18, 88, 84, 58, '#d9a878')}${box(18, 88, 8, 58, '#c08d5c')}${box(14, 82, 92, 8, '#a5704a')}${[34, 74].map(x => box(x, 96, 20, 14, '#bfe0ec')).join('')}${rm(38, 113, 44, 33, 0.4)}
    ${box(126, 14, 76, 132, '#8fa9bb')}${box(126, 14, 10, 132, '#728fa3')}${mt([...Array(7)].map((_, j) => [...Array(4)].map((_, i) => `M${141 + i * 15} ${21 + j * 13}h10v8h-10z`).join('')).join(''), '#dcebee')}${rm(139, 112, 54, 34, 0.4)}
    ${mt('M20 170h14v7h-14zM60 194h18v8h-18zM84 166h10v6h-10zM36 204h9v5h-9z', '#96774f')}${box(106, 156, 210, 42, '#7b6a58')}${rm(110, 159, 84, 35, 0.44)}${box(114, 172, 24, 22, '#c9634e')}${box(117, 176, 18, 9, '#bfe0ec')}${box(166, 172, 24, 22, '#e5b844')}${box(169, 176, 18, 9, '#bfe0ec')}${box(200, 159, 112, 35, '#f6eed9')}${rm(200, 159, 46, 35, 0.44)}<rect x="250" y="164" width="62" height="26" rx="4" fill="#5f97c4"/>${[256, 274, 292].map(x => box(x, 169, 13, 10, '#dcebee')).join('')}${box(250, 183, 62, 3, WHITE)}<path d="M262 190v2M300 190v2" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
    ${clock(60, 54, 23, 20)}${clock(272, 54, 27, 60)}${tg(64, 18, '20ぷん いじょう', null, null, 13.5)}${tg(260, 100, '60ぷん いじょう', null, null, 13)}${tg(152, 207, 'ちかがい', null, null, 12.5)}${tg(258, 207, 'ちかの えき', null, null, 12.5)}
    ${box(0, 218, 128, 50, NAVY)}${box(128, 218, 192, 50, TILT)}${B(64, 248, 'ふつう：20ぷん', WHITE, 15)}${B(224, 248, 'おおきい・ちか：60ぷん', WHITE, 15.5)}`);
  }

  // ---------- 7.5メートル ごと ----------
  {
    const o = { w: 1, fr: '', g: '#1f8f5c', wc: '#dcffb4' }, S = (x, f = 1) => `<ellipse cx="${x}" cy="150" rx="36" ry="25" fill="#c8f59a" opacity=".16"/><ellipse cx="${x}" cy="150" rx="29" ry="18" fill="#c8f59a" opacity=".22"/>` + sign(x, 150, 0.64, { ...o, f });
    add('glow-7-5m', '320 252', 'こうきどのちっこうしきのひょうしきを、ゆかのちかくに7.5メートルごとと、まがりかどにならべる', `
    ${bg(252, '#2b3950')}${box(0, 0, 320, 14, '#1c2638')}${box(0, 170, 320, 40, '#1f2a3b')}${box(0, 166, 320, 5, '#46566f')}
    ${mt('M226 14H262V170H226Z', '#18212f')}${mt('M226 14H238L244 24V160L238 170H226Z', '#3a4a64')}${mt('M226 170H262L252 160H244Z', '#26324a')}${box(238, 24, 24, 136, '#141c29')}${mt('M262 14H320V170H262Z', '#324159')}${[50, 160].map(x => `<rect x="${x}" y="12" width="44" height="6" rx="2" fill="#56627e"/>`).join('')}
    ${S(28)}${S(112)}${S(196)}${S(292, -1)}
    ${dh(28, 112, 112, '#ffd97a')}${dh(112, 196, 112, '#ffd97a')}<path d="M28 118V136M112 118V136M196 118V136" stroke="#ffd97a" stroke-width="1.500" stroke-dasharray="3 3"/>${B(70, 98, '7.5メートル', GOLD, 12.5)}${B(154, 98, '7.5メートル', GOLD, 12.5)}${tg(272, 60, 'まがりかど', 292, 136, 13, '#8a6a1f')}
    ${back(154, 208, 1.5, { top: '#4a6d86', bottom: '#2b3647', hair: '#33302d', skin: '#b59c86' })}
    ${cap(252, 210, 'ゆかの ちかくに ならべる', TILT, 18)}`);
  }

  // ---------- てんけん スイッチ ----------
  add('exit-check-switch', '320 256', 'はこのよこのてんけんスイッチをおしているあいだ、でんちでひかる。ひもをひくしきもある', `
    ${bg(256, '#e6e2d4')}${box(160, 0, 160, 210, '#dde5e4')}${CEIL()}${box(0, 196, 320, 16, '#c2b294')}${box(0, 192, 320, 5, '#a99a7c')}
    ${glow('exit-check-switch-a', 62, 72, 78, 56)}${glow('exit-check-switch-b', 252, 60, 76, 56)}${sign(62, 72, 1.15)}${btn(109, 72, 1.3)}<path d="M212 88V122" stroke="#8a7a69" stroke-width="2.500"/>${sign(252, 60, 1.15)}<circle cx="212" cy="125" r="4.500" fill="${WHITE}" stroke="#8a7a69" stroke-width="1.500"/>
    ${shadow(136, 198, 24, 3)}${steps(136, 198, 78)}${stand([136, 116], 1.35, { ...MAN, flip: -1, armN: [[1, -13], [8, -13], [16.5, -13.500]] })}
    ${shadow(190, 200, 22, 3)}${steps(190, 200, 22)}${stand([190, 174], 1.35, { ...MAN, top: '#c98a5a', head: -10, armN: [[1, -13], [9, -13], [16, -17.500]] })}
    ${tg(42, 132, 'ボタン', 107, 80, 14.5)}${tg(262, 134, 'ひも', 213, 108, 14.5)}${box(158, 0, 4, 212, WHITE)}
    ${band2(256, 210, 'おして いる あいだ でんちで ひかる', 'ひもを ひく しきも ある', TILT, 16.5)}`);

  // ---------- じこ てんけん ----------
  add('exit-self-check', '320 270', 'じこてんけんスイッチを3びょうながおしすると、20ぷんでんちだけでひかれるかためし、おわるともとにもどる。3かげつに1かいじどうでてんけんするものもある', `
    ${bg(270, '#e6e2d4')}${box(107, 0, 107, 186, '#33415a')}${box(214, 0, 106, 186, '#efe6d3')}
    ${sign(12, 66, 1.7, { f: 1 })}${btn(82, 72, 2.2)}${mt('M107 58Q98 62 91 66Q86 69 88 74Q90 79 96 78L107 78Z', SK)}${mt('M107 72L92 77Q94 79 98 78L107 80Z', '#e0ae88')}${clock(54, 146, 27, 3, RED)}${tg(54, 15, 'スイッチ', 81, 64, 13)}
    ${glow('exit-self-check-g', 160, 58, 54, 46, '#8fe8b8', 0.8)}${sign(160, 58, 1.1)}${batt(160, 104, 0.6)}${clock(160, 146, 27, 20)}
    ${box(214, 0, 106, 8, '#fffdf0')}${mt('M232 8L222 186H312L302 8Z', '#fff8dd')}${sign(267, 58, 1.1)}${ok(267, 142, 22)}
    <path d="M100 128l12 9l-12 9zM207 128l12 9l-12 9z" fill="${CH}" stroke="${CH}" stroke-width="3" stroke-linejoin="round"/>
    ${box(0, 182, 107, 54, '#a84c39')}${box(107, 182, 107, 54, NAVY)}${box(214, 182, 106, 54, TILT)}${B(53, 204, '3びょう', GOLD, 16.5)}${B(53, 226, 'ながおし', WHITE, 15)}${B(160, 204, '20ぷん', GOLD, 16.5)}${B(160, 226, 'でんちで ひかる', WHITE, 13)}${B(267, 204, 'おわると', GOLD, 15.5)}${B(267, 226, 'もとに もどる', WHITE, 14.5)}
    ${box(0, 236, 320, 34, PLUM)}${B(160, 258, '3かげつに 1かい じどうで ためす ものも', WHITE, 14)}`);

  // ---------- 6かげつ ごと ----------
  {
    const cell = (m, x, y) => `<rect x="${x}" y="${y}" width="34" height="46" rx="4" fill="${m % 6 === 1 ? '#79b796' : '#f4ecd8'}"/><rect x="${x}" y="${y}" width="34" height="17" rx="4" fill="${m % 6 === 1 ? TILT : '#c9634e'}"/>${T(x + 17, y + 13, m, 13, WHITE, 'middle', 700)}${m % 6 === 1 ? ok(x + 17, y + 32, 9.5) : `<path d="M${x + 7} ${y + 24}h20M${x + 7} ${y + 31}h20M${x + 7} ${y + 38}h13" stroke="#cfc09f" stroke-width="2.500" stroke-dasharray="3 2.500"/>`}`;
    add('exit-check-6months', '320 250', 'ほうりつできまったてんけんは6かげつごと', `
    ${bg(250, '#dbe5df')}${box(0, 188, 320, 20, '#c2b294')}${box(0, 184, 320, 5, '#a99a7c')}
    ${mt('M84 14H316V182H84Z', '#2a2924').replace('/>', ' opacity=".12"/>')}<rect x="80" y="10" width="232" height="168" rx="6" fill="#fffdf8"/><rect x="80" y="10" width="232" height="27" rx="6" fill="${NAVY}"/>${B(196, 29, '1ねん（12かげつ）', WHITE, 14.5)}
    ${[...Array(12)].map((_, i) => cell(i + 1, 88 + (i % 6) * 37, i < 6 ? 43 : 126)).join('')}
    <path d="M105 92V122M98 113l7 9l7 -9" stroke="${TILT}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${B(214, 113, '6かげつ すすむと また てんけん', TILT, 12.5)}
    ${shadow(42, 204, 22, 3)}${stand([40, 202], 1.8, { ...MAN, head: -6, armN: [[1, -13], [9, -15], [18, -19]] })}${at(47, 142, 8, 1, box(-8, -10, 17, 22, '#a97b55') + box(-6, -7, 13, 17, WHITE) + `<path d="M-3 -3h8M-3 1h8M-3 5h5" stroke="${TILT}" stroke-width="1.500"/>`)}
    ${tg(42, 48, 'てんけん', 90, 66, 13)}
    ${cap(250, 206, '6かげつ ごとに しらべる', TILT, 18)}`);
  }

  // ---------- こうかんの めやす ----------
  {
    const X = y => 26 + 22 * y;
    add('exit-replace-years', '320 252', 'こうかんのめやすは、でんちが4から6ねん、きぐが8から10ねん', `
    ${bg(252, '#ece4d3')}${CEIL()}${box(0, 146, 320, 62, '#cdb78f')}${box(0, 142, 320, 5, '#a99a7c')}${box(0, 154, 320, 20, '#b99b76')}${box(X(4), 154, 44, 20, '#3f8f5a')}${box(X(8), 154, 44, 20, ORG)}
    <path d="${[0, 2, 4, 6, 8, 10, 12].map(y => `M${X(y)} 150V178`).join('')}" stroke="${WHITE}" stroke-width="2.500"/>${[0, 2, 4, 6, 8, 10, 12].map(y => T(X(y), 193, `${y}ねん`, 12, INK, 'middle', 700)).join('')}
    <path d="M${X(4)} 124V152M${X(6)} 124V152" stroke="#3f8f5a" stroke-width="2" stroke-dasharray="3 3"/><path d="M${X(8)} 124V152M${X(10)} 124V152" stroke="#b5702a" stroke-width="2" stroke-dasharray="3 3"/>
    ${batt(X(5), 110, 0.62)}${glow('exit-replace-years-g', X(9), 98, 58, 42)}${sign(X(9), 98, 0.95)}
    ${shadow(32, 150, 18, 3)}${stand([28, 149], 1.45, { ...MAN, happy: true, armN: [[1, -13], [7, -8], [14, -6]], legN: [[1, 0], [5, 8], [7, 17]], legF: [[-1, 0], [-4, 9], [-7, 16]], ex: '<path d="M10 -4H26V8H10Z" fill="#c9634e"/><path d="M10 0H26V3H10Z" fill="#a84c39"/><path d="M14 -4Q18 -9 22 -4" stroke="#3a3833" stroke-width="2" fill="none"/>' })}
    ${tg(112, 44, 'でんち 4〜6ねん', X(5), 101, 13)}${tg(244, 44, 'きぐ 8〜10ねん', X(9), 78, 13)}
    ${cap(252, 204, 'ほうりつの ぎむでは なく めやす', NAVY, 17)}`);
  }

  // ---------- あかりの うつりかわり ----------
  {
    const R = [['1960ごろ', ['でんきゅう（10ワット）'], '#6b4f3c'], ['〜1975ごろ', ['けいこうとう。ていでんは', 'まめでんきゅう 3こが 20ぷん'], '#5c5a40'], ['1974〜', ['ちゅうがた・おおがたの', 'けいこうとう'], '#47604f'], ['1994', ['うすくて あかるい', 'こうきど ゆうどうとう'], '#35606a'], ['いま', ['エルイーディー'], '#36506b']];
    const fr = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#8fa0a8"/><rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" rx="2" fill="#e8f3df"/>`, tube = (x, y, w) => `<rect x="${x}" y="${y - 4}" width="${w}" height="8" rx="3" fill="${WHITE}"/><rect x="${x}" y="${y + 1}" width="${w}" height="3" rx="1.500" fill="#cfe3ea"/><rect x="${x - 3}" y="${y - 4.500}" width="6" height="9" rx="1.500" fill="#74848c"/><rect x="${x + w - 3}" y="${y - 4.500}" width="6" height="9" rx="1.500" fill="#74848c"/>`;
    const sq = y => at(60, y - 5, 0, 0.98, `<rect x="-24" y="-23" width="48" height="46" rx="3" fill="#a9b8be"/><rect x="-21.500" y="-20.500" width="43" height="41" rx="2" fill="${G}"/><path d="M5 15.500V-13H17V15.500" stroke="${WHITE}" stroke-width="3.500" fill="none"/><g transform="translate(-8 2.500) scale(.82)">${RUN(WHITE)}</g>`);
    const art = [y => fr(26, y - 13, 68, 26) + `<circle cx="60" cy="${y}" r="17" fill="#ffe08a" opacity=".45"/><circle cx="62" cy="${y}" r="7.500" fill="#ffd34d"/><circle cx="60" cy="${y - 2}" r="3" fill="${WHITE}"/><rect x="45" y="${y - 4}" width="11" height="8" rx="1.500" fill="#8a7a69"/>`,
      y => fr(14, y - 15, 92, 31) + tube(24, y - 5, 72) + [42, 60, 78].map(x => `<circle cx="${x}" cy="${y + 7}" r="3.300" fill="#ffd34d"/>`).join(''),
      y => fr(6, y - 21, 108, 40) + tube(16, y - 10, 88) + tube(16, y + 6, 88),
      y => glow('exit-light-history-a', 60, y, 48, 34) + sq(y) + `<rect x="38" y="${y + 21}" width="44" height="4" rx="2" fill="${WHITE}"/>`,
      y => glow('exit-light-history-b', 60, y, 48, 34) + sq(y) + mt([0, 1, 2, 3, 4, 5].map(i => `M${40 + i * 7} ${y + 20}h5v5h-5z`).join(''), '#ffcf3a')];
    add('exit-light-history', '320 310', 'ゆうどうとうのあかりのうつりかわり。でんきゅう、けいこうとう、こうきどゆうどうとう、エルイーディー', `
    ${R.map(([yr, t, c], i) => { const y = i * 62; return box(0, y, 320, 62, c) + box(0, y, 120, 62, INK).replace('/>', ' opacity=".18"/>') + art[i](y + 31) + T(130, y + (t.length > 1 ? 20 : 27), yr, 15.5, GOLD, 'start', 700) + t.map((s, j) => T(130, y + (t.length > 1 ? 37 + j * 17 : 46), s, 13, WHITE, 'start', 700)).join(''); }).join('')}
    ${mt([1, 2, 3, 4].map(i => `M112 ${i * 62 - 6}h16l-8 11z`).join(''), GOLD)}`);
  }

  // ---------- 1ねんの でんきだい ----------
  {
    const coins = (x, y, h) => { const n = Math.max(1, Math.round(h / 7)), t = h / n; return [...Array(n)].map((_, i) => box(x - 24, n1(y - t * (i + 1)), 48, n1(t), i % 2 ? '#d9a63c' : '#e5b844') + box(x - 24, n1(y - t * (i + 1)), 48, 1.5, '#f6dc8e') + box(x + 14, n1(y - t * (i + 1)), 10, n1(t), '#b98a2a').replace('/>', ' opacity=".5"/>')).join(''); };
    add('exit-yen-per-year', '320 256', '1ねんじゅう24じかんひかるので、けいこうとうはでんきだいがやく6250えん、エルイーディーはやく730えん', `
    ${bg(256, '#e4e6da')}${CEIL('#c9ccb9')}${box(160, 0, 160, 186, '#d7e6df')}${box(160, 0, 160, 12, '#f8f4e8')}${box(0, 178, 320, 12, '#b9a27a')}${box(0, 178, 320, 3, '#d3bf98')}
    ${sign(52, 92, 0.98)}${box(14, 118, 76, 8, '#5d6c75')}<rect x="18" y="126" width="68" height="8" rx="4" fill="${WHITE}"/>${box(18, 131, 68, 3, '#cfe3ea')}${sign(212, 92, 0.98)}${box(174, 118, 76, 5, '#5d6c75')}${mt([...Array(9)].map((_, i) => `M${178 + i * 8} 123h5v4h-5z`).join(''), '#ffcf3a')}
    ${coins(126, 178, 125)}${coins(284, 178, 14.6)}
    ${tg(98, 36, 'やく 6250えん', null, null, 14.5, RED)}${tg(260, 146, 'やく 730えん', null, null, 14.5)}
    ${box(158, 0, 4, 190, WHITE)}${box(0, 186, 160, 34, '#a84c39')}${box(160, 186, 160, 34, TILT)}${B(80, 209, 'けいこうとう', WHITE, 16)}${B(240, 209, 'エルイーディー', WHITE, 16)}
    ${box(0, 220, 320, 36, NAVY)}${B(160, 243, '1ねん（8760じかん）の でんきだい', GOLD, 15.5)}`);
  }

  // ---------- みるだけ ----------
  add('exit-batt-look', '320 250', 'ゆうどうとうのよこやしたのはしに、ちいさなボタンやひもがあるかみる。おしたりひいたりしない', `
    ${bg(250, '#dfe8e6')}${CEIL('#c3cfcc')}${box(0, 176, 320, 32, '#b7b5a2')}${box(0, 172, 320, 5, '#969580')}
    ${glow('exit-batt-look-g', 190, 60, 112, 62)}${door(160, 106, 60, 68)}${sign(190, 60, 1.5)}${btn(251, 60, 1.6)}<path d="M146 94V118" stroke="#8a7a69" stroke-width="2.500"/><circle cx="146" cy="121" r="4.500" fill="${WHITE}" stroke="#8a7a69" stroke-width="1.500"/>
    <circle cx="251" cy="60" r="17" fill="none" stroke="${ORG}" stroke-width="3.500" stroke-dasharray="6 4"/><circle cx="146" cy="114" r="17" fill="none" stroke="${ORG}" stroke-width="3.500" stroke-dasharray="6 4"/>
    ${shadow(66, 204, 24, 4)}${stand([62, 202], 2.05, { ...KID, happy: true, head: -14, armN: [[1, -13], [3, -7], [5, -2]] })}
    ${tg(282, 106, 'ボタン？', 251, 70, 13.5)}${tg(108, 152, 'ひも？', 146, 126, 13.5)}${tg(62, 40, 'みるだけ', null, null, 17)}
    ${band2(250, 206, 'よこや したの はしを みて みよう', 'おさない・ひかない', TEAL, 17)}`);

  // むかしの じの ひょうじ（たて 1：よこ 3）。o は じの こさ
  const kj = (x, y, w, c = G, o = [1, 1, 1], fr = '#7d8d96') => { const h = w / 3, z = n1(h * 0.68); return `<rect x="${n1(x - w / 2 - 4)}" y="${n1(y - h / 2 - 4)}" width="${w + 8}" height="${n1(h + 8)}" rx="4" fill="${fr}"/><rect x="${n1(x - w / 2)}" y="${n1(y - h / 2)}" width="${w}" height="${n1(h)}" rx="2" fill="${c}"/>${['非', '常', '口'].map((k, i) => `<text x="${n1(x + (i - 1) * w * 0.27)}" y="${n1(y + z * 0.37)}" text-anchor="middle" style="fill:${WHITE};font:900 ${z}px 'Zen Kaku Gothic New',sans-serif"${o[i] < 1 ? ` opacity="${o[i]}"` : ''}>${k}</text>`).join('')}`; };
  const puff = (x, y, s, o = 0.5, c = '#d5d9da') => `<path transform="translate(${x} ${y}) scale(${s})" opacity="${o}" d="M-40 12Q-56 10 -52 -2Q-48 -13 -34 -9Q-28 -24 -10 -18Q2 -28 16 -16Q32 -22 38 -8Q54 -6 50 6Q46 14 32 12Z" fill="${c}"/>`;
  const FOR = { top: '#8a6bb0', bottom: '#5a5f70', hair: '#c9954e', ex: '<path d="M-6 -17H-12Q-15 -10 -12 -1H-6Z" fill="#b5702a"/><path d="M-6 -17H-12Q-13.500 -13 -13.500 -9H-6Z" fill="#d98a3c"/>' };
  const SUIT = { top: '#4a5a70', bottom: '#3d4a5c', hair: '#33302d', ex: '<path d="M2 -17.500L5.500 -17L5.600 -8Z" fill="#fffdf8"/><path d="M4 -16.500L5.500 -16L5.500 -9Z" fill="#c9634e"/>' };
  const card = (x, y, r, s, p) => at(x, y, r, s, `<rect x="-17" y="-20" width="36" height="42" rx="2" fill="#2a2924" opacity=".14"/><rect x="-18" y="-22" width="36" height="42" rx="2" fill="${WHITE}"/>${p}`);
  const paperSign = (x, y, r, s, o = {}) => at(x, y, r, 1, `<g opacity=".16"><path d="M${-40 * s} ${-23 * s}h${84 * s}v${51 * s}h${-84 * s}z" fill="#2a2924"/></g>${box(n1(-42 * s), n1(-26 * s), n1(84 * s), n1(52 * s), WHITE)}${sign(0, 0, s, { fr: '', ...o })}`);
  const globe = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5f97c4"/><g transform="translate(${x} ${y}) scale(${n1(r / 40 * 100) / 100})"><path d="M-30 -22Q-16 -38 0 -36Q2 -26 -8 -22Q-6 -10 -18 -6Q-22 4 -34 0Q-40 -10 -30 -22ZM-14 8Q0 4 2 16Q-4 32 -12 36Q-20 28 -20 18ZM12 -30Q30 -28 37 -10Q38 6 30 6Q26 -4 18 -2Q10 -10 14 -16ZM18 10Q30 10 30 20Q24 28 18 24Z" fill="#7fae7c"/></g><path d="M${n1(x - r * 0.75)} ${n1(y - r * 0.45)}A${n1(r * 0.87)} ${n1(r * 0.87)} 0 0 1 ${n1(x - r * 0.2)} ${n1(y - r * 0.85)}" stroke="${WHITE}" stroke-width="3" opacity=".5" fill="none" stroke-linecap="round"/>`;

  // ---------- あかい じ ----------
  add('exit-old-red', '320 262', '1960ねんだいには、あかいじにしろぬきで「ひじょうぐち」とかいたゆうどうとうもあった。1975ねんごろまでには、みどりのじにしろぬきのじになった', `
    ${bg(262, '#4d4048')}${box(0, 176, 160, 20, '#33292f')}${mt([0, 1, 2, 3, 4, 5].map(i => `M${i * 30 - 8} 0h15l-3 176h-9z`).join(''), '#5a4b54')}${box(0, 0, 160, 10, '#6b5a4c')}
    ${glow('exit-old-red-a', 96, 52, 78, 50, '#ff9c86', 0.6)}${door(74, 84, 44, 92, ['#5b3d2c', '#8a6449', '#6f4c33'])}${kj(96, 52, 84, '#c9402f', undefined, '#8a7a69')}${mt('M0 0H38Q34 80 16 104Q22 140 20 178H0Z', '#8f3f36')}${mt('M0 0H10V178H0ZM18 0H26Q24 70 12 100V60Z', '#a84c39')}
    ${stand([46, 188], 1.35, { top: '#7a6a4a', bottom: '#4a4f5c', hair: '#33302d', hat: 'bowl', hc: '#6b5a4c', head: -8 })}
    ${box(160, 0, 160, 196, '#e9e0cd')}${box(160, 0, 160, 12, '#f8f4e8')}${box(160, 176, 160, 20, '#c2b294')}${box(160, 172, 160, 5, '#a99a7c')}${glow('exit-old-red-b', 236, 52, 78, 46)}${door(214, 84, 44, 88)}${kj(236, 52, 84)}
    ${stand([290, 188], 1.35, { flip: -1, top: '#c98a5a', skirt: '#8a5f68', bottom: SK, long: true, hair: '#33302d', head: -8 })}
    ${box(158, 0, 4, 230, WHITE)}${box(0, 190, 160, 42, '#a84c39')}${box(160, 190, 160, 42, TILT)}${mt('M152 104h10v-8l14 13l-14 13v-8h-10z', CH)}${B(80, 208, '1960ねんだい', GOLD, 14.5)}${B(80, 226, 'あかい じ（えいがかん）', WHITE, 12.5)}${B(240, 208, '1975ねんごろまで', GOLD, 14.5)}${B(240, 226, 'みどりの じ', WHITE, 14)}
    ${box(0, 232, 320, 30, NAVY)}${B(160, 252, 'まだ えでは なく、じ だった', WHITE, 15.5)}`);

  // ---------- かんじと え ----------
  add('exit-kanji-vs-pictogram', '320 252', 'むかしはかんじで「ひじょうぐち」とかいてあった。かんじがよめないひともいる。えならみただけでわかる', `
    ${bg(252, '#e6dac2')}${box(160, 0, 160, 210, '#e0ebe4')}${box(0, 0, 320, 10, '#f8f4e8')}${box(0, 178, 160, 30, '#b99b76')}${box(160, 178, 160, 30, '#b7bdb0')}${box(0, 174, 160, 5, '#a07c55')}${box(160, 174, 160, 5, '#969e90')}
    ${glow('exit-kanji-vs-pictogram-a', 80, 50, 80, 42)}${glow('exit-kanji-vs-pictogram-b', 240, 50, 84, 52)}${kj(80, 50, 108)}${sign(240, 52, 1.35)}
    ${[0, 160].map(x => shadow(x + 50, 200, 18, 3) + shadow(x + 112, 200, 20, 3)).join('')}
    ${stand([46, 198], 1.3, { ...KID, head: -12, armN: [[1, -13], [6, -11], [8, -18]] })}${stand([116, 198], 1.75, { ...FOR, flip: -1, head: -8, armN: [[1, -13], [6, -11], [8, -18]] })}${q(30, 112, 11)}${q(136, 90, 11)}
    ${stand([206, 198], 1.3, { ...KID, happy: true, head: -12, armN: [[1, -13], [7, -17], [11, -24]] })}${stand([276, 198], 1.75, { ...FOR, flip: -1, happy: true, head: -8, armN: [[1, -13], [7, -17], [11, -22]] })}
    ${box(158, 0, 4, 252, WHITE)}${box(0, 204, 160, 48, BRN)}${box(160, 204, 160, 48, TILT)}${box(158, 204, 4, 48, WHITE)}${B(80, 224, 'むかし（かんじ）', GOLD, 14.5)}${B(80, 243, 'よめない ひとも いる', WHITE, 13.5)}${B(240, 224, 'え', GOLD, 15)}${B(240, 243, 'みただけで わかる', WHITE, 14)}`);

  // ---------- けむりの じっけん ----------
  add('exit-smoke-kanji', '320 252', 'うすいけむりのなかでは「ひ」「じょう」のじがみえなくなった。えのマークならわかる', `
    ${bg(252, '#d5e0e3')}${box(0, 0, 320, 10, '#f0f3f0')}${box(0, 176, 320, 34, '#a7b0ac')}
    <rect x="8" y="20" width="304" height="116" rx="6" fill="#5d6c75"/><rect x="14" y="26" width="292" height="104" rx="3" fill="#8f9a9d"/>${box(157, 26, 6, 104, '#5d6c75')}${mt('M30 136h12v44h-12zM278 136h12v44h-12z', '#74848c')}
    ${kj(85, 74, 108, '#3f9a75', [0.13, 0.13, 0.62], '#83908f')}${sign(235, 74, 1.4, { fr: '#83908f', g: '#2f966c' })}
    ${puff(56, 66, 0.9, 0.5)}${puff(108, 60, 0.75, 0.24)}${puff(76, 104, 1.1, 0.4)}${puff(206, 66, 0.8, 0.28)}${puff(262, 74, 0.9, 0.3)}${puff(232, 108, 1.1, 0.42)}${puff(120, 114, 0.7, 0.4)}${mt('M14 26H306V130H14Z', '#dfe4e4').replace('/>', ' opacity=".1"/>')}${mt('M22 26H42L20 60V26Z', WHITE).replace('/>', ' opacity=".3"/>')}
    ${shadow(160, 204, 24, 3)}${stand([156, 202], 1.35, { top: '#eef3f4', coat: '#eef3f4', bottom: '#4a5a70', hair: '#33302d', head: -10, armN: [[1, -13], [7, -9], [11, -10]], ex: '<path d="M8 -16L17 -13L14 -2L5 -5Z" fill="#c39a6a"/><path d="M9 -14L15.500 -12L13 -4L7 -6Z" fill="#fffdf8"/>' })}
    ${tg(82, 154, 'じが きえる', null, null, 14.5)}${tg(238, 154, 'えは わかる', null, null, 14.5)}
    ${cap(252, 210, 'うすい けむりで ためした', PLUM, 18)}`);

  // ---------- 1974ねんの おおきさ ----------
  {
    const g = (x, w, h) => `<rect x="${x - 3}" y="${72 - h - 3}" width="${w + 6}" height="${h + 6}" rx="3" fill="#7d8d96"/>${box(x, 72 - h, w, h, G)}${box(x, 72 - h, w, n1(h * 0.3), '#3db583')}`;
    add('exit-1974-sizes', '320 268', '1974ねんのかいせいで、こがたにくわえて、ちゅうがた（20×60センチ）とおおがた（40×120センチ）ができた', `
    ${bg(268, '#e9e0cd')}${box(0, 0, 320, 14, '#f8f4e8')}${box(0, 14, 320, 4, '#d2c9b5')}${box(0, 206, 320, 16, '#c2b294')}${box(0, 202, 320, 5, '#a99a7c')}
    ${glow('exit-1974-sizes-a', 44, 60, 40, 28)}${glow('exit-1974-sizes-b', 126, 60, 54, 32)}${glow('exit-1974-sizes-c', 244, 52, 82, 44)}${g(26, 36, 12)}${g(96, 60, 20)}${g(184, 120, 40)}
    ${B(44, 98, 'こがた', INK, 14.5)}${B(126, 98, 'ちゅうがた', INK, 14.5)}${B(244, 98, 'おおがた', INK, 14.5)}${T(126, 115, '20×60センチ', 12.5, INK, 'middle', 700)}${T(244, 115, '40×120センチ', 12.5, INK, 'middle', 700)}
    ${box(196, 124, 96, 78, '#8d9ca4')}${box(201, 129, 42, 73, '#cfe6ee')}${box(245, 129, 42, 73, '#bfdbe5')}<path d="M239 160v16M249 160v16" stroke="#5d6c75" stroke-width="3" stroke-linecap="round"/>
    ${shadow(54, 214, 24, 3)}${shadow(120, 214, 20, 3)}${stand([50, 212], 1.75, { ...KID, happy: true, head: -10, armN: [[1, -13], [7, -16], [12, -23]] })}${stand([122, 212], 1.5, { ...BOY, happy: true, head: -10 })}
    ${box(0, 216, 320, 52, NAVY)}${B(160, 237, '1974ねん：ひろい たてものほど おおきく', GOLD, 14.5)}${B(160, 258, 'どれも よこが たての 3ばい', WHITE, 15.5)}`);
  }

  // ---------- きろくを しらべる ----------
  add('exit-myth-check', '320 262', 'かんじがよめなかったせいでなくなったひとがふえた、というはなしはたしかめられていない。きろくにあるりゆうは、けむりでじがきえることと、こどもやがいこくのひとにわからないこと', `
    ${bg(262, '#b98f62')}<path d="M0 46H320M0 104H320M0 162H320" stroke="#a87e52" stroke-width="2.500"/>
    ${at(76, 98, -3, 1, mt('M-60 -68H66V84H-60Z', '#2a2924').replace('/>', ' opacity=".18"/>') + box(-64, -72, 128, 152, '#f3e3b0') + mt('M-14 -80H14V-66H-14Z', '#d9b98d') + B(0, -36, 'よめなくて', INK, 14.5) + B(0, -15, 'ひがいが ふえた？', INK, 13.5) + q(0, 18, 20) + B(0, 64, 'たしかめられない', '#a84c39', 14))}
    ${mt('M154 24H316V186H154Z', '#2a2924').replace('/>', ' opacity=".18"/>')}<rect x="148" y="20" width="164" height="160" rx="4" fill="#4f6f8c"/>${box(153, 24, 154, 150, '#fffdf8')}${mt('M153 24H162V174H153Z', '#e6dfd0')}<path d="M168 98H300" stroke="#d9cfb8" stroke-width="2"/>
    ${kj(200, 45, 46, '#3f9a75', [0.16, 0.16, 0.6], '#83908f')}${puff(196, 44, 0.42, 0.55, '#b9c0c0')}${B(262, 49, '①', TILT, 18)}${B(233, 84, 'けむりで じが きえる', INK, 13)}
    ${person(188, 138, 0.8, { ...KID, mouth: 'M-1.600 -27h3.200' })}${person(214, 138, 0.88, { top: '#8a6bb0', bottom: '#5a5f70', hair: '#c9954e', mouth: 'M-1.600 -27h3.200' })}${q(236, 112, 9.5)}${B(262, 128, '②', TILT, 18)}${B(233, 153, 'こどもや がいこくの', INK, 12.5)}${B(233, 169, 'ひとに わからない', INK, 12.5)}${ok(302, 30, 11)}
    ${box(0, 204, 140, 58, BRN)}${box(140, 204, 180, 58, TILT)}${B(70, 239, 'いわれて いる こと', WHITE, 14)}${B(230, 239, 'きろくに ある こと', WHITE, 16)}`);

  // ---------- ぼしゅう ----------
  {
    const gr = `<g transform="translate(-1 1) scale(.95)">${RUN(G)}</g>`, id = [gr, `<path d="M-9 14V-14H9V14" stroke="${G}" stroke-width="4" fill="none"/><path d="M0 12V-4M-5 1l5 -6l5 6" stroke="${ORG}" stroke-width="3" fill="none"/>`, `<path d="M-11 0H9M1 -8L10 0L1 8" stroke="${G}" stroke-width="5" fill="none"/>`, `${box(-14, -16, 28, 30, G)}<g transform="scale(.8)">${RUN(WHITE)}</g>`, `<path d="M-13 12H-5V4H3V-4H11V-13" stroke="${BLU}" stroke-width="3.500" fill="none"/><circle cx="-6" cy="-6" r="4" fill="${G}"/>`, `<circle cy="-1" r="13" fill="${G}"/><path d="M-7 -1H6M1 -6l6 5l-6 5" stroke="${WHITE}" stroke-width="3" fill="none"/>`, `<g transform="translate(-6 2) scale(.7)">${RUN(RED)}</g><path d="M6 12V-10H14V12" stroke="${G}" stroke-width="3" fill="none"/>`];
    const P = [[28, 124, -9], [70, 116, 5], [112, 126, -4], [154, 116, 7], [198, 124, -6], [242, 116, 4], [288, 125, 9], [44, 166, 7], [90, 170, -6], [134, 164, 3], [178, 170, -8], [222, 165, 6], [268, 170, -4]];
    add('exit-contest', '320 262', '1978ねん、ぜんこくからえのマークのあんをぼしゅうし、3337てんがあつまった', `
    ${bg(262, '#dfe3d2')}${win(18, 14, 64, 48)}${box(0, 84, 320, 124, '#c39a6a')}${box(0, 84, 320, 6, '#d9b98d')}
    ${person(118, 104, 1.45, { ...SUIT, legs: false, top: '#7a6a4a', hair: '#33302d' })}${person(176, 104, 1.45, { legs: false, top: '#c98a5a', hair: '#33302d', long: true })}${box(80, 90, 140, 14, '#c39a6a')}
    ${mt('M234 34Q230 82 238 92H306Q314 80 306 34Z', '#a9865a')}${mt('M234 34Q230 82 238 92H262Q250 60 254 34Z', '#c39a6a')}<ellipse cx="270" cy="34" rx="37" ry="9" fill="#6f4c33"/>${[[250, 28, -14], [270, 24, 4], [290, 29, 15]].map(([x, y, r]) => at(x, y, r, 1, box(-10, -14, 20, 22, WHITE) + `<circle cy="-4" r="4" fill="${G}"/>`)).join('')}
    ${P.map(([x, y, r], i) => card(x, y, r, 1, id[i * 3 % 7])).join('')}
    ${box(0, 196, 320, 66, NAVY)}${B(160, 222, '1978ねん　3337この あん', GOLD, 20)}${B(160, 247, '（1979ねんと かく しりょうも）', WHITE, 13.5)}`);
  }

  // ---------- 5つの テスト ----------
  {
    const bm = ['.......##...######', '.......##...#....#', '....###.....#....#', '...#.####...#....#', '..#.###..#..#....#', '....##......#....#', '...#..#.....#....#', '.##....#....#....#'];
    const lb = (x, y, w, i, s, c) => box(x, y, w, 26, c) + `<circle cx="${x + 15}" cy="${y + 13}" r="9.500" fill="${CH}"/>${B(x + 15, y + 18, i, INK, 13.5)}${B(n1(x + (w + 24) / 2), y + 18, s, WHITE, 13.5)}`;
    add('exit-five-tests', '320 284', 'いちばんよいあんをえらぶために、ずけいのあらさ、デザイン、こころのいんしょう、ふつうのあかりでのみえかた、けむりのなかのみえかた、の5つのテストをした', `
    ${bg(284, '#e9e0cd')}${box(107, 0, 107, 96, '#c39a6a')}${box(214, 0, 106, 96, '#dbe5e8')}${box(0, 122, 160, 98, '#efe3c4')}${box(160, 122, 160, 98, '#8f9a9d')}
    ${box(13, 26, 81, 48, '#7d8d96')}${box(17, 30, 73, 40, G)}${mt(bm.map((r, j) => [...r].map((c, i) => c === '#' ? `M${17 + i * 4} ${34 + j * 4}h4v4h-4z` : '').join('')).join(''), WHITE)}
    ${paperSign(152, 48, -5, 0.86)}${at(196, 50, 24, 1, box(-3, -26, 6, 40, '#e5b844') + mt('M-3 14H3L0 23Z', '#f3cfae') + box(-3, -30, 6, 6, '#c9634e'))}
    ${sign(286, 28, 0.7)}${stand([240, 96], 1.2, { ...KID, happy: true, head: -8 })}<path d="M286 78Q270 66 274 58Q280 51 286 60Q292 51 298 58Q302 66 286 78Z" fill="#e58f86"/>
    ${box(0, 214, 160, 8, '#c2b294')}<path d="M54 122V138" stroke="#7d6f60" stroke-width="2.500"/>${mt('M40 150Q54 126 68 150Z', '#8f3f36')}${mt('M42 150H66L106 220H2Z', '#fff3b8').replace('/>', ' opacity=".75"/>')}${sign(56, 178, 0.95)}${stand([132, 217], 1.3, { ...GRN, flip: -1, armN: [[1, -13], [6, -8], [10, -9]] })}
    ${sign(222, 172, 1.05, { fr: '#83908f', g: '#2f966c' })}${stand([298, 219], 1.3, { ...SUIT, flip: -1, armN: [[1, -13], [6, -8], [10, -9]] })}${puff(196, 162, 0.7, 0.42)}${puff(240, 180, 0.8, 0.36)}${puff(214, 204, 1, 0.45)}${puff(260, 142, 0.7, 0.4)}
    ${lb(0, 96, 107, 1, 'あらさ', NAVY)}${lb(107, 96, 107, 2, 'デザイン', TEAL)}${lb(214, 96, 106, 3, 'いんしょう', PLUM)}${lb(0, 220, 160, 4, 'ふつうの あかり', BRN)}${lb(160, 220, 160, 5, 'けむりの なか', '#a84c39')}
    <path d="M107 0V122M214 0V122M160 122V246" stroke="${WHITE}" stroke-width="3"/>${box(0, 246, 320, 38, TILT)}${B(160, 271, '5つの テストで えらぶ', WHITE, 17.5)}`);
  }

  // ---------- 58この あん ----------
  add('exit-58-drafts', '320 262', 'えらばれたあんをもとに、おおたゆきおが58てんのあんをつくり、1てんをえらんだ。あしさきのかげとかべのかげがちかすぎないよう、からだぜんたいをなおした', `
    ${bg(262, '#e2ddcf')}${box(0, 96, 320, 120, '#c39a6a')}${box(0, 96, 320, 6, '#d9b98d')}${box(10, 14, 34, 42, '#c9b78f')}${box(13, 17, 28, 36, '#fffdf8')}<circle cx="27" cy="32" r="8" fill="${CH}"/>
    ${person(82, 116, 1.75, { legs: false, top: '#4f7d6a', hair: '#33302d', arm: '<path d="M-6 -21.500L-9 -13L-5 -9M6 -21.500L10 -14L13 -10" stroke="#4f7d6a" stroke-width="3.600" fill="none" stroke-linecap="round"/><circle cx="14" cy="-9" r="1.900" fill="#f3cfae"/>' })}${box(50, 102, 66, 14, '#c39a6a')}
    ${[[36, 134, -14], [54, 130, -7], [78, 128, 2], [100, 132, 9], [40, 164, -8], [98, 164, 7], [68, 160, -2]].map(([x, y, r], i) => paperSign(x, y, r, 0.6, { g: ['#7fb89c', '#6aae8c', '#58a57f', '#48a078', '#6aae8c', '#48a078', '#2f966c'][i] })).join('')}
    ${mt('M138 128h10v-8l13 13l-13 13v-8h-10z', '#8a5218')}
    ${mt('M168 26H314V146H168Z', '#2a2924').replace('/>', ' opacity=".15"/>')}${box(164, 22, 148, 120, WHITE)}<rect x="170" y="30" width="136" height="78" rx="4" fill="${G}"/>${mt('M170 38L182 44V102L170 108Z', WHITE)}${mt('M197 98H222L214 104H190Z', WHITE)}<g transform="translate(219 69) scale(1.900)">${RUN(WHITE)}</g><path d="M256 100V40H292V100" stroke="${WHITE}" stroke-width="7" fill="none"/>
    ${tg(202, 127, 'かべの かげ', 177, 90, 11.5)}${tg(273.5, 127, 'あしの かげ', 215, 101, 11.5)}${tg(238, 164, 'えらんだ 1こ', null, null, 14)}${tg(72, 192, '58この あん', null, null, 13.5)}
    ${band2(262, 210, 'あしと かべの かげが', 'ちかすぎない ように からだを なおす', TEAL, 16)}`);

  // ---------- マークの くみあわせ ----------
  add('exit-design-parts', '320 262', 'ひじょうぐちのマークは、はしるひと、でぐちのドア、やじるしをくみあわせている', `
    ${bg(262, '#d3e0dc')}${box(0, 0, 320, 12, '#f0f3ec')}${box(0, 12, 320, 4, '#b5c6c0')}${box(70, 12, 6, 40, '#8d9ca4')}${box(244, 12, 6, 40, '#8d9ca4')}${box(0, 200, 320, 10, '#a3ada6')}
    ${glow('exit-design-parts-g', 160, 104, 168, 92, WHITE, 0.8)}<rect x="20" y="50" width="280" height="110" rx="8" fill="#6f8089"/><rect x="20" y="50" width="280" height="104" rx="8" fill="#93a3aa"/><rect x="28" y="58" width="264" height="88" rx="4" fill="${G}"/>${box(28, 58, 264, 5, '#3db583')}
    <g transform="translate(86 106) scale(2.250)">${RUN(WHITE)}</g><path d="M136 138V72H180V138" stroke="${WHITE}" stroke-width="9" fill="none"/><path d="M208 105H266M246 82L269 105L246 128" stroke="${WHITE}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${tg(74, 182, 'はしる ひと', 80, 126, 14)}${tg(168, 182, 'ドア', 178, 128, 14)}${tg(250, 182, 'やじるし', 236, 107, 14)}${tg(160, 32, 'ことばが わからなくても つたわる', null, null, 13)}
    ${band2(262, 206, '1978ねん ぼしゅう 3337こ', '1982ねん けってい', TILT, 17)}`);

  // ---------- せかいの かいぎ ----------
  {
    const P = (x, y, c, f) => box(x, y, 160, 82, c) + box(x, y + 66, 160, 16, f), cp = (x, y, y1, s, c) => box(x, y, 160, 28, c) + B(x + 26, y + 19, y1, GOLD, 15.5) + B(x + 102, y + 19, s, WHITE, 12);
    const easel = (x, y, p, l) => `<path d="M${x - 14} ${y + 14}L${x - 20} ${y + 44}M${x + 14} ${y + 14}L${x + 20} ${y + 44}" stroke="#a97b55" stroke-width="3.500"/>${p}${T(x, y + 32, l, 11.5, INK, 'middle', 700)}`, un = (x, y) => box(x - 30, y - 18, 60, 36, WHITE) + `<path d="M${x - 27} ${y - 15}h54v30h-54z" stroke="#8a7a69" stroke-width="2" stroke-dasharray="4 3" fill="none"/>` + B(x, y + 8, '？', '#8a7a69', 21), L = { legs: false };
    add('exit-iso-race', '320 268', '1980ねんににほんのあんをアイエスオーにていあん。ソれんのあんにきまりかけていたが、1982ねんにソれんがとりさげ、1984ねんパリでせいしきなあんになり、1987ねんにせかいのきまりになった', `
    ${bg(268, NAVY)}${B(160, 20, 'せかいの かいぎで くらべた', WHITE, 16)}
    ${P(0, 30, '#e9e0cd', '#b99b76')}${easel(41, 54, sign(41, 54, 0.76), 'にほんの あん')}${easel(119, 54, un(119, 54), 'ソれんの あん')}
    ${P(160, 30, '#d5e0e3', '#9aa6a4')}${sign(204, 58, 0.86)}${shadow(286, 108, 20, 3)}${stand([288, 107], 1.15, { ...SUIT, top: '#7a6a4a', bottom: '#5a4f42', legN: [[1, 0], [5, 8], [7, 17]], legF: [[-1, 0], [-4, 9], [-7, 16]], armN: [[0, -13], [-5, -8], [-12, -8]] })}${un(256, 88)}
    ${P(0, 144, '#e6d6d8', '#a08a8a')}${box(8, 150, 40, 46, '#fffdf8')}${box(11, 153, 34, 40, '#bfe0ec')}${mt('M27.500 157H28.500L31 176L38 193H33Q28 184 23 193H18L25 176Z', '#8a7a69')}${sign(98, 166, 0.7)}${[[20, '#4a5a70', '#33302d'], [58, '#8f3f36', '#c9954e'], [98, '#5f9f7f', '#6b4a35'], [138, '#5b5276', '#8a7a69']].map(([x, t, h]) => person(x, 226, 1, { ...L, top: t, hair: h, arm: `<path d="M-6 -21L-8 -15L-2 -17M6 -21L8 -15L2 -17" stroke="${t}" stroke-width="3.600" fill="none" stroke-linecap="round"/><path d="M-1.500 -22V-16M1.500 -22V-16" stroke="#f3cfae" stroke-width="3" stroke-linecap="round"/><path d="M-6 -25l-2 -2M6 -25l2 -2" stroke="${CH}" stroke-width="1.500"/>` })).join('')}
    ${P(160, 144, '#cfe6ee', '#cfe6ee')}${globe(206, 185, 33)}${sign(270, 176, 0.95)}${sign(206, 186, 0.5)}${ok(302, 204, 11)}
    ${cp(0, 112, '1980', 'ていあん', '#6b4f3c')}${cp(160, 112, '1982', 'ソれんが とりさげ', PLUM)}${cp(0, 226, '1984', 'パリで はくしゅ', '#a84c39')}${cp(160, 226, '1987', 'せかいの きまり', TILT)}
    <path d="M160 30V254M0 142H320" stroke="${WHITE}" stroke-width="4"/>${mt('M154 64l12 9l-12 9zM154 178l12 9l-12 9z', CH)}${box(0, 254, 320, 14, NAVY)}`);
  }

  // ---------- かたちに した ひとたち ----------
  {
    const ic = (x, y, p) => `<rect x="${x - 13}" y="${y - 13}" width="26" height="26" rx="3" fill="${BLU}"/>${p}`;
    const R = [['1964', 'オリンピックの えもじ', '#6b4f3c', { top: '#5a5f70', hair: '#33302d' }, y => ic(262, y, `<g transform="translate(262 ${y + 2}) scale(.75)">${RUN(WHITE)}</g>`) + ic(292, y, `<path d="M284 ${y - 7}h13v8q0 6 -6.500 6t-6.500 -6zM297 ${y - 5}h4v6h-4M283 ${y + 9}h15" stroke="${WHITE}" stroke-width="2.200" fill="none"/>`)],
      ['1978', 'ぼしゅうと テスト', '#5c5a40', { top: '#eef3f4', hair: '#33302d' }, y => card(258, y + 1, -8, 0.85, `<g transform="scale(.9)">${RUN(G)}</g>`) + card(290, y + 1, 7, 0.85, `<path d="M-9 13V-14H9V13" stroke="${G}" stroke-width="4" fill="none"/>`) + puff(276, y + 12, 0.55, 0.65)],
      ['1979〜', 'おおたゆきおが ととのえる', '#47604f', { top: '#4f7d6a', hair: '#33302d' }, y => paperSign(276, y, -3, 0.7) + at(305, y - 2, 25, 0.8, box(-3, -18, 6, 28, '#e5b844') + mt('M-3 10H3L0 18Z', '#f3cfae'))],
      ['1982', 'しょうぼうちょうが さいよう', '#7a4038', { top: '#3d5570', hair: '#5a4334' }, y => glow('exit-people-g', 286, y, 34, 26) + sign(286, y, 0.68)],
      ['1987', 'せかいの きまり', '#35606a', { top: '#8a6bb0', hair: '#c9954e', long: true }, y => globe(276, y, 23) + sign(276, y + 1, 0.42)]];
    add('exit-people', '320 290', 'すこしずついまのかたちにしたひとたち。1964ねんとうきょうオリンピックのえもじ、ぼしゅうとテスト、おおたゆきおのデザイン、しょうぼうちょうのさいよう、アイエスオー', `
    ${R.map(([yr, s, c, o, a], i) => { const y = i * 58; return box(0, y, 320, 58, c) + box(0, y, 58, 58, WHITE).replace('/>', ' opacity=".16"/>') + person(29, y + 65, 1.25, { ...o, legs: false }) + box(0, y + 56, 320, 2, INK).replace('/>', ' opacity=".35"/>') + a(y + 28) + T(68, y + 24, yr, 17, GOLD, 'start', 700) + T(68, y + 44, s, 13, WHITE, 'start', 700); }).join('')}`);
  }

  // ---------- アメリカの きまり ----------
  {
    const EX = (x, y, s) => at(x, y, 0, s, `<rect x="-34" y="-17" width="68" height="34" rx="4" fill="#7d8d96"/>${box(-31, -14, 62, 28, WHITE)}<text y="9" text-anchor="middle" style="fill:#c9402f;font:900 24px system-ui,sans-serif">EXIT</text>`);
    add('exit-us-1911', '320 256', 'アメリカでは1911ねんのこうじょうのかじで、でぐちがわかりにくかった。1913ねんにいいんかいができ、1927ねんにでぐちのきまりができた', `
    ${bg(256, '#c9d3d6')}${box(0, 178, 107, 12, '#8f938c')}${mt('M14 44H76V180H14Z', '#c39a6a')}${mt('M76 44L98 54V180H76Z', '#97703f')}${mt('M10 38H78L102 49V55L78 45H10Z', '#e0c08e')}${mt([...Array(10)].map((_, j) => [...Array(4)].map((_, i) => `M${20 + i * 14} ${n1(51 + j * 11.5)}h9v7.500h-9z`).join('') + `M81 ${n1(55 + j * 11.4)}l5 2v6.500l-5 -1.500zM89 ${n1(58.5 + j * 11.3)}l5 2v6.500l-5 -1.500z`).join(''), '#53636d')}${box(40, 166, 14, 14, '#4a3a2c')}${puff(50, 30, 0.8, 0.75, '#9aa2a5')}${puff(74, 14, 0.6, 0.6, '#aeb5b7')}${puff(38, 48, 0.4, 0.6, '#aeb5b7')}
    ${box(107, 0, 107, 190, '#d9c8a5')}${box(107, 168, 107, 22, '#8a6449')}${win(134, 16, 52, 46)}<path d="M160 18V60" stroke="${WHITE}" stroke-width="3"/>${[[130, '#4a4f5c', '#6b4a35'], [160, '#5b4a3c', '#8a7a69'], [190, '#46586a', '#33302d']].map(([x, t, h]) => person(x, 142, 1.25, { legs: false, top: t, hair: h }) + `<path d="M${x - 3} 113L${x} 120L${x + 3} 113Z" fill="${WHITE}"/>`).join('')}<path d="M112 130H209L214 140H107Z" fill="#a97b55"/>${box(107, 140, 107, 8, '#6f4c33')}${box(118, 148, 7, 34, '#6f4c33')}${box(196, 148, 7, 34, '#6f4c33')}${mt('M124 132h14l2 5h-15zM153 132h14l1 5h-15zM183 132h14l3 5h-16z', WHITE)}
    ${box(214, 0, 106, 190, '#e4dcc8')}${box(214, 176, 106, 14, '#a08a63')}${door(246, 70, 42, 106, ['#6f4c33', '#a97b55', '#8d6544'])}${EX(267, 44, 1.15)}
    <path d="M107 0V256M214 0V256" stroke="${WHITE}" stroke-width="4"/>${box(0, 184, 107, 72, '#6b4f3c')}${box(107, 184, 107, 72, NAVY)}${box(214, 184, 106, 72, '#a84c39')}<path d="M107 184V256M214 184V256" stroke="${WHITE}" stroke-width="4"/>
    ${B(53, 202, '1911ねん', GOLD, 15.5)}${B(53, 218, 'こうじょうの かじ', WHITE, 11.5)}${B(53, 234, 'でぐちが', WHITE, 12)}${B(53, 249, 'わかりにくい', WHITE, 12)}${B(160, 204, '1913ねん', GOLD, 15.5)}${B(160, 224, 'いいんかいが', WHITE, 13)}${B(160, 243, 'できる', WHITE, 13)}${B(267, 204, '1927ねん', GOLD, 15.5)}${B(267, 224, 'でぐちの きまり', WHITE, 12.5)}${B(267, 243, '（えいごの もじ）', WHITE, 11.5)}`);
  }
})();
