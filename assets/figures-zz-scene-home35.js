// 場面の図：しましまの はみがきこ・はみがきと オレンジジュース・かがみの きほん
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const R1 = n => +n.toFixed(1);
  const RED = '#d2604f', RD = '#a84c39', BLU = '#4f7fa8', PASTE = '#fbf8ef', PSH = '#dcdcd2', SKIN = '#f3cfae', SKD = '#e0b08a';
  const ok = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5f9f7f"/><path d="M${R1(x - r * 0.45)} ${y}l${R1(r * 0.33)} ${R1(r * 0.36)}l${R1(r * 0.6)} ${R1(-r * 0.66)}" stroke="${WHITE}" stroke-width="${R1(r * 0.24)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ng = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#c9634e"/><path d="M${R1(x - r * 0.4)} ${R1(y - r * 0.4)}l${R1(r * 0.8)} ${R1(r * 0.8)}m0 ${R1(-r * 0.8)}l${R1(-r * 0.8)} ${R1(r * 0.8)}" stroke="${WHITE}" stroke-width="${R1(r * 0.24)}" stroke-linecap="round"/>`;
  const q = (x, y, r = 14) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e09d62"/>${T(x, y + r * 0.42, '？', r * 1.25, '#fff', 'middle', 700)}`;
  // しましまの ねりもの。d=とおりみち w=ふとさ
  const rope = (d, w = 20, c = RED) => { const L = (s, k, a = 'butt') => `<path d="${d}" stroke="${s}" stroke-width="${R1(w * k)}" fill="none" stroke-linecap="${a}"/>`; return `<path d="${d}" stroke="#7d99a6" stroke-width="${w}" fill="none" stroke-linecap="round" opacity=".35" transform="translate(1.5 3)"/>` + L(PASTE, 1, 'round') + L(c, 0.7) + L(PASTE, 0.42) + L(c, 0.14); };
  // ゆび。さきが (x, y)、rot=0 で うえむき
  const finger = (x, y, rot, l, w = 20) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="${-w / 2}" width="${w}" height="${l}" rx="${w / 2}" fill="${SKIN}"/><path d="M${w / 2 - 6} 4Q${w / 2} 4 ${w / 2} 11V${l}H${w / 2 - 5}Z" fill="${SKD}"/><path d="M${-w * 0.27} 11V7Q0 -1 ${w * 0.27} 7V11Q0 14 ${-w * 0.27} 11Z" fill="#fbe6d3"/></g>`;
  const tiles = (h, c = '#cfe3df', s = 46) => `${bg(h, c)}<path d="${rep(Math.ceil(h / s), i => `M0 ${i * s + 20}H320`)}${rep(Math.ceil(320 / s), i => `M${i * s + 24} 0V${h}`)}" stroke="${WHITE}" stroke-width="2" opacity=".6"/>`;
  const desk = (y, h, c = '#cfa87a', l = '#e2c299') => `<rect y="${y}" width="320" height="${h - y}" fill="${c}"/><rect y="${y}" width="320" height="6" fill="${l}"/>`;
  // はブラシの あたま（よこから）。x0 から みぎへ、y=けの うえ
  const brush = (x0, x1, y, hx, c = '#6a98bd', d = '#4f7fa8') => `<path d="M${hx} ${y + 21}H${x0 - 8}L${x0 - 2} ${y + 17}H${x1 + 4}Q${x1 + 9} ${y + 17} ${x1 + 9} ${y + 22}T${x1 + 4} ${y + 28}H${hx}Z" fill="${c}"/><path d="M${hx} ${y + 25}H${x1 + 8}Q${x1 + 7} ${y + 28} ${x1 + 4} ${y + 28}H${hx}Z" fill="${d}"/><rect x="${x0}" y="${y}" width="${x1 - x0}" height="17" fill="#f4f7f6"/><path d="M${x0 + 4} ${y + 1}${rep(Math.floor((x1 - x0) / 8), () => 'v16m8 -16')}" stroke="#b9cfd6" stroke-width="2.500"/>`;

  // ---------- かずを くらべる ----------
  const boxUp = (x, y, w, h, c, d, side) => `${shadow(x + w / 2 + 6, y + h, w * 0.72, 7)}<path d="M${x} ${y}l10 -9h${w}l-10 9z" fill="${WHITE}"/><path d="M${x + w} ${y}l10 -9v${h}l-10 9z" fill="${side}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f7f4ea"/><rect x="${x}" y="${y}" width="${w}" height="${R1(h * 0.42)}" fill="${c}"/><rect x="${x}" y="${R1(y + h * 0.42)}" width="${w}" height="4" fill="${d}"/>`;
  add('tp-look-ppm', '320 232', 'かぞくのはみがきこのはこのppmのかずをならべてくらべる。こどもようとおとなようでかずがちがうか、みる', `
    ${tiles(232, '#d5e6e1')}${desk(166, 232, '#c79f73', '#dfbf95')}
    ${boxUp(30, 54, 100, 118, '#8fc09b', '#5f9f7f', '#477f63')}${boxUp(188, 42, 104, 130, '#6a98bd', '#4f7fa8', '#3d6688')}
    <circle cx="80" cy="92" r="6" fill="#fff" opacity=".45"/><path d="M52 90q8 -8 16 0t16 0t16 0t8 0" stroke="#fff" stroke-width="3.500" fill="none" opacity=".6" stroke-linecap="round"/><path d="M206 76h68M206 84h44" stroke="#fff" stroke-width="4" opacity=".55" stroke-linecap="round"/>
    ${T(80, 78, 'こども よう', 14, '#24513a', 'middle', 700)}${T(240, 64, 'おとな よう', 14.5, '#fff', 'middle', 700)}
    <rect x="37" y="114" width="86" height="42" rx="5" fill="#f7dc8c"/>${T(80, 132, '900〜1000', 14, '', 'middle', 700)}${T(80, 149, 'ppm', 13)}
    <rect x="193" y="104" width="94" height="46" rx="5" fill="#f3bd84"/>${T(240, 123, '1400〜1500', 14, '', 'middle', 700)}${T(240, 141, 'ppm', 13)}
    ${q(162, 112, 15)}
    ${tag(160, 16, 'ppmの かずの ちがいを みる', null, null, 12.5)}${tag(160, 206, 'はこを ならべて くらべる', null, null, 13.5)}`);

  // ---------- しましまの しかけ ----------
  // よこから きった チューブ。くちが みぎ。y=まんなか
  const cutTube = y => `<path d="M10 ${y - 5}C50 ${y - 16} 84 ${y - 40} 140 ${y - 41}H224Q242 ${y - 41} 247 ${y - 15}H276V${y + 15}H247Q242 ${y + 41} 224 ${y + 41}H140C84 ${y + 40} 50 ${y + 16} 10 ${y + 5}Z" fill="#6a98bd"/><path d="M16 ${y}C60 ${y + 12} 84 ${y + 35} 140 ${y + 36}H222Q238 ${y + 34} 243 ${y + 10}H276V${y + 15}H247Q242 ${y + 41} 224 ${y + 41}H140C84 ${y + 40} 50 ${y + 16} 10 ${y + 5}Z" fill="#4a769c"/>
    <path d="M20 ${y - 1}C56 ${y - 12} 88 ${y - 35} 140 ${y - 36}H222Q238 ${y - 35} 243 ${y - 10}V${y + 10}Q238 ${y + 35} 222 ${y + 36}H140C88 ${y + 35} 56 ${y + 12} 20 ${y + 1}Z" fill="${PASTE}"/><path d="M40 ${y + 6}C76 ${y + 16} 96 ${y + 26} 140 ${y + 27}H190V${y + 36}H140C96 ${y + 35} 66 ${y + 18} 40 ${y + 6}Z" fill="${PSH}"/>
    <path d="M186 ${y - 36}H222Q238 ${y - 35} 243 ${y - 10}V${y + 10}Q238 ${y + 35} 222 ${y + 36}H186Q180 ${y} 186 ${y - 36}Z" fill="${RED}"/><path d="M185 ${y + 24}H236Q231 ${y + 35} 222 ${y + 36}H186Z" fill="${RD}"/><path d="M194 ${y - 30}H220" stroke="#e8958a" stroke-width="4" stroke-linecap="round"/><path d="M12 ${y - 6}v12" stroke="#3d6688" stroke-width="5"/>`;
  add('tp-st-inside', '320 214', '1955ねんのマラフィノさんのしかけ。チューブのほとんどはしろいねりもの。くちのちかくのまわりに、いろのねりものがつめてあり、まんなかにほそいパイプがある', `
    ${bg(214, '#e6dcc6')}<path d="M0 34H320M0 100H320M0 166H320" stroke="#d6c8ab" stroke-width="2"/>
    <path d="M12 12H296L306 200H20Z" fill="#7da0b0"/><path d="M12 12H296L305.500 192H19.500Z" fill="#9dbccb"/><path d="${rep(8, i => `M${46 + i * 33} 12L${50 + i * 33} 192`)}M14 48H298M16 84H300M17 120H302M18 156H304" stroke="#b9d1dc" stroke-width="1"/>
    ${shadow(150, 146, 134, 7, 0.2)}${cutTube(102)}
    <rect x="150" y="92" width="127" height="20" fill="#aab6bb"/><rect x="150" y="105" width="127" height="7" fill="#84939a"/><path d="M156 95.500H274" stroke="#e6ecee" stroke-width="2.500"/><ellipse cx="150" cy="102" rx="4" ry="10" fill="#6f7f88"/><ellipse cx="150.500" cy="102" rx="2.500" ry="7.500" fill="${PASTE}"/>
    ${[206, 219, 232].map(x => `<circle cx="${x}" cy="101" r="3.600" fill="#4a5459"/>`).join('')}
    ${tag(92, 102, 'しろい ねりもの', null, null, 12)}${tag(132, 48, 'ほそい パイプ', 170, 97)}${tag(252, 48, 'よこの あな', 232, 100)}${tag(234, 154, 'いろの ねりもの', 206, 126)}
    ${T(160, 185, '1955ねん マラフィノさんの しかけ', 13.5, '#23394a', 'middle', 700)}`);

  add('tp-st-squeeze', '320 232', 'しぼると、しろいねりものがパイプのなかをとおる。そのおしでいろのねりものがよこのあなからおしだされ、しろいながれのうえにすじになってのる', `
    ${tiles(232, '#bcdcd6')}${desk(186, 232, '#e3d8c2', '#f1e9d8')}
    ${brush(214, 296, 156, 0, '#e5b844', '#c4972f')}
    ${rope('M272 84Q297 84 297 112Q297 145 268 145H226', 20)}
    ${cutTube(84)}
    <rect x="150" y="74" width="127" height="20" fill="#93a5a8"/><rect x="150" y="77.500" width="127" height="13" fill="${PASTE}"/>
    ${[202, 217, 232].map(x => `<path d="M${x} 73h7v5h-7zM${x} 90h7v5h-7z" fill="${RED}"/>`).join('')}<path d="M202 77.500H277V80H209ZM202 90.500H277V88H209Z" fill="${RED}"/>
    <path d="M220 83H277V85H220Z" fill="${RED}"/>
    ${[205.5, 235.5].map(x => `${arrow(x, 72, 180, 10, '#ffe9b0', 4.500)}${arrow(x, 96, 0, 10, '#ffe9b0', 4.500)}`).join('')}
    ${arrow(196, 84, 90, 56, '#e09d62', 5.500)}
    ${finger(104, 58, 180, 66, 26)}${finger(88, 114, 60, 130, 26)}
    ${arrow(76, 54, 180, 18, '#c97f3e', 7)}
    ${tag(196, 18, 'ぎゅっと しぼる', 112, 40)}${tag(114, 164, 'いろが よこから しみだす', 205, 94)}
    ${tag(160, 210, 'しまは でる ときに できる', null, null, 13.5)}`);

  // たてた チューブ（くちが した、おしりが あいている）を きった え
  const upCut = (x, y, w, h, inner, wall = '#6a98bd') => { const a = w / 2; return `<path d="M${x - a} ${y}H${x + a}V${y + h - 22}Q${x + a} ${y + h - 6} ${x + 13} ${y + h}V${y + h + 8}H${x - 13}V${y + h}Q${x - a} ${y + h - 6} ${x - a} ${y + h - 22}Z" fill="${wall}"/><path d="M${x - a + 4} ${y}H${x + a - 4}V${y + h - 23}Q${x + a - 5} ${y + h - 9} ${x + 11} ${y + h - 4}H${x - 11}Q${x - a + 5} ${y + h - 9} ${x - a + 4} ${y + h - 23}Z" fill="#dfe9ea"/>${inner}<rect x="${x - 15}" y="${y + h + 6}" width="30" height="17" rx="2" fill="#4f7fa8"/><rect x="${x + 5}" y="${y + h + 6}" width="10" height="17" rx="2" fill="#3d6688"/>`; };
  add('tp-st-wax', '320 238', 'つめるとき、いろのねりもののひょうめんをろうのうすいまくでおおい、しろとまざらないようにするやりかたも、とっきょにかいてある', `
    ${bg(238, '#e8dfcf')}<rect y="150" width="320" height="88" fill="#cbbd9f"/><rect y="147" width="320" height="4" fill="${WHITE}"/><rect y="207" width="320" height="31" fill="#7d8d96"/><rect y="207" width="320" height="4" fill="#a3b1b8"/>
    <path d="M84 0H156V8L134 24H106L84 8Z" fill="#8fa0a8"/><path d="M134 0H156V8L134 24H126Z" fill="#6f8087"/><rect x="100" y="24" width="40" height="12" fill="#6f8087"/>
    ${upCut(120, 58, 84, 126, `<path d="M82 88Q120 80 158 88V146H82Z" fill="${PASTE}"/><path d="M146 86L158 88V146H146Z" fill="${PSH}"/><path d="M82 142H158V161Q157 175 131 180H109Q83 175 82 161Z" fill="${RED}"/><path d="M144 142H158V161Q157 172 138 178Z" fill="${RD}"/><rect x="112" y="104" width="16" height="84" fill="#aab6bb"/><rect x="122" y="104" width="6" height="84" fill="#84939a"/><path d="M82 138H112V144H82ZM128 138H158V144H128Z" fill="#f0c65a"/><path d="M82 138H112V140H82ZM128 138H158V140H128Z" fill="#fbe7a8"/><path d="M103 36H137L133 92Q120 98 107 92Z" fill="${PASTE}"/><path d="M128 36H137L133 88H127Z" fill="${PSH}"/>`)}
    <rect x="214" y="98" width="76" height="82" fill="#b5a684"/><rect x="210" y="94" width="76" height="82" fill="#fbf1d9"/><path d="M220 112h56M220 120h40" stroke="#b7a88a" stroke-width="2.500" stroke-linecap="round"/><path d="M226 132H250V146H226Z" fill="#dfe4e3"/><path d="M250 132H264Q270 132 271 137H279V141H271Q270 146 264 146H250Z" fill="#e0988c"/><rect x="248" y="131" width="3" height="16" fill="#e5b844"/><circle cx="248" cy="97" r="4" fill="#c9634e"/>
    ${T(248, 172, 'とっきょ', 12)}
    ${tag(44, 112, 'しろ', 94, 112, 13)}${tag(42, 166, 'いろ', 94, 160, 13)}${tag(236, 62, 'ろうの うすい まく', 147, 141, 12.5)}
    ${T(160, 229, 'つめる ときに しきりを つくる', 14, '#fffdf8', 'middle', 700)}`);

  add('tp-st-nozzle', '320 252', '1972〜1975ねんのマンナーラさんのくだ。まんなかをしろがとおり、まわりのすきまのあおが、ほそいわれめからまんなかへはいって、たてのすじになる', `
    ${bg(252, '#dbe4d6')}<path d="M0 0H320V14H0Z" fill="#9aa99a"/><rect y="196" width="320" height="56" fill="#b9c4b0"/><rect y="193" width="320" height="4" fill="${WHITE}"/>
    ${shadow(262, 236, 40, 5)}
    <path d="M0 48H66V76H0Z" fill="#7d8d96"/><path d="M0 52H66V72H0Z" fill="#6f9fc4"/>
    <path d="M62 34H178V134L148 164H92L62 134Z" fill="#7d8d96"/><path d="M168 34H178V134L148 164H138Z" fill="#5d6c75"/><path d="M68 40H172V131L145 158H95L68 131Z" fill="#6f9fc4"/><path d="M152 40H172V131L152 151Z" fill="${BLU}"/><path d="M60 52H70V72H60Z" fill="#6f9fc4"/>
    <path d="M92 0H148V196H92Z" fill="#a9b6bc"/><path d="M97 0H143V196H97Z" fill="${PASTE}"/><path d="M133 0H143V196H133Z" fill="${PSH}"/>
    <path d="M91 108H98V140H91ZM142 108H149V140H142Z" fill="#6f9fc4"/><path d="M96 108Q105 118 104 134V196H97V108ZM144 108Q135 118 136 134V196H143V108Z" fill="${BLU}"/>
    <path d="M97 196H143V240Q120 250 97 240Z" fill="${PASTE}"/><path d="M133 196H143V240L133 244Z" fill="${PSH}"/><path d="M97 196h7v47l-7 -3zM136 196h7v44l-7 3zM116.500 196h7v49h-7z" fill="${BLU}"/>
    ${arrow(120, 46, 180, 26, '#e09d62', 8)}${arrow(120, 98, 180, 22, '#e09d62', 8)}${arrow(52, 62, 90, 24, '#eaf3f8', 7)}
    ${arrow(113, 124, 90, 12, '#e09d62', 5)}${arrow(127, 124, 270, 12, '#e09d62', 5)}
    <circle cx="252" cy="186" r="41" fill="#8fa195"/><circle cx="250" cy="183" r="41" fill="${WHITE}"/><circle cx="250" cy="183" r="34" fill="${PASTE}"/><circle cx="250" cy="183" r="34" fill="#dcdcd2" opacity=".6"/><circle cx="248" cy="181" r="31" fill="${PASTE}"/>${[0, 90, 180, 270].map(r => `<path transform="rotate(${r} 250 183)" d="M243 150Q250 148 257 150L255 163Q250 168 245 163Z" fill="${BLU}"/>`).join('')}
    ${tag(182, 18, 'しろ', 136, 18, 13)}${tag(30, 98, 'あお', 78, 98, 13)}${tag(238, 88, 'ほそい われめ', 146, 116, 13)}${tag(250, 132, 'きりくち', null, null, 13)}
    <g class="lb"><rect x="192" y="44" width="116" height="20" rx="10" fill="${WHITE}"/>${T(250, 58.500, '1972〜1975ねん', 12.5)}</g><path d="M150 218Q180 230 200 208" stroke="#8a7a69" stroke-width="2.500" fill="none" stroke-dasharray="5 4"/>`);

  add('tp-st-fill-withdraw', '320 246', 'くだのさきをチューブのとじたがわのおくまでいれ、つめながらすこしずつひきぬく。しまのならびはそのままチューブのなかにのこり、しぼってもならびはかわらない', `
    ${bg(246, '#dde6ea')}<rect y="150" width="320" height="96" fill="#b4c3ca"/><path d="M0 0H320V12H0Z" fill="#7d929b"/>
    <rect y="196" width="320" height="50" fill="#93a5a8"/><rect y="194" width="320" height="6" fill="#5d6c75"/>
    ${[[56, 142], [160, 98], [264, 54]].map(([x, l]) => `${upCut(x, 44, 62, 124, `<path d="M${x - 27} ${l}H${x + 27}V144Q${x + 26} 157 ${x + 11} 163H${x - 11}Q${x - 26} 157 ${x - 27} 144Z" fill="${PASTE}"/><path d="M${x + 19} ${l}h8V144q-1 9 -8 14z" fill="${PSH}"/><path d="M${x - 17} ${l}h5V162l-5 -2zM${x - 2.5} ${l}h5V163h-5zM${x + 12} ${l}h5V160l-5 2z" fill="${BLU}"/>`)}
      <rect x="${x - 12}" y="12" width="24" height="${l - 12}" fill="#c3ced2"/><rect x="${x + 4}" y="12" width="8" height="${l - 12}" fill="#8d9ca4"/><path d="M${x - 7} 12V${l - 3}" stroke="${WHITE}" stroke-width="3" opacity=".8"/><rect x="${x - 15}" y="${l - 6}" width="30" height="7" rx="1" fill="#5d6c75"/>`).join('')}
    ${arrow(108, 74, 0, 34, '#e09d62', 9)}${arrow(212, 50, 0, 34, '#e09d62', 9)}
    ${tag(108, 28, 'ひきぬく', null, null, 12)}
    ${T(56, 217, 'はじめ', 13, '', 'middle', 700)}${T(160, 217, 'とちゅう', 13, '', 'middle', 700)}${T(264, 217, 'おわり', 13, '', 'middle', 700)}
    ${T(160, 237, 'キャップの がわを したに して おくから つめる', 12.5)}`);

  // なかが みえる まどの ついた チューブ
  const win = (x, y, fill) => `${shadow(x + 62, y + 56, 64, 6)}<path d="M${x} ${y}H${x + 9}L${x + 98} ${y + 4}Q${x + 109} ${y + 5} ${x + 109} ${y + 17}V${y + 35}Q${x + 109} ${y + 47} ${x + 98} ${y + 48}L${x + 9} ${y + 52}H${x}Z" fill="#7fb0d0"/><path d="M${x} ${y + 42}L${x + 107} ${y + 40}Q${x + 105} ${y + 47} ${x + 98} ${y + 48}L${x + 9} ${y + 52}H${x}Z" fill="#4f7fa8"/><rect x="${x}" y="${y}" width="9" height="52" fill="#d5d9d8"/><rect x="${x + 108}" y="${y + 13}" width="15" height="26" rx="2" fill="#4f7fa8"/>${fill}`;
  add('tp-st-thick', '320 218', 'しろといろは、べつのへやにわかれていない。どちらもかたいねりものなので、ふつうはまざらない。でもチューブをよくもむと、まざってしまう', `
    ${bg(218, '#cfe3df')}<path d="M160 0H320V218H160Z" fill="#f1d3cb"/><path d="M0 140H160V218H0Z" fill="#a9c9c1"/><path d="M160 140H320V218H160Z" fill="#dcaea3"/><path d="M0 138H320V142H0Z" fill="${WHITE}"/>
    ${win(18, 78, `<rect x="36" y="88" width="82" height="31" rx="8" fill="${PASTE}"/><path d="M36 95H118M36 103.500H118M36 112H118" stroke="${RED}" stroke-width="3.500"/>`)}
    ${win(184, 78, `<rect x="202" y="88" width="82" height="31" rx="8" fill="#eda69c"/><path d="M208 100q8 -10 18 -2t18 0t18 2t18 -4M210 112q12 -8 20 -2t22 -1t24 2" stroke="#f9d3cc" stroke-width="4" fill="none" stroke-linecap="round"/>`)}
    ${finger(222, 90, 180, 54, 22)}${finger(258, 90, 180, 54, 22)}
    <path d="M198 66q-8 -7 -3 -16M282 66q8 -7 3 -16" stroke="#c97f3e" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${rope('M40 58H112', 15)}
    ${ok(24, 158, 10)}${ng(184, 158, 10)}
    ${T(38, 163, 'まざらない', 14, '', 'start', 700)}${T(198, 163, 'ピンクに まざる', 14, '', 'start', 700)}
    ${T(80, 190, 'ねっとり かたいから', 12.5)}${T(240, 190, 'よく もむと', 12.5)}
    <g class="lb"><rect x="62" y="10" width="196" height="24" rx="12" fill="${WHITE}"/>${T(160, 27, 'へやは わかれて いない', 14.5, '', 'middle', 700)}</g>`);

  const rows = [['1955', 'マラフィノさんが しましまの', 'しかけを とっきょに', '#e6d2ae'], ['1960', 'アメリカで', '「ストライプ」が うられる', '#d9c6b4'], ['1965', 'イギリスで', '「シグナル」が うられる', '#c9d3c4'], ['1975', 'つめる ときに しまを つくる', 'くだの とっきょ', '#bfd3dd'], ['1990', '2しょくの しまの', 'しかけの とっきょ', '#cfe0cf']];
  const mini = (x, y, c, d) => `<path d="M${x} ${y - 12}H${x + 6}L${x + 40} ${y - 10}Q${x + 46} ${y - 9} ${x + 46} ${y - 4}V${y + 4}Q${x + 46} ${y + 9} ${x + 40} ${y + 10}L${x + 6} ${y + 12}H${x}Z" fill="${PASTE}"/><path d="M${x + 11} ${y - 8}L${x + 38} ${y - 7}V${y + 7}L${x + 11} ${y + 8}Z" fill="${c}"/><path d="M${x} ${y + 6}H${x + 45}Q${x + 44} ${y + 9} ${x + 40} ${y + 10}L${x + 6} ${y + 12}H${x}Z" fill="#5a6a70" opacity=".28"/><rect x="${x}" y="${y - 12}" width="6" height="24" fill="#c3cbcc"/><rect x="${x + 45}" y="${y - 6}" width="10" height="12" rx="1.500" fill="${d}"/>`;
  add('tp-st-timeline', '320 302', 'しましまのはみがきこのれきし。1955ねんにとっきょ、1960ねんごろアメリカでストライプ、1965ねんにイギリスでシグナル、1975ねんにつめるときにしまをつくるくだ、1990ねんに2しょくのしかけ', `
    ${bg(302, '#e6d2ae')}
    ${rows.map(([yr, a, b, c], i) => { const y = i * 60; return `<rect y="${y}" width="320" height="62" fill="${c}"/><rect y="${y + 54}" width="320" height="6" fill="#a97b52"/><rect y="${y + 54}" width="320" height="2" fill="#cf9f70"/>${T(34, y + (i === 1 ? 27 : 34), yr, 17, '', 'middle', 700)}${i === 1 ? T(34, y + 43, 'ごろ', 12) : ''}${T(143, y + 26, a, 12.5, '', 'start')}${T(143, y + 43, b, 12.5, '', 'start')}`; }).join('')}
    <path d="M0 300H320V302H0Z" fill="#a97b52"/>
    <path d="M74 14H128V54H74Z" fill="#fbf1d9"/><path d="M124 14H128V54H124Z" fill="#d9c7a0"/><path d="M80 26L92 22H100V42H92L80 38Z" fill="#cfd9dc"/><path d="M100 22H106Q112 23 113 28H120V36H113Q112 41 106 42H100Z" fill="${RED}"/><rect x="94" y="29.500" width="26" height="5" fill="#7d8d96"/><path d="M80 48h36" stroke="#b7a88a" stroke-width="2"/>
    ${shadow(102, 114, 30, 3)}${mini(72, 102, RED, RD)}<path d="M82 98h28M82 102h28M82 106h28" stroke="${PASTE}" stroke-width="1.600"/>${rope('M80 80H118', 8)}
    ${shadow(102, 174, 30, 3)}${mini(72, 162, '#7fb58f', '#5f9f7f')}<path d="M88 158l10 8M96 157l10 8" stroke="${PASTE}" stroke-width="3"/>${rope('M80 140H118', 8)}
    <path d="M82 184H122V204L112 214H92L82 204Z" fill="#6f9fc4"/><path d="M112 184H122V204L112 214Z" fill="${BLU}"/><rect x="95" y="182" width="14" height="38" fill="${PASTE}"/><path d="M95 202h3.500v28H95zM105.500 202h3.500v28h-3.500z" fill="${BLU}"/><path d="M98.500 214h7v16h-7z" fill="${PASTE}"/>
    ${shadow(102, 294, 30, 3)}${mini(72, 282, '#8a7fb0', '#6a5f92')}<path d="M80 258H120" stroke="${PASTE}" stroke-width="10" stroke-linecap="round"/><path d="M80 255H120" stroke="${RED}" stroke-width="2.200"/><path d="M80 261H120" stroke="${BLU}" stroke-width="2.200"/>`);

  add('tp-look-stripes', '320 228', 'しぼりはじめと、チューブがかるくなったころで、しまのかずやふとさがおなじか、よそうしてからみくらべる', `
    ${tiles(228, '#e4ddec', 52)}${desk(142, 228, '#b9a9c6', '#d8cce2')}
    ${shadow(84, 157, 74, 5)}${shadow(242, 157, 70, 5)}
    ${brush(74, 134, 124, 8)}${brush(234, 294, 124, 168, '#5f9f7f', '#477f63')}
    ${rope('M82 114H126', 18)}
    <path d="M12 54L22 42Q56 44 96 60L104 72L92 96Q46 92 12 54Z" fill="${RED}"/><path d="M16 60Q50 84 97 86L92 96Q46 92 12 54Z" fill="${RD}"/><path d="M34 50Q62 53 90 65" stroke="#eba399" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M10 58L24 38" stroke="#d5d9d8" stroke-width="6"/><path d="M103 72L112 77L105 93L95 89Z" fill="#c3cbcc"/>
    <path d="M176 60Q198 64 226 70L262 68V74L256 92Q220 88 176 66Z" fill="${RED}"/><path d="M176 63Q216 84 258 84L256 92Q220 88 176 66Z" fill="${RD}"/><path d="M206 70l8 6M222 72l6 8" stroke="${RD}" stroke-width="2" stroke-linecap="round"/><circle cx="178" cy="61" r="8.500" fill="${RED}"/><path d="M178 61m-4.500 0a4.500 4.500 0 1 1 4.500 4.500" stroke="#f0c0b8" stroke-width="2" fill="none"/><path d="M261 70L271 76L264 92L254 89Z" fill="#c3cbcc"/>
    <rect x="240" y="104" width="50" height="19" rx="9" fill="${PASTE}"/>${q(265, 111, 15)}
    ${tag(62, 20, 'はじめ', null, null, 14)}${tag(240, 20, 'おわりの ころ', null, null, 14)}
    ${T(160, 184, 'しまの かずと ふとさは おなじ？', 14.5, '', 'middle', 700)}${tag(160, 208, 'よそうしてから みくらべる', null, null, 13)}`);

  // ---------- はみがきと オレンジジュース ----------
  const bub = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".6"/><path d="M${R1(x - r * 0.6)} ${R1(y - r * 0.1)}A${R1(r * 0.6)} ${R1(r * 0.6)} 0 0 1 ${x} ${R1(y - r * 0.6)}" stroke="#fff" stroke-width="${R1(Math.max(1.2, r * 0.17))}" fill="none" stroke-linecap="round"/>`;
  const juice = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-13 -36H13L10 0H-10Z" fill="#e4eff2"/><path d="M-12 -28H12L9.500 -2H-9.500Z" fill="#ee9b3c"/><path d="M4 -28H12L9.500 -2H4Z" fill="#d17f26"/><path d="M-9 -31L-7.500 -6" stroke="#fff" stroke-width="2.500" stroke-linecap="round" opacity=".7"/><circle cx="12" cy="-37" r="8" fill="#ee9b3c"/><circle cx="12" cy="-37" r="6" fill="#f8c677"/><path d="M12 -43v12M6 -37h12" stroke="#ee9b3c" stroke-width="1.200"/></g>`;
  add('tp-oj-culprit', '320 234', 'げんいんは、あわをたてるラウリルりゅうさんナトリウム。みずになじむあたまと、あぶらになじむながいしっぽをもつ', `
    ${bg(234, '#a8d0cd')}<path d="M150 0H320V122H150Z" fill="#f0dcae"/><path d="M0 0H138Q156 30 140 60T146 122H0Z" fill="#a9cfe2"/><path d="M138 0Q156 30 140 60T146 122H166Q148 90 164 60T156 0Z" fill="#f0dcae"/>
    ${drop(26, 66, 8)}${drop(124, 106, 6)}${drop(18, 104, 5)}<path d="M286 22c8 10 10 14 10 18a10 10 0 0 1 -20 0c0 -4 2 -8 10 -18z" fill="#e0a82e"/><path d="M280 40a6 6 0 0 0 5 6" stroke="#fbe7a8" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    <path d="M104 74l15 -9l17 13l17 -13l17 13l17 -13l17 13l17 -13l17 13l17 -13l17 13l14 -9" stroke="#8a5f28" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M104 72l15 -9l17 13l17 -13l17 13l17 -13l17 13l17 -13l17 13l17 -13l17 13l14 -9" stroke="#c98f3f" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="82" cy="76" r="25" fill="#3d6688"/><circle cx="80" cy="73" r="24" fill="#4f7fa8"/><circle cx="73" cy="65" r="11" fill="#8fb8d6"/>
    <rect y="122" width="320" height="112" fill="#a8d0cd"/>
    <path d="M0 132Q18 118 40 128Q58 114 80 126Q104 112 124 126Q148 114 168 126Q192 114 214 126Q238 112 258 126Q284 114 320 130V122H0Z" fill="#a8d0cd"/>
    ${[[18, 142, 16], [44, 134, 9], [292, 140, 18], [306, 168, 14], [14, 172, 12], [280, 166, 10], [36, 164, 9]].map(a => bub(...a)).join('')}
    ${T(160, 145, 'ラウリルりゅうさん ナトリウム', 14, '', 'middle', 700)}${T(160, 163, 'あわを たてる もの（はっぽうざい）', 12.5)}
    ${brush(214, 286, 197, 0, '#e09d62', '#c97f3e')}${[[220, 195, 9], [234, 189, 12], [252, 191, 11], [268, 188, 12], [282, 194, 9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/>${bub(x, y, r)}`).join('')}
    ${tag(82, 26, 'みずに なじむ あたま', 80, 56, 11.5)}${tag(228, 108, 'あぶらに なじむ しっぽ', 238, 74, 11.5)}`);

  add('tp-oj-experiment', '320 250', '1980ねんのじっけん。7にんのがくせいが、うすいラウリルりゅうさんナトリウムのえきを1ぷんくちにふくんでから、あまい・しょっぱい・すっぱい・にがいあじをくらべた', `
    ${room(250, 128, '#dfe6d8', '#c4ad8c')}<rect x="16" y="36" width="288" height="40" rx="3" fill="#5f7f70"/><rect x="16" y="72" width="288" height="4" fill="#b0835a"/>
    ${rep(7, i => person(34 + i * 42, 142, 1.35, { top: ['#6a98bd', '#e09d62', '#7fb58f', '#c9634e', '#8a7fb0', '#e5b844', '#5f8f9f'][i], bottom: '#5a5f70', hair: ['#5a4334', '#8a5f3f', '#3f362f', '#b98a4a', '#5a4334', '#6b4a35', '#3f362f'][i], long: i % 2 === 1, skin: i === 2 || i === 6 ? '#c99368' : SKIN, legs: false, mouth: 'M-1.300 -27H1.300' }))}
    ${rep(7, i => `<circle cx="${29.5 + i * 42}" cy="104.500" r="4.200" fill="#fff" opacity=".28"/><circle cx="${38.5 + i * 42}" cy="104.500" r="4.200" fill="#fff" opacity=".28"/>`)}
    ${desk(126, 250, '#b98a5c', '#dcb487')}
    ${rep(7, i => `<path d="M${26 + i * 42} 118H${42 + i * 42}L${40 + i * 42} 134H${28 + i * 42}Z" fill="#e8f1f3"/><path d="M${27 + i * 42} 124H${41 + i * 42}L${40 + i * 42} 134H${28 + i * 42}Z" fill="#8fc0dc"/>`)}
    ${tag(160, 18, '1980ねん 7にんの がくせい', null, null, 13)}
    <circle cx="62" cy="178" r="22" fill="#5d6c75"/><circle cx="62" cy="178" r="18" fill="${WHITE}"/><path d="M62 178V160A18 18 0 1 1 61.900 160Z" fill="#8fc0dc" opacity=".55"/><path d="M62 178V165" stroke="${INK}" stroke-width="2.500" stroke-linecap="round"/><rect x="58" y="151" width="8" height="6" fill="#5d6c75"/>
    ${T(62, 217, 'うすい えきを', 13, '#fffdf8')}${T(62, 235, 'くちに 1ぷん', 13, '#fffdf8')}
    ${next(130, 188, '#ffe0b0')}
    ${[['あまい', '#f2b9b4', 188, 172], ['しょっぱい', '#f4f7f6', 270, 172], ['すっぱい', '#f0cf5e', 188, 220], ['にがい', '#8f6a4c', 270, 220]].map(([s, c, x, y]) => `<ellipse cx="${x + 1}" cy="${y + 10}" rx="37" ry="13" fill="#8d6540"/><ellipse cx="${x}" cy="${y + 7}" rx="37" ry="13" fill="${WHITE}"/><path d="M${x - 14} ${y - 16}H${x + 14}L${x + 10} ${y + 2}H${x - 10}Z" fill="#dfeaed"/><path d="M${x - 13} ${y - 11}H${x + 13}L${x + 10} ${y + 2}H${x - 10}Z" fill="${c}"/><ellipse cx="${x}" cy="${y - 11}" rx="13" ry="2.500" fill="#fff" opacity=".45"/>${T(x, y + 15, s, 12, '', 'middle', 700)}`).join('')}`);

  add('tp-oj-results', '320 256', 'あまい・しょっぱい・にがいはすこしよわくなった。すっぱさはほとんどかわらないが、クエンさんににがさがくわわった', `
    ${bg(256, '#efe2c8')}<rect y="112" width="320" height="144" fill="#f0b765"/><rect y="104" width="320" height="8" fill="#a97b52"/><rect y="104" width="320" height="3" fill="#cf9f70"/>
    ${[56, 160, 264].map(x => shadow(x - 14, 104, 28, 3)).join('')}
    <path d="M18 104V84L26 78H46V98L40 104Z" fill="#dfe4e3"/><path d="M18 84L26 78H46L40 84Z" fill="#fff"/><path d="M18 84H40V104H18Z" fill="#f6f6f1"/><path d="M28 78V64L34 59H52V74L47 78Z" fill="#dfe4e3"/><path d="M28 64H47V78H28Z" fill="#fbfbf6"/><path d="M28 64L34 59H52L47 64Z" fill="#fff"/>
    <path d="M132 72H158L162 104H128Z" fill="#dfeef2"/><path d="M130 86H160L162 104H128Z" fill="#fff"/><path d="M133 72Q133 58 145 58T157 72Z" fill="#8d9ca4"/><path d="M140 64h1M145 62h1M150 64h1M145 67h1" stroke="#3a3833" stroke-width="2" stroke-linecap="round"/><path d="M152 74h6l4 30h-8z" fill="#9db4bd" opacity=".5"/>
    <path d="M232 72H262V94Q262 104 252 104H242Q232 104 232 94Z" fill="#d5dadb"/><path d="M254 72H262V94Q262 104 252 104H248Q254 98 254 72Z" fill="#a9b4b8"/><ellipse cx="247" cy="72" rx="15" ry="4.500" fill="#6b4a35"/><path d="M262 78q9 0 8 8t-9 8" stroke="#a9b4b8" stroke-width="3.500" fill="none"/>
    ${[74, 178, 284].map(x => arrow(x, 98, 180, 22, '#6a98bd', 8)).join('')}
    ${tag(52, 42, 'あまい', null, null, 13)}${tag(156, 42, 'しょっぱい', null, null, 13)}${tag(262, 42, 'にがい', null, null, 13)}
    ${T(160, 22, 'どれも すこし よわく', 14.5, '#3d6688', 'middle', 700)}
    <circle cx="62" cy="168" r="33" fill="#ee9b3c"/><path d="M80 140A33 33 0 0 1 37 190A36 36 0 0 0 80 140Z" fill="#d17f26"/><circle cx="50" cy="154" r="8" fill="#f8c677" opacity=".7"/><path d="M62 137q6 -12 20 -10q-4 12 -20 10z" fill="#5f9f7f"/><circle cx="94" cy="184" r="20" fill="#ee9b3c"/><circle cx="94" cy="184" r="17" fill="#fbe3b5"/>${rep(8, i => `<path transform="rotate(${i * 45} 94 184)" d="M94 181L89.500 171Q94 167.500 98.500 171Z" fill="#f0a94a"/>`)}
    ${tag(62, 224, 'すっぱい', null, null, 14)}
    ${T(128, 145, 'すっぱさは そのまま', 13.5, '', 'start')}${T(136, 172, '＋', 20, '#7a3f1f', 'middle', 700)}
    <rect x="150" y="153" width="154" height="28" rx="6" fill="#7d5a42"/>${T(227, 172, 'にがさが くわわる！', 14, '#fffdf8', 'middle', 700)}
    ${T(208, 205, 'オレンジの すっぱさの', 13)}${T(208, 222, 'もとは クエンさん', 13)}`);

  // まくの つぶ。(x, y)=あたま、rot=しっぽが したむきで 0
  const lip = (x, y, rot = 0, s = 1, c = '#e39a55') => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-3 5q-2.500 7 0 13t0 12M3 5q2.500 7 0 13t0 12" stroke="#c39a4e" stroke-width="2.400" fill="none" stroke-linecap="round"/><circle r="8.500" fill="${c}"/><circle cx="-2.500" cy="-2.500" r="3" fill="#f7cfa0"/></g>`;
  const sls = (x, y, rot = 0, s = 1, c = '#4f7fa8', l = '#8fb8d6', t = '#35566f') => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 7l-3.500 6l7 7l-7 7l7 7l-4 7" stroke="${t}" stroke-width="3.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle r="10" fill="${c}"/><circle cx="-3" cy="-3" r="3.600" fill="${l}"/></g>`;
  add('tp-oj-membrane', '320 244', 'あじをかんじるさいぼうのまくは、あぶらになじむつぶがならんだうすいまく。せんざいのしっぽがそこへもぐりこんで、まくのならびをみだす', `
    ${bg(244, '#b9d9e4')}<path d="M0 104H320V168H0Z" fill="#f3dfae"/><path d="M0 166H320V244H0Z" fill="#eab8ae"/>
    ${bub(300, 66, 9)}
    ${[[12, 101], [33, 101], [54, 101], [75, 101], [96, 102, 4], [118, 107, 15], [166, 99, -14], [187, 105, 12], [236, 107, -16], [258, 102, -5], [280, 101], [301, 101]].map(([x, y, r]) => lip(x, y, r || 0)).join('')}
    ${[12, 33, 54, 75, 96, 118, 140, 163, 186, 210, 235, 258, 280, 301].map((x, i) => lip(x, [170, 170, 170, 170, 171, 176, 180, 175, 178, 181, 175, 171, 170, 170][i], 180 + [0, 0, 0, 0, 3, 9, -5, -10, 8, -4, -9, -3, 0, 0][i])).join('')}
    ${sls(142, 98, 3)}${sls(212, 98, -4)}${sls(172, 60, 24, 0.9)}${arrow(150, 78, 200, 12, '#c97f3e', 5)}
    <path d="M0 214Q80 204 160 212T320 210V244H0Z" fill="#dc9d92"/>
    ${tag(160, 18, 'したの あじの さいぼうの まく', null, null, 13.5)}
    ${tag(74, 52, 'あぶらに なじむ つぶ', 54, 97, 11.5)}${tag(262, 52, 'せんざい', 212, 93, 12.5)}
    ${T(160, 233, 'せんざいが もぐりこんで ならびを みだす', 13.5, '', 'middle', 700)}`);

  add('tp-oj-not-lock', '320 230', 'かぎあなひとつにぴったりくっつくのではなく、まくぜんたいをみだしているのだろう、とろんぶんはかんがえた', `
    ${bg(230, '#8a6a50')}<path d="M0 60H320M0 128H320M0 196H320" stroke="#7a5b43" stroke-width="2.500"/>
    <path d="M10 26Q86 12 160 28Q234 12 310 26V206Q234 194 160 210Q86 194 10 206Z" fill="#5f4734"/><path d="M14 22Q88 8 160 24V204Q88 188 14 200Z" fill="#fbf4e0"/><path d="M306 22Q232 8 160 24V204Q232 188 306 200Z" fill="#f5ebd0"/><path d="M160 24Q148 20 136 18V194Q150 198 160 204Q170 198 178 195V18Q168 20 160 24Z" fill="#d9c9a4" opacity=".6"/>
    ${T(76, 40, 'かぎあなに ぴったり', 11.5, '', 'middle', 700)}${T(240, 38, 'まくが みだれる', 13, '', 'middle', 700)}
    ${[34, 48, 112, 126].map(x => lip(x, 100, 0, 0.75) + lip(x, 150, 180, 0.75)).join('')}<path d="M58 92H72V104H70V116H90V104H88V92H102V158H58Z" fill="#8a7fb0"/><path d="M92 92H102V158H92Z" fill="#6a5f92"/>
    <path d="M73 78H87V104H89.500V115H70.500V104H73Z" fill="#4f7fa8"/><circle cx="80" cy="73" r="12" fill="#4f7fa8"/><circle cx="76" cy="69" r="4" fill="#8fb8d6"/>
    ${[[184, 98, -8], [198, 105, 12], [226, 97, -14], [240, 106, 10], [268, 98, -12], [283, 103, 6]].map(([x, y, r]) => lip(x, y, r, 0.75)).join('')}${[[184, 149, 176], [198, 154, 188], [212, 158, 180], [226, 151, 172], [240, 156, 190], [254, 159, 178], [268, 152, 170], [283, 150, 184]].map(([x, y, r]) => lip(x, y, r, 0.75)).join('')}${sls(212, 95, 4, 0.8)}${sls(254, 95, -5, 0.8)}
    ${ng(80, 177, 11)}${ok(234, 177, 11)}
    ${tag(160, 216, 'ろんぶんの かんがえ', null, null, 13)}`);

  const gleaf = (x, y, r, s = 1, c = '#6fa36a') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C-20 -10 -20 -36 0 -52C20 -36 20 -10 0 0Z" fill="${c}"/><path d="M0 0C20 -10 20 -36 0 -52Z" fill="#4f8453"/><path d="M0 0V-46M0 -14l-9 -7M0 -14l9 -7M0 -27l-9 -7M0 -27l9 -7" stroke="#b5d19c" stroke-width="1.500" fill="none"/></g>`;
  add('tp-oj-gymnema', '320 246', 'インドのしょくぶつギムネマのはっぱのせいぶんギムネマさんは、あまさをかんじにくくする。ろんぶんは、これもまくにもぐりこむせいしつがラウリルりゅうさんナトリウムとにているとしらべた', `
    ${bg(246, '#f1dcb0')}<path d="M0 104Q80 88 160 104T320 98V170H0Z" fill="#b9c98a"/>
    <path d="M64 160C60 120 84 96 70 60S84 20 78 0" stroke="#7d6a42" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${gleaf(74, 66, -72, 1)}${gleaf(74, 66, 66, 1, '#7fb375')}${gleaf(74, 116, -66, 1.1, '#7fb375')}${gleaf(74, 114, 70, 1.1)}${gleaf(78, 28, 60, 0.75)}${gleaf(78, 28, -64, 0.7, '#7fb375')}
    ${[[76, 88], [82, 84], [80, 92]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.500" fill="#f0cf5e"/>`).join('')}
    ${arrow(172, 82, 90, 24, '#c97f3e', 8)}
    ${person(222, 152, 2.300, { top: '#6a98bd', bottom: '#5a5f70', hair: '#3f362f', skin: '#d9a679', legs: false, mouth: 'M-2 -27H2' })}
    <path d="M262 92l-14 8M290 92l14 8" stroke="#f2b9b4" stroke-width="4" stroke-linecap="round"/><path d="M262 86L246 80V106L262 99ZM290 86L306 80V106L290 99Z" fill="#f7d3cf"/><circle cx="276" cy="92" r="16" fill="#e2999a"/><path d="M276 76a16 16 0 0 1 0 32q8 -16 0 -32z" fill="#c9777a"/><path d="M266 86q8 -8 16 -4" stroke="#fbe3e1" stroke-width="3" fill="none" stroke-linecap="round"/>
    <rect y="150" width="320" height="96" fill="#e0b98c"/><rect y="150" width="320" height="5" fill="#f3d9b4"/>
    ${[18, 34, 50, 92, 108, 124, 140, 180, 196, 212, 228, 270, 286, 302].map((x, i) => lip(x, 184, 0, 0.62)).join('')}
    ${sls(71, 180, 0, 0.8, '#5f9f7f', '#a9d3b8', '#3f6f55')}${sls(249, 180, 0, 0.8)}
    ${tag(80, 138, 'ギムネマの はっぱ', null, null, 12.500)}${tag(226, 22, 'あまさを かんじにくく する', null, null, 12)}${T(276, 126, 'あまい？', 13)}
    ${T(71, 166, 'ギムネマさん', 11.5)}${T(249, 166, 'せんざい', 11.5)}
    ${T(160, 234, 'まくに もぐりこむ ところが にている', 14, '', 'middle', 700)}`);

  add('tp-oj-minutes', '320 218', 'あじのかわりかたはすうふんだけ。じかんがたつと、もとにもどる', `
    ${tiles(218, '#cfe0ea', 58)}<path d="M160 0H320V218H160Z" fill="#fbe7a8" opacity=".35"/>
    <path d="M0 70C70 70 96 80 132 116S210 152 320 154V218H0Z" fill="#8f6a4c"/><path d="M0 70C70 70 96 80 132 116S210 152 320 154V161C210 160 166 154 126 124S70 78 0 78Z" fill="#b58a63"/>
    ${T(68, 130, 'にがく', 15, '#fffdf8', 'middle', 700)}${T(68, 149, 'かんじる', 15, '#fffdf8', 'middle', 700)}
    ${person(48, 74, 1.4, { top: '#6a98bd', mouth: 'M-2.500 -26.500Q-1.200 -28.500 0 -26.800T2.500 -26.500' })}<path d="M40 27l5 2.500M56 27l-5 2.500" stroke="${INK}" stroke-width="1.500" stroke-linecap="round"/>${juice(78, 74, 0.75)}
    ${person(256, 156, 1.6, { top: '#6a98bd', mouth: 'M-2.600 -28Q0 -24.500 2.600 -28' })}${juice(290, 156, 0.85)}
    <circle cx="164" cy="76" r="23" fill="#5d6c75"/><circle cx="164" cy="76" r="19" fill="${WHITE}"/><path d="M164 76V57A19 19 0 0 1 182 82Z" fill="#e09d62" opacity=".6"/><path d="M164 60v3M164 89v3M148 76h3M177 76h3" stroke="#8a7a69" stroke-width="2"/><path d="M164 76L177 80.500" stroke="${INK}" stroke-width="2.600" stroke-linecap="round"/><circle cx="164" cy="76" r="2.500" fill="${INK}"/>
    ${arrow(196, 120, 128, 40, '#e09d62', 8)}
    ${T(70, 200, 'みがいた すぐ', 13.5, '#fffdf8')}${T(248, 190, 'すうふん あと', 13.5, '#fffdf8')}
    ${tag(218, 22, 'しばらく すると もどる', null, null, 13.5)}`);

  add('tp-oj-mint-myth', '320 226', 'ミントのあじとあまいあじがあわないだけ、ではない。あじをかんじるところそのものがいっときかわっている', `
    ${bg(226, '#dfeadb')}<path d="M160 0H320V226H160Z" fill="#f6d9c8"/><path d="M0 148H160V226H0Z" fill="#b9cdb0"/><path d="M160 148H320V226H160Z" fill="#e6b7a4"/>
    ${shadow(46, 134, 26, 4)}${shadow(120, 134, 24, 4)}
    <g transform="translate(43 132) scale(1.12)"><path d="M0 0Q-3 -22 0 -44" stroke="#4f8a68" stroke-width="3.500" fill="none"/>${[[-14, -58, 1], [-34, -76, .95], [58, -76, .95], [20, -100, .8], [-20, -100, .8]].map(([r, , s], i) => `<path transform="translate(0 ${[-34, -8, -10, -44, -44][i]}) rotate(${[0, -68, 68, 40, -40][i]}) scale(${s})" d="M0 0q-6 -2 -8 -7q-4 -2 -3 -7q-3 -4 0 -8q1 -8 11 -14q10 6 11 14q3 4 0 8q1 5 -3 7q-2 5 -8 7z" fill="${i % 2 ? '#6fb58c' : '#5fa57c'}"/><path transform="translate(0 ${[-34, -8, -10, -44, -44][i]}) rotate(${[0, -68, 68, 40, -40][i]}) scale(${s})" d="M0 0V-30M0 -10l-6 -5M0 -10l6 -5M0 -19l-6 -5M0 -19l6 -5" stroke="#b5dcc3" stroke-width="1.600" fill="none"/>`).join('')}</g>
    ${T(88, 104, '＋', 20, '#4f6f5a', 'middle', 700)}${juice(118, 134, 1.45)}
    <path d="M186 66Q190 34 240 34T294 66Q296 92 276 100H204Q184 92 186 66Z" fill="#c9634e"/><path d="M196 64Q202 44 240 44T284 64Q284 84 274 90H206Q196 84 196 64Z" fill="#7d3f3a"/><path d="M204 50Q222 43 240 43T276 50V58Q258 62 240 62T204 58Z" fill="${WHITE}"/>
    <path d="M208 78Q222 70 240 76Q258 70 272 78V116Q270 142 240 142T208 116Z" fill="#e88f8c"/><path d="M256 74Q266 74 272 78V116Q270 142 240 142Q258 134 258 112Z" fill="#cf706e"/><path d="M240 82V122" stroke="#c96764" stroke-width="3" stroke-linecap="round"/>
    ${[[220, 92], [230, 102], [220, 112], [230, 122], [251, 92], [260, 102], [251, 112], [259, 122]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.500" fill="#8fb8d6" opacity=".55"/><circle cx="${x}" cy="${y}" r="2.600" fill="#4f7fa8"/>`).join('')}
    ${ng(80, 170, 12)}${ok(240, 170, 12)}
    ${T(80, 202, 'あじが あわない だけ？', 13)}${T(240, 200, 'したの', 13, '', 'middle', 700)}${T(240, 217, 'かんじかたが かわる', 13, '', 'middle', 700)}`);

  add('tp-look-oj', '320 226', 'はこやチューブのせいぶんひょうじで、はっぽうざいのところに、ラウリルりゅうさんナトリウムやラウリルりゅうさんえんとかいてあるか、さがす', `
    ${bg(226, '#e9c9a0')}<path d="M0 14H320V46H0ZM0 78H320V110H0ZM0 142H320V174H0ZM0 206H320V226H0Z" fill="#f1d9b8"/>
    ${shadow(150, 176, 146, 8, 0.18)}
    <path d="M8 22H22L262 30Q284 32 284 62V134Q284 160 262 162L22 172H8Z" fill="#f4f1e6"/><path d="M22 160L282 148Q278 160 262 162L22 172H8V160Z" fill="#cdd0c8"/><path d="M8 22H22V172H8Z" fill="#c3cbcc"/><path d="M15 25V170" stroke="#8d9ca4" stroke-width="5" stroke-dasharray="1.500 3"/><rect x="283" y="72" width="30" height="52" rx="4" fill="#5f9f7f"/><path d="M283 104H313V120Q313 124 309 124H283Z" fill="#477f63"/><path d="M288 80h20M288 88h20M288 96h20" stroke="#8fc6a6" stroke-width="2"/>
    <rect x="30" y="38" width="240" height="24" fill="#5f9f7f"/>${T(40, 55, 'せいぶん', 14, '#fffdf8', 'start', 700)}
    ${T(36, 82, 'しつじゅんざい：グリセリン …', 12.5, '', 'start')}
    <rect x="30" y="91" width="244" height="24" rx="4" fill="#f7d774"/>${T(36, 108, 'はっぽうざい：ラウリルりゅうさん…', 13, '', 'start', 700)}
    ${T(36, 134, 'こうみざい：こうりょう …', 12.5, '', 'start')}
    ${finger(236, 118, -14, 120, 26)}
    ${tag(116, 200, 'はっぽうざいの なまえを さがす', null, null, 12.500)}`);

  // ---------- かがみの きほん ----------
  // よこがお（みぎむき）。(x, y)=あたまの まんなか、はんけい 20*s。d=-1 で ひだりむき
  const prof = (x, y, s, o = {}) => { const { hair = '#5a4334', top = '#c9634e', d = 1, long = false, body = 62, neck = true } = o; return `<g transform="translate(${x} ${y}) scale(${R1(s * d * 100) / 100} ${s})">${long ? `<path d="M-19 0C-26 16 -22 28 -18 32H-4V0Z" fill="${hair}"/>` : ''}${neck ? `<path d="M-6 14H6V27H-6Z" fill="${SKD}"/><path d="M-17 ${body}Q-19 26 -6 23Q0 28 6 23Q16 27 15 ${body}Z" fill="${top}"/>` : ''}<path d="M16 -3Q26 4 18 8Z" fill="${SKIN}"/><circle r="20" fill="${SKIN}"/><path d="M-20.500 4C-25 -14 -12 -25 2 -23.500C14 -23 20.500 -15 19.500 -7C12 -8 6 -11 3 -14C2 -8 -3 -5 -6 -3L-8 9Q-14 16 -18 9Z" fill="${hair}"/><circle cx="-4" cy="4" r="4" fill="${SKD}"/><circle cx="12" cy="-1" r="2" fill="${INK}"/><circle cx="8" cy="7" r="3.200" fill="#e3aab2"/><path d="M11 11.500Q14 13.500 16.500 11" stroke="${INK}" stroke-width="1.500" fill="none" stroke-linecap="round"/></g>`; };
  // ひかりの せん。t の ところに やじり
  const ray = (x1, y1, x2, y2, t = 0.6, c = '#f0b93a', w = 3) => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; return `<path d="M${R1(x1)} ${R1(y1)}L${R1(x2)} ${R1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path transform="translate(${R1(x1 + (x2 - x1) * t)} ${R1(y1 + (y2 - y1) * t)}) rotate(${R1(a)})" d="M6 0L-5 -6V6Z" fill="${c}"/>`; };
  add('mr-b-see', '320 246', 'でんきのひかりがかおにあたってはねかえり、めにはいるから、ものがみえる', `
    ${room(246, 206, '#5f7088', '#7a6152')}<path d="M168 52L84 206H300L212 52Z" fill="#fbe3a0" opacity=".2"/>
    <rect x="26" y="34" width="58" height="44" fill="#8a6a50"/><rect x="31" y="39" width="48" height="34" fill="#a9c4d2"/><path d="M31 73V64Q46 52 58 62T79 58V73Z" fill="#7fa88a"/>
    <path d="M190 0V28" stroke="#3a4454" stroke-width="3"/><path d="M160 54Q164 28 190 28T220 54Z" fill="#c9634e"/><path d="M198 29Q218 34 220 54H204Q206 38 198 29Z" fill="#a84c39"/><circle cx="190" cy="56" r="11" fill="#fff3c4"/>
    ${prof(122, 134, 1.25, { top: '#e5b844', body: 100 })}${prof(262, 134, 1.25, { top: '#6a98bd', d: -1, long: true, hair: '#7a4a35', body: 100 })}
    ${ray(184, 68, 149, 139, 0.5)}${ray(150, 143, 243, 134, 0.5)}<circle cx="147" cy="142.500" r="4" fill="#f0b93a"/>
    ${tag(130, 88, 'あたる', null, null, 13)}${tag(196, 168, 'はねかえって', null, null, 12.5)}${tag(262, 92, 'めに はいる', 247, 132, 12.5)}
    <rect y="212" width="320" height="34" fill="#4d3f3b"/>${T(160, 234, 'みえる ＝ ひかりが めに とどく', 14.5, '#fffdf8', 'middle', 700)}`);

  // でこぼこの かたむきに あわせて はねかえす
  const bounce = (x, y, slope, dx, dy, l) => { const n = [Math.sin(slope), -Math.cos(slope)], k = 2 * (dx * n[0] + dy * n[1]); const r = [dx - k * n[0], dy - k * n[1]], m = Math.hypot(...r); return [x, y, x + r[0] / m * l, y + r[1] / m * l]; };
  add('mr-b-specular', '320 224', 'つるつるのめんではひかりがそろってはねかえる。ざらざらのめんではばらばらにちらばる', `
    ${bg(224, '#4d6172')}<path d="M160 0H320V224H160Z" fill="#6b5a62"/>
    <path d="M0 142H160V158H0Z" fill="#d3ebf2"/><path d="M0 142H160V145H0Z" fill="#fff"/><path d="M0 158H160V164H0Z" fill="#aab4ba"/><path d="M0 164H160V224H0Z" fill="#8a6a50"/><path d="M20 158l12 -13h14l-12 13zM112 158l12 -13h7l-12 13z" fill="#fff" opacity=".55"/>
    <path d="M160 146L168 138L178 146L184 143L190 147L206 137L214 145L226 139L246 141L254 147L265 137L283 143.500L291 138L302 145L311 138L320 146V224H160Z" fill="#d9c7a6"/><path d="M160 146L168 138L178 146L184 143L190 147L206 137L214 145L226 139L246 141L254 147L265 137L283 143.500L291 138L302 145L311 138L320 146V154L311 147L302 154L291 147L283 152L265 147L254 156L246 150L226 148L214 154L206 146L190 156L184 151L178 154L168 147L160 154Z" fill="#f1e4c8"/>${[[180, 172], [214, 166], [244, 180], [288, 168], [306, 186]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.500" fill="#bfa985"/>`).join('')}
    ${[42, 62, 82].map(x => ray(x - 36, 48, x, 142, 0.5) + ray(x, 142, x + 36, 48, 0.62)).join('')}
    ${[[198, 142, Math.atan2(-10, 16), 46], [236, 140, Math.atan2(2, 20), 70], [274, 140, Math.atan2(6.5, 18), 42]].map(([x, y, s, l], i) => ray(x - 36, y - 94, x, y, 0.4) + (([a, b, c, d]) => ray(a, b, c, d, 0.72, '#ffdc85'))(bounce(x, y, s, 36, 94, l))).join('')}
    ${tag(80, 20, 'つるつる', null, null, 14)}${tag(240, 20, 'ざらざら', null, null, 14)}
    ${T(80, 200, 'そろって はねかえる', 13.5, '#fffdf8', 'middle', 700)}${T(240, 206, 'ばらばらに ちらばる', 13.5, '', 'middle', 700)}`);

  const lens = (id, x, y, r, inner) => `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><circle cx="${x + 2}" cy="${y + 4}" r="${r + 6}" fill="#2a2924" opacity=".16"/><circle cx="${x}" cy="${y}" r="${r + 6}" fill="#5d6c75"/><circle cx="${x}" cy="${y}" r="${r + 1}" fill="#8d9ca4"/><g clip-path="url(#${id})">${inner}</g>`;
  const wave = (x, y, n, w, c = '#e0a52e') => `<path d="M${x} ${y}${rep(n, i => `q${w / 4} ${i % 2 ? 13 : -13} ${w / 2} 0`)}" stroke="${c}" stroke-width="3.500" fill="none"/>`;
  add('mr-b-roughness', '320 246', 'めんのでこぼこがひかりのなみよりちいさいと、ひかりはそろってはねかえる。おおきいとちらばる', `
    ${bg(246, '#c9b9d2')}<path d="M0 40H320M0 120H320M0 196H320" stroke="#bba9c6" stroke-width="2"/>
    <path d="M6 116L76 92L150 188L58 200Z" fill="#a97b52"/><path d="M14 119L73 99L140 183L62 193Z" fill="#cfe6ee"/><path d="M176 108L304 88L318 184L190 202Z" fill="#a593b3"/><path d="M174 104L302 84L316 180L188 198Z" fill="${WHITE}"/>
    ${lens('mr-b-roughness-a', 80, 98, 60, `<rect x="15" y="30" width="130" height="135" fill="#e3eff2"/><path d="M15 126${rep(22, i => `l3 ${i % 2 ? 2.5 : -2.5}l3 0`)}V165H15Z" fill="#8fa9b6"/><path d="M15 131H145V165H15Z" fill="#7893a2"/>${wave(12, 66, 7, 40)}${[60, 80, 100].map(x => arrow(x, 88, 25, 24, '#c97f3e', 5)).join('')}`)}
    ${lens('mr-b-roughness-b', 240, 98, 60, `<rect x="175" y="30" width="130" height="135" fill="#e3eff2"/><path d="M175 142L190 112L212 146L240 108L268 148L290 110L308 144V165H175Z" fill="#d9c7a6"/><path d="M175 142L190 112L195 120L175 158ZM212 146L240 108L245 115L212 158ZM268 148L290 110L295 118L268 160Z" fill="#f1e4c8"/>${wave(172, 66, 7, 40)}${arrow(206, 91, -48, 20, '#c97f3e', 5)}${arrow(240, 82, 0, 18, '#c97f3e', 5)}${arrow(274, 91, 56, 20, '#c97f3e', 5)}`)}
    ${tag(160, 18, 'ひかりの なみ', 118, 60, 12.500)}<g class="lb"><path d="M160 18L202 60" stroke="${INK}" stroke-width="1.300"/><circle cx="202" cy="60" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>${tag(160, 18, 'ひかりの なみ', null, null, 12.500)}
    ${ok(28, 184, 11)}${ng(188, 184, 11)}${tag(86, 184, 'そろう', null, null, 13)}${tag(248, 184, 'ちらばる', null, null, 13)}
    ${T(80, 215, 'でこぼこが', 13)}${T(80, 232, 'なみより ちいさい', 13, '', 'middle', 700)}${T(240, 215, 'でこぼこが', 13)}${T(240, 232, 'なみより おおきい', 13, '', 'middle', 700)}`);

  add('mr-b-paper-vs-mirror', '320 262', 'しろいかみもかがみもひかりをはねかえす。かみはばらばらにかえすのでかおのかたちがくずれ、かがみはそろえてかえすのでかおがうつる', `
    ${bg(262, '#8fa9a0')}<rect y="130" width="320" height="132" fill="#6f8ba3"/><rect y="112" width="320" height="18" fill="#b98e63"/><rect y="112" width="320" height="4" fill="#d9b48a"/><rect y="244" width="320" height="18" fill="#a57a55"/><rect y="244" width="320" height="4" fill="#cfa27a"/>
    ${prof(44, 56, 1.1, { top: '#c9634e', body: 51 })}${prof(44, 188, 1.1, { top: '#c9634e', body: 51 })}
    <path d="M154 112L160 102H204L212 112Z" fill="#8a6a50"/><path d="M160 12L206 24V104L160 108Z" fill="#c9cdc4"/><path d="M156 12L202 24V104L156 108Z" fill="${WHITE}"/>
    ${ray(72, 60, 170, 60, 0.5, '#f7d774')}${[[138, 16], [112, 34], [112, 86], [138, 104]].map(([x, y]) => ray(170, 60, x, y, 0.82, '#f7d774')).join('')}
    <path d="M154 244L160 234H210L218 244Z" fill="#6b4f3c"/><path d="M150 138L208 152V236L150 242Z" fill="#8a5a3c"/><path d="M156 146L202 157V231L156 235Z" fill="#cfe6ee"/>
    <clipPath id="mr-b-paper-vs-mirror-c"><path d="M156 146L202 157V231L156 235Z"/></clipPath><g clip-path="url(#mr-b-paper-vs-mirror-c)"><g transform="translate(182 192) scale(.8 1) skewY(6)">${prof(0, 0, 1.05, { top: '#c9634e', d: -1, body: 60 })}</g><path d="M156 146L176 151L160 235H156Z" fill="#fff" opacity=".35"/></g>
    ${ray(72, 184, 152, 184, 0.55, '#f7d774')}${ray(152, 196, 76, 196, 0.55, '#f7d774')}
    ${tag(268, 26, 'かみ', null, null, 14.5)}${T(268, 62, 'ばらばら', 14, '', 'middle', 700)}${T(268, 82, 'しろだけ', 14, '', 'middle', 700)}
    ${tag(268, 154, 'かがみ', null, null, 14.5)}${T(266, 190, 'かおの かたちの', 13, '#fffdf8', 'middle', 700)}${T(266, 210, 'まま もどる', 13, '#fffdf8', 'middle', 700)}`);

  add('mr-b-law', '320 238', 'ひかりがかがみにあたるかくどと、はねかえるかくどはおなじ', `
    ${bg(238, '#3f5068')}<rect y="172" width="320" height="66" fill="#8a6a50"/><rect y="172" width="320" height="5" fill="#a98768"/>
    <path d="M52 174H268L300 198H20Z" fill="#a97b52"/><path d="M20 198H300V204H20Z" fill="#7d5a3a"/><path d="M62 176.500H258L284 194H36Z" fill="#bcdbe6"/><path d="M84 176.500H112L92 194H60ZM214 176.500H224L214 194H200Z" fill="#fff" opacity=".45"/>
    <path d="M160 185V66" stroke="#e8eef2" stroke-width="2" stroke-dasharray="5 5"/>
    <path d="M160 185L160 139A46 46 0 0 0 126.900 153Z" fill="#8fcab4" opacity=".65"/><path d="M160 185L160 139A46 46 0 0 1 193.100 153Z" fill="#8fcab4" opacity=".65"/>
    <path d="M62 80L156 185H164L78 66Z" fill="#fbe08f" opacity=".25"/><path d="M156 185H164L262 84L246 70Z" fill="#fbe08f" opacity=".22"/>
    ${ray(66, 89, 160, 185, 0.42)}${ray(160, 185, 250, 93, 0.6)}
    <g transform="translate(58 81) rotate(45.500)"><path d="M-52 -9H-14L0 -15V15L-14 9H-52Q-56 9 -56 0T-52 -9Z" fill="#c9634e"/><path d="M-54 3H-14L0 6V15L-14 9H-52Q-54 9 -54 3Z" fill="#a84c39"/><rect x="-1" y="-16" width="8" height="32" rx="3" fill="#dfe6e8"/><rect x="-38" y="-11" width="12" height="4" rx="2" fill="#e5b844"/></g>
    <circle cx="262" cy="80" r="26" fill="#fbe08f" opacity=".25"/><path d="M262 58l6.500 14l15 2l-11 10.500l3 15.500l-13.500 -7.500l-13.500 7.500l3 -15.500l-11 -10.500l15 -2z" fill="#f0c65a"/><path d="M262 58l6.500 14l15 2l-11 10.500l3 15.500l-13.500 -7.500z" fill="#d9a236"/><path d="M262 0V58" stroke="#c3cbd4" stroke-width="1.500"/>
    ${T(141, 137, 'あ', 17, '#d4f0e4', 'middle', 700)}${T(179, 137, 'あ', 17, '#d4f0e4', 'middle', 700)}
    ${tag(160, 24, 'はいる かくど ＝ でる かくど', null, null, 13)}
    ${T(160, 224, 'いちばん みじかい みちを とおる', 14, '#fffdf8', 'middle', 700)}`);

  const chin = [83, 126], eye = [92, 96.5], mx = 160, v = 2 * mx - chin[0], hy = R1(eye[1] + (chin[1] - eye[1]) * (mx - eye[0]) / (v - eye[0]));
  add('mr-b-virtual', '320 240', 'かがみにうつるかおは、かがみのおくの、じぶんとかがみのあいだとおなじだけはなれたところにみえる', `
    ${bg(240, '#e7c9b4')}<path d="M160 0H320V240H160Z" fill="#c5d6dd"/><path d="M0 186H160V240H0Z" fill="#b98e63"/><path d="M160 186H320V240H160Z" fill="#a9b7b8"/>
    ${prof(72, 98, 1.65, { top: '#5f9f7f', body: 54 })}<g opacity=".5">${prof(248, 98, 1.65, { top: '#5f9f7f', d: -1, body: 54 })}</g>
    <path d="M160 14H168V194H160Z" fill="#8a5a3c"/><path d="M155 14H161V194H155Z" fill="#eef8fb"/><path d="M151 10H170V17H151ZM151 191H170V198H151Z" fill="#a97b52"/>`
    + `${''}${ray(chin[0], chin[1], 157, hy, 0.55, '#d98a1e')}${ray(157, hy, eye[0] + 3, eye[1], 0.5, '#d98a1e')}<path d="M166 ${hy}L${v} ${chin[1]}" stroke="#d98a1e" stroke-width="2.500" stroke-dasharray="5 4" fill="none"/><circle cx="${v}" cy="${chin[1]}" r="3.500" fill="#d98a1e"/><circle cx="${chin[0]}" cy="${chin[1]}" r="3.500" fill="#d98a1e"/>
    <path d="M72 190V212M160 198V212M248 190V212" stroke="${INK}" stroke-width="1.500"/><path d="M78 206H154M166 206H242" stroke="#fffdf8" stroke-width="4"/><path d="M72 206l9 -6v12zM159 206l-9 -6v12zM161 206l9 -6v12zM248 206l-9 -6v12z" fill="#fffdf8"/>
    ${T(116, 230, 'おなじ', 14, '', 'middle', 700)}${T(204, 230, 'おなじ', 14, '', 'middle', 700)}
    ${tag(66, 28, 'じぶん', null, null, 14)}${tag(248, 28, 'おくに みえる', null, null, 13.5)}`);
})();
