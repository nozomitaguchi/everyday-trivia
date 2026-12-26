// 残りの説明図：からだ その16（いとでんわ・せいたい・こえの ろくおんの れきし）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, shadow, cloud, tree, plant, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  // ---------- こどもの 部品（duet の からだの図と 同じ顔） ----------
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
  const cup = (x, y, r, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 -15L30 -10.500V10.500L0 15Z" fill="#fffaf0"/><path d="M0 2L30 2V10.500L0 15Z" fill="#e0d5c0"/><path d="M9 -13.600L18 -12.300V12.300L9 13.600Z" fill="#c9634e"/><path d="M9 2H18V12.300L9 13.600Z" fill="#a34a38"/><ellipse rx="3.500" ry="15.500" fill="#efe6d4"/></g>`;
  const phono = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="25" rx="46" ry="5" fill="#2a2924" opacity=".14"/><path d="M-42 12H42V22H-42Z" fill="#b0835a"/><path d="M-42 18H42V24H-42Z" fill="#8a6449"/><path d="M-36 -10H-31V13H-36ZM31 -10H36V13H31Z" fill="#8a6449"/><path d="M-44 -2H48" stroke="#7f8c91" stroke-width="4" stroke-linecap="round"/><path d="M48 -2V-14H54" stroke="#7f8c91" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="-26" y="-16" width="52" height="27" rx="4" fill="#cfd6da"/><path d="M-26 1H26V7Q26 11 22 11H-22Q-26 11 -26 7Z" fill="#a4b0b7"/><path d="M-26 -11H26" stroke="${WHITE}" stroke-width="3"/><path d="M-18 -16V11M-10 -16V11M-2 -16V11M6 -16V11M14 -16V11" stroke="#a4b0b7" stroke-width="1.300"/><path d="M-6 -18L-9 -26H9L6 -18Z" fill="#c99a35"/><path d="M-9 -26L-17 -44Q0 -50 17 -44L9 -26Z" fill="#e5b844"/><path d="M3 -26L6 -46.500Q12 -46 17 -44L9 -26Z" fill="#c99a35"/><ellipse cy="-45" rx="17" ry="4" fill="#a87f28"/></g>`;
  const OR = '#e08a4a', RED = '#c9634e';
  // なみ：x1 から x2 まで、はんなみ n こ、ふれはば a
  const wave = (x1, x2, y, n, a, c = OR, w = 3) => { const d = f1((x2 - x1) / n); return `<path d="M${x1} ${y}q${f1(d / 2)} ${-a * 2} ${d} 0${`t${d} 0`.repeat(n - 1)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`; };
  const arcs = (x, y, n = 3, k = 1, c = OR, w = 4) => `<path d="${[...Array(n)].map((_, i) => `M${f1(x + k * i * 10)} ${y - 8 - i * 6}q${k * (6 + i * 3)} ${8 + i * 6} 0 ${16 + i * 12}`).join('')}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  const line = (d, c, w = 2.2) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  // いとでんわで はなす子（左）と きく子（右）。いとの はしは talk が (x+82s, y+24s)、hear が (x-81s, y+14s)
  const talk = (x, y, s, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">${side(0, 0, 1, { mouth: 'open', eye: 'shut', top: '#e5b844', topD: '#c99a35', ...o })}${limb('M7 100C33 93 52 72 62 44', '#c99a35', 24)}${limb('M7 100C33 93 52 72 62 44', '#e5b844', 18)}${cup(46, 24, 0, 1.19)}<path d="M55 33Q64 26 72 31Q79 41 67 46Q55 48 55 33Z" fill="#fbdcc0"/></g>`;
  const hear = (x, y, s, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">${head(0, 0, 1, { hair: 'c', style: 'bob', ...o })}${limb('M-21 100C-43 88 -57 62 -64 34', '#4f7b9e', 24)}${limb('M-21 100C-43 88 -57 62 -64 34', '#6a98bd', 18)}${cup(-45, 14, 180, 1.19)}<path d="M-54 24Q-64 17 -71 22Q-78 32 -66 36Q-54 38 -54 24Z" fill="#fbdcc0"/></g>`;
  const oops = `<path d="M-8 28Q0 22 8 28" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const bubble = (x, y, w, h, tx, ty) => `<path d="M${tx} ${ty}L${x - 9} ${y + (ty > y ? h / 2 - 2 : 2 - h / 2)}H${x + 9}Z" fill="${WHITE}"/><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${WHITE}"/>`;

  // ========== いとでんわ ==========
  add('sph-air', '320 232', 'くうきの なかでは こえは だんだん よわく なる。いとは くうきより よく おとを つたえる', `${bg(232, '#dcebee')}${cloud(270, 26, .7)}<path d="M0 92Q90 76 180 90T320 84V116H0Z" fill="#b9d3c4"/>${tree(296, 100, .8)}
    ${side(42, 56, .54, { mouth: 'open', eye: 'shut', top: '#e5b844', topD: '#c99a35' })}
    ${[[82, 9, 5, 1], [104, 14, 4.2, .8], [128, 19, 3.4, .6], [154, 24, 2.6, .42], [182, 29, 1.8, .3]].map(([x, h, w, o]) => `<path d="M${x} ${70 - h}q${f1(h * .7)} ${h} 0 ${2 * h}" stroke="${OR}" stroke-width="${w}" opacity="${o}" fill="none" stroke-linecap="round"/>`).join('')}
    <path d="M0 116H320V232H0Z" fill="#f3e6d6"/><path d="M0 200H320V232H0Z" fill="#d8bd97"/><rect y="113" width="320" height="6" fill="${WHITE}"/><rect x="140" y="126" width="44" height="34" rx="3" fill="#cde2e8"/><path d="M162 126V160M140 143H184" stroke="${WHITE}" stroke-width="3"/>
    ${talk(42, 172, .54)}${hear(278, 177, .54)}<path d="M86 185H235" stroke="${RED}" stroke-width="1.600"/>${wave(88, 232, 185, 16, 6)}
    ${tag(246, 56, 'だんだん よわく', null, null, 12.5)}${tag(160, 216, 'いとは よく つたえる', null, null, 12.5)}`);

  add('sph-tight', '320 220', 'いとを ぴんと はると、ふるえが つよく つたわって よく きこえる', `${bg(220, '#dcebee')}${cloud(60, 28, .8)}${cloud(250, 34, .6)}<path d="M0 120Q80 96 170 114T320 104V220H0Z" fill="#b9d3c4"/>${tree(148, 158, .6)}${tree(176, 157, .5, '#79ad88')}
    ${talk(46, 98, .66)}${hear(274, 104, .66)}<path d="M100 114H221" stroke="${RED}" stroke-width="2"/>${wave(103, 218, 114, 14, 8, OR, 3.4)}
    <path d="M0 166Q10 154 22 162Q34 150 48 160Q62 150 74 161Q88 151 102 161Q116 151 130 161Q146 150 160 161Q176 151 190 161Q204 151 218 161Q232 150 246 160Q260 150 274 161Q290 151 302 161Q314 154 320 162V220H0Z" fill="#7fb08a"/><path d="M0 188Q160 176 320 188V220H0Z" fill="#679a76"/>
    ${arrow(14, 182, -90, 40, OR, 9)}${arrow(306, 182, 90, 40, OR, 9)}
    ${T(160, 82, 'ぴん！', 22, '#a34a38', 'middle', 700)}<circle cx="96" cy="201" r="9" fill="none" stroke="${WHITE}" stroke-width="4"/>${tag(170, 201, 'よく きこえる', null, null, 14)}`);

  add('sph-slack', '320 224', 'いとが だらんと たるむと、ふるえが とちゅうで にげて、きこえにくく なる', `${bg(224, '#f3e6d6')}<rect x="122" y="18" width="76" height="52" rx="4" fill="#cde2e8"/><path d="M160 18V70M122 44H198" stroke="${WHITE}" stroke-width="4"/>
    ${talk(52, 82, .66)}${hear(268, 88, .66, { mouth: oops })}
    <path d="M0 154H320V224H0Z" fill="#ecd8b4"/><path d="M0 188H320V224H0Z" fill="#b0835a"/><path d="M0 188H320V194H0Z" fill="#c9a27c"/>
    <path d="M106 98C130 172 190 172 215 97" stroke="${RED}" stroke-width="2.200" fill="none"/>
    <path d="M106 98q8 1 4 7t5 8t4 8t6 6" stroke="${OR}" stroke-width="3.400" fill="none" stroke-linecap="round"/>
    ${[[104, 134, 38], [128, 156, 14], [162, 161, 0], [196, 154, -16]].map(([x, y, r], i) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M-8 2q-5 4 -2 8t-3 8M0 3q-4 5 0 9t0 9M8 2q5 4 2 8t3 8" stroke="${OR}" stroke-width="2.400" opacity="${[1, .85, .65, .45][i]}" fill="none" stroke-linecap="round"/>`).join('')}
    ${T(160, 100, 'だらん', 20, '#a34a38', 'middle', 700)}${tag(160, 206, 'ふるえが にげる', null, null, 14)}`);

  const bigcup = (x, y, r) => cup(x, y, r, 2);
  add('sph-pinch', '320 220', 'いとの まんなかを ゆびで つまむと、ふるえが とまって こえが つたわらない', `${bg(220, '#dfe9dc')}<path d="M0 156H320V220H0Z" fill="#d8bd97"/><rect y="152" width="320" height="5" fill="${WHITE}"/>
    <path d="M55 120H265" stroke="${RED}" stroke-width="2.600"/>${wave(57, 150, 120, 11, 11, OR, 4)}
    ${bigcup(-5, 120, 0)}${bigcup(325, 120, 180)}
    <path d="M176 0H248V26C246 52 232 64 212 70L176 60Z" fill="#6a98bd"/><path d="M222 0H248V26C246 52 232 64 212 70C224 50 226 24 222 0Z" fill="#4f7b9e"/><path d="M182 48Q206 62 234 44L228 60Q208 72 184 60Z" fill="${WHITE}"/>
    <path d="M184 58Q206 70 228 58C230 78 222 96 206 104L176 100C168 88 176 72 184 58Z" fill="${SK[0]}"/><path d="M228 58C230 78 222 96 206 104L194 102C212 94 216 76 214 64Z" fill="${SK[1]}"/>
    ${limb('M212 90C206 112 190 124 171 126', SK[1], 17)}${limb('M210 88C204 108 188 121 171 123', SK[0], 13)}
    ${limb('M186 72C168 80 160 94 160 109', SK[1], 18)}${limb('M185 72C167 80 159 94 159 108', SK[0], 14.5)}<path d="M154 110Q155 118 160 118T165 110Q160 105 154 110Z" fill="#f5b7ab"/>
    ${line('M200 100Q206 100 210 94', '#dca07c')}
    ${tag(100, 58, 'つまむ', 157, 106, 14)}${T(256, 92, 'しーん', 17, '#6f7f88', 'middle', 700)}${tag(160, 188, 'ふるえが とまる', null, null, 14)}`);

  const spool = (x, y, c, d, n) => `${shadow(x, y + 19, 17, 3)}<ellipse cx="${x}" cy="${y + 15}" rx="16" ry="5" fill="#8a6449"/><path d="M${x - 11} ${y - 12}H${x + 11}V${y + 13}H${x - 11}Z" fill="${c}"/><path d="${[...Array(n)].map((_, i) => `M${x - 11} ${f1(y - 11 + (i + .5) * 24 / n)}h22`).join('')}" stroke="${d}" stroke-width="${f1(10 / n)}"/><ellipse cx="${x}" cy="${y - 13}" rx="16" ry="5" fill="#c9a27c"/><ellipse cx="${x}" cy="${y - 13}" rx="4" ry="1.500" fill="#8a6449"/>`;
  add('sph-strings', '320 232', 'どんな いとが いちばん よく きこえるかは、きまった こたえが みつからない。いろいろ くらべて みよう', `${bg(232, '#d8bd97')}<path d="M0 62H320M0 124H320M0 186H320M210 0V62M90 62V124M250 124V186" stroke="#c9a97e" stroke-width="2"/>
    ${[[34, '#efe3c6', '#cdb88e', 5, 'M83 34C120 28 150 40 198 34', 2.6, '#a98a55'], [96, '#6a98bd', '#4f7b9e', 3, 'M83 96C120 104 160 88 198 96', 6, '#4f7b9e'], [158, '#d9d4e8', '#a9a0c4', 9, 'M83 158C116 152 160 164 198 158', 1.1, '#6d6390']].map(([y, c, d, n, p, w, k], i) => `<rect x="10" y="${y - 27}" width="300" height="54" rx="12" fill="#f3e6d6" opacity=".55"/>${spool(34, y, c, d, n)}<path transform="translate(2 4)" d="${p}" stroke="#2a2924" opacity=".12" stroke-width="${w + 1}" fill="none"/><path d="${p}" stroke="${k}" stroke-width="${w}" fill="none"/>${i === 1 ? `<path d="${p}" stroke="#8fb6d3" stroke-width="2.600" stroke-dasharray="4 4" fill="none"/>` : ''}${cup(56, y, 0, .95)}${cup(225, y, 180, .95)}${T(272, y + 11, '？', 30, '#a34a38', 'middle', 700)}`).join('')}
    ${tag(160, 209, 'いろいろな いとで くらべる', null, null, 13.5)}`);

  const tel = (x, y, f) => `<g transform="translate(${x} ${y}) scale(${f} 1)">${shadow(0, 20, 32, 4)}<path d="M-24 -4H24L30 20H-30Z" fill="#5f7480"/><path d="M10 -4H24L30 20H14Z" fill="#4a5c66"/><path d="M-13 1h6M-3 1h6M7 1h6M-14 7h6M-3 7h6M8 7h6M-15 13h6M-3 13h6M9 13h6" stroke="#dfe6e8" stroke-width="3.600"/><path d="M-32 -8Q-32 -20 -18 -20H18Q32 -20 32 -8V-3H16V-9H-16V-3H-32Z" fill="#7d929d"/><path d="M-26 -16Q-22 -18 -14 -18H14" stroke="#b7c6cd" stroke-width="2.500" fill="none" stroke-linecap="round"/></g>`;
  add('sph-electric', '320 240', 'いえの でんわは おとを でんきに かえて おくる。いとでんわは でんきを つかわず、ふるえの まま はこぶ', `${bg(240, '#f3e6d6')}<path d="M0 72H320V120H0Z" fill="#b0835a"/><path d="M0 72H320V78H0Z" fill="#c9a27c"/>
    ${line('M76 64C110 88 120 56 160 58S214 88 244 64', INK, 3.4)}${tel(46, 54, 1)}${tel(274, 54, -1)}
    <circle cx="160" cy="52" r="25" fill="#fff3c4"/><path d="M166 32L147 56H158L152 74L174 48H162Z" fill="#e5b844"/><path d="M166 32L160 40L156 52H166L152 74L174 48H162Z" fill="#cf9f38" opacity=".6"/>
    <path d="M0 120H320V240H0Z" fill="#dcebee"/><path d="M0 172Q160 152 320 172V240H0Z" fill="#a8c9a2"/><rect y="117" width="320" height="6" fill="${WHITE}"/>
    ${talk(42, 164, .52)}${hear(278, 169, .52)}<path d="M85 176H236" stroke="${RED}" stroke-width="1.800"/>${wave(87, 234, 176, 16, 6)}
    <path d="M0 212H320V240H0Z" fill="#7fb08a"/>${tag(160, 99, 'いえの でんわ：でんきに かえる')}${tag(160, 226, 'いとでんわ：ふるえの まま')}`);

  const win = (x, wall, roof, body) => `<rect x="${x}" width="104" height="224" fill="${wall}"/><rect x="${x}" width="104" height="14" fill="${roof}"/><path d="M${x} 52h104M${x} 190h104M${x} 206h104" stroke="#2a2924" stroke-width="1.500" opacity=".08"/>`;
  add('sph-fast', '320 224', 'おとは とても はやく すすむので、ちかい きょりの いとでんわでは、おくれは わからない', `${bg(224, '#cfe4ea')}${cloud(164, 26, .7)}<path d="M96 170Q160 150 224 170V224H96Z" fill="#a8c9a2"/>
    ${win(0, '#f0d9b8', '#b5654f')}${win(216, '#e6dbe8', '#6f6a8c')}<path d="M100 0H104V224H100ZM216 0H220V224H216Z" fill="#2a2924" opacity=".12"/>
    <path d="M-4 30H84V150H-4ZM236 30H324V150H236Z" fill="#5f7480"/><path d="M84 26H90V150H84ZM230 26H236V150H230ZM0 24H90V31H0ZM230 24H320V31H230Z" fill="${WHITE}"/>
    ${talk(40, 88, .6)}${hear(276, 94, .6)}<path d="M0 156H96V190H0Z" fill="#f0d9b8"/><path d="M224 156H320V190H224Z" fill="#e6dbe8"/><path d="M0 148H98V160H0ZM222 148H320V160H222Z" fill="${WHITE}"/><path d="M0 156H98V160H0ZM222 156H320V160H222Z" fill="#d9d0bd"/>
    <path d="M89 102H227" stroke="${RED}" stroke-width="2"/>${wave(92, 224, 102, 16, 7)}${arrow(208, 74, 90, 80, OR, 11)}
    ${tag(160, 134, 'すぐ とどく', null, null, 13)}${tag(160, 200, 'おくれは わからない', null, null, 13.5)}`);

  {
    const kids = (y, x2, m) => `${person(28, y, 1.22, { top: '#e5b844', bottom: '#8a6449', arm: ' ' })}${limb(`M36 ${y - 23}L46 ${y - 31}`, '#e5b844', 5)}${cup(40, y - 34, 0, .5)}${person(x2, y, 1.22, { top: '#6a98bd', bottom: '#5a5f70', hair: '#7c5238', long: true, arm: ' ' })}${limb(`M${x2 - 8} ${y - 23}L${x2 - 18} ${y - 31}`, '#6a98bd', 5)}${cup(x2 - 11, y - 35, 180, .5)}`;
    const row = (i, c, g) => `<rect y="${i * 66}" width="320" height="66" fill="${c}"/><rect y="${i * 66 + 50}" width="320" height="16" fill="${g}"/>`;
    add('sph-look', '320 236', 'ぴんと はる、だらんと させる、ゆびで つまむ。どれが いちばん よく きこえるか くらべて みよう', `${bg(236, '#e3c99f')}${row(0, '#dcebee', '#a8c9a2')}${row(1, '#f7e7cd', '#d8bd97')}${row(2, '#e4e0ee', '#c0b7d6')}
      ${kids(60, 214)}${kids(126, 188)}${kids(192, 214)}
      <path d="M56 26H187M56 92Q109 142 161 91M56 158H187" stroke="${RED}" stroke-width="2.200" fill="none"/>
      ${limb('M131 143V146', '#8f83bf', 13)}${limb('M127 149V156', SK[1], 6)}${limb('M135 149V156', SK[0], 6)}
      ${[['ぴん', 34], ['だらん', 100], ['つまむ', 166]].map(([s, y]) => T(272, y, s, 17, '', 'middle', 700)).join('')}${tag(160, 217, 'どれが よく きこえる？', null, null, 14)}`);
  }

  // ========== せいたい ==========
  const PK = '#f2c4c4', PD = '#dc9a9c', CORD = '#c9634e';
  // のどの つつの なか。原点は せいたいの まんなか。gap は せいたいの あいだの 半分
  const tube = (gap, h) => `<path d="M-25 ${-h}H25V${h}H-25Z" fill="${PD}"/><path d="M-19 ${-h}H19V${h}H-19Z" fill="#fbe6e2"/><path d="M-20 -9Q${-gap - 2} -7 ${-gap} -3Q${-gap - 3} 6 -20 11ZM20 -9Q${gap + 2} -7 ${gap} -3Q${gap + 3} 6 20 11Z" fill="${CORD}"/><path d="M-20 -8Q${-gap - 3} -6 ${-gap - 1} -3M20 -8Q${gap + 3} -6 ${gap + 1} -3" stroke="#e08f80" stroke-width="2.200" fill="none"/>`;
  add('vc-breath', '320 256', 'はいからの いきが、のどの せいたいを ふるわせて こえに なる', `${bg(256, '#dcebee')}<circle cx="150" cy="96" r="108" fill="#e8f2f3"/>
    <path d="M44 256C42 176 74 150 122 142H178C226 150 258 176 256 256Z" fill="#8fb4d0"/><path d="M212 154C246 168 257 196 256 256H214C224 214 222 182 212 154Z" fill="#6a98bd"/>
    <path d="M126 92H174V142Q150 158 126 142Z" fill="${SK[1]}"/>${head(150, 60, .76, { body: false, mouth: 'open' })}
    <path d="M140 172C126 160 104 172 94 196C88 212 88 226 94 230C108 236 128 230 138 220ZM160 172C174 160 196 172 206 196C212 212 212 226 206 230C192 236 172 230 162 220Z" fill="${PK}"/><path d="M160 172C174 160 196 172 206 196C212 212 212 226 206 230C200 233 192 233 184 231C198 214 190 180 160 172ZM138 220C128 230 108 236 94 230C108 228 126 222 139 204Z" fill="${PD}" opacity=".7"/>
    <path d="M137 106H163V136L157 144V176L184 200L179 206L150 183L121 206L116 200L143 176V144L137 136Z" fill="#fbe6e2" stroke="${PD}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M138 116Q146 117 149 121Q146 129 138 131ZM162 116Q154 117 151 121Q154 129 162 131Z" fill="${CORD}"/><path d="M132 114l-4 4l4 4l-4 4l4 4M168 114l4 4l-4 4l4 4l-4 4" stroke="${CORD}" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${arrow(150, 136, 0, 34, '#4f8fbf', 5)}${line('M120 202L141 184M180 202L159 184', '#4f8fbf', 3.6)}
    ${arcs(206, 80, 3, 1, OR, 5)}${T(266, 86, 'こえ', 17, '#a34a38', 'middle', 700)}
    ${tag(252, 128, 'せいたい', 157, 123, 13)}${tag(50, 140, 'いき', 149, 158, 13)}${tag(52, 188, 'はい', 104, 206, 13)}${tag(160, 242, 'いきで せいたいが ふるえる', null, null, 13)}`);

  {
    const lens = (x, y, gap, on) => `<path d="M${x - 14} ${y - 50}L${x} ${y - 74}L${x + 14} ${y - 50}Z" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="52" fill="${WHITE}"/><clipPath id="f-vc-open-close-x${on ? 2 : 1}"><circle cx="${x}" cy="${y}" r="47"/></clipPath><g clip-path="url(#f-vc-open-close-x${on ? 2 : 1})"><circle cx="${x}" cy="${y}" r="47" fill="${SK[0]}"/><g transform="translate(${x} ${y + 4}) scale(1.150)">${tube(gap, 48)}</g></g>`;
    add('vc-open-close', '320 252', 'いきを する ときは せいたいが ひらいて とおりみちから かくれ、こえを だす ときだけ とおりみちに でて くる', `${bg(252, '#dcebee')}<path d="M160 0H320V252H160Z" fill="#f7e0c6"/>
      ${head(80, 48, .56)}${head(240, 48, .56, { mouth: 'open' })}<path d="M0 98H160V252H0Z" fill="#c2dbe2"/><path d="M160 98H320V252H160Z" fill="#eecba6"/><path d="M157 0H163V252H157Z" fill="${WHITE}"/><path d="M0 228H320V252H0Z" fill="#b9cfc4"/>
      ${lens(80, 150, 16, 0)}${lens(240, 150, 1.6, 1)}
      ${arrow(80, 112, 0, 62, '#4f8fbf', 9)}${arrow(240, 166, 0, 18, '#4f8fbf', 6)}
      ${line('M230 134q5 -5 10 0t10 0M229 124q5.500 -5 11 0t11 0M228 114q6 -5 12 0t12 0', OR, 3.2)}${arcs(284, 58, 2, 1, OR, 4)}
      ${tag(37, 105, 'せいたい', 60, 153, 11.5)}
      ${tag(80, 214, 'いきを する とき', null, null, 12.5)}${tag(240, 214, 'こえを だす とき', null, null, 12.5)}${T(160, 245, 'こえの ときだけ でて くる', 13.5)}`);
  }

  {
    const M = {
      あ: `<path d="M-13 12Q0 6 13 12Q15 34 0 36Q-15 34 -13 12Z" fill="#8e3b30"/><path d="M-10 30Q0 22 10 30Q6 36 0 36T-10 30Z" fill="#e58f86"/><path d="M-9 11Q0 8 9 11V14H-9Z" fill="${WHITE}"/>`,
      い: `<path d="M-19 17Q0 13 19 17Q16 28 0 28T-19 17Z" fill="#8e3b30"/><path d="M-15 17Q0 14 15 17L13 20H-13ZM-10 27Q0 24 10 27Q0 28.500 -10 27Z" fill="${WHITE}"/><path d="M-12 24Q0 19 12 24Q0 28 -12 24Z" fill="#e58f86"/>`,
      う: `<ellipse cy="21" rx="8" ry="7.500" fill="#d98472"/><ellipse cy="21" rx="4" ry="3.800" fill="#8e3b30"/>`,
      え: `<path d="M-16 14Q0 10 16 14Q15 30 0 30T-16 14Z" fill="#8e3b30"/><path d="M-12 14Q0 11 12 14L11 17H-11Z" fill="${WHITE}"/><path d="M-13 25Q0 17 13 25Q7 30 0 30T-13 25Z" fill="#e58f86"/>`,
      お: `<ellipse cy="23" rx="12.500" ry="14" fill="#d98472"/><ellipse cy="23" rx="8.500" ry="10" fill="#8e3b30"/><path d="M-6 30Q0 26 6 30Q0 35 -6 30Z" fill="#e58f86"/>`,
    };
    const face = (x, y, k, c, h) => `<circle cx="${x}" cy="${y + 2}" r="48" fill="${c}"/><g transform="translate(${x - 9} ${y})"><ellipse cx="-36" cy="4" rx="6" ry="8" fill="${SK[0]}"/><ellipse cx="36" cy="4" rx="6" ry="8" fill="${SK[1]}"/><path d="M-36 -6C-36 -28 -20 -38 0 -38S36 -28 36 -6C36 26 20 41 0 41S-36 26 -36 -6Z" fill="${SK[0]}"/><path d="M30 -24Q36 -16 36 -6C36 26 20 41 0 41Q-8 41 -16 37C14 38 34 12 30 -24Z" fill="${SK[1]}" opacity=".65"/><circle cx="-23" cy="12" r="5.500" fill="#eda9a0" opacity=".7"/><circle cx="23" cy="12" r="5.500" fill="#eda9a0" opacity=".7"/><path d="M-14 -5v3M14 -5v3" stroke="${INK}" stroke-width="6.500" stroke-linecap="round"/>${M[k]}<path d="M-38 0C-46 -32 -26 -48 1 -48S46 -32 38 0C36 -10 34 -14 29 -19C18 -15 4 -16 -5 -25C-10 -17 -22 -14 -30 -13Q-36 -8 -38 0Z" fill="${h}"/></g><circle cx="${x + 38}" cy="${y + 28}" r="17" fill="${WHITE}"/>${T(x + 38, y + 35.5, k, 20, '#a34a38', 'middle', 700)}`;
    add('vc-aiueo', '320 248', 'くちと したの かたちを かえると、あ・い・う・え・お の おとに なる', `${bg(248, '#cfe0d4')}<path d="M0 206H320V248H0Z" fill="#c9a27c"/><path d="M0 206H320V211H0Z" fill="#dcbc98"/>${face(58, 54, 'あ', '#f7d9b8', '#5a4334')}${face(158, 54, 'い', '#dcebee', '#7c5238')}${face(258, 54, 'う', '#e8e0f0', '#3f3834')}${face(108, 154, 'え', '#f6e7bd', '#7c5238')}${face(212, 154, 'お', '#f3d5d3', '#5a4334')}
      ${tag(160, 229, 'くちの かたちで ことばに', null, null, 14)}`);
  }

  {
    const box = (x, w) => `${shadow(x + 3, 154, 66, 7)}<path d="M${x - 56} 78H${x + 56}L${x + 64} 104H${x - 64}Z" fill="#5a4a3e"/><path d="M${x - 56} 78H${x + 56}L${x + 58} 86H${x - 58}Z" fill="#46392f"/><path d="M${x - 64} 104H${x + 64}V150H${x - 64}Z" fill="#8fb4d0"/><path d="M${x + 44} 104H${x + 64}V150H${x + 44}Z" fill="#6a98bd"/><path d="M${x - 64} 104H${x + 64}V110H${x - 64}Z" fill="#b4cfe2"/><path d="M${x - 56} 78L${x - 64} 104V110L${x - 50} 78ZM${x + 56} 78L${x + 64} 104V110L${x + 50} 78Z" fill="#b4cfe2"/>
      <path d="M${x - 64} 122V92Q${x} 85 ${x + 64} 92V122" stroke="#a8742f" stroke-width="${w + 1.6}" fill="none" stroke-linejoin="round"/><path d="M${x - 64} 122V92Q${x} 85 ${x + 64} 92V122" stroke="#e5b065" stroke-width="${w}" fill="none" stroke-linejoin="round"/><path d="M${x - 50} ${92 - w}Q${x} ${80 - w} ${x + 50} ${92 - w}M${x - 50} ${95 + w}Q${x} ${103 + w} ${x + 50} ${95 + w}" stroke="${OR}" stroke-width="1.800" stroke-dasharray="5 5" fill="none" stroke-linecap="round"/>`;
    const finger = x => `${limb(`M${x + 38} 8Q${x + 30} 44 ${x + 8} 74`, SK[1], 19)}${limb(`M${x + 37} 6Q${x + 28} 42 ${x + 6} 73`, SK[0], 15)}<path d="M${x + 1} 70Q${x + 3} 81 ${x + 10} 77Q${x + 12} 71 ${x + 8} 66Z" fill="#f5b7ab"/>`;
    add('vc-rubber', '320 232', 'ほそい わゴムは たかい おと、ふとい わゴムは ひくい おと。せいたいも おなじ', `${bg(232, '#f0e2c4')}<path d="M0 126H320V232H0Z" fill="#d8bd97"/><path d="M0 126H320V131H0Z" fill="#e6d0ae"/>
      ${box(82, 2.4)}${box(238, 11)}${finger(82)}${finger(238)}${wave(16, 78, 40, 10, 7, '#4f8fbf', 3)}${wave(170, 236, 40, 3, 11, RED, 6)}
      ${tag(82, 172, 'ほそい→たかい', null, null, 13)}${tag(238, 172, 'ふとい→ひくい', null, null, 13)}${T(160, 212, 'せいたいは わゴムの よう', 15)}`);
  }

  {
    const wing = (r, o) => `<g transform="rotate(${r})" opacity="${o}"><path d="M0 0C-13 -20 -15 -54 0 -70C15 -54 13 -20 0 0Z" fill="${WHITE}"/><path d="M0 -4V-62M-3 -18Q-7 -34 -5 -50M3 -18Q7 -34 5 -50" stroke="#a9a3c2" stroke-width="1.500" fill="none"/></g>`;
    const leg = d => `${line(d, '#3f3b3c', 2.8)}<path d="${d}" stroke="${WHITE}" stroke-width="2.800" fill="none" stroke-dasharray="4 10" stroke-dashoffset="-8"/>`;
    add('vc-mosquito', '320 230', 'ふるえる ものの はやさで おとの たかさが きまる。かの はおとが たかいのは、1びょうに やく 470かいも はばたくから', `${bg(230, '#c7bfdc')}<circle cx="106" cy="92" r="86" fill="#d9d3e8"/><circle cx="284" cy="32" r="13" fill="#f6e7bd"/><path d="M0 178H320V230H0Z" fill="#a99fc6"/><path d="M196 190Q200 172 222 173H320V192H196Z" fill="#ece7f4"/><path d="M190 186H320V230H190Z" fill="#8f83bf"/><path d="M190 186H320V194H190Z" fill="#b3a9d6"/>
      <g transform="translate(-11 -3)">${leg('M108 112L122 88L146 116L160 108')}${leg('M104 114L122 140L142 150')}${leg('M98 116L104 144L94 164')}
      <path d="M108 100C126 98 156 116 172 138C172 145 164 146 158 142C138 134 118 126 104 116Z" fill="#4d484a"/><path d="M158 142C138 134 118 126 104 114C126 122 150 128 172 138C172 145 164 146 158 142Z" fill="#333031"/><path d="M122 104Q122 114 116 122M136 111Q136 121 130 129M149 120Q149 128 144 136" stroke="${WHITE}" stroke-width="3" fill="none"/>
      <g transform="translate(98 94)">${wing(-52, .3)}${wing(-32, .5)}${wing(-12, .9)}${wing(66, .3)}${wing(46, .5)}${wing(26, .9)}</g>
      <ellipse cx="96" cy="104" rx="18" ry="15" fill="#5b5557"/><path d="M112 98Q116 116 98 119Q84 120 79 110Q102 116 112 98Z" fill="#383435"/><path d="M86 96Q96 91 106 95" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${leg('M92 116L78 138L82 162')}${leg('M98 118L112 146L108 168')}${leg('M88 114L64 134L56 154')}
      ${line('M58 118L38 138', '#383435', 3.4)}${line('M60 106L42 92M65 101L56 82M52 99l-9 1M59 91l5 -8', '#5b5557', 2.2)}<circle cx="70" cy="111" r="15" fill="#5b5557"/><circle cx="65" cy="108" r="7" fill="${WHITE}"/><circle cx="63.500" cy="109" r="4.200" fill="${INK}"/><circle cx="62.300" cy="107.300" r="1.400" fill="${WHITE}"/></g>
      ${line('M34 36Q24 48 24 62M46 26Q34 34 28 44M152 30Q164 38 170 50M164 26Q176 34 182 44', OR, 3)}
      ${T(244, 74, 'プーン', 27, '#6d4f8c', 'middle', 700)}${wave(196, 292, 92, 16, 7, '#6d4f8c', 2.6)}${tag(244, 122, 'たかい おと', null, null, 13)}${tag(234, 154, '1びょうに やく 470かい', null, null, 11.5)}${tag(108, 207, 'ふるえが はやいと たかい', null, null, 13)}`);
  }

  {
    const X = 78, K = 18;
    const bar = (y, mm, name, who) => `<circle cx="38" cy="${y - 4}" r="27" fill="${WHITE}" opacity=".7"/>${who}<path d="M${X} ${y + 2}H${X + mm * K}Q${X + mm * K + 0} ${y + 12} ${X + mm * K - 8} ${y + 18}H${X + 8}Q${X} ${y + 12} ${X} ${y + 2}Z" fill="${CORD}"/><path d="M${X} ${y + 2}H${X + mm * K}V${y + 7}H${X}Z" fill="#e8a79c"/>${T(X, y - 7, name, 13, '', 'start')}`;
    add('vc-length', '320 244', 'せいたいの ながさは おとなの おとこの ひと やく 12ミリ、おんなの ひと やく 9ミリ、8さいの こどもは やく 5ミリ', `${bg(244, '#dfe9dc')}<path d="M${[...Array(13)].map((_, i) => `${i ? 'M' : ''}${X + i * K} 16V196`).join('')}" stroke="${WHITE}" stroke-width="1.500" opacity=".5"/>
      ${bar(44, 12, 'おとこの ひと　やく 12ミリ', head(38, 40, .33, { body: false, hair: 'k' }))}${bar(104, 9, 'おんなの ひと　やく 9ミリ', head(38, 100, .32, { body: false, hair: 'c', style: 'bob' }))}${bar(164, 5, '8さいの こども　やく 5ミリ', head(38, 162, .27, { body: false, style: 'spike' }))}
      <path d="M68 194H306V214H68Z" fill="#f0d48a"/><path d="M68 210H306V214H68Z" fill="#d3b05f"/><path d="M${[...Array(13)].map((_, i) => `${i ? 'M' : ''}${X + i * K} 194v${i % 5 ? 6 : 10}`).join('')}" stroke="${INK}" stroke-width="1.400"/>${T(160, 235, 'せいたいの ながさ', 13.5)}`);
  }

  // おとな・せの高い子の 全身。足もとが (x, y)、高さは やく 68*s
  const adult = (x, y, s, o = {}) => {
    const { top = '#5f9f7f', topD = '#477e63', bottom = '#4f6f8c', arm = 'M-9 -43L-13 -25M9 -43L13 -25', hands = [[-13.3, -23], [13.3, -23]], coat = false, over = '', ...h } = o;
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 -28H8L7 -1.500H1L0 -20L-1 -1.500H-7Z" fill="${bottom}"/><path d="M-7 -1.200h4.500M2.500 -1.200h4.500" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="${arm}" stroke="${topD}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>${hands.map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.400" fill="${SK[0]}"/>`).join('')}<path d="M-3 -52H3V-44H-3Z" fill="${SK[1]}"/><path d="M-6 -47H6Q10 -46 10 -41L9 ${coat ? -18 : -25}Q0 ${coat ? -16 : -23} -9 ${coat ? -18 : -25}L-10 -41Q-10 -46 -6 -47Z" fill="${top}"/>${over}${head(0, -57, .17, { body: false, ...h })}</g>`;
  };
  // のどの はこ（なかに せいたい）
  const lary = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 -30H7V30H-7Z" fill="#fbe6e2" stroke="${PD}" stroke-width="3"/><path d="M-20 -17Q-10 -20 0 -10Q10 -20 20 -17L16 12Q8 19 0 19T-16 12Z" fill="#8fb4d0"/><path d="M0 -10Q10 -20 20 -17L16 12Q8 19 0 19Z" fill="#6a98bd"/><path d="M-11 -2H11V8H-11Z" fill="#fbe6e2"/><path d="M-11 0L-1 2V5L-11 7ZM11 0L1 2V5L11 7Z" fill="${CORD}"/></g>`;
  add('vc-change', '320 256', 'おとこの こは 11さいから 14さいはん ごろ、のどの はこが おおきく なって こえが ひくく なる', `${bg(256, '#f3e6d6')}<path d="M0 194H320V256H0Z" fill="#d8bd97"/><rect y="190" width="320" height="5" fill="${WHITE}"/><rect x="148" y="40" width="24" height="150" fill="#c9a27c"/><path d="M165 40H172V190H165Z" fill="#b0835a"/><path d="M148 58h9M148 73h6M148 88h9M148 103h6M148 118h9M148 133h6M148 148h9M148 163h6M148 178h9" stroke="#7a5a40" stroke-width="2"/>
    ${shadow(52, 205, 26)}${adult(52, 205, 1.62, { top: '#6a98bd', topD: '#4f7b9e', bottom: '#8a6449', mouth: 'open' })}${shadow(214, 205, 32)}${adult(214, 205, 2.06, { mouth: 'open' })}
    ${[[112, 128, 29, .68], [280, 122, 36, 1.02]].map(([x, y, r, s], i) => `<path d="M${i ? 220 : 56} ${i ? 101 : 129}L${x - r * .7} ${y - r * .6}V${y + r * .6}Z" fill="${WHITE}" opacity=".5"/><circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="${r - 3}" fill="${SK[0]}"/>${lary(x, y, s)}`).join('')}
    ${wave(76, 124, 82, 10, 6, '#4f8fbf', 2.8)}${wave(250, 304, 71, 3, 9, RED, 5.5)}
    ${arrow(172, 213, 90, 62, OR, 8)}
    ${tag(160, 18, '11さいから 14さいはん ごろ', null, null, 13)}${tag(160, 234, 'のどの はこが おおきく なる', null, null, 14)}${tag(258, 45, 'こえが ひくく なる', null, null, 11.5)}`);

  add('vc-octave', '320 246', 'こえがわりで せいたいが ながく あつく なると、はなす こえは おんなの ひとより やく 1オクターブ ひくく なる', `${bg(246, '#e4ecdc')}<circle cx="60" cy="58" r="50" fill="#cfe0ec"/><circle cx="260" cy="58" r="50" fill="#f5dcdc"/>
    ${head(60, 60, .56, { hair: 'k', mouth: 'open', top: '#6a98bd' })}${head(260, 60, .56, { hair: 'c', style: 'bob', mouth: 'open', top: '#d98472', topD: '#c9634e' })}
    ${wave(104, 150, 62, 3, 9, '#4f7b9e', 5.5)}${wave(168, 208, 62, 10, 6, '#c9634e', 2.8)}${T(125, 94, 'ひくい', 14, '', 'middle', 700)}${T(191, 94, 'たかい', 14, '', 'middle', 700)}
    <path d="M14 112H306V246H14Z" fill="#8a6449"/><path d="M14 112H306V120H14Z" fill="#a87f5e"/><path d="M24 122H296V194H24Z" fill="#5f4433"/>
    ${[...Array(8)].map((_, i) => `<path d="M${33 + i * 32} 124h30v60q0 4 -4 4h-22q-4 0 -4 -4z" fill="${i === 0 ? '#b9d2e6' : i === 7 ? '#f3c4bf' : '#fffaf0'}"/><path d="M${33 + i * 32} 181h30v3q0 4 -4 4h-22q-4 0 -4 -4z" fill="#d9d0bd"/>`).join('')}${[1, 2, 4, 5, 6].map(i => `<path d="M${22 + i * 32 + 1} 124h18v38h-18z" fill="#3a3833"/><path d="M${22 + i * 32 + 4} 124h5v32h-5z" fill="#66635c"/>`).join('')}
    <circle cx="48" cy="171" r="8" fill="#4f7b9e"/><circle cx="272" cy="171" r="8" fill="#c9634e"/>
    ${line('M48 200V214H272V200', WHITE, 3)}${tag(160, 216, 'やく 1オクターブ', null, null, 14)}`);

  add('vc-adams-apple', '320 244', 'のどの はこが おおきく なって まえに でた ところが のどぼとけ。おとこの ひとで めだつ', `${bg(244, '#d3e6ea')}<path d="M0 40H320M0 84H320M0 128H320M0 172H320M44 0V200M88 0V200M132 0V200M176 0V200M220 0V200M264 0V200M308 0V200" stroke="#eaf4f5" stroke-width="2.500"/><rect x="222" y="14" width="84" height="74" rx="8" fill="${WHITE}"/><rect x="228" y="20" width="72" height="62" rx="5" fill="#b9d6de"/><path d="M236 62L268 26M250 72L290 28" stroke="${WHITE}" stroke-width="5" opacity=".7" stroke-linecap="round"/>
    <path d="M36 244C38 206 66 192 104 186L172 184C204 190 226 208 230 244Z" fill="#6a98bd"/><path d="M36 244C38 206 66 192 104 186C84 204 76 222 76 244Z" fill="#4f7b9e"/>
    <path d="M100 100H166C167 114 167 122 169 130C180 134 184 142 179 150C176 156 171 158 171 164C171 174 174 182 178 186Q138 212 100 187Z" fill="${SK[0]}"/><path d="M100 100H124C116 130 116 168 126 198Q112 196 100 187ZM112 100H166L167 118Q140 126 112 110Z" fill="${SK[1]}"/>
    <path d="M146 120V194" stroke="${PD}" stroke-width="17"/><path d="M146 120V194" stroke="#fbe6e2" stroke-width="11"/><path d="M140 130Q156 124 168 134Q178 140 175 147Q168 156 160 164Q148 168 139 162Z" fill="#8fb4d0"/><path d="M139 156Q160 158 175 146Q168 156 160 164Q148 168 139 162Z" fill="#6a98bd"/>
    ${side(130, 70, 1, { body: false, hair: 'k', mouth: 'smile' })}
    ${tag(258, 128, 'のどぼとけ', 180, 144, 13)}${tag(56, 152, 'のどの はこ', 150, 146, 12)}${tag(160, 224, 'まえに でた のどの はこ', null, null, 14)}`);

  {
    const touch = (x, y) => `<g transform="translate(${x} ${y}) scale(.72)">${limb('M-66 128C-62 110 -40 96 -20 84', '#c99a35', 32)}${limb('M-66 128C-62 110 -40 96 -20 84', '#e5b844', 25)}<path d="M-28 74C-16 62 2 56 16 60C22 62 23 68 18 70L4 73L22 73C27 75 26 81 21 82L6 83L18 86C21 89 19 93 14 93C2 95 -10 98 -18 96C-28 92 -32 82 -28 74Z" fill="#fbdcc0"/>${line('M4 73L20 72.500M6 83L20 82.500', '#dca07c')}</g>`;
    const o = { hair: 'c', style: 'bob', top: '#e5b844', topD: '#c99a35' };
    add('vc-look', '320 236', 'のどに てを あてて、こえを だした ときと だまって いきを した ときを くらべる', `${bg(236, '#f7d9b8')}<path d="M160 0H320V236H160Z" fill="#dcebee"/>
      ${head(80, 76, .72, { ...o, mouth: 'open', eye: 'shut' })}${head(240, 76, .72, { ...o, mouth: 'flat' })}${touch(80, 76)}${touch(240, 76)}
      ${line('M50 110l-6 4l6 4l-6 4l6 4M41 108l-6 4l6 4l-6 4l6 4M110 110l6 4l-6 4l6 4l-6 4M119 108l6 4l-6 4l6 4l-6 4', RED, 3)}${arcs(124, 90, 2, 1, OR, 4.5)}
      <path d="M0 162H320V236H0Z" fill="#c9a27c"/><path d="M0 162H320V168H0Z" fill="#dcbc98"/><path d="M157 0H163V162H157Z" fill="${WHITE}"/>
      ${tag(80, 184, 'あー：ぶるぶる', null, null, 13.5)}${tag(240, 184, 'だまる：？', null, null, 13.5)}${T(160, 222, 'のどを さわって くらべる', 14.5)}`);
  }

  // ========== こえの ろくおんの れきし ==========
  const MU = (c, y = 17) => `<path d="M-15 ${y + 5}Q-10 ${y - 4} 0 ${y + 1}Q10 ${y - 4} 15 ${y + 5}Q7 ${y + 7} 0 ${y + 4}Q-7 ${y + 7} -15 ${y + 5}Z" fill="${c}"/>`;
  const MUS = c => `<path d="M46 16Q34 12 25 22Q34 25 46 20Z" fill="${c}"/>`;
  const SUIT = { top: '#5a6a78', topD: '#434f5a' };
  const collar = `<path d="M-14 58L0 74L16 58L20 66L4 84L-18 66Z" fill="${WHITE}"/><path d="M2 74l-11 -6v13zM2 74l11 -6v13z" fill="#a34a38"/>`;
  // えり つきの 横むきの 人
  const man = (x, y, s, o = {}) => `${side(x, y, s, { ...SUIT, ...o })}<g transform="translate(${x} ${y}) scale(${o.flip ? -s : s} ${s})">${collar}</g>`;
  const SOOT = '#3a3835';
  const trace = (x, y, w, n = 7, c = WHITE) => `<path d="M${x} ${y}${[...Array(n)].map((_, i) => { const d = f1(w / n / 2), a = [6, 12, 17, 9, 15, 19, 8, 13][i % 8]; return `q${f1(d / 2)} ${-a} ${d} 0t${d} 0`; }).join('')}" stroke="${c}" stroke-width="2.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const sheet = (x, y, w, h) => `<path d="M${x + 4} ${y + 5}h${w}v${h}h${-w}z" fill="#2a2924" opacity=".15"/><path d="M${x} ${y}h${w}v${h}h${-w}z" fill="#f0e2c4"/><path d="M${x + 4} ${y + 4}h${w - 8}v${h - 8}h${8 - w}z" fill="${SOOT}"/><path d="M${x + 4} ${y + 4}h${w - 8}v6Q${x + w / 2} ${y + 16} ${x + 4} ${y + 24}z" fill="#55524c"/>`;

  add('vrh-soot', '320 236', '1860ねんごろ、フランスの スコットさんは、すすを ぬった かみに、こえの ふるえを なみの せんで かいた', `${bg(236, '#e8dcc3')}<rect x="104" y="14" width="56" height="42" rx="3" fill="#cddfe2"/><path d="M132 14V56M104 35H160" stroke="#a98a63" stroke-width="3"/>
    ${man(46, 92, .72, { mouth: 'open', hair: 'k', extra: MUS('#3f3834') })}
    <path d="M0 166H320V236H0Z" fill="#a87f5e"/><path d="M0 166H320V174H0Z" fill="#c9a27c"/>
    <path d="M118 128L112 168M152 128L158 168" stroke="#6b4d38" stroke-width="6" stroke-linecap="round"/><path d="M92 86C116 74 148 78 170 94V126C148 142 116 146 92 134Z" fill="#d3a94c"/><path d="M92 118C120 126 146 122 170 110V126C148 142 116 146 92 134Z" fill="#a87f28"/><path d="M106 84Q120 80 134 82" stroke="#f1d58c" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="92" cy="110" rx="8" ry="24" fill="#7a5a28"/><path d="M168 92H174V128H168Z" fill="#cfd6da"/>
    ${shadow(246, 172, 50, 6)}<path d="M242 50H250V70H242Z" fill="#7f8c91"/><path d="M198 72V160C198 170 294 170 294 160V72Z" fill="${SOOT}"/><path d="M270 80V167C284 166 294 163 294 160V72Z" fill="#292724"/><path d="M204 78V163L214 165V82Z" fill="#5a5750"/><ellipse cx="246" cy="72" rx="48" ry="9" fill="#8a7a69"/><ellipse cx="246" cy="71" rx="42" ry="6.500" fill="#a89782"/>
    ${line('M174 110H198L207 113', '#dfe6e8', 3)}${trace(208, 113, 82, 6)}${trace(204, 140, 88, 7, '#cfc9bb')}
    ${line('M222 52C228 40 260 38 272 48', OR, 4)}<path d="M279 56L265 53L275 42Z" fill="${OR}"/>
    ${T(238, 28, '1860ねんごろ', 16, '', 'middle', 700)}${tag(160, 206, 'すすの かみに かいた こえの なみ', null, null, 13)}`);

  add('vrh-noplay', '320 224', 'スコットさんの きかいは、こえを めで みる ための もので、おとに もどして きく ことは できなかった', `${bg(224, '#dfe6da')}<path d="M0 60H320" stroke="#cbd5c5" stroke-width="3"/>
    ${man(44, 98, .7, { hair: 'k', extra: MUS('#3f3834') })}${head(281, 104, .58, { hair: 'c', mouth: oops, top: '#8a6449', topD: '#6b4d38' })}
    <path d="M0 162H320V224H0Z" fill="#a87f5e"/><path d="M0 162H320V170H0Z" fill="#c9a27c"/>
    <path d="M112 162L149 44L186 162" stroke="#8a6449" stroke-width="6" fill="none" stroke-linejoin="round"/>${sheet(104, 62, 90, 76)}${trace(113, 92, 72, 6)}${trace(113, 120, 72, 7)}<path d="M100 138H198V145H100Z" fill="#8a6449"/>
    ${line('M78 142L92 122', '#8a6449', 6)}<circle cx="98" cy="108" r="17" fill="#dcebee" opacity=".55"/><circle cx="98" cy="108" r="17" fill="none" stroke="#c99a35" stroke-width="4"/>${limb('M46 164C60 164 72 156 78 144', '#434f5a', 18)}<circle cx="79" cy="142" r="8" fill="#fbdcc0"/>
    ${line('M203 92q6 8 0 16M212 86q9 14 0 28', '#9aa5a9', 3.4)}${line('M225 93L237 107M237 93L225 107', '#a34a38', 4)}
    ${limb('M266 166C252 158 246 144 249 126', '#6b4d38', 16)}<path transform="translate(7 4)" d="M236 122C234 110 236 98 243 92C247 91 249 95 248 104C254 112 252 124 246 126Q238 128 236 122Z" fill="#fbdcc0"/>
    ${tag(60, 30, 'めで みる', null, null, 14)}${tag(262, 30, 'きこえない', null, null, 14)}${tag(160, 198, 'スコットさんの なみの せん', null, null, 13)}`);

  add('vrh-2008', '320 232', '2008ねん、いまの きかいで その なみを おとに もどすと、1860ねん 4がつ 9かに うたった フランスの うた「月の ひかりに」が きこえた', `${bg(232, '#d9e4ec')}<path d="M0 0H320V8H0Z" fill="#c3d2dd"/>
    ${head(290, 104, .46, { top: WHITE, topD: '#d5dadb', eye: 'shut' })}
    <path d="M0 146H320V232H0Z" fill="#8fa3ad"/><path d="M0 146H320V154H0Z" fill="#b7c6cd"/>
    ${sheet(12, 58, 104, 70)}${trace(21, 84, 86, 6)}${trace(21, 110, 86, 7)}<path d="M24 128L18 148M104 128L110 148" stroke="#5f7480" stroke-width="5" stroke-linecap="round"/>
    ${arrow(148, 94, 90, 22, OR, 9)}
    ${shadow(188, 149, 30, 3)}<path d="M180 116H196V140H206V147H170V140H180Z" fill="#5f7480"/><rect x="152" y="62" width="72" height="60" rx="5" fill="#3a4a54"/><rect x="156" y="66" width="64" height="50" rx="2" fill="#16394d"/>${trace(161, 92, 54, 6, '#7fd0c0')}
    <rect x="232" y="88" width="28" height="60" rx="4" fill="#3a4a54"/><circle cx="246" cy="102" r="6" fill="#7d929d"/><circle cx="246" cy="126" r="10" fill="#7d929d"/><circle cx="246" cy="126" r="4" fill="#3a4a54"/>
    ${bubble(232, 34, 146, 28, 246, 76)}${T(232, 39, '♪ つきの ひかりに', 13.5, '#a34a38', 'middle', 700)}
    ${tag(74, 34, '1860ねん 4がつ 9か', null, null, 11.5).replace(/x="-?[\d.]+"( y="24")/, 'x="4"$1').replace(/width="[\d.]+"/, 'width="140"')}${T(160, 180, '2008ねん', 17, '', 'middle', 700)}${tag(160, 206, 'はじめて きこえた', null, null, 14)}`);

  add('vrh-edison', '320 240', '1877ねん、エジソンさんは すずはくを まいた つつを てで まわし、はりで こえの ふるえを きざむ ちくおんきを つくった', `${bg(240, '#efe0c4')}<path d="M10 58H112V63H10Z" fill="#a98a63"/><path d="M20 58V40H32V58ZM38 58V46H48V58ZM56 58V36H66V58Z" fill="#8fb4a8"/><path d="M76 58V44H92V58Z" fill="#c9a27c"/>
    ${man(272, 92, .72, { flip: true, hair: 'c', eye: 'shut' })}
    <path d="M0 160H320V240H0Z" fill="#c9a27c"/><path d="M0 200H320V240H0Z" fill="#a87f5e"/>${phono(122, 150, 1.72)}
    <path d="M122 118L118 125H126Z" fill="#3a3833"/><path d="M122 122V130" stroke="#3a3833" stroke-width="2"/>${line('M96 131q3 -4 6 0t6 0t6 0', '#5f7480', 2)}
    ${limb('M270 162C250 164 230 152 220 132', '#434f5a', 21)}${limb('M270 162C250 164 230 152 220 132', '#5a6a78', 16)}<path d="M208 122Q216 114 225 121Q230 132 220 136Q208 136 208 122Z" fill="#fbdcc0"/>
    ${line('M182 116C182 100 196 94 206 101', OR, 4)}<path d="M214 112L200 107L210 96Z" fill="${OR}"/>
    ${T(180, 32, '1877ねん', 18, '', 'middle', 700)}${tag(34, 96, 'はり', 122, 124, 13)}${tag(38, 132, 'すずはく', 88, 146, 12)}${tag(160, 219, 'すずはくの つつを てで まわす', null, null, 13)}`);

  add('vrh-lamb', '320 232', 'エジソンさんは「メリーさんの ひつじ」を ふきこんだ。きかいが しゃべって、みた ひとは おどろいた', `${bg(232, '#efe0c4')}<path d="M160 0H320V232H160Z" fill="#dcebee"/>
    ${man(42, 104, .6, { hair: 'c', mouth: 'open' })}
    ${head(196, 116, .42, { hair: 'k', mouth: 'o', extra: MU('#3f3834', 10), top: '#8a6449', topD: '#6b4d38' })}${head(290, 116, .42, { hair: 'c', style: 'bun', mouth: 'o', top: '#c9634e', topD: '#a34a38' })}
    <path d="M0 166H160V232H0Z" fill="#a87f5e"/><path d="M160 166H320V232H160Z" fill="#8fa8b2"/><path d="M0 166H160V172H0Z" fill="#c9a27c"/><path d="M160 166H320V172H160Z" fill="#b9cdd4"/>
    ${phono(108, 160, .8)}${phono(242, 172, .95)}<path d="M157 0H163V232H157Z" fill="${WHITE}"/>
    ${line('M76 122h8M76 130l7 3', OR, 3)}
    <path d="M80 102L74 60H96Z" fill="${WHITE}"/><rect x="8" y="12" width="142" height="54" rx="20" fill="${WHITE}"/>${T(63, 36, 'メリーさんの', 13)}${T(63, 54, 'ひつじ', 13)}
    <g transform="translate(127 38)"><path d="M-6 9V17M3 9V17" stroke="#5a4a3e" stroke-width="2.600" stroke-linecap="round"/><path d="M-10 9C-17 7 -15 -2 -10 -3C-9 -10 0 -11 2 -7C8 -9 12 -3 9 1C12 6 7 11 2 9Q-4 12 -10 9Z" fill="#e3dccb"/><ellipse cx="9" cy="-4" rx="5" ry="6" fill="#5a4a3e"/><circle cx="10" cy="-5" r="1" fill="${WHITE}"/></g>
    ${line('M228 116q-6 -8 -2 -17M243 112V97M258 116q6 -8 2 -17', OR, 3.4)}
    ${T(196, 72, '！', 26, '#a34a38', 'middle', 700)}${T(290, 68, '！', 26, '#a34a38', 'middle', 700)}
    ${tag(78, 212, 'ふきこむ', null, null, 13.5)}${tag(240, 212, 'きかいが しゃべる', null, null, 13.5)}${tag(242, 26, 'びっくり', null, null, 13)}`);

  {
    const stu = (x, y, s, c, d, o) => `${head(x, y, s, { hair: 'k', top: c, topD: d, ...o })}<g transform="translate(${x} ${y}) scale(${s})"><path d="M-18 64L0 100L18 64L28 70L6 122H-6L-28 70Z" fill="${WHITE}"/><path d="M-28 68L10 122H-14L-40 74ZM28 68L-2 122H22L40 74Z" fill="${d}"/></g>`;
    const leaf = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 6L-7 7L-5 2L-9 -2L-4 -3L0 -10L4 -3L9 -2L5 2L7 7Z" fill="#d9714a"/>`;
    add('vrh-tokyo', '320 240', '1878ねん 11がつ、とうきょうだいがくで ユーイングさんが にほんで はじめて こえを ろくおんして ならした', `${bg(240, '#e9dfca')}<rect x="112" y="40" width="92" height="76" rx="3" fill="#cde2ea"/><path d="M204 52Q180 60 160 52M186 57Q182 70 170 74" stroke="#8a6449" stroke-width="4" fill="none" stroke-linecap="round"/>${leaf(160, 56)}${leaf(176, 48)}${leaf(168, 76)}${leaf(190, 66)}${leaf(136, 92, .8)}<path d="M112 40H204V116H112ZM158 40V116" stroke="#8a6449" stroke-width="5" fill="none"/>
      ${man(52, 100, .74, { hair: 'c', mouth: 'open', extra: MUS('#7c5238') })}${stu(236, 108, .5, '#6f7f9c', '#55647f', { mouth: 'open' })}${stu(289, 110, .5, '#7d8f78', '#61725d', { style: 'spike', eye: 'shut' })}
      <path d="M0 168H320V240H0Z" fill="#a87f5e"/><path d="M0 168H320V175H0Z" fill="#c9a27c"/>${phono(148, 158, 1.12)}
      ${line('M90 116h12M92 126l11 4', OR, 3.4)}${line('M172 100q8 6 7 16M182 92q12 9 10 24', OR, 3.4)}
      ${T(116, 24, '1878ねん 11がつ', 16, '', 'middle', 700)}${tag(60, 194, 'ユーイングさん', null, null, 12.5)}${tag(236, 194, 'とうきょうだいがく', null, null, 12.5)}${T(160, 227, 'にほんで はじめての ろくおん', 14, WHITE)}`);
  }
})();
