// 場面の図：はみがきこの れきし（フッそから）・ことば・フッその すうじと りょう
(() => {
  const { INK, WHITE, T, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  // 名札（数字とローマ字は はばを せまく かぞえる）
  const wide = t => [...t].reduce((n, c) => n + (c === ' ' ? 0.35 : /[0-9a-z]/i.test(c) ? 0.62 : 1), 0);
  const tag = (cx, cy, s, tx, ty, size = 12) => {
    const w = wide(s) * size + 16, line = tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${INK}" stroke-width="1.3"/><circle cx="${tx}" cy="${ty}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`;
    return `<g class="lb">${line}<rect x="${(cx - w / 2).toFixed(1)}" y="${cy - 11}" width="${w.toFixed(1)}" height="22" rx="11" fill="${WHITE}"/>${T(cx, +(cy + size * 0.36).toFixed(1), s, size)}</g>`;
  };
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const R1 = n => +n.toFixed(1);
  const BLUE = { c: '#f7f5ee', d: '#d5d9d8', band: '#6a98bd', bd: '#4f7fa8', cap: '#4f7fa8', cd: '#3d6688' };
  const GREEN = { ...BLUE, band: '#7fb58f', bd: '#5f9f7f', cap: '#5f9f7f', cd: '#477f63' };
  const RED = { ...BLUE, band: '#d98472', bd: '#c9634e', cap: '#c9634e', cd: '#a84c39' };
  const TIN = { c: '#c3c8c9', d: '#969fa2', cap: '#7d878b', cd: '#5f696d' };
  const ALU = { c: '#e6ecee', d: '#b5c1c6', cap: '#a9b6bc', cd: '#84939a' };
  const tube = (L, R, o = BLUE) => {
    const r = R * 0.84, e = L + R * 0.45, k = R * 0.42, cw = R * 0.8;
    return `<path d="M0 ${-R}L${L} ${R1(-r)}Q${R1(e)} ${R1(-r)} ${R1(e)} ${R1(-k)}V${R1(k)}Q${R1(e)} ${R1(r)} ${L} ${R1(r)}L0 ${R}Z" fill="${o.c}"/>`
      + (o.band ? `<path d="M${R1(L * 0.22)} ${R1(-R * 0.62)}L${R1(L * 0.9)} ${R1(-R * 0.55)}V${R1(R * 0.55)}L${R1(L * 0.22)} ${R1(R * 0.62)}Z" fill="${o.band}"/>` : '')
      + `<path d="M0 ${R1(R * 0.5)}L${R1(e)} ${R1(k * 0.8)}V${R1(k)}Q${R1(e)} ${R1(r)} ${L} ${R1(r)}L0 ${R}Z" fill="${o.band ? '#8b9aa0' : o.d}" opacity="${o.band ? 0.38 : 1}"/><path d="M${R1(R * 0.6)} ${R1(-R * 0.76)}L${R1(L * 0.94)} ${R1(-R * 0.66)}" stroke="${WHITE}" stroke-width="${R1(R * 0.13)}" stroke-linecap="round" opacity=".8"/>`
      + `<rect x="0" y="${-R}" width="${R1(R * 0.36)}" height="${2 * R}" fill="${o.d}"/>${R > 11 ? `<path d="M${R1(R * 0.18)} ${R1(-R + 1.5)}V${R1(R - 1.5)}" stroke="#9aa6aa" stroke-width="${R1(R * 0.2)}" stroke-dasharray="1.200 2"/>` : ''}`
      + (o.sq ? `<rect x="${R1(R * 0.46)}" y="${R1(-R * 0.9)}" width="${R1(R * 0.42)}" height="${R1(R * 0.42)}" fill="${o.sq}"/>` : '')
      + `<rect x="${R1(e - 0.5)}" y="${R1(-R * 0.5)}" width="${R1(cw)}" height="${R}" rx="${R1(R * 0.12)}" fill="${o.cap}"/><rect x="${R1(e - 0.5)}" y="${R1(R * 0.12)}" width="${R1(cw)}" height="${R1(R * 0.38)}" rx="${R1(R * 0.12)}" fill="${o.cd}"/>`;
  };
  const tu = (x, y, L, R, o, rot = 0) => `<g transform="translate(${x} ${y})${rot ? ` rotate(${rot})` : ''}">${tube(L, R, o)}</g>`;
  const up = (x, y, L, R, o) => `<g transform="translate(${x} ${y}) rotate(90) scale(1 -1)">${tube(L, R, o)}</g>`;
  const cup = (x, y) => `<path d="M${x - 17} ${y - 16}H${x + 17}L${x + 14} ${y}H${x - 14}Z" fill="#e0a55f"/><path d="M${x + 5} ${y - 16}H${x + 17}L${x + 14} ${y}H${x + 4}Z" fill="#bd8342"/>`;
  const ok = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5f9f7f"/><path d="M${x - r * 0.45} ${y}l${r * 0.33} ${r * 0.36}l${r * 0.6} ${-r * 0.66}" stroke="${WHITE}" stroke-width="${r * 0.24}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ng = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#c9634e"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}m0 ${-r * 0.8}l${-r * 0.8} ${r * 0.8}" stroke="${WHITE}" stroke-width="${r * 0.24}" stroke-linecap="round"/>`;
  const arms = (top, l, r, skin = '#f3cfae') => `<path d="M-6 -21.500L${l[0]} ${l[1]}M6 -21.500L${r[0]} ${r[1]}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/><circle cx="${l[0]}" cy="${l[1]}" r="2" fill="${skin}"/><circle cx="${r[0]}" cy="${r[1]}" r="2" fill="${skin}"/>`;
  const DOWN = [-8.7, -12.8], DOWNR = [8.7, -12.8];
  const edo = (x, y, s, o) => `${person(x, y, s, { legs: true, hair: '#3f3a36', ...o })}<rect x="${x - 3 * s}" y="${y - 45 * s}" width="${6 * s}" height="${6 * s}" rx="${2.5 * s}" fill="#3f3a36"/><path d="M${x - 7 * s} ${y - 15 * s}h${14 * s}l${s} ${10 * s}h${-16 * s}z" fill="${o.top}"/><path d="M${x - 7.2 * s} ${y - 15.5 * s}h${14.4 * s}v${3 * s}h${-14.4 * s}z" fill="#3f4d66"/>`;
  const packs = (x, y, n, w = 9, h = 12) => rep(n, i => `<path d="M${x + i * (w + 2)} ${y}h${w}v${h}h${-w}z" fill="${['#f6edd8', '#e8a69a', '#a9cfe0', '#f0cf73', '#b5d3a8'][(i * 3 + y) % 5]}"/><path d="M${x + i * (w + 2)} ${y}h${w}v3h${-w}z" fill="${['#c9634e', '#5a4334', '#4f7fa8'][(i + y) % 3]}"/>`);
  const TOOTH = 'M-22 -26C-16 -34 -6 -32 0 -28C6 -32 16 -34 22 -26C28 -16 24 -4 20 4C16 14 16 28 10 30C4 32 4 16 0 16S-4 32 -10 30C-16 28 -16 14 -20 4C-24 -4 -28 -16 -22 -26Z';
  const at = (x, y, s, k = 1, r = 0) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''}${k === 1 ? '' : ` scale(${k})`}">${s}</g>`;
  const tooth = (x, y, k, c = WHITE, d = '#d3d8d6', more = '') => at(x, y, `<path d="${TOOTH}" fill="${c}"/><path d="M12 -31C16 -31 20 -29 22 -26C28 -16 24 -4 20 4C16 14 16 28 10 30Q7 30 6 24C10 10 22 -4 12 -31Z" fill="${d}"/>${more}`, k);
  const f = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5f9f7f"/><circle cx="${R1(x - r * 0.3)}" cy="${R1(y - r * 0.3)}" r="${R1(r * 0.35)}" fill="#cde8d6"/>`;
  const fs = (l, r) => l.map(([x, y]) => f(x, y, r)).join('');
  const heap = (x, y, w, h, c = '#fbf3dc', d = '#d9c79c') => `<path d="M${x - w} ${y}Q${x - w * 0.4} ${y - h * 1.05} ${x} ${y - h}T${x + w} ${y}Z" fill="${c}"/><path d="M${x} ${y - h}Q${x + w * 0.5} ${y - h * 0.9} ${x + w} ${y}H${x + w * 0.35}Q${x + w * 0.4} ${y - h * 0.6} ${x} ${y - h}Z" fill="${d}"/>`;
  const bowl = (x, y, w, h, c, d) => `<path d="M${x - w} ${y}H${x + w}Q${x + w - 3} ${y + h} ${x + w * 0.45} ${y + h}H${x - w * 0.45}Q${x - w + 3} ${y + h} ${x - w} ${y}Z" fill="${c}"/><path d="M${x + w * 0.5} ${y}H${x + w}Q${x + w - 3} ${y + h} ${x + w * 0.45} ${y + h}H${x + w * 0.1}Q${x + w * 0.5} ${y + h * 0.85} ${x + w * 0.5} ${y}Z" fill="${d}"/>`;
  // こなの ふくろ。(x, y) は そこの まんなか
  const bag = (x, y, k = 1) => at(x, y, '<path d="M-22 -62H22L26 0H-26Z" fill="#f3e4bf"/><path d="M12 -62H22L26 0H10Z" fill="#d3bd8c"/><path d="M-22 -62L-16 -72H16L22 -62Z" fill="#e2cf9f"/><path d="M-22 -62H22V-54H-22Z" fill="#c9634e"/>' + tooth(-4, -28, 0.42), k);
  // はブラシ。(x, y) が 毛の つけねの 左、w=毛の はば、柄は右へ l まで。毛の たかさ 20
  const brush = (x, y, w, l, c = '#6a98bd', d = '#4f7fa8') => at(x, y, `<path d="M0 -20H${w}V1H0Z" fill="${WHITE}"/><path d="${rep(Math.floor(w / 7), i => `M${5 + i * 7} -19V0`)}" stroke="#a9cbd6" stroke-width="2.400"/><path d="M-6 0H${w + 5}L${w + 26} 2.500H${l - 6}Q${l} 2.500 ${l} 8T${l - 6} 14H${w + 24}L${w} 11H-6Q-11 11 -11 5.500T-6 0Z" fill="${c}"/><path d="M-10 7H${w}L${w + 24} 10H${l}Q${l} 14 ${l - 6} 14H${w + 24}L${w} 11H-6Q-10 11 -10 7Z" fill="${d}"/>`);
  // はぶらしの うえの はみがきこ。(x, y) が 下の まんなか、w=ながさ、h=たかさ
  const paste = (x, y, w, h) => w > h * 1.6 ? `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" rx="${h / 2}" fill="#8fd0c4"/><path d="M${x - w / 2 + 2} ${y - h * 0.4}H${x + w / 2 - 1}Q${x + w / 2 - 2} ${y} ${x + w / 2 - h / 2} ${y}H${x - w / 2 + h / 2}Q${x - w / 2 + 2} ${y} ${x - w / 2 + 2} ${y - h * 0.4}Z" fill="#69b3a7"/><path d="M${x - w / 2 + h * 0.6} ${y - h * 0.72}H${x + w / 2 - h}" stroke="#e0f4ef" stroke-width="${R1(h * 0.2)}" stroke-linecap="round"/>`
    : `<ellipse cx="${x}" cy="${y - h / 2}" rx="${w / 2}" ry="${h / 2}" fill="#69b3a7"/><ellipse cx="${R1(x - w * 0.06)}" cy="${R1(y - h * 0.56)}" rx="${R1(w * 0.42)}" ry="${R1(h * 0.42)}" fill="#8fd0c4"/><circle cx="${R1(x - w * 0.18)}" cy="${R1(y - h * 0.68)}" r="${R1(w * 0.12)}" fill="#e6f7f3"/>`;
  const tiles = (h, y, w = '#cfe5e6', c = '#eadcc4') => `${bg(h, w)}<path d="${rep(Math.ceil(y / 44), i => `M0 ${44 * i + 36}H320M${i % 2 ? 40 : 80} ${44 * i - 8}v44M${i % 2 ? 200 : 250} ${44 * i - 8}v44`)}" stroke="#fff" opacity=".45" stroke-width="2.500"/><rect y="${y}" width="320" height="${h - y}" fill="${c}"/><rect y="${y}" width="320" height="5" fill="${WHITE}"/><rect y="${y + 5}" width="320" height="4" fill="#2a2924" opacity=".1"/>`;
  const box = (x, y, w, h, c, d) => `<path d="M${x} ${y}l8 -8h${w}l-8 8z" fill="#fff"/><path d="M${x + w} ${y}l8 -8v${h}l-8 8z" fill="${d}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f7f5ee"/>`;
  const house = (x, y, k, c) => at(x, y, `<path d="M-18 -22H18V0H-18Z" fill="#fbf1d9"/><path d="M8 -22H18V0H8Z" fill="#dfcda8"/><path d="M-23 -20L0 -40L23 -20Z" fill="${c}"/><path d="M0 -40L23 -20H8Z" fill="#2a2924" opacity=".14"/><path d="M-5 -12H4V0H-5Z" fill="#8a6449"/><path d="M-14 -16h6v6h-6z" fill="#8fc0dc"/>`, k);
  const lens = (x, y, r, rot = 45) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M${r} 0H${r + 24}" stroke="#8a6449" stroke-width="7" stroke-linecap="round"/></g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#5d6c75" stroke-width="4.500"/>`;
  const bubble = (x, y, w, h, tx, ty, c = '#fffdf8') => `<path d="M${tx - 7} ${ty > y ? y + h - 1 : y + 1}L${tx} ${ty}L${tx + 7} ${ty > y ? y + h - 1 : y + 1}Z" fill="${c}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="11" fill="${c}"/>`;
  const B = (x, y, s, z = 14, c = '') => T(x, y, s, z, c, 'middle', 700);
  const LION = { ...TIN, c: '#dfe3e2', band: '#d98472', cap: '#c9634e', cd: '#a84c39' };

  // ---------- れきし ----------
  {
    const cav = (x, y) => tooth(x, y, 0.41, WHITE, '#c5cccb', '<path d="M-10 -22q8 -7 15 0q5 9 -4 12q-11 1 -11 -12z" fill="#7a5a44"/>');
    add('tp-grand-rapids', '320 232', '1945ねん、グランドラピッズがせかいではじめてすいどうすいにフッかぶつをいれた。むしばは60パーセントいじょうへった', `
      ${bg(232, '#d3e8ee')}${cloud(150, 60, 0.6)}<path d="M0 116Q80 96 192 114V150H0Z" fill="#a9c79a"/>
      <rect y="132" width="190" height="100" fill="#b99468"/><path d="M0 132H190V139H0Z" fill="#8fb583"/>${[[14, 214], [96, 150], [172, 152], [120, 218]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="3.500" fill="#a27e54"/>`).join('')}
      <path d="M22 78L16 134M56 78L62 134M39 78V134M20 104H58" stroke="#7d8d96" stroke-width="3.500"/><path d="M14 46H64V80Q39 92 14 80Z" fill="#8fa3ad"/><path d="M48 46H64V80Q56 85 46 86Z" fill="#6f8794"/><path d="M10 48L39 32L68 48Z" fill="#c9634e"/><path d="M39 32L68 48H50Z" fill="#a84c39"/>
      ${house(100, 134, 0.95, '#c9634e')}${house(154, 134, 0.95, '#6a98bd')}
      <path d="M39 134V172H154V136M100 172V136" stroke="#6f7f88" stroke-width="15" fill="none" stroke-linejoin="round"/><path d="M39 134V172H154V136M100 172V136" stroke="#9fd0e4" stroke-width="9" fill="none" stroke-linejoin="round"/>
      ${fs([[39, 146], [39, 162], [54, 172], [70, 171], [86, 173], [100, 156], [116, 172], [132, 171], [147, 172], [154, 152]], 3.6)}
      <path d="M190 0H320V232H190Z" fill="#efdcc4"/><path d="M190 0h4V232h-4z" fill="${WHITE}"/><path d="M194 184H320V232H194Z" fill="#cfae82"/><path d="M194 184H320V189H194Z" fill="#e3c69d"/>
      ${rep(10, i => cav(216 + (i % 2) * 25, 170 - Math.floor(i / 2) * 27))}${rep(4, i => cav(276 + (i % 2) * 25, 170 - Math.floor(i / 2) * 27))}
      ${arrow(289, 110, 180, 24, '#5f9f7f', 9)}
      ${tag(92, 19, '1945 グランドラピッズ', null, null, 13)}${tag(94, 206, 'すいどうに フッかぶつ', 86, 173)}
      ${T(257, 20, 'むしば', 13)}${B(257, 37, '60% いじょう へる', 13)}${T(229, 210, 'まえ', 13)}${T(289, 210, 'あと', 13)}`);
  }

  add('tp-crest', '320 238', '1950ねんからインディアナだいがくの3にんがけんきゅうし、1956ねんにフッそいりのはみがき「クレスト」がうりだされた', `
    ${bg(238, '#d5e3dd')}<path d="M200 0H320V238H200Z" fill="#f0dcc0"/><rect y="168" width="200" height="70" fill="#b98e63"/><path d="M200 168H320V238H200Z" fill="#a97b52"/><path d="M200 168H320V174H200Z" fill="#c79a70"/>
    <path d="M10 44H124V50H10Z" fill="#a97b52"/><path d="M20 44v-14h8v14zM36 44v-9l4 -8h4l4 8v9zM58 44v-16h9v16zM78 44v-9l4 -8h4l4 8v9zM102 44v-14h9v14z" fill="#8fc0dc"/><path d="M36 44v-7h12v7zM102 44v-8h9v8z" fill="#7fb58f"/><path d="M20 44v-7h8v7zM78 44v-6h12v6z" fill="#e5b844"/>
    ${[[36, '#5a4334', '#4f7fa8', 0], [100, '#8a5f3f', '#5f9f7f', 1], [164, '#3f3a36', '#c97f3e', 2]].map(([x, h, c]) => `${person(x, 184, 2, { top: '#f6f3ea', bottom: '#5a5f70', hair: h, arm: arms('#dfe2dc', DOWN, DOWNR) })}<path d="M${x - 5} 137H${x + 5}L${x} 146Z" fill="${c}"/>`).join('')}
    <rect y="154" width="200" height="84" fill="#8f6b4c"/><path d="M0 150H200V160H0Z" fill="#c9a27c"/><path d="M0 157H200V160H0Z" fill="#a97b52"/>
    ${[[64, '#7fb58f'], [128, '#8fc0dc'], [182, '#7fb58f']].map(([x, c]) => `<path d="M${x} 116h8v14l9 20h-26l9 -20z" fill="#eef7f8"/><path d="M${x - 3} 136h14l6 14h-26z" fill="${c}"/><path d="M${x - 2} 116h12" stroke="#a9c6cf" stroke-width="2.500" stroke-linecap="round"/>`).join('')}${fs([[66, 144], [73, 145], [130, 143], [137, 145], [184, 145], [190, 143]], 2.6)}
    ${arrow(216, 104, 90, 14, '#c97f3e', 9)}
    ${shadow(264, 170, 46, 5)}${box(228, 66, 72, 44, '', '#477f63')}<rect x="228" y="76" width="72" height="24" fill="#5f9f7f"/>
    <path d="M222 110H312V116H222Z" fill="#8a6449"/><path d="M230 116v52M304 116v52" stroke="#8a6449" stroke-width="5"/>
    ${tu(226, 148, 58, 16, GREEN)}
    <g class="lb">${B(264, 93, 'クレスト', 14, '#fff')}</g>
    ${B(263, 32, '1956', 17)}${tag(264, 194, 'フッそ いり', 262, 150)}${T(263, 224, 'うりだす', 13, WHITE)}
    ${tag(160, 22, '1950〜', null, null, 13)}
    ${T(34, 184, 'デイ', 11.8, WHITE)}${T(99, 184, 'ミューラー', 11.8, WHITE)}${T(165, 184, 'ネバーガル', 11.8, WHITE)}${T(98, 218, '3にんで けんきゅう', 14, WHITE)}`);

  add('tp-japan-fluoride', '320 226', 'にほんでは1948ねんにライオンがフッそいりのはみがきをだした。2017ねんには1500ppmまでがみとめられた', `
    ${bg(226, '#e6d9bd')}<path d="M0 54H160M0 102H160" stroke="#cdbb95" stroke-width="3"/><path d="M160 0H320V160H160Z" fill="#cfe5e6"/><path d="M160 40H320M160 84H320M206 0V40M284 0V40M184 40V84M244 40V84M304 40V84M206 84V140M284 84V140" stroke="#e6f3f3" stroke-width="2.500"/>
    <rect y="140" width="160" height="86" fill="#a97b52"/><path d="M0 140H160V146H0Z" fill="#cfa27a"/><path d="M160 140H320V226H160Z" fill="#8fb0bb"/><path d="M160 140H320V146H160Z" fill="${WHITE}"/>
    ${shadow(122, 152, 26, 4)}<path d="M100 104H142L138 152H104Z" fill="#6a98bd"/><path d="M130 104H142L138 152H126Z" fill="#4f7fa8"/><ellipse cx="121" cy="104" rx="21" ry="5" fill="#3d6688"/><path d="M126 104L112 66" stroke="#c9a27c" stroke-width="6" stroke-linecap="round"/><path d="M104 60l12 -5l6 12l-12 5z" fill="${WHITE}"/><path d="M100 112H142V117H101Z" fill="${WHITE}" opacity=".85"/>
    ${shadow(54, 163, 48, 5)}${tu(10, 146, 60, 16, LION, -4)}
    ${shadow(236, 157, 62, 5)}${tu(182, 138, 84, 20, GREEN)}
    ${[[52, 80, [[42, 78], [56, 88], [60, 72]]], [232, 82, [[218, 76], [230, 70], [243, 74], [222, 88], [235, 84], [247, 87], [230, 96], [212, 82]]]].map(([x, y, l]) => `<circle cx="${x}" cy="${y}" r="27" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="23" fill="#c5e6de"/><path d="M${x - 6} ${y + 25}L${x} ${y + 40}L${x + 8} ${y + 25}Z" fill="${WHITE}"/>${fs(l, 4.500)}`).join('')}
    <path d="M160 0V226" stroke="${WHITE}" stroke-width="4"/><g class="lb"><circle cx="160" cy="96" r="11" fill="${WHITE}"/>${next(157, 96)}</g>
    ${B(80, 26, '1948', 17)}${B(240, 26, '2017', 17)}
    ${T(80, 182, 'にほんで はじめての', 13, WHITE)}${B(80, 204, 'フッそ いり', 15, WHITE)}${T(240, 182, 'こい フッそ', 13)}${B(240, 204, '1500ppm まで', 15)}`);

  {
    const XS = [33, 97, 160, 223, 287];
    const stick = (x, y) => `<path d="M${x - 6} ${y}h13" stroke="#e5b844" stroke-width="5" stroke-linecap="round"/><path d="M${x - 5} ${y + 1.500}h12" stroke="#c4972c" stroke-width="2" stroke-linecap="round"/>`;
    add('tp-relay', '320 226', 'はみがきこは、こなをうったひと、チューブをつくったひと、はみがきをチューブにいれたひと、フッそのちからをみつけたひと、フッそをいれたひと、のリレーでいまのかたちになった', `
      ${bg(226, '#d3e8ee')}<path d="M0 96Q80 78 160 92T320 88V126H0Z" fill="#a9c79a"/><rect y="116" width="320" height="110" fill="#c67f66"/><path d="M0 116H320V120H0Z" fill="#e8a58c"/><path d="M0 162H320M0 206H320" stroke="#fbead3" stroke-width="2" opacity=".8"/>
      ${XS.map(x => `<circle cx="${x}" cy="42" r="27" fill="#f7dc9f"/><path d="M${x - 5} 67L${x} 77L${x + 5} 67Z" fill="#f7dc9f"/>`).join('')}
      ${heap(33, 52, 18, 20, '#fffdf8', '#e0dccb')}<path d="M13 52H53V55H13Z" fill="#a97b52"/>
      ${tu(78, 42, 24, 8.5, { ...TIN, band: '#d98472' }, -10)}
      ${tu(138, 46, 24, 8.5, LION, -14)}<path d="M173 37q7 -3 9 3" stroke="#f2b9b4" stroke-width="5" fill="none" stroke-linecap="round"/>
      ${tooth(219, 43, 0.52, WHITE, '#d3d8d6', '<path d="M-14 -20q9 -7 13 1q0 10 -9 9q-7 -2 -4 -10zM4 -8q8 -4 10 3q-2 8 -8 5q-4 -3 -2 -8z" fill="#b5834f"/>')}${fs([[238, 32], [241, 45], [236, 56]], 4)}
      ${tu(265, 42, 24, 9, GREEN, -10)}${fs([[276, 57], [286, 60], [296, 55]], 3.4)}
      ${edo(33, 154, 1.35, { top: '#5f9f7f', arm: arms('#5f9f7f', DOWN, [15, -20]) })}
      ${person(97, 154, 1.35, { top: '#6a78a0', bottom: '#5a5046', hair: '#6b4a35', arm: arms('#6a78a0', [-13, -20], [15, -20]) })}
      ${person(160, 154, 1.35, { top: '#e0a55f', bottom: '#4a4f5c', hair: '#8a8178', arm: arms('#e0a55f', [-13, -20], [15, -20]) })}
      ${person(223, 154, 1.35, { top: '#f6f3ea', bottom: '#5a5046', hair: '#6b4a35', arm: arms('#dfe2dc', [-13, -20], [15, -20]) })}
      ${person(287, 154, 1.35, { top: '#7a62a8', bottom: '#5a5f70', hair: '#3f3a36', arm: arms('#7a62a8', [-13, -20], DOWNR) })}
      ${XS.slice(0, 4).map(x => stick(x + 32, 127)).join('')}
      ${[['こな', '1625'], ['チューブ', '1841'], ['いれる', '1880'], ['フッそ', '1901'], ['いれる', '1956']].map(([a, b], i) => `${T(XS[i], 180, a, 13, WHITE)}${B(XS[i], 199, b, 14, WHITE)}`).join('')}
      ${T(160, 220, 'リレーで いまの かたちに', 13, WHITE)}`);
  }

  {
    // ふたを はずした くち。(x, y) が つけね
    const neck = (x, y, r, c, d) => `<rect x="${x}" y="${y - r}" width="15" height="${r * 2}" rx="2" fill="${c}"/><path d="M${x} ${R1(y + r * 0.3)}h15v${R1(r * 0.7 - 2)}q0 2 -2 2h-13z" fill="${d}"/><path d="M${x + 4} ${y - r}v${r * 2}M${x + 9} ${y - r}v${r * 2}" stroke="${d}" stroke-width="1.600"/>`;
    const none = o => ({ ...o, cap: 'none', cd: 'none' });
    add('tp-look-paint-tube', '320 234', 'えのぐのチューブとはみがきこのチューブをならべて、おしりのとじかたとくちのかたちをくらべる', `
      ${bg(234, '#cfa87a')}<path d="M0 58H320M0 124H320M0 186H320" stroke="#bd9464" stroke-width="2"/>
      <path d="M22 40L300 34L306 196L16 200Z" fill="#2a2924" opacity=".1"/><path d="M18 36L302 32L304 190L14 194Z" fill="#fbf6e8"/><path d="M276 176q-20 -8 -34 0t-30 -2" stroke="#6a98bd" stroke-width="5" fill="none" stroke-linecap="round" opacity=".5"/>
      ${shadow(130, 98, 88, 5)}${tu(52, 76, 130, 20, none({ ...TIN, band: '#c9634e' }))}<path d="M52 56H61V96H52Z" fill="#aab3b5"/><path d="M55 56V96M58.500 56V96" stroke="#7d878b" stroke-width="1.400"/>${neck(190, 76, 7, '#c3c8c9', '#8d979a')}<path d="M206 76q8 -5 12 1q3 6 -3 7" stroke="#c9634e" stroke-width="7" fill="none" stroke-linecap="round"/>
      <rect x="240" y="66" width="17" height="18" rx="3" fill="#4a4f52"/><path d="M240 78h17v3q0 3 -3 3h-11q-3 0 -3 -3z" fill="#33383a"/>
      ${shadow(150, 169, 108, 6)}${tu(52, 142, 162, 26, none(BLUE))}${neck(224, 142, 8, '#e3e8e8', '#aab6ba')}<path d="M241 142q9 -5 13 1q3 6 -3 7" stroke="#8fd0c4" stroke-width="8" fill="none" stroke-linecap="round"/>
      <rect x="268" y="129" width="22" height="26" rx="3" fill="#4f7fa8"/><path d="M268 146h22v6q0 3 -3 3h-16q-3 0 -3 -3z" fill="#3d6688"/>
      ${B(118, 81, 'えのぐ', 14, WHITE)}${B(140, 147, 'はみがきこ', 14, WHITE)}
      <g class="lb"><path d="M72 20L56 62M72 20L34 60V128L56 130" stroke="${INK}" stroke-width="1.300" fill="none"/><path d="M228 20L198 70M228 20L230 136" stroke="${INK}" stroke-width="1.300" fill="none"/>${[[56, 62], [56, 130], [198, 70], [230, 136]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>`).join('')}</g>
      ${tag(78, 20, 'おしりの とじかた')}${tag(236, 20, 'くちの かたち')}
      ${B(160, 218, 'にて いる ところは どこ？', 15)}`);
  }

  // ---------- ことば ----------
  add('tp-w-dictionary', '320 236', 'じしょでは「はみがきこ」は、まず「はブラシにつけるこな」で、そのあとに「ねったものにもいう」とつづく。いちばんふるいれいはえどじだいのおわり', `
    ${bg(236, '#b98e63')}<path d="M0 60H320M0 130H320M0 196H320" stroke="#a87c52" stroke-width="2"/>
    <path d="M14 40H306V196H14Z" fill="#2a2924" opacity=".14" transform="translate(5 7)"/><path d="M10 34H310V194H10Z" fill="#a84c39"/><path d="M10 186H310V194H10Z" fill="#84382a"/>
    <path d="M18 34Q90 20 160 36Q230 20 302 34V182Q230 170 160 186Q90 170 18 182Z" fill="#e6d8b9"/><path d="M18 30Q90 16 160 32V182Q90 166 18 178Z" fill="#fdf6e3"/><path d="M160 32Q230 16 302 30V178Q230 166 160 182Z" fill="#fbf0d6"/><path d="M160 32Q176 26 188 25V171Q172 174 160 182Z" fill="#2a2924" opacity=".07"/>
    ${B(88, 48, '「はみがきこ」', 15)}
    ${num(36, 72, 1)}${T(52, 77, 'はブラシに つける', 12, '', 'start')}${B(88, 98, 'こな', 17, '#a84c39')}
    ${heap(62, 158, 32, 34)}<path d="M26 158H98V162H26Z" fill="#c9a27c"/>${at(104, 144, `<path d="M0 -13H20V0H0Z" fill="#fff"/><path d="M4 -12V0M10 -12V0M16 -12V0" stroke="#a9cbd6" stroke-width="2.200"/><path d="M-4 0H46Q50 0 50 4T46 8H-4Q-8 8 -8 4T-4 0Z" fill="#e0a55f"/>${heap(10, -12, 9, 7)}`)}
    ${num(182, 72, 2)}${T(198, 77, 'ねった ものにも', 12, '', 'start')}${B(232, 98, 'いう', 17, '#a84c39')}
    ${tu(184, 140, 50, 15, BLUE)}<path d="M255 140q12 -8 18 0t20 -3" stroke="#8fd0c4" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M257 137q10 -6 16 0" stroke="#e0f4ef" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    ${T(160, 219, 'いちばん ふるい れい：えどじだいの おわり', 13, WHITE)}`);

  add('tp-w-kona', '320 236', 'えどじだいのはみがきはこな。いまはペースト。こなのじだいのよびかたが、そのままのこった', `
    ${bg(236, '#e6d9bd')}<path d="M12 40H70V150H12Z" fill="#fbf6e8"/><path d="M12 40H70V150H12ZM41 40V150M12 77H70M12 113H70" stroke="#a97b52" stroke-width="3" fill="none"/><path d="M160 0H320V170H160Z" fill="#cfe5e6"/><path d="M160 66H320M160 110H320M210 66V110M270 66V110M186 110V160M240 110V160M296 110V160" stroke="#e6f3f3" stroke-width="2.500"/>
    <rect y="156" width="160" height="80" fill="#a97b52"/><path d="M0 156H160V161H0Z" fill="#cfa27a"/><path d="M160 156H320V236H160Z" fill="#7f9fab"/><path d="M160 156H320V162H160Z" fill="${WHITE}"/>
    ${edo(48, 192, 1.95, { top: '#5f9f7f', arm: arms('#5f9f7f', DOWN, [13, -25]) })}<path d="M70 146L84 128" stroke="#e3c48c" stroke-width="4" stroke-linecap="round"/><path d="M80 130l3 -10M83 131l7 -8M85 134l9 -4" stroke="#f0dcae" stroke-width="2.600" stroke-linecap="round"/>
    ${shadow(122, 194, 34, 5)}${bag(118, 192, 0.95)}${heap(140, 196, 16, 11)}
    ${person(276, 192, 1.95, { top: '#e5b844', bottom: '#4f6f8c', arm: arms('#e5b844', [-13, -23], DOWNR) })}
    <path d="M222 140l34 9" stroke="#c9634e" stroke-width="5" stroke-linecap="round"/><path d="M222 140l12 3.200l2.500 -9l-12 -3.200z" fill="${WHITE}"/><path d="M225 129.500l11 3" stroke="#8fd0c4" stroke-width="6" stroke-linecap="round"/>
    ${shadow(212, 194, 38, 5)}${tu(174, 178, 50, 14, BLUE)}<path d="M240 178h7" stroke="#8fd0c4" stroke-width="9" stroke-linecap="round"/>
    <path d="M160 58V236" stroke="${WHITE}" stroke-width="4"/><g class="lb"><circle cx="160" cy="130" r="11" fill="${WHITE}"/>${next(157, 130)}</g>
    <path d="M0 0H320V54H0Z" fill="#5f7f94"/>${T(160, 22, 'よびかたは', 13, WHITE)}${B(160, 43, '「はみがき こ」の まま', 16, WHITE)}
    ${B(80, 219, 'えど：こな', 15, WHITE)}${B(240, 213, 'いま：ペースト', 14.5, WHITE)}${T(240, 229, 'チューブいりは 1911ねん', 12, WHITE)}`);

  // ふさようじ。(0,0) が まんなか、左が ふさ
  const fusa = (k, x, y, r) => at(x, y, `${rep(9, i => { const a = i - 4; return `<path d="M-28 ${R1(a * 1.1)}Q-42 ${R1(a * 1.8)} ${-54 + Math.abs(a)} ${R1(a * 3.1)}" stroke="${['#f0dcae', '#dcc08a'][i % 2]}" stroke-width="2.600" fill="none" stroke-linecap="round"/>`; })}<path d="M-30 -6H26L54 0L26 6H-30Q-33 0 -30 -6Z" fill="#e3c48c"/><path d="M-31 1.500H48L26 6H-30Z" fill="#bf9759"/>`, k, r);
  add('tp-w-yoji', '320 232', 'じしょの「はみがき」には、みがくこと、はにつけるもの、はみがきようじ、の3つのいみがある', `
    ${bg(232, '#cbb48c')}<path d="M0 0H320V44H0Z" fill="#8a6449"/><path d="M0 40H320V46H0Z" fill="#6b4a35"/><rect y="176" width="320" height="56" fill="#a5784c"/><path d="M0 176H320V181H0Z" fill="#c79a6c"/>
    ${[8, 112, 216].map(x => `<path d="M${x} 52H${x + 96}V178H${x}Z" fill="#7d5a3c"/><path d="M${x + 4} 56H${x + 92}V174H${x + 4}Z" fill="#fbf4e0"/>`).join('')}<path d="M220 56H308V174H220Z" fill="#f7e2ae"/>
    ${edo(52, 172, 1.75, { top: '#6a98bd', arm: arms('#6a98bd', DOWN, [8, -25]), mouth: 'M-1.500 -27.500Q0 -26.200 1.500 -27.500' })}<path d="M55 124.500L74 131" stroke="#d2ab6a" stroke-width="3.500" stroke-linecap="round"/><path d="M81 106l2 -7M86 112l7 -3M85 120l7 2" stroke="#8fc0dc" stroke-width="2.600" stroke-linecap="round"/>
    ${shadow(160, 168, 38, 4)}${bag(152, 167, 0.98)}${heap(184, 169, 17, 14)}
    ${shadow(262, 156, 34, 4)}${fusa(0.78, 264, 130, -38)}
    ${B(160, 28, '「はみがき」の 3つの いみ', 16, WHITE)}
    ${[[23, 'みがく こと'], [127, 'つける もの'], [236, 'ようじ']].map(([x, s], i) => `${num(x, 73, i + 1)}${T(x + 13, 77.5, s, 11.6, '', 'start')}`).join('')}
    ${T(160, 210, 'えどでは どうぐも「はみがき」', 14.5, WHITE)}`);

  add('tp-w-neri', '320 234', 'こなにグリセリンやあわのもとをくわえてねったのが「ねりはみがき」。にほんではじめては1888ねんのしせいどう', `
    ${bg(234, '#e3d6bb')}<path d="M0 0H320V8H0ZM78 0h6V120h-6zM232 0h6V120h-6z" fill="#b08a62"/><rect y="118" width="320" height="116" fill="#a97b52"/><path d="M0 118H320V124H0Z" fill="#cfa27a"/>
    ${shadow(52, 155, 38, 5)}${heap(52, 130, 28, 30)}${bowl(52, 128, 36, 25, '#6a98bd', '#4f7fa8')}
    ${shadow(152, 156, 42, 5)}<path d="M126 84H142V98Q152 102 152 112V150Q152 155 147 155H121Q116 155 116 150V112Q116 102 126 98Z" fill="#eef7f8"/><path d="M119 118H149V149Q149 152 146 152H122Q119 152 119 149Z" fill="#f3dc8f"/><path d="M140 118H149V149Q149 152 146 152H136Q141 140 140 118Z" fill="#d9bf6a"/><path d="M123 108V144" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/><rect x="124" y="76" width="20" height="10" rx="3" fill="#a87c52"/>
    <path d="M160 128H190V150Q190 155 185 155H165Q160 155 160 150Z" fill="#fbf6e8"/><path d="M181 128H190V150Q190 155 185 155H177Q182 146 181 128Z" fill="#d9cfb4"/><path d="M158 121H192V130H158Z" fill="#c9634e"/>${[[170, 139, 4.500], [178, 145, 3.500], [180, 136, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#a9d3e4"/><circle cx="${x - 1}" cy="${y - 1}" r="1.200" fill="#fff"/>`).join('')}
    ${arrow(214, 138, 90, 10, '#e0a55f', 8)}
    ${shadow(266, 158, 48, 6)}<ellipse cx="266" cy="120" rx="42" ry="10" fill="#8f5f3f"/><path d="M238 121Q240 98 264 98T294 121Q266 130 238 121Z" fill="#fbf4ea"/><path d="M272 99Q292 102 294 121Q282 125 270 125.500Q286 114 272 99Z" fill="#dccfb9"/><path d="M246 113q12 -8 24 -3t18 1" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M280 106L300 76" stroke="#7d5a3c" stroke-width="10" stroke-linecap="round"/><path d="M279 102L297 76" stroke="#a87c52" stroke-width="4" stroke-linecap="round"/><path d="M224 120Q266 140 308 120L294 152Q292 157 286 157H246Q240 157 238 152Z" fill="#b0764e"/><path d="M290 126L308 120L294 152Q292 157 286 157H274Q286 146 290 126Z" fill="#8f5a38"/>
    ${B(98, 144, '＋', 22, WHITE)}
    ${B(160, 32, 'ねり はみがき', 18)}${tag(52, 78, 'こな', 52, 104)}${tag(142, 58, 'グリセリン など', 134, 134)}${tag(254, 58, 'ねって かたまり', 256, 108, 11.6)}
    ${T(160, 191, 'にほんで はじめて', 13.5, WHITE)}${B(160, 214, '1888ねん しせいどう', 16, WHITE)}`);

  add('tp-w-ren', '320 236', 'ライオンは1911ねんに「れんはみがき」とひへんのじをつかった。いまのじしょでは、ふつうはつかわないじのしるしがついている', `
    ${bg(236, '#cfae82')}<path d="M160 0H320V236H160Z" fill="#b7ccc6"/><path d="M0 176H160V236H0Z" fill="#a5784c"/><path d="M160 176H320V236H160Z" fill="#7f9b93"/><path d="M0 176H160V181H0Z" fill="#c79a6c"/><path d="M160 176H320V181H160Z" fill="#d6e4df"/>
    <path d="M20 34H140V50H20Z" fill="#6b4a35"/><path d="M14 30L80 18L146 30V38H14Z" fill="#54636b"/><path d="M44 46v12M116 46v12" stroke="#4a4f52" stroke-width="4"/><path d="M30 56H130V158H30Z" fill="#7d5a3c"/><path d="M36 62H124V152H36Z" fill="#f3e0b4"/><path d="M116 62H124V152H36V146H116Z" fill="#dcc48e"/>
    <path d="M22 172C6 166 6 148 17 138C17 146 23 146 23 138C23 128 27 124 32 118C32 130 44 138 43 154C42 166 34 173 22 172Z" fill="#e0793f"/><path d="M24 171C15 168 15 158 22 152C23 158 28 156 29 148C36 156 36 169 24 171Z" fill="#f5c65a"/>
    <path d="M178 64H308V170H178Z" fill="#a84c39"/><path d="M182 62Q212 52 243 64Q274 52 304 62V160Q274 152 243 164Q212 152 182 160Z" fill="#fdf6e3"/><path d="M243 64Q256 58 264 57V155Q252 158 243 164Z" fill="#2a2924" opacity=".07"/>${[196, 208, 220].map(x => `<path d="M${x} 72V144" stroke="#cfc3a5" stroke-width="3" stroke-dasharray="7 3"/>`).join('')}
    <g class="lb"><text class="tx" x="80" y="131" text-anchor="middle" style="font-size:66px;letter-spacing:0;font-weight:700">煉</text><text class="tx" x="267" y="128" text-anchor="middle" style="font-size:52px;letter-spacing:0;font-weight:700">練</text></g>
    ${ng(130, 62, 14)}
    ${tag(230, 24, 'どちらも「ねる」', null, null, 14)}
    ${tag(80, 168, 'ひへん', 58, 122)}
    ${B(80, 201, '1911 ライオンの なまえ', 12.5, WHITE)}${T(80, 222, 'いまの じしょでは × しるし', 11.8, WHITE)}${B(240, 206, 'いまの じしょ', 15, WHITE)}`);

  const mini = (x, y, c) => `<path d="M${x - 8} ${y}h16l-3 19h-10z" fill="${WHITE}"/><path d="M${x - 5} ${y + 5}h10l-1.500 10h-7zM${x - 4} ${y + 19}h8v7h-8z" fill="${c}"/><path d="M${x + 4} ${y}h4l-3 19h-3z" fill="#7d99a6" opacity=".35"/>`;
  add('tp-w-catalog', '320 236', '1915ねんのライオンのカタログでは、こなのはみがきが32、ねりはみがきが6。いまはほとんどがねりはみがき', `
    ${bg(236, '#b98e63')}<path d="M0 70H208M0 140H208" stroke="#a87c52" stroke-width="2"/><path d="M212 0H320V236H212Z" fill="#cfe5e6"/><path d="M212 0h4V236h-4z" fill="${WHITE}"/>
    <path d="M12 42H204V196H12Z" fill="#2a2924" opacity=".15"/><path d="M8 36H200V190H8Z" fill="#fbf1d9"/><path d="M134 36H142V190H134Z" fill="#e0cfa6"/>
    ${['#f0cf73', '#e8a69a', '#a9cfe0', '#b5d3a8'].map((c, k) => `<path d="${rep(32, i => (i * 3 + (i >> 3)) % 4 === k ? `M${14 + i % 8 * 14.6} ${50 + (i >> 3) * 27}h12l1 18h-14z` : '')}" fill="${c}"/>`).join('')}<path d="${rep(32, i => `M${R1(14 + i % 8 * 14.6)} ${50 + (i >> 3) * 27}h12v5h-12z`)}" fill="#c9634e"/>
    ${rep(6, i => tu(152, 56 + i * 18, 26, 6.5, LION))}
    <path d="M222 30H312V178H222Z" fill="#a97b52"/><path d="M227 35H307V173H227Z" fill="#e6d2ae"/>${[0, 1, 2, 3].map(r => `${rep(4, i => (r === 2 && i === 3) ? bag(297, 137, 0.3) : mini(237 + i * 20, 41 + r * 34, ['#6a98bd', '#7fb58f', '#d98472'][(i + r) % 3])).trim()}<rect x="227" y="${68 + r * 34 + (r === 3 ? 0 : 0)}" width="80" height="4" fill="#a97b52"/>`).join('')}
    ${B(104, 23, '1915ねんの カタログ', 15, WHITE)}${B(267, 21, 'いま', 15)}
    ${tag(70, 173, 'こな 32', null, null, 14)}${tag(170, 173, 'ねり 6', null, null, 14)}
    <path d="M212 194H320V236H212Z" fill="#5f8794"/>${T(267, 212, 'ほとんど', 13, WHITE)}${B(267, 229, 'ねり', 14, WHITE)}
    ${T(104, 219, 'むかしは こなが おおい', 13.5, WHITE)}`);

  {
    const it = (x, y, i) => i % 3 === 2 ? `<path d="M${x - 5} ${y - 22}h10v5h2q3 1 3 4v13h-20v-13q0 -3 3 -4h2z" fill="#a9d3e4"/><path d="M${x - 5} ${y - 26}h10v5h-10z" fill="#4f7fa8"/>` : up(x, y - 26, 16, 7, [GREEN, BLUE, RED][i % 3 === 0 ? 0 : 1]);
    const jar = (x, y) => `<path d="M${x - 10} ${y - 14}h20v11q0 3 -3 3h-14q-3 0 -3 -3z" fill="#f2b9b4"/><path d="M${x - 11} ${y - 19}h22v6h-22z" fill="#c9777a"/>`;
    const med = (x, y) => `<path d="M${x - 11} ${y - 22}h22v22h-22z" fill="#a9c6e0"/><path d="M${x + 5} ${y - 22}h6v22h-6z" fill="#7da5c6"/><path d="M${x - 5} ${y - 11}h9M${x - .5} ${y - 15.500}v9" stroke="#fff" stroke-width="3.500"/>`;
    add('tp-w-law', '320 236', 'くには「しまざい」とよび、けしょうひん、いやくぶがいひん、いやくひんにわける。うっているものの、だいぶぶんはいやくぶがいひん', `
      ${bg(236, '#f0e3cd')}<rect y="196" width="320" height="40" fill="#b98e63"/><path d="M0 0H320V40H0Z" fill="#5f7f94"/><path d="M0 36H320V40H0Z" fill="#4a6677"/>
      ${[[6, 78, '#d3b48a'], [88, 144, '#7fb58f'], [236, 78, '#d3b48a']].map(([x, w, c]) => `<path d="M${x} 48H${x + w}V200H${x}Z" fill="#a97b52"/><path d="M${x + 5} 78H${x + w - 5}V194H${x + 5}Z" fill="#fbf4e4"/><path d="M${x + 5} 78H${x + w - 5}V84H${x + 5}Z" fill="#2a2924" opacity=".1"/><path d="M${x} 48H${x + w}V74H${x}Z" fill="${c}"/>${[114, 152, 190].map(y => `<path d="M${x + 5} ${y}H${x + w - 5}V${y + 4}H${x + 5}Z" fill="#c9a27c"/>`).join('')}`).join('')}
      <path d="M88 48H232V74H88Z" fill="#477f63"/>
      ${rep(18, i => it(104 + (i % 6) * 22.4, 113 + Math.floor(i / 6) * 38, i + Math.floor(i / 6)))}
      ${jar(32, 152)}${jar(60, 152)}${med(275, 152)}
      ${B(160, 25, 'くにの よびかた：しまざい', 15.5, WHITE)}${T(45, 65.5, 'けしょうひん', 11.8)}${B(160, 66, 'いやくぶがいひん', 14.5, WHITE)}${T(275, 65.5, 'いやくひん', 12)}
      <path d="M160 199l9 11h-18z" fill="#fbf1d9"/>${T(160, 225, 'うって いる ものの だいぶぶん', 14, WHITE)}`);
  }

  add('tp-w-three-names', '320 238', 'おなじものを、ひとは「はみがきこ」、メーカーは「ハミガキ」、くには「しまざい」とよぶ', `
    ${bg(238, '#d3e8ee')}${cloud(40, 28, 0.7)}${cloud(286, 34, 0.7)}<path d="M0 166Q90 150 180 164T320 160V200H0Z" fill="#a9c79a"/><rect y="184" width="320" height="54" fill="#c4ad84"/><path d="M0 184H320V188H0Z" fill="#dcc9a5"/>
    <ellipse cx="160" cy="48" rx="86" ry="32" fill="#fdf3cf"/>${tu(104, 40, 80, 17, BLUE)}
    ${person(55, 194, 1.6, { top: '#e5b844', bottom: '#4f6f8c', arm: arms('#e5b844', [-10, -25], DOWNR), mouth: 'M-2 -28Q0 -25 2 -28' })}
    <path d="M118 158L134 146V158L150 146V158L166 146V190H118Z" fill="#c67f66"/><path d="M166 134H202V190H166Z" fill="#b56f57"/><path d="M178 134V112H188V134Z" fill="#8a5a48"/><path d="M118 160H166V164H118Z" fill="#a5624c"/>${[126, 142].map(x => `<rect x="${x}" y="169" width="10" height="10" fill="#f6e6b8"/>`).join('')}<path d="M176 160H194V190H176Z" fill="#7d8d96"/><path d="M176 166H194M176 172H194M176 178H194M176 184H194" stroke="#5d6c75" stroke-width="1.500"/><path d="M174 144h22v8h-22z" fill="#cfe4ea"/>
    <path d="M226 152H304V190H226Z" fill="#d5dadb"/><path d="M246 136H284V152H246Z" fill="#c3cbcc"/><path d="M243 138L265 124L287 138Z" fill="#8fa3ad"/><path d="M265 124L287 138H270Z" fill="#6f8794"/><path d="M222 150H308V156H222Z" fill="#93a5a8"/>${[232, 246, 278, 292].map(x => `<path d="M${x} 158h7v30h-7z" fill="#f7f5ee"/><path d="M${x + 5} 158h2v30h-2z" fill="#b0bbbe"/>`).join('')}<path d="M258 166H272V190H258Z" fill="#6f7f88"/>
    ${bubble(8, 92, 94, 28, 55, 130, '#fbdf9a')}${bubble(114, 84, 92, 28, 160, 130)}${bubble(222, 84, 90, 28, 265, 122)}
    ${B(55, 111, 'はみがきこ', 14.5)}${B(160, 103, 'ハミガキ', 14.5)}${B(267, 103, 'しまざい', 14.5)}
    ${T(160, 73, 'おなじ もの', 12.5)}
    ${T(55, 213, 'ひと', 14)}${T(160, 213, 'メーカー', 14)}${T(265, 213, 'くに', 14)}${T(160, 232, 'よびかたが 3つ', 13)}`);

  add('tp-w-english', '320 236', 'えいごでも、こなのことば（1542ねん）がペーストのことば（1832ねん）より300ねんほどふるい', `
    ${bg(236, '#dcd2bd')}<path d="M0 40H320" stroke="#c9bb9c" stroke-width="3"/><rect y="150" width="320" height="86" fill="#8f6b4c"/><path d="M0 150H320V156H0Z" fill="#b0835a"/>
    <path d="M8 158H312V182H8Z" fill="#f0cf73"/><path d="M8 176H312V182H8Z" fill="#cfa94c"/><path d="M34 158H90V176H34Z" fill="#e09d62"/>${rep(10, i => `<path d="M${34 + i * 28} 158v${i % 2 ? 6 : 10}" stroke="#7d5a35" stroke-width="2"/>`)}
    <path d="M113.500 158v18M275.900 158v18" stroke="#a84c39" stroke-width="4"/>
    ${shadow(56, 151, 32, 4)}${tooth(52, 121, 0.92)}<path d="M66 96Q88 88 96 104L92 124Q76 126 68 116Z" fill="#d98472"/><path d="M84 92Q94 94 96 104L92 124L82 124Q90 108 84 92Z" fill="#b8604e"/><path d="M34 92q6 -8 14 -8M30 84q8 -9 18 -9" stroke="#8d9ca4" stroke-width="2.600" fill="none" stroke-linecap="round"/>
    ${shadow(138, 151, 28, 4)}<path d="M112 120H158V143Q158 150 151 150H119Q112 150 112 143Z" fill="#a9c6e0"/><path d="M146 120H158V143Q158 150 151 150H139Q148 140 146 120Z" fill="#7da5c6"/>${heap(135, 121, 23, 22)}
    ${shadow(268, 151, 34, 4)}<path d="M238 118H298V141Q298 150 289 150H247Q238 150 238 141Z" fill="#f4f2ea"/><path d="M284 118H298V141Q298 150 289 150H275Q286 138 284 118Z" fill="#cdd5d6"/><ellipse cx="268" cy="118" rx="30" ry="8" fill="#dfe4e3"/><path d="M243 118Q246 104 262 108T292 116Q290 124 268 124T243 118Z" fill="#f2b9b4"/><path d="M252 114q10 -6 18 -1t14 2" stroke="#fbdcd8" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M238 131H298V136H238Z" fill="#6a98bd"/>
    <path d="M168 134H226" stroke="#a84c39" stroke-width="3"/><path d="M174 127L166 134L174 141M220 127L228 134L220 141" stroke="#a84c39" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${T(197, 104, '300ねん', 13)}${T(197, 120, 'ほど', 13)}
    ${tag(160, 23, 'えいごも こなが さき', null, null, 15)}
    ${tag(56, 64, 'こする もの', null, null, 12.5)}${tag(138, 82, 'こな', null, null, 13)}${tag(266, 82, 'ペースト', null, null, 13)}
    ${B(56, 201, '1400ねんだい', 12.5, WHITE)}${B(133, 201, '1542', 15, WHITE)}${B(272, 201, '1832', 15, WHITE)}
    ${T(160, 224, 'じしょに さいしょに でた とし', 13, WHITE)}`);

  add('tp-w-fricare', '320 268', 'デンティフリスは、ラテンごの「は」と「こする」から。「こする」は、まさつとおなじねっこ', `
    ${bg(268, '#d3e8ee')}<path d="M0 132Q80 118 160 130T320 126V160H0Z" fill="#a9c79a"/><rect y="146" width="320" height="122" fill="#a97f57"/><path d="M0 146H320V153H0Z" fill="#8fb583"/><path d="M0 214Q160 200 320 214V268H0Z" fill="#8f6946"/>
    <path d="M84 158Q66 176 66 196M92 158Q110 186 196 196M238 158Q232 176 222 194" stroke="#e0c08a" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M73 172Q58 176 46 172M130 183Q136 172 150 172M234 174Q250 180 262 174" stroke="#e0c08a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M78 160L82 112H94L100 160Z" fill="#8a6449"/><path d="M90 112h4L100 160H91Z" fill="#6b4a35"/><path d="M228 160L232 112H244L250 160Z" fill="#8a6449"/><path d="M240 112h4L250 160H241Z" fill="#6b4a35"/>
    ${[88, 238].map(x => `<circle cx="${x - 38}" cy="84" r="28" fill="#6fa583"/><circle cx="${x + 38}" cy="84" r="28" fill="#5a9070"/><circle cx="${x}" cy="76" r="44" fill="#6fa583"/><circle cx="${x}" cy="76" r="33" fill="#dcefdd"/>`).join('')}
    ${tooth(88, 88, 0.72)}<path d="M72 61l-4 8M80 61l-2 8M88 61v8M96 61l3 8" stroke="#8fb6c6" stroke-width="3" stroke-linecap="round"/><path d="M68 54H112" stroke="#e5b844" stroke-width="7" stroke-linecap="round"/>
    <g transform="translate(238 80) rotate(-24)"><path d="M-30 1H-16Q-12 -6 -4 -7H20Q25 -7 25 -3T20 1L4 4L-14 8H-30Z" fill="#e6b48e"/><path d="M-30 -2H-22V10H-30Z" fill="#6a98bd"/></g><g transform="translate(238 80) rotate(-24)"><path d="M29 6H16Q12 -3 4 -4H-16Q-21 -4 -21 0T-16 4L-6 5Q-14 5 -14 9T-8 13H16L29 16Z" fill="#f3cfae"/><path d="M-6 5L6 6" stroke="#d9a983" stroke-width="1.600" stroke-linecap="round"/><path d="M22 4H31V17H22Z" fill="#c9634e"/></g><path d="M224 64q-4 -4 0 -8t0 -8M238 60q-4 -4 0 -8t0 -8" stroke="#e0793f" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M22 194H110Q118 194 118 202V230Q118 238 110 238H22Q14 238 14 230V202Q14 194 22 194Z" fill="${WHITE}"/><path d="M152 192H298Q306 192 306 200V230Q306 238 298 238H152Q144 238 144 230V200Q144 192 152 192Z" fill="#fbdf9a"/>
    ${B(66, 212, 'デンティ', 14.5)}${T(66, 230, '＝ は', 13)}${B(225, 211, 'フリカーレ', 14.5)}${T(225, 230, '＝ こする', 13)}${B(131, 222, '＋', 18, WHITE)}
    ${tag(88, 18, 'デンティフリス', null, null, 14)}${tag(238, 18, 'まさつ（フリクション）', null, null, 12.5)}
    ${tag(88, 128, 'はを こする もの', null, null, 11.8)}${tag(268, 166, 'おなじ ねっこ', 229, 182, 11.8)}
    ${T(160, 258, 'むかしの ラテンごが もと', 13, WHITE)}`);

  add('tp-look-words', '320 238', 'みてみよう：はこのしょうひんめいと、すみの「いやくぶがいひん」か「けしょうひん」かのちいさなじをみる', `
    ${tiles(238, 172)}
    ${shadow(90, 180, 66, 6)}${shadow(240, 180, 66, 6)}
    ${box(20, 52, 128, 126, '', '#3d6688')}<path d="M20 70H148V116H20Z" fill="#4f7fa8"/><path d="M20 116H148V122H20Z" fill="#8fc0dc"/>${tooth(40, 139, 0.45, '#e6f3f6', '#b9d6e0')}
    ${box(172, 52, 128, 126, '', '#477f63')}<path d="M172 70H300V116H172Z" fill="#5f9f7f"/><path d="M172 116H300V122H172Z" fill="#b5d9c1"/><path d="M184 156q0 -16 18 -20q2 18 -10 22zM192 158q6 -10 18 -8q-4 12 -18 8z" fill="#8fc49f"/>
    <rect x="38" y="156" width="108" height="18" rx="3" fill="#fbdf9a"/><rect x="212" y="156" width="84" height="18" rx="3" fill="#fbdf9a"/>
    ${B(84, 100, 'ハミガキ', 21, WHITE)}${B(236, 100, 'はみがき', 21, WHITE)}${T(88, 169.5, 'いやくぶがいひん', 11.5)}${T(259, 169.5, 'けしょうひん', 11.5)}
    ${tag(84, 24, 'しょうひんめい', 84, 78, 12.5)}${tag(236, 24, 'すみの ちいさい じ')}
    ${at(0, 0, `<g class="lb"><path d="M236 34L160 60V165H142" stroke="${INK}" stroke-width="1.300" fill="none"/><path d="M160 145L216 165" stroke="${INK}" stroke-width="1.300"/><circle cx="141" cy="165" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><circle cx="217" cy="165" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>`)}
    ${T(160, 215, 'よびかたを よそうしてから くらべる', 14)}`);

  // ---------- フッその すうじ ----------
  add('tp-ppm', '320 240', 'ppmは100まんぶんのいくつ。1000ppmは0.1パーセントで、はみがきこ100グラムにフッそが0.1グラム', `
    ${bg(240, '#e9dcc6')}<path d="M0 0H320V38H0Z" fill="#5f7f94"/><rect y="164" width="320" height="76" fill="#b98e63"/><path d="M0 164H320V170H0Z" fill="#d3ab80"/>
    ${shadow(80, 186, 66, 6)}<path d="M24 134H136L142 184H18Z" fill="#6a98bd"/><path d="M118 134H136L142 184H120Z" fill="#4f7fa8"/><path d="M12 124H148Q146 134 136 134H24Q14 134 12 124Z" fill="#e6ecee"/><path d="M100 124H148Q146 134 136 134H92Z" fill="#b5c1c6"/><rect x="46" y="146" width="68" height="26" rx="4" fill="#dcefe2"/>
    ${tu(26, 102, 84, 21, BLUE)}
    ${arrow(162, 104, 90, 18, '#c97f3e', 8)}
    ${[[78, 10], [138, 15]].map(([y, n]) => `<ellipse cx="188" cy="${y + 4}" rx="24" ry="13" fill="#2a2924" opacity=".12"/><ellipse cx="188" cy="${y}" rx="24" ry="15" fill="${WHITE}"/><ellipse cx="188" cy="${y}" rx="19" ry="11" fill="#e3ebea"/>${rep(n, i => f(R1(188 + (i % 5 - 2) * 6), R1(y + (Math.floor(i / 5) - (n / 5 - 1) / 2) * 6), 2.6))}`).join('')}
    ${B(160, 25, 'ppm ＝ 100まんぶんの いくつ', 15, WHITE)}
    ${T(80, 72, 'はみがきこ', 13)}${B(80, 164.500, '100グラム', 12)}
    ${[[78, '1000', '0.1'], [138, '1500', '0.15']].map(([y, a, b]) => `${T(218, y - 5, a + 'ppm', 15, '', 'start', 700)}${T(218, y + 14, `フッそ ${b}グラム`, 11.8, '', 'start')}`).join('')}
    ${T(160, 219, 'ほんの すこしでも はたらく', 15, WHITE)}`);

  add('tp-1500-approval', '320 236', 'にほんではながいあいだうわかぎが1000ppmだった。2017ねん3がつに1500ppmまでがみとめられた。こくさいきかくのうわかぎも1500ppm', `
    ${bg(236, '#d6e6e2')}<rect y="176" width="320" height="60" fill="#a97b52"/><path d="M0 176H320V182H0Z" fill="#cfa27a"/>
    <path d="M20 26V176" stroke="#7d8d96" stroke-width="3"/>${[176, 136, 96, 56].map((y, i) => `<path d="M14 ${y}H26" stroke="#7d8d96" stroke-width="3"/>`).join('')}
    ${shadow(98, 178, 44, 5)}${box(66, 96, 56, 80, '', '#3d6688')}<path d="M66 108H122V146H66Z" fill="#6a98bd"/><path d="M66 164H122V176H66Z" fill="#4f7fa8"/>
    ${shadow(202, 178, 44, 5)}${box(170, 56, 56, 120, '', '#477f63')}<path d="M170 68H226V106H170Z" fill="#5f9f7f"/><path d="M170 164H226V176H170Z" fill="#5f9f7f"/>${fs([[182, 122], [198, 120], [213, 124], [186, 136], [202, 138], [215, 144], [190, 150], [204, 153]], 4)}${fs([[80, 156], [96, 154], [111, 157]], 4)}
    ${arrow(156, 128, 90, 16, '#c97f3e', 9)}
    <path d="M28 56H308" stroke="#c9634e" stroke-width="3" stroke-dasharray="7 4"/>
    <circle cx="280" cy="98" r="24" fill="#7fb0d0"/><path d="M262 84q10 -10 18 -6q2 8 -6 10q-2 12 -8 8q-6 -4 -4 -12zM284 96q12 -4 16 4q-4 14 -12 16q-6 -8 -4 -20zM288 78q8 2 10 8q-8 2 -10 -8z" fill="#7fb58f"/><path d="M290 76A24 24 0 0 1 272 121Q300 112 290 76Z" fill="#2a2924" opacity=".12"/>
    ${T(84, 20, 'うわかぎ（ppm）', 13)}${tag(242, 32, 'せかいの きまりも 1500', 280, 56)}
    ${B(94, 133, '1000', 17, WHITE)}${B(198, 93, '1500', 17, WHITE)}
    ${T(94, 204, '〜2017ねん', 13.5, WHITE)}${T(94, 222, 'ながい あいだ', 12, WHITE)}${T(206, 204, '2017ねん 3がつ〜', 13.5, WHITE)}${T(206, 222, 'こい ものも みとめる', 12, WHITE)}`);

  add('tp-label-warnings', '320 236', '1000ppmをこえるはみがきこには、6さいみまんにはつかわない、てのとどかないところにしまう、フッそのこさ、をかく', `
    ${tiles(236, 196, '#cfe5e6', '#d8bd97')}${shadow(166, 204, 140, 7)}
    <path d="M22 22l10 -10h276l-10 10z" fill="#fff"/><path d="M298 22l10 -10v176l-10 14z" fill="#3d6688"/><rect x="22" y="22" width="276" height="180" fill="#f7f5ee"/><rect x="22" y="22" width="276" height="30" fill="#4f7fa8"/>
    ${[60, 106, 152].map((y, i) => `<rect x="30" y="${y}" width="260" height="42" rx="8" fill="${['#f9dcc4', '#fbe9b8', '#d5ebdb'][i]}"/>`).join('')}
    ${person(54, 98, 0.86, { top: '#e5b844', bottom: '#c9634e' })}${ng(72, 91, 8)}
    <path d="M34 124H84V128H34Z" fill="#a97b52"/>${up(48, 108, 10, 4.500, GREEN)}<path d="M64 115h12v9h-12z" fill="#6a98bd"/>${person(58, 146, 0.42, { top: '#e5b844', bottom: '#c9634e', arm: arms('#e5b844', [-7, -38], [7, -38]) })}
    ${tooth(46, 173, 0.44)}${fs([[64, 164], [74, 168], [65, 177], [76, 180]], 4.300)}
    ${B(160, 42, 'はこの うら', 15, WHITE)}
    ${T(94, 78, '6さい みまんには', 13.5, '', 'start')}${T(94, 95, 'つかわない', 13.5, '', 'start')}${T(94, 124, 'ての とどかない', 13.5, '', 'start')}${T(94, 141, 'ところに', 13.5, '', 'start')}${T(94, 178, 'フッそ 1450ppm', 15, '', 'start', 700)}
    ${T(160, 224, '1000ppmを こえる ものに かく', 14)}`);

  {
    const small = (x, y, r = 0, k = 0.44) => at(x, y, tooth(0, 0, 1), k, r);
    const bud = (x, y, r = 0) => at(x, y, '<ellipse cx="0" cy="-8" rx="36" ry="34" fill="#e8b2a4"/><path d="M-22 -26C-16 -34 -6 -32 0 -28C6 -32 16 -34 22 -26C28 -16 24 -4 20 6Q0 14 -20 6C-24 -4 -28 -16 -22 -26Z" fill="#f4e6c2"/><path d="M12 -31C16 -31 20 -29 22 -26C28 -16 24 -4 20 6Q14 9 8 9.500C16 0 20 -14 12 -31Z" fill="#dcc794"/>', 0.56, r);
    add('tp-fluorosis-why', '320 236', 'ちいさいこはあたらしいはをあごのなかでつくっているとちゅう。そのときにフッそをとりすぎると、はにちゃいろいしみのようなもようがでることがある', `
      ${bg(236, '#d9e6d8')}<path d="M196 0H320V236H196Z" fill="#f0dcc0"/>
      <path d="M8 236V96Q8 14 98 14T188 96V236Z" fill="#f3cfae"/><path d="M8 96Q8 10 98 10T188 96Q186 52 146 44Q98 60 50 44Q10 52 8 96Z" fill="#7a553c"/><circle cx="58" cy="84" r="5" fill="${INK}"/><circle cx="138" cy="84" r="5" fill="${INK}"/><circle cx="40" cy="100" r="9" fill="#e9a99a" opacity=".6"/><circle cx="156" cy="100" r="9" fill="#e9a99a" opacity=".6"/><path d="M94 96q4 4 8 0" stroke="#d29f78" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M34 118Q98 106 162 118V186Q150 204 98 204T34 186Z" fill="#8e3b30"/><path d="M34 150Q98 142 162 150V188Q150 206 98 206T34 188Z" fill="#d98a80"/><path d="M40 166Q98 158 156 166V184Q146 198 98 198T50 192Q42 190 40 184Z" fill="#edc9a4"/>
      ${[[50, 143], [74, 140], [98, 139], [122, 140], [146, 143]].map(([x, y]) => small(x, y)).join('')}
      ${[[62, 183], [98, 182], [134, 183]].map(([x, y]) => bud(x, y)).join('')}
      ${arrow(222, 128, 90, 24, '#c97f3e', 10)}
      ${shadow(268, 178, 34, 5)}${at(268, 134, tooth(0, 0, 1, WHITE, '#dcdfda', '<path d="M-16 -20q8 -7 14 -1q2 8 -6 9q-10 1 -8 -8zM3 -8q8 -5 13 0q1 7 -7 7q-8 0 -6 -7zM-13 2q6 -4 10 0q0 6 -6 5q-5 -1 -4 -5z" fill="#b5834f" opacity=".85"/>'), 1.36)}
      ${fs([[222, 74], [234, 66], [246, 74], [234, 82], [258, 66], [270, 74], [258, 82], [282, 66], [294, 74], [282, 82]], 4.500)}
      ${tag(258, 24, 'フッそを', null, null, 12.5)}${tag(258, 50, 'とりすぎると', null, null, 12.5)}
      ${tag(98, 222, 'あごの なかで つくって いる', 98, 180, 12.5)}
      ${tag(258, 197, 'しみの ような', null, null, 12.5)}${tag(258, 221, 'もよう', null, null, 12.5)}`);
  }

  const rice = (x, y, k = 1, r = -20) => at(x, y, '<ellipse rx="9" ry="4.600" fill="#fffdf4"/><path d="M8 -2A9 4.600 0 0 1 -7 2.800Q3 3 8 -2Z" fill="#dcd6c2"/><path d="M-5 -2q4 -1.500 7 -1" stroke="#fff" stroke-width="1.200" fill="none" stroke-linecap="round"/>', k, r);
  const pea = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#6a9a4e"/><circle cx="${R1(x - r * 0.12)}" cy="${R1(y - r * 0.12)}" r="${R1(r * 0.84)}" fill="#8fbf68"/><circle cx="${R1(x - r * 0.35)}" cy="${R1(y - r * 0.4)}" r="${R1(r * 0.22)}" fill="#dff0c8"/>`;
  add('tp-amount-compare', '320 262', 'としごとのりょう。2さいまではこめつぶくらい、3〜5さいはグリーンピースくらい、6さいからははぶらしぜんたい', `
    ${bg(262, '#cfe5e6')}${[['#f7dfd3', 0], ['#e2efcf', 87], ['#d3e4f0', 174]].map(([c, y]) => `<rect y="${y}" width="320" height="88" fill="${c}"/><path d="M0 ${y + 74}H320V${y + 87}H0Z" fill="#c9a27c"/><path d="M0 ${y + 74}H320V${y + 77}H0Z" fill="#e3c69d"/>`).join('')}
    <path d="M20 76Q20 50 38 50T56 76Z" fill="#f2c9a0"/><path d="M38 50Q56 50 56 76H46Q50 60 38 50Z" fill="#dcab7c"/><circle cx="38" cy="34" r="18" fill="#f3cfae"/><path d="M31 18Q38 10 46 18Q40 22 31 18Z" fill="#8a5f3f"/><circle cx="31" cy="35" r="2" fill="${INK}"/><circle cx="45" cy="35" r="2" fill="${INK}"/><circle cx="26" cy="41" r="3" fill="#e9a99a"/><circle cx="50" cy="41" r="3" fill="#e9a99a"/><path d="M34 41Q38 45 42 41" stroke="${INK}" stroke-width="1.600" fill="none" stroke-linecap="round"/>
    ${person(38, 165, 1.55, { top: '#e5b844', bottom: '#5f9f7f', long: true })}${person(38, 254, 1.75, { top: '#6a98bd', bottom: '#5a5046' })}
    ${brush(188, 52, 36, 126, '#e8a69a', '#c9777a')}${paste(206, 33, 6, 5)}
    ${brush(188, 139, 46, 126, '#8fbf68', '#6a9a4e')}${paste(211, 120, 16, 14)}
    ${brush(188, 226, 60, 126)}${paste(218, 207, 56, 12)}
    ${rice(160, 50, 0.8)}${pea(165, 134, 8)}
    ${[[36, '〜2さい', 'こめつぶ'], [123, '3〜5さい', 'グリーンピース'], [210, '6さい〜', 'はぶらし ぜんたい']].map(([y, a, b]) => `${T(66, y - 7, a, 15, '', 'start', 700)}${T(66, y + 13, b, 12, '', 'start')}`).join('')}`);

  const big = (o) => `<rect y="${o.y}" width="320" height="${o.h - o.y}" fill="${o.c}"/><rect y="${o.y}" width="320" height="5" fill="${WHITE}"/>`;
  add('tp-amount-baby', '320 214', 'はが はえてから 2さいはこめつぶ くらい。こさは900〜1000ppm', `
    ${bg(214, '#f5dfd0')}${[[14, 60], [212, 30], [296, 34], [250, 16], [132, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#fbeee4"/>`).join('')}${big({ y: 152, h: 214, c: '#c98a78' })}
    ${shadow(62, 158, 52, 6)}<path d="M20 158Q18 112 62 112T104 158Z" fill="#8fc0dc"/><path d="M70 112Q104 114 104 158H84Q96 130 70 112Z" fill="#6fa3c4"/><path d="M36 116Q62 138 88 116L84 134Q62 146 40 134Z" fill="${WHITE}"/><circle cx="62" cy="80" r="38" fill="#f3cfae"/><path d="M50 45Q62 30 78 46Q66 52 50 45Z" fill="#8a5f3f"/><circle cx="25" cy="82" r="6" fill="#f3cfae"/><circle cx="99" cy="82" r="6" fill="#e6b48e"/><circle cx="48" cy="80" r="3.600" fill="${INK}"/><circle cx="77" cy="80" r="3.600" fill="${INK}"/><circle cx="38" cy="93" r="6" fill="#e9a99a" opacity=".7"/><circle cx="87" cy="93" r="6" fill="#e9a99a" opacity=".7"/><path d="M50 91Q62 95 75 91Q74 107 62 107T50 91Z" fill="#8e3b30"/><path d="M56.500 104q6 -4 12 0q-6 5 -12 0z" fill="#e58f86"/><path d="M57 92.800h5v5.500h-5zM63 92.800h5v5.500h-5z" fill="#fff"/>
    ${brush(146, 118, 52, 176, '#e8a69a', '#c9777a')}${paste(172, 99, 8, 7)}
    <path d="M224 87H320V93H224Z" fill="#c9a27c"/><path d="M240 74H292Q288 88 276 88H256Q244 88 240 74Z" fill="#6a98bd"/><path d="M276 74H292Q288 88 276 88H270Q277 82 276 74Z" fill="#4f7fa8"/><path d="M242 74Q252 58 266 62T290 74Z" fill="#fffdf4"/>${rice(258, 70, 0.45)}${rice(268, 67, 0.45, 30)}${rice(277, 71, 0.45)}
    ${tag(104, 22, 'はが はえてから 2さい', null, null, 14)}${tag(186, 62, 'こめつぶ', 257, 71)}
    ${B(92, 191, 'こめつぶ くらい', 16, WHITE)}${tag(244, 186, '900〜1000ppm', null, null, 14)}`);

  add('tp-amount-3to5', '320 214', '3〜5さいはグリーンピース くらい。こさは900〜1000ppm', `
    ${bg(214, '#dcebc8')}<path d="M0 44H320M0 98H320M60 0V44M180 0V44M300 0V44M120 44V98M240 44V98" stroke="#ebf4dc" stroke-width="2.500"/>${big({ y: 152, h: 214, c: '#6f9468' })}
    ${shadow(62, 180, 40, 5)}${person(62, 180, 3.1, { top: '#e5b844', bottom: '#4f6f8c', long: true, hair: '#6b4a35', mouth: 'M-2.200 -28Q0 -24.800 2.200 -28' })}<path d="M0 152H320V214H0Z" fill="#6f9468"/><path d="M0 152H320V157H0Z" fill="${WHITE}"/>
    ${brush(142, 122, 66, 180, '#8fbf68', '#5f8f48')}${paste(175, 104, 22, 19)}
    <path d="M222 82Q258 100 306 62Q300 92 268 98Q238 102 222 82Z" fill="#6a9a4e"/><path d="M222 82Q252 80 306 62Q286 78 268 84Q242 92 222 82Z" fill="#a9cf86"/>${pea(248, 83, 8)}${pea(265, 80, 9)}${pea(282, 73, 8)}${pea(220, 60, 10.5)}
    ${tag(56, 22, '3〜5さい', null, null, 15)}${tag(236, 30, 'グリーンピース', 220, 57)}
    ${B(100, 191, 'グリーンピース くらい', 14.5, WHITE)}${tag(252, 186, '900〜1000ppm', null, null, 14)}`);

  add('tp-amount-6up', '320 214', '6さい〜おとなははぶらし ぜんたい。こさは1400〜1500ppm', `
    ${bg(214, '#cbdfec')}<rect x="8" y="42" width="118" height="100" rx="8" fill="#8a6449"/><rect x="13" y="47" width="108" height="100" rx="5" fill="#e6f3f6"/><path d="M80 47H104L60 147H36Z" fill="#fff" opacity=".6"/>
    ${person(88, 182, 2.75, { top: '#5f9f7f', bottom: '#4a4f5c', hair: '#3f3a36' })}${person(42, 184, 2.2, { top: '#c9634e', bottom: '#4f6f8c' })}
    ${big({ y: 146, h: 214, c: '#4f7690' })}
    ${brush(146, 118, 80, 172)}${paste(186, 99, 76, 17)}
    <path d="M148 72H224M148 66V78M224 66V78" stroke="#a84c39" stroke-width="3" stroke-linecap="round"/>
    ${tag(74, 22, '6さい〜おとな', null, null, 14.5)}${tag(214, 50, 'はしから はしまで', null, null, 13)}
    ${B(92, 187, 'はぶらし ぜんたい', 15, WHITE)}${tag(246, 182, '1400〜1500ppm', null, null, 14)}`);
})();
