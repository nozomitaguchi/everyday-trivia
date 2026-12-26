// 場面の図：クラゲの れきし・ことば、たんぽぽの はなの つくり
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const f = n => +n.toFixed(1);
  const ln = (d, c, w, x = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
  const at = (x, y, s, g, r = 0) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})">${g}</g>`;
  const glow = (id, c = '#7be8a4') => `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity=".9"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>`;
  const dots = (c, a, o = 1) => `<g fill="${c}"${o < 1 ? ` opacity="${o}"` : ''}>${a.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;

  // ミズクラゲ（よこから）。はば 176、かさの まんなかが (0,0)
  const BELL = 'M-88 12C-88 -40 -48 -72 0 -72S88 -40 88 12Q77 32 63 18Q50 38 33 22Q16 40 0 24Q-16 40 -33 22Q-50 38 -63 18Q-77 32 -88 12Z';
  const moon = (t = 1) => {
    const e = y => f(20 + (y - 20) * t);
    return ln(`M-72 20Q-80 ${e(56)} -70 ${e(92)}M-54 26Q-60 ${e(64)} -52 ${e(104)}M54 26Q62 ${e(64)} 52 ${e(104)}M72 20Q82 ${e(56)} 70 ${e(92)}M-36 28Q-42 ${e(74)} -36 ${e(110)}M36 28Q42 ${e(74)} 36 ${e(110)}`, '#d6e9f0', 3, ' opacity=".85"')
      + `<path d="M-26 22C-44 50 -14 66 -30 94C-34 104 -28 112 -24 116C-10 104 -18 92 -10 78C-2 60 -16 44 -8 22ZM8 22C-4 46 20 64 6 90C2 102 8 112 14 118C24 106 18 92 26 78C36 58 20 42 28 22Z" fill="#eaf4f6"/><path d="${BELL}" fill="#d3e7ee"/><path d="M52 -57C74 -42 88 -18 88 12Q77 32 63 18Q50 38 33 22Q16 40 0 24C44 20 68 -18 52 -57Z" fill="#a9c9da"/>${ln('M-70 -14Q-60 -44 -30 -56', WHITE, 8)}<g fill="#c5b4d8" stroke="${WHITE}" stroke-width="5"><ellipse cx="-24" cy="-28" rx="15" ry="8"/><ellipse cx="24" cy="-28" rx="15" ry="8"/><ellipse cx="-28" cy="-3" rx="18" ry="10"/><ellipse cx="28" cy="-3" rx="18" ry="10"/></g>`;
  };
  // ミズクラゲ（うえから）。はんけい 40
  const top = (c = '#d3e7ee', d = '#a9c9da') => `<circle r="42" fill="none" stroke="${WHITE}" stroke-width="3" stroke-dasharray="1.500 3" opacity=".7"/><circle r="40" fill="${d}"/><circle cx="-2" cy="-2" r="37" fill="${c}"/><g fill="none" stroke="#a78fc4" stroke-width="4" stroke-linecap="round">${[45, 135, 225, 315].map(r => `<path transform="rotate(${r})" d="M-6 -9C-10 -22 10 -22 6 -9"/>`).join('')}</g>${ln('M-31 -12Q-26 -26 -12 -31', WHITE, 4)}`;
  // オワンクラゲ：ふちだけが みどりに ひかる。はば 100
  const owan = id => `<ellipse cy="2" rx="74" ry="34" fill="url(#${id})" opacity=".6"/>${ln('M-44 6Q-50 26 -42 46M-28 10Q-32 32 -26 54M-10 12Q-14 34 -8 58M10 12Q14 34 8 58M28 10Q32 32 26 54M44 6Q50 26 42 46', '#a9cfdc', 1.8, ' opacity=".8"')}<path d="M-50 0C-50 -36 -28 -52 0 -52S50 -36 50 0A50 11 0 0 1 -50 0Z" fill="#a9c9da"/><path d="M26 -46C42 -36 50 -20 50 0A50 11 0 0 1 10 10.800C34 -4 38 -26 26 -46Z" fill="#7fa9c2"/><ellipse rx="50" ry="11" fill="#3f6f96"/>${ln('M-48 0H48M-34 -7L34 7M-34 7L34 -7M0 -10V10', '#8fb6cc', 1.4)}<ellipse rx="16" ry="4" fill="#d3e7ee"/><ellipse rx="50" ry="11" fill="none" stroke="#4fc58a" stroke-width="3"/>${dots('#c9ffdc', [...Array(14)].map((_, i) => [f(50 * Math.cos(i * Math.PI / 7)), f(11 * Math.sin(i * Math.PI / 7)), 2.6]))}${ln('M-38 -20Q-32 -36 -18 -42', WHITE, 4)}`;
  // けんびきょう。あしもと (0,0)、たかさ 90
  const scope = `<path d="M-26 0Q-26 -9 -14 -9H26V0Z" fill="#5d6c75"/><path d="M8 -9C34 -22 36 -56 12 -68L6 -58C20 -50 18 -28 -2 -20V-9Z" fill="#7d8d96"/><rect x="-24" y="-30" width="34" height="5" rx="2" fill="#4a5860"/><rect x="-18" y="-34" width="20" height="4" rx="1" fill="#bfe6cd"/><g transform="rotate(-18 0 -62)"><rect x="-8" y="-84" width="17" height="38" rx="3" fill="${WHITE}"/><rect x="3" y="-84" width="6" height="38" rx="2" fill="#cfd9dc"/><rect x="-6" y="-94" width="13" height="11" rx="2" fill="#4a5860"/><rect x="-5" y="-47" width="11" height="10" rx="2" fill="#8d9ca4"/></g>`;

  add('jfh-tag', '320 236', 'GFPを ほかの たんぱくしつに くっつけて めじるしに する。せんちゅうの 6つの さいぼうを ひからせた', `
    ${glow('f-jfh-tag-g')}${bg(236, '#dfe9e6')}<rect y="184" width="320" height="52" fill="#c9a27a"/><rect y="184" width="320" height="5" fill="#dcbb94"/>
    ${shadow(60, 212, 44)}${at(58, 212, 1.05, scope)}
    <path d="M52 178L170 46V170Z" fill="${WHITE}" opacity=".45"/>
    <circle cx="224" cy="102" r="83" fill="#5d6c75"/><circle cx="224" cy="102" r="76" fill="#22405a"/><path d="M224 26A76 76 0 0 1 224 178A110 110 0 0 0 224 26Z" fill="#1c364e"/>
    ${ln('M160 120C176 70 206 76 220 104S262 146 288 92', '#b9c9cf', 19)}${ln('M160 116C176 68 206 72 220 99S260 138 285 90', '#dbe5e6', 9)}
    ${[[168, 103], [187, 84], [209, 92], [225, 113], [249, 127], [273, 113]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" fill="url(#f-jfh-tag-g)"/><circle cx="${x}" cy="${y}" r="5.500" fill="#4fc58a"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="2" fill="#dcffe8"/>`).join('')}
    <rect x="8" y="8" width="122" height="84" rx="12" fill="#c7d9d5"/>
    <path d="M22 50C18 34 34 28 42 34C52 26 68 34 64 48C70 60 54 68 46 62C34 70 20 62 22 50Z" fill="#a78fc4"/><path d="M58 34C68 38 66 44 64 48C70 60 54 68 46 62C56 58 62 48 58 34Z" fill="#8a72ab"/>
    <circle cx="86" cy="48" r="27" fill="url(#f-jfh-tag-g)"/><rect x="74" y="34" width="24" height="28" rx="6" fill="#4fc58a"/>${ln('M80 38V58M86 38V58M92 38V58', '#2e9a68', 2.4)}${ln('M64 48H74', '#4a5860', 3)}
    ${T(48, 82, 'たんぱくしつ', 11.5)}${T(84, 24, 'ジーエフピー', 11.5)}
    ${tag(216, 52, 'せんちゅう', 200, 77, 12)}${tag(224, 156, '6つの さいぼうが ひかる', null, null, 11.5)}
    ${T(204, 218, 'ひかる めじるしを つける', 13.5)}`);

  const mon = (x, w = 138) => `<rect x="${x + w / 2 - 9}" y="146" width="18" height="22" fill="#7d8d96"/><rect x="${x + w / 2 - 28}" y="164" width="56" height="7" rx="3" fill="#5d6c75"/><rect x="${x}" y="22" width="${w}" height="128" rx="9" fill="#5d6c75"/><rect x="${x + 6}" y="28" width="${w - 12}" height="116" rx="5" fill="#1c364e"/>`;
  const neuron = `<circle r="26" fill="url(#f-jfh-uses-g)"/><path d="M0 -11C6 -12 9 -16 12 -24L15 -22C13 -14 12 -9 13 -4C20 -2 34 0 56 -3L57 1C36 6 20 6 11 7C10 14 14 20 20 26L17 28C10 22 5 15 0 12C-6 14 -10 20 -14 28L-17 26C-14 18 -12 12 -12 6C-18 4 -24 6 -30 10L-32 7C-24 1 -18 -2 -12 -4C-12 -12 -16 -18 -22 -22L-19 -25C-12 -20 -8 -12 0 -11Z" fill="#4fc58a"/><circle r="5" fill="#c9ffdc"/>`;
  add('jfh-uses', '320 228', 'しんけいの さいぼうが そだつ ようすや、がんの さいぼうが ひろがる ようすを、ひかりで おいかけられる', `
    ${glow('f-jfh-uses-g')}${bg(228, '#d6e4ea')}<rect y="162" width="320" height="66" fill="#c9a27a"/><rect y="162" width="320" height="4" fill="#dcbb94"/>
    ${mon(14)}${mon(168)}
    <g opacity=".75">${at(42, 84, 0.42, neuron)}</g>${next(66, 84, '#f2cf6b')}${at(97, 84, 0.78, neuron)}
    ${[[208, 82], [222, 72], [224, 88], [211, 97], [202, 69]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="url(#f-jfh-uses-g)" opacity=".6"/><circle cx="${x}" cy="${y}" r="7.500" fill="#4fc58a"/><circle cx="${x}" cy="${y}" r="2.600" fill="#c9ffdc"/>`).join('')}
    ${[[260, 54], [280, 82], [258, 108]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" fill="url(#f-jfh-uses-g)" opacity=".6"/><circle cx="${x}" cy="${y}" r="7.500" fill="#4fc58a"/><circle cx="${x}" cy="${y}" r="2.600" fill="#c9ffdc"/>`).join('')}
    ${arrow(248, 59, 57, 12, '#f2cf6b', 4.5)}${arrow(268, 82, 90, 24, '#f2cf6b', 4.5)}${arrow(246, 102, 123, 12, '#f2cf6b', 4.5)}
    ${tag(83, 128, 'しんけいの さいぼう', null, null, 11.5)}${tag(237, 132, 'ひろがる さいぼう', null, null, 11.5)}${T(82, 44, 'そだつ', 12, '#dcebee')}
    ${T(160, 206, 'みえなかった ものが みえる', 14)}`);

  const suit = (x, hair, bald) => `${person(x, 176, 1.75, { hair, top: '#3d4650', bottom: '#3d4650', mouth: 'M-2.500 -28Q0 -25.500 2.500 -28' })}${at(x, 176, 1.75, `<path d="M-3 -24H3L1.500 -14H-1.500Z" fill="${WHITE}"/><path d="M-2.600 -23.400L0 -22L2.600 -23.400V-20.600L0 -22L-2.600 -20.600Z" fill="#dfe6e8"/>${bald || ''}`)}`;
  const medal = (x, y) => `${at(x, y, 1, '<path d="M-11 -10H11V10H-11Z" fill="#a84c39"/><circle r="8.500" fill="#d79f32"/><circle cx="-.6" cy="-.6" r="7" fill="#f2cf6b"/><path d="M0 -4.500L1.300 -1.500L4.500 -1.200L2 .9L2.800 4.100L0 2.400L-2.800 4.100L-2 .9L-4.500 -1.200L-1.300 -1.500Z" fill="#c98f2c"/>')}`;
  add('jfh-2008', '320 236', '2008ねん、しもむらさん、チャルフィーさん、チエンさんの 3にんが ノーベルかがくしょうを うけた', `
    ${bg(236, '#4a6a94')}<path d="M0 0H40Q34 90 12 168H0ZM320 0H280Q286 90 308 168H320Z" fill="#8f3f3f"/><path d="M0 0H20Q18 90 6 168H0ZM320 0H300Q302 90 314 168H320Z" fill="#a84c4a"/>
    <path d="M94 0L30 168H130L116 0ZM150 0L112 168H208L170 0ZM204 0L190 168H290L226 0Z" fill="#7f9bc0" opacity=".32"/>
    <rect y="166" width="320" height="70" fill="#a9825f"/><rect y="166" width="320" height="6" fill="#c9a27a"/>
    ${[56, 160, 264].map(x => shadow(x, 178, 26)).join('')}
    ${suit(56, '#c9ced0')}${suit(160, '#a59b90')}${suit(264, '#4a3b30')}
    ${medal(56, 152)}${medal(160, 152)}${medal(264, 152)}
    ${[34, 76, 138, 182, 242, 286].map((x, i) => ln(`M${x + (i % 2 ? 1 : -1) * -6} 155h${i % 2 ? -6 : 6}`, '#f3cfae', 5)).join('')}
    <g fill="#5f9f7f"><circle cx="16" cy="164" r="9"/><circle cx="304" cy="164" r="9"/></g>${dots('#f2cf6b', [[10, 158, 4], [20, 160, 4], [15, 168, 4], [298, 160, 4], [309, 158, 4], [305, 168, 4]])}
    ${tag(160, 28, '2008ねん ノーベルかがくしょう', null, null, 13)}
    ${tag(50, 198, 'しもむらさん', null, null, 11.5)}${tag(160, 198, 'チャルフィーさん', null, null, 11.5)}${tag(266, 198, 'チエンさん', null, null, 11.5)}${T(160, 226, '3にんで うけた', 13)}`);

  const uv = d => ln(d, '#b79be6', 2.8, ' stroke-dasharray="5 4.500"');
  add('jfh-fluor', '320 246', 'GFPも けいこうとうの けいこうたいも、めに みえない しがいせんを うけて、めに みえる ひかりを だす', `
    ${glow('f-jfh-fluor-g')}${glow('f-jfh-fluor-w', '#fff3c4')}${bg(246, '#2f4468')}<path d="M160 0H320V206H160Z" fill="#3d4a5e"/><rect y="200" width="320" height="46" fill="#a9825f"/><rect y="200" width="320" height="4" fill="#c9a27a"/>
    <path d="M22 36H74L66 52H30Z" fill="#7d8d96"/><path d="M30 52H66L63 57H33Z" fill="#b79be6"/>${ln('M22 200V24H48V36', '#5d6c75', 5)}
    ${uv('M40 64L68 108')}${uv('M50 63L76 104')}${uv('M60 62L85 102')}
    <circle cx="80" cy="140" r="62" fill="url(#f-jfh-fluor-g)" opacity=".7"/>
    <path d="M64 86H96V178Q96 194 80 194T64 178Z" fill="#cfe3ea" opacity=".55"/><path d="M67 112H93V178Q93 191 80 191T67 178Z" fill="#4fc58a"/><path d="M84 112H93V178Q93 189 84 191Z" fill="#35a870"/><ellipse cx="80" cy="112" rx="13" ry="3" fill="#a9f5c6"/>${ln('M71 120V172', '#c9ffdc', 3)}<rect x="61" y="83" width="38" height="5" rx="2.500" fill="#dfeaee"/>
    ${arrow(130, 132, 72, 18, '#7be8a4', 5)}${arrow(132, 156, 100, 18, '#7be8a4', 5)}
    <ellipse cx="240" cy="112" rx="78" ry="60" fill="url(#f-jfh-fluor-w)" opacity=".45"/>
    <rect x="176" y="80" width="128" height="50" rx="8" fill="${WHITE}"/><rect x="184" y="89" width="112" height="32" fill="#54607a"/>
    <path d="M168 78H186V132H168ZM294 78H312V132H294Z" fill="#8d9ca4"/><path d="M168 78H186V90H168ZM294 78H312V90H294Z" fill="#b5c0c5"/>${ln('M186 100h8M186 110h8M294 100h-8M294 110h-8', '#b5c0c5', 2.4)}
    ${uv('M210 104L200 90')}${uv('M222 106L214 120')}${uv('M240 106V90')}${uv('M256 106L264 120')}${uv('M268 106L277 92')}
    ${[204, 240, 276].map(x => arrow(x, 158, 180, 16, '#f2cf6b', 5.5)).join('')}
    ${tag(112, 48, 'しがいせん', 64, 69, 11.5)}${tag(278, 34, 'しがいせん', 273, 99, 11.5)}${tag(208, 54, 'けいこうたい', 216, 84, 11.5)}
    ${tag(80, 216, 'ジーエフピー', null, null, 12)}${tag(240, 184, 'けいこうとう', null, null, 12)}
    ${T(224, 224, 'みえない ひかりを', 12.5)}${T(224, 240, 'みえる ひかりに', 12.5)}`);

  const row = (i, y, icon, s) => `${T(56, y + 5, `${[1956, 1960, 1962, 1988, 2008][i]}ねん`, 13.5, WHITE, 'middle', 700)}<circle cx="118" cy="${y}" r="22" fill="${['#cfe0ea', '#f0dcc0', '#1c364e', '#5284aa', '#d9c9e6'][i]}"/>${at(118, y, 1, icon)}${s.map((t, k) => T(150, y + (s.length > 1 ? -3 + k * 16 : 5), t, 12.5, WHITE, 'start')).join('')}`;
  add('jfh-table', '320 290', 'ねんぴょう。1956ねん けっしょう、1960ねん アメリカへ、1962ねん GFP、1988ねんまでに 85まんびき、2008ねん ノーベルしょう', `
    ${glow('f-jfh-table-g')}${bg(290, '#4d7da6')}<path d="M0 62Q80 52 160 62T320 62V290H0Z" fill="#3f6f96"/><path d="M0 120Q80 110 160 120T320 120V290H0Z" fill="#345f85"/><path d="M0 176Q80 166 160 176T320 176V290H0Z" fill="#2b5074"/><path d="M0 232Q80 222 160 232T320 232V290H0Z" fill="#234362"/>
    ${dots('#a9cfe0', [[14, 100, 2], [304, 140, 2.5], [18, 214, 2], [296, 208, 2]], 0.6)}${ln('M118 34V260', '#a9cfe0', 4)}
    ${row(0, 32, '<path d="M-14 8L-8 -8L-1 -3L0 10Z" fill="#7fb6d6"/><path d="M-2 10L1 -14L9 -8L10 10Z" fill="#a9d4ea"/><path d="M1 -14L9 -8L10 10H5Z" fill="#6a98bd"/><path d="M8 10L13 -1L17 6L15 10Z" fill="#8fc3de"/>', ['ひかる ものを', 'けっしょうに'])}
    ${row(1, 88, `<path d="M-16 6H16L11 13H-11Z" fill="#4f6f8c"/><path d="M-11 0H10V6H-11Z" fill="${WHITE}"/><path d="M-6 -11H0V0H-6ZM3 -9H8V0H3Z" fill="#c9634e"/>${ln('M-17 15Q-12 12 -7 15T3 15T13 15T18 14', '#6a98bd', 2.4)}`, ['アメリカへ'])}
    ${row(2, 144, `<circle r="20" fill="url(#f-jfh-table-g)"/><path d="M-6 -13H6V8Q6 14 0 14T-6 8Z" fill="#dcebee"/><path d="M-4.500 -4H4.500V8Q4.500 12.500 0 12.500T-4.500 8Z" fill="#35b877"/>`, ['ジーエフピーに', 'きがつく'])}
    ${row(3, 200, [[-9, -5, .13], [6, -8, .13], [-2, 7, .13], [12, 6, .1]].map(([x, y, s]) => at(x, y, s, moon())).join(''), ['1988ねんまでに', 'クラゲ 85まんびき'])}
    ${row(4, 256, '<path d="M-9 -20L-2 -4H2L9 -20H3L0 -12L-3 -20Z" fill="#4f7fa8"/><circle cy="5" r="11" fill="#d79f32"/><circle cx="-.6" cy="4.400" r="9" fill="#f2cf6b"/><path d="M0 -1L1.800 3L6 3.500L3 6.300L3.800 10.500L0 8.400L-3.800 10.500L-3 6.300L-6 3.500L-1.800 3Z" fill="#c98f2c"/>', ['ノーベルしょう'])}`);

  add('jfh-look', '320 260', 'ずかんで オワンクラゲの しゃしんを みて、ひかる ところを さがす。きえて いる けいこうとうの くだの うちがわの しろい ぬりも みる', `
    ${glow('f-jfh-look-g')}${bg(260, '#e6d9c3')}<rect width="320" height="14" fill="#f3ead8"/>
    <path d="M52 14H60V30H52ZM204 14H212V30H204Z" fill="#8d9ca4"/><path d="M30 28H234L226 38H38Z" fill="#b5c0c5"/><rect x="30" y="38" width="12" height="18" rx="2" fill="#8d9ca4"/><rect x="222" y="38" width="12" height="18" rx="2" fill="#8d9ca4"/>
    <rect x="42" y="41" width="180" height="12" rx="3" fill="#f3f3ee"/><rect x="42" y="48" width="180" height="5" rx="2" fill="#d5d9d8"/><path d="M42 41h7v12h-7zM215 41h7v12h-7z" fill="#c3cacc"/>
    ${person(74, 226, 2.1, { top: '#5f9f7f', legs: false, arm: '<path d="M-6 -21L-10 -12L-3 -7M6 -21L11 -12L15 -9" stroke="#4f8a6c" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="16" cy="-9" r="1.900" fill="#f3cfae"/>' })}
    <rect y="198" width="320" height="62" fill="#b98a62"/><rect y="198" width="320" height="6" fill="#cda27c"/>
    <path d="M112 214L118 112Q160 104 204 114Q248 104 292 112L298 214Q250 206 205 216Q160 206 112 214Z" fill="#4f7fa8"/><path d="M119 208L124 108Q164 100 205 111V211Q164 200 119 208Z" fill="#fbf4e2"/><path d="M291 208L286 108Q246 100 205 111V211Q246 200 291 208Z" fill="#eadfc5"/>
    <path d="M129 124Q164 117 199 124V192Q164 186 126 192Z" fill="#1c364e"/>${at(163, 158, 0.6, owan('f-jfh-look-g'))}
    ${ln('M218 128Q246 122 276 127M218 142Q246 136 277 141M218 156Q246 150 264 153', '#b8aa8c', 3.4)}
    ${tag(228, 82, 'うちがわの しろい ぬり', 176, 46, 11.5)}${tag(250, 176, 'ひかる ところ', 192, 160, 11.5)}${tag(58, 76, 'さわらずに みる', null, null, 11.5)}
    ${T(160, 240, 'ひかる ところを さがそう', 14)}`);

  // ---------- クラゲの ことば ----------
  add('jfw-kojiki', '320 246', '712ねんの「こじき」に、できたばかりの くにが「くらげの ように ただよって いた」と かかれて いる', `
    ${bg(246, '#e8d3b4')}<circle cx="250" cy="36" r="34" fill="#f5e6c2"/>${cloud(170, 30, 1.2, '#f6ead2')}${cloud(296, 68, 0.9, '#f6ead2')}
    <path d="M0 98Q40 90 80 98T160 98T240 98T320 98V246H0Z" fill="#6fa3bd"/><path d="M0 142Q80 130 160 142T320 142V246H0Z" fill="#5284aa"/><path d="M0 196Q80 186 160 196T320 196V246H0Z" fill="#3f6f96"/>
    <path d="M128 104C130 86 152 88 162 82C178 72 200 84 212 86C230 88 236 98 228 106C214 116 200 108 186 114C168 120 128 120 128 104Z" fill="#a98f67"/><path d="M134 98C138 88 152 90 162 84C178 76 198 86 210 88C222 90 230 96 224 100C204 104 196 98 180 102C160 106 142 106 134 98Z" fill="#c4b27c"/><path d="M148 94C158 86 180 84 194 90C184 96 164 98 148 94Z" fill="#a9b97c"/>
    <path d="M252 118C254 108 266 110 274 106C286 102 304 108 302 118C296 126 254 128 252 118Z" fill="#a98f67"/><path d="M256 114C262 108 272 112 280 107C290 106 300 110 297 115C284 119 266 119 256 114Z" fill="#c4b27c"/>
    ${ln('M118 126q9 -5 18 0t18 0M236 134q9 -5 18 0t18 0M100 112q6 -4 12 0', '#cde2e8', 2.6)}
    <g opacity=".92">${at(182, 162, 0.36, moon(), 8)}${at(258, 172, 0.27, moon(), -10)}</g>
    <path d="M0 176Q70 166 112 190Q124 204 92 212Q50 220 0 216Z" fill="#c4a876"/><path d="M0 176Q70 166 112 190Q116 200 96 204Q50 210 0 206Z" fill="#dcc593"/>${shadow(58, 199, 42)}<path d="M22 96H92V198H22Z" fill="#7a5a44"/><path d="M26 92H88V194H26Z" fill="#4f6f8c"/><path d="M26 92H36V194H26Z" fill="#3f5a74"/>${ln('M31 102H26M31 126H26M31 158H26M31 182H26M31 98V188', '#e8d9b8', 1.6)}<rect x="48" y="100" width="28" height="64" fill="#f3e6c8"/>
    ${T(62, 120, 'こ', 15)}${T(62, 138, 'じ', 15)}${T(62, 156, 'き', 15)}${tag(56, 74, '712ねん', null, null, 13)}
    ${tag(180, 60, 'できたばかりの くに', 180, 94, 12)}${T(160, 232, '「くらげなす ただよへる」', 14.5, WHITE)}`);

  add('jfw-nobone', '320 232', 'クラゲは むかしから ほねの ない ものの たとえ', `
    ${bg(232, '#5b93b3')}<path d="M0 0H320V40Q240 58 160 44T0 54Z" fill="#7fb0c9"/><path d="M70 0L30 232H84L110 0ZM230 0L240 232H296L262 0Z" fill="#8fbdd2" opacity=".3"/>
    <path d="M0 186Q90 172 170 182T320 176V232H0Z" fill="#d6bf92"/><path d="M0 204Q90 194 180 202T320 198V232H0Z" fill="#c4a876"/>
    ${ln('M18 190Q10 170 20 154T16 128M30 190Q26 176 32 164M302 184Q310 164 300 150T306 128', '#5f9f7f', 5)}
    ${at(92, 98, 0.62, moon(0.9), -8)}
    <path d="M176 96C190 66 240 62 268 92L296 72Q290 96 298 120L268 102C240 132 190 126 176 96Z" fill="#d9e8ee" /><path d="M176 96C190 126 240 132 268 102L298 120Q292 108 292 97L268 97Z" fill="#b5ccd8"/><path d="M216 70Q232 54 248 74Z" fill="#b5ccd8"/>
    ${ln('M204 97H270M216 84L222 97L216 110M228 80L234 97L228 114M240 80L246 97L240 114M252 84L258 97L252 110M270 97L286 84M270 97L286 110', '#fffaf0', 4)}<path d="M180 96C186 84 198 80 206 84Q210 97 206 110C198 112 186 108 180 96Z" fill="#fffaf0"/><circle cx="194" cy="93" r="3.600" fill="${INK}"/>
    ${dots('#dcebee', [[150, 60, 3], [156, 48, 2], [30, 80, 2.5]], 0.7)}
    ${tag(92, 28, 'ほねが ない', 92, 60, 13)}${tag(246, 150, 'ほねが ある', 240, 97, 13)}${T(160, 222, 'ほねの ない ものの たとえ', 14.5)}`);

  add('jfw-suibo', '320 240', '「すいぼ（みずの はは）」は、クラゲの ちゅうごくでの なまえ', `
    ${bg(240, '#d9c7a6')}<rect y="190" width="320" height="50" fill="#9a6d4c"/><rect y="190" width="320" height="5" fill="#b5855f"/>
    <rect x="14" y="20" width="292" height="152" fill="#a84c39"/><rect x="22" y="26" width="276" height="140" fill="#f1e6cb"/><rect x="6" y="14" width="308" height="9" rx="4.500" fill="#6d4a35"/><rect x="6" y="168" width="308" height="9" rx="4.500" fill="#6d4a35"/>
    <path d="M22 138L50 104L66 124L88 92L122 138ZM196 138L236 100L258 122L280 104L298 126V138Z" fill="#cfd3bd" opacity=".7"/><path d="M22 138Q90 130 160 138T298 136V166H22Z" fill="#b9d3d6"/>
    <circle cx="66" cy="84" r="34" fill="#cde2e8"/>${drop(66, 80, 13)}${ln('M62 86Q63 91 67 92', '#cde2e8', 2.4)}
    <circle cx="154" cy="84" r="34" fill="#edc9c4"/>${person(146, 112, 1.1, { long: true, top: '#8f5f8c', bottom: '#754a74' })}${person(170, 112, 0.72, { top: '#e5b844' })}
    ${ln('M104 84H116M110 78V90', '#7a5a44', 4)}${arrow(212, 84, 90, 14, '#c97f3e', 7)}
    ${at(256, 78, 0.42, moon())}
    ${tag(66, 136, 'みず', null, null, 13)}${tag(154, 136, 'はは', null, null, 13)}${tag(256, 144, 'クラゲ', null, null, 13)}
    ${tag(160, 38, 'ちゅうごくの なまえ', null, null, 12)}${T(160, 220, '「みずの はは」と かく', 14.5, WHITE)}`);

  add('jfw-umitsuki', '320 256', '「うみの つき」は、うみに うつった つきに にて いる ことから。918ねんごろの くすりの ほんに でて くる', `
    ${bg(256, '#2f3f63')}${dots('#e9e3c8', [[26, 24, 1.5], [150, 18, 1.8], [196, 44, 1.3], [250, 20, 1.6], [300, 46, 1.4], [44, 52, 1.2]])}
    <circle cx="94" cy="36" r="30" fill="#f2e2a0" opacity=".2"/><circle cx="94" cy="36" r="21" fill="#f0e2a8"/><path d="M103 17A21 21 0 0 1 80 52A24 24 0 0 0 103 17Z" fill="#d9c884"/>
    <path d="M210 74Q240 54 274 62T320 58V80H200Z" fill="#26365a"/><rect y="74" width="320" height="182" fill="#335d80"/><path d="M0 110Q80 100 160 110T320 108V256H0Z" fill="#2b5074"/>
    <circle cx="94" cy="142" r="48" fill="#f2e2a0" opacity=".12"/><path d="M94 104C112 104 124 112 129 122H124C131 130 134 138 132 146H127C126 160 116 172 100 180C82 180 66 170 61 158H66C57 148 55 138 58 128H63C68 112 80 104 94 104Z" fill="#f0e2a8"/>${ln('M60 124H88M96 140H132M58 154H84M100 166H126', '#2b5074', 3)}
    ${at(226, 142, 0.95, top('#f0efda', '#c9d3cb'))}
    ${ln('M10 96h22M276 92h26M150 118h20M10 176h24M288 176h22M148 172h18', '#7fa9c2', 2.4)}
    <path d="M0 210H320V256H0Z" fill="#7a5a44"/><rect y="210" width="320" height="5" fill="#94705a"/>${ln('M0 236H320', '#694c39', 1.6)}
    <path d="M20 200L68 194L74 240L26 246Z" fill="#5d7f5a"/><path d="M20 200L28 199L34 245L26 246Z" fill="#48664a"/><path d="M38 203L56 201L59 224L41 226Z" fill="#f3e6c8"/>${ln('M44 207L46 221M51 206L53 220', '#7a5a44', 2)}
    ${tag(94, 92, 'うつった つき', 94, 114, 12)}${tag(226, 84, 'クラゲ', 226, 106, 12)}
    ${T(196, 230, 'うみの つきに にて いる', 13.5, WHITE)}${T(196, 248, '918ねんごろの くすりの ほんにも', 11.5, '#f3e6c8')}`);

  const vert = (x, y, s, z, d) => [...s].map((c, i) => T(x, y + i * d, c, z)).join('');
  add('jfw-kigo', '320 240', 'はいくでは「くらげ」は なつの きご', `
    ${bg(240, '#8ec5dc')}${sun(44, 40, 17)}<path d="M96 104C86 88 100 78 108 80C104 60 126 50 138 58C148 38 178 44 178 62C194 58 206 72 198 84C212 86 214 100 206 104Z" fill="${WHITE}"/><path d="M96 104C100 92 118 94 124 98C136 88 152 90 158 98C172 88 192 92 206 104Z" fill="#d6e6ee"/>
    <rect y="104" width="320" height="100" fill="#4f95b5"/><path d="M0 104H320V122Q240 132 160 122T0 124Z" fill="#6fb0ca"/>
    ${ln('M30 116h30M120 114h26M176 132h22M24 142h18', '#dcebee', 2.6)}
    <path d="M0 196Q100 180 200 198T320 192V240H0Z" fill="#ecd9ac"/>${ln('M0 196Q100 180 200 198T320 192', WHITE, 5, ' opacity=".8"')}
    ${at(82, 140, 0.44, moon(0.8), -6)}${at(172, 152, 0.28, moon(), 8)}
    <rect x="226" y="0" width="94" height="14" fill="#8a6449"/><rect x="226" y="10" width="94" height="4" fill="#6d4a35"/>${ln('M264 14V26', '#a84c39', 2)}
    <path d="M238 28H291V186H238Z" fill="#2a2924" opacity=".14"/><path d="M236 26H288V182H236Z" fill="#f6ead0"/><path d="M236 26H288V44H236ZM236 164H288V182H236Z" fill="#c5b4d8"/><circle cx="262" cy="32" r="2" fill="#7a5a44"/>
    ${vert(275, 68, 'くらげ', 15, 18)}${ln('M275 114q-3 8 0 14t0 14M256 66q3 8 0 14t0 14t0 14t0 14M245 84q-3 8 0 14t0 14t0 14t0 14', '#6b6358', 2.4)}
    ${T(160, 226, 'くらげは なつの きご', 15)}`);

  add('jfw-jelly', '320 226', 'えいごの ジェリーフィッシュは、ジェリー（ゼリー）と フィッシュ（さかな）を あわせた ことば。1796ねんから', `
    ${bg(226, '#f0dfc6')}<path d="M0 0H320V84H0Z" fill="#c9dcd6"/><g fill="#d9e8e2"><rect x="20" width="20" height="84"/><rect x="60" width="20" height="84"/><rect x="100" width="20" height="84"/><rect x="140" width="20" height="84"/><rect x="180" width="20" height="84"/><rect x="220" width="20" height="84"/><rect x="260" width="20" height="84"/><rect x="300" width="20" height="84"/></g>
    <rect y="110" width="320" height="116" fill="#d3a274"/><rect y="110" width="320" height="5" fill="#e3bd95"/>
    ${shadow(56, 138, 44)}<ellipse cx="54" cy="132" rx="43" ry="10" fill="#cfd9dc"/><ellipse cx="54" cy="130" rx="41" ry="8.500" fill="${WHITE}"/>
    <path d="M28 128Q32 100 38 86Q54 78 70 86Q76 100 80 128Q54 136 28 128Z" fill="#e07a68"/><path d="M62 83L70 86Q76 100 80 128Q70 131 60 131.500Q66 106 62 83Z" fill="#c9634e"/><ellipse cx="54" cy="86" rx="16" ry="4.500" fill="#f0a596"/>${ln('M40 95L36 120', '#f7c6ba', 4)}
    ${shadow(158, 138, 46)}<ellipse cx="156" cy="132" rx="46" ry="10" fill="#5284aa"/><ellipse cx="156" cy="130" rx="43" ry="8.500" fill="#a9cfe0"/>
    <path d="M116 118C128 100 158 98 176 114L194 102Q190 116 196 128L176 122C158 134 128 132 116 118Z" fill="#6a98bd"/><path d="M116 118C128 132 158 134 176 122L196 128Q192 122 192 116L170 117Q144 126 116 118Z" fill="#cde2e8"/><path d="M144 103Q154 92 164 106Z" fill="#4f7fa8"/>${ln('M134 108Q140 117 134 126', '#4f7fa8', 2)}<circle cx="126" cy="114" r="2.400" fill="${INK}"/>
    ${shadow(262, 142, 44)}<rect x="220" y="54" width="84" height="86" rx="7" fill="#dcebee"/><path d="M224 64H300V130Q300 136 294 136H230Q224 136 224 130Z" fill="#5b93b3"/><path d="M224 64H300V69H224Z" fill="#8fbdd2"/>${at(262, 98, 0.32, moon(0.85))}${ln('M229 76V116', WHITE, 3, ' opacity=".6"')}
    ${ln('M96 108H108M102 102V114', '#a84c39', 4)}${ln('M202 104H214M202 112H214', '#a84c39', 4)}
    ${tag(54, 162, 'ゼリー', null, null, 13)}${tag(156, 162, 'さかな', null, null, 13)}${tag(262, 162, 'クラゲ', null, null, 13)}
    ${T(160, 204, 'ジェリーフィッシュ（1796ねんから）', 14)}`);

  add('jfw-medusa', '320 262', 'メデューサは 1758ねんに リンネが なかまの なまえに つかった。ながい しょくしゅから', `
    ${bg(262, '#dcc9a4')}<path d="M20 60H126V74H20Z" fill="#9a6d4c"/><g><path d="M26 28H36V60H26ZM48 24H60V60H48Z" fill="#5f7f6c"/><path d="M36 32H48V60H36ZM88 30H99V60H88Z" fill="#a84c39"/><path d="M60 34H69V60H60ZM99 26H110V60H99Z" fill="#4f6f8c"/></g>
    <path d="M154 0H320V262H154Z" fill="#3f6f96"/><path d="M154 0H320V44Q280 58 236 48T154 54Z" fill="#5284aa"/><path d="M220 0L190 226H240L256 0Z" fill="#6a98bd" opacity=".3"/><path d="M150 0H158V226H150Z" fill="#9a6d4c"/>
    ${[-38, -30, -22, -14, -6, 6, 14, 22, 30, 38].map((x, i) => ln(`M${238 + x} 98q${i % 2 ? 9 : -9} 26 0 50t${i % 2 ? 3 : -3} ${40 + (i * 7) % 16}`, i % 2 ? '#d6e9f0' : '#b3cfdf', 2.4)).join('')}
    ${at(238, 88, 0.6, `<path d="M-14 20C-26 48 -4 66 -14 100L-6 104C6 72 -10 50 -2 22ZM6 22C-2 50 16 66 8 98L16 100C26 66 8 50 18 20Z" fill="#eaf4f6"/><path d="${BELL}" fill="#d3e7ee"/><path d="M52 -57C74 -42 88 -18 88 12Q77 32 63 18Q50 38 33 22Q16 40 0 24C44 20 68 -18 52 -57Z" fill="#a9c9da"/>${ln('M-70 -14Q-60 -44 -30 -56', WHITE, 8)}`)}
    ${person(76, 204, 2, { hair: '#efeae0', long: true, top: '#7a5a44', legs: false, arm: '<path d="M-6 -21L-10 -13L-4 -9M6 -21L11 -14L15 -13" stroke="#694c39" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="16.500" cy="-13" r="1.900" fill="#f3cfae"/><path d="M-2.500 -24H2.500L1.500 -17H-1.500Z" fill="#fffdf8"/><path d="M15.500 -11L20 -24C24 -28 24 -20 20.500 -17Z" fill="#dfe6e8"/>' })}
    <rect y="186" width="154" height="40" fill="#8a6449"/><rect y="186" width="154" height="6" fill="#a97f60"/><path d="M68 190L78 176L104 180L128 175L136 189L104 194Z" fill="#fbf4e2"/>${ln('M84 181L99 184M82 185L98 188M110 184L124 181M110 188L127 185', '#a89a7c', 1.6)}
    <rect y="226" width="320" height="36" fill="#c4a876"/>
    ${tag(76, 94, '1758ねん', null, null, 13)}${tag(120, 122, 'リンネ', 92, 144, 12)}${tag(238, 212, 'ながい しょくしゅ', 224, 178, 12)}${T(160, 249, 'メデューサ（まもる ひと）', 14)}`);

  add('jfw-eboshi', '320 256', 'カツオノエボシは、はつガツオの きせつに あらわれ、うきぶくろが えぼしに にて いる ことから', `
    ${bg(256, '#c7e0e4')}${cloud(172, 28, 1)}<path d="M96 104Q150 86 210 96T320 92V120H90Z" fill="#a3c4b0"/>
    <rect y="112" width="320" height="144" fill="#5b9fc0"/><path d="M0 156Q80 146 160 156T320 154V256H0Z" fill="#4684a8"/><path d="M0 206Q80 196 160 206T320 204V256H0Z" fill="#386e92"/>
    <path d="M0 122Q50 112 96 126Q110 140 92 160Q60 172 0 170Z" fill="#dcc593"/><path d="M0 150Q50 162 92 160Q60 172 0 170Z" fill="#c4a876"/>
    ${shadow(50, 146, 24)}${person(50, 146, 1.75, { hair: '#3d3a38', top: '#8f83bf', bottom: '#6d619c', arm: '<path d="M-6 -23L-14 -13L-11 -9L-4 -14M6 -23L14 -13L11 -9L4 -14" fill="#a097cc"/><circle cx="-11.500" cy="-9" r="1.800" fill="#f3cfae"/><circle cx="11.500" cy="-9" r="1.800" fill="#f3cfae"/>' })}
    <path d="M35 81Q35 50 48 33Q58 26 64 38C70 52 67 70 66 81Q50 74 35 81Z" fill="#3d3a38"/><path d="M56 31Q61 31 64 38C70 52 67 70 66 81L58 78Q64 52 56 31Z" fill="#57524e"/>
    ${ln('M190 122q-8 22 1 44t-4 34M202 124q9 24 0 44t5 24M214 124q-7 20 2 40t-3 38M226 123q9 22 1 42t4 26', '#6f63b0', 2.6)}<path d="M182 118H236Q234 134 222 130Q214 138 206 130Q196 138 182 118Z" fill="#4f6fb5"/>
    <path d="M172 118C178 96 194 72 212 70C226 74 228 92 246 112Q248 120 238 121H180Q172 122 172 118Z" fill="#9fc0ea"/><path d="M212 70C226 74 228 92 246 112Q248 120 238 121H214Q226 100 212 70Z" fill="#7d9fd6"/>${ln('M180 104C188 88 198 76 212 70C222 74 226 84 230 92', '#d8a6c8', 4)}${ln('M190 108Q196 96 202 90', WHITE, 4)}
    ${ln('M148 120q8 -5 16 0M252 124q8 -5 16 0t16 0M116 126q8 -4 16 0', '#dcebee', 2.6)}
    <path d="M36 196C58 172 108 172 134 192L154 176Q148 196 156 214L134 200C108 218 58 218 36 196Z" fill="#3f5f86"/><path d="M36 196C58 218 108 218 134 200L130 196Q84 200 36 196Z" fill="#dfe8ec"/>${ln('M66 204Q96 208 122 202M72 209Q94 212 112 208', '#5d7690', 2)}<path d="M82 177L92 164L98 178ZM88 214L94 222L100 213Z" fill="#2f4a6c"/>${ln('M58 184Q64 196 58 208', '#2f4a6c', 2)}<circle cx="48" cy="193" r="3" fill="${WHITE}"/><circle cx="48" cy="193" r="1.600" fill="${INK}"/>
    ${tag(112, 44, 'えぼし', 64, 50, 12.5)}${tag(274, 66, 'うきぶくろ', 224, 88, 12)}${tag(262, 178, 'カツオノエボシ', 229, 158, 11.5)}${tag(186, 220, 'はつガツオ', 134, 197, 12)}
    ${T(160, 247, 'えぼしに にて、カツオの きせつに', 13, WHITE)}`);

  add('jfw-look', '320 240', 'みずに うつる つきと、すいぞくかんの ミズクラゲの まるい かさを くらべる', `
    ${bg(240, '#2f3f63')}${dots('#e9e3c8', [[20, 22, 1.5], [72, 40, 1.3], [146, 26, 1.5]])}<circle cx="104" cy="32" r="15" fill="#f0e2a8"/><path d="M111 19A15 15 0 0 1 94 43A17 17 0 0 0 111 19Z" fill="#d9c884"/>
    <path d="M0 78Q80 66 160 76V204H0Z" fill="#48664a"/><ellipse cx="96" cy="124" rx="58" ry="36" fill="#6d8a5c"/><ellipse cx="96" cy="124" rx="53" ry="32" fill="#2b5074"/>
    <circle cx="104" cy="124" r="21" fill="#f0e2a8"/>${ln('M80 119H100M108 130H128M88 137H100', '#2b5074', 2.6)}${ln('M54 122h12M62 138h12M134 112h8', '#7fa9c2', 2.2)}
    ${person(20, 178, 1.35, { top: '#6a98bd' })}${person(46, 180, 0.95, { top: '#e5b844', bottom: '#c9634e' })}
    <path d="M160 0H320V204H160Z" fill="#54708a"/><rect x="172" y="22" width="138" height="136" rx="8" fill="#3a5068"/><rect x="178" y="28" width="126" height="124" rx="5" fill="#4f8fb8"/><path d="M200 28L190 152H222L224 28Z" fill="#8fbdd2" opacity=".35"/>
    ${at(244, 84, 0.98, top())}${at(196, 134, 0.26, top())}${at(290, 46, 0.2, top())}
    <rect x="160" y="172" width="160" height="32" fill="#415a72"/><rect x="157" width="6" height="204" fill="${WHITE}"/>
    ${person(300, 202, 1, { long: true, top: '#5f9f7f' })}<rect y="203" width="320" height="37" fill="#c4a876"/>
    ${tag(108, 186, 'みずの つき', 104, 138, 12)}${tag(232, 176, 'ミズクラゲ', 244, 118, 12)}${T(160, 227, 'どこが にて いるかな', 14.5)}`);

  // ---------- たんぽぽ ----------
  const pol = (r, a) => `${f(r * Math.sin(a * Math.PI / 180))} ${f(-r * Math.cos(a * Math.PI / 180))}`;
  // ぜつじょうかの わ。さきは ギザギザ
  const ring = (n, r0, r1, w, off = 0, a0 = 0, a1 = 360) => [...Array(n)].map((_, i) => { const a = a0 + off + (a1 - a0) * i / (a1 - a0 === 360 ? n : n - 1), r = r1 * (i % 2 ? 1 : 0.95); return `M${pol(r0, a - w * .5)}L${pol(r, a - w)}L${pol(r * .93, a - w * .4)}L${pol(r * 1.01, a)}L${pol(r * .93, a + w * .4)}L${pol(r, a + w)}L${pol(r0, a + w * .5)}Z`; }).join('');
  const Y = ['#d19a30', '#e2b13c', '#efc650', '#f6d873'];
  // うえから みた はな（はんけい 50）。half：まんなかが まだ とじて いる
  const face = half => `<circle r="36" fill="#c98f2c"/><path d="${ring(22, 14, 50, 7)}" fill="${Y[0]}"/><path d="${ring(20, 12, 41, 7.5, 8)}" fill="${Y[1]}"/>` + (half
    ? `<circle r="25" fill="#b98327"/><circle r="23" fill="#c9a03c"/><path d="${[[0, 1], [9, 6], [17, 11]].map(([r, n]) => [...Array(n)].map((_, i) => { const [x, y] = pol(r, i * 360 / n + r * 3).split(' '); return `M${f(+x - 3)} ${y}a3 3.500 0 1 0 6 0a3 3.500 0 1 0 -6 0`; }).join('')).join('')}" fill="#dcb84c"/>`
    : `<path d="${ring(17, 8, 32, 9, 4)}" fill="${Y[2]}"/><path d="${ring(12, 3, 21, 12)}" fill="${Y[3]}"/><path d="${ring(7, 0, 11, 16, 9)}" fill="${Y[2]}"/>${dots('#c98f2c', [[0, 0, 1.6], [12, 7, 1.2], [-10, 9, 1.2], [-3, -14, 1.2], [9, -11, 1.2], [-14, -4, 1.2], [4, 15, 1.2]])}`);
  // そうほう（はなの したの みどり）
  const cup = `<path d="M-15 -4C-15 14 -9 22 0 22S15 14 15 -4Z" fill="#74a45c"/><path d="M4 -4H15C15 14 9 22 0 22Q8 12 4 -4Z" fill="#5b8c48"/><path d="M-15 2C-13 16 -8 20 -3 21L-6 8ZM15 2C13 16 8 20 3 21L6 8ZM-5 6L0 21L5 6Z" fill="#8fbf72"/>`;
  // よこから みた はな。はんけい 46
  const side = `<path d="${ring(17, 6, 46, 6.5, 0, -92, 92)}" fill="${Y[0]}"/><path d="${ring(14, 6, 38, 7, 0, -80, 80)}" fill="${Y[1]}"/><path d="${ring(10, 4, 29, 8, 0, -62, 62)}" fill="${Y[2]}"/>${cup}`;
  // とじた はな
  const shut = `<path d="M-9 -22L-7 -38L-4 -33L-2 -41L1 -34L4 -40L6 -32L9 -35L9 -20Z" fill="${Y[1]}"/><path d="M2 -20L4 -40L6 -32L9 -35L9 -20Z" fill="${Y[0]}"/><path d="M-10 -26C-17 -8 -15 20 0 22C15 20 17 -8 10 -26L6 -21L3 -28L0 -21L-4 -28L-6 -21Z" fill="#74a45c"/><path d="M3 -28L6 -21L10 -26C17 -8 15 20 0 22C9 10 8 -10 3 -28Z" fill="#5b8c48"/><path d="M-14 2C-13 16 -8 20 -3 21L-6 6ZM14 2C13 16 8 20 3 21L6 6ZM-5 5L0 21L5 5Z" fill="#8fbf72"/>${ln('M-5 -18Q-7 -6 -5 2M1 -16V2', '#5b8c48', 1.4)}`;
  const LF = 'M0 0L18 -10L16 -20L34 -20L34 -32L52 -28L54 -40L78 -42L92 -34L84 -24L66 -18L62 -10L46 -10L40 0L24 -2Z';
  const leaves = (x, y, s) => at(x, y, s, `<path d="${LF}" fill="#5f974f"/><path transform="scale(-1 1)" d="${LF}" fill="#528a45"/><path transform="rotate(26)" d="${LF}" fill="#6ba55a"/><path transform="scale(-1 1) rotate(26)" d="${LF}" fill="#5f974f"/>`);
  const stem = (x, y, y2, w = 7) => ln(`M${x} ${y}V${y2}`, '#8fb573', w) + ln(`M${x + w * .25} ${y}V${y2}`, '#7fa565', w * .5);
  const field = (h, y, sky = '#a9d3df', a = '#a3c77f', b = '#86b065') => `${bg(h, sky)}<path d="M0 ${y}Q90 ${y - 14} 180 ${y - 4}T320 ${y - 10}V${h}H0Z" fill="${a}"/><path d="M0 ${y + 30}Q90 ${y + 20} 190 ${y + 27}T320 ${y + 22}V${h}H0Z" fill="${b}"/>`;
  // 1つの しょうか。ねもとの しぼうが (0,0)、たかさ 100
  const floret = (parts = true) => `${parts ? ln('M0 -10L-17 -34M0 -10L-11 -39M0 -10L-5 -41M0 -10L5 -41M0 -10L11 -39M0 -10L17 -34', WHITE, 1.8) : ''}<path d="M-3.500 -10L-4 -38C-10 -54 -11 -78 -9 -98L-5.500 -92L-3 -100L0 -93L3 -100L5.500 -92L9 -98C11 -78 10 -54 4 -38L3.500 -10Z" fill="${Y[2]}"/><path d="M1 -93L3 -100L5.500 -92L9 -98C11 -78 10 -54 4 -38L3.500 -10H.5C1 -40 5 -60 1 -93Z" fill="${Y[1]}"/><path d="M-4 -12H4L5 -2Q4 8 0 9T-5 -2Z" fill="#e8dcae"/><path d="M1 -12H4L5 -2Q4 8 0 9Q3 0 1 -12Z" fill="#cdbd85"/>`;

  add('df-head', '320 250', 'きいろい はんきゅうの ぶぶんは、ちいさな はな（しょうか）が たくさん あつまった「とうか」', `
    ${field(250, 176)}${cloud(268, 34, 1)}
    ${stem(112, 142, 236, 12)}${leaves(112, 228, 0.9)}
    ${at(112, 122, 1.9, side)}
    ${at(246, 170, 0.92, floret(), 14)}${ln('M188 112Q208 98 226 104', WHITE, 3, ' stroke-dasharray="5 5"')}${next(226, 105, WHITE)}
    ${ln('M22 26V20H202V26', WHITE, 3)}${tag(112, 20, 'とうか', null, null, 14)}
    ${tag(258, 194, 'ちいさな はな', 246, 168, 12.5)}${T(258, 220, '（しょうか）', 12.5)}`);

  // 1まい＝10こ
  const pet = (x, y, c) => `<path d="M${x + 1} ${y + 17}L${x - .5} ${y + 2}L${x + 1.7} ${y + 4}L${x + 3.3} ${y}L${x + 5} ${y + 4}L${x + 7} ${y + 2}L${x + 5.6} ${y + 17}Z" fill="${c}"/>`;
  const bar = (y, n, faint = 0) => [...Array(n)].map((_, i) => pet(98 + i * 10, y, i >= n - faint ? '#f6e3a4' : i % 2 ? Y[0] : Y[1])).join('');
  add('df-count', '320 256', 'ひとつの とうかの しょうかの かず。はくぶつかんで かぞえると やく 150こ。セイヨウタンポポは 200こを こえ、にほんの たんぽぽは 60から 120こ', `
    <defs><g id="f-df-count-x">${face(false)}</g></defs>${bg(256, '#7fa865')}<path d="M0 78H320V146H0Z" fill="#74a05c"/><path d="M0 214H320V256H0Z" fill="#a9c98a"/>
    ${[44, 112, 180].map((y, i) => `${at(46, y + 4, [.5, .55, .62][i] * 1.02, '<circle cx="3" cy="4" r="47" fill="#2a2924" opacity=".15"/>')}<use href="#f-df-count-x" transform="translate(46 ${y}) scale(${[.5, .55, .62][i]})"/>`).join('')}
    ${bar(40, 12, 6)}${bar(108, 15)}${bar(176, 20)}${arrow(312, 185, 90, 7, WHITE, 5.5)}
    <path d="M96 60H158M96 128H248M96 196H298" stroke="${WHITE}" stroke-width="2" opacity=".6"/>
    ${tag(136, 24, 'にほんの', null, null, 12)}${T(222, 54, '60〜120こ', 14.5, WHITE, 'start', 700)}
    ${tag(148, 92, 'かぞえた れい', null, null, 12)}${T(250, 122, 'やく150こ', 13.5, WHITE, 'start', 700)}
    ${tag(136, 160, 'セイヨウ', null, null, 12)}${T(180, 165, '200こ いじょう', 14.5, WHITE, 'start', 700)}
    ${pet(18, 226, Y[1])}${T(28, 240, '＝10こ', 12, '', 'start')}${T(194, 240, 'ひとつの はなの なかの かず', 13)}`);

  add('df-ligule', '320 250', 'はなびらに みえる 1まいが、1つの しょうか。したの ような ほそながい はなびらの「ぜつじょうか」。たんぽぽや レタスは ぜつじょうかだけで できている', `
    <defs><g id="f-df-ligule-x"><path d="${ring(11, 4, 42, 10, 0, -88, 88)}" fill="${Y[2]}"/><path d="${ring(7, 4, 28, 10, 0, -55, 55)}" fill="${Y[3]}"/><path d="M-9 -4L-7 34H7L9 -4Z" fill="#5b8c48"/></g></defs>${field(250, 160, '#c4dfe0')}
    <circle cx="80" cy="106" r="76" fill="${WHITE}"/><circle cx="80" cy="106" r="71" fill="#b5d3d0"/>
    ${at(54, 164, 1.08, floret())}
    <circle cx="112" cy="92" r="24" fill="#f3cfae"/><path d="M87 92C84 72 98 64 112 64S140 72 137 92C132 80 122 78 112 78S92 80 87 92Z" fill="#5a4334"/><circle cx="104" cy="92" r="2.200" fill="${INK}"/><circle cx="120" cy="92" r="2.200" fill="${INK}"/><circle cx="98" cy="99" r="3.500" fill="#e3aab2"/><circle cx="126" cy="99" r="3.500" fill="#e3aab2"/><path d="M104 101H120Q119 107 112 107T104 101Z" fill="#a84c39"/><path d="M107.500 103H116.500V118Q116 123 112 123T107.500 118Z" fill="#e58a86"/>${ln('M112 105V117', '#c9635f', 1.4)}
    ${stem(196, 122, 212)}${leaves(196, 216, 0.42)}${at(196, 104, 0.82, side)}
    ${ln('M272 214C274 180 270 150 272 96M272 160L252 128M272 146L294 112M271 128L258 100M272 184L296 158', '#7fa565', 4)}<path d="M272 212C250 214 242 200 244 190C258 188 270 196 272 212ZM272 200C292 200 300 188 298 178C284 178 272 186 272 200Z" fill="#8fbf72"/>
    ${[[272, 90], [251, 122], [295, 106], [257, 95], [297, 152]].map(([x, y]) => `<use href="#f-df-ligule-x" transform="translate(${x} ${y}) scale(.36)"/>`).join('')}
    ${tag(90, 18, 'ぜつじょうか', 54, 74, 13)}${tag(122, 146, 'したの かたち', 112, 119, 11.5)}${tag(196, 42, 'たんぽぽ', 196, 72, 12)}${tag(278, 58, 'レタス', 272, 82, 12)}
    ${T(160, 240, 'どちらも ぜつじょうかだけ', 13.5)}`);

  add('df-floret', '320 270', 'ひとつの しょうかの なか。おしべと めしべが そろい、ねもとに たねの もとの「しぼう」、その うえの がくに あたる けが あとで わたげに なる', `
    ${field(270, 206, '#8fc0cc', '#8fb873', '#7ba75e')}
    <circle cx="160" cy="130" r="122" fill="#dcebe2" opacity=".55"/>
    ${ln('M156 208L112 150M156 208L122 140M156 208L134 134M156 208L146 130M156 208L166 130M156 208L178 134M156 208L190 140M156 208L200 150', WHITE, 3)}
    <path d="M148 206L147 146C152 110 162 70 176 20L184 30L190 16L197 28L205 16L210 29L220 22C216 70 196 116 166 148L164 206Z" fill="${Y[2]}"/><path d="M200 24L205 16L210 29L220 22C216 70 196 116 166 148L164 206H157L158 146C184 112 200 70 200 24Z" fill="${Y[1]}"/>${ln('M182 40C176 74 166 106 156 134M197 40C192 76 178 108 162 136', '#d19a30', 1.8)}
    ${ln('M152 140V84', '#c98f2c', 13)}${ln('M150 138V86', '#dba63c', 5)}${ln('M152 80V52M152 53C150 40 138 36 134 44M152 53C154 40 166 38 169 46', '#a87034', 4.5)}
    <path d="M146 204H166L169 226Q166 248 156 250T143 226Z" fill="#e8dcae"/><path d="M158 204H166L169 226Q166 248 156 250Q163 228 158 204Z" fill="#cdbd85"/>${ln('M150 214V234M156 212V240', '#bfae76', 1.8)}
    ${tag(74, 44, 'めしべ', 141, 39, 13)}${tag(62, 96, 'おしべの つつ', 148, 104, 12.5)}
    ${tag(248, 146, 'がくに あたる け', 199, 151, 12)}${tag(258, 172, 'あとで わたげに', null, null, 12)}${tag(242, 230, 'しぼう（たねの もと）', 164, 230, 12)}`);

  add('df-sunflower-same', '320 250', 'たんぽぽも ひまわりも、ちいさな はなが たくさん あつまって ひとつに みえる', `
    ${field(250, 178, '#a9d3df')}${sun(160, 34, 13)}${cloud(28, 32, 0.8)}
    ${stem(78, 150, 212, 9)}${leaves(78, 214, 0.72)}${at(78, 106, 1.06, face(false))}
    ${ln('M242 150V216', '#6b9a52', 12)}${ln('M245 150V216', '#5b8c48', 5)}<path d="M240 204C214 206 198 190 194 174C216 170 236 182 240 204ZM246 200C270 202 288 188 292 172C270 168 250 178 246 200Z" fill="#74a45c"/><path d="M240 204C228 190 212 180 194 174C198 190 214 206 240 204ZM246 200C258 188 274 178 292 172C288 188 270 202 246 200Z" fill="#5b8c48"/>
    <g transform="translate(242 96)"><path d="${[...Array(20)].map((_, i) => `M${pol(32, i * 18 - 7)}Q${pol(56, i * 18 - 9)} ${pol(66, i * 18)}Q${pol(56, i * 18 + 9)} ${pol(32, i * 18 + 7)}Z`).join('')}" fill="#dfa52e"/><path d="${[...Array(20)].map((_, i) => `M${pol(30, i * 18 + 3)}Q${pol(48, i * 18 + 2)} ${pol(57, i * 18 + 9)}Q${pol(48, i * 18 + 16)} ${pol(30, i * 18 + 15)}Z`).join('')}" fill="#f2c945"/><circle r="36" fill="#6b4630"/><circle cx="-1" cy="-1" r="33" fill="#7d553a"/>
    ${ln([...Array(70)].map((_, i) => `M${pol(3.9 * Math.sqrt(i + .5), i * 137.5)}h0`).join(''), '#a97a48', 3.6)}</g>
    ${T(161, 108, '＝', 26, INK, 'middle', 700)}
    ${tag(78, 192, 'たんぽぽ', null, null, 13)}${tag(242, 192, 'ひまわり', null, null, 13)}${T(160, 236, 'どちらも ちいさな はなの あつまり', 14)}`);

  add('df-day1', '320 240', '1にちめ。あさ ひが あたると そとがわの しょうかから じゅんに ひらき、まんなかの はんぶんほどを のこして さく。ゆうがた とじる', `
    <path d="M0 0H190V240H0Z" fill="#bfe0e6"/><path d="M190 0H320V240H190Z" fill="#eab58a"/><path d="M190 70Q260 60 320 72V170H190Z" fill="#f0c89c"/>
    ${sun(30, 34, 14)}<circle cx="296" cy="138" r="15" fill="#dd7a4c"/>
    <path d="M0 168Q100 154 190 164V240H0Z" fill="#a3c77f"/><path d="M190 150Q260 140 320 150V240H190Z" fill="#8a9a62"/><path d="M0 200Q100 192 190 198V240H0Z" fill="#8fb870"/><path d="M190 198Q260 192 320 198V240H190Z" fill="#788a54"/>
    ${stem(100, 140, 188, 9)}${leaves(100, 190, 0.62)}${at(100, 104, 1.22, face(true))}
    ${stem(256, 136, 188, 8)}${leaves(256, 190, 0.5)}${at(256, 116, 1.25, shut)}
    <rect x="187" width="6" height="240" fill="${WHITE}"/>
    ${tag(112, 20, 'まんなかは まだ', 100, 92, 12)}${tag(256, 20, '1にちめ', null, null, 13)}
    ${T(95, 216, 'あさ：', 13)}${T(95, 233, 'そとがわから ひらく', 13)}${T(256, 216, 'ゆうがた：', 13)}${T(256, 233, 'とじる', 13)}`);

  const col = (i, s) => at(107 * i + 53, 0, 1, s);
  add('df-day2', '320 262', '2にちめは まんなかまで ぜんぶ さいて ゆうがた とじる。3にちめには もう さかない', `
    <defs><g id="f-df-day2-x">${shut}</g><g id="f-df-day2-y">${face(true).split('<circle r="25"')[0]}</g></defs>${bg(262, '#bfe0e6')}<rect y="152" width="320" height="110" fill="#eab58a"/><path d="M214 0H320V262H214Z" fill="#c9dde0"/>
    <path d="M0 118Q100 108 214 116V152H0Z" fill="#a3c77f"/><path d="M0 222Q100 214 214 220V262H0Z" fill="#8a9a62"/><path d="M214 200Q270 192 320 200V262H214Z" fill="#8fb870"/>
    ${col(0, stem(0, 84, 150) + at(0, 78, 0.86, `<use href="#f-df-day2-y"/><circle r="25"${face(true).split('<circle r="25"')[1]}`))}${col(1, stem(0, 84, 150) + at(0, 78, 0.86, `<use href="#f-df-day2-y"/>${face(false).slice(face(true).split('<circle r="25"')[0].length)}`))}
    <rect y="150" width="214" height="4" fill="${WHITE}"/>
    ${col(0, stem(0, 206, 228, 6) + at(0, 194, 0.74, '<use href="#f-df-day2-x"/>'))}${col(1, stem(0, 206, 228, 6) + at(0, 194, 0.74, '<use href="#f-df-day2-x"/>'))}
    ${col(2, stem(0, 124, 210, 7) + leaves(0, 212, 0.44) + at(0, 108, 1, shut.replace(Y[1], '#c9a56a').replace(Y[0], '#b08d58')))}
    <path d="M105 0h4v262h-4zM212 0h4v262h-4z" fill="${WHITE}"/>
    ${[0, 1, 2].map(i => tag(107 * i + 53, 18, `${i + 1}にちめ`, null, null, 13)).join('')}
    ${tag(53, 136, 'はんぶん', null, null, 12)}${tag(160, 136, 'まんなかまで', null, null, 12)}
    ${T(53, 249, 'ゆうがた とじる', 11.5)}${T(160, 249, 'ゆうがた とじる', 11.5)}${T(267, 249, 'もう さかない', 13)}`);

  add('df-rain-closed', '320 230', 'くらい あめの ひは、ひるまでも はなを とじた まま', `
    ${bg(230, '#9fb0ba')}<path d="M0 0H320V34Q300 52 272 42Q244 60 212 44Q180 60 148 44Q112 60 84 42Q48 58 0 40Z" fill="#7f919d"/><path d="M0 0H320V16Q270 34 220 20Q150 38 90 20Q40 34 0 20Z" fill="#6f828f"/>
    ${tree(26, 150, 1.1, '#5d8a72')}${tree(296, 148, 1.3, '#557f69')}
    <path d="M0 150Q90 138 180 146T320 142V230H0Z" fill="#84a272"/><path d="M0 188Q90 178 190 186T320 182V230H0Z" fill="#6d8d5c"/>
    ${ln('M240 158V96', '#5d6c75', 5)}<circle cx="240" cy="82" r="20" fill="#5d6c75"/><circle cx="240" cy="82" r="16.500" fill="${WHITE}"/><path d="M240 68v3M240 93v3M226 82h3M251 82h3" stroke="#8d9ca4" stroke-width="2"/>${ln('M240 82V74M240 82V70', INK, 2.6)}
    ${stem(104, 126, 194, 9)}${leaves(104, 196, 0.8)}${at(104, 106, 1.45, shut)}
    ${stem(168, 158, 200, 7)}${leaves(168, 202, 0.45)}${at(168, 146, 0.9, shut, 5)}
    ${[[20, 70], [52, 88], [70, 60], [140, 66], [150, 104], [190, 74], [206, 118], [276, 80], [306, 104], [60, 140], [272, 130], [196, 158], [34, 176], [288, 176], [132, 156], [178, 104]].map(([x, y]) => drop(x, y, 3.2, 12, '#dbe8ee')).join('')}
    <ellipse cx="262" cy="196" rx="34" ry="6" fill="#a9c3cf"/><ellipse cx="256" cy="195" rx="10" ry="2.200" fill="none" stroke="#e3eef2" stroke-width="1.500"/>
    ${tag(284, 58, 'ひるでも', 257, 73, 12)}${T(160, 219, 'くらい あめの ひは とじた まま', 14, WHITE)}`);

  const bee = `<g fill="#dfeef2" opacity=".85"><path d="M4 -8C0 -26 14 -36 22 -28C26 -20 16 -10 4 -8Z"/><path d="M8 -7C16 -22 32 -24 34 -14C32 -6 20 -4 8 -7Z"/></g>${ln('M-6 7L-10 15M0 8L-2 17M6 7L8 16M-3 7L-5 13M3 8L4 14M9 6L13 13', '#4a3a30', 1.6)}<path d="M6 -7C18 -12 32 -6 36 3C28 12 14 12 6 7Z" fill="#edb944"/><path d="M14 -8.500Q19 0 14 9.500H18.500Q23 0 18.500 -9ZM24 -7Q28 1 24 8.500L28 7Q32 1 28 -5Z" fill="#4a3a30"/><circle r="9.500" fill="#c98f45"/><path d="M8 -5A9.500 9.500 0 0 1 -6 7.500Q6 6 8 -5Z" fill="#a87034"/><g fill="#f6efe0" opacity=".95"><path d="M-2 -9C-10 -26 -2 -36 5 -31C10 -24 6 -14 -2 -9Z"/><path d="M2 -8C4 -20 14 -26 18 -20C18 -13 10 -8 2 -8Z"/></g><circle cx="-12" cy="1" r="7" fill="#5a4334"/><circle cx="-14.500" cy="0" r="2.600" fill="#2a2420"/><circle cx="-15" cy="-1" r=".8" fill="${WHITE}"/>${ln('M-15 -5L-21 -11M-12 -6L-15 -13', '#4a3a30', 1.5)}${dots('#f6d873', [[7, 12, 3.4], [-4, 6, 1.6], [2, 5, 1.6], [-7, -3, 1.4]])}`;
  add('df-pollinated', '320 236', 'カンサイタンポポは、むしが かふんを はこんで じゅふんすると、2から3じかんで はなを とじる', `
    ${field(236, 162, '#b9dbe2')}${cloud(166, 26, 0.9)}
    ${stem(76, 136, 196, 8)}${leaves(76, 198, 0.7)}${at(76, 120, 1.2, side)}
    ${at(84, 56, 1.05, bee)}${ln('M128 44Q142 34 136 22T112 14', WHITE, 2.4, ' stroke-dasharray="4 5"')}
    ${stem(256, 134, 196, 8)}${leaves(256, 198, 0.6)}${at(256, 112, 1.3, shut)}
    <circle cx="182" cy="86" r="20" fill="#5d6c75"/><circle cx="182" cy="86" r="16.500" fill="${WHITE}"/><path d="M182 86V71A15 15 0 0 1 190 98.700Z" fill="#f2cf6b"/>${ln('M182 86V73M182 86L189 97', INK, 2.4)}
    ${arrow(208, 142, 90, 42, '#e09d62', 8)}
    ${tag(182, 120, '2〜3じかん', null, null, 12)}
    ${tag(76, 208, 'かふんが つく', null, null, 12.5)}${tag(256, 208, 'はなを とじる', null, null, 12.5)}${tag(262, 28, 'カンサイタンポポ', null, null, 11.5)}`);
})();
