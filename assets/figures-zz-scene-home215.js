// 場面の図 おうちの なか：わがさ・かさの ぬの・かさの れきし
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, drop, person, add } = window.AHA_SCENE;
  const SK = '#f3cfae', SD = '#dfae86', YE = ['#e9cf7c', '#f2dd97', '#e9cf7c', '#e2c56c', '#d3b255', '#c3a048'];
  const f = v => Number(v.toFixed(1)), R = (n, fn) => [...Array(n)].map((_, i) => fn(i)).join('');
  // 水の たま
  const bead = (x, y, r, sc = '#6b5a2c') => `<ellipse cx="${f(x + r * 0.2)}" cy="${f(y + r * 0.95)}" rx="${f(r * 0.85)}" ry="${f(r * 0.25)}" fill="${sc}" opacity=".35"/><circle cx="${x}" cy="${y}" r="${r}" fill="#a9d6ea"/><path d="M${f(x + r * 0.87)} ${f(y - r * 0.5)}A${r} ${r} 0 0 1 ${f(x - r * 0.87)} ${f(y + r * 0.5)}A${f(r * 1.3)} ${f(r * 1.3)} 0 0 0 ${f(x + r * 0.87)} ${f(y - r * 0.5)}Z" fill="#5f9cc0"/><ellipse cx="${f(x - r * 0.35)}" cy="${f(y - r * 0.4)}" rx="${f(r * 0.28)}" ry="${f(r * 0.18)}" fill="#fff"/>`;
  const rain = (a, c = '#7fabc9') => a.map(([x, y]) => drop(x, y, 3, 12, c)).join('');
  // いとの だんめん。coat=みどりの まく
  const yarn = (x, y, r, coat = true) => `${coat ? `<circle cx="${x}" cy="${y}" r="${r + 3.5}" fill="#2e8a63"/><path d="M${f(x - r - 1.5)} ${y}A${r + 1.5} ${r + 1.5} 0 0 1 ${x} ${f(y - r - 1.5)}" stroke="#7cc3a1" stroke-width="1.600" fill="none" stroke-linecap="round"/>` : ''}<circle cx="${x}" cy="${y}" r="${r}" fill="#ecd68c"/><path d="M${f(x + r * 0.8)} ${f(y - r * 0.6)}A${r} ${r} 0 1 1 ${f(x - r * 0.6)} ${f(y + r * 0.8)}A${f(r * 1.25)} ${f(r * 1.25)} 0 0 0 ${f(x + r * 0.8)} ${f(y - r * 0.6)}Z" fill="#c9a94f"/><path d="${[[-0.4, -0.3], [0.1, -0.5], [0, 0], [-0.45, 0.25], [0.4, 0], [0.1, 0.45]].map(([a, b]) => `M${f(x + a * r)} ${f(y + b * r)}h.01`).join('')}" stroke="#a98a3a" stroke-width="${f(r * 0.24)}" stroke-linecap="round"/>`;
  // ひらいた ぬの
  const dome = (x, y, rx, h, n, cs, sc = 0.12) => {
    const px = i => x + rx * Math.sin((i / n - 0.5) * Math.PI), py = i => y + h + rx * 0.09 * Math.cos((i / n - 0.5) * Math.PI), cx = i => f(x + (px(i) - x) * 0.92), cy = f(y + h * 0.21);
    return R(n, i => `<path d="M${x} ${y}Q${cx(i)} ${cy} ${f(px(i))} ${f(py(i))}Q${f((px(i) + px(i + 1)) / 2)} ${f((py(i) + py(i + 1)) / 2 - rx * sc)} ${f(px(i + 1))} ${f(py(i + 1))}Q${cx(i + 1)} ${cy} ${x} ${y}Z" fill="${cs[i % cs.length]}"/>`);
  };
  const hook = (x, y1, y2, w = 4) => `<path d="M${x} ${y1}V${y2}" stroke="#6f7f88" stroke-width="${w}"/><path d="M${x} ${y2 - 10}V${y2}q0 ${w * 2} ${-w * 1.8} ${w * 2}t${-w * 1.8} ${-w * 1.8}" stroke="#8a5a3c" stroke-width="${f(w * 1.4)}" fill="none" stroke-linecap="round"/>`;
  const X = (x, y, r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#c9634e"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}m0 ${-r * 0.8}l${-r * 0.8} ${r * 0.8}" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/>`;
  const OK = (x, y) => `<circle cx="${x}" cy="${y}" r="10" fill="#2e8a63"/><circle cx="${x}" cy="${y}" r="4.500" fill="none" stroke="#fff" stroke-width="2.200"/>`;
  const holdL = (c, x = -11, y = -20) => `<path d="M6 -21L9 -13M-6 -21L${x} ${y}" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/><circle cx="9.200" cy="-12" r="1.800" fill="${SK}"/><circle cx="${x}" cy="${y}" r="2.300" fill="${SK}"/>`;
  const holdR = (c, x = 11, y = -20) => `<path d="M-6 -21L-9 -13M6 -21L${x} ${y}" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/><circle cx="-9.200" cy="-12" r="1.800" fill="${SK}"/><circle cx="${x}" cy="${y}" r="2.300" fill="${SK}"/>`;

  // ---------- わがさ ----------
  {
    const n = 26, p = i => { const t = (i / n - 0.5) * Math.PI; return [160 + 122 * Math.sin(t), 128 - 13 * Math.cos(t)]; };
    let big = '', small = '';
    for (let i = 0; i <= n; i++) { const [x, y] = p(i), mx = 160 + (x - 160) * 0.5, my = 60 + (y - 60) * 0.5 - 5; big += `M160 56Q${f(mx)} ${f(my)} ${f(x)} ${f(y)}`; small += `M160 131L${f(160 + (x - 160) * 0.46)} ${f(56 + (y - 56) * 0.46 - 4)}`; }
    add('um-wagasa', '320 242', 'にほんの わがさを よこから みた え。あかい わしの したに、たけの ほねが なんじゅっぽんも ならぶ。てっぺんの「あたま ろくろ」に ながい おやぼねが あつまり、てもとがわの「てもと ろくろ」に みじかい こぼねが あつまる。ろくろは きで できて いる', `
      ${bg(242, '#d9c7a6')}<path d="M8 0H312V176H8Z" fill="#8a6a4c"/><path d="M14 0H84V170H14ZM90 0H157V170H90ZM163 0H230V170H163ZM236 0H306V170H236Z" fill="#f4ead3"/><path d="M14 42H306M14 100H306M49 0V170M123 0V170M197 0V170M271 0V170" stroke="#c9b18a" stroke-width="2"/>
      <rect y="176" width="320" height="66" fill="#b9bd86"/><path d="M0 176H320V182H0Z" fill="#5f6b48"/>
      <path d="M160 47Q96 70 34 131Q160 100 286 131Q224 70 160 47Z" fill="#d98472"/><path d="M160 51Q98 76 38 128Q160 102 282 128Q222 76 160 51Z" fill="#b9553f"/><path d="M160 51Q222 76 282 128Q224 114 160 114Z" fill="#a84c39"/>
      <path d="${big}" stroke="#ecd6a0" stroke-width="1.500" fill="none"/>
      <path d="${small}" stroke="#b98a4a" stroke-width="1.300"/>
      <path d="M160 40V216" stroke="#b08f48" stroke-width="6"/><path d="M158.500 62V214" stroke="#dcc27c" stroke-width="1.800"/><path d="M157 156h6M157 186h6" stroke="#8a6c30" stroke-width="1.500"/>
      <rect x="150" y="46" width="20" height="13" rx="3" fill="#c08a5a"/><path d="M152 51H168M152 55H168" stroke="#8f6038" stroke-width="1.400"/><path d="M150 47L160 34L170 47Z" fill="#4a3a30"/>
      <rect x="150" y="124" width="20" height="17" rx="3" fill="#c08a5a"/><path d="M152 129H168M152 134H168" stroke="#8f6038" stroke-width="1.400"/>
      <path d="M176 192L214 178L320 170V230L212 218L180 210Z" fill="#4f7fa8"/><path d="M180 210L212 218L320 230V214L210 206Z" fill="#3b6488"/><path d="M152 190Q152 184 160 184L180 188V212L160 214Q152 214 152 206Z" fill="${SK}"/><path d="M153 194H168M152.500 201H168M153 208H168" stroke="${SD}" stroke-width="1.800" stroke-linecap="round"/>
      ${tag(66, 24, 'あたま ろくろ', 152, 52)}${tag(268, 58, 'おやぼね', 232, 91)}${tag(48, 158, 'こぼね', 126, 100)}${tag(258, 154, 'てもと ろくろ', 168, 134)}
      ${T(160, 235, 'たけの ほねが なんじゅっぽんも', 13)}`);
  }

  // ---------- はなれて みる ----------
  add('um-look', '320 244', 'おとなが ひとの いない ほうへ むけて、ながい かさを ゆっくり ひらく。こどもは すこし はなれて よこから みて、あかい したろくろが あがると だいだいの うけぼねが おきあがる ところを みつける。ひとに むけない、ゆびを いれない、の ちゅうい', `
      ${bg(244, '#c9dcc6')}<path d="M0 150Q60 128 130 146T320 138V200H0Z" fill="#a9c7a0"/><path d="M196 98H320V200H196Z" fill="#ecd9c0"/><path d="M186 98L206 74H320V98Z" fill="#9c6a55"/><rect x="214" y="122" width="34" height="78" fill="#8a6449"/><circle cx="242" cy="164" r="2" fill="#e5b844"/><rect x="0" y="198" width="320" height="46" fill="#c9b99b"/>
      ${shadow(122, 213, 40, 5)}${shadow(284, 213, 24, 4)}
      <g transform="translate(54 66) rotate(-20)"><path d="M0 -4C-24 6 -38 28 -42 54Q-28 46 -14 56Q0 50 14 56Q28 46 42 54C38 28 24 6 0 -4Z" fill="#f7dc8c" opacity=".9"/><path d="M0 -4C24 6 38 28 42 54Q28 46 14 56Q14 24 0 -4Z" fill="#e2c56c" opacity=".7"/>
      <path d="M0 -12V96" stroke="#7f8c94" stroke-width="4" stroke-linecap="round"/><path d="M0 88V98q0 9 -8 9t-8 -8" stroke="#8a5a3c" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M0 50L-22 21M0 50L22 21" stroke="#e08a42" stroke-width="4" stroke-linecap="round"/><path d="M0 0Q-28 18 -42 54M0 0Q28 18 42 54" stroke="#4f7fa8" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="-6" y="-5" width="12" height="8" rx="2" fill="#6f7f88"/><rect x="-7" y="44" width="14" height="13" rx="3" fill="#c9634e"/><rect x="-5" y="46" width="3.500" height="10" rx="1.500" fill="#e59d8b"/></g>
      ${person(122, 212, 2.6, { top: '#6a98bd', bottom: '#5a6470', arm: `<path d="M6 -21L-13.500 -21M-6 -21.500L-17.500 -34.500" stroke="#4f7fa8" stroke-width="3.600" stroke-linecap="round"/><circle cx="-14" cy="-21" r="2.300" fill="${SK}"/><circle cx="-18.300" cy="-35.500" r="2.300" fill="${SK}"/>` })}
      ${person(284, 212, 1.75, { top: '#e3aab2', bottom: '#8a5f86', long: true, mouth: 'M-1.300 -27.300a1.300 1.300 0 0 0 2.600 0' })}
      <path d="M268 158Q220 100 80 108" stroke="${WHITE}" stroke-width="2.400" stroke-dasharray="1 6" stroke-linecap="round" fill="none"/>
      <path d="M170 212H252" stroke="#a5532f" stroke-width="3"/><path d="M166 212l10 -6v12zM256 212l-10 -6v12z" fill="#a5532f"/>
      ${X(186, 24)}${tag(255, 24, 'ひとに むけない')}${X(186, 52)}${tag(255, 52, 'ゆびを いれない')}
      ${T(212, 233, 'はなれて みる', 13)}${tag(42, 160, 'したろくろ', 69, 113)}`);

  // ---------- ラベル ----------
  add('umf-label', '320 206', 'かさの ラベルには、きじの そせいを かく。せんいの なまえと その わりあい（たとえば ポリエステル100％）', `
      ${room(206, 172, '#cfdde0', '#c49c70')}<path d="M0 0H320V14H0Z" fill="#b7cacf"/>
      ${shadow(62, 186, 38, 6)}<path d="M36 128H88L83 186H41Z" fill="#7d8f98"/><path d="M66 128H88L83 186H64Z" fill="#657780"/><path d="M60 128L70 160" stroke="#54646c" stroke-width="0"/>
      <path d="M62 34C54 70 47 100 50 134H76C78 100 70 70 62 34Z" fill="#e9cf7c" transform="rotate(180 62 88)"/><path d="M62 142C70 106 79 76 74 42H64Z" fill="#c9a94f"/><path d="M56 42Q54 90 61 136" stroke="#f7e8b4" stroke-width="3" fill="none"/><rect x="49" y="66" width="27" height="8" rx="3" fill="#c3a048"/><circle cx="62" cy="70" r="2.600" fill="${WHITE}"/>
      <path d="M36 128H88L87 140H37Z" fill="#8fa1a9"/><path d="M62 42V28Q62 14 50 14T38 26" stroke="#8a5a3c" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M62 42V32" stroke="#6f7f88" stroke-width="5"/>
      <path d="M62 36Q92 34 122 74" stroke="#a5532f" stroke-width="1.800" fill="none"/>
      <path d="M118 48H306Q310 48 310 52V152Q310 156 306 156H118L104 134V70Z" transform="translate(4 5)" fill="#2a2924" opacity=".16"/><path d="M118 48H306Q310 48 310 52V152Q310 156 306 156H118L104 134V70Z" fill="${WHITE}"/><circle cx="121" cy="76" r="4.500" fill="#cfdde0"/><path d="M62 36Q92 34 121 75" stroke="#a5532f" stroke-width="1.800" fill="none"/>
      <rect x="136" y="58" width="162" height="24" rx="4" fill="#ecd68c"/>${T(217, 75, 'きじの そせい', 14, '', 'middle', 700)}
      ${T(136, 108, 'ポリエステル', 17, '', 'start', 700)}${T(298, 108, '100％', 17, '#a5532f', 'end', 700)}
      <path d="M136 115V119H236V115M250 115V119H298V115" stroke="#7d8f98" stroke-width="1.600" fill="none"/>${T(186, 137, 'せんいの なまえ', 12)}${T(274, 137, 'わりあい', 12)}`);

  // ---------- いとの おりめ ----------
  {
    const V = i => 32 + i * 27, H = i => 26 + i * 27; let v = '', h = '', o = '';
    for (let i = 0; i < 7; i++) { v += `M${V(i)} 8V206`; h += `M18 ${H(i)}H210`; for (let j = 0; j < 7; j++) if ((i + j) % 2) o += `M${V(i)} ${H(j) - 11}v22`; }
    add('umf-fibers', '320 214', 'ぬのを おおきく すると、ポリエステルや ナイロンの ほそい いとが たてと よこに おられて いて、いとと いとの あいだに すきまが ある', `
      ${bg(214, '#b9cdd6')}${cloud(300, 14, 1, '#d3e0e6')}<defs><clipPath id="umf-fibers-c"><circle cx="112" cy="107" r="90"/></clipPath></defs>
      ${rain([[214, 24], [306, 50], [218, 92], [310, 100]])}
      <path d="M262 66L150 26V188Z" fill="${WHITE}" opacity=".4"/>${dome(262, 30, 44, 30, 6, YE, 0.14)}<path d="M262 24V31" stroke="#6f7f88" stroke-width="3" stroke-linecap="round"/>${hook(262, 62, 92, 3)}<circle cx="252" cy="48" r="6" fill="none" stroke="#5a6f80" stroke-width="2.500"/>
      <circle cx="116" cy="112" r="95" fill="#2a2924" opacity=".14"/><circle cx="112" cy="107" r="96" fill="#5a6f80"/>
      <g clip-path="url(#umf-fibers-c)"><rect x="16" y="10" width="196" height="196" fill="#4a6275"/><path d="${v}" stroke="#c9a94f" stroke-width="20"/><path d="${v}" stroke="#dcc06a" stroke-width="13"/><path d="${h}" stroke="#d6b860" stroke-width="20"/><path d="${h}" stroke="#f2dd97" stroke-width="13"/><path d="${o}" stroke="#b8963f" stroke-width="20"/><path d="${o}" stroke="#dcc06a" stroke-width="13"/></g>
      <path d="M40 72Q56 38 90 30" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>
      ${tag(254, 124, 'いと', 194, 107, 13)}${T(262, 152, 'ポリエステルや', 12.5)}${T(262, 169, 'ナイロン', 12.5)}${tag(262, 194, 'すきまが ある', 153.5, 147.5)}`);
  }

  // 上は そら、下は かさの なか
  const inside = (h, y, x = 0, w = 320) => `<rect x="${x}" width="${w}" height="${h}" fill="#b9d0d9"/><rect x="${x}" y="${y}" width="${w}" height="${h - y}" fill="#ecdcc0"/>`;
  // ---------- はっすいと ぼうすい ----------
  add('umf-two', '320 218', 'ぬのの だんめん。ひだり：はっすい。いとの ひょうめんに みずを はじく みどりの うすい まくが ついて いて、すきまは のこる。みずは たまに なる。みぎ：ぼうすい。ぬのの うえを むらさきの まくで おおって すきまを なくす', `
      ${inside(218, 140)}${rain([[20, 60], [128, 64], [34, 92], [186, 62], [302, 66], [142, 100], [178, 98]])}
      ${R(5, i => yarn(16 + i * 32, 140, 11))}
      ${bead(80, 98, 26)}
      ${R(5, i => yarn(178 + i * 32, 140, 12, false))}
      <path d="M190 119Q198 98 238 97T292 119Z" fill="#7fb8d6"/><path d="M200 112Q212 102 238 101" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round" opacity=".8"/>
      <rect x="160" y="118" width="160" height="10" fill="#8f83bf"/><rect x="160" y="118" width="160" height="3" fill="#b9b0dc"/>
      <rect x="157.500" width="5" height="218" fill="#fbf2e0"/>
      ${tag(80, 24, 'はっすい', null, null, 15)}${tag(240, 24, 'ぼうすい', null, null, 15)}${tag(80, 188, 'すきまは のこる', 64, 142, 12.5)}${tag(240, 188, 'まくで ふさぐ', 258, 124, 12.5)}`);

  // ---------- ぼうすいの まく ----------
  add('umf-film', '320 206', 'ぼうすいは、ぬのの ひょうめんを まくで おおって、すきまの ない ように する。はっすいの いとに つける くすりとは べつの じゅしを つかう', `
      ${bg(206, '#a9c3d0')}${rain([[24, 30], [70, 52], [232, 34], [300, 62], [210, 66], [112, 22]], '#6a98bd')}<path d="M0 150H320V206H0Z" fill="#8299a4"/><path d="M22 160H262L306 104V120L268 176H30Z" fill="#2a2924" opacity=".2"/>
      <defs><clipPath id="umf-film-c"><path d="M14 142L62 84H310L262 142Z"/></clipPath></defs><g clip-path="url(#umf-film-c)"><path d="M14 142L62 84H310L262 142Z" fill="#4a6275"/>
      <path d="${R(11, i => `M${26 + i * 23} 142L${74 + i * 23} 84`)}" stroke="#ecd68c" stroke-width="16"/><path d="${R(11, i => `M${32 + i * 23} 142L${80 + i * 23} 84`)}" stroke="#c9a94f" stroke-width="4"/><path d="M26 128H272M40 111H286M53 95H300" stroke="#f2dd97" stroke-width="7"/><path d="M26 132H270M40 115H284M53 98.500H298" stroke="#b8963f" stroke-width="1.600"/></g>
      ${R(11, i => yarn(26 + i * 23, 146, 10.5, false))}
      <path d="M8 138L58 78H252Q226 104 214 138Z" fill="#8f83bf" opacity=".93"/><path d="M8 138L58 78H72L22 138Z" fill="#b9b0dc" opacity=".7"/><path d="M8 138H214V143H8Z" fill="#7468a6"/><path d="M252 78Q226 104 214 138Q228 126 232 112Q236 92 252 78Z" fill="#c9c1e6"/><path d="M252 78Q264 82 254 92Q240 108 232 122Q226 132 214 138Q230 108 252 78Z" fill="#a89dd2"/>
      <ellipse cx="130" cy="110" rx="44" ry="12" fill="#5d5290" opacity=".4"/><path d="M86 107Q92 97 130 96T174 107Q170 118 130 118T86 107Z" fill="#8cc3de"/><path d="M98 104Q112 99 130 99" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round"/>
      ${drop(130, 32, 9, 0, '#5f9cc0')}${arrow(130, 90, 180, 28, WHITE, 7)}${X(154, 76, 9)}
      ${tag(74, 186, 'すきまの ない まく', 52, 124, 13)}${tag(248, 186, 'ぬの', 277, 104, 13)}`);

  // ---------- かんぜんな ぼうすいでは ない ----------
  {
    const p = a => { const t = a * Math.PI / 180; return [f(160 + 250 * Math.sin(t)), f(352 - 250 * Math.cos(t))]; };
    add('umf-not-perfect', '320 206', 'はっすいは、すきまを ふさがずに みずを たまに して はじく かこう。だから かんぜんな ぼうすいでは ない', `
      ${bg(206, '#b3c6d0')}${cloud(36, 24, 1.2, '#93a8b4')}${cloud(170, 14, 1, '#a3b6c0')}${rain([[20, 70], [66, 54], [100, 40], [306, 66], [306, 88]])}
      <path d="M0 158Q160 46 320 158V206H0Z" fill="#ecdcc0"/>
      ${R(11, i => { const [x, y] = p(-37.5 + i * 7.5); return yarn(x, y, 12); })}
      ${bead(134, 65, 19)}<path d="M156 52Q196 30 226 58" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="7 6"/><path d="M232 66L219 59L230 50Z" fill="${WHITE}"/>${bead(247, 80, 13)}${bead(292, 109, 8)}
      ${tag(94, 182, 'すきまは あいた まま', 111.5, 107, 13)}${tag(262, 24, 'たまで はじく', 249, 76, 13)}`);
  }

  // ---------- まるく まとまる ----------
  {
    const M = [[160, 88], [118, 74], [202, 74], [138, 46], [182, 46], [110, 108], [210, 108], [160, 130]];
    const mol = (x, y) => `<circle cx="${x - 6}" cy="${y + 7}" r="4.500" fill="#eaf5fa"/><circle cx="${x + 6}" cy="${y + 7}" r="4.500" fill="#eaf5fa"/><circle cx="${x}" cy="${y}" r="8.500" fill="#3f78a3"/><circle cx="${x - 2.5}" cy="${y - 3}" r="2.400" fill="#9cc8e0"/>`;
    const pull = (a, b) => { const [x1, y1] = M[a], [x2, y2] = M[b], l = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / l, w = (y2 - y1) / l, q = t => `${f(x1 + u * t)} ${f(y1 + w * t)}`, h = (t, s) => `M${f(x1 + u * (t - 5 * s) - w * 4)} ${f(y1 + w * (t - 5 * s) + u * 4)}L${q(t)}L${f(x1 + u * (t - 5 * s) + w * 4)} ${f(y1 + w * (t - 5 * s) - u * 4)}`; return `M${q(14)}L${q(l - 14)}${h(l - 14, 1)}${h(14, -1)}`; };
    add('umf-droplet', '320 226', 'みずの つぶの なかでは、みずの ぶんしどうしが ひっぱりあう。ぬのの ひょうめんの フッソは みずを ひっぱる ちからが よわいので、みずは ひろがらず、まるい たまに まとまる', `
      ${bg(226, '#cfe0e4')}<circle cx="42" cy="46" r="70" fill="#dfebed"/><circle cx="300" cy="100" r="56" fill="#dfebed"/>
      <rect y="152" width="320" height="74" fill="#e2c56c"/><rect y="152" width="320" height="26" fill="#2e8a63"/><rect y="152" width="320" height="4" fill="#6fb894"/><path d="${R(17, i => `M${i * 21 - 8} 226L${i * 21 + 14} 178`)}" stroke="#cdac50" stroke-width="2.400"/>
      <ellipse cx="172" cy="156" rx="62" ry="5" fill="#174f38" opacity=".45"/><path d="M114 153A74 74 0 1 1 206 153Z" fill="#9fd0e6"/><path d="M225 62A74 74 0 0 1 206 153H130Q196 142 225 62Z" fill="#6fadcf"/><path d="M99 62Q108 38 128 28" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="${[[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7]].map(a => pull(...a)).join('')}" stroke="#c9634e" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      ${M.map(a => mol(...a)).join('')}
      ${tag(276, 34, 'まるく', null, null, 13)}${tag(276, 57, 'まとまる', null, null, 13)}${tag(48, 126, 'みずの ぶんし', 104, 106)}
      ${T(160, 171, 'フッソの ひょうめん', 13, '#fff', 'middle', 700)}<rect x="10" y="190" width="300" height="24" rx="12" fill="${WHITE}"/>${T(160, 206.5, 'みずどうしで ひっぱりあう ちからの ほうが つよい', 12)}`);
  }

  // ---------- ころがって おちる ----------
  add('umf-roll', '320 214', 'ななめの ぬのの うえで、まるい たまの みずが ころがって おちる。ぬのに とどまらないので、すきまに しみこむ ひまが ない', `
      ${bg(214, '#aebfca')}${cloud(250, 28, 1.3, '#8fa3ae')}${cloud(150, 16, 0.9, '#9db0ba')}<path d="M190 214V148H222V172H252V140H290V214Z" fill="#98abb6"/>${rain([[176, 56], [214, 66], [296, 74], [270, 104], [120, 30], [304, 130], [236, 44]])}
      <path d="M0 56Q150 78 272 172L262 180Q180 156 120 214H0Z" fill="#e2c56c"/><path d="M0 56Q150 78 272 172L262 180Q160 108 0 88Z" fill="#f2dd97"/><path d="M0 126Q130 136 216 174Q160 184 120 214H0Z" fill="#8f7430"/><path d="M0 146Q110 146 210 173M0 176Q80 156 200 173" stroke="#b9c4c8" stroke-width="3" fill="none"/><path d="M12 138V214" stroke="#6f7f88" stroke-width="7"/><path d="M0 54Q150 76 274 171" stroke="#2e8a63" stroke-width="5" fill="none"/>
      <circle cx="275" cy="175" r="5" fill="#fffdf8"/>
      ${bead(44, 43, 15)}${bead(134, 75, 15)}${bead(216, 118, 15)}
      <path d="M66 42Q90 45 108 53M155 74Q174 82 190 94M236 122Q252 134 262 147" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M116 57L104 57L109 47ZM197 100L185 96L193 87ZM268 154L257 148L266 141Z" fill="${WHITE}"/>
      ${drop(292, 190, 6, 0, '#5f9cc0')}${drop(298, 164, 4.5, 0, '#5f9cc0')}
      ${tag(110, 194, 'とどまらずに ころがる', null, null, 13.5)}`);

  // ---------- しけん 1・2 ----------
  const lab = (h, y) => `${bg(h, '#cfdcd8')}<path d="M0 0H320V${y}H0Z" fill="#d6e2de"/><path d="M0 34H320M0 78H320M0 122H320M60 0V34M160 0V34M260 0V34M10 34V78M110 34V78M210 34V78M310 34V78M60 78V122M160 78V122M260 78V122M10 122V${y}M110 122V${y}M210 122V${y}M310 122V${y}" stroke="#c2d2cd" stroke-width="2"/><rect y="${y}" width="320" height="${h - y}" fill="#8a9ba3"/><rect y="${y}" width="320" height="7" fill="#aebbc1"/>`;
  // 45どの だい。ねもとが (x, y)
  const stand = (x, y) => `<path d="M${x + 84} ${y - 84}V${y}" stroke="#6b7a82" stroke-width="7"/><path d="M${x - 14} ${y - 7}H${x + 106}V${y}H${x - 14}Z" fill="#5d6c75"/><path d="M${x - 2} ${y - 7}L${x + 101} ${y - 110}L${x + 108} ${y - 103}L${x + 12} ${y - 7}Z" fill="#b0835a"/><path d="M${x + 5} ${y - 7}L${x + 104.5} ${y - 106.5}L${x + 108} ${y - 103}L${x + 12} ${y - 7}Z" fill="#8a6449"/><path d="M${x + 9} ${y - 28}L${x + 80} ${y - 99}L${x + 87} ${y - 92}L${x + 16} ${y - 21}Z" fill="#e2c56c"/><path d="M${x + 9} ${y - 28}L${x + 80} ${y - 99}L${x + 83} ${y - 96}L${x + 12} ${y - 25}Z" fill="#f7e8b4"/><path d="M${x + 10} ${y - 31}l9 9M${x + 77} ${y - 98}l9 9" stroke="#5d6c75" stroke-width="5" stroke-linecap="round"/>`;
  add('umf-test1', '320 212', 'はっすいどしけん その1：ぬのを じめんに たいして 45どの かくどで しけんの だいに とりつける', `
      ${lab(212, 168)}${shadow(154, 176, 76, 6)}${stand(104, 174)}
      <path d="M152 167A46 46 0 0 0 139.500 137" stroke="#c9634e" stroke-width="4" fill="none"/>
      <path d="M44 14L96 54L78 82L18 44V14Z" fill="${WHITE}"/><path d="M18 44L78 82L83 74L18 32Z" fill="#dbe5e6"/><path d="M80 60L112 78Q132 76 146 88L142 95Q132 92 124 94L140 106L134 111L112 102Q96 96 74 80Z" fill="${SK}"/><path d="M124 94Q116 94 110 90M112 102Q100 98 90 90" stroke="${SD}" stroke-width="1.800" fill="none" stroke-linecap="round"/>
      ${tag(250, 74, 'ぬの', 178, 85, 14)}${tag(250, 140, '45ど', 152, 152, 15)}`);
  add('umf-test2', '320 236', 'はっすいどしけん その2：うえの じょうろの ような ノズルから、きまった りょうの みずを シャワーの ように かける', `
      ${lab(236, 194)}<path d="M252 24V194" stroke="#6b7a82" stroke-width="7"/><path d="M232 192H274V201H232Z" fill="#5d6c75"/><path d="M168 40H254" stroke="#6b7a82" stroke-width="6"/>
      ${shadow(150, 203, 76, 6)}${stand(100, 200)}
      <path d="M112 14H184L166 50H130Z" fill="#e8f1f3"/><path d="M117 24H179L166 50H130Z" fill="#7fb8d6"/><path d="M117 24H179L177 28H119Z" fill="#b5dbec"/><path d="M150 50H166L184 14H172Z" fill="#5d7f90" opacity=".22"/><rect x="142" y="50" width="12" height="12" fill="#8a9ba3"/><path d="M134 62H162L168 72H128Z" fill="#8a9ba3"/><path d="M128 72H168V76H128Z" fill="#5d6c75"/>
      <path d="M133 80L116 162M139 80L128 150M145 80L141 138M151 80L153 126M157 80L165 113M163 80L177 101" stroke="#6a98bd" stroke-width="2.400" stroke-dasharray="9 5" stroke-linecap="round"/>
      ${bead(131, 145, 4)}${bead(158, 117, 4.5)}${bead(118, 160, 3.5)}<path d="M108 164l-8 -5M170 100l6 -8M112 158l-5 -9" stroke="#6a98bd" stroke-width="2" stroke-linecap="round"/><ellipse cx="96" cy="197" rx="22" ry="4" fill="#9ccbe0"/>
      ${tag(236, 72, 'きまった りょうの みず', 172, 32, 12.5)}${tag(48, 92, 'シャワー', 128, 104, 12.5)}${tag(250, 148, 'ぬの', 160, 122, 12.5)}`);

  // ---------- みほんと くらべる ----------
  {
    const hoop = (x, y, r, wet) => `<circle cx="${x + 2}" cy="${y + 3}" r="${r + 3}" fill="#2a2924" opacity=".16"/><circle cx="${x}" cy="${y}" r="${r + 3}" fill="#b0835a"/><circle cx="${x}" cy="${y}" r="${r}" fill="#f2dd97"/>${wet}`;
    const W = '#5f93b5', dots = (x, y, a) => a.map(([p, q, r]) => `<circle cx="${x + p}" cy="${y + q}" r="${r}" fill="${W}"/>`).join('');
    add('umf-test3', '320 240', 'はっすいどしけん その3：ぬれかたを 1きゅうから 5きゅうの みほんと くらべる。1きゅうは ぜんたいが ぬれる、5きゅうは ほとんど ぬれない。すうじが おおきいほど よく はじく', `
      ${lab(240, 178)}<rect x="5" y="16" width="310" height="126" rx="6" fill="#2a2924" opacity=".12" transform="translate(3 4)"/><rect x="5" y="16" width="310" height="126" rx="6" fill="${WHITE}"/><rect x="5" y="16" width="310" height="7" fill="#7d8f98"/>
      ${hoop(38, 60, 24, `<circle cx="38" cy="60" r="23" fill="${W}"/><path d="M22 54Q30 46 40 48" stroke="#a9d0e2" stroke-width="2.600" fill="none" stroke-linecap="round"/>`)}
      ${hoop(99, 60, 24, `<path d="M76 62A23 23 0 1 1 122 58Q110 66 99 62T76 62Z" fill="${W}"/>`)}
      ${hoop(160, 60, 24, `<path d="M146 50Q152 42 162 45T176 52Q174 60 164 59T146 58Q143 54 146 50Z" fill="${W}"/>`)}
      ${hoop(221, 60, 24, dots(221, 60, [[-7, -8, 4], [8, 4, 3.2], [-2, 12, 2.6]]))}
      ${hoop(282, 60, 24, dots(282, 60, [[4, -4, 2.2]]))}
      ${R(5, i => T(38 + i * 61, 106, `${i + 1}きゅう`, 13.5, '', 'middle', 700))}
      <path d="M28 124H98M222 124H284" stroke="#2e8a63" stroke-width="4" stroke-linecap="round"/><path d="M296 124L282 116V132Z" fill="#2e8a63"/>${T(160, 128.5, 'よく はじく', 14, '#1f6a4a', 'middle', 700)}
      <path d="M0 240V206L30 196L42 222L30 240Z" fill="#e8eeee"/><path d="M24 200Q44 190 56 196L78 198Q82 204 76 208L58 210Q54 226 34 222Z" fill="${SK}"/>${hoop(98, 188, 26, dots(98, 188, [[-8, -9, 4.2], [7, 5, 3.4], [-4, 13, 2.6], [12, -10, 2]]))}<path d="M62 204Q74 200 80 204T76 212L62 214Z" fill="${SK}"/>
      ${tag(222, 208, 'ぬれかたを くらべる', 109, 193, 13)}`);
  }

  // ---------- せんたく 3かい ----------
  add('umf-grade2', '320 214', 'ふくなどに「はっすい（みずを はじきやすい）」と かけるのは、せんたくなどを 3かい くりかえした あとでも、2きゅう いじょうの もの', `
      ${room(214, 172, '#d5dfe6', '#a9b8bd')}<path d="M0 0H320V10H0Z" fill="#c0cdd6"/>
      ${shadow(70, 182, 54, 6)}<rect x="22" y="52" width="96" height="130" rx="7" fill="#f7f8f5"/><path d="M100 52H111Q118 52 118 59V175Q118 182 111 182H100Z" fill="#d6dcdb"/><rect x="22" y="52" width="96" height="22" rx="7" fill="#dfe5e4"/><circle cx="102" cy="63" r="5" fill="#7d8f98"/><rect x="32" y="59" width="30" height="8" rx="2" fill="#7d8f98"/>
      <circle cx="68" cy="122" r="37" fill="#aebbc1"/><circle cx="68" cy="122" r="30" fill="#5d7f90"/><path d="M39 128Q52 118 68 126T97 124A30 30 0 0 1 39 128Z" fill="#9ccbe0"/><path d="M50 116Q58 102 70 108T88 112Q92 124 82 132T58 134Q46 128 50 116Z" fill="#e2c56c"/><path d="M62 112Q72 116 70 130M80 112Q78 120 84 128" stroke="#c3a048" stroke-width="2" fill="none"/><circle cx="48" cy="112" r="4" fill="#fff" opacity=".8"/><circle cx="86" cy="106" r="3" fill="#fff" opacity=".8"/><path d="M46 104Q54 95 64 94" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
      ${num(40, 32, 1)}${next(54, 32)}${num(72, 32, 2)}${next(86, 32)}${num(104, 32, 3)}
      ${arrow(152, 118, 90, 20, '#c97f3e', 9)}
      <path d="M160 24H320" stroke="#8a6449" stroke-width="5"/><path d="M232 42V34q0 -6 -5 -6" stroke="#6f7f88" stroke-width="2.600" fill="none"/><path d="M206 52L232 41L258 52" stroke="#8a6449" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M212 50Q232 62 252 50L284 66L300 128L282 134L272 100V170H192V100L182 134L164 128L180 66Z" fill="#e9cf7c"/><path d="M252 50L284 66L300 128L282 134L272 100V170H244Q252 110 244 56Z" fill="#cdac50"/><path d="M212 50Q232 62 252 50L250 58Q232 70 214 58Z" fill="#b8963f"/>${bead(188, 76, 4)}${bead(280, 84, 4)}${bead(208, 72, 4.5)}${bead(184, 104, 3.5)}${bead(263, 68, 3.5)}
      <rect x="176" y="86" width="132" height="66" rx="5" fill="#2a2924" opacity=".16" transform="translate(2 4)"/><rect x="176" y="86" width="132" height="66" rx="5" fill="${WHITE}"/>${T(242, 106, '2きゅう いじょう', 14, '#1f6a4a', 'middle', 700)}${T(232, 125, '「はっすい」と', 13)}${T(226, 143, 'かける', 13)}${OK(290, 136)}
      ${T(70, 203, 'せんたく 3かい', 14)}`);
  // ---------- おりたたみがさの あめの しけん ----------
  add('umf-rain-test', '320 250', 'こうちけんの テスト（2002ねん）：おりたたみがさに 1じかんに 22ミリの つよい あめを 20ぷんかん ふらせた。つかうときに こまる もれは なかった', `
      ${lab(250, 206)}<path d="M20 0V30M196 0V30" stroke="#6b7a82" stroke-width="6"/><rect x="8" y="24" width="204" height="14" rx="4" fill="#8a9ba3"/><rect x="8" y="24" width="204" height="4" rx="2" fill="#c5d0d4"/>${R(8, i => `<path d="M${18 + i * 25} 38h10l3 6h-16z" fill="#5d6c75"/>`)}
      <path d="${R(15, i => `M${20 + i * 13} ${50 + (i % 3) * 7}v12m0 ${10 - (i % 2) * 2}v${i < 2 || i > 12 ? 60 : 8}`)}" stroke="#6a98bd" stroke-width="2.200" stroke-linecap="round"/><path d="M22 134V196M34 128V196M190 128V196M203 134V196" stroke="#6a98bd" stroke-width="2.200" stroke-dasharray="12 8" stroke-linecap="round"/>
      <path d="M16 207H206L214 222H8Z" fill="#5d6c75"/><path d="M20 209H54L48 218H14ZM170 209H202L208 218H174Z" fill="#9ccbe0"/>
      <path d="M42 130Q112 146 182 130Q170 142 112 144T42 130Z" fill="#8f7430"/><path d="M112 92V206" stroke="#6f7f88" stroke-width="4"/><path d="M112 92V146" stroke="#a9b7bd" stroke-width="7"/><rect x="106" y="170" width="12" height="26" rx="5" fill="#3f4b52"/><path d="M100 207L108 194H116L124 207Z" fill="#6b7a82"/>
      ${dome(112, 88, 74, 42, 8, ['#e9cf7c', '#f2dd97', '#e9cf7c', '#f2dd97', '#e2c56c', '#d8b95e', '#cdac50', '#c3a048'], 0.09)}<path d="M112 80V90" stroke="#6f7f88" stroke-width="5" stroke-linecap="round"/>
      ${bead(80, 104, 5)}${bead(98, 116, 4)}${bead(134, 100, 5)}${bead(158, 118, 4)}${bead(58, 120, 3.5)}<path d="M66 92l-5 -8M112 78l-7 -7M112 78l7 -7M160 94l6 -8" stroke="#6a98bd" stroke-width="2" stroke-linecap="round"/>
      <circle cx="268" cy="108" r="33" fill="#5d6c75"/><circle cx="268" cy="108" r="28" fill="${WHITE}"/><path d="M268 108V83A25 25 0 0 1 289.700 120.500Z" fill="#e8a56c"/><path d="M268 83v5M268 133v-5M243 108h5M293 108h-5" stroke="#7d8f98" stroke-width="2.500"/><path d="M268 108L287 119" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cx="268" cy="108" r="3" fill="${INK}"/>
      ${T(268, 158, '20ぷん', 15, '', 'middle', 700)}${tag(268, 28, '2002ねん', null, null, 13)}${T(266, 58, 'つよい あめ', 13)}
      ${OK(168, 180)}${tag(248, 182, 'こまる もれは なし', null, null, 12)}${T(160, 239, '1じかん 22ミリの あめを 20ぷん', 13.5, '#fff', 'middle', 700)}`);

  // ---------- こすれると しみる ----------
  add('umf-rub', '320 232', 'ながく つかって こすれると、はっすいの くすりの ならびかたが みだれたり、まくが はがれたりして、みずが たまに ならず ひろがって しみる', `
      ${inside(232, 150)}<rect x="160" width="160" height="150" fill="#aab9c1"/><rect x="160" y="150" width="160" height="82" fill="#dfcaa6"/>${rain([[18, 96], [140, 94], [178, 98], [306, 92]])}
      ${dome(80, 46, 40, 24, 6, YE, 0.14)}<path d="M80 40V47" stroke="#6f7f88" stroke-width="3" stroke-linecap="round"/>${bead(66, 56, 3.5)}${bead(88, 55, 4)}${bead(100, 63, 3)}${bead(54, 64, 3)}
      ${dome(240, 46, 40, 24, 6, ['#d8c07a', '#e0cb8c', '#d8c07a', '#cdb568', '#bfa65a', '#ad9450'], 0.14)}<path d="M240 40V47" stroke="#6f7f88" stroke-width="3" stroke-linecap="round"/><path d="M222 58Q232 48 246 54T262 62Q256 70 242 66T222 58Z" fill="#8f7a3c" opacity=".8"/>
      ${R(5, i => yarn(16 + i * 32, 150, 11))}${bead(80, 112, 22)}
      <path d="M188 134Q214 122 242 124T294 136L292 142Q290 164 288 178Q286 186 282 178L276 160H268Q264 172 256 184Q250 188 247 176L244 160H236Q232 176 224 180Q218 182 215 168L212 158Q196 158 190 144Z" fill="#7fb8d6"/>
      ${R(5, i => yarn(178 + i * 32, 150, 12, false))}
      <path d="M167 143A13 13 0 0 1 180 137M199 157A13 13 0 0 1 202 141M229 144A13 13 0 0 1 236 138M280 139A13 13 0 0 1 287 156M319 144A13 13 0 0 0 308 137" stroke="#2e8a63" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M226 120l7 -5M262 116l8 3M206 118l-6 -5" stroke="#2e8a63" stroke-width="4" stroke-linecap="round"/><path d="M212 132Q232 127 254 130" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round" opacity=".8"/>
      <rect x="157.500" width="5" height="232" fill="#fbf2e0"/>
      ${tag(80, 20, 'あたらしい', null, null, 14)}${tag(240, 20, 'こすれた', null, null, 14)}${T(80, 212, 'たまに なる', 14, '', 'middle', 700)}${T(240, 212, 'ひろがって しみる', 14, '', 'middle', 700)}`);

  // ---------- ねつで もどる ----------
  {
    const cl = (x, w) => `<path d="M${x + 8} 122H${x + w}L${x + w - 6} 154H${x}Z" fill="#e9cf7c"/><path d="M${x} 154H${x + w - 6}V159H${x}Z" fill="#c3a048"/><path d="M${x + 6} 130H${x + w - 2}M${x + 4} 146H${x + w - 5}" stroke="#d8bb62" stroke-width="1.500"/>`;
    add('umf-heat', '320 230', 'けんきゅうでは、こすって はっすいが おちた ぬのに ねつを くわえると、はっすいが もどった。ねつを かけるのは おとなが、とりあつかいの ひょうじに したがう', `
      ${room(230, 188, '#ecdccd', '#c9a27c')}<rect x="14" y="18" width="60" height="62" rx="3" fill="${WHITE}"/><rect x="19" y="23" width="50" height="52" fill="#b9d6e2"/><path d="M44 23V75M19 49H69" stroke="${WHITE}" stroke-width="4"/>
      <path d="M82 168L104 196M238 168L216 196" stroke="#8a9ba3" stroke-width="6" stroke-linecap="round"/><path d="M16 116Q4 118 4 142T16 168H290Q318 162 318 142T290 116Z" fill="#7d9fb5"/><path d="M4 142Q4 166 16 168H290Q318 162 318 142V150Q316 172 290 176H16Q4 172 4 142Z" fill="#5a7c92"/>
      ${cl(14, 86)}${cl(116, 84)}${cl(218, 86)}
      <path d="M28 138Q30 128 50 129T86 136Q88 146 66 148T28 138Z" fill="#8f7a3c" opacity=".55"/><path d="M34 137Q38 131 54 132T80 137Q78 143 60 144T34 137Z" fill="#7fb8d6" opacity=".85"/>
      ${bead(240, 134, 7)}${bead(262, 141, 9)}${bead(284, 131, 6.5)}
      <path d="M124 140Q128 112 162 108H192V140Z" fill="#e8eeee"/><path d="M124 140Q126 130 132 123H192V140Z" fill="#c9634e"/><path d="M120 140H194V147H118Z" fill="#7d8f98"/><path d="M142 110Q142 88 156 88H186Q194 88 192 110H184V98H156Q152 98 152 109Z" fill="#a84c39"/>
      <path d="M176 0H238L206 74L178 68Z" fill="#5f9f7f"/><path d="M212 0H238L206 74L196 72Z" fill="#46806a"/><path d="M176 64L206 72L200 88Q194 102 186 102H164Q156 100 158 88L168 78Z" fill="${SK}"/><path d="M168 101V90M177 102V90M186 102V91" stroke="${SD}" stroke-width="1.800" stroke-linecap="round"/>
      <path d="M126 116q-5 -6 0 -12t0 -12M112 116q-5 -6 0 -12t0 -12M206 118q5 -6 0 -12t0 -12" stroke="#c9634e" stroke-width="2.600" fill="none" stroke-linecap="round"/>
      ${next(104, 139)}${next(206, 139)}
      ${tag(132, 66, 'ねつ', 144, 128, 14)}${tag(56, 104, 'はじかない', 56, 134, 13)}${tag(264, 104, 'また はじく', 262, 132, 13)}
      ${T(160, 217, 'ねつを かけるのは おとな', 14, '', 'middle', 700)}`);
  }

  // ---------- ひがさ ----------
  const NV = ['#e4edf2', '#f7fafa', '#e4edf2', '#d3e0e8', '#bccdd8', '#a9bdca'];
  add('umf-parasol', '320 262', 'ひがさを さすと、ひなたに くらべて あつさしすう（WBGT）が 1〜3ど ほど さがり、ぼうしだけの ときより あせの りょうが やく 17パーセント へった', `
      ${bg(262, '#bfe0ea')}${sun(34, 32, 17)}<path d="M62 32h10M34 60v10M54 52l7 7" stroke="#f2cf6b" stroke-width="4" stroke-linecap="round"/>${cloud(264, 28, 1)}<path d="M0 142Q80 118 170 136T320 126V206H0Z" fill="#9cc79a"/>${tree(24, 148, 1.3)}${tree(302, 144, 1.4)}
      <path d="M0 172H320V262H0Z" fill="#ead7a8"/><path d="M0 172H320V177H0Z" fill="#f4e6c2"/><ellipse cx="118" cy="196" rx="70" ry="10" fill="#6d6248" opacity=".42"/>${shadow(248, 196, 22, 4)}
      ${hook(118, 84, 158, 3.6)}
      ${person(98, 194, 2.15, { top: '#e3aab2', bottom: '#5f7f9c', long: true, arm: holdR('#c98792', 9.5) })}
      ${dome(116, 60, 74, 40, 6, NV, 0.12)}<path d="M116 52V62" stroke="#6f7f88" stroke-width="4" stroke-linecap="round"/>
      ${person(248, 194, 2.15, { top: '#6a98bd', bottom: '#8a7f6a', mouth: 'M-1.500 -26.800Q0 -28 1.500 -26.800' })}<path d="M222 120Q236 116 236 106Q248 96 260 106Q260 116 274 120Q248 128 222 120Z" fill="#dcbd78"/><path d="M236 111Q248 116 260 111L260.500 116Q248 121 235.500 116Z" fill="#a84c39"/>
      ${drop(228, 134, 4, 0, '#5f9cc0')}${drop(269, 138, 4.5, 0, '#5f9cc0')}${drop(274, 154, 3.5, 0, '#5f9cc0')}${drop(222, 152, 3.5, 0, '#5f9cc0')}${drop(77, 134, 3.5, 0, '#5f9cc0')}
      ${tag(36, 116, 'ひがさ', 66, 89, 13)}${tag(248, 76, 'ぼうし だけ', 248, 104, 13)}
      ${T(160, 228, 'ひなたより あつさしすう 1〜3ど ひくい', 13)}${T(160, 249, 'ぼうし だけより あせ やく 17％ すくない', 13)}`);

  // ---------- しゃこう ----------
  add('umf-shading', '320 230', 'しゃこうりつは ひざしを さえぎる わりあい。1きゅうしゃこうと かかれた ひがさの ぬのは、メーカーの せつめいで 99.99パーセント いじょうの ひかりを さえぎる', `
      ${bg(230, '#f6e3b0')}<circle cx="40" cy="36" r="60" fill="#faecc4"/>${sun(40, 36, 20)}
      <path d="M0 196H320V230H0Z" fill="#d8c08c"/><path d="M106 196L142 112H320V196Z" fill="#7f8ea6" opacity=".4"/>
      <path d="${[[78, 28, 200, 48], [74, 46, 162, 70], [66, 62, 132, 90], [54, 72, 112, 124], [84, 12, 238, 38]].map(a => `M${a[0]} ${a[1]}L${a[2]} ${a[3]}`).join('')}" stroke="#eeb63c" stroke-width="6" stroke-linecap="round"/><path d="M196 36l-9 -12M158 58l-8 -14M128 78l-13 -8M234 26l-3 -14" stroke="#eeb63c" stroke-width="3.500" stroke-linecap="round"/>
      <path d="M100 150Q128 54 262 40Q292 38 320 48V68Q288 58 262 62Q160 76 122 152Q110 144 100 150Z" fill="#3f5b78"/><path d="M100 150Q128 54 262 40Q292 38 320 48V54Q290 45 262 48Q136 62 106 147Z" fill="#6b8aa8"/><path d="M122 152Q160 76 262 62Q288 58 320 68V76Q288 67 264 71Q172 84 130 150Z" fill="#26313c"/>
      <path d="M282 70V206" stroke="#6f7f88" stroke-width="5"/><path d="M280 122L176 90M284 122L320 100" stroke="#8a9ba3" stroke-width="3"/><rect x="275" y="116" width="14" height="14" rx="3" fill="#6f7f88"/>
      <path d="M172 98L214 152" stroke="#eeb63c" stroke-width="1.300" stroke-dasharray="4 3"/>
      ${person(258, 204, 1.7, { top: '#e3aab2', bottom: '#5f7f9c', long: true, arm: holdR('#c98792', 14, -21) })}
      ${tag(44, 116, 'ひざし', 88, 103, 13)}${tag(152, 174, 'とおるのは 0.01％ いか', 200, 134, 12)}${tag(272, 18, 'さえぎる', 252, 45, 13)}
      ${T(160, 219, '1きゅうしゃこうの ぬの（メーカーの せつめい）', 12)}`);

  // ---------- くらべて みよう ----------
  {
    const OLD = ['#d8c07a', '#e0cb8c', '#d8c07a', '#cdb568', '#bfa65a', '#ad9450'];
    add('umf-look', '320 242', 'あめの ひ、あたらしい かさと ふるい かさを くらべる。あたらしい かさでは あめつぶが まるい たま、ふるい かさでは ぬのに しみて いろが こく なる ところが あるかも。かさは ひとに むけない', `
      ${bg(242, '#c1d0d6')}${cloud(40, 14, 1.1, '#a3b5be')}${cloud(284, 12, 1, '#a3b5be')}<path d="M0 180V96H40V116H76V80H118V122H150V92H196V126H232V84H276V108H320V180Z" fill="#a9bcc6"/><path d="M8 108h22M8 122h22M86 94h22M86 108h22M160 104h26M242 98h22M242 112h22" stroke="#c9d8de" stroke-width="5"/><rect y="178" width="320" height="64" fill="#9aa8ac"/><ellipse cx="160" cy="194" rx="34" ry="5" fill="#b9d3de"/>
      ${rain([[14, 60], [160, 58], [146, 84], [306, 60], [176, 86], [12, 150], [160, 160], [308, 150], [150, 34], [30, 128]], '#6a98bd')}
      ${shadow(78, 206, 28, 4)}${shadow(242, 206, 28, 4)}
      ${hook(88, 96, 170, 3.6)}${hook(232, 96, 170, 3.6)}
      ${person(72, 204, 2, { top: '#6a98bd', bottom: '#4f5f70', arm: holdR('#4f7fa8', 8) })}${person(248, 204, 2, { top: '#5f9f7f', bottom: '#6b5a4a', long: true, arm: holdL('#46806a', -8) })}
      ${dome(84, 54, 66, 48, 6, YE)}${dome(236, 54, 66, 48, 6, OLD)}<path d="M84 46V56M236 46V56" stroke="#6f7f88" stroke-width="4" stroke-linecap="round"/>
      ${bead(64, 70, 6)}${bead(92, 74, 7)}${bead(42, 88, 5)}${bead(118, 84, 6)}${bead(74, 92, 5)}
      <path d="M206 82Q214 66 236 70T268 84Q272 98 252 96T226 98Q204 98 206 82Z" fill="#8f7a3c" opacity=".75"/><path d="M212 90Q220 78 236 82T258 90Q248 94 236 91T212 90Z" fill="#746230" opacity=".7"/>
      <path d="M142 132H178" stroke="#a5532f" stroke-width="3"/><path d="M136 132l10 -6v12zM184 132l-10 -6v12z" fill="#a5532f"/>
      ${tag(84, 26, 'あたらしい かさ')}${tag(236, 26, 'ふるい かさ')}${tag(160, 112, 'くらべる', null, null, 13)}
      ${T(80, 229, 'たまに なる？', 14, '', 'middle', 700)}${T(240, 229, 'しみて こい？', 14, '', 'middle', 700)}`);
  }

  // ================= かさの れきし =================
  // さしかける ひよけ。(x, y) てっぺん
  const shade = (x, y, w, h, c, l, d, fr) => `<path d="M${x - w} ${y + h}Q${x - w * 0.86} ${y + 4} ${x} ${y}Q${x + w * 0.86} ${y + 4} ${x + w} ${y + h}Z" fill="${c}"/><path d="M${x} ${y}Q${x - w * 0.42} ${y + 6} ${x - w * 0.42} ${y + h}H${x - w}Q${x - w * 0.86} ${y + 4} ${x} ${y}Z" fill="${l}"/><path d="M${x} ${y}Q${x + w * 0.5} ${y + 6} ${x + w * 0.5} ${y + h}H${x + w}Q${x + w * 0.86} ${y + 4} ${x} ${y}Z" fill="${d}"/><path d="M${x - w - 1} ${y + h}h${w * 2 + 2}v5h${-w * 2 - 2}z" fill="${fr}"/><path d="${R(9, i => `M${f(x - w + 2 + i * (w * 2 - 4) / 8)} ${y + h + 5}v8`)}" stroke="${fr}" stroke-width="2.600" stroke-linecap="round"/><circle cx="${x}" cy="${y - 1}" r="4.500" fill="${fr}"/>`;
  const robe = (x, y, s, c, d) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 -17L-9.500 -1.500Q0 1 9.500 -1.500L7 -17Z" fill="${c}"/><path d="M3.500 -24L4.500 -.5L9.500 -1.500L7.200 -20Q7 -23.500 5 -24Z" fill="${d}"/></g>`;

  // ---------- ねんぴょう ----------
  {
    const C = ['#ead29a', '#d6cbe0', '#e6c3a4', '#bfd0db', '#cfe0dc', '#e0c2b2', '#c3dde8', '#d5ddb4'];
    const ic = [
      y => `<path d="M118 ${y - 18}H156V${y + 19}H118Z" fill="#c9a56a"/><path d="M144 ${y + 18}V${y - 8}" stroke="#7d5a3a" stroke-width="2"/><path d="M133 ${y - 7}Q134 ${y - 17} 144 ${y - 17}T155 ${y - 7}Z" fill="#8f6a3a"/>${person(129, y + 18, 0.68, { top: '#fbf4e4', bottom: '#fbf4e4', skin: '#b98256', hair: '#3a3230', long: true })}${robe(129, y + 18, 0.68, '#fbf4e4', '#e3d4b4')}<path d="M133 ${y + 5}L144 ${y + 2}" stroke="#b98256" stroke-width="2"/>`,
      y => `<path d="M137 ${y - 14}V${y + 20}" stroke="#7d5a3a" stroke-width="2.600"/>${shade(137, y - 16, 20, 13, '#8f6aa8', '#a98ac0', '#6f4d88', '#e5b844')}`,
      y => `<path d="M137 ${y - 14}V${y + 19}" stroke="#a88a48" stroke-width="3"/><path d="M116 ${y + 4}Q124 ${y - 10} 137 ${y - 17}Q150 ${y - 10} 158 ${y + 4}Q137 ${y + 9} 116 ${y + 4}Z" fill="#c9634e"/><path d="M137 ${y - 17}Q150 ${y - 10} 158 ${y + 4}Q150 ${y + 6} 143 ${y + 6.5}Z" fill="#a84c39"/><path d="M121 ${y - 3}Q137 ${y + 2} 153 ${y - 3}L155 ${y}Q137 ${y + 5} 119 ${y}Z" fill="#f7ead0"/><path d="M137 ${y - 17}L128 ${y + 6}M137 ${y - 17}V${y + 7}M137 ${y - 17}L146 ${y + 6}" stroke="#7d3a2c" stroke-width=".8"/><path d="M134 ${y - 15}L137 ${y - 20}L140 ${y - 15}Z" fill="#4a3a30"/>`,
      y => `${hook(144, y - 8, y + 9, 1.8)}${person(134, y + 20, 0.78, { top: '#8a5a4a', bottom: '#ece2cc', hair: '#e9e4d6', arm: holdR('#6f4538', 11) })}${dome(144, y - 20, 17, 10, 6, ['#6b5a4a', '#806d5a', '#6b5a4a', '#5f4f40', '#52432f', '#463a2c'], 0.14)}`,
      y => `<path d="M113 ${y + 12}H161V${y + 19}H113Z" fill="#6a98bd"/><path d="M137 ${y - 19}V${y + 6}M124 ${y - 12}V${y + 6}M150 ${y - 12}V${y + 6}" stroke="#7d5a3a" stroke-width="1.800"/><path d="M129 ${y - 17}H145Q149 ${y - 8} 145 ${y + 1}H129Q133 ${y - 8} 129 ${y - 17}ZM118 ${y - 11}H128Q131 ${y - 4} 128 ${y + 2}H118Q121 ${y - 4} 118 ${y - 11}ZM147 ${y - 11}H156Q159 ${y - 4} 156 ${y + 2}H147Q150 ${y - 4} 147 ${y - 11}Z" fill="${WHITE}"/><path d="M114 ${y + 5}H161L154 ${y + 15}H121Z" fill="#8a5a3c"/>`,
      y => `<path d="M116 ${y + 18}V${y - 4}L129 ${y - 12}V${y - 4}L142 ${y - 12}V${y - 4}L155 ${y - 12}V${y + 18}Z" fill="#b5654f"/><path d="M146 ${y - 6}V${y - 20}H152V${y - 6}Z" fill="#8f4a38"/><path d="M121 ${y + 2}h7v6h-7zM132 ${y + 2}h7v6h-7zM143 ${y + 2}h7v6h-7z" fill="#f2dfa2"/><path d="M131 ${y + 18}V${y + 11}H141V${y + 18}Z" fill="#6b3a2c"/>`,
      y => `${hook(128, y - 8, y + 11, 1.8)}${dome(128, y - 17, 17, 11, 6, ['#f2fafc', '#e3f1f5', '#f2fafc', '#dcecf1', '#cfe3ea', '#b9d3dd'], 0.16)}<path d="M152 ${y + 14}V${y + 18}" stroke="#4a3a30" stroke-width="5" stroke-linecap="round"/><path d="M147 ${y - 6}H157L158 ${y + 10}H146Z" fill="#4f7fa8"/><path d="M153 ${y - 6}H157L158 ${y + 10}H154Z" fill="#3b6488"/><path d="M146.500 ${y + 1}h11" stroke="${WHITE}" stroke-width="2"/>`,
      y => `<rect x="116" y="${y - 18}" width="17" height="37" fill="#6a98bd"/><rect x="140" y="${y + 1}" width="17" height="18" fill="#c9634e"/>${hook(125, y - 7, y + 10, 1.5)}${dome(125, y - 13, 7, 7, 4, ['#f2fafc', '#dcecf1', '#cfe3ea', '#b9d3dd'], 0.16)}<path d="M148.500 ${y + 5}V${y + 17}" stroke="#f7ead0" stroke-width="1.500"/><path d="M142 ${y + 11}L148.500 ${y + 4}L155 ${y + 11}Z" fill="#f7ead0"/>`];
    const rows = [['4000ねんまえ', 'エジプトの おうひの はかに', 'ひよけを もつ かかり'], ['6せいき', 'にっぽんに「きぬがさ」'], ['1700ねんごろ', 'えどの まちの ひとが', 'わがさを つかう'], ['1750ねんだい', 'ロンドンで ハンウェイが', 'あめの ひに かさ'], ['1859ねん', 'ようがさの ゆにゅうが', 'はじまる'], ['1881ねん', 'とうきょうに ようがさの', 'こうじょう'], ['1950ねんだい', 'ビニールがさ、', 'おりたたみがさ'], ['1955〜64ねん', 'ようがさが わがさを ぬく']];
    add('umh-timeline', '320 400', 'かさの れきしの ねんぴょう。4000ねんまえ エジプトの ひよけ、6せいき にっぽんに きぬがさ、1700ねんごろ えどの わがさ、1750ねんだい ロンドンの ハンウェイ、1859ねん ようがさの ゆにゅう、1881ねん とうきょうに こうじょう、1950ねんだい ビニールがさと おりたたみがさ、しょうわ30ねんだいに ようがさが わがさを ぬく', `
      ${C.map((c, i) => `<rect y="${i * 50}" width="320" height="50" fill="${c}"/>`).join('')}<path d="M104 25V375" stroke="#8a6449" stroke-width="3"/>
      ${rows.map((r, i) => { const y = i * 50 + 25; return `<circle cx="104" cy="${y}" r="5.500" fill="${WHITE}"/><circle cx="104" cy="${y}" r="3.500" fill="#c9634e"/>${ic[i](y)}${T(95, y + 4.5, r[0], 12.5, '', 'end', 700)}${r[2] ? T(165, y - 3, r[1], 11.5, '', 'start') + T(165, y + 14, r[2], 11.5, '', 'start') : T(165, y + 5, r[1], 11.5, '', 'start')}`; }).join('')}`);
  }

  // ---------- おうさまに さしかける ----------
  add('umh-king', '320 244', 'むかしの かさは、おうさまの あたまの うえに かかりの ひとが さしかける ひよけ。じぶんで もたずに さしかけて もらうのが えらさの しるし', `
      ${bg(244, '#f2d9a0')}${sun(36, 36, 18)}<path d="M66 34h10M58 58l8 8M36 66v10" stroke="#eebf4c" stroke-width="4" stroke-linecap="round"/>
      <path d="M0 116H40V96H92V116H150V104H206V116H320V170H0Z" fill="#e3bd7c"/><path d="M18 170V136Q18 126 28 126T38 136V170ZM58 170V126Q58 114 68 114T78 126V170Z" fill="#c79c5c"/><path d="M262 54H320V172H262Z" fill="#dcae6c"/><path d="M256 44H320V58H256ZM256 162H320V172H256Z" fill="#c08a50"/><path d="M276 60V160M294 60V160M312 60V160" stroke="#eac594" stroke-width="5"/>
      <rect y="168" width="320" height="76" fill="#cf9f60"/><path d="M58 196H250V214H58Z" fill="#b27f45"/><path d="M58 192H250V198H58Z" fill="#edcd97"/><path d="M96 192H172V197H96Z" fill="#c9634e"/>
      ${shadow(134, 193, 30, 4)}${shadow(208, 193, 22, 4)}
      <path d="M196 158L139 46" stroke="#7d5a3a" stroke-width="4.500" stroke-linecap="round"/>${shade(138, 42, 58, 26, '#c9634e', '#d98472', '#a84c39', '#e5b844')}
      ${person(134, 192, 2.05, { top: '#8f6aa8', bottom: '#8f6aa8', skin: '#d9a57a', hair: '#3a3230' })}${robe(134, 192, 2.05, '#8f6aa8', '#6f4d88')}<path d="M116 180Q134 187 152 180L153 187Q134 194 115 187Z" fill="#e5b844"/><path d="M118 142Q134 156 150 142L147 137Q134 146 121 137Z" fill="#e5b844"/><path d="M117 116L115 98L124 105L134 93L144 105L153 98L151 116Q134 109 117 116Z" fill="#e5b844"/><circle cx="134" cy="106" r="3" fill="#c9634e"/>
      ${person(208, 192, 1.7, { top: '#e8d8b8', bottom: '#e8d8b8', skin: '#c9925f', hair: '#3a3230', arm: `<path d="M6 -21L-5.500 -15.500M-6 -21L-12.500 -29" stroke="#cdb88e" stroke-width="3.600" stroke-linecap="round"/><circle cx="-6.500" cy="-18" r="0" fill="none"/><circle cx="-13.500" cy="-30.500" r="2.500" fill="#c9925f"/>` })}${robe(208, 192, 1.7, '#e8d8b8', '#cdb88e')}<path d="M196 162H220V167H195Z" fill="#4f7fa8"/><circle cx="197" cy="160" r="4.200" fill="#c9925f"/>
      ${tag(96, 224, 'おうさま', 126, 184, 13)}${tag(238, 224, 'かかり', 212, 182, 13)}${tag(244, 24, 'えらさの しるし', 186, 57, 13)}`);

  // ---------- うきぼり ----------
  // かげを さきに まとめて おく
  const relief = (a, sh, dx = 2.5) => `<path transform="translate(${dx} 3)" d="${a.map(v => v[0]).join('')}" fill="${sh}"/>${a.map(([d, c]) => `<path d="${d}" fill="${c}"/>`).join('')}`;
  add('umh-egypt', '320 240', 'エジプトの ネフェル おうひの はかの うきぼり（きげんぜん 2051〜2030ねんごろ）には、ひよけを もつ おんなの かかりが ほられて いる', `
      ${bg(240, '#9c7a4c')}<path d="M0 0H320V204H0Z" fill="#c9a56a"/><path d="M0 0H36V204H0ZM284 0H320V204H284Z" fill="#a98450"/><path d="M36 0H46V204H36Z" fill="#8a6a3e"/><path d="M46 16H284V196H46Z" fill="#e6cd98"/><path d="M46 100H284M130 16V100M212 100V196M96 100V196M230 16V100" stroke="#d3b57c" stroke-width="1.800"/>
      <path d="M46 16H284V30H46Z" fill="#d3b27a"/><path d="${R(17, i => `M${50 + i * 14} 18h8v10h-8z`)}" fill="#b5654f" opacity=".55"/><path d="${R(16, i => `M${59 + i * 14} 18h4v10h-4z`)}" fill="#4f7fa8" opacity=".55"/><path d="M46 188H284V196H46Z" fill="#b08a52"/>
      <g transform="translate(140 187) scale(1.420)">
      ${relief([
        ['M38 -8L40.500 -8L46.500 -92H43.500Z', '#a87c4a'],
        ['M23 -86Q24 -106 45 -107T67 -86Q45 -80 23 -86Z', '#d9a862'],
        ['M-6 -8V-1Q3 -2 9 0Q10 -3 1 -8ZM5 -8V-1Q14 -2 20 0Q21 -3 12 -8Z', '#b98256'],
        ['M-15 -67Q-22 -56 -20 -42L-18 -32L-14 -33L-15 -44Q-14 -54 -8 -60Z', '#b98256'],
        ['M-14 -68Q0 -72 13 -68L9 -46Q12 -30 14 -8H-10Q-12 -30 -9 -46Z', '#f7ecd2'],
        ['M8 -68Q15 -68 18 -60L27 -51L40 -61L44 -58L30 -43Q25 -40 21 -44L9 -59Z', '#c08a5c'],
        ['M-4 -78H5V-67Q0 -65 -5 -67Z', '#b98256'],
        ['M-4 -92Q8 -96 10 -87L13.500 -82L10.500 -80.500L11 -76Q8 -72 0 -74Z', '#c08a5c'],
        ['M10 -89Q8 -100 -4 -98Q-14 -95 -14 -80L-15 -63Q-9 -60 -4 -63L-2 -78L1 -86Z', '#4a3d34']], '#ab8a55')}
      <path d="M-14 -68Q0 -62 13 -68L12 -63Q0 -57 -13 -63Z" fill="#4f7fa8"/><path d="M9 -46Q12 -30 14 -8H7Q8 -30 5 -46Z" fill="#dccba4"/><path d="M4 -85.500Q7 -87.500 10 -85.500" stroke="#3a3230" stroke-width="1.200" fill="none"/><circle cx="7" cy="-85" r="1.100" fill="#3a3230"/><path d="M-12 -90V-66M-8 -94V-64M-4 -96V-76" stroke="#6b5a4c" stroke-width="1"/>
      <path transform="translate(14 -2)" d="M31 -104V-82M20 -101L22 -82M42 -101L40 -82M13 -94L15 -83M49 -94L47 -83" stroke="#a5532f" stroke-width="1.300"/><path transform="translate(14 -2)" d="M9 -86Q31 -80 53 -86V-83Q31 -77 9 -83Z" fill="#4f7fa8"/><circle cx="42.500" cy="-60" r="3.200" fill="#c08a5c"/></g>
      <path d="M264 146v26M258 152q6 -10 12 0M258 178h12" stroke="#b08a52" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M66 118q8 -8 16 0t-16 0M74 130v22M66 140h16M66 162h18M66 168h18" stroke="#b08a52" stroke-width="2.600" fill="none" stroke-linecap="round"/>
      ${tag(250, 122, 'ひよけ', 214, 50, 13)}${T(160, 227, 'いしの かべに ほった え（やく 4000ねんまえ）', 13, '#fff', 'middle', 700)}`);

  add('umh-nimrud', '320 244', 'アッシリアの みやこ ニムルドの いしの パネル（きげんぜん 875〜860ねん）。かりの あとの いわいで、ひがさを もち やづつも せおった ひとは、おうさまの ゆみを もつ かかり', `
      ${bg(244, '#5f6b74')}<path d="M0 206H320V244H0Z" fill="#4a555d"/><rect x="14" y="10" width="292" height="196" fill="#8b8576"/><rect x="18" y="12" width="284" height="188" fill="#cfc6b0"/><path d="M18 12H302V18H18Z" fill="#e2dac6"/><path d="M18 184H302V200H18Z" fill="#b5ab93"/><path d="M18 184H302V187H18Z" fill="#e2dac6"/><path d="M276 18l-8 26l10 22l-6 20M34 184l8 -20l-6 -16" stroke="#aea48c" stroke-width="1.600" fill="none"/>
      <g transform="translate(118 185) scale(-1.100 1.100)">
      ${relief([
        ['M-6 -6V-1Q4 -2 10 0Q12 -3 2 -6ZM6 -6V-1Q15 -2 21 0Q23 -3 13 -6Z', '#d9cfb8'],
        ['M-13 -67Q0 -72 12 -67L10 -44Q13 -26 15 -6H-12Q-15 -28 -10 -44Z', '#e6ddc8'],
        ['M-12 -66Q-20 -54 -16 -42L-2 -38L-1 -43L-10 -46L-6 -58Z', '#dbd1ba'],
        ['M8 -67Q14 -66 17 -58L22 -50L30 -60L34 -57L25 -43Q21 -40 17 -45L9 -56Z', '#dbd1ba'],
        ['M-4 -92Q8 -96 10 -88L14 -83L11 -81L11 -76Q6 -72 0 -74Z', '#e6ddc8'],
        ['M-4 -80Q4 -84 11 -79L13 -62Q7 -56 1 -61Z', '#a2967c'],
        ['M9 -91L-4 -91Q-15 -90 -15 -76Q-14 -68 -7 -68Q-2 -72 -2 -84Z', '#a2967c'],
        ['M-6 -91L-3 -105Q0 -107 1 -112Q3 -107 6 -105L11 -91Z', '#d9c48e'],
        ['M24 -62H40Q39 -54 32 -54T24 -62Z', '#d9c48e']], '#a1977f')}
      <path d="M-6 -91H11V-95H-5Z" fill="#b89a58"/><circle cx="6.500" cy="-86" r="1.300" fill="#4a4436"/><path d="M2 -76H12M2 -71H12.500M2 -66H12.500M-13 -84H-5M-14 -78H-4M-13 -73H-5" stroke="#857a62" stroke-width="1.200"/><path d="M-10 -44Q0 -40 10 -44V-39Q0 -35 -10 -39Z" fill="#b89a58"/><path d="M-13 -14H14M10 -44Q-4 -26 -9 -14" stroke="#b5a98c" stroke-width="2" fill="none"/><path d="${R(9, i => `M${-11 + i * 3} -13v6`)}" stroke="#b5a98c" stroke-width="1.300"/></g>
      <g transform="translate(222 185) scale(-1.120 1.120)">
      ${relief([
        ['M-17 -36L-27 -72L-18 -75L-9 -40Z', '#b89a58'],
        ['M-6 -6V-1Q4 -2 10 0Q12 -3 2 -6ZM6 -6V-1Q15 -2 21 0Q23 -3 13 -6Z', '#d9cfb8'],
        ['M21 -41L24 -38.500L89 -122L86 -124Z', '#a88a54'],
        ['M-12 -66Q0 -70 12 -66L10 -44L13 -6H-11L-9 -44Z', '#ddd3bd'],
        ['M8 -66Q14 -65 18 -57L25 -50L31 -56L35 -52L27 -43Q23 -41 19 -45L9 -56Z', '#cfc4aa'],
        ['M-4 -91Q8 -95 10 -87L14 -82L11 -80L10 -74Q5 -70 -1 -73Z', '#e6ddc8'],
        ['M10 -88Q7 -98 -4 -96Q-14 -92 -14 -76Q-13 -69 -7 -69Q-2 -72 -1 -83Z', '#a2967c']], '#a1977f', -2.5)}
      <path d="M-26 -74l-3 -9M-22.500 -75l-2 -9M-19 -76l-1 -9" stroke="#857a62" stroke-width="2.400" stroke-linecap="round"/><path d="M-24.500 -64L-16 -67M-20 -48L-12 -51M12 -66L-10 -46" stroke="#857a62" stroke-width="2" /><path d="M-16 -64Q-6 -30 -20 -16" stroke="#8f7440" stroke-width="3" fill="none"/><path d="M-16 -64L-20 -16" stroke="#8f8468" stroke-width="1"/><circle cx="6.500" cy="-84.500" r="1.300" fill="#4a4436"/><path d="M-10 -14H12M-9 -44H10" stroke="#b5a98c" stroke-width="2.600"/><circle cx="31" cy="-51" r="3" fill="#cfc4aa"/></g>
      <path d="M103 58Q106 34 158 32T213 58Q158 70 103 58Z" transform="translate(-34 4) scale(1 .82) translate(2 4)" fill="#a1977f"/><path d="M69 51.500Q72 32 124 30T179 51.500Q124 61 69 51.500Z" fill="#d9c48e"/><path d="M124 30Q179 32 179 51.500Q166 55 150 56Q146 38 124 30Z" fill="#b89a58"/><path d="${R(11, i => `M${72 + i * 10.4} ${f(53 + Math.sin(i / 10 * Math.PI) * 4)}v8`)}" stroke="#a88a54" stroke-width="2.600" stroke-linecap="round"/><path d="M124 30V22" stroke="#a88a54" stroke-width="4" stroke-linecap="round"/><path d="M155 57L160 66" stroke="#a88a54" stroke-width="0"/>
      ${tag(52, 160, 'おうさま', 104, 150, 12.5)}${tag(272, 72, 'やづつ', 247, 122, 13)}${tag(212, 32, 'ひがさ', 172, 46, 13)}${T(160, 229, 'やく 2900ねんまえの いしの パネル', 14, '#fff', 'middle', 700)}`);

  // ---------- かさと みの ----------
  {
    const kasa = `<path d="M-23 -33Q-10 -42 0 -54Q10 -42 23 -33Q0 -27 -23 -33Z" fill="#dcbd78"/><path d="M0 -54Q10 -42 23 -33Q14 -30.500 5 -30Q6 -44 0 -54Z" fill="#b8944c"/><path d="M-7 -47Q0 -45 7 -47M-13 -40.500Q0 -37 13 -40.500M-18.500 -35.500Q0 -31 18.500 -35.500" stroke="#a5813f" stroke-width=".9" fill="none"/>`;
    const st = (y, w1, w2, h, c) => `<path d="M${-w1} ${y}Q0 ${y - 3} ${w1} ${y}L${w2} ${y + h}${R(12, i => `L${f(w2 - (i + 0.5) * w2 / 6)} ${y + h + (i % 2 ? 1.5 : 3.5)}`)}L${-w2} ${y + h}Z" fill="${c}"/>`;
    const lines = (y, w1, w2, h) => `<path d="${R(7, i => `M${f(-w1 + 1 + i * (w1 - 1) / 3)} ${y + 1}L${f(-w2 + 2 + i * (w2 - 2) / 3)} ${y + h}`)}" stroke="#9c7d3c" stroke-width=".8"/>`;
    const man = (x, y, s, o) => `<g>${person(x, y, s, { top: '#6a7f8c', bottom: '#5a6a72', hair: '#3a3230', ...o })}<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8.500 -33Q-7 -23 -1 -22.500M8.500 -33Q7 -23 1 -22.500" stroke="#a84c39" stroke-width=".9" fill="none"/>${st(-16, 10, 13.5, 9, '#a98a45')}${lines(-14, 10, 13, 8)}${st(-23, 7.5, 13, 10, '#c8a45c')}${lines(-22, 7, 12, 9)}<path d="M-6 -23Q0 -19.500 6 -23L5 -21Q0 -17.500 -5 -21Z" fill="#8a6c30"/><g transform="translate(0 -2.500)">${kasa}</g></g></g>`;
    add('umh-kasamino', '320 238', 'かさが ない ころの あめよけ。あたまに かぶる かさと、くさや わらで あんだ みのを からだに まとう', `
      ${bg(238, '#b4c4c6')}${cloud(70, 24, 1.4, '#93a6ab')}${cloud(236, 18, 1.2, '#9fb1b5')}<path d="M0 122Q50 70 104 108T214 92T320 116V170H0Z" fill="#94aca6"/><path d="M0 142Q90 118 180 138T320 134V180H0Z" fill="#84a184"/>
      <path d="M0 158H320V238H0Z" fill="#93ab72"/><path d="M0 170H84L30 238H0ZM238 170H320V238H296Z" fill="#8fb4be"/><path d="M96 158H214L268 238H52Z" fill="#c0a478"/><path d="M96 158H112L78 238H52ZM202 158H214L268 238H244Z" fill="#a98c60"/>
      <path d="${[[14, 190], [38, 184], [60, 178], [10, 218], [32, 210], [262, 182], [284, 190], [306, 184], [298, 212], [314, 222]].map(([x, y]) => `M${x} ${y}q-4 -8 -6 -12M${x} ${y}v-15M${x} ${y}q4 -8 6 -12`).join('')}" stroke="#5f8f5f" stroke-width="2.400" fill="none" stroke-linecap="round"/>
      ${rain([[26, 60], [54, 92], [82, 56], [92, 128], [22, 126], [212, 52], [240, 76], [292, 48], [306, 100], [230, 120], [120, 38], [196, 150], [300, 150], [60, 150]], '#6a98bd')}
      ${shadow(158, 226, 50, 7)}${man(158, 224, 3.3, {})}
      <path d="M100 100l-5 -7M106 96l-2 -8M210 98l5 -7M160 46l-5 -7M166 46l5 -7" stroke="#6a98bd" stroke-width="2" stroke-linecap="round"/>
      ${tag(262, 64, 'かさ（かぶる）', 186, 86, 13)}${tag(266, 142, 'みの', 188, 166, 14)}`);
  }

  // ---------- きぬがさ ----------
  add('umh-kinugasa', '320 238', '6せいきの なかごろ、くだらの おうから にっぽんに おくられた「きぬがさ」。ぎしきや がいしゅつの とき、てんのうや くげの あたまの うえに けらいが さしかけた', `
      ${bg(238, '#cfe0dc')}${cloud(150, 26, 1)}<path d="M0 108Q22 88 48 104T104 108Z" fill="#9cb8b4"/><path d="M0 106H140V188H0Z" fill="#7fb0c6"/><path d="M10 122q8 -4 16 0t16 0M84 120q8 -4 16 0t16 0M20 170q8 -4 16 0t16 0" stroke="#b9d8e4" stroke-width="2.400" fill="none" stroke-linecap="round"/>
      <path d="M120 238Q104 190 134 150Q150 112 200 108T320 96V238Z" fill="#a9c08a"/><path d="M0 192Q60 180 116 196L122 238H0Z" fill="#d8c79a"/><path d="M116 206Q200 186 320 192V238H112Z" fill="#cdb98a"/>
      <path d="M262 96H320V170H262Z" fill="#c99a6c"/><path d="M262 118H320M284 96V170M306 96V170" stroke="#a5532f" stroke-width="4"/><path d="M246 98Q270 88 280 70H320V98Z" fill="#8a6f4c"/><path d="M250 96Q272 86 282 70" stroke="#b59a68" stroke-width="3" fill="none"/>
      <path d="M56 142V74" stroke="#7d5a3a" stroke-width="3.500"/><path d="M30 82Q56 76 82 82L78 128Q56 122 34 128Z" fill="#f0e2c0"/><path d="M58 79Q72 79 82 82L78 128Q68 124 58 124Z" fill="#d9c493"/><path d="M31 93H81M32 105H80M33 117H79" stroke="#b59a68" stroke-width="1.600"/><path d="M12 136L24 144H92L104 132L94 162H26Z" fill="#a8704a"/><path d="M24 144H92L104 132L100 145H16Z" fill="#c08a5c"/><path d="M18 164q9 -5 18 0t18 0t18 0t18 0" stroke="#e3f0f4" stroke-width="3" fill="none" stroke-linecap="round"/>${arrow(134, 134, 78, 18, '#c9634e', 7)}
      ${shadow(186, 209, 24, 4)}${shadow(246, 209, 22, 4)}
      <path d="M238 178L190 62" stroke="#7d5a3a" stroke-width="4" stroke-linecap="round"/>${shade(188, 56, 50, 24, '#c9634e', '#d98472', '#a84c39', '#e5b844')}
      ${person(186, 208, 1.95, { top: '#8f6aa8', bottom: '#8f6aa8', hair: '#3a3230' })}${robe(186, 208, 1.95, '#8f6aa8', '#6f4d88')}<path d="M178 161L186 172L194 161" stroke="${WHITE}" stroke-width="3.500" fill="none"/><path d="M172 176H200V182H171Z" fill="#e5b844"/><path d="M168 152q-3 6 1 10M204 152q3 6 -1 10" stroke="#3a3230" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M172 134Q186 126 200 134L199 128H194L193 120H179L178 128H173Z" fill="#e5b844"/>
      ${person(246, 208, 1.75, { top: '#7f9a86', bottom: '#f0e8d4', hair: '#3a3230', arm: `<path d="M6 -21L-4.500 -15M-6 -21L-10.500 -28" stroke="#647f6c" stroke-width="3.600" stroke-linecap="round"/><circle cx="-11.500" cy="-30" r="2.500" fill="${SK}"/>` })}<path d="M236 182H256L257 188H235Z" fill="#b5654f"/><circle cx="236" cy="177" r="4.200" fill="${SK}"/><path d="M230 158q-2 5 1 8M262 158q2 5 -1 8" stroke="#3a3230" stroke-width="5" stroke-linecap="round"/><path d="M237 197h7M248 197h7" stroke="#b5654f" stroke-width="2"/>
      ${tag(57, 212, 'くだら から', 57, 154, 13)}${tag(262, 34, 'きぬがさ', 224, 72, 14)}${T(216, 230, 'けらいが さしかける', 12.5)}`);

  // ---------- からかさ ----------
  {
    const cx = 262, cy = 118, r = 40, q = a => `${f(cx + r * Math.cos(a))} ${f(cy + r * Math.sin(a))}`, A = i => i / 24 * Math.PI * 2;
    add('umh-karakasa', '320 236', 'へいあんじだいの ほんに「からかさ」ということばが でて くる。むろまちじだいの しょくにんの えには、かさに かみを はる しょくにんが いる', `
      <rect width="160" height="236" fill="#e3d3b4"/><rect y="162" width="160" height="74" fill="#c4a878"/><path d="M0 8H160V66H0Z" fill="#b9bd86"/><path d="${R(11, i => `M0 ${12 + i * 5}H160`)}" stroke="#a3a870" stroke-width="1.200"/><path d="M0 62H160V68H0ZM24 8h6V66h-6zM130 8h6V66h-6z" fill="#8f5f7a"/>
      <path d="M10 188Q14 148 44 136H56Q84 150 92 188Q50 202 10 188Z" fill="#c9634e"/><path d="M14 188Q20 152 46 140L48 194Q28 194 14 188Z" fill="#e3aab2"/><path d="M8 192Q12 150 40 138Q20 160 20 196Z" fill="#8f6aa8"/><path d="M94 192Q88 150 60 138Q80 160 80 196Z" fill="#5f9f7f"/><path d="M36 138L50 158L64 138" stroke="${WHITE}" stroke-width="4" fill="none"/><path d="M39 138L50 154L61 138" stroke="#e5b844" stroke-width="2.500" fill="none"/>
      <path d="M31 118Q28 150 22 184H30Q36 160 36 130ZM69 118Q71 146 73 168H67Q64 150 64 130Z" fill="#2f2a28"/>${person(50, 178, 1.95, { top: '#c9634e', long: true, legs: false, hair: '#2f2a28', arm: ' ' }).replace(/<path d="M-5 -24H5Q7[^>]*>/, '')}
      <path d="M58 172Q72 160 88 166L92 178Q74 186 58 180Z" fill="#c9634e"/><path d="M80 164L92 168L90 178L80 179Z" fill="#e3aab2"/>
      <path d="M86 108L118 114L150 104V174L118 184L86 178Z" fill="#8f5f7a"/><path d="M89 104Q106 102 118 111Q132 102 148 101V169Q132 170 118 179Q106 171 89 173Z" fill="${WHITE}"/><path d="M118 111Q132 102 148 101V169Q132 170 118 179Z" fill="#f1e6cb"/><path d="M96 112V164M103 112V158M110 116V168" stroke="#b5aa95" stroke-width="1.600" stroke-dasharray="7 3 4 3"/>
      ${['か', 'ら', 'か', 'さ'].map((c, i) => T(133, 120 + i * 15, c, 14, '#8c4030', 'middle', 700)).join('')}<ellipse cx="91" cy="172" rx="5" ry="4" fill="${SK}"/>
      <rect x="160" width="160" height="236" fill="#d5c9b0"/><path d="M160 14H320V26H160Z" fill="#8a6a4c"/><path d="M176 26H188V168H176Z" fill="#8a6a4c"/><rect x="160" y="162" width="160" height="74" fill="#b08a5e"/><path d="M160 176H320M160 206H320" stroke="#9c774c" stroke-width="1.600"/>
      <ellipse cx="${cx + 4}" cy="170" rx="42" ry="6" fill="#2a2924" opacity=".18"/><path d="M${cx} ${cy}L306 172" stroke="#8a6c30" stroke-width="4"/>
      <path d="${R(24, i => `M${cx} ${cy}L${q(A(i))}`)}" stroke="#a5813f" stroke-width="1.700"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#a5813f" stroke-width="1.400"/><circle cx="${cx}" cy="${cy}" r="${r * 0.55}" fill="none" stroke="#a5813f" stroke-width="1"/>
      <path d="M${cx} ${cy}L${q(A(9))}A${r} ${r} 0 0 1 ${q(A(21))}Z" fill="#fbf2da" opacity=".95"/><path d="${R(11, i => `M${cx} ${cy}L${q(A(10 + i))}`)}" stroke="#dcc9a0" stroke-width="1.400"/><circle cx="${cx}" cy="${cy}" r="5" fill="#4a3a30"/>
      ${shadow(204, 184, 28, 5)}${person(202, 188, 1.75, { top: '#7f8a5a', legs: false, skin: SK, hair: '#3a3230', arm: `<path d="M-6 -21L-3 -12L4 -11" stroke="#687246" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 -21L13 -25" stroke="#687246" stroke-width="3.600" stroke-linecap="round"/><circle cx="14.500" cy="-26" r="2.400" fill="${SK}"/>` })}<path d="M182 186Q180 170 192 167H214Q228 172 226 186Q204 194 182 186Z" fill="#5a6a72"/><path d="M204 188Q206 174 214 167Q228 172 226 186Q216 190 204 188Z" fill="#46555c"/><path d="M188 124L191 104Q203 96 212 106L216 124Q202 117 188 124Z" fill="#2f2a28"/>
      <path d="M226 144L238 134" stroke="#8a5a3c" stroke-width="3" stroke-linecap="round"/><path d="M236 131L245 127L241 137Z" fill="#f7ecd2"/><path d="M232 184H258L254 196H236Z" fill="#8a5a3c"/><ellipse cx="245" cy="184" rx="13" ry="3.500" fill="#fbf2da"/><path d="M272 190L306 186L310 196L276 200Z" fill="#fbf2da"/><path d="M276 200L310 196V199L277 203Z" fill="#dcc9a0"/>
      <rect x="157.500" width="5" height="236" fill="#fbf2e0"/>
      ${tag(80, 84, 'へいあんの ほん', null, null, 13)}${tag(240, 44, 'むろまちの しょくにん', null, null, 12.5)}${T(80, 222, '「からかさ」', 15, '', 'middle', 700)}${T(240, 222, 'かみを はる', 14, '', 'middle', 700)}`);
  }
})();
