// 場面の図：おうちのなか その150（ふくの ぬのと せんい）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const SK = '#f3cfae', SD = '#e0b088', N = (n, f) => [...Array(n)].map((_, i) => f(i)).join('');
  const B = (x, y, s, z = 14, c = '', a = 'middle') => T(x, y, s, z, c, a, 700);
  const S = (d, c, w, o = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${o}/>`;
  const P = (d, c, o = '') => `<path d="${d}" fill="${c}"${o}/>`;
  const G = (x, y, s, r, h) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''}${s === 1 ? '' : ` scale(${s})`}">${h}</g>`;
  // 半とうめいの名札（色の地に大きめの字をのせる）
  const lens = (id, x, y, r, back, inner) => `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><circle cx="${x + 2}" cy="${y + 3}" r="${r + 4}" fill="#2a2924" opacity=".14"/><circle cx="${x}" cy="${y}" r="${r + 4}" fill="${WHITE}"/><g clip-path="url(#${id})"><circle cx="${x}" cy="${y}" r="${r}" fill="${back}"/>${inner}</g>`;
  const table = (h, c = '#d9b98f', d = '#c9a67a') => bg(h, c) + S(`M0 ${h * 0.27}H320M0 ${h * 0.56}H320M0 ${h * 0.84}H320M90 0V${h * 0.27}M230 ${h * 0.27}V${h * 0.56}M60 ${h * 0.56}V${h * 0.84}`, d, 2);
  // なみうつ せんい（よこむき、長さ l）
  const fib = (x, y, l, a = 3) => `M${x} ${y}q${l / 8} ${-a} ${l / 4} 0t${l / 4} 0t${l / 4} 0t${l / 4} 0`;
  // よった いと。たてむき。k=1 は ゼット（／）、-1 は エス（＼）。cs を順に ぬる
  const rope = (id, r, h, k, cs, back, sp = r * 0.62, tw = 0.68) => { const n = Math.ceil(h / sp) + 5, f = c => { let d = ''; for (let i = 0; i < n; i++) if (i % cs.length === c) { const y = +((i - 2) * sp).toFixed(1), a = +(r * 0.95 * k).toFixed(1); d += `M${-r * 1.4} ${+(y + a * 1.25).toFixed(1)}L${-r} ${+(y + a).toFixed(1)}C${-r * 0.4} ${+(y + a * 0.7).toFixed(1)} ${r * 0.4} ${+(y - a * 0.7).toFixed(1)} ${r} ${+(y - a).toFixed(1)}L${r * 1.4} ${+(y - a * 1.25).toFixed(1)}`; } return `<path d="${d}" stroke="${cs[c]}" stroke-width="${(sp * tw).toFixed(1)}" fill="none"/>`; };
    return `<clipPath id="${id}"><rect x="${-r}" width="${2 * r}" height="${h}" rx="${r * 0.3}"/></clipPath><g clip-path="url(#${id})"><rect x="${-r}" width="${2 * r}" height="${h}" fill="${back}"/>${cs.map((_, c) => f(c)).join('')}<rect x="${r * 0.4}" width="${r * 0.6}" height="${h}" fill="#2a2924" opacity=".13"/><rect x="${-r}" width="${r * 0.35}" height="${h}" fill="#fff" opacity=".25"/></g>`; };
  // おった ぬの。up(c, r) が true なら たていとが うえ
  const weave = (x, y, nc, nr, s, up, a = ['#4f7fa8', '#7ba5c6'], b = ['#e8d9b2', '#fbf3de'], ov = 0) => { const g = s * 0.1, w = +(s - 2 * g).toFixed(2); let v = '', l = '', h = '', hl = '';
    for (let c = 0; c < nc; c++) for (let r = 0; r < nr; r++) { if (up(c, r)) continue; let e = r; h += `M${+(x + c * s - g).toFixed(1)} ${+(y + r * s + g).toFixed(1)}h${+(s + 2 * g).toFixed(1)}v${w}h${-(s + 2 * g).toFixed(1)}z`; hl += `M${+(x + c * s).toFixed(1)} ${+(y + r * s + s * 0.3).toFixed(1)}h${s}`; }
    for (let c = 0; c < nc; c++) { v += `M${+(x + c * s + g).toFixed(1)} ${y - ov}h${w}v${nr * s + ov}h${-w}z`; l += `M${+(x + c * s + s * 0.32).toFixed(1)} ${y - ov}v${nr * s + ov}`; }
    return P(v, a[0]) + `<path d="${l}" stroke="${a[1]}" stroke-width="${(s * 0.22).toFixed(1)}"/>` + P(h, b[0]) + `<path d="${hl}" stroke="${b[1]}" stroke-width="${(s * 0.24).toFixed(1)}"/>`; };
  // あみめ（おもて）。W:よこ P:たて w:いとの ふとさ
  const knit = (id, x, y, nc, nr, W, H, w, c) => { const a = W / 38, b = H / 36, f = v => +v.toFixed(1), X = [...Array(nc)].map((_, i) => (i + 0.5) * W);
    const L = q => `M${f(q - 19 * a)} 0Q${f(q - 5 * a)} ${f(2 * b)} ${f(q - 8 * a)} ${f(-14 * b)}C${f(q - 10 * a)} ${f(-26 * b)} ${f(q - 17 * a)} ${f(-30 * b)} ${f(q - 17 * a)} ${f(-43 * b)}C${f(q - 17 * a)} ${f(-64 * b)} ${f(q + 17 * a)} ${f(-64 * b)} ${f(q + 17 * a)} ${f(-43 * b)}C${f(q + 17 * a)} ${f(-30 * b)} ${f(q + 10 * a)} ${f(-26 * b)} ${f(q + 8 * a)} ${f(-14 * b)}Q${f(q + 5 * a)} ${f(2 * b)} ${f(q + 19 * a)} 0`;
    const g = q => [-1, 1].map(k => `M${f(q + k * 6 * a)} ${f(-7 * b)}C${f(q + k * 8 * a)} ${f(-18 * b)} ${f(q + k * 10 * a)} ${f(-25 * b)} ${f(q + k * 13 * a)} ${f(-29 * b)}`).join('');
    const line = (t, yy) => [[c[2], w * 1.3, 0], [c[0], w, 0], [c[1], w * 0.24, -w * 0.18]].map(([k, sw, o]) => `<use href="#${id}-${t}" x="${f(x + o)}" y="${f(yy + o)}" stroke="${k}" stroke-width="${f(sw)}"/>`).join('');
    let o = ''; for (let i = 0; i < nr; i++) { o += line('r', y + i * H); if (i) o += line('l', y + (i - 1) * H); }
    return `<defs><path id="${id}-r" d="${X.map(L).join('')}"/><path id="${id}-l" d="${X.map(g).join('')}"/></defs><g fill="none">${o}</g>`; };
  const RED = ['#d47060', '#f0b0a2', '#a84c39'];
  const boll = (x, y, s) => G(x, y, s, 0, `<path d="M-13 6L-20 13M13 6L20 13M0 8V18" stroke="#a8784c" stroke-width="5" stroke-linecap="round"/><circle cx="-9" r="10" fill="#f2efe6"/><circle cx="9" cy="1" r="10" fill="#dcd8cb"/><circle cy="-8" r="11" fill="${WHITE}"/><circle cy="4" r="9" fill="${WHITE}"/>`);
  const tee = (x, y, s, c, l, d, nk = '#0000') => G(x, y, s, 0, P('M-22 0L-46 14L-60 40L-40 54L-30 46V108H30V46L40 54L60 40L46 14L22 0Q0 14 -22 0Z', c) + P('M-22 0L-46 14L-60 40L-40 54L-30 46V108H-20V40Z', l) + P('M22 0L46 14L60 40L40 54L30 46V108H14Q24 50 16 4Z', d));
  const bottle = (x, y, s, c = '#a9d3df', d = '#82b8c8') => G(x, y, s, 0, P('M-8 -78H8V-68Q20 -62 20 -48V-6Q20 0 14 0H-14Q-20 0 -20 -6V-48Q-20 -62 -8 -68Z', c) + P('M8 -68Q20 -62 20 -48V-6Q20 0 14 0H6Q12 -34 8 -68Z', d) + S('M-14 -52V-8', WHITE, 3, ' opacity=".8"') + P('M-20 -42H20V-24H-20Z', '#f2cf6b') + P('M10 -42H20V-24H10Z', '#d6ab3c') + `<rect x="-10" y="-88" width="20" height="11" rx="2" fill="#4f7fa8"/>`);
  // いとまき（中心、はば 2*w）
  const spool = (x, y, s, c, l, d) => G(x, y, s, 0, `<rect x="-14" y="-16" width="28" height="32" fill="${c}"/><path d="M4 -16H14V16H4Z" fill="${d}"/>${S('M-14 -9L14 -12M-14 -2L14 -5M-14 5L14 2M-14 12L14 9', l, 1.6)}<rect x="-18" y="-22" width="36" height="7" rx="2" fill="#c9975c"/><rect x="-18" y="15" width="36" height="7" rx="2" fill="#a97a45"/>`);
  const sheep = (x, y, s) => G(x, y, s, 0, `<path d="M-26 20V38M-12 22V40M12 22V40M26 20V38" stroke="#5a4c44" stroke-width="6" stroke-linecap="round"/><path d="M-36 12C-48 4 -44 -12 -32 -12C-30 -24 -14 -28 -6 -22C4 -30 20 -26 24 -16C38 -16 44 0 36 10C36 24 20 30 12 24C0 32 -14 30 -20 24C-30 26 -36 20 -36 12Z" fill="${WHITE}"/><path d="M-36 12C-28 18 -14 12 -6 16C8 20 26 14 36 10C36 24 20 30 12 24C0 32 -14 30 -20 24C-30 26 -36 20 -36 12Z" fill="#dcd8cb"/><path d="M-26 -2q5 -8 10 0q-3 6 -7 2M-4 -8q5 -8 10 0q-3 6 -7 2M12 2q5 -8 10 0q-3 6 -7 2" stroke="#dcd8cb" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M32 -18Q50 -24 54 -10Q56 6 44 8Q32 6 32 -6Z" fill="#5a4c44"/><path d="M32 -14Q22 -18 22 -10Q26 -4 33 -8Z" fill="#6f5f55"/><path d="M30 -18Q38 -28 48 -20Q42 -12 32 -12Z" fill="${WHITE}"/><circle cx="45" cy="-8" r="1.800" fill="${WHITE}"/>`);
  const cocoon = (x, y, s, r = 0) => G(x, y, s, r, `<path d="M-26 0C-26 -20 -10 -17 0 -14C10 -17 26 -20 26 0C26 20 10 17 0 14C-10 17 -26 20 -26 0Z" fill="#fbf7ea"/><path d="M-26 0C-26 20 -10 17 0 14C10 17 26 20 26 0C20 10 8 8 0 7C-8 8 -20 10 -26 0Z" fill="#dcd6c2"/>${S('M-20 -8Q-4 -2 18 -10M-22 0Q0 8 22 -2M-16 9Q2 13 18 7M-14 -13Q-4 -4 -8 12M12 -13Q2 -2 10 12', '#cfc7ae', 1.3)}`);
  const flow = (x, y, c = '#e09d62') => arrow(x, y, 90, 12, c, 7);

  // ---------- いと：ばらばら → そろえる → ねじる ----------
  {
    const W1 = [[22, 62, -28], [58, 50, 24], [24, 92, 32], [52, 84, -50], [30, 118, -12], [66, 108, 42], [60, 128, -30]];
    add('cb-twist', '320 212', 'みじかい せんいを ならべた だけでは ばらばら。むきを そろえて ほそく のばし、ねじる（よりを かける）と いとに なる', `
    ${bg(212, '#6f93a8')}${P('M0 0H320V22H0Z', '#5d8096')}<rect y="172" width="320" height="40" fill="#d8bd97"/><rect y="168" width="320" height="6" fill="#ecd6b4"/>
    <ellipse cx="54" cy="88" rx="44" ry="44" fill="#5d8096"/><ellipse cx="160" cy="88" rx="46" ry="22" fill="#5d8096"/>
    ${W1.map(([x, y, r]) => G(x, y, 1, r, S(fib(0, 1.5, 34, 4), '#c3ccd0', 3) + S(fib(0, 0, 34, 4), WHITE, 2.4))).join('')}
    ${[[118, 74], [150, 77], [126, 83], [162, 85], [114, 90], [152, 92], [128, 98], [164, 100]].map(([x, y]) => S(fib(x, y + 1.5, 38, 2), '#c3ccd0', 3) + S(fib(x, y, 38, 2), WHITE, 2.4)).join('')}
    ${flow(112, 88)}${flow(217, 88)}
    ${S('M222 80Q232 82 244 87M221 85Q232 86 244 88M221 91Q232 90 244 88M223 96Q232 94 244 89', WHITE, 2.2)}${G(284, 88, 1, 90, rope('cb-twist-a', 6, 44, 1, ['#fffdf8', '#efe9da'], '#b9b2a0'))}
    ${spool(294, 88, 1, '#fbf7ea', '#cfc7ae', '#dcd6c2')}
    ${S('M264 103C257 112 249 104 249 88S256 66 264 71', '#f0b27a', 4)}${P('M271 79L259 77L266 65Z', '#f0b27a')}
    ${T(54, 152, 'ばらばら', 13, '#fff')}${T(160, 152, 'むきを そろえる', 13, '#fff')}${T(264, 152, 'ねじる＝より', 13, '#fff')}
    ${T(160, 198, 'よると、せんいが こすれあって ぬけにくい', 13)}`);
  }

  // ---------- よると まさつ ----------
  {
    const pull = y => arrow(8, y, 270, 14, '#f0b27a', 7), pr = (x, y) => arrow(x, y, 90, 14, '#f0b27a', 7);
    const F = (d, c, k, l) => S(d, k, 9) + S(d, c, 7) + S(d, l, 1.6, ' transform="translate(0 -1.600)"');
    const A = ['#f6f0e0', '#b9b2a0', '#fff'], C = ['#8fb6d3', '#4f7fa8', '#cfe3ea'];
    add('cb-twist-friction', '320 230', 'よらない いとは せんいの ふれあう ところが すこしで、ひっぱると すべって ぬける。よった いとは ふれあう ところが おおきく、まさつで ほどけない', `
    ${bg(230, '#4b6577')}<path d="M160 0H320V178H160Z" fill="#567386"/><rect y="178" width="320" height="52" fill="#dcc39c"/>
    ${T(80, 26, 'よらない', 15, '#fff', 'middle', 700)}${T(240, 26, 'よった', 15, '#fff', 'middle', 700)}
    ${F('M30 62C52 58 66 62 82 70Q90 74 98 70', ...A)}${F('M70 86Q74 80 82 79C98 80 110 88 130 84', ...C)}
    <ellipse cx="83" cy="75" rx="9" ry="6" fill="#e58a72" opacity=".85"/>${S('M83 62V58M72 66L69 63M94 63L97 60', '#f0b27a', 2.4)}
    ${pull(62)}${pr(152, 85)}
    <rect x="190" y="59" width="100" height="32" rx="14" fill="#e58a72" opacity=".75"/>
    ${G(292, 75, 1, 90, rope('cb-twist-friction-a', 11, 104, 1, [A[0], C[0]], '#7b5a50', 9.5))}
    ${arrow(166, 75, 270, 12, '#f0b27a', 7)}${pr(314, 75)}
    ${T(80, 122, 'ふれる ところが すこし', 12.5, '#fff')}${T(240, 122, 'ふれる ところが おおきい', 12.5, '#fff')}
    ${tag(80, 150, 'すべって ぬける', null, null, 13)}${tag(240, 150, 'まさつで ほどけない', null, null, 13)}
    ${T(160, 199, 'よると つよく なるのは、ある より ぐあいまで', 12.5)}${T(160, 218, '（2022ねんの じっけん）', 12)}`);
  }

  // ---------- エスより・ゼットより ----------
  {
    const hang = (x, id, k, c) => `${G(x, 44, 1, 0, rope(id, 24, 128, k, ['#fbf4e2', '#fbf4e2', '#fbf4e2', c], '#c9b998', 15, 0.86))}<rect x="${x - 34}" y="16" width="68" height="9" rx="3" fill="#c9975c"/><rect x="${x - 26}" y="25" width="52" height="18" fill="#efe3c6"/><rect x="${x + 6}" y="25" width="20" height="18" fill="#d8c9a4"/>${S(`M${x - 26} 31H${x + 26}M${x - 26} 37H${x + 26}`, '#c9b98f', 1.5)}<rect x="${x - 34}" y="41" width="68" height="8" rx="3" fill="#a97a45"/>`;
    add('cb-sz', '320 224', 'よる むきには 2つ ある。みぎよりの エスより と、ひだりよりの ゼットより', `
    ${bg(224, '#a9c4b4')}<path d="M160 0H320V224H160Z" fill="#b9cfc0"/><rect y="0" width="320" height="17" fill="#8a6449"/><rect y="13" width="320" height="5" fill="#6f4e38"/>
    ${P('M0 184H320V224H0Z', '#dcc39c')}${P('M0 182H320V187H0Z', '#ecd6b4')}
    ${hang(108, 'cb-sz-a', -1, '#e08a72')}${hang(212, 'cb-sz-b', 1, '#e08a72')}
    ${S('M58 86C54 74 28 74 28 90C28 104 60 104 60 122C60 140 30 140 26 126', '#b8503c', 9)}
    ${S('M262 80H292L262 134H293', '#b8503c', 9)}
    ${B(84, 209, 'エスより（みぎ）', 14)}${B(236, 209, 'ゼットより（ひだり）', 14)}`);
  }

  // ---------- おりもの ----------
  {
    const s = 18, x0 = 70, n = 10, up = (c, r) => (c + r) % 2 === 0, y0 = 128;
    const sh = N(n, c => c % 2 ? '' : `M${x0 + c * s} 91h${s}v11h${-s}z`), sl = N(n, c => c % 2 ? '' : `M${x0 + c * s} 94.500h${s}`);
    add('cb-woven', '320 250', 'おりものは、はたに はった たて いとに、よこ いとを うえ・した・うえ・したと くぐらせて つくる', `
    ${room(250, 206, '#e6ddc8')}${shadow(160, 222, 120, 8)}
    <path d="M44 22H58V222H44ZM262 22H276V222H262Z" fill="#b0835a"/><path d="M54 22H58V222H54ZM272 22H276V222H272Z" fill="#8a6449"/>
    <path d="M${x0 - 10} 91h${n * s + 60}v11h${-(n * s + 60)}z" fill="#d9c593"/><path d="M${x0 - 10} 94.500h${n * s + 60}" stroke="#fbf3de" stroke-width="2.500"/>
    ${weave(x0, y0, n, 4, s, up, undefined, undefined, 94)}
    ${P(sh, '#e8d9b2')}<path d="${sl}" stroke="#fbf3de" stroke-width="3.500"/>
    ${S(`M${x0 - 10} 96.500Q${x0 - 18} 112 ${x0 - 2} 137`, '#e8d9b2', 8)}
    <rect x="38" y="24" width="244" height="16" rx="7" fill="#c9975c"/><rect x="38" y="33" width="244" height="7" rx="3" fill="#a97a45"/><rect x="38" y="198" width="244" height="16" rx="7" fill="#c9975c"/><rect x="38" y="207" width="244" height="7" rx="3" fill="#a97a45"/>
    ${P('M254 97Q270 82 292 86Q306 90 312 97Q306 104 292 108Q270 112 254 97Z', '#d9a86c')}${P('M254 97Q284 101 312 97Q306 104 292 108Q270 112 254 97Z', '#a97a45')}<rect x="266" y="91" width="30" height="11" rx="5" fill="#8a6449"/><rect x="270" y="92.500" width="22" height="8" rx="2" fill="#fbf3de"/>${S('M275 93V100M280 93V100M285 93V100', '#d9c593', 1.6)}
    ${arrow(306, 74, 90, 20, '#e09d62', 8)}
    ${tag(37, 58, 'たていと', 78, 66, 12)}${tag(37, 162, 'よこいと', 78, 157, 12)}
    ${T(160, 238, 'たてと よこが ちょっかくに まじわる', 13.5)}`);
  }

  // ---------- 3つの おりかた ----------
  add('cb-weaves', '320 192', 'きほんの 3つの おりかた。ひらおりは こうしもよう、あやおりは ななめの すじ（デニム）、しゅすおりは ながい いとの めんが ならぶ', `
    ${table(192, '#cfae84', '#c09c70')}
    ${[14, 115, 216].map(x => `<rect x="${x + 3}" y="28" width="90" height="98" rx="3" fill="#2a2924" opacity=".16"/>`).join('')}
    <rect x="11" y="21" width="96" height="98" rx="3" fill="#4f7fa8"/><rect x="112" y="21" width="96" height="98" rx="3" fill="#2f5273"/><rect x="213" y="21" width="96" height="98" rx="3" fill="#3f6789"/>
    ${weave(14, 25, 9, 9, 10, (c, r) => (c + r) % 2 === 0)}
    ${weave(115, 25, 9, 9, 10, (c, r) => (c + r) % 3 !== 0, ['#3f6789', '#5f8bb0'])}
    ${weave(216, 25, 10, 10, 9, (c, r) => c % 5 !== (2 * r) % 5, ['#6a98bd', '#a9cbe3'])}
    ${[[59, 'ひらおり', 'こうし'], [160, 'あやおり', 'ななめの すじ'], [261, 'しゅすおり', 'ながく うく']].map(([x, a, b]) => tag(x, 144, a, null, null, 14) + T(x, 174, b, 13)).join('')}`);

  // ---------- ななめに のびる ----------
  {
    const fist = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${0.8 * k} .8)"><path d="M-150 -15H-34V15H-150Z" fill="${c}"/><path d="M-40 -16h9v32h-9z" fill="${WHITE}" opacity=".45"/><path d="M-32 -11H-10V12H-32Z" fill="${SD}"/><rect x="-22" y="-18" width="32" height="37" rx="13" fill="${SK}"/>${N(4, i => `<rect x="-7" y="${-17.5 + i * 9}" width="${[20, 22, 21, 17][i]}" height="9" rx="4.500" fill="${SK}" stroke="${SD}"/>`)}</g>`;
    const cl = (u, v, cx, cy, n = 7) => { const p = (i, j) => `${+(cx + (i / n - 0.5) * u[0] + (j / n - 0.5) * v[0]).toFixed(1)} ${+(cy + (i / n - 0.5) * u[1] + (j / n - 0.5) * v[1]).toFixed(1)}`; let d = ''; for (let i = 1; i < n; i++) d += `M${p(i, 0)}L${p(i, n)}M${p(0, i)}L${p(n, i)}`; return P(`M${p(0, 0)}L${p(n, 0)}L${p(n, n)}L${p(0, n)}Z`, '#fbf3de') + P(`M${p(2, 2)}L${p(5, 2)}L${p(5, 5)}L${p(2, 5)}Z`, '#8fb6d3') + S(d, '#4f7fa8', 2.6) + S(`M${p(0, 0)}L${p(n, 0)}L${p(n, n)}L${p(0, n)}Z`, '#4f7fa8', 3.5); };
    add('cb-bias', '320 262', 'おりものは たてや よこに ひっぱっても ほとんど のびないが、ななめ（バイアス）に ひっぱると しかくが ひしがたに つぶれて のびる', `
    ${bg(262, '#dfe9dc')}<path d="M0 118H320V262H0Z" fill="#cfe0dd"/>
    ${cl([84, 0], [0, 84], 160, 58)}
    ${fist(108, 58, 1, '#c9634e')}${fist(212, 58, -1, '#c9634e')}
    ${arrow(28, 28, 270, 18, '#b7a48e', 7)}${arrow(292, 28, 90, 18, '#b7a48e', 7)}
    <path d="M160 116.600L219.400 176L160 235.400L100.600 176Z" fill="none" stroke="#7f9a94" stroke-width="2" stroke-dasharray="5 4"/>${cl([73, 41.6], [73, -41.6], 160, 176)}
    ${fist(82, 176, 1, '#c9634e')}${fist(238, 176, -1, '#c9634e')}
    ${arrow(16, 146, 270, 26, '#e09d62', 9)}${arrow(304, 146, 90, 26, '#e09d62', 9)}
    ${tag(56, 96, 'よこ：のびない')}${tag(56, 214, 'ななめ：のびる')}
    ${T(160, 253, 'しかくが ひしがたに つぶれる', 13.5)}`);
  }

  // ---------- あみもの：わっか ----------
  add('cb-knit-loop', '320 262', 'あみものは いとの わっかを つなげて いる。ひっぱると まるい わっかが ほそながく のびて、はなすと もどる', `
    ${table(262, '#cdb893', '#bda67f')}
    <clipPath id="cb-knit-loop-a"><rect x="100" y="14" width="120" height="92" rx="5"/></clipPath><clipPath id="cb-knit-loop-b"><rect x="44" y="154" width="232" height="70" rx="5"/></clipPath>
    <rect x="103" y="18" width="120" height="92" rx="5" fill="#2a2924" opacity=".14"/><rect x="47" y="158" width="232" height="70" rx="5" fill="#2a2924" opacity=".14"/>
    <g clip-path="url(#cb-knit-loop-a)"><rect x="100" y="14" width="120" height="92" fill="#fbeee8"/>${knit('cb-knit-loop-k', 100, 28, 4, 5, 30, 28, 6, RED)}</g>
    <g clip-path="url(#cb-knit-loop-b)"><rect x="44" y="154" width="232" height="70" fill="#fbeee8"/>${knit('cb-knit-loop-m', 44, 164, 4, 5, 58, 21, 6, RED)}</g>
    ${arrow(10, 189, 270, 20, '#e09d62', 9)}${arrow(310, 189, 90, 20, '#e09d62', 9)}
    ${arrow(128, 148, 180, 22, '#e09d62', 8)}${arrow(192, 114, 0, 22, '#6a98bd', 8)}
    ${tag(52, 60, 'ふだん', null, null, 13)}${tag(62, 132, 'ひっぱると', null, null, 13)}${tag(258, 132, 'はなすと もどる', null, null, 13)}
    ${T(160, 249, 'わっかが のびる', 14)}`);

  // ---------- ティーシャツと ジーンズ ----------
  add('cb-tshirt-shirt', '320 250', 'あみものの ティーシャツは わっかが のびるので あたまから かぶれる。おりものの ジーンズは のびる せんいが なければ ほとんど のびない', `
    ${room(250, 194, '#dcebee')}<path d="M196 24H312" stroke="#8a6449" stroke-width="5" stroke-linecap="round"/>
    ${shadow(86, 198, 36)}<path d="M66 152H106L104 194H90L86 166L82 194H68Z" fill="#4f6f8c"/><path d="M66 195h15M91 195h15" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="28" cy="116" r="7" fill="${SK}"/><circle cx="144" cy="116" r="7" fill="${SK}"/>
    <path d="M60 60C58 30 72 18 86 18S114 30 112 60C112 78 100 86 86 86S60 78 60 60Z" fill="${SK}"/><path d="M59 58C54 30 68 14 86 14S118 30 113 58C108 46 100 42 90 43C78 44 66 44 59 58Z" fill="#6b4a35"/><circle cx="76" cy="58" r="2.300" fill="${INK}"/><circle cx="96" cy="58" r="2.300" fill="${INK}"/><circle cx="69" cy="65" r="4" fill="#e3aab2"/><circle cx="103" cy="65" r="4" fill="#e3aab2"/>
    <path d="M56 68Q86 84 116 68L134 80L156 112L134 126L118 108V160H54V108L38 126L16 112L38 80Z" fill="#d98472"/><path d="M116 68L134 80L156 112L134 126L118 108V160H98Q110 110 106 73Z" fill="#c9634e"/><path d="M56 68Q86 84 116 68" stroke="#a84c39" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${arrow(30, 62, 270, 14, '#e09d62', 8)}${arrow(142, 62, 90, 14, '#e09d62', 8)}
    ${S('M222 24V32M286 24V32', '#5d6c75', 3)}
    <path d="M218 34H290L302 186H266L254 82L242 186H206Z" fill="#4f7fa8"/><path d="M218 34H230L220 186H206Z" fill="#7ba5c6"/><path d="M254 82V186H242ZM290 34L302 186H288L278 34Z" fill="#3f6789" opacity=".9"/><path d="M217 44H291M254 46V72M220 58Q234 58 236 46M288 58Q274 58 272 46" stroke="#e5b844" stroke-width="1.800" fill="none"/><path d="M217 33H291V43H217Z" fill="#3f6789"/>
    ${arrow(196, 110, 270, 6, '#8d969a', 6)}${arrow(312, 110, 90, 6, '#8d969a', 6)}
    ${B(86, 219, 'ティーシャツ', 14)}${T(86, 239, 'あみもの：よく のびる', 12.5)}${B(248, 219, 'ジーンズ', 14)}${T(248, 239, 'おりもの：のびにくい', 12.5)}`);

  // ---------- ふしょくふ ----------
  {
    let f = ''; for (let i = 0; i < 44; i++) { const x = 18 + (i * 47) % 128, y = 34 + (i * 31) % 90, a = i * 2.4, l = 13 + i % 4 * 3, f1 = v => +v.toFixed(0); f += `M${x} ${y}q${f1(l * Math.cos(a))} ${f1(l * Math.sin(a))} ${f1(l * 1.6 * Math.cos(a + 0.6))} ${f1(l * 1.6 * Math.sin(a + 0.6))}`; }
    add('cb-nonwoven', '320 224', 'ふしょくふは いとに しないで、せんいを うすい シートに して くっつけた ぬの。えりの しんじに つかわれる', `
    ${table(224, '#b9907a', '#a97f69')}
    <path d="M14 30H154V132H14Z" fill="#2a2924" opacity=".16"/><clipPath id="cb-nonwoven-a"><path d="M10 24H150V102L126 128H10Z"/></clipPath><path d="M10 24H150V102L126 128H10Z" fill="#f4efe2"/><g clip-path="url(#cb-nonwoven-a)">${S(f, '#c3baa4', 2.4)}${S(f, '#fffdf8', 1.4, ' transform="translate(9 6)"')}</g><path d="M150 102L126 128Q128 108 122 100Q136 106 150 102Z" fill="#d6cdb8"/>
    <path d="M176 142V74Q180 60 206 54H278Q304 60 308 74V142Z" fill="#6a98bd"/><path d="M284 55Q304 60 308 74V142H288Z" fill="#4f7fa8"/><path d="M242 74V142" stroke="#4f7fa8" stroke-width="3"/><circle cx="248" cy="110" r="3.500" fill="${WHITE}"/><circle cx="248" cy="130" r="3.500" fill="${WHITE}"/>
    <path d="M204 34Q242 22 280 34L274 52Q242 42 210 52Z" fill="#4f7fa8"/><path d="M208 44Q242 60 276 44L242 80Z" fill="#3f6789"/>
    <path d="M204 34Q196 56 202 88L242 78Q216 62 210 50Z" fill="#8fb6d3"/><path d="M280 34Q288 56 282 88L242 78Q268 62 274 50Z" fill="#8fb6d3"/>
    <path d="M277 46Q283 62 278 82L250 75Q270 64 277 46Z" fill="#f4efe2"/>${S('M276 54l-3 7M270 65l6 3M262 71l6 4M274 74l-6 -5M279 62l-5 2M257 74l4 1', '#b5ab93', 1.6)}<path d="M277 46Q283 62 278 82L250 75Q270 64 277 46Z" fill="none" stroke="#e5b844" stroke-width="1.600" stroke-dasharray="3 2.500"/>
    <rect y="160" width="320" height="64" fill="#e6cfb4"/>
    ${T(88, 183, 'せんいを かさねて くっつける', 11.8)}${T(88, 204, '（いとに しない）', 12.5)}${tag(250, 152, 'えりの なかの しんじ', 272, 70, 12)}`);
  }

  // ---------- くうきの そう ----------
  {
    let f = ''; for (let i = 0; i < 30; i++) { const x = 114 + (i * 0.618034 % 1) * 178, y = 58 + ((i + 0.5) / 30) * 88, a = i * 2.4, r = v => +(v).toFixed(0); f += `M${x} ${y}q${r(16 * Math.cos(a))} ${r(12 * Math.sin(a))} ${r(24 * Math.cos(a + 0.8))} ${r(18 * Math.sin(a + 0.8))}`; }
    const heat = x => S(`M${x} 176V140Q${x} 122 ${x + 11} 122T${x + 22} 140V150`, '#d9705c', 4.5) + P(`M${x + 14} 149H${x + 30}L${x + 22} 161Z`, '#d9705c');
    const puff = [70, 84, 98].map((y, i) => `<rect x="${26 - i}" y="${y}" width="${40 + i * 2}" height="17" rx="8" fill="#c9634e"/><path d="M${54} ${y}h${5 + i}q8 0 8 8.500t-8 8.500h${-5 - i}z" fill="#a84c39"/><path d="M34 ${y + 4}h12" stroke="#e8a08f" stroke-width="2.500" stroke-linecap="round"/>`).join('');
    add('cb-air', '320 246', 'ぬのや わたの すきまに うごかない くうきが たまると、からだの あたたかさが にげにくい', `
    ${bg(246, '#b9cfdc')}<path d="M0 142Q60 126 130 140T320 134V246H0Z" fill="#eaf1f4"/>${[[14, 30], [40, 14], [84, 24], [12, 74], [92, 60], [10, 116], [88, 118]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${WHITE}"/>`).join('')}
    ${shadow(46, 152, 30)}<path d="M32 112H60L58 148H49L46 122L43 148H34Z" fill="#4f6f8c"/><path d="M34 149h9M50 149h9" stroke="${INK}" stroke-width="5.500" stroke-linecap="round"/>
    <circle cx="46" cy="50" r="18" fill="${SK}"/><path d="M27 48C24 30 34 24 46 24S68 30 65 48Q46 38 27 48Z" fill="#e5b844"/><circle cx="46" cy="22" r="5" fill="${WHITE}"/><circle cx="40" cy="52" r="1.900" fill="${INK}"/><circle cx="52" cy="52" r="1.900" fill="${INK}"/><circle cx="35" cy="57" r="3" fill="#e3aab2"/><circle cx="57" cy="57" r="3" fill="#e3aab2"/>${S('M43 59Q46 62 49 59', INK, 1.5)}
    <path d="M27 74L18 106M65 74L74 106" stroke="#b8553f" stroke-width="12" stroke-linecap="round"/>${puff}
    <path d="M64 92L106 28V196Z" fill="${WHITE}" opacity=".55"/>
    <rect x="106" y="22" width="206" height="182" rx="8" fill="${WHITE}"/><clipPath id="cb-air-a"><rect x="110" y="26" width="198" height="174" rx="5"/></clipPath><g clip-path="url(#cb-air-a)"><rect x="110" y="26" width="198" height="174" fill="#d3e8f0"/><path d="M110 26H308V50H110Z" fill="#c9634e"/><path d="M110 44H308V50H110Z" fill="#a84c39"/>${S(`M110 38${'q6 -7 12 0t12 0'.repeat(9)}`, '#e8a08f', 2.5)}${S(f, '#b7b1a2', 4)}${S(f, '#fffdf8', 2.8)}
    <path d="M110 166Q210 160 308 166V200H110Z" fill="#f0c4a0"/><path d="M110 166Q210 160 308 166V171Q210 165 110 171Z" fill="#fadfc6"/></g>
    ${heat(128)}${heat(200)}${heat(270)}
    ${tag(209, 78, 'うごかない くうきの そう', null, null, 13)}${T(209, 190, 'からだ（あたたかい）', 13)}
    ${T(160, 230, 'ねつが そとへ にげにくい', 14)}`);
  }

  // ---------- ねつの つたわりやすさ ----------
  {
    const bar = (y, v, a, l) => { const w = +(v / 0.602 * 190).toFixed(1); return `<rect x="72" y="${y}" width="${w}" height="24" rx="${Math.min(3, w / 3)}" fill="${a}"/><rect x="72" y="${y}" width="${w}" height="7" rx="${Math.min(3, w / 3)}" fill="${l}"/>`; };
    add('cb-conduct', '320 232', 'ねつの つたわりやすさ。くうき 0.0257、けおりもの 0.040、みず 0.602。みずは くうきの やく 23ばい ねつを つたえる', `
    ${bg(232, '#efe0c8')}<rect y="196" width="320" height="36" fill="#d8bd97"/>${S('M0 66H320M0 128H320', '#e0cdaf', 2)}<path d="M72 8V190" stroke="#b99b76" stroke-width="2"/>
    <circle cx="36" cy="38" r="24" fill="#cfe3ea"/>${S('M20 32H42Q50 32 48 25Q44 20 39 24M20 40H52M24 48H42Q48 49 46 55Q42 58 39 55', '#8fb6c9', 3)}
    <path d="M12 86Q10 82 16 82H54Q60 82 60 88V114H14Q10 114 10 108Z" fill="#c98a5a"/><path d="M10 102H60V114H14Q10 114 10 108ZM10 90H60V92H10Z" fill="#a96f45"/>${S('M18 82V114M30 82V114M42 82V114M54 82V114M10 97H60', '#e3b78c', 1.8)}
    <path d="M16 142H56L52 186Q51 190 47 190H25Q21 190 20 186Z" fill="#f2f8fa"/><path d="M18 156Q27 152 36 156T54 156L51 186Q50 188 47 188H25Q22 188 21 186Z" fill="#6aa7cc"/><path d="M44 157Q49 158 54 156L51 186Q50 188 47 188H42Z" fill="#4f86b4"/>${S('M22 147L25 180', WHITE, 2.5)}
    ${bar(36, 0.0257, '#8fb6c9', '#b9d6e2')}${bar(98, 0.04, '#a96f45', '#c98a5a')}${bar(160, 0.602, '#4f86b4', '#7ba9cf')}
    ${T(78, 26, 'くうき', 13, '', 'start')}${T(78, 88, 'けおりもの', 13, '', 'start')}${T(78, 150, 'みず', 13, '', 'start')}
    ${B(88, 53, '0.0257', 13.5, '', 'start')}${B(92, 115, '0.040', 13.5, '', 'start')}${B(268, 177, '0.602', 13.5, '', 'start')}
    ${T(160, 219, 'みずは くうきの やく 23ばい つたえる', 13.5)}`);
  }

  // ---------- みてみよう：おもてと うら ----------
  {
    let v1 = '', v2 = ''; for (let c = 0; c < 5; c++) for (let r = 0; r < 8; r++) { const x = 28 + c * 21, y = 104 + r * 14; v1 += `M${x} ${y}L${x + 6.5} ${y + 12}`; v2 += `M${x + 15} ${y}L${x + 8.5} ${y + 12}`; }
    let u1 = '', u2 = ''; for (let r = 0; r < 10; r++) for (let c = 0; c < 8; c++) { const x = 186 + c * 18 + (r % 2) * 9, y = 114 + r * 11; if (r % 2) u2 += `M${x} ${y - 2}Q${x + 7} ${y + 5} ${x + 14} ${y - 2}`; else u1 += `M${x} ${y + 2}Q${x + 7} ${y - 5} ${x + 14} ${y + 2}`; }
    add('clothes-cb-look', '320 262', 'ティーシャツの すそを ちかくで みると、おもては ブイの じが たてに ならび、うらは よこながの こぶが ならぶ', `
    ${bg(262, '#c9d9c4')}<path d="M0 208H320V262H0Z" fill="#dcc39c"/><path d="M0 206H320V211H0Z" fill="#ecd6b4"/>
    <path d="M136 -6L104 10L88 34L110 48L124 38V104H196V38L210 48L232 34L216 10L184 -6Z" fill="#d98472"/><path d="M184 -6L216 10L232 34L210 48L196 38V84H178Q188 40 180 -6Z" fill="#c9634e"/>
    <path d="M124 98H160V104H124Z" fill="#c9634e"/><path d="M160 104L166 74Q184 66 200 72L196 104Z" fill="#f0b9ad"/><path d="M160 104L166 74Q168 72 172 71L168 104Z" fill="#fad8d0"/>${S('M167 79Q184 72 199 77', '#d98472', 1.6)}
    <path d="M226 60Q212 58 200 70Q194 74 197 78Q204 80 210 76Q206 84 214 86L236 78Z" fill="${SK}"/><path d="M226 58L320 16V70L236 82Z" fill="#6a98bd"/><path d="M236 82L320 70V58L232 72Z" fill="#4f7fa8"/>
    <path d="M136 96L40 118L112 180ZM182 90L206 122L282 118Z" fill="${WHITE}" opacity=".55"/>
    ${lens('clothes-cb-look-a', 78, 154, 48, '#a84c39', S(v1, '#eba595', 6) + S(v2, '#dd8272', 6))}
    ${lens('clothes-cb-look-b', 242, 154, 48, '#b8604e', S(u1, '#f3c3b8', 7) + S(u2, '#e8a596', 7))}
    ${B(78, 228, 'おもて', 14)}${T(78, 248, 'ブイが たてに ならぶ', 12.5)}${B(242, 228, 'うら', 14)}${T(242, 248, 'よこの こぶ', 12.5)}`);
  }

  // ---------- せんいの なかま ----------
  add('cf-classes', '320 262', 'せんいの なかま。てんねん せんい（しょくぶつ：わた・あさ、どうぶつ：け・きぬ）と、かがく せんい（さいせい：レーヨン、はんごうせい：アセテート、ごうせい：ポリエステル・ナイロン・アクリル）', `
    <rect width="160" height="262" fill="#cfe3d8"/><rect x="160" width="160" height="262" fill="#cfdde8"/><path d="M0 142Q80 128 160 140V262H0Z" fill="#a9c79a"/><path d="M160 158H320V262H160Z" fill="#b9c4cc"/><path d="M160 154H320V160H160Z" fill="#dfe6ea"/>
    <rect x="12" y="10" width="136" height="28" rx="8" fill="#3f7f5c"/><rect x="172" y="10" width="136" height="28" rx="8" fill="#4f7fa8"/>
    ${S('M80 38V50M42 62V50H118V62', '#3f7f5c', 3)}${S('M240 38V50M200 62V50H272V62', '#4f7fa8', 3)}
    ${T(80, 29, 'てんねん せんい', 14, '#fff', 'middle', 700)}${T(240, 29, 'かがく せんい', 14, '#fff', 'middle', 700)}
    ${tag(42, 72, 'しょくぶつ')}${tag(118, 72, 'どうぶつ')}${tag(200, 72, 'き から')}${tag(272, 72, 'せきゆ から')}
    ${S('M28 186V128M28 160Q16 154 12 142', '#6b8f5a', 4)}${P('M28 170Q44 170 48 156Q32 154 28 170Z', '#5f9f7f')}${boll(28, 114, 0.85)}${boll(12, 138, 0.5)}
    ${S('M60 186Q58 150 62 116M60 158Q68 144 70 130', '#6b8f5a', 2.6)}${[[62, 112], [71, 126]].map(([x, y]) => `<g transform="translate(${x} ${y})" fill="#8fa6dc"><circle cy="-5" r="4"/><circle cx="5" cy="-1" r="4"/><circle cx="3" cy="4" r="4"/><circle cx="-3" cy="4" r="4"/><circle cx="-5" cy="-1" r="4"/><circle r="2" fill="#f2cf6b"/></g>`).join('')}
    ${sheep(114, 124, 0.62)}${shadow(118, 184, 20, 3)}${cocoon(118, 175, 0.6, -8)}
    ${tree(182, 156, 1.45)}<path d="M200 142H226V156H200Z" fill="#a97a55"/><circle cx="200" cy="149" r="7" fill="#e3bd8d"/><circle cx="200" cy="149" r="3.500" fill="none" stroke="#b98a5a" stroke-width="1.400"/>${spool(210, 176, 0.62, '#cbb6de', '#e9def2', '#a98fc4')}
    <path d="M250 112H280V154H250Z" fill="#5d6c75"/><path d="M270 112H280V154H270Z" fill="#4a575f"/><path d="M248 110H282V115H248ZM248 131H282V135H248ZM248 151H282V156H248Z" fill="#7d8c95"/>${drop(262, 124, 5, 0, '#2f3336')}${bottle(298, 156, 0.56)}${spool(280, 176, 0.62, '#7ba5c6', '#cfe3ea', '#4f7fa8')}
    <path d="M0 200H160V262H0Z" fill="#dfe8c9"/><path d="M160 200H320V262H160Z" fill="#dbe5ec"/>
    ${T(42, 223, 'わた・あさ', 13)}${T(118, 223, 'け・きぬ', 13)}${T(200, 219, 'レーヨン', 13)}${T(200, 238, 'アセテート', 13)}${T(277, 219, 'ポリエステル', 12.5)}${T(277, 238, 'ナイロン', 12.5)}${T(277, 255, 'アクリル', 12.5)}`);

  // ---------- せかいの せんい ----------
  {
    const X0 = 15, U = 2.9, seg = (a, p, c, l, d) => `<rect x="${(X0 + a * U).toFixed(1)}" y="104" width="${(p * U).toFixed(1)}" height="42" fill="${c}"/><rect x="${(X0 + a * U).toFixed(1)}" y="104" width="${(p * U).toFixed(1)}" height="10" fill="${l}"/><rect x="${(X0 + a * U).toFixed(1)}" y="136" width="${(p * U).toFixed(1)}" height="10" fill="${d}"/>`;
    add('cf-share', '320 230', '2024ねんに せかいで つくられた せんいは やく 1おく3200まんトン。ポリエステル 59パーセント、わた やく 19パーセント、きから つくる せんい 6パーセント、ナイロン 5パーセント', `
    ${bg(230, '#d5e2e6')}<path d="M0 152H320V230H0Z" fill="#dcc39c"/><path d="M0 146H320V154H0Z" fill="#b98f63"/>
    ${T(160, 22, '2024ねん せかいの せんい', 13)}${B(160, 42, 'やく 1おく3200まんトン', 14.5)}
    ${bottle(70, 104, 0.56)}${bottle(94, 104, 0.56)}${bottle(118, 104, 0.56)}${boll(203, 88, 0.85)}${boll(224, 90, 0.7)}${tree(250.5, 104, 0.85)}${spool(266.8, 92, 0.36, '#a98fc4', '#e3d8ee', '#8f6fb0')}
    ${seg(0, 59, '#5b8bb4', '#86add0', '#3f6789')}${seg(59, 19, '#f3ead2', '#fffaf0', '#d8c9a4')}${seg(78, 6, '#5f9f7f', '#8cc0a4', '#47805f')}${seg(84, 5, '#a98fc4', '#c9b6dc', '#8268a0')}${seg(89, 11, '#b7bdbf', '#d3d7d8', '#8d969a')}
    ${T(100.5, 130, 'ポリエステル 59%', 15, '#fff', 'middle', 700)}
    ${tag(146, 172, 'わた 19%', 213, 134, 12.5)}${tag(224, 172, 'き 6%', 250, 134, 12.5)}${tag(262, 200, 'ナイロン 5%', 266, 134, 12.5)}
    ${T(80, 215, 'きぬは やく 0.1%', 13)}${cocoon(80, 184, 0.55, -8)}`);
  }

  // ---------- リサイクル ----------
  {
    const sp = `<rect x="-4.500" y="-6" width="9" height="13" rx="1"/><path d="M1.500 -6H4.500V7H1.500Z" fill="#2a2924" opacity=".16"/><path d="M-4.500 -2H4.500M-4.500 2.500H4.500" stroke="#fff" stroke-width=".9" opacity=".6"/><path d="M-6 -8.500H6V-5.500H-6ZM-6 6H6V9H-6Z" fill="#b98f63"/>`;
    let g = ''; for (let i = 0; i < 100; i++) g += `<use href="#cf-recycled-s" x="${29.5 + Math.floor(i / 5) * 13.7 + (i >= 10 && i < 12 ? 0 : 0)}" y="${54 + i % 5 * 24}" fill="${i < 12 ? '#4f9a74' : '#6a98bd'}"/>`;
    add('cf-recycled', '320 240', 'ポリエステルの うち、ペットボトルなどから つくりなおした リサイクル ポリエステルは やく 12パーセント。のこりは あたらしく せきゆから つくって いる', `
    <defs><g id="cf-recycled-s">${sp}</g></defs>${bg(240, '#e9dcc4')}<rect y="180" width="320" height="60" fill="#d8bd97"/>
    <rect x="12" y="34" width="296" height="134" rx="4" fill="#a97a55"/><rect x="18" y="40" width="284" height="124" fill="#f6ecd8"/><path d="${N(5, i => `M18 ${63 + i * 24}H302V${66.5 + i * 24}H18Z`)}" fill="#c9975c"/>
    ${g.replace(/ y="(\d+)" fill="#6a98bd"/g, ' y="$1" fill="#6a98bd"')}
    ${B(160, 23, 'ポリエステル（2024ねん）', 14)}
    ${tag(84, 184, 'リサイクル やく 12%', 43, 128, 12.5, '#2f6f50')}${tag(232, 184, 'あたらしく つくる', 210, 128, 12.5, '#3f6789')}
    ${bottle(26, 234, 0.4, '#a9d8c0', '#82bd9f')}${bottle(43, 234, 0.4, '#a9d8c0', '#82bd9f')}${T(56, 224, 'つかいおわった ボトルなど', 12.5, '', 'start')}`);
  }

  // ---------- わた ----------
  {
    let h = ''; for (let i = 0; i < 46; i++) { const a = i * 2 * Math.PI / 46, r = i % 2 ? 60 : 52, f = v => v.toFixed(0), p = (q, t) => `${f(222 + q * Math.cos(t) * 1.08)} ${f(94 + q * Math.sin(t))}`; h += `M${p(16, a)}Q${p(r * 0.6, a - 0.12)} ${p(r, a + 0.2)}`; }
    add('cf-cotton', '320 246', 'わたの せんいは、わたの たねの ひょうめんから はえる 1ぽんの け。1つの たねから 1まん〜2まんぼん はえる', `
    ${bg(246, '#cfe3ea')}<path d="M0 116Q90 100 320 112V246H0Z" fill="#b9cf9c"/><path d="M0 150Q120 138 320 150V246H0Z" fill="#a98a63"/>${[[14, 116], [110, 110], [130, 114]].map(([x, y]) => `<path d="M${x} ${y + 16}V${y}" stroke="#6b8f5a" stroke-width="3"/>${boll(x, y - 6, 0.36)}`).join('')}
    ${S('M62 172Q60 120 62 78M61 142Q38 132 30 110M61 128Q86 120 96 102', '#6b8f5a', 5)}${P('M61 152Q30 158 18 138Q46 128 61 152ZM62 144Q92 156 108 134Q80 124 62 144Z', '#5f9f7f')}${P('M61 152Q36 148 18 138Q46 128 61 152Z', '#79b394')}${boll(28, 96, 0.9)}${boll(98, 88, 0.95)}${boll(62, 56, 1.45)}
    <path d="M76 48L190 24V164Z" fill="${WHITE}" opacity=".5"/>
    ${lens('cf-cotton-a', 222, 94, 74, '#7fa3b8', S(h, '#dfe6e6', 2.6) + S(h, WHITE, 1.5) + `<ellipse cx="222" cy="94" rx="22" ry="17" fill="#7d5a3c"/><ellipse cx="217" cy="89" rx="12" ry="8" fill="#a07a56"/>`)}
    ${tag(46, 15, 'わたの み', 57, 44, 13)}${tag(286, 30, 'たね', 228, 92, 13)}${tag(292, 172, 'け', 252, 137, 13)}
    ${T(160, 200, '1ぽん＝1つの さいぼう', 13, '#fff')}${B(160, 226, '1つの たねに 1まん〜2まんぼん', 14.5, '#fff')}`);
  }

  // ---------- ウール ----------
  add('cf-wool', '320 236', 'けいと（ウール）は ひつじの け。おもに ケラチンと いう たんぱくしつで、ひとの かみの けや つめと おなじ なかま', `
    ${bg(236, '#cfe3ea')}${cloud(40, 28, 0.8)}<path d="M0 104Q90 88 180 102T320 96V236H0Z" fill="#a9c79a"/>
    ${S('M0 98H150M0 114H150M20 88V126M62 86V124M104 88V124M146 90V124', '#c9a27c', 5)}
    <path d="M182 182V172C184 146 204 138 236 138S284 146 288 172V182Z" fill="#6a98bd"/><path d="M222 126H250V142Q236 152 222 142Z" fill="${SD}"/><ellipse cx="236" cy="94" rx="40" ry="41" fill="${SK}"/><path d="M194 100C184 58 206 40 236 40S288 58 278 100Q286 124 276 134Q268 124 272 100C268 84 260 76 248 74C234 78 214 80 204 78Q200 90 200 104Q202 124 196 134Q186 124 194 100Z" fill="#6b4a35"/>${S('M204 58Q216 48 234 47M210 68Q222 60 240 58', '#8a6449', 3)}<circle cx="222" cy="100" r="2.800" fill="${INK}"/><circle cx="250" cy="100" r="2.800" fill="${INK}"/><circle cx="214" cy="110" r="5.500" fill="#e3aab2"/><circle cx="258" cy="110" r="5.500" fill="#e3aab2"/>${S('M230 113Q236 118 242 113', INK, 2.2)}
    <path d="M288 178Q300 164 300 146" stroke="#5a87ab" stroke-width="17" fill="none" stroke-linecap="round"/><rect x="287" y="112" width="25" height="28" rx="9" fill="${SK}"/>${[[290, 100], [297, 96], [304, 98]].map(([x, y]) => `<rect x="${x - 3.5}" y="${y}" width="7" height="24" rx="3.500" fill="${SK}"/><rect x="${x - 2.2}" y="${y + 1.5}" width="4.400" height="6.500" rx="2" fill="#f7b9b4"/>`).join('')}
    <path d="M0 172Q160 160 320 172V236H0Z" fill="#8fb583"/>${shadow(82, 172, 60, 7)}${sheep(76, 118, 1.3)}
    ${tag(56, 60, 'ひつじの け', 66, 106, 13)}${tag(188, 30, 'かみの け', 220, 54, 12.5)}${tag(292, 70, 'つめ', 297, 100, 12.5)}
    ${B(160, 202, 'ケラチン', 15)}${T(160, 222, 'かみの けや つめと おなじ なかま', 13)}`);

  // ---------- きぬ ----------
  add('cf-silk', '320 226', 'きぬは かいこが まゆを つくる ときに はきだす いと。まゆ 1つが 1ぽんの いとで、ながさ 1300〜1500メートル', `
    ${bg(226, '#b9cbb0')}<path d="M0 0H320V26H0Z" fill="#a9be9f"/><ellipse cx="160" cy="236" rx="210" ry="92" fill="#a97a45"/><ellipse cx="160" cy="230" rx="200" ry="84" fill="#ddb57c"/>${S('M20 190L300 190M4 210H316M70 160L40 226M130 148L118 226M190 148L204 226M250 160L282 226', '#c99b62', 2.5)}
    <path d="M8 146Q22 104 74 108Q114 112 122 142Q92 170 52 166Q22 164 8 146Z" fill="#5f9f7f"/><path d="M8 146Q60 132 122 142Q92 170 52 166Q22 164 8 146Z" fill="#4c8a6a"/>${S('M8 146Q60 132 122 142M40 139L30 124M66 137L62 116M92 138L94 120', '#8cc0a4', 2)}
    ${N(6, i => `<ellipse cx="${30 + i * 12}" cy="${126 - Math.sin(i * 0.63) * 9}" rx="10.500" ry="11.500" fill="${i % 2 ? '#f4efe2' : '#fbf8ee'}"/><path d="M${24 + i * 12} ${136 - Math.sin(i * 0.63) * 9}v5" stroke="#d8cfb8" stroke-width="4" stroke-linecap="round"/>`)}<circle cx="104" cy="122" r="11" fill="#fbf8ee"/><path d="M106 113Q116 118 113 127Q108 131 103 128Q108 120 106 113Z" fill="#d9c7a8"/><circle cx="110" cy="119" r="1.700" fill="${INK}"/><circle cx="54" cy="114" r="2" fill="#c9b98f"/>
    ${S('M114 126Q128 134 142 132Q152 132 158 134', '#fffdf8', 1.8)}
    ${shadow(178, 160, 34, 6)}${cocoon(178, 142, 1.25)}
    ${[['#cdb98e', 3.4], ['#fffdf8', 2.2]].map(([c, w]) => S('M208 136C232 128 222 98 240 98S246 134 262 134S260 92 278 92S278 142 296 142S312 92 296 78S246 84 236 68S266 50 330 58', c, w)).join('')}
    ${tag(58, 88, 'かいこ', 66, 108, 13)}${tag(178, 186, 'まゆ', 178, 150, 13)}${tag(160, 28, '1ぽんで 1300〜1500メートル', 239, 69, 14)}`);

  // ---------- レーヨン ----------
  add('cf-rayon', '320 236', 'レーヨンは、きの パルプの セルロースを とかして どろりと した えき（ビスコース）に し、ちいさな あなから かためる えきの なかへ おしだして つくる', `
    ${bg(236, '#dfe6e2')}<path d="M0 0H84V200H0Z" fill="#cfe3ea"/><path d="M0 150Q40 142 84 150V200H0Z" fill="#a9c79a"/><rect y="196" width="320" height="40" fill="#c9b591"/><rect x="84" y="193" width="236" height="6" fill="#ecd6b4"/>
    ${tree(36, 164, 2)}
    ${flow(80, 118)}
    ${[0, 1, 2, 3].map(i => `<path d="M88 ${128 - i * 8}L98 ${118 - i * 8}H136L128 ${128 - i * 8}Z" fill="${i % 2 ? '#fbf4e2' : '#f1e6cc'}"/><path d="M88 ${128 - i * 8}H128V${133 - i * 8}H88ZM128 ${128 - i * 8}L136 ${118 - i * 8}V${123 - i * 8}L128 ${133 - i * 8}Z" fill="#d8c9a4"/>`).join('')}<path d="M84 134H142V140H84Z" fill="#a97a55"/><path d="M90 140H96V194H90ZM130 140H136V194H130Z" fill="#8a6449"/>
    ${flow(162, 108)}
    <path d="M166 50H234V94L212 118H188L166 94Z" fill="#dfe6e8"/><path d="M171 60H229V92L210 113H190L171 92Z" fill="#e2a95a"/><path d="M216 60H229V92L210 113H202Q218 90 216 60Z" fill="#c98a3c"/><path d="M171 60Q186 66 200 60T229 60V68H171Z" fill="#efc583"/><rect x="162" y="46" width="76" height="7" rx="3" fill="#8fa3ad"/>
    <rect x="194" y="116" width="12" height="28" fill="#8fa3ad"/><rect x="188" y="142" width="24" height="9" rx="2" fill="#5d6c75"/>
    <path d="M156 128H262V186Q262 194 254 194H164Q156 194 156 186Z" fill="#eef5f7" opacity=".75"/><path d="M160 136H258V184Q258 190 252 190H166Q160 190 160 184Z" fill="#8fc3da" opacity=".7"/>
    ${S('M192 151C192 172 206 176 230 174L278 122M196 151C197 168 210 172 230 171L278 122M200 151C202 164 214 170 232 168L278 122M204 151C206 162 218 166 234 164L278 122M208 151C210 158 220 162 236 160L278 122', '#fffdf8', 1.7)}
    ${spool(290, 122, 1, '#e8d2ec', '#fbf3fb', '#c3a3cc')}<path d="M286 146H294V194H286Z" fill="#8a6449"/>
    ${T(38, 186, 'き', 14)}${tag(110, 76, 'パルプ', 112, 97, 12.5)}${tag(200, 28, 'ビスコース', 194, 78, 13)}${tag(290, 82, 'いと', 290, 118, 13)}${tag(134, 214, 'ちいさな あな', 196, 149, 12.5)}${tag(250, 214, 'かためる えき', 244, 184, 12.5)}`);

  // ---------- ペットの もと ----------
  {
    const tank = (x, y, w, c, l, d) => `<rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="30" rx="8" fill="${c}"/><path d="M${x - w / 2 + 6} ${y - 11}H${x + w / 2 - 6}" stroke="${l}" stroke-width="3" stroke-linecap="round"/><path d="M${x - w / 2} ${y + 6}H${x + w / 2}Q${x + w / 2} ${y + 15} ${x + w / 2 - 8} ${y + 15}H${x - w / 2 + 8}Q${x - w / 2} ${y + 15} ${x - w / 2} ${y + 6}Z" fill="${d}"/>`;
    const w = (x, y, s, z) => T(x, y + 4.5, s, z, '#fff', 'middle', 700), pipe = d => S(d, '#8d9ca4', 9) + S(d, '#cdd7db', 3);
    add('cf-pet-chain', '320 262', 'ポリエステルの げんりょうを たどると、せきゆの ナフサ → キシレンと エチレン → テレフタルさんと エチレングリコール → つなげて ポリエステル（ペット）', `
    ${bg(262, '#d3e2e8')}${cloud(34, 22, 0.8)}${cloud(286, 26, 0.7)}<path d="M0 214H320V262H0Z" fill="#c9b591"/><path d="M0 211H320V216H0Z" fill="#a98f68"/>
    ${pipe('M160 40V54H80V160H160V178M160 54H240V160H160')}
    ${[[80, 66], [240, 66], [80, 116], [240, 116]].map(([x, y]) => next(x, y, '#c97f3e').replace('<path', `<path transform="rotate(90 ${x + 3.5} ${y}) translate(0 3.500)"`)).join('')}
    ${tank(160, 28, 128, '#7a5a44', '#a98a70', '#5d4333')}${tank(80, 88, 100, '#c07a4a', '#dda27a', '#a0613a')}${tank(240, 88, 100, '#4f8a72', '#86b8a2', '#3c6f5a')}${tank(80, 138, 128, '#c07a4a', '#dda27a', '#a0613a')}${tank(240, 138, 146, '#4f8a72', '#86b8a2', '#3c6f5a')}
    ${tank(160, 194, 194, '#4f7fa8', '#8fb6d3', '#3f6789')}${bottle(30, 214, 0.55)}${spool(292, 200, 0.62, '#7ba5c6', '#cfe3ea', '#4f7fa8')}
    <circle cx="160" cy="160" r="8" fill="#e5b844"/><circle cx="158" cy="158" r="3.500" fill="#f6dd96"/>
    ${w(160, 28, 'せきゆ：ナフサ', 14)}${w(80, 88, 'キシレン', 13.5)}${w(240, 88, 'エチレン', 13.5)}${w(80, 138, 'テレフタルさん', 13.5)}${w(240, 138, 'エチレングリコール', 13)}${w(160, 194, 'ポリエステル（ペット）', 14.5)}
    ${T(160, 240, 'つなげる（しゅくごう じゅうごう）', 13.5)}`);
  }

  // ---------- ボトルから シャツ ----------
  add('cf-bottle-to-shirt', '320 226', 'ペットボトルと ふくの ポリエステルは おなじ ペットと いう ざいりょう。あつめた ボトルは さぎょうぎや シャツや カーテンにも うまれかわる', `
    ${bg(226, '#eee0c8')}<rect y="172" width="320" height="54" fill="#d8bd97"/><rect y="150" width="222" height="8" rx="2" fill="#c9a27c"/><path d="M0 155H222V158H0ZM14 158H22V188H14ZM196 158H204V188H196Z" fill="#a97a55"/>
    ${bottle(24, 150, 0.95)}${bottle(56, 150, 0.95, '#bfe0e8', '#93c4d2')}
    ${flow(94, 118)}<path d="M98 128H150L142 148Q140 150 137 150H111Q108 150 106 148Z" fill="#8d9ca4"/><path d="M130 128H150L142 148Q140 150 137 150H126Z" fill="#6f7f88"/>${[[104, 124, 10], [113, 119, 40], [123, 122, -15], [133, 118, 25], [143, 124, -30], [118, 111, 5], [128, 110, 50], [110, 127, 20], [137, 126, 0]].map(([x, y, r], i) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M-6 -4L5 -5L6 4L-5 5Z" fill="${['#a9d3df', '#cfe8ee', '#82b8c8'][i % 3]}"/>`).join('')}
    ${flow(170, 118)}${spool(190, 128, 1, '#6a98bd', '#cfe3ea', '#4f7fa8')}${flow(228, 118)}
    <rect x="256" y="30" width="60" height="78" fill="#cfe3ea"/>${S('M250 26H320', '#8a6449', 5)}<path d="M284 28H320V116Q314 112 308 116T296 116T284 116Q292 70 284 28Z" fill="#8fb6d3"/>${S('M294 32Q300 74 296 110M306 32Q310 74 308 110', '#6a98bd', 3)}
    <g transform="translate(17 6)">${S('M254 66V74M236 88L254 74L272 88', '#8a6449', 3)}
    ${tee(254, 84, 0.62, '#6a98bd', '#9cc0da', '#4f7fa8')}<path d="M239 84L254 98L269 84L262 82Q254 88 246 82Z" fill="#cfe3ea"/><path d="M254 96V150" stroke="#3f6789" stroke-width="1.600"/><path d="M259 110H271V122H259Z" fill="#3f6789"/></g>
    ${T(44, 206, 'ペットボトル', 12.5)}${T(134, 206, 'こまかく して', 12.5)}${T(258, 206, 'シャツや カーテン', 12.5)}`);

  // ---------- くちがね ----------
  {
    const H = []; [[0, 1], [0.34, 7], [0.64, 13], [0.9, 19]].forEach(([r, n]) => { for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n + r; H.push([160 + 62 * r * Math.cos(a), 88 + 17 * r * Math.sin(a)]); } });
    const f = v => +v.toFixed(1), lines = q => H.filter((h, i) => i % 2 === q).map(([x, y]) => `M${f(x)} ${f(y)}Q${f(160 + (x - 160) * 0.8)} 138 ${f(160 + (x - 160) * 0.05)} 178`).join('');
    add('cf-spinneret', '320 262', 'ねつで とかした ポリエステルを、すうじっこから ひゃくすうじっこの あなが あいた くちがねから おしだして ひきのばし、たばねて いとに する', `
    ${bg(262, '#c9d6db')}<path d="M0 214H320V262H0Z" fill="#d8bd97"/><path d="M0 211H320V216H0Z" fill="#ecd6b4"/><path d="M20 0H34V214H20ZM286 0H300V214H286Z" fill="#a9b9c0"/>
    <path d="M84 0H236V82H84Z" fill="#8d9ca4"/><path d="M218 0H236V82H218Z" fill="#6f7f88"/><path d="M94 0H226V70H94Z" fill="#4f7fa8"/><path d="M94 12Q127 6 160 12T226 12V0H94Z" fill="#6f7f88"/><path d="M94 12Q127 6 160 12T226 12V20Q193 14 160 20T94 20Z" fill="#8fb6d3"/>
    ${arrow(160, 66, 180, 14, '#f0b27a', 8)}
    <path d="M90 76H230V88A70 21 0 0 1 90 88Z" fill="#6f7f88"/><ellipse cx="160" cy="88" rx="70" ry="21" fill="#dfe6e8"/><ellipse cx="160" cy="88" rx="70" ry="21" fill="none" stroke="#a9b9c0" stroke-width="2.500"/>
    <path d="${H.map(([x, y]) => `M${f(x)} ${f(y)}h.1`).join('')}" stroke="#4a575f" stroke-width="4.200" stroke-linecap="round"/>
    ${S(lines(0), '#4f7fa8', 1.3)}${S(lines(1), '#7ba5c6', 1.3)}
    ${S('M160 176V188Q160 200 186 200H226', '#4f7fa8', 6)}${S('M158 184L162 180M159 193L164 188M168 201L171 195M178 203L181 197M189 203L192 197M200 203L203 197M211 203L214 197', '#a9cbe3', 1.6)}
    <circle cx="160" cy="178" r="9" fill="none" stroke="#e5b844" stroke-width="4"/>${spool(246, 194, 1.15, '#5b8bb4', '#b9d6e8', '#3f6789')}
    ${arrow(118, 166, 180, 22, '#e09d62', 7)}
    ${T(160, 40, 'とけた ポリエステル', 12.5, '#fff', 'middle', 700)}
    ${tag(268, 122, 'くちがね', 222, 92, 13)}${tag(58, 122, 'あなが たくさん', 105, 91, 12)}${tag(62, 156, 'ひきのばす', null, null, 12.5)}
    ${T(160, 243, 'たばねて ながい いとに', 14)}`);
  }

  // ---------- みずの わりあい ----------
  {
    const R = [['け', 15, '15'], ['きぬ・レーヨン', 11, '11'], ['わた', 8.5, '8.5'], ['ナイロン', 4.5, '4.5'], ['アクリル', 2, '2.0'], ['ポリエステル', 0.4, '0.4']];
    const ic = [y => sheep(17, y - 2, 0.27), y => cocoon(13, y, 0.36, -8), y => boll(18, y - 1, 0.5), y => spool(18, y, 0.42, '#c3a3cc', '#f1e6f4', '#a98fc4'), y => spool(18, y, 0.42, '#e5b844', '#f8e6b4', '#c9962c'), y => spool(18, y, 0.42, '#6a98bd', '#cfe3ea', '#4f7fa8')];
    add('cf-moisture', '320 250', 'せんいが ふくむ みずの わりあい（こうてい すいぶんりつ）。け 15、きぬ・レーヨン 11、わた 8.5、ナイロン 4.5、アクリル 2.0、ポリエステル 0.4', `
    ${bg(250, '#f0e4cc')}<rect y="204" width="320" height="46" fill="#cfdfe4"/>${N(6, i => i % 2 ? '' : `<rect y="${8 + i * 32}" width="320" height="32" fill="#e8d8bb"/>`)}<path d="M116 8V200" stroke="#b99b76" stroke-width="2"/>
    ${R.map(([n, v, s], i) => { const y = 24 + i * 32, w = +(v * 11.8).toFixed(1); return `<rect x="116" y="${y - 10}" width="${w}" height="20" fill="#5b9bc4"/><rect x="116" y="${y - 10}" width="${w}" height="6" fill="#97c6e0"/>${N(Math.floor(w / 22), k => drop(128 + k * 22, y + 3, 3.2, 0, '#cfe8f3'))}${ic[i](y)}${T(112, y + 4.5, n, 12, '', 'end')}${B(116 + w + 5, y + 5, s, 13, '', 'start')}`; }).join('')}
    ${B(160, 222, 'パーセント', 13.5)}${T(160, 241, 'ポリエステルは ほとんど すわない', 13)}`);
  }

  // ---------- タグ ----------
  {
    const wash = [G(105, 150, 1, 0, S('M-11 -7L-8 8H8L11 -7M-11 -4Q-5 -8 0 -4T11 -4', INK, 2)), G(140, 150, 1, 0, S('M0 -9L10 8H-10Z', INK, 2)), G(175, 150, 1, 0, S('M-9 -9H9V9H-9ZM0 -5V5', INK, 2)), G(210, 150, 1, 0, S('M-12 7H11L8 -7H-3M-12 7Q-10 -1 -1 -1H9', INK, 2))].join('');
    add('cf-label', '320 242', 'ふくの タグには、つかった せんいの なまえと わりあいを パーセントで かく。あらいかたの しるしも のる', `
    ${bg(242, '#d9869a')}<path d="M0 0H320V24Q160 66 0 24Z" fill="#bf6c82"/><path d="M0 24Q160 66 320 24V36Q160 78 0 36Z" fill="#eeb4bf"/>${S('M0 41Q160 83 320 41', '#a8566c', 1.8, ' stroke-dasharray="7 5"')}
    <path d="M30 74Q24 150 36 242M284 74Q296 150 288 242" stroke="#c9758a" stroke-width="7" fill="none"/>
    <path d="M82 54H244L250 196H86Z" fill="#2a2924" opacity=".15"/><path d="M78 48H238V190Q158 196 78 190Z" fill="${WHITE}"/><path d="M226 48H238V190L226 191Z" fill="#e6e2d8"/><path d="M78 48H238V56H78Z" fill="#ece8dc"/>${S('M82 52H234', '#c9634e', 1.8, ' stroke-dasharray="6 4"')}
    ${B(152, 82, 'めん　60%', 14.5)}${B(152, 106, 'ポリエステル　40%', 14.5)}${S('M90 122H224', '#cfcabb', 2)}${wash}
    ${tag(236, 24, 'ぜんぶの せんいと %', 196, 76, 12)}${tag(158, 216, 'あらいかたの しるし', 158, 165, 13)}`);
  }
})();
