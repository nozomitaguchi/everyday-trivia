// 場面の図 home205：こおり（ice- とける しくみの のこり、ice-hist- れきし）。いろと ひとは home188 と おなじ
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, drop, person, add } = window.AHA_SCENE;
  const HOT = '#d2553c', WARM = '#e8944a', COLD = '#4f8fc0', DARK = '#5d6c75', SK = '#f3cfae';
  const lb = s => `<g class="lb">${s}</g>`;
  const t = (x, y, s, size = 12, c = '', a = 'middle', w = '') => lb(T(x, y, s, size, c, a, w));
  const ln = (d, c, w, o = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o}/>`;
  const ar = (x1, y1, x2, y2, c, w = 4) => arrow(x2, y2, +(Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI + 90).toFixed(1), +(Math.hypot(x2 - x1, y2 - y1) - w * 0.7).toFixed(1), c, w * 1.7);
  const tri = (x, y, r, c = WHITE) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 -4.500L4 3H-4Z" fill="${c}"/>`;
  const snow = (x, y, r = 6, c = COLD) => ln([0, 60, 120].map(a => { const p = a * Math.PI / 180, u = r * Math.cos(p), v = r * Math.sin(p); return `M${(x - u).toFixed(1)} ${(y - v).toFixed(1)}L${(x + u).toFixed(1)} ${(y + v).toFixed(1)}`; }).join(''), c, 1.8);
  const arms = (top, l, skin = '#f3cfae') => l.map(([a, b, c, d]) => `<path d="M${a} ${b}L${c} ${d}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/><circle cx="${c}" cy="${d}" r="1.900" fill="${skin}"/>`).join('');
  const wup = (x, y, c = HOT, w = 3) => ln(`M${x} ${y}q-6 -4.500 0 -9t0 -9`, c, w);
  const blk = (x, y, w, h, d = 8) => `<path d="M${x} ${y - h}h${w}v${h}h${-w}z" fill="#b9dcec"/><path d="M${x} ${y - h}l${d} ${-d * .7}h${w}l${-d} ${d * .7}z" fill="#eef8fb"/><path d="M${x + w} ${y - h}l${d} ${-d * .7}v${h}l${-d} ${d * .7}z" fill="#86bbd6"/><path d="M${x + 5} ${y - h + 6}l${w * .22} ${h * .3}M${x + w * .45} ${y - h + 6}l${w * .1} ${h * .16}" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round"/>`;
  const ov = (x, y, s, svg) => `<g transform="translate(${x} ${y}) scale(${s})">${svg}</g>`;
  const man = (x, y, s, o) => person(x, y, s, { ...o, top: o.coat }) + ov(x, y, s, `${o.tails ? `<path d="M-7 -14L-8 -5.500H-1L0 -14L1 -5.500H8L7 -14Z" fill="${o.coat}"/>` : ''}<path d="M-3 -24H3L.8 -13H-.8Z" fill="${WHITE}"/><path d="M-3 -24L-1.500 -23L0 -17L-1.800 -14ZM3 -24L1.500 -23L0 -17L1.800 -14Z" fill="${o.lapel || '#2f3b47'}"/>${o.tie ? `<path d="M-1 -23.500h2l.6 6l-1.600 2l-1.600 -2z" fill="${o.tie}"/>` : ''}${o.beard ? `<path d="M-8.200 -31Q-8 -21.500 0 -20.500Q8 -21.500 8.200 -31Q6 -27 3 -26.500Q0 -25.500 -3 -26.500Q-6 -27 -8.200 -31Z" fill="${o.hair}"/><path d="M-3.500 -28Q0 -29.800 3.500 -28L0 -27.400Z" fill="${o.hair}"/>` : ''}${o.whisk ? `<path d="M-8.600 -34L-6.800 -33L-6.400 -26L-7.600 -27.500ZM8.600 -34L6.800 -33L6.400 -26L7.600 -27.500Z" fill="${o.hair}"/>` : ''}`);
  const kimono = (x, y, s, o) => ov(x, y, s, `<path d="M-5 -1.200h3.600M1.400 -1.200h3.600" stroke="${WHITE}" stroke-width="2.600" stroke-linecap="round"/><path d="M-7 -20L-6 -2H6L7 -20Z" fill="${o.top}"/>`) + person(x, y, s, { ...o, legs: false }) + ov(x, y, s, `<path d="M-2.800 -24L0 -19L2.800 -24" stroke="${WHITE}" stroke-width="1.300" fill="none"/>${o.ap ? `<path d="M-5 -22.500Q0 -17 5 -22.500L7.300 -18L6.800 -5H-6.800L-7.300 -18Z" fill="${WHITE}"/><path d="M-6.900 -13.500h13.800" stroke="#d9dcd6" stroke-width="1"/>` : `<path d="M-7.200 -17h14.400l-.2 4h-14z" fill="${o.obi || '#c9634e'}"/>`}<path d="M-6 -38Q-3 -44 0 -42.500Q3 -44 6 -38Z" fill="${o.hair || '#33302c'}"/>`);
  const hanten = (x, y, s, o = {}) => person(x, y, s, { hair: '#33302c', top: '#3f6788', bottom: '#4a4f58', ...o }) + ov(x, y, s, `<path d="M-7 -13L-7.800 -9H-1L-1.200 -24L-3.500 -24ZM7 -13L7.800 -9H1L1.200 -24L3.500 -24Z" fill="#3f6788"/><path d="M-3.500 -24L-1.200 -9M3.500 -24L1.200 -9" stroke="${WHITE}" stroke-width="1.200"/><path d="M-1.200 -24h2.400v12h-2.400z" fill="#e8e2d2"/><path d="M-8.600 -34.500Q0 -37.500 8.600 -34.500V-32.500Q0 -35.500 -8.600 -32.500Z" fill="${WHITE}"/>`);
  const mtop = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 -16h7L-25 0h-4zM30 -16h-7L25 0h4z" fill="#8d9ca4"/><rect x="-36" y="-108" width="72" height="96" rx="5" fill="#f4f5f0"/><path d="M27 -108h4q5 0 5 5v86q0 5 -5 5h-4z" fill="#cdd2cd"/><rect x="-28" y="-99" width="50" height="78" rx="3" fill="#e2e6e0"/><rect x="-26" y="-97" width="46" height="74" rx="3" fill="${WHITE}"/><path d="M12 -70v18" stroke="#87969c" stroke-width="4" stroke-linecap="round"/><path d="M-26 -88h5M-26 -34h5" stroke="#87969c" stroke-width="3"/><path d="M-20 -114h40v7h-40z" fill="${DARK}"/><path d="M-27 -134h54v21h-54z" fill="#aeb9bd"/><path d="M12 -134h15v21H12z" fill="#84929a"/><path d="M-27 -129h54M-27 -123.500h54M-27 -118h54" stroke="#6d7b82" stroke-width="1.800"/><ellipse cy="-134" rx="27" ry="6" fill="#d3dadc"/><ellipse cy="-136" rx="13" ry="4" fill="#93a1a7"/></g>`;
  const cross = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r + 4}" fill="${WHITE}"/>${ln(`M${x - r * .6} ${y - r * .6}l${r * 1.2} ${r * 1.2}m0 ${-r * 1.2}l${-r * 1.2} ${r * 1.2}`, HOT, r * .5)}`;
  const rep = (n, f) => [...Array(n)].map((_, i) => f(i)).join('');
  // かや・すすきの せん
  const straw = (x, y, w, n, h = 12, c = '#b88f3e') => `<path d="${rep(n, i => `M${(x + (i + .5) * w / n).toFixed(1)} ${y + (i * 5) % 4}l${[3, -3, 1][i % 3]} ${-h}`)}" stroke="${c}" stroke-width="1.800" stroke-linecap="round"/>`;
  // ふゆの き（ゆきを かぶった もみ）
  const fir = (x, y, s = 1) => ov(x, y, s, `<path d="M-2 0h4v-7h-4z" fill="#7b5a42"/><path d="M-14 -6H14L0 -28ZM-11 -18H11L0 -38Z" fill="#5f8f7f"/><path d="M-9 -15L0 -28L4 -21L-2 -18ZM-7 -25L0 -38L4 -30L-1 -28Z" fill="${WHITE}"/>`);
  // ほの ある ふね（まんなか下が x, y）
  const ship = (x, y, s = 1, load = '') => ov(x, y, s, `<path d="M-22 -14V-66M4 -14V-72M28 -14V-60" stroke="#6a4a34" stroke-width="3"/><path d="M28 -14L56 -28" stroke="#6a4a34" stroke-width="2.500"/>${[[-22, -62], [4, -68], [28, -56]].map(([a, b]) => `<path d="M${a - 10} ${b}h20q5 9 1 18h-22q4 -9 1 -18z" fill="#fbf3e0"/><path d="M${a - 11} ${b + 20}h22q5 8 1 15h-24q4 -8 1 -15z" fill="#eddfc2"/>`).join('')}${load}<path d="M-46 -18H50L40 2Q38 6 32 6H-32Q-38 6 -40 0Z" fill="#8a5a38"/><path d="M-46 -18H50L48 -13H-45Z" fill="#c79a63"/><path d="M-41 -3H43L40 2Q38 6 32 6H-32Q-38 6 -40 0Z" fill="#6a4030"/>`);
  const palm = (x, y, s = 1) => ov(x, y, s, `<path d="M-4 0Q2 -30 10 -54L15 -52Q8 -28 5 0Z" fill="#a9764a"/><path d="M12 -54Q-4 -72 -20 -56Q-6 -62 12 -54Q-10 -56 -14 -38Q-4 -50 12 -54Q32 -72 44 -54Q30 -60 12 -54Q34 -54 36 -36Q28 -48 12 -54Q14 -74 28 -76Q18 -66 12 -54Z" fill="#5f9f6f"/><circle cx="11" cy="-51" r="3" fill="#7d5a3c"/>`);
  // みぎむきの うま
  const horse = (x, y, s = 1) => ov(x, y, s, `<path d="M-19 -26L-25 -12L-22 0h5l-1 -12l8 -12zM12 -24l8 12l-3 12h5l4 -13l-4 -14z" fill="#7a4f32"/><path d="M-28 -36Q-40 -32 -36 -12Q-31 -20 -25 -32Z" fill="#4f3626"/><path d="M-28 -34Q-27 -45 -12 -43Q6 -40 18 -45L30 -64Q35 -69 40 -63L54 -52Q56 -45 49 -45L40 -48Q37 -33 26 -22Q10 -17 -14 -21L-16 -11L-14 0h-6l-2 -11L-26 -24Q-29 -28 -28 -34ZM9 -23L8 -10L9 0h6l-1 -10L20 -24Z" fill="#a8703f"/><path d="M30 -64L32 -73L37 -66ZM18 -46L29 -65L33 -65Q24 -54 22 -44Z" fill="#4f3626"/><path d="M17 -46Q26 -38 24 -21" stroke="#3a4a5a" stroke-width="4" fill="none"/><path d="M23 -33H-32" stroke="#4d5a60" stroke-width="2"/><path d="M-20 0h6v-3h-6zM9 0h6v-3H9zM-22 0h5v-3h-5zM17 0h5v-3h-5z" fill="#33302c"/><circle cx="40" cy="-58" r="1.500" fill="${INK}"/><path d="M46 -46L36 -62" stroke="#3a4a5a" stroke-width="1.500"/>`);
  // れんがの こうば（ひだり下が x, y）
  const works = (x, y, w, h, c = ['#b5604a', '#8f4836', '#5d6c75']) => `<path d="M${x + w - 30} ${y - h}v-46h16v46z" fill="${c[0]}"/><path d="M${x + w - 19} ${y - h}v-46h5v46z" fill="${c[1]}"/><path d="M${x + w - 33} ${y - h - 50}h22v6h-22z" fill="${c[1]}"/><path d="M${x} ${y - h}h${w}v${h}h${-w}z" fill="${c[0]}"/><path d="M${x + w - 8} ${y - h}h8v${h}h-8z" fill="${c[1]}"/><path d="M${x - 5} ${y - h}l12 -18h${w - 14}l12 18z" fill="${c[2]}"/><path d="M${x + 7} ${y - h - 18}h${w - 14}v4h${14 - w}z" fill="#8d9ca4"/>`;
  const win = (x, y, w = 14, h = 20) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="#f0d99a"/><path d="M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}" stroke="${WHITE}" stroke-width="1.500"/>`;
  const smoke = (x, y) => `<path d="M${x} ${y}q-6 -8 2 -13q-2 -9 9 -9q5 -8 14 -3q12 -2 10 8q-3 7 -14 5q-8 7 -14 3q0 7 -7 9z" fill="${WHITE}" opacity=".7"/>`;
  const puddle = (x, y, rx, ry = rx * .22) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#7fbcd9"/><ellipse cx="${x - rx * .2}" cy="${y - ry * .25}" rx="${rx * .6}" ry="${ry * .45}" fill="#bfe1ef"/>`;

  const year = (x, y, s, c = '#4f7fa8', w = 68) => lb(`<rect x="${x - w / 2}" y="${y - 11}" width="${w}" height="22" rx="11" fill="${c}"/>${T(x, y + 5, s, 13, '#fff', 'middle', 700)}`);
  // ========== とける しくみ ==========
  {
    const hand = `<path d="M-4 70L56 92L46 126L-4 112Z" fill="#c9634e"/><path d="M-4 98L49 116L46 126L-4 112Z" fill="#a84f3e"/><path d="M53 94Q70 94 84 105L122 121Q129 125 125 131Q122 135 114 134H66Q52 133 47 122Z" fill="${SK}"/><path d="M47 122Q58 128 76 127L125 130Q122 135 114 134H66Q52 133 47 122Z" fill="#dfb08c"/><path d="M76 109Q88 114 92 124Q92 130 86 129Q78 124 70 121Z" fill="#fadcc0"/>`;
    const plate = (x, a, b, c) => `<path d="M${x} 142l16 -20h112l14 20z" fill="${a}"/><path d="M${x} 142h142v24h-142z" fill="${b}"/><path d="M${x} 162h142v4h-142z" fill="${c}"/>`;
    add('ice-metal-feels-cold', '320 226', 'アルミの いたも あわの いたも、どちらも へやと おなじ おんど。でも アルミは ての ねつを はやく うばうので つめたく かんじる', `
      ${bg(226, '#dfe9e0')}<path d="M0 116H320V226H0Z" fill="#c79a6b"/><path d="M0 116H320V120H0Z" fill="#e0ba8c"/><path d="M0 184H320M0 212H320" stroke="#b58657" stroke-width="1.500"/>
      ${shadow(84, 169, 76, 6)}${shadow(236, 169, 76, 6)}
      ${plate(9, '#d5dde1', '#a9b6bd', '#7f8e96')}<path d="M34 138l9 -12M52 138l9 -12" stroke="${WHITE}" stroke-width="2.500" opacity=".8"/>
      ${plate(169, '#fdf9ee', '#eadfc9', '#cfc1a6')}<g fill="#fbf5e6">${rep(26, i => `<circle cx="${175 + (i % 13) * 10.8}" cy="${148 + Math.floor(i / 13) * 9}" r="${3 + i % 2}"/>`)}</g>
      ${hand}<g transform="translate(320 0) scale(-1 1)">${hand}</g>
      ${[76, 96, 116].map(x => ar(x, 128, x, 164, HOT, 6)).join('')}${ar(224, 134, 224, 152, HOT, 4)}
      ${tag(160, 20, 'どちらも へやと おなじ おんど', null, null, 13)}${t(92, 84, 'ひやっ', 17, '#2f6a9a', 'middle', 700)}${t(228, 84, 'ふつう', 17, '#8a6242', 'middle', 700)}
      ${tag(80, 50, 'ねつが どんどん にげる', null, null, 11.5)}${tag(242, 50, 'ねつが すこし にげる', null, null, 11.5)}
      ${tag(80, 196, 'アルミ', null, null, 13)}${tag(240, 196, 'あわの いた', null, null, 13)}`);
  }
  {
    const pile = (x, a, b, c, mill) => rep(5, i => { const y = 164 - i * 9; return `<path d="M${x - 42} ${y - 8}v8a42 11 0 0 0 84 0v-8z" fill="${b}"/>${mill ? `<path d="${rep(17, k => { const q = (k - 8) * 4.9, e = 11 * Math.sqrt(1 - q * q / 1764); return `M${(x + q).toFixed(1)} ${(y - 7 + e).toFixed(1)}v6`; })}" stroke="${c}" stroke-width="1.200"/>` : `<path d="M${x + 20} ${y + 2}Q${x + 42} -2 ${x + 42} ${y - 8}V${y}Q${x + 40} ${y + 6} ${x + 20} ${y + 9.700}Z" fill="${c}"/>`.replace(' -2 ', ` ${y - 1} `)}<ellipse cx="${x}" cy="${y - 8}" rx="42" ry="11" fill="${a}"/><ellipse cx="${x}" cy="${y - 7.500}" rx="37" ry="8.800" fill="${b}" opacity=".45"/>`; });
    add('ice-coins', '320 214', '10えんだまを 5まい かさねた うえと、100えんだまを 5まい かさねた うえに こおりを のせると、どうで できた 10えんだまの ほうが はやく とける', `
      ${bg(214, '#cfe0d8')}<path d="M0 120H320V214H0Z" fill="#b98a5c"/><path d="M0 120H320V125H0Z" fill="#d8b184"/><path d="M0 158H46M120 158H200M282 158H320M0 188H320" stroke="#a5774a" stroke-width="1.500"/>
      <path d="M22 0H126V84H22Z" fill="${WHITE}"/><path d="M28 0H72V78H28ZM77 0H120V78H77Z" fill="#b9dcec"/>
      ${shadow(80, 172, 56, 10)}${shadow(240, 172, 56, 10)}
      ${puddle(80, 178, 58, 9)}${pile(80, '#cf8a55', '#b06a3a', '#8a4e28')}${pile(240, '#e4e8ea', '#b7c0c5', '#8f9ba1', 1)}
      <ellipse cx="82" cy="120" rx="35" ry="8.500" fill="#8fc8e2"/><path d="M112 122q4 8 3 20q0 5 3 9l-6 0q-3 -14 -3 -26z" fill="#8fc8e2"/>${drop(116, 160, 4, 0, '#8fc8e2')}
      <path d="M62 118Q60 104 66 101H92Q98 104 97 118Q80 124 62 118Z" fill="#b9dcec"/><path d="M66 101Q70 95 80 95H98Q103 96 92 101Z" fill="#eef8fb"/><path d="M92 101Q100 95 103 97Q106 108 97 118Z" fill="#86bbd6"/><path d="M69 106l3 6" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>
      ${blk(218, 124, 38, 36, 12)}
      ${tag(80, 30, 'はやく とける', 80, 99, 13)}${tag(240, 30, 'ゆっくり', 240, 84, 13)}${tag(80, 200, '10えんだま（どう）')}${tag(233, 200, '100えんだま（はくどう）', null, null, 11.5)}${tag(160, 146, '5まい', null, null, 11.5)}`);
  }
  {
    // ぼうの ながさ：1 = 0.52
    const K = .52, rows = [
      ['どう', '386', 'とても はやく つたえる', '#efd2bb', '#c0703f', `<path d="M-19 -9H15V9Q15 14 10 14H-14Q-19 14 -19 9Z" fill="#c0703f"/><path d="M7 -9h8V9q0 5 -5 5H4q3 -10 3 -23z" fill="#94502a"/><path d="M-21 -12H17v4H-21z" fill="#e09d72"/><path d="M15 -7H27" stroke="#6a4a34" stroke-width="4" stroke-linecap="round"/>`, 386],
      ['アルミ', '203', 'はやく つたえる', '#dde5e8', '#8d9ca4', `<path d="M-16 -10H17V6H-16Z" fill="#c9d3d8"/><path d="M-16 6H22L18 14H-20Z" fill="#aab7bd"/><path d="M-16 -10H17V-2H-16Z" fill="#eef2f3"/><ellipse cx="-16" cy="-2" rx="4" ry="8" fill="#8d9ca4"/><ellipse cx="-16" cy="-2" rx="2" ry="4" fill="#d8bd97"/>`, 203],
      ['てつ', '35〜58', 'まあまあ', '#d3d7da', '#4f5a62', `<ellipse cy="3" rx="19" ry="9" fill="#4f5a62"/><ellipse cy="0" rx="19" ry="9" fill="#6d7a82"/><ellipse cy="1" rx="14" ry="6" fill="#3d474e"/><path d="M14 5L27 11" stroke="#4f5a62" stroke-width="5" stroke-linecap="round"/>`, 58],
      ['き', '0.15〜0.25', 'とても ゆっくり', '#ead8b8', '#a9764a', `<path d="M-14 -5Q-3 -16 12 -8V8Q-3 14 -14 10Z" fill="#8a6242"/><path d="M-14 -5h22v15h-22z" fill="#a9764a"/><ellipse cx="11" cy="1" rx="7" ry="9" fill="#e2bf92"/><ellipse cx="11" cy="1" rx="3.500" ry="5" fill="none" stroke="#b98a58" stroke-width="1.500"/>`, .25],
      ['くうき', '0.0257', 'いちばん ゆっくり', '#d5e8ef', '#6a98bd', `<path d="M-18 -4h22q8 0 7 -6q-2 -5 -7 -2M-18 3h32q7 0 6 6q-2 5 -7 2M-14 10h14" fill="none" stroke="#6fa9c8" stroke-width="3.500" stroke-linecap="round"/>`, .0257]];
    add('ice-conductivity-table', '320 262', 'ねつの つたわりやすさ（おおきいほど はやい）。どう 386、アルミ 203、てつ 35〜58、き 0.15〜0.25、くうき 0.0257', `
      ${bg(262, '#c9a77c')}${t(160, 22, 'ねつの つたわりやすさ（おおきいほど はやい）', 13, '', 'middle', 700)}
      ${rows.map(([n, v, c, f, d, ic, k], i) => { const y = 34 + i * 45; return `<rect x="6" y="${y}" width="308" height="41" rx="8" fill="${f}"/><path d="M10 ${y + 37}H60" stroke="#2a2924" stroke-width="4" opacity=".1" stroke-linecap="round"/><g transform="translate(34 ${y + 20})">${ic}</g>${t(63, y + 26, n, 13, '', 'start', 700)}<path d="M106 ${y + 22}V${y + 37}" stroke="${INK}" stroke-width="1.200"/>${k > 1 ? `<path d="M106 ${y + 24}h${(k * K).toFixed(1)}v11h${(-k * K).toFixed(1)}z" fill="${d}"${k === 58 ? ' opacity=".45"' : ''}/>` : `<path d="M106 ${y + 24}h${(k * K).toFixed(3)}v11h${(-k * K).toFixed(3)}z" fill="${d}"/>`}${k === 58 ? `<path d="M106 ${y + 24}h${35 * K}v11h${-35 * K}z" fill="${d}"/>` : ''}${t(106, y + 16, v, 13, '', 'start', 700)}${t(306, y + 16, c, 11.5, '', 'end')}`; }).join('')}`);
  }
  add('ice-salt-road', '320 236', 'みちに しおを まくと、しおが とけた みずは 0どより さむくても こおりに なりにくく、こおった ゆきや こおりも とける', `
    ${bg(236, '#a9c3d6')}<path d="M0 108Q70 74 150 100T320 88V150H0Z" fill="#cfdfe9"/><path d="M0 128Q90 112 180 124T320 118V160H0Z" fill="#edf4f7"/>${fir(26, 130, 1.200)}${fir(58, 126, .9)}${fir(294, 126, 1.300)}${fir(152, 122, .8)}${rep(14, i => `<circle cx="${(i * 71) % 312 + 4}" cy="${42 + (i * 37) % 66}" r="2" fill="${WHITE}"/>`)}
    <path d="M0 142H320V236H0Z" fill="#69767d"/><path d="M0 186H320V236H0Z" fill="#4f5b62"/><path d="M0 138H320V145H0Z" fill="${WHITE}"/>
    <path d="M0 146H186L176 158L190 167L170 180H0Z" fill="#d9eef6"/><path d="M0 180H170L172 189H0Z" fill="#9fcde0"/><path d="M18 152l-9 20M36 152l-6 13M104 150l-8 22M122 152l-5 11" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/><path d="M56 156l12 8l-6 10M66 164l14 2" stroke="#a7cfe0" stroke-width="2" fill="none"/>
    ${puddle(248, 170, 64, 13)}
    ${shadow(284, 170, 22, 4)}${person(284, 170, 2.050, { top: '#e09d62', bottom: '#4f6f8c', hair: '#5a4334', arm: arms('#e09d62', [[-6, -21.5, -15, -22], [6, -21.5, 9, -12]], '#5f8f7f') })}${ov(284, 170, 2.050, `<path d="M-9 -33Q-9 -43 0 -43T9 -33Q0 -36.500 -9 -33Z" fill="#4f7fa8"/><path d="M-16 -25h-7v6h5q3 0 4 -4z" fill="#c9543f"/>`)}
    <path d="${[[230, 124], [222, 134], [234, 138], [214, 146], [226, 150], [240, 152], [206, 158], [220, 163], [236, 166], [250, 160]].map(([x, y]) => `M${x} ${y}h5v5h-5z`).join('')}" fill="${WHITE}"/>
    ${tag(160, 20, 'しおが とけた みずは こおりに なりにくい', null, null, 12.5)}${tag(76, 96, 'しおなし', null, null, 13)}${tag(204, 96, 'しおを まく', 232, 126, 13)}
    ${tag(76, 212, 'こおった まま')}${tag(232, 212, '0どより さむくても とける', null, null, 11.5)}`);

  add('ice-look-trays', '320 246', 'おなじ おおきさの こおりを、アルミの バットと はっぽうスチロールの トレーに のせて、どっちが はやく とけるか よそうしてから みる。こおりは おとなに だして もらう', `
    ${bg(246, '#e6e2c8')}<path d="M0 0H92V72H0Z" fill="#8fb0a4"/><path d="M4 4H44V67H4ZM48 4H88V67H48Z" fill="#a9c6ba"/><path d="M236 0H320V132H236Z" fill="#f4f5f0"/><path d="M236 46H320" stroke="#aab2b0" stroke-width="2"/><path d="M246 18v18M246 58v30" stroke="#87969c" stroke-width="4" stroke-linecap="round"/>
    ${person(112, 172, 2.750, { long: true, hair: '#6b4a35', top: '#5f8f7f', legs: false, arm: arms('#5f8f7f', [[-6, -21.5, -12, -13], [6, -21.5, 12, -17]]) })}
    ${person(206, 172, 2.250, { top: '#e5b844', legs: false, arm: arms('#e5b844', [[-6, -21.5, -11, -14], [6, -21.5, 13, -14]]) })}
    <path d="M0 132H320V246H0Z" fill="#c08b5a"/><path d="M0 132H320V137H0Z" fill="#dfb585"/><path d="M0 214H320" stroke="#a97646" stroke-width="1.500"/>
    ${shadow(82, 186, 66, 7)}${shadow(238, 186, 66, 7)}
    <path d="M14 156L28 138H132L146 156Z" fill="#dbe2e5"/><path d="M22 156L33 142H127L138 156Z" fill="#7f8e96"/>${blk(62, 166, 32, 32, 11)}<path d="M14 156H146L138 183Q137 186 133 186H27Q23 186 22 183Z" fill="#93a1a9"/><path d="M14 155H146L145 160H15Z" fill="#e4eaec"/><path d="M32 166l3 13" stroke="#c9d3d8" stroke-width="4" stroke-linecap="round"/>
    <path d="M174 156L188 138H292L306 156Z" fill="#fdfaf0"/><path d="M182 156L193 142H287L298 156Z" fill="#d6cdb8"/>${blk(222, 166, 32, 32, 11)}<path d="M174 156H306L298 183Q297 186 293 186H187Q183 186 182 183Z" fill="#efe9da"/><path d="M174 155H306L305 160H175Z" fill="${WHITE}"/><g fill="#fbf8ee">${rep(16, i => `<circle cx="${193 + (i % 8) * 13}" cy="${167 + Math.floor(i / 8) * 11}" r="4"/>`)}</g>
    
    <circle cx="160" cy="42" r="17" fill="#e5b844"/>${t(160, 49, '？', 19, '', 'middle', 700)}
    ${tag(74, 204, 'アルミの バット', null, null, 11.5)}${tag(233, 204, 'はっぽうスチロールの トレー', null, null, 11.5)}${tag(160, 231, 'さわって、よそうしてから みる', null, null, 13)}`);

  add('ice-look-float', '320 240', 'コップの みずに こおりを うかべて、よこから みる。みずの うえに でて いるのは ほんの すこし', `
    ${bg(240, '#f0ddc4')}<path d="M14 0H92V96H14Z" fill="${WHITE}"/><path d="M20 0H50V90H20ZM55 0H86V90H55Z" fill="#b9dcec"/><path d="M20 72Q50 56 86 74V90H20Z" fill="#9cc7a0"/>
    <path d="M196 240V196Q200 170 226 166H300Q318 170 330 190V240Z" fill="#5f8fb0"/><path d="M222 150H262V172H222Z" fill="#dfb08c"/>
    <path d="M214 80Q218 62 252 60Q296 60 298 104Q300 146 262 158Q236 164 222 152Q216 148 217 138Q212 137 214 131Q206 128 207 123L214 112Q212 96 214 80Z" fill="${SK}"/><path d="M212 90Q206 54 252 48Q308 48 308 104Q308 140 286 156Q284 130 268 116Q254 104 256 86Q236 92 212 90Z" fill="#5a4334"/><path d="M226 62Q244 50 268 58" stroke="#7b5d48" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="270" cy="118" rx="8" ry="10" fill="#f3cfae"/><path d="M267 114q6 3 3 9" stroke="#d49f7a" stroke-width="2" fill="none"/><circle cx="229" cy="106" r="4" fill="${INK}"/><circle cx="238" cy="126" r="8" fill="#e3aab2" opacity=".8"/><path d="M219 140q6 3 10 -1" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M0 196H320V240H0Z" fill="#b98556"/><path d="M0 196H320V201H0Z" fill="#dcb080"/>${shadow(112, 207, 56, 6)}
    <path d="M60 52H164L154 200Q153 206 147 206H77Q71 206 70 200Z" fill="${WHITE}" opacity=".5"/><path d="M64 106H160L154 196Q153 200 148 200H76Q71 200 70 196Z" fill="#7fbcd9"/><path d="M142 106H160L154 196Q153 200 148 200H136Z" fill="#5b9fc4"/>
    <path d="M86 99H134V166H86Z" fill="#cbe8f3"/><path d="M124 99H134V166H124Z" fill="#9ccbe0"/><path d="M86 99H134V106H86Z" fill="${WHITE}"/><path d="M94 116v22M94 146v6" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/><path d="M62 104H86V108H62ZM134 104H162V108H134Z" fill="#cfeaf4"/><path d="M71 64L77 178" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    <path d="M222 105H168" stroke="#c97f3e" stroke-width="3" stroke-dasharray="6 5"/><path d="M166 105l9 -6v12z" fill="#c97f3e"/>
    ${tag(208, 30, 'よこから みる', null, null, 13)}${tag(160, 224, 'うえに でて いるのは どれくらい？', null, null, 13)}`);

  // ========== れきし ==========
  {
    // むかしの ひと（みみの よこで ゆった かみ、しろい きぬ）
    const kofun = (x, y, s, c, a) => person(x, y, s, { hair: '#33302c', top: c, bottom: '#e8dfc8', arm: a }) + ov(x, y, s, `<path d="M-7 -14L-8 -8H8L7 -14Z" fill="${c}"/><path d="M-7 -14.500h14v2.200h-14z" fill="#b0563f"/><path d="M-5 -5.500h4M1 -5.500h4" stroke="#b0563f" stroke-width="1.300"/><ellipse cx="-9" cy="-28" rx="2.200" ry="4.500" fill="#33302c"/><ellipse cx="9" cy="-28" rx="2.200" ry="4.500" fill="#33302c"/>`);
    add('ice-hist-himuro', '320 240', 'ひむろ：かややすすきを あつく しいて、その うえに ふゆの こおりを おき、なつまで しまって おいた', `
      ${bg(240, '#c6d9e4')}<path d="M0 92Q60 40 128 84Q190 34 254 70T320 62V120H0Z" fill="#a9c1cf"/><path d="M40 62Q60 40 84 60L74 66L62 60L52 68ZM184 56Q206 40 226 58L214 66L204 58L194 66Z" fill="${WHITE}"/>${fir(20, 108, 1.200)}${fir(300, 106, 1)}${fir(48, 106, .8)}
      <path d="M0 104Q160 96 320 106V240H0Z" fill="#a57e52"/><path d="M0 102Q160 94 320 104V113Q160 104 0 112Z" fill="#f1f6f8"/><path d="M0 176Q90 168 320 182V240H0Z" fill="#8c6840"/>${[[20, 140], [42, 200], [292, 196], [270, 168], [12, 222], [306, 226]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="4.500" fill="#76552f" opacity=".6"/>`).join('')}
      <path d="M62 114Q90 70 135 68Q184 70 210 114Z" fill="#3d2c20"/><path d="M58 104H212L198 212Q196 218 188 218H82Q74 218 72 212Z" fill="#4c3828"/><path d="M58 104H68L82 218Q74 218 72 212Z" fill="#6a4e36"/>
      <path d="M71 204Q135 184 199 204L197 213Q196 218 188 218H82Q74 218 72 212Z" fill="#dcb968"/>${straw(76, 212, 118, 22, 13)}
      ${blk(84, 194, 32, 24)}${blk(118, 194, 32, 24)}${blk(152, 194, 30, 24)}${blk(100, 168, 32, 24)}${blk(136, 168, 32, 24)}
      <path d="M44 108Q72 54 135 48Q198 54 226 108L206 112Q190 82 135 78Q80 82 64 112Z" fill="#c9a24c"/><path d="M135 48Q198 54 226 108L206 112Q190 82 135 78Z" fill="#a98238"/><path d="M58 98l12 -20M76 82l10 -18M98 74l5 -18M122 70v-18M148 70v-17M172 75l-6 -18M194 86l-10 -18M212 100l-11 -18" stroke="#8a6a2c" stroke-width="2" stroke-linecap="round"/><path d="M126 42h18v9h-18z" fill="#7d5a3c"/>
      ${shadow(256, 110, 20, 3)}${kofun(256, 110, 1.500, '#f2ead8', arms('#f2ead8', [[-6, -21.5, -12, -17], [6, -21.5, 1, -14]]))}${blk(228, 92, 20, 15, 5)}
      ${tag(52, 24, 'ひむろ', 100, 62, 14)}${tag(262, 142, 'つちの なか', 192, 142)}${tag(160, 226, 'すすきの うえに こおり', null, null, 12.5)}`);

    add('ice-hist-himuro-build', '320 240', 'つちの なかや やまかげは なつでも あたたまりにくく、かややすすきは ねつを つたえにくい。こおりに ねつが はいりにくい くふうで、クーラーボックスと おなじ かんがえかた', `
      ${bg(240, '#bfe0ea')}${sun(28, 32, 14)}${cloud(196, 62, .7)}<path d="M96 124Q170 34 252 78T330 96V130H96Z" fill="#6f9f69"/><path d="M160 124Q196 56 252 78T330 96V130H160Z" fill="#568556"/>${tree(212, 108, .9, '#4b7d5a')}${tree(188, 108, .7, '#4b7d5a')}
      <path d="M0 106Q160 98 320 108V240H0Z" fill="#a57e52"/><path d="M0 104Q160 96 320 106V114Q160 106 0 114Z" fill="#84b07a"/><path d="M0 178Q160 170 320 182V240H0Z" fill="#8c6840"/>
      <path d="M46 114Q66 86 106 84Q148 86 168 114Z" fill="#3d2c20"/><path d="M44 106H168L158 194Q156 200 150 200H62Q56 200 54 194Z" fill="#4c3828"/><path d="M53 186Q106 172 159 186L158 194Q156 200 150 200H62Q56 200 54 194Z" fill="#dcb968"/>${straw(58, 197, 96, 18, 12)}${blk(68, 184, 32, 26)}${blk(106, 184, 32, 26)}
      <path d="M28 112Q48 74 106 70Q164 74 184 112L166 116Q150 96 106 94Q62 96 46 116Z" fill="#c9a24c"/><path d="M106 70Q164 74 184 112L166 116Q150 96 106 94Z" fill="#a98238"/><path d="M44 104l9 -14M62 94l7 -13M84 88l3 -13M106 87v-13M128 88l-3 -13M150 96l-8 -14M168 106l-10 -14" stroke="#8a6a2c" stroke-width="2" stroke-linecap="round"/>
      ${[[54, 40, 66, 70], [94, 28, 98, 54], [128, 34, 132, 64]].map(p => ar(...p, WARM, 5)).join('')}${cross(98, 66, 6)}${ar(16, 158, 48, 158, WARM, 4)}${cross(58, 158, 6)}
      <path d="M196 140Q196 130 206 130H306Q316 130 316 140V204Q316 214 306 214H196Z" fill="#e3d2ad"/><path d="M196 200H316V204Q316 214 306 214H206Q196 214 196 204Z" fill="#c9a97c"/>${shadow(256, 206, 44, 4)}
      <path d="M214 160H298V200Q298 205 293 205H219Q214 205 214 200Z" fill="#4f7fa8"/><path d="M222 160H290V197H222Z" fill="#f5f1e2"/><path d="M230 163H282V190H230Z" fill="#b8d6e4"/>${blk(234, 189, 18, 15, 5)}${blk(257, 189, 18, 15, 5)}<path d="M209 150H303V161H209Z" fill="#c9543f"/><path d="M209 150H303V154H209Z" fill="#df7a64"/><path d="M236 150v-7h40v7" stroke="#e8eef0" stroke-width="4" fill="none"/>
      ${tag(210, 20, 'ねつを いれない くふう', null, null, 13)}${tag(170, 86, 'かや', 146, 84)}${tag(24, 194, 'つち', 34, 168)}${tag(236, 226, 'クーラーボックスと おなじ', null, null, 11.5)}`);
  }
  {
    // みやびとの すわった すがた
    const noble = (x, y, s, c, d, w) => ov(x, y, s, w ? `<path d="M-9 -30Q-13 -12 -15 0H15Q13 -12 9 -30Z" fill="#33302c"/><path d="M-6 -22Q-24 -14 -30 0H30Q24 -14 6 -22Z" fill="${d}"/><path d="M-5 -22Q-19 -13 -23 0H23Q19 -13 5 -22Z" fill="#e5b844"/><path d="M-5 -22Q-15 -12 -18 0H18Q15 -12 5 -22Z" fill="${c}"/><path d="M-3 -23L0 -15L3 -23" stroke="${WHITE}" stroke-width="1.500" fill="none"/>` : `<path d="M-6 -23Q-22 -18 -28 0H28Q22 -18 6 -23Z" fill="${c}"/><path d="M6 -23Q22 -18 28 0H14Q12 -14 6 -23Z" fill="${d}"/><path d="M-4 -23Q0 -19 4 -23" stroke="${WHITE}" stroke-width="2" fill="none"/>`) + person(x, y + 10 * s, s, { legs: false, arm: ' ', hair: '#33302c', top: w ? c : c }) + ov(x, y, s, w ? '' : `<path d="M-7 -29.500Q-7 -34 0 -34T7 -29.500Q0 -31 -7 -29.500Z" fill="#26241f"/><path d="M-3 -33Q-4 -41 2 -41Q5 -40 4 -33Z" fill="#26241f"/><path d="M4 -36Q12 -38 11.500 -22L9 -22Q9 -33 4 -33Z" fill="#26241f"/>`);
    const X = m => 22 + (m - 1) * 25.1;
    add('ice-hist-court', '320 250', 'きゅうちゅうでは まいとし 12がつごろ こおりを ひむろに しまい、4がつから 9がつまで つかった。なつの こおりは みぶんの たかい ひとだけの もの', `
      ${bg(250, '#e8d7b0')}<path d="M0 34H320V46H0Z" fill="#a5452f"/><path d="M0 46H320V52H0Z" fill="#7f3322"/><path d="M18 46h13v98h-13zM289 46h13v98h-13z" fill="#c9543f"/><path d="M27 46h4v98h-4zM298 46h4v98h-4z" fill="#9c3d2b"/><path d="M31 52H122V72H31ZM198 52H289V72H198Z" fill="#c9b36a"/><path d="M31 57H122M31 62H122M31 67H122M198 57H289M198 62H289M198 67H289" stroke="#a5903f" stroke-width="1.300"/><path d="M122 52H198V130H122Z" fill="#9cc7a0"/><path d="M122 100Q160 74 198 96V130H122Z" fill="#6f9f69"/>${sun(160, 70, 9)}
      <path d="M0 126H320V160H0Z" fill="#b5b878"/><path d="M0 126H320V130H0Z" fill="#cfd195"/><path d="M52 130L36 160M160 130V160M268 130L284 160" stroke="#5f7a4a" stroke-width="3"/>
      ${noble(78, 152, 1.900, '#b0453a', '#8a3028')}${noble(244, 152, 1.900, '#d98f9a', '#6f9f69', 1)}
      <path d="M130 148h60v5h-60z" fill="#7a2f24"/><path d="M136 153h5v6h-5zM179 153h5v6h-5z" fill="#5a2018"/><path d="M144 134H176Q175 148 160 148T144 134Z" fill="#e8eef0"/><path d="M168 134H176Q175 148 160 148Q168 144 168 134Z" fill="#b7c5cc"/>${blk(148, 137, 11, 11, 4)}${blk(161, 137, 10, 9, 4)}
      ${tag(160, 18, 'きゅうちゅうの こおり', null, null, 14)}
      <path d="M0 160H320V250H0Z" fill="#c9a97c"/><path d="M0 160H320V164H0Z" fill="#8a6242"/>
      ${rep(12, i => { const m = i + 1, x = X(m), u = m > 3 && m < 10; return `<rect x="${x - 11}" y="188" width="22" height="34" rx="4" fill="${u ? '#f3e2a8' : m > 11 ? '#5b8fb8' : '#e6d5b4'}"/>${u ? blk(x - 7, 205, 11, 11, 3) : m > 11 ? `<path d="M${x - 9} 206Q${x} 186 ${x + 9} 206Z" fill="#dcb968"/><path d="M${x - 4} 206v-6h8v6z" fill="#4c3828"/>` : ''}${t(x, 218, m, 11.5, m > 11 ? '#fff' : '', 'middle', u || m > 11 ? 700 : '')}`; })}
      ${ln(`M${X(4) - 9} 185.5H${X(9) + 9}`, '#c97f3e', 3)}${tag(160, 173, 'つかう（4〜9がつ）', null, null, 11.5)}${tag(292, 176, 'しまう', null, null, 11.5)}
      ${t(160, 239, 'なつの こおりは みぶんの たかい ひとだけ', 12.5, '', 'middle', 700)}`);
  }

  add('ice-hist-tudor', '320 236', '1806ねん、テューダーは ボストンから カリブかいの マルティニークとうへ こおりを はこんだが、こおりを しまう ばしょが なく、すぐに とけて しまった', `
    <defs><linearGradient id="ice-hist-tudor-s"><stop offset=".25" stop-color="#b9cfdd"/><stop offset=".7" stop-color="#f6dca0"/></linearGradient></defs>${bg(236, 'url(#ice-hist-tudor-s)')}${sun(286, 34, 16)}
    <path d="M0 114Q34 96 84 118H0Z" fill="#eef4f7"/><path d="M6 114V94l9 -9l9 9v20zM30 114V88l11 -11l11 11v26z" fill="#b5604a"/><path d="M3 95l12 -13l12 13zM27 89l14 -15l14 15z" fill="${WHITE}"/><path d="M12 100h6v7h-6zM38 94h6v7h-6zM38 104h6v7h-6z" fill="#f0d99a"/>
    <path d="M0 116H320V236H0Z" fill="#5b9fc4"/><path d="M0 116H320V121H0Z" fill="#8fc8e2"/>${[[16, 150], [70, 168], [120, 158], [24, 186]].map(([x, y]) => ln(`M${x} ${y}q6 -5 12 0t12 0`, '#a9d8ea', 2.500)).join('')}
    ${ship(86, 140, 1.050, blk(-38, -17, 13, 11, 4) + blk(-14, -17, 13, 11, 4) + blk(12, -17, 13, 11, 4))}${ar(146, 146, 178, 146, WHITE, 6)}
    <path d="M168 236Q176 168 214 150Q260 128 320 132V236Z" fill="#e6c98c"/><path d="M168 236Q176 168 214 150L220 151Q190 172 184 236Z" fill="#f4e3b8"/><path d="M262 134Q290 106 320 110V136Z" fill="#6f9f69"/>${palm(292, 138, .95)}
    ${puddle(236, 192, 48, 11)}${blk(216, 192, 11, 6, 4)}${blk(244, 190, 8, 4, 3)}
    ${shadow(292, 206, 20, 4)}${man(292, 206, 1.850, { coat: '#4a6a5a', bottom: '#d9c9a2', hair: '#7b5538', tails: 1, whisk: 1, mouth: 'M-1.800 -26.400Q0 -28 1.800 -26.400', arm: arms('#4a6a5a', [[-6, -21.5, -11, -15], [6, -21.5, 9, -28.5]]) })}${drop(276, 134, 3)}
    ${year(44, 20, '1806ねん')}${tag(42, 60, 'ボストン', 41, 80)}${tag(220, 100, 'マルティニークとう', 244, 142, 11.5)}${tag(212, 170, 'とけた', 226, 190)}
    ${tag(236, 222, 'しまう ばしょが なかった', null, null, 12)}`);

  add('ice-hist-harvest', '320 244', 'ふゆの いけの こおりを、うまに ひかせる きりきで きりだし、おがくずに つめて ふねで せかいへ おくった', `
    ${bg(244, '#c3d8e4')}<path d="M0 76Q80 50 170 70T320 58V110H0Z" fill="#dfeaf0"/><path d="M192 92H320V106H192Z" fill="#5b9fc4"/>${ship(236, 98, .62)}${fir(18, 94, 1.100)}${fir(48, 90, .8)}${fir(166, 92, .8)}
    <path d="M0 92Q100 84 186 94L196 104H320V130H0Z" fill="#f3f7f9"/><path d="M0 112Q160 104 320 114V244H0Z" fill="#cfe8f2"/><path d="M0 134H320M0 158H320M0 186H320M66 110L24 186M126 109L98 186M186 109L174 186M246 111L252 186M300 113L320 164" stroke="#8fbfd6" stroke-width="2.500"/>
    <path d="M0 158H108L98 186H0Z" fill="#4f8fb5"/><path d="M0 158H108L107 162H0Z" fill="#3f7899"/>${blk(12, 182, 30, 13, 8)}${blk(56, 178, 28, 12, 8)}
    ${shadow(256, 172, 44, 4)}${horse(254, 172, 1.150)}
    <path d="M218 134L150 156" stroke="#5a4334" stroke-width="2.500"/><path d="M122 140L160 156" stroke="#8a5a38" stroke-width="4" stroke-linecap="round"/><path d="M146 156H186V162H146Z" fill="#8a5a38"/><path d="${rep(5, i => `M${148 + i * 7.6} 162h7l-3.500 9z`)}" fill="#6d7b82"/>
    ${shadow(120, 176, 18, 3)}${person(120, 176, 1.800, { top: '#a8523f', bottom: '#4a4f58', arm: arms('#a8523f', [[-6, -21.5, 1, -17], [6, -21.5, 9, -18]]) })}${ov(120, 176, 1.800, `<path d="M-11 -35.500h22v2.400h-22z" fill="#4a3a2c"/><path d="M-7 -35.500q0 -8 7 -8t7 8z" fill="#5f4a38"/>`)}
    <path d="M14 206L26 194H132L144 206Z" fill="#7a5232"/>${blk(34, 212, 30, 20, 8)}${blk(82, 212, 30, 20, 8)}<path d="M18 208Q30 198 42 205Q60 197 76 205Q100 197 114 205Q130 199 140 208V216H18Z" fill="#e3c184"/><path d="${rep(12, i => `M${26 + i * 9} ${207 + (i % 3) * 2}l3 -2`)}" stroke="#b98a4a" stroke-width="2"/><path d="M14 208H144V238H14Z" fill="#b67b47"/><path d="M14 208H144V212H14ZM14 222H144V224H14Z" fill="#d6a06a"/><path d="M20 208h6v30h-6zM132 208h6v30h-6z" fill="#8d5a30"/>
    ${tag(160, 20, 'いけの こおりを きりだす', null, null, 13.5)}${tag(216, 204, 'うまの きりき', 170, 165)}${tag(222, 230, 'おがくずに つめる', 134, 206)}`);
  {
    const P = ([a, b]) => `${((a + 100) * 1.255).toFixed(1)} ${(30 + (72 - b) * 1.3).toFixed(1)}`, poly = (...l) => `M${l.map(P).join('L')}Z`;
    const am = poly([-104, 97], [-70, 97], [-74, 73], [-64, 60], [-56, 52], [-66, 44], [-71, 42], [-76, 35], [-81, 30], [-80, 25], [-83, 30], [-97, 28], [-97, 20], [-90, 21], [-87, 16], [-83, 10], [-78, 8], [-72, 12], [-60, 9], [-50, 1], [-35, -6], [-39, -16], [-48, -27], [-58, -38], [-65, -45], [-68, -55], [-75, -50], [-71, -30], [-70, -18], [-81, -5], [-79, 5], [-86, 12], [-104, 20]);
    const af = poly([-6, 35], [10, 37], [20, 32], [32, 31], [43, 12], [51, 11], [40, -4], [40, -15], [35, -24], [30, -31], [19, -35], [12, -17], [13, -5], [9, 4], [-8, 5], [-17, 14], [-16, 22]);
    const eu = poly([-9, 37], [-9, 43], [-1, 46], [5, 52], [8, 57], [5, 61], [20, 71], [40, 67], [60, 75], [70, 97], [158, 97], [158, 60], [140, 54], [135, 45], [128, 41], [129, 35], [126, 37], [122, 40], [118, 38], [122, 31], [119, 24], [108, 21], [109, 12], [105, 9], [100, 13], [103, 2], [98, 9], [94, 17], [88, 22], [80, 14], [77, 8], [73, 18], [67, 25], [57, 26], [49, 30], [59, 22], [52, 16], [43, 13], [35, 28], [36, 36], [27, 37], [23, 38], [18, 41], [12, 45], [3, 43], [0, 38]);
    const isl = poly([49, -13], [50, -17], [47, -25], [44, -22]) + poly([-5, 50], [1, 52], [-3, 58], [-6, 55]) + poly([95, 5], [106, -5], [101, -3]) + poly([107, -7], [114, -8], [110, -7]) + poly([109, 1], [117, 7], [117, -3], [110, -3]) + poly([114, -22], [130, -12], [142, -11], [153, -27], [150, -37], [138, -35], [129, -32], [115, -34]) + poly([-55, 78], [-40, 84], [-22, 80], [-22, 70], [-43, 60], [-53, 67]);
    const jp = poly([130, 32], [136, 34], [141, 36], [142, 41], [145, 44], [141, 45], [139, 39], [133, 35]);
    const land = am + af + eu + isl, way = `M${P([-69, 41])}C${P([-45, 30])} ${P([-30, 5])} ${P([-22, -12])}S${P([2, -42])} ${P([20, -40])}S${P([70, -28])} ${P([92, -14])}S${P([105, -10])} ${P([106, -6])}S${P([110, 8])} ${P([116, 17])}S${P([130, 28])} ${P([139, 32])}`;
    add('ice-hist-boston', '320 222', 'ボストンの こおりは、アフリカの みなみの はしの きぼうほうを まわって、はんとし いじょう かけて ふねで にっぽんに とどいた', `
      ${bg(222, '#8fc3dc')}<path d="M0 80H320M0 124H320M64 0V222M126 0V222M188 0V222M250 0V222" stroke="#a9d3e6" stroke-width="1"/>
      <path transform="translate(1.500 3)" d="${land}${jp}" fill="#5f97b5" stroke="#5f97b5" stroke-width="3" stroke-linejoin="round"/><path d="${land}" fill="#b9c98f" stroke="#b9c98f" stroke-width="3" stroke-linejoin="round"/><path d="${af}" fill="#dcc288" stroke="#dcc288" stroke-width="3" stroke-linejoin="round"/><path d="${jp}" fill="#d2604a" stroke="#d2604a" stroke-width="3" stroke-linejoin="round"/>
      ${ln(way, WHITE, 6)}${ln(way, '#c9543f', 3, ' stroke-dasharray="7 6"')}<path transform="translate(${P([140, 33])}) rotate(62)" d="M4 -5L-7 5L-9 -7Z" fill="#c9543f"/>
      ${ship(108, 162, .62, blk(-34, -17, 14, 12, 4) + blk(-10, -17, 14, 12, 4) + blk(14, -17, 12, 12, 4))}${blk(18, 62, 16, 13, 5)}
      <circle cx="${P([-71, 42]).split(' ')[0]}" cy="${P([-71, 42]).split(' ')[1]}" r="4" fill="#c9543f" stroke="${WHITE}" stroke-width="1.500"/>
      ${tag(40, 92, 'ボストン', 36.4, 69)}${tag(178, 204, 'きぼうほう', 149.400, 168.600)}${tag(276, 46, 'にっぽん', 300.500, 78)}${tag(150, 18, 'はんとし いじょう', null, null, 14)}${t(154, 104, 'アフリカ', 12)}`);
  }

  add('ice-hist-nakagawa', '320 240', '1861ねん、なかがわ かへえは ふじさんの ふもとで こおりを とったが、100トン あった こおりは ふねで はこぶ あいだに とけ、よこはまでは 8トンに なった', `
    ${bg(240, '#d3e4ea')}<path d="M-20 124L58 50Q66 45 76 50L164 124Z" fill="#7b9ab5"/><path d="M70 47Q74 48 76 50L164 124H96Z" fill="#6485a3"/><path d="M34 73L58 50Q66 45 76 50L102 72L92 80L82 71L70 84L58 72L46 82Z" fill="${WHITE}"/>
    <path d="M0 116H320V240H0Z" fill="#5b9fc4"/><path d="M0 116H320V121H0Z" fill="#8fc8e2"/><path d="M0 112Q70 104 110 122Q130 160 116 240H0Z" fill="#a9b98a"/><path d="M0 128Q60 120 98 134Q116 170 104 240H0Z" fill="#c4b083"/>${fir(8, 126, .9)}${fir(98, 128, .8)}
    <path d="M226 160L238 142H320V240H232Z" fill="#a3937c"/><path d="M226 160H320V240H232Z" fill="#8a7a66"/><path d="M226 160H320V165H226Z" fill="#c2b295"/><path d="M244 142V104h34v38zM284 142v-46h36v46z" fill="#f4eddd"/><path d="M239 105l8 -14h28l8 14zM279 97l8 -14h40v14z" fill="#5d6c75"/><path d="M254 118h14v24h-14zM294 112h9v14h-9zM308 112h9v14h-9z" fill="#8fa3ad"/>
    ${[[126, 186], [176, 198], [150, 214], [200, 222]].map(([x, y]) => ln(`M${x} ${y}q6 -5 12 0t12 0`, '#a9d8ea', 2.500)).join('')}
    ${ln('M148 158l-4 7M168 160v8M188 158l4 7', '#cfeaf4', 3)}
    <path d="M166 146V84" stroke="#6a4a34" stroke-width="4"/><path d="M146 86H186Q194 112 186 134H146Q154 110 146 86Z" fill="#f4eddd"/><path d="M159 86Q166 110 159 134M173 86Q180 110 173 134" stroke="#d6c6a4" stroke-width="2" fill="none"/><path d="M144 84h44v4h-44z" fill="#8a5a38"/>${blk(136, 146, 14, 9, 4)}${blk(180, 146, 12, 7, 4)}<path d="M124 140Q130 146 140 146H194Q206 144 214 134L206 160Q202 164 196 164H142Q134 164 130 158Z" fill="#a9764a"/><path d="M128 152H209L206 160Q202 164 196 164H142Q134 164 130 158Z" fill="#7f5430"/>
    ${ar(140, 178, 208, 178, WHITE, 6)}${drop(150, 172, 3, 0, '#cfeaf4')}${drop(192, 170, 3, 0, '#cfeaf4')}
    <path d="M8 150h60v60h-60z" fill="#b9dcec"/><path d="M8 150l5 -4h60l-5 4z" fill="#eef8fb"/><path d="M68 150l5 -4v60l-5 4z" fill="#86bbd6"/><path d="${rep(4, i => `M${20 + i * 12} 146v64M8 ${162 + i * 12}h60`)}" stroke="#86bbd6" stroke-width="1.500"/><path d="${rep(25, i => `M${11 + (i % 5) * 12} ${153 + Math.floor(i / 5) * 12}l3 4`)}" stroke="${WHITE}" stroke-width="2" stroke-linecap="round"/>
    ${shadow(92, 212, 13, 3)}${hanten(92, 212, 1.400)}
    ${blk(248, 196, 12, 12, 4)}${blk(260, 196, 12, 12, 4)}<path d="M244 197q14 -5 34 0q14 6 4 9q-20 4 -36 0q-10 -4 -2 -9z" fill="#8fc8e2" opacity=".6"/>${shadow(298, 210, 14, 3)}${hanten(298, 210, 1.450, { mouth: 'M-1.800 -26.400Q0 -28 1.800 -26.400' })}
    ${year(44, 20, '1861ねん')}${tag(134, 42, 'ふじさんの ふもと', 92, 100, 11.5)}${tag(272, 72, 'よこはま', 262, 96)}${tag(166, 68, 'ふねで')}${tag(238, 20, 'ほとんど とけた', null, null, 13)}
    ${tag(52, 226, '100トン', null, null, 14)}${tag(266, 226, '8トン', null, null, 14)}`);
  {
    const star = (r, q) => rep(10, i => { const a = (i * 36 - 90) * Math.PI / 180, R = i % 2 ? r * q : r; return `${i ? 'L' : 'M'}${(R * Math.cos(a)).toFixed(1)} ${(R * Math.sin(a)).toFixed(1)}`; }) + 'Z';
    add('ice-hist-goryokaku', '320 246', 'はこだての ごりょうかくの ほりは ほしの かたち。ふゆに はった かたく すきとおった こおりを きりだし「はこだてごおり」と して うった', `
      ${bg(246, '#dde8ee')}<path d="M0 0H320V34Q160 20 0 36Z" fill="#a9c3d6"/><path d="M0 40Q50 14 104 32Q210 10 320 36V50H0Z" fill="#c3d5e1"/>${fir(20, 78, 1)}${fir(46, 62, .8)}${fir(300, 74, 1)}${fir(272, 58, .8)}${fir(300, 140, 1)}
      <g transform="translate(160 102) scale(1 .62)"><path d="${star(122, .6)}" transform="translate(0 5)" fill="#b3c5d0"/><path d="${star(122, .6)}" fill="#f4f8fa"/><path d="${star(108, .6)}" fill="#7fbcd9"/><path d="${star(104, .6)}" transform="translate(0 4)" fill="#b5dff0"/><path d="${star(78, .62)}" transform="translate(0 7)" fill="#8b8f84"/><path d="${star(78, .62)}" fill="#a9c49a"/><path d="${star(62, .62)}" fill="#eef4f2"/></g>
      ${ln('M96 82l16 8M208 90l16 -8M122 146l10 -14M190 134l10 12', WHITE, 2.500)}
      ${fir(134, 112, .6)}${fir(186, 112, .6)}<path d="M144 98h32v15h-32z" fill="#e9dcc0"/><path d="M138 99l8 -11h28l8 11z" fill="#5d6c75"/><path d="M156 103h8v10h-8z" fill="#6a4a34"/>
      <path d="M0 176Q160 152 320 174V246H0Z" fill="#f4f8fa"/><path d="M0 196Q160 178 320 194V246H0Z" fill="#a9d6ea"/><path d="M150 214L162 200H236L246 214Z" fill="#4f8fb5"/>
      ${blk(56, 220, 34, 26, 10)}${blk(92, 220, 34, 26, 10)}${blk(74, 194, 34, 24, 10)}
      ${shadow(262, 216, 18, 3)}${hanten(262, 216, 1.800, { arm: arms('#3f6788', [[-6, -21.5, -13, -17], [6, -21.5, -6, -15]]) })}<path d="M242 186L222 212L214 210L236 183Z" fill="#c3cdd2"/><path d="M233 180l10 8" stroke="#8a5a38" stroke-width="5" stroke-linecap="round"/>
      ${shadow(34, 222, 16, 3)}${hanten(34, 222, 1.600, { arm: arms('#3f6788', [[-6, -21.5, -9, -13], [6, -21.5, 13, -19]]) })}
      ${tag(160, 16, 'ごりょうかくの ほり', null, null, 13.5)}${tag(52, 140, 'こおった ほり', 104, 151, 11.5)}${tag(160, 231, 'はこだてごおり', 112, 212, 13)}`);
  }
  {
    add('ice-hist-ryumon', '320 232', '1881ねん、はこだての こおりは はくらんかいで しょうを うけ、メダルに りゅうの もんが あったので「りゅうもんごおり」と よばれた', `
      ${bg(232, '#7d4a45')}<path d="M0 0H320V26H0Z" fill="#5f3431"/><path d="${rep(5, i => `M${i * 64} 24Q${32 + i * 64} 58 ${64 + i * 64} 24Z`)}" fill="#efe2c4"/><path d="${rep(5, i => `M${8 + i * 64} 28Q${32 + i * 64} 46 ${56 + i * 64} 28Z`)}" fill="#c9543f"/>
      <path d="M0 172H320V232H0Z" fill="#3f5f73"/><path d="M0 172H320V178H0Z" fill="#6d92a8"/><path d="${rep(9, i => `M${18 + i * 36} 186V232`)}" stroke="#33505f" stroke-width="3"/>
      ${shadow(106, 178, 50, 5)}<path d="M64 178L84 152H128L148 178Z" fill="#6a4324"/><path d="M64 178H148V183H64Z" fill="#8d5a30"/>
      <circle cx="109" cy="111" r="59" fill="#8f6d25"/><circle cx="106" cy="108" r="59" fill="#d9b04c"/><circle cx="106" cy="108" r="53" fill="#c0953a"/><circle cx="106" cy="108" r="49" fill="#e8c86e"/><path d="M62 84A50 50 0 0 1 96 59" stroke="#f9ebb8" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${ln('M82 146Q64 140 70 122Q78 106 102 116Q130 128 138 110Q144 92 122 90Q108 90 104 88', '#9a7424', 15)}${ln('M82 146Q64 140 70 122Q78 106 102 116Q130 128 138 110Q144 92 122 90Q108 90 104 88', '#c1953a', 9)}${ln('M82 146Q64 140 70 122Q78 106 102 116Q130 128 138 110Q144 92 122 90', '#9a7424', 2, ' stroke-dasharray="1 6"')}
      <path d="M78 140Q92 140 98 150Q88 156 76 153Z" fill="#9a7424"/>${ln('M84 118l-2 12l-8 2M82 130l4 6M124 121l4 12l-7 4M128 133l7 3', '#9a7424', 3.500)}
      <path d="M112 78Q94 70 82 80L64 88Q60 93 66 96L80 96L68 101Q70 106 80 105Q100 106 112 98Z" fill="#9a7424"/><path d="M108 80Q96 76 86 83L72 89Q82 92 92 90Q104 90 110 94Z" fill="#c1953a"/><path d="M96 76Q104 62 118 66Q108 68 104 78ZM104 80Q114 70 126 76Q116 76 110 86Z" fill="#9a7424"/><circle cx="88" cy="86" r="2.600" fill="${WHITE}"/><circle cx="88" cy="86" r="1.400" fill="${INK}"/>${ln('M66 90Q56 86 58 76M68 98Q58 102 60 112', '#9a7424', 2)}
      ${shadow(238, 180, 48, 6)}${blk(204, 178, 62, 66, 16)}
      ${year(236, 72, '1881ねん')}${tag(82, 200, 'りゅうの もん', 86, 143, 13)}${tag(232, 206, 'りゅうもんごおり', null, null, 14)}`);
  }
  add('ice-hist-perkins', '320 258', 'パーキンスの きかいは、きたいを おしちぢめて えきたいに もどし、また じょうはつさせて ひやす ことを くりかえす。1835ねんに みずを つづけて こおりに できた', `
    ${bg(258, '#c98f6f')}<path d="${rep(9, i => `M0 ${22 + i * 22}H320` + rep(5, k => `M${20 + k * 72 + (i % 2) * 36} ${i * 22}v22`))}" stroke="#b87c5d" stroke-width="2"/><path d="M0 204H320V258H0Z" fill="#8f6a4a"/><path d="M0 204H320V209H0Z" fill="#b18a63"/>
    <path d="M14 122H122V130H14Z" fill="#7f5430"/><path d="M20 130h7v78h-7zM108 130h7v30h-7z" fill="#6a4324"/><path d="M200 122H300V130H200Z" fill="#7f5430"/><path d="M290 130h7v78h-7z" fill="#6a4324"/>
    ${ln('M112 90H238', COLD, 7)}${ln('M250 118V160', HOT, 7)}${ln('M212 180H80', WARM, 7)}${ln('M80 172V118', COLD, 7)}
    <path d="M24 74H112L106 122H30Z" fill="#a9764a"/><path d="M94 74H112L106 122H90Z" fill="#7f5430"/><path d="M27 84H110M29 112H107" stroke="#4d5a60" stroke-width="3"/><path d="M24 74L32 66H104L112 74Z" fill="#8fc0dc"/>${blk(36, 78, 24, 19, 8)}${blk(68, 78, 24, 19, 8)}
    <path d="M238 66h30v54h-30z" fill="#7b888d"/><path d="M238 66h8v54h-8z" fill="#b5c0c4"/><path d="M261 66h7v54h-7z" fill="#56646b"/><path d="M234 62h38v7h-38zM234 115h38v7h-38z" fill="#4d5a60"/><path d="M250 42h6v22h-6z" fill="#d5dcdf"/><path d="M234 38L292 46" stroke="#6a4a34" stroke-width="6" stroke-linecap="round"/><path d="M282 46h6v76h-6z" fill="#4d5a60"/>
    <path d="M210 156H288L282 208H216Z" fill="#a9764a"/><path d="M270 156H288L282 208H266Z" fill="#7f5430"/><path d="M212 168H287M215 196H284" stroke="#4d5a60" stroke-width="3"/><path d="M210 156H288V162H210Z" fill="#8fc0dc"/>${wup(300, 176)}${wup(312, 170)}${wup(203, 160)}
    <path d="M68 166h24v26h-24z" fill="#56646b"/><path d="M68 166h7v26h-7z" fill="#93a1a6"/><path d="M80 166v-8" stroke="#d9b04c" stroke-width="5"/>
    ${[[136, 90, 90], [208, 90, 90], [250, 140, 180], [196, 180, -90], [112, 180, -90], [80, 146, 0]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="9" fill="${WHITE}"/><g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 -6L5.500 4H-5.500Z" fill="#c97f3e"/></g>`).join('')}
    ${shadow(154, 216, 24, 4)}${man(154, 216, 2.200, { coat: '#3f4f66', bottom: '#8d8371', hair: '#9a8f82', tails: 1, whisk: 1 })}
    ${tag(56, 24, 'ひやす', 48, 84, 13)}${tag(170, 58, 'みずが こおりに', 92, 68)}${tag(252, 20, 'ちぢめる', 253, 50, 13)}${tag(256, 220, 'ねつを だす', 246, 190)}${tag(60, 212, 'えきたいに', 82, 184)}
    ${tag(160, 244, 'まわしつづけて ひやす（1835ねん）', null, null, 12)}`);

  add('ice-hist-gorrie', '320 226', '1851ねん5がつ6にち、アメリカの ジョン・ゴーリーが「じんこうてきに こおりを つくる ほうほうの かいりょう」で とっきょを とった（だい8080ごう）', `
    ${bg(226, '#d9c9a0')}<path d="M196 0H320V126H196Z" fill="#8a6242"/><path d="M203 0H256V120H203ZM263 0H320V120H263Z" fill="#a9d8e6"/><path d="M203 92Q230 78 256 88V120H203ZM263 90Q290 76 320 88V120H263Z" fill="#7fae78"/>${palm(222, 114, .95)}${palm(278, 118, 1.050)}
    ${person(232, 194, 3, { hair: '#6b4d36', top: '#5a5148', legs: false, arm: arms('#5a5148', [[-6, -21.5, -13, -14], [6, -21.5, 10, -12]]) })}${ov(232, 194, 3, `<path d="M-3 -24H3L.8 -13H-.8Z" fill="${WHITE}"/><path d="M-3 -24L-1.500 -23L0 -17L-1.800 -14ZM3 -24L1.500 -23L0 -17L1.800 -14Z" fill="#3f3a34"/><path d="M-2.500 -23.500L2.500 -21.500V-23.500L-2.500 -21.500Z" fill="#33302c"/><path d="M-8.600 -34L-6.800 -33L-6.400 -26L-7.600 -27.500ZM8.600 -34L6.800 -33L6.400 -26L7.600 -27.500Z" fill="#6b4d36"/>`)}
    <path d="M0 154H320V226H0Z" fill="#8a5836"/><path d="M0 154H320V160H0Z" fill="#b67b4e"/>${shadow(278, 186, 30, 5)}
    <path d="M26 28L176 20L184 184L34 192Z" fill="#6a4228" opacity=".45"/><path d="M20 22L170 14L178 178L28 186Z" fill="#f3e6c2"/><path d="M27 29L164 21.500L171 172L34.500 179Z" fill="none" stroke="#c9ad74" stroke-width="2"/>
    ${t(97, 47, 'こおりを つくる', 14, '', 'middle', 700)}${t(98, 65, 'ほうほう', 14, '', 'middle', 700)}
    <path d="M44 98h24v34h-24z" fill="#8d9ca4"/><path d="M44 98h7v34h-7z" fill="#c3cdd2"/><path d="M41 94h30v5h-30zM41 131h30v5h-30zM54 80h4v14h-4z" fill="#4d5a60"/><circle cx="90" cy="114" r="15" fill="none" stroke="#5d6c75" stroke-width="4"/><path d="M90 99v30M75 114h30M68 114h22" stroke="#5d6c75" stroke-width="2.500"/>${ln('M56 80H122V96', '#c97f3e', 3)}${blk(112, 132, 32, 30, 10)}
    ${t(86, 160, 'とっきょ 8080ごう', 12, '#b23f2a', 'middle', 700)}<circle cx="158" cy="158" r="10" fill="#c9543f"/><circle cx="156" cy="156" r="6" fill="#df7a64"/>
    ${blk(258, 184, 34, 30, 11)}<path d="M252 185q20 -5 52 0q8 6 -6 7q-26 3 -44 0q-10 -4 -2 -7z" fill="#a9d6ea" opacity=".7"/>
    ${tag(268, 20, 'ゴーリー', 238, 72)}${tag(160, 206, '1851ねん5がつ6にち', null, null, 13)}`);

  add('ice-hist-linde', '320 238', '1879ねん、ドイツの カール・リンデが 5にんの なかまと「リンデせいひょうきがいしゃ」を つくった', `
    ${bg(238, '#c5d9dc')}${cloud(40, 66, .8)}<path d="M0 128Q80 84 170 112T320 100V170H0Z" fill="#9cbf98"/>
    ${smoke(262, 40)}<path d="M252 58h20v90h-20z" fill="#b5604a"/><path d="M265 58h7v90h-7z" fill="#8f4836"/><path d="M248 54h28v7h-28z" fill="#8f4836"/>
    <path d="M60 158V92L98 70V92L136 70V92L174 70V92L212 70V92H288V158Z" fill="#c17a5c"/><path d="M212 92H288V158H212Z" fill="#a9654a"/><path d="M60 92L98 70V92ZM98 92L136 70V92ZM136 92L174 70V92ZM174 92L212 70V92Z" fill="#8f4836"/><path d="M80 91L95 82V91ZM118 91L133 82V91ZM156 91L171 82V91ZM194 91L209 82V91Z" fill="#dcebee"/>${rep(3, i => win(68 + i * 24, 104, 15, 20))}${win(224, 104)}${win(258, 104)}
    <path d="M150 158V110Q170 96 196 110V158Z" fill="#4a3a30"/><circle cx="166" cy="134" r="15" fill="none" stroke="#8d9ca4" stroke-width="4"/><path d="M166 119v30M151 134h30" stroke="#8d9ca4" stroke-width="2.500"/><path d="M178 116h12v42h-12z" fill="#5f8a7c"/><path d="M178 116h4v42h-4z" fill="#8bb3a5"/>
    <path d="M0 156H320V238H0Z" fill="#b9a888"/><path d="M0 156H320V160H0Z" fill="#d6c8a8"/>
    ${blk(20, 172, 30, 24)}${blk(26, 148, 24, 18)}
    ${[['#5a5148', '#8a5a38', { beard: 0, whisk: 1 }], ['#4f6474', '#a87b4f', { whisk: 1 }], ['#4a4a55', '#6b4d36', { beard: 1, tie: '#7a3f3a' }], ['#6a5a4a', '#8d8371', { beard: 1 }], ['#3f5a50', '#5a4334', {}], ['#6a4a50', '#b08a5c', { whisk: 1 }]].map(([c, h, o], i) => { const x = 34 + i * 50.500, z = i === 2 ? 2 : 1.800; return shadow(x, 206, 19, 3.500) + man(x, 206, z, { coat: c, bottom: '#5d6c75', hair: h, tails: 1, ...o }); }).join('')}
    ${year(44, 20, '1879ねん')}${tag(168, 20, 'せいひょうきの かいしゃ', null, null, 12.5)}${tag(86, 116, 'リンデ', 128, 129, 12.5)}${tag(160, 222, '6にん', null, null, 12.5)}`);

  add('ice-hist-yokohama', '320 232', '1879ねん、よこはまの やまてに、にっぽんで さいしょの きかいで こおりを つくる かいしゃが できた', `
    ${bg(232, '#bfdfe8')}${cloud(48, 62, .8)}${cloud(286, 78, .6)}<path d="M0 132H320V232H0Z" fill="#5b9fc4"/><path d="M0 132H320V137H0Z" fill="#8fc8e2"/>${ship(48, 152, .72)}${ship(108, 140, .4)}
    <path d="M94 232Q112 160 152 140Q230 118 320 124V232Z" fill="#84b07a"/><path d="M94 232Q112 160 152 140L162 139Q136 168 130 232Z" fill="#b09a72"/><path d="M196 232Q214 190 262 182T320 172V184Q280 190 262 196T226 232Z" fill="#dcc79c"/>${tree(296, 128, 1.100)}${tree(312, 134, .9, '#4f8a6c')}
    ${works(168, 152, 106, 48)}${win(178, 110)}${win(200, 110)}${win(250, 110, 12)}<path d="M220 152V112Q231 100 243 112V152Z" fill="#4a3a30"/><path d="M226 118h12v34h-12z" fill="#8d9ca4"/><path d="M226 118h4v34h-4z" fill="#c3cdd2"/><path d="M223 115h18v5h-18z" fill="#4d5a60"/>
    <path d="M160 152H280V157H160Z" fill="#a9865e"/>${blk(142, 178, 26, 22, 8)}${blk(170, 180, 26, 22, 8)}${blk(156, 157, 26, 21, 8)}
    ${shadow(218, 190, 16, 3)}${hanten(218, 190, 1.500, { arm: arms('#3f6788', [[-6, -21.5, -13, -20], [6, -21.5, 9, -13]]) })}${shadow(286, 184, 16, 3)}${man(286, 184, 1.600, { coat: '#6a5a4a', bottom: '#d9c9a2', hair: '#a87b4f', whisk: 1, tails: 1 })}
    ${tag(172, 20, 'にっぽん さいしょの きかいの こおり', null, null, 11.5)}${year(44, 208, '1879ねん')}${tag(176, 212, 'よこはま・やまて', null, null, 12.5)}`);

  add('ice-hist-tokyo', '320 232', '1883ねん、にっぽんじんの おかねで つくった さいしょの せいひょうがいしゃ「とうきょうせいひょう」が きょうばしに でき、1884ねんから うりはじめた', `
    ${bg(232, '#f0dfc0')}<path d="M0 96h36v-18h30v18h26v60H0zM176 100h34v-22h40v18h34v-12h36v72H176z" fill="#d9c39a"/>
    <path d="M0 146H320V232H0Z" fill="#c4b08a"/><path d="M0 146H320V150H0Z" fill="#dccba6"/>
    ${works(20, 154, 134, 66, ['#c17a5c', '#9a5a42', '#5d6c75'])}${win(30, 98, 16, 22)}${win(54, 98, 16, 22)}${win(128, 98, 14, 22)}<path d="M80 154V102H120V154Z" fill="#4a3a30"/>${blk(84, 153, 15, 14, 5)}${blk(101, 153, 14, 14, 4)}${blk(92, 138, 15, 13, 5)}
    <path d="M0 182H124Q136 184 140 190V232H0Z" fill="#6fa9c8"/><path d="M0 182H124L128 185H0Z" fill="#4f8fb5"/><path d="M0 172Q62 142 124 172V190H112Q62 160 12 190H0Z" fill="#a9a294"/><path d="M0 172Q62 142 124 172V177Q62 147 0 177Z" fill="#c9c3b5"/><path d="M12 190Q62 160 112 190V194Q62 166 12 194Z" fill="#7f7a6e"/><path d="M2 172V156h8v12zM114 168v-12h8v16zM58 158v-12h8v12z" fill="#8d8779"/><path d="M4 157Q62 134 118 157" stroke="#8d8779" stroke-width="3.500" fill="none"/>
    ${ar(162, 118, 192, 118, COLD, 6)}
    <path d="M206 108h100v8H206z" fill="#4f7fa8"/><path d="M206 116h100v10l-10 5l-10 -5l-10 5l-10 -5l-10 5l-10 -5l-10 5l-10 -5l-10 5l-10 -5z" fill="#eef4f5"/><path d="M210 116h4v70h-4zM298 116h4v70h-4z" fill="#8a5a38"/>
    ${hanten(228, 188, 1.800, { arm: arms('#3f6788', [[-6, -21.5, -9, -13], [6, -21.5, 12, -14]]) })}<path d="M202 170H308V178H202Z" fill="#c79a63"/><path d="M206 178H304V202H206Z" fill="#8a5a38"/>${blk(244, 170, 24, 20, 7)}${blk(272, 170, 22, 20, 7)}
    ${shadow(184, 210, 16, 3)}${kimono(184, 210, 1.700, { top: '#8f6f96', arm: arms('#8f6f96', [[-6, -21.5, -9, -13], [6, -21.5, 13, -19]]) })}
    ${tag(104, 20, 'とうきょうせいひょう', null, null, 13)}${tag(87, 214, 'きょうばし（1883ねん）', null, null, 11.5)}${tag(243, 90, '1884ねんから うる', null, null, 12)}`);
  {
    const K = 10.6, rows = [['ほっかいどう', 17.82, '17えん82せん', `<path d="M-15 8L-4 -9L2 0L6 -6L16 8Z" fill="#7b9ab5"/><path d="M-9 -1L-4 -9L1 -1L-4 1Z" fill="${WHITE}"/>`], ['とちぎ', 15.5, '15えん50せん', `<path d="M-15 8L-5 -9L4 2L9 -3L16 8Z" fill="#6f9f69"/><path d="M-10 0L-5 -9L1 -1L-5 1Z" fill="${WHITE}"/>`], ['かながわ', 14.4, '14えん40せん', `<path d="M-15 8L-4 -8H3L16 8Z" fill="#7b9ab5"/><path d="M-8 -2L-4 -8H3L8 -2L0 0Z" fill="${WHITE}"/>`], ['きかい', 13.33, '13えん33せん', `<path d="M-13 8V-2l8 -5v5l8 -5v5h10v10z" fill="#c17a5c"/><path d="M7 -2v-10h5v10z" fill="#8f4836"/><path d="M-9 1h4v4h-4zM-1 1h4v4h-4z" fill="#f0d99a"/>`]];
    add('ice-hist-prices', '320 250', '1889ねんの こおり 1トンの ねだん。てんねんの こおりは ほっかいどう 17えん82せん、とちぎ 15えん50せん、かながわ 14えん40せん。きかいの こおりは 13えん33せんで いちばん やすい', `
      ${bg(250, '#a97c50')}<path d="M0 0H320V34H0Z" fill="#7d5236"/><path d="M0 34H320V38H0Z" fill="#c79a63"/><path d="M0 0H6V250H0ZM314 0H320V250H314Z" fill="#7d5236"/>
      ${rows.map(([n, v, p, ic], i) => { const y = 44 + i * 44, w = v * K, m = i === 3; return `<path d="M6 ${y - 6}h308v44H6z" fill="${m ? '#f0cf8e' : i % 2 ? '#dcc096' : '#e6cda6'}"/><path d="M6 ${y + 33}h308v5H6z" fill="#8a5f3b"/><g transform="translate(54 ${y + 4})">${ic}</g>${t(54, y + 27, n, 12, '', 'middle', m ? 700 : '')}<path d="M100 ${y + 7}h${w.toFixed(1)}v26h${(-w).toFixed(1)}z" fill="${m ? '#8fd0ea' : '#b9dcec'}"/><path d="M100 ${y + 7}l8 -6h${w.toFixed(1)}l-8 6z" fill="#eef8fb"/><path d="M${(100 + w).toFixed(1)} ${y + 7}l8 -6v26l-8 6z" fill="#86bbd6"/><path d="M107 ${y + 12}l5 9M116 ${y + 12}l3 5" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round"/>${t((100 + w - 8).toFixed(1), y + 25, p, 13, '', 'end', 700)}`; }).join('')}
      ${t(160, 23, '1トンの ねだん（1889ねん）', 14, '#fff', 'middle', 700)}
      ${tag(160, 233, 'きかいの こおりが いちばん やすい', null, null, 12.5)}`);
  }
  add('ice-hist-1897', '320 244', '1897ねん、きかいで つくる こおりが、うれる りょうで てんねんの こおりを おいこした。ふゆを またずに いちねんじゅう まちの ちかくで つくれる', `
    ${bg(244, '#f3e3c3')}<path d="M0 150L30 118L48 138L66 124L104 178H0Z" fill="#a9c1cf"/><path d="M17 132L30 118L43 133L34 137L28 131Z" fill="${WHITE}"/><path d="M214 178V148h22v-14h26v14h20v-20h38v50z" fill="#dfc79c"/>
    <path d="M0 176H320V244H0Z" fill="#c9a97c"/><path d="M0 176H320V180H0Z" fill="#e0c69b"/><path d="M0 182Q50 170 108 184Q104 204 52 206H0Z" fill="#cfe8f2"/><path d="M10 190h34l-5 8H6z" fill="#4f8fb5"/>
    ${ln('M20 34V160H304', '#8a7a69', 2.500)}${ln('M22 92Q160 84 300 80', '#6fa9c8', 6)}${ln('M22 154Q138 138 204 83C232 60 262 46 300 38', '#c9543f', 6)}
    <path d="M203 96V196" stroke="#8a7a69" stroke-width="2" stroke-dasharray="4 4"/><circle cx="203" cy="83.500" r="11" fill="${WHITE}"/><circle cx="203" cy="83.500" r="7" fill="#e5b844"/>
    ${works(246, 208, 66, 32)}${win(251, 184, 9, 14)}${win(294, 184, 9, 14)}<path d="M265 208v-24h22v24z" fill="#4a3a30"/>${blk(268, 207, 12, 11, 4)}
    ${blk(56, 202, 20, 16, 7)}${blk(150, 206, 14, 12, 5)}
    ${shadow(126, 212, 16, 3)}${hanten(126, 212, 1.450)}
    ${tag(62, 20, 'うれる りょう')}${tag(262, 22, 'きかいの こおり', 282, 43)}${tag(86, 62, 'てんねんの こおり', 100, 87.500)}${tag(203, 126, 'おいこした', null, null, 12)}${year(203, 200, '1897ねん', '#c9543f')}
    ${t(160, 233, 'いちねんじゅう まちの ちかくで つくれる', 12.5, '', 'middle', 700)}`);

  add('ice-hist-fridge', '320 246', '1930ねんの こくさん さいしょの いえの でんき れいぞうこは、ようりょう 125リットル、おもさ 157キロ、ねだん 720えん。こおりも つくれた', `
    ${bg(246, '#dce6da')}<path d="${rep(7, i => `M0 ${22 + i * 26}H320`)}${rep(12, i => `M${14 + i * 27} 0V200`)}" stroke="#c6d6c8" stroke-width="1.500"/><path d="M0 196H320V246H0Z" fill="#a97c50"/><path d="M0 196H320V201H0Z" fill="#8a5f3b"/><path d="M0 220H320" stroke="#946a42" stroke-width="1.500"/>
    ${shadow(92, 228, 62, 7)}${mtop(92, 226, 1.420)}
    <path d="M140 180h72v7h-72z" fill="#c79a63"/><path d="M146 187h6v43h-6zM200 187h6v43h-6z" fill="#8a5a38"/><path d="M148 164l9 -8h50l-7 8z" fill="#dfe6e8"/><path d="M148 164h52v16h-52z" fill="#a9b6bb"/><path d="M200 164l7 -8v15l-7 9z" fill="#7d8b91"/>${rep(3, i => blk(154 + i * 15, 163, 10, 9, 4))}
    ${shadow(278, 230, 28, 5)}${kimono(278, 230, 2.550, { top: '#6f8fa8', ap: 1, arm: arms('#6f8fa8', [[-6, -21.5, -14, -24], [6, -21.5, 9, -13]]) })}
    ${year(92, 16, '1930ねん')}${tag(200, 44, '125リットル', null, null, 13)}${tag(190, 70, '157キロ', null, null, 13)}${tag(188, 96, '720えん', null, null, 13)}${tag(186, 128, 'こおりも つくれた', 175, 152, 11.5)}`);
  {
    // ちいさい ひと（かるい かきかた）
    const mini = (x, y, c, h, o = '', f = 0) => `<g transform="translate(${x} ${y})"><path d="M-6 -20h12v19h-5l-1 -8l-1 8h-5z" fill="#5d6c75"/><path d="M-8 -30H8L11 -14H-11Z" fill="${c}"/><path d="M-3 -30H3L0 -19Z" fill="${WHITE}"/><circle cy="-39" r="10.500" fill="${SK}"/><path d="M-11 -37Q-13 -52 0 -52T11 -37Q6 -45 0 -44T-11 -37Z" fill="${h}"/>${o}<path d="M-3.700 -38h.1M3.700 -38h.1" stroke="${INK}" stroke-width="2.600" stroke-linecap="round"/>${f ? '' : `<path d="M-2 -34q2 2 4 0" stroke="${INK}" fill="none"/>`}</g>`;
    const W = [['ひむろ', 'しまう', '#c6d9e4', `<path d="M-32 0Q-24 -44 0 -46Q24 -44 32 0Z" fill="#c9a24c"/><path d="M0 -46Q24 -44 32 0H16Q14 -34 0 -46Z" fill="#a98238"/><path d="M-20 0Q-16 -30 0 -31Q16 -30 20 0Z" fill="#4c3828"/>${blk(-15, -2, 13, 11, 4)}${blk(0, -2, 13, 11, 4)}<path d="M-18 0h36v-3h-36z" fill="#dcb968"/>`],
      ['テューダー', 'はこぶ', '#a9d3e6', `<path d="M-40 -8H40V6H-40Z" fill="#5b9fc4"/>${ship(8, -2, .52)}${blk(-9, -11, 8, 7, 2)}${blk(4, -11, 8, 7, 2)}${mini(-22, 4, '#4a6a5a', '#7b5538')}`],
      ['パーキンス', 'きかい', '#d9a98c', `<path d="M6 -38h17v38H6z" fill="#7b888d"/><path d="M6 -38h5v38H6z" fill="#b5c0c4"/><path d="M3 -41h23v5H3zM3 -4h23v4H3z" fill="#4d5a60"/><path d="M12 -52h4v12h-4z" fill="#d5dcdf"/><path d="M-2 -55L28 -50" stroke="#6a4a34" stroke-width="4" stroke-linecap="round"/>${mini(-14, 2, '#3f4f66', '#9a8f82')}`],
      ['ゴーリー', 'きかい', '#cfd8a8', `<path d="M4 -46h26v34H4z" fill="#f3e6c2"/><path d="M8 -40h18M8 -35h12" stroke="#b9a070" stroke-width="2"/><circle cx="25" cy="-17" r="4" fill="#c9543f"/>${blk(10, -18, 11, 11, 4)}${blk(8, 1, 16, 12, 5)}${mini(-14, 2, '#5a5148', '#6b4d36')}`],
      ['なかがわ', 'はこだて', '#dde8ee', `<g transform="translate(12 -32) scale(1 .7)"><path d="M0 -26L7 -9L25 -8L11 3L16 21L0 11L-16 21L-11 3L-25 -8L-7 -9Z" fill="#7fbcd9"/><path d="M0 -14L4 -5L14 -4L6 2L9 11L0 6L-9 11L-6 2L-14 -4L-4 -5Z" fill="#a9c49a"/></g>${blk(6, 1, 20, 15, 6)}${mini(-15, 2, '#3f6788', '#33302c', `<path d="M-11 -42Q0 -47 11 -42v3Q0 -44 -11 -39Z" fill="${WHITE}"/>`)}`],
      ['リンデ', 'かいしゃ', '#c5d9dc', `<path d="M-2 0V-28l10 -8v8l10 -8v8l10 -8v36z" fill="#c17a5c"/><path d="M26 -30v-20h6v50h-6z" fill="#8f4836"/><path d="M3 -20h6v8H3zM14 -20h6v8h-6z" fill="#f0d99a"/>${mini(-14, 2, '#4a4a55', '#6b4d36', `<path d="M-10.500 -39Q-9 -26 0 -25T10.500 -39Q5 -33 0 -34T-10.500 -39Z" fill="#6b4d36"/>`, 1)}`],
      ['とうきょう', 'せいひょう', '#f0dfc0', `${ov(0, 0, .72, works(-36, 0, 74, 40, ['#b5604a', '#8f4836', '#5d6c75']) + win(-28, -32, 12, 14) + win(18, -32, 8, 14))}<path d="M-8 0v-20h14V0z" fill="#4a3a30"/>${blk(-24, 3, 15, 12, 5)}${blk(8, 3, 15, 12, 5)}`],
      ['とうしば', 'れいぞうこ', '#dce6da', `${mtop(-8, 2, .42)}${blk(16, 1, 14, 12, 5)}`]];
    add('ice-hist-people', '320 246', 'すこしずつ いまの かたちに した ひとたち：ひむろ、テューダー、パーキンス、ゴーリー、なかがわ かへえ、リンデと よこはまの かいしゃ、とうきょうせいひょう、とうしば', `
      ${W.map(([a, b, c, g], i) => { const x = (i % 4) * 80, y = i > 3 ? 123 : 0; return `<path d="M${x} ${y}h80v123h-80z" fill="${c}"/><path d="M${x} ${y + 72}h80v51h-80z" fill="${['#d6c193', '#a9cbd8', '#cfae90', '#c4cc98', '#b5d0de', '#cdbb95', '#d9c092', '#c9b48c'][i]}"/><g transform="translate(${x + 40} ${y + 76})">${g}</g>${t(x + 40, y + 98, a, 12.5, '', 'middle', 700)}${t(x + 40, y + 114, b, 11.5)}`; }).join('')}
      ${[80, 160, 240].map(x => [40, 163].map(y => `<circle cx="${x}" cy="${y - 28}" r="9" fill="${WHITE}"/>${tri(x + .5, y - 28, 90, '#c97f3e')}`).join('')).join('')}`);
  }
})();
