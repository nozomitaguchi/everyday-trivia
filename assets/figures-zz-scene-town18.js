// 場面の図 まちのなか その18（エレベーターの けんさと ほしゅ・はやさと みみ）
(() => {
  const { INK, WHITE, T, tag, bg, shadow, cloud, tree, plant, person, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const kid = (x, y, s, o = {}) => {
    const { rot = 0, head = 0, flip = 1, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', skin = '#f3cfae', long = false, armN = [[0, -13], [3, -7], [6, -2]], armF, legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], toe = 0, happy = false } = o;
    const leg = (l, c) => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${e.join(' ')}) rotate(${toe})" d="M-.5 1.500H3.500" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const arm = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${top}" stroke-width="4.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${skin}"/>`; };
    return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s}) rotate(${rot})">${armF ? arm(armF) : ''}${leg(legF, bottom)}${leg(legN, bottom)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${top}"/><path d="M-5 2L-5 -13Q-4 -18 0 -18Q-2 -10 -1.500 2Z" fill="${INK}" opacity=".1"/><g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${skin}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${skin}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${skin}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/></g>${arm(armN)}</g>`;
  };
  const n1 = v => +v.toFixed(1);
  const going = (x1, y1, x2, y2, c = '#e09d62', w = 5, dash = '') => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, L = Math.hypot(x2 - x1, y2 - y1); return `<g transform="translate(${n1(x2)} ${n1(y2)}) rotate(${n1(a)})"><path d="M${n1(-L)} 0H${n1(-w * 1.6)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/><path d="M0 0L${n1(-w * 2)} ${n1(-w * 1.3)}V${n1(w * 1.3)}Z" fill="${c}"/></g>`; };
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  const cage = (x, y, w, h, p = '') => `<path d="M${x + w / 2 - 9} ${y}l5 -8h8l5 8z" fill="#3a4348"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#c47f45"/><rect x="${x}" y="${y}" width="${w - 4}" height="${h - 4}" rx="4" fill="#d9995f"/><rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 11}" fill="#fbeecb"/><path d="M${x + 5} ${y + h - 9}h${w - 10}v3h-${w - 10}z" fill="#b0835a"/>${p}`;
  const hall = (h, y, wall, dark, floor) => `${bg(h, wall)}<rect y="${y - 9}" width="320" height="9" fill="${dark}"/><rect y="${y}" width="320" height="${h - y}" fill="${floor}"/>`;
  const STEEL = ['#bcc7cc', '#d3dbde', '#93a1a8'];
  const ent = (x, y, w, h, g, inn = '', o = {}) => {
    const { d = STEEL, shoe = '', mid = 0 } = o, l = x - w / 2, r = x + w / 2, p = (w - g) / 2;
    const leaf = (a, b, c, s) => `<rect x="${n1(a)}" y="${y - h}" width="${n1(b)}" height="${h}" fill="${c[0]}"/><rect x="${n1(a)}" y="${y - h}" width="${n1(b * 0.35)}" height="${h}" fill="${c[1]}"/><rect x="${n1(s > 0 ? a + b - 2.4 : a)}" y="${y - h}" width="2.400" height="${h}" fill="${c[2]}"/>`;
    const D = ['#d9995f', '#e7b482', '#b0713f'];
    return `<rect x="${l - 9}" y="${y - h - 9}" width="${w + 18}" height="${h + 9}" fill="#74848c"/><path d="M${l - 9} ${y}V${y - h - 9}H${r + 9}L${r + 4} ${y - h - 4}H${l - 4}V${y}Z" fill="#9aa8af"/><rect x="${l}" y="${y - h}" width="${w}" height="${h}" fill="#efd9a8"/><path d="M${l + 9} ${y - h + 8}H${r - 9}V${y - 13}H${l + 9}Z" fill="#fbeecb"/><path d="M${l} ${y}L${l + 9} ${y - 13}H${r - 9}L${r} ${y}Z" fill="#b0835a"/><path d="M${l + 9} ${y - h * 0.42}H${r - 9}" stroke="#c4a677" stroke-width="2.600"/>${inn}${mid ? leaf(l, p + mid, D, 1) + leaf(r - p - mid, p + mid, D, -1) : ''}${p > 0 ? leaf(l, p, d, 1) + leaf(r - p, p, d, -1) : ''}${shoe && `<path d="M${n1(l + p)} ${y - h}h4.500v${h}h-4.500zM${n1(r - p - 4.5)} ${y - h}h4.500v${h}h-4.500z" fill="${shoe}"/>`}<rect x="${l - 9}" y="${y}" width="${w + 18}" height="6" fill="#8d9ca4"/><path d="M${l} ${y + 3}H${r}" stroke="#48555c" stroke-width="1.600"/>`;
  };
  const at = (x, y, s, p) => `<g transform="translate(${x} ${y})${s === 1 ? '' : ` scale(${s})`}">${p}</g>`;
  const panel = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-15" y="-40" width="30" height="80" rx="4" fill="#8d9ca4"/><rect x="-15" y="-40" width="27" height="80" rx="4" fill="#c3cdd1"/><rect x="-10" y="-35" width="17" height="11" rx="2" fill="#36424a"/><path d="M-6 -14h0M4 -14h0M-6 -2h0M4 -2h0M-6 10h0M4 10h0" stroke="${WHITE}" stroke-width="8" stroke-linecap="round"/><circle cx="-1" cy="27" r="7.500" fill="#e5b844"/><path d="M-5 29.500q1.500 -1 1.500 -4a2.500 2.500 0 0 1 5 0q0 3 1.500 4z" fill="${INK}"/></g>`;
  const say = (x, y, w, h, tx, ty, l, z = 13) => `<path d="${tx < x - w / 2 ? `M${x - w / 2 + 6} ${y - 7}L${tx} ${ty}L${x - w / 2 + 6} ${y + 7}Z` : `M${x - 7} ${y + h / 2 - 2}L${tx} ${ty}L${x + 7} ${y + h / 2 - 2}Z`}" fill="${WHITE}"/><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="12" fill="${WHITE}"/>${l.map((s, i) => T(x, n1(y + z * 0.36 + (i - (l.length - 1) / 2) * (z + 4)), s, z, '', 'middle', 700)).join('')}`;
  const steel = (x, y, w, h) => `<rect x="${x + 3}" y="${y + 4}" width="${w}" height="${h}" rx="8" fill="${INK}" opacity=".18"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#8d9ca4"/><rect x="${x}" y="${y}" width="${w - 3}" height="${h - 3}" rx="8" fill="#c3cdd1"/><path d="M${x + 5} ${y + h - 14}V${y + 12}q0 -7 7 -7h${w - 30}" stroke="#e2e9eb" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const cap = (x, y, r, on = 0) => `<circle cx="${x + r * 0.06}" cy="${y + r * 0.12}" r="${n1(r * 1.14)}" fill="#74848c"/><circle cx="${x}" cy="${y}" r="${r}" fill="${on ? '#d9a835' : '#dfe3de'}"/><circle cx="${n1(x - r * 0.04)}" cy="${n1(y - r * 0.06)}" r="${n1(r * 0.86)}" fill="${on ? '#f7d774' : WHITE}"/>`;
  const key = (x, y, r, n, on) => cap(x, y, r, on) + T(x, n1(y + r * 0.4), n, n1(Math.max(11.5, r * 1.15)), '', 'middle', 700);
  const car = (h, y, wall = '#f0dfba', floor = '#a87c55', side = '#dfc793', rail = '#d6bd8a') => `${bg(h, wall)}<path d="M0 0H320V10H0Z" fill="#fff6dc"/><path d="M0 0H18V${y}L0 ${y + 20}Z" fill="${side}"/><path d="M18 ${y - 44}H320" stroke="${rail}" stroke-width="4"/><path d="M0 ${h}V${y + 20}L18 ${y}H320V${h}Z" fill="${floor}"/><path d="M18 ${y - 5}H320V${y}H18Z" fill="${side}"/>`;
  const seal = (x, y, s = 1, c = '#f2cf6b', d = '#c4972c') => at(x, y, s, `<rect x="-44" y="-26" width="92" height="57" rx="6" fill="${INK}" opacity=".16"/><rect x="-46" y="-29" width="92" height="58" rx="6" fill="${d}"/><rect x="-43.500" y="-26.500" width="87" height="53" rx="4" fill="${c}"/>${T(0, -3, 'ていきけんさ', 12.5, '', 'middle', 700)}${T(0, 15, 'ほうこくずみ', 12.5, '', 'middle', 700)}`);
  const armP = (l, r, c, skin = '#f3cfae') => [[l, -1], [r, 1]].map(([p]) => `<path d="${pl(p)}" stroke="${c}" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${p[p.length - 1][0]}" cy="${p[p.length - 1][1]}" r="2" fill="${skin}"/>`).join('');
  const DL = [[-6, -21.5], [-8.6, -13.5]], DR = [[6, -21.5], [8.6, -13.5]];
  const insp = (x, y, s, l = DL, r = DR, more = '') => `${shadow(x, y, 11 * s, 1.8 * s)}${person(x, y, s, { top: '#5f9f7f', bottom: '#5a5f70', arm: armP(l, r, '#5f9f7f') })}${at(x, y, s, `<path d="M-9.500 -33.500Q-9.500 -43 0 -43T9.500 -33.500Z" fill="#edc04a"/><path d="M-11 -33.500H11" stroke="#c4972c" stroke-width="2.200" stroke-linecap="round"/><path d="M-3 -42V-36" stroke="#f8e3a0" stroke-width="2"/>${more}`)}`;
  const yaku = (x, y, s = 1, name = 'やくしょ', roof = '#8a7a69', wall = '#e6d6b8', dk = '#cdb98f') => at(x, y, s, `<path d="M-39 -70h78v70h-78z" fill="${wall}"/><path d="M31 -70h8v70h-8z" fill="${dk}"/><path d="M-45 -76L0 -98L45 -76V-69H-45Z" fill="${roof}"/><path d="M-45 -76L0 -98V-69H-45Z" fill="${WHITE}" opacity=".12"/><path d="M-31 -60h12v14h-12zM19 -60h9v14h-9zM-31 -30h12v16h-12zM19 -30h9v16h-9z" fill="#7fa0b4"/><path d="M-11 -31h22v31h-22z" fill="#6b4c38"/><path d="M0 -31V0" stroke="${wall}" stroke-width="1.500"/>${name ? T(-2, -37, name, 11.5, '', 'middle', 700) : ''}`);
  const split = h => `<rect x="158.500" width="3" height="${h}" fill="${WHITE}"/>`;
  const ring = (x, y, rx, ry = rx) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="#c0402c" stroke-width="2.800" stroke-dasharray="7 5"/>`;
  const RED = '#b8503c', BLU = '#3f78a6';
  // あぶらさし。そそぎぐちの さきが (x, y)
  const oil = (x, y, s = 1, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><path d="M0 0L-15 9" stroke="#c4972c" stroke-width="2.600" stroke-linecap="round"/><path d="M-30 9L-15 6L-13 24H-31Z" fill="#edc04a"/><path d="M-18 6.600L-15 6L-13 24H-18Z" fill="#c4972c"/><path d="M-30 11Q-38 12 -36 18T-31 21" stroke="#c4972c" stroke-width="2.600" fill="none"/></g>`;
  const dim = (x1, y1, x2, y2, c) => `<path d="M${x1} ${y1}L${x2} ${y2}M${x1 - 6} ${y1}h12M${x2 - 6} ${y2}h12" stroke="${c}" stroke-width="2.600" stroke-linecap="round"/>`;
  const lens = (x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 14V28" stroke="#6b4c38" stroke-width="5.500" stroke-linecap="round"/><circle r="14" fill="#dff0f4" opacity=".45"/><circle r="14" fill="none" stroke="#6b4c38" stroke-width="4"/><path d="M-8 -2q2 -6 8 -7" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  // つなを かける くるま
  const sheave = (x, y, r) => `<circle cx="${n1(x + r * 0.05)}" cy="${n1(y + r * 0.07)}" r="${r}" fill="#2f3336"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.92)}" fill="#8d9ca4"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.82)}" fill="#c3cdd1"/><path d="${[0, 60, 120].map(a => { const c = Math.cos(a * Math.PI / 180) * r * 0.72, s = Math.sin(a * Math.PI / 180) * r * 0.72; return `M${n1(x - c)} ${n1(y - s)}L${n1(x + c)} ${n1(y + s)}`; }).join('')}" stroke="#8d9ca4" stroke-width="${n1(r * 0.17)}"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.34)}" fill="#a84c39"/><circle cx="${n1(x - r * 0.04)}" cy="${n1(y - r * 0.05)}" r="${n1(r * 0.27)}" fill="#c9634e"/>`;
  // よこむきの けんさいんの ヘルメット（kid と おなじ x, y, s, head）
  const helmet = (x, y, s, head = 0, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s}) translate(1 -25) rotate(${head})"><path d="M-9.600 -2.500Q-9.500 -12 0 -12T9.500 -2.500Z" fill="#edc04a"/><path d="M-10 -2.500H12.500" stroke="#c4972c" stroke-width="2.200" stroke-linecap="round"/><path d="M-2 -11.500V-6" stroke="#f8e3a0" stroke-width="2"/></g>`;
  const worker = (x, y, s, o = {}) => shadow(x, y + 20.5 * s, 11 * s, 1.8 * s) + kid(x, y, s, { top: '#5f9f7f', bottom: '#5a5f70', ...o }) + helmet(x, y, s, o.head || 0, o.flip || 1);
  // たかい ビル
  const tower = (x, y, w, h, c = ['#9db7c6', '#b9ced8', '#7f9cae'], g = 12) => { let d = ''; for (let i = y - h + g; i < y - 6; i += g) d += `M${x - w / 2 + 4} ${i}H${x + w / 2 - 4}`; return `<path d="M${x - w / 2} ${y - h}h${w}v${h}h${-w}z" fill="${c[0]}"/><path d="M${x - w / 2} ${y - h}h${n1(w * 0.3)}v${h}h${n1(-w * 0.3)}z" fill="${c[1]}"/><path d="M${n1(x + w * 0.32)} ${y - h}h${n1(w * 0.18)}v${h}h${n1(-w * 0.18)}z" fill="${c[2]}"/><path d="${d}" stroke="${WHITE}" stroke-width="2" opacity=".45"/>`; };
  const shaft = (x, y, w, h) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="#566570"/><path d="M${x + 5} ${y}h${w - 10}v${h}h${10 - w}z" fill="#6f7e88"/><path d="M${x + 7} ${y}h4v${h}h-4zM${x + w - 11} ${y}h4v${h}h-4z" fill="#98a5ac"/>`;

  // ---------- けんさ・ほしゅ・てんけん ----------
  add('insp-table', '320 258', 'ていきけんさはしかくのあるひとがまいとし。ほしゅはそうじやあぶらさし。てんけんはおかしなところをしらべる', `
    <path d="M0 0H320V86H0Z" fill="#f0dca6"/><path d="M0 86H320V172H0Z" fill="#cfe0ea"/><path d="M0 172H320V258H0Z" fill="#d5e4cf"/><path d="M0 72H320V86H0Z" fill="#c9a968"/><path d="M0 158H320V172H0Z" fill="#8facbd"/><path d="M0 244H320V258H0Z" fill="#8fb08f"/>
    ${yaku(97, 74, 0.56, '')}${insp(27, 80, 1.35, undefined, [[6, -21.5], [12, -17], [14, -20]], '<path d="M9 -29H20V-15H9Z" fill="#8a6449"/><path d="M10.500 -27H18.500V-16.500H10.500Z" fill="#fffdf8"/><path d="M12 -24.500h5M12 -21.500h5" stroke="#8d9ca4" stroke-width="1"/>')}${going(54, 62, 72, 62, '#d9753f', 5)}
    ${sheave(96, 126, 25)}${worker(28, 138, 1.2, { armN: [[0, -13], [6, -11], [11, -13]] })}${oil(74, 112, 0.85)}
    <path d="M88 172V244M97 172V244M106 172V244" stroke="#566570" stroke-width="4"/><path d="M88 172V244M97 172V244M106 172V244" stroke="#93a1a8" stroke-width="2" stroke-dasharray="4 3"/><path d="M87 214l-5 -4M88 219l-6 0M97 212l5 -4M97 220l5 2" stroke="#6b5a4c" stroke-width="1.800" stroke-linecap="round"/>${worker(28, 224, 1.2, { armN: [[0, -13], [8, -12], [18, -7]] })}${lens(84, 218, 0.9, 102)}
    ${B(222, 26, 'ていき けんさ', '#8a5a1c', 17)}${T(222, 47, 'しかくの ある ひとが まいとし', 13)}${T(222, 65, 'やくしょに ほうこく', 13)}
    ${B(222, 118, 'ほしゅ', BLU, 17)}${T(222, 142, 'そうじ・あぶらさし・こうかん', 13)}
    ${B(222, 204, 'てんけん', '#24705a', 17)}${T(222, 228, 'きずや すりへりを しらべる', 13)}`);

  add('insp-maintenance', '320 254', 'ほしゅのかいしゃが、つかうかいすうにあわせてていきてきに、あぶらをさしたりぶひんをかえたりする', `
    ${bg(254, '#dcd5c4')}<path d="M0 0H320V12H0Z" fill="#b9ae97"/><path d="M0 184H320V194H0Z" fill="#b9ae97"/><path d="M0 194H320V254H0Z" fill="#5d6c75"/>
    <path d="M164 152h100l14 44H150z" fill="#48555c"/><path d="M164 152h100l3 9H161z" fill="#74848c"/>${sheave(212, 104, 52)}<path d="M160.500 104V200M166 104V200M171 104V200M253 104V200M258 104V200M263.500 104V200" stroke="#2f3336" stroke-width="2"/>
    <path d="M150 196h124v6H150z" fill="#8d9ca4"/>
    ${worker(66, 160, 2.3, { head: -6, armN: [[0, -13], [9, -15], [19, -21]] })}${oil(163, 82, 1.5)}<path d="M168 86v0M171 94v0" stroke="#e5b844" stroke-width="4.500" stroke-linecap="round"/>
    <path d="M286 172h30v28h-30z" fill="#c9634e"/><path d="M286 172h30v7h-30z" fill="#a84c39"/><path d="M294 172v-6h14v6" stroke="#a84c39" stroke-width="3" fill="none"/>${sheave(292, 156, 11)}
    ${tag(92, 34, 'あぶらさし', 163, 82, 13)}${tag(270, 26, 'ちょうせい', 224, 92, 13)}${tag(248, 214, 'ぶひんの とりかえ', 293, 162, 13)}
    ${B(160, 245, 'つかう かいすうに あわせて', WHITE, 14.5)}`);

  // ---------- かず ----------
  {
    const W = 288 / (899111 / 24190), door = (x, y, c, d) => `<path d="M${n1(x)} ${y}h${n1(W)}v42h${n1(-W)}z" fill="${d}"/><path d="M${n1(x + 1)} ${y + 5}h${n1(W - 2)}v37h${n1(2 - W)}z" fill="${c}"/>`;
    add('insp-numbers', '320 240', 'ほしゅをうけているしょうこうきはやく90まんだい。2024ねんどにあたらしくついたのは24190だい', `
      ${bg(240, '#cfe5ec')}${cloud(52, 30, 0.8)}<path d="M0 118V70h22V52h30v26h24V44h28v30h30V56h22v24h32V40h26v34h30V58h30v20h24V50h22v68z" fill="#a9c3cf" opacity=".5"/>
      <path d="M10 78H310V132H10Z" fill="#e6d6b8"/><path d="M6 74H314V81H6Z" fill="#8a7a69"/>${Array.from({ length: 37 }, (_, i) => door(16 + i * W, 88, '#6a98bd', '#3f6b92')).join('')}<path d="M302.900 88h1.200v42h-1.200z" fill="#3f6b92"/>
      <path d="M0 130H320V240H0Z" fill="#b7ad95"/><path d="M0 130H320V136H0Z" fill="#d6cdb6"/><path d="M0 206H320V240H0Z" fill="#6f6a5c"/>
      <path d="M12 158h16v48H12z" fill="#e6d6b8"/><path d="M9 154h22v6H9z" fill="#8a7a69"/>${door(16, 164, '#f09a4c', '#a8572f')}
      <path d="M36 170l8 -3M36 180h9" stroke="#d9753f" stroke-width="2.600" stroke-linecap="round"/>
      ${B(170, 26, 'ほしゅを うけて いる', '', 14)}${B(170, 56, 'やく 90まんだい', BLU, 23)}
      ${B(164, 172, '1ねんで あたらしく', '', 14)}${B(164, 196, '24190だい', '#9c4a22', 21)}
      ${T(160, 231, 'エレベーターや エスカレーターなど（2025ねん3がつ）', 11.5, WHITE)}`);
  }

  // ---------- ことば ----------
  add('insp-word', '320 250', 'えいごのエレベーターは、もちあげるものといういみ。イギリスではリフトとよぶ', `
    ${bg(250, '#f0dfc4')}<path d="M0 112H320V206H0Z" fill="#cfdde0"/><path d="M0 206H320V250H0Z" fill="#64808a"/><path d="M0 199H320V207H0Z" fill="#a9bfc2"/><path d="M0 108H320V114H0Z" fill="#c9a97a"/>
    ${shadow(36, 106, 18, 3)}${person(36, 106, 1.35, { top: '#c9634e', arm: armP([[-6, -21.5], [-13, -30], [-9, -44]], [[6, -21.5], [13, -30], [9, -44]], '#c9634e') })}<path d="M14 24h44v22H14z" fill="#b0835a"/><path d="M14 24h44v6H14z" fill="#cda97c"/><path d="M32 24h8v22h-8z" fill="#e6c79a"/>${going(72, 92, 72, 54, '#d9753f', 5)}
    ${B(129, 56, 'エレベート', '', 17)}${T(129, 78, '（もちあげる）', 13)}${B(192, 57, '＋', RED, 19)}${B(256, 56, 'ター', '', 17)}${T(256, 78, '（〜する もの）', 13)}
    ${ent(82, 206, 66, 66, 34, person(82, 201, 1, { top: '#6a98bd' }))}<rect x="22" y="116" width="120" height="20" rx="4" fill="#36545f"/>${B(82, 131, 'エレベーター', WHITE, 14)}
    ${ent(238, 206, 66, 66, 34, person(238, 201, 1, { top: '#5f9f7f', long: true, hair: '#a5673f' }))}<rect x="198" y="116" width="80" height="20" rx="4" fill="#7a3433"/>${B(238, 131, 'リフト', WHITE, 14)}
    <circle cx="160" cy="166" r="12" fill="${WHITE}"/>${B(160, 172, '＝', RED, 16)}
    ${B(82, 233, 'もちあげる もの', WHITE, 14)}${B(238, 233, 'イギリスでは リフト', WHITE, 14)}`);

  add('insp-word-ja', '320 226', 'にほんのほうりつでは「しょうこうき」。だんたいのなまえは2012ねんにのばすぼうがついた', `
    <path d="M0 0H150V226H0Z" fill="#dfe6d6"/><path d="M150 0H320V226H150Z" fill="#d9a88c"/><path d="M150 24H320M150 48H320M150 72H320M150 96H320M150 120H320M150 144H320M150 168H320" stroke="#c9967a" stroke-width="2"/><path d="M0 172H150V226H0Z" fill="#8a6a4c"/><path d="M0 172H150V179H0Z" fill="#b08a62"/><path d="M150 186H320V226H150Z" fill="#6f6a5c"/>
    ${shadow(80, 176, 62, 5)}<path d="M20 34H126V172H26Q16 172 16 162V40Q16 34 20 34Z" fill="#1f4f48"/><path d="M26 162H126V170H26Q20 170 20 166T26 162Z" fill="${WHITE}"/><path d="M20 30H126V160H26Q18 160 16 166V36Q16 30 20 30Z" fill="#2f7a6b"/><path d="M28 30H34V160H28Z" fill="#256156"/><path d="M42 42H118V148H42Z" fill="none" stroke="#edc04a" stroke-width="2"/>${B(80, 72, 'ほうりつ', '#f6e2a8', 14)}${B(80, 106, 'しょう', WHITE, 19)}${B(80, 129, 'こうき', WHITE, 19)}
    <path d="M176 32h118v36H176z" fill="#9a6e4c"/><path d="M173 29h118v36H173z" fill="#cda97c"/>${B(232, 54, 'エレベータ', '', 18)}
    <path d="M176 113h124v40H176z" fill="#7a3f2c"/><path d="M172 109h124v40H172z" fill="${WHITE}"/><text class="tx" x="234" y="136" text-anchor="middle" style="font-size:18.500px;letter-spacing:0;font-weight:700">エレベータ<tspan style="fill:#c0402c">ー</tspan></text>
    ${going(202, 72, 202, 104, '#7a3f2c', 6)}${B(258, 94, '2012ねん', '', 16)}
    <path d="M148 0h3v226h-3z" fill="${WHITE}"/>${tree(300, 190, 0.8)}
    ${B(75, 207, 'ほうりつの ことば', WHITE, 14)}${B(236, 210, 'だんたいの なまえ', WHITE, 14)}`);

  // ---------- みてみよう ----------
  add('insp-look', '320 250', 'かごのなかやのりばで、ていきけんさほうこくずみしょうをさがして、なにがかいてあるかよむ', `
    ${bg(250, '#d5e0e2')}<path d="M0 200H320V250H0Z" fill="#64808a"/><path d="M0 192H320V200H0Z" fill="#a9bfc2"/>
    <path d="M92 6H314V206H92Z" fill="#74848c"/><path d="M92 6H314L306 14H100V206H92Z" fill="#9aa8af"/><path d="M100 14H306V200H100Z" fill="#dfc793"/><path d="M118 24H288V178H118Z" fill="#f3e2b8"/><path d="M100 14H306L288 24H118Z" fill="#fff6dc"/><path d="M100 200L118 178H288L306 200Z" fill="#a87c55"/><path d="M118 136H288" stroke="#d6bd8a" stroke-width="4"/><path d="M100 14h12v186h-12z" fill="#bcc7cc"/><path d="M100 14h4v186h-4z" fill="#d3dbde"/>
    ${panel(272, 122, 0.9)}${seal(190, 70, 1.05)}${ring(190, 71, 61, 41)}
    ${shadow(54, 226, 26, 4)}${kid(54, 178, 2.35, { top: '#6a98bd', bottom: '#4f6f8c', head: -14, armN: [[0, -13], [9, -20], [17, -27]] })}
    ${shadow(166, 208, 22, 3)}${person(166, 208, 1.7, { top: '#e5b844', bottom: '#c9634e', long: true, legs: true })}<path d="M151 156Q150 137 166 137T181 156Q180 168 175 170H157Q152 168 151 156Z" fill="#5a4334"/><path d="M158 143q6 -4 14 -2" stroke="${WHITE}" stroke-width="2.600" opacity=".25" fill="none" stroke-linecap="round"/>
    ${say(48, 44, 80, 30, 58, 92, ['どこかな？'], 14)}${B(160, 239, 'なにが かいて あるか よむ', WHITE, 14.5)}`);

  {
    const lift = (x, m) => `<path d="M${x - 33} 70h66v108h-66z" fill="#74848c"/><path d="M${x - 28} 75h56v101h-56z" fill="#c3cdd1"/><path d="M${x - 28} 75h7v101h-7zM${x + 1} 75h7v101h-7z" fill="#dce3e5"/><path d="M${x} 75v101" stroke="#74848c" stroke-width="2.400"/>${m}`;
    const li = (x, y) => `<path d="M${x - 11} ${y - 6}h22M${x - 11} ${y + 1}h22M${x - 7} ${y + 8}h14" stroke="${INK}" stroke-width="2.600" stroke-linecap="round" opacity=".75"/>`;
    add('insp-look-compare', '320 232', 'マンション、えき、おみせなど、ちがうたてもののエレベーターで、しるしのかたちやいろをくらべる', `
      <path d="M0 0H107V178H0Z" fill="#ead9c6"/><path d="M107 0H213V178H107Z" fill="#cfe5ec"/><path d="M213 0H320V178H213Z" fill="#f3d9c8"/><path d="M0 174H107V232H0Z" fill="#8f7657"/><path d="M107 174H213V232H107Z" fill="#5f6f78"/><path d="M213 174H320V232H213Z" fill="#9a6048"/>
      <path d="M8 36h56v26H8z" fill="#8a7a69"/><path d="M10 38h16v10H10zM28 38h16v10H28zM46 38h16v10H46zM10 50h16v10H10zM28 50h16v10H28zM46 50h16v10H46z" fill="#c9bba4"/><path d="M14 41h8M32 41h8M50 41h8M14 53h8M32 53h8M50 53h8" stroke="#6b5f50" stroke-width="1.600"/>
      <path d="M107 34H213V60H107Z" fill="#e8f0ee"/><path d="M107 48H213V53H107Z" fill="#5f9f7f"/><path d="M112 37h16v9h-16zM132 37h16v9h-16zM152 37h16v9h-16zM172 37h16v9h-16zM192 37h16v9h-16z" fill="#7f9fb2"/><path d="M107 60H213V64H107Z" fill="#48555c"/>
      <path d="M213 34H320V48H213Z" fill="#c9634e"/><path d="M226 34h13v14h-13zM252 34h13v14h-13zM278 34h13v14h-13zM304 34h13v14h-13z" fill="${WHITE}"/><path d="M213 48h13a6.500 6.500 0 0 1 -13 0zM239 48h13a6.500 6.500 0 0 1 -13 0zM265 48h13a6.500 6.500 0 0 1 -13 0zM291 48h13a6.500 6.500 0 0 1 -13 0z" fill="#c9634e"/><path d="M226 48h13a6.500 6.500 0 0 1 -13 0zM252 48h13a6.500 6.500 0 0 1 -13 0zM278 48h13a6.500 6.500 0 0 1 -13 0zM304 48h13a6.500 6.500 0 0 1 -13 0z" fill="${WHITE}"/>
      ${lift(60, `<rect x="36" y="100" width="48" height="36" rx="4" fill="#c4972c"/><rect x="38.500" y="102.500" width="43" height="31" rx="3" fill="#f2cf6b"/>${li(60, 117)}`)}${plant(15, 180)}
      ${lift(160, `<circle cx="160" cy="118" r="23" fill="#3f78a6"/><circle cx="160" cy="118" r="20" fill="#8fbbe0"/>${li(160, 117)}`)}
      ${lift(260, `<path d="M260 92L286 103V119Q281 136 260 144Q239 136 234 119V103Z" fill="#2f8f6b"/><path d="M260 95.500L282.500 105V119Q278 133 260 140.500Q242 133 237.500 119V105Z" fill="#9fd0a8"/>${li(260, 115)}`)}<path d="M297 156h20v22h-20z" fill="#b0835a"/><path d="M301 154h0M308 151h0M314 154h0" stroke="#d0533f" stroke-width="9" stroke-linecap="round"/>
      <path d="M105.500 0h3v178h-3zM211.500 0h3v178h-3z" fill="${WHITE}"/>
      ${tag(53, 19, 'マンション', null, null, 13)}${tag(160, 19, 'えき', null, null, 13)}${tag(266, 19, 'おみせ', null, null, 13)}
      <path d="M0 186H320V232H0Z" fill="#6b5647"/>${B(160, 208, 'おなじ かな？', WHITE, 18)}${T(160, 225, '（いろや かたちは たとえ）', 12, WHITE)}`);
  }

  // ---------- ふだんの はやさ ----------
  // めもりの はしら：ゆかが m メートルの たかさに いる かご
  add('spd-everyday', '320 262', 'ふつうのじょうようエレベーターは1ぷんに45から105メートル。ちいさなかたは45、いえのなかのホームエレベーターは20', (() => {
    const G = 212, K = 1.25, col = (x, m, c, lo = 0) => `<path d="M${x} ${G}V30h30V${G}z" fill="#566570"/><path d="M${x + 4} 30h3V${G}h-3zM${x + 23} 30h3V${G}h-3z" fill="#98a5ac"/><path d="M${x + 7} ${n1(G - m * K)}h16V${G}h-16z" fill="${c}"/>${lo ? `<path d="M${x + 7} ${n1(G - m * K)}h16V${n1(G - lo * K)}h-16z" fill="${WHITE}" opacity=".45"/>` : ''}${cage(x + 3, n1(G - m * K - 26), 24, 26, person(x + 15, n1(G - m * K - 3), 0.42, { top: '#c9634e' }))}`;
    return `${bg(262, '#cfe5ec')}${cloud(40, 62, 0.8)}<path d="M0 ${G}H320V262H0Z" fill="#6f7a62"/><path d="M0 ${G}H320V${G + 5}H0Z" fill="#a3b58c"/>
    <path d="M6 166L34 142L62 166V${G}H6Z" fill="#f3e6d6"/><path d="M2 168L34 140L66 168L62 172L34 148L6 172Z" fill="#c9634e"/><path d="M14 176h12v12H14zM42 176h12v12H42z" fill="#8fbbd0"/><path d="M28 190h12v22H28z" fill="#8a6449"/>${col(68, 20, '#7dbb8c')}
    <path d="M110 118h50v94h-50z" fill="#e8d2b8"/><path d="M152 118h8v94h-8z" fill="#cbb08f"/><path d="M107 114h56v6h-56z" fill="#9b6a54"/><path d="M116 128h13v14h-13zM135 128h13v14h-13zM116 154h13v14h-13zM135 154h13v14h-13zM116 180h13v14h-13zM135 180h13v14h-13z" fill="#8fbbd0"/>${col(164, 45, '#6a98bd')}
    ${tower(242, G, 42, 172)}${col(266, 105, '#f09a4c', 45)}
    ${T(150, 19, '1ぷんに すすむ きょり（みつびし でんき）', 12.5)}
    ${tag(77, 142, '20m', null, null, 13)}${tag(187, 107, '45m', null, null, 13)}${tag(258, 40, '45〜105m', null, null, 12.5)}
    ${B(50, 234, 'いえの なか', WHITE, 13.5)}${B(152, 234, '4にんのり', WHITE, 13.5)}${B(260, 234, 'ふつうの かた', WHITE, 13.5)}${T(160, 253, 'はしらの たかさで くらべる', 12, WHITE)}`;
  })());

  add('spd-walk', '320 236', '1ぷんに45メートルは、じそく2.7キロ。ひとがあるくよりゆっくり', `
    ${bg(236, '#cfe5ec')}${cloud(56, 40, 0.9)}<path d="M0 150Q70 120 150 146V186H0Z" fill="#a3c2a2"/>${tree(30, 184, 1.2)}
    <path d="M190 12H320V186H190Z" fill="#e6d6b8"/><path d="M184 6H320V14H184Z" fill="#8a7a69"/><path d="M288 154h24v22h-24z" fill="#8fbbd0"/>
    ${shaft(200, 18, 58, 168)}<path d="M229 18V104" stroke="#2f3336" stroke-width="2"/>${cage(208, 104, 42, 58, person(229, 157, 1.1, { top: '#c9634e', long: true }))}
    <path d="M0 184H320V236H0Z" fill="#6f7470"/><path d="M0 184H320V191H0Z" fill="#d3cbb4"/>
    ${shadow(80, 200, 22, 3)}${kid(78, 162, 1.8, { top: '#5f9f7f', bottom: '#4f6f8c', armN: [[0, -13], [4, -7], [8, -3]], armF: [[0, -13], [-5, -7], [-7, -2]], legN: [[1, 0], [6, 8], [10, 16]], legF: [[-1, 0], [-3, 9], [-10, 15]] })}
    ${going(108, 160, 182, 160, '#24705a', 8)}${going(269, 146, 269, 108, '#d9753f', 8)}
    ${tag(80, 78, 'あるく ひと', null, null, 13.5)}${tag(249, 40, '1ぷんに 45m', null, null, 13.5)}${tag(249, 64, 'じそく 2.7キロ', null, null, 13)}
    ${B(160, 222, 'エレベーターの ほうが ゆっくり', WHITE, 15)}`);

  // ---------- きろく ----------
  add('spd-records', '320 270', 'はやさのきろくのうつりかわり（1968ねんはにほんいち、ほかはせかいいち）。1968ねん300、1978ねん600、1993ねん750、2004ねん1010、2016ねん1230、2019ねん1260メートル（1ぷんに）', (() => {
    const G = 204, K = 0.122, C = { 1993: ['#6a98bd', '#8fb4d1', '#4f7fa8'], 2019: ['#e8934a', '#f3b57e', '#c4702c'] };
    return `${bg(270, '#dfeaee')}<path d="M0 204V150h20v-14h26v22h30v-30h24v40h30v-24h30v20h34v-36h22v30h34v-18h30v24h40v36z" fill="#c4d6dd"/><path d="M0 ${G}H320V270H0Z" fill="#4d5a60"/><path d="M0 ${G}H320V${G + 4}H0Z" fill="#8d9ca4"/>
    ${[[1968, 300], [1978, 600], [1993, 750], [2004, 1010], [2016, 1230], [2019, 1260]].map(([y, m], i) => { const x = 34 + i * 50.4, h = n1(m * K), c = C[y] || ['#a3aeb3', '#bfc8cc', '#84929a']; return `${tower(n1(x), G, 34, h, c, 10)}<path d="M${n1(x - 6)} ${n1(G - h)}h12V${G}h-12z" fill="#566570"/><path d="M${n1(x)} ${n1(G - h)}V${G}" stroke="#c3cdd1" stroke-width="1"/><path d="M${n1(x - 6)} ${n1(G - h)}h12v15h-12z" fill="#d9995f"/><path d="M${n1(x - 4)} ${n1(G - h + 2.5)}h8v10h-8z" fill="#fff3cf"/>${B(n1(x), n1(G - h - 7), m + 'm', '', 13)}${B(n1(x), 222, y, WHITE, 13.5)}`; }).join('')}
    ${tag(84, 24, '1ぷんに すすむ きょり', null, null, 12.5)}
    ${T(160, 243, '1968ねんは にほんいち、ほかは せかいいち', 12.5, WHITE)}${T(160, 261, 'あおは よこはま、だいだいは いまの せかいいち', 12.5, WHITE)}`;
  })());

  add('spd-per-second', '320 256', '1ぷんに1260メートルは1びょうに21メートル。440メートルをやく42びょうなので、1びょうに10メートルくらいずつたかくなる', `
    ${bg(256, '#bfdbe6')}${cloud(292, 24, 0.8)}${cloud(276, 182, 0.6)}
    <path d="M24 0h92v256H24z" fill="#9db7c6"/><path d="M24 0h20v256H24z" fill="#b9ced8"/><path d="M104 0h12v256h-12z" fill="#7f9cae"/><path d="M44 0h60v256H44z" fill="#566570"/><path d="M49 0h4v256h-4zM95 0h4v256h-4z" fill="#98a5ac"/>
    ${[0, 1, 2, 3, 4].map(i => { const y = 224 - i * 46; return `<path d="M24 ${y}H122" stroke="${RED}" stroke-width="2.600"/>${i < 4 ? `<g opacity="${[1, 0.5, 0.5, 0.5][i]}">${cage(58, y - 33, 32, 33, i ? '' : person(74, y - 4, 0.62, { top: '#c9634e' }))}</g>` : ''}${i < 4 ? tag(152, y, i + 'びょう', 122, y, 12.5, RED) : ''}`; }).join('')}
    ${going(74, 32, 74, 10, '#f2a65e', 7)}
    <path d="M186 130q6 0 6 6v13q0 5 5 5q-5 0 -5 5v13q0 6 -6 6" transform="translate(6 -46) scale(1 1)" stroke="${RED}" stroke-width="2.400" fill="none"/>
    ${B(258, 92, '1びょうに', '', 14.5)}${B(258, 118, 'やく 10m', RED, 21)}${T(258, 143, '440mを', 13)}${T(258, 160, 'やく 42びょう', 13)}
    <path d="M198 206H314V246H198Z" fill="#36545f"/><rect x="194" y="202" width="122" height="48" rx="8" fill="#36545f"/>${T(255, 221, '1ぷんに 1260mは', 13, WHITE)}${B(255, 240, '1びょうに 21m', '#f7d774', 14.5)}`);

  add('spd-down-slower', '320 252', 'いちばんはやいのはのぼり。くだりは1ぷんに600メートル', `
    ${bg(252, '#33475f')}<path d="M0 206V120h26v-26h28v50h210v-34h26v24h30v72z" fill="#40587a"/><path d="M34 104h4M44 104h4M34 116h4M44 128h4M272 120h4M296 144h4M306 156h4M8 134h4M16 150h4" stroke="#f7d774" stroke-width="4"/>
    ${tower(160, 206, 180, 176, ['#7f9cae', '#93aebd', '#66859a'], 14)}<path d="M66 28h188v5H66z" fill="#b9ced8"/>${shaft(84, 34, 60, 172)}${shaft(176, 34, 60, 172)}
    <path d="M114 34V66M206 34V146" stroke="#2f3336" stroke-width="2"/>${cage(95, 60, 38, 44, person(114, 100, 0.85, { top: '#c9634e' }))}${cage(187, 142, 38, 44, person(206, 182, 0.85, { top: '#6a98bd', long: true }))}
    ${going(153, 178, 153, 73, '#f2a65e', 9)}${going(247, 128, 247, 178, '#8fc0dc', 9)}
    <path d="M0 204H320V252H0Z" fill="#23303f"/>${tag(114, 126, 'のぼり', null, null, 13)}${tag(206, 112, 'くだり', null, null, 13)}
    ${B(92, 224, 'のぼり 1260m', '#f7c48f', 14.5)}${B(234, 224, 'くだり 600m', '#a9d3ea', 14.5)}${T(160, 242, '1ぷんに すすむ きょり', 11.5, WHITE)}${T(160, 18, '（ひろしゅうの エレベーター）', 13, WHITE)}`);

  // ---------- きあつ ----------
  add('spd-pressure-height', '320 256', 'くうきがおすちから（きあつ）は、たかいところほどひくくなる', (() => {
    let d = ''; const row = [2, 3, 3, 4, 5, 7, 9, 11, 13]; let y = 44;
    row.forEach((n, i) => { for (let k = 0; k < n; k++) d += `M${n1(176 + (k + 0.5 + (i % 2 ? 0.18 : -0.12)) * 136 / n)} ${n1(y + ((k * 7 + i * 3) % 5) - 2)}h0`; y += [23, 22, 21, 19, 18, 17, 15, 14, 0][i]; });
    return `${bg(256, '#d6eaf1')}<path d="M0 90H320V150H0Z" fill="#c3dfea"/><path d="M0 150H320V214H0Z" fill="#a9cddd"/>
    ${tower(110, 214, 84, 172, undefined, 14)}<path d="M64 40h92v5H64z" fill="#7f9cae"/>${shaft(90, 45, 40, 169)}${cage(94, 60, 32, 36, person(110, 92, 0.68, { top: '#c9634e' }))}<path d="M110 45V52" stroke="#2f3336" stroke-width="2"/>
    ${going(36, 204, 36, 54, '#d9753f', 8)}${tag(36, 130, 'たかい', null, null, 13)}
    <path d="${d}" stroke="#4f87ad" stroke-width="7.500" stroke-linecap="round"/>
    <path d="M0 212H320V256H0Z" fill="#6f7a62"/><path d="M0 212H320V217H0Z" fill="#a3b58c"/>
    ${tag(246, 24, 'うえ：うすい', null, null, 13.5)}${tag(246, 224, 'した：こい', null, null, 13.5)}${B(110, 245, 'たかいほど きあつが ひくい', WHITE, 14)}`;
  })());

  {
    const gauge = (x, y, a) => `<circle cx="${x + 1.5}" cy="${y + 2.5}" r="25" fill="${INK}" opacity=".25"/><circle cx="${x}" cy="${y}" r="25" fill="#c4972c"/><circle cx="${x}" cy="${y}" r="21" fill="${WHITE}"/><path d="M${x - 14} ${y + 8}A16 16 0 1 1 ${x + 14} ${y + 8}" stroke="#a9bfc9" stroke-width="4" stroke-dasharray="1.500 5" fill="none"/><path transform="rotate(${a} ${x} ${y})" d="M${x} ${y - 16}L${x + 2.6} ${y + 4}H${x - 2.6}Z" fill="${RED}"/><circle cx="${x}" cy="${y}" r="3.400" fill="${INK}"/>`;
    add('spd-500m', '320 250', 'たかさ500メートルのビルでは、したのかいとうえのかいで、きあつがやく6000パスカルちがう', `
      ${bg(250, '#f3dcc0')}<path d="M0 110H320V212H0Z" fill="#f0cfae"/><path d="M0 212V178h24v-18h22v30h120v-20h30v14h44v-24h26v30h54v22z" fill="#d9b395"/>
      <path d="M102 6h4v18h-4z" fill="#7f9cae"/><path d="M84 24h40l6 40H78z" fill="#9db7c6"/><path d="M84 24h12l-5 40H78z" fill="#b9ced8"/>${tower(104, 212, 60, 150, undefined, 13)}
      ${dim(50, 24, 50, 211, BLU)}${tag(41, 118, '500m', null, null, 13)}
      <path d="M118 46L166 46M126 198L166 188" stroke="${INK}" stroke-width="1.500"/><path d="M118 46h0M126 198h0" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>${gauge(180, 46, 20)}${gauge(180, 180, 46)}
      ${B(258, 51, 'うえの かい', '', 14)}${B(258, 185, 'したの かい', '', 14)}
      ${going(180, 148, 180, 80, '#d9753f', 7)}${T(254, 94, 'きあつの さ', 14)}${B(254, 121, 'やく 6000', RED, 22)}${B(254, 142, 'パスカル', '', 14)}
      <path d="M0 210H320V250H0Z" fill="#6d5a48"/>${B(160, 236, 'うえの かいほど ひくい', WHITE, 14.5)}`);
  }

  // ---------- みみ ----------
  add('spd-eardrum', '320 256', 'みみのおくのくうきと、そとのくうきのおすちからがずれると、こまくがふくらんで、みみがつまったかんじになる', `
    ${bg(256, '#d5e6ea')}<path d="M112 0H320V256H112Q104 214 110 176Q100 120 110 66Q104 30 112 0Z" fill="#f0c3a4"/><path d="M126 0H320V256H126Q118 214 124 176Q116 120 124 66Q118 30 126 0Z" fill="#e8ad8f"/>
    <path d="M118 98C104 84 104 44 74 42C40 40 26 74 36 108C42 132 58 142 62 164C66 186 92 190 104 170C110 158 110 146 118 134Z" fill="#f3cfae"/><path d="M106 92C96 80 94 56 74 55C52 54 42 78 48 102C54 122 70 128 73 146" stroke="#dba987" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M118 134C108 146 112 158 104 170C96 182 80 184 70 176C84 176 92 168 94 154C96 142 104 138 118 134Z" fill="#dba987"/>
    <path d="M84 98Q100 98 118 98Q150 94 206 92V140Q150 140 118 134Q94 134 88 126Q80 112 84 98Z" fill="#8c4f42"/><path d="M96 104Q140 101 204 98V134Q140 134 108 128Q92 124 96 104Z" fill="#bfe0ec"/>
    <path d="M206 84Q238 72 270 88Q286 104 278 128Q268 148 240 146L206 144Z" fill="#8c4f42"/><path d="M206 92Q238 80 264 94Q276 106 270 124Q262 140 238 138L206 138Z" fill="#7fb6d6"/><path d="M262 132Q284 160 298 200L306 196Q290 154 270 124Z" fill="#8c4f42"/>
    <path d="M206 90Q172 116 206 142Q210 116 206 90Z" fill="#7fb6d6"/><path d="M206 88Q170 116 206 144" stroke="#f7e3cf" stroke-width="5.500" fill="none" stroke-linecap="round"/><path d="M206 88V144" stroke="${WHITE}" stroke-width="1.800" stroke-dasharray="3 4"/>
    ${going(256, 116, 200, 116, '#d9753f', 9)}${going(128, 116, 168, 116, '#3f78a6', 4)}
    ${tag(46, 206, 'みみ', 76, 172, 13)}${tag(62, 22, 'そとの くうき', 122, 108, 13)}${tag(206, 48, 'こまく', 191, 104, 13.5)}${tag(248, 176, 'ちゅうじの くうき', 236, 129, 13)}
    <path d="M0 224H320V256H0Z" fill="#7a4a3c"/>${B(160, 246, 'ずれると こまくが ふくらむ', WHITE, 15)}`);

  {
    const face = (x, hair, top, m) => { const y = 92; return `<path d="M${x - 46} 178Q${x - 44} 142 ${x - 18} 138H${x + 18}Q${x + 44} 142 ${x + 46} 178Z" fill="${top}"/><path d="M${x - 11} 120h22v18q-11 9 -22 0z" fill="#e8b993"/><circle cx="${x - 36}" cy="${y + 4}" r="7" fill="#e8b993"/><circle cx="${x + 36}" cy="${y + 4}" r="7" fill="#e8b993"/><circle cx="${x}" cy="${y}" r="37" fill="#f3cfae"/><path d="M${x - 38} ${y + 2}C${x - 42} ${y - 28} ${x - 24} ${y - 44} ${x} ${y - 44}S${x + 42} ${y - 28} ${x + 38} ${y + 2}C${x + 33} ${y - 14} ${x + 22} ${y - 20} ${x + 7} ${y - 19}C${x - 9} ${y - 18} ${x - 29} ${y - 16} ${x - 38} ${y + 2}Z" fill="${hair}"/><circle cx="${x - 23}" cy="${y + 13}" r="6.500" fill="#e3aab2"/><circle cx="${x + 23}" cy="${y + 13}" r="6.500" fill="#e3aab2"/>${m}`; };
    const eye = (x, y = 94) => `<circle cx="${x - 13}" cy="${y}" r="4" fill="${INK}"/><circle cx="${x + 13}" cy="${y}" r="4" fill="${INK}"/>`, shut = (x, y = 94) => `<path d="M${x - 18} ${y}q5 5 10 0M${x + 8} ${y}q5 5 10 0" stroke="${INK}" stroke-width="2.800" fill="none" stroke-linecap="round"/>`;
    add('spd-swallow', '320 226', 'みみがツーンとしたら、つばをのみこむ、あくびをする、あめをなめるとよい', `
      <path d="M0 0H107V226H0Z" fill="#cfe0ea"/><path d="M107 0H213V226H107Z" fill="#dfe6cf"/><path d="M213 0H320V226H213Z" fill="#f3dccb"/>
      ${face(53, '#5a4334', '#6a98bd', `${shut(53)}<path d="M47 112q6 4 12 0" stroke="${INK}" stroke-width="2.600" fill="none" stroke-linecap="round"/>`)}${going(53, 124, 53, 152, '#d9753f', 5)}
      ${face(160, '#3f322c', '#5f9f7f', `${shut(160, 91)}<ellipse cx="160" cy="113" rx="9" ry="12" fill="#8e3b30"/><path d="M152.500 118q7.500 -6 15 0q-2.500 7 -7.500 7t-7.500 -7z" fill="#e58f86"/>`)}<path d="M188 86q5 6 3 9q-3 3 -6 0q-1 -4 3 -9z" fill="#6aa8d0"/>
      ${face(266, '#8a5a3c', '#c9634e', `${eye(266)}<path d="M259 111q7 6 14 0" stroke="${INK}" stroke-width="2.600" fill="none" stroke-linecap="round"/><circle cx="292" cy="112" r="11" fill="#f3cfae"/><circle cx="292" cy="112" r="7" fill="#d0533f"/><path d="M289 109q2 -2 4 -2" stroke="${WHITE}" stroke-width="2" stroke-linecap="round" fill="none"/>`)}<path d="M301 98q6 4 6 12M279 124q4 5 10 5" stroke="#d9753f" stroke-width="2.400" fill="none" stroke-linecap="round"/>
      ${B(53, 31, 'ごくん', BLU, 17)}${B(160, 31, 'ふあ〜', '#24705a', 17)}${B(266, 31, 'ころころ', RED, 17)}
      <path d="M0 176H107V226H0Z" fill="#4f7fa8"/><path d="M107 176H213V226H107Z" fill="#4a7a62"/><path d="M213 176H320V226H213Z" fill="#a8523f"/><path d="M105.500 0h3v226h-3zM211.500 0h3v226h-3z" fill="${WHITE}"/>
      ${B(53, 206, 'つばを のむ', WHITE, 14.5)}${B(160, 206, 'あくび', WHITE, 14.5)}${B(266, 206, 'あめを なめる', WHITE, 14)}`);
  }

  // ---------- きあつを やわらげる ----------
  add('spd-cant-remove', '320 252', 'きあつのさはたてもののたかさできまるので、ツーンはなくせない。かわるはやさやかわりかたをやわらげる', `
    ${bg(252, '#dcebee')}<path d="M0 60H320V130H0Z" fill="#cde1e8"/><path d="M0 130H320V200H0Z" fill="#bdd6e0"/>
    ${tower(286, 200, 52, 156, undefined, 13)}<path d="M256 38h60v7h-60z" fill="#7f9cae"/>
    <path d="M40 34V200H252" stroke="#5d6c75" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M40 44H256" stroke="#5d6c75" stroke-width="1.600" stroke-dasharray="4 4"/>
    <path d="M40 200C120 200 140 46 252 45V200Z" fill="#5f9f7f" opacity=".2"/>
    <path d="M40 200L92 45H252" stroke="${RED}" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M40 200C120 200 140 46 252 45" stroke="#2f8f6b" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${tag(150, 19, 'いっきに かわる', 150, 45, 13, RED)}${tag(194, 146, 'ゆっくり かえる', 146.500, 122, 13, '#24705a')}
    ${B(22, 50, 'さ', '', 15)}${B(222, 191, 'じかん', '', 13.5)}
    <path d="M0 200H320V252H0Z" fill="#4d6670"/><path d="M0 200H320V204H0Z" fill="#8fb0ba"/>${B(160, 224, 'さの おおきさは おなじ', WHITE, 14.5)}${T(160, 243, 'ツーンは なくせない。かわりかたを やわらげる', 12.5, WHITE)}`);

  {
    const fan = (x, y) => `<path d="M${x - 20} ${y + 12}h40v14h-40z" fill="#48555c"/><circle cx="${x + 1}" cy="${y + 2}" r="22" fill="#48555c"/><circle cx="${x}" cy="${y}" r="21" fill="#c3cdd1"/><circle cx="${x}" cy="${y}" r="17" fill="#5d6c75"/>${[0, 90, 180, 270].map(a => `<path transform="rotate(${a} ${x} ${y})" d="M${x} ${y}Q${x - 9} ${y - 9} ${x - 2} ${y - 15}Q${x + 7} ${y - 12} ${x} ${y}Z" fill="#dfe8ea"/>`).join('')}<circle cx="${x}" cy="${y}" r="4" fill="#c9634e"/>`;
    add('spd-pressure-control', '320 256', 'くうきをすいこむそうふうきと、だすそうふうきで、かごにでいりするくうきのりょうをちょうせいする', `
      ${bg(256, '#566570')}<path d="M14 0H306V256H14Z" fill="#6f7e88"/><path d="M24 0h8v256h-8zM288 0h8v256h-8z" fill="#98a5ac"/><path d="M160 0V46" stroke="#2f3336" stroke-width="4"/><path d="M148 62l6 -18h12l6 18z" fill="#3a4348"/>
      <path d="M78 72H242Q250 72 250 80V218H70V80Q70 72 78 72Z" fill="#c47f45"/><path d="M78 72H238Q244 72 244 80V212H70V80Q70 72 78 72Z" fill="#d9995f"/><path d="M80 84H240V206H80Z" fill="#fbeecb"/><path d="M80 84H240V94H80Z" fill="#fff8e2"/><path d="M80 166H240" stroke="#dcc48f" stroke-width="4"/><path d="M80 196H240V206H80Z" fill="#a87c55"/>
      <path d="M104 74h20v22h-20zM196 74h20v22h-20z" fill="#5d6c75"/>${fan(114, 48)}${fan(206, 48)}
      ${going(42, 48, 88, 48, '#9ed0ea', 8)}${going(232, 48, 280, 48, '#f2b07c', 8)}
      ${going(114, 102, 114, 130, '#6aa8d0', 6)}${going(206, 130, 206, 102, '#e09d62', 6)}
      ${shadow(160, 202, 26, 4)}${person(160, 202, 2.1, { top: '#6a98bd', bottom: '#5a5f70' })}
      ${tag(60, 20, 'いれる', null, null, 13.5)}${tag(260, 20, 'だす', null, null, 13.5)}${tag(160, 18, 'そうふうき', null, null, 12.5)}
      <path d="M145 28L128 36M175 28L192 36" stroke="${WHITE}" stroke-width="1.600"/>
      <path d="M0 222H320V256H0Z" fill="#36424a"/>${B(160, 244, '（とうしば たいぺい101）', WHITE, 14)}`);
  }

  add('spd-pressure-curve', '320 250', 'きあつのかわりかたのもくひょうのきょくせんをきめて、かごのなかのきあつをそれにそわせる', `
    ${bg(250, '#e6dcc9')}<path d="M0 196H320V250H0Z" fill="#8a6a4c"/><path d="M0 192H320V200H0Z" fill="#b99467"/>
    <path d="M176 176h36l6 18h-48z" fill="#74848c"/><path d="M80 14H308Q314 14 314 20V174Q314 180 308 180H80Q74 180 74 174V20Q74 14 80 14Z" fill="#2f3f48"/><path d="M82 22H306V172H82Z" fill="#edf4f5"/><path d="M82 60H306M82 98H306M82 136H306M138 22V172M194 22V172M250 22V172" stroke="#d3e1e5" stroke-width="1.600"/>
    <path d="M96 34V156H296" stroke="#6b7a82" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M96 156L166 56H296" stroke="${RED}" stroke-width="3.600" stroke-dasharray="7 5" fill="none"/><path d="M96 156C166 156 190 62 296 58" stroke="${BLU}" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${T(222, 44, 'そとの きあつの へんか', 12.5, RED)}${T(243, 118, 'かごの なかの', 12.5, BLU)}${T(243, 135, 'もくひょう', 12.5, BLU)}${T(276, 169, 'じかん', 12)}
    ${kid(36, 188, 2.05, { top: '#8f78c0', bottom: '#4a4a58', hair: '#4a3b32', head: -6, armN: [[0, -13], [10, -18], [22, -23]] })}
    <path d="M81 141L112 151" stroke="#6b4c38" stroke-width="3" stroke-linecap="round"/>
    <path d="M0 226H320V250H0Z" fill="#75573d"/>${B(182, 221, 'もくひょうの せんに そわせる', WHITE, 14.5)}`);

  // ---------- かぜの おとと ゆれ ----------
  add('spd-streamline', '320 262', 'はやくはしるとかぜのおとがおおきくなるので、かごのうえとしたをりゅうせんけいのカバーでおおう', `
    ${bg(262, '#48555c')}<path d="M16 0H304V262H16Z" fill="#63727b"/><path d="M34 0H286V262H34Z" fill="#6f7e88"/><path d="M58 0h8v262h-8zM254 0h8v262h-8z" fill="#98a5ac"/>
    ${[1, -1].map(f => `<g transform="translate(160 0) scale(${f} 1)"><path d="M-16 6C-20 40 -60 50 -62 92V150C-60 192 -20 200 -16 222" stroke="#bfe0ec" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M-36 6C-40 34 -76 54 -78 96V150C-76 186 -42 202 -36 222" stroke="#bfe0ec" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/><path d="M-62 128l-7 -11h14z" fill="#bfe0ec"/></g>`).join('')}
    <path d="M160 0V28" stroke="#2f3336" stroke-width="3"/>
    <path d="M110 86C112 50 142 26 160 24C178 26 208 50 210 86Z" fill="#d9813f"/><path d="M110 86C112 50 142 26 160 24C150 40 138 60 138 86Z" fill="#f3b57e"/><path d="M110 154C112 190 142 214 160 216C178 214 208 190 210 154Z" fill="#c06a30"/><path d="M110 154C112 190 142 214 160 216C150 200 138 180 138 154Z" fill="#e39a5c"/>
    <path d="M108 84H212V156H108Z" fill="#c47f45"/><path d="M108 84H206V156H108Z" fill="#d9995f"/><path d="M116 91H204V149H116Z" fill="#fbeecb"/><path d="M116 142H204V149H116Z" fill="#b0835a"/>${person(142, 146, 1.1, { top: '#c9634e' })}${person(178, 146, 1.1, { top: '#6a98bd', long: true })}
    ${tag(44, 34, 'かぜ', 120.2, 46, 13.5)}${tag(257, 176, 'りゅうせんけいの', null, null, 12)}${tag(266, 199, 'カバー', 181, 196, 13)}${going(290, 128, 290, 84, '#f2a65e', 8)}
    <path d="M0 228H320V262H0Z" fill="#2f3a40"/>${B(160, 250, 'かぜの おとは はやさの やく6じょう', WHITE, 14)}`);

  add('spd-active-guide', '320 246', 'かごのよこゆれをセンサーでみつけて、ゆれをうちけすアクティブガイドそうち', (() => {
    const g = (x, y, f) => `<g transform="translate(${x} ${y}) scale(${f} 1)"><path d="M0 -13H24V13H0Z" fill="#36424a"/><path d="M6 -9H20V9H6Z" fill="#5f9f7f"/><circle cx="-5" cy="0" r="13" fill="#2f4f68"/><circle cx="-5.500" cy="-.5" r="10.500" fill="#6a98bd"/><circle cx="-5" cy="0" r="4" fill="${WHITE}"/></g>`;
    return `${bg(246, '#48555c')}<path d="M14 0H306V246H14Z" fill="#6f7e88"/><path d="M40 0h16v246H40zM264 0h16v246h-16z" fill="#c3cdd1"/><path d="M50 0h6v246h-6zM274 0h6v246h-6z" fill="#8d9ca4"/>
    <path d="M160 0V22" stroke="#2f3336" stroke-width="4"/><path d="M96 78Q96 22 160 20Q224 22 224 78V146Q224 202 160 204Q96 202 96 146Z" fill="#c47f45"/><path d="M96 78Q96 22 160 20Q218 22 218 78V146Q218 200 160 200Q96 200 96 146Z" fill="#d9995f"/><path d="M106 80Q106 34 160 32Q212 34 212 80V142Q212 186 160 188Q106 186 106 142Z" fill="#fbeecb"/><path d="M107 152H211Q206 186 160 188Q114 186 107 152Z" fill="#b0835a"/>
    ${g(74, 66, 1)}${g(74, 158, 1)}${g(246, 66, -1)}${g(246, 158, -1)}
    ${person(134, 168, 1.35, { top: '#c9634e' })}${person(186, 168, 1.35, { top: '#6a98bd', long: true })}
    ${going(120, 60, 152, 60, '#8d9ca4', 6, '1 8')}${going(200, 60, 168, 60, '#d9753f', 7)}${T(132, 82, 'ゆれ', 12.5)}${T(183, 82, 'うちけす', 12.5, '#9c4a22')}
    ${tag(44, 22, 'レール', 48, 44, 13)}${tag(258, 22, 'センサー', 235, 66, 13)}
    <path d="M0 208H320V246H0Z" fill="#2f3a40"/>${B(160, 232, 'アクティブガイドそうちで ゆれを うちけす', WHITE, 13.5)}`;
  })());

  // ---------- みてみよう ----------
  {
    const disp = (x, y, n) => `<path d="M${x - 34} ${y - 19}h70v40h-70z" fill="${INK}" opacity=".2"/><rect x="${x - 36}" y="${y - 22}" width="70" height="40" rx="6" fill="#8d9ca4"/><rect x="${x - 32}" y="${y - 18}" width="62" height="32" rx="4" fill="#26323a"/>${B(x - 9, y + 7, n, '#f7d774', 24)}<path d="M${x + 18} ${y - 10}l7 11h-14z" fill="#f2a65e"/>`;
    add('spd-look-count', '320 246', 'かごのなかのかいのすうじが、1びょうにいくつかわるかかぞえる。いえのエレベーターとくらべる', `
      <path d="M0 0H160V206H0Z" fill="#f0dfba"/><path d="M160 0H320V206H160Z" fill="#cfdde3"/><path d="M0 0H160V9H0Z" fill="#fff6dc"/><path d="M160 0H320V9H160Z" fill="#f2f8fa"/><path d="M0 140H160" stroke="#d6bd8a" stroke-width="4"/>
      <path d="M176 76H304V166H176Z" fill="#a9d0e2"/><path d="M176 166v-22h10v-14h14v20h12v-12h16v18h14v-24h12v16h16v-10h14v16h20v12z" fill="#7f9cae"/>${cloud(280, 100, 0.6)}<path d="M238 76h4v90h-4zM172 72H308V77H172zM172 164H308V170H172z" fill="#8d9ca4"/>
      <path d="M0 186H160V246H0Z" fill="#a87c55"/><path d="M160 186H320V246H160Z" fill="#5f6f78"/>
      ${disp(80, 34, 12)}${disp(240, 34, 48)}
      ${shadow(62, 199, 24, 4)}${kid(62, 158, 2, { top: '#c9634e', bottom: '#4f6f8c', long: true, head: -22, armN: [[0, -13], [9, -12], [18, -19]] })}
      ${shadow(222, 199, 24, 4)}${kid(222, 158, 2, { top: '#c9634e', bottom: '#4f6f8c', long: true, head: -22, happy: true, armN: [[0, -13], [9, -12], [18, -19]] })}
      <path d="M97 117v-9M101 118l4 -7M257 117v-9M261 118l4 -7" stroke="#f3cfae" stroke-width="3" stroke-linecap="round"/>
      ${split(208)}${tag(124, 184, 'いえ', null, null, 13.5)}${tag(277, 184, 'たかい ビル', null, null, 12)}
      <path d="M0 206H320V246H0Z" fill="#4a4640"/>${B(160, 232, '1びょうに いくつ かわる？', WHITE, 16)}`);
  }

  {
    // みみに てを あてる 子。かごの なかから まちが みえる
    const box = (x, view, o) => `<path d="M${x - 70} 36h140v154h-140z" fill="#c47f45"/><path d="M${x - 70} 36h136v150h-136z" fill="#d9995f"/><path d="M${x - 62} 44h124v132h-124z" fill="#c4e0ec"/>${view}<path d="M${x - 2} 44h4v132h-4z" fill="#d9995f"/><path d="M${x - 62} 146h124v5h-124z" fill="#b0713f"/><path d="M${x - 62} 172h124v10h-124z" fill="#a87c55"/>${shadow(x - 10, 180, 22, 3)}${person(x - 10, 180, 2.3, { top: '#5f9f7f', bottom: '#4f6f8c', hair: '#6b4a35', arm: armP([[-6, -21.5], [-14, -23], [-10, -30]], [[6, -21.5], [8.6, -13.5]], '#5f9f7f'), ...o })}`;
    add('spd-look-ears', '320 246', 'のぼりとくだりで、みみのツーンがどちらがきになるかくらべる', `
      ${bg(246, '#566570')}<path d="M0 0H320V34H0Z" fill="#46535a"/><path d="M80 0V38M240 0V38" stroke="#2a3136" stroke-width="3"/>
      ${box(80, `${cloud(46, 66, 0.6)}<path d="M18 146v-14h14v-8h12v12h14v-16h16v14h20v-10h14v12h16v-8h18v18z" fill="#8fb0bf"/>`)}
      ${box(240, `<path d="M178 146V92h20v-18h22v30h34V84h24v-16h24v78z" fill="#8fb0bf"/><path d="M184 100h7M184 112h7M205 84h8M205 96h8M284 78h8M284 90h8M284 102h8" stroke="#e4f1f5" stroke-width="4"/>`)}
      <path d="M36 105q-6 6 0 12M29 101q-9 10 0 20M196 105q-6 6 0 12M189 101q-9 10 0 20" stroke="#d0533f" stroke-width="2.600" fill="none" stroke-linecap="round"/>
      ${going(118, 136, 118, 78, '#d9753f', 9)}${going(278, 78, 278, 136, '#3f78a6', 9)}
      ${tag(114, 61, 'のぼり', null, null, 13)}${tag(274, 61, 'くだり', null, null, 13)}
      <path d="M0 196H320V246H0Z" fill="#36424a"/>${B(160, 227, 'みみは どっちが きになる？', WHITE, 16)}`);
  }

  // ---------- たいじゅうけい ----------
  add('stf-scale', '320 262', 'たいじゅうけいが はかって いるのは、だいが からだを したから おしかえす ちから', `
    ${bg(262, '#d3e4e2')}<path d="M0 40H320M0 84H320M0 128H320M44 0V172M88 0V172M132 0V172M176 0V172M220 0V172M264 0V172M308 0V172" stroke="#c0d6d4" stroke-width="2"/><path d="M0 168H320V262H0Z" fill="#a98a66"/><path d="M0 164H320V171H0Z" fill="#f4f7f3"/>
    <path d="M18 34h54v68H18z" fill="#b99467"/><path d="M23 39h44v58H23z" fill="#e6f3f6"/><path d="M28 74L56 44" stroke="${WHITE}" stroke-width="7" opacity=".8" stroke-linecap="round"/><path d="M12 116h66v12H12z" fill="${WHITE}"/><path d="M20 128h50l-6 16H26z" fill="#e3e8e4"/><path d="M38 144h14v30H38z" fill="#cfd8d4"/>
    <path d="M252 62h56v5h-56z" fill="#8d9ca4"/><path d="M258 64h40v52h-40z" fill="#e8b0a0"/><path d="M258 104h40v5h-40z" fill="#c9634e"/>
    ${shadow(160, 206, 62, 8)}<path d="M108 182L122 170H198L212 182Z" fill="#f4f6f3"/><path d="M108 182H212V196Q212 200 208 200H112Q108 200 108 196Z" fill="#b7c2c6"/><path d="M140 185h40v11h-40z" fill="#36424a"/><path d="M160 187v7" stroke="#f7d774" stroke-width="2"/>
    ${person(160, 178, 3.1, { top: '#6a98bd', bottom: '#5a4b3e' })}
    ${going(104, 172, 104, 118, '#d0533f', 9)}${going(216, 172, 216, 118, '#d0533f', 9)}
    ${tag(268, 144, 'おしかえす', 216, 150, 12.5)}
    <path d="M0 214H320V262H0Z" fill="#6d543c"/>${T(160, 233, 'だいが したから おしかえす ちから', 13.5, WHITE)}${B(160, 253, 'たいじゅうけいが はかる もの', '#f7d774', 14.5)}`);
})();
