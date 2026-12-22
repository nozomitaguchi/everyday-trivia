// 場面の図 まちのなか その9（しんごうの かわりかた・ぜんぶ あかの じかん・でんきゅうの しんごう）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, shadow, cloud, tree, person, add } = window.AHA_SCENE;
  // 横顔の子。(x, y) は腰
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const kid = (x, y, s, o = {}) => {
    const { rot = 0, head = 0, flip = 1, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', skin = '#f3cfae', long = false, armN = [[0, -13], [3, -7], [6, -2]], armF, legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], toe = 0, happy = false } = o;
    const leg = (l, c) => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${e.join(' ')}) rotate(${toe})" d="M-.5 1.500H3.500" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const arm = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${top}" stroke-width="4.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${skin}"/>`; };
    return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s}) rotate(${rot})">${armF ? arm(armF) : ''}${leg(legF, bottom)}${leg(legN, bottom)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${top}"/><path d="M-5 2L-5 -13Q-4 -18 0 -18Q-2 -10 -1.500 2Z" fill="${INK}" opacity=".1"/><g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${skin}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${skin}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${skin}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/></g>${arm(armN)}</g>`;
  };
  // 横から見た車（右むき）。(x, y) はタイヤの下
  const car = (x, y, s, c, d, flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})"><path d="M-30 -6V-13Q-30 -18 -24 -19L-18 -20L-11 -30Q-9 -33 -5 -33H6Q9 -33 11 -30L18 -20L25 -18Q31 -17 31 -11V-6Z" fill="${c}"/><path d="M-30 -11H31V-6H-30Z" fill="${d}"/><path d="M-13 -20L-8 -28.500H-1V-20ZM2 -20V-28.500H7L13 -20Z" fill="#dcebee"/><path d="M27 -16h4v4h-4z" fill="#f2cf6b"/><circle cx="-17" cy="-6" r="6.500" fill="${INK}"/><circle cx="18" cy="-6" r="6.500" fill="${INK}"/><circle cx="-17" cy="-6" r="2.800" fill="#b7bdbf"/><circle cx="18" cy="-6" r="2.800" fill="#b7bdbf"/></g>`;
  // 前（back なら後ろ）から見た車。(x, y) は地面
  const carF = (x, y, s, c, d, back = false) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-19 -5h8v5h-8zM11 -5h8v5h-8z" fill="${INK}"/><path d="M-21 -5V-16Q-21 -20 -17 -21L-13 -31Q-12 -33 -9 -33H9Q12 -33 13 -31L17 -21Q21 -20 21 -16V-5Q21 -3 19 -3H-19Q-21 -3 -21 -5Z" fill="${c}"/><path d="M-21 -9H21V-5Q21 -3 19 -3H-19Q-21 -3 -21 -5Z" fill="${d}"/><path d="M-13.500 -21L-10.500 -29.500H10.500L13.500 -21Z" fill="#cfe3ea"/>${back ? `<rect x="-19" y="-17" width="7" height="4" rx="1.500" fill="#8f3b30"/><rect x="12" y="-17" width="7" height="4" rx="1.500" fill="#8f3b30"/>` : `<circle cx="-15" cy="-14.500" r="3.400" fill="#fbeeb4"/><circle cx="15" cy="-14.500" r="3.400" fill="#fbeeb4"/><rect x="-8" y="-16" width="16" height="3" rx="1.500" fill="${d}"/>`}<rect x="-5.500" y="-9" width="11" height="4" rx="1" fill="${WHITE}"/></g>`;

  // 信号の灯。c は r y g、on で光る
  const LC = { r: ['#d9503f', '#f3a295', '#7a4a42'], y: ['#e5b844', '#f8e3a0', '#85724a'], g: ['#25a58c', '#a5ebd9', '#3f6b62'] };
  const n1 = v => +v.toFixed(1);
  const lamp = (x, y, r, c, on, halo = on) => `${halo ? `<circle cx="${x}" cy="${y}" r="${n1(r * 1.9)}" fill="${LC[c][0]}" opacity=".25"/>` : ''}<circle cx="${x}" cy="${y}" r="${r}" fill="${LC[c][on ? 0 : 2]}"/>${on ? `<circle cx="${n1(x - r * 0.28)}" cy="${n1(y - r * 0.3)}" r="${n1(r * 0.42)}" fill="${LC[c][1]}"/>` : ''}<path d="M${n1(x - r * 1.05)} ${n1(y - r * 0.3)}a${n1(r * 1.09)} ${n1(r * 1.09)} 0 0 1 ${n1(r * 2.1)} 0" stroke="#36424a" stroke-width="${n1(r * 0.3)}" fill="none" stroke-linecap="round"/>`;
  // 横の信号：左から あお・きいろ・あか。たての信号：上から あか・きいろ・あお
  const hsig = (x, y, s, on) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-52" y="-19" width="104" height="38" rx="18" fill="#48555c"/><rect x="-52" y="-19" width="104" height="33" rx="16.500" fill="#5d6c75"/>${['g', 'y', 'r'].map((c, i) => lamp(i * 31 - 31, 0, 12, c, c === on)).join('')}</g>`;
  const vsig = (x, y, s, on) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-19" y="-52" width="38" height="104" rx="18" fill="#48555c"/><rect x="-19" y="-52" width="33" height="104" rx="16.500" fill="#5d6c75"/>${['r', 'y', 'g'].map((c, i) => lamp(0, i * 31 - 31, 12, c, c === on)).join('')}</g>`;
  const town = (y, c, l) => `<path d="M0 ${y}${l.map(([x, h]) => `V${y - h}H${x}`).join('')}V${y}Z" fill="${c}"/>`;
  // 右むきの やじるし（まっすぐな 線）
  const going = (x1, y1, x2, y2, c = '#e09d62', w = 5, dash = '') => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, L = Math.hypot(x2 - x1, y2 - y1); return `<g transform="translate(${n1(x2)} ${n1(y2)}) rotate(${n1(a)})"><path d="M${n1(-L)} 0H${n1(-w * 1.6)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/><path d="M0 0L${n1(-w * 2)} ${n1(-w * 1.3)}V${n1(w * 1.3)}Z" fill="${c}"/></g>`; };
  // はしら。(x, y) は足もと
  const pole = (x, y, h, w = 7) => `<path d="M${x - w / 2} ${y - h}h${w}v${h}h${-w}z" fill="#8d9ca4"/><path d="M${n1(x + w * 0.1)} ${y - h}h${n1(w * 0.4)}v${h}h${n1(-w * 0.4)}z" fill="#74848c"/>`;
  const bar = (x1, x2, y, w = 6) => `<path d="M${x1} ${y}H${x2}" stroke="#8d9ca4" stroke-width="${w}" stroke-linecap="round"/>`;
  // かんちき（したむきの はこ）と、ひかり
  const det = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-2 -10h4v6h-4z" fill="#74848c"/><path d="M-11 -5H11V8H-11Z" fill="#e6eaea"/><path d="M4 -5H11V8H4Z" fill="#c3ccd0"/><path d="M-8 8H8L6 12H-6Z" fill="#36424a"/></g>`;
  const beam = (x, y, y2, w) => `<path d="M${x - 5} ${y}h10L${x + w} ${y2}H${x - w}Z" fill="#f7e08a" opacity=".5"/>`;
  // おしボタンの はこ
  const btn = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-14" y="-21" width="28" height="42" rx="4" fill="#c4972c"/><rect x="-14" y="-21" width="24" height="42" rx="4" fill="#e5b844"/><rect x="-10" y="-16" width="16" height="8" rx="1.500" fill="#fffdf8"/><circle cx="-2" cy="7" r="8.500" fill="#c4972c"/><circle cx="-2" cy="6" r="6.500" fill="#d9503f"/><circle cx="-4" cy="4" r="2.200" fill="#f3a295"/></g>`;
  const clock = (x, y, r, h, m) => { const p = (a, l) => `L${n1(x + Math.sin(a * Math.PI / 180) * l)} ${n1(y - Math.cos(a * Math.PI / 180) * l)}`; return `<circle cx="${x}" cy="${y}" r="${r}" fill="#a97b55"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.82)}" fill="${WHITE}"/><path d="M${x} ${y}${p(h, r * 0.42)}" stroke="${INK}" stroke-width="${n1(r * 0.13)}" stroke-linecap="round"/><path d="M${x} ${y}${p(m, r * 0.64)}" stroke="${INK}" stroke-width="${n1(r * 0.09)}" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.1)}" fill="#c9634e"/>`; };
  // ひとの しんごう（うえが あか）。(x, y) は まんなか、大きさ 62×118
  const stand = c => `<g fill="${c}"><circle cy="-15" r="4.500"/><path d="M-6 -9.500H6Q7.500 -9 7.500 -7V4H5V-5H4.500V19H.6V6H-.6V19H-4.500V-5H-5V4H-7.500V-7Q-7.500 -9 -6 -9.500Z"/></g>`;
  const walk = c => `<g fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round"><circle cx="1" cy="-15" r="4.500" fill="${c}" stroke="none"/><path d="M.5 -7V3" stroke-width="7"/><path d="M1 3L6 9.500L8 17.500M-.5 3L-3 10L-9 16.500" stroke-width="4"/><path d="M1.500 -7L6.500 -1L11 .5M-1 -7L-6 -2L-7.500 3.500" stroke-width="3.200"/></g>`;
  const ped = (x, y, s, red) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-31" y="-59" width="62" height="118" rx="7" fill="#74848c"/><rect x="-31" y="-59" width="57" height="118" rx="7" fill="#8d9ca4"/><circle cy="${red ? -27 : 28}" r="40" fill="${red ? '#d9503f' : '#25a58c'}" opacity=".22"/><path d="M-25 -52H25V-2H-25ZM-25 3H25V53H-25Z" fill="#23282c"/><path d="M-28 -52H28L25 -47H-25ZM-28 3H28L25 8H-25Z" fill="#4a5a63"/><g transform="translate(0 -26) scale(1.150)">${stand(red ? '#f0604d' : '#4a4240')}</g><g transform="translate(0 29) scale(1.150)">${walk(red ? '#3b4a47' : '#3fd0b2')}</g></g>`;
  // まうえから 見た 車（上むき）
  const carT = (x, y, r, c, d, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-9" y="-16" width="20" height="35" rx="6" fill="#2a2924" opacity=".18"/><rect x="-10" y="-18" width="20" height="35" rx="6" fill="${d}"/><rect x="-10" y="-18" width="17.500" height="35" rx="6" fill="${c}"/><path d="M-7.500 -7Q0 -11 7.500 -7L6 -2H-6ZM-6 9H6L7 13H-7Z" fill="#dcebee"/><path d="M-8 -16.500h4M4 -16.500h4" stroke="#fbeeb4" stroke-width="2.400" stroke-linecap="round"/></g>`;
  // まうえから 見た こうさてん。(x, y) まんなか、r は 道の 半分の はば、w h は かたがわの 長さ
  const cross = (x, y, r, w, h, id, k = 1) => { const a = r + 5 * k, b = r + 16 * k, st = r + 21 * k, n = Math.round(r / 5.4); let z = ''; const p = r * 2 / n; for (let i = 0; i < n; i++) { const q = -r + p * i + p * 0.22, v = p * 0.56; z += `M${n1(x + q)} ${n1(y - b)}h${n1(v)}v${n1(b - a)}h${n1(-v)}zM${n1(x + q)} ${n1(y + a)}h${n1(v)}v${n1(b - a)}h${n1(-v)}zM${n1(x - b)} ${n1(y + q)}v${n1(v)}h${n1(b - a)}v${n1(-v)}zM${n1(x + a)} ${n1(y + q)}v${n1(v)}h${n1(b - a)}v${n1(-v)}z`; }
    return `<path d="M${x - w} ${y - r}H${x - r}V${y - h}H${x + r}V${y - r}H${x + w}V${y + r}H${x + r}V${y + h}H${x - r}V${y + r}H${x - w}Z" fill="#6f7b82" stroke="#e0d3ba" stroke-width="${10 * k}" paint-order="stroke"/><path d="${z}" fill="${WHITE}"/><path d="M${x} ${y - h}V${y - st}M${x} ${y + st}V${y + h}M${x - w} ${y}H${x - st}M${x + st} ${y}H${x + w}" stroke="${WHITE}" stroke-width="1.800" stroke-dasharray="7 5"/><path d="M${x - r} ${y + st}H${x}M${x} ${y - st}H${x + r}M${x - st} ${y - r}V${y}M${x + st} ${y}V${y + r}" stroke="${WHITE}" stroke-width="3"/>`; };
  const bush = (x, y, r) => `<circle cx="${x + 2}" cy="${y + 3}" r="${r}" fill="#2a2924" opacity=".13"/><circle cx="${x}" cy="${y}" r="${r}" fill="#5f9f7f"/><circle cx="${n1(x - r * 0.25)}" cy="${n1(y - r * 0.25)}" r="${n1(r * 0.55)}" fill="#7fb795"/>`;
  const SKY = '#dcebee', FAR = '#c3d8de', WALK = '#e0d3ba', CURB = '#b7ab94', ROAD = '#6f7b82', GRASS = '#b9c9a8';
  const RED = ['#c9634e', '#a84c39'], BLUE = ['#6a98bd', '#4f7fa8'], GREEN = ['#5f9f7f', '#46806a'], YEL = ['#e5b844', '#c4972c'];
  const wk = { armN: [[0, -13], [5, -7], [10, -5]], armF: [[0, -13], [-5, -7], [-8, -2]], legN: [[1, 0], [6, 8], [9, 16]], legF: [[-1, 0], [-3, 9], [-10, 15]] };
  const side = (y, h, walkY, H) => `<rect y="${y - 6}" width="320" height="8" fill="${GRASS}"/><rect y="${y}" width="320" height="${h}" fill="${ROAD}"/><rect y="${walkY}" width="320" height="${H - walkY}" fill="${WALK}"/><rect y="${walkY}" width="320" height="4" fill="${CURB}"/>`;

  // ---------- かわりかたは 3つ ----------
  add('signal-control-types', '320 226', 'しんごうのかわりかたは3つ。じかんでかわる、くるまをみつけてかわる、ボタンでかわる', `
    ${bg(226, SKY)}<rect x="107" width="106" height="226" fill="#dfe9dc"/><rect x="213" width="107" height="226" fill="#f3e6d6"/>
    ${town(152, FAR, [[14, 20], [36, 44], [66, 26], [88, 50], [107, 32]])}${town(152, '#c9d8c4', [[107, 0], [126, 34], [150, 18], [184, 0], [213, 26]])}${town(152, '#e2cfb4', [[213, 0], [232, 26], [262, 48], [290, 20], [320, 38]])}
    <rect y="150" width="320" height="30" fill="${ROAD}"/><path d="M0 165H107M213 165H320" stroke="${WHITE}" stroke-width="2" stroke-dasharray="9 7"/><rect y="178" width="320" height="48" fill="${WALK}"/><rect y="178" width="320" height="4" fill="${CURB}"/>
    ${pole(18, 186, 78, 6)}${bar(18, 60, 108, 5)}${clock(56, 58, 24, 120, 0)}<path d="M56 82V96" stroke="#74848c" stroke-width="4"/>${hsig(56, 110, 0.72, 'g')}
    ${beam(150, 66, 174, 26)}${pole(200, 186, 142, 6)}${bar(150, 200, 46, 5)}${det(150, 55)}<path d="M120 152V178" stroke="${WHITE}" stroke-width="4"/>${car(153, 174, 0.92, BLUE[0], BLUE[1], -1)}
    ${pole(292, 188, 142, 8)}${btn(290, 122, 1)}${shadow(246, 189, 16, 3)}${kid(246, 158, 1.5, { head: -8, armN: [[0, -13], [10, -17], [25, -19]], top: '#c9634e' })}
    <path d="M107 0V226M213 0V226" stroke="${WHITE}" stroke-width="4"/>
    ${T(53, 24, 'じかんで', 14, '', 'middle', 700)}${T(160, 24, 'くるまを みて', 14, '', 'middle', 700)}${T(267, 24, 'ボタンで', 14, '', 'middle', 700)}
    ${T(53, 208, 'ていしゅうきしき', 11.5)}${T(160, 208, 'かんのうしき', 12)}${T(267, 208, 'おしボタンしき', 12)}`);

  // ---------- 点せいぎょ ----------
  add('signal-point-control', '320 220', 'てんせいぎょは、こうさてんごとに1だいずつばらばらにきりかえる', `
    ${bg(220, SKY)}${cloud(108, 24, 0.55)}${cloud(222, 34, 0.5)}${town(136, FAR, [[14, 26], [70, 44], [92, 0], [118, 30], [190, 52], [212, 0], [238, 36], [300, 24], [320, 48]])}
    <rect y="130" width="320" height="90" fill="${GRASS}"/><path d="M0 146H320V188H0Z" fill="${ROAD}" stroke="${WALK}" stroke-width="12" paint-order="stroke"/>
    ${[53, 160, 267].map(x => `<path d="M${x + 2} 130H${x + 26}L${x + 40} 220H${x + 6}Z" fill="${ROAD}"/><path d="M${x + 14} 130L${x + 16} 144M${x + 21} 192L${x + 24} 220" stroke="${WHITE}" stroke-width="1.800" stroke-dasharray="6 5"/>`).join('')}
    <path d="M0 167H48M100 167H154M206 167H260M312 167H320" stroke="${WHITE}" stroke-width="2" stroke-dasharray="9 7"/>
    ${[[53, 'g', 120, 0], [160, 'r', 90, 0], [267, 'y', 70, 0]].map(([x, c, h, m]) => `${shadow(x - 12, 141, 9, 2)}${pole(x - 12, 141, 74, 6)}<path d="M${x} 48V60" stroke="#74848c" stroke-width="4"/>${hsig(x, 72, 0.8, c)}${clock(x, 34, 19, h, m)}`).join('')}
    ${car(108, 164, 0.62, RED[0], RED[1])}${car(228, 164, 0.62, YEL[0], YEL[1])}
    ${tag(160, 204, 'こうさてんごとに ばらばら', null, null, 13)}`);

  // ---------- 青が つながる ----------
  add('green-wave', '320 240', 'くるまのおおいみちはあおをながくし、となりのしんごうとタイミングをあわせて、くるまがとまらずにすすめるようにする', `
    ${bg(240, SKY)}${cloud(250, 34, 0.8)}<path d="M0 106Q60 82 130 98T320 92V120H0Z" fill="#a9c9a4"/>
    <path d="M0 52H28L74 74V150H0ZM320 40H296L248 70V150H320Z" fill="#d9c4a2"/><path d="M28 52L74 74V150H28ZM296 40L248 70V150H296Z" fill="#c2aa86"/><path d="M80 80H108L128 90V130H80ZM242 78H222L202 90V130H242Z" fill="${FAR}"/><path d="M6 66h14v12H6zM6 90h14v12H6zM302 58h12v12h-12zM302 84h12v12h-12z" fill="#a9c8d4"/>
    <rect y="106" width="320" height="134" fill="${GRASS}"/><path d="M164 104H188L420 240H-68Z" fill="${WALK}"/>
    <path d="M168 104H184L372 240H-20ZM0 178H320V198H0ZM0 140H320V149H0ZM0 121H320V125H0Z" fill="${ROAD}"/>
    <path d="M175.500 104H176.500L179 240H173Z" fill="${WHITE}"/><path d="M172 104L78 240M180 104L274 240" stroke="${WHITE}" stroke-width="1.800" stroke-dasharray="8 9"/>
    ${pole(141, 121, 34, 2)}${bar(141, 152, 88, 1.6)}${hsig(154, 89, 0.24, 'g')}
    ${pole(104, 140, 70, 4)}${bar(104, 132, 71, 3)}${hsig(134, 73, 0.46, 'g')}
    ${pole(36, 180, 146, 8)}${bar(36, 92, 36, 6)}${hsig(92, 40, 0.94, 'g')}
    ${shadow(160, 135, 7, 1.5)}${carF(160, 135, 0.34, ...YEL, true)}${shadow(151, 174, 16, 2.5)}${carF(151, 174, 0.76, ...BLUE, true)}${shadow(48, 232, 34, 5)}${carF(48, 232, 1.45, ...RED, true)}${shadow(240, 176, 14, 2.5)}${carF(238, 174, 0.7, ...GREEN)}
    ${going(80, 176, 122, 134, '#f0b27a', 6)}
    ${tag(214, 218, 'あおが じゅんばんに つながる')}`);

  // ---------- こうつう かんせい センター ----------
  {
    const tile = (y, c) => `<g transform="translate(8 ${y})"><path d="M8 0H60Q68 0 68 8V40Q68 48 60 48H8Q0 48 0 40V8Q0 0 8 0Z" fill="${SKY}"/><path d="M0 30H68V40Q68 48 60 48H8Q0 48 0 40Z" fill="${ROAD}"/>${beam(26, 18, 42, 13)}<path d="M58 34V7H26" stroke="#8d9ca4" stroke-width="3.500" fill="none"/>${det(26, 12, 0.72)}${car(20, 44, 0.46, ...c, -1)}</g>`;
    const cop = x => `<path d="M${x - 17} 196V178Q${x - 16} 168 ${x - 6} 166H${x + 6}Q${x + 16} 168 ${x + 17} 178V196Z" fill="#3f5a7c"/><path d="M${x - 11} 196V182Q${x - 11} 176 ${x - 5} 176H${x + 5}Q${x + 11} 176 ${x + 11} 182V196Z" fill="#8a6449"/><path d="M${x - 4} 160h8v8h-8z" fill="#e8b993"/><circle cx="${x}" cy="154" r="10.500" fill="#4a3a30"/><path d="M${x - 11.5} 152Q${x - 12} 141 ${x} 141T${x + 11.5} 152Z" fill="#34435a"/>`;
    add('traffic-control-center', '320 236', 'かんちきのじょうほうがけいさつのこうつうかんせいセンターのコンピューターにあつまり、しんごうをきりかえる', `
      ${bg(236, '#b9d3da')}${cloud(276, 26, 0.6, '#dcebee')}<rect y="192" width="320" height="44" fill="${GRASS}"/>
      ${tile(10, BLUE)}${tile(66, RED)}${tile(122, YEL)}
      <rect x="100" y="20" width="126" height="178" fill="#d9c4a2"/><rect x="94" y="14" width="138" height="9" rx="3" fill="#4f7fa8"/><rect x="106" y="28" width="114" height="168" fill="#56677c"/><rect x="106" y="178" width="114" height="18" fill="#46566b"/>
      <rect x="110" y="36" width="106" height="76" rx="4" fill="#23303c"/><rect x="114" y="40" width="98" height="68" fill="#2f4a5c"/><path d="M114 58H212M114 88H212M136 40V108M166 40V108M194 40V108" stroke="#8fb4c4" stroke-width="4"/><path d="M136 58H194M166 58V88" stroke="#e5b844" stroke-width="4"/>${[[136, 58, 0], [166, 58, 1], [194, 58, 0], [136, 88, 1], [166, 88, 0], [194, 88, 1]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="5" fill="${r ? '#d9503f' : '#3fd0b2'}"/>`).join('')}
      <path d="M108 142H218V150H108Z" fill="#a97b55"/><path d="M108 150H218V178H108Z" fill="#8a6449"/><path d="M122 120h28v18h-28zM176 120h28v18h-28z" fill="#36424a"/><path d="M125 123h22v12h-22zM179 123h22v12h-22z" fill="#8fd0c4"/><path d="M134 138h4v4h-4zM188 138h4v4h-4z" fill="#36424a"/>${cop(136)}${cop(190)}
      ${going(79, 40, 98, 66, '#e09d62', 4)}${going(79, 90, 98, 90, '#e09d62', 4)}${going(79, 142, 98, 114, '#e09d62', 4)}
      ${pole(303, 196, 156, 6)}${hsig(274, 64, 0.62, 'g')}${hsig(274, 112, 0.62, 'r')}${going(230, 82, 246, 68, '#e09d62', 4)}${going(230, 94, 246, 108, '#e09d62', 4)}
      ${tag(54, 184, 'かんちき', 39, 135)}${tag(160, 219, 'けいさつの コンピューター')}${tag(272, 144, 'しんごうを')}${tag(272, 166, 'きりかえる')}`);
  }

  // ---------- かんちき ----------
  add('vehicle-detector', '320 230', 'みちのうえについたかんちきが、したをとおるくるまのかずをかぞえる', `
    ${bg(230, '#e6efe6')}${cloud(56, 34, 0.7)}<path d="M0 126Q70 92 160 112T320 100V140H0Z" fill="#a9c9a4"/>${tree(24, 126, 1.1)}${tree(60, 125, 0.8, '#7fb08a')}${tree(296, 126, 1.15)}
    ${side(124, 82, 200, 230)}<path d="M66 152H320" stroke="${WHITE}" stroke-width="2.400" stroke-dasharray="14 10"/><path d="M66 154V199" stroke="${WHITE}" stroke-width="6"/>${[0, 1, 2, 3, 4].map(i => `<path d="M14 ${128 + i * 15}h34v8h-34z" fill="${WHITE}"/>`).join('')}
    ${shadow(116, 192, 30, 4)}${car(112, 192, 1.06, ...BLUE, -1)}${shadow(290, 192, 30, 4)}${car(288, 192, 1.06, ...GREEN, -1)}${shadow(200, 192, 30, 4)}${beam(196, 58, 192, 40)}${car(198, 192, 1.06, ...RED, -1)}
    ${pole(244, 212, 182, 9)}${bar(196, 244, 34, 7)}${det(196, 46, 1.35)}
    ${going(152, 104, 100, 104, '#e09d62', 6)}
    ${tag(118, 52, 'かんちき', 184, 48, 13)}${tag(136, 215, 'とおる くるまを かぞえる', null, null, 13)}`);

  // ---------- おしても すぐには ----------
  add('pushbutton-wait', '320 232', 'おしボタンをおしても、くるまのおおいみちでは、みちぜんたいのながれにあわせるので、すぐにはかわらないことがある', `
    ${bg(232, SKY)}${cloud(150, 30, 0.7)}${town(118, FAR, [[30, 40], [58, 62], [92, 34], [126, 0], [150, 26], [186, 48], [222, 22], [262, 0], [290, 56], [320, 36]])}
    ${side(114, 74, 184, 232)}<path d="M0 150H320" stroke="${WHITE}" stroke-width="2.400" stroke-dasharray="14 10"/>
    ${pole(296, 116, 86, 6)}${bar(250, 296, 38, 5)}${hsig(258, 42, 0.86, 'g')}
    ${[[132, RED], [213, BLUE], [284, GREEN]].map(([x, c]) => `${shadow(x, 144, 27, 3)}${car(x, 144, 0.96, ...c)}`).join('')}
    ${going(120, 166, 304, 166, '#f0b27a', 6)}
    ${pole(74, 206, 176, 11)}${btn(73, 126, 1.35)}${shadow(26, 208, 20, 4)}${kid(26, 171, 1.8, { head: -10, armN: [[0, -13], [10, -17], [24, -21]], top: '#e5b844', bottom: '#4f6f8c', long: true })}
    ${tag(118, 56, 'おした', 76, 131, 13)}${tag(186, 92, 'みち ぜんたいの ながれ', 170, 164)}${tag(196, 212, 'すぐには かわらない ことも ある')}`);

  // ---------- 赤で まつ ----------
  add('min-walk-time', '320 236', 'くるまがいなくても、よこをわたるひとのさいていのじかんをとるので、あかでまつことがある', `
    ${bg(236, SKY)}${cloud(288, 32, 0.6)}${town(118, FAR, [[22, 30], [44, 52], [76, 26], [116, 40], [140, 0], [188, 0], [214, 34], [248, 20], [282, 48], [320, 30]])}
    <rect y="104" width="320" height="132" fill="${GRASS}"/><path d="M0 114H320V158H0Z" fill="${WALK}"/><path d="M148 96H172L206 120H320V152H232L286 236H34L88 152H0V120H114Z" fill="${ROAD}"/><path d="M88 152L34 236H18L76 152ZM232 152L286 236H302L244 152Z" fill="${WALK}"/>
    <path d="M160 98V117M160 198V236M0 136H84M236 136H320" stroke="${WHITE}" stroke-width="2.400" stroke-dasharray="12 8"/>${[-4, -3, -2, -1, 0, 1, 2, 3].map(i => `<path d="M${n1(163 + i * 17.6)} 160h9.500l${n1((i + 0.7) * 2.2)} 24h-11z" fill="${WHITE}"/>`).join('')}<path d="M65 191H160" stroke="${WHITE}" stroke-width="5"/>
    ${pole(40, 118, 88, 7)}${bar(40, 104, 34, 5)}${hsig(108, 40, 1, 'r')}
    ${shadow(178, 178, 16, 3)}${kid(176, 152, 1.35, { ...wk, top: '#e5b844', bottom: '#5a5f70', long: true })}${going(196, 172, 228, 172, '#e09d62', 5)}
    ${shadow(108, 230, 34, 4)}${carF(108, 230, 1.45, ...BLUE, true)}
    ${tag(214, 40, 'あかで まつ', 139, 40)}${tag(264, 100, 'くるまは いない', 276, 128)}${tag(230, 211, 'わたる ひとの じかんを とる')}`);

  // ---------- まちじかんの めもり ----------
  add('ped-wait-display', '320 244', 'ほこうしゃのしんごうに、あおにかわるまでのじかんをめもりでみせるものがある', `
    ${bg(244, '#d3e4ea')}${cloud(296, 60, 0.5)}${town(196, '#b9d0d8', [[20, 60], [46, 96], [70, 50], [150, 84], [184, 112], [214, 66], [262, 90], [296, 130], [320, 70]])}
    <rect y="190" width="320" height="54" fill="${ROAD}"/><path d="M196 190h16l-8 20h-18zM228 190h16v20h-18zM260 190h16l6 20h-17zM292 190h16l12 20h-18z" fill="${WHITE}"/><rect y="208" width="320" height="36" fill="${WALK}"/><rect y="208" width="320" height="4" fill="${CURB}"/>
    ${shadow(76, 230, 18, 3)}${pole(76, 230, 60, 12)}${ped(76, 98, 1.42, true)}
    <rect x="122" y="18" width="32" height="160" rx="5" fill="#74848c"/><rect x="122" y="18" width="28" height="160" rx="5" fill="#8d9ca4"/><path d="M126 24H148V172H126Z" fill="#23282c"/>${[...Array(8)].map((_, i) => `<rect x="129" y="${28 + i * 18}" width="16" height="13" rx="1.500" fill="${i < 3 ? '#4a4240' : '#f0604d'}"/>`).join('')}
    ${going(170, 62, 170, 152, '#e09d62', 7)}
    ${shadow(270, 230, 20, 4)}${kid(270, 194, 1.75, { flip: -1, head: -14, top: '#5f9f7f' })}
    ${tag(238, 32, 'まちじかん ひょうじ', 141, 35)}${tag(238, 92, 'めもりが へって')}${tag(214, 116, 'あおへ')}`);

  // ---------- みてみよう ----------
  {
    const ring = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fffdf8" opacity=".28"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#e09d62" stroke-width="3.500"/>`;
    add('signal-basics-look', '320 250', 'みてみよう。ほどうにたちどまって、おしボタンのはこ、ていしせんのてまえのうえのかんちき、ほこうしゃしんごうのめもりをさがす', `
      ${bg(250, '#e6efe6')}${cloud(286, 28, 0.6)}${town(136, '#c9d8c4', [[60, 0], [92, 30], [128, 54], [160, 26], [190, 0], [214, 40], [250, 62], [284, 30], [320, 48]])}
      ${side(130, 66, 192, 250)}<path d="M140 160H320" stroke="${WHITE}" stroke-width="2.400" stroke-dasharray="12 9"/><path d="M140 162V191" stroke="${WHITE}" stroke-width="6"/>${[0, 1, 2, 3, 4].map(i => `<path d="M80 ${134 + i * 12}h40v6.500h-40z" fill="${WHITE}"/>`).join('')}
      ${beam(200, 56, 187, 32)}${shadow(198, 187, 27, 3)}${car(196, 187, 0.98, ...BLUE, -1)}
      ${shadow(36, 222, 14, 3)}${pole(36, 222, 198, 9)}${bar(36, 200, 30, 6)}${hsig(126, 38, 0.86, 'r')}${det(200, 42, 1.2)}
      ${ped(62, 86, 0.56, true)}<rect x="82" y="54" width="13" height="64" rx="2" fill="#23282c"/>${[...Array(6)].map((_, i) => `<rect x="84.500" y="${57.5 + i * 10}" width="8" height="7" rx="1" fill="${i < 2 ? '#4a4240' : '#f0604d'}"/>`).join('')}
      ${btn(36, 160, 0.95)}${ring(202, 44, 21)}${ring(36, 160, 25)}<rect x="78" y="50" width="21" height="72" rx="8" fill="none" stroke="#e09d62" stroke-width="3.500"/>
      ${shadow(256, 238, 15, 3)}${shadow(293, 238, 13, 3)}${kid(259, 209, 1.4, { flip: -1, head: -16, top: '#6a98bd', bottom: '#5a5f70' })}${kid(294, 216, 1.1, { flip: -1, head: -18, top: '#c9634e', long: true, happy: true, armN: [[0, -13], [8, -17], [15, -23]] })}
      ${tag(270, 64, 'かんちき', 222, 50)}${tag(134, 106, 'めもり', 99, 100)}${tag(94, 206, 'ボタン', 52, 178)}${tag(130, 235, 'どの かわりかたかな？', null, null, 13)}`);
  }

  // ---------- きいろは とまれる ための じかん（うんてんせきから） ----------
  add('yellow-stop-time', '320 240', 'きいろは、きいろにきづいたくるまが、むりなくとまれるためのじかん。だいたい3〜4びょう', `
    ${bg(240, SKY)}${cloud(260, 62, 0.6)}${town(98, FAR, [[30, 30], [58, 48], [96, 22], [150, 36], [186, 0], [220, 0], [246, 28], [284, 18], [320, 40]])}
    <rect y="94" width="320" height="146" fill="${GRASS}"/><path d="M0 104H320V122H0Z" fill="${WALK}"/><path d="M196 92H212L228 107H320V120H246L420 200H-40L160 120H0V107H178Z" fill="${ROAD}"/>
    ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${n1(155 + i * 15)} 122h8l${n1((i - 3) * 2)} 9h-9z" fill="${WHITE}"/>`).join('')}<path d="M118 139H222" stroke="${WHITE}" stroke-width="5"/><path d="M224 139L268 200" stroke="${WHITE}" stroke-width="4"/>
    ${pole(78, 112, 82, 6)}${bar(78, 124, 36, 5)}${hsig(134, 44, 1.05, 'y')}
    ${going(148, 172, 163, 145, '#f0b27a', 7)}
    <path d="M0 0H18L0 84Z" fill="#4a5a63"/><path d="M320 0H306L320 70Z" fill="#4a5a63"/><path d="M0 190Q160 166 320 190V240H0Z" fill="#36424a"/><path d="M0 190Q160 166 320 190V198Q160 174 0 198Z" fill="#56666f"/>
    <path d="M180 240Q180 200 228 200T276 240" fill="none" stroke="#23282c" stroke-width="11"/><path d="M182 236Q184 203 228 201" fill="none" stroke="#5d6c75" stroke-width="3" stroke-linecap="round"/><path d="M206 240Q208 222 228 222T250 240Z" fill="#23282c"/>
    <path d="M176 222Q184 210 194 214Q196 224 188 234Q178 232 176 222ZM280 222Q272 210 262 214Q260 224 268 234Q278 232 280 222Z" fill="#f3cfae"/>
    ${tag(252, 26, 'むりなく とまれる', null, null, 13)}${tag(48, 152, 'ていしせん', 124, 139)}${tag(84, 218, 'だいたい 3〜4びょう', null, null, 12.5)}`);

  // ---------- まだ なかに くるまが いる ----------
  add('all-red-clear', '320 236', 'しんごうがあかになったしゅんかんも、こうさてんのなかにはまだ、まがろうとまっていたくるまなどがいる', `
    ${bg(236, '#a9c58f')}${cross(160, 112, 36, 170, 130)}
    ${bush(24, 30, 13)}${bush(50, 20, 9)}${bush(296, 60, 10)}${bush(24, 202, 12)}${bush(298, 190, 14)}${bush(272, 206, 8)}
    ${carT(72, 94, 90, ...YEL)}${carT(248, 130, -90, ...GREEN)}
    <path d="M158 100Q162 93 176 93" stroke="#f0b27a" stroke-width="6" fill="none" stroke-linecap="round"/>${going(174, 93, 212, 93, '#f0b27a', 6)}${carT(148, 121, 24, ...BLUE, 1.12)}<circle cx="162" cy="109" r="3" fill="#f0a03c"/>
    ${hsig(88, 52, 0.52, 'r')}${hsig(232, 52, 0.52, 'r')}${hsig(88, 172, 0.52, 'r')}${hsig(232, 172, 0.52, 'r')}
    ${tag(258, 22, 'ぜんぶ あか', 248, 52, 13)}${tag(108, 216, 'でも まだ なかに くるまが いる', 146, 130)}`);

  // ---------- すぐ 青だと ----------
  {
    const p = (x, left) => `${cross(x, 100, 24, 90, 100, '', 0.75)}`;
    add('all-red-why', '320 226', 'すぐにあおにすると、なかにのこったくるまとよこからのくるまがぶつかる。ぜんぶあかでまつと、からっぽになってからあおになる', `
      <defs><clipPath id="all-red-why-a"><path d="M0 34H158V192H0Z"/></clipPath><clipPath id="all-red-why-b"><path d="M162 34H320V192H162Z"/></clipPath></defs>
      <rect width="160" height="226" fill="#f3d3bd"/><rect x="160" width="160" height="226" fill="#cfe3d2"/>
      <g clip-path="url(#all-red-why-a)"><rect y="34" width="160" height="158" fill="#a9c58f"/>${p(78)}${bush(20, 54, 10)}${bush(136, 54, 9)}${bush(18, 172, 11)}
        ${carT(78, 87, 90, ...BLUE, 0.95)}${carT(66, 118, 0, ...RED, 0.95)}<path d="M90 92L95 102L105 97L101 107L112 110L101 114L106 124L95 119L91 129L86 119L76 124L80 113L69 110L80 107L75 97L86 102Z" fill="#e5b844"/><path d="M91 100L94 106L100 104L97 109L103 111L97 113L99 118L93 115L91 121L88 115L82 118L85 112L78 110L85 108L82 103L88 106Z" fill="#fbeeb4"/>${hsig(124, 156, 0.5, 'g')}</g>
      <g clip-path="url(#all-red-why-b)"><rect x="160" y="34" width="160" height="158" fill="#a9c58f"/>${p(240)}${bush(182, 54, 10)}${bush(300, 54, 9)}${bush(180, 172, 11)}
        ${carT(302, 87, 90, ...BLUE, 0.95)}<path d="M268 82H280M264 92H280" stroke="${WHITE}" stroke-width="2.200" stroke-linecap="round"/>${carT(228, 160, 0, ...RED, 0.95)}${hsig(286, 156, 0.5, 'r')}</g>
      <rect x="158" width="4" height="226" fill="${WHITE}"/>
      ${T(79, 23, 'すぐ あおだと', 14, '', 'middle', 700)}${T(241, 23, 'ぜんぶ あかで まつ', 14, '', 'middle', 700)}${T(79, 214, 'ぶつかる', 13)}${T(241, 214, 'からっぽに なってから', 13)}`);
  }

  // ---------- クリアランスの じかん（1びょう＝12） ----------
  add('clearance-time-bar', '320 240', 'きいろとぜんぶあかをあわせてクリアランスじかん。ぜんぶあかはおよそ1〜4びょう、あわせて7びょうまで', `
    ${bg(240, SKY)}${cloud(40, 22, 0.6)}${town(60, FAR, [[70, 0], [96, 16], [122, 28], [146, 0], [320, 0]])}<rect y="54" width="320" height="186" fill="${GRASS}"/>
    ${[62, 118].map(y => `<path d="M0 ${y}H320V${y + 26}H0Z" fill="${ROAD}"/>`).join('')}<rect y="174" width="320" height="66" fill="${WALK}"/>
    ${[[88, 'M80', 0], [144, '', 1]].map(([y]) => `<path d="M76 ${y - 1}H312V${y + 19}H76Z" fill="#36424a"/>`).join('')}
    <path d="M78 89H172V105H78ZM256 145H310V161H256Z" fill="#25a58c"/><path d="M172 89H220V105H172Z" fill="#e5b844"/><path d="M220 89H310V105H220ZM78 145H256V161H78Z" fill="#d9503f"/>
    ${car(88, 84, 0.66, ...BLUE)}<path d="M42 78H58M48 71H60" stroke="${WHITE}" stroke-width="2" stroke-linecap="round" opacity=".7"/>${car(232, 140, 0.66, ...RED)}<path d="M256 119V143" stroke="${WHITE}" stroke-width="3"/>
    <path d="M220 60V167H256V60" fill="none" stroke="${WHITE}" stroke-width="2.200" stroke-dasharray="4 3"/>
    <path d="M173 54V38H255V54" stroke="${INK}" stroke-width="2" fill="none" stroke-linejoin="round"/>
    ${tag(214, 20, 'クリアランス（7びょうまで）', null, null, 12.5)}${tag(38, 97, 'こっち')}${tag(38, 153, 'よこ')}
    ${tag(76, 46, 'きいろ 3〜4びょう', 179, 97)}${tag(222, 188, 'ぜんぶ あか 1〜4びょう', 238, 153)}
    ${going(78, 226, 312, 226, '#c97f3e', 4)}${T(42, 230, 'じかん', 12.5)}`);

  // ---------- チカチカは ----------
  add('ped-flash-meaning', '320 244', 'ほこうしゃのあおのてんめつは、わたりはじめてはいけない。わたっているとちゅうなら、はやくわたりおわるか、もどる', `
    ${bg(244, SKY)}${cloud(38, 34, 0.7)}${town(130, FAR, [[20, 30], [52, 56], [82, 32], [116, 0], [204, 0], [236, 42], [270, 64], [298, 34], [320, 50]])}
    <rect y="124" width="320" height="120" fill="${WALK}"/><path d="M84 124H270L282 244H72Z" fill="${CURB}"/><path d="M89 124H265L277 244H77Z" fill="${ROAD}"/>
    ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${95 + i * 24} 158h14l${n1((i - 3) * 1.2 + 0.6)} 44h-16z" fill="${WHITE}"/>`).join('')}
    ${pole(160, 132, 26, 8)}${ped(160, 62, 0.86, false)}<path d="M198 68L212 60M202 86H218M198 104L212 112M122 68L108 60M118 86H102M122 104L108 112" stroke="#25a58c" stroke-width="3.400" stroke-linecap="round"/>
    ${shadow(40, 196, 18, 3)}${person(40, 194, 1.55, { top: '#6a98bd', bottom: '#5a5f70' })}
    ${shadow(122, 194, 14, 3)}${kid(122, 169, 1.3, { ...wk, flip: -1, top: '#e5b844', long: true })}${shadow(226, 194, 16, 3)}${kid(226, 169, 1.3, { ...wk, rot: 6, top: '#c9634e', bottom: '#4f6f8c' })}
    ${going(114, 208, 88, 208, '#f0b27a', 5)}${going(222, 208, 266, 208, '#f0b27a', 5)}
    ${tag(256, 60, 'チカチカ', null, null, 14)}${tag(42, 226, 'はじめない')}${tag(120, 226, 'もどる')}${tag(236, 226, 'はやく わたりおわる')}`);

  // ---------- 1びょうに 1メートル（1メートル＝26） ----------
  add('walk-1m-per-sec', '320 226', 'ほこうしゃのあおのながさは、あるくはやさをいちびょうに1メートルとして、わたりきれるようにきめる', `
    ${bg(226, '#e6efe6')}<path d="M0 126V84Q60 70 130 82T320 72V126Z" fill="#a9c9a4"/>${tree(14, 124, 1.15)}${tree(306, 124, 1.2)}
    <rect y="120" width="320" height="106" fill="${WALK}"/><path d="M30 120H290V226H30Z" fill="${ROAD}"/><path d="M26 120H30V226H26ZM290 120H294V226H290Z" fill="${CURB}"/>
    ${[...Array(10)].map((_, i) => `<path d="M${36.5 + i * 26} 142h13v40h-13z" fill="${WHITE}"/>`).join('')}
    ${pole(270, 122, 34, 6)}${ped(270, 72, 0.5, false)}
    ${shadow(43, 172, 15, 3)}${kid(41, 146, 1.4, { ...wk, top: '#6a98bd', bottom: '#5a5f70' })}
    <path d="M56.500 126H81.500M56.500 121V131M81.500 121V131" stroke="${WHITE}" stroke-width="2.400" stroke-linecap="round"/>${going(74, 162, 282, 162, '#e09d62', 7)}
    ${tag(152, 104, '1びょうで 1メートル', 69, 126, 13)}${tag(160, 206, '10メートルなら 10びょう', null, null, 13)}${tag(160, 24, 'おとしよりや こどもが おおい ばしょは ながめ')}`);

  // ---------- サイクル ----------
  {
    const P = (a, r) => `${n1(160 + r * Math.sin(a * Math.PI / 180))} ${n1(104 - r * Math.cos(a * Math.PI / 180))}`;
    const arc = (a, b, r, c, w) => `<path d="M${P(a, r)}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${P(b, r)}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
    const house = (x, y, w, h, c, d, r) => `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${c}"/><rect x="${n1(x + w * 0.72)}" y="${y - h}" width="${n1(w * 0.28)}" height="${h}" fill="${d}"/><rect x="${n1(x + w * 0.2)}" y="${n1(y - h * 0.7)}" width="${n1(w * 0.3)}" height="${n1(h * 0.34)}" fill="#a9c8d4"/><path d="M${x - 5} ${y - h + 1}L${x + w / 2} ${n1(y - h - w * 0.4)}L${x + w + 5} ${y - h + 1}Z" fill="${r}"/>`;
    add('signal-cycle', '320 240', 'あお、きいろ、あかとひとまわりするじかんをサイクルという。ちいさなこうさてんでもだいたい40びょうくらい', `
      ${bg(240, SKY)}${cloud(40, 36, 0.8)}${cloud(286, 48, 0.7)}${house(8, 170, 48, 34, '#f3e6d6', '#dcc7a8', '#c9634e')}${house(264, 170, 46, 36, '#f8efdc', '#dcc7a8', '#6a98bd')}
      <rect y="166" width="320" height="74" fill="${GRASS}"/><path d="M0 186H320V214H0Z" fill="${ROAD}"/><path d="M144 166H176L186 240H134Z" fill="${ROAD}"/>${car(50, 204, 0.72, ...RED)}${tree(252, 176, 0.7)}${tree(74, 176, 0.65)}
      <circle cx="160" cy="104" r="96" fill="#48555c"/><circle cx="159" cy="102" r="94" fill="#5d6c75"/><circle cx="160" cy="104" r="62" fill="${WHITE}"/>
      ${arc(3, 147, 77, '#25a58c', 24)}${arc(153, 181, 77, '#e5b844', 24)}${arc(187, 357, 77, '#d9503f', 24)}
      ${arc(28, 108, 77, WHITE, 3)}<path transform="translate(${P(116, 77)}) rotate(26)" d="M-2 9L-7.500 -3H4.500Z" fill="${WHITE}"/>${arc(214, 316, 77, WHITE, 3)}<path transform="translate(${P(324, 77)}) rotate(234)" d="M-2 9L-7.500 -3H4.500Z" fill="${WHITE}"/>
      ${hsig(160, 134, 0.5, 'g')}${T(160, 96, 'サイクル', 19, '', 'middle', 700)}${T(160, 115, 'ひとまわり', 13)}
      ${tag(278, 104, 'あお', 238, 104, 13)}${tag(236, 194, 'きいろ', 164, 183, 13)}${tag(40, 104, 'あか', 82, 104, 13)}
      ${tag(160, 225, 'ちいさな こうさてんでも だいたい 40びょう')}`);
  }

  // ---------- かぞえて みよう ----------
  add('clearance-look', '320 250', 'みてみよう。ほどうでたちどまって、まえのしんごうがあかになってから、よこのしんごうがあおになるまでかぞえる', `
    ${bg(250, '#f8e6cf')}${cloud(160, 26, 0.7)}${town(142, '#e2cfb4', [[34, 0], [60, 36], [92, 22], [124, 0], [196, 0], [220, 30], [262, 48], [300, 26], [320, 40]])}
    <rect y="136" width="320" height="114" fill="${ROAD}"/><path d="M0 136H100L84 150H0ZM220 136H320V150H236Z" fill="${WALK}"/><path d="M0 172H88M232 172H320M160 138V152" stroke="${WHITE}" stroke-width="2.400" stroke-dasharray="12 8"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${101 + i * 20} 152h11l${n1((i - 2.5) * 1.6)} 34h-13z" fill="${WHITE}"/>`).join('')}
    <path d="M0 250V204Q0 194 14 194H306Q320 194 320 204V250Z" fill="${WALK}"/><path d="M0 204Q0 192 14 192H306Q320 192 320 204V208Q320 197 306 197H14Q0 197 0 208Z" fill="${CURB}"/>
    ${pole(16, 142, 112, 7)}${bar(16, 60, 32, 5)}${hsig(66, 40, 0.86, 'r')}
    ${pole(306, 142, 112, 7)}${bar(214, 306, 32, 5)}${hsig(224, 40, 0.8, 'r')}${going(270, 40, 284, 40, '#e09d62', 4)}${lamp(300, 40, 9, 'g', 1)}
    ${shadow(140, 238, 20, 4)}${shadow(190, 240, 16, 3)}${kid(142, 201, 1.8, { head: -12, top: '#6a98bd', bottom: '#5a5f70', happy: true })}${kid(190, 212, 1.35, { flip: -1, head: -14, top: '#c9634e', long: true, happy: true, armN: [[0, -13], [8, -15], [14, -22]] })}
    <g class="lb"><path d="M158 120L160 134L172 120Z" fill="${WHITE}"/><rect x="94" y="92" width="134" height="30" rx="15" fill="${WHITE}"/>${T(161, 112, 'いち、に、さん…', 14)}</g>
    ${tag(62, 74, 'まえ：あかに')}${tag(248, 74, 'よこ：まだ あか')}`);

  // ---------- でんきゅうの しんごう（きった ところ）。かがみは ほうぶつせん（しょうてんまで 26） ----------
  {
    const X = 52, Y = 112, m = d => n1(X + d * d / 104);
    let pts = []; for (let d = -64; d <= 64; d += 8) pts.push(`${m(d)} ${Y + d}`);
    const bowl = 'M' + pts.join('L'), rays = [-46, -22, 22, 46];
    add('bulb-reflector', '320 228', 'でんきゅうのしんごうは、おわんのかたちのかがみでひかりをまえにあつめ、いろのついたレンズでいろをつけていた', `
      ${bg(228, '#8fa6bd')}${cloud(258, 28, 0.7, '#b5c6d6')}${town(204, '#7389a6', [[160, 0], [186, 40], [212, 66], [240, 34], [272, 54], [300, 30], [320, 46]])}<rect y="200" width="320" height="28" fill="#6b8390"/>
      <rect x="18" width="12" height="228" fill="#74848c"/><rect x="18" width="7" height="228" fill="#a9b7be"/><path d="M28 100H46V124H28Z" fill="#5d6c75"/>
      <path d="M150 62H320V162H150Z" fill="#5fd0b0" opacity=".42"/>
      <rect x="40" y="36" width="104" height="152" rx="12" fill="#48555c"/><rect x="46" y="42" width="94" height="140" rx="8" fill="#23303c"/><path d="M138 40H182Q184 48 178 50H138Z" fill="#36424a"/>
      <path d="${bowl}Z" fill="#fff5cf" opacity=".3"/><path d="${bowl}" stroke="#8d9ca4" stroke-width="9" fill="none" stroke-linecap="round"/><path d="${bowl}" stroke="#eef3f6" stroke-width="4" fill="none" stroke-linecap="round" transform="translate(2 0)"/>
      <path d="M50 ${Y - 6}H66V${Y + 6}H50Z" fill="#b0835a"/><circle cx="${X + 26}" cy="${Y}" r="20" fill="#f7e08a" opacity=".35"/><circle cx="${X + 26}" cy="${Y}" r="11.500" fill="#fff5cf"/><path d="M${X + 21} ${Y + 3}l3 -6l3 6l3 -6" stroke="#e09d62" stroke-width="1.800" fill="none"/>
      <path d="${rays.map(d => `M${X + 26} ${Y}L${m(d)} ${Y + d}H138`).join('')}M${X + 38} ${Y}H138" stroke="#fbeeb4" stroke-width="2.600" fill="none" stroke-linejoin="round"/>
      <path d="M136 50Q158 112 136 174Z" fill="#25a58c"/><path d="M138 58Q152 92 148 118Q146 84 138 58Z" fill="#a5ebd9"/>
      ${[-46, -22, 0, 22, 46].map(d => going(156, Y + d, 206, Y + d, '#1c8f77', 3.4)).join('')}
      ${tag(92, 20, 'かがみ', m(-56), Y - 56, 13)}${tag(92, 206, 'でんきゅう', 78, 118, 13)}${tag(244, 48, 'いろの レンズ', 145, 86, 13)}${tag(246, 186, 'みどりに なって でる', null, null, 12)}`);
  }
})();
