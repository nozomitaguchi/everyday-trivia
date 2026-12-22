// 場面の図：おうちのなか その42（ペットボトルの れきしと ことば）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;

  // ---------- 部品 ----------
  // ペットボトル。(x, y) は そこの まんなか、高さ 111*s。l=なかみ b=ラベル c=キャップ（それぞれ 明・暗）
  const bot = (x, y, s, o = {}) => {
    const { l = ['#8fc3dc', '#5f9dbd'], b = ['#5f9f7f', '#46806a'], c = [WHITE, '#d5dadb'], r = 0, top = -66 } = o;
    return `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})"><path d="M-9 -104H9V-98C9 -88 24 -86 24 -70V-8Q24 0 16 0H-16Q-24 0 -24 -8V-70C-24 -86 -9 -88 -9 -98Z" fill="#cfe8f0"/>${l ? `<path d="M-24 ${top}H24V-8Q24 0 16 0H-16Q-24 0 -24 -8Z" fill="${l[0]}"/>` : ''}<path d="M9 -98C9 -88 24 -86 24 -70V-8Q24 0 16 0H8Q16 -40 12 -80Z" fill="${l ? l[1] : '#8fb9ca'}" opacity=".6"/>${b ? `<path d="M-24.500 -54H24.500V-24H-24.500Z" fill="${b[0]}"/><path d="M12 -54H24.500V-24H12Z" fill="${b[1]}"/><path d="M-24.500 -49H24.500M-24.500 -29H24.500" stroke="${WHITE}" stroke-width="1.800"/>` : ''}<path d="M-17 -72V-60M-17 -18V-9" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/><path d="M-11.500 -95H11.500V-91H-11.500Z" fill="#a9cfdc"/>${c ? `<path d="M-11 -111H11V-97H-11Z" fill="${c[0]}"/><path d="M3 -111H11V-97H3Z" fill="${c[1]}"/>` : `<path d="M-9 -101.500H9M-9 -97.500H9" stroke="#7fa9ba" stroke-width="1.400"/>`}</g>`;
  };
  const SOY = { l: ['#4a2c22', '#2f1b15'], b: ['#e5b844', '#b98a2c'], c: ['#c9634e', '#a84c39'], top: -80 };
  // ちいさく かく とき。高さ 40*s
  const mini = (x, y, s, l, b, c = WHITE) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3.500 -36H3.500V-33Q9 -30 9 -25V-3Q9 0 6 0H-6Q-9 0 -9 -3V-25Q-9 -30 -3.500 -33Z" fill="#cfe8f0"/><path d="M-9 -24H9V-3Q9 0 6 0H-6Q-9 0 -9 -3Z" fill="${l}"/><path d="M-9 -20H9V-9H-9Z" fill="${b}"/><path d="M4 -32Q9 -30 9 -25V-3Q9 0 6 0H3Q6 -14 4 -32Z" fill="#2a2924" opacity=".16"/><path d="M-6 -25V-22M-6 -6V-4" stroke="#fff" stroke-width="1.800" stroke-linecap="round"/><rect x="-4" y="-40" width="8" height="5.500" rx="1" fill="${c}"/></g>`;
  const RED = ['#c9634e', '#a84c39'], BLUE = ['#4f7fa8', '#3b6285'], TEA = ['#d2a748', '#a67d2c'], ORG = ['#e0a066', '#c47f45'];
  const NG = (x, y) => `<circle cx="${x}" cy="${y}" r="12" fill="#c9634e"/><path d="M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10" stroke="#fff" stroke-width="3.400" stroke-linecap="round"/>`;
  const OK = (x, y) => `<circle cx="${x}" cy="${y}" r="12" fill="#4f9a74"/><path d="M${x - 5.500} ${y + .5}l4 4.500 7.500 -9" stroke="#fff" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  // うで：左手・右手の さき（person の なかの めもり）
  const arm = (c, a, b, d, e, sk = '#f3cfae') => `<path d="M-6 -21.500L${a} ${b}M6 -21.500L${d} ${e}" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/><circle cx="${a}" cy="${b}" r="2" fill="${sk}"/><circle cx="${d}" cy="${e}" r="2" fill="${sk}"/>`;
  const wy = (x, y, s, a = [-8.6, -13.5, 8.600, -13.5]) => person(x, y, s, { top: '#6a98bd', bottom: '#5a5f70', hair: '#8a6449', arm: arm('#6a98bd', ...a) });   // ワイエスさん
  const lab = (x, y, s, a = [-8.6, -13.5, 8.600, -13.5], hair = '#5a4334') => person(x, y, s, { top: '#fdfaf0', bottom: '#5a5f70', hair, arm: arm('#e6e4da', ...a) });   // はくいの 人
  const table = (y, h, c = '#b98458', d = '#9a6a43') => `<rect y="${y}" width="320" height="${h}" fill="${d}"/><rect y="${y}" width="320" height="9" fill="${c}"/>`;
  const flask = (x, y, s, c, d) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 -52H7V-32L23 -5Q24 0 18 0H-18Q-24 0 -23 -5L-7 -32Z" fill="#dcedf2"/><path d="M-13.500 -21H13.500L23 -5Q24 0 18 0H-18Q-24 0 -23 -5Z" fill="${c}"/><path d="M7 -32L23 -5Q24 0 18 0H9Q12 -12 2 -32V-52H7Z" fill="${d}" opacity=".5"/><rect x="-9" y="-55" width="18" height="5" rx="2" fill="#b4d2dc"/><path d="M-9 -24L-16 -11" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`;
  const spool = (x, y, s, c, d) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-11 -34H11V-6H-11Z" fill="${c}"/><path d="M4 -34H11V-6H4Z" fill="${d}"/><path d="M-11 -28L11 -31M-11 -22L11 -25M-11 -16L11 -19M-11 -10L11 -13" stroke="${d}" stroke-width="1.400"/><rect x="-16" y="-40" width="32" height="7" rx="2" fill="#c98f5c"/><rect x="-16" y="-7" width="32" height="7" rx="2" fill="#a9763f"/></g>`;
  // せんざいの ボトル（とって つき）。(x, y) は そこの まんなか、高さ 82*s
  const det = (x, y, s, l, r = 0) => { const [a, b] = l || ['#f4f1e6', '#d3d6cf']; return `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})"><path fill-rule="evenodd" d="M-9 -70H9V-62Q25 -58 25 -44V-6Q25 0 19 0H-19Q-25 0 -25 -6V-44Q-25 -58 -9 -62ZM13 -50Q9 -50 9 -46V-32Q9 -28 13 -28T17 -32V-46Q17 -50 13 -50Z" fill="${a}"/><path d="M18 -55Q25 -51 25 -44V-6Q25 0 19 0H12Q18 -6 18 -26Z" fill="${b}"/><path d="M-18 -46V-16" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/><rect x="-10" y="-82" width="20" height="14" rx="3" fill="#4f7fa8"/><path d="M4 -82H7Q10 -82 10 -79V-71Q10 -68 7 -68H4Z" fill="#3b6285"/></g>`; };
  const GIN = ['#e6bd62', '#c4933a'];
  const bubs = (l, c = '#fff6d8') => l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
  const steam = (x, y, c = WHITE) => `<path d="M${x} ${y}q-6 -7 0 -14t0 -14" stroke="${c}" stroke-width="3.400" fill="none" stroke-linecap="round"/>`;
  const B = (x, y, s, z = 13, c = '', a = 'middle') => T(x, y, s, z, c, a, 700);
  const say = (x, y, w, h, tx, ty) => `<path d="M${tx - 9} ${y + h - 3}L${tx} ${ty}L${tx + 9} ${y + h - 3}Z" fill="${WHITE}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${WHITE}"/>`;
  const win = (x, y, w, h, inner = '') => `<rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" rx="3" fill="${WHITE}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#bfdde8"/>${inner}<path d="M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}" stroke="${WHITE}" stroke-width="3"/>`;

  // ---------- きゅうすと かん ----------
  add('pb-teapot-can', '320 210', 'りょくちゃは きゅうすで いれて いえで のむ ものだった。1985ねんに かんいりが でたが、あたたかい かんは あつすぎると いう こえも あった', `
    ${bg(210, '#efe0c4')}<path d="M0 0H12V150H0ZM0 20H150V26H0ZM52 26H58V120H52ZM104 26H110V120H104Z" fill="#b98a5c"/><path d="M12 26H52V120H12ZM58 26H104V120H58ZM110 26H150V120H110Z" fill="#fbf3e0"/><path d="M12 72H150" stroke="#d6b88c" stroke-width="2"/><rect y="120" width="160" height="90" fill="#b9c08a"/><path d="M0 146H160M0 180H160" stroke="#9aa36c" stroke-width="3"/>
    <path d="M14 142H142L150 158H6Z" fill="#c98f5c"/><path d="M6 158H150V165H6Z" fill="#a06c40"/><path d="M16 165h9v17h-9zM131 165h9v17h-9z" fill="#8a5a34"/>
    ${shadow(60, 150, 34, 4)}<path d="M36 116L18 100L14 105L31 133Z" fill="#8b5f47"/><path d="M82 112L112 102Q117 102 116 107L84 126Z" fill="#6f4835"/><path d="M32 122Q34 102 60 102T88 122Q88 150 60 150T32 122Z" fill="#a3705a"/><path d="M74 105Q88 110 88 122Q88 150 60 150Q80 142 74 105Z" fill="#7d513d"/><path d="M40 105Q60 94 80 105Q60 112 40 105Z" fill="#8b5f47"/><circle cx="60" cy="97" r="4.500" fill="#7d513d"/><path d="M41 118Q43 111 50 109" stroke="#d0a48f" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${shadow(119, 152, 13, 2.500)}<path d="M107 133H131Q131 152 119 152T107 133Z" fill="#f6f1e4"/><ellipse cx="119" cy="133" rx="12" ry="3.400" fill="#9fb45c"/>${steam(119, 126, '#fff')}
    <path d="M160 0H320V210H160Z" fill="#cfe4ea"/>${cloud(292, 28, 0.7)}<path d="M160 118Q230 100 320 114V210H160Z" fill="#a9c79a"/><path d="M160 158H320V210H160Z" fill="#d6c7a6"/>${tree(182, 134, 1.1)}
    ${shadow(286, 180, 20, 4)}${person(288, 180, 1.9, { top: '#e09d62', bottom: '#4f6f8c', mouth: 'M-1.500 -26.400Q0 -28 1.500 -26.400', arm: arm('#e09d62', -17, -20, 10, -14) })}
    <path d="M224 100H254V151Q239 157 224 151Z" fill="#5f9f7f"/><path d="M245 100H254V151Q251 153 245 154Z" fill="#46806a"/><path d="M224 114H254V121H224Z" fill="#cfe3a8"/><ellipse cx="239" cy="100" rx="15" ry="4" fill="#d5dadb"/><ellipse cx="239" cy="100" rx="11" ry="2.500" fill="#a9b4b8"/><path d="M229 126V146" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/><circle cx="255" cy="141" r="4.500" fill="#f3cfae"/>
    ${steam(228, 92, '#d0573f')}${steam(239, 88, '#d0573f')}${steam(250, 92, '#d0573f')}
    ${arrow(178, 87, 90, 22, '#e09d62', 9)}${tag(160, 64, '1985ねん', null, null, 13)}
    ${tag(76, 195, 'きゅうす（いえで）')}${tag(239, 195, 'かん：あつすぎる？')}`);

  // ---------- ナイロンの ほうへ ----------
  add('pb-nylon-race', '320 240', 'デュポンの カロザースの チームは 1930ねんに ポリエステルの いとを つくったが、とけやすく よわかった。1934ねんから ナイロンの ほうへ すすみ、ポリエステルは たなに あげられた', `
    ${bg(240, '#c9d9d3')}<path d="M0 74H132V82H0Z" fill="#b98458"/><path d="M0 82H132V86H0Z" fill="#8a5a34"/><path d="M14 86h7v16l-7 -12zM112 86h7v4l-7 12z" fill="#8a5a34"/>
    ${spool(66, 74, 1.05, '#cdc2a6', '#ab9f82')}<path d="M54 45C40 46 40 58 34 62M78 44Q92 48 92 60" stroke="#cdc2a6" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M92 64c-4 5 -4 8 0 8s4 -3 0 -8zM34 66c-4 5 -4 8 0 8s4 -3 0 -8z" fill="#cdc2a6"/>
    ${flask(20, 74, 0.6, '#b7ac8d', '#8f8467')}
    <rect y="196" width="320" height="44" fill="#a8b5ae"/>
    ${lab(166, 196, 1.95, [-9, -14, 13, -20], '#4a3a30')}${lab(282, 192, 1.8, [-14, -20, 9, -14], '#8a6449')}
    <path d="M178 158H272V166H178Z" fill="#b98458"/><path d="M184 166h8v34h-8zM258 166h8v34h-8z" fill="#8a5a34"/>${spool(225, 158, 1.450, '#f7f5ee', '#cfd9dc')}<path d="M208 122Q190 118 190 154" stroke="${WHITE}" stroke-width="2.400" fill="none"/><path d="M200 88l3 7M225 82v8M250 88l-3 7" stroke="#e5b844" stroke-width="3.400" stroke-linecap="round"/>
    ${tag(87, 16, '1930ねん ポリエステル')}${tag(66, 106, 'とけやすく よわい')}
    ${tag(234, 46, '1934ねんから ナイロン')}${arrow(172, 88, 115, 24, '#e09d62', 9)}
    ${tag(84, 172, 'カロザースの チーム', 152, 172, 11.5)}
    ${T(160, 226, 'ポリエステルは たなに あげられた', 13.5)}`);

  // ---------- わの ある さん ----------
  {
    const ball = (x, y, r = 9, c = '#e5b844', d = '#b98a2c') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${d}"/><circle cx="${x - r * 0.12}" cy="${y - r * 0.12}" r="${r * 0.86}" fill="${c}"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.4}" r="${r * 0.25}" fill="#fff" opacity=".7"/>`;
    const hex = [0, 1, 2, 3, 4, 5].map(i => [236 + 24 * Math.cos(i * Math.PI / 3), 68 + 24 * Math.sin(i * Math.PI / 3)].map(v => +v.toFixed(1)));
    add('pb-ring-acid', '320 230', 'ウィンフィールドと ディクソンは、げんりょうの さんを、わの かたちを もつ テレフタルさんに かえた', `
      ${bg(230, '#e8dcc6')}<rect x="8" y="8" width="304" height="122" rx="4" fill="#a9763f"/><rect x="14" y="14" width="292" height="110" fill="#557a6c"/><path d="M14 104L120 14H176L46 124H14Z" fill="#fff" opacity=".05"/>
      <path d="M32 68H112" stroke="#dfe6e8" stroke-width="5" stroke-linecap="round"/>${ball(32, 68, 11, '#d98472', '#a84c39')}${ball(59, 68)}${ball(85, 68)}${ball(112, 68, 11, '#d98472', '#a84c39')}
      <path d="M182 68H212M260 68H290M${hex.map(p => p.join(' ')).join('L')}Z" stroke="#dfe6e8" stroke-width="5" fill="#e09d62" fill-opacity=".45" stroke-linejoin="round"/>${hex.map(p => ball(...p, 8)).join('')}${ball(182, 68, 11, '#d98472', '#a84c39')}${ball(290, 68, 11, '#d98472', '#a84c39')}
      ${arrow(160, 68, 90, 20, '#f0b27a', 9)}${T(148, 34, 'さんを かえる', 13, '#fff')}
      ${T(72, 108, 'わの ない さん', 12.5, '#fff')}${T(228, 114, 'わの ある テレフタルさん', 12, '#fff')}
      ${lab(48, 214, 1.8, [-9, -14, 11, -15], '#6b4a35')}${lab(272, 214, 1.8, [-11, -15, 9, -14], '#4a3a30')}
      <rect y="192" width="320" height="38" fill="#b98458"/><rect y="192" width="320" height="5" fill="#d2a274"/>
      <path d="M160 186Q130 176 92 184V196Q130 188 160 198Q190 188 228 196V184Q190 176 160 186Z" fill="${WHITE}"/><path d="M160 186Q190 176 228 184V196Q190 188 160 198Z" fill="#e6e2d4"/><path d="M102 187Q128 182 150 189M170 189Q192 182 218 187" stroke="#a9b4b8" stroke-width="1.800" fill="none"/>
      ${T(160, 151, 'ウィンフィールドと', 12.5)}${T(160, 168, 'ディクソン', 12.5)}
      ${T(160, 217, 'デュポンの けんきゅうを よみなおした', 13)}`);
  }

  // ---------- 1941ねん ----------
  add('pb-whinfield', '320 230', '1941ねん、イギリスの けんきゅうしつで、ウィンフィールドさんと ディクソンさんが、せんいに なる ペットを つくった', `
    ${bg(230, '#d6cdb8')}<path d="M0 0H320V20H0Z" fill="#c4b99f"/>
    ${win(24, 34, 84, 62, '<path d="M24 82Q60 70 108 80V96H24Z" fill="#8fae86"/><path d="M40 66H66V88H40ZM72 74H98V88H72Z" fill="#b0705a"/><path d="M78 44H86L88 76H76Z" fill="#9a5a47"/><path d="M82 42q-6 -5 1 -7q8 0 12 3" stroke="#eef2f0" stroke-width="4" fill="none" stroke-linecap="round"/>')}
    <rect y="196" width="320" height="34" fill="#9c8a6c"/>
    ${lab(46, 198, 2.25, [-9, -13, 14, -19], '#6b4a35')}${lab(284, 198, 2.25, [-16, -30, 9, -14], '#4a3a30')}
    <path d="M78 152H232V162H78Z" fill="#b98458"/><path d="M86 162h10v36h-10zM214 162h10v36h-10z" fill="#8a5a34"/>
    <path d="M100 152q-2 -10 8 -12h8q10 2 8 12z" fill="#5d6c75"/><path d="M112 140c-7 -6 -3 -10 0 -16c3 6 7 10 0 16z" fill="#6a98bd"/>
    <path d="M94 122H130" stroke="#5d6c75" stroke-width="3"/><path d="M92 122V152M132 122V152" stroke="#5d6c75" stroke-width="2.600"/>
    <path d="M97 88H127V116Q127 121 121 121H103Q97 121 97 116Z" fill="#dcedf2"/><path d="M97 102Q112 98 127 102V116Q127 121 121 121H103Q97 121 97 116Z" fill="#e3c78e"/><path d="M119 88H127V116Q127 121 121 121H115Q119 112 119 88Z" fill="#a98f5c" opacity=".4"/><rect x="94" y="85" width="36" height="5" rx="2.500" fill="#b4d2dc"/>
    <path d="M112 101C116 60 190 116 244 128" stroke="#fffdf4" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M112 101C116 60 190 116 244 128" stroke="#dba94e" stroke-width="1.200" fill="none"/>
    <path d="M238 118L252 142" stroke="#8a6449" stroke-width="4" stroke-linecap="round"/><circle cx="248" cy="131" r="4.600" fill="#f3cfae"/>
    ${flask(196, 152, 0.62, '#8fc3dc', '#5f9dbd')}${spool(162, 152, 0.7, WHITE, '#d3d1c5')}
    ${tag(220, 32, '1941ねん イギリス', null, null, 14)}${B(178, 84, 'いと！', 17, '#a84c39')}
    ${tag(66, 215, 'ウィンフィールド')}${tag(272, 215, 'ディクソン')}`);

  // ---------- テリレンと ダクロン ----------
  {
    const shirt = (x, c, d) => `<path d="M${x} 52q-1 -7 5 -7q4 -5 -2 -8" stroke="#6b5a4c" stroke-width="2.400" fill="none" stroke-linecap="round"/><path d="M${x} 52L${x + 24} 64H${x - 24}Z" fill="#c98f5c"/><path d="M${x - 11} 58Q${x} 67 ${x + 11} 58L${x + 27} 65L${x + 35} 90L${x + 23} 94L${x + 20} 86V126H${x - 20}V86L${x - 23} 94L${x - 35} 90L${x - 27} 65Z" fill="${c}"/><path d="M${x + 11} 58L${x + 27} 65L${x + 35} 90L${x + 23} 94L${x + 20} 86V126H${x + 9}Q${x + 14} 90 ${x + 6} 63Z" fill="${d}"/><path d="M${x} 66V122" stroke="${d}" stroke-width="1.500"/><path d="M${x} 74v1M${x} 88v1M${x} 102v1M${x} 116v1" stroke="#fff" stroke-width="3.400" stroke-linecap="round"/>`;
    add('pb-terylene-dacron', '320 220', 'せんそうちゅうは はっぴょうせず、とっきょだけ。イギリスの アイシーアイは テリレン、アメリカの デュポンは ダクロンの なまえで せんいに した', `
      ${bg(220, '#f1e2cc')}<path d="M0 0H126V220H0Z" fill="#8d9a97"/><path d="M126 0H131V220H126Z" fill="#fffdf4"/><path d="M0 184H126V220H0Z" fill="#6f7c79"/><path d="M131 184H320V220H131Z" fill="#d2a97a"/>
      <path d="M14 48H112V188H14Z" fill="#4f5d65"/><path d="M20 54H106V182H20Z" fill="#6f7f88"/><path d="M27 61H99V175H27Z" fill="#3a4449"/>
      <path d="M34 74H90V162H34Z" fill="#fbf4e0"/><path d="M80 74H90V162H80Z" fill="#e3d8bc"/>${B(60, 95, 'とっきょ', 12)}<path d="M42 105H78M42 114H74M42 123H78" stroke="#b9ad92" stroke-width="2.400" stroke-linecap="round"/>
      <path d="M52 142V136A10 10 0 0 1 72 136V142" stroke="#d5dadb" stroke-width="4" fill="none"/><path d="M46 141H78V163Q62 169 46 163Z" fill="#e5b844"/><path d="M68 141H78V163Q74 165 68 166Z" fill="#b98a2c"/><circle cx="62" cy="151" r="3" fill="#6b4a35"/><path d="M61 152h2v7h-2z" fill="#6b4a35"/>
      <path d="M8 188H118V194H8Z" fill="#3a4449"/>
      <path d="M146 37H308" stroke="#8d7a68" stroke-width="5" stroke-linecap="round"/><path d="M150 37V190M304 37V190" stroke="#8d7a68" stroke-width="5"/><path d="M140 190h20M294 190h20" stroke="#6b5a4c" stroke-width="5" stroke-linecap="round"/>
      ${shirt(189, '#8fb6d3', '#6a98bd')}${shirt(265, '#d98472', '#b9594a')}
      ${tag(62, 24, 'せんそうちゅう')}${tag(62, 207, 'はっぴょうは まだ')}
      ${tag(189, 144, 'テリレン', 189, 112, 13)}${T(189, 169, '（イギリス）', 12)}${tag(265, 144, 'ダクロン', 265, 112, 13)}${T(265, 169, '（アメリカ）', 12)}
      ${tag(227, 204, 'ふくの せんいに', null, null, 13)}${arrow(145, 110, 90, 20, '#e09d62', 9)}`);
  }

  // ---------- なぜ プラスチックで つくらないの ----------
  add('pb-wyeth-question', '320 236', '1967ねん、ワイエスさんが、なぜ たんさんの びんに プラスチックを つかわないの、と きくと、なかまは ふくらんで はれつする、と こたえた', `
    ${room(236, 192, '#d5dfd0', '#b99a72')}
    <rect x="128" y="82" width="64" height="40" fill="#8a6449"/><rect x="132" y="86" width="56" height="32" fill="#f3ead2"/><path d="M138 110L150 96L160 104L172 92L182 100" stroke="#6a98bd" stroke-width="2.600" fill="none"/>
    ${wy(56, 212, 2.35, [-9, -13, 15, -25])}${person(268, 212, 2.350, { top: '#c98f5c', bottom: '#6b5a4c', hair: '#3f3a36', mouth: 'M-1.800 -26.600Q0 -28 1.800 -26.600', arm: arm('#c98f5c', -14, -17, 14, -17) })}
    <path d="M106 174H216V183H106Z" fill="#c98f5c"/><path d="M106 183H216V187H106Z" fill="#8a5a34"/><path d="M114 187h8v36h-8zM200 187h8v36h-8z" fill="#8a5a34"/>
    <path d="M154 112H168V126C168 138 178 138 178 150V170Q178 174 174 174H148Q144 174 144 170V150C144 138 154 138 154 126Z" fill="#7fb58f"/><path d="M168 126C168 138 178 138 178 150V170Q178 174 174 174H167Q171 150 163 134V112H168Z" fill="#4f8f6c"/><path d="M151 150V166" stroke="#e6f5e6" stroke-width="3.400" stroke-linecap="round"/><path d="M152 107H170V114H152Z" fill="#d5b04c"/>${bubs([[160, 146, 1.8], [157, 158, 2.200], [165, 164, 1.700], [161, 134, 1.500]], '#dff0df')}
    ${say(8, 34, 150, 46, 62, 104)}${say(168, 34, 144, 46, 262, 104)}
    ${T(83, 53, 'なぜ プラスチックで', 13)}${T(83, 71, 'つくらないの？', 13)}${T(240, 53, 'ふくらんで', 13)}${T(240, 71, 'はれつするよ', 13)}
    ${tag(160, 17, '1967ねん', null, null, 14)}${tag(56, 223, 'ワイエス')}${tag(268, 223, 'なかま')}${tag(161, 206, 'たんさんの びん', 161, 168)}`);

  // ---------- つぎの あさ ----------
  add('pb-fridge', '320 240', 'つぎの あさ、ボトルは ふくらんで、れいぞうこの たなの あいだに がっちり はさまって いた', `
    ${bg(240, '#f6dcb4')}<path d="M0 0H92L20 240H0Z" fill="#fbeccd"/><path d="M0 212H320V240H0Z" fill="#c99f6e"/>
    <path d="M82 6Q82 0 90 0H246Q254 0 254 8V222H82Z" fill="#9db7c1"/><path d="M92 8H244V214H92Z" fill="#dff0f5"/><path d="M92 8H244V18H92Z" fill="#fffdf4"/><path d="M92 18H104V214H92Z" fill="#c3dde6"/>
    <path d="M254 6L312 20V232L254 222Z" fill="#7d99a6"/><path d="M260 16L306 28V220L260 212Z" fill="#c3dde6"/><path d="M260 74L306 80V92L260 86ZM260 146L306 152V166L260 158Z" fill="#fffdf4"/><path d="M270 50h12v28l-12 -2z" fill="#f4f1e6"/><path d="M270 46h12v8h-12z" fill="#c9634e"/>
    <path d="M118 48V28Q118 24 122 24H138Q142 24 142 28V48Z" fill="#e5b844"/><path d="M182 48Q184 30 202 30T222 48Z" fill="#c9634e"/><path d="M178 45H226V49H178Z" fill="${WHITE}"/>
    <path d="M92 48H244V55H92ZM92 160H244V167H92Z" fill="#8fb3c1"/><path d="M92 48H244V50H92ZM92 160H244V162H92Z" fill="#f0f8fa"/>
    <path d="M128 55H206C246 58 246 157 206 160H128C88 157 88 58 128 55Z" fill="#e6bd62"/><path d="M206 55C246 58 246 157 206 160H178C222 148 224 74 190 55Z" fill="#c4933a"/><path d="M112 88Q116 68 132 64" stroke="#fff3cf" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M196 82Q210 106 196 132" stroke="#a87a2c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M140 55H176L172 64H144Z" fill="#4f7fa8"/><path d="M164 55H176L172 64H163Z" fill="#3b6285"/>
    ${bubs([[132, 140, 4], [146, 122, 3], [160, 142, 3.500], [138, 100, 3], [160, 106, 4.500], [176, 130, 3], [152, 84, 3], [174, 86, 2.500]])}
    ${arrow(158, 70, 0, 15, '#c9634e', 8)}${arrow(158, 157, 180, 12, '#c9634e', 8)}
    <path d="M110 214V186H226V214Z" fill="#bcdbe6"/>
    ${sun(38, 34, 13)}${tag(43, 78, 'つぎの あさ', null, null, 12)}
    ${wy(42, 232, 2.3, [-9, -13, 20, -27])}
    ${B(168, 205, 'ぎゅうぎゅう！', 15, '#a84c39')}${tag(180, 225, 'たなに はさまって とれない', null, null, 13)}`);

  // ---------- のばすと つよく なる ----------
  {
    const pre = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-11 20H11V66Q11 78 0 78T-11 66Z" fill="#a9d6e4"/><path d="M4 20H11V66Q11 76 2 78Q4 74 4 66Z" fill="#79b2c6"/><path d="M-6 28V62" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M-9 0H9V17H-9Z" fill="#e6f4f8"/><path d="M-10 4L10 6M-10 10L10 12" stroke="#79b2c6" stroke-width="2.600" stroke-linecap="round"/><rect x="-14" y="16" width="28" height="5" rx="2" fill="#e6f4f8"/></g>`;
    add('pb-wyeth-stretch', '320 256', 'ナイロンの いとを のばすと ぶんしが そろって つよく なる。おなじように、プリフォームを たてと よこに のばした', `
      ${bg(256, '#e6d6bb')}<rect y="110" width="320" height="146" fill="#aebfc4"/><path d="M0 110H320V115H0Z" fill="#fffdf4"/><rect y="236" width="320" height="20" fill="#8d9ca4"/>
      <circle cx="78" cy="62" r="33" fill="#8d9ca4"/><circle cx="78" cy="62" r="29" fill="#fbf4e0"/><path d="M56 62c4 -20 14 -14 12 -2s10 18 16 4s-14 -18 -6 -22s26 8 18 20s-26 22 -34 12M60 48c10 6 30 24 38 12M62 76c10 -10 20 4 30 2" stroke="#c9634e" stroke-width="3.200" fill="none" stroke-linecap="round"/>
      <circle cx="222" cy="62" r="33" fill="#8d9ca4"/><circle cx="222" cy="62" r="29" fill="#fbf4e0"/><path d="M200 46H244M196 54H248M194 62H250M196 70H248M200 78H244" stroke="#c9634e" stroke-width="3.200" stroke-linecap="round"/>
      <path d="M12 62q6 -9 12 0t12 0h8M112 62h8q6 -9 10 0" stroke="#fffdf4" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M176 62H189M255 62H268" stroke="#fffdf4" stroke-width="4"/>
      ${arrow(162, 62, 90, 12, '#e09d62', 9)}${arrow(306, 62, 90, 24, '#c9634e', 8)}
      ${tag(74, 16, 'ナイロンの いと')}${tag(222, 16, 'のばすと そろって つよい')}
      ${tag(160, 112, 'おなじように')}
      <path d="M26 226H92V236H26Z" fill="#5d6c75"/>${pre(58, 143)}<path d="M50 218h16v8h-16z" fill="#6f7f88"/>${arrow(130, 186, 90, 22, '#e09d62', 9)}
      ${shadow(186, 236, 36, 4)}${bot(186, 236, 1.08, { l: null, b: null, c: null })}
      ${arrow(186, 230, 180, 74, '#c9634e', 8)}${arrow(164, 192, -90, 14, '#c9634e', 7)}${arrow(208, 192, 90, 14, '#c9634e', 7)}
      ${wy(284, 244, 2.200, [-16, -23, 9, -13])}
      ${tag(58, 128, 'プリフォーム')}${tag(253, 140, 'たてと よこ', 190, 172)}`);
  }

  // ---------- とっきょ ----------
  add('pb-patent', '320 240', '1970ねんに だして、1973ねんに アメリカの とっきょ。やく 50どで、やく 7きあつまで、おおきく かたちを かえずに いれられる', `
    ${bg(240, '#cbd8cf')}<rect y="176" width="320" height="64" fill="#a9763f"/><rect y="176" width="320" height="7" fill="#c98f5c"/>
    <path d="M16 20H156V190H16Z" fill="#2a2924" opacity=".13"/><path d="M8 14H150V184H8Z" fill="#fbf4e0"/><path d="M144 14H150V184H144Z" fill="#e3d8bc"/>
    ${B(76, 36, 'アメリカ とっきょ', 13)}${B(76, 56, '3733309', 16, '#a84c39')}<path d="M28 66H124" stroke="#c9b98f" stroke-width="2"/>
    ${T(76, 85, '2ほうこうに のばした', 11.5)}${T(76, 102, 'ペットの ボトル', 12)}
    <path d="M60 118H70V124C70 130 80 132 80 140V170H50V140C50 132 60 130 60 124Z" fill="none" stroke="#6f7f88" stroke-width="2.200" stroke-linejoin="round"/><path d="M50 146H80M50 162H80" stroke="#a9b4b8" stroke-width="1.600"/><path d="M44 128V168M42 131l2 -4l2 4M42 165l2 4l2 -4M52 176H78M55 174l-4 2l4 2M75 174l4 2l-4 2" stroke="#6f7f88" stroke-width="1.500" fill="none"/>
    <path d="M100 160L96 180L104 175L112 180L108 160Z" fill="#a84c39"/><circle cx="104" cy="154" r="11" fill="#c9634e"/><circle cx="104" cy="154" r="6.500" fill="#d98472"/>
    <g transform="translate(-16)">${shadow(214, 190, 40, 5)}${bot(214, 190, 1.250, { l: GIN, b: null, c: BLUE, top: -72 })}${bubs([[204, 170, 3.500], [216, 152, 2.800], [208, 136, 2.800], [222, 174, 2.500], [221, 124, 2.400], [203, 118, 2.400]])}
    ${arrow(190, 148, -90, 12, '#c9634e', 6)}${arrow(238, 148, 90, 12, '#c9634e', 6)}</g>
    <path d="M268 72Q268 66 274 66T280 72V132A12 12 0 1 1 268 132Z" fill="${WHITE}"/><circle cx="274" cy="142" r="8" fill="#c9634e"/><path d="M274 142V96" stroke="#c9634e" stroke-width="5" stroke-linecap="round"/><path d="M283 84h6M283 96h9M283 108h6M283 120h6" stroke="#6f7f88" stroke-width="1.800"/>
    ${tag(268, 46, 'やく 50ど', 274, 96)}${tag(270, 172, 'やく 7きあつ', 208, 160)}
    ${tag(94, 213, '1970ねん だす')}${next(159, 213, '#f0b27a')}${tag(243, 213, '1973ねん みとめる')}`);
  // ---------- ベースカップ ----------
  {
    const COLA = ['#7a4632', '#4f2a1e'];
    const round = (x, y, r, cup) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-11 -146H11V-138C11 -124 31 -120 31 -98V-28C31 4 -31 4 -31 -28V-98C-31 -120 -11 -124 -11 -138Z" fill="#cfe8f0"/><path d="M-31 -98Q-30 -106 -26 -110H26Q30 -106 31 -98V-28C31 4 -31 4 -31 -28Z" fill="${COLA[0]}"/><path d="M11 -138C11 -124 31 -120 31 -98V-28C31 -8 14 -4 4 -4Q18 -40 14 -110Z" fill="${COLA[1]}" opacity=".75"/><path d="M-31.500 -88H31.500V-48H-31.500Z" fill="#6a98bd"/><path d="M15 -88H31.500V-48H15Z" fill="#4a7598"/><path d="M-31.500 -78Q-12 -86 8 -77T31.500 -78M-31.500 -58Q-12 -66 8 -57T31.500 -58" stroke="${WHITE}" stroke-width="4" fill="none"/><path d="M-22 -104V-94M-22 -40V-28" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/><path d="M-13 -156H13V-139H-13Z" fill="${WHITE}"/><path d="M4 -156H13V-139H4Z" fill="#d5dadb"/>${cup ? '<path d="M-33 -36H33V-3Q33 1 28 1H-28Q-33 1 -33 -3Z" fill="#3f4a50"/><path d="M16 -36H33V-3Q33 1 28 1H16Z" fill="#2b3338"/><path d="M-24 -29V-7" stroke="#7d8d96" stroke-width="4" stroke-linecap="round"/>' : ''}</g>`;
    add('pb-pepsi', '320 244', 'アメリカの ぎょうかいしは、1977ねんの 64オンスの ペプシの ボトルを さいしょの いんりょうよう ペットボトルと する。そこに べつの ぶひんの ベースカップ', `
      ${bg(244, '#f0d9b0')}<path d="M0 0H320V14H0Z" fill="#c9634e"/><path d="M0 14h40v10a20 9 0 0 1 -40 0zM80 14h40v10a20 9 0 0 1 -40 0zM160 14h40v10a20 9 0 0 1 -40 0zM240 14h40v10a20 9 0 0 1 -40 0z" fill="#c9634e"/><path d="M40 14h40v10a20 9 0 0 1 -40 0zM120 14h40v10a20 9 0 0 1 -40 0zM200 14h40v10a20 9 0 0 1 -40 0zM280 14h40v10a20 9 0 0 1 -40 0z" fill="#fdf6e6"/>
      ${table(186, 58, '#d2a274', '#a9763f')}
      ${shadow(66, 206, 42, 5)}${round(66, 206, 0, 1)}
      ${shadow(230, 207, 46, 5)}${round(206, 200, 32, 0)}<path d="M214 50Q240 36 262 44" stroke="#e09d62" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M274 51L265 36L258 51Z" fill="#e09d62"/>
      ${tag(150, 52, '1977ねん', null, null, 14)}${tag(156, 78, 'やく 1.9リットル', 88, 100)}
      ${T(148, 154, 'べつの ぶひん', 12.5)}${tag(148, 173, 'ベースカップ', 92, 191)}
      ${tag(224, 226, 'そこは まるくて たたない', 206, 197)}`);
  }

  // ---------- べつの じゅし ----------
  {
    let dots = '';
    for (const [x, y] of [[90, 62], [97, 74], [88, 88], [100, 96], [106, 82], [110, 66], [92, 104], [118, 92]]) dots += `<circle cx="${x}" cy="${y}" r="3.200"/>`;
    add('pb-acrylonitrile', '320 236', 'おなじころ、べつの じゅしの ボトルも あったが、1977ねんに あんぜんで ないと され、ペットが ひろがった', `
      ${bg(236, '#c7d6da')}<path d="M0 0H160V190H0Z" fill="#d9cdc0"/>${table(184, 52, '#f1ede0', '#a3b0b2')}
      ${shadow(48, 200, 34, 4)}${bot(48, 200, 1.3, { l: ['#a0694c', '#74452f'], b: ['#b7a68c', '#93836a'], c: ['#8d8274', '#6f6558'], top: -72 })}
      <path d="M66 126L80 104" stroke="#5d6c75" stroke-width="2.400"/><circle cx="106" cy="82" r="36" fill="#5d6c75"/><clipPath id="pb-acrylonitrile-c"><circle cx="106" cy="82" r="32"/></clipPath><g clip-path="url(#pb-acrylonitrile-c)"><path d="M70 40H142V120H70Z" fill="#a0694c"/><path d="M118 40H128V120H118Z" fill="#cfe8f0"/><path d="M128 40H142V120H128Z" fill="#ece5d6"/><g fill="#f2d06b">${dots}</g></g><path d="M115 73H103M106 69l-4 4l4 4" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      ${arrow(180, 158, 90, 28, '#e09d62', 10)}${tag(150, 134, '1977ねん', null, null, 12)}
      ${[[222, 0.98], [286, 0.98]].map(([x, s]) => shadow(x, 186, 26, 3) + bot(x, 186, s, { l: ['#a0694c', '#74452f'], b: BLUE, top: -72 })).join('')}${shadow(254, 204, 34, 4)}${bot(254, 204, 1.3, { l: ['#a0694c', '#74452f'], b: RED, top: -72 })}
      ${NG(20, 60)}${OK(304, 54)}
      ${tag(88, 26, 'なかみに うつる', 92, 74)}${tag(76, 220, 'べつの じゅし', null, null, 13)}${tag(254, 220, 'ペット', null, null, 13)}`);
  }

  // ---------- すこしずつ いまの かたちに ----------
  {
    const st = (x, y, yr, a, b, c) => `<g class="lb"><rect x="${x - 31}" y="${y - 88}" width="62" height="18" rx="9" fill="#4f6f8c"/>${B(x, y - 74.500, yr, 12, '#fff')}</g>${T(x, y + 15, a, 12)}${b ? T(x, y + 30, b, 12) : ''}${B(x, y + (b ? 46 : 31), c, 12.5, '#8f4334')}`;
    add('pb-relay', '320 278', 'すこしずつ いまの かたちに した ひとたち。1846ねん カイヨ、1941ねん ウィンフィールドと ディクソン、1973ねん ワイエス、1977ねん キッコーマン、2000ねん いとうえん', `
      ${bg(278, '#dcebee')}<path d="M0 76H320V278H0Z" fill="#b7cfa6"/>      <path d="M0 104H320V152H0ZM0 246H320V278H0Z" fill="#cfdcb4"/><path d="M0 88H320V104H0ZM0 230H320V246H0Z" fill="#eadcb9"/>
      ${person(44, 100, 1.35, { top: '#7a6a8f', bottom: '#4f4a58', hair: '#8f8a80', arm: arm('#7a6a8f', -9, -13, 12, -17) })}<path d="M58 68h24v28H58z" fill="#fbf4e0"/><path d="M62 75h16M62 81h13M62 87h16" stroke="#a9905c" stroke-width="2"/>
      ${lab(144, 100, 1.350, [-9, -13, 10, -14], '#6b4a35')}${lab(188, 100, 1.350, [-10, -14, 9, -13], '#4a3a30')}${spool(166, 101, 0.7, WHITE, '#cfd9dc')}
      ${wy(262, 100, 1.350, [-9, -13, 11, -15])}${mini(288, 102, 1.15, '#cfe8f0', '#cfe8f0')}
      ${next(102, 96)}${next(215, 96)}
      ${person(52, 242, 1.350, { top: '#c98f5c', bottom: '#5a5f70', arm: arm('#c98f5c', -9, -13, 11, -15) })}${mini(78, 244, 1.15, '#4a2c22', '#e5b844', '#c9634e')}
      ${person(160, 242, 1.350, { top: '#5f9f7f', bottom: '#5a5f70', long: true, hair: '#4a3a30', arm: arm('#5f9f7f', -9, -13, 11, -15) })}${mini(186, 244, 1.15, '#d2a748', '#5f9f7f', '#ee8a34')}<path d="M203 218q-4 -5 0 -10t0 -10" stroke="#d0573f" stroke-width="2.600" fill="none" stroke-linecap="round"/>
      ${next(106, 238)}${next(226, 238)}
      ${mini(276, 246, 1.8, '#8fc3dc', '#5f9f7f')}
      ${st(58, 100, '1846', 'カイヨ', '', 'なまえ')}${st(166, 100, '1941', 'ウィンフィールドと', 'ディクソン', 'ペット')}${st(272, 100, '1973', 'ワイエス', '', 'ボトル')}
      ${next(14, 238)}${st(62, 242, '1977', 'キッコーマン', '', '')}${st(168, 242, '2000', 'いとうえん', '', '')}
      ${B(62, 272, 'しょうゆ', 12.5, '#8f4334')}${B(168, 272, 'ホット', 12.5, '#8f4334')}${T(276, 264, 'いまの かたち', 12.5)}`);
  }

  // ---------- にほんでは しょうゆから ----------
  add('pb-japan-soy', '320 220', 'にほんでは 1977ねんに しょうゆ、1982ねんに せいりょういんりょう、1985ねんに しょうちゅう', `
    <path d="M0 0H107V220H0Z" fill="#f3dfc0"/><path d="M107 0H214V220H107Z" fill="#cfe4ea"/><path d="M214 0H320V220H214Z" fill="#7f6a63"/>
    <path d="M10 48H40V90H10Z" fill="#fffdf4"/><path d="M13 51H37V87H13Z" fill="#c9dfd0"/>${cloud(192, 58, 0.6)}<path d="M107 138Q160 122 214 134V160H107Z" fill="#a9c79a"/>
    <path d="M214 46H320V54H214Z" fill="#5d4a45"/><path d="M222 54H242V88H222ZM246 54H266V88H246Z" fill="#c9634e"/><path d="M228 64h8M228 72h8M252 64h8M252 72h8" stroke="#f3dfc0" stroke-width="2.400"/><path d="M304 54v8" stroke="#3a302d" stroke-width="2"/><ellipse cx="304" cy="76" rx="11" ry="14" fill="#f0c46a"/><path d="M296 63h16v3h-16zM296 87h16v3h-16z" fill="#3a302d"/>
    <rect y="156" width="320" height="64" fill="#b98458"/><rect y="156" width="320" height="6" fill="#d2a274"/><path d="M107 156V220M214 156V220" stroke="#9a6a43" stroke-width="2"/>
    ${shadow(46, 172, 26, 4)}${bot(46, 172, 0.95, SOY)}${shadow(85, 174, 17, 3)}<path d="M67 164H103Q99 175 85 175T67 164Z" fill="${WHITE}"/><ellipse cx="85" cy="164" rx="18" ry="4" fill="#eee9dc"/><ellipse cx="85" cy="164.500" rx="13" ry="2.600" fill="#3d231b"/>
    ${shadow(150, 172, 26, 4)}${bot(150, 172, 0.95, { l: ORG, b: ORG, top: -72 })}${shadow(192, 174, 14, 3)}<path d="M180 138H204L201 174H183Z" fill="#e3f1f5"/><path d="M181 148H203L201 174H183Z" fill="#e0a066"/><path d="M196 148H203L201 174H195Z" fill="#c47f45"/><path d="M198 148L206 126" stroke="#c9634e" stroke-width="3" stroke-linecap="round"/>
    ${shadow(256, 172, 26, 4)}${bot(256, 172, 0.95, { l: ['#e3eff2', '#a9c4cd'], b: BLUE, c: BLUE, top: -76 })}${shadow(298, 174, 14, 3)}<path d="M286 152H310L307 174H289Z" fill="#8a6f5a"/><path d="M302 152H310L307 174H301Z" fill="#6b5342"/><ellipse cx="298" cy="152" rx="12" ry="3" fill="#e3eff2"/>
    ${tag(53, 25, '1977ねん', null, null, 14)}${tag(160, 25, '1982ねん', null, null, 14)}${tag(267, 25, '1985ねん', null, null, 14)}${next(103, 25)}${next(210, 25)}
    ${B(53, 203, 'しょうゆ', 14, '#fff')}${B(160, 203, 'のみもの', 14, '#fff')}${B(267, 203, 'しょうちゅう', 14, '#fff')}`);

  // ---------- 500ミリリットル ----------
  {
    const sh = (x, w, y) => `<path d="M${x} ${y}h${w}v7h-${w}z" fill="#b98458"/><path d="M${x} ${y + 7}h${w}v3h-${w}z" fill="#8a5a34"/>`;
    const C = [['#8fc3dc', '#4f7fa8'], ['#d2a748', '#5f9f7f'], ['#e0a066', '#c9634e'], ['#7a4632', '#e5b844']];
    let many = '';
    for (const y of [104, 158]) for (let i = 0; i < 6; i++) many += mini(182 + i * 23, y, 1.2, ...C[(i + (y > 104 ? 2 : 0)) % 4]);
    add('pb-small-1996', '320 232', 'ポイすてで ちらかるのを ふせぐため、1リットルみまんの ちいさい ボトルを うるのを ひかえて いた。1996ねんに やめて、500ミリリットルが ひろまった', `
      ${bg(232, '#dfe5d6')}<path d="M160 0H320V232H160Z" fill="#f3dfc0"/><path d="M0 194H160V232H0Z" fill="#a8b59c"/><path d="M160 194H320V232H160Z" fill="#cfa877"/>
      <path d="M8 40H150V186H8Z" fill="#c2cbb6"/><path d="M166 40H314V186H166Z" fill="#e3c79c"/>
      ${sh(4, 150, 158)}${bot(32, 158, 0.86, { l: ORG, b: ORG })}${bot(78, 158, 0.86, { b: BLUE })}
      <path transform="translate(-31.900 -39.500) scale(1.250)" d="M124 122h7v3q6 3 6 8v22q0 3 -3 3h-13q-3 0 -3 -3v-22q0 -5 6 -8z" fill="#fffdf4" opacity=".55" stroke="#7d8d78" stroke-width="1.800" stroke-dasharray="3.500 3"/>${NG(128, 98)}
      ${sh(162, 156, 104)}${sh(162, 156, 158)}${many}
      ${arrow(168, 73, 90, 16, '#e09d62', 10)}
      ${tag(68, 24, '1リットル いじょう')}${tag(240, 24, '1996ねんから', null, null, 13)}
      ${tag(80, 180, 'ちいさいのは ひかえる')}${T(80, 217, 'ポイすてを ふせぐため', 12.5)}
      ${T(240, 210, '500ミリリットルが', 13)}${T(240, 226, 'ひろまる', 13)}`);
  }

  // ---------- ドラマ ----------
  add('pb-drama', '320 230', 'ドラマで 1972ねんごろの ばめんに ペットボトルの しょうゆが うつり、まだ ないと はなしに なった。しょうゆの ペットボトルは 1977ねんから', `
    ${room(230, 170, '#dbe3da', '#c9a27c')}
    <path d="M40 160H214V188H40Z" fill="#a9763f"/><path d="M40 160H214V166H40Z" fill="#c98f5c"/><path d="M126 166V188" stroke="#8a5a34" stroke-width="2"/><path d="M110 150h36v10h-36z" fill="#2f3336"/>
    <rect x="26" y="18" width="204" height="134" rx="7" fill="#2f3336"/><rect x="33" y="25" width="190" height="120" rx="3" fill="#ecd3a4"/>
    <path d="M44 44H86V82H44Z" fill="#fbf3e0"/><path d="M65 44V82M44 63H86" stroke="#a9763f" stroke-width="2.600"/>
    ${person(74, 142, 1.55, { top: '#b0705a', long: true, hair: '#3f3a36', legs: false })}${person(192, 142, 1.550, { top: '#7f9a78', hair: '#3f3a36', legs: false })}
    <path d="M46 120H214V127H46Z" fill="#b98458"/><path d="M46 127H214V145H46Z" fill="#8a5a34"/>
    <path d="M88 110h22q-1 10 -11 10t-11 -10z" fill="${WHITE}"/><path d="M89 110q10 -9 20 0z" fill="#fffdf4"/><path d="M146 116h28q-2 5 -14 5t-14 -5z" fill="#6a98bd"/>
    ${bot(128, 121, 0.5, SOY)}<circle cx="128" cy="93" r="33" fill="none" stroke="#c9634e" stroke-width="3.400" stroke-dasharray="7 5"/>
    <path d="M36 28H110L60 142H36Z" fill="#fff" opacity=".09"/>
    ${shadow(276, 208, 24, 4)}${person(276, 208, 2.1, { top: '#e5b844', bottom: '#4f6f8c', mouth: 'M-1.200 -27a1.200 1.500 0 1 0 2.400 0a1.200 1.500 0 1 0 -2.400 0', arm: arm('#e5b844', -17, -25, 9, -13) })}
    ${say(236, 58, 78, 46, 276, 116)}${B(275, 77, 'まだ', 14, '#a84c39')}${B(275, 95, 'ない！', 14, '#a84c39')}
    ${tag(128, 39, '1972ねんごろの ばめん')}${tag(128, 208, 'ほんとうは 1977ねんから', null, null, 13)}`);

  // ---------- どっちが さき ----------
  add('pb-look-history', '320 226', 'だいどころの しょうゆと、のみものの ペットボトルを ならべる。どっちが さきに ペットボトルに なったか、よそうしてから たしかめる', `
    ${bg(226, '#cfe0d6')}<path d="M0 30H320M0 66H320M0 102H320M0 138H320M40 0V30M120 0V30M200 0V30M280 0V30M0 30V66M80 30V66M160 30V66M240 30V66M40 66V102M120 66V102M200 66V102M280 66V102M80 102V138M160 102V138M240 102V138" stroke="#e6f0ea" stroke-width="2"/>
    <path d="M126 40H200" stroke="#8d9ca4" stroke-width="4" stroke-linecap="round"/><path d="M136 40v22M160 40v18M186 40v20" stroke="#5d6c75" stroke-width="3"/><path d="M128 62h16v10q0 6 -8 6t-8 -6zM152 58h16l-2 22h-12z" fill="#5d6c75"/><circle cx="186" cy="67" r="9" fill="#a9763f"/>
    ${person(160, 200, 2.250, { top: '#c9634e', long: true, hair: '#5a4334', legs: false, mouth: 'M-1.200 -27a1.200 1.500 0 1 0 2.400 0a1.200 1.500 0 1 0 -2.400 0', arm: arm('#c9634e', -21, -22, 21, -22) })}
    <rect y="168" width="320" height="58" fill="#a9763f"/><rect y="168" width="320" height="20" fill="#f1ede0"/><rect y="186" width="320" height="5" fill="#d3cdbb"/>
    ${shadow(66, 180, 38, 4)}${bot(66, 180, 1.25, SOY)}${shadow(254, 180, 38, 4)}${bot(254, 180, 1.250, { l: ORG, b: ORG })}
    ${B(113, 104, '？', 24, '#c9634e')}${B(207, 104, '？', 24, '#c9634e')}
    ${tag(160, 20, 'どっちが さき？', null, null, 15)}${tag(66, 209, 'しょうゆ', null, null, 13)}${tag(254, 209, 'のみもの', null, null, 13)}`);

  // ---------- ちいさい ボトルと びん ----------
  {
    const glass = (x, y, h, w, c, d, lb, cap) => { const n = w * 0.3, a = y - h, k = y - h * 0.55; return `<path d="M${x - n} ${a}H${x + n}V${y - h * 0.72}C${x + n} ${y - h * 0.62} ${x + w} ${y - h * 0.62} ${x + w} ${k}V${y - 5}Q${x + w} ${y} ${x + w - 5} ${y}H${x - w + 5}Q${x - w} ${y} ${x - w} ${y - 5}V${k}C${x - w} ${y - h * 0.62} ${x - n} ${y - h * 0.62} ${x - n} ${y - h * 0.72}Z" fill="${c}"/><path d="M${x + n} ${a}V${y - h * 0.72}C${x + n} ${y - h * 0.62} ${x + w} ${y - h * 0.62} ${x + w} ${k}V${y - 5}Q${x + w} ${y} ${x + w - 5} ${y}H${x + w * 0.4}Q${x + w * 0.65} ${y - h * 0.4} ${x + n * 0.2} ${y - h * 0.68}V${a}Z" fill="${d}"/><rect x="${x - w}" y="${y - h * 0.42}" width="${2 * w}" height="${h * 0.28}" fill="${lb}"/><rect x="${x + w * 0.5}" y="${y - h * 0.42}" width="${w * 0.5}" height="${h * 0.28}" fill="#2a2924" opacity=".14"/><path d="M${x - w * 0.65} ${k}v${h * 0.1}" stroke="#fff" stroke-width="3.400" stroke-linecap="round" opacity=".7"/><rect x="${x - n - 2}" y="${a - 5}" width="${2 * n + 4}" height="9" rx="2" fill="${cap}"/>`; };
    add('pb-look-small', '320 244', '500ミリリットルの ボトルは 1996ねんまでは なかった おおきさ。びんの ビールや いっしょうびんと くらべる', `
      ${bg(244, '#f0dcc0')}<path d="M0 0H320V30H0Z" fill="#c9634e"/><path d="M0 30H320V36H0Z" fill="#a84c39"/>
      <path d="M0 58H320V64H0Z" fill="#c98f5c"/><path d="M0 64H320V190H0Z" fill="#dcbf97"/><rect y="190" width="320" height="54" fill="#a9763f"/><rect y="190" width="320" height="7" fill="#c98f5c"/>
      <path d="M12 58V44H34V58M40 58V48H70V58" fill="#8fb583"/>
      ${shadow(120, 204, 18, 3)}${bot(120, 204, 0.72)}${shadow(202, 204, 20, 3)}${glass(202, 204, 106, 14, '#8a5230', '#5f361f', '#f4ead0', '#e5b844')}${shadow(276, 204, 26, 4)}${glass(276, 204, 146, 19.500, '#5f9f7f', '#3d7a5c', '#fbf4e0', '#d5dadb')}
      ${person(48, 232, 2.300, { top: '#6a98bd', bottom: '#4f6f8c', mouth: 'M-1.200 -27a1.200 1.500 0 1 0 2.400 0a1.200 1.500 0 1 0 -2.400 0', arm: arm('#6a98bd', -9, -13, 17, -23) })}
      ${tag(106, 82, '1996ねんまでは なかった', 118, 126)}
      ${T(120, 221, '500ミリリットル', 12, '#fff')}${T(203, 235, 'ビールびん', 12, '#fff')}${T(271, 221, 'いっしょうびん', 12, '#fff')}`);
  }

  // ---------- れいぞうこへ いれる まえ ----------
  add('pb-fridge-before', '320 232', 'せんざいの プラスチックボトルに、せんざいの かわりに ジンジャーエールを いれて、ふたを して れいぞうこへ', `
    ${room(232, 200, '#cfe0dc', '#c9a27c')}
    <path d="M0 18H196V62H0Z" fill="#e0b98a"/><path d="M0 58H196V64H0Z" fill="#b98458"/><path d="M64 18V58M130 18V58" stroke="#b98458" stroke-width="2.400"/><path d="M56 34v8M72 34v8M138 34v8" stroke="#8a5a34" stroke-width="3" stroke-linecap="round"/>
    <path d="M0 158H206V206H0Z" fill="#e0b98a"/><path d="M0 154H206V164H0Z" fill="#f1ede0"/><path d="M66 164V206M136 164V206" stroke="#b98458" stroke-width="2.400"/>
    ${shadow(34, 156, 24, 3)}${det(34, 156, 0.85)}<path d="M34 110c-5 7 -9 10 -9 15a9 9 0 0 0 18 0c0 -5 -4 -8 -9 -15z" fill="#6a98bd"/><circle cx="31" cy="126" r="2.600" fill="#fff"/>
    ${arrow(80, 132, 90, 14, '#e09d62', 9)}
    ${shadow(120, 156, 24, 3)}${`<g>${det(120, 156, 0.85, GIN).replace(/<rect x="-10" y="-82".*?<\/g>/, '</g>')}</g>`}${bubs([[108, 144, 2.600], [118, 134, 2.200], [128, 146, 2.600], [114, 122, 2], [124, 120, 2.200]])}
    <path d="M121 100V82" stroke="#e6bd62" stroke-width="4" stroke-linecap="round"/><g transform="translate(122 80) rotate(-62)"><path d="M-4 0H4V13Q12 20 12 28V56Q12 60 8 60H-8Q-12 60 -12 56V28Q-12 20 -4 13Z" fill="#7fb58f"/><path d="M-12 40Q0 30 12 32V56Q12 60 8 60H-8Q-12 60 -12 56Z" fill="#d9b25a"/><path d="M-12 34H12V48H-12Z" fill="#fbf4e0"/></g>
    ${arrow(210, 132, 90, 22, '#e09d62', 9)}
    <path d="M214 38Q214 30 222 30H290Q298 30 298 38V212H214Z" fill="#9db7c1"/><path d="M221 38H291V204H221Z" fill="#dff0f5"/><path d="M221 38H291V45H221Z" fill="#fffdf4"/><path d="M221 90H291V95H221ZM221 158H291V163H221Z" fill="#8fb3c1"/><path d="M298 34L316 24V222L298 212Z" fill="#7d99a6"/>
    <path d="M230 90V74Q230 70 234 70H244Q248 70 248 74V90ZM256 90q1 -14 12 -14t12 14z" fill="#e5b844"/><path d="M256 90q1 -14 12 -14t12 14z" fill="#c9634e"/>
    ${det(257, 158, 0.72, GIN)}${bubs([[248, 148, 2.200], [256, 138, 1.800], [264, 150, 2.200], [252, 126, 1.800]])}<path d="M228 200q8 -14 18 0zM254 200q10 -16 22 0z" fill="#7fb58f"/>
    ${tag(58, 184, 'せんざいの ボトル', 34, 146, 11.5)}${tag(150, 212, 'ジンジャーエール', 120, 138, 11.5)}${tag(256, 16, 'れいぞうこへ')}`);

  // ---------- どうぶつの ペットでは ない ----------
  add('pb-word-pet', '320 220', 'ペットボトルの ペットは、どうぶつの ペットではなく、ざいりょうの なまえの あたまの もじ', `
    ${room(220, 160, '#f3e2cd', '#cfa877')}<path d="M160 0H320V160H160Z" fill="#cfe2e6"/><path d="M160 156H320V161H160Z" fill="#fffdf4"/><path d="M160 161H320V220H160Z" fill="#9fb4ba"/>
    <path d="M18 24H62V72H18Z" fill="#fffdf4"/><path d="M22 28H58V68H22Z" fill="#a9cfe0"/><path d="M22 58Q40 48 58 58V68H22Z" fill="#8fb583"/>
    <ellipse cx="80" cy="178" rx="62" ry="13" fill="#c9634e"/><ellipse cx="80" cy="176" rx="52" ry="9" fill="#d98472"/>
    <path d="M46 160C28 156 24 140 30 130" stroke="#c98f5c" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M80 102C58 112 44 140 46 164Q47 178 62 178H102Q116 178 114 160C112 136 102 110 80 102Z" fill="#dba86c"/><path d="M88 118C98 130 106 146 104 178Q116 176 114 160C112 140 104 118 88 112Z" fill="#b97f47"/><path d="M80 118C70 124 68 142 74 152Q80 156 88 152C94 140 92 124 80 118Z" fill="#fbeedb"/>
    <path d="M66 150V174M92 150V174" stroke="#b97f47" stroke-width="2"/><ellipse cx="66" cy="175" rx="11" ry="6" fill="#fbeedb"/><ellipse cx="93" cy="175" rx="11" ry="6" fill="#fbeedb"/>
    <path d="M80 56C100 56 110 68 110 86S98 114 80 114S50 104 50 86S60 56 80 56Z" fill="#dba86c"/><path d="M57 64C42 58 34 74 38 96C42 108 52 104 54 92C55 80 58 74 64 68ZM103 64C118 58 126 74 122 96C118 108 108 104 106 92C105 80 102 74 96 68Z" fill="#9c6636"/>
    <ellipse cx="80" cy="99" rx="17" ry="13" fill="#fbeedb"/><ellipse cx="80" cy="91" rx="6" ry="4.200" fill="#4a3428"/><path d="M80 95v5M72 101q4 5 8 0q4 5 8 0" stroke="#4a3428" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M76 104q4 11 8 0z" fill="#e58f86"/><circle cx="68" cy="81" r="3.600" fill="${INK}"/><circle cx="92" cy="81" r="3.600" fill="${INK}"/><circle cx="67" cy="80" r="1.200" fill="#fff"/><circle cx="91" cy="80" r="1.200" fill="#fff"/><path d="M58 112Q80 124 102 112" stroke="#4f7fa8" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="80" cy="121" r="4.600" fill="#e5b844"/>
    ${shadow(240, 182, 44, 5)}${bot(240, 182, 1.42)}<rect x="205" y="111" width="70" height="32" fill="#5f9f7f"/><path d="M257 111H275V143H257Z" fill="#46806a"/><text x="240" y="135" text-anchor="middle" style="font:800 23px sans-serif;letter-spacing:1px;fill:#fffdf4">PET</text>
    ${NG(136, 40)}${OK(298, 40)}
    ${tag(80, 205, 'どうぶつの ペット', null, null, 13)}${tag(240, 205, 'ざいりょうの なまえ', null, null, 13)}`);

  // ---------- なまえを わける ----------
  {
    const car = (x, w, c, d, name) => `<ellipse cx="${x + w / 2}" cy="178" rx="${w / 2}" ry="5" fill="#2a2924" opacity=".14"/><rect x="${x}" y="126" width="${w}" height="38" rx="5" fill="${c}"/><path d="M${x} 154H${x + w}V159Q${x + w} 164 ${x + w - 5} 164H${x + 5}Q${x} 164 ${x} 159Z" fill="${d}"/>${[x + 17, x + w - 17].map(a => `<circle cx="${a}" cy="167" r="10" fill="#6b4a35"/><circle cx="${a}" cy="167" r="5" fill="#d2a274"/>`).join('')}${B(x + w / 2, 147, name, 13, '#fff')}`;
    const can = (x, c, d, e) => `<path d="M${x - 24} 88H${x + 24}V126H${x - 24}Z" fill="${c}"/><path d="M${x + 11} 88H${x + 24}V126H${x + 11}Z" fill="${d}"/><ellipse cx="${x}" cy="88" rx="24" ry="6" fill="${e}"/><path d="M${x - 16} 98V116" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`;
    add('pb-word-parts', '320 226', 'ポリは たくさん、エチレンは エチレングリコールの ぶぶん、テレフタレートは テレフタルさんの ぶぶん', `
      ${room(226, 122, '#e9dfcf', '#d2a97a')}<path d="M0 158H320M0 204H320" stroke="#c0955f" stroke-width="2"/>
      <path d="M0 172H320" stroke="#a06c40" stroke-width="4"/><path d="M8 172v7M40 172v7M72 172v7M104 172v7M136 172v7M168 172v7M200 172v7M232 172v7M264 172v7M296 172v7" stroke="#a06c40" stroke-width="7"/>
      <path d="M86 157H102M194 157H208" stroke="#5d6c75" stroke-width="5"/>
      ${car(8, 80, '#d58a4c', '#a9662f', 'ポリ')}${car(102, 92, '#6a98bd', '#4a7598', 'エチレン')}${car(208, 104, '#5f9f7f', '#46806a', 'テレフタレート')}
      <path d="M14 118L22 105L33 112L45 109L54 98L66 97L76 106L82 118" stroke="#a9662f" stroke-width="3" fill="none"/>${[[14, 118], [22, 105], [33, 112], [45, 109], [54, 98], [66, 97], [76, 106], [82, 118]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="6.500" fill="${i % 2 ? '#5f9f7f' : '#6a98bd'}"/><circle cx="${x - 2}" cy="${y - 2}" r="2" fill="#fff" opacity=".7"/>`).join('')}
      ${can(148, '#8fb6d3', '#6a98bd', '#cfe1ec')}${can(260, '#8fc3a4', '#5f9f7f', '#cfe6d6')}
      ${T(48, 34, 'たくさん', 13)}${T(48, 51, 'つながる', 13)}${T(148, 34, 'エチレン', 13)}${T(148, 51, 'グリコール', 13)}${T(260, 34, 'テレフタル', 13)}${T(260, 51, 'さん', 13)}
      ${arrow(48, 60, 0, 22, '#d58a4c', 7)}${arrow(148, 60, 0, 16, '#6a98bd', 7)}${arrow(260, 60, 0, 16, '#5f9f7f', 7)}
      ${T(160, 213, 'なまえの なかに ざいりょうが いる', 13.5)}`);
  }

  // ---------- テレは きの なまえ ----------
  add('pb-word-tere', '320 236', 'テレは、ちちゅうかいの き テレビンノキから。1846ねん、フランスの カイヨが テレビンゆから とりだした さんに テレフタルさんと なづけた', `
    ${bg(236, '#cfe6ee')}${sun(24, 26, 12)}${cloud(286, 62, 0.7)}<path d="M0 98H320V150H0Z" fill="#6aa5c4"/><path d="M0 104H320" stroke="#a6cede" stroke-width="2.400" stroke-dasharray="16 12"/><path d="M96 98q14 -14 30 -10q14 -10 26 10z" fill="#b9a884"/>
    <path d="M0 142Q60 122 150 140T320 146V236H0Z" fill="#cdbb8c"/><path d="M0 176Q120 162 320 178V236H0Z" fill="#b7a273"/>
    ${shadow(66, 190, 40, 5)}<path d="M54 190C60 164 52 150 40 134L48 130C58 142 62 144 64 128H72C72 146 78 144 90 128L96 133C82 150 76 166 82 190Z" fill="#8a6449"/><path d="M72 128C72 146 78 144 90 128L96 133C82 150 76 166 82 190H72C70 170 66 150 72 128Z" fill="#6b4a35"/>
    <path d="M10 116C4 98 18 84 32 86C34 66 60 56 74 66C92 56 114 68 112 86C126 90 128 112 114 120C104 134 84 130 76 126C62 134 44 134 36 128C24 132 12 128 10 116Z" fill="#5f9f7f"/><path d="M112 86C126 90 128 112 114 120C104 134 84 130 76 126C96 122 108 106 112 86Z" fill="#46806a"/><path d="M24 104C28 92 38 92 44 92M54 76Q64 70 74 74" stroke="#8fc3a4" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M34 112h.1M42 116h.1M38 108h.1M88 96h.1M96 100h.1M91 104h.1M64 104h.1M70 108h.1" stroke="#c9634e" stroke-width="6" stroke-linecap="round"/>
    <path d="M70 158c-5 8 -3 13 1 13s6 -5 -1 -13z" fill="#e5a93c"/>
    ${arrow(134, 178, 90, 20, '#e09d62', 9)}
    <path d="M196 184H314V192H196Z" fill="#c98f5c"/><path d="M204 192h9v28h-9zM298 192h9v28h-9z" fill="#8a5a34"/>
    ${shadow(164, 200, 20, 3)}<path d="M154 150H174V158Q184 162 184 172V194Q184 200 178 200H150Q144 200 144 194V172Q144 162 154 158Z" fill="#dcedf2"/><path d="M144 172Q164 166 184 172V194Q184 200 178 200H150Q144 200 144 194Z" fill="#e5b04a"/><path d="M174 158Q184 162 184 172V194Q184 200 178 200H168Q176 180 170 158Z" fill="#b9802a" opacity=".5"/><rect x="152" y="144" width="24" height="9" rx="2.500" fill="#a9763f"/><path d="M151 174V190" stroke="#fff" stroke-width="3.400" stroke-linecap="round" opacity=".8"/>
    ${person(238, 184, 1.950, { top: '#7a6a8f', hair: '#8f8a80', legs: false, arm: arm('#7a6a8f', -10, -13, 14, -15) })}<path d="M196 184H314V192H196Z" fill="#c98f5c"/>
    ${flask(284, 184, 0.82, WHITE, '#a9c4cd')}${arrow(206, 172, 90, 12, '#e09d62', 8)}
    ${tag(212, 24, '1846ねん カイヨ（フランス）')}${tag(66, 212, 'テレビンノキ')}${tag(164, 224, 'テレビンゆ', 164, 188)}${tag(258, 212, 'テレフタルさん', 284, 176)}`);

  // ---------- フタルは ナフタレンから ----------
  {
    const hx = (x, y, r) => [0, 1, 2, 3, 4, 5].map(i => `${(x + r * Math.cos((i * 60 + 30) * Math.PI / 180)).toFixed(1)} ${(y + r * Math.sin((i * 60 + 30) * Math.PI / 180)).toFixed(1)}`).join('L');
    add('pb-word-phthal', '320 236', 'フタルは、ナフタレンから つくった ナフタルさんを ちぢめた ことば。1842ねんに ローランが フタルさんと よんだ', `
      ${bg(236, '#d9d3e0')}<path d="M0 34H320V40H0Z" fill="#c4bccf"/><rect y="140" width="320" height="96" fill="#a9763f"/><rect y="140" width="320" height="7" fill="#c98f5c"/>
      <rect x="14" y="48" width="104" height="66" rx="3" fill="#a9763f"/><rect x="19" y="53" width="94" height="56" fill="#557a6c"/><path d="M${hx(49.500, 81, 19)}ZM${hx(82.400, 81, 19)}Z" stroke="#f4f1e6" stroke-width="3.400" fill="none" stroke-linejoin="round"/>
      ${person(252, 150, 2.200, { top: '#5f7f9a', hair: '#4a3a30', legs: false, arm: arm('#5f7f9a', -13, -11, 13, -11) })}<rect y="140" width="320" height="7" fill="#c98f5c"/><rect y="147" width="320" height="6" fill="#a9763f"/>
      ${shadow(60, 162, 40, 4)}<path d="M26 136H94L88 160Q87 163 83 163H37Q33 163 32 160Z" fill="#dcedf2" opacity=".9"/>${[[40, 152], [54, 154], [68, 153], [80, 151], [47, 141], [61, 142], [74, 140], [55, 131], [68, 130]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#d8d6cc"/><circle cx="${x - 1}" cy="${y - 1}" r="6.800" fill="#fffdf8"/>`).join('')}<path d="M26 136H94L88 160Q87 163 83 163H37Q33 163 32 160Z" fill="#9cc8d6" opacity=".28"/>
      ${arrow(140, 146, 90, 18, '#e09d62', 9)}
      <path d="M156 134L186 130L190 158L160 162Z" fill="#2a2924" opacity=".13"/><path d="M152 130L180 126L184 154L156 158Z" fill="#f4d9d2"/>
      <path d="M196 132H304V160H196Z" fill="#2a2924" opacity=".13"/><path d="M192 128H300V156H192Z" fill="#fbf4e0"/>
      <path d="M186 178L189 146M194 178L187 146" stroke="#8d9ca4" stroke-width="4" stroke-linecap="round"/><circle cx="183" cy="184" r="6" fill="none" stroke="#c9634e" stroke-width="4"/><circle cx="198" cy="184" r="6" fill="none" stroke="#c9634e" stroke-width="4"/>
      <g transform="rotate(-8 168 142)">${B(168, 149, 'ナ', 18, '#b0705a')}</g>${B(246, 149, 'フタルさん', 18)}
      ${tag(160, 21, '1842ねん ローラン（フランス）', null, null, 13)}${tag(60, 181, 'ナフタレン')}
      ${T(160, 216, '「ナフタルさん」を ちぢめて「フタルさん」', 12.5, '#fff')}`);
  }

  // ---------- むかしと いま ----------
  add('pb-word-then-now', '320 240', 'むかしは テレビンゆから とりだした。いまは せきゆの パラキシレンから つくる。なまえだけが むかしの つくりかたを おぼえて いる', `
    <path d="M0 0H160V240H0Z" fill="#ecd9b4"/><path d="M160 0H320V240H160Z" fill="#cfe2ea"/><path d="M0 118Q80 104 160 116V240H0Z" fill="#c9b27c"/><path d="M160 124H320V240H160Z" fill="#9fb0b0"/>
    ${tree(30, 128, 1.8, '#7f9a5c')}<path d="M44 136H146V143H44Z" fill="#a9763f"/><path d="M52 143h7v16h-7zM132 143h7v16h-7z" fill="#7d5230"/>
    <path d="M66 104H82V110Q90 114 90 121V131Q90 136 85 136H63Q58 136 58 131V121Q58 114 66 110Z" fill="#dcedf2"/><path d="M58 120H90V131Q90 136 85 136H63Q58 136 58 131Z" fill="#e5b04a"/><rect x="64" y="99" width="20" height="8" rx="2" fill="#7d5230"/>${flask(120, 136, 0.72, WHITE, '#a9c4cd')}${arrow(104, 126, 90, 6, '#c97f3e', 6)}
    ${cloud(294, 28, 0.6)}<path d="M188 58H200V126H188ZM206 78H222V126H206Z" fill="#c6d0d3"/><path d="M195 58H200V126H195ZM215 78H222V126H215Z" fill="#8d9ca4"/><path d="M186 74H202M186 92H202M186 110H202M204 94H224M204 110H224" stroke="#6f7f88" stroke-width="3"/><path d="M222 88H236V120H246" stroke="#8d9ca4" stroke-width="5" fill="none"/>
    <path d="M244 92H304V128H244Z" fill="#e8e4d6"/><path d="M288 92H304V128H288Z" fill="#c2bdad"/><ellipse cx="274" cy="92" rx="30" ry="6" fill="#fffdf4"/><path d="M274 101c-6 8 -9 11 -9 15a9 8 0 0 0 18 0c0 -4 -3 -7 -9 -15z" fill="#3a3833"/>
    ${arrow(80, 180, 180, 20, '#e09d62', 9)}${arrow(240, 180, 180, 20, '#e09d62', 9)}
    <path d="M56 216h9v24h-9zM255 216h9v24h-9z" fill="#7d5230"/><path d="M30 184H290V222H30Z" fill="#a9763f"/><path d="M34 188H286V218H34Z" fill="#fbf4e0"/>${B(160, 209, 'なまえは「テレ」の まま', 16)}
    ${tag(80, 22, 'むかし', null, null, 14)}${T(80, 50, 'テレビンゆから', 13)}${tag(240, 22, 'いま', null, null, 14)}${T(240, 50, 'せきゆから', 13)}
    `);

  // ---------- ほうりつの ことば ----------
  add('pb-word-law', '320 226', 'ほうりつでは、ペットボトルではなく、ポリエチレンテレフタレートせいの ようき、と かく', `
    ${bg(226, '#d8cbb6')}<path d="M0 0H320V92H0Z" fill="#8a6449"/><path d="M0 84H320V92H0Z" fill="#b98458"/>${[[8, 18, 58, '#4f6f8c'], [28, 14, 66, '#a84c39'], [44, 20, 54, '#5f9f7f'], [66, 16, 62, '#c9a24a'], [84, 18, 70, '#4f6f8c'], [104, 14, 58, '#7a6a8f'], [214, 18, 64, '#a84c39'], [234, 16, 56, '#c9a24a'], [252, 18, 68, '#5f9f7f'], [272, 16, 60, '#4f6f8c'], [290, 20, 66, '#7a6a8f']].map(([x, w, h, c]) => `<path d="M${x} ${84 - h}h${w}v${h}h-${w}z" fill="${c}"/><path d="M${x + 3} ${94 - h}h${w - 6}M${x + 3} 74h${w - 6}" stroke="#fff" stroke-width="2" opacity=".5"/>`).join('')}
    <path d="M0 158H320V226H0Z" fill="#b98458"/><path d="M0 158H320V164H0Z" fill="#d2a274"/>
    <path d="M22 196Q14 200 16 204H206Q210 200 200 196Z" fill="#2a2924" opacity=".16"/><path d="M14 46H206V200H14Z" fill="#4f6f8c"/><path d="M20 40H200V194H20Z" fill="#e6dcc0"/><path d="M20 38H196V190H20Z" fill="#fdf7e6"/><path d="M20 38H30V190H20Z" fill="#e6dcc0"/><path d="M178 38H188V84L183 78L178 84Z" fill="#c9634e"/>
    ${B(110, 66, 'ほうりつ', 17, '#3b6285')}<path d="M44 78H172" stroke="#c9b98f" stroke-width="2"/>${B(112, 106, 'ポリエチレン', 14)}${B(112, 127, 'テレフタレートせいの', 14)}${B(112, 148, 'ようき', 14)}<path d="M46 164H176M46 174H150" stroke="#d3c7a4" stroke-width="3" stroke-linecap="round"/>
    ${shadow(258, 194, 38, 5)}${bot(258, 194, 1.280)}
    ${tag(230, 213, '「いわゆる ペットボトル」')}`);
})();
