// 場面の図：こえ（おふろ・みずの なか・いとでんわ）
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
  // 横むき（右むき）の頭と肩
  const side = (x, y, s, o = {}) => {
    const { hair = 'b', style = 'short', eye = 'open', mouth = 'smile', top = '#6a98bd', topD = '#4f7b9e', rot = 0, body = true, flip = false, extra = '' } = o, [h, hl] = HAIR[hair];
    const m = { smile: `<path d="M24 24Q31 31 38 25" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`, open: `<path d="M41 18C30 16 21 20 20 28C20 38 30 43 35 40C40 35 42 26 41 18Z" fill="#8e3b30"/><path d="M23 35C26 30 33 30 37 35C33 42 27 42 23 35Z" fill="#e58f86"/>`, o: `<ellipse cx="37" cy="27" rx="4.500" ry="6" fill="#8e3b30"/>`, none: '' }[mouth] ?? mouth;
    const e = { open: `<ellipse cx="24" cy="2" rx="4.500" ry="6.200" fill="${INK}"/><circle cx="24.500" cy="-.8" r="1.800" fill="${WHITE}"/>`, shut: `<path d="M17 4Q24 -5 30 4" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>`, down: `<path d="M17 1Q24 8 30 1" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>`, tight: `<path d="M18 -4L28 2L18 7" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` }[eye];
    return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${body ? `<path d="M-52 112C-54 74 -30 58 -4 58S44 76 46 112Z" fill="${top}"/><path d="M-52 112C-54 86 -44 70 -28 63C-36 80 -36 96 -32 112Z" fill="${topD}"/><path d="M-20 36H16V58Q0 72 -20 60Z" fill="${SK[1]}"/>` : ''}<g transform="rotate(${rot} 0 40)">${style === 'long' ? `<path d="M-6 -62C-46 -62 -66 -34 -62 4C-62 30 -66 44 -72 58C-50 66 -28 58 -18 40L4 -20Z" fill="${h}"/>` : style === 'tail' ? `<path d="M-44 -30C-74 -48 -96 -22 -84 26C-80 38 -72 40 -68 30C-66 8 -56 -4 -40 -10Z" fill="${h}"/><circle cx="-48" cy="-22" r="7" fill="#c9634e"/>` : ''}<path d="M0 -52C30 -52 46 -34 46 -10C46 -4 48 0 52 6C56 12 53 17 47 17C45 18 45 20 45 24C44 40 28 51 4 51C-28 51 -50 30 -50 0C-50 -32 -28 -52 0 -52Z" fill="${SK[0]}"/><path d="M45 24C44 40 28 51 4 51C-16 51 -32 43 -41 30C0 44 30 38 45 24Z" fill="${SK[1]}" opacity=".65"/><circle cx="17" cy="19" r="8.500" fill="#eda9a0" opacity=".75"/>${e}${m}<path d="M46 -14C36 -20 28 -28 24 -36C16 -24 6 -18 -6 -17C-6 -6 -10 0 -12 6C-24 6 -22 26 -10 24C-12 36 -20 43 -30 42C-48 34 -56 16 -56 -4C-56 -40 -30 -60 4 -60C30 -60 48 -40 46 -14Z" fill="${h}"/><path d="M-40 -24C-34 -40 -20 -50 0 -51" stroke="${hl}" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="-12" cy="14" rx="9" ry="11.500" fill="${SK[0]}"/><path d="M-15 8Q-7 9 -11 19" stroke="${SK[1]}" stroke-width="3" fill="none" stroke-linecap="round"/>${extra}</g></g>`;
  };
  // ひらいた手（指は上）。原点は手のひらのまんなか。nail で つめ（手の こう）
  const limb = (d, c, w) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

  // 2だんの 名札
  const tag2 = (cx, cy, a, b, pts = [], size = 12) => { const w = Math.max(a.length, b.length) * size + 16; return `<g class="lb">${pts.map(([x, y]) => `<path d="M${cx} ${cy}L${x} ${y}" stroke="${INK}" stroke-width="1.3"/><circle cx="${x}" cy="${y}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`).join('')}<rect x="${f1(cx - w / 2)}" y="${cy - 19}" width="${w}" height="38" rx="13" fill="${WHITE}"/>${T(cx, cy - 3, a, size)}${T(cx, cy + 13, b, size)}</g>`; };
  const gog = c => `<path d="M-50 -10Q-20 -14 8 -8L8 8Q-20 0 -51 2Z" fill="${c}"/><path d="M6 -14H34Q42 -14 42 -5V6Q42 15 32 15H18Q6 14 6 2Z" fill="${c}"/><path d="M12 -8H32Q36 -8 36 -3V4Q36 9 30 9H20Q12 9 12 1Z" fill="#dff0f4"/><ellipse cx="25" cy="1" rx="4.200" ry="5.800" fill="${INK}"/><circle cx="24" cy="-1" r="1.700" fill="${WHITE}"/>`;
  const bub = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e6f4f7" opacity=".85"/><path d="M${f1(x - r * .55)} ${f1(y - r * .1)}A${f1(r * .6)} ${f1(r * .6)} 0 0 1 ${f1(x + r * .05)} ${f1(y - r * .6)}" stroke="${WHITE}" stroke-width="${f1(Math.max(1.4, r * .25))}" fill="none" stroke-linecap="round"/>`;
  const cup = (x, y, r, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 -15L30 -10.500V10.500L0 15Z" fill="#fffaf0"/><path d="M0 2L30 2V10.500L0 15Z" fill="#e0d5c0"/><path d="M9 -13.600L18 -12.300V12.300L9 13.600Z" fill="#c9634e"/><path d="M9 2H18V12.300L9 13.600Z" fill="#a34a38"/><ellipse rx="3.500" ry="15.500" fill="#efe6d4"/></g>`;
  const SO = '#e08a4a', RE = '#2f73a8', WA = '#8cc3d6', DK = '#6fadc4';
  // まっすぐな 矢印（(x2, y2) が 先）
  const ar = (x1, y1, x2, y2, w = 6, c = SO, hd = w * 1.5 + 3) => { const a = Math.atan2(y2 - y1, x2 - x1), C = Math.cos(a), S = Math.sin(a), l = hd * 1.5, bx = x2 - l * C, by = y2 - l * S; return `<path d="M${x1} ${y1}L${f1(bx + C)} ${f1(by + S)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x2} ${y2}L${f1(bx - hd * S)} ${f1(by + hd * C)}L${f1(bx + hd * S)} ${f1(by - hd * C)}Z" fill="${c}"/>`; };
  // 音の なみ。(x, y) から dir（度、0=右、90=下）へ ひろがる
  const snd = (x, y, dir, rs, sp = 30, c = SO, w = 4) => `<path d="${rs.map(r => { const p = a => `${f1(x + r * Math.cos(a / 57.3))} ${f1(y + r * Math.sin(a / 57.3))}`; return `M${p(dir - sp)}A${r} ${r} 0 0 1 ${p(dir + sp)}`; }).join('')}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  // こまかく ふるえる 線
  const wav = (x0, x1, y, amp = 5, st = 5, c = '#c9634e', w = 2.2) => { let d = `M${x0} ${y}q${st / 2} ${-amp} ${st} 0`; for (let x = x0 + st; x < x1 - .1; x += st) d += `t${st} 0`; return `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`; };
  const bubs = a => a.map(b => bub(...b)).join('');
  const wl = (y, d) => `M0 ${y}Q20 ${y + d} 40 ${y}T80 ${y}T120 ${y}T160 ${y}T200 ${y}T240 ${y}T280 ${y}T320 ${y}`;
  // そらと みず。y が すいめん
  const water = (h, y, c = WA, sky = '#dcebee') => `${bg(h, sky)}<path d="${wl(y, 5)}V${h}H0Z" fill="${c}"/><path d="${wl(y, 5)}V${y + 6}Q300 ${y + 11} 280 ${y + 6}T240 ${y + 6}T200 ${y + 6}T160 ${y + 6}T120 ${y + 6}T80 ${y + 6}T40 ${y + 6}T0 ${y + 6}Z" fill="#c5e3ea"/>`;
  const rays = (y, h) => `<path d="M52 ${y}L16 ${h}H64L84 ${y}ZM214 ${y}L236 ${h}H286L240 ${y}Z" fill="${WHITE}" opacity=".13"/>`;
  const pool = (y, h) => `<path d="M0 ${y}H320V${h}H0Z" fill="${DK}"/><path d="M0 ${y + 12}H320M40 ${y}L20 ${h}M100 ${y}L90 ${h}M160 ${y}V${h}M220 ${y}L230 ${h}M280 ${y}L300 ${h}" stroke="${WA}" stroke-width="2.500"/>`;
  const tiles = (h, c = '#d3e6ea', l = '#eaf4f5') => `${bg(h, c)}<path d="${[0, 1, 2, 3, 4, 5].map(i => `M0 ${22 + i * 36}H320`).join('')}${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `M${16 + i * 36} 0V${h}`).join('')}" stroke="${l}" stroke-width="2.500"/>`;
  const note = (x, y, s, c, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><ellipse rx="8" ry="6" transform="rotate(-20)" fill="${c}"/><path d="M6 -2V-28Q16 -26 17 -15" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  // およぐ こども（右むき）。原点は 顔の まんなか
  const diver = (x, y, s, o = {}) => `<g transform="translate(${x} ${y}) scale(${o.flip ? -s : s} ${s})">${limb('M-78 96L-126 98L-168 122', SK[1], 19)}${limb('M-76 88L-128 80L-176 88', SK[0], 20)}<path d="M-164 78L-214 70Q-222 86 -212 98L-166 98Z" fill="#e5b844"/><path d="M-160 112L-204 126Q-206 144 -194 150L-156 132Z" fill="#c99a35"/>${limb('M-14 52L-34 74', SK[1], 28)}${limb('M-34 78L-74 94', o.topD || '#a34a38', 48)}${limb('M-34 73L-74 88', o.top || '#c9634e', 42)}${limb('M-26 84L4 108L36 100', SK[0], 16)}</g>${side(x, y, s, { hair: 'b', body: false, mouth: 'open', ...o, extra: gog(o.g || '#e5b844') })}`;

  // ---------- おふろで うたう ----------
  add('vb-kid-sing', '320 220', 'よくそうに つかった こどもが くちを あけて うたって いる。おんぷと「ワーン」という もじ', `${tiles(220, '#f0ddc6', '#f9eedd')}
    <rect x="22" y="22" width="66" height="54" rx="5" fill="${WHITE}"/><rect x="28" y="28" width="54" height="42" rx="2" fill="#a9cbd3"/><path d="M28 60L70 28H82V34L42 70H28Z" fill="#c4dde2"/><path d="M55 28V70" stroke="${WHITE}" stroke-width="4"/>
    ${snd(160, 122, -28, [80, 96, 112], 15, SO, 5)}${snd(160, 122, 208, [80, 96], 15, SO, 5)}
    ${head(160, 100, .86, { eye: 'shut', mouth: 'open', top: SK[0], topD: SK[1], extra: `<path d="M-46 -42C-48 -58 -34 -78 0 -78S48 -58 46 -42C20 -54 -20 -54 -46 -42Z" fill="${WHITE}"/><path d="M-43 -54Q0 -74 43 -54" stroke="#8fb9d6" stroke-width="5" fill="none"/>` })}
    <path d="M22 168Q70 160 120 167T220 166T298 168V186H22Z" fill="#9fcbd8"/><path d="M44 174q16 -5 32 0M108 178q20 -5 40 0M206 175q18 -5 36 0" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <g transform="translate(262 164)"><path d="M-17 4C-20 -8 -8 -13 2 -8C2 -20 20 -22 21 -9C21 -3 17 0 19 4Z" fill="#e5b844"/><path d="M20 -11l9 3l-9 3z" fill="#c9634e"/><circle cx="13" cy="-11" r="1.800" fill="${INK}"/></g>
    <path d="M10 182H310Q312 220 296 220H24Q8 220 10 182Z" fill="#fffdf8"/><path d="M250 182H310Q312 220 296 220H232Q250 208 250 182Z" fill="#e4dccb"/><rect x="4" y="176" width="312" height="12" rx="6" fill="#fffdf8"/><path d="M8 185H312Q310 188 306 188H14Q10 188 8 185Z" fill="#d9d0bd"/>
    ${note(112, 38, 1, '#5f9f7f', -8)}${note(214, 36, 1.150, '#c9634e', 6)}${note(292, 108, .9, '#4f7fa8', 8)}${note(30, 122, .9, '#8f83bf', -6)}
    ${T(276, 40, 'ワーン', 21, '#a85f22', 'middle', 700)}`);

  // ---------- はいの くうきで のどを ふるわせる ----------
  add('uv-lungs', '320 240', 'からだの なかの え。むねの はいから くうきが のどへ のぼり、のどの せいたいを ふるわせて、くちから オレンジの こえが でる', `${room(240, 214, '#dfe9dc', '#d8bd97')}
    <path d="M58 240C56 176 80 146 126 142H176C218 148 238 178 236 240Z" fill="#6a98bd"/><path d="M208 154C230 170 238 200 236 240H214C222 206 220 176 208 154Z" fill="#4f7b9e"/>
    ${side(150, 66, .98, { mouth: 'open', body: false })}<path d="M130 101H166V146Q148 158 130 146Z" fill="${SK[1]}"/>
    <path d="M92 240C78 200 96 158 134 156H164C202 158 216 200 204 240Z" fill="${SK[2]}"/>
    <g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M178 95C160 92 148 98 148 112V166M148 166L128 184M148 166L168 184" stroke="#c98b95" stroke-width="15"/><path d="M178 95C160 92 148 98 148 112V166M148 166L128 184M148 166L168 184" stroke="#dcebf3" stroke-width="10"/></g>
    <path d="M136 172C116 160 100 184 99 212C98 228 102 236 112 236C126 236 138 230 139 214Z" fill="#e3aab2"/><path d="M160 172C180 160 196 184 197 212C198 228 194 236 184 236C170 236 158 230 157 214Z" fill="#e3aab2"/><path d="M184 172C194 184 197 200 197 212C198 228 194 236 184 236C178 236 172 235 168 232C188 226 192 200 184 172Z" fill="#cf8f9a"/><path d="M108 196C110 186 116 178 124 176" stroke="#f3cdd2" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M148 166L128 188L118 204M148 166L168 188L176 204M128 188L131 208M168 188L165 208" stroke="#dcebf3" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${ar(122, 222, 122, 198, 4, RE, 7)}${ar(174, 222, 174, 198, 4, RE, 7)}${ar(148, 160, 148, 140, 4, RE, 7)}
    <path d="M140 122L147 126L140 131ZM156 122L149 126L156 131Z" fill="#c9634e" stroke="#c9634e" stroke-width="2" stroke-linejoin="round"/><path d="M133 119l-4 4l4 4l-4 4M163 119l4 4l-4 4l4 4" stroke="${SO}" stroke-width="2.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${snd(188, 94, 0, [16, 30, 44, 58], 32, SO, 5)}
    ${T(276, 100, 'こえ', 20, '#a85f22', 'middle', 700)}${tag2(48, 112, 'のどの', 'せいたい', [[141, 126]])}${tag2(44, 182, 'はい', '（くうき）', [[106, 208]])}${tag2(265, 172, 'くうきが', 'のぼって いく', [[149, 150]])}`);

  // ---------- せいたいを うえから みる ----------
  const cords = (x, o) => { const g = o ? 13 : 1.2; return `<circle cx="${x}" cy="94" r="57" fill="#b9606a"/><circle cx="${x}" cy="94" r="52" fill="#dc9298"/><path d="M${x - 44} 66A52 52 0 0 1 ${x + 44} 66Q${x} 40 ${x - 44} 66Z" fill="#ebb0b2"/><ellipse cx="${x}" cy="96" rx="37" ry="41" fill="#5b2f35"/>${[-1, 1].map(s => `<path d="M${x + s * .6} 56C${x + s * g} 76 ${x + s * g * 1.1} 112 ${x + s * (o ? 5 : 1)} 136C${x + s * 24} 136 ${x + s * 37} 116 ${x + s * 37} 96S${x + s * 24} 56 ${x + s * .6} 56Z" fill="#c9767e"/><path d="M${x + s * .6} 56C${x + s * g} 76 ${x + s * g * 1.1} 112 ${x + s * (o ? 5 : 1)} 136C${x + s * 15} 134 ${x + s * (g + 13)} 114 ${x + s * (g + 12)} 94S${x + s * 11} 62 ${x + s * .6} 56Z" fill="${s < 0 ? '#fffdf8' : '#f1e3dc'}"/>`).join('')}`; };
  add('uv-folds', '320 230', 'うえから みた せいたい。2まいの ひだが「とじる」と「ひらく」を くりかえす え。こどもは 1びょうに やく300かい', `${bg(230, '#f3d3cc')}<path d="M0 0H320V30Q160 54 0 30Z" fill="#eabfb8"/><path d="M0 184Q160 168 320 184V230H0Z" fill="#dcebee"/>
    ${cords(78, 0)}${cords(242, 1)}${ar(142, 82, 178, 82, 5, '#8a4a50')}${ar(178, 106, 142, 106, 5, '#8a4a50')}
    ${snd(242, 94, 0, [64], 13, SO, 3.5)}${snd(78, 94, 180, [64], 13, SO, 3.5)}
    ${tag(160, 20, 'くうきの ながれで ふるえる', null, null, 13)}${tag(78, 164, 'とじる', null, null, 13)}${tag(242, 164, 'ひらく', null, null, 13)}
    ${side(34, 203, .37, { mouth: 'open', eye: 'shut' })}${snd(48, 213, 0, [10, 17], 32, SO, 3)}${T(190, 212, 'こどもは 1びょうに やく300かい', 13.5)}`);

  // ---------- のど・はな・くちで ことばに なる ----------
  add('uv-mouth', '320 236', 'あたまの よこの だんめん。のどで できた「ブー」が、のど・くち・はなの なかで ひびき、したと くちびるで ことばの かたちに なって でて いく', `${bg(236, '#dcebee')}<path d="M224 122L320 74V174Z" fill="#fbf1dc"/>
    <path d="M40 236C44 206 60 194 86 188H160C190 194 204 208 208 236Z" fill="#5f9f7f"/><path d="M40 236C44 206 60 194 86 188H98C74 200 66 216 66 236Z" fill="#477d63"/>
    <path d="M86 206V165C60 140 52 100 62 66C74 26 110 8 150 8C186 8 206 30 210 58C212 68 226 82 234 94C236 100 230 104 222 104C220 108 222 110 228 113C232 117 230 120 225 121V126C231 127 232 133 225 136C220 139 221 142 222 148C221 162 208 169 190 171C172 173 160 178 158 190V206Q122 218 86 206Z" fill="${SK[0]}"/><path d="M222 148C221 162 208 169 190 171C172 173 160 178 158 190V206Q122 218 86 206V166C120 178 196 178 222 148Z" fill="${SK[1]}" opacity=".7"/>
    <path d="M206 48C186 44 168 36 160 26C140 44 110 44 98 60C104 84 92 96 84 100C82 120 84 144 88 166C58 150 42 104 52 62C62 20 104 0 150 0C190 0 212 22 206 48Z" fill="#5a4334"/><path d="M72 58C82 30 108 14 138 12" stroke="#7d604c" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M176 57Q186 46 195 57" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M227 120C214 114 200 111 184 111C168 111 156 115 148 126C144 116 148 107 160 104C180 101 200 105 219 104C214 92 202 76 182 74C152 72 126 84 122 112C120 140 122 160 124 180V211Q135 212 148 210V182C148 170 150 162 157 156C152 134 166 121 188 120C204 119 214 126 227 127Z" fill="#f9e6ea" stroke="#d59aa4" stroke-width="2.500" stroke-linejoin="round"/>
    <path d="M158 158C150 134 164 120 188 120C206 120 216 126 217 132C212 143 198 146 188 151C178 157 168 163 158 158Z" fill="#c9634e"/><path d="M164 132C170 124 180 122 192 123" stroke="#dd8a78" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M214 111h6v6h-5zM215 130h6l-1 7h-5z" fill="${WHITE}"/><path d="M223 112Q234 116 224 121ZM224 126Q235 130 224 136Z" fill="#c9767e"/>
    <path d="M124 184L134 189L124 195ZM148 184L138 189L148 195Z" fill="#a34a38"/>
    <path d="M136 181q-7 -6 0 -12t0 -12t0 -12t0 -12Q138 118 144 134M136 121q-5 -8 3 -13t8 -11q6 -9 13 -4t12 -5t13 0t12 3" stroke="${SO}" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M144 134Q150 118 166 116q5 -4 9 0t10 -1t10 1t10 2t11 4" stroke="${SO}" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    ${snd(226, 123, 0, [16, 30, 44, 58], 28, SO, 5)}
    ${tag2(38, 196, 'のどで', '「ブー」', [[127, 189]])}${tag2(264, 32, 'はなと くちで', 'ひびく', [[176, 84], [198, 117]])}${tag2(251, 205, 'したと くちびるで', 'ことばに', [[186, 138], [227, 131]])}`);

  // ---------- くうきが あわに なる ----------
  add('uv-bubbles', '320 230', 'みずの なかで こえを だそうと する こども。くちから でた くうきが あわに なって すいめんへ のぼり、あわが ポコポコ おとを たてる', `${water(230, 40)}${rays(48, 200)}${pool(200, 230)}
    <path d="M286 14V150M308 14V150M286 70H308M286 96H308M286 122H308M286 146H308" stroke="#dfe6e8" stroke-width="5" stroke-linecap="round"/><path d="M286 14Q286 6 297 6T308 14" stroke="#dfe6e8" stroke-width="5" fill="none"/>
    ${diver(110, 132, .62)}
    ${bubs([[139, 146, 4], [148, 137, 6], [143, 125, 4], [155, 120, 8], [146, 107, 5], [160, 99, 6], [149, 88, 8], [164, 78, 9], [152, 65, 6], [168, 56, 7]])}
    <path d="M146 44Q146 30 158 30T170 44Z" fill="#e6f4f7"/><path d="M178 44Q178 34 186 34T194 44Z" fill="#e6f4f7"/><path d="M150 24l-5 -7M160 21V12M171 25l6 -7" stroke="${RE}" stroke-width="3" stroke-linecap="round"/>
    ${ar(192, 132, 192, 74, 6, WHITE)}
    ${T(214, 28, 'ポコ', 17, RE, 'middle', 700)}${T(108, 26, 'ポコ', 17, RE, 'middle', 700)}${tag2(238, 164, 'くうきが あわに', 'なって にげる', [[155, 121]])}`);

  // ---------- くちの なかから みずへ ----------
  add('uv-mouth-water', '320 230', 'くちの なかの くうき（しろ）と まわりの みず（みずいろ）。オレンジの こえの なみは さかいめで あおく はねかえり、みずへは ほそい せんが すこし でる だけ', `${bg(230, WA)}<path d="M200 0L240 230H320V0Z" fill="${WHITE}" opacity=".12"/>
    <path d="M0 0H150C158 18 190 36 194 50C195 60 184 63 174 64C172 70 176 73 184 78C188 85 184 90 174 92V148C186 150 188 160 180 165C174 172 178 180 175 190C170 206 152 214 132 218C112 222 100 226 96 230H0Z" fill="${SK[0]}"/><path d="M175 190C170 206 152 214 132 218C112 222 100 226 96 230H0V206C70 210 140 206 175 190Z" fill="${SK[1]}"/><path d="M174 58Q168 52 174 48" stroke="#cf9470" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M0 0H60V20Q30 16 0 18Z" fill="#c99a35"/><path d="M56 0H148Q150 28 126 32H84Q58 30 56 0Z" fill="#e5b844"/><path d="M68 0H138Q138 20 122 22H88Q70 20 68 0Z" fill="#dff0f4"/>
    <path d="M174 76Q190 84 174 93ZM174 148Q192 155 174 166Z" fill="#c9767e"/>
    <path d="M174 92C120 82 62 88 46 118C40 146 62 164 100 166C140 166 158 150 174 148C204 150 220 136 220 119S204 90 174 92Z" fill="#fffdf8" stroke="#c98b95" stroke-width="2.500"/><path d="M174 92C204 90 220 102 220 119S204 150 174 148" fill="none" stroke="${RE}" stroke-width="3"/>
    <path d="M52 146C70 128 120 134 150 148C146 156 126 164 100 165C76 165 58 158 52 146Z" fill="#c9634e"/><path d="M66 146C84 138 108 140 124 146" stroke="#dd8a78" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M156 91L170 92L168 104H158ZM156 148L170 146L168 137H158Z" fill="${WHITE}" stroke="#ddd0c0"/>
    ${snd(46, 116, 0, [28, 46, 64, 82], 16, SO, 5)}
    ${ar(140, 109, 214, 109, 6, SO)}${ar(210, 127, 146, 127, 6, RE)}<path d="M223 116H286" stroke="${SO}" stroke-width="2"/><path d="M294 116L285 111V121Z" fill="${SO}"/>
    ${tag(82, 188, 'くちの なかの くうき', 58, 124)}${tag(262, 194, 'まわりの みず')}${tag(270, 94, 'すこし だけ')}${tag2(262, 40, 'さかいめで', 'はねかえる', [[213, 101]])}`);

  // ---------- くうきと みずの さかいめ ----------
  add('uv-boundary', '320 236', 'うえが くうき、したが みず。オレンジの おとが さかいめに あたり、1000の うち 999は あおい やじるしで はねかえり、1だけ みずの なかへ ほそく すすむ', `${water(236, 132)}${cloud(152, 26, .8)}<path d="M52 142L20 212H64L84 142ZM230 142L250 212H296L256 142Z" fill="${WHITE}" opacity=".13"/>${pool(212, 236)}
    <path d="M0 104H60V212H0Z" fill="#c9bfa8"/><path d="M0 104H66V114H0Z" fill="#efe6d4"/><path d="M0 138H60M0 166H60M30 114V138M14 138V166M46 138V166M30 166V212" stroke="#b5a98f" stroke-width="2"/>
    ${side(34, 52, .5, { mouth: 'open', eye: 'shut', top: '#8f83bf', topD: '#6f63a0' })}
    ${snd(48, 62, 35, [18, 28], 28, SO, 4)}${ar(84, 82, 156, 128, 11, SO, 15)}${ar(172, 126, 250, 66, 11, RE, 15)}
    <path d="M165 140L178 186" stroke="${SO}" stroke-width="1.800"/><path d="M180 194L173 185L182 183Z" fill="${SO}"/>
    <path d="M148 134q8 -8 16 0t16 0" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${T(134, 84, '1000', 20, '#a85f22', 'middle', 700)}${T(276, 58, '999', 20, RE, 'middle', 700)}${tag(272, 108, 'はねかえる')}${tag(238, 168, '1 だけ とおる', 173, 169)}${tag(290, 20, 'くうき')}${tag(94, 196, 'みず')}`);

  // ---------- おしにくい みず ----------
  add('uv-push', '320 220', 'ちいさくて かるい「くうき」の たまが、おおきくて おもい「みず」の かたまりに ぶつかって、はねかえる。みずは ほとんど うごかない', `${bg(220, '#f3e6d6')}<path d="M0 172H320V220H0Z" fill="#c9a27c"/><path d="M0 172H320V177H0Z" fill="#ddbd98"/>${shadow(238, 182, 80, 8, .22)}${shadow(56, 180, 22, 4)}
    <path d="M172 58Q170 46 184 44H290Q304 46 302 58L308 168Q308 182 294 182H180Q166 182 166 168Z" fill="#6a98bd"/><path d="M172 58Q170 46 184 44H282Q292 46 290 58L294 158Q294 172 282 172H180Q166 172 166 160Z" fill="#a8cfe0"/><path d="M174 62Q190 54 208 62T242 62T290 62V52Q286 44 278 44H184Q172 46 174 62Z" fill="#cfe6ee"/><path d="M182 78V126" stroke="${WHITE}" stroke-width="6" stroke-linecap="round" opacity=".8"/>
    <circle cx="56" cy="142" r="28" fill="#fffdf8"/><path d="M80 128A28 28 0 0 1 34 160Q72 164 80 128Z" fill="#dfe6e3"/><path d="M38 134Q42 123 52 121" stroke="#e8eeec" stroke-width="5" fill="none" stroke-linecap="round"/>${snd(56, 142, 200, [36, 44], 20, '#c9b79a', 3)}
    ${T(56, 147, 'くうき', 13)}${T(236, 98, 'みず', 22, '#24506e', 'middle', 700)}${T(236, 124, 'やく3600ばい', 13.5)}${T(236, 143, 'おしにくい', 13.5)}
    ${ar(92, 126, 160, 126, 6, SO)}${ar(158, 152, 92, 152, 6, RE)}<path d="M160 106l-7 -8M150 112l-10 -5" stroke="${SO}" stroke-width="3" stroke-linecap="round"/>
    ${tag2(80, 66, 'かるい くうきが', 'ふるえても', [])}${tag(234, 24, 'ほとんど うごかない')}`);

  // ---------- プールサイドの ひとと みずの なかの こども ----------
  add('uv-poolside', '320 236', 'プールサイドの おとなが よびかける こえは すいめんで はねかえり、みずの なかの こどもの こえも すいめんで したへ はねかえる。どちらむきも ほとんど とどかない', `${water(236, 118)}<path d="M0 78Q80 62 160 74T320 70V118H0Z" fill="#b9d3c4"/>${tree(140, 80, .55)}<path d="M80 118H320V113Q200 109 80 113Z" fill="#efe6d4"/><path d="${wl(120, 5)}V128H0Z" fill="#c5e3ea"/>${pool(210, 236)}
    <path d="M0 112H78V236H0Z" fill="#c9bfa8"/><path d="M0 108H84V118H0Z" fill="#efe6d4"/><path d="M0 142H78M0 170H78M0 198H78M40 118V142M20 142V170M60 142V170M40 170V198M20 198V236M60 198V236" stroke="#b5a98f" stroke-width="2"/>
    <path d="M24 80H56L54 107H43L41 90L38 107H26Z" fill="#4a5a6a"/><path d="M25 106h14M43 106h14" stroke="#c9634e" stroke-width="5" stroke-linecap="round"/>
    ${side(42, 34, .43, { hair: 'k', mouth: 'open', top: '#5f9f7f', topD: '#477d63' })}${limb('M38 70L56 74L64 56', '#477d63', 9)}<circle cx="64.500" cy="53" r="5" fill="${SK[0]}"/>
    ${snd(60, 46, 24, [14, 23], 26, SO, 4)}${ar(88, 66, 134, 114, 6, SO)}${ar(146, 113, 192, 62, 6, RE)}
    ${diver(222, 172, .42, { flip: true, hair: 'c', style: 'tail', top: '#8f83bf', topD: '#6f63a0', g: '#c9634e' })}
    ${ar(196, 176, 164, 134, 6, SO)}${ar(152, 134, 118, 180, 6, RE)}
    ${tag(246, 42, 'うえで はねかえる', 180, 75)}${tag(142, 206, 'したで はねかえる', 126, 169)}`);

  // ---------- みみの なかの のりかえ ----------
  add('uv-ear-same', '320 236', 'みみの なかの え。くうきの おとが こまくを ゆらし、3つの ちいさな ほねで つよめてから、えきたいの はいった うずまき（かぎゅう）へ おくる', `${bg(236, '#f2e4bd')}<path d="${[[20, 60], [60, 206], [150, 216], [30, 210], [296, 90], [120, 34], [270, 26], [90, 74], [204, 30]].map(([x, y]) => `M${x} ${y}h.1M${x + 12} ${y + 8}h.1`).join('')}" stroke="#dcc78f" stroke-width="6" stroke-linecap="round"/><path d="M0 92C30 98 70 94 114 96V172C70 178 30 172 0 178Z" fill="#d9a27f"/><path d="M0 101C30 106 70 103 112 104V164C70 169 30 163 0 169Z" fill="#fdf3e4"/>
    <g transform="translate(-126 -42) scale(1.5)"><path d="M158 88Q158 74 172 74H200Q214 74 214 88V146Q214 158 200 158H172Q158 158 158 146Z" fill="#cfe5ee"/><path d="M158 88Q158 74 172 74H200Q214 74 214 88V94Q206 84 192 84H174Q162 84 158 96Z" fill="#e6f3f7"/><path d="M214 104C222 100 228 104 232 110V130C226 134 218 134 214 130Z" fill="#6a98bd"/>
    <path d="M228 124C222 150 240 172 260 170C280 168 288 148 278 134C268 122 248 126 246 142C244 156 262 162 268 150C270 142 262 138 258 144" stroke="#5684aa" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M228 124C222 150 240 172 260 170C280 168 288 148 278 134C268 122 248 126 246 142C244 156 262 162 268 150C270 142 262 138 258 144" stroke="#a8cbe0" stroke-width="8.500" fill="none" stroke-linecap="round"/>
    <path d="M154 96Q168 118 156 142" stroke="#c9634e" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="${WHITE}" stroke="#c4b48c" stroke-width="1.600" stroke-linejoin="round"><path d="M170 86C178 82 184 90 180 97C176 104 172 112 162 121C160 123 158 120 160 117C166 110 168 104 168 98C166 94 166 88 170 86Z"/><path d="M182 88C190 84 196 90 194 97C194 104 196 112 198 118L193 119C190 110 186 104 183 101C178 98 178 90 182 88Z"/><path fill-rule="evenodd" d="M194 119L198 115L214 107V129L197 122ZM201 118L210 113V124Z"/></g></g>
    ${snd(0, 134, 0, [26, 44, 62, 80], 17, SO, 5)}${snd(200, 136, 0, [22], 24, WHITE, 4)}
    ${ar(136, 176, 184, 176, 10, SO, 11)}
    ${tag2(48, 58, 'みみの あな', '（くうき）', [[40, 112]])}${tag(98, 206, 'こまく', 113, 152)}${tag(172, 22, '3つの ちいさな ほね', 164, 92)}${tag(162, 200, 'つよめる')}${tag2(258, 78, 'かぎゅう', 'なかは えきたい', [[284, 150]])}`);

  // ---------- 1びょうで すすむ ながさ ----------
  const spk = (x, y) => `<path d="M${x - 12} ${y - 8}H${x - 4}L${x + 6} ${y - 17}V${y + 17}L${x - 4} ${y + 8}H${x - 12}Z" fill="#5a6a78"/><path d="M${x - 12} ${y}H${x + 6}V${y + 17}L${x - 4} ${y + 8}H${x - 12}Z" fill="#46535e"/>`;
  const run = (x, w, y, c, d) => { let s = ''; for (let i = 8; i < w - 8; i += 11) s += `M${x + i} ${y - 9}q6 9 0 18`; return `<rect x="${x}" y="${y - 17}" width="${w}" height="34" rx="6" fill="${c}"/><path d="M${x} ${y + 9}H${x + w}V${y + 11}Q${x + w} ${y + 17} ${x + w - 6} ${y + 17}H${x + 6}Q${x} ${y + 17} ${x} ${y + 11}Z" fill="${d}"/><path d="${s}" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`; };
  add('uv-speed', '320 220', '1びょうで おとが すすむ ながさの くらべ。くうきでは やく340m の みじかい ぼう、みずでは やく1500m の ながい ぼう', `${water(220, 116)}<path d="M0 206Q80 196 160 206T320 202V220H0Z" fill="#d8c79c"/>${cloud(262, 58, .9)}${cloud(196, 82, .55)}
    <path d="M36 44V198" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="4 5"/>
    ${spk(22, 66)}${run(36, 59.8, 66, SO, '#c4702f')}${spk(22, 154)}${run(36, 264, 154, '#4f86b0', '#386a92')}
    ${tag(160, 20, '1びょうで おとが すすむ ながさ', null, null, 13)}${tag(96, 100, 'くうき やく340m', null, null, 12.5)}${tag(166, 186, 'みず やく1500m（4ばい いじょう）', null, null, 12.5)}`);

  // ---------- ふねの おと ----------
  add('uv-boat', '320 236', 'すいめんの ふねの スクリューが みずの なかで おとを だし、そのおとが みずの なかを つたわって、もぐって いる こどもに「ブーン」と とどく', `${bg(236, '#dcebee')}${cloud(254, 28, .8)}
    <path d="M60 58H104L112 32H72Z" fill="#fffdf8"/><path d="M77 38H94L90 52H72Z" fill="#8cc3d6"/><path d="M8 58H142L130 98H40Q16 86 8 58Z" fill="#c9634e"/><path d="M12 68H139L130 98H40Q20 88 12 68Z" fill="#a34a38"/><path d="M8 58H142L140 65H10Z" fill="#fffdf8"/><path d="M34 58q0 -14 12 -14v14z" fill="#e5b844"/>
    <path d="${wl(78, 5)}V236H0Z" fill="#77b5cc"/><path d="${wl(78, 5)}V84Q300 89 280 84T240 84T200 84T160 84T120 84T80 84T40 84T0 84Z" fill="#c5e3ea"/><path d="M16 88Q24 98 42 104H122L129 86Z" fill="#7f5a5c"/>
    <path d="M200 86L214 214H262L232 86ZM30 110L14 214H56L64 110Z" fill="${WHITE}" opacity=".1"/><path d="M0 214Q80 204 160 214T320 210V236H0Z" fill="#cbbd95"/><path d="M180 216q-4 -14 2 -22M188 216q6 -10 2 -18" stroke="#5f9f7f" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M118 102V122" stroke="#5a6a78" stroke-width="8"/><path d="M112 118H132V127H112Z" fill="#5a6a78"/><path d="M134 122Q128 104 136 102T139 122Q147 140 139 142T134 122Z" fill="#dfe6e8"/><circle cx="135" cy="122" r="4.500" fill="#46535e"/>
    ${snd(138, 122, 28, [20, 36, 52, 68, 84], 24, SO, 5)}
    ${diver(250, 166, .42, { flip: true, hair: 'c', style: 'tail', top: '#8f83bf', topD: '#6f63a0', g: '#c9634e', mouth: 'smile' })}
    ${tag(264, 110, 'ブーン', null, null, 15)}${tag(66, 134, 'スクリュー', 131, 113)}${tag2(88, 188, 'みずの なかで うまれた', 'おとは とどく')}`);

  // ---------- みみに わたを つめた みたい ----------
  add('uv-ear-cotton', '320 211', 'ひだりは くうきの なかで おおきく きこえる おんぷ。みぎは みずの なかで ちいさく きこえる おんぷと、みみに わたを つめた ような え', `${bg(230, '#dcebee')}<path d="M0 150Q80 136 160 148V230H0Z" fill="#b9d3c4"/>${cloud(126, 34, .6)}<path d="M160 0H320V230H160Z" fill="${WA}"/><path d="M160 0H320V14Q300 19 280 14T240 14T200 14T160 14Z" fill="#c5e3ea"/><path d="M206 18L186 230H226L236 18Z" fill="${WHITE}" opacity=".13"/><path d="M158 0H162V230H158Z" fill="${WHITE}"/>
    ${side(92, 122, .8, { eye: 'open', top: '#c9634e', topD: '#a34a38' })}${side(252, 122, .8, { mouth: `<path d="M27 28h10" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`, top: '#c9634e', topD: '#a34a38', extra: gog('#e5b844') })}
    <path d="M233 133C231 126 236 122 241 124C244 119 252 122 251 128C256 130 255 138 250 139C248 144 240 145 238 141C232 142 230 136 233 133Z" fill="#fffdf8"/><path d="M237 139Q244 142 250 136Q252 141 244 143Q240 143 237 139Z" fill="#d5dcdc"/>
    ${note(26, 72, 2, '#c9634e', -4)}${snd(14, 116, 8, [14, 26], 30, SO, 5)}${note(182, 112, .7, '#4f7fa8', -4)}${snd(188, 118, 15, [12], 26, '#4f7fa8', 2.5)}${bubs([[298, 120, 4], [304, 104, 6], [297, 88, 4], [306, 72, 5]])}
    ${tag(80, 195, 'くうきの なか', null, null, 13)}${tag(240, 195, 'みずの なか', null, null, 13)}${tag2(238, 40, 'わたを', 'つめた みたい', [[241, 128]])}`);

  // ---------- どっちから？ ----------
  add('uv-direction', '320 236', 'みずの なかの こどもの まわりに、いろいろな むきから おとの なみが きて、こどもは「どっちから？」と こまって いる', `${bg(236, '#77b5cc')}<path d="M0 0H320V16Q300 21 280 16T240 16T200 16T160 16T120 16T80 16T40 16T0 16Z" fill="#c5e3ea"/><path d="M120 22L70 236H130L160 22ZM190 22L214 236H262L222 22Z" fill="${WHITE}" opacity=".1"/><path d="M0 214Q80 204 160 214T320 208V236H0Z" fill="#cbbd95"/>
    ${limb('M149 200L144 216M173 200L180 216', SK[1], 13)}<path d="M136 212h15l2 12h-22zM173 212h15l6 12h-22z" fill="#e5b844"/>
    ${limb('M134 166L98 154L92 126M188 166L224 154L230 126', SK[0], 13)}<circle cx="92" cy="122" r="8.500" fill="${SK[0]}"/><circle cx="230" cy="122" r="8.500" fill="${SK[1]}"/>
    <path d="M151 138H171V160H151Z" fill="${SK[1]}"/><path d="M127 166Q130 158 148 154Q161 164 174 154Q192 158 195 166L186 180L188 206H134L136 180Z" fill="#c9634e"/><path d="M174 154Q192 158 195 166L186 180L188 206H174Q180 178 174 154Z" fill="#a34a38"/>${head(161, 114, .62, { mouth: 'wave', body: false, extra: `<path d="M-50 -9H50V5H-50Z" fill="#c99a35"/><path d="M-38 -15H-9Q0 -8 9 -15H38Q43 -13 42 0Q40 16 24 16H16Q6 14 0 6Q-6 14 -16 16H-24Q-40 16 -42 0Q-43 -13 -38 -15Z" fill="#e5b844"/><path d="M-34 -9H-11Q-6 10 -20 10Q-36 10 -34 -9ZM34 -9H11Q6 10 20 10Q36 10 34 -9Z" fill="#dff0f4"/>${eyes('open', 21, 1)}` })}
    ${snd(14, 44, 32, [16, 32, 48, 64], 24, SO, 5)}${snd(306, 44, 148, [16, 32, 48, 64], 24, SO, 5)}${snd(24, 226, -32, [16, 32, 48, 64], 24, SO, 5)}${snd(300, 222, 212, [16, 32, 48], 24, SO, 5)}
    ${bubs([[190, 74, 4], [196, 62, 5]])}${T(108, 98, '？', 26, WHITE, 'middle', 700)}${T(216, 98, '？', 26, WHITE, 'middle', 700)}${tag(160, 40, 'どっちから？', null, null, 14)}`);

  // ---------- みみの みち ----------
  const earRow = (y, w) => `<path d="M34 ${y - 8}Q40 ${y - 12} 60 ${y - 12}H320V${y + 72}H60Q40 ${y + 72} 34 ${y + 62}Z" fill="${SK[1]}"/><path d="M46 ${y - 12}H320V${y + 72}H46Q52 ${y + 30} 46 ${y - 12}Z" fill="#f2e4bd"/>
    <path d="M0 ${y + 2}Q40 ${y} 104 ${y + 4}Q112 ${y + 26} 104 ${y + 48}Q40 ${y + 52} 0 ${y + 48}Z" fill="${w ? WA : '#fdf6ea'}"/>
    <rect x="112" y="${y}" width="84" height="52" rx="13" fill="#fdf6ea"/><path d="M116 ${y + 44}H192Q190 ${y + 52} 182 ${y + 52}H126Q118 ${y + 52} 116 ${y + 44}Z" fill="#e8dcc2"/>
    <path d="M214 ${y + 12}Q218 ${y - 2} 236 ${y - 2}H272Q310 ${y - 2} 310 ${y + 26}T278 ${y + 54}H232Q212 ${y + 54} 214 ${y + 12}Z" fill="#a8cbe0"/><path d="M288 ${y + 27}C284 ${y + 21} 296 ${y + 17} 298 ${y + 27}C299 ${y + 38} 280 ${y + 40} 278 ${y + 27}C278 ${y + 12} 296 ${y + 8} 304 ${y + 18}" stroke="#5684aa" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M105 ${y}Q114 ${y + 26} 105 ${y + 52}" stroke="#c9634e" stroke-width="5" fill="none" stroke-linecap="round"/>
    <g class="lb">${T(54, y + 21, 'みみの あな', 12)}${T(54, y + 39, w ? 'みず' : 'くうき', 12)}${T(157, y + 21, 'ちゅうじ', 12)}${T(157, y + 39, 'くうき', 12)}${T(250, y + 21, 'ないじ', 12)}${T(250, y + 39, 'えきたい', 12)}</g>`;
  add('uv-ear-path', '320 262', 'うえの だんは くうきの なかの みち：みみの あなの くうき → ちゅうじの くうき → ないじの えきたい で とどく。したの だんは みずの なか：みみの あなの みずから ちゅうじの くうきへ うつれずに ばつ。そのかわり あたまを とおりぬける', `${bg(262, '#dcebee')}<path d="M0 126H320V262H0Z" fill="#77b5cc"/><path d="M0 121Q20 126 40 121T80 121T120 121T160 121T200 121T240 121T280 121T320 121V127H0Z" fill="#c5e3ea"/>
    ${earRow(44, 0)}${ar(94, 88, 127, 88, 5, SO, 8)}${ar(186, 88, 220, 88, 5, SO, 8)}<circle cx="306" cy="44" r="11" fill="#5f9f7f"/><path d="M300 44l4.500 5l8 -9" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${earRow(160, 1)}<circle cx="108" cy="186" r="11" fill="#c9634e"/><path d="M103.500 181.500l9 9M112.500 181.500l-9 9" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>
    ${ar(14, 222, 306, 222, 5, SO, 8)}
    ${tag(160, 16, 'くうきの なか', null, null, 13)}${tag(160, 138, 'みずの なか', null, null, 13)}${tag(160, 246, 'おとは あたまを とおりぬけて しまう', null, null, 12.5)}`);

  // ---------- まだ けんきゅう ちゅう ----------
  {
    const X = [62, 160, 258], id = 'f-uv-ear-debate-x';
    const hole = x => ar(x - 40, 104, x - 14, 104, 4.5, RE, 7), bone = x => `<path d="M${x + 8} 62l-7 6l8 5l-7 6l7 5" stroke="${SO}" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x + 5} 96L${x + 1} 83L${x + 13} 86Z" fill="${SO}"/>`;
    add('uv-ear-debate', '320 240', '「みみの あな？」「ほね？」「りょうほう？」の 3まいの カードと「まだ けんきゅう ちゅう」の もじ', `${bg(240, '#dfe9dc')}<path d="M0 214H320V240H0Z" fill="#b0835a"/><path d="M0 212H320V218H0Z" fill="#c9a27c"/><rect x="4" y="6" width="312" height="156" rx="8" fill="#a98a63"/><rect x="11" y="13" width="298" height="142" rx="4" fill="#d6b98c"/>
      <defs><g id="${id}">${side(0, 98, .4, { mouth: 'none', body: false })}<circle cx="6" cy="102" r="6" fill="#e6e2f2"/><path d="M6 102q-2 -3 1.500 -3t2 4t-5 3t-3 -5" stroke="#6f63a0" stroke-width="1.800" fill="none" stroke-linecap="round"/></g></defs>
      ${X.map((x, i) => `<rect x="${x - 43}" y="48" width="90" height="102" rx="6" fill="#2a2924" opacity=".14"/><rect x="${x - 45}" y="45" width="90" height="102" rx="6" fill="${['#e3eff2', '#f7ecca', '#eae6f4'][i]}"/><circle cx="${x}" cy="49" r="4.500" fill="#c9634e"/><svg x="${x - 45}" y="45" width="90" height="77" viewBox="-45 45 90 77"><use href="#${id}"/></svg>${i !== 1 ? hole(x) : ''}${i ? bone(x) : ''}${T(x, 139, ['みみの あな？', 'ほね？', 'りょうほう？'][i], 12)}`).join('')}
      ${T(160, 34, 'どの みちで みみの おくに とどく？', 13.5)}
      ${person(44, 222, 1.4, { top: '#fffdf8', bottom: '#5a5f70', hair: '#3f3834', mouth: 'M-1.800 -27H1.800' })}<path d="M40 192l4 6l4 -6z" fill="#6a98bd"/>${person(276, 222, 1.4, { top: '#fffdf8', bottom: '#4f6f8c', long: true, mouth: 'M-1.800 -27H1.800' })}<path d="M272 192l4 6l4 -6z" fill="#5f9f7f"/>
      ${tag(160, 188, 'まだ けんきゅう ちゅう', null, null, 15)}`);
  }

  // ---------- ダイバーの てあいず ----------
  const two = (ds, w) => ds.map(d => limb(d, SK[1], w)).join('') + ds.map(d => `<g transform="translate(-1.500 -1)">${limb(d, SK[0], w - 4)}</g>`).join('');
  add('uv-hands', '320 240', 'ダイバーの てあいず。ゆびで わを つくる「だいじょうぶ」と、おやゆびを うえに むける「あがろう」', `${bg(240, '#5f9fba')}<path d="M0 0H320V8Q300 13 280 8T240 8T200 8T160 8T120 8T80 8T40 8T0 8Z" fill="#c5e3ea"/><path d="M40 12L0 160V240H50L92 12ZM196 12L214 240H276L232 12Z" fill="${WHITE}" opacity=".1"/><path d="M0 226Q80 216 160 226T320 220V240H0Z" fill="#4f8ba5"/>
    ${limb('M100 180L112 244', '#33475a', 44)}${limb('M97 180L108 244', '#46607a', 34)}<path d="M76 172L122 164L126 178L80 187Z" fill="#e5b844"/>
    ${two(['M100 114L94 62', 'M112 116L116 64', 'M121 124L134 80'], 18)}<path d="M80 116C90 102 118 104 128 118C134 138 126 160 120 170L82 176C74 156 72 130 80 116Z" fill="${SK[0]}"/><path d="M128 118C134 138 126 160 120 170L100 173C116 156 122 136 116 109Q124 112 128 118Z" fill="${SK[1]}" opacity=".7"/>${two(['M86 152C68 154 52 142 46 122', 'M88 118C78 94 52 94 46 116'], 18)}
    ${limb('M276 142L340 152', '#33475a', 46)}${limb('M276 138L340 146', '#46607a', 34)}<path d="M264 116L278 114L282 166L268 168Z" fill="#e5b844"/>
    ${two(['M232 118L226 66'], 22)}<path d="M212 118Q214 106 228 106H258Q268 110 270 122V158Q268 170 254 170H224Q208 168 210 154Z" fill="${SK[1]}"/>${two(['M206 119H238', 'M202 134H240', 'M204 149H239', 'M209 163H236'], 17)}
    ${ar(182, 122, 182, 66, 7, WHITE)}
    ${bubs([[20, 90, 5], [28, 72, 7], [18, 56, 4], [296, 96, 5], [304, 80, 7], [296, 64, 4]])}${tag(90, 32, 'だいじょうぶ', null, null, 14)}${tag(230, 32, 'あがろう', null, null, 14)}`);

  // ---------- おふろで ためす ----------
  add('uv-look', '320 236', 'おふろで おとなが そばに いて、こどもが くちだけ おゆに つけて「あー」と いうと あわが でる。「すぐ かおを あげる」の もじ', `${tiles(236)}<path d="M0 220H320V236H0Z" fill="#b9a98c"/>
    <path d="M226 176H304L306 226H224Z" fill="#4a5a6a"/><path d="M224 180H305V200H224Z" fill="#5f9f7f"/><path d="M288 180H305V200H288Z" fill="#477d63"/>${side(262, 90, .82, { flip: true, hair: 'k', top: '#5f9f7f', topD: '#477d63' })}
    ${side(94, 124, .78, { mouth: 'open', top: SK[0], topD: SK[1] })}
    <path d="M12 144Q40 139 70 144T130 144T190 144T214 144V190H12Z" fill="#9fcbd8" opacity=".78"/><path d="M12 144Q40 139 70 144T130 144T190 144T214 144V149Q190 154 160 149T100 149T40 149T12 149Z" fill="#dff0f4" opacity=".9"/>
    ${bubs([[132, 152, 5], [142, 157, 4], [146, 147, 7], [156, 154, 5], [160, 143, 6], [139, 141, 5], [170, 149, 4], [152, 136, 4]])}
    <path d="M8 180H218Q222 226 200 228H28Q6 226 8 180Z" fill="#fffdf8"/><path d="M168 180H218Q222 226 200 228H142Q168 212 168 180Z" fill="#e4dccb"/><path d="M2 136H14V184H2ZM212 136H224V184H212Z" fill="#fffdf8"/><path d="M218 136H224V184H218Z" fill="#d9d0bd"/><rect x="0" y="176" width="226" height="10" fill="#fffdf8"/>
    ${limb('M256 170C240 176 228 164 219 140', '#477d63', 19)}${limb('M256 170C240 176 228 164 219 140', '#5f9f7f', 15)}<path d="M206 134Q212 126 222 130Q228 138 220 142Q208 142 206 134Z" fill="${SK[0]}"/>
    ${T(168, 120, 'あー', 19, RE, 'middle', 700)}${tag(92, 48, 'なにが でるかな？', null, null, 12.5)}${tag(92, 22, 'すぐ かおを あげる', null, null, 12.5)}${tag(252, 22, 'おとなと いっしょ')}`);

  // ---------- おーい… ----------
  add('uv-kid-oi', '320 236', 'みずに もぐった こどもの おおきな かお。くちを あけると、こえの かわりに あわが ぶくぶく のぼって いく', `${water(236, 18)}${rays(26, 236)}${pool(196, 236)}
    ${head(118, 122, 1.12, { mouth: 'open', top: '#c9634e', topD: '#a34a38', extra: `<path d="M-50 -10H50V6H-50Z" fill="#c99a35"/><path d="M-38 -16H-9Q0 -9 9 -16H38Q43 -14 42 0Q40 16 24 16H16Q6 14 0 6Q-6 14 -16 16H-24Q-40 16 -42 0Q-43 -14 -38 -16Z" fill="#e5b844"/><path d="M-34 -10H-11Q-6 10 -20 10Q-36 10 -34 -10ZM34 -10H11Q6 10 20 10Q36 10 34 -10Z" fill="#dff0f4"/>${eyes('open', 21, 0)}` })}
    ${bubs([[130, 156, 5], [142, 161, 7], [154, 152, 6], [166, 158, 8], [180, 146, 7], [190, 132, 10], [180, 116, 6], [196, 108, 8], [186, 92, 10], [202, 80, 7], [190, 66, 8], [204, 52, 11], [188, 44, 5], [198, 32, 6]])}
    ${T(258, 90, 'ぶくぶく', 20, WHITE, 'middle', 700)}<path d="M216 150C216 136 228 130 258 130S302 136 302 150S290 172 258 172C246 172 238 171 232 169L212 176L220 162Q216 157 216 150Z" fill="${WHITE}" opacity=".6"/>${T(259, 157, 'おーい…', 16, '#46707f', 'middle', 700)}`);

  // ---------- いとでんわ：コップの なか ----------
  // なかが みえる 大きな コップ。くちが 左、そこが 右（x0〜x1）
  const cut = (x0, x1, y, a = 46, b = 33) => `<path d="M${x0} ${y - a}L${x1} ${y - b}V${y + b}L${x0} ${y + a}Z" fill="#fffaf0"/><path d="M${x0} ${y - a + 7}L${x1} ${y - b + 7}V${y + b - 7}L${x0} ${y + a - 7}Z" fill="#e9dfc9"/><path d="M${x0} ${y + a - 7}L${x1} ${y + b - 7}V${y + b}L${x0} ${y + a}Z" fill="#d9ccb0"/><path d="M${x0} ${y - a}L${x1} ${y - b}V${y - b + 7}L${x0} ${y - a + 7}Z" fill="#c9634e"/>`;
  const shiver = (x, y, l, d) => `<path d="M${x} ${y - l}Q${x + 5 * d} ${y} ${x} ${y + l}M${x + 8 * d} ${y - l * .7}Q${x + 12 * d} ${y} ${x + 8 * d} ${y + l * .7}" stroke="${SO}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`;
  add('sph-cup', '320 226', 'こえを だすと、コップの なかの くうきが ふるえて、コップの そこが ふるえる', `${room(226, 194, '#f3e6d6', '#d8bd97')}<path d="M116 194V170H320V194Z" fill="#b0835a"/><path d="M112 164H320V172H112Z" fill="#c9a27c"/><path d="M282 164V144H288V164ZM290 164V138H298V164ZM300 164V148H308V164Z" fill="#6a98bd"/><path d="M290 164V138H298V164Z" fill="#5f9f7f"/>
    ${side(48, 96, .84, { mouth: 'open', eye: 'shut', top: '#e5b844', topD: '#c99a35' })}
    <path d="M0 184H320V226H0Z" fill="#c9a27c"/><path d="M0 184H320V190H0Z" fill="#ddbd98"/>${cut(100, 212, 118)}<path d="M212 85V151" stroke="#a34a38" stroke-width="5" stroke-linecap="round"/><path d="M214 118H320" stroke="#c9634e" stroke-width="2.500"/>
    ${snd(82, 118, 0, [26, 46, 66, 86, 106], 17, SO, 5)}${shiver(221, 118, 22, 1)}
    ${limb('M56 190C90 204 124 196 140 170', '#c99a35', 22)}${limb('M56 190C90 204 124 196 140 170', '#e5b844', 17)}<path d="M126 164Q128 150 144 150L164 152Q168 158 162 162Q160 172 146 174Q130 174 126 164Z" fill="${SK[0]}"/><path d="M144 158H160M143 165H157" stroke="${SK[1]}" stroke-width="2.500" stroke-linecap="round"/>
    ${tag(112, 28, 'こえ', 90, 116, 14)}${tag2(196, 34, 'なかの くうきが', 'ふるえる', [[152, 104]])}${tag2(272, 82, 'そこが', 'ふるえる', [[213, 100]])}`);

  // ---------- いとを つたわる ----------
  add('sph-relay', '320 210', 'コップの そこの ふるえが いとに うつり、いとを つたわって、あいての コップの そこを ふるわせる', `${bg(210, '#dcebee')}${cloud(96, 28, .8)}${cloud(238, 40, .6)}<path d="M0 118Q80 96 170 114T320 106V210H0Z" fill="#b9d3c4"/><path d="M0 148Q160 136 320 148V210H0Z" fill="#a8c9a2"/>${tree(120, 128, .8)}${tree(208, 126, .65)}
    ${limb('M-6 176L30 110', '#c99a35', 28)}${limb('M-8 174L28 110', '#e5b844', 21)}${limb('M326 176L290 110', '#4f7b9e', 28)}${limb('M328 174L292 110', '#6a98bd', 21)}
    ${cup(16, 92, 0, 1.900)}${cup(304, 92, 180, 1.900)}<path d="M73 73V111M247 73V111" stroke="#a34a38" stroke-width="4.500" stroke-linecap="round"/>
    ${[[1, 0], [-1, 320]].map(([s, x]) => `<g transform="translate(${x} 0) scale(${s} 1)"><path d="M18 116C16 104 24 98 34 98L52 99Q57 103 52 107Q56 111 50 114Q50 120 40 121Q24 126 18 116Z" fill="${SK[0]}"/><path d="M34 107H50M35 114H48" stroke="${SK[1]}" stroke-width="2.500" stroke-linecap="round"/></g>`).join('')}
    ${wav(75, 245, 92, 13, 10, '#c9634e', 3)}${shiver(80, 92, 20, 1)}${shiver(240, 92, 20, -1)}
    ${ar(104, 66, 216, 66, 8, SO, 11)}${tag(160, 178, 'ふるえが いとを つたわる', null, null, 14.5)}`);

  // ---------- みみに とどく ----------
  add('sph-ear', '320 226', 'あいての コップの そこが ふるえると、なかの くうきが また ふるえて、みみに こえが とどく', `${bg(226, '#dfe9dc')}<path d="M18 22H92V92H18Z" fill="${WHITE}"/><path d="M24 28H86V86H24Z" fill="#b9dbe6"/><path d="M24 74Q54 60 86 72V86H24Z" fill="#a8c9a2"/><path d="M55 26V88" stroke="${WHITE}" stroke-width="4"/><path d="M0 196H320V226H0Z" fill="#d8bd97"/><path d="M0 192H320V197H0Z" fill="${WHITE}"/>
    ${head(262, 100, .84, { hair: 'c', style: 'bob', eye: 'shut', top: '#6a98bd', topD: '#4f7b9e' })}
    <path d="M0 194H320V226H0Z" fill="#c9a27c"/><path d="M0 194H320V200H0Z" fill="#ddbd98"/><g transform="translate(320 0) scale(-1 1)">${cut(98, 206, 116)}</g><path d="M114 83V149" stroke="#a34a38" stroke-width="5" stroke-linecap="round"/>${wav(-5, 110, 116, 11, 9, '#c9634e', 2.8)}${shiver(105, 116, 22, -1)}
    ${snd(100, 116, 0, [30, 50, 70, 90], 17, SO, 5)}<ellipse cx="221" cy="107" rx="9" ry="12" fill="${SK[0]}"/><path d="M224 101Q216 102 219 112" stroke="${SK[1]}" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${limb('M232 196C206 206 184 194 174 170', '#4f7b9e', 21)}${limb('M232 196C206 206 184 194 174 170', '#6a98bd', 16)}<path d="M188 164Q186 150 170 150L152 151Q147 156 153 161Q154 171 168 173Q184 173 188 164Z" fill="${SK[0]}"/><path d="M154 158H171M157 165H171" stroke="${SK[1]}" stroke-width="2.500" stroke-linecap="round"/>
    ${tag2(54, 168, 'そこが', 'ふるえて', [[113, 136]])}${tag2(152, 36, 'また くうきが', 'ふるえる', [[168, 104]])}${tag(295, 24, 'みみ', 221, 98, 12)}`);

  // ---------- くうきが ながれるのでは ない ----------
  const cups2 = (y, s = 1.1) => cup(10, y, 0, s) + cup(310, y, 180, s);
  add('sph-myth', '320 250', 'こえの くうきが いとの なかを ながれて いるのでは ない。いと そのものが こまかく ふるえて いる', `${bg(250, '#e3ddd2')}<path d="M0 136H320V250H0Z" fill="#cfe3d3"/><path d="M0 0H320V34H0Z" fill="#d3ccbe"/><path d="M0 212H320V250H0Z" fill="#b3d0b9"/>
    <rect x="42" y="84" width="236" height="20" rx="4" fill="#f4f7f6"/><rect x="42" y="98" width="236" height="6" rx="3" fill="#c9d3d3"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${58 + i * 31}" cy="93" r="5.500" fill="#8dbbd3"/><path d="M${67 + i * 31} 93h8m-3.500 -3.500l4 3.500l-4 3.500" stroke="#6a98bd" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}${cups2(94)}
    <circle cx="28" cy="58" r="13" fill="#c9634e"/><path d="M22.500 52.500l11 11M33.500 52.500l-11 11" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/>
    ${cups2(188)}${wav(43, 277, 188, 13, 9, '#c9634e', 3)}<circle cx="28" cy="154" r="13" fill="#5f9f7f"/><circle cx="28" cy="154" r="6.500" fill="none" stroke="${WHITE}" stroke-width="3.500"/>
    ${T(160, 23, 'こえは どうやって すすむ？', 15)}${tag(172, 58, 'くうきが いとの なかを ながれる', null, null, 12.5)}${tag(172, 154, 'いと そのものが ふるえる', null, null, 12.5)}${T(160, 236, 'ふるえる のは いと', 16, '', 'middle', 700)}`);

  // ---------- ふうせんでんわ ----------
  add('sph-balloon', '320 236', 'くらべると、いとでんわは いと そのものが ふるえる。ふうせんでんわは ふうせんの なかの くうきが ふるえる', `${bg(236, '#d9b98f')}<path d="M0 58H320M0 118H320M0 178H320" stroke="#c9a578" stroke-width="3"/><path d="M40 30q40 -5 80 0M200 98q36 5 70 0M30 206q30 5 60 0" stroke="#cdaa7e" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    <g transform="translate(3 6)" opacity=".13"><path d="M12 48L52 54V82L12 88ZM308 48L268 54V82L308 88ZM50 146H270V186H50Z" fill="#2a2924"/></g>
    ${cup(12, 68, 0, 1.350)}${cup(308, 68, 180, 1.350)}${wav(53, 267, 68, 13, 9.727, '#c9634e', 3)}
    ${cup(12, 166, 0, 1.350)}${cup(308, 166, 180, 1.350)}<path d="M46 158Q52 146 68 145H252Q268 146 274 158V174Q268 186 252 187H68Q52 186 46 174Z" fill="#e9a79a" opacity=".92"/><path d="M47 176Q53 186 68 187H252Q268 186 273 176Q262 179 250 179H70Q58 179 47 176Z" fill="#cf7f70"/><path d="M70 151H214" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" opacity=".7"/><path d="M44 157h5v18h-5zM271 157h5v18h-5z" fill="#a34a38"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<path d="M${72 + i * 21} 157q7 9 0 18" stroke="#fffdf8" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}
    ${tag(160, 26, 'いとでんわ：いとが ふるえる', null, null, 13)}${tag(160, 214, 'ふうせんでんわ：なかの くうきが ふるえる', null, null, 12.5)}`);
})();
