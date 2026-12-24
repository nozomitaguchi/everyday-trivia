// 場面の図 home189：れいぞうこの ことば（fw-）・れいばい（fr2-）・せいでんき（sb-）
// とくていフロン＝むらさき、だいたいフロン＝あお、イソブタン・シクロペンタン＝みどり。でんきは プラス＝あか、マイナス＝あお
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, person, add } = window.AHA_SCENE;
  const HOT = '#d2553c', COLD = '#4f8fc0', FOAM = '#efdfae', STEEL = '#b4c0c5', DARK = '#5d6c75';
  const TOK = '#8f83bf', DAI = '#6a98bd', ISO = '#4fa07b', SKIN = '#f3cfae';
  const lb = s => `<g class="lb">${s}</g>`;
  const t = (x, y, s, size = 12, c = '', a = 'middle', w = '') => lb(T(x, y, s, size, c, a, w));
  const ln = (d, c, w, o = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o}/>`;
  const ar = (x1, y1, x2, y2, c, w = 4) => arrow(x2, y2, +(Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI + 90).toFixed(1), +(Math.hypot(x2 - x1, y2 - y1) - w * 0.7).toFixed(1), c, w * 1.7);
  const tri = (x, y, r, c = WHITE) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 -4.500L4 3H-4Z" fill="${c}"/>`;
  const snow = (x, y, r = 6, c = COLD) => ln([0, 60, 120].map(a => { const p = a * Math.PI / 180, u = r * Math.cos(p), v = r * Math.sin(p); return `M${(x - u).toFixed(1)} ${(y - v).toFixed(1)}L${(x + u).toFixed(1)} ${(y + v).toFixed(1)}`; }).join(''), c, 1.8);
  const comp = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-13 10h26v3h-26z" fill="#3f4a50"/><path d="M-11 11V0Q-11 -10 0 -10T11 0V11Z" fill="#7b888d"/><path d="M4 -9.500Q11 -8 11 0V11H5Z" fill="#5f6d73"/><path d="M-11 2H11" stroke="#4d5a60" stroke-width="1.500"/><path d="M-7 -2Q-6 -6 -2 -7" stroke="#b5c0c4" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
  const box = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${STEEL}"/><rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" rx="5" fill="${FOAM}"/>`;
  const cav = (x, y, w, h, c = '#dff0f5') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}"/><path d="M${x + 1} ${y + 1}h${w - 2}v5h${2 - w}z" fill="${WHITE}" opacity=".75"/>`;
  const shelf = (x, y, w) => `<path d="M${x} ${y}h${w}" stroke="#a3c5d2" stroke-width="2.500"/>`;
  const front = (x, y, w, h, s = 0.56) => { const m = y + h * s; return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#f4f5f0"/><path d="M${x + w - 9} ${y}h3q6 0 6 6v${h - 12}q0 6 -6 6h-3z" fill="#d6d9d3"/><path d="M${x} ${m}h${w}" stroke="#aab2b0" stroke-width="2"/><path d="M${x + 9} ${m - h * .24}v${h * .17}M${x + 9} ${m + 9}v${h * .13}" stroke="#87969c" stroke-width="4" stroke-linecap="round"/>`; };
  const milk = (x, y) => `<path d="M${x} ${y}v-13l3 -4v-4h6v4l3 4v13z" fill="${WHITE}"/><path d="M${x} ${y - 10}h12v6h-12z" fill="#6a98bd"/><path d="M${x + 3} ${y - 22}h6v3h-6z" fill="#4f7fa8"/>`;
  const veg = (x, y) => `<circle cx="${x}" cy="${y - 6}" r="6" fill="#d2604a"/><path d="M${x - 3} ${y - 11}q3 -3 6 0q-3 3 -6 0z" fill="#5f9f5f"/><circle cx="${x + 15}" cy="${y - 7}" r="7" fill="#8dbb6f"/>`;
  const butter = (x, y, w = 18) => `<path d="M${x} ${y - 11}h${w}v11h${-w}z" fill="#e5b844"/><path d="M${x} ${y - 11}h${w}v3.500h${-w}z" fill="#f2d57c"/>`;
  const ice = (x, y) => `<path d="M${x} ${y - 9}h10v9h-10z" fill="#b3d9ea"/><path d="M${x} ${y - 9}l3 -3h10l-3 3z" fill="#eef8fb"/><path d="M${x + 10} ${y - 9}l3 -3v9l-3 3z" fill="#83b7d2"/>`;
  const arms = (top, l, skin = '#f3cfae') => l.map(([a, b, c, d]) => `<path d="M${a} ${b}L${c} ${d}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/><circle cx="${c}" cy="${d}" r="1.900" fill="${skin}"/>`).join('');
  const card = (x, y, w, h, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${WHITE}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const bubbles = (x, y, w, h, s = 11) => { let d = ''; for (let j = 0; j * s < h - 5; j++) for (let i = 0; i * s < w - 5; i++) { const r = 2.2 + ((i * 7 + j * 5) % 3) * .7; d += `<circle cx="${(x + 5.5 + i * s + (j % 2) * 2).toFixed(1)}" cy="${y + 6 + j * s}" r="${r}"/>`; } return `<g fill="#fff8df">${d}</g>`; };

  const fish = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0q12 -13 28 -4l9 -6v14l-9 -5q-15 8 -28 1z" fill="#6f8ea0"/><circle cx="${x + 6 * s}" cy="${y - 2.5 * s}" r="${1.2 * s}" fill="${WHITE}"/>`;
  // ガスの ボンベ。(x, y) は そこの まんなか、高さ 48*s
  const can = (x, y, s, c, d) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 -48h6v9h-6zM-8 -49h16v4h-16z" fill="#7b888d"/><path d="M-13 -2V-28Q-13 -39 0 -39T13 -28V-2Q13 0 11 0H-11Q-13 0 -13 -2Z" fill="${c}"/><path d="M4 -38.500Q13 -37 13 -28V-2Q13 0 11 0H6Z" fill="${d}"/><path d="M-8 -26V-10" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity=".5"/></g>`;
  const gas = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${+(x - r * .3).toFixed(1)}" cy="${+(y - r * .3).toFixed(1)}" r="${+(r * .35).toFixed(1)}" fill="${WHITE}" opacity=".5"/>`;
  const flame = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0C-9 0 -11 -9 -6 -15C-5 -12 -3 -11 -2 -12C-4 -18 0 -23 3 -25C2 -19 9 -15 9 -8C9 -3 5 0 0 0Z" fill="${HOT}"/><path d="M0 0C-5 0 -6 -5 -2 -10C-1 -7 5 -8 4.500 -4C4 -1 2 0 0 0Z" fill="#f2c65b"/></g>`;
  const cross = (x, y, r = 9) => `<path d="M${x - r} ${y - r}l${2 * r} ${2 * r}M${x + r} ${y - r}l${-2 * r} ${2 * r}" stroke="${WHITE}" stroke-width="8" stroke-linecap="round"/><path d="M${x - r} ${y - r}l${2 * r} ${2 * r}M${x + r} ${y - r}l${-2 * r} ${2 * r}" stroke="${HOT}" stroke-width="4.500" stroke-linecap="round"/>`;
  // ふきだし。(tx, ty) が しっぽの さき
  const say = (x, y, w, h, s, tx, ty, size = 15) => `<g class="lb"><path d="M${x + w / 2 - 8} ${y + h / 2}L${tx} ${ty}L${x + w / 2 + 8} ${y + h / 2}Z" fill="${WHITE}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${WHITE}"/>${T(x + w / 2, y + h / 2 + size * .36, s, size, '', 'middle', 700)}</g>`;

  // ========== ことば（fw-） ==========
  add('fw-fridge', '320 218', 'フリッジは 1920ねんだいに リフリジレーターを みじかく した ことば。はじめは フリグと かいた', `
    ${room(218, 172, '#dbe6e0', '#cda679')}
    ${shadow(66, 192, 48, 6)}<path d="M32 176h7v15h-7zM94 176h7v15h-7z" fill="#87969c"/><path d="M42 84V72Q42 62 66 62T90 72V84Z" fill="#8d9ca4"/><path d="M72 62Q90 63 90 72V84H76Z" fill="#6f7f87"/><path d="M48 72h36M48 78h36" stroke="#5d6c75" stroke-width="2"/><rect x="26" y="84" width="80" height="94" rx="5" fill="#f4f5f0"/><path d="M98 84h3q5 0 5 5v84q0 5 -5 5h-3z" fill="#d3d7d1"/><rect x="34" y="92" width="58" height="78" rx="3" fill="none" stroke="#cdd2cd" stroke-width="2"/><path d="M88 124v14" stroke="#a07c48" stroke-width="5" stroke-linecap="round"/><path d="M34 104h7M34 156h7" stroke="#a07c48" stroke-width="4"/>
    ${card(20, 12, 280, 36)}<rect x="87" y="16" width="74" height="28" rx="6" fill="#cfe3ec"/>${t(160, 38, 'リ<tspan style="fill:#2f6a9a">フリジ</tspan>レーター', 24, '', 'middle', 700)}
    ${ar(232, 54, 232, 80, '#c97f3e', 6)}${t(196, 72, 'みじかく', 12)}
    ${shadow(140, 196, 24, 4)}${person(140, 196, 2, { top: '#c9634e', bottom: '#5a4a5f', hair: '#6b4a35', arm: arms('#c9634e', [[-6, -21.5, -14, -25], [6, -21.5, 9, -13]]) })}
    ${say(182, 84, 124, 38, 'フリッジ', 168, 136, 22)}${tag(248, 140, '1920ねんだい', null, null, 13)}${tag(238, 196, 'はじめは フリグと かいた', null, null, 11.5)}`);

  add('fw-frigidaire', '320 226', 'フランスでは かいしゃの なまえ フリジデールが れいぞうこの いみで つかわれる。もとは ローマの おふろの つめたい へやの ことば。くだけた いいかたでは フリゴ', `
    <rect width="142" height="226" fill="#cbbfa8"/><path d="M0 0h142v34H0z" fill="#b8aa90"/><path d="M16 34h110v96H16z" fill="#a99b84"/><path d="M42 130V82Q42 54 71 54T100 82V130Z" fill="#8fa9b5"/><path d="M42 130V82Q42 54 71 54Q50 60 50 86V130Z" fill="#7b95a2"/>
    ${[8, 112].map(x => `<path d="M${x} 42h22v92h-22z" fill="#efe7d6"/><path d="M${x + 15} 42h7v92h-7z" fill="#cfc4ae"/><path d="M${x + 6} 44v88M${x + 11} 44v88" stroke="#d9cfba" stroke-width="1.500"/><path d="M${x - 4} 34h30v9h-30zM${x - 4} 130h30v8h-30z" fill="#f8f2e4"/>`).join('')}
    <path d="M0 138H142V226H0Z" fill="#e3d8c2"/><path d="M18 146H124L136 178H6Z" fill="#b8aa90"/><path d="M24 150H118L128 176H14Z" fill="#5fa3c6"/><path d="M36 158q8 -4 16 0t16 0M74 168q8 -4 16 0t16 0" stroke="#c5e4f0" stroke-width="2" fill="none" stroke-linecap="round"/>${snow(60, 100, 8, WHITE)}${snow(84, 118, 5, WHITE)}
    <g transform="translate(142 0)"><rect width="178" height="226" fill="#f3e2cd"/><rect y="180" width="178" height="46" fill="#c9a67c"/><rect y="176" width="178" height="5" fill="${WHITE}"/></g><rect x="140" width="5" height="226" fill="${WHITE}"/>
    <rect x="250" y="54" width="62" height="50" rx="3" fill="${WHITE}"/><rect x="254" y="58" width="54" height="42" fill="#b5d8e6"/><path d="M281 60Q280 82 270 100H276Q281 90 286 100H292Q282 82 281 60Z" fill="#8a7a68"/><path d="M276 83h10M273 91h16" stroke="#6f6152" stroke-width="2"/>
    ${shadow(204, 188, 38, 5)}${front(172, 76, 62, 112)}<path d="M182 73q2 -7 9 -7h26q7 0 9 7q-22 5 -44 0z" fill="#d99a55"/><path d="M193 67l4 6M203 67l4 6M213 67l4 6" stroke="#f3cf95" stroke-width="2.500" stroke-linecap="round"/>
    ${shadow(290, 212, 20, 4)}${person(290, 212, 1.6, { top: '#4f7fa8', bottom: '#6a5a4c', long: true, arm: arms('#4f7fa8', [[-6, -21.5, -14, -27], [6, -21.5, 9, -13]]) })}
    ${t(71, 22, 'もとは', 13)}${t(71, 196, 'ローマの おふろの', 12.5)}${t(71, 213, 'つめたい へや', 12.5)}
    ${ar(134, 122, 164, 122, '#c97f3e', 6)}${lb(`<rect x="150" y="6" width="164" height="42" rx="10" fill="${WHITE}"/>${T(232, 25, 'フリジデール', 16, '', 'middle', 700)}${T(232, 41, 'かいしゃの なまえ', 11.5)}`)}
    ${say(250, 109, 62, 26, 'フリゴ', 288, 145, 14)}${tag(206, 212, 'くだけた いいかた', null, null, 11.5)}`);

  {
    const Y = d => 100 - d * 5.6;   // おんどの めもり：1ど＝5.6
    const row = (cy, h, d, icon, n, v, more = '') => `${lb(`<path d="M46 ${Y(d)}L72 ${cy}" stroke="${INK}" stroke-width="1.300"/><circle cx="46" cy="${Y(d)}" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><rect x="60" y="${cy - h / 2}" width="252" height="${h}" rx="9" fill="${WHITE}"/><rect x="64" y="${cy - 14}" width="38" height="28" rx="6" fill="#bcd9e5"/>${T(108, cy - (more ? 8 : -4.5), n, 12.5, '', 'start')}${T(305, cy + (more ? 10 : 5), v, 13, '#2f6a9a', 'end', 700)}${more ? T(305, cy + 25, more, 11.5, '', 'end') : ''}`)}${icon}`;
    add('fw-temp-table', '320 250', 'おんどの ことば。れいぞうこは 10どいかが めやす、れいとうしょくひんは マイナス18どいか（ほうりつでは マイナス15どいか）、チルドは 0どくらい、パーシャルは マイナス3どくらい', `
      ${bg(250, '#f0dcc2')}<path d="M0 ${Y(10)}H320V250H0Z" fill="#dff0f5"/><path d="M0 74H320V250H0Z" fill="#c9e2ed"/><path d="M0 118H320V250H0Z" fill="#aed1e2"/><path d="M0 164H320V250H0Z" fill="#8fbcd6"/><path d="M0 74H320M0 118H320M0 164H320" stroke="#f2fafc" stroke-width="3"/>
      <rect x="26" y="14" width="20" height="214" rx="10" fill="${WHITE}"/><circle cx="36" cy="226" r="14" fill="${WHITE}"/><path d="M33.500 24h5V226h-5z" fill="#dbe4e6"/><path d="M33.500 ${Y(-18)}h5V226h-5z" fill="${COLD}"/><circle cx="36" cy="226" r="9.500" fill="${COLD}"/>
      <path d="${[10, 5, 0, -5, -10, -15].map(d => `M39 ${Y(d)}h7`).join('')}" stroke="#87969c" stroke-width="1.500"/>
      ${row(44, 34, 10, milk(77, 56), 'れいぞうこ', '10ど いか')}
      ${row(96, 34, 0, butter(72, 102, 22), 'チルド', '0ど くらい')}
      ${row(141, 34, -3, fish(67, 143, .85), 'パーシャル', 'マイナス3ど くらい')}
      ${row(204, 64, -18, ice(77, 210), 'れいとう しょくひん', 'マイナス18ど いか', 'ほうりつでは マイナス15ど いか')}`);
  }

  {
    const Y = d => 52 - d * 6;   // 0ど＝52、1ど＝6
    const bagp = (x, c, d) => `<path d="M${x} 92l4 -4h58l4 4v82l-4 4h-58l-4 -4z" fill="${c}"/><path d="M${x + 54} 88h8l4 4v82l-4 4h-8z" fill="${d}"/><path d="M${x + 3} 96h60M${x + 3} 170h60" stroke="${WHITE}" stroke-width="1.500" opacity=".6"/><ellipse cx="${x + 32}" cy="146" rx="24" ry="13" fill="${WHITE}"/>${[-13, 1, 14].map(k => `<path d="M${x + 32 + k - 8} 149q8 -15 16 0z" fill="#f0d9a8"/><path d="M${x + 32 + k - 5} 144q5 -5 10 0" stroke="#d8b678" stroke-width="1.500" fill="none"/>`).join('')}${snow(x + 32, 114, 9, WHITE)}`;
    const th = (x, d) => `<rect x="${x - 9}" y="34" width="18" height="150" rx="9" fill="${WHITE}"/><circle cx="${x}" cy="184" r="13" fill="${WHITE}"/><path d="M${x - 2.5} 42h5V184h-5z" fill="#dbe4e6"/><path d="M${x - 2.5} ${Y(d)}h5V184h-5z" fill="${COLD}"/><circle cx="${x}" cy="184" r="9" fill="${COLD}"/><path d="${[0, -5, -10, -15].map(k => `M${x + 3.5} ${Y(k)}h5.500`).join('')}" stroke="#87969c" stroke-width="1.500"/>`;
    add('fw-minus18', '320 232', 'れいとうしょくひんの おんど。ほうりつの きじゅんは マイナス15どいか、れいとうしょくひんきょうかいの きじゅんは それより ひくい マイナス18どいか', `
      ${bg(232, '#a9cbdc')}<path d="M0 0H320V12H0Z" fill="#d9ecf3"/><path d="M0 178H320V232H0Z" fill="#86b2ca"/><path d="M0 178H320V184H0Z" fill="#dceef5"/><path d="M0 12q10 14 20 0t24 0t20 0M236 12q10 12 22 0t26 0t36 0" fill="#eef8fb"/>
      ${shadow(108, 180, 38, 4)}${bagp(74, '#5f9fb0', '#4a8595')}${shadow(254, 180, 38, 4)}${bagp(220, '#c97a66', '#ad604e')}
      ${th(46, -15)}${th(192, -18)}
      <path d="M52 ${Y(-15)}H188" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="5 4"/>${ar(167, Y(-15), 167, Y(-18) + 3, HOT, 4)}
      ${lb(`${T(33, Y(0) + 4, '0ど', 12, '', 'end')}${T(179, Y(0) + 4, '0ど', 12, '', 'end')}`)}
      ${tag(108, 32, 'ほうりつ', null, null, 13)}${tag(254, 32, 'きょうかい', null, null, 13)}${tag(134, 74, 'もっと ひくく', 167, 144)}
      ${tag(82, 213, 'マイナス15ど いか', null, null, 13)}${tag(238, 213, 'マイナス18ど いか', null, null, 13)}`);
  }

  {
    const dr = (y, c, d, name, food, top, sub) => `<path d="M14 ${y}H306V${y + 88}H14z" fill="${d}"/><path d="M14 ${y}H306v10H14z" fill="#7fa9bf" opacity=".5"/><path d="M34 ${y + 22}H156L168 ${y + 52}H22Z" fill="${c}"/><path d="M34 ${y + 22}H156L159 ${y + 29}H31Z" fill="#9cc3d6"/>${food}<path d="M18 ${y + 48}H172V${y + 80}Q172 ${y + 84} 168 ${y + 84}H22Q18 ${y + 84} 18 ${y + 80}Z" fill="#f3f8f9"/><path d="M18 ${y + 78}H172v2q0 4 -4 4H22q-4 0 -4 -4z" fill="#c3d5dc"/><path d="M18 ${y + 48}H172v4H18z" fill="${WHITE}"/>${t(95, y + 71, name, 17, '#2f6a9a', 'middle', 700)}${lb(`<path d="M182 ${y + 58}l-9 7l9 7z" fill="${WHITE}"/><rect x="180" y="${y + 20}" width="122" height="56" rx="10" fill="${WHITE}"/>${T(241, y + 44, top, 13, '', 'middle', 700)}${T(241, y + 63, sub, sub.length > 7 ? 12 : 13, '', 'middle', top.includes('え') ? '' : 700)}`)}`;
    add('fw-chilled', '320 222', 'チルドは えいごで「ひやした」と いう いみ。パーシャルは パーシャル フリージングを みじかく した よびな', `
      ${bg(222, '#eef1ee')}<path d="M306 0h14v222h-14z" fill="#cfd6d4"/><path d="M0 0h6v222H0z" fill="${WHITE}"/>
      ${dr(14, '#dff0f5', '#b5d3e0', 'チルド', `<path d="M44 58h38v-16h-38z" fill="${WHITE}"/><path d="M48 46h30v8h-30z" fill="#e39a92"/>${butter(94, 58, 28)}<path d="M134 58l-2 -17h18l-2 17z" fill="${WHITE}"/><path d="M130 39h22v4h-22z" fill="#6a98bd"/>`, 'ひやした', 'と いう えいご')}
      ${dr(116, '#cbe2ed', '#9dc3d6', 'パーシャル', `${fish(42, 158, 1.2)}<path d="M98 163h48v-17h-48z" fill="${WHITE}"/><path d="M103 150h38v8h-38z" fill="#d2705f"/>${snow(30, 158, 4)}${snow(158, 156, 4)}`, 'パーシャル', 'フリージング')}
      ${tag(241, 206, 'みじかく した', null, null, 12)}`);
  }

  add('fridge-fw-look', '320 226', 'いえの たべものの ふくろで「ようれいぞう」「ようれいとう」「マイナス18どいかで ほぞん」の もじを さがす。れいぞうこの ひきだしの なまえも みる', `
    ${bg(226, '#e6e9da')}<path d="M0 20H226M0 62H226M0 104H226M50 0V146M116 0V146M182 0V146" stroke="#d3d8c6" stroke-width="2"/><path d="M0 146H320V226H0Z" fill="#cda679"/><path d="M0 146H320v7H0z" fill="#e6caa0"/>
    <rect x="224" y="6" width="100" height="200" rx="6" fill="#eef0ea"/><rect x="232" y="14" width="92" height="184" rx="3" fill="#bcd9e5"/><path d="M232 14h92v7h-92z" fill="${WHITE}"/>${shelf(232, 74, 92)}${milk(242, 73)}${veg(268, 73)}${butter(294, 73, 24)}<path d="M238 128l5 -26h81v26z" fill="#d6eaf2"/><path d="M250 122h26v-12h-26z" fill="${WHITE}"/><path d="M253 113h20v6h-20z" fill="#e39a92"/>${butter(286, 122, 26)}<path d="M234 124h90v38h-90z" fill="#f3f8f9"/><path d="M234 157h90v6h-90z" fill="#c3d5dc"/>${t(277, 148, 'チルド', 15, '#2f6a9a', 'middle', 700)}<path d="M234 170h90v24h-90z" fill="#d6eaf2"/>
    ${shadow(72, 193, 62, 6)}<path d="M12 48l5 -5h106l5 5v138l-5 5h-106l-5 -5z" fill="#4f7fa8"/><path d="M114 43h9l5 5v138l-5 5h-9z" fill="#3f6788"/><path d="M15 52h110M15 182h110" stroke="#a9c9de" stroke-width="2"/><rect x="20" y="60" width="96" height="26" rx="5" fill="${WHITE}"/>${t(68, 78, 'ようれいとう', 14, '#2f6a9a', 'middle', 700)}${t(68, 105, 'マイナス18ど', 12, '#fff')}${t(68, 121, 'いかで ほぞん', 12, '#fff')}<ellipse cx="68" cy="154" rx="42" ry="18" fill="${WHITE}"/>${[42, 60, 78, 94].map((x, i) => `<path d="M${x - 11} ${158 + i % 2 * 5}q11 -20 22 0z" fill="#f0d9a8"/><path d="M${x - 7} ${152 + i % 2 * 5}q7 -7 14 0" stroke="#d8b678" stroke-width="1.800" fill="none"/>`).join('')}
    ${shadow(178, 193, 42, 5)}<path d="M138 102l4 -4h72l4 4v86l-4 4h-72l-4 -4z" fill="#f1dcae"/><path d="M208 98h6l4 4v86l-4 4h-6z" fill="#d9bd82"/><rect x="142" y="106" width="68" height="24" rx="4" fill="${WHITE}"/>${t(176, 122, 'ようれいぞう', 11.5, '#a8583a', 'middle', 700)}${[0, 1, 2].map(i => `<path d="M148 ${146 + i * 11}q14 -9 28 0t28 0" stroke="${i % 2 ? '#e5b844' : '#fbf1cf'}" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}
    <g fill="none" stroke="#e58a3c" stroke-width="3"><ellipse cx="68" cy="73" rx="55" ry="19"/><ellipse cx="176" cy="118" rx="42" ry="18"/><ellipse cx="277" cy="143" rx="32" ry="16"/></g>
    ${tag(100, 20, 'もじを さがそう', null, null, 13)}${tag(256, 212, 'ひきだしの なまえ')}`);

  // ========== れいばい（fr2-） ==========
  add('fr2-isobutane', '320 226', 'いまの いえの れいぞうこの くだの なかを めぐる れいばいは、ほとんどが イソブタン という ガス', `
    ${room(226, 180, '#f3e3cc', '#c9a67c')}${shadow(94, 206, 76, 7)}${box(26, 14, 138, 192)}${cav(52, 40, 86, 118)}${shelf(52, 104, 86)}${shelf(52, 134, 86)}${milk(60, 103)}${veg(84, 103)}${butter(112, 103, 20)}<path d="M62 133h30v-6h-30z" fill="${WHITE}"/><path d="M65 127q12 -12 24 0z" fill="#e09d62"/>${veg(108, 133)}
    ${ln('M108 184H156V26H38V54H76V64H114V74H76V84H143V166H82V184', '#2f7a58', 8)}${ln('M108 184H156V26H38V54H76V64H114V74H76V84H143V166H82V184', '#7cc7a2', 4.5)}${comp(96, 184, 1.35)}
    ${tri(156, 130, 0, '#1f5f43')}${tri(95, 26, -90, '#1f5f43')}${tri(120, 166, -90, '#1f5f43')}${tri(110, 84, 90, '#1f5f43')}
    ${shadow(284, 208, 22, 4)}${person(284, 208, 1.7, { top: '#e5b844', long: true, arm: arms('#e5b844', [[-6, -21.5, -15, -26], [6, -21.5, 9, -13]]) })}
    ${lb(`<path d="M190 86L156 86" stroke="${INK}" stroke-width="1.300"/><circle cx="156" cy="86" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><rect x="180" y="58" width="128" height="58" rx="11" fill="${WHITE}"/>${T(244, 78, 'れいばい', 12)}${T(244, 102, 'イソブタン', 19, '#2e7a58', 'middle', 700)}`)}
    ${tag(244, 24, 'いまの いえの', null, null, 12)}${tag(216, 148, 'ほとんどが これ', null, null, 12)}`);

  add('fr2-tens-of-grams', '320 218', 'イソブタンは もえる ガスだが、つかう りょうは すうじゅうグラムくらいと すこしで、くだの なかに とじこめて ある', `
    ${bg(218, '#dde7de')}<rect y="156" width="320" height="62" fill="#cda679"/><rect y="156" width="320" height="6" fill="#e6caa0"/>
    ${shadow(230, 184, 62, 6)}<path d="M176 180L186 118H274L284 180Q284 184 280 184H180Q176 184 176 180Z" fill="#c9634e"/><path d="M262 118H274L284 180Q284 184 280 184H266Z" fill="#a84c39"/><circle cx="228" cy="152" r="27" fill="${WHITE}"/><path d="${[...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `M${(228 + 21 * Math.sin(a)).toFixed(1)} ${(152 - 21 * Math.cos(a)).toFixed(1)}L${(228 + 24 * Math.sin(a)).toFixed(1)} ${(152 - 24 * Math.cos(a)).toFixed(1)}`; }).join('')}" stroke="#87969c" stroke-width="2"/><path d="M228 152L234 134" stroke="${HOT}" stroke-width="3" stroke-linecap="round"/><circle cx="228" cy="152" r="3.500" fill="${INK}"/><path d="M224 106h12v14h-12z" fill="#87969c"/><path d="M170 98H290Q286 109 270 109H190Q174 109 170 98Z" fill="#dfe6e8"/><path d="M170 98H290l-1 3H171z" fill="${WHITE}"/>
    <circle cx="230" cy="80" r="19" fill="#eef8f4"/><circle cx="230" cy="80" r="16" fill="#cfe9dc"/>${gas(223, 76, 4.5, ISO)}${gas(236, 73, 4.5, ISO)}${gas(228, 88, 4.5, ISO)}${gas(239, 85, 4.5, ISO)}<path d="M225 57h10v7h-10z" fill="#a07c48"/>
    ${shadow(78, 186, 62, 5)}${ln('M60 170H26V62H130V88H54V114H130V170H98', '#b3835a', 16)}${ln('M60 170H26V62H130V88H54V114H130V170H98', '#e8f6ee', 10)}${[[26, 150], [26, 120], [26, 88], [44, 62], [76, 62], [108, 62], [116, 88], [84, 88], [58, 100], [84, 114], [114, 114], [130, 140]].map(p => gas(...p, 3.8, ISO)).join('')}${comp(79, 170, 1.7)}
    ${tag(78, 24, 'くだに とじこめる', 76, 62)}${tag(78, 206, 'もれない ように')}
    ${tag(226, 24, 'すうじゅうグラム くらい', null, null, 12)}${flame(284, 78, 1.1)}${tag(232, 202, 'もえる ガスを すこしだけ', null, null, 11.5)}`);

  {
    const R = [['とくてい フロン', 'シーエフシー12', '〜1995ねん', TOK, '#7468a3', '#e6dfe9', '#e3d6a8'], ['だいたい フロン', 'エイチエフシー134エー', '1993ねん〜', DAI, '#527fa5', '#dbe7ee', '#d5dfd8'], ['ノンフロン', 'イソブタン', '2002ねん〜', ISO, '#3a8362', '#dcebe0', '#f4f5f0']];
    const fr = (i, y) => [
      `<rect x="16" y="${y}" width="42" height="60" rx="7" fill="#c9b67c"/><path d="M50 ${y}h1q7 0 7 7v46q0 7 -7 7h-1z" fill="#a8955e"/><path d="M16 ${y + 18}h42" stroke="#a8955e" stroke-width="2"/><path d="M22 ${y + 7}v7M22 ${y + 23}v14" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`,
      `<rect x="16" y="${y}" width="42" height="60" rx="4" fill="#cfd8d6"/><path d="M51 ${y}h3q4 0 4 4v52q0 4 -4 4h-3z" fill="#a9b5b5"/><path d="M16 ${y + 28}h42M16 ${y + 43}h42" stroke="#94a2a4" stroke-width="2"/><path d="M22 ${y + 10}v12M30 ${y + 33}h14M30 ${y + 48}h14" stroke="#7b888d" stroke-width="3" stroke-linecap="round"/>`,
      `<rect x="14" y="${y}" width="46" height="60" rx="3" fill="#fbfbf7"/><path d="M54 ${y}h3q3 0 3 3v54q0 3 -3 3h-3z" fill="#d3d8d4"/><path d="M37 ${y}v32M14 ${y + 32}h46M14 ${y + 46}h46" stroke="#aeb8b7" stroke-width="2"/><path d="M33 ${y + 8}v14M41 ${y + 8}v14M29 ${y + 37}h16M29 ${y + 51}h16" stroke="#87969c" stroke-width="2.500" stroke-linecap="round"/>`][i];
    add('fr2-change-table', '320 252', 'れいばいの うつりかわり。むかしは シーエフシー12（とくていフロン）、1993ねんから エイチエフシー134エー（だいたいフロン）、2002ねんから イソブタン（ノンフロン）', `
      ${R.map(([n, g, yr, c, d, w], i) => { const y = i * 84; return `<rect y="${y}" width="320" height="84" fill="${w}"/><rect y="${y + 66}" width="320" height="18" fill="#c9a67c"/><rect y="${y + 63}" width="320" height="4" fill="${WHITE}"/>${shadow(52, y + 74, 42, 4)}${fr(i, y + 13)}${can(78, y + 75, 1.1, c, d)}${t(106, y + 28, n, 16, '', 'start', 700)}${t(106, y + 50, g, 12.5, '', 'start')}${lb(`<rect x="232" y="${y + 9}" width="82" height="22" rx="11" fill="${d}"/>${T(273, y + 25, yr, 13, '#fff', 'middle', 700)}`)}`; }).join('')}
      ${[84, 168].map(y => `<circle cx="273" cy="${y}" r="11" fill="${WHITE}"/><path d="M266 ${y - 3}h14l-7 8z" fill="#c97f3e" stroke="#c97f3e" stroke-width="2" stroke-linejoin="round"/>`).join('')}`);
  }

  // ぼう：1430 を 286 とすると、イソブタンは その 400ぶんの1 で 0.7
  add('fr2-gwp', '320 262', 'フロンを やめた わけ。とくていフロンは オゾンそうを こわし、だいたいフロンは ちきゅうを あたためる ちからが にさんかたんその 1430ばい。イソブタンは その やく400ぶんの1', `
    ${bg(262, '#38597c')}${[[26, 20], [40, 40], [292, 60], [306, 18], [14, 58]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.500" fill="${WHITE}"/>`).join('')}
    <circle cx="160" cy="420" r="342" fill="#5f8fb4"/><path d="M-20 129Q30 101 92 89M132 82.500Q142 82 150 82M196 83.500Q270 92 340 130" stroke="#bfe3ee" stroke-width="11" fill="none"/><circle cx="160" cy="420" r="322" fill="#a5cfe2"/>
    <circle cx="160" cy="420" r="292" fill="#6ea77f"/><path d="M0 172Q80 160 160 160T320 172V262H0Z" fill="#ecd9b4"/>
    ${[[106, 92], [122, 78], [174, 90], [185, 74], [112, 108], [178, 106]].map(p => gas(...p, 6, TOK)).join('')}${ar(142, 122, 126, 98, TOK, 4)}${ar(160, 122, 172, 102, TOK, 4)}
    ${tag(160, 24, 'とくていフロンは オゾンそうを こわす', null, null, 12.5)}${tag(262, 58, 'オゾンそう', 246, 92)}
    ${t(16, 181, 'ちきゅうを あたためる ちから', 13, '', 'start', 700)}
    <rect x="16" y="189" width="286" height="24" fill="${DAI}"/><rect x="16" y="189" width="286" height="7" fill="#8fb6d3"/>${t(24, 207, 'だいたいフロン　1430', 13.5, '#fff', 'start', 700)}
    <rect x="16" y="219" width="0.7" height="20" fill="#1f6b48"/><path d="M19 229l7 -5v10z" fill="${ISO}"/>${t(31, 234, 'イソブタン　その やく400ぶんの1', 13, '', 'start')}
    ${t(16, 254, 'にさんかたんそを 1と した とき', 11.5, '', 'start')}`);

  {
    const loop = (x, c, d) => ln(`M${x} 156H${x - 34}V62H${x + 34}V156Z`, d, 18) + ln(`M${x} 156H${x - 34}V62H${x + 34}V156Z`, '#eef6f4', 12);
    add('fr2-150g', '320 222', '1995ねんの れいぞうこは、だいたいフロンを 1だいに 150グラム いれて いた。いまの イソブタンは すうじゅうグラム', `
      <rect width="160" height="222" fill="#eadfca"/><rect x="160" width="160" height="222" fill="#dcebe0"/><rect y="172" width="320" height="50" fill="#c9a67c"/><rect y="169" width="320" height="4" fill="${WHITE}"/><rect x="158" width="4" height="222" fill="${WHITE}"/>
      ${shadow(80, 188, 52, 6)}<rect x="30" y="42" width="100" height="146" rx="6" fill="#cfd8d6"/><path d="M121 42h3q6 0 6 6v134q0 6 -6 6h-3z" fill="#a9b5b5"/><rect x="34" y="50" width="84" height="130" rx="4" fill="#e9efed"/>
      ${[[59, 72], [93, 72], [59, 106], [93, 106], [59, 140], [93, 140]].map(p => gas(...p, 14, DAI)).join('')}
      ${shadow(240, 188, 52, 6)}<rect x="190" y="42" width="100" height="146" rx="4" fill="#fbfbf7"/><path d="M281 42h5q4 0 4 4v138q0 4 -4 4h-5z" fill="#d3d8d4"/><rect x="194" y="50" width="84" height="130" rx="4" fill="#eaf3ee"/>
      ${gas(219, 140, 14, ISO)}${gas(253, 140, 14, ISO)}
      ${tag(80, 22, '1995ねん', null, null, 14)}${tag(240, 22, 'いま', null, null, 14)}${t(76, 170, 'だいたいフロン', 11.5)}${t(236, 170, 'イソブタン', 11.5)}${tag(80, 206, '1だいに 150グラム', null, null, 13)}${tag(240, 206, 'すうじゅうグラム', null, null, 13)}`);
  }

  add('fr2-2008', '320 222', '2008ねんからは、くにで つくる いえの れいぞうこに だいたいフロンを いれる りょうが 0に なった', `
    ${bg(222, '#d9e1df')}<path d="M0 34h320" stroke="#b7c4c4" stroke-width="6"/><path d="M40 0v34M120 0v34M200 0v34M280 0v34" stroke="#c5d0d0" stroke-width="5"/><rect y="180" width="320" height="42" fill="#b9ae98"/>
    <rect y="150" width="320" height="16" rx="3" fill="${DARK}"/><path d="M0 150h320v4H0z" fill="#8d9ca4"/>${[...Array(11)].map((_, i) => `<circle cx="${10 + i * 30}" cy="160" r="5" fill="#a9b5ba"/><circle cx="${10 + i * 30}" cy="160" r="1.800" fill="${DARK}"/>`).join('')}<path d="M26 166h8v22h-8zM150 166h8v22h-8zM280 166h8v22h-8z" fill="#4b5961"/>
    ${front(76, 64, 52, 86)}${front(256, 64, 52, 86)}
    ${ln('M34 104V78Q34 66 46 66H54Q64 66 64 78V126Q64 138 76 138', '#4a7396', 5)}${can(34, 150, 1.05, DAI, '#527fa5')}<path d="M73 132h8v12h-8z" fill="#3f4a50"/>
    ${ln('M190 104V84Q190 74 200 74T210 84V104', '#4a7396', 5)}<path d="M205 104h10v9h-10z" fill="#3f4a50"/>${can(190, 150, 1.05, DAI, '#527fa5')}${cross(190, 130, 11)}
    <path d="M145 88l9 9l-9 9z" fill="#c97f3e" stroke="#c97f3e" stroke-width="3" stroke-linejoin="round"/>
    ${t(282, 105, '0', 32, '#2e7a58', 'middle', 700)}
    ${tag(70, 46, 'まえ', null, null, 13)}${tag(238, 46, '2008ねんから', null, null, 13)}${tag(70, 178, 'だいたいフロン', 40, 140, 11.5)}${tag(236, 178, 'だいたいフロンは 0', null, null, 12)}${t(160, 212, 'くにで つくる いえの れいぞうこ', 13)}`);

  {
    const S = [[8, TOK, 'とくていフロン'], [112, DAI, 'だいたいフロン'], [216, ISO, 'シクロペンタン']];
    const block = (x, c) => { let b = ''; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const r = 6.2 + ((i * 5 + j * 3) % 3) * .9; b += `<circle cx="${x + 22 + i * 16.5}" cy="${74 + j * 21 + (i % 2) * 5}" r="${r}"/>`; } return `${shadow(x + 50, 156, 48, 5)}<path d="M${x + 4} 60l8 -9h84l-8 9z" fill="#f8edc8"/><path d="M${x + 4} 60l8 -9h6l-8 9z" fill="#dfe6e8"/><path d="M${x + 88} 60l8 -9v96l-8 9z" fill="#cfdadd"/><path d="M${x + 4} 60h84v96h-84z" fill="${FOAM}"/><path d="M${x + 4} 60h7v96h-7z" fill="#93a4ac"/><path d="M${x + 82} 60h6v96h-6z" fill="${WHITE}"/><g fill="${c}">${b}</g>`; };
    add('fr2-foam-gas', '320 216', 'かべの はっぽうウレタンを ふくらませる ガスも、とくていフロンから だいたいフロン、そして シクロペンタンへ かわった', `
      ${bg(216, '#e6dccb')}<rect y="140" width="320" height="76" fill="#b98f64"/><rect y="140" width="320" height="5" fill="#d3ac80"/>
      ${S.map(([x, c]) => block(x, c)).join('')}
      ${[108, 212].map(x => `<circle cx="${x}" cy="108" r="10" fill="${WHITE}"/>${next(x - 3, 108).replace(/7/g, '7')}`).join('')}
      ${S.map(([x, , n]) => tag(x + 48, 174, n, null, null, 11.5)).join('')}${tag(108, 24, 'あわの なかの ガス', 46.500, 79)}${t(160, 204, 'かべを ふくらませる ガス', 13)}`);
  }

  add('fr2-label', '320 236', 'れいぞうしつの ドアの うちがわの ひょうじの ラベルに、れいばいと だんねつ はっぽうガスの なまえ、もえる ガスを つかって いる ちゅういが かいて ある', `
    ${bg(236, '#c9d6d8')}<path d="M10 0H310V236H10Z" fill="#737d82"/><path d="M16 0H304V236H16Z" fill="#f4f7f5"/><path d="M28 0H292V236H28Z" fill="#e3ecec"/><path d="M28 0h7V236h-7z" fill="#cfdcdd"/>
    <path d="M48 236V200q0 -4 4 -6v-9h12v9q4 2 4 6v36z" fill="#b5533f"/><path d="M52 185h12v6h-12z" fill="${WHITE}"/><path d="M84 236V204q0 -6 6 -8v-10h12v10q6 2 6 8v32z" fill="#d9a53c"/><path d="M89 183h14v7h-14z" fill="#5f9f5f"/><path d="M200 236v-40l8 -8h22l8 8v40z" fill="${WHITE}"/><path d="M200 208h38v14h-38z" fill="#6a98bd"/><path d="M252 236v-34h26v34z" fill="#8a5a3c"/><path d="M250 196h30v8h-30z" fill="${WHITE}"/>
    <path d="M28 214H292V236H28Z" fill="#a9cddb" opacity=".85"/><path d="M28 214H292v4H28z" fill="${WHITE}"/>
    <path d="M38 15H290V179H38Z" fill="#2a2924" opacity=".12"/><rect x="34" y="10" width="252" height="166" rx="4" fill="${WHITE}"/><path d="M34 32V14q0 -4 4 -4H282q4 0 4 4v18z" fill="#5f9f7f"/>${t(160, 27, 'ひょうじ ラベル（れい）', 13, '#fff', 'middle', 700)}
    ${t(47, 51, 'ないようせき', 11.5, '', 'start')}${t(47, 70, 'でんきの りょう', 11.5, '', 'start')}<path d="M150 47H264M150 66H264" stroke="#cfcabd" stroke-width="4" stroke-linecap="round"/>
    <rect x="40" y="78" width="240" height="28" rx="5" fill="#d3eadd"/>${t(47, 97, 'れいばい', 12, '', 'start')}${t(274, 98, 'イソブタン', 15, '#23694a', 'end', 700)}
    <rect x="40" y="110" width="240" height="28" rx="5" fill="#f0e2bb"/>${t(47, 129, 'だんねつ はっぽうガス', 11.5, '', 'start')}${t(274, 129, 'シクロペンタン', 12.5, '#8a5a2c', 'end', 700)}
    ${flame(62, 168, .95)}${t(80, 163, 'もえる ガスを つかって います', 12.5, '', 'start')}`);

  add('fr2-recycle', '320 232', 'れいぞうこを すてる ときは、かでんリサイクルほうで、れいばいの フロンを とりだして、もう いちど つかうか こわす', `
    ${bg(232, '#d9e1df')}<path d="M0 26h320" stroke="#b7c4c4" stroke-width="6"/><path d="M60 0v26M160 0v26M260 0v26" stroke="#c5d0d0" stroke-width="5"/><rect y="164" width="320" height="68" fill="#b9ae98"/><rect y="164" width="320" height="4" fill="#d3c9b4"/>
    ${shadow(54, 192, 42, 5)}<rect x="18" y="62" width="70" height="130" rx="5" fill="#cfd8d6"/><path d="M80 62h3q5 0 5 5v120q0 5 -5 5h-3z" fill="#a9b5b5"/><path d="M18 82h62M18 150h62" stroke="#a9b5b5" stroke-width="2"/>${ln('M30 92H70V102H30V112H70V122H30V132H70V160', '#7d95a6', 3.5)}<rect x="22" y="156" width="56" height="32" fill="#4b5961"/>${comp(50, 175, 1)}
    ${ln('M61 176H100V104Q100 94 110 94H126', '#4a7396', 5)}${tri(100, 138, 0)}
    ${shadow(154, 194, 36, 5)}<rect x="124" y="78" width="58" height="60" rx="6" fill="#e09d62"/><path d="M172 78h4q6 0 6 6v48q0 6 -6 6h-4z" fill="#b97a44"/><circle cx="148" cy="98" r="11" fill="${WHITE}"/><path d="M148 98l5 -6" stroke="${HOT}" stroke-width="2.500" stroke-linecap="round"/><path d="M134 118h28M134 126h28" stroke="#b97a44" stroke-width="3" stroke-linecap="round"/><path d="M150 138h6v14h-6z" fill="#4a7396"/><path d="M132 150h42v44h-42z" fill="${DAI}"/><path d="M162 150h12v44h-12z" fill="#527fa5"/><path d="M130 148h46v5h-46zM130 164h46v4h-46zM130 179h46v4h-46zM130 191h46v4h-46z" fill="#416a8c"/>
    ${ar(190, 112, 216, 92, '#c97f3e', 5.5)}${ar(190, 140, 216, 160, '#c97f3e', 5.5)}
    <rect x="222" y="60" width="92" height="66" rx="9" fill="#eaf1f4"/>${can(258, 121, 1.05, DAI, '#527fa5')}${ln('M284 78a15 15 0 1 1 -8 26', '#4f9a74', 4)}<path d="M279 109l-9 -5l9 -6z" fill="#4f9a74" stroke="#4f9a74" stroke-width="2" stroke-linejoin="round"/>
    <rect x="222" y="134" width="92" height="60" rx="9" fill="#f1e3d6"/><path d="M252 150a14 14 0 0 0 0 28l4 -9l-6 -4l7 -6z" fill="${DAI}"/><path d="M282 150a14 14 0 0 1 0 28l-6 -8l7 -5l-6 -7z" fill="#527fa5"/><path d="M267 144v8M267 176v8M264 164h6" stroke="${HOT}" stroke-width="3" stroke-linecap="round"/>
    ${tag(62, 44, 'れいばいの フロン', null, null, 11.5)}${tag(154, 62, 'とりだす', null, null, 12)}${tag(252, 44, 'もう いちど つかう', null, null, 12)}${tag(268, 205, 'こわす', null, null, 12)}${t(108, 219, 'かでん リサイクルほう', 13)}`);

  // タンクの ながさ：1トン＝1.2（132トン＝158.4、226トン＝271.2）
  add('fr2-tons', '320 236', '2022ねんどに とりだした フロンは、れいばいが やく132トン、だんねつざいの なかが やく226トン。かべの なかの ほうが おおい', `
    ${bg(236, '#dbe7ea')}<path d="M0 104V74h30V58h44v46zM250 104V66h22V40h10v26h38v38z" fill="#c3d2d6"/><rect y="104" width="320" height="14" fill="#a9b49c"/><rect y="112" width="320" height="124" fill="#c7bda6"/><path d="M0 206H320V236H0Z" fill="#b5a98e"/>
    ${[[82, 158.4, DAI, '#527fa5', '#94b8d3'], [170, 271.2, '#e0bd62', '#bd9843', '#f0d791']].map(([y, w, c, d, l]) => `${shadow(20 + w / 2, y + 35, w / 2, 4)}<path d="M36 ${y + 24}h12l4 11h-20zM${w - 8} ${y + 24}h12l4 11h-20z" fill="${DARK}"/><rect x="20" y="${y}" width="${w}" height="29" rx="13" fill="${c}"/><path d="M20 ${y + 17}H${20 + w}Q${19 + w} ${y + 29} ${7 + w} ${y + 29}H33Q21 ${y + 29} 20 ${y + 17}Z" fill="${d}"/><path d="M34 ${y + 7}H${w + 4}" stroke="${l}" stroke-width="4" stroke-linecap="round"/>`).join('')}
    ${tag(160, 20, '2022ねんどに とりだした フロン', null, null, 12.5)}
    ${ln('M22 60h16v-6h-16v-6h20', '#7d95a6', 3.5)}${t(50, 64, 'れいばい', 13, '', 'start')}${t(112, 64, 'やく132トン', 15, '', 'start', 700)}
    <path d="M20 138h24v24H20z" fill="${FOAM}"/><path d="M20 138h4v24h-4z" fill="#93a4ac"/><path d="M40 138h4v24h-4z" fill="${WHITE}"/>${bubbles(23, 137, 20, 24, 8)}${t(50, 156, 'だんねつざいの なか', 13, '', 'start')}${t(186, 156, 'やく226トン', 15, '', 'start', 700)}
    ${t(160, 225, 'かべの なかの ほうが おおい', 13.5, '', 'middle', 700)}`);

  add('fr2-look', '320 236', 'れいぞうしつの ドアを あけて、うちがわの ラベルで「れいばい」「はっぽうガス」の もじを さがす。よんだら すぐ しめる', `
    ${room(236, 188, '#e9e2d0', '#c9a67c')}${shadow(84, 214, 82, 6)}
    <rect x="8" y="14" width="132" height="198" rx="6" fill="#eef0ea"/>${cav(18, 24, 112, 130)}${shelf(18, 62, 112)}${shelf(18, 104, 112)}${milk(26, 61)}${butter(46, 61, 24)}${veg(84, 61)}${veg(26, 103)}<path d="M8 162h132" stroke="#aab2b0" stroke-width="2"/><path d="M22 172v22" stroke="#87969c" stroke-width="5" stroke-linecap="round"/>
    <path d="M140 16L214 2V176L140 162Z" fill="#737d82"/><path d="M144 20L209 8V170L144 158Z" fill="#f6f8f5"/><path d="M144 122L209 128V136L144 129Z" fill="#a3c5d2"/><path d="M160 123v-17l3 -3v-6h6v6l3 3v18z" fill="#b5533f"/><path d="M184 125v-20h14v21z" fill="#d9a53c"/><path d="M183 100h16v6h-16z" fill="${WHITE}"/><path d="M144 122L209 128V134L144 128Z" fill="#a3c5d2"/><path d="M214 2l7 3v169l-7 2z" fill="#a9b5b5"/>
    <path d="M154 38L200 31V80L154 82Z" fill="${WHITE}"/><path d="M154 38L200 31V40L154 46Z" fill="#5f9f7f"/><path d="M158 53L188 49.500M158 74L182 73" stroke="#c2beb2" stroke-width="2.500" stroke-linecap="round"/><path d="M158 60L195 57" stroke="${ISO}" stroke-width="4.500" stroke-linecap="round"/><path d="M158 67.500L195 65.500" stroke="#d9a53c" stroke-width="4.500" stroke-linecap="round"/><ellipse cx="177" cy="57" rx="32" ry="33" fill="none" stroke="#e58a3c" stroke-width="3"/>
    ${shadow(56, 222, 26, 4)}${person(56, 222, 2.7, { top: '#8a7fb0', bottom: '#4f5a70', long: true })}${shadow(112, 226, 20, 4)}${person(112, 226, 1.9, { top: '#5f9f7f', bottom: '#4f6f8c', arm: arms('#5f9f7f', [[-6, -21.5, -9, -13], [6, -21.5, 15, -32]]) })}
    ${tag(272, 40, 'れいばい？', 193, 57.500)}${tag(268, 76, 'はっぽうガス？', 193, 65.500, 11.5)}${tag(244, 212, 'よんだら すぐ しめる')}`);

  // ========== せいでんき（sb-） ==========
  const PL = '#d2553c', MI = '#3f74a5';
  // でんきの つぶ。p が 1 なら プラス、0 なら マイナス
  const ch = (x, y, r, p = 0) => { const k = +(r * .55).toFixed(1); return `<circle cx="${x}" cy="${y}" r="${r}" fill="${p ? PL : MI}"/><path d="M${+(x - k).toFixed(1)} ${y}h${2 * k}${p ? `M${x} ${+(y - k).toFixed(1)}v${2 * k}` : ''}" stroke="${WHITE}" stroke-width="${+(r * .28).toFixed(1)}" stroke-linecap="round"/>`; };
  // したじき：ひだりうえ (x, y)、はば w、おくゆき d、ずれ k
  const pad = (x, y, w, d, k) => `<path d="M${x + k} ${y}H${x + k + w}L${x + w} ${y + d}H${x}Z" fill="#8cc9cf"/><path d="M${x} ${y + d}H${x + w}L${x + k + w} ${y}v5L${x + w} ${y + d + 5}H${x}Z" fill="#4f8f98"/><path d="M${x + k + 8} ${y + 5}h${Math.round(w * .5)}" stroke="#c9e8ea" stroke-width="3" stroke-linecap="round"/>`;
  const desk = (h, y, wall = '#dcebee') => `${bg(h, wall)}<rect y="${y}" width="320" height="${h - y}" fill="#cda679"/><rect y="${y}" width="320" height="6" fill="#e6caa0"/>`;
  const glass = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 -40H14L11 0H-11Z" fill="#cfe6ee"/><path d="M6 -40H14L11 0H5Z" fill="#a3c9d8"/><path d="M-12.500 -26H12.500L11 -3H-11Z" fill="#8fc3da" opacity=".6"/><ellipse cy="-40" rx="14" ry="3" fill="#eef8fb"/><path d="M-9 -32L-7.500 -8" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round"/></g>`;
  const spoon = (x, y, r, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-3 18H3L4.500 78Q0 83 -4.500 78Z" fill="#aab7bc"/><path d="M0 18H3L4.500 78Q2 81 0 81Z" fill="#87969c"/><ellipse rx="13" ry="20" fill="#c3ccd0"/><ellipse cx="1" cy="1" rx="9" ry="15" fill="#98a6ac"/><path d="M-5 -9Q-8 0 -4 9" stroke="${WHITE}" stroke-width="2.500" fill="none" stroke-linecap="round"/></g>`;

  add('sb-what', '320 210', 'せいでんきは、ものの おもてに たまった まま じっと して いる でんき。したじきの おもてに マイナスの つぶが とまって いる', `
    ${desk(210, 58)}<path d="M206 0h84v44h-84z" fill="${WHITE}"/><path d="M211 0h35v39h-35zM250 0h35v39h-35z" fill="#b5d8e6"/><path d="M211 39h35v-8q-18 -8 -35 -2zM250 39h35v-11q-18 -4 -35 2z" fill="#eef6f8"/>
    <path d="M12 86L64 74L86 118L30 132Z" fill="${WHITE}"/><path d="M30 132L86 118l1 5L31 138z" fill="#c9b99a"/><path d="M28 90L62 82M32 98L66 90M36 106L70 98" stroke="#b9cbd4" stroke-width="2"/>
    ${shadow(178, 158, 126, 9)}${pad(52, 84, 200, 68, 40)}
    ${[[112, 104], [160, 98], [210, 106], [256, 100], [92, 130], [140, 128], [190, 134], [232, 128]].map(([x, y]) => `<ellipse cx="${x}" cy="${y + 9}" rx="9" ry="2.500" fill="#4f8f98" opacity=".6"/>${ch(x, y, 10)}`).join('')}
    <path d="M268 172l34 -34l6 6l-34 34l-9 3z" fill="#e5b844"/><path d="M268 172l6 6l-9 3z" fill="#f3dcb8"/><path d="M302 138l3 -3q3 -1 5 1t1 5l-3 3z" fill="#d98472"/>
    ${tag(98, 36, 'おもてに たまって いる', 112, 96)}${tag(48, 182, 'したじき', 74, 146)}${t(178, 193, 'じっと うごかない でんき', 14.5, '', 'middle', 700)}`);

  add('sb-static-vs-flow', '320 226', 'ひだりは したじきに とまった ままの せいでんき。みぎは でんちから でんせんを とおって ずっと ながれて でんきゅうを つける でんき', `
    <rect width="159" height="226" fill="#ece2cf"/><rect x="159" width="161" height="226" fill="#53697c"/><rect y="118" width="159" height="108" fill="#cda679"/><rect y="118" width="159" height="5" fill="#e6caa0"/><rect x="159" y="118" width="161" height="108" fill="#9a7a58"/><rect x="159" y="118" width="161" height="5" fill="#b3916c"/><rect x="157" width="5" height="226" fill="${WHITE}"/>
    ${shadow(78, 172, 66, 6)}${pad(12, 124, 112, 44, 24)}${[[52, 137], [84, 134], [116, 138], [38, 156], [70, 157], [102, 155]].map(([x, y]) => ch(x, y, 7.5)).join('')}
    <circle cx="240" cy="66" r="42" fill="#f6dc7a" opacity=".22"/><circle cx="240" cy="66" r="29" fill="#f6dc7a" opacity=".35"/><path d="M231 92v-8q-11 -7 -11 -19a20 20 0 0 1 40 0q0 12 -11 19v8z" fill="#fbe9a6"/><path d="M234 90V74l3 -5l3 5l3 -5l3 5v16" stroke="#e0913a" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M230 90h20v13h-20z" fill="#a9b5ba"/><path d="M230 94h20M230 98h20" stroke="#7b888d" stroke-width="1.500"/><path d="M222 102h36v12h-36z" fill="#4b5961"/>
    ${shadow(240, 190, 46, 5)}${ln('M272 172H300V108H258', '#c9634e', 6)}${ln('M222 108H180V172H208', '#c9634e', 6)}
    <rect x="204" y="156" width="68" height="32" rx="4" fill="#5f9f7f"/><path d="M204 176h68v8q0 4 -4 4h-60q-4 0 -4 -4z" fill="#457d61"/><path d="M204 156h22v32h-18q-4 0 -4 -4z" fill="#d9a53c"/><path d="M198 165h6v14h-6zM272 162h3v20h-3z" fill="#c3ccd0"/><path d="M210 172h10M215 167v10M254 172h10" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>
    ${[[288, 172], [300, 142], [280, 108], [204, 108], [180, 140]].map(([x, y]) => ch(x, y, 6.5)).join('')}
    ${ar(311, 156, 311, 126, WHITE, 3)}${ar(290, 95, 268, 95, WHITE, 3)}${ar(212, 95, 190, 95, WHITE, 3)}${ar(169, 122, 169, 152, WHITE, 3)}
    ${tag(78, 24, 'とまって いる', null, null, 13)}${tag(240, 20, 'ながれて いる', null, null, 13)}${tag(78, 204, 'せいでんき', null, null, 13)}${tag(240, 208, 'でんちの でんき', null, null, 13)}`);

  {
    const at = (ox, f, oy = 62, k = 34) => [0, 1, 2].map(j => [0, 1, 2].map(i => f(ox + i * k, oy + j * k, i, j)).join('')).join('');
    add('sb-conductor', '320 240', 'きんぞくの なかでは でんしが じゆうに うごきまわる。ガラスの なかでは でんしが それぞれの げんしに しばられて うごかない', `
      ${desk(240, 176, '#e9e2d0')}${shadow(78, 212, 52, 5)}${spoon(40, 204, -93, 1.05)}${shadow(242, 214, 24, 4)}${glass(242, 214, 1.1)}
      <path d="M62 138L82 204L104 138ZM224 138L242 184L262 138Z" fill="${WHITE}" opacity=".75"/>
      <circle cx="82" cy="96" r="66" fill="${WHITE}"/><circle cx="82" cy="96" r="61" fill="#cdd5d8"/><circle cx="240" cy="96" r="66" fill="${WHITE}"/><circle cx="240" cy="96" r="61" fill="#dcedf3"/>
      ${at(48, (x, y) => `<circle cx="${x}" cy="${y}" r="9.500" fill="#97a5ab"/><circle cx="${x - 3}" cy="${y - 3}" r="4" fill="#bcc7cb"/>`)}
      ${[[65, 79, 18, -10], [99, 113, 20, 9], [98, 79, -4, -22], [65, 113, -20, 5], [82, 146, 20, -3], [30, 95, 5, -20]].map(([x, y, a, b]) => `${ln(`M${x - a * .9} ${y - b * .9}L${x} ${y}`, '#8fb0c9', 2, ' stroke-dasharray="1 4"')}${ar(x, y, x + a, y + b, MI, 2.6)}${ch(x, y, 5.5)}`).join('')}
      ${at(209, (x, y, i, j) => { const a = (i * 2 + j * 1.3) , q = v => +v.toFixed(1); return `<circle cx="${x}" cy="${y}" r="14" fill="#c3dde7"/><circle cx="${x}" cy="${y}" r="8.500" fill="#86aebf"/><circle cx="${x - 3}" cy="${y - 3}" r="3.500" fill="#b5d3df"/>${ch(q(x + 12 * Math.cos(a)), q(y + 12 * Math.sin(a)), 4.8)}`; }, 65, 31)}
      ${tag(82, 18, 'きんぞく', null, null, 14)}${tag(240, 18, 'ガラス', null, null, 14)}${tag(82, 226, 'でんしが うごきまわる', null, null, 12)}${tag(240, 226, 'でんしが うごかない', null, null, 12)}`);
  }

  add('sb-table', '320 238', 'きんぞくは でんきを とおすので、せいでんきは すぐ にげる。ガラス・プラスチック・ぬのは でんきを とおさないので、せいでんきが その ばに とどまる', `
    <rect width="320" height="114" fill="#dfe5e6"/><rect y="114" width="320" height="124" fill="#f1e4cd"/><rect y="88" width="320" height="26" fill="#a87c52"/><rect y="88" width="320" height="5" fill="#c49a6c"/><rect y="212" width="320" height="26" fill="#a87c52"/><rect y="212" width="320" height="5" fill="#c49a6c"/>
    ${shadow(72, 94, 46, 4)}<path d="M104 50h22q4 0 4 4t-4 4h-22z" fill="#5d6c75"/><path d="M28 44H108V84Q108 92 100 92H36Q28 92 28 84Z" fill="#b4c0c5"/><path d="M92 44h16V84q0 8 -8 8H88z" fill="#8d9ca4"/><path d="M24 40H112v6H24z" fill="#dfe6e8"/><path d="M38 54v26" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/>
    ${[[46, 66, 0], [66, 74, 0], [84, 62, 0]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="#6f8ea0" stroke-width="1.500" stroke-dasharray="3 3"/>`).join('')}${ar(134, 74, 158, 74, MI, 4)}${ch(126, 74, 7.5)}${ar(120, 28, 144, 18, MI, 4)}${ch(110, 32, 7.5)}${ar(28, 32, 14, 16, MI, 4)}${ch(34, 34, 7.5)}
    ${shadow(36, 217, 18, 3)}${glass(36, 217, 1.35)}${shadow(92, 217, 28, 3)}<path d="M70 158h40l4 58h-40z" fill="#8cc9cf"/><path d="M110 158l4 58h-6l-4 -58z" fill="#4f8f98"/><path d="M76 164l3 40" stroke="#c9e8ea" stroke-width="3" stroke-linecap="round"/>
    ${shadow(152, 217, 30, 3)}<path d="M124 190q0 -7 7 -7h42q7 0 7 7v20q0 7 -7 7h-42q-7 0 -7 -7z" fill="#c98a96"/><path d="M124 201h56v9q0 7 -7 7h-42q-7 0 -7 -7z" fill="#ad6f7c"/><path d="M130 190h44M130 196h44M130 207h44" stroke="#e3b6be" stroke-width="2" stroke-dasharray="4 3"/>
    ${[[32, 178], [40, 198], [88, 176], [98, 194], [138, 180], [164, 182]].map(([x, y]) => ch(x, y, 7)).join('')}
    ${tag(70, 104, 'きんぞく')}${tag(33, 149, 'ガラス', null, null, 11.5)}${tag(102, 127, 'プラスチック', 92, 160, 11.5)}${tag(156, 162, 'ぬの', 152, 192, 11.5)}
    ${card(184, 24, 128, 54)}${t(248, 45, 'でんきを とおす', 12.5)}${t(248, 67, 'すぐ にげる', 15, '#a84c39', 'middle', 700)}
    ${card(186, 138, 126, 72)}${t(249, 160, 'でんきを', 12.5)}${t(249, 176, 'とおさない', 12.5)}${t(249, 199, 'その ばに とどまる', 13, MI, 'middle', 700)}`);

  {
    // もつ手。(x, y) は にぎりの まんなか
    const fist = (x, y, c, d) => `<path d="M${x - 15} ${y + 12}h32v70h-32z" fill="${SKIN}"/><path d="M${x - 21} ${y + 40}h44v70h-44z" fill="${c}"/><path d="M${x + 10} ${y + 40}h13v70h-13z" fill="${d}"/><rect x="${x - 20}" y="${y - 16}" width="42" height="36" rx="13" fill="${SKIN}"/><path d="M${x - 1} ${y - 6}h20M${x - 1} ${y + 2.5}h20M${x + 1} ${y + 11}h16" stroke="#dba982" stroke-width="2" stroke-linecap="round"/><path d="M${x - 14} ${y + 8}Q${x - 10} ${y - 8} ${x + 3} ${y - 12}" stroke="#e8b993" stroke-width="9" fill="none" stroke-linecap="round"/>`;
    add('sb-stay', '320 226', 'きんぞくの スプーンに たまった でんきは てを とおって すぐ にげる。プラスチックの したじきに たまった でんきは とどまる', `
      <rect width="159" height="226" fill="#dbe3e2"/><rect x="159" width="161" height="226" fill="#f3e3cc"/><path d="M0 34H159M0 76H159M0 118H159M0 160H159M40 0V226M112 0V226" stroke="#c9d4d3" stroke-width="2"/><path d="M178 14h50v44h-50z" fill="${WHITE}" opacity=".6"/><rect x="157" width="5" height="226" fill="${WHITE}"/>
      ${spoon(78, 62, 0, 1.35)}${fist(78, 146, '#6a98bd', '#527fa5')}${ch(74, 58, 7.5)}${ch(82, 74, 7.500)}${ch(78, 100, 7)}${ch(78, 184, 7)}${ar(100, 84, 100, 122, MI, 4)}${ar(106, 160, 106, 200, MI, 4)}
      <path d="M182 62L292 48L298 112L188 126Z" fill="#8cc9cf"/><path d="M188 126L298 112v5L188 131z" fill="#4f8f98"/><path d="M190 68L256 60" stroke="#c9e8ea" stroke-width="3" stroke-linecap="round"/>${fist(243, 126, '#e09d62', '#b97a44')}
      ${[[202, 84], [230, 78], [258, 76], [282, 68], [206, 110], [232, 106], [260, 104], [284, 96]].map(([x, y]) => ch(x, y, 7.5)).join('')}
      ${tag(78, 20, 'きんぞく', null, null, 13)}${tag(243, 28, 'プラスチック', null, null, 13)}${tag(32, 126, 'にげる', null, null, 13)}${tag(288, 152, 'たまる', null, null, 13)}`);
  }

  {
    // いとで つるした たま
    const hang = (x, dx, p) => `<path d="M${x} 48L${x + dx} 122" stroke="#8a7a68" stroke-width="1.800"/><circle cx="${x}" cy="48" r="2.500" fill="#5d4a38"/>${ch(x + dx, 134, 14, p)}<path d="M${x + dx - 8} 128q3 -5 8 -5" stroke="${WHITE}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".5"/>`;
    add('sb-repel-attract', '320 224', 'プラスと プラス、マイナスと マイナスは しりぞけあう。プラスと マイナスは ひきあう', `
      <rect width="212" height="224" fill="#e6ebe4"/><rect x="212" width="108" height="224" fill="#f3e3cc"/><rect y="174" width="320" height="50" fill="#cda679"/><rect y="174" width="320" height="5" fill="#e6caa0"/><rect x="210" width="4" height="224" fill="${WHITE}"/>
      <path d="M0 38H320V48H0Z" fill="#a87c52"/><path d="M0 38H320v4H0z" fill="#c49a6c"/>
      ${[54, 160, 266].map(x => shadow(x, 188, 30, 3)).join('')}
      ${hang(44, -14, 1)}${hang(64, 14, 1)}${hang(150, -14, 0)}${hang(170, 14, 0)}${hang(242, 6, 1)}${hang(290, -6, 0)}
      ${[[40, 14], [68, 94], [146, 120], [174, 200]].map(([a, b]) => ar(a, 158, b, 158, INK, 3.4)).join('')}
      ${ar(230, 158, 256, 158, INK, 3.4)}${ar(302, 158, 276, 158, INK, 3.4)}
      ${tag(107, 20, 'おなじ どうし', null, null, 13)}${tag(266, 20, 'ちがう どうし', null, null, 12)}
      ${t(107, 208, 'しりぞけあう', 15, '', 'middle', 700)}${t(266, 208, 'ひきあう', 15, '', 'middle', 700)}`);
  }

  {
    // きょり 1＝56、2ばい＝112。ちからの はこは 4こ と 1こ
    const row = (y, d, n) => `${shadow(34, y + 41, 14, 3)}${shadow(34 + d, y + 41, 14, 3)}<path d="M31 ${y}h6v36h-6zM${31 + d} ${y}h6v36h-6z" fill="#a9b5ba"/><path d="M20 ${y + 35}h28v6h-28zM${20 + d} ${y + 35}h28v6h-28z" fill="${DARK}"/>${ch(34, y, 13, 1)}${ch(34 + d, y, 13, 0)}${d < 60 ? ar(34, y - 22, 34 + 26, y - 22, HOT, 6) + ar(34 + d, y - 22, 34 + d - 26, y - 22, HOT, 6) : ar(34, y - 22, 34 + 6.5, y - 22, HOT, 1.8) + ar(34 + d, y - 22, 34 + d - 6.5, y - 22, HOT, 1.8)}
      <path d="M34 ${y + 47}v8M${34 + d} ${y + 47}v8M34 ${y + 51}h${d}" stroke="${INK}" stroke-width="1.500"/>${[0, 1, 2, 3].map(i => `<rect x="${196 + i * 28}" y="${y - 8}" width="25" height="25" rx="4" fill="${i < n ? HOT : WHITE}"${i < n ? '' : ' opacity=".45"'}/>`).join('')}`;
    add('sb-distance', '320 246', 'でんきの ちからは はなれるほど よわく なる。きょりが 2ばいに なると、ちからは 4ぶんの1に なる', `
      <rect width="320" height="112" fill="#dcebee"/><rect y="112" width="320" height="134" fill="#d3e3e4"/><rect y="78" width="320" height="34" fill="#cda679"/><rect y="78" width="320" height="4" fill="#e6caa0"/><rect y="192" width="320" height="54" fill="#cda679"/><rect y="192" width="320" height="4" fill="#e6caa0"/>
      ${row(48, 56, 4)}${row(162, 112, 1)}
      ${t(100, 103, 'きょり 1', 13, '', 'start')}${t(156, 217, 'きょり 2ばい', 13, '', 'start')}
      ${t(196, 30, 'ちから', 13, '', 'start')}${t(196, 144, 'ちから 4ぶんの1', 13, '', 'start', 700)}
      ${t(160, 237, 'はなれるほど よわく なる', 13.5, '', 'middle', 700)}`);
  }
})();
