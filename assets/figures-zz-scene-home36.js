// 場面の図 home36：かがみ（きほん・ざいりょう・つくりかた）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, cloud, plant, person, add } = window.AHA_SCENE;
  const RAY = '#dd962a', GL = '#b9dce8', GH = '#dcf0f5', SV = '#bcc5cf', SD = '#8f9ca8', CU = '#c07a45', PA = '#71805f', TIN = '#9b86bd', RED = '#c9523e';
  const f = n => +n.toFixed(1);
  // ひかりの線（先に矢じり）
  const ray = (x1, y1, x2, y2, w = 3, c = RAY, head = 1) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = head ? w * 2.6 + 2 : 0, bx = x2 - h * Math.cos(a), by = y2 - h * Math.sin(a), k = h * 0.55;
    return `<path d="M${f(x1)} ${f(y1)}L${f(bx)} ${f(by)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>${head ? `<path d="M${f(x2)} ${f(y2)}L${f(bx - k * Math.sin(a))} ${f(by + k * Math.cos(a))}L${f(bx + k * Math.sin(a))} ${f(by - k * Math.cos(a))}Z" fill="${c}"/>` : ''}`;
  };
  // よこむきの こども（右むき、せ 100、あしが原点）。め (9,-83)、おでこ (12,-93)、あご (8,-67)、つまさき (13,-1)
  const side = (x, y, s, top = '#6a98bd', legs = true) => `<g transform="translate(${x} ${y}) scale(${s})">${legs ? `<path d="M-7 -35H7L8 -3H-5Z" fill="#4f6f8c"/><path d="M-5 -35H-1L0 -3H-5Z" fill="#41607c"/><path d="M-6 -5H7Q14 -4 14 0H-6Z" fill="${INK}"/>` : ''}<path d="M-6 -67H4Q10 -62 10 -48V-32H-9V-48Q-10 -62 -6 -67Z" fill="${top}"/><path d="M-6 -67Q-10 -62 -9 -48V-32H-4V-56Z" fill="#2a2924" opacity=".12"/>${legs ? `<path d="M0 -57L2 -38" stroke="#2a2924" stroke-opacity=".16" stroke-width="7" stroke-linecap="round"/><circle cx="2.500" cy="-33.500" r="3.200" fill="#f3cfae"/>` : ''}<circle cy="-82" r="16" fill="#f3cfae"/><circle cx="15.500" cy="-79.500" r="2.400" fill="#f3cfae"/><path d="M12.500 -93C8 -101 -4 -102 -11 -97C-20 -91 -20 -76 -13 -69C-9 -70 -7 -76 -6 -82C-4 -90 4 -92 12.500 -93Z" fill="#5a4334"/><path d="M-12 -92C-8 -97 -2 -98 3 -97.500" stroke="#80604b" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="-3" cy="-80" r="3" fill="#e9bd99"/><circle cx="9" cy="-83" r="1.700" fill="${INK}"/><circle cx="6.500" cy="-76.500" r="2.500" fill="#e3aab2"/><path d="M9.500 -73Q12 -71.500 13.500 -73" stroke="${INK}" stroke-width="1.200" fill="none" stroke-linecap="round"/></g>`;
  // うしろすがた
  const back = (x, y, s, top) => person(x, y, s, { top }) + `<circle cx="${x}" cy="${f(y - 31.8 * s)}" r="${f(9 * s)}" fill="#5a4334"/><path d="M${f(x - 5 * s)} ${f(y - 36 * s)}q${f(3 * s)} ${f(-3 * s)} ${f(7 * s)} ${f(-2 * s)}" stroke="#80604b" stroke-width="${f(1.2 * s)}" fill="none" stroke-linecap="round"/>`;
  // たての だんめん：ガラスと ぎん
  const pane = (x, y, w, h, sv = 5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${GL}"/><rect x="${x}" y="${y}" width="${f(w * 0.28)}" height="${h}" fill="${GH}"/><rect x="${x + w}" y="${y}" width="${sv}" height="${h}" fill="${SD}"/><rect x="${x + w}" y="${y}" width="${f(sv * 0.4)}" height="${h}" fill="#e6ebf0"/>`;
  // ななめから見た板
  const slab = (x, y, w, t, d, top, front, sd) => `<path d="M${x} ${y}L${x + d} ${f(y - d * 0.55)}H${x + d + w}L${x + w} ${y}Z" fill="${top}"/><rect x="${x}" y="${y}" width="${w}" height="${t}" fill="${front}"/><path d="M${x + w} ${y}L${x + w + d} ${f(y - d * 0.55)}v${t}L${x + w} ${y + t}Z" fill="${sd}"/>`;
  const shine = (x, y, s = 1) => `<path d="M${x} ${y + 26 * s}L${x + 26 * s} ${y}M${x + 4 * s} ${y + 40 * s}L${x + 40 * s} ${y + 4 * s}" stroke="${WHITE}" stroke-width="${4 * s}" stroke-linecap="round" opacity=".75"/>`;
  const rollers = (y, x0 = 14, x1 = 320, r = 9, st = 36) => { let o = ''; for (let x = x0; x < x1; x += st) o += `<circle cx="${x}" cy="${y}" r="${r}" fill="#6d7c86"/><circle cx="${x - 2}" cy="${y - 2}" r="${r * 0.5}" fill="#97a5ad"/>`; return o; };
  const factory = (h, y, wall = '#dfe5e2', floor = '#b9b09d') => `${bg(h, wall)}<path d="M0 34H320M0 78H320" stroke="#cfd7d3" stroke-width="3"/><rect y="${y}" width="320" height="${h - y}" fill="${floor}"/><rect y="${y}" width="320" height="4" fill="#a39a87"/>`;

  // ---------- きほん ----------
  {
    const ey = 81.2, my = 206, x = 58, e = x + 14.4, m = 206, hx = x, top = 54, tx = x + 21;
    const hit = (ax, ay) => ay + (ey - ay) * (m - ax) / ((m - ax) + (m - e));
    const h1 = hit(hx, top), h2 = hit(tx, 211);
    add('mr-b-half', '320 246', 'あしの さきの ひかりは、めと あしの まんなかの たかさで かがみに あたる。ぜんしんを うつす かがみは、せの たかさの はんぶんで いい', `
      ${room(246, 214, '#efe3d2')}<rect x="216" width="104" height="214" fill="#dccab2"/>
      ${shadow(62, 216, 30, 4)}
      ${pane(m, 26, 8, 188, 4)}<rect x="${m - 2}" y="${f(h1)}" width="14" height="${f(h2 - h1)}" rx="2" fill="#e8b93f"/><rect x="${m - 2}" y="${f(h1)}" width="4" height="${f(h2 - h1)}" fill="#f6d884"/>
      ${side(x, 214, 1.6)}
      ${ray(hx + 2, top, m - 2, h1, 3, RAY, 0)}${ray(m - 2, h1, e + 5, ey - 1)}${ray(tx, 211, m - 2, h2, 3, RAY, 0)}${ray(m - 2, h2, e + 5, ey + 3)}
      <path d="M226 ${f(h1)}H233V${f(h2)}H226" stroke="${RED}" stroke-width="3" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
      ${tag(26, 122, 'め', e, ey)}${T(277, 92, 'いる のは', 13)}${T(277, 109, 'ここだけ', 13)}${T(275, 132, 'せの はんぶん', 12, RED, 'middle', 700)}
      ${tag(150, 229, 'あしの さき', 80, 211)}`);
  }
  {
    const s = 2.1, y = 262, e = -83 * s + y, a = -93 * s + y, c = -67 * s + y, p = (a + e) / 2, q = (c + e) / 2;
    const one = (x, m, col) => `${pane(m, 26, 8, 132, 4)}${ray(x + 12 * s, a, m, p, 2.6, RAY, 0)}${ray(m, p, x + 9 * s + 5, e - 1, 2.6)}${ray(x + 8 * s, c, m, q, 2.6, RAY, 0)}${ray(m, q, x + 9 * s + 5, e + 2, 2.6)}`;
    add('mr-b-distance', '320 226', 'かがみから はなれても ちかづいても、おでこと あごが うつる かがみの うえの いちは かわらない', `
      ${bg(226, '#dfe9dc')}<rect x="156" width="164" height="226" fill="#f1e2cf"/>
      <path d="M144 0H156V226H144ZM308 0H320V226H308Z" fill="#c9b596"/>
      <path d="M134 ${f(p)}H320M134 ${f(q)}H320" stroke="${RED}" stroke-width="1.600" stroke-dasharray="3 5" opacity=".6"/>
      ${side(46, y, s, '#6a98bd', false)}${side(236, y, s, '#6a98bd', false)}
      ${one(46, 132)}${one(236, 296)}
      <path d="M126 ${f(p)}H150M126 ${f(q)}H150M290 ${f(p)}H314M290 ${f(q)}H314" stroke="${RED}" stroke-width="3.600" stroke-linecap="round"/>
      <rect y="172" width="320" height="54" fill="#cbb288"/><rect y="172" width="320" height="4" fill="#b89d72"/>
      ${tag(36, 22, 'とおい')}${tag(192, 22, 'ちかい')}
      ${T(160, 194, 'ここと ここは かわらない', 13.5, '#9c3a29', 'middle', 700)}${T(160, 214, 'かがみの うえの かおは はんぶんの おおきさ', 12)}`);
  }
  add('mr-b-uses', '320 230', 'エレベーターの おくの かがみは、くるまいすから うしろを みるため。みちの カーブミラーは、ふくらませて ひろく うつす', `
    <rect width="158" height="230" fill="#aebbc1"/><path d="M0 0L18 14V166L0 196Z" fill="#8f9fa7"/><path d="M158 0L140 14V166L158 196Z" fill="#9daab1"/><path d="M18 166H140L158 196V230H0V196Z" fill="#8b8274"/>
    <rect x="24" y="28" width="110" height="102" rx="3" fill="#e8eef0"/><rect x="28" y="32" width="102" height="94" fill="#c5dde5"/>
    <rect x="42" y="46" width="62" height="80" fill="#f6e8c9"/><path d="M42 46H48V126H42ZM98 46H104V126H98Z" fill="#8f9fa7"/>
    ${person(86, 124, 1.15, { top: '#7fb58f' })}
    <g transform="translate(62 138) scale(1.05)">${person(0, 0, 1, { top: '#c9634e', legs: false })}<path d="M-10 -12V-22M10 -12V-22" stroke="#4d5a63" stroke-width="2.400" stroke-linecap="round"/></g><rect x="44" y="126" width="40" height="4" fill="#e8eef0"/><path d="M44 130H84V142H44Z" fill="#aebbc1"/>
    <path d="M22 143H136" stroke="#e8eef0" stroke-width="4" stroke-linecap="round"/>
    ${shadow(100, 205, 34, 5, 0.22)}${back(100, 200, 1.7, '#c9634e')}
    <rect x="84" y="169" width="32" height="19" rx="4" fill="#4f7fa8"/><path d="M84 178H116V184Q116 188 112 188H88Q84 188 84 184Z" fill="#3f6b92"/><path d="M82 154H76M118 154H124" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M82 154V190M118 154V190" stroke="#d6dde0" stroke-width="2.600"/><rect x="73" y="160" width="7" height="46" rx="3.500" fill="${INK}"/><rect x="120" y="160" width="7" height="46" rx="3.500" fill="${INK}"/><rect x="88" y="188" width="24" height="12" fill="#5d6c75"/>
    <rect x="162" width="158" height="230" fill="#cfe5ec"/>${cloud(194, 38, 0.6)}
    <path d="M162 128H320V166H162Z" fill="#7fb58f"/><path d="M162 128q10 -10 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0V138H162Z" fill="#96c5a0"/><path d="M162 160H320V230H162Z" fill="#8d9aa1"/><path d="M162 160H320V167H162Z" fill="#c9c3b4"/><path d="M168 200H200M214 200H246M260 200H292M306 200H320" stroke="${WHITE}" stroke-width="4"/>
    <rect x="238" y="96" width="8" height="70" fill="#d98238"/><rect x="238" y="96" width="3" height="70" fill="#efa35c"/>
    <circle cx="242" cy="78" r="43" fill="#d98238"/><circle cx="241" cy="77" r="40" fill="#efa35c"/>
    <clipPath id="mr-b-uses-c"><circle cx="242" cy="78" r="35"/></clipPath><g clip-path="url(#mr-b-uses-c)"><rect x="200" y="40" width="84" height="80" fill="#d9ecf1"/><path d="M200 74Q242 58 284 74V120H200Z" fill="#86b78f"/><path d="M200 96Q242 84 284 96V120H200Z" fill="#8d9aa1"/><path d="M230 90Q228 74 212 64L220 62Q240 72 254 90Z" fill="#a3afb5"/><path d="M200 72Q206 60 214 60V80Q206 84 200 86Z" fill="#e2c9a0"/><path d="M264 92Q262 74 266 58L284 66V96Z" fill="#e8d5b5"/><g transform="translate(234 78) rotate(-6)"><path d="M-9 8V1Q-7 -7 -4 -7H4Q7 -7 9 1V8Z" fill="#c9634e"/><path d="M-6 0L-4 -5H4L6 0Z" fill="#dff0f5"/><circle cx="-6" cy="4" r="1.500" fill="#fbe9a8"/><circle cx="6" cy="4" r="1.500" fill="#fbe9a8"/></g></g>
    <path d="M217 60Q226 47 243 46" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/><path d="M208 52Q242 20 276 52L271 59Q242 32 213 59Z" fill="#c9702c"/>
    ${tag(62, 217, 'エレベーター')}${tag(78, 15, 'うしろが みえる')}${tag(242, 182, 'カーブミラー')}${tag(242, 15, 'ひろく うつる')}`);

  add('mr-look-basics', '320 250', 'せんめんじょの かがみで、あごと おでこが うつる いちを、かがみの ふちと くらべる。いっぽ さがっても ほとんど かわらない', `
    ${bg(250, '#cfe0dd')}<path d="M0 40H320M0 80H320M0 120H320M0 160H320M40 0V196M280 0V196" stroke="#e2eeeb" stroke-width="2"/>
    <rect x="78" y="14" width="164" height="154" rx="8" fill="#8aa0a8"/><rect x="82" y="16" width="156" height="148" rx="5" fill="#d3e8ee"/><rect x="82" y="16" width="156" height="148" rx="5" fill="#f4e7d4" opacity=".65"/>
    <clipPath id="mr-look-basics-c"><rect x="82" y="16" width="156" height="148" rx="5"/></clipPath><g clip-path="url(#mr-look-basics-c)">${person(160, 191, 3.6, { top: '#6a98bd', legs: false })}</g>
    ${shine(90, 24, 0.8)}
    <path d="M196 61H252M184 109H252" stroke="${RED}" stroke-width="1.800" stroke-dasharray="3 5"/><path d="M232 61H252M232 109H252" stroke="${RED}" stroke-width="4" stroke-linecap="round"/>
    <rect y="196" width="320" height="54" fill="#d9c09a"/><rect y="196" width="320" height="8" fill="#ecd9b8"/>
    <ellipse cx="160" cy="205" rx="66" ry="13" fill="${WHITE}"/><ellipse cx="160" cy="206" rx="54" ry="8.500" fill="#c9d9dd"/><path d="M160 196V184Q160 176 170 176H174" stroke="#8fa0a8" stroke-width="7" fill="none" stroke-linecap="round" transform="translate(-6 0)"/>
    <path d="M262 176H284L281 202H265Z" fill="#7fb58f"/><path d="M270 178L264 152M276 178L283 150" stroke="#c9634e" stroke-width="4" stroke-linecap="round"/><path d="M263 156L261 146M283.500 154L285 144" stroke="${WHITE}" stroke-width="7" stroke-linecap="round"/>
    ${tag(283, 61, 'おでこ')}${tag(279, 109, 'あご')}${T(39, 62, 'いっぽ', 13)}${T(39, 79, 'さがると？', 13)}${arrow(39, 128, 180, 26)}
    ${T(160, 239, 'ふちと くらべて みる', 14)}`);
  {
    const bub = (x, y, kx, c) => `<circle cx="${kx}" cy="${y + 27}" r="3.500" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="22" fill="${WHITE}"/><g transform="translate(${x} ${y})">${c}</g>`;
    const pap = `<rect x="-13" y="-10" width="26" height="20" fill="#dfe5e6"/><rect x="-14" y="-11" width="26" height="20" fill="#fbf6ea"/><path d="M-14 -11h26v20h-26z" fill="none" stroke="#d6cfbf" stroke-width="1"/>`;
    const mir = c => `<rect x="-15" y="-12" width="30" height="24" rx="3" fill="#8aa0a8"/><rect x="-12.500" y="-9.500" width="25" height="19" rx="1.500" fill="#d3e8ee"/>${c}`;
    add('mr-look-paper', '320 262', 'おなじ でんきの ひかりが あたる かみと かがみ。みる ばしょを かえると、かがみだけ うつる ものが がらりと かわる', `
      ${room(262, 214, '#e6d8c4', '#c7a87e')}
      <path d="M160 34L20 214H300Z" fill="#fff3cf" opacity=".55"/><path d="M160 0V16" stroke="#6d5a49" stroke-width="3"/><path d="M142 34Q144 16 160 16T178 34Z" fill="#c9634e"/><path d="M142 34Q144 16 156 16Q150 22 149 34Z" fill="#dc8573"/><path d="M151 34a9 8 0 0 0 18 0z" fill="#fbe08a"/>
      <rect x="37" y="58" width="90" height="56" fill="#b9a98f" opacity=".5"/><rect x="34" y="54" width="90" height="56" fill="#fdf8ec"/><circle cx="79" cy="59" r="2.500" fill="#c9634e"/>
      <rect x="194" y="51" width="94" height="62" rx="6" fill="#8aa0a8"/><rect x="199" y="56" width="84" height="52" rx="3" fill="#cfe5ec"/>${shine(206, 62, 0.8)}
      ${bub(42, 144, 46, pap)}${bub(114, 144, 112, pap)}
      ${bub(206, 144, 210, mir('<path d="M0 -9V-4" stroke="#6d5a49" stroke-width="1.500"/><path d="M-8 3Q-7 -5 0 -5T8 3Z" fill="#c9634e"/><path d="M-4 3a4 4 0 0 0 8 0z" fill="#f0c04c"/>'))}
      ${bub(278, 144, 276, mir('<path d="M-4 9L-5 2H5L4 9Z" fill="#b5673f"/><path d="M0 3C-9 1 -9 -5 -7 -8C-1 -6 0 -2 0 3C1 -4 3 -8 8 -8C9 -3 6 1 0 3Z" fill="#4f9a74"/>'))}
      ${back(46, 232, 1.2, '#6a98bd')}${back(112, 232, 1.2, '#c9634e')}${back(210, 232, 1.2, '#6a98bd')}${back(276, 232, 1.2, '#c9634e')}
      ${tag(66, 36, 'どこからも おなじ')}${tag(256, 36, 'ばしょで かわる')}${T(79, 252, 'かみ', 13)}${T(243, 252, 'かがみ', 13)}`);
  }

  // ---------- なにで できて いる ----------
  add('mr-s-layers', '320 236', 'かがみの だんめん。まえから ガラス、ぎん、どう、ぬりものの じゅん', `
    ${bg(236, '#dfe9dc')}<rect y="118" width="320" height="118" fill="#d3b48a"/><path d="M0 118H320" stroke="#e3caa5" stroke-width="5"/><path d="M0 158H320M0 200H320" stroke="#c5a478" stroke-width="2"/>
    ${side(34, 206, 1.35, '#c9634e', false).replace('scale(1.35)', 'scale(1.35) rotate(9)')}<path d="M0 150H60V236H0Z" fill="#d3b48a"/><path d="M0 158H60M0 200H60" stroke="#c5a478" stroke-width="2"/>
    <path d="M74 196H232L272 174V186L236 206H80Z" fill="#2a2924" opacity=".16"/>
    ${slab(70, 178, 164, 18, 44, '#8b9a76', PA, '#596749')}${slab(70, 168, 130, 10, 44, '#d99a66', CU, '#9c5f33')}${slab(70, 158, 96, 10, 44, '#e3e8ed', SV, SD)}${slab(70, 116, 62, 42, 44, GH, GL, '#92c0d0')}
    <path d="M78 113L112 95M92 113L120 98" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>
    ${ray(68, 101, 88, 110, 2.6, '#7d6a50')}
    ${tag(214, 62, 'ガラス', 122, 104, 13)}${tag(262, 92, 'ぎん', 182, 148, 13)}${tag(284, 120, 'どう', 216, 157, 13)}${tag(272, 210, 'ぬりもの', 250, 178, 13)}
    ${tag(104, 26, 'みる がわ')}${arrow(104, 86, 180, 38, '#c97f3e', 6)}${tag(104, 218, 'うら')}`);

  {
    let t = ''; for (let i = 0; i <= 26; i++) t += `M${20 + i * 7} 142v${i % 10 === 0 ? 20 : i % 5 === 0 ? 15 : 10}`;
    add('mr-s-thin', '320 250', 'ぎんの まくは やく 70 ナノメートルで、1ミリの 1まんぶんの 1より うすい', `
      ${bg(250, '#d9b98f')}<path d="M0 54H320M0 122H320M0 200H320" stroke="#c9a578" stroke-width="2"/>
      <path d="M8 146H206V186H8Z" fill="#a98658" opacity=".5"/><rect x="6" y="140" width="198" height="42" rx="3" fill="#f0cf73"/><rect x="6" y="140" width="198" height="5" fill="#f8e2a0"/><path d="${t}" stroke="#6d5a3a" stroke-width="1.200"/>
      <path d="M118 176L152 210" stroke="#7a4c33" stroke-width="15" stroke-linecap="round"/><path d="M116 173L148 205" stroke="#a06a47" stroke-width="6" stroke-linecap="round"/>
      <circle cx="82" cy="140" r="51" fill="#5d6c75"/><circle cx="81" cy="139" r="48" fill="#8d9ca4"/>
      <clipPath id="mr-s-thin-c"><circle cx="82" cy="140" r="43"/></clipPath><g clip-path="url(#mr-s-thin-c)"><rect x="36" y="94" width="92" height="92" fill="#fae7ac"/><rect x="36" y="94" width="92" height="30" fill="#e6cda4"/><path d="M52 124V166M112 124V166" stroke="#6d5a3a" stroke-width="5"/></g>
      <path d="M56 140L63 135V145ZM108 140L101 135V145Z" fill="${RED}"/><path d="M60 140H104" stroke="${RED}" stroke-width="2.500"/>${T(82, 131, '1ミリ', 14, '', 'middle', 700)}<path d="M50 118Q58 104 74 101" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M218 186H306V192H218Z" fill="#a98658" opacity=".5"/><path d="M226 104H280L304 92H250Z" fill="${GH}"/><rect x="226" y="104" width="54" height="80" fill="${GL}"/><path d="M280 104L304 92V172L280 184Z" fill="#92c0d0"/><path d="M280 104L304 92L305.500 92.500V172.500L281.500 184.500Z" fill="#f4f6f8"/><path d="M281.500 104L305.500 92V172L281.500 184Z" fill="none" stroke="#7f8c98" stroke-width="1"/>
      ${shine(232, 114, 0.7)}${tag(252, 206, 'ぎん', 281, 180)}
      ${T(160, 30, 'ぎんは やく 70 ナノメートル', 16, '', 'middle', 700)}${T(160, 50, '（1ナノ ＝ 1ミリの 100まんぶんの 1）', 12.5)}
      ${T(160, 238, 'ぎん ＝ 1ミリの 1まんぶんの 1 より うすい', 13)}`);
  }
  add('mr-s-protect', '320 226', 'ぎんは そとの くうきで いたむので、うしろから どうと ぬりもので おおう', `
    ${bg(226, '#dfeceb')}<path d="M0 44H92M0 92H92M0 140H92M46 0V190" stroke="#cbdedc" stroke-width="2"/><rect x="164" width="156" height="226" fill="#a9c2cc"/>
    <g opacity=".5">${cloud(290, 52, 1, '#cbdce3')}${cloud(284, 176, 1.1, '#cbdce3')}</g>
    <rect x="92" y="30" width="52" height="164" fill="${GL}"/><rect x="92" y="30" width="13" height="164" fill="${GH}"/><rect x="144" y="30" width="14" height="164" fill="${SV}"/><rect x="144" y="30" width="5" height="164" fill="#eef2f5"/><rect x="158" y="30" width="14" height="164" fill="${CU}"/><rect x="158" y="30" width="5" height="164" fill="#d99a66"/><rect x="172" y="30" width="24" height="164" fill="${PA}"/><rect x="172" y="30" width="7" height="164" fill="#8b9a76"/>
    <path d="M92 30L104 22H208L196 30Z" fill="${WHITE}" opacity=".6"/>
    ${[66, 112, 158].map((y, i) => `<path d="M282 ${y}q-9 -9 -18 0t-18 0t-18 0" stroke="#f0f7f9" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M206 ${y}L222 ${y - 9}V${y + 9}Z" fill="#f0f7f9"/><path d="M199 ${y - 12}V${y + 12}" stroke="${RED}" stroke-width="4" stroke-linecap="round"/><path d="M${300 - i * 4} ${y - 8}c-7 9 -7 17 0 17s7 -8 0 -17z" fill="#5f93b8"/>`).join('')}
    ${side(28, 238, 1.3, '#c9634e', false)}<rect y="194" width="320" height="32" fill="#c7a87e"/>
    ${tag(118, 48, 'ガラス')}${tag(56, 78, 'ぎん', 151, 78)}${tag(124, 174, 'どう', 165, 160)}${tag(118, 12, 'ぬりもの', 184, 38)}
    ${tag(262, 20, 'くうき・みず')}${tag(256, 183, 'ここで とめる', 197, 170)}${T(160, 215, 'ぎんを まもる', 14)}`);

  {
    const heap = (x, y, w, h, c, l, d) => `${shadow(x, y, w * 1.05, 5, 0.18)}<path d="M${x - w} ${y}Q${x - w * 0.35} ${y - h * 0.6} ${x - 5} ${y - h}Q${x} ${y - h - 3} ${x + 5} ${y - h}Q${x + w * 0.35} ${y - h * 0.6} ${x + w} ${y}Z" fill="${c}"/><path d="M${x - w} ${y}Q${x - w * 0.35} ${y - h * 0.6} ${x - 5} ${y - h}Q${x - 2} ${y - h - 2} ${x} ${y - h - 1}Q${x - w * 0.2} ${y - h * 0.5} ${x - w * 0.35} ${y}Z" fill="${l}"/><path d="M${x + w * 0.4} ${y - h * 0.18}l4 2M${x + w * 0.12} ${y - h * 0.4}l4 2M${x + w * 0.2} ${y - 5}l4 1" stroke="${d}" stroke-width="2.500" stroke-linecap="round"/>`;
    const shard = (x, y, r, k, c) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${k})" d="M-10 5L-4 -8L9 -5L6 6Z" fill="${c}"/>`;
    add('mr-s-glass-raw', '320 264', 'ガラスの げんりょうは、けいしゃ、ソーダばい、ドロマイト、せっかいせき、ぼうしょう、くずガラス', `
      ${bg(264, '#b7aa94')}<rect width="320" height="26" fill="#94a3a5"/><path d="M0 26H320V34H0Z" fill="#7f9093"/><path d="M0 104H320M0 178H320" stroke="#a69981" stroke-width="3"/>
      <path d="M108 26H114V88H108ZM214 26H220V88H214ZM108 112H114V166H108ZM214 112H220V166H214Z" fill="#8a9a9d"/>
      ${heap(56, 82, 46, 48, '#d9bd7c', '#ead49b', '#b8995a')}${heap(164, 82, 34, 30, '#eeece6', WHITE, '#cfccc2')}${heap(268, 82, 34, 30, '#d8c3ab', '#e8d8c5', '#b79f85')}
      ${heap(56, 156, 34, 30, '#b4b8b2', '#cbcfc9', '#90968f')}${heap(164, 156, 34, 30, '#e3dfd0', '#f3f0e6', '#c4beaa')}
      ${shadow(268, 156, 36, 5, 0.18)}${shard(246, 150, 10, 1.1, '#8fc0cf')}${shard(290, 150, -20, 1.1, '#8fc0cf')}${shard(268, 150, 40, 1.2, '#a6d0dd')}${shard(256, 140, -30, 1.1, '#c5e3ea')}${shard(279, 139, 20, 1.1, '#b3d8e3')}${shard(267, 130, 0, 1, '#dcf0f5')}
      ${arrow(160, 209, 180, 14, '#d9793a', 8)}<path d="M62 246H266V252H62Z" fill="#8d8069"/>${slab(66, 236, 164, 11, 44, GH, GL, '#92c0d0')}
      ${tag(56, 17, 'いちばん おおい', 56, 40)}${tag(56, 95, 'けいしゃ')}${tag(164, 95, 'ソーダばい')}${tag(268, 95, 'ドロマイト')}${tag(56, 169, 'せっかいせき')}${tag(164, 169, 'ぼうしょう')}${tag(268, 169, 'くずガラス')}${T(170, 229, 'ガラス', 14, '', 'middle', 700)}`);
  }
  {
    const beaker = (x, y, w, h, lv, c, l) => `${shadow(x + w / 2, y + h, w * 0.6, 4)}<path d="M${x} ${y}H${x + w}V${y + h - 8}q0 8 -8 8H${x + 8}q-8 0 -8 -8Z" fill="#eef6f8" opacity=".75"/><path d="M${x + 4} ${y + lv}H${x + w - 4}V${y + h - 10}q0 6 -6 6H${x + 10}q-6 0 -6 -6Z" fill="${c}"/><ellipse cx="${x + w / 2}" cy="${y + lv}" rx="${w / 2 - 4}" ry="4" fill="${l}"/><path d="M${x + 9} ${y + 10}V${y + h - 16}" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" opacity=".8"/><path d="M${x - 3} ${y}H${x + w + 3}" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/><path d="M${x + w - 16} ${y + 26}h8M${x + w - 16} ${y + 40}h8M${x + w - 16} ${y + 54}h8" stroke="#8fa0a8" stroke-width="1.600"/>`;
    add('mr-s-silver', '320 222', 'ぎんを とかした しょうさんぎんの みずに、ブドウとうを まぜると、ぎんが もどって ガラスに つもる', `
      ${bg(222, '#dcd9ea')}<rect x="14" y="18" width="292" height="5" fill="#c6c1da"/><rect y="164" width="320" height="58" fill="#8fa3ad"/><rect y="164" width="320" height="6" fill="#b9c8cf"/>
      ${beaker(22, 74, 70, 104, 34, '#c7d0dc', '#dde4ec')}${[[40, 130], [56, 142], [72, 126], [48, 158], [68, 160], [78, 146], [36, 146]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.200" fill="#8796a6"/>`).join('')}
      ${beaker(132, 74, 56, 104, 42, '#f3d98c', '#fae9b6')}
      <path d="M105 128h14M112 121v14" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>${arrow(224, 128, 90, 16)}
      ${shadow(272, 180, 34, 5)}<path d="M236 66L288 54V170L236 180Z" fill="${GL}"/><path d="M236 66L288 54V60L236 72Z" fill="${GH}"/><path d="M236 104L244 98L251 108L260 96L268 104L277 92L288 98V170L236 180Z" fill="${SV}"/><path d="M236 140L288 126V170L236 180Z" fill="${SD}" opacity=".45"/><path d="M243 120L262 104M246 134L276 108" stroke="#f3f6f8" stroke-width="4" stroke-linecap="round"/><path d="M288 54L294 56V172L288 170Z" fill="#92c0d0"/>
      ${[[244, 90], [258, 84], [272, 82], [281, 76], [250, 76]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.600" fill="#8796a6"/>`).join('')}
      ${tag(57, 52, 'ぎんの みず')}${tag(160, 52, 'ブドウとう')}${tag(262, 38, 'ガラス', 266, 66)}${tag(262, 200, 'ぎんが つく', 264, 150)}`);
  }
  {
    const ball = (x, y, r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${SD}"/><circle cx="${x - 1}" cy="${y - 1}" r="${r - 1.5}" fill="${SV}"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.4}" r="${f(r * 0.28)}" fill="${WHITE}"/>`;
    add('mr-s-tin', '320 220', 'さきに スズの えきを かけて おくと、ぎんが つきやすい あしばに なる', `
      ${bg(220, '#dbe6e4')}<rect y="152" width="320" height="68" fill="#9aabb0"/><rect y="152" width="320" height="5" fill="#b6c4c8"/>
      <path d="M22 168H290L312 156V164L292 176H26Z" fill="#2a2924" opacity=".18"/>${slab(20, 144, 262, 24, 24, GH, GL, '#92c0d0')}
      ${[...Array(11)].map((_, i) => { const x = 39 + i * 24; return `<path d="M${x - 9} 140Q${x - 8} 129 ${x} 129T${x + 9} 140Z" fill="${TIN}"/><path d="M${x - 7} 137Q${x - 5} 131 ${x} 131" stroke="#c3b4da" stroke-width="2.500" fill="none" stroke-linecap="round"/>`; }).join('')}
      ${[63, 111, 159, 207, 255].map(x => ball(x, 121)).join('')}
      ${[[39, 62], [87, 50], [135, 62], [183, 50], [231, 62], [279, 50]].map(([x, y]) => ball(x, y) + arrow(x, y + 40, 180, 16, '#7f8f9c', 5)).join('')}
      ${tag(160, 22, 'ぎんが とまる', null, null, 14)}${tag(178, 196, 'むらさき ＝ スズ（あしば）', 183, 136, 13)}${tag(40, 196, 'ガラス', 40, 157)}`);
  }
  add('mr-s-back', '320 232', 'うらめんきょう。きずつきやすい きんぞくの まくが ガラスの うらに あるので、いたみにくい', `
    ${room(232, 196, '#ead9d3', '#c9a583')}<rect x="197" width="123" height="196" fill="#d6bfb2"/>
    ${side(36, 244, 1.75, '#7fb58f', false)}<rect y="196" width="320" height="36" fill="#c9a583"/>
    ${pane(168, 30, 24, 166, 6)}
    ${ray(66, 62, 168, 81, 3, RAY, 0)}${ray(168, 81, 192, 84, 3, RAY, 0)}${ray(192, 84, 168, 87, 3, RAY, 0)}${ray(168, 87, 66, 106)}
    <g transform="translate(166 152) rotate(-24)"><path d="M-62 -14Q-64 -20 -56 -20H-6Q0 -20 0 -14V-8H-62Z" fill="#c97f3e"/><path d="M-60 -20H-4" stroke="#e5a86a" stroke-width="3" stroke-linecap="round"/><path d="${[...Array(12)].map((_, i) => `M${-59 + i * 5} -9V4`).join('')}" stroke="#b06a2e" stroke-width="2.800" stroke-linecap="round"/></g>
    <path d="M167 122L175 128M167 132L177 138M167 144L174 149" stroke="${RED}" stroke-width="2.600" stroke-linecap="round"/>
    ${tag(126, 20, 'ガラス', 178, 40)}${tag(248, 62, 'ぎん', 196, 84, 13)}${T(256, 116, 'きずは', 13)}${T(256, 134, 'ガラスが', 13)}${T(256, 152, 'うける', 13)}
    ${T(160, 219, 'うらで はねかえす ＝ うらめんきょう', 13.5)}`);
  add('mr-s-front', '320 236', 'ひょうめんきょう。きんぞくが おもてに あり、ひかりが ガラスを とおらずに せいかくに はねかえる。カメラや ぼうえんきょうで つかう', `
    ${bg(236, '#3f5573')}${[[20, 40], [52, 22], [96, 52], [190, 30], [214, 58], [302, 44], [286, 82], [22, 154], [80, 176], [250, 20]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1.5 : 2.3}" fill="#f6e8b8"/>`).join('')}
    <path d="M0 186Q80 172 170 184T320 178V236H0Z" fill="#6f8f78"/><path d="M0 204H320V236H0Z" fill="#86a58a"/>
    <rect x="142" y="42" width="26" height="136" fill="#a9c3cd"/><rect x="142" y="42" width="8" height="136" fill="#c0d6de"/><rect x="134" y="42" width="8" height="136" fill="#8f9ca8"/><rect x="134" y="42" width="4" height="136" fill="#f0f4f7"/>
    ${ray(28, 76, 134, 110, 3.4, '#f0c04c')}${ray(134, 110, 28, 144, 3.4, '#f0c04c')}
    <g transform="translate(248 108)"><path d="M0 8L-22 82M0 8L22 82M0 8V76" stroke="#8a6449" stroke-width="5" stroke-linecap="round"/><g transform="rotate(-32)"><rect x="-38" y="-13" width="76" height="26" rx="3" fill="#dfe5e8"/><rect x="-38" y="-13" width="76" height="8" rx="3" fill="${WHITE}"/><rect x="34" y="-16" width="9" height="32" rx="2" fill="#c9634e"/><rect x="-46" y="-9" width="9" height="18" rx="2" fill="#8d9ca4"/><rect x="-30" y="-23" width="8" height="11" rx="2" fill="#5d6c75"/></g><circle cy="8" r="6" fill="#5d6c75"/></g>
    <g transform="translate(200 184)"><rect x="-19" y="-20" width="38" height="25" rx="4" fill="#2f3438"/><rect x="-19" y="-20" width="38" height="7" rx="3" fill="#565e63"/><path d="M-8 -20L-5 -26H5L8 -20Z" fill="#565e63"/><circle cy="-6" r="10" fill="#8d9ca4"/><circle cy="-6" r="7" fill="#38587a"/><circle cx="-2.500" cy="-8.500" r="2" fill="#cfe5ec"/></g>
    ${tag(78, 24, 'きんぞくが おもて', 137, 58)}${tag(214, 24, 'ガラス', 158, 58)}${tag(238, 204, 'カメラ・ぼうえんきょう')}${T(160, 229, 'おもてで はねかえす ＝ ひょうめんきょう', 13)}`);
  {
    // 入る角と出る角は同じ。中では少し折れる
    const x = 176, w = 40, k = 0.36, n = 0.23, y0 = 96, yb = y0 + w * n, y1 = y0 + 2 * w * n, L = 118;
    const candle = (x, y, s, o = 1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><rect x="-7" y="0" width="14" height="34" rx="2" fill="#f7efe0"/><rect x="2" y="0" width="5" height="34" rx="2" fill="#dccfb8"/><path d="M0 0V-5" stroke="${INK}" stroke-width="1.600"/><path d="M0 -24C-9 -12 -6 -4 0 -4S9 -12 0 -24Z" fill="#efa03c"/><path d="M0 -15C-4 -9 -3 -5 0 -5S4 -9 0 -15Z" fill="#fbe59a"/></g>`;
    add('mr-s-double', '320 246', 'うらめんきょうでは、おもての ガラスでも 4パーセントほど はねかえるので、うすい もうひとつの ぞうが でき、すこし ぶれる', `
      ${bg(246, '#4e5f78')}<circle cx="46" cy="42" r="54" fill="#6b7488"/><circle cx="46" cy="42" r="34" fill="#8d8887"/><rect y="204" width="320" height="42" fill="#7a5f4e"/><rect y="204" width="320" height="4" fill="#957764"/>
      ${pane(x, 24, w, 180, 7)}
      ${ray(x - L, y0 - L * k, x, y0, 4.4, '#f0c04c')}
      ${ray(x, y0, x + w, yb, 4, RAY, 0)}${ray(x + w, yb, x, y1, 4, RAY, 0)}
      ${ray(x, y0, x - L, y0 + L * k, 1.7, '#fbe59a')}${ray(x, y1, x - L, y1 + L * k, 4.4, '#f0c04c')}
      ${candle(40, 58, 1.1)}<path d="M26 95H54L50 102H30Z" fill="#c9a24c"/><path d="M40 102V204M24 204H56" stroke="#c9a24c" stroke-width="6" stroke-linecap="round"/>
      ${T(88, 114, '4％', 14, '#fbe59a', 'middle', 700)}
      ${tag(104, 21, 'おもての ガラスで すこし', x, y0, 11.5)}
      ${T(271, 58, 'うらの ぎんで', 12.5, WHITE)}${T(271, 75, 'ほとんど', 13.5, WHITE, 'middle', 700)}<path d="M252 82L230 101" stroke="${WHITE}" stroke-width="2.200" stroke-linecap="round"/><path d="M225 105L228 96L235 103Z" fill="${WHITE}"/>
      <rect x="236" y="112" width="74" height="80" rx="7" fill="#c9a24c"/><rect x="241" y="117" width="64" height="70" rx="3" fill="#6f8299"/>${candle(280, 146, 1.05, 0.38)}${candle(268, 146, 1.05)}
      ${tag(232, 224, 'うすい もうひとつ', 283, 172)}`);
  }
  {
    const X = 62, K = 2.05, row = (y, lab, v, c, l) => `${T(X, y - 7, lab, 13, '', 'start')}<rect x="${X}" y="${y}" width="${100 * K}" height="20" rx="3" fill="#fff6df" opacity=".8"/><rect x="${X}" y="${y}" width="${f(v * K)}" height="20" rx="${v < 9 ? 2 : 3}" fill="${c}"/><rect x="${X}" y="${y}" width="${f(v * K)}" height="7" rx="${v < 9 ? 2 : 3}" fill="${l}"/>${T(292, y + 15, v + '％', 13.5, '', 'middle', 700)}`;
    const hm = (x, y, c, l, r) => `<path d="M${x} ${y + 14}V${y + 30}" stroke="${r}" stroke-width="7" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="17" fill="${r}"/><circle cx="${x}" cy="${y}" r="13" fill="${c}"/><path d="M${x - 7} ${y + 2}L${x + 3} ${y - 8}M${x - 5} ${y + 8}L${x + 8} ${y - 5}" stroke="${l}" stroke-width="2.600" stroke-linecap="round"/>`;
    add('mr-s-reflect', '320 236', 'はねかえす ひかりの わりあい。ガラスの めんは やく 4パーセント、いえの かがみは 80.5から 95.6パーセント', `
      ${bg(236, '#e8d8bf')}<path d="M0 84H320M0 150H320" stroke="#c7a87e" stroke-width="5"/><path d="M0 88H320M0 154H320" stroke="#b7966b" stroke-width="2"/><rect y="216" width="320" height="20" fill="#c7a87e"/>
      <rect x="14" y="38" width="34" height="44" rx="2" fill="${WHITE}"/><path d="M18 42H30V59H18ZM32 42H44V59H32ZM18 61H30V78H18ZM32 61H44V78H32Z" fill="#a9d3e2"/><path d="M19 52L27 43M33 70L42 62" stroke="${WHITE}" stroke-width="2"/>
      ${hm(31, 112, '#b3bdbb', '#dfe5e2', '#8a6449')}${hm(31, 180, '#d3dde6', WHITE, '#6a98bd')}
      ${row(58, 'ガラスの めん', 4, '#7db6ca', '#a9d3e2')}${row(122, 'かがみ（ひくい）', 80.5, '#98a4ae', '#bcc5cf')}${row(188, 'かがみ（たかい）', 95.6, '#98a4ae', '#d5dce3')}
      ${T(160, 24, 'はねかえす ひかり', 15, '', 'middle', 700)}`);
  }
  add('mr-s-alu', '320 236', 'ぼうえんきょうの おおきな かがみには、しんくうの なかで アルミを じょうはつさせて つける。アルミの ひかりは わずかに あおっぽい', `
    ${factory(236, 196, '#dfe0e6', '#a9a79f')}${shadow(108, 206, 92, 7)}
    <path d="M18 200V104Q18 38 108 38T198 104V200Z" fill="#7d8d96"/><path d="M18 200V104Q18 38 108 38Q32 48 32 108V200Z" fill="#a3b1b8"/><path d="M34 188V108Q34 52 108 52T182 108V188Z" fill="#3b4854"/>
    <path d="M84 52V68M132 52V68" stroke="#a3b1b8" stroke-width="4"/><path d="M80 68H136" stroke="#e08a3c" stroke-width="4" stroke-linecap="round"/><path d="M94 68q14 -14 28 0q-14 12 -28 0z" fill="#e6ebf0"/><path d="M98 66q8 -7 18 -3" stroke="${WHITE}" stroke-width="2" fill="none"/>
    ${[[108, 90], [90, 96], [126, 96], [74, 114], [100, 112], [118, 116], [142, 112], [60, 134], [84, 132], [108, 134], [132, 134], [156, 132]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.700" fill="#dbe4ee"/>`).join('')}
    <path d="M44 146Q108 172 172 146V176H44Z" fill="${GL}"/><path d="M44 146Q108 172 172 146V164Q108 176 44 160Z" fill="#a6cfdd"/><path d="M44 145Q108 171 172 145" stroke="#e8eff8" stroke-width="4.500" fill="none"/><path d="M56 176H76V188H56ZM140 176H160V188H140Z" fill="#7d8d96"/>
    ${shadow(262, 200, 34, 5)}<path d="M250 158H274L282 198H242Z" fill="#8a7a69"/><ellipse cx="262" cy="126" rx="42" ry="44" fill="#7d8d96"/><ellipse cx="260" cy="125" rx="38" ry="40" fill="#a9c0e4"/><path d="M260 85A38 40 0 0 0 226 142Q244 112 288 104Q278 85 260 85Z" fill="#cfdcf2"/>${shine(236, 104, 0.7)}
    ${tag(80, 20, 'しんくうの はこ', 60, 56)}${tag(196, 20, 'アルミ', 118, 67)}${tag(108, 217, 'ぼうえんきょうの かがみ', 108, 166)}${tag(256, 62, 'すこし あおっぽい', 262, 96)}`);
  add('mr-s-acrylic', '320 236', 'カーブミラーの かがみの めんは アクリルじゅしで、うらの いたは FRP', `
    ${bg(236, '#cfe5ec')}${cloud(52, 30, 0.8)}${cloud(284, 60, 0.7)}<path d="M0 178Q14 158 30 170Q46 152 64 168Q84 152 100 168Q122 154 140 170H320V200H0Z" fill="#7fb58f"/><path d="M180 178Q196 158 216 170Q236 154 254 168Q276 152 296 168Q310 160 320 166V200H180Z" fill="#7fb58f"/><rect y="194" width="320" height="42" fill="#9aa5aa"/><rect y="192" width="320" height="6" fill="#d2ccbd"/>
    <rect x="214" y="20" width="14" height="176" fill="#d98238"/><rect x="214" y="20" width="5" height="176" fill="#efa35c"/><rect x="157" y="92" width="61" height="9" fill="#7d8d96"/><rect x="211" y="86" width="20" height="21" rx="2" fill="#6d7c86"/>
    <path d="M164 24Q190 97 164 170L178 170Q204 97 178 24Z" fill="none"/>
    <path d="M176 22Q128 97 176 172" stroke="#d98238" stroke-width="13" fill="none"/><path d="M182 24Q134 97 182 170" stroke="#b9682a" stroke-width="3" fill="none"/>
    <path d="M163 22Q115 97 163 172" stroke="${GL}" stroke-width="13" fill="none"/><path d="M158 24Q111 97 158 170" stroke="#eef9fc" stroke-width="4" fill="none"/>
    <path d="M154 12H190V24H154ZM154 170H190V182H154Z" fill="#c9702c"/><path d="M154 12H190V16H154ZM154 170H190V174H154Z" fill="#efa35c"/>
    ${person(40, 212, 1.5, { top: '#6a98bd' })}
    ${tag(64, 88, 'アクリル じゅし', 138, 88, 13)}${tag(272, 134, 'うらいた', 157, 122, 13)}
    ${T(182, 222, 'ガラスでは ない かがみ', 14)}`);
  add('mr-look-silver', '320 232', 'かがみの おもてに ついた みずの あとと、その ぞうの あいだに すきまが みえる。ぎんが ガラスの あつみの ぶん おくに ある しるし', `
    ${bg(232, '#cfe0dd')}<path d="M0 40H150M0 86H150M0 132H150M50 0V196M104 0V196" stroke="#e2eeeb" stroke-width="2"/><rect x="190" width="130" height="232" fill="#b4c8c6"/>
    ${side(34, 224, 1.75, '#e0b04c', false)}
    ${pane(150, 24, 34, 172, 6)}
    ${ray(56, 80, 144, 112, 2.6)}${ray(56, 80, 216, 120, 2, RAY, 0)}
    <path d="M150 100Q141 104 140 113Q141 122 150 125Z" fill="#4f8db8"/><path d="M147 106Q144 109 144 114" stroke="${WHITE}" stroke-width="2.400" fill="none" stroke-linecap="round"/>
    <path d="M224 100Q233 104 234 113Q233 122 224 125Z" fill="#4f8db8" opacity=".5"/>
    <path d="M150 130V152M224 130V152" stroke="${INK}" stroke-width="1.600" stroke-dasharray="3 4"/><path d="M158 146H216" stroke="${RED}" stroke-width="2.600"/><path d="M152 146L160 141V151ZM222 146L214 141V151Z" fill="${RED}"/>
    <rect y="196" width="320" height="36" fill="#d9c09a"/><rect y="196" width="320" height="5" fill="#ecd9b8"/>
    ${tag(98, 168, 'みずの あと', 144, 120, 12)}${tag(272, 84, 'その ぞう', 229, 108, 12)}${tag(188, 168, 'すきま')}${tag(238, 34, 'ぎん', 187, 50)}${tag(112, 14, 'ガラス', 166, 36)}`);

  // ---------- つくりかた ----------
  const flame = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0C-9 -3 -9 -13 0 -24C9 -13 9 -3 0 0Z" fill="#e8873a"/><path transform="translate(${x} ${y}) scale(${s})" d="M0 -1C-4 -3 -4 -8 0 -14C4 -8 4 -3 0 -1Z" fill="#f8d36c"/>`;
  add('mr-m-melt', '320 236', 'げんりょうを ようかいろで 1700どの ガラスの なかに いれて とかす', `
    ${factory(236, 200)}${shadow(178, 208, 130, 7)}
    <path d="M62 204V96Q62 66 92 66H270Q300 66 300 96V204Z" fill="#b5674b"/><path d="M62 96Q62 66 92 66H270Q300 66 300 96V104H62Z" fill="#cc8264"/><path d="M62 126H78M62 152H78M62 178H78M284 126H300M284 152H300M284 178H300M110 66V78M160 66V78M210 66V78M256 66V78" stroke="#97513a" stroke-width="2.500"/>
    <path d="M78 190V104Q78 80 104 80H260Q284 80 284 104V190Z" fill="#6d2f22"/>
    <path d="M78 142H284V190H78Z" fill="#ec8a35"/><path d="M78 142q13 -7 26 0t26 0 26 0 26 0 26 0 26 0 26 0 24 0V152H78Z" fill="#f9c65a"/>
    ${[150, 188, 226, 262].map((x, i) => flame(x, 134, 1.25 - (i % 2) * 0.2)).join('')}
    ${[[134, 166], [176, 176], [216, 164], [258, 176]].map(([x, y]) => `<path d="M${x} ${y + 8}q6 -6 0 -12t0 -12" stroke="#fbe08a" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}
    <path d="M14 26H94L70 58V88H48V58Z" transform="translate(40 0)" fill="#8d9ca4"/><path d="M14 26H36L60 58V88H48V58Z" transform="translate(40 0)" fill="#b3c0c6"/><path d="M58 28Q94 2 130 28Z" fill="#dcc385"/><path d="M58 28Q80 10 94 14Q82 18 78 28Z" fill="#ecd9a5"/>
    ${[[98, 98], [104, 108], [94, 114], [101, 124], [107, 132], [95, 134]].map(([x, y]) => `<path d="M${x - 3} ${y}l3 -4 4 2 -1 4z" fill="#ecd9a5"/>`).join('')}<path d="M88 145Q102 133 117 145Q102 151 88 145Z" fill="#dcc385"/>
    ${tag(44, 74, 'げんりょう', 70, 24)}${tag(224, 48, 'ようかいろ', 236, 72, 13)}${tag(210, 219, 'やく 1700ど', 214, 180, 14)}`);
  add('mr-m-float', '320 236', 'とけた ガラスを やく 1000どで、とけた スズの プールに ながす。ガラスは うかんで ひろがる。あつみは ひきだす はやさで きまる', `
    ${factory(236, 184, '#e3ddd0', '#a99f8d')}<path d="M0 0H58V104H0Z" fill="#b5674b"/><path d="M0 26H58M0 52H58M30 0V26M14 26V52M44 26V52M30 52V76" stroke="#97513a" stroke-width="2.500"/><rect y="66" width="58" height="12" fill="#ec8a35"/>
    <path d="M0 76H76V86H0Z" fill="#7d8d96"/><path d="M0 64H74Q90 66 90 82V122H76V84Q76 78 68 78H0Z" fill="#ef9440"/><path d="M0 64H74Q90 66 90 82V122H86V84Q86 70 72 69H0Z" fill="#f9c65a"/>
    <path d="M42 112H54V152H262V122H274V166H42Z" fill="#6d7c86"/><path d="M42 160H274V166H42Z" fill="#53616a"/>
    <path d="M54 128H262V152H54Z" fill="#a7b2bc"/><path d="M54 128H262V134H54Z" fill="#ced6dc"/><path d="M66 144h26M118 146h34M182 143h30" stroke="#d9e0e5" stroke-width="3" stroke-linecap="round"/>
    <path d="M58 130Q58 114 84 114Q116 114 128 120H320V131H62Q58 131 58 130Z" fill="${GL}"/><path d="M58 130Q58 114 84 114Q116 114 128 120H190V131H62Q58 131 58 130Z" fill="#f2a552"/><path d="M128 120H238V131H128Z" fill="url(#mr-m-float-g)"/><linearGradient id="mr-m-float-g"><stop stop-color="#f2a552"/><stop offset="1" stop-color="${GL}"/></linearGradient><path d="M66 121Q74 117 90 118Q112 118 128 122.500H320" stroke="#fdeccb" stroke-width="2.500" fill="none"/>
    <path d="M274 160H320V184H274Z" fill="#7d8d96" opacity=".55"/>${rollers(140, 288, 320, 9, 24)}
    ${arrow(306, 104, 90, 40, '#c97f3e', 8)}
    ${tag(146, 60, 'やく 1000ど', 86, 82, 13)}${tag(262, 80, 'ひきだす')}${tag(156, 176, 'とけた スズ', 156, 144, 13)}${tag(184, 96, 'ガラス', 168, 124)}${T(160, 222, 'ぷかぷか うかんで ひろがる', 14)}`);
  add('mr-m-lehr', '320 226', '600どで かたい おびに なって スズから でて、レアと いう ながい ろで ゆっくり さます', `
    ${factory(226, 178, '#e3ddd0', '#a99f8d')}
    <path d="M0 116H60V108H70V156H0Z" fill="#6d7c86"/><path d="M0 122H60V146H0Z" fill="#a7b2bc"/><path d="M0 122H60V128H0Z" fill="#ced6dc"/>
    <linearGradient id="mr-m-lehr-g"><stop stop-color="#d7683f"/><stop offset=".5" stop-color="#d9b07a"/><stop offset="1" stop-color="#9fb9c4"/></linearGradient>
    <path d="M104 178V84Q104 72 116 72H302Q312 72 312 84V178Z" fill="#7d8d96"/><path d="M104 88V84Q104 72 116 72H302Q312 72 312 84V88Z" fill="#a3b1b8"/><rect x="104" y="94" width="208" height="56" fill="url(#mr-m-lehr-g)"/><path d="M156 74V92M208 74V92M260 74V92" stroke="#93a2aa" stroke-width="3"/>
    ${[[124, 1.25], [170, 1], [216, 0.7]].map(([x, s]) => `<path d="M${x} 112q${5 * s} -${4 * s} 0 -${7 * s}t0 -${7 * s}M${x + 14} 112q${5 * s} -${4 * s} 0 -${7 * s}t0 -${7 * s}" stroke="#fbe08a" stroke-width="${f(3 * s)}" fill="none" stroke-linecap="round"/>`).join('')}
    ${rollers(133, 86, 320, 8, 25)}
    <linearGradient id="mr-m-lehr-r"><stop stop-color="#efb06a"/><stop offset=".6" stop-color="#cfd9cf"/><stop offset="1" stop-color="${GL}"/></linearGradient><path d="M0 115H320V125H0Z" fill="url(#mr-m-lehr-r)"/><path d="M0 116.500H320" stroke="${WHITE}" stroke-width="2.500" opacity=".75"/>
    <path d="M118 150H132V178H118ZM282 150H296V178H282Z" fill="#53616a"/>
    ${person(62, 214, 1.35, { top: '#4f7fa8', hair: '#3f4a52' })}<path d="M50 162Q50 154 62 154T74 162L78 164H49Z" fill="#e8b93f"/>
    ${tag(54, 84, '600どで でる', 80, 118, 12.5)}${tag(208, 52, 'レア（ながい ろ）', 208, 82, 13)}${arrow(268, 170, 90, 56, '#f3d9a6', 6)}${T(208, 208, 'ゆっくり さます', 14.5)}`);
  add('mr-m-pilkington', '320 236', '1952ねん、イギリスの アラステア・ピルキントンが フロートほうを はつめいした', `
    ${bg(236, '#cdbfa6')}<path d="M0 30H320M0 60H320M0 90H320M0 120H320" stroke="#c0b095" stroke-width="2"/><rect y="180" width="320" height="56" fill="#8f7a62"/><rect y="180" width="320" height="5" fill="#a58f76"/>
    <rect x="146" y="26" width="152" height="70" rx="3" fill="#8a6449"/><rect x="151" y="31" width="142" height="60" fill="#f1e8d3"/>
    ${T(222, 57, '1952ねん', 20, '', 'middle', 700)}${T(222, 79, 'イギリス', 13)}
    <path d="M150 152H164V206H150ZM280 152H294V206H280Z" fill="#53616a"/><path d="M138 130H306V160H138Z" fill="#6d7c86"/><path d="M146 136H298V154H146Z" fill="#a7b2bc"/><path d="M146 136H298V142H146Z" fill="#ced6dc"/><path d="M154 126L172 116H304L288 126Z" fill="${GH}"/><path d="M154 126H288V137H154Z" fill="${GL}"/><path d="M288 126L304 116V127L288 137Z" fill="#92c0d0"/><path d="M178 123L186 118M190 123L198 118" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>
    ${shadow(80, 210, 40, 6, 0.2)}${person(80, 208, 3.6, { top: '#4d5a66', bottom: '#3f4a55', hair: '#6d543f', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L15.500 -18.500" stroke="#424e59" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="17" cy="-18.200" r="1.800" fill="#f3cfae"/>' })}
    <path d="M71 122L80 137L89 122Z" fill="${WHITE}"/><path d="M78 124H82L83.500 140L80 146L76.500 140Z" fill="#a8463a"/>
    ${tag(80, 223, 'ピルキントン', null, null, 13)}${tag(226, 186, 'うかべる ガラス', 226, 132, 13)}`);
  add('mr-m-polish', '320 226', 'さんかセリウムの こなを まぜた えきで こすって よごれを とり、みずで ながす', `
    ${factory(226, 176, '#dbe6e4', '#a9b3ae')}<path d="M0 158H320V176H0Z" fill="#53616a"/>${rollers(158)}
    <path d="M0 138L14 130H320V138Z" fill="${GH}"/><rect y="138" width="320" height="12" fill="${GL}"/><path d="M0 139.500H320" stroke="${WHITE}" stroke-width="2"/>
    <path d="M22 137Q28 129 44 132Q60 127 80 131Q120 126 150 131Q166 128 174 137Z" fill="#e6cf96"/>${[[34, 126], [26, 131], [48, 128], [146, 126], [158, 130], [168, 127]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.600" fill="#c9a95f"/>`).join('')}
    <rect x="90" y="44" width="16" height="46" fill="#7d8d96"/><rect x="90" y="44" width="6" height="46" fill="#a3b1b8"/><path d="M62 90H134Q140 90 140 96V108H56V96Q56 90 62 90Z" fill="#4f7fa8"/><path d="M62 90H134Q139 90 140 95H56Q57 90 62 90Z" fill="#7ba6c9"/><path d="M58 108H138V126Q138 131 132 131H64Q58 131 58 126Z" fill="#e5b844"/><path d="M58 108H138V113H58Z" fill="#f3d27a"/>
    ${arrow(20, 108, -90, 20)}${arrow(176, 108, 90, 20)}
    <path d="M236 0H252V54H236Z" fill="#7d8d96"/><path d="M236 0H242V54H236Z" fill="#a3b1b8"/><path d="M222 54H266L272 66H216Z" fill="#5d6c75"/>${[222, 233, 244, 255, 266].map((x, i) => `<path d="M${x} 68L${x + (i - 2) * 4} 130" stroke="#5f9fc8" stroke-width="4" stroke-linecap="round" stroke-dasharray="12 7" stroke-dashoffset="${i * 5}"/>`).join('')}<path d="M200 138Q206 128 220 131Q244 124 268 131Q286 128 292 138Z" fill="#8cc1dd"/><path d="M300 138Q306 142 304 160M196 140V156" stroke="#8cc1dd" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${tag(98, 26, 'セリウムの こなで こする', null, null, 13)}${tag(238, 197, 'それから みずで ながす', 244, 132, 12.5)}`);
  add('mr-m-tin', '320 226', 'えんかスズの えきを かけて、ぎんが つく あしばを つくる', `
    ${factory(226, 178, '#dfe0e6', '#a9a79f')}<path d="M0 162H320V178H0Z" fill="#53616a"/>${rollers(162, 24)}
    <path d="M0 142L14 128H320V142Z" fill="${GH}"/><rect y="142" width="320" height="12" fill="${GL}"/>
    ${[...Array(13)].map((_, i) => { const x = 12 + i * 25; return `<path d="M${x - 7} 142Q${x - 6} 133 ${x} 133T${x + 7} 142Z" fill="${TIN}"/><path d="M${x - 4} 138Q${x - 3} 135 ${x} 135" stroke="#c9bbde" stroke-width="2" fill="none" stroke-linecap="round"/>`; }).join('')}
    <path d="M22 26H298V38H22Z" fill="#7d8d96"/><path d="M22 26H298V30H22Z" fill="#a3b1b8"/><path d="M40 0H52V26H40ZM268 0H280V26H268Z" fill="#7d8d96"/>
    ${[76, 160, 244].map(x => `<path d="M${x - 4} 62L${x - 38} 130H${x + 38}L${x + 4} 62Z" fill="#cdbfe2" opacity=".45"/><path d="M${x - 6} 38H${x + 6}V48H${x + 10}L${x + 6} 62H${x - 6}L${x - 10} 48H${x - 6}Z" fill="#5d6c75"/><path d="M${x - 10} 48H${x - 3}L${x - 2} 62H${x - 6}Z" fill="#8b9aa3"/>${[[0, 76], [-7, 88], [8, 92], [-14, 106], [1, 104], [15, 110], [-24, 122], [-7, 121], [10, 124], [25, 123]].map(([a, b]) => `<circle cx="${x + a}" cy="${b}" r="2.700" fill="#8f79b5"/>`).join('')}`).join('')}
    ${tag(160, 203, 'スズの えき（あしば）', 162, 138, 14)}`);
})();
