// 場面の図：メラミンの コップ（つくりかた・れきし）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, person, add } = window.AHA_SCENE;
  const S = { l: '#d3dadc', b: '#a9b4b8', d: '#7f8c91', k: '#59656a' };
  const PK = ['#e2979c', '#efbabb', '#c57078', '#a9565f'], YL = ['#e5b844', '#f1d27c', '#c2932c', '#9f7620'], GR = ['#6faa8b', '#9cc7ae', '#4f8a6c', '#3f7058'], BL = ['#7aa6c8', '#a9c8de', '#5583a6', '#43698a'], AL = ['#c5c8c4', '#ebedea', '#999e9c', '#767c7b'], WT = ['#f3efe4', '#fffdf8', '#d3cbb9', '#b5ab96'];
  const GL = '#c3e0ea', GOLD = '#e5b844';
  // 幅を自分で決める名札（数字が多いとき）。引き出し線は何本でも
  const tg = (cx, cy, s, w, pts = [], size = 12) => `<g class="lb">${pts.map(([x, y]) => `<path d="M${cx} ${cy}L${x} ${y}" stroke="${INK}" stroke-width="1.3"/><circle cx="${x}" cy="${y}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`).join('')}<rect x="${cx - w / 2}" y="${cy - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(cx, cy + 4.3, s, size)}</g>`;
  const heat = (x, y, s = 1, c = '#d9694c') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0q-5 -6 0 -12q5 -6 0 -12" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const steam = (x, y, s = 1) => heat(x, y, s, '#fffdf8');
  // コップ・おわん（(x, y) は底のまんなか）
  const cup = (x, y, s, c = PK, deco = '', handle = true) => `<g transform="translate(${x} ${y}) scale(${s})">${handle ? `<path d="M19 -38C36 -42 36 -12 17 -13" stroke="${c[2]}" stroke-width="5" fill="none"/><path d="M19 -39C34 -42 34 -15 17 -15" stroke="${c[0]}" stroke-width="2.500" fill="none"/>` : ''}<path d="M-22 -48L-17 -3Q0 4 17 -3L22 -48Z" fill="${c[0]}"/><path d="M9 -44L7 0Q13 -1 17 -3L22 -48Z" fill="${c[2]}" opacity=".55"/><path d="M-17 -38L-13.500 -8" stroke="${c[1]}" stroke-width="3" stroke-linecap="round"/><ellipse cy="-48" rx="22" ry="6" fill="${c[1]}"/><ellipse cy="-47.500" rx="18.500" ry="4.200" fill="${c[3]}"/>${deco}</g>`;
  const bowl = (x, y, s, c = PK, soup = '', deco = '') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-11 -5H11L13 0Q0 3 -13 0Z" fill="${c[2]}"/><path d="M-32 -32C-31 -12 -18 -3 0 -3S31 -12 32 -32Z" fill="${c[0]}"/><path d="M14 -28C13 -14 8 -6 2 -3C19 -3 31 -12 32 -32Z" fill="${c[2]}" opacity=".5"/><path d="M-26 -23Q-23 -13 -15 -9" stroke="${c[1]}" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cy="-32" rx="32" ry="8" fill="${c[1]}"/><ellipse cy="-31.500" rx="28" ry="6" fill="${soup || c[3]}"/>${deco}</g>`;
  const flower = (x, y, s = 1, c = GOLD) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -5V5M-4.800 -1.500L4.800 1.500M-3 4L3 -4M3 4L-3 -4" stroke="${c}" stroke-width="4.200" stroke-linecap="round"/><circle r="2.400" fill="#c9634e"/></g>`;
  // かたの断面。(x, y) は合わせ目のまんなか、g はすきま
  const die = (x, y, s, g = 0, hot = true, c = PK) => {
    const h = (a, b) => `<circle cx="${a}" cy="${b}" r="6" fill="#f2b277" opacity=".6"/><circle cx="${a}" cy="${b}" r="3.600" fill="#d9583c"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-60" width="120" height="60" fill="${S.b}"/><rect x="-60" width="120" height="5" fill="${S.l}"/><path d="M44 5H60V60H44Z" fill="${S.d}" opacity=".5"/><path d="M-31 0H31L24 46H-24Z" fill="${S.k}"/><path d="M-31 0L-24 46H24L31 0H26L19.500 40H-19.500L-26 0Z" fill="${c[0]}"/><path d="M-24 46H24L25 40H-25Z" fill="${c[2]}"/>${hot ? h(-46, 18) + h(-46, 42) + h(46, 18) + h(46, 42) : ''}<g transform="translate(0 ${-g})"><path d="M-26 0H26L19.500 40H-19.500Z" fill="${S.b}"/><path d="M8 0H26L19.500 40H6Z" fill="${S.d}"/><path d="M-20 4L-15.500 34" stroke="${S.l}" stroke-width="3" stroke-linecap="round"/><rect x="-60" y="-26" width="120" height="26" fill="${S.b}"/><rect x="-60" y="-26" width="120" height="5" fill="${S.l}"/><path d="M44 -21H60V0H44Z" fill="${S.d}" opacity=".5"/>${hot ? h(-46, -11) + h(-16, -11) + h(16, -11) + h(46, -11) : ''}</g></g>`;
  };
  const ram = (x, y, w = 40) => `<rect x="${x - w / 2}" width="${w}" height="${y}" fill="${S.b}"/><rect x="${x - w / 2 + 5}" width="6" height="${y}" fill="${S.l}"/><rect x="${x + w / 2 - 12}" width="12" height="${y}" fill="${S.d}"/>`;
  const fac = (h, y, wall = '#dbe5e2', floor = '#beb49f') => `${bg(h, wall)}<rect y="${y}" width="320" height="${h - y}" fill="${floor}"/><rect y="${y}" width="320" height="4" fill="#9f9682"/>`;
  const win = (x, y, w, h, c = '#bfdbe6') => `<rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" fill="${WHITE}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><path d="M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}" stroke="${WHITE}" stroke-width="3"/>`;
  // 手（指先が原点、うでは右へのびる）
  const hand = (x, y, r, c = '#6a98bd', fx = 1, s = 1) => `<g transform="translate(${x} ${y}) scale(${fx * s} ${s}) rotate(${r})"><path d="M22 -9H90V11H22Z" fill="${c}"/><path d="M22 4H90V11H22Z" fill="#2a2924" opacity=".12"/><path d="M26 -8C14 -11 2 -9 -3 -5C-6 -2 -3 1 1 0L8 -1C3 3 0 6 2 8C5 11 14 10 26 9Z" fill="#f3cfae"/><path d="M8 -1L15 -2M4 8Q12 9 18 6" stroke="#dba883" stroke-width="1.600" fill="none" stroke-linecap="round"/></g>`;
  const clock = (x, y, r, a = 90) => { const q = a * Math.PI / 180, X = (r * 0.78 * Math.sin(q)).toFixed(1), Y = (-r * 0.78 * Math.cos(q)).toFixed(1), k = (r * 0.78).toFixed(1); return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#6f7f88"/><circle r="${r - 3}" fill="${WHITE}"/>${a < 360 ? `<path d="M0 0V-${k}A${k} ${k} 0 ${a > 180 ? 1 : 0} 1 ${X} ${Y}Z" fill="#f0b27a"/>` : `<circle r="${k}" fill="#f0b27a"/>`}<path d="M0 0V-${k}M0 0L${X} ${Y}" stroke="${INK}" stroke-width="2" stroke-linecap="round"/></g>`; };
  const check = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4f9272"/><path d="M${x - r * 0.45} ${y}l${r * 0.35} ${r * 0.38}l${r * 0.6} ${-r * 0.72}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  // 分子：[元素, x, y]、むすびつきは番号の組（3つめが 2 なら二重）
  const EC = { C: '#47443f', N: '#4f7fa8', O: '#c9634e', H: '#fffdf8' }, ER = { C: 4.6, N: 4.8, O: 4.8, H: 3 };
  const mol = (x, y, s, at, bo) => { let b = '', d = ''; const f = n => +n.toFixed(1);
    bo.forEach(([i, j, k]) => { const [, a, c] = at[i], [, e, g] = at[j]; b += `M${f(a)} ${f(c)}L${f(e)} ${f(g)}`; if (k) d += `M${f(a)} ${f(c)}L${f(e)} ${f(g)}`; });
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="${b}" stroke="#80776a" stroke-width="2.200"/>${d ? `<path d="${d}" stroke="#80776a" stroke-width="5"/><path d="${d}" stroke="#fbf1df" stroke-width="1.500"/>` : ''}${at.map(([e, a, c]) => `<circle cx="${f(a)}" cy="${f(c)}" r="${ER[e]}" fill="${EC[e]}"${e === 'H' ? ' stroke="#a89f90" stroke-width=".8"' : ''}/>`).join('')}</g>`; };
  // メラミン：わは C と N が 3つずつ、C の先に NH2 が 3つ。up='me' なら上の手に CH2OH がついた形
  const mela = (x, y, s, me) => { const at = [], bo = [], p = (r, a) => [r * Math.sin(a * Math.PI / 180), -r * Math.cos(a * Math.PI / 180)];
    for (let i = 0; i < 6; i++) { at.push([i % 2 ? 'N' : 'C', ...p(14, i * 60)]); bo.push([i, (i + 1) % 6, i % 2 ? 0 : 1]); }
    for (let i = 0; i < 3; i++) { const a = i * 120, n = at.length, [nx, ny] = p(27, a); at.push(['N', nx, ny]); bo.push([i * 2, n]);
      const h = t => { const [u, v] = p(9.5, a + t); at.push(['H', nx + u, ny + v]); bo.push([n, at.length - 1]); };
      h(-60); if (me && !i) { const k = at.length; at.push(['C', nx + 11, ny - 7], ['H', nx + 6, ny - 16], ['H', nx + 16, ny + 1.5], ['O', nx + 23, ny - 14], ['H', nx + 32, ny - 10]); bo.push([n, k], [k, k + 1], [k, k + 2], [k, k + 3], [k + 3, k + 4]); } else h(60); }
    return mol(x, y, s, at, bo); };
  const water = (x, y, s = 1) => mol(x, y, s, [['O', 0, 0], ['H', -6, 5], ['H', 6, 5]], [[0, 1], [0, 2]]);
  const formal = (x, y, s = 1) => mol(x, y, s, [['C', 0, 0], ['O', 12, 0], ['H', -5, -8], ['H', -5, 8]], [[0, 1, 1], [0, 2], [0, 3]]);

  add('mc-oxidize', '320 246', 'メタノールのじょうきを、くうきのさんそと、ぎん（600〜720ど）か、てつとモリブデン（250〜400ど）のしょくばいではんのうさせる', `
    ${bg(246, '#cfe2ea')}${cloud(278, 34, 0.8)}<path d="M214 170V74h22V170M250 170V94h34V170" fill="#b3c6cd"/><path d="M0 164H320V246H0Z" fill="#c3b596"/>
    <path d="M0 40H130V64H0ZM0 98H130V122H0ZM190 136H320V160H190Z" fill="#e9f2f3"/><path d="M0 40H130M0 64H130M0 98H130M0 122H130M190 136H320M190 160H320" stroke="${S.d}" stroke-width="3"/>
    <path d="M122 160h12v12h-12zM186 160h12v12h-12z" fill="${S.k}"/><rect x="116" y="18" width="88" height="148" rx="30" fill="${S.b}"/><path d="M184 26Q204 30 204 50V136Q204 160 184 165Z" fill="${S.d}"/><path d="M124 50V130" stroke="${S.l}" stroke-width="5" stroke-linecap="round"/>
    <rect x="132" y="32" width="56" height="120" rx="18" fill="#fbe3c4"/><rect x="132" y="106" width="56" height="22" fill="#8f979a"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${137 + i * 9.2}" cy="112" r="4.200" fill="#dfe4e5"/><circle cx="${137 + i * 9.2}" cy="121.500" r="4.200" fill="#c2cacc"/>`).join('')}
    ${[[34, 52], [88, 52]].map(([x, y]) => mol(x, y, 0.8, [['C', -4, 0], ['O', 8, 2], ['H', 14, -4], ['H', -13, 0], ['H', -6, -9], ['H', -4, 9]], [[0, 1], [1, 2], [0, 3], [0, 4], [0, 5]])).join('')}
    ${[[30, 110], [82, 110]].map(([x, y]) => mol(x, y, 0.9, [['O', -6, 0], ['O', 6, 0]], [[0, 1, 1]])).join('')}
    ${formal(222, 148, 0.85)}${formal(272, 148, 0.85)}${next(110, 52)}${next(108, 110)}${next(248, 148)}${next(300, 148)}${arrow(160, 98, 180, 26)}
    ${tag(52, 24, 'メタノール')}${tag(56, 82, 'くうきの さんそ')}${tag(260, 118, 'ホルムアルデヒド')}${tag(276, 72, 'しょくばい', 183, 112)}
    <rect x="8" y="182" width="136" height="54" rx="8" fill="#ddd2b8"/><rect x="176" y="182" width="136" height="54" rx="8" fill="#ddd2b8"/>
    <path d="M14 222l6 -14l9 -6l8 8l6 12z" fill="#b9c2c6"/><path d="M20 208l9 -6l2 9l-7 4z" fill="#eef2f3"/><path d="M31 211l6 -1l6 12h-9z" fill="#8f9b9f"/>
    ${[[188, 220], [200, 221], [194, 211]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="5" fill="#8a7568"/><ellipse cx="${x}" cy="${y - 1}" rx="2.500" ry="1.800" fill="#594a41"/>`).join('')}
    ${T(92, 204, 'ぎん', 13)}${T(93, 224, '600〜720ど', 13)}${T(160, 214, 'か', 14)}${T(259, 204, 'てつと モリブデン', 11.5)}${T(259, 224, '250〜400ど', 13)}`);

  {
    const d = 44, th = k => (k * 60 - 90) * Math.PI / 180, at = [], bo = [], P = (r, a) => [r * Math.cos(a), r * Math.sin(a)], R = Math.PI / 180;
    // 1つぶん：わ＋NH が 2本＋そとむき NH2。右むき
    for (let i = 0; i < 6; i++) { at.push([i % 2 ? 'N' : 'C', ...P(12, i * 60 * R)]); bo.push([i, (i + 1) % 6, i % 2 ? 0 : 1]); }
    [0, 120, 240].forEach((a, i) => { const [x, y] = P(24, a * R), n = at.length; at.push(['N', x, y]); bo.push([i * 2, n]); (a ? [a === 120 ? -60 : 60] : [60, -60]).forEach(t => { const [u, v] = P(9, (a + t) * R); at.push(['H', x + u, y + v]); bo.push([n, at.length - 1]); }); });
    const s = 0.66, unit = mol(0, 0, s, at, bo);
    const link = mol(0, 0, s, [['C', 0, 0], ['H', -9, 0], ['H', 9, 0]], [[0, 1], [0, 2]]);
    const D = d * Math.cos(Math.PI / 6);
    let net = ''; for (let k = 0; k < 6; k++) { const [x, y] = P(d + 6, th(k) + Math.PI / 6 * 0), a = (th(k) + Math.PI / 6); const h = (d + 6) * Math.cos(Math.PI / 6), q = [-Math.sin(a), Math.cos(a)], m = P(h, a), l = 10; net += `<path d="M${(m[0] - q[0] * l).toFixed(1)} ${(m[1] - q[1] * l).toFixed(1)}L${(m[0] + q[0] * l).toFixed(1)} ${(m[1] + q[1] * l).toFixed(1)}" stroke="#80776a" stroke-width="1.500"/><use href="#mc-bridge-l" transform="translate(${m.map(v => v.toFixed(1)).join(' ')}) rotate(${Math.round(a / R)})"/><use href="#mc-bridge-u" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${k * 60 - 90})"/>`; }
    add('mc-bridge', '320 250', 'メラミンのてにホルムアルデヒドがつき、ねっするとてとてがはしでつながり、りったいのあみのめになる。そのときみずがはずれる', `
      <defs><g id="mc-bridge-u">${unit}</g><g id="mc-bridge-l">${link}</g><g id="mc-bridge-n">${net}</g></defs>
      ${bg(250, '#f8dfc0')}<rect width="320" height="24" fill="${S.b}"/><rect y="20" width="320" height="4" fill="${S.d}"/><rect y="222" width="320" height="28" fill="${S.b}"/><rect y="222" width="320" height="4" fill="${S.l}"/>
      ${[30, 95, 160, 225, 290].map(x => `<circle cx="${x}" cy="10" r="6" fill="#d9583c"/><circle cx="${x}" cy="238" r="6" fill="#d9583c"/>`).join('')}
      ${mela(50, 124, 1.18, 1)}
      ${heat(108, 164, 0.9)}${heat(120, 164, 0.9)}${arrow(128, 122, 90, 20)}
      <use href="#mc-bridge-n" transform="translate(222 108) scale(.86)" opacity=".32"/><path d="M200 74L214 66M243 147L252 142M165 97L184 90" stroke="#80776a" stroke-width="1.500" opacity=".5"/><use href="#mc-bridge-n" transform="translate(202 122)"/>
      ${water(292, 88, 1.1)}${water(300, 118, 1.1)}${water(290, 148, 1.1)}
      ${tag(54, 200, 'てに くっつく')}${tag(168, 206, 'りったいの あみのめ')}${tag(262, 44, 'みずが はずれる', 292, 82)}`);
  }

  add('mc-look-layers', '320 216', 'コップのふちをよこからみる。なかまでいろがついていてすきとおっていない。そのうえに、とうめいなつやのそうがある', `
    ${bg(216, '#e6ecdc')}${person(270, 197, 2.5, { top: '#6a98bd', long: true, legs: false })}<rect y="164" width="320" height="52" fill="#cfa677"/><rect y="164" width="320" height="5" fill="#e3c197"/>
    ${shadow(182, 188, 34, 6)}${cup(180, 186, 1.45)}<path d="M258 121L216 117" stroke="#c97f3e" stroke-width="2" stroke-dasharray="4 4"/>
    <path d="M150 112L100 56V150Z" fill="${WHITE}" opacity=".6"/><circle cx="76" cy="102" r="54" fill="${WHITE}"/><clipPath id="mc-look-layers-c"><circle cx="76" cy="102" r="50"/></clipPath><g clip-path="url(#mc-look-layers-c)"><rect x="20" y="48" width="112" height="110" fill="#eef3ea"/><rect x="20" y="84" width="112" height="80" fill="${PK[0]}"/><rect x="20" y="70" width="112" height="15" fill="${GL}"/><path d="M20 72H132" stroke="${WHITE}" stroke-width="3"/><path d="M50 79L58 73M94 81L103 73" stroke="${WHITE}" stroke-width="2.500"/></g>
    ${tag(76, 30, 'とうめいな つや', 84, 78)}${tag(76, 184, 'いろの ついた なか', 70, 116)}${tag(252, 26, 'ふちを よこから')}`);

  add('mc-mk-weigh', '320 220', 'せいけいざいりょうのこなを、できあがりよりすこしおおめにはかる', `
    ${fac(220, 176, '#dbe5e2', '#c9a579')}${win(118, 24, 84, 44)}
    ${shadow(160, 196, 60, 7)}<path d="M112 190Q160 172 208 190V196H112Z" fill="#5d7d78"/><path d="M155 60H165L169 182H151Z" fill="#6f918b"/><path d="M161 60H165L169 182H162Z" fill="#54736e"/>
    <path d="M68 72L252 48" stroke="#8aa8a2" stroke-width="7" stroke-linecap="round"/><path d="M68 70L252 46" stroke="#b7ccc7" stroke-width="2"/><circle cx="160" cy="60" r="8" fill="${GOLD}"/><circle cx="158" cy="58" r="3" fill="#f1d27c"/>
    <path d="M68 72L30 142M68 72L106 142M252 48L216 118M252 48L288 118" stroke="${S.d}" stroke-width="1.600"/>
    <path d="M36 142Q50 112 68 108Q88 112 100 142Z" fill="#efbabb"/><path d="M72 109Q88 114 100 142H80Q84 122 72 109Z" fill="#dc9a9f"/>${[[56, 124], [66, 118], [74, 130], [50, 134], [62, 133], [88, 134]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.700" fill="${WHITE}"/>`).join('')}<path d="M24 140H112Q104 156 68 156T24 140Z" fill="${S.b}"/><path d="M24 140H112L110 144H26Z" fill="${S.l}"/>
    ${cup(250, 118, 1.05)}<path d="M208 116H296Q288 132 252 132T208 116Z" fill="${S.b}"/><path d="M208 116H296L294 120H210Z" fill="${S.l}"/>
    ${tag(56, 34, 'すこし おおめ', 62, 122)}${tag(262, 26, 'できあがり', 254, 92)}${tag(68, 176, 'こな')}${arrow(16, 146, 180, 16)}`);

  add('mc-mk-preheat', '320 212', 'はかったざいりょうを、さきにかわかしてあたためておく。かたまるじかんがみじかくなり、ふくれもへる', `
    ${fac(212, 172, '#e8e2d2', '#beb49f')}${shadow(96, 184, 84, 8)}
    <path d="M78 34V14H114V34" fill="${S.d}"/>${steam(88, 12, 0.5)}${steam(104, 12, 0.5)}<rect x="16" y="32" width="160" height="150" rx="8" fill="#6f918b"/><path d="M160 32H168Q176 32 176 40V174Q176 182 168 182H160Z" fill="#54736e"/><rect x="28" y="46" width="124" height="100" rx="6" fill="#46403a"/><rect x="33" y="51" width="114" height="90" rx="4" fill="#f9d6a4"/>
    <path d="M40 134h16l6 -5l8 10l8 -10l8 10l8 -10l8 10l8 -10l6 5h20" stroke="#d9583c" stroke-width="3.500" fill="none" stroke-linejoin="round"/>${heat(62, 80)}${heat(90, 80)}${heat(118, 80)}
    <path d="M48 112Q66 88 90 88T132 112Z" fill="#efbabb"/><path d="M98 88Q120 92 132 112H112Q112 98 98 88Z" fill="#dc9a9f"/><path d="M40 111H140L134 119H46Z" fill="${S.b}"/><path d="M40 111H140V114H41Z" fill="${S.l}"/>
    <circle cx="164" cy="66" r="5" fill="${GOLD}"/><circle cx="164" cy="84" r="5" fill="${WHITE}"/>${tag(96, 164, 'かわかす・あたためる')}
    <rect x="182" y="28" width="134" height="58" rx="8" fill="#f5ecd8"/><rect x="182" y="98" width="134" height="62" rx="8" fill="#f5ecd8"/>${clock(202, 57, 15, 60)}${cup(202, 147, 0.66)}
    ${T(267, 52, 'かたまる じかん', 11.5)}${T(267, 73, 'みじかく', 14)}${T(267, 124, 'ガスの ふくれ', 11.5)}${T(267, 146, 'へる', 14)}`);

  add('mc-mk-press1', '320 256', 'うえとしたのかたを160〜180どにねっし、こなをいれて、1へいほうセンチあたり100〜120キロのちからでおし、25びょうたもつ', `
    ${fac(256, 212)}<path d="M4 0H22V222H4ZM194 0H212V222H194Z" fill="#6f918b"/><path d="M16 0H22V222H16ZM206 0H212V222H206Z" fill="#54736e"/><rect x="4" y="200" width="208" height="26" fill="#5d7d78"/><rect x="4" y="200" width="208" height="4" fill="#8aa8a2"/>
    ${ram(108, 80, 46)}${die(108, 116, 1.42)}<path d="M72 164L69 132M144 164L147 132" stroke="${WHITE}" stroke-width="1.800"/><path d="M69 124l-3.500 9h7zM147 124l-3.500 9h7z" fill="${WHITE}"/>
    ${arrow(56, 74, 180, 38, '#e09d62', 11)}${arrow(160, 74, 180, 38, '#e09d62', 11)}
    ${tg(266, 116, '160〜180ど', 84, [[173, 100], [173, 142]], 13)}
    <rect x="218" y="14" width="98" height="70" rx="8" fill="#f5ecd8"/>${T(267, 33, '1へいほう', 12)}${T(267, 50, 'センチに', 12)}${T(267, 72, '100〜120キロ', 13)}
    <path d="M262 148h8v8h-8z" fill="#6f7f88"/>${clock(266, 172, 18, 150)}${T(266, 206, '25びょう', 14)}
    ${T(160, 245, 'こなが とけて ながれ、かたまる', 13.5)}`);

  add('mc-mk-degas', '320 232', 'ねっすると、なかのみずなどがガスになる。いちどかたをゆるめてガスをにがし、もういちどしめておす', `
    ${bg(232, '#e3e6da')}<rect x="160" width="160" height="232" fill="#d3e0de"/><rect y="180" width="320" height="52" fill="#c6b999"/><rect y="180" width="320" height="6" fill="#5d7d78"/>
    ${ram(80, 70, 34)}${ram(240, 98, 34)}${die(80, 122, 1, 30)}${die(240, 122, 1)}
    ${[[36, 112, 5], [24, 102, 6.5], [12, 88, 5], [46, 118, 3.5], [116, 118, 3.5], [125, 111, 5], [137, 101, 6.500], [149, 87, 5], [80, 158, 3.5], [70, 146, 3], [92, 148, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#a9d3e4"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${(r * 0.35).toFixed(1)}" fill="${WHITE}"/>`).join('')}
    ${arrow(36, 26, 0, 26)}${arrow(124, 26, 0, 26)}${arrow(196, 90, 180, 40, '#e09d62', 10)}${arrow(284, 90, 180, 40, '#e09d62', 10)}
    ${num(20, 207, 1)}${T(90, 204, 'ゆるめて', 13)}${T(90, 222, 'ガスを にがす', 13)}${num(180, 207, 2)}${T(250, 204, 'また しめて', 13)}${T(250, 222, 'おす', 13)}${tg(80, 24, 'ガス', 40, [[137, 101]])}`);

  // したのかたに のった おさら（ななめ上から）
  const plate = (x, y, s, inner = '') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-104 0V34Q0 70 104 34V0Z" fill="${S.b}"/><path d="M50 26V52Q84 46 104 34V0Z" fill="${S.d}"/><ellipse rx="104" ry="30" fill="${S.l}"/><ellipse rx="84" ry="23" fill="${PK[2]}"/><ellipse cy="-2" rx="84" ry="23" fill="${PK[1]}"/><ellipse cy="1" rx="66" ry="16" fill="${PK[0]}"/>${inner}</g>`;
  add('mc-mk-foil', '320 256', 'かたまりきるまえにかたをあけ、えをいんさつしてメラミンじゅしをしみこませたかみ（フォイル）を、いんさつめんをしたにしてのせ、もういちどおす', `
    ${fac(256, 206)}<path d="M82 0H238V24H82Z" fill="${S.b}"/><path d="M96 24H224Q214 38 160 38T96 24Z" fill="${S.d}"/><rect x="82" y="19" width="156" height="5" fill="${S.l}"/>
    ${plate(160, 184, 0.92)}
    <g transform="rotate(-3 160 102)"><ellipse cx="160" cy="99" rx="72" ry="31" fill="#cbbfa6"/><ellipse cx="160" cy="102" rx="72" ry="31" fill="${WHITE}"/>${[[122, 98], [160, 88], [198, 98], [140, 116], [180, 116]].map(([x, y]) => flower(x, y, 1.05)).join('')}</g>
    ${hand(234, 97, -8)}${hand(88, 105, -8, '#6a98bd', -1)}
    ${arrow(102, 162, 180, 20)}${arrow(138, 164, 180, 20)}
    ${tag(74, 56, 'えの かみ（フォイル）', 112, 82)}${tag(242, 56, 'もう いちど おす')}${arrow(268, 32, 180, 18, '#e09d62', 8)}
    ${tag(238, 140, 'いんさつした めんを したに', 198, 100, 11.5)}
    ${tag(160, 238, 'はんぶん かたまった しょっき', 160, 196)}`);

  add('mc-mk-glaze', '320 240', 'とうめいなメラミンじゅしのこな（グレーズ）をいれてさんかいめをおす。おもてのそうのあつさは0.03〜0.18ミリ', `
    ${fac(240, 196, '#e4e6d9')}<path d="M30 0H156V14H30Z" fill="${S.b}"/><path d="M42 14H144Q134 24 93 24T42 14Z" fill="${S.d}"/>
    ${plate(92, 158, 0.8, [[-40, 0], [0, -7], [40, 0], [-18, 8], [22, 8]].map(([x, y]) => flower(x, y, 0.9)).join(''))}
    ${[[70, 96], [78, 106], [66, 112], [84, 118], [74, 124], [90, 130], [62, 126], [98, 142], [80, 138], [66, 142], [108, 152], [56, 150], [88, 150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.300" fill="#f4fbfd" stroke="#9cc4d3" stroke-width=".8"/>`).join('')}
    <g transform="rotate(-18 96 82)"><path d="M62 76H108V88Q104 94 92 94H72Q62 92 62 76Z" fill="${S.b}"/><path d="M62 76H108V81H62Z" fill="${S.d}"/><path d="M64 76Q80 64 104 76Z" fill="#eef8fb"/></g>${hand(108, 76, -10, '#6a98bd', 1, 0.8)}
    <path d="M146 158L190 100L212 152Z" fill="${WHITE}" opacity=".6"/><circle cx="244" cy="102" r="60" fill="${WHITE}"/><clipPath id="mc-mk-glaze-c"><circle cx="244" cy="102" r="56"/></clipPath><g clip-path="url(#mc-mk-glaze-c)"><rect x="186" y="44" width="116" height="116" fill="#f1f1e6"/><rect x="186" y="76" width="116" height="14" fill="${GL}"/><path d="M186 77.500H302" stroke="${WHITE}" stroke-width="3"/><rect x="186" y="90" width="116" height="12" fill="${WHITE}"/><path d="M188 96H302" stroke="${GOLD}" stroke-width="7" stroke-dasharray="16 7"/><rect x="186" y="102" width="116" height="60" fill="${PK[0]}"/></g>
    ${tag(56, 44, 'とうめいな こな', 74, 82)}${tg(250, 22, 'つや 0.03〜0.18ミリ', 124, [[256, 82]], 11.5)}
    ${tag(208, 176, 'え', 226, 96)}${tag(266, 178, 'ほんたい', 262, 122)}${tag(36, 92, '3かいめ')}
    ${T(160, 224, '0.2ミリより あついと ひびが はいる ことも', 12.5)}`);

  add('mc-mk-flash', '320 212', 'かたのすきまからはみだしたバリを、けずってしあげる', `
    ${fac(212, 156, '#e8e2d2', '#c9a579')}<rect x="8" y="104" width="92" height="7" fill="#a98a63"/><path d="M18 111v10M88 111v10" stroke="#a98a63" stroke-width="5"/>${cup(28, 102, 0.62)}${cup(64, 102, 0.62)}
    ${shadow(158, 186, 52, 8)}${cup(152, 184, 2)}
    <path d="M96 88Q100 76 152 74T208 87Q204 94 197 95Q192 100 152 101T108 96Q98 95 96 88Z" fill="${PK[1]}"/><path d="M96 88Q98 95 108 96Q124 101 152 101T197 95Q204 94 208 87L207 92Q200 98 197 99Q190 105 152 105T108 100Q96 98 96 88Z" fill="${PK[2]}"/><ellipse cx="152" cy="87.500" rx="38" ry="8.500" fill="${PK[3]}"/>
    <g transform="translate(202 88) rotate(-24)"><path d="M-6 -5L56 -7V9L-6 7Z" fill="${S.b}"/><path d="M-6 -5L56 -7V-3L-6 -1Z" fill="${S.l}"/><path d="M4 -4l5 11M14 -4l5 12M24 -4l5 12M34 -5l5 13M44 -5l5 13" stroke="${S.d}" stroke-width="1.500"/><rect x="56" y="-4" width="10" height="9" fill="${S.k}"/><rect x="64" y="-9" width="40" height="18" rx="8" fill="#b0835a"/></g>${hand(268, 58, -24)}
    ${[[226, 100, 20], [236, 118, 70], [226, 134, -30], [240, 142, 10], [232, 160, 40], [250, 166, -10], [222, 176, 0]].map(([x, y, a]) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M-5 0Q0 -4 5 1L3 3Q0 0 -4 2Z" fill="${PK[2]}"/>`).join('')}
    ${tag(62, 40, 'バリ', 104, 88, 13)}${tag(258, 196, 'けずって しあげる')}`);

  add('mc-mk-stove', '320 224', 'せいけいしたあと、やく130どのかねつこで1じかんあたため、のこったゆがみをやわらげる', `
    ${fac(224, 186)}<path d="M8 14H204V200H8Z" fill="#6f918b"/><path d="M8 14H204V24H8Z" fill="#8aa8a2"/><path d="M20 34H192V190H20Z" fill="#4a4139"/><path d="M26 40H186V184H26Z" fill="#f6c98f"/><path d="M26 40H186L170 54H42Z" fill="#eab478"/>
    ${[46, 74, 102, 130, 158].map(x => heat(x, 74, 0.8)).join('')}
    <path d="M30 122H182M30 176H182" stroke="${S.d}" stroke-width="5"/><path d="M30 120H182M30 174H182" stroke="${S.l}" stroke-width="2"/>
    ${[56, 102, 148].map((x, i) => cup(x, 119, 0.72, PK, flower(0, -24, 1)) + cup(x, 173, 0.78, [YL, PK, GR][i])).join('')}
    <path d="M204 14L222 8V206L204 200Z" fill="#54736e"/><path d="M212 96v22" stroke="${S.l}" stroke-width="4" stroke-linecap="round"/>
    <rect x="232" y="16" width="80" height="34" rx="6" fill="#4a5357"/><rect x="237" y="21" width="70" height="24" rx="3" fill="#dcebee"/>${T(272, 38, 'やく130ど', 13)}
    ${clock(272, 86, 24, 360)}${T(272, 128, '1じかん', 14)}${tag(270, 152, 'ゆがみを')}${tag(270, 174, 'やわらげる')}`);

  add('mc-mk-layers', '320 232', 'しょっきは3つのそう。ほんたいはメラミンじゅしときのせんいでかたちとかたさ、えのかみはえがら、グレーズはとうめいでつやとよごれにつよい', `
    ${bg(232, '#e6ecdc')}<rect y="150" width="320" height="82" fill="#cfa677"/><rect y="150" width="320" height="5" fill="#e3c197"/>
    <path d="M80 62L20 122L200 120Z" fill="${WHITE}" opacity=".55"/><ellipse cx="80" cy="52" rx="56" ry="17" fill="${PK[2]}"/><ellipse cx="80" cy="49" rx="56" ry="17" fill="${PK[1]}"/><ellipse cx="80" cy="51" rx="40" ry="11" fill="${PK[0]}"/>${flower(80, 51, 0.9)}${flower(58, 50, 0.7)}${flower(102, 50, 0.7)}<path d="M36 45Q48 37 66 36" stroke="${WHITE}" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    <path d="M18 196H212L236 176V188L212 208H18Z" fill="#2a2924" opacity=".14"/>
    <path d="M16 142H196V200H16Z" fill="${PK[0]}"/><path d="M16 142L42 118H222L196 142Z" fill="${PK[1]}"/><path d="M196 142L222 118V176L196 200Z" fill="${PK[2]}"/>
    <path d="M24 156l12 5M50 150l10 -4M78 160l13 3M30 182l12 -5M62 188l12 4M112 152l12 5M106 184l13 -5M142 168l12 5M168 154l10 6M164 188l13 -4M92 172l10 5M182 176l8 -6M46 170l9 5" stroke="${PK[1]}" stroke-width="2.200" stroke-linecap="round"/>
    <path d="M58 130H196V142H58Z" fill="${WHITE}"/><path d="M58 130L84 106H222L196 130Z" fill="#fbf4e4"/><path d="M196 130L222 106V118L196 142Z" fill="#d3cbb9"/><path d="M62 136H194" stroke="${GOLD}" stroke-width="5" stroke-dasharray="14 8"/>${flower(80, 121, 0.95)}${flower(98, 112, 0.95)}
    <path d="M112 114H196V130H112Z" fill="${GL}"/><path d="M112 114L138 90H222L196 114Z" fill="#dff0f5" opacity=".92"/>${[[136, 107], [168, 107], [154, 97], [190, 97]].map(([x, y]) => flower(x, y, 0.8)).join('').replace(/^/, '<g opacity=".55">') + '</g>'}<path d="M196 114L222 90V106L196 130Z" fill="#94c0d0"/><path d="M146 110L166 93M156 110L172 96" stroke="${WHITE}" stroke-width="3"/><path d="M114 117H194" stroke="${WHITE}" stroke-width="2"/>
    ${tag(262, 66, 'グレーズ：つや', 210, 108)}${tag(268, 134, 'えの かみ：え', 210, 124)}${tag(268, 172, 'ほんたい', 212, 158)}${tag(265, 200, 'かたちと かたさ')}
    ${T(106, 222, 'よこから みた ところ', 13)}`);

  add('mc-mk-why-foil', '320 226', 'えは、いんさつめんをうちがわにして、とうめいなそうのしたにとじこめられているので、こすれにくい。しょうわ40ねんだいにこのぎじゅつができた', `
    ${bg(226, '#d7e6e6')}${[30, 60, 90, 120].map(y => `<path d="M0 ${y}H320" stroke="#e8f1f0" stroke-width="2"/>`).join('')}${[40, 80, 120, 160, 200, 240, 280].map(x => `<path d="M${x} 0V150" stroke="#e8f1f0" stroke-width="2"/>`).join('')}<rect y="148" width="320" height="78" fill="#a9b9be"/><rect y="148" width="320" height="6" fill="#d3dadc"/>
    ${shadow(72, 184, 40, 6)}${cup(70, 182, 1.75, PK, flower(-7, -24, 1.5) + flower(6, -12, 0.9) + flower(7, -34, 0.9), false)}
    <path d="M120 126L176 62V148Z" fill="${WHITE}" opacity=".6"/>
    <g transform="rotate(8 108 124)"><rect x="96" y="104" width="22" height="44" rx="5" fill="#f1d27c"/><rect x="96" y="104" width="7" height="44" rx="3" fill="#6faa8b"/></g>${hand(120, 128, 34, '#e5b844', 1, 0.9)}
    ${[[92, 100, 5], [100, 92, 3.500], [92, 154, 4], [104, 160, 5.500], [86, 162, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}" opacity=".85"/>`).join('')}
    <circle cx="232" cy="100" r="64" fill="${WHITE}"/><clipPath id="mc-mk-why-foil-c"><circle cx="232" cy="100" r="60"/></clipPath><g clip-path="url(#mc-mk-why-foil-c)"><rect x="170" y="38" width="124" height="124" fill="#e4eeee"/><rect x="184" y="36" width="80" height="26" fill="#f1d27c"/><rect x="184" y="58" width="80" height="22" fill="#6faa8b"/><path d="M190 66l8 8M206 64l8 8M222 66l8 8M238 64l8 8M252 66l6 7" stroke="#4f8a6c" stroke-width="2.500"/><rect x="170" y="80" width="124" height="22" fill="${GL}"/><path d="M170 81.500H294" stroke="${WHITE}" stroke-width="3"/><rect x="170" y="102" width="124" height="12" fill="${WHITE}"/><path d="M172 107H294" stroke="${GOLD}" stroke-width="7" stroke-dasharray="16 7"/><rect x="170" y="114" width="124" height="50" fill="${PK[0]}"/></g>
    ${arrow(266, 58, 90, 22, '#b8503c', 6)}${arrow(194, 58, 270, 22, '#b8503c', 6)}${tag(172, 26, 'こすっても', 230, 52)}${check(296, 58, 13)}
    ${tag(268, 176, 'え', 246, 107)}${tg(66, 26, 'しょうわ 40ねんだい', 122, [], 11.5)}${T(160, 214, 'えは とうめいな そうの した', 14)}`);

  add('mc-mk-vs-pet', '320 236', 'ペットボトルのもとは、とかしたプラスチックをかたでひやしてかためる。メラミンは、160〜180どにあつくしたかたのなかでかためる', `
    ${bg(236, '#d5e5ee')}<rect x="160" width="160" height="236" fill="#f6dfc6"/><path d="M0 172H160V236H0Z" fill="#aebfc6"/><path d="M160 172H320V236H160Z" fill="#d6b48e"/>
    <path d="M22 50H138V172H22Z" fill="${BL[0]}"/><path d="M22 50H138V56H22Z" fill="${BL[1]}"/><path d="M124 56H138V172H124Z" fill="${BL[2]}"/><path d="M80 50V172" stroke="${BL[3]}" stroke-width="2"/>
    <path d="M58 62H102V70H97V80H101V86H97V136Q97 154 80 154T63 136V86H59V80H63V70H58Z" fill="#e6f5f8"/><path d="M90 86H97V136Q97 154 80 154Q90 148 90 136Z" fill="#b5dae5"/><path d="M73 50H87V136Q87 144 80 144T73 136Z" fill="${S.b}"/><path d="M82 50H87V136Q87 142 82 144Z" fill="${S.d}"/>
    ${[72, 96, 120, 144].map(y => `<circle cx="40" cy="${y}" r="6" fill="#cfeaf4"/><circle cx="120" cy="${y}" r="6" fill="#cfeaf4"/><path d="M40 ${y - 4}v8M36.500 ${y - 2}l7 4M43.500 ${y - 2}l-7 4M120 ${y - 4}v8M116.500 ${y - 2}l7 4M123.500 ${y - 2}l-7 4" stroke="#5583a6" stroke-width="1.300"/>`).join('')}
    ${ram(240, 82, 30)}${die(240, 108, 1.06)}${heat(172, 98, 0.9)}${heat(172, 146, 0.9)}${heat(310, 98, 0.9)}${heat(310, 146, 0.9)}
    ${tag(80, 24, 'ペットボトル', null, null, 13)}${tag(240, 24, 'メラミン', null, null, 13)}
    ${T(80, 199, 'とかして', 13)}${T(80, 219, 'かたで ひやす', 13)}${T(240, 199, '160〜180どの', 13)}${T(240, 219, 'あつい かたで かためる', 12.5)}`);

  add('mc-look-print', '320 242', 'メラミンのコップと、えをいんさつしたシールのプラスチックのコップをならべ、どちらのえがうすくなっているかみくらべる', `
    ${bg(242, '#f3e3cf')}${win(16, 18, 60, 48)}${person(160, 186, 2.7, { top: '#6faa8b', legs: false, mouth: 'M-1.200 -27Q0 -26 1.200 -27' })}<rect y="146" width="320" height="96" fill="#cfa677"/><rect y="146" width="320" height="5" fill="#e3c197"/>
    ${shadow(72, 182, 40, 6)}${shadow(252, 182, 40, 6)}
    ${cup(66, 180, 1.8, PK, flower(-1, -22, 2.1, '#f1c74f'))}
    ${cup(244, 180, 1.8, BL, `<path d="M-12 -36L11 -37L10 -14L-3 -11L-11 -14Z" fill="#dbe6ec"/><g opacity=".28">${flower(0, -24, 1.7)}</g><path d="M10 -14L-3 -11L5 -20Z" fill="${WHITE}"/><path d="M-3 -11L10 -14L8 -11Z" fill="${BL[3]}" opacity=".4"/>`)}
    ${tag(66, 200, 'メラミン', null, null, 13)}${tag(248, 200, 'シールの え', null, null, 13)}${T(160, 231, 'どっちが うすく なった？', 13)}`);

  // 人のかさね着：えりとネクタイ、うわぎ
  const man = (x, y, s, o, over = '') => `<g transform="translate(${x} ${y}) scale(${s})">${person(0, 0, 1, o)}${over}</g>`;
  const suit = (c, d, tie = '#8e4b45') => `<path d="M-3.500 -24L0 -16.500L3.500 -24Z" fill="${WHITE}"/><path d="M-.9 -22.800H.9L1.200 -17.500L0 -16L-1.200 -17.500Z" fill="${tie}"/><path d="M-3.500 -24L0 -16.500L-1.500 -15L-5.500 -23.500ZM3.500 -24L0 -16.500L1.500 -15L5.500 -23.500Z" fill="${d}"/><path d="M0 -16.500V-12" stroke="${d}" stroke-width=".7"/>`;
  const GLS = `<path d="M-1 -30.400h2" stroke="${S.k}" stroke-width=".6"/><circle cx="-3" cy="-30.400" r="2.300" fill="none" stroke="${S.k}" stroke-width=".7"/><circle cx="3" cy="-30.400" r="2.300" fill="none" stroke="${S.k}" stroke-width=".7"/>`;

  add('mc-h-almite', '320 236', 'せんぜんのきゅうしょくはとうき、せんごはアルマイト。さっぽろしでは1951ねんにアルマイトのカップ1つではじまった', `
    ${bg(236, '#e8dcc0')}<rect x="160" width="160" height="236" fill="#dbe3dc"/><path d="M0 118H160V196H0Z" fill="#b0946b"/><path d="M160 118H320V196H160Z" fill="#a9a28a"/>
    ${win(14, 42, 40, 44)}${win(266, 42, 40, 44, '#9fb9cb')}${[[272, 48], [282, 58], [298, 50], [276, 76], [292, 72], [301, 80], [290, 45]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="${WHITE}"/>`).join('')}<path d="M266 86v-7q10 -5 18 0t22 -1v8z" fill="${WHITE}"/>
    ${person(92, 158, 2.3, { top: '#4d5868', legs: false, hair: '#3f3a36' })}${person(226, 158, 2.3, { top: '#a5524a', legs: false, long: true, hair: '#3f3a36' })}<path d="M92 103v26" stroke="#e5b844" stroke-width="2.500" stroke-dasharray="0 7" stroke-linecap="round"/>
    <path d="M0 132H156V190H0ZM164 132H320V190H164Z" fill="#b98d5f"/><path d="M0 132H156V138H0ZM164 132H320V138H164Z" fill="#d3aa7c"/><path d="M0 190H156V196H0ZM164 190H320V196H164Z" fill="#8f6a45"/><rect y="196" width="320" height="40" fill="#d6c39b"/>
    ${shadow(80, 178, 30, 5)}${bowl(80, 176, 0.95, WT, '', '<path d="M-29 -24Q-20 -18 0 -18T29 -24" stroke="#5583a6" stroke-width="3" fill="none"/>')}${shadow(240, 178, 24, 5)}${cup(236, 176, 0.98, AL)}
    ${tag(80, 20, 'せんぜん：とうき')}${tag(240, 20, 'せんご：アルマイト')}${T(160, 221, '1951ねん さっぽろ：カップ 1つ', 13.5)}`);

  add('mc-h-riken', '320 256', 'アルマイトはアルミのひょうめんをでんきでさんかさせたまく。りけんが1923ねんにとっきょをだし、1929ねんにあなをふさぐほうほう。べんとうばこになった', `
    ${bg(256, '#dfe3d3')}<rect y="126" width="320" height="130" fill="#b98d5f"/><rect y="126" width="320" height="6" fill="#d3aa7c"/>
    <rect x="16" y="58" width="24" height="72" rx="3" fill="#6b5a4c"/><circle cx="28" cy="74" r="7" fill="${WHITE}"/><path d="M28 75l3 -4" stroke="#c9634e" stroke-width="1.600"/><circle cx="24" cy="98" r="3" fill="#c9634e"/><circle cx="33" cy="98" r="3" fill="#5583a6"/>
    <path d="M24 58Q28 38 66 44Q90 46 90 70" stroke="#c9634e" stroke-width="2.500" fill="none"/><path d="M33 58Q36 48 60 54Q118 44 120 74" stroke="#5583a6" stroke-width="2.500" fill="none"/>
    <path d="M56 70H138V126Q138 132 132 132H62Q56 132 56 126Z" fill="#e9f2f3"/><path d="M59 82H135V124Q135 129 130 129H64Q59 129 59 124Z" fill="#a9d3e4"/><rect x="78" y="66" width="24" height="54" fill="${AL[0]}"/><path d="M78 66H84V120H78Z" fill="${AL[1]}"/><rect x="117" y="70" width="7" height="50" fill="${S.k}"/>${[[74, 114], [72, 104], [106, 112], [108, 98], [128, 110], [129, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="${WHITE}"/>`).join('')}
    <path d="M102 100L190 60V132Z" fill="${WHITE}" opacity=".55"/><rect x="172" y="36" width="140" height="98" rx="10" fill="${WHITE}"/><rect x="176" y="40" width="132" height="90" rx="7" fill="#d5e6ec"/><path d="M176 98H308V123Q308 130 301 130H183Q176 130 176 123Z" fill="${S.b}"/><rect x="176" y="98" width="132" height="4" fill="${S.l}"/><rect x="176" y="74" width="132" height="24" fill="#e3c679"/>
    ${[186, 202, 218].map(x => `<path d="M${x} 73h6v20q-3 4 -6 0z" fill="#8a7440"/>`).join('')}${[250, 266, 282, 298].map(x => `<path d="M${x} 73h6v20q-3 4 -6 0z" fill="#8a7440"/><rect x="${x - 1.500}" y="73" width="9" height="8" rx="2" fill="#f4e2ac"/>`).join('')}${next(231, 60)}<path d="M240 74V98" stroke="#c9a955" stroke-width="1.500"/>
    ${steam(258, 70, 0.75)}${steam(274, 70, 0.75)}${steam(290, 70, 0.75)}
    ${shadow(236, 218, 54, 7)}<path d="M190 176H282V206Q282 216 272 216H200Q190 216 190 206Z" fill="${AL[0]}"/><path d="M262 176H282V206Q282 216 272 216H262Z" fill="${AL[2]}"/><path d="M186 162Q186 156 194 156H278Q286 156 286 162V178H186Z" fill="${AL[1]}"/><path d="M264 156H278Q286 156 286 162V178H264Z" fill="${AL[2]}" opacity=".6"/><rect x="186" y="175" width="100" height="3" fill="${AL[2]}"/>
    ${tag(70, 18, '1923 ねがいでる', null, null, 12.5)}${tag(240, 18, '1929 あなを ふさぐ', null, null, 12.5)}${tag(82, 164, 'さびにくい まく', 197, 86)}${tag(142, 194, 'アルミ', 196, 116)}${tag(236, 236, 'べんとうばこ')}`);

  add('mc-h-almite-hot', '320 236', 'アルマイトはねつがつたわりやすく、おしるがさめやすい。いれたちょくごは、そこがもつのにちょうどよい37〜47どをおおきくこえた', `
    ${bg(236, '#efe0cb')}${person(100, 184, 3, { top: '#6a98bd', legs: false, hair: '#3f3a36', mouth: 'M-1.800 -26.400Q0 -28.400 1.800 -26.400', arm: `<path d="M-6 -21.500L-12 -15L-9 -8M6 -21.500L12 -15L9 -8" stroke="#5583a6" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` })}
    <rect y="188" width="320" height="48" fill="#b98d5f"/><rect y="188" width="320" height="5" fill="#d3aa7c"/>
    ${bowl(100, 184, 1.35, AL, '#b9824a')}<path d="M76 176Q100 186 124 176L118 184Q100 189 82 184Z" fill="#d9694c" opacity=".7"/>
    <ellipse cx="68" cy="164" rx="8" ry="6" fill="#f3cfae" transform="rotate(35 68 164)"/><ellipse cx="132" cy="164" rx="8" ry="6" fill="#f3cfae" transform="rotate(-35 132 164)"/>
    ${steam(82, 134)}${steam(100, 132)}${steam(118, 134)}${heat(34, 178)}${heat(166, 178)}
    <path d="M56 78l-9 -6M54 88l-11 0M144 78l9 -6M146 88l11 0" stroke="#d9694c" stroke-width="3" stroke-linecap="round"/>
    ${tag(43, 121, 'さめやすい', 76, 141)}${tag(100, 212, 'そこが あつい', 100, 181)}
    <rect x="186" y="14" width="126" height="162" rx="10" fill="#f8efdc"/><rect x="200" y="26" width="16" height="122" rx="8" fill="${WHITE}"/><rect x="196" y="96" width="24" height="24" fill="#6faa8b"/><rect x="204" y="48" width="8" height="98" fill="#d9583c"/><circle cx="208" cy="152" r="13" fill="#d9583c"/><circle cx="204" cy="148" r="4" fill="#ef9a83"/>
    ${arrow(230, 42, 0, 46, '#d9694c', 7)}${T(276, 58, 'おおきく', 13)}${T(276, 76, 'こえた', 13)}${T(268, 113, '37〜47ど', 13)}${T(268, 142, 'もちやすい', 13)}${T(268, 160, 'おんど', 13)}`);

  {
    const U = (x, y, k, t, h, d, e) => `<use href="#mc-h-people-m" transform="translate(${x} ${y}) scale(${k})" style="--t:${t};--h:${h};--d:${d};--e:${e}"/>`;
    const P = (x, y, c, yr, a, b, pic) => `<g transform="translate(${x} ${y})"><rect width="152" height="112" rx="9" fill="${c}"/><path d="M0 60H152V74H0Z" fill="#2a2924" opacity=".13"/>${pic}<path d="M0 74H152V103Q152 112 143 112H9Q0 112 0 103Z" fill="#fbf3e1"/><g class="lb"><rect x="5" y="5" width="${yr.length > 4 ? 88 : 42}" height="18" rx="9" fill="#4f7fa8"/>${T(yr.length > 4 ? 49 : 26, 18.500, yr, 12.5, '#fff', 'middle', 700)}</g>${T(76, 89, a, 12)}${T(76, 105, b, 12)}</g>`;
    add('mc-h-people', '320 366', 'リービッヒ、ベークランド、にょうそじゅし、チバしゃのウィドマーとフィッシュ、アメリカン・シアナミドしゃ、ラッセル・ライトが、すこしずついまのかたちにした', `
      <defs><g id="mc-h-people-m">${person(0, 0, 1, { top: 'var(--t)', hair: 'var(--h)', legs: false })}${suit('', 'var(--d)', 'var(--e)')}</g></defs>${bg(366, '#cdb891')}
      ${P(6, 6, '#c9d8cb', '1834', 'リービッヒ', 'メラミンを つくる', `${man(74, 88, 1.65, { top: '#4a5560', hair: '#5a4334', legs: false }, `<path d="M-3.500 -24L0 -15L3.500 -24Z" fill="${WHITE}"/><path d="M-4 -24.500H4V-22L1 -21.500L2 -18.500L0 -20L-2 -18.500L-1 -21.500L-4 -22Z" fill="#fffdf8" stroke="#cfc6b3" stroke-width=".5"/>`)}<path d="M112 63Q124 70 136 63L139 57H109Z" fill="${WT[0]}"/><path d="M112 57Q124 40 136 57Z" fill="${WHITE}"/>`)}
      ${P(162, 6, '#dccfb8', '1907', 'ベークランド', 'くらい いろの じゅし', `${U(74, 88, 1.65, '#6b5f55', '#8a8378', '#554a41', '#3f4a58')}<g transform="translate(74 88) scale(1.65)"><path d="M-4 -28.700Q0 -30.200 4 -28.700Q2 -27.400 0 -28.300Q-2 -27.400 -4 -28.700Z" fill="#8a8378"/></g><ellipse cx="124" cy="62" rx="16" ry="4" fill="#2f241e"/><path d="M110 46H138L135 62H113Z" fill="#4a372c"/><path d="M114 49L116 59" stroke="#7a6252" stroke-width="2.500"/><ellipse cx="124" cy="46" rx="14" ry="3.500" fill="#6b5141"/>`)}
      ${P(6, 126, '#cfe0dc', '1930ねんだい', 'にょうそじゅし', 'おゆに よわい', `${cup(30, 68, 0.72, YL)}${bowl(76, 68, 0.72, GR)}${cup(118, 68, 0.72, BL)}${steam(70, 42, 0.6)}${steam(82, 42, 0.6)}<path d="M62 52l5 5l-3 4M88 50l-4 6l4 4" stroke="${GR[3]}" stroke-width="1.600" fill="none"/>`)}
      ${P(162, 126, '#d4dde4', '1935', 'チバしゃの 2にん', 'メラミンじゅし', `${U(68, 88, 1.5, '#f1ede2', '#6b4a35', '#d8d1c0', '#5583a6')}<g transform="translate(68 88) scale(1.5)">${GLS}</g>${U(98, 88, 1.5, '#f1ede2', '#4a4038', '#d8d1c0', '#8e4b45')}${bowl(132, 68, 0.48, PK)}`)}
      ${P(6, 246, '#e6d6c4', '1940', 'シアナミドしゃ', 'メルマック', `<path d="M58 60V34L74 26V34L90 26V34L106 26V60Z" fill="#b5735c"/><path d="M112 60V14H122V60Z" fill="#9a5c48"/><path d="M58 60V34L62 32V60Z" fill="#cf917a"/>${[66, 80, 94].map(x => `<rect x="${x}" y="42" width="8" height="9" fill="#f1d9a4"/>`).join('')}<path d="M118 12q6 -8 14 -5q9 -3 11 5z" fill="${WHITE}"/>${bowl(30, 68, 0.6, PK)}`)}
      ${P(162, 246, '#e9dcc0', '1953', 'ライト', 'いえの しょっき', `${U(74, 88, 1.65, '#5f7f86', '#5a4a3e', '#4b686e', '#c9634e')}${bowl(124, 68, 0.62, YL)}<ellipse cx="124" cy="44" rx="13" ry="13" fill="${GR[2]}"/><ellipse cx="122.500" cy="43" rx="12" ry="12.500" fill="${GR[0]}"/><ellipse cx="122.500" cy="43" rx="7.500" ry="8" fill="${GR[1]}"/>`)}
      ${next(156, 62, '#a8602c')}${next(156, 182, '#a8602c')}${next(156, 302, '#a8602c')}`);
  }

  add('mc-h-liebig', '320 236', '1834ねん、リービッヒは、チオシアンさんのしおをねっしたのこりから、メラミンをはじめてとりだした', `
    ${bg(236, '#cfd8c6')}<rect x="226" y="20" width="86" height="6" fill="#8f6a45"/>${[[238, '#7aa6c8'], [258, '#9f7620'], [278, '#6faa8b'], [298, '#a9b4b8']].map(([x, c]) => `<path d="M${x - 3} 2h6v4q5 3 5 8v6h-16v-6q0 -5 5 -8z" fill="${c}"/>`).join('')}
    ${man(62, 196, 2.9, { top: '#44505c', hair: '#5a4334', legs: false, arm: `<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L13 -16" stroke="#37424d" stroke-width="3.800" stroke-linecap="round"/><circle cx="14.500" cy="-16" r="1.900" fill="#f3cfae"/>` }, `<path d="M-3.800 -24L0 -13L3.800 -24Z" fill="#c9a86c"/><path d="M-3 -24L0 -18L3 -24Z" fill="${WHITE}"/><path d="M-4.500 -25V-22.500Q0 -20.500 4.500 -22.500V-25Q0 -23.500 -4.500 -25Z" fill="${WHITE}"/><path d="M0 -21.800L-3.500 -23.300V-20ZM0 -21.800L3.500 -23.300V-20Z" fill="#f3efe4" stroke="#cfc6b3" stroke-width=".4"/><path d="M-3.800 -24L0 -13L-2 -12.500L-6 -23.500ZM3.800 -24L0 -13L2 -12.500L6 -23.500Z" fill="#37424d"/>`)}
    <rect y="164" width="320" height="72" fill="#a97d52"/><rect y="164" width="320" height="6" fill="#c99f70"/>
    <path d="M126 116H202M134 118L128 184M194 118L200 184" stroke="${S.k}" stroke-width="4" stroke-linecap="round"/>${shadow(164, 186, 40, 6)}
    <path d="M150 184Q146 164 160 160H168Q182 164 178 184Z" fill="#8dbbd3"/><path d="M170 162Q180 166 178 184H170Z" fill="#6a98bd"/><rect x="159" y="154" width="10" height="7" fill="#e5b844"/><path d="M164 122Q176 138 170 150Q164 158 158 150Q152 138 164 122Z" fill="#e8863f"/><path d="M164 136Q170 146 167 151Q164 155 161 151Q158 146 164 136Z" fill="#f8dc82"/>
    <path d="M140 92H188L180 112Q164 118 148 112Z" fill="${WT[0]}"/><path d="M174 92H188L180 112Q176 115 170 115Z" fill="${WT[2]}"/><path d="M144 92Q164 74 184 92Z" fill="#f1e2b4"/><path d="M168 83Q178 86 184 92H172Z" fill="#dcc88c"/>${steam(152, 76, 0.7)}${steam(172, 74, 0.7)}
    ${arrow(228, 158, 112, 16, '#e8863f', 8)}${shadow(262, 188, 40, 6)}<path d="M226 170H298Q294 188 262 188T226 170Z" fill="${WT[1]}"/><path d="M274 170H298Q294 188 262 188Q274 182 274 170Z" fill="${WT[2]}"/><ellipse cx="262" cy="170" rx="36" ry="6" fill="${WT[2]}"/><path d="M234 170Q250 148 264 150T290 170Q262 176 234 170Z" fill="${WHITE}"/><path d="M264 150Q280 154 290 170Q280 173 270 173Q276 160 264 150Z" fill="#dfe6e6"/>
    ${tag(208, 48, 'チオシアンさんの しお', 164, 88)}${tag(256, 118, 'のこりに メラミン', 262, 158, 11.5)}${tag(80, 206, '1834ねん リービッヒ')}`);

  add('mc-h-bakelite', '320 236', '1907ねんにベークランドがだしたフェノールじゅしは、きのこななどをまぜるので、くらいいろのものがほとんどだった。にょうそじゅしはあかるいいろにできた', `
    ${bg(236, '#d9ccb1')}<rect x="160" width="160" height="236" fill="#e3ebe0"/><rect y="150" width="320" height="86" fill="#b98d5f"/><rect y="150" width="320" height="6" fill="#d3aa7c"/>
    ${shadow(66, 164, 54, 6)}<path d="M16 162V94Q16 52 62 52T108 94V162Z" fill="#4a372c"/><path d="M92 62Q108 74 108 94V162H92Z" fill="#30241d"/><path d="M26 92Q28 68 50 62" stroke="#7a6252" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M34 112V96Q34 72 62 72T88 96V112Z" fill="#a58a60"/><path d="M44 112V80M54 112V74M66 112V74M78 112V80" stroke="#4a372c" stroke-width="4"/><rect x="32" y="112" width="58" height="4" fill="#30241d"/><circle cx="42" cy="136" r="8" fill="#7a6252"/><circle cx="80" cy="136" r="8" fill="#7a6252"/><circle cx="42" cy="136" r="3" fill="#30241d"/><circle cx="80" cy="136" r="3" fill="#30241d"/>
    <path d="M112 166Q124 142 134 142T154 166Z" fill="#d8ae74"/><path d="M134 142Q146 146 154 166H140Q142 152 134 142Z" fill="#b98b52"/>
    ${shadow(236, 166, 70, 6)}${`<circle cx="206" cy="110" r="32" fill="${GR[2]}"/><circle cx="204" cy="108" r="32" fill="${GR[0]}"/><circle cx="204" cy="108" r="21" fill="${GR[1]}"/>`}${cup(200, 164, 0.95, PK)}${cup(272, 164, 1.1, YL)}${bowl(238, 172, 0.7, BL)}
    ${tag(134, 110, 'きの こな', 134, 152)}${tag(62, 24, 'ベークライト', null, null, 13)}${tag(240, 24, 'にょうそじゅし', null, null, 13)}${arrow(178, 24, 90, 40)}
    ${T(76, 206, '1907ねん', 13)}${T(76, 224, 'くらい いろ', 13)}${T(240, 215, 'あかるい いろ', 13)}`);

  add('mc-h-beetle', '320 240', '1925ねん、イギリスのブリティッシュ・シアナイドしゃが、にょうそじゅしの「ビートル」で、かるくてわれないしょっきをうりだした。でもながもちしない', `
    ${bg(240, '#cfe4ea')}${cloud(56, 62, 0.8)}${cloud(268, 58, 1)}<path d="M0 104Q70 72 150 100T320 88V240H0Z" fill="#a9c79a"/><path d="M0 124Q90 100 190 120T320 112V240H0Z" fill="#8db580"/>
    ${man(160, 186, 2.1, { top: '#6f8fb0', hair: '#6b4a35', legs: false, arm: `<path d="M-6 -21.500L-12.500 -21M6 -21.500L8.600 -13.500" stroke="#6f8fb0" stroke-width="3.600" stroke-linecap="round"/><circle cx="-14" cy="-21.500" r="1.900" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>` }, `<path d="M-3 -24L0 -20L3 -24Z" fill="#f3cfae"/><path d="M-10 -32.500Q-10 -42.500 0 -42.500T10 -32.500Q0 -36 -10 -32.500Z" fill="#8e5a6a"/><path d="M-9.800 -34.800Q0 -38.500 9.800 -34.800L10 -32.500Q0 -36 -10 -32.500Z" fill="#e8c9a0"/>`)}
    <path d="M22 156L298 156L320 202H0Z" fill="#c9634e"/><path d="M40 156L20 202M88 156L78 202M136 156L132 202M184 156L188 202M232 156L242 202M280 156L300 202M15 170H305M7 186H313" stroke="#efd9c6" stroke-width="4" opacity=".6"/><rect y="202" width="320" height="38" fill="#dcc99c"/>
    ${cup(118, 152, 0.72, YL)}
    ${shadow(66, 186, 36, 5)}${cup(56, 184, 1, PK)}${shadow(224, 186, 44, 5)}<ellipse cx="222" cy="181" rx="42" ry="11" fill="${GR[2]}"/><ellipse cx="222" cy="178" rx="42" ry="11" fill="${GR[0]}"/><ellipse cx="222" cy="179" rx="28" ry="6.500" fill="${GR[1]}"/>
    <path d="M250 124H308L302 168H256Z" fill="#b98d5f"/><path d="M290 124H308L302 168H288Z" fill="#94693f"/><path d="M252 134H306M254 146H304M255 157H303" stroke="#d3aa7c" stroke-width="2.500"/><path d="M256 124Q279 84 302 124" stroke="#94693f" stroke-width="5" fill="none"/><path d="M246 120H312V127H246Z" fill="#d3aa7c"/>
    ${tag(160, 20, '1925ねん イギリス「ビートル」', null, null, 13)}${tag(66, 92, 'かるくて われない', 112, 130)}${T(160, 226, 'でも メラミンより ながもち しない', 13.5)}`);

  add('mc-h-urea-weak', '320 236', 'にょうそじゅしはいろはきれいだが、あついおゆによわい。メラミンじゅしはみずにつよく、かたく、1950ねんだいからおきかわった', `
    ${bg(236, '#e4ead9')}${[24, 52, 80].map(y => `<path d="M0 ${y}H320" stroke="#eff3e6" stroke-width="2"/>`).join('')}<rect y="116" width="320" height="120" fill="#c9a06e"/><rect y="116" width="320" height="6" fill="#e0bd90"/>
    ${[[76, YL], [244, PK]].map(([x]) => `<path d="M${x - 11} 73Q${x - 21} 72 ${x - 22} 86L${x - 22} 112" stroke="#a9d3e4" stroke-width="7" fill="none" stroke-linecap="round"/><g transform="translate(${x + 24} 74) rotate(-14)"><path d="M-14 -14Q-10 -46 8 -46T32 -14" stroke="${S.k}" stroke-width="5" fill="none"/><path d="M-22 2L-34 -10L-26 -14L-14 -10Z" fill="${S.d}"/><path d="M-20 14Q-22 -24 8 -24T38 14Q8 22 -20 14Z" fill="${S.b}"/><path d="M20 -21Q38 -14 38 14Q28 17 18 18Q28 0 20 -21Z" fill="${S.d}"/><path d="M-10 -4Q-8 -14 0 -17" stroke="${S.l}" stroke-width="4" fill="none" stroke-linecap="round"/></g>`).join('')}
    ${shadow(70, 160, 48, 7)}${bowl(70, 158, 1.35, YL, '#bfe0ec', `<path d="M-20 -25l7 7l-5 5l6 6M10 -24l-5 7l7 5l-3 6M-2 -23l3 6" stroke="${YL[3]}" stroke-width="1.700" fill="none" stroke-linejoin="round"/>`)}${shadow(238, 160, 48, 7)}${bowl(238, 158, 1.35, PK, '#bfe0ec')}${check(286, 148, 13)}
    ${steam(84, 106, 0.8)}${steam(98, 108, 0.7)}${steam(252, 106, 0.8)}${steam(266, 108, 0.7)}
    ${arrow(172, 142, 90, 26, '#e8863f', 8)}${tg(156, 174, '1950ねんだい', 90)}
    ${T(74, 200, 'にょうそじゅし', 14)}${T(74, 220, 'あつい おゆに よわい', 12.5)}${T(240, 200, 'メラミンじゅし', 14)}${T(240, 220, 'みずに つよい・かたい', 12.5)}`);

  add('mc-h-ciba', '320 250', '1935ねん9がつ28にち、スイスのバーゼルのチバしゃのウィドマーとフィッシュが、メラミンとホルムアルデヒドのじゅしをだした', `
    ${bg(250, '#dfe3d8')}<rect x="10" y="40" width="70" height="66" fill="${WHITE}"/><rect x="14" y="44" width="62" height="58" fill="#c5dfe9"/><path d="M14 88H76V102H14Z" fill="#7aa6c8"/><path d="M14 80H76V89H14Z" fill="#8db580"/><path d="M28 82V62L32 48L36 62V68H42V62L46 48L50 62V72H66V82Z" fill="#b5654f"/><path d="M50 72L54 66H64L66 72Z" fill="${GR[0]}"/><path d="M45 44V102" stroke="${WHITE}" stroke-width="2.500"/>
    <rect x="176" y="36" width="138" height="104" rx="4" fill="#9f7a50"/><rect x="181" y="41" width="128" height="94" fill="#4f6f63"/>
    ${mela(222, 90, 1)}${T(264, 95, '＋', 14, '#fff')}${formal(284, 90, 1)}
    ${man(66, 194, 2.4, { top: '#f1ede2', hair: '#6b4a35', legs: false }, suit('', '#d8d1c0', '#5583a6') + GLS)}${man(126, 194, 2.4, { top: '#f1ede2', hair: '#4a4038', legs: false }, suit('', '#d8d1c0', '#8e4b45'))}
    <rect y="164" width="320" height="86" fill="#b98d5f"/><rect y="164" width="320" height="6" fill="#d3aa7c"/>
    ${arrow(236, 163, 180, 12, '#e8863f', 7)}${shadow(236, 206, 36, 5)}${bowl(236, 205, 0.95, PK)}<path d="M284 172h12v10l10 18q0 4 -4 4h-24q-4 0 -4 -4l10 -18z" fill="#dcebee"/><path d="M280 190h20l5 10q0 3 -3 3h-24q-3 0 -3 -3z" fill="#a9d3e4"/>
    ${tag(160, 18, '1935ねん 9がつ28にち', null, null, 13)}${tag(94, 192, 'ウィドマーと フィッシュ')}${T(94, 222, 'スイス・チバしゃ', 13)}${T(222, 238, 'セルロースいりの せいけいひん', 12)}`);
})();
