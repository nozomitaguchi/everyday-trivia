// 場面の図 home187：れいぞうこ（fb- つくり、fr- ひやす しくみ）。あつい＝赤・だいだい、つめたい＝青
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, drop, person, add } = window.AHA_SCENE;
  const HOT = '#d2553c', WARM = '#e8944a', COLD = '#4f8fc0', COOL = '#86bedd', FOAM = '#efdfae', STEEL = '#b4c0c5', DARK = '#5d6c75';
  const lb = s => `<g class="lb">${s}</g>`;
  const t = (x, y, s, size = 12, c = '', a = 'middle', w = '') => lb(T(x, y, s, size, c, a, w));
  const ln = (d, c, w, o = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o}/>`;
  // (x1,y1) から (x2,y2) への矢印
  const ar = (x1, y1, x2, y2, c, w = 4) => arrow(x2, y2, +(Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI + 90).toFixed(1), +(Math.hypot(x2 - x1, y2 - y1) - w * 0.7).toFixed(1), c, w * 1.7);
  const wave = (x, y, c = HOT, w = 3) => ln(`M${x} ${y}q4.500 -6 9 0t9 0`, c, w);
  const wup = (x, y, c = HOT, w = 3) => ln(`M${x} ${y}q-6 -4.500 0 -9t0 -9`, c, w);
  // 流れの向き（小さい三角）
  const tri = (x, y, r, c = WHITE) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 -4.500L4 3H-4Z" fill="${c}"/>`;
  const snow = (x, y, r = 6, c = COLD) => ln([0, 60, 120].map(a => { const p = a * Math.PI / 180, u = r * Math.cos(p), v = r * Math.sin(p); return `M${(x - u).toFixed(1)} ${(y - v).toFixed(1)}L${(x + u).toFixed(1)} ${(y + v).toFixed(1)}`; }).join(''), c, 1.8);
  const comp = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-13 10h26v3h-26z" fill="#3f4a50"/><path d="M-11 11V0Q-11 -10 0 -10T11 0V11Z" fill="#7b888d"/><path d="M4 -9.500Q11 -8 11 0V11H5Z" fill="#5f6d73"/><path d="M-11 2H11" stroke="#4d5a60" stroke-width="1.500"/><path d="M-7 -2Q-6 -6 -2 -7" stroke="#b5c0c4" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
  // れいきゃくき（うすい板と くだ）
  const cooler = (x, y, w, h) => { let f = '', p = `M${x + w / 2} ${y - 3}V${y + 3}`; const n = Math.round(h / 5); for (let i = 1; i < n; i++) f += `M${x} ${y + i * h / n}h${w}`; const m = Math.max(2, Math.round(h / 13)); for (let i = 0; i < m; i++) p += `H${i % 2 ? x + 3 : x + w - 3}V${(y + 3 + (i + 1) * (h - 6) / m).toFixed(1)}`; return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#e6eef1"/><path d="${f}" stroke="#a9b9c0" stroke-width="1.200"/>${ln(`${p}H${x + w / 2}V${y + h + 3}`, COLD, 3)}`; };
  const fan = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/>${[0, 120, 240].map(a => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0Q${-r * .7} ${-r * .5} ${-r * .1} ${-r * .85}Q${r * .7} ${-r * .6} 0 0Z" fill="${DARK}"/>`).join('')}<circle cx="${x}" cy="${y}" r="1.800" fill="${INK}"/>`;
  // だんめんの はこ
  const box = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${STEEL}"/><rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" rx="5" fill="${FOAM}"/>`;
  const cav = (x, y, w, h, c = '#dff0f5') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}"/><path d="M${x + 1} ${y + 1}h${w - 2}v5h${2 - w}z" fill="${WHITE}" opacity=".75"/>`;
  const shelf = (x, y, w) => `<path d="M${x} ${y}h${w}" stroke="#a3c5d2" stroke-width="2.500"/>`;
  // しまった れいぞうこ（正面）
  const front = (x, y, w, h, s = 0.56) => { const m = y + h * s; return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#f4f5f0"/><path d="M${x + w - 9} ${y}h3q6 0 6 6v${h - 12}q0 6 -6 6h-3z" fill="#d6d9d3"/><path d="M${x} ${m}h${w}" stroke="#aab2b0" stroke-width="2"/><path d="M${x + 9} ${m - h * .24}v${h * .17}M${x + 9} ${m + 9}v${h * .13}" stroke="#87969c" stroke-width="4" stroke-linecap="round"/>`; };
  const milk = (x, y) => `<path d="M${x} ${y}v-13l3 -4v-4h6v4l3 4v13z" fill="${WHITE}"/><path d="M${x} ${y - 10}h12v6h-12z" fill="#6a98bd"/><path d="M${x + 3} ${y - 22}h6v3h-6z" fill="#4f7fa8"/>`;
  const veg = (x, y) => `<circle cx="${x}" cy="${y - 6}" r="6" fill="#d2604a"/><path d="M${x - 3} ${y - 11}q3 -3 6 0q-3 3 -6 0z" fill="#5f9f5f"/><circle cx="${x + 15}" cy="${y - 7}" r="7" fill="#8dbb6f"/>`;
  const butter = (x, y, w = 18) => `<path d="M${x} ${y - 11}h${w}v11h${-w}z" fill="#e5b844"/><path d="M${x} ${y - 11}h${w}v3.500h${-w}z" fill="#f2d57c"/>`;
  const ice = (x, y) => `<path d="M${x} ${y - 9}h10v9h-10z" fill="#b3d9ea"/><path d="M${x} ${y - 9}l3 -3h10l-3 3z" fill="#eef8fb"/><path d="M${x + 10} ${y - 9}l3 -3v9l-3 3z" fill="#83b7d2"/>`;
  const thermo = (x, y, h, lv, c = HOT, tb = WHITE) => `<rect x="${x - 6}" y="${y - h}" width="12" height="${h}" rx="6" fill="${tb}"/><circle cx="${x}" cy="${y}" r="9" fill="${tb}"/><path d="M${x - 2.2} ${y - h * lv}h4.400V${y}h-4.400z" fill="${c}"/><circle cx="${x}" cy="${y}" r="6" fill="${c}"/>`;
  const arms = (top, l, skin = '#f3cfae') => l.map(([a, b, c, d]) => `<path d="M${a} ${b}L${c} ${d}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/><circle cx="${c}" cy="${d}" r="1.900" fill="${skin}"/>`).join('');
  const card = (x, y, w, h, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${WHITE}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const wool = (x, y, w, h, n) => { let d = ''; for (let i = 0; i < n; i++) d += `M${(x + 5 + i * (w - 10) / (n - 1)).toFixed(1)} ${y + 3}q5 ${h * .25} -1 ${h * .5}t1 ${h * .5 - 6}`; return `<path d="${d}" stroke="#d3bd86" stroke-width="1.600" fill="none"/>`; };
  const bubbles = (x, y, w, h, s = 11) => { let d = ''; for (let j = 0; j * s < h - 5; j++) for (let i = 0; i * s < w - 5; i++) { const r = 2.2 + ((i * 7 + j * 5) % 3) * .7; d += `<circle cx="${(x + 5.5 + i * s + (j % 2) * 2).toFixed(1)}" cy="${y + 6 + j * s}" r="${r}"/>`; } return `<g fill="#fff8df">${d}</g>`; };

  // ========== つくり（fb-） ==========
  add('fb-two-parts', '320 220', 'れいぞうこは、ねつを はこぶ きかい（れいばいの くだと あっしゅくき）と、ねつを とおしにくい はこの 2つで できて いる', `
    ${room(220, 166, '#e8e6d6', '#cfae84')}${shadow(82, 180, 60, 6)}${shadow(240, 181, 58, 6)}
    ${ln('M94 166H128V146H108V134H128V122H108V110H128V98H108V86H128V62', HOT, 5)}${ln('M128 62H94', WARM, 5)}${ln('M94 62H78', WARM, 2.2)}${ln('M78 62H46V74', COLD, 5)}
    ${cooler(30, 76, 32, 58)}${ln('M46 136V166H70', COOL, 5)}${comp(82, 164, 1.5)}
    ${tri(128, 152, 0)}${tri(114, 62, -90)}${tri(46, 152, 180)}${wave(135, 88)}${wave(135, 138)}
    <path d="M172 104v18M163 113h18" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <path d="M284 50l10 7v114l-10 9z" fill="#8d9ca4"/>${box(194, 50, 92, 130)}${cav(212, 68, 56, 94)}<path d="M212 68h9v94h-9z" fill="#b5d5e1" opacity=".6"/>${shelf(212, 100, 56)}${shelf(212, 132, 56)}${bubbles(196, 53, 16, 122)}${bubbles(268, 53, 16, 122)}${bubbles(212, 164, 56, 12)}${bubbles(212, 53, 56, 12)}
    ${tag(82, 24, 'ねつを はこぶ きかい')}${tag(240, 24, 'ねつを とおさない はこ', null, null, 11.5)}${tag(82, 203, 'くだと あっしゅくき')}${tag(240, 203, 'あつい かべ', 203, 164)}`);

  add('fb-wall-layers', '320 226', 'れいぞうこの かべは サンドイッチ。そとがわの きんぞくの いた（そとばこ）と、なかの プラスチック（うちばこ）の あいだに、ねつを とおしにくい かべが ある', `
    ${bg(226, '#f5dfc6')}<path d="M0 184H92V226H0Z" fill="#c9a67c"/>
    <path d="M196 0H320V226H196Z" fill="#dff0f5"/><path d="M196 0H320V12H196Z" fill="${WHITE}"/>
    <path d="M92 0h90V226H92Z" fill="${FOAM}"/>${bubbles(114, 2, 66, 226, 13)}
    <path d="M92 0h16V226H92Z" fill="#c3ccd0"/><path d="M95 0h9V226h-9z" fill="#dfe6e8"/>
    <path d="M82 0h10V226H82Z" fill="#7d8d96"/><path d="M82 0h3V226h-3z" fill="#b4c0c5"/>
    <path d="M180 0h14V226h-14z" fill="${WHITE}"/><path d="M190 0h5V226h-5z" fill="#cfdadd"/>
    <path d="M195 90H320v6H195zM195 180H320v6H195z" fill="#a3c5d2"/><g transform="translate(222 90) scale(1.8)">${milk(0, 0)}${butter(22, 0)}</g><g transform="translate(222 180) scale(1.7)">${veg(6, 0)}</g>${snow(294, 146, 9)}
    ${wave(14, 72, HOT, 4)}${wave(38, 72, HOT, 4)}${wave(14, 150, HOT, 4)}${wave(38, 150, HOT, 4)}<path d="M66 60v24M66 138v24" stroke="${HOT}" stroke-width="4" stroke-linecap="round"/>
    ${t(38, 112, 'へや', 14)}${t(258, 122, 'れいぞうこの なか', 13)}
    ${tag(56, 24, 'そとばこ', 87, 44)}${tag(48, 206, 'きんぞく', 87, 188)}${card(109, 95, 68, 40)}${t(143, 112, 'だんねつの', 11.5)}${t(143, 128, 'かべ', 11.5)}${tag(246, 24, 'うちばこ', 187, 44)}`);

  add('fb-vip-10x', '320 224', 'だんねつの かべは はっぽうウレタンと しんくう だんねつざい。しんくう だんねつざいは、ウレタンの やく10ばい ねつを とおしにくい', `
    ${bg(224, '#dfe8e2')}<rect y="92" width="320" height="132" fill="#d2b083"/><rect y="92" width="320" height="6" fill="#e6caa0"/>
    ${shadow(84, 95, 66, 5)}<path d="M26 52l10 -9h112l-10 9z" fill="#f8edc8"/><path d="M138 52l10 -9v40l-10 10z" fill="#d3bd80"/><path d="M26 52h112v41H26z" fill="${FOAM}"/>${bubbles(27, 53, 110, 40, 12)}
    ${shadow(238, 95, 66, 5)}<path d="M180 84l10 -9h112l-10 9z" fill="#eef3f4"/><path d="M292 84l10 -9v8l-10 10z" fill="#82929a"/><path d="M180 84h112v9H180z" fill="#b4c0c5"/><path d="M194 80l14 -4M226 80l30 -4" stroke="${WHITE}" stroke-width="2"/>
    ${tag(82, 22, 'はっぽうウレタン')}${tag(234, 22, 'しんくう だんねつざい', null, null, 11.5)}
    ${t(18, 119, 'ねつの とおりにくさ', 13, '', 'start')}
    <path d="M18 130h20v24H18z" fill="${FOAM}"/><circle cx="24" cy="137" r="3" fill="#fff8df"/><circle cx="32" cy="146" r="3" fill="#fff8df"/><path d="M18 166h200v24H18z" fill="#a3b2b9"/><path d="M18 166h200v6H18z" fill="#dfe6e8"/><path d="${[...Array(9)].map((_, i) => `M${38 + i * 20} 172v18`).join('')}" stroke="#82929a" stroke-width="1.200"/>
    ${t(46, 147, '1', 14, '', 'start', 700)}${t(228, 183, 'やく 10ばい', 14, '', 'start', 700)}${t(160, 212, 'うすくても よく ふせぐ', 13)}`);

  {
    const p = (x, lv, k) => `${shadow(x + 46, 175, 50, 5)}<path d="M${x - 2} 52h11v122h-11zM${x + 83} 52h11v122h-11z" fill="#4f7fa8"/><path d="M${x - 2} 52h4v122h-4zM${x + 83} 52h4v122h-4z" fill="#7da7c8"/><path d="M${x - 2} 166h96v8h-96z" fill="#3f6788"/>
      <rect x="${x + 9}" y="58" width="74" height="108" rx="4" fill="#8d9ca4"/><rect x="${x + 11}" y="60" width="70" height="104" rx="3" fill="#fbf7ea"/><path d="M${x + 11} ${lv}h70V161q0 3 -3 3H${x + 14}q-3 0 -3 -3z" fill="${k ? FOAM : '#dfa94c'}"/>${k ? bubbles(x + 11, lv, 14, 160 - lv, 9) + bubbles(x + 67, lv, 14, 160 - lv, 9) + bubbles(x + 25, 151, 42, 14, 9) + (lv < 70 ? bubbles(x + 25, 59, 42, 14, 9) : '') : ''}
      <rect x="${x + 24}" y="73" width="44" height="78" rx="3" fill="${WHITE}"/><rect x="${x + 27}" y="76" width="38" height="72" rx="2" fill="#dff0f5"/>`;
    const lab = (x, s) => t(x, 194, s, 12);
    add('fb-foam-in-place', '320 206', 'はっぽうウレタンは、そとばこと うちばこの すきまに えきを ながしこみ、なかで あわだてて ふくらませて つめる。かたちが くずれないよう かたで おさえる', `
      ${bg(206, '#dbe3e3')}<rect y="162" width="320" height="44" fill="#c7bda6"/><path d="M0 40h320" stroke="#c5d0d1" stroke-width="3"/>
      ${p(8, 148, 0)}${p(114, 104, 1)}${p(220, 60, 1)}
      <path d="M19 34h12v14l-3 6h-6l-3 -6z" fill="${DARK}"/><path d="M25 54V150" stroke="#dfa94c" stroke-width="4"/>
      ${tag(74, 24, 'ながしこむ', 25, 44)}${tag(248, 24, 'かたで おさえる', 308, 70)}
      ${[106, 212].map(x => `<path d="M${x - 3} 104l7 7l-7 7z" fill="${WHITE}" stroke="${WHITE}" stroke-width="3" stroke-linejoin="round"/><path d="M${x - 2} 106l5 5l-5 5z" fill="#c97f3e" stroke="#c97f3e" stroke-width="2" stroke-linejoin="round"/>`).join('')}
      ${lab(54, 'えきを いれる')}${lab(160, 'あわが ふくらむ')}${lab(266, 'すきまが うまる')}`);
  }

  add('fb-vip-inside', '320 250', 'しんくう だんねつざいは、グラスウールの しんを フィルムで つつみ、なかの くうきを ぬいて しんくうに した いた。4ミリで、100ミリの グラスウールと おなじくらい ねつを ふせぐ', `
    ${bg(250, '#dbe6e6')}<rect y="82" width="320" height="42" fill="#cdab7f"/><rect y="82" width="320" height="5" fill="#e4c89e"/>
    ${shadow(80, 98, 62, 5)}<rect x="18" y="50" width="122" height="46" rx="13" fill="#9fb4bd"/><rect x="22" y="53" width="114" height="40" rx="11" fill="#e3edf0"/><rect x="29" y="57" width="100" height="32" rx="6" fill="#fbf3da"/>${wool(29, 57, 100, 32, 14)}<path d="M28 58q4 -4 14 -4" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M136 70h12v7h-12z" fill="${DARK}"/>${ar(150, 73.5, 176, 73.5, '#6a98bd', 4.5)}
    ${shadow(246, 98, 58, 4)}<path d="M190 89l8 -7h110l-8 7z" fill="#eef3f4"/><path d="M190 89h110v7H190z" fill="#a3b2b9"/><path d="M300 89l8 -7v7l-8 7z" fill="#7d8d96"/>
    ${tag(80, 22, 'グラスウールの しん', 80, 62, 11.5)}${tag(248, 56, 'しんくうの いた', 248, 85)}${t(98, 114, 'フィルムで つつみ くうきを ぬく', 11.5)}
    <rect y="124" width="320" height="126" fill="#f3e3cc"/><rect y="230" width="320" height="20" fill="#c9a67c"/><rect y="228" width="320" height="3" fill="${WHITE}"/>
    ${[176, 206].map(y => wave(18, y, HOT, 3.5) + wave(124, y, HOT, 3.5)).join('')}
    <path d="M46 158h6v74h-6z" fill="#8d9ca4"/><path d="M46 158h2v74h-2z" fill="#dfe6e8"/><path d="M84 190h20M84 200h20" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/>
    <path d="M150 158h150v74H150z" fill="#fbf3da"/>${wool(150, 158, 150, 74, 17)}
    ${tag(49, 143, '4ミリ')}${tag(225, 143, 'グラスウール 100ミリ')}`);

  add('fb-gasket', '320 226', 'ドアの ふちの ゴムの パッキンには じしゃくが はいって いて、ドアを はこに すいつけて すきまを ふさぐ', `
    ${room(226, 186, '#dfe8e0', '#cfae84')}${shadow(48, 204, 44, 6)}
    <path d="M10 58h58v144H10z" fill="#e9ebe5"/><path d="M10 58h9v144h-9z" fill="#cdd2cd"/><path d="M68 60h5v78h-5zM68 144h5v56h-5z" fill="#87969c"/><path d="M73 58h13q3 0 3 3v75q0 3 -3 3H73zM73 143h13q3 0 3 3v53q0 3 -3 3H73z" fill="#f8f8f3"/><path d="M84 58h2q3 0 3 3v75q0 3 -3 3h-2zM84 143h2q3 0 3 3v53q0 3 -3 3h-2z" fill="#c9cfca"/>
    <path d="M73 86L160 34M73 100L160 186" stroke="${WHITE}" stroke-width="2" opacity=".8"/><circle cx="72" cy="93" r="9" fill="none" stroke="#e5b844" stroke-width="3"/>
    <clipPath id="fb-gasket-c"><circle cx="206" cy="110" r="88"/></clipPath><circle cx="206" cy="110" r="92" fill="${WHITE}"/>
    <g clip-path="url(#fb-gasket-c)"><path d="M110 10H310V120H110z" fill="#f3e3cc"/><path d="M110 134H310V210H110z" fill="#dff0f5"/>
      <path d="M110 40h72v106h-72z" fill="${FOAM}"/>${bubbles(112, 48, 62, 92, 13)}<path d="M110 36h78v110h-78v-6h70V44h-70z" fill="#93a4ac"/><path d="M110 140h78v6h-78z" fill="${WHITE}"/>
      <path d="M224 36h90v110h-90z" fill="${FOAM}"/>${bubbles(233, 48, 74, 92, 13)}<path d="M314 36h-90v8h90z" fill="#93a4ac"/><path d="M224 44h7v102h-7zM224 140h90v6h-90z" fill="${WHITE}"/>
      <path d="M190 68Q188 68 188 71V113Q188 116 191 116H201Q204 116 206 111L213 104H226V80H213L206 73Q204 68 201 68Z" fill="#737d82"/><path d="M209 86h12v12h-12l-4 -5v-2z" fill="#dff0f5"/><rect x="191" y="73" width="11" height="38" rx="2" fill="${HOT}"/><rect x="191" y="73" width="4" height="38" rx="2" fill="#e88a74"/>
    </g>
    ${ar(222, 58, 194, 58, HOT, 5)}${ar(222, 128, 194, 128, HOT, 5)}
    ${tag(150, 60, 'はこ')}${tag(262, 60, 'ドア')}${tag(250, 164, 'ゴムの パッキン', 206, 106)}${tag(152, 164, 'じしゃく', 197, 101)}${tag(74, 24, 'ぴたっと すいつく')}`);

  {
    // よこからの だんめん。ドアは ひだり
    const f = (x, open) => `${shadow(x + 40, 186, 44, 5)}${box(x, 44, 82, 142)}${cav(x + (open ? 0 : 9), 55, open ? 71 : 62, 84, '#d2e8f1')}${cav(x + 9, 150, 62, 24, '#c3deea')}${ice(x + 50, 137)}<path d="M${x + 24} 137h20v-10h-20z" fill="#e0a45c"/>${ice(x + 20, 172)}${ice(x + 36, 172)}`;
    const ball = (x, y, r, c, d) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x - r * .3}" cy="${y - r * .3}" r="${r * .45}" fill="${d}"/>`;
    add('fb-door-pressure', '320 226', 'ドアを あけると へやの あたたかい くうきが はいる。しめると その くうきが きゅうに ひえて ちぢみ、なかの くうきの おす ちからが さがって、1ぷんくらい ドアが おもく なる', `
      ${room(226, 170, '#f3e3cc', '#cda679')}<path d="M159 0h2v226h-2z" fill="${WHITE}"/>
      ${f(70, 1)}<path d="M20 43l48 1v9l-48 -1z" fill="#f4f5f0"/><path d="M20 52l48 1v88l-48 9z" fill="#e6eaE5"/><path d="M28 60l34 1v72l-34 5z" fill="#cfe3ea"/>
      ${ball(98, 76, 12, '#eda06a', '#f8cda6')}${ball(116, 104, 12, '#eda06a', '#f8cda6')}${ball(82, 112, 12, '#eda06a', '#f8cda6')}${ball(32, 92, 12, '#eda06a', '#f8cda6')}${ar(48, 92, 80, 92, HOT, 5)}
      ${f(230, 0)}<path d="M230 44h9v104h-9z" fill="#f4f5f0"/><path d="M225 76v36" stroke="#87969c" stroke-width="4" stroke-linecap="round"/><path d="M225 80h6M225 108h6" stroke="#87969c" stroke-width="3"/>
      ${ball(262, 78, 6.5, COOL, '#d9eef7')}${ball(280, 100, 6.5, COOL, '#d9eef7')}${ball(255, 112, 6.5, COOL, '#d9eef7')}${snow(284, 74, 6)}
      ${shadow(201, 190, 18, 4)}<g transform="rotate(-9 203 190)">${person(203, 190, 1.7, { top: '#6a98bd', bottom: '#5a5f70', mouth: 'M-1.600 -26.600h3.200', arm: arms('#6a98bd', [[5, -21.5, 18.5, -45], [-4, -21.5, 17, -40]]) })}</g>
      ${tag(78, 20, 'あけた とき')}${tag(240, 20, 'しめた すぐ あと')}${tag(78, 208, 'あたたかい くうき')}${tag(268, 208, 'ひえて ちぢむ')}${tag(192, 208, 'おもい')}${card(168, 46, 50, 38)}${t(193, 62, '1ぷん', 12)}${t(193, 78, 'くらい', 12)}`);
  }

  {
    const R = [['れいぞうしつ', '3〜6ど', 24, 62, '#e6f3f7'], ['チルド', '0ど', 92, 22, '#cde5ef'], ['パーシャル', 'マイナス3ど', 120, 22, '#b7d6e6'], ['れいとうしつ', 'マイナス20〜18ど', 148, 40, '#8fbcd6'], ['やさいしつ', '3〜8ど', 194, 34, '#dcecd4']];
    add('fb-rooms-table', '320 256', 'へやごとの おんどの めやす（パナソニック、せってい「なか」）。れいぞうしつ 3〜6ど、やさいしつ 3〜8ど、チルド 0ど、パーシャル マイナス3ど、れいとうしつ マイナス20〜18ど', `
      ${room(256, 218, '#eadfcb', '#c39a6c')}<g transform="translate(-7 0)">${shadow(70, 241, 62, 6)}${box(12, 14, 116, 226)}
      ${R.map(([, , y, h, c]) => cav(22, y, 96, h, c)).join('')}
      ${shelf(22, 55, 96)}${milk(30, 54)}${butter(48, 54)}<path d="M76 54h30v-7h-30z" fill="${WHITE}"/><path d="M79 47q12 -11 24 0z" fill="#e09d62"/>${veg(36, 85)}${butter(66, 85, 24)}<path d="M98 85h12v-15h-12z" fill="#b5674e"/>
      <path d="M30 113h26v-8h-26zM62 113h22v-10h-22z" fill="${WHITE}"/><path d="M32 105h22v3h-22z" fill="#e5b844"/><path d="M64 103h18v4h-18z" fill="#c9634e"/><path d="M32 141q12 -14 28 -4l8 -5v12l-8 -5q-14 6 -28 2z" fill="#6f8ea0"/><path d="M78 141h28v-7h-28z" fill="#e39a92"/>
      ${ice(30, 186)}${ice(46, 186)}${ice(38, 174)}<path d="M68 186h38v-20h-38z" fill="#e0a45c"/><path d="M68 166h38v5h-38z" fill="#f0c58c"/>${snow(87, 179, 5, WHITE)}
      <path d="M26 226l16 -8l24 -6q6 2 2 6l-28 9z" fill="#e58a3c"/><circle cx="82" cy="218" r="9" fill="#8dbb6f"/><circle cx="103" cy="219" r="7" fill="#d2604a"/></g>
      ${R.map(([n, d, y, h], i) => { const c = [34, 78, 122, 166, 210][i], my = y + h / 2; return lb(`<path d="M110 ${my}L130 ${c}" stroke="${INK}" stroke-width="1.300"/><circle cx="110" cy="${my}" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><rect x="126" y="${c - 20}" width="188" height="40" rx="9" fill="${WHITE}"/>${T(138, c - 3, n, 12, '', 'start')}${T(304, c + 14, d, 14.5, d.includes('マ') ? '#2f6a9a' : '', 'end', 700)}`); }).join('')}`);
  }

  add('fb-look-door', '320 246', 'ドアを あけた ときに、ドアの ふちの ゴムの パッキンと、ドアの あつみを みる。そとの きんぞくと なかの プラスチックの あいだが あつい。みたら すぐ しめる', `
    ${room(246, 196, '#dbe6e0', '#cda679')}${shadow(90, 222, 86, 7)}
    <rect x="10" y="26" width="132" height="194" rx="7" fill="#eef0ea"/><rect x="20" y="36" width="112" height="126" rx="3" fill="#8fb9cc"/>${cav(25, 41, 102, 116)}${shelf(25, 80, 102)}${shelf(25, 120, 102)}${milk(34, 79)}${butter(56, 79, 26)}${veg(96, 79)}${veg(40, 119)}<path d="M74 119h40v-8h-40z" fill="${WHITE}"/><path d="M78 111q16 -15 32 0z" fill="#e09d62"/><path d="M32 154h88l-5 -24h-78z" fill="#c4dfe9"/><path d="M46 143q9 -12 20 0zM78 143q10 -12 22 0z" fill="#8dbb6f"/>
    <path d="M10 170h132" stroke="#aab2b0" stroke-width="2"/><path d="M22 180v24" stroke="#87969c" stroke-width="5" stroke-linecap="round"/>
    <path d="M136 30L170 16V178L136 166Z" fill="#d4e6ec"/><path d="M142 70L166 64V72L142 77ZM142 116L166 114V123L142 123Z" fill="#a3c5d2"/>
    <path d="M165 18l5 -2v162l-5 -1.500z" fill="#737d82"/>
    <path d="M170 16h34v162h-34z" fill="#f6f7f2"/><path d="M170 16h7v162h-7z" fill="${WHITE}"/><path d="M198 16h8v162h-8z" fill="#93a4ac"/><path d="M198 16h3v162h-3z" fill="#c3ccd0"/>
    <path d="M174 88h26M178 84l-5 4l5 4M196 84l5 4l-5 4" stroke="#c97f3e" stroke-width="2.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${shadow(262, 226, 28, 5)}${person(262, 226, 2.4, { top: '#e5b844', bottom: '#4f6f8c', long: true, arm: arms('#e5b844', [[-6, -21.5, -15, -24], [6, -21.5, 9, -13]]) })}
    ${tag(262, 34, 'ドアの あつみ', 190, 62)}${tag(262, 66, 'ゴムの パッキン', 168, 104, 11.5)}${tag(100, 234, 'みたら すぐ しめる')}`);

  // ========== ひやす しくみ（fr-） ==========
  add('fr-heat-carry', '320 240', 'れいぞうこは、なかの ねつを くだの なかを めぐる れいばいに はこばせて、よこや うしろから へやへ だして いる', `
    ${room(240, 198, '#f3e2cd', '#c9a67c')}<path d="M88 40Q58 50 58 118T88 206ZM232 40Q262 50 262 118T232 206Z" fill="#f0a98c" opacity=".4"/>${shadow(160, 220, 76, 7)}${box(88, 34, 144, 184)}${cav(112, 54, 96, 128)}
    ${shelf(112, 128, 96)}${shelf(112, 156, 96)}${milk(120, 127)}${veg(146, 127)}${butter(176, 127, 22)}<path d="M122 155h30v-7h-30z" fill="${WHITE}"/><path d="M125 148q12 -11 24 0z" fill="#e09d62"/>${veg(168, 155)}
    ${ln('M170 201H224V42H96V190Q96 194 100 194T104 190V72', HOT, 4.5)}${ln('M104 112V72', WARM, 4.5)}${ln('M104 72H126V76H138', COLD, 2)}
    ${cooler(138, 64, 44, 22)}${ln('M160 87V94H214V188H160V194', COOL, 4.5)}${comp(158, 201, 1.05)}
    ${tri(224, 130, 0)}${tri(170, 42, -90)}${tri(96, 130, 180)}${tri(214, 140, 180)}
    ${[[126, 104, 146, 90], [146, 114, 154, 92], [194, 112, 176, 91]].map(a => `<circle cx="${a[0]}" cy="${a[1]}" r="4" fill="${HOT}"/>${ar(...a, HOT, 2.6)}`).join('')}
    ${[88, 164].map(y => wave(64, y) + wave(238, y)).join('')}
    ${tag(160, 18, 'なかの ねつを あつめて')}${tag(42, 126, 'そとへ だす', null, null, 11.5)}${tag(278, 126, 'そとへ だす', null, null, 11.5)}`);

  add('fr-evaporate', '320 226', 'えきたいの れいばいが きたいに かわる とき、まわりから ねつを うばう。プールから あがると からだが ひんやり するのと おなじ', `
    ${bg(226, '#d9ecf2')}
    <path d="M0 78H196V146H0Z" fill="#9fb4bd"/><path d="M0 78H196V84H0Z" fill="#c9d6da"/><path d="M0 88H196V136H0Z" fill="#dbeff7"/>
    <path d="M0 102q18 -5 36 0t36 2q28 4 50 16t74 14V136H0Z" fill="${COLD}"/><path d="M0 102q18 -5 36 0t36 2q28 4 50 16" stroke="#a9d3e8" stroke-width="3" fill="none"/>
    ${[[56, 118, 3], [78, 112, 4], [92, 124, 3], [100, 100, 5], [120, 108, 4], [126, 95, 4], [142, 114, 5], [148, 99, 4], [164, 106, 5], [172, 122, 4], [182, 97, 4], [186, 112, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="${r - 1.4}" fill="${COOL}"/>`).join('')}
    ${ar(74, 48, 84, 76, HOT, 5)}${ar(120, 48, 110, 76, HOT, 5)}${ar(74, 178, 84, 149, HOT, 5)}${ar(120, 178, 110, 149, HOT, 5)}
    ${t(54, 62, 'ねつ', 13, '#b23f2a')}${t(140, 176, 'ねつ', 13, '#b23f2a')}${snow(20, 54, 7)}${snow(172, 172, 7)}${snow(24, 172, 6)}
    ${tag(66, 206, 'えきたいの れいばい', 24, 122, 11.5)}${tag(136, 24, 'きたいに なる', 164, 106)}
    <path d="M196 0H320V226H196Z" fill="#bfe0ec"/><path d="M196 128H320V226H196Z" fill="#e6d6b8"/><path d="M196 128H320V146H196Z" fill="#5fa9cf"/><path d="M196 146H320V151H196Z" fill="${WHITE}"/><path d="M204 135q8 -4 16 0t16 0M282 138q8 -4 16 0t16 0" stroke="#cde9f3" stroke-width="2" fill="none"/><path d="M194 0h4V226h-4z" fill="${WHITE}"/>
    <ellipse cx="258" cy="190" rx="38" ry="7" fill="#8fc3da" opacity=".7"/>${person(258, 190, 2.7, { top: '#4f7fa8', bottom: '#4f7fa8' })}
    ${[[228, 116], [290, 126], [226, 152], [288, 158], [280, 82]].map(([x, y]) => drop(x, y, 4)).join('')}
    ${tag(258, 24, 'プールの あと')}${tag(258, 211, 'ひんやり')}`);

  {
    // 4つの部品：左は よこからの だんめん（ドアが左、うしろが右）、右は その部品の 大きな絵
    const cyc = (id, alt, wall, part, zoom, cap) => {
      const ring = { cooler: [151, 101, 17, 38], comp: [156, 199, 22, 18], cond: [190, 118, 12, 62], cap: [166, 55, 20, 11] }[part], cc = `fr-cycle-${id}`;
      const nm = (k, x, y, s, a, b) => k === part ? tag(x, y, s, a, b, 11.5).replace(`rx="10" fill="${WHITE}"`, 'rx="10" fill="#ffe08a"') : tag(x, y, s, a, b, 11.5);
      add(cc, '320 250', alt, `
        ${room(250, 206, wall, '#c9a67c')}${shadow(136, 214, 66, 5)}
        ${box(84, 34, 96, 178)}<path d="M84 41q0 -7 7 -7h2v178h-2q-7 0 -7 -7z" fill="#f4f5f0"/><path d="M80 122v34" stroke="#87969c" stroke-width="4" stroke-linecap="round"/>${cav(98, 45, 68, 128)}${shelf(98, 84, 40)}${shelf(98, 122, 40)}${milk(102, 83)}${butter(118, 83, 16)}${veg(107, 121)}
        <path d="M134 182h46v30h-46z" fill="#6b5a4c"/>
        ${ln('M166 202H190V182H196V172H184V162H196V152H184V142H196V132H184V122H196V112H184V102H196V92H184V82', HOT, 4)}${ln('M184 82H196V72H184V55H178', WARM, 4)}${ln('M178 55l-3 -4l-4 8l-4 -8l-4 8l-4 -8l-3 4H151V66', COLD, 1.8)}${ln('M178 55l-3 -4l-4 8l-4 -8', WARM, 1.8)}
        ${cooler(142, 70, 18, 60)}${ln('M151 133V190', COOL, 4)}${comp(156, 199)}
        ${tri(177, 202, 90)}${tri(151, 156, 180)}
        <ellipse cx="${ring[0]}" cy="${ring[1]}" rx="${ring[2]}" ry="${ring[3]}" fill="#ffe08a" opacity=".16"/><ellipse cx="${ring[0]}" cy="${ring[1]}" rx="${ring[2]}" ry="${ring[3]}" fill="none" stroke="#e5a91f" stroke-width="3"/>
        ${lb(`<path d="M${ring[0] + ring[2]} ${ring[1]}L212 ${part === 'comp' ? 156 : 118}" stroke="#e5a91f" stroke-width="3" fill="none"/>`)}
        <circle cx="260" cy="124" r="55" fill="#e5a91f"/><clipPath id="${cc}-c"><circle r="52"/></clipPath><g transform="translate(260 124)"><g clip-path="url(#${cc}-c)">${zoom}</g></g>
        ${nm('cap', 136, 18, 'ほそい くだ', 164, 55)}${nm('cond', 262, 40, 'ほうねつパイプ', 196, 88)}${nm('cooler', 46, 100, 'れいきゃくき', 145, 108)}${nm('comp', 50, 230, 'あっしゅくき', 150, 203)}
        ${t(42, 62, 'そと（へや）', 11.5)}${t(118, 154, 'なか', 13)}${tag(...cap)}`);
    };
    const dots = (l, c, r = 3) => l.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
    cyc('cooler', 'れいきゃくき：れいぞうこの なかに あり、えきたいの れいばいが きたいに なる とき、まわりを ひやす', '#e3ebe2', 'cooler',
      `<path d="M-60 -60H60V60H-60Z" fill="#dff0f5"/><path d="${[-36, -24, -12, 0, 12, 24].map(x => `M${x} -40V40`).join('')}" stroke="#b4c4ca" stroke-width="4"/>${ln('M-60 -18H22Q38 -18 38 0T22 18H-60', '#8fa9b5', 20)}${ln('M-60 -18H22Q38 -18 38 0T22 18H-60', '#cfeaf5', 15)}${ln('M-60 -16H-4', COLD, 11)}${dots([[4, -14], [12, -21], [20, -15], [30, -8]], COLD, 3.4)}${dots([[-20, -18], [-34, -13], [-8, -14]], WHITE, 2.4)}${dots([[36, 6], [24, 16], [12, 21], [2, 14], [-10, 20], [-22, 15], [-34, 20], [-44, 15]], COOL, 3)}${ar(-18, -47, -18, -28, HOT, 4)}${ar(8, -47, 8, -28, HOT, 4)}${ar(-18, 47, -18, 29, HOT, 4)}${ar(8, 47, 8, 29, HOT, 4)}`,
      [236, 230, 'まわりを ひやす']);
    cyc('compressor', 'あっしゅくき：きたいの れいばいを ぎゅっと おしちぢめて あつく する。れいぞうこの したの うしろに ある ことが おおい', '#e9e2d3', 'comp',
      `<path d="M-60 -60H60V60H-60Z" fill="#cfd8da"/>${ln('M-60 -34H20V-22', '#7d8d96', 13)}${ln('M-60 -34H20V-20', COOL, 8)}<path d="M-40 -22H34V26H-40Z" fill="${DARK}"/><path d="M-40 -15H27V19H-40Z" fill="#cbe3ec"/><path d="M4 -15H27V19H4Z" fill="#f0a083"/><path d="M27 6H60V16H27Z" fill="${DARK}"/>${ln('M24 11H60', HOT, 6)}<path d="M-10 -15H4V19H-10Z" fill="#8d9ca4"/><path d="M-10 -15H-5V19H-10Z" fill="#dfe6e8"/><path d="M-52 -2H-10V6H-52Z" fill="#aebbc0"/>${dots([[9, -9], [16, -10], [23, -6], [10, -1], [18, 0], [23, 5], [9, 7], [16, 10], [10, 14], [22, 13]], HOT, 2.5)}${dots([[-44, -34], [-26, -34], [-6, -34], [12, -33]], WHITE, 2.4)}${ar(-34, 38, 4, 38, '#c97f3e', 5)}`,
      [230, 230, 'おしちぢめて あつく する', null, null, 11.5]);
    cyc('condenser', 'ほうねつパイプ：あつく なった れいばいの ねつを、まわりの くうきへ だす。よこや うしろ、したに ある', '#f1e2cf', 'cond',
      `<path d="M-60 -60H60V60H-60Z" fill="#fbe6d2"/><path d="M-60 -60H-24V60H-60Z" fill="#c3ccd0"/><path d="M-28 -60h4V60h-4z" fill="#8d9ca4"/>${ln('M-14 60V38H16V20H-14V2H16V-16H-14V-34H16V-60', '#a93b27', 9)}${ln('M-14 60V38H16V20H-14V2H16V-16H-14V-34H16V-60', '#e4694f', 5.5)}${[-25, 11, 29].map(y => wave(26, y, HOT, 3.5)).join('')}${wave(26, -7, HOT, 3.5)}${tri(-14, 11, 0)}${tri(16, -7, 0)}${tri(16, 29, 0)}`,
      [232, 230, 'よこや うしろ、したに ある', null, null, 11.5]);
    cyc('capillary', 'ほそい くだ：ここを とおった えきたいの れいばいは、また れいきゃくきへ もどって、おなじ ことを くりかえす', '#dfe6ea', 'cap',
      `<path d="M-60 -60H60V60H-60Z" fill="#f0e9d8"/><path d="M-60 -60H-14V60H-60Z" fill="#dff0f5"/><path d="M60 -17H34Q28 -17 26 -6H-20Q-24 -19 -30 -19H-60V19H-30Q-24 19 -20 6H26Q28 17 34 17H60Z" fill="#a87b4f"/><path d="M60 -12H36Q31 -12 29 -2H-22Q-26 -14 -32 -14H-60V14H-32Q-26 14 -22 2H29Q31 12 36 12H60Z" fill="${COLD}"/><path d="M60 -12H36Q31 -12 29 -2H4V2H29Q31 12 36 12H60Z" fill="${WARM}"/>${dots([[-34, -6], [-42, 5], [-32, 7], [-46, -7], [-50, 9]], WHITE, 2.4)}${ar(44, -34, -36, -34, '#c97f3e', 5)}${snow(-36, 34, 6)}`,
      [230, 230, 'また れいきゃくきへ もどる', null, null, 11.5]);
  }

  {
    const L = ['おいた ばかり', 'そとが あつい', 'たくさん いれた', 'ドアを よく あける'];
    add('fr-side-hot', '320 246', 'れいぞうこの よこの めんには ほうねつパイプが あり、まわりが 30どの とき、50ど いじょうに なる ことも ある。ドアを よく あけると ほうねつが ふえる', `
      ${room(246, 200, '#f3e2cd', '#c9a67c')}${shadow(180, 226, 58, 7)}<path d="M214 44Q244 66 238 130T214 220Z" fill="#f0a98c" opacity=".5"/>
      <path d="M136 46L158 38V230L136 218Z" fill="#f8f8f3"/><path d="M136 132L158 136" stroke="#aab2b0" stroke-width="2"/><path d="M141 94v24M141 146v22" stroke="#87969c" stroke-width="3.500" stroke-linecap="round"/><path d="M158 38L216 46V218L158 230Z" fill="#dcdfd9"/><path d="M136 46L158 38L216 46L196 51Z" fill="${WHITE}"/><path d="M158 48L216 54V218L158 230Z" fill="#edc0a8"/>
      ${ln('M166 220V62H176V212H186V64H196V208H206V66', '#b8452e', 5.5)}${ln('M166 220V62H176V212H186V64H196V208H206V66', '#ea7358', 3)}
      ${[92, 128].map(y => wave(222, y)).join('')}${wave(222, 188)}
      ${card(6, 48, 122, 128)}${t(67, 66, 'ほうねつが', 12.5, '', 'middle', 700)}${t(67, 82, 'ふえる とき', 12.5, '', 'middle', 700)}
      ${L.map((s, i) => `<circle cx="16" cy="${101 + i * 20}" r="3.500" fill="${HOT}"/>${t(24, 105 + i * 20, s, 11.5, '', 'start')}`).join('')}
      ${thermo(280, 124, 74, .72)}${t(276, 152, '50ど いじょう', 13, '#b23f2a', 'middle', 700)}${t(276, 168, 'に なる ことも', 11.5)}${t(276, 218, 'まわりが', 11.5)}${t(276, 234, '30どの とき', 11.5)}
      ${tag(178, 20, 'よこの めんの なかに ほうねつパイプ', 186, 80, 11.5)}`);
  }

  add('fr-heat-balance', '320 236', 'そとへ だす ねつは、なかから はこんだ ねつに、モーターを うごかす でんきの ぶんを たした もの。だから なかから とった ねつより おおい', `
    ${room(236, 188, '#eee3cf', '#cda679')}
    ${shadow(54, 189, 48, 5)}<path d="M14 110h80v78H14z" fill="#e58d6c"/><path d="M14 110h80v7H14z" fill="#f3b598"/><path d="M86 110h8v78h-8z" fill="#c9714f"/>
    ${shadow(156, 189, 38, 5)}<path d="M122 156h68v32h-68z" fill="#e5b844"/><path d="M122 156h68v6h-68z" fill="#f4d684"/><path d="M182 156h8v32h-8z" fill="#c79a2c"/>
    ${shadow(264, 189, 50, 5)}<path d="M222 110h80v78h-80z" fill="#d2553c"/><path d="M294 110h8v78h-8z" fill="#a93b27"/><path d="M222 78h80v32h-80z" fill="#de7a4f"/><path d="M222 78h80v6h-80z" fill="#f0a682"/><path d="M294 78h8v32h-8z" fill="#b8552f"/><path d="M222 110h80" stroke="${WHITE}" stroke-width="2" stroke-dasharray="5 4"/>
    <g transform="translate(38 46)"><rect width="34" height="60" rx="4" fill="${STEEL}"/>${cav(4, 5, 26, 32)}${cav(4, 41, 26, 14, '#b7d6e6')}${snow(17, 24, 6)}</g>
    ${comp(156, 134, 1.4)}<path d="M160 88l-9 14h7l-4 13l12 -16h-7l5 -11z" fill="#e5a91f"/>
    ${[242, 262, 282].map(x => wup(x, 70, HOT, 3.5)).join('')}
    <path d="M108 136v16M100 144h16" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/><path d="M198 140h16M198 148h16" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/>
    ${t(52, 148, 'なかの', 13, '#fff', 'middle', 700)}${t(52, 166, 'ねつ', 13, '#fff', 'middle', 700)}${t(152, 180, 'でんき', 13, '', 'middle', 700)}${t(259, 142, 'そとへ', 14, '#fff', 'middle', 700)}${t(259, 161, 'だす ねつ', 14, '#fff', 'middle', 700)}
    ${tag(60, 212, 'なかから はこんだ', null, null, 11.5)}${tag(171, 212, 'モーターの ぶん', null, null, 11.5)}${tag(270, 212, 'ぜんぶ へやへ', null, null, 11.5)}`);

  add('fr-door-open-room', '320 236', 'ドアを あけっぱなしに すると、つめたい くうきが でても、うしろや よこから でる ねつの ほうが おおいので、へやの おんどは あがる', `
    ${room(236, 190, '#f5dcc2', '#c9a67c')}<path d="M66 40Q0 60 6 120T66 208Z" fill="#ee9474" opacity=".45"/>
    ${shadow(122, 212, 60, 6)}${box(72, 42, 92, 168)}${cav(86, 54, 78, 88)}${shelf(86, 96, 66)}${milk(108, 95)}${butter(126, 95)}${veg(100, 140)}${cooler(88, 64, 12, 26)}
    <path d="M154 148h10v58h-10z" fill="#f4f5f0"/><path d="M168 158v20" stroke="#87969c" stroke-width="4" stroke-linecap="round"/>${cav(100, 152, 52, 36, '#b7d6e6')}${ice(112, 186)}${ice(128, 186)}
    <path d="M164 42l44 -8v9l-44 9z" fill="#f4f5f0"/><path d="M164 52l44 -9v106l-44 -7z" fill="#e4e8e3"/><path d="M170 60l32 -6v84l-32 -5z" fill="#cfe3ea"/><path d="M170 96l32 -1v6l-32 0z" fill="#a3c5d2"/>
    ${ln('M88 200H66V184H58V172H68V160H58V148H68V136H58V124H68V112H58V100H68V88H58V76H68V62H72', HOT, 4)}${comp(90, 196, .9)}
    ${[72, 108, 144, 180].map(y => ar(50, y, 12, y - 6, HOT, 6)).join('')}
    ${ar(156, 118, 196, 158, COOL, 4)}${ar(140, 126, 176, 168, COOL, 4)}
    ${thermo(222, 150, 66, .78)}${ar(240, 150, 240, 94, HOT, 5)}
    ${shadow(284, 216, 24, 4)}${person(284, 216, 2.2, { top: '#8dbb6f', bottom: '#5a5f70', mouth: 'M-1.600 -26.400Q0 -28 1.600 -26.400' })}${drop(262, 130, 3.5)}${drop(308, 136, 3.5)}
    ${tag(82, 20, 'うしろや よこから ねつ', 40, 72, 11.5)}${tag(244, 20, 'へやの おんどは あがる', null, null, 11.5)}`);

  {
    const stuff = (x, y) => `<path d="M${x} ${y}h16v-12h-16z" fill="#c9634e"/><path d="M${x + 20} ${y}h10v-18h-10z" fill="#6a98bd"/><path d="M${x + 34} ${y}h20v-9h-20z" fill="#e5b844"/>`;
    add('fr-gap', '320 240', 'かべや たなに くっつけて おくと、れいぞうこから でた ねつが こもる。うえと よこに すきまを あけると、ねつが にげる', `
      ${room(240, 204, '#eadfcb', '#c39a6c')}<path d="M158 0h4v240h-4z" fill="${WHITE}"/>
      ${stuff(52, 64)}<path d="M20 64h118v12H20z" fill="#a87b4f"/><path d="M20 64h118v4H20z" fill="#cda06e"/><path d="M12 64h18v142H12zM128 64h18v142h-18z" fill="#c9b48e"/><path d="M27 76h3v130h-3zM128 76h3v130h-3z" fill="#a98f63"/>
      <path d="M30 76h98v130H30z" fill="${HOT}"/>${front(33, 79, 92, 127)}<rect x="33" y="79" width="92" height="127" rx="6" fill="${HOT}" opacity=".3"/>${wup(62, 100)}${wup(79, 98)}${wup(96, 100)}
      ${stuff(214, 52)}<path d="M182 52h118v10H182z" fill="#a87b4f"/><path d="M182 52h118v4H182z" fill="#cda06e"/><path d="M174 52h10v154h-10zM298 52h10v154h-10z" fill="#c9b48e"/>
      ${shadow(241, 208, 42, 5)}${front(204, 92, 74, 116)}
      ${ar(194, 180, 194, 84, HOT, 5)}${ar(288, 180, 288, 84, HOT, 5)}${[224, 241, 258].map(x => wup(x, 87)).join('')}
      ${tag(79, 22, 'くっつけて おく')}${tag(241, 22, 'すきまを あける')}${tag(79, 224, 'ねつが こもる')}${tag(241, 224, 'ねつが にげる')}`);

    add('fr-gap-kwh', '320 236', 'うえと りょうがわが かべに くっついて いる おきかたを、かたがわだけに すると、1ねんで 45.08キロワットじ でんきが へる', `
      ${room(236, 182, '#d5e3df', '#c9a67c')}
      <path d="M8 50h132v134H8z" fill="#b99b76"/><path d="M8 50h132v5H8z" fill="#d8bd97"/><path d="M34 74h80v110H34z" fill="#8a6f4c"/>${front(34, 74, 80, 110)}
      <path d="M184 50h26v134h-26z" fill="#b99b76"/><path d="M184 50h26v5h-26z" fill="#d8bd97"/><path d="M206 55h4v129h-4z" fill="#9c7f5a"/>${shadow(252, 186, 46, 4)}${front(210, 74, 80, 110)}
      ${[230, 250, 270].map(x => wup(x, 68, WARM)).join('')}${wave(295, 110, WARM)}${wave(295, 144, WARM)}
      ${ar(146, 122, 178, 122, '#c97f3e', 7)}
      <g class="lb"><rect x="36" y="10" width="248" height="28" rx="14" fill="#ffe08a"/><path d="M54 14l-7 11h6l-3 9l10 -12h-6l4 -8z" fill="#c97f3e"/>${T(168, 29, '1ねんで 45.08キロワットじ へる', 14, '', 'middle', 700)}</g>
      ${t(76, 206, 'うえと りょうがわが', 12)}${t(76, 223, 'かべに くっつく', 12)}${t(246, 206, 'かたがわだけ', 12)}${t(246, 223, 'かべに くっつく', 12)}`);
  }

  add('fr-rooms-temp', '320 246', 'パナソニックの れいぞうこでは、れいとうしつは やく マイナス18ど、れいぞうしつは やく 3〜6ど。れいきゃくきから でる れいきは やく マイナス20ど いか', `
    ${room(246, 206, '#e4dccb', '#c39a6c')}${shadow(82, 230, 74, 6)}${box(12, 14, 140, 216)}${cav(24, 26, 116, 106, '#e6f3f7')}${cav(24, 142, 116, 76, '#8fbcd6')}
    ${shelf(24, 64, 116)}${shelf(24, 100, 116)}${milk(32, 63)}${milk(48, 63)}${butter(68, 63, 26)}<path d="M104 63h26v-18h-26z" fill="#c9634e"/>${veg(38, 99)}<path d="M72 99h44v-8h-44z" fill="${WHITE}"/><path d="M76 91q18 -16 36 0z" fill="#e09d62"/><path d="M34 130h96l-4 -20h-88z" fill="#c4dfe9"/><path d="M46 122q10 -12 22 0zM84 122q10 -12 22 0z" fill="#8dbb6f"/>
    ${ice(32, 214)}${ice(48, 214)}${ice(40, 202)}<path d="M96 214h36v-24h-36z" fill="#e0a45c"/><path d="M96 190h36v5h-36z" fill="#f0c58c"/>${snow(114, 205, 6, WHITE)}
    ${cooler(56, 150, 48, 18)}${ar(66, 173, 58, 188, WHITE, 3.5)}${ar(80, 173, 80, 190, WHITE, 3.5)}${ar(94, 173, 92, 188, WHITE, 3.5)}
    ${card(178, 26, 136, 88)}${thermo(196, 72, 40, .6, COLD, '#dbe5e8')}${t(260, 52, 'れいぞうしつ', 13)}${t(260, 74, 'やく 3〜6ど', 15, '', 'middle', 700)}${t(247, 100, '（「ちゅう」の とき）', 11.5)}
    ${card(178, 160, 136, 66)}${thermo(196, 206, 42, .3, '#2f6a9a', '#dbe5e8')}${t(260, 186, 'れいとうしつ', 13)}${t(260, 209, 'やく −18ど', 15, '#2f6a9a', 'middle', 700)}
    ${tag(246, 137, 'れいきは −20ど いか', 100, 159, 12)}`);

  {
    add('fr-damper', '320 246', 'れいとうしつの うしろの れいきゃくきで つくった れいきを、ファンで れいとうしつへ おくり、ダクトと ダンパー（ひらいたり しまったり する いた）を とおして れいぞうしつへも おくる', `
      ${room(246, 206, '#dfe6e0', '#c9a67c')}${shadow(110, 230, 100, 6)}${box(12, 12, 190, 218)}<path d="M12 19q0 -7 7 -7h3v218h-3q-7 0 -7 -7z" fill="#f4f5f0"/><path d="M8 60v36M8 146v24" stroke="#87969c" stroke-width="4" stroke-linecap="round"/>
      ${cav(26, 26, 122, 92, '#e6f3f7')}${cav(26, 130, 122, 66, '#8fbcd6')}<path d="M156 26h34v170h-34z" fill="#c6dfe9"/><path d="M146 34h12v16h-12zM146 134h12v16h-12z" fill="#c6dfe9"/>
      ${shelf(26, 72, 100)}${milk(34, 71)}${butter(52, 71)}${veg(36, 116)}<path d="M70 116h36v-7h-36z" fill="${WHITE}"/><path d="M74 109q14 -13 28 0z" fill="#e09d62"/>
      ${ice(34, 193)}${ice(50, 193)}${ice(42, 181)}<path d="M96 193h38v-20h-38z" fill="#e0a45c"/><path d="M96 173h38v5h-38z" fill="#f0c58c"/>
      ${cooler(162, 162, 22, 30)}${fan(173, 143, 10)}<path d="M142 202h48v24h-48z" fill="#6b5a4c"/>${comp(168, 215, .85)}
      ${ar(158, 142, 116, 150, COLD, 5)}${ar(173, 128, 173, 106, COLD, 5)}${ar(173, 82, 173, 54, COLD, 5)}${ar(160, 42, 112, 48, COLD, 5)}
      <path d="M156 95h4M186 95h4" stroke="${INK}" stroke-width="3"/><path d="M160 100L186 88" stroke="#d99a1e" stroke-width="5" stroke-linecap="round"/><circle cx="160" cy="100" r="3" fill="${INK}"/><path d="M190 102a26 26 0 0 0 0 -18" stroke="#c97f3e" stroke-width="2" fill="none"/>
      ${t(74, 94, 'れいぞうしつ', 13)}${t(74, 164, 'れいとうしつ', 13)}
      ${tag(258, 40, 'ダクト', 182, 62)}${tag(258, 88, 'ダンパー', 182, 90)}${t(258, 112, 'ひらく・しまる', 12)}${tag(258, 142, 'ファン', 179, 143)}${tag(258, 178, 'れいきゃくき', 180, 178)}`);

    add('fr-two-coolers', '320 250', 'れいきゃくきを れいぞうようと れいとうようの 2つに わけ、それぞれに ファンを つけた れいぞうこも ある。ちいさい れいぞうこは、なかの うえの ほうの れいきゃくきで じかに ひやす', `
      ${bg(250, '#e8dfd0')}<path d="M162 0H320V250H162Z" fill="#d6e2e4"/><path d="M0 206H162V250H0Z" fill="#c9a67c"/><path d="M162 206H320V250H162Z" fill="#b99b76"/><path d="M0 203H320V207H0Z" fill="${WHITE}"/>
      ${shadow(82, 218, 66, 5)}${box(22, 42, 118, 176)}${cav(34, 54, 94, 80, '#e6f3f7')}${cav(34, 144, 94, 60, '#8fbcd6')}${shelf(34, 96, 66)}${milk(40, 95)}${veg(46, 132)}${ice(40, 201)}${ice(56, 201)}
      ${cooler(106, 90, 16, 36)}${fan(114, 74, 9)}${cooler(106, 172, 16, 28)}${fan(114, 158, 9)}${ar(102, 75, 62, 82, COLD, 5)}${ar(102, 159, 62, 172, COLD, 5)}
      ${shadow(242, 218, 46, 5)}${box(202, 110, 80, 108)}${cav(212, 120, 60, 86, '#dff0f5')}${cooler(220, 125, 44, 16)}${shelf(212, 182, 60)}${milk(218, 181)}${butter(250, 181, 16)}${ar(234, 146, 234, 172, COLD, 4)}${ar(248, 146, 248, 166, COLD, 4)}<path d="M216 204h52v-12h-52z" fill="#c4dfe9"/>
      ${tag(82, 22, 'れいきゃくきが 2つ')}${tag(241, 22, 'ちいさい れいぞうこ')}${t(241, 60, 'うえの れいきゃくきで', 12)}${t(241, 77, 'じかに ひやす', 12)}${ln('M241 84V126', INK, 1.3)}<circle cx="241" cy="129" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>
      ${tag(82, 234, 'それぞれ ファンで おくる', null, null, 11.5)}${tag(241, 234, '100リットル みまん', null, null, 11.5)}`);
  }

  add('fr-door-moist', '320 240', 'ドアを あけると、そとの しめった くうきが なかに はいる。くうきの なかの みずが ひやされると、つめたい ところに しもが つく', `
    ${room(240, 200, '#f1e0c8', '#c9a67c')}${shadow(222, 220, 88, 6)}
    ${box(136, 28, 168, 190)}<path d="M136 42h146v122H136z" fill="#b7d8e7"/><path d="M136 42h146v6H136z" fill="${WHITE}" opacity=".7"/>${cav(150, 176, 132, 30, '#c9e2ec')}<path d="M136 172h10v46h-3q-7 0 -7 -7z" fill="#f4f5f0"/>
    <path d="M92 20L136 30V42L92 34Z" fill="${WHITE}"/><path d="M92 34L136 42V164L92 184Z" fill="#e2e7e3"/><path d="M99 48L130 53V154L99 167Z" fill="#cfe3ea"/>
    ${shelf(136, 134, 114)}${ice(160, 133)}${ice(176, 133)}<path d="M204 133h34v-18h-34z" fill="#e0a45c"/><path d="M204 115h34v5h-34z" fill="#f0c58c"/><path d="M160 163h42v-14h-42z" fill="#8dbb6f"/><path d="M160 149h42v4h-42z" fill="#b8d99b"/>
    ${cooler(256, 56, 20, 98)}
    ${[62, 76, 90, 104, 118, 132, 146].map((y, i) => `<circle cx="256" cy="${y}" r="${5 + i % 3}" fill="${WHITE}"/><circle cx="277" cy="${y + 4}" r="${4 + (i + 1) % 3}" fill="${WHITE}"/><circle cx="266" cy="${y - 5}" r="3.500" fill="#eef8fc"/>`).join('')}${snow(240, 66, 6, WHITE)}${snow(238, 100, 5, WHITE)}
    ${ar(20, 88, 188, 72, WARM, 6)}${ar(20, 122, 188, 102, WARM, 6)}
    ${[[30, 72], [62, 70], [46, 102], [78, 100], [28, 142], [62, 138], [112, 66], [150, 91], [112, 126]].map(([x, y]) => drop(x, y, 4.5, 0, COLD)).join('')}
    ${tag(46, 22, 'しめった')}${tag(47, 46, 'そとの くうき', null, null, 11.5)}${tag(284, 176, 'しも', 268, 146)}${tag(220, 227, 'つめたい ところに しも')}`);
})();
