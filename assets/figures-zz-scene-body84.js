// 記事の中の説明図：のりものよい（くるま・れきし）
(() => {
  const { INK, WHITE, T, tag, num, arrow, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  // ---------- ひとの 部品（ほかの のりものよいの 図と おなじ 顔） ----------
  const f1 = n => +n.toFixed(1);
  const SK = ['#f3cfae', '#e6b58e', '#fbe3cb'], HAIR = { b: ['#5a4334', '#7d604c'], k: ['#3f3834', '#6a5f58'], c: ['#7c5238', '#a3745a'] };
  const eyes = (k, dx = 19, y = 2) => [-1, 1].map(s => { const x = s * dx; return k === 'none' ? '' : k === 'shut' ? `<path d="M${x - 7} ${y + 2}Q${x} ${y - 8} ${x + 7} ${y + 2}" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>` : k === 'down' ? `<path d="M${x - 7} ${y - 1}Q${x} ${y + 7} ${x + 7} ${y - 1}" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>` : k === 'tight' ? `<path d="M${x - s * -6} ${y - 6}L${x - s * 5} ${y}L${x - s * -6} ${y + 6}" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : `<ellipse cx="${x}" cy="${y}" rx="5" ry="6.200" fill="${INK}"/><circle cx="${x - 1.500}" cy="${y - 2.500}" r="1.900" fill="${WHITE}"/>`; }).join('');
  const MOUTH = {
    smile: `<path d="M-10 23Q0 33 10 23" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    open: `<path d="M-13 20H13C13 34 7 40 0 40S-13 34 -13 20Z" fill="#8e3b30"/><path d="M-8 35Q0 28 8 35Q5 40 0 40T-8 35Z" fill="#e58f86"/><path d="M-10 20H10V23.500H-10Z" fill="${WHITE}"/>`,
    o: `<ellipse cy="28" rx="6" ry="7.500" fill="#8e3b30"/>`,
    wave: `<path d="M-12 28q4 -6 8 0t8 0t8 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    flat: `<path d="M-7 27H7" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
    none: '',
  };
  const head = (x, y, s, o = {}) => {
    const { hair = 'b', style = 'short', eye = 'open', mouth = 'smile', top = '#6a98bd', topD = '#4f7b9e', body = true, rot = 0, blush = '#eda9a0', brow = '', extra = '', skin = SK } = o, [h, hl] = HAIR[hair];
    const back = style === 'bob' ? `<path d="M-58 -6C-62 -52 -34 -70 0 -70S62 -52 58 -6C58 20 60 34 52 46H-52C-60 34 -58 20 -58 -6Z" fill="${h}"/>` : style === 'twin' ? `<path d="M-48 -34C-78 -44 -90 -18 -80 14C-66 18 -54 0 -46 -16ZM48 -34C78 -44 90 -18 80 14C66 18 54 0 46 -16Z" fill="${h}"/><circle cx="-52" cy="-28" r="7" fill="#e5b844"/><circle cx="52" cy="-28" r="7" fill="#e5b844"/>` : style === 'bun' ? `<circle cy="-74" r="18" fill="${h}"/>` : '';
    const front = style === 'short' ? 'M-52 0C-62 -44 -36 -70 2 -70S62 -44 52 0C50 -10 47 -18 41 -27C28 -22 8 -23 -6 -36C-12 -25 -32 -21 -42 -19C-47 -13 -50 -7 -52 0Z' : style === 'spike' ? 'M-52 0C-60 -22 -58 -42 -46 -52L-44 -66L-28 -62L-18 -76L-2 -66L14 -76L22 -63L40 -66L42 -52C58 -42 58 -20 52 0C50 -12 46 -20 40 -30L26 -24L14 -34L0 -24L-14 -34L-26 -24L-40 -30C-46 -20 -50 -12 -52 0Z' : style === 'curl' ? 'M-52 2C-66 -4 -66 -22 -56 -28C-62 -44 -48 -56 -38 -54C-34 -70 -14 -74 -4 -66C8 -78 28 -72 32 -60C48 -62 60 -46 55 -32C66 -24 64 -4 52 2C50 -10 48 -18 40 -26C30 -18 20 -32 8 -25C-4 -18 -14 -34 -26 -24C-36 -20 -48 -14 -52 2Z' : 'M-52 4C-60 -44 -36 -70 0 -70S60 -44 52 4C51 -8 50 -14 46 -20C16 -14 -16 -14 -46 -20C-50 -14 -51 -8 -52 4Z';
    return `<g transform="translate(${x} ${y}) scale(${s})">${body ? `<path d="M-66 122C-66 80 -40 66 0 66S66 80 66 122Z" fill="${top}"/><path d="M34 70C56 78 66 92 66 122H30C40 102 42 84 34 70Z" fill="${topD}"/><path d="M-15 40H15V66Q0 80 -15 66Z" fill="${skin[1]}"/>` : ''}<g transform="rotate(${rot} 0 40)">${back}<ellipse cx="-49" cy="6" rx="10" ry="13" fill="${skin[0]}"/><ellipse cx="49" cy="6" rx="10" ry="13" fill="${skin[1]}"/><path d="M-49 -8C-49 -40 -28 -56 0 -56S49 -40 49 -8C49 30 28 50 0 50S-49 30 -49 -8Z" fill="${skin[0]}"/><path d="M40 -36C46 -28 49 -20 49 -8C49 30 28 50 0 50C-10 50 -19 47 -27 42C14 44 46 12 40 -36Z" fill="${skin[1]}" opacity=".65"/><circle cx="-31" cy="18" r="8" fill="${blush}" opacity=".7"/><circle cx="31" cy="18" r="8" fill="${blush}" opacity=".7"/>${eyes(eye)}${brow}<path d="M-3 13Q0 16 3 13" stroke="${skin[1]}" stroke-width="3" fill="none" stroke-linecap="round"/>${MOUTH[mouth] ?? mouth}<path d="${front}" fill="${h}"/><path d="M-38 -44C-30 -55 -18 -61 -4 -62" stroke="${hl}" stroke-width="6" fill="none" stroke-linecap="round"/>${extra}</g></g>`;
  };
  const side = (x, y, s, o = {}) => {
    const { hair = 'b', style = 'short', eye = 'open', mouth = 'smile', top = '#6a98bd', topD = '#4f7b9e', rot = 0, body = true, flip = false, extra = '', skin = SK } = o, [h, hl] = HAIR[hair];
    const m = { smile: `<path d="M24 24Q31 31 38 25" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`, open: `<path d="M41 18C30 16 21 20 20 28C20 38 30 43 35 40C40 35 42 26 41 18Z" fill="#8e3b30"/><path d="M23 35C26 30 33 30 37 35C33 42 27 42 23 35Z" fill="#e58f86"/>`, o: `<ellipse cx="37" cy="27" rx="4.500" ry="6" fill="#8e3b30"/>`, none: '' }[mouth] ?? mouth;
    const e = { open: `<ellipse cx="24" cy="2" rx="4.500" ry="6.200" fill="${INK}"/><circle cx="24.500" cy="-.8" r="1.800" fill="${WHITE}"/>`, shut: `<path d="M17 4Q24 -5 30 4" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>`, down: `<path d="M17 1Q24 8 30 1" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>`, tight: `<path d="M18 -4L28 2L18 7" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` }[eye];
    return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${body ? `<path d="M-52 112C-54 74 -30 58 -4 58S44 76 46 112Z" fill="${top}"/><path d="M-52 112C-54 86 -44 70 -28 63C-36 80 -36 96 -32 112Z" fill="${topD}"/><path d="M-20 36H16V58Q0 72 -20 60Z" fill="${skin[1]}"/>` : ''}<g transform="rotate(${rot} 0 40)">${style === 'long' ? `<path d="M-6 -62C-46 -62 -66 -34 -62 4C-62 30 -66 44 -72 58C-50 66 -28 58 -18 40L4 -20Z" fill="${h}"/>` : style === 'tail' ? `<path d="M-44 -30C-74 -48 -96 -22 -84 26C-80 38 -72 40 -68 30C-66 8 -56 -4 -40 -10Z" fill="${h}"/><circle cx="-48" cy="-22" r="7" fill="#c9634e"/>` : ''}<path d="M0 -52C30 -52 46 -34 46 -10C46 -4 48 0 52 6C56 12 53 17 47 17C45 18 45 20 45 24C44 40 28 51 4 51C-28 51 -50 30 -50 0C-50 -32 -28 -52 0 -52Z" fill="${skin[0]}"/><path d="M45 24C44 40 28 51 4 51C-16 51 -32 43 -41 30C0 44 30 38 45 24Z" fill="${skin[1]}" opacity=".65"/><circle cx="17" cy="19" r="8.500" fill="#eda9a0" opacity=".75"/>${e}${m}<path d="M46 -14C36 -20 28 -28 24 -36C16 -24 6 -18 -6 -17C-6 -6 -10 0 -12 6C-24 6 -22 26 -10 24C-12 36 -20 43 -30 42C-48 34 -56 16 -56 -4C-56 -40 -30 -60 4 -60C30 -60 48 -40 46 -14Z" fill="${h}"/><path d="M-40 -24C-34 -40 -20 -50 0 -51" stroke="${hl}" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="-12" cy="14" rx="9" ry="11.500" fill="${skin[0]}"/><path d="M-15 8Q-7 9 -11 19" stroke="${skin[1]}" stroke-width="3" fill="none" stroke-linecap="round"/>${extra}</g></g>`;
  };
  const SICK = ['#dfe2ae', '#c2ca8c', '#eef0cf'];
  const limb = (d, c, w) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ink = (d, c = INK, w = 2.4) => limb(d, c, w);
  const tear = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 -14C7 -4 10 1 10 6A10 10 0 0 1 -10 6C-10 1 -7 -4 0 -14Z" fill="#8cc3dd"/><path d="M0 -14C7 -4 10 1 10 6A10 10 0 0 1 -5 14.500C4 12 6 0 0 -14Z" fill="#6aa9c9"/></g>`;
  const queasy = `<path d="M23 28q3.500 -5 7 0t7 0t6 -1" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const wry = '<path d="M-31 -14Q-20 -19 -11 -10M31 -14Q20 -19 11 -10" stroke="#4a3a30" stroke-width="3.400" fill="none" stroke-linecap="round"/>';
  const clip = (id, x, y, w, h, s, r = 0) => `<clipPath id="f-${id}-x"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><g clip-path="url(#f-${id}-x)">${s}</g>`;
  // ふきだし（なんぎょうでも）
  const bub = (x, y, w, lines, tx, ty, c = INK, size = 14) => { const h = lines.length * (size + 4) + 12; return `<path d="M${x - 9} ${y}L${tx} ${ty}L${x + 9} ${y}Z" fill="${WHITE}"/><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="15" fill="${WHITE}"/><g class="lb">${lines.map((s, i) => T(x, y - h / 2 + 6 + (size + 4) * (i + .5) + size * .36, s, size, c, 'middle', 700)).join('')}</g>`; };
  // 2ぎょうの なふだ
  const tag2 = (cx, cy, a, b, w, tx, ty) => `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${INK}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>`}<rect x="${cx - w / 2}" y="${cy - 18}" width="${w}" height="36" rx="13" fill="${WHITE}"/>${T(cx, cy - 3, a, 12)}${T(cx, cy + 12.5, b, 12)}</g>`;
  const mark = (x, y, ok, r = 10) => `<circle cx="${x}" cy="${y}" r="${r + 1.8}" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${ok ? '#5f9f7f' : '#c9634e'}"/>${ink(ok ? `M${x - r * .45} ${y}l${r * .35} ${r * .38}l${r * .6} ${-r * .75}` : `M${x - r * .36} ${y - r * .36}l${r * .72} ${r * .72}m0 ${-r * .72}l${-r * .72} ${r * .72}`, WHITE, 2.6)}`;
  const brain = (x, y, s) => { const d = 'M-28 6C-38 0 -36 -14 -27 -16C-27 -27 -13 -31 -6 -25C1 -32 15 -31 18 -23C29 -23 36 -13 31 -5C36 4 30 13 20 12C14 19 3 18 -1 13C-9 20 -25 17 -28 6Z'; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="${d}" fill="${WHITE}" stroke="${WHITE}" stroke-width="7" stroke-linejoin="round"/><path d="${d}" fill="#e3a0a4"/><path d="M31 -5C36 4 30 13 20 12C14 19 3 18 -1 13C-9 20 -25 17 -28 6C-14 10 18 8 31 -5Z" fill="#cf8088" opacity=".6"/>${ink('M-20 -6q6 -9 11 -1t9 -3M4 -21q-3 7 3 10t10 -3M-14 6q7 -5 13 0M10 5q6 -6 13 -2', '#bb6b76', 2.4)}</g>`; };
  // みみの おく：わ みっつ（みずいろ）と きこえの ぶぶん（ももいろ）
  const LOOPS = ['M-10 14C-52 6 -62 -48 -32 -58C-4 -64 4 -24 -2 10', 'M4 10C6 -28 18 -62 48 -52C76 -40 54 4 12 16', 'M-10 13C-60 2 -42 -22 0 -22C44 -22 58 0 12 14'];
  const lab = (x, y, s, more = '') => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke-linecap="round"><path d="M10 22C38 20 50 34 44 50C36 66 10 62 12 44C14 32 32 32 31 44" stroke="#b8717c" stroke-width="15"/><path d="M10 22C38 20 50 34 44 50C36 66 10 62 12 44C14 32 32 32 31 44" stroke="#eab6bc" stroke-width="10"/>${LOOPS.map(d => `<path d="${d}" stroke="#5684aa" stroke-width="13"/><path d="${d}" stroke="#a8cbe0" stroke-width="8.500"/>`).join('')}<ellipse cx="1" cy="17" rx="19" ry="13" fill="#a8cbe0" stroke="#5684aa" stroke-width="2.300"/>${more}</g>`;
  const bone = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r + 4}" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="${r}" fill="#f2e4bd"/><path d="${[[-.7, -.3], [-.55, .5], [-.1, .82], [.72, .2], [.62, -.5], [-.3, -.85], [.45, .72], [-.8, .12]].map(([a, b]) => `M${f1(x + a * r)} ${f1(y + b * r)}h.1M${f1(x + a * r + 6)} ${f1(y + b * r + 5)}h.1`).join('')}" stroke="#dcc78f" stroke-width="4" stroke-linecap="round"/>`;
  const hills = (y, a = '#a9cba0', b = '#76aa77') => `<path d="M0 ${y + 14}Q70 ${y - 18} 160 ${y + 8}T320 ${y - 4}V400H0Z" fill="${a}"/><path d="M0 ${y + 34}Q90 ${y + 14} 190 ${y + 30}T320 ${y + 24}V400H0Z" fill="${b}"/>`;
  // とおくの やま（(x, y) が ふもとの まんなか）
  const mount = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-62 0L-26 -44L4 0Z" fill="#9cc2a8"/><path d="M-26 -44L4 0H-14Z" fill="#82ad92"/><path d="M-34 0L14 -66L62 0Z" fill="#5f9f7f"/><path d="M14 -66L62 0H28Z" fill="#4a8468"/><path d="M14 -66L27 -48L19 -51L12 -45L5 -51L1 -48Z" fill="${WHITE}"/></g>`;
  // うしろから みた あたま
  const back = (x, y, s, o = {}) => { const { top = '#e5b844', topD = '#c99a35', hair = 'b', rot = 0, body = true } = o; return `<g transform="translate(${x} ${y}) scale(${s})">${body ? `<path d="M-66 130C-66 80 -40 66 0 66S66 80 66 130Z" fill="${top}"/><path d="M34 70C56 78 66 92 66 130H34C42 104 42 84 34 70Z" fill="${topD}"/>` : ''}<g transform="rotate(${rot} 0 50)"><path d="M-15 40H15V68Q0 78 -15 68Z" fill="${SK[1]}"/><ellipse cx="-50" cy="6" rx="10" ry="13" fill="${SK[0]}"/><ellipse cx="50" cy="6" rx="10" ry="13" fill="${SK[1]}"/><path d="M-52 0C-62 -44 -36 -68 0 -68S62 -44 52 0C54 30 34 52 0 54C-34 52 -54 30 -52 0Z" fill="${HAIR[hair][0]}"/>${ink('M-36 -38C-28 -50 -16 -56 -2 -57M-20 34q4 12 12 14M14 36q-2 9 -8 13', HAIR[hair][1], 5)}</g></g>`; };
  const book = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-14 -9L0 -5L14 -9V9L0 13L-14 9Z" fill="#5f9f7f"/><path d="M-12 -11L0 -7L12 -11V6L0 10L-12 6Z" fill="${WHITE}"/><path d="M0 -7L12 -11V6L0 10Z" fill="#e6e2d6"/><circle cx="-6" cy="-1" r="3" fill="#e08a4a"/><path d="M3 -3l6 -2M3 1l6 -2" stroke="#8a7a69" stroke-width="1.200"/></g>`;
  // よこむきの ざせき（(x, y) は せもたれの したの かど）
  const seat = (x, y, s, c = '#b98052', d = '#96633b') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 -104Q-8 -120 6 -120Q18 -120 18 -106L20 -92H-6Z" fill="${d}"/><path d="M-14 -84Q-14 -96 0 -96H10Q22 -96 23 -84L30 -10H76Q88 -10 88 2V14H-2Q-10 14 -11 4Z" fill="${c}"/><path d="M-14 -84Q-14 -96 0 -96Q-2 -40 6 -2H88V14H-2Q-10 14 -11 4Z" fill="${d}"/></g>`;
  const Y = { top: '#e5b844', topD: '#c99a35' };
  // すわって いる こども（よこむき）。(x, y) は あたまの まんなか
  const sit = (x, y, s, o = {}, arm = '', leg = true) => `${side(x, y, s, { ...Y, ...o })}${leg ? limb(`M${x - 18 * s} ${y + 116 * s}H${x + 62 * s}V${y + 158 * s}`, '#4f6f8c', 34 * s) + limb(`M${x + 64 * s} ${y + 178 * s}h${14 * s}`, INK, 14 * s) : ''}${arm}`;

  // ---------- わ みっつ（はんきかん） ----------
  {
    add('ms-canals', '320 248', 'みみの おくの え。みずいろの わが みっつ、たがいに ほぼ ちょっかくに ならんで いる。あたまが まわると、わの なかの えきたいが うごいて、けの ような さいぼうを まげる', `${bg(248, '#cfe6ea')}${cloud(36, 32, .7)}${hills(150)}
      <path d="M58 128L172 48V206L58 150Z" fill="${WHITE}" opacity=".6"/>${side(64, 131, .9, { ...Y, eye: 'open' })}
      <path d="M22 66Q64 38 106 64" stroke="${WHITE}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M22 66Q64 38 104 62" stroke="#e09d62" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M112 72L107 54L96 68Z" fill="#e09d62"/>
      
      ${bone(222, 122, 84)}
      ${lab(212, 124, 1.12, `${ink('M-48 -30Q-46 -46 -34 -50M33 -47Q50 -52 55 -36M-20 -20Q0 -24 20 -20', WHITE, 2.6)}<path d="M-28 -52L-38 -56L-37 -45ZM58 -28L61 -39L50 -37ZM28 -18L18 -25L17 -14Z" fill="${WHITE}"/>
        <ellipse cx="-22" cy="9" rx="11" ry="9" fill="#a8cbe0" stroke="#5684aa" stroke-width="2.300" transform="rotate(20 -22 9)"/><path d="M-31 14Q-22 21 -13 15L-15 11Q-22 15 -29 10Z" fill="#c9747f"/>${ink('M-26 12Q-26 7 -22 4M-22 13Q-22 8 -18 5M-18 12Q-18 8 -14 6', '#a34f5e', 1.7)}`)}
      <circle cx="53" cy="143" r="13" fill="none" stroke="#c9634e" stroke-width="3"/>
      ${tag(222, 18, 'みっつの わ（はんきかん）', null, null, 13)}${tag(288, 42, 'おみず', 277, 92)}${tag(262, 211, 'きこえの ぶぶん', 254, 186)}
      ${tag(158, 234, 'あたまが まわると、わの なかの おみずが うごく', null, null, 12)}`);
  }

  // ---------- じせき ----------
  {
    const gel = (x, y, r, k) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-58 0H58V20Q0 27 -58 20Z" fill="#e3aab2"/><path d="M-58 14Q0 20 58 14V20Q0 27 -58 20Z" fill="#c9838e"/><path d="M${-60 + k} -20Q${-60 + k} -38 ${-50 + k} -38H${50 + k}Q${60 + k} -38 ${60 + k} -28L${60 + k * .6} -14H${-60 + k * .6}Z" fill="#f3e3a4"/><path d="M${-60 + k * .8} -19H${60 + k * .8}L${60 + k * .6} -14H${-60 + k * .6}Z" fill="#dfc878"/>
      ${ink([-48, -32, -16, 0, 16, 32, 48].map(a => `M${a} 0Q${a} -12 ${a + k * .9} -26`).join(''), '#a34f5e', 2.6)}${[-48, -32, -16, 0, 16, 32, 48].map(a => `<ellipse cx="${a}" cy="6" rx="6.600" ry="7.500" fill="#f0c3c9"/><circle cx="${a}" cy="8" r="2.400" fill="#b8717c"/>`).join('')}
      ${[-50, -38, -25, -12, 1, 14, 27, 40, 51].map((a, i) => `<path transform="translate(${a + k * 1.15} ${-42 + (i % 2) * 2}) rotate(${i * 23})" d="M-6 -2L-2 -6H4L7 0L3 6H-3Z" fill="${i % 3 ? '#e5b844' : '#c99a35'}"/>`).join('')}</g>`;
    const H = (x, rot) => head(x, 72, .42, { ...Y, body: false, rot, eye: 'open' });
    add('ms-otolith', '320 262', 'じせっきの だんめん。ゼリーの そうの うえに、きいろい ちいさな いしの つぶ（じせき）が のって いる。ひだりは まっすぐ、みぎは あたまが かたむいて、じゅうりょくで つぶと ゼリーが ずれ、けの ような さいぼうが まがる', `<path d="M0 0H160V262H0Z" fill="#dcebee"/><path d="M160 0H320V262H160Z" fill="#cfdfe9"/><path d="M0 206Q80 196 160 206V262H0Z" fill="#eebd96"/><path d="M160 226Q250 216 320 186V262H160Z" fill="#eebd96"/>
      ${H(80, 0)}${H(226, -18)}${gel(80, 178, 0, 0)}${gel(246, 182, -18, -13)}
      ${arrow(296, 82, 180, 34, '#b8503c', 9)}
      ${tag(80, 19, 'まっすぐ', null, null, 14)}${tag(226, 19, 'かたむくと', null, null, 14)}
      ${tag(44, 112, 'いしの つぶ', 42, 136)}${tag(128, 112, 'ゼリー', 122, 148)}${tag(76, 232, 'けの ような さいぼう', 80, 185)}
      ${tag(272, 98, 'じゅうりょく')}${tag(240, 240, 'ずれて けが まがる', 233, 175)}`);
  }

  // ---------- しらせが あつまる ----------
  {
    const sig = (d, c = '#e5a63c') => `<path d="${d}" stroke="${WHITE}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${c}" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-dasharray="1 6.500"/>`;
    add('ms-three-senses', '320 252', 'たって いる こどもの え。めと、みみの おくと、あしの きんにくや ひふの センサーから、しらせが のうに あつまって いる', `${bg(252, '#cfe6ea')}${cloud(276, 28, .8)}${hills(150)}${tree(296, 196, 1.5)}${shadow(112, 235, 48, 7)}
      ${limb('M98 176L95 222', SK[0], 17)}${limb('M126 176L130 222', SK[1], 17)}<path d="M76 232q0 -9 12 -9h15v11H76ZM122 223h14q13 0 13 9v2h-27Z" fill="#c9634e"/><path d="M84 160H140L143 196H118L112 184L107 196H81Z" fill="#4f6f8c"/><path d="M122 160H140L143 196H124Z" fill="#3d5971"/>
      ${limb('M80 138L60 166', '#e5b844', 14)}${limb('M144 138L164 164', '#c99a35', 14)}<circle cx="57" cy="171" r="7" fill="${SK[0]}"/><circle cx="167" cy="169" r="7" fill="${SK[1]}"/><path d="M78 134Q80 124 112 124T146 134L143 170H81Z" fill="#e5b844"/><path d="M128 125Q144 126 146 134L143 170H126Q132 146 128 125Z" fill="#c99a35"/>
      ${sig('M130 220L126 180L116 146L112 118')}${head(112, 82, .78, { body: false })}
      ${sig('M97 84Q92 70 98 58')}${sig('M150 86Q144 66 128 56')}
      ${brain(112, 44, .82)}${[[126, 172, -8], [97, 62, 18], [130, 60, -52]].map(([x, y, q]) => `<path transform="translate(${x} ${y}) rotate(${q})" d="M0 -8L7 5H-7Z" fill="#c97f3e" stroke="${WHITE}" stroke-width="1.500"/>`).join('')}
      ${tag(36, 100, 'め', 97, 84, 14)}${tag(204, 96, 'みみの おく', 150, 87, 13)}${tag(204, 218, 'あしの センサー', 130, 216, 13)}
      ${bub(232, 34, 156, ['のうが あわせて', 'からだの いちを きめる'], 140, 42, INK, 12.5)}`);
  }

  // ---------- くいちがい ----------
  add('ms-conflict', '320 250', 'くるまの なかで えほんを みる こども。みみの おくは「ゆれてる」と しらせ、えほんを みて いる めは「とまってる」と しらせる。のうは「どっち？」と とまどう', `${bg(250, '#7f90a5')}<path d="M0 0H320V26Q160 4 0 26Z" fill="#5d6b80"/><path d="M0 26Q160 4 320 26V150H0Z" fill="#cfe6ea"/><path d="M0 128Q80 98 170 122T320 112V150H0Z" fill="#8fbf8a"/><path d="M0 146H320V156H0Z" fill="#5d6b80"/>
    <path d="M86 250C80 176 92 140 116 134V116Q116 100 160 100T204 116V134C228 140 240 176 234 250Z" fill="#b98052"/><path d="M196 104Q204 108 204 116V134C228 140 240 176 234 250H206C216 190 206 140 196 104Z" fill="#96633b"/>
    ${head(160, 146, .62, { ...Y, skin: SICK, eye: 'down', mouth: 'wave', blush: '#a9b86a', extra: wry })}
    <path d="M124 210L160 219L196 210V240L160 249L124 240Z" fill="#5f9f7f"/><path d="M127 205L160 214L193 205V235L160 244L127 235Z" fill="#477d63"/><circle cx="143" cy="224" r="6" fill="#e5b844"/><path d="M160 214V244" stroke="#356650" stroke-width="2"/><circle cx="124" cy="226" r="7.500" fill="${SICK[0]}"/><circle cx="196" cy="226" r="7.500" fill="${SICK[1]}"/>
    ${ink('M66 176q-8 8 0 16t0 16t0 16M254 176q8 8 0 16t0 16t0 16', WHITE, 4)}
    ${brain(160, 60, .82)}${T(112, 68, '？', 26, '#b8503c', 'middle', 700)}${T(208, 68, '？', 26, '#b8503c', 'middle', 700)}
    ${bub(58, 106, 100, ['ゆれてる！'], 126, 149, '#4f7fa8', 16)}${bub(260, 106, 112, ['とまってる！'], 178, 148, '#5a8a4a', 16)}
    ${tag(52, 140, 'みみの おく')}${tag(264, 140, 'えほんを みる め', null, null, 11.5)}
    ${tag(160, 17, 'どっち？', null, null, 13)}`);

  // ---------- ほんを よむ・よまない ----------
  {
    const cab = (x, s) => `<path d="M${x} 0H${x + 160}V210H${x}Z" fill="#a9b6c4"/><path d="M${x} 0H${x + 160}V34H${x}Z" fill="#8797a9"/><path d="M${x + 16} 46Q${x + 16} 38 ${x + 26} 38H${x + 128}Q${x + 136} 38 ${x + 140} 46L${x + 152} 106H${x + 16}Z" fill="#cfe6ea"/><path d="M${x + 16} 92Q${x + 60} 70 ${x + 100} 86T${x + 148} 84L${x + 152} 106H${x + 16}Z" fill="#8fbf8a"/><path d="M${x} 188H${x + 160}V210H${x}Z" fill="#6d7a8b"/>${s}`;
    const front = x => `<path d="M${x + 146} 74Q${x + 152} 70 ${x + 160} 72V188H${x + 154}Z" fill="#96633b"/>`;
    add('ms-reading', '320 210', 'ひだり：くるまの なかで ほんを よむと、めに はいるのは とまって いる ページ ばかり。みぎ：ほんを よまず、あちこち みまわさないと、よいが へる', `${clip('ms-reading', 0, 0, 160, 210, cab(0, `${seat(34, 178, .84)}${front(0)}${sit(64, 92, .5, { rot: 14, eye: 'down', mouth: queasy, skin: SICK })}${limb('M66 130L90 142L104 130', '#c99a35', 9)}<path d="M88 98L106 108" stroke="#c9634e" stroke-width="1.800" stroke-dasharray="4 3"/>${book(110, 118, 1.15, -16)}<circle cx="104" cy="131" r="5" fill="${SICK[0]}"/>${tear(92, 72, .4)}`))}
      ${clip('ms-reading-b', 160, 0, 160, 210, cab(160, `${seat(194, 178, .84)}${front(160)}${sit(224, 88, .5, {})}${limb('M224 128L236 142L252 143', '#c99a35', 9)}<circle cx="254" cy="143" r="5" fill="${SK[0]}"/><path d="M262 166h26v5h-26z" fill="#e6e2d6"/><path d="M260 163h28v4h-28zM260 170h28v3h-28z" fill="#5f9f7f"/><path d="M258 174h34v8h-34z" fill="#96633b"/>`))}<path d="M158.500 0h3V210h-3z" fill="${WHITE}"/>
      ${tag(80, 18, 'ほんを よむ', null, null, 14)}${tag(240, 18, 'よまない', null, null, 14)}${tag(80, 196, 'とまった ページ', null, null, 13)}${tag(240, 196, 'よいが へる', null, null, 13)}${mark(298, 54, true)}`);
  }

  // ---------- おおきな がめん ----------
  add('ms-screen', '320 230', 'ソファに すわって、おおきな がめんで うごく けしきを みて いる こども。めは「うごいてる」と しらせるが、みみの おくは「とまってる」と しらせる。これでも よう ことが ある', `${room(230, 184)}<path d="M146 184H308V170Q308 166 304 166H150Q146 166 146 170Z" fill="#a9825c"/><path d="M146 178H308V184H146Z" fill="#8a6846"/><path d="M214 152H242V166H214Z" fill="#3a3f42"/>
    <rect x="140" y="50" width="172" height="106" rx="6" fill="#2f3336"/>${clip('ms-screen', 146, 56, 160, 94, `<path d="M146 56H306V150H146Z" fill="#bfe0ea"/>${mount(196, 118, .8)}${mount(276, 120, .6)}<path d="M146 112H306V150H146Z" fill="#8fbf8a"/><path d="M214 112H232L300 150H150Z" fill="#8f9391"/><path d="M222 116h2l1 6h-4zM220 126h6l1 8h-8zM218 139h10l2 11h-14z" fill="${WHITE}"/>${ink('M168 126H190M158 138H184M262 122H292M276 134H300', WHITE, 2.4)}`, 3)}
    ${shadow(68, 214, 66, 6)}<path d="M8 128Q8 112 24 112Q40 112 42 128L46 172H118Q130 172 130 184V208H14Q8 208 8 200Z" fill="#c9634e"/><path d="M8 188H130V208H14Q8 208 8 200Z" fill="#a84c3a"/>
    ${sit(72, 118, .5, { eye: 'open', mouth: queasy, skin: SICK })}${limb('M70 158L86 172L100 171', '#c99a35', 9)}<circle cx="102" cy="171" r="5" fill="${SICK[0]}"/>${tear(106, 108, .4)}
    ${bub(92, 24, 120, ['め：うごいてる'], 90, 98, '#4f7fa8', 14)}${tag2(42, 66, 'みみ：', 'とまってる', 76, 66, 125)}
    ${arrow(140, 208, 270, 18, '#c97f3e', 8)}${tag(239, 208, 'けしきが どんどん うごく', null, null, 11.5)}`);
  // ---------- すこしずつ すすむ ----------
  {
    const w = i => 14 + i * 74, face = (i, o) => head(w(i) + 35, 82, .44, { ...Y, ...o });
    add('ms-steps', '320 220', 'のりものよいの すすみかた。おなかが きに なる・あたたかい → あくび・あせ・ふらふら → はきけ → はく、と すこしずつ すすむ ことが おおい', `${bg(220, '#cfe6ea')}${hills(120)}<path d="M0 176H320V220H0Z" fill="#9a9a94"/>
      <path d="M4 40Q4 22 22 22H304Q316 22 316 34V168Q316 176 308 176H12Q4 176 4 168Z" fill="#5f9f7f"/><path d="M4 116H316V168Q316 176 308 176H12Q4 176 4 168Z" fill="#477d63"/><path d="M14 30Q18 27 26 27H300" stroke="#9cc9b0" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${[0, 1, 2, 3].map(i => clip('ms-steps-' + i, w(i), 38, 70, 74, `<path d="M${w(i)} 38h70v74h-70z" fill="#eef5f3"/><path d="M${w(i) + 14} 112V68Q${w(i) + 14} 56 ${w(i) + 35} 56T${w(i) + 56} 68V112Z" fill="#7f90a5"/>${[
        () => face(0, { mouth: 'flat', eye: 'open', blush: '#e58f86' }),
        () => face(1, { eye: 'tight', mouth: '<ellipse cy="31" rx="9" ry="12" fill="#8e3b30"/><path d="M-6 37Q0 31 6 37Q3 43 0 43T-6 37Z" fill="#e58f86"/>', rot: 8 }) + tear(w(1) + 60, 62, .4) + tear(w(1) + 12, 74, .32),
        () => face(2, { skin: SICK, eye: 'down', mouth: 'wave', blush: '#a9b86a', extra: wry }),
        () => face(3, { skin: SICK, eye: 'tight', mouth: 'none', blush: '#a9b86a', extra: wry }) + `<path d="M${w(3) + 20} 90l5 -4l5 3l5 -3l5 3l5 -3l5 4L${w(3) + 47} 114H${w(3) + 23}Z" fill="#f3ead2"/><path d="M${w(3) + 42} 87l3 -1l5 4L${w(3) + 47} 114H${w(3) + 40}Z" fill="#d9c79c"/><circle cx="${w(3) + 20}" cy="103" r="5" fill="${SICK[0]}"/><circle cx="${w(3) + 50}" cy="103" r="5" fill="${SICK[1]}"/>`][i]()}`, 7)).join('')}
      ${ink(`M${w(1) + 50} 46q5 -5 9 0t-5 6`, '#8f83bf', 2.2)}
      ${[0, 1, 2].map(i => `<circle cx="${w(i) + 72}" cy="76" r="9" fill="${WHITE}"/><path d="M${w(i) + 69} 70.500L${w(i) + 77} 76L${w(i) + 69} 81.500Z" fill="#c97f3e"/>`).join('')}
      <g class="lb">${[['おなかが', 'もやもや'], ['あくび', 'あせ'], ['はきけ'], ['はく']].map((a, i) => a.map((s, j) => T(w(i) + 35, (a.length > 1 ? 133 : 141) + j * 17, s, 14, '#fff', 'middle', 700)).join('')).join('')}</g>
      ${[70, 250].map(x => `<circle cx="${x}" cy="176" r="17" fill="#3a3a38"/><circle cx="${x}" cy="176" r="8" fill="#a9b4b9"/>`).join('')}${tag(160, 206, 'たいてい すこしずつ すすむ', null, null, 13)}`);
  }

  // ---------- ゆっくりの ゆれ・はやい ゆれ ----------
  {
    const wave = (y, a, n, x0 = 24, l = 272) => { const q = l / n / 2; let d = `M${x0} ${y}`; for (let i = 0; i < n * 2; i++) d += `q${f1(q / 2)} ${i % 2 ? a : -a} ${f1(q)} 0`; return d; };
    add('ms-slow-sway', '320 256', 'ゆれの グラフ。うえ：ふねや バスの ゆっくりした おおきな ゆれ（5びょうに 1かい くらい）は いちばん よいやすい。した：あるく・はしる ときの はやい ゆれ（1びょうに 1かいより はやい）は はげしくても よわない', `${bg(256, '#cfe6ea')}
      <g transform="translate(62 45) rotate(5)"><path d="M-34 0H36L26 17H-26Z" fill="#c9634e"/><path d="M12 0H36L26 17H12Z" fill="#a84c3a"/><path d="M-20 -14H20V0H-20Z" fill="${WHITE}"/><path d="M10 -14H20V0H10Z" fill="#d9dcd6"/><path d="M-6 -26H4V-14H-6Z" fill="#e5b844"/><path d="M-14 -7h.1M-4 -7h.1M6 -7h.1" stroke="#6a98bd" stroke-width="6" stroke-linecap="round"/></g>
      <path d="M0 88Q12 88 24 86${wave(86, 52, 2).slice(6)}Q308 84 320 78V134H0Z" fill="#8fb9d6"/><path d="M0 116H320V134H0Z" fill="#6a98bd"/><path d="${wave(86, 52, 2)}" stroke="#4f7fa8" stroke-width="4.500" fill="none" stroke-linecap="round"/>
      <path d="M24 114V126M160 114V126M296 114V126M24 120H62M122 120H160M160 120H198M258 120H296" stroke="${WHITE}" stroke-width="2.200"/>
      <path d="M0 134H320V256H0Z" fill="#e2ecdc"/><path d="M0 206H320V256H0Z" fill="#8fbf8a"/><path d="M0 132.500H320V135.500H0Z" fill="${WHITE}"/>
      ${ink(wave(190, 26, 14), '#d08a4a', 4)}
      ${head(290, 34, .3, { body: false, skin: SICK, eye: 'down', mouth: 'wave', blush: '#a9b86a' })}${head(290, 161, .28, { body: false })}
      ${tag(196, 18, 'ふね・バス：ゆっくり', null, null, 13)}${T(92, 125, '5びょう', 14, '#fff', 'middle', 700)}${T(228, 125, '5びょう', 14, '#fff', 'middle', 700)}
      ${tag(96, 154, 'あるく・はしる：はやい ゆれ', null, null, 12.5)}${shadow(38, 249, 14)}${person(38, 250, 1.05, { top: '#c9634e', legs: false, arm: `<path d="M-3 -13L-7 -6L-13 -3M3 -13L7 -7L5 -1" stroke="#4f6f8c" stroke-width="4.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-14 -4v2M5 -.8h4" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M-6 -21L-12 -17L-9 -12M6 -21L12 -17L15 -22" stroke="#c9634e" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` })}${tag(182, 234, '1びょうに 1かいより はやい', null, null, 13)}${T(196, 42, 'ふわーん', 14, '#4f7fa8', 'middle', 700)}`);
  }

  // ---------- うんてん する ひと ----------
  add('ms-driver', '320 240', 'くるまの なかを よこから みた え。ハンドルを にぎって じぶんで うごかす うんてん する ひとは へいき。おなじ ように ゆれて いる うしろの せきの ひとは、きもちが わるい', `${bg(240, '#c9634e')}<path d="M0 0H320V240H0Z" fill="#c9634e"/><path d="M14 190V74Q18 40 60 40H222Q250 40 268 66L300 116H320V204H14Z" fill="#a9b6c4"/><path d="M26 118V80Q30 52 62 52H142V118Z" fill="#cfe6ea"/><path d="M154 118V52H220Q242 52 258 76L284 118Z" fill="#cfe6ea"/><path d="M26 104Q80 88 142 100V118H26ZM154 102Q210 90 272 98L284 118H154Z" fill="#8fbf8a"/><path d="M276 118H320V160Q290 158 280 140Z" fill="#5d6b80"/><path d="M14 196H320V206H14Z" fill="#6d7a8b"/><path d="M0 206H320V240H0Z" fill="#a84c3a"/>
    ${seat(36, 186, .84)}${seat(178, 186, .84)}
    ${sit(64, 106, .48, { rot: 10, eye: 'down', mouth: queasy, skin: SICK })}${limb('M64 144L78 156L92 156', '#c99a35', 9)}<circle cx="94" cy="156" r="5" fill="${SICK[0]}"/>${tear(92, 86, .38)}
    ${sit(208, 98, .54, { hair: 'k', top: '#4f6f8c', topD: '#355672' }).replace(/#4f6f8c" stroke-width="18/, '#6d6257" stroke-width="18')}
    <path d="M253 114L271 153L286 158" stroke="#3a3f42" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${limb('M206 140L234 152L262 140', '#355672', 11)}<circle cx="265" cy="138" r="6" fill="${SK[0]}"/>
    ${ink('M20 96q-6 6 0 12t0 12M118 134q6 6 0 12t0 12', WHITE, 3)}
    ${bub(80, 28, 116, ['うごきを', 'うけるだけ'], 74, 74, '#6f8f5a', 14)}${bub(232, 28, 104, ['じぶんで', 'うごかす'], 220, 66, '#4f7fa8', 14)}
    ${tag(80, 223, 'よいやすい', null, null, 14)}${tag(226, 223, 'よいにくい', null, null, 14)}`);

  // ---------- としと よいやすさ ----------
  add('ms-age-curve', '320 250', 'としと よいやすさの かたちの グラフ。2さいより ちいさい こは ほとんど よわない。そこから あがって 7〜12さいで いちばん たかく なり、おとなに なると さがる', `${bg(250, '#cfe6ea')}${cloud(268, 56, .8)}${sun(292, 26, 11)}
    <path d="M130 0H212V212H130Z" fill="#fbe9a8" opacity=".55"/>
    <path d="M0 198L74 194C108 184 112 92 170 92C222 92 222 178 320 188V212H0Z" fill="#8fbf8a"/><path d="M0 206L78 204C116 194 122 112 172 112C216 112 224 190 320 198V212H0Z" fill="#76aa77"/><path d="M0 198L74 194C108 184 112 92 170 92C222 92 222 178 320 188" stroke="#4a8468" stroke-width="4.500" fill="none"/>
    <path d="M0 210H320V250H0Z" fill="#d8bd97"/><path d="M74 194V216M130 206V216M212 206V216" stroke="${INK}" stroke-width="1.600"/>
    <g transform="translate(40 194)"><path d="M-15 0C-16 -14 -10 -20 0 -20S16 -14 15 0Z" fill="#8cc3dd"/><path d="M5 -19C13 -17 16 -10 15 0H6Z" fill="#6aa9c9"/></g>${head(40, 158, .34, { body: false, hair: 'c' })}<path d="M26 191h.1M54 191h.1" stroke="${SK[0]}" stroke-width="9" stroke-linecap="round"/>
    ${person(170, 94, 1.08, { top: '#e5b844', skin: '#dfe2ae', mouth: 'M-3 -27q1.500 -2 3 0t3 0' })}
    ${person(280, 185, 1.35, { top: '#6a98bd', hair: '#3f3834' })}
    <path d="M14 100V28" stroke="${INK}" stroke-width="2"/><path d="M14 20L19 31H9Z" fill="${INK}"/>${tag(52, 32, 'よいやすい', null, null, 12)}
    ${tag(171, 34, 'いちばん よいやすい', null, null, 12.5)}${tag2(240, 104, 'なれて', 'さがる？', 62, 226, 146)}${tag(66, 122, 'ほとんど よわない')}
    ${T(74, 232, '2さい', 14)}${T(171, 232, '7〜12さい', 15, '', 'middle', 700)}${T(280, 232, 'おとな', 14)}`);

  // ---------- 100にんの うち ----------
  {
    const P = [...Array(100)].map((_, i) => [17 + (i % 20) * 15.05, 50 + Math.floor(i / 20) * 20.5]), dots = (a, dx, dy, c, w, v = 'h.1') => `<path d="${a.map(([x, y]) => `M${f1(x + dx)} ${f1(y + dy)}${v}`).join('')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
    const A = P.slice(0, 9), B = P.slice(9);
    add('ms-survey', '320 246', 'ドイツの おやへの ちょうさ。6かげつから 18さいの こで、のりものよいしやすい こは 100にんの うち 9にん くらい（9.2パーセント）。はじめて よったのが 1さいより まえの こは 2にん だけ。よう こが いちばん おおいのは 4〜13さい', `${bg(246, '#dfe9dc')}<path d="M0 156H320V246H0Z" fill="#8fbf8a"/><path d="M4 38.500H146V61H4Z" fill="#fbe9a8"/>
      ${dots(B, 0, 8, '#a9b9c0', 9, 'v1.500')}${dots(B, 0, -1.4, '#7f6c5e', 10.5)}${dots(B, 0, .8, '#f3dcc6', 8)}${dots(A, 0, 8, '#c9634e', 9, 'v1.500')}${dots(A, 0, -1.4, '#5a4334', 10.5)}${dots(A, 0, .8, '#cdd68c', 8)}
      <rect x="8" y="166" width="150" height="72" rx="12" fill="#f3ead2"/><rect x="164" y="166" width="148" height="72" rx="12" fill="#f3ead2"/>
      ${[118, 142].map(x => `<path d="M${x - 9} 230Q${x - 9} 220 ${x} 220T${x + 9} 230Z" fill="#8cc3dd"/>${head(x, 212, .17, { body: false, hair: 'c' })}`).join('')}
      ${person(186, 231, .8, { top: '#e5b844' })}${person(295, 232, .92, { top: '#c9634e', long: true })}
      ${tag(160, 20, '100にんの うち やく 9にん', null, null, 15)}<g class="lb">${T(83, 184, 'はじめて よったのが', 12.5)}${T(16, 206, '1さいより', 12.5, '', 'start')}${T(16, 225, 'まえ：2にん', 14, '', 'start', 700)}${T(238, 184, 'いちばん おおいのは', 12.5)}${T(238, 217, '4〜13さい', 15, '', 'middle', 700)}</g>`);
  }

  // ---------- なれ ----------
  {
    const boat = (x, y, r, o, k) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-3 -34C-3 -34 -3 -34 -3 -34"/>${head(0, -30, .36, { ...Y, ...o })}<path d="M-34 -4H34L25 16H-25Z" fill="${k[0]}"/><path d="M8 -4H34L25 16H8Z" fill="${k[1]}"/><path d="M-34 -4H34L32.500 0H-32.500Z" fill="${WHITE}"/></g>`;
    add('ms-habituation', '320 232', 'なんかいも のりものに のるうちに、のうの「いつもなら こう なる はず」が かきかわり、よいにくく なる。しばらく のらないと また もどる ことが ある', `${bg(232, '#cfe6ea')}${cloud(124, 48, .6)}<path d="M0 110q20 -14 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0V186H0Z" fill="#8fb9d6"/>
      ${boat(40, 110, -8, { skin: SICK, eye: 'down', mouth: 'wave', blush: '#a9b86a', extra: wry }, ['#c9634e', '#a84c3a'])}${boat(120, 108, 7, { mouth: 'flat' }, ['#c9634e', '#a84c3a'])}${boat(200, 110, -7, { mouth: 'smile' }, ['#c9634e', '#a84c3a'])}
      <path d="M0 124q20 -12 40 0t40 0t40 0t40 0t40 0t40 0V186H0Z" fill="#6a98bd"/><path d="M236 186Q238 120 274 112Q300 106 320 108V186Z" fill="#dcc59a"/><path d="M236 186Q240 134 278 122Q300 116 320 118V186Z" fill="#c9ad7c"/>
      ${person(282, 120, 1.35, { top: '#e5b844', mouth: 'M-2 -27H2' })}
      ${[80, 160, 242].map(x => `<circle cx="${x}" cy="72" r="9" fill="${WHITE}"/><path d="M${x - 3} 66.500L${x + 5} 72L${x - 3} 77.500Z" fill="#c97f3e"/>`).join('')}
      ${tag(40, 152, '1かいめ', null, null, 12)}${tag(120, 152, 'なんかいか', null, null, 12)}${tag(200, 152, 'なんかいも', null, null, 12)}${tag2(280, 146, 'しばらく', 'のらないと', 72)}
      <path d="M0 176H320V232H0Z" fill="#ecd9ae"/>${T(160, 199, 'なれは どの くすりより よく きく', 14.5, '', 'middle', 700)}${T(160, 220, 'でも みに つくまで じかんが かかる', 13)}
      ${tag(160, 18, '「いつもなら こう」が かきかわる', null, null, 12.5)}`);
  }

  // ---------- よわない ひと ----------
  add('ms-immune', '320 250', 'ゆれる ふねの うえの ふたり。みみの おくの バランスの かかりが りょうほう はたらかない ひとは よわない。めかくしを した ひとは、ゆらされると よう', `${bg(250, '#c3dbe4')}${cloud(150, 66, .8, '#e6f0f1')}<path d="M0 176Q50 140 110 168T230 160T320 172V250H0Z" fill="#8fb9d6"/>
    <g transform="rotate(-7 160 190)">${head(98, 118, .56, { skin: SICK, eye: 'none', mouth: 'wave', blush: '#a9b86a', top: '#e09d62', topD: '#c47f45', rot: -6, extra: '<path d="M-50 -10Q0 0 50 -10V10Q0 20 -50 10Z" fill="#4f5d65"/><path d="M20 -5Q38 -7 50 -10V10Q38 13 20 15Z" fill="#3a464d"/>' })}${head(218, 118, .56, { hair: 'k', top: '#5f9f7f', topD: '#477d63' })}
    <path d="M20 172H300Q296 206 270 226H56Q30 206 20 172Z" fill="#b0835a"/><path d="M20 172H300L298 182H22Z" fill="#d9b184"/><path d="M34 202H288Q282 216 270 226H56Q42 216 34 202Z" fill="#8a6449"/></g>
    <path d="M0 214Q40 190 90 210T190 206T320 212V250H0Z" fill="#6a98bd"/><path d="M20 226q18 -10 36 0M130 232q18 -10 36 0M240 226q18 -10 36 0" stroke="#a8cbe0" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${ink('M20 116q-8 8 0 16t0 16M302 90q8 8 0 16t0 16', WHITE, 4)}
    ${mark(248, 116, false, 7.5)}${mark(180, 126, false, 7.5)}
    ${bub(66, 40, 116, ['めかくし：よう'], 88, 84, '#6f8f5a', 14)}${bub(226, 34, 176, ['みみの おくの かかりが', 'はたらかない：よわない'], 214, 76, '#4f7fa8', 13.5)}`);

  // ---------- ギャローデットの 11にん ----------
  {
    const man = (x, y, r, h, c = '#c2a56e', d = '#a3874f') => `<g transform="translate(${x} ${y}) rotate(${r})">${ink('M-5 -1L-13 -8M5 -1L13 -7', c, 4.6)}${ink('M-2.500 11L-7 21M3 11L7 20', d, 5)}<path d="M-6 -3H6L5 13H-5Z" fill="${c}"/><path d="M-14 -9h.1M14 -8h.1" stroke="${SK[0]}" stroke-width="4.500" stroke-linecap="round"/><circle cy="-10.500" r="7.500" fill="${SK[0]}"/><path d="M-7.800 -10C-9 -20 9 -20 7.800 -10Q4 -14.500 -1 -14T-7.800 -10Z" fill="${h}"/><path d="M-2.700 -10h.1M2.700 -10h.1" stroke="${INK}" stroke-width="1.900" stroke-linecap="round"/><path d="M-2 -7.200Q0 -5.600 2 -7.200" stroke="${INK}" stroke-width="1" fill="none"/></g>`;
    const H = ['#5a4334', '#7c5238', '#3f3834'];
    add('ms-gallaudet', '320 252', '1950ねんだいの おわりから やく 10ねん、アメリカの うちゅうの けんきゅうじょ（ナサ）と かいぐんは、みみの きこえない おとこの ひと 11にんに きょうりょく して もらった。10にんは こどもの ころの びょうきで みみの おくの バランスの かかりも こわれて いて、むじゅうりょくに なる ひこうきに のっても よわなかった', `${bg(252, '#a9d0e2')}<path d="M0 216Q90 200 190 212T320 206V252H0Z" fill="#7fa7c4"/>${cloud(40, 214, .9)}${cloud(290, 226, .7)}
      <path d="M-6 236C60 224 96 52 160 52S262 224 326 236" stroke="${WHITE}" stroke-width="4" fill="none" stroke-dasharray="9 7" stroke-linecap="round"/>
      <path d="M2 40H26L56 92H22Z" fill="#4f7fa8"/><path d="M8 118C14 92 30 78 70 76H246C284 78 306 100 316 126C306 156 280 172 240 172H74C34 168 10 146 8 118Z" fill="#eef1ee"/><path d="M10 134C40 156 90 160 150 160H250C284 158 304 146 314 130C304 158 280 172 240 172H74C36 168 14 152 10 134Z" fill="#c3cdd0"/><path d="M280 100Q296 106 303 118H280Z" fill="#5d6b80"/>
      <rect x="38" y="84" width="230" height="78" rx="14" fill="#8797a9"/><rect x="42" y="88" width="222" height="70" rx="11" fill="#e9e2cf"/><path d="M42 146H264V147Q264 158 253 158H53Q42 158 42 147Z" fill="#c9bfa4"/><path d="M42 96Q42 88 53 88H253Q264 88 264 96Z" fill="#f7f2e4"/>
      ${[[62, 116, -30], [92, 114, 14], [80, 144, 74], [122, 120, -12], [116, 146, -82], [152, 114, 24], [158, 142, 96], [184, 118, -20], [214, 112, 12], [204, 142, -64], [244, 122, 30]].map(([x, y, r], i) => man(x, y, r, H[i % 3], ...(i % 2 ? ['#8fa8a0', '#6f8a82'] : []))).join('')}
      <path d="M88 166H146L110 206H82Z" fill="#6a98bd"/><path d="M88 166H110L88 206H82Z" fill="#4f7fa8"/>
      ${tag(160, 22, 'ギャローデットの 11にん', null, null, 15)}${tag(212, 190, 'むじゅうりょくに なる ひこうき', null, null, 11.5)}${tag(160, 234, 'みんな よわなかった', null, null, 14)}`);
  }

  // ---------- どくかも？ ----------
  add('ms-toxin-idea', '320 232', 'かんがえの ひとつ。のうが しらせの くいちがいを「どくを たべた しるしかも」と うけとって、はいて からだを まもろうと する。でも まだ はっきり わかって いない', `${bg(232, '#cfe0dc')}<path d="M0 150Q60 134 130 148T320 142V232H0Z" fill="#8fb9d6"/><path d="M0 186H320V232H0Z" fill="#b98f66"/><path d="M0 184H320V189H0Z" fill="#d9b184"/><path d="M8 152H320M200 152V186M262 152V186M314 152V186" stroke="${WHITE}" stroke-width="5"/>
    ${side(84, 118, 1.02, { ...Y, skin: SICK, eye: 'down', mouth: queasy })}${brain(82, 80, 1)}
    <circle cx="136" cy="54" r="4" fill="${WHITE}"/><circle cx="149" cy="50" r="6" fill="${WHITE}"/><rect x="158" y="12" width="152" height="66" rx="24" fill="${WHITE}"/>
    <g transform="translate(190 46)"><path d="M-6 2H6L8 20Q0 24 -8 20Z" fill="#ece0c4"/><path d="M1 2H6L8 20Q5 22 2 22Z" fill="#cfc09a"/><path d="M-21 4C-21 -14 -10 -21 0 -21S21 -14 21 4Q0 10 -21 4Z" fill="#9a7fb5"/><path d="M8 -20C17 -16 21 -8 21 4Q16 6 9 6.500Q15 -8 8 -20Z" fill="#7c6199"/><path d="M-10 -6h.1M1 -13h.1M9 -2h.1M-3 1h.1" stroke="#f3ead2" stroke-width="6" stroke-linecap="round"/></g>${T(258, 51, 'どくかも？', 17, '#7c6199', 'middle', 700)}
    ${arrow(174, 138, 90, 22, '#e09d62', 8)}${tag(240, 134, 'ぺっ と だす？', null, null, 14)}
    ${tag(170, 212, 'かんがえの ひとつ（まだ わからない）', null, null, 13)}`);
  // ---------- とおくを みる・ビデオ ----------
  add('ms-horizon', '320 222', 'ひだり：くるまの まどから そとの とおくの けしきを じかに みると、よいが へった。みぎ：うしろの せきで、まえの けしきを うつした ビデオを みても、よいは へらなかった', `${clip('ms-horizon', 0, 0, 160, 222, `${bg(222, '#d9705c')}<path d="M-20 -20H170V130H-20Z" fill="#cfe6ea"/>${mount(112, 92, .78)}<path d="M0 90H160V130H0Z" fill="#a9cba0"/><path d="M0 104Q60 98 160 106V130H0Z" fill="#8fbf8a"/><path d="M0 128H160V136H0Z" fill="#eda99a"/><path d="M0 0H160V28Q80 36 0 30Z" fill="#b8513f"/>${side(50, 104, .62, { ...Y })}<path d="M0 158H160V222H0Z" fill="#c9634e"/><path d="M0 156H160V162H0Z" fill="#eda99a"/><path d="M70 104L112 62" stroke="${WHITE}" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round"/>`)}
    ${clip('ms-horizon-b', 160, 0, 160, 222, `<path d="M160 0H320V222H160Z" fill="#8797a9"/><path d="M160 0H320V30H160Z" fill="#6d7a8b"/>${seat(178, 206, 1.02, '#a9724a', '#8a5a36')}<path d="M288 62Q288 50 302 50H320V222H300Z" fill="#96633b"/><path d="M288 62Q288 50 302 50L312 222H300Z" fill="#b98052"/>
      ${sit(212, 104, .58, { skin: SICK, eye: 'open', mouth: queasy }, '', false)}<path d="M160 158H320V222H160Z" fill="#6d7a8b"/>
      <g transform="skewY(-6) translate(0 27)"><rect x="244" y="64" width="62" height="50" rx="5" fill="#2f3336"/><rect x="249" y="69" width="52" height="40" rx="2" fill="#bfe0ea"/>${mount(278, 96, .34)}<path d="M249 94H301V109H249Z" fill="#8fbf8a"/><path d="M272 94H278L294 109H256Z" fill="#8f9391"/></g>`)}<path d="M158.500 0h3V222h-3z" fill="${WHITE}"/>
    ${tag(80, 18, 'まどの そと', null, null, 14)}${tag(240, 18, 'ビデオ', null, null, 14)}
    ${mark(30, 192, true, 11)}${T(94, 197, 'よいが へった', 14, '#fff', 'middle', 700)}${mark(182, 192, false, 11)}${T(248, 197, 'へらなかった', 14, '#fff', 'middle', 700)}`);

  // ---------- 4つの くふう ----------
  add('ms-tips', '320 276', 'よいにくく する くふう 4つ。あたまを あまり うごかさない。カーブでは まがる うちがわへ からだを かたむける。すずしい かぜを かおに あてる。ねぶそくに しない', `
    ${clip('ms-tips', 0, 0, 159, 137, `${bg(137, '#a9b6c4')}<path d="M0 0H160V60H0Z" fill="#cfe6ea"/><path d="M0 50Q80 30 160 48V66H0Z" fill="#8fbf8a"/><path d="M34 137C32 96 38 80 50 76V44Q50 24 80 24T110 44V76C122 80 128 96 126 137Z" fill="#b98052"/><path d="M100 28Q110 34 110 44V76C122 80 128 96 126 137H110Q114 70 100 28Z" fill="#96633b"/>${head(80, 66, .52, { ...Y })}`)}
    ${clip('ms-tips-b', 161, 0, 159, 137, `<path d="M160 0H320V137H160Z" fill="#cfe6ea"/><path d="M160 40Q240 26 320 38V137H160Z" fill="#8fbf8a"/><path d="M166 137C196 84 236 54 320 46V66C270 74 252 100 246 137Z" fill="#8f9391"/>${ink('M208 134C224 96 256 66 318 56', WHITE, 2.6).replace('/>', ' stroke-dasharray="10 8"/>')}<path d="M160 92Q240 86 320 92V137H160Z" fill="#5d6b80"/>${back(222, 66, .44, { rot: 0 }).replace('scale(0.44)', 'rotate(17 0 40) scale(.44)')}${arrow(296, 62, 72, 24, '#c9634e', 9)}`)}
    ${clip('ms-tips-c', 0, 139, 159, 137, `<path d="M0 139H160V276H0Z" fill="#dcebee"/><path d="M0 246H160V276H0Z" fill="#a9b6c4"/><path d="M118 139H160V246H118Z" fill="#a9b6c4"/><path d="M126 139H160V236H126Z" fill="#bfe0ea"/><path d="M126 212Q144 200 160 206V236H126Z" fill="#8fbf8a"/>${side(50, 208, .62, { ...Y, eye: 'shut' })}${ink('M146 176H100q-10 0 -9 -8t8 -4M150 192H94M146 208H104q-10 0 -9 7t8 5', '#6aa9c9', 3.6)}`)}
    ${clip('ms-tips-d', 161, 139, 159, 137, `<path d="M160 139H320V276H160Z" fill="#4f5f86"/><path d="M296 156A14 14 0 1 0 304 180A17 17 0 0 1 296 156Z" fill="#f2cf6b"/><path d="M182 160h.1M262 156h.1M270 188h.1" stroke="#fbe9a8" stroke-width="3.500" stroke-linecap="round"/><path d="M168 214Q168 190 190 190H214Q236 190 236 214V240H168Z" fill="${WHITE}"/>${head(204, 208, .44, { body: false, eye: 'down', rot: -6 })}<path d="M160 236Q190 222 226 228T320 226V276H160Z" fill="#6a98bd"/><path d="M160 244Q190 230 226 236T320 234V240Q270 236 226 242T160 252Z" fill="#a8cbe0"/>${T(276, 214, 'すやすや', 14, '#fbe9a8', 'middle', 700)}`)}
    <path d="M158.500 0h3V276h-3zM0 136.500H320v3H0z" fill="${WHITE}"/>
    ${tag(80, 123, 'あたまを うごかさない', null, null, 12)}${tag(240, 123, 'うちがわへ かたむく', null, null, 12)}${tag(80, 261, 'すずしい かぜ', null, null, 13)}${tag(240, 261, 'よく ねて おく', null, null, 13)}`);

  // ---------- よいどめの くすり ----------
  add('ms-medicine', '320 240', 'こどもの よいどめの くすりは、まず くすりを つかわない くふうを ためして から。つかう ときは、おとなが せつめいしょを よみ、いしゃや やくざいしに そうだん する', `${bg(240, '#e4ece4')}<path d="M170 40H320V46H170ZM170 84H320V90H170Z" fill="#b99b76"/>${[[182, '#8cc3dd'], [204, '#e3aab2'], [226, '#f2cf6b'], [290, '#a9cba0']].map(([x, c]) => `<path d="M${x} 58h16v26h-16z" fill="${c}"/><path d="M${x + 11} 58h5v26h-5z" fill="#2a2924" opacity=".12"/><path d="M${x + 2} 68h12v7h-12z" fill="${WHITE}"/>`).join('')}
    ${head(262, 104, .6, { hair: 'k', style: 'bob', top: '#f7f7f2', topD: '#d5dadb' })}<path d="M250 144L262 158L274 144L268 141H256Z" fill="#8cc3dd"/>
    ${head(76, 112, .62, { hair: 'k', top: '#4f6f8c', topD: '#355672', eye: 'down', mouth: 'flat' })}
    <path d="M0 184H320V240H0Z" fill="#c9a27c"/><path d="M0 180H320V190H0Z" fill="#e0c19a"/>
    <path d="M92 132L150 126L156 186L98 192Z" fill="${WHITE}"/><path d="M140 127L150 126L156 186L146 187Z" fill="#e0ddd0"/><path d="M101 142l38 -4M102 152l38 -4M103 162l38 -4M104 172l26 -3" stroke="#a9b4b9" stroke-width="3" stroke-linecap="round"/>${limb('M46 178L88 172', '#4f6f8c', 14)}<circle cx="97" cy="170" r="8" fill="${SK[0]}"/>
    <path d="M176 160H222V186H176Z" fill="${WHITE}"/><path d="M222 160L230 155V181L222 186Z" fill="#c3cdd0"/><path d="M176 160L184 155H230L222 160Z" fill="#f1c4ca"/><path d="M176 160H222V169H176Z" fill="#e3aab2"/><path d="M188 178h6M206 178h6" stroke="#e08a9a" stroke-width="6" stroke-linecap="round"/>
    <rect x="8" y="8" width="150" height="50" rx="16" fill="${WHITE}"/>${clip('ms-medicine', 14, 13, 44, 40, `<path d="M14 13H58V53H14Z" fill="#cfe6ea"/>${mount(34, 48, .42)}<path d="M14 46H58V53H14Z" fill="#8fbf8a"/>`, 9)}${num(72, 24, 1)}<g class="lb">${T(88, 29, 'まず', 14, '', 'start', 700)}${T(66, 50, 'くふうから', 14, '', 'start', 700)}</g>
    ${num(176, 21, 2)}${tag(241, 21, 'くすりは あと', null, null, 13)}${tag(104, 214, 'おとなが せつめいしょを よむ', 122, 180, 12)}${tag(262, 214, 'そうだん する', null, null, 12)}`);

  // ---------- とおくの やまを さがそう ----------
  add('ms-look', '320 256', 'チャイルドシートに すわって シートベルトを した こどもを うしろから みた え。まえの まどから とおくの やまや たてものを みて いる。まどから かおや てを ださない', `${bg(256, '#8797a9')}<path d="M34 22Q160 6 286 22L306 122H14Z" fill="#cfe6ea"/>${clip('ms-look', 14, 10, 292, 112, `${cloud(70, 50, .6)}${mount(150, 104, .95)}<path d="M228 74h18v32h-18zM250 60h20v46h-20z" fill="#c9c0ae"/><path d="M240 74h6v32h-6zM263 60h7v46h-7z" fill="#a9a08e"/><path d="M232 80h4M232 88h4M254 67h5M254 76h5M254 85h5" stroke="#6a98bd" stroke-width="3"/><path d="M0 104H320V130H0Z" fill="#8fbf8a"/><path d="M150 104H166L210 130H100Z" fill="#8f9391"/>`)}<path d="M34 22Q160 6 286 22L306 122" fill="none" stroke="#5d6b80" stroke-width="6"/><path d="M34 22L14 122" stroke="#5d6b80" stroke-width="6"/>
    <path d="M0 118Q160 106 320 118V160H0Z" fill="#5d6b80"/><circle cx="246" cy="126" r="24" fill="none" stroke="#2f3336" stroke-width="5"/>
    ${back(246, 112, .4, { hair: 'k', top: '#4f6f8c', topD: '#355672' })}<path d="M206 256V152Q206 136 226 136V126Q226 120 246 120T266 126V136Q288 136 288 152V256Z" fill="#b98052"/><path d="M262 121Q266 122 266 126V136Q288 136 288 152V256H270Q278 160 262 121Z" fill="#96633b"/>
    <path d="M22 256V152Q22 136 42 136V126Q42 120 62 120T82 126V136Q104 136 104 152V256Z" fill="#b98052"/><path d="M78 121Q82 122 82 126V136Q104 136 104 152V256H86Q94 160 78 121Z" fill="#96633b"/>
    ${back(154, 150, .6)}<path d="M108 128Q98 128 98 142V256H210V142Q210 128 200 128Q190 128 191 146L194 206H114L117 146Q118 128 108 128Z" fill="#8f83bf"/><path d="M200 128Q210 128 210 142V256H98V244H186Q198 180 191 146Q190 128 200 128Z" fill="#6f639f"/>${ink('M206 118L182 194', '#3a3f42', 8)}${ink('M205 118L181 194', '#6d7a8b', 2)}
    <path d="M300 128H320V256H300Z" fill="#6d7a8b"/>
    ${tag(160, 20, 'とおくの やまを さがそう', null, null, 14)}${tag2(56, 214, 'シートベルトは', 'しめた まま', 98, 184, 184)}${tag2(264, 214, 'まどから', 'てを ださない', 98)}${mark(264, 184, false, 10)}`);

  // ---------- むかしの ギリシャの ふね ----------
  add('msh-greek', '320 230', 'むかしの ギリシャの ほかけぶね が なみに ゆれて、のって いる ひとが きもちわるそう。「うみを ふねで いくと、うごきが からだを みだす」', `${bg(230, '#cfe3e4')}${sun(24, 62, 10)}<path d="M236 130Q250 92 284 88H320V150H236Z" fill="#c9b184"/><path d="M262 130Q276 100 320 96V150H262Z" fill="#b1986a"/><path d="M272 66L296 54L320 66V70H272Z" fill="#f3ead2"/><path d="M276 70h6v20h-6zM290 70h6v20h-6zM304 70h6v20h-6z" fill="${WHITE}"/><path d="M280 70h2v20h-2zM294 70h2v20h-2zM308 70h2v20h-2z" fill="#d5cbb0"/><path d="M270 88H320V93H270Z" fill="#ece0c4"/>
    <path d="M0 142Q40 122 90 140T200 134T320 140V230H0Z" fill="#8fb9d6"/>
    <g transform="rotate(-9 140 150)"><path d="M150 58H155V160H150Z" fill="#8a6449"/><path d="M112 62H194Q206 96 190 128H116Q134 96 112 62Z" fill="#f3ead2"/><path d="M176 62H194Q206 96 190 128H172Q188 96 176 62Z" fill="#d9c79c"/><path d="M122 84H196L197 98H126Z" fill="#c9634e" opacity=".8"/><path d="M106 58H200V63H106Z" fill="#a8764c"/>
      ${head(84, 124, .42, { skin: SICK, eye: 'down', mouth: 'wave', blush: '#a9b86a', hair: 'k', style: 'curl', top: '#f7f2e4', topD: '#d9cfb4', extra: wry })}
      <path d="M38 142C34 128 26 126 22 130C24 118 40 116 46 130L54 152H224C236 148 240 134 236 124C250 134 248 162 226 184H72C50 178 42 160 38 142Z" fill="#a8764c"/><path d="M50 168Q140 176 240 160Q236 174 226 184H72C60 181 54 176 50 168Z" fill="#7f5636"/><path d="M52 152H226L230 157H54Z" fill="#c9985f"/><path d="M212 162q9 -7 18 0q-9 7 -18 0Z" fill="${WHITE}"/><circle cx="221" cy="162" r="2.800" fill="${INK}"/></g>
    <path d="M0 180Q30 162 74 176T166 172T262 176T320 170V230H0Z" fill="#6a98bd"/><path d="M14 188q14 -9 28 0M104 186q14 -9 28 0M218 188q14 -9 28 0M284 184q12 -8 24 0" stroke="#a8cbe0" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${bub(150, 22, 288, ['うみを ふねで いくと からだが みだれる'], 82, 92, INK, 13.5)}${tag(160, 212, 'ヒポクラテスが かいたと つたわる', null, null, 13)}`);

  // ---------- エラズマス・ダーウィン ----------
  {
    const ship = (o, c = '') => `<g opacity="${o}"><path d="M-4 -86H0V0H-4ZM34 -74H38V0H34ZM-42 -68H-38V0H-42Z" fill="#8a6449"/><path d="M-26 -80H22Q30 -62 22 -50H-26Q-16 -64 -26 -80ZM-28 -46H24Q34 -26 24 -10H-28Q-18 -28 -28 -46ZM26 -68H54Q60 -44 54 -14H26Q34 -42 26 -68ZM-56 -62H-30Q-22 -40 -30 -12H-56Q-48 -38 -56 -62Z" fill="#fbf3df"/><path d="M12 -80H22Q30 -62 22 -50H12Q20 -64 12 -80ZM14 -46H24Q34 -26 24 -10H14Q24 -28 14 -46ZM46 -68H54Q60 -44 54 -14H46Q52 -42 46 -68ZM-38 -62H-30Q-22 -40 -30 -12H-38Q-30 -38 -38 -62Z" fill="#dccfae"/><path d="M-66 -10L-60 0H56L84 -14L62 26H-50Q-62 14 -66 -10Z" fill="#9a6b45"/><path d="M-60 12H70L62 26H-50Q-56 20 -60 12Z" fill="#7a5233"/><path d="M-62 4H74L72 8H-61Z" fill="#e5b844"/></g>`;
    add('msh-erasmus', '320 240', 'エラズマス・ダーウィンの かんがえ。ふねの うえでは、じぶんの うごきも おおきな なみの うごきも めに あたらしく、みえる ものが みんな ゆらぐので、まっすぐの かんじを なくす', `${bg(240, '#c3dbe4')}${cloud(150, 40, .8, '#e6f0f1')}${cloud(296, 88, .6, '#e6f0f1')}<path d="M0 150Q60 118 130 150T260 140T320 150V240H0Z" fill="#8fb9d6"/>
      <g transform="translate(222 140) rotate(4)">${ship(.28)}</g><g transform="translate(222 142) rotate(-12)">${ship(1)}</g>
      <path d="M0 184Q50 146 110 168T214 164T320 162V240H0Z" fill="#6a98bd"/>${ink('M132 180q14 -10 28 0M196 178q14 -10 28 0M270 176q14 -10 28 0', '#a8cbe0', 3)}
      ${ink('M142 74q-8 8 0 16t0 16M306 104q8 8 0 16t0 16', WHITE, 4)}
      ${side(58, 128, .7, { hair: 'k', top: '#7a4f45', topD: '#5c3830', mouth: queasy, skin: SICK })}<path d="M46 170L58 178L70 170L72 186L58 180L46 186Z" fill="${WHITE}"/>
      <path d="M78 128L134 96M78 131L134 160" stroke="${WHITE}" stroke-width="2.600" stroke-dasharray="6 5" stroke-linecap="round"/>
      <path d="M0 200H320V240H0Z" fill="#b98f66"/><path d="M0 198H320V203H0Z" fill="#d9b184"/>
      <g transform="translate(48 34)"><path d="M-40 -26H40V26H-40Z" fill="#7a4a30"/><path d="M-40 -26H-32V26H-40Z" fill="#5c3522"/><path d="M-32 20H40V26H-32Z" fill="#f3ead2"/><path d="M-26 -19H34V13H-26Z" fill="#f3ead2"/>${T(4, -4, 'ズーノミア', 11.5, '', 'middle', 700)}${T(4, 10, '1796', 13, '', 'middle', 700)}</g>
      ${T(214, 30, 'ぜんぶ ゆらぐ', 18, '#355672', 'middle', 700)}${tag(160, 221, 'めに はいる ものが みんな うごく', null, null, 13.5)}`);
  }

  // ---------- めだけでは せつめい できない ----------
  {
    const M = { hair: 'k', top: '#7a4f45', topD: '#5c3830' }, cr = (x) => `<path d="M${x - 9} 134L${x} 140L${x + 9} 134L${x + 10} 148L${x} 143L${x - 10} 148Z" fill="${WHITE}"/>`;
    const deck = (x, sky, sea, y) => `<path d="M${x} 0H${x + 108}V220H${x}Z" fill="${sky}"/><path d="M${x} ${y}q27 -14 54 0t54 0V220H${x}Z" fill="${sea}"/>`;
    add('msh-erasmus-eyes', '320 236', 'めだけでは せつめい できない こと。めを とじても よいは つづく。こころを ひとつに あつめると とまる。ふねが あぶない めに あうと、その ばで ふなよいが とまる', `${bg(236, '#d8bd97')}
      ${clip('msh-eyes', 0, 0, 106, 200, `${deck(0, '#cfe3e4', '#8fb9d6', 96)}${head(53, 102, .56, { ...M, skin: SICK, eye: 'down', mouth: 'wave', blush: '#a9b86a', extra: wry })}${cr(53)}${ink('M12 60q-6 7 0 14t0 14M94 60q6 7 0 14t0 14', WHITE, 3.4)}`)}
      ${clip('msh-eyes-b', 108, 0, 104, 200, `${deck(107, '#f3e2bd', '#9fc3cf', 96)}<circle cx="160" cy="28" r="20" fill="#f2cf6b" opacity=".35"/><circle cx="160" cy="28" r="10" fill="#f2cf6b"/><path d="M150 88L158 44M170 88L162 44" stroke="#c97f3e" stroke-width="2" stroke-dasharray="4 4"/>${head(160, 102, .56, M)}${cr(160)}`)}
      ${clip('msh-eyes-c', 214, 0, 106, 200, `${deck(214, '#5d6b80', '#4f7fa8', 78)}<path d="M206 30Q220 6 246 16Q262 0 286 14Q320 6 326 34Q270 48 206 30Z" fill="#46526a"/><path d="M300 30L288 52H297L290 72L310 46H300L308 30Z" fill="#f2cf6b"/><path d="M214 96Q212 50 244 48Q236 58 246 66Q232 66 236 92Z" fill="#a8cbe0"/>${head(267, 102, .56, { ...M, mouth: 'o', brow: ink('M-27 -14Q-19 -20 -11 -16M27 -14Q19 -20 11 -16', '#3f3834', 3.4) })}${cr(267)}${T(240, 42, '！', 24, '#f2cf6b', 'middle', 700)}`)}
      <path d="M105.500 0h3V200h-3zM211.500 0h3V200h-3zM0 199H320v3H0z" fill="${WHITE}"/>
      ${tag2(53, 176, 'めを とじても', 'つづく', 92)}${tag2(160, 176, 'しゅうちゅう', 'すると とまる', 92)}${tag2(267, 176, 'あぶないと', 'とまる', 84)}
      ${T(160, 223, 'めの せつ だけでは たりない', 14.5, '', 'middle', 700)}`);
  }

  // ---------- ハトの はんきかん ----------
  add('msh-flourens', '320 226', '1824ねん、フルーランが ハトの はんきかんを きる じっけんを して、はんきかんが バランスに たいせつだと わかった', `${room(226, 176, '#e6dcc4', '#a8764c')}<path d="M12 20H92V112H12Z" fill="#b99b76"/><path d="M18 26H86V106H18Z" fill="#cfe6ea"/><path d="M50 26h4V106h-4zM18 62H86v4H18z" fill="#b99b76"/><path d="M0 172H320V186H0Z" fill="#c9985f"/><path d="M0 184H320V226H0Z" fill="#8a5f3c"/>
    <path d="M118 60L206 30V150L118 76Z" fill="${WHITE}" opacity=".6"/>${shadow(92, 178, 50, 5)}${ink('M88 150V174M106 148V174M80 176H90M98 176H108', '#c9634e', 4.4)}
    <path d="M12 154L52 132C52 104 76 90 98 86C98 60 112 46 130 46C150 46 156 64 148 80C156 114 138 152 98 154Q60 160 12 154Z" fill="#a9b7c4"/><path d="M148 80C156 114 138 152 98 154Q60 160 12 154L30 144Q120 156 136 84Z" fill="#8a9aab"/><path d="M12 154L66 104Q104 104 104 130Q80 152 12 154Z" fill="#7d8b9c"/>${ink('M40 144Q70 136 92 118M56 146Q80 140 98 126', '#5f6d80', 3.4)}<path d="M106 78Q126 90 148 78Q154 92 148 102Q124 108 104 94Z" fill="#7fae9a"/><circle cx="134" cy="64" r="5" fill="#e08a4a"/><circle cx="134" cy="64" r="2.700" fill="${INK}"/><path d="M149 62L168 71L149 75Z" fill="#6d6257"/><path d="M147 60Q153 60 153 66L147 67Z" fill="${WHITE}"/>
    ${bone(240, 90, 64)}${lab(236, 92, .86)}
    <circle cx="118" cy="68" r="7" fill="none" stroke="#c9634e" stroke-width="2.600"/>
    ${ink('M193 41L209 57M209 41L193 57', WHITE, 8)}${ink('M193 41L209 57M209 41L193 57', '#c9634e', 4.4)}
    ${tag(276, 14, 'はんきかん', 277, 47, 13)}${tag(160, 206, 'はんきかんは バランスの かかり（1824ねん）', null, null, 12.5)}`);

  // ---------- えきたいが ながれる ----------
  add('msh-fluid', '320 262', 'ブロイアーと マッハの かんがえ。あたまが まわると、わの なかの えきたいが おくれて ながれ、けの ような さいぼうを まげる。それで まわった ことが わかる', `${bg(262, '#dfe6d6')}<path d="M0 0H320V262H0Z" fill="#dfe6d6"/>
    <path d="M52 176Q60 134 160 134T268 176Q262 196 160 196T52 176Z" fill="#6a98bd"/><path d="M52 176Q58 190 160 190T268 176Q262 200 160 200T52 176Z" fill="#4f7b9e"/>
    <path d="M142 32Q160 -8 178 32Z" fill="${SK[1]}"/><ellipse cx="68" cy="122" rx="10" ry="15" fill="${SK[0]}"/><ellipse cx="252" cy="122" rx="10" ry="15" fill="${SK[1]}"/><ellipse cx="160" cy="116" rx="92" ry="96" fill="#5a4334"/><path d="M226 50A92 96 0 0 1 100 189Q210 196 226 50Z" fill="#453226"/>
    <circle cx="160" cy="116" r="66" fill="none" stroke="#5684aa" stroke-width="30"/><circle cx="160" cy="116" r="66" fill="none" stroke="#a8cbe0" stroke-width="24"/><circle cx="160" cy="116" r="58" fill="none" stroke="#c9e0ec" stroke-width="5"/>
    <path d="M132 172Q160 196 188 172Q180 206 160 206T132 172Z" fill="#5684aa"/><path d="M136 176Q160 194 184 176Q178 202 160 202T136 176Z" fill="#c9747f"/>
    ${ink('M148 190Q148 178 158 170M156 192Q156 178 167 169M164 192Q164 180 175 171M172 190Q172 182 181 175', '#8e3b4a', 3)}
    ${ink('M212 156A66 66 0 0 0 220 88M108 76A66 66 0 0 0 100 144M190 58A66 66 0 0 0 132 56', '#3f6f96', 4.6)}<path d="M216 78L227 89L213 93ZM104 154L93 143L107 139ZM122 61L134 49L137 62Z" fill="#3f6f96"/>
    ${ink('M58 60A116 116 0 0 1 104 14', WHITE, 11)}${ink('M58 60A116 116 0 0 1 100 16', '#e09d62', 6.5)}<path d="M114 8L93 9L104 27Z" fill="#e09d62"/>${ink('M262 172A116 116 0 0 1 226 212', WHITE, 11)}${ink('M262 172A116 116 0 0 1 230 209', '#e09d62', 6.500)}<path d="M217 218L238 214L226 198Z" fill="#e09d62"/>
    ${tag2(38, 28, 'あたまが', 'まわる', 66)}${tag2(280, 40, 'えきたいが', 'ながれる', 76, 218, 82)}${tag(160, 116, 'けが まがる', 176, 172, 12.5)}
    ${person(30, 246, 1.35, { hair: '#6d6257', top: '#5c4a40', bottom: '#3a3f42' })}${person(292, 246, 1.35, { hair: '#3f3834', top: '#4f5d65', bottom: '#3a3f42' })}<path d="M0 246H320V262H0Z" fill="#c4b594"/>${tag(160, 240, 'ブロイアーと マッハ', null, null, 14)}`);
})();
