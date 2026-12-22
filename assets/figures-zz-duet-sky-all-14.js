// 説明図：そらとけしき その14（ちきゅうしょう・つきの おおきさの さっかく）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const back = (id, h, stops) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect width="320" height="${h}" fill="url(#${id})"/>`;
  const NIGHT = [[0, '#232a4a'], [1, '#4c5480']];
  const dots = (l, c = '#eef0f6') => `<g fill="${c}">${l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
  const two = (x, y, a, b, w, z = 13) => `<g class="lb"><rect x="${x - w / 2}" y="${y - 19}" width="${w}" height="38" rx="12" fill="${WHITE}"/>${T(x, y - 3, a, z, '', 'middle', 700)}${T(x, y + 13, b, 12)}</g>`;
  const YEL = ['#f2e2a4', '#d9c27c', '#fbf2cc'];
  const maria = c => `<path d="M-14 -29C-4 -32 2 -24 1 -17C0 -9 -8 -6 -14 -8C-18 -4 -17 4 -20 9C-24 13 -33 9 -34 0C-35 -8 -30 -13 -26 -15C-26 -22 -21 -27 -14 -29ZM5 -22C11 -25 17 -20 16 -14C22 -13 26 -7 24 -2C29 1 29 9 24 10C20 9 19 5 16 5C15 10 10 11 9 6C10 1 6 -2 6 -7C2 -10 1 -19 5 -22ZM-13 9C-7 7 0 10 -1 16C-3 22 -10 23 -14 19C-17 23 -24 21 -23 15C-21 11 -17 13 -13 9Z" fill="${c[1]}"/><ellipse cx="29" cy="-13" rx="4" ry="5" fill="${c[1]}"/><circle cx="-4" cy="31" r="2.600" fill="${c[2]}"/><circle cx="-13" cy="-1" r="2" fill="${c[2]}"/><circle cx="14" cy="24" r="2.400" fill="${c[1]}" opacity=".6"/><circle cx="6" cy="-32" r="1.800" fill="${c[1]}" opacity=".6"/>`;
  const phase = (x, y, r, k, rot = 0, c = YEL, dark = '#454c6b') => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${+(r / 40).toFixed(3)})"><circle r="40" fill="${c[0]}"/>${maria(c)}${k >= 1 ? '' : `<path d="M0 -40.300A40.300 40.300 0 0 0 0 40.300A${f1(Math.abs(1 - 2 * k) * 40)} 40.300 0 0 ${k < 0.5 ? 0 : 1} 0 -40.300Z" fill="${dark}"/>`}</g>`;
  const phaseL = (x, y, r, k, rot = 0, c = YEL, dark = '#454c6b') => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${+(r / 40).toFixed(3)})"><circle r="40" fill="${c[0]}"/>${maria(c)}<path d="M0 -40.300A40.300 40.300 0 0 1 0 40.300A${f1(Math.abs(1 - 2 * k) * 40)} 40.300 0 0 ${k < 0.5 ? 1 : 0} 0 -40.300Z" fill="${dark}"/></g>`;
  const glow = (x, y, r, c = '#f4e6ae') => `<circle cx="${x}" cy="${y}" r="${f1(r * 1.5)}" fill="${c}" opacity=".12"/><circle cx="${x}" cy="${y}" r="${f1(r * 1.22)}" fill="${c}" opacity=".18"/>`;
  const note = (y, s, z = 13, x = 160) => tag(x, y, s, null, null, z);
  const STARS = [[18, 20, 1.2], [58, 12, 1], [104, 28, 1.2], [150, 14, 1], [198, 24, 1.2], [246, 12, 1], [304, 24, 1.2], [310, 74, 1], [12, 66, 1]];
  const history = (rows, col, year, line) => `<path d="M27 30V${rows.length * 41 - 12}" stroke="${line}" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/>${rows.map(([y, a, b, c, pic], i) => { const t = 7 + i * 41; return `<rect x="27" y="${t}" width="286" height="37" rx="11" fill="${WHITE}"/><circle cx="27" cy="${t + 18.5}" r="19.500" fill="${WHITE}"/><g transform="translate(27 ${t + 18.5})"><circle r="17" fill="${c}"/>${pic}</g><g class="lb">${T(53, t + (col ? 23 : 15.5), y, 13, year, 'start', 700)}${T(col || (60 + [...y].reduce((n, k) => n + (/\d/.test(k) ? 7.4 : 13), 0)).toFixed(1), t + 15.5, a, 12, '', 'start', col ? '' : 700)}${T(col || 53, t + 30.5, b, 12, '', 'start')}</g>`; }).join('')}`;
  const ASH = ['#7c87a8', '#66718f', '#8f9ab8'];
  // かけた つき。くらい ところも うっすら みえる。l=1 で ひだりが ひかる
  const ash = (x, y, r, k, rot = 0, l = 0, c = ASH) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${+(r / 40).toFixed(3)})"><circle r="40" fill="${c[0]}"/>${maria(c)}<path${l ? ' transform="scale(-1 1)"' : ''} d="M0 -40.300A40.300 40.300 0 0 1 0 40.300A${f1(Math.abs(1 - 2 * k) * 40)} 40.300 0 0 ${k < 0.5 ? 0 : 1} 0 -40.300Z" fill="#fbf0c4"/></g>`;
  const SEA = '<path d="M-14 -10C-10 -17 -2 -18 3 -15C7 -13 6 -8 2 -7C-2 -5 -3 -1 -7 -1C-11 -2 -16 -5 -14 -10ZM4 1C9 -2 16 1 16 5C14 12 9 17 5 17C2 13 4 9 2 6C1 4 2 2 4 1Z" fill="#6bab78"/><path d="M-7 -18.500Q0 -21.500 7 -18.700Q0 -16 -7 -18.500ZM-15 7Q-9 4 -4 7T4 6Q-1 10 -7 9.500T-15 7ZM5 -6Q10 -9 16 -6Q11 -4 5 -6Z" fill="#fffdf8" opacity=".9"/>';
  // つきから みた ちきゅう。ひだりが ひかり、みぎが かげ。k は ひかる わりあい
  const earth = (x, y, r, k = 1, g = 1) => `<g transform="translate(${x} ${y}) scale(${+(r / 20).toFixed(3)})">${g ? '<circle r="23" fill="#8fc0dc" opacity=".22"/>' : ''}<circle r="20" fill="#5b97c4"/>${SEA}${k >= 1 ? '' : `<path d="M0 -20.200A20.200 20.200 0 0 1 0 20.200A${f1(Math.abs(1 - 2 * k) * 20)} 20.200 0 0 ${k < 0.5 ? 1 : 0} 0 -20.200Z" fill="#1c2547" opacity=".8"/>`}</g>`;
  const ray = (x1, y1, x2, y2, c, w = 7, tail = '') => { const L = Math.hypot(x2 - x1, y2 - y1), a = f1(Math.atan2(x2 - x1, y1 - y2) * 180 / Math.PI); return tail ? `<path d="M${x1} ${y1}L${f1(x2 - (x2 - x1) / L * w)} ${f1(y2 - (y2 - y1) / L * w)}" stroke="${c}" stroke-width="${f1(w * 0.6)}" stroke-dasharray="${tail}"/>${arrow(x2, y2, a, w * 1.2, c, w)}` : arrow(x2, y2, a, f1(L), c, w); };
  const dusk = (id, h) => back(id, h, [[0, '#2b3260'], [0.45, '#6d6496'], [0.72, '#e39a80'], [0.85, '#f6c694']]);
  const moon = (x, y, r, rot = 0) => phase(x, y, r, 1, rot);
  const house = (x, y, s, c = '#c98a72', d = '#7a4a42') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16 0V-18L0 -30L16 -18V0Z" fill="${c}"/><path d="M6 0V-25.500L16 -18V0Z" fill="${INK}" opacity=".14"/><path d="M-20 -16L0 -33L20 -16L17 -13L0 -27L-17 -13Z" fill="${d}"/><path d="M-10 -14h8v8h-8ZM2 -12h7v12h-7Z" fill="#fbdc8e"/></g>`;
  const bar = (x1, x2, y, c = '#e9a35f') => `<path d="M${x1} ${y - 6}V${y + 6}M${x2} ${y - 6}V${y + 6}M${x1} ${y}H${x2}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;

  // ---------- しょくぶつまで わかる ----------
  add('mn-es-life', '320 270', '2012ねん、ヨーロッパなんてんてんもんだいはVLTでちきゅうしょうをしらべ、くも・うみ・しょくぶつがあることをよみとった。つきをおおきなかがみにして、ちきゅうをとおくのほしのようにみた', `${back('mn-es-life-s', 270, [[0, '#1f2645'], [0.6, '#565488'], [1, '#a5788c']])}${dots([...STARS, [112, 110, 1.2], [226, 98, 1], [20, 124, 1.2]])}
    ${earth(46, 58, 32)}<path d="M186 86L202 118" stroke="#a5743f" stroke-width="11" stroke-linecap="round"/><circle cx="168" cy="54" r="40" fill="#a5743f"/><circle cx="168" cy="54" r="36" fill="#cf9a55"/>${ash(168, 54, 31, 0.12, 130)}<path d="M150 36Q158 28 170 28" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" fill="none" opacity=".55"/>
    ${ray(84, 56, 126, 54, '#8fc4e4', 7)}${ray(206, 72, 250, 122, '#8fc4e4', 6, '6 4')}
    <path d="M150 176Q190 150 230 152T320 146V270H150Z" fill="#a9694f"/><path d="M0 172Q90 158 170 168T320 178V270H0Z" fill="#8f5745"/>
    ${[[246, 154, 1.1], [292, 151, 0.85]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20 0V-10H20V0Z" fill="#9aa5b0"/><path d="M-17 -10V-32L-12 -36H12L17 -32V-10Z" fill="#dfe5ea"/><path d="M8 -36H12L17 -32V-10H8Z" fill="#a9b4be"/><path d="M-6 -36H5V-14H-6Z" fill="#39426a"/><path d="M-3 -14L-3 -30H2V-14Z" fill="#8fa0b4"/><path d="M-17 -20H-6M8 -20H17" stroke="#b7c1ca" stroke-width="1.500"/></g>`).join('')}
    ${[[40, '#7fa6c4', 'くも'], [108, '#a5cbe0', 'うみ'], [176, '#e4dcc0', 'しょくぶつ']].map(([x, c, t]) => `<circle cx="${x}" cy="188" r="25" fill="${WHITE}"/><circle cx="${x}" cy="188" r="22.500" fill="${c}"/>${tag(x, 222, t, null, null, 13)}`).join('')}${cloud(43, 190, 0.62)}<path d="M85.700 186q5 -5 11 0t11 0t11 0t11 -.500A22.500 22.500 0 0 1 86 192Z" fill="#4f89b0"/><path d="M92 198q4 -4 8 0t8 0t8 0t8 0" stroke="#dcecf0" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M176 206V186" stroke="#4f7a52" stroke-width="3" stroke-linecap="round"/><path d="M176 194Q160 194 160 180Q175 180 176 194ZM176 188Q177 172 192 172Q192 187 176 188Z" fill="#5f9f7f"/>
    ${tag(104, 116, 'おおきな かがみ', null, null, 13)}${two(266, 186, 'VLT', '2012ねん', 74, 15)}${note(251, 'ちきゅうを とおくの ほしの ように みる', 14)}`);

  // ---------- みてみよう ----------
  add('mn-look-earthshine', '320 254', 'しんげつから2〜3にちあとのひのいりの30ぷんあと、にしのひくいそらで、あかるいほそいところと、くらいところのまるいかたちをくらべる', `${dusk('mn-look-earthshine-s', 226)}${dots([[18, 18, 1.2], [70, 30, 1], [26, 84, 1.2], [300, 14, 1], [310, 96, 1.2]])}<ellipse cx="272" cy="178" rx="96" ry="44" fill="#fbdc9e" opacity=".5"/>
    ${glow(206, 96, 40)}${ash(206, 96, 40, 0.1, 50)}<path transform="rotate(50 206 96)" d="M206 52A44 44 0 0 0 206 140" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="3 6" stroke-linecap="round" fill="none"/>
    <path d="M118 142L170 118" stroke="#f0e2b0" stroke-width="2.500" stroke-dasharray="1 7" stroke-linecap="round"/><path d="M0 176Q100 160 200 172T320 168V254H0Z" fill="#4d6a62"/><path d="M0 194Q140 182 320 192V254H0Z" fill="#33504f"/>${house(286, 184, 0.8, '#6f6284', '#4f4668')}${tree(250, 184, 0.8, '#4d8468')}${tree(20, 186, 1.1)}
    ${shadow(88, 209, 22)}${person(88, 207, 2, { top: '#e0a04e', bottom: '#5a6a8c', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L14 -27" stroke="#e0a04e" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="15" cy="-28" r="1.900" fill="#f3cfae"/>' })}
    ${tag(112, 34, 'くらい ところも まるく みえる？', 184, 82, 13)}${two(160, 230, 'あかるい ところ と くらい ところを くらべる', 'ひの いりの 30ぷん あと・にしの そら', 304, 13)}`);

  // ---------- しゃしんで はかる ----------
  add('mn-ill-photo', '320 250', 'しずみかけのつきとたかいつきを、おなじズームのしゃしんでくらべると、はばはおなじ', `<defs><linearGradient id="mn-ill-photo-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#39406c"/><stop offset="1" stop-color="#8f7ba4"/></linearGradient><linearGradient id="mn-ill-photo-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f2645"/><stop offset="1" stop-color="#39426a"/></linearGradient></defs>${bg(250, '#c79a6c')}<path d="M0 52H320M0 110H320M0 168H320M0 222H320" stroke="#b5875a" stroke-width="2"/>
    ${[[12, 'a'], [168, 'b']].map(([x, g]) => `<path d="M${x + 4} 22h140v156h-140Z" fill="${INK}" opacity=".2"/><path d="M${x} 16h140v156h-140Z" fill="${WHITE}"/><path d="M${x + 8} 24h124v116h-124Z" fill="url(#mn-ill-photo-${g})"/>`).join('')}
    ${moon(82, 88, 24, 55)}<path d="M20 122Q60 112 90 118T144 114V140H20Z" fill="#33504f"/>${house(40, 126, 0.7, '#6f6284', '#4f4668')}${house(120, 126, 0.6, '#6f6284', '#4f4668')}${tree(62, 124, 0.6, '#4d6a62')}${dots([[34, 36, 1.2], [116, 40, 1], [130, 70, 1]])}
    ${moon(238, 76, 24)}${dots([[188, 38, 1.2], [206, 118, 1], [286, 44, 1.2], [280, 112, 1.2], [192, 84, 1]])}
    ${bar(58, 106, 54)}${bar(214, 262, 42)}
    <path d="M58 60V84M106 60V84M214 48V72M262 48V72" stroke="#e9a35f" stroke-width="1.600" stroke-dasharray="3 3"/><g class="lb">${T(82, 161, 'ちへいせんの ちかく', 12.5)}${T(238, 161, 'たかい ところ', 12.5)}</g>
    <path d="M108 196h104v0h-104Z" fill="none"/><path d="M32 186h36l5 7h17v30H20V193h8Z" fill="#3d4456"/><path d="M20 201H90V214H20Z" fill="#5a6378"/><circle cx="55" cy="207" r="13" fill="#2b3040"/><circle cx="55" cy="207" r="9" fill="#5b97c4"/><circle cx="52" cy="204" r="3" fill="#cfe3ee"/><rect x="76" y="195" width="8" height="5" rx="1" fill="#f2cf6b"/>
    ${note(206, 'しゃしんで はかると おなじ はば', 13.5, 206)}`);

  // ---------- すこし とおい ----------
  add('mn-ill-farther', '320 244', 'ちへいせんのつきは、あたまのうえのつきよりやく1.5パーセントとおい', `${back('mn-ill-farther-s', 244, [[0, '#1f2645'], [1, '#3f4775']])}${dots([[14, 20, 1.2], [140, 14, 1], [306, 20, 1.2], [20, 200, 1], [180, 206, 1.2], [300, 190, 1], [250, 84, 1.2]])}
    ${earth(80, 138, 56, 0.5)}
    <path d="M84 56L268 122" stroke="#f2cf6b" stroke-width="3.500" stroke-linecap="round"/><path d="M170 138H266" stroke="#8fc4e4" stroke-width="3.500" stroke-linecap="round"/><path d="M80 84V196" stroke="${WHITE}" stroke-width="1.600" stroke-dasharray="4 4" opacity=".6"/><path d="M80 138H134" stroke="#e9a35f" stroke-width="3" stroke-dasharray="6 4"/>
    ${glow(288, 134, 18)}${phaseL(288, 134, 18, 0.5, 0, YEL, '#565e82')}
    ${person(80, 83, 0.95, { top: '#e0a04e' })}<g transform="rotate(90 135 138)">${person(135, 138, 0.95, { top: '#5f9f7f', long: true })}</g>
    ${tag(210, 40, 'ちへいせんに みえる ひと', 85, 65, 12.5)}${tag(216, 184, 'まうえに みえる ひと', 156, 143, 12.5)}
    ${note(222, 'ちへいせんの つきは やく 1.5パーセント とおい', 12)}`);

  // ---------- むかしの せつめい ----------
  add('mn-ill-history-timeline', '320 257', 'ちへいせんのつきがおおきくみえるわけの、むかしのせつめいのねんぴょう。きげんぜん4せいきアリストテレス、142ねんごろプトレマイオス、200ねんごろクレオメデス、1039ねんごろイブン・アル＝ハイサム、1900ねんだいじっけん、2000ねんカウフマンおやこ', `${back('mn-ill-history-timeline-s', 257, [[0, '#262b4b'], [1, '#5c5990']])}${history([
    ['まえ4せいき', 'アリストテレス', 'おおきく みせる かがみに たとえた', '#a5743f', '<path d="M3 6L10 13" stroke="#6b4c36" stroke-width="4" stroke-linecap="round"/><circle cx="-2" cy="-2" r="10.500" fill="#e5b97c"/><circle cx="-2" cy="-2" r="8.500" fill="#39426a"/><circle cx="-2" cy="-2" r="6.500" fill="#f2e2a4"/><path d="M-6 -5q3 -3 5 0q0 3 -3 3ZM0 0q3 -1 3 2q-3 2 -3 -2Z" fill="#d9c27c"/>'],
    ['142', 'プトレマイオス', 'くうきで ひかりが まがるから', '#7fa6c4', '<path d="M-17 2Q0 -4 17 2A17 17 0 0 1 -17 2Z" fill="#cfe3ee"/><circle cx="8" cy="-9" r="4.500" fill="#fbf0c4"/><path d="M4 -5L0 0Q-3 5 -9 8" stroke="#e98f3e" stroke-width="2.200" fill="none" stroke-linecap="round"/><circle cx="-10" cy="9" r="2" fill="#3a3833"/>'],
    ['200', 'クレオメデス', 'もやで とおくに かんじるから', '#6a6596', '<circle cy="-1" r="8.500" fill="#f2e2a4"/><path d="M-13 1H9M-9 5.500H13M-11 10H8" stroke="#e4e0f0" stroke-width="3" stroke-linecap="round" opacity=".9"/>'],
    ['1039', 'イブン・アル＝ハイサム', 'そらの ドームが ひらたく みえるから', '#39426a', '<path d="M-14 7Q-13 -5 0 -5T14 7Z" fill="#6f86b4"/><path d="M-14 7Q-13 -5 0 -5T14 7" stroke="#fffdf8" stroke-width="1.800" fill="none"/><path d="M-15 7H15A17 17 0 0 1 -15 7Z" fill="#4d6a62"/><circle cx="12" cy="3" r="4" fill="#f2e2a4"/><circle cy="-6" r="2.500" fill="#f2e2a4"/>'],
    ['1900ねんだい', 'はじめ', 'じっけんで しらべはじめる', '#c9b184', '<path d="M-10 -10H7V11H-10Z" fill="#fffdf8"/><path d="M-5 -12H2V-8H-5Z" fill="#8a5c30"/><circle cx="-5" cy="-2" r="3.500" fill="#e0b352"/><circle cx="3" cy="-2" r="2" fill="#e0b352"/><path d="M-7 4H4M-7 7.500H1" stroke="#9fb0bd" stroke-width="1.500"/><path d="M5 9L12 -4" stroke="#c9634e" stroke-width="2.400" stroke-linecap="round"/>'],
    ['2000', 'カウフマンおやこ', 'じっけん', '#5f9f7f', '<path d="M-14 15Q-14 3 -5 3T3 15Z" fill="#4f6f8c"/><circle cx="-5" cy="-4" r="6" fill="#f3cfae"/><path d="M-11 -4Q-11 -11 -5 -11T1 -4Q-2 -7 -5 -7T-11 -4Z" fill="#a9a39a"/><path d="M1 16Q1 6 8 6T15 14Z" fill="#c9634e"/><circle cx="8" cy="0" r="5" fill="#f3cfae"/><path d="M3 0Q3 -6 8 -6T13 0Q11 -2.500 8 -2.500T3 0Z" fill="#5a4334"/>'],
  ], 0, '#4b5a94', '#aeb0d6')}`);

  // ---------- くうきでは おおきく ならない ----------
  const fish = (x, y, s, o) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><path d="M10 0L20 -8Q17 0 20 8Z" fill="#c97040"/><path d="M-15 0Q-4 -12 12 0Q-4 12 -15 0Z" fill="#e58f55"/><path d="M-15 0Q-4 12 12 0Q-2 5 -15 0Z" fill="#c97040"/><circle cx="-8" cy="-1.500" r="1.500" fill="${INK}"/></g>`;
  add('mn-ill-refraction', '320 262', 'うすいくうきからこいみずのなかをみると、ものはおおきくみえる。つきをみるときは、めがくうきのなかで、つきはもっとうすいうちゅうにあるので、ぎゃくになる', `<path d="M0 0H160V262H0Z" fill="#d6e8ee"/><path d="M0 104H160V262H0Z" fill="#7db3cc"/><path d="M0 104H160V110H0Z" fill="#cfe8f0"/><path d="M0 206Q60 196 160 204V262H0Z" fill="#c9b184"/><path d="M0 92H58V262H0Z" fill="#a9825e"/><path d="M0 92H62V99H0Z" fill="#c9a076"/><path d="M48 99H58V262H48Z" fill="#8a6449"/>${cloud(118, 18, 0.55)}
    ${shadow(36, 93, 13)}${person(36, 92, 1.35, { top: '#e0a04e', bottom: '#5a6a8c' })}<path d="M50 53L86 104L88 146M50 53L118 104L132 146" stroke="#f6f3e4" stroke-width="2" stroke-dasharray="5 4" fill="none"/>
    ${fish(108, 156, 2, 0.45)}${fish(110, 168, 1.1, 1)}<path d="M88 188q4 -3 8 0t8 0M116 194q4 -3 8 0t8 0" stroke="#a5cfe0" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M160 0H320V262H160Z" fill="#1f2645"/>${dots([[178, 50, 1.2], [214, 70, 1], [300, 56, 1.2], [226, 48, 1], [306, 88, 1]])}<path d="M160 118Q240 98 320 118V262H160Z" fill="#6f93b8"/><path d="M160 146Q240 128 320 146V262H160Z" fill="#8fb3cf"/><path d="M160 206Q240 194 320 204V262H160Z" fill="#4d6a62"/>
    ${glow(272, 72, 17)}${moon(272, 72, 17)}<path d="M212 156L228 126L262 88" stroke="#f0e2b0" stroke-width="2" stroke-dasharray="5 4" fill="none"/>${shadow(200, 206, 13)}${person(200, 205, 1.35, { top: '#5f9f7f', bottom: '#5a6a8c' })}<path d="M158 0h4v262h-4z" fill="${WHITE}"/>
    ${tag(107, 44, 'くうき → みず', null, null, 12.5)}${tag(240, 24, 'うちゅう（うすい）', null, null, 12.5)}${tag(266, 164, 'くうき（こい）', null, null, 12)}${tag(80, 234, 'おおきく みえる', null, null, 14)}${two(240, 234, 'ぎゃくなので', 'おおきくは ならない', 140, 13.5)}`);

  // ---------- ひらたい そら ----------
  add('mn-ill-dome', '320 246', 'ちへいせんのほうにはいえやきがたくさんみえるので、そらのドームがひらたいおわんのようにかんじる。とおくにかんじるつきは、おおきいものだとうけとる', `${bg(246, '#8d96bb')}<path d="M16 186C18 118 78 82 160 82S302 118 304 186Z" fill="#39406c"/><path d="M34 186C38 128 88 96 160 96S282 128 286 186Z" fill="#4c5480"/><path d="M16 186C18 118 78 82 160 82S302 118 304 186" stroke="#e8e4d4" stroke-width="4" fill="none"/>${dots([[70, 134, 1.2], [104, 112, 1], [120, 142, 1.2], [206, 116, 1.2], [242, 138, 1], [56, 160, 1]])}
    <path d="M168 154L292 142M168 160L294 176" stroke="#f0e2b0" stroke-width="2" stroke-dasharray="6 4"/><path d="M157 142L151 88M163 142L169 88" stroke="#f0e2b0" stroke-width="2" stroke-dasharray="6 4"/>
    ${glow(294, 158, 17)}${moon(294, 158, 17, -50)}${glow(160, 82, 9)}${moon(160, 82, 9)}
    <path d="M0 184H320V246H0Z" fill="#4d6a62"/><path d="M0 200Q160 190 320 200V246H0Z" fill="#33504f"/>
    ${house(196, 187, 0.62)}${tree(214, 187, 0.75)}${house(234, 187, 0.55, '#d9b27c', '#8a5c30')}${tree(252, 186, 0.6, '#4d8468')}${house(267, 186, 0.45)}${tree(280, 185, 0.45)}${house(122, 187, 0.62, '#d9b27c', '#8a5c30')}${tree(102, 187, 0.75)}${house(82, 187, 0.55)}${tree(64, 186, 0.6, '#4d8468')}${house(48, 186, 0.45, '#d9b27c', '#8a5c30')}${tree(34, 185, 0.45)}
    ${shadow(160, 203, 14)}${person(160, 202, 1.45, { top: '#e0a04e', bottom: '#5a6a8c' })}
    ${tag(206, 58, 'ちかい？', 164, 78, 14)}${tag(276, 104, 'とおい？', 292, 148, 14)}${note(225, 'ひらたい おわんの ように かんじる そら', 14)}`);

  // ---------- 2ばい ちかく ----------
  add('mn-ill-twice', '320 246', 'ちへいせんのつきは、たかいそらのつきのちょっけいの2ばいちかくにみえることもある', `${back('mn-ill-twice-s', 246, [[0, '#232a4a'], [0.75, '#6d6496'], [1, '#a5889f']])}${dots([...STARS, [180, 90, 1.2], [300, 120, 1]])}
    ${glow(98, 134, 40)}${moon(98, 134, 40, -50)}<path d="M0 160Q80 148 170 160T320 150V246H0Z" fill="#4d5a6e"/>${house(34, 168, 0.9, '#6f6284', '#4f4668')}${tree(64, 170, 0.9, '#4d6a62')}${house(136, 168, 0.75, '#6f6284', '#4f4668')}${tree(160, 168, 0.8, '#4d6a62')}${house(292, 164, 0.8, '#6f6284', '#4f4668')}<path d="M0 178Q160 164 320 176V246H0Z" fill="#33504f"/>
    ${glow(246, 62, 21)}${moon(246, 62, 21)}${bar(58, 138, 78)}${bar(225, 267, 98)}
    ${shadow(212, 207, 18)}${person(212, 205, 1.6, { top: '#c9634e', bottom: '#5a6a8c', long: true })}
    ${tag(98, 56, '2ばい ちかく', null, null, 15)}${tag(246, 118, '1', null, null, 15)}${note(227, 'みえかたの ちょっけい（ほんとうは おなじ）', 13.5)}`);

  // ---------- まんなかに おく じっけん ----------
  const mid = (x, y) => `<circle cx="${x}" cy="${y}" r="8.500" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="6.500" fill="#e98f3e"/>`;
  add('mn-ill-halfway', '320 256', 'じっけんで、じぶんとつきのまんなかにもうひとつのつきをおいてもらうと、ちへいせんのつきでは36メートル、たかいつきでは8.6メートルのところにおいた。ちへいせんのつきをやく4.2ばいとおくにかんじていた', `${back('mn-ill-halfway-s', 256, [[0, '#232a4a'], [0.65, '#5d5f90']])}${dots([...STARS, [230, 60, 1.2], [280, 90, 1], [214, 104, 1]])}<path d="M0 158H320V256H0Z" fill="#4d6a62"/><path d="M0 158H320V164H0Z" fill="#6a8578"/><path d="M0 200Q140 184 320 196V256H0Z" fill="#33504f"/>
    ${glow(290, 158, 16)}${moon(290, 158, 16, -50)}<path d="M40 158H272" stroke="#f2cf6b" stroke-width="3.500" stroke-dasharray="8 5"/><path d="M36 152L66 122" stroke="#8fc4e4" stroke-width="3.500" stroke-dasharray="8 5"/>
    ${glow(74, 114, 12)}${moon(74, 114, 12)}${mid(160, 158)}${mid(52, 136)}${shadow(30, 196, 12)}${person(30, 194, 1.1, { top: '#e0a04e', bottom: '#5a6a8c' })}
    ${tag(140, 72, '45どの たかさの つき', 78, 108, 13)}${tag(112, 186, '8.62メートル', 56, 136, 13)}${tag(214, 122, 'まんなか 36.17メートル', 164, 154, 13)}${tag(254, 190, 'ちへいせんの つき', 288, 168, 13)}
    ${two(160, 230, 'ちへいせんの つきを', 'やく 4.2ばい とおくに かんじた', 230, 14.5)}`);

  // ---------- あたまの なかと くち ----------
  add('mn-ill-paradox', '320 282', 'あたまのなかではとおいとかんじておおきくしているのに、きくと10にんちゅう9にんが、おおきいほうがちかいとこたえた', `<defs><g id="mn-ill-paradox-p">${person(0, 0, 1, { arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L10.500 -30" stroke="#c9634e" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="11" cy="-31.500" r="1.900" fill="#f3cfae"/>' })}</g></defs>${back('mn-ill-paradox-s', 282, [[0, '#232a4a'], [0.6, '#6d6496']])}${dots([[14, 12, 1.2], [104, 16, 1], [310, 74, 1.2], [116, 100, 1], [8, 96, 1]])}
    ${glow(56, 56, 36)}${moon(56, 56, 36, -50)}<path d="M0 142Q80 130 160 140T320 134V282H0Z" fill="#4d5a6e"/><path d="M0 188H320V282H0Z" fill="#33504f"/>
    ${shadow(74, 191, 20)}${person(74, 189, 1.75, { top: '#5f9f7f', bottom: '#5a6a8c' })}
    <circle cx="111" cy="112" r="4" fill="${WHITE}"/><circle cx="117" cy="84" r="6" fill="${WHITE}"/><path d="M130 22Q140 6 162 12Q190 2 214 10Q250 2 276 12Q304 8 310 28Q320 44 306 58Q290 72 262 66Q236 74 210 67Q180 74 158 66Q132 70 126 52Q114 38 130 22Z" fill="${WHITE}"/>
    <path d="M136 116L90 140L140 134Z" fill="#fbe3a8"/><rect x="124" y="90" width="188" height="56" rx="15" fill="#fbe3a8"/><g class="lb">${T(218, 32, 'あたまの なか', 13)}${T(218, 54, '「とおいから おおきい」', 14.5, '', 'middle', 700)}${T(218, 111, 'くちで こたえる', 13)}${T(218, 133, '「おおきいから ちかい」', 14.5, '', 'middle', 700)}</g>
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<use href="#mn-ill-paradox-p" x="${20 + i * 30}" y="240"/>`).join('')}<path d="M280 198V244" stroke="#8a93bb" stroke-width="1.600" stroke-dasharray="3 3"/>${person(300, 240, 1, { top: '#9aa0ae', bottom: '#6d7484' })}
    ${tag(54, 106, 'おおきく みえる', null, null, 12.5)}${note(263, '10にんちゅう 9にんが「ちかい」と こたえた', 13.5)}`);
})();
