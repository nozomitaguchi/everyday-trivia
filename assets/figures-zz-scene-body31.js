// 場面の図：からだ（かぜの ねつ・かぜの れきし）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  // ---------- こどもの 部品（このファイルだけで使う） ----------
  const SK = ['#f3cfae', '#e6b58e', '#fbe3cb'], HAIR = { b: ['#5a4334', '#7d604c'], k: ['#3f3834', '#6a5f58'], c: ['#7c5238', '#a3745a'] };
  // 目：open まる目、shut にっこり、tight ぎゅっ、down ねむり、up うえを見る
  const eyes = (k, dx = 19, y = 2) => [-1, 1].map(s => { const x = s * dx; return k === 'shut' ? `<path d="M${x - 7} ${y + 2}Q${x} ${y - 8} ${x + 7} ${y + 2}" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>` : k === 'down' ? `<path d="M${x - 7} ${y - 1}Q${x} ${y + 7} ${x + 7} ${y - 1}" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>` : k === 'tight' ? `<path d="M${x - s * -6} ${y - 6}L${x - s * 5} ${y}L${x - s * -6} ${y + 6}" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : `<ellipse cx="${x}" cy="${y}" rx="5" ry="6.200" fill="${INK}"/><circle cx="${x - 1.500}" cy="${y - 2.500}" r="1.900" fill="${WHITE}"/>`; }).join('');
  const MOUTH = {
    smile: `<path d="M-10 23Q0 33 10 23" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    open: `<path d="M-13 20H13C13 34 7 40 0 40S-13 34 -13 20Z" fill="#8e3b30"/><path d="M-8 35Q0 28 8 35Q5 40 0 40T-8 35Z" fill="#e58f86"/><path d="M-10 20H10V23.500H-10Z" fill="${WHITE}"/>`,
    o: `<ellipse cy="28" rx="6" ry="7.500" fill="#8e3b30"/>`,
    wave: `<path d="M-12 28q4 -6 8 0t8 0t8 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    flat: `<path d="M-7 27H7" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
    none: '',
  };
  // 正面の頭と肩。原点は顔のまんなか、頭の高さ 約118
  const head = (x, y, s, o = {}) => {
    const { hair = 'b', style = 'short', eye = 'open', mouth = 'smile', top = '#6a98bd', topD = '#4f7b9e', body = true, rot = 0, blush = '#eda9a0', brow = '', extra = '', skin = SK } = o, [h, hl] = HAIR[hair];
    const back = style === 'bob' ? `<path d="M-58 -6C-62 -52 -34 -70 0 -70S62 -52 58 -6C58 20 60 34 52 46H-52C-60 34 -58 20 -58 -6Z" fill="${h}"/>` : style === 'twin' ? `<path d="M-48 -34C-78 -44 -90 -18 -80 14C-66 18 -54 0 -46 -16ZM48 -34C78 -44 90 -18 80 14C66 18 54 0 46 -16Z" fill="${h}"/><circle cx="-52" cy="-28" r="7" fill="#e5b844"/><circle cx="52" cy="-28" r="7" fill="#e5b844"/>` : style === 'bun' ? `<circle cy="-74" r="18" fill="${h}"/>` : '';
    const front = style === 'short' ? 'M-52 0C-62 -44 -36 -70 2 -70S62 -44 52 0C50 -10 47 -18 41 -27C28 -22 8 -23 -6 -36C-12 -25 -32 -21 -42 -19C-47 -13 -50 -7 -52 0Z' : style === 'spike' ? 'M-52 0C-60 -22 -58 -42 -46 -52L-44 -66L-28 -62L-18 -76L-2 -66L14 -76L22 -63L40 -66L42 -52C58 -42 58 -20 52 0C50 -12 46 -20 40 -30L26 -24L14 -34L0 -24L-14 -34L-26 -24L-40 -30C-46 -20 -50 -12 -52 0Z' : style === 'curl' ? 'M-52 2C-66 -4 -66 -22 -56 -28C-62 -44 -48 -56 -38 -54C-34 -70 -14 -74 -4 -66C8 -78 28 -72 32 -60C48 -62 60 -46 55 -32C66 -24 64 -4 52 2C50 -10 48 -18 40 -26C30 -18 20 -32 8 -25C-4 -18 -14 -34 -26 -24C-36 -20 -48 -14 -52 2Z' : 'M-52 4C-60 -44 -36 -70 0 -70S60 -44 52 4C51 -8 50 -14 46 -20C16 -14 -16 -14 -46 -20C-50 -14 -51 -8 -52 4Z';
    return `<g transform="translate(${x} ${y}) scale(${s})">${body ? `<path d="M-66 122C-66 80 -40 66 0 66S66 80 66 122Z" fill="${top}"/><path d="M34 70C56 78 66 92 66 122H30C40 102 42 84 34 70Z" fill="${topD}"/><path d="M-15 40H15V66Q0 80 -15 66Z" fill="${skin[1]}"/>` : ''}<g transform="rotate(${rot} 0 40)">${back}<ellipse cx="-49" cy="6" rx="10" ry="13" fill="${skin[0]}"/><ellipse cx="49" cy="6" rx="10" ry="13" fill="${skin[1]}"/><path d="M-49 -8C-49 -40 -28 -56 0 -56S49 -40 49 -8C49 30 28 50 0 50S-49 30 -49 -8Z" fill="${skin[0]}"/><path d="M40 -36C46 -28 49 -20 49 -8C49 30 28 50 0 50C-10 50 -19 47 -27 42C14 44 46 12 40 -36Z" fill="${skin[1]}" opacity=".65"/><circle cx="-31" cy="18" r="8" fill="${blush}" opacity=".7"/><circle cx="31" cy="18" r="8" fill="${blush}" opacity=".7"/>${eyes(eye)}${brow}<path d="M-3 13Q0 16 3 13" stroke="${skin[1]}" stroke-width="3" fill="none" stroke-linecap="round"/>${MOUTH[mouth] ?? mouth}<path d="${front}" fill="${h}"/><path d="M-38 -44C-30 -55 -18 -61 -4 -62" stroke="${hl}" stroke-width="6" fill="none" stroke-linecap="round"/>${extra}</g></g>`;
  };
  const virus = (x, y, r, c = '#8f83bf', d = '#6f629f') => `<g transform="translate(${x} ${y}) scale(${f1(r / 10)})"><path d="M0 -15V15M-15 0H15M-10.500 -10.500L10.500 10.500M-10.500 10.500L10.500 -10.500" stroke="${d}" stroke-width="2.600"/><path d="M0 -15h.1M0 15h.1M-15 0h.1M15 0h.1M-10.500 -10.500h.1M10.500 10.500h.1M-10.500 10.500h.1M10.500 -10.500h.1" stroke="${c}" stroke-width="6" stroke-linecap="round"/><circle r="10" fill="${c}"/><path d="M4 -9A10 10 0 0 1 -5 8.700A12 12 0 0 0 4 -9Z" fill="${d}"/><circle cx="-4" cy="-4" r="2" fill="#cfc7ea"/></g>`;
  const len = s => [...s].reduce((n, c) => n + (c === ' ' ? 0.35 : 1), 0);
  // 2行の名札
  const tag2 = (cx, cy, a, b, tx, ty, z = 12) => { const w = Math.max(len(a), len(b)) * z + 16; return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${INK}" stroke-width="1.3"/><circle cx="${tx}" cy="${ty}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`}<rect x="${f1(cx - w / 2)}" y="${cy - 18}" width="${f1(w)}" height="36" rx="11" fill="${WHITE}"/>${T(cx, cy - 3, a, z)}${T(cx, cy + 12, b, z)}</g>`; };
  // 体温計（たて）。lv が赤い柱の先
  const thermo = (x, y0, y1, lv, w = 16, c = '#c9634e') => `<rect x="${x - w / 2}" y="${y0}" width="${w}" height="${y1 - y0 + 8}" rx="${w / 2}" fill="${WHITE}"/><path d="M${x + w * .2} ${y0 + 3}Q${x + w / 2} ${y0 + 3} ${x + w / 2} ${y0 + w / 2}V${y1}H${x + w * .2}Z" fill="#d9dfe0"/><circle cx="${x}" cy="${y1 + 8}" r="${w * .85}" fill="${WHITE}"/><circle cx="${x}" cy="${y1 + 8}" r="${w * .6}" fill="${c}"/><path d="M${x} ${y1 + 6}V${lv}" stroke="${c}" stroke-width="${w * .36}" stroke-linecap="round"/><circle cx="${x - w * .2}" cy="${y1 + 5}" r="${w * .16}" fill="#fff" opacity=".5"/><path d="${Array.from({ length: Math.floor((y1 - y0 - 12) / 12) }, (_, i) => `M${x + w / 2 - 5} ${y1 - 8 - i * 12}h5`).join('')}" stroke="#7d8d93" stroke-width="1.300"/>`;
  // ふるえの線
  const shiver = (x, y, k = 1, c = '#4f7fa8') => `<path d="M${x} ${y}l${-5 * k} 7l${5 * k} 7l${-5 * k} 7l${5 * k} 7" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  // person に重ねるもの（かお・ふく）。person と同じ x, y, s
  const on = (x, y, s, g) => `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
  const SICK = 'M-1.800 -25.800Q0 -27.600 1.800 -25.800';
  const nose = `<circle cy="-28.700" r="1.500" fill="#d9705f"/>${drop(1.6, -26.2, 1.3, 0, '#7fb5d6')}`;
  const mask = `<path d="M-8 -29.500L-4.500 -28.500M8 -29.500L4.500 -28.500" stroke="#cfd8da" stroke-width=".9"/><path d="M-4.800 -29Q0 -30.200 4.800 -29L4.300 -25.200Q0 -23.400 -4.300 -25.200Z" fill="${WHITE}"/><path d="M-4.300 -27.400Q0 -28.300 4.300 -27.400M-4 -26Q0 -26.800 4 -26" stroke="#c3ced1" stroke-width=".6" fill="none"/>`;
  const coat = `<path d="M-5 -24H5Q7 -23.500 7.200 -20L7.600 -6Q0 -4 -7.600 -6L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${WHITE}"/><path d="M3.500 -24H5Q7 -23.500 7.200 -20L7.600 -6L4 -5.200Z" fill="#d9dfe0"/><path d="M-2.500 -24L0 -18L2.500 -24Z" fill="#6a98bd"/><path d="M0 -18V-5" stroke="#cfd8da" stroke-width=".7"/>`;
  // ならんだ人の列（顔と肩）。点の列をまとめて1本の path でかく
  const crowd = (p, top, r = 8, o = {}) => { const { hair = '#5a4334', skin = '#f3cfae', sick = false } = o, n = v => f1(v);
    return `<path d="${p.map(([x, y]) => `M${n(x - r * 1.15)} ${n(y + r * 2.6)}q0 ${n(-r * 1.9)} ${n(r * 1.15)} ${n(-r * 1.9)}t${n(r * 1.15)} ${n(r * 1.9)}z`).join('')}" fill="${top}"/><path d="${p.map(([x, y]) => `M${x} ${y}h.1`).join('')}" stroke="${skin}" stroke-width="${r * 2}" stroke-linecap="round"/><path d="${p.map(([x, y]) => `M${n(x - r)} ${n(y - r * .1)}a${r} ${r} 0 0 1 ${2 * r} 0q${n(-r * .5)} ${n(-r * .5)} ${-r} ${n(-r * .5)}t${-r} ${n(r * .5)}z`).join('')}" fill="${hair}"/><path d="${p.map(([x, y]) => `M${n(x - r * .36)} ${n(y + r * .15)}h.1M${n(x + r * .36)} ${n(y + r * .15)}h.1`).join('')}" stroke="${INK}" stroke-width="${n(r * .26)}" stroke-linecap="round"/>${sick ? `<path d="${p.map(([x, y]) => `M${x} ${n(y + r * .42)}h.1`).join('')}" stroke="#d9705f" stroke-width="${n(r * .42)}" stroke-linecap="round"/><path d="${p.map(([x, y]) => `M${x} ${n(y + r * .62)}v${n(r * .2)}`).join('')}" stroke="#7fb5d6" stroke-width="${n(r * .24)}" stroke-linecap="round"/>` : ''}`; };
  // 木の小屋。(x, y) が左下
  const hut = (x, y, w, h, wall = '#e6d3ae', roof = '#8a6449') => `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${wall}"/><rect x="${x + w * .82}" y="${y - h}" width="${f1(w * .18)}" height="${h}" fill="#cbb488"/><path d="M${x - 7} ${y - h + 3}L${x + 6} ${f1(y - h * 1.65)}H${x + w - 6}L${x + w + 7} ${y - h + 3}Z" fill="${roof}"/><path d="M${x - 7} ${y - h + 3}h${w + 14}v4h${-w - 14}z" fill="#6b4a35"/>`;
  const win = (x, y, w, h, c = '#bcdbe6') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.500" fill="${WHITE}"/><path d="M${x + 2.5} ${y + 2.5}h${w / 2 - 3.5}v${h - 5}h${-(w / 2 - 3.5)}zM${x + w / 2 + 1} ${y + 2.5}h${w / 2 - 3.5}v${h - 5}h${-(w / 2 - 3.5)}z" fill="${c}"/>`;
  const field = (h, y, c = '#a9c79a', d = '#8fb583') => `<path d="M0 ${y}Q80 ${y - 16} 170 ${y - 4}T320 ${y - 8}V${h}H0Z" fill="${c}"/><path d="M0 ${y + 22}Q100 ${y + 10} 200 ${y + 20}T320 ${y + 16}V${h}H0Z" fill="${d}"/>`;

  // ========== ねつが あがる みち ==========
  const cell = (x, y, s, c, d, n) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-46 4C-50 -24 -30 -46 -2 -46C28 -48 50 -28 48 2C50 30 28 46 0 46C-28 48 -44 30 -46 4Z" fill="${c}"/><path d="M30 -38C46 -28 50 -12 48 2C50 30 28 46 0 46C-14 47 -26 42 -34 34C10 40 40 10 30 -38Z" fill="${d}"/><circle cx="-8" cy="-4" r="16" fill="${n}"/><circle cx="-12" cy="-9" r="5" fill="#fff" opacity=".25"/></g>`;
  const pg = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e09d62"/><path d="M${x + r * .5} ${f1(y - r * .87)}A${r} ${r} 0 1 1 ${f1(x - r * .7)} ${f1(y + r * .72)}A${f1(r * 1.3)} ${f1(r * 1.3)} 0 0 0 ${x + r * .5} ${f1(y - r * .87)}Z" fill="#c97f3e"/><circle cx="${f1(x - r * .35)}" cy="${f1(y - r * .35)}" r="${f1(r * .24)}" fill="#fbe3cb"/>`;
  add('cc-fever3', '320 206', 'ねつがあがるみち3。プロスタグランジンE2がつくられる', `
    ${bg(206, '#f7ddd4')}
    ${cell(20, 196, 1, '#f0c5bc', '#e8b4aa', '#dc9c93')}${cell(142, 214, .9, '#f0c5bc', '#e8b4aa', '#dc9c93')}${cell(296, 206, 1.1, '#f0c5bc', '#e8b4aa', '#dc9c93')}${cell(196, 6, .9, '#f0c5bc', '#e8b4aa', '#dc9c93')}${cell(300, 14, .8, '#f0c5bc', '#e8b4aa', '#dc9c93')}
    ${cell(86, 96, 1.22, '#eda9a0', '#d98a82', '#b9655f')}
    ${pg(98, 126, 8)}${pg(118, 104, 9)}${pg(114, 72, 8)}
    <path d="M136 98C160 88 176 88 190 90" stroke="#fff" stroke-width="5" stroke-dasharray=".1 11" stroke-linecap="round" fill="none"/>
    ${pg(166, 66, 11)}${pg(174, 116, 12)}${pg(208, 88, 14)}${pg(244, 62, 13)}${pg(250, 112, 15)}${pg(290, 86, 13)}
    ${num(20, 22, 3)}${tag(88, 180, 'つくられる', 98, 128, 12.5)}${tag(228, 172, 'プロスタグランジンE2', 250, 116)}`);

  add('cc-fever4', '320 240', 'ねつがあがるみち4。のうのししょうかぶにある、たいおんのめもりがあがる', `
    ${bg(240, '#dcebee')}<rect y="206" width="320" height="34" fill="#c3d7dc"/>
    <g transform="translate(106 104) scale(1.32)"><path d="M-54 78C-52 60 -32 52 -6 52S36 62 40 78Z" fill="#e5b844"/><path d="M-22 34H14V56Q0 66 -22 56Z" fill="${SK[1]}"/>
    <path d="M0 -58C32 -58 48 -38 47 -12C47 -4 48 2 52 9C56 15 53 20 47 20C45 21 45 23 45 27C44 42 28 52 4 52C-28 52 -52 30 -52 -2C-52 -36 -30 -58 0 -58Z" fill="${SK[0]}"/>
    <path d="M45 27C44 42 28 52 4 52C-16 52 -32 44 -41 32C0 46 30 40 45 27Z" fill="${SK[1]}" opacity=".7"/>
    <path d="M47 -14C44 -46 26 -62 -2 -62C-38 -62 -60 -38 -58 -2C-57 18 -48 32 -34 42C-24 40 -18 32 -18 22L-12 -10Z" fill="${HAIR.b[0]}"/>
    <path d="M-48 -8C-50 -36 -28 -53 0 -53S42 -36 41 -12C40 2 26 6 14 7L6 34H-10L-12 18C-30 24 -46 12 -48 -8Z" fill="#fbe9dc"/>
    <path d="M-6 0C-4 10 -4 20 -7 33H3C6 20 6 10 10 0Z" fill="#dc9c93"/><ellipse cx="-24" cy="8" rx="14" ry="8.500" fill="#cf8780"/><path d="M-36 6h24M-35 10h22" stroke="#e8b4aa" stroke-width="1.300"/>
    <path d="M-43 -10C-46 -20 -40 -32 -30 -34C-26 -46 -12 -48 -4 -45C6 -50 20 -46 24 -38C34 -36 40 -24 36 -14C36 -4 24 2 12 0C4 6 -8 4 -14 0C-26 6 -42 2 -43 -10Z" fill="#eda9a0"/><path d="M36 -14C36 -4 24 2 12 0C4 6 -8 4 -14 0C-26 6 -42 2 -43 -10C-30 -2 24 -4 36 -28Q38 -20 36 -14Z" fill="#dc9c93"/>
    <path d="M-30 -33Q-22 -26 -28 -18M-12 -46Q-4 -36 -12 -28T-10 -12M8 -46Q14 -36 6 -30M24 -37Q16 -28 24 -20T18 -8M-38 -12Q-28 -14 -24 -6" stroke="#cf8780" stroke-width="2.200" fill="none" stroke-linecap="round"/>
    <circle cx="8" cy="3" r="8" fill="#c9634e" opacity=".3"/><circle cx="8" cy="3" r="5" fill="#c9634e"/><circle cx="6.500" cy="1.500" r="1.500" fill="#f2b5a5"/>
    <ellipse cx="29" cy="12" rx="3.600" ry="5" fill="${INK}"/><circle cx="29.500" cy="9.800" r="1.400" fill="${WHITE}"/><circle cx="22" cy="26" r="6.500" fill="#eda9a0" opacity=".75"/><path d="M29 36Q35 40 40 34" stroke="${INK}" stroke-width="2.400" fill="none" stroke-linecap="round"/><ellipse cx="-22" cy="22" rx="7" ry="9" fill="${SK[0]}"/><path d="M-24 18q5 1 3 7" stroke="#d99f78" stroke-width="2" fill="none" stroke-linecap="round"/></g>
    ${thermo(276, 26, 170, 132, 30)}
    <path d="M254 132h44" stroke="#8d9ca4" stroke-width="3" stroke-dasharray="5 4"/><path d="M252 66h48" stroke="#c9634e" stroke-width="5" stroke-linecap="round"/><path d="M258 66l-12 -7v14z" fill="#c9634e"/>
    ${arrow(306, 76, 0, 46, '#c9634e', 8)}
    ${num(20, 22, 4)}${tag(218, 98, 'ししょうかぶ', 116.6, 108)}${tag(216, 44, 'めもり', 251, 66)}${T(160, 228, 'たいおんの めもりが あがる', 14)}`);

  const arms = (c, d) => `<path d="M58 178C62 206 82 214 112 200M146 178C142 208 120 216 92 204" stroke="${d}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M146 176C142 204 120 212 92 200" stroke="${c}" stroke-width="18" fill="none" stroke-linecap="round"/><circle cx="84" cy="196" r="9" fill="${SK[0]}"/><circle cx="122" cy="196" r="9" fill="${SK[1]}"/>`;
  add('cc-fever5', '320 250', 'ねつがあがるみち5。てあしのけっかんをしぼってねつをにがさず、ふるえてねつをつくる。だからあがりかけはさむい', `
    ${room(250, 190, '#dfe6ee', '#c4b594')}
    ${head(102, 96, .84, { mouth: 'wave', top: '#6a98bd', brow: `<path d="M-28 -14L-12 -18M28 -14L12 -18" stroke="${HAIR.b[0]}" stroke-width="3.500" stroke-linecap="round"/>` })}
    ${arms('#6a98bd', '#4f7b9e')}
    ${shiver(38, 86)}${shiver(25, 100)}${shiver(166, 86, -1)}${shiver(179, 100, -1)}${shiver(34, 170)}${shiver(172, 166, -1)}
    <path d="M124 196L204 104L250 158Z" fill="${WHITE}" opacity=".6"/><circle cx="246" cy="108" r="54" fill="${WHITE}"/><circle cx="246" cy="108" r="49" fill="#f3cfae"/>
    <path d="M198 92C222 92 226 102 246 102S270 92 294 92A50 50 0 0 1 294 124C270 124 266 114 246 114S222 124 198 124A50 50 0 0 1 198 92Z" fill="#c9634e"/><path d="M198 98C222 98 226 105 246 105S270 98 294 98" stroke="#e58f86" stroke-width="4" fill="none"/><path d="M212 110h.1M224 110h.1M246 109h.1M268 110h.1M281 111h.1" stroke="#a34a38" stroke-width="6" stroke-linecap="round"/>
    ${arrow(246, 95, 180, 16, '#4f7fa8', 8)}${arrow(246, 121, 0, 16, '#4f7fa8', 8)}
    <rect y="214" width="320" height="36" fill="#d8bd97"/><rect y="214" width="320" height="4" fill="#e6d0ad"/>
    ${num(20, 22, 5)}${T(196, 34, 'ぶるぶる', 20, '#3f6d94', 'middle', 700)}${tag2(246, 188, 'てあしの', 'けっかんを しぼる')}${T(160, 238, 'あがりかけは さむく かんじる', 14)}`);

  add('cc-nofever', '320 240', 'おとなのかぜでは、たいおんはたいていふつう。ちいさいこは38.3から38.9どくらいのひくめのねつが、とくによるにでることがある', `
    <rect width="158" height="240" fill="#f3e6d6"/><rect x="158" width="162" height="240" fill="#46587a"/>
    ${win(16, 18, 42, 44, '#cfe6ee')}${sun(48, 32, 6)}
    ${head(62, 122, .64, { hair: 'k', top: '#5f9f7f', topD: '#4a8468', mouth: 'flat', extra: drop(6, 22, 5, 0, '#7fb5d6') })}
    ${thermo(130, 50, 162, 134, 18)}
    <path transform="translate(-6 34)" d="M190 14a14 14 0 1 0 16 18a12 12 0 0 1 -16 -18Z" fill="#f2cf6b"/><path d="M226 24h.1M300 50h.1M172 74h.1M214 50h.1" stroke="#f6e3a8" stroke-width="3" stroke-linecap="round"/>
    <rect x="166" y="96" width="92" height="90" rx="12" fill="#8a6449"/><rect x="174" y="108" width="76" height="52" rx="14" fill="${WHITE}"/>
    ${head(212, 134, .56, { hair: 'c', style: 'bob', eye: 'down', mouth: 'wave', top: '#e5b844', topD: '#c99a35', blush: '#e07f72' })}
    <path d="M162 186C176 168 196 172 212 172S250 168 262 186V240H162Z" fill="#6a98bd"/><path d="M162 190C176 172 196 178 212 178S250 172 262 190" stroke="#a9cfdf" stroke-width="8" fill="none"/>
    ${thermo(290, 50, 162, 101, 18)}<path d="M274 107V95" stroke="#f2cf6b" stroke-width="5" stroke-linecap="round"/>
    <rect y="188" width="158" height="52" fill="#d8bd97"/><rect y="186" width="158" height="4" fill="${WHITE}"/><rect x="158" y="196" width="162" height="44" fill="#5f719a"/>
    ${tag2(78, 215, 'おとな：', 'たいてい ふつう')}${tag2(240, 217, 'ちいさい こ：', 'ひくめの ねつ')}${tag(244, 24, '38.3〜38.9℃', 274, 95, 11.5)}${T(226, 66, 'よる', 13, '#fff')}`);

  add('cc-evidence', '320 210', 'ねつがまもりをつよめることは、じっけんではしめされているが、ひとのちりょうのけんきゅうではまだたしかめられていない', `
    <rect width="160" height="210" fill="#dfe9dc"/><rect x="160" width="160" height="210" fill="#f3e6d6"/>
    <rect x="12" y="38" width="92" height="6" fill="#a98a63"/><path d="M22 38V22h10v16M40 38V26h12v12" stroke="none" fill="#a9cfdf"/><path d="M62 38V20h12v18M82 38V28h10v10" fill="#e5b844"/>
    <rect y="142" width="160" height="68" fill="#b99b76"/><rect y="138" width="160" height="7" fill="#d9c4a2"/>
    <path d="M40 138V126h44v12z" fill="#5d6c75"/><path d="M46 126q-4 -8 2 -12q0 6 5 7q2 -9 9 -13q-1 8 5 12q3 -3 3 -7q6 6 2 13z" fill="#e09d62"/>
    <path d="M52 62H72V80L92 106Q94 112 88 112H36Q30 112 32 106L52 80Z" fill="#e8f3f5"/><path d="M42 94H82L92 106Q94 112 88 112H36Q30 112 32 106Z" fill="#eda9a0"/><path d="M50 62h24" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M52 102h.1M62 106h.1M72 101h.1" stroke="#fffdf8" stroke-width="5" stroke-linecap="round"/><path d="M28 112H96" stroke="#7d8d93" stroke-width="3"/>
    ${thermo(112, 58, 122, 76, 11)}
    <circle cx="138" cy="66" r="15" fill="#5f9f7f"/><path d="M130 66l6 7l10 -13" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="160" y="152" width="160" height="58" fill="#d8bd97"/><rect x="160" y="149" width="160" height="4" fill="${WHITE}"/>${win(174, 20, 40, 40)}
    ${shadow(200, 172, 22)}${shadow(280, 172, 26)}
    ${person(200, 170, 2, { hair: '#6a5f58', bottom: '#5a5f70', top: WHITE })}${on(200, 170, 2, coat)}<path d="M212 136l17 -5l5 18l-17 5z" fill="#8a6449"/><path d="M215 138l12 -3l3 12l-12 4z" fill="${WHITE}"/>
    <path d="M262 172V140H300V172" stroke="#8a6449" stroke-width="5" fill="none"/>
    ${person(281, 168, 1.9, { top: '#dc9c93', bottom: '#8f83bf', hair: '#5a4334', long: true, mouth: 'M-1.500 -26.800H1.500' })}${on(281, 168, 1.9, `<path d="M-6 -36.500Q0 -38 6 -36.500V-33.400Q0 -34.800 -6 -33.400Z" fill="#a9cfdf"/>`)}
    ${T(240, 70, '？', 46, '#c97f3e', 'middle', 700)}
    ${tag(80, 190, 'じっけん：しめされた')}${tag(240, 190, 'ひと：まだ')}`);

  // 小さい顔
  const mini = (x, y, m) => `<circle cx="${x}" cy="${y + 1}" r="14" fill="${SK[0]}"/><path d="M${x - 15} ${y}C${x - 16} ${y - 21} ${x + 16} ${y - 21} ${x + 15} ${y}Q${x + 9} ${y - 8} ${x} ${y - 8}T${x - 15} ${y}Z" fill="${HAIR.b[0]}"/>${m}`;
  const rows = [['#dcebee', 'はなづまり・', 'はなみず', 'あいずの', 'ぶっしつ'], ['#f4e8c8', 'くしゃみ', '', 'しんけいの', 'はんしゃ'], ['#dfe9dc', 'はなみずの', 'いろ', 'こうちゅう', 'きゅう'], ['#f7ddd0', 'ねつ・', 'ふるえ', 'のうの', 'めもり']];
  const dots = (x, y) => `<path d="M${x - 5} ${y + 1}h.1M${x + 5} ${y + 1}h.1" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  add('cc-table', '320 240', 'しょうじょうと、おもにおこしているもの。はなづまりとはなみずはあいずのぶっしつ、くしゃみはしんけいのはんしゃ、はなみずのいろはこうちゅうきゅう、ねつとふるえはのうのめもり', `
    ${rows.map(([c, a, b, d, e], i) => `<rect y="${i * 60}" width="320" height="60" fill="${c}"/><circle cx="36" cy="${i * 60 + 30}" r="24" fill="${WHITE}"/><circle cx="206" cy="${i * 60 + 30}" r="24" fill="${WHITE}"/>${b ? T(108, i * 60 + 27, a, 13) + T(108, i * 60 + 44, b, 13) : T(108, i * 60 + 35, a, 13)}${T(274, i * 60 + 27, d, 13)}${T(274, i * 60 + 44, e, 13)}${arrow(174, i * 60 + 30, 90, 14, '#c97f3e', 7)}`).join('')}
    ${mini(36, 32, dots(36, 32) + drop(36, 40, 4.5, 0, '#7fb5d6') + `<path d="M31 46q5 -3 10 0" stroke="${INK}" stroke-width="1.600" fill="none" stroke-linecap="round"/>`)}
    ${mini(32, 92, `<path d="M25 91l5 2l-5 2M39 91l-5 2l5 2" stroke="${INK}" stroke-width="1.700" fill="none" stroke-linecap="round"/><ellipse cx="33" cy="101" rx="4" ry="3.500" fill="#8e3b30"/>`)}<path d="M43 102l12 -4M43 104h13M42 107l10 5" stroke="#7fb5d6" stroke-width="2.500" stroke-linecap="round" stroke-dasharray="3 3.500"/>
    <path d="M18 152C22 140 28 144 32 138C38 144 46 138 48 146C56 150 56 160 48 164H24C16 162 16 156 18 152Z" fill="#e6e3da"/><path d="M27 152C28 144 46 144 46 152C46 160 27 161 27 152Z" fill="#a9c06f"/><path d="M31 150q4 -3 8 -2" stroke="#d5e0a8" stroke-width="2.500" stroke-linecap="round" fill="none"/>
    ${thermo(36, 186, 212, 194, 10)}${shiver(24, 194, .8)}${shiver(48, 194, -.8)}
    ${[[196, 22], [212, 18], [218, 34], [202, 40]].map(([x, y]) => pg(x, y, 6)).join('')}
    <path d="M188 98C196 98 196 88 204 88S212 96 224 80M204 88L206 74M196 95L202 108" stroke="#c99a35" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M216 92l-6 9h7l-4 9" stroke="#c9634e" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="206" cy="150" r="16" fill="#f3ead6"/><path d="M216 138A16 16 0 0 1 196 162A20 20 0 0 0 216 138Z" fill="#dcceb0"/><path d="M199 146q3 8 7 3t8 3" stroke="#8f83bf" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M190 212C188 202 196 196 202 197C208 192 220 196 221 204C226 210 220 218 212 216C204 221 190 220 190 212Z" fill="#eda9a0"/><path d="M200 198q4 5 0 9M211 196q-3 6 2 9M196 212q5 -2 8 2" stroke="#cf8780" stroke-width="1.800" fill="none" stroke-linecap="round"/><path d="M206 216l1 9h5l1 -10z" fill="#dc9c93"/><circle cx="211" cy="215" r="3" fill="#c9634e"/>`);

  add('cc-look', '320 240', 'ねつがあがるとちゅうは、もうふにくるまってさむがったり、ふるえたりしていないかみる', `
    ${room(240, 176, '#e3e0ee', '#c4b594')}<rect x="14" y="20" width="44" height="52" rx="3" fill="${WHITE}"/><rect x="18" y="24" width="36" height="44" fill="#46587a"/><path d="M40 32a8 8 0 1 0 6 12a7 7 0 0 1 -6 -12Z" fill="#f2cf6b"/>
    <path d="M8 206V118Q8 108 18 108H26V206Z" fill="#8a6449"/><rect x="20" y="164" width="196" height="30" rx="6" fill="${WHITE}"/><rect x="14" y="186" width="206" height="16" rx="3" fill="#a98a63"/><rect x="204" y="186" width="10" height="28" fill="#8a6449"/><rect x="14" y="200" width="10" height="14" fill="#8a6449"/><rect x="22" y="138" width="44" height="30" rx="11" fill="#cfdfe6"/>
    ${head(206, 88, .54, { hair: 'k', style: 'bob', body: false, mouth: 'flat', brow: `<path d="M-26 -13L-12 -17M26 -13L12 -17" stroke="${HAIR.k[0]}" stroke-width="3.500" stroke-linecap="round"/>` })}<path d="M168 196C168 150 178 124 206 124S242 150 242 196Z" fill="#5f9f7f"/><path d="M220 126C234 130 242 154 242 196H226C230 170 230 140 220 126Z" fill="#4a8468"/>
    <path d="M110 48C74 48 62 78 62 108C58 140 46 168 42 190H178C174 168 162 140 158 108C158 78 146 48 110 48Z" fill="#c9634e"/><path d="M134 56C150 66 158 86 158 108C162 140 174 168 178 190H142C150 150 152 90 134 56Z" fill="#a94c3a"/>
    ${head(110, 104, .66, { body: false, mouth: 'wave', blush: '#e07f72', brow: `<path d="M-28 -12L-13 -18M28 -12L13 -18" stroke="${HAIR.b[0]}" stroke-width="3.500" stroke-linecap="round"/>` })}
    <path d="M72 124C84 142 98 146 110 146S136 142 148 124C156 150 160 172 162 190H58C60 172 64 150 72 124Z" fill="#d97b66"/><path d="M110 146C104 160 104 176 108 190M84 140C80 158 78 174 78 190M136 140C142 158 144 174 144 190" stroke="#c9634e" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    ${shiver(50, 76)}${shiver(38, 92)}
    ${thermo(272, 36, 152, 96, 22)}${arrow(300, 56, 0, 62, '#c9634e', 8)}
    ${tag(104, 222, 'さむがって いる？', null, null, 13)}${tag(262, 192, 'あがる とちゅう')}`);

  // ========== かぜの れきし ==========
  const swirl = (x, y, k, c, w = 6) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 0C30 -10 60 10 96 0C116 -6 116 -30 98 -30C86 -30 84 -16 94 -14" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  add('ch-wind', '320 220', 'むかしは、からだにはいってびょうきをおこすかぜを「ふうじゃ（風邪）」とよんだ', `
    ${bg(220, '#cddbe0')}<path d="M150 150L206 74L236 108L262 66L320 140V170H150Z" fill="#a9bfc4"/><path d="M262 66L284 95L268 92L258 100L246 89Z" fill="#e8eff0"/>${field(220, 152, '#b3b98a', '#9aa673')}
    <path d="M-10 192Q120 168 330 190V212Q120 188 -10 214Z" fill="#d8c49c"/>
    <path d="M178 220C176 170 192 146 222 144S266 170 270 220Z" fill="#8a7a4f"/><path d="M240 148C258 158 266 180 270 220H240C250 194 250 168 240 148Z" fill="#6f6240"/>
    ${head(222, 100, .64, { hair: 'k', style: 'bun', mouth: 'o', eye: 'tight', body: false, brow: `<path d="M-28 -14L-12 -18M28 -14L12 -18" stroke="${HAIR.k[0]}" stroke-width="3.500" stroke-linecap="round"/>` })}<path d="M204 144L222 170L240 144L234 140L222 156L210 140Z" fill="#efe3cc"/><path d="M196 188H254" stroke="#c9634e" stroke-width="7"/>
    ${swirl(10, 78, 1.1, '#f1f6f7', 8)}${swirl(4, 116, 1.15, '#6a98bd', 7)}${swirl(24, 146, .9, '#8fb3cc', 6)}
    <path d="M126 122C154 120 172 128 192 146" stroke="#4f7fa8" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M206 160l-20 -5l12 -14z" fill="#4f7fa8"/>
    ${tag(92, 26, 'ふうじゃ（風邪）', 72, 112, 14)}${tag2(72, 192, 'わるい かぜが', 'からだに はいる？')}`);

  const col = (x, y, s, z, c = INK) => [...s].map((k, i) => T(x, y + i * (z + 1), k, z, c, 'middle', 600)).join('');
  add('ch-michinaga', '320 240', '1010ねん、ふじわらのみちながのにっき「みどうかんぱくき」に、このごろふうびょうがでて、とある', `
    ${bg(240, '#ead9b8')}<rect y="150" width="320" height="90" fill="#b9b77f"/><path d="M0 196H320M110 150L80 240M230 150L262 240" stroke="#8f8f5c" stroke-width="4"/>
    <path d="M196 20l31 6v122l-31 -6zM258 20l31 6v122l-31 -6z" fill="#e3c06c"/><path d="M227 26l31 -6v122l-31 6zM289 26l31 -6v122l-31 6z" fill="#d1a94f"/><path d="M196 100q16 -16 31 -4v52l-31 -6zM227 96q18 -12 31 6v40l-31 6zM258 104q14 -20 31 -8v52l-31 -6zM289 96q16 -10 31 4v42l-31 6z" fill="#7f9a63"/>
    <path d="M196 214C190 164 214 138 250 138S310 164 306 214Z" fill="#4a4a5c"/><path d="M268 140C296 148 310 172 306 214H274C286 188 284 160 268 140Z" fill="#383847"/>
    ${head(250, 96, .6, { hair: 'k', body: false, mouth: 'flat', eye: 'down', extra: `<path d="M-46 -34C-46 -70 -40 -104 -22 -124C-4 -134 30 -128 38 -112C46 -90 48 -60 46 -34Q0 -52 -46 -34Z" fill="#2f2f38"/><path d="M-32 -62C-30 -84 -24 -102 -12 -112" stroke="#55555f" stroke-width="5" fill="none" stroke-linecap="round"/>` })}
    <path d="M232 139L250 160L268 139" stroke="#f0ead8" stroke-width="7" fill="none" stroke-linejoin="round"/>
    <path d="M14 200H208L216 212H6Z" fill="#8a5a3c"/><path d="M6 212H216V220H6Z" fill="#6b4430"/><path d="M16 220h10v14h-10zM196 220h10v14h-10z" fill="#5a3827"/>
    <rect x="26" y="50" width="166" height="152" fill="#fbf3de"/><path d="M180 50h12v152h-12z" fill="#eaddbd"/><rect x="18" y="44" width="12" height="164" rx="6" fill="#a8623f"/><rect x="20" y="44" width="4" height="164" rx="2" fill="#c98760"/><rect x="188" y="44" width="12" height="164" rx="6" fill="#a8623f"/><rect x="190" y="44" width="4" height="164" rx="2" fill="#c98760"/>
    <g class="lb">${col(160, 76, '日来風病発', 24)}</g><path d="M128 60v124M108 60v96M88 60v118M68 60v70M48 60v110" stroke="#b9b3a2" stroke-width="6" stroke-dasharray="9 5"/>
    <path d="M204 196C200 178 206 168 222 166L236 188Z" fill="#5d5d70"/><circle cx="206" cy="184" r="8" fill="${SK[0]}"/><path d="M212 160L200 192" stroke="#a8623f" stroke-width="4" stroke-linecap="round"/><path d="M201 190l-4 11l7 -8z" fill="${INK}"/>
    ${tag(106, 22, '1010ねん みどうかんぱくき')}${tag(98, 226, '（このごろ ふうびょうが でて）', null, null, 11.5)}${tag(254, 204, 'ふじわらの みちなが', null, null, 11.5)}`);

  const germ = (x, y) => `M${x} ${y}h.1`;
  const germs = (p, r = 6, c = '#8f83bf') => `<path d="${p.map(q => germ(...q)).join('')}" stroke="${c}" stroke-width="${r}" stroke-linecap="round"/>`;
  add('ch-franklin', '320 240', '1773ねん、フランクリンは、しめきったへややばしゃでいっしょにいると、たがいにかぜをうつしあう、とてがみにかいた', `
    <rect width="190" height="240" fill="#cfdbe0"/><path d="M0 70h30V48l18 -14l18 14v22h26V40h34v30h22V54l16 -12l16 12V190H0Z" fill="#b4a48f"/>${win(8, 84, 16, 22, '#8fa3ad')}${win(160, 76, 16, 22, '#8fa3ad')}
    <rect y="172" width="190" height="68" fill="#a89c8b"/><path d="M0 184h190M0 200h190M0 220h190" stroke="#978a78" stroke-width="2" stroke-dasharray="22 5"/>
    ${shadow(92, 188, 84, 7, .2)}
    <path d="M14 64Q14 52 28 52H158Q172 52 172 64L164 142Q160 156 146 156H40Q26 156 22 142Z" fill="#8a4a3a"/><path d="M150 52H158Q172 52 172 64L164 142Q160 156 146 156H136Q152 110 150 52Z" fill="#6f392d"/><path d="M10 54Q12 44 24 44H162Q174 44 176 54Z" fill="#5a4334"/>
    <path d="M26 64H160L154 122H32Z" fill="#f4e3bf"/><path d="M32 112H154.500L153.500 122H33Z" fill="#c9a27c"/>
    ${person(62, 151, 1.7, { legs: false, top: '#6a98bd', hair: '#6b4a35', mouth: 'M-1 -26.800a1.200 1.400 0 1 0 2 0z' })}${on(62, 151, 1.7, nose)}${person(124, 151, 1.7, { legs: false, top: '#e5b844', hair: '#3f3a36', long: true, mouth: SICK })}${on(124, 151, 1.7, nose)}
    <path d="M26 122H160L164 142Q160 156 146 156H40Q26 156 22 142Z" fill="#8a4a3a"/><path d="M26 64H160L154 122H32Z" fill="none" stroke="#d9b36c" stroke-width="4"/><path d="M93 62V122" stroke="#d9b36c" stroke-width="3"/>
    ${germs([[82, 96], [88, 106], [99, 92], [105, 104], [93, 86]], 6)}<path d="M80 76Q93 68 106 76" stroke="#c9634e" stroke-width="3" fill="none"/><path d="M111 80l-9 -1l5 -7zM75 80l9 -1l-5 -7z" fill="#c9634e"/>
    ${[42, 144].map(x => `<circle cx="${x}" cy="164" r="22" fill="none" stroke="#5a4334" stroke-width="5"/><path d="M${x - 20} 164h40M${x} 144v40M${x - 14} 150l28 28M${x + 14} 150l-28 28" stroke="#c9a27c" stroke-width="3"/><circle cx="${x}" cy="164" r="5" fill="#5a4334"/>`).join('')}
    <rect x="190" width="130" height="240" fill="#6f8a7c"/><rect x="190" y="176" width="130" height="64" fill="#7a5640"/>
    <path d="M196 150v-30h8v30z" fill="#fbf1d9"/><path d="M200 106q7 8 0 13q-7 -5 0 -13z" fill="#f2cf6b"/><circle cx="200" cy="112" r="15" fill="#f2cf6b" opacity=".25"/>
    ${person(262, 180, 2.5, { legs: false, long: true, hair: '#b9b3a6', top: '#8a6449' })}${on(262, 180, 2.5, `<path d="M-7 -34.500Q-6 -39.600 0 -39.600T7 -34.500Q0 -37 -7 -34.500Z" fill="#f3cfae"/><path d="M-2.500 -24L0 -16L2.500 -24Z" fill="${WHITE}"/><circle cx="-3" cy="-30.400" r="2.300" fill="none" stroke="#8a7a69" stroke-width=".6"/><circle cx="3" cy="-30.400" r="2.300" fill="none" stroke="#8a7a69" stroke-width=".6"/><path d="M-.8 -30.500h1.600" stroke="#8a7a69" stroke-width=".6"/>`)}
    <rect x="190" y="150" width="130" height="12" fill="#a97a52"/><rect x="190" y="162" width="130" height="78" fill="#8a5f3f"/><path d="M212 148L268 146L276 158L208 160Z" fill="${WHITE}"/><path d="M222 151h32M221 155h26" stroke="#8d9ca4" stroke-width="1.500"/><path d="M262 152C270 136 280 124 296 118C294 132 280 144 264 153Z" fill="#eef2f0"/><path d="M261 154L294 120" stroke="#b9b3a2" stroke-width="1.200"/><circle cx="273" cy="147" r="5" fill="#f3cfae"/>
    ${tag(249, 34, '1773ねんの てがみ', 222, 154, 11.5)}${tag(256, 200, 'フランクリン')}${tag2(94, 214, 'しめきった へやや ばしゃで', 'うつしあう', null, null, 11.5)}`);

  const rod = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-7" y="-3.500" width="14" height="7" rx="3.500" fill="#5f9f7f"/><path d="M-4 -1.300h6" stroke="#a9cfae" stroke-width="1.600" stroke-linecap="round"/></g>`;
  add('ch-kruse-filter', '320 250', '1914ねん、クルーゼは、かぜのひとのはなみずを、さいきんをとおさないフィルターでこした', `
    ${bg(250, '#dfe6da')}<path d="M0 0H320V20H0Z" fill="#cdd8c8"/>${win(18, 28, 52, 58, '#cfe6ee')}
    <rect y="200" width="320" height="50" fill="#b08a62"/>
    ${person(58, 222, 2.7, { hair: '#6a5f58', legs: false, top: WHITE, arm: `<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L13 -17" stroke="#e6eaea" stroke-width="3.600" stroke-linecap="round"/><circle cx="14.500" cy="-17.500" r="1.900" fill="#f3cfae"/>`, mouth: 'M-1.500 -26.800H1.500' })}${on(58, 222, 2.7, coat + `<path d="M-3 -27.900Q0 -29.200 3 -27.900" stroke="#6a5f58" stroke-width="1.300" fill="none" stroke-linecap="round"/>`)}
    <rect y="194" width="320" height="8" fill="#d9c4a2"/><rect y="202" width="320" height="48" fill="#b08a62"/>
    <rect x="112" y="188" width="104" height="7" rx="2" fill="#5d6c75"/><path d="M206 188V44M206 112H190" stroke="#7d8d93" stroke-width="6"/>
    <path d="M118 50H200L176 112V126H142V112Z" fill="#eef6f7"/><path d="M122 62H196L176 112H142Z" fill="#ecdca0"/><path d="M182 62H196L176 112H166Z" fill="#dcc880"/><rect x="113" y="45" width="92" height="7" rx="3.500" fill="${WHITE}"/>
    <rect x="139" y="104" width="40" height="13" rx="2" fill="#8d9ca4"/><path d="M143 107h34M143 110.500h34M143 114h34" stroke="${WHITE}" stroke-width="1.800" stroke-dasharray="1.500 2"/>
    ${rod(146, 98, 8)}${rod(162, 97, -10)}${rod(174, 93, 30)}${rod(154, 88, -30)}${rod(168, 80, 14)}${rod(144, 76, 40)}
    ${drop(159, 28, 5, 0, '#dcc880')}${drop(159, 6, 4, 0, '#dcc880')}${drop(159, 138, 4.5, 0, '#8fc0dc')}
    <path d="M136 150H182V182Q182 188 176 188H142Q136 188 136 182Z" fill="#eef6f7"/><path d="M136 166H182V182Q182 188 176 188H142Q136 188 136 182Z" fill="#8fc0dc"/><path d="M172 166H182V182Q182 188 176 188H166Q172 180 172 166Z" fill="#6fa6c6"/><path d="M133 150H185" stroke="#fff" stroke-width="4" stroke-linecap="round"/>${germs([[146, 174], [156, 180], [164, 172], [173, 180], [152, 170]], 2.4, '#6f629f')}
    ${tag(260, 34, 'はなみず', 184, 72)}${tag2(264, 88, 'さいきんは', 'とおらない', 176, 92)}${tag(264, 150, 'こした えき', 176, 172)}${tag(88, 228, '1914ねん クルーゼ', null, null, 13)}`);

  const row = (n, y, x0 = 28, d = 24, from = 0) => Array.from({ length: n }, (_, i) => [x0 + (from + i) * d, y]);
  const RED = '#c9634e', CALM = '#8fb3cc';
  add('ch-kruse-result', '320 250', 'こしたえきをはなにたらすと、12にんのうち4にん、36にんのうち15にんがかぜをひいた', `
    ${bg(250, '#e6ebe2')}<rect y="60" width="320" height="28" fill="#c9b48c"/><rect y="88" width="320" height="162" fill="#efe3cc"/>
    <rect y="140" width="320" height="16" fill="#d8bd97"/><rect y="174" width="320" height="16" fill="#d8bd97"/><rect y="208" width="320" height="42" fill="#d8bd97"/>
    ${crowd(row(4, 54), RED, 8, { sick: true })}${crowd(row(8, 54, 28, 24, 4), CALM)}
    ${crowd([...row(12, 130), ...row(3, 164)], RED, 8, { sick: true })}${crowd([...row(9, 164, 28, 24, 3), ...row(12, 198)], CALM)}
    ${tag(160, 22, '12にん → 4にん', null, null, 14)}${tag(160, 103, '36にん → 15にん（42%）', null, null, 14)}${T(160, 240, 'あかい ふく：かぜを ひいた ひと', 13)}`);

  add('ch-foster', '320 200', '1915から16ねん、アメリカのフォスターも、こしたえきを10にんにいれ、7にんにはっきりしたかぜのしょうじょうがでた', `
    ${room(200, 118, '#dce6ea', '#c9b48c')}${win(20, 44, 34, 30)}${win(266, 44, 34, 30)}
    
    ${crowd(row(7, 92, 27, 29.5), RED, 11.5, { sick: true })}${crowd(row(2, 92, 27, 29.5, 7), '#eac08e', 11.5, { hair: '#7c5238' })}${crowd(row(1, 92, 27, 29.5, 9), CALM, 11.5, { hair: '#3f3834' })}
    <rect y="118" width="320" height="8" fill="#a97a52"/><rect y="126" width="320" height="74" fill="#c9b48c"/><path d="M20 126v12M160 126v12M300 126v12" stroke="#8a5f3f" stroke-width="5"/>
    <path d="M16 146v6H215v-6" stroke="${RED}" stroke-width="3" fill="none"/><path d="M224 146v6H273v-6" stroke="#c97f3e" stroke-width="3" fill="none"/><path d="M282 146v6H303v-6" stroke="#4f7b9e" stroke-width="3" fill="none"/>
    ${tag(160, 24, 'フォスター 10にん → 7にん', null, null, 14)}${tag(76, 176, 'はっきり かぜ 7', 116, 152)}${tag(197, 176, 'はっきりしない 2', 248.5, 152)}${tag(289, 176, 'なし 1', 292.5, 152)}`);

  add('ch-harvard', '320 218', '1941ねん、イギリスのソールズベリーのちかくに、ハーバードだいがくとアメリカせきじゅうじがハーバードびょういんをつくった', `
    ${bg(218, '#cfe0e8')}${cloud(60, 62, .9)}${cloud(196, 52, .6)}
    <path d="M0 108Q70 84 150 100T320 92V210H0Z" fill="#b9cfae"/><path d="M262 98V80h7L273 52L277 80h7V98Z" fill="#a3aeb0"/><rect x="284" y="86" width="20" height="12" fill="#b4bec0"/>
    <path d="M0 128Q100 112 200 120T320 116V210H0Z" fill="#a9c79a"/><path d="M0 172H320V218H0Z" fill="#8fb583"/><path d="M130 218L150 172H170L196 218Z" fill="#d8c49c"/>
    ${[16, 118, 220].map(x => hut(x, 172, 82, 44, '#e6d3ae', '#7d6a58') + win(x + 8, 140, 18, 16) + win(x + 54, 140, 18, 16) + `<rect x="${x + 33}" y="138" width="16" height="34" fill="#5f8a76"/><circle cx="${x + 45}" cy="156" r="1.500" fill="#e5b844"/>`).join('')}
    <path d="M108 176V64" stroke="#8a7a69" stroke-width="4"/><path d="M110 64Q126 58 138 64T160 64V94Q146 100 134 94T110 94Z" fill="${WHITE}"/><path d="M131 67h7v8.500h8.500v7h-8.500v8.500h-7v-8.500h-8.500v-7h8.500z" fill="#c9493c"/>
    ${person(92, 184, .95, { top: WHITE, bottom: '#6a98bd', long: true, hair: '#7c5238' })}${person(212, 184, 1, { top: '#8a8a5c', bottom: '#6f6f4a' })}
    ${tag(226, 24, 'ソールズベリーの ちかく', 273, 62)}${tag(160, 203, '1941ねん ハーバードびょういん', null, null, 13)}`);

  add('ch-1946', '320 220', '1946ねん7がつ、さいしょのじっけん。7にんを3にちかんとじこめ、3にんにはなのえきをいれると、2にんがかぜをひいた', `
    ${room(220, 136, '#e9e2cd', '#c9ad83')}<path d="M0 42H320M0 74H320M0 106H320" stroke="#dcd2b6" stroke-width="2"/>${win(214, 40, 34, 34)}<rect x="284" y="52" width="30" height="80" fill="#8a6449"/><rect x="288" y="56" width="22" height="76" fill="#a97a52"/><circle cx="292" cy="98" r="2" fill="#e5b844"/><path d="M280 90h38" stroke="#5d6c75" stroke-width="5"/>
    ${[...Array(7)].map((_, i) => { const x = 32 + i * 40; return shadow(x, 153, 16) + person(x, 152, 1.65, { top: i < 2 ? RED : i < 3 ? '#e5b844' : CALM, hair: ['#5a4334', '#7c5238', '#3f3834', '#6b4a35'][i % 4], long: i % 3 === 1, bottom: '#5a5f70', ...(i < 2 ? { mouth: SICK } : {}) }) + (i < 2 ? on(x, 152, 1.65, nose) : '') + (i < 3 ? `<g transform="translate(${x - 2} 109) rotate(-118)"><path d="M-1 0h2l2.500 -12h-7z" fill="#e8f3f5"/><path d="M-1 -2h2l1.500 -7h-5z" fill="#8fc0dc"/><path d="M-5 -12h10v-10h-10z" fill="#5f9f7f"/></g>` : ''); }).join('')}
    <path d="M14 160v7H130v-7" stroke="#c97f3e" stroke-width="3" fill="none"/>
    ${tag(160, 22, '1946ねん さいしょの じっけん', null, null, 14)}${tag(94, 182, 'はなの えきを いれた 3にん', 72, 167, 11.5)}${tag(250, 182, '7にんで 3にちかん', null, null, 11.5)}${tag(94, 206, 'うち 2にんが かぜ', null, null, 12.5)}`);

  add('ch-flat', '320 240', 'こやを2つにわけたへやに、ボランティアが2にんずつ10にちかんとまった。いしゃやかんごしはガウンとマスクをつけた', `
    ${bg(240, '#cfe0e8')}${cloud(276, 60, .8)}${field(240, 176)}
    <path d="M4 74L26 36H204L226 74Z" fill="#7d6a58"/><path d="M4 74h222v6H4z" fill="#6b4a35"/><rect x="12" y="80" width="206" height="116" fill="#f3e6d6"/><rect x="118" y="80" width="100" height="116" fill="#e6ebe2"/><rect x="12" y="180" width="206" height="18" fill="#c9a27c"/>
    <path d="M12 80v118M218 80v118" stroke="#a98a63" stroke-width="7"/><path d="M115 80v118" stroke="#8a6449" stroke-width="7"/>
    ${win(48, 90, 32, 26)}${win(150, 90, 32, 26)}
    ${[16, 172].map((x, i) => `<rect x="${x}" y="160" width="42" height="9" rx="3" fill="${WHITE}"/><rect x="${x}" y="166" width="42" height="12" fill="${i ? '#8fb3cc' : '#dc9c93'}"/><path d="M${x + 3} 178v8M${x + 39} 178v8" stroke="#8a6449" stroke-width="4"/>`).join('')}
    ${person(54, 192, 1.7, { top: '#e5b844' })}${person(88, 192, 1.6, { top: '#e09d62', long: true, hair: '#7c5238' })}${person(146, 192, 1.6, { top: '#dc9c93', long: true, hair: '#3f3834' })}${person(180, 192, 1.7, { top: '#5f9f7f', hair: '#7c5238' })}
    ${shadow(270, 200, 24)}${person(270, 198, 1.9, { hair: '#6a5f58', bottom: '#5a5f70', top: WHITE, arm: `<path d="M-6 -21.500L-10 -15M6 -21.500L8.600 -13.500" stroke="#dfe5e5" stroke-width="4" stroke-linecap="round"/><circle cx="-11" cy="-14" r="1.800" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>`, mouth: '' })}${on(270, 198, 1.9, `<path d="M-5 -24H5Q7 -23.500 7.200 -20L8 -4Q0 -2 -8 -4L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${WHITE}"/><path d="M4 -24H5Q7 -23.500 7.200 -20L8 -4L4.500 -3Z" fill="#d9dfe0"/><path d="M-7 -14Q0 -12.500 7 -14" stroke="#b9c6c9" stroke-width="1" fill="none"/>${mask}`)}
    <path d="M230 172h26" stroke="#8a6449" stroke-width="4" stroke-linecap="round"/><path d="M234 170h16q0 -8 -8 -8t-8 8z" fill="#e09d62"/>
    ${tag(115, 20, '2にんずつ 10にちかん', null, null, 14)}${tag(254, 222, 'ガウンと マスク')}`);

  add('ch-rope', '320 240', 'わかいふたりは9メートルのロープをはってさんぽしてよいことになったが、きのりょうがわをあるいて、ちかづくはめになった', `
    ${bg(240, '#d5e6e6')}${cloud(52, 34, .8)}${cloud(276, 44, .7)}${field(240, 112, '#b3cfa6', '#a3c396')}${hut(22, 116, 46, 20)}${hut(254, 114, 46, 20)}
    <path d="M118 126C70 150 40 190 20 240H300C280 190 250 150 202 126Z" fill="#d8c49c"/><path d="M160 122C140 160 124 200 116 240H204C196 200 180 160 160 122Z" fill="#a3c396"/>
    ${shadow(160, 134, 34, 7, .2)}
    <path d="M86 156Q120 138 148 116M234 156Q200 138 172 116" stroke="#c9634e" stroke-width="4" fill="none"/>
    <path d="M150 70H170L174 124Q178 134 184 136H136Q142 134 146 124Z" fill="#8a6449"/><path d="M162 70H170L174 124Q178 134 184 136H166Z" fill="#6f4e38"/>
    <path d="M104 62C92 44 108 26 124 30C130 10 160 6 170 20C190 8 214 22 210 42C228 52 220 78 200 78C188 92 164 90 158 82C142 92 116 88 104 62Z" fill="#5f9f7f"/><path d="M210 42C228 52 220 78 200 78C188 92 164 90 158 82C186 82 206 66 210 42Z" fill="#4a8468"/><path d="M118 48q6 -10 16 -10M146 28q8 -8 16 -6" stroke="#8fc0a0" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${shadow(74, 204, 26)}${shadow(246, 204, 26)}
    ${person(74, 202, 2, { top: '#6a98bd', arm: `<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L7.500 -22" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>` })}${person(246, 202, 2, { top: '#dc9c93', bottom: '#8f83bf', long: true, hair: '#7c5238', arm: `<path d="M6 -21.500L8.600 -13.500M-6 -21.500L-7.500 -22" stroke="#dc9c93" stroke-width="3.600" stroke-linecap="round"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>` })}
    <circle cx="92" cy="155" r="4.500" fill="#f3cfae"/><circle cx="228" cy="155" r="4.500" fill="#f3cfae"/>
    ${arrow(138, 184, 90, 26, '#e09d62', 9)}${arrow(182, 184, -90, 26, '#e09d62', 9)}
    ${tag(160, 224, 'ロープ 9メートル', null, null, 13)}`);

  add('ch-interferon', '320 264', 'はなにふきつけるインターフェロンを、ウイルスをいれる1にちまえから3かごまでつかうと、かんせんをふせげることがあった。でも、かぜをなおすくすりはできなかった', `
    ${room(264, 206, '#f3e6d6', '#d8bd97')}
    <rect x="40" y="12" width="240" height="72" rx="5" fill="${WHITE}"/><rect x="40" y="12" width="240" height="11" rx="5" fill="#5f8a76"/><path d="M70 9v8M160 9v8M250 9v8" stroke="#8d9ca4" stroke-width="4" stroke-linecap="round"/>
    ${['まえ', '', '1', '2', '3'].map((t, i) => `<rect x="${48 + i * 45.5}" y="30" width="42" height="34" rx="4" fill="${i === 1 ? '#c9634e' : '#f4e3cf'}"/>${t ? T(69 + i * 45.5, 52, t, 14) : ''}`).join('')}${virus(114.5, 47, 8)}
    <path d="M52 73H268" stroke="#6a98bd" stroke-width="7" stroke-linecap="round"/>
    ${tag(160, 102, 'あかい ひ＝ウイルスを いれる ひ')}
    ${head(60, 170, .7, { mouth: 'flat', top: '#e09d62', topD: '#c97f3e' })}
    <path d="M113 178L63 176V186Z" fill="#a9cfe0" opacity=".6"/>${germs([[69, 179], [69, 184], [78, 181], [86, 178], [94, 181], [103, 178]], 3.6, '#6a98bd')}
    <g transform="translate(136 178)"><path d="M-22 -4H-6V4H-22Z" fill="${WHITE}"/><path d="M-10 -8H12V8H-10Z" fill="#e6eaea"/><path d="M-12 8H14Q18 8 18 14V50H-16V14Q-16 8 -12 8Z" fill="#6a98bd"/><path d="M8 8H14Q18 8 18 14V50H8Z" fill="#4f7b9e"/><path d="M-16 20H18V38H-16Z" fill="${WHITE}"/><path d="M-10 26h20M-10 32h13" stroke="#8fb3cc" stroke-width="2.500"/></g><path d="M118 200q-6 8 0 14M158 196q10 6 4 24h-10" stroke="#f3cfae" stroke-width="9" stroke-linecap="round" fill="none"/>
    <rect y="232" width="320" height="32" fill="#b99b76"/><rect y="230" width="320" height="4" fill="#d9c4a2"/>
    ${tag(244, 188, 'インターフェロン', 150, 212, 12.5)}${tag(236, 140, 'ふせげる ことが あった', null, null, 12)}${tag(218, 249, 'なおす くすりは できなかった')}`);

  const vols = (y, xs) => xs.map(x => [x, y]);
  add('ch-closed', '320 240', 'けんきゅうじょは1990ねんにとじた。いりぐちのきねんのいたは、きょうりょくした2まんにんのボランティアにかんしゃしている', `
    ${bg(240, '#f0d3b4')}<circle cx="42" cy="78" r="16" fill="#e8a765"/><path d="M0 104Q90 84 180 96T320 92V240H0Z" fill="#a8b48a"/>
    ${hut(84, 164, 152, 64, '#e0c9a0', '#7a5f50')}${win(94, 114, 26, 24, '#8d8a86')}${win(200, 114, 26, 24, '#8d8a86')}
    <rect x="144" y="110" width="32" height="54" fill="#4f7565"/><path d="M149 115h22v18h-22zM149 138h22v20h-22z" fill="#5f8a76"/><path d="M140 136h40" stroke="#8a7a69" stroke-width="5"/><rect x="155" y="130" width="10" height="12" rx="2" fill="#e5b844"/><path d="M157 130v-3a3 3 0 0 1 6 0v3" stroke="#8a7a69" stroke-width="2" fill="none"/>
    <rect x="179" y="116" width="19" height="15" rx="1.500" fill="#c99a35"/><rect x="180.500" y="117.500" width="16" height="12" fill="#e9c767"/><path d="M183 121h11M183 124h11M183 127h7" stroke="#8a6a2a" stroke-width="1.300"/>
    <path d="M0 160H320V240H0Z" fill="#8fa577"/><path d="M144 162H176L204 240H116Z" fill="#d8c49c"/>
    ${crowd(vols(150, [20, 44, 68, 252, 276, 300]), '#6a98bd', 8)}${crowd(vols(166, [32, 56, 80, 240, 264, 288]), '#c9634e', 8, { hair: '#7c5238' })}${crowd(vols(182, [20, 44, 68, 92, 228, 252, 276, 300]), '#e5b844', 8, { hair: '#3f3834' })}
    ${tag2(160, 26, '2まんにんの ボランティア', '（1946〜1990）', null, null, 12.5)}${tag(272, 76, 'きねんの いた', 189, 123)}${tag(160, 224, '1990ねん けんきゅうじょを とじる')}`);

  add('ch-andrewes', '320 236', 'アンドルーズは1948ねん、ひえるだけでかぜをひくことはないとかんがえてよさそうだ、ただしなぜかはわからない、とはなした', `
    ${room(236, 168, '#e6dcc6', '#b99b76')}
    <rect x="112" y="16" width="196" height="118" rx="4" fill="#a97a52"/><rect x="119" y="23" width="182" height="104" fill="#46695c"/><path d="M119 23h182v8h-182z" fill="#3b5a4f"/><rect x="150" y="131" width="120" height="6" rx="2" fill="#8a5f3f"/><path d="M160 130h16M186 130h10" stroke="#fffdf8" stroke-width="3" stroke-linecap="round"/>
    <g class="lb">${T(210, 54, 'ひえる だけでは', 15, '#fffdf8')}${T(210, 76, 'かぜを ひかない', 15, '#fffdf8')}${T(210, 110, 'なぜかは わからない', 14, '#f2d98a')}</g>
    <path d="M132 86H288" stroke="#8fb0a4" stroke-width="1.500" stroke-dasharray="4 4"/>
    ${person(58, 206, 3, { hair: '#9a948a', top: '#5a5f70', bottom: '#46495a', mouth: 'M-1.800 -27.400Q0 -24.600 1.800 -27.400Z', arm: `<path d="M-6 -21.500L-8.600 -14M6 -21.500L14 -27" stroke="#5a5f70" stroke-width="3.800" stroke-linecap="round"/><circle cx="15.600" cy="-28.200" r="1.900" fill="#f3cfae"/>` })}${on(58, 206, 3, `<path d="M-3 -24L0 -16L3 -24Z" fill="${WHITE}"/><path d="M-.9 -23.500H.9L1.300 -18L0 -16L-1.300 -18Z" fill="#a94c3a"/>`)}
    <path d="M22 158H94L88 206H28Z" fill="#8a5f3f"/><path d="M76 158H94L88 206H76Z" fill="#6f4a30"/><path d="M16 152H100V160H16Z" fill="#a97a52"/><path d="M36 153L42 146H76L80 153Z" fill="${WHITE}"/>
    <path d="M100 190H320V236H100Z" fill="#a08360"/>${crowd([[136, 178], [208, 178], [280, 178]], '#6f8a9c', 13).replace(/<path[^>]*stroke="#3a3833"[^>]*>/, '')}${[136, 208, 280].map(x => `<circle cx="${x}" cy="178" r="13" fill="${HAIR.b[0]}"/><path d="M${x - 8} 171q3 -5 8 -5" stroke="${HAIR.b[1]}" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}
    <rect y="204" width="320" height="32" fill="#8a6449"/>${tag(160, 220, '1948ねん アンドルーズ', null, null, 13)}`);

  // 水着の人（むかしの しましまの 水着）
  const swim = (x, c, m, wet) => person(x, 146, 2, { skin: '#f3cfae', top: c, bottom: c, hair: '#5a4334', mouth: m, arm: wet ? `<path d="M-6 -21L-8.600 -13.500M6 -21L8.600 -13.500" stroke="#f3cfae" stroke-width="3.400" stroke-linecap="round"/>` : '' }) + (wet ? on(x, 146, 2, `<path d="M-5 -8.500L-4.700 -2.500H-.8L-.3 -8.500ZM.3 -8.500L.8 -2.500H4.700L5 -8.500Z" fill="#f3cfae"/><path d="M-5.300 -1.200h4M1.300 -1.200h4" stroke="#e6b58e" stroke-width="2.600" stroke-linecap="round"/><path d="M-7 -19.500Q0 -18 7 -19.500M-7 -16Q0 -14.500 7 -16" stroke="#fffdf8" stroke-width="1.400" fill="none"/>${drop(-7, -5, 1.4)}${drop(7.500, -7, 1.4)}${drop(0, -4, 1.3)}${drop(-9, -36, 1.4)}`) : '');
  add('ch-bathing', '320 224', '1968ねんのじっけん。ひやすだけのひとはかぜをひかず、ウイルスをいれた2くみはおなじくらいかぜをひいた', `
    ${[['#c3dbe8', '#a9c4d3'], ['#f3e6d6', '#d8bd97'], ['#c3dbe8', '#a9c4d3']].map(([a, b], i) => `<rect x="${i * 107}" width="107" height="224" fill="${a}"/><rect x="${i * 107}" y="128" width="107" height="96" fill="${b}"/>`).join('')}
    <path d="M107 0V224M213.500 0V224" stroke="#fffdf8" stroke-width="5"/>
    ${[53, 267].map(x => `<ellipse cx="${x}" cy="148" rx="30" ry="6" fill="#7fb0ca"/>`).join('')}${shadow(160, 147, 22)}
    ${swim(53, '#4f7b9e', 'M-1.800 -27.600Q0 -26 1.800 -27.600', 1)}${shiver(24, 74, .8)}${shiver(82, 74, -.8)}
    ${swim(160, '#e5b844', SICK, 0)}${on(160, 146, 2, nose)}${swim(267, '#4f7b9e', SICK, 1)}${on(267, 146, 2, nose)}${shiver(238, 74, .8)}${shiver(296, 74, -.8)}
    <path d="M20 22v22M10.500 27.500l19 11M29.500 27.500l-19 11M234 22v22M224.500 27.500l19 11M243.500 27.500l-19 11" stroke="#fffdf8" stroke-width="3" stroke-linecap="round"/>
    ${virus(130, 34, 8)}${virus(190, 48, 6)}${virus(296, 32, 8)}
    ${tag(53, 172, 'ひやす')}${tag(160, 172, 'ウイルス')}${tag(267, 172, 'りょうほう')}
    ${T(53, 208, 'ひかない', 15, '#2f5f82', 'middle', 700)}${T(160, 208, 'かぜ ひいた', 15, '#8f3a2a', 'middle', 700)}${T(267, 208, 'かぜ ひいた', 15, '#8f3a2a', 'middle', 700)}`);

  const lens = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r + 5}" fill="#5d6c75"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ece8f6"/>`;
  const cap = `<path d="M-6.500 -36.500Q-7.500 -42.500 0 -42.500T6.500 -36.500Q0 -38.500 -6.500 -36.500Z" fill="${WHITE}"/><path d="M-4 -24L0 -20L4 -24M-4.500 -20H4.500L5.500 -9H-5.500Z" fill="${WHITE}"/>`;
  add('ch-price', '320 236', '1953ねん、プライスはインフルエンザのけんきゅうちゅう、かんごしたちからあたらしいウイルスをぐうぜんみつけ、JHウイルスとなづけた', `
    <rect width="148" height="236" fill="#dce9e6"/><rect x="148" width="172" height="236" fill="#efe3cc"/>${win(16, 20, 40, 40)}${win(84, 20, 40, 40)}
    <rect y="160" width="148" height="76" fill="#b9c9c0"/><rect y="156" width="148" height="5" fill="${WHITE}"/>
    ${[46, 104].map((x, i) => shadow(x, 188, 24) + person(x, 186, 2.3, { top: '#8fb3cc', bottom: '#8fb3cc', hair: i ? '#5a4334' : '#7c5238', long: !i, mouth: SICK }) + on(x, 186, 2.3, cap + nose)).join('')}
    <path d="M160 82h50" stroke="#a98a63" stroke-width="5"/><path d="M166 80V64h9v16M180 80V60h11v20" fill="#8fc0dc"/><path d="M196 80V68h10v12" fill="#c97f3e"/>
    ${person(190, 206, 2.4, { legs: false, hair: '#3f3834', top: WHITE, arm: `<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L13 -19" stroke="#e6eaea" stroke-width="3.600" stroke-linecap="round"/><circle cx="14.500" cy="-19" r="1.900" fill="#f3cfae"/>` })}${on(190, 206, 2.4, coat)}
    <path d="M220 140h12v34q0 6 -6 6t-6 -6z" fill="#e8f3f5"/><path d="M220 156h12v18q0 6 -6 6t-6 -6z" fill="#e0b9c4"/><path d="M218 140h16" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="224" cy="161" r="4.500" fill="#f3cfae"/>
    <rect x="148" y="186" width="172" height="50" fill="#a97a52"/><rect x="148" y="182" width="172" height="7" fill="#c9a27c"/>
    <path d="M230 160L248 134L286 146Z" fill="#fff" opacity=".6"/>${lens(274, 114, 34)}${virus(274, 114, 17)}
    ${arrow(162, 116, 90, 22, '#e09d62', 9)}
    ${tag(75, 212, 'かんごしたち', null, null, 13)}${tag(248, 24, '1953ねん プライス', null, null, 11.5)}${tag(266, 54, 'JHウイルス', 274, 106, 12.5)}`);

  const sailor = `<path d="M-7.500 -37.500Q-8 -42.500 0 -42.500T7.500 -37.500Z" fill="${WHITE}"/><path d="M-8 -38.500Q0 -36 8 -38.500L7.800 -35.800Q0 -33.400 -7.800 -35.800Z" fill="#e6eaea"/><path d="M-6 -24H6L4.500 -20.500L0 -15.500L-4.500 -20.500Z" fill="#3f5f80"/><path d="M-2.400 -24L0 -20.500L2.400 -24Z" fill="#f3cfae"/><path d="M-4.300 -21L0 -16.500L4.300 -21" stroke="${WHITE}" stroke-width=".9" fill="none"/><path d="M0 -17l-2 5h4z" fill="#c9634e"/>`;
  add('ch-pelon', '320 224', '1957ねん、ペロンたちも、かるいびょうきのかいぐんのしんぺいからびょうげんたいをみつけた', `
    ${bg(224, '#cfe0e8')}${cloud(40, 30, .8)}${cloud(196, 26, .6)}<rect y="96" width="320" height="50" fill="#6a98bd"/><path d="M0 108h40M60 118h50M190 112h40M250 124h50" stroke="#8fb9d3" stroke-width="3" stroke-linecap="round"/>
    <path d="M20 88H196L180 112H36Z" fill="#7d8d93"/><path d="M36 112H180L184 106H32Z" fill="#a94c3a"/><path d="M66 88V70H142V88ZM84 70V54H122V70Z" fill="#a3aeb0"/><path d="M98 54V34M88 42h20" stroke="#7d8d93" stroke-width="3"/><path d="M126 70V52h12v18z" fill="#5d6c75"/>
    <rect y="140" width="320" height="84" fill="#c4b594"/><rect y="138" width="320" height="6" fill="#a99a78"/>
    ${[38, 90, 142].map((x, i) => shadow(x, 187, 20) + person(x, 186, 2, { top: '#f0f1ec', bottom: '#f0f1ec', hair: ['#5a4334', '#3f3834', '#7c5238'][i], mouth: SICK }) + on(x, 186, 2, sailor + nose)).join('')}
    ${arrow(200, 134, 90, 24, '#e09d62', 9)}${lens(254, 126, 40)}${virus(248, 120, 15)}${virus(274, 146, 8)}${virus(270, 98, 6)}<path d="M282 160L304 186" stroke="#8a5f3f" stroke-width="11" stroke-linecap="round"/>
    ${tag(90, 206, 'かいぐんの しんぺい', null, null, 13)}${tag(248, 206, '1957ねん ペロン', null, null, 12.5)}`);

  add('ch-rhino', '320 240', '1963ねん、ティレルとチャノックが「ライノウイルス」とまとめた。ライノはギリシャごではな。33どくらいでよくそだつ', `
    ${room(240, 176, '#e4e0ee', '#c4ab88')}
    <rect x="74" y="14" width="150" height="128" rx="4" fill="#a97a52"/><rect x="80" y="20" width="138" height="116" fill="#fbf3de"/>
    <path d="M126 34C122 56 104 76 100 92C96 108 108 114 118 110C124 118 140 118 146 110C156 114 168 108 164 92C160 76 144 56 140 34Z" fill="${SK[0]}"/><path d="M140 34C144 56 160 76 164 92C168 108 156 114 146 110C142 116 136 117 131 116C152 100 146 70 134 34Z" fill="${SK[1]}"/><path d="M110 104q7 -7 12 2M154 104q-7 -7 -12 2" stroke="#b9805a" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${virus(190, 52, 11)}${virus(194, 92, 8)}<path d="M178 60Q168 74 164 84" stroke="#8f83bf" stroke-width="3" stroke-dasharray=".1 6" stroke-linecap="round" fill="none"/>
    ${person(40, 216, 2.5, { hair: '#6a5f58', top: '#6f8a7c', bottom: '#5a5f70', arm: `<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L12 -27" stroke="#6f8a7c" stroke-width="3.600" stroke-linecap="round"/><circle cx="13.300" cy="-28.500" r="1.900" fill="#f3cfae"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>` })}
    ${person(214, 216, 2.4, { hair: '#3f3834', top: '#8a6449', bottom: '#46495a' })}
    <rect x="244" y="186" width="76" height="54" fill="#8a5f3f"/><rect x="240" y="180" width="80" height="7" fill="#a97a52"/>
    ${thermo(296, 60, 162, 118, 18, '#6a98bd')}
    <path d="M250 150h24v26q0 4 -4 4h-16q-4 0 -4 -4z" fill="#eef6f7"/><path d="M250 158h24v18q0 4 -4 4h-16q-4 0 -4 -4z" fill="#e6bcc4"/><path d="M248 150h28" stroke="#fff" stroke-width="4" stroke-linecap="round"/>${germs([[256, 165], [266, 163], [261, 172], [269, 173]], 4.5)}
    ${tag(130, 154, 'ライノ ＝ はな', null, null, 14)}${tag(132, 222, '1963ねん', null, null, 13)}${tag(270, 32, '33どくらい', 296, 118, 12.5)}`);
})();
