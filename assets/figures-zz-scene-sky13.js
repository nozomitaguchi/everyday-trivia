// 場面の図：うみの なまえ（sword-）と、うみの いろ（sblue-）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
  const NAVY = '#2f5f8e', SEA = '#5b9cc4', DEEP = '#2f6a98', LAKE = '#9dcbdc';
  const LAND = '#c9c79a', LAND2 = '#a9b67f', SAND = '#dfc793';
  const lb = s => `<g class="lb">${s}</g>`;
  const W = (x, y, s, size = 13, a = 'middle') => lb(T(x, y, s, size, '#fff', a, 700));
  const len = s => [...s].reduce((n, c) => n + (c === ' ' ? 0.35 : 1), 0);
  // 2行の名札
  const card = (cx, cy, a, b, tx, ty) => {
    const w = Math.max(len(a) * 12, len(b) * 14) + 16;
    return lb(`${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${INK}" stroke-width="1.3"/><circle cx="${tx}" cy="${ty}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`}<rect x="${(cx - w / 2).toFixed(1)}" y="${cy - 19}" width="${w.toFixed(1)}" height="38" rx="10" fill="${WHITE}"/>${T(cx, cy - 4, a, 12)}${T(cx, cy + 13, b, 14, NAVY, 'middle', 700)}`);
  };
  // 大きな字の札
  const glyph = (x, y, w, h, s, size, sub = '') => `<rect x="${x + 2}" y="${y + 3}" width="${w}" height="${h}" rx="9" fill="#24384a" opacity=".18"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${WHITE}"/>${lb(T(x + w / 2, y + (sub ? h / 2 + size * .2 - 3 : h / 2 + size * .36), s, size, NAVY, 'middle', 700) + (sub ? T(x + w / 2, y + h - 9, sub, 12) : ''))}`;
  // 波の ふちが ある 水
  const water = (y, h, c, a = 3, x0 = 0, x1 = 320) => { let d = `M${x0} ${y}`; for (let x = x0; x < x1; x += 20) d += `q5 ${-a} 10 0t10 0`; return `<path d="${d}V${h}H${x0}Z" fill="${c}"/>`; };
  const glint = (list, c = '#fff', o = .45) => `<path d="${list.map(([x, y, l]) => `M${x} ${y}h${l}`).join('')}" stroke="${c}" stroke-width="2" stroke-linecap="round" opacity="${o}"/>`;
  const grad = (id, ...c) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${c.map(([o, k]) => `<stop offset="${o}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const fish = (x, y, s, c, d, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><path d="M9 0L19 -7Q16 0 19 7Z" fill="${d}"/><path d="M-16 0Q-3 -11 11 0Q-3 11 -16 0Z" fill="${c}"/><path d="M-15 1.500Q-2 5 11 0Q-3 11 -15 1.500Z" fill="${d}"/><circle cx="-9" cy="-1.500" r="1.500" fill="${INK}"/></g>`;
  const mount = (x, y, w, h, c, d) => `<path d="M${x - w} ${y}L${x} ${y - h}L${x + w} ${y}Z" fill="${c}"/><path d="M${x} ${y - h}L${x + w} ${y}H${x + w * .15}Q${x + w * .3} ${y - h * .5} ${x} ${y - h}Z" fill="${d}"/>`;
  const boat = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-1 -40h2.500V0H-1Z" fill="#7d5a42"/><path d="M4 -38Q24 -20 24 -6H4Z" fill="${WHITE}"/><path d="M-4 -32Q-18 -18 -19 -6H-4Z" fill="#d98472"/><path d="M-28 -3H30Q26 9 18 9H-18Q-26 9 -28 -3Z" fill="#a8694a"/><path d="M-26 3H28Q24 9 18 9H-18Q-24 9 -26 3Z" fill="#8a5239"/></g>`;
  const diver = (x, y, s = 1, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><path d="M-34 6L-50 -2Q-52 8 -47 13ZM-33 11L-47 16Q-44 24 -38 24Z" fill="#e5b844"/><path d="M-36 8L-12 2" stroke="#33475a" stroke-width="7" stroke-linecap="round"/><path d="M-34 13L-10 6" stroke="#41586e" stroke-width="7" stroke-linecap="round"/><rect x="-14" y="-13" width="23" height="9" rx="4.500" fill="#c9634e"/><path d="M-14 -3Q0 -10 12 -5L12 7Q0 13 -14 9Z" fill="#41586e"/><path d="M6 4L20 14" stroke="#33475a" stroke-width="5" stroke-linecap="round"/><circle cx="21.500" cy="15" r="3" fill="#f3cfae"/><circle cx="21" cy="-3" r="10" fill="#f3cfae"/><path d="M11 -3Q10 -14 22 -14Q28 -13 30 -9Q20 -10 18 3Q12 2 11 -3Z" fill="#33475a"/><rect x="20" y="-9" width="12" height="9" rx="3.500" fill="#dcf0f6" stroke="#c9634e" stroke-width="1.600"/><circle cx="27" cy="-4.500" r="1.300" fill="${INK}"/><path d="M27 4h5" stroke="${INK}" stroke-width="2.500" stroke-linecap="round"/></g>`;
  const bubbles = (x, y) => `<g fill="#fff" opacity=".6"><circle cx="${x}" cy="${y}" r="2.500"/><circle cx="${x + 4}" cy="${y - 8}" r="1.800"/><circle cx="${x - 2}" cy="${y - 14}" r="2.200"/></g>`;

  // ---------- 地図 ----------
  const G = {
    eu: [[-9, 43], [-9, 37], [-5, 36], [3, 43], [9, 44], [15, 38], [18, 40], [13, 45], [20, 40], [24, 37], [28, 41], [36, 37], [35, 32], [43, 12], [52, 16], [59, 23], [50, 30], [57, 26], [67, 25], [73, 20], [77, 8], [81, 15], [89, 22], [94, 17], [98, 8], [103, 1], [101, 12], [106, 9], [109, 13], [107, 20], [117, 23], [122, 30], [119, 36], [122, 40], [125, 39], [126, 34.5], [129.3, 35.5], [129, 37.5], [127.5, 40], [131, 43], [135.5, 44], [140.5, 48.5], [140, 54], [155, 59], [156, 51], [163, 58], [179, 64], [180, 69], [140, 73], [105, 77], [70, 73], [45, 68], [30, 71], [12, 64], [6, 59], [11, 58], [18, 57], [22, 61], [20, 55], [9, 54], [0, 49], [-4, 48.5], [0, 44]],
    af: [[-6, 35], [10, 37], [11, 33], [20, 31], [32, 31], [37, 20], [43, 12], [51, 12], [40, -3], [40, -15], [35, -20], [33, -27], [27, -34], [18, -34], [12, -17], [9, 0], [8, 4], [-8, 4.5], [-13, 8], [-17, 15], [-17, 21], [-10, 30]],
    na: [[192, 66], [202, 57], [210, 60], [225, 58], [236, 48], [236, 40], [243, 33], [250, 23], [247, 31], [255, 20], [265, 16], [277, 8.5], [282, 8], [277, 15], [272, 16], [273, 21], [269, 19], [263, 22], [263, 28], [270, 30], [276, 30], [279, 25], [279, 31], [285, 36], [290, 42], [300, 46], [295, 50], [304, 52], [296, 60], [282, 62], [283, 55], [278, 52], [267, 58], [275, 68], [250, 68], [220, 70], [204, 71]],
    sa: [[282, 8], [288, 12], [300, 9], [310, 0], [325, -6], [321, -15], [312, -27], [303, -36], [295, -42], [291, -52], [286, -52], [287, -38], [290, -18], [279, -5], [280, 2]],
    gl: [[315, 60], [338, 70], [340, 77], [300, 77], [305, 70]],
    au: [[114, -22], [122, -18], [130, -12], [136, -12], [141, -17], [142, -11], [147, -19], [153, -27], [150, -37], [141, -38], [131, -31], [116, -35]],
    ho: [[131, 34.2], [133, 35.5], [136, 35.7], [137, 37.3], [138.7, 37.4], [140, 39.5], [140.3, 41.2], [141.5, 41.3], [142, 39.5], [140.9, 38], [140.8, 35.7], [138.8, 34.7], [137, 34.6], [135.8, 33.5], [135, 34.5], [132, 33.9]],
    ky: [[130, 33.6], [131.7, 33.2], [131.2, 31.4], [130.3, 31.3], [129.8, 32.8]], sh: [[132.5, 33.8], [134.6, 34.2], [133.8, 33.4], [132.8, 32.9]],
    hk: [[140, 41.7], [140.5, 43.2], [141.7, 45.4], [145, 43.6], [143.2, 42]], sk: [[142, 46], [143.5, 49], [142.7, 54], [142, 51]],
    su: [[95, 5], [105, -4], [102, -4]], bo: [[109, 1], [117, 6], [116, -3], [110, -2]], ng: [[132, -1], [145, -4], [150, -10], [140, -8]], nz: [[173, -35], [178, -38], [170, -46], [167, -46]], md: [[44, -16], [50, -15], [47, -25], [44, -23]], uk: [[-5, 50], [1, 52], [-3, 58], [-6, 56]], ph: [[121, 18], [125, 12], [126, 7], [122, 11]],
  };
  const world = (p, keys, c, sw = 1.6) => `<path d="${keys.map(k => 'M' + G[k].map(q => p(q).map(v => +v.toFixed(1)).join(' ')).join('L') + 'Z').join('')}" fill="${c}" stroke="${c}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  const ISL = ['ho', 'ky', 'sh', 'hk'];

  // きょうと〜はまなこの あたり。経度1度=100、緯度1度=122
  const MID = `<path d="M-6 5L22 10L32 30L45 34L60 32L72 36L92 30L107 20L97 -6H326V152L300 148L262 143L240 145L202 155L225 132L212 126L203 128L197 141L190 140L187 95L165 107L153 138L158 152L175 161L191 178L186 200V236H-6V198L12 190L30 178L43 148L20 143L-6 152Z"/>`;
  const BIWA = 'M110 40C119 38 126 46 124 56C122 66 112 74 106 84C100 90 97 98 93 108C88 106 89 98 92 90C95 80 97 72 99 60C101 50 104 43 110 40Z';
  const HAMA = 'M252 125C254 119 260 122 264 120C270 122 268 130 267 135C265 140 263 142 260 143C256 140 250 134 252 125Z';

  // ---------- うみの なまえ ----------
  add('sword-lake', '320 200', '「うみ」には おおきな ぬまや みずうみと いう いみも あり、とくに びわこを さす ことが おおい', `
    <defs>${grad('sword-lake-a', [0, '#a8d3e6'], [1, '#e6f1ee'])}${grad('sword-lake-b', [0, '#b9dbe4'], [1, '#74b2cb'])}</defs>
    <rect width="320" height="80" fill="url(#sword-lake-a)"/>${cloud(60, 26, .8)}${cloud(250, 20, .6)}
    <path d="M0 78V54Q30 34 62 48Q90 26 124 44Q160 30 196 50Q232 32 262 46Q294 36 320 52V78Z" fill="#8fb0a8"/>
    <path d="M0 80V64Q46 52 90 64Q140 54 190 66Q250 54 320 66V80Z" fill="#6f9d80"/>
    <rect y="78" width="320" height="122" fill="url(#sword-lake-b)"/><path d="M0 78H320V84Q160 90 0 84Z" fill="#8ab5a8" opacity=".5"/>
    ${glint([[20, 100, 26], [118, 96, 18], [250, 104, 30], [150, 118, 24], [204, 142, 26], [120, 152, 18], [286, 134, 18]])}
    ${boat(236, 122, .8)}<path d="M212 133h50" stroke="#fff" stroke-width="2" opacity=".5" stroke-linecap="round"/>
    <path d="M0 146Q50 142 84 160Q120 178 190 178Q260 180 320 172V200H0Z" fill="${SAND}"/><path d="M0 158Q46 154 80 170Q130 188 200 187Q260 188 320 182V200H0Z" fill="#a9b67f"/>
    <path d="M288 184q-3 -18 -8 -26M293 184q0 -20 2 -32M298 184q2 -16 9 -24M303 184q4 -10 11 -14" stroke="#5f8f5f" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M295 150v-9" stroke="#8a6449" stroke-width="4" stroke-linecap="round"/>
    ${person(44, 184, 1.15, { top: '#e5b844', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L15 -26" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="16.500" cy="-26.500" r="1.800" fill="#f3cfae"/>' })}
    ${tag(148, 106, 'びわこ ＝ うみ', 148, 134, 15)}${tag(212, 168, 'しょっぱく ない', null, null, 13)}`);

  const omi = MID.replace('/>', ` fill="${LAND}" stroke="#ead9a8" stroke-width="3" stroke-linejoin="round"/>`);
  add('sword-omi', '320 230', 'みやこに ちかい あわうみ（びわこ）が「おうみ」、みやこから とおい あわうみ（はまなこ）が「とおとうみ」。むかしの くにの なまえに なった', `
    ${bg(230, '#7db3cf')}${omi}
    <g fill="${LAND2}">${[[30, 62], [52, 70], [160, 78], [205, 60], [226, 84], [246, 58], [286, 92], [300, 62], [110, 160], [96, 184], [140, 178]].map(([x, y]) => `<path d="M${x - 11} ${y}L${x} ${y - 14}L${x + 11} ${y}Z"/>`).join('')}</g><g fill="#8fa06c">${[[30, 62], [160, 78], [205, 60], [226, 84], [246, 58], [286, 92], [300, 62], [110, 160], [140, 178]].map(([x, y]) => `<path d="M${x} ${y - 14}L${x + 11} ${y}H${x + 3}Z"/>`).join('')}</g>
    ${glint([[214, 178, 20], [262, 170, 26], [226, 214, 24], [286, 206, 18]])}
    <path d="M82 104Q88 96 92 84" stroke="#b8503c" stroke-width="2.200" stroke-dasharray="4 3.500" fill="none"/><path d="M84 108Q160 126 250 130" stroke="#b8503c" stroke-width="2.200" stroke-dasharray="4 3.500" fill="none"/>
    <path d="${BIWA}" fill="#4f93bd" stroke="#d8edf3" stroke-width="1.500"/><path d="${HAMA}" fill="#4f93bd" stroke="#d8edf3" stroke-width="1.500"/>
    <g transform="translate(74 108)"><path d="M-14 -10Q0 -14 14 -10L18 -5Q0 -9 -18 -5Z" fill="#6b5a4c"/><path d="M-11 -7H11V2H-11Z" fill="#c9634e"/><path d="M-6 -6h4v8h-4zM2 -6h4v8h-4z" fill="#fbeedb"/><path d="M-13 2H13V5H-13Z" fill="#8a7a69"/></g>
    ${tag(46, 132, 'みやこ', null, null, 13)}
    ${card(190, 28, 'ちかい あわうみ', 'おうみ', 112, 52)}${card(248, 186, 'とおい あわうみ', 'とおとうみ', 260, 131)}`);

  add('sword-awaumi', '320 210', 'しょっぱい ほんとうの うみに たいして、しょっぱく ない みずうみを「あわい うみ（あわうみ）」と いいわけて いた', `
    <defs>${grad('sword-awaumi-a', [0, '#b9dfe6'], [1, '#86bccb'])}${grad('sword-awaumi-b', [0, '#5b9cc4'], [1, '#2f6a98'])}</defs>
    ${bg(210, '#d6eaf0')}${cloud(232, 22, .7)}${mount(42, 82, 52, 44, '#93b59a', '#7a9f85')}${mount(104, 82, 44, 34, '#a5c3a4', '#8aad8e')}
    <rect y="76" width="170" height="110" fill="url(#sword-awaumi-a)"/>${glint([[16, 84, 24], [66, 90, 18], [100, 82, 16]])}
    ${water(76, 186, 'url(#sword-awaumi-b)', 5, 160, 320)}<path d="M160 76q5 -5 10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0" stroke="#fff" stroke-width="2.500" fill="none" opacity=".8"/>
    <path d="M112 210C128 170 126 66 160 64C194 66 192 170 208 210Z" fill="#c9a977"/><path d="M160 64C194 66 192 170 208 210H168C176 170 176 90 160 64Z" fill="#b3915f"/><path d="M137 78Q142 62 160 61T183 78Q160 70 137 78Z" fill="#8fae76"/>
    <path d="M0 176Q60 168 124 182V210H0Z" fill="#a98f68"/><path d="M196 182Q260 166 320 178V210H196Z" fill="${SAND}"/>
    <path d="M18 180q-4 -14 2 -26M26 180q4 -12 0 -22" stroke="#5f8f6f" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M300 176q-6 -10 0 -18t0 -16M308 178q6 -10 1 -20" stroke="#a5616b" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${person(160, 66, .95, { top: '#c9634e', long: true })}
    ${fish(84, 150, .9, '#d9a066', '#b87c45')}${fish(262, 156, .9, '#a9c6d8', '#7fa3bb', -1)}
    <g fill="#fff">${[[206, 94, 12], [232, 86, 40], [292, 92, 20], [226, 150, 60], [304, 132, 30], [214, 128, 8], [290, 164, 50], [240, 168, 25]].map(([x, y, r]) => `<rect x="-3.500" y="-3.500" width="7" height="7" rx="1" transform="translate(${x} ${y}) rotate(${r})"/>`).join('')}</g>
    ${tag(62, 114, 'あわうみ', null, null, 17)}${tag(258, 114, 'うみ', null, null, 17)}${tag(62, 196, 'しょっぱく ない', null, null, 13)}${tag(258, 196, 'しょっぱい', null, null, 13)}`);

  add('sword-wata', '320 200', 'うみには「わた（のちに わだ）」と いう ふるい よびなも あり、720ねんの にほんしょきに「海（わた）」の れいが ある', `
    ${bg(200, '#b98d62')}<path d="M0 46H320M0 98H320M0 150H320" stroke="#a37a52" stroke-width="2"/><path d="M90 0V46M230 46V98M60 98V150M260 150V200" stroke="#a37a52" stroke-width="2"/>
    <path d="M34 42H290V146H34Z" fill="#5c3f2a" opacity=".22"/>
    <path d="M36 34H284V138H36Z" fill="#f1e0b4"/><path d="M36 34H284V41H36ZM36 131H284V138H36Z" fill="#8fae9c"/>
    <path d="M70 48V124M96 48V124M208 48V124M234 48V124M258 48V124" stroke="#d8c08c" stroke-width="1.500"/>
    <g stroke="#a08a66" stroke-width="3.500" stroke-linecap="round" opacity=".55">${[59, 83, 221, 246].map(x => `<path d="M${x} 54v7M${x} 69v5M${x} 82v8M${x} 98v6M${x} 112v6"/>`).join('')}</g>
    ${lb(T(130, 100, '海', 44, '#2f3336', 'middle', 700) + T(180, 92, '（わた）', 15, '#2f3336'))}
    ${[28, 276].map(x => `<rect x="${x}" y="24" width="18" height="124" rx="4" fill="#d8bd86"/><rect x="${x + 11}" y="28" width="7" height="116" fill="#bf9f66"/><rect x="${x + 4}" y="17" width="10" height="10" rx="3" fill="#8e4a38"/><rect x="${x + 4}" y="145" width="10" height="10" rx="3" fill="#8e4a38"/>`).join('')}
    <g transform="translate(288 178)"><rect x="-24" y="-14" width="48" height="28" rx="5" fill="#4a4f52"/><rect x="-19" y="-10" width="38" height="20" rx="4" fill="#5f666a"/><ellipse cx="6" cy="0" rx="10" ry="7" fill="#26292b"/></g>
    <path d="M20 182L74 166" stroke="#d8bd86" stroke-width="6" stroke-linecap="round"/><path d="M74 170L90 160Q84 172 76 171Z" fill="#2f3336"/>
    ${tag(174, 178, '720ねん にほんしょき', null, null, 13)}`);

  add('sword-watatsumi', '320 240', '「わたつみ」の「つ」は「の」と いう いみ。わた（うみ）の かみ、つまり うみを おさめる かみの こと。そこから うみ そのものの いみにも なった', `
    <defs>${grad('sword-watatsumi-a', [0, '#4f93bd'], [1, '#264f7c'])}</defs>
    ${bg(240, '#cfe6ee')}${water(64, 240, '#8fc2d8', 4)}${water(74, 240, 'url(#sword-watatsumi-a)', 4)}
    <path d="M60 78L20 240H120L110 78ZM210 78L226 240H290L250 78Z" fill="#fff" opacity=".08"/>
    <path d="M0 214Q80 200 160 212T320 208V240H0Z" fill="#7f9fb0"/><path d="M0 226Q90 214 180 224T320 220V240H0Z" fill="#698a9c"/>
    <g><path d="M226 172Q262 158 302 172L310 180Q264 170 218 180Z" fill="#c9634e"/><path d="M230 178H298V212H230Z" fill="#e9d6b0"/><path d="M234 178v34M250 178v34M278 178v34M294 178v34" stroke="#c9634e" stroke-width="4"/><path d="M256 190h16v22h-16z" fill="#6b5a4c"/><path d="M224 212H304V217H224Z" fill="#8a7a69"/></g>
    <path d="M22 220q-8 -14 0 -24t-2 -22M34 220q8 -12 2 -24" stroke="#5f9f8f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M196 218v-16M196 208l-8 -8M196 206l7 -9" stroke="#d98472" stroke-width="4" stroke-linecap="round"/>
    ${shadow(150, 218, 32)}
    <g transform="translate(150 216)"><path d="M-17 -56H17L30 0Q0 8 -30 0Z" fill="#f4f1e4"/><path d="M4 -56H17L30 0Q16 5 8 5Z" fill="#d9dccd"/><path d="M-15 -30H15L16 -23H-16Z" fill="#4f7fa8"/><path d="M-14 -54L-34 -26L-24 -18L-10 -34Z" fill="#fffdf8"/><path d="M14 -54L38 -36L32 -22L10 -36Z" fill="#e6e6d8"/><path d="M40 -76V4" stroke="#b98d3e" stroke-width="4" stroke-linecap="round"/><path d="M40 -98Q48 -84 40 -72Q32 -84 40 -98Z" fill="#dfe9ea"/><path d="M40 -98Q48 -84 40 -72Z" fill="#b4c6cc"/><path d="M34 -71H46" stroke="#e5b844" stroke-width="4" stroke-linecap="round"/><circle cx="38" cy="-29" r="5" fill="#f3cfae"/><circle cx="-29" cy="-20" r="5" fill="#f3cfae"/>
      <circle cy="-72" r="17" fill="#f3cfae"/><path d="M-17 -70Q-16 -52 0 -40Q16 -52 17 -70Q10 -62 0 -63Q-10 -62 -17 -70Z" fill="#eef0ec"/><path d="M-18 -72Q-20 -92 0 -92T18 -72Q12 -82 0 -82T-18 -72Z" fill="#dfe4e2"/><path d="M-14 -86L-10 -98L-4 -90L0 -102L4 -90L10 -98L14 -86Z" fill="#e5b844"/><circle cx="-6" cy="-73" r="1.800" fill="${INK}"/><circle cx="6" cy="-73" r="1.800" fill="${INK}"/><path d="M-4 -58Q0 -55 4 -58" stroke="#b8806a" stroke-width="1.600" fill="none" stroke-linecap="round"/></g>
    ${fish(56, 150, .8, '#e0a066', '#c47f45', -1)}${fish(262, 134, .8, '#f0cf86', '#d5a84e')}
    ${glyph(30, 10, 84, 54, 'わた', 22, 'うみ')}${glyph(132, 10, 56, 54, 'つ', 22, 'の')}${glyph(206, 10, 84, 54, 'み', 22, 'かみ')}
    ${tag(72, 186, 'うみの かみ', 128, 190, 13)}`);

  add('sword-kanji', '320 200', '「海」は、みずを あらわす さんずいと、おとを あらわす「毎（まい）」を くみあわせた じ', `
    ${room(200, 172, '#efe3cc', '#c9a27c')}
    <rect x="12" y="12" width="296" height="128" rx="5" fill="#a67c52"/><rect x="18" y="18" width="284" height="116" rx="2" fill="#4f7a68"/><path d="M18 18H302V28Q160 40 18 100Z" fill="#fff" opacity=".07"/><rect x="24" y="138" width="272" height="7" rx="2" fill="#8a6449"/><rect x="60" y="134" width="20" height="4" rx="1" fill="#fff"/><rect x="230" y="133" width="24" height="6" rx="1" fill="#c9634e"/>
    ${glyph(30, 32, 72, 88, '氵', 42, 'みず')}${glyph(125, 32, 84, 88, '毎', 42, 'おと「まい」')}
    <rect x="230" y="30" width="66" height="92" rx="9" fill="#e5b844"/>${glyph(234, 34, 58, 84, '海', 44)}
    ${lb(T(113.5, 84, '＋', 20, '#fff', 'middle', 700) + T(219.5, 84, '＝', 20, '#fff', 'middle', 700))}
    <path d="M89 38C93 43 95 46 95 49A6 6 0 0 1 83 49C83 46 85 43 89 38Z" fill="#6a98bd"/>
    ${shadow(74, 192, 16)}${shadow(248, 192, 16)}${person(74, 192, 1.15, { top: '#6a98bd' })}${person(248, 192, 1.15, { top: '#e5b844', long: true, arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L13 -29" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="14" cy="-30.500" r="1.800" fill="#f3cfae"/>' })}`);

  {
    const rv = ['M20 64Q40 90 74 100T122 150', 'M92 58Q96 86 118 104T144 150', 'M160 62Q150 90 164 112T162 150', 'M232 58Q222 84 204 104T180 150', 'M300 66Q288 92 250 104T202 150'];
    add('sword-setsumon', '320 230', 'ちゅうごくの ふるい じてん せつもんかいじは「海」を「てんの いけで、たくさんの かわを うけいれる もの」と せつめいした', `
    <defs>${grad('sword-setsumon-a', [0, '#e9d9ae'], [1, '#f5ecd2'])}${grad('sword-setsumon-b', [0, '#5b9cc4'], [1, '#2f6a98'])}</defs>
    ${bg(230, 'url(#sword-setsumon-a)')}<path d="M0 62Q160 44 320 62V230H0Z" fill="#b9c58c"/><path d="M0 120Q160 100 320 120V230H0Z" fill="#a9b87c"/>
    ${[[20, 40, 48, '#93a58c', '#7a8f77'], [92, 44, 50, '#a3b39a', '#889c82'], [160, 36, 44, '#93a58c', '#7a8f77'], [232, 46, 52, '#a3b39a', '#889c82'], [300, 38, 46, '#93a58c', '#7a8f77']].map(([x, w, h, c, d]) => mount(x, 70, w, h, c, d)).join('')}
    <path d="M0 200Q20 150 160 144T320 200V230H0Z" fill="${SAND}"/><g fill="none" stroke-linecap="round"><path d="${rv.join('')}" stroke="#d6e0b0" stroke-width="13"/><path d="${rv.join('')}" stroke="#5b9cc4" stroke-width="8"/><path d="${rv.join('')}" stroke="#a9d3e4" stroke-width="2" stroke-dasharray="10 12"/></g><path d="M0 212Q30 154 160 149T320 212V230H0Z" fill="url(#sword-setsumon-b)"/>${glint([[80, 180, 24], [214, 184, 26], [150, 168, 20], [40, 214, 24], [260, 212, 28]])}
    ${tree(50, 134, .8)}${tree(278, 138, .8)}${tree(30, 148, .7, '#7faf7a')}
    ${cloud(56, 20, .8)}${cloud(196, 14, .7)}${cloud(278, 24, .7)}
    ${tag(160, 186, 'てんの いけ', null, null, 15)}${tag(160, 214, 'たくさんの かわを うけいれる', null, null, 13)}`);
  }

  add('sword-yo', '320 240', '「洋」は さんずいと おとの「羊（よう）」で、ひろいと いう いみ。にほんごでは ひろく おおきい うみ、そこから がいこく（とくに せいよう）の いみにも なった。ようふくの「よう」', `
    <defs>${grad('sword-yo-a', [0, '#a8d3e6'], [1, '#e2f0f2'])}</defs>
    ${bg(240, 'url(#sword-yo-a)')}${cloud(150, 60, .6)}
    <g><path d="M236 94V74H252V94ZM256 94V60L265 46L274 60V94ZM278 94V70Q290 54 302 70V94ZM304 94V78H320V94Z" fill="#e6d3b4"/><path d="M265 46L274 60V94H266ZM290 62Q298 62 302 70V94H291ZM246 74h6v20h-6z" fill="#cdb48e"/><path d="M234 74L244 62L254 74ZM254 60L265 42L276 60ZM276 70Q290 48 304 70ZM302 78L312 68L320 76V80H302Z" fill="#b8604c"/><path d="M262 68h5v7h-5zM241 80h5v6h-5zM286 78h7v8h-7zM310 82h5v6h-5z" fill="#6f8fa3"/></g>
    ${water(92, 170, '#7db3cf', 3)}${water(104, 170, SEA, 3)}${glint([[20, 118, 24], [108, 126, 26], [196, 116, 20], [60, 136, 20], [230, 134, 22]])}
    <path d="M226 94H320V104Q270 108 226 98Z" fill="#a9b67f"/>
    ${boat(140, 112, .95)}<path d="M108 122h66" stroke="#fff" stroke-width="2.500" opacity=".6" stroke-linecap="round"/>${arrow(198, 102, 90, 14, '#e09d62', 6)}
    <rect y="146" width="320" height="94" fill="#c9a27c"/><rect y="146" width="320" height="6" fill="#dcbb95"/><path d="M0 196H320" stroke="#b58d66" stroke-width="2"/>
    <g transform="translate(80 190)"><path d="M-36 -24L-17 -36H17L36 -24L43 4L28 8L24 -6V42H-24V-6L-28 8L-43 4Z" fill="#5c3f2a" opacity=".2" transform="translate(4 4)"/><path d="M-36 -24L-17 -36H17L36 -24L43 4L28 8L24 -6V42H-24V-6L-28 8L-43 4Z" fill="#6a98bd"/><path d="M17 -36L36 -24L43 4L28 8L24 -6V42H8V-30Z" fill="#5583a9"/><path d="M-17 -36L0 -22L17 -36L10 -39H-10Z" fill="#fffdf8"/><path d="M-16 -36L-14 -24L0 -20L14 -24L16 -36L0 -24Z" fill="#dcebee"/><path d="M0 -20V42" stroke="#466f92" stroke-width="1.800"/><g fill="#fffdf8"><circle cx="0" cy="-10" r="2.200"/><circle cx="0" cy="6" r="2.200"/><circle cx="0" cy="22" r="2.200"/></g></g>
    ${tag(214, 196, 'ようふくの「よう」', 108, 196, 14)}
    ${glyph(12, 10, 52, 46, '洋', 32)}${arrow(86, 33, 90, 14)}${glyph(94, 16, 92, 34, 'ひろい うみ', 15)}${arrow(210, 33, 90, 14)}${glyph(218, 8, 88, 28, 'がいこく', 16)}`);

  {
    const p = ([o, l]) => [(o + 15) * .889, 88 - l * 1.12], q = ([o, l]) => [180 + (o - 136.5) * 3.5, 204 - (l - 41) * 4.5];
    add('sword-ocean-sea', '320 250', 'たいようは おおきい うみ。たいへいよう・たいせいよう・インドようが さんたいよう。たいようを さらに こまかく わけて、りくに かこまれた ところを「うみ（かい）」と よぶ。にほんかい など', `
    <defs>${grad('sword-ocean-sea-a', [0, '#7db3cf'], [.4, '#5b9cc4'], [1, '#3a78a6'])}<clipPath id="sword-ocean-sea-c"><circle cx="180" cy="204" r="38"/></clipPath></defs>
    ${bg(250, 'url(#sword-ocean-sea-a)')}${world(p, ['eu', 'af', 'na', 'sa', 'gl', 'au', ...ISL, 'su', 'bo', 'ng', 'nz', 'md', 'uk', 'ph'], '#d8cf9f')}
    <path d="M126 44L143 176M141 42L216 190" stroke="#fff" stroke-width="1.300" stroke-dasharray="3 3"/><circle cx="133.500" cy="43" r="8" fill="none" stroke="#c9634e" stroke-width="2.200"/>
    <circle cx="180" cy="204" r="41" fill="${WHITE}"/><g clip-path="url(#sword-ocean-sea-c)"><rect x="140" y="164" width="80" height="80" fill="#4f8fb9"/><path d="${'M' + [[125, 34], [129.3, 35.5], [129.4, 37.2], [127.6, 39.5], [130, 42], [133, 42.8], [137, 45.5], [140.5, 49], [140.5, 52], [122, 52], [122, 40]].map(v => q(v).map(n => n.toFixed(1)).join(' ')).join('L')}Z" fill="#d8cf9f"/>${world(q, [...ISL, 'sk'], '#e9dfb2', 1)}</g>
    ${tag(95, 30, 'りく', null, null, 13)}
    ${tag(215, 84, 'たいへいよう', null, null, 13)}${W(221, 109, 'ひろい たいよう', 12)}
    ${tag(79, 126, 'インドよう', null, null, 12)}${tag(265, 172, 'たいせいよう', 305, 128, 13)}
    ${tag(80, 194, 'にほんかい', 172, 208, 13)}${W(72, 221, 'りくに かこまれた', 12)}${W(72, 238, 'うみ', 14)}`);
  }

  add('sword-pacific', '320 240', 'マゼランは 1520〜1521ねんに みなみの たいへいようを よこぎった とき、おだやかな こうかいだったので「へいわな うみ」と なづけた。ちゅうごくで「ねいかい」、のちに「たいへいかい」、めいじの ころに「たいへいよう」として さだまった', `
    <defs>${grad('sword-pacific-a', [0, '#f6d9a8'], [1, '#fbf0d3'])}${grad('sword-pacific-b', [0, '#a9d3dc'], [1, '#3f86b0'])}</defs>
    <rect width="320" height="106" fill="url(#sword-pacific-a)"/>${sun(270, 52, 15)}${cloud(52, 44, .7)}${cloud(222, 26, .5)}
    <rect y="104" width="320" height="136" fill="url(#sword-pacific-b)"/><path d="M244 108h52M252 115h36M260 122h22" stroke="#f8dfa0" stroke-width="3" stroke-linecap="round" opacity=".9"/>${glint([[14, 118, 34], [60, 132, 20], [212, 138, 34], [16, 150, 22]], '#fff', .5)}
    <g transform="translate(150 122)"><path d="M-46 -12Q-40 10 -26 12H28Q42 8 46 -24H28L24 -10H-28Z" fill="#a8694a"/><path d="M-42 0Q-36 11 -26 12H28Q38 8 42 -4Q20 4 -42 0Z" fill="#80503a"/><path d="M-46 -13H-28V-9H-46ZM26 -26H47V-22H26Z" fill="#cf9a5e"/><path d="M-46 -12L-62 -22" stroke="#7d5a42" stroke-width="2.500" stroke-linecap="round"/><path d="M-24 -10V-62M2 -10V-82M28 -24V-60" stroke="#7d5a42" stroke-width="3" stroke-linecap="round"/>
      <path d="M-13 -58H-33Q-45 -42 -37 -22H-15Q-23 -42 -13 -58ZM18 -48H-10Q-24 -34 -14 -16H18Q8 -34 18 -48ZM14 -76H-6Q-16 -64 -9 -52H15Q8 -64 14 -76Z" fill="#fff8e8"/><path d="M-13 -58h-5Q-28 -42 -21 -22H-15Q-23 -42 -13 -58ZM18 -48h-7Q1 -34 10 -16H18Q8 -34 18 -48ZM14 -76h-5Q3 -64 9 -52H15Q8 -64 14 -76Z" fill="#e6d8b8"/><path d="M46 -30L22 -58Q22 -40 26 -28Z" fill="#fff8e8"/><path d="M2 -82L-12 -86L2 -90ZM-24 -62L-34 -66L-24 -69ZM28 -60L18 -64L28 -67Z" fill="#c9634e"/></g>
    <path d="M106 136Q150 142 194 136" stroke="#fff" stroke-width="2.500" fill="none" opacity=".7" stroke-linecap="round"/>${arrow(68, 92, 270, 14, '#e09d62', 6)}
    ${tag(86, 18, '1520〜1521ねん', null, null, 13)}${tag(160, 158, 'おだやか → へいわな うみ', null, null, 14)}
    <rect y="180" width="320" height="60" fill="#cda678"/><rect y="180" width="320" height="4" fill="#e0c196"/>
    ${glyph(10, 194, 76, 32, 'ねいかい', 14)}${arrow(103, 210, 90, 9, '#8e4a38', 6)}${glyph(107, 194, 92, 32, 'たいへいかい', 13.5)}${arrow(216, 210, 90, 9, '#8e4a38', 6)}${glyph(220, 194, 92, 32, 'たいへいよう', 13.5)}`);

  {
    const half = (x, id, s1, s2, sc, w1, w2, hill, sg, g, t) => `<g transform="translate(${x} 0)"><rect width="160" height="112" fill="url(#${id})"/><circle cx="42" cy="104" r="34" fill="${sc}" opacity=".25"/><circle cx="42" cy="104" r="21" fill="${sc}"/><path d="M96 106Q122 84 160 90V106Z" fill="${hill}"/>
      <rect y="104" width="160" height="96" fill="${w1}"/><path d="M26 109h34M32 116h24M28 123h30M36 130h14" stroke="${sg}" stroke-width="3" stroke-linecap="round"/><path d="M0 160Q60 150 160 168V240H0Z" fill="${w2}"/><path d="M0 164Q60 154 160 172" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>
      <rect x="130" y="118" width="8" height="60" fill="#8a6449"/><rect x="134" y="118" width="4" height="60" fill="#6f4e38"/><path d="M130 146h8v28h-8z" fill="#4f5d50"/>${arrow(118, 122, 0, 13, '#e09d62', 6)}${arrow(118, 162, 180, 13, '#fffdf8', 6)}
      ${glyph(52, 14, 60, 62, g, 42)}${tag(80, 187, t, null, null, 13)}</g>`;
    add('sword-chouseki', '320 240', 'かんじの「潮」は あさの しお、「汐」は ゆうがたの しお。ちょうせきは、さんずいに あさと ゆうと かくように、1にち 2かい しおが みちひき する こと', `
    <defs>${grad('sword-chouseki-a', [0, '#a9d3e8'], [1, '#fdf0c8'])}${grad('sword-chouseki-b', [0, '#7a6f9e'], [1, '#f2b27c'])}</defs>
    ${half(0, 'sword-chouseki-a', 0, 0, '#f2cf6b', '#7fb9d2', '#e6cf9c', '#8fb39a', '#fff0bd', '潮', 'あさの しお')}
    ${half(160, 'sword-chouseki-b', 0, 0, '#e8804a', '#5f7fa8', '#c9a580', '#5c5f80', '#f7bd86', '汐', 'ゆうがたの しお')}
    <rect y="204" width="320" height="36" fill="#a98a63"/>${lb(T(160, 227, 'さんずい＋あさ、さんずい＋ゆう', 14, '#fff', 'middle', 700))}<path d="M160 0V204" stroke="${WHITE}" stroke-width="4"/>`);
  }

  add('sword-sea', '320 230', 'えいごの シーは、ふるい えいごの「みずが ひろがる ところ・うみ・みずうみ・いけ」から。その まえの ゆらいは わかって いない', `
    <defs>${grad('sword-sea-a', [0, '#b5d8e6'], [1, '#e8f2ec'])}</defs>${bg(230, 'url(#sword-sea-a)')}
    <path d="M90 116Q150 88 220 108T320 98V230H40Z" fill="#a9c18a"/><path d="M70 150Q170 124 320 146V230H50Z" fill="#94b176"/>
    ${water(116, 230, SEA, 3, 0, 120)}<path d="M96 230Q92 196 104 170T120 113Q144 108 160 112Q132 140 134 172T128 230Z" fill="${SAND}"/><path d="M134 112Q118 140 116 172T106 230" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>${glint([[12, 134, 20], [50, 150, 24], [18, 176, 24], [60, 208, 18]])}${boat(52, 134, .6)}
    <ellipse cx="206" cy="152" rx="52" ry="17" fill="#d3d9a6"/><ellipse cx="206" cy="151" rx="47" ry="13.500" fill="#7db3cf"/>${glint([[180, 148, 18], [214, 154, 20]])}
    <ellipse cx="274" cy="190" rx="27" ry="10" fill="#c4cc95"/><ellipse cx="274" cy="189" rx="23" ry="7.500" fill="#8fbfd2"/><path d="M262 189q5 -5 10 0z" fill="#5f9f7f"/><path d="M294 192v-16M298 193v-13" stroke="#6f8f55" stroke-width="2" stroke-linecap="round"/>
    <g transform="translate(284 122)"><path d="M-14 0V-18H14V0Z" fill="#e6d3b4"/><path d="M-19 -16L0 -32L19 -16Z" fill="#b98d4e"/><path d="M0 -32L19 -16H6Z" fill="#9c7540"/><path d="M-4 0v-11h8V0Z" fill="#7d5a42"/></g>${tree(250, 130, .8)}${tree(152, 126, .7)}
    ${glyph(12, 12, 72, 58, 'sea', 24, 'シー')}${arrow(112, 40, 90, 14)}${glyph(120, 12, 100, 58, 'sǣ', 24, 'ふるい えいご')}${arrow(248, 40, 90, 14)}${glyph(256, 12, 50, 58, '？', 28)}
    ${tag(44, 164, 'うみ', null, null, 13)}${tag(206, 178, 'みずうみ', 206, 153, 13)}${tag(274, 211, 'いけ', 274, 190, 13)}
    ${tag(158, 212, 'どれも「sǣ」', null, null, 13)}`);

  add('sword-okeanos', '320 240', 'えいごの オーシャンは ギリシャごの オーケアノスから。ギリシャしんわの オーケアノスは、ちきゅうを とりまく おおきな かわを おさめる かみ', `
    ${bg(240, '#33476e')}<path d="M0 0H320V70Q160 120 0 60Z" fill="#435a86"/><g fill="#f4e6b4">${[[20, 24], [66, 40], [104, 16], [26, 90], [300, 118], [14, 190], [306, 200], [150, 26], [292, 60]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 1.2 : 1.8}"/>`).join('')}</g>
    <path d="M14 138Q20 206 146 210T278 138Z" fill="#23558a"/><path d="M34 160Q60 196 146 199T258 160Q240 206 146 210T34 160Z" fill="#1c4672"/>
    <g transform="translate(222 100)"><path d="M-26 26Q-32 -8 -14 -12H14Q32 -8 28 40Q0 48 -26 26Z" fill="#7fb9c4"/><path d="M6 -12H14Q32 -8 28 40Q18 44 10 42Z" fill="#62a0b0"/><path d="M-22 -4L-46 18" stroke="#f0c9a6" stroke-width="10" stroke-linecap="round"/><circle cx="-48" cy="20" r="6.500" fill="#f0c9a6"/><circle cy="-32" r="20" fill="#f0c9a6"/><path d="M-20 -30Q-22 0 -6 12Q0 4 4 14Q22 0 20 -30Q12 -20 0 -21Q-12 -20 -20 -30Z" fill="#dfe9ea"/><path d="M-21 -30Q-24 -56 0 -56T21 -30Q16 -44 0 -44T-21 -30Z" fill="#c6d8dc"/><path d="M-20 -44q5 -5 10 0t10 0t10 0t10 0" stroke="#8fc7dc" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-7" cy="-33" r="2" fill="${INK}"/><circle cx="7" cy="-33" r="2" fill="${INK}"/><circle cx="-12" cy="-27" r="3" fill="#e3aab2"/><circle cx="12" cy="-27" r="3" fill="#e3aab2"/><path d="M-5 -15Q0 -11 5 -15" stroke="#b8806a" stroke-width="2" fill="none" stroke-linecap="round"/></g>
    <ellipse cx="146" cy="138" rx="132" ry="44" fill="#5b9cc4"/><ellipse cx="146" cy="138" rx="116" ry="35" fill="none" stroke="#a9d3e4" stroke-width="2.500" stroke-dasharray="22 14" stroke-linecap="round"/>
    <path d="M52 138Q52 112 146 111T240 138V146Q240 169 146 170T52 146Z" fill="#b89c68"/><ellipse cx="146" cy="136" rx="94" ry="26" fill="#c3cc92"/>${mount(98, 132, 20, 20, '#a3b39a', '#889c82')}${mount(122, 128, 16, 15, '#93a58c', '#7a8f77')}${tree(192, 132, .6)}${tree(206, 138, .55, '#7faf7a')}
    <path d="M178 172L186 178L177 183" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/><path d="M118 179Q150 181 184 178" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    ${tag(82, 60, 'オーケアノス', 212, 90, 14)}${tag(146, 149, 'しられた りく', null, null, 13)}${tag(146, 223, 'まわりを ながれる おおきな かわ', 82, 174, 13)}`);

  {
    const R = 82, cx = 168, cy = 104, L0 = 160, F0 = 14, rad = Math.PI / 180;
    const p = ([o, l]) => { const a = (o - L0) * rad, f = l * rad, s0 = Math.sin(F0 * rad), c0 = Math.cos(F0 * rad); let x = Math.cos(f) * Math.sin(a), y = c0 * Math.sin(f) - s0 * Math.cos(f) * Math.cos(a); if (s0 * Math.sin(f) + c0 * Math.cos(f) * Math.cos(a) < 0) { const n = Math.hypot(x, y) || 1; x /= n; y /= n; } return [cx + x * R, cy - y * R]; };
    add('sword-look', '320 240', 'みてみよう。ちずや ちきゅうぎで、なまえの おわりが「〜かい」の ところと「〜よう」の ところを さがして、どちらが ひろいか くらべる', `
    <defs><clipPath id="sword-look-c"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs>
    ${bg(240, '#e8dcc6')}<rect y="178" width="320" height="62" fill="#c39a6e"/><rect y="178" width="320" height="5" fill="#d8b48a"/><rect x="262" y="24" width="46" height="62" rx="3" fill="#cfe4ea"/><path d="M285 24V86M262 55H308" stroke="${WHITE}" stroke-width="3"/>
    ${shadow(174, 213, 44, 6)}<path d="M196 18A92 92 0 1 1 140 192" stroke="#b98d3e" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M163 194H173V206H163Z" fill="#7d5a42"/><ellipse cx="168" cy="210" rx="32" ry="6" fill="#8a6449"/><ellipse cx="168" cy="207" rx="32" ry="5" fill="#a67c52"/>
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="#5b9cc4"/><g clip-path="url(#sword-look-c)">${world(p, ['eu', 'na', 'au', ...ISL, 'sk', 'su', 'bo', 'ng', 'nz', 'ph'], '#d8cf9f', 1.2)}<path d="M150 0A108 108 0 0 1 220 200H280V0Z" fill="#23456b" opacity=".16"/></g><ellipse cx="134" cy="56" rx="20" ry="11" transform="rotate(-38 134 56)" fill="#fff" opacity=".16"/>
    <circle cx="199" cy="96" r="35" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="7 4"/><circle cx="${p([135, 39.5])[0].toFixed(1)}" cy="${p([135, 39.5])[1].toFixed(1)}" r="9" fill="none" stroke="#c9634e" stroke-width="3"/>
    ${shadow(48, 230, 20)}${person(48, 230, 1.9, { top: '#e5b844', long: true, arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L15 -28" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="16.500" cy="-29" r="1.800" fill="#f3cfae"/>' })}
    ${tag(199, 96, '〜よう', null, null, 15)}${tag(58, 40, '〜かい', +p([135, 39.5])[0].toFixed(1), +p([135, 39.5])[1].toFixed(1), 15)}${tag(234, 225, 'どっちが ひろいかな？', null, null, 14)}`);
  }

  add('sword-look-map', '320 240', 'みてみよう。にほん ちずで びわこと はまなこを さがし、みやこ（きょうと）から ちかいのは どちらか、ものさしで はかって たしかめる', `
    <defs><clipPath id="sword-look-map-c"><path d="M0 0H320V200H0Z"/></clipPath></defs>
    ${bg(240, '#b98d62')}<path d="M0 60H320M0 150H320M0 212H320" stroke="#a37a52" stroke-width="2"/>
    <rect x="21" y="17" width="286" height="184" rx="2" fill="#5c3f2a" opacity=".25"/><rect x="16" y="12" width="288" height="184" rx="2" fill="${WHITE}"/>
    <g transform="translate(22 18) scale(.8625)" clip-path="url(#sword-look-map-c)"><rect width="320" height="200" fill="#a9d0de"/>${MID.replace('/>', ' fill="#dfe0b4"/>')}<path d="${BIWA}" fill="#5b9cc4"/><path d="${HAMA}" fill="#5b9cc4"/><circle cx="77" cy="102" r="6.500" fill="#c9634e"/></g>
    <path d="M113 12V196M209 12V196" stroke="#8a7a69" stroke-width="1" opacity=".35"/>
    <g transform="translate(88.400 106) rotate(9.500)"><path d="M-7 3H203V25H-7Z" fill="#5c3f2a" opacity=".2" transform="translate(2 3)"/><path d="M-7 3H203V25H-7Z" fill="#f0c95c"/><path d="M-7 20H203V25H-7Z" fill="#d5a93c"/><path d="${Array.from({ length: 21 }, (_, i) => `M${i * 9.6} 3v${i % 5 ? 5 : 9}`).join('')}" stroke="#7d5a2a" stroke-width="1.200"/></g>
    <path d="M88 106L247 133" stroke="#b8503c" stroke-width="1.800" stroke-dasharray="4 3"/><path d="M88 106L106 88" stroke="#b8503c" stroke-width="1.800" stroke-dasharray="4 3"/>
    <g transform="translate(250 190)"><path d="M70 60L16 -20Q10 -30 2 -26Q-2 -22 4 -12L30 40Z" fill="#f3cfae"/><path d="M34 14L70 60H34L20 26Z" fill="#6a98bd"/></g>
    ${tag(58, 72, 'きょうと', 88.4, 106, 13)}${tag(176, 40, 'びわこ', 118, 68, 13)}${tag(262, 88, 'はまなこ', 246, 130, 13)}${tag(120, 218, 'どっちが ちかいかな？', null, null, 14)}`);

  // ---------- うみの いろ ----------
  const RB = [['#d2604c', 'あか'], ['#e8954e', 'だいだい'], ['#f0cf55', 'きいろ'], ['#4fae78', 'みどり'], ['#5fa8ea', 'あお']];

  {
    const k = [.2, .4, .6, .8, 1], ax = i => 66 + i * 14;
    add('sblue-filter', '320 230', 'おひさまの ひかりには あか・だいだい・きいろ・みどり・あおが まざって いる。みずの なかを とおる うちに あかい がわから すわれて、あおが のこって めに とどく', `
    <defs>${grad('sblue-filter-a', [0, '#8cc4da'], [1, '#2c5f90'])}</defs>${bg(230, '#dceef2')}${cloud(196, 26, .7)}${sun(32, 28, 16)}
    ${water(72, 230, 'url(#sblue-filter-a)', 3)}<path d="M0 72q5 -3 10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>
    ${RB.map(([c], i) => `<path d="M${44 + i * 3} ${50 - i * 5}L${ax(i)} 72" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`).join('')}
    ${RB.map(([c], i) => { const x = ax(i) + 130 * k[i], y = 72 + 74 * k[i]; return `<path d="M${ax(i)} 72L${x.toFixed(1)} ${y.toFixed(1)}" stroke="${c}" stroke-width="4.500" stroke-linecap="round"/>${i < 4 ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.500" fill="${c}" stroke="#fff" stroke-width="1.500"/>` : `<path d="M${x + 4} ${y + 2}l-11 1l5 -9z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`}`; }).join('')}
    <path d="M0 212Q80 200 160 214T320 210V230H0Z" fill="#6f8fa3"/>${diver(286, 156, 1, -1)}${bubbles(288, 136)}
    ${fish(40, 178, .7, '#a9c6d8', '#7fa3bb', -1)}
    ${tag(82, 142, 'あかから すわれて いく', 92, 87, 12.5)}${tag(262, 104, 'あおが のこる', 232, 134.6, 13)}${tag(150, 196, 'ふかい みず', null, null, 13)}`);
  }

  {
    const atom = (x, y, r, c, l, d, t, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${d}"/><circle cx="${x - r * .08}" cy="${y - r * .08}" r="${r * .9}" fill="${c}"/><ellipse cx="${x - r * .4}" cy="${y - r * .5}" rx="${r * .28}" ry="${r * .18}" transform="rotate(-35 ${x - r * .4} ${y - r * .5})" fill="${l}"/>${lb(T(x, y + 5, t, 14, f, 'middle', 700))}`;
    // ばね：(x1,y1) から (x2,y2) へ
    const spring = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; let d = 'M0 0', n = 7; for (let i = 0; i < n; i++) d += `L${(L * (i + .5) / n).toFixed(1)} ${i % 2 ? 8 : -8}`; return `<path transform="translate(${x1} ${y1}) rotate(${a.toFixed(1)})" d="${d}L${L.toFixed(1)} 0" fill="none" stroke="#f3e3b0" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round"/>`; };
    const wig = (x, y, f) => `<path d="M${x} ${y - 14}q${7 * f} 14 0 28M${x + 8 * f} ${y - 18}q${9 * f} 18 0 36" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round" opacity=".9"/>`;
    add('sblue-vibration', '320 230', 'みずの ぶんしは さんそ ひとつと すいそ ふたつ。つなぎめが ばねのように ふるえて いる。あかい ひかりの エネルギーが その ふるえを つよく するのに ちょうど あうので、あかが すわれる', `
    <defs>${grad('sblue-vibration-a', [0, '#7fbcd6'], [1, '#2f6595'])}</defs>${bg(230, 'url(#sblue-vibration-a)')}<path d="M0 0H90L200 230H60Z" fill="#fff" opacity=".08"/><path d="M130 0H200L320 200V230H270Z" fill="#fff" opacity=".07"/>
    <g opacity=".22" fill="#fff"><circle cx="40" cy="120" r="9"/><circle cx="31" cy="130" r="5"/><circle cx="50" cy="130" r="5"/><circle cx="290" cy="60" r="9"/><circle cx="281" cy="70" r="5"/><circle cx="299" cy="70" r="5"/><circle cx="36" cy="196" r="8"/><circle cx="28" cy="205" r="4.500"/><circle cx="44" cy="205" r="4.500"/><circle cx="296" cy="200" r="8"/><circle cx="288" cy="209" r="4.500"/><circle cx="304" cy="209" r="4.500"/></g>
    ${spring(146, 96, 104, 140)}${spring(194, 96, 236, 140)}
    ${atom(170, 74, 35, '#d2604c', '#eba093', '#a94634', 'さんそ', '#fff')}${atom(92, 154, 25, '#f7f4ea', '#fff', '#c9cfd0', 'すいそ', INK)}${atom(248, 154, 25, '#f7f4ea', '#fff', '#c9cfd0', 'すいそ', INK)}
    ${wig(56, 154, -1)}${wig(284, 154, 1)}
    <path d="M10 52q7 -14 14 0t14 0t14 0t14 0t14 0t14 0" stroke="#a94634" stroke-width="8" fill="none" stroke-linecap="round" opacity=".35"/><path d="M10 52q7 -14 14 0t14 0t14 0t14 0t14 0t14 0" stroke="#ff7a5e" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M101 43L121 53L102 61Z" fill="#ff7a5e" stroke="#ff7a5e" stroke-width="3" stroke-linejoin="round"/>
    ${tag(60, 24, 'あかい ひかり', null, null, 13)}${tag(268, 104, 'ばね', 220, 123, 13)}${tag(170, 210, 'ばねの ような ふるえを つよく する', null, null, 13)}`);
  }

  {
    const tube = (y, id, end, t) => `<ellipse cx="172" cy="${y + 24}" rx="110" ry="5" fill="#2a2924" opacity=".14"/><path d="M92 ${y + 14}v12h12v-12zM222 ${y + 14}v12h12v-12z" fill="#8a7a69"/><path d="M38 ${y - 9}L66 ${y - 15}V${y + 15}L38 ${y + 9}Z" fill="#fff3bf" opacity=".85"/><rect x="66" y="${y - 17}" width="194" height="34" rx="6" fill="url(#${id})"/><rect x="66" y="${y - 17}" width="194" height="34" rx="6" fill="none" stroke="#9fb8c2" stroke-width="2"/><path d="M74 ${y - 11}H252" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/><path d="M262 ${y - 13}L290 ${y - 15}V${y + 15}L262 ${y + 13}Z" fill="${end}" opacity=".6"/>
      <path d="M14 ${y - 9}h16l8 -4v26l-8 -4H14z" fill="#5f6d75"/><path d="M14 ${y + 2}h16l8 3v8l-8 -4H14z" fill="#4a565d"/><rect x="290" y="${y - 24}" width="7" height="48" rx="2" fill="${WHITE}"/><path d="M290 ${y - 15}h7v30h-7z" fill="${end}"/>${lb(T(163, y + 5, t, 15, INK, 'middle', 700))}`;
    const h = (id, ...c) => `<linearGradient id="${id}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
    add('sblue-heavy', '320 250', 'ふつうの みずは なんメートルも とおすと あおく なる。おもい すいそで できた じゅうすいは、なんメートル とおしても いろが つかない', `
    <defs>${h('sblue-heavy-a', '#eef6f8', '#a9d3e4', '#5b9cc4')}${h('sblue-heavy-b', '#eff5f5', '#eff5f5')}</defs>
    ${bg(250, '#d5dfdc')}<rect y="106" width="320" height="8" fill="#a98a63"/><rect y="114" width="320" height="5" fill="#8a6f4e"/><rect y="222" width="320" height="28" fill="#a98a63"/><rect y="222" width="320" height="4" fill="#c4a67c"/>
    <rect y="0" width="320" height="4" fill="#b9c7c3"/>
    ${tube(80, 'sblue-heavy-a', '#5b9cc4', 'ふつうの みず')}${tube(196, 'sblue-heavy-b', '#fbf7e4', 'じゅうすい')}
    ${tag(110, 28, 'なんメートルも とおすと', null, null, 12.5)}${arrow(218, 28, 90, 13)}${tag(262, 28, 'あおい', null, null, 16)}
    ${tag(110, 142, 'なんメートル とおしても', null, null, 12.5)}${arrow(218, 142, 90, 13)}${tag(268, 142, 'いろが ない', null, null, 14)}
    ${lb(T(160, 242, 'おもい すいそで ふるえが ゆっくり', 13, '#fff', 'middle', 700))}`);
    add('sblue-glass', '320 220', 'コップの みずでは あかい ひかりは ほとんど すわれず、いろが わからない。なんメートルも とおると あかが よわく なって、だんだん みずいろに なる', `
    <defs>${h('sblue-glass-a', '#e8f4f6', '#9fd0e2', '#4a8fbd', '#2f6a9e')}${h('sblue-glass-b', '#e0604a', '#e0604a')}</defs>
    ${bg(220, '#e4eee6')}<rect y="128" width="320" height="92" fill="#cbb08a"/><rect y="128" width="320" height="5" fill="#dcc6a2"/>
    ${shadow(50, 129, 26, 5)}<path d="M27 66H73L67 126Q50 130 33 126Z" fill="#fff" opacity=".6"/><path d="M29 82H71L67 124Q50 128 33 124Z" fill="#e3f1f4"/><ellipse cx="50" cy="82" rx="21" ry="4" fill="#f4fafb"/><path d="M27 66L33 126Q50 130 67 126L73 66" fill="none" stroke="#a9c3cc" stroke-width="2.500"/><ellipse cx="50" cy="66" rx="23" ry="4.500" fill="none" stroke="#a9c3cc" stroke-width="2.500"/><path d="M34 74L38 118" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <path d="M100 52H310V128H100Z" fill="#b7cbd0"/><path d="M106 52H304V122H106Z" fill="#d9e6e8"/><path d="M106 62H304V122H106Z" fill="url(#sblue-glass-a)"/><path d="M106 62H304" stroke="#fff" stroke-width="2" opacity=".8"/>
    <path d="M108 80L230 82L108 84.500Z" fill="#e0604a" stroke="#e0604a" stroke-width="3" stroke-linejoin="round"/><path d="M108 104H290" stroke="#fff" stroke-width="7" opacity=".45" stroke-linecap="round"/><path d="M108 104H288" stroke="#3f86d0" stroke-width="5" stroke-linecap="round"/><path d="M286 95L299 104L286 113Z" fill="#3f86d0" stroke="#fff" stroke-width="1"/>
    ${tag(128, 32, 'うすい', 122, 70, 13)}${tag(284, 32, 'あお', 284, 74, 13)}${lb(T(204, 72, 'あか', 12, '#b8402c', 'middle', 700))}
    ${card(50, 164, 'コップ', 'いろが ない')}${tag(208, 152, 'なんメートルも とおると', null, null, 13)}<g transform="translate(0 0)">${arrow(300, 176, 90, 186, '#e09d62', 6)}</g>${tag(208, 202, 'あかが へって あおが のこる', null, null, 13)}`);
  }

  add('sblue-snow', '320 220', 'つもった ゆきに あいた ふかい あなを のぞくと、なかから つよい あおが もどって くる。こおりや ゆきでも みずの いろが みえる', `
    <defs>${grad('sblue-snow-a', [0, '#cfe6f2'], [.35, '#7db8dd'], [1, '#2b6fb0'])}${grad('sblue-snow-b', [0, '#f8fbfc'], [1, '#d3e2ea'])}</defs>
    ${bg(220, '#bcd6e4')}<path d="M0 84Q50 50 110 72T230 62T320 76V120H0Z" fill="#dce9ef"/>${tree(28, 82, 1, '#6f9a8a')}${tree(292, 80, 1.1, '#6f9a8a')}<path d="M18 50q10 -9 20 0q-3 5 -10 3t-10 -3ZM281 46q11 -10 22 0q-4 5 -11 3t-11 -3Z" fill="#fff"/>
    <path d="M0 92Q60 82 130 92H198Q260 82 320 94V220H0Z" fill="url(#sblue-snow-b)"/><path d="M0 92Q60 82 130 92H198Q260 82 320 94" fill="none" stroke="#fff" stroke-width="5"/>
    <path d="M0 128Q60 120 134 128M194 128Q250 120 320 130M0 160Q70 152 138 160M190 160Q260 152 320 162" stroke="#bccfd9" stroke-width="2" fill="none"/>
    <path d="M130 91H198Q192 98 191 120L186 174Q164 184 142 174L137 120Q136 98 130 91Z" fill="url(#sblue-snow-a)"/><path d="M178 92H198Q192 98 191 120L186 174Q180 178 172 179Q180 130 178 92Z" fill="#1f5a96" opacity=".18"/>
    ${arrow(152, 112, 0, 36, '#e8f6ff', 6)}${arrow(172, 104, 0, 44, '#e8f6ff', 6)}
    ${shadow(94, 94, 22, 3)}<g transform="translate(100 92)"><path d="M-26 -4Q-30 -26 -14 -28L6 -30L10 -16L-4 -12L2 0H-26Z" fill="#4f6f8c"/><path d="M-22 -10Q-26 -34 -8 -40L12 -44L18 -26L-2 -14Z" fill="#c9634e"/><path d="M4 -26L16 -4" stroke="#a94c3a" stroke-width="7" stroke-linecap="round"/><circle cx="17" cy="-3" r="4" fill="#e5b844"/><circle cx="24" cy="-46" r="14" fill="#f3cfae"/><path d="M10 -46Q8 -62 24 -62T38 -50L30 -51Q20 -50 18 -36Q11 -38 10 -46Z" fill="#e5b844"/><circle cx="19" cy="-63" r="4" fill="#fffdf8"/><circle cx="31" cy="-43" r="1.700" fill="${INK}"/><circle cx="25" cy="-38" r="2.500" fill="#e3aab2"/><path d="M8 -36Q16 -30 25 -32" stroke="#6a98bd" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-26 0H4" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></g>
    ${tag(262, 142, 'ゆき', null, null, 14)}${tag(160, 202, 'ゆきの あなの なかが あおい', 164, 160, 13)}`);

  {
    const ends = [66, 100, 136, 176, 218];
    add('sblue-depth', '320 256', 'うみに もぐると、あか、だいだい、きいろ、みどりの じゅんに ひかりが きえて いき、あおが いちばん ふかくまで とどく', `
    <defs>${grad('sblue-depth-a', [0, '#9ed0e0'], [.45, '#4a8ab4'], [1, '#1f4570'])}${RB.map(([c], i) => grad(`sblue-depth-${i + 1}`, [0, c], [.7, c], [1, c]).replace(/(<stop offset="1" stop-color="[^"]+")/, '$1 stop-opacity=".25"')).join('')}</defs>
    ${bg(256, '#e2f0f2')}${cloud(136, 13, .5)}${sun(286, 14, 9)}${water(30, 256, 'url(#sblue-depth-a)', 3)}<path d="M0 30q5 -3 10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0" fill="none" stroke="#fff" stroke-width="2.500" opacity=".8"/>
    <path d="M0 256V226Q30 222 40 238T84 256ZM320 256V240Q290 238 270 256Z" fill="#1a3658"/>
    ${RB.map(([, t], i) => { const x = 92 + i * 48; return `<path d="M${x - 8} 33H${x + 8}V${ends[i] - 8}Q${x + 8} ${ends[i]} ${x} ${ends[i]}T${x - 8} ${ends[i] - 8}Z" fill="url(#sblue-depth-${i + 1})"/>`; }).join('')}
    ${RB.map(([, t], i) => tag(92 + i * 48, [80, 114, 150, 190, 233][i], t, null, null, 12)).join('')}
    <path d="M30 66V196" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 9"/><path d="M22 192L30 204L38 192Z" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
    ${tag(34, 50, 'あさい', null, null, 12.5)}${tag(34, 218, 'ふかい', null, null, 12.5)}${diver(94, 172, .8)}${bubbles(122, 156)}${fish(64, 118, .6, '#a9c6d8', '#7fa3bb')}${fish(176, 226, .6, '#6f93b3', '#54779a', -1)}`);
  }

  {
    const Y = m => 34 + m * 1.02;
    add('sblue-depth-table', '320 270', '40メートルで あかい ひかりは ほとんど すわれる。100メートルで あかは とどかず、とどく ひかりは 100ぶんの 1ほどで ほとんど あお。200メートルまでが ひの ひかりが とどく そう', `
    <defs>${grad('sblue-depth-table-a', [0, '#a4d4e2'], [.17, '#6fb0cf'], [.43, '#3a78a8'], [.86, '#1f4570'], [.88, '#142c4a'], [1, '#101f38'])}<linearGradient id="sblue-depth-table-r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0604a"/><stop offset=".28" stop-color="#e0604a" stop-opacity=".45"/><stop offset=".4" stop-color="#e0604a" stop-opacity=".12"/><stop offset="1" stop-color="#e0604a" stop-opacity="0"/></linearGradient><linearGradient id="sblue-depth-table-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f9ae6"/><stop offset=".5" stop-color="#5fa8ea" stop-opacity=".75"/><stop offset="1" stop-color="#5fa8ea" stop-opacity=".12"/></linearGradient></defs>
    ${bg(270, '#e2f0f2')}${sun(292, 14, 9)}${water(34, 270, 'url(#sblue-depth-table-a)', 3)}
    <g transform="translate(34 32)"><path d="M-24 -7H26L20 5H-18Z" fill="#c9634e"/><path d="M-20 -1H23L20 5H-18Z" fill="#a94c3a"/><path d="M-10 -18H8V-7H-10Z" fill="${WHITE}"/><path d="M-6 -15h5v5h-5zM1 -15h5v5h-5z" fill="#7db3cf"/></g>
    <path d="M94 38H112V${Y(100)}H94Z" fill="url(#sblue-depth-table-r)"/><path d="M134 38H152V${Y(200)}H134Z" fill="url(#sblue-depth-table-b)"/>
    <path d="${[40, 100, 200].map(m => `M70 ${Y(m).toFixed(1)}H176`).join('')}" stroke="#fff" stroke-width="2" stroke-dasharray="5 4"/>
    ${[40, 100, 200].map(m => tag(41, +Y(m).toFixed(1), `${m}m`, null, null, 14)).join('')}
    <path d="M0 270V252Q40 244 90 258T220 256T320 250V270Z" fill="#0c182c"/>
    ${fish(292, 108, .7, '#a9c6d8', '#7fa3bb')}${fish(290, 162, .55, '#7f9fba', '#5f82a0', -1)}${fish(262, 196, .6, '#54779a', '#426385')}
    ${lb(T(103, 54, 'あか', 12, '#fff', 'middle', 700) + T(143, 54, 'あお', 12, '#fff', 'middle', 700))}
    ${[[40, 'あかが ほぼ', 'なくなる'], [100, 'あかは ゼロ', 'ひかり 1%'], [200, 'ここまで', 'ひかりが とどく']].map(([m, a, b]) => lb(T(186, Y(m) - 2, a, 13.5, '#fff', 'start', 700) + T(186, Y(m) + 15, b, 13.5, '#fff', 'start', 700))).join('')}`);
  }

  {
    const tai = (x, y, s, c, d, l, e) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M27 1L48 -15Q43 1 48 17Z" fill="${d}"/><path d="M-20 -16Q-4 -33 24 -10L20 -4Z" fill="${d}"/><path d="M-4 15Q8 26 18 20L16 8Z" fill="${d}"/><path d="M-38 5Q-30 -20 -6 -20Q18 -20 32 1Q14 19 -8 19Q-28 18 -38 5Z" fill="${c}"/><path d="M-38 5Q-6 12 32 1Q14 19 -8 19Q-28 18 -38 5Z" fill="${l}"/><path d="M-15 -14Q-7 0 -15 13" stroke="${d}" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M-8 3Q4 -2 6 8Q-2 12 -8 3Z" fill="${d}"/><circle cx="-24" cy="-4" r="4.200" fill="${e}"/><circle cx="-24" cy="-4" r="2.300" fill="#1c1f26"/><path d="M-37 6Q-33 8 -30 7" stroke="${d}" stroke-width="1.800" fill="none" stroke-linecap="round"/></g>`;
    add('sblue-redfish', '320 220', 'あさい ところでは あかい さかなは あかく みえる。あかい ひかりが とどかない ふかさでは、あかい さかなは くらくて みえにくい', `
    <defs>${grad('sblue-redfish-a', [0, '#a9d9e4'], [1, '#6cb0cd'])}${grad('sblue-redfish-b', [0, '#1f3f66'], [1, '#14263f'])}</defs>
    <rect width="320" height="112" fill="url(#sblue-redfish-a)"/><path d="M0 0H320V6q-10 6 -20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0Z" fill="#e8f5f5"/><path d="M40 8L10 112H60L76 8ZM150 8L140 112H186L182 8ZM250 8L268 112H310L278 8Z" fill="#fff" opacity=".18"/>
    <rect y="110" width="320" height="110" fill="url(#sblue-redfish-b)"/><path d="M0 220V198Q50 186 110 202T230 200T320 192V220Z" fill="#0e1b2e"/>
    <path d="M0 111H320" stroke="#fff" stroke-width="2" stroke-dasharray="6 5" opacity=".8"/>
    ${tai(92, 62, 1.25, '#d95f4a', '#b34432', '#ee9a86', '#fff')}${tai(92, 160, 1.25, '#22304a', '#1a263c', '#263652', '#3b4d69')}
    ${card(230, 58, 'あさい', 'あかく みえる')}${card(230, 162, 'ふかい', 'みえにくい')}`);
  }

  add('sblue-sky', '320 230', 'みずめんは そらを うつす。でも みずの なかの あおは、みず そのものが つくる', `
    <defs>${grad('sblue-sky-a', [0, '#79b9e0'], [1, '#dcecef'])}${grad('sblue-sky-b', [0, '#6db0d0'], [.4, '#357fb2'], [1, '#1b4a7e'])}</defs>
    ${bg(230, 'url(#sblue-sky-a)')}${sun(36, 32, 14)}${cloud(120, 26, .8)}
    <path d="M0 92Q160 86 320 92V112H0Z" fill="#a9d3e6"/><g fill="#fff" opacity=".6"><ellipse cx="122" cy="98" rx="22" ry="3"/></g>
    ${water(108, 230, 'url(#sblue-sky-b)', 3)}<path d="M0 108q5 -3 10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0" fill="none" stroke="#fff" stroke-width="2.500" opacity=".85"/>
    <path d="M0 230V196Q40 200 56 230ZM320 230V206Q290 208 276 230Z" fill="#163a63"/>
    <path d="M100 48L150 104" stroke="#5a9fd4" stroke-width="5" stroke-linecap="round"/><path d="M150 104L194 55" stroke="#5a9fd4" stroke-width="5" stroke-linecap="round"/><path d="M203 45L201 60L189 50Z" fill="#5a9fd4" stroke="#5a9fd4" stroke-width="2" stroke-linejoin="round"/>
    ${person(256, 106, 1, { top: '#e5b844', legs: false })}<path d="M218 92H292Q286 113 272 113H236Q224 113 218 92Z" fill="#a8694a"/><path d="M221 101H289Q283 113 272 113H236Q226 113 221 101Z" fill="#8a5239"/>
    ${arrow(196, 122, 0, 52, '#8fd0ff', 9)}${fish(70, 158, .8, '#a9c6d8', '#7fa3bb', -1)}${fish(262, 158, .7, '#e0a066', '#c47f45')}
    ${tag(214, 32, 'そらが うつる', null, null, 13)}${tag(50, 82, 'みずめん', 66, 108, 13)}${tag(160, 206, 'なかの あおは みずの いろ', null, null, 14)}`);
})();
