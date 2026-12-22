// 場面の図：おうちのなか その5（きほんの図）
(() => {
  const { INK, WHITE, T, tag, arrow, shadow, cloud, tree, drop, person, add } = window.AHA_SCENE;
  const bub = (x, y, r, o = 0.9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fffdf8" opacity="${o}"/><path d="M${x - r * 0.55} ${y - r * 0.1}A${r * 0.6} ${r * 0.6} 0 0 1 ${x} ${y - r * 0.6}" stroke="#a9cfe0" stroke-width="${Math.max(1, r * 0.2).toFixed(1)}" fill="none" stroke-linecap="round"/>`;
  // ---------- おかね ----------
  {
    const coin = (x, y, r, c, l, d, o = {}) => {
      const giza = o.giza ? `<circle cx="${x}" cy="${y}" r="${r - 1.2}" fill="none" stroke="${d}" stroke-width="2.4" stroke-dasharray="1.2 1.6"/>` : '';
      const ring = rr => `M${x - rr} ${y}a${rr} ${rr} 0 1 0 ${2 * rr} 0a${rr} ${rr} 0 1 0 ${-2 * rr} 0Z`;
      const h = o.hole ? ring(o.hole) : '';
      return `<path transform="translate(2.500 4)" d="${ring(r)}${h}" fill="#1f3a34" fill-rule="evenodd" opacity=".35"/><path d="${ring(r)}${h}" fill="${c}" fill-rule="evenodd"/>${giza}
      <path d="M${x - r * 0.84} ${y}A${r * 0.84} ${r * 0.84} 0 0 1 ${x + r * 0.5} ${y - r * 0.68}" stroke="${l}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M${x + r * 0.84} ${y}A${r * 0.84} ${r * 0.84} 0 0 1 ${x - r * 0.5} ${y + r * 0.68}" stroke="${d}" stroke-width="1.800" fill="none" stroke-linecap="round"/>${o.hole ? `<circle cx="${x}" cy="${y}" r="${o.hole + 1.2}" fill="none" stroke="${d}" stroke-width="1.800"/>` : ''}`;
    };
    const n = (x, y, s, z, l, d) => T(x + 0.8, y + 1, s, z, l, 'middle', 700) + T(x, y, s, z, d, 'middle', 700);
    const leaf = (x, y, r, c) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0Q-3.500 -5 0 -10Q3.500 -5 0 0Z" fill="${c}"/>`;
    const X = [62, 160, 258], y1 = 62, y2 = 158, S = '#c9cecb', SL = '#eef1ee', SD = '#8f9896';
    const lab = (x, y, s) => T(x, y, s, 12.5, WHITE);
    let laurel = '';
    for (const s of [-1, 1]) for (const [a, k] of [[155, 0], [130, 1], [105, 2], [80, 3], [55, 4]]) { const t = a * Math.PI / 180; laurel += leaf((X[2] + s * Math.sin(t) * 24).toFixed(1), (y1 - Math.cos(t) * 24).toFixed(1), s * (a - 105), '#7c5430'); }
    add('coin-basics', '320 238', 'いまの にほんの こうかは ろくしゅるい。いちえん・ごえん・じゅうえん・ごじゅうえん・ひゃくえん・ごひゃくえん', `
      <rect width="320" height="238" fill="#c9a27c"/><path d="M0 40H320M0 118H320M0 196H320" stroke="#b58d66" stroke-width="2"/>
      <rect x="13" y="15" width="300" height="217" rx="17" fill="#6b4a35" opacity=".35"/><rect x="9" y="8" width="302" height="219" rx="17" fill="#3f7a6b"/><rect x="17" y="16" width="286" height="203" rx="11" fill="#5f9f8c"/><path d="M17 27Q17 16 28 16H292Q303 16 303 27V31Q303 21 292 21H28Q17 21 17 31Z" fill="#33665a"/>
      ${coin(X[0], y1, 29, '#dfe3e1', '#fbfcfa', '#aab2b0')}<circle cx="${X[0]}" cy="${y1}" r="15" fill="none" stroke="#aab2b0" stroke-width="1.500"/><circle cx="${X[0]}" cy="${y1}" r="20" fill="none" stroke="#c4cac7" stroke-width="1.200"/>${n(X[0], y1 + 7, '1', 20, '#fff', '#8f9896')}
      ${coin(X[1], y1, 31.9, '#e0b548', '#f8e39a', '#a97f22', { hole: 7.25 })}<circle cx="${X[1]}" cy="${y1}" r="11.500" fill="none" stroke="#a97f22" stroke-width="3" stroke-dasharray="2.600 1.900"/><path d="M${X[1] - 20} ${y1 + 12}Q${X[1] - 4} ${y1 + 25} ${X[1] + 19} ${y1 + 11}" stroke="#a97f22" stroke-width="1.600" fill="none"/>${[-14, -9, -4, 1, 6, 11, 16].map(i => leaf(X[1] + i, y1 + 19.500 - i * i * 0.022, 50, '#a97f22')).join('')}
      ${coin(X[2], y1, 34, '#b0774a', '#e0ac7c', '#7c5430')}${laurel}${n(X[2], y1 + 8, '10', 22, '#e0ac7c', '#6f4a28')}
      ${coin(X[0], y2, 30.4, S, SL, SD, { hole: 5.8, giza: 1 })}${n(X[0], y2 + 23, '50', 15, '#fff', '#6f7a78')}
      ${coin(X[1], y2, 32.8, S, SL, SD, { giza: 1 })}${n(X[1], y2 + 8, '100', 23, '#fff', '#6f7a78')}
      ${coin(X[2], y2, 38.4, '#dcc06a', '#f7e7ac', '#a98d3a', { giza: 1 })}<circle cx="${X[2]}" cy="${y2}" r="25.400" fill="${S}"/><circle cx="${X[2]}" cy="${y2}" r="25.400" fill="none" stroke="#a98d3a" stroke-width="1.500"/><path d="M${X[2] - 21} ${y2 - 5}A21.500 21.500 0 0 1 ${X[2] + 8} ${y2 - 20}" stroke="${SL}" stroke-width="2" fill="none" stroke-linecap="round"/>${n(X[2], y2 + 7.5, '500', 21, '#fff', '#6f7a78')}
      ${lab(X[0], 109, 'いちえん')}${lab(X[1], 111, 'ごえん')}${lab(X[2], 113, 'じゅうえん')}${lab(X[0], 207, 'ごじゅうえん')}${lab(X[1], 207, 'ひゃくえん')}${lab(X[2], 211, 'ごひゃくえん')}`);
  }

  // ---------- おふろ ----------
  {
    const steam = (x, y, s = 1, o = 0.75) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0C-9 -10 8 -16 0 -28S7 -44 1 -52" stroke="#fffdf8" stroke-width="6" fill="none" stroke-linecap="round" opacity="${o}"/>`;
    let tile = ''; for (let i = 1; i < 11; i++) tile += `M${i * 32 - 8} 0V178`; for (let j = 0; j < 6; j++) tile += `M0 ${14 + j * 32}H320`;
    const sk = '#f3cfae';
    add('bath-basics', '320 236', 'おふろに おとなと こどもが いっしょに つかって いる。ゆげが でて いる', `
      <rect width="320" height="236" fill="#c5dde2"/><path d="${tile}" stroke="#dcebee" stroke-width="2.500"/>
      <rect x="18" y="18" width="62" height="46" rx="4" fill="#fffdf8"/><rect x="23" y="23" width="52" height="36" rx="2" fill="#4f6f8c"/><circle cx="62" cy="34" r="6" fill="#f2e3a8"/><path d="M49 23V59" stroke="#fffdf8" stroke-width="3"/>
      <rect y="178" width="320" height="58" fill="#b9b3a4"/><rect y="175" width="320" height="5" fill="#e8e4d8"/>
      ${shadow(142, 208, 124, 9)}
      <path d="M30 124H252V150H30Z" fill="#dfe7e6"/><path d="M36 129H246V152H36Z" fill="#8dbbd3"/>
      ${steam(34, 122, 0.95)}${steam(146, 108, 0.9, 0.7)}${steam(240, 122, 1, 0.8)}
      ${person(98, 172, 2.4, { arm: ' ', legs: false, top: sk, hair: '#4a3b30' })}${person(188, 175, 1.85, { arm: ' ', legs: false, top: sk, hair: '#6b4a35' })}
      <rect x="82" y="68" width="32" height="9" rx="4" fill="#fffdf8"/><path d="M83 74H113" stroke="#e3aab2" stroke-width="2"/>
      <path d="M36 139q8 -4 17 0t17 0t17 0t17 0t17 0t17 0t17 0t17 0t17 0t17 0t17 0t16 0t7 0V156H36Z" fill="#a9d3e2" opacity=".86"/><path d="M52 145q7 -3 14 0t14 0M208 146q7 -3 14 0t14 0M130 146q7 -3 14 0t14 0" stroke="#fffdf8" stroke-width="2" fill="none" stroke-linecap="round" opacity=".9"/>
      <path d="M32 154H250L243 194Q241 208 226 208H56Q41 208 39 194Z" fill="#fbf7ee"/><path d="M222 154H250L243 194Q241 208 226 208H206Q219 206 220 192Z" fill="#dfd9cb"/>
      <rect x="22" y="149" width="238" height="11" rx="5.500" fill="#fffdf8"/><path d="M27 158Q140 162 255 158" stroke="#d3cdbf" stroke-width="2" fill="none"/>
      <path d="M214 141q2 -9 11 -8q8 1 9 -5q5 7 -1 12q-4 4 -10 4q-7 0 -9 -3Z" fill="#e5b844"/><circle cx="217" cy="135" r="6" fill="#f2cf6b"/><path d="M211 135l-5 1.500l5 2Z" fill="#c97f3e"/><circle cx="215.500" cy="134" r="1" fill="${INK}"/>
      <path d="M292 122V62Q292 46 280 48" stroke="#8d9ca4" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M271 44L286 50L281 60L267 54Z" fill="#dfe7ea"/><path d="M284 122h16v9h-16z" fill="#b7bdbf"/><circle cx="286" cy="127" r="4" fill="#c9634e"/><circle cx="299" cy="127" r="4" fill="#6a98bd"/>
      ${shadow(290, 214, 25, 4)}<path d="M273 184H308L304 212H298L297 196H284L283 212H277Z" fill="#d9a066"/><rect x="269" y="180" width="43" height="8" rx="4" fill="#ecc08c"/>
      ${T(142, 227, 'おとなと いっしょに ぽかぽか', 13)}`);
  }

  // ---------- せっけん ----------
  {
    const hand = (x, y, f, c = '#f3cfae', d = '#e3b48e') => `<g transform="translate(${x} ${y}) scale(${f} 1)"><path d="M-13 28H13V60H-13Z" fill="${d}"/><path d="M-13 -4L-17 -27M-4.500 -8L-5.500 -35M4.500 -8L6 -34M13 -2L17 -25" stroke="${c}" stroke-width="9" stroke-linecap="round"/><path d="M14 16L28 2" stroke="${c}" stroke-width="10" stroke-linecap="round"/><path d="M-17.500 -6Q0 -14 17.500 -5L18 14Q17 32 0 33T-18 14Z" fill="${c}"/><path d="M12 10Q4 14 5 27M-11 6Q0 3 8 5" stroke="${d}" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
    const mud = l => l.map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.72}" fill="#8a6449"/><circle cx="${x + r * 0.8}" cy="${y + r * 0.7}" r="${r * 0.3}" fill="#8a6449"/>`).join('');
    add('soap-basics', '320 252', 'あぶらに アルカリを まぜると、せっけんと グリセリンに わかれる。せっけんは あわを たてて よごれを おとす', `
      <rect width="320" height="252" fill="#e4ecdf"/><rect y="98" width="320" height="8" fill="#c9a27c"/><rect y="106" width="320" height="28" fill="#b0835a"/><rect y="106" width="320" height="4" fill="#94694a"/>
      <rect y="134" width="320" height="118" fill="#bcd7de"/><path d="M0 134H320V141H0Z" fill="#9fc0c9"/>
      ${shadow(38, 99, 24, 3)}<path d="M29 24H45V40Q58 46 58 58V92Q58 99 51 99H23Q16 99 16 92V58Q16 46 29 40Z" fill="#f4ecd2"/><path d="M19 60H55V91Q55 96 50 96H24Q19 96 19 91Z" fill="#e5b844"/><path d="M19 60H55V65H19Z" fill="#f2cf6b"/><path d="M46 66H55V91Q55 96 50 96H44Q47 82 46 66Z" fill="#c99a2f"/><rect x="28" y="17" width="18" height="10" rx="3" fill="#a87c52"/><path d="M24 52V84" stroke="#fffdf8" stroke-width="3" stroke-linecap="round" opacity=".8"/>
      <path d="M68 70h12M74 64v12" stroke="#5b5a52" stroke-width="3.500" stroke-linecap="round"/>
      ${shadow(110, 99, 22, 3)}<path d="M102 34H118V52L131 90Q133 99 124 99H96Q87 99 89 90L102 52Z" fill="#f1f6f6"/><path d="M98 68H122L129.500 90Q131 96.500 124 96.500H96Q89 96.500 90.500 90Z" fill="#6a98bd"/><path d="M115 68H122L129.500 90Q131 96.500 124 96.500H114Q121 88 115 68Z" fill="#4f7fa8"/><rect x="99" y="30" width="22" height="6" rx="3" fill="#dbe5e6"/>${bub(103, 82, 2.4)}${bub(112, 89, 3)}${bub(109, 75, 2)}
      ${arrow(168, 72, 90, 24, '#e09d62', 8)}
      ${shadow(214, 99, 38, 4)}<path d="M178 78Q178 69 187 69H242Q251 69 251 78V91Q251 99 243 99H186Q178 99 178 91Z" fill="#dc9aa4"/><path d="M178 77Q178 66 190 63H239Q251 66 251 77Q251 84 242 84H187Q178 84 178 77Z" fill="#f2c3c8"/><path d="M191 73Q191 69 197 69H232Q238 69 238 73T232 78H197Q191 78 191 73Z" fill="#e3aab2"/>
      ${bub(186, 56, 7)}${bub(198, 48, 5)}${bub(242, 52, 6)}${bub(232, 42, 4)}${bub(208, 55, 4)}
      ${shadow(286, 99, 18, 3)}<path d="M279 54H293V62Q302 65 302 73V92Q302 99 295 99H277Q270 99 270 92V73Q270 65 279 62Z" fill="#f6f8f5"/><path d="M272.500 77H299.500V91Q299.500 96.500 294 96.500H278Q272.500 96.500 272.500 91Z" fill="#cfc3e2"/><path d="M293 77H299.500V91Q299.500 96.500 294 96.500H289Q294 90 293 77Z" fill="#b5a5d0"/><rect x="278" y="46" width="16" height="10" rx="2.500" fill="#8d7ab0"/>
      ${T(38, 125, 'あぶら', 13, WHITE)}${T(110, 125, 'アルカリ', 13, WHITE)}${T(212, 125, 'せっけん', 13, WHITE)}${T(284, 125, 'グリセリン', 12.5, WHITE)}
      ${arrow(252, 170, 205, 20, '#e09d62', 7)}
      ${hand(96, 192, 1)}${mud([[84, 178, 5], [101, 199, 6], [113, 184, 3.500], [91, 206, 3.500], [79, 164, 3]])}
      ${arrow(168, 194, 90, 20, '#e09d62', 8)}
      ${hand(214, 198, -1)}${[[197, 183, 9], [209, 178, 10], [222, 181, 11], [234, 189, 9], [200, 197, 10], [215, 196, 12], [229, 203, 9], [207, 210, 8], [191, 192, 6], [221, 213, 7], [240, 180, 5], [212, 166, 5]].map(b => bub(...b, 0.96)).join('')}
      ${[[180, 214, 4], [248, 216, 4.500], [255, 198, 3.500], [178, 232, 3]].map(([x, y, r]) => drop(x, y, r, 0, '#8dbbd3') + `<circle cx="${x}" cy="${y + 1.5}" r="${r * 0.42}" fill="#8a6449"/>`).join('')}
      ${tag(50, 236, 'よごれ', 99, 199)}${tag(262, 236, 'あわで おとす', 230, 204)}`);
  }

  // ---------- シャボンだま ----------
  add('soap-bubble-basics', '320 236', 'シャボンだまは、うすい せっけん みずの まくで くうきを つつんだ もの', `
      <defs><linearGradient id="soap-bubble-basics-a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fc0dc"/><stop offset=".3" stop-color="#e3aab2"/><stop offset=".55" stop-color="#f2cf6b"/><stop offset=".78" stop-color="#8cc7a4"/><stop offset="1" stop-color="#b9a6e0"/></linearGradient><radialGradient id="soap-bubble-basics-b"><stop offset=".6" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity=".6"/></radialGradient></defs>
      <rect width="320" height="236" fill="#b5d9e6"/>${cloud(54, 40, 1.1)}${cloud(296, 104, 0.8)}
      <path d="M0 170Q80 146 170 164T320 158V236H0Z" fill="#93bd8c"/><path d="M0 194Q100 178 200 190T320 186V236H0Z" fill="#79a975"/>${tree(24, 178, 1.3)}${tree(300, 178, 1.5, '#558f70')}
      ${shadow(76, 224, 30, 5)}${person(76, 224, 2.3, { top: '#e5b844', bottom: '#4f6f8c', mouth: 'M-1 -27Q0 -28 1 -27Q0 -25.800 -1 -27', arm: '<path d="M-6 -21.500L-9 -13.500M6 -21.500L14 -22.500" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-9.200" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
      <path d="M111 182L117 152" stroke="#c9634e" stroke-width="4" stroke-linecap="round"/><ellipse cx="119" cy="141" rx="7" ry="11" fill="#dff0f6" opacity=".7"/><ellipse cx="119" cy="141" rx="7" ry="11" fill="none" stroke="#c9634e" stroke-width="4"/><circle cx="110" cy="172" r="4.500" fill="#f3cfae"/>
      <circle cx="205" cy="94" r="63" fill="#eaf6fa" opacity=".45"/><circle cx="205" cy="94" r="63" fill="url(#soap-bubble-basics-b)"/><circle cx="205" cy="94" r="61.500" fill="none" stroke="url(#soap-bubble-basics-a)" stroke-width="4"/><circle cx="205" cy="94" r="57" fill="none" stroke="url(#soap-bubble-basics-a)" stroke-width="6" opacity=".28"/>
      <path d="M160 76Q168 54 188 48" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="198" cy="44.500" r="3" fill="#fff" opacity=".9"/><path d="M252 112Q246 128 232 136" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>
      ${[[136, 62, 9], [288, 44, 12], [142, 122, 6], [270, 24, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#eaf6fa" opacity=".6"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="url(#soap-bubble-basics-a)" stroke-width="1.800"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.4}" r="${r * 0.2}" fill="#fff"/>`).join('')}
      ${T(205, 101, 'くうき', 17)}
      ${tag(222, 212, 'せっけん みずの うすい まく', 218, 154)}`);

  // ---------- はさみ ----------
  {
    const px = 146, py = 108;
    const half = (r, c, d) => `<g transform="translate(${px} ${py}) rotate(${r})">
        <path d="M6 0L-30 0" stroke="${d}" stroke-width="13" stroke-linecap="round"/><path d="M4 -1.500L-30 -1.500" stroke="${c}" stroke-width="9" stroke-linecap="round"/>
        <ellipse cx="-66" cy="0" rx="34" ry="21" fill="none" stroke="${d}" stroke-width="12"/><ellipse cx="-66" cy="-1.500" rx="34" ry="21" fill="none" stroke="${c}" stroke-width="8.500"/></g>`;
    const blade = (r, f) => `<g transform="translate(${px} ${py}) rotate(${r}) scale(1 ${f})"><path d="M-8 -10Q30 -11 108 3L110 5L-8 8Z" fill="#b9c4c9"/><path d="M-8 -10Q30 -11 108 3L-8 0Z" fill="#e6ecee"/><path d="M-6 7L106 4.500" stroke="#8d9ca4" stroke-width="1.500"/></g>`;
    add('scissors-basics', '320 236', 'はさみ。2まいの はを まんなかの ねじで とめて、かみを はさんで きる', `
      <rect width="320" height="236" fill="#d9b98a"/><path d="M0 52H320M0 196H320" stroke="#c9a572" stroke-width="2.500"/>
      <path d="M22 24l24 -6l7 22l-25 8z" fill="#8cc7a4"/><path d="M58 34l16 -14l10 17z" fill="#f2cf6b"/><path d="M20 190l18 -4l5 15l-18 6z" fill="#6a98bd"/>
      ${blade(-17, 1)}
      <path d="M196 36L304 28L310 184L200 192Z" fill="#6b4a35" opacity=".2" transform="translate(3 5)"/>
      <path d="M196 36L304 28L310 184L200 192Z" fill="#e58f86"/><path d="M304 28L310 184L297 185L291 29Z" fill="#d97a70"/><path d="M196 36L200 192" stroke="#f4bcb4" stroke-width="3"/>
      <g opacity=".38">${blade(-17, 1)}</g>
      <path d="M204 109L302 105" stroke="#fffdf8" stroke-width="2.600" stroke-dasharray="7 6" stroke-linecap="round"/>
      <g transform="translate(3 5)" opacity=".18"><path transform="translate(${px} ${py}) rotate(17)" d="M-8 -8L110 -5L108 -3Q30 11 -8 10Z" fill="#2a2924"/></g>
      ${half(17, '#5f9fc0', '#3f7698')}${half(-17, '#6fb0d0', '#4a86a8')}
      ${blade(17, -1)}
      <g transform="translate(${px} ${py})"><circle r="8" fill="#6f7f88"/><circle cx="-1" cy="-1" r="6.300" fill="#cfd9dc"/><path d="M-4.500 2L2.500 -4" stroke="#5d6c75" stroke-width="2" stroke-linecap="round"/></g>
      ${tag(132, 50, 'ねじ', 145, 105)}${tag(180, 52, 'は', 186, 94)}${tag(172, 168, 'は', 190, 121)}${tag(268, 162, 'かみ', 280, 128)}
      ${tag(160, 216, '2まいの はで はさんで きる', null, null, 13)}`);
  }

  // ---------- むしめがね ----------
  {
    const lady = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-7 -4L-11 -7M-8 1H-12.500M-7 6L-11 9M7 -4L11 -7M8 1H12.500M7 6L11 9" stroke="${INK}" stroke-width="1.500" stroke-linecap="round"/><path d="M-2 -12Q-4 -16 -6 -16M2 -12Q4 -16 6 -16" stroke="${INK}" stroke-width="1" fill="none" stroke-linecap="round"/><circle cy="-8.500" r="5" fill="${INK}"/><ellipse cy="1.500" rx="9" ry="10" fill="#c9503c"/><path d="M-6.500 -4A9 10 0 0 1 0 -8V11.500A9 10 0 0 1 -8 6Z" fill="#dc6f59"/><path d="M0 -8V11.500" stroke="${INK}" stroke-width="1"/><circle cx="-4.500" cy="-1" r="1.800" fill="${INK}"/><circle cx="4.500" cy="-1" r="1.800" fill="${INK}"/><circle cx="-4" cy="6" r="1.700" fill="${INK}"/><circle cx="4" cy="6" r="1.700" fill="${INK}"/><circle cy="-5.500" r="1.500" fill="${INK}"/><circle cx="-2.200" cy="-10" r="1" fill="#fffdf8"/><circle cx="2.200" cy="-10" r="1" fill="#fffdf8"/></g>`;
    add('magnifying-glass-basics', '320 240', 'むしめがねは、まるい レンズに もちてが ついた どうぐ。なかには まんなかが あつい とつレンズが 1まい だけ はいって いる', `
      <defs><clipPath id="magnifying-glass-basics-c"><circle cx="100" cy="94" r="57"/></clipPath></defs>
      <rect width="320" height="240" fill="#a9cc9c"/><path d="M0 0H60Q30 40 0 46Z" fill="#8fb984"/><path d="M0 240V196Q60 186 92 240Z" fill="#8fb984"/>
      <path d="M-14 156C6 60 110 12 212 20C214 120 140 206 34 196Q8 190 -14 156Z" fill="#5f9f6f"/><path d="M-14 156C6 60 110 12 212 20C150 60 70 110 -14 156Z" fill="#74b182"/><path d="M-14 156Q90 104 212 20M40 128Q38 90 56 62M92 98Q96 62 118 36M60 118Q90 140 120 142M112 84Q142 100 168 94" stroke="#94c89c" stroke-width="2.500" fill="none" stroke-linecap="round"/>
      ${lady(176, 46, 0.72, 40)}
      <path d="M146 152L200 206" stroke="#2a2924" stroke-width="19" stroke-linecap="round" opacity=".15"/><circle cx="105" cy="101" r="62" fill="#2a2924" opacity=".13"/>
      <g clip-path="url(#magnifying-glass-basics-c)"><rect x="40" y="34" width="120" height="120" fill="#7fbb8c"/><path d="M40 34H160L40 150Z" fill="#91c89b"/><path d="M30 160L170 26" stroke="#b1dab5" stroke-width="6"/><path d="M96 98Q110 124 140 132M74 118Q62 90 66 60" stroke="#b1dab5" stroke-width="4" fill="none"/>${lady(100, 98, 2.7, 20)}<circle cx="100" cy="94" r="57" fill="#e6f4f7" opacity=".16"/></g>
      <path d="M58 76Q66 54 86 47" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/>
      <circle cx="100" cy="94" r="59.500" fill="none" stroke="#5d6c75" stroke-width="8"/><path d="M42 84A59.500 59.500 0 0 1 90 35" stroke="#93a7b1" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M143 137L152 146" stroke="#93a7b1" stroke-width="12"/><path d="M154 148L196 190" stroke="#8a5a3c" stroke-width="18" stroke-linecap="round"/><path d="M154 145L194 185" stroke="#b0774f" stroke-width="8" stroke-linecap="round"/>
      <rect x="222" y="16" width="86" height="172" rx="16" fill="#fbf4e4"/><g transform="translate(-3 28)"><path d="M268 34Q297 87 268 140Q239 87 268 34Z" fill="#a9d0de"/><path d="M268 34Q239 87 268 140Q257 87 268 34Z" fill="#dff0f5"/><path d="M268 34Q297 87 268 140Q283 87 268 34Z" fill="#7fb2c6"/></g>
      <path d="M162 92Q190 98 212 90" stroke="#e09d62" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M220 87L208 81L211 98Z" fill="#e09d62" stroke="#e09d62" stroke-width="2" stroke-linejoin="round"/>
      ${T(265, 36, 'よこから', 12.5)}${T(265, 53, 'みると', 12.5)}
      ${tag(250, 212, 'とつレンズ 1まい', 265, 148)}${tag(44, 176, 'レンズ', 70, 128)}${tag(134, 200, 'もちて', 172, 168)}${tag(50, 17, 'むしめがね', null, null, 13)}`);
  }

  // ---------- せいでんき ----------
  {
    const bit = (x, y, r, s = 1, c = WHITE) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M-7 -5L6 -6L8 4L-1 7L-6 5Z" fill="${c}"/><path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M-1 7L8 4L6 -1Z" fill="#cfc7b5"/>`;
    const hs = []; for (let i = 0; i < 13; i++) { const x = 58 + i * 4.1, k = (i - 6) * 1.7; hs.push(`M${x.toFixed(1)} ${(126 - Math.sqrt(1 - ((i - 6) / 7.5) ** 2) * 14).toFixed(1)}q${(k * 0.3 - 1.5).toFixed(1)} -12 ${k.toFixed(1)} ${(-(126 - Math.sqrt(1 - ((i - 6) / 7.5) ** 2) * 14 - 81 - i * -0.5)).toFixed(1)}`); }
    add('static-electricity-basics', '320 240', 'したじきで あたまを こすって もちあげると、かみのけが したじきに ついて くる。こすった したじきを かみくずに ちかづけると、かみくずが とびつく', `
      <rect width="160" height="240" fill="#dcebee"/><rect x="160" width="160" height="240" fill="#f3e0c8"/>
      <rect y="206" width="160" height="34" fill="#d8bd97"/><rect y="202" width="160" height="5" fill="${WHITE}"/><rect x="160" y="174" width="160" height="66" fill="#c9a27c"/><rect x="160" y="174" width="160" height="5" fill="#e0bf98"/>
      <rect x="157" width="6" height="240" fill="${WHITE}"/>
      ${shadow(82, 217, 30, 4)}
      ${person(82, 217, 2.55, { top: '#e09d62', bottom: '#4f6f8c', hair: '#4a3b30', arm: '<path d="M-6 -21.500L-8.600 -13.500" stroke="#e09d62" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><path d="M6 -21.500L14.500 -27L17 -44" stroke="#e09d62" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M17 -44L17.400 -48" stroke="#f3cfae" stroke-width="3" stroke-linecap="round"/>' })}
      <path d="${hs.join('')}" stroke="#4a3b30" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M30 80L124 72L138 82L42 92Z" fill="#6fb0b8"/><path d="M30 80L124 72L138 82L42 92Z" fill="#8cc9cf"/><path d="M42 92L138 82V86L42 96Z" fill="#4f8f98"/><path d="M52 83L110 78" stroke="#c9e8ea" stroke-width="3" stroke-linecap="round"/><path d="M125 91Q121 84 124 79" stroke="#f3cfae" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M322 62L292 84" stroke="#6a98bd" stroke-width="22"/><path d="M322 56L290 79" stroke="#87aecb" stroke-width="8"/><path d="M296 82L280 93" stroke="#f3cfae" stroke-width="14" stroke-linecap="round"/>
      <path d="M176 96L262 84L292 98L200 112Z" fill="#8cc9cf"/><path d="M200 112L292 98V102L200 116Z" fill="#4f8f98"/><path d="M196 98L250 90" stroke="#c9e8ea" stroke-width="3" stroke-linecap="round"/><path d="M281 91L268 94" stroke="#f3cfae" stroke-width="7" stroke-linecap="round"/><path d="M281 95L272 99" stroke="#e8b993" stroke-width="5" stroke-linecap="round"/>
      ${bit(214, 121, 12)}${bit(238, 117, -14)}${bit(262, 113, 6, 0.9)}
      ${bit(224, 143, 30, 0.9)}${bit(252, 139, -24)}
      ${[[208, 156, 132], [238, 162, 134], [268, 156, 130]].map(([x, a, b]) => arrow(x, b, 0, a - b, '#e09d62', 5)).join('')}
      ${shadow(238, 187, 52, 5)}${bit(200, 183, 10)}${bit(222, 188, -20)}${bit(245, 182, 24)}${bit(268, 187, 0)}${bit(284, 181, 40, 0.8)}
      ${tag(80, 40, 'かみのけが つく')}${tag(240, 40, 'かみくずが とびつく')}${tag(238, 224, 'どちらも せいでんき', null, null, 13)}`);
  }

  // ---------- かぎ ----------
  add('key-lock', '320 248', 'かぎをまわすと、かぎあなのなかのつつがまわり、うしろのカムがかんぬき（デッドボルト）をおして、ドアのよこからわくのあなへだす', `
      <rect width="320" height="248" fill="#e6d8c0"/><path d="M276 40H320M276 88H320M276 136H320M276 184H320M298 0V40M310 40V88M298 88V136M310 136V184M298 184V220" stroke="#d3c2a4" stroke-width="2"/>
      <rect width="224" height="222" fill="#4f7f78"/><path d="M12 0H108V40H12ZM12 152H108V222H12Z" fill="#5c9088"/><path d="M12 40H108M12 222H108" stroke="#3f6862" stroke-width="3"/><path d="M12 152H108" stroke="#7fb0a7" stroke-width="2"/>
      <rect x="228" width="48" height="222" fill="#a87c52"/><rect x="228" width="8" height="222" fill="#c49a6c"/><rect x="268" width="8" height="222" fill="#8a6240"/><rect x="224" width="4" height="222" fill="#2f3f3d"/>
      <rect x="118" y="44" width="106" height="152" rx="8" fill="#a9c9c4"/><rect x="118" y="44" width="106" height="152" rx="8" fill="none" stroke="#e8f3f0" stroke-width="2" stroke-dasharray="5 4"/>
      <rect x="134" y="54" width="82" height="134" rx="5" fill="#c4d6d3"/><rect x="217" y="46" width="7" height="146" fill="#8d9ca4"/>
      <path d="M228 58H250V82H228Z" fill="#4a3426"/><path d="M228 93H273V125H228Z" fill="#4a3426"/><path d="M228 50H233V58H228ZM228 82H233V94H228ZM228 124H233V136H228Z" fill="#c4ccd0"/>
      <path d="M196 62H234L243 70L234 78H196Z" fill="#dbe2e4"/><path d="M196 72H241L234 78H196Z" fill="#a3b0b6"/>
      <path d="M166 98H256Q260 98 260 102V116Q260 120 256 120H188V110H174V120H166Q162 120 162 116V102Q162 98 166 98Z" fill="#c9634e"/><path d="M166 98H256Q260 98 260 102V104H162V102Q162 98 166 98Z" fill="#e08a76"/>
      <path d="M145 134L156 141L186 117Q188 109 180 109Z" fill="#e5b844"/><path d="M156 141L186 117Q187 113 185 111L152 138Z" fill="#c4972c"/>
      <circle cx="150" cy="138" r="22" fill="#8d9ca4"/><circle cx="149" cy="137" r="20" fill="#dbe2e4"/><circle cx="150" cy="138" r="14" fill="#e8c66a"/><path d="M140 146A14 14 0 0 0 163 143Q158 151 150 151T140 146Z" fill="#c4972c"/><path d="M143 131L157 145" stroke="#4a3426" stroke-width="4.500" stroke-linecap="round"/>
      <path d="M152 144L124 170" stroke="#2a2924" stroke-width="8" opacity=".18" stroke-linecap="round"/><path d="M149 138L122 163" stroke="#b9975a" stroke-width="8"/><path d="M147 136L120 161" stroke="#f0d68a" stroke-width="3"/><g transform="translate(108 175) rotate(47)"><path d="M-14 -12Q0 -21 14 -12Q20 0 14 14Q0 22 -14 14Q-20 0 -14 -12ZM-5 9A5 5 0 1 0 5 9A5 5 0 1 0 -5 9Z" fill="#d9b04c" fill-rule="evenodd"/><path d="M-14 -12Q0 -21 14 -12Q0 -16 -13 -8Z" fill="#f0d68a"/></g>
      <path d="M121 143A30 30 0 0 1 143 109" stroke="#e8743c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M154 107L142 101L144 116Z" fill="#e8743c" stroke="#e8743c" stroke-width="2" stroke-linejoin="round"/>
      ${arrow(257, 109, 90, 24, WHITE, 6)}
      <circle cx="164" cy="70" r="13" fill="#8d9ca4"/><circle cx="163" cy="69" r="11" fill="#dbe2e4"/><rect x="82" y="63" width="88" height="15" rx="7.500" fill="#93a1a7"/><rect x="82" y="62" width="88" height="11" rx="5.500" fill="#e6ecee"/>
      <rect y="222" width="320" height="26" fill="#b9b3a4"/>
      ${T(56, 100, 'かぎを まわすと', 13, WHITE)}${T(56, 119, 'かんぬきが でる', 13, WHITE)}
      ${tag(162, 206, 'まわる つつ', 153, 147)}${tag(200, 160, 'カム', 173, 121)}${tag(276, 154, 'かんぬき', 244, 116)}${tag(275, 34, 'わくの あな', 267, 104)}
      ${T(160, 239, 'ドアを そとから みた え（なかは すけて います）', 11.8)}`);
})();
