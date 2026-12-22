// 場面の図 まち その6：ビル・でんちゅう・はし（各話の1枚目）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  // 窓：左上 (x, y) から、よこ c 列、たて r 行。1つの path にまとめる
  const win = (x, y, c, r, w, h, dx, dy, fill) => `<path fill="${fill}" d="${rep(c * r, i => `M${+(x + (i % c) * dx).toFixed(1)} ${+(y + Math.floor(i / c) * dy).toFixed(1)}h${w}v${h}h${-w}z`)}"/>`;
  // 横から見た車。(x, y) は地面、f=-1 で左むき
  const car = (x, y, s, c, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><path d="M-27 -5C-27 -12 -22 -14 -16 -14L-9 -23H8L17 -14C24 -13 27 -11 27 -5Z" fill="${c}"/><path d="M-12 -14L-7 -20.500H-1V-14ZM2 -14V-20.500H7L13 -14Z" fill="#dff0f5"/><path d="M-27 -8H27V-5H-27Z" fill="#2a2924" opacity=".18"/><circle cx="-15" cy="-4" r="5" fill="#3a3833"/><circle cx="15" cy="-4" r="5" fill="#3a3833"/><circle cx="-15" cy="-4" r="2" fill="#c5ccce"/><circle cx="15" cy="-4" r="2" fill="#c5ccce"/></g>`;
  const helmet = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-9 -33C-9 -44 9 -44 9 -33L11 -32.500V-31H-11V-32.500Z" fill="#e5b844"/>`;
  const house = (x, y, s, r = '#c9634e', w = '#f3e6d6') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-26 0V-26H26V0Z" fill="${w}"/><path d="M12 0V-26H26V0Z" fill="#2a2924" opacity=".08"/><path d="M-32 -25L-18 -46H18L32 -25Z" fill="${r}"/><path d="M18 -46L32 -25H22L10 -46Z" fill="#2a2924" opacity=".15"/><path d="M-18 -18h12v10h-12z" fill="#8dbbd3"/><path d="M4 0v-18h11V0z" fill="#8a6449"/></g>`;

  // ---------- てっきんコンクリート ----------
  {
    const X = 108, B = '#a5624a', H = '#cf8f74';
    const bar = (x, a, b, c = B) => `<path d="M${x} ${a}V${b}" stroke="${c}" stroke-width="4.500" stroke-linecap="round"/><path d="M${x - 0.8} ${a}V${b}" stroke="${H}" stroke-width="2" stroke-dasharray="1.500 3"/>`;
    const hbar = (y, a, b) => `<path d="M${a} ${y}H${b}" stroke="${B}" stroke-width="4.500"/><path d="M${a} ${y - 0.8}H${b}" stroke="${H}" stroke-width="2" stroke-dasharray="1.500 3"/>`;
    add('building-materials', '320 264', 'ビルのほねぐみは、てつのぼう（てっきん）をコンクリートでくるんだてっきんコンクリートでできている', `
      ${bg(264, '#dcebee')}${cloud(40, 34, 0.8)}
      <path d="M216 222V56H316V222" fill="#cfdadd"/><path d="M216 56H320M216 96H320M218 56V222M250 56V222M284 56V222M316 56V222" stroke="#b3c1c5" stroke-width="5" fill="none"/>
      <path d="M0 212H320V264H0Z" fill="#cdb58c"/><path d="M0 212Q60 204 130 212T320 210V220H0Z" fill="#b99b76"/>
      ${shadow(X + 34, 232, 52, 7)}
      ${[118, 131, 144, 157].map(x => `<path d="M${x + 6} 34V108" stroke="#7f4a38" stroke-width="4" stroke-linecap="round"/>`).join('')}
      ${[52, 70, 88].map(y => `<path d="M${X + 4} ${y}H${X + 46}L${X + 60} ${y - 8}H${X + 18}Z" fill="none" stroke="#8a5040" stroke-width="2.600" stroke-linejoin="round"/>`).join('')}
      <path d="M${X} 112L${X + 16} 104H${X + 66}L${X + 50} 112Z" fill="#dcdcd4"/><path d="M${X + 50} 112L${X + 66} 104V224L${X + 50} 232Z" fill="#92979a"/><path d="M${X} 112H${X + 50}V232H${X}Z" fill="#b9bdbc"/><path d="M${X} 112H${X + 7}V232H${X}Z" fill="#cbcecb"/>
      ${[5, 18, 31, 44].map(x => bar(X + x, 36, 111)).join('')}
      <path d="M${X + 50} 140L${X + 66} 132H320V140Z" fill="#dcdcd4"/><path d="M${X + 50} 140H320V188H${X + 50}Z" fill="#b0b5b5"/><path d="M${X + 50} 182H320V188H${X + 50}Z" fill="#92979a"/>
      <path d="M194 148L206 145L222 148L240 145L258 147L276 145L294 149L291 160L296 170L290 179L270 176L250 180L230 177L212 180L196 177L199 166L192 158Z" fill="#6d6a66"/><path d="M194 148L206 145L222 148L240 145L258 147L276 145L294 149L293 153L276 149L258 151L240 149L222 152L206 149L197 152Z" fill="#4f4d4a"/>
      ${[208, 226, 244, 262, 280].map(x => `<path d="M${x} 152V174" stroke="#8a5040" stroke-width="2.600"/>`).join('')}${hbar(155, 197, 292)}${hbar(172, 198, 292)}
      <path d="M118 150l5 3M138 196l6 -3M126 214l3 3M182 164l4 2M306 160l4 -2" stroke="#8f9494" stroke-width="2" stroke-linecap="round"/>
      ${person(254, 238, 0.98, { top: '#5f9f7f', bottom: '#5a5f70' })}${helmet(254, 238, 0.98)}
      ${tag(241, 24, 'てっきん コンクリート', null, null, 13)}
      ${tag(48, 74, 'てつの ぼう', 112, 80)}${tag(52, 172, 'コンクリート', 124, 176)}
      ${T(160, 256, 'てつの ぼうを コンクリートで くるむ', 13)}`);
  }

  // ---------- タワークレーン ----------
  {
    const L = 21;
    add('building-construction', '320 270', 'たかいビルのこうじでは、おくじょうにおおきなタワークレーンがのっている', `
      ${bg(270, '#d3e6ec')}${cloud(286, 78, 0.75)}${cloud(30, 40, 0.7)}
      <path d="M0 238V188H18V174H34V238ZM150 238V196H176V182H204V238ZM210 238V206H236V190H262V200H290V178H320V238Z" fill="#b5cdd4"/>
      ${win(214, 210, 3, 3, 6, 5, 9, 9, '#d3e6ec')}${win(268, 206, 2, 3, 6, 5, 10, 10, '#d3e6ec')}${win(182, 188, 2, 4, 6, 5, 10, 10, '#d3e6ec')}
      <path d="M0 236H320V270H0Z" fill="#c4b594"/><path d="M0 236H320V240H0Z" fill="#a9997a"/>
      <path d="M130 138L148 130V230L130 238Z" fill="#4f7390"/><path d="M36 138H130V238H36Z" fill="#6a98bd"/>${win(42, 144, 6, 6, 11, 10, 14.5, 15.5, '#bfdcea')}${rep(6, i => `<path d="M133 ${145.5 + i * 15.5}l12 -5v9l-12 5z" fill="#7fa6c2"/>`)}
      <path d="M50 130V82M82 130V82M114 130V82M146 130V82M50 130L82 82M114 130L146 82M50 82H146M50 106H146" stroke="#a65a48" stroke-width="3.500" fill="none"/>
      <path d="M36 138V90M68 138V90M99 138V90M130 138V90" stroke="#c9634e" stroke-width="5"/><path d="M36 90H130M36 114H130M36 137H130" stroke="#d98472" stroke-width="5"/><path d="M36 90L50 82M130 90L146 82M130 114L146 106M130 138L146 130" stroke="#b5523f" stroke-width="4"/>
      <path d="M76 88V56M90 88V56M76 88L90 78L76 68L90 58" stroke="#d9a83a" stroke-width="3" fill="none"/><path d="M70 90H96V84H70Z" fill="#8a7a69"/>
      <path d="M52 48H100V56H52Z" fill="#c9962f"/><path d="M48 44H64V62H48Z" fill="#5d6c75"/><path d="M48 50H64M48 56H64" stroke="#7d8d96" stroke-width="1.500"/>
      <path d="M72 48L82 22L90 48" stroke="#d9a83a" stroke-width="3.500" fill="none" stroke-linejoin="round"/><path d="M82 22L56 45M82 22L${88 + 141} 11" stroke="#4a4f52" stroke-width="1.300"/>
      <g transform="translate(90 49) rotate(-15)">${rep(7, i => `<path d="M${i * L} -5H${(i + 1) * L}V5H${i * L}Z" fill="${i % 2 ? '#fffdf8' : '#e07a45'}"/>`)}<path d="M0 5${rep(14, i => `L${(i + 1) * 10.5} ${i % 2 ? 5 : -5}`)}" stroke="#8a4a30" stroke-width="1.200" fill="none" opacity=".55"/><path d="M0 4H147V5.500H0Z" fill="#8a4a30" opacity=".35"/></g>
      <rect x="86" y="42" width="17" height="17" rx="3" fill="#e5b844"/><rect x="93" y="45" width="8" height="8" rx="1.500" fill="#dff0f5"/>
      <path d="M231 13V88M231 88L212 104M231 88L250 104" stroke="#4a4f52" stroke-width="1.300" fill="none"/><path d="M227 82h8v7h-8z" fill="#c9634e"/><path d="M202 104H260V108H202ZM202 114H260V118H202ZM202 108H260V114H202Z" fill="#c9634e"/><path d="M202 108H260V114H202Z" fill="#a84f3d"/>
      <path d="M152 238V222H320V238Z" fill="#efe3cc"/><path d="M152 222H320V225H152Z" fill="#c9634e"/><path d="M184 225V238M216 225V238M248 225V238M280 225V238M312 225V238" stroke="#cdbd9e" stroke-width="1.500"/>
      ${person(180, 260, 0.75, { top: '#6a98bd' })}${helmet(180, 260, 0.75)}${tree(20, 254, 0.8)}${tree(292, 258, 0.9)}
      ${tag(224, 150, 'おくじょうの タワークレーン', 88, 71)}`);
  }

  // ---------- ビルのれきし ----------
  {
    const R = 66, cl = 'building-history-c';
    const ground = (c = '#b99b76') => `<path d="M0 48H88V56H0Z" fill="${c}"/>`;
    const old = (x, h, c, d) => `<path d="M${x} ${48 - h}h17v${h}h-17z" fill="${c}"/><path d="M${x + 14} ${48 - h}h3v${h}h-3z" fill="${d}"/>${win(x + 2.5, 48 - h + 4, 3, Math.floor((h - 4) / 6), 2.4, 3.4, 4, 6, '#f3e0bb')}`;
    const pics = [
      `${bg(56, '#e8cfae', 88)}<path d="M0 48V30H14V24H26V48ZM66 48V28H80V34H88V48Z" fill="#cfae88"/><path d="M58 10L66 6V48H58Z" fill="#8f4636"/><path d="M28 10H58V48H28Z" fill="#b8604c"/><path d="M26 8H59L67 4V7L59 11H26Z" fill="#d98472"/>${win(31, 13, 6, 9, 2.6, 2.4, 4.2, 3.7, '#f7e3bd')}<path d="M40 44h6v4h-6z" fill="#5a3a2c"/>${ground('#a98a63')}`,
      `${bg(56, '#cde2e8', 88)}${cloud(70, 14, 0.4)}<path d="M4 48V40L14 34L24 40V48ZM64 48V41L74 35L84 41V48Z" fill="#8a7a69"/><path d="M37 48L39.500 14H50.500L53 48Z" fill="#b8604c"/><path d="M47 14H50.500L53 48H48.500Z" fill="#94493a"/><path d="M38 20H52M37.500 25H52.500M37.200 30H52.800M36.800 35H53.200M36.500 40H53.500" stroke="#e8c9a0" stroke-width="1.200"/><path d="M40.500 8H49.500V14H40.500Z" fill="#d9b98c"/><path d="M39 8L45 2L51 8Z" fill="#5d6c75"/><path d="M42 23h2v0h-2zM41 16h2v2.500h-2zM46 16h2v2.500h-2zM41 26.500h2v2h-2zM46 26.500h2v2h-2zM41 36.500h2v2h-2zM46 36.500h2v2h-2z" fill="#fff3d0"/>${ground()}`,
      `${bg(56, '#f0dcc0', 88)}${old(8, 32, '#c9a27c', '#a98362')}${old(27, 32, '#b98a6a', '#966c50')}${old(46, 32, '#cfb089', '#ad8d68')}${old(65, 32, '#a98f78', '#87705c')}<path d="M0 14H88" stroke="#c9634e" stroke-width="2" stroke-dasharray="5 3"/>${ground()}`,
      `${bg(56, '#dcebee', 88)}${old(4, 32, '#c9a27c', '#a98362')}${old(67, 32, '#b98a6a', '#966c50')}<path d="M52 4L58 1V48H52Z" fill="#4f7390"/><path d="M32 4H52V48H32Z" fill="#6a98bd"/>${win(34.500, 7, 4, 8, 3, 3, 4.200, 5, '#cfe6ef')}<path d="M0 14H29M61 14H88" stroke="#c9634e" stroke-width="2" stroke-dasharray="5 3"/>${ground()}`,
      `${bg(56, '#cfe3ea', 88)}<path d="M0 48V38H12V34H24V48ZM62 48V36H74V40H88V48Z" fill="#a9c2ca"/><path d="M54 8L59 5V48H54Z" fill="#6d7a80"/><path d="M27 8H54V48H27Z" fill="#dfe0da"/><path d="M27 8H54V10.500H27Z" fill="#8f999c"/><path d="M27 13H54M27 16.500H54M27 20H54M27 23.500H54M27 27H54M27 30.500H54M27 34H54M27 37.500H54M27 41H54" stroke="#6f8792" stroke-width="1.700"/><path d="M31 10V48M35.500 10V48M40 10V48M44.500 10V48M49 10V48" stroke="#dfe0da" stroke-width="1"/>${ground()}<path d="M27 45H54V48H27Z" fill="#5d6c75"/>`,
      `${bg(56, '#bcd9e6', 88)}${cloud(18, 14, 0.4)}<path d="M0 48V34H10V28H22V48ZM60 48V30H70V24H80V36H88V48Z" fill="#8fb0bf"/><path d="M34 48C33 30 34 12 37 5Q43 0 50 4C53 12 54 30 53 48Z" fill="#7fb0c9"/><path d="M45 1.500Q48 2 50 4C53 12 54 30 53 48H46C47 30 47 12 45 1.500Z" fill="#5b8ca8"/><path d="M36 12H51.500M35 17H52.200M34.500 22H52.700M34 27H53M34 32H53.200M34 37H53.200M34 42H53" stroke="#cfe6ef" stroke-width="1"/><circle cx="26" cy="45" r="4" fill="#5f9f7f"/><circle cx="60" cy="45" r="4" fill="#5f9f7f"/>${ground('#a9b79a')}`,
    ];
    const tx = [['1885ねん', 'シカゴで てつの ほねぐみの', '10かいだての ビル'], ['1890ねん', 'あさくさに りょううんかく', '（やく52メートル）'], ['1919ねん', 'にっぽんで たかさ', '31メートルまでと きまる'], ['1963ねん', '31メートルの せいげんが', 'なくなりはじめる'], ['1968ねん', 'かすみがせきビル', '147メートル'], ['2023ねん', 'もりJPタワー', 'やく330メートル']];
    add('building-history', `320 ${R * 6}`, 'ビルのれきし。1885ねんシカゴ、1890ねんりょううんかく、1919ねん31メートルせいげん、1963ねんせいげんがなくなりはじめる、1968ねんかすみがせきビル、2023ねんもりJPタワー', `
      <clipPath id="${cl}"><rect width="88" height="56" rx="6"/></clipPath>${bg(R * 6, '#f5ead4')}
      ${[1, 3, 5].map(i => `<path d="M0 ${i * R}H320V${(i + 1) * R}H0Z" fill="#ecdcbd"/>`).join('')}
      <path d="M8 0H28V${R * 6}H8Z" fill="#a65a48"/><path d="M8 0H12V${R * 6}H8ZM24 0H28V${R * 6}H24Z" fill="#c9786a"/>
      ${pics.map((p, i) => `<g transform="translate(38 ${i * R + 5})" clip-path="url(#${cl})">${p}</g><circle cx="18" cy="${i * R + 33}" r="7" fill="${WHITE}"/><circle cx="18" cy="${i * R + 33}" r="4.500" fill="#e5b844"/>${T(134, i * R + 21, tx[i][0], 14, '#a8442f', 'start', 700)}${T(134, i * R + 38, tx[i][1], 12, '', 'start')}${T(134, i * R + 54, tx[i][2], 12, '', 'start')}`).join('')}`);
  }

  // ---------- 「ビル」の ことば ----------
  {
    const sign = (x, w, y, s, size, c) => `<path d="M${x + 12} ${y + 24}V${y + 36}M${x + w - 12} ${y + 24}V${y + 36}" stroke="#5d6c75" stroke-width="3"/><rect x="${x}" y="${y}" width="${w}" height="26" rx="3" fill="${c}"/><rect x="${x + 2.5}" y="${y + 2.5}" width="${w - 5}" height="21" rx="2" fill="#fff6dc"/>${T(x + w / 2, y + 13 + size * 0.36, s, size, INK, 'middle', 700)}`;
    add('building-words', '320 250', 'ビルはえいごのビルディングをみじかくしたことば。むかしはビルヂングとかいた', `
      ${bg(250, '#dcebee')}${cloud(34, 18, 0.6)}${cloud(292, 22, 0.6)}
      <path d="M0 206V150H30V120H60V206ZM200 206V130H250V206Z" fill="#c3d6db"/>
      <path d="M0 204H320V250H0Z" fill="#9aa0a0"/><path d="M0 204H320V218H0Z" fill="#d6c9ae"/><path d="M0 216H320V220H0Z" fill="#b8ab90"/><path d="M10 236H50M86 236H126M162 236H202M238 236H278" stroke="#e9e4d6" stroke-width="3"/>
      <path d="M10 100H102V206H10Z" fill="#b8604c"/><path d="M90 100H102V206H90Z" fill="#94493a"/><path d="M6 94H106V102H6Z" fill="#d9b98c"/><path d="M10 134H102V137H10ZM10 168H102V172H10Z" fill="#d9b98c"/>
      ${[0, 1].map(j => rep(4, i => `<path d="M${17 + i * 21} ${130 + j * 35}v-15q6.500 -8 13 0v15z" fill="#f3e0bb"/><path d="M${23.5 + i * 21} ${111 + j * 35}v19" stroke="#94493a" stroke-width="1.500"/>`)).join('')}
      <path d="M44 206V186Q56 172 68 186V206Z" fill="#5a3a2c"/><path d="M18 180h14v18h-14zM78 180h14v18h-14z" fill="#f3e0bb"/>
      <path d="M116 98H210V206H116Z" fill="#e6dcc6"/><path d="M198 98H210V206H198Z" fill="#c9bc9f"/><path d="M112 94H214V101H112Z" fill="#a89a80"/>
      <path d="M122 110H194V122H122ZM122 132H194V144H122ZM122 154H194V166H122Z" fill="#8dbbd3"/><path d="M140 110v56M158 110v56M176 110v56" stroke="#e6dcc6" stroke-width="3"/><path d="M144 178H172V206H144Z" fill="#4f6f8c"/><path d="M158 178V206" stroke="#dff0f5" stroke-width="2"/><path d="M138 173H178V178H138Z" fill="#a89a80"/>
      <path d="M240 98H310V206H240Z" fill="#6a98bd"/><path d="M298 98H310V206H298Z" fill="#4f7390"/><path d="M236 94H314V101H236Z" fill="#3f6480"/>
      ${win(246, 107, 4, 5, 9, 10, 12.5, 14, '#cfe6ef')}<path d="M262 182H286V206H262Z" fill="#2f4a5e"/><path d="M274 182V206" stroke="#cfe6ef" stroke-width="2"/>
      ${sign(14, 84, 60, 'ビルヂング', 13.5, '#8a5a3a')}${sign(116, 94, 60, 'ビルディング', 13.5, '#4a7d60')}${sign(244, 62, 60, 'ビル', 18, '#c9634e')}
      ${arrow(239, 73, 90, 16, '#e09d62', 8)}
      ${person(109, 215, 0.78, { top: '#e5b844', long: true, bottom: '#8f5f8c' })}${person(226, 215, 0.92, { top: '#5f9f7f' })}
      ${tag(56, 42, 'むかし')}${tag(158, 42, 'えいご')}${tag(246, 42, 'みじかく した')}`);
  }

  // ---------- こうくうしょうがいとう ----------
  add('building-aviation-obstruction-light', '320 270', 'たかさ60メートルいじょうのたてもののうえには、ひこうきにしらせるあかいひかりがある', `
    <linearGradient id="building-aviation-g" x2="0" y2="1"><stop stop-color="#26344f"/><stop offset="1" stop-color="#5a6486"/></linearGradient><rect width="320" height="270" fill="url(#building-aviation-g)"/>
    ${[[20, 30], [60, 60], [46, 104], [100, 24], [214, 26], [300, 20], [232, 118], [296, 128], [18, 84], [270, 100]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1.1 : 1.6}" fill="#fff3d0" opacity=".85"/>`).join('')}
    <path d="M0 240V196H26V184H54V206H84V178H112V240ZM216 240V186H240V200H268V174H296V194H320V240Z" fill="#3b4866"/>${win(8, 202, 9, 3, 4, 5, 11, 11, '#8a8568')}${win(224, 204, 8, 3, 4, 5, 12, 11, '#b39f62')}
    <path d="M0 238H320V270H0Z" fill="#2f3646"/><path d="M0 238H320V242H0Z" fill="#59617a"/>
    <path d="M206 74L224 66V232L206 240Z" fill="#33425f"/><path d="M128 74H206V240H128Z" fill="#4f6388"/><path d="M128 74L146 66H224L206 74Z" fill="#6e80a3"/>
    ${win(135, 82, 5, 11, 9, 9, 13.5, 14, '#33425f')}${[[0, 0], [2, 0], [3, 1], [1, 2], [4, 2], [0, 4], [2, 4], [3, 5], [1, 6], [4, 7], [0, 8], [2, 8], [3, 10], [1, 10]].map(([a, b]) => `<path d="M${135 + a * 13.5} ${82 + b * 14}h9v9h-9z" fill="#f0cf73"/>`).join('')}
    <circle cx="176" cy="50" r="34" fill="#e0573f" opacity=".16"/><circle cx="176" cy="50" r="20" fill="#e0573f" opacity=".3"/>
    <path d="M173 70V56H179V70Z" fill="#a9b3c6"/><path d="M168 71H184V67H168Z" fill="#8792aa"/><circle cx="176" cy="50" r="8" fill="#e5533c"/><circle cx="174" cy="47.500" r="3.400" fill="#ffc4b3"/>
    <path d="M160 40L153 35M192 40L199 35M176 32V24" stroke="#ff8f78" stroke-width="3" stroke-linecap="round"/>
    <path d="M112 76V238" stroke="#fff3d0" stroke-width="1.800" stroke-dasharray="5 4"/><path d="M105 74H119M105 239H119" stroke="#fff3d0" stroke-width="2"/>
    <g transform="translate(268 48) rotate(4)"><path d="M22 -4L34 -20H40L37 -1Z" fill="#6a98bd"/><path d="M-36 2C-34 -5 -26 -8 -18 -8H24L38 -3C36 4 30 7 20 7H-26C-32 7 -36 6 -36 2Z" fill="#eef1f2"/><path d="M-36 2C-32 5 0 6 37 0C35 5 30 7 20 7H-26C-32 7 -36 6 -36 2Z" fill="#b9c4cc"/><path d="M-31 -4L-25 -7H-22V-2H-32Z" fill="#33425f"/><path d="M-14 -3.500H18" stroke="#f0cf73" stroke-width="3" stroke-dasharray="3 3.500"/><path d="M-6 2H10L26 16H18Z" fill="#8fa2b0"/><circle cx="24" cy="16" r="2.200" fill="#ff8f78"/></g>
    ${tree(30, 258, 0.8, '#3f6f63')}${tree(290, 258, 0.9, '#3f6f63')}${person(252, 264, 0.8, { top: '#c9634e' })}
    ${tag(56, 146, '60メートル')}${tag(56, 169, 'いじょう')}${tag(264, 92, 'ひこうき', 264, 55)}`);

  // ---------- ていそ ----------
  add('building-cornerstone-box', '320 250', 'ていそのいしのうらに、しんぶんやおかねをいれたはこがうめてある', `
    ${bg(250, '#d8c9ab')}
    ${rep(5, j => rep(5, i => { const x = (j % 2 ? -38 : 0) + i * 76, y = 4 + j * 44; return x > 262 ? '' : `<path d="M${x + 2} ${y}h72v40h-72z" fill="${['#e6dabf', '#dfd1b2', '#eae0c8'][(i + j) % 3]}"/><path d="M${x + 2} ${y + 36}h72v4h-72z" fill="#cdbd9a"/>`; }))}
    <path d="M262 0H320V222H262Z" fill="#6f7f88"/><path d="M270 8H320V222H270Z" fill="#a9ccd8"/><path d="M276 222V120L312 60V222Z" fill="#c3dfe7"/><path d="M262 0H267V222H262Z" fill="#8d9ca4"/><rect x="278" y="120" width="5" height="44" rx="2.500" fill="#4a4f52"/>
    <path d="M0 220H320V250H0Z" fill="#b0a48c"/><path d="M0 220H320V225H0Z" fill="#94886f"/><path d="M60 225L46 250M150 225L146 250M240 225L250 250" stroke="#998d76" stroke-width="1.500"/>
    <path d="M96 78L118 70L142 76L170 69L196 75L222 70L240 84L236 108L243 134L235 160L240 180L214 190L186 184L158 191L128 185L100 190Z" fill="#a8987a"/><path d="M96 84L120 77L142 83L170 76L196 82L218 78L232 89L229 108L236 134L228 160L232 175L212 183L186 177L158 184L128 178L100 183Z" fill="#5c5347"/>
    <path d="M110 98L122 88H222V160L210 170Z" fill="#8a5f3a"/><path d="M110 98H210V170H110Z" fill="#c98f55"/><path d="M116 104H204V164H116Z" fill="#7a5230"/><path d="M116 104H204V110H116Z" fill="#5f3f24"/><path d="M110 98L122 88H222L210 98Z" fill="#e0b07a"/>
    <path d="M140 120L172 114L178 158L146 162Z" fill="#cfc6b0"/><path d="M136 118H168V162H136Z" fill="#fbf6e8"/><path d="M142 123H162V128H142Z" fill="#5a5f70"/><path d="M142 132H150M142 136H150M142 140H150M142 146H162M142 150H162M142 154H158" stroke="#8a8f92" stroke-width="1.600"/><path d="M153 131h9v10h-9z" fill="#a9b7bd"/>
    ${[0, 1, 2, 3].map(i => `<ellipse cx="189" cy="${159 - i * 4.5}" rx="10" ry="3.800" fill="${i % 2 ? '#d9a83a' : '#c9962f'}"/>`).join('')}<ellipse cx="189" cy="144" rx="10" ry="3.800" fill="#f0cf73"/><circle cx="188" cy="128" r="8" fill="#c5ccce"/><circle cx="188" cy="128" r="5.500" fill="#dfe4e5"/>
    <path d="M31 87H131V177H31Z" fill="#2a2924" opacity=".18"/><path d="M26 82H126V172H26Z" fill="#7d858a"/><path d="M26 82H126L120 88H32V166L26 172Z" fill="#a5adb1"/><path d="M32 88H120V166H32Z" fill="#8f979b"/>
    <text class="tx" x="76" y="140" text-anchor="middle" style="font-size:35px;font-weight:700;letter-spacing:2px;fill:#3f4548">定礎</text>
    ${rep(5, i => `<circle cx="${8 + i * 22}" cy="${218 - (i % 2) * 3}" r="13" fill="${i % 2 ? '#5f9f7f' : '#4f8a6b'}"/>`)}<path d="M0 222H112V232H0Z" fill="#a9836a"/>
    ${tag(76, 50, 'ていその いし', 76, 86)}${tag(196, 42, 'うらの はこ', 184, 93)}${tag(158, 208, 'しんぶん', 154, 158)}${tag(228, 208, 'おかね', 192, 156)}`);

  // ---------- へんあつき ----------
  {
    const V = [-60, 200], P = [[78, 34], [115, 34], [152, 34]];
    const k = (p, t) => `${(V[0] + (p[0] - V[0]) * t).toFixed(1)} ${(V[1] + (p[1] - V[1]) * t).toFixed(1)}`;
    const ins = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-2 0V-3H-6V-6H-3V-8H-5V-11H5V-8H3V-6H6V-3H2V0Z" fill="${WHITE}"/><path transform="translate(${x} ${y}) scale(${s})" d="M0 0V-3H6V-6H3V-8H5V-11H2V0Z" fill="#cdd6d9"/>`;
    add('utility-pole-transformer', '320 290', 'でんちゅうのうえのはいいろのバケツはへんあつき。6600ボルトのでんきを、いえでつかう100ボルトや200ボルトにさげる', `
      ${bg(290, '#dcebee')}${cloud(40, 38, 0.8)}
      <path d="M0 222Q60 206 130 216T320 212V260H0Z" fill="#b5cfb0"/><path d="M0 238H320V290H0Z" fill="#c4b594"/><path d="M0 266H320V290H0Z" fill="#8f9596"/><path d="M0 262H320V267H0Z" fill="#e4dac2"/>
      <path d="M26 122H29L30.500 236H25Z" fill="#a9b3b6"/><path d="M6 126H50V129H6Z" fill="#93a0a5"/>
      <path d="${P.map(p => `M${k(p, 0.5)}L${k(p, 1)}L${k(p, 1.4)}`).join('')}" stroke="#4a4f52" stroke-width="1.700" fill="none"/>
      ${house(262, 262, 1.15)}<path d="M206 262V244H226V262ZM296 262V246H320V262Z" fill="#7fb58f"/>
      <path d="M109 20H121L125 268H105Z" fill="#b9bdbc"/><path d="M117 20H121L125 268H118Z" fill="#92979a"/><path d="M109 20H112L109 268H105Z" fill="#d0d4d2"/>
      <path d="M68 44H162V51H68Z" fill="#8d9ca4"/><path d="M68 49H162V51H68Z" fill="#6f7f88"/><path d="M96 51L115 72L134 51" stroke="#8d9ca4" stroke-width="3" fill="none"/>${P.map(p => ins(p[0], 45)).join('')}
      <path d="M152 45Q160 62 148 76V88" stroke="#c9634e" stroke-width="2.600" fill="none"/>${ins(148, 95, 0.9)}${ins(162, 95, 0.9)}
      <path d="M120 108H136V114H120ZM120 142H136V148H120Z" fill="#6f7f88"/>
      <path d="M132 98V152Q132 160 154 160T176 152V98Z" fill="#9aa5a9"/><path d="M164 98H176V152Q174 158 164 159.500Z" fill="#7d898e"/><path d="M137 98H142V157.500L137 156Z" fill="#c5ccce"/><path d="M130 95Q130 90 154 90T178 95V101Q178 106 154 106T130 101Z" fill="#b3bdc0"/><ellipse cx="154" cy="95" rx="24" ry="5" fill="#cfd6d8"/><path d="M132 124Q154 132 176 124M132 140Q154 148 176 140" stroke="#7d898e" stroke-width="2" fill="none"/>${ins(148, 96, 0.9)}${ins(162, 96, 0.9)}
      <path d="M168 157Q170 176 126 180" stroke="#e5b844" stroke-width="2.600" fill="none"/><path d="M118 172H128V190H118Z" fill="#6f7f88"/><circle cx="127" cy="180" r="4" fill="${WHITE}"/>
      <path d="M127 180Q185 212 241 216" stroke="#e5b844" stroke-width="2.600" fill="none"/><circle cx="241" cy="216" r="3" fill="${WHITE}"/>
      ${arrow(244, 87, 180, 17, '#e09d62', 8)}${arrow(244, 160, 180, 12, '#e09d62', 8)}
      ${tag(244, 48, '6600ボルト', 154, 64, 13)}${tag(244, 104, 'へんあつき', 168, 118, 13)}${tag(244, 127, 'はいいろの バケツ')}${tag(240, 177, '100・200ボルト', 185, 205, 12)}
      ${person(60, 264, 0.95, { top: '#c9634e' })}`);
  }

  // ---------- コンクリートの でんちゅう ----------
  add('utility-pole-concrete', '320 300', 'コンクリートのでんちゅうは、なかがからっぽのパイプ。うえほどほそく、ねもとはつちにうまっている', `
    ${bg(300, '#dcebee')}${cloud(268, 82, 0.8)}${cloud(38, 70, 0.7)}
    <path d="M0 206Q70 190 150 202T320 196V240H0Z" fill="#b5cfb0"/>
    ${house(236, 230, 1.05, '#6a98bd')}${house(24, 230, 0.95, '#b0835a', '#efe3cc')}
    <path d="M0 230H320V300H0Z" fill="#b08c62"/><path d="M0 230H320V238H0Z" fill="#8f9596"/><path d="M0 238H320V243H0Z" fill="#8a6a48"/>
    ${[[30, 262], [60, 284], [162, 288], [196, 284], [290, 284], [306, 256], [20, 290], [72, 256]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${5 + i % 3}" ry="${3 + i % 2}" fill="${i % 2 ? '#c9a57a' : '#957349'}"/>`).join('')}
    <path d="M0 40Q50 50 104 34Q210 52 320 32M0 54Q50 64 104 48Q210 66 320 46" stroke="#4a4f52" stroke-width="1.500" fill="none"/>
    <path d="M102 14H118L125 276H95Z" fill="#b9bdbc"/><path d="M112 14H118L125 276H114Z" fill="#92979a"/><path d="M102 14H105.500L101 276H95Z" fill="#d0d4d2"/><path d="M101 11H119V16H101Z" fill="#8a9092"/>
    <path d="M88 32H132V36H88ZM88 46H132V50H88Z" fill="#6f7f88"/>${[92, 128].map(x => `<path d="M${x - 4} 32h8v-4h-2v-3h-4v3h-2zM${x - 4} 46h8v-4h-2v-3h-4v3h-2z" fill="${WHITE}"/>`).join('')}
    <path d="M99.700 104L104 98L109 103L114 97L120.300 102L122.200 178L117 184L111 178L105 185L97.600 180Z" fill="#dfe1dc"/>
    <path d="M103.500 107L109 109L117 105L118.500 175L111 173L101.500 177Z" fill="#4a4d4f"/><path d="M103.500 107L109 109L108 173.800L101.500 177Z" fill="#6b7073"/>
    ${person(168, 232, 0.95, { top: '#e5b844', long: true, bottom: '#c9634e' })}${tree(290, 232, 0.8)}
    ${tag(218, 22, 'うえは ほそい', 117, 24, 13)}${tag(232, 134, 'なかは からっぽ', 112, 140, 13)}${tag(228, 264, 'ねもとは つちの なか', 120, 262, 13)}`);

  // ---------- でんちゅうの れきし ----------
  {
    const R = 42, cl = 'utility-pole-history-c', W = '#4a4f52';
    const gr = (c = '#a9c79a', y = 30) => `<path d="M0 ${y}H74V38H0Z" fill="${c}"/>`;
    const wood = (x, a = 6, b = 31) => `<path d="M${x - 1.2} ${a}h2.400l.6 ${b - a}h-3.600z" fill="#8a6449"/>`;
    const wp = (x, a = 6, b = 31) => wood(x, a, b) + `<path d="M${x - 6} ${a + 3}h12v1.800h-12z" fill="#6f4f39"/><path d="M${x - 5} ${a}h2v3h-2zM${x + 3} ${a}h2v3h-2z" fill="${WHITE}"/>`;
    const wire = (d) => `<path d="${d}" stroke="${W}" stroke-width="1" fill="none"/>`;
    const tower = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 0L-5 -14H5L6 0Z" fill="#d9c4a2"/><path d="M1 -14H5L6 0H2Z" fill="#b99b76"/><path d="M-6 -14L0 -18L6 -14Z" fill="#c9634e"/><path d="M0 -16V-28" stroke="#5a4334" stroke-width="1.800"/><path d="M-9 -24L9 -30" stroke="#5a4334" stroke-width="2.200"/><path d="M-9 -24V-30M9 -30L13 -25" stroke="#5a4334" stroke-width="2"/></g>`;
    const pics = [
      `${bg(38, '#dcebee', 74)}<path d="M0 32Q18 20 40 30T74 24V38H0Z" fill="#a9c79a"/>${tower(22, 32, 0.95)}${tower(60, 27, 0.5)}`,
      `${bg(38, '#e3ecd9', 74)}${gr('#a98a63', 25)}<path d="M0 24H74V27H0Z" fill="#8fb583"/>${wp(18, 4, 27)}${wp(54, 4, 27)}${wire('M0 6Q8 7 14 4Q36 12 50 4Q64 9 74 6')}<path d="M6 33H50" stroke="#7d8d96" stroke-width="3"/><path d="M58 29.500l7 6.500M65 29.500l-7 6.500" stroke="#c9634e" stroke-width="2.600" stroke-linecap="round"/>`,
      `${bg(38, '#cde2e8', 74)}<path d="M0 22H74V38H0Z" fill="#6a98bd"/><path d="M4 21H28L25 26H8Z" fill="#3a3833"/><path d="M10 21V8M19 21V8" stroke="#5a4334" stroke-width="1.200"/><path d="M6 10H14V17H6ZM16 10H23V17H16Z" fill="${WHITE}"/><path d="M34 38Q46 26 74 27V38Z" fill="#d8bd97"/><path d="M56 30V21L65 15L74 21V30Z" fill="#b99b76"/><path d="M53 22L65 13L74 19V22Z" fill="#6f6052"/>${wood(47, 13, 33)}${wood(39, 16, 36)}${wire('M39 16L47 13L58 20')}`,
      `${bg(38, '#efdfc6', 74)}${gr('#c4a57c')}<path d="M4 32V16H34V32Z" fill="${WHITE}"/><path d="M1 17L8 9H30L37 17Z" fill="#5d6c75"/><circle cx="19" cy="24" r="6.500" fill="#d9a83a"/><circle cx="19" cy="24" r="5" fill="#fff6dc"/><path d="M19 24L22 21" stroke="#c9634e" stroke-width="1.400"/>${wp(47, 5, 32)}${wp(66, 5, 32)}${wire('M36 14L42 5Q53 11 61 5Q68 9 74 7')}`,
      `${bg(38, '#d6dde6', 74)}${gr('#b9a888')}<path d="M4 32V19H24V32Z" fill="#b8604c"/><path d="M8 19V5H13V19Z" fill="#94493a"/><path d="M8 24h4v4h-4zM16 24h4v4h-4z" fill="#f0cf73"/><path d="M13 6Q17 1 23 4" stroke="#a9b3b6" stroke-width="3" stroke-linecap="round" fill="none"/>${wp(40, 5, 32)}${wire('M24 18Q30 14 35 5M45 5Q56 13 74 6M57 9.500V15')}<circle cx="57" cy="19" r="9" fill="#f0cf73" opacity=".5"/><circle cx="57" cy="19" r="4.500" fill="#f0cf73"/><path d="M55 13h4v3h-4z" fill="#5d6c75"/>`,
      `${bg(38, '#f0dcc0', 74)}${gr('#c4a57c')}<path d="M0 30V17H14V30ZM56 30V14H74V30Z" fill="#cfae88"/><path d="M32 0H41L42 33H31Z" fill="#8a6449"/><path d="M38 0H41L42 33H39Z" fill="#6f4f39"/><path d="M29 8H44V26H29Z" fill="#c9634e"/><path d="M31 10H42V24H31Z" fill="#fff6dc"/><circle cx="36.500" cy="14.500" r="2.600" fill="#c9634e"/><path d="M33 19.500H40M33 22H40" stroke="#5a5f70" stroke-width="1.300"/>`,
      `${bg(38, '#dfe3df', 74)}${gr('#a9a08c', 31)}<path d="M12 12H58V27H12Z" fill="#7d99a6"/><path d="M12 12H58V16H12Z" fill="#a5bcc6"/><path d="M20 12h3v15h-3zM33 12h3v15h-3zM46 12h3v15h-3z" fill="#4f5d65"/><ellipse cx="58" cy="19.500" rx="5" ry="7.500" fill="#b9bdbc"/><ellipse cx="58" cy="19.500" rx="2.600" ry="4" fill="#4a4d4f"/><path d="M16 31a4 4 0 0 1 8 0zM44 31a4 4 0 0 1 8 0z" fill="#4a4f52"/><path d="M26 8Q36 2 45 6" stroke="#e07a45" stroke-width="2.400" fill="none"/><path d="M44 2L50 8L43 10Z" fill="#e07a45"/>`,
      `${bg(38, '#cfe3ea', 74)}<path d="M0 28Q14 12 30 20T74 22V34H0Z" fill="#8fb583"/>${gr('#c4b594')}<path d="M34 3H40L44 34H30Z" fill="#c9cbc6"/><path d="M38 3H40L44 34H38.500Z" fill="#969b9b"/><path d="M28 8H46V10H28Z" fill="#6f7f88"/>${wire('M0 11Q16 13 29 8M45 8Q60 13 74 9')}<path d="M54 31V22L61 17L68 22V31Z" fill="#efe3cc"/><path d="M51 23L61 15L71 23Z" fill="#c9634e"/>`,
      `${bg(38, '#dcebee', 74)}${gr('#c4b594')}${wp(16, 4, 33)}<path d="M57 3H61L62.500 33H55.500Z" fill="#b9bdbc"/><path d="M59.500 3H61L62.500 33H59.500Z" fill="#92979a"/><path d="M51 7H67V9H51Z" fill="#6f7f88"/><path d="M52 4h2v3h-2zM64 4h2v3h-2z" fill="${WHITE}"/>${arrow(46, 19, 90, 14, '#e09d62', 6)}`,
      `${bg(38, '#dcebee', 74)}<path d="M4 22V8H20V22ZM54 22V5H70V22Z" fill="#a9c2ca"/><path d="M0 22H74V38H0Z" fill="#b08c62"/><path d="M0 20H74V24H0Z" fill="#8f9596"/><path d="M0 28H74V35H0Z" fill="#6f7f88"/><path d="M0 30H74M0 33H74" stroke="#e5b844" stroke-width="1.300"/>${tree(31, 20, 0.42)}${tree(44, 20, 0.42)}`,
    ];
    const tx = [['1794', 'フランスの シャップ', 'とうと うでぎで あいずを おくる'], ['1844', 'アメリカの でんしん', 'うめるのに しっぱいして はしらに'], ['1854', 'ペリーが', 'よこはまで じっけん'], ['1869', 'とうきょう・よこはまで', 'でんしん'], ['1887', 'でんきを くばる', 'はしらが たつ'], ['1890', 'でんちゅうに', 'こうこく'], ['1910', 'オーストラリアの ヒューム', 'かたを まわして つくる ほうほう'], ['1923', 'はこだての コンクリートの', 'はしら（いまも のこる）'], ['1952', 'きの はしらから', 'コンクリートへ'], ['1986', 'せんを つちに', 'うめる けいかく']];
    add('utility-pole-history', '320 420', 'でんちゅうのれきし。1794ねんシャップのうでぎつうしん、1844ねんアメリカででんしんのせんをうめるのにしっぱいしてはしらに、1854ねんペリーのじっけん、1869ねんとうきょうとよこはまのでんしん、1887ねんでんきをくばるはしら、1890ねんでんちゅうのこうこく、1910ねんヒュームのえんしんりょく、1923ねんはこだてのコンクリートちゅう、1952ねんきからコンクリートへ、1986ねんせんをうめるけいかく', `
      <clipPath id="${cl}"><rect width="74" height="38" rx="5"/></clipPath>${bg(420, '#f5ead4')}
      <path d="${rep(5, i => `M0 ${(i * 2 + 1) * R}H320v${R}H0z`)}" fill="#ecdcbd"/>
      <path d="M9 0H19L22 420H6Z" fill="#b9bdbc"/><path d="M15 0H19L22 420H15Z" fill="#92979a"/>
      ${pics.map((p, i) => `<g transform="translate(30 ${i * R + 2})" clip-path="url(#${cl})">${p}</g><circle cx="14" cy="${i * R + 21}" r="6.500" fill="${WHITE}"/><circle cx="14" cy="${i * R + 21}" r="4" fill="#e5b844"/>${T(111, i * R + 17.500, tx[i][0], 14, '#a8442f', 'start', 700)}${T(149, i * R + 17.500, tx[i][1], 12, '', 'start')}${T(111, i * R + 34, tx[i][2], 12, '', 'start')}`).join('')}`);
  }

  // ふきだし。(x, y) が左上、(tx, ty) がしっぽの先
  const bubble = (x, y, w, h, tx, ty) => { const m = Math.max(x + 16, Math.min(x + w - 16, tx)); return `<path d="M${m - 7} ${y + h - 3}L${tx} ${ty}L${m + 7} ${y + h - 3}Z" fill="${WHITE}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${WHITE}"/>`; };

  // ---------- でんちゅうの ことば ----------
  {
    const ins = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-2 4V-2H-8Q-9 -6 -4 -7H-7Q-8 -11 -3 -12H-6Q-6 -17 0 -18Q6 -17 6 -12H3Q8 -11 7 -7H4Q9 -6 8 -2H2V4Z" fill="${WHITE}"/><path d="M1 4V-2H4Q6 -5 2 -7Q5 -9 1 -12Q4 -15 0 -18Q6 -17 6 -12H3Q8 -11 7 -7H4Q9 -6 8 -2H2V4Z" fill="#c3ced2"/></g>`;
    const up = (f, c, k) => `<path d="M${-6 * f} -21.500L${-8.6 * f} -13.500M${6 * f} -21.500L${14 * f} -27" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/><circle cx="${-8.9 * f}" cy="-12.200" r="1.800" fill="${k}"/><circle cx="${15 * f}" cy="-27.700" r="1.900" fill="${k}"/>`;
    add('utility-pole-words', '320 264', 'おなじはしらを「でんちゅう」とも「でんしんばしら」ともよぶ。でんせんをささえるしろいがいしは「さまたげる」といういみのじ', `
      ${bg(264, '#cfe3ea')}${cloud(40, 74, 0.8)}
      <path d="M0 226V190H20V178H56V226ZM264 226V184H290V194H320V226Z" fill="#b5cdd4"/>
      ${tree(26, 226, 1.1)}${tree(300, 226, 1)}
      <path d="M0 224H320V264H0Z" fill="#c4b594"/><path d="M0 224H320V229H0Z" fill="#a9997a"/>
      <path d="M154 24H166L171 238H149Z" fill="#b9bdbc"/><path d="M161 24H166L171 238H161Z" fill="#92979a"/><path d="M154 24H157L154 238H149Z" fill="#d0d4d2"/>
      <path d="M108 52H212V60H108Z" fill="#8d9ca4"/><path d="M108 57H212V60H108Z" fill="#6f7f88"/><path d="M130 60L160 84L190 60" stroke="#8d9ca4" stroke-width="3.500" fill="none"/>
      <path d="M0 26Q60 34 118 23Q139 26 160 23Q181 26 202 23Q260 34 320 26" stroke="#4a4f52" stroke-width="2" fill="none"/>
      ${ins(118, 48, 1.35)}${ins(160, 48, 1.35)}${ins(202, 48, 1.35)}
      ${bubble(14, 112, 104, 34, 74, 160)}${T(66, 134, 'でんちゅう', 14, '', 'middle', 700)}${bubble(194, 112, 118, 34, 246, 160)}${T(253, 134, 'でんしんばしら', 14, '', 'middle', 700)}
      ${person(76, 240, 1.8, { top: '#e5b844', bottom: '#4f6f8c', arm: up(1, '#e5b844', '#f3cfae') })}${person(244, 240, 1.8, { top: '#c9634e', bottom: '#5a5f70', long: true, hair: '#6b4a35', arm: up(-1, '#c9634e', '#f3cfae') })}
      ${tag(248, 78, 'がいし＝さまたげる', 206, 40, 11.5)}
      ${T(160, 257, 'おなじ はしらに よびかたが ふたつ', 13)}`);
  }

  // ---------- でんちゅうの ばんごう ----------
  add('utility-pole-number', '320 270', 'でんちゅうのばんごうふだで、いまいるばしょをつたえられる', `
    ${bg(270, '#dcebee')}${cloud(34, 40, 0.8)}
    <path d="M0 0H36" stroke="none"/><path d="M0 24Q50 34 105 22M0 36Q50 46 105 34M113 22Q210 40 320 16M113 34Q210 52 320 28" stroke="#4a4f52" stroke-width="1.500" fill="none"/>
    ${house(38, 212, 1.5, '#6a98bd', '#efe3cc')}${house(270, 212, 1.7, '#c9634e')}
    <path d="M0 184H320V218H0Z" fill="#cdbfa5"/><path d="M0 184H320V190H0Z" fill="#e4d8c0"/><path d="M0 201H320M40 190V201M100 190V201M160 190V201M220 190V201M280 190V201M70 201V218M130 201V218M190 201V218M250 201V218" stroke="#b5a688" stroke-width="1.500"/>
    <path d="M0 216H320V270H0Z" fill="#d3c8b2"/><path d="M0 252H320V270H0Z" fill="#8f9596"/><path d="M0 249H320V254H0Z" fill="#efe9da"/>
    ${shadow(112, 242, 30, 4)}
    <path d="M96 0H122L127 242H91Z" fill="#b9bdbc"/><path d="M111 0H122L127 242H112Z" fill="#92979a"/><path d="M96 0H102L98 242H91Z" fill="#d0d4d2"/>
    <path d="M86 18H132V23H86ZM86 30H132V35H86Z" fill="#6f7f88"/>
    <path d="M89 58H129V108H89Z" fill="#2f6f8f"/><path d="M91.500 60.500H126.500V105.500H91.500Z" fill="${WHITE}"/><path d="M91.500 60.500H126.500V67H91.500Z" fill="#6a98bd"/>${T(109, 83, 'ABC', 14, INK, 'middle', 700)}${T(109, 100, '12', 15, INK, 'middle', 700)}
    ${person(186, 244, 1.95, { top: '#5f9f7f', bottom: '#4f6f8c', arm: '<path d="M-6 -21.500L-13 -27M6 -21.500L12.500 -20.500L11.500 -26" stroke="#5f9f7f" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="-14.200" cy="-28" r="1.900" fill="#f3cfae"/>' })}<path d="M204 176L211 178L207 195L200 193Z" fill="#3a3f42"/><circle cx="209" cy="190" r="4" fill="#f3cfae"/>
    ${person(244, 246, 1.35, { top: '#e5b844', bottom: '#c9634e', long: true, hair: '#6b4a35' })}
    ${bubble(180, 84, 124, 60, 214, 162)}<path d="M206 98C196 98 194 109 199 116L206 126L213 116C218 109 216 98 206 98Z" fill="#c9634e"/><circle cx="206" cy="108" r="4" fill="${WHITE}"/>${T(258, 110, '110ばん', 17, '#a8442f', 'middle', 700)}${T(258, 131, 'いまの ばしょ', 12)}
    ${tag(214, 58, 'ばんごうの ふだ', 127, 63, 13)}`);

  // ---------- でんせんの たま ----------
  {
    const OR = '#e07a45', tw = (x, y, s) => { const w = i => 3 + i * 1.7, h = 16; return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke-linejoin="round" stroke-width="2.600">${rep(7, i => `<path d="M${-w(i)} ${i * h}L${-w(i + 1)} ${(i + 1) * h}L${w(i)} ${i * h}H${-w(i)}L${w(i + 1)} ${(i + 1) * h}L${w(i)} ${i * h}" stroke="${i % 2 ? WHITE : OR}"/>`)}<path d="M-22 17H22M-26 33H26" stroke="${WHITE}" stroke-width="3.500"/><path d="M-22 17v4M22 17v4M-26 33v4M26 33v4" stroke="#6f7f88" stroke-width="2"/></g>`; };
    const q = t => [46 * (1 - t) ** 2 + 2 * 161 * t * (1 - t) + 276 * t * t, 40 * (1 - t) ** 2 + 2 * 150 * t * (1 - t) + 36 * t * t].map(n => +n.toFixed(1));
    const ts = [0.17, 0.335, 0.5, 0.665, 0.83];
    add('powerline-marker-balls', '320 262', 'たにをわたるでんせんに、ヘリコプターからめだつあかやしろのたまがついている', `
      ${bg(262, '#bfdde8')}${cloud(248, 26, 0.6)}
      <path d="M0 150Q60 96 118 140Q170 176 214 136Q262 94 320 142V262H0Z" fill="#a9c9b8"/>
      <path d="M118 262Q134 226 152 206Q168 190 160 172H172Q186 190 180 208Q176 232 214 262Z" fill="#6a98bd"/><path d="M140 250q8 -5 16 0t16 0M152 226q6 -4 12 0t12 0" stroke="#cfe6ef" stroke-width="2.200" fill="none" stroke-linecap="round"/>
      <path d="M0 146Q30 136 64 148Q110 168 146 208Q134 236 124 262H0Z" fill="#6fa57f"/><path d="M0 178Q50 172 92 206Q112 226 118 262H0Z" fill="#5a9070"/>
      <path d="M320 138Q290 130 258 144Q208 168 180 206Q192 236 210 262H320Z" fill="#7fb58f"/><path d="M320 176Q276 170 236 208Q216 232 212 262H320Z" fill="#5f9f7f"/>
      ${[[20, 214, 0.8], [52, 226, 0.9], [84, 246, 0.8], [24, 252, 0.9], [262, 222, 0.8], [292, 212, 0.9], [240, 250, 0.8], [296, 254, 1]].map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-1.500 0V-5H-11L-5 -14H-8L0 -28L8 -14H5L11 -5H1.500V0Z" fill="#3f7a5c"/>`).join('')}
      <path d="M0 34L46 40M276 36L320 30M0 58L24 61Q132 196 254 57L320 52M0 78L20 81M72 77Q162 184 250 73M302 73L320 71" stroke="#5a6468" stroke-width="1.200" fill="none"/><path d="M46 40Q161 150 276 36" stroke="#4a4f52" stroke-width="1.800" fill="none"/>
      ${tw(46, 40, 0.96)}${tw(276, 36, 0.96)}
      ${ts.map((t, i) => { const [x, y] = q(t); return `<circle cx="${x}" cy="${y}" r="8.500" fill="${i % 2 ? '#fffdf8' : '#d9533c'}"/><path d="M${x + 4} ${y - 7.5}A8.500 8.500 0 1 1 ${x - 7} ${y + 4.8}Q${x + 5} ${y + 5} ${x + 4} ${y - 7.5}Z" fill="${i % 2 ? '#e6ebea' : '#b03f2c'}"/><circle cx="${x - 3}" cy="${y - 3}" r="2" fill="#fff" opacity=".6"/>`; }).join('')}
      <g transform="translate(150 40)"><path d="M22 -6L58 -9L64 -18H69L66 -4L24 5Z" fill="#c9962f"/><path d="M-24 4C-24 -8 -12 -14 4 -14H14Q26 -12 26 0Q26 12 10 12H-12Q-24 12 -24 4Z" fill="#e5b844"/><path d="M-24 4Q-2 8 26 2Q25 12 10 12H-12Q-24 12 -24 4Z" fill="#c9962f"/><path d="M-22 1C-21 -7 -13 -11 -4 -11.500V2Z" fill="#cfe6ef"/><path d="M2 -9H12V1H2Z" fill="#cfe6ef"/><path d="M0 -14V-20H6V-14Z" fill="#5d6c75"/><path d="M-42 -21Q3 -24 48 -21" stroke="#4a4f52" stroke-width="2.600" stroke-linecap="round"/><path d="M-12 12V18M10 12V18M-22 18H20" stroke="#4a4f52" stroke-width="2.200" stroke-linecap="round" fill="none"/><path d="M60 -20L72 -8M72 -20L60 -8" stroke="#4a4f52" stroke-width="1.500"/></g>
      ${tag(58, 16, 'ヘリコプター', 130, 43)}${tag(161, 142, 'めだつ たま', 161, 101)}`);
  }

  // ---------- はしの かたち ----------
  {
    // 1つの川のけしき。道は y=50、水は y=72 から。w はよこ幅
    const land = (w, a, sky = '#d3e8ee') => `<path d="M0 0H${w}V98H0Z" fill="${sky}"/><path d="M0 60Q${w * 0.25} 40 ${w * 0.5} 56T${w} 50V80H0Z" fill="#a9c9b8"/><path d="M0 72H${w}V98H0Z" fill="#6a98bd"/><path d="M${w * 0.3} 80h16M${w * 0.62} 77h14" stroke="#cfe6ef" stroke-width="2" stroke-linecap="round"/><path d="M0 48H${a}L${a + 8} 98H0ZM${w} 48H${w - a}L${w - a - 8} 98H${w}Z" fill="#7fb58f"/><path d="M${a - 5} 48H${a}L${a + 8} 98H${a + 1}ZM${w - a + 5} 48H${w - a}L${w - a - 8} 98H${w - a - 1}Z" fill="#5f9f7f"/>`;
    const deck = (w, c = '#8d9ca4', d = '#6f7f88', h = 7) => `<path d="M0 46H${w}V${46 + h}H0Z" fill="${c}"/><path d="M0 ${44 + h}H${w}V${47 + h}H0Z" fill="${d}"/>`;
    const pier = (x, y = 54, w = 10) => `<path d="M${x - w / 2} ${y}h${w}V80h${-w}z" fill="#c9bfa8"/><path d="M${x + w / 6} ${y}h${w / 3}V80h${-w / 3}z" fill="#a3987f"/>`;
    const name = (w, s) => `<g class="lb"><rect x="${w / 2 - (s.length * 13 + 16) / 2}" y="76" width="${s.length * 13 + 16}" height="19" rx="9.500" fill="${WHITE}"/>${T(w / 2, 90, s, 13)}</g>`;
    const A = '#c9634e', B = '#e09d62';
    const girder = `${land(158, 18)}${pier(56)}${pier(102)}<path d="M50 53h12v4h-12zM96 53h12v4h-12z" fill="#a3987f"/>${deck(158, '#a9b7bd', '#7d8d96', 9)}${car(82, 46, 0.6, '#c9634e')}${name(158, 'けた')}`;
    const truss = `${land(158, 22)}${car(80, 47, 0.52, '#e5b844')}<path d="M17 48L32.500 20L48 48L63.500 20L79 48L94.500 20L110 48L125.500 20L141 48" stroke="${A}" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="M32.500 20H125.500" stroke="#d98472" stroke-width="4.500" stroke-linecap="round"/><path d="M0 47H158V54H0Z" fill="#a84f3d"/><path d="M0 47H158V50H0Z" fill="${A}"/>${name(158, 'トラス')}`;
    const arch = `${land(158, 24)}<path d="M24 78Q79 4 134 78" stroke="#8a5f3a" stroke-width="8" fill="none" transform="translate(0 2)"/><path d="M24 78Q79 4 134 78" stroke="${B}" stroke-width="6" fill="none"/><path d="M36 50V62M50 50V52M108 50V52M122 50V62" stroke="${B}" stroke-width="3.500"/><path d="M12 72h18v14h-18zM128 72h18v14h-18z" fill="#c9bfa8"/><path d="M0 34H158V40H0Z" fill="#8d9ca4" transform="translate(0 1)"/><path d="M0 34H20V52H0ZM138 34H158V52H138Z" fill="#7fb58f"/><path d="M0 34H158V38H0Z" fill="#a9b7bd"/><path d="M36 40V63M50 40V52M65 40V45M93 40V45M108 40V52M122 40V63" stroke="${B}" stroke-width="3.500"/>${car(76, 34, 0.56, '#5f9f7f')}${name(158, 'アーチ')}`;
    const sus = `${land(158, 16, '#dcebee')}${pier(46, 54, 13)}${pier(112, 54, 13)}<path d="M8 46Q34 34 46 12Q79 72 112 12Q124 34 150 46" stroke="#a84f3d" stroke-width="2.600" fill="none"/><path d="${[26, 36, 55, 64, 73, 85, 94, 103, 122, 132].map(x => { const y = x < 46 || x > 112 ? 46 - ((x < 46 ? x - 8 : 150 - x) / 38) ** 1.35 * 34 : 42 - ((x - 79) / 33) ** 2 * 30; return `M${x} ${y.toFixed(1)}V46`; }).join('')}" stroke="${WHITE}" stroke-width="1.500"/><path d="M42.500 10h7v45h-7zM108.500 10h7v45h-7z" fill="${A}"/><path d="M47 10h2.500v45h-2.500zM113 10h2.500v45h-2.500z" fill="#a84f3d"/><path d="M2 42h12v12h-12zM144 42h12v12h-12z" fill="#c9bfa8"/>${deck(158, '#a9b7bd', '#7d8d96', 5)}${car(76, 46, 0.46, '#6a98bd')}${name(158, 'つりばし')}`;
    const fan = (c, s) => rep(7, i => `M${c} ${10 + i * 3.6}L${c + s * (72 - i * 9)} 46`);
    const stay = `${land(320, 14, '#dcebee')}${cloud(160, 16, 0.55)}${pier(96, 54, 16)}${pier(224, 54, 16)}<path d="${fan(96, -1)}${fan(96, 1)}${fan(224, -1)}${fan(224, 1)}" stroke="#d9a83a" stroke-width="1.600" fill="none"/><path d="M93 4H99L102 56H90Z" fill="${WHITE}"/><path d="M97 4H99L102 56H98Z" fill="#c3ced2"/><path d="M221 4H227L230 56H218Z" fill="${WHITE}"/><path d="M225 4H227L230 56H226Z" fill="#c3ced2"/>${deck(320, '#a9b7bd', '#7d8d96', 6)}${car(156, 46, 0.52, '#c9634e')}${car(270, 46, 0.52, '#6a98bd')}${name(320, 'しゃちょうきょう')}`;
    add('bridge-types', '320 302', '5つの はしの かたち。けた、トラス、アーチ、つりばし、しゃちょうきょう', `${bg(302, '#f5ead4')}
      ${[[0, 0, girder], [162, 0, truss], [0, 102, arch], [162, 102, sus], [0, 204, stay]].map(([x, y, p]) => `<g transform="translate(${x} ${y})">${p}</g>`).join('')}`);
  }

  // ---------- はしの つぎめ ----------
  {
    // かみあう 歯：右から左へ。dy だけずらして すきまを つくる
    const teeth = dy => rep(25, i => `L${(226 - i * 5.5).toFixed(1)} ${(i % 2 ? 171 : 153) + dy}`);
    add('bridge-joint', '320 256', 'みちを よこぎる ぎざぎざの きんぞくの つぎめ', `
      ${bg(256, '#d3e8ee')}${cloud(60, 30, 0.8)}${cloud(268, 24, 0.7)}
      <path d="M0 78Q40 52 92 72Q130 56 168 70Q220 50 262 72Q296 60 320 70V90H0Z" fill="#a9c9b8"/><path d="M0 82H320V256H0Z" fill="#6a98bd"/>
      <path d="M10 104h22M4 140h18M288 108h20M296 146h18M46 96h14M262 94h12" stroke="#a9cfe0" stroke-width="2.500" stroke-linecap="round"/>
      <path d="M146 78H174L330 256H-10Z" fill="#c9c6ba"/><path d="M149 78H171L286 256H34Z" fill="#7d8386"/><path d="M149 78H150.500L46 256H34ZM171 78H169.500L274 256H286Z" fill="${WHITE}"/>
      <path d="M159.600 82H160.400L161.200 92H158.800ZM158.600 98H161.400L162 112H158ZM157.700 120H162.300L163 138H157ZM156 190H164L165.500 216H154.500ZM154 232H166L167 256H153Z" fill="#fffdf8"/>
      <path d="M145 78L-14 224M175 78L334 224" stroke="#eef1f2" stroke-width="4"/><path d="M145 66L-20 176M175 66L340 176" stroke="#eef1f2" stroke-width="4.500"/><path d="M145 72L-16 200M175 72L336 200" stroke="#d5dcde" stroke-width="2"/>
      <path d="${[[134, 73.500, 89], [118, 84, 104], [94, 100, 126], [62, 121.500, 155], [22, 148, 192]].map(([x, a, b]) => `M${x} ${a}V${b}M${320 - x} ${a}V${b}`).join('')}" stroke="#eef1f2" stroke-width="4"/>
      <path d="M108.500 141H211.500L239 184H81Z" fill="#2f3336"/>
      <path d="M109 141H211${teeth(0)}Z" fill="#c5ccce"/><path d="M109 141H211L213 144.500H107Z" fill="#eef1f2"/>
      <path d="M81 184H239L230 165${teeth(5)}L90 165Z" fill="#9fabaf"/><path d="M83 181H237L239 184H81Z" fill="#7d8d96"/>
      <path d="${rep(10, i => `M${118 + i * 9.4} 147.500h.1M${97 + i * 14} 179.500h.1`)}" stroke="#6f7f88" stroke-width="3" stroke-linecap="round"/>
      ${shadow(136, 129, 21, 3, 0.3)}<path d="M121 128V120H127V130H121ZM145 130V120H151V130H145Z" fill="#2f3336"/><path d="M117 114Q117 107 121 106L125 96H147L151 106Q155 107 155 114V125H117Z" fill="#c9634e"/><path d="M125 106L128 98.500H144L147 106Z" fill="#cfe6ef"/><path d="M117 118H155V125H117Z" fill="#a84f3d"/><path d="M118.500 110h7v5h-7zM146.500 110h7v5h-7z" fill="#f0cf73"/><path d="M130 114h12v5h-12z" fill="${WHITE}"/>
      ${tag(282, 208, 'つぎめ', 222, 174, 13)}
      ${tag(160, 236, 'みちを よこぎる つぎめ', null, null, 13)}`);
  }

  // ---------- はしの なまえの いた ----------
  {
    const post = (x) => `<path d="M${x + 58} 82L${x + 70} 76V206L${x + 58} 214Z" fill="#9c927c"/><path d="M${x} 82H${x + 58}V214H${x}Z" fill="#c9bfa8"/><path d="M${x} 82H${x + 6}V214H${x}Z" fill="#dcd4c0"/><path d="M${x - 5} 72H${x + 63}V84H${x - 5}Z" fill="#b5aa92"/><path d="M${x - 5} 72L${x + 8} 64H${x + 74}L${x + 63} 72Z" fill="#e2dbc9"/><path d="M${x + 63} 72L${x + 74} 64V76L${x + 63} 84Z" fill="#8f856f"/><path d="M${x - 5} 206H${x + 63}V218H${x - 5}Z" fill="#b5aa92"/><path d="M${x + 11} 92H${x + 47}V200H${x + 11}Z" fill="#8a6a3c"/><path d="M${x + 13} 94H${x + 45}V198H${x + 13}Z" fill="#4f463a"/>`;
    const t = (x, y, s, z = 14) => `<text class="tx" x="${x}" y="${y}" text-anchor="middle" style="font-size:${z}px;letter-spacing:0;font-weight:700;fill:#f3e0a8">${s}</text>`;
    add('bridge-nameplate', '320 264', 'はしの いりぐちの はしらに、なまえの いたが ついて いる', `
      ${bg(264, '#d3e8ee')}${cloud(150, 30, 0.8)}${cloud(286, 24, 0.6)}
      <path d="M0 112Q60 84 120 104T230 100T320 104V130H0Z" fill="#a9c9b8"/><path d="M0 122H320V264H0Z" fill="#6a98bd"/><path d="M4 144h14M302 150h14M6 172h10M100 134h10M214 132h12" stroke="#cfe6ef" stroke-width="2.200" stroke-linecap="round"/>
      <path d="M0 210H320V264H0Z" fill="#a9b79a"/>
      <path d="M148 110H172L258 218H320V264H0V218H62Z" fill="#c9c6ba"/><path d="M154 110H166L202 218V264H118V218Z" fill="#7d8386"/><path d="M154 110H155L123 218V264H118V218ZM166 110H165L197 218V264H202V218Z" fill="${WHITE}"/>
      <path d="M159.500 116H160.500L161 126H159ZM159 134H161L161.700 148H158.300ZM158 160H162L163 182H157ZM156.500 198H163.500L165 226H155ZM155 242H165V264H155Z" fill="${WHITE}"/>
      <path d="M151 104L88 122M151 110L88 178" stroke="#7d99a6" stroke-width="4"/><path d="M169 104L232 122M169 110L232 178" stroke="#7d99a6" stroke-width="4"/><path d="M146 105.500V115M139 107.500V122.500M130 110V132M119 113V144M106 117V158M174 105.500V115M181 107.500V122.500M190 110V132M201 113V144M214 117V158" stroke="#7d99a6" stroke-width="3"/>
      ${post(20)}${post(230)}
      ${['み', 'ど', 'り', 'は', 'し'].map((c, i) => t(49, 114 + i * 18.5, c, 16)).join('')}
      ${t(259, 124, '1998', 12.5)}${t(259, 142, 'ねん', 12.5)}${t(259, 166, '3がつ', 12)}
      ${person(105, 234, 1, { top: '#e5b844', long: true, bottom: '#c9634e', arm: '<path d="M-6 -21.500L-13 -27M6 -21.500L8.600 -13.500" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-14" cy="-27.800" r="1.900" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
      ${tag(66, 42, 'なまえの いた', 49, 94, 13)}
      ${tag(160, 248, 'いりぐちの はしらを みよう', null, null, 13)}`);
  }

  // ---------- はしの れきし ----------
  {
    const S = 84, water = (a, b, c = '#6a98bd') => `<path d="M0 54H320V84H0Z" fill="${c}"/><path d="M0 48H${a}L${a + 14} 84H0ZM320 48H${b}L${b - 14} 84H320Z" fill="#7fb58f"/><path d="M${a - 7} 48H${a}L${a + 14} 84H${a + 4}ZM${b + 7} 48H${b}L${b - 14} 84H${b - 4}Z" fill="#5f9f7f"/>`;
    const wave = (d) => `<path d="${d}" stroke="#cfe6ef" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    const log = `<path d="M0 0H320V84H0Z" fill="#dfe9d3"/><path d="M0 40Q80 18 170 34T320 26V60H0Z" fill="#b9d0ac"/>${water(150, 226)}${wave('M176 66h14M194 76h12')}${tree(120, 50, 0.9)}${tree(286, 50, 1.1, '#4f8a6b')}${tree(256, 50, 0.8)}<path d="M134 41H244V52H134Z" fill="#a9754a"/><path d="M134 48H244V52H134Z" fill="#855a38"/><path d="M144 44H176M190 45H226" stroke="#c4946a" stroke-width="1.600" stroke-linecap="round"/><ellipse cx="134" cy="46.500" rx="4" ry="5.500" fill="#dcb98c"/><ellipse cx="134" cy="46.500" rx="2" ry="2.800" fill="#b98a5c"/>${person(196, 42, 0.8, { top: '#c98f55', bottom: '#a9754a' })}`;
    const vs = (cx) => rep(7, i => { const a = Math.PI * i / 6; return `M${(cx - Math.cos(a) * 23).toFixed(1)} ${(60 - Math.sin(a) * 23).toFixed(1)}L${(cx - Math.cos(a) * 31).toFixed(1)} ${(60 - Math.sin(a) * 31).toFixed(1)}`; });
    const stone = `<path d="M0 0H320V84H0Z" fill="#f0dcc0"/><path d="M0 44Q60 22 140 36T320 30V60H0Z" fill="#cfd3b0"/>${water(116, 288)}<path d="M100 50Q200 -2 304 50V60H100Z" fill="#c4baa4"/><path d="M100 50Q200 -2 304 50V46Q200 -8 100 46Z" fill="#e2dbc9"/><path d="M137 60A32 32 0 0 1 201 60ZM203 60A32 32 0 0 1 267 60Z" fill="#a89d86"/><path d="${vs(169)}${vs(235)}" stroke="#7f755f" stroke-width="1.400"/><path d="M146 60A23 23 0 0 1 192 60ZM212 60A23 23 0 0 1 258 60Z" fill="#e4ddc4"/><path d="M146 60A23 23 0 0 1 192 60V54H146ZM212 60A23 23 0 0 1 258 60V54H212Z" fill="#cfd3b0" opacity=".6"/><path d="M146 60A23 20 0 0 0 192 60ZM212 60A23 20 0 0 0 258 60Z" fill="#c3dfe7" opacity=".75"/><path d="M196 58H208V66H196Z" fill="#a89d86"/>${person(202, 25, 0.48, { top: '#8f5f8c', bottom: '#5a5f70' })}`;
    const iron = `<path d="M0 0H320V84H0Z" fill="#dcebee"/><path d="M0 42Q70 8 150 34T320 20V60H0Z" fill="#a9c9b8"/>${water(116, 296)}<path d="M96 36H132V74H104L96 60ZM316 36H280V74H308L316 60Z" fill="#b8a184"/><path d="M124 36H132V74H124ZM280 36H288V74H280Z" fill="#8f7a5e"/><path d="M134 74A72 60 0 0 1 278 74" stroke="#4a4f52" stroke-width="5" fill="none"/><path d="M144 74A62 50 0 0 1 268 74" stroke="#5d6c75" stroke-width="3" fill="none"/><path d="M134 50A84 60 0 0 1 150 34M278 50A84 60 0 0 0 262 34" stroke="#4a4f52" stroke-width="3" fill="none"/><path d="M135 62L145 65M141 48L151 52M153 34L162 40M172 22L177 30M192 15L194 25M220 15L218 25M240 22L235 30M259 34L250 40M271 48L261 52M277 62L267 65M140 28V46M152 28V34M272 28V46M260 28V34" stroke="#4a4f52" stroke-width="2.200"/><path d="M92 30Q206 -2 320 30V25Q206 -8 92 25Z" fill="#6f7f88" transform="translate(0 5)"/><path d="M112 27V20M140 21V13M172 16V8M206 14V6M240 16V8M272 21V13M300 27V20M100 24Q206 -10 312 24" stroke="#4a4f52" stroke-width="1.600" fill="none"/>${wave('M176 78h14M214 74h16')}`;
    const cy = x => x < 146 ? 8 + ((146 - x) / 146) ** 0.6 * 40 : x > 282 ? 8 + ((x - 282) / 38) ** 0.8 * 17 : 42 - ((x - 214) / 68) ** 2 * 34;
    const sus = `<path d="M0 0H320V84H0Z" fill="#bcdce8"/>${cloud(212, 16, 0.5)}<path d="M0 54Q30 40 70 50T150 52H320V60H0Z" fill="#a9c9b8"/><path d="M0 54H320V84H0Z" fill="#4f7fa8"/>${wave('M150 74h16M226 68h14M286 76h14M30 74h12')}<path d="${rep(38, i => { const x = 6 + i * 8.4; return Math.abs(x - 146) < 4 || Math.abs(x - 282) < 4 ? '' : `M${x.toFixed(1)} ${cy(x).toFixed(1)}V47`; })}" stroke="${WHITE}" stroke-width="1"/><path d="M0 48${rep(40, i => `L${(i + 1) * 8} ${cy((i + 1) * 8).toFixed(1)}`)}" stroke="#eef1f2" stroke-width="2.600" fill="none"/><path d="M0 46H320V51H0Z" fill="#8d9ca4"/><path d="M0 50H320V52.500H0Z" fill="#5d6c75"/><path d="M141 6h3.500v60h-3.500zM148 6h3.500v60h-3.500zM141 8h10v3h-10zM141 24h10v3h-10zM141 38h10v3h-10zM277 6h3.500v60h-3.500zM284 6h3.500v60h-3.500zM277 8h10v3h-10zM277 24h10v3h-10zM277 38h10v3h-10z" fill="#e2e6e4"/><path d="M136 64h20v7h-20zM272 64h20v7h-20z" fill="#c9bfa8"/><path d="M200 66H228L223 73H206Z" fill="#c9634e"/><path d="M208 60h12v6h-12z" fill="${WHITE}"/>`;
    add('bridge-history', `320 ${S * 4 + 34}`, 'まるたの はし、いしの はし、てつの はし、ながい つりばし', `${bg(S * 4 + 34, '#d8bd97')}
      ${[log, stone, iron, sus].map((p, i) => `<g transform="translate(0 ${i * S})">${p}</g>`).join('')}
      <path d="M0 83H320V86H0ZM0 167H320V170H0ZM0 251H320V254H0Z" fill="#f5ead4"/>
      ${['まるた', 'いし', 'てつ', 'つりばし'].map((s, i) => `${num(18, i * S + 18, i + 1)}${tag([62, 55, 55, 68][i], i * S + 18, s, null, null, 13)}`).join('')}
      ${[1, 2, 3].map(i => arrow(18, i * S + 6, 180, 30, '#e09d62', 7)).join('')}
      ${T(160, S * 4 + 22, 'まるたから ながい つりばしへ', 13.5)}`);
  }

  // ---------- 「はし」の ことば ----------
  add('bridge-words', '320 246', 'きしの はしと はしを、はしが つなぐ', `
    ${bg(246, '#dcebee')}${cloud(38, 30, 0.8)}${cloud(260, 40, 0.8)}
    <path d="M0 118Q80 84 160 104T320 96V150H0Z" fill="#b9d3c0"/>
    <path d="M0 158H320V246H0Z" fill="#6a98bd"/><path d="M0 158H320V166H0Z" fill="#8dbbd3"/><path d="M112 180q8 -5 16 0t16 0M178 176q8 -5 16 0t16 0M146 196q8 -5 16 0t16 0" stroke="#cfe6ef" stroke-width="2.400" fill="none" stroke-linecap="round"/>
    <path d="M0 122H84L96 246H0Z" fill="#b08c62"/><path d="M320 122H236L224 246H320Z" fill="#b08c62"/><path d="M70 122H84L96 246H80ZM250 122H236L224 246H240Z" fill="#8f6d48"/>
    <path d="M0 118H86L85 131H0ZM320 118H234L235 131H320Z" fill="#5f9f7f"/><path d="M0 118H86V122H0ZM320 118H234V122H320Z" fill="#8fc09a"/>
    ${[[20, 154], [50, 226], [16, 206], [296, 160], [272, 228], [306, 214]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="4" fill="#c9a57a"/>`).join('')}
    <path d="M66 120Q160 62 254 120V134Q160 78 66 134Z" fill="#a9653f"/><path d="M66 120Q160 62 254 120V126Q160 68 66 126Z" fill="#d08a5a"/>
    <path d="M74 116V96M103 102V80M132 93V70M160 91V67M188 93V70M217 102V80M246 116V96" stroke="#b5523f" stroke-width="4.500" stroke-linecap="round"/>
    ${person(146, 94, 0.95, { top: '#6a98bd' })}${person(176, 95, 0.8, { top: '#e5b844', long: true, bottom: '#c9634e' })}
    <path d="M74 98Q160 42 246 98" stroke="#c9634e" stroke-width="4.500" fill="none" stroke-linecap="round"/>
    ${tree(24, 119, 1)}${tree(298, 119, 1.1)}
    ${tag(112, 38, 'はし', 114, 101, 17)}
    ${tag(42, 178, 'はし', 84, 124, 15)}${tag(278, 178, 'はし', 236, 124, 15)}
    ${tag(160, 224, 'はしと はしを つなぐ', null, null, 13)}`);
})();
