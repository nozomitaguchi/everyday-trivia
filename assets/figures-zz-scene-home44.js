// 場面の図：おうちのなか その44（ペットボトル：しろい くち・オレンジの キャップ・さんかくの マーク）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, sun, tree, plant, person, add } = window.AHA_SCENE;

  // ---------- 部品 ----------
  const ORG = ['#ee8a34', '#c96a1e'], WH = [WHITE, '#d5dadb'], RED = ['#c9634e', '#a84c39'], BLUE = ['#4f7fa8', '#3b6285'], GRN = ['#5f9f7f', '#46806a'], YEL = ['#e5b844', '#b98a2c'];
  const TEA = ['#d2b04a', '#a6842c'], WAT = ['#b9dfec', '#8fc3d6'], SOY = ['#4a2c22', '#2f1b15'];
  const g = (x, y, s, c, r = 0) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''}${s !== 1 ? ` scale(${s})` : ''}">${c}</g>`;
  // キャップ。(0,0) は したの まんなか、はば 23・高さ 15
  const cap = c => `<path d="M-11.500 0V-13Q-11.500 -15 -9.500 -15H9.500Q11.500 -15 11.500 -13V0Z" fill="${c[0]}"/><path d="M4 -15H9.500Q11.500 -15 11.500 -13V0H4Z" fill="${c[1]}"/><path d="M-8 -12V-2M-4 -12V-2M0 -12V-2M4 -12V-2" stroke="${c[1]}" stroke-width="1.200"/>`;
  const ring = c => `<path d="M-11 0V-4H11V0Z" fill="${c[0]}"/><path d="M4 0V-4H11V0Z" fill="${c[1]}"/>`;
  // くち（ねじ・つば）。(0,0) は つばの した。w=しろい
  const neck = (w, a = '#d9eff5', d = '#94c1d1') => `<path d="M-9 -27H9V0H-9Z" fill="${w ? '#fdfbf4' : a}"/><path d="M4 -27H9V0H4Z" fill="${w ? '#d9d5c8' : d}"/><path d="M-9.500 -20L9.500 -23M-9.500 -14L9.500 -17" stroke="${w ? '#bdb8a8' : a === '#d9eff5' ? '#6fa3b7' : d}" stroke-width="1.800" stroke-linecap="round"/><rect x="-13" y="-4" width="26" height="4.500" rx="1.800" fill="${w ? '#fdfbf4' : a === '#d9eff5' ? '#bfe0ea' : a}"/><path d="M4 -4H11a2 2 0 0 1 0 4.500H4Z" fill="${w ? '#cbc6b7' : a === '#d9eff5' ? '#7fb0c2' : d}"/>`;
  // ペットボトル。(x, y) は そこの まんなか、高さ 125*s。l=なかみ b=ラベル c=キャップ n=しろい くち p=ボトルの いろ f=はなびらの そこ rg=のこった わ
  const bot = (x, y, s, o = {}) => {
    const { l = TEA, b = GRN, c = WH, n = 0, r = 0, top = -76, p = ['#cfe8f0', '#8fb9ca'], f = 0, rg, ex = '' } = o;
    const base = f ? 'V-7Q24 2 17 2Q12 2 10 -3Q7 2 0 2T-10 -3Q-12 2 -17 2Q-24 2 -24 -7' : 'V-7Q24 0 17 0H-17Q-24 0 -24 -7';
    const fill = top < -70 ? `M-20.500 ${top}H20.500Q24 -72 24 -67${base}V-67Q-24 -72 -20.500 ${top}Z` : `M-24 ${top}H24${base}V${top}Z`;
    return g(x, y, s, `<path d="M-9 -93C-9 -84 -24 -82 -24 -67V-7Q-24 0 -17 0H17Q24 0 24 -7V-67C24 -82 9 -84 9 -93Z" fill="${p[0]}"/>${l ? `<path d="${fill}" fill="${l[0]}"/>` : ''}<path d="M9 -93C9 -84 24 -82 24 -67V-7Q24 0 17 0H8Q16 -20 14 -64Q12 -80 3 -86V-93Z" fill="${l ? l[1] : p[1]}" opacity=".6"/>${b ? `<path d="M-24.500 -56H24.500V-24H-24.500Z" fill="${b[0]}"/><path d="M14 -56H24.500V-24H14Z" fill="${b[1]}"/><path d="M-24.500 -51.500H24.500M-24.500 -28.500H24.500" stroke="${WHITE}" stroke-width="1.700"/>` : ''}${f ? `<path d="M-12 -13Q-10 -9 -10 -4M12 -13Q10 -9 10 -4" stroke="${p[1]}" stroke-width="1.800" fill="none"/>` : ''}<path d="M-18 -70Q-17 -76 -11 -80M-18 -17V-9" stroke="#fff" stroke-width="3.600" fill="none" stroke-linecap="round"/>${ex}${g(0, -91, 1, o.p ? neck(n, ...p) : neck(n))}${rg ? g(0, -99, 1, ring(rg)) : ''}${c ? g(0, -108, 1, cap(c)) + g(0, -103.500, 1, ring(c)) : ''}`, r);
  };
  // ちいさく かく とき。高さ 40*s
  const mini = (x, y, s, l, b, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3.500 -35H3.500V-32Q9 -29 9 -24V-3Q9 0 6 0H-6Q-9 0 -9 -3V-24Q-9 -29 -3.500 -32Z" fill="#cfe8f0"/><path d="M-9 -23H9V-3Q9 0 6 0H-6Q-9 0 -9 -3Z" fill="${l}"/><path d="M-9 -20H9V-9H-9Z" fill="${b}"/><path d="M4 -31Q9 -29 9 -24V-3Q9 0 6 0H3Q6 -14 4 -31Z" fill="#2a2924" opacity=".15"/><path d="M-6 -24V-21M-6 -6V-4" stroke="#fff" stroke-width="1.800" stroke-linecap="round"/><path d="M-4.500 -40H4.500V-34H-4.500Z" fill="${c}"/></g>`;
  // さんかくの マーク。いっぺん 60*s、まんなかが 原点。やじるしは とけいまわり
  const tri = (c, w = 5) => { let s = ''; for (const r of [0, 120, 240]) s += `<g transform="rotate(${r})"><path d="M3.500 -29L19 -2" stroke="${c}" stroke-width="${w}"/><path d="M26 10.500L12.500 3.200L24 -3.800Z" fill="${c}"/></g>`; return s; };
  const mark = (x, y, s, c, w = 5, pet = 1) => g(x, y, s, `${tri(c, w)}<path d="M-5 -6L1 -10V9" stroke="${c}" stroke-width="${w * 0.9}" fill="none" stroke-linejoin="round"/>${pet ? `<path d="M-19 44V29H-13.500A4.500 4.500 0 0 1 -13.500 38H-19M4 29H-4.500V44H4M-4.500 36.300H3M8 29H20M14 29V44" stroke="${c}" stroke-width="${w * 0.72}" fill="none" stroke-linejoin="round"/>` : ''}`);
  const NG = (x, y, r = 12) => g(x, y, r / 12, `<circle r="12" fill="#c9634e"/><path d="M-5 -5l10 10M5 -5l-10 10" stroke="#fff" stroke-width="3.400" stroke-linecap="round"/>`);
  const OK = (x, y) => `<circle cx="${x}" cy="${y}" r="12" fill="#4f9a74"/><path d="M${x - 5.500} ${y + .5}l4 4.500 7.500 -9" stroke="#fff" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const arm = (c, a, b, d, e, sk = '#f3cfae') => `<path d="M-6 -21.500L${a} ${b}M6 -21.500L${d} ${e}" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/><circle cx="${a}" cy="${b}" r="2.200" fill="${sk}"/><circle cx="${d}" cy="${e}" r="2.200" fill="${sk}"/>`;
  const steam = (x, y, c = WHITE) => `<path d="M${x} ${y}q-5 -6 0 -12t0 -12" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const B = (x, y, s, z = 13, c = '', a = 'middle') => T(x, y, s, z, c, a, 700);
  const table = (y, h, c = '#d2a274', d = '#b98458') => `<rect y="${y}" width="320" height="${h}" fill="${d}"/><rect y="${y}" width="320" height="7" fill="${c}"/>`;
  const win = (x, y, w, h, inner = '') => `<rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" rx="3" fill="${WHITE}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#bfdde8"/>${inner}<path d="M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}" stroke="${WHITE}" stroke-width="3"/>`;
  // さんその つぶ
  const O2 = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><circle cx="-3.800" r="5" fill="#4f7fa8"/><circle cx="3.800" r="5" fill="#6a98bd"/><circle cx="-5.300" cy="-1.600" r="1.400" fill="#fff" opacity=".8"/></g>`;
  const Q = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#c9634e" stroke-width="2.600" stroke-dasharray="5 3.500"/>${B(x, y + r * 0.48, '？', +(r * 1.35).toFixed(1), '#c9634e')}`;

  // ========== くちが しろい ペットボトル ==========
  add('pb-neck-vs-orange', '320 236', 'しろいくちは、あついままつめるしるし。オレンジのキャップは、あたためてうるしるし。べつのはなし', `
    <path d="M0 0H160V236H0Z" fill="#c3d5da"/><path d="M160 0H320V236H160Z" fill="#f3cf9c"/>
    <path d="M0 0H160V16H0Z" fill="#7f949e"/><path d="M18 16h12v170h-12zM130 16h12v170h-12z" fill="#a9bcc4"/><path d="M58 16H102V38H92L86 52H74L68 38H58Z" fill="#6f848e"/><path d="M86 16H102V38H92L86 52H80Z" fill="#566a74"/>
    <path d="M77 52H83V80H77Z" fill="#d2b04a"/>
    <path d="M0 184H160V200H0Z" fill="#5d6c75"/><path d="M0 184H160V189H0Z" fill="#8d9ca4"/><path d="M0 200H160V236H0Z" fill="#93a9b2"/><circle cx="30" cy="194" r="4" fill="#a9b4b8"/><circle cx="80" cy="194" r="4" fill="#a9b4b8"/><circle cx="130" cy="194" r="4" fill="#a9b4b8"/>
    ${bot(80, 184, 0.92, { n: 1, c: 0, b: 0, top: -52 })}${steam(52, 84)}${steam(108, 84)}
    <path d="M172 28H308V190H172Z" fill="#b9642f"/><path d="M178 34H302V184H178Z" fill="#ffe2ae"/><path d="M178 34H302V44H178Z" fill="#fff3cf"/><path d="M160 184H320V200H160Z" fill="#a9763f"/><path d="M160 184H320V189H160Z" fill="#d2a274"/><path d="M160 200H320V236H160Z" fill="#d8a56c"/>
    ${mini(285, 184, 1.900, '#d2b04a', '#5f9f7f', ORG[0])}${shadow(240, 184, 30, 4)}${bot(240, 184, 0.92, { c: ORG })}
    ${tag(42, 126, 'しろい くち', 74, 97)}${tag(240, 54, 'オレンジの キャップ', 240, 77)}
    ${B(80, 222, 'つめかたの しるし', 13)}${B(240, 222, 'あたためて うる しるし', 13)}
    <circle cx="160" cy="136" r="17" fill="${WHITE}"/><path d="M152 131.500h16M152 140.500h16M165 126L155 146" stroke="#c9634e" stroke-width="3" stroke-linecap="round"/>${tag(160, 167, 'べつの はなし', null, null, 11.5)}`);

  add('pb-look-neck', '320 224', 'たんさん、みず、おちゃのボトルをならべて、キャップのしたのくちのいろをよこからみる', `
    ${bg(224, '#dfe9dc')}${win(14, 48, 60, 56, '<path d="M14 88Q40 78 74 90V104H14Z" fill="#9fc08f"/>')}${table(176, 48)}
    ${person(280, 184, 3, { top: '#e5b844', bottom: '#4f6f8c', hair: '#5a4334', arm: arm('#e5b844', -11, -15, 11, -15) })}<path d="M259 142H301L303 178H257Z" fill="#e5b844"/><path d="M244 176H320V183H244Z" fill="#d2a274"/><path d="M244 183H320V224H244Z" fill="#b98458"/>
    ${[52, 128, 204].map((x, i) => shadow(x, 189, 28, 4) + bot(x, 188, 1.020, [{ l: WAT, b: BLUE, f: 1, ex: '<g fill="#fff"><circle cx="-6" cy="-66" r="2"/><circle cx="5" cy="-72" r="1.600"/><circle cx="-10" cy="-18" r="2"/><circle cx="4" cy="-14" r="1.700"/><circle cx="8" cy="-64" r="1.500"/></g>' }, { l: WAT, b: ['#8fc0dc', '#6a98bd'] }, {}][i]) + Q(x, 88, 14)).join('')}
    <path d="M250 90H224" stroke="#c9634e" stroke-width="2.600" stroke-dasharray="4 4"/>
    ${tag(160, 24, 'くちが しろいのは どれ？', null, null, 14)}
    ${B(52, 212, 'たんさん', 13.5, '#fff')}${B(128, 212, 'みず', 13.5, '#fff')}${B(204, 212, 'おちゃ', 13.5, '#fff')}`);

  {
    let pet = '';
    for (let i = 0; i < 6; i++) pet += `<g transform="rotate(${i * 60})"><path d="M0 -10C-15 -20 -20 -38 -13 -47Q0 -53 13 -47C20 -38 15 -20 0 -10Z" fill="#dff1f6"/><path d="M0 -10C15 -20 20 -38 13 -47Q10 -49 6 -50C10 -36 8 -22 0 -10Z" fill="#8fbccd"/></g>`;
    add('pb-look-neck-bottom', '320 230', 'くちがしろいボトルは、そこもみる。はなびらがた？でこぼこ？', `
      ${room(230, 196, '#e9dcc4', '#c49a6c')}${win(20, 24, 54, 50, '<path d="M20 60Q46 50 74 62V74H20Z" fill="#9fc08f"/>')}
      ${shadow(66, 216, 30, 5)}${person(66, 216, 2.500, { top: '#6a98bd', bottom: '#5a5f70', hair: '#6b4a35', arm: `<path d="M-6 -21.500L-9 -13M6 -21.500L15 -41" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round"/><circle cx="-9" cy="-12" r="2" fill="#f3cfae"/>` })}
      ${bot(128, 134, 0.98, { l: null, b: null, n: 1, c: WH, ex: '<path d="M-24 -60Q0 -54 24 -60M-24 -42Q0 -36 24 -42M-24 -24Q0 -18 24 -24" stroke="#8fb9ca" stroke-width="2.200" fill="none"/><path d="M-24 -7L-15 0L-10 -7L0 0L10 -7L15 0L24 -7" stroke="#7faabb" stroke-width="2" fill="none"/>' })}
      <circle cx="105" cy="111" r="6" fill="#f3cfae"/>
      ${arrow(177, 128, 90, 16, '#e09d62', 8)}
      <circle cx="244" cy="106" r="62" fill="#6f8f9c"/><circle cx="244" cy="106" r="56" fill="#a9cfdc"/>${g(244, 106, 1, pet)}<circle cx="244" cy="106" r="10" fill="#bfe0ea"/><circle cx="244" cy="106" r="4" fill="#7faabb"/>
      ${tag(200, 22, 'しろい くち', 134, 37)}
      ${B(232, 188, 'そこは どんな かたち？', 13.5)}${T(232, 214, 'はなびらがた？ でこぼこ？', 13)}`);
  }

  // ========== オレンジの キャップ ==========
  add('pb-orange-only-hot', '320 236', 'オレンジのキャップはホットせんようのしるし。つめたくてもあたたかくてもうるしょうひんには、オレンジをつかわない', `
    ${bg(236, '#d9c4a2')}<path d="M8 34H148V176H8Z" fill="#b9642f"/><path d="M14 40H142V176H14Z" fill="#ffe0a6"/><path d="M14 40H142V50H14Z" fill="#fff3cf"/>
    <path d="M158 34H312V176H158Z" fill="#8a7a69"/><path d="M164 40H235V176H164Z" fill="#cfe6ee"/><path d="M235 40H306V176H235Z" fill="#ffe0a6"/><path d="M164 40H306V46H164Z" fill="#fffdf4"/>
    <path d="M0 172H320V184H0Z" fill="#a9763f"/><path d="M0 172H320V176H0Z" fill="#d2a274"/><path d="M0 184H320V236H0Z" fill="#e6cda2"/>
    ${shadow(78, 173, 30, 4)}${bot(78, 172, 0.94, { b: ORG, c: ORG })}${steam(38, 124, '#e2703a')}${steam(118, 124, '#e2703a')}
    ${shadow(235, 173, 30, 4)}${bot(235, 172, 0.94, { b: BLUE })}
    <path d="M181 98v24M170.600 104l20.800 12M170.600 116l20.800 -12" stroke="#4f7fa8" stroke-width="2.800" stroke-linecap="round"/>${steam(290, 124, '#e2703a')}
    ${g(284, 74, 1, cap(ORG))}${NG(299, 60, 9)}${OK(128, 66)}
    ${tag(78, 20, 'ホット せんよう', null, null, 13)}${tag(235, 20, 'つめたい・あたたかい', null, null, 12)}
    ${T(78, 208, 'オレンジの キャップ', 13)}${T(235, 204, 'どちらも うる', 13)}${B(235, 224, 'オレンジは つかわない', 13, '#8f3f2d')}`);

  add('pb-cap-white-2011', '320 236', '2011ねんのしんさいのあと、キャップをつくるこうじょうがひがいをうけ、キャップをとうめんしろむじにそろえた', `
    ${bg(236, '#cfdfe2')}${cloud(40, 62, 0.8)}${cloud(286, 58, 0.8)}<path d="M0 98Q80 84 160 94T320 92V140H0Z" fill="#a9c0a0"/>
    <path d="M100 98V62L122 48V62L144 48V62L166 48V62H222V98Z" fill="#b7a48c"/><path d="M196 62H222V98H196Z" fill="#96836c"/><path d="M200 62V34H212V62Z" fill="#8d6a58"/><path d="M110 72h14v11h-14zM134 72h14v11h-14zM158 72h14v11h-14z" fill="#5d6c75"/><path d="M182 62L176 72L184 79L177 88L182 98" stroke="#4a4038" stroke-width="2.600" fill="none"/><path d="M140 72l-4 5l5 3l-3 3M190 98l6 -7l8 7z" stroke="#4a4038" stroke-width="1.600" fill="#8d7a66"/>
    <path d="M0 128H320V236H0Z" fill="#b9a88c"/><path d="M4 174H144V188H4ZM176 174H316V188H176Z" fill="#5d6c75"/><path d="M4 174H144V178H4ZM176 174H316V178H176Z" fill="#8d9ca4"/>
    ${[ORG, RED, BLUE, GRN, YEL].map((c, i) => mini(20 + i * 27, 174, 1.250, '#b9dfec', '#dfe6e8', c[0])).join('')}${[0, 1, 2, 3, 4].map(i => mini(192 + i * 27, 174, 1.250, '#b9dfec', '#dfe6e8', '#fffdf8')).join('')}
    ${arrow(172, 158, 90, 14, '#c9634e', 8)}${tag(160, 113, '2011', null, null, 13)}
    ${tag(160, 18, 'しんさいで こうじょうが ひがい')}
    ${tag(74, 203, 'ふだん：いろいろ')}${tag(246, 203, 'とうめん しろむじ')}
    ${T(160, 228, 'いろは ふだん かくしゃが きめる', 13)}`);

  add('pb-oxygen-warm', '320 236', 'ふつうのペットボトルはあたためるとさんそをとおしやすくなり、なかみのあじやいろがわるくなる', `
    <path d="M0 0H160V236H0Z" fill="#cfe4ec"/><path d="M160 0H320V236H160Z" fill="#f6d3a4"/><path d="M0 0H160V8H0Z" fill="#fffdf4"/><path d="M160 0H320V8H160Z" fill="#fff0c4"/>
    <path d="M0 176H160V236H0Z" fill="#a3c3d0"/><path d="M0 176H160V182H0Z" fill="#eef7fa"/><path d="M160 176H320V236H160Z" fill="#c9824a"/><path d="M160 176H320V182H160Z" fill="#e2703a"/>
    ${shadow(80, 177, 30, 4)}${bot(80, 176, 1)}${shadow(240, 177, 30, 4)}${bot(240, 176, 1, { l: ['#a8763a', '#7d5325'] })}
    ${O2(24, 96, 20)}${O2(20, 136, -30)}${O2(134, 92, 40)}${O2(138, 138, 10)}
    <path d="M35 100Q49 104 38 113M31 140Q48 144 34 152M122 97Q108 101 119 110M126 142Q110 146 124 154" stroke="#4f7fa8" stroke-width="2.200" fill="none" stroke-linecap="round"/>
    ${O2(178, 92, 20)}${O2(180, 142, -20)}${O2(303, 96, 40)}${O2(300, 146, 10)}
    ${arrow(214, 104, 100, 14, '#4f7fa8', 6)}${arrow(214, 142, 90, 14, '#4f7fa8', 6)}${arrow(266, 104, 260, 14, '#4f7fa8', 6)}${arrow(268, 146, 270, 12, '#4f7fa8', 6)}
    ${O2(233, 108, 60)}${O2(247, 136, 0)}
    ${tag(36, 60, 'さんそ', 26, 95)}
    ${tag(80, 26, 'つめたい', null, null, 13)}${tag(240, 26, 'あたためる', null, null, 13)}
    ${B(80, 201, 'とおしにくい', 13.5)}${B(240, 201, 'とおしやすい', 13.5, '#fff')}
    ${tag(240, 220, 'あじや いろが わるくなる', null, null, 11.5)}`);

  add('pb-hot-structure', '320 232', 'ホットようとコールドようはおなじペット。ホットようはねつにたえるつくりと、あじがかわりにくいはたらきをもつ', `
    ${bg(232, '#dfe6dc')}<path d="M0 0H92V180H0Z" fill="#cbe0e8"/><path d="M228 0H320V180H228Z" fill="#f6d3a4"/>${table(178, 54, '#c9b08a', '#a98f69')}
    ${shadow(46, 188, 28, 4)}${bot(46, 187, 1.050, { b: BLUE })}${shadow(274, 188, 28, 4)}${bot(274, 187, 1.050, { b: ORG, c: ORG })}
    <path d="M134 74Q130 70 134 66H186Q190 70 186 74Q200 94 194 118Q192 124 186 124H134Q128 124 126 118Q120 94 134 74Z" fill="#f1e6cf"/><path d="M178 66H186Q190 70 186 74Q200 94 194 118Q192 124 186 124H172Q184 100 176 74Z" fill="#d6c5a2"/>
    ${T(160, 91, 'ざいりょう', 12)}${B(160, 111, 'ペット', 14, '#3b6285')}
    <g fill="#bfe0ea">${[[140, 130], [148, 133], [157, 130], [166, 133], [175, 130], [182, 133], [152, 126], [170, 126]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4.500" ry="3.200"/>`).join('')}</g><path d="M138 129h3M155 129h3M173 129h3" stroke="#fff" stroke-width="1.600"/>
    ${arrow(84, 100, -90, 24, '#6a98bd', 9)}${arrow(236, 100, 90, 24, '#e09d62', 9)}
    ${tag(160, 48, 'どちらも おなじ', null, null, 13)}
    ${tag(46, 24, 'コールドよう')}${tag(274, 24, 'ホットよう')}
    ${tag(166, 154, 'ねつに たえる つくり', 252, 152)}
    ${tag(216, 210, 'あじが かわりにくい', 268, 166)}`);

  {
    const flake = [[24, 30], [52, 64], [96, 22], [130, 52], [176, 26], [204, 66], [250, 30], [300, 58], [284, 16], [12, 90], [146, 96], [308, 104]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('');
    add('pb-itoen-2000', '320 226', '2000ねん10がつ、いとうえんがはじめてのホットようペットボトルのりょくちゃをだした。それまではかん', `
      ${bg(226, '#b7cdd8')}<path d="M0 116Q80 96 170 112T320 104V226H0Z" fill="#eef4f5"/><path d="M0 140Q120 124 320 138V226H0Z" fill="#dbe6ea"/>${tree(24, 126, 1.3, '#7fa394')}${tree(300, 122, 1.3, '#7fa394')}<g fill="#fff">${flake}</g>
      <path d="M22 108H298V116H22ZM22 122H298V130H22Z" fill="#b98458"/><path d="M22 116H298V118H22ZM22 130H298V132H22Z" fill="#8a5a34"/><path d="M40 104h8v74h-8zM272 104h8v74h-8z" fill="#6f7f88"/>
      <path d="M10 170H310L318 182H2Z" fill="#c98f5c"/><path d="M2 182H318V190H2Z" fill="#8a5a34"/><path d="M36 190h10v30h-10zM274 190h10v30h-10z" fill="#5d6c75"/>
      ${shadow(80, 180, 25, 4)}<path d="M60 104Q60 100 64 100H96Q100 100 100 104V174Q100 180 94 180H66Q60 180 60 174Z" fill="#5f9f7f"/><path d="M88 100H96Q100 100 100 104V174Q100 180 94 180H86Q90 140 88 100Z" fill="#46806a"/><ellipse cx="80" cy="101" rx="19" ry="4.500" fill="#d5dadb"/><ellipse cx="80" cy="101.500" rx="14" ry="2.800" fill="#a9b4b8"/><path d="M80 146C66 142 66 128 72 124C80 128 82 136 80 146C80 136 86 130 92 132C94 140 88 146 80 146Z" fill="#cfe3a8"/><path d="M66 112V166" stroke="#fff" stroke-width="3.400" stroke-linecap="round" opacity=".6"/>
      ${steam(68, 92, '#d0573f')}${steam(80, 88, '#d0573f')}${steam(92, 92, '#d0573f')}
      ${shadow(226, 180, 30, 4)}${bot(226, 180, 1.080, { c: ORG })}${steam(262, 112)}${steam(276, 116)}
      ${arrow(178, 152, 90, 34, '#e09d62', 11)}${tag(150, 100, '2000ねん')}${tag(150, 123, '10がつ')}
      ${tag(80, 208, 'それまでは かん')}${tag(226, 208, 'はじめての ホットよう')}${tag(226, 24, 'いとうえんの りょくちゃ')}`);
  }

  {
    const L = (i, c, d) => { const x = 92 + i * 30; return `<path d="M${x} 52H${x + 30}V178H${x}Z" fill="${c}"/><path d="M${x} 52l12 -12h30l-12 12z" fill="${d}"/>`; };
    const P = ['#c3e1eb', '#e4f3f7'], M = ['#ee9a4c', '#f7c08a'];
    add('pb-five-layers', '320 236', 'さいしょのホットようは、3まいのペットのあいだにさんそをすうまくを2まいはさんだ5そう', `
      ${bg(236, '#dcebee')}<path d="M242 0H320V236H242Z" fill="#d2b04a"/><path d="M242 0H254V236H242Z" fill="#b8973a"/><circle cx="296" cy="30" r="5" fill="#e6cb77"/><circle cx="276" cy="58" r="3.500" fill="#e6cb77"/><circle cx="306" cy="92" r="4" fill="#e6cb77"/>
      <path d="M92 40H254V178H92Z" fill="#dcebee"/><path d="M254 40V178H242V52Z" fill="#8fb9ca"/>
      ${L(0, ...P)}${L(1, ...M)}${L(2, ...P)}${L(3, ...M)}${L(4, ...P)}<path d="M98 60V120M158 60V120M218 60V120" stroke="#fff" stroke-width="3.400" stroke-linecap="round" opacity=".8"/>
      <path d="M0 178H320V236H0Z" fill="#c9b08a"/>
      ${[84, 116, 148].map((y, i) => O2(24, y, i * 40 - 20) + arrow(120, y, 90, 76, '#4f7fa8', 6)).join('')}
      ${O2(137, 84, 90)}${O2(137, 116, 60)}${O2(137, 148, 100)}${O2(197, 100, 80)}
      ${tag(35, 56, 'さんそ', 24, 83)}${T(284, 124, 'なかみ', 13)}${T(284, 141, '（おちゃ）', 12)}
      ${tag(167, 20, 'さんそを すいとる まく', 140, 62)}<path d="M167 20L198 62" stroke="${INK}" stroke-width="1.300"/><circle cx="198" cy="62" r="2.800" fill="${INK}" stroke="#fffdf8" stroke-width="1.200"/>${tag(167, 20, 'さんそを すいとる まく')}
      ${['ペット', 'まく', 'ペット', 'まく', 'ペット'].map((s, i) => T(107 + i * 30, i % 2 ? 210 : 194, s, 11.500) + (i % 2 ? `<path d="M${107 + i * 30} 180v18" stroke="${INK}" stroke-width="1.300"/>` : '')).join('')}
      ${B(40, 208, 'ぜんぶで', 13)}${B(40, 226, '5そう', 16, '#8f3f2d')}${T(284, 208, 'ボトルの', 12)}${T(284, 225, 'かべ', 12)}`);
  }

  add('pb-warmer', '320 242', 'はじめのころ、みせにあたためるたなはほとんどなかった。いとうえんがウォーマーをみせにむりょうでかした', `
    ${bg(242, '#cfe4ea')}<path d="M0 150H130V236H0Z" fill="#c9c2b0"/><path d="M118 0H320V198H118Z" fill="#f3e2c4"/><path d="M118 0H320V14H118Z" fill="#c9634e"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${118 + i * 42} 14h21v8a10.500 7 0 0 1 -21 0z" fill="#c9634e"/><path d="M${139 + i * 42} 14h${i > 3 ? 13 : 21}v8a10.500 7 0 0 1 -${i > 3 ? 13 : 21} 0z" fill="#fffdf4"/>`).join('')}<path d="M118 198H320V242H118Z" fill="#c49a6c"/><path d="M0 198H118V242H0Z" fill="#b3ab98"/>
    ${shadow(168, 216, 60, 5)}<path d="M112 72H222V206H112Z" fill="#8f3f2d"/><path d="M116 66H218Q224 66 224 72V208H112V72Q112 66 116 66Z" fill="#c9634e"/><path d="M212 66H218Q224 66 224 72V208H212Z" fill="#a84c39"/><path d="M120 94H208V188H120Z" fill="#ffe0a6"/><path d="M120 94H208V101H120Z" fill="#fff6d8"/><path d="M120 138H208V143H120ZM120 183H208V188H120Z" fill="#a9763f"/>
    ${[133, 154, 175, 196].map(x => mini(x, 138, 0.850, '#d2b04a', '#5f9f7f', ORG[0]) + mini(x, 183, 0.850, '#d2b04a', '#5f9f7f', ORG[0])).join('')}<path d="M126 134L144 100H152L126 150Z" fill="#fff" opacity=".35"/>${B(166, 85, 'ウォーマー', 13, '#fff')}
    <path d="M96 100V208H112" stroke="#5d6c75" stroke-width="5" fill="none"/><path d="M84 104H98" stroke="#5d6c75" stroke-width="5" stroke-linecap="round"/><path d="M96 208H230V213H96Z" fill="#5d6c75"/><circle cx="116" cy="217" r="7" fill="#3a3f42"/><circle cx="116" cy="217" r="2.500" fill="#a9b4b8"/><circle cx="212" cy="217" r="7" fill="#3a3f42"/><circle cx="212" cy="217" r="2.500" fill="#a9b4b8"/>
    ${person(58, 214, 2.500, { top: '#5f9f7f', bottom: '#5a5f70', hair: '#4a3a30', arm: arm('#5f9f7f', -9, -13, 12.500, -26) })}<path d="M36 122Q36 110 58 110T80 122Z" fill="#46806a"/><path d="M58 119H84V123H58Z" fill="#37665a"/>
    ${person(276, 214, 2.500, { top: '#fdfaf0', bottom: '#6b5a4c', hair: '#6b4a35', long: true, arm: arm('#e9e4d6', -14, -27, 14, -27) })}<path d="M262 169H290L293 190H259Z" fill="#c9634e"/>
    ${arrow(110, 52, 90, 50, '#e09d62', 11)}${tag(74, 24, 'むりょうで かす', null, null, 13)}
    ${tag(52, 229, 'いとうえん')}${tag(276, 229, 'おみせ')}${T(220, 48, 'はじめは ほとんど なかった', 12.500)}`);

  add('pb-no-microwave', '320 224', 'ホットようでも、ボトルのままひにかけたり、ゆせんしたり、でんしレンジであたためてはいけない', `
    ${bg(224, '#e6ecdf')}<path d="M0 60H320M0 92H320M0 124H320M40 40V60M120 40V60M200 40V60M280 40V60M0 60M80 60V92M160 60V92M240 60V92M40 92V124M120 92V124M200 92V124M280 92V124M80 124V160M160 124V160M240 124V160" stroke="#d3dccb" stroke-width="2"/>${table(168, 56, '#d8d3c6', '#a3937c')}
    ${shadow(60, 171, 54, 4)}<path d="M8 88Q8 84 12 84H108Q112 84 112 88V168H8Z" fill="#6f7f88"/><path d="M14 90H84V162H14Z" fill="#3a4449"/><path d="M18 94H80V158H18Z" fill="#f0cf8a"/><path d="M22 151H76V155H22Z" fill="#cfe2e8"/>${mini(49, 151, 1.350, '#d2b04a', '#5f9f7f', ORG[0])}<circle cx="98" cy="106" r="6.500" fill="#cfd6d8"/><circle cx="98" cy="126" r="6.500" fill="#cfd6d8"/><path d="M92 148h12" stroke="#cfd6d8" stroke-width="4" stroke-linecap="round"/><path d="M24 104q4 -5 8 0t6 0M60 104q4 -5 8 0t6 0M24 136q3 -5 6 0M66 136q3 -5 7 0" stroke="#8d6fb0" stroke-width="2.200" fill="none" stroke-linecap="round"/>
    <path d="M122 156H314V172H122Z" fill="#5d6c75"/><path d="M122 156H314V160H122Z" fill="#8d9ca4"/><circle cx="168" cy="166" r="4" fill="#d5dadb"/><circle cx="264" cy="166" r="4" fill="#d5dadb"/>
    <path d="M146 142H190V146H146ZM150 146h4v10h-4zM182 146h4v10h-4zM226 142H302V146H226ZM234 146h4v10h-4zM290 146h4v10h-4z" fill="#3a3f42"/>
    ${[156, 164, 172, 180].map(x => `<path d="M${x} 156c-6 -5 -3 -10 0 -17c3 7 6 12 0 17z" fill="#ee8a34"/><path d="M${x} 156c-3 -3 -1 -5 0 -8c1 3 3 5 0 8z" fill="#6a98bd"/>`).join('')}${[246, 258, 270, 282].map(x => `<path d="M${x} 156c-4 -3 -2 -6 0 -9c2 3 4 6 0 9z" fill="#ee8a34"/>`).join('')}
    ${bot(168, 142, 0.640, { c: ORG })}
    ${bot(264, 134, 0.640, { c: ORG })}<path d="M230 96H298V134Q298 142 290 142H238Q230 142 230 134Z" fill="#a9b4b8"/><path d="M286 96H298V134Q298 142 290 142H278Q288 124 286 96Z" fill="#7f8f97"/><path d="M226 93H302V99H226Z" fill="#d5dadb"/><path d="M218 102h12v6h-12zM298 102h12v6h-12z" fill="#3a3f42"/><path d="M238 106V130" stroke="#fff" stroke-width="3.400" stroke-linecap="round" opacity=".7"/>${steam(240, 86)}${steam(290, 86)}
    ${NG(104, 78)}${NG(198, 78)}${NG(306, 78)}
    ${tag(160, 22, 'ボトルの まま あたためない', null, null, 14)}
    ${tag(60, 200, 'でんしレンジ', null, null, 13)}${tag(168, 200, 'じかび', null, null, 13)}${tag(264, 200, 'ゆせん', null, null, 13)}`);

  add('pb-look-orange', '320 240', 'みせのあたたかいたなとつめたいたなをならべてみて、キャップのいろをくらべる。たなのなかはみるだけ', `
    ${bg(240, '#efe3cc')}<path d="M0 206H320V240H0Z" fill="#cdbfa6"/>
    <path d="M6 12H154V208H6Z" fill="#b9642f"/><path d="M14 44H146V200H14Z" fill="#ffe0a6"/><path d="M14 44H146V52H14Z" fill="#fff6d8"/><path d="M166 12H314V208H166Z" fill="#4f7fa8"/><path d="M174 44H306V200H174Z" fill="#d3e9f1"/><path d="M174 44H306V52H174Z" fill="#fff"/>
    <path d="M14 116H146V122H14ZM14 194H146V200H14Z" fill="#a9763f"/><path d="M174 116H306V122H174ZM174 194H306V200H174Z" fill="#8fb3c1"/>
    ${[0, 1, 2, 3].map(i => mini(33 + i * 31, 116, 1.400, '#d2b04a', ['#5f9f7f', '#c9634e'][i % 2], ORG[0]) + mini(33 + i * 31, 194, 1.400, ['#a0694c', '#d2b04a'][i % 2], ['#e5b844', '#5f9f7f'][i % 2], ORG[0]) + mini(193 + i * 31, 116, 1.400, ['#d2b04a', '#b9dfec'][i % 2], ['#5f9f7f', '#4f7fa8'][i % 2], '#fffdf8') + mini(193 + i * 31, 194, 1.400, ['#b9dfec', '#e0a066'][i % 2], ['#6a98bd', '#c9634e'][i % 2], '#fffdf8')).join('')}
    <path d="M22 196L70 52H86L38 196ZM184 196L232 52H248L200 196Z" fill="#fff" opacity=".2"/>
    ${B(80, 34, 'あたたかい たな', 14, '#fff')}${B(240, 34, 'つめたい たな', 14, '#fff')}
    ${shadow(160, 232, 26, 5)}${g(160, 232, 2.400, `<path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="#4f6f8c"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="#e5b844"/><path d="M-6 -21L-8.500 -15L-2 -14M6 -21L8.500 -15L2 -14" stroke="#c99a2e" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cy="-14" r="2.600" fill="#f3cfae"/><path d="M-3 -26H3V-23H-3Z" fill="#e8b993"/><circle cy="-32" r="8.800" fill="#5a4334"/><path d="M-6 -36Q-3 -39.500 1 -39.500" stroke="#7a5e4a" stroke-width="1.600" fill="none" stroke-linecap="round"/><circle cx="-8.700" cy="-31" r="1.800" fill="#f3cfae"/><circle cx="8.700" cy="-31" r="1.800" fill="#f3cfae"/>`)}
    ${tag(72, 224, 'みる だけ', null, null, 13)}${tag(248, 224, 'キャップの いろは？', null, null, 13)}`);
  // ========== さんかくの マーク ==========
  add('pb-mark-law', '320 236', '1993ねん6がつから、のみものやしょうゆをいれた150ミリリットルいじょうのペットボトルに、マークのひょうじがぎむになった', `
    ${bg(236, '#e9dcc4')}<path d="M0 0H176V176H0Z" fill="#dfe9dc"/>${table(176, 60)}
    ${shadow(50, 188, 30, 4)}${bot(50, 188, 1.180, { b: GRN, ex: mark(0, -41, 0.260, WHITE, 6) })}${shadow(124, 188, 30, 4)}${bot(124, 188, 1.180, { l: SOY, b: YEL, c: RED, ex: mark(0, -41, 0.260, '#3a3833', 6) })}
    <path d="M186 10H312V178H186Z" fill="#8a6449"/><path d="M191 15H307V173H191Z" fill="#fbf4e0"/><path d="M191 15H307V44H191Z" fill="#4f7fa8"/>${B(249, 35, 'きまり', 15, '#fff')}
    ${mark(249, 82, 0.980, '#3b6285', 6)}${B(249, 146, '1993ねん', 14, '#8f3f2d')}${B(249, 164, '6がつから', 14, '#8f3f2d')}
    ${tag(87, 20, 'のみもの・しょうゆ', null, null, 13)}
    ${tag(92, 214, '150ミリリットル いじょう')}${T(249, 206, 'マークを', 13, '#fff')}${T(249, 225, 'かならず つける', 13, '#fff')}`);

  {
    // 1ミリ＝10。いっぺん 6ミリ＝60、8ミリ＝80
    const rule = (x, y, n) => { let s = ''; for (let i = 0; i <= n; i++) s += `M${x + i * 10} ${y}v${i % 5 ? 7 : 11}`; return `<path d="M${x - 8} ${y}H${x + n * 10 + 8}V${y + 25}H${x - 8}Z" fill="#f0cf7a"/><path d="${s}" stroke="#6b4a35" stroke-width="1.400"/>`; };
    const side = (x, y, w, c) => `<path d="M${x} ${y - 6}v12M${x + w} ${y - 6}v12M${x} ${y}h${w}" stroke="${c}" stroke-width="2.200"/>`;
    add('pb-mark-size', '320 240', 'マークのおおきさはいっぺん6ミリいじょう。ボトルにきざむときは8ミリいじょう', `
      <path d="M0 0H160V240H0Z" fill="#5f9f7f"/><path d="M0 0H160V26H0Z" fill="#46806a"/><path d="M0 26H160V30H0Z" fill="#fffdf4"/><path d="M0 178H160V240H0Z" fill="#46806a"/>
      <path d="M160 0H320V240H160Z" fill="#b5dbe7"/><path d="M160 0H200Q178 90 184 240H160Z" fill="#dff1f6"/><path d="M320 0H296Q312 100 300 240H320Z" fill="#8cbccd"/><path d="M160 178H320V240H160Z" fill="#7fb0c2"/>
      ${mark(81.600, 77, 1.080, WHITE, 5, 0)}${side(50, 107, 60, '#ffe39a')}${rule(50, 116, 6)}
      ${mark(243.600, 69.500, 1.440, '#f4fbfd', 5, 0)}${mark(242.100, 68, 1.440, '#6a9fb3', 5, 0)}${side(200, 107, 80, '#a84c39')}${rule(200, 116, 8)}
      ${tag(80, 160, '6ミリ いじょう', null, null, 13)}${tag(240, 160, '8ミリ いじょう', null, null, 13)}
      ${tag(160, 15, 'いっぺんの ながさ')}
      ${B(80, 202, 'いんさつ', 14, '#fff')}${T(80, 222, 'ラベルに', 12.500, '#fff')}${B(240, 202, 'きざむ', 14)}${T(240, 222, 'ボトルに ちょくせつ', 12.500)}`);
  }

  add('pb-mark-one', '320 224', 'さんかくのなかの1は、アメリカのプラスチックさんぎょうきょうかいのばんごうから。ペットが1ばん', `
    ${bg(224, '#d8e4e6')}<path d="M0 196H320V224H0Z" fill="#b98458"/><path d="M0 196H320V201H0Z" fill="#d2a274"/>
    <path d="M12 196V60Q12 20 44 6V0H116V6Q148 20 148 60V196Z" fill="#cfe8f0"/><path d="M116 0V6Q148 20 148 60V196H126Q136 120 126 50Q120 20 102 0Z" fill="#94c1d1"/><path d="M10 40H150V180H10Z" fill="#5f9f7f"/><path d="M126 40H150V180H126Z" fill="#46806a"/><path d="M10 47H150M10 173H150" stroke="${WHITE}" stroke-width="3"/><path d="M24 30Q28 18 40 10" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="78" cy="102" r="17" fill="#e5b844"/>${mark(78, 104, 1.450, WHITE, 5.500)}
    <path d="M180 188H306V196H180Z" fill="#8a5a34"/><path d="M178 60H308V188H178Z" fill="#3b6285"/><path d="M184 54H302V182H184Z" fill="#fbf4e0"/><path d="M292 54H302V182H292Z" fill="#e3d8bc"/>
    ${T(238, 76, 'アメリカの', 13)}${T(238, 94, 'ばんごうで', 13)}<path d="M194 103H282" stroke="#c9b98f" stroke-width="2"/>
    <circle cx="213" cy="142" r="20" fill="#e5b844"/><path d="M198 158l-4 20l10 -5l7 9l4 -20z" fill="#c9634e"/><path d="M228 158l4 20l-10 -5l-7 9l-4 -20z" fill="#a84c39"/><circle cx="213" cy="142" r="20" fill="#e5b844"/><circle cx="213" cy="142" r="15" fill="#f5d98a"/>${B(213, 150, '1', 22, '#8f3f2d')}
    ${mini(264, 178, 1.600, '#b9dfec', '#6a98bd', '#fffdf8')}
    ${arrow(98, 104, -90, 76, '#e09d62', 10)}
    ${tag(238, 28, 'ペットは 1ばん', null, null, 14)}${T(80, 216, 'さんかくの なかの 1', 13, '#fff')}`);

  {
    const chip = (x, y, r, c, d) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M-8 -3L2 -6L8 1L-1 6Z" fill="${c}"/><path transform="translate(${x} ${y}) rotate(${r})" d="M2 -6L8 1L-1 6L1 0Z" fill="${d}"/>`;
    const R = (x, y, r = 0) => chip(x, y, r, RED[0], RED[1]), P = (x, y, r = 0) => chip(x, y, r, '#eefafd', '#9fcbd9');
    add('pb-float-sink', '320 240', 'ボトルをリングごとくだいてみずであらうと、ピーピーのリングはうき、ペットはしずむので、わけられる', `
      ${bg(240, '#d5d9cf')}<path d="M0 0H320V18H0Z" fill="#b7beb2"/><path d="M40 18V60M280 18V40" stroke="#b7beb2" stroke-width="8"/><path d="M0 204H320V240H0Z" fill="#8d978f"/>
      ${bot(44, 126, 0.720, { l: null, b: null, c: 0, rg: RED })}${arrow(44, 146, 180, 9, '#e09d62', 8)}
      <path d="M8 146H34L44 156H50L60 146H86L74 166H20Z" fill="#8d9ca4"/><path d="M14 164H80V204H14Z" fill="#5d6c75"/><path d="M64 164H80V204H64Z" fill="#46545c"/><circle cx="34" cy="180" r="10" fill="#a9b4b8"/><circle cx="54" cy="180" r="10" fill="#a9b4b8"/><path d="M34 168v24M22 180h24M54 168v24M42 180h24" stroke="#d5dadb" stroke-width="3"/><circle cx="34" cy="180" r="3" fill="#3a3f42"/><circle cx="54" cy="180" r="3" fill="#3a3f42"/>
      <path d="M80 190H132V202H80Z" fill="#46545c"/><path d="M80 190H132V193H80Z" fill="#8d9ca4"/>${P(88, 186, 10)}${R(101, 187, -10)}${P(112, 185, 40)}${P(124, 187)}
      <path d="M142 60H312V208H142Z" fill="#7f949e"/><path d="M148 60H306V200H148Z" fill="#eaf5f8"/><path d="M148 82Q168 77 188 82T228 82T268 82T306 82V200H148Z" fill="#8fc6dc"/><path d="M148 160H306V200H148Z" fill="#6fafc9" opacity=".6"/><path d="M296 90H306V200H296Z" fill="#5f9dbd" opacity=".5"/>
      ${R(166, 80, 10)}${R(192, 82, -20)}${R(218, 79, 30)}${R(246, 82)}${R(272, 80, -30)}${R(292, 82, 15)}
      ${P(164, 192, 10)}${P(184, 194, 50)}${P(204, 191, -10)}${P(224, 194, 20)}${P(244, 191, 70)}${P(264, 194)}${P(284, 192, 30)}${P(194, 183, 80)}${P(254, 184, 15)}${P(214, 184, 0)}
      ${arrow(176, 98, 0, 16, '#c9634e', 7)}${arrow(278, 174, 180, 16, '#4f7fa8', 7)}
      ${tag(240, 109, 'リング：うく', null, null, 13)}${tag(214, 154, 'ペット：しずむ', null, null, 13)}
      ${tag(100, 40, 'リング', 49, 53)}${tag(74, 222, 'リングごと くだく', null, null, 11.500)}${tag(236, 222, 'みずで あらって わける', null, null, 13)}`);
  }

  {
    const C = (x, y, s, c, r = 0) => g(x, y, s, cap(c), r);
    add('pb-guideline-cap', '320 226', 'きまりでは、キャップはみずよりかるいピーイーかピーピーをおもなざいりょうにし、アルミのキャップはつかわない', `
      <path d="M0 0H160V226H0Z" fill="#e3ead6"/><path d="M160 0H320V226H160Z" fill="#ead9cf"/><path d="M0 164H160V226H0Z" fill="#c49a6c"/><path d="M0 164H160V171H0Z" fill="#d8b285"/><path d="M160 164H320V226H160Z" fill="#a98f80"/><path d="M160 164H320V171H160Z" fill="#c2aa9c"/>
      ${shadow(80, 178, 62, 6)}<path d="M20 76H140L132 176H28Z" fill="#e6f3f7"/><path d="M22.500 104Q42 98 62 104T100 104T137.500 104L132 176H28Z" fill="#8fc6dc"/><path d="M124 104Q131 106 137.500 104L132 176H120Z" fill="#5f9dbd" opacity=".5"/><path d="M18 73H142V79H18Z" fill="#c6dfe8"/>
      ${C(60, 110, 1.500, WH, -8)}${C(106, 111, 1.500, BLUE, 7)}<path d="M23 107Q42 103 62 109T100 109T137 107L135.500 120H24Z" fill="#8fc6dc" opacity=".75"/>
      ${shadow(240, 180, 40, 5)}<g transform="translate(-48 67.600) scale(1.200 .62)"><path d="M210 100Q210 94 216 94H264Q270 94 270 100V168H210Z" fill="#c3cccf"/><path d="M250 94H264Q270 94 270 100V168H250Z" fill="#8d9ca4"/><path d="M210 168H270V178H210Z" fill="#a9b4b8"/><path d="M250 168H270V178H250Z" fill="#7b8a92"/><path d="M210 168H270" stroke="#6f7f88" stroke-width="2" stroke-dasharray="6 3"/><path d="M210 112H270M210 122H270M210 132H270" stroke="#8d9ca4" stroke-width="2.400"/><path d="M219 106V156" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>
      ${OK(80, 50)}${NG(240, 96)}
      ${tag(80, 22, 'ピーイー・ピーピー', null, null, 12)}${tag(240, 22, 'アルミ', null, null, 13)}
      ${T(80, 146, 'みずより かるい', 13)}${B(80, 202, 'みずに うく', 14)}${B(240, 202, 'つかわない', 14, '#fff')}`);
  }

  add('pb-colorless', '320 232', '1994ねんはいろはみどりかあおにかぎっていたが、2001ねんからむしょくとうめいだけ。リサイクルのしつをたかめるため', `
    <path d="M0 0H160V232H0Z" fill="#f0dfbf"/><path d="M160 0H320V232H160Z" fill="#5f8a86"/><path d="M0 170H160V232H0Z" fill="#c49a6c"/><path d="M0 170H160V176H0Z" fill="#d8b285"/><path d="M160 170H320V232H160Z" fill="#46706c"/><path d="M160 170H320V176H160Z" fill="#7fa8a3"/>
    ${shadow(46, 172, 28, 4)}${bot(46, 170, 0.980, { l: null, b: null, p: ['#8cc79c', '#4f9a68'] })}${shadow(108, 172, 28, 4)}${bot(108, 170, 0.980, { l: null, b: null, p: ['#8fb8e0', '#4f7fb8'] })}
    ${shadow(212, 172, 28, 4)}${bot(212, 170, 0.980, { l: null, b: null, p: ['#e3f3f7', '#a9cfda'] })}${shadow(274, 172, 28, 4)}${bot(274, 170, 0.980, { l: null, b: null, p: ['#e3f3f7', '#a9cfda'] })}
    ${arrow(177, 112, 90, 26, '#e09d62', 11)}
    ${tag(77, 24, '1994ねん', null, null, 13)}${tag(243, 24, '2001ねんから', null, null, 13)}
    ${T(77, 194, 'みどりか あお', 13)}${T(243, 194, 'とうめい だけ', 13, '#fff')}
    ${tag(160, 215, 'リサイクルの しつを たかめる ため', null, null, 13)}`);

  add('pb-perforation', '320 244', 'ボトルにはちょくせついんさつしない。ラベルはミシンめいりがのぞましい', `
    ${bg(244, '#dbe6e4')}${win(222, 26, 78, 62, '<path d="M222 72Q250 58 300 74V88H222Z" fill="#9fc08f"/>')}${table(198, 46, '#d8d3c6', '#b3a690')}
    ${shadow(100, 212, 56, 6)}${g(100, 212, 1.620, `<path d="M-9 -93C-9 -84 -24 -82 -24 -67V-7Q-24 0 -17 0H17Q24 0 24 -7V-67C24 -82 9 -84 9 -93Z" fill="#cfe8f0"/><path d="M9 -93C9 -84 24 -82 24 -67V-7Q24 0 17 0H8Q16 -20 14 -64Q12 -80 3 -86V-93Z" fill="#8fb9ca" opacity=".7"/><path d="M-18 -66Q-17 -74 -11 -78M-18 -15V-8" stroke="#fff" stroke-width="3.600" fill="none" stroke-linecap="round"/>${g(0, -91, 1, neck(0))}${g(0, -108, 1, cap(WH))}${g(0, -103.500, 1, ring(WH))}<path d="M-24.500 -58H2V-20H-24.500Z" fill="#e5b844"/><path d="M-24.500 -53H2M-24.500 -25H2" stroke="#fffdf4" stroke-width="1.700"/><circle cx="-12" cy="-39" r="7" fill="#c9634e"/>`)}
    <path d="M103 118V180" stroke="#8a5a34" stroke-width="3" stroke-dasharray="5 4"/>
    <path d="M139 118C158 114 170 122 192 112L198 172C176 184 160 176 139 180Z" fill="#f2d68c"/><path d="M139 118C158 114 170 122 192 112L193 119C171 129 159 121 139 125ZM139 172C160 168 176 176 197 164L198 172C176 184 160 176 139 180Z" fill="#fff6da"/><path d="M139 118V180" stroke="#b98a2c" stroke-width="2"/><path d="M192 112L198 172" stroke="#8a5a34" stroke-width="3" stroke-dasharray="5 4"/>
    <path d="M320 128L238 128Q226 126 210 128L194 130Q188 134 194 139L212 140L196 146Q190 152 198 155L222 152Q230 160 244 158L320 164Z" fill="#f3cfae"/><path d="M212 140Q222 142 226 150" stroke="#dba982" stroke-width="2.400" fill="none" stroke-linecap="round"/><path d="M262 122H320V170H262Q256 146 262 122Z" fill="#4f7fa8"/>
    ${tag(39, 60, 'ミシンめ', 103, 126, 13)}
    ${tag(226, 107, 'ラベル', 176, 122, 13)}
    ${B(238, 219, 'ボトルには ちょくせつ', 12.500)}${B(238, 237, 'いんさつ しない', 13)}`);

  {
    // 100パーセント＝280
    const bar = (id, y, w, c, d) => `<path d="M20 ${y}H300V${y + 34}H20Z" fill="#5d6c75" opacity=".35"/><path d="M20 ${y}H${20 + w}V${y + 34}H20Z" fill="${c}"/><path d="M20 ${y}H${20 + w}V${y + 34}H20Z" fill="url(#pb-recycle-rate-${id})"/><path d="M20 ${y + 28}H${20 + w}V${y + 34}H20Z" fill="${d}" opacity=".55"/><path d="M12 ${y + 34}H308V${y + 40}H12Z" fill="#5d6c75"/>`;
    const pat = (id, c) => `<pattern id="pb-recycle-rate-${id}" x="20" width="20" height="34" patternUnits="userSpaceOnUse"><path d="M2 5h10l3 2h4v5h-4l-3 2H2zM18 20H8l-3 2H1v5h4l3 2h10z" fill="${c}"/></pattern>`;
    add('pb-recycle-rate', '320 234', '2024ねんどのリサイクルりつは85.1パーセント。ボトルからボトルへもどるのは、うられたりょうの37.7パーセント', `
      <defs>${pat('a', '#86c09f')}${pat('b', '#cfe8f0')}</defs>
      ${bg(234, '#d9e4dc')}<path d="M0 0H320V12H0Z" fill="#a9bcb0"/><path d="M0 206H320V234H0Z" fill="#a9b5ab"/>
      ${B(20, 40, 'リサイクルりつ', 14, '', 'start')}${bar('a', 50, 238.280, '#5f9f7f', '#356b55')}
      ${B(20, 124, 'ボトルから ボトルへ もどる', 14, '', 'start')}${bar('b', 134, 105.560, '#6a98bd', '#3b6285')}
      <rect class="lb" x="176" y="56" width="68" height="23" rx="11.500" fill="${WHITE}"/>${B(210, 73, '85.1%', 16, '#356b55')}
      <rect class="lb" x="42" y="140" width="64" height="23" rx="11.500" fill="${WHITE}"/>${B(74, 157, '37.7%', 16, '#3b6285')}
      ${mini(150, 168, 0.700, '#b9dfec', '#5f9f7f', '#fffdf8')}${arrow(194, 156, 90, 20, '#e09d62', 8)}${mini(212, 168, 0.700, '#b9dfec', '#5f9f7f', '#fffdf8')}
      ${T(20, 194, '（うられた りょうの うち）', 12.500, '', 'start')}
      ${B(160, 225, '2024ねんど', 13)}`);
  }

  {
    // 1000トン＝0.9
    const bar = (y, w, c, d) => `<path d="M78 ${y}H${78 + w}V${y + 26}H78Z" fill="${c}"/><path d="M78 ${y + 18}H${78 + w}V${y + 26}H78Z" fill="${d}"/>`;
    add('pb-recycle-uses', '320 240', 'リサイクルしたペットのつかいみち。ボトルが24まん6000トン、トレイなどのシートが10まん8500トン、ふくなどのせんいが3まん3400トン', `
      ${bg(240, '#f0e2c8')}<path d="M0 0H72V240H0Z" fill="#c98f5c"/><path d="M6 8H66V212H6Z" fill="#8a5a34"/><path d="M6 72H66V78H6ZM6 142H66V148H6ZM6 208H66V214H6Z" fill="#e0b384"/><path d="M72 0H78V240H72Z" fill="#a9763f"/><path d="M0 214H320V240H0Z" fill="#c49a6c"/>
      ${mini(24, 72, 1.350, '#b9dfec', '#4f7fa8', '#fffdf8')}${mini(49, 72, 1.350, '#d2b04a', '#5f9f7f', '#fffdf8')}
      <path d="M10 122H62L57 142H15Z" fill="#e6f1f3"/><path d="M50 122H62L57 142H46Z" fill="#b4ccd3"/>${[20, 31, 42, 53].map(x => `<path d="M${x - 6} 118q6 -6 12 0q0 9 -6 13q-6 -4 -6 -13z" fill="#c9634e"/><path d="M${x - 4} 116l4 3l4 -3l-4 -3z" fill="#5f9f7f"/>`).join('')}<path d="M10 124H62L60 131H12Z" fill="#fff" opacity=".45"/>
      <path d="M28 162Q36 168 44 162L56 167L62 182L54 185L51 180V205H21V180L18 185L10 182L16 167Z" fill="#6a98bd"/><path d="M44 162L56 167L62 182L54 185L51 180V205H43Q46 182 42 164Z" fill="#4f7fa8"/><path d="M28 162Q36 172 44 162Q36 166 28 162Z" fill="#3b6285"/>
      ${bar(38, 221.400, '#8fc3dc', '#5f9dbd')}${bar(108, 97.650, '#e5b844', '#b98a2c')}${bar(178, 30.060, '#6a98bd', '#3b6285')}
      ${B(86, 29, 'ボトル', 14, '', 'start')}${B(86, 99, 'シート（トレイなど）', 14, '', 'start')}${B(86, 169, 'せんい（ふくなど）', 14, '', 'start')}
      ${B(188, 55, '24まん6000トン', 14)}${B(184, 126, '10まん8500トン', 14, '', 'start')}${B(117, 196, '3まん3400トン', 14, '', 'start')}
      ${B(160, 232, '2024ねんど', 13)}`);
  }

  add('pb-look-mark', '320 240', 'ラベルやボトルのかたで、さんかくのマークをさがす。なかに1、したにペット。いんさつか、きざんであるか', `
    ${room(240, 180, '#e8d9c0', '#b98458')}<path d="M0 150H150V180H0Z" fill="#7f9fb3"/><path d="M0 142Q75 130 150 142V156H0Z" fill="#94b2c4"/>
    ${shadow(36, 232, 24, 4)}${person(34, 232, 2.350, { top: '#c9634e', bottom: '#4f6f8c', long: true, hair: '#5a4334', arm: arm('#c9634e', -9, -13, 16, -24) })}
    <path d="M70 208H160V215H70Z" fill="#d2a274"/><path d="M76 215h8v20h-8zM146 215h8v20h-8z" fill="#8a5a34"/>
    ${bot(118, 208, 1.420, { b: GRN, l: WAT, ex: mark(8, -42, 0.300, WHITE, 5.500) + g(1, 0, 1, mark(-3, -71, 0.200, '#5f97ad', 6)) })}
    <circle cx="72" cy="176" r="5.500" fill="#f3cfae"/>
    <path d="M147 141L208 40M147 157L208 148" stroke="#fffdf4" stroke-width="2.400"/><circle cx="129" cy="150" r="19" fill="none" stroke="#c9634e" stroke-width="3"/>
    <circle cx="240" cy="90" r="60" fill="#8a5a34"/><circle cx="240" cy="90" r="54" fill="#5f9f7f"/><path d="M262 40.500A54 54 0 0 1 262 139.500Q282 90 262 40.500Z" fill="#46806a"/>${mark(240, 84, 1.120, WHITE, 5.500)}
    ${tag(50, 34, 'ボトルの かた', 112, 108)}${tag(38, 62, 'ラベル', 90, 139)}
    ${T(239, 206, 'なかに 1？ したに ペット？', 11.500, '#fff')}${T(239, 227, 'いんさつ？ きざんで ある？', 11.500, '#fff')}`);

  add('pb-look-orange-neck', '320 236', 'オレンジのキャップのボトルをみつけたら、くちがしろいかもみる。りょうほうそろうとはかぎらない', `
    ${bg(236, '#cfdcd2')}<path d="M0 0H320V34H0Z" fill="#e3ebe0"/>${tree(24, 118, 1.500)}${tree(298, 112, 1.300)}<path d="M0 118Q160 98 320 114V236H0Z" fill="#a9c79a"/>
    ${g(112, 338, 2.350, `<path d="M-9 -93C-9 -84 -24 -82 -24 -67V-40H24V-67C24 -82 9 -84 9 -93Z" fill="#cfe8f0"/><path d="M-20.500 -76H20.500Q24 -72 24 -67V-40H-24V-67Q-24 -72 -20.500 -76Z" fill="#d2b04a"/><path d="M9 -93C9 -84 24 -82 24 -67V-40H12Q16 -52 14 -64Q12 -80 3 -86V-93Z" fill="#a6842c" opacity=".6"/><path d="M-24.500 -57H24.500V-40H-24.500Z" fill="#5f9f7f"/><path d="M14 -57H24.500V-40H14Z" fill="#46806a"/><path d="M-24.500 -53H24.500" stroke="${WHITE}" stroke-width="1.700"/><path d="M-18 -70Q-17 -76 -11 -80" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>${g(0, -91, 1, neck(0))}${g(0, -108, 1, cap(ORG))}`)}
    ${Q(112, 106, 25)}
    <path d="M0 236V196Q28 184 52 186L66 176Q76 180 70 190L58 204L62 236Z" fill="#f3cfae"/><path d="M0 200H26V236H0Z" fill="#6a98bd"/><path d="M188 236L166 214Q160 206 166 202Q172 200 178 206L200 220L212 236Z" fill="#f3cfae"/>
    <path d="M140 104H176" stroke="#c9634e" stroke-width="2.600" stroke-dasharray="4 4"/>
    <path d="M178 62H312V148H178Z" fill="#6f8f86"/>${g(212, 132, 1.750, neck(1))}${g(278, 132, 1.750, neck(0))}
    ${tag(42, 48, 'キャップ', 90, 66, 13)}${tag(245, 45, 'くちは しろい？', null, null, 14)}
    ${T(212, 80, 'しろい', 12.500, '#fff')}${T(278, 80, 'とうめい', 12.500, '#fff')}
    ${tag(236, 172, 'そろうとは かぎらない', null, null, 12.500)}`);

  add('pb-look-ring', '320 236', 'キャップをあけたあと、くちにのこるリングをみる。このリングはみずにうく？しずむ？', `
    ${bg(236, '#f1dfc6')}<path d="M0 0H20V198H0Z" fill="#d98472"/><path d="M20 0H32Q24 90 40 198H0V0Z" fill="#c9634e"/>${table(192, 44)}
    ${g(92, 206, 1.480, '')}${shadow(92, 208, 42, 5)}${bot(92, 206, 1.480, { l: WAT, b: BLUE, c: 0, rg: YEL })}
    ${shadow(150, 214, 18, 3)}${g(150, 214, 1.450, cap(YEL))}
    <circle cx="92" cy="56" r="25" fill="none" stroke="#c9634e" stroke-width="3"/>
    ${person(284, 231, 2.120, { top: '#5f9f7f', bottom: '#4f6f8c', hair: '#4a3a30', arm: arm('#5f9f7f', -5, -23.500, 9, -14) })}
    <path d="M166 58Q166 40 184 40H290Q308 40 308 58V120Q308 138 290 138H184Q166 138 166 120Z" fill="${WHITE}"/><circle cx="240" cy="147" r="5" fill="${WHITE}"/><circle cx="247" cy="158" r="2.800" fill="${WHITE}"/>
    <path d="M178 52H238V130H178Z" fill="#e6f1f4"/><path d="M178 68Q193 63 208 68T238 68V130H178Z" fill="#8fc6dc"/>
    ${[66, 124].map(y => `<ellipse cx="208" cy="${y}" rx="17" ry="5" fill="none" stroke="#b98a2c" stroke-width="5.500"/><ellipse cx="208" cy="${y - 1}" rx="17" ry="5" fill="none" stroke="#e5b844" stroke-width="4"/>`).join('')}
    ${B(270, 72, 'うく？', 16, '#8f3f2d')}${B(274, 126, 'しずむ？', 14, '#3b6285')}
    ${tag(196, 20, 'のこる リング', 105, 57, 13)}${tag(202, 180, 'キャップ', 160, 202)}`);
})();
