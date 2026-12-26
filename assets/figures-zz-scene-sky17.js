// 場面の図：そらと けしき（かげの ことば・かげの いろ・きせつ）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, shadow, cloud, sun, tree, plant, person, add } = window.AHA_SCENE;
  const RAY = '#f2cf6b', BLUE = '#4f8fc4', R = '#d9534f', G = '#3f9e5b', B = '#4a78c8';
  const f = n => +n.toFixed(1);
  const box = (x, y, w, h, c, r = 0, m = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"${r ? ` rx="${r}"` : ''} fill="${c}"${m}/>`;
  const sky = (id, h, a, b, y = 0.7) => `<defs><linearGradient id="${id}-g" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="${y}" stop-color="${b}"/></linearGradient></defs><rect width="320" height="${h}" fill="url(#${id}-g)"/>`;
  const line = (d, c = RAY, w = 2, x = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" ${x}/>`;
  const lb = s => `<g class="lb">${s}</g>`;
  // ひかりの 矢じるし（てんせん）
  const ray = (x1, y1, x2, y2, c = BLUE, w = 2.4, dash = '1 5') => {
    const r = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, l = Math.hypot(x2 - x1, y2 - y1);
    return `<g transform="translate(${f(x1)} ${f(y1)}) rotate(${f(r)})"><path d="M0 0H${f(l - 7)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/><path d="M${f(l)} 0l-9 -4.500v9z" fill="${c}"/></g>`;
  };
  const SIL = '<path d="M-5.600 -14L-5 0H-.5L0 -9L.5 0H5L5.600 -14Z"/><path d="M-5 -24H5Q7 -23.500 10 -12L7 -11Q0 -10 -7 -11L-10 -12Q-7 -23.500 -5 -24Z"/><path d="M-8.800 -32C-9.500 -38 -5 -41 0 -41S9.500 -38 8.800 -32C8.500 -25 4 -22.500 0 -22.500S-8.500 -25 -8.800 -32Z"/>';
  const cast = (x, y, s, dx, dy, a = 0.5, b = 0.3, c = INK, o = 0.42) => `<g transform="matrix(${a * s} ${b * s} ${(-dx / 41).toFixed(3)} ${(-dy / 41).toFixed(3)} ${x} ${y})" fill="${c}" opacity="${o}">${SIL}</g>`;
  const moon = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r * 1.6}" fill="#f6ecc4" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r}" fill="#f6e6a8"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.2}" r="${r * 0.24}" fill="#e3cd86"/><circle cx="${x + r * 0.35}" cy="${y + r * 0.3}" r="${r * 0.18}" fill="#e3cd86"/>`;
  // ひらいた 手（ゆびが 上）。原点は てのひらの まんなか
  const hand = (x, y, s, c, rot = 0, o = 1) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" stroke="${c}" fill="${c}" stroke-linecap="round"${o < 1 ? ` opacity="${o}"` : ''}><path d="M-9 -8L-13 -25M-3 -10L-4.500 -32M3.500 -10L4.500 -32M9 -8L13 -26" stroke-width="6.400"/><path d="M8 6L20 -7" stroke-width="7"/><path d="M-12 -10Q0 -14 12 -10L11 6Q9 13 6 14V30H-6V14Q-10 13 -11 6Z" stroke="none"/></g>`;
  // かいちゅうでんとう。右むき、レンズの まんなかが 原点
  const torch = (x, y, rot, c = '#5d7890', d = '#48606f', lens = '#fff1b8', s = 1) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${box(-52, -8, 38, 16, c, 4)}${box(-52, 2, 38, 6, d, 3)}<path d="M-16 -8L-4 -14V14L-16 8Z" fill="${c}"/><path d="M-16 2H-4V14L-16 8Z" fill="${d}"/>${box(-4, -15, 5, 30, lens, 2)}${box(-34, -11, 9, 4, '#c9634e', 2)}</g>`;

  // ---------- かげの ことば ----------
  const kanji = (x, y, s, size) => `<text x="${x}" y="${y}" text-anchor="middle" style="font:500 ${size}px 'Zen Kaku Gothic New',sans-serif;fill:#33322e">${s}</text>`;
  const book = (x, cover, name, ruby, k, pic, cap) => `
    ${box(x + 4, 56, 138, 130, '#7d5636', 5, ' opacity=".5"')}${box(x, 50, 138, 130, cover, 5)}${box(x + 5, 54, 128, 121, '#d8c9a6', 3)}${box(x + 5, 54, 126, 118, '#f5ead0', 3)}
    <path d="M${x + 5} 54h16v118h-16z" fill="#e6d7b4"/><path d="M${x + 13} 62v102" stroke="#a84c39" stroke-width="1.600" stroke-dasharray="14 8"/>
    ${pic}${lb(T(x + 76, 74, name, 12.5, '', 'middle', 700) + T(x + 57, 97, ruby, 11.5) + kanji(x + 57, 128, k, 30) + T(x + 76, 162, cap, 12))}`;
  add('shw-two-roots', '320 232', 'ごげんの せつは ふたつ。ひかりの かげは「日気（かげ）」、ひの あたらない ひかげは「ひかくし（日隠）」から', `
    ${bg(232, '#b98a5c')}<path d="M0 44H320M0 102H320M0 160H320M0 214H320" stroke="#a67849" stroke-width="2"/>
    ${book(14, '#4f6f8c', 'げんかい', 'かげ', '日気', `<circle cx="126" cy="114" r="14" fill="${RAY}" opacity=".45"/><circle cx="126" cy="114" r="9" fill="#e9b93f"/>${line('M126 94v5M126 129v5M106 114h5M141 114h5M112 100l3.500 3.500M136.500 124.500l3.500 3.500M140 100l-3.500 3.500M115.500 124.500l-3.500 3.500', '#e9b93f', 2.2)}`, 'ひかりの かげ')}
    ${book(168, '#5f8a6a', 'わくんのしおり', 'ひかくし', '日隠', `<circle cx="285" cy="102" r="8" fill="#e9b93f"/><path d="M258 134L267 112Q272 104 279 108L290 104Q296 108 301 134Z" fill="#7b8f80"/><path d="M279 108L290 104Q296 108 301 134H284Z" fill="#627568"/>`, 'ひの あたらない')}
    ${tag(160, 24, 'ごげんの せつは ふたつ', null, null, 14)}${tag(160, 210, 'ごげんには こじつけも まじる', null, null, 12.5)}`);

  const hanshi = (x, y, w, h, r) => `<g transform="rotate(${r} ${x + w / 2} ${y + h / 2})">${box(x + 3, y + 4, w, h, '#2a2924', 1, ' opacity=".2"')}${box(x, y, w, h, '#fbf7ec')}${box(x, y + h - 5, w, 5, '#ebe3cf')}</g>`;
  add('shw-kanji', '320 226', 'かんじの「影」は「景」に「彡」を くみあわせた じ。「景」が もとの じ', `
    ${bg(226, '#b98a5c')}<path d="M0 26H320M0 200H320" stroke="#a67849" stroke-width="2"/>${box(6, 34, 308, 132, '#3f5f58', 4)}${box(6, 34, 308, 5, '#527a70', 2)}
    ${hanshi(16, 50, 82, 100, -1)}${hanshi(122, 58, 64, 84, 1)}${hanshi(222, 50, 82, 100, 1)}
    ${box(14, 14, 58, 8, '#4a4f58', 3)}${box(14, 14, 58, 3, '#707784', 1.5)}
    <g transform="translate(248 16) rotate(3)">${box(-60, -3, 96, 6, '#c79a5e', 3)}${box(-60, -3, 96, 2.5, '#deb981', 1)}${box(34, -4, 8, 8, '#8a4a3a', 1)}<path d="M42 -4Q54 -5 64 1Q54 6 42 4Z" fill="#2f2c2a"/></g>
    ${lb(kanji(57, 116, '景', 56) + kanji(154, 118, '彡', 50) + kanji(263, 116, '影', 56) + T(57, 140, 'もとの じ', 12.5) + T(263, 140, 'かげ・ひかり', 12))}
    <path d="M103 100h14M110 93v14" stroke="${RAY}" stroke-width="4" stroke-linecap="round"/>${arrow(214, 100, 90, 18, RAY, 8)}
    ${tag(160, 188, '「景」は 「影」の もとの じ', null, null, 14)}`);

  const robe = (x, y, s, c, d, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6.500 -16H6.500L9 -1.500Q0 1 -9 -1.500Z" fill="${c}"/><path d="M1 -14L2 0Q6 0 9 -1.500L6.500 -16Z" fill="${d}"/></g>${person(x, y, s, { top: c, legs: false, hair: '#2f2a28', ...o })}<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-42" r="3.600" fill="#2f2a28"/><path d="M-6.900 -14H6.900" stroke="${d}" stroke-width="2"/>${o.back ? '<path d="M-8.700 -31C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.700 -31C8.600 -25 5 -22.500 0 -22.500S-8.600 -25 -8.700 -31Z" fill="#2f2a28"/>' : ''}</g>`;
  add('shw-mohist', '320 240', 'ぼっけいでは、かげも かがみに うつる ぞうも「景」の じで あらわした', `
    ${sky('shw-mohist', 240, '#93c3dc', '#eadfc4')}${sun(40, 38, 15)}
    <path d="M0 122Q40 96 90 118T200 112T320 118V240H0Z" fill="#a5bfa0"/><path d="M0 142H320V240H0Z" fill="#d9c08f"/>
    ${box(212, 96, 108, 46, '#d9c4a2')}<path d="M202 98Q216 92 222 80H320V98Z" fill="#6f7a80"/><path d="M202 98Q216 92 218 88H320V98Z" fill="#59646a"/>${box(214, 98, 6, 44, '#a84c39')}
    ${cast(66, 184, 1.35, 62, 22, 0.5, -0.32, INK, 0.45)}${robe(66, 186, 1.35, '#6a98bd', '#4f7fa8')}
    ${shadow(262, 200, 30, 5)}<path d="M248 200L262 176L276 200" stroke="#7a4b34" stroke-width="5" fill="none" stroke-linejoin="round"/>
    <circle cx="262" cy="152" r="32" fill="#8f7a3e"/><circle cx="260" cy="150" r="30" fill="#b59c55"/><circle cx="262" cy="152" r="26" fill="#d3e2dc"/>
    <clipPath id="shw-mohist-c"><circle cx="262" cy="152" r="26"/></clipPath><g clip-path="url(#shw-mohist-c)">${robe(264, 192, 1.1, '#c9634e', '#a84c39')}<path d="M238 160L262 124H272L240 172Z" fill="#fff" opacity=".35"/></g>
    ${robe(206, 206, 1.25, '#c9634e', '#a84c39', { back: true })}
    ${lb(`<path d="M134 86L102 196M186 86L242 132" stroke="${INK}" stroke-width="1.300"/><circle cx="102" cy="196" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><circle cx="242" cy="132" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>${box(126, 14, 68, 74, WHITE, 10)}${kanji(160, 70, '景', 54)}`)}
    ${tag(92, 224, 'かげ', null, null, 13)}${tag(252, 224, 'かがみの ぞう', null, null, 13)}`);

  add('shw-umbra', '320 240', 'ラテンごで かげは ウンブラ。かさの アンブレラも、はんえいの ペナンブラも ここから', `
    ${bg(240, '#a9d3e4')}<path d="M0 168Q80 158 160 168V240H0Z" fill="#a8c985"/>${sun(24, 60, 11)}
    ${box(160, 0, 160, 240, '#ead9c3')}${box(160, 176, 160, 64, '#c9a578')}${box(160, 172, 160, 5, WHITE)}
    <ellipse cx="96" cy="196" rx="46" ry="8" fill="#4f6f45" opacity=".55"/>${person(82, 196, 1.25, { top: '#e5b844', arm: '<path d="M6 -21.500L10.500 -18M-6 -21.500L-8.600 -13.500" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
    <path d="M97 116V182q0 7 6 7t6 -6" stroke="#7a5638" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="96" cy="173" r="2.800" fill="#f3cfae"/>
    <path d="M97 104V112" stroke="#48606f" stroke-width="3" stroke-linecap="round"/><path d="M45 142Q50 108 97 108T149 142Q141 135 132 142Q123 135 114 142Q106 135 97 142Q88 135 80 142Q71 135 62 142Q53 135 45 142Z" fill="${BLUE}"/><path d="M97 108Q70 112 62 142Q53 135 45 142Q50 108 97 108ZM97 108Q84 116 80 142Q88 135 97 142Z" fill="#7fb2da"/><path d="M97 108Q134 110 149 142Q141 135 132 142Q126 116 97 108Z" fill="#3c74a6"/>
    <path d="M240 0V88" stroke="#7d6f60" stroke-width="2"/><circle cx="240" cy="94" r="21" fill="#fbe9a6" opacity=".6"/><circle cx="240" cy="94" r="14" fill="#fff3c4"/>
    <ellipse cx="240" cy="204" rx="42" ry="11" fill="#5a4a3c" opacity=".3"/><ellipse cx="240" cy="204" rx="19" ry="5" fill="#3a302a" opacity=".75"/>
    <circle cx="240" cy="148" r="17" fill="#c9634e"/><path d="M223.500 144A17 17 0 0 1 256.500 144Q240 152 223.500 144Z" fill="#dc8573"/>
    ${box(158, 0, 4, 240, WHITE)}
    ${lb(`<path d="M132 44L104 98M188 44L226 60" stroke="none"/>${box(106, 10, 108, 44, WHITE, 12)}${T(160, 30, 'ウンブラ', 16, '', 'middle', 700)}${T(160, 47, '（かげ）', 12)}`)}
    <path d="M112 60L104 90M208 60L216 72" stroke="none"/>${arrow(100, 88, 205, 22, '#e09d62', 7)}${arrow(212, 86, 155, 20, '#e09d62', 7)}
    ${tag(80, 224, 'アンブレラ（かさ）', null, null, 12)}${tag(240, 226, 'ペナンブラ（はんえい）', 212, 204, 11.5)}`);

  add('shw-look-moon', '320 236', 'あかるい つきの よる、あしもとに うすい かげが できるか みる。つきの ひかりで できた かげ', `
    ${sky('shw-look-moon', 236, '#2f3d60', '#5f7094', 0.62)}${moon(54, 42, 19)}
    <g fill="#f6ecc4">${[[112, 26], [146, 62], [206, 22], [236, 96], [296, 30], [18, 92]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.500"/>`).join('')}</g>
    <path d="M0 132Q60 112 130 128T320 122V150H0Z" fill="#3f5068"/>
    ${box(238, 98, 74, 48, '#6b6f86')}<path d="M230 100L275 72L320 100Z" fill="#3a4258"/>${box(252, 112, 18, 16, '#f2cf6b', 1)}${box(284, 112, 18, 34, '#4a5068')}
    <path d="M0 142H320V236H0Z" fill="#77839c"/><path d="M0 142H320V150H0Z" fill="#56667e"/><path d="M0 206Q160 190 320 206V236H0Z" fill="#6b7790"/>
    ${cast(76, 170, 1.65, 74, 26, 0.5, -0.32, '#27304a', 0.38)}${cast(150, 174, 1.1, 54, 19, 0.5, -0.32, '#27304a', 0.38)}
    ${person(76, 172, 1.65, { top: '#5f8f86', bottom: '#4a5068', long: true })}${person(150, 176, 1.1, { top: '#c98a58', bottom: '#4f5f80' })}
    ${tag(222, 48, 'つきかげで できた かげ', null, null, 12.5)}<g class="lb"><path d="M222 58L188 188" stroke="${WHITE}" stroke-width="1.300"/><circle cx="188" cy="188" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>
    ${tag(160, 220, 'おとなと いっしょに', null, null, 13)}`);

  add('shw-look-sign', '320 240', 'ほんや かんばんで「影」と「陰」の じを みつけたら、どの いみか よそうする', `
    ${sky('shw-look-sign', 240, '#a5d2e4', '#e2ebd6')}${cloud(178, 26, 0.8)}<path d="M0 150Q80 136 170 148T320 144V240H0Z" fill="#a8c985"/><path d="M0 196H320V240H0Z" fill="#d6c199"/>
    <path d="M14 196Q20 150 14 100H28Q26 150 34 196Z" fill="#8a6449"/><circle cx="8" cy="66" r="30" fill="#4a8a6b"/><circle cx="36" cy="52" r="26" fill="#5f9f7f"/><circle cx="18" cy="38" r="26" fill="#5f9f7f"/><circle cx="16" cy="32" r="12" fill="#7fb58f"/>
    ${box(52, 150, 7, 50, '#7a5638')}${box(126, 150, 7, 50, '#7a5638')}${box(36, 104, 118, 50, '#7a5638', 4)}${box(39, 104, 112, 46, '#d9b27c', 3)}${box(39, 104, 112, 5, '#e8c897', 2)}
    ${shadow(204, 204, 20)}${person(204, 204, 1.6, { top: '#5f9f7f', bottom: '#4f6f8c' })}
    <g transform="rotate(4 268 150)">${box(232, 112, 78, 94, '#2a2924', 3, ' opacity=".2"')}${box(228, 106, 78, 94, '#f5ead0', 3)}${box(228, 106, 75, 94, '#3d4a72', 3)}${box(228, 106, 7, 94, '#2f3a5c', 2)}<circle cx="282" cy="126" r="10" fill="#f6e6a8"/><path d="M235 184Q262 166 303 180V197Q303 200 300 200H235Z" fill="#5f7094"/>
    ${lb(T(269, 154, 'つき影の', 13.5, '#fff') + T(269, 172, 'よる', 13.5, '#fff'))}</g>
    ${lb(T(95, 133, 'こ陰で ひとやすみ', 12.5))}
    <circle cx="180" cy="122" r="4" fill="${WHITE}"/><circle cx="219" cy="122" r="4" fill="${WHITE}"/><circle cx="168" cy="104" r="6" fill="${WHITE}"/><circle cx="226" cy="102" r="5" fill="${WHITE}"/>
    ${tag(118, 78, 'ばしょ？', null, null, 15)}${tag(258, 78, 'ひかり？', null, null, 15)}
    ${tag(160, 222, 'どの いみか よそうして たしかめる', null, null, 13)}`);

  // ---------- かげの いろ ----------
  add('shc-skylight', '320 236', 'かげの なかには たいようの ひかりは とどかないが、あおい そらの ひかりは とどく', `
    ${sky('shc-skylight', 236, '#6fb3dc', '#cfe6ea')}
    <path d="M0 160Q70 146 150 158H320V180H0Z" fill="#a8c985"/>${box(0, 176, 320, 60, '#ecd9a6')}
    <path d="M186 176H320V236H222Z" fill="#8fa3c6"/>
    ${sun(40, 40, 17)}${ray(62, 58, 132, 118, '#f6d978', 4, '')}${ray(52, 64, 112, 172, '#f6d978', 4, '')}${ray(42, 68, 56, 172, '#f6d978', 4, '')}
    ${box(140, 84, 46, 92, '#c98a68')}${box(174, 84, 12, 92, '#8d6a6c')}<path d="M140 107H174M140 130H174M140 153H174M157 84v23M150 107v23M164 130v23M152 153v23" stroke="#e0ae90" stroke-width="2"/>${box(135, 78, 56, 8, '#e2b796', 2)}${box(174, 78, 17, 8, '#a5858a', 2)}
    ${ray(208, 50, 206, 170)}${ray(236, 50, 228, 128)}${ray(272, 50, 276, 128)}${ray(302, 50, 298, 170)}
    ${person(252, 200, 1.4, { top: '#7f8fb8', bottom: '#56688c', skin: '#dcc3b8', hair: '#50424a' })}
    ${tag(238, 32, 'そらの あおい ひかり', null, null, 13)}${tag(70, 212, 'ひなた', null, null, 13)}${tag(238, 220, 'かげ：そらの ひかりだけ', null, null, 12)}`);

  // ひかりを ためた びん。a = たいよう、b = そら
  const jar = (x, a, b) => `${shadow(x, 193, 40, 5)}<path d="M${x - 32} 58H${x + 32}V182Q${x + 32} 192 ${x + 22} 192H${x - 22}Q${x - 32} 192 ${x - 32} 182Z" fill="#fff" opacity=".45"/>${a ? `${box(x - 28, 166 - a, 56, a, '#fbe28e')}${box(x - 28, 166 - a, 18, a, '#fff0b8')}<ellipse cx="${x}" cy="${166 - a}" rx="28" ry="4" fill="#fff6d2"/>` : ''}<path d="M${x - 28} 166H${x + 28}V181Q${x + 28} 188 ${x + 21} 188H${x - 21}Q${x - 28} 188 ${x - 28} 181Z" fill="#6aa5d6"/><path d="M${x - 28} 166H${x - 10}V188H${x - 21}Q${x - 28} 188 ${x - 28} 181Z" fill="#8bbce2"/>${a ? '' : `<ellipse cx="${x}" cy="166" rx="28" ry="4" fill="#a7cdea"/>`}${box(x - 36, 52, 72, 8, '#dcebf0', 4)}`;
  add('shc-sunny-side', '320 232', 'ひなたにも そらの ひかりは くるが、たいようの しろい ひかりの ほうが ずっと あかるい', `
    ${sky('shc-sunny-side', 232, '#8cc4e0', '#dcebea')}${box(0, 172, 320, 60, '#ecd9a6')}
    ${sun(26, 30, 11)}${box(176, 34, 144, 140, '#8f8f9f')}<path d="M176 62H320M176 90H320M176 118H320M176 146H320" stroke="#82828f" stroke-width="2"/>${box(170, 34, 8, 140, '#dcc3a0')}<path d="M170 173H320V232H196Z" fill="#8792ab"/>
    ${jar(76, 98, 22)}${jar(250, 0, 22)}
    ${tag(134, 112, 'たいよう', 96, 112, 12.5)}${tag(134, 154, 'そら', 96, 177, 12.5)}${tag(250, 126, 'そらの ひかりだけ', 250, 174, 12.5)}
    ${tag(160, 20, 'あかるさの くらべ', null, null, 14)}${tag(76, 214, 'ひなた', null, null, 13)}${tag(250, 214, 'かげ', null, null, 13)}`);

  const air = (x, y) => `<circle cx="${x}" cy="${y}" r="10" fill="#fff" opacity=".35"/><circle cx="${x - 3}" cy="${y}" r="5" fill="#eaf5fa"/><circle cx="${x + 4}" cy="${y}" r="5" fill="#cfe4f0"/>`;
  add('shc-why-blue-sky', '320 240', 'くうきが あおい ひかりを つよく ちらす。ちらされた あおい ひかりが そら ぜんたいから じめんに ふりそそぐ', `
    ${sky('shc-why-blue-sky', 240, '#7dbce0', '#d9ecef')}${sun(30, 34, 15)}
    <path d="M0 176Q60 150 130 170T320 164V240H0Z" fill="#8cbd78"/><path d="M0 196Q160 180 320 194V240H0Z" fill="#a8c985"/>
    ${box(142, 162, 42, 28, '#f3e6d6')}<path d="M136 164L163 144L190 164Z" fill="#c9634e"/>${box(150, 170, 10, 10, '#8fb7cc')}${box(168, 170, 9, 20, '#8a6449')}${tree(48, 194, 0.9)}${tree(282, 192, 1)}
    ${line('M52 42L92 60M54 34L170 50M50 38L242 82', '#fff3c0', 3)}
    ${[[92, 60, [[-14, 1], [0, 1], [22, .8]]], [170, 50, [[-26, 1], [2, 1], [26, .9]]], [242, 82, [[-20, 1], [6, 1], [36, .8]]]].map(([x, y, a]) => a.map(([d, l]) => { const r = d * Math.PI / 180, L = 74 * l; return ray(x + 13 * Math.sin(r), y + 13 * Math.cos(r), x + L * Math.sin(r), y + L * Math.cos(r), '#3f84c0'); }).join('') + line(`M${x + 11} ${y - 7}l9 -6M${x - 2} ${y - 13}l-2 -9`, '#3f84c0', 2.4, 'stroke-dasharray="1 5"') + air(x, y)).join('')}
    ${tag(228, 22, 'くうきが あおを ちらす', null, null, 12.5)}${tag(160, 220, 'そら ぜんたいから あおい ひかり', null, null, 13)}`);

  const fir = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${box(-5, -22, 10, 24, '#7a5638')}${[[0, 40], [-28, 33], [-54, 25]].map(([d, w]) => `<path d="M0 ${d - 62}L${w} ${d - 14}Q0 ${d - 6} ${-w} ${d - 14}Z" fill="#4a8a6b"/><path d="M0 ${d - 62}L${w} ${d - 14}Q${w * 0.6} ${d - 9} 6 ${d - 10}Z" fill="#3a7058"/><path d="M0 ${d - 62}L${w * 0.42} ${d - 42}L4 ${d - 46}L${-w * 0.2} ${d - 38}L${-w * 0.42} ${d - 42}Z" fill="#fbfcfd"/>`).join('')}</g>`;
  add('shc-snow', '320 236', 'ゆきの うえに のびる きの ながい かげは、あおむらさきに みえる', `
    ${sky('shc-snow', 236, '#86bede', '#f0ead2', 0.5)}${sun(28, 78, 13)}
    <path d="M0 116Q50 92 110 108T230 98T320 110V140H0Z" fill="#c9d8e6"/><path d="M0 124Q160 110 320 126V236H0Z" fill="#fbf6e6"/><path d="M0 206Q120 190 320 214V236H0Z" fill="#f1ead6"/>
    <path d="M90 144L98 142L186 163L188 151L230 171L228 162L262 180L261 173L312 203L250 195L251 189L212 186L213 179L170 176L178 168Z" fill="#8b86c4" opacity=".82"/>
    ${fir(94, 146, 1)}
    ${fir(222, 122, 0.36)}${fir(246, 124, 0.28)}
    <g fill="#d9d4c8"><ellipse cx="40" cy="196" rx="4" ry="2.200"/><ellipse cx="52" cy="190" rx="4" ry="2.200"/><ellipse cx="64" cy="194" rx="4" ry="2.200"/><ellipse cx="76" cy="187" rx="4" ry="2.200"/></g>
    ${tag(56, 168, 'ゆきの うえ', null, null, 13)}${tag(196, 216, 'あおむらさきの かげ', 206, 174, 13.5)}`);

  add('shc-evening', '320 240', 'ゆうがたの きんいろの ひかりの なかでは、ゆきの うえの かげは はっきり あおむらさきに なる。めが まわりと くらべる はたらきも かかわる', `
    ${sky('shc-evening', 240, '#e8a878', '#f8e0a4', 0.5)}${sun(286, 78, 16)}
    <path d="M0 108Q60 78 120 102T240 100T320 112V140H0Z" fill="#c9a08e"/><path d="M0 122Q160 108 320 124V240H0Z" fill="#fbe3a8"/><path d="M0 204Q160 188 320 206V240H0Z" fill="#f3d592"/>
    ${box(18, 88, 52, 34, '#b58a78')}<path d="M10 92L44 66L78 92Q44 82 10 92Z" fill="#fdf0cc"/>${box(36, 98, 14, 12, '#f6dc86')}
    ${cast(208, 168, 1.7, -146, 24, 0.5, 0.32, '#7468bc', 0.88)}
    ${person(208, 170, 1.7, { top: '#e5b844', bottom: '#7a6a80' })}<g transform="translate(208 170) scale(1.7)"><path d="M-9.300 -33Q-9 -43 0 -43T9.300 -33Q0 -36 -9.300 -33Z" fill="#c9634e"/><circle cy="-44" r="2.800" fill="#f8efdc"/><path d="M-6.500 -24Q0 -21 6.500 -24V-20.500Q0 -17.500 -6.500 -20.500Z" fill="#c9634e"/></g>
    ${tag(124, 34, 'ゆうがた', null, null, 14)}${tag(256, 196, 'きんいろの ひなた', 256, 172, 12)}${tag(86, 144, 'あおむらさきの かげ', 118, 183, 12)}
    ${tag(160, 224, 'めが まわりと くらべる', null, null, 13)}`);

  add('shc-not-snow-color', '320 240', 'ゆきが ふかい ところで あおいのは、こおりが あかい ひかりを すうから。かげの あおは ひかりの いろ', `
    <defs><linearGradient id="shc-not-snow-color-h" x2="0" y2="1"><stop stop-color="#eaf4f8"/><stop offset="1" stop-color="#5fa8cc"/></linearGradient></defs>
    ${bg(240, '#a9d0e4')}${box(0, 78, 160, 162, '#f4f7f9')}<path d="M0 78Q40 70 62 78H104Q130 70 160 78V92H0Z" fill="#fff"/>
    <g fill="#dfe9ef">${[[18, 116], [36, 152], [20, 184], [140, 112], [128, 150], [146, 178], [40, 100], [122, 196]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.500"/>`).join('')}</g>
    <path d="M56 78H108L102 190Q82 200 62 190Z" fill="url(#shc-not-snow-color-h)"/>
    ${line('M70 52V104', R, 3.4)}${line('M66 108l8 8M74 108l-8 8', R, 3)}${ray(92, 52, 92, 182, '#2f78b8', 3.4, '')}
    ${box(160, 0, 160, 240, '#8fc4de')}<path d="M160 128Q240 118 320 128V240H160Z" fill="#fbfaf4"/><path d="M160 200Q240 192 320 202V240H160Z" fill="#dbe6ee"/>
    ${sun(182, 72, 9)}<path d="M212 170Q246 158 296 176Q318 184 316 192Q300 200 262 190Q228 184 212 178Z" fill="#8399c8" opacity=".8"/>
    <circle cx="218" cy="160" r="21" fill="#fff"/><path d="M225 140A21 21 0 0 1 204 176A21 21 0 1 0 225 140Z" fill="#d3deec"/><circle cx="218" cy="128" r="15" fill="#fff"/><path d="M223 114A15 15 0 0 1 208 139A15 15 0 1 0 223 114Z" fill="#d3deec"/><circle cx="213" cy="126" r="1.700" fill="${INK}"/><circle cx="222" cy="126" r="1.700" fill="${INK}"/><path d="M217 130l-9 3l9 1.500z" fill="#e08a3e"/>${box(207, 106, 22, 10, '#c9634e', 2)}${box(203, 114, 30, 4, '#a84c39', 2)}
    ${ray(262, 48, 258, 172, '#3f84c0')}${ray(284, 48, 284, 176, '#3f84c0')}${ray(304, 48, 306, 182, '#3f84c0')}
    ${box(158, 0, 4, 240, WHITE)}
    ${tag(79, 24, 'こおりが あかを すう', null, null, 12)}${tag(241, 24, 'てらす ひかりが あおい', null, null, 11.5)}${tag(80, 218, 'ゆきの あな', null, null, 13)}${tag(262, 218, 'かげ', 262, 184, 13)}`);

  // まんなかの ねこは 左右とも まったく おなじ いろ
  const cat = x => `<g transform="translate(${x} 150)" fill="#a9a9a9"><path d="M20 -8Q40 -8 38 -30Q36 -38 30 -34Q32 -22 20 -20Z"/><path d="M-24 0Q-28 -36 0 -40Q28 -36 24 0Z"/><path d="M-22 -72L-18 -46H18L22 -72L9 -62H-9Z"/><ellipse cy="-48" rx="23" ry="19"/><g fill="${INK}"><circle cx="-8" cy="-49" r="2.200"/><circle cx="8" cy="-49" r="2.200"/><path d="M-2.500 -43.500h5L0 -40.500z"/></g></g>`;
  add('shc-relative', '320 224', 'めは いろ そのものより、まわりと くらべた いろを みるのが とくい。だから そとが うっすら あおいことに きづかない', `
    ${bg(224, '#dfd2bb')}${box(0, 176, 320, 48, '#b98f63')}${box(0, 172, 320, 5, WHITE)}
    ${box(14, 42, 142, 126, '#9a6f49', 4)}${box(20, 48, 130, 114, '#f0b45a')}${box(164, 42, 142, 126, '#9a6f49', 4)}${box(170, 48, 130, 114, '#7fb0de')}
    <ellipse cx="85" cy="150" rx="46" ry="8" fill="#d98f35"/><ellipse cx="235" cy="150" rx="46" ry="8" fill="#5a8fc4"/>${cat(85)}${cat(235)}
    ${tag(160, 22, 'まんなかは おなじ いろ', null, null, 14)}${tag(160, 200, 'まわりで ちがって みえる', null, null, 14)}`);

  const holdArm = t => `<path d="M-6 -21L-10.500 -14M6 -21L10.500 -14" stroke="${t}" stroke-width="3.600" stroke-linecap="round"/>`;
  const holder = (x, y, s, o, p, q) => `${person(x, y, s, { ...o, arm: holdArm(o.top) })}<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 -21H12V-5H-12Z" fill="${p}"/><path d="M-12 -7H12V-5H-12Z" fill="${q}"/><circle cx="-12" cy="-13" r="2" fill="${o.skin || '#f3cfae'}"/><circle cx="12" cy="-13" r="2" fill="${o.skin || '#f3cfae'}"/></g>`;
  add('shc-white-paper', '320 240', 'かげの なかの しろい かみも、まっくろではなく しろく みえる', `
    ${sky('shc-white-paper', 240, '#7dbce0', '#d9ecef', 0.5)}${sun(32, 36, 15)}${cloud(108, 40, 0.8)}
    ${box(0, 118, 320, 24, '#4f97b8')}<path d="M0 128q20 -5 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" stroke="#8cc0d6" stroke-width="2" fill="none"/><path d="M0 140Q160 132 320 140V240H0Z" fill="#f0dcaa"/>
    <ellipse cx="240" cy="198" rx="78" ry="17" fill="#8b9abb"/>
    <path d="M206 60L214 196" stroke="#8a6449" stroke-width="5"/><path d="M126 96Q140 44 204 42T290 88Q276 82 262 89Q248 80 234 91Q220 82 206 92Q192 84 178 94Q164 86 152 96Q138 90 126 96Z" fill="#c9634e"/><path d="M204 42Q166 54 152 96Q138 90 126 96Q140 44 204 42ZM204 42Q192 58 178 94Q192 84 206 92Z" fill="#e39a86"/><path d="M204 42Q262 44 290 88Q276 82 262 89Q250 56 204 42Z" fill="#a84c39"/>
    ${shadow(78, 200, 26, 5, 0.25)}${holder(70, 200, 1.75, { top: '#6a98bd' }, '#fffef8', '#ece6d4')}
    ${holder(252, 202, 1.75, { top: '#8a9a62', bottom: '#56688c', skin: '#d9bfae', hair: '#4a3a3c', long: true }, '#e3e8f1', '#c9d2e2')}
    ${tag(70, 222, 'ひなた', null, null, 13)}${tag(252, 222, 'かげ', null, null, 13)}${tag(152, 158, 'しろく みえる', 234, 177, 12.5)}`);

  const lamp = (x, y, c, off) => `<circle cx="${x}" cy="${y}" r="15" fill="${c}" opacity="${off ? 0 : 0.35}"/><circle cx="${x}" cy="${y}" r="11.500" fill="#1f2630"/><circle cx="${x}" cy="${y}" r="9.500" fill="${c}"/><circle cx="${x - 3}" cy="${y - 3}" r="3" fill="#fff" opacity=".45"/>${off ? line(`M${x - 9} ${y - 9}l18 18M${x + 9} ${y - 9}l-18 18`, '#fff', 3.4) : ''}`;
  add('shc-rgb-table', '320 250', 'あかを さえぎると みずいろ、みどりを さえぎると あかむらさき、あおを さえぎると きいろの かげ', `
    ${bg(250, '#3b4656')}${box(0, 0, 118, 250, '#323c4a')}
    ${[['#35b9cb', 'みずいろ'], ['#c24fa8', 'あかむらさき'], ['#ecc92f', 'きいろ']].map(([c, n], i) => { const y = 72 + i * 66; return `${box(146, y - 30, 72, 60, '#fbf9f2', 3)}${hand(181, y + 6, 0.8, c)}${[R, G, B].map((k, j) => lamp(24 + j * 33, y, k, i === j)).join('')}${arrow(140, y, 90, 14, '#f2cf6b', 7)}${tag(268, y, n, null, null, 13)}`; }).join('')}
    ${lb(T(58, 26, 'さえぎる ひかり', 13, '#fff') + T(182, 26, 'かげの いろ', 13, '#fff'))}`);

  const stand = (y, c) => `${box(20, y - 13, 28, 26, '#58667a', 5)}${box(20, y + 3, 28, 10, '#47546a', 5)}${box(46, y - 11, 6, 22, c, 2)}`;
  add('shc-two-blocked', '320 240', 'あかと あおを さえぎると、みどりだけが とどいて みどりの かげに なる', `
    ${bg(240, '#3b4656')}${box(0, 206, 320, 34, '#2c3542')}${box(30, 30, 8, 180, '#262e3a')}
    <path d="M250 30L304 14V222L250 200Z" fill="#fbf9f2"/><path d="M304 14H310V222H304Z" fill="#c9c3b4"/>
    <path d="M52 105V125L252 144V84Z" fill="${G}" opacity=".5"/>
    <path d="M52 45V63L132 78V60Z" fill="${R}" opacity=".75"/><path d="M52 167V185L132 170V152Z" fill="${B}" opacity=".85"/>
    ${stand(54, R)}${stand(115, G)}${stand(176, B)}
    ${hand(142, 64, 0.95, '#c99a80', 14)}${hand(142, 171, 0.95, '#c99a80', 0)}
    <path d="M252 84L292 74V156L252 144Z" fill="${G}"/>
    ${line('M94 57l12 12M106 57l-12 12M94 160l12 12M106 160l-12 12', '#fff', 3.6)}
    ${tag(184, 115, 'みどりだけ とどく', null, null, 12)}${tag(238, 222, 'みどりの かげ', 276, 140, 13)}`);

  add('shc-three-cells', '320 236', 'あか・みどり・あおは ひかりの さんげんしょく。めには あか・みどり・あおに よく はんのうする 3しゅるいの さいぼうが ある', `
    <defs><clipPath id="shc-three-cells-r"><circle cx="62" cy="80" r="36"/></clipPath><clipPath id="shc-three-cells-g"><circle cx="102" cy="80" r="36"/></clipPath></defs>
    ${bg(236, '#dfe9e4')}${box(0, 0, 164, 236, '#3b4656')}
    <circle cx="62" cy="80" r="36" fill="${R}"/><circle cx="102" cy="80" r="36" fill="${G}"/><circle cx="82" cy="114" r="36" fill="${B}"/>
    <g clip-path="url(#shc-three-cells-r)"><circle cx="102" cy="80" r="36" fill="#f0d24a"/><circle cx="82" cy="114" r="36" fill="#cf62b6"/></g>
    <g clip-path="url(#shc-three-cells-g)"><circle cx="82" cy="114" r="36" fill="#4fc3d2"/><g clip-path="url(#shc-three-cells-r)"><circle cx="82" cy="114" r="36" fill="#fffdf5"/></g></g>
    <circle cx="214" cy="64" r="38" fill="#e9b9a8"/><circle cx="214" cy="64" r="34" fill="#f7f1e8"/><path d="M184 46A17 26 0 0 0 184 82Q176 74 176 64T184 46Z" fill="#cfe4ee"/><path d="M185 47Q178 64 185 81Q191 72 191 64T185 47Z" fill="#6a5344"/><path d="M185 56Q181 64 185 72Z" fill="#23201e"/><ellipse cx="193" cy="64" rx="5" ry="12" fill="#bcd8e4"/><path d="M250 58H268V72H250Z" fill="#e2b678"/><path d="M196 35A34 34 0 1 1 196 93" stroke="#d98a78" stroke-width="4" fill="none"/>
    <circle cx="238" cy="87" r="7" fill="none" stroke="${INK}" stroke-width="1.600"/><path d="M232 91L190 118M245 88L294 118" stroke="${INK}" stroke-width="1.300"/>
    ${box(180, 114, 126, 68, '#f7e3d8', 10)}${[[R, 206], [G, 243], [B, 280]].map(([c, x]) => `<path d="M${x - 9} 146Q${x - 7} 124 ${x} 120Q${x + 7} 124 ${x + 9} 146V160Q${x + 9} 168 ${x} 168T${x - 9} 160Z" fill="${c}"/><path d="M${x - 5} 146Q${x - 5} 132 ${x - 1} 126V160Q${x - 5} 160 ${x - 5} 156Z" fill="#fff" opacity=".3"/><path d="M${x} 167V179" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`).join('')}
    ${tag(82, 174, 'ひかりの', null, null, 13)}${tag(82, 198, 'さんげんしょく', null, null, 13)}${lb(`${box(178, 188, 130, 42, WHITE, 12)}${T(243, 205, 'めの 3しゅるいの', 12.5)}${T(243, 223, 'さいぼう', 12.5)}`)}`);

  add('shc-one-light', '320 236', 'あかるい へやで あかい ひかりの かげを つくると、かげは うすい みどりに みえる', `
    ${bg(236, '#f8efdc')}${box(0, 186, 320, 50, '#d8bd97')}${box(0, 182, 320, 5, WHITE)}
    <path d="M118 0V26" stroke="#7d6f60" stroke-width="2"/><circle cx="118" cy="46" r="26" fill="#fff6cf" opacity=".9"/><path d="M96 42Q118 14 140 42Z" fill="#e5b844"/><ellipse cx="118" cy="43" rx="14" ry="4" fill="#fffbe6"/>
    <path d="M232 26L312 6V230L232 200Z" fill="#fffaf0"/><path d="M312 6H320V230H312Z" fill="#e2d5bd"/>
    <path d="M232 62Q240 34 274 30Q308 34 308 116Q308 190 274 196Q240 190 232 166Z" fill="#f3b9af"/>
    <path d="M68 104V134L233 166V62Z" fill="${R}" opacity=".2"/>
    ${box(8, 146, 82, 8, '#a97c50', 2)}${box(16, 154, 6, 62, '#8a6449')}${box(76, 154, 6, 62, '#8a6449')}${box(24, 130, 36, 16, '#6a98bd', 2)}${torch(66, 119, 0, '#5d7890', '#48606f', R)}
    <g transform="translate(266 120) skewY(-6)">${hand(0, 0, 1.55, '#b9dfbf')}</g>
    ${box(142, 142, 26, 94, '#6a98bd', 6)}${hand(155, 118, 1.1, '#f0c4a4')}
    ${tag(58, 78, 'あかい ひかり', 84, 116, 12.5)}${tag(182, 20, 'あかるい へや', null, null, 12.5)}${tag(246, 218, 'うすい みどり', 266, 130, 12.5)}`);

  add('shc-look-paper', '320 240', 'はれた ひに、しろい かみの ひなたと かげの さかいめを くらべる。たいようは みない', `
    ${bg(240, '#a8c985')}<g fill="#8cb56c">${[[14, 20], [60, 48], [20, 64], [300, 50]].map(([x, y]) => `<path d="M${x} ${y}l-4 -9l5 5l2 -8l2 8l5 -5l-3 9z"/>`).join('')}</g>
    ${box(0, 76, 320, 164, '#d9b27c')}<path d="M0 108H320M0 141H320M0 174H320M0 207H320" stroke="#c39a62" stroke-width="2"/>
    <g transform="rotate(-2 150 146)">${box(63, 97, 206, 102, '#8a6a42', 2, ' opacity=".35"')}${box(58, 92, 206, 102, '#fffdf6', 2)}</g>
    <path d="M190 0H320V240H140Z" fill="#5f7fb8" opacity=".36"/>
    ${person(52, 94, 1.75, { top: '#c9634e', legs: false, arm: '<path d="M-6 -21.500L-8.600 -13.500" stroke="#c9634e" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>', mouth: 'M-1.500 -26.800Q0 -25.500 1.500 -26.800' })}
    <path d="M62 60Q84 74 96 98" stroke="#c9634e" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M97 100l4 8" stroke="#f3cfae" stroke-width="5" stroke-linecap="round"/><path d="M34 76Q52 84 70 76V94H34Z" fill="#4f6f8c"/>
    ${tag(110, 156, 'ひなた', null, null, 14)}${tag(216, 156, 'かげ', null, null, 14)}${tag(206, 32, 'さかいめの いろを くらべる', null, null, 13)}${tag(160, 222, 'たいようは みない', null, null, 13)}`);

  add('shc-look-evening', '320 236', 'ゆうがた、ながい かげと きんいろの ひなたを ならべて みる', `
    ${sky('shc-look-evening', 236, '#dc9478', '#f6d08a', 0.55)}${sun(34, 98, 15)}
    <path d="M0 122H28V108H52V122H96V98H122V122H226V104H262V90H298V122H320V140H0Z" fill="#b08478"/><g fill="#f6dc86">${[[34, 114], [104, 106], [112, 114], [270, 98], [282, 106], [240, 112]].map(([x, y]) => box(x, y, 4, 4, '#f6dc86')).join('')}</g>
    ${box(0, 128, 320, 108, '#efcf90')}${box(0, 128, 320, 8, '#c9a070')}<path d="M0 166H320M0 206H320M112 136L84 236M206 136L236 236" stroke="#dcb873" stroke-width="2"/>
    <path d="M85 150L320 196V205L79 153Z" fill="#776ca8" opacity=".85"/>${cast(236, 146, 1.35, 72, 14, 0.5, -0.32, '#776ca8', 0.85)}
    ${box(78, 40, 7, 112, '#8f969c', 2)}${box(78, 40, 3, 112, '#f2d9a4', 1)}<circle cx="81.500" cy="38" r="5" fill="#c9a24a"/><ellipse cx="82" cy="152" rx="9" ry="3" fill="#7d7a80"/>
    ${person(236, 148, 1.35, { top: '#5f9f7f', bottom: '#5a5f70' })}
    ${tag(158, 60, 'ゆうがたの ポール', 83, 74, 12.5)}${tag(160, 216, 'ながい かげの いろは？', 176, 171, 14)}`);

  // ---------- きせつ ----------
  const rad = d => d * Math.PI / 180, HI = 77.8, LO = 30.9;
  {
    const X = 216, Y = 188, at = (d, r) => [f(X - r * Math.cos(rad(d))), f(Y - r * Math.sin(rad(d)))], [ax, ay] = at(HI, 154), [bx, by] = at(LO, 168);
    const arc = (d, r, c) => { const [x, y] = at(d, r); return `<path d="M${X} ${Y}H${X - r}A${r} ${r} 0 0 1 ${x} ${y}Z" fill="${c}" opacity=".3"/><path d="M${X - r} ${Y}A${r} ${r} 0 0 1 ${x} ${y}" stroke="${c}" stroke-width="2.600" fill="none"/>`; };
    add('seasons-noon-height', '320 240', 'とうきょうの おひるの おひさまの たかさ。なつ（げし）は 77.8ど、ふゆ（とうじ）は 30.9ど', `
      ${sky('seasons-noon-height', 240, '#83c0df', '#e2eee6')}${cloud(276, 70, 0.8)}
      <path d="M0 176Q60 168 120 176T320 170V240H0Z" fill="#b9d3a0"/><g fill="#a9b9c0">${box(12, 158, 18, 32, '#a9b9c0')}${box(34, 166, 22, 24, '#b9c6cb')}${box(272, 128, 40, 62, '#d9c4a2')}</g><path d="M264 130L292 108L320 130Z" fill="#c9634e"/>${box(282, 142, 14, 14, '#8fb7cc')}
      ${box(0, Y, 320, 52, '#d2bd92')}
      ${arc(HI, 40, '#c9634e')}${arc(LO, 72, '#4f7fa8')}
      ${line(`M${X} ${Y}L${ax} ${ay}`, '#c9634e', 2, 'stroke-dasharray="4 4"')}${line(`M${X} ${Y}L${bx} ${by}`, '#4f7fa8', 2, 'stroke-dasharray="4 4"')}
      ${sun(ax, ay, 14)}${sun(bx, by, 14)}${person(X, Y + 2, 0.9, { top: '#e5b844' })}
      ${tag(ax - 80, 38, 'なつ 77.8ど', null, null, 13)}${tag(bx - 2, by - 34, 'ふゆ 30.9ど', null, null, 13)}
      ${arrow(14, 214, 270, 24, '#c97f3e', 7)}${lb(T(66, 219, 'みなみ', 13) + T(208, 219, 'おひるの たかさ（とうきょう）', 12.5))}`);
  }

  const fist = (x, y, rot, c) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 0L52 -20" stroke="${c}" stroke-width="17" stroke-linecap="round"/>${box(-10, -10, 19, 20, '#f0c4a4', 8)}<path d="M-9 -4H3M-9 1H3M-9 6H2" stroke="#d9a583" stroke-width="1.300"/></g>`;
  add('seasons-flashlight', '320 236', 'まっすぐ てらすと ひかりは せまい ところに あつまって つよい。ななめに てらすと おなじ ひかりが ひろがって よわく なる', `
    ${bg(236, '#46536a')}${box(0, 158, 320, 78, '#8a6a4c')}${box(0, 158, 320, 4, '#a5835f')}
    <path d="M22 166H138L148 200H12Z" fill="#cfc8b6"/><path d="M182 166H298L308 200H172Z" fill="#cfc8b6"/>
    <ellipse cx="80" cy="182" rx="20" ry="9" fill="#fff3a8"/><ellipse cx="80" cy="182" rx="15" ry="6" fill="#fffde6"/><path d="M66 96H94L100 182H60Z" fill="#fbe28e" opacity=".6"/>
    <ellipse cx="252" cy="182" rx="38" ry="10" fill="#e6d595"/><path d="M190 114L210 94L290 180Q252 196 214 184Z" fill="#fbe28e" opacity=".3"/>
    ${torch(80, 92, 90, '#7f9ab0', '#5d7890')}${torch(197, 101, 45, '#7f9ab0', '#5d7890')}
    ${fist(80, 58, 0, '#c9634e')}${fist(172, 76, 8, '#c9634e')}
    ${tag(40, 24, 'まっすぐ', null, null, 13)}${tag(270, 24, 'ななめ', null, null, 13)}${tag(80, 217, 'せまくて つよい', null, null, 13)}${tag(242, 217, 'ひろくて よわい', null, null, 13)}`);

  {
    const Y = 162, beam = (x0, d, len) => {
      const w = 40 / Math.sin(rad(d)), ux = -len * Math.cos(rad(d)), uy = -len * Math.sin(rad(d));
      let s = `<path d="M${f(x0)} ${Y}H${f(x0 + w)}L${f(x0 + w + ux)} ${f(Y + uy)}H${f(x0 + ux)}Z" fill="#fbe28e" opacity=".6"/>`;
      for (let i = 0; i < 5; i++) s += line(`M${f(x0 + w * i / 4)} ${Y}l${f(ux)} ${f(uy)}`, '#e5b040', 2);
      return [s, f(x0 + w / 2 + ux * 1.04), f(Y + uy * 1.04), w];
    };
    const [s1, x1, y1, w1] = beam(50, HI, 100), [s2, x2, y2, w2] = beam(234, LO, 106);
    const flower = (x, y, c) => `<path d="M${x} ${y}V${y - 14}" stroke="#4a8a6b" stroke-width="2"/><circle cx="${x}" cy="${y - 16}" r="5" fill="${c}"/><circle cx="${x}" cy="${y - 16}" r="2" fill="#7a5638"/>`;
    add('seasons-spread-ratio', '320 236', 'おなじ ふとさの ひかりの たばが じめんに あたる ひろさ。ふゆ（30.9ど）は なつ（77.8ど）の やく 1.9ばい。おなじ ひろさに あたる ひかりは やく はんぶん', `
      ${bg(236, '#9bd0e4')}${box(0, Y, 128, 74, '#8cbd78')}<path d="M0 ${Y}V150Q60 138 128 150V${Y}Z" fill="#a3cb8c"/>
      ${box(128, 0, 192, 236, '#c2cfdf')}<path d="M128 ${Y}V146Q220 132 320 146V${Y}Z" fill="#dde5ee"/>${box(128, Y, 192, 74, '#f0f3f6')}
      ${flower(18, 166, '#e5b844')}${flower(32, 170, '#c9634e')}${flower(112, 167, '#e5b844')}
      <path d="M150 166V136M150 152L140 140M150 146L160 134" stroke="#7a5a4a" stroke-width="3.400" stroke-linecap="round"/><g fill="#fff"><circle cx="172" cy="30" r="3"/><circle cx="150" cy="58" r="3"/><circle cx="300" cy="96" r="3"/><circle cx="284" cy="56" r="2.500"/><circle cx="250" cy="82" r="2.500"/></g>
      ${s1}${s2}${sun(x1, y1, 16)}${sun(x2, y2, 16)}
      ${box(50, Y - 1, w1, 9, '#c9634e', 2)}${box(234, Y - 1, w2, 9, '#4f7fa8', 2)}
      ${box(126, 0, 4, 236, WHITE)}
      ${tag(64, 24, 'なつ 77.8ど', null, null, 13)}${tag(250, 24, 'ふゆ 30.9ど', null, null, 13)}
      ${tag(66, 188, 'この ひろさを 1', null, null, 12)}${tag(256, 188, 'やく 1.9ばい', null, null, 13)}${tag(160, 218, 'おなじ ふとさの ひかりの たば', null, null, 13)}`);
  }
})();
