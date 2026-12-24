// 場面の図 food78：たまごの ことば（ew）と たまごの いろ（ec）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, sun, plant, person, add } = window.AHA_SCENE;
  const RED = '#b8503c', f1 = v => +v.toFixed(1);
  const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
  // たまごの いろ：[おもて, かげ, ひかり]
  const BE = ['#e9c9a4', '#d1a77c', '#f6e2c8'], WH = ['#fbf8f0', '#dcd5c6', '#ffffff'], BR = ['#cc8f62', '#ad7046', '#e6b993'], BL = ['#a9d3cd', '#7fb3ae', '#d6eeea'], PA = ['#e3bf9e', '#c89d78', '#f3dcc6'];
  const mid = t => WH.map((c, i) => mix(c, BR[i], t));
  // たまご。高さ 40*s、(x, y) が下
  const egg = (x, y, s, r = 0, [a, b, c] = BE) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 -40C9 -40 15 -25 15 -15C15 -5 8 0 0 0S-15 -5 -15 -15C-15 -25 -9 -40 0 -40Z" fill="${a}"/><path d="M3 -39.500C10 -37 15 -24 15 -15C15 -5 8 0 0 0C-4 0 -8 -1 -10.500 -3C6 -3 12 -18 3 -39.500Z" fill="${b}"/><ellipse cx="-6" cy="-27" rx="3" ry="6" transform="rotate(18 -6 -27)" fill="${c}"/></g>`;
  // めんどり（右むき、足もとが 0,0、高さ約 66）：[からだ, かげ, お, あたま, はね]
  const HB = ['#dfae7c', '#c48f5e', '#a9744a', '#e8bd90', '#b27d50'], HW = ['#f8f4ea', '#dcd5c5', '#cdc4b1', '#fffdf6', '#e4dccb'], HK = ['#6b6260', '#524a4a', '#403a3c', '#7a706c', '#47403f'];
  const HEN = ([a, b, c, d, w] = HB) => `<path d="M-4 -10V0M7 -10V0M-8 0H1M3 0H12" stroke="#d99a4a" stroke-width="2.600" stroke-linecap="round"/><path d="M-33 -49C-29 -34 -16 -33 -5 -36C4 -39 6 -50 7 -57H23C23 -45 27 -31 20 -19C12 -6 -10 -5 -18 -15C-27 -24 -36 -36 -33 -49Z" fill="${a}"/><path d="M23 -52C23 -45 27 -31 20 -19C12 -6 -10 -5 -18 -15C2 -10 18 -20 16 -48Z" fill="${b}"/><path d="M-33 -49C-30 -38 -23 -34 -14 -34L-20 -24C-28 -30 -35 -40 -33 -49Z" fill="${c}"/><circle cx="15" cy="-56" r="8.500" fill="${d}"/><path d="M-13 -28Q0 -36 10 -25Q0 -11 -13 -28Z" fill="${w}"/><path d="M9 -63C8 -69 13 -70 15 -66C17 -70 22 -68 20 -63Z" fill="#d2563f"/><path d="M23 -58L30 -55L23 -52Z" fill="#e5b844"/><path d="M21 -51Q25 -46 21 -44Q18 -47 21 -51Z" fill="#d2563f"/><circle cx="18" cy="-57" r="1.600" fill="${INK}"/>`;
  const at = (x, y, s, art, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})">${art}</g>`;
  const straw = (x, y, w) => `<path d="M${x - w} ${y - 10}Q${x} ${y + 4} ${x + w} ${y - 10}Q${x + w - 4} ${y + 9} ${x} ${y + 10}T${x - w} ${y - 10}Z" fill="#d9b565"/><path d="${[-0.8, -0.5, -0.2, 0.15, 0.45, 0.75].map((k, i) => `M${(x + w * k - 7).toFixed(0)} ${y + (i % 2 ? 6 : 1)}l14 ${i % 2 ? -7 : 5}`).join('')}" stroke="#b98f42" stroke-width="2" stroke-linecap="round"/><path d="M${x - w * 0.9} ${y - 7}l-7 -5M${x + w * 0.9} ${y - 7}l7 -5" stroke="#d9b565" stroke-width="2.500" stroke-linecap="round"/>`;
  const E = 'M-98 0C-98 -46 -62 -77 -14 -77C40 -77 98 -45 98 0C98 45 40 77 -14 77C-62 77 -98 46 -98 0Z';
  const e = (k, c) => `<path transform="scale(${k} ${(1 - (1 - k) * 1.25).toFixed(4)})" d="${E}" fill="${c}"/>`;
  const cha = 'q4 -7 8 0t8 0t8 0';
  const chalaza = `<path d="M-49 0${cha}M41 0${cha}" stroke="#b9bd98" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-49 0${cha}M41 0${cha}" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const sec = (id, x, y, s, r = 0, germ = '') => `<clipPath id="${id}-c"><path transform="scale(.93 .912)" d="${E}"/></clipPath><g transform="translate(${x} ${y}) rotate(${r}) scale(${s}${r ? ` ${-s}` : ''})">${e(1, '#e2b98d')}<path d="M98 0C98 45 40 77 -14 77C-62 77 -98 46 -98 0C-90 40 -56 66 -14 66C36 66 86 38 98 0Z" fill="#c4936a"/>${e(0.945, '#fbe6df')}<g clip-path="url(#${id}-c)"><rect x="-100" y="-90" width="60" height="180" fill="#bfe0ee"/><path d="M110 -90H-58Q-82 0 -58 90H110Z" fill="#f4f6ec"/></g><ellipse cx="8" rx="65" ry="51" fill="#dde3c6"/><ellipse cx="5" cy="-4" rx="58" ry="44" fill="#e8ecd6"/>${chalaza}<circle cx="8" r="34" fill="#e59b2c"/><circle cx="5" cy="-3" r="30.500" fill="#f2b53c"/>${germ || '<path d="M-14 -12Q-8 -22 4 -24" stroke="#fbdf95" stroke-width="5" fill="none" stroke-linecap="round"/>'}</g>`;
  const thin = 'M-62 4C-66 -20 -46 -38 -22 -38C0 -52 34 -46 46 -28C68 -18 70 14 50 28C34 48 4 42 -16 42C-42 44 -60 26 -62 4Z';
  const wood = (h, c = '#c69a74', d = '#b5895f') => `${bg(h, c)}<path d="M0 52H320M0 112H320M0 172H320M0 232H320" stroke="${d}" stroke-width="2"/>`;
  const barn = (h, y, wall = '#dcc3a0', d = '#c9ab84', floor = '#d3b777') => `${bg(h, wall)}<path d="${[40, 80, 120, 160, 200, 240, 280].map(x => `M${x} 0V${y}`).join('')}" stroke="${d}" stroke-width="2"/><rect y="${y}" width="320" height="${h - y}" fill="${floor}"/><rect y="${y - 5}" width="320" height="6" fill="#a9825a"/>`;
  const bits = (list, c = '#b99a58') => `<path d="${list.map(([x, y], i) => `M${x} ${y}l${i % 2 ? 10 : 8} ${i % 2 ? -4 : 4}`).join('')}" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`;
  const hen = (x, y, s, f = 1, p = HB) => shadow(x, y, 24 * s, 4 * s) + at(x, y, s, HEN(p), f);
  // きみの いろ：カラーファンの ばんごう（1〜16）から いろを つくる
  const FAN = [[1, '#f9efb4'], [4, '#f8e08a'], [8, '#f5c640'], [12, '#ec9a30'], [16, '#d65a26']];
  const yc = n => { const i = FAN.findIndex(([k]) => k >= n); if (i < 1) return FAN[0][1]; const [a, c] = FAN[i - 1], [b, d] = FAN[i]; return mix(c, d, (n - a) / (b - a)); };
  const yolk = (x, y, r, n = 9) => { const c = yc(n); return `<circle cx="${x}" cy="${y}" r="${r}" fill="${mix(c, '#b8681c', 0.28)}"/><circle cx="${f1(x - r * 0.07)}" cy="${f1(y - r * 0.08)}" r="${f1(r * 0.9)}" fill="${c}"/><path d="M${f1(x - r * 0.62)} ${f1(y - r * 0.3)}Q${f1(x - r * 0.45)} ${f1(y - r * 0.62)} ${f1(x - r * 0.1)} ${f1(y - r * 0.7)}" stroke="${mix(c, '#ffffff', 0.55)}" stroke-width="${f1(r * 0.14)}" fill="none" stroke-linecap="round"/>`; };
  const fried = (x, y, k, r, n) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="${thin}" fill="#dfe8e2"/><path transform="scale(.84)" d="${thin}" fill="#fbfbf2"/></g>${yolk(x, y, r, n)}`;
  const plate = (x, y, r, c = '#e4e1d8', d = '#5b87a4') => `<circle cx="${x + 3}" cy="${y + 5}" r="${r}" fill="#2a2924" opacity=".16"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r - 5}" fill="${d}"/>`;
  const K = (x, y, s, size, c = '') => T(x, y, s, size, c, 'middle', 700);
  const card = (x, y, w, h, r = 6, c = WHITE) => `<rect x="${x + 2}" y="${y + 3}" width="${w}" height="${h}" rx="${r}" fill="#2a2924" opacity=".14"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  // ふきだし。(tx, ty) が しっぽの さき
  const bub = (x, y, w, s, tx, ty, size = 13) => `<g class="lb"><path d="M${tx > x ? x + 4 : x - 14} ${y + 8}L${tx} ${ty}L${tx > x ? x + 16 : x - 2} ${y + 8}Z" fill="${WHITE}"/><rect x="${x - w / 2}" y="${y - 14}" width="${w}" height="28" rx="14" fill="${WHITE}"/>${T(x, y + 4.7, s, size)}</g>`;
  const eq = (x, y, r = 12) => `<g class="lb"><circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/><path d="M${x - 6} ${y - 3.5}H${x + 6}M${x - 6} ${y + 3.5}H${x + 6}" stroke="${RED}" stroke-width="3" stroke-linecap="round"/></g>`;
  const win = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#cfe4ec"/><path d="M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}" stroke="${WHITE}" stroke-width="4"/>`;
  const half = (x, y, s, [a, b, c] = BE) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-34 -30L-24 -22L-14 -31L-4 -22L7 -31L17 -22L26 -31L34 -26C34 -8 20 0 0 0S-34 -8 -34 -30Z" fill="${a}"/><path d="M26 -31L34 -26C34 -8 20 0 0 0Q-12 0 -21 -5C8 -2 24 -12 26 -31Z" fill="${b}"/><path d="M-28 -20Q-27 -12 -22 -8" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
  // えさ：トウモロコシ・こめ・パプリカ
  const corn = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-9 22C-13 4 -9 -18 0 -24C9 -18 13 4 9 22Z" fill="#f0c03e"/><path d="M3 -22C10 -14 13 6 9 22H2Q8 0 3 -22Z" fill="#d99f2c"/><path d="M-8 -8H8M-10 0H10M-10 8H10M-3.500 -20V20M3.500 -20V20" stroke="#fbe08a" stroke-width="1.300"/><path d="M0 26C-14 22 -17 6 -14 -4C-8 4 -4 10 0 14C4 10 8 4 14 -4C17 6 14 22 0 26Z" fill="#6fa565"/><path d="M0 14C4 10 8 4 14 -4C17 6 14 22 0 26Z" fill="#528a50"/></g>`;
  const heap = (x, y, w, c, d) => `<path d="M${x - w} ${y}Q${x - w * 0.5} ${y - w * 0.62} ${x} ${y - w * 0.66}T${x + w} ${y}Q${x} ${f1(y + w * 0.22)} ${x - w} ${y}Z" fill="${d}"/><path d="${[[-0.7, -0.06], [-0.5, -0.24], [-0.42, 0], [-0.24, -0.42], [-0.18, -0.16], [0, -0.55], [0.02, -0.3], [0.06, 0], [0.24, -0.42], [0.28, -0.16], [0.5, -0.24], [0.48, 0], [0.72, -0.07]].map(([a, b], i) => `M${f1(x + a * w)} ${f1(y + b * w)}l${i % 3 ? 2 : -2} ${i % 2 ? 2 : 1}`).join('')}" stroke="${c}" stroke-width="${f1(w * 0.15)}" stroke-linecap="round"/>`;
  const CORN = ['#f4cb4c', '#d39f34'], RICE = ['#fbf7ea', '#d5cbb2'];
  const pap = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -12C8 -18 20 -14 20 -1C20 12 13 21 7 21Q3 21 0 19Q-3 21 -7 21C-13 21 -20 12 -20 -1C-20 -14 -8 -18 0 -12Z" fill="#cf4a35"/><path d="M8 -14C16 -16 20 -10 20 -1C20 12 13 21 7 21Q4 21 2 20C12 14 14 -2 8 -14Z" fill="#a93626"/><path d="M-12 -7Q-15 0 -11 8" stroke="#ec8f78" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M-2 -12Q-1 -20 -5 -24L0 -26Q4 -19 3 -12Q9 -13 10 -9Q0 -5 -10 -9Q-8 -13 -2 -12Z" fill="#5f9f6a"/></g>`;

  // ========== ことば ==========
  add('ew-tama', '320 214', '「玉子」と かくのは、かたちが まるいから とも、たましいの はいった ものと かんがえたから とも いわれる。おとに あわせた あてじ と いう かんがえも ある', `
    ${room(214, 172, '#e6d9bd', '#b9b67e')}<path d="M0 193H320M106 172L96 214M216 172L226 214" stroke="#8f8d5a" stroke-width="2.500"/>
    <path d="M22 14H98V146H22Z" fill="#b7a27c"/><path d="M26 16H94V144H26Z" fill="#7f9a8b"/><path d="M33 28H87V132H33Z" fill="#fbf4e1"/><path d="M79 28H87V132H79Z" fill="#e9dfc4"/><path d="M18 10H102V17H18ZM18 142H102V149H18Z" fill="#7d5434"/>
    <g class="lb">${K(59, 74, '玉', 42)}${K(59, 121, '子', 42)}</g>${tag(60, 160, 'たまご', null, null, 13)}
    ${shadow(122, 200, 18, 4)}${person(122, 200, 1.35, { top: '#5f9f7f', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L9 -17L5.500 -23" stroke="#5f9f7f" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="4.500" cy="-24.500" r="2" fill="#f3cfae"/>', mouth: 'M-1.200 -27H1.200' })}
    <circle cx="140" cy="136" r="3" fill="${WHITE}"/><circle cx="147" cy="126" r="4.500" fill="${WHITE}"/>
    ${[14, 66, 118].map(y => card(150, y, 162, 44, 14)).join('')}
    ${shadow(174, 54, 13, 2.500)}${egg(174, 54, 0.85)}${egg(174, 106, 0.85)}<circle cx="174" cy="92" r="9" fill="#fff3c4"/><path d="M174 98C168 98 167 91 171 88Q173 86 172 82C178 85 181 98 174 98Z" fill="#ec9a4a"/><path d="M174 97Q171 95 174 91Q177 95 174 97Z" fill="#fbe08a"/>
    <path d="M163 140Q163 130 174 130T185 140T174 150Q171 150 169 149L164 152L165 147Q163 144 163 140Z" fill="#6a98bd"/><path d="M169 137V143M174 134V146M179 137V143" stroke="${WHITE}" stroke-width="2.200" stroke-linecap="round"/>
    <g class="lb">${T(194, 40.5, 'まるい かたち？', 13, '', 'start')}${T(194, 92.5, 'たましい（たま）？', 12, '', 'start')}${T(194, 144.5, 'おとの あてじ？', 13, '', 'start')}</g>
    ${tag(232, 192, 'わかって いない', null, null, 13)}`);

  // ---------- かきかたの ひょう ----------
  {
    const roe = [[0, 0], [9, -2], [18, 0], [27, -2], [5, -9], [14, -10], [23, -9], [10, -17], [19, -17]].map(([a, b]) => `<circle cx="${32 + a}" cy="${98 + b}" r="5.500" fill="#e0793a"/><circle cx="${30.5 + a}" cy="${96.5 + b}" r="2" fill="#f8c79a"/>`).join('');
    const sign = (x, a, k, s) => `${card(x - 50, 116, 100, 82)}<g class="lb">${T(x, 135, a, 11.5)}${K(x, 180, k, s, RED)}</g>`;
    add('ew-table', '320 210', 'かきかたの ちがい。いきものの たまごは「卵」、ニワトリの たまごは「卵」も「玉子」も、いちにんまえに なる まえの ひとは「卵」', `
      <rect width="107" height="210" fill="#8fc0d2"/><rect x="107" width="106" height="210" fill="#ecd9b8"/><rect x="213" width="107" height="210" fill="#dfe9dc"/>
      <path d="M0 0H107V12Q94 18 80 12T53 12T26 12T0 12Z" fill="#dcebf1"/><path d="M0 92Q50 84 107 94V210H0Z" fill="#c3ab7f"/><path d="M92 96Q84 78 92 62Q98 50 92 38" stroke="#5f9f7f" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M14 46C28 28 56 30 70 44L84 32Q80 46 84 60L70 50C56 64 28 64 14 46Z" fill="#7f97a5"/><path d="M14 46C28 64 56 64 70 50L84 60Q81 54 81 48L68 46C52 56 30 56 14 46Z" fill="#d5dde0"/><path d="M40 34Q48 24 56 33Z" fill="#637b89"/><circle cx="25" cy="43" r="2.200" fill="${INK}"/><path d="M33 38Q37 46 33 54" stroke="#637b89" stroke-width="1.600" fill="none"/>${roe}
      <path d="M107 0H213V10H107Z" fill="#a9825a"/><path d="M107 92H213V210H107Z" fill="#d3b777"/>${hen(148, 104, 1.08)}${egg(194, 104, 0.76)}${straw(194, 104, 17)}
      <path d="M213 96H320V210H213Z" fill="#c9a27c"/>${win(224, 16, 26, 34)}${shadow(270, 106, 18, 3.500)}${person(270, 106, 1.9, { top: '#5f9f7f', mouth: 'M-1.500 -27.500Q0 -26.200 1.500 -27.500' })}<path d="M254 74H286V89H254Z" fill="#c9634e"/><path d="M269 75H285V88H269ZM255 75H268V88H255Z" fill="#fbf4e1"/><path d="M258 79H265M258 83H265M273 79H281M273 83H281" stroke="#b9ab8c" stroke-width="1.500"/><circle cx="253" cy="83" r="3.600" fill="#f3cfae"/><circle cx="287" cy="83" r="3.600" fill="#f3cfae"/>
      ${sign(54, 'さかなの たまご', '卵', 36)}${sign(160, 'ニワトリ', '卵・玉子', 22)}${sign(266, 'しゅぎょうちゅう', '卵', 36)}`);
  }

  // ---------- りょうりの なまえ ----------
  add('ew-tamagoyaki', '320 216', '「玉子」と かくのは、とくに ニワトリの たまごの とき。りょうりの なまえに おおい（たまごやき）', `
    ${bg(216, '#ead3ae')}<path d="M0 0H320V14H0Z" fill="#7d5434"/><path d="M0 60H320M0 104H320" stroke="#dcc092" stroke-width="2"/>
    <path d="${[0, 1, 2].map(i => `M${14 + i * 43} 14H${54 + i * 43}V${54 + (i % 2) * 2}Q${34 + i * 43} 60 ${14 + i * 43} 54Z`).join('')}" fill="#4f7fa8"/><path d="M8 12H146V17H8Z" fill="#b98a63"/>
    <path d="M186 14V26M280 14V26" stroke="#6b4830" stroke-width="2.500"/>${card(174, 26, 118, 58, 4, '#c99a68')}<rect x="180" y="32" width="106" height="46" rx="2" fill="#fbf4e1"/><g class="lb">${K(233, 67, '玉子焼', 32)}</g>
    <path d="M0 136H320V216H0Z" fill="#b98a63"/><path d="M0 132H320V140H0Z" fill="#d5a472"/>
    ${shadow(176, 178, 84, 9, 0.2)}<path d="M94 156H258L250 178H102Z" fill="#46708f"/><path d="M90 150H262V160H90Z" fill="#8fb5cb"/>
    ${[0, 1, 2, 3].map(i => { const x = 104 + i * 36; return `<path d="M${x + 6} 110H${x + 34}Q${x + 40} 112 ${x + 39} 120V152H${x + 28}Z" fill="#cf9d33"/><rect x="${x}" y="110" width="33" height="42" rx="8" fill="#f3cd55"/><path d="M${x + 6} 119Q${x + 16} 113 ${x + 27} 119V143Q${x + 16} 149 ${x + 7} 142V126Q${x + 15} 121 ${x + 21} 127V137Q${x + 16} 141 ${x + 13} 134" stroke="#dba938" stroke-width="2.200" fill="none" stroke-linecap="round"/>`; }).join('')}
    ${shadow(46, 178, 24, 5)}${egg(42, 178, 1.5)}${tag(66, 200, 'ニワトリの たまご', 44, 158, 13)}${tag(238, 200, 'りょうりの なまえ', null, null, 13)}<g class="lb"><path d="M284 190L276 81" stroke="${INK}" stroke-width="1.300"/><circle cx="276" cy="81" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>`);

  // ---------- いしゃの たまご・たいふうの たまご ----------
  add('ew-typhoon', '320 220', '「いしゃの たまご」は、まだ いちにんまえに なって いない ひと。「たいふうの たまご」は、ものごとの おこりはじめ', `
    <rect width="160" height="220" fill="#dfe9e6"/><path d="M0 138H160V220H0Z" fill="#a9c0bb"/><path d="M0 134H160V139H0Z" fill="${WHITE}"/><rect x="12" y="24" width="34" height="44" rx="3" fill="${WHITE}"/><path d="M29 36V56M19 46H39" stroke="#5f9f7f" stroke-width="7"/><path d="M124 40H152V134H124Z" fill="#b7cbc7"/><circle cx="130" cy="92" r="2.500" fill="#7f9a98"/>
    <rect x="160" width="160" height="220" fill="#b9cfdb"/><path d="M160 104H320V220H160Z" fill="#4f7fa8"/><path d="M160 104H320V112Q280 118 240 112T160 114Z" fill="#7ba6c4"/><path d="M172 128q8 -5 16 0t16 0M272 122q8 -5 16 0t16 0M282 160q8 -5 16 0t16 0M166 172q8 -5 16 0t16 0" stroke="#a9cadb" stroke-width="2.200" fill="none" stroke-linecap="round"/>${cloud(184, 24, 0.8, '#dfe9ee')}${cloud(300, 32, 0.7, '#dfe9ee')}
    ${shadow(80, 168, 42, 7)}${person(80, 172, 2.9, { top: '#fdfcf6', legs: false, arm: '<path d="M-6 -21.500L-9.500 -14M6 -21.500L9.500 -14" stroke="#e6e6de" stroke-width="3.600" stroke-linecap="round"/>' })}<path d="M68 103Q68 122 79 122Q90 122 91 103M79 122V132" stroke="#5a7f96" stroke-width="2.600" fill="none"/><circle cx="79" cy="134" r="4.500" fill="#8a9aa3"/>${half(80, 170, 1.24)}
    <path d="M194 172Q240 188 286 172" stroke="#a9cadb" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M240 140C230 128 222 126 214 120H266C258 126 250 128 240 140Z" fill="#c5d5de" opacity=".7"/>
    <g transform="translate(240 90) scale(1 .8)"><path d="M-6 -36C-40 -34 -52 2 -34 24C-22 38 -2 40 12 34C-2 46 -30 46 -46 30C-68 4 -48 -44 -6 -36ZM6 36C40 34 52 -2 34 -24C22 -38 2 -40 -12 -34C2 -46 30 -46 46 -30C68 -4 48 44 6 36Z" fill="#dce7ec"/><circle r="36" fill="${WHITE}"/><path d="M36 0A36 36 0 0 1 -30 20Q8 34 36 0Z" fill="#c5d5de"/><path d="M8 -8C22 4 10 24 -8 20M-8 8C-22 -4 -10 -24 8 -20" stroke="#8fb0c2" stroke-width="4.500" fill="none" stroke-linecap="round"/><circle r="6.500" fill="#4f7fa8"/></g>${half(240, 170, 1.24)}
    ${tag(80, 184, 'いしゃの たまご', null, null, 13)}${tag(240, 184, 'たいふうの たまご', null, null, 13)}${tag(160, 206, 'これから そだつ もの', null, null, 13)}`);

  // ---------- かんじの かたち ----------
  add('ew-kanji', '320 206', 'かんじの「卵」は ものの かたちを かいた しょうけい もじで、たまごが むかいあって ならんだ かたち。さかなの たまごの かたち と いう せつも ある', `
    ${wood(206)}
    <circle cx="84" cy="83" r="72" fill="#2a2924" opacity=".15"/><circle cx="81" cy="79" r="72" fill="#e4e1d8"/><circle cx="81" cy="79" r="65" fill="#7fb0c4"/><path d="M20 101A65 65 0 0 0 142 101Q112 112 81 104T20 101Z" fill="#6399b0"/>
    <path d="M81 20V138" stroke="#5f9f7f" stroke-width="5" stroke-linecap="round"/><path d="M81 40Q94 36 98 24Q84 26 81 40M81 124Q68 122 62 132Q74 136 81 124" fill="#79b08c"/>
    ${[-1, 1].map(f => `<g transform="translate(81 78) scale(${f} 1)"><path d="M3 -34Q14 -44 28 -36C44 -22 46 16 32 34Q18 46 3 32Q14 14 13 0T3 -34Z" fill="#f3d2b9"/><path d="M34 -28C46 -14 44 18 32 34Q18 46 3 32C28 34 38 4 34 -28Z" fill="#dfae91"/><circle cx="27" cy="2" r="8" fill="#d0633f"/><circle cx="24.500" cy="-1" r="2.800" fill="#f3b196"/></g>`).join('')}
    ${arrow(186, 80, 90, 16, RED, 8)}
    <path d="M200 20H302V142H200Z" fill="#2a2924" opacity=".14"/><path d="M197 16H299V138H197Z" fill="#fbf4e1"/><path d="M197 16H299V22H197Z" fill="#8f5a3c"/><path d="M292 22H299V138H292Z" fill="#e9dfc4"/><g class="lb">${K(246, 111, '卵', 82)}</g>
    <path d="M284 134L312 60" stroke="#a8744a" stroke-width="6" stroke-linecap="round"/><path d="M286 129L277 150Q288 146 291 131Z" fill="${INK}"/>
    ${tag(81, 164, 'むかいあう たまご', null, null, 13)}${tag(248, 164, 'しょうけい もじ', null, null, 13)}${tag(160, 190, 'さかなの たまごと いう せつも ある')}`);

  // ---------- ノルドごから ----------
  {
    const P = pts => 'M' + pts.map(([a, b]) => `${f1((a + 8.5) * 12.3)} ${f1((60.3 - b) * 21.5)}`).join('L') + 'Z';
    const S = [[-3.05, 54.95], [-2.7, 55.2], [-2.2, 55.5], [-2, 55.8]];
    const EN1 = [[0.3, 51.45], [1.4, 51.4], [1.4, 51.15], [1, 50.9], [0.2, 50.7], [-1.3, 50.7], [-2.4, 50.5], [-3.4, 50.6], [-3.6, 50.2], [-5.2, 50], [-5.7, 50.1], [-5.1, 50.4], [-4.5, 50.8], [-4.1, 51.2], [-3.3, 51.2], [-2.7, 51.6], [-3.1, 52], [-3.1, 52.6], [-3, 53.2], [-3.1, 53.4]];
    const N = [[-3, 53.5], [-2.8, 54.1], [-3.2, 54.1], [-3.6, 54.5], ...S, [-1.4, 55], [-0.6, 54.5], [-0.1, 54.1], [0.1, 53.6], [0.3, 53.1], [0.1, 52.9], [0.5, 52.95], [1.3, 52.9], [1.7, 52.5], [1.6, 52.2]];
    const SC = [...S, [-2.6, 56], [-3.3, 56], [-2.6, 56.3], [-2.1, 57.1], [-1.8, 57.5], [-3.5, 57.7], [-4.2, 57.5], [-4, 57.9], [-3.1, 58.6], [-5, 58.6], [-5.3, 58.1], [-5.8, 57.4], [-6.2, 56.7], [-5.5, 56.4], [-5.7, 55.4], [-5, 55.7], [-4.6, 55.5], [-5.1, 54.9], [-4.4, 54.7]];
    const WA = [[-2.7, 51.6], [-3.1, 52], [-3.1, 52.6], [-3, 53.2], [-3.3, 53.35], [-4.5, 53.35], [-4.7, 52.8], [-4.1, 52.7], [-4.1, 52.4], [-5.2, 51.9], [-5, 51.6], [-4.2, 51.6], [-3.2, 51.4]];
    const NO = [[4.8, 61], [5, 60], [5.3, 59], [5.6, 58.6], [7, 58], [8.5, 58.3], [9.6, 58.95], [10.6, 59.5], [11.1, 59], [11.5, 58.3], [12, 57.5], [12.8, 56.5], [12.7, 55.5], [14.2, 55.4], [14.4, 55.9], [16, 56.2], [16.6, 57.5], [17.5, 58.7], [19, 59.7], [19, 61]];
    const DK = [[8.6, 54.9], [8.1, 55.6], [8.1, 56.5], [8.6, 57.1], [10.5, 57.7], [10.3, 56.9], [10.9, 56.4], [9.9, 55.7], [9.6, 54.8]], ZL = [[11, 55.7], [12.4, 56], [12.3, 55.3], [11.8, 54.9], [11.1, 55.2]];
    const EU = [[-1.9, 49], [-1.9, 49.6], [-1.2, 49.4], [0.2, 49.6], [1.6, 50.3], [1.7, 50.9], [3.5, 51.5], [4.6, 52.9], [7, 53.5], [8.7, 53.9], [8.6, 54.9], [9.6, 54.8], [11, 54], [14, 54.2], [19, 54.7], [19, 49]];
    const IE = [[-6.3, 52.2], [-6, 53.3], [-5.5, 54.5], [-6.3, 55.2], [-7.5, 55.3], [-9, 55], [-9, 51.6]];
    add('ew-norse', '320 236', 'えいごの egg は、ほくおうの ふるい ノルドごから きた。はじめは イングランドの きたと ひがしで、もとの えいごの「エイ」と ならんで つかわれた', `
      ${bg(236, '#86b4cb')}<path d="M4 24q7 -5 14 0t14 0M132 30q7 -5 14 0t14 0M196 128q7 -5 14 0t14 0M128 84q7 -5 14 0t14 0" stroke="#b4d3df" stroke-width="2.200" fill="none" stroke-linecap="round"/>
      <g fill="#5f93ad" transform="translate(2 3)"><path d="${P(EU)}"/><path d="${P(NO)}"/><path d="${P(SC)}"/><path d="${P(EN1.concat(N))}"/><path d="${P(WA)}"/><path d="${P(IE)}"/></g>
      <g stroke-linejoin="round"><path d="${P(EU) + P(IE) + P(SC) + P(WA)}" fill="#d9d2b0"/><path d="${P(NO) + P(DK) + P(ZL)}" fill="#e7a978"/><path d="${P(N.concat(EN1))}" fill="#a9c587"/><path d="${P(N)}" fill="#e7a978"/></g>
      <path d="M200 84Q158 92 126 113" stroke="${WHITE}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M200 84Q160 91 130 110" stroke="${RED}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M112 123L121 101L135 119Z" fill="${RED}" stroke="${WHITE}" stroke-width="2"/>
      <g transform="translate(150 62)"><path d="M0 -8V-42" stroke="#7a5638" stroke-width="2.600"/><path d="M-15 -39H15Q19 -28 15 -15H-15Q-11 -28 -15 -39Z" fill="#fbf4e1"/><path d="M-5 -39H5Q9 -28 5 -15H-5Q-1 -28 -5 -39Z" fill="#c9634e"/><path d="M-29 -20Q-26 -6 -20 -3H20Q26 -6 29 -20Q22 -11 16 -10H-16Q-22 -11 -29 -20Z" fill="#8a5a3a"/><path d="M-12 -6h.1M-4 -6h.1M4 -6h.1M12 -6h.1" stroke="#e5b844" stroke-width="6" stroke-linecap="round"/></g>
      ${card(200, 20, 112, 48, 10)}<g class="lb">${T(256, 38, 'ふるい ノルドご', 12.5)}${K(256, 59, 'エッグ', 17, RED)}</g>
      ${tag(48, 122, 'きたと ひがし', 88, 139, 12)}${card(116, 186, 100, 44, 10)}<g class="lb"><path d="M120 198L100 192" stroke="${INK}" stroke-width="1.300"/><circle cx="99" cy="192" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>${T(166, 203, 'もとの えいご', 12)}${K(166, 222, 'エイ', 16, '#4a7a45')}</g>${tag(192, 160, 'イングランド', 93, 166, 12)}`);
  }

  // ---------- キャクストンの はなし ----------
  {
    const hat = c => `<path d="M-10 -36Q-9 -45 0 -45T10 -36Q0 -33 -10 -36Z" fill="${c}"/><path d="M-11 -36Q0 -32 11 -36" stroke="#e5b844" stroke-width="1.600" fill="none"/>`;
    const man = (x, y, s, c, h) => `${shadow(x, y, 14 * s, 3 * s)}${person(x, y, s, { top: c, bottom: '#6b4f3c' })}<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 -14H7L8.500 -6.500Q0 -4.500 -8.500 -6.500Z" fill="${c}"/><path d="M-7.200 -14.500H7.200" stroke="#5a3f2a" stroke-width="1.800"/>${hat(h)}</g>`;
    add('ew-caxton', '320 252', '1490ねんの キャクストンの はなし。しょうにんが「エッグ」が ほしいと いうと、いえの ひとは「フランスごは はなせません」。べつの ひとが「エイレン」と いうと つうじた', `
      ${bg(252, '#cfe0e6')}<path d="M0 142Q60 130 200 142V176H0Z" fill="#a9c587"/><path d="M0 156H200V190H0Z" fill="#6f9fbb"/><path d="M8 166q7 -4 14 0t14 0M112 164q7 -4 14 0t14 0" stroke="#b4d3df" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M4 160H60L52 174H12Z" fill="#8a5a3a"/><path d="M32 160V112" stroke="#6b4830" stroke-width="3"/><path d="M35 116Q58 130 54 154H35Z" fill="#fbf4e1"/><path d="M45 122Q58 134 54 154H47Q51 138 45 122Z" fill="#dfd5bb"/>
      <path d="M0 184H320V252H0Z" fill="#cdb48a"/><path d="M0 184H320V189H0Z" fill="#b49a6e"/>
      <path d="M196 62H320V192H196Z" fill="#f1e4c8"/><path d="M180 66L212 10H320V66Z" fill="#a8623f"/><path d="M180 66L184 59H320V66Z" fill="#83482c"/><path d="M196 66H204V192H196ZM204 98H320V104H204ZM286 66H293V192H286ZM293 150L320 108V118L293 160Z" fill="#7d5639"/>
      <path d="M216 192V122Q216 108 246 108T276 122V192Z" fill="#7d5639"/><path d="M222 192V124Q222 114 246 114T270 124V192Z" fill="#4f3a2c"/>
      ${person(246, 196, 1.8, { top: '#5a7f96', bottom: '#5a7f96', long: true, hair: '#8a5a3a', mouth: 'M-1.200 -27H1.200' })}<g transform="translate(246 196) scale(1.8)"><path d="M-7 -14H7L10 -1Q0 1.500 -10 -1Z" fill="#5a7f96"/><path d="M-4.500 -20H4.500L6 -3Q0 -1.500 -6 -3Z" fill="#f4eedd"/><path d="M-9.500 -29C-11 -38 -6 -42.500 0 -42.500S11 -38 9.500 -29Q8 -36 0 -36.500Q-8 -36 -9.500 -29Z" fill="#f4eedd"/></g>
      ${shadow(296, 206, 20, 4)}${egg(289, 198, 0.55, -8)}${egg(301, 198, 0.55, 8)}<path d="M276 190H316L311 207H281Z" fill="#b98a4f"/><path d="M278 196H314M280 202H312" stroke="#94693a" stroke-width="2"/>
      ${man(60, 212, 1.75, '#8a6a9a', '#5f4670')}${man(140, 218, 1.75, '#b8604a', '#4f7a58')}
      ${bub(66, 28, 112, 'エッグ ください', 60, 122)}${bub(222, 62, 180, 'フランスごは はなせません', 244, 118)}${bub(124, 101, 92, 'エイレン！', 140, 134, 14)}
      <circle cx="180" cy="101" r="11" fill="#5f9f7f"/><path d="M175 101L179 105L186 97" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      ${tag(160, 236, '1490ねん キャクストンの ほん', null, null, 13)}`);
  }

  // ---------- エッグが のこった ----------
  add('ew-egg-wins', '320 220', 'キャクストンは「エッグと エイレン、どちらを かけば いいのか」と なげいた。のちに、きたの ことばだった エッグが のこった', `
    <rect width="188" height="220" fill="#d9c199"/><path d="M0 170H188V220H0Z" fill="#94694a"/><path d="M0 0H188V10H0Z" fill="#7d5434"/>
    <path d="M12 76H22V176H12ZM80 76H90V176H80Z" fill="#7d5434"/><path d="M8 72H94V84H8Z" fill="#94643f"/><path d="M47 84H55V112H47Z" fill="#b9a27c"/><path d="M38 96L70 90" stroke="#5a3f2a" stroke-width="4" stroke-linecap="round"/><path d="M26 112H76V120H26Z" fill="#5a3f2a"/><path d="M10 132H92V142H10Z" fill="#b07a4c"/><path d="M24 127H78V132H24Z" fill="#fbf4e1"/>
    ${shadow(132, 186, 26, 5)}${person(132, 186, 2.05, { top: '#6b4a5a', bottom: '#4f3a2c', hair: '#b9b2a4', mouth: 'M-1.800 -26.600Q0 -28 1.800 -26.600', arm: '<path d="M-6 -21.500L-9.500 -16L-5.500 -23M6 -21.500L8.600 -13.500" stroke="#6b4a5a" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="-5" cy="-24.500" r="2" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}<g transform="translate(132 186) scale(2.050)"><path d="M-7 -14H7L9 -3Q0 -1 -9 -3Z" fill="#6b4a5a"/><path d="M-10 -34Q-11 -44 0 -44T10 -34Q0 -38 -10 -34Z" fill="#4a3440"/></g>
    ${bub(50, 32, 76, 'エッグ？', 108, 102, 14)}${bub(136, 58, 88, 'エイレン？', 134, 92, 14)}
    <rect x="188" width="132" height="220" fill="#d6e6ea"/><path d="M188 146H320V220H188Z" fill="#7f9aa6"/><path d="M188 140H320V148H188Z" fill="#a9bfc8"/><path d="M188 0H320V20H188Z" fill="#5f9f7f"/><path d="M188 20${'q8.250 10 16.500 0'.repeat(8)}V18H188Z" fill="#4a8468"/>
    ${card(208, 40, 98, 34, 5, '#e5b844')}<g class="lb">${K(257, 64, 'エッグ', 20)}</g><path d="M256 74V98" stroke="#8a9aa3" stroke-width="4"/>
    ${[222, 245, 268, 291].map(x => egg(x, 134, 0.8)).join('')}<path d="M206 118${'q11.500 10 23 0'.repeat(4)}L304 141H210Z" transform="translate(1 0)" fill="#b9b3a4"/>
    <g class="lb"><circle cx="188" cy="112" r="13" fill="${WHITE}"/></g>${next(185, 112)}
    ${tag(92, 204, 'どちらを かけば いい？')}${tag(254, 176, 'いまは エッグ', null, null, 14)}`);

  // ---------- カラザは ひょう ----------
  add('ew-chalaza', '320 210', 'カラザ（えいごでは chalaza と かく）は、ギリシャごの「ひょう（あられ）」と いう ことばから きた', `
    ${bg(210, '#a9bccb')}<path d="M0 132Q80 112 170 128T320 122V210H0Z" fill="#8fb377"/><path d="M150 210Q190 150 320 142V210Z" fill="#7a9f65"/>
    <path d="M0 162H150V210H0Z" fill="#b98a63"/><path d="M0 158H154V166H0Z" fill="#d5a472"/>
    ${shadow(80, 162, 58, 6)}${sec('ew-chalaza', 80, 96, 0.74)}
    <path d="M196 62C178 62 178 40 196 40C196 20 222 14 232 28C244 10 276 16 276 38C300 34 304 62 284 62Z" fill="#6f8799"/><path d="M196 62C184 62 180 52 186 45C200 56 270 56 296 48C296 56 292 62 284 62Z" fill="#566d7f"/>
    <path d="M200 74l-3 10M222 70l-3 10M246 76l-3 10M270 70l-3 10M212 100l-3 10M236 104l-3 10M262 98l-3 10M284 92l-3 10" stroke="#dfe9ee" stroke-width="2" stroke-linecap="round"/>
    ${[[196, 90, 5], [218, 86, 6], [242, 93, 7], [266, 86, 5], [208, 118, 7], [232, 121, 5.5], [258, 115, 7], [280, 109, 6], [206, 158, 6], [226, 163, 7], [248, 156, 6], [272, 161, 7], [292, 152, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#c3d6e0"/><circle cx="${x - 1}" cy="${y - 1}" r="${f1(r * 0.78)}" fill="${WHITE}"/>`).join('')}
    ${tag(50, 22, 'カラザ', 47, 95, 14)}<g class="lb"><path d="M72 32L125 96" stroke="${INK}" stroke-width="1.300"/><circle cx="125" cy="96" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>
    ${tag(74, 190, 'きみの しろい ひも', null, null, 12)}${tag(236, 188, 'ギリシャごの「ひょう」', null, null, 12)}${arrow(157, 118, -90, 15, RED, 7)}`);

  // ---------- みてみよう：ひょうじ ----------
  add('ew-look-labels', '320 222', 'スーパーや おべんとうの ひょうじで「卵」と「玉子」を さがす。りょうりの なまえと ざいりょうの ひょうじで、どちらの じが おおいか よそうして みる', `
    ${bg(222, '#dfe9ec')}<path d="M0 0H320V18H0Z" fill="#5f9f7f"/><path d="M0 18${'q10 11 20 0'.repeat(16)}V16H0Z" fill="#4a8468"/><path d="M0 128H320V222H0Z" fill="#8fa6b0"/><path d="M0 122H320V132H0Z" fill="#c3d2d8"/>
    ${shadow(88, 126, 76, 5)}<path d="M14 92H162L150 126H26Z" fill="#4a3f3a"/><path d="M122 92H162L150 126H116Z" fill="#352d2a"/><path d="M8 84H168V94H8Z" fill="#6b5a50"/><path d="M20 85Q30 56 88 54T156 85Z" fill="#f3cd55"/><path d="M36 80Q42 64 60 68T84 60T112 66T142 82Z" fill="#fbf3dc"/><path d="M58 76Q72 66 88 76T118 74" stroke="#d99f2c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M46 77l8 -4M96 66l8 3M128 77l6 -5" stroke="#5f9f6a" stroke-width="5" stroke-linecap="round"/><path d="M10 86Q16 40 88 40T166 86Z" fill="${WHITE}" opacity=".3"/>
    ${card(38, 88, 100, 36, 4)}<g class="lb">${K(88, 115, '玉子丼', 25, RED)}</g>
    ${card(188, 40, 118, 78, 4)}<path d="M188 40H306V60H188Z" fill="#e0b96a"/><g class="lb">${T(247, 54.5, 'ざいりょう', 12.5, '', 'middle', 700)}${K(214, 97, '卵', 32, RED)}</g><path d="M240 74H296M240 86H288M240 98H296M196 109H280" stroke="#b9b3a4" stroke-width="3" stroke-linecap="round"/>
    ${person(160, 252, 2.2, { top: '#c9634e', legs: false, long: true })}
    ${tag(66, 154, 'りょうりの なまえ', 66, 122, 13)}${tag(250, 154, 'ざいりょうの なまえ', 212, 103, 12)}
    ${tag(68, 200, 'どっちが おおい？', null, null, 13)}${tag(250, 200, 'よそうして みよう', null, null, 13)}`);

  add('ew-look-egg', '320 214', 'ゆでたまごや おかしの ふくろで、えいごの エッグの もじを さがして、にほんの「たまご」と みくらべる', `
    ${room(214, 150, '#f0dfcf', '#c69a74')}${win(14, 18, 50, 52)}<path d="M0 182H320" stroke="#b5895f" stroke-width="2"/>
    ${shadow(142, 180, 62, 8, 0.18)}<path d="M84 30L90 24L96 30L102 24L108 30L114 24L120 30L126 24L132 30L138 24L144 30L150 24L156 30L162 24L168 30L174 24L180 30L186 24L192 30L198 24L202 30C196 70 196 130 206 178Q142 188 80 178C90 130 90 70 84 30Z" fill="#f3cd55"/><path d="M186 24L192 30L198 24L202 30C196 70 196 130 206 178Q180 183 156 184C190 150 186 70 186 24Z" fill="#dba938"/><path d="M86 38Q142 44 200 38" stroke="#fbe7a0" stroke-width="3" fill="none"/>
    <g class="lb">${K(141, 78, 'たまご', 30, RED)}${K(141, 112, 'egg', 32, '#4f6f8c')}</g>${egg(118, 170, 1.05, -8)}${egg(160, 172, 1.05, 8)}
    ${shadow(262, 184, 40, 6)}${egg(246, 174, 1.2, -4, WH)}${egg(280, 174, 1.2, 4, WH)}<path d="M216 142H308L302 184H222Z" fill="#a9c6d2" opacity=".75"/>${card(228, 152, 70, 24, 4)}<g class="lb">${K(263, 169.500, 'egg', 18, '#4f6f8c')}</g>
    ${person(42, 210, 2.1, { top: '#5f9f7f' })}
    ${tag(254, 40, 'にほんごの たまご', 191, 68)}${tag(260, 88, 'えいごの エッグ', 176, 104)}${tag(176, 200, 'ふくろの もじを さがそう', null, null, 13)}`);

  // ========== からの いろ ==========
  add('ec-breed', '320 222', 'から の いろは ニワトリの しゅるいで きまる。はねが しろい ニワトリは しろだま、ちゃいろや くろっぽい ニワトリは あかだまを うむ ことが おおい', `
    ${bg(222, '#cfe2ec')}${cloud(160, 26, 0.8)}<path d="M0 74Q80 54 160 70T320 62V222H0Z" fill="#9dbf80"/><path d="M0 128Q160 112 320 128V222H0Z" fill="#c9ae74"/>
    <path d="M0 78H320M0 94H320" stroke="#b98a63" stroke-width="4"/><path d="M22 66V124M160 66V122M300 66V124" stroke="#a57a58" stroke-width="6"/>
    ${hen(58, 146, 1.22, 1, HW)}${egg(114, 148, 0.95, 0, WH)}${straw(114, 149, 24)}
    ${hen(283, 138, 0.92, -1, HK)}${hen(200, 146, 1.22)}${egg(237, 160, 0.9, -5, BR)}${egg(261, 160, 0.9, 5, BR)}${straw(249, 161, 32)}
    ${tag(74, 181, 'はねが しろい')}${tag(240, 184, 'はねが ちゃいろ・くろ')}
    <g class="lb"><path d="M74 188V198M240 190V200" stroke="${WHITE}" stroke-width="3"/></g>${tag(74, 206, 'しろだまが おおい', null, null, 13)}${tag(240, 208, 'あかだまが おおい', null, null, 13)}`);

  add('ec-earlobe', '320 216', 'ニワトリの みみたぶを みると、どの いろの たまごを うむかの ヒントに なる。しろっぽい みみたぶの ニワトリは しろい たまごが おおい。でも きまりでは ない', `
    ${bg(216, '#a9c8b4')}<path d="M0 150Q160 136 320 150V216H0Z" fill="#c9ae74"/><path d="M0 40H320M0 96H320" stroke="#93b59f" stroke-width="5"/>
    <path d="M6 216C10 176 34 150 46 118C50 90 46 60 78 44C112 32 142 52 142 86C142 112 150 176 156 216Z" fill="#f8f4ea"/><path d="M128 56Q142 68 142 86C142 112 150 176 156 216H104C130 180 132 120 128 56Z" fill="#dcd5c5"/><path d="M40 170q10 10 20 0M66 186q10 10 20 0M56 148q10 9 20 0M88 160q10 9 20 0M30 196q10 10 20 0" stroke="#d6cebc" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    <path d="M66 50C52 36 56 14 70 22C72 4 88 4 90 18C98 2 114 6 112 22C124 14 134 26 128 44C124 54 108 46 96 46C84 46 76 48 66 50Z" fill="#d2563f"/><path d="M112 22C124 14 134 26 128 44C124 54 108 46 96 46Q116 40 112 22Z" fill="#b13f2d"/>
    <path d="M96 62C112 54 134 60 138 78C138 94 124 104 108 98C94 92 88 70 96 62Z" fill="#dd6a52"/><path d="M136 70L172 84L138 92Q132 80 136 70Z" fill="#e5b844"/><path d="M138 84L172 84L138 92Z" fill="#c08f2e"/><path d="M126 98C120 116 124 136 134 136C146 134 144 112 138 96Z" fill="#c9503b"/>
    <circle cx="118" cy="76" r="7.500" fill="#e9a04a"/><circle cx="119" cy="76" r="4.500" fill="${INK}"/><circle cx="117.500" cy="74" r="1.500" fill="#fff"/>
    <path d="M86 88C98 86 104 98 100 112C96 124 82 124 79 112C76 100 78 90 86 88Z" fill="#b9b09c"/><path d="M85 89C96 87 101 98 97 110C93 120 83 120 80 110C77 100 78 91 85 89Z" fill="#fffef9"/>
    ${tag(94, 188, 'みみたぶ', 89, 107, 13)}
    ${shadow(244, 134, 44, 7)}${egg(244, 134, 2.3, 0, WH)}${straw(244, 136, 48)}
    ${tag(244, 168, 'しろい ことが おおい', null, null, 13)}${tag(244, 194, 'きまりでは ない', null, null, 13)}`);

  // ---------- あおい たまご ----------
  add('ec-blue', '320 208', 'あおや あおみどりの たまごを うむ アラウカナなどの しゅるいも いる。いろの もとは ビリベルジンと いう べつの しきそ', `
    ${bg(208, '#a9784e')}<path d="M0 0H320V12H0Z" fill="#7d5434"/><path d="M0 134H320V208H0Z" fill="#c29468"/><path d="M0 134H320V140H0Z" fill="#8f6240"/>
    ${[10, 111, 212].map(x => `<path d="M${x} 24H${x + 98}V132H${x}Z" fill="#6b4830"/><path d="M${x} 24H${x + 98}L${x + 90} 34H${x + 8}V132H${x}Z" fill="#573a26"/><path d="M${x} 112H${x + 98}V132H${x}Z" fill="#d3aa7c"/>`).join('')}
    ${[[59, WH], [160, BR], [261, BL]].map(([x, p]) => `${egg(x, 112, 1.75, 0, p)}<path d="M${x - 42} 92Q${x} 118 ${x + 42} 92L${x + 38} 114H${x - 38}Z" fill="#d9b565"/><path d="M${x - 30} 102l14 6M${x - 8} 108l14 -5M${x + 14} 108l14 -7" stroke="#b98f42" stroke-width="2.200" stroke-linecap="round"/>`).join('')}
    <g class="lb">${K(59, 127.500, 'しろ', 13.5)}${K(160, 127.500, 'ちゃいろ', 13.5)}${K(261, 127.500, 'あお', 13.5)}</g>
    ${tag(50, 158, 'いろの もと', null, null, 12)}${next(92, 158, '#fffdf8')}<g class="lb"><path d="M160 134V150M264 134V150M268 166V180" stroke="${WHITE}" stroke-width="3"/></g>${tag(162, 158, 'プロトポルフィリン', null, null, 11.5)}${tag(268, 158, 'ビリベルジン', null, null, 12)}
    ${tag(212, 188, 'アラウカナなどの しゅるい', null, null, 13)}`);

  // ---------- ちゃいろの しきそ ----------
  add('ec-pigment', '320 222', 'あかだまの いろは、からだの なかで つくられる ちゃいろの しきそ「プロトポルフィリン」が から に はいった もの。から を つくる ところで つくられると かんがえられて いる', `
    ${barn(222, 160)}<path d="M36 122L190 24M40 143L170 164" stroke="${WHITE}" stroke-width="2.200" stroke-dasharray="5 4"/>${hen(56, 178, 1.45)}<circle cx="34" cy="133" r="11" fill="#f1b5aa"/><circle cx="34" cy="133" r="11" fill="none" stroke="${WHITE}" stroke-width="2.600"/>${egg(34, 140, 0.34, 0, BR)}
    <circle cx="217" cy="106" r="88" fill="#2a2924" opacity=".14"/><circle cx="214" cy="102" r="88" fill="#cf7f78"/><path d="${[...Array(16)].map((_, i) => { const a = i * Math.PI / 8, b = a + Math.PI / 8, m = a + Math.PI / 16; return `${i ? '' : `M${f1(214 + 72 * Math.cos(a))} ${f1(102 + 72 * Math.sin(a))}`}Q${f1(214 + 86 * Math.cos(m))} ${f1(102 + 86 * Math.sin(m))} ${f1(214 + 72 * Math.cos(b))} ${f1(102 + 72 * Math.sin(b))}`; }).join('')}Z" fill="#f4c6bb"/>
    ${egg(214, 144, 2, 0, mid(0.75))}
    <path d="${[...Array(24)].map((_, i) => { const a = i * Math.PI / 12, r = i % 2 ? 64 : 53; return i % 6 === 3 ? '' : `M${f1(214 + r * Math.cos(a))} ${f1(104 + r * Math.sin(a))}h.1`; }).join('')}" stroke="#94532f" stroke-width="7.500" stroke-linecap="round"/>
    ${[[241, 77, 225], [244, 134, 315], [187, 77, 135], [184, 134, 45]].map(([x, y, r]) => arrow(x, y, r, 12, RED, 6)).join('')}
    ${tag(100, 24, 'から を つくる ところ', 142, 74)}${tag(236, 200, 'ちゃいろの しきそ', 214, 157, 13)}${tag(80, 200, 'プロトポルフィリン', null, null, 12)}<g class="lb"><path d="M147 200H161" stroke="${WHITE}" stroke-width="3"/></g>`);

  // ---------- さいごの 5じかん（1じかん = 14） ----------
  add('ec-last-hours', '320 224', 'から づくりは 20じかん いじょう。ちゃいろの しきその はんぶんから 4ぶんの 3くらいは、うまれる まえの さいごの 5じかんで ぬられる', `
    ${bg(224, '#e8b3a5')}<path d="M0 40Q80 28 160 40T320 36V122Q240 132 160 122T0 126Z" fill="#cf7f78"/><path d="M0 48Q80 36 160 48T320 44V114Q240 124 160 114T0 118Z" fill="#f6d0c5"/><path d="M230 44Q276 48 320 44V114Q276 120 230 118Z" fill="#edb49a"/>
    ${[[34, 0], [97, 0.14], [160, 0.26], [208, 0.36], [286, 1]].map(([x, t]) => shadow(x, 108, 17, 3, 0.1) + egg(x, 108, 1.3, 0, mid(t))).join('')}
    <path d="${[[238, 58], [250, 70], [240, 86], [252, 100], [262, 60], [310, 62], [313, 82], [309, 102], [256, 85]].map(([x, y]) => `M${x} ${y}h.1`).join('')}" stroke="#94532f" stroke-width="6" stroke-linecap="round"/>
    ${[65, 128, 184].map(x => next(x - 3, 86, '#b8503c')).join('')}
    <path d="M22 138H302V166H22Z" fill="#2a2924" opacity=".13"/><path d="M20 134H300V162H20Z" fill="#fbf6ea"/><path d="M230 134H300V162H230Z" fill="#a8683e"/><path d="M20 134V168M90 154V162M160 154V162M230 134V168M300 134V168" stroke="${INK}" stroke-width="1.600"/>
    <g class="lb">${T(125, 150, 'から を つくる 20じかん いじょう', 12)}${K(265, 153, '5じかん', 14, '#fff')}</g>
    ${tag(40, 22, 'はじめ', null, null, 13)}${tag(272, 22, 'さいご', null, null, 13)}
    ${tag(160, 184, 'さいごの 5じかんで いろを ぬる', 265, 160, 13)}${tag(160, 208, 'しきその はんぶん〜4ぶんの3 くらい', null, null, 12)}`);

  // ---------- うちがわは しろい ----------
  add('ec-inside-white', '320 226', 'しきその おおくは から の いちばん そとがわと クチクラに あつまる。だから あかだまを わると、から の うちがわは しろい ことが おおい', `
    ${wood(226, '#7f9f95', '#73938a')}
    ${shadow(84, 160, 74, 12, 0.18)}
    <g transform="translate(58 108) rotate(-24)"><path d="M-46 -6C-46 26 -26 48 0 48S46 26 46 -6L36 2L26 -9L14 1L2 -9L-10 1L-22 -9L-34 1Z" fill="#cc8f62"/><path d="M46 -6C46 26 26 48 0 48Q-14 48 -25 41C10 44 32 22 36 2Z" fill="#ad7046"/><path d="M-46 -6C-46 -26 46 -26 46 -6L36 2L26 -9L14 1L2 -9L-10 1L-22 -9L-34 1Z" fill="#fffdf6"/><path d="M-46 -6C-46 -26 46 -26 46 -6C36 -16 -34 -18 -46 -6Z" fill="#cc8f62"/><path d="M-42 -8C-34 -20 34 -20 42 -8L36 2L26 -9L14 1L2 -9L-10 1L-22 -9L-34 1Z" fill="#fffdf6"/></g>
    <g transform="translate(118 122) rotate(12)"><ellipse rx="37" ry="33" fill="#ad7046"/><path d="M-34 -6L-28 -18L-18 -19L-8 -30L4 -25L16 -28L23 -17L33 -10L30 4L34 14L22 20L14 29L0 25L-12 30L-20 20L-32 16L-29 4Z" fill="#fffdf6"/><path d="M-26 2Q-22 18 -2 19Q18 18 26 0Q24 14 14 22Q0 24 -12 24Q-24 18 -26 2Z" fill="#dfdccd"/></g>
    <path d="M147 104L196 38M148 136L196 148" stroke="${WHITE}" stroke-width="2.200" stroke-dasharray="5 4"/><circle cx="153" cy="121" r="0" fill="none"/>
    ${card(196, 34, 112, 116, 6, '#f8f4e8')}<path d="M196 60H308V40Q308 34 302 34H202Q196 34 196 40Z" fill="#dfeaf0"/><path d="M196 58H308V65H196Z" fill="#8f5230"/><path d="M196 65H308V79H196Z" fill="#cc8f62"/><path d="M196 79H308V84H196Z" fill="#ecd3bb"/><path d="M224 84V150M252 84V150M280 84V150" stroke="#e2dbc8" stroke-width="2"/>
    ${tag(252, 18, 'から の きりくち', null, null, 13)}${tag(262, 46, 'クチクラ', 212, 61, 12)}${tag(264, 100, 'いろは そと', 212, 72, 12)}${tag(252, 132, 'なかは しろい', null, null, 12)}
    ${tag(66, 28, 'そとは ちゃいろ', 40, 128)}${tag(82, 180, 'うちがわは しろい', 114, 126, 13)}${tag(160, 206, 'しろい から に いろが のる', null, null, 13)}`);

  // ---------- としを とると ----------
  add('ec-age-pale', '320 216', 'あかだまの いろは、ふつう ニワトリが としを とるほど うすく なる。おおきくて いろの うすい たまごを うむ ことも ある', `
    ${barn(216, 98, '#c9b48f', '#b89f78', '#d3b777')}<path d="M0 90H320V98H0Z" fill="#8f6240"/>${win(136, 14, 48, 40)}
    ${hen(54, 104, 1.12)}${hen(262, 104, 1.26, 1, ['#dbb48a', '#c0966c', '#a88060', '#e6c8a4', '#b48c66'])}
    <path d="M0 160H320V172H0Z" fill="#a9825a"/><path d="M0 160H320V164H0Z" fill="#c69c70"/>
    ${[[54, 1.02, BR], [160, 1.14, BR.map((c, i) => mix(c, PA[i], 0.5))], [262, 1.26, PA]].map(([x, s, p]) => `${egg(x, 160, s, 0, p)}<path d="M${x - 34} 146Q${x} 166 ${x + 34} 146L${x + 28} 162H${x - 28}Z" fill="#e2c47c"/><path d="M${x - 22} 154l12 4M${x - 4} 159l12 -4M${x + 12} 158l11 -5" stroke="#b98f42" stroke-width="2" stroke-linecap="round"/>`).join('')}
    ${arrow(118, 136, 90, 14, RED, 7)}${arrow(222, 136, 90, 14, RED, 7)}
    ${tag(54, 192, 'わかい', null, null, 13)}${tag(212, 192, 'としを とると うすく おおきく', null, null, 13)}`);

  // ========== きみの いろ ==========
  add('ec-yolk-feed', '320 236', 'きみの いろは ニワトリが たべる えさで きまる。トウモロコシや きいろい くさが おおいと こく、こめや マイロが おおいと うすく、パプリカで あかく なる', `
    ${wood(236, '#a9785a', '#98694c')}
    ${[54, 160, 266].map((x, i) => `<ellipse cx="${x + 2}" cy="61" rx="46" ry="28" fill="#2a2924" opacity=".16"/><ellipse cx="${x}" cy="56" rx="46" ry="28" fill="#8f9f8a"/><ellipse cx="${x}" cy="53" rx="41" ry="23" fill="#6f826c"/>${plate(x, 162, 43)}${fried(x, 162, 0.54, 18, [9.5, 3.2, 14][i])}`).join('')}
    ${heap(54, 62, 34, ...CORN)}${corn(76, 44, 0.86, 28)}${heap(160, 62, 36, ...RICE)}${heap(266, 64, 32, ...CORN)}${pap(272, 44, 0.86)}
    ${[54, 160, 266].map(x => arrow(x, 115, 180, 5, '#f2c06a', 7)).join('')}
    ${tag(54, 90, 'トウモロコシ')}${tag(160, 90, 'こめ', null, null, 13)}${tag(266, 90, 'パプリカ')}
    ${tag(54, 218, 'こい きいろ', null, null, 13)}${tag(160, 218, 'うすい', null, null, 13)}${tag(266, 218, 'あかっぽい', null, null, 13)}`);

  add('ec-xanthophyll', '320 224', 'えさに ふくまれる あぶらに とける きいろい しきそ（キサントフィル）が きみに うつる。たりないと きみが うすく なる', `
    ${bg(224, '#cfe2d8')}<path d="M0 0H320V16H0Z" fill="#8f6240"/><path d="M0 142H320V224H0Z" fill="#cdb074"/><path d="M0 138H320V144H0Z" fill="#b0905a"/>
    ${shadow(178, 164, 56, 7)}<g transform="translate(170 164) scale(1.95)">${HEN()}</g>
    <path d="M224 126H306L298 162H232Z" fill="#7b8e98"/><path d="M270 126H306L298 162H266Z" fill="#637680"/>${heap(265, 126, 36, ...CORN)}<path d="M220 122H310V131H220Z" fill="#9aabb3"/>
    <path d="M238 96C238 74 224 60 210 74C200 90 190 120 166 122C140 124 130 116 112 116" fill="none" stroke="#fff8dc" stroke-width="13" stroke-linecap="round" opacity=".55"/>
    <path d="M239 98h.1M232 78h.1M217 71h.1M206 86h.1M197 104h.1M183 118h.1M165 123h.1M147 121h.1M130 117h.1" stroke="#e9a91e" stroke-width="9" stroke-linecap="round"/><path d="M238 97h.1M231 77h.1M216 70h.1M205 85h.1M196 103h.1M182 117h.1M164 122h.1M146 120h.1M129 116h.1" stroke="#fbe07a" stroke-width="4" stroke-linecap="round"/>
    <path d="M100 116L112 107V125Z" fill="${RED}"/>${shadow(52, 150, 40, 5)}${sec('ec-xanthophyll', 52, 118, 0.46)}
    ${tag(56, 60, 'きみに うつる', 57, 113, 13)}${tag(262, 24, 'きいろい しきそ', 232, 77)}${tag(290, 180, 'えさ', 282, 118, 13)}${tag(122, 24, 'キサントフィル', null, null, 12)}<g class="lb"><path d="M172 21H212" stroke="${WHITE}" stroke-width="3"/></g>
    ${yolk(40, 200, 17, 3)}${tag(166, 205, 'たりないと きみが うすく なる', null, null, 13)}`);

  // ---------- こめに かえた りょう（ばんごう 1 = たかさ 11） ----------
  {
    const R = [[0, 9.2, '0'], [35, 7.2, '35'], [50, 5.3, '50'], [61.5, 3.5, '']];
    add('ec-rice-table', '320 250', 'えさの トウモロコシを こめに かえる りょうを ふやすほど、きみの いろの ばんごうが さがる。0パーセントで 9.2、35で 7.2、50で 5.3、ぜんぶ（61.5）で 3.5', `
      ${bg(250, '#c3d8d6')}<path d="${[40, 80, 120, 160, 200, 240, 280].map(x => `M${x} 0V170`).join('')}M0 48H320M0 96H320M0 140H320" stroke="#d3e4e1" stroke-width="2"/>
      <path d="M0 168H320V250H0Z" fill="#a9785a"/><path d="M0 164H320V171H0Z" fill="#c99a72"/>
      ${R.map(([p, n, s], i) => { const x = 44 + i * 77.5, h = n * 11, c = yc(n), y = f1(164 - h); return `<rect x="${x - 17}" y="${y}" width="34" height="${f1(h)}" fill="${c}"/><rect x="${x + 7}" y="${y}" width="10" height="${f1(h)}" fill="${mix(c, '#b8681c', 0.28)}"/><ellipse cx="${x}" cy="${y}" rx="28" ry="6" fill="#dfe8e2"/><ellipse cx="${x}" cy="${y - 1.5}" rx="24" ry="4.500" fill="${WHITE}"/><path d="M${x - 16} ${y - 2}C${x - 16} ${y - 22} ${x + 16} ${y - 22} ${x + 16} ${y - 2}Q${x} ${y + 3} ${x - 16} ${y - 2}Z" fill="${mix(c, '#b8681c', 0.28)}"/><path d="M${x - 16} ${y - 2}C${x - 16} ${y - 22} ${x + 11} ${y - 22} ${x + 11} ${y - 3}Q${x - 4} ${y + 1} ${x - 16} ${y - 2}Z" fill="${c}"/><g class="lb"><rect x="${x - 15}" y="146" width="30" height="16" rx="4" fill="${WHITE}"/>${K(x, 159, n, 14, RED)}</g>${heap(x, 199, 25, ...(i === 3 ? RICE : CORN))}${i && i < 3 ? `<path d="${[[-14, -4], [-4, 0], [6, -5], [15, -2], [-8, -10], [4, -13]].concat(i > 1 ? [[-18, -1], [12, -9], [0, -7], [-1, -15]] : []).map(([a, b]) => `M${x + a} ${199 + b}l3 1`).join('')}" stroke="${RICE[0]}" stroke-width="4" stroke-linecap="round"/>` : ''}${i < 3 ? tag(x, 217, s, null, null, 13) : `<g class="lb"><rect x="${x - 39}" y="207" width="78" height="20" rx="10" fill="${WHITE}"/>${T(x, 221.500, 'ぜんぶ 61.5', 12)}</g>`}`; }).join('')}
      ${tag(212, 20, 'きみの いろの ばんごう', null, null, 13)}<g class="lb">${T(160, 242, 'こめに かえた りょう（パーセント）', 12.5, '#fffdf8', 'middle', 700)}</g>`);
  }

  add('ec-rice-yolk', '320 262', 'こめに かえて きみが うすく なっても、たまごを うむ わりあいは ほとんど かわらず、えいようも おおきくは かわらない', `
    ${bg(262, '#e3d3b2')}<path d="M0 0H320V10H0Z" fill="#a9825a"/><path d="M0 84H320V262H0Z" fill="#c3a066"/><path d="M0 80H320V86H0Z" fill="#a9825a"/><path d="M158 10H162V86H158Z" fill="#a9825a"/>
    ${hen(48, 100, 0.98)}${heap(100, 100, 24, ...CORN)}${hen(272, 100, 0.98, -1)}${heap(220, 100, 24, ...RICE)}
    ${[80, 240].map((x, i) => `${[-44, -22, 0, 22, 44].map(d => egg(x + d, 158, 0.72)).join('')}<path d="M${x - 60} 146H${x + 60}L${x + 55} 163H${x - 55}Z" fill="#a8744a"/><path d="M${x - 60} 146H${x + 60}V150H${x - 60}Z" fill="#c99a68"/>${plate([62, 258][i], 204, 32)}${fried([62, 258][i], 204, 0.41, 14, [9.2, 3.5][i])}`).join('')}
    ${eq(160, 152)}${arrow(180, 212, 90, 30, RED, 8)}
    ${tag(100, 24, 'トウモロコシ', 100, 88)}${tag(222, 24, 'こめ', 220, 88, 13)}
    ${tag(160, 116, 'うむ わりあいは ほとんど おなじ')}${tag(160, 188, 'いろだけが かわる')}${tag(160, 248, 'えいようも おおきくは かわらない')}`);

  // ---------- カラーファン ----------
  {
    const a = n => -54 + (n - 1) * 7.2;
    const pt = (n, r) => { const t = a(n) * Math.PI / 180; return [f1(116 + r * Math.sin(t)), f1(166 - r * Math.cos(t))]; };
    const [p, q] = [pt(9.6, 138), pt(13.4, 138)];
    add('ec-color-fan', '320 240', 'きみの いろは「カラーファン」と いう いろの みほんで はかる。1956ねんは 12いろ、1965ねんに 15いろ、2016ねんに もっと こい 16ばんが ふえた', `
      ${bg(240, '#7f9aa6')}<path d="M0 190H320V240H0Z" fill="#6d8894"/>
      <g transform="translate(119 170)" fill="#2a2924" opacity=".14"><path d="M0 0L-109 -68A128 128 0 0 1 109 -68Z"/></g>
      ${[...Array(16)].map((_, i) => `<g transform="translate(116 166) rotate(${a(i + 1)})"><path d="M-3 0L-8.500 -118Q-8.500 -128 0 -128T8.500 -118L3 0Z" fill="${yc(i + 1)}"/><path d="M4 -126Q8.500 -124 8.500 -118L3 0H1Z" fill="${mix(yc(i + 1), '#8a4a18', 0.22)}"/></g>`).join('')}
      <path d="M${p}A138 138 0 0 1 ${q}" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${plate(116, 180, 46, '#e4e1d8', '#5b87a4')}${fried(116, 180, 0.58, 20, 11)}
      ${[['1956ねん', '12いろ'], ['1965ねん', '15いろ'], ['2016ねん', '16ばん']].map(([y, s], i) => `${card(240, 104 + i * 42, 74, 37, 6)}<g class="lb">${T(277, 118 + i * 42, y, 12)}${K(277, 135 + i * 42, s, 14, RED)}</g>`).join('')}
      <g class="lb"><path d="M242 208L${pt(16, 100)}" stroke="${INK}" stroke-width="1.300"/><circle cx="${pt(16, 100)[0]}" cy="${pt(16, 100)[1]}" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>
      ${tag(54, 20, 'カラーファン', 62, 82, 13)}${tag(238, 18, 'よく 10〜13に する', pt(11.5, 138)[0], pt(11.5, 138)[1])}${tag(58, 224, 'きみと くらべる', 104, 184)}`);
  }

  // ---------- えいようは おなじ ----------
  add('ec-no-nutrition', '320 214', 'から の いろも きみの いろも、たまごの えいようとは かんけいが ない', `
    ${room(214, 76, '#dbe6ea', '#d0aa80')}${win(136, 12, 48, 46)}
    ${person(46, 104, 2.1, { top: '#c9634e', legs: false })}${person(274, 104, 2.1, { top: '#5f9f7f', legs: false, long: true })}<path d="M0 78H320V214H0Z" fill="#d0aa80"/><path d="M0 74H320V80H0Z" fill="#e6c79f"/>
    ${[[40, WH], [122, BR]].map(([x, p]) => `${shadow(x, 158, 22, 4)}${egg(x, 146, 1.35, 0, p)}<path d="M${x - 19} 128Q${x - 17} 146 ${x - 5} 149L${x - 11} 158H${x + 11}L${x + 5} 149Q${x + 17} 146 ${x + 19} 128Q${x} 139 ${x - 19} 128Z" fill="#6a98bd"/><path d="M${x + 19} 128Q${x + 17} 146 ${x + 5} 149L${x + 11} 158H${x + 2}L${x - 1} 149Q${x + 12} 144 ${x + 13} 132Z" fill="#4f7fa8"/>`).join('')}${eq(81, 128)}
    ${plate(199, 128, 34)}${fried(199, 128, 0.43, 15, 3)}${plate(281, 128, 34)}${fried(281, 128, 0.43, 15, 12)}${eq(240, 128)}
    ${tag(81, 176, 'から の いろ')}${tag(240, 176, 'きみの いろ')}${tag(160, 200, 'えいようは かわらない', null, null, 14)}`);
})();
