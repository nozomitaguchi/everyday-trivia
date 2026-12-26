// 場面の図：ふく かぜ（うみかぜ・りくかぜ、かぜを はかる れきし）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  // ---------- 部品 ----------
  const back = (id, h, stops, x = 0, w = 320) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect x="${x}" width="${w}" height="${h}" fill="url(#${id})"/>`;
  const DAY = [[0, '#9fd0e4'], [0.8, '#e2f1ee']], NIGHT = [[0, '#2f3f66'], [0.8, '#5d739a']], DUSK = [[0, '#d9b7bd'], [0.8, '#f8dcb4']], DAWN = [[0, '#b9cfe0'], [0.8, '#fae3c6']];
  const moon = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M4 -13A13 13 0 1 0 12 6A11 11 0 0 1 4 -13Z" fill="#f3e3ab"/>`;
  const stars = a => `<path d="${a.map(([x, y]) => `M${x} ${y}h.1`).join('')}" stroke="#f3e3ab" stroke-width="2.600" stroke-linecap="round"/>`;
  const ripple = (x, y, n, c = '#cfe6f0') => `<path d="M${x} ${y}q5 -4 10 0${'t10 0'.repeat(n)}" stroke="${c}" stroke-width="2.200" fill="none" stroke-linecap="round"/>`;
  // 旗。d=1 で右へ、-1 で左へ なびく。0 は たれる
  const flag = (x, y, h, d, s = 1, c = '#cf5a4a', k = '#b04235') => `<path d="M${x} ${y}V${y - h}" stroke="#8a6246" stroke-width="${f1(3.4 * s)}" stroke-linecap="round"/><circle cx="${x}" cy="${y - h - 1}" r="${f1(3.2 * s)}" fill="#e5b844"/><g transform="translate(${x} ${y - h + 4}) scale(${(d || 1) * s} ${s})">${d ? `<path d="M1 0C11 -6 18 7 32 1V20C18 26 11 13 1 19Z" fill="${c}"/><path d="M1 11C11 6 18 19 32 12V20C18 26 11 13 1 19Z" fill="${k}"/>` : `<path d="M1 0Q9 2 10 10L12 30Q8 33 6 29Q4 33 1 29Z" fill="${c}"/><path d="M6 6L7 29Q8 33 12 30L10 10Q9 5 6 6Z" fill="${k}"/>`}</g>`;
  const gust = (x, y, l, c = WHITE, d = 1, w = 3) => `<path transform="translate(${x} ${y}) scale(${d} 1)" d="M0 0H${l}q9 0 9 -7t-8 -6.500q-5 .5 -5 5" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  const house = (x, y, s = 1, lit = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-18 0V-24H18V0Z" fill="${lit ? '#b9aea0' : '#f8efdc'}"/><path d="M6 -24H18V0H6Z" fill="${lit ? '#9d9388' : '#e6d6b8'}"/><path d="M-23 -22L0 -42L23 -22Z" fill="${lit ? '#8f4a40' : '#c9634e'}"/><path d="M0 -42L23 -22H8Z" fill="${lit ? '#763a32' : '#a84c39'}"/><rect x="-12" y="-17" width="10" height="9" rx="1" fill="${lit ? '#f7d774' : '#a9cfe0'}"/><rect x="7" y="-14" width="7" height="14" fill="#8a6246"/></g>`;
  const boat = (x, y, s = 1, d = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -6V-32" stroke="#7d553a" stroke-width="2.400" stroke-linecap="round"/><path d="M2 -31L17 -9H2Z" fill="${d ? '#c3c9d4' : WHITE}"/><path d="M-2 -27L-13 -9H-2Z" fill="${d ? '#a7665a' : '#e2705c'}"/><path d="M-19 -6H19L13 4H-13Z" fill="${d ? '#6b4b3c' : '#a5754f'}"/><path d="M5 -6H19L13 4H3Z" fill="${d ? '#543a2f' : '#7d553a'}"/></g>`;
  // 海が左、陸が右の海べ
  const coast = (x, w, y, h, m, o = {}) => {
    const { d = 0, hot = 0 } = o, b = x + w, s = d ? ['#4a6f96', '#3c5d83', '#8c8570', '#6f7a6c'] : ['#6fb0d3', '#5b9fca', hot ? '#eec48f' : '#ecd5a3', hot ? '#dda56e' : '#d3b67e'];
    return `<path d="M${x} ${y}H${m + 14}V${h}H${x}Z" fill="${s[0]}"/><path d="M${x} ${y + (h - y) * 0.5}H${m + 14}V${h}H${x}Z" fill="${s[1]}"/><path d="M${m - 16} ${h}Q${m - 4} ${y + 10} ${m + 14} ${y - 2}Q${m + 30} ${y - 7} ${b} ${y - 7}V${h}Z" fill="${s[2]}"/><path d="M${m + 6} ${h}Q${m + 22} ${y + 18} ${b} ${y + 14}V${h}Z" fill="${s[3]}"/>`;
  };
  const L = (x, y, s, size = 13, c = INK) => `<g class="lb">${T(x, y, s, size, c, 'middle', 700)}</g>`;

  // ---------- あたたまりやすくて ひえやすい ----------
  const thermo = (x, y, v, c) => `<rect x="${x - 7}" y="${y - 78}" width="14" height="84" rx="7" fill="${WHITE}"/><rect x="${x + 2}" y="${y - 74}" width="5" height="76" rx="2.500" fill="#d9e1e3"/><circle cx="${x}" cy="${y + 4}" r="12" fill="${WHITE}"/><rect x="${x - 3}" y="${y - v}" width="6" height="${v}" rx="3" fill="${c}"/><circle cx="${x}" cy="${y + 4}" r="8.500" fill="${c}"/><circle cx="${x - 3}" cy="${y + 1}" r="2.400" fill="${WHITE}" opacity=".5"/><path d="${[18, 32, 46, 60].map(t => `M${x + 9} ${y - t}h6`).join('')}" stroke="${WHITE}" stroke-width="2" stroke-linecap="round"/>`;
  const RED = '#d9584a', BLUE = '#4f86b8';
  add('wind-land-sea-heat', '320 226', 'りくは うみより あたたまりやすくて ひえやすい。ひるは りくの ほうが あたたかく、よるは りくの ほうが つめたい', `
    ${back('wind-land-sea-heat-a', 226, DAY, 0, 160)}${back('wind-land-sea-heat-b', 226, NIGHT, 160, 160)}
    ${sun(28, 30, 13)}${cloud(136, 60, 0.6)}${moon(292, 30, 0.9)}${stars([[184, 58], [226, 48], [250, 22], [268, 58], [312, 70]])}
    ${coast(0, 160, 136, 226, 80, { hot: 1 })}${coast(160, 160, 136, 226, 240, { d: 1 })}
    ${ripple(8, 154, 2)}${ripple(2, 186, 3)}${ripple(168, 154, 2, '#8fa9c4')}${ripple(162, 186, 3, '#8fa9c4')}
    ${house(141, 131, 0.62)}${house(301, 131, 0.62, 1)}
    ${thermo(44, 150, 26, BLUE)}${thermo(108, 150, 62, RED)}${thermo(204, 150, 40, RED)}${thermo(268, 150, 17, BLUE)}
    ${tag(40, 180, 'うみ')}${tag(114, 180, 'りく')}${tag(200, 180, 'うみ')}${tag(274, 180, 'りく')}
    ${tag(80, 24, 'ひる', null, null, 13)}${tag(218, 24, 'よる', null, null, 13)}
    <rect y="198" width="160" height="28" fill="#f3d3a3"/><rect x="160" y="198" width="160" height="28" fill="#2f3f66"/>
    ${L(82, 217, 'りくが あたたかい', 12.5)}${L(240, 217, 'りくが つめたい', 12.5, '#fff')}`);

  // ---------- うみかぜ・りくかぜ ----------
  const dash = (d, tx, ty, r, c) => `<path d="${d}" stroke="${c}" stroke-width="4" stroke-dasharray="8 7" stroke-linecap="round" fill="none"/><path transform="translate(${tx} ${ty}) rotate(${r})" d="M0 -9L8 5H-8Z" fill="${c}"/>`;
  add('wind-sea-breeze', '320 236', 'はれた ひの ひる。あたたまった りくの うえで くうきが のぼり、じめんの ちかくでは うみから りくへ うみかぜが ふく。うえの ほうでは はんたいに りくから うみへ ながれて、ぐるりと まわる', `
    ${back('wind-sea-breeze-s', 236, DAY)}${sun(290, 28, 15)}
    ${coast(0, 320, 168, 236, 150, { hot: 1 })}${ripple(14, 186, 3)}${ripple(74, 198, 3)}${boat(36, 176, 0.9)}
    ${house(296, 162, 0.95)}
    <path d="M190 156q-6 -8 0 -16t0 -16t0 -16M246 156q-6 -8 0 -16t0 -16t0 -16" stroke="#e8894a" stroke-width="3" stroke-linecap="round" fill="none" opacity=".55"/>
    ${arrow(218, 62, 0, 74, '#d9704c', 11)}
    ${dash('M204 44H90', 82, 44, -90, '#7f95a3')}${dash('M66 58V106', 66, 116, 180, '#7f95a3')}
    ${arrow(204, 146, 90, 134, BLUE, 17)}
    ${flag(262, 170, 58, 1, 0.75)}${person(240, 182, 0.9, { top: '#e5b844', long: true })}
    ${L(130, 151, 'うみかぜ', 14, '#fff')}
    ${tag(144, 22, 'うえでは はんたい')}${tag(60, 218, 'うみ', null, null, 13)}${tag(232, 218, 'あたたまった りく', null, null, 13)}`);
  add('wind-land-breeze', '320 236', 'よるは りくの ほうが はやく ひえる。じめんの ちかくでは りくから うみへ りくかぜが ふく', `
    ${back('wind-land-breeze-s', 236, NIGHT)}${moon(34, 32, 1.1)}${stars([[74, 20], [112, 60], [186, 18], [246, 26], [300, 48], [18, 84], [276, 84]])}
    ${coast(0, 320, 168, 236, 150, { d: 1 })}${ripple(14, 186, 3, '#8fa9c4')}${ripple(74, 200, 3, '#8fa9c4')}
    <path d="M278 162L281 104H297L300 162Z" fill="#d5d0c8"/><path d="M291 104H297L300 162H292Z" fill="#aaa69f"/><path d="M280.200 120H297.800L298.800 136H279.300Z" fill="#a9594b"/><rect x="281" y="90" width="16" height="13" fill="#f7d774"/><path d="M277 103h24v3h-24zM279 90L289 81L299 90Z" fill="#7b4038"/>
    ${dash('M70 128V72', 70, 60, 0, '#d99a86')}${dash('M88 48H194', 206, 48, 90, '#b7bfcc')}${dash('M222 64V106', 222, 118, 180, '#b7bfcc')}
    ${arrow(92, 148, -90, 148, '#8fc0de', 17)}
    ${house(252, 166, 0.9, 1)}${flag(208, 176, 62, -1, 0.75)}
    ${L(158, 153, 'りくかぜ', 14, '#23385a')}
    ${tag(60, 218, 'うみ', null, null, 13)}${tag(244, 218, 'ひえた りく', null, null, 13)}`);

  // ---------- はねだの うみかぜ・りくかぜ（1キロ＝120、100メートル＝12） ----------
  const G = 166, plane = (x, y, s, d) => `<g transform="translate(${x} ${y}) scale(${s * d} ${s})"><path d="M-26 -14L-18 -14L-10 -3H-22Z" fill="${BLUE}"/><path d="M-25 -5H16Q27 -4 28 1Q26 5 16 5H-14Q-23 4 -25 -5Z" fill="${WHITE}"/><path d="M-22 1H28Q26 5 16 5H-14Q-19 4 -22 1Z" fill="#c9d5dc"/><path d="M6 1H-6L-16 11H-10Z" fill="#8fa3ad"/><path d="M-10 -1.500h.1M-3 -1.500h.1M4 -1.500h.1M11 -1.500h.1" stroke="#5d7f99" stroke-width="2.600" stroke-linecap="round"/></g>`;
  const tower = (x, d) => `<path d="M${x - 3} ${G}L${x - 2} ${G - 12}H${x + 2}L${x + 3} ${G}Z" fill="${d ? '#a9adb8' : '#dfe3e2'}"/><path d="M${x - 6} ${G - 17}H${x + 6}L${x + 4} ${G - 11}H${x - 4}Z" fill="${d ? '#f7d774' : '#5d7f99'}"/><path d="M${x - 5} ${G - 19.500}h10v2.500h-10z" fill="${WHITE}"/>`;
  add('wind-haneda', '320 236', 'はねだくうこうの しりょうの うみかぜと りくかぜ。うみかぜは たかさ 100メートルから 1キロメートル、1びょうに 5から6メートル。りくかぜは たかさ やく 100メートル、1びょうに 2から3メートル', `
    <defs><linearGradient id="wind-haneda-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b9fca" stop-opacity=".3"/><stop offset="1" stop-color="#5b9fca" stop-opacity=".75"/></linearGradient></defs>
    ${back('wind-haneda-a', 236, DAY, 0, 160)}${back('wind-haneda-b', 236, NIGHT, 160, 160)}${moon(296, 28, 0.8)}${stars([[178, 64], [212, 52], [262, 60], [304, 88], [186, 104]])}
    <rect y="46" width="160" height="120" fill="url(#wind-haneda-w)"/><path d="M0 46H160" stroke="${WHITE}" stroke-width="2.200" stroke-dasharray="6 5"/>
    <rect x="160" y="154" width="160" height="12" fill="#a9d3ea" opacity=".75"/><path d="M160 154H320M0 154H160" stroke="${WHITE}" stroke-width="2" stroke-dasharray="6 5"/>
    <rect y="${G}" width="160" height="70" fill="#a9bf94"/><rect x="160" y="${G}" width="160" height="70" fill="#54677a"/><path d="M0 ${G}H60V174H0Z" fill="#5b9fca"/><path d="M160 ${G}H220V174H160Z" fill="#3c5d83"/><path d="M60 ${G}H160V174H60Z" fill="#8d979c"/><path d="M220 ${G}H320V174H220Z" fill="#6d7886"/><path d="M68 170H156M228 170H316" stroke="${WHITE}" stroke-width="1.600" stroke-dasharray="9 7"/>
    ${tower(146, 0)}${tower(306, 1)}
    ${[78, 108, 138].map(y => arrow(98, y, 90, 74, WHITE, 9)).join('')}${arrow(228, 160, -90, 44, WHITE, 5)}
    ${plane(131, 94, 0.72, 1)}
    ${tag(50, 46, '1キロ', null, null, 12)}${tag(258, 136, '100メートル', 200, 154, 12)}${tag(250, 108, 'ひくくて よわい')}
    ${L(80, 22, 'うみかぜ（ひる）', 14)}${L(222, 22, 'りくかぜ（よる）', 13.5, '#fff')}
    <g class="lb">${T(80, 196, 'たかさ', 12)}${T(80, 211, '100メートル〜1キロ', 12, '', 'middle', 700)}${T(80, 228, '1びょうに 5〜6メートル', 12)}${T(240, 196, 'たかさ', 12, '#fff')}${T(240, 211, 'やく 100メートル', 12, '#fff', 'middle', 700)}${T(240, 228, '1びょうに 2〜3メートル', 12, '#fff')}</g>`);

  // ---------- なぎ ----------
  const nagi = (id, x, y, st, o, art, a, b) => `<g transform="translate(${x} ${y})"><g clip-path="url(#wind-nagi-clip)">${back(`wind-nagi-${id}`, 128, st, 0, 159)}${o.sky}${coast(0, 159, 84, 128, 74, o)}${ripple(6, 99, 2, o.d ? '#8fa9c4' : '#dcebf2')}${boat(32, 90, 0.62, o.d)}${house(140, 78, 0.55, o.d)}${art}</g>${tag(80, 113, a + '・' + b, null, null, 12.5)}</g>`;
  add('wind-nagi', '320 260', 'あさは なぎで かぜが やむ。ひるは うみから りくへ うみかぜ。ゆうがたは また なぎ。よるは りくから うみへ りくかぜ', `<defs><clipPath id="wind-nagi-clip"><rect width="159" height="129"/></clipPath></defs>${bg(260, '#f6e7cd')}
    ${nagi('a', 0, 0, DAWN, { sky: sun(20, 66, 10) }, flag(104, 84, 46, 0, 0.75), 'あさ', 'なぎ')}
    ${nagi('b', 161, 0, DAY, { sky: sun(80, 20, 10) }, flag(104, 84, 46, 1, 0.75) + arrow(92, 58, 90, 56, BLUE, 9), 'ひる', 'うみかぜ')}
    ${nagi('c', 0, 131, DUSK, { sky: sun(130, 46, 9) }, flag(104, 84, 46, 0, 0.75), 'ゆうがた', 'なぎ')}
    ${nagi('d', 161, 131, NIGHT, { d: 1, sky: moon(136, 22, 0.7) + stars([[20, 20], [50, 34], [88, 16]]) }, flag(104, 84, 46, -1, 0.75) + arrow(10, 58, -90, 56, '#a9d3ea', 9), 'よる', 'りくかぜ')}
    ${L(62, 50, 'しーん', 14)}${L(62, 180, 'しーん', 14)}
    <circle cx="160" cy="62" r="11" fill="${WHITE}"/>${next(157, 62)}<circle cx="160" cy="194" r="11" fill="${WHITE}"/>${next(157, 194)}
    <circle cx="160" cy="130" r="11" fill="${WHITE}"/>${arrow(154.5, 135.5, 225, 13, '#c97f3e', 5)}`);

  // ---------- さかと とうあつせん ----------
  const iso = [0, 1, 2, 3, 4, 5].map(i => { const l = 92 - 14 * i, r = 122 + 37 * i, h = 9 + 10.5 * i; return `<ellipse cx="${(l + r) / 2}" cy="206" rx="${(r - l) / 2}" ry="${h}"/>`; }).join('');
  add('wind-isobar-slope', '320 270', 'さかが きゅうな ほど みずは はやく ながれる。てんきずの せん（とうあつせん）が つまって いる ところも、かぜが つよい', `
    ${back('wind-isobar-slope-s', 140, DAY)}${cloud(276, 26, 0.8)}
    <path d="M0 122L24 116L88 34Q104 20 122 34Q200 84 320 112V140H0Z" fill="#8fbe7b"/><path d="M0 122L24 116L88 34Q96 27 104 26Q80 70 72 140H0Z" fill="#7aad6a"/>
    <path d="M100 26Q82 50 66 74T26 126L48 126Q66 100 82 76T108 27Z" fill="#5b9fca"/><path d="M92 44L46 116M99 42L60 106" stroke="${WHITE}" stroke-width="2.400" stroke-linecap="round" stroke-dasharray="16 7"/><path d="M20 126q3 -9 9 -5q5 -8 11 -1q7 -5 10 6z" fill="${WHITE}"/>
    <path d="M110 27Q150 58 200 78T320 106V113Q250 98 196 84T108 29Z" fill="#5b9fca"/><path d="M150 60q8 5 16 8M206 84q10 4 20 6" stroke="${WHITE}" stroke-width="1.800" stroke-linecap="round" fill="none"/>
    ${tree(206, 116, 0.7, '#4f9a6e')}${tree(290, 124, 0.6, '#4f9a6e')}
    ${arrow(30, 88, 218, 34, '#e09d62', 9)}${arrow(238, 72, 108, 18, '#e09d62', 5)}
    <rect y="134" width="320" height="136" fill="#d8bd97"/><rect x="8" y="142" width="308" height="122" rx="6" fill="#b89a70" opacity=".5"/>
    <clipPath id="wind-isobar-slope-c"><rect x="6" y="139" width="308" height="122" rx="6"/></clipPath><g clip-path="url(#wind-isobar-slope-c)"><rect x="6" y="139" width="308" height="122" fill="#eaf3f4"/><path d="M6 238Q70 224 130 240T240 232L250 262H6Z" fill="#d5e3c4"/><g fill="none" stroke="#5f7480" stroke-width="2">${iso}</g></g>
    ${arrow(12, 206, -90, 66, BLUE, 12)}${arrow(270, 206, 90, 40, BLUE, 6)}
    ${tag(55, 15, 'きゅう・はやい')}${tag(236, 52, 'ゆるい・ゆっくり')}
    ${tag(152, 153, 'てんきずの せん', 158, 174)}
    ${tag(80, 246, 'つまって いる・つよい', null, null, 11.5)}${tag(236, 246, 'あいて いる・よわい', null, null, 11.5)}`);

  // ---------- きせつふう ----------
  const lay = (pts, x0) => 'M' + pts.map(([a, b]) => `${f1(x0 + (a - 108) * 3.55)} ${f1(38 + (52 - b) * 4.4)}`).join('L') + 'Z';
  const LAND = [[108, 64], [140, 64], [141, 53], [140, 48], [136, 45], [132, 43], [130, 42.3], [128, 40], [127.5, 39.3], [129.4, 37], [129.2, 35.2], [127.5, 34.5], [126.3, 34.7], [126.7, 37], [125, 38], [124.5, 40], [121.5, 39], [121.8, 40.6], [118, 39], [119, 37.3], [122.5, 37.2], [119.5, 35], [121.8, 31.5], [122, 30], [120, 26.5], [117, 23.5], [113.5, 22], [108, 21]];
  const JP = [[[140, 41.5], [140.3, 43.2], [141.8, 45.5], [145.3, 43.5], [143.2, 42], [141.2, 42.5]], [[141.2, 41.4], [142, 39.5], [141, 38.2], [140.8, 35.7], [139.8, 35], [138.8, 34.7], [137, 34.6], [136, 33.5], [135.2, 34.5], [132.5, 34.2], [131, 34], [131, 34.6], [133, 35.6], [136, 35.8], [137, 37.4], [138.5, 37.2], [139.8, 38.8], [140, 40.8]], [[130.9, 33.9], [132, 33.2], [131.4, 31.2], [130.2, 31.2], [129.7, 33.2]], [[132.5, 33.9], [134.6, 34.3], [134.2, 33.3], [133, 32.7], [132.3, 33.3]]];
  const map = (x, sea, land, sh) => `<rect x="${x}" width="160" height="176" fill="${sea}"/><g stroke-linejoin="round"><path d="${lay(LAND, x + 2)}" fill="${sh}" stroke="${sh}" stroke-width="3" transform="translate(1.500 2.500)"/><path d="${lay(LAND, x)}" fill="${land}" stroke="${land}" stroke-width="3"/><path d="${JP.map(p => lay(p, x)).join('')}" fill="#5f9f6f" stroke="#5f9f6f" stroke-width="2.400"/></g>`;
  add('wind-monsoon', '320 232', 'にほんの まわりの きせつふう。ふゆは たいりくから うみへ、きたにしの かぜ。なつは うみから たいりくへ、みなみひがしか みなみにしの かぜ', `<clipPath id="wind-monsoon-a"><rect width="159" height="176"/></clipPath><clipPath id="wind-monsoon-b"><rect x="161" width="159" height="176"/></clipPath>${bg(232, '#f6e7cd')}
    <g clip-path="url(#wind-monsoon-a)">${map(0, '#7fb0cf', '#e8eef0', '#b4c6d0')}</g><g clip-path="url(#wind-monsoon-b)">${map(161, '#6fb4d6', '#e8c089', '#c99a63')}</g>
    <rect y="176" width="159" height="56" fill="#cfdfe9"/><rect x="161" y="176" width="159" height="56" fill="#f4d3b0"/>
    ${arrow(98, 98, 135, 52, BLUE, 10)}${arrow(134, 142, 135, 40, BLUE, 10)}
    ${arrow(261, 116, -45, 48, RED, 10)}${arrow(236, 106, 38, 50, RED, 10)}
    ${tag(40, 22, 'たいりく')}${tag(201, 22, 'たいりく')}${tag(128, 58, 'にほん', 110, 95)}${tag(289, 58, 'にほん', 270, 97)}
    ${L(80, 198, 'ふゆ', 15)}${L(240, 198, 'なつ', 15)}<g class="lb">${T(80, 219, 'たいりくから うみへ', 12.5)}${T(240, 219, 'うみから たいりくへ', 12.5)}</g>`);

  // ---------- コリオリ ----------
  // 中心から見た角度 a から da だけまわる矢じりつきの弧。r0→r1 で内へ・外へ
  const swirl = (cx, cy, a, da, r0, r1, c) => { const p = t => { const g = (a + da * t) * Math.PI / 180, r = r0 + (r1 - r0) * t; return [f1(cx + r * Math.cos(g)), f1(cy + r * Math.sin(g))]; }, e = p(1), q = p(0.93), rot = Math.atan2(e[1] - q[1], e[0] - q[0]) * 180 / Math.PI + 90; return `<path d="M${[0, 0.2, 0.4, 0.6, 0.8, 1].map(t => p(t).join(' ')).join('L')}" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path transform="translate(${e}) rotate(${f1(rot)})" d="M0 -11L10 4H-10Z" fill="${c}"/>`; };
  const four = f => [0, 90, 180, 270].map(f).join('');
  add('wind-coriolis', '320 246', 'おおきな かぜは ちきゅうの かいてんで まがる。きあつの ひくい ところの まわりは とけいと はんたいまわり、たかい ところの まわりは とけいまわりに ふく', `
    ${bg(246, '#26365c')}${stars([[20, 18], [46, 40], [92, 14], [286, 30], [240, 12], [306, 62], [12, 64], [70, 58]])}
    <path d="M-30 122Q160 26 350 122V246H-30Z" fill="#a9d3ea" opacity=".4"/><path d="M-30 130Q160 34 350 130V246H-30Z" fill="#4f93c0"/><path d="M-30 220Q160 180 350 220V246H-30Z" fill="#3f7da8"/>
    <g transform="translate(0 9)"><circle cx="160" cy="54" r="25" fill="#5b9fca"/><path d="M146 34Q160 26 168 36Q172 46 160 48Q158 58 148 54Q138 46 146 34ZM166 58Q178 54 182 62Q176 74 166 76Q160 66 166 58Z" fill="#7fb58f"/><path d="M160 24V20M160 84V88" stroke="#e9eef2" stroke-width="3" stroke-linecap="round"/><path d="M126 52C130 72 184 74 194 56" stroke="#f0c653" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M199 46L201 61L187 55Z" fill="#f0c653"/></g>
    <g transform="translate(80 158)">${four(a => `<path transform="rotate(${a})" d="M-6 -20C16 -28 38 -16 46 14C34 0 18 -6 4 -4Z" fill="${WHITE}" opacity=".5"/>`)}<circle r="22" fill="${WHITE}" opacity=".75"/></g><circle cx="240" cy="158" r="58" fill="#8fd0e4" opacity=".28"/><circle cx="240" cy="158" r="30" fill="#c5ecf0" opacity=".35"/>
    ${four(a => swirl(80, 158, a + 20, -62, 57, 44, '#2c5f8e'))}${four(a => swirl(240, 158, a + 20, 62, 40, 54, '#d9704c'))}
    ${tag(80, 158, 'ひくい', null, null, 13)}${tag(240, 158, 'たかい', null, null, 13)}
    ${tag(160, 16, 'すすむ むきの みぎへ まがる', null, null, 13)}
    ${L(80, 236, 'とけいと はんたい', 13.5, '#fff')}${L(240, 236, 'とけいまわり', 13.5, '#fff')}`);

  // ---------- みてみよう ----------
  const pair = (x, y) => `${person(x, y, 1.15, { top: '#5f9f7f', bottom: '#5a5f70' })}${person(x + 24, y + 2, 0.82, { top: '#e5b844', bottom: '#c9634e', long: true, hair: '#6b4a35' })}`;
  add('wind-look', '320 232', 'うみの ちかくで、ひると ゆうがたに はたが どっちに なびくか くらべる。ひるは うみから ふいて くると よそうして みる。おとなと いっしょに', `
    ${back('wind-look-a', 232, DAY, 0, 160)}${back('wind-look-b', 232, DUSK, 160, 160)}${sun(72, 26, 12)}${sun(296, 124, 12)}
    ${coast(0, 160, 150, 232, 60)}${coast(160, 160, 150, 232, 220)}${ripple(4, 166, 2)}${ripple(164, 166, 2)}
    ${flag(92, 156, 84, 1)}${flag(252, 156, 84, 0)}${pair(114, 188)}${pair(274, 188)}
    ${arrow(82, 112, 90, 62, BLUE, 10)}
    <circle cx="214" cy="102" r="18" fill="${WHITE}"/>${L(214, 110, '？', 22, '#4f7fa8')}
    ${tag(28, 180, 'うみ')}${tag(188, 180, 'うみ')}
    <rect y="193" width="320" height="39" fill="#f3d9ae"/>
    ${L(80, 209, 'ひる', 14)}${L(240, 209, 'ゆうがた', 14)}<g class="lb">${T(80, 225, 'うみから くる？', 12.5)}${T(240, 225, 'どっちかな', 12.5)}</g>
    <path d="M160 0V232" stroke="${WHITE}" stroke-width="2.500"/>`);

  // ---------- かぜの とう ----------
  const relief = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s} 1)" fill="${c}"><circle cx="-13" cy="-4" r="4"/><path d="M-10 -1Q0 -5 8 1Q16 6 20 4Q14 11 2 8Q-6 8 -10 -1Z"/><path d="M-4 -2Q2 -13 13 -11Q8 -4 2 0Z"/><path d="M-9 1L-19 4" stroke="${c}" stroke-width="2.600" stroke-linecap="round"/></g>`;
  add('wh-tower', '320 270', 'アテネのかぜのとう。8かくけいのとうのてっぺんに、うみのかみトリトンのかたちのかざみがあり、かべにはかぜがひとのすがたでほられている', `
    ${back('wh-tower-s', 270, [[0, '#8cc3de'], [0.8, '#f3ead6']])}${cloud(48, 62, 0.8)}
    <path d="M0 172L30 156L44 134H104L122 158L190 176H320V270H0Z" fill="#c9bb98"/><path d="M50 134V118H98V134Z" fill="#e6d8b8"/><path d="M46 118L74 106L102 118Z" fill="#d6c094"/><path d="M57 133V120M66 133V120M75 133V120M84 133V120M92 133V120" stroke="#b9a37a" stroke-width="3"/>
    <path d="M0 196Q160 178 320 194V270H0Z" fill="#b9c08a"/><path d="M0 238Q160 226 320 236V270H0Z" fill="#a3ad75"/>${tree(28, 218, 1.1, '#7f9a68')}${tree(296, 214, 1, '#7f9a68')}
    ${shadow(170, 236, 74, 9, 0.2)}
    <path d="M88 226H232L240 236H80Z" fill="#d6c094"/><path d="M94 218H226L232 226H88Z" fill="#e6d2a6"/>
    <path d="M100 98H132V218H100Z" fill="#fbf0d8"/><path d="M132 98H188V218H132Z" fill="#f0dfb9"/><path d="M188 98H220V218H188Z" fill="#cdb78a"/>
    <path d="M100 98H132V126H100Z" fill="#efdfbc"/><path d="M132 98H188V126H132Z" fill="#e3cf9f"/><path d="M188 98H220V126H188Z" fill="#b9a274"/>
    ${relief(160, 114, 1, '#fff8e6')}${relief(116, 114, 0.6, '#d3bd8d')}${relief(204, 114, 0.6, '#e2cfa3')}
    <path d="M96 126H224V131H96Z" fill="#c4ac7a"/><path d="M92 90H228L224 98H96Z" fill="#e6d2a6"/><path d="M188 90H228L224 98H188Z" fill="#c4ac7a"/>
    <path d="M92 90L156 62H164L228 90Z" fill="#d9a87c"/><path d="M164 62L228 90H188Z" fill="#b0835a"/><path d="M156 62L132 90M164 62L188 90" stroke="#b98d63" stroke-width="1.600"/>
    <path d="M148 218V180Q160 170 172 180V218Z" fill="#8a7550"/>
    <path d="M160 62V50" stroke="#5f6a58" stroke-width="3.400" stroke-linecap="round"/>
    <path d="M157 48Q146 52 138 47Q132 41 124 45L119 36L126 39L130 32Q133 38 142 40Q152 42 155 34V28H165L167 46Q163 51 157 48Z" fill="#5f8a78"/><circle cx="161" cy="21" r="7" fill="#5f8a78"/><path d="M154 20Q154 12 162 13Q169 14 168 21Q163 16 154 20Z" fill="#456b5b"/><path d="M165 32L186 34" stroke="#5f8a78" stroke-width="4" stroke-linecap="round"/><path d="M184 34H204M198 29L206 34L198 39" stroke="#456b5b" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    ${person(252, 240, 0.9, { top: '#f8efdc', bottom: '#c9634e' })}
    ${tag(254, 60, 'トリトンの かざみ', 167, 40)}${tag(264, 148, 'かぜの ほりもの', 208, 116, 11.5)}
    ${L(160, 260, 'まえ50ねんごろ（アテネ）', 14)}`);

  // ---------- アルベルティの いた ----------
  add('wh-alberti', '320 240', '1450ねんにアルベルティがかきのこしたふうそくけい。かぜをうけていたがかたむき、そのかたむきでかぜのちからをあらわす', `
    ${back('wh-alberti-s', 240, DAY)}
    <path d="M0 170V146H24V132H46V150H70V142Q70 112 94 104V94H98V104Q122 112 122 142V150H150V136H160V108L168 98L176 108V148H212V138H240V152H276V140H320V170Z" fill="#e3c39a"/><path d="M70 142Q70 112 96 104Q122 112 122 142Z" fill="#c9785c"/><path d="M96 104Q122 112 122 142H106Q108 118 96 104Z" fill="#ab5f47"/>
    <rect y="168" width="320" height="72" fill="#d8bd97"/><rect y="164" width="320" height="8" fill="#f3e3c4"/><path d="M0 204H320M80 172L60 204M170 172V204M260 172L280 204" stroke="#c4a67c" stroke-width="2"/>
    ${shadow(172, 206, 48, 6, 0.2)}
    <path d="M136 204H208L200 194H144Z" fill="#7d553a"/><path d="M168 196V50" stroke="#a5754f" stroke-width="8" stroke-linecap="round"/><path d="M171 196V50" stroke="#7d553a" stroke-width="3"/>
    <g transform="translate(18 0)"><path d="M236 142A92 92 0 0 1 172 158" stroke="${WHITE}" stroke-width="7" fill="none"/><path d="M236 142A92 92 0 0 1 172 158" stroke="#8a6246" stroke-width="2" stroke-dasharray="2 8" fill="none"/>
    <path d="M172 60V148" stroke="#7a8a96" stroke-width="2" stroke-dasharray="5 5"/>
    <path d="M142 56H196" stroke="#8a5c3a" stroke-width="7" stroke-linecap="round"/>
    <g transform="rotate(-38 176 58)"><path d="M176 58V88" stroke="#6b6f78" stroke-width="4"/><rect x="169" y="84" width="14" height="54" rx="3" fill="#6a98bd"/><path d="M178 84H180Q183 84 183 87V135Q183 138 180 138H178Z" fill="#4d7aa0"/><path d="M176 138V150" stroke="#6b6f78" stroke-width="2.600"/></g><circle cx="176" cy="58" r="5" fill="#e5b844"/></g>
    ${gust(84, 54, 54, BLUE)}${gust(74, 74, 66, BLUE)}${gust(88, 94, 60, BLUE)}
    ${person(284, 218, 1.45, { top: '#a94c3e', bottom: '#5a4a60', hair: '#6b4a35' })}<path d="M271 162Q270 150 284 150Q299 150 297 162Q284 156 271 162Z" fill="#a94c3e"/>
    ${tag(38, 74, 'かぜ', null, null, 13)}${tag(284, 80, 'いた', 242, 112, 13)}${tag(228, 184, 'かたむき', 226, 153)}
    ${L(130, 229, 'つよいほど、いたが よく かたむく', 13)}`);

  // ---------- ふうしゃから プロペラへ ----------
  add('wh-hooke', '320 236', 'はねやプロペラのついたふうそくけいは、おそらくふうしゃからうまれた。フックが1670ねんごろからつかった', `
    ${back('wh-hooke-s', 236, DAY)}${cloud(154, 62, 0.9)}${cloud(300, 58, 0.7)}
    <path d="M0 168Q80 152 180 166T320 160V236H0Z" fill="#a5cf90"/><path d="M0 194Q120 184 320 192V236H0Z" fill="#8cbd78"/>
    ${shadow(72, 198, 38, 6)}<path d="M46 198L56 104H86L98 198Z" fill="#f3e6d0"/><path d="M76 104H86L98 198H82Z" fill="#d3bf9d"/><path d="M52 106Q54 84 71 82Q88 84 90 106Z" fill="#a5754f"/><path d="M71 82Q88 84 90 106H78Q80 92 71 82Z" fill="#7d553a"/><path d="M64 198V178Q71 170 78 178V198Z" fill="#8a6246"/><rect x="66" y="132" width="10" height="11" rx="2" fill="#8fb4c6"/>
    <g transform="translate(70 100) rotate(18)">${four(a => `<g transform="rotate(${a})"><path d="M0 0V-56" stroke="#7d553a" stroke-width="3"/><path d="M1 -54H14V-14H1Z" fill="${WHITE}"/><path d="M1 -44H14M1 -34H14M1 -24H14M7.500 -54V-14" stroke="#c9ad84" stroke-width="1.400"/></g>`)}<circle r="5" fill="#5a4334"/></g>
    ${arrow(196, 128, 90, 40, '#e09d62', 11)}${tag(162, 102, 'おそらく')}
    ${shadow(242, 204, 26, 5)}<path d="M242 202V116" stroke="#8a6246" stroke-width="6" stroke-linecap="round"/><path d="M228 204L242 188L256 204" stroke="#8a6246" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <circle cx="242" cy="110" r="38" fill="none" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="14 9" opacity=".9"/>
    <g transform="translate(242 110)">${[10, 130, 250].map(a => `<g transform="rotate(${a})"><path d="M-2 0L-8 -27Q0 -36 8 -27L2 0Z" fill="#6a98bd"/><path d="M0 0V-32Q5 -31 8 -27L2 0Z" fill="#4d7aa0"/></g>`).join('')}<circle r="5.500" fill="#e5b844"/></g>
    ${person(290, 206, 1.25, { top: '#5a4a60', bottom: '#8a7a69', long: true, hair: '#8a6449' })}
    ${L(160, 24, 'フック（1670ねんごろから）', 14)}
    ${L(66, 225, 'ふうしゃ', 13)}${L(228, 225, 'プロペラの ふうそくけい', 13)}`);

  // ---------- ふねの 部品 ----------
  // 3本マストの帆船。n は はって いる ほの だんの 数（1〜3）。(x, y) は水ぎわ
  const ship = (x, y, s, n, lean = 0) => {
    const mast = [[-25, 2], [2, 2.6], [27, 2]], lv = [[-24, 14], [-43, 12], [-60, 9.500]];
    return `<g transform="translate(${x} ${y}) rotate(${lean}) scale(${s})"><path d="M44 -14L62 -26" stroke="#7d553a" stroke-width="2.600" stroke-linecap="round"/>${mast.map(([m]) => `<path d="M${m} -10V-82" stroke="#7d553a" stroke-width="2.600" stroke-linecap="round"/>`).join('')}${mast.map(([m, k]) => lv.map(([b, w], i) => { const t = b - (i ? 15 : 17), h = b - 1; return i < n ? `<path d="M${m - w} ${t}H${m + w}Q${m + w + 5} ${(t + h) / 2} ${m + w + 1} ${h}Q${m} ${h - 5} ${m - w} ${h}Q${m - w + 5} ${(t + h) / 2} ${m - w} ${t}Z" fill="${WHITE}"/><path d="M${m + 3} ${t}H${m + w}Q${m + w + 5} ${(t + h) / 2} ${m + w + 1} ${h}Q${m + 8} ${h - 4} ${m + 4} ${h - 3}Q${m + 9} ${(t + h) / 2} ${m + 3} ${t}Z" fill="#e6d9bd"/>` : `<path d="M${m - w} ${t + 1}H${m + w}" stroke="#cdb78f" stroke-width="4.500" stroke-linecap="round"/>`; }).join('')).join('')}<path d="M2 -82l13 3.500l-13 4Z" fill="#cf5a4a"/><path d="M-46 -19H-34V-14H46L36 5H-36Q-44 -4 -46 -19Z" fill="#8a5c3a"/><path d="M-45 -10H43.800L41 -4.500H-42Z" fill="#f0dcb0"/><path d="M-39 -1H38.800L36 5H-36Z" fill="#6b4632"/><path d="M-32 -7.200h.1M-20 -7.200h.1M-8 -7.200h.1M4 -7.200h.1M16 -7.200h.1M28 -7.200h.1" stroke="#4a3327" stroke-width="3.600" stroke-linecap="square"/></g>`;
  };
  const waves = (x, y, w, a, c, h) => { const n = Math.round(w / 20); return `<path d="M${x} ${y}${`q5 ${-a} 10 0t10 0`.repeat(n)}V${h}H${x}Z" fill="${c}"/>`; };
  // ビューフォート（ぼうしの かんちょう）
  const cap = (x, y, s, o = {}) => `${person(x, y, s, { top: '#35507a', bottom: '#e9e2d2', hair: '#8a6449', ...o })}<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 -34.500Q-8 -47 0 -47T14 -34.500Q0 -40 -14 -34.500Z" fill="#2b3a55"/><path d="M-14 -34.500Q0 -40 14 -34.500" stroke="#e5b844" stroke-width="1.300" fill="none"/><path d="M-2.500 -20h.1M-2.500 -16h.1M2.500 -20h.1M2.500 -16h.1" stroke="#e5b844" stroke-width="1.800" stroke-linecap="round"/><path d="M-7.500 -23h4M3.500 -23h4" stroke="#e5b844" stroke-width="2" stroke-linecap="round"/></g>`;

  // ---------- こうかいにっし ----------
  add('wh-logbook', '320 244', 'ふうそくけいのないふねのうえでは、かぜのつよさをことばでこうかいにっしにかいた。ビューフォートはそのきろくのしかたにふまんをもった', `
    ${bg(244, '#a57c58')}<path d="M0 34H320M0 72H320M0 110H320" stroke="#8f6847" stroke-width="2.500"/>
    <circle cx="258" cy="62" r="38" fill="#c99a4f"/><clipPath id="wh-logbook-c"><circle cx="258" cy="62" r="29"/></clipPath><g clip-path="url(#wh-logbook-c)"><rect x="228" y="32" width="60" height="60" fill="#a9c6d4"/>${cloud(262, 48, 0.6, '#e6edf0')}<path d="M226 74q12 -16 24 -3q14 -14 24 0q8 -8 18 0V94H226Z" fill="#5b8fb4"/><path d="M226 84q14 -8 28 0t36 -2V94H226Z" fill="#47799f"/></g>
    ${[45, 135, 225, 315].map(a => `<circle cx="${f1(258 + 33.5 * Math.cos(a * Math.PI / 180))}" cy="${f1(62 + 33.5 * Math.sin(a * Math.PI / 180))}" r="2" fill="#8f6a33"/>`).join('')}
    ${cap(66, 188, 2.5, { mouth: 'M-2 -26.300Q0 -28 2 -26.300', arm: '<path d="M-6 -21.500L-9 -13M6 -21.500L11 -14" stroke="#35507a" stroke-width="3.800" stroke-linecap="round"/>' })}
    <path d="M55.500 109L62 109.500M76.500 109L70 109.500" stroke="#6b4a35" stroke-width="2.200" stroke-linecap="round"/>
    <path d="M0 160H320V244H0Z" fill="#7d553a"/><path d="M0 160H320V168H0Z" fill="#946848"/>
    <path d="M94 212L108 134Q160 124 200 138Q240 124 292 134L306 212Q246 202 200 214Q154 202 94 212Z" fill="#8f3f35"/>
    <path d="M100 206L113 130Q160 120 200 134V208Q154 196 100 206Z" fill="#fbf1d9"/><path d="M300 206L287 130Q240 120 200 134V208Q246 196 300 206Z" fill="#f2e3c0"/><path d="M200 134V208Q194 205 188 203L191 131Z" fill="#e6d3aa"/>
    <path d="M118 166Q156 158 184 166M115 182Q152 174 184 182M216 148Q248 140 280 146M216 182Q250 174 288 182" stroke="#c9b58c" stroke-width="2" fill="none"/>
    <path d="M91 156L104 172" stroke="#35507a" stroke-width="11" stroke-linecap="round"/><path d="M97 176L118 158L124 163L102 182Z" fill="#f3cfae"/><path d="M118 164Q104 130 126 96Q136 122 121 164L118 170Z" fill="${WHITE}"/><path d="M118 170Q118 130 126 98" stroke="#b9c4c8" stroke-width="1.600" fill="none"/>
    ${L(156, 151, 'つよい かぜ', 12.5)}${L(247, 166, 'よわい かぜ？', 12.5)}
    ${tag(154, 26, 'こうかいにっし', 190, 132, 13)}
    ${L(160, 234, 'ことばで かく しか なかった', 14, '#fff')}`);

  // ---------- 0から12の ひょう ----------
  add('wh-beaufort', '320 244', '1806ねん、ぐんかんウーリッジごうのかんちょうビューフォートが、かぜのつよさを0から12のかずでかくかいきゅうをつくった', `
    ${back('wh-beaufort-s', 244, DAY)}${cloud(40, 30, 0.8)}
    ${waves(0, 120, 320, 5, '#6fb0d3', 170)}${waves(-8, 138, 340, 6, '#5b9fca', 170)}
    <path d="M22 200V0H34V200Z" fill="#8a5c3a"/><path d="M29 0H34V200H29Z" fill="#6b4632"/><path d="M-2 0H98Q92 26 70 36Q30 46 -2 34Z" fill="#fffdf8"/><path d="M34 0H98Q92 26 70 36Q52 41 34 41Z" fill="#e9dfc8"/>
    <path d="M0 156H320M20 156V196M108 156V196M308 156V196" stroke="#8a5c3a" stroke-width="7"/><path d="M0 153H320" stroke="#b98a5f" stroke-width="3"/>
    <path d="M0 194H320V244H0Z" fill="#c99a6b"/><path d="M0 206H320" stroke="#a97c50" stroke-width="2"/>
    ${shadow(74, 210, 34, 6, 0.2)}${cap(74, 210, 2.35, { arm: '<path d="M-6 -21.500L-9 -13M6 -21.500L15 -26" stroke="#35507a" stroke-width="3.800" stroke-linecap="round"/><circle cx="-9.300" cy="-11.500" r="2" fill="#f3cfae"/><circle cx="17" cy="-27" r="2" fill="#f3cfae"/>' })}
    <rect x="132" y="24" width="176" height="168" rx="5" fill="#7d553a" opacity=".35"/><rect x="128" y="20" width="176" height="168" rx="5" fill="#fbf1d9"/><path d="M128 20h176v28h-176z" fill="#f0dcb0"/>
    ${[0, 3, 6, 9, 12].map((v, i) => { const y = 66 + i * 26; return `<path d="M168 ${y}h${12 + i * 26}" stroke="${['#a9d3ea', '#86bcdc', '#5b9fca', '#4180b0', '#2c5f8e'][i]}" stroke-width="12" stroke-linecap="round"/>${T(146, y + 5, v, 15, '', 'middle', 700)}`; }).join('')}
    ${L(216, 39, 'かぜの つよさ', 14)}${L(160, 231, '1806ねん ビューフォート', 15)}`);

  // ---------- はれる ほ ----------
  add('wh-sails', '320 230', 'ビューフォートのかいきゅうはかぜのはやさではなく、ふねのほをどれだけはれるかをあらわしていた。かぜがつよいほど、はれるほがへる', `
    <defs><linearGradient id="wh-sails-s" x1="0" x2="1" y1="0" y2="0"><stop offset=".1" stop-color="#bfe0ea"/><stop offset=".95" stop-color="#8395a8"/></linearGradient></defs><rect width="320" height="230" fill="url(#wh-sails-s)"/>
    ${sun(24, 24, 11)}${cloud(176, 26, 0.9, '#d5dee3')}${cloud(248, 22, 1.2, '#b2bfca')}${cloud(300, 34, 1, '#a3b1bf')}
    ${gust(22, 60, 14, WHITE, 1, 2.6)}${gust(120, 52, 34, WHITE)}${gust(218, 52, 62, WHITE, 1, 3.6)}${gust(210, 66, 40, WHITE, 1, 3.6)}
    ${waves(0, 154, 320, 3, '#6fa9ca', 230)}
    ${ship(54, 166, 0.93, 3)}${ship(160, 166, 0.93, 2, 4)}${ship(259, 166, 0.93, 1, 9)}
    <path d="M0 168q5 -2 10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0q6 -7 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0q8 -14 16 0t16 0t16 0t16 0t16 0t16 0t24 0H340V230H0Z" fill="#4f8fb8"/><path d="M200 172q8 -12 14 -4M232 174q8 -12 14 -4M264 174q8 -12 14 -4M296 174q8 -12 14 -4" stroke="${WHITE}" stroke-width="2.600" stroke-linecap="round" fill="none"/>
    ${tag(54, 190, 'よわい かぜ')}${tag(160, 190, 'つよい')}${tag(262, 190, 'もっと つよい')}
    ${L(160, 220, 'はれる ほの かずで かぜを よむ', 14, '#fff')}`);

  // ---------- おなじ ものさし ----------
  const page = (x, y, n) => `<rect x="${x - 29}" y="${y + 3}" width="62" height="62" rx="4" fill="#2f5f86" opacity=".35"/><rect x="${x - 31}" y="${y}" width="62" height="62" rx="4" fill="#fbf1d9"/><path d="M${x - 31} ${y + 4}q0 -4 4 -4h5v62h-5q-4 0 -4 -4z" fill="#b04a3c"/>${L(x + 4, y + 20, 'かぜ', 12.5)}${L(x + 4, y + 50, n, 27, '#2c5f8e')}`;
  add('wh-1838', '320 236', '1838ねん12がつ、イギリスかいぐんほんぶが、すべてのかいぐんのこうかいにっしでこのかいきゅうをつかうときめた', `
    ${back('wh-1838-s', 236, [[0, '#a9cbdc'], [0.6, '#eef0e4']])}${cloud(110, 50, 0.7)}${cloud(212, 48, 0.8)}
    ${waves(0, 116, 320, 4, '#6fa9ca', 236)}
    ${ship(56, 126, 0.8, 2, 2)}${ship(160, 126, 0.8, 1, 5)}${ship(262, 126, 0.8, 3)}
    ${waves(-4, 127, 340, 4, '#4f8fb8', 236)}
    ${page(56, 138, 5)}${page(160, 138, 7)}${page(262, 138, 3)}
    ${L(160, 24, 'どの ふねも おなじ ものさし', 14)}${L(160, 224, '1838ねん かいぐんが きめる', 14, '#fff')}`);

  // ---------- じょうきせん ----------
  add('wh-steam', '320 236', 'ふねのかたちがかわり、じょうきのちからがひろまると、ほのはりかたをめやすにできなくなり、かいきゅうをなおすひつようがでた', `
    ${back('wh-steam-s', 236, DAY)}${sun(284, 30, 13)}
    <g fill="#a9b3ba"><circle cx="142" cy="52" r="10"/><circle cx="126" cy="44" r="13"/><circle cx="104" cy="36" r="16"/><circle cx="76" cy="32" r="18"/><circle cx="44" cy="30" r="21"/></g><g fill="#c9d1d5"><circle cx="124" cy="40" r="8"/><circle cx="100" cy="30" r="10"/><circle cx="72" cy="26" r="11"/><circle cx="40" cy="22" r="13"/></g>
    ${waves(0, 152, 320, 4, '#6fb0d3', 236)}
    <path d="M58 108V84M262 104V78" stroke="#7d553a" stroke-width="3" stroke-linecap="round"/><path d="M58 84h-18v11h18z" fill="#cf5a4a"/>
    <path d="M140 104L143 58H165L168 104Z" fill="#cf5a4a"/><path d="M156 58H165L168 104H158Z" fill="#a94538"/><path d="M142 70L142.800 58H165.200L166 70Z" fill="#3a3f48"/>
    <rect x="92" y="94" width="136" height="24" rx="3" fill="${WHITE}"/><path d="M92 110H228V118H92Z" fill="#dfe3e2"/><path d="M104 103h.1M118 103h.1M132 103h.1M176 103h.1M190 103h.1M204 103h.1M218 103h.1" stroke="#5d7f99" stroke-width="6" stroke-linecap="round"/>
    <rect x="226" y="82" width="22" height="34" rx="3" fill="#f0dcb0"/><rect x="231" y="88" width="14" height="9" rx="1.500" fill="#5d7f99"/>
    <path d="M36 116H284L264 164H58Q42 144 36 116Z" fill="#44515f"/><path d="M36 116H284L281.500 122H37.500Z" fill="#e5b844"/><path d="M50 146H271.500L264 164H58Q53 156 50 146Z" fill="#8f3f35"/>
    <circle cx="154" cy="136" r="26" fill="#f0dcb0"/><circle cx="154" cy="136" r="21" fill="#6b4632"/><path d="${[0, 30, 60, 90, 120, 150].map(a => { const c = 20 * Math.cos(a * Math.PI / 180), s = 20 * Math.sin(a * Math.PI / 180); return `M${f1(154 - c)} ${f1(136 - s)}L${f1(154 + c)} ${f1(136 + s)}`; }).join('')}" stroke="#d9a87c" stroke-width="2.600"/><circle cx="154" cy="136" r="5" fill="#e5b844"/>
    ${waves(-6, 154, 340, 5, '#4f8fb8', 236)}<path d="M124 162q8 -11 16 -4q8 -10 16 -1q10 -8 18 5" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M262 160q14 -4 26 4M20 162q10 -8 24 -2" stroke="${WHITE}" stroke-width="3.500" stroke-linecap="round" fill="none"/>
    ${L(160, 196, 'じょうきせんには ほが ない', 14, '#fff')}${L(160, 220, 'ほで よむ ひょうが つかえない', 14, '#fff')}`);

  // ---------- かいきゅうと ふうそく ----------
  add('wh-simpson', '320 250', '1906ねん、シンプソンがイギリスのかいがんとないりくのかんそくじょのかんそくから、かいきゅうごとのかぜのはやさをわりあてた', `
    ${back('wh-simpson-s', 250, DAY)}
    <path d="M0 200H130V250H0Z" fill="#6fb0d3"/>${ripple(6, 214, 2)}<path d="M60 250Q74 226 96 214Q100 200 128 198Q220 184 320 196V250Z" fill="#a5cf90"/><path d="M60 250Q74 226 96 214Q100 200 128 198Q112 212 108 250Z" fill="#ead9b8"/>
    ${[['0', '0〜0.2', 0], ['3', '3.4〜5.4', 1], ['6', '10.8〜13.8', 2]].map(([n, v, k], i) => { const y = 68 + i * 48; return `<rect x="14" y="${y - 21}" width="292" height="42" rx="12" fill="${WHITE}" opacity=".55"/>${k ? `<path d="M34 ${y + 17}V${y - 15}" stroke="#8a6246" stroke-width="3" stroke-linecap="round"/>${k === 1 ? `<path d="M35 ${y - 14}Q46 ${y - 14} 54 ${y - 5}Q58 ${y - 1} 62 ${y + 1}L56 ${y + 13}Q50 ${y + 9} 45 ${y + 5}T35 ${y + 2}Z" fill="#cf5a4a"/>` : `<path d="M35 ${y - 14}C46 ${y - 20} 54 ${y - 7} 71 ${y - 14}V${y + 2}C54 ${y + 9} 46 ${y - 4} 35 ${y + 2}Z" fill="#cf5a4a"/>`}` : `<path d="M34 ${y + 17}V${y - 15}" stroke="#8a6246" stroke-width="3" stroke-linecap="round"/><path d="M35 ${y - 14}Q42 ${y - 12} 43 ${y - 4}L45 ${y + 12}Q41 ${y + 15} 39 ${y + 11}Q37 ${y + 14} 35 ${y + 11}Z" fill="#cf5a4a"/>`}<circle cx="108" cy="${y}" r="17" fill="#4f7fa8"/>${L(108, y + 7, n, 20, '#fff')}${arrow(170, y, 90, 26, '#e09d62', 9)}<rect x="182" y="${y - 16}" width="112" height="32" rx="10" fill="#dcebee"/>${L(238, y + 6, v, 17)}`; }).join('')}
    ${L(108, 34, 'かいきゅう', 13.5)}${L(238, 21, 'ふうそく', 13.5)}<g class="lb">${T(238, 38, '（1びょうに なんメートル）', 11.5)}</g>
    ${house(150, 214, 0.55)}${flag(170, 214, 20, 1, 0.42)}${house(294, 214, 0.55)}${flag(264, 214, 20, 1, 0.42)}
    ${L(196, 238, '1906ねん シンプソン', 14)}`);

  // ---------- りくの めやす ----------
  const cell = (x, y, sky, land, art, n, s) => `<g transform="translate(${x} ${y})"><g clip-path="url(#wh-beaufort-land-c)"><rect width="159" height="138" fill="${sky}"/>${art[0] || ''}<path d="M0 98Q80 92 159 98V138H0Z" fill="${land}"/>${art[1]}</g>${L(80, 115, 'ふうりょく' + n, 13)}<g class="lb">${T(80, 131, s, 12)}</g></g>`;
  // かぜで右へ かたむく木
  const bend = (x, y, k) => `<g transform="translate(${x} ${y})"><path d="M-5 0Q-3 -18 ${k * 0.3} -34L${k * 0.3 + 5} -33Q4 -16 5 0Z" fill="#8a6246"/><path d="M${k * 0.15} -24L${k * 0.9 + 14} -48M${k * 0.2} -26L${k * 0.5 - 14} -46" stroke="#8a6246" stroke-width="4" stroke-linecap="round"/><path d="M${k * 0.5 - 24} -44Q${k * 0.5 - 28} -62 ${k * 0.6 - 8} -66Q${k + 4} -78 ${k + 18} -64Q${k + 38} -64 ${k + 44} -48Q${k + 34} -50 ${k + 30} -40Q${k + 20} -44 ${k + 10} -36Q${k * 0.5} -30 ${k * 0.5 - 24} -44Z" fill="#4f9a6e"/><path d="M${k * 0.5 - 24} -44Q${k * 0.5 - 4} -44 ${k + 14} -52T${k + 44} -48Q${k + 34} -50 ${k + 30} -40Q${k + 20} -44 ${k + 10} -36Q${k * 0.5} -30 ${k * 0.5 - 24} -44Z" fill="#3d7f5a"/></g>`;
  add('wh-beaufort-land', '320 278', 'りくのめやす。ふうりょく0はけむりがまっすぐのぼる、3はこえだがうごきはたがかるくひらく、6はおおえだがうごきでんせんがなる、9はいえにすこしそんがいがでる', `<defs><clipPath id="wh-beaufort-land-c"><rect width="159" height="138"/></clipPath></defs>${bg(278, '#f6e7cd')}
    ${cell(0, 0, '#d3e9ee', '#a5cf90', ['', `<path d="M94 58V52M94 46q-1.200 -9 0 -18t0 -18t0 -18" stroke="#9aa7ae" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M88 80V56H100V80Z" fill="#a5754f"/>${house(80, 98, 1.05)}${tree(30, 98, 0.95)}`], 0, 'けむり まっすぐ')}
    ${cell(161, 0, '#bfe0ea', '#a5cf90', ['', `${gust(12, 34, 26, WHITE, 1, 2.600)}<path d="M34 98L36 56" stroke="#8a6246" stroke-width="5" stroke-linecap="round"/><path d="M36 74L22 56M36 68L52 50M36 58L38 42M46 57L58 56" stroke="#8a6246" stroke-width="2.400" stroke-linecap="round"/><g fill="#5f9f6f"><ellipse cx="24" cy="54" rx="7" ry="4" transform="rotate(20 24 54)"/><ellipse cx="41" cy="40" rx="7" ry="4" transform="rotate(14 41 40)"/><ellipse cx="57" cy="47" rx="7" ry="4" transform="rotate(10 57 47)"/><ellipse cx="64" cy="57" rx="7" ry="4" transform="rotate(24 64 57)"/></g><path d="M20 44q3 -5 7 -4M50 34q4 -3 7 -1M66 42q4 -2 6 1" stroke="${WHITE}" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M98 98V20" stroke="#8a6246" stroke-width="3.500" stroke-linecap="round"/><circle cx="98" cy="19" r="3.400" fill="#e5b844"/><path d="M99 24Q114 23 124 34Q131 40 140 41L134 62Q124 60 117 54T99 46Z" fill="#cf5a4a"/><path d="M99 36Q112 36 122 46T137 52L134 62Q124 60 117 54T99 46Z" fill="#b04235"/>`], 3, 'はたが かるく ひらく')}
    ${cell(0, 140, '#b4cbd6', '#93bd80', ['', `<path d="M126 98V28M112 36H140" stroke="#7d5a45" stroke-width="5" stroke-linecap="round"/><path d="M0 44Q60 66 115 33Q138 42 159 40" stroke="#3a3f48" stroke-width="2" fill="none"/>${bend(46, 98, 12)}${gust(8, 20, 34, WHITE)}<path d="M108 12q-5 6 0 12M102 8q-8 10 0 20M142 12q5 6 0 12M148 8q8 10 0 20" stroke="#f3d98a" stroke-width="2.600" stroke-linecap="round" fill="none"/>`], 6, 'おおえだ うごく')}
    ${cell(161, 140, '#94a5b5', '#83a876', [cloud(40, 14, 1.1, '#bcc7d0') + cloud(116, 12, 1.2, '#aab7c3'), `${bend(28, 98, 26)}${house(112, 98, 1.1)}<path d="M104 66l7 -6l8 7l-7 6z" fill="#5e2f27"/><path transform="translate(140 48) rotate(24)" d="M-7 -3h14v7h-14z" fill="#c9634e"/><path transform="translate(150 66) rotate(60)" d="M-6 -3h12v6h-12z" fill="#a84c39"/><path transform="translate(128 34) rotate(-20)" d="M-5 -3h10v6h-10z" fill="#c9634e"/>${gust(66, 44, 40, WHITE, 1, 3.600)}${gust(8, 26, 60, WHITE, 1, 3.600)}`], 9, 'いえに すこし そんがい')}`);

  // ---------- おわんの ふうそくけい ----------
  // 上から見て時計と反対まわり。おわんの 口は 進む むきの うしろ
  const cups = (x, y, R, r, n, a0) => {
    const list = Array.from({ length: n }, (_, i) => { const a = (a0 + i * 360 / n) * Math.PI / 180, px = Math.cos(a), pz = Math.sin(a); return { x: f1(x + R * px), y: f1(y + R * 0.34 * pz), z: pz, nx: -pz, nz: px, s: 1 + pz * 0.12 }; }).sort((a, b) => a.z - b.z);
    const draw = c => { const q = f1(r * c.s), e = f1(q * Math.abs(c.nz)), d = c.nx > 0 ? 0 : 1; return `<path d="M${x} ${y}L${c.x} ${c.y}" stroke="#5f6a78" stroke-width="${f1(r * 0.24)}"/><g transform="translate(${c.x} ${c.y})"><path d="M0 ${-q}A${q} ${q} 0 0 ${d} 0 ${q}Z" fill="#cf5a4a"/><ellipse rx="${e}" ry="${q}" fill="${c.nz > 0 ? '#8f3a30' : '#cf5a4a'}"/>${c.nz > 0 ? `<ellipse rx="${f1(e * 0.8)}" ry="${f1(q * 0.84)}" fill="#a94538"/>` : `<ellipse cx="${f1(-q * 0.25)}" cy="${f1(-q * 0.4)}" rx="${f1(q * 0.3)}" ry="${f1(q * 0.2)}" fill="#e79484"/>`}</g>`; };
    return list.filter(c => c.z < 0).map(draw).join('') + `<circle cx="${x}" cy="${y}" r="${f1(r * 0.42)}" fill="#3f4652"/>` + list.filter(c => c.z >= 0).map(draw).join('') + `<path d="M${x - r * 0.4} ${y}a${f1(r * 0.4)} ${f1(r * 0.4)} 0 0 1 ${f1(r * 0.8)} 0z" fill="#5f6a78"/>`;
  };
  const pole = (x, y, h, w) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" fill="#8f9aa6"/><rect x="${x}" y="${y}" width="${w / 2}" height="${h}" fill="#6b7480"/>`;
  const turn = (x, y, rx, ry, c = '#e09d62') => `<path d="M${x - rx} ${y}Q${f1(x - rx * 0.8)} ${y + ry} ${x} ${y + ry}Q${f1(x + rx * 0.4)} ${y + ry} ${f1(x + rx * 0.62)} ${f1(y + ry * 0.8)}" stroke="${c}" stroke-width="5" stroke-linecap="round" fill="none"/><path transform="translate(${f1(x + rx * 0.8)} ${f1(y + ry * 0.66)}) rotate(74)" d="M0 -9L9 6H-9Z" fill="${c}"/>`;
  add('wh-robinson', '320 262', '1846ねん、アーマーてんもんだいのロビンソンが、4つのおわんがかぜでまわるふうそくけいをつくった', `
    ${back('wh-robinson-s', 262, DAY)}${cloud(290, 52, 0.8)}
    <path d="M0 208Q160 194 320 206V262H0Z" fill="#a5cf90"/>${tree(20, 220, 1.1)}${tree(304, 220, 1)}
    <path d="M56 226V176H124V226Z" fill="#e9dcc0"/><path d="M96 176H124V226H96Z" fill="#cbb994"/><path d="M52 178Q54 138 90 136Q126 138 128 178Z" fill="#8fa3ad"/><path d="M90 136Q126 138 128 178H102Q108 150 90 136Z" fill="#6f848f"/><path d="M78 139Q70 156 70 178H82Q82 154 88 136Z" fill="#33424d"/><rect x="66" y="192" width="14" height="16" rx="2" fill="#8fb4c6"/>
    <path d="M124 226V188H270V226Z" fill="#f3e6d0"/><path d="M118 190L128 176H266L276 190Z" fill="#b0745a"/><path d="M118 190H276V194H118Z" fill="#8f5a44"/>${[144, 176, 218, 248].map(x => `<rect x="${x}" y="200" width="12" height="15" rx="2" fill="#8fb4c6"/>`).join('')}
    ${pole(200, 104, 74, 9)}<path d="M184 178H216L210 168H190Z" fill="#5f6a78"/>
    ${turn(200, 122, 74, 34)}${cups(200, 96, 66, 19, 4, 28)}
    ${gust(30, 88, 64, BLUE)}${gust(18, 112, 72, BLUE)}
    ${tag(76, 60, 'おわん 4つ', 140, 82)}
    ${L(160, 24, 'クルクル まわる かずで はかる', 14)}${L(160, 248, '1846ねん ロビンソン', 14)}`);
  add('wh-3cup', '320 236', '1926ねん、カナダきしょうきょくのパターソンが、おわんを3つにしたふうそくけいをとりいれた', `
    ${back('wh-3cup-s', 236, [[0, '#9cc6dc'], [0.8, '#eef3ef']])}
    <path d="M0 150L46 92L80 128L128 76L186 138L236 88L320 156V200H0Z" fill="#8fa9b8"/><path d="M46 92L31 111L42 108L52 116L61 108ZM128 76L108 98L121 95L130 104L142 92ZM236 88L220 104L233 102L242 110L254 103Z" fill="${WHITE}"/>
    <path d="M0 172Q160 156 320 170V236H0Z" fill="#dfe8ec"/>${[[8, 176], [32, 170], [146, 170], [170, 168], [296, 172], [314, 178]].map(([x, y]) => `<path d="M${x - 11} ${y}L${x} ${y - 32}L${x + 11} ${y}Z" fill="#4f8a6c"/><path d="M${x} ${y - 32}L${x + 11} ${y}H${x + 3}Z" fill="#3d7259"/>`).join('')}
    ${shadow(84, 194, 24, 5)}${shadow(236, 194, 24, 5)}${pole(84, 104, 88, 7)}${pole(236, 104, 88, 7)}<path d="M68 194H100L94 186H74ZM220 194H252L246 186H226Z" fill="#5f6a78"/>
    ${turn(84, 114, 46, 24)}${turn(236, 114, 46, 24)}
    ${cups(84, 98, 42, 14, 4, 28)}${cups(236, 98, 42, 14, 3, 20)}
    ${arrow(178, 126, 90, 26, '#e09d62', 11)}
    ${tag(84, 54, 'おわん 4つ', null, null, 13)}${tag(236, 54, 'おわん 3つ', null, null, 13)}
    ${L(160, 24, '1926ねん パターソン（カナダ）', 14)}
    ${person(290, 218, 1.05, { top: '#a94c3e', bottom: '#4f5a68' })}`);

  // ---------- プロペラがた ----------
  add('wh-propeller', '320 250', 'いまのきしょうだいのふうしゃがたふうこうふうそくけい。どうたいとびよくでかぜのむきを、プロペラのかいてんすうでかぜのはやさをはかる', `
    ${back('wh-propeller-s', 250, DAY)}${cloud(34, 168, 0.8)}
    <path d="M0 206H40V186H78V206H104V194H214V178H262V200H292V188H320V250H0Z" fill="#a9bfca"/><path d="M96 250V214H226V250Z" fill="#e6ddc9"/><rect x="90" y="208" width="142" height="8" rx="2" fill="#b9ab90"/>
    ${pole(160, 124, 86, 12)}<path d="M140 210H180L172 196H148Z" fill="#5f6a78"/>
    <path d="M50 72H78L100 108H66Z" fill="#e2705c"/><path d="M66 108H104L80 146H50Z" fill="#b04235"/>
    <path d="M58 104Q92 86 132 88H204Q232 92 236 110Q232 128 204 132H132Q92 130 58 116Z" fill="${WHITE}"/><path d="M58 112H236Q232 128 204 132H132Q92 130 58 116Z" fill="#cdd9e2"/>
    <rect x="146" y="124" width="28" height="13" rx="4" fill="#8f9aa6"/>
    <ellipse cx="244" cy="110" rx="15" ry="62" fill="${WHITE}" opacity=".45"/>
    <path d="M241 110Q230 80 243 50Q256 78 247 110Z" fill="#e2705c"/><path d="M243 50Q256 78 247 110H244Z" fill="#c2503f"/><path d="M241 110Q232 142 245 170Q256 142 247 110Z" fill="#c2503f"/><path d="M236 98Q254 100 256 110Q254 120 236 122Z" fill="#a84b3b"/>
    ${gust(314, 92, 30, BLUE, -1)}${gust(314, 114, 26, BLUE, -1)}${gust(314, 136, 30, BLUE, -1)}
    ${tag(62, 34, 'びよく：むき', 72, 84, 13)}${tag(222, 28, 'プロペラ：はやさ', 243, 66, 13)}
    ${L(160, 238, 'まいびょう 90メートルまで', 13.5)}`);

  // ---------- ちょうおんぱ ----------
  add('wh-ultrasonic', '320 246', 'アメダスのちょうおんぱしきふうこうふうそくけい。おとがくうきをつたわるはやさがかぜでかわることをつかう。うごくぶぶんがない', `
    ${back('wh-ultrasonic-s', 246, [[0, '#8fb4cc'], [0.75, '#e4edf0']])}
    <path d="M0 176Q60 150 130 170T320 160V246H0Z" fill="#c9d9e2"/><path d="M0 190Q160 176 320 188V246H0Z" fill="#dbe6ec"/>${tree(28, 190, 1, '#6f9a8c')}<path d="M15 160Q28 142 41 160Q28 154 15 160Z" fill="${WHITE}"/>${tree(296, 186, 0.9, '#6f9a8c')}<path d="M284 159Q296 143 308 159Q296 154 284 159Z" fill="${WHITE}"/>
    <path d="M24 34h.1M66 20h.1M112 44h.1M210 18h.1M262 40h.1M300 24h.1M286 90h.1M20 128h.1M104 148h.1M228 146h.1M304 132h.1M58 146h.1" stroke="${WHITE}" stroke-width="5" stroke-linecap="round"/>
    ${shadow(160, 196, 30, 5)}${pole(160, 136, 58, 11)}<rect x="146" y="124" width="28" height="18" rx="5" fill="#6b7480"/>
    <path d="M160 130H104Q94 130 94 120V98M160 130H216Q226 130 226 120V98" stroke="#8f9aa6" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M172 132H216Q228 132 228 120V98" stroke="#6b7480" stroke-width="3" fill="none"/>
    <rect x="82" y="72" width="24" height="28" rx="6" fill="#dbe3e7"/><rect x="100" y="76" width="9" height="20" rx="3" fill="#4d5a68"/><rect x="214" y="72" width="24" height="28" rx="6" fill="#c3ced5"/><rect x="211" y="76" width="9" height="20" rx="3" fill="#4d5a68"/>
    <path d="M118 78Q124 86 118 94M130 75Q138 86 130 97M143 72Q152 86 143 100M157 70Q167 86 157 102" stroke="#8a6fae" stroke-width="3.600" stroke-linecap="round" fill="none"/>${arrow(205, 86, 90, 26, '#8a6fae', 8)}
    ${gust(8, 78, 40, BLUE)}${gust(18, 100, 36, BLUE)}
    ${tag(160, 48, 'おと', 150, 74, 13)}${tag(40, 50, 'おいかぜ')}
    ${L(160, 219, 'おいかぜだと おとが はやく とどく', 13)}${L(160, 238, 'うごく ぶぶんが ないので こおらない', 13)}`);

  // ---------- 1875ねん ----------
  const cal = (x, c, k, n, s, art) => `<rect x="${x - 51}" y="55" width="108" height="124" rx="7" fill="#6b5a45" opacity=".3"/><rect x="${x - 54}" y="50" width="108" height="124" rx="7" fill="${WHITE}"/><path d="M${x - 54} 78V57Q${x - 54} 50 ${x - 47} 50H${x + 47}Q${x + 54} 50 ${x + 54} 57V78Z" fill="${c}"/><path d="M${x - 28} 44V56M${x + 28} 44V56" stroke="${k}" stroke-width="5" stroke-linecap="round"/>${L(x, 70, '6がつ', 14, '#fff')}${L(x - 22, 124, n, 42, k)}${art}${L(x, 162, s, 15)}`;
  add('wh-1875', '320 246', '1875ねん6がつ1にち、とうきょうきしょうだいでじしんのかんそくがはじまり、5かにきしょうかんそくがはじまった', `
    ${back('wh-1875-s', 246, DAY)}${cloud(20, 60, 0.6)}
    <path d="M0 206H320V246H0Z" fill="#a5cf90"/>${tree(14, 212, 1.3)}${tree(306, 212, 1.3)}
    <path d="M36 212V150H284V212Z" fill="#f3e6d0"/><path d="M36 198H284V212H36Z" fill="#cbb994"/><path d="M26 152L52 118H268L294 152Z" fill="#6f848f"/>${[50, 78, 226, 254].map(x => `<rect x="${x}" y="182" width="14" height="22" rx="2" fill="#8fb4c6"/>`).join('')}<rect x="148" y="182" width="24" height="30" rx="2" fill="#8a6246"/>
    ${cal(98, RED, '#a84538', 1, 'じしん', '<path d="M94 110h9l4 -14l7 28l7 -34l6 30l4 -10h9" stroke="#8a7a69" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round" fill="none"/>')}
    ${cal(222, BLUE, '#35668f', 5, 'きしょう', `<path d="M246 130V94" stroke="#8a6246" stroke-width="3" stroke-linecap="round"/><path d="M247 95C254 91 259 100 268 96V110C259 114 254 105 247 109Z" fill="#cf5a4a"/><rect x="229" y="92" width="7" height="34" rx="3.500" fill="#e3e9ea"/><path d="M232.500 124V106" stroke="#d9584a" stroke-width="3"/><circle cx="232.500" cy="127" r="5" fill="#d9584a"/>`)}
    ${L(160, 26, '1875ねん とうきょうきしょうだい', 14)}${L(160, 234, 'ふうそくの きろくも この つきから', 14)}`);
})();
