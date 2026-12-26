// 場面の図：うみの しおと しおの みちひき（sea-salty / sea-tide の記事の中の図）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, shadow, cloud, sun, tree, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const SEA = '#4f8fb5', DEEP = '#3f7da3', RIV = '#8cc4dc', FOAM = '#cfe6ef';
  // 2行の名札
  const tag2 = (cx, cy, a, b, tx, ty, s = 12) => {
    const n = t => [...t].reduce((m, c) => m + (c === ' ' ? 0.35 : /[0-9]/.test(c) ? 0.6 : 1), 0), w = Math.max(n(a), n(b)) * s + 16;
    return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${INK}" stroke-width="1.3"/><circle cx="${tx}" cy="${ty}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`}<rect x="${f1(cx - w / 2)}" y="${cy - 17}" width="${f1(w)}" height="34" rx="12" fill="${WHITE}"/>${T(cx, cy - 3, a, s)}${T(cx, cy + 12, b, s)}</g>`;
  };
  // しおの つぶ。[x, y, かたむき]
  const salt = (pts, r = 3.4) => {
    let a = '', b = '';
    pts.forEach(([x, y, t = x * 7 + y * 3]) => {
      const p = [0, 1, 2, 3].map(i => { const q = (t % 90 + 45 + i * 90) * Math.PI / 180; return [f1(x + r * Math.cos(q)), f1(y + r * Math.sin(q))]; });
      b += `M${p.map(([u, v]) => `${f1(u + 1)} ${f1(v + 1.4)}`).join('L')}Z`; a += `M${p.map(q => q.join(' ')).join('L')}Z`;
    });
    return `<path d="${b}" fill="#2f5f80" opacity=".35"/><path d="${a}" fill="${WHITE}"/>`;
  };
  const wave = (y, c = FOAM, a = 0, b = 320, h = 4) => `<path d="M${a} ${y}${`q10 ${-h} 20 0t20 0`.repeat(Math.ceil((b - a) / 40))}" stroke="${c}" stroke-width="2.4" fill="none"/>`;
  const rain = (pts, r = 3.4) => pts.map(([x, y]) => drop(x, y, r, 12, '#5f97bf')).join('');
  const fish = (x, y, s = 1, c = '#e09d62') => `<path transform="translate(${x} ${y}) scale(${s} ${Math.abs(s)})" d="M12 0C6 -7 -4 -6 -9 0L-16 -5V5L-9 0C-4 6 6 7 12 0Z" fill="${c}"/><circle cx="${x + 6 * s}" cy="${y - 1.5}" r="1.1" fill="${INK}"/>`;
  const mount = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-62 0L-14 -66L12 -32L30 -50L74 0Z" fill="#8f9b94"/><path d="M-14 -66L12 -32L30 -50L74 0H14Q10 -30 -14 -66Z" fill="#72827d"/><path d="M-14 -66L-28 -47L-20 -42L-13 -48L-5 -41L1 -46ZM30 -50L22 -42L29 -38L35 -42L41 -38Z" fill="${WHITE}"/></g>`;

  // ---------- しおの なかみ ----------
  {
    const C = { c: '#e5b844', n: '#c9634e', o: '#8f83bf' };
    const seq = 'cncconccncncccnccocnccncoccncnccncocncccnccocnnccn'.split('');
    const ball = (x, y, r, k) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C[k]}"/><circle cx="${f1(x - r * 0.3)}" cy="${f1(y - r * 0.35)}" r="${f1(r * 0.35)}" fill="${WHITE}" opacity=".5"/>`;
    // 50こ：c 27・n 16・o 7
    const want = { c: 27, n: 16, o: 7 }, k = seq.map(t => t);
    for (const t of ['c', 'n', 'o']) for (let i = 1; k.filter(v => v === t).length > want[t]; i += 7) { const j = i % 50; if (k[j] === t) k[j] = ['c', 'n', 'o'].find(u => k.filter(v => v === u).length < want[u]); }
    let balls = '';
    const at = {};
    k.forEach((t, i) => { const c = i % 10, r = (i / 10) | 0, x = f1(27.5 + c * 14.6 + (r % 2 ? 2.6 : -1)), y = f1(75 + r * 21 + ((c * 5 + r * 3) % 7) - 3); at[`${r},${c}`] = [x, y, t]; balls += ball(x, y, 6, t); });
    const near = (t, X, Y) => Object.values(at).filter(v => v[2] === t).sort((a, b) => Math.hypot(a[0] - X, a[1] - Y) - Math.hypot(b[0] - X, b[1] - Y))[0];
    const [c1, n1, o1] = [near('c', 172, 70), near('n', 172, 88), near('o', 110, 166)];
    add('sea-salty-ions', '320 228', 'うみに とけて いる もののうち、えんかぶつイオンと ナトリウムイオンの ふたつで ほとんど。この ふたつは しょくえんの もとと おなじ。のこりは マグネシウムや りゅうさんイオンなど', `
      ${bg(228, '#cfe6ea')}<rect y="66" width="320" height="50" fill="${SEA}"/><path d="M190 74h26M280 74h24M200 104h16" stroke="#8fc0d6" stroke-width="2.400" stroke-linecap="round"/>
      <path d="M0 116Q80 104 160 114T320 110V228H0Z" fill="#e6cba0"/><path d="M0 116Q80 104 160 114T320 110V117Q240 124 160 121T0 123Z" fill="#f4e7cd"/>
      ${shadow(94, 184, 84, 8)}
      <path d="M12 34H176L170 176Q169 183 161 183H27Q19 183 18 176Z" fill="${WHITE}" opacity=".45"/>
      <path d="M13.300 60H174.700L170 176Q169 183 161 183H27Q19 183 18 176Z" fill="#a5d3e4"/><ellipse cx="94" cy="60" rx="80.700" ry="5" fill="#c6e5ee"/>
      ${balls}
      <path d="M12 34H176" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/><path d="M22 44L26 166" stroke="${WHITE}" stroke-width="3" opacity=".6" stroke-linecap="round"/>
      ${T(94, 24, 'うみに とけて いる もの', 13)}
      <g class="lb"><path d="M206 28L${c1[0]} ${c1[1]}M206 56L${n1[0]} ${n1[1]}" stroke="${INK}" stroke-width="1.300"/><circle cx="${c1[0]}" cy="${c1[1]}" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><circle cx="${n1[0]}" cy="${n1[1]}" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>
      ${tag(256, 28, 'えんかぶつイオン')}${tag(256, 54, 'ナトリウムイオン')}
      ${T(249, 92, 'この ふたつで ほとんど', 12, WHITE, 'middle', 700)}
      ${shadow(249, 160, 34, 5)}<path d="M236 112H262L268 154Q268 159 262 159H236Q230 159 230 154Z" fill="#e8f2f4"/><path d="M233.500 130H264.500L268 154Q268 159 262 159H236Q230 159 230 154Z" fill="${WHITE}"/><path d="M256 112H262L268 154Q268 159 262 159H256Z" fill="#c3d5da"/><path d="M234 112Q234 99 249 99T264 112Z" fill="#c9634e"/><path d="M243 105h0M249 103h0M255 105h0" stroke="#8a3a2c" stroke-width="2.200" stroke-linecap="round"/>
      <path d="M274 160Q286 146 298 160Z" fill="${WHITE}"/>
      ${tag(252, 178, 'しょくえんの もと')}
      ${tag(150, 208, 'マグネシウム・りゅうさんイオンなど', o1[0], o1[1])}`);
  }

  // ---------- あめが いわを とかす ----------
  add('sea-salty-rain-rock', '320 236', 'くうきの にさんかたんそが あまみずに すこし とけて、あめは よわい さんせいに なる。その あめが いわを すこしずつ とかし、とけた ものが ながれる みずに のって はこばれる', `
      ${bg(236, '#c3d6dc')}<path d="M0 0H320V30Q300 48 270 38Q244 58 206 42Q170 60 134 42Q100 58 66 40Q30 52 0 34Z" fill="#8ea3ad"/><path d="M0 0H320V14Q280 30 240 18Q190 34 140 18Q80 34 40 18Q20 26 0 16Z" fill="#a9bac2"/>
      <path d="M190 150Q250 126 320 134V236H150Z" fill="#8fbf83"/>
      ${rain([[26, 66], [60, 82], [92, 64], [120, 88], [42, 104], [152, 80], [104, 108], [178, 100], [228, 112], [296, 104], [272, 122], [14, 128], [194, 128]], 4)}
      <path d="M0 158L22 134L62 122L96 128L132 118L166 142L186 176L206 236H0Z" fill="#9c9488"/><path d="M0 158L22 134L62 122L96 128L132 118L142 125L110 142L70 138L34 152L18 176L0 184Z" fill="#bdb6a8"/><path d="M132 118L166 142L186 176L206 236H150L140 190L152 160L110 142Z" fill="#7f786d"/>
      <path d="M58 138L66 158L56 176L64 200M96 142L104 164" stroke="#6b655b" stroke-width="2.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M100 134C120 138 146 144 160 162C176 186 210 196 250 200S300 208 320 206V228C290 230 250 226 224 220C186 212 160 196 148 172C140 156 120 146 100 134Z" fill="${RIV}"/><path d="M150 164Q164 188 196 202M214 208Q250 218 290 216" stroke="${WHITE}" stroke-width="2.200" fill="none" stroke-linecap="round" opacity=".8"/>
      ${salt([[136, 149], [152, 166], [163, 184], [184, 199], [206, 206], [234, 212], [262, 214], [292, 220], [308, 213], [248, 204]])}
      ${[[24, 100], [76, 98], [140, 104], [134, 58], [82, 78]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.400" fill="#e09d62"/><circle cx="${x + 5}" cy="${y - 1.500}" r="2.400" fill="#c97f3e"/><circle cx="${x - 5}" cy="${y - 1.500}" r="2.400" fill="#c97f3e"/>`).join('')}
      ${arrow(310, 186, 90, 26)}
      ${tag2(234, 40, 'くうきの にさんかたんそが', 'あめに とける', 142, 59)}
      ${tag(240, 84, 'よわい さんせいの あめ', 228, 113)}
      ${tag(34, 212, 'いわ', 40, 172, 13)}
      ${tag2(262, 162, 'とけた ものが', 'ながれて いく', 234, 212)}`);

  // ---------- かわが はこぶ ----------
  add('sea-salty-river', '320 256', 'やまの いわから とけた ものを、かわが うみへ はこぶ。せかいの かわが はこぶ とけた しおは、1ねんに およそ 40おくトンと みつもられて いる', `
      ${bg(256, '#d3e9ec')}${cloud(48, 28, 0.9)}${cloud(276, 34, 0.7)}
      ${mount(74, 88, 0.9)}${mount(236, 90, 0.8)}${mount(152, 92, 1.15)}
      <path d="M0 82Q80 70 160 78T320 80V200H0Z" fill="#a9cf95"/><path d="M0 128Q70 112 112 132Q136 150 112 184H0ZM320 104Q250 96 210 116Q180 144 240 176H320Z" fill="#8fbf83"/>
      <path d="M148 52C152 72 190 78 176 94C158 112 92 108 98 134C104 156 214 146 222 172C226 186 200 194 180 204H300C290 184 268 158 224 142C190 130 140 134 142 122C146 108 208 108 206 88C204 72 158 72 152 50Z" fill="${RIV}"/>
      <path d="M0 196Q60 178 130 190Q170 198 200 196T320 186V256H0Z" fill="${SEA}"/><path d="M0 196Q60 178 130 190Q170 198 200 196T320 186V192Q250 206 200 203Q150 204 126 197Q60 186 0 203Z" fill="#9fd0e0"/>
      <path d="M20 214h30M140 214h26M262 212h34" stroke="#8fc0d6" stroke-width="2.600" stroke-linecap="round"/>
      ${tree(76, 156, 1)}${tree(298, 144, 0.9, '#4f8f6c')}${tree(20, 172, 1.1, '#4f8f6c')}${tree(268, 108, 0.6)}
      ${salt([[160, 70], [184, 80], [184, 98], [150, 112], [120, 118], [122, 136], [150, 141], [184, 148], [214, 152], [238, 164], [232, 182], [256, 178], [268, 192], [216, 198], [190, 214], [240, 212], [112, 210], [76, 206], [300, 206], [16, 236], [298, 226]])}
            
      ${tag(62, 104, 'やまの いわ', 124, 72)}${tag(262, 126, 'かわ', 196, 144, 13)}${tag(48, 215, 'うみ', null, null, 13)}
      ${tag(160, 240, '1ねんに およそ 40おくトンの しおを はこぶ')}`);

  // ---------- うみの そこ ----------
  add('sea-salty-vent', '320 250', 'うみの そこの われめに うみの みずが しみこみ、マグマの ねつで あたためられる。まわりの いわから てつや どうなどを とかした あつい みずが、うみの そこの えんとつのような ところから ふきでる', `
      <defs><linearGradient id="sea-salty-vent-w" x2="0" y2="1"><stop stop-color="#3f7da3"/><stop offset="1" stop-color="#1f4560"/></linearGradient><linearGradient id="sea-salty-vent-p"><stop offset=".25" stop-color="#2f7ba6"/><stop offset=".75" stop-color="#e08a55"/></linearGradient><linearGradient id="sea-salty-vent-m" x2="0" y2="1"><stop stop-color="#f0b24e"/><stop offset="1" stop-color="#cf5b3c"/></linearGradient></defs>
      <rect width="320" height="150" fill="url(#sea-salty-vent-w)"/>
      <path d="M222 92C204 66 212 40 198 22C210 0 232 -8 252 4C272 -6 292 14 280 34C268 48 262 66 246 92Z" fill="#2c3338" opacity=".85"/><path d="M226 90C216 66 224 44 214 26C222 12 238 10 246 22C256 40 242 66 236 90Z" fill="#59636a" opacity=".8"/>
      <path d="M0 132Q40 122 74 130L84 128Q150 142 196 130L276 132Q300 124 320 128V250H0Z" fill="#6e665e"/><path d="M0 132Q40 122 74 130L78 138Q40 132 0 142ZM84 128Q150 142 196 130L276 132Q300 124 320 128V138Q290 136 260 142Q150 150 86 138Z" fill="#8f867b"/>
      <path d="M0 214Q50 200 110 210T220 204T320 212V250H0Z" fill="url(#sea-salty-vent-m)"/><path d="M0 214Q50 200 110 210T220 204T320 212" stroke="#f7d9a0" stroke-width="2.500" fill="none"/>
      <path d="M72 128C76 148 74 160 82 172C100 194 190 194 218 176C230 166 230 150 230 128H240C242 154 242 172 226 184C194 206 98 206 74 180C64 166 66 146 62 130Z" fill="url(#sea-salty-vent-p)"/>
      <path d="M204 136C210 116 214 104 218 90L228 86L242 87L250 92C252 108 258 122 266 138Z" fill="#4b443d"/><path d="M204 136C210 116 214 104 218 90L228 86C226 104 220 122 218 137Z" fill="#7a7065"/><path d="M228 88H241L240 138H230Z" fill="#e08a55"/>
      ${[[232, 70], [244, 56], [228, 46], [250, 30], [236, 24], [262, 18], [218, 16], [236, 112], [234, 160], [212, 184], [180, 193], [150, 194]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="2.800" fill="${i % 2 ? '#f0a56a' : '#dfe6e8'}"/>`).join('')}
      ${arrow(84, 118, 180, 22, FOAM, 6)}${arrow(290, 64, 0, 28, '#f0a56a')}
      ${fish(36, 40, 1, '#7fb0cc')}${fish(130, 60, -0.8, '#7fb0cc')}${fish(156, 74, -0.6, '#7fb0cc')}
      ${tag(66, 78, 'しみこむ', 67, 134)}${tag2(142, 30, 'あつい みずが', 'ふきでる', 226, 60)}
      ${tag2(152, 162, 'あたためられて', 'いわを とかす', 152, 193)}${tag(160, 232, 'マグマ', null, null, 13)}`);

  // ---------- かわは しょっぱくない ----------
  add('sea-salty-river-fresh', '320 246', 'かわには あめの あたらしい みずが いつも たされて、うみへ ながれて いく。だから かわの みずは しょっぱく ならない', `
      ${bg(246, '#cbdde2')}${cloud(70, 34, 1.7, '#93a7b1')}${cloud(178, 26, 1.5, '#a9bac2')}${cloud(280, 36, 1.4, '#93a7b1')}
      <path d="M0 116Q60 92 130 104T320 96V140H0Z" fill="#8fb58c"/>${tree(38, 122, 1)}${tree(66, 118, 0.7, '#4f8f6c')}${tree(302, 116, 1, '#4f8f6c')}
      <path d="M0 122H320V150H0Z" fill="#a9cf95"/><path d="M0 138H320V246H0Z" fill="#b89a70"/><path d="M0 138H320V145H0Z" fill="#83b574"/>
      <path d="M0 146C80 148 200 150 320 156V214C210 216 80 208 0 200Z" fill="#79b8d3"/><path d="M0 146C80 148 200 150 320 156V163C200 157 80 155 0 153Z" fill="#c3e3ec"/><path d="M0 200C80 208 210 216 320 214V222C210 226 80 218 0 210Z" fill="#8a6f4c"/>
      ${[[30, 206], [90, 212], [146, 214], [236, 218], [292, 217]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${9 + i % 3 * 3}" ry="5" fill="#9c9488"/>`).join('')}
      ${fish(88, 188, 1, '#8a7a69')}${fish(140, 172, 0.8, '#8a7a69')}
      ${salt([[52, 174], [196, 200]], 4)}
      ${rain([[24, 72], [52, 62], [84, 74], [112, 58], [20, 104], [146, 70], [172, 56], [204, 64], [232, 82], [254, 60], [284, 72], [306, 62], [86, 132], [140, 128], [216, 134], [280, 136], [250, 112]], 4)}
      ${[[86, 149], [140, 150], [216, 152], [280, 154]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="2" fill="none" stroke="${WHITE}" stroke-width="1.400"/>`).join('')}
      ${arrow(230, 182, 93, 58, WHITE, 9)}
      ${tag(160, 100, 'あめの みずが たされる', 140, 131)}${tag(276, 180, 'うみへ', null, null, 13)}${tag(160, 231, 'しょっぱく ならない', null, null)}`);

  // ---------- じょうはつ ----------
  {
    const up = x => `<path d="M${x} 122C${x - 9} 112 ${x + 9} 102 ${x} 92S${x + 7} 74 ${x} 66" stroke="#6fa8c9" stroke-width="3.600" fill="none" stroke-linecap="round"/><path d="M${x - 6} 68L${x} 58L${x + 6} 68Z" fill="#6fa8c9"/>`;
    add('sea-salty-evaporate', '320 250', 'おひさまで うみの みずが じょうはつして そらへ のぼり、くもや あめに なる。でも とけて いた しおは いっしょに のぼらず、うみに のこる', `
      ${bg(250, '#d6ecef')}<path d="M52 44L30 130H190Z" fill="#fbeeb8" opacity=".6"/>${sun(44, 38, 19)}
      ${cloud(204, 52, 1.2)}${cloud(268, 44, 1.9, '#a9bac2')}${rain([[246, 74], [270, 82], [292, 72], [258, 98], [284, 104], [304, 94]], 4)}
      <path d="M212 132Q250 112 320 106V132Z" fill="#8fbf83"/>${tree(300, 112, 0.7)}
      <rect y="128" width="320" height="122" fill="${SEA}"/><path d="M0 178Q90 170 170 180T320 176V250H0Z" fill="${DEEP}"/>${wave(129)}
      <path d="M0 236Q80 224 170 236T320 230V250H0Z" fill="#d8c08f"/>
      ${up(84)}${up(118)}${up(152)}
      ${salt([[26, 150], [60, 160], [96, 148], [132, 162], [168, 150], [204, 160], [240, 148], [276, 160], [304, 148], [18, 178], [50, 212], [40, 188], [290, 186], [270, 208], [304, 212], [80, 220], [118, 216], [160, 222], [200, 214], [236, 220], [22, 220], [252, 182], [66, 178]], 4.2)}
      ${fish(100, 176, 0.9)}
      ${tag(120, 24, 'みずは そらへ', 118, 66, 13)}${tag(162, 196, 'しおは うみに のこる', 204, 160, 14)}`);
  }

  // ---------- しょっぱく なるまで ----------
  {
    const X = [0, 107, 214];
    const pts = [[[24, 160], [66, 178], [44, 200]], [[14, 156], [40, 164], [70, 154], [92, 172], [22, 186], [56, 192], [84, 200], [38, 208]], [[12, 156], [32, 166], [52, 154], [74, 164], [94, 156], [18, 180], [42, 186], [64, 178], [88, 184], [12, 202], [34, 206], [58, 200], [78, 206], [96, 200]]];
    add('sea-salty-history', '320 268', 'できた ばかりの うみは、すこしだけ しょっぱかったと かんがえられて いる。ながい あいだに いわから しおが はこばれて しょっぱく なり、いまは ふえる しおと へる しおが つりあって いる', `
      <rect width="107" height="268" fill="#e3cdb8"/><rect x="107" width="107" height="268" fill="#cfdadb"/><rect x="214" width="106" height="268" fill="#cfe8ee"/>
      <path d="M0 144V104L22 78H40L64 116L84 130H107V144Z" fill="#8a6f60"/><path d="M22 78H40L64 116L84 130H107V144H50Q46 104 22 78Z" fill="#705a4e"/><path d="M22 78H40L36 84L33 98L29 84Z" fill="#e08a55"/>${cloud(52, 56, 0.9, '#b8a596')}${cloud(30, 60, 0.6, '#a39184')}
      <path d="M107 144V112L132 86L152 100L176 124L214 138V144Z" fill="#9c9488"/><path d="M132 86L152 100L176 124L214 138V144H146Q146 108 132 86Z" fill="#7f786d"/><path d="M138 94C148 108 158 122 172 130S186 140 190 146H176C168 134 146 122 134 93Z" fill="${RIV}"/>${cloud(166, 56, 1.1, '#93a7b1')}${rain([[148, 78], [166, 82], [184, 78], [174, 98], [192, 96], [158, 92]], 3.2)}${salt([[148, 111], [162, 125], [178, 138]], 2.8)}
      <path d="M214 144V104Q246 94 270 116T320 138V144Z" fill="#8fbf83"/><path d="M226 104C240 112 262 120 270 130S284 138 286 146H270C262 132 238 122 222 106Z" fill="${RIV}"/>${tree(238, 104, 0.8)}${tree(300, 134, 0.6, '#4f8f6c')}${cloud(276, 62, 0.8)}${salt([[246, 118], [262, 128], [277, 140]], 2.8)}
      <rect y="142" width="107" height="80" fill="#79a9b8"/><rect x="107" y="142" width="107" height="80" fill="#5f9abb"/><rect x="214" y="142" width="106" height="80" fill="${SEA}"/>
      ${wave(143, FOAM)}<path d="M0 214Q60 206 120 214T320 212V268H0Z" fill="#c9ab78"/>
      ${pts.map((p, i) => salt(p.map(([x, y]) => [X[i] + x, y]), 3.8)).join('')}
      ${salt([[230, 218], [252, 217], [274, 217], [296, 218], [308, 217]], 3.4)}${arrow(266, 213, 180, 14, '#f0c08a', 6)}
      <path d="M107 0V222M214 0V222" stroke="${WHITE}" stroke-width="3"/>
      <path d="M18 230H296" stroke="#8a6449" stroke-width="3" stroke-linecap="round"/>${next(296, 230, '#8a6449')}
      ${tag(53, 20, 'むかし', null, null, 13)}${tag(267, 20, 'いま', null, null, 13)}
      ${T(53, 248, 'はじめは', 12)}${T(53, 262, 'すこしだけ', 12)}${T(160, 248, 'だんだん', 12)}${T(160, 262, 'しょっぱく', 12)}${T(267, 248, 'つりあって', 12)}${T(267, 262, 'かわらない', 12)}`);
  }

  // ---------- つりあい ----------
  add('sea-salty-balance', '320 250', 'かわが うみへ はこぶ しおと、うみの そこに つもる しおが、まいとし だいたい おなじくらいと かんがえられて いる。だから いまの うみは これいじょう しょっぱく なって いない', `
      ${bg(250, '#d6ecef')}${cloud(236, 30, 1)}${mount(38, 74, 0.7)}
      <rect x="132" y="92" width="188" height="158" fill="${SEA}"/><path d="M120 140Q220 128 320 140V250H100Z" fill="${DEEP}"/>
      <path d="M0 72Q50 60 100 80Q126 94 130 118Q136 160 176 188Q230 208 320 204V250H0Z" fill="#b89a70"/><path d="M130 118Q136 160 176 188Q230 208 320 204V213Q226 218 170 196Q124 164 122 120Z" fill="#e6cba0"/>
      <path d="M0 72Q50 60 100 80Q126 94 130 118H112Q106 98 90 90Q50 72 0 84Z" fill="#83b574"/>
      <path d="M0 78C40 70 84 76 108 92Q118 98 132 96V108Q112 110 100 102C76 88 40 86 0 94Z" fill="${RIV}"/>${tree(66, 74, 0.7)}
      <path d="M134 93q10 -4 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" stroke="${FOAM}" stroke-width="2.400" fill="none"/>
      ${salt([[14, 84], [36, 81], [58, 82], [80, 88], [102, 97]], 4)}
      ${salt([[170, 116], [206, 124], [288, 112], [158, 142], [190, 152], [264, 156], [222, 104], [310, 160]], 4)}
      ${salt([[212, 209], [232, 212], [252, 212], [272, 211], [292, 210]], 4)}
      ${arrow(166, 104, 96, 28, '#e09d62', 9)}${arrow(290, 200, 180, 28, '#e09d62', 9)}
      ${fish(214, 140, 0.9)}
      ${tag2(56, 128, 'かわが はこんで', 'くる しお', 80, 88)}${tag2(212, 178, 'うみの そこに', 'つもる しお', 232, 212)}
      ${tag(160, 236, 'だいたい つりあう', null, null, 14)}`);

  // ---------- こい ところ・うすい ところ ----------
  add('sea-salty-places', '320 240', 'うみの しおの こさは、せきどうと きょくちの ちかくで うすく、その あいだで こい。じょうはつが おおいと こく なり、あめや かわの みず、とけた こおりが はいると うすく なる', `
      <defs><clipPath id="sea-salty-places-c"><circle cx="106" cy="120" r="98"/></clipPath></defs>
      ${bg(240, '#2f4666')}<path d="M210 30h0M300 216h0M222 214h0M12 20h0M196 18h0M308 128h0M14 222h0" stroke="${WHITE}" stroke-width="2.600" stroke-linecap="round" opacity=".7"/>
      <circle cx="106" cy="120" r="102" fill="#9fc6dc" opacity=".3"/>
      <g clip-path="url(#sea-salty-places-c)"><rect width="220" height="240" fill="#9ccfe0"/><path d="M0 50Q106 66 212 50V96Q106 108 0 96ZM0 144Q106 156 212 144V190Q106 204 0 190Z" fill="#2f6f9a"/>
      <path d="M22 34Q60 22 74 44Q84 62 62 74Q70 92 80 104Q104 112 98 134Q84 154 76 186Q66 178 64 156Q50 130 56 112Q38 96 28 74Q10 60 22 34Z" fill="#8fbf83"/><path d="M62 128Q78 118 98 128" stroke="#cfeaf2" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M160 60Q186 60 204 80V150Q176 150 168 128Q150 120 148 98Q148 72 160 60Z" fill="#d9c48e"/><path d="M162 110Q190 102 206 110V150Q176 150 168 128Z" fill="#8fbf83"/>
      <path d="M20 20Q60 40 106 34T192 24V0H20ZM20 222Q60 200 106 208T192 216V240H20Z" fill="${WHITE}"/><path d="M58 40l12 -3l8 5l-9 4zM128 38l12 -2l6 5l-12 3zM100 200l14 -2l6 5l-14 2z" fill="${WHITE}"/>
      ${salt([[92, 72], [108, 84], [124, 70], [138, 86], [98, 94], [128, 98], [92, 168], [110, 158], [128, 172], [146, 160], [106, 184], [142, 184], [168, 172], [44, 160]], 4)}${salt([[116, 142], [150, 132], [96, 48], [140, 50]], 4)}
      <path d="M160 0A98 98 0 0 1 106 218V240H220V0Z" fill="#1f3550" opacity=".16"/></g>
      ${cloud(118, 112, 0.7)}${rain([[108, 126], [118, 130], [128, 126]], 2.6)}
      ${tag2(251, 38, 'きょくち：うすい', '（こおりが とける）', 140, 36)}${tag2(251, 94, 'あいだ：こい', '（じょうはつ）', 142, 78)}${tag2(251, 150, 'せきどう：うすい', '（あめが おおい）', 142, 120)}`);

  // ---------- うみ くらべ ----------
  {
    const row = (y, n, c, c2, seed) => {
      let p = [];
      for (let i = 0; i < n; i++) { const cols = Math.min(n, n > 12 ? 11 : n), k = i % cols, q = (i / cols) | 0, rows = Math.ceil(n / cols); p.push([f1(134 + (k + 0.5) * (124 / cols) + (q % 2) * 4), f1(y + 25 + (rows > 1 ? (q - 1) * 9 : ((k * 5 + seed) % 3 - 1) * 7)), k * 31 + q * 17]); }
      return `<path d="M120 ${y + 6}H270L262 ${y + 38}Q261 ${y + 41} 257 ${y + 41}H133Q129 ${y + 41} 128 ${y + 38}Z" fill="${c}"/><path d="M120 ${y + 6}H270L269 ${y + 11}H121Z" fill="${c2}"/>${salt(p, 3.8)}`;
    };
    add('sea-salty-seas', '320 268', 'おおきな かわが そそぐ バルトかいや こっかいは しおが うすい。じょうはつが おおくて かわの みずが すくない ちちゅうかいは こい。うみに つながって いない みずうみの しかいは とても こい', `
      ${bg(268, '#e6d3ae')}<rect width="320" height="60" fill="#a9cf95"/><rect y="60" width="320" height="56" fill="#cbd8a4"/><rect y="172" width="320" height="96" fill="#dcc08e"/>
      <path d="M60 14C84 4 104 26 124 20V36C100 42 84 20 60 28Z" fill="${RIV}"/><path d="M320 6C300 4 290 26 266 22V36C292 40 304 20 320 22Z" fill="${RIV}"/>${tree(24, 28, 0.6)}
      <g transform="translate(-6 0)">${row(8, 5, '#7fb6d3', '#b5dcea', 1)}${row(64, 9, '#5f9fc4', '#9fcfe2', 0)}${row(120, 12, SEA, '#86bfd8', 2)}${row(176, 33, '#2f6f9a', '#6aa6c6', 0)}</g>
      
      ${T(62, 47, 'バルトかい・', 12)}${T(62, 61, 'こっかい', 12)}${T(62, 94, 'ふつうの うみ', 12)}${T(62, 150, 'ちちゅうかい', 12)}${T(62, 210, 'しかい', 12)}
      ${tag(290, 44, 'うすい', null, null, 12)}${tag(292, 146, 'こい', null, null, 12)}${tag2(291, 197, 'とても', 'こい')}
      ${tag(160, 246, 'かわが そそぐと うすく、じょうはつで こく なる', null, null, 12)}`);
  }

  // ---------- しおづくり ----------
  add('sea-salty-salt-making', '320 330', 'にほんには がんえんが ないので、うみの みずから しおを つくって きた。しおはまで おひさまに あてて みずを とばし、こい しおみずに して、かまで につめる。いまは でんきを つかう イオンこうかんまくの やりかたが いちばん おおい', `
      ${bg(330, '#d6ecef')}
      <rect y="52" width="157" height="108" fill="${SEA}"/>${wave(54, FOAM, 0, 140)}<path d="M0 124Q70 100 157 112V160H0Z" fill="#e6cba0"/><path d="M0 124Q70 100 157 112V118Q80 108 0 132Z" fill="${FOAM}"/>
      ${salt([[20, 76], [48, 90], [74, 72], [130, 78], [22, 104], [140, 98]], 3.2)}
      ${person(98, 140, 1.15, { top: '#6a98bd', bottom: '#5a5f70', arm: '<path d="M-6 -21.500L-17 -19M6 -21.500L17 -19" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round"/><path d="M-25 -20H25" stroke="#8a6449" stroke-width="2" stroke-linecap="round"/><path d="M-22 -20V-12M22 -20V-12" stroke="#8a6449" stroke-width="1"/><path d="M-27 -12H-17L-18 -3H-26ZM17 -12H27L26 -3H18Z" fill="#b0835a"/><path d="M-27 -12H-17V-10H-27ZM17 -12H27V-10H17Z" fill="#8cc4dc"/>' })}
      <rect x="163" width="157" height="160" fill="#dff0ee"/>${sun(190, 30, 13)}<path d="M163 74Q240 60 320 72V160H163Z" fill="#d9bd88"/><path d="M178 88H308L320 126V136H163V118Z" fill="#c9a86e"/><path d="M184 93H302L314 130H168Z" fill="#f0dfb6"/><path d="M182 100H305M178 108H308M174 116H311M170 124H313" stroke="#d6bb84" stroke-width="2"/>
      ${salt([[196, 104], [214, 112], [206, 121], [292, 104], [300, 120], [284, 114], [188, 113]], 3)}
      ${[206, 226, 292].map(x => `<path d="M${x} 90q-6 -7 0 -14t0 -14" stroke="#6fa8c9" stroke-width="2.800" fill="none" stroke-linecap="round"/><path d="M${x - 5} 63l5 -8l5 8z" fill="#6fa8c9"/>`).join('')}
      <path d="M264 98L232 122" stroke="#8a6449" stroke-width="2.600" stroke-linecap="round"/><path d="M224 116L240 128" stroke="#8a6449" stroke-width="4" stroke-linecap="round"/>${person(262, 114, 1, { top: '#c9634e', bottom: '#4f6f8c' })}
      <path d="M250 79H274L262 65Z" fill="#e5b844"/><path d="M262 65L274 79H264Z" fill="#c99a38"/>
      <rect y="166" width="157" height="164" fill="#d9c4a2"/><rect y="282" width="157" height="48" fill="#a98a63"/><path d="M0 166H157V178H0Z" fill="#8a6449"/>
      <path d="M32 246H126V292H32Z" fill="#b0705a"/><path d="M104 246H126V292H104Z" fill="#8f5545"/><path d="M60 292V272Q79 256 98 272V292Z" fill="#4a302a"/><path d="M66 292Q62 280 72 270Q74 278 80 266Q90 276 92 292Z" fill="#e08a55"/><path d="M73 292Q72 284 79 278Q87 284 86 292Z" fill="#f2cf6b"/>
      <path d="M22 228H136L128 250H30Z" fill="#5d6c75"/><path d="M104 228H136L128 250H104Z" fill="#46545c"/><ellipse cx="79" cy="228" rx="57" ry="7" fill="#7b8e98"/><ellipse cx="79" cy="229" rx="51" ry="5" fill="#cfe6ef"/>${salt([[46, 229], [62, 231], [78, 228], [94, 231], [110, 229]], 3)}
      ${[52, 80, 108].map(x => `<path d="M${x} 218q-6 -6 0 -12t0 -12" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/>`).join('')}
      <rect x="163" y="166" width="157" height="164" fill="#e2e8e6"/><rect x="163" y="282" width="157" height="48" fill="#a9b9b8"/>
      <rect x="182" y="222" width="106" height="62" rx="4" fill="#8fa3ad"/><rect x="187" y="227" width="96" height="52" fill="#8cc4dc"/><path d="M211 227V279M235 227V279M259 227V279" stroke="#e5b844" stroke-width="3.500"/><rect x="187" y="227" width="24" height="52" fill="#b5dcea"/><rect x="235" y="227" width="24" height="52" fill="#b5dcea"/>
      <path d="M235 227V279M211 227V279M259 227V279" stroke="#c99a38" stroke-width="3"/>
      ${salt([[199, 256], [247, 240], [217, 234], [228, 238], [222, 248], [217, 258], [228, 262], [221, 271], [265, 234], [276, 238], [270, 248], [265, 258], [277, 262], [270, 271]], 3.2)}
      <path d="M190 222V208H232M280 222V208H250" stroke="#5d6c75" stroke-width="2.600" fill="none"/><circle cx="241" cy="208" r="12" fill="#5d6c75"/><path d="M243 199L235 210H240L238 218L247 206H242Z" fill="#f2cf6b"/>
      <path d="M160 0V330M0 163H320" stroke="${WHITE}" stroke-width="5"/>
      ${num(16, 16, 1)}${num(300, 16, 2)}${num(16, 194, 3)}
      ${tag(78, 24, 'うみの みず', null, null)}${tag(241, 147, 'しおはまで こく', null, null)}${tag(79, 312, 'かまで にる', null, null)}
      ${tag(241, 184, 'いまは でんきで', null, null)}${T(241, 303, 'しおを あつめる', 12)}${T(241, 318, 'やりかたが おおい', 12)}`);

  // ---------- しおみずを かわかす ----------
  add('sea-salty-look', '320 256', 'おとなと いっしょに しおみずを こざらに いれて、ひの あたる まどべに おく。みずが なくなると しろい しおの つぶが のこる。くちには いれない', `
      ${bg(256, '#f3e6d6')}<rect x="18" y="0" width="284" height="150" fill="${WHITE}"/><rect x="26" y="0" width="268" height="142" fill="#bfe0ea"/>${sun(66, 30, 15)}${cloud(256, 40, 1)}<path d="M26 122Q90 100 160 114T294 108V142H26Z" fill="#9cc787"/>
      <path d="M157 0H163V142H157Z" fill="${WHITE}"/>
      <rect y="146" width="320" height="110" fill="#c99b6b"/><path d="M0 146H320V214H0Z" fill="#dfb98a"/><path d="M34 146H150L190 214H30ZM166 146H286L320 200V214H214Z" fill="#f2d9ae"/>
      ${person(134, 146, 1.7, { legs: false, top: '#5f9f7f', hair: '#4a3a30' })}${person(190, 148, 1.35, { legs: false, top: '#e5b844', long: true, hair: '#6b4a35' })}
      <rect y="142" width="320" height="6" fill="${WHITE}"/>
      ${[78, 242].map(x => `${shadow(x + 4, 196, 58, 8)}<path d="M${x - 54} 176Q${x - 46} 197 ${x - 22} 198H${x + 22}Q${x + 46} 197 ${x + 54} 176Z" fill="#8fb0c4"/><ellipse cx="${x}" cy="176" rx="54" ry="13" fill="#b5cedb"/><ellipse cx="${x}" cy="177" rx="46" ry="9.500" fill="#7f9fb3"/>`).join('')}
      <ellipse cx="78" cy="177" rx="45" ry="9" fill="#a9d8e8"/><path d="M46 175Q62 170 82 170" stroke="${WHITE}" stroke-width="2.600" fill="none" stroke-linecap="round"/>
      ${salt([[212, 178], [222, 182], [226, 174], [236, 179], [244, 183], [247, 174], [256, 180], [266, 175], [270, 181], [236, 171], [258, 172], [216, 173], [276, 177]], 3.6)}
      ${arrow(178, 184, 90, 26, '#c97f3e', 8)}
      ${tag(70, 218, 'はじめ', null, null, 13)}${tag(238, 218, 'みずが なくなると', null, null, 13)}
      ${tag(229, 74, 'なにが のこるかな？', null, null, 12.5)}${tag(160, 241, 'くちに いれない', null, null, 13)}`);

  // ---------- ちず ----------
  add('sea-salty-map', '320 246', 'ちずで、かわが うみに ながれこむ ところ（かこう）を さがす。かわの みずが やまから うみへ どう ながれて いくか、ゆびで たどる', `
      ${bg(246, '#c99b6b')}<path d="M0 60H320M0 130H320M0 200H320" stroke="#b5875a" stroke-width="2"/>
      <path d="M20 22L112 14L208 24L306 14V206L208 216L112 206L20 214Z" fill="#7a5a3c" opacity=".3"/>
      <path d="M14 16L108 8L204 18L302 8V200L204 210L108 200L14 208Z" fill="#cfe0ac"/>
      <path d="M302 8V200L204 210L178 207Q196 184 180 166Q196 150 214 146Q206 120 224 96Q212 60 232 15Z" fill="#79b4d0"/><path d="M232 15Q212 60 224 96Q206 120 214 146Q196 150 180 166Q196 184 178 207" stroke="#e9dcae" stroke-width="4" fill="none"/>
      ${[[44, 56, 1.1], [70, 48, 1.4], [98, 60, 1], [50, 82, 0.9]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 8L0 -14L14 8Z" fill="#a08c68"/><path d="M0 -14L14 8H3Z" fill="#84714f"/><path d="M0 -14L-4 -7L0 -5L4 -7Z" fill="${WHITE}"/></g>`).join('')}
      <path d="M78 62C82 84 58 98 82 112C108 124 136 108 150 128C160 142 176 146 206 148" stroke="#4f8fb5" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M44 142C66 150 74 126 90 116" stroke="#4f8fb5" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M200 143L218 138V156L200 151Z" fill="#79b4d0"/>
      <path d="M94 68C98 86 82 92 92 100C112 110 142 94 160 116C168 126 176 132 190 134" stroke="#c9634e" stroke-width="2.600" fill="none" stroke-dasharray="1 6" stroke-linecap="round"/><path d="M188 128L198 135L187 140Z" fill="#c9634e"/>
      ${tree(40, 186, 0.6)}${tree(62, 192, 0.7, '#4f8f6c')}${tree(136, 82, 0.6)}${tree(158, 74, 0.7, '#4f8f6c')}
      <path d="M14 16L108 8V200L14 208ZM204 18L302 8V200L204 210Z" fill="${WHITE}" opacity=".16"/><path d="M108 8V200M204 18V210" stroke="#7a5a3c" stroke-width="1" opacity=".35"/>
      <g transform="translate(8 -13)"><path d="M182 246L166 206C156 190 146 178 138 166C130 152 124 140 128 135C134 129 142 138 148 148L160 164C166 160 172 160 176 164C182 162 188 164 190 169C196 168 202 172 204 178L212 204L228 246Z" fill="#f3cfae"/><path d="M160 164L168 178M176 164L182 178M190 169L195 181" stroke="#dba983" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M129 136Q133 132 138 137L141 143Q136 146 132 143Z" fill="#fbe5d6"/><path d="M212 204L228 246H214Q210 224 202 206Z" fill="#e8b993"/><path d="M174 226L220 218L240 262H176Z" fill="#6a98bd"/></g>
      ${tag(248, 108, 'かこう', 212, 147, 13)}${tag(264, 58, 'うみ', null, null, 13)}${tag(138, 36, 'やま', 74, 42, 13)}
      ${tag2(76, 226, 'やまから うみへ、', 'ゆびで たどる')}`);


  // ================ しおの みちひき ================
  const SP = '#2c3f5e';
  const stars = pts => `<path d="${pts.map(([x, y]) => `M${x} ${y}h0`).join('')}" stroke="${WHITE}" stroke-width="2.400" stroke-linecap="round" opacity=".75"/>`;
  const moon = (x, y, r, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e8d9a0"/><circle cx="${f1(x - r * 0.35)}" cy="${f1(y - r * 0.2)}" r="${f1(r * 0.24)}" fill="#cdb878"/><circle cx="${f1(x + r * 0.3)}" cy="${f1(y + r * 0.35)}" r="${f1(r * 0.18)}" fill="#cdb878"/><circle cx="${f1(x + r * 0.25)}" cy="${f1(y - r * 0.5)}" r="${f1(r * 0.13)}" fill="#cdb878"/>${more}`;
  // ひだりから ひが あたる つき（みぎ はんぶんが かげ）
  const moonL = (x, y, r) => moon(x, y, r, `<path d="M${x} ${y - r}A${r} ${r} 0 0 1 ${x} ${y + r}Z" fill="#24324a" opacity=".82"/>`);
  // きたから 見おろした ちきゅう。まんなかが ほっきょく。まわる むきは ひだりまわり
  const earth = (x, y, r, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${f1(r / 40 * 100) / 100})"><circle r="40" fill="${SEA}"/><path d="M8 -9Q20 -20 30 -14Q36 -2 34 10Q28 16 24 8Q20 20 10 22Q12 32 2 36Q-10 36 -8 26Q-2 18 2 12Q12 8 8 -9Z" fill="#8fbf83"/><path d="M-10 -6Q-22 -20 -14 -30Q-4 -34 0 -26Q-4 -14 -10 -6Z" fill="#79ad74"/><path d="M-14 4Q-24 0 -32 -6Q-38 4 -32 14Q-24 14 -14 4Z" fill="#8fbf83"/><circle r="8.500" fill="${WHITE}"/><path d="M-28.300 28.300A40 40 0 0 0 28.300 -28.300A46 46 0 0 1 -28.300 28.300Z" fill="#1f3550" opacity=".22"/></g>`;
  const bulge = (x, y, rx, ry, rot = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx + 4}" ry="${ry + 4}" ${rot ? `transform="rotate(${rot} ${x} ${y})" ` : ''}fill="#a9d8e8" opacity=".25"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${rot ? `transform="rotate(${rot} ${x} ${y})" ` : ''}fill="#7fc0dc"/>`;
  const curve = (d, x, y, rot, c = '#f0a56a', w = 4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path transform="translate(${x} ${y}) rotate(${rot})" d="M0 -9L8 4H-8Z" fill="${c}"/>`;

  // ---------- ふたつの ちから ----------
  add('stide-force', '320 236', 'しおの みちひきを おこすのは、つきが ちきゅうを ひく ちから（いんりょく）と、ちきゅうと つきが いっしょに まわる ことで うまれる ちから（かんせいりょく）を あわせた ちから', `
      ${bg(236, SP)}${stars([[20, 30], [60, 16], [178, 22], [300, 28], [22, 170], [90, 214], [306, 196], [206, 190], [252, 26]])}
      <path d="M264 176A152 152 0 0 0 264 52" fill="none" stroke="#7f8fb0" stroke-width="2" stroke-dasharray="3 6"/>
      ${bulge(120, 112, 56, 46)}${earth(120, 112, 42)}
      ${moon(284, 112, 20)}
      ${arrow(236, 112, 90, 54, '#f0a56a', 11)}${arrow(14, 112, 270, 44, '#b9a8e0', 11)}
      ${curve('M282 82Q280 64 270 48', 268, 45, -28, '#cdb878', 3.5)}
      <circle cx="150" cy="112" r="4.500" fill="#c9634e" stroke="${WHITE}" stroke-width="1.500"/>
      ${tag(204, 60, 'つきの いんりょく', null, null)}${tag(54, 60, 'かんせいりょく', null, null)}${T(292, 150, 'つき', 13, WHITE)}
      ${tag(172, 176, 'いっしょに まわる まんなか', 150, 112)}
      ${tag(160, 216, 'ふたつを あわせて しおを うごかす', null, null, 12.5)}`);

  // ---------- りょうがわが ふくらむ ----------
  {
    const boat = (x, y, rot, c) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-13 -5H13L8 3H-8Z" fill="${c}"/><path d="M-1 -7V-25L-11 -7Z" fill="#e6dcc6"/><path d="M1 -7V-27L12 -7Z" fill="${WHITE}"/></g>`;
    add('stide-bulge', '320 240', 'いんりょくは ちかいほど つよい。つきの がわは つよく、はんたいがわは よわく ひかれるので、ちきゅうの うみは つきの がわと はんたいがわの ふたつに ふくらむ', `
      ${bg(240, '#24344f')}<path d="M0 0H320V240H0Z" fill="#35507a" opacity=".45"/>${stars([[18, 60], [100, 14], [222, 22], [306, 40], [16, 206], [236, 200], [300, 176], [262, 60]])}
      ${bulge(128, 116, 86, 56)}
      <circle cx="128" cy="116" r="53" fill="${SEA}"/><path d="M96 74Q116 62 136 70Q152 74 148 88Q134 92 132 100Q152 98 160 112Q158 134 142 154Q132 158 130 142Q124 126 112 120Q98 106 102 94Q90 86 96 74Z" fill="#8fbf83"/><path d="M80 100Q90 104 92 118Q92 134 84 144Q76 130 76 112Z" fill="#79ad74"/><path d="M106 65Q128 58 150 66Q128 74 106 65ZM108 166Q128 160 148 166Q128 172 108 166Z" fill="${WHITE}"/><path d="M165.500 78.500A53 53 0 0 1 90.500 153.500A62 62 0 0 0 165.500 78.500Z" fill="#1f3550" opacity=".2"/>
      ${boat(214, 116, 90, '#c9634e')}${boat(42, 116, -90, '#e5b844')}
      ${moon(290, 116, 22)}
      ${arrow(206, 90, 90, 48, '#f0a56a', 10)}${arrow(148, 90, 90, 28, '#f0a56a', 9)}${arrow(84, 90, 90, 17, '#f0a56a', 7)}
      ${tag(186, 40, 'つよい', 160, 90)}${tag(128, 40, 'ふつう', 121, 90)}${tag(68, 40, 'よわい', 66, 90)}
      ${tag(222, 176, 'もりあがる', 200, 128)}${tag(46, 176, 'もりあがる', 54, 128)}${T(290, 156, 'つき', 13, WHITE)}
      ${tag(160, 216, 'りょうがわが ふくらむ', null, null, 14)}`);
  }

  // ---------- 1にちに 2かい ----------
  {
    // とうだい。ねもとが (0,0)、たかさ 40
    const lh = (rot, o = 1) => `<g transform="translate(142 122) rotate(${rot}) translate(0 -47)" opacity="${o}"><path d="M-6 2L-4 -28H4L6 2Z" fill="${WHITE}"/><path d="M-5.500 -5L-4.900 -13H4.900L5.500 -5ZM-4.400 -21L-4 -28H4L4.400 -21Z" fill="#c9634e"/><rect x="-5.500" y="-31" width="11" height="3" fill="#5d6c75"/><rect x="-3" y="-37" width="6" height="6" fill="#f2cf6b"/><path d="M-5 -37L0 -42L5 -37Z" fill="#5d6c75"/></g>`;
    add('stide-rotate', '320 262', 'ちきゅうは 1にちに 1かい まわる。うみの ふくらみは ふたつ あるので、おなじ ばしょは 1にちに 2かい ふくらみの したを とおり、まんちょうが 2かい くる', `
      ${bg(262, '#31486b')}${stars([[20, 24], [230, 30], [300, 60], [40, 226], [262, 214], [306, 236], [16, 88], [250, 90]])}
      <ellipse cx="142" cy="122" rx="90" ry="58" fill="#a9d8e8" opacity=".25"/>
      <ellipse cx="142" cy="122" rx="80" ry="54" fill="#7fc0dc"/>${lh(0, 0.6)}${lh(180, 0.6)}${lh(90)}${lh(-90)}<ellipse cx="142" cy="122" rx="80" ry="54" fill="#7fc0dc" opacity=".35"/>${earth(142, 122, 48, 20)}
      ${moon(294, 122, 16)}
      ${curve('M212 66Q196 42 172 34', 168, 33, -72)}${curve('M72 178Q88 202 112 210', 116, 211, 108)}
      ${T(232, 58, 'まわる', 13, WHITE)}${T(294, 156, 'つき', 13, WHITE)}
      ${tag(238, 178, 'まんちょう①', 214, 131)}${tag(48, 70, 'まんちょう②', 70, 113)}
      ${tag(160, 240, '1にちに 2かい くる', null, null, 14)}`);
  }

  // ---------- 50ぷん おそく ----------
  add('stide-50min', '320 252', 'ちきゅうが 1かい まわる あいだに、つきも すこし さきへ すすむ。だから つきが まみなみに くるのは へいきん 24じかん 50ぷんごとで、まんちょうは まいにち やく 50ぷん おそく なる', `
      ${bg(252, '#283a58')}${stars([[18, 22], [150, 18], [40, 176], [190, 176], [306, 30], [128, 172], [310, 172]])}
      <path d="M70 118L262 70V118Z" fill="#f0a56a" opacity=".25"/><path d="M262 118A192 192 0 0 0 232 16" stroke="#7f8fb0" stroke-width="2" stroke-dasharray="3 6" fill="none"/>
      <path d="M110 118H246M109 108L246 74" stroke="#cdb878" stroke-width="2" stroke-dasharray="6 5"/>
      ${bulge(74, 118, 58, 46)}${earth(74, 118, 42)}
      ${moon(262, 118, 15, '')}${moon(256, 71, 15)}
      <circle cx="116" cy="118" r="5" fill="#c9634e" stroke="${WHITE}" stroke-width="1.500"/>
      ${curve('M100 54Q74 38 46 52', 40, 56, -118)}${curve('M288 114Q290 98 285 84', 284, 80, -12, '#cdb878', 3.500)}
      ${T(72, 34, '1かい まわる', 12.5, WHITE)}
      ${tag(254, 146, 'きょう', null, null)}${tag(254, 42, 'あした', null, null)}
      <rect y="190" width="320" height="62" fill="#4f8fb5"/><path d="M0 192${'q10 -5 20 0t20 0'.repeat(8)}V200H0Z" fill="#7fc0dc"/>
      ${tag(160, 210, 'まんちょう → つぎの まんちょう 12じかん25ふん', null, null, 11.5)}
      ${tag(160, 235, 'まいにち やく 50ぷん おそく なる', null, null, 13)}`);

  // ---------- たいようの ちからは はんぶん ----------
  add('stide-sun', '320 206', 'たいようも しおを おこすが、その ちからは つきの やく はんぶん', `
      <defs><linearGradient id="stide-sun-b"><stop stop-color="#6d6a80"/><stop offset=".5" stop-color="#334a6d"/><stop offset="1" stop-color="#26344f"/></linearGradient></defs>
      <rect width="320" height="206" fill="url(#stide-sun-b)"/>${stars([[96, 20], [180, 16], [300, 26], [214, 150], [306, 140], [110, 164]])}
      <circle cx="4" cy="92" r="78" fill="#f2cf6b" opacity=".18"/><circle cx="4" cy="92" r="64" fill="#f2cf6b" opacity=".35"/><circle cx="4" cy="92" r="52" fill="#f2cf6b"/>
      ${bulge(148, 92, 38, 31)}${earth(148, 92, 28)}
      ${arrow(72, 92, 270, 30, '#f2cf6b', 11)}${arrow(260, 92, 90, 65, '#b9a8e0', 11)}
      ${moonL(286, 92, 17)}
      
      ${tag2(68, 170, 'たいよう', 'はんぶんくらい', 97, 92, 13)}${tag2(236, 170, 'つき', '1', 222, 92, 13)}`);

  // ---------- おおしおと こしお ----------
  {
    // みちひきの さ：きしの かべ。hi と lo は みずの たかさ
    const pier = (x, y, hi, lo) => `<rect x="${x}" y="${y}" width="78" height="82" rx="6" fill="#d6ecef"/><path d="M${x} ${y + hi}H${x + 78}V${y + 76}Q${x + 78} ${y + 82} ${x + 72} ${y + 82}H${x + 6}Q${x} ${y + 82} ${x} ${y + 76}Z" fill="#a9d8e8"/><path d="M${x} ${y + lo}H${x + 78}V${y + 76}Q${x + 78} ${y + 82} ${x + 72} ${y + 82}H${x + 6}Q${x} ${y + 82} ${x} ${y + 76}Z" fill="${SEA}"/><path d="M${x + 52} ${y + 10}H${x + 78}V${y + 76}Q${x + 78} ${y + 82} ${x + 72} ${y + 82}H${x + 52}Z" fill="#c9ab78"/><path d="M${x + 52} ${y + 10}H${x + 58}V${y + 82}H${x + 52}Z" fill="#e6cba0"/><path d="M${x} ${y + hi}H${x + 52}M${x} ${y + lo}H${x + 52}" stroke="${WHITE}" stroke-width="2"/><path d="M${x + 25} ${y + hi + 4}l5 7h-10zM${x + 25} ${y + lo - 4}l5 -7h-10z" fill="#c9634e"/><path d="M${x + 25} ${y + hi + 8}V${y + lo - 8}" stroke="#c9634e" stroke-width="3"/>`;
    const S = y => `<circle cx="0" cy="${y}" r="40" fill="#f2cf6b" opacity=".25"/><circle cx="0" cy="${y}" r="27" fill="#f2cf6b"/>`;
    add('stide-spring-neap', '320 292', 'しんげつと まんげつの ころは、つきと たいようが ちきゅうから みて いっちょくせんに かさなり、みちひきの さが おおきい おおしお。はんげつの ころは、さが ちいさい こしお', `
      ${bg(292, '#33496c')}<rect y="146" width="320" height="146" fill="#263752"/>${stars([[60, 18], [214, 18], [48, 128], [40, 164], [214, 272], [70, 274]])}
      ${S(70)}${S(218)}
      <path d="M30 70H210" stroke="#f2cf6b" stroke-width="2" stroke-dasharray="4 5" opacity=".7"/><path d="M30 218H112M136 172V262" stroke="#f2cf6b" stroke-width="2" stroke-dasharray="4 5" opacity=".7"/>
      ${bulge(136, 70, 37, 21)}${earth(136, 70, 20)}${moonL(66, 70, 10)}${moonL(204, 70, 10)}
      ${bulge(136, 218, 24, 27)}${earth(136, 218, 20)}${moonL(136, 174, 10)}${moonL(136, 262, 10)}
      ${pier(234, 34, 14, 68)}${pier(234, 186, 30, 56)}
      ${T(66, 52, 'しんげつ', 12, WHITE)}${T(204, 52, 'まんげつ', 12, WHITE)}${T(176, 178, 'はんげつ', 12, WHITE)}${T(176, 266, 'はんげつ', 12, WHITE)}${T(28, 114, 'たいよう', 12, WHITE)}
      ${tag(273, 18, 'おおしお', null, null, 13)}${tag(273, 169, 'こしお', null, null, 13)}${T(273, 134, 'さが おおきい', 12, WHITE)}${T(273, 285, 'さが ちいさい', 12, WHITE)}`);
  }


  // ---------- おおしおは すこし おくれる ----------
  {
    // 1にち = 270/29.5。おおしおは しんげつ・まんげつの 1.5にち あと
    const d = 270 / 29.5, X0 = 24, A = t => 17 + 13 * Math.cos(2 * Math.PI * (t - 1.5) / 14.75), Y = 100;
    let top = '', bot = '', bars = '';
    for (let t = -3; t <= 32.5; t += 0.75) { const x = f1(X0 + t * d), a = A(t); top += `${top ? 'L' : 'M'}${x} ${f1(Y - a)}`; bot = `L${x} ${f1(Y + a)}` + bot; }
    for (let t = -2; t <= 32; t += 1) bars += `M${f1(X0 + t * d)} ${f1(Y - A(t))}V${f1(Y + A(t))}`;
    // 月（にほんから 見た かたち）。右から みちて いく
    const ph = (x, k) => `<circle cx="${x}" cy="26" r="11" fill="${k === 'full' ? '#e8d9a0' : '#1c2940'}"/>${k === 'new' ? `<circle cx="${x}" cy="26" r="11" fill="none" stroke="#8fa0c0" stroke-width="1.200"/>` : k === 'first' ? `<path d="M${x} 15A11 11 0 0 1 ${x} 37Z" fill="#e8d9a0"/>` : k === 'last' ? `<path d="M${x} 15A11 11 0 0 0 ${x} 37Z" fill="#e8d9a0"/>` : `<circle cx="${x - 4}" cy="24" r="2.600" fill="#cdb878"/><circle cx="${x + 4}" cy="30" r="2" fill="#cdb878"/>`}`;
    const n = i => f1(X0 + i * 14.75 * d), pk = i => f1(n(i) + 1.5 * d);
    add('stide-lag', '320 238', 'おおしおと こしおは しんげつから つぎの しんげつまでに 2かいずつ くる。おおしおは しんげつや まんげつの ちょうど そのときでは なく、にほんの ちかくでは 1〜2にち おくれる', `
      ${bg(238, '#d6ecef')}<rect width="320" height="62" fill="#2c3f5e"/>${stars([[58, 14], [122, 44], [196, 12], [262, 46]])}
      ${ph(n(0), 'new')}${ph(f1((n(0) + n(1)) / 2), 'first')}${ph(n(1), 'full')}${ph(f1((n(1) + n(2)) / 2), 'last')}${ph(n(2), 'new')}
      ${T(28, 54, 'しんげつ', 11.5, WHITE)}${T(n(1), 54, 'まんげつ', 11.5, WHITE)}${T(292, 54, 'しんげつ', 11.5, WHITE)}
      <path d="${bot.replace('L', 'M')}V238H330Z" fill="${SEA}"/><path d="${top}${bot}Z" fill="#9fd0e0"/><path d="${bars}" stroke="${SEA}" stroke-width="2.200" stroke-linecap="round" opacity=".75"/><path d="${top}" stroke="${WHITE}" stroke-width="2.200" fill="none"/>
      ${[0, 1].map(i => `<path d="M${n(i)} 62V142" stroke="#5d6c75" stroke-width="1.600" stroke-dasharray="3 4"/><path d="M${pk(i)} 70V130" stroke="#c9634e" stroke-width="3"/><path d="M${pk(i) - 5} 78L${pk(i)} 69L${pk(i) + 5} 78ZM${pk(i) - 5} 122L${pk(i)} 131L${pk(i) + 5} 122Z" fill="#c9634e"/><path d="M${n(i)} 142H${f1(pk(i) - 1)}" stroke="#f0a56a" stroke-width="3.500"/><path d="M${f1(pk(i) - 3)} 137L${f1(pk(i) + 4)} 142L${f1(pk(i) - 3)} 147Z" fill="#f0a56a"/>`).join('')}
      ${tag(50, 164, 'おおしお', pk(0), 124)}${tag(108, 146, 'こしお', f1(X0 + 8.9 * d), 101)}${tag(232, 146, 'こしお', f1(X0 + 23.6 * d), 101)}
      ${tag(192, 178, '1〜2にち おくれて おおしお', pk(1), 124)}
      ${tag(160, 216, 'ひとつきに おおしおが 2かい', null, null, 14)}`);
  }

  // ---------- さの くらべ ----------
  {
    // 1m = 9。ひとの たかさも おなじ しゃくど（1.6m = 14.4）
    const M = 9, B = 214, col = (x, m, c) => {
      const h = f1(m * M), t = f1(B - h);
      return `<path d="M${x} ${f1(t - 8)}H${x + 104}V260H${x}Z" fill="${c}"/><path d="M${x + 70} ${f1(t - 8)}H${x + 104}V260H${x + 70}Z" fill="#c9ab78"/><path d="M${x + 70} ${f1(t - 8)}H${x + 76}V260H${x + 70}Z" fill="#e6cba0"/><rect x="${x + 68}" y="${f1(t - 11)}" width="36" height="4" fill="#a98a63"/>
        <rect x="${x}" y="${t}" width="70" height="${h}" fill="#9fd4e6"/><rect x="${x}" y="${B}" width="70" height="46" fill="${SEA}"/><path d="M${x} ${B}H${x + 70}" stroke="${WHITE}" stroke-width="1.600"/><path d="M${x} ${t}H${x + 70}" stroke="${WHITE}" stroke-width="1.600"/>
        ${m > 2 ? `<path d="M${x + 14} ${f1(t + 6)}V${B - 6}" stroke="#c9634e" stroke-width="4"/><path d="M${x + 7} ${f1(t + 11)}l7 -10l7 10zM${x + 7} ${B - 11}l7 10l7 -10z" fill="#c9634e"/>` : ''}${person(x + 88, f1(t - 11), 0.36, { top: '#c9634e' })}`;
    };
    const boat = (x, y) => `<path d="M${x - 13} ${y - 5}H${x + 13}L${x + 9} ${y + 3}H${x - 9}Z" fill="#e09d62"/><path d="M${x - 1} ${y - 7}V${y - 20}L${x - 9} ${y - 7}Z" fill="#dfe6e8"/><path d="M${x + 1} ${y - 7}V${y - 23}L${x + 10} ${y - 7}Z" fill="${WHITE}"/>`;
    add('stide-range', '320 280', 'みちひきの さの くらべ。にほんかいは すうじゅっセンチ、ありあけかいは さいだい やく 6メートル、カナダの ファンディわんでは 16メートルに なる ところも ある', `
      ${bg(280, '#d6ecef')}${cloud(52, 44, 1)}${cloud(160, 74, 0.8)}
      ${col(0, 0.34, '#d6ecef')}${col(108, 6, '#d6ecef')}${col(216, 16, '#d6ecef')}
      ${boat(40, 211)}${boat(151, 160)}${boat(256, 70)}
      <path d="M104 0V260H108V0ZM212 0V260H216V0Z" fill="${WHITE}" opacity=".9"/><rect y="238" width="320" height="42" fill="#c9ab78"/>
      ${tag2(48, 164, 'すうじゅっ', 'センチ', 20, 212)}${tag(160, 122, 'やく 6m', null, null, 14)}${tag(254, 30, '16m', null, null, 14)}
      ${T(52, 263, 'にほんかい', 13)}${T(160, 263, 'ありあけかい', 13)}${T(268, 263, 'ファンディわん', 13)}`);
  }

  // ---------- ありあけかい ----------
  add('stide-ariake', '320 250', 'ありあけかいは ほそながい わん。わんの なかを みずが いったり きたり する じかん（やく はんにち）が、そとの うみの しおの じかんと ちかいので、ぶらんこを ゆれに あわせて おすように ゆれが おおきく なる', `
      <defs><linearGradient id="stide-ariake-b" x2="0" y2="1"><stop offset=".6" stop-color="#7fc0dc"/><stop offset="1" stop-color="${SEA}"/></linearGradient></defs><rect width="170" height="250" fill="${SEA}"/><path d="M0 0H170V200Q150 190 132 194Q116 186 112 164Q120 130 108 96Q106 60 88 28Q70 14 60 34Q50 62 58 98Q50 130 60 166Q56 188 34 192Q14 186 0 198Z" fill="#e9dcae"/><path d="M0 0H170V192Q150 182 136 186Q122 178 118 162Q126 130 114 96Q112 56 92 24Q70 6 54 32Q44 62 52 98Q44 130 54 164Q50 180 32 184Q14 178 0 188Z" fill="#a9cf95"/><path d="M0 0H50Q36 60 44 98Q36 130 42 160Q20 150 0 160ZM170 0H104Q124 40 126 96Q136 130 130 158Q150 164 170 170Z" fill="#8fbf83"/>
      <path d="M88 28Q70 14 60 34Q50 62 58 98Q50 130 60 166Q60 182 52 192H122Q114 182 112 164Q120 130 108 96Q106 60 88 28Z" fill="url(#stide-ariake-b)"/>
      ${arrow(75, 60, 0, 104, WHITE, 8)}${arrow(97, 176, 180, 104, '#f0a56a', 8)}
      ${tree(22, 72, 0.8)}${tree(148, 104, 0.9, '#4f8f6c')}${tree(24, 150, 0.7, '#4f8f6c')}${tree(150, 156, 0.8)}
      <path d="M4 214q10 -5 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" stroke="${FOAM}" stroke-width="2.400" fill="none"/>
      <rect x="170" width="150" height="250" fill="#d6ecef"/>${cloud(212, 26, 0.8)}<path d="M170 156Q240 144 320 158V250H170Z" fill="#a9cf95"/><path d="M170 178Q240 168 320 180V250H170Z" fill="#d9c08f"/>
      <path d="M214 186L226 46M306 186L294 46" stroke="#5d6c75" stroke-width="5" stroke-linecap="round"/><path d="M222 46H298" stroke="#7b8e98" stroke-width="6" stroke-linecap="round"/>
      <path d="M260 48L244 152M260 48L284 148" stroke="#8a6449" stroke-width="1.600" stroke-dasharray="3 4" opacity=".6"/>
      ${curve('M246 170Q262 176 280 169', 286, 166, 72, '#c97f3e', 3.5)}
      <g transform="rotate(-14 266 48)"><path d="M259 48V140M273 48V140" stroke="#8a6449" stroke-width="2"/>${person(266, 153, 0.95, { top: '#c9634e', bottom: '#4f6f8c', long: true, hair: '#6b4a35', legs: false, arm: '<path d="M-6 -21.500L-7.600 -30M6 -21.500L7.600 -30" stroke="#c9634e" stroke-width="3.600" stroke-linecap="round"/>' })}<rect x="254" y="139" width="24" height="5" rx="2" fill="#b0835a"/><path d="M262 143L263 154M270 143L271 154" stroke="#4f6f8c" stroke-width="4.400" stroke-linecap="round"/></g>
      ${person(200, 192, 1.45, { top: '#5f9f7f', bottom: '#5a5f70', hair: '#4a3a30', arm: '<path d="M-6 -21L-8 -13M5 -21.500L16 -24" stroke="#5f9f7f" stroke-width="3.600" stroke-linecap="round"/><circle cx="17.500" cy="-24.300" r="1.900" fill="#f3cfae"/>' })}
      <path d="M170 0V222" stroke="${WHITE}" stroke-width="5"/><rect y="220" width="320" height="30" fill="${DEEP}"/>
      ${tag2(126, 38, 'ほそながい', 'わん', 80, 36)}${tag(244, 208, 'ぶらんこと おなじ', null, null)}
      ${tag(160, 235, 'そとの しおと ゆれる じかんが ちかい', null, null, 12)}`);

  // ---------- なみを たす ----------
  {
    const W = [[8, 48, 0.2, '#8f83bf', '#dcd6ee'], [6.5, 96, 1.4, '#c97f3e', '#f5dcc0'], [3.6, 23, 0.6, '#4f8f6c', '#cfe5d2']];
    const v = (w, x) => w[0] * Math.sin(2 * Math.PI * x / w[1] + w[2]);
    const line = (y, g, a = 16, b = 220, k = 4) => { let p = ''; for (let x = a; x <= b; x += k) p += `${p ? 'L' : 'M'}${x} ${f1(y - g(x))}`; return p; };
    const plus = (x, y) => `<path d="M${x - 6} ${y}H${x + 6}M${x} ${y - 6}V${y + 6}" stroke="#8a6449" stroke-width="3.500" stroke-linecap="round"/>`;
    const sum = x => 1.1 * W.reduce((a, w) => a + v(w, x), 0);
    add('stide-harmonic', '320 266', 'しおの ゆれを、しゅうきの ちがう たくさんの なみ（ぶんちょう）に わけ、それを たしあわせて よそうする。きしょうちょうの ちょういひょうは 60この ぶんちょうで けいさん', `
      ${bg(266, '#e9dcc4')}
      ${W.map((w, i) => { const y = 28 + i * 44; return `<rect x="10" y="${y - 15}" width="216" height="32" rx="8" fill="${w[4]}"/><path d="M16 ${y}H220" stroke="${WHITE}" stroke-width="1.600"/><path d="${line(y, x => v(w, x))}" stroke="${w[3]}" stroke-width="3.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${tag(272, y, ['なみ1', 'なみ2', 'なみ3…'][i], null, null, 13)}`; }).join('')}
      ${plus(118, 51)}${plus(118, 95)}
      ${arrow(118, 158, 180, 16, '#c97f3e', 9)}${tag(222, 146, '60この なみを たす', null, null, 13)}
      <rect y="164" width="320" height="102" fill="#cfe8ee"/><path d="${line(206, sum, 0, 321, 3)}V266H0Z" fill="${SEA}"/><path d="${line(206, sum, 0, 321, 3)}" stroke="${FOAM}" stroke-width="3" fill="none" stroke-linejoin="round"/>
      <path d="M262 266V178H282V266Z" fill="#a98a63"/><path d="M262 178H268V266H262Z" fill="#c9ab78"/><path d="M262 186h7M262 194h7M262 202h7M262 210h7M262 218h7M262 226h7M262 234h7" stroke="${INK}" stroke-width="1.300"/>
      ${tag(130, 246, 'しおの よそう', null, null, 14)}`);
  }

  // ---------- しおが わかるまで ----------
  {
    const P = [[0, 0, '#2c3f5e'], [160, 0, '#33496c'], [0, 130, '#dfe3cf'], [160, 130, '#d6ecef'], [0, 260, '#e9dcc4'], [160, 260, '#d3e6ea']];
    const cap = (i, y, a, b, c) => { const [x, y0] = P[i]; return `<g transform="translate(${x} ${y0})"><rect y="82" width="160" height="48" fill="${i % 4 === 0 || i === 3 ? '#e6cba0' : '#dcbd8c'}"/><rect x="5" y="5" width="${y.length > 6 ? 92 : y.length > 4 ? 66 : 48}" height="19" rx="9.500" fill="#4f7fa8"/>${T(y.length > 6 ? 51 : y.length > 4 ? 38 : 29, 19, y, 12, WHITE, 'middle', 700)}${T(80, 95, a, 11.5, '', 'middle', 700)}${T(80, 109, b, 11.5)}${c ? T(80, 123, c, 11.5) : ''}</g>`; };
    const gear = (x, y, r, n, c, c2) => { let p = ''; for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n; p += `M${f1(x + Math.cos(a) * (r - 2))} ${f1(y + Math.sin(a) * (r - 2))}L${f1(x + Math.cos(a) * (r + 3))} ${f1(y + Math.sin(a) * (r + 3))}`; } return `<path d="${p}" stroke="${c}" stroke-width="4"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r * 0.6}" fill="${c2}"/><circle cx="${x}" cy="${y}" r="2.500" fill="${INK}"/>`; };
    const wv = (x, y, a, l, n, c, w = 2.6) => `<path d="M${x} ${y}q${l / 4} ${-a} ${l / 2} 0t${l / 2} 0${`t${l / 2} 0t${l / 2} 0`.repeat(n - 1)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
    add('stide-history', '320 390', 'しおの みちひきが わかって きた ねんぴょう。ガリレオは ちきゅうの うごきで せつめい、ケプラーたちは つきの せい、1687ねん ニュートン、1867ねんごろ ケルビンきょう、1873ねん けいさんする きかい、1899ねん にほんで よほう', `
      ${P.map(([x, y, c]) => `<rect x="${x}" y="${y}" width="160" height="130" fill="${c}"/>`).join('')}
      ${stars([[116, 14], [18, 40], [150, 60], [180, 44], [304, 70], [280, 14], [214, 66]])}
      <ellipse cx="66" cy="54" rx="58" ry="22" fill="none" stroke="#7f8fb0" stroke-width="2" stroke-dasharray="3 5"/><circle cx="60" cy="54" r="15" fill="#f2cf6b" opacity=".3"/><circle cx="60" cy="54" r="10" fill="#f2cf6b"/>${earth(118, 54, 15)}${curve('M137 62Q140 48 130 38', 127, 35, -48, '#f0a56a', 3)}${curve('M108 70Q96 77 82 77', 0, 0, 0, '#f0a56a', 3).replace(/<path transform.*/, '')}<path d="M100 76L110 66L112 77Z" fill="#f0a56a"/>
      ${moon(288, 40, 14)}<path d="M160 66Q196 54 226 62T320 66V84H160Z" fill="${SEA}"/><path d="M160 66Q196 54 226 62T320 66" stroke="${FOAM}" stroke-width="2.400" fill="none"/>${arrow(262, 44, 62, 34, '#f0a56a', 6)}
      <rect y="190" width="160" height="24" fill="#b0835a"/><path d="M14 194L50 186L86 194V204L50 197L14 204Z" fill="#8a3a2c"/><path d="M16 192Q34 180 50 188V197Q34 190 16 200ZM84 192Q66 180 50 188V197Q66 190 84 200Z" fill="${WHITE}"/><path d="M22 192q12 -5 23 -2M55 190q12 -3 23 2" stroke="#a09a8c" stroke-width="1.200" fill="none"/>${earth(98, 164, 13)}${moon(148, 164, 7)}<path d="M113 160H128M140 168H122" stroke="#c9634e" stroke-width="2.200"/><path d="M127 156l7 4l-7 4zM123 164l-7 4l7 4z" fill="#c9634e"/>
      <rect x="176" y="156" width="128" height="50" rx="4" fill="${WHITE}"/><path d="M176 166L304 166" stroke="#e8e2d2" stroke-width="1"/>${wv(184, 182, 20, 40, 1, SEA, 3.4)}${next(231, 182)}${wv(246, 167, 9, 24, 2, '#8f83bf')}${wv(246, 182, 10, 48, 1, '#c97f3e')}${wv(246, 196, 7, 12, 4, '#4f8f6c')}
      <rect x="10" y="288" width="140" height="50" rx="4" fill="#a8744c"/><rect x="14" y="292" width="132" height="42" fill="#7f5637"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => gear(24 + (i % 5) * 28, i < 5 ? 302 : 324, i % 2 ? 6.5 : 8, 8, i % 2 ? '#d9b04a' : '#e5c878', '#a98334')).join('')}
      <path d="M160 322H320V344H160Z" fill="${SEA}"/><path d="M160 322q10 -4 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" stroke="${FOAM}" stroke-width="2.200" fill="none"/><path d="M236 334V320H320V342H236Z" fill="#b89a70"/>${person(256, 321, 0.95, { top: '#2f4666', bottom: '#2f4666', hair: '#2f2a28', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L16 -18" stroke="#2f4666" stroke-width="3.600" stroke-linecap="round"/><circle cx="17" cy="-17.500" r="1.800" fill="#f3cfae"/>' })}<rect x="272" y="288" width="42" height="28" rx="2" fill="${WHITE}"/>${wv(276, 302, 12, 17, 2, SEA, 2.2)}<path d="M282 316L278 322M304 316L308 322" stroke="#8a6449" stroke-width="2"/><path d="M184 326L188 334H214L220 326Z" fill="#c9634e"/><path d="M202 325V306L190 325ZM205 325V310L214 325Z" fill="${WHITE}"/>
      ${cap(0, '1600ねんだい', 'ガリレオ', 'ちきゅうの うごきで', 'せつめい（つきは むし）')}${cap(1, '1600ねんだい', 'ケプラーたち', 'つきの せいだと', 'かんがえる')}${cap(2, '1687', 'ニュートン', 'ばんゆういんりょく')}${cap(3, '1867ごろ', 'ケルビンきょう', 'たくさんの なみに', 'わける')}${cap(4, '1873', 'しおを けいさんする きかい', '10の なみを', 'はぐるまで たす')}${cap(5, '1899', 'にほんの すいろぶ', 'しおの よほうを', 'けいさん')}
      <path d="M160 0V390M0 130H320M0 260H320" stroke="${WHITE}" stroke-width="4"/>`);
  }

})();
