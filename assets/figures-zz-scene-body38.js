// 場面の図：おなかの おと（trb・tr）と おなかの おとの れきし（trh）。こどもの 顔は figures-zz-duet-body-base-02.js と おなじ
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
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
  // 横むき（右むき）の頭と肩
  const side = (x, y, s, o = {}) => {
    const { hair = 'b', style = 'short', eye = 'open', mouth = 'smile', top = '#6a98bd', topD = '#4f7b9e', rot = 0, body = true, flip = false, extra = '' } = o, [h, hl] = HAIR[hair];
    const m = { smile: `<path d="M24 24Q31 31 38 25" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`, open: `<path d="M41 18C30 16 21 20 20 28C20 38 30 43 35 40C40 35 42 26 41 18Z" fill="#8e3b30"/><path d="M23 35C26 30 33 30 37 35C33 42 27 42 23 35Z" fill="#e58f86"/>`, o: `<ellipse cx="37" cy="27" rx="4.500" ry="6" fill="#8e3b30"/>`, none: '' }[mouth] ?? mouth;
    const e = { open: `<ellipse cx="24" cy="2" rx="4.500" ry="6.200" fill="${INK}"/><circle cx="24.500" cy="-.8" r="1.800" fill="${WHITE}"/>`, shut: `<path d="M17 4Q24 -5 30 4" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>`, down: `<path d="M17 1Q24 8 30 1" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>`, tight: `<path d="M18 -4L28 2L18 7" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` }[eye];
    return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${body ? `<path d="M-52 112C-54 74 -30 58 -4 58S44 76 46 112Z" fill="${top}"/><path d="M-52 112C-54 86 -44 70 -28 63C-36 80 -36 96 -32 112Z" fill="${topD}"/><path d="M-20 36H16V58Q0 72 -20 60Z" fill="${SK[1]}"/>` : ''}<g transform="rotate(${rot} 0 40)">${style === 'long' ? `<path d="M-6 -62C-46 -62 -66 -34 -62 4C-62 30 -66 44 -72 58C-50 66 -28 58 -18 40L4 -20Z" fill="${h}"/>` : style === 'tail' ? `<path d="M-44 -30C-74 -48 -96 -22 -84 26C-80 38 -72 40 -68 30C-66 8 -56 -4 -40 -10Z" fill="${h}"/><circle cx="-48" cy="-22" r="7" fill="#c9634e"/>` : ''}<path d="M0 -52C30 -52 46 -34 46 -10C46 -4 48 0 52 6C56 12 53 17 47 17C45 18 45 20 45 24C44 40 28 51 4 51C-28 51 -50 30 -50 0C-50 -32 -28 -52 0 -52Z" fill="${SK[0]}"/><path d="M45 24C44 40 28 51 4 51C-16 51 -32 43 -41 30C0 44 30 38 45 24Z" fill="${SK[1]}" opacity=".65"/><circle cx="17" cy="19" r="8.500" fill="#eda9a0" opacity=".75"/>${e}${m}<path d="M46 -14C36 -20 28 -28 24 -36C16 -24 6 -18 -6 -17C-6 -6 -10 0 -12 6C-24 6 -22 26 -10 24C-12 36 -20 43 -30 42C-48 34 -56 16 -56 -4C-56 -40 -30 -60 4 -60C30 -60 48 -40 46 -14Z" fill="${h}"/><path d="M-40 -24C-34 -40 -20 -50 0 -51" stroke="${hl}" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="-12" cy="14" rx="9" ry="11.500" fill="${SK[0]}"/><path d="M-15 8Q-7 9 -11 19" stroke="${SK[1]}" stroke-width="3" fill="none" stroke-linecap="round"/>${extra}</g></g>`;
  };
  const limb = (d, c, w) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const tag2 = (cx, cy, a, b, pts = [], size = 12) => { const w = Math.max(a.length, b.length) * size + 16; return `<g class="lb">${pts.map(([x, y]) => `<path d="M${cx} ${cy}L${x} ${y}" stroke="${INK}" stroke-width="1.3"/><circle cx="${x}" cy="${y}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`).join('')}<rect x="${f1(cx - w / 2)}" y="${cy - 19}" width="${w}" height="38" rx="13" fill="${WHITE}"/>${T(cx, cy - 3, a, size)}${T(cx, cy + 13, b, size)}</g>`; };
  // ---------- おなかの 部品 ----------
  const W1 = '#e39a96', W2 = '#c97f7c', IN = '#fbdcd6', LQ = '#a9cfdf', RED = '#c9634e';
  const ST = 'V-36C4 -50 30 -54 44 -36C58 -14 52 24 30 40C10 54 -16 50 -34 38C-44 32 -50 36 -50 46V56';
  // い。原点は まんなか。右がわ（むかって）が ふくらみ、左下が でぐち
  const stom = (x, y, s, o = {}) => { const { food = 0, liquid = 0, pinch = 0, up = 62, extra = '' } = o;
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-2 -${up}${ST}H-64V44C-64 22 -46 14 -34 18C-18 22 -10 6 -12 -12C-13 -22 -16 -30 -16 -${up}Z" fill="${IN}"/>${liquid ? `<path d="M-14 14C-20 22 -28 22 -36 20C-46 20 -50 28 -46 34C-36 32 -24 46 -4 45C14 46 34 36 44 14Z" fill="${LQ}"/><path d="M-14 14H44L43 18H-17Z" fill="#cfe5ee"/>` : ''}${food ? '<path d="M-6 -2C2 -10 16 -8 22 -2C32 -6 44 0 45 8C42 26 30 38 14 43C-6 48 -24 42 -34 34C-40 28 -34 22 -24 24C-10 22 -8 10 -6 -2Z" fill="#c98a5c"/><circle cx="8" cy="6" r="7" fill="#e3b27f"/><circle cx="28" cy="10" r="6" fill="#e5b844"/><circle cx="16" cy="24" r="7" fill="#b07448"/><circle cx="-4" cy="32" r="5" fill="#8fb27a"/><circle cx="33" cy="26" r="3.500" fill="#e3b27f"/>' : ''}${extra}${pinch ? `<path d="M50 -20Q14 -4 47 18ZM-12 -14Q12 0 -20 18Z" fill="${W1}"/><path d="M4 48Q0 26 -16 47Z" fill="${W1}"/>` : ''}<path d="M-2 -${up}${ST}M-64 56V44C-64 22 -46 14 -34 18C-18 22 -10 6 -12 -12C-13 -22 -16 -30 -16 -${up}" fill="none" stroke="${W1}" stroke-width="7" stroke-linejoin="round"/><path d="M14 -46C28 -48 42 -36 47 -18" stroke="#f3bdb7" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M50 0C48 22 34 40 12 46" stroke="${W2}" stroke-width="2.500" fill="none" stroke-linecap="round" opacity=".6"/></g>`; };
  // ほそい ちょう（線で かく）
  const gut = (d, w = 11) => `<path d="${d}" stroke="${W2}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#f0b4ae" stroke-width="${w * .68}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#f9d3cd" stroke-width="${w * .2}" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 ${-w * .15})"/>`;
  // よこむきの ちょうの 中。px が くびれ
  const tube = (y, h, px, body = '', x0 = -10, x1 = 330) => { const e = s => px == null ? `M${x0} ${y + s * h}H${x1}` : `M${x0} ${y + s * h}H${px - 34}C${px - 16} ${y + s * h} ${px - 14} ${y + s * 4} ${px} ${y + s * 4}S${px + 16} ${y + s * h} ${px + 34} ${y + s * h}H${x1}`;
    return `<rect x="${x0}" y="${y - h}" width="${x1 - x0}" height="${h * 2}" fill="${IN}"/>${body}${px == null ? '' : `<path d="${e(-1)}V${y - h - 1}H${x0}Z" fill="${W1}"/><path d="${e(1)}V${y + h + 1}H${x0}Z" fill="${W1}"/>`}<path d="${e(-1)}" stroke="${W1}" stroke-width="11" fill="none"/><path d="${e(1)}" stroke="${W2}" stroke-width="11" fill="none"/><path d="${e(-1)}" stroke="#f3bdb7" stroke-width="3" fill="none" transform="translate(0 -2)"/><path d="${e(1)}" stroke="${W1}" stroke-width="4" fill="none" transform="translate(0 -3)"/>`; };
  const tissue = h => `${bg(h, '#f3cdbf')}<path d="M-10 18Q60 -8 130 16T330 10" stroke="#ecb9aa" stroke-width="22" fill="none"/><path d="M-10 ${h - 16}Q70 ${h + 12} 150 ${h - 14}T330 ${h - 18}" stroke="#e6ac9d" stroke-width="26" fill="none"/>`;
  const germ = (x, y, r = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M8 0q4 -4 7 0t7 0" stroke="#5f8f5a" stroke-width="1.800" fill="none" stroke-linecap="round"/><rect x="-9" y="-5" width="18" height="10" rx="5" fill="#6fa56a"/><path d="M-5 -2H4" stroke="#a5cf98" stroke-width="2.200" stroke-linecap="round"/></g>`;
  const crumb = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-11 2C-12 -7 -2 -10 4 -7C12 -8 14 3 9 7C2 11 -9 10 -11 2Z" fill="#a87148"/><path d="M-7 -1C-5 -6 1 -7 5 -4" stroke="#cf9a6b" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  const wav = (x, y, s = 1, c = RED, n = 2) => [0, 1, 2].slice(0, n).map(i => `<path d="M${f1(x + i * 9 * s)} ${f1(y - (7 + i * 4) * s)}Q${f1(x + (i * 9 + 6 + i * 2) * s)} ${y} ${f1(x + i * 9 * s)} ${f1(y + (7 + i * 4) * s)}" stroke="${c}" stroke-width="${f1(3.6 * Math.min(1, s + .2))}" fill="none" stroke-linecap="round"/>`).join('');
  const zig = (x, y, w, h, n) => { let d = `M${x} ${y}`; const k = w / n; for (let i = 0; i < n; i++) d += `L${f1(x + i * k + k / 2)} ${y - h}L${f1(x + i * k + k)} ${i < n - 1 ? y - h * .12 : y}`; return d; };
  const clock = (x, y, r, h, m) => { const a = (h % 12 + m / 60) * Math.PI / 6, b = m * Math.PI / 30; return `<circle cx="${x + 1.5}" cy="${y + 2.5}" r="${r}" fill="${INK}" opacity=".15"/><circle cx="${x}" cy="${y}" r="${r}" fill="#8a6449"/><circle cx="${x}" cy="${y}" r="${f1(r * .86)}" fill="${WHITE}"/>${[...Array(12)].map((_, i) => `<circle cx="${f1(x + Math.sin(i * Math.PI / 6) * r * .72)}" cy="${f1(y - Math.cos(i * Math.PI / 6) * r * .72)}" r="${i % 3 ? .9 : 1.7}" fill="#8a7a69"/>`).join('')}<path d="M${x} ${y}L${f1(x + Math.sin(a) * r * .42)} ${f1(y - Math.cos(a) * r * .42)}" stroke="${INK}" stroke-width="3.400" stroke-linecap="round"/><path d="M${x} ${y}L${f1(x + Math.sin(b) * r * .64)} ${f1(y - Math.cos(b) * r * .64)}" stroke="${RED}" stroke-width="2.200" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="2.200" fill="${INK}"/>`; };
  // おなかに 手を あてた こども（tummy-rumble-basics と おなじ子）。(x, y) は 頭の てっぺんの すこし上、おなかの 窓は y+182s
  const kid = (x, y, s, o = {}) => { const { win = '', top = ['#e5b844', '#c99a35'], arms = 1, long = 250 } = o;
    return `<g transform="translate(${x} ${y}) scale(${s}) translate(-116 0)"><path d="M60 ${long}C54 200 44 170 58 140C70 118 96 112 116 112S162 118 174 140C188 170 178 200 172 ${long}Z" fill="${top[0]}"/><path d="M148 118C162 122 170 130 174 140C188 170 178 200 172 ${long}H150C166 200 168 150 148 118Z" fill="${top[1]}"/>${arms ? `${limb('M62 146C44 164 36 184 44 204', top[1], 24)}${limb('M62 146C44 164 36 184 44 204', top[0], 19)}${limb('M170 146C188 164 196 184 188 204', top[1], 24)}<circle cx="46" cy="212" r="11" fill="#f3cfae"/><circle cx="186" cy="212" r="11" fill="#e6b58e"/>` : ''}<path d="M102 98H130V116Q116 126 102 116Z" fill="#e6b58e"/>${head(116, 62, .86, { body: false, ...o })}${win ? `<circle cx="116" cy="182" r="54" fill="${WHITE}"/><circle cx="116" cy="182" r="50" fill="#fbe9dc"/>${win}` : ''}</g>`; };
  const wgut = gut('M78 208C78 220 90 216 100 216H138C148 216 148 226 138 226H98', 10);
  const table = (y, h, c = '#c08a5c', d = '#a5724a') => `<rect y="${y}" width="320" height="${h - y}" fill="${c}"/><rect y="${y}" width="320" height="6" fill="#d9ab7f"/><rect y="${h - 8}" width="320" height="8" fill="${d}"/>`;
  const onigiri = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -18C7 -18 20 4 18 11C16 17 -16 17 -18 11C-20 4 -7 -18 0 -18Z" fill="${WHITE}"/><path d="M8 -10C12 -4 20 6 18 11C16 17 -4 17 -12 15C6 14 12 6 8 -10Z" fill="#e4dfd2"/><rect x="-8" y="2" width="16" height="13" rx="1.500" fill="#3f4a42"/></g>`;
  const paper = (x, y, w, h) => `<rect x="${x + 2}" y="${y + 3}" width="${w}" height="${h}" rx="3" fill="${INK}" opacity=".14"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#fdf6e6"/>`;
  const br = (x1, x2, y, s) => `<path d="M${x1} ${y - 5}v10M${x2} ${y - 5}v10M${x1} ${y}H${x2}" stroke="${INK}" stroke-width="1.600" fill="none"/>${T((x1 + x2) / 2, y + 20, s, 13.5)}`;
  const say = (x, y, s, tx, ty, size = 14) => { const w = s.length * size + 18; return `<path d="M${x - 7} ${y + 10}L${tx} ${ty}L${x + 7} ${y + 10}Z" fill="${WHITE}"/><g class="lb"><rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="30" rx="15" fill="${WHITE}"/>${T(x, y + size * .36, s, size)}</g>`; };

  // ========== おなかの おと（きほん・しくみ） ==========
  add('trb-look', '320 236', 'しずかなときにおなかのおとがきこえたら、とけいをみる。ごはんのまえとたべて1じかんあとでは、どちらがよくきこえるかくらべる', `${bg(236, '#dfe9dc')}<rect x="160" width="160" height="236" fill="#f3e6d6"/>
    ${kid(98, 40, .6, { mouth: 'flat' })}${kid(258, 40, .6, { mouth: 'flat' })}
    ${table(170, 236)}<path d="M160 0V236" stroke="${WHITE}" stroke-width="4"/>
    ${clock(33, 66, 24, 11, 40)}${clock(193, 66, 24, 13, 0)}
    <ellipse cx="98" cy="190" rx="42" ry="8" fill="#a5724a" opacity=".5"/><ellipse cx="98" cy="187" rx="40" ry="8" fill="${WHITE}"/><ellipse cx="98" cy="186" rx="30" ry="5" fill="#e4dfd2"/>${onigiri(84, 173, .8)}${onigiri(112, 173, .8)}
    <ellipse cx="258" cy="190" rx="42" ry="8" fill="#a5724a" opacity=".5"/><ellipse cx="258" cy="187" rx="40" ry="8" fill="${WHITE}"/><ellipse cx="258" cy="186" rx="30" ry="5" fill="#e4dfd2"/><path d="M246 186h.1M262 188h.1M270 185h.1" stroke="#c9b48a" stroke-width="2.500" stroke-linecap="round"/>
    ${T(30, 118, 'グー？', 14, RED, 'middle', 700)}${T(190, 118, 'グー？', 14, RED, 'middle', 700)}
    ${tag(80, 19, 'ごはんの まえ')}${tag(240, 19, 'たべて 1じかん')}${tag(160, 217, 'どっちが よく きこえる？', null, null, 13)}`);

  add('tr-switch', '320 236', 'しょくじをすると、いとちょうはたべものをまぜながらすこしずつおくる。たべものがなくなると、くうふくのときのうごきにきりかわる', `${bg(236, '#e5b844')}<rect x="160" width="160" height="236" fill="#dcae3c"/><path d="M0 0Q20 90 8 236H0ZM320 0Q300 90 312 236H320Z" fill="#c99a35"/>
    ${[82, 238].map(x => `<circle cx="${x}" cy="92" r="73" fill="${WHITE}"/><circle cx="${x}" cy="92" r="68" fill="#fbe9dc"/>`).join('')}
    ${gut('M37 118C36 146 50 142 58 142H106C122 142 122 132 112 132', 13)}${stom(82, 82, .86, { food: 1 })}
    <path d="M76 82A14 11 0 1 1 82 104" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M84 97L74 104L85 110Z" fill="${WHITE}"/>
    ${arrow(62, 150, 90, 20, '#e09d62', 6)}
    ${gut('M193 118C192 146 206 142 214 142H262C278 142 278 132 268 132', 13)}${stom(238, 82, .86, { pinch: 1 })}
    ${arrow(280, 78, 270, 14, RED, 7)}${arrow(222, 80, 90, 14, RED, 7)}
    <circle cx="160" cy="92" r="15" fill="${WHITE}"/>${next(157, 92)}
    ${tag(82, 186, 'たべた ときの うごき')}${tag(82, 211, 'まぜて すこしずつ')}${tag(238, 186, 'からっぽ')}${tag(238, 211, 'くうふくの うごきへ')}`);

  const face = k => k === 'zz' ? `<path d="M4 -6q5 5 10 0M24 -6q5 5 10 0" stroke="${INK}" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M16 6q3 3 6 0" stroke="${INK}" stroke-width="2.200" fill="none" stroke-linecap="round"/>` : k === 'oh' ? `<path d="M4 -10L13 -5L4 0M34 -10L25 -5L34 0" stroke="${INK}" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="19" cy="10" rx="5" ry="6" fill="#8e3b30"/>` : `<circle cx="9" cy="-6" r="3" fill="${INK}"/><circle cx="29" cy="-6" r="3" fill="${INK}"/><path d="M15 6h8" stroke="${INK}" stroke-width="2.200" stroke-linecap="round"/>`;
  add('tr-phases', '320 238', 'くうふくのときのうごきは、1き：ほとんどうごかない、2き：ときどきばらばらにちぢむ、3き：つよくそろってしぼる（5から8ふんほど）、の3つをくりかえす', `${bg(238, '#c9dbe3')}<rect x="140" width="92" height="238" fill="#e3e6cf"/><rect x="232" width="88" height="238" fill="#f4cdb4"/>
    <path d="M0 160H320V238H0Z" fill="${INK}" opacity=".07"/>
    ${stom(82, 60, .74, { up: 54, extra: face('zz') })}${T(122, 30, 'z', 15, '#5f7f93', 'middle', 700)}${T(132, 20, 'z', 12, '#5f7f93', 'middle', 700)}
    ${stom(188, 60, .66, { up: 58, extra: face('') })}<path d="M226 38q5 5 1 11M171 52q-5 5 0 11" stroke="#c08a3e" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${stom(272, 60, .6, { up: 62, pinch: 1, extra: `<g transform="translate(-1 -20) scale(.9)">${face('oh')}</g>` })}${arrow(303, 60, 270, 9, RED, 6)}${arrow(249, 60, 90, 9, RED, 6)}
    ${paper(10, 112, 300, 62)}<path d="M24 166V124" stroke="#8a7a69" stroke-width="2"/><path d="M24 118L19 127H29Z" fill="#8a7a69"/><path d="M24 166H304" stroke="#8a7a69" stroke-width="1.600"/>
    <path d="M24 164H142" stroke="#4f7fa8" stroke-width="3"/><path d="M142 164L148 155L153 164H166L171 149L176 164L183 160L188 164H202L207 146L212 164L221 158L227 164H234" stroke="#8a8f3e" stroke-width="2.600" fill="none" stroke-linejoin="round"/><path d="${zig(234, 164, 54, 40, 9)}" stroke="${RED}" stroke-width="2.600" fill="none" stroke-linejoin="round"/><path d="M288 164H304" stroke="#4f7fa8" stroke-width="3"/>
    ${T(34, 129, 'いの つよさ', 11.5, '', 'start')}
    ${T(80, 196, '1き', 16, '', 'middle', 700)}${T(186, 196, '2き', 16, '', 'middle', 700)}${T(276, 196, '3き', 16, '', 'middle', 700)}${T(80, 214, 'しずか', 13)}${T(186, 214, 'ときどき', 13)}${T(276, 212, 'つよく', 13)}${T(276, 228, '5〜8ふん', 13)}`);

  add('tr-cycle', '320 222', '1きから3きまでの1まわりは80から120ぷん。たべるまで1じかんはんから2じかんごとにつよい3きがくる', `${bg(222, '#dcebee')}<path d="M0 132H320V222H0Z" fill="#d6c09b"/>
    ${[56, 160, 264].map(x => `<circle cx="${x}" cy="62" r="31" fill="#f4cdb4"/>${stom(x - 1, 64, .4, { pinch: 1, up: 58 })}${arrow(x + 27, 62, 270, 6, RED, 5)}${arrow(x - 17, 60, 90, 6, RED, 5)}${T(x, 24, 'グー', 16, RED, 'middle', 700)}<path d="${zig(x - 10, 132, 20, 28, 5)}" fill="#e9a08d" stroke="${RED}" stroke-width="2.400" stroke-linejoin="round"/>`).join('')}
    ${[[0, 46], [66, 150], [170, 254], [274, 310]].map(([a, b], i) => i === 0 ? `<path d="M0 132H14L19 125L24 132H30L35 122L40 132H46" stroke="#8a8f3e" stroke-width="2.400" fill="none" stroke-linejoin="round"/>` : i === 3 ? '<path d="M274 132H306" stroke="#4f7fa8" stroke-width="3"/><path d="M318 132L306 125V139Z" fill="#4f7fa8"/>' : `<path d="M${a} 132H${b - 34}" stroke="#4f7fa8" stroke-width="3"/><path d="M${b - 34} 132L${b - 29} 125L${b - 24} 132H${b - 17}L${b - 12} 121L${b - 7} 132H${b}" stroke="#8a8f3e" stroke-width="2.400" fill="none" stroke-linejoin="round"/>`).join('')}
    ${br(56, 157, 154, '80〜120ぷん')}${br(163, 264, 154, '80〜120ぷん')}${T(296, 154, 'じかん', 12)}
    ${T(160, 209, 'つよい うごきが くりかえし くる', 13)}`);

  add('tr-migrate', '320 262', '3きのつよいしぼりは、やく6わりがいからはじまり、のこりはしょうちょうのはじめのほうからはじまる。そこからちょうのしたへなみのようにつたわる', `${bg(262, '#cfe0df')}<path d="M18 262C22 200 6 150 14 96C18 50 34 20 40 0H190C196 20 212 50 216 96C224 150 208 200 212 262Z" fill="#f3cfae"/><path d="M190 0C196 20 212 50 216 96C224 150 208 200 212 262H196C194 200 206 150 200 96C196 50 184 20 178 0Z" fill="#e6b58e"/><path d="M34 262C38 200 24 150 30 96C36 52 46 20 52 0H176C184 20 194 52 198 96C204 150 192 200 194 262Z" fill="#fbe9dc"/>
    ${gut('M70 124C54 122 48 136 50 150C52 164 66 166 84 162C100 158 110 150 124 154C140 160 170 146 176 162C182 180 160 184 130 182C100 180 60 174 54 190C48 208 70 212 100 210C130 208 172 204 174 220C176 238 150 238 126 238H72', 18)}
    <path d="M124 154C140 160 170 146 176 162C182 180 160 184 130 182C100 180 60 174 54 190C48 208 70 212 100 210C130 208 172 204 174 220" stroke="${RED}" stroke-width="3" fill="none" stroke-dasharray="2 11" stroke-linecap="round"/>
    ${stom(122, 74, .92, { pinch: 1, up: 90 })}${arrow(168, 72, 270, 10, RED, 7)}${arrow(106, 72, 90, 10, RED, 7)}
    ${[[92, 160, -14], [150, 183, 184], [84, 210, 2]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-6 -7L8 0L-6 7Z" fill="${RED}" stroke="${WHITE}" stroke-width="1.500" stroke-linejoin="round"/></g>`).join('')}<g transform="translate(112 238) rotate(180)"><path d="M-6 -7L8 0L-6 7Z" fill="${RED}" stroke="${WHITE}" stroke-width="1.500" stroke-linejoin="round"/></g>
    ${tag(249, 44, 'やく 6わりは いから', 138, 72, 11.5)}
    ${tag2(258, 122, 'のこりは ちょうの', 'はじめから', [[126, 155]], 11.5)}
    ${tag2(268, 208, 'したへ', 'つたわる', [[175, 219]], 12.5)}`);

  add('tr-phase3-sound', '320 212', 'つよくしぼるなみが、くだのなかのガスとえきたいをおしながすときに、グーとおおきなおとがでる', `${tissue(212)}
    ${tube(104, 42, 74, `<path d="M96 118Q130 112 166 118T240 118T330 118V146H86Z" fill="${LQ}"/><path d="M96 118Q130 112 166 118T240 118T330 118" stroke="#cfe5ee" stroke-width="4" fill="none"/><path d="M-10 124H46L56 146H-10Z" fill="${LQ}"/>${[[126, 92, 13], [160, 82, 10], [196, 96, 15], [236, 80, 11], [276, 94, 14], [150, 130, 6], [220, 132, 7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fdf6ee" stroke="#e8c2ba" stroke-width="1.500"/><circle cx="${x - r * .35}" cy="${y - r * .35}" r="${f1(r * .25)}" fill="#fff"/>`).join('')}`)}
    ${arrow(74, 88, 180, 26, RED, 11)}${arrow(74, 120, 0, 26, RED, 11)}${arrow(126, 104, 90, 14, '#e09d62', 7)}
    ${T(74, 40, 'ぎゅーっ', 17, '#a34a38', 'middle', 700)}
    <g transform="translate(8 0)">${wav(272, 34, 1, RED, 3)}</g>${T(222, 42, 'グー！', 27, RED, 'middle', 700)}
    ${arrow(232, 180, 90, 56, '#e09d62', 9)}${tag(118, 190, 'ガス', 196, 98)}${tag(280, 190, 'えきたい', 258, 130)}`);

  const book = (x, y, r, c, d) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-22 -28H22V30H-22Z" fill="${INK}" opacity=".12" transform="translate(3 3)"/><rect x="-22" y="-28" width="44" height="56" rx="3" fill="${c}"/><path d="M-22 -26Q-22 -28 -20 -28H-15V28H-20Q-22 28 -22 26Z" fill="${d}"/><rect x="-10" y="-20" width="26" height="12" rx="2" fill="#fdf6e6"/></g>`;
  add('tr-duration', '320 226', 'くうふくのしゅうしゅくは10から20ぷんというかいせつもあるが、ろんぶんではいちばんつよい3きそのものは5から8ふんほど', `${bg(226, '#d9b98d')}<path d="M0 50H320M0 118H320M0 186H320" stroke="#cda878" stroke-width="2"/>
    ${paper(100, 14, 212, 198)}${[0, 5, 10, 15, 20].map(n => `<path d="M${112 + n * 9.2} 30V172" stroke="#dccdb0" stroke-width="1.500" stroke-dasharray="3 4"/>${T(112 + n * 9.2, 190, n, 13)}`).join('')}
    <path d="M112 172H300" stroke="${INK}" stroke-width="2"/>${T(300, 206, 'ふん', 12, '', 'end')}
    ${book(46, 56, -7, '#6a98bd', '#4f7b9e')}
    <rect x="204" y="48" width="92" height="30" rx="5" fill="#e5b844"/><path d="M204 70H296V73Q296 78 291 78H209Q204 78 204 73Z" fill="#c99a35"/>${T(250, 67, '10〜20ぷん', 13.5)}
    <g transform="translate(46 138) rotate(5)">${paper(-22, -28, 44, 56)}<path d="M-15 -19H15" stroke="${INK}" stroke-width="3"/><path d="M-15 -11H15M-15 -5H15M-15 17H15M-15 22H6" stroke="#b9ab93" stroke-width="2"/><path d="${zig(-14, 11, 28, 11, 6)}" stroke="${RED}" stroke-width="1.800" fill="none"/></g>
    <rect x="158" y="114" width="27.600" height="30" rx="4" fill="${RED}"/><path d="M158 136H185.600V140Q185.600 144 181.600 144H162Q158 144 158 140Z" fill="#a34a38"/>${T(192, 134, '5〜8ふん', 14, '', 'start')}
    ${tag(48, 101, 'かいせつ')}${tag2(50, 194, 'ろんぶんの', '3き', [], 12)}`);

  // イヌ（右むき）。原点は 足もとの まんなか
  const dog = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${shadow(0, 0, 52, 5)}<path d="M-38 -58Q-60 -62 -58 -86" stroke="#a8784c" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-26 -40L-24 0H-14L-10 -40ZM14 -40L12 0H22L28 -40Z" fill="#a8784c"/><path d="M-42 -52C-44 -68 -28 -72 -8 -70L18 -72L30 -92L54 -78L42 -56C42 -36 16 -32 0 -33C-20 -30 -40 -34 -42 -52Z" fill="#c9966a"/><path d="M-42 -52C-46 -34 -40 -26 -42 0H-31C-29 -16 -18 -24 -16 -40ZM22 -46L25 0H36L41 -52Z" fill="#c9966a"/><path d="M-30 -36C-10 -30 16 -32 34 -40C28 -30 -20 -26 -30 -36Z" fill="#f0dcc0"/><path d="M28 -70L48 -58" stroke="${RED}" stroke-width="7" stroke-linecap="round"/><circle cx="46" cy="-90" r="17" fill="#c9966a"/><path d="M50 -94C62 -94 74 -88 73 -80C72 -73 58 -72 48 -76Z" fill="#f0dcc0"/><ellipse cx="72" cy="-86" rx="4.500" ry="3.500" fill="${INK}"/><circle cx="53" cy="-95" r="2.600" fill="${INK}"/><path d="M40 -106C28 -106 24 -90 29 -76C38 -74 44 -88 45 -102Z" fill="#8a5f3b"/></g>`;
  const dots = (a, r = 5) => a.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e5b844"/><circle cx="${x - r * .3}" cy="${y - r * .35}" r="${f1(r * .32)}" fill="#fbf1d9"/>`).join('');
  add('tr-motilin', '320 246', 'ひととイヌでは、ちょうからでるホルモンのモチリンがあいずをだす。1977ねん、ぐんまだいがくのいとうぜんたちは、イヌで、しょくじとしょくじのあいだはモチリンがたかく、いのくうふくのうごきをうごかしているとしめした', `${room(246, 206, '#d6e2df', '#c9b48f')}
    <path d="M64 186L112 134L114 164Z" fill="${WHITE}"/><g transform="translate(58 230) scale(-1 1)">${dog(0, 0, .74)}</g><path d="M8 230H36L32 240H12Z" fill="#6a98bd"/><ellipse cx="22" cy="230" rx="14" ry="3" fill="#4f7b9e"/>
    <rect x="104" y="38" width="210" height="164" rx="26" fill="${WHITE}"/><rect x="109" y="43" width="200" height="154" rx="22" fill="#fbe9dc"/>
    ${gut('M124 164C134 150 142 156 154 166S180 178 194 164', 20)}
    <path d="M109 83C150 76 190 88 236 82" stroke="#c9634e" stroke-width="25" fill="none"/><path d="M109 83C150 76 190 88 236 82" stroke="#e79a86" stroke-width="18" fill="none"/>
    ${dots([[128, 140], [150, 134], [178, 142], [136, 118], [166, 114], [126, 82], [150, 84], [174, 83], [198, 85]])}
    ${arrow(151, 98, 0, 22, '#e09d62', 6)}
    ${stom(258, 100, .62, { pinch: 1, up: 58 })}${arrow(236, 82, 90, 16, '#a34a38', 7)}${arrow(294, 100, 270, 6, RED, 6)}
    ${T(124, 64, 'ち', 14)}${tag(228, 148, 'モチリン', 178, 142)}${tag(244, 180, 'ちょう', 182, 171)}${T(290, 64, 'い', 14)}
    ${tag(160, 20, '1977ねん いとうさんたち（イヌ）')}`);

  const drip = (x, y, c, d) => `<path d="M${x} ${y - 4}V${y + 66}M${x - 11} ${y + 67}H${x + 11}M${x - 9} ${y - 4}H${x + 1}" stroke="#8b99a1" stroke-width="3" stroke-linecap="round"/><path d="M${x - 19} ${y}H${x + 1}Q${x + 3} ${y + 26} ${x - 5} ${y + 30}H${x - 13}Q${x - 21} ${y + 26} ${x - 19} ${y}Z" fill="#edf4f5"/><path d="M${x - 19} ${y + 8}H${x + 1.500}Q${x + 2} ${y + 25} ${x - 5} ${y + 28}H${x - 13}Q${x - 20} ${y + 25} ${x - 19} ${y + 8}Z" fill="${c}"/><path d="M${x - 9} ${y + 30}V${y + 38}Q${x - 9} ${y + 50} ${x - 22} ${y + 48}" stroke="${d}" stroke-width="2" fill="none"/>`;
  add('tr-ghrelin', '320 246', 'いからでるホルモンのグレリンをてんてきすると、つよいしぼりがやく12ふんごにきた。しょくえんすいだけのときはやく95ふんご', `${bg(246, '#d6e2df')}<rect y="36" width="320" height="84" fill="#f6e3b4"/><rect y="124" width="320" height="84" fill="#cfe2ea"/>
    ${drip(30, 44, '#e5b844', '#c99a35')}${drip(30, 132, '#a9cfdf', '#7fb0c6')}
    ${[[106, 129], [194, 288]].map(([y, x]) => `<path d="M106 ${y}H298" stroke="#fdf6e6" stroke-width="9" stroke-linecap="round"/><path d="M106 ${y}H${x}" stroke="${RED}" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 8"/><circle cx="106" cy="${y}" r="5" fill="${INK}"/><circle cx="${x}" cy="${y}" r="6" fill="${RED}"/>${stom(x, y - 38, .4, { pinch: 1, up: 58 })}${arrow(x - 13, y - 42, 90, 6, RED, 5)}`).join('')}
    ${T(172, 76, 'やく 12ふん', 15, '', 'start', 700)}${T(246, 164, 'やく 95ふん', 15, '', 'end', 700)}
    ${T(38, 62, 'グレリン', 13, '', 'start')}${T(38, 78, 'を てんてき', 11.5, '', 'start')}${T(38, 148, 'しょくえんすい', 11.5, '', 'start')}
    <path d="M106 216H298M106 212v8M298 212v8" stroke="${INK}" stroke-width="1.600"/>${T(106, 235, '0', 13)}${T(288, 235, '100ぷん', 13)}
    ${T(160, 23, '2006ねん ベルギーの タックたち（9にん）', 13)}`);

  add('tr-eat-stop', '320 242', 'たべると、モチリンはさがり、くうふくのうごきはとまる。いがたべたときのうごきをしているあいだ、モチリンはひくいまま', `${room(242, 214, '#dfe9dc', '#d8bd97')}
    ${kid(108, 4, .94, { mouth: 'open', eye: 'shut', arms: 0, long: 262, win: `${wgut}${stom(116, 178, .62, { food: 1, up: 74 })}` })}
    ${limb('M62 140C40 152 28 142 58 112', '#c99a35', 21)}${limb('M62 140C40 152 28 142 58 112', '#e5b844', 17)}${onigiri(82, 96, 1.15)}<circle cx="65" cy="107" r="9" fill="#f3cfae"/>${limb('M158 140C178 160 182 182 172 202', '#c99a35', 21)}<circle cx="171" cy="208" r="9.500" fill="#e6b58e"/>
    <rect x="208" y="28" width="100" height="112" rx="14" fill="${WHITE}"/><rect x="213" y="33" width="90" height="102" rx="10" fill="#f0e2c4"/>
    <path d="M213 118H303V125Q303 135 293 135H223Q213 135 213 125Z" fill="#e79a86"/>${dots([[230, 48], [248, 56], [238, 68], [256, 44], [252, 74]], 5.500).replace(/<circle/g, '<circle opacity=".4"')}${dots([[240, 126]], 5.500)}
    ${arrow(280, 112, 180, 58, '#6a98bd', 10)}
    ${tag(258, 156, 'モチリン さがる')}
    ${tag2(249, 206, 'くうふくの うごきは', 'おやすみ', [], 11.5)}`);

  const broom = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 -74V-14" stroke="#8a6449" stroke-width="5" stroke-linecap="round"/><rect x="-9" y="-18" width="18" height="8" rx="2" fill="${RED}"/><path d="M-9 -10H9L17 14Q0 19 -17 14Z" fill="#e5b844"/><path d="M-5 -9L-9 14M0 -9V15M5 -9L9 14" stroke="#c99a35" stroke-width="1.800"/></g>`;
  add('tr-housekeeper', '320 226', '3きのつよいしぼりは、しょうかしきれなかったかすやさいきんを、しょうちょうからだいちょうのほうへおしながす。けんきゅうしゃはハウスキーパー（そうじがかり）とよぶ。おそうじはたとえ', `${tissue(226)}
    ${tube(96, 40, 56, `${crumb(136, 116, 1.1)}${crumb(176, 78, .8)}${crumb(200, 118)}${crumb(262, 84, .9)}${germ(152, 86, 20)}${germ(222, 92, -10)}${germ(176, 106, 8, .9)}${germ(254, 116, 14)}${germ(292, 100, -18)}`)}
    ${broom(116, 110, 22)}
    ${arrow(56, 82, 180, 20, RED, 9)}${arrow(56, 110, 0, 20, RED, 9)}
    ${arrow(306, 38, 90, 32, '#c97f3e', 9)}${tag(212, 38, 'だいちょうへ', null, null, 13)}${tag(50, 24, 'しょうちょう')}
    ${tag(98, 160, 'かす', 136, 118)}${tag(236, 160, 'さいきん', 254, 116)}
    ${T(160, 194, 'ハウスキーパー（そうじがかり）', 15, '', 'middle', 700)}${T(160, 214, '※ はたらきを あらわす たとえ', 12)}`);

  add('tr-bacteria', '320 232', 'このうごきがほとんどないひとでは、しょうちょうでさいきんがふえすぎていることがある', `${tissue(232)}<path d="M-10 120Q80 104 160 118T330 114" stroke="#ecb9aa" stroke-width="20" fill="none"/>
    ${tube(72, 27, 60, `${germ(230, 66, -8)}${germ(284, 80, 12)}`)}${arrow(184, 72, 90, 60, '#e09d62', 9)}${arrow(60, 64, 180, 15, RED, 8)}${arrow(60, 80, 0, 15, RED, 8)}
    ${tube(182, 27, null, [...Array(20)].map((_, i) => germ(16 + (i % 10) * 32 + (i > 9 ? 12 : 0), i > 9 ? 194 : 171, [8, -14, 22, -6, 12, -20, 4][i % 7], .92)).join('') + [30, 94, 158, 222, 286].map((x, i) => germ(x, 183, i % 2 ? 160 : 190, .8)).join(''))}
    ${tag(160, 24, 'なみが ある', null, null, 13)}${tag(72, 134, 'なみが ない', null, null, 13)}${tag(230, 134, 'さいきんが ふえすぎ', null, null, 13)}`);

  add('tr-hunger-link', '320 252', 'いからはじまるつよいしぼりは、おなかがすいたというかんじのあいずにもなっている。でもグーとなる＝おなかがすいた、ではない。おなかがいっぱいのときもなる', `${bg(252, '#dcebee')}<rect x="160" width="160" height="252" fill="#f7d9b8"/><path d="M0 214H160V252H0Z" fill="#b9cdd2"/><path d="M160 214H320V252H160Z" fill="#dcb68c"/>
    ${kid(74, 42, .7, { mouth: 'wave', brow: '<path d="M-27 -10L-13 -14M27 -10L13 -14" stroke="#5a4334" stroke-width="3" stroke-linecap="round"/>', win: `${wgut}${stom(116, 178, .62, { pinch: 1, up: 70 })}` })}
    ${kid(234, 42, .7, { mouth: 'smile', eye: 'shut', top: ['#5f9f7f', '#477f63'], hair: 'c', style: 'bob', win: `${wgut}${stom(116, 178, .62, { food: 1, up: 70 })}` })}
    <path d="M160 0V252" stroke="${WHITE}" stroke-width="4"/>
    ${say(76, 22, 'おなか すいた', 88, 46, 13)}${say(236, 22, 'いっぱい', 246, 46, 13)}
    ${T(138, 130, 'グー', 16, RED, 'middle', 700)}${wav(131, 146, .7)}${T(299, 130, 'グー', 16, RED, 'middle', 700)}${wav(292, 146, .7)}
    ${tag(80, 233, 'しぼりが あいずに')}${tag(240, 233, 'いっぱいでも なる')}`);

  add('tr-look', '320 232', 'グーとおおきくなったらとけいをみる。つぎのごはんまでに、もういちどおおきなグーがきたら、なんぷんあいたか。1じかんはんから2じかんかよそうしてたしかめる', `${bg(232, '#f3e6d6')}<rect y="152" width="320" height="80" fill="#c08a5c"/><rect y="152" width="320" height="6" fill="#d9ab7f"/>
    ${kid(160, 40, .56, { mouth: 'o', brow: '<path d="M-27 -13Q-19 -19 -12 -14M27 -13Q19 -19 12 -14" stroke="#5a4334" stroke-width="3" fill="none" stroke-linecap="round"/>', long: 200 })}<rect y="152" width="320" height="80" fill="#c08a5c"/><rect y="152" width="320" height="6" fill="#d9ab7f"/>
    ${clock(56, 84, 38, 9, 30)}${clock(264, 84, 38, 11, 15)}
    <g transform="translate(160 180) rotate(-3)"><rect x="-32" y="-12" width="64" height="26" rx="2" fill="#a5724a" opacity=".5" transform="translate(2 3)"/><rect x="-32" y="-12" width="64" height="26" rx="2" fill="${WHITE}"/><path d="M-24 -4H-4M-24 4H4" stroke="#b9ab93" stroke-width="2"/><path d="M6 6L30 -16" stroke="#6a98bd" stroke-width="5" stroke-linecap="round"/><path d="M3 9L5 4L9 7Z" fill="${INK}"/></g>
    <path d="M60 138Q160 162 254 139" stroke="#e09d62" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M268 134L250 131L255 148Z" fill="#e09d62"/>
    ${T(56, 34, 'グー！', 19, RED, 'middle', 700)}${T(264, 34, 'グー？', 19, RED, 'middle', 700)}
    ${tag(160, 149, 'なんぷん？', null, null, 13)}${tag(160, 209, 'よそう：1じかんはん〜2じかん？', null, null, 13)}`);

  // ========== おなかの おとの れきし ==========
  const roll = (x1, y1, x2, y2, w = 15, c = ['#f7efdc', '#ddd0b2', '#c4b48f']) => { const L = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; return `<g transform="translate(${x1} ${y1}) rotate(${f1(a)})"><rect y="${-w / 2}" width="${f1(L)}" height="${w}" fill="${c[0]}"/><rect y="${w * .12}" width="${f1(L)}" height="${w * .38}" fill="${c[1]}"/><path d="M${f1(L * .3)} ${-w / 2}L${f1(L * .22)} ${w / 2}M${f1(L * .72)} ${-w / 2}L${f1(L * .64)} ${w / 2}" stroke="${c[2]}" stroke-width="1.400"/><ellipse cx="0" cy="0" rx="${w * .22}" ry="${w / 2}" fill="${c[1]}"/><ellipse cx="${f1(L)}" cy="0" rx="${w * .22}" ry="${w / 2}" fill="${c[2]}"/></g>`; };
  // きの つつ：はしが ひろい。(0,0)→右へ 長さ L
  const wood = (x, y, r, L = 120, k = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><path d="M0 -14Q8 -14 12 -9H${L - 12}Q${L - 8} -14 ${L} -14V14Q${L - 8} 14 ${L - 12} 9H12Q8 14 0 14Z" fill="#b0835a"/><path d="M0 4H${L}V14Q${L - 8} 14 ${L - 12} 9H12Q8 14 0 14Z" fill="#8a6449"/><path d="M14 -5H${L - 16}" stroke="#d3a879" stroke-width="3" stroke-linecap="round"/><path d="M${L / 2} -9V9M${L / 2 + 4} -9V9" stroke="#6d4c36" stroke-width="1.600"/><ellipse cx="0" cy="0" rx="5" ry="14" fill="#9a7250"/><ellipse cx="0" cy="0" rx="2" ry="5" fill="#4a3426"/></g>`;
  const heart = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 16C-16 4 -20 -4 -17 -11C-13 -19 -3 -17 0 -9C3 -17 13 -19 17 -11C20 -4 16 4 0 16Z" fill="${RED}"/><path d="M0 16C16 4 20 -4 17 -11C15 -15 12 -16 9 -16C13 -6 8 6 0 16Z" fill="#a34a38"/><path d="M-13 -7Q-11 -13 -6 -12" stroke="#eda398" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  const oldroom = (h, y, wall = '#d9cdb4', floor = '#a98260') => `${bg(h, wall)}<rect y="${y - 44}" width="320" height="44" fill="#bfae8f"/><path d="M0 ${y - 44}H320" stroke="#a89573" stroke-width="3"/><path d="M40 ${y - 40}v36M100 ${y - 40}v36M160 ${y - 40}v36M220 ${y - 40}v36M280 ${y - 40}v36" stroke="#ae9c7b" stroke-width="2"/><rect y="${y}" width="320" height="${h - y}" fill="${floor}"/><path d="M0 ${y}H320" stroke="#8a6449" stroke-width="3"/>`;
  const win = (x, y, w, h) => `<rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" fill="#f7efdc"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#bcd8e2"/><path d="M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}" stroke="#f7efdc" stroke-width="3"/>`;

  add('trh-ear', '320 226', 'ちょうしんきができるまえ、いしゃはかんじゃのからだにじかにみみをあてて、なかのおとをきいていた', `${oldroom(226, 188)}${win(20, 24, 50, 62)}
    <rect x="6" y="104" width="12" height="96" rx="4" fill="#7d5a42"/><rect x="292" y="136" width="12" height="64" rx="4" fill="#7d5a42"/><rect x="12" y="166" width="286" height="20" fill="#8a6449"/><rect x="16" y="148" width="280" height="22" rx="8" fill="#f7efdc"/><path d="M16 160H296V162Q296 170 288 170H24Q16 170 16 162Z" fill="#ddd0b2"/>
    <ellipse cx="50" cy="142" rx="34" ry="13" fill="${WHITE}"/><path d="M20 146Q50 160 84 146Q80 156 50 156T20 146Z" fill="#ddd0b2"/>
    <path d="M78 122C100 106 150 104 176 116L186 152H78Z" fill="#cfe0df"/><path d="M78 142L186 140V152H78Z" fill="#a9c2c2"/>
    ${side(56, 124, .5, { body: false, eye: 'down', rot: 0, mouth: 'smile' }).replace('scale(0.5 0.5)', 'rotate(-90) scale(.5)')}
    <path d="M14 148C16 134 34 136 50 139C64 137 80 132 88 146Q84 157 50 157T14 148Z" fill="${WHITE}"/><path d="M16 151Q50 158 87 149Q82 157 50 157T16 151Z" fill="#ddd0b2"/>
    <path d="M170 116C200 104 270 112 296 128V162H166Z" fill="#6a98bd"/><path d="M166 146H296V162H166Z" fill="#4f7b9e"/><path d="M172 114C180 126 176 146 168 162H184C194 144 190 124 184 111Z" fill="#f7efdc"/>
    <path d="M168 54C196 34 246 44 262 84L268 188H214L206 122C188 116 172 96 160 84Z" fill="#4a4f5e"/><path d="M232 46C250 54 258 68 262 84L268 188H246C250 130 252 80 232 46Z" fill="#363a47"/><path d="M168 54C160 62 156 74 160 86L172 92C170 76 174 64 182 52Z" fill="${WHITE}"/>
    ${limb('M206 94C214 118 206 132 190 140', '#363a47', 17)}<circle cx="184" cy="142" r="8.500" fill="#e6b58e"/>
    ${head(158, 79, .5, { body: false, rot: -82, hair: 'c', eye: 'down', mouth: 'flat' })}
    <path d="M122 122q-7 5 -14 0M124 130q-10 8 -20 0" stroke="${RED}" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${tag(228, 22, 'じかに みみを あてる', 139, 119, 13)}${tag(284, 100, 'いしゃ', 246, 106)}${tag(52, 206, 'かんじゃ', 96, 132)}`);

  add('trh-laennec', '320 246', '1816ねん、ラエネックはしんぞうのわるいわかいじょせいをみていた。むねにみみをあてるのはふさわしくないとかんがえ、かみをまるめたつつをむねにあてると、よくきこえた', `${oldroom(246, 214)}${win(132, 48, 48, 56)}
    <path d="M40 128H52V222H40ZM40 176H112V188H40ZM102 186H112V222H102Z" fill="#7d5a42"/>
    <path d="M58 152H108C122 158 134 170 138 222H46C48 190 50 170 58 152Z" fill="#b5616e"/><path d="M58 152C50 170 48 190 46 222H70C68 196 72 172 80 152Z" fill="#964c58"/>
    ${side(84, 88, .6, { style: 'long', hair: 'c', top: '#d98a94', topD: '#b5616e', eye: 'open', mouth: 'smile' })}<path d="M72 122Q86 132 100 122L104 130Q88 142 68 130Z" fill="${WHITE}"/>
    ${limb('M78 142C82 160 96 168 112 166', '#b5616e', 13)}<circle cx="116" cy="166" r="7" fill="#f3cfae"/>${heart(98, 146, .55)}
    <path d="M197 158H279L288 224H194Z" fill="#4a4f5e"/><path d="M257 158H279L288 224H258Z" fill="#363a47"/><path d="M212 222h26M256 222h28" stroke="#2a2924" stroke-width="8" stroke-linecap="round"/>
    ${head(238, 92, .62, { hair: 'k', top: '#4a4f5e', topD: '#363a47', eye: 'shut', mouth: 'smile', rot: -8 })}<path d="M222 130L238 142L254 130L250 156H226Z" fill="${WHITE}"/><path d="M230 138L238 144L246 138L242 152H234Z" fill="#e5dcc4"/>
    ${roll(112, 134, 204, 102, 17)}
    ${limb('M210 146C196 156 182 148 176 126', '#4a4f5e', 15)}<circle cx="173" cy="118" r="8" fill="#e6b58e"/>
    <path d="M196 78q-5 -6 -2 -13M187 82q-9 -9 -4 -21" stroke="${RED}" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${tag(160, 20, '1816ねん かみを まるめた つつ', 146, 122, 13)}${tag(278, 186, 'ラエネック')}${tag(82, 230, 'しんぞうの わるい ひと', null, null, 11.5)}`);

  add('trh-heart-same', '320 246', 'かみの つつ ひとつで、しんぞうの おとも おなかの おとも きこえる', `${bg(246, '#dfe9dc')}<rect x="160" width="160" height="246" fill="#f0e2c4"/><rect y="204" width="320" height="42" fill="#c9a27c"/>
    ${[0, 160].map((d, i) => `<g transform="translate(${d} 0)">${kid(46, 30, .72, { arms: 0, eye: 'shut', long: 246, win: i ? `${wgut}${stom(116, 178, .62, { liquid: 1, up: 70 })}` : '' })}${i ? '' : `<circle cx="48" cy="146" r="23" fill="${WHITE}"/><circle cx="48" cy="146" r="20" fill="#fbe9dc"/>${heart(48, 147, .8)}`}
    ${roll(i ? 84 : 70, i ? 166 : 144, 113, i ? 154 : 118, 12)}<path d="M102 246C102 ${i ? 210 : 176} 114 ${i ? 190 : 154} 132 ${i ? 188 : 152}C150 ${i ? 190 : 154} 160 ${i ? 210 : 176} 160 246Z" fill="#6a98bd"/>${head(133, i ? 152 : 116, .41, { body: false, hair: 'k', eye: 'shut', rot: i ? -10 : -6 })}${limb(i ? 'M118 206Q102 196 99 172' : 'M118 176Q98 168 93 146', '#4f7b9e', 11)}<circle cx="${i ? 98 : 92}" cy="${i ? 164 : 139}" r="6" fill="#e6b58e"/></g>`).join('')}
    <path d="M160 0V246" stroke="${WHITE}" stroke-width="4"/>
    ${tag(42, 20, 'しんぞう')}${tag(206, 20, 'おなか')}${tag(116, 20, 'かみの つつ', 102, 127, 11.5)}
    ${tag(160, 226, 'どちらの おとも きける', null, null, 13)}`);

  add('trh-1819', '320 240', 'ラエネックはすぐにきでつつをつくり、ステトスコープとなづけた。1819ねんに、つかいかたのほんをだした。かたほうのみみできく1ぽんのつつだった', `${bg(240, '#cdbf9f')}<path d="M0 0H320V26H0Z" fill="#b8a784"/><path d="M0 96H320V240H0Z" fill="#8f6547"/><path d="M0 96H320V104H0Z" fill="#b0835a"/><path d="M0 142H320M0 190H320" stroke="#7d5640" stroke-width="2"/>
    <circle cx="66" cy="82" r="62" fill="${WHITE}"/><circle cx="66" cy="82" r="57" fill="#dfe9dc"/><path d="M12 100C16 122 40 139 66 139C92 139 114 124 120 102C96 92 84 116 66 112C44 116 34 92 12 100Z" fill="#4a4f5e"/>
    ${head(50, 78, .6, { body: false, hair: 'k', eye: 'shut', rot: 8 })}${wood(82, 84, 8, 40, .8)}<path d="M112 70C122 76 124 88 119 102L112 106Z" fill="#d98a94"/>

    <ellipse cx="96" cy="196" rx="80" ry="8" fill="${INK}" opacity=".2"/>${wood(22, 176, -4, 148, 1.02)}
    <path d="M196 208L206 92H302V204L292 212Z" fill="${INK}" opacity=".18"/><rect x="200" y="78" width="96" height="126" rx="4" fill="#3f7a5a"/><rect x="200" y="78" width="14" height="126" rx="3" fill="#2f5f45"/><path d="M296 82L302 88V208L296 203Z" fill="#f7efdc"/><path d="M200 204H296L302 209H208Q200 209 200 204Z" fill="#ddd0b2"/><rect x="222" y="92" width="66" height="30" rx="3" fill="#f7efdc"/>${T(255, 113, '1819', 17, '', 'middle', 700)}<rect x="221" y="86" width="68" height="110" rx="3" fill="none" stroke="#e5b844" stroke-width="1.600"/>${wood(230, 172, -32, 60, .8)}
    ${tag(178, 24, 'かたほうの みみで きく', 80, 82, 12)}${tag(94, 214, 'きの つつ（かたみみ）', 100, 174)}${tag(248, 225, 'つかいかたの ほん', null, null, 12)}`);

  add('trh-children', '320 254', 'こどもたちがきのぼうのかたはしでおとをつたえてあそぶのをみておもいついた、というはなしもじてんにかかれている。たしかなきろくがそろっているのは1816ねんのかみのつつのほう', `${bg(254, '#cfe3e8')}${cloud(60, 34, .9)}${cloud(286, 62, .7)}<path d="M0 118Q80 100 160 112T320 106V190H0Z" fill="#a9c79a"/>${tree(24, 126, 1.100)}${tree(298, 122, 1.200)}<path d="M0 150H320V200H0Z" fill="#c9b98f"/>
    ${shadow(160, 176, 120, 8)}
    ${person(48, 180, 1.9, { top: '#c9634e', bottom: '#5a5f70', arm: '<path d="M6 -21L10 -17M-6 -21L-3 -15L5 -14" stroke="#a34a38" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' })}
    <path d="M96 156L90 178M224 142L232 178" stroke="#7d5640" stroke-width="7" stroke-linecap="round"/><g transform="rotate(-4 160 146)"><rect x="72" y="138" width="172" height="17" rx="4" fill="#b0835a"/><rect x="72" y="147" width="172" height="8" rx="3" fill="#8a6449"/><path d="M92 143H150M168 142H214" stroke="#d3a879" stroke-width="2.500" stroke-linecap="round"/><ellipse cx="73" cy="146.500" rx="4" ry="8.500" fill="#e3c49a"/></g>
    <circle cx="66" cy="148" r="5" fill="#f3cfae"/><path d="M66 148L74 150" stroke="#7d8b93" stroke-width="2.500" stroke-linecap="round"/><path d="M67 137l-3 -7M75 134v-8" stroke="${RED}" stroke-width="2.600" stroke-linecap="round"/>
    <path d="M250 190C240 186 246 172 262 172H288Q304 174 302 191H252Z" fill="#5a5f70"/><path d="M244 189h12" stroke="#3a3833" stroke-width="6" stroke-linecap="round"/><path d="M260 154C278 150 296 160 298 181Q276 186 256 180Q252 162 260 154Z" fill="#6a98bd"/><path d="M284 156C292 162 297 170 298 181Q290 184 282 184Q290 170 284 156Z" fill="#4f7b9e"/>${limb('M266 164C260 172 254 176 250 178', '#4f7b9e', 8)}<circle cx="248" cy="179" r="4.500" fill="#f3cfae"/>${head(268, 136, .44, { body: false, hair: 'c', style: 'bob', eye: 'shut', rot: -6 })}
    ${[112, 144, 176].map(x => `<path d="M${x} 126q7 -5 14 -1" stroke="${RED}" stroke-width="2.800" fill="none" stroke-linecap="round"/>`).join('')}${next(204, 119, RED)}
    <path d="M0 200H320V254H0Z" fill="#a9855f"/>${roll(24, 236, 76, 220, 16)}
    ${tag(160, 78, 'つたわる はなし', null, null, 13)}${T(92, 222, 'たしかな きろく', 13, '#fff', 'start', 700)}${T(92, 241, '1816ねんの かみの つつ', 13, '#fff', 'start')}`);

  const cat = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${shadow(0, 0, 40, 5)}<path d="M-26 -8C-48 -4 -52 -22 -44 -34" stroke="#c47f45" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M0 -70C-22 -62 -32 -30 -30 -10C-29 0 -20 2 0 2S29 0 30 -10C32 -30 22 -62 0 -70Z" fill="#e0a066"/><path d="M10 -66C24 -56 32 -30 30 -10C29 0 20 2 8 2C22 -16 22 -44 10 -66Z" fill="#c47f45" opacity=".6"/><path d="M0 -56C-10 -50 -12 -34 -8 -26Q0 -18 8 -26C12 -34 10 -50 0 -56Z" fill="#fbeedb"/><path d="M0 -20V0" stroke="#c47f45" stroke-width="1.800"/><ellipse cx="-10" cy="-1" rx="10" ry="5.500" fill="#fbeedb"/><ellipse cx="10" cy="-1" rx="10" ry="5.500" fill="#fbeedb"/><path d="M-22 -84L-20 -108L-6 -98ZM22 -84L20 -108L6 -98Z" fill="#e0a066"/><path d="M-17 -92L-16.500 -101L-10 -96ZM17 -92L16.500 -101L10 -96Z" fill="#e59f9b"/><ellipse cy="-80" rx="25" ry="21" fill="#e0a066"/><path d="M0 -100v8M-7 -99v6M7 -99v6" stroke="#c47f45" stroke-width="3" stroke-linecap="round"/><ellipse cy="-71" rx="12" ry="8" fill="#fbeedb"/><circle cx="-10" cy="-82" r="3.400" fill="${INK}"/><circle cx="10" cy="-82" r="3.400" fill="${INK}"/><path d="M-3 -76H3L0 -73Z" fill="#b8605a"/><path d="M0 -73Q-3 -68 -6 -71M0 -73Q3 -68 6 -71" stroke="${INK}" stroke-width="1.400" fill="none" stroke-linecap="round"/><path d="M-14 -73L-28 -76M-14 -70L-28 -69M14 -73L28 -76M14 -70L28 -69" stroke="${WHITE}" stroke-width="1.300" stroke-linecap="round"/></g>`;
  add('trh-cannon-xray', '320 246', 'ハーバードだいがくのいがくせいのキャノンは1896ねん、エックスせんでどうぶつのしょうかをみることにした。ネコをつかい、エックスせんにうつるビスマスのこなをたべものにまぜた。さいしょのほうこくは1898ねん', `${oldroom(246, 158, '#6f8086', '#8f6547').replace('#bfae8f', '#617278').replace('#a89573', '#54646a').replace('#ae9c7b', '#54646a')}<rect y="172" width="320" height="74" fill="#b0835a"/><rect y="172" width="320" height="7" fill="#d3a879"/>
    ${cat(82, 208, 1.12)}
    <ellipse cx="38" cy="218" rx="26" ry="6" fill="#e8e2d2"/><path d="M12 218H64L56 230H20Z" fill="#6a98bd"/><path d="M20 216Q38 200 56 216Z" fill="#a87148"/><path d="M28 211h.1M36 207h.1M44 209h.1M38 213h.1M50 214h.1" stroke="#f2f4f4" stroke-width="3.500" stroke-linecap="round"/>
    <rect x="156" y="40" width="152" height="144" rx="6" fill="#5a4334"/><rect x="163" y="47" width="138" height="130" fill="#23302f"/>
    <g transform="translate(228 178) scale(1.100)"><path d="M-26 -8C-48 -4 -52 -22 -44 -34" stroke="#4d6a62" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M0 -70C-22 -62 -32 -30 -30 -10V-1H30V-10C32 -30 22 -62 0 -70Z" fill="#4d6a62"/><path d="M-22 -84L-20 -108L-6 -98H6L20 -108L22 -84Z" fill="#4d6a62"/><ellipse cy="-80" rx="25" ry="21" fill="#4d6a62"/><path d="M0 -62V-4M-4 -54Q-20 -52 -22 -40M4 -54Q20 -52 22 -40M-4 -46Q-22 -42 -25 -28M4 -46Q22 -42 25 -28" stroke="#7d9b90" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M2 -44C14 -46 22 -34 16 -24C10 -14 -6 -14 -14 -18C-16 -24 -10 -26 -6 -26C2 -26 -2 -36 2 -44Z" fill="#f4f7ee"/></g>
    ${tag(80, 20, '1898ねん キャノン', null, null, 13)}${tag(237, 20, 'ビスマスで いが うつる', 238, 146)}${tag(28, 118, 'ネコ', 60, 128)}${tag2(176, 220, 'たべものに', 'ビスマスの こな', [[50, 214]], 11.5)}`);

  add('trh-cannon-1905', '320 246', '1905ねん、キャノンはいとちょうがだすリズムのあるおとのちょうしんのろんぶんをだした。かんさつのおおくはじぶんのおなかでおこなった', `${oldroom(246, 206, '#c9d3c4', '#8f6547').replace('#bfae8f', '#aebba8').replace('#a89573', '#97a591').replace('#ae9c7b', '#a1ae9b')}
    <rect x="206" y="40" width="104" height="60" fill="#8a6449"/><rect x="211" y="45" width="94" height="50" fill="#6d4c36"/>${[['#c9634e', 14, 34], ['#6a98bd', 230, 38], ['#e5b844', 242, 30], ['#5f9f7f', 254, 40], ['#a34a38', 268, 34], ['#4f7b9e', 282, 38]].map(([c, x, h], i) => `<rect x="${i ? x : 216}" y="${95 - h}" width="${i % 2 ? 11 : 12}" height="${h}" fill="${c}"/>`).join('')}
    <path d="M36 118Q36 100 56 100H164Q184 100 184 118V246H36Z" fill="#7a3f35"/><path d="M36 118Q36 100 56 100H70Q52 104 52 122V246H36Z" fill="#5f2f28"/>
    ${kid(110, 26, .88, { arms: 0, hair: 'k', eye: 'shut', mouth: 'flat', top: ['#8d7a63', '#73624e'], win: `${wgut}${stom(116, 178, .62, { liquid: 1, up: 70 })}` })}
    <path d="M96 124L110 138L124 124L120 134L110 144L100 134Z" fill="${WHITE}"/><path d="M107 137H113L115 143L110 146L105 143Z" fill="${RED}"/>
    <path d="M69 88C58 116 76 134 88 140M151 88C166 116 146 134 132 140M88 140Q110 152 132 140M110 146C146 154 152 168 141 178" stroke="#3f4448" stroke-width="3.600" fill="none" stroke-linecap="round"/><circle cx="68" cy="86" r="4" fill="#3f4448"/><circle cx="152" cy="86" r="4" fill="#3f4448"/>
    ${limb('M156 152C178 172 178 196 150 196', '#73624e', 18)}<circle cx="135" cy="183" r="10" fill="#aab4b8"/><circle cx="133" cy="181" r="6" fill="#d5dadb"/><circle cx="146" cy="191" r="8.500" fill="#e6b58e"/>${limb('M62 152C44 172 46 200 60 214', '#8d7a63', 18)}<circle cx="64" cy="218" r="8.500" fill="#f3cfae"/>
    ${paper(206, 146, 106, 40)}<path d="M212 176L219 160L226 176L233 160L240 176L247 160L254 176L261 160L268 176L275 160L282 176L289 160L296 176L303 160" stroke="${RED}" stroke-width="2.600" fill="none" stroke-linejoin="round"/>
    ${tag(238, 22, '1905ねん キャノン', null, null, 13)}${tag(254, 124, 'じぶんの おなか', 127, 160)}${tag(251, 206, 'リズムの ある おと')}`);

  add('trh-washburn-practice', '320 250', '1912ねん、キャノンとがくせいのウォッシュバーンはくうふくのせつめいをはっぴょうした。ウォッシュバーンはすうしゅうかんほぼまいにち、ほそいゴムかんをいまでいれて2から3じかんすごし、なれていった', `${oldroom(250, 206, '#e3d8c0', '#a98260')}
    ${paper(18, 44, 132, 66)}<rect x="18" y="44" width="132" height="12" rx="3" fill="${RED}"/>${[...Array(14)].map((_, i) => { const x = 23 + (i % 7) * 17.6, y = i > 6 ? 84 : 62; return `<rect x="${f1(x)}" y="${y}" width="15" height="18" rx="2" fill="${i === 6 || i === 10 ? '#efe3cc' : '#dfe9dc'}"/>${i === 10 ? '' : `<path d="M${f1(x + 3.5)} ${y + 9}l3 4l5.500 -8" stroke="${RED}" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}`; }).join('')}
    ${clock(176, 66, 20, 15, 0)}
    <path d="M178 124Q178 104 198 104H294Q314 104 314 124V232H178Z" fill="#5f7f6a"/><path d="M294 104Q314 104 314 124V232H298V124Q298 108 286 104Z" fill="#476352"/>
    ${kid(246, 34, .8, { arms: 0, hair: 'b', eye: 'down', mouth: 'flat', top: ['#6a98bd', '#4f7b9e'], long: 236 })}
    <path d="M230 124L246 136L262 124L258 136L246 144L234 136Z" fill="${WHITE}"/><path d="M246 108C250 120 234 128 226 142C218 158 206 170 198 200" stroke="#a85f3e" stroke-width="3.600" fill="none" stroke-linecap="round"/>
    <path d="M178 176Q178 164 190 164T202 176V232H178Z" fill="#6f9179"/><path d="M290 176Q290 164 302 164T314 176V232H290Z" fill="#5f7f6a"/>
    ${limb('M212 146C200 166 208 186 226 190', '#6a98bd', 16)}${limb('M282 146C294 166 286 186 268 190', '#4f7b9e', 16)}<path d="M222 172L246 180L270 172V204L246 212L222 204Z" fill="#f7efdc"/><path d="M246 180L270 172V204L246 212Z" fill="#ddd0b2"/><path d="M227 180l14 5M227 187l14 5M251 185l14 -5M251 192l14 -5" stroke="#b9ab93" stroke-width="1.600"/><circle cx="222" cy="194" r="7.500" fill="#f3cfae"/><circle cx="270" cy="194" r="7.500" fill="#e6b58e"/>
    ${tag(102, 22, 'すうしゅうかん ほぼ まいにち')}${tag(118, 132, '2〜3じかん', 172, 82, 13)}${tag(82, 164, 'ほそい ゴムかん', 211, 166)}${tag(82, 196, 'なれる れんしゅう', null, null, 13)}${tag(246, 234, 'ウォッシュバーン')}`);

  add('trh-balloon', '320 250', 'かんのさきには、ちょっけいやく8センチのゴムふうせん。いのなかですこしふくらませ、みずのはいったあつりょくけいにつなぐ。うきがじょうげして、いのちぢみをきろくした', `${oldroom(250, 200, '#dfe0d2', '#a98260')}
    <path d="M0 250V66C10 54 34 50 40 36V0H92V36C98 50 128 52 142 72C158 104 152 180 156 250Z" fill="#6a98bd"/><path d="M40 0H92V36Q66 58 40 36Z" fill="#f3cfae"/><path d="M92 36C98 50 128 52 142 72C158 104 152 180 156 250H136C136 180 140 104 122 78C112 62 90 60 82 44Z" fill="#4f7b9e"/>
    <circle cx="74" cy="140" r="67" fill="${WHITE}"/><circle cx="74" cy="140" r="62" fill="#fbe9dc"/>${stom(74, 146, 1.08, { up: 60 })}
    <path d="M65 -4V88Q65 104 82 110" stroke="#a85f3e" stroke-width="4" fill="none"/>
    <ellipse cx="96" cy="130" rx="23" ry="22" fill="${RED}"/><path d="M106 110C120 118 122 142 106 150C98 153 90 152 84 149C104 146 112 128 106 110Z" fill="#a34a38"/><path d="M82 126Q84 116 93 114" stroke="#eda398" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M78 106L86 112L80 116Z" fill="#a34a38"/>
    <path d="M65 12C100 6 150 34 176 46" stroke="#a85f3e" stroke-width="4" fill="none"/>
    <path d="M148 206H320V250H148Z" fill="#8f6547"/><path d="M148 206H320V213H148Z" fill="#b0835a"/><rect x="172" y="196" width="50" height="11" rx="2" fill="#6d4c36"/>
    <path d="M178 46V172Q178 188 197 188T216 172V62" stroke="#edf4f5" stroke-width="16" fill="none"/><path d="M178 122V172Q178 188 197 188T216 172V98" stroke="#7fb5cf" stroke-width="11" fill="none"/><path d="M174 50V170M212 66V170" stroke="${WHITE}" stroke-width="2" opacity=".8"/>
    <rect x="210" y="89" width="12" height="11" rx="2" fill="#e5b844"/><path d="M216 90V50H254" stroke="${INK}" stroke-width="2" fill="none"/>${arrow(232, 74, 0, 10, '#c97f3e', 6)}${arrow(232, 104, 180, 10, '#c97f3e', 6)}
    <rect x="282" y="30" width="6" height="176" fill="#6d4c36"/><rect x="254" y="38" width="60" height="70" fill="#fdf6e6"/><path d="M300 38H314V108H300Z" fill="#e5dcc4"/><ellipse cx="284" cy="38" rx="30" ry="5" fill="#fff"/><ellipse cx="284" cy="108" rx="30" ry="5" fill="#ddd0b2"/><path d="M254 50C258 50 258 78 262 78S266 56 270 56S274 80 278 80S283 52 287 52S292 80 296 80S302 60 306 60S310 76 314 76" stroke="${RED}" stroke-width="2.400" fill="none"/><path d="M262 206H308L302 196H268Z" fill="#54646a"/>
    ${tag2(48, 222, 'ゴムふうせん', 'やく 8cm', [[92, 138]], 12)}${tag(240, 232, 'みずの あつりょくけい', 200, 188)}${tag(256, 134, 'うき', 217, 95)}${tag(284, 156, 'きろく', 280, 82)}${T(48, 116, 'い', 14)}`);

  add('trh-key', '320 246', 'きろくはウォッシュバーンからはみえないようにした。おなかがすいたとかんじたらてもとのキーをおした。すいたといったときには、いつもいがつよくちぢんでいた', `${bg(246, '#dfe0d2')}<rect x="146" width="174" height="246" fill="#cdd6cc"/>
    ${kid(56, 40, .68, { arms: 0, eye: 'open', mouth: 'o', top: ['#6a98bd', '#4f7b9e'] })}
    <rect y="172" width="320" height="74" fill="#a5724a"/><rect y="172" width="320" height="7" fill="#c9966a"/>
    <rect x="84" y="180" width="44" height="9" rx="3" fill="#54646a"/><path d="M92 180L122 170" stroke="#d3a34a" stroke-width="5" stroke-linecap="round"/><circle cx="118" cy="168" r="6" fill="${RED}"/>
    ${limb('M88 138C104 146 112 150 114 158', '#4f7b9e', 14)}<path d="M108 158Q114 152 121 157L123 165Q117 168 110 166Z" fill="#e6b58e"/>${limb('M24 138C16 156 22 170 38 176', '#6a98bd', 13)}<circle cx="42" cy="178" r="6.500" fill="#f3cfae"/>
    <path d="M138 34H152V206H138Z" fill="#8a6449"/><path d="M152 34L158 38V202L152 206Z" fill="#6d4c36"/><path d="M130 206H164V212H130Z" fill="#6d4c36"/>
    ${paper(170, 40, 140, 122)}<path d="M170 60H310M170 80H310M170 100H310M170 120H310M170 140H310" stroke="#eadfc6" stroke-width="1.200"/><rect x="214" y="44" width="50" height="114" fill="#f4cdb4" opacity=".6"/>
    <path d="M176 106H212L219 72L226 104L233 70L240 104L247 70L254 104L261 72L268 106H304" stroke="${RED}" stroke-width="2.800" fill="none" stroke-linejoin="round"/><path d="M176 134H226V122H252V134H304" stroke="#4f7fa8" stroke-width="2.800" fill="none" stroke-linejoin="round"/>
    ${T(240, 60, 'いの ちぢみ', 12.5)}${T(240, 153, 'キーの しるし', 12.5)}
    ${say(62, 20, 'すいた！', 66, 40, 13)}${tag(60, 204, 'キー', 104, 184)}${tag(146, 228, 'ついたて', 147, 196)}${tag2(240, 206, '「すいた」', '= つよい ちぢみ', [], 12.5)}`);
})();
