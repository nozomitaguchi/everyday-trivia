// 場面の図 まちのなか その15（エレベーターの ドアの れきし・オーチス・えいが・ちょうそくき）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, shadow, cloud, tree, plant, person, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const kid = (x, y, s, o = {}) => {
    const { rot = 0, head = 0, flip = 1, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', skin = '#f3cfae', long = false, armN = [[0, -13], [3, -7], [6, -2]], armF, legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], toe = 0, happy = false } = o;
    const leg = (l, c) => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${e.join(' ')}) rotate(${toe})" d="M-.5 1.500H3.500" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const arm = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${top}" stroke-width="4.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${skin}"/>`; };
    return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s}) rotate(${rot})">${armF ? arm(armF) : ''}${leg(legF, bottom)}${leg(legN, bottom)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${top}"/><path d="M-5 2L-5 -13Q-4 -18 0 -18Q-2 -10 -1.500 2Z" fill="${INK}" opacity=".1"/><g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${skin}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${skin}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${skin}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/></g>${arm(armN)}</g>`;
  };
  const n1 = v => +v.toFixed(1);
  const going = (x1, y1, x2, y2, c = '#e09d62', w = 5, dash = '') => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, L = Math.hypot(x2 - x1, y2 - y1); return `<g transform="translate(${n1(x2)} ${n1(y2)}) rotate(${n1(a)})"><path d="M${n1(-L)} 0H${n1(-w * 1.6)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/><path d="M0 0L${n1(-w * 2)} ${n1(-w * 1.3)}V${n1(w * 1.3)}Z" fill="${c}"/></g>`; };
  const arms = (c, skin, ...l) => l.map(a => { const e = a[a.length - 1]; return `<path d="${pl(a)}" stroke="${c}" stroke-width="3.800" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.100" fill="${skin}"/>`; }).join('');
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  const back = (x, y, s, o = {}) => `${shadow(x, y, 10 * s, 2 * s)}${person(x, y, s, o)}<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 -31Q-9.500 -41 0 -41T9 -31Q9 -24 5 -22.500H-5Q-9 -24 -9 -31Z" fill="${o.hair || '#5a4334'}"/><path d="M-5 -38Q-1 -40 3 -39" stroke="${WHITE}" stroke-width="1.600" opacity=".25" fill="none" stroke-linecap="round"/></g>`;
  const wave = (x, y, d, c = '#8f78c0', s = 1) => `<path transform="translate(${x} ${y}) scale(${d * s} ${s})" d="M0 -5Q5 0 0 5M6 -10Q15 0 6 10M12 -15Q25 0 12 15" stroke="${c}" stroke-width="2.600" fill="none" stroke-linecap="round"/>`;
  const cage = (x, y, w, h, p = '') => `<path d="M${x + w / 2 - 9} ${y}l5 -8h8l5 8z" fill="#3a4348"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#c47f45"/><rect x="${x}" y="${y}" width="${w - 4}" height="${h - 4}" rx="4" fill="#d9995f"/><rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 11}" fill="#fbeecb"/><path d="M${x + 5} ${y + h - 9}h${w - 10}v3h-${w - 10}z" fill="#b0835a"/>${p}`;
  const hall = (h, y, wall, dark, floor) => `${bg(h, wall)}<rect y="${y - 9}" width="320" height="9" fill="${dark}"/><rect y="${y}" width="320" height="${h - y}" fill="${floor}"/>`;
  const ng = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d0533f" stroke="${WHITE}" stroke-width="2"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}m0 ${-r * 0.8}l${-r * 0.8} ${r * 0.8}" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`;
  const ok = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2f8f6b" stroke="${WHITE}" stroke-width="2"/><path d="M${x - r * 0.45} ${y}l${r * 0.35} ${r * 0.4}l${r * 0.6} ${-r * 0.75}" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const STEEL = ['#bcc7cc', '#d3dbde', '#93a1a8'];
  // しょうめんから みた でいりぐち。x は まんなか、y は ゆか、g は あいている はば。inn は かごの なか
  const ent = (x, y, w, h, g, inn = '', o = {}) => {
    const { d = STEEL, shoe = '', mid = 0 } = o, l = x - w / 2, r = x + w / 2, p = (w - g) / 2;
    const leaf = (a, b, c, s) => `<rect x="${n1(a)}" y="${y - h}" width="${n1(b)}" height="${h}" fill="${c[0]}"/><rect x="${n1(a)}" y="${y - h}" width="${n1(b * 0.35)}" height="${h}" fill="${c[1]}"/><rect x="${n1(s > 0 ? a + b - 2.4 : a)}" y="${y - h}" width="2.400" height="${h}" fill="${c[2]}"/>`;
    const D = ['#d9995f', '#e7b482', '#b0713f'];
    return `<rect x="${l - 9}" y="${y - h - 9}" width="${w + 18}" height="${h + 9}" fill="#74848c"/><path d="M${l - 9} ${y}V${y - h - 9}H${r + 9}L${r + 4} ${y - h - 4}H${l - 4}V${y}Z" fill="#9aa8af"/><rect x="${l}" y="${y - h}" width="${w}" height="${h}" fill="#efd9a8"/><path d="M${l + 9} ${y - h + 8}H${r - 9}V${y - 13}H${l + 9}Z" fill="#fbeecb"/><path d="M${l} ${y}L${l + 9} ${y - 13}H${r - 9}L${r} ${y}Z" fill="#b0835a"/><path d="M${l + 9} ${y - h * 0.42}H${r - 9}" stroke="#c4a677" stroke-width="2.600"/>${inn}${mid ? leaf(l, p + mid, D, 1) + leaf(r - p - mid, p + mid, D, -1) : ''}${p > 0 ? leaf(l, p, d, 1) + leaf(r - p, p, d, -1) : ''}${shoe && `<path d="M${n1(l + p)} ${y - h}h4.500v${h}h-4.500zM${n1(r - p - 4.5)} ${y - h}h4.500v${h}h-4.500z" fill="${shoe}"/>`}<rect x="${l - 9}" y="${y}" width="${w + 18}" height="6" fill="#8d9ca4"/><path d="M${l} ${y + 3}H${r}" stroke="#48555c" stroke-width="1.600"/>`;
  };
  const btn = (x, y) => `<rect x="${x - 6}" y="${y - 13}" width="12" height="26" rx="3" fill="#8d9ca4"/><rect x="${x - 6}" y="${y - 13}" width="10" height="26" rx="3" fill="#c3cdd1"/><path d="M${x - 4} ${y - 3}l3 -5l3 5zM${x - 4} ${y + 3}l3 5l3 -5z" fill="#5d6c75"/>`;
  const WOOD = ['#b98560', '#cf9f78', '#8a5a3e'], PUR = '#7d6aa8', OTI = '#7a5b45';
  const shaft = (x, w, y, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#566570"/><rect x="${x + 6}" y="${y}" width="${w - 12}" height="${h}" fill="#6f7e88"/><path d="M${x + 10} ${y}h5v${h}h-5zM${x + w - 15} ${y}h5v${h}h-5z" fill="#98a5ac"/>`;
  const at = (x, y, s, p) => `<g transform="translate(${x} ${y})${s === 1 ? '' : ` scale(${s})`}">${p}</g>`;
  // むかしの しんし。hat：シルクハット、beard：ひげ、tie：しつじの ちょうネクタイ
  const clip = (id, x, y, w, h, p, rx = 0) => `<clipPath id="${id}"><rect width="${w}" height="${h}" rx="${rx}"/></clipPath><g transform="translate(${x} ${y})"><g clip-path="url(#${id})">${p}</g></g>`;
  const hatP = (c = '#36343c') => `<path d="M-6.800 -37L-7.400 -52Q0 -54 7.400 -52L6.800 -37Z" fill="${c}"/><path d="M-6.800 -40.500H6.800" stroke="#8a7f92" stroke-width="2.600"/><path d="M-12 -37.500Q0 -35 12 -37.500" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-5 -50V-43" stroke="${WHITE}" stroke-width="1.500" opacity=".25"/>`;
  const gent = (x, y, s, o = {}) => { const { top = PUR, hair = '#5a4334', hat = false, beard = false, tie = '#36343c', arm } = o; return person(x, y, s, { bottom: '#4a4652', ...o, top, hair, arm }) + at(x, y, s, `<path d="M-7.200 -15L-8.400 -5.500H-2.500L0 -13L2.500 -5.500H8.400L7.200 -15Z" fill="${top}"/><path d="M-3.400 -24L0 -14.500L3.400 -24Z" fill="${WHITE}"/><path d="M0 -21.500l-3.200 -1.800v3.600zM0 -21.500l3.200 -1.800v3.600z" fill="${tie}"/>${beard ? `<path d="M-8.200 -31Q-9 -21.500 0 -20.500Q9 -21.500 8.200 -31Q6 -27.500 0 -28.600Q-6 -27.500 -8.200 -31Z" fill="${hair}"/><path d="M-2 -25.600Q0 -24.200 2 -25.600" stroke="#f3cfae" stroke-width="1.100" fill="none" stroke-linecap="round"/>` : ''}${hat ? hatP() : ''}`); };
  const hemp = (d, w = 4.5) => `<path d="${d}" stroke="#f1e2bd" stroke-width="${w}" fill="none"/><path d="${d}" stroke="#a4875a" stroke-width="${w}" stroke-dasharray="1.500 4" fill="none"/>`;
  const wheel = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#6b4c38"/><circle cx="${x - r * 0.06}" cy="${y - r * 0.06}" r="${n1(r * 0.72)}" fill="#b0835a"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.22)}" fill="#4b3527"/>`;
  const teeth = (x, y1, n, d, st = 10, w = 9) => `<path d="M${x} ${y1}${`l${w * d} 0l${-w * d} ${st}`.repeat(n)}Z" fill="#48555c"/>`;
  const post = (x, y1, y2, w = 12) => `<path d="M${x - w / 2} ${y1}h${w}V${y2}h${-w}z" fill="#8a6449"/><path d="M${x - w / 2} ${y1}h${n1(w / 3)}V${y2}h${n1(-w / 3)}z" fill="#a97f5f"/>`;
  const brick = (x1, x2, y1, y2, c = '#cfa983', d = '#bd9370', h = 22) => { let p = '', i = 0; for (let y = y1; y < y2; y += h, i++) { p += `M${x1} ${y}H${x2}`; for (let x = x1 + (i % 2 ? 18 : 40); x < x2; x += 44) p += `M${x} ${y}V${Math.min(y + h, y2)}`; } return `<path d="M${x1} ${y1}H${x2}V${y2}H${x1}Z" fill="${c}"/><path d="${p}" stroke="${d}" stroke-width="1.400"/>`; };
  const barrel = (x, y, s = 1) => at(x, y, s, '<path d="M-10 -26q-5 13 0 26h20q5 -13 0 -26z" fill="#b0705a"/><path d="M-10 -26q-5 13 0 26h6q-4 -13 0 -26z" fill="#cb8d74"/><path d="M-12 -19h24M-12 -7h24" stroke="#5d6c75" stroke-width="2.500"/>');
  const crate = (x, y, w = 24) => `<path d="M${x} ${y - w}h${w}v${w}h${-w}z" fill="#cda06f"/><path d="M${x} ${y - w}l${w} ${w}M${x + w} ${y - w}l${-w} ${w}M${x + 1} ${y - w + 1}h${w - 2}v${w - 2}h${2 - w}z" stroke="#a97b55" stroke-width="2.200" fill="none"/>`;
  const C = (h, y, c, s, z = 14, t = '') => `<path d="M0 ${y}H320V${h}H0Z" fill="${c}"/>${B(160, n1((y + h) / 2 + z * 0.36), s, t, z)}`;

  // ---------- アコーディオンしきの こうしど ----------
  {
    const gate = (gx, st, n, w) => { const X = [...Array(n + 1)].map((_, i) => n1(gx + i * st)); return `<path d="${X.map(x => `M${x} 40V178`).join('')}" stroke="#a97f28" stroke-width="${w}"/><path d="${[40, 86, 132].map(y => X.slice(0, n).map((x, i) => `M${x} ${y}L${X[i + 1]} ${y + 23}L${x} ${y + 46}M${X[i + 1]} ${y}L${x} ${y + 23}L${X[i + 1]} ${y + 46}`).join('')).join('')}" stroke="#e5bd55" stroke-width="1.600" fill="none"/>`; };
    const hole = x => `<rect x="${x}" y="34" width="136" height="150" fill="#ead9b5"/><path d="M${x} 166h136v18h-136z" fill="#b39a78"/><rect x="${x + 48}" y="70" width="34" height="42" fill="#b0835a"/><rect x="${x + 52}" y="74" width="26" height="34" fill="#cfe3ea"/>`;
    const rail = x => `<path d="M${x - 2} 32h140v8h-140zM${x - 2} 178h140v7h-140z" fill="#c4972c"/><path d="M${x - 2} 32h140v3h-140z" fill="#edc04a"/>`;
    add('door-accordion-gate', '320 226', 'アコーディオンしきのこうしどは、Vのかたちのいたがたたまれてひらく', `
      ${bg(226, '#7b4f38')}<path d="M158 0h4v190h-4z" fill="#5d3a29"/>${hole(12)}${hole(172)}${gate(18, 12.4, 10, 3)}<path d="M15 40h6v138h-6zM12 100h6v22h-6z" fill="#dcb347"/>${rail(12)}
      ${gate(274, 4.2, 7, 2.2)}<path d="M270 40h6v138h-6z" fill="#dcb347"/><path d="M266 100h6v24h-6z" fill="#5d3a29"/>${rail(172)}
      <path d="M0 226V196L12 185H308L320 196V226Z" fill="#8f3f3a"/>${shadow(216, 194, 22, 3)}${person(216, 194, 1.9, { top: '#4b5f86', bottom: '#36425c', arm: arms('#4b5f86', '#f3cfae', [[-6, -21], [-9, -13]], [[6, -21], [16, -25], [27, -41]]) })}<path d="M199 129Q199 115 216 115T233 129Z" fill="#36425c"/><path d="M198 126H234V132H198Z" fill="#c4972c"/>
      ${going(228, 58, 262, 58, '#d9753f', 6)}${B(80, 22, 'しまって いる', WHITE, 14)}${B(240, 22, 'たたむと ひらく', WHITE, 14)}${tag(80, 160, 'Vの かたち', 55.2, 132, 12.5)}
      ${B(160, 215, 'てで ひっぱって あけしめ した', WHITE, 14)}`);
  }

  // ---------- うんてんしゅ なし ----------
  add('door-no-attendant', '320 230', 'うんてんするひとがいなくなると、ドアのまえにだれかいないかを、きかいがみはるひつようがでてきた', `
    ${hall(230, 172, '#d5e0e2', '#a5b8bd', '#a08f78')}${ent(168, 172, 116, 126, 56)}
    <path d="M168 34L112 206H224Z" fill="#f2cf6b" opacity=".38"/><rect x="148" y="16" width="40" height="22" rx="7" fill="#36424a"/><circle cx="168" cy="28" r="8" fill="#8fc3ea"/><circle cx="168" cy="28" r="4" fill="${INK}"/><circle cx="166" cy="26" r="1.600" fill="${WHITE}"/>
    ${shadow(168, 204, 20, 3)}${back(168, 204, 1.6, { top: '#e09d62', bottom: '#4f6f8c', long: true })}
    <path d="M38 146l-8 50M64 146l8 50M34 176h34" stroke="#6b4c38" stroke-width="4" stroke-linecap="round"/><path d="M30 138h42v9h-42z" fill="#a84c39"/><path d="M30 138h42v3h-42z" fill="#cf7a66"/><path d="M35 129Q35 113 51 113T67 129Z" fill="#36425c"/><path d="M34 127H68V134H34Z" fill="#c4972c"/><path d="M38 134Q51 140 64 134Z" fill="#23282c"/>${ng(51, 88, 13)}
    ${tag(68, 213, 'うんてんしゅ なし', null, null, 13)}${tag(272, 60, 'きかいが', 186, 30, 14)}${B(272, 92, 'みはる', '', 17)}`);

  // ---------- 6だんの れきし ----------
  const rows = (H, cs, l) => l.map(([yr, a, b, pic], i) => `<path d="M0 ${i * H}h320v${H}h-320z" fill="${cs[i % 2]}"/><g transform="translate(0 ${i * H})">${pic}</g>${i ? `<path d="M0 ${i * H}h92" stroke="${WHITE}" stroke-width="2.500"/>` : ''}${T(100, i * H + 23, yr, 15.5, '#a3472f', 'start', 700)}${T(143, i * H + 23, a, 12.2, '', 'start', 700)}${T(100, i * H + 43, b, 12, '', 'start')}`).join('');
  {
    const door = (p, g = 40, c = STEEL, H = 54) => { const w = (92 - g) / 2; return `<path d="M0 0h92v${H}h-92z" fill="#fbeecb"/><path d="M0 ${H - 9}h92v9h-92z" fill="#b0835a"/><path d="M0 0h${w}v${H - 4}h${-w}zM${92 - w} 0h${w}v${H - 4}h${-w}z" fill="${c[0]}"/><path d="M0 0h${n1(w * 0.45)}v${H - 4}h${n1(-w * 0.45)}zM${92 - w} 0h${n1(w * 0.3)}v${H - 4}h${n1(-w * 0.3)}z" fill="${c[1]}"/><path d="M0 ${H - 4}h92v4h-92z" fill="#74848c"/>${p}`; };
    const who = (x, y, s, top) => person(x, y, s, { top });
    add('door-history-timeline', '320 324', 'ドアがはさまないくふうのれきし。1929ねんのひかりのドアから、1952ねんのさわるまえにきづくセンサー、2005ねんごろの194ほんのせきがいせんまで', rows(54, ['#e6d9bf', '#d9ddcf'], [
      ['1929', 'ひかりで みはる ドア', 'ウェスチングハウス、とっきょは 1931', door('<path d="M22 21L70 23V29L22 27Z" fill="#f2b93b" opacity=".75"/><path d="M14 17h10v14h-10z" fill="#36424a"/><circle cx="24" cy="24" r="4" fill="#fbe08a"/><path d="M68 17h10v14h-10z" fill="#36424a"/><path d="M68 20h4v8h-4z" fill="#8fc3ea"/>', 46, WOOD)],
      ['1937', 'あたると かんじる ドアの ふち', 'バセット', door(`<path d="M27 0h7v50h-7zM58 0h7v50h-7z" fill="#e5b844"/>${who(44, 50, 0.9, '#6a98bd')}<path d="M36 17l-5 -5M35 24h-6" stroke="#d0533f" stroke-width="2.600" stroke-linecap="round"/>`, 38, WOOD)],
      ['1944', 'とめられると ぎゃくに まわる', 'ディ・ジョバンニ', `<path d="M0 0h92v54h-92z" fill="#56656e"/><circle cx="46" cy="28" r="14" fill="#36424a"/><circle cx="46" cy="28" r="11" fill="#c9634e"/><circle cx="43" cy="25" r="5" fill="#e08a72"/><circle cx="46" cy="28" r="3" fill="${WHITE}"/><path d="M62 38A20 20 0 1 0 28 38" stroke="#edc04a" stroke-width="4.500" fill="none"/><path d="M33 47l-11 -7l11 -7z" fill="#edc04a"/><path d="M0 46h20v8h-20zM72 46h20v8h-20z" fill="#8d9ca4"/>`],
      ['1952', 'さわる まえに きづく', 'オーチス、うんてんしゅ なし', door(`${who(54, 50, 0.95, '#5f9f7f')}${wave(26, 24, 1, '#8f78c0', 0.75)}`, 48)],
      ['1964', 'シューに センサーを くみこむ', 'ひたち', door(`<path d="M22 0h11v50h-11z" fill="#c4972c"/><path d="M22 0h7v50h-7z" fill="#edc04a"/><path d="M59 0h11v50h-11z" fill="#edc04a"/><path d="M27.500 12h0M27.500 26h0M27.500 40h0M64.500 12h0M64.500 26h0M64.500 40h0" stroke="#36424a" stroke-width="6" stroke-linecap="round"/>${wave(36, 26, 1, '#8f78c0', 0.6)}`, 48)],
      ['2005', 'せきがいせん 194ほん', 'みつびし でんき', door(`<path d="M18 0h5v50h-5zM69 0h5v50h-5z" fill="#23282c"/><path d="${[...Array(12)].map((_, i) => `M23 ${3 + i * 4}H69`).join('')}" stroke="#e0564a" stroke-width="1.500"/>`, 56)]]));

    const sh = p => `<path d="M0 0h92v52h-92z" fill="#6f7e88"/><path d="M8 0h5v52h-5zM79 0h5v52h-5z" fill="#98a5ac"/>${p}`;
    const car = (y, h, p = '') => `<rect x="28" y="${y}" width="36" height="${h}" rx="3" fill="#d9995f"/><rect x="31" y="${y + 3}" width="30" height="${h - 7}" fill="#fbeecb"/>${p}`;
    add('elevator-inventors', '320 312', 'エレベーターをすこしずつよくしたひとたち。1852ねんオーチスのあんぜんそうち、1880ねんでんきのエレベーター、1887ねんじどうでしまるドア、1979ねんコンピューターでぜんぶじどう', rows(52, ['#dfe3d3', '#ecdcc0'], [
      ['1852', 'オーチス', 'おちない あんぜんそうち', `<path d="M0 0h92v52h-92z" fill="#cfa983"/>${post(8, 0, 52, 8)}${post(84, 0, 52, 8)}${teeth(12, 0, 7, 1, 7.4, 7)}${teeth(80, 0, 7, -1, 7.4, 7)}${hemp('M46 0V9', 3)}<path d="M17 24Q46 16 75 24" stroke="#d0533f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M46 19V28" stroke="#48555c" stroke-width="4"/><path d="M22 28h48v5h-48zM24 33h4v19h-4zM64 33h4v19h-4z" fill="#8a6449"/>${crate(34, 52, 16)}`],
      ['1878', 'オーチスの かいしゃ', 'はやい ゆあつしき', sh(`${car(5, 25)}<path d="M42 30h8v22h-8z" fill="#dfe6e8"/><path d="M36 42h20v10h-20z" fill="#e5b844"/>${arrow(72, 12, 0, 22, '#f0b27a', 5)}`)],
      ['1880', 'ジーメンス', 'でんきの エレベーター', sh(`${car(22, 27)}<path d="M46 0V22" stroke="#2c3337" stroke-width="3"/><path d="M49 25l-9 12h6l-3 9l10 -13h-6z" fill="#e0a02c"/>`)],
      ['1887', 'マイルズ', 'ドアが じどうで しまる', door(`${going(8, 24, 28, 24, '#d9753f', 4)}${going(84, 24, 64, 24, '#d9753f', 4)}`, 30, WOOD, 52)],
      ['1944', 'ディ・ジョバンニ', 'とめられると ドアを あけなおす', door(`<path d="M24 0h6v48h-6zM62 0h6v48h-6z" fill="#e5b844"/>${who(46, 48, 0.95, '#6a98bd')}`, 44, STEEL, 52)],
      ['1979', 'オーチスの かいしゃ', 'コンピューターで ぜんぶ じどう', `<path d="M0 0h92v52h-92z" fill="#cddbe2"/><path d="M34 7v38M46 7v38M58 7v38M27 14h38M27 26h38M27 38h38" stroke="#c4972c" stroke-width="3" stroke-dasharray="0"/><rect x="29" y="9" width="34" height="34" rx="3" fill="#36424a"/><rect x="29" y="9" width="30" height="30" rx="3" fill="#48555c"/><path d="M40 24l6 -8l6 8zM40 28l6 8l6 -8z" fill="#8fe0c8"/>`]]));
  }

  // ---------- ドアの さきを みる ----------
  add('door-look-edge', '320 232', 'かごのドアのさきのはしを、とおくからみる。たてにながいいたやおびがついているか', `
    ${hall(232, 164, '#e6dcea', '#bfb0c8', '#94859f')}${ent(206, 164, 132, 134, 84, '<path d="M176 30h7v134h-7zM229 30h7v134h-7z" fill="#c4972c"/><path d="M176 30h7v134h-7zM229 30h4v134h-4z" fill="#edc04a"/>', { mid: 12 })}
    <circle cx="180" cy="92" r="26" fill="${WHITE}" opacity=".22"/><circle cx="180" cy="92" r="26" stroke="#d0533f" stroke-width="3.500" fill="none" stroke-dasharray="7 5"/><path d="M83 122L150 98" stroke="#d0533f" stroke-width="2.600" stroke-dasharray="2 6" stroke-linecap="round"/>
    ${btn(300, 112)}${shadow(56, 196, 24, 3.5)}${kid(56, 160, 1.85, { top: '#e09d62', long: true, head: -8, happy: true })}
    ${tag(66, 52, 'ドアの さきを', null, null, 14)}${B(66, 82, 'みる', '', 18)}${B(160, 219, 'さわらず、うごいて いる ときは ちかづかない', WHITE, 13)}`);

  // ---------- ふるい・あたらしい ----------
  {
    const half = (x, w, c, e, wall, sill) => `<path d="M${x} 0h158v176h-158z" fill="${wall}"/><path d="M${x} 78h158v6h-158z" fill="#c4a677"/><path d="M${x} 150h158v26h-158z" fill="#a87c55"/><path d="M${x} 0h52v176h-52zM${x + 106} 0h52v176h-52z" fill="${c[0]}"/><path d="M${x} 0h20v176h-20zM${x + 106} 0h18v176h-18z" fill="${c[1]}"/>${e}<path d="M${x} 176h158v9h-158z" fill="${sill}"/>`;
    add('door-look-compare', '320 236', 'ふるいエレベーターとあたらしいエレベーターで、ドアのさきのつくりをくらべる', `
      ${bg(236, '#d8c6a4')}${half(0, 0, WOOD, '<path d="M52 0h15v170h-15zM91 0h15v170h-15z" fill="#c4972c"/><path d="M52 0h10v170h-10zM91 0h8v170h-8z" fill="#edc04a"/><path d="M6 10h36v66h-36zM116 10h36v66h-36zM6 92h36v66h-36zM116 92h36v66h-36z" fill="#8a5a3e" opacity=".28"/>', '#f3dfae', '#c4972c')}${half(162, 0, STEEL, '<path d="M214 0h6v176h-6zM262 0h6v176h-6z" fill="#23282c"/><path d="M217 6V174M265 6V174" stroke="#7a4a4a" stroke-width="2" stroke-dasharray="1 6"/>', '#fbeecb', '#8d9ca4')}<path d="M158 0h4v185h-4z" fill="${WHITE}"/>
      <path d="M0 185H320V236H0Z" fill="#9b8a6c"/>${shadow(130, 202, 20, 3)}${back(130, 202, 1.65, { top: '#6a98bd', bottom: '#5a5f70' })}${shadow(292, 202, 20, 3)}${back(292, 202, 1.55, { top: '#c9634e', long: true })}
      ${tag(79, 24, 'いたが ある？', 58, 62, 13.5)}${tag(240, 24, 'ほそい おびが ある？', 217, 62, 13)}${tag(44, 142, 'ふるい', null, null, 13)}${tag(212, 142, 'あたらしい', null, null, 13)}
      ${B(160, 225, 'どこが ちがうか くらべる', WHITE, 15)}`);
  }

  // ---------- おおむかしの もちあげる きかい ----------
  add('elevator-ancient', '320 250', 'ロープとかっしゃでもちあげるきかいは、むかしからあった。アルキメデス、コロッセオ、ルイ15せいのそらとぶいす', `
    ${bg(250, '#d8c39a')}<path d="M0 0H105V168H0Z" fill="#cfe3ea"/><path d="M0 112Q50 92 105 108V168H0Z" fill="#c9b98a"/><g transform="translate(37 40) scale(.62)"><path d="M58 76l22 -12l22 12v5h-44z" fill="#d9ccae"/><path d="M62 81h6v28h-6zM77 81h6v28h-6zM92 81h6v28h-6z" fill="#efe6d0"/><path d="M58 108h44v5h-44z" fill="#d9ccae"/></g><path d="M0 146H105V168H0Z" fill="#b59468"/>
    <path d="M20 148L46 28L56 148" stroke="#8a6449" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M28 112H53" stroke="#8a6449" stroke-width="4"/>${hemp('M36 118V44A11 11 0 0 1 58 44V88', 3)}${wheel(47, 42, 10)}<path d="M36 118Q34 130 24 134" stroke="#e8d9b4" stroke-width="3" fill="none"/><path d="M46 90h25v20h-25z" fill="#b8b2a2"/><path d="M46 90h25v6h-25z" fill="#d8d3c6"/><path d="M58 86v24" stroke="#e8d9b4" stroke-width="2.500"/>${arrow(86, 116, 0, 24, '#d9753f', 5)}<circle cx="24" cy="136" r="7" fill="#6b4c38"/><path d="M24 126v20M14 136h20" stroke="#8a6449" stroke-width="3" stroke-linecap="round"/>
    <path d="M107 0H212V168H107Z" fill="#f1d9ae"/><path d="M107 14H212V66H107Z" fill="#d6b27e"/><path d="${[113, 133, 153, 173, 193].map(x => `M${x} 40v-9a6.500 6.500 0 0 1 13 0v9zM${x} 64v-9a6.500 6.500 0 0 1 13 0v9z`).join('')}" fill="#9c774d"/><path d="M107 66H212V76H107Z" fill="#e8cf97"/><path d="M107 76H212V168H107Z" fill="#7d6650"/><path d="M136 66H184V160H136Z" fill="#4d3f35"/><path d="M107 98H136M107 122H136M184 98H212M184 122H212M107 146H136M184 146H212" stroke="#66523f" stroke-width="2"/>
    ${hemp('M149 112V84M171 84V130', 3)}${wheel(160, 82, 11)}<path d="M132 78h56v-5h-56z" fill="#8a6449"/><path d="M137 112h24v3h-24zM137 150h25v5h-25z" fill="#b0835a"/>${person(149, 150, 0.8, { top: '#c9634e', bottom: '#b0835a' })}<path d="M138 115v35M161 115v35" stroke="#b0835a" stroke-width="2.200"/><path d="M165 130h12v18h-12z" fill="#aaa698"/>${arrow(125, 104, 0, 24, '#f0b27a', 5)}
    <path d="M214 0H320V168H214Z" fill="#dfd3e6"/><path d="M214 0H320V9H214Z" fill="#d9b44a"/><path d="M222 20h20v44h-20zM293 20h20v44h-20z" fill="#fbeecb"/><path d="M225 23h14v38h-14zM296 23h14v38h-14z" fill="#b9d3e0"/><path d="M214 150H320V168H214Z" fill="#a8736a"/><path d="M214 146H320V151H214Z" fill="#d9b44a"/>${hemp('M256 88V34M280 34V96', 3)}${wheel(268, 32, 12)}<path d="M273 96h14v24h-14z" fill="#8d8a80"/><path d="M273 96h5v24h-5z" fill="#b5b2a8"/>
    <path d="M240 90Q256 82 270 90V120H240Z" fill="#a84c39"/><path d="M243 93Q256 87 267 93V118H243Z" fill="#c9634e"/>${person(255, 137, 0.86, { top: '#4f7fa8', bottom: '#e6dccb', hair: '#d8d2c4', long: true })}<path d="M236 118h38v6h-38z" fill="#d9b44a"/><path d="M238 124v10M272 124v10M238 108v10M272 108v10" stroke="#b08a2c" stroke-width="3" stroke-linecap="round"/><path d="M249.500 104l-1 -6l4 3l2.500 -4l2.500 4l4 -3l-1 6z" fill="#edc04a"/>${arrow(229, 90, 0, 24, '#d9753f', 5)}
    <path d="M105 0h2v216h-2zM212 0h2v216h-2z" fill="${WHITE}"/>
    ${B(52, 187, 'アルキメデス', '', 13)}${B(52, 205, 'きげんぜん', '', 12.5)}${B(160, 187, 'コロッセオ', '', 13)}${B(160, 205, 'ローマ', '', 12.5)}${B(267, 187, 'そらとぶ いす', '', 13)}${B(267, 205, '1743', '', 13.5)}
    ${C(250, 218, '#8a6449', 'ロープと かっしゃで もちあげる', 14.5, WHITE)}`);

  // ---------- えいがの レオポルド ----------
  const plan = (x, y, s = 1) => at(x, y, s, `<path d="M0 0h70v84h-70z" fill="#4f7fa8"/><path d="M0 0h70v5h-70z" fill="#6a98bd"/><path d="M16 12v62M54 12v62M10 74h50M35 20V38M22 38h26v24h-26zM22 50h26" stroke="#e6f0f5" stroke-width="2" fill="none"/><circle cx="35" cy="16" r="6" stroke="#e6f0f5" stroke-width="2" fill="none"/>`);
  add('kl-leopold-1876', '320 236', 'えいがのレオポルドは、1876ねんのニューヨークで、エレベーターのはつめいをかんがえている', `
    ${bg(236, '#8a6a63')}<path d="M0 178H320V236H0Z" fill="#6b4a38"/><path d="M0 134H320V178H0Z" fill="#74514a"/><path d="M0 132H320V137H0Z" fill="#a98274"/><path d="M12 142h60v30h-60zM84 142h60v30h-60zM228 142h60v30h-60z" fill="#664640"/>
    <path d="M14 44h74v78h-74z" fill="#5d3f32"/><path d="M19 49h64v68h-64z" fill="#f3cf9a"/><path d="M19 117V92h10v-10h12v14h8V76l5 -8l5 8v22h9V84h15v33z" fill="#a98a86"/><path d="M51 49V117M19 83H83" stroke="#5d3f32" stroke-width="3.500"/><path d="M6 38h90v7h-90z" fill="#c4972c"/><path d="M8 45h16Q24 90 10 126H4zM94 45H78Q78 90 92 126h6z" fill="#a84c39"/>
    <path d="M196 206L214 60M286 206L268 60M241 60V190" stroke="#a9754c" stroke-width="6" stroke-linecap="round"/>${plan(197, 54, 1.25)}<path d="M190 159h102v7h-102z" fill="#c9966b"/><circle cx="244" cy="52" r="3" fill="#edc04a"/>
    ${shadow(142, 214, 28, 4)}${gent(142, 212, 2.35, { hat: true, arm: arms(PUR, '#f3cfae', [[-6, -21], [-10, -14], [-8, -9]], [[6, -21], [14, -23], [22, -31]]) })}<path d="M192 141L203 128" stroke="#edc04a" stroke-width="3.500" stroke-linecap="round"/>
    ${tag(160, 20, 'えいがの なかの 1876ねん', null, null, 14)}${tag(60, 194, 'レオポルド', 126, 180, 13)}${tag(228, 222, 'エレベーターの せっけい', 236, 150, 13)}`);

  // ---------- タイムスリップ ----------
  {
    const stu = (x, y, s) => person(x, y, s, { top: '#5f9f7f', bottom: '#4f6f8c', hair: '#8a6449' });
    add('kl-timeslip', '320 250', 'レオポルドは1876ねんから2001ねんへタイムスリップする。1876ねんにかえらないと、しそんのスチュアートがうまれないことになる', `
      ${bg(250, '#cbbfd8')}<path d="M0 0H160V158H0Z" fill="#ecd2a6"/><path d="M0 132V70H26V56H50V84H76V62l10 -10l10 10V132Z" fill="#c79f7b"/><path d="M6 78h7v11h-7zM17 78h6v11h-6zM32 66h6v11h-6zM32 90h6v11h-6zM56 94h7v11h-7z" fill="#f5e3b4"/><path d="M0 130H160V158H0Z" fill="#a98f74"/><path d="M16 144V88" stroke="#4a4652" stroke-width="3.500"/><path d="M10 74h12l-3 14h-6z" fill="#fbe08a"/><path d="M8 74l8 -7l8 7z" fill="#4a4652"/>
      <path d="M160 0H320V158H160Z" fill="#c5dde8"/><path d="M200 132V60H222V36H244V74H262V20H288V52H320V132Z" fill="#8fa9b8"/><path d="M227 44h12M227 54h12M227 64h12M267 30h16M267 42h16M267 54h16M267 66h16M294 62h20M294 74h20M205 70h12M205 82h12" stroke="#dcebf0" stroke-width="4" stroke-dasharray="4 3"/><path d="M160 130H320V158H160Z" fill="#74848c"/><path d="M170 146H320" stroke="#dfe6e8" stroke-width="2.500" stroke-dasharray="12 9"/>
      <circle cx="164" cy="92" r="31" fill="#7d6aa8"/><path transform="translate(33 19) scale(.8)" d="M160 92Q170 84 172 96T152 108T136 88T162 68T190 94T160 124" stroke="#d6c8ee" stroke-width="4" fill="none" stroke-linecap="round"/>${going(130, 92, 206, 92, '#edc04a', 9)}
      ${shadow(104, 152, 16, 2.5)}${gent(104, 151, 1.6, { hat: true })}${shadow(240, 152, 16, 2.5)}${stu(240, 151, 1.6)}
      <path d="M0 158H320V161H0Z" fill="${WHITE}"/><circle cx="50" cy="206" r="27" fill="#ecd2a6"/>${clip('kl-timeslip-a', 23, 170, 54, 63, `${gent(27, 82, 1.45, { hat: true })}`, 26)}<path d="M88 206H128" stroke="#7d6aa8" stroke-width="5" stroke-dasharray="6 6"/>${ng(108, 206, 11)}<circle cx="164" cy="206" r="27" fill="#e4dcec" stroke="#8d7bb0" stroke-width="2.500" stroke-dasharray="5 4"/><g opacity=".33">${clip('kl-timeslip-b', 137, 176, 54, 57, `${stu(27, 76, 1.45)}`, 26)}</g>
      ${tag(52, 18, '1876ねん', null, null, 13.5)}${tag(268, 14, '2001ねん', null, null, 13.5)}${tag(160, 40, 'タイムスリップ', null, null, 13)}${tag(44, 112, 'レオポルド', 96, 124, 12)}${tag(268, 66, 'スチュアート', 242, 94, 12)}
      ${B(256, 196, 'かえらないと', '', 13.5)}${B(256, 218, 'しそんが', '', 14)}${B(256, 237, 'うまれない', '', 14)}`);
  }

  // ---------- しつじの オーチス ----------
  const butler = (x, y, s, o = {}) => gent(x, y, s, { top: '#36343c', bottom: '#4a4652', hair: '#a5a096', ...o });
  add('kl-butler-otis', '320 242', 'えいがでは、しつじのなまえがオーチスになっている', `
    ${bg(242, '#a9bfae')}<path d="${[20, 60, 100, 140, 180, 220, 260, 300].map(x => `M${x} 0V130`).join('')}" stroke="#9bb3a1" stroke-width="8"/><path d="M0 130H320V182H0Z" fill="#dfe0cf"/><path d="M0 128H320V134H0ZM0 176H320V183H0Z" fill="#c4c7b0"/><path d="M0 183H320V242H0Z" fill="#8a5a44"/><path d="M20 236L52 192H226L258 236Z" fill="#a84c39"/><path d="M34 230L58 196H220L244 230Z" stroke="#e5b844" stroke-width="2.500" fill="none"/>
    <path d="M14 52h46v58h-46z" fill="#c4972c"/><path d="M19 57h36v48h-36z" fill="#cfe3ea"/><path d="M19 105V90l12 -14l9 11l6 -5l9 12v11z" fill="#6f9c80"/>
    ${ent(256, 183, 76, 118, 0, '', { d: ['#c4972c', '#dcb347', '#9a7420'] })}<path d="M224 80h26v90h-26zM262 80h26v90h-26z" fill="#9a7420" opacity=".35"/><path d="M232 48a24 24 0 0 1 48 0z" fill="#fbeecb"/><path d="M256 48l-13 -13" stroke="#a84c39" stroke-width="3" stroke-linecap="round"/><path d="M232 48a24 24 0 0 1 48 0" stroke="#74848c" stroke-width="4" fill="none"/>
    ${shadow(122, 212, 30, 4)}${butler(122, 210, 2.75, { arm: arms('#36343c', '#fffdf8', [[-6, -21], [-13, -17], [-19, -22]], [[6, -21], [9.5, -14], [6, -9]]) })}<path d="M42 145H98L90 151H50Z" fill="#dfe6e8"/><path d="M42 145H98L96 147H44Z" fill="#aab6bc"/><path d="M62 128h16v11q0 6 -8 6t-8 -6z" fill="${WHITE}"/><path d="M78 131q7 0 6 5t-7 4" stroke="${WHITE}" stroke-width="2.500" fill="none"/>
    ${tag(122, 20, 'しつじの なまえ', null, null, 14)}<rect x="85" y="35" width="76" height="28" rx="5" fill="#c4972c"/><rect x="88" y="38" width="70" height="22" rx="3" fill="${WHITE}"/>${B(123, 54.5, 'オーチス', '', 15)}<path d="M116 63h14l-7 8z" fill="#c4972c"/>
    ${tag(236, 201, 'エレベーターの', null, null, 13)}${tag(236, 223, 'かいしゃと おなじ', null, null, 13)}`);

  // ---------- つくりばなし ----------
  add('kl-fiction', '320 236', 'レオポルドというはつめいかは、ほんとうはいない。つくりばなし', `
    ${bg(236, '#4b3f55')}<path d="M130 236L52 20H268L190 236Z" fill="#fbeecb" opacity=".07"/><path d="M34 14H286V160H34Z" fill="#2f2836"/><path d="M40 20H280V154H40Z" fill="#f1dfc0"/><path d="M40 154V104h22V154ZM160 154V128h30V112h26V124h28V108h36V154Z" fill="#dcc09a"/><path d="M40 138H280V154H40Z" fill="#c6a67c"/>
    <path d="M0 0H36Q38 90 20 176H0ZM320 0H284Q282 90 300 176H320Z" fill="#a84c39"/><path d="M10 0Q12 90 4 176M24 0Q26 90 12 176M310 0Q308 90 316 176M296 0Q294 90 308 176" stroke="#8a3a2c" stroke-width="4" fill="none"/>
    <g opacity=".5">${gent(100, 150, 2.1, { hat: true })}</g>${B(152, 88, '？', '#7d6aa8', 42)}
    ${tag(220, 62, 'ほんとうは', null, null, 14)}${tag(220, 90, 'いない ひと', null, null, 15)}
    <path d="M0 236V196Q160 180 320 196V236Z" fill="#33293b"/>${[[36, 0.95, '#6a98bd'], [90, 0.85, '#e09d62'], [230, 0.9, '#5f9f7f'], [284, 0.95, '#c9634e']].map(([x, s, c], i) => `${person(x, 236, 1.6 * s, { top: c, legs: false, arm: ' ', long: i % 2 > 0 })}<path d="M${x - 14 * s} ${n1(236 - 48 * s)}Q${x - 16 * s} ${n1(236 - 66 * s)} ${x} ${n1(236 - 66 * s)}T${x + 14 * s} ${n1(236 - 48 * s)}Q${x + 14 * s} ${n1(236 - 37 * s)} ${x} ${n1(236 - 36 * s)}T${x - 14 * s} ${n1(236 - 48 * s)}Z" fill="${i % 2 ? '#6b4a38' : '#5a4334'}"/>`).join('')}<path d="M10 236V218Q10 210 18 210H54Q62 210 62 218V236ZM66 236V218Q66 210 74 210H108Q116 210 116 218V236ZM204 236V218Q204 210 212 210H248Q256 210 256 218V236ZM258 236V218Q258 210 266 210H302Q310 210 310 218V236Z" fill="#8a3a2c"/>
    ${tag(160, 176, 'えいがの つくりばなし', null, null, 14.5)}`);

  // ---------- えいがと れきしの ねんだい ----------
  {
    const col = (x, w, c, yr, l, pic, on) => `<path d="M${x} 0h${w}v196h${-w}z" fill="${c}"/><g transform="translate(${x} 0)">${pic}</g>${on ? `<rect x="${x + w / 2 - 24}" y="106" width="48" height="24" rx="12" fill="${on}"/>` : ''}${B(x + w / 2, 124, yr, on ? WHITE : '#a3472f', 16)}${l.map((s, i) => T(x + w / 2, 148 + i * 17, s, 11.6, '', 'middle', 700)).join('')}`;
    const sh = (w, p, c = '#6f7e88') => `<path d="M0 0h${w}v104h${-w}z" fill="${c}"/>${p}`;
    add('kate-leopold-vs-history', '320 246', 'えいがのぶたいの1876ねんには、オーチスのあんぜんなエレベーターはもうあった。えいがのレオポルドはつくりばなしのじんぶつ', `
      ${col(0, 64, '#e8d8b6', '1852', ['オーチスの', 'あんぜん', 'そうち'], sh(64, `${post(5, 0, 104, 8)}${post(57, 0, 104, 8)}${teeth(9, 4, 12, 1, 8, 6)}${teeth(53, 4, 12, -1, 8, 6)}${hemp('M31 0V20', 3)}<path d="M13 48Q31 40 49 48" stroke="#d0533f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M31 44V54" stroke="#48555c" stroke-width="4"/><path d="M15 53h32v5h-32zM16 58h4v30h-4zM42 58h4v30h-4zM13 86h36v6h-36z" fill="#8a6449"/>${crate(22, 86, 18)}`, '#cfa983'))}
      ${col(64, 54, '#dfe0cc', '1857', ['ひとを', 'のせ', 'はじめる'], sh(54, `<path d="M26 0V34" stroke="#2c3337" stroke-width="3"/><path d="M4 0h4v104h-4zM44 0h4v104h-4z" fill="#98a5ac"/><rect x="10" y="34" width="32" height="56" rx="3" fill="#b0713f"/><rect x="13" y="37" width="26" height="48" fill="#fbeecb"/>${person(26, 85, 1, { top: '#6a98bd', long: true })}`))}
      ${col(118, 62, '#e8d8b6', '1861', ['オーチスが', 'なくなる'], sh(62, `<path d="M10 14h40v50h-40z" fill="#b08a4a"/><path d="M14 18h32v42h-32z" fill="#e8dfca"/>${clip('kate-leopold-vs-history-a', 14, 18, 32, 42, `${gent(16, 57, 1.05, { top: OTI, beard: true })}`)}<path d="M0 82h62v22h-62z" fill="#8a6449"/><path d="M0 82h62v4h-62z" fill="#a97f5f"/><path d="M30 83v-8M22 83l3 -8M38 83l-3 -8" stroke="#5f9f7f" stroke-width="2.500"/><path d="M23 73h0M37 73h0M30 71h0" stroke="${WHITE}" stroke-width="10" stroke-linecap="round"/><path d="M23 73h0M37 73h0M30 71h0" stroke="#e5b844" stroke-width="3.500" stroke-linecap="round"/>`, '#b9c4bd'))}
      ${col(180, 62, '#dacfe8', '1876', ['えいがの', 'ぶたい'], sh(62, `<g transform="translate(-7 0)"><path d="M8 0h60v104h-60z" fill="#f1dfc0"/><path d="M8 88h60v16h-60z" fill="#c6a67c"/><path d="M10 4V104M66 4V104" stroke="#8d7bb0" stroke-width="4" stroke-dasharray="6 6"/>${gent(38, 96, 1.55, { hat: true })}</g>`, '#4b3f55'), PUR)}
      ${col(242, 78, '#e8d8b6', '1880', ['でんきの', 'エレベーター'], sh(78, `<g transform="translate(4 0)"><path d="M6 0h5v104h-5zM59 0h5v104h-5z" fill="#98a5ac"/><path d="M35 0V38" stroke="#2c3337" stroke-width="3"/><circle cx="35" cy="14" r="12" fill="#36424a"/><circle cx="35" cy="14" r="9" fill="#c9634e"/><path d="M37 6l-7 9h4l-2 7l8 -10h-5z" fill="#fbe08a"/><rect x="17" y="40" width="36" height="52" rx="3" fill="#d9995f"/><rect x="20" y="43" width="30" height="44" fill="#fbeecb"/>${person(35, 87, 0.95, { top: '#e5b844' })}</g>`))}
      <path d="M0 196H320V246H0Z" fill="#6b5a86"/>${B(160, 217, 'えいがの ころには もう エレベーターが あった', WHITE, 12.8)}${B(160, 237, 'えいがの レオポルドは つくりばなし', WHITE, 12.8)}`);
  }

  // ---------- もじった おはなし ----------
  add('kl-parody', '320 226', 'エレベーターのちちのなまえをしつじにつけた、れきしをもじったおはなし', `
    ${bg(226, '#a97f5f')}<path d="M0 34H320M0 92H320M0 150H320M0 206H320" stroke="#98704f" stroke-width="2"/><path d="M10 28Q84 10 160 26Q236 10 310 28V186Q236 170 160 186Q84 170 10 186Z" fill="#2a2924" opacity=".2" transform="translate(4 7)"/><path d="M8 26H312V188H8Z" fill="#7d4a3a"/><path d="M14 22Q90 8 160 24V182Q90 166 14 180Z" fill="#f6ead0"/><path d="M306 22Q230 8 160 24V182Q230 166 306 180Z" fill="#efdfc0"/><path d="M160 24V182Q148 175 138 173V19Q150 20 160 24Z" fill="#d8c49e" opacity=".7"/>
    <path d="M42 26h72v90h-72z" fill="#b08a4a"/><path d="M47 31h62v80h-62z" fill="#cfd8cb"/>${clip('kl-parody-a', 47, 31, 62, 80, `${gent(31, 112, 2.05, { top: OTI, beard: true })}`)}
    <path d="M204 26h88v90h-88z" fill="#3b3344"/><path d="M209 32V112M287 32V112" stroke="${WHITE}" stroke-width="5" stroke-dasharray="6 6"/><path d="M215 31h66v80h-66z" fill="#cdbfe0"/>${clip('kl-parody-b', 215, 31, 66, 80, `${butler(33, 112, 2.05)}`)}
    ${going(124, 72, 196, 72, '#d9753f', 10)}
    ${B(78, 136, 'ほんものの', '', 13)}${B(78, 156, 'オーチス', '', 16)}${B(244, 136, 'えいがの', '', 13)}${B(244, 156, 'しつじの なまえ', '', 14.5)}
    ${B(160, 213, 'れきしを もじった おはなし', WHITE, 15.5)}`);

  // ---------- あさの ロープ ----------
  add('elev-hemp-rope-snap', '320 232', 'むかしはあさのロープで、よくきれて、おちることがあった', `
    ${brick(0, 320, 0, 196)}<path d="M92 0H228V196H92Z" fill="#6b5446"/><path d="M92 0H104V196H92Z" fill="#574338"/>${post(96, 0, 196)}${post(224, 0, 196)}<path d="M80 6H240V18H80Z" fill="#8a6449"/><path d="M80 6H240V10H80Z" fill="#a97f5f"/>${wheel(160, 22, 15)}
    ${hemp('M160 36V58', 7)}<path d="M158 56l-8 11M160 57l-1 13M162 56l8 10M156 56l-13 5" stroke="#f1e2bd" stroke-width="2.200" stroke-linecap="round"/><path d="M160 118Q166 104 157 96" stroke="#f1e2bd" stroke-width="7" fill="none"/><path d="M157 97l-9 -8M157 97l-1 -12M158 97l7 -9" stroke="#f1e2bd" stroke-width="2.200" stroke-linecap="round"/>
    <path d="M112 118h96v8h-96z" fill="#a97b55"/><path d="M116 126h8v52h-8zM196 126h8v52h-8z" fill="#a97b55"/><path d="M108 176h104v9h-104z" fill="#8a6449"/><path d="M108 176h104v3h-104z" fill="#c9966b"/>${crate(130, 176, 28)}${barrel(180, 176, 1.05)}
    ${arrow(62, 176, 180, 62, '#d0533f', 11)}${arrow(258, 176, 180, 62, '#d0533f', 11)}${tag(262, 52, 'よく きれた', 170, 62, 13.5)}
    ${C(232, 196, '#ecd9b6', 'あさの ロープ（1830〜1840ねんだい）', 13.5)}`);

  // ---------- ワイヤーロープ ----------
  {
    const strand = (d, w) => `<path d="${d}" stroke="#5d6c75" stroke-width="${w}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#aab6bc" stroke-width="${w * 0.7}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#e6ecee" stroke-width="${w * 0.22}" fill="none" stroke-linecap="round"/>`;
    add('elev-wire-rope', '320 232', 'はりがねをよりあわせたワイヤーロープでじょうぶになった。でもきれたらおちることはかわらない', `
      ${bg(232, '#d9c8a8')}<path d="M0 0H186V186H0Z" fill="#a97f5f"/><path d="M0 44H186M0 92H186M0 140H186" stroke="#96704f" stroke-width="2"/>
      ${[['M92 96Q76 118 34 128'], ['M94 96Q84 134 62 158'], ['M98 96Q96 136 94 170'], ['M102 96Q110 134 128 158'], ['M104 96Q122 118 158 126']].map(([d]) => strand(d, 11)).join('')}
      <path d="M78 0H118V96Q98 110 78 96Z" fill="#74848c"/><path d="${[-1, 0, 1, 2, 3, 4].map(i => `M80 ${22 + i * 19}L116 ${2 + i * 19}`).join('')}" stroke="#aab6bc" stroke-width="12" stroke-linecap="round"/><path d="${[-1, 0, 1, 2, 3, 4].map(i => `M82 ${17.5 + i * 19}L110 ${2 + i * 19}`).join('')}" stroke="#e6ecee" stroke-width="2.600" stroke-linecap="round"/>
      ${shaft(196, 114, 0, 186)}<path d="M253 0V24" stroke="#c3cdd1" stroke-width="5"/><path d="M253 24l-6 9M253 24v12M253 24l6 9M253 82l-6 -9M253 82v-12M253 82l6 -9" stroke="#c3cdd1" stroke-width="1.800" stroke-linecap="round"/><path d="M253 82V100" stroke="#c3cdd1" stroke-width="5"/>${cage(229, 108, 48, 52)}${arrow(292, 158, 180, 40, '#e0776a', 8)}<path d="M186 0h4v186h-4z" fill="${WHITE}"/>
      ${B(94, 205, 'はりがねを よりあわせる', '', 13.5)}${B(94, 224, '（1852ねん〜）', '', 13)}${B(253, 205, 'でも きれたら', '', 13.5)}${B(253, 224, 'おちる', '', 15)}`);
  }

  // ---------- ベッドの こうじょう ----------
  {
    const bed = (x, y) => `<path d="M${x} ${y - 30}v30M${x + 58} ${y - 22}v22" stroke="#5d6c75" stroke-width="4" stroke-linecap="round"/><path d="M${x} ${y - 28}h7v14h-7zM${x + 4} ${y - 14}h52v7h-52z" fill="#8d9ca4"/><path d="M${x + 4} ${y - 21}h52v8h-52z" fill="${WHITE}"/><path d="M${x + 22} ${y - 22}h34v10h-34z" fill="#6a98bd"/><rect x="${x + 5}" y="${y - 26}" width="14" height="7" rx="3" fill="#e9e2d2"/>`;
    add('otis-bed-factory', '320 240', 'オーチスはベッドのこうじょうで、おもいきかいをうえのかいへあげるしょうこうきがひつようになった', `
      ${bg(240, '#cfe3ea')}${cloud(40, 22, 0.7)}<path d="M4 52L58 22V52L112 22V52L166 22V52L220 22V52L274 22V52L316 28V212H4Z" fill="#a8604c"/><path d="M58 22V52L112 22V52L166 22V52L220 22V52L274 22V52L316 28V52H4Z" fill="#8f5040"/><path d="M12 56H308V122H12Z" fill="#f3e0bc"/><path d="M12 132H308V204H12Z" fill="#ecd3a6"/><path d="M4 122H316V132H4Z" fill="#8a6449"/><path d="M0 204H320V240H0Z" fill="#a9906c"/><path d="M0 204H320V209H0Z" fill="#8a6f50"/>
      <path d="M26 68h26v30h-26zM150 68h26v30h-26zM22 142h24v24h-24z" fill="#b9d8e2"/><path d="M39 68v30M26 83h26M163 68v30M150 83h26M34 142v24" stroke="#fbf3dd" stroke-width="2.500"/>
      <path d="M208 56H292V204H208Z" fill="#7b6455"/>${post(212, 56, 204, 8)}${post(288, 56, 204, 8)}<path d="M204 56H296V63H204Z" fill="#6b4c38"/>${hemp('M250 74V140', 5)}${wheel(250, 70, 10)}<path d="M220 194h60v7h-60z" fill="#a97b55"/><path d="M222 140h56v6h-56zM222 146h5v50h-5zM273 146h5v50h-5z" fill="#a97b55"/>
      <path d="M231 176h36v18h-36z" fill="#48555c"/><path d="M231 176h36v5h-36z" fill="#74848c"/><circle cx="240" cy="170" r="12" fill="#5d6c75"/><circle cx="240" cy="170" r="7" fill="#98a5ac"/><path d="M252 158h11v19h-11z" fill="#c9634e"/><path d="M252 158h4v19h-4z" fill="#e08a72"/>${arrow(268, 84, 0, 44, '#f0b27a', 8)}
      ${bed(60, 204)}${bed(126, 204)}${gent(94, 122, 1.25, { top: OTI, beard: true })}${gent(186, 204, 1.35, { top: '#6a98bd', bottom: '#5a5f70' })}
      ${tag(108, 38, 'ベッドの こうじょう', null, null, 14.5)}${tag(108, 154, 'ベッド', 104, 186, 13)}${tag(146, 104, 'オーチス', 102, 108, 12)}${B(160, 229, 'おもい きかいを うえへ', '', 14.5)}`);
  }

  // ---------- ばねは とじて いる ----------
  add('otis-spring-closed', '320 240', 'ふだんはだいのおもさでロープがひっぱられ、ばねはとじている', `
    ${brick(0, 320, 0, 240, '#8f7362', '#7e6353', 30)}${post(18, 0, 240, 24)}${post(302, 0, 240, 24)}${teeth(30, 0, 12, 1, 20, 18)}${teeth(290, 0, 12, -1, 20, 18)}
    ${hemp('M160 0V48', 9)}<path d="M150 44h20v16h-20z" fill="#48555c"/><path d="M152 46h6v12h-6z" fill="#74848c"/>
    <path d="M154 58h12v52h-12z" fill="#5d6c75"/><path d="M154 58h4v52h-4z" fill="#8d9ca4"/><path d="M78 102Q104 58 160 58T242 102" stroke="#3f6688" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M78 100Q104 55 160 55T242 100" stroke="#6a98bd" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M108 82Q130 71 160 71T212 82" stroke="#4f7fa8" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M66 110H254V124H66Z" fill="#a97b55"/><path d="M66 110H254V115H66Z" fill="#d0a176"/><path d="M74 124h14v88h-14zM232 124h14v88h-14z" fill="#94683f"/><path d="M60 210H260V226H60Z" fill="#8a6449"/><path d="M60 210H260V215H60Z" fill="#c9966b"/>${crate(100, 210, 48)}${barrel(204, 210, 1.7)}
    ${arrow(160, 202, 180, 66, '#e09d62', 11)}${tag(160, 146, 'だいの おもさ', null, null, 14)}${tag(248, 34, 'ばねは とじて いる', 208, 74, 13)}${tag(76, 28, 'ひっぱられる', 156, 28, 13)}`);

  // ---------- ブレーキは いらない ----------
  add('otis-no-brake-needed', '320 236', 'おちはじめたらじどうでとまるので、ひとがブレーキをかけなくてよい', `
    ${brick(0, 320, 0, 236, '#d3b592', '#c4a37d', 26)}<path d="M18 0H200V200H18Z" fill="#a98a74"/>${post(22, 0, 200)}${post(196, 0, 200)}${teeth(28, 2, 18, 1, 11, 10)}${teeth(190, 2, 18, -1, 11, 10)}
    <path d="M109 0V20" stroke="#f1e2bd" stroke-width="5"/><path d="M109 18l-6 10M109 18v13M109 18l6 9" stroke="#f1e2bd" stroke-width="2" stroke-linecap="round"/><path d="M36 62Q109 48 182 62" stroke="#d0533f" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M109 55V72" stroke="#48555c" stroke-width="6"/><path d="M50 70h118v8h-118z" fill="#a97b55"/><path d="M50 70h118v3h-118z" fill="#d0a176"/><path d="M54 78h7v100h-7zM157 78h7v100h-7z" fill="#94683f"/><path d="M46 176h126v10h-126z" fill="#8a6449"/><path d="M46 176h126v4h-126z" fill="#c9966b"/>
    ${gent(92, 176, 1.95, { top: '#6a98bd', bottom: '#5a5f70', mouth: 'M-2.500 -27.800Q0 -24.800 2.500 -27.800', arm: arms('#6a98bd', '#f3cfae', [[-6, -21], [-13, -25], [-14, -34]], [[6, -21], [13, -25], [14, -34]]) })}<path d="M130 170h22v7h-22z" fill="#48555c"/><path d="M141 172L149 136" stroke="#5d6c75" stroke-width="5" stroke-linecap="round"/><circle cx="149.500" cy="134" r="5.500" fill="#36424a"/>${ng(143, 154, 10)}
    <path d="M36 50l-4 -9M182 50l4 -9M45 46l1 -8M173 46l-1 -8" stroke="#fbe08a" stroke-width="3.500" stroke-linecap="round"/>
    ${tag(260, 58, 'じどうで', 180, 61, 14)}${B(260, 94, 'とまる', '', 20)}${ok(260, 122, 13)}<path d="M0 200H320V236H0Z" fill="#7d5a42"/>${B(160, 223, 'ブレーキは いらない', WHITE, 15.5)}`);

  // ---------- みんなの まえで ----------
  add('otis-demo', '320 262', 'オーチスはたかくあがったエレベーターにのって、ロープをきらせた。エレベーターはおちずにとまった', `
    ${bg(262, '#cfe3ea')}<path d="M0 92Q160 -70 320 92V210H0Z" fill="#e4eff0"/><path d="M0 92Q160 -70 320 92M40 210V58M80 210V31M240 210V31M280 210V58M0 92H320M0 146H320M0 118H320" stroke="#a9c6cc" stroke-width="3" fill="none"/><path d="M0 178H320V262H0Z" fill="#c9ab7e"/>
    <g transform="translate(-14 0)">${post(98, 14, 208, 11)}${post(222, 14, 208, 11)}${teeth(103.5, 24, 18, 1, 10, 8)}${teeth(216.5, 24, 18, -1, 10, 8)}<path d="M84 8H236V20H84Z" fill="#8a6449"/><path d="M84 8H236V12H84Z" fill="#a97f5f"/>${wheel(160, 22, 9)}
    <path d="M160 30V38" stroke="#b99a5e" stroke-width="4.500"/><path d="M160 36l-5 8M160 36v10M160 36l5 7M160 58l-4 -6M160 58l4 -7" stroke="#b99a5e" stroke-width="2" stroke-linecap="round"/><path d="M160 57V66" stroke="#b99a5e" stroke-width="4.500"/><path d="M109 72Q160 60 211 72" stroke="#d0533f" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M160 66V78" stroke="#48555c" stroke-width="5"/><path d="M116 77h88v6h-88z" fill="#a97b55"/><path d="M118 83h6v72h-6zM196 83h6v72h-6z" fill="#94683f"/><path d="M112 153h96v9h-96z" fill="#8a6449"/><path d="M112 153h96v3h-96z" fill="#c9966b"/>
    ${gent(158, 153, 1.55, { top: OTI, beard: true, mouth: '', arm: arms(OTI, '#f3cfae', [[-6, -21], [-10, -14], [-6, -10]], [[6, -21], [13, -25], [17, -33]]) })}<g transform="translate(186 98) rotate(24) scale(1.200)"><path d="M-6 0L-7 -13H7L6 0Z" fill="#36343c"/><path d="M-11 0H11" stroke="#36343c" stroke-width="2.600" stroke-linecap="round"/><path d="M-6 -3H6" stroke="#8a7f92" stroke-width="2.200"/></g></g>
    ${[[24, 222, 1.35, '#6a98bd', 1], [66, 232, 1.45, '#a893d3', 0], [262, 232, 1.45, '#c9634e', 1], [300, 222, 1.35, '#5f9f7f', 0], [108, 246, 1.3, '#e09d62', 0], [212, 246, 1.3, '#4f7fa8', 0], [160, 250, 1.3, '#b98a9a', 1]].map(([x, y, s, c, l], i) => at(x, y, s, `<ellipse rx="11" ry="2" fill="#2a2924" opacity=".14"/><path d="M-3 -13V-1.500M3 -13V-1.500" stroke="#4a4652" stroke-width="4.500" stroke-linecap="round"/><path d="M-6 -21L-9 -13M6 -21L${i % 3 ? '9 -13' : '12 -30'}" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/><path d="M-5 -24H5Q7 -23 7 -12H-7Q-7 -23 -5 -24Z" fill="${c}"/><path d="${l ? 'M-9 -32A9 9 0 0 1 9 -32L8.500 -19H-8.500Z' : 'M-9 -32A9 9 0 0 1 9 -32A9 9 0 0 1 -9 -32Z'}" fill="${i % 2 ? '#6b4a38' : '#4a3a34'}"/>`)).join('')}
    ${tag(264, 44, 'ロープを きれ！', null, null, 11.8)}${tag(264, 70, 'でも おちない', null, null, 12)}${tag(42, 150, 'わあ！', null, null, 13)}${tag(280, 150, 'すごい！', null, null, 13)}${tag(46, 116, 'オーチス', 134, 116, 12)}`);

  // ---------- だい1ごう ----------
  {
    const fl = [30, 64, 98, 132, 166];
    add('otis-first-store', '320 238', '1857ねん、ニューヨークのひゃっかてんに、ひとがのるあんぜんエレベーターのだい1ごうがついた', `
      ${bg(238, '#cfe3ea')}<path d="M0 200V96H36V70H60V200ZM250 200V84H284V108H320V200Z" fill="#c9a58c"/><path d="M8 110h8v14h-8zM22 110h8v14h-8zM8 140h8v14h-8zM22 140h8v14h-8zM292 122h8v14h-8zM306 122h8v14h-8zM292 150h8v14h-8z" fill="#eedcc0"/><path d="M0 200H320V238H0Z" fill="#9c8a74"/><path d="M0 200H320V206H0Z" fill="#c9bda6"/>
      <path d="M38 24H246V200H38Z" fill="#dccba6"/><path d="M30 14H254V24H30Z" fill="#b89f73"/><path d="M34 24H250V29H34Z" fill="#a08a60"/>
      ${fl.map((y, i) => `<path d="M46 ${y}H168V${y + 28}H46Z" fill="${i % 2 ? '#f3e2c2' : '#f9edd0'}"/><path d="M46 ${y + 28}H238V${y + 34}H46Z" fill="#b08f64"/><path d="M52 ${y + 22}h50v6h-50z" fill="#8a6449"/>`).join('')}<path d="${fl.map(y => `M56 ${y + 22}l-2 -9h8l-2 9zM68 ${y + 22}v-5q-3 -1 -3 -6h8q0 5 -3 6v5z`).join('')}" fill="#7fb4c8"/><path d="${fl.map(y => `M80 ${y + 22}q-3 -9 2 -12h6q5 3 2 12zM94 ${y + 22}h7l1 -7h-9z`).join('')}" fill="#aab6bc"/>
      <path d="M176 30H230V194H176Z" fill="#6b5a50"/><path d="M180 30h4v164h-4zM222 30h4v164h-4z" fill="#98a5ac"/><path d="M203 30V96" stroke="#2c3337" stroke-width="3.500"/><rect x="186" y="94" width="34" height="40" rx="3" fill="#b0713f"/><rect x="189" y="97" width="28" height="32" fill="#fbeecb"/>${gent(203, 129, 0.68, { top: '#4f7fa8', hat: true })}${arrow(203, 146, 0, 28, '#f0b27a', 6)}
      ${person(128, 92, 0.66, { top: '#c9634e', long: true })}${person(146, 160, 0.66, { top: '#5f9f7f' })}${person(120, 194, 0.66, { top: '#a893d3', long: true })}${gent(36, 214, 0.95, { hat: true, top: '#5a5f70' })}${person(272, 214, 0.95, { top: '#c9634e', bottom: '#8a4a5a', long: true })}
      ${tag(273, 58, 'だい1ごう', 217, 100, 13)}${B(160, 228, 'ひゃっかてん（1857ねん）', WHITE, 15)}`);
  }

  // ---------- とっきょ ----------
  add('otis-patent-1861', '320 236', 'とっきょがおりたのは1861ねん1がつ15にち。オーチスはそのやく3かげつごの4がつ8にちになくなった', `
    ${bg(236, '#93a59c')}<path d="M0 60H320V64H0Z" fill="#83958c"/><path d="M0 186H320V236H0Z" fill="#7d5a42"/><path d="M0 186H320V192H0Z" fill="#a97f5f"/>
    <path d="M22 14H166V210H22Z" fill="${INK}" opacity=".18"/><path d="M18 10H148L162 24V206H18Z" fill="#f6ead0"/><path d="M148 10V24H162Z" fill="#d8c49e"/><path d="M25 17H142M25 199H155M25 17V199M155 30V199" stroke="#c9ad75" stroke-width="2"/>
    ${B(90, 42, 'とっきょ', '', 20)}${B(90, 65, '1861ねん', '', 15)}${B(90, 85, '1がつ 15にち', '', 14)}
    <path d="M58 96v88M122 96v88" stroke="#5d6c75" stroke-width="5"/><path d="M61 98l6 0l-6 9l6 0l-6 9l6 0l-6 9l6 0l-6 9l6 0l-6 9l6 0l-6 9l6 0l-6 9M119 98l-6 0l6 9l-6 0l6 9l-6 0l6 9l-6 0l6 9l-6 0l6 9l-6 0l6 9l-6 0l6 9" stroke="#5d6c75" stroke-width="1.800" fill="none"/><path d="M90 96V122M68 128Q90 116 112 128M90 122V132M72 132h36v42h-36zM68 176h44" stroke="#5d6c75" stroke-width="2.800" fill="none"/><path d="M32 112h16M32 122h16M32 132h16M32 142h12" stroke="#bfae8c" stroke-width="2.500"/><path d="M130 182l-3 20l9 -5l9 5l-3 -20z" fill="#a84c39"/><circle cx="136" cy="176" r="13" fill="#c9634e"/><circle cx="136" cy="176" r="8" fill="#e08a72"/>
    ${going(170, 78, 196, 78, '#e5c07a', 7)}
    <path d="M206 72H282V170H206Z" fill="#7d6034"/><path d="M206 72H278V166H206Z" fill="#b08a4a"/><path d="M213 79H271V160H213Z" fill="#dfe3d6"/>${clip('otis-patent-1861-a', 213, 79, 58, 81, `${gent(29, 114, 2.05, { top: OTI, beard: true })}`)}<path d="M222 170h44l6 18h-56z" fill="#8a6c3a"/>
    <path d="M294 172q-8 -14 -10 -22M296 172v-28M298 172q8 -14 10 -20" stroke="#5f9f7f" stroke-width="3" fill="none"/><path d="M284 148h0M296 141h0M308 150h0" stroke="${WHITE}" stroke-width="14" stroke-linecap="round"/><path d="M284 148h0M296 141h0M308 150h0" stroke="#e5b844" stroke-width="5" stroke-linecap="round"/><path d="M286 168h20l-3 20h-14z" fill="#6a98bd"/><path d="M286 168h7l1 20h-5z" fill="#8fb4d2"/>
    ${tag(244, 22, 'やく 3かげつご', null, null, 13.5)}${tag(244, 48, '4がつ 8にち', null, null, 13.5)}${B(244, 214, 'オーチスが なくなる', WHITE, 14)}`);

  // ---------- はやすぎる ----------
  add('elev-overspeed-question', '320 240', 'ロープはきれていなくても、かごがはやくなりすぎることがある', `
    ${bg(240, '#c9d2cf')}<path d="M0 0H90V200H0ZM230 0H320V200H230Z" fill="#e8dcc4"/><path d="M0 62H90V70H0ZM0 134H90V142H0ZM230 62H320V70H230ZM230 134H320V142H230Z" fill="#b9936a"/>${plant(24, 134)}${plant(300, 62)}<path d="M82 14h8v48h-8zM82 86h8v48h-8zM82 154h8v46h-8zM230 14h8v48h-8zM230 86h8v48h-8zM230 154h8v46h-8z" fill="#8d9ca4"/>
    ${shaft(90, 140, 0, 200)}<path d="M155 0V108M160 0V108M165 0V108" stroke="#23282c" stroke-width="2.600"/><path d="M122 30V92M136 48V96M184 48V96M198 30V92M129 14V26M191 14V26" stroke="#e8eef0" stroke-width="4" stroke-linecap="round" opacity=".75"/>
    ${cage(124, 114, 72, 68, `${person(145, 171, 1.18, { top: '#6a98bd', bottom: '#5a5f70', mouth: 'M-1.500 -26.800a1.500 1.700 0 1 0 3 0a1.500 1.700 0 1 0 -3 0' })}${person(175, 171, 1, { top: '#e5b844', long: true, mouth: 'M-1.500 -26.800a1.500 1.700 0 1 0 3 0a1.500 1.700 0 1 0 -3 0' })}`)}
    ${arrow(212, 180, 180, 60, '#e0776a', 9)}${arrow(108, 180, 180, 60, '#e0776a', 9)}
    ${tag(48, 38, 'ロープ', 155, 60, 13)}${C(240, 200, '#a98960', 'ロープは きれて いないけど はやすぎる！', 13.8, WHITE)}`);

  // ---------- ちょうそくき ----------
  add('elev-governor', '320 252', 'ちょうそくきは、かごといっしょにまわるくるまのえんしんりょくで、はやすぎるのをみつけて、かごをとめる', `
    ${bg(252, '#7b8992')}<path d="M0 0H12V252H0ZM308 0H320V252H308Z" fill="#a9a08c"/><path d="M12 118H172V126H12Z" fill="#4d5a62"/><path d="M12 118H172V121H12Z" fill="#98a5ac"/>
    <path d="M190 0h12v216h-12zM290 0h12v216h-12z" fill="#48555c"/><path d="M190 0h5v216h-5zM290 0h5v216h-5z" fill="#c3cdd1"/>
    <path d="M27 62V216M133 62V216" stroke="#e8d3a5" stroke-width="3.500"/><path d="M133 176H206" stroke="#36424a" stroke-width="6"/><circle cx="133" cy="176" r="5" fill="#36424a"/>
    <path d="M62 118l10 -40h16l10 40z" fill="#5d6c75"/><circle cx="80" cy="62" r="54" fill="#36424a"/><circle cx="80" cy="62" r="49" fill="#aab6bc"/><circle cx="77" cy="59" r="43" fill="#cfd8db"/><path d="M80 62L48 42M80 62L112 82" stroke="#5d6c75" stroke-width="7" stroke-linecap="round"/><circle cx="48" cy="42" r="12" fill="#a84c39"/><circle cx="46" cy="40" r="8" fill="#d0705a"/><circle cx="112" cy="82" r="12" fill="#a84c39"/><circle cx="110" cy="80" r="8" fill="#d0705a"/><circle cx="80" cy="62" r="7" fill="#36424a"/>
    <path d="M62 27A39 39 0 0 1 112 41" stroke="#d9753f" stroke-width="5.500" fill="none" stroke-linecap="round"/><path d="M119 51l-14 -6l11 -9z" fill="#d9753f"/>
    <path d="M246 0V80" stroke="#23282c" stroke-width="4"/>${cage(206, 88, 80, 96, `${person(232, 173, 1.45, { top: '#6a98bd', bottom: '#5a5f70' })}${person(263, 173, 1.2, { top: '#e5b844', long: true })}`)}<path d="M204 184h84v7h-84z" fill="#36424a"/><path d="M203 189h13v24h-7l-6 -20zM289 189h-13v24h7l6 -20z" fill="#d0533f"/>
    <path d="M0 226H320V252H0Z" fill="#d8c39a"/>${tag(80, 140, 'はやく まわると', null, null, 13)}${tag(80, 163, 'おもりが ひらく', null, null, 13)}${tag(161, 102, 'かご', 208, 110, 13)}${B(160, 244, 'ひじょうどめで とめる', '', 14.5)}${tag(84, 202, 'ひじょうどめ', 207, 200, 13)}`);

  // ---------- レールを はさむ ----------
  add('elev-safety-gear-ceramic', '320 236', 'ひじょうどめは、レールをはさんでかごをとめる。はさむぶひんにセラミックをつかうものもある', `
    ${bg(236, '#66757e')}<path d="M0 0H320V56H0Z" fill="#c47f45"/><path d="M0 0H320V10H0Z" fill="#d9995f"/><path d="M0 48H320V60H0Z" fill="#8f5a33"/><path d="M138 0H182V236H138Z" fill="#46545d"/>
    <path d="M118 0H138V236H118ZM182 0H202V236H182Z" fill="#56656e" opacity="0"/><path d="M148 0H172V236H148Z" fill="#aab6bc"/><path d="M148 0H156V236H148Z" fill="#e3e9eb"/><path d="M168 0H172V236H168Z" fill="#7d8b93"/>
    <path d="M40 60H124L112 190H40ZM280 60H196L208 190H280Z" fill="#36424a"/><path d="M40 60H124L123 68H40ZM280 60H196L197 68H280Z" fill="#74848c"/><circle cx="58" cy="82" r="6" fill="#8d9ca4"/><circle cx="58" cy="168" r="6" fill="#8d9ca4"/><circle cx="262" cy="82" r="6" fill="#8d9ca4"/><circle cx="262" cy="168" r="6" fill="#8d9ca4"/>
    <path d="M124 78H136V182H114ZM196 78H184V182H206Z" fill="#a84c39"/><path d="M124 78H129L121 182H114ZM196 78H191L199 182H206Z" fill="#d0705a"/><path d="M136 78H148V182H136ZM172 78H184V182H172Z" fill="#f2ede0"/><path d="M136 104H148M136 130H148M136 156H148M172 104H184M172 130H184M172 156H184" stroke="#c9bfa6" stroke-width="2"/><path d="M144 78H148V182H144ZM180 78H184V182H180Z" fill="#d8cfba"/>
    <path d="M142 190l-8 10M178 190l8 10M146 196l-2 12M174 196l2 12" stroke="#fbe08a" stroke-width="3.500" stroke-linecap="round"/>${going(68, 126, 108, 126, '#f0b27a', 11)}${going(252, 126, 212, 126, '#f0b27a', 11)}
    ${tag(56, 30, 'かご', null, null, 14)}${tag(238, 214, 'レール', 164, 214, 14)}${tag(70, 100, 'はさむ', null, null, 14)}${tag(262, 30, 'セラミックも', 179, 92, 13)}`);
})();
