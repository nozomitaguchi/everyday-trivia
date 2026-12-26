// 場面の図：にじ（かずと しゅるい）と、かぜ
(() => {
  const { INK, WHITE, T, num, arrow, next, bg, shadow, cloud, tree, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const tag = (cx, cy, s, tx, ty, size = 12) => {
    const w = [...s].reduce((n, c) => n + (c === ' ' ? 0.3 : /\d/.test(c) ? 0.62 : 1), 0) * size + 15, l = tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${INK}" stroke-width="1.3"/><circle cx="${tx}" cy="${ty}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`;
    return `<g class="lb">${l}<rect x="${f1(cx - w / 2)}" y="${cy - 10}" width="${f1(w)}" height="20" rx="10" fill="${WHITE}"/>${T(cx, f1(cy + size * 0.36), s, size)}</g>`;
  };
  const RB = ['#d9604f', '#ec9f55', '#f1cd59', '#6cb585', '#5f9fd0', '#8b7cc4'];
  const R7 = [...RB.slice(0, 5), '#4a69a8', RB[5]];
  const PALE = ['#e4a79b', '#edc7a0', '#f0dfa6', '#aed0ba', '#b4cde2', '#c5bee0'];
  const FOG = ['#ecc3ba', '#f8efeb', '#fffdf8', '#fffdf8', '#f5f9fb', '#bdd5e8'];
  const REDS = ['#b93c30', '#cb4c39', '#d65f43', '#e07652', '#e68c65', '#e9a078'];
  const sky = (id, h, a, b) => `<defs><linearGradient id="${id}-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="320" height="${h}" fill="url(#${id}-s)"/>`;
  const hill = (y, h, a = '#a5cf90', b = '#8cbf78') => `<path d="M0 ${y}Q80 ${y - 10} 170 ${y - 2}T320 ${y - 6}V${h}H0Z" fill="${a}"/><path d="M0 ${y + 14}Q110 ${y + 4} 200 ${y + 12}T320 ${y + 8}V${h}H0Z" fill="${b}"/>`;
  // にじ。(cx, cy) が半円のまんなか、r がいちばん外がわ。sx でななめから見た形になる
  const bow = (cx, cy, r, w, cols = RB, o = 1, sx = 1) => `<g fill="none"${o < 1 ? ` opacity="${o}"` : ''} stroke-width="${f1(w + 0.5)}" transform="translate(${cx} ${cy})${sx < 1 ? ` scale(${sx} 1)` : ''}">${cols.map((c, i) => { const q = f1(r - (i + 0.5) * w); return `<path d="M${-q} 0A${q} ${q} 0 0 1 ${q} 0" stroke="${c}"/>`; }).join('')}</g>`;
  const ring = (cx, cy, r, w, cols = RB, o = 1) => `<g fill="none" opacity="${o}" stroke-width="${f1(w + 0.5)}">${cols.map((c, i) => `<circle cx="${cx}" cy="${cy}" r="${f1(r - (i + 0.5) * w)}" stroke="${c}"/>`).join('')}</g>`;
  const line = (d, c, w = 2.6, more = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
  const rain = (l, c = '#5f97c4', w = 2.2, n = 11) => line(l.map(([x, y]) => `M${x} ${y}l-3 ${n}`).join(''), c, w);
  // 水のつぶ
  const ball = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#a9d3e6"/>${r > 2.5 ? `<path d="M${f1(x + r * 0.62)} ${f1(y - r * 0.78)}A${r} ${r} 0 1 1 ${f1(x - r * 0.78)} ${f1(y + r * 0.62)}Q${f1(x + r * 0.5)} ${f1(y + r * 0.62)} ${f1(x + r * 0.62)} ${f1(y - r * 0.78)}Z" fill="#5f9cc0" opacity=".6"/><ellipse cx="${f1(x - r * 0.4)}" cy="${f1(y - r * 0.48)}" rx="${f1(r * 0.24)}" ry="${f1(r * 0.13)}" transform="rotate(-38 ${f1(x - r * 0.4)} ${f1(y - r * 0.48)})" fill="#fff"/>` : ''}`;
  // きりの帯
  const mist = (y, h, o = 0.6, c = '#eef2f3') => `<path d="M0 ${y}Q40 ${y - 9} 84 ${y}T170 ${y - 2}T250 ${y}T320 ${y - 4}V${y + h}Q270 ${y + h + 8} 220 ${y + h}T120 ${y + h}T0 ${y + h}Z" fill="${c}" opacity="${o}"/>`;
  const stars = d => line(d, '#eef0f6', 2.2);
  const moon = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r * 1.7}" fill="#f1dd96" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r}" fill="#f3e3a6"/><g fill="#dcc377"><circle cx="${f1(x - r * 0.35)}" cy="${f1(y - r * 0.2)}" r="${f1(r * 0.24)}"/><circle cx="${f1(x + r * 0.3)}" cy="${f1(y + r * 0.35)}" r="${f1(r * 0.18)}"/><circle cx="${f1(x + r * 0.35)}" cy="${f1(y - r * 0.4)}" r="${f1(r * 0.12)}"/></g>`;
  const glow = (x, y, r, c = '#f2cf6b') => `<circle cx="${x}" cy="${y}" r="${f1(r * 1.6)}" fill="${c}" opacity=".3"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const ok = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="#4f9a72"/><path d="M${x - 4} ${y}l3 3.500l5 -6.500" stroke="#fff" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ng = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="#c9634e"/><path d="M${x - 3.5} ${y - 3.5}l7 7M${x + 3.5} ${y - 3.5}l-7 7" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/>`;
  const pane = (id, x, y, w, h, body) => `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/></clipPath><g clip-path="url(#${id})">${body}</g>`;
  const trace = (cx, cy, r, b, k, n = 1.333) => {
    const refr = (d, N, e) => { const c = -(d[0] * N[0] + d[1] * N[1]), q = e * c - Math.sqrt(1 - e * e * (1 - c * c)); return [e * d[0] + q * N[0], e * d[1] + q * N[1]]; };
    let p = [-Math.sqrt(1 - b * b), -b], d = refr([1, 0], p, 1 / n);
    const pts = [p];
    for (let i = 0; i <= k; i++) {
      const t = -2 * (p[0] * d[0] + p[1] * d[1]); p = [p[0] + t * d[0], p[1] + t * d[1]]; pts.push(p);
      if (i < k) { const m = 2 * (d[0] * p[0] + d[1] * p[1]); d = [d[0] - m * p[0], d[1] - m * p[1]]; }
    }
    return { pts: pts.map(q => [f1(cx + q[0] * r), f1(cy + q[1] * r)]), d: refr(d, [-p[0], -p[1]], n) };
  };
  // うしろすがた
  const rear = (x, y, s, o = {}) => {
    const { top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', robe = false, l = [-8.6, -13], r = [8.6, -13], extra = '' } = o;
    return `<g transform="translate(${x} ${y}) scale(${s})">${robe ? `<path d="M-5 -24H5Q8 -22 9 -2Q0 1 -9 -2Q-8 -22 -5 -24Z" fill="${top}"/>` : `<path d="M-5.600 -14H5.600L5 -1H.8L0 -10L-.8 -1H-5Z" fill="${bottom}"/><path d="M-4.800 -1h3M1.800 -1h3" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/>`}<path d="M-5.500 -21.500L${l[0]} ${l[1]}M5.500 -21.500L${r[0]} ${r[1]}" stroke="${top}" stroke-width="4" stroke-linecap="round"/><circle cx="${l[0]}" cy="${l[1]}" r="1.900" fill="#f3cfae"/><circle cx="${r[0]}" cy="${r[1]}" r="1.900" fill="#f3cfae"/><circle cy="-31" r="8.400" fill="#f3cfae"/><path d="M-8.900 -30C-9.800 -37.500 -5.500 -41 0 -41S9.800 -37.500 8.900 -30C8.400 -26 4 -24.200 0 -24.200S-8.400 -26 -8.900 -30Z" fill="${hair}"/>${extra}</g>`;
  };
  // よこむきの人（右むき。dir=-1 で左むき）
  const side = (x, y, s, dir, top, { hair = '#5a4334', bottom = '#4f6f8c', tilt = 0, hand = [3, -12] } = {}) => `<g transform="translate(${x} ${y}) scale(${dir * s} ${s})"><path d="M-4 -14H4.200L3.600 -2H-3.400Z" fill="${bottom}"/><path d="M-3.600 -3H3.600Q7 -2.600 7 0H-3.600Z" fill="${INK}"/><path d="M-3.500 -24H3.500Q6 -22 6 -12.500Q0 -11 -5.500 -12.500Q-6 -22 -3.500 -24Z" fill="${top}"/><path d="M0 -20.500L${hand[0]} ${hand[1]}" stroke="${INK}" stroke-width="4.600" stroke-linecap="round" opacity=".18"/><path d="M0 -20.500L${hand[0]} ${hand[1]}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/><circle cx="${hand[0]}" cy="${hand[1]}" r="2" fill="#f3cfae"/><g transform="rotate(${-tilt} 0 -25)"><path d="M7.400 -33q4 2 .6 4z" fill="#f3cfae"/><circle cy="-31" r="8.400" fill="#f3cfae"/><path d="M6.500 -36.500C3 -42 -9 -42 -9.300 -31C-9.300 -26 -6 -23.300 -3 -23C-4 -27 -3.400 -29.500 -1.500 -31C-1.200 -34.500 3 -35 6.500 -36.500Z" fill="${hair}"/><circle cx="4.600" cy="-31" r="1.100" fill="${INK}"/><circle cx="2.800" cy="-27.800" r="1.600" fill="#e3aab2"/><path d="M4.600 -26.600q1.600 .8 2.600 -.4" stroke="${INK}" stroke-width=".9" fill="none" stroke-linecap="round"/></g></g>`;

  // ---------- にじは なんしょく ----------
  // クレヨン。(x, y) は下の左、w×h。lb は たてがきの なまえ
  const crayon = (x, y, w, h, c, lb = '') => `<path d="M${f1(x + w * 0.16)} ${y - h + w * 0.55}L${f1(x + w * 0.36)} ${y - h}H${f1(x + w * 0.64)}L${f1(x + w * 0.84)} ${y - h + w * 0.55}Z" fill="${c}"/><rect x="${x}" y="${y - h + w * 0.5}" width="${w}" height="${h - w * 0.5}" rx="${f1(w * 0.1)}" fill="${c}"/><path d="M${f1(x + w * 0.72)} ${y - h + w * 0.5}H${f1(x + w * 0.9)}Q${x + w} ${y - h + w * 0.5} ${x + w} ${y - h + w * 0.6}V${y}H${f1(x + w * 0.72)}Z" fill="#2a2924" opacity=".16"/>${lb ? `<rect x="${x + 5}" y="${y - h + w * 0.5 + 10}" width="${w - 10}" height="${h - w * 0.5 - 20}" rx="7" fill="${WHITE}"/><g class="lb">${[...lb].map((s, i) => T(x + w / 2, y - h / 2 + w * 0.25 - lb.length * 8 + 13 + i * 16, s, 14)).join('')}</g>` : `<path d="M${x} ${y - h + w * 0.5 + 7}h${w}M${x} ${y - 6}h${w}" stroke="${WHITE}" stroke-width="2" opacity=".6"/>`}`;
  add('rbw-seven-names', '320 240', 'いまのにほんでは、あか・だいだい・き・みどり・あお・あい・むらさきの7しょくとかんがえることがおおい', `${bg(240, '#cfa87c')}<path d="M0 60H320M0 206H320" stroke="#bd9468" stroke-width="2"/>
    <rect x="9" y="46" width="306" height="164" rx="12" fill="#2a2924" opacity=".14"/><rect x="6" y="40" width="308" height="164" rx="12" fill="#5f87a8"/><rect x="12" y="46" width="296" height="126" rx="7" fill="#3f6484"/><path d="M12 172H308V192Q308 198 302 198H18Q12 198 12 192Z" fill="#f3ead8"/>
    ${R7.map((c, i) => crayon(17 + i * 42, 170, 34, 118, c, ['あか', 'だいだい', 'き', 'みどり', 'あお', 'あい', 'むらさき'][i]) + T(34 + i * 42, 190, ['せき', 'とう', 'おう', 'りょく', 'せい', 'らん', 'し'][i], 13)).join('')}
    ${tag(160, 21, 'いまの にほんの 7しょく', null, null, 13)}${tag(160, 223, 'きしょうちょうは「7しょく（6しょく）」')}`);

  add('rbw-newton-music', '320 246', 'ニュートンは、いろのおびのはばをおんがくのおんかいとむすびつけるために7しょくにした。じぶんでは、いろがかぞえきれないことをしっていた', `${bg(246, '#dccbb2')}<path d="M0 0H320V8H0Z" fill="#b99b76"/><rect y="206" width="320" height="40" fill="#b08a62"/><rect y="202" width="320" height="5" fill="#8a6449"/>
    <defs><linearGradient id="rbw-newton-music-g">${R7.map((c, i) => `<stop offset="${f1(0.05 + i * 0.15)}" stop-color="${c}"/>`).join('')}</linearGradient></defs>
    ${R7.map((c, i) => { const x = 114 + i * 28, y = 186 - i * 13; return `<rect x="${x}" y="${y}" width="28.500" height="${206 - y}" fill="${c}"/><rect x="${x}" y="${y}" width="28.500" height="5" fill="#fff" opacity=".45"/><path d="M${x + 24} ${y + 5}h4.500V206h-4.500z" fill="#2a2924" opacity=".12"/><ellipse cx="${x + 11}" cy="${y - 6}" rx="5.500" ry="4" transform="rotate(-20 ${x + 11} ${y - 6})" fill="#4a3d35"/><path d="M${x + 16} ${y - 8}v-18q1 5 6 7" stroke="#4a3d35" stroke-width="2" fill="none" stroke-linecap="round"/>`; }).join('')}
    ${shadow(56, 207, 26, 4)}<g transform="translate(56 206) scale(1.9)"><path d="M-9 -35Q-14 -31 -12 -26Q-15 -22 -11 -17H11Q15 -22 12 -26Q14 -31 9 -35Z" fill="#a99f94"/><path d="M-4.600 -9H-.8L-1 -1.500H-4.400ZM.8 -9H4.600L4.400 -1.500H1Z" fill="#e8e2d4"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-5 -24H5Q7.500 -22 8.500 -6.500Q0 -5 -8.500 -6.500Q-7.500 -22 -5 -24Z" fill="#7d5a4c"/><path d="M2.500 -24H5Q7.500 -22 8.500 -6.500Q6 -6 4 -5.800Q4.500 -16 2.500 -24Z" fill="#664639"/><path d="M-5.500 -21L-9.500 -12M5.500 -21L14 -18" stroke="#664639" stroke-width="4.200" stroke-linecap="round"/><circle cx="-9.800" cy="-11" r="2" fill="#f3cfae"/><circle cx="15.200" cy="-17.800" r="2" fill="#f3cfae"/><circle cy="-31" r="8.400" fill="#f3cfae"/><path d="M-3 -23L0 -21.500L3 -23L2.400 -16L0 -17.500L-2.400 -16Z" fill="${WHITE}"/><path d="M-8.700 -29C-10 -37.500 -5.500 -42 0 -42S10 -37.500 8.700 -29C8 -34 4 -36 0 -39C-4 -36 -8 -34 -8.700 -29Z" fill="#c0b6aa"/><circle cx="-2" cy="-30.400" r="1" fill="${INK}"/><circle cx="4" cy="-30.400" r="1" fill="${INK}"/><circle cx="-5" cy="-28" r="1.500" fill="#e3aab2"/><circle cx="6" cy="-28" r="1.500" fill="#e3aab2"/><path d="M-1 -26.500Q1 -25.200 2.800 -26.500" stroke="${INK}" stroke-width=".9" fill="none" stroke-linecap="round"/></g>
    <circle cx="62" cy="114" r="4" fill="${WHITE}"/><circle cx="66" cy="102" r="6" fill="${WHITE}"/><rect x="8" y="34" width="172" height="60" rx="20" fill="${WHITE}"/><rect x="24" y="44" width="140" height="18" rx="5" fill="url(#rbw-newton-music-g)"/><g class="lb">${T(94, 82, 'ほんとうは かぞえきれない', 12)}</g>
    ${tag(244, 28, 'ニュートン 1704ねん', null, null, 13)}${tag(160, 226, 'おとの かいだんに あわせて 7つ', null, null, 13)}`);

  {
    const book = (cx, n) => `<rect x="${cx - 43}" y="17" width="94" height="132" rx="3" fill="#2a2924" opacity=".16"/><rect x="${cx - 46}" y="12" width="94" height="132" rx="3" fill="#4f6f8c"/><rect x="${cx - 46}" y="14" width="88" height="128" rx="2" fill="#f5ead0"/><path d="M${cx + 34} 14V142M${cx + 34} 32h8M${cx + 34} 62h8M${cx + 34} 94h8M${cx + 34} 124h8" stroke="#a98a63" stroke-width="1.500"/>${bow(cx - 6, 96, 37, 6.4, ['#b98f5c', '#ead2a2', '#b98f5c', '#ead2a2', '#b98f5c'].slice(0, n))}<path d="M${cx - 46} 97Q${cx - 24} 92 ${cx - 6} 96T${cx + 34} 94V100Q${cx + 10} 103 ${cx - 8} 101T${cx - 46} 103Z" fill="#8a7a69" opacity=".7"/>`;
    add('rbw-count-japan', '320 206', 'にほんでは、えどのなかごろのほんでは4しょく、えどのおわりごろのほんでは5しょく、むかしのおきなわでは2しょくとされた', `${bg(206, '#c4a274')}<path d="M0 154H320V206H0Z" fill="#b08d60"/><path d="M0 154H320" stroke="#9a784e" stroke-width="2"/>
      ${book(56, 4)}${book(160, 5)}
      <rect x="219" y="17" width="96" height="132" rx="10" fill="#2a2924" opacity=".16"/>${pane('rbw-count-japan-c', 216, 12, 96, 132, `<path d="M216 12h96v90h-96z" fill="#a9d6e6"/>${cloud(240, 32, 0.5)}${bow(264, 100, 40, 9, ['#cf5a4a', '#33322e'])}<path d="M216 92h96v24h-96z" fill="#4fa3b5"/><path d="M226 100h14M284 98h16M254 106h18" stroke="#bfe4e8" stroke-width="2" stroke-linecap="round"/><path d="M216 116Q250 104 312 112V144H216Z" fill="#efdcb2"/>`)}
      ${tag(50, 124, '4しょく', null, null, 14)}${tag(154, 124, '5しょく', null, null, 14)}${tag(264, 128, '2しょく', null, null, 14)}
      <g class="lb">${[[50, 'えどの', 'なかごろ'], [154, 'えどの', 'おわりごろ'], [264, 'むかしの', 'おきなわ']].map(([x, a, b]) => T(x, 175, a, 13.5) + T(x, 193, b, 13.5)).join('')}</g>`);
  }

  {
    const row = (y, name, miss, n) => `<path d="M10 ${y + 18}H310V${y + 23}H10Z" fill="#2a2924" opacity=".12"/><rect x="8" y="${y}" width="304" height="19" rx="2" fill="#dcb98a"/><rect x="8" y="${y}" width="304" height="4" rx="2" fill="#ecd0a6"/>${R7.map((c, i) => miss.includes(i) ? `<rect x="${18 + i * 32}" y="${y - 38}" width="24" height="36" rx="4" fill="#fff" opacity=".45"/><rect x="${18 + i * 32}" y="${y - 38}" width="24" height="36" rx="4" fill="none" stroke="#a08c78" stroke-width="1.500" stroke-dasharray="3 3"/>` : crayon(18 + i * 32, y, 24, 46, c)).join('')}<g class="lb">${T(18, y + 15, name, 12.5, '', 'start')}</g>${tag(277, y - 22, n + 'しょく', null, null, 14)}`;
    add('rbw-count-world', '320 222', 'いまのがいこくでは、アメリカとイギリスはあいをのぞいた6しょく、ドイツとロシアはだいだいとあいをのぞいた5しょくとかぞえる', `${bg(222, '#d5e0dc')}<path d="M0 0H320V222H0Z" fill="#cbd8d3" opacity=".5"/>${row(58, 'にほん', [], 7)}${row(128, 'アメリカ・イギリス', [5], 6)}${row(198, 'ドイツ・ロシア', [1, 5], 5)}`);
  }

  {
    const ask = (x, y, s) => `<path d="M${x - 4} ${y + 9}L${x} ${y + 17}L${x + 5} ${y + 9}Z" fill="${WHITE}"/>${tag(x, y, s, null, null, 14)}`;
    add('rbw-look-count', '320 236', 'にじがでたら、かぞくそれぞれが、なんしょくにみえるかをさきにいわずにかぞえて、みせあう。たいようはみない', `${sky('rbw-look-count', 236, '#7fa9c6', '#dbeaec')}${cloud(34, 34, 0.9, '#cbd8df')}${cloud(294, 46, 0.7, '#cbd8df')}
      ${bow(160, 178, 140, 8.4)}${hill(172, 236)}${tree(22, 180, 1)}${tree(298, 176, 0.9)}
      ${[[100, 26], [160, 18], [222, 26]].map(([x, r]) => shadow(x, 197, r, 4)).join('')}
      ${rear(100, 196, 1.3, { top: '#6a98bd', bottom: '#5a5f70' })}${rear(160, 196, 0.92, { top: '#e5b844', bottom: '#c9634e', hair: '#6b4a35' })}${rear(222, 196, 1.38, { top: '#5f9f7f', bottom: '#8a7a69', hair: '#3f3a36' })}
      ${ask(100, 120, '5？')}${ask(160, 136, '6？')}${ask(222, 118, '7？')}
      ${tag(86, 218, 'なんしょくに みえる？')}${tag(239, 218, 'おひさまは みない')}`);
  }

  // ---------- いろいろな にじ ----------
  {
    const W = [[8, 98], [111, 98], [214, 98], [8, 150], [162, 150]];
    const p = (i, y, h, body, icon, s) => { const [x, w] = W[i]; return pane('rbw-kinds-table-' + i, x, y, w, h, body) + `<circle cx="${x + 15}" cy="${y + 15}" r="12" fill="${WHITE}"/>${icon(x + 15, y + 15)}` + tag(x + w / 2, y + h - 15, s); };
    const land = (x, y, w, h, c) => `<path d="M${x} ${y}Q${x + w / 2} ${y - 7} ${x + w} ${y}V${y + h}H${x}Z" fill="${c}"/>`, r = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
    add('rbw-kinds-table', '320 242', 'みずのつぶのおおきさと、ひかりのもとで、にじがかわる。ふつうのにじ、しろいにじ、つきのにじ、あかいにじ、みずうみのうえのにじ', `${bg(242, '#d3dfe0')}
      ${p(0, 8, 110, r(8, 8, 98, 110, '#9fcbe2') + bow(57, 88, 42, 4.4) + land(8, 86, 98, 40, '#8cbf78'), (x, y) => drop(x, y, 6), 'ふつう')}
      ${p(1, 8, 110, r(111, 8, 98, 110, '#a9b7c0') + bow(160, 88, 42, 5, FOG) + land(111, 86, 98, 40, '#93a79a') + `<path d="M111 78q25 -8 50 0t48 0v12q-25 8 -50 0t-48 0z" fill="#e4eaeb" opacity=".6"/>`, (x, y) => line(`M${x - 5} ${y - 4}h.1M${x + 2} ${y - 6}h.1M${x + 6} ${y}h.1M${x - 1} ${y}h.1M${x - 6} ${y + 3}h.1M${x + 2} ${y + 6}h.1`, '#6a98bd', 2.6), 'しろい・きり')}
      ${p(2, 8, 110, r(214, 8, 98, 110, '#262d50') + stars('M250 18h.1M290 22h.1M304 44h.1M222 50h.1') + bow(263, 88, 42, 4.4, ['#dcd6c4', '#e6e0ce', '#e6e0ce', '#dcd9d0'], 0.85) + land(214, 86, 98, 40, '#2c4a49'), (x, y) => `<circle cx="${x}" cy="${y}" r="8" fill="#ecd388"/><circle cx="${x - 3}" cy="${y - 2}" r="2" fill="#d8bd6c"/><circle cx="${x + 3}" cy="${y + 3}" r="1.500" fill="#d8bd6c"/>`, 'つき・よる')}
      ${p(3, 124, 110, r(8, 124, 150, 110, '#eab08d') + bow(83, 206, 56, 6, REDS) + land(8, 202, 150, 40, '#7c7a5e'), (x, y) => `<path d="M${x - 7} ${y + 3}a7 7 0 0 1 14 0z" fill="#df6b45"/><path d="M${x - 9} ${y + 5}h18" stroke="#7c7a5e" stroke-width="2.400" stroke-linecap="round"/>`, 'あかい・ゆうがた')}
      ${p(4, 124, 110, r(162, 124, 150, 110, '#b4d8e4') + ring(237, 183, 49, 3.6, RB, 0.6) + bow(237, 207, 49, 3.6) + r(162, 195, 150, 40, '#5f9fc4') + line('M176 203h20M270 201h26M218 200h16', '#a9d3e6', 2), (x, y) => line(`M${x - 7} ${y - 6}L${x - 1} ${y + 3}L${x + 5} ${y - 5}`, '#e5a83c', 2.4) + line(`M${x - 8} ${y + 6}h16`, '#5f9fc4', 2.6), 'みずうみ')}`);
  }

  {
    const one = (i, cx, cols, w, balls, s) => pane('rbw-drop-size-' + i, cx - 49, 8, 98, 166, `<rect x="${cx - 49}" y="8" width="98" height="166" fill="${['#8fbdd6', '#a3c3d2', '#b3c1c8'][i]}"/>${bow(cx, 146, 45, w, cols)}<path d="M${cx - 49} 144Q${cx} 138 ${cx + 49} 144V174H${cx - 49}Z" fill="${['#8cbf78', '#90b981', '#93a99a'][i]}"/>`) + `<circle cx="${cx}" cy="50" r="33" fill="${WHITE}"/><circle cx="${cx}" cy="50" r="29.500" fill="#dcebee"/>${balls}<g class="lb">${T(cx, 163, s, 12)}</g>`;
    add('rbw-drop-size', '320 236', 'みずのつぶのおおきさで、どのいろがでるかと、いろのおびのはばがきまる。どのばあいも、むらさきがうちがわ、あかがそとがわ', `${bg(236, '#dfe3d6')}<path d="M0 182H320V236H0Z" fill="#c9d3bd"/>
      ${one(0, 57, RB, 3.4, ball(57, 50, 19), 'おおきい')}${one(1, 160, PALE, 4.6, ball(150, 42, 6) + ball(168, 48, 6) + ball(154, 62, 6), 'ちいさめ')}${one(2, 263, [...FOG.slice(0, 5), '#bcbce2'], 6.2, line('M248 42h.1M258 36h.1M269 41h.1M279 47h.1M252 54h.1M263 52h.1M273 59h.1M245 62h.1M259 66h.1M268 70h.1', '#5f9cc0', 2.6), 'とても ちいさい')}
      ${tag(160, 196, 'つぶで いろと はばが かわる', null, null, 13)}${tag(160, 220, 'どれも そとが あか、うちが むらさき')}`);
  }

  {
    const id = 'rbw-big-small';
    const um = (x, y, c, d) => `${line(`M${x + 13} ${y - 16}V${y - 58}`, '#6b5a4c', 2.4)}<path d="M${x - 20} ${y - 50}Q${x - 14} ${y - 74} ${x + 8} ${y - 75}Q${x + 32} ${y - 74} ${x + 36} ${y - 50}Q${x + 27} ${y - 55} ${x + 18} ${y - 50}Q${x + 8} ${y - 55} ${x - 2} ${y - 50}Q${x - 11} ${y - 55} ${x - 20} ${y - 50}Z" fill="${c}"/><path d="M${x + 8} ${y - 75}Q${x + 32} ${y - 74} ${x + 36} ${y - 50}Q${x + 27} ${y - 55} ${x + 18} ${y - 50}Q${x + 20} ${y - 66} ${x + 8} ${y - 75}Z" fill="${d}"/>`;
    add(id, '320 236', 'ちょっけいすうミリのおおきなあめつぶは、はばがせまくいろのこいにじ。ちいさいつぶほど、はばがひろくいろのうすいにじになる', `<defs><clipPath id="${id}-a"><path d="M0 0H158V236H0Z"/></clipPath><clipPath id="${id}-b"><path d="M162 0H320V236H162Z"/></clipPath></defs>${bg(236, '#eef2ee')}
      <g clip-path="url(#${id}-a)"><rect width="158" height="236" fill="#6f9dbb"/>${bow(79, 176, 69, 4.2)}<path d="M0 174Q80 164 158 172V236H0Z" fill="#7fb36d"/>${[[18, 58], [46, 78], [76, 56], [108, 74], [140, 58], [22, 104], [138, 100], [112, 108], [50, 112], [12, 148], [148, 142]].map(([x, y]) => ball(x, y, 5.5)).join('')}</g>
      <g clip-path="url(#${id}-b)"><rect x="162" width="158" height="236" fill="#b3c6cf"/>${bow(241, 176, 69, 8, PALE)}<path d="M162 172Q240 164 320 174V236H162Z" fill="#94b78c"/><path d="M162 160Q200 152 240 160T320 158V176Q280 184 240 176T162 178Z" fill="#e6eced" opacity=".55"/>${line([[172, 54], [186, 74], [200, 48], [216, 66], [232, 50], [250, 64], [264, 46], [280, 62], [296, 50], [310, 70], [176, 96], [306, 98], [192, 118], [290, 120], [224, 88], [258, 86], [241, 74], [170, 134], [312, 136]].map(([x, y]) => `M${x} ${y}h.1`).join(''), '#5f93b5', 3)}</g>
      ${shadow(72, 201, 20, 3)}${person(72, 200, 1.1, { top: '#e5b844', bottom: '#5a5f70', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L11.500 -16" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="12" cy="-16.500" r="1.900" fill="#f3cfae"/>' })}${um(72, 200, '#cf5a4a', '#b04235')}
      ${shadow(241, 201, 18, 3)}${person(241, 200, 1.1, { top: '#6a98bd', bottom: '#8a7a69', long: true, hair: '#6b4a35' })}
      ${tag(79, 21, 'おおきい あめつぶ', null, null, 13)}${tag(241, 21, 'ちいさい つぶ', null, null, 13)}${tag(79, 218, 'せまくて こい', null, null, 13)}${tag(241, 218, 'ひろくて うすい', null, null, 13)}`);
  }

  add('rbw-fog-drops', '320 220', 'きりのつぶは、あめつぶの10ぶんの1から1000ぶんの1ほどのおおきさで、ほとんどいつもちょっけい0.1ミリよりちいさい', `<defs><linearGradient id="rbw-fog-drops-s"><stop offset=".3" stop-color="#7ba3bd"/><stop offset=".62" stop-color="#c3cfd3"/></linearGradient></defs><rect width="320" height="220" fill="url(#rbw-fog-drops-s)"/>
    ${rain([[14, 22], [40, 40], [150, 24], [18, 88], [150, 130], [10, 140], [128, 18]], '#b9d6e4', 2.4, 13)}
    <g opacity=".45">${tree(196, 176, 2.1, '#7f9f94')}${tree(250, 172, 1.7, '#8aa79c')}${tree(300, 178, 2.3, '#7f9f94')}</g><path d="M0 172Q90 162 180 172T320 168V220H0Z" fill="#8fae90"/>${mist(150, 20, 0.6)}${mist(118, 10, 0.35)}
    ${ball(86, 88, 60)}
    <circle cx="238" cy="78" r="50" fill="${WHITE}"/><circle cx="238" cy="78" r="46" fill="#a8bdc7"/>${ball(222, 68, 6)}${ball(254, 58, 4)}${ball(248, 92, 5)}${ball(212, 94, 2.8)}${ball(232, 48, 2.6)}${[[264, 80, 1.8], [226, 106, 1.8], [238, 76, 1.4], [204, 74, 1.4], [262, 104, 1.2], [270, 68, 0.8], [242, 112, 0.9], [216, 52, 0.9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e2f1f7"/>`).join('')}
    ${tag(86, 166, 'あめつぶ', null, null, 13)}${tag(238, 142, 'きりの つぶ', null, null, 13)}${tag(238, 166, '0.1ミリより ちいさい')}${tag(160, 202, 'あめつぶの 10ぶんの1〜1000ぶんの1', null, null, 13)}`);

  add('rbw-fogbow', '320 226', 'きりのにじはしろいおびで、そとがわにうすくほそいあか、うちがわにうすくほそいあおがつくことがおおい。ふつうのにじよりはばがひろい', `${sky('rbw-fogbow', 226, '#8fa3b0', '#c2ced2')}<path d="M0 150L52 112L96 140L150 104L214 146L262 118L320 150V190H0Z" fill="#a3b3ba"/>${mist(128, 26, 0.45)}
    ${bow(160, 188, 138, 7.6, ['#e7b3a8', '#f5e6e0', '#fffdf8', '#fffdf8', '#fffdf8', '#e6eff5', '#a9c8e0'])}${hill(182, 226, '#9db59b', '#8aa78a')}<g opacity=".75">${tree(24, 190, 1.2, '#7b9c8a')}${tree(296, 186, 1, '#7b9c8a')}</g>${mist(168, 14, 0.5)}
    ${tag(70, 24, 'そとは うすい あか', 96, 70)}${tag(160, 134, 'うちは うすい あお', 160, 99.6)}${tag(160, 208, 'しろくて はばが ひろい', null, null, 13)}`);

  add('rbw-fogbow-morning', '320 236', 'たいようがひくいあさやゆうがたに、きりがはれていくときに、しろいにじがみられることがある', `${sky('rbw-fogbow-morning', 236, '#9fc0d2', '#f0dcc0')}<path d="M0 132L60 104L110 126L170 100L240 130L320 112V180H0Z" fill="#9db0b0"/>
    ${mist(84, 60, 0.4)}${bow(160, 178, 122, 6.8, FOG)}
    <path d="M0 162H320V236H0Z" fill="#a9be86"/><path d="M0 162H320V172H0Z" fill="#bccb98"/>${line('M20 182Q90 178 130 184M190 180Q250 176 304 182M14 200Q60 196 96 202', '#8fa970', 2.4)}
    <g opacity=".6">${tree(40, 168, 1.2, '#7f9f86')}${tree(66, 166, 0.9, '#8aa78e')}</g>${tree(226, 170, 1.2)}${mist(150, 12, 0.6)}
    <path d="M155 196L158 166H162L167 196Z" fill="#2a2924" opacity=".2"/>${rear(161, 197, 1.1, { top: '#c9634e', bottom: '#4f6f8c' })}
    <circle cx="282" cy="176" r="34" fill="${WHITE}"/><clipPath id="rbw-fogbow-morning-d"><circle cx="282" cy="176" r="31"/></clipPath><g clip-path="url(#rbw-fogbow-morning-d)"><path d="M248 142h70v70h-70z" fill="#f6dcb4"/>${glow(282, 178, 10)}<path d="M248 186Q282 181 318 186V212H248Z" fill="#8fa970"/></g>
    ${tag(236, 221, 'うしろに ひくい おひさま')}${tag(160, 24, 'あさ、きりが はれて いく とき', null, null, 13)}`);

  // ---------- つきの にじ ----------
  const NIGHT = ['#cfccc4', '#e4e0d2', '#f0ecdc', '#ece8da', '#dcdcda', '#c6cad4'];
  add('rbw-moonbow', '320 236', 'つきがあかるくてちへいせんにちかいと、つきのひかりでもよるのにじができる。まんなかはつきのはんたいのてん', `${sky('rbw-moonbow', 236, '#1d2547', '#46577f')}${stars('M20 26h.1M66 48h.1M110 22h.1M150 66h.1M186 40h.1M300 60h.1M286 22h.1M120 96h.1')}
    ${rain([[210, 78], [232, 66], [262, 60], [290, 74], [306, 100], [222, 112], [250, 100], [276, 118], [204, 146], [240, 146], [302, 146], [270, 158]], '#a9bcd4', 1.8, 9)}
    ${bow(248, 196, 122, 5.4, NIGHT, 0.85, 0.46)}
    <path d="M0 176H320V190H0Z" fill="#3a5a80"/><path d="M14 181h34M22 186h22" stroke="#e8d99c" stroke-width="2" stroke-linecap="round" opacity=".7"/><path d="M0 186Q90 178 180 184T320 184V236H0Z" fill="#35524f"/><path d="M0 206Q120 198 320 206V236H0Z" fill="#2c4644"/>
    ${moon(36, 128, 14)}<path d="M54 133.800L248 196" stroke="#f3e3a6" stroke-width="2" stroke-dasharray="5 5" stroke-linecap="round" fill="none"/><circle cx="248" cy="196" r="4.500" fill="#f3e3a6"/>
    ${side(132, 197, 1.2, 1, '#6a98bd')}
    ${tag(82, 96, 'ひくくて あかるい つき')}${tag(236, 24, 'つきの ひかりの にじ', null, null, 13)}${tag(166, 219, 'まんなかは、つきの はんたいの てん', 248, 196)}`);

  add('rbw-moonbow-eye', '320 236', 'つきのにじは、ひかりがよわくて、めのなかでいろをかんじるさいぼうがはたらかないので、しろっぽくみえる。ながいじかんシャッターをあけたしゃしんにはいろがうつる', `${sky('rbw-moonbow-eye', 236, '#1d2547', '#3f5078')}${stars('M16 60h.1M60 58h.1M200 30h.1M236 48h.1M276 26h.1M304 56h.1M186 62h.1')}
    <path d="M0 158L46 126L92 156L150 118L212 154L270 124L320 150V200H0Z" fill="#33466a"/>${bow(112, 178, 104, 5.6, NIGHT, 0.8)}<path d="M0 174Q90 164 180 172T320 168V236H0Z" fill="#35524f"/><path d="M0 200Q120 190 320 200V236H0Z" fill="#2c4644"/>
    ${rear(78, 200, 1.35, { top: '#c9634e', bottom: '#5a5f70' })}
    <path d="M246 184L214 236M246 184L278 236M246 184V236" stroke="#6f7680" stroke-width="5" stroke-linecap="round"/><path d="M222 104h30l6 10h-42z" fill="#4a4f58"/><rect x="182" y="110" width="128" height="78" rx="9" fill="#5b616b"/><path d="M182 178h128q0 10 -9 10H191q-9 0 -9 -10z" fill="#454a53"/><path d="M190 114h110" stroke="#7d8590" stroke-width="2.500" stroke-linecap="round"/><circle cx="298" cy="132" r="5" fill="#8d95a0"/><circle cx="298" cy="154" r="7" fill="#454a53"/><circle cx="298" cy="154" r="3" fill="#8d95a0"/>
    ${pane('rbw-moonbow-eye-c', 190, 118, 96, 60, `<path d="M190 118h96v60h-96z" fill="#27325a"/><path d="M196 128h.1M280 126h.1M268 124h.1" stroke="#fff" stroke-width="1.800" stroke-linecap="round"/><path d="M190 160L214 146L238 160L262 144L286 158V178H190Z" fill="#3f5078"/>${bow(238, 170, 43, 3.6)}<path d="M190 168q48 -6 96 0v10h-96z" fill="#3f5f59"/>`)}
    ${tag(86, 26, 'めで みると しろい', 96, 92, 13)}${tag(238, 82, 'しゃしんには いろ', 231, 134, 13)}`);

  add('rbw-moonbow-when', '320 240', 'つきのにじのじょうけん。まんげつにちかい、つきがひくい、よぞらがくらい、まえにあめつぶ', `${sky('rbw-moonbow-when', 240, '#171d3c', '#34436c')}${stars('M150 24h.1M176 60h.1M120 56h.1M306 26h.1M200 84h.1M20 60h.1M296 150h.1')}
    ${bow(62, 212, 126, 5.4, NIGHT, 0.75, 0.44)}<path d="M0 190Q80 180 170 186T320 182V240H0Z" fill="#3a5a4c"/><path d="M0 208Q120 198 320 206V240H0Z" fill="#2f4a40"/>
    ${[[26, 74], [52, 108], [22, 132], [82, 76], [94, 120], [58, 150], [106, 156], [28, 168], [110, 92]].map(([x, y]) => drop(x, y, 4.5, 0, '#8dbbd9')).join('')}
    <path d="M150 158L290 32A188 188 0 0 1 338 158Z" fill="#f3e3a6" opacity=".12"/>${line('M150 158L288 34M150 158H316', '#f3e3a6', 1.8, 'stroke-dasharray="5 5"')}${line('M206 158A56 56 0 0 0 191.600 120.500', '#f3e3a6', 2)}
    ${moon(286, 106, 17)}${side(150, 200, 1.35, -1, '#5f9f7f', { hair: '#6b4a35' })}
    ${ok(16, 24)}${tag(74, 24, 'そらが くらい')}${tag(214, 42, 'つきは 42どより ひくい', 246, 71.7)}${ok(184, 174)}${tag(255, 174, 'まんげつに ちかい', 284, 119)}${ok(16, 220)}${tag(81, 220, 'まえに あめつぶ')}${ok(196, 220)}${tag(260, 220, 'つきが ひくい')}`);

  // ---------- あかい にじ ----------
  add('rbw-red-bow', '320 236', 'たいようがちへいせんにちかいとき、ひかりはくうきのなかをながくとおってあかっぽくなる。そのひかりでにじができるとあかいにじになる', `${sky('rbw-red-bow', 236, '#c98d8f', '#f4cf9f')}<path d="M0 40Q50 30 96 40T190 36" stroke="#e3ab98" stroke-width="9" fill="none" stroke-linecap="round" opacity=".6"/>
    ${rain([[216, 76], [240, 58], [276, 62], [304, 76], [228, 122], [260, 112], [296, 118], [250, 150], [284, 150]], '#e9c6bd', 1.8, 9)}
    ${bow(256, 190, 124, 6.4, REDS, 1, 0.46)}
    <defs><linearGradient id="rbw-red-bow-g" gradientUnits="userSpaceOnUse" x1="50" y1="0" x2="222" y2="0"><stop offset="0" stop-color="#fbe9a8"/><stop offset=".45" stop-color="#f0a552"/><stop offset="1" stop-color="#cf4433"/></linearGradient></defs>
    <path d="M56 158L214 92M58 166L206 132" stroke="url(#rbw-red-bow-g)" stroke-width="5" stroke-linecap="round"/><path d="M224 88L210 86.500L215.500 99.500ZM216 129.700L202 126.500L205.500 139.500Z" fill="#cf4433"/>
    ${glow(34, 170, 19, '#ee8a4a')}<path d="M0 176Q80 170 170 174T320 172V236H0Z" fill="#9a8a62"/><path d="M0 194Q120 186 320 194V236H0Z" fill="#84785a"/>${tree(300, 184, 0.9, '#6f8060')}
    ${side(158, 200, 1.15, 1, '#6a98bd')}
    ${tag(64, 214, 'ひくい たいよう', 32, 166)}${tag(108, 74, 'くうきの なかを ながく とおる', 128, 127.9)}${tag(238, 24, 'あかばかりが めだつ', null, null, 13)}`);

  // ---------- みずうみの うえの にじ ----------
  add('rbw-reflection-bow', '320 264', 'しずかなみずうみのみずめんではねかえったひのひかりが、もうひとつのひかりのもとになり、ふつうのにじよりきゅうなアーチのはんしゃこうができる。ちへいせんのところでふつうのにじとつながる', `${sky('rbw-reflection-bow', 264, '#7fa9c6', '#dbeaec')}${cloud(292, 30, 0.8, '#cbd8df')}
    ${ring(160, 120, 98, 4.4, RB, 0.62)}${bow(160, 178, 98, 4.4)}
    <path d="M0 149H320V188H0Z" fill="#5f9fc4"/><path d="M0 149H320V153H0Z" fill="#8cc1d6"/>${line('M24 166h34M110 162h24M196 170h36M270 162h28M70 178h26M140 176h30', '#a9d3e6', 2)}<path d="M0 150Q14 138 34 143T58 150ZM262 150Q286 136 320 142V150Z" fill="#6fa27c"/>
    <path d="M0 188H320V264H0Z" fill="#f3e2bd"/><path d="M0 186H320V190H0Z" fill="${WHITE}"/><path d="M0 232H320V264H0Z" fill="#5f9fc4"/><path d="M0 232H320V236H0Z" fill="#8cc1d6"/>
    ${glow(26, 212, 9, '#efbb45')}${line('M42 214L140 232L236 214.400', '#e5a02c', 3.6)}<path d="M246 212.500L233 208.500L235.500 221Z" fill="#e5a02c"/>${[[260, 206], [276, 216], [290, 202], [302, 218], [274, 198]].map(([x, y]) => drop(x, y, 4.5)).join('')}
    ${tag(56, 24, 'きゅうな アーチ', 97, 51)}${tag(160, 135, 'ふつうの にじ', 160, 92)}${tag(160, 249, 'みずめんで はねかえった ひかり')}`);

  add('rbw-reflected-bow', '320 240', 'みずめんにさかさまのにじがみえることがある。これはかがみのぞうではなく、そらのにじとはべつのあめつぶがつくっている', `${sky('rbw-reflected-bow', 240, '#86adc8', '#dfecec')}${cloud(160, 26, 0.9, '#cbd8df')}
    ${bow(160, 142, 100, 5.2)}<path d="M0 124L40 98L84 122L240 124L286 94L320 116V130H0Z" fill="#7fa58c"/><path d="M0 126H320V240H0Z" fill="#5f9fc4"/><path d="M0 126H320V131H0Z" fill="#8cc1d6"/>
    <clipPath id="rbw-reflected-bow-c"><path d="M0 131H320V240H0Z"/></clipPath><g clip-path="url(#rbw-reflected-bow-c)">${ring(160, 110, 100, 5.2, RB, 0.6)}</g>${line('M112 154h22M186 150h26M146 176h30M20 168h26M276 172h26M88 196h20M214 198h26', '#b9dcea', 2)}
    ${line('M280 66L236 88', INK, 1.6, 'stroke-dasharray="3 4"')}${line('M40 80L74 152', INK, 1.6, 'stroke-dasharray="3 4"')}<circle cx="284" cy="60" r="21" fill="${WHITE}"/><circle cx="284" cy="60" r="18" fill="#dcebee"/>${ball(284, 60, 11)}<circle cx="36" cy="66" r="21" fill="${WHITE}"/><circle cx="36" cy="66" r="18" fill="#dcebee"/>${ball(36, 66, 11)}
    ${tag(160, 104, 'そらの にじ', 160, 60)}${tag(160, 222, 'みずの なかの にじは べつの あめつぶから')}`);

  // ---------- たいようの がわ・まんまる ----------
  {
    const t = trace(254, 140, 36, 0.965, 3), e = t.pts[t.pts.length - 1], x = e[0] + t.d[0] * 22, y = e[1] + t.d[1] * 22;
    add('rbw-third-bow', '320 240', 'あめつぶのなかで3かいはねかえったひかりは、たいようのあるがわ、たいようからやく40どのところににじをつくる', `<defs><radialGradient id="rbw-third-bow-g" gradientUnits="userSpaceOnUse" cx="108" cy="118" r="190"><stop offset="0" stop-color="#fff3c8"/><stop offset=".22" stop-color="#f0dfb4"/><stop offset=".6" stop-color="#9fb4c0"/><stop offset="1" stop-color="#6f8ba0"/></radialGradient></defs><rect width="320" height="240" fill="url(#rbw-third-bow-g)"/>
      ${cloud(26, 54, 0.9, '#8fa3b0')}${cloud(30, 182, 1, '#8799a6')}
      ${ring(108, 118, 78, 2.7, RB, 0.6)}${glow(108, 118, 15, '#f3c84f')}${line('M108 118L159 67', INK, 1.8, 'stroke-dasharray="4 4"')}
      <path d="M0 206Q90 196 180 204T320 200V240H0Z" fill="#7f9f7a"/>
      <circle cx="254" cy="140" r="45" fill="${WHITE}"/><circle cx="254" cy="140" r="42" fill="#7ba3bd"/><circle cx="254" cy="140" r="36" fill="#b5dbea"/>${line(`M206 ${t.pts[0][1]}L${t.pts.map(p => p.join(' ')).join('L')}L${f1(x)} ${f1(y)}`, '#d9604f', 2.6)}<path transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(Math.atan2(t.d[1], t.d[0]) * 180 / Math.PI)})" d="M8 0L-2 5V-5Z" fill="#d9604f"/>${t.pts.slice(1, -1).map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.600" fill="#f1cd59"/>`).join('')}
      ${tag(108, 22, 'たいようの まわりの 3ばんめ')}${tag(212, 62, 'やく 40ど', 140, 86)}${tag(248, 200, '3かい はねかえる')}${tag(130, 224, '2011ねんに はじめて しゃしんに')}`);
  }

  add('rbw-full-circle', '320 240', 'ひこうきのようなたかいところからは、にじがまるごとのわにみえることがある', `${bg(240, '#e9e2d4')}<path d="M0 0H26Q14 120 26 240H0ZM320 0H294Q306 120 294 240H320Z" fill="#d8cfbd"/><rect x="38" y="6" width="244" height="196" rx="76" fill="#cfc5b2"/><rect x="42" y="8" width="236" height="188" rx="73" fill="${WHITE}"/>
    ${pane('rbw-full-circle-c', 50, 14, 220, 176, `<path d="M50 14h220v176H50z" fill="#6fa6c4"/><path d="M50 14h220v14H50z" fill="#cfe5ec"/><path d="M50 28h220v40H50z" fill="#86b8cf"/>${line('M70 60h26M210 50h30M84 112h18M226 128h26M70 150h28M200 176h24', '#b9dcea', 2)}<path d="M50 176Q60 150 92 158Q120 164 118 190H50Z" fill="#8cb981"/>${cloud(80, 44, 0.8)}${cloud(248, 72, 0.9)}${cloud(214, 172, 0.8)}<path d="M50 60" fill="none"/>${rain([[112, 40], [204, 36], [70, 92], [252, 104], [120, 180], [90, 130], [236, 150]], '#cfe5ee', 2, 9)}${ring(160, 102, 80, 5)}<path d="M270 128L196 184L212 188L270 164Z" fill="#dfe5e8"/><path d="M270 150L204 186L212 188L270 164Z" fill="#b7c3ca"/>`).replace('rx="12"', 'rx="66"')}
    ${rear(56, 262, 2, { top: '#e5b844', bottom: '#5a5f70' })}
    ${tag(160, 102, 'まるごとの わ')}${tag(202, 219, 'たかい ところから みると', null, null, 13)}`);

  add('rbw-look-kinds', '320 240', 'きりのあさや、ゆうがたのあめあがりに、たいようをせなかにしてまえのそらをみる。しろいアーチがないか、はばがひろいかをたしかめる。たいようはみない', `<defs><linearGradient id="rbw-look-kinds-s"><stop offset="0" stop-color="#f3dcb4"/><stop offset=".5" stop-color="#b9c9ce"/><stop offset="1" stop-color="#9fb0ba"/></linearGradient></defs><rect width="320" height="240" fill="url(#rbw-look-kinds-s)"/>
    ${glow(32, 136, 13)}${bow(246, 200, 142, 9, FOG, 1, 0.48)}
    <path d="M0 172Q80 164 170 172T320 168V240H0Z" fill="#a9be8c"/><g opacity=".6">${tree(214, 178, 1, '#7f9f86')}${tree(304, 178, 1.2, '#7f9f86')}</g><path d="M164 158Q210 150 250 158T320 156V178Q270 186 230 178T164 180Z" fill="#eef2f3" opacity=".6"/>
    <path d="M0 194H170V240H0Z" fill="#cbb595"/><path d="M0 194H170V199H0Z" fill="#e0cdb0"/><path d="M170 194V240H320V200Z" fill="#94ad78"/>${line('M4 172H166M4 184H166M8 172V194M40 172V194M72 172V194M104 172V194M136 172V194M164 170V194', '#8a6d52', 3)}${side(76, 197, 1.42, 1, '#6a98bd', { hair: '#3f3a36' })}${side(118, 197, 0.98, 1, '#e5b844', { bottom: '#c9634e', hair: '#6b4a35' })}
    ${ng(26, 104)}${tag(64, 104, 'みない')}${tag(118, 24, 'しろい？ はばが ひろい？', 214, 82, 13)}${tag(160, 221, 'あんぜんな ばしょから みる', null, null, 13)}`);

  // ---------- かぜ ----------
  // くうきの つぶ
  const air = (x, y, r = 8, c = '#8fc3dc') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${f1(x - r * 0.3)}" cy="${f1(y - r * 0.35)}" r="${f1(r * 0.42)}" fill="#fff" opacity=".45"/>${r > 6 ? `<path d="M${f1(x - r * 0.35)} ${y}v.1M${f1(x + r * 0.35)} ${y}v.1" stroke="${INK}" stroke-width="1.700" stroke-linecap="round"/><path d="M${x - 1.6} ${y + 2.8}q1.600 1.400 3.200 0" stroke="${INK}" stroke-width="1" fill="none" stroke-linecap="round"/>` : ''}`;
  // おなじ大きさの つぶを まとめて かく
  const airs = (l, r, c) => { const at = (dx, dy, k) => l.map(([x, y]) => `M${f1(x + dx)} ${f1(y + dy)}${k}`).join(''); return line(at(0, 0, 'h.1'), c, r * 2) + line(at(-r * 0.3, -r * 0.35, 'h.1'), '#fff', f1(r * 0.8), 'opacity=".45"') + line(l.map(([x, y]) => `M${f1(x - r * 0.35)} ${f1(y)}v.1m${f1(r * 0.7)} 0v.1`).join(''), INK, 1.7) + line(at(-1.6, 2.8, 'q1.600 1.400 3.200 0'), INK, 1); };
  add('wind-air-weight', '320 236', 'くうきの つぶは めに みえないが おもさが ある。うえに ある くうきの おもさが、したの くうきや じめんを おして いる', `${sky('wind-air-weight', 236, '#8dbbd3', '#dcebee')}${cloud(34, 34, 0.8)}${cloud(290, 52, 0.7)}
    <path d="M0 184Q80 176 170 182T320 180V236H0Z" fill="#8fbe7b"/><path d="M0 200H320V236H0Z" fill="#b99468"/><path d="M0 200H320V205H0Z" fill="#a5824f"/>${tree(28, 186, 1.2)}<path d="M268 154h40v30h-40z" fill="#f3e3c8"/><path d="M262 156L288 134L314 156Z" fill="#c9634e"/><path d="M288 134L314 156H300Z" fill="#a84b3b"/><path d="M282 166h12v18h-12z" fill="#8a6449"/>
    <rect x="98" y="0" width="124" height="186" fill="#fff" opacity=".28"/><path d="M98 0V186M222 0V186" stroke="#fff" stroke-width="2" stroke-dasharray="5 5" opacity=".9"/>
    ${[[118, 14], [172, 22], [206, 12], [142, 40], [196, 50], [112, 62], [162, 66], [132, 86], [184, 84], [210, 92], [110, 104], [154, 104], [178, 116], [204, 120], [128, 120], [108, 138], [212, 142], [190, 138], [130, 142], [108, 160], [126, 166], [194, 160], [212, 164], [108, 178], [212, 181], [192, 179], [128, 183]].map(([x, y]) => air(x, y, 5)).join('')}
    ${shadow(160, 189, 13, 3)}${person(160, 188, 1.05, { top: '#e5b844', bottom: '#4f6f8c' })}
    ${arrow(78, 168, 180, 108, '#4f7fa8', 12)}${arrow(242, 168, 180, 108, '#4f7fa8', 12)}
    ${tag(42, 100, 'おもさ', null, null, 13)}${tag(280, 100, 'おもさ', null, null, 13)}${tag(160, 219, 'うえの くうきが したを おす', null, null, 13)}`);

  add('wind-push', '320 224', 'ひだりは くうきの つぶが ぎゅうぎゅうで おす ちからが つよい。みぎは すいていて よわい。くうきは つよい ほうから よわい ほうへ おされて うごく。これが かぜ', `<defs><linearGradient id="wind-push-s"><stop offset=".25" stop-color="#8fb4cb"/><stop offset=".7" stop-color="#e3eff1"/></linearGradient></defs><rect width="320" height="224" fill="url(#wind-push-s)"/>
    <path d="M0 160Q80 154 170 160T320 156V224H0Z" fill="#9ac785"/><path d="M0 176Q120 168 320 176V224H0Z" fill="#8cbf78"/>
    ${[0, 1].map(k => airs([0, 1, 2, 3, 4, 5, 6].flatMap(r => [0, 1, 2, 3, 4, 5].filter(c => (c + r) % 2 === k).map(c => [14 + c * 20.5 + (r % 2) * 8 + ((c * 7 + r * 3) % 3) - 1, 18 + r * 21 + ((c * 5 + r) % 3)])), 9.8, k ? '#6fa9cc' : '#86bbd6')).join('')}
    ${airs([[218, 30], [292, 46], [250, 62], [226, 128], [282, 116], [306, 146]], 9.8, '#a5d0e2')}
    ${arrow(226, 90, 90, 84, '#3f77a8', 24)}<g class="lb">${T(172, 95.5, 'かぜ', 15, '#fff', 'middle', 700)}</g>
    ${tag(76, 180, 'ぎゅうぎゅう', null, null, 13.5)}${tag(76, 205, 'おす ちから つよい')}${tag(244, 180, 'すいている', null, null, 13.5)}${tag(244, 205, 'おす ちから よわい')}`);

  add('wind-up-down', '320 244', 'あたたかい くうきが のぼる ところは じめんを おす ちからが よわい。つめたい くうきが おりて くる ところは つよい。じめんの ちかくでは、おりて くる ほうから のぼる ほうへ かぜが ふく', `<defs><linearGradient id="wind-up-down-s"><stop offset=".3" stop-color="#f7dcba"/><stop offset=".68" stop-color="#bcd7e4"/></linearGradient></defs><rect width="320" height="244" fill="url(#wind-up-down-s)"/>
    <path d="M150 178L200 122L232 146L272 104L320 150V190H150Z" fill="#93aebd"/><path d="M272 104L256 121L266 126L274 121L284 127L291 122ZM200 122L190 133L200 137L211 130Z" fill="${WHITE}"/>
    <path d="M0 176H160Q200 170 320 174V244H0Z" fill="#86ab86"/><path d="M0 176H166Q150 190 162 206T146 244H0Z" fill="#e0ab74"/><path d="M0 176H166Q160 182 158 187H0Z" fill="#ecc191"/>
    <path d="M80 142q-6 -8 0 -16t0 -16M14 142q-6 -8 0 -16t0 -16M144 142q-6 -8 0 -16t0 -16" stroke="#e8894a" stroke-width="3" stroke-linecap="round" fill="none" opacity=".5"/>
    ${arrow(40, 42, 0, 82, '#d9704c', 13)}${arrow(120, 42, 0, 82, '#d9704c', 13)}${arrow(200, 132, 180, 82, '#4f86b8', 13)}${arrow(280, 132, 180, 82, '#4f86b8', 13)}
    ${arrow(44, 158, -90, 222, '#3f77a8', 18)}<g class="lb">${T(160, 163, 'かぜ', 14.5, '#fff', 'middle', 700)}</g>
    ${tag(80, 22, 'あたたかい くうき')}${tag(240, 22, 'つめたい くうき')}${tag(80, 84, 'のぼる', null, null, 13)}${tag(240, 84, 'おりる', null, null, 13)}${tag(80, 220, 'おす ちから よわい')}${tag(240, 220, 'おす ちから つよい')}`);

  {
    const th = (x, l, c) => `<rect x="${x - 7}" y="38" width="14" height="74" rx="7" fill="${WHITE}"/><circle cx="${x}" cy="112" r="11" fill="${WHITE}"/><circle cx="${x}" cy="112" r="7.500" fill="${c}"/><path d="M${x} 112V${l}" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M${x + 3} 50h3M${x + 3} 62h3M${x + 3} 74h3M${x + 3} 86h3" stroke="#a9b3b8" stroke-width="1.200"/>`;
    const two = (x, k) => `<path d="M${x} 24h48v124h-48z" fill="#f6d6b0"/><path d="M${x + 48} 24h48v124h-48z" fill="#bcd7e4"/><path d="M${x} 130h48v18h-48z" fill="#e0ab74"/><path d="M${x + 48} 130h48v18h-48z" fill="#86ab86"/>${k}`;
    add('wind-temp-chain', '320 204', 'きおんに ちがいが あると、くうきの おす ちからに ちがいが できて、かぜが ふく。3つの じゅんばん', `${bg(204, '#d3dfe0')}
      ${pane('wind-temp-chain-a', 6, 24, 96, 124, two(6, th(30, 54, '#d9604f') + th(78, 94, '#4f86b8')))}
      ${pane('wind-temp-chain-b', 112, 24, 96, 124, two(112, airs([[124, 48], [146, 76], [126, 108]], 7, '#e9a06c') + airs([0, 1, 2, 3, 4, 5].flatMap(r => [0, 1, 2].map(c => [169 + c * 15 + r % 2, 38 + r * 16.5])), 7, '#6fa9cc')))}
      ${pane('wind-temp-chain-c', 218, 24, 96, 124, two(218, `<path d="M288 132V46" stroke="#8a6246" stroke-width="4" stroke-linecap="round"/><circle cx="288" cy="44" r="3.500" fill="#e5b844"/><path d="M287 50C274 44 264 58 244 50L250 62L242 73C264 80 274 68 287 74Z" fill="#cf5a4a"/><path d="M287 62C274 56 264 70 250 62L242 73C264 80 274 68 287 74Z" fill="#b04235"/>${arrow(228, 100, -90, 74, '#3f77a8', 13)}`))}
      ${next(104, 86)}${next(210, 86)}${num(18, 24, 1)}${num(124, 24, 2)}${num(230, 24, 3)}
      <g class="lb">${[[54, 'きおんの', 'ちがい'], [160, 'おす ちからの', 'ちがい'], [266, 'かぜが', 'ふく']].map(([x, a, b]) => T(x, 172, a, 14) + T(x, 191, b, 14)).join('')}</g>`);
  }
})();
