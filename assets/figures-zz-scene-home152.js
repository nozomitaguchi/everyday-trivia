// 場面の図：おうちのなか その152（せんいの れきし、ふくの ことば、あみめ）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const SK = '#f3cfae', SD = '#e0b088', N = (n, f) => [...Array(n)].map((_, i) => f(i)).join('');
  const B = (x, y, s, z = 14, c = '', a = 'middle') => T(x, y, s, z, c, a, 700);
  const S = (d, c, w, o = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${o}/>`;
  const P = (d, c, o = '') => `<path d="${d}" fill="${c}"${o}/>`;
  const G = (x, y, s, r, h) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''}${s === 1 ? '' : ` scale(${s})`}">${h}</g>`;
  // 半とうめいの名札（色の地に大きめの字をのせる）
  const table = (h, c = '#d9b98f', d = '#c9a67a') => bg(h, c) + S(`M0 ${h * 0.27}H320M0 ${h * 0.56}H320M0 ${h * 0.84}H320M90 0V${h * 0.27}M230 ${h * 0.27}V${h * 0.56}M60 ${h * 0.56}V${h * 0.84}`, d, 2);
  const bottle = (x, y, s, c = '#a9d3df', d = '#82b8c8') => G(x, y, s, 0, P('M-8 -78H8V-68Q20 -62 20 -48V-6Q20 0 14 0H-14Q-20 0 -20 -6V-48Q-20 -62 -8 -68Z', c) + P('M8 -68Q20 -62 20 -48V-6Q20 0 14 0H6Q12 -34 8 -68Z', d) + S('M-14 -52V-8', WHITE, 3, ' opacity=".8"') + P('M-20 -42H20V-24H-20Z', '#f2cf6b') + P('M10 -42H20V-24H10Z', '#d6ab3c') + `<rect x="-10" y="-88" width="20" height="11" rx="2" fill="#4f7fa8"/>`);
  const spool = (x, y, s, c, l, d) => G(x, y, s, 0, `<rect x="-14" y="-16" width="28" height="32" fill="${c}"/><path d="M4 -16H14V16H4Z" fill="${d}"/>${S('M-14 -9L14 -12M-14 -2L14 -5M-14 5L14 2M-14 12L14 9', l, 1.6)}<rect x="-18" y="-22" width="36" height="7" rx="2" fill="#c9975c"/><rect x="-18" y="15" width="36" height="7" rx="2" fill="#a97a45"/>`);
  const cocoon = (x, y, s, r = 0) => G(x, y, s, r, `<path d="M-26 0C-26 -20 -10 -17 0 -14C10 -17 26 -20 26 0C26 20 10 17 0 14C-10 17 -26 20 -26 0Z" fill="#fbf7ea"/><path d="M-26 0C-26 20 -10 17 0 14C10 17 26 20 26 0C20 10 8 8 0 7C-8 8 -20 10 -26 0Z" fill="#dcd6c2"/>${S('M-20 -8Q-4 -2 18 -10M-22 0Q0 8 22 -2M-16 9Q2 13 18 7M-14 -13Q-4 -4 -8 12M12 -13Q2 -2 10 12', '#cfc7ae', 1.3)}`);
  // あみめ（おもて）。W:よこ H:たて w:いとの ふとさ col(i)=[いと, てり, かげ]。k は わの たかさ
  const knit = (id, x, y, nc, nr, W, H, w, col, k = 1) => { const a = W / 38, b = H / 36 * k, f = v => +v.toFixed(1), X = [...Array(nc)].map((_, i) => (i + 0.5) * W);
    const L = q => `M${f(q - 19 * a)} 0Q${f(q - 5 * a)} ${f(2 * b)} ${f(q - 8 * a)} ${f(-14 * b)}C${f(q - 10 * a)} ${f(-26 * b)} ${f(q - 17 * a)} ${f(-30 * b)} ${f(q - 17 * a)} ${f(-43 * b)}C${f(q - 17 * a)} ${f(-64 * b)} ${f(q + 17 * a)} ${f(-64 * b)} ${f(q + 17 * a)} ${f(-43 * b)}C${f(q + 17 * a)} ${f(-30 * b)} ${f(q + 10 * a)} ${f(-26 * b)} ${f(q + 8 * a)} ${f(-14 * b)}Q${f(q + 5 * a)} ${f(2 * b)} ${f(q + 19 * a)} 0`;
    const g = q => [-1, 1].map(s => `M${f(q + s * 6 * a)} ${f(-7 * b)}C${f(q + s * 8 * a)} ${f(-18 * b)} ${f(q + s * 10 * a)} ${f(-25 * b)} ${f(q + s * 13 * a)} ${f(-29 * b)}`).join('');
    const line = (t, i) => { const c = col(i); return [[c[2], w * 1.3, 0], [c[0], w, 0], [c[1], w * 0.24, -w * 0.18]].map(([s, sw, o]) => `<use href="#${id}-${t}" x="${f(x + o)}" y="${f(y + i * H + o)}" stroke="${s}" stroke-width="${f(sw)}"/>`).join(''); };
    let o = ''; for (let i = 0; i < nr; i++) { o += line('r', i); if (i) o += line('l', i - 1); }
    return `<defs><path id="${id}-r" d="${X.map(L).join('')}"/><path id="${id}-l" d="${X.map(g).join('')}"/></defs><g fill="none">${o}</g>`; };
  const RED = ['#d47060', '#f0b0a2', '#a84c39'], BLU = ['#7ba5c6', '#cfe3ea', '#4f7fa8'];
  // 人に ものを きせる（よけいな 絵は person と おなじ めもり）
  const who = (x, y, s, o, back = '', front = '') => (back ? G(x, y, s, 0, back) : '') + person(x, y, s, o) + (front ? G(x, y, s, 0, front) : '');
  const coat = o => P('M-5 -24H-1.600L0 -19L1.600 -24H5Q7 -23.500 7.200 -20L8 -7H-8L-7.200 -20Q-7 -23.500 -5 -24Z', WHITE) + P('M2 -24H5Q7 -23.500 7.200 -20L8 -7H4Z', '#dcdcd4') + S('M0 -19V-8', '#c3c3ba', 0.8) + P('M-1.700 -24L0 -18.500L1.700 -24Z', o || '#4f6f8c');
  const glasses = S('M-5 -30.400a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M1 -30.400a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M-1 -30.400H1', '#7a6a5c', 0.7);
  const SL = (c, k = SK) => S('M-6 -21.500L-8.600 -13.500M6 -21.500L8.600 -13.500', c, 3.6) + `<circle cx="-8.900" cy="-12.200" r="1.800" fill="${k}"/><circle cx="8.900" cy="-12.200" r="1.800" fill="${k}"/>`;
  // スーツの まえ
  const suit = (tie = '#c9634e') => P('M-2.600 -24L0 -16L2.600 -24Z', WHITE) + P('M-.8 -23H.8L1 -18L0 -16.500L-1 -18Z', tie);
  // きもの すがた
  const robe = (c, d, o, v = WHITE) => P('M-7 -15H7L8 -1.500H-8Z', c) + P('M1.500 -12L7 -13L8 -1.500H3Z', d) + P('M-8 -22L-13.500 -11L-8.500 -9L-5 -17ZM8 -22L13.500 -11L8.500 -9L5 -17Z', c) + P('M8 -22L13.500 -11L8.500 -9L7 -13Z', d) + S('M3 -24L-1.500 -16M-3 -24L1 -17', v, 1.5) + P('M-7 -16.500H7V-12.500H-7Z', o);
  const kimono = (x, y, s, c, d, o) => G(x, y, s, 0, P('M-12 0L-54 4V44H-22V150H22V44H54V4L12 0L0 14Z', c) + P('M54 4V44H22V150H8Q14 70 12 0Z', d) + P('M-54 38H-22V44H-54ZM22 38H54V44H22ZM-22 142H22V150H-22Z', o) + S('M11 1Q4 26 -10 50V146M-11 1Q-8 18 2 32', WHITE, 5) + S('M-22 8V44M22 8V44', d, 1.6));
  const shirt = (x, y, s, c = '#f7f6f0', l = WHITE, d = '#d5d6d2', b = '#a9b0b2') => G(x, y, s, 0, P('M-14 0L-30 8L-46 78L-34 82L-24 40V102H24V40L34 82L46 78L30 8L14 0Z', c) + P('M-14 0L-30 8L-46 78L-40 80L-22 14Z', l) + P('M24 40L22 12L30 8L46 78L34 82ZM24 40V102H10Q18 60 16 6L22 12Z', d) + P('M-14 0L0 8L14 0L10 -7H-10Z', d) + P('M-10 -7L-16 4L-7 17L0 7ZM10 -7L16 4L7 17L0 7Z', l) + S('M-16 4L-7 17L0 7L7 17L16 4M0 8V102', b, 1.2) + S('M3.500 24h.1M3.500 42h.1M3.500 60h.1M3.500 78h.1M3.500 94h.1', b, 3.4));
  const tee = (x, y, s, c, l, d) => G(x, y, s, 0, P('M-15 0L-28 5L-58 12V42L-28 40V108H28V40L58 42V12L28 5L15 0Q0 14 -15 0Z', c) + P('M-28 5L-58 12V42L-28 40V108H-18V34Z', l) + P('M28 5L58 12V42L28 40V108H14Q22 50 18 2Z', d) + S('M-15 0Q0 15 15 0', d, 4));
  const pants = (x, y, s, c, l, d) => G(x, y, s, 0, P('M-24 0H24L30 104H7L0 34L-7 104H-30Z', c) + P('M-24 0H-15L-20 104H-30Z', l) + P('M24 0L30 104H18L12 0ZM0 34L-7 104H-13Z', d) + P('M-24.500 0H24.500V8H-24.500Z', d));
  // うしろに ぬいめの ある むかしの ストッキング
  const stock = (x, y, s, c, d, l = WHITE) => G(x, y, s, 0, P('M-12 0H12C12 22 9 34 9 48C9 62 5 72 6 86Q16 90 26 94Q30 100 24 102H-6Q-10 96 -7 86C-7 72 -13 62 -13 46C-13 30 -13 14 -12 0Z', c) + P('M-12 0C-13 14 -13 30 -13 46C-13 62 -7 72 -7 86Q-10 96 -6 102H2Q-3 94 -1 84C-2 70 -7 60 -7 44C-7 28 -7 14 -6 0Z', d) + S('M6 14C6 28 4 38 4 50', l, 2.4, ' opacity=".8"') + P('M-12.500 -1H12.500V8H-12.500Z', d));
  // 6つの たんその つぶ
  const beads = (x, y, n, st, am, r, c, l) => S('M' + N(n, i => `${i ? 'L' : ''}${+(x + i * st).toFixed(1)} ${y + (i % 2 ? am : -am)}`), '#4a4f52', r * 0.45) + N(n, i => { const X = +(x + i * st).toFixed(1), Y = y + (i % 2 ? am : -am); return `<circle cx="${X}" cy="${Y}" r="${r}" fill="${c}"/><circle cx="${+(X - r * 0.3).toFixed(1)}" cy="${+(Y - r * 0.3).toFixed(1)}" r="${+(r * 0.4).toFixed(1)}" fill="${l}"/>`; });
  const CG = ['#6f6a62', '#a9a398'], CB = ['#4f86b4', '#a9cbe3'];
  const flask = (x, y, s, c, l) => G(x, y, s, 0, P('M-6 -46H6V-28L20 -4Q22 2 15 2H-15Q-22 2 -20 -4L-6 -28Z', '#eef5f7', ' opacity=".85"') + P('M-13 -16H13L19 -5Q20 0 15 0H-15Q-20 0 -19 -5Z', c) + P('M-13 -16H13L15 -12H-15Z', l) + `<rect x="-8" y="-49" width="16" height="4" rx="2" fill="#c3d6dc"/>`);
  const flow = (x, y, l = 12, c = '#e09d62', w = 7) => arrow(x, y, 90, l, c, w);

  // ---------- ナイロン66 ----------
  {
    const beaker = (x, c, l, k) => P(`M${x - 54} 66H${x + 54}V130Q${x + 54} 140 ${x + 44} 140H${x - 44}Q${x - 54} 140 ${x - 54} 130Z`, '#f2f8fa', ' opacity=".8"') + P(`M${x - 50} 82H${x + 50}V129Q${x + 50} 136 ${x + 43} 136H${x - 43}Q${x - 50} 136 ${x - 50} 129Z`, c) + P(`M${x - 50} 82H${x + 50}V87H${x - 50}Z`, l) + beads(x - 37.5, 110, 6, 15, 7, 7, ...k) + `<rect x="${x - 58}" y="62" width="116" height="6" rx="3" fill="#c3d6dc"/>`;
    add('ch-nylon-66', '320 262', '1935ねん、カロザースは アジピンさんと ヘキサメチレンジアミンから あたらしい いとの もとを つくった。どちらも たんそが 6つ なので「66」', `
    ${room(262, 136, '#cfdcd4', '#b99368')}<path d="M0 34H104V40H0ZM216 34H320V40H216Z" fill="#a97a55"/>${flask(22, 33, 0.6, '#e5b844', '#f6dd96')}${flask(88, 33, 0.6, '#5f9f7f', '#a9d0b8')}<rect x="42" y="10" width="14" height="24" rx="3" fill="#a9653c"/><rect x="58" y="14" width="14" height="20" rx="3" fill="#6f7f88"/><rect x="232" y="12" width="15" height="22" rx="3" fill="#a9653c"/><rect x="250" y="16" width="13" height="18" rx="3" fill="#6f7f88"/>${flask(286, 33, 0.6, '#c3a3cc', '#eadcf0')}
    ${who(160, 144, 2.6, { hair: '#4a3a30', top: WHITE, legs: false, arm: SL(WHITE) }, '', coat('#a84c39') + glasses)}
    <path d="M0 128H320V262H0Z" fill="#a97a55"/><path d="M0 126H320V148H0Z" fill="#c9975c"/>
    ${beaker(60, '#ddd6c6', '#ece8dc', CG)}${beaker(260, '#c6deea', '#e0eef4', CB)}
    <circle cx="160" cy="112" r="13" fill="#e09d62"/>${S('M153 112H167M160 105V119', WHITE, 3.4)}
    ${T(60, 164, 'アジピンさん', 13, '#fff')}${T(60, 181, 'たんそ 6つ', 13, '#fff')}${T(244, 164, 'ヘキサメチレンジアミン', 12, '#fff')}${T(244, 181, 'たんそ 6つ', 13, '#fff')}
    ${arrow(160, 192, 180, 26, '#f0b27a', 9)}
    <path d="M0 196H320V262H0Z" fill="#dcc39c"/>${S('M-4 213H12M306 213H324', '#4a4f52', 2.4)}${[0, 1, 2, 3].map(i => beads(12.5 + i * 76.8, 213, 6, 12.8, 5, 5.6, ...(i % 2 ? CB : CG))).join('')}${S('M76.500 218L89.300 208M153.300 218L166.100 208M230.100 218L242.900 208', '#4a4f52', 2.4)}
    ${B(160, 246, 'つながって ナイロン「66」（1935ねん）', 13.5)}`);
  }

  // ---------- 80まんそく ----------
  {
    const lady = (x, y, s, c, d, h, hair) => who(x, y, s, { top: c, legs: false, long: true, hair, arm: SL(c) }, S('M-2.800 -8V-2M2.800 -8V-2', '#dcb48c', 2.6) + S('M-4.500 -1.200H-1.600M1.600 -1.200H4.500', '#5a4334', 2.8), P('M-7 -14H7L9.500 -5.500H-9.500Z', c) + P('M2 -13H7L9.500 -5.500H4Z', d) + P('M-7 -15H7V-13H-7Z', d) + P('M-10 -36Q0 -33 10 -36Q10 -38.500 7 -38.500Q6 -44 0 -44T-7 -38.500Q-10 -38.500 -10 -36Z', h) + S('M-7 -38.200Q0 -36.500 7 -38.200', WHITE, 1.3) + P('M7.500 -12H12.500V-7H7.500Z', d));
    add('ch-stockings', '320 246', '1940ねん5がつ15にち、ナイロンの ストッキングが アメリカじゅうで うりだされ、その ひだけで やく 80まんそく うれた', `
    ${bg(246, '#cfe0e6')}<path d="M0 60H52V178H0ZM60 44H112V178H60ZM120 70H176V178H120Z" fill="#b9cbd2"/><path d="${N(3, i => N(3, j => `M${8 + i * 60 + (j % 2) * 20} ${80 + j * 20}h9v11h-9z`))}" fill="#dfe9ec"/>
    <path d="M176 34H320V180H176Z" fill="#b0705a"/><path d="M176 34H320V44H176Z" fill="#8a5240"/>
    <path d="M184 52H312V146H184Z" fill="#8a6449"/><path d="M189 57H307V141H189Z" fill="#f6ead0"/><path d="M189 57H307V66H189Z" fill="#fff8e4"/><path d="M189 134H307V141H189Z" fill="#c9975c"/>
    ${stock(210, 74, 0.6, '#e0b98c', '#c79a6a')}${stock(243, 74, 0.6, '#e0b98c', '#c79a6a')}${stock(276, 74, 0.6, '#e0b98c', '#c79a6a')}
    <path d="M176 44H320L320 60H176Z" fill="#c9634e"/><path d="${N(6, i => `M${176 + i * 24} 44h12v16h-12z`)}" fill="#f8efdc"/><path d="${N(12, i => `M${176 + i * 12} 60a6 5 0 0 0 12 0z`)}" fill="#a84c39"/>
    <rect y="174" width="320" height="72" fill="#c3b8a4"/><rect y="172" width="320" height="5" fill="#ddd4c2"/>${S('M60 176L44 200M130 176L122 200M200 176L204 200M270 176L286 200', '#ad a18a'.replace(' ', ''), 1.6)}
    ${shadow(90, 196, 92, 6)}
    ${lady(22, 196, 1.62, '#5f9f7f', '#47805f', '#3f6f56', '#6b4a35')}${lady(62, 197, 1.72, '#e5b844', '#c9962c', '#a97a45', '#4a3a30')}${lady(103, 196, 1.62, '#6a98bd', '#4f7fa8', '#3f6789', '#8a5a3a')}${lady(144, 197, 1.72, '#c98aa0', '#a96c84', '#8a5068', '#5a4334')}
    ${T(88, 26, '1940ねん5がつ15にち', 14, '', 'middle', 700)}
    ${tag(247, 158, 'ひるまでに うりきれ', null, null, 12.5)}
    ${B(160, 229, 'その ひだけで やく 80まんそく', 15)}`);
  }

  // ---------- きぬの かわり ----------
  add('ch-silk-replace', '320 226', 'それまでの ストッキングは きぬ（にほんの きぬ）。ナイロンは その かわりと して つくられた', `
    ${bg(226, '#d9b7b2')}<path d="M0 0H320V16H0Z" fill="#c79f9a"/><path d="M0 168H320V226H0Z" fill="#b98a5f"/><path d="M0 162H320V171H0Z" fill="#e0b98a"/>
    <path d="M12 26H132V162H12Z" fill="#e8d0ca"/><path d="M188 26H308V162H188Z" fill="#d3dbe0"/>
    ${shadow(98, 163, 24, 3)}${stock(94, 46, 1.12, '#fbf7ea', '#dcd3bd')}
    ${cocoon(42, 147, 0.8, -6)}${cocoon(52, 128, 0.6, 14)}
    <path d="M26 58Q26 44 42 44T58 58V92Q58 106 42 106T26 92Z" fill="#fbf7ea"/><path d="M36 60Q36 54 42 54T48 60V90Q48 96 42 96T36 90Z" fill="#e8d0ca"/>${S('M30 60V90M54 60V90M33 52Q42 45 51 52M33 98Q42 105 51 98', '#dcd3bd', 1.6)}<path d="M24 70H38V77H24Z" fill="#c9634e"/>
    ${flow(180, 96, 26, '#e09d62', 10)}${tag(160, 68, 'かわりに', null, null, 13)}
    ${shadow(222, 163, 24, 3)}${stock(218, 46, 1.12, '#e0b98c', '#c79a6a')}
    ${flask(277, 160, 1.05, '#6a98bd', '#a9cbe3')}${spool(277, 76, 1.05, '#e0b98c', '#f6e4cc', '#c79a6a')}<path d="M254 100H302V106H254Z" fill="#a97a55"/>
    ${B(72, 194, 'きぬ', 14.5, '#fff')}${T(72, 213, '（にほんの きぬ）', 12.5, '#fff')}${B(248, 194, 'ナイロン', 14.5, '#fff')}`);

  // ---------- パラシュートと タイヤ ----------
  {
    const p = (r, a) => `${(238 + r * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(106 + r * Math.sin(a * Math.PI / 180)).toFixed(1)}`, sec = (r1, r2, a, b) => `M${p(r2, a)}A${r2} ${r2} 0 0 1 ${p(r2, b)}L${p(r1, b)}A${r1} ${r1} 0 0 0 ${p(r1, a)}Z`;
    let h = ''; for (let i = 0; i < 20; i++) h += `M${p(36, -166 + i * 7)}L${p(56, -152 + i * 7)}M${p(36, -166 + i * 7)}L${p(56, -180 + i * 7)}`;
    add('ch-parachute', '320 246', '1941ねんに アメリカが せんそうに くわわると、ナイロンは ぐんに まわされ、1942ねんには ほとんどが パラシュートと タイヤの コードに なった', `
    ${bg(246, '#a9cbdc')}${cloud(28, 128, 0.7, '#dcebf0')}${cloud(166, 34, 0.7, '#dcebf0')}${cloud(150, 146, 0.8, '#dcebf0')}<path d="M0 182Q60 164 150 178T320 170V246H0Z" fill="#8fb583"/><path d="M0 204H320V246H0Z" fill="#dcc39c"/>
    ${S('M20 74L82 131M47 80L82 131M74 82L83 131M102 82L87 131M129 80L88 131M156 74L88 131', '#f4f4ee', 1.2)}
    <path d="M18 74C22 34 54 16 88 16S154 34 158 74Q145 68 131 80Q117 70 102 82Q88 72 74 82Q59 70 45 80Q31 68 18 74Z" fill="#f7f5ec"/><path d="M88 16C122 16 154 34 158 74Q145 68 131 80Q126 38 88 16ZM88 16C66 38 72 60 74 82Q59 70 45 80Q50 38 88 16Z" fill="#dcdccf"/><path d="M88 16C104 34 104 60 102 82Q117 70 131 80Q126 38 88 16Z" fill="#ebe9dc"/>
    ${who(85, 172, 1.25, { top: '#8a8a5c', bottom: '#74744c', arm: S('M-6 -21.500L-3 -32M6 -21.500L5 -32', '#8a8a5c', 3.4) }, '', P('M-9.200 -32C-9.600 -39 -5 -42 0 -42S9.600 -39 9.200 -32Q0 -35 -9.200 -32Z', '#6a6a44') + S('M-4 -23L4 -14M4 -23L-4 -14', '#d9cfa4', 1.6))}
    ${shadow(238, 180, 60, 8)}<circle cx="238" cy="106" r="70" fill="#34383a"/><path d="${N(36, i => `M${p(71, i * 10)}L${p(64, i * 10 + 3)}`)}" stroke="#565c5f" stroke-width="3"/><circle cx="238" cy="106" r="62" fill="#454b4e"/><path d="M238 44A62 62 0 0 0 176 106H184A54 54 0 0 1 238 52Z" fill="#5f676b"/>
    <path d="${sec(34, 60, -152, -28)}" fill="#2a2d2f"/><path d="${sec(36, 57, -150, -30)}" fill="#a9876a"/><clipPath id="ch-parachute-a"><path d="${sec(36, 57, -150, -30)}"/></clipPath><g clip-path="url(#ch-parachute-a)">${S(h, '#fbf3de', 2.2)}</g>
    <circle cx="238" cy="106" r="34" fill="#8d9ca4"/><circle cx="238" cy="106" r="28" fill="#c3cdd1"/><circle cx="238" cy="106" r="9" fill="#6f7f88"/>${N(5, i => `<circle cx="${(238 + 18 * Math.cos(i * 1.2566)).toFixed(1)}" cy="${(106 + 18 * Math.sin(i * 1.2566)).toFixed(1)}" r="3" fill="#6f7f88"/>`)}
    ${tag(70, 192, 'パラシュート', null, null, 13)}${tag(234, 19, 'タイヤの なかの コード', 250, 59, 13)}
    ${B(160, 230, '1942ねんには ほとんどが この 2つに', 13.5)}`);
  }

  // ---------- テリレンと ダクロン ----------
  add('ch-polyester', '320 238', '1941ねん、イギリスの ウィンフィールドと ディクソンが さいしょの ポリエステルの せんい「テリレン」を つくった。1951ねん、アメリカで「ダクロン」の スーツが うりだされた', `
    <rect width="160" height="238" fill="#cdd9d4"/><rect x="160" width="160" height="238" fill="#ecd9bc"/><path d="M55 14H105V58H55Z" fill="#fffdf8"/><path d="M58 17H78.500V55H58ZM81.500 17H102V55H81.500Z" fill="#a9c6d3"/>
    ${who(30, 168, 1.95, { hair: '#8a5a3a', top: WHITE, legs: false, arm: S('M-6 -21.500L-8.600 -13.500', WHITE, 3.6) + S('M6 -21.500L13 -19', WHITE, 3.6) + `<circle cx="14.500" cy="-18.800" r="1.900" fill="${SK}"/>` }, '', coat('#3f7f5c'))}
    ${who(130, 168, 1.95, { hair: '#4a3a30', top: WHITE, legs: false, arm: SL('#ece9df') }, '', coat('#a84c39') + glasses)}
    <path d="M0 150H160V238H0Z" fill="#a97a55"/><path d="M0 144H160V156H0Z" fill="#c9975c"/>
    ${flask(66, 146, 0.95, '#6a98bd', '#a9cbe3')}${S('M66 102Q68 80 80 88T92 122', '#fbf7ea', 2.2)}${spool(97, 131, 0.62, '#fbf7ea', '#cfc7ae', '#dcd6c2')}
    <path d="M160 178H320V238H160Z" fill="#a9805a"/><path d="M160 174H320V180H160Z" fill="#fffdf8"/><path d="M176 14H304V174H176Z" fill="#c9a27c"/><path d="M182 20H298V174H182Z" fill="#dbe6ea"/>
    ${shadow(240, 176, 34, 5)}<path d="M228 122H252L254 176H243L240 134L237 176H226Z" fill="#54636f"/><path d="M243 124H252L254 176H247Z" fill="#43505a"/>
    <path d="M232 34H248V46H232Z" fill="#d9b98f"/><ellipse cx="240" cy="34" rx="8" ry="3" fill="#a97a45"/>
    <path d="M230 44L212 52Q208 54 207 62L202 110H213L218 78V134H262V78L267 110H278L273 62Q272 54 268 52L250 44Z" fill="#6f7f8c"/><path d="M250 44L268 52Q272 54 273 62L278 110H267L262 78V134H252Q260 90 254 60Z" fill="#54636f"/><path d="M231 44L240 86L249 44Z" fill="${WHITE}"/><path d="M237.500 47H242.500L244 70L240 80L236 70Z" fill="#c9634e"/><path d="M230 44L222 58L228 62L226 68L240 92V86L231 44ZM250 44L258 58L252 62L254 68L240 92V86L249 44Z" fill="#8d9ca8"/><circle cx="241" cy="102" r="1.900" fill="#3a444c"/><circle cx="241" cy="114" r="1.900" fill="#3a444c"/><path d="M247 74h9v3h-9z" fill="${WHITE}"/>
    ${next(156, 90)}
    ${T(80, 182, '1941ねん イギリス', 13, '#fff')}${B(80, 202, 'テリレン', 14.5, '#fff')}${T(80, 224, 'さいしょの ポリエステル', 12.5, '#fff')}${T(240, 200, '1951ねん アメリカ', 13, '#fff')}${B(240, 221, 'ダクロンの スーツ', 14.5, '#fff')}`);

  // ---------- ビニロン ----------
  add('ch-vinylon', '320 242', '1939ねん、きょうと ていこく だいがくの さくらだ いちろうらが にほんの ぎじゅつで はじめての ごうせい せんい ビニロンを かんせいさせた。1950ねんに クラレが ほんかくてきに つくりはじめた', `
    <rect width="166" height="242" fill="#e3d6bd"/><rect x="166" width="166" height="242" fill="#bcd6e0"/>
    <path d="M10 18H56V74H10Z" fill="#a97a55"/><path d="M13 21H31.500V71H13ZM34.500 21H53V71H34.500Z" fill="#cfe3ea"/><path d="M104 40H166V45H104Z" fill="#a97a55"/><rect x="112" y="18" width="11" height="22" rx="2" fill="#a9653c"/><rect x="126" y="22" width="11" height="18" rx="2" fill="#6f7f88"/><rect x="140" y="16" width="10" height="24" rx="2" fill="#a9653c"/>
    ${who(68, 172, 2.4, { hair: '#2f2a28', top: WHITE, legs: false, arm: S('M-6 -21.500L-8.600 -13.500', WHITE, 3.6) + S('M6 -21.500L13.500 -23', WHITE, 3.6) + `<circle cx="15.200" cy="-23.300" r="2" fill="${SK}"/>` }, '', coat('#4a4f52') + glasses)}
    ${S('M105 116Q112 96 122 112T112 136T128 128', '#fbf7ea', 3)}
    <path d="M0 146H166V242H0Z" fill="#8a6449"/><path d="M0 140H166V152H0Z" fill="#b0835a"/>${flask(26, 142, 0.95, '#e5b844', '#f6dd96')}${spool(130, 122, 0.9, '#fbf7ea', '#cfc7ae', '#dcd6c2')}
    ${cloud(184, 26, 0.6)}<path d="M262 24H276V100H262Z" fill="#c98a6a"/><path d="M271 24H276V100H271Z" fill="#a96c50"/><path d="M261 32H277V38H261Z" fill="${WHITE}"/>${cloud(290, 20, 0.55, '#e6eef0')}
    <path d="M166 158Q230 148 320 158V200H166Z" fill="#a9c79a"/>
    <path d="M176 100L198 72V100L226 72V100L254 72V100L282 72V100L308 72V164H176Z" fill="#a9b4ba"/><path d="M198 72V100H176ZM226 72V100H198ZM254 72V100H226ZM282 72V100H254ZM308 72V100H282Z" fill="#7d8c95"/><path d="M176 100H308V164H176Z" fill="#d3d9d8"/><path d="M176 100H308V105H176Z" fill="#b7c0c2"/><path d="${N(5, i => `M${184 + i * 16} 114h11v14h-11z`)}" fill="#8fb6c9"/><path d="M268 116H300V164H268Z" fill="#6f7f88"/><path d="M272 120H296V164H272Z" fill="#54636b"/>
    ${spool(200, 156, 0.85, '#fbf7ea', '#cfc7ae', '#dcd6c2')}${spool(232, 156, 0.85, '#fbf7ea', '#cfc7ae', '#dcd6c2')}
    ${next(164, 92)}
    <path d="M0 200H320V242H0Z" fill="#dcc39c"/><path d="M166 172H320V200H166Z" fill="#8a7a69"/><path d="M0 172H166V200H0Z" fill="#6f4e38"/>
    ${T(83, 191, '1939ねん さくらだ いちろう', 11.6, '#fff')}${T(243, 191, '1950ねん こうじょうで', 12.5, '#fff')}
    ${B(160, 217, 'ビニロン', 14)}${T(160, 234, 'にほんの ぎじゅつで はじめての ごうせい せんい', 12)}`);

  // ---------- いとを つくった ひとたち ----------
  {
    const H = 54, R = [['やく3まんねんまえ', 'ほらあなの ひとびと', 'あまを よって そめる'], ['1884ねん', 'シャルドネ', 'ひとの つくる きぬ'], ['1892ねん', 'クロス・ベバン・ビードル', 'ビスコース'], ['1935ねん', 'カロザース', 'ナイロン66'], ['1939ねん', 'さくらだ いちろう', 'ビニロン'], ['1941ねん', 'ウィンフィールドと ディクソン', 'ポリエステル']];
    const lab = (x, y, z, c, g) => `<use href="#clothes-ch-people-l" transform="translate(${x} ${y}) scale(${z})" color="${c}"/>${g ? `<use href="#clothes-ch-people-g" transform="translate(${x} ${y}) scale(${z})"/>` : ''}`, us = (k, x, y, z, c) => `<use href="#clothes-ch-people-${k}" transform="translate(${x} ${y}) scale(${z})"${c ? ` color="${c}"` : ''}/>`;
    const beard = P('M-6 -27.500Q0 -22 6 -27.500Q5 -20.500 0 -20.500T-6 -27.500Z', 'currentColor') + S('M-3 -27.200Q0 -28.800 3 -27.200', 'currentColor', 1.6), hc = 'currentColor';
    const pic = [
      `<path d="M0 0H112V54H0Z" fill="#7d6a58"/><path d="M8 54V24Q14 4 50 4T104 22V54Z" fill="#c9a884"/><path d="M8 46Q56 40 104 46V54H8Z" fill="#a98a63"/>${us('c', 32, 57, 1, '#4a3428')}${us('c', 62, 56, 0.95, '#7a553c')}${S('M43 45Q48 40 52 45', '#e0b0a0', 2.4)}<path d="M80 40Q90 36 100 40L97 50H83Z" fill="#6f4e38"/><ellipse cx="90" cy="40" rx="10" ry="3" fill="#a84c39"/>${S('M88 40Q86 28 94 26T104 20', '#d98472', 2.4)}`,
      `<path d="M0 0H112V54H0Z" fill="#cbb7a4"/>${us('m', 34, 52, 1.02, '#5a4334')}<path d="M0 43H112V54H0Z" fill="#8a6449"/><path d="M0 42H112V45H0Z" fill="#b0835a"/>${us('f', 68, 42, 0.62, '#e8d9b2')}${us('s', 94, 32, 0.52)}${S('M68 14Q76 4 84 18T94 26', '#fbf7ea', 1.6)}`,
      `<path d="M0 0H112V54H0Z" fill="#c3cfc4"/>${us('m', 18, 52, 0.95, '#8a7a69')}${us('m', 42, 52, 0.98, '#5a4334')}${us('m', 66, 52, 0.95, '#a9764a')}<path d="M0 43H112V54H0Z" fill="#8a6449"/><path d="M0 42H112V45H0Z" fill="#b0835a"/>${us('f', 94, 42, 0.72, '#e2a95a')}`,
      `<path d="M0 0H112V54H0Z" fill="#cfdcd4"/>${lab(34, 52, 1.02, '#4a3a30', 1)}<path d="M0 43H112V54H0Z" fill="#a97a55"/><path d="M0 42H112V45H0Z" fill="#c9975c"/>${beads(58, 34, 4, 6, 2.5, 3.2, ...CG)}${beads(82, 34, 4, 6, 2.5, 3.2, ...CB)}${S('M76 36.500L82 31.500', '#4a4f52', 1.4)}`,
      `<path d="M0 0H112V54H0Z" fill="#e3d6bd"/>${lab(34, 52, 1.02, '#2f2a28', 1)}<path d="M0 43H112V54H0Z" fill="#8a6449"/><path d="M0 42H112V45H0Z" fill="#b0835a"/>${us('f', 68, 42, 0.62, '#e5b844')}${us('s', 94, 32, 0.52)}`,
      `<path d="M0 0H112V54H0Z" fill="#cdd9d4"/>${lab(22, 52, 1, '#8a5a3a', 0)}${lab(50, 52, 0.95, '#4a3a30', 1)}<path d="M0 43H112V54H0Z" fill="#a97a55"/><path d="M0 42H112V45H0Z" fill="#c9975c"/>${us('f', 76, 42, 0.62, '#6a98bd')}${us('s', 98, 32, 0.52)}`];
    add('clothes-ch-people', '320 324', 'すこしずつ いまの いとに した ひとたち：ほらあなの ひとびと、シャルドネ、クロスと ベバンと ビードル、カロザース、さくらだ いちろう、ウィンフィールドと ディクソン', `
    <defs><g id="clothes-ch-people-l">${person(0, 0, 1, { hair: 'currentColor', top: WHITE, legs: false, arm: SL(WHITE) })}${coat('#4f6f8c')}</g><g id="clothes-ch-people-g">${glasses}</g><g id="clothes-ch-people-m">${person(0, 0, 1, { hair: hc, top: '#5a5f70', legs: false, arm: SL('#5a5f70') })}${suit('#a84c39')}${beard}</g><g id="clothes-ch-people-c">${person(0, 0, 1, { hair: hc, long: true, top: '#a9764a', legs: false, arm: SL('#a9764a') })}</g><g id="clothes-ch-people-f">${flask(0, 0, 1, hc, '#fffdf8')}</g><g id="clothes-ch-people-s">${spool(0, 0, 1, '#fbf7ea', '#cfc7ae', '#dcd6c2')}</g></defs>${bg(324, '#e9d8b8')}${R.map(([y, n, d], i) => `${i % 2 ? `<rect y="${i * H}" width="320" height="${H}" fill="#dcc7a0"/>` : ''}${G(0, i * H, 1, 0, pic[i])}${B(128, i * H + 16, y, 12.5, '#a34a35', 'start')}${T(128, i * H + 32, n, 12.5, '', 'start')}${T(128, i * H + 48, d, 12.5, '', 'start')}`).join('')}
    <path d="M112 0H117V324H112Z" fill="#b98f63"/>${N(6, i => `<circle cx="114.500" cy="${i * H + 27}" r="5.500" fill="${WHITE}"/><circle cx="114.500" cy="${i * H + 27}" r="3.500" fill="#c9634e"/>`)}`);
  }
  // ---------- みてみよう：タグ ----------
  {
    const lb = (x, y, s, w) => `<path d="M${x} ${y - 40}V${y - 8}" stroke="${WHITE}" stroke-width="1.600"/><rect x="${x - w / 2 + 2}" y="${y - 6}" width="${w}" height="30" rx="2" fill="#2a2924" opacity=".18"/><rect x="${x - w / 2}" y="${y - 9}" width="${w}" height="30" rx="2" fill="${WHITE}"/><path d="M${x - w / 2} ${y - 9}h${w}v4h${-w}z" fill="#e6dfcd"/>${T(x, y + 11, s, 12.5)}`;
    add('clothes-ch-look', '320 238', 'いえの ふくの タグで レーヨン、ナイロン、ポリエステル、アクリルの なまえを さがし、うまれた じゅんに ならべて みる', `
    ${bg(238, '#dcc79b')}<path d="M0 0H320V184H0Z" fill="#c9cf9f"/>${S(N(13, i => `M0 ${8 + i * 14}H320`), '#bcc38f', 1.4)}<path d="M0 180H320V187H0Z" fill="#6f7f5a"/>
    ${lb(41, 155, 'レーヨン', 64)}${lb(120, 155, 'ナイロン', 64)}${lb(200, 155, 'ポリエステル', 82)}${lb(280, 155, 'アクリル', 64)}
    ${G(41, 34, 1, 0, P('M-9 0L-28 6L-37 38L-26 42L-22 32L-30 108Q-15 114 0 108T30 108L22 32L26 42L37 38L28 6L9 0Q0 12 -9 0Z', '#c98aa0') + P('M9 0L28 6L37 38L26 42L22 32L30 108Q24 112 14 110Q18 60 12 4Z', '#a96c84') + S('M-14 40L-18 104M0 44V104', '#a96c84', 1.6) + S('M-9 0Q0 12 9 0', '#e8b9c8', 3))}
    ${G(120, 34, 1, 0, P('M-13 2Q-14 -16 0 -16T13 2L28 8L36 84H24L22 44V106H-22V44L-24 84H-36L-28 8Z', '#5f9f7f') + P('M13 2L28 8L36 84H24L22 44V106H10Q16 50 8 4Z', '#47805f') + P('M-9 2Q-9 -10 0 -10T9 2Q0 10 -9 2Z', '#3a6b50') + S('M0 6V104', '#f2cf6b', 2.4) + P('M-22 100H22V106H-22ZM-36 78H-24V84H-36ZM24 78H36V84H24Z', '#3a6b50'))}
    ${tee(200, 50, 0.65, '#6a98bd', '#9cc0da', '#4f7fa8')}<path d="M182 86H218V92H182ZM182 102H218V108H182Z" fill="#cfe3ea"/>
    ${G(279, 34, 1, 0, P('M-11 0L-28 8L-38 82L-25 86L-22 44V106H22V44L25 86L38 82L28 8L11 0Q0 10 -11 0Z', '#e5b844') + P('M11 0L28 8L38 82L25 86L22 44V106H10Q18 50 12 2Z', '#c9962c') + S('M-22 101H22M-36 78L-25 81M36 78L25 81', '#a87a20', 5) + S('M-15 24l5 5l5 -5l5 5l5 -5l5 5l5 -5M-15 34l5 5l5 -5l5 5l5 -5l5 5l5 -5', WHITE, 2) + S('M-11 0Q0 10 11 0', '#a87a20', 4))}
    
    ${B(160, 208, 'どれが さきに うまれた？', 14.5)}${T(160, 228, 'タグを みて ならべて みよう', 13)}`);
  }

  // ---------- 「ふく」の よみと いみ ----------
  add('cw-fuku-reading', '320 236', '「ふく」は ちゅうごくから きた かんじの よみかた（おんよみ）。いみは「みに つける もの」と「つきしたがう」', `
    ${table(236, '#b98a5f', '#a97a50')}<path d="M14 56H306V222H14Z" fill="#2a2924" opacity=".16"/><path d="M8 50H312V214H8Z" fill="#a84c39"/><path d="M14 46Q90 36 160 50Q230 36 306 46V204Q230 194 160 208Q90 194 14 204Z" fill="#fbf4e2"/><path d="M160 50Q230 36 306 46V204Q230 194 160 208Z" fill="#f1e6cc"/><path d="M148 48L160 50L172 48V205L160 208L148 205Z" fill="#dccfae"/>
    <path d="M26 58H142V142H26Z" fill="#cfe3ea"/><path d="M178 58H294V142H178Z" fill="#dfe8c9"/>
    <path d="M36 66H132" stroke="#8a6449" stroke-width="4" stroke-linecap="round"/>${S('M62 66V72M106 66V72', '#5d6c75', 2)}${shirt(62, 78, 0.56, '#8fb6d3', '#b9d6e8', '#6a98bd', '#4f7fa8')}${pants(107, 72, 0.6, '#4f6f8c', '#7ba5c6', '#3f5a74')}
    <path d="M178 126H294V142H178Z" fill="#c9b98f"/>${who(264, 136, 1.5, { top: '#c9634e', bottom: '#5a5f70', hair: '#4a3a30' })}${who(210, 136, 1.2, { top: '#6a98bd', bottom: '#5a5f70', hair: '#6b4a35' })}${flow(244, 116, 8)}
    ${B(84, 166, 'みに つける もの', 13.5)}${T(84, 186, '（ようふく）', 13)}${B(236, 166, 'つきしたがう', 13.5)}${T(236, 186, '（ふくじゅう）', 13)}
    <path d="M22 10H298V34H22Z" fill="#8a6449"/>${tag(94, 22, 'ふく（かんおん）', null, null, 13)}${tag(226, 22, 'ぶく（ごおん）', null, null, 13)}`);

  // ---------- 「ふく」の じの はじまり ----------
  add('cw-fuku-origin', '320 236', 'しらかわ しずかの せつでは、「ふく」の じは もとは したがって つかえる ぎしきを あらわした。「みに つける」は あとから ひろがった いみ', `
    <rect width="184" height="236" fill="#cdb08a"/><rect x="184" width="136" height="236" fill="#dbe6e0"/>
    <path d="M0 0H184V20H0Z" fill="#7a4a38"/><path d="M0 18H184V24H0Z" fill="#a9653c"/><path d="M10 24H26V150H10ZM158 24H174V150H158Z" fill="#a84c39"/><path d="M20 24H26V150H20ZM168 24H174V150H168Z" fill="#8a3a2c"/><path d="M34 34H150V112H34Z" fill="#dcc39c"/>${S('M34 60H150M34 86H150', '#cdb08a', 2)}
    <path d="M0 146H184V190H0Z" fill="#a97a55"/><path d="M6 158H176L184 176H0Z" fill="#c9a86a"/>
    ${shadow(66, 168, 42, 5)}<path d="M28 166Q24 146 40 130Q50 112 72 112Q88 118 86 138L92 152Q90 168 78 168H34Q28 168 28 166Z" fill="#6f8f8a"/><path d="M28 166Q26 150 40 142Q58 152 92 152Q90 168 78 168H34Q28 168 28 166Z" fill="#54736e"/>${S('M66 124Q82 142 104 140', '#7fa09a', 13)}${S('M97 136L101 146', '#e8dfc4', 3)}<circle cx="110" cy="140" r="5" fill="${SK}"/>${S('M40 139Q58 148 84 142', '#a84c39', 4)}
    <g transform="rotate(16 82 100)"><circle cx="82" cy="98" r="17" fill="${SK}"/><path d="M64 100C60 82 70 78 82 78S100 82 99 92Q86 88 76 94Q72 104 66 108Z" fill="#3a302c"/><circle cx="74" cy="75" r="7" fill="#3a302c"/><path d="M69 80H80V84H69Z" fill="#a84c39"/>${S('M90 100Q93 102 96 100M91 108Q93 109 95 108', INK, 1.4)}<circle cx="88" cy="106" r="3" fill="#e3aab2"/></g>
    <path d="M116 142H164Q162 156 150 157H130Q118 156 116 142Z" fill="#7f8f6a"/><path d="M132 156H148L152 168H128Z" fill="#66754f"/><ellipse cx="140" cy="142" rx="24" ry="6" fill="#a9b88f"/><ellipse cx="140" cy="142.500" rx="19" ry="4" fill="#8fc0dc"/>${S('M121 149H159', '#a9b88f', 1.6)}
    <path d="M184 166H320V190H184Z" fill="#d8bd97"/><path d="M184 162H320V167H184Z" fill="${WHITE}"/><path d="M284 40H312V166H284Z" fill="#a97a55"/><path d="M287 43H309V163H287Z" fill="#cfe3ea"/>${S('M291 60L304 48M291 74L307 58', WHITE, 2)}
    ${shadow(244, 178, 26)}${who(244, 178, 2.55, { top: WHITE, bottom: '#4f6f8c', arm: S('M-6 -21.500L-11 -18L-6 -15.500M6 -21.500L11 -18L6 -15.500', '#c9634e', 3.8) }, '', P('M-5.500 -24H-2.500L-2 -12L-7.200 -11.800L-7.200 -20ZM5.500 -24H2.500L2 -12L7.200 -11.800L7.200 -20Z', '#c9634e') + S('M-6 -21.500L-11 -18L-4.500 -15.500M6 -21.500L11 -18L4.500 -15.500', '#d98472', 3.4) + `<circle cx="-3" cy="-15" r="1.900" fill="${SK}"/><circle cx="3" cy="-15" r="1.900" fill="${SK}"/>`)}
    ${flow(198, 98, 18, '#e09d62', 10)}
    <path d="M0 188H320V236H0Z" fill="#e6cfa4"/>${B(90, 206, 'したがって つかえる', 13.5)}${B(250, 206, 'みに つける', 13.5)}${T(160, 227, 'しらかわ しずかの せつ（ほかの せつも ある）', 12.5)}`);

  // ---------- きもの ----------
  add('cw-kimono', '320 236', '「きもの」は もとは きる もの ぜんぶの こと。ようふくが はいって きてから、それと くべつして わふくの ことに なった', `
    <rect width="156" height="236" fill="#e3d3b4"/><rect x="156" width="164" height="236" fill="#d3e0de"/><path d="M0 174H156V236H0Z" fill="#b9975f"/><path d="M156 174H320V236H156Z" fill="#b0835a"/><path d="M0 170H156V176H0Z" fill="#8a6449"/><path d="M156 170H320V176H156Z" fill="${WHITE}"/>
    <path d="M12 26H146V31H12Z" fill="#6f4e38"/><path d="M16 22H21V180H16ZM137 22H142V180H137Z" fill="#8a6449"/><path d="M6 178H31V184H6ZM127 178H152V184H127Z" fill="#6f4e38"/>
    ${kimono(70, 32, 0.7, '#c9634e', '#a84c39', '#f0b27a')}${G(118, 32, 0.6, 0, P('M-14 0H14L32 100H2L0 40L-2 100H-32Z', '#54736e') + P('M14 0L32 100H2L0 40L6 0Z', '#3f5a56') + S('M-9 8L-20 98M-3 8L-10 98M9 8L20 98M3 8L10 98', '#6f8f8a', 2) + P('M-15 0H15V7H-15Z', '#e8dfc4'))}
    ${G(39, 137, 0.36, 0, P('M-12 0L-46 4V40H-24V84H24V40H46V4L12 0L0 10Z', '#3f6789') + P('M46 4V40H24V84H8Q14 50 12 0Z', '#2f5273') + S('M-10 1L-5 82M10 1L5 82', '#cfe3ea', 6))}<path d="M84 146H130L128 164H86Z" fill="#fbf4e2"/><path d="M84 146H130L129 152H85Z" fill="#e5b844"/><path d="M86 158H128V164H86Z" fill="#c98aa0"/>
    ${flow(168, 108, 12, '#e09d62', 9)}
    <path d="M176 26H314" stroke="#5d6c75" stroke-width="4" stroke-linecap="round"/>${S('M208 26V32M280 26V32', '#5d6c75', 2.4)}<path d="M243 20V166" stroke="#8fa3a0" stroke-width="2.500" stroke-dasharray="6 5"/>
    ${kimono(209, 34, 0.56, '#c9634e', '#a84c39', '#f0b27a')}${shirt(281, 38, 0.62)}${G(281, 100, 0.42, 0, P('M-22 0H22L30 88H5L0 30L-5 88H-30Z', '#4f7fa8') + P('M22 0L30 88H18L10 0ZM0 30L-5 88H-12Z', '#3f6789'))}
    ${tag(209, 138, 'わふく', null, null, 13)}${tag(281, 153, 'ようふく', null, null, 13)}
    ${T(78, 203, 'もと：', 13, '#fff')}${B(78, 222, 'きる もの ぜんぶ', 13.5, '#fff')}${T(238, 203, 'いま：', 13, '#fff')}${B(238, 222, 'きもの＝わふく', 13.5, '#fff')}`);

  // ---------- ようふくと わふく ----------
  {
    const H = 56, pic = [
      `<path d="M0 0H92V56H0Z" fill="#cbb48e"/><path d="M0 44H92V56H0Z" fill="#8a6449"/><path d="M12 14L58 10L64 44L18 48Z" fill="#54736e"/><path d="M16 12L60 9L66 41L22 44Z" fill="#fbf4e2"/>${S('M26 18L28 38M33 17L35 34M40 17L42 38M47 16L49 32M54 15L56 36', '#8d8577', 1.8)}${S('M84 6L72 38', '#a97a45', 4)}${P('M74 34L70 46L69 36Z', INK)}`,
      `<path d="M0 0H92V56H0Z" fill="#cfe0e6"/><path d="M0 14H22V56H0ZM70 8H92V56H70Z" fill="#c98a6a"/><path d="M5 20h10v12H5zM75 14h11v14H75z" fill="#f6ead0"/><path d="M0 49H92V56H0Z" fill="#b9a98c"/>${who(46, 54, 1.12, { top: '#4a4f5c', bottom: '#5f6877', hair: '#2f2a28' }, '', suit('#7a3a30') + P('M-7 -14H-1L-6 -8ZM7 -14H1L6 -8Z', '#4a4f5c') + P('M-6 -37H6V-46Q0 -48 -6 -46ZM-10.500 -36.500Q0 -33 10.500 -36.500Q0 -40 -10.500 -36.500Z', '#33373f') + S('M-3 -27.400Q0 -29 3 -27.400', '#2f2a28', 1.6))}`,
      `<path d="M0 0H92V56H0Z" fill="#dfe0c4"/><path d="M0 8H92V13H0Z" fill="#7a5a44"/><path d="M4 13H40V48H4ZM52 13H88V48H52Z" fill="#fbf4e2"/>${S('M16 13V48M28 13V48M4 25H40M4 37H40M64 13V48M76 13V48M52 25H88M52 37H88', '#b9975f', 1.2)}<path d="M0 48H92V56H0Z" fill="#b9975f"/>${who(30, 55, 1.12, { top: '#4f6f8c', legs: false, hair: '#2f2a28', arm: ' ' }, '', robe('#4f6f8c', '#3f5a74', '#2f3f50'))}${who(63, 55, 1.08, { top: '#a96c84', legs: false, hair: '#2f2a28', arm: ' ' }, P('M-5 -40Q0 -48 5 -40Z', '#2f2a28'), robe('#a96c84', '#8a5068', '#e5b844'))}`,
      `<path d="M0 0H92V56H0Z" fill="#cfe3ea"/><path d="M0 46Q46 38 92 46V56H0Z" fill="#a9c79a"/><path d="M50 8H88V13H50ZM54 20H84V24H54ZM57 10H62V48H57ZM76 10H81V48H76Z" fill="#c9634e"/>${who(30, 55, 1.12, { top: '#d98472', legs: false, hair: '#4a3428', arm: ' ' }, '', robe('#d98472', '#c9634e', '#5f9f7f') + `<circle cx="7" cy="-37" r="2.600" fill="#f2cf6b"/>`)}`];
    add('cw-yofuku-wafuku', '320 224', '1867ねんの にっきに ようふくの ことばが みえ、めいじの はじめに せいようふくを りゃくした ようふくが ひろまり、それまでの ふくを わふくと よぶように なった', `
    ${bg(224, '#ead9ba')}<path d="M0 56H320V112H0ZM0 168H320V224H0Z" fill="#dcc7a0"/>${pic.map((p, i) => G(0, i * H, 1, 0, p)).join('')}<path d="M92 0H97V224H92Z" fill="#b98f63"/>
    ${[['1867ねん', ['にっきに「ようふく」の ことば']], ['めいじの はじめ', ['「せいようふく」が ひろまり、', 'りゃくして「ようふく」']], ['めいじ', ['それまでの ふくを「わふく」と よぶ']], ['いま', ['「きもの」＝わふくの いみにも']]].map(([y, l], i) => { const o = i * H + (l.length > 1 ? 16 : 24); return `<circle cx="94.500" cy="${i * H + 28}" r="5.500" fill="${WHITE}"/><circle cx="94.500" cy="${i * H + 28}" r="3.500" fill="${i < 2 ? '#4f7fa8' : '#c9634e'}"/>${B(107, o, y, 13, i < 2 ? '#2f5f88' : '#a34a35', 'start')}${l.map((t, k) => T(107, o + 17 + k * 16, t, 12, '', 'start')).join('')}`; }).join('')}`);
  }

  // ---------- クローズ＝ぬのたち ----------
  {
    const fold = (x, y, w, c, l, d) => `<path d="M${x} ${y}H${x + w}V${y + 20}H${x}Q${x - 9} ${y + 10} ${x} ${y}Z" fill="${c}"/><path d="M${x} ${y}H${x + w}V${y + 5}H${x - 4}Z" fill="${l}"/>${S(`M${x} ${y + 9}H${x + w}M${x} ${y + 14}H${x + w}`, d, 1.6)}`;
    add('cw-cloth', '320 220', 'えいごの クローズ（ふく）は、ふるい えいごの クラス（ぬの）の ふくすうの かたちから きた', `
    ${bg(220, '#c9bfa6')}<path d="M0 0H320V14H0Z" fill="#8a6449"/><path d="M40 14H52V160H40ZM268 14H280V160H268Z" fill="#a98a63" opacity=".5"/><path d="M0 158H320V220H0Z" fill="#8a6449"/><path d="M0 152H320V163H0Z" fill="#b98f63"/>
    ${shadow(76, 154, 62, 4)}${fold(24, 132, 104, '#6a98bd', '#9cc0da', '#4f7fa8')}${fold(30, 112, 94, '#5f9f7f', '#8cc0a4', '#47805f')}${fold(26, 92, 100, '#c9634e', '#e08a72', '#a84c39')}${fold(32, 72, 88, '#e5b844', '#f6dd96', '#c9962c')}${fold(28, 52, 96, '#f1e6cc', '#fffaf0', '#cfc09a')}
    ${flow(186, 100, 26, '#e09d62', 10)}
    ${S('M250 24V34M222 46L250 33L278 46', '#6f4e38', 3)}
    <path d="M238 42L212 52L196 92L212 100L226 76L224 96L208 148Q250 158 292 148L276 96L274 76L288 100L304 92L288 52L262 42Q250 56 238 42Z" fill="#c9634e"/><path d="M262 42L288 52L304 92L288 100L274 76L276 96L292 148Q282 152 270 153Q268 90 258 46Z" fill="#a84c39"/><path d="M225 92H275L276 99H224Z" fill="#e5b844"/><path d="M211 139L208 148Q250 158 292 148L289 139Q250 149 211 139Z" fill="#6a98bd"/>${S('M238 42Q250 56 262 42', '#f1e6cc', 4)}${S('M237 102L230 136M250 102V140', '#a84c39', 1.8)}
    ${tag(76, 34, 'ぬのが いくつも', null, null, 13)}
    ${B(76, 185, 'クラス（ぬの）', 14, '#fff')}${B(250, 185, 'クローズ（ふく）', 14, '#fff')}${T(76, 206, 'ふるい えいご', 12.5, '#fff')}${T(250, 206, 'いまの えいご', 12.5, '#fff')}`);
  }
  // ---------- ワイシャツ ----------
  add('cw-yshirt', '320 236', 'ワイシャツは えいごの ホワイト シャツ（しろい シャツ）が なまった ことば。えりの かたちが ワイの もじに みえるから では ない', `
    ${bg(236, '#5f86a4')}<path d="M0 0H138V236H0Z" fill="#54789a"/><path d="M8 20H130" stroke="#c9975c" stroke-width="5" stroke-linecap="round"/>${S('M69 20V26M42 40L69 27L96 40', '#c9975c', 3)}${shirt(69, 40, 1.28)}
    ${B(228, 32, '<tspan fill="#a9c6d8">ホ</tspan>ワイ<tspan fill="#a9c6d8">ト</tspan> シャツ', 21, '#fff')}${T(228, 53, '（しろい シャツ）', 13, '#fff')}
    ${arrow(228, 86, 180, 18, '#f0b27a', 9)}
    ${B(228, 112, 'ワイ シャツ', 21, '#fff')}
    <path d="M0 196H320V236H0Z" fill="#c9975c"/><path d="M0 192H320V199H0Z" fill="#e3bd8d"/>
    ${S('M56 48L69 63L82 48M69 63V84', '#c9634e', 4.5, ' stroke-dasharray="7 6"')}
    <rect x="150" y="126" width="158" height="26" rx="13" fill="${WHITE}"/>${S('M150 139L78 74', WHITE, 1.4)}<circle cx="75" cy="71" r="3" fill="${WHITE}"/>${T(229, 143.500, 'えりの ワイ では ない', 13)}
    <g transform="translate(44 0)"><path d="M160 170L200 164L206 192L166 198Z" fill="#8a3a2c"/><path d="M163 168L203 162L208 188L168 194Z" fill="#fbf4e2"/><path d="M160 165L200 159L206 187L166 193Z" fill="#c9634e"/><path d="M174 168L190 165.600L192 174L176 176.500Z" fill="#fbf4e2"/></g>
    ${T(229, 218, '1915ねんの しょうせつに', 12.5)}${B(69, 218, 'しろい シャツ', 13.5)}`);

  // ---------- ティーシャツ ----------
  add('cw-tshirt', '320 236', 'ティーシャツは たいらに おくと ティーの もじの かたちに みえるので その なまえ。えいごでの きろくは 1920ねんから', `
    ${table(236)}${G(163, 25, 1.4, 0, `<path d="M-15 0L-28 5L-58 12V42L-28 40V108H28V40L58 42V12L28 5L15 0Q0 14 -15 0Z" fill="#2a2924" opacity=".18"/>`)}${tee(160, 20, 1.4, '#6a98bd', '#8fb6d3', '#5788ad')}
    ${S('M88 58H232M160 58V158', WHITE, 9, ' stroke-dasharray="13 13"')}
    <path d="M0 122L38 104L48 122L0 152Z" fill="#c9634e"/><path d="M36 106L56 88Q64 74 76 71Q82 72 80 77L70 88L84 84Q90 86 86 91L74 98L84 97Q88 100 83 104L64 114L48 122Z" fill="${SK}"/>${S('M70 88L62 92M74 98L64 101', SD, 1.8)}
    <path d="M0 182H320V236H0Z" fill="#a97a50"/>${B(160, 204, 'たいらに おくと ティーの もじ', 14.5, '#fff')}${T(160, 225, 'えいごの きろくは 1920ねんから', 13, '#fff')}`);

  // ---------- ズボン ----------
  add('cw-zubon', '320 232', 'ズボンは フランスごの ジュポン（ペチコート）から と いわれるが、はっきり しない。ばくまつから つかわれた', `
    <rect width="150" height="232" fill="#dfcfd9"/><rect x="150" width="170" height="232" fill="#cfdcd8"/><path d="M0 168H320V232H0Z" fill="#8a6449"/><path d="M0 164H150V170H0Z" fill="${WHITE}"/><path d="M150 164H320V170H150Z" fill="#b9975f"/><path d="M12 16H40V96Q26 86 12 96Z" fill="#c9a7bb"/><path d="M14 14H38V20H14Z" fill="#a9764a"/>
    ${shadow(78, 170, 46, 5)}<path d="M74 24H82V46H74Z" fill="#a97a45"/><circle cx="78" cy="22" r="6" fill="#c9975c"/>
    <path d="M60 42Q78 48 96 42L102 62Q116 118 124 160Q116 168 108 162T93 162T78 162T63 162T48 162T32 160Q40 118 54 62Z" fill="#fbf7ee"/><path d="M96 42L102 62Q116 118 124 160Q116 168 108 162T93 162Q96 100 86 45Z" fill="#dedacd"/><path d="M60 42Q78 48 96 42L98 50Q78 56 58 50Z" fill="#e3aab2"/>${S('M42 120q9 6 18 1t18 1t18 0t18 -2M36 142q10 6 21 1t21 1t21 0t20 -2', '#cbbfae', 2)}${S('M68 56L56 116M78 56V116M88 56L98 116', '#dedacd', 2)}
    <path d="M160 26H312V32H160Z" fill="#8a6449"/><path d="M164 32H226V164H164ZM250 32H308V164H250Z" fill="#f4ecd6"/>${S('M185 32V164M205 32V164M164 76H226M164 120H226M269 32V164M289 32V164M250 76H308M250 120H308', '#b9975f', 1.6)}
    ${shadow(240, 172, 30, 5)}${who(240, 172, 3, { hair: '#2f2a28', top: '#4f6f8c', bottom: '#7a5a44', arm: ' ' }, `<circle cy="-41" r="3.200" fill="#2f2a28"/>`, P('M-8 -22L-13.500 -13L-8 -10.500L-5 -17ZM8 -22L13.500 -13L8 -10.500L5 -17Z', '#4f6f8c') + P('M8 -22L13.500 -13L8 -10.500L7 -14Z', '#3f5a74') + `<circle cx="-10.600" cy="-10.800" r="1.700" fill="${SK}"/><circle cx="10.600" cy="-10.800" r="1.700" fill="${SK}"/>` + S('M3 -24L-1.500 -16M-3 -24L1 -17', WHITE, 1.4) + P('M-7 -16H7V-13H-7Z', '#3a302c') + P('M2 -13H5.600L5 -2.500H3Z', '#5f4434'))}
    ${flow(178, 92, 26, '#e09d62', 10)}<circle cx="153" cy="66" r="15" fill="#fffdf8"/>${B(153, 73.500, '？', 20, '#a84c39')}
    ${tag(288, 104, 'ズボン', 248, 142, 13)}
    ${T(80, 190, 'ジュポン（ペチコート）', 12.5, '#fff')}${T(240, 190, 'ばくまつから ズボン', 12.5, '#fff')}
    <path d="M0 200H320V232H0Z" fill="#dcc39c"/>${T(160, 221, 'いみの つながりは はっきり しない', 13.5)}`);

  // ---------- ジーンズと デニム ----------
  {
    const g = l => l.map(([a, b]) => `${(84 + (a - 4.36) * 27).toFixed(1)} ${(92 - (b - 43.84) * 37).toFixed(1)}`).join('L');
    const c1 = [[1, 42.4], [3.1, 42.4], [3.05, 43], [3.5, 43.28], [4, 43.55], [4.6, 43.38], [5.05, 43.36], [5.4, 43.22], [5.95, 43.05], [6.6, 43.2], [7, 43.53], [7.5, 43.78]], c2 = [[7.5, 43.78], [7.9, 43.85], [8.2, 43.98], [8.5, 44.3], [8.93, 44.41], [9.3, 44.28], [9.85, 44.05], [10.2, 43.85], [10.3, 43.45], [10.55, 42.95], [11.1, 42.4], [12.2, 41.7], [13.6, 41]];
    add('cw-jeans', '320 246', 'ジーンズは イタリアの まち ジェノバの ぬの から、デニムは フランスの まち ニームの サージ（ぬの）から きた なまえ', `
    ${bg(246, '#8fc0d6')}<path d="M${g(c1)}L${g([[7, 44.3], [7, 46.5], [1, 46.5]])}Z" fill="#c9d9a0"/><path d="M${g(c2)}L${g([[13.6, 46.5], [7, 46.5], [7, 44.3], [7.5, 43.78]])}Z" fill="#e6cf9a"/>${S('M' + g(c1) + 'L' + g(c2), '#fbf3de', 3)}${S('M' + g([[7.5, 43.78], [7, 44.3], [7, 46.5]]), WHITE, 2, ' stroke-dasharray="6 5"')}
    ${P('M126 34l12 -20l12 20zM142 40l14 -25l15 25zM136 58l11 -18l11 18z', '#a9a07c') + P('M138 14l4 7h-8zM156 15l5 8h-9z', WHITE)}
    ${T(70, 22, 'フランス', 13)}${T(262, 22, 'イタリア', 13)}
    <circle cx="84" cy="92" r="7" fill="${WHITE}"/><circle cx="84" cy="92" r="4.500" fill="#c9634e"/><circle cx="207.400" cy="70.900" r="7" fill="${WHITE}"/><circle cx="207.400" cy="70.900" r="4.500" fill="#c9634e"/>
    ${tag(56, 66, 'ニーム', 84, 92, 13)}${tag(226, 44, 'ジェノバ', 207.4, 70.9, 13)}
    ${S('M88 104Q96 116 90 130', WHITE, 2.4, ' stroke-dasharray="5 4"')}${S('M208 82Q212 96 222 104', WHITE, 2.4, ' stroke-dasharray="5 4"')}
    ${shadow(82, 184, 46, 5)}<path d="M36 146H110V182H36Z" fill="#4f7fa8"/><path d="M36 146H110V154H36Z" fill="#7ba5c6"/><path d="M36 173H110V182H36Z" fill="#3f6789"/>${S(N(9, i => `M${44 + i * 8} 180l6 -32`), '#6a98bd', 1.4)}<ellipse cx="110" cy="164" rx="10" ry="18" fill="#cfe3ea"/><ellipse cx="110" cy="164" rx="6" ry="11" fill="none" stroke="#7ba5c6" stroke-width="2"/><ellipse cx="110" cy="164" rx="2.500" ry="4.500" fill="#8a6449"/>
    <g transform="translate(240 104) scale(.86)">${P('M-24 0H24L30 94H7L0 34L-7 94H-30Z', '#4f7fa8') + P('M-24 0H-15L-20 94H-30Z', '#7ba5c6') + P('M24 0L30 94H18L12 0ZM0 34L-7 94H-13Z', '#3f6789') + P('M-24.500 0H24.500V8H-24.500Z', '#3f6789') + S('M0 10V30M-22 20Q-12 20 -10 10M22 20Q12 20 10 10M-29 88H-7M7 88H29', '#e5b844', 1.8)}</g>
    <path d="M0 192H320V246H0Z" fill="#dcc39c"/>${B(80, 212, 'デニム', 14.5)}${T(80, 233, 'ニームの サージ（ぬの）', 12.5)}${B(240, 212, 'ジーンズ', 14.5)}${T(240, 233, 'ジェノバの ぬの', 12.5)}`);
  }

  // ---------- セーター ----------
  add('cw-sweater', '320 240', 'セーターは えいごの スウェター。もとは あせ（スウェット）を かかせる もの。ウールの うわぎの いみは 1882ねんから、ボートこぎの せんしゅが れんしゅうで きた', `
    ${bg(240, '#cfe3ea')}<path d="M0 88Q80 72 180 84T320 78V120H0Z" fill="#a9c79a"/>${tree(22, 92, 0.9)}${tree(48, 90, 0.7, '#6faa88')}<path d="M0 104H320V198H0Z" fill="#7fb2cf"/>${S('M10 124H50M230 118H300M196 134H226M12 186H70M240 182H310', '#b5d8e8', 2.6)}
    
    <path d="M4 142H316Q296 164 256 166H64Q24 164 4 142Z" fill="#a9653c"/><path d="M4 142H316L308 149H12Z" fill="#d9a06c"/><path d="M12 158Q28 165 64 166H256Q290 164 305 153Q260 160 160 160T12 158Z" fill="#84482a"/>${S('M20 172H296', '#d5eaf2', 3)}
    <path d="M134 142Q150 124 182 130L190 142Z" fill="#fbf4e2"/>${S('M184 134L206 142', SK, 9)}
    <path d="M112 142Q104 104 122 88Q136 78 150 88Q160 100 154 142Z" fill="#3f6789"/><path d="M112 142Q104 104 122 88Q128 84 133 83Q120 106 126 142Z" fill="#5f8bb0"/>${S(N(5, i => `M${118 + i * 8} 137V142`), '#7ba5c6', 2)}<path d="M126 80H146V92Q136 97 126 92Z" fill="#7ba5c6"/>${S('M130 82V92M136 82V94M142 82V92', '#4f7fa8', 1.6)}
    ${S('M150 114L246 172', '#a97a45', 4)}<path d="M232 158L262 174Q268 184 258 186L238 176L226 164Z" fill="#c9634e"/><path d="M240 172H284V188H240Z" fill="#7fb2cf" opacity=".55"/>${S('M134 98Q116 122 144 120', '#4f7fa8', 13)}${S('M146 116V124', '#7ba5c6', 9)}<circle cx="157" cy="119" r="6.500" fill="${SK}"/>
    <circle cx="138" cy="58" r="25" fill="${SK}"/><path d="M112 60C106 34 122 28 138 28S168 34 163 54Q150 44 128 46Q122 54 120 66Z" fill="#6b4a35"/><circle cx="142" cy="60" r="2.500" fill="${INK}"/><circle cx="157" cy="60" r="2.500" fill="${INK}"/><circle cx="135" cy="69" r="4.500" fill="#e58f86" opacity=".7"/>${S('M146 71Q150 74 154 71', INK, 2)}
    ${drop(172, 42, 4.5, 20)}${drop(178, 60, 4.5, 40)}${drop(104, 48, 4.5, -20)}${drop(153, 48, 3)}
    ${tag(248, 28, 'スウェット＝あせ', 178, 60, 13)}${tag(246, 82, 'あせを かかせる もの', null, null, 12.5)}${tag(252, 122, 'ウールの うわぎ', 146, 102, 12.5)}
    <path d="M0 196H320V240H0Z" fill="#dcc39c"/>${T(160, 224, '1882ねん ボートこぎの れんしゅう', 14)}`);

  // ---------- せびろ ----------
  add('cw-sebiro', '320 250', 'せびろは あてじで、なまえの もとは わからない。せなかの はばが ひろい から、シビル クローズ（しみんの ふく）から、ロンドンの サヴィル ロウから、などの せつが ある', `
    ${room(250, 204, '#d9cfb8', '#a9805a')}
    ${shadow(92, 212, 40, 6)}${S('M92 180V206M66 212L92 202L118 212', '#6f4e38', 5)}<path d="M82 40H102V56H82Z" fill="#d9b98f"/><ellipse cx="92" cy="40" rx="10" ry="4" fill="#a97a45"/>
    <path d="M80 50L48 62Q38 66 36 78L24 150L42 154L54 98V184H130V98L142 154L160 150L148 78Q146 66 136 62L104 50Q92 56 80 50Z" fill="#6f7f8c"/><path d="M80 50L48 62Q38 66 36 78L24 150L32 152L52 80Q60 62 80 50Z" fill="#8d9ca8"/><path d="M136 62Q146 66 148 78L160 150L142 154L130 98V184H112Q122 110 118 56Z" fill="#54636f"/><path d="M78 48Q92 42 106 48L108 58Q92 64 76 58Z" fill="#54636f"/>${S('M92 62V184M54 98V74M130 98V74', '#4a5863', 1.6)}<path d="M89 160H95V184H89Z" fill="#43505a"/>
    ${arrow(48, 116, 270, 26, '#f0b27a', 8)}${arrow(136, 116, 90, 26, '#f0b27a', 8)}
    ${tag(92, 20, 'せなかが ひろい？', 74, 82, 13)}
    <circle cx="164" cy="74" r="4" fill="${WHITE}"/><circle cx="173" cy="69" r="5.500" fill="${WHITE}"/><rect x="180" y="12" width="132" height="86" rx="16" fill="${WHITE}"/><path d="M186 30Q186 18 198 18H294Q306 18 306 30V72H186Z" fill="#cfe0e6"/><path d="M186 62H306V72H186Z" fill="#c3b8a4"/>
    ${who(222, 70, 1.1, { top: '#8a6449', bottom: '#5f6877', hair: '#4a3a30' }, '', suit('#3f7f5c'))}${who(268, 70, 1.08, { top: '#54736e', bottom: '#4a4f5c', hair: '#8a5a3a' }, '', suit('#a84c39'))}${T(246, 89, 'シビル クローズ？', 12.5)}
    <circle cx="164" cy="140" r="4" fill="${WHITE}"/><circle cx="173" cy="144" r="5.500" fill="${WHITE}"/><rect x="180" y="110" width="132" height="86" rx="16" fill="${WHITE}"/><path d="M186 128Q186 116 198 116H294Q306 116 306 128V170H186Z" fill="#cfe0e6"/>
    <path d="M190 122H228V166H190ZM268 124H304V166H268Z" fill="#a9653c"/><path d="M228 126H268V166H228Z" fill="#e6d9c0"/><path d="M190 144H228V166H190ZM268 144H304V166H268Z" fill="#3f5a54"/><path d="M228 144H268V166H228Z" fill="#3f4f6a"/><path d="M194 148H212V162H194ZM232 148H250V162H232ZM272 148H290V162H272Z" fill="#f6ead0"/><path d="${[195, 206, 217, 233, 245, 257, 273, 284, 295].map(x => `M${x} 129h5v9h-5z`).join('')}" fill="#dfe9ec"/><path d="${[203, 241, 281].map(x => `M${x - 5} 151l5 -2l5 2v11h-10z`).join('')}" fill="#54636f"/><path d="M186 165H306V170H186Z" fill="#c3b8a4"/>${T(246, 187, 'サヴィル ロウ？', 12.5)}
    ${T(160, 236, 'どれも たしかでは ない', 14, '#fff', 'middle', 700)}`);

  // ---------- みてみよう：ティーと ワイシャツ ----------
  add('clothes-cw-look', '320 230', 'ティーシャツを ゆかに たいらに おいて ティーの もじに みえるか、おみせの ワイシャツうりばで しろく ない ワイシャツが どれくらい あるかを みる', `
    <rect width="142" height="230" fill="#dcb98a"/>${S('M0 40H142M0 84H142M0 128H142M0 172H142M48 0V40M104 40V84M30 84V128M112 128V172', '#c9a26f', 2)}<rect x="142" width="178" height="230" fill="#e3e0d2"/>
    ${G(74, 31, 1, 0, `<path d="M-15 0L-28 5L-58 12V42L-28 40V108H28V40L58 42V12L28 5L15 0Q0 14 -15 0Z" fill="#2a2924" opacity=".18"/>`)}${tee(71, 28, 1, '#e5b844', '#f0cd72', '#cf9f33')}${S('M20 55H122M71 55V126', '#c9634e', 6, ' stroke-dasharray="9 10"')}
    <path d="M152 20H310V26H152Z" fill="#6f7f88"/><path d="M152 172H320V180H142V172Z" fill="#fffdf8"/><path d="M154 20H158V176H154ZM304 20H308V176H304Z" fill="#8d9ca4"/>
    ${[['#f7f6f0', WHITE, '#d5d6d2', '#a9b0b2'], ['#8fb6d3', '#b9d6e8', '#6a98bd', '#4f7fa8'], ['#e8b4bc', '#f6d5d9', '#cf919c', '#a96c84'], ['#f7f6f0', WHITE, '#d5d6d2', '#a9b0b2']].map((c, i) => S(`M${177 + i * 36} 23V31`, '#5d6c75', 2.2) + shirt(177 + i * 36, 34, 0.39, ...c)).join('')}
    <path d="M158 92H304V97H158Z" fill="#a9b4ba"/>
    ${who(196, 176, 1.75, { top: '#5f9f7f', bottom: '#5a5f70', hair: '#4a3a30', arm: S('M-6 -21.500L-8.600 -13.500', '#5f9f7f', 3.6) + `<circle cx="-8.900" cy="-12.200" r="1.800" fill="${SK}"/>` + S('M6 -21.500L13 -30', '#5f9f7f', 3.6) + `<circle cx="14" cy="-31.300" r="1.900" fill="${SK}"/>` })}${[['#8fb6d3', '#6a98bd'], ['#f7f6f0', '#d5d6d2'], ['#e8b4bc', '#cf919c'], ['#f7f6f0', '#d5d6d2']].map(([c, d], i) => `<path d="M238 ${158 - i * 13}H294V${171 - i * 13}H238Z" fill="${c}"/><path d="M238 ${167 - i * 13}H294V${171 - i * 13}H238Z" fill="${d}"/><path d="M258 ${158 - i * 13}L266 ${165 - i * 13}L274 ${158 - i * 13}Z" fill="${d}"/>`).join('')}
    <path d="M0 184H142V230H0Z" fill="#a97a50"/><path d="M142 180H320V230H142Z" fill="#6f7f88"/>${T(71, 212, 'ティーに みえる？', 13, '#fff')}${T(231, 204, 'しろく ない', 13, '#fff')}${T(231, 221, 'ワイシャツも？', 13, '#fff')}`);

  // ---------- いとの とおまわり ----------
  add('knl-path', '320 268', 'あみものは わを つくり、したの れつの わに くぐらせて つなぐ。いとは わの うえまで いって もどるので、はしから はしより ながい いとが はいる', `
    ${table(268, '#cdb893', '#bda67f')}<path d="M0 226H320V268H0Z" fill="#a98a63"/>
    <g transform="translate(0 22)">${S('M46 129Q28 131 26 112T34 76', '#a84c39', 8.5)}${S('M46 129Q28 131 26 112T34 76', '#d47060', 6.5)}
    ${knit('knl-path-k', 46, 87, 5, 3, 46, 42, 7, i => i === 1 ? RED : BLU)}
    ${shadow(36, 78, 26, 5)}<circle cx="34" cy="54" r="24" fill="#d47060"/><path d="M34 78A24 24 0 0 0 54 41Q56 66 20 73Q26 78 34 78Z" fill="#a84c39"/>${S('M13 46Q32 34 52 42M11 56Q34 42 57 52M14 66Q36 52 57 62M24 33Q14 50 22 73M34 31Q24 50 34 77', '#f0b0a2', 1.8)}
    ${S('M46 188H276M46 181V195M276 181V195', '#4f5d65', 3)}${next(44, 188, '#4f5d65').replace('<path', '<path transform="rotate(180 47 188)"')}${next(271, 188, '#4f5d65')}</g>
    ${tag(236, 16, 'あかい いと 1れつ', 253, 82, 13)}${tag(161, 210, 'はしから はし', null, null, 13)}
    ${T(160, 253, 'いとは とおまわり して いる', 14.5, '#fff', 'middle', 700)}`);

  // ---------- ウェールと コース ----------
  add('knl-wale', '320 256', 'わの たての れつを ウェール、よこの れつを コースと いう', `
    ${bg(256, '#c9d9c4')}<path d="M0 214H320V256H0Z" fill="#dcc39c"/><path d="M0 211H320V216H0Z" fill="#ecd6b4"/>
    <path d="M30 34Q34 28 40 28H262Q268 28 270 34V204H30Z" fill="#2a2924" opacity=".14" transform="translate(4 5)"/><clipPath id="knl-wale-a"><rect x="30" y="28" width="240" height="176" rx="6"/></clipPath><g clip-path="url(#knl-wale-a)"><rect x="30" y="28" width="240" height="176" fill="#4b6577"/>${knit('knl-wale-k', 30, 48, 6, 6, 40, 35, 7.5, () => BLU)}</g>
    <rect x="110" y="24" width="40" height="184" rx="9" fill="#d9705c" opacity=".28"/><rect x="110" y="24" width="40" height="184" rx="9" fill="none" stroke="#c9634e" stroke-width="4"/>
    <rect x="25" y="86" width="250" height="35" rx="9" fill="#5fb489" opacity=".28"/><rect x="25" y="86" width="250" height="35" rx="9" fill="none" stroke="#2f7f5c" stroke-width="4"/>
    ${tag(130, 14, 'ウェール（たて）', null, null, 13, '#a84c39')}${tag(287, 72, 'コース', 277, 100, 13, '#2f7f5c')}${T(295, 138, '（よこ）', 12.5)}
    ${T(160, 240, 'たての れつと よこの れつ', 14.5, '', 'middle', 700)}`);

  // ---------- わの かたちが かわる ----------
  {
    add('knl-shape', '320 262', 'よこに ひくと まるい わが よこながに なり、いとは あまり のびなくても ぬのの はばが ひろがる', `
    ${bg(262, '#cfdfe4')}<path d="M0 218H320V262H0Z" fill="#dcc39c"/><path d="M0 215H320V220H0Z" fill="#ecd6b4"/>
    <path d="M42 0H98V46Q98 52 92 52H48Q42 52 42 46Z" fill="#d98472"/><path d="M84 0H98V46Q98 52 92 52H84Z" fill="#c9634e"/><path d="M42 32H98V46Q98 52 92 52H48Q42 52 42 46Z" fill="#b8553f"/>${S(N(9, i => `M${48 + i * 5.5} 34V49`), '#d98472', 2)}
    <path d="M192 0H260Q262 20 286 34V48Q286 52 280 52H172Q166 52 166 48V34Q190 20 192 0Z" fill="#d98472"/><path d="M246 0H260Q262 20 286 34V48Q286 52 280 52H262Q258 24 246 0Z" fill="#c9634e"/><path d="M166 34H286V48Q286 52 280 52H172Q166 52 166 48Z" fill="#b8553f"/>${S(N(9, i => `M${174 + i * 13} 36V49`), '#d98472', 2)}
    ${[[158, 1], [294, -1]].map(([x, k]) => `<g transform="translate(${x} 42) scale(${k} 1)"><path d="M-40 -12H-10V12H-40Z" fill="${SK}"/><rect x="-16" y="-13" width="26" height="26" rx="10" fill="${SK}"/><rect x="-2" y="-9" width="20" height="9" rx="4.500" fill="${SK}" stroke="${SD}"/></g>`).join('')}
    ${arrow(152, 16, 270, 14, '#e09d62', 8)}${arrow(302, 16, 90, 14, '#e09d62', 8)}
    <path d="M56 52H84L116 88H24ZM200 52H252L310 88H142Z" fill="${WHITE}" opacity=".5"/>
    <rect x="21" y="84" width="98" height="112" rx="9" fill="${WHITE}"/><rect x="139" y="84" width="174" height="112" rx="9" fill="${WHITE}"/><clipPath id="knl-shape-a"><rect x="25" y="88" width="90" height="104" rx="6"/></clipPath><clipPath id="knl-shape-b"><rect x="143" y="88" width="166" height="104" rx="6"/></clipPath>
    <g clip-path="url(#knl-shape-a)"><rect x="25" y="88" width="90" height="104" fill="#fbeee8"/>${knit('knl-shape-k', 25, 104, 3, 5, 30, 30, 5.5, () => RED)}</g>
    <g clip-path="url(#knl-shape-b)"><rect x="143" y="88" width="166" height="104" fill="#fbeee8"/>${knit('knl-shape-m', 143, 98, 3, 6, 55.3, 20, 5.5, () => RED)}</g>
    ${T(70, 211, 'もと', 13)}${T(226, 211, 'よこに ひく', 13)}${B(160, 245, 'わの かたちが かわって のびる', 14.5)}`);
  }

  // ---------- ステッチちょう ----------
  {
    const yarn = d => S(d, '#4f7fa8', 8) + S(d, '#7ba5c6', 6) + S(d, '#cfe3ea', 1.5);
    add('knl-stitch', '320 262', '1つの めの いとの ながさ（ステッチちょう）が みじかいと つまった ぬの、ながいと ゆるい ぬの', `
    ${table(262, '#d9c4a2', '#c9b08a')}<path d="M0 218H320V262H0Z" fill="#a98a63"/>
    <rect x="21" y="19" width="116" height="122" rx="6" fill="#2a2924" opacity=".15"/><rect x="179" y="19" width="128" height="122" rx="6" fill="#2a2924" opacity=".15"/>
    <clipPath id="knl-stitch-a"><rect x="17" y="14" width="116" height="122" rx="6"/></clipPath><clipPath id="knl-stitch-b"><rect x="175" y="14" width="128" height="122" rx="6"/></clipPath>
    <g clip-path="url(#knl-stitch-a)"><rect x="17" y="14" width="116" height="122" fill="#4f7fa8"/>${knit('knl-stitch-k', 17, 26, 6, 8, 19.4, 17.5, 5.4, () => BLU)}</g>
    <g clip-path="url(#knl-stitch-b)"><rect x="175" y="14" width="128" height="122" fill="#fbf3de"/>${knit('knl-stitch-m', 175, 36, 3, 4, 42.7, 38, 5.4, () => BLU)}</g>
    ${yarn('M54 176H96')}${yarn('M192 176H286')}${S('M54 166V186M96 166V186M192 166V186M286 166V186', '#a84c39', 2)}
    ${tag(75, 154, '1めの いと', null, null, 12.5)}${tag(239, 154, '1めの いと', null, null, 12.5)}
    ${T(75, 206, 'みじかい：つまる', 13)}${T(239, 206, 'ながい：ゆるい', 13)}${T(160, 245, '1めの いとの ながさで かわる', 14.5, '#fff', 'middle', 700)}`);
  }
})();
