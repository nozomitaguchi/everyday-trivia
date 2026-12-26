// 場面の図：からだの あぶら（れきし・ことば・どこへ いく）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, cloud, plant, drop, person, add } = window.AHA_SCENE;

  // ---------- 共通の部品 ----------
  const GL = '#e09d62', GD = '#c47f45', FA = '#e5b844', FD = '#c4962f';
  // しぼうさん（ギザギザの ひも）と グリセリン（だいだいの ぼう）
  const zig = (x, y, n = 6, w = 9) => { const d = Array.from({ length: n }, (_, i) => `l${w} ${i ? (i % 2 ? -8 : 8) : 4}`).join(''); return `<path d="M${x} ${y + 1.5}${d}" stroke="${FD}" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M${x} ${y}${d}" stroke="${FA}" stroke-width="3.600" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`; };
  const gly = (x, y, h = 52) => `<rect x="${x - 6}" y="${y - h / 2}" width="13" height="${h}" rx="5" fill="${GD}"/><rect x="${x - 6}" y="${y - h / 2}" width="9" height="${h}" rx="4.500" fill="${GL}"/>`;
  const trig = (x, y, s = 1, n = 6) => `<g transform="translate(${x} ${y}) scale(${s})">${zig(5, -18, n)}${zig(5, 0, n)}${zig(5, 18, n)}${gly(0, 0, 56)}</g>`;
  const flame = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -26C10 -16 14 -8 10 0C7 6 -7 6 -10 0C-14 -8 -6 -14 -6 -20C-4 -16 -2 -14 0 -16C2 -19 1 -23 0 -26Z" fill="#e0813f"/><path d="M0 -11C4 -7 6 -3 4 1C2 4 -2 4 -4 1C-6 -3 -2 -5 0 -11Z" fill="#f2cf6b"/></g>`;
  const heat = (x, y, h = 20, c = '#c9634e') => `<path d="M${x} ${y}q-6 ${-h / 4} 0 ${-h / 2}t0 ${-h / 2}" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const cross = (x, y, r = 11) => `<path d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" stroke="#c9634e" stroke-width="5" stroke-linecap="round"/>`;
  const at = (x, y, s, g) => `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
  const beard = c => `<path d="M-7.500 -28C-7 -19 -3 -16 0 -16S7 -19 7.500 -28Q4 -25 0 -25.500Q-4 -25 -7.500 -28Z" fill="${c}"/>`;
  const cravat = `<path d="M-3.500 -23.500H3.500L2.500 -16.500L0 -18L-2.500 -16.500Z" fill="${WHITE}"/>`;
  const coat = `<path d="M-4.500 -23.800L0 -15L4.500 -23.800Z" fill="${WHITE}"/><path d="M-.9 -22.500H.9L1.300 -16.500L0 -15L-1.300 -16.500Z" fill="#4f7fa8"/>`;
  const table = (x, y, w, h, c = '#b0835a', d = '#8a6449') => `<path d="M${x + 6} ${y + 5}h8v${h}h-8zM${x + w - 14} ${y + 5}h8v${h}h-8z" fill="${d}"/><rect x="${x}" y="${y}" width="${w}" height="8" rx="2" fill="${c}"/><rect x="${x}" y="${y + 6}" width="${w}" height="3" fill="${d}"/>`;
  // 手前の机（画面のはばいっぱい）
  const desk = (y, h, c = '#c9a27c', d = '#b48a62') => `<rect y="${y}" width="320" height="${h - y}" fill="${c}"/><rect y="${y}" width="320" height="4" fill="#dcbd97"/><path d="M0 ${y + 22}H320M0 ${y + 46}H320" stroke="${d}" stroke-width="1.500" opacity=".5"/>`;
  const big = (x, y, s, z = 40, c = INK) => `<g class="lb">${T(x, y, s, z, c, 'middle', 700)}</g>`;
  const L = (x, y, s, z = 12, a = 'start', c = '', w = '') => `<g class="lb">${T(x, y, s, z, c, a, w)}</g>`;
  const jar = (x, y, c, h = 20) => `<rect x="${x}" y="${y - h}" width="15" height="${h}" rx="3" fill="${c}"/><rect x="${x + 2}" y="${y - h + 5}" width="3" height="${h - 9}" rx="1.500" fill="${WHITE}" opacity=".4"/><rect x="${x + 2}" y="${y - h - 4}" width="11" height="5" rx="1.500" fill="#8a6449"/>`;
  const shelf = (x, y, w, cs) => `${cs.map((c, i) => jar(x + 6 + i * 21, y, c, 17 + (i * 5) % 9)).join('')}<rect x="${x}" y="${y}" width="${w}" height="5" fill="#8a6449"/>`;
  const pig = (x, y, s = 1) => at(x, y, s, `<path d="M-14 6v11h6v-11zM10 6v11h6v-11z" fill="#cf8f93"/><path d="M-8 7v11h6v-11zM4 7v11h6v-11z" fill="#e5aeb0"/><path d="M-20 -4q-8 -1 -5 -6q4 -2 3 3" stroke="#cf8f93" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse rx="21" ry="13" fill="#e5aeb0"/><ellipse cx="-3" cy="-5" rx="14" ry="6" fill="#efc4c4"/><circle cx="20" cy="-5" r="10" fill="#e5aeb0"/><path d="M13 -12l1 -9l8 6z" fill="#cf8f93"/><rect x="26" y="-7" width="7" height="8" rx="3" fill="#cf8f93"/><circle cx="22" cy="-7" r="1.300" fill="${INK}"/>`);
  const steak = (x, y, s = 1) => at(x, y, s, `<path d="M-38 6C-42 -14 -20 -26 6 -23C30 -21 44 -8 38 8C32 22 -30 24 -38 6Z" fill="#d9c9ac"/><path d="M-38 3C-42 -17 -20 -29 6 -26C30 -24 44 -11 38 5C32 19 -30 21 -38 3Z" fill="#fbf1dc"/><path d="M-30 4C-32 -11 -14 -18 6 -16C25 -14 35 -6 30 4C24 13 -24 14 -30 4Z" fill="#c9634e"/><path d="M-26 -1C-24 -11 -10 -15 6 -13C16 -12 24 -9 26 -5C10 -8 -10 -8 -26 -1Z" fill="#d98472"/><path d="M-18 3q8 -7 15 -1t14 -2M2 -9q7 4 14 1M-8 9q7 -3 12 0M16 5q5 -3 9 -1" stroke="#fbf1dc" stroke-width="2.600" fill="none" stroke-linecap="round"/>`);
  const co2 = (x, y, s = 1) => at(x, y, s, `<circle cx="-9" r="6" fill="#c9634e"/><circle cx="9" r="6" fill="#c9634e"/><circle r="7" fill="#4a4f52"/><circle cx="-2" cy="-2" r="2" fill="#8d9ca4"/>`);
  const h2o = (x, y, s = 1) => at(x, y, s, `<circle cx="-7" cy="5" r="4.200" fill="${WHITE}"/><circle cx="7" cy="5" r="4.200" fill="${WHITE}"/><circle r="7" fill="#c9634e"/><circle cx="-2" cy="-2" r="2" fill="#e6a596"/>`);
  // ふくろ（うらがわ）
  const bag = (x, y, w, h, c = '#e09d62', d = '#c47f45') => `<path d="M${x} ${y + 10}Q${x + 5} ${y + h / 2} ${x} ${y + h - 10}V${y + h}H${x + w}V${y + h - 10}Q${x + w - 5} ${y + h / 2} ${x + w} ${y + 10}V${y}H${x}Z" fill="${c}"/><path d="M${x} ${y}h${w}v9h-${w}zM${x} ${y + h - 9}h${w}v9h-${w}z" fill="${d}"/><path d="M${x + 4} ${y + 4.500}h${w - 8}M${x + 4} ${y + h - 4.500}h${w - 8}" stroke="${c}" stroke-width="2" stroke-dasharray="3 3"/>`;
  const cookie = (x, y, r = 13) => `<ellipse cx="${x + 1}" cy="${y + 2}" rx="${r}" ry="${r * 0.8}" fill="#a87443"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.8}" fill="#d9a566"/>${[[-5, -3], [4, -4], [0, 3], [7, 2]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="1.800" fill="#6b4a35"/>`).join('')}`;

  // ---------- れきし ----------
  add('bfh-santorio', '320 250', 'サントーリオは、てんじょうからつるしたてんびんのいすをじぶんでつくり、30ねんいじょう、じぶんのたいじゅうとたべたものなどのおもさをはかりつづけた', `
    ${room(250, 214, '#ead7b8', '#b9946c')}<rect width="320" height="18" fill="#8a6449"/><rect y="18" width="320" height="4" fill="#6b4a35"/>
    <path d="M196 136V96Q196 72 220 72T244 96V136Z" fill="#c9dfe6"/><path d="M220 72V136M196 104H244" stroke="#b99b76" stroke-width="3"/><rect x="191" y="134" width="58" height="5" fill="#b99b76"/>
    ${shadow(110, 232, 38)}
    <path d="M168 22V42" stroke="#5d5247" stroke-width="4"/><path d="M160 54L168 38L176 54Z" fill="#5d5247"/>
    <rect x="100" y="50" width="196" height="7" rx="3" fill="#8a7a69"/><rect x="100" y="50" width="196" height="3" rx="1.500" fill="#b3a28e"/><circle cx="168" cy="53" r="4" fill="#e5b844"/>
    <path d="M110 55V80L84 120M110 80L136 120" stroke="#7d6047" stroke-width="2.600" fill="none"/><path d="M280 55V96" stroke="#7d6047" stroke-width="2.600"/>
    <path d="M82 118Q110 106 138 118V186H82Z" fill="#8a5a3c"/><path d="M88 122Q110 112 132 122V180H88Z" fill="#b8503c"/>
    ${person(110, 204, 2, { top: '#4a5a4f', legs: false, hair: '#8d857a', arm: `<path d="M-6 -21.500L-9.500 -14.500M6 -21.500L9.500 -14.500" stroke="#5f7265" stroke-width="3.800" stroke-linecap="round"/><circle cx="-10.500" cy="-13" r="1.900" fill="#f3cfae"/><circle cx="10.500" cy="-13" r="1.900" fill="#f3cfae"/>` })}${at(110, 204, 2, beard('#a39a8d'))}
    <path d="M78 180h64v9h-64z" fill="#a06f4a"/><path d="M80 188h6v24h-6zM134 188h6v24h-6z" fill="#7d5438"/>
    <path d="M97 176h11v32h-10zM112 176h11l-1 32h-10z" fill="#3f4d44"/><path d="M95 208h13v6h-15zM112 208h13l2 6h-15z" fill="${INK}"/>
    <path d="M266 98H294L300 132H260Z" fill="#6f7f88"/><path d="M266 98H276L272 132H260Z" fill="#8fa3ad"/><circle cx="280" cy="96" r="5" fill="#5d6c75"/>
    ${table(8, 178, 62, 46)}<ellipse cx="32" cy="176" rx="19" ry="4" fill="${WHITE}"/><path d="M18 174Q20 160 33 161T46 174Z" fill="#d9a566"/><path d="M25 166l4 5M33 164l4 6" stroke="#f3d8ab" stroke-width="2" stroke-linecap="round"/><path d="M55 162h10l-1 16h-8z" fill="#c9634e"/>
    ${table(214, 186, 98, 40)}<path d="M228 182Q246 172 263 181Q280 172 298 182V187H228Z" fill="#c9a26a"/><path d="M230 179Q247 169 263 178Q279 169 296 179V184Q279 175 263 184Q247 175 230 184Z" fill="${WHITE}"/><path d="M286 176L300 154Q304 164 291 177Z" fill="#cfe0e6"/>
    ${tag(56, 90, 'てんびんの いす', 90, 124, 11.5)}${tag(222, 152, 'おもり', 266, 122)}${tag(56, 235, 'ごはんも はかる', 34, 170, 11.5)}${tag(248, 235, '1614ねんの ほん', 256, 178, 11.5)}${tag(62, 37, '30ねん いじょう')}`);

  // モルモット（しっぽが なく、みみが ちいさい）
  const cavy = (x, y, s = 1) => at(x, y, s, `<path d="M-16 12h9v5h-11zM12 12h9v5h-9z" fill="#d79c86"/><path d="M-27 6C-28 -10 -12 -17 4 -15C10 -20 24 -18 30 -8C35 -1 33 6 25 9C14 15 -24 16 -27 6Z" fill="#b0784a"/><path d="M-4 -15C2 -16 8 -15 10 -13C13 -4 11 6 6 13H-9C-4 4 -5 -6 -4 -15Z" fill="#fbeedb"/><path d="M-26 0C-22 -10 -12 -14 -5 -14.500C-14 -10 -20 -6 -26 0Z" fill="#c99563"/><ellipse cx="13" cy="-13" rx="5" ry="4" fill="#8a5a3c" transform="rotate(20 13 -13)"/><circle cx="22" cy="-6" r="2" fill="${INK}"/><circle cx="21.400" cy="-6.600" r=".7" fill="${WHITE}"/><ellipse cx="32" cy="-1" rx="2.200" ry="1.800" fill="#d79c86"/><circle cx="21" cy="2" r="3" fill="#e3aab2" opacity=".7"/>`);
  const cube = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-9" y="-9" width="18" height="18" rx="3" fill="#a9d3e4"/><path d="M-9 -6Q-9 -9 -6 -9H6Q9 -9 9 -6L4 -3H-9Z" fill="${WHITE}"/><path d="M-5 5V-1" stroke="${WHITE}" stroke-width="2" stroke-linecap="round"/></g>`;
  add('bfh-ice', '320 250', 'ラヴォアジエは、モルモットをこおりをつめたいれもののなかにいれ、からだのねつでとけたみずのりょうでねつのりょうをはかった', `
    ${room(250, 212, '#dfe6dc', '#c9a27c')}${shelf(232, 74, 78, ['#7fb58f', '#c9634e', '#6a98bd'])}
    ${shadow(160, 236, 70)}
    <path d="M94 150L82 236h9l13 -80zM226 150l12 86h-9l-13 -80z" fill="#8a6449"/>
    <path d="M78 42H242L232 150Q228 164 206 168L170 178H150L114 168Q92 164 88 150Z" fill="#7d99a6"/><path d="M78 42H96L104 150Q106 162 120 169L114 168Q92 164 88 150Z" fill="#a9c0ca"/>
    <path d="M88 48H232L223 146Q220 156 204 160L168 170H152L116 160Q100 156 97 146Z" fill="#d3ecf4"/>
    ${[[104, 60, 8], [126, 58, -10], [149, 60, 6], [172, 57, -6], [195, 60, 12], [216, 60, -8], [105, 82, -12], [215, 82, 10], [108, 104, 6], [212, 104, -9], [110, 126, -8], [210, 126, 8], [117, 146, 10], [139, 148, -8], [181, 148, 9], [203, 146, -10]].map(a => cube(...a)).join('')}
    <rect x="70" y="36" width="180" height="9" rx="4" fill="#5d7885"/><rect x="146" y="28" width="28" height="9" rx="4" fill="#5d7885"/>
    <rect x="120" y="72" width="80" height="64" rx="8" fill="#f8efdc"/><path d="M120 130h80v-2q0 8 -8 8h-64q-8 0 -8 -8z" fill="#d9b98a"/><path d="M130 72V130M145 72V130M175 72V130M190 72V130" stroke="#c9b48f" stroke-width="1.500"/>
    ${heat(143, 97, 18, '#e0813f')}${heat(158, 95, 18, '#e0813f')}${heat(173, 95, 18, '#e0813f')}${cavy(157, 113, 1.05)}
    <rect x="154" y="176" width="12" height="12" fill="#5d7885"/>${drop(160, 197, 3.6)}
    <path d="M138 204H182L178 236H142Z" fill="#eef7f9" opacity=".9"/><path d="M140 216H180L178 236H142Z" fill="#6a98bd"/><ellipse cx="160" cy="216" rx="20" ry="3.500" fill="#a9cfe0"/>
    ${tag(40, 84, 'こおり', 104, 84)}${tag(274, 122, 'モルモット', 184, 111)}${tag(266, 222, 'とけた みず', 172, 226)}`);

  add('bfh-seguin', '320 240', '1789ねん、ラヴォアジエはじょしゅのセガンにマスクをつけさせ、すうくうきとだすにさんかたんそをはかった。やすむとやく24リットル、たべたあとやく38リットル、しごとをするとやく63リットルのさんそをつかった', (() => {
    const col = (x, v, c, d, l) => { const h = v * 1.6, y = 184 - h; return `<rect x="${x - 15}" y="${y}" width="30" height="${h}" rx="3" fill="${d}"/><rect x="${x - 15}" y="${y}" width="22" height="${h}" rx="3" fill="${c}"/><rect x="${x - 11}" y="${y + 5}" width="4" height="${h - 10}" rx="2" fill="${WHITE}" opacity=".45"/>${L(x, y - 6, v, 15, 'middle', '', 700)}${L(x, 232, l, 12, 'middle')}`; };
    return `${room(240, 184, '#dfe3ea', '#c9a27c')}<rect x="170" width="150" height="184" fill="#f1e7d3"/><rect x="170" y="180" width="150" height="5" fill="${WHITE}"/>
    ${shadow(48, 212, 28)}${person(48, 212, 2.2, { top: '#6a98bd', bottom: '#8a7a69', hair: '#6b4a35' })}${at(48, 212, 2.2, cravat)}
    <path d="M60 161C86 163 78 92 104 92H124V104" stroke="#8a6449" stroke-width="6" fill="none"/><path d="M60 160C86 162 77 90.500 104 90.500H124" stroke="#b0835a" stroke-width="2.500" fill="none"/>
    <g transform="translate(0 7)"><path d="M38 146Q48 141 58 146L62 152Q60 162 48 162Q36 162 34 152Z" fill="#c4962f"/><path d="M38 146Q48 141 58 146L56 151Q46 148 36 153Z" fill="#f0cf73"/></g>
    ${table(90, 162, 72, 44)}<path d="M94 146H158L154 163H98Z" fill="#5d7885"/><path d="M98 146H154V151H98Z" fill="#8dc3dc"/><path d="M106 150V114Q106 100 126 100T146 114V150Z" fill="#c4e0ea" opacity=".85"/><path d="M106 132H146V150H106Z" fill="#8dc3dc" opacity=".8"/><path d="M111 144V116" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>
    ${col(196, 24, '#8fc0dc', '#6a98bd', 'やすむ')}${col(244, 38, '#eab27c', '#d08c50', 'たべた')}${col(292, 63, '#d98472', '#b8503c', 'しごと')}
    <path d="M184 190h5v10h15v5h-3v10h-3v-10h-9v10h-5z" fill="#8a6449"/>
    <ellipse cx="244" cy="211" rx="15" ry="3.500" fill="${WHITE}"/><path d="M233 209q1 -12 11 -12t11 12z" fill="#d9a566"/><path d="M239 201l3 5M245 200l3 5" stroke="#f3d8ab" stroke-width="2" stroke-linecap="round"/>
    <path d="M285 198q0 -7 7 -7t7 7" stroke="#5d6c75" stroke-width="3" fill="none"/><path d="M282 197h20l4 18h-28z" fill="#5d6c75"/><path d="M282 197h7l-4 18h-7z" fill="#8fa3ad"/>
    ${L(238, 20, '1じかんの さんそ（リットル）', 11.5, 'middle')}${tag(48, 24, '1789ねん')}${tag(32, 96, 'マスク', 37, 159)}${tag(48, 228, 'セガン')}`;
  })());

  add('bfh-scheele', '320 220', '1779ねんごろ、シェーレはオリーブゆをなまりのさんかぶつとあたためて、あまいあじのえきたいをとりだした', `
    ${bg(220, '#e4d6bd')}${shelf(16, 48, 88, ['#8a5a3c', '#7fb58f', '#6a98bd', '#e5b844'])}${shelf(216, 48, 88, ['#c9634e', '#d9c4a2', '#7fb58f', '#8a5a3c'])}
    ${desk(168, 220)}${shadow(84, 180, 40)}${shadow(240, 180, 42)}
    <path d="M56 136h58v5h-58zM60 140l-7 38h5l8 -38zM110 140l7 38h-5l-8 -38z" fill="#5d6c75"/>
    <path d="M68 174h34l-4 6h-26z" fill="#8a6449"/>${flame(85, 172, 1.05)}
    <path d="M78 78h14v22l20 27q3 9 -7 9H65q-10 0 -7 -9l20 -27z" fill="#e9f3f3"/><path d="M69 112h32l11 15q3 9 -7 9H65q-10 0 -7 -9z" fill="#a9ad4e"/><path d="M59 126h52q3 10 -6 10H65q-9 0 -6 -10z" fill="#d8d2bf"/><rect x="75" y="75" width="20" height="5" rx="2.500" fill="${WHITE}"/><path d="M66 121l10 -14" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <path d="M14 172q16 -14 34 -12" stroke="#8a7a4a" stroke-width="2" fill="none"/><path d="M20 167q-8 -10 -2 -14q7 5 2 14zM32 162q-4 -11 3 -14q5 7 -3 14z" fill="#7a9a5c"/><ellipse cx="28" cy="174" rx="6" ry="5" fill="#8f9a42"/><ellipse cx="42" cy="170" rx="6" ry="5" fill="#a9ad4e"/>
    ${arrow(186, 122, 90, 42, '#c97f3e', 9)}
    <path d="M204 142H276Q272 174 252 174H228Q208 174 204 142Z" fill="#c9dfe6"/><path d="M209 152H271Q265 171 250 171H230Q215 171 209 152Z" fill="#f3dfae"/><ellipse cx="240" cy="142" rx="36" ry="6" fill="#eef5f6"/><ellipse cx="240" cy="144" rx="29" ry="4" fill="#f7e9c4"/><path d="M252 142L286 112" stroke="#b7bdbf" stroke-width="4" stroke-linecap="round"/>
    ${drop(240, 126, 5, 0, '#eccf86')}
    ${tag(84, 64, 'オリーブゆ＋なまり', 84, 118, 11.5)}${tag(240, 90, 'あまい えきたい', 226, 144)}${tag(228, 202, '「あぶらの あまい もと」')}${tag(64, 202, '1779ねんごろ')}`);

  add('bfh-chevreul', '320 250', 'シュヴルールはブタのあぶらでつくったせっけんをしらべはじめ、しぼうはグリセリンとしぼうさんにわかれることをしめした', `
    ${bg(250, '#dfe9dc')}<path d="M0 0H320V8H0Z" fill="#c4d3c0"/>${desk(152, 250, '#c9a27c')}
    ${shadow(66, 190, 46)}<path d="M20 150H112L104 188H28Z" fill="#7d99a6"/><path d="M20 150H40L46 188H28Z" fill="#a9c0ca"/><ellipse cx="66" cy="150" rx="46" ry="9" fill="#5d7885"/><path d="M26 150Q34 138 48 143Q62 132 78 142Q98 138 106 150Q66 160 26 150Z" fill="#fbf1dc"/>
    <rect x="16" y="46" width="100" height="78" rx="12" fill="${WHITE}"/><path d="M58 123h18l-9 13z" fill="${WHITE}"/>${trig(34, 87, 1.05)}
    ${arrow(196, 90, 90, 56, '#c97f3e', 9)}
    <path d="M150 140h26v32h-26z" fill="#a9cfe0"/><path d="M150 152h26v20h-26z" fill="#6a98bd"/><path d="M158 128h10v12h-10z" fill="#c4e0ea"/><rect x="156" y="124" width="14" height="6" rx="2" fill="#8a6449"/>
    <rect x="206" y="34" width="104" height="54" rx="12" fill="${WHITE}"/>${gly(224, 61, 44)}
    <rect x="206" y="96" width="104" height="88" rx="12" fill="${WHITE}"/>${zig(228, 126)}${zig(228, 146)}${zig(228, 166)}
        ${pig(30, 204, 0.62)}<path d="M58 203h34v12h-34z" fill="#d9b98a"/><path d="M58 203l5 -6h34l-5 6z" fill="#fbeedb"/><path d="M92 203l5 -6v12l-5 6z" fill="#c4a67c"/>
    ${tag(66, 32, 'ブタの あぶら')}${tag(163, 58, 'アルカリ')}${L(236, 66, 'グリセリン', 12)}${L(258, 114, 'しぼうさん', 12, 'middle')}
    ${L(104, 213, 'せっけん', 12)}${tag(160, 234, '1811〜1823ねん（12ねん かけて）')}`);

  add('bfh-berthelot', '320 220', '1854ねん、ベルテロはグリセリンとステアリンさんから、しぼうをつくってみせた', `
    ${bg(220, '#dcd6e2')}${shelf(12, 52, 84, ['#6a98bd', '#e5b844', '#7fb58f', '#c9634e'])}<rect x="236" y="16" width="66" height="58" rx="3" fill="#c9dfe6"/><path d="M269 16v58M236 45h66" stroke="${WHITE}" stroke-width="4"/>
    ${person(160, 130, 2.2, { top: '#4a4f5c', hair: '#4a3a30', legs: false })}${at(160, 130, 2.2, coat)}
    ${desk(96, 220, '#c9a27c')}
    ${shadow(36, 172, 18)}${gly(36, 140, 54)}
    <g opacity=".14"><path d="M74 170h62v5h-62z" fill="#2a2924"/></g>${zig(76, 122)}${zig(76, 141)}${zig(76, 160)}
    ${L(58, 147, '＋', 20, 'middle')}
    ${arrow(200, 141, 90, 42, '#fbeedb', 9)}
    <ellipse cx="260" cy="142" rx="52" ry="42" fill="#dcbd97"/><ellipse cx="258" cy="140" rx="50" ry="40" fill="#f8efdc"/>${trig(232, 140, 0.98)}
    ${tag(47, 198, 'グリセリン')}${tag(143, 198, 'ステアリンさん', null, null, 11.5)}${tag(262, 198, 'しぼう')}${tag(214, 82, 'ベルテロ', 178, 90)}${tag(54, 78, '1854ねん')}`);

  add('bfh-calorie', '320 220', 'ねつのたんいカロリーは、フランスのかがくしゃクレマンが1819ねんのこうぎですでにていぎしていた', `
    ${room(220, 164, '#ead9bd', '#b9946c')}
    <rect x="18" y="20" width="206" height="118" rx="4" fill="#8a6449"/><rect x="25" y="27" width="192" height="104" rx="2" fill="#466b5b"/><path d="M25 27H217V40Q120 60 25 52Z" fill="#527b69"/><rect x="60" y="138" width="120" height="5" fill="#a98a63"/>
    ${big(121, 78, 'カロリー', 28, WHITE)}${L(121, 108, '＝ ねつの たんい', 15, 'middle', WHITE)}
    ${shadow(266, 188, 28)}${person(266, 188, 2.5, { top: '#5b5470', bottom: '#4a4f5c', hair: '#6b4a35', arm: `<path d="M6 -21.500L8.600 -13.500M-6 -21.500L-14 -26" stroke="#5b5470" stroke-width="3.600" stroke-linecap="round"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="-15.500" cy="-27" r="1.900" fill="#f3cfae"/><path d="M-16 -27.500l-5 -4" stroke="${WHITE}" stroke-width="1.800" stroke-linecap="round"/>` })}${at(266, 188, 2.5, cravat)}
    ${[[40, '#5a4334', '#6a98bd'], [104, '#8a6449', '#5f9f7f'], [168, '#3f3a36', '#c9634e']].map(([x, h, c]) => `<path d="M${x - 25} 220Q${x - 24} 192 ${x} 192T${x + 25} 220Z" fill="${c}"/><circle cx="${x}" cy="176" r="17" fill="${h}"/><path d="M${x - 11} 170q4 -8 13 -8" stroke="${WHITE}" stroke-width="3" opacity=".25" fill="none" stroke-linecap="round"/>`).join('')}
    ${tag(272, 36, '1819ねん')}${tag(266, 207, 'クレマン')}`);

  // すわった イヌ（右むき）
  const dog = (x, y, s = 1) => at(x, y, s, `<path d="M-27 24Q-44 22 -42 8" stroke="#9a6a42" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-30 28C-36 6 -18 -4 0 -22L20 -14C22 4 18 18 20 34H8L4 14L-2 34H-24Q-30 34 -30 28Z" fill="#c08a58"/><path d="M8 -6C20 -4 20 10 16 16L20 34H27Q28 30 22 28L20 -10Z" fill="#fbeedb"/><ellipse cx="-14" cy="20" rx="14" ry="13" fill="#b17b4b"/><path d="M-20 28H0Q3 34 -2 34H-22Z" fill="#c08a58"/><path d="M2 -40C10 -48 26 -46 29 -34L42 -29Q45 -20 36 -18L24 -16C10 -12 -2 -22 2 -40Z" fill="#c08a58"/><path d="M28 -30L42 -29Q45 -20 36 -18L26 -17Z" fill="#fbeedb"/><path d="M4 -42C-6 -40 -8 -24 -3 -16C6 -16 10 -28 9 -40Z" fill="#8a5a3c"/><ellipse cx="42" cy="-28" rx="4" ry="3" fill="${INK}"/><circle cx="24" cy="-33" r="2.300" fill="${INK}"/><path d="M2 -16L22 -12" stroke="#c9634e" stroke-width="5" stroke-linecap="round"/>`);
  add('bfh-rubner', '320 230', 'ドイツのルブナーは、イヌがだすねつが、たべたものをもやしたときのねつとおなじになることをたしかめた', `
    ${room(230, 168, '#dfe3ea', '#c4a67c')}
    ${shadow(78, 186, 72)}<rect x="10" y="52" width="138" height="132" rx="8" fill="#7d99a6"/><rect x="10" y="52" width="138" height="12" rx="6" fill="#a9c0ca"/><rect x="20" y="68" width="118" height="106" rx="5" fill="#f3e3cc"/><path d="M20 160H138V169Q138 174 133 174H25Q20 174 20 169Z" fill="#c9a27c"/>
    ${dog(74, 130, 0.92)}
    ${heat(40, 100, 24)}${heat(114, 148, 20)}${heat(128, 104, 24)}
    ${shadow(243, 186, 58)}<rect x="174" y="52" width="136" height="132" rx="8" fill="#7d99a6"/><rect x="174" y="52" width="136" height="12" rx="6" fill="#a9c0ca"/><rect x="184" y="68" width="116" height="106" rx="5" fill="#f3e3cc"/><path d="M184 160H300V169Q300 174 295 174H189Q184 174 184 169Z" fill="#c9a27c"/>
    <path d="M208 146H276L268 162H216Z" fill="#6f7f88"/><ellipse cx="242" cy="146" rx="34" ry="5" fill="#8fa3ad"/><path d="M218 145Q222 130 238 134Q250 126 266 145Z" fill="#8a5a3c"/><path d="M224 142q8 -8 15 -3" stroke="#fbf1dc" stroke-width="3" fill="none" stroke-linecap="round"/>${flame(228, 134, 1.1)}${flame(256, 134, 1.1)}${flame(242, 136, 1.7)}
    ${heat(200, 112, 24)}${heat(284, 112, 24)}${heat(290, 150, 20)}
    <circle cx="161" cy="118" r="15" fill="#c9634e"/><path d="M153 114h16M153 122h16" stroke="${WHITE}" stroke-width="3.600" stroke-linecap="round"/>
    ${tag(160, 26, '1894ねん ルブナー')}${tag(72, 208, 'イヌが だす ねつ')}${tag(233, 208, 'たべものを もやした ねつ', null, null, 11.5)}`);

  const butter = (x, y) => `<path d="M${x - 13} ${y - 7}l5 -6h21l-5 6z" fill="#fbeaae"/><rect x="${x - 13}" y="${y - 7}" width="21" height="12" fill="#f0cf73"/><path d="M${x + 8} ${y - 7}l5 -6v12l-5 6z" fill="#d9ae48"/>`;
  const fish = (x, y) => `<path d="M${x + 6} ${y - 3}l9 -7v14z" fill="#5d86a3"/><ellipse cx="${x - 2}" cy="${y - 3}" rx="13" ry="7.500" fill="#6a98bd"/><path d="M${x - 14} ${y - 1}q12 9 22 0q-10 3 -22 0z" fill="#dcebee"/><circle cx="${x - 9}" cy="${y - 5}" r="1.500" fill="${INK}"/>`;
  const rice = (x, y) => `<path d="M${x - 11} ${y - 4}q2 -10 11 -10t11 10z" fill="${WHITE}"/><path d="M${x - 14} ${y - 4}h28q-2 11 -10 11h-8q-8 0 -10 -11z" fill="#c9634e"/>`;
  add('bfh-atwater', '320 240', 'アトウォーターとローザは、ひとがなかにはいれるおおきなねつりょうけいをつくり、しぼう・たんぱくしつ・たんすいかぶつ1グラムからとりだせるエネルギーのけいすうをきめた', `
    ${room(240, 196, '#d9e2df', '#b9a183')}
    ${shadow(104, 206, 96)}<rect x="10" y="40" width="186" height="166" rx="6" fill="#a98a63"/><rect x="10" y="40" width="186" height="8" rx="4" fill="#c9ab82"/><rect x="18" y="50" width="170" height="150" rx="4" fill="#7d99a6"/><rect x="25" y="57" width="156" height="136" rx="3" fill="#f3e6d6"/><rect x="25" y="178" width="156" height="15" fill="#d0ad82"/>
    <rect x="34" y="68" width="34" height="34" rx="3" fill="#c9dfe6"/><path d="M34 85h34M51 68v34" stroke="#8fa3ad" stroke-width="2.500"/>
    <path d="M58 134h7v50h-6zM60 160h40v7h-40zM92 166h6v18h-6z" fill="#8a6449"/>
    ${person(84, 186, 1.9, { top: '#5f9f7f', legs: false })}<path d="M74 160h22q12 0 12 9v14h-9v-11h-25z" fill="#4f6f8c"/><path d="M98 182h12q5 1 5 5h-17z" fill="${INK}"/>
    ${table(120, 144, 54, 36)}<ellipse cx="138" cy="142" rx="15" ry="3.500" fill="${WHITE}"/><path d="M128 140q2 -9 10 -9t10 9z" fill="#d9a566"/><path d="M158 130h9l-1 14h-7z" fill="#a9cfe0"/>
    ${heat(128, 116, 22)}${heat(146, 116, 22)}${heat(164, 116, 22)}
    <rect x="206" y="40" width="106" height="150" rx="6" fill="#8a6449"/><rect x="211" y="45" width="96" height="140" rx="3" fill="#fbf1d9"/>
    ${L(259, 62, '1グラムで', 12, 'middle')}${butter(228, 92)}${fish(228, 132)}${rice(228, 168)}
    ${[['しぼう', 9, 88], ['たんぱく', 4, 126], ['たんすい', 4, 164]].map(([a, n, y]) => L(272, y - 5, a, 11.5, 'middle') + L(272, y + 14, n, 18, 'middle', '#b8503c', 700)).join('')}
    ${tag(104, 24, 'ひとが はいれる ねつりょうけい', null, null, 11.5)}${tag(160, 223, '1892〜1897ねん')}`);

  // えいようせいぶんひょうじ
  const nutr = (x, y, w, rows, title) => `<rect x="${x}" y="${y}" width="${w}" height="${title ? 122 : 104}" rx="3" fill="${WHITE}"/><rect x="${x + 6}" y="${y + (title ? 24 : 6)}" width="${w - 12}" height="23" fill="#f7e8b8"/>${title ? L(x + w / 2, y + 16, title, 11.5, 'middle') : ''}<path d="${rows.map((_, i) => `M${x + 6} ${y + (title ? 23 : 5) + i * 25}h${w - 12}`).join('')}" stroke="#c4b594" stroke-width="1.400"/>${rows.map(([a, b], i) => L(x + 9, y + (title ? 40 : 22) + i * 25, a, 12) + (b ? L(x + w - 9, y + (title ? 40 : 22) + i * 25, b, 11.5, 'end') : '')).join('')}`;
  const mul = (x, y, n, c = '#4f7fa8') => `<g class="lb"><rect x="${x - 17}" y="${y - 11}" width="34" height="22" rx="11" fill="${c}"/>${T(x, y + 5, '×' + n, 14, '#fff', 'middle', 700)}</g>`;
  add('bfh-label', '320 230', 'いまのにほんのえいようせいぶんひょうじのねつりょうは、たんぱくしつ4、ししつ9、たんすいかぶつ4をかけてたしてだしてよい', `
    ${bg(230, '#cddfd6')}<rect y="176" width="320" height="54" fill="#d8bd97"/><rect y="173" width="320" height="5" fill="#e9d5b5"/>
    ${shadow(104, 206, 90)}${bag(16, 14, 176, 192)}<path d="M30 28q-2 80 0 160" stroke="#f0b98a" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${nutr(28, 46, 154, [['ねつりょう'], ['たんぱくしつ'], ['ししつ'], ['たんすいかぶつ']], 'えいようせいぶんひょうじ')}
    <path d="M196 107H250M196 132H250M196 157H250" stroke="#4f7fa8" stroke-width="3"/><path d="M250 157V82H208" stroke="#e09d62" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M194 82L210 73V91Z" fill="#e09d62"/>
    ${mul(214, 107, 4)}${mul(214, 132, 9, '#c9634e')}${mul(214, 157, 4)}
    ${tag(258, 50, 'たして ねつりょう', null, null, 11.5)}${L(272, 124, 'たす', 13, 'middle')}
    ${cookie(226, 204)}${cookie(256, 210)}${cookie(288, 202)}`);

  add('bfh-saiki', '320 240', 'さいきただすは1914ねんにせかいではじめてのえいようのけんきゅうじょをつくり、「営養」とかかれていたことばを「栄養」にそろえるようもうしでた', `
    ${bg(240, '#dcebee')}${cloud(40, 28, 0.8)}<rect y="176" width="320" height="64" fill="#a9c79a"/><path d="M216 178h34l26 62H176Z" fill="#dcc9a3"/>
    <rect x="148" y="106" width="160" height="74" fill="#efe0c4"/><rect x="148" y="106" width="160" height="7" fill="#cbb58f"/><path d="M138 108L160 78H296L318 108Z" fill="#b8503c"/><path d="M138 108L160 78H296L300 83H168L150 108Z" fill="#cf6d59"/><path d="M204 108L233 84L262 108V180H204Z" fill="#f8efdc"/><path d="M198 110L233 80L268 110H258L233 89L208 110Z" fill="#a84c39"/>
    ${[[160, 124], [182, 124], [272, 124], [290, 124]].map(([x, y]) => `<rect x="${x}" y="${y}" width="13" height="26" fill="#8fbdd0"/><path d="M${x} ${y + 13}h13M${x + 6.5} ${y}v26" stroke="${WHITE}" stroke-width="1.600"/>`).join('')}
    <rect x="221" y="142" width="24" height="38" fill="#8a6449"/><path d="M233 142v38" stroke="#6b4a35" stroke-width="1.500"/>
    <circle cx="152" cy="176" r="12" fill="#5f9f7f"/><circle cx="168" cy="179" r="9" fill="#7fb58f"/><circle cx="304" cy="176" r="12" fill="#5f9f7f"/>
    ${shadow(72, 214, 32)}${person(72, 214, 2.4, { top: '#4a4f5c', bottom: '#3f434e', hair: '#3f3a36' })}${at(72, 214, 2.4, coat)}
    <rect x="96" y="12" width="210" height="52" rx="6" fill="#c9b48f"/><rect x="96" y="10" width="210" height="50" rx="6" fill="#fbf1d9"/>
    ${big(142, 46, '営養', 30, '#8a7a69')}<path d="M112 52L172 20" stroke="#c9634e" stroke-width="4" stroke-linecap="round"/>${arrow(218, 35, 90, 24, '#e09d62', 9)}${big(262, 46, '栄養', 30)}
    ${tag(72, 228, 'さいき ただす')}${tag(231, 212, '1914ねん けんきゅうじょ')}`);

  add('bfh-people', '320 610', 'からだのしぼうをすこしずつしらべたひとたち。1614ねんのサントーリオから、2014ねんのミーアマンとブラウンまで', (() => {
    const cell = (x, y, r, c = '#f0cf73', d = '#d9ae48') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${d}"/><circle cx="${x - r * 0.1}" cy="${y - r * 0.1}" r="${r * 0.84}" fill="${c}"/>`;
    const ic = [
      `<path d="M0 -13v5M-12 -8h24M-8 -8v9M10 -8v7" stroke="#7d6047" stroke-width="2" fill="none"/><path d="M-13 0h2v6h8v-6h2v13h-2v-4h-8v4h-2z" fill="#b8503c"/><path d="M6 -1h8l2 8H4z" fill="#6f7f88"/>`,
      flame(0, 10, 0.95),
      `<g transform="translate(-6 0) scale(.42)">${gly(-10, 0, 46)}${zig(6, -16, 3)}${zig(6, 0, 3)}${zig(6, 16, 3)}</g>`,
      trig(-8, 0, 0.42, 4),
      `<path d="M-3 -12h6v14h-6z" fill="#a9c0ca"/><path d="M-1.500 -5h3v10h-3z" fill="#c9634e"/><circle cy="7" r="5.500" fill="#c9634e"/><path d="M6 -9h4M6 -5h4M6 -1h4" stroke="#7d99a6" stroke-width="1.600"/>`,
      rice(0, 3),
      `${cell(0, 0, 12, '#a87443', '#7d5438')}${[[-4, -4], [4, -3], [0, 4], [6, 4], [-6, 3]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#f0cf73"/>`).join('')}`,
      `<path d="M-6 -13C-6 -4 6 -4 6 4S-3 10 -5 13" stroke="#c9634e" stroke-width="2.600" fill="none"/><path d="M6 -13C6 -4 -6 -4 -6 4S3 10 5 13" stroke="#4f7fa8" stroke-width="2.600" fill="none"/><path d="M-4 -9h8M-4.500 3h9" stroke="#e5b844" stroke-width="2"/>`,
      `<g transform="translate(-11 0) scale(.38)">${gly(0, 0, 50)}${zig(5, -16, 3)}${zig(5, 0, 3)}</g><path d="M2 4a7 7 0 1 1 9 5l-3 -5z" fill="#5f9f7f"/><path d="M-4 9l7 0" stroke="${FA}" stroke-width="3" stroke-linecap="round"/>`,
      `${cell(0, 0, 7)}<path d="M-11 -4A12 12 0 0 1 8 -9M11 4A12 12 0 0 1 -8 9" stroke="#5f9f7f" stroke-width="2.600" fill="none"/><path d="M5 -13l8 5l-8 3zM-5 13l-8 -5l8 -3z" fill="#5f9f7f"/>`,
      `<path d="M-13 13Q-13 0 -4 -1H4Q13 0 13 13Z" fill="#6a98bd"/><circle cy="-6" r="6.500" fill="#f3cfae"/><path d="M-7 -6Q-7 -14 0 -14T7 -6Q3 -10 -7 -6Z" fill="#5a4334"/><path d="M-10 6q2 -4 6 -4M10 6q-2 -4 -6 -4" stroke="#8a5a3c" stroke-width="3" fill="none" stroke-linecap="round"/>`,
      `<circle cx="-7" cy="0" r="7" fill="#f3cfae"/><path d="M-14 -1Q-14 -9 -6 -9Q-1 -8 -1 -4Q-8 -5 -9 4Q-14 4 -14 -1Z" fill="#5a4334"/><path d="M2 1q4 -4 7 0t5 0M2 6q4 -4 7 0t4 0" stroke="#6a98bd" stroke-width="2.400" fill="none" stroke-linecap="round"/>`];
    const rows = [['1614', 'サントーリオ', 'かんじられない はっかん'], ['1780ねんだい', 'ラヴォアジエ', 'こきゅうは ゆっくり もえる'], ['1823', 'シュヴルール', 'グリセリン＋しぼうさん'], ['1854', 'ベルテロ', 'しぼうを つくる'], ['1894・97', 'ルブナー、アトウォーター', 'からだの ねつを はかる'], ['1914', 'さいき ただす', 'えいようの けんきゅうじょ'], ['1961〜78', 'ちゃいろい しぼうが', 'ねつを つくる'], ['1994', 'フリードマン', 'レプチンの いでんし'], ['2004', 'ツェヒナー', 'あぶらを ほどく こうそ'], ['2008', 'スポルディング', 'まいとし 1わり いれかわる'], ['2009', 'さいとう まさゆきたち', 'おとなにも ちゃいろい しぼう'], ['2014', 'ミーアマンと ブラウン', 'しぼうは いきで でる']];
    const Y = i => 32 + i * 49.5;
    return `<rect width="320" height="106" fill="#ead7b8"/><rect y="106" width="320" height="149" fill="#dfe3d2"/><rect y="255" width="320" height="99" fill="#f0dcc6"/><rect y="354" width="320" height="256" fill="#d3e4ea"/>
    <path d="M104 0V610" stroke="#b99b76" stroke-width="6"/>${rows.map(([y, a, b], i) => { const [y1, y2] = i === 1 ? ['1780', 'ねんだい'] : [y]; return `<circle cx="104" cy="${Y(i) + 2}" r="20" fill="#a98a63"/><circle cx="104" cy="${Y(i)}" r="19" fill="#fbf1d9"/><g transform="translate(104 ${Y(i)})">${ic[i]}</g>${y2 ? L(78, Y(i) - 1, y1, 14, 'end', '', 700) + L(78, Y(i) + 14, y2, 12, 'end') : L(78, Y(i) + 5, y1, 14, 'end', '', 700)}${L(134, Y(i) - 3, a, 13, 'start', '', 700)}${L(134, Y(i) + 14, b, 12)}`; }).join('')}`;
  })());

  add('bfh-myth', '320 220', 'しぼうはもえてねつやエネルギーになってきえる、というおもいこみは、ものはきえないということとあわない', `
    <rect width="320" height="220" fill="#d3e4ea"/><rect width="138" height="220" fill="#e3dcd2"/><rect x="138" y="170" width="182" height="50" fill="#a9c79a"/><rect y="170" width="138" height="50" fill="#c9bba5"/>
    ${shadow(66, 178, 34)}
    <g opacity=".45"><circle cx="66" cy="126" r="40" fill="#d9ae48"/></g><circle cx="66" cy="126" r="40" fill="none" stroke="#b99b76" stroke-width="2.500" stroke-dasharray="5 6"/>${trig(46, 126, 0.8)}
    ${flame(66, 176, 1.2)}${cloud(38, 76, 0.7, '#f6f1e8')}${cloud(94, 72, 0.8, '#f6f1e8')}
    ${cross(66, 124, 30)}
    ${shadow(178, 196, 28)}${person(178, 196, 2.3, { top: '#e5b844', mouth: 'M-1 -27.200Q0 -28.600 1 -27.200Q0 -25.800 -1 -27.200Z' })}
    <path d="M190 132Q230 92 272 96Q312 100 308 130Q306 156 268 154Q224 152 190 134Z" fill="#a5cadb"/>
    ${co2(236, 124, 0.9)}${co2(276, 116, 0.9)}${h2o(256, 140, 0.9)}${h2o(290, 138, 0.9)}
    ${drop(204, 172, 5)}${drop(213, 184, 4)}
    ${tag(66, 34, 'きえる？', null, null, 14)}${tag(236, 28, 'いきと みずに', null, null, 13)}${tag(236, 54, 'すがたを かえる', null, null, 13)}${tag(262, 186, 'みず', 218, 183)}${tag(284, 78, 'いき', 276, 101)}`);

  add('bfh-look', '320 230', 'えいようせいぶんひょうじのたんぱくしつ・ししつ・たんすいかぶつのグラムに、4・9・4をかけてたすと、ねつりょうのすうじにちかくなる', `
    ${bg(230, '#d2ab80')}<path d="M0 60H320M0 130H320M0 196H320" stroke="#bd946a" stroke-width="2"/>
    <g transform="rotate(-3 90 100)"><path d="M12 22h172v176h-172z" fill="#8a6449" opacity=".25"/>${bag(8, 14, 172, 178, '#7fb58f', '#5f9f7f')}</g>
    ${nutr(15, 42, 158, [['ねつりょう', '□'], ['たんぱくしつ', '□グラム'], ['ししつ', '□グラム'], ['たんすいかぶつ', '□グラム']])}
    ${mul(199, 84, 4)}${mul(199, 109, 9, '#c9634e')}${mul(199, 134, 4)}<path d="M174 84h7M174 109h7M174 134h7" stroke="#4f7fa8" stroke-width="3"/><path d="M220 134H227V59H190" stroke="#fbeedb" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="M175 59L191 50V68Z" fill="#fbeedb"/>
    <rect x="243" y="38" width="68" height="112" rx="8" fill="#2a2924" opacity=".18"/><rect x="240" y="34" width="68" height="112" rx="8" fill="#5d6c75"/><rect x="247" y="42" width="54" height="22" rx="3" fill="#d5e3cf"/>${L(296, 58, '？', 14, 'end', '', 700)}
    ${['×', '＋', '＝', ...'456789123'].slice(0, 12).map((k, i) => `<rect x="${247 + (i % 3) * 19}" y="${71 + (i / 3 | 0) * 18}" width="16" height="14" rx="3" fill="${i < 3 ? '#e09d62' : '#e9e2d2'}"/>`).join('')}${['×', '＋', '＝'].map((k, i) => L(255 + i * 19, 82.5, k, 12, 'middle')).join('')}
    <path d="M274 230Q270 196 280 172L276 138Q279 128 285 136L292 160Q306 164 312 186L318 230Z" fill="#f3cfae"/><path d="M270 230v-14h50v14z" fill="#c9634e"/>
    ${cookie(200, 172, 14)}${cookie(228, 166, 12)}
    ${tag(110, 212, 'よそうして たしかめる', null, null, 13)}`);

  // ---------- ことば ----------
  add('bfw-abura', '320 230', 'ふつうのへやでえきたいのものは油（おもにしょくぶつせい）、こたいのものは脂（おもにどうぶつせい）', `
    <rect width="160" height="230" fill="#dfe9dc"/><rect x="160" width="160" height="230" fill="#f3dfcf"/>${desk(156, 230)}
    <rect x="16" y="14" width="66" height="60" rx="8" fill="${WHITE}"/><rect x="238" y="14" width="66" height="60" rx="8" fill="${WHITE}"/>${big(49, 62, '油', 46, '#8a5f1c')}${big(271, 62, '脂', 46, '#b8503c')}
    ${shadow(66, 186, 42)}<path d="M24 172H108Q104 188 84 188H48Q28 188 24 172Z" fill="#4f7fa8"/><ellipse cx="66" cy="172" rx="42" ry="8" fill="#8fc0dc"/><ellipse cx="66" cy="172" rx="34" ry="5.500" fill="#d9a23a"/>
    <path d="M85 112Q70 122 69 146V171" stroke="#d9a23a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M52 172q14 -4 30 0" stroke="#f0cf73" stroke-width="2" fill="none" stroke-linecap="round"/>
    <g transform="translate(84 113) rotate(-125)"><path d="M-6 0H6V18Q17 24 17 36V72Q17 78 11 78H-11Q-17 78 -17 72V36Q-17 24 -6 18Z" fill="#a8682c"/><path d="M-6 0H-1V20Q-10 26 -10 38V76Q-17 77 -17 72V36Q-17 24 -6 18Z" fill="#cf9048"/><rect x="-17" y="42" width="34" height="24" fill="#fbf1d9"/><path d="M-4 54q-4 -5 0 -8q4 3 0 8zM5 60q-4 -5 0 -8q4 3 0 8z" fill="#c9a26a"/></g>
    ${shadow(240, 188, 62)}<ellipse cx="240" cy="178" rx="62" ry="12" fill="#cfd9dc"/><ellipse cx="240" cy="175" rx="62" ry="12" fill="${WHITE}"/>${steak(240, 154, 1.3)}
    ${tag(80, 212, 'さらさら（ごまあぶら）', null, null, 11.5)}${tag(240, 212, 'かたまる（ぎゅうにく）', null, null, 11.5)}`);

  add('bfw-ko', '320 240', 'むかしのちゅうごくのほんでは、脂はにくのなかのあぶら、膏はないぞうのあいだにあるあぶらとせつめいしている', `
    ${bg(240, '#8f6a4c')}<path d="M0 70H320M0 150H320M0 206H320" stroke="#7d5a3f" stroke-width="2"/>
    <rect x="20" y="22" width="284" height="156" rx="4" fill="#2a2924" opacity=".2"/><rect x="16" y="14" width="288" height="160" rx="4" fill="#5f7f9a"/><path d="M22 20H160V168H22Z" fill="#f3e3bd"/><path d="M160 20H298V168H160Z" fill="#f8ebcb"/><path d="M160 20h-10v148h10z" fill="#d9c492"/>
    ${big(56, 66, '脂', 42)}${big(200, 66, '膏', 42)}
    ${steak(94, 106, 1.02)}
    <path d="M188 112C186 82 214 74 236 78C268 74 282 92 278 116C276 138 252 142 232 141C208 142 190 136 188 112Z" fill="#f0cf73"/><path d="M196 104q2 -18 18 -20q14 0 12 14q-4 16 -18 18q-10 0 -12 -12z" fill="#b8655a"/><path d="M236 86q16 -4 22 6t-6 16q-14 6 -20 -4q-4 -12 4 -18z" fill="#d98f88"/><path d="M212 126q6 -8 14 -2t14 -2t14 0t12 -8" stroke="#c97f7a" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M212 124q6 -8 14 -2t14 -2t14 0t12 -8" stroke="#e5aeb0" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${tag(88, 152, 'にくの なか')}${tag(230, 154, 'ないぞうの あいだ', 231, 112)}
    <g transform="translate(226 208) rotate(-8)"><rect x="-46" y="-12" width="92" height="26" rx="13" fill="#a87443"/><rect x="-46" y="-14" width="92" height="26" rx="13" fill="#e5b98a"/><rect x="-16" y="-14" width="32" height="26" fill="#f7dcc0"/>${[-36, -26, 26, 36].map(x => `<circle cx="${x}" cy="-6" r="1.600" fill="#c08a58"/><circle cx="${x}" cy="4" r="1.600" fill="#c08a58"/>`).join('')}</g>
    ${tag(92, 208, 'ばんそうこう', 184, 212)}`);

  add('bfw-shibou', '320 238', 'しぼうということばは、えどじだいのいがくしょ「重訂解体新書」（1798ねん）にでてくる', `
    ${bg(238, '#d9cda2')}<path d="M0 0H320V8H0ZM0 112H320V118H0Z" fill="#6f7a4f"/><path d="${[...Array(13)].map((_, i) => `M0 ${22 + i * 16}H320`).join('')}" stroke="#c9bb8a" stroke-width="1.500"/>
    <path d="M8 34H312V190H8Z" fill="#2a2924" opacity=".15"/><rect x="4" y="26" width="312" height="158" rx="4" fill="#8a5a3c"/><rect x="4" y="26" width="312" height="6" rx="3" fill="#a9744f"/>
    <path d="M26 46h96v124h-96z" fill="#24405a"/><path d="M22 42h96v124h-96z" fill="#3f6482"/><path d="M22 42h10v124h-10z" fill="#527b9b"/><path d="M110 42v124M118 58h-8M118 82h-8M118 106h-8M118 130h-8M118 152h-8" stroke="#f3e3bd" stroke-width="1.600"/><rect x="34" y="50" width="28" height="104" fill="#f8ebcb"/>
    ${[...'重訂解体新書'].map((c, i) => L(48, 66 + i * 16, c, 13, 'middle', '', 700)).join('')}
    <path d="M142 46h124v98h-124z" fill="#b99b76"/><path d="M138 42h124v98h-124z" fill="#fbf1d9"/><path d="M148 50v82M254 50v82" stroke="#d9c4a2" stroke-width="1.500"/>${big(200, 106, '脂肪', 46)}
    <rect x="272" y="96" width="34" height="50" rx="4" fill="#3a3833"/><rect x="276" y="112" width="26" height="28" rx="3" fill="#5a5f63"/><ellipse cx="289" cy="104" rx="10" ry="4" fill="#1f2022"/><path d="M282 86L302 44" stroke="#c9a26a" stroke-width="5" stroke-linecap="round"/><path d="M285 80l-7 18l10 -14z" fill="#2a2924"/>
    ${tag(210, 166, '1798ねんの ほん')}${tag(160, 200, '「じゅうてい かいたいしんしょ」')}${tag(160, 223, 'オランダの いがくを やくした')}`);

  add('bfw-bou', '320 200', '肪のじは、からだをあらわすにくづきに、おとをあらわす方をあわせたじ', `
    ${bg(200, '#e6d9c0')}<rect y="150" width="320" height="50" fill="#b9946c"/><rect y="146" width="320" height="6" fill="#d3b58e"/><rect y="0" width="320" height="8" fill="#8a6449"/>
    ${[[56, '月', '#f7e2d8'], [160, '方', '#dcebee'], [264, '肪', '#fbeec6']].map(([x, k, c]) => `<path d="M${x} 8v8" stroke="#6b4a35" stroke-width="2"/><rect x="${x - 38}" y="20" width="80" height="74" fill="#2a2924" opacity=".1"/><rect x="${x - 40}" y="16" width="80" height="74" fill="${c}"/><rect x="${x - 43}" y="14" width="86" height="5" rx="2.500" fill="#8a6449"/><rect x="${x - 43}" y="87" width="86" height="5" rx="2.500" fill="#8a6449"/>${big(x, 73, k, 52)}`).join('')}
    ${L(108, 62, '＋', 20, 'middle', '', 700)}${L(212, 62, '＝', 20, 'middle', '', 700)}
    ${shadow(56, 154, 20)}${person(56, 154, 1.25, { top: '#6a98bd' })}
    <circle cx="146" cy="129" r="19" fill="#f3cfae"/><path d="M126 131Q124 106 146 107Q160 107 165 120Q148 116 140 122Q138 134 130 142Q126 138 126 131Z" fill="#5a4334"/><circle cx="154" cy="126" r="1.900" fill="${INK}"/><ellipse cx="159" cy="137" rx="4" ry="5" fill="#8e3b30"/><path d="M172 129q5 8 0 16M181 124q8 13 0 26M190 119q11 18 0 36" stroke="#4f7fa8" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M130 158q2 -10 16 -10t16 10z" fill="#5f9f7f"/>
    ${shadow(264, 154, 34)}<ellipse cx="264" cy="150" rx="36" ry="6" fill="${WHITE}"/><path d="M236 149Q234 124 256 122Q288 118 292 148Q266 156 236 149Z" fill="#e6d3a6"/><path d="M236 145Q236 123 256 120Q284 118 289 142Q264 149 236 145Z" fill="#fbf1dc"/><path d="M244 138q8 -10 20 -8" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${tag(56, 178, 'からだ')}${tag(154, 178, 'おと「ほう」')}${tag(258, 178, 'どうぶつの あぶら', null, null, 11.5)}`);

  add('bfw-neutral', '320 210', 'ちゅうせいしぼうのちゅうせいは、でんきをおびていないといういみ', `
    ${bg(210, '#d6e2ea')}${desk(144, 210)}
    ${shadow(80, 172, 62)}<path d="M22 152h116l-8 20h-100z" fill="#8a6449"/><rect x="18" y="146" width="124" height="9" rx="4" fill="#b0835a"/>
    <rect x="16" y="46" width="128" height="100" rx="14" fill="#f8efdc"/>${trig(42, 96, 1.4)}
    ${shadow(236, 172, 66)}<rect x="172" y="46" width="132" height="124" rx="10" fill="#4f7f73"/><rect x="172" y="46" width="132" height="8" rx="4" fill="#72a093"/><rect x="180" y="58" width="116" height="66" rx="6" fill="#fbf1d9"/>
    <path d="M194 108A46 46 0 0 1 282 108" stroke="#c4b594" stroke-width="4" fill="none"/><path d="M238 116V74" stroke="#c9634e" stroke-width="3" stroke-linecap="round"/><circle cx="238" cy="116" r="5" fill="${INK}"/>${L(194, 90, '−', 18, 'middle', '#4f7fa8', 700)}${L(282, 90, '＋', 18, 'middle', '#c9634e', 700)}
    ${L(238, 153, '＋−なし', 15, 'middle', WHITE, 700)}
    <path d="M172 136C156 136 160 118 146 118" stroke="#5d6c75" stroke-width="3.500" fill="none" stroke-linecap="round"/><circle cx="144" cy="118" r="4" fill="#5d6c75"/>
    ${tag(80, 26, 'ちゅうせいしぼう')}${tag(160, 192, 'でんきを おびない ＝ ちゅうせい', null, null, 13)}`);

  add('bfw-fat', '320 220', 'えいごのファットは、ふるいえいごの「つめこむ」のかこぶんしで、「つめこまれた」といういみだった', `
    ${bg(220, '#c9b491')}<path d="M40 0V168M96 0V168M152 0V168M208 0V168M264 0V168" stroke="#b69d76" stroke-width="2.500"/><rect y="166" width="320" height="54" fill="#a5825b"/><rect y="164" width="320" height="4" fill="#8a6449"/>
    ${shadow(104, 194, 62)}
    <path d="M62 84C36 104 34 176 56 192H152C174 176 172 104 146 84Z" fill="#a87a4a"/><path d="M62 84C36 104 34 176 56 192H104C86 170 84 110 96 84Z" fill="#c2935f"/>
    <path d="M58 84Q104 72 150 84L146 94Q104 104 62 94Z" fill="#7d5a38"/>
    ${[[74, 80], [92, 74], [112, 73], [132, 79], [84, 66], [103, 60], [122, 65]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#d08c3e"/><circle cx="${x - 2}" cy="${y - 2}" r="8" fill="#e5b058"/>`).join('')}
    <path d="M56 88Q104 106 152 88L148 100Q104 116 60 100Z" fill="#d6ab76"/><path d="M58 130q-6 20 2 40M148 124q8 24 0 48M104 128q-6 18 0 36" stroke="#94683c" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    ${arrow(103, 46, 180, 22, '#b8503c', 11)}
    ${shadow(196, 196, 24)}${person(196, 196, 1.9, { top: '#5f7f5a', bottom: '#7d6047', hair: '#a8682c', arm: `<path d="M6 -21.500L8.600 -13.500M-6 -21L-17 -28" stroke="#5f7f5a" stroke-width="3.600" stroke-linecap="round"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="-18.800" cy="-29" r="2" fill="#f3cfae"/>` })}
    <rect x="196" y="30" width="112" height="66" rx="12" fill="${WHITE}"/>${L(252, 58, 'ファット', 19, 'middle', '#b8503c', 700)}${L(252, 82, '「つめこまれた」', 12.5, 'middle')}`);

  add('bfw-adeps', '320 220', 'しぼうそしきはえいごでアディポース・ティシュー。アディポースはラテンごのアデプス（あぶら）から', `
    <rect width="150" height="220" fill="#ecd9b4"/><rect x="150" width="170" height="220" fill="#d3e4ea"/><rect y="162" width="150" height="58" fill="#cbb084"/><rect x="150" y="162" width="170" height="58" fill="#a9b9c4"/>
    <path d="M8 40H136L128 28H16Z" fill="#d5cbb8"/><rect x="8" y="40" width="128" height="10" fill="#efe7d8"/><rect x="14" y="50" width="16" height="112" fill="#e6ddcc"/><path d="M24 50h6v112h-6zM128 50h4v112h-4z" fill="#c4b8a2"/><rect x="116" y="50" width="12" height="112" fill="#e6ddcc"/><rect x="8" y="158" width="128" height="8" fill="#d5cbb8"/>
    <rect x="34" y="56" width="78" height="48" rx="2" fill="#f8f2e6"/>
    <path d="M52 134h42q-2 20 -13 22v6h-16v-6q-11 -2 -13 -22z" fill="#b8693f"/><path d="M52 134h12q0 16 7 22v6h-6v-6q-11 -2 -13 -22z" fill="#d08a5c"/><ellipse cx="73" cy="134" rx="21" ry="5" fill="#8a4a2c"/><ellipse cx="73" cy="134" rx="16" ry="3.500" fill="#f0cf73"/>
    ${arrow(172, 82, 90, 24, '#e09d62', 9)}
    ${shadow(240, 166, 62)}<rect x="180" y="24" width="126" height="126" rx="8" fill="#4f5d65"/><path d="M230 150h26l6 14h-38z" fill="#6f7f88"/><rect x="187" y="31" width="112" height="112" rx="3" fill="#f7dcc0"/>
    ${[[202, 108], [226, 102], [251, 106], [277, 102], [214, 129], [240, 127], [265, 128], [285, 122]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="#d9ae48"/><circle cx="${x - 1}" cy="${y - 1}" r="11" fill="#f5dc8f"/><circle cx="${x + 11}" cy="${y + 3}" r="2" fill="#b8655a"/>`).join('')}<path d="M187 31h112v52h-112z" fill="${WHITE}"/>
    ${L(73, 77, 'アデプス', 16, 'middle', '#8a4a2c', 700)}${L(73, 96, '「あぶら」', 12, 'middle')}${tag(74, 118, 'ラテンご')}${L(243, 54, 'アディポース', 16, 'middle', '', 700)}${L(243, 74, 'しぼうの', 12, 'middle')}
    ${tag(160, 190, 'しぼうそしき＝アディポース・ティシュー')}`);

  add('bfw-calorie', '320 220', 'カロリーは、フランスごをとおって、ラテンごのカロル（ねつ）から', `
    ${bg(220, '#dcebee')}${cloud(112, 26, 0.7)}${cloud(222, 30, 0.7)}<path d="M0 132Q80 116 160 128T320 122V220H0Z" fill="#a9c79a"/><path d="M0 178Q80 160 160 170T320 160V192Q240 180 160 192T0 200Z" fill="#e6d3a6"/>
    <path d="M16 136V82h72v54z" fill="none"/><path d="M12 78H92L52 56Z" fill="#d5cbb8"/><rect x="12" y="78" width="80" height="8" fill="#efe7d8"/>${[18, 36, 58, 76].map(x => `<rect x="${x}" y="86" width="10" height="60" fill="#efe7d8"/><rect x="${x + 7}" y="86" width="3" height="60" fill="#c4b8a2"/>`).join('')}<rect x="8" y="146" width="88" height="8" fill="#d5cbb8"/>
    <path d="M40 160h24l-5 9h-14z" fill="#8a6449"/>${flame(52, 160, 1.15)}
    <path d="M132 100h56v56h-56z" fill="#f8efdc"/><path d="M126 102L138 78H182L194 102Z" fill="#6f7f94"/><path d="M126 102L138 78H146L140 102Z" fill="#8d9cb0"/><rect x="140" y="110" width="11" height="17" fill="#8fbdd0"/><rect x="169" y="110" width="11" height="17" fill="#8fbdd0"/><rect x="153" y="130" width="14" height="26" fill="#8a6449"/><path d="M160 78V46" stroke="#8a7a69" stroke-width="2.500"/><path d="M161 46h9v20h-9z" fill="#4f7fa8"/><path d="M170 46h9v20h-9z" fill="${WHITE}"/><path d="M179 46h9v20h-9z" fill="#c9634e"/>
    ${shadow(268, 162, 36)}${bag(234, 72, 68, 90, '#e09d62', '#c47f45')}<rect x="242" y="90" width="52" height="54" rx="3" fill="${WHITE}"/>${flame(268, 132, 1.2)}
    ${arrow(124, 178, 90, 22, '#c97f3e', 9)}${arrow(228, 174, 90, 22, '#c97f3e', 9)}
    ${tag(52, 34, 'カロル', null, null, 15)}${tag(62, 204, 'ラテンご「ねつ」')}${tag(170, 204, 'フランスご')}${tag(268, 52, 'カロリー', null, null, 15)}`);

  add('bfw-look', '320 230', 'おかしやパンのふくろのうらのげんざいりょうめいで、植物油脂、豚脂、牛脂などの油と脂のじをさがす', `
    ${bg(230, '#dcc39c')}<path d="M0 74H320M0 150H320" stroke="#c9ab82" stroke-width="2"/><path d="M196 0H320V230H196Z" fill="#cddfd6"/><path d="M196 0h5v230h-5z" fill="#b5cdc1"/>
    ${bag(12, 14, 172, 186, '#d98472', '#b8503c')}<rect x="26" y="34" width="146" height="146" rx="3" fill="${WHITE}"/><path d="M34 60h130" stroke="#c4b594" stroke-width="1.500"/>
    ${L(36, 53, 'げんざいりょうめい', 12.5)}${L(36, 76, 'こむぎこ、さとう、', 12.5)}
    <rect x="34" y="92" width="70" height="24" rx="4" fill="#f5dc8f"/><rect x="118" y="92" width="38" height="24" rx="4" fill="#f3c4bd"/>${L(69, 110, '植物油脂', 15, 'middle', '', 700)}${L(106, 110, '、', 13)}${L(137, 110, '豚脂', 15, 'middle', '', 700)}
    <rect x="34" y="124" width="38" height="24" rx="4" fill="#f3c4bd"/>${L(53, 142, '牛脂', 15, 'middle', '', 700)}${L(74, 142, '、たまご ……', 12.5)}
    <path d="M155 124L184 158" stroke="#8a6449" stroke-width="9" stroke-linecap="round"/><circle cx="137" cy="104" r="25" fill="none" stroke="#5d6c75" stroke-width="5"/>
    <path d="M258 78V34" stroke="#5f8f55" stroke-width="3"/><path d="M258 72q-18 -2 -22 -16q18 0 22 16zM258 66q16 -4 20 -18q-18 2 -20 18z" fill="#7fb06a"/>${[[258, 28], [248, 34], [268, 34], [252, 22], [264, 22]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#f2cf4b"/>`).join('')}<path d="M236 78q22 -10 44 0z" fill="#a98a63"/>
    ${shadow(258, 172, 32)}${pig(256, 150, 1.25)}
    ${tag(258, 96, '油は しょくぶつ？', null, null, 11.5)}${tag(258, 192, '脂は どうぶつ？', null, null, 11.5)}`);

  // ---------- どこへ いく ----------
  add('bfg-quiz', '320 240', 'いしやえいようし、トレーナー150にんにきくと、はんぶんよりおおくがエネルギーかねつになるとこたえた。ほかにきんにくになる、うんちででる、というこたえもあった', (() => {
    const card = (y, c, d, ic, t, x = '') => `<rect x="112" y="${y + 2}" width="200" height="34" rx="9" fill="${d}"/><rect x="112" y="${y}" width="200" height="34" rx="9" fill="${c}"/><circle cx="131" cy="${y + 17}" r="14" fill="${WHITE}"/>${at(131, y + 17, 1, ic)}${x ? L(152, y + 15, t, 13, 'start', '', 700) + L(152, y + 29, x, 11.5) : L(152, y + 22, t, 13, 'start', '', 700)}`;
    return `${room(240, 176, '#dfe9e6', '#c9b08c')}
    ${shadow(52, 206, 46)}${person(26, 196, 1.75, { top: WHITE, bottom: '#8fa3ad', hair: '#4a3a30' })}${at(26, 196, 1.75, `<path d="M-3.500 -23.500Q-4 -17 0 -16T3.500 -23.500" stroke="#5d6c75" stroke-width="1.200" fill="none"/><circle cy="-15.500" r="1.500" fill="#5d6c75"/>`)}
    ${person(80, 196, 1.75, { top: '#c9634e', bottom: '#3f434e', hair: '#6b4a35' })}${at(80, 196, 1.75, `<circle cy="-18" r="1.600" fill="#f2cf6b"/>`)}
    ${person(53, 208, 1.75, { top: '#7fb58f', bottom: '#4f6f8c', long: true, hair: '#5a4334' })}${at(53, 208, 1.75, `<path d="M-4 -21H4V-12Q0 -11 -4 -12Z" fill="${WHITE}"/>`)}
    ${[[26, 96], [53, 84], [80, 96]].map(([x, y]) => L(x, y + 14, '？', 22, 'middle', '#4f7fa8', 700)).join('')}
    ${card(42, '#f0bd8a', '#d08c50', flame(0, 9, 0.75), 'ねつ・エネルギー', 'はんぶんより おおい')}
    ${card(84, '#efc4c4', '#cf8f93', `<path d="M-10 7Q-11 -1 -6 -3L-4 -9Q0 -11 2 -8L1 -3Q9 -5 10 2Q10 8 2 8Z" fill="#f3cfae"/><path d="M-1 -2Q6 -4 8 1" stroke="#d79c86" stroke-width="1.600" fill="none" stroke-linecap="round"/>`, 'きんにくに なる')}
    ${card(126, '#d6b48c', '#a87a4a', `<path d="M-9 8Q-12 2 -6 1Q-8 -4 -2 -5Q-2 -8 1 -10Q5 -7 4 -4Q8 -3 6 1Q12 2 9 8Z" fill="#8a5a3c"/>`, 'うんちで でる')}
    ${card(168, '#a9d0b4', '#5f9f7f', `<circle cx="-4" r="7" fill="#f3cfae"/><path d="M-11 0Q-11 -8 -3 -8Q1 -7 2 -4Q-5 -4 -6 4Q-10 4 -11 0Z" fill="#5a4334"/><path d="M5 0q2 -3 4 0t3 0M5 4q2 -3 4 0t2 0" stroke="#6a98bd" stroke-width="2" fill="none" stroke-linecap="round"/>`, 'いき（せいかい）')}
    <circle cx="290" cy="185" r="9" fill="none" stroke="#c9634e" stroke-width="4"/>
    ${tag(160, 22, 'しぼうは どこへ いく？', null, null, 14)}${tag(200, 222, '150にんに きいた（2014ねん）')}`;
  })());
})();
