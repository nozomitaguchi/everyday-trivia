// 場面の図：からだ その51（ねむり：メラトニン・ゆめ・こむらがえり）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, cloud, sun, tree, plant, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const SK = ['#f3cfae', '#e6b58e', '#fbe3cb'], HAIR = { b: ['#5a4334', '#7d604c'], k: ['#3f3834', '#6a5f58'], c: ['#7c5238', '#a3745a'] };
  const eyes = (k, dx = 19, y = 2) => [-1, 1].map(s => { const x = s * dx; return k === 'shut' ? `<path d="M${x - 7} ${y + 2}Q${x} ${y - 8} ${x + 7} ${y + 2}" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>` : k === 'down' ? `<path d="M${x - 7} ${y - 1}Q${x} ${y + 7} ${x + 7} ${y - 1}" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>` : k === 'tight' ? `<path d="M${x - s * -6} ${y - 6}L${x - s * 5} ${y}L${x - s * -6} ${y + 6}" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : `<ellipse cx="${x}" cy="${y}" rx="5" ry="6.200" fill="${INK}"/><circle cx="${x - 1.500}" cy="${y - 2.500}" r="1.900" fill="${WHITE}"/>`; }).join('');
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
    const { hair = 'b', style = 'short', eye = 'open', mouth = 'smile', top = '#6a98bd', topD = '#4f7b9e', rot = 0, body = true, flip = false, extra = '' } = o, [h, hl] = HAIR[hair];
    const m = { smile: `<path d="M24 24Q31 31 38 25" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`, open: `<path d="M41 18C30 16 21 20 20 28C20 38 30 43 35 40C40 35 42 26 41 18Z" fill="#8e3b30"/><path d="M23 35C26 30 33 30 37 35C33 42 27 42 23 35Z" fill="#e58f86"/>`, o: `<ellipse cx="37" cy="27" rx="4.500" ry="6" fill="#8e3b30"/>`, none: '' }[mouth] ?? mouth;
    const e = { open: `<ellipse cx="24" cy="2" rx="4.500" ry="6.200" fill="${INK}"/><circle cx="24.500" cy="-.8" r="1.800" fill="${WHITE}"/>`, shut: `<path d="M17 4Q24 -5 30 4" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>`, down: `<path d="M17 1Q24 8 30 1" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>`, tight: `<path d="M18 -4L28 2L18 7" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` }[eye];
    return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${body ? `<path d="M-52 112C-54 74 -30 58 -4 58S44 76 46 112Z" fill="${top}"/><path d="M-52 112C-54 86 -44 70 -28 63C-36 80 -36 96 -32 112Z" fill="${topD}"/><path d="M-20 36H16V58Q0 72 -20 60Z" fill="${SK[1]}"/>` : ''}<g transform="rotate(${rot} 0 40)">${style === 'long' ? `<path d="M-6 -62C-46 -62 -66 -34 -62 4C-62 30 -66 44 -72 58C-50 66 -28 58 -18 40L4 -20Z" fill="${h}"/>` : style === 'tail' ? `<path d="M-44 -30C-74 -48 -96 -22 -84 26C-80 38 -72 40 -68 30C-66 8 -56 -4 -40 -10Z" fill="${h}"/><circle cx="-48" cy="-22" r="7" fill="#c9634e"/>` : ''}<path d="M0 -52C30 -52 46 -34 46 -10C46 -4 48 0 52 6C56 12 53 17 47 17C45 18 45 20 45 24C44 40 28 51 4 51C-28 51 -50 30 -50 0C-50 -32 -28 -52 0 -52Z" fill="${SK[0]}"/><path d="M45 24C44 40 28 51 4 51C-16 51 -32 43 -41 30C0 44 30 38 45 24Z" fill="${SK[1]}" opacity=".65"/><circle cx="17" cy="19" r="8.500" fill="#eda9a0" opacity=".75"/>${e}${m}<path d="M46 -14C36 -20 28 -28 24 -36C16 -24 6 -18 -6 -17C-6 -6 -10 0 -12 6C-24 6 -22 26 -10 24C-12 36 -20 43 -30 42C-48 34 -56 16 -56 -4C-56 -40 -30 -60 4 -60C30 -60 48 -40 46 -14Z" fill="${h}"/><path d="M-40 -24C-34 -40 -20 -50 0 -51" stroke="${hl}" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="-12" cy="14" rx="9" ry="11.500" fill="${SK[0]}"/><path d="M-15 8Q-7 9 -11 19" stroke="${SK[1]}" stroke-width="3" fill="none" stroke-linecap="round"/>${extra}</g></g>`;
  };
  const limb = (d, c, w) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const moonP = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M6 -20A20 20 0 1 0 18 12A17 17 0 0 1 6 -20Z" fill="#f3e2a0"/>`;
  const star = (x, y, r) => `<path d="M${x} ${y - r}L${f1(x + r * .28)} ${f1(y - r * .28)}L${x + r} ${y}L${f1(x + r * .28)} ${f1(y + r * .28)}L${x} ${y + r}L${f1(x - r * .28)} ${f1(y + r * .28)}L${x - r} ${y}L${f1(x - r * .28)} ${f1(y - r * .28)}Z" fill="#f3e7b8"/>`;
  // ---------- 部品 ----------
  const cap = (y, h, s, c = '#dcc7a0', f = '') => `<rect y="${y}" width="320" height="${h - y}" fill="${c}"/>${T(160, y + (h - y) / 2 + 5, s, 14, f, 'middle', 700)}`;
  const NIGHT = '#3d466c', LT = '#fffdf8';
  HAIR.d = ['#4a3a30', '#6b5546'];
  // メラトニンの つぶ
  const mel = (x, y, r = 6, on = true) => on ? `<circle cx="${x}" cy="${y}" r="${r}" fill="#a698db"/><circle cx="${f1(x - r * .3)}" cy="${f1(y - r * .35)}" r="${f1(r * .36)}" fill="#e6dff8"/>` : `<circle cx="${x}" cy="${y}" r="${r - .8}" fill="none" stroke="#a698db" stroke-width="1.600" stroke-dasharray="2.500 2.500"/>`;
  // しょうかたい（まつの みの かたち。先が下）
  const pineal = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-8 -6C-8 -12 8 -12 8 -6C9 2 5 10 0 13C-5 10 -9 2 -8 -6Z" fill="#8f7fcb"/><path d="M3 -10C8 -10 8 -8 8 -6C9 2 5 10 0 13C4 6 6 -2 3 -10Z" fill="#6f5fae"/><ellipse cx="-3" cy="-5" rx="2" ry="3" fill="#c9bff0"/></g>`;
  // のうの 断面（みぎむき）
  const brain = (x, y, s, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">${o.rim ? `<path d="M-50 8C-58 -20 -40 -44 -8 -45C24 -48 51 -32 52 -6C53 9 40 15 24 13L8 16L2 44H-12L-12 34C-26 40 -50 34 -48 20Z" fill="${o.rim}" stroke="${o.rim}" stroke-width="7" stroke-linejoin="round"/>` : ''}<path d="M-6 4H12L9 18C5 26 4 34 3 44H-11C-10 32 -12 20 -10 12Z" fill="#e8b9a4"/><path d="M-12 18C-14 34 -34 38 -45 28C-52 18 -40 10 -28 10C-18 10 -12 12 -12 18Z" fill="#c98a86"/><path d="M-14 19L-44 20M-16 25L-41 28M-18 14L-38 13" stroke="#efc3ba" stroke-width="1.800" stroke-linecap="round"/><path d="M-50 8C-58 -20 -40 -44 -8 -45C24 -48 51 -32 52 -6C53 9 40 15 24 13C22 2 12 -3 0 -3S-16 4 -18 10C-32 14 -46 16 -50 8Z" fill="#e5a39f"/><path d="M-50 8C-54 -4 -52 -16 -46 -26C-44 -10 -38 4 -18 7L-18 10C-32 14 -46 16 -50 8Z" fill="#d38b89"/><path d="M-38 -8Q-32 -20 -22 -16M-30 -30Q-20 -34 -14 -26M-4 -40Q0 -28 12 -30M22 -38Q20 -26 32 -24M44 -18Q34 -16 36 -4M-44 2Q-36 4 -32 -2" stroke="#c97f80" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M-20 4C-22 -18 24 -22 26 -2" stroke="#f8dfd3" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="3" cy="2" rx="12" ry="8" fill="#dca08e"/>${o.pineal === false ? '' : pineal(-13, 7, .48, 30)}</g>`;
  // ベッドで ねる こ（はば 294、上のはしの高さは 40 くらい）
  const bed = (x, y, s, o = {}) => `<g transform="translate(${x} ${y}) scale(${s}) translate(-14 -138)"><path d="M14 138H26V238H14Z" fill="#8a5b38"/><path d="M296 170H308V238H296Z" fill="#8a5b38"/><path d="M20 208H304V226H20Z" fill="#a8764c"/><path d="M26 190H298V210H26Z" fill="#e9e2d2"/><path d="M34 168C50 160 88 160 104 168C112 176 110 190 104 196H34C26 188 26 176 34 168Z" fill="${WHITE}"/>
    ${head(72, 170, .58, { body: false, eye: 'down', mouth: 'smile', rot: -8, ...o })}<path d="M100 198C96 172 124 160 166 160C228 158 290 166 298 190V210H100Z" fill="#8f83bf"/><path d="M100 198C96 172 124 160 142 161C122 168 116 184 118 210H100Z" fill="#c0b4dc"/><path d="M156 176Q208 168 268 178M172 194Q218 188 284 196" stroke="#7467a6" stroke-width="3.500" fill="none" stroke-linecap="round"/></g>`;
  // ゆめの ふきだし
  const dream = (x, y, w, h, c = '#bfe0ee') => { const p = (k) => { const a = w / 2 - k, b = h / 2 - k, n = v => f1(v); return `M${n(x - a * .78)} ${n(y + b * .62)}C${n(x - a * 1.12)} ${n(y + b * .5)} ${n(x - a * 1.1)} ${n(y - b * .3)} ${n(x - a * .76)} ${n(y - b * .36)}C${n(x - a * .7)} ${n(y - b * 1.05)} ${n(x - a * .16)} ${n(y - b * 1.2)} ${n(x - a * .06)} ${n(y - b * .74)}C${n(x + a * .16)} ${n(y - b * 1.2)} ${n(x + a * .68)} ${n(y - b * 1.05)} ${n(x + a * .72)} ${n(y - b * .42)}C${n(x + a * 1.1)} ${n(y - b * .4)} ${n(x + a * 1.12)} ${n(y + b * .5)} ${n(x + a * .78)} ${n(y + b * .6)}C${n(x + a * .6)} ${n(y + b * 1.12)} ${n(x + a * .12)} ${n(y + b * 1.12)} ${x} ${n(y + b * .76)}C${n(x - a * .16)} ${n(y + b * 1.12)} ${n(x - a * .62)} ${n(y + b * 1.1)} ${n(x - a * .78)} ${n(y + b * .62)}Z`; }; return `<path d="${p(0)}" fill="${WHITE}"/><path d="${p(6)}" fill="${c}"/>`; };
  const puff = (...a) => a.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/>`).join('');
  const win = (x, y, w, h, sky, inside = '', fr = '#a88a72') => `<rect x="${x - 6}" y="${y - 6}" width="${w + 12}" height="${h + 12}" fill="${fr}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${sky}"/>${inside}<rect x="${x + w / 2 - 2}" y="${y}" width="4" height="${h}" fill="${fr}"/><rect x="${x - 10}" y="${y + h + 5}" width="${w + 20}" height="6" fill="#bfa088"/>`;
  const clock = (x, y, r, hh, mm, rim = '#8a6449') => { const p = (deg, l) => `L${f1(x + Math.sin(deg * Math.PI / 180) * l)} ${f1(y - Math.cos(deg * Math.PI / 180) * l)}`; return `<circle cx="${x}" cy="${y}" r="${r}" fill="${rim}"/><circle cx="${x}" cy="${y}" r="${f1(r * .84)}" fill="${WHITE}"/>${[0, 90, 180, 270].map(d => { const a = d * Math.PI / 180; return `<circle cx="${f1(x + Math.sin(a) * r * .68)}" cy="${f1(y - Math.cos(a) * r * .68)}" r="${f1(r * .06)}" fill="${INK}"/>`; }).join('')}<path d="M${x} ${y}${p(hh * 30 + mm / 2, r * .42)}M${x} ${y}${p(mm * 6, r * .62)}" stroke="${INK}" stroke-width="${f1(r * .12)}" stroke-linecap="round"/>`; };
  const dogFace = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="15" ry="13" fill="#d6a76c"/><path d="M-12 -9C-22 -10 -22 8 -17 11C-11 10 -10 -2 -8 -9ZM12 -9C22 -10 22 8 17 11C11 10 10 -2 8 -9Z" fill="#8a5b38"/><ellipse cy="5" rx="8" ry="6" fill="#fbeedb"/><circle cx="-6" cy="-3" r="1.800" fill="${INK}"/><circle cx="6" cy="-3" r="1.800" fill="${INK}"/><ellipse cy="2" rx="3" ry="2.200" fill="${INK}"/><path d="M-4 7Q-2 9 0 6Q2 9 4 7" stroke="${INK}" stroke-width="1.200" fill="none" stroke-linecap="round"/></g>`;
  const car = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 -4L-7 -13H7L13 -4Z" fill="#a34a38"/><path d="M-8 -5L-5 -11H-1V-5ZM1 -5V-11H6L10 -5Z" fill="#dcebee"/><path d="M-19 5V-2Q-18 -5 -14 -5H14Q19 -4 19 0V5Z" fill="#c9634e"/><circle cx="-10" cy="5" r="4.500" fill="${INK}"/><circle cx="10" cy="5" r="4.500" fill="${INK}"/><circle cx="-10" cy="5" r="1.800" fill="#d5dadb"/><circle cx="10" cy="5" r="1.800" fill="#d5dadb"/></g>`;
  const house = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-13 -4H13V11H-13Z" fill="#f3e6d6"/><path d="M4 -4H13V11H4Z" fill="#dcc8ae"/><path d="M-18 -3L0 -16L18 -3Z" fill="#5f82a3"/><path d="M-9 1H-1V8H-9Z" fill="#8cc3dd"/><path d="M5 1H10V11H5Z" fill="#8a5b38"/></g>`;
  const school = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 -8H30V16H-30Z" fill="#f3e6d6"/><path d="M-9 -22H9V16H-9Z" fill="#e6d2b5"/><path d="M-12 -21L0 -30L12 -21Z" fill="#c9634e"/><path d="M-32 -11H-9V-7H-32ZM9 -11H32V-7H9Z" fill="#b0835a"/><circle cy="-13" r="5" fill="${WHITE}"/><path d="M0 -16V-13H2.500" stroke="${INK}" stroke-width="1.200" fill="none"/><path d="M-27 -3H-21V3H-27ZM-18 -3H-12V3H-18ZM12 -3H18V3H12ZM21 -3H27V3H21ZM-27 7H-21V13H-27ZM-18 7H-12V13H-18ZM12 7H18V13H12ZM21 7H27V13H21Z" fill="#8cc3dd"/><path d="M-5 4H5V16H-5Z" fill="#8a5b38"/></g>`;

  // ---------- あさ ----------
  add('slb-morning', '320 236', 'あさは ひの ひかりを あびて あさごはん。やすみの ひも いつもの じかんに おきる', `${room(236, 168, '#f6e6c4', '#d3ac7c')}
    ${win(26, 26, 92, 86, '#bfe0ee', `${sun(54, 54, 14)}${cloud(98, 44, .4)}<path d="M26 98Q60 84 118 96V112H26Z" fill="#8fc2a6"/>`, WHITE)}
    <path d="M26 112L118 26L250 168V206H96Z" fill="#fff3c0" opacity=".55"/>
    ${clock(270, 40, 20, 7, 0)}
    ${head(172, 100, .68, { eye: 'open', mouth: 'open', top: '#6a98bd' })}
    <path d="M70 172H296L310 206H56Z" fill="#c99a68"/><path d="M56 206H310V213H56Z" fill="#a8764c"/>
    <ellipse cx="172" cy="195" rx="28" ry="7" fill="#e3eef1"/><path d="M155 192C152 182 162 178 168 181C178 176 192 182 190 191C182 197 162 198 155 192Z" fill="${WHITE}"/><circle cx="173" cy="187" r="6" fill="#e5b844"/><circle cx="171" cy="185" r="2" fill="#f8df92"/>
    <path d="M92 182H128C128 194 122 201 118 201H102C98 201 92 194 92 182Z" fill="#6a98bd"/><path d="M93 182C95 172 125 172 127 182Z" fill="${WHITE}"/><path d="M216 182H252C252 194 246 201 242 201H226C222 201 216 194 216 182Z" fill="#a34a38"/><ellipse cx="234" cy="182" rx="18" ry="4.500" fill="#c99a68"/><path d="M228 181h5v3h-5zM238 180h4v3h-4z" fill="#fbf3dc"/>
    <path d="M108 168q-5 -5 0 -10t0 -10M232 172q-5 -5 0 -10t0 -10" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${T(270, 80, 'やすみの ひも', 11.5)}${T(270, 95, 'いつもの じかん', 11.5)}
    ${T(160, 230, 'あさの ひかりと あさごはん', 14, '', 'middle', 700)}`);

  // ---------- 1しゅうかんの きろく ----------
  {
    const X = h => f1(68 + (h - 20) * 16.5), rows = [['げつ', 21, 6.5], ['か', 21, 6.5], ['すい', 21.5, 6.5], ['もく', 21, 6.5], ['きん', 21, 6.5], ['ど', 21.5, 7], ['にち', 21, 7]];
    add('slb-look', '320 246', 'みてみよう。1しゅうかん、ねた じかんと おきた じかんを かいて、なんじかん ねたか かぞえる', `${bg(246, '#c99a68')}<path d="M0 60H320M0 128H320M0 196H320" stroke="#b98a5c" stroke-width="2"/>
    <path d="M20 14L306 20L304 216L18 214Z" fill="#8a5b38" opacity=".25"/><path d="M16 10H302V210H16Z" fill="#fbf6e6"/><path d="M16 10H302V44H16Z" fill="#8f83bf"/>
    ${moonP(38, 27, .5)}${T(52, 32, 'ねた じかん', 12, '#fff', 'start')}${sun(196, 27, 7)}${T(212, 32, 'おきた じかん', 12, '#fff', 'start')}
    ${rows.map(([d, a, b], i) => { const y = 51 + i * 22.5, x0 = X(a), x1 = X(b + 24), last = i === 6; return `<path d="M16 ${y + 20}H302" stroke="#e3d8bd" stroke-width="1.200"/><rect x="${x0}" y="${y + 1}" width="${f1((last ? 206 : x1) - x0)}" height="15" rx="${last ? 5 : 7.5}" fill="${i > 4 ? '#e09d62' : '#a698db'}"/>${T(38, y + 13, d, 12.5)}`; }).join('')}
    <g transform="translate(206 194) rotate(-32)"><path d="M0 0L14 -6V6Z" fill="#f1d3a4"/><path d="M0 0L5 -2.200V2.200Z" fill="${INK}"/><path d="M14 -6H84V-1.500H14Z" fill="#8fc2a6"/><path d="M14 -2H84V6H14Z" fill="#5f9f7f"/><path d="M84 -6H92V6H84Z" fill="#d5dadb"/><path d="M92 -6H98Q101 0 98 6H92Z" fill="#e58f86"/></g>
    ${T(160, 234, 'まいにち なんじかん？', 14.5, '', 'middle', 700)}`);
  }

  // ---------- しょうかたい ----------
  add('sn-pineal', '320 236', 'のうの おくの しょうかたいで、メラトニンが つくられる', `${bg(236, '#5c6389')}${moonP(284, 34, .8)}${star(244, 26, 5)}${star(20, 30, 4)}${star(26, 120, 5)}
    ${side(140, 118, 1.6, { eye: 'down', mouth: 'smile', top: '#a9c9df', topD: '#86aac6', extra: brain(-5, -16, .8, { rim: '#fbe3cb' }) + `<ellipse cx="-14" cy="25" rx="9" ry="11" fill="${SK[0]}"/><path d="M-17 19Q-9 20 -13 30" stroke="${SK[1]}" stroke-width="3" fill="none" stroke-linecap="round"/>` })}
    <circle cx="115" cy="101" r="15" fill="#f3e7b8" opacity=".55"/>${pineal(115.500, 100, .9, 30)}
    ${mel(94, 118, 5)}${mel(80, 130, 5)}${mel(98, 134, 4.500)}${mel(68, 146, 5)}${mel(84, 150, 4.500)}${mel(56, 160, 5)}
    ${tag(272, 84, 'しょうかたい', 121, 98)}${tag(46, 186, 'メラトニン', 56, 160)}
    ${cap(208, 236, 'メラトニンが つくられる', '#454d74', LT)}`);

  // ---------- しょうかたいの おおきさ ----------
  {
    const cone = (x, y, s) => { let g = ''; for (let r = 0; r < 7; r++) { const w = [16, 27, 34, 36, 33, 25, 14][r], n = [2, 3, 4, 4, 4, 3, 2][r], yy = -40 + r * 13; for (let i = 0; i < n; i++) { const xx = f1(-w + (2 * w) * (i + .5) / n), q = f1(w / n + 3); g += `<path d="M${f1(xx - q)} ${yy - 3}Q${xx} ${yy - 11} ${f1(xx + q)} ${yy - 3}Q${f1(xx + q * .8)} ${yy + 9} ${xx} ${yy + 12}Q${f1(xx - q * .8)} ${yy + 9} ${f1(xx - q)} ${yy - 3}Z" fill="${xx > w * .35 ? '#8a5b38' : '#a8764c'}"/><path d="M${f1(xx - q * .55)} ${yy + 5}Q${xx} ${yy + 10} ${f1(xx + q * .55)} ${yy + 5}" stroke="#d1a273" stroke-width="2.400" fill="none" stroke-linecap="round"/>`; } } return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 -40Q0 -56 22 -40L34 0L18 44L0 54L-18 44L-34 0Z" fill="#6d4a30"/>${g}</g>`; };
    const X0 = 34, u = 14;
    add('sn-size', '320 236', 'しょうかたいは ながさ やく8ミリ、おもさ やく0.2グラム。まつの みの かたち', `${bg(236, '#e6d3b0')}<path d="M0 0H320V26H0ZM0 98H320V100H0ZM0 168H320V170H0Z" fill="#d8c096"/>
    <g transform="translate(${X0} 86)">${shadow(60, 34, 54, 6, .16)}<g transform="translate(51 0) rotate(-90)"><path d="M-35 -30C-35 -58 35 -58 35 -30C38 4 22 44 0 61C-22 44 -38 4 -35 -30Z" fill="#8f7fcb"/><path d="M-35 -30C-37 -8 -31 16 -21 34C-14 47 -7 56 0 61C22 44 38 4 35 -30C35 -34 34 -38 32 -41C22 6 -10 14 -35 -30Z" fill="#6f5fae" opacity=".7"/><path d="M10 -40Q18 -34 18 -22" stroke="#d9d2f4" stroke-width="7" fill="none" stroke-linecap="round"/></g></g>
    <path d="M22 134H186V162H22Z" fill="#8a5b38" opacity=".2"/><path d="M20 130H184V158H20Z" fill="#f2cf6b"/><path d="M20 152H184V158H20Z" fill="#d9b04a"/>${Array.from({ length: 11 }, (_, i) => `<path d="M${X0 + i * u - 2} 130v${i % 5 ? 7 : 11}" stroke="${INK}" stroke-width="1.400"/>`).join('')}${T(X0 - 2, 153, '0', 11.5)}${T(X0 + 5 * u - 2, 153, '5', 11.5)}${T(X0 + 10 * u - 2, 153, '10', 11.5)}
    ${shadow(250, 146, 44, 7, .16)}<path d="M246 40L240 18" stroke="#8a6449" stroke-width="7" stroke-linecap="round"/><path d="M243 24L206 8M243 24L200 26M243 22L214 42M243 24L286 6M243 24L292 24M243 22L278 42" stroke="#5f9f7f" stroke-width="3" stroke-linecap="round"/>${cone(248, 92, 1)}
    ${T(98, 24, 'ちいさな しょうかたい', 13, '', 'middle', 700)}
    ${tag(98, 180, 'ながさ やく8ミリ')}${tag(98, 204, 'おもさ やく0.2グラム')}${tag(248, 180, 'まつの みの かたち')}`);
  }

  // ---------- デカルト ----------
  add('sn-descartes', '320 240', '17せいきの てつがくしゃ デカルトは、しょうかたいを こころの ある ばしょと かんがえた', `${room(240, 170, '#a99278', '#7d5a3e')}<path d="M0 0H12V166H0ZM306 0H320V166H306Z" fill="#8a7259"/>
    <path d="M20 160C18 120 40 102 92 102S168 120 166 160V206H20Z" fill="#3f3b45"/><path d="M130 108C156 114 168 132 166 160V206H138C150 170 150 134 130 108Z" fill="#2f2c35"/>
    <path d="M42 62C34 90 30 112 40 128C54 134 66 126 70 112H116C120 126 132 134 146 128C156 112 152 90 144 62Z" fill="#4a3a30"/>
    <path d="M50 112C66 104 120 104 136 112L128 134L98 124H88L58 134Z" fill="${WHITE}"/><path d="M93 112L136 112L128 134L98 124Z" fill="#dfe3e4"/>
    ${head(93, 68, .74, { hair: 'd', body: false, style: 'none', mouth: `<path d="M-20 24Q-10 15 0 21Q10 15 20 24Q10 25 0 24Q-10 25 -20 24Z" fill="#4a3a30"/><path d="M-6 32Q0 35 6 32" stroke="#a5604f" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-4 39H4L0 48Z" fill="#4a3a30"/>`, extra: `<path d="M0 -58C-6 -40 -30 -28 -46 -18C-50 0 -50 20 -56 44C-72 20 -70 -30 -52 -52C-32 -76 32 -76 52 -52C70 -30 72 20 56 44C50 20 50 0 46 -18C30 -28 6 -40 0 -58Z" fill="#4a3a30"/><path d="M-50 -34C-60 -16 -60 8 -58 24M50 -34C60 -16 60 8 58 24M-34 -48C-44 -40 -50 -30 -52 -18" stroke="#6b5546" stroke-width="4" fill="none" stroke-linecap="round"/>` })}
    ${puff([158, 92, 4], [170, 82, 5.5])}${dream(238, 84, 136, 122, '#f7e8c8')}${brain(238, 94, .82)}<circle cx="227.500" cy="100" r="11" fill="#fff3c0" opacity=".85"/>${pineal(227.500, 99, .7, 30)}
    <path d="M250 84C244 76 234 80 238 88C240 94 250 100 250 100C250 100 260 94 262 88C266 80 256 76 250 84Z" fill="#c9634e" transform="translate(44 21) scale(.72)"/>
    <path d="M0 186H320V214H0Z" fill="#a8764c"/><path d="M0 182H320V188H0Z" fill="#c99a68"/>
    <path d="M86 190L92 172Q112 168 128 176Q146 168 166 172L172 190Q148 186 129 192Q108 186 86 190Z" fill="#f7edd2"/><path d="M129 192Q148 186 172 190L166 172Q146 168 128 176Z" fill="#e6d6b2"/><path d="M100 177Q110 175 120 179M98 183Q110 181 121 185M138 179Q148 175 160 177M138 185Q148 181 162 183" stroke="#a8764c" stroke-width="1.300" fill="none"/>
    <path d="M36 164H48V186H36Z" fill="${WHITE}"/><path d="M28 184H56V190H28Z" fill="#d9b04a"/><circle cx="42" cy="152" r="16" fill="#f3cf5e" opacity=".3"/><path d="M42 142C48 150 47 160 42 163C37 160 36 150 42 142Z" fill="#f3cf5e"/>
    ${tag(238, 32, 'こころの ばしょ？')}
    ${cap(210, 240, '17せいき デカルトの かんがえ', '#d9bd90')}`);

  // ---------- ひると よる ----------
  add('sn-day-night', '320 236', 'メラトニンは ひるに すくなく、よるに おおく なる', `${bg(236, '#bfe0ee')}<path d="M0 146Q80 124 160 140V210H0Z" fill="#a9cf9a"/><path d="M0 172Q80 160 160 172V210H0Z" fill="#8fbf84"/>${sun(34, 34, 14)}${cloud(120, 30, .7)}${tree(28, 162, 1.200)}${tree(142, 158, .9)}
    <path d="M160 0H320V210H160Z" fill="${NIGHT}"/><path d="M160 164H320V210H160Z" fill="#5a4f5e"/>${moonP(299, 26, .65)}${star(182, 26, 5)}${star(256, 22, 4)}${star(306, 66, 4)}
    <circle cx="112" cy="152" r="10" fill="#c9634e"/><path d="M103 148Q112 154 121 148" stroke="${WHITE}" stroke-width="3" fill="none"/>
    ${shadow(80, 186, 24, 4)}${person(80, 186, 1.750, { arm: `<path d="M-6 -21.500L-13 -28M6 -21.500L13 -28" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round"/><circle cx="-14" cy="-29" r="1.900" fill="#f3cfae"/><circle cx="14" cy="-29" r="1.900" fill="#f3cfae"/>`, top: '#6a98bd' })}
    ${bed(172, 138, .46)}
    ${mel(68, 84, 7)}${mel(92, 84, 7)}${[0, 1, 2, 3].map(i => mel(208 + i * 21, 70, 7) + mel(208 + i * 21, 92, 7)).join('')}
    ${tag(80, 58, 'ひる：すこし')}${tag(236, 46, 'よる：たくさん')}${tag(160, 122, 'メラトニン', 214, 95)}
    <path d="M160 122L98 88" stroke="${INK}" stroke-width="1.300"/><circle cx="96" cy="87" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>${tag(160, 122, 'メラトニン')}
    ${cap(206, 236, 'よるに ふえる', '#8f83bf', LT)}`);

  // ---------- からだの なかの とけい ----------
  {
    const cx = 112, cy = 100, P = (h, r) => { const a = (h - 12) * 15 * Math.PI / 180; return [f1(cx + Math.sin(a) * r), f1(cy - Math.cos(a) * r)]; };
    const ring = (a, b, c) => { const [x0, y0] = P(a, 82), [x1, y1] = P(b, 82); return `<path d="M${x0} ${y0}A82 82 0 0 1 ${x1} ${y1}" stroke="${c}" stroke-width="24" fill="none"/>`; };
    add('sn-clock24', '320 236', 'たいないどけいは やく24じかんの リズムで、ねむりや たいおん、けつあつを ととのえる', `${bg(236, '#d3e2d6')}
    <circle cx="${cx}" cy="${cy}" r="94" fill="#fbf6e6"/>${ring(6, 18, '#f2cf6b')}${ring(18, 30, '#4b5585')}
    ${Array.from({ length: 24 }, (_, i) => { const [a, b] = P(i, 69), [c, d] = P(i, i % 6 ? 64 : 59); return `<path d="M${a} ${b}L${c} ${d}" stroke="#a8a08c" stroke-width="${i % 6 ? 1.2 : 2.4}"/>`; }).join('')}
    <circle cx="112" cy="18" r="9" fill="#e59a3e"/><circle cx="112" cy="18" r="6" fill="#fff0a8"/><path transform="translate(110 183) scale(.42)" d="M6 -20A20 20 0 1 0 18 12A17 17 0 0 1 6 -20Z" fill="#f3e2a0"/>${star(70, 171, 3.5)}${star(150, 173, 3.5)}
    ${head(112, 92, .62, { eye: 'open', mouth: 'smile', top: '#5f9f7f', topD: '#4c8468' })}
    <circle cx="112" cy="152" r="14" fill="#c97f3e"/><circle cx="112" cy="152" r="11" fill="${WHITE}"/><path d="M112 152V144.500M112 152L117 155" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    <path d="M204 40Q220 40 228 40M204 100H228M200 150Q214 164 228 164" stroke="#c97f3e" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round" fill="none"/>
    <rect x="224" y="12" width="88" height="56" rx="12" fill="#6d76a3"/><rect x="224" y="76" width="88" height="56" rx="12" fill="#f3d3b4"/><rect x="224" y="140" width="88" height="56" rx="12" fill="#efc4bb"/>
    ${bed(231, 19, .25)}<g transform="translate(40.200 17) scale(.85)"><path d="M264 86V108A8 8 0 1 0 274 108V86A5 5 0 0 0 264 86Z" fill="${WHITE}" transform="translate(-1 -6)"/><path d="M266.500 90H269.500V106A5 5 0 1 1 266.500 106Z" fill="#c9634e" transform="translate(0 -3)"/><path d="M280 84h7M280 90h5M280 96h7" stroke="#b0835a" stroke-width="2" stroke-linecap="round"/></g>
    <path d="M250 150C243 141 231 146 236 156C239 163 250 169 250 169C250 169 261 163 264 156C269 146 257 141 250 150Z" fill="#c9634e"/><path d="M272 158h6l4 -10l5 18l4 -8h10" stroke="#a34a38" stroke-width="2.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${T(268, 62, 'ねむり', 13, LT, 'middle', 700)}${T(268, 127, 'たいおん', 13, '', 'middle', 700)}${T(268, 189, 'けつあつ', 13, '', 'middle', 700)}
    ${cap(206, 236, 'からだの なかの とけい：やく24じかん', '#a9c9b2')}`);
  }
  // ---------- あかるい ひかり ----------
  add('sn-light', '320 240', 'つよい ひかりを あびると、メラトニンが ぐっと へる。よるでも あかるい しょうめいで へる ことが ある', `${room(240, 184, '#8d8db0', '#7d6a6c')}
    ${win(18, 26, 62, 66, '#2d3657', `${moonP(38, 50, .7)}${star(66, 42, 4)}${star(64, 74, 4)}`)}
    <path d="M118 44H204L262 210H58Z" fill="#fff0b0" opacity=".45"/><path d="M130 44H192L228 210H94Z" fill="#fff6cf" opacity=".5"/>
    <path d="M161 0V22" stroke="#4a4f52" stroke-width="3"/><path d="M112 44C116 26 136 18 161 18S206 26 210 44Z" fill="#e09d62"/><path d="M180 20C198 25 208 34 210 44H186C188 34 186 26 180 20Z" fill="#c47f45"/><ellipse cx="161" cy="45" rx="49" ry="7" fill="#fff8d8"/>
    ${head(161, 130, .74, { top: '#a9c9df', topD: '#86aac6', mouth: 'flat' })}
    ${T(262, 72, 'メラトニン', 13, LT, 'middle', 700)}${mel(240, 92, 8)}${mel(262, 92, 8)}${mel(284, 92, 8, false)}${[240, 262, 284].map(x => mel(x, 114, 8, false)).join('')}
    ${arrow(262, 162, 180, 28, '#e09d62', 9)}${tag(262, 180, 'へる', null, null, 14)}
    ${tag(54, 132, 'つよい ひかり', 112, 112, 11.5)}
    ${cap(210, 240, 'あかるい ひかりで へる', '#5a5680', LT)}`);

  // ---------- あおい ひかり ----------
  add('sn-blue', '320 236', 'めの おくには、あおい ひかりに はんのう しやすい さいぼうが ある。しろい LEDの あおい ひかり', `${bg(236, '#4a5380')}${star(300, 22, 4)}${star(120, 24, 4)}
    <path d="M58 100L168 66V142L62 118Z" fill="#8cc3ee" opacity=".35"/>
    <path d="M52 0V46" stroke="#2d3657" stroke-width="4"/><circle cx="52" cy="104" r="44" fill="#dcecfb" opacity=".22"/><path d="M38 44H66V72H38Z" fill="#d5dadb"/><path d="M57 44H66V72H57Z" fill="#a9b3b8"/><path d="M38 51H66M38 59H66" stroke="#8f9ba2" stroke-width="2"/><path d="M34 72H70L76 94H28Z" fill="#eef1f2"/><path d="M58 72H70L76 94H62Z" fill="#cdd6db"/><path d="M28 94H76C80 116 68 130 52 130S24 116 28 94Z" fill="${WHITE}"/><path d="M36 100C35 112 40 120 48 123" stroke="#cfe6f8" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${[[86, 0], [104, 0], [122, 0]].map(([y], i) => `<path d="M88 ${y}q8 -8 16 0t16 0t16 0" stroke="#7fc0f5" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M137 ${y - 6}l9 6l-9 6z" fill="#7fc0f5"/>`).join('')}
    <circle cx="224" cy="104" r="66" fill="#f4e6df"/><path d="M224 38A66 66 0 0 1 224 170C264 160 276 140 276 104S264 48 224 38Z" fill="#e6cfc6"/>
    <path d="M176 60C156 80 156 128 176 148C184 130 184 78 176 60Z" fill="#cfe6ee"/>
    <circle cx="224" cy="104" r="56" fill="#fbeee6"/><path d="M196 58A54 54 0 1 1 196 150" stroke="#e9a79a" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M176 60C186 72 188 80 187 88L180 86C182 76 180 68 176 60ZM176 148C186 136 188 128 187 120L180 122C182 132 180 140 176 148Z" fill="#8a6449"/><ellipse cx="190" cy="104" rx="9" ry="19" fill="#d5e8ef"/><path d="M190 85A9 19 0 0 1 190 123C194 112 194 96 190 85Z" fill="#a9cbd8"/>
    <path d="M286 122C300 126 308 134 320 138V156C304 154 292 146 280 140Z" fill="#efc9a0"/>
    <path d="M196 98L270 88V122L196 110Z" fill="#8cc3ee" opacity=".4"/>
    ${[-34, -20, -7, 7, 20, 34].map(d => { const a = d * Math.PI / 180, x = 224 + Math.cos(a) * 49, y = 104 + Math.sin(a) * 49; return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${d})"><path d="M-1 0L-13 -5M-1 0L-14 0M-1 0L-13 5" stroke="#4f8fcb" stroke-width="2" stroke-linecap="round"/><circle r="5.500" fill="#4f8fcb"/><circle cx="-1" cy="-1.500" r="2" fill="#cfe6fa"/></g>`; }).join('')}
    ${tag(56, 154, 'しろい LED')}${tag(112, 58, 'あおい ひかり', 112, 82)}${tag(236, 188, 'めの おくの さいぼう', 265, 132)}
    ${cap(206, 236, 'あおい ひかりに はんのう しやすい', '#a9cbe6')}`);

  // ---------- わたりどり ----------
  {
    const goose = (x, y, s, up) => `<g transform="translate(${x} ${y}) scale(${s})">${up ? '<path d="M6 -2C0 -14 -10 -26 -20 -30C-20 -18 -16 -6 -8 2Z" fill="#6d5a4a"/>' : '<path d="M6 0C2 14 -6 22 -18 26C-18 14 -14 4 -8 0Z" fill="#6d5a4a"/>'}<path d="M-32 2L-20 -4C-6 -8 8 -7 16 -4C24 -5 32 -8 38 -9C44 -10 46 -5 42 -3C34 0 26 2 18 4C6 9 -10 9 -20 5Z" fill="#8a7360"/><path d="M-32 2L-20 5C-10 9 6 9 18 4C10 3 -6 4 -18 2Z" fill="#f1e6d6"/><path d="M42 -8L51 -5L42 -3Z" fill="#e09d62"/><circle cx="40" cy="-6.500" r="1.200" fill="${INK}"/>${up ? '<path d="M12 -4C8 -18 0 -30 -8 -38C-14 -24 -12 -8 -4 2Z" fill="#a08a74"/><path d="M-8 -38C-14 -24 -12 -8 -4 2L-9 0C-16 -10 -16 -26 -8 -38Z" fill="#4f4238"/>' : '<path d="M12 0C10 14 4 26 -6 34C-12 22 -10 8 -4 0Z" fill="#a08a74"/><path d="M-6 34C-12 22 -10 8 -4 0L-9 0C-15 10 -14 24 -6 34Z" fill="#4f4238"/>'}</g>`;
    add('sn-season', '320 230', 'メラトニンは、わたりどりが わたる じきなど、きせつの リズムにも かかわる', `${bg(230, '#f3d9b4')}<path d="M0 0H320V60Q160 90 0 60Z" fill="#cfe0e4"/>${cloud(50, 34, 1)}${cloud(292, 30, .7)}
    <circle cx="286" cy="128" r="17" fill="#ee9f57"/><circle cx="286" cy="128" r="26" fill="#ee9f57" opacity=".25"/>
    <path d="M0 152L44 128L84 144L124 124L176 152Z" fill="#a78f9c"/><path d="M124 124L176 152H128Z" fill="#8f7889"/><path d="M44 128L84 144L88 152H50Z" fill="#8f7889"/>
    <path d="M0 150H320V200H0Z" fill="#8fb4c4"/><path d="M262 156h48M270 164h34M278 172h20" stroke="#f3c48e" stroke-width="3" stroke-linecap="round"/><path d="M150 160h30M196 174h26M160 186h40" stroke="#b9d3de" stroke-width="2.500" stroke-linecap="round"/>
    <path d="M0 148Q70 144 118 166Q136 180 140 200H0Z" fill="#c9a25c"/>${tree(24, 162, 1, '#d9853f')}${tree(54, 158, .8, '#c9634e')}${tree(82, 170, 1, '#e5b844')}
    <path d="M100 200q2 -16 -4 -26M106 200q0 -18 6 -28M113 200q2 -10 9 -18" stroke="#a07a3c" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M96 174l-2 -10M112 172l3 -10M122 182l5 -8" stroke="#f4e6c4" stroke-width="6" stroke-linecap="round"/>
    ${goose(250, 72, .8, true)}${goose(180, 46, .68, false)}${goose(126, 32, .56, true)}${goose(184, 100, .68, true)}${goose(122, 102, .58, false)}
    ${tag(56, 74, 'わたりどり', 112, 101)}
    ${arrow(306, 46, 90, 32, '#c97f3e', 8)}
    ${cap(200, 230, 'きせつの リズムにも', '#ddb97a')}`);
  }

  // ---------- くらべて みよう ----------
  add('sn-look', '320 240', 'ねる まえ 1じかん、へやを くらく した ひと、あかるい まま がめんを みた ひで、ねむく なるまでを くらべる', `${bg(240, '#454f78')}<path d="M160 0H320V210H160Z" fill="#f7e6b4"/><path d="M0 178H160V210H0Z" fill="#5a4f5e"/><path d="M160 178H320V210H160Z" fill="#d3ac7c"/>
    <circle cx="26" cy="112" r="30" fill="#f3b85a" opacity=".28"/><path d="M8 146H44V210H8Z" fill="#6d4a3a"/><path d="M4 142H48V148H4Z" fill="#8a5b38"/><path d="M23 122H29V142H23Z" fill="#c9b9a0"/><path d="M12 124L18 104H34L40 124Z" fill="#e8b45e"/>
    ${clock(30, 34, 17, 8, 0)}${clock(190, 34, 17, 8, 0)}
    <g transform="translate(12 0)"><path d="M250 0V14" stroke="#4a4f52" stroke-width="3"/><path d="M222 34C224 20 236 12 250 12S276 20 278 34Z" fill="#e09d62"/><ellipse cx="250" cy="34" rx="28" ry="5" fill="${WHITE}"/><path d="M218 42l-8 7M282 42l8 7" stroke="#e5b844" stroke-width="4" stroke-linecap="round"/></g>
    ${head(100, 108, .72, { eye: 'down', mouth: 'smile', top: '#8f83bf', topD: '#7467a6' })}${T(140, 52, 'Z', 18, '#f3e7b8', 'middle', 700)}${T(128, 32, 'Z', 13, '#f3e7b8', 'middle', 700)}
    ${head(240, 108, .72, { eye: 'open', mouth: 'smile', top: '#8f83bf', topD: '#7467a6' })}
    <g transform="translate(0 -11)"><path d="M208 158H274Q278 158 278 162V196H204V162Q204 158 208 158Z" fill="#4a4f52"/><path d="M204 190H278V197H204Z" fill="#34383b"/><circle cx="241" cy="176" r="4" fill="#8f9ba2"/><path d="M206 156Q240 140 276 156" stroke="#bfe0f5" stroke-width="5" fill="none" opacity=".9"/><circle cx="205" cy="182" r="8" fill="${SK[0]}"/><circle cx="277" cy="182" r="8" fill="${SK[1]}"/></g>
    ${tag(100, 197, 'くらく する')}${tag(240, 198, 'あかるい まま')}
    ${cap(210, 240, 'ねむく なるまでを くらべる', '#a698db')}`);

  // ---------- レムすいみん ----------
  {
    const lid = (rem) => [-19, 19].map(x => `<path d="M${x - 11} 3Q${x} -13 ${x + 11} 3Z" fill="#fbdcc0"/>${rem ? `<circle cx="${x + 4}" cy="-2" r="4.500" fill="#dca07c" opacity=".75"/>` : ''}<path d="M${x - 11} 3Q${x} 10 ${x + 11} 3" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>${rem ? `<path d="M${x - 9} -15H${x + 9}M${x - 5} -19L${x - 10} -15L${x - 5} -11M${x + 5} -19L${x + 10} -15L${x + 5} -11" stroke="#4f8fcb" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : ''}`).join('');
    const sleeper = (x, rem) => `<path d="M${x - 64} 74C${x - 50} 64 ${x + 50} 64 ${x + 64} 74C${x + 72} 96 ${x + 72} 130 ${x + 64} 150C${x + 50} 158 ${x - 50} 158 ${x - 64} 150C${x - 72} 130 ${x - 72} 96 ${x - 64} 74Z" fill="${WHITE}"/><path d="M${x + 64} 74C${x + 72} 96 ${x + 72} 130 ${x + 64} 150C${x + 50} 158 ${x - 50} 158 ${x - 64} 150C${x - 10} 152 ${x + 40} 146 ${x + 64} 74Z" fill="#dfe3ea"/>${head(x, 114, .84, { body: false, eye: 'none', mouth: 'smile' }).replace(/<ellipse cx="-?19" cy="2"[^>]*><circle[^>]*>/g, '').replace('<path d="M-3 13', lid(rem) + '<path d="M-3 13')}<path d="M${x - 78} 172C${x - 60} 146 ${x + 60} 146 ${x + 78} 172V214H${x - 78}Z" fill="#8f83bf"/><path d="M${x - 78} 172C${x - 60} 146 ${x + 60} 146 ${x + 78} 172V178C${x + 56} 158 ${x - 56} 158 ${x - 78} 178Z" fill="#c0b4dc"/>`;
    add('dr-rem', '320 244', 'ねむりには、まぶたの したで めが すばやく うごく レムすいみんと、それ以外の ねむりが ある', `${bg(244, '#5a6496')}<path d="M160 0H320V244H160Z" fill="#454f78"/><path d="M158 0H162V214H158Z" fill="#8087b0"/>
    ${sleeper(80, true)}${sleeper(240, false)}
    ${dream(127, 34, 56, 44)}${star(127, 34, 10)}${puff([102, 52, 3])}${moonP(292, 32, .7)}${star(186, 34, 5)}
    ${T(48, 40, 'レムすいみん', 13, LT, 'middle', 700)}${T(236, 40, 'それ いがい', 13, LT, 'middle', 700)}
    ${tag(80, 194, 'めが すばやく うごく')}
    ${cap(214, 244, 'めが うごく ねむりが ある', '#a698db')}`);
  }

  // ---------- ひとばんに 5かい ----------
  {
    const xs = [36, 96, 158, 222, 286], wd = [14, 18, 22, 26, 30], fish = (x, y) => `<path d="M${x - 9} ${y}Q${x} ${y - 9} ${x + 9} ${y}Q${x} ${y + 9} ${x - 9} ${y}ZM${x - 7} ${y}L${x - 14} ${y - 6}V${y + 6}Z" fill="#e09d62"/><circle cx="${x + 4}" cy="${y - 1.5}" r="1.300" fill="${INK}"/>`;
    const pic = [(x, y) => star(x, y, 11).replace('#f3e7b8', '#e5b844'), fish, (x, y) => car(x, y + 1, .72), (x, y) => dogFace(x, y, .72), (x, y) => house(x, y + 1, .8)];
    add('dr-five', '320 240', 'レムすいみんは ひとばんに 5かいほど くる。ゆめも 5かいくらい みて いる', `${bg(240, NIGHT)}<path d="M200 0H320V120H200Z" fill="#59618c"/><path d="M262 0H320V120H262Z" fill="#a9829a"/><path d="M298 0H320V120H298Z" fill="#e8ab86"/><path d="M0 160H320V210H0Z" fill="#5a4f5e"/>
    ${moonP(18, 22, .6)}${star(66, 16, 4)}${star(130, 18, 5)}${star(190, 14, 4)}
    <rect x="12" y="100" width="296" height="16" rx="8" fill="#232a48"/>${xs.map((x, i) => `<rect x="${x - wd[i] / 2}" y="100" width="${wd[i]}" height="16" rx="4" fill="#c0b4f0"/>${dream(x, 54, 56, 44)}${pic[i](x, 54)}${puff([x, 82, 3.2], [x, 91, 2.2])}`).join('')}
    ${T(26, 134, 'よる', 12.5, LT)}${T(296, 134, 'あさ', 12.5, LT)}
    ${bed(64, 134, .56)}${tag(208, 134, 'レムすいみん', 224, 109)}
    ${cap(208, 240, 'ゆめは ひとばんに 5かいくらい', '#a698db')}`);
  }

  // ---------- めざまし ----------
  add('dr-alarm', '320 240', 'めざましで きゅうに おきると、ゆめを おぼえて いやすい', `${room(240, 190, '#f3dfc6', '#c99a68')}
    <path d="M134 98H146V214H134Z" fill="#8a5b38"/><path d="M148 122C160 108 250 108 262 122L266 176H144Z" fill="${WHITE}"/><path d="M240 112C254 114 260 118 262 122L266 176H250Z" fill="#dfe3ea"/>
    ${head(206, 118, .74, { eye: 'open', mouth: 'o', top: '#a9c9df', topD: '#86aac6', brow: `<path d="M-27 -15Q-19 -21 -11 -15M11 -15Q19 -21 27 -15" stroke="#5a4334" stroke-width="3.200" fill="none" stroke-linecap="round"/>` })}
    <path d="M138 212V182C160 168 280 164 320 178V212Z" fill="#8f83bf"/><path d="M138 182C160 168 280 164 320 178V188C280 176 170 178 138 194Z" fill="#c0b4dc"/>
    ${puff([246, 74, 4], [254, 64, 3])}${dream(262, 38, 104, 66)}<path d="M236 42C236 30 252 26 264 32C272 36 276 38 282 34C280 40 278 48 270 52C258 58 238 56 236 42Z" fill="#5f82a3"/><path d="M282 34L276 26L286 28L294 24L290 34Z" fill="#5f82a3"/><path d="M237 45Q250 52 270 52C258 58 240 57 237 45Z" fill="#dcebee"/><circle cx="244" cy="41" r="1.600" fill="${INK}"/><path d="M252 28q-4 -8 -9 -5M252 28q2 -8 8 -6" stroke="${WHITE}" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    <path d="M14 176H108V214H14Z" fill="#8a6449"/><path d="M8 170H114V178H8Z" fill="#a8764c"/>
    <path d="M40 168L46 156M82 168L76 156" stroke="#7d3a2e" stroke-width="6" stroke-linecap="round"/><path d="M29 104A15 15 0 0 1 54 88ZM93 104A15 15 0 0 0 68 88Z" fill="#e5b844"/><path d="M58 82H64V94H58Z" fill="#8a7a69"/>${clock(61, 128, 36, 7, 0, '#c9634e')}
    <path d="M22 80L12 70M16 96L4 92M100 80L110 70M106 96L118 92" stroke="#e09d62" stroke-width="4.500" stroke-linecap="round"/>${T(61, 58, 'ジリリリ', 16, '#b8503c', 'middle', 700)}
    ${tag(188, 34, 'ゆめ！')}
    ${cap(208, 240, 'めざましで おきると おぼえて いる', '#e0c08e')}`);
  // ---------- 1957ねんの じっけん ----------
  {
    const row = (y, name, pct, col, mouth) => `<rect x="12" y="${y}" width="296" height="80" rx="14" fill="#59639a"/><path d="M22 ${y + 34}Q52 ${y + 24} 84 ${y + 34}Q92 ${y + 54} 84 ${y + 70}Q52 ${y + 78} 22 ${y + 70}Q14 ${y + 52} 22 ${y + 34}Z" fill="${WHITE}"/>${head(52, y + 45, .5, { body: false, eye: 'open', mouth })}
    <rect x="98" y="${y + 38}" width="200" height="26" rx="6" fill="#333b63"/><rect x="98" y="${y + 38}" width="${f1(pct * 2)}" height="26" rx="${pct > 20 ? 6 : 4}" fill="${col}"/>${T(98, y + 26, name, 14, LT, 'start', 700)}${T(298, y + 26, pct + 'パーセント', 14, LT, 'end', 700)}`;
    add('dr-1957', '320 232', 'レムすいみんで おこすと 80パーセントで ゆめを はなした。ほかの ときは 6.9パーセント', `${bg(232, NIGHT)}${row(14, 'レム', 80, '#b9a9ec', 'open')}${row(106, 'ほか', 6.9, '#8cc3dd', 'flat')}
    ${[0, 1, 2, 3].map(i => cloud(120 + i * 38, 65, .5)).join('')}
    ${cap(202, 232, 'ゆめを はなした わりあい', '#a698db')}`);
  }

  // ---------- いろの ついた ゆめ ----------
  {
    const fl = (x, y, c) => `<path d="M${x} ${y}V${y + 17}" stroke="#5f9f7f" stroke-width="3"/>${[0, 72, 144, 216, 288].map(d => `<circle cx="${f1(x + Math.sin(d / 57.3) * 5)}" cy="${f1(y - Math.cos(d / 57.3) * 5)}" r="4.200" fill="${c}"/>`).join('')}<circle cx="${x}" cy="${y}" r="3" fill="${WHITE}"/>`;
    const col = (x, o, name, pct, c) => `${dream(x, 48, 132, 76)}<path d="M${x - 46} 62Q${x} 50 ${x + 46} 62Q${x + 40} 78 ${x + 22} 77Q${x} 70 ${x - 22} 77Q${x - 40} 78 ${x - 46} 62Z" fill="#9ccf9a"/>${fl(x - 28, 42, '#c9634e')}${fl(x, 36, '#e5b844')}${fl(x + 28, 42, '#5b86c0')}${puff([x + 20, 92, 4], [x + 13, 101, 3])}
    <path d="M${x - 50} 112C${x - 40} 104 ${x + 40} 104 ${x + 50} 112Q${x + 58} 132 ${x + 50} 152H${x - 50}Q${x - 58} 132 ${x - 50} 112Z" fill="${WHITE}"/>${head(x, 133, .5, { body: false, eye: 'down', mouth: 'smile', ...o })}<path d="M${x - 60} 170C${x - 46} 150 ${x + 46} 150 ${x + 60} 170Z" fill="${c}"/>
    <rect x="${x - 65}" y="194" width="130" height="16" rx="5" fill="#2b3357"/><rect x="${x - 65}" y="194" width="${f1(pct * 1.3)}" height="16" rx="5" fill="${c}"/>${T(x, 187, `${name} ${pct}パーセント`, 12.5, LT, 'middle', 700)}`;
    add('dr-color', '320 250', 'いろの ついた ゆめを みる ひとは、おんなの ひと 62.1パーセント、おとこの ひと 43.1パーセント', `${bg(250, '#454f78')}<path d="M160 0H320V250H160Z" fill="#3f486f"/>
    ${col(80, { style: 'bob' }, 'おんな', 62.1, '#e09d82')}${col(240, { hair: 'k' }, 'おとこ', 43.1, '#7fb3cf')}
    ${cap(220, 250, 'いろの ある ゆめ', '#a698db')}`);
  }

  // ---------- ゆめの なかみを あてる ----------
  {
    const spots = (x, y, s, l) => brain(x, y, s, { pineal: false }) + l.map(([a, b, c = '#f2cf4e']) => `<circle cx="${f1(x + a * s)}" cy="${f1(y + b * s)}" r="${f1(8 * s)}" fill="${c}"/>`).join('');
    const D = [[-32, -14], [-14, -32], [34, -20]], card = (y, on, name, pic, l) => `<rect x="170" y="${y}" width="140" height="54" rx="9" fill="${on ? '#f2cf6b' : '#c3cbd8'}"/><rect x="174" y="${y + 4}" width="62" height="46" rx="5" fill="${on ? '#dff0e0' : '#e8edf2'}"/>${pic(205, y + 20)}${T(205, y + 46, name, 11.5)}<rect x="240" y="${y + 4}" width="66" height="46" rx="5" fill="#333b63"/>${spots(273, y + 27, .46, l)}`;
    add('dr-mri', '320 264', 'ねて いる ときの のうの はたらきと、おきて しゃしんを みた ときの はたらきを くらべると、ゆめの なかみを やく 60パーセント あてられた', `${bg(264, '#7f95b0')}<path d="M0 126H160V234H0Z" fill="#6b7f9b"/>
    ${shadow(80, 143, 56, 5)}<path d="M38 128H122L128 144H32Z" fill="#a9b7c4"/><circle cx="80" cy="84" r="55" fill="#eef2f4"/><path d="M80 29A55 55 0 0 1 80 139C112 126 120 104 120 84S112 42 80 29Z" fill="#cfd9e0"/><circle cx="80" cy="84" r="37" fill="#8fa3b5"/><circle cx="80" cy="84" r="33" fill="#333b63"/><path d="M52 102H108A33 33 0 0 1 52 102Z" fill="${WHITE}"/>${head(80, 88, .4, { body: false, eye: 'down', mouth: 'smile' })}<path d="M58 109Q80 98 102 109A33 33 0 0 1 58 109Z" fill="#8f83bf"/>
    <rect x="34" y="158" width="92" height="66" rx="7" fill="#4a4f52"/><rect x="39" y="163" width="82" height="56" rx="3" fill="#333b63"/>${spots(80, 190, .58, D)}
    ${tag(80, 17, 'ねて いる とき')}${tag(235, 17, 'しゃしんを みた とき', null, null, 11.5)}
    <path d="M130 190H146V62H156" stroke="#f2cf6b" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M154 52L168 62L154 72Z" fill="#f2cf6b"/>
    ${card(35, true, 'いぬ', (x, y) => dogFace(x, y, .95), D)}${card(97, false, 'くるま', (x, y) => car(x, y + 4, 1), [[8, -34], [-40, 2], [40, 2]])}${card(159, false, 'いえ', (x, y) => house(x, y, .95), [[14, -14], [30, -4], [-24, -2]])}
    ${cap(234, 264, 'ゆめの なかみを やく 6わり あてた', '#c3cbd8')}`);
  }

  // ---------- きおくが まざる ----------
  add('dr-mix', '320 256', 'ひるに みた ものの きおくが、ねむって いる あいだに まざって、ふしぎな ゆめに なるのかも しれない', `${bg(256, NIGHT)}<path d="M0 196H320V226H0Z" fill="#5a4f5e"/>${moonP(296, 164, .6)}${star(94, 14, 4)}${star(268, 158, 4)}
    <circle cx="44" cy="34" r="27" fill="#cfe6ee"/>${school(44, 40, .62)}<circle cx="44" cy="106" r="27" fill="#dff0d8"/>${dogFace(44, 102, 1.050)}<circle cx="44" cy="178" r="27" fill="#cfe6ee"/><path d="M17.200 176H70.800A27 27 0 0 1 17.200 176Z" fill="#4f8fb8"/><path d="M26 184q4 -4 8 0t8 0t8 0M36 194q4 -4 8 0t8 0" stroke="${WHITE}" stroke-width="2.400" fill="none" stroke-linecap="round"/>${sun(56, 163, 4.5)}
    ${tag(44, 64, 'がっこう', null, null, 11.5)}${tag(44, 136, 'いぬ', null, null, 11.5)}${tag(44, 208, 'うみ', null, null, 11.5)}
    <path d="M75 40Q86 46 88 74M75 90H88M75 172Q87 150 88 106" stroke="#e09d62" stroke-width="4.500" fill="none" stroke-linecap="round"/>${arrow(112, 90, 90, 26, '#e09d62', 9)}
    ${dream(214, 72, 200, 128)}${school(224, 68, 1.250)}<path d="M133 86q7 -7 14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0q8 2 0 14C284 122 262 124 248 124C234 124 224 116 214 111C200 124 160 126 148 112C136 108 130 98 133 86Z" fill="#4f8fb8"/><path d="M150 100q5 -5 10 0t10 0M238 112q5 -5 10 0t10 0M262 98q5 -5 10 0" stroke="${WHITE}" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    <path d="M146 92Q136 82 138 74" stroke="#b98848" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M142 94Q150 78 172 82L184 96Z" fill="#c8985c"/>${dogFace(184, 82, .95)}<path d="M160 96q8 -7 16 0t16 0t16 0" stroke="#8cc3dd" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${puff([166, 142, 5], [156, 153, 4])}${bed(116, 158, .56)}
    ${tag(212, 138, 'がっこうの うみを いぬが およぐ', null, null, 11.5)}
    ${cap(226, 256, 'きおくが まざる？', '#a698db')}`);

  // ---------- なぜ ゆめを みる ----------
  add('dr-why', '320 256', 'なぜ ゆめを みるのかは、きもちを ととのえる、こわい ことの れんしゅう、などの かんがえが あるが、まだ きまって いない', `${bg(256, '#4d5788')}<path d="M0 200H320V226H0Z" fill="#5a4f5e"/>${star(20, 150, 5)}${star(300, 152, 5)}${star(160, 14, 4)}
    ${dream(80, 58, 150, 104, '#f8e3d2')}${dream(240, 58, 150, 104, '#cbd6ea')}
    <path d="M74 40H124V86H74Z" fill="#a8764c"/><path d="M78 44H98V62H78ZM101 44H120V62H101ZM78 65H98V83H78ZM101 65H120V83H101Z" fill="#6d4a30"/>${[[88, 53, '#c9634e'], [110, 53, '#5b86c0'], [88, 74, '#e5b844']].map(([x, y, c]) => `<path d="M${x} ${y - 3}C${x - 3} ${y - 8} ${x - 9} ${y - 5} ${x - 7} ${y}Q${x - 5} ${y + 4} ${x} ${y + 7}Q${x + 5} ${y + 4} ${x + 7} ${y}C${x + 9} ${y - 5} ${x + 3} ${y - 8} ${x} ${y - 3}Z" fill="${c}"/>`).join('')}
    ${person(48, 90, 1.250, { top: '#8f83bf', arm: `<path d="M-6 -21.500L-9 -14M6 -20L14 -19" stroke="#8f83bf" stroke-width="3.600" stroke-linecap="round"/><circle cx="-9.300" cy="-12.500" r="1.800" fill="#f3cfae"/>` })}<path d="M68 63C66 59 61 61 62 65Q64 69 68 71Q72 69 74 65C75 61 70 59 68 63Z" fill="#7fb98a"/>
    <path d="M190 92C186 56 196 34 214 34S242 56 238 92Q232 84 226 92Q220 84 214 92Q208 84 202 92Q196 84 190 92Z" fill="#6f7ba8"/><path d="M222 36C236 42 242 62 238 92Q232 84 228 90C234 66 232 48 222 36Z" fill="#5a658f"/><circle cx="208" cy="54" r="5" fill="${WHITE}"/><circle cx="224" cy="54" r="5" fill="${WHITE}"/><circle cx="210" cy="54" r="2.200" fill="${INK}"/><circle cx="226" cy="54" r="2.200" fill="${INK}"/><path d="M206 68q3.500 5 7 0t7 0t7 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>
    <g transform="translate(272 90) rotate(8) scale(1.200)"><path d="M-2 -13L-10 -8L-13 -13M2 -13L8 -8L7 -1" stroke="#4f6f8c" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-13 -13l-2 3M7 -1h4" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>${person(0, 0, 1, { legs: false, top: '#8f83bf', mouth: 'M-1.500 -27Q0 -29 1.500 -27', arm: `<path d="M-6 -21L-11 -16L-8 -12M6 -21L12 -18L14 -23" stroke="#8f83bf" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` })}</g><path d="M247 62h7M245 72h9M247 82h7" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round"/>
    ${tag(80, 122, 'きもちの せいり？')}${tag(236, 122, 'こわい ことの れんしゅう？', null, null, 11.5)}
    ${bed(76, 146, .7)}<circle cx="170" cy="151" r="15" fill="${WHITE}"/>${T(170, 158.500, '？', 20, '#c9634e', 'middle', 700)}${puff([149, 157, 3.500])}
    ${cap(226, 256, 'まだ きまって いない', '#a698db')}`);

  // ---------- ねごと ----------
  {
    const lie = (x, y, m) => `<path d="M${x - 58} ${y + 22}C${x - 40} ${y + 10} ${x + 30} ${y + 12} ${x + 48} ${y + 22}L${x + 52} ${y + 58}H${x - 60}Z" fill="${WHITE}"/><path d="M${x + 30} ${y + 16}L${x + 48} ${y + 22}L${x + 52} ${y + 58}H${x - 60}L${x - 60} ${y + 46}Q${x + 20} ${y + 50} ${x + 30} ${y + 16}Z" fill="#dfe3ea"/><g transform="translate(${x} ${y}) rotate(-90)">${side(0, 0, .8, { body: false, eye: 'down', mouth: m })}</g>`;
    const ph = (x) => `<path d="M${x} 178C${x + 2} 148 ${x + 8} 134 ${x + 22} 132C${x + 44} 126 ${x + 54} 128 ${x + 66} 126V196H${x}Z" fill="#8f83bf"/><path d="M${x} 178C${x + 2} 148 ${x + 8} 134 ${x + 22} 132L${x + 30} 131C${x + 18} 140 ${x + 14} 160 ${x + 14} 196H${x}Z" fill="#c0b4dc"/>`;
    add('dr-negoto', '320 244', 'ねごとは レムすいみんで ない ときに おおい。レムの ときは あごや くちの きんにくが ゆるんで いる', `${bg(244, '#5a6496')}<path d="M160 0H320V214H160Z" fill="#454f78"/>
    <path d="M0 176H320V196H0Z" fill="#e9e2d2"/><path d="M0 194H320V214H0Z" fill="#a8764c"/>
    ${lie(56, 134, 'open')}${ph(94)}${lie(218, 134, `<path d="M42 20C34 19 29 21 29 26C30 32 38 33 41 30Z" fill="#8e3b30"/>`)}${ph(256)}<path d="M158 0H162V214H158Z" fill="#8087b0"/>
    <path d="M66 36H142Q152 36 152 46V64Q152 74 142 74H112L88 90L94 74H66Q56 74 56 64V46Q56 36 66 36Z" fill="${WHITE}"/>${T(104, 61, 'むにゃ…', 17, '', 'middle', 700)}
    ${T(66, 24, 'レムでない とき', 13, LT, 'middle', 700)}${T(240, 24, 'レムの とき', 13, LT, 'middle', 700)}
    ${tag(240, 58, 'あごと くちが ゆるむ', 244, 104, 11.5)}
    ${cap(214, 244, 'ねごとは レムでない ときに おおい', '#a698db')}`);
  }

  // ---------- いぬの ゆめ ----------
  add('dr-dog', '320 236', 'いぬも レムすいみんの ときに うなったり ちいさく ほえたり する', `${room(236, 150, '#77809f', '#8a6f64')}${win(20, 24, 58, 62, '#2d3657', `${moonP(40, 48, .7)}${star(66, 40, 4)}${star(64, 72, 4)}`)}
    ${shadow(170, 194, 124, 9)}<path d="M50 156C50 134 290 134 290 156L282 186Q276 196 262 196H78Q64 196 58 186Z" fill="#a34a38"/><ellipse cx="170" cy="156" rx="112" ry="18" fill="#f3dfc6"/>
    <path d="M262 156C284 148 280 120 262 122" stroke="#b98848" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path d="M134 160C126 112 166 88 210 92C254 94 276 126 268 160C264 172 144 172 134 160Z" fill="#d6a76c"/><path d="M250 106C268 122 273 140 268 160C264 170 240 171 230 170C254 158 262 134 250 106Z" fill="#b98848"/><path d="M212 168C196 150 208 124 232 124C254 126 262 146 254 164Q246 172 212 168Z" fill="#d6a76c"/><path d="M192 162H232Q242 164 240 172H194Q184 172 184 167Q186 162 192 162Z" fill="#fbeedb"/>
    <path d="M70 164H150Q156 172 148 176H72Q62 174 70 164Z" fill="#fbeedb"/>
    <path d="M82 142C76 118 100 98 126 104C150 110 160 134 150 154C140 172 104 172 90 166C70 168 58 160 62 150C66 142 74 142 82 142Z" fill="#d6a76c"/><path d="M62 150C66 142 76 142 86 144C98 150 100 162 92 167C70 168 58 160 62 150Z" fill="#fbeedb"/><ellipse cx="65" cy="149" rx="7" ry="5.500" fill="${INK}"/><path d="M68 160Q78 164 88 158" stroke="${INK}" stroke-width="2.400" fill="none" stroke-linecap="round"/><path d="M88 134Q95 140 102 134" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M118 108C140 104 158 124 154 150C152 164 138 168 132 156C126 142 114 128 118 108Z" fill="#8a5b38"/>
    <path d="M26 104H86Q96 104 96 113V120Q96 128 86 128H66L62 140L52 128H26Q16 128 16 120V113Q16 104 26 104Z" fill="${WHITE}"/>${T(56, 122, 'ウー…', 16, '', 'middle', 700)}
    ${puff([150, 94, 4], [160, 84, 5.500])}${dream(222, 46, 136, 78)}<path d="M200 50L240 38" stroke="${WHITE}" stroke-width="9" stroke-linecap="round"/>${[[197, 45], [200, 56], [240, 32], [243, 43]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${WHITE}"/>`).join('')}
    ${cap(206, 236, 'いぬも ゆめを みる？', '#c9a58c')}`);

  // ---------- ゆめの ノート ----------
  add('dr-look', '320 240', 'まくらもとの ノートに、おきて すぐ ゆめを えか 1ぎょうで かく', `${bg(240, '#c99a68')}<path d="M0 78H320M0 140H320" stroke="#b98a5c" stroke-width="2"/><path d="M0 0H176L320 0V22C240 50 110 54 0 34Z" fill="#c0b4dc"/><path d="M30 0H196C206 18 196 32 180 32C140 40 80 40 46 32C28 28 24 14 30 0Z" fill="${WHITE}"/><path d="M196 0C206 18 196 32 180 32C140 40 80 40 46 32C90 30 160 30 178 0Z" fill="#dfe3ea"/>
    ${clock(278, 66, 25, 7, 5, '#c9634e')}<path d="M252 48A11 11 0 0 1 268 36ZM304 48A11 11 0 0 0 288 36Z" fill="#e5b844"/>
    <path d="M34 66H246V200H34Z" fill="#7d5a3e" opacity=".3"/><path d="M28 60H242V196H28Z" fill="#5f82a3"/><path d="M34 64Q84 58 135 66V192Q84 184 34 190Z" fill="${WHITE}"/><path d="M236 64Q186 58 135 66V192Q186 184 236 190Z" fill="#fbf6e6"/><path d="M135 66Q124 63 116 63V187Q126 188 135 192Z" fill="#e6dfcc"/><path d="M135 66Q144 63 150 63V187Q144 188 135 192Z" fill="#eee6d0"/>
    <path d="M46 84H112V160H46Z" fill="#cfe6f0"/><path d="M46 146q8 -6 16 0t16 0t16 0t18 0V160H46Z" fill="#8cc3dd"/><g transform="translate(-181 80) scale(1.030 1)"><path d="M236 42C236 30 252 26 264 32C272 36 276 38 282 34C280 40 278 48 270 52C258 58 238 56 236 42Z" fill="#5f82a3"/><path d="M280 35L272 26L281 28L287 25L286 33Z" fill="#5f82a3"/><path d="M237 45Q250 52 270 52C258 58 240 57 237 45Z" fill="${WHITE}"/><circle cx="244" cy="41" r="1.600" fill="${INK}"/><path d="M252 28q-4 -8 -9 -5M252 28q2 -8 8 -6" stroke="#5f9fc4" stroke-width="2.500" fill="none" stroke-linecap="round"/></g>${sun(100, 96, 6)}
    <path d="M154 96H226M154 118H226M154 140H226M154 162H226" stroke="#c9d3d8" stroke-width="1.600"/>${T(156, 92, 'うみの ゆめ', 11.5, '#4a4f66', 'start')}
    <g transform="translate(226 112) rotate(38)"><path d="M0 0L14 -6V6Z" fill="#f1d3a4"/><path d="M0 0L5 -2.200V2.200Z" fill="${INK}"/><path d="M14 -6H88V-1.500H14Z" fill="#f2cf6b"/><path d="M14 -2H88V6H14Z" fill="#d9a83f"/><path d="M88 -6H95V6H88Z" fill="#d5dadb"/><path d="M95 -6H101Q104 0 101 6H95Z" fill="#e58f86"/></g>
    ${tag(79, 174, 'え')}${tag(190, 176, '1ぎょう')}
    ${cap(208, 240, 'おきたら すぐ かく', '#e6c897')}`);

  // ---------- きんにくが ちぢむ ----------
  {
    const leg = (x, y, tight) => `<g transform="translate(${x} ${y}) scale(1.080)"><path d="M-22 -6L-28 -34H28L24 -6Z" fill="#f3cfae"/><path d="M10 -6L14 -34H28L24 -6Z" fill="#e6b58e"/><path d="M-22 -8C${tight ? '-30 8 -46 24 -44 44C-42 62 -20 76 -15 98' : '-34 20 -36 56 -20 88C-16 100 -14 108 -14 114'}C-13 118 -14 122 -16 128C-18 140 -8 144 4 143H50C58 142 56 132 46 130C34 126 24 122 20 112C18 90 26 40 24 -8Z" fill="#f3cfae"/><path d="M24 -8C26 40 18 90 20 112C24 122 34 126 46 130C56 132 58 142 50 143H4C24 136 6 122 8 104C10 70 14 30 10 -8Z" fill="#e6b58e"/>
      <path d="M-12 ${tight ? 66 : 84}Q-10 110 -10 132" stroke="#f8efdc" stroke-width="6" fill="none" stroke-linecap="round"/>${tight ? '<path d="M-10 2L-14 20" stroke="#f8efdc" stroke-width="7" stroke-linecap="round"/><path d="M-14 14C-34 20 -42 34 -38 48C-34 62 -20 70 -11 74C2 66 8 52 6 38C4 24 -4 16 -14 14Z" fill="#c9523f"/><path d="M-14 14C-34 20 -42 34 -38 48C-34 40 -26 24 -14 14Z" fill="#e58f78"/><path d="M-16 22Q-32 40 -15 66M-10 22Q-14 44 -10 66M-4 24Q4 44 -6 64" stroke="#a53c2e" stroke-width="2.400" fill="none" stroke-linecap="round"/>' : '<path d="M-10 0C-28 24 -28 60 -12 92C0 66 6 30 -10 0Z" fill="#d98472"/><path d="M-10 0C-28 24 -28 60 -12 92C-20 60 -20 24 -10 0Z" fill="#eaa595"/><path d="M-10 12Q-20 46 -12 78M-7 14Q0 44 -10 76" stroke="#b8604f" stroke-width="2" fill="none" stroke-linecap="round"/>'}</g>`;
    add('cr-contract', '320 246', 'ふだんの きんにくは のびちぢみ するが、つると かってに ぎゅっと ちぢんで とまらない', `${bg(246, '#dcebdf')}<path d="M0 186H160V216H0Z" fill="#c9b48a"/><path d="M160 0H320V216H160Z" fill="#5c6389"/><path d="M160 186H320V216H160Z" fill="#6b5a62"/>
    ${shadow(88, 189, 44, 5)}${leg(80, 34, false)}${shadow(252, 189, 44, 5)}${leg(244, 34, true)}
    <path d="M32 58V108" stroke="#5f9f7f" stroke-width="6"/><path d="M22 60L32 44L42 60ZM22 106L32 122L42 106Z" fill="#5f9f7f"/>
    ${arrow(184, 66, 180, 24, '#f2cf6b', 9)}${arrow(184, 92, 0, 24, '#f2cf6b', 9)}
    <path d="M280 66l12 -5M283 82h13M280 98l12 5" stroke="#f0a05a" stroke-width="4" stroke-linecap="round"/>
    ${tag(80, 18, 'ふだん', null, null, 13)}${tag(240, 18, 'かってに ぎゅっ', null, null, 13)}
    ${T(36, 146, 'のびる', 12)}${T(36, 162, 'ちぢむ', 12)}${T(195, 146, 'とまらない', 11.5, LT)}
    ${cap(216, 246, 'きんにくが かってに ちぢむ', '#e0a893')}`);
  }

  // ---------- よるの ふくらはぎ ----------
  add('cr-calf', '320 230', 'つるのは、よるの ふくらはぎに おおい', `${bg(230, '#5c6389')}${win(218, 22, 78, 62, '#2d3657', `${moonP(240, 48, .8)}${star(276, 42, 5)}${star(280, 70, 4)}`)}
    <path d="M0 152H320V178H0Z" fill="#e9e2d2"/><path d="M0 174H320V200H0Z" fill="#a8764c"/><path d="M0 168H320V175H0Z" fill="#cfc6b4"/>
    <path d="M106 96C130 76 152 76 166 90C186 108 214 124 246 132C254 134 258 128 260 116C262 104 266 98 274 99C283 101 282 112 280 124C278 140 276 152 262 154H222C200 160 168 160 150 142C142 134 136 130 130 134L96 152Z" fill="#f3cfae"/><path d="M130 134C136 130 142 134 150 142C168 160 200 160 222 154H262C276 152 278 140 280 124C274 140 262 146 246 144C210 146 176 140 156 122C146 114 134 118 120 126L96 152Z" fill="#e6b58e"/>
    <ellipse cx="180" cy="134" rx="42" ry="24" transform="rotate(24 180 134)" fill="#e98a72" opacity=".35"/><path d="M152 126C164 124 196 136 216 148C202 158 170 156 156 142C150 136 148 130 152 126Z" fill="#d9654e"/><path d="M152 126C164 124 196 136 216 148C196 144 170 136 152 126Z" fill="#ec9a84"/><path d="M160 136Q178 148 200 150M168 134Q184 142 202 147" stroke="#a53c2e" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M0 98C40 82 86 78 112 84C126 92 128 120 118 154H0Z" fill="#8f83bf"/><path d="M112 84C126 92 128 120 118 154H98C110 124 112 100 98 82Z" fill="#c0b4dc"/><path d="M10 116Q50 102 88 106M8 136Q46 126 86 130" stroke="#7467a6" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    <path d="M196 106l6 -13M214 114l10 -11M178 96l2 -13" stroke="#f0a05a" stroke-width="4" stroke-linecap="round"/>
    ${tag(196, 184, 'ふくらはぎ', 184, 146, 13)}
    ${cap(200, 230, 'よるの ふくらはぎに おおい', '#a698db')}`);
})();
