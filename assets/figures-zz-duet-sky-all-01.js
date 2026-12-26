// 説明図：そらとけしき その1（おつきさま・そらの いろ・あめ）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
  const back = (id, h, stops) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect width="320" height="${h}" fill="url(#${id})"/>`;
  const stars = (c, l) => `<path d="${l.map(([x, y]) => `M${x} ${y}h.1`).join('')}" stroke="${c}" stroke-width="2.600" stroke-linecap="round"/>`;
  const moon = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ecd487"/><g fill="#d2b564"><circle cx="${x - r * 0.32}" cy="${y - r * 0.26}" r="${r * 0.24}"/><circle cx="${x + r * 0.34}" cy="${y + r * 0.1}" r="${r * 0.17}"/><circle cx="${x - r * 0.1}" cy="${y + r * 0.46}" r="${r * 0.2}"/></g>`;
  // うしろをむいた子
  const behind = (x, y, s, top, hair = '#5a4334') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="#4f6f8c"/><path d="M-4.600 -1h2.600M2 -1h2.600" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-6 -21.500L-8.600 -13.500M6 -21.500L8.600 -13.500" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/><path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/><circle cy="-31" r="8.400" fill="#f3cfae"/><path d="M-8.800 -31C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.800 -31C8.600 -26 5 -23.600 0 -23.600S-8.600 -26 -8.800 -31Z" fill="${hair}"/></g>`;
  // れきし：左に小さな絵、右に年と せつめい。col があれば 年を 左の らんに わける
  const history = (rows, col, year, line) => `<path d="M27 30V${rows.length * 41 - 12}" stroke="${line}" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/>${rows.map(([y, a, b, c, pic], i) => { const t = 7 + i * 41; return `<rect x="27" y="${t}" width="286" height="37" rx="11" fill="${WHITE}"/><circle cx="27" cy="${t + 18.5}" r="19.500" fill="${WHITE}"/><g transform="translate(27 ${t + 18.5})"><circle r="17" fill="${c}"/>${pic}</g><g class="lb">${T(53, t + (col ? 23 : 15.5), y, 13, year, 'start', 700)}${T(col || (60 + [...y].reduce((n, k) => n + (/\d/.test(k) ? 7.4 : 13), 0)).toFixed(1), t + 15.5, a, 12, '', 'start', col ? '' : 700)}${T(col || 53, t + 30.5, b, 12, '', 'start')}</g>`; }).join('')}`;

  // ---------- つきを しった ひとたち ----------
  add('moon-history', '320 338', 'つきのしりかたのうつりかわり。アナクサゴラス、レオナルド、ハリオットとガリレオ、リッチョーリ、にっぽんのかいれき、ルナ3ごう、アポロ11ごう、スリム', `${back('moon-history-s', 338, [[0, '#262b4b'], [1, '#5c5990']])}${stars('#fdf3cf', [[316, 40], [317, 120], [316, 205], [317, 290], [4, 48], [4, 214], [5, 330]])}${history([
    ['まえ5せいき', 'アナクサゴラス', 'つきは たいようの ひかりで ひかる', '#3f4674', '<circle cx="-9" cy="-6" r="5" fill="#f2c14c"/><path d="M-3 -3.500L1 -.5M-4.500 .5L-1 4" stroke="#f6dd8e" stroke-width="1.800" stroke-linecap="round"/><circle cx="7" cy="5" r="7" fill="#777ba0"/><path d="M11.500 -.4A7 7 0 0 0 1.600 9.500Q8 7 11.500 -.4Z" fill="#fbeeb8"/>'],
    ['1506ごろ', 'レオナルド', 'くらい ところが ほんのり ひかる わけ', '#3f4674', '<circle r="11" fill="#8688ab"/><circle cx="-3" cy="-3" r="2.400" fill="#7476a0"/><path d="M4.600 -10A11 11 0 1 1 -6 9.200A12.500 12.500 0 0 0 4.600 -10Z" fill="#fbeeb8"/>'],
    ['1609', 'ハリオット・ガリレオ', 'ぼうえんきょうで つきを みる', '#6f86b4', '<path d="M-2 4L-7 14M-1 4L5 14" stroke="#6b4c36" stroke-width="2.400" stroke-linecap="round"/><g transform="rotate(-32)"><path d="M-11 -2.500H-1V4H-11Z" fill="#a5743f"/><path d="M-1 -4H11V5.500H-1Z" fill="#cf9a55"/><path d="M-1 -4H11V-1H-1Z" fill="#e5b97c"/><path d="M11 -5H13.500V6.500H11Z" fill="#8a5c30"/></g><circle cx="10" cy="-9" r="3" fill="#fbeeb8"/>'],
    ['1651', 'リッチョーリ', '「しずかの うみ」などの なまえ', '#c9b184', '<path d="M-13 -9L-4 -11L4 -9L13 -11V9L4 11L-4 9L-13 11Z" fill="#f8ecd0"/><path d="M4 -9L13 -11V9L4 11Z" fill="#e8d6ae"/><circle r="8" fill="#ecd487"/><path d="M-5 -3q3 -4 6 -1q3 1 0 4q-4 2 -6 -3ZM2 3q4 -2 4 1q-2 3 -4 -1Z" fill="#8e9ab0"/>'],
    ['1873', 'にっぽんの こよみ', 'つきの こよみ → たいようの こよみ', '#cf8a7c', '<path d="M-14 -8H-1V9H-14Z" fill="#fffdf8"/><path d="M-14 -8H-1V-4H-14Z" fill="#59608e"/><path d="M-6 -1A4 4 0 1 0 -4.500 5A4.500 4.500 0 0 1 -6 -1Z" fill="#d9b64e"/><path d="M2 -8H14.500V9H2Z" fill="#fffdf8"/><path d="M2 -8H14.500V-4H2Z" fill="#b04235"/><circle cx="8.300" cy="2.500" r="3.400" fill="#e8894a"/>'],
    ['1959', 'ルナ3ごう', 'つきの うらがわの しゃしん', '#3a4069', '<path d="M17 0A17 17 0 0 1 -2 16.900Q-1 5 9 -1Q13 -2 17 0Z" fill="#c9c3b4"/><circle cx="8" cy="8" r="2.400" fill="#aaa496"/><circle cx="13" cy="4" r="1.500" fill="#aaa496"/><g transform="translate(-5 -5) rotate(35)"><path d="M-3 -10V-6M3 -10V-6M-3 10V6M3 10V6" stroke="#dfe5ea" stroke-width="1.400" stroke-linecap="round"/><rect x="-4.500" y="-7" width="9" height="14" rx="3.500" fill="#9fb0bd"/><path d="M0 -7h1q3.500 0 3.500 3.500v7q0 3.500 -3.500 3.500h-1Z" fill="#76899a"/><path d="M-4.500 -2H4.500V2H-4.500Z" fill="#3f6a96"/></g>'],
    ['1969', 'アポロ11ごう', 'ひとが つきに おりる', '#3a4069', '<path d="M-16 5.500Q0 1 16 5.500A17 17 0 0 1 -16 5.500Z" fill="#c9c3b4"/><rect x="-6" y="-3" width="12" height="11" rx="4" fill="#e6e8ea"/><path d="M-3 7V12M3 7V12" stroke="#d3d8dc" stroke-width="4" stroke-linecap="round"/><circle cy="-6" r="6.500" fill="#fffdf8"/><path d="M-4.200 -7.500Q0 -10.500 4.200 -7.500V-4.500Q0 -2 -4.200 -4.500Z" fill="#d9a94e"/>'],
    ['2024', 'スリム', 'ねらった ところに おりる', '#3a4069', '<path d="M-15 8Q0 3 15 8A17 17 0 0 1 -15 8Z" fill="#c9c3b4"/><ellipse cy="10" rx="9" ry="3" fill="none" stroke="#cf5a4a" stroke-width="1.800"/><ellipse cy="10" rx="3" ry="1.200" fill="#cf5a4a"/><path d="M-5 -1L-7 4M5 -1L7 4" stroke="#dfe5ea" stroke-width="1.600" stroke-linecap="round"/><path d="M-6 -10H6L7 -1H-7Z" fill="#d9a94e"/><path d="M1 -10H6L7 -1H2Z" fill="#b98836"/><path d="M-6 -12H6V-9H-6Z" fill="#3f6a96"/><path d="M-1.500 0L0 5L1.500 0Z" fill="#f6dd8e"/>'],
  ], 0, '#4b5a94', '#aeb0d6')}`);

  // ---------- ついてくる おつきさま ----------
  add('moon-follows-car', '320 226', 'よるの みちを くるまが はしる。まどの そとの きは うしろへ ながれて いくのに、そらの おつきさまは ずっと くるまの うえに いて、ついてくる みたいに みえる', `${back('moon-follows-car-s', 226, [[0, '#1f2745'], [0.75, '#555a8a']])}${stars('#eef0f6', [[20, 22], [96, 14], [250, 18], [300, 44], [312, 14], [148, 84], [18, 92], [278, 92]])}
    <circle cx="200" cy="50" r="33" fill="#ecd487" opacity=".16"/>${moon(200, 50, 23)}
    <path d="M128 50H154" stroke="#ecd487" stroke-width="3" stroke-dasharray="5 5" stroke-linecap="round"/>${arrow(174, 50, 90, 12, '#ecd487', 7)}
    <path d="M0 160L46 122L66 132L96 116L150 160ZM176 160L236 126L258 138L284 124L320 146V160Z" fill="#474b78"/><path d="M96 116L150 160H104L88 138ZM284 124L320 146V160H292Z" fill="#3d4169"/>
    <path d="M0 154Q90 146 180 154T320 152V226H0Z" fill="#3c6152"/><path d="M0 172H320V206H0Z" fill="#54586a"/><path d="M0 172H320V175H0Z" fill="#7b8093"/><path d="M4 199H320" stroke="#e9dcb0" stroke-width="3" stroke-dasharray="16 13"/><path d="M0 206H320V226H0Z" fill="#345548"/>
    <g opacity=".45" stroke="#cde2e8" stroke-width="2.500" stroke-linecap="round"><path d="M64 118H92M70 132H104M66 146H88M264 128H286M268 142H296"/></g>
    ${tree(46, 172, 1.7, '#4d8a6c')}${tree(246, 172, 1.45, '#3f7a5f')}
    ${arrow(12, 184, 270, 34, '#a9c9d6', 7)}
    ${shadow(178, 202, 58, 5, 0.3)}<path d="M244 178L320 168V200L244 186Z" fill="#f6e3a0" opacity=".35"/>
    <path d="M118 188V170Q119 162 128 160L144 157L160 136Q163 132 169 132H204Q211 132 215 138L228 157L238 160Q246 162 246 171V188Q246 194 240 194H124Q118 194 118 188Z" fill="#c9634e"/><path d="M118 178H246V188Q246 194 240 194H124Q118 194 118 188Z" fill="#a84b3b"/><path d="M154 157L166 141Q168 139 171 139H184V157Z" fill="#cfe3ea"/><path d="M190 139H202Q206 139 208 142L218 157H190Z" fill="#b4d0dc"/>
    <path d="M166 157Q166 151 173 151T180 157Z" fill="#6a98bd"/><circle cx="173" cy="147" r="6.500" fill="#f3cfae"/><path d="M166 147Q166 140 173 140T180 147Q174 143 166 147Z" fill="#5a4334"/><circle cx="175.500" cy="147" r="1" fill="${INK}"/>
    <rect x="238" y="166" width="9" height="7" rx="3" fill="#f6e3a0"/><rect x="117" y="167" width="6" height="8" rx="2" fill="#7f2f28"/>
    ${[146, 218].map(x => `<circle cx="${x}" cy="193" r="12" fill="#2f3138"/><circle cx="${x}" cy="193" r="5.500" fill="#c7cdd0"/>`).join('')}
    ${arrow(306, 184, 90, 28, '#ecb35e', 9)}
    ${tag(78, 50, 'ついてくる？', null, null, 13)}${tag(48, 216, 'うしろへ', null, null, 12)}${tag(286, 216, 'すすむ', null, null, 12)}`);

  // ---------- ひるは あおく、ゆうがたは あかい ----------
  add('sky-blue-sunset-red', '320 226', 'おひるのそらはあおく、ゆうがたのそらはあかい。おなじおひさまのひかりで、くうきのなかをとおるみちのりがちがう', `<defs><linearGradient id="sky-blue-sunset-red-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f9ccb"/><stop offset="1" stop-color="#cfe6ee"/></linearGradient><linearGradient id="sky-blue-sunset-red-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f6f9e"/><stop offset=".45" stop-color="#dd8a72"/><stop offset="1" stop-color="#f3c27c"/></linearGradient></defs>
    <rect width="160" height="226" fill="url(#sky-blue-sunset-red-a)"/><rect x="160" width="160" height="226" fill="url(#sky-blue-sunset-red-b)"/>
    ${sun(80, 34, 17)}<path d="M63 66L52 142H108L97 66Z" fill="#fff6d4" opacity=".4"/>${arrow(80, 124, 180, 56, '#fffdf8', 10)}
    <circle cx="188" cy="150" r="26" fill="#f0a25c" opacity=".45"/><circle cx="188" cy="150" r="19" fill="#d9573f"/><path d="M196 132Q250 112 320 116V152Q260 150 200 166Z" fill="#ffe3b5" opacity=".32"/>
    ${cloud(34, 88, 0.8)}${cloud(132, 74, 0.6)}<path d="M208 74h46M196 82h30M262 96h40" stroke="#f3b79c" stroke-width="6" stroke-linecap="round" opacity=".8"/>
    <path d="M0 172Q80 160 160 170V226H0Z" fill="#8cbf78"/><path d="M0 192Q80 184 160 190V226H0Z" fill="#74ab66"/><path d="M160 168Q240 158 320 168V226H160Z" fill="#7d8a5e"/><path d="M160 190Q240 182 320 190V226H160Z" fill="#66754e"/>
    ${arrow(272, 142, 84, 56, '#fffdf8', 10)}
    ${shadow(80, 193, 16)}${person(80, 194, 1.55, { top: '#e0b24c', bottom: '#4f6f8c' })}${shadow(294, 193, 16)}${person(294, 194, 1.55, { top: '#e0b24c', bottom: '#4f6f8c' })}
    <path d="M160 0V226" stroke="${WHITE}" stroke-width="4"/>
    ${tag(30, 20, 'ひる', null, null, 14)}${tag(212, 20, 'ゆうがた', null, null, 14)}${tag(80, 211, 'みじかい みちのり', null, null, 13)}${tag(240, 211, 'ながい みちのり', null, null, 13)}`);

  // ---------- おなじ あおぞらでも ----------
  add('sky-direction', '320 226', 'おなじあおぞらでも、まうえはこいあお、ちへいせんのちかくはしろっぽい。たいようのまわりはまぶしいしろ', `<defs><radialGradient id="sky-direction-g"><stop offset="0" stop-color="#fffdf2"/><stop offset=".45" stop-color="#fffdf2" stop-opacity=".8"/><stop offset="1" stop-color="#fffdf2" stop-opacity="0"/></radialGradient></defs>${back('sky-direction-s', 226, [[0, '#2f5a99'], [0.38, '#5f97cb'], [0.62, '#b9d7e6'], [0.78, '#f1f5f2']])}
    <circle cx="56" cy="92" r="60" fill="url(#sky-direction-g)"/><circle cx="56" cy="92" r="15" fill="#f6d666"/>
    <path d="M0 176Q34 160 74 172T150 170T236 172T320 166V200H0Z" fill="#b7cfc0"/><path d="M196 174V162H206V156H218V166H228V174ZM242 174V150H254V174ZM258 174V160H272V174Z" fill="#a9bccb"/>
    <path d="M0 182Q90 172 180 180T320 178V226H0Z" fill="#8cbf78"/><path d="M0 204Q110 194 200 202T320 200V226H0Z" fill="#74ab66"/>
    ${tree(292, 190, 1.2, '#5c9f72')}${tree(22, 194, 1.1, '#5c9f72')}
    ${shadow(150, 207, 18)}${behind(150, 208, 1.7, '#cf5a4a')}
    <path d="M150 128V54" stroke="${WHITE}" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/>${arrow(150, 40, 0, 12, WHITE, 8)}
    ${tag(210, 22, 'こい あお', 150, 22, 13)}${tag(262, 122, 'しろっぽい', 232, 146, 13)}${tag(64, 32, 'まぶしい しろ', 56, 68, 13)}`);

  // ---------- しろい くもと あめの くも ----------
  const fluff = (c, d, dk) => `<path d="M-46 22C-62 22 -64 0 -48 -4C-50 -22 -28 -32 -16 -22C-8 -44 28 -42 32 -18C50 -24 66 -2 56 10C54 20 48 22 42 22Z" fill="${c}"/><path d="M-46 22C-56 22 -60 13 -57 5C-46 14 -30 6 -22 12C-8 2 10 14 22 6C36 12 48 6 58 4C58 16 52 22 42 22Z" fill="${d}"/><path d="M-10 -22Q-2 -34 12 -32M-42 -8Q-41 -16 -33 -19" stroke="${dk}" stroke-width="4" stroke-linecap="round" fill="none"/>`;
  add('sky-cloud-white', '320 222', 'あおいそらにうかぶくもはしろい。あめのくもはくろっぽい', `${back('sky-cloud-white-s', 222, [[0, '#6ba6cf'], [1, '#cfe5ec']])}<path d="M170 0H320V190H196Q176 96 170 0Z" fill="#8fa3b3" opacity=".45"/>
    ${sun(26, 28, 13)}
    <path d="M0 182Q80 170 170 180T320 176V222H0Z" fill="#8cbf78"/><path d="M182 180Q250 174 320 176V222H190Z" fill="#72a570"/><path d="M0 204Q110 194 200 202T320 200V222H0Z" fill="#74ab66"/>
    <path d="${[[196, 118], [212, 128], [228, 118], [244, 130], [260, 118], [276, 128], [292, 116], [204, 146], [236, 148], [268, 146], [288, 144], [220, 158], [252, 162]].map(([x, y]) => `M${x} ${y}l-5 13`).join('')}" stroke="#5f8fb8" stroke-width="3" stroke-linecap="round"/>
    <g transform="translate(86 82) scale(1.12)">${fluff('#fffdf8', '#dde6ea', '#fff')}</g><g transform="translate(240 84) scale(1.16)">${fluff('#8b97a3', '#66737f', '#a5b0ba')}</g>
    ${tag(86, 130, 'しろい くも', null, null, 13)}${tag(240, 24, 'あめの くも', null, null, 13)}${tag(160, 207, 'おなじ みずの つぶなのに いろが ちがう', null, null, 13)}`);

  // ---------- ひが しずんだ あとの ひがしの そら ----------
  add('sky-after-sunset', '320 230', 'ひがしずんだあと、ひがしのそらのちへいせんのすぐうえにくらいあおのおび（ちきゅうのかげ）、そのうえにピンクのおび。まうえはこいあお', `${back('sky-after-sunset-s', 230, [[0, '#2f4f8c'], [0.3, '#6285b8'], [0.43, '#b9b4cf'], [0.5, '#e6a9b6'], [0.58, '#dc9fb0'], [0.635, '#7c85a6'], [0.7, '#566386'], [0.8, '#56638a']])}
    <path d="M0 172Q50 158 100 168T210 164T320 168V230H0Z" fill="#46605a"/><path d="M196 168v-9h9v-5h10v8h9v6ZM236 168v-14h9v14Z" fill="#3d4f59"/><g fill="#f3d789"><path d="M208 157h3v3h-3ZM239 157h3v3h-3Z"/></g>
    <path d="M0 184Q90 172 180 182T320 180V230H0Z" fill="#3f5a4b"/><path d="M0 206Q110 196 200 204T320 200V230H0Z" fill="#34493f"/>
    ${tree(28, 194, 1.5, '#3b6a55')}${tree(300, 192, 1.2, '#3b6a55')}
    ${shadow(120, 216, 20, 3, 0.3)}${behind(120, 217, 1.8, '#c9634e')}
    ${tag(94, 24, 'まうえは こい あお', null, null, 13)}${tag(252, 92, 'ピンクの おび', 190, 121, 13)}${tag(250, 140, 'ちきゅうの かげ', 172, 156, 13)}`);

  // ---------- そらの いろの れきし ----------
  const blues = ['#f2f6f7', '#d5e5ee', '#b3d0e3', '#8fb8d6', '#6b9fc8', '#4d84b5', '#38699c', '#2a4f80', '#213c63', '#1a2c48'];
  const seg = (i, n) => { const p = (r, a) => `${(Math.sin(a) * r).toFixed(1)} ${(-Math.cos(a) * r).toFixed(1)}`, a = i / n * 6.2832, b = (i + 1) / n * 6.2832; return `M${p(14, a)}A14 14 0 0 1 ${p(14, b)}L${p(7.500, b)}A7.500 7.500 0 0 0 ${p(7.500, a)}Z`; };
  add('sky-color-history', '320 380', 'そらのいろのれきし。1506から1510ねんごろダ・ヴィンチ、1666ねんニュートンのプリズム、1788ねんソシュールのあおさけい、1809ねんアラゴのへんこう、1869ねんティンダルのガラスのつつ、1871ねんレイリーのけいさん、1908から1910ねんにくうきのつぶだけであおいとわかり、1930ねんににほんでかんそくがはじまった。1953ねんハルバートのオゾンも', `${back('sky-color-history-s', 380, [[0, '#4d82b8'], [0.7, '#a9cfe2'], [1, '#e9b79c']])}${history([
    ['1506〜10', 'ダ・ヴィンチ「あおは', 'くうきの いろでは ない」', '#d9bd8c', '<path d="M-12 -8Q-6 -11 0 -8Q6 -11 12 -8V9Q6 6 0 9Q-6 6 -12 9Z" fill="#fbf2dc"/><path d="M0 -8Q6 -11 12 -8V9Q6 6 0 9Z" fill="#ecdcb8"/><path d="M-9 -4h6M-9 0h6M-9 4h5" stroke="#a5835a" stroke-width="1.500" stroke-linecap="round"/><path d="M3 6Q4 -6 13 -13Q13 -3 5 4Z" fill="#6a98bd"/>'],
    ['1666', 'ニュートン、プリズムで', 'ひかりを いろに わける', '#4a5170', '<path d="M-16 5L-4 0" stroke="#fffdf8" stroke-width="2.500"/><g stroke-width="2.200"><path d="M3 -2L15.500 -4" stroke="#cf5a4a"/><path d="M3 -.5L16 -1.500" stroke="#ecc452"/><path d="M3 1L16 1.500" stroke="#5aa57e"/><path d="M3 2.500L15.500 5" stroke="#5f9cc6"/><path d="M3 4L14 8.500" stroke="#8272b4"/></g><path d="M0 -10L10 8H-10Z" fill="#cfe3ea"/><path d="M0 -10L10 8H2Z" fill="#a9c9d8"/>'],
    ['1788', 'ソシュール「あおさけい」', 'で そらを はかる', '#efe4cc', blues.map((c, i) => `<path d="${seg(i, 10)}" fill="${c}"/>`).join('')],
    ['1809', 'アラゴ、そらの ひかりの', '「へんこう」に きづく', '#5f97c8', '<path d="M-9 -7V7M0 -9V9M9 -7V7" stroke="#fffdf8" stroke-width="2.200"/><path d="M-9 -11l-3.500 5h7ZM-9 11l-3.500 -5h7ZM0 -13l-3.500 5h7ZM0 13l-3.500 -5h7ZM9 -11l-3.500 5h7ZM9 11l-3.500 -5h7Z" fill="#fffdf8"/>'],
    ['1869', 'ティンダル、ガラスの', 'つつに あおぞらを つくる', '#56507a', '<path d="M-16 -4L-11 -1V1L-16 4Z" fill="#f6dd8e"/><rect x="-12" y="-5.500" width="24" height="11" rx="5" fill="#8fc3e2"/><rect x="-12" y="-5.500" width="24" height="4" rx="2" fill="#cfe8f3"/><path d="M-7 5.500V11M7 5.500V11M-10 11.500H10" stroke="#c49a6a" stroke-width="2.400" stroke-linecap="round"/>'],
    ['1871', 'レイリー、ちいさい つぶは', 'あおを よく ちらすと けいさん', '#e9f0f0', '<path d="M-15 0H-6" stroke="#ecc452" stroke-width="3" stroke-linecap="round"/><path d="M0 -6V-12M4.500 -4.500L9 -9M6 0H13M4.500 4.500L9 9M0 6V12M-4.500 -4.500L-8 -8M-4.500 4.500L-8 8" stroke="#3f7fb5" stroke-width="2.400" stroke-linecap="round"/><circle r="4" fill="#7c8a96"/><circle cx="-1.200" cy="-1.300" r="1.300" fill="#fffdf8"/>'],
    ['1908〜10', 'くうきの つぶ だけで', 'そらは あおいと わかる', '#6ea9d3', '<g fill="#fffdf8"><circle cx="-9" cy="-5" r="3.200"/><circle cx="-4.500" cy="-7" r="3.200"/><circle cx="6" cy="-8" r="3.200"/><circle cx="9" cy="-4" r="3.200"/><circle cx="-3" cy="4" r="3.200"/><circle cx="1.500" cy="6" r="3.200"/><circle cx="10" cy="6" r="3.200"/><circle cx="-11" cy="6" r="3.200"/></g>'],
    ['1930', 'にほんで そらの いろの', 'かんそくが はじまる', '#7fb2d6', '<path d="M-15.500 7Q0 2 15.500 7A17 17 0 0 1 -15.500 7Z" fill="#7fb56e"/><rect x="-10" y="-3" width="20" height="11" fill="#f6ead2"/><path d="M2 -3H10V8H2Z" fill="#dcc9a3"/><rect x="-5" y="-9" width="10" height="7" fill="#f6ead2"/><path d="M-12 -3H12V-1H-12ZM-6.500 -10H6.500V-8H-6.500Z" fill="#a8604a"/><path d="M0 -10V-15" stroke="#5a4334" stroke-width="1.600"/><path d="M0 -15.500L6 -13.500L0 -11.500Z" fill="#cf5a4a"/><path d="M-7 1h4v3h-4ZM3.500 1h4v3h-4Z" fill="#5f8fb8"/>'],
    ['1953', 'ハルバート、ゆうぐれの', 'あおは オゾンの せいも', '#48629b', '<path d="M-16.500 4H16.500A17 17 0 0 1 -16.500 4Z" fill="#e39a77"/><circle cx="-7" cy="2" r="5" fill="#cfe0f0"/><circle cx="7" cy="2" r="5" fill="#cfe0f0"/><circle cy="-4" r="5.500" fill="#fffdf8"/>'],
  ], 118, '#33679c', '#f3f7f8')}`);

  // ---------- むかしの「あお」 ----------
  add('sky-words', '320 224', 'むかしのにほんごの「あお」は、いまのあおもみどりもふくむひろいいろだった', `${back('sky-words-s', 224, [[0, '#f4ecd9'], [1, '#e9dcc0']])}
    <rect x="14" y="32" width="292" height="152" rx="60" fill="#b9d6cf"/><path d="M160 32H246A60 60 0 0 1 306 92V124A60 60 0 0 1 246 184H160Z" fill="#a9cdb8"/><rect x="14" y="32" width="292" height="152" rx="60" fill="none" stroke="${WHITE}" stroke-width="4"/>
    <circle cx="92" cy="106" r="52" fill="${WHITE}"/><circle cx="92" cy="106" r="47" fill="#5b98cd"/><path d="M45 106A47 47 0 0 0 139 106Q92 94 45 106Z" fill="#7db3dc"/>${cloud(82, 88, 0.95)}${cloud(112, 122, 0.7)}
    <circle cx="228" cy="106" r="52" fill="${WHITE}"/><circle cx="228" cy="106" r="47" fill="#cfe5c4"/><path d="M196 138Q188 88 256 72Q268 134 208 138Z" fill="#46a06d"/><path d="M196 138Q212 100 256 72Q268 134 208 138Z" fill="#2f8659"/><path d="M190 146Q212 106 250 80M206 122L200 104M218 108L215 90M210 118L236 124M224 102L248 106" stroke="#bfe0bb" stroke-width="2.600" stroke-linecap="round" fill="none"/>
    <g class="lb"><rect x="116" y="8" width="88" height="44" rx="22" fill="#3a6fa5"/>${T(160, 39, 'あお', 26, '#fffdf8', 'middle', 700)}</g>
    ${tag(92, 170, 'そらの いろ', null, null, 13)}${tag(228, 170, 'はっぱの いろ', null, null, 13)}${tag(160, 206, 'むかしは どちらも「あお」', null, null, 14)}`);

  // ---------- ばしょで かわる そらの いろ ----------
  add('sky-color-places', '320 220', 'そらのいろはばしょでかわる。ちきゅうのそら、たかいやまのうえのこいあお、かせいのひるのきいろっぽいちゃいろ', `<defs>${[['#5f9bcf', '#b5d6e8'], ['#234b88', '#4a78b3'], ['#cc9852', '#e6c48c']].map(([a, b], i) => `<linearGradient id="sky-color-places-${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".75" stop-color="${b}"/></linearGradient>`).join('')}</defs>${[0, 1, 2].map(i => `<rect x="${i * 107}" width="107" height="220" fill="url(#sky-color-places-${i})"/>`).join('')}
    ${sun(24, 28, 11)}${cloud(72, 52, 0.85)}${cloud(34, 88, 0.6)}<path d="M0 156Q54 142 107 152V220H0Z" fill="#8cbf78"/><path d="M0 180Q54 170 107 176V220H0Z" fill="#74ab66"/>${tree(88, 172, 1.3)}<path d="M26 176V150H58V176Z" fill="#fbf2e0"/><path d="M46 176V150H58V176Z" fill="#e2d2b2"/><path d="M20 152L42 132L64 152Z" fill="#c9634e"/><path d="M42 132L64 152H50Z" fill="#a84b3b"/><rect x="31" y="157" width="10" height="9" fill="#7fb0d0"/>
    <path d="M107 188L140 122L152 134L168 104L190 146L200 138L214 164V220H107Z" fill="#7d8794"/><path d="M168 104L190 146L200 138L214 164V220H176L170 164L160 140Z" fill="#626c7c"/><path d="M168 104L181 129L174 134L168 126L161 133L156 127ZM140 122L151 133L145 141L139 134L132 138Z" fill="${WHITE}"/><path d="M168 104L181 129L174 134L168 126Z" fill="#d9e3ec"/><path d="M168 104V84" stroke="#e8e0d0" stroke-width="2"/><path d="M168 84L184 90L168 96Z" fill="#cf5a4a"/>
    <circle cx="292" cy="32" r="7" fill="#fdf3d6"/><path d="M214 150L238 134L262 148L288 128L320 146V220H214Z" fill="#c07a4c"/><path d="M214 166Q264 154 320 164V220H214Z" fill="#b5613a"/><path d="M214 190Q264 182 320 188V220H214Z" fill="#9d4f2f"/><path d="M232 176q2 -10 11 -9t10 9Z" fill="#8a4429"/><path d="M280 182q1 -8 9 -8t9 8ZM262 172q1 -5 6 -5t5 5Z" fill="#8f492c"/><ellipse cx="294" cy="166" rx="12" ry="3" fill="#95492b"/>
    <path d="M107 0V220M214 0V220" stroke="${WHITE}" stroke-width="4"/>
    ${tag(53, 204, 'ちきゅう', null, null, 13)}${tag(160.500, 204, 'やまの うえ', null, null, 13)}${tag(267, 204, 'かせい', null, null, 13)}`);

  // ---------- あめの いきさき ----------
  const steam = x => `<path d="M${x} 126q-6 -7 0 -14t0 -14t0 -12" stroke="#fffdf8" stroke-width="3.500" stroke-linecap="round" fill="none" opacity=".85"/>${arrow(x, 74, 0, 13, '#fffdf8', 7)}`;
  add('rain-ground-water', '320 246', 'じめんに ふった あめの いきさきは みっつ。つちに しみこむ、ひくい ほうへ ながれて みずたまりや みぞへ、おひさまで そらへ もどる', `${back('rain-ground-water-s', 246, [[0, '#9cc3d6'], [0.55, '#e0edec']])}
    ${sun(284, 32, 17)}
    <path d="M0 106Q60 92 130 104T320 118V150H0Z" fill="#b9d6b4"/>
    <path d="M0 122H138C176 122 186 138 212 140H320V246H0Z" fill="#b98d62"/><path d="M0 116H138C178 116 188 134 212 134H320V142H212C186 142 176 126 138 126H0Z" fill="#7fb56e"/>
    <path d="M0 166H320V246H0Z" fill="#a67a52"/><g fill="#8f6543">${[[14, 146], [40, 156], [108, 148], [136, 158], [168, 154], [198, 160], [292, 160], [20, 188], [50, 200], [106, 192], [140, 186], [170, 200], [204, 184], [236, 196], [270, 184], [302, 198]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${5 + i % 3 * 2}"/>`).join('')}</g><g fill="#d3ab7e">${[[28, 170], [120, 170], [154, 172], [188, 174], [224, 174], [256, 162], [286, 176], [8, 204], [90, 206], [222, 210], [312, 172]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${4 + i % 3}"/>`).join('')}</g>
    <path d="M212 136Q220 150 254 150T300 136Z" fill="#6d9fc4"/><path d="M212 135.500H300Q292 141 256 141T212 135.500Z" fill="#a5cbe0"/>
    <g transform="translate(74 44) scale(1)">${fluff('#a3afb9', '#7f8c98', '#bcc6ce')}</g><path d="${[[30, 72], [48, 82], [66, 70], [84, 82], [102, 72], [120, 84], [38, 98], [92, 100], [112, 104]].map(([x, y]) => `M${x} ${y}l-3 11`).join('')}" stroke="#4f86b8" stroke-width="3" stroke-linecap="round"/>
    ${arrow(66, 208, 180, 74, '#4f8fc2', 11)}<path d="M136 109C160 109 176 114 194 124" stroke="#4f8fc2" stroke-width="6" fill="none" stroke-linecap="round"/>${arrow(210, 134, 122, 14, '#4f8fc2', 11)}
    ${steam(240)}${steam(270)}
    ${tag(112, 180, 'しみこむ', null, null, 13)}${tag(172, 92, 'ながれる', null, null, 13)}${tag(228, 56, 'そらへ', null, null, 13)}${tag(160, 229, 'しみこむ・ながれる・そらへ もどる', null, null, 13)}`);
})();
