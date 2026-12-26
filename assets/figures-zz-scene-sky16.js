// 場面の図：そらと けしき（かげの れきし・かげの ことば）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
  const RAY = '#f2cf6b', KID = { top: '#c9634e', bottom: '#4f6f8c' };
  const sky = (id, h, a, b, y = 0.7) => `<defs><linearGradient id="${id}-g" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="${y}" stop-color="${b}"/></linearGradient></defs><rect width="320" height="${h}" fill="url(#${id}-g)"/>`;
  const box = (x, y, w, h, c, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${r ? ` rx="${r}"` : ''} fill="${c}"/>`;
  // 人の かげ。せの たかさ（41）が (dx, dy) に のびる
  const SIL = '<path d="M-5.600 -14L-5 0H-.5L0 -9L.5 0H5L5.600 -14Z"/><path d="M-5 -24H5Q7 -23.500 10 -12L7 -11Q0 -10 -7 -11L-10 -12Q-7 -23.500 -5 -24Z"/><path d="M-8.800 -32C-9.500 -38 -5 -41 0 -41S9.500 -38 8.800 -32C8.500 -25 4 -22.500 0 -22.500S-8.500 -25 -8.800 -32Z"/>';
  const cast = (x, y, s, dx, dy, a = 0.5, b = 0.3, c = INK, o = 0.42) => `<g transform="matrix(${a * s} ${b * s} ${(-dx / 41).toFixed(3)} ${(-dy / 41).toFixed(3)} ${x} ${y})" fill="${c}" opacity="${o}">${SIL}</g>`;
  // むかしの ふくの 人
  const robe = (x, y, s, c, d, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 -1h4M1 -1h4" stroke="#7a5638" stroke-width="2.600" stroke-linecap="round"/><path d="M-6.500 -16H6.500L9 -1.500Q0 1 -9 -1.500Z" fill="${c}"/><path d="M1 -14L2 0Q6 0 9 -1.500L6.500 -16Z" fill="${d}"/></g>${person(x, y, s, { top: c, legs: false, ...o })}<g transform="translate(${x} ${y}) scale(${s})">${o.beard ? `<path d="M-6 -27.500Q-5 -18.500 0 -18Q5 -18.500 6 -27.500Q3 -25.500 0 -25.500T-6 -27.500Z" fill="${o.beard}"/>` : ''}<path d="M-6.900 -14H6.900" stroke="${o.belt || d}" stroke-width="2"/></g>`;
  const palm = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 0Q2 -26 -1 -52H3Q7 -26 4 0Z" fill="#a27a4e"/><g fill="#5f9f7f"><path d="M1 -52Q-14 -66 -28 -48Q-13 -55 1 -52ZM1 -52Q16 -66 30 -48Q15 -55 1 -52Z"/><path d="M1 -52Q-8 -74 -24 -66Q-9 -64 1 -52ZM1 -52Q10 -74 26 -66Q11 -64 1 -52Z" fill="#4a8a6b"/><path d="M1 -52Q-12 -52 -18 -34Q-8 -46 1 -52ZM1 -52Q14 -52 20 -34Q10 -46 1 -52Z"/></g></g>`;
  const bigTree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 0Q-6 -8 -6 -30L-9 -62H9L7 -30Q7 -8 12 0Z" fill="#8a6449"/><path d="M2 0Q3 -30 3 -62H9L7 -30Q7 -8 12 0Z" fill="#6f4e38"/><g fill="#4a8a6b"><circle cx="-34" cy="-66" r="22"/><circle cx="34" cy="-66" r="22"/><circle cy="-62" r="24"/></g><g fill="#5f9f7f"><circle cx="-26" cy="-82" r="22"/><circle cx="24" cy="-84" r="23"/><circle cy="-98" r="24"/></g><g fill="#7fb58f"><circle cx="-24" cy="-90" r="11"/><circle cx="-4" cy="-106" r="12"/></g></g>`;
  const moon = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r * 1.6}" fill="#f6ecc4" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r}" fill="#f6e6a8"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.2}" r="${r * 0.24}" fill="#e3cd86"/><circle cx="${x + r * 0.35}" cy="${y + r * 0.3}" r="${r * 0.18}" fill="#e3cd86"/>`;
  const star = (x, y, r) => `<path d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z" fill="#f6ecc4"/>`;
  const flame = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-8" r="19" fill="#f2cf6b" opacity=".25"/><path d="M0 -20C8 -10 8 -2 0 0C-8 -2 -8 -10 0 -20Z" fill="#e08a3e"/><path d="M0 -12C4 -6 4 -1 0 0C-4 -1 -4 -6 0 -12Z" fill="#f6dc86"/></g>`;
  const line = (d, c = RAY, w = 2, x = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" ${x}/>`;
  const card = (x, y, w, h, s) => `<g class="lb">${box(x, y, w, h, WHITE, 10)}${s}</g>`;
  const wood = h => `${bg(h, '#b98a5c')}<path d="M0 46H320M0 104H320M0 162H320M0 218H320" stroke="#a67849" stroke-width="2"/>`;

  // ---------- かげの れきし ----------
  // 竹の ふだ 8まい
  const slip = i => {
    const x = 24 + i * 34 + (i > 4 ? 8 : 0), m = i > 4;
    const pic = m
      ? `<circle cx="${x + 14}" cy="102" r="11" fill="#8f7a3e"/><circle cx="${x + 14}" cy="102" r="8.500" fill="#cfe0dc"/><circle cx="${x + 14}" cy="103" r="5" fill="#f3cfae"/><path d="M${x + 8.8} 102Q${x + 9} 96.500 ${x + 14} 96.500T${x + 19.2} 102Q${x + 14} 98 ${x + 8.8} 102Z" fill="#4a3a30"/>`
      : `${cast(x + 10, 104, 0.5, 13, 12, 0.7, 0, '#4a3a30', 0.6)}<g transform="translate(${x + 10} 104) scale(.5)" fill="#c9634e">${SIL}</g>`;
    return `${box(x + 3, 60, 28, 118, '#7d5636', 3)}${box(x, 56, 28, 118, '#dcc48a', 3)}${box(x, 56, 8, 118, '#ead7a4', 3)}${pic}<path d="M${x + 14} 128v7M${x + 10} 132h8M${x + 10} 141h8M${x + 14} 139v7M${x + 11} 151l6 5M${x + 17} 151l-6 5" stroke="#5a4334" stroke-width="1.600" stroke-linecap="round"/>`;
  };
  add('shh-mohist-eight', '320 236', 'ひかりの ぶんは 8つ。はじめの 5つは かげ、のこりの 3つは かがみに うつる ぞう', `
    ${wood(236)}${[...Array(8)].map((_, i) => slip(i)).join('')}
    <path d="M22 68H192M230 68H306M22 166H192M230 166H306" stroke="#a84c39" stroke-width="3"/><path d="M192 68H230M192 166H230" stroke="#a84c39" stroke-width="3"/>
    <path d="M24 46V40H188V46M202 46V40H298V46" stroke="${WHITE}" stroke-width="2.500" fill="none" stroke-linejoin="round"/>
    ${tag(106, 26, 'かげ（5つ）', null, null, 13)}${tag(250, 26, 'かがみ（3つ）', null, null, 13)}
    ${tag(160, 208, 'どちらも 「景」の じで あらわす', null, null, 14)}`);

  // 小さな あなを とおる ひかり。もの x=52、あな x=160、かべ x=268 で 同じ 大きさ
  const shaft = (x1, y1, x2, y2) => {
    const r = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, l = Math.hypot(x2 - x1, y2 - y1);
    return `<g transform="translate(${x1} ${y1}) rotate(${r.toFixed(2)})"><path d="M0 0H${(l - 6).toFixed(1)}" stroke="${RAY}" stroke-width="2.400"/><path d="M${l.toFixed(1)} 0l-10 -5v10z" fill="${RAY}"/><path d="M16 0l-6 -5h8l6 5l-6 5h-8zM26 0l-6 -5h8l6 5l-6 5h-8z" fill="${WHITE}" opacity=".95"/></g>`;
  };
  const oldMan = (x, y, s) => robe(x, y, s, '#c9634e', '#a84c39', { hair: '#3f322b', belt: '#efd9a4' }) + `<circle cx="${x}" cy="${y - 42 * s}" r="${3.6 * s}" fill="#3f322b"/>`;
  add('shh-mohist-arrow', '320 238', 'ひかりは ゆみから はなった やのように まっすぐ すすむ。ちいさな あなを とおると うえと したが いれかわる', `
    ${bg(238, '#b9dbe4')}${sun(24, 58, 12)}${cloud(112, 62, 0.7)}<path d="M0 156Q80 144 170 156V238H0Z" fill="#a9c79a"/><path d="M0 170H160V238H0Z" fill="#8fb583"/>
    ${box(154, 32, 166, 206, '#4b4a55')}${box(166, 48, 154, 142, '#6a6874')}${box(154, 190, 166, 48, '#55505a')}
    <path d="M146 34L320 20V34Z" fill="#7a5638"/>${box(146, 32, 174, 7, '#8d6846')}
    ${box(154, 38, 12, 78, '#d9c49c')}${box(154, 124, 12, 66, '#d9c49c')}${box(162, 38, 4, 78, '#b99f72')}${box(162, 124, 4, 66, '#b99f72')}
    ${box(238, 58, 62, 126, '#e9e0c8', 2)}${box(294, 58, 6, 126, '#c9bd9e')}
    ${shadow(54, 162, 22)}${oldMan(52, 161, 1.82)}
    <g transform="rotate(180 160 120)" opacity=".62"><g transform="translate(104 0) scale(-1 1)">${oldMan(52, 161, 1.82)}</g></g>
    ${shaft(62, 84, 258, 155.5)}${shaft(62, 157, 258, 84)}
    ${tag(52, 188, 'もの')}${tag(160, 210, 'ちいさな あな', 160, 121)}${tag(270, 204, 'さかさま')}${tag(94, 20, 'やのように まっすぐ')}`);

  add('shh-library', '320 240', 'エラトステネスは アレクサンドリアの おおきな としょかんの かんちょう だった', `
    ${sky('shh-library', 240, '#8cc3dc', '#e6f0e4')}${sun(30, 34)}${cloud(280, 32, 0.8)}
    ${box(0, 116, 320, 40, '#6aa7c4')}<path d="M8 128h22M284 124h24M270 138h18" stroke="#cde2e8" stroke-width="2" stroke-linecap="round"/><path d="M0 150H320V240H0Z" fill="#e3cd9c"/>
    <path d="M68 74L172 34L276 74Z" fill="#efe0bd"/><path d="M92 71L172 41L252 71Z" fill="#cdb585"/><circle cx="172" cy="59" r="7" fill="#efe0bd"/>
    ${box(68, 74, 208, 11, '#f6ebd0')}${box(68, 82, 208, 4, '#cdb585')}${box(80, 86, 184, 72, '#a98a62')}${box(156, 98, 32, 60, '#5f4a38')}
    ${[98, 130, 204, 236].map(x => `${box(x, 100, 14, 34, '#7a5f45')}<path d="M${x} 109h14M${x} 118h14M${x} 127h14" stroke="#e6d3a5" stroke-width="4" stroke-dasharray="3 1.500"/>`).join('')}
    ${[78, 112, 144, 188, 220, 254].map(x => `${box(x, 86, 12, 72, '#f8efd8')}${box(x + 8, 86, 4, 72, '#d6c194')}${box(x - 2, 86, 16, 4, '#f8efd8')}${box(x - 2, 154, 16, 4, '#e6d5ac')}`).join('')}
    ${box(62, 158, 220, 7, '#f6ebd0')}${box(54, 165, 236, 8, '#e0cda0')}${box(46, 173, 252, 8, '#cdb585')}
    ${palm(306, 184, 1.1)}
    ${shadow(46, 212, 26)}${robe(42, 212, 1.75, '#f4ecd8', '#d5c6a2', { hair: '#8d857a', beard: '#a39b8f', belt: '#4f7fa8' })}
    ${box(53, 172, 11, 30, '#f0dfb4', 5)}${box(53, 184, 11, 4, '#c9634e')}<ellipse cx="58.500" cy="173" rx="5.500" ry="2.500" fill="#cba66b"/><circle cx="57.500" cy="191" r="3.200" fill="#f3cfae"/>
    ${tag(58, 226, 'エラトステネス')}${tag(196, 203, 'アレクサンドリアの としょかん', null, null, 13)}${T(196, 230, 'きげんぜん 3せいき', 13)}`);

  // いど：太陽は ま上
  const mud = (x, y, w, h) => `${box(x, y, w, h, '#e6c795')}${box(x + w * 0.7, y, w * 0.3, h, '#cda771')}${box(x - 3, y, w + 6, 6, '#f0d8ad')}${box(x + 9, y + h - 20, 11, 20, '#7a5638')}${box(x + w * 0.5, y + 13, 7, 8, '#7a5638')}`;
  add('shh-well', '320 252', 'シエネの いどでは、げしの しょうごに たいようの ひかりが そこまで とどき、かげが できなかった', `
    ${sky('shh-well', 252, '#7fbddb', '#f3ead0', 0.45)}${sun(160, 24, 15)}
    <path d="M0 112Q80 96 160 108T320 100V252H0Z" fill="#edd6a5"/>
    ${mud(14, 82, 50, 40)}${mud(244, 76, 58, 46)}${palm(88, 122, 0.95)}
    <rect y="122" width="320" height="130" fill="#cfa974"/><path d="M0 122H320V130H0Z" fill="#e6c78f"/><path d="M0 184Q80 178 160 186T320 182V252H0Z" fill="#b98f5e"/>
    ${[[30, 160], [84, 172], [60, 212], [262, 156], [296, 222], [240, 232], [20, 236]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="4" fill="#a67d50"/>`).join('')}
    ${box(118, 108, 84, 134, '#a39a8a')}${box(128, 108, 64, 124, '#fbeeb8')}
    <path d="M118 124h10M118 140h10M118 156h10M118 172h10M118 188h10M118 204h10M118 220h10M192 132h10M192 148h10M192 164h10M192 180h10M192 196h10M192 212h10" stroke="#837b6d" stroke-width="2"/>
    ${box(128, 210, 64, 22, '#8dc9de')}<ellipse cx="160" cy="210" rx="32" ry="5" fill="#f9edae"/>
    ${box(112, 102, 18, 10, '#c3baa9', 3)}${box(190, 102, 18, 10, '#c3baa9', 3)}
    ${line('M136 52V204M152 48V204M168 48V204M184 52V204', '#e9b93f', 2.4)}
    ${shadow(222, 134, 9, 3, 0.25)}${robe(222, 134, 1.05, '#f4ecd8', '#d5c6a2', { hair: '#4a3a30', belt: '#c9634e' })}
    ${tag(40, 60, 'シエネ', null, null, 13)}${tag(256, 30, 'げしの おひる', null, null, 13)}${tag(262, 194, 'そこまで あかるい', 186, 211, 11.5)}`);

  // 7.2ど は 本当の 角度。ぼう 130 → かげ 16.4
  add('shh-angle', '320 252', 'おなじ ときに アレクサンドリアでは ぼうに かげが でき、その かくどは やく 7.2ど だった', `
    ${sky('shh-angle', 252, '#7fbddb', '#eef0dc', 0.6)}${sun(124, 20, 15)}${cloud(284, 30, 0.7)}
    ${box(0, 126, 320, 40, '#6aa7c4')}<path d="M14 140h20M282 136h22M262 150h16" stroke="#cde2e8" stroke-width="2" stroke-linecap="round"/>
    ${[214, 228, 242, 256, 270].map(x => box(x, 116, 6, 24, '#f8efd8')).join('')}<path d="M206 116L245 100L284 116Z" fill="#efe0bd"/>${box(204, 138, 82, 6, '#e0cda0')}
    <path d="M0 158Q160 146 320 158V252H0Z" fill="#e9d3a2"/><path d="M0 206Q160 196 320 210V252H0Z" fill="#dcc18a"/>
    <path d="M126.500 201L132 196L148 199L146 204Z" fill="#6b5640" opacity=".75"/>
    ${box(126, 68, 6, 132, '#8a5c3a')}${box(126, 68, 2.6, 132, '#b98556')}
    ${line('M126.500 40L146.500 200', '#e08a3e', 2, 'stroke-dasharray="5 4"')}
    <path d="M131 130Q134 131 137.700 129.500" stroke="#c9634e" stroke-width="3" fill="none"/>
    ${shadow(60, 212, 22)}${robe(58, 212, 1.6, '#f4ecd8', '#d5c6a2', { hair: '#8d857a', beard: '#a39b8f', belt: '#4f7fa8' })}
    ${card(166, 58, 146, 42, T(239, 75, 'やく 7.2ど', 14, '#a84c39', 'middle', 700) + T(239, 92, '1しゅうの 50ぶんの1', 12))}
    <path d="M176 99L136 129" stroke="${INK}" stroke-width="1.300"/><circle cx="135" cy="130" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>
    ${tag(196, 190, 'かげ', 144, 201, 13)}${T(160, 238, 'アレクサンドリアの ぼう', 14)}`);

  // 地球の 中心 (104,216)、半径 136、角度は 20ど に 大きく
  add('shh-parallel', '320 252', 'たいようの ひかりは へいこうに とどく。だから ぼうの かげの かくどは、ちきゅうの ちゅうしんから みた ふたつの まちの かくどと おなじ', `
    ${sky('shh-parallel', 252, '#33507a', '#5f86a8')}
    <circle cx="104" cy="216" r="144" fill="#a9d3e2" opacity=".35"/><circle cx="104" cy="216" r="136" fill="#d3ab74"/><circle cx="104" cy="216" r="129" fill="#bf935f"/><circle cx="104" cy="216" r="96" fill="#cf8a5c"/><circle cx="104" cy="216" r="52" fill="#e2ab6c"/>
    <path d="M104 216V80A136 136 0 0 1 150.500 88.200Z" fill="#fff3cf" opacity=".5"/>
    ${line('M104 216V80M104 216L150.500 88.200', '#7a5638', 2)}
    <path d="M104 176A40 40 0 0 1 117.700 178.400" stroke="#b23f2c" stroke-width="4" fill="none"/>
    ${[14, 44, 74, 196, 226].map(x => line(`M${x} 6V${x < 50 ? (x < 20 ? 104 : 82) : x < 80 ? 74 : x < 200 ? 106 : 146}`)).join('')}
    ${line('M104 6V96M166.200 6V92')}
    ${box(98, 78, 12, 20, '#8c8373')}${box(100.5, 78, 7, 17, '#fbeeb8')}
    <path d="M150.500 88.200A136 136 0 0 1 166.200 95.100" stroke="#4a3b30" stroke-width="5" fill="none"/>
    ${line('M150.500 88.200L166.200 45', '#7a4a2c', 5)}
    <path d="M166.200 69A24 24 0 0 1 158 67.500" stroke="#b23f2c" stroke-width="4" fill="none"/>
    ${tag(48, 52, 'シエネ', 104, 78)}${tag(258, 72, 'アレクサンドリア', 152, 86)}${tag(254, 24, 'ひかりは へいこう')}
    ${tag(56, 196, 'ちゅうしん', 104, 216)}
    ${card(178, 146, 134, 48, T(245, 165, 'ぼうの かくど ＝', 12.5, '#a84c39', 'middle', 700) + T(245, 184, 'ちゅうしんの かくど', 12.5, '#a84c39', 'middle', 700))}
    ${T(222, 238, '（かくどは おおきく かいた）', 11.5, WHITE)}`);

  add('shh-calc', '320 236', 'まちの あいだ 5000スタディオンが 1しゅうの 50ぶんの1。だから ちきゅう 1しゅうは やく 25まん スタディオン', `
    ${wood(236)}<path d="M20 26H308V214H20Z" fill="#7d5636" opacity=".5"/><path d="M14 20H304V208H14Z" fill="#f0dfb4"/><path d="M14 60H304M14 98H304M14 136H304M14 174H304" stroke="#e4cd98" stroke-width="2"/>
    ${box(6, 14, 14, 200, '#d3b47c', 7)}${box(298, 14, 14, 200, '#d3b47c', 7)}${box(6, 14, 5, 200, '#e8cf9c', 2.5)}${box(298, 14, 5, 200, '#e8cf9c', 2.5)}
    <circle cx="98" cy="120" r="62" fill="#8dbcd0"/><path d="M58 96Q66 72 90 70Q104 80 92 92Q100 104 84 112Q88 134 72 142Q52 126 58 96ZM118 84Q142 78 152 100Q150 124 134 130Q118 118 122 104ZM98 150Q116 142 126 156Q112 176 98 172Z" fill="#8fb583"/><path d="M98 58A62 62 0 0 1 98 182A84 84 0 0 0 98 58Z" fill="#2f4766" opacity=".12"/>
    ${[...Array(50)].map((_, i) => `<path transform="rotate(${(i * 7.2).toFixed(1)} 98 120)" d="M98 58v-6" stroke="#8a6a44" stroke-width="1.400"/>`).join('')}
    <path d="M98 120V54A66 66 0 0 1 106.300 54.500Z" fill="#c9634e"/>
    ${tag(120, 37, '50ぶんの1', 102, 58)}${T(98, 200, 'ちきゅう', 13)}
    ${T(233, 80, '5000 スタディオン', 13.5)}${T(236, 106, '× 50', 16)}<path d="M178 117H290" stroke="#8a6a44" stroke-width="2" stroke-linecap="round"/>
    ${T(236, 143, '＝ やく 25まん', 16, '#a84c39', 'middle', 700)}${T(236, 165, 'スタディオン', 14, '#a84c39', 'middle', 700)}
    <path d="M268 206L306 172L311 177L274 211L264 215Z" fill="#8fa35c"/><path d="M268 206L264 215L274 211Z" fill="#4a3a30"/>`);

  // 数直線：1まんキロ = 95px、3まん = x50
  add('shh-stadion', '320 246', '1スタディオンの ながさは わかって いない。こたえは やく 3まん9000〜4まん7000キロ、ほんとうは やく 4まんキロ', `
    ${bg(246, '#b9dbe4')}${cloud(40, 24, 0.6)}<path d="M0 50Q160 30 320 50V92H0Z" fill="#d6c6a4"/><path d="M0 59Q160 39 320 59M0 68Q160 50 320 68M0 77Q160 61 320 77" stroke="#b9a67f" stroke-width="3" fill="none"/>
    ${box(0, 84, 320, 162, '#dba974')}<path d="M0 104H320" stroke="#f3dfb8" stroke-width="2.500"/>
    ${[[36, '#4f7fa8'], [70, '#5f9f7f']].map(([x, c]) => `${shadow(x, 104, 12, 2.5)}${person(x, 103, 0.95, { top: c, bottom: '#e9dcc0', arm: `<path d="M-6 -21L-11 -17L-8 -13M6 -21L11 -22L12 -27" stroke="#f3cfae" stroke-width="3" fill="none" stroke-linecap="round"/>` })}`).join('')}
    ${tag(212, 76, '1スタディオンの ながさは？', null, null, 12)}
    ${T(160, 126, 'ちきゅう 1しゅう（キロメートル）', 13)}
    ${box(24, 170, 278, 26, '#a67849', 3)}${box(24, 166, 278, 26, '#f0d9a6', 3)}
    ${box(135.5, 158, 76, 18, '#4f7fa8', 3)}${box(135.5, 158, 76, 6, '#7ba4c6', 3)}
    ${[...Array(21)].map((_, i) => `<path d="M${50 + i * 9.5} 192v${i % 10 ? -5 : -12}" stroke="#7a5638" stroke-width="${i % 10 ? 1 : 2}"/>`).join('')}
    <path d="M145 206V148" stroke="#c9634e" stroke-width="3"/><path d="M145 200l-5 9h10z" fill="#c9634e"/>
    ${T(50, 211, '3まん', 12.5)}${T(240, 211, '5まん', 12.5)}
    ${tag(233, 142, 'エラトステネスの こたえ', 200, 164, 12)}
    ${T(145, 222, 'ほんとう', 12.5, '#93371f', 'middle', 700)}${T(145, 238, 'やく 4まん', 12.5, '#93371f', 'middle', 700)}${T(248, 236, 'スタディオンで かわる', 11.5)}`);

  // ケプラーの 本。さし絵は 日食
  add('shh-kepler', '320 252', '1604ねん、ケプラーは ひかりの すすみかたで にっしょくや げっしょくを せつめいした', `
    ${bg(252, '#8f7a62')}${box(0, 0, 320, 104, '#a08a6e')}
    ${box(222, 10, 66, 74, '#6b4a30', 3)}${box(227, 15, 56, 64, '#2b3a63')}${moon(264, 34, 8)}${star(240, 30, 3)}${star(246, 60, 3)}<path d="M255 15V79M227 47H283" stroke="#6b4a30" stroke-width="3"/>
    ${box(22, 20, 74, 64, '#6b4a30', 2)}${[['#c9634e', 28], ['#5f9f7f', 38], ['#e5b844', 49], ['#4f7fa8', 58], ['#b0835a', 70], ['#8f5f8c', 81]].map(([c, x], i) => box(x, 28 + i % 3 * 3, 9, 50 - i % 3 * 3, c, 1)).join('')}
    <path d="M124 104Q126 74 146 70H174Q194 74 196 104Z" fill="#3d4450"/><path d="M138 74Q160 62 182 74Q184 82 160 84Q136 82 138 74Z" fill="${WHITE}"/><path d="M144 72l3 9M152 70l2 12M160 70v13M168 70l-2 12M176 72l-3 9" stroke="#d9d5ca" stroke-width="1.500"/>
    <circle cx="160" cy="52" r="20" fill="#f3cfae"/><path d="M139 51Q136 26 160 26T181 51Q176 38 160 38T139 51Z" fill="#5a4334"/><path d="M147 60Q148 80 160 80T173 60Q167 63 160 63T147 60Z" fill="#6b5140"/><path d="M155 67Q160 70 165 67" stroke="#f3cfae" stroke-width="1.800" fill="none" stroke-linecap="round"/><circle cx="153" cy="52" r="2.200" fill="${INK}"/><circle cx="167" cy="52" r="2.200" fill="${INK}"/><circle cx="147" cy="58" r="3" fill="#e3aab2"/><circle cx="173" cy="58" r="3" fill="#e3aab2"/>
    ${box(0, 98, 320, 154, '#a9774c')}${box(0, 98, 320, 5, '#c08f5f')}
    <path d="M12 108H308V222H12Z" fill="#7d4a34"/><path d="M18 104Q90 98 160 108Q230 98 302 104V214Q230 208 160 218Q90 208 18 214Z" fill="#f4e8ca"/><path d="M160 108Q190 101 206 102V212Q190 211 160 218Z" fill="#c9b689" opacity=".35"/>
    ${box(28, 114, 264, 66, '#2f3f68', 3)}
    <circle cx="66" cy="147" r="33" fill="#f2cf6b" opacity=".25"/><circle cx="66" cy="147" r="26" fill="#f2cf6b"/>
    <path d="M178 140L242 121V173L178 154Z" fill="#141c36" opacity=".45"/><path d="M178 140L222 146V148L178 154Z" fill="#0c1226"/>
    ${line('M66 121L178 140L222 147M66 173L178 154L222 147', RAY, 1.5)}${line('M66 173L178 140L240 121.700M66 121L178 154L240 172.300', '#e09d62', 1.3)}
    <circle cx="178" cy="147" r="7" fill="#8d8a84"/><path d="M178 140A7 7 0 0 0 178 154Z" fill="#dcd6c6"/>
    <circle cx="242" cy="147" r="21" fill="#5d93bd"/><path d="M232 133Q246 128 252 138Q246 148 236 144ZM242 152Q256 148 258 156Q250 166 242 162Z" fill="#8fb583"/><path d="M242 126A21 21 0 0 1 242 168A32 32 0 0 0 242 126Z" fill="#1e2b4c" opacity=".5"/><ellipse cx="222.500" cy="147" rx="2.500" ry="5" fill="#0c1226" opacity=".7"/>
    ${T(66, 197, 'たいよう', 13)}${T(178, 197, 'つき', 13)}${T(242, 197, 'ちきゅう', 13)}${T(160, 243, '1604ねん ケプラーの ほん', 14, WHITE)}`);

  // ランプ（はば 28）→ 玉 → つくえ
  add('shh-penumbra-word', '320 248', 'ペナンブラ（はんえい）は、ラテンごの「ほとんど」と「かげ」を あわせた ことば', `
    ${bg(248, '#d9cdb8')}${box(0, 84, 320, 164, '#c99f70')}${box(0, 84, 320, 4, '#dcb688')}
    <path d="M146 20L60 124Q160 160 260 124L174 20Z" fill="#fff3cf" opacity=".5"/>
    ${box(157, 0, 6, 10, '#5d6c75')}<path d="M144 8H176L190 22H130Z" fill="#4f7fa8"/><path d="M160 8H176L190 22H160Z" fill="#3f698d"/><ellipse cx="160" cy="22" rx="15" ry="4.500" fill="#fff0b0"/>
    <ellipse cx="160" cy="122" rx="60" ry="20" fill="#5a4334" opacity=".3"/><ellipse cx="160" cy="122" rx="52" ry="17" fill="#5a4334" opacity=".12"/><ellipse cx="160" cy="122" rx="21" ry="7.500" fill="#33291f" opacity=".85"/>
    <path d="M160 22V50" stroke="#7a6a55" stroke-width="1.200"/><circle cx="160" cy="65" r="16" fill="#c9634e"/><circle cx="154" cy="58" r="6" fill="#e09a86"/><path d="M144.500 69A16 16 0 0 0 175.500 69Q160 78 144.500 69Z" fill="#a84c39"/>
    ${tag(272, 100, 'はんえい', 206, 119, 13)}${tag(48, 100, 'ほんえい', 152, 122, 13)}
    ${card(20, 158, 118, 44, T(79, 177, 'パエネ', 14, '', 'middle', 700) + T(79, 194, 'ほとんど', 12.5))}${card(182, 158, 118, 44, T(241, 177, 'アンブラ', 14, '', 'middle', 700) + T(241, 194, 'かげ', 12.5))}
    ${T(160, 187, '＋', 20, '', 'middle', 700)}${T(160, 229, '＝ ペナンブラ（はんえい）', 15, '', 'middle', 700)}`);

  // 年表：古い 順
  const rows = [
    ['3500ねんまえ', 'エジプトで ひどけい', '#f0dcae', `<path d="M12 42H64V46H12Z" fill="#a08a6e"/><ellipse cx="38" cy="40" rx="24" ry="7" fill="#d2c3a2"/><path d="M36 40L54 43L52 45Z" fill="#6b5640"/>${box(35, 14, 4, 27, '#8a5c3a')}${sun(16, 14, 6)}`],
    ['まえ6せいき', 'ターレスの いいつたえ（ピラミッド）', '#e9d09a', `<path d="M36 44L66 44L52 38Z" fill="#8a6a44" opacity=".6"/><path d="M34 12L10 44H42Z" fill="#f8e3ae"/><path d="M34 12L42 44L56 40Z" fill="#c79c5c"/>`],
    ['まえ4〜3せいき', 'ぼっかが かげの ぶんを かく', '#d8d3a4', `${[14, 24, 34, 44, 54].map(x => box(x, 9, 8, 35, '#c9a764', 1) + `<path d="M${x + 4} 20v4M${x + 4} 28v3" stroke="#5a4334" stroke-width="2"/>`).join('')}<path d="M12 14H64M12 38H64" stroke="#a84c39" stroke-width="2"/>`],
    ['まえ3せいき', 'エラトステネス かげで ちきゅう 1しゅう', '#bdd3cf', `<circle cx="38" cy="29" r="17" fill="#5d93bd"/><path d="M26 24Q36 14 42 24Q36 34 30 34ZM42 34Q52 28 52 36Q46 44 42 40Z" fill="#8fb583"/><path d="M38 29V7L41 7.200Z" fill="#c9634e" stroke="#c9634e" stroke-width="1.500"/>`],
    ['1604ねん', 'ケプラー「はんえい」', '#a9bed2', `${box(10, 8, 56, 38, '#2f3f68', 3)}<circle cx="22" cy="27" r="8" fill="#f2cf6b"/><path d="M40 24L56 19V35L40 30Z" fill="#0c1226" opacity=".6"/><circle cx="40" cy="27" r="3.500" fill="#cfc9ba"/><circle cx="57" cy="27" r="6" fill="#6aa7c4"/>`],
    ['1684ねんごろ', 'しぶかわはるみ かげで こよみ', '#a9c79a', `<path d="M18 46L68 46L66 42H22Z" fill="#a39a8a"/>${box(18, 10, 5, 36, '#8a5c3a')}<path d="M23 46L46 46L46 43.500L23 43Z" fill="${INK}" opacity=".7"/><path d="M42 12H64V34H42Z" fill="${WHITE}"/><path d="M47 16v14M53 16v14M59 16v14" stroke="#5a4334" stroke-width="1.600" stroke-dasharray="3 1.500"/>`]];
  add('shh-timeline', '320 330', 'かげの しくみを すこしずつ わかって きた ひとたちの ねんぴょう', `
    ${rows.map(([y, t, c, p], i) => `${box(0, i * 55, 320, 55, c)}<g transform="translate(6 ${i * 55 + 1})">${p}</g>`).join('')}
    <path d="M84 28V302" stroke="${WHITE}" stroke-width="4"/>
    ${rows.map(([y, t], i) => `<circle cx="84" cy="${i * 55 + 28}" r="6" fill="#c9634e" stroke="${WHITE}" stroke-width="2.500"/>${T(97, i * 55 + 23, y, 13, '#93371f', 'start', 700)}${T(97, i * 55 + 42, t, i === 3 ? 11.5 : 12.5, '', 'start')}`).join('')}`);

  // せ 57.4 → かげ 57.4（45ど）と 96（31ど）
  add('shh-look-equal', '320 240', 'かげが せと おなじに なるのは たいようの たかさが 45どの とき。ふゆの おひるは たいようが ひくく、かげは せより ながい', `
    ${box(0, 0, 146, 240, '#b5dbe8')}${box(146, 0, 174, 240, '#d3e0e6')}
    <path d="M0 140Q70 122 146 136V240H0Z" fill="#a9c79a"/>${box(0, 160, 146, 80, '#93bb85')}<path d="M146 142Q230 126 320 140V240H146Z" fill="#d8c9a4"/>${box(146, 160, 174, 80, '#cdb98f')}
    ${tree(24, 158, 1.1)}<path d="M302 154V112M302 134L290 116M302 128L314 110M296 125L296 114" stroke="#8a6d55" stroke-width="3" stroke-linecap="round" fill="none"/>
    ${sun(20, 73, 11)}${sun(164, 99, 10)}
    ${cast(66, 176, 1.4, 57.4, 0, 0, 0.32)}${cast(196, 176, 1.4, 96, 0, 0, 0.32)}
    ${line('M33 85.600L123.400 176', '#e08a3e', 1.8, 'stroke-dasharray="5 4"')}${line('M179 108.500L292 176', '#e08a3e', 1.8, 'stroke-dasharray="5 4"')}
    ${person(66, 176, 1.4, KID)}${person(196, 176, 1.4, { ...KID, top: '#4f7fa8', bottom: '#5a4334' })}<path d="M187 141Q196 146 205 141V146Q196 150 187 146Z" fill="#e5b844"/><path d="M200 146h5v12h-5z" fill="#d1a236"/>
    <path d="M146 0V240" stroke="${WHITE}" stroke-width="3"/>
    ${tag(160, 22, 'たいようは みない', null, null, 14)}
    ${T(73, 206, 'たいよう 45ど', 13)}${T(73, 226, 'かげ＝せ', 13)}${T(233, 206, 'ふゆの おひる（やく 31ど）', 12.5)}${T(233, 226, 'かげは せより ながい', 13)}`);

  // ポール 132 → 145、子 44 → 48（同じ 比）
  add('shh-look-ratio', '320 244', 'こうえんの ポールと じぶんの かげを ならべて、なんばいか くらべる', `
    ${sky('shh-look-ratio', 244, '#8cc8e0', '#e4f1ec')}${cloud(96, 76, 0.8)}${cloud(286, 60, 0.7)}
    <path d="M0 132Q80 112 170 126T320 118V244H0Z" fill="#a9c79a"/>${box(0, 152, 320, 92, '#8fbf82')}
    ${tree(130, 146, 1.2)}${tree(302, 146, 1.4)}
    ${box(196, 104, 5, 46, '#c9634e')}${box(268, 104, 5, 46, '#c9634e')}${box(194, 101, 81, 5, '#d98472', 2)}<path d="M216 105V138M232 105V138M242 105V134M258 105V134" stroke="#6f7c84" stroke-width="1.500"/>${box(213, 137, 22, 4, '#e5b844', 1)}${box(239, 133, 22, 4, '#e5b844', 1)}
    <path d="M32 174H177V179H32Z" fill="#2f4a38" opacity=".6"/><circle cx="178" cy="176.500" r="4" fill="#2f4a38" opacity=".6"/>
    ${box(29, 46, 6, 132, '#dfe4e4')}${box(32.5, 46, 2.5, 132, '#9aa7ac')}<circle cx="32" cy="43" r="5" fill="#e5b844"/><ellipse cx="32" cy="178" rx="9" ry="3" fill="#7d8d96"/>
    ${cast(236, 178, 1.07, 48, 0, 0, 0.34, '#2f4a38', 0.6)}${person(236, 178, 1.07, KID)}
    ${tag(80, 48, 'ポール', 34, 62, 13)}${tag(104, 204, 'ポールの かげ', 104, 176.5, 13)}${tag(252, 204, 'じぶんの かげ', 260, 178, 13)}
    ${tag(202, 26, 'なんばい かな？', null, null, 15)}`);

  // ---------- かげの ことば ----------
  add('shw-manyo-light', '320 240', 'まんようしゅうの「わたる ひの かげ」は、そらを わたる たいようの ひかりの こと', `
    ${sky('shw-manyo-light', 240, '#86c2dc', '#f8ecc8')}
    <path d="M10 134Q160 -34 310 134" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="6 6" fill="none"/>
    <circle cx="52" cy="93" r="12" fill="#f2cf6b" opacity=".55"/><path d="M160 50L46 170H274Z" fill="#fff0b4" opacity=".5"/><path d="M160 50L104 180H216Z" fill="#fff0b4" opacity=".6"/>${sun(160, 52, 15)}${arrow(262, 86, 128, 14, '#e08a3e', 7)}
    <path d="M0 146Q44 108 94 140Q140 112 190 142Q246 104 320 140V240H0Z" fill="#8fb39a"/><path d="M0 168Q80 148 170 162T320 158V240H0Z" fill="#a9c784"/><path d="M0 196Q120 182 320 192V240H0Z" fill="#8fb36c"/>
    <path d="M196 156H262V178H196Z" fill="#e6d3a5"/><path d="M186 158L204 136H254L272 158Z" fill="#a98256"/><path d="M229 136H254L272 158H229Z" fill="#8a6844"/>${box(222, 162, 14, 16, '#7a5638')}
    ${shadow(98, 196, 15)}${robe(98, 196, 1.1, '#e8dcc0', '#cbb98e', { hair: '#3f322b', belt: '#c9634e' })}${shadow(124, 197, 14)}${robe(124, 197, 1, '#d98472', '#b9604f', { hair: '#3f322b', long: true, belt: '#efd9a4' })}
    ${tag(160, 16, 'まんようしゅう（8せいき）', null, null, 12.5)}${T(160, 226, 'わたる ひの かげ ＝ たいようの ひかり', 14)}`);

  add('shw-nippo', '320 240', '1603〜1604ねんの にっぽじしょも カゲを「たいよう、つきなどの ひかり」と やくして いる', `
    ${wood(240)}
    <path d="M46 42H282V196H46Z" fill="#6b4330" opacity=".55"/><path d="M38 36H282V190H38Z" fill="#8a4a38"/><path d="M44 30Q104 22 160 34Q216 22 276 30V180Q216 172 160 184Q104 172 44 180Z" fill="#f6ebcf"/><path d="M160 34Q190 24 204 25V174Q188 174 160 184ZM160 34Q146 30 138 29V177Q150 179 160 184Z" fill="#c9b689" opacity=".35"/>
    <path d="M58 48H142M58 56H130M58 132H144M58 140H134M58 148H142M58 156H120M178 48H262M178 56H250M178 148H262M178 156H246" stroke="#d3c19a" stroke-width="2.500" stroke-linecap="round"/>
    ${T(100, 92, 'Cague', 22, '#93371f', 'middle', 700)}${T(100, 114, '（カゲ）', 14)}
    ${sun(196, 76, 10)}<path d="M247 66A11 11 0 1 0 253 84A9 9 0 0 1 247 66Z" fill="#d9b34e"/>
    ${T(218, 108, 'たいよう、', 14)}${T(216, 126, 'つきなどの ひかり', 12.5)}
    <path d="M300 60Q318 84 296 128L286 168L284 167L290 126Q280 92 300 60Z" fill="${WHITE}"/><path d="M301 64Q304 96 285 168" stroke="#c4bba8" stroke-width="1.500" fill="none"/>
    ${T(160, 222, 'にっぽじしょ（1603〜1604ねん）', 15, WHITE)}`);

  add('shw-light-words', '320 250', 'つきかげ、ほしかげ、ほかげ、あさひかげ、ゆうひかげ。どれも その ひかりの こと', `
    ${bg(250, '#e8d3a6')}
    ${box(0, 0, 105, 104, '#2f3d68')}<path d="M52 36L16 104H88Z" fill="#f6ecc4" opacity=".25"/>${moon(52, 34, 14)}<path d="M0 84Q50 70 105 82V104H0Z" fill="#24304f"/>
    ${box(108, 0, 104, 104, '#1f2748')}${star(160, 32, 12)}${star(130, 22, 7)}${star(190, 24, 8)}${star(140, 52, 6)}${star(184, 54, 7)}<path d="M108 92Q150 72 212 88V104H108Z" fill="#161c36"/>
    ${box(215, 0, 105, 104, '#6b4a3c')}<circle cx="268" cy="42" r="38" fill="#f2cf6b" opacity=".2"/>${flame(268, 54, 1.5)}${box(264, 54, 8, 20, '#f4ead2')}${box(252, 73, 32, 5, '#3d4450', 2)}
    ${box(0, 107, 158, 100, '#f3d9b8')}<circle cx="79" cy="164" r="38" fill="#fff0b4" opacity=".6"/><path d="M79 110V128M37 127L48 138M121 127L110 138M22 160H36M136 160H122" stroke="#f2cf6b" stroke-width="4" stroke-linecap="round"/><circle cx="79" cy="164" r="23" fill="#f2c25a"/>${box(0, 166, 158, 41, '#6aa7c4')}<path d="M62 172H96M68 179H90" stroke="#f9e6a4" stroke-width="3" stroke-linecap="round"/>
    ${box(161, 107, 159, 100, '#e59a6a')}${box(161, 107, 159, 26, '#c97a72')}<circle cx="240" cy="152" r="34" fill="#f6c08a" opacity=".6"/><circle cx="240" cy="152" r="20" fill="#dd5f3c"/><path d="M161 176L198 146L228 170L262 150L320 178V207H161Z" fill="#6a4a5c"/><path d="M178 126l5 -3l5 3l5 -3l5 3M206 118l4 -2.500l4 2.500l4 -2.500l4 2.500" stroke="#5a3f4c" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${tag(52, 90, 'つきかげ', null, null, 13)}${tag(160, 90, 'ほしかげ', null, null, 13)}${tag(268, 90, 'ほかげ', null, null, 13)}${tag(79, 193, 'あさひかげ', null, null, 13)}${tag(240, 193, 'ゆうひかげ', null, null, 13)}
    ${T(160, 234, 'どれも「ひかり」の いみ', 15)}`);

  add('shw-three-meanings', '320 240', '「かげ」の いみは、ひかり → ひかりで みえる すがた → ひかりを さえぎった くろい かたち の じゅんに ひろがった', `
    ${bg(240, '#d9b98c')}
    ${box(6, 40, 98, 122, '#2f3d68', 8)}<path d="M55 78L20 162H90Z" fill="#f6ecc4" opacity=".28"/><path d="M6 142Q55 130 104 140V154Q104 162 96 162H14Q6 162 6 154Z" fill="#3f5a5c"/>${moon(55, 72, 16)}${star(24, 58, 4)}${star(88, 60, 4)}${star(28, 96, 3)}
    ${box(111, 40, 98, 122, '#cfe6e4', 8)}<path d="M111 94H209V108H111Z" fill="#8fb583"/><path d="M111 104H209V154Q209 162 201 162H119Q111 162 111 154Z" fill="#7db3cc"/>${person(160, 105, 1.15, KID)}<g opacity=".5" transform="translate(0 210) scale(1 -1)">${person(160, 105, 1.15, KID)}</g><path d="M124 124h16M180 132h18M146 142h26M128 150h12" stroke="#d8edf3" stroke-width="2" stroke-linecap="round"/>
    ${box(216, 40, 98, 122, '#f3e3bd', 8)}<path d="M216 112H314V154Q314 162 306 162H224Q216 162 216 154Z" fill="#dcb47e"/>${sun(232, 57, 8)}${cast(246, 128, 1.15, 52, 18, 0.7, -0.2)}${person(246, 129, 1.15, KID)}
    ${next(105, 100, '#c9634e')}${next(210, 100, '#c9634e')}
    ${tag(160, 22, 'いみが ひろがる', null, null, 14)}
    ${T(55, 183, 'ひかり', 14, '', 'middle', 700)}${T(160, 183, 'すがた', 14, '', 'middle', 700)}${T(265, 183, 'くろい かたち', 14, '', 'middle', 700)}
    ${T(55, 206, 'つきかげ', 12.5)}${T(160, 206, 'みずに うつる かげ', 11.5)}${T(160, 225, 'おもかげ', 12.5)}${T(265, 206, 'かげぼうし', 12.5)}`);

  // 池。水ぎわ y=128 で 上下に うつる
  const bank = `<path d="M0 74Q30 52 66 70Q110 44 158 66Q214 42 258 66Q290 52 320 66V128H0Z" fill="#7fb08f"/>${tree(36, 126, 2)}${tree(284, 126, 1.7, '#4a8a6b')}<path d="M0 116Q160 108 320 116V128H0Z" fill="#a9c784"/>${person(150, 126, 2, { top: '#c9634e', bottom: '#4f6f8c', long: true })}`;
  add('shw-water', '320 248', 'いけの みずに うつった すがたも「かげ」', `
    ${bg(248, '#cfe6ec')}${cloud(100, 26, 0.7)}${bank}
    ${box(0, 128, 320, 120, '#8fc0d2')}<g transform="translate(0 256) scale(1 -1)" opacity=".5">${bank}</g>
    ${box(0, 126, 320, 4, '#7a9a62')}
    <path d="M18 150h34M118 168h30M170 186h40M236 158h38M60 202h42M216 214h50M130 224h28" stroke="#dff0f4" stroke-width="2.400" stroke-linecap="round"/>
    <path d="M22 226q14 -9 28 0q-14 9 -28 0Z" fill="#6fa77a"/><path d="M54 236q12 -7 24 0q-12 7 -24 0Z" fill="#5f9f7f"/>
    ${card(212, 176, 102, 42, T(263, 193, 'みずに うつる', 13) + T(263, 210, 'すがたも かげ', 13))}
    <path d="M212 192L172 190" stroke="${INK}" stroke-width="1.300"/><circle cx="170" cy="190" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>`);

  add('shw-omokage', '320 244', 'おもかげは、こころに おもいうかべる ひとの かおや すがた', `
    ${bg(244, '#e6cdb4')}${box(0, 190, 320, 54, '#b98a5c')}${box(0, 186, 320, 5, '#f3e3cd')}
    ${box(16, 30, 74, 92, '#a67849', 3)}${box(22, 36, 62, 80, '#e59a6a')}<circle cx="46" cy="92" r="13" fill="#f2c25a"/><path d="M22 100Q50 88 84 98V116H22Z" fill="#7d6a72"/><path d="M53 36V116M22 76H84" stroke="#a67849" stroke-width="4"/>
    ${box(36, 140, 124, 58, '#5f9f7f', 14)}${box(26, 158, 20, 48, '#4a8a6b', 9)}${box(150, 158, 20, 48, '#4a8a6b', 9)}${box(42, 176, 112, 24, '#7fb58f', 7)}${box(36, 196, 124, 10, '#4a8a6b', 3)}${shadow(98, 212, 74, 5)}
    ${person(98, 212, 2, { top: '#6a98bd', bottom: '#4a5568' })}
    <circle cx="128" cy="126" r="5" fill="${WHITE}"/><circle cx="142" cy="113" r="8" fill="${WHITE}"/>
    <path d="M160 112C140 104 142 78 160 74C158 46 186 30 206 38C224 18 262 22 270 40C298 38 310 66 298 82C308 104 288 122 268 116C252 132 216 132 206 120C190 128 168 124 160 112Z" fill="${WHITE}"/>
    <circle cx="228" cy="76" r="37" fill="#f9e3d4"/>
    <g opacity=".9">${person(228, 122, 1.9, { hair: '#c6c1ba', top: '#c78a9e', legs: false })}<circle cx="228" cy="43" r="7" fill="#c6c1ba"/><path d="M218 64.500a5 5 0 1 0 9 0a5 5 0 1 0 -9 0M229 64.500a5 5 0 1 0 9 0a5 5 0 1 0 -9 0" fill="none" stroke="#a08a6e" stroke-width="1.200"/></g>
    ${tag(244, 148, 'おもかげ', null, null, 16)}${T(244, 176, 'こころに うかぶ すがた', 12.5)}`);

  // ゆうがたの うんどうじょう。光は 左の おくから
  add('shw-boshi', '320 240', 'ひかりを さえぎって できる くろい かたちが「かげぼうし」', `
    ${sky('shw-boshi', 240, '#e59a6a', '#f8dfae', 0.45)}<circle cx="40" cy="58" r="30" fill="#fff0b4" opacity=".5"/><circle cx="40" cy="58" r="18" fill="#f2c25a"/>
    ${box(190, 52, 130, 56, '#d9b79a')}${box(186, 48, 134, 6, '#a9775c')}${[202, 224, 246, 268, 290].map(x => box(x, 64, 14, 12, '#a98d8c') + box(x, 84, 14, 12, '#a98d8c')).join('')}
    <path d="M0 98Q30 84 62 98T130 98T190 100V112H0Z" fill="#a8865c"/>${box(0, 106, 320, 134, '#dcae74')}<path d="M0 106H320V112H0Z" fill="#e8c08a"/><path d="M0 200Q120 128 320 150" stroke="#f3dfb8" stroke-width="4" fill="none"/>
    ${cast(92, 148, 1.75, 170, 62, 1.1, -0.2, '#4a3328', 0.62)}
    ${person(92, 150, 1.75, KID)}
    ${card(166, 116, 146, 42, T(239, 133, 'ひかりを さえぎった', 12.5) + T(239, 150, 'くろい かたち', 12.5))}
    ${tag(96, 214, 'かげぼうし', 170, 180, 15)}`);

  // 影と 陰
  const kan = (x, y, s, r) => `<g class="lb">${box(x - 34, y, 68, 66, WHITE, 10)}${T(x, y + 14, r, 11.5)}${T(x, y + 57, s, 42, '', 'middle', 500)}</g>`;
  add('shw-kage-in', '320 262', '「影」は ひかりが さえぎられて できる くろい もの・ひかり・すがた。「陰」は ひかりの あたらない ところ', `
    ${box(0, 0, 160, 262, '#3b4669')}${box(160, 0, 160, 262, '#b5dbe8')}
    ${moon(136, 34, 12)}${box(10, 92, 140, 84, '#7a5638')}${box(15, 97, 130, 74, '#fbeec4')}
    <g fill="#5b4a40" opacity=".75"><g transform="translate(58 171) scale(1.55)">${SIL}</g><path d="M96 171Q94 152 106 150L104 141L110 145H116L122 141L120 154Q128 160 126 171ZM126 171Q138 168 134 156" /></g>
    <path d="M48 97V171M80 97V171M112 97V171M15 122H145M15 147H145" stroke="#8a6449" stroke-width="2"/><path d="M80 97V171" stroke="#7a5638" stroke-width="5"/>
    ${box(0, 176, 160, 86, '#cdbb98')}
    <path d="M160 140Q240 128 320 140V262H160Z" fill="#a9c784"/>${sun(296, 30, 12)}${box(160, 176, 160, 86, '#bfd29a')}
    <path d="M184 172Q214 158 272 164Q284 170 270 176Q230 182 192 179Q180 176 184 172Z" fill="#3f6a4a" opacity=".7"/>${bigTree(266, 170, 0.76)}
    ${person(234, 173, 1.02, { ...KID, arm: '<path d="M-6 -21L-4 -14M6 -21L4 -14" stroke="#b9553f" stroke-width="3.600" stroke-linecap="round"/><circle cx="-2" cy="-13.500" r="1.800" fill="#f3cfae"/><circle cx="2" cy="-13.500" r="1.800" fill="#f3cfae"/>' })}
    <path d="M160 0V262" stroke="${WHITE}" stroke-width="3"/>
    ${kan(68, 14, '影', 'かげ')}${kan(212, 14, '陰', 'かげ')}
    ${T(80, 196, 'くろい もの', 13, '', 'middle', 700)}${T(80, 213, 'ひかり・すがた', 13, '', 'middle', 700)}${T(80, 234, 'しょうじに 影', 12.5)}${T(80, 252, 'つき影', 12.5)}
    ${T(240, 196, 'ひかりの', 13, '', 'middle', 700)}${T(240, 213, 'あたらない ところ', 13, '', 'middle', 700)}${T(240, 234, 'こ陰で やすむ', 12.5)}${T(240, 252, 'ひ陰に はいる', 12.5)}`);

  // 太陽は 右上。かげは どれも 左へ
  add('shw-shape-place', '320 246', 'じめんに うつった くろい かたちは「影」、きの したの すずしい ばしょは「陰」', `
    ${sky('shw-shape-place', 246, '#86c2dc', '#e4f1e4')}${sun(292, 32, 16)}${cloud(196, 42, 0.8)}
    <path d="M0 122Q90 104 180 118T320 112V246H0Z" fill="#a9c784"/>${box(0, 146, 320, 100, '#c3d68e')}
    <path d="M0 158Q40 146 96 150Q136 154 130 166Q110 182 50 184Q20 186 0 182Z" fill="#3f6a4a" opacity=".62"/>
    ${bigTree(96, 160, 1.08)}
    ${box(24, 166, 48, 5, '#b98a5c', 1)}${box(24, 171, 48, 3, '#8a6449')}${box(28, 172, 4, 10, '#8a6449')}${box(64, 172, 4, 10, '#8a6449')}
    ${person(48, 181, 1.25, { top: '#6a98bd', bottom: '#4a5568', hair: '#4a3a30' })}
    ${cast(262, 172, 1.35, -74, 17, 0.9, 0.25, '#33402c', 0.62)}${person(262, 173, 1.35, KID)}
    ${tag(74, 216, 'ばしょ ＝ 陰', 88, 172, 15)}${tag(226, 216, 'かたち ＝ 影', 202, 186, 15)}`);

  add('shw-same-root', '320 250', '「影」の かげと「陰」の かげは、もとは おなじ ことば', `
    ${sky('shw-same-root', 250, '#a5d0de', '#f0ecd2')}${sun(160, 34, 14)}
    <path d="M0 172Q160 158 320 172V250H0Z" fill="#a9c784"/><path d="M0 184Q160 174 320 184V250H0Z" fill="#b98f5e"/><path d="M0 184Q160 174 320 184V190Q160 180 0 190Z" fill="#8fb36c"/>
    <path d="M150 186Q120 192 96 212M154 190Q144 206 130 222M166 190Q176 206 192 222M170 186Q200 192 226 212" stroke="#7a5638" stroke-width="7" stroke-linecap="round" fill="none"/>
    <path d="M138 192Q146 160 142 136Q124 116 84 96L92 84Q136 98 160 122Q184 98 228 84L236 96Q196 116 178 136Q174 160 182 192Q160 198 138 192Z" fill="#8a6449"/><path d="M162 122Q184 98 228 84L236 96Q196 116 178 136Q174 160 182 192Q174 195 165 195Q170 150 162 122Z" fill="#6f4e38"/>
    ${[78, 242].map(x => `<g fill="#4a8a6b"><circle cx="${x - 34}" cy="84" r="26"/><circle cx="${x + 34}" cy="84" r="26"/><circle cx="${x}" cy="94" r="28"/></g><g fill="#5f9f7f"><circle cx="${x - 24}" cy="58" r="28"/><circle cx="${x + 24}" cy="58" r="28"/><circle cx="${x}" cy="46" r="26"/></g>`).join('')}
    ${kan(78, 36, '影', 'かげ')}${kan(242, 36, '陰', 'かげ')}
    ${tag(160, 164, 'かげ', null, null, 17)}${T(160, 240, 'もとは おなじ ことば', 15)}`);

  // 左は 日なた、右は たてものの かげ
  const cat = (x, y, c, d) => `<g transform="translate(${x} ${y})"><path d="M-22 0Q-26 -16 -8 -17H10Q24 -16 22 0Z" fill="${c}"/><path d="M22 -2Q36 -2 34 -14" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-28 -24L-27 -33L-20 -28H-14L-7 -33L-6 -24Q-5 -10 -17 -10T-28 -24Z" fill="${c}"/><path d="M-2 -17L0 -10M6 -17L8 -10M-17 -28V-24" stroke="${d}" stroke-width="2.500" stroke-linecap="round"/><path d="M-24 -20q2 2 4 0M-14 -20q2 2 4 0" stroke="${INK}" stroke-width="1.200" fill="none" stroke-linecap="round"/><path d="M-18 -17h2l-1 1.500z" fill="#c9634e"/></g>`;
  const word = (x, k) => card(x - 48, 40, 96, 58, T(x, 55, 'ひかげ', 12) + T(x, 88, k, 32, '', 'middle', 500));
  add('shw-hikage', '320 250', '「日影」は たいようの ひかり、「日陰」は ひの あたらない ところ。よみは おなじ', `
    ${sky('shw-hikage', 250, '#86c2dc', '#f3efcf')}${sun(26, 26, 16)}
    <path d="M42 26L160 72V190L0 190V56Z" fill="#fff0b4" opacity=".45"/>
    ${box(160, 0, 160, 152, '#8f8d97')}${box(160, 0, 10, 152, '#e8d6b4')}<path d="M170 24H320M170 48H320M170 72H320M170 96H320M170 120H320" stroke="#807e89" stroke-width="2"/>
    ${box(0, 146, 320, 104, '#e6d29a')}<path d="M160 148H320V250H188Z" fill="#8d8878"/>
    <path d="M12 146q4 -16 8 0M20 146q6 -14 10 0" stroke="#6fa77a" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="16" cy="134" r="4" fill="#e5b844"/><circle cx="26" cy="137" r="4" fill="#c9634e"/>
    ${line('M20 54V112M33 52L46 116', '#e9b93f', 2.5)}
    <ellipse cx="86" cy="183" rx="38" ry="5" fill="#8a6a44" opacity=".35"/>${cat(80, 182, '#d9995e', '#b97740')}${cat(246, 182, '#5f5d68', '#4a4853')}
    ${word(106, '日影')}${word(246, '日陰')}
    ${T(84, 214, 'たいようの ひかり', 14)}${T(252, 212, 'ひの あたらない', 14, WHITE)}${T(252, 232, 'ところ', 14, WHITE)}`);
})();
