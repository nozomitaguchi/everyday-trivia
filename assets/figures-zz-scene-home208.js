// 場面の図：きゅうばんの ざいりょう（scm）と、くっつく わけ（sc）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, cloud, person, add } = window.AHA_SCENE;
  const SK = '#f3cfae', SD = '#dfae88';
  // いろ：[ふつう, あかるい, かげ]
  const PVC = ['#cdeaf2', '#f1fbfd', '#86b9ca'], RED = ['#c9634e', '#dd8470', '#a04635'], PINK = ['#e3aab2', '#f4d3d7', '#c4808b'], GRN = ['#b5d3a4', '#d9ebcd', '#86ab76'], GRAY = ['#9ca7ad', '#c3ccd0', '#76828a'], BLK = ['#4a5055', '#737b81', '#2f3437'];
  // しょうめんの きゅうばん（半径 r）
  const cup = (x, y, r, [c, l, d]) => `<g transform="translate(${x} ${y}) scale(${(r / 42).toFixed(3)})"><circle cx="5" cy="6" r="42" fill="#2a4a58" opacity=".2"/><circle r="42" fill="${c}"/><path d="M30 -29A42 42 0 1 1 -34 25A46 46 0 0 0 30 -29Z" fill="${d}" opacity=".7"/><circle r="27" fill="${l}" opacity=".55"/><circle cx="1.500" cy="2" r="13" fill="${d}"/><circle r="12" fill="${l}"/><circle r="5" fill="${d}" opacity=".7"/><path d="M-33 -8A34 34 0 0 1 -9 -33" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/></g>`;
  // よこから みた きりくち。x=0 が めん、右へ ふくらむ。h=たかさの半分 d=ふかさ i=なかの ふかさ
  const dome = (h, d) => `M0 ${-h}C${(d * 0.35).toFixed(1)} ${-h} ${d} ${(-h * 0.62).toFixed(1)} ${d} 0S${(d * 0.35).toFixed(1)} ${h} 0 ${h}Z`;
  const side = (h, d, i, [c, l, k], air = '#eef7fa') => `<path d="M${d - 3} -8H${d + 14}V8H${d - 3}Z" fill="${k}"/><rect x="${d + 11}" y="-12" width="8" height="24" rx="3.500" fill="${c}"/><rect x="${d + 11}" y="3" width="8" height="9" rx="3.500" fill="${k}"/><path d="${dome(h, d)}" fill="${c}"/><path d="M0 ${h}C${(d * 0.35).toFixed(1)} ${h} ${d} ${(h * 0.62).toFixed(1)} ${d} 0C${(d * 0.9).toFixed(1)} ${(h * 0.5).toFixed(1)} ${(d * 0.3).toFixed(1)} ${(h * 0.84).toFixed(1)} 0 ${(h * 0.84).toFixed(1)}Z" fill="${k}"/><path d="${dome(h - 8, i)}" fill="${air}"/>`;
  // くうきの つぶ
  const air = (pts, c = '#4f8fbd', w = 5.4) => `<path d="${pts.map(([x, y]) => `M${x} ${y}h.1`).join('')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  // げんし：たんそ＝こい はいいろ、すいそ＝しろ、えんそ＝みどり
  const C = '#565c62', H = '#fffdf8', CL = '#6fae62';
  const at = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x - r * 0.3}" cy="${(y - r * 0.35).toFixed(1)}" r="${(r * 0.3).toFixed(1)}" fill="#fff" opacity=".55"/>`;
  const mol = (x, y, s, kind) => {
    const g = b => `<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`;
    if (kind === 'cl2') return g(at(-5.5, 0, 7.5, CL) + at(5.5, 0, 7.5, CL));
    const cl = kind !== 'eth', c2 = kind === 'edc';
    const single = c2 ? '' : '<path d="M-5 -2H5M-5 2H5" stroke="#3f4449" stroke-width="1.800"/>';
    return g(`<path d="M-6 0L-13 -9M-6 0L-13 9M6 0L13 -9M6 0L13 9" stroke="#8d969c" stroke-width="2.400"/>${c2 ? '<path d="M-5 0H5" stroke="#3f4449" stroke-width="2.400"/>' : single}${at(-13, -9, c2 ? 6.5 : 4, c2 ? CL : H)}${at(-13, 9, 4, H)}${at(13, -9, 4, H)}${at(13, 9, cl ? 6.5 : 4, cl ? CL : H)}${c2 ? at(-3, -9, 4, H) + at(3, 9, 4, H) : ''}${at(-6.500, 0, 5.500, C)}${at(6.500, 0, 5.500, C)}`);
  };
  // えんビの くさり：ぎざぎざの たんそに、1つおきに えんそ
  const chain = (x, y, n, w = 11, cl = true) => { const p = [...Array(n)].map((_, i) => [x + i * w, y + (i % 2 ? 6 : 0)]); return `<path d="M${p.map(q => q.join(' ')).join('L')}" stroke="${C}" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>${air(p, C, 7)}${cl ? air(p.filter((_, i) => i % 2 === 0).map(([a, b]) => [a, b - 6]), CL, 8) : ''}`; };
  const ok = (x, y) => `<circle cx="${x}" cy="${y}" r="10" fill="#2e8a63"/><circle cx="${x}" cy="${y}" r="4.500" fill="none" stroke="#fff" stroke-width="2.400"/>`;
  const ng = (x, y) => `<circle cx="${x}" cy="${y}" r="10" fill="#c9634e"/><path d="M${x - 4} ${y - 4}l8 8M${x + 4} ${y - 4}l-8 8" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/>`;
  const flame = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0C-12 -1 -12 -13 -6 -19Q-5 -14 -2 -14Q-3 -24 4 -30Q4 -21 9 -15Q13 -2 0 0Z" fill="#e5803e"/><path d="M0 0C-6 -1 -6 -8 -1 -13Q0 -9 4 -9Q7 -1 0 0Z" fill="#f7dc7c"/></g>`;
  const tiles = (h, c, l, s = 46, y0 = 0) => { let d = ''; for (let y = y0; y < h; y += s) d += `M0 ${y}H320`; for (let x = 24; x < 320; x += s) d += `M${x} 0V${h}`; return `<rect width="320" height="${h}" fill="${c}"/><path d="${d}" stroke="${l}" stroke-width="2.600"/>`; };
  const steel = (x, y, w, h, r = 5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#a9b7bf"/><rect x="${x}" y="${y}" width="${w * 0.24}" height="${h}" rx="${r}" fill="#cfdade"/><rect x="${x + w * 0.78}" y="${y}" width="${w * 0.22}" height="${h}" rx="${r}" fill="#84959f"/>`;
  const cap = (x, y, s, z = 12.5) => T(x, y, s, z, '', 'middle', 700);

  // ---------- ふくろの うら ----------
  {
    const bag = (x, y, k, a, b) => `<rect x="${x + 3}" y="${y + 4}" width="150" height="94" rx="5" fill="#5a4334" opacity=".2"/><rect x="${x}" y="${y}" width="150" height="94" rx="5" fill="#e4eef0"/><path d="M${x} ${y + 18}H${x + 150}V${y + 5}q0 -5 -5 -5H${x + 5}q-5 0 -5 5Z" fill="${k[2]}"/><circle cx="${x + 75}" cy="${y + 9}" r="4.500" fill="#8a6449"/><path d="M${x + 75} ${y + 10}V${y - 3}" stroke="#d3dadd" stroke-width="3" stroke-linecap="round"/><rect x="${x + 43}" y="${y + 25}" width="103" height="62" rx="3" fill="${WHITE}"/><path d="M${x + 50} ${y + 45}H${x + 139}" stroke="#d6cbb8" stroke-width="1.500"/>${cup(x + 22, y + 54, 17, k)}${T(x + 94, y + 40, 'ざいしつ', 12, '#8c4030', 'middle', 700)}${T(x + 94, y + 61, a, 12)}${T(x + 94, y + 78, b, 11.5)}`;
    add('scm-labels', '320 218', 'きゅうばんフックの ふくろの うらの「ざいしつ」の らん。えんかビニル じゅし、ごうせいゴム（エヌビーアール）、エラストマー じゅし、スチレンけいの エラストマー などと かいて ある', `
      ${bg(218, '#c39a72')}<path d="M0 3H320M0 110H320M0 215H320" stroke="#a98059" stroke-width="4"/>
      ${bag(6, 11, PVC, 'えんかビニル', 'じゅし')}${bag(164, 11, RED, 'ごうせいゴム', '（エヌビーアール）')}${bag(6, 117, PINK, 'エラストマー', 'じゅし')}${bag(164, 117, GRN, 'スチレンけい', 'エラストマー')}`);
  }

  // ---------- やわらかい・かたい ----------
  {
    const bump = 'q6 -11 13 0t13 0 13 0 13 0 13 0 13 0 13 0 13 0 13 0 13 0 13 0 13 0 13 0';
    const wall = x => `<path d="M${x - 14} 136${bump}h30V200H${x - 14}Z" fill="#c2a67f"/><path d="M${x - 14} 146${bump}h30V200H${x - 14}Z" fill="#ad8f68"/>`;
    add('scm-soft', '320 200', 'やわらかい きゅうばんは めんの でこぼこに あわせて かたちが かわり、すきまを ふさぐ。かたい ざいりょうだと かたちが かわらず、すきまが のこる', `
      <rect width="160" height="200" fill="#dceadf"/><rect x="160" width="160" height="200" fill="#efdccb"/>
      <clipPath id="scm-soft-a"><rect width="160" height="200"/></clipPath><clipPath id="scm-soft-b"><rect x="160" width="160" height="200"/></clipPath>
      <path d="M71 62h18v18h-18z" fill="${PINK[2]}"/><rect x="66" y="55" width="28" height="10" rx="4" fill="${PINK[0]}"/>
      <path d="M16 146C18 100 46 76 80 76S142 100 144 146Z" fill="${PINK[0]}"/><path d="M144 146C142 100 114 76 80 76Q122 92 124 146Z" fill="${PINK[2]}"/><path d="M42 146Q44 100 80 98Q116 100 118 146Z" fill="#eef4ee"/><path d="M28 116Q38 92 58 85" stroke="${PINK[1]}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <g clip-path="url(#scm-soft-a)">${wall(10)}</g>
      <path d="M231 48h18v18h-18z" fill="${GRAY[2]}"/><rect x="226" y="41" width="28" height="10" rx="4" fill="${GRAY[0]}"/>
      <path d="M176 129C178 86 206 62 240 62S302 86 304 129Z" fill="${GRAY[0]}"/><path d="M304 129C302 86 274 62 240 62Q282 78 284 129Z" fill="${GRAY[2]}"/><path d="M202 129Q204 86 240 84Q276 86 278 129Z" fill="#f7ece1"/><path d="M188 102Q198 78 218 71" stroke="${GRAY[1]}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <g clip-path="url(#scm-soft-b)">${wall(170)}</g>
      ${tag(80, 21, 'やわらかい', null, null, 13)}${tag(240, 21, 'かたい', null, null, 13)}${ok(22, 50)}${ng(182, 50)}
      ${tag(80, 178, 'ぴったり', 29, 138, 12.5)}${tag(240, 178, 'すきまが のこる', 187.500, 134, 12.5)}`);
  }

  // ---------- えんビと ひえんビ ----------
  {
    const lens = (x, y) => `<circle cx="${x + 2}" cy="${y + 3}" r="43" fill="#2a4a58" opacity=".2"/><circle cx="${x}" cy="${y}" r="43" fill="#e5b844"/><circle cx="${x}" cy="${y}" r="38.500" fill="#fbf3df"/>`;
    const hex = (x, y) => `<path d="M${x} ${y}V${y + 7}" stroke="${C}" stroke-width="3.500"/><path d="M${x} ${y + 7}l8 5v9l-8 5l-8 -5v-9z" fill="#fbf3df" stroke="${C}" stroke-width="3.500" stroke-linejoin="round"/>`;
    add('scm-nonpvc', '320 206', 'ひえんビの きゅうちゃくばん。えんビには えんそが ふくまれるので、もやした ときの ことを かんがえて、えんそを ふくまない スチレンけいの ざいりょうに した', `
      ${tiles(206, '#b9cfc2', '#d2e2d8', 46, 24)}<rect y="172" width="320" height="34" fill="#d9c09a"/><rect y="168" width="320" height="6" fill="#efe0c6"/>
      ${cup(44, 50, 32, PVC)}${cup(208, 50, 32, GRN)}
      <path d="M56 58L74 86L104 72ZM220 58L238 86L268 72Z" fill="#fbf3df" opacity=".7"/>
      ${lens(100, 106)}${lens(264, 106)}
      ${chain(70, 92, 7, 10)}${chain(70, 124, 7, 10)}
      ${chain(234, 88, 7, 10, false)}${hex(244, 94)}${hex(274, 94)}
      ${arrow(178, 106, 90, 16, '#e09d62', 9)}
      ${tag(108, 22, 'えんそ', 90, 86, 12.5)}
      ${cap(82, 194, 'えんビ（えんそ あり）', 12.5)}${cap(240, 194, 'ひえんビ（えんそ なし）', 12.5)}`);
  }

  // ---------- 1 エチレン ----------
  add('scm-ethylene', '320 206', 'だん1：げんゆから とれる ナフサを ねつで ぶんかいして、エチレンという きたいを とる', `
      ${bg(206, '#d7e8ec')}${cloud(98, 30, 0.8)}<path d="M0 142Q60 126 130 138T320 130V206H0Z" fill="#a9bd98"/><rect y="150" width="320" height="56" fill="#cbb591"/>
      ${shadow(54, 154, 48, 6)}${steel(12, 62, 80, 92, 6)}<ellipse cx="52" cy="63" rx="40" ry="8" fill="#dbe4e7"/><rect x="22" y="88" width="60" height="58" rx="4" fill="#efe6d0"/><path d="M22 96q8 -6 15 0t15 0 15 0 15 0V142q0 4 -4 4H26q-4 0 -4 -4Z" fill="#d9ab4c"/><path d="M22 96q8 -6 15 0t15 0 15 0 15 0v5H22Z" fill="#ecc878"/>
      <path d="M92 126H128" stroke="#84959f" stroke-width="11"/><path d="M92 123H128" stroke="#cfdade" stroke-width="3"/>
      <path d="M140 70V28H158V70Z" fill="#a08474"/><path d="M152 28h6V70h-6z" fill="#86695a"/><rect x="138" y="24" width="22" height="7" rx="2" fill="#b89b8a"/>
      <path d="M122 154V74Q122 64 132 64H188Q198 64 198 74V154Z" fill="#b5694c"/><path d="M184 64H188Q198 64 198 74V154H184Z" fill="#94503a"/><path d="M122 86H198M122 108H198" stroke="#cf8a6e" stroke-width="2"/><path d="M134 148V114Q134 100 160 100T186 114V148Z" fill="#4a2f28"/>
      <path d="M134 114H176Q180 114 180 118T176 122H144" stroke="#e0b070" stroke-width="5" fill="none"/>${flame(146, 148, 0.75)}${flame(160, 148, 0.85)}${flame(174, 148, 0.75)}
      <path d="M198 92H222" stroke="#84959f" stroke-width="11"/><path d="M198 89H222" stroke="#cfdade" stroke-width="3"/>${arrow(238, 92, 90, 10, '#e09d62', 7)}
      ${mol(262, 60, 1, 'eth')}${mol(298, 88, 1, 'eth')}${mol(262, 112, 1, 'eth')}${mol(298, 36, 0.8, 'eth')}
      ${cap(52, 176, 'ナフサ', 13)}${cap(160, 176, 'ねつで ぶんかい', 13)}${cap(276, 176, 'エチレン', 13)}${T(276, 194, '（きたい）', 12)}${T(52, 194, 'げんゆから', 12)}`);

  // ---------- 2 えんそ ----------
  add('scm-chlorine', '320 206', 'だん2：こうぎょうようの しおを でんきで ぶんかいして、えんそを とる', `
      ${room(206, 150, '#e2dccb', '#b7aa92')}<path d="M0 26H320" stroke="#cfc7b2" stroke-width="10"/>
      ${shadow(50, 156, 44, 6)}<path d="M8 156Q24 132 34 112Q44 94 52 96Q62 98 70 118T96 156Z" fill="#fffdf8"/><path d="M52 96Q62 98 70 118T96 156H62Q64 126 52 96Z" fill="#d9e2e6"/>${air([[30, 142], [42, 124], [50, 146], [38, 150]], '#e3eaed', 4)}
      ${arrow(118, 124, 90, 12, '#e09d62', 8)}
      <path d="M152 88V48H172M208 88V48H188" stroke="#8a6449" stroke-width="3" fill="none"/><rect x="164" y="34" width="32" height="26" rx="4" fill="#4f6f8c"/><rect x="164" y="34" width="32" height="6" rx="3" fill="#7396b4"/><path d="M182 38L174 49H180L177 58L187 46H181Z" fill="#f2cf6b"/>
      <rect x="128" y="80" width="104" height="76" rx="6" fill="#eaf4f6" opacity=".9"/><path d="M132 98H228V148Q228 152 224 152H136Q132 152 132 148Z" fill="#a8d0de"/><path d="M132 98H228v5H132Z" fill="#cbe6ee"/>
      <rect x="147" y="78" width="10" height="64" rx="2" fill="#5c666d"/><rect x="203" y="78" width="10" height="64" rx="2" fill="#5c666d"/><path d="M149.500 80V140M205.500 80V140" stroke="#87939b" stroke-width="2"/>
      <path d="M180 80V136" stroke="#eaf4f6" stroke-width="3"/>
      ${air([[140, 134], [164, 126], [142, 118], [165, 112], [139, 106], [162, 140]], CL, 6)}
      <path d="M140 78V66H124V20H250V60" stroke="#8fae88" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M122 66V20H250" stroke="#b7cfb0" stroke-width="2" fill="none"/>${arrow(250, 78, 180, 13, CL, 7)}
      ${mol(270, 90, 1, 'cl2')}${mol(298, 112, 1, 'cl2')}${mol(258, 122, 1, 'cl2')}${mol(292, 68, 1, 'cl2')}${mol(284, 140, 1, 'cl2')}
      ${cap(50, 178, 'しお', 13)}${T(54, 195, '（こうぎょうよう）', 11.5)}${cap(180, 178, 'でんきで ぶんかい', 13)}${cap(280, 178, 'えんそ', 13)}`);

  // ---------- 3 モノマー ----------
  add('scm-vcm', '320 220', 'だん3：エチレンと えんそを しょくばいの はいった はんのうきで あわせて にえんかエチレンに し、すうひゃく ℃の ろで ぶんかいして えんビモノマーに する', `
      ${bg(220, '#dfe5dc')}<path d="M0 34H320" stroke="#c6cfc3" stroke-width="9"/><rect y="152" width="320" height="68" fill="#c3b497"/><rect y="149" width="320" height="4" fill="#ddd0b6"/>
      ${mol(24, 62, 0.95, 'eth')}${mol(24, 118, 0.95, 'cl2')}${arrow(66, 80, 118, 14, '#e09d62', 6)}${arrow(66, 104, 62, 14, '#e09d62', 6)}
      ${shadow(100, 156, 36, 5)}<path d="M80 138V156M120 138V156" stroke="#75858e" stroke-width="6"/><rect x="70" y="50" width="60" height="96" rx="22" fill="#a9b7bf"/><path d="M112 50Q130 54 130 72V124Q130 142 112 146Z" fill="#84959f"/><rect x="78" y="62" width="44" height="72" rx="15" fill="#eef4f2"/>
      <path d="M78 108H122V119Q122 134 107 134H93Q78 134 78 119Z" fill="#dcb98a"/>${air([[85, 113], [93, 119], [102, 113], [111, 120], [117, 112], [99, 127], [88, 126], [109, 128]], '#a8763f', 7)}
      ${mol(92, 78, 0.5, 'eth')}${mol(110, 90, 0.5, 'cl2')}${mol(91, 97, 0.5, 'cl2')}
      ${arrow(144, 92, 90, 11, '#e09d62', 6)}${mol(166, 92, 0.95, 'edc')}${arrow(200, 92, 90, 11, '#e09d62', 6)}
      <path d="M212 58V26H226V58Z" fill="#86695a"/><path d="M202 156V66Q202 54 214 54H248Q260 54 260 66V156Z" fill="#b5694c"/><path d="M248 54Q260 54 260 66V156H248Z" fill="#94503a"/><path d="M211 148V98Q211 84 230 84T249 98V148Z" fill="#4a2f28"/>${flame(222, 148, 0.8)}${flame(238, 148, 0.95)}
      ${tag(231, 71, 'ろ', null, null, 12)}${arrow(276, 92, 90, 11, '#e09d62', 6)}${mol(296, 92, 0.92, 'vcm')}
      ${tag(100, 34, 'まぜる', null, null, 12)}
      ${T(29, 90, 'エチレン', 11.5)}${T(26, 142, 'えんそ', 11.5)}
      ${tag(100, 172, 'しょくばい', 102, 127, 12)}${T(166, 128, 'にえんか', 11.5)}${T(166, 142, 'エチレン', 11.5)}${cap(231, 176, 'すうひゃく ℃', 12)}${T(291, 126, 'えんビ', 11.5)}${T(291, 140, 'モノマー', 11.5)}
      ${T(100, 205, 'あわせて', 13)}${T(231, 205, 'ぶんかい', 13)}`);

  // ---------- 4 つなげる ----------
  add('scm-polymer', '320 226', 'だん4：みずの なかで えんビモノマーを ちいさな しずくに し、すうきあつ・40から60℃で はんのうさせると、たくさん つながって えんビじゅしの つぶ（ちょっけい 0.08から0.2ミリ）に なる', `
      ${bg(226, '#dfe5dc')}<rect y="176" width="320" height="50" fill="#c3b497"/><rect y="173" width="320" height="4" fill="#ddd0b6"/>
      ${shadow(80, 182, 62, 6)}<path d="M40 164V182M120 164V182" stroke="#75858e" stroke-width="8"/><rect x="68" y="14" width="24" height="22" rx="4" fill="#4f6f8c"/><rect x="68" y="14" width="8" height="22" rx="4" fill="#7396b4"/>
      <rect x="20" y="34" width="120" height="138" rx="26" fill="#a9b7bf"/><path d="M114 34Q140 36 140 60V146Q140 170 114 172Z" fill="#84959f"/><rect x="29" y="43" width="102" height="120" rx="19" fill="#eef4f2"/><path d="M29 66H131V144Q131 163 112 163H48Q29 163 29 144Z" fill="#9ecbdd"/><path d="M29 66H131v5H29Z" fill="#c8e5ee"/>
      <path d="M80 36V136" stroke="#5c666d" stroke-width="5"/><path d="M52 128Q66 122 80 134T108 140V130Q94 122 80 134T52 138Z" fill="#6f7b83"/>
      ${air([[42, 84], [60, 92], [98, 86], [118, 94], [44, 110], [64, 114], [96, 110], [120, 118], [40, 136], [66, 150], [92, 152], [116, 146], [62, 78], [112, 78]], '#f3fbfd', 11)}${air([[43, 85], [61, 93], [99, 87], [119, 95], [45, 111], [65, 115], [97, 111], [121, 119], [41, 137], [67, 151], [93, 153], [117, 147], [63, 79], [113, 79]], '#d2b27c', 5)}
      <path d="M104 50A32 9 0 0 1 58 53" stroke="#e09d62" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M52 48L62 48L59 58Z" fill="#e09d62"/>
      ${arrow(168, 104, 90, 14, '#e09d62', 9)}
      <circle cx="248" cy="96" r="58" fill="#b99f76" opacity=".35"/><circle cx="245" cy="92" r="58" fill="#f7f1e2"/><path d="M286 51A58 58 0 1 1 196 124A64 64 0 0 0 286 51Z" fill="#ded2b8"/>
      ${chain(206, 64, 8, 11)}${chain(200, 91, 9, 11)}${chain(206, 118, 8, 11)}
      ${tag(182, 24, 'みず', 124, 74, 12)}${tag(176, 154, 'しずく', 116, 146, 12)}
      ${cap(80, 199, '40〜60℃', 13)}${T(80, 216, 'すうきあつ', 12)}${cap(240, 199, 'つながって つぶに', 13)}${T(240, 216, '0.08〜0.2ミリ', 12.5)}`);

  // ---------- 10の うち 6が しお ----------
  {
    const drum = x => `<path d="M${x} 74V128Q${x} 133 ${x + 13} 133T${x + 26} 128V74Z" fill="#5a4a3b"/><path d="M${x} 74V128Q${x} 131 ${x + 6} 132V74Z" fill="#7d6954"/><path d="M${x + 20} 74V132Q${x + 26} 131 ${x + 26} 128V74Z" fill="#43372c"/><ellipse cx="${x + 13}" cy="74" rx="13" ry="4" fill="#8b7660"/><path d="M${x} 92q13 5 26 0M${x} 111q13 5 26 0" stroke="#8b7660" stroke-width="2" fill="none"/><path d="M${x + 13} 95q6 7 0 11q-6 -4 0 -11z" fill="#e5b844"/>`;
    const sack = x => `<path d="M${x + 1} 79Q${x + 13} 85 ${x + 25} 79Q${x + 28} 106 ${x + 26} 129Q${x + 13} 135 ${x} 129Q${x - 2} 106 ${x + 1} 79Z" fill="#f6f1e6"/><path d="M${x + 20} 81L${x + 25} 79Q${x + 28} 106 ${x + 26} 129L${x + 19} 132Q${x + 23} 104 ${x + 20} 81Z" fill="#d5cdbb"/><path d="M${x + 1} 80L${x + 3} 71Q${x + 13} 76 ${x + 23} 71L${x + 25} 80Q${x + 13} 86 ${x + 1} 80Z" fill="#e6dcc8"/><path d="M${x + 6} 116L${x + 12} 101L${x + 18} 116Z" fill="#8fb7c4"/><path d="M${x + 1} 81Q${x + 13} 87 ${x + 25} 81" stroke="#b0835a" stroke-width="2" fill="none"/>`;
    add('scm-salt60', '320 196', 'えんビは 10の うち 4が せきゆから、6が しおから つくられて いる', `
      ${bg(196, '#a9c6cc')}<path d="M0 22H320M0 48H320" stroke="#bdd5da" stroke-width="3"/><rect y="118" width="320" height="78" fill="#c9ab82"/><rect y="115" width="320" height="4" fill="#e2cba8"/><path d="M0 146H320" stroke="#b99870" stroke-width="2"/>
      ${shadow(66, 133, 62, 5)}${shadow(220, 133, 94, 5)}
      ${[10, 39, 68, 97].map(drum).join('')}${[135, 165, 195, 225, 255, 285].map(sack).join('')}
      <path d="M10 143v6H123v-6M135 143v6H311v-6" stroke="#6f4d36" stroke-width="2.500" fill="none"/>
      ${cup(160, 36, 25, PVC)}${T(218, 41, 'えんビ', 14, '', 'middle', 700)}
      ${T(66, 173, 'せきゆ 4', 16, '', 'middle', 700)}${T(223, 173, 'しお 6', 16, '', 'middle', 700)}`);
  }

  // ---------- かそざいの りょう ----------
  {
    const jar = (x, lo, hi) => `${shadow(x + 27, 160, 32, 4)}<rect x="${x}" y="54" width="54" height="104" rx="5" fill="#eef7f8"/><rect x="${x + 2}" y="56" width="50" height="100" rx="2" fill="#d4e6ec"/>${hi ? `<rect x="${x + 2}" y="${156 - hi}" width="50" height="${hi - lo}" fill="#f0d68c"/>` : ''}<rect x="${x + 2}" y="${156 - lo}" width="50" height="${lo}" fill="#e0ac34"/><path d="M${x + 8} 62V150" stroke="#fff" stroke-width="3.500" stroke-linecap="round" opacity=".7"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<path d="M${x + 52} ${66 + i * 10}h${i % 5 === 4 ? -13 : -7}" stroke="#7d959e" stroke-width="1.500"/>`).join('')}`;
    add('scm-plasticizer', '320 216', 'かそざいの りょう。かたい えんビは いれないか 5％ほど。やわらかい えんビは 30から50％も くわえる', `
      <rect width="160" height="216" fill="#dce3e8"/><rect x="160" width="160" height="216" fill="#e9dfd0"/><rect y="152" width="320" height="64" fill="#c9a27c"/><rect y="149" width="320" height="5" fill="#e2c19c"/>
      ${jar(18, 5)}${jar(176, 30, 50)}
      <path d="M92 156V72H126V156Q109 162 92 156Z" fill="#9ca7ad"/><path d="M92 156V72H101V158Q95 157 92 156Z" fill="#c9d2d6"/><path d="M118 72H126V156Q122 158 118 158Z" fill="#78858d"/><ellipse cx="109" cy="72" rx="17" ry="5.500" fill="#d3dadd"/><ellipse cx="109" cy="72" rx="12" ry="3.600" fill="#5f6b73"/>
      ${cup(275, 124, 32, PVC)}
      ${tag(80, 24, 'かたい えんビ', null, null, 13)}${tag(240, 24, 'やわらかい えんビ', null, null, 13)}
      ${tag(108, 48, 'かたい くだ', 109, 64, 11.5)}${tag(275, 68, 'きゅうばん', 275, 98, 11.5)}
      ${cap(80, 180, 'かそざい 0〜5％ほど', 12.5)}${cap(240, 180, 'かそざい 30〜50％', 12.5)}
      <rect x="84" y="195" width="12" height="12" rx="2" fill="#e0ac34"/><text class="tx" x="102" y="205.500" style="font-size:12px;letter-spacing:0">あぶらの ような えき</text>`);
  }

  // ---------- くさりの あいだ ----------
  {
    const L = (x, y) => `<circle cx="${x + 3}" cy="${y + 4}" r="66" fill="#3a3833" opacity=".18"/><circle cx="${x}" cy="${y}" r="66" fill="#e5b844"/><circle cx="${x}" cy="${y}" r="61" fill="#f8f2e3"/>`;
    const blob = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="8.500" ry="6.500" fill="#e0ac34"/><ellipse cx="${x - 2.500}" cy="${y - 2}" rx="3" ry="2" fill="#f7e3a4"/>`;
    add('scm-chains', '320 220', 'かそざいの つぶが えんビの ながい くさりの あいだに はいりこみ、くさりどうしの ひきあう ちからを よわめ、すきまを ふやして うごきやすく する', `
      <rect width="160" height="220" fill="#b9c8d0"/><rect x="160" width="160" height="220" fill="#d8c3ae"/>
      <path d="M0 172L46 126L70 150L0 220Z" fill="#8b99a1"/><path d="M0 172L46 126L52 132L0 184Z" fill="#c9d2d6"/>${cup(306, 184, 28, PVC)}
      ${L(80, 104)}${L(240, 104)}
      <clipPath id="scm-chains-a"><circle cx="80" cy="104" r="61"/></clipPath><clipPath id="scm-chains-b"><circle cx="240" cy="104" r="61"/></clipPath>
      <g clip-path="url(#scm-chains-a)">${[54, 72, 90, 108, 126, 144, 162].map((y, i) => chain(14 - (i % 2) * 6, y, 14)).join('')}</g>
      <g clip-path="url(#scm-chains-b)">${[[58, -3], [92, 4], [126, -4], [160, 3]].map(([y, a], i) => `<g transform="rotate(${a} 240 ${y})">${chain(174 - (i % 2) * 6, y, 14)}</g>`).join('')}${[[212, 75], [250, 76], [196, 110], [232, 108], [270, 111], [212, 143], [252, 143]].map(p => blob(...p)).join('')}</g>
      <path d="M188 91L180 86V96ZM292 95L300 90V100Z" fill="none"/>
      ${tag(80, 20, 'かそざい なし', null, null, 13)}${tag(240, 20, 'かそざい あり', null, null, 13)}
      ${tag(80, 182, 'えんビの くさり', 78, 151, 12)}${tag(226, 182, 'かそざい', 212, 144, 12)}
      ${cap(80, 210, 'ぎっしり かたい', 13)}${cap(220, 210, 'すきまで うごく', 13)}`);
  }

  // ---------- しゃしゅつせいけい ----------
  add('scm-injection', '320 224', 'しゃしゅつせいけい。えんビの こなに いろいろな くすりを まぜた コンパウンドを とかして、ちゅうしゃきの ように かながたの なかへ おしこんで かたちに する', `
      ${room(224, 158, '#dbe3d9', '#b9ad99')}<path d="M0 20H320" stroke="#c7d2c5" stroke-width="8"/>
      <path d="M12 128H212V158H12Z" fill="#4f7f8c"/><path d="M12 128H212V134H12Z" fill="#74a2ae"/><path d="M12 150H212V158H12Z" fill="#3c6571"/>
      <path d="M44 38H98L82 76H60Z" fill="#e3eaec"/><path d="M50 50H92L81 76H61Z" fill="#f7f3e8"/>${air([[60, 56], [70, 60], [80, 55], [68, 68], [75, 71]], '#9ac0cf', 4)}${air([[66, 54], [76, 65], [63, 63], [84, 60]], '#e0ac34', 4)}<path d="M84 38H98L82 76H74Z" fill="#a9b7bf" opacity=".5"/>
      <rect x="10" y="82" width="22" height="34" rx="4" fill="#4f6f8c"/><rect x="10" y="82" width="22" height="8" rx="4" fill="#7396b4"/>
      <rect x="30" y="76" width="160" height="46" rx="4" fill="#84959f"/><rect x="30" y="76" width="160" height="8" rx="4" fill="#b7c4ca"/><rect x="34" y="87" width="152" height="24" fill="#f3e3b5"/><path d="M110 87H186V111H110Z" fill="#ecc06a"/>
      <path d="M34 95H160L172 99L160 103H34Z" fill="#6f7b83"/><path d="M44 88L54 110M64 88L74 110M84 88L94 110M104 88L114 110M124 88L134 110M144 88L154 110" stroke="#59646b" stroke-width="5"/>
      <path d="M190 84L210 93V105L190 114Z" fill="#6f7b83"/><path d="M186 94H222V104H186Z" fill="#ecc06a"/>
      <path d="M118 72h10v54h-10zM142 72h10v54h-10zM166 72h10v54h-10z" fill="#c9634e" opacity=".85"/>
      <rect x="208" y="52" width="48" height="106" rx="3" fill="#7b8992"/><rect x="258" y="52" width="48" height="106" rx="3" fill="#657279"/><path d="M208 52H256V59H208Z" fill="#a3b0b7"/><path d="M258 52H306V59H258Z" fill="#8b989f"/>
      <path d="M208 94H240V104H208Z" fill="#ecc06a"/>
      <path d="M232 92H242V84C252 82 262 76 270 60V138C262 122 252 116 242 114V106H232Z" fill="#cdeaf2"/><path d="M270 73C264 84 256 91 252 92V106C256 107 264 114 270 125Z" fill="#657279"/><path d="M243 86C254 83 262 77 269 65" stroke="#fff" stroke-width="2.500" fill="none"/>
      ${arrow(204, 99, 90, 30, '#fffdf8', 6)}
      ${tag(152, 38, 'コンパウンド', 84, 54, 12)}${tag(256, 30, 'かながた', 268, 55, 12.5)}${T(112, 147, 'とかして おしこむ', 13, '#fff', 'middle', 700)}
      <g transform="translate(200 190)"><rect x="-6" y="-11" width="76" height="22" rx="4" fill="#eef7f8"/><rect x="26" y="-8" width="42" height="16" fill="#8fc0dc"/><path d="M-34 0H22" stroke="#6f7b83" stroke-width="5"/><rect x="20" y="-9" width="7" height="18" rx="2" fill="#4a5055"/><path d="M-36 -11V11" stroke="#6f7b83" stroke-width="6" stroke-linecap="round"/><path d="M70 -5H80V5H70Z" fill="#8fa3ad"/><path d="M80 0H104" stroke="#8fa3ad" stroke-width="2.500"/>${`<path d="M4 -10v6M14 -10v6" stroke="#8fa3ad" stroke-width="1.500"/>`}</g>
      ${T(82, 195, 'ちゅうしゃきの ように', 12.5)}`);

  // ---------- シリコーンの かた ----------
  add('scm-mold', '320 236', 'シリコーンの きゅうばんの つくりかた。2つに わかれる かたに えきを ながしこみ、50℃・やく 7きあつで 1じかんはん いじょう かためる。めんに ふれる がわの かたは とても なめらかに する', `
      ${bg(236, '#cfdcd8')}<rect y="176" width="320" height="60" fill="#c9a27c"/><rect y="173" width="320" height="4" fill="#e2c19c"/>
      ${shadow(128, 180, 112, 6)}
      <rect x="28" y="36" width="200" height="72" rx="5" fill="#a99bbd"/><path d="M28 41q0 -5 5 -5H223q5 0 5 5v4H28Z" fill="#c9bdd8"/><path d="M212 45H228V108H212Z" fill="#8779a0"/>
      <rect x="28" y="110" width="200" height="66" rx="5" fill="#a9b7bf"/><path d="M212 110H228V176H212Z" fill="#84959f"/>
      <path d="M54 110C58 88 92 78 114 76V58H142V76C164 78 198 88 202 110Z" fill="${PINK[0]}"/><path d="M142 58H132V76C160 80 184 92 188 110H202C198 88 164 78 142 76Z" fill="${PINK[2]}"/><path d="M66 101Q80 88 104 84" stroke="${PINK[1]}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M70 112C78 100 100 93 128 93S178 100 186 112Z" fill="#a9b7bf"/><path d="M54 110H70C78 100 100 93 128 93S178 100 186 110H202" stroke="#fff" stroke-width="3" fill="none"/>
      <path d="M124 58V30L114 16H142L132 30V58Z" fill="${PINK[0]}"/><path d="M118 20H138" stroke="${PINK[1]}" stroke-width="3" stroke-linecap="round"/>
      <path d="M205 118l3 7l7 3l-7 3l-3 7l-3 -7l-7 -3l7 -3zM52 122l2 5l5 2l-5 2l-2 5l-2 -5l-5 -2l5 -2z" fill="#fff"/>
      ${arrow(152, 22, 270, 24, PINK[2], 7)}
      ${tag(62, 60, 'うえの かた', null, null, 12)}${T(249, 26, 'えきを ながしこむ', 12.5)}
      ${tag(118, 156, 'したの かたは つるつるに', 128, 94.500, 12.5)}
      <g transform="translate(248 58)"><rect width="66" height="96" rx="8" fill="#55656d"/><rect x="5" y="5" width="56" height="86" rx="5" fill="#eaf0e6"/></g>${cap(281, 82, '50℃', 14)}${T(281, 105, 'やく', 11.5)}${cap(281, 119, '7きあつ', 13)}<path d="M259 88H303M259 126H303" stroke="#b9c7bf" stroke-width="1.500"/><circle cx="281" cy="138" r="7.500" fill="${WHITE}" stroke="#c9634e" stroke-width="2"/><path d="M281 134V138H284.500" stroke="${INK}" stroke-width="1.500" fill="none"/>
      ${cap(160, 211, '1じかんはん いじょう かためる', 13.5)}`);

  // ---------- ねっとう ----------
  add('scm-hotwater', '320 220', 'えんビの きゅうちゃくばんは、ねっとうに すうびょう つけると かたちが もどる と メーカーは かいて いる。ねっとうを あつかうのは おとなだけ', `
      ${tiles(220, '#ecd9b9', '#f6ead3', 46, 20)}<rect y="160" width="320" height="60" fill="#b98f66"/><rect y="156" width="320" height="6" fill="#dcb88f"/>
      ${shadow(92, 162, 76, 6)}<path d="M24 70H160V140Q160 158 142 158H42Q24 158 24 140Z" fill="#a9b7bf"/><path d="M142 70H160V140Q160 158 142 158H132Q148 156 148 140V70Z" fill="#84959f"/><path d="M32 86H152V138Q152 150 140 150H44Q32 150 32 138Z" fill="#8cc4dc"/><path d="M32 86q10 -5 20 0t20 0 20 0 20 0 20 0 20 0v7H32Z" fill="#c4e4ef"/><rect x="18" y="66" width="148" height="7" rx="3.500" fill="#cfdade"/><path d="M24 88H10V100H24" stroke="#5c666d" stroke-width="6" fill="none" stroke-linejoin="round"/>
      ${air([[46, 140], [58, 128], [130, 140], [140, 120], [122, 104], [44, 108]], '#dff1f7', 6)}
      <path d="M42 60q-8 -10 0 -20t0 -18M62 60q-8 -10 0 -20t0 -18" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>
      <g transform="translate(90 122)"><path d="M-26 -8C-32 -24 -8 -20 2 -26C16 -32 22 -14 28 -6C32 6 18 8 16 18C8 28 -6 18 -16 20C-28 18 -22 2 -26 -8Z" fill="${PVC[0]}"/><path d="M28 -6C32 6 18 8 16 18C8 28 -6 18 -16 20Q4 14 10 4T28 -6Z" fill="${PVC[2]}"/><circle r="8" fill="${PVC[2]}"/><circle cx="-1" cy="-1" r="6.500" fill="${PVC[1]}"/><path d="M-19 -9Q-14 -14 -5 -16" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round"/></g>
      <path d="M150 28L105 102M162 34L112 112" stroke="#6f7b83" stroke-width="5" stroke-linecap="round"/>
      <path d="M204 -4L176 14L190 40L232 16V-4Z" fill="#6a98bd"/><path d="M180 12L194 38L184 44Q168 54 154 44Q142 34 152 20Q158 10 180 12Z" fill="#c9634e"/><path d="M160 20Q148 14 144 24Q144 32 156 34Z" fill="#dd8470"/><path d="M179 12L193 38" stroke="#f3e6d6" stroke-width="5"/>
      ${arrow(204, 116, 90, 18, '#e09d62', 9)}${cup(256, 112, 38, PVC)}
      ${tag(262, 42, 'おとなだけ', 184, 32, 13)}
      ${cap(92, 189, 'ねっとうに すうびょう', 13)}${cap(256, 189, 'かたちが もどる', 13)}`);

  // ---------- こうじょうの ゴム ----------
  {
    const X = t => 150 + t * 0.58;
    const rows = [['ニトリル', 'あぶら・すりへり', 0, 120, RED, '0〜120℃'], ['シリコーン', 'たべもの', -30, 200, ['#ddb06f', '#efd2a2', '#b98b4c'], '−30〜200℃'], ['ウレタン', 'だんボール', 0, 60, ['#8f83bf', '#b3a9d6', '#6d619e'], '0〜60℃'], ['フッソ', 'ねつ・くすり', 0, 250, ['#3f8f6d', '#6fb394', '#2c6e52'], '0〜250℃']];
    const ic = [
      `<path d="M-11 -3H7V12H-11Z" fill="#6f8ea6"/><path d="M2 -3H7V12H2Z" fill="#52708a"/><path d="M-7 -3L-3 -9H1L3 -3Z" fill="#8fa9bd"/><path d="M6 0L14 -8" stroke="#52708a" stroke-width="3"/><path d="M15 -4q4 5 0 7q-4 -2 0 -7z" fill="#e0ac34"/>`,
      `<path d="M-13 -2Q-14 -11 0 -11T13 -2Q12 1 10 1V11H-10V1Q-12 1 -13 -2Z" fill="#c98d50"/><path d="M-10 -2Q-10 -8 0 -8T10 -2Q9 0 7 0V9H-7V0Q-9 0 -10 -2Z" fill="#f7e3bd"/>`,
      `<path d="M-13 -6L0 -2V13L-13 8Z" fill="#d0a16c"/><path d="M0 -2L13 -6V8L0 13Z" fill="#b18351"/><path d="M-13 -6L0 -11L13 -6L0 -2Z" fill="#e6c394"/><path d="M-8 -8L5 -4V0" stroke="#f3e0c0" stroke-width="3" fill="none"/>`,
      `<path d="M-2 -10H6V-3L13 10Q13 13 10 13H-6Q-9 13 -9 10L-2 -3Z" fill="#eef7f8"/><path d="M-5 3H9L13 10Q13 13 10 13H-6Q-9 13 -9 10Z" fill="#8f83bf"/>${flame(-10, 13, 0.6)}`];
    add('scm-rubbers', '320 246', 'こうじょうの きゅうばんの ゴム。ニトリルゴムは 0から120℃で あぶらや すりへりに つよい。シリコーンゴムは マイナス30から200℃で たべもの。ウレタンゴムは 0から60℃で だんボール。フッソゴムは 0から250℃で ねつと くすりに いちばん つよい', `
      ${bg(246, '#dce5e4')}<rect width="126" height="246" fill="#c5d3d3"/>
      ${rows.map((_, i) => `<rect y="${8 + i * 52}" width="320" height="48" fill="#fff" opacity="${i % 2 ? 0.18 : 0.42}"/>`).join('')}
      <path d="M${X(100)} 8V214M${X(200)} 8V214" stroke="#9fb0b3" stroke-width="1.500" stroke-dasharray="3 4"/><path d="M${X(0)} 8V214" stroke="#5c6b70" stroke-width="2"/>
      ${rows.map(([n, u, a, b, k, t], i) => { const y = 32 + i * 52, w = X(b) - X(a), x = X(a), out = w < 80; return `<text class="tx" x="8" y="${y - 4}" style="font-size:13.500px;letter-spacing:0;font-weight:700">${n}</text><text class="tx" x="8" y="${y + 14}" style="font-size:11.500px;letter-spacing:0">${u}</text><g transform="translate(${i ? (i === 1 ? 106 : 112) : 114} ${i ? y : y - 9})">${ic[i]}</g><rect x="${x}" y="${y - 11}" width="${w.toFixed(1)}" height="22" fill="${k[0]}"/><rect x="${x}" y="${y - 11}" width="${w.toFixed(1)}" height="5" fill="${k[1]}"/><rect x="${x}" y="${y + 7}" width="${w.toFixed(1)}" height="4" fill="${k[2]}"/>${out ? `<rect x="${x + w + 4}" y="${y - 9}" width="62" height="18" fill="#ebf0ef"/>` + T(x + w + 7, y + 4.5, t, 12.5, '', 'start') : T(x + w / 2, y + 4.5, t, 12.5, i === 1 ? INK : '#fff', 'middle', 700)}`; }).join('')}
      <rect y="214" width="320" height="32" fill="#8fa3a8"/>${[0, 100, 200].map(t => T(X(t), 235, t + '℃', 12.5)).join('')}${T(60, 235, 'つかえる おんど', 12.5)}`);
  }

  // ---------- せいでんき ----------
  add('scm-conductive', '320 220', 'でんきを とおしやすく した ゴムの きゅうばんは、はんどうたいのような せいでんきを きらう ぶひんを つかむ。せいでんきを にがす', `
      ${room(220, 166, '#d5e0e3', '#9aa9ae')}<path d="M0 18H320" stroke="#c0cfd3" stroke-width="8"/>
      <path d="M232 156V96L200 52" stroke="#d08948" stroke-width="22" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M226 156V98L196 57" stroke="#edb27c" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M206 50H120" stroke="#d08948" stroke-width="20" stroke-linecap="round"/><path d="M202 44H122" stroke="#edb27c" stroke-width="5" stroke-linecap="round"/><circle cx="204" cy="51" r="9" fill="#5c666d"/><circle cx="232" cy="98" r="10" fill="#5c666d"/><rect x="206" y="152" width="52" height="16" rx="4" fill="#5c666d"/>
      ${steel(104, 46, 28, 34, 4)}<path d="M108 78H128V88H108Z" fill="#6f7b83"/>
      <path d="M106 86H130Q134 98 150 108H86Q102 98 106 86Z" fill="${BLK[0]}"/><path d="M122 86H130Q134 98 150 108H130Z" fill="${BLK[2]}"/><path d="M109 90Q106 98 98 104" stroke="${BLK[1]}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <rect x="66" y="108" width="104" height="15" rx="2" fill="#3f7f62"/><rect x="66" y="108" width="104" height="4" rx="2" fill="#6fb394"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${72 + i * 14.500} 123v7h-4v5" stroke="#76868e" stroke-width="4" fill="none"/>`).join('')}
      <path d="M118 108V52H204L238 98V188" stroke="#f7e08a" stroke-width="4" fill="none" stroke-dasharray="7 5" stroke-linejoin="round"/>${arrow(238, 200, 180, 14, '#f2cf6b', 8)}
      ${arrow(118, 65, 0, 12, '#f2cf6b', 6)}
      <path d="M80 98l-6 9h5l-3 8M156 98l6 9h-5l3 8" stroke="#e5b844" stroke-width="2.600" fill="none" stroke-linejoin="round"/>
      ${tag(54, 72, 'でんきを とおす', 98, 101, 11.5)}
      ${tag(118, 152, 'はんどうたい', 124, 117, 12.5)}
      ${tag(284, 126, 'でんきを', null, null, 12)}${tag(290, 148, 'にがす', null, null, 12)}`);

  // ---------- としを とる ゴム ----------
  add('scm-aging', '320 224', 'ゴムは しぜんに としを とって かわって いく。15から25℃で、オゾンや ちょくしゃにっこう・しがいせんを さけて しまい、24かげつ いないに つかう', `
      <rect width="160" height="224" fill="#a8896c"/><rect x="160" width="160" height="224" fill="#f1dfb8"/>
      <rect x="8" y="38" width="146" height="116" rx="4" fill="#7f624a"/><rect x="14" y="44" width="134" height="104" fill="#6a4f3b"/><path d="M14 44H148V54H14Z" fill="#5a4231"/>
      <path d="M22 98H106V146H22Z" fill="#d0a16c"/><path d="M22 98H106L100 88H28Z" fill="#8a6440"/><path d="M96 98H106V146H96Z" fill="#b18351"/>${cup(64, 104, 27, PINK)}<path d="M22 118H106V146H22Z" fill="#dcb384"/><path d="M96 118H106V146H96Z" fill="#b98d5b"/>
      <rect x="120" y="66" width="14" height="72" rx="7" fill="#f4efe2"/><path d="M127 98V124" stroke="#c9634e" stroke-width="4"/><circle cx="127" cy="129" r="6" fill="#c9634e"/><path d="M130 76h3M130 86h3M130 96h3M130 106h3" stroke="#6f7b83" stroke-width="1.300"/>
      <rect x="172" y="38" width="136" height="80" rx="3" fill="#fffdf8"/><rect x="178" y="44" width="124" height="68" fill="#a9d8ea"/><circle cx="280" cy="64" r="20" fill="#f7e08a" opacity=".6"/><circle cx="280" cy="64" r="13" fill="#f2c14e"/><path d="M240 44V112" stroke="#fffdf8" stroke-width="5"/>
      <path d="M264 76L172 154H276L296 82Z" fill="#fff3bd" opacity=".6"/><rect x="160" y="146" width="160" height="10" fill="#d9b98c"/><rect x="160" y="146" width="160" height="3" fill="#f0d8b0"/>
      <g transform="translate(226 112)"><path d="M-33 4C-35 -18 -18 -34 2 -33C22 -35 37 -18 33 2C36 20 18 35 0 32C-20 36 -34 22 -33 4Z" fill="#c4a27f"/><path d="M26 -22C40 -6 36 24 8 32C-12 36 -26 26 -30 16C-8 28 20 14 26 -22Z" fill="#9f7f5e"/><circle r="11" fill="#8d6e50"/><circle cx="-1" cy="-1" r="9" fill="#d8bd9b"/><path d="M-29 -8L-20 -5L-17 -11M12 -28L10 -19L15 -15M27 8L19 11L18 18M-12 29L-10 21L-15 17M-6 -31L-8 -24" stroke="#6b5039" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
      ${tag(80, 20, 'あたらしい', null, null, 13)}${tag(240, 20, 'としを とった', null, null, 13)}
      <rect y="156" width="160" height="68" fill="#d8bd97"/><rect x="160" y="156" width="160" height="68" fill="#e3cda4"/>
      ${cap(80, 178, '15〜25℃で しまう', 13)}${T(80, 197, '24かげつ いないに', 12)}${T(80, 213, 'つかう', 12)}${cap(240, 178, 'ひかり・オゾンを', 13)}${cap(240, 196, 'さける', 13)}`);

  // ---------- みてみよう ----------
  add('scm-look', '320 226', 'みてみよう：きゅうばんフックの ふくろの うらの「ざいしつ」を みて、えんかビニル、ゴム、エラストマーの どれか くらべる。すきとおった きゅうばんと いろの ついた きゅうばんを ならべて みる', `
      ${room(226, 120, '#cfe0d3', '#c99f70')}<path d="M0 124H320M0 170H320" stroke="#b98d5e" stroke-width="2"/><rect x="236" y="14" width="70" height="66" rx="3" fill="${WHITE}"/><rect x="241" y="19" width="60" height="56" fill="#b9dcea"/><path d="M271 19V75" stroke="${WHITE}" stroke-width="4"/>
      <g transform="translate(172 158) scale(2.600)"><path d="M-6 -21L-14 -13L-20 -8" stroke="#c98f37" stroke-width="3.800" stroke-linecap="round" fill="none"/>${person(0, 0, 1, { top: '#e5b844', legs: false, hair: '#5a4334', arm: '<path d="M6 -21.500L10 -13" stroke="#c98f37" stroke-width="3.600" stroke-linecap="round"/>' })}</g>
      <path d="M130 130H320V226H130Z" fill="#c99f70"/><path d="M130 124H320V131H130Z" fill="#dcb88f"/><rect y="124" width="140" height="102" fill="#c99f70"/><rect y="124" width="140" height="7" fill="#dcb88f"/>
      <g transform="rotate(-4 66 120)"><rect x="17" y="35" width="104" height="164" rx="5" fill="#5a4334" opacity=".2"/><rect x="13" y="31" width="104" height="164" rx="5" fill="#e4eef0"/><path d="M13 56V36q0 -5 5 -5H112q5 0 5 5V56Z" fill="#6a98bd"/><circle cx="65" cy="43" r="5" fill="#cfe0d3"/><rect x="21" y="64" width="88" height="123" rx="3" fill="${WHITE}"/><path d="M29 90H101" stroke="#d6cbb8" stroke-width="1.500"/>${T(65, 83, 'ざいしつ', 14, '#8c4030', 'middle', 700)}${T(65, 110, 'えんかビニル', 12.5)}<path d="M31 128H99M31 142H90M31 170H76" stroke="#c9c2b2" stroke-width="4" stroke-linecap="round"/></g>
      <path d="M99 131L124 156" stroke="#8a6449" stroke-width="9" stroke-linecap="round"/><circle cx="64" cy="97" r="47" fill="none" stroke="#4f6f8c" stroke-width="6"/><path d="M26 86A40 40 0 0 1 38 67" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="114" cy="143" r="8" fill="${SK}"/>
      ${cup(188, 164, 28, PVC)}${cup(268, 164, 28, RED)}
      ${tag(188, 210, 'えんビ？', null, null, 13)}${tag(268, 210, 'ゴム？', null, null, 13)}`);

  // まどガラス（よこから）。x が ガラスの 右の めん
  const pane = (x, y0, y1) => `<rect x="${x - 14}" y="${y0}" width="14" height="${y1 - y0}" fill="#d5eef5"/><rect x="${x - 3}" y="${y0}" width="3" height="${y1 - y0}" fill="#9ccadb"/><path d="M${x - 10} ${y0 + 14}V${y0 + 44}M${x - 10} ${y1 - 46}V${y1 - 14}" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/>`;

  // ---------- おす ----------
  add('sc-push', '320 216', 'まどガラスに きゅうばんを てで ぎゅっと おしつけると、きゅうばんが ひらたく なって、なかの くうきの つぶが ふちの うえと したから そとへ でて いく', `
      ${bg(216, '#f3e2cd')}<rect y="12" width="52" height="188" fill="#b5dbe9"/>${cloud(22, 52, 0.7)}<path d="M0 150Q24 132 52 142V200H0Z" fill="#86b58f"/><path d="M0 170Q30 158 52 168V200H0Z" fill="#6da27a"/>
      ${pane(66, 12, 200)}<rect width="74" height="13" fill="#b0835a"/><rect width="74" height="4" fill="#cfa47b"/><rect y="198" width="320" height="18" fill="#d3ad83"/><rect y="196" width="80" height="8" fill="#b0835a"/>
      <g transform="translate(66 106)">${side(58, 13, 4, PINK)}</g>
      <path d="M182 84H320V136H182Z" fill="#8f83bf"/><path d="M182 118H320V136H182Z" fill="#6d619e"/><rect x="172" y="80" width="18" height="60" rx="6" fill="#a99fd3"/>
      <path d="M97 78Q98 70 106 72Q120 74 134 84L176 88V132Q150 142 124 142Q100 142 97 132Z" fill="${SK}"/><path d="M97 128Q120 134 176 120V132Q150 142 124 142Q100 142 97 132Z" fill="${SD}"/><path d="M122 84Q112 62 126 58Q136 58 138 70L150 90Z" fill="${SK}"/><path d="M99 94H120M98 109H122M99 123H118" stroke="${SD}" stroke-width="2.400" stroke-linecap="round"/>
      <path d="M74 40Q82 24 104 22" stroke="#4f8fbd" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M103 14L114 21L104 30Z" fill="#4f8fbd"/><path d="M74 172Q82 186 104 187" stroke="#4f8fbd" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M104 179L114 187L103 195Z" fill="#4f8fbd"/>
      ${air([[74, 28], [86, 40], [92, 14], [106, 40], [124, 34], [122, 14], [76, 186], [88, 172], [94, 192], [106, 174], [124, 178], [128, 192]])}
      ${T(226, 66, 'ぎゅっ', 19, '#8c4030', 'middle', 700)}
      ${tag(236, 156, 'なかの くうきが', null, null, 13)}${tag(236, 179, 'ふちから でて いく', 128, 181, 13)}${T(166, 32, 'シューッ', 14, '#35688f')}`);

  // ---------- もどろうと する ----------
  add('sc-spring-back', '320 230', 'ひだり：おした ときは ひらたく、なかに くうきは ほとんど ない。みぎ：てを はなすと ゴムが もとの おわんの かたちに もどろうと して なかの へやが ひろがるが、ふちが ぴったり ついて いるので くうきは はいらず、なかの くうきは うすい', `
      <rect width="160" height="230" fill="#cfe3dc"/><rect x="160" width="160" height="230" fill="#f1dfcb"/><rect y="192" width="160" height="38" fill="#a9c9be"/><rect x="160" y="192" width="160" height="38" fill="#dcbd96"/>
      ${pane(38, 0, 192)}<rect width="24" height="192" fill="#b5dbe9"/>${pane(198, 0, 192)}<rect x="160" width="24" height="192" fill="#b5dbe9"/>
      <g transform="translate(38 108)">${side(56, 13, 4, PINK)}</g>
      <path d="M116 88H160V130H116Z" fill="#8f83bf"/><path d="M116 116H160V130H116Z" fill="#6d619e"/><path d="M70 84Q71 76 80 78L116 88V130Q100 138 84 136Q70 136 70 128Z" fill="${SK}"/><path d="M70 124Q92 130 116 118V130Q100 138 84 136Q70 136 70 128Z" fill="${SD}"/><path d="M72 97H90M71 111H92" stroke="${SD}" stroke-width="2.400" stroke-linecap="round"/>
      <g transform="translate(198 108)">${side(56, 50, 40, PINK)}</g>
      ${air([[209, 92], [222, 112], [208, 130]])}
      ${arrow(262, 66, 52, 13, '#c97f3e', 7)}${arrow(262, 150, 128, 13, '#c97f3e', 7)}${arrow(293, 108, 90, 14, '#c97f3e', 7)}
      ${tag(92, 22, 'おした とき', null, null, 13)}${tag(254, 22, 'てを はなすと', null, null, 13)}
      ${tag(256, 178, 'ふちは ぴったり', 200, 161, 12)}
      ${cap(80, 216, 'なかは ぺちゃんこ', 13)}${cap(240, 216, 'なかの くうきが うすい', 13)}`);

  // ---------- そとの くうきが おす ----------
  add('sc-air-push', '320 236', 'かべに ついた きゅうばんの そとがわには くうきの つぶが たくさん あって、きゅうばんを かべへ つよく おして いる。なかの へやには つぶが すこししか なく、おしかえす ちからが よわい', `
      ${bg(236, '#dcebf1')}<rect width="44" height="236" fill="#7fa9a4"/><path d="M0 40H44M0 98H44M0 156H44M0 214H44" stroke="#a5c6c1" stroke-width="3"/><rect x="36" width="8" height="236" fill="#b9d6d1"/>
      <g transform="translate(44 118)">${side(82, 68, 56, PINK, '#f6fafb')}</g>
      ${air([[56, 92], [78, 126], [60, 150]], '#4f8fbd', 7)}
      ${air([[60, 14], [84, 24], [110, 12], [136, 26], [164, 14], [190, 30], [218, 12], [246, 26], [274, 12], [302, 28], [104, 42], [150, 50], [206, 54], [236, 46], [264, 52], [296, 58], [124, 70], [184, 76], [218, 78], [250, 74], [278, 82], [308, 86], [146, 92], [204, 102], [152, 138], [206, 134], [308, 140], [128, 164], [186, 160], [216, 156], [104, 190], [148, 186], [176, 196], [206, 182], [60, 218], [84, 208], [116, 222], [144, 212], [170, 226], [198, 212]], '#4f8fbd', 7)}
      ${arrow(110, 64, 218, 34, '#e09d62', 12)}${arrow(140, 118, 270, 42, '#e09d62', 12)}${arrow(110, 172, 322, 34, '#e09d62', 12)}
      ${arrow(97, 106, 90, 12, '#c9a27c', 5)}
      ${tag(256, 108, 'そとの くうき', null, null, 13.5)}${tag(256, 131, 'つよく おす', null, null, 13.5)}
      ${tag(250, 200, 'なか：うすい くうき', 80, 146, 12.5)}${tag(250, 222, 'よわく おしかえす', null, null, 12)}`);

  // ---------- 1キロ ----------
  {
    const pl = x => `<path d="M${x - 30} 172L${x - 20} 154H${x + 30}L${x + 20} 172Z" fill="#f2e6cc"/><path d="M${x - 30} 172H${x + 20}V177H${x - 30}Z" fill="#c9a97e"/><path d="M${x + 20} 172L${x + 30} 154V159L${x + 20} 177Z" fill="#a98a63"/>`;
    add('sc-1kg', '320 250', '1センチ しかくの いたに 1キロの おもりを のせた くらいの ちからで、くうきは いつも ものを おして いる。1きあつは 1013ヘクトパスカルで、みずの ふかさ 10メートルの あつさと おなじ くらい', `
      ${bg(250, '#c9e1ea')}${cloud(66, 34, 1)}${cloud(108, 66, 0.5)}<path d="M0 138Q70 116 150 132T320 124V170H0Z" fill="#a9c79e"/><rect y="150" width="320" height="100" fill="#c3b083"/>
      ${pl(56)}${pl(160)}${pl(264)}
      <path d="M36 163L42 158H76L70 163ZM36 163V112Q36 108 40 108H66Q70 108 70 112V163Z" fill="#6b757c"/><path d="M70 112L76 107V158L70 163Z" fill="#4a5358"/><path d="M36 112L43 105H75L69 112Z" fill="#98a4ab"/><rect x="50" y="95" width="13" height="12" fill="#5c666d"/><rect x="45" y="88" width="23" height="10" rx="5" fill="#7d8990"/><path d="M41 118V156" stroke="#98a4ab" stroke-width="3" stroke-linecap="round"/>
      <path d="M134 0H186V158L180 166H134Z" fill="#fff" opacity=".45"/>${air([[142, 48], [158, 40], [176, 52], [146, 72], [168, 70], [180, 84], [141, 92], [178, 106], [142, 116], [174, 128], [142, 138], [178, 148], [160, 54]], '#4f8fbd', 6)}${arrow(160, 158, 180, 66, '#e09d62', 11)}
      <path d="M238 34H290V158L284 166H238Z" fill="#5f9fc4"/><path d="M284 34H290V158L284 166Z" fill="#457fa3"/><path d="M238 34q9 -6 17 0t17 0 18 0v8H238Z" fill="#a8d6e8"/>${arrow(262, 158, 180, 60, '#f2d2a4', 11)}
      <path d="M302 34V166M298 34H306M298 166H306" stroke="${INK}" stroke-width="1.600"/>
      ${tag(268, 18, '10メートル', null, null, 12)}${tag(160, 22, 'くうき', null, null, 13)}
      ${T(53, 141, '1キロ', 11.5, '#fff', 'middle', 700)}
      <path d="M26 183H76M26 180V186M76 180V186" stroke="${INK}" stroke-width="1.600"/>${T(52, 199, '1センチ', 12)}${T(160, 199, '1きあつ', 12.5)}${T(264, 199, 'みずの ふかさ', 12)}
      <path d="M103 128h13M103 135h13M207 128h13M207 135h13" stroke="#8c4030" stroke-width="3.500" stroke-linecap="round"/>
      ${cap(160, 221, 'おなじ くらいの ちからで おして いる', 13)}${T(160, 240, '1きあつ ＝ 1013ヘクトパスカル', 12.5)}`);
  }

  // ---------- 6センチの じっけん ----------
  {
    const K = 5.35, B = (y, kg, c, l, d) => `<rect x="152" y="${y}" width="${(kg * K).toFixed(1)}" height="18" fill="${c}"/><rect x="152" y="${y}" width="${(kg * K).toFixed(1)}" height="5" fill="${l}"/><rect x="152" y="${y + 15}" width="${(kg * K).toFixed(1)}" height="3" fill="${d}"/>`;
    // ばねばかり（たて）。(0,0) が した、上へ のびる
    const spring = `<path d="M0 0V-10" stroke="#6f7b83" stroke-width="2.500"/><rect x="-9" y="-54" width="18" height="44" rx="3" fill="#f4efe2"/><rect x="4" y="-54" width="5" height="44" rx="2" fill="#cfc6b2"/><path d="M-5 -46h7M-5 -39h7M-5 -32h7M-5 -25h7M-5 -18h7" stroke="#6f7b83" stroke-width="1.400"/><path d="M-7 -30H7" stroke="#c9634e" stroke-width="2.600"/><path d="M0 -54V-62" stroke="#6f7b83" stroke-width="2.500"/>`;
    const fist = `<rect x="-9" y="-8" width="18" height="15" rx="6" fill="${SK}"/><path d="M-3 -7V3M3 -7V3" stroke="${SD}" stroke-width="1.600"/>`;
    add('sc-jsme', '320 256', 'ちょっけい 6センチの きゅうばんを ばねばかりで ひいた じっけん。よこに 5キロで ひいても うごかず、うえへは 19キロまで たえた。なかに くうきが まったく なければ、けいさんでは 28キロ', `
      ${bg(256, '#dfe7e1')}<rect width="140" height="256" fill="#c7d8d4"/>
      <rect y="70" width="140" height="9" fill="#b0835a"/><rect y="70" width="140" height="3" fill="#cfa47b"/>
      <rect y="216" width="140" height="40" fill="#c9a27c"/><rect y="213" width="140" height="4" fill="#e2c19c"/><rect x="140" y="236" width="180" height="20" fill="#c9a27c" opacity="0"/>
      <g transform="translate(36 70) rotate(-90)">${side(30, 18, 11, PINK)}</g><g transform="translate(40 37) rotate(90)">${spring}</g><g transform="translate(108 37) rotate(90)">${fist}</g>
      ${arrow(136, 37, 90, 12, '#e09d62', 7)}
      <g transform="translate(66 213) rotate(-90)">${side(30, 26, 18, PINK)}</g><g transform="translate(66 170)">${spring}</g><g transform="translate(66 108)">${fist}</g>${arrow(66, 84, 0, 9, '#e09d62', 6)}
      <path d="M36 225H96M36 221V229M96 221V229" stroke="${INK}" stroke-width="1.600"/>${T(66, 244, '6センチ', 12.5)}
      <path d="M152 12V222" stroke="#6f7b83" stroke-width="1.600"/>
      ${T(158, 30, 'よこに ひく', 13, '', 'start', 700)}${B(38, 5, '#6a98bd', '#9dbfd8', '#4f7fa8')}${T(184, 51.500, '5キロ でも うごかない', 11.8, '', 'start')}
      ${T(158, 104, 'うえに ひく', 13, '', 'start', 700)}${B(112, 19, '#6a98bd', '#9dbfd8', '#4f7fa8')}${T(259, 126, '19キロ', 13, '', 'start', 700)}${T(158, 145, 'まで たえた', 12, '', 'start')}
      ${T(158, 180, 'けいさん（からっぽなら）', 12.5, '', 'start', 700)}${B(188, 28, '#b9cbd2', '#d5e0e4', '#97adb6')}${T(228, 202, '28キロ', 13, '', 'middle', 700)}${T(158, 222, 'なかに くうきが ない とき', 12, '', 'start')}`);
  }

  // ---------- おおきさ ----------
  {
    const wt = (x, y) => `<path d="M${x} ${y + 5}h30l3 21H${x - 3}Z" fill="#5f8db2"/><path d="M${x + 23} ${y + 5}h7l3 21h-8z" fill="#46708f"/><rect x="${x + 9}" y="${y}" width="12" height="6" rx="3" fill="#8fb3cf"/><path d="M${x + 3} ${y + 9}l-2 13" stroke="#a9c8de" stroke-width="2.500" stroke-linecap="round"/>`;
    add('sc-size', '320 252', 'うえから みた きゅうばん 2つ。ちょっけい 20ミリと 40ミリ。はばが 2ばいだと めんせきは 4ばいで、おなじ あつさの さなら ちからも 4ばい（やく 25ニュートンと やく 100ニュートン）', `
      ${bg(252, '#8d9ba3')}<path d="M0 0H320V142H0Z" fill="#c3ced3"/><path d="M0 142H320V149H0Z" fill="#6f7d85"/><path d="M20 0L-30 142H10L60 0ZM150 0L100 142H116L166 0ZM290 0L240 142H284L320 40V0Z" fill="#d6dfe2"/>
      ${cup(76, 88, 20, PINK)}${cup(226, 88, 40, PINK)}
      <path d="M56 116V124M96 116V124M56 120H96M186 132V138M266 132V138M186 135H266" stroke="${INK}" stroke-width="1.600"/>
      ${T(32, 124.5, '20ミリ', 13)}${T(162, 139, '40ミリ', 13)}
      <rect x="36" y="8" width="248" height="24" rx="12" fill="${WHITE}"/>${T(160, 25, 'はば 2ばい → ちから 4ばい', 14, '', 'middle', 700)}
      <rect y="149" width="320" height="103" fill="#d3b68d"/><rect y="149" width="320" height="4" fill="#e6cfab"/>
      ${wt(61, 164)}${[0, 1, 2, 3].map(i => wt(157 + i * 36, 164)).join('')}
      ${cap(76, 208, 'やく 25ニュートン', 12.5)}${cap(226, 208, 'やく 100ニュートン', 12.5)}
      ${T(160, 226, 'なかを そとより 80キロパスカル', 12)}${T(160, 243, 'ひくく した とき', 12)}`);
  }

  // ---------- ふちを おおきく ----------
  {
    const zig = x => { let d = `M${x - 60} 142`; for (let i = 0; i < 12; i++) d += `l5 ${-(7 + (i * 5) % 4)}l5 ${7 + (i * 5) % 4}`; return d; };
    const mini = (x, k, dy) => `<g transform="translate(${x} ${44 - dy}) rotate(-90)">${side(28, 20, 12, k, '#eaf4f7')}</g>`;
    add('sc-seal', '320 236', 'ふちを おおきく した ところ。ひだり：やわらかい ゴムは めんの ちいさな でこぼこに そって かたちが かわり、すきまが ない。みぎ：かたい いたは かたちが かわらず、でこぼこの あいだに すきまが のこって くうきが とおる', `
      <defs><clipPath id="sc-seal-a"><circle cx="80" cy="132" r="56"/></clipPath><clipPath id="sc-seal-b"><circle cx="240" cy="132" r="56"/></clipPath></defs>
      ${bg(236, '#d9e6df')}<rect y="44" width="320" height="192" fill="#8fbccb"/><rect y="44" width="320" height="6" fill="#d5eef5"/><path d="M160 0V236" stroke="${WHITE}" stroke-width="4"/>
      ${mini(80, PINK, 0)}<rect x="208" y="33" width="64" height="11" rx="2" fill="${GRAY[0]}"/><rect x="208" y="33" width="64" height="4" rx="2" fill="${GRAY[1]}"/>
      <path d="M52 44L26 112H134ZM212 44L186 112H294Z" fill="#fff" opacity=".35"/>
      ${[80, 240].map(x => `<circle cx="${x + 3}" cy="136" r="61" fill="#2a4a58" opacity=".25"/><circle cx="${x}" cy="132" r="61" fill="#e5b844"/><circle cx="${x}" cy="132" r="56" fill="#f4f8f6"/>`).join('')}
      <g clip-path="url(#sc-seal-a)"><rect x="20" y="70" width="120" height="76" fill="${PINK[0]}"/><path d="M20 70H140V84Q80 96 20 84Z" fill="${PINK[1]}"/><path d="${zig(80)}V200H20Z" fill="#b5dbe9"/><path d="${zig(80)}" stroke="#7fb3c7" stroke-width="2.500" fill="none"/></g>
      <g clip-path="url(#sc-seal-b)"><rect x="180" y="70" width="120" height="61" fill="${GRAY[0]}"/><path d="M180 70H300V84Q240 90 180 84Z" fill="${GRAY[1]}"/><rect x="180" y="125" width="120" height="6" fill="${GRAY[2]}"/><path d="${zig(240)}V200H180Z" fill="#b5dbe9"/><path d="${zig(240)}" stroke="#7fb3c7" stroke-width="2.500" fill="none"/>
      ${air([[190, 137.500], [200, 137.500], [210, 137.500], [220, 137.500], [230, 137.500], [240, 137.500], [250, 137.500], [260, 137.500], [270, 137.500], [280, 137.500]], '#2f77ad', 5)}</g>
      ${T(80, 114, 'ゴム', 14, '', 'middle', 700)}${T(240, 114, 'かたい いた', 14, '', 'middle', 700)}
      ${T(80, 168, 'ガラス', 12)}${tag(240, 166, 'くうき', 250, 139, 12)}
      ${ok(136, 22)}${ng(296, 18)}
      ${tag(80, 215, 'ぴったり', null, null, 13)}${tag(240, 215, 'すきまが のこる', null, null, 13)}`);
  }
})();
