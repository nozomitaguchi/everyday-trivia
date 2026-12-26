// 説明図：からだ（はなの こうたい・はなを つまむと あじ・はなを かむ かみの れきし）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  // ---------- あたまの 部品（duet-body-all-07 と おなじ 絵） ----------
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
    const front = style === 'mage' ? 'M-52 4C-60 -26 -50 -50 -32 -58C-34 -36 -42 -14 -52 4ZM52 4C60 -26 50 -50 32 -58C34 -36 42 -14 52 4ZM-34 -53Q0 -66 34 -53Q0 -58 -34 -53ZM-8 -58L-11 -74Q0 -84 11 -74L8 -58Z' : style === 'short' ? 'M-52 0C-62 -44 -36 -70 2 -70S62 -44 52 0C50 -10 47 -18 41 -27C28 -22 8 -23 -6 -36C-12 -25 -32 -21 -42 -19C-47 -13 -50 -7 -52 0Z' : style === 'spike' ? 'M-52 0C-60 -22 -58 -42 -46 -52L-44 -66L-28 -62L-18 -76L-2 -66L14 -76L22 -63L40 -66L42 -52C58 -42 58 -20 52 0C50 -12 46 -20 40 -30L26 -24L14 -34L0 -24L-14 -34L-26 -24L-40 -30C-46 -20 -50 -12 -52 0Z' : style === 'curl' ? 'M-52 2C-66 -4 -66 -22 -56 -28C-62 -44 -48 -56 -38 -54C-34 -70 -14 -74 -4 -66C8 -78 28 -72 32 -60C48 -62 60 -46 55 -32C66 -24 64 -4 52 2C50 -10 48 -18 40 -26C30 -18 20 -32 8 -25C-4 -18 -14 -34 -26 -24C-36 -20 -48 -14 -52 2Z' : 'M-52 4C-60 -44 -36 -70 0 -70S60 -44 52 4C51 -8 50 -14 46 -20C16 -14 -16 -14 -46 -20C-50 -14 -51 -8 -52 4Z';
    return `<g transform="translate(${x} ${y}) scale(${s})">${body ? `<path d="M-66 122C-66 80 -40 66 0 66S66 80 66 122Z" fill="${top}"/><path d="M34 70C56 78 66 92 66 122H30C40 102 42 84 34 70Z" fill="${topD}"/><path d="M-15 40H15V66Q0 80 -15 66Z" fill="${skin[1]}"/>` : ''}<g transform="rotate(${rot} 0 40)">${back}<ellipse cx="-49" cy="6" rx="10" ry="13" fill="${skin[0]}"/><ellipse cx="49" cy="6" rx="10" ry="13" fill="${skin[1]}"/><path d="M-49 -8C-49 -40 -28 -56 0 -56S49 -40 49 -8C49 30 28 50 0 50S-49 30 -49 -8Z" fill="${skin[0]}"/><path d="M40 -36C46 -28 49 -20 49 -8C49 30 28 50 0 50C-10 50 -19 47 -27 42C14 44 46 12 40 -36Z" fill="${skin[1]}" opacity=".65"/><circle cx="-31" cy="18" r="8" fill="${blush}" opacity=".7"/><circle cx="31" cy="18" r="8" fill="${blush}" opacity=".7"/>${eyes(eye)}${brow}<path d="M-3 13Q0 16 3 13" stroke="${skin[1]}" stroke-width="3" fill="none" stroke-linecap="round"/>${MOUTH[mouth] ?? mouth}<path d="${front}" fill="${h}"/><path d="M-38 -44C-30 -55 -18 -61 -4 -62" stroke="${hl}" stroke-width="6" fill="none" stroke-linecap="round"/>${extra}</g></g>`;
  };
  const side = (x, y, s, o = {}) => {
    const { hair = 'b', style = 'short', eye = 'open', mouth = 'smile', top = '#6a98bd', topD = '#4f7b9e', rot = 0, body = true, flip = false, extra = '' } = o, [h, hl] = HAIR[hair];
    const m = { smile: `<path d="M24 24Q31 31 38 25" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`, open: `<path d="M41 18C30 16 21 20 20 28C20 38 30 43 35 40C40 35 42 26 41 18Z" fill="#8e3b30"/><path d="M23 35C26 30 33 30 37 35C33 42 27 42 23 35Z" fill="#e58f86"/>`, o: `<ellipse cx="37" cy="27" rx="4.500" ry="6" fill="#8e3b30"/>`, none: '' }[mouth] ?? mouth;
    const e = { open: `<ellipse cx="24" cy="2" rx="4.500" ry="6.200" fill="${INK}"/><circle cx="24.500" cy="-.8" r="1.800" fill="${WHITE}"/>`, shut: `<path d="M17 4Q24 -5 30 4" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>`, down: `<path d="M17 1Q24 8 30 1" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round"/>`, tight: `<path d="M18 -4L28 2L18 7" stroke="${INK}" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` }[eye];
    return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${body ? `<path d="M-52 112C-54 74 -30 58 -4 58S44 76 46 112Z" fill="${top}"/><path d="M-52 112C-54 86 -44 70 -28 63C-36 80 -36 96 -32 112Z" fill="${topD}"/><path d="M-20 36H16V58Q0 72 -20 60Z" fill="${SK[1]}"/>` : ''}<g transform="rotate(${rot} 0 40)">${style === 'long' ? `<path d="M-6 -62C-46 -62 -66 -34 -62 4C-62 30 -66 44 -72 58C-50 66 -28 58 -18 40L4 -20Z" fill="${h}"/>` : style === 'tail' ? `<path d="M-44 -30C-74 -48 -96 -22 -84 26C-80 38 -72 40 -68 30C-66 8 -56 -4 -40 -10Z" fill="${h}"/><circle cx="-48" cy="-22" r="7" fill="#c9634e"/>` : ''}<path d="M0 -52C30 -52 46 -34 46 -10C46 -4 48 0 52 6C56 12 53 17 47 17C45 18 45 20 45 24C44 40 28 51 4 51C-28 51 -50 30 -50 0C-50 -32 -28 -52 0 -52Z" fill="${SK[0]}"/><path d="M45 24C44 40 28 51 4 51C-16 51 -32 43 -41 30C0 44 30 38 45 24Z" fill="${SK[1]}" opacity=".65"/><circle cx="17" cy="19" r="8.500" fill="#eda9a0" opacity=".75"/>${e}${m}<path d="M46 -14C36 -20 28 -28 24 -36C16 -24 6 -18 -6 -17C-6 -6 -10 0 -12 6C-24 6 -22 26 -10 24C-12 36 -20 43 -30 42C-48 34 -56 16 -56 -4C-56 -40 -30 -60 4 -60C30 -60 48 -40 46 -14Z" fill="${h}"/><path d="M-40 -24C-34 -40 -20 -50 0 -51" stroke="${hl}" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="-12" cy="14" rx="9" ry="11.500" fill="${SK[0]}"/><path d="M-15 8Q-7 9 -11 19" stroke="${SK[1]}" stroke-width="3" fill="none" stroke-linecap="round"/>${extra}</g></g>`;
  };
  const limb = (d, c, w) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const CAV = 'M74 19C65 17 61 5 50 -3C34 -15 4 -15 -12 -1C-24 11 -29 28 -29 46V80H-13C-14 66 -15 58 -11 52C-16 44 -14 34 -4 27C2 23 10 21.500 20 21.500H60C66 22.500 71 22 74 19Z';
  const cut = (x, y, s, o = {}) => {
    const { hair = 'b', cav = '#f4cdc9', line = '#d98f8b', eye = `<ellipse cx="47" cy="-27" rx="4.500" ry="6" fill="${INK}"/><circle cx="48.500" cy="-29.500" r="1.700" fill="${WHITE}"/>`, mouth = '', jaw = '', tongue = 'M57 41C48 31 20 29 5 35C-5 41 -11 53 -11 66C0 75 30 73 48 64C57 58 61 49 57 41Z', tube = true, extra = '', under = '', rot = 0, skin = SK } = o, [h, hl] = HAIR[hair];
    return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot})"><path d="M-72 134C-66 100 -58 70 -66 40C-94 22 -102 -12 -92 -44C-82 -84 -44 -100 -4 -98C38 -96 62 -72 64 -40C64 -30 62 -23 66 -14L83 9C86 16 82 21 74 21L68 23C67 27 73 29 74 33C75 37 70 39 66 40C72 42 73 47 70 51C66 55 66 58 68 64C70 76 62 84 48 84C34 84 26 84 21 88C16 94 17 110 20 134Z" fill="${skin[0]}"/><path d="M-72 134C-66 100 -58 70 -66 40C-60 56 -40 60 -44 134ZM48 84C34 84 26 84 21 88C16 94 17 110 20 134H12C8 110 8 92 14 84C24 78 48 80 60 78Q56 84 48 84Z" fill="${skin[1]}" opacity=".7"/>${under}<path d="${CAV}" fill="${cav}" stroke="${line}" stroke-width="2.500" stroke-linejoin="round"/><path d="M52 6C40 -4 20 -4 6 2M56 13C42 5 20 6 4 12" stroke="${line}" stroke-width="3.500" fill="none" stroke-linecap="round"/>${tube ? `<path d="M-13 80C-10 84 -4 82 -2 86V134H-15V88Q-17 82 -13 80Z" fill="#cfe5ee" stroke="#8fb3c4" stroke-width="2"/><path d="M-29 78H-17V134H-29Z" fill="#e8b0a6" stroke="${line}" stroke-width="2"/><path d="M-28 76H-14V84H-28Z" fill="${cav}"/>` : ''}<path d="M62 30C50 25 20 26 4 30C-4 34 -10 42 -10 52C-6 60 40 62 60 48Z" fill="#a85f58"/><path d="${tongue}" fill="#dc857a"/><path d="M8 40C22 34 42 35 52 42" stroke="#eba99f" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M57 25h7l-1 8h-5zM57 49h7l-1 -7h-5z" fill="${WHITE}"/>${jaw}${mouth}${eye}<circle cx="34" cy="-20" r="0" fill="none"/><path d="M64 -40C62 -72 38 -96 -4 -98C-44 -100 -82 -84 -92 -44C-102 -12 -94 22 -66 40C-54 42 -46 34 -46 24C-46 6 -44 -10 -36 -18C-24 -22 -8 -30 0 -44C16 -52 46 -56 64 -40Z" fill="${h}"/><path d="M-72 -46C-64 -68 -42 -82 -14 -84" stroke="${hl}" stroke-width="8" fill="none" stroke-linecap="round"/>${extra}</g>`;
  };
  // はなを つまむ て（正面の かお用。head と おなじ x, y, s）
  const NOSE = `<path d="M-3 -4C-4 6 -10 10 -9 17Q0 23 9 17C10 10 4 6 3 -4Z" fill="#eebd96"/>`;
  const pinch = (x, y, s, c, d) => `<g transform="translate(${x} ${y}) scale(${+(s / 1.16).toFixed(3)}) translate(-132 -98)">${limb('M52 246C40 214 66 172 92 146', d, 32)}${limb('M52 246C40 214 66 172 92 146', c, 25)}${limb('M94 136C104 104 138 92 146 112', '#dca07c', 14)}${limb('M93 135C103 102 137 90 145.5 110', '#fbdcc0', 11.5)}<path d="M74 146C72 130 86 122 100 126C112 130 112 148 104 156C94 164 80 160 74 146Z" fill="#fbdcc0"/>${limb('M98 150L123 124', '#dca07c', 14.5)}${limb('M96 148L121.5 122', '#fbdcc0', 12)}</g>`;
  // 正面の はな。a は みている ひとの 左の あな、b は 右の あな（0〜1 の ひらき）
  const nose = (x, y, s, a, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-7 -16C-7 -4 -17 0 -17 8C-17 15 -8 14 0 16S17 15 17 8C17 0 7 -4 7 -16Z" fill="#eebd96"/><path d="M7 -16C7 -4 17 0 17 8C17 15 8 14 0 16C10 10 8 0 3 -16Z" fill="#dfa67f"/>${[[-7.5, a], [7.5, b]].map(([cx, k]) => `<ellipse cx="${cx}" cy="9" rx="${(2 + 3.4 * k).toFixed(1)}" ry="${(1 + 3 * k).toFixed(1)}" fill="#8e4b3e"/>`).join('')}</g>`;
  const cap = (y, s, size = 13) => tag(160, y, s, null, null, size);
  const line = (d, c, w, more = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
  const BLUE = '#5a92bd', ORG = '#e09d62', GR = '#8f83bf';
  const grains = (a, r = 3.4) => a.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${GR}"/><circle cx="${x - 1}" cy="${y - 1}" r="${r * 0.35}" fill="#d9d2ee"/>`).join('');
  const berry = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 14C-9 9 -13 0 -11 -6C-9 -12 9 -12 11 -6C13 0 9 9 0 14Z" fill="#c9634e"/><path d="M5 -10C10 -9 12 -6 11 -3C11 3 7 10 0 14C6 5 8 -2 5 -10Z" fill="#a84c39"/><path d="M-6 -3v2M0 -4v2M-3 3v2M3 4v2M6 -2v2" stroke="#f2cf6b" stroke-width="1.600" stroke-linecap="round"/><path d="M0 -9L-10 -11L-4 -14L0 -19L4 -14L10 -11Z" fill="#5f9f7f"/></g>`;
  const glass = (x, y, c, d, l, straw = '') => `<g transform="translate(${x} ${y})">${straw}<path d="M-15 -40H15L11 0H-11Z" fill="#eef5f4" opacity=".9"/><path d="M-14 -29H14L11 0H-11Z" fill="${c}"/><path d="M6 -29H14L11 0H4Z" fill="${d}"/><ellipse cy="-29" rx="14" ry="3.500" fill="${l}"/></g>`;
  // ---------- はなの こうたい ----------
  const cavity = `<path d="M210 34C196 36 192 60 178 88C160 118 146 146 150 180H210Z" fill="#eaf5f8"/>`;
  add('nc-swell', '320 240', 'はなの おくの ひだに ちが たまって ふくらむと、くうきの とおりみちが せまく なる', `
    ${bg(240, '#dcebee')}${head(58, 98, 0.66, {})}<rect y="198" width="320" height="42" fill="#c9dfe4"/>
    <path d="M66 102L124 28V188Z" fill="${WHITE}" opacity=".55"/><circle cx="58" cy="106" r="13" fill="none" stroke="${WHITE}" stroke-width="3"/>
    <rect x="118" y="12" width="196" height="184" rx="16" fill="${WHITE}"/><rect x="122" y="16" width="188" height="176" rx="13" fill="#efb8ac"/><path d="M122 130V179Q122 192 135 192H297Q310 192 310 179V130Q216 210 122 130Z" fill="#e5a397"/>
    ${cavity}<g transform="translate(432 0) scale(-1 1)">${cavity}</g><rect x="210" y="26" width="12" height="156" rx="5" fill="#f9dcd2"/>
    <path d="M157 124C164 114 176 116 180 126C183 136 176 143 171 138C167 134 160 138 152 146Z" fill="#d9776d"/><path d="M160 127C165 120 173 121 176 128" stroke="#eda9a0" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    <path d="M254 88C236 82 228 104 228 130C228 158 238 170 254 168C268 166 276 164 282 156C284 132 268 108 254 88Z" fill="#c9574f"/><path d="M252 95C240 92 234 108 234 128" stroke="#eda9a0" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${[[250, 112], [262, 122], [246, 130], [260, 140], [274, 142], [248, 152], [264, 156]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#a53a36"/>`).join('')}
    ${line('M194 174V80', BLUE, 10)}<path d="M194 52L181 78H207Z" fill="${BLUE}"/>${line('M225 176V92', BLUE, 2.6)}<path d="M225 80L221 92H229Z" fill="${BLUE}"/>
    ${tag(152, 78, 'しぼむ', 168, 122)}${tag(276, 72, 'ふくらむ', 256, 98)}${tag(162, 34, 'とおりみち', 200, 66)}
    ${cap(218, 'ひだが ふくらむと つまる', 13.5)}`);

  const lens = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r + 4}" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="${r}" fill="#f4c9be"/>`;
  const cells = a => a.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="4" fill="#a53a36"/><ellipse cx="${x}" cy="${y}" rx="2" ry="1.500" fill="#c9634e"/>`).join('');
  add('nc-nerve', '320 250', 'かたがわで けっかんが ちぢみ、はんたいがわで ひろがる。からだを じどうで ととのえる しんけいが かかわる', `
    ${bg(250, '#dfe9dc')}<rect y="212" width="320" height="38" fill="#c3d5bf"/>${head(160, 84, 1.05, { mouth: 'none' })}${nose(160, 98, 1.15, 1, 0.15)}
    ${line('M160 20V52M160 52C151 62 151 84 145 102M160 52C169 62 169 84 175 102', '#b98a1f', 6)}${line('M160 20V52M160 52C151 62 151 84 145 102M160 52C169 62 169 84 175 102', '#f2cf6b', 3.4)}
    <path d="M142 104L100 120V186ZM178 104L220 120V186Z" fill="${WHITE}" opacity=".6"/>
    ${lens(66, 150, 48)}${lens(254, 150, 48)}
    <path d="M20 145Q66 137 112 145V155Q66 163 20 155Z" fill="#a84c39"/><path d="M19 147.500Q66 140 113 147.500V152.500Q66 160 19 152.500Z" fill="#e58f86"/>${cells([[38, 150], [94, 150]])}
    <path d="M212 126Q254 116 296 126V174Q254 184 212 174Z" fill="#a84c39"/><path d="M210 131Q254 121 298 131V169Q254 179 210 169Z" fill="#e58f86"/>${cells([[222, 142], [240, 156], [246, 136], [262, 148], [270, 164], [284, 142], [226, 162], [288, 160]])}
    ${arrow(66, 137, 180, 14, '#4f7fa8', 6)}${arrow(66, 163, 0, 14, '#4f7fa8', 6)}${arrow(254, 104, 0, 12, '#c97f3e', 6)}${arrow(254, 196, 180, 12, '#c97f3e', 6)}
    ${tag(48, 44, 'けっかん', 40, 146)}${tag(270, 36, 'しんけい', 160, 34)}${tag(66, 214, 'ちぢむ', null, null, 13)}${tag(254, 214, 'ひろがる', null, null, 13)}${T(160, 242, 'みぎと ひだりで はんたいに', 13)}`);

  // ちいさな 人の むね像を 1まいの path に まとめる
  const crowd = (a, s, top, skin, hair) => { const P = (f) => a.map(([x, y]) => f(x, y)).join(''), n = v => +(v * s).toFixed(1); return `<path d="${P((x, y) => `M${x - n(9)} ${y}q0 ${-n(11)} ${n(9)} ${-n(11)}t${n(9)} ${n(11)}z`)}" fill="${top}"/><path d="${P((x, y) => `M${x - n(6)} ${y - n(16)}a${n(6)} ${n(6)} 0 1 0 ${n(12)} 0a${n(6)} ${n(6)} 0 1 0 ${-n(12)} 0z`)}" fill="${skin}"/><path d="${P((x, y) => `M${x - n(6.5)} ${y - n(15.5)}q${n(-0.5)} ${-n(8)} ${n(6.5)} ${-n(8)}t${n(6.5)} ${n(8)}q${-n(4)} ${-n(4)} ${-n(13)} 0z`)}" fill="${hair}"/>`; };
  add('nc-1895', '320 256', 'はなの サイクルは 1895ねんに はじめて かきのこされた。げんきな おとなの 70〜80パーセントに ある', `
    ${room(256, 142, '#d9c7a8', '#a47a55')}
    <rect x="18" y="16" width="86" height="108" rx="3" fill="#8a6449"/><rect x="24" y="22" width="74" height="96" fill="#f3e6c8"/>${nose(61, 58, 1.7, 1, 0.1)}${T(61, 108, 'かたほうずつ', 11.5)}
    ${head(168, 82, 0.6, { hair: 'k', eye: 'down', mouth: `<path d="M-20 25Q-10 17 0 22Q10 17 20 25Q10 29 0 26Q-10 29 -20 25Z" fill="#3f3834"/>`, top: '#5d6c75', topD: '#46535b', extra: `<circle cx="-19" cy="2" r="12" fill="none" stroke="#c99a35" stroke-width="2.500"/><circle cx="19" cy="2" r="12" fill="none" stroke="#c99a35" stroke-width="2.500"/><path d="M-7 1Q0 -3 7 1" stroke="#c99a35" stroke-width="2.500" fill="none"/>` })}
    <path d="M160 118L168 125L176 118L168 146Z" fill="${WHITE}"/><path d="M168 125L163 129L168 146L173 129Z" fill="#8a2f2a"/>
    <path d="M274 142V100" stroke="#b08a3c" stroke-width="5"/><path d="M256 102L262 78H286L292 102Z" fill="#5f9f7f"/><path d="M278 78H286L292 102H282Z" fill="#477d63"/><path d="M256 102H292L300 142H248Z" fill="#f6e3a0" opacity=".45"/><ellipse cx="274" cy="143" rx="14" ry="4" fill="#b08a3c"/>
    <path d="M0 142H320V190H0Z" fill="#8a5f3f"/><path d="M0 142H320V150H0Z" fill="#b0835a"/>
    <path d="M118 150Q144 142 168 150Q192 142 218 150L224 172Q194 164 168 172Q142 164 112 172Z" fill="${WHITE}"/><path d="M168 150Q192 142 218 150L224 172Q194 164 168 172Z" fill="#efe6d2"/><path d="M124 156q20 -5 38 0M122 162q20 -5 38 0M176 156q10 -3 18 -2" stroke="#8a7a62" stroke-width="1.600" fill="none"/>
    ${limb('M206 126Q226 136 208 148', '#46535b', 13)}<circle cx="203" cy="149" r="6" fill="#f3cfae"/><path d="M196 156L214 130" stroke="${WHITE}" stroke-width="3.500" stroke-linecap="round"/><path d="M196 156L200 150" stroke="${INK}" stroke-width="2"/>
    ${tag(262, 48, '1895ねん', 211, 161, 13)}${T(244, 24, '100ねんいじょう まえから', 11.5)}
    <rect y="184" width="320" height="72" fill="#cfdde3"/>
    ${crowd([0, 1, 2, 3, 4, 5, 6].map(i => [34 + i * 28, 224]), 1.3, '#4f7fa8', '#f3cfae', '#5a4334')}${crowd([[230, 224]], 1.3, '#8fb6d3', '#f3cfae', '#7d604c')}${crowd([[258, 224], [286, 224]], 1.3, '#aab4b8', '#d6d3cb', '#8f9699')}
    ${T(160, 245, 'げんきな おとなの 70〜80パーセントに ある', 12.5)}`);

  const wave = k => [0, 1, 2, 3].map(i => `Q${84 + i * 64} ${116 - 80 * k * (i % 2 ? -1 : 1)} ${116 + i * 64} 116`).join('');
  add('nc-graph', '320 252', 'いちにちの グラフ。みぎと ひだりの はなの とおりやすさが、やく 2じかんごとに いれかわる', `
    ${room(252, 216, '#e6dcc6', '#c9a27c')}<rect x="6" y="6" width="310" height="202" rx="9" fill="#b0835a"/><rect x="11" y="11" width="300" height="192" rx="5" fill="${WHITE}"/>
    ${[0, 1, 2, 3].map(i => `<rect x="${52 + i * 64}" y="14" width="64" height="160" fill="${i % 2 ? '#f8e2cb' : '#d9e8f1'}"/>${nose(84 + i * 64, 38, 1.15, i % 2 ? 0.1 : 1, i % 2 ? 1 : 0.1)}`).join('')}
    <path d="M52 116H308" stroke="#b9b3a4" stroke-width="1.200" stroke-dasharray="3 4"/><path d="M52 64V174H308" stroke="#7d7a70" stroke-width="2" fill="none"/>
    ${line('M52 116' + wave(1), BLUE, 5)}${line('M52 116' + wave(-1), ORG, 5)}
    ${T(31, 74, 'とおり', 11.5)}${T(31, 88, 'やすい', 11.5)}${T(31, 150, 'つまり', 11.5)}${T(31, 164, 'やすい', 11.5)}
    ${[0, 1, 2, 3].map(i => `<path d="M${57 + i * 64} 182H${111 + i * 64}M${61 + i * 64} 179l-4 3l4 3M${107 + i * 64} 179l4 3l-4 3" stroke="#7d7a70" stroke-width="1.400" fill="none"/>${T(84 + i * 64, 198, '2じかん', 11.5)}`).join('')}
    ${tag(84, 99, 'みぎ', 84, 76)}${tag(84, 133, 'ひだり', 84, 156)}
    ${T(160, 239, 'こうたいは やく 2じかんごと', 13.5)}`);

  const seat = i => [30 + (i % 10) * 29, 74 + Math.floor(i / 10) * 32];
  add('nc-72', '320 256', '50にんを しらべたら 72パーセントの ひとに はっきりした はなの サイクルが あった', `
    ${room(256, 60, '#dfe9dc', '#cfae83')}<rect x="14" y="10" width="38" height="34" rx="3" fill="${WHITE}"/><rect x="17" y="13" width="32" height="28" fill="#cde2e8"/><path d="M33 13V41M17 27H49" stroke="${WHITE}" stroke-width="2"/>
    <rect x="66" y="8" width="188" height="40" rx="4" fill="#4f7a66"/><path d="M66 46H254V50H66Z" fill="#b0835a"/>${T(160, 34, '50にんを しらべた', 15, '#fffdf8')}
    ${[0, 1, 2, 3, 4].map(r => `<path d="M14 ${74 + r * 32}H306V${80 + r * 32}H14Z" fill="#b08a5e"/>`).join('')}
    ${crowd([...Array(36)].map((_, i) => seat(i)), 1.05, '#4f7fa8', '#f3cfae', '#5a4334')}${crowd([...Array(14)].map((_, i) => seat(i + 36)), 1.05, '#aeb6b8', '#dbd6cb', '#959b9c')}
    <rect y="214" width="320" height="42" fill="#b9d0dd"/>${crowd([[24, 246]], 1.05, '#4f7fa8', '#f3cfae', '#5a4334')}${T(110, 241, '50にんの うち 36にん', 13)}${T(252, 242, '72パーセント', 15.5, '#2f5f88', 'middle', 700)}`);

  add('nc-lying', '320 236', 'よこむきに ねると、うえに なった がわの はなが よく とおり、したに なった がわが つまりやすい', `
    ${bg(236, '#5b6d8c')}<rect x="226" y="14" width="74" height="60" rx="4" fill="${WHITE}"/><rect x="231" y="19" width="64" height="50" fill="#2f4163"/><path d="M272 28A13 13 0 1 0 282 50A15 15 0 0 1 272 28Z" fill="#f2cf6b"/><circle cx="244" cy="32" r="1.500" fill="${WHITE}"/><circle cx="288" cy="28" r="1.500" fill="${WHITE}"/>
    <rect y="196" width="320" height="40" fill="#3f4f6d"/><rect x="0" y="60" width="16" height="146" rx="5" fill="#8a6449"/><rect x="10" y="168" width="310" height="36" fill="#efe6d2"/><rect x="10" y="192" width="310" height="12" fill="#a47a55"/>
    <path d="M22 150C20 134 44 134 80 138C112 134 138 138 136 154C138 172 118 174 80 172C44 174 20 172 22 150Z" fill="${WHITE}"/><path d="M24 160C50 170 110 170 136 158C136 172 118 174 80 172C44 174 24 172 24 160Z" fill="#d8dde2"/>
    <g transform="translate(86 104) rotate(-90)">${head(0, 0, 0.84, { eye: 'down', body: false, mouth: `<path d="M-6 32Q0 36 6 32" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>` })}${nose(0, 11, 1.05, 0.05, 1)}</g>
    <path d="M128 170C124 122 142 84 184 82C236 80 262 104 320 106V176H128Z" fill="#6a98bd"/><path d="M128 170C127 150 130 132 138 116C144 140 220 160 320 150V176H128Z" fill="#4f7fa8"/><path d="M130 142C130 110 146 86 172 82C150 100 142 130 144 172H129Z" fill="#cfe0ea"/>
    ${line('M112 90C124 74 126 60 124 48', '#a8d2ea', 7)}<path d="M122 30L113 50H134Z" fill="#a8d2ea"/>${line('M112 118C118 124 120 128 120 134', '#a8d2ea', 2.4, 'stroke-dasharray="3 5"')}
    ${tag(174, 40, 'うえ：とおる', 109, 97)}${tag(202, 156, 'した：つまりやすい', 109, 112)}${cap(218, 'したの ほうが つまりやすい', 13.5)}`);

  const bub = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/>`;
  add('nc-why', '320 250', 'なんの ための こうたいかは、くうきを しめらせる、よごれを とる、などの せつが あるが まだ きまって いない', `
    ${bg(250, '#cfe3ea')}<path d="M0 176Q80 156 160 170T320 164V250H0Z" fill="#8fb583"/><path d="M0 206Q160 190 320 206V250H0Z" fill="#7aa56f"/>${tree(24, 186, 1.2)}${tree(298, 184, 1.3)}
    ${head(160, 160, 0.66, { eye: 'open', mouth: 'wave', brow: `<path d="M-27 -13Q-19 -20 -12 -15M12 -17Q19 -22 26 -15" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>` })}${nose(160, 166, 0.62, 1, 0.1)}
    ${bub(56, 60, 50)}${bub(160, 52, 47)}${bub(264, 60, 50)}${bub(100, 112, 6)}${bub(112, 124, 4)}${bub(160, 103, 4.5)}${bub(220, 112, 6)}${bub(208, 124, 4)}
    ${line('M30 40q8 -7 16 0t16 0', '#a8cbe0', 4)}${drop(46, 58, 6)}${drop(62, 50, 5)}${drop(66, 64, 4)}
    <g transform="translate(0 -5)"><path d="M176 14L160 38" stroke="#b0835a" stroke-width="5" stroke-linecap="round"/><path d="M152 33L168 42L158 58L138 48Z" fill="#e5b844"/><path d="M158 37L168 42L158 58L150 54Z" fill="#c99a35"/>${[[134, 56], [142, 60], [128, 50], [150, 62]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.500" fill="#8a7a62"/>`).join('')}</g>
    ${[0, 72, 144, 216, 288].map(r => `<ellipse cx="264" cy="36" rx="6.500" ry="9" transform="rotate(${r} 264 46)" fill="#d98a92"/>`).join('')}<circle cx="264" cy="46" r="6" fill="#e5b844"/><path d="M264 62V72" stroke="#5f9f7f" stroke-width="4"/>
    ${T(56, 85, 'しめらせる？', 12)}${T(160, 74, 'よごれを とる？', 11.5)}${T(264, 85, 'においを かぐ？', 11.5)}
    ${cap(230, 'まだ わかって いない', 14)}`);

  const fogMirror = (x, y, r, w) => `<circle cx="${x}" cy="${y}" r="${r + 4}" fill="#b0835a"/><circle cx="${x}" cy="${y}" r="${r}" fill="#bcd6e0"/><path d="M${x - r * 0.7} ${y - r * 0.1}L${x - r * 0.1} ${y - r * 0.75}M${x - r * 0.4} ${y + r * 0.1}L${x + r * 0.25} ${y - r * 0.65}" stroke="#e4f0f4" stroke-width="3" stroke-linecap="round"/><ellipse cx="${x}" cy="${y + 6}" rx="${w}" ry="${w * 0.72}" fill="${WHITE}" opacity=".9"/>`;
  add('nc-look', '320 250', 'かたほうの はなの あなを そっと おさえて、つめたい かがみに いきを かけ、くもりの おおきさを みぎと ひだりで くらべる', `
    ${room(250, 212, '#dcebe6', '#c9a27c')}${[0, 1, 2, 3].map(i => `<path d="M0 ${40 + i * 44}H320" stroke="#c9ddd6" stroke-width="2"/>`).join('')}
    ${side(74, 108, 1.02, { eye: 'open', mouth: `<path d="M31 29Q36 31 40 28" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>` })}
    ${limb('M60 222C92 226 112 190 120 160', '#4f7b9e', 24)}${limb('M58 222C90 224 110 190 118 160', '#6a98bd', 19)}<path d="M108 158C106 144 116 134 128 138C138 142 136 158 128 164C120 168 110 166 108 158Z" fill="#fbdcc0"/>${limb('M122 144L121 120', '#dca07c', 11)}${limb('M121 143L120 120', '#fbdcc0', 8.500)}
    ${line('M136 128C146 134 152 134 160 130', '#8fc0dc', 6)}<path d="M174 124L156 121L162 138Z" fill="#8fc0dc"/>
    <path d="M178 88Q190 84 190 122T178 160Z" fill="#b0835a"/><path d="M177 92Q183 122 177 156Z" fill="#bcd6e0"/><ellipse cx="177" cy="126" rx="4" ry="17" fill="${WHITE}"/><path d="M184 160L186 206" stroke="#8a6449" stroke-width="6" stroke-linecap="round"/><rect x="172" y="204" width="28" height="8" rx="3" fill="#8a6449"/>
    ${fogMirror(272, 46, 30, 23)}${fogMirror(272, 142, 30, 10)}
    ${tag(180, 186, 'つめたい かがみ', 183, 146, 11.5)}${T(272, 98, 'みぎ', 13)}${T(272, 194, 'ひだり', 13)}${tag(166, 34, 'そっと おさえる', 121, 122, 11.5)}
    ${T(196, 237, 'くもりを くらべる', 14)}`);

  // ---------- はなを つまむと あじが わからない ----------
  const GREEN = { hair: 'c', top: '#5f9f7f', topD: '#477d63' };
  const plate = (x, y) => `<ellipse cx="${x}" cy="${y + 3}" rx="27" ry="7" fill="#2a2924" opacity=".14"/><ellipse cx="${x}" cy="${y}" rx="27" ry="7.500" fill="${WHITE}"/><ellipse cx="${x}" cy="${y}" rx="19" ry="4.500" fill="#e6e3d8"/>`;
  add('npt-five', '320 256', 'したが わかるのは、あまい・しょっぱい・すっぱい・にがい・うまみの 5つだけ', `
    ${bg(256, '#f7eed8')}<circle cx="160" cy="78" r="92" fill="#f0e2c4"/>
    ${head(160, 82, 0.98, { ...GREEN, mouth: `<path d="M-17 20H17C17 32 10 38 0 38S-17 32 -17 20Z" fill="#8e3b30"/><path d="M-11 28H11V44C11 58 -11 58 -11 44Z" fill="#e58f86"/><path d="M3 28H11V44C11 52 5 55 0 54C6 48 5 36 3 28Z" fill="#d6776e"/><path d="M0 31V46" stroke="#c9635b" stroke-width="2" stroke-linecap="round"/><path d="M-13 20H13V24H-13Z" fill="${WHITE}"/>` })}
    <path d="M0 160H320V256H0Z" fill="#cda97c"/><path d="M0 160H320V166H0Z" fill="#e2c69c"/>
    ${[34, 97, 160, 223, 286].map(x => plate(x, 192)).join('')}
    <path d="M22 178h12v11h-12zM34 180h11v10h-11zM28 168h12v11h-12z" fill="${WHITE}"/><path d="M34 168h6v11h-6zM29 178h5v11h-5zM40 180h5v10h-5z" fill="#d9dde0"/>
    <path d="M78 191Q88 174 97 172Q106 174 116 191Q97 197 78 191Z" fill="#f4f6f6"/><path d="M97 172Q106 174 116 191Q106 194 100 194Q106 184 97 172Z" fill="#cfd8dc"/>
    <circle cx="160" cy="178" r="15" fill="#e5b844"/><circle cx="160" cy="178" r="12" fill="#fbf0c0"/><path d="M160 168V188M150 178H170M153 171L167 185M167 171L153 185" stroke="#e5c65c" stroke-width="2"/>
    <path d="M205 172H237Q237 192 221 192T205 172Z" fill="${WHITE}"/><path d="M228 172H237Q237 192 221 192Q230 186 228 172Z" fill="#dfe0da"/><path d="M237 175q8 0 6 7t-9 5" stroke="${WHITE}" stroke-width="3" fill="none"/><ellipse cx="221" cy="172" rx="16" ry="4" fill="#5a3a28"/>
    <path d="M266 188L270 170L304 166L308 184Z" fill="#4c5f4a"/><path d="M270 170L304 166L305 171L269 175Z" fill="#6f8668"/><path d="M274 181L302 177" stroke="#6f8668" stroke-width="2"/>
    ${[['あまい', 34], ['しょっぱい', 97], ['すっぱい', 160], ['にがい', 223], ['うまみ', 286]].map(([s, x]) => T(x, 217, s, 11.8, '', 'middle', 700)).join('')}
    ${cap(240, 'したが わかるのは 5つの あじ', 13)}`);

  const SENS = `${line('M6 -5Q28 -17 48 -4', '#e5b844', 8)}<path d="M12 -5v5M20 -8v5M29 -9v5M38 -7v5" stroke="#e5b844" stroke-width="2.500" stroke-linecap="round"/>`;
  const GATE = `<circle cx="-12" cy="61" r="6" fill="#f4cdc9"/>`;
  const RISE = 'M22 37C4 37 -4 46 -9 56C-18 66 -23 52 -21 34C-20 16 -14 4 2 1';
  const CLOSED = `<path d="M57 25h7l-1 8h-5zM57 49h7l-1 -7h-5z" fill="${WHITE}"/>`;
  const at = (x, y, s, g) => `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
  add('npt-brain', '320 250', 'したからの しらせと はなからの しらせを、のうが あわせて ひとつの あじに する', `
    ${bg(250, '#e4def0')}<rect y="214" width="320" height="36" fill="#cdc4e2"/>${cut(100, 106, 1, { hair: 'c' })}
    ${at(100, 106, 1, `<path d="M-84 -32C-88 -62 -58 -86 -24 -84C14 -88 44 -68 44 -48C42 -36 24 -40 8 -34C-6 -26 -26 -20 -40 -18C-60 -10 -82 -14 -84 -32Z" fill="#eda9a0"/><path d="M-84 -32C-82 -14 -60 -10 -40 -18C-26 -20 -6 -26 8 -34C24 -40 42 -36 44 -48C20 -46 -4 -48 -24 -36C-44 -26 -66 -24 -84 -32Z" fill="#d98a82"/><path d="M-66 -40q8 -12 18 -4t16 -8M-54 -64q10 -8 16 2t18 -2M-6 -74q0 12 12 10M-8 -46q10 -2 14 -10t14 0" stroke="#c9726a" stroke-width="3" fill="none" stroke-linecap="round"/>${SENS}${berry(36, 36, 0.62, 80)}${grains([[16, 34], [-4, 44], [-20, 40], [-19, 18], [-4, 4]], 3)}`)}
    ${line('M104 150C80 164 52 152 54 112C54 98 58 88 62 80', '#c9634e', 4, 'stroke-dasharray="1 8"')}<path d="M65 66L54 82L70 84Z" fill="#c9634e"/>${line('M126 92C124 84 118 78 114 74', '#c99a35', 4, 'stroke-dasharray="1 7"')}<path d="M106 62L107 79L121 71Z" fill="#c99a35"/>
    <path d="M194 48C194 26 218 16 250 16S310 28 310 50S286 82 250 82C240 82 230 81 222 78L198 84L204 68Q194 60 194 48Z" fill="${WHITE}"/>${berry(218, 48, 1, 8)}${T(268, 54, 'いちごあじ！', 12, '', 'middle', 700)}
    ${tag(236, 118, 'はなから', 146, 98, 13)}${tag(236, 170, 'したから', 126, 158, 13)}${tag(34, 24, 'のう', 62, 42, 13)}
    ${cap(233, 'のうが ふたつを あわせる', 13.5)}`);

  const flower = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0Q4 30 0 90" stroke="#5f9f7f" stroke-width="5" fill="none"/><path d="M1 50C14 34 28 36 32 40C26 54 12 58 1 54Z" fill="#7fb58f"/>${[0, 60, 120, 180, 240, 300].map(r => `<ellipse cy="-15" rx="9.500" ry="13" transform="rotate(${r})" fill="${c}"/>`).join('')}<circle r="9" fill="#e5b844"/></g>`;
  add('npt-sensor', '320 240', 'においの センサーは、はなの いちばん うえの てんじょうに ある', `
    ${bg(240, '#cfe3ea')}<path d="M190 176Q250 160 320 172V240H150Z" fill="#8fb583"/>${flower(284, 152, 1, '#d98a92')}
    ${cut(100, 126, 1.72, { hair: 'c' })}${at(100, 126, 1.72, `<path d="M6 -7Q28 -21 49 -6L46 2Q28 -9 9 0Z" fill="#f2cf6b"/>${SENS}${grains([[16, 5], [27, 1], [38, 3], [54, 10], [66, 16], [88, 14]], 2.4)}`)}
    ${grains([[262, 142], [248, 136], [240, 150]], 4)}${tag(232, 46, 'においの センサー', 160, 109, 12.5)}
    ${cap(222, 'センサーは はなの てんじょう', 13.5)}`);

  add('npt-path', '320 250', 'かむと、くちの なかの においが のどの おくを とおって、はなの おくへ のぼる', `
    ${bg(250, '#f3e6d6')}<path d="M0 206H320V250H0Z" fill="#cda97c"/><path d="M0 204H320V210H0Z" fill="#e2c69c"/>${cut(100, 106, 1, { hair: 'c' })}
    ${at(100, 106, 1, `${SENS}${GATE}${line(RISE, '#6aa6cc', 4)}<path d="M14 0L0 -5L2 8Z" fill="#6aa6cc"/>${berry(38, 36, 0.66, 80)}${grains([[24, 33], [12, 40], [0, 39], [-7, 53], [-21, 56], [-24, 38], [-18, 22], [-12, 8], [18, 3], [28, 0], [38, 2]], 3)}`)}
    ${shadow(256, 210, 46, 5)}<path d="M212 194H300Q296 210 256 210T212 194Z" fill="#6a98bd"/><path d="M280 194H300Q296 210 256 210Q276 206 280 194Z" fill="#4f7fa8"/>${berry(236, 184, 1)}${berry(276, 184, 1)}${berry(256, 178, 1.1)}<ellipse cx="256" cy="195" rx="44" ry="4" fill="#8fb6d3"/>
    ${tag(232, 146, 'くち', 146, 146, 13)}${tag(238, 74, 'はなの おく', 130, 104, 13)}${tag(48, 192, 'のどの おく', 79, 150, 12)}
    ${cap(232, 'においは のどから はなへ のぼる', 13.5)}`);

  // よこがおの はなを つまむ て。原点は cut と おなじ
  const HANDF = `${limb('M98 42C100 20 90 7 71 6', '#dca07c', 15)}${limb('M99 41C101 21 90 8 72 7', '#fbdcc0', 12)}<path d="M88 40C88 24 104 18 114 28C124 40 118 58 106 60C94 60 88 52 88 40Z" fill="#fbdcc0"/>${limb('M100 50L79 25', '#dca07c', 15)}${limb('M101 50L80 25', '#fbdcc0', 12)}${limb('M96 54Q104 60 112 54', '#dca07c', 2.2)}`;
  add('npt-pinch', '320 250', 'はなを つまむと くうきが ながれないので、においが センサーまで とどかない', `
    ${bg(250, '#cfdde3')}<path d="M0 206H320V250H0Z" fill="#a9bfc8"/>${cut(100, 106, 1, { hair: 'c' })}
    ${at(100, 106, 1, `${SENS}${GATE}${line('M22 37C4 37 -4 46 -9 56', '#6aa6cc', 4)}${berry(38, 36, 0.66, 80)}${grains([[24, 33], [14, 40], [6, 35], [1, 45], [-6, 40], [-6, 52], [-14, 60], [-22, 64]], 3)}${line('M-30 16L-12 34M-12 16L-30 34', '#fffdf8', 9)}${line('M-30 16L-12 34M-12 16L-30 34', '#c9634e', 5)}${limb('M150 150C148 112 130 80 110 52', '#477d63', 32)}${limb('M147 150C145 114 128 82 108 53', '#5f9f7f', 26)}${HANDF}`)}
    ${tag(238, 40, 'センサー', 134, 92, 13)}${tag(262, 92, 'つまむ', 190, 118, 13)}
    ${cap(232, 'つまむと においが とどかない', 13.5)}`);

  add('npt-release', '320 250', 'てを はなすと くうきが また ながれて、においが とどく', `
    ${bg(250, '#dfe9dc')}<path d="M0 206H320V250H0Z" fill="#b5cbb0"/>${cut(100, 106, 1, { hair: 'c' })}
    ${at(100, 106, 1, `<ellipse cx="27" cy="-9" rx="33" ry="15" fill="#fff3bd"/>${SENS}${GATE}${line(RISE + 'C20 -2 46 0 62 15C76 24 86 24 96 20', '#6aa6cc', 4)}<path d="M112 14L94 12L99 27Z" fill="#6aa6cc"/>${berry(38, 36, 0.66, 80)}${grains([[24, 33], [10, 39], [-6, 50], [-23, 48], [-20, 24], [-10, 6], [8, 2], [20, -1], [32, -1], [44, 3]], 3)}<ellipse cx="27" cy="-9" rx="33" ry="15" fill="none" stroke="#2e8a63" stroke-width="3"/>`)}
    ${limb('M262 262C268 226 262 206 254 186', '#477d63', 32)}${limb('M259 262C265 228 259 206 251 187', '#5f9f7f', 26)}${limb('M246 164L228 140M252 160L244 130M260 162L262 134M242 172L220 166', '#dca07c', 12.5)}${limb('M246 164L228 140M252 160L244 130M260 162L262 134M242 172L220 166', '#fbdcc0', 10)}<path d="M236 172C236 158 250 152 262 158C272 166 268 186 256 190C244 190 236 184 236 172Z" fill="#fbdcc0"/>
    ${arrow(292, 150, 45, 22, '#e09d62', 8)}${tag(238, 40, 'センサー', 146, 94, 13)}${tag(270, 104, 'てを はなす', null, null, 13)}
    ${cap(232, 'はなすと においが とどく', 13.5)}`);

  const mini = (x, g) => cut(x, 98, 0.8, { hair: 'c' }) + at(x, 98, 0.8, GATE + g);
  add('npt-exhale', '320 240', 'いきを はく ながれが、くちの おくの においを ひろって はなへ はこぶ。すう ときは よこを とおりすぎる', `
    ${bg(240, '#f0e2c4')}<rect x="160" width="160" height="240" fill="#d5e4ea"/>
    ${mini(82, `${line('M-8 128V84C-10 74 -21 66 -21 40C-20 14 -10 0 14 0', '#e09d62', 6)}<path d="M30 0L12 -9V10Z" fill="#e09d62"/>${grains([[2, 44], [-6, 54], [-14, 64], [-23, 52], [-21, 34], [-16, 16], [-4, 3], [38, 4], [48, 8]], 3.6)}`)}
    ${mini(242, `${line('M64 14C44 -2 20 0 2 2C-18 8 -23 34 -23 56C-22 72 -8 76 -8 92V104', '#5a92bd', 6)}<path d="M-8 122L-17 102H1Z" fill="#5a92bd"/>${line('M91 24L82 21', '#5a92bd', 6)}${grains([[6, 38], [0, 45], [-5, 53], [8, 47], [-1, 36]], 3.6)}`)}
    <rect x="158.500" width="3" height="240" fill="${WHITE}"/><rect y="200" width="158.500" height="40" fill="#dcc48f"/><rect x="161.500" y="200" width="158.500" height="40" fill="#b3cbd6"/>
    ${tag(118, 186, 'はく いき', 78, 186, 12.5)}${tag(278, 186, 'すう いき', 237, 172, 12.5)}
    ${T(79, 225, 'においを はこぶ', 13.5)}${T(241, 225, 'よこを とおりすぎる', 13.5)}`);

  add('npt-cold', '320 246', 'かぜで はなが つまると、においが とどかず、たべものの あじが うすく かんじる', `
    ${room(246, 170, '#e2dcea', '#c9a27c')}<rect x="14" y="16" width="52" height="60" rx="3" fill="${WHITE}"/><rect x="18" y="20" width="44" height="52" fill="#a9b9c4"/><path d="M40 20V72M18 46H62" stroke="${WHITE}" stroke-width="3"/>
    ${head(108, 92, 0.96, { ...GREEN, eye: 'down', mouth: 'wave', brow: `<path d="M-27 -12L-13 -16M13 -16L27 -12" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`, extra: `<ellipse cy="13" rx="9" ry="7" fill="#e08a80"/><path d="M5 16C10 24 9 30 5 30S1 24 5 16Z" fill="#a8d2ea"/>` })}
    <path d="M62 146C80 160 136 160 154 146L158 164C136 178 80 178 58 164Z" fill="#c9634e"/><path d="M62 146C80 160 136 160 154 146L155 151C136 166 80 166 61 151Z" fill="#d98472"/><path d="M130 160L148 156L152 186H134Z" fill="#a84c39"/>
    <path d="M0 184H320V246H0Z" fill="#b0835a"/><path d="M0 184H320V190H0Z" fill="#cda97c"/>
    ${shadow(240, 200, 48, 6)}<path d="M190 156H290C290 184 270 198 240 198S190 184 190 156Z" fill="#6a98bd"/><path d="M270 156H290C290 184 270 198 240 198C262 190 270 174 270 156Z" fill="#4f7fa8"/><ellipse cx="240" cy="156" rx="50" ry="10" fill="#8fb6d3"/><ellipse cx="240" cy="157" rx="43" ry="7.500" fill="#e8b25c"/><path d="M216 156l10 -4l8 4l-9 4zM248 159l10 -5l9 4l-9 4z" fill="#d9713f"/><circle cx="240" cy="153" r="4" fill="#7fb58f"/>
    ${line('M224 138q-8 -10 0 -20t0 -20M244 138q-8 -10 0 -20t0 -20', WHITE, 5)}${grains([[214, 128], [204, 116], [192, 110], [212, 104], [200, 128]], 3.6)}
    ${line('M165 104L179 118M179 104L165 118', WHITE, 9)}${line('M165 104L179 118M179 104L165 118', '#c9634e', 5)}
    <path d="M182 50C182 30 206 20 246 20S310 32 310 50S286 78 246 78C230 78 216 76 206 72L176 84L188 64Q182 58 182 50Z" fill="${WHITE}"/>${T(246, 54, 'あじが うすい…', 14, '', 'middle', 700)}
    ${cap(222, 'かぜで はなが つまると あじが うすい', 13)}`);

  const straw = `<path d="M4 -10L-6 -58" stroke="#c9634e" stroke-width="4.500" stroke-linecap="round"/>`;
  const juices = x => `${glass(x - 24, 210, ORG, '#c9713a', '#f2bf8c', straw)}${glass(x + 24, 210, GR, '#6f63a3', '#b5abd9', straw)}`;
  const nums = x => num(x - 24, 200, 1) + num(x + 24, 200, 2);
  add('npt-look', '320 260', 'めを つぶって はなを つまみ、2つの ジュースを のみくらべる。てを はなして たしかめる', `
    ${bg(260, '#e8dcc0')}<rect x="160" width="160" height="260" fill="#dfe9dc"/>
    ${head(80, 78, 0.86, { ...GREEN, eye: 'down', mouth: `<ellipse cy="33" rx="5" ry="4.500" fill="#8e3b30"/>`, extra: NOSE })}${pinch(80, 78, 0.86, '#5f9f7f', '#477d63')}
    ${head(240, 78, 0.86, { ...GREEN, mouth: 'open' })}
    <rect x="158.500" width="3" height="260" fill="${WHITE}"/>
    <path d="M0 192H320V260H0Z" fill="#b0835a"/><path d="M0 192H320V198H0Z" fill="#cda97c"/>${juices(96)}${juices(240)}${nums(96)}${nums(240)}
    <circle cx="160" cy="84" r="13" fill="${WHITE}"/>${next(157, 84)}
    ${tag(80, 240, 'つまんで のむ', null, null, 13)}${tag(240, 240, 'はなして たしかめる', null, null, 12.5)}`);

  // ---------- はなを かむ かみの れきし ----------
  const sheet = (x, y, s, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-22 -26L18 -28L22 24L-18 27Z" fill="#e3d3b0"/><path d="M-24 -28L16 -30L20 22L-20 25Z" fill="#f8efd8"/><path d="M-22 -8L18 -10" stroke="#e3d3b0" stroke-width="2"/></g>`;
  const crumple = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-10 0L-12 -8L-5 -14L4 -13L11 -7L10 0Z" fill="${WHITE}"/><path transform="translate(${x} ${y}) scale(${s})" d="M4 -13L11 -7L10 0H1L5 -6ZM-12 -8L-4 -7L-6 0H-10Z" fill="#d9d4c6"/>`;
  add('nsh-hanagami', '320 246', 'むかしの にほんでは、はなを かむ うすい かみを ふところに いれて もちあるいた。「はながみ」「ちりがみ」「かいし」と よぶ', `
    ${bg(246, '#dfe6d6')}<rect y="196" width="320" height="50" fill="#cbb48c"/>
    <rect x="176" y="62" width="144" height="136" fill="#d9c09a"/><path d="M164 66L186 30H320V66Z" fill="#5d6c75"/><path d="M164 66L170 56H320V66Z" fill="#46535b"/><path d="M200 34L188 62M224 32L216 62M248 32L244 62M272 32V62M296 32V62" stroke="#75868f" stroke-width="2"/>
    <rect x="190" y="76" width="130" height="122" fill="#8a6449"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${200 + i * 16} 76V198" stroke="#b0835a" stroke-width="5"/>`).join('')}
    ${head(92, 84, 0.98, { hair: 'k', style: 'mage', top: '#4f6f8c', topD: '#3d5870' }).replace('M-38 -44C-30 -55 -18 -61 -4 -62', 'M-4 -73H4')}
    <path d="M70 146L92 190L114 146L124 150L96 206V246H88V206L60 150Z" fill="#e8ded0"/><path d="M60 150L88 206V246H70Z" fill="#6286a3"/>
    <g transform="translate(110 184) rotate(14)"><path d="M-17 -26H19V24H-17Z" fill="#d9c69e"/><path d="M-19 -28H16V22H-19Z" fill="#f8efd8"/><path d="M-19 -22H16M-19 -16H16" stroke="#dccba6" stroke-width="1.800"/></g>
    <path d="M96 246L92 206Q118 196 142 176L166 246Z" fill="#4f6f8c"/><path d="M92 206Q118 196 142 176" stroke="#e8ded0" stroke-width="7" fill="none"/>
    ${limb('M168 250C176 226 164 214 146 204', '#3d5870', 34)}<path d="M150 214C138 216 126 208 124 198C124 190 132 190 138 192L150 190C160 194 162 210 150 214Z" fill="#fbdcc0"/>
    ${tag(238, 104, 'はながみ', 118, 164, 14)}${tag(238, 134, 'ちりがみ', null, null, 14)}${tag(238, 164, 'かいし', null, null, 14)}${tag(44, 220, 'ふところ', 92, 212)}
    ${T(250, 216, 'もちあるく', 13)}`);

  const samurai = (x, y, s, c, d, arm = '') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 -14H7L10 -1H-10Z" fill="${d}"/><path d="M-3 -13L-4 -1M3 -13L4 -1" stroke="${c}" stroke-width="1"/><path d="M-7 0h5M2 0h5" stroke="${INK}" stroke-width="2.400" stroke-linecap="round"/><path d="M-6 -24H6L9 -12H-9Z" fill="${c}"/><path d="M-3 -24L0 -17L3 -24" stroke="${WHITE}" stroke-width="1.600" fill="none"/><path d="M-8 -13L-15 -9" stroke="#5a4334" stroke-width="1.800" stroke-linecap="round"/><circle cy="-31" r="8.400" fill="#f3cfae"/><path d="M-8.700 -29C-10 -36 -7 -39 -5 -39C-5 -35 -7 -32 -8.700 -29ZM8.700 -29C10 -36 7 -39 5 -39C5 -35 7 -32 8.700 -29ZM-5.500 -38.500Q0 -41 5.500 -38.500L2 -40V-44Q0 -45.500 -2 -44V-40Z" fill="#3f3834"/><circle cx="-3" cy="-30.400" r="1" fill="${INK}"/><circle cx="3" cy="-30.400" r="1" fill="${INK}"/>${arm}</g>`;
  add('nsh-1615', '320 250', '1615ねん、フランスの サントロペに とまった にほんの つかいの ひとたちは、かみで はなを かんで すてた', `
    ${bg(250, '#cfe3ea')}${cloud(36, 26, 0.9)}<path d="M150 104Q190 66 236 76T320 62V112H150Z" fill="#9dba93"/>
    <path d="M0 104H320V170H0Z" fill="#7fb0c8"/><path d="M10 116h22M150 122h26M186 142h20M8 142h16" stroke="#a9cddd" stroke-width="2.500" stroke-linecap="round"/>
    ${[[214, 70, 26, 36, '#f0dcb8'], [240, 58, 28, 48, '#e8c0a0'], [268, 66, 26, 40, '#f3e6c8'], [294, 54, 26, 52, '#e6cfa4']].map(([x, y, w, h, c]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><path d="M${x - 2} ${y}L${x + w / 2} ${y - 11}L${x + w + 2} ${y}Z" fill="#c4694f"/><path d="M${x + 6} ${y + 10}h5v7h-5zM${x + 15} ${y + 10}h5v7h-5z" fill="#7a8f99"/>`).join('')}
    <path d="M78 116V26M44 114V48M108 114V44" stroke="#6d4c36" stroke-width="4"/><path d="M58 40Q78 34 98 40Q104 60 96 74Q78 66 60 74Q52 58 58 40ZM62 80Q78 74 94 80Q100 94 94 104Q78 98 62 104Q56 92 62 80ZM30 58Q44 54 56 58Q58 78 54 90Q42 84 30 90Q26 74 30 58ZM98 56Q110 52 122 56Q126 76 122 90Q110 84 98 90Q94 72 98 56Z" fill="#f8f0dc"/><path d="M78 26L98 31L78 36Z" fill="#c9634e"/>
    <path d="M14 104H30L36 112H118L126 98H144C140 126 130 138 116 140H38C24 136 16 122 14 104Z" fill="#8a6449"/><path d="M20 122H138C134 132 126 138 116 140H38C30 138 24 132 20 122Z" fill="#6d4c36"/>
    <rect y="164" width="320" height="86" fill="#d3bf98"/><rect y="164" width="320" height="6" fill="#e6d6b3"/>
    ${shadow(76, 218, 24)}${shadow(136, 218, 24)}${shadow(236, 216, 18)}${shadow(284, 216, 18)}
    ${samurai(76, 216, 1.75, '#4f6f8c', '#3d4f60', `<path d="M-7 -21L-10 -15L-4 -24M7 -21L10 -15L4 -24" stroke="#6286a3" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M-5 -29L5 -29L6 -22L-5 -22Z" fill="${WHITE}"/><path d="M1 -29H5L6 -22H2Z" fill="#d9d4c6"/><circle cx="-5" cy="-24.500" r="2" fill="#f3cfae"/><circle cx="5" cy="-24.500" r="2" fill="#f3cfae"/>`)}
    ${samurai(136, 216, 1.75, '#7a6a8f', '#54486a', `<path d="M-6 -21L-9 -14" stroke="#9485a8" stroke-width="3.600" stroke-linecap="round"/><path d="M6 -21L13 -17" stroke="#9485a8" stroke-width="3.600" stroke-linecap="round"/><circle cx="15" cy="-16" r="2" fill="#f3cfae"/>`)}
    ${crumple(172, 208, 0.9)}${crumple(190, 222, 0.9)}<path d="M166 188Q172 190 173 194" stroke="#8a7a62" stroke-width="1.600" fill="none" stroke-dasharray="2 3"/>
    ${person(236, 214, 1.6, { top: '#c9634e', bottom: '#7a5a48', hair: '#a3745a', mouth: 'M-1.300 -26.400a1.300 1.600 0 1 0 2.600 0a1.300 1.600 0 1 0 -2.600 0' })}<path d="M223 152L226 139Q236 136 246 139L249 152Z" fill="#46535b"/><path d="M225 143H247L249 152H223Z" fill="#e5b844"/><ellipse cx="236" cy="153" rx="23" ry="4.500" fill="#46535b"/>
    ${person(284, 214, 1.55, { top: '#5f9f7f', bottom: '#5f9f7f', hair: '#c99a5a', long: true, mouth: 'M-1.300 -26.400a1.300 1.600 0 1 0 2.600 0a1.300 1.600 0 1 0 -2.600 0' })}<path d="M276 195H292L298 211H270Z" fill="#4f8a6c"/>
    ${tag(212, 20, '1615ねん フランスの サントロペ', null, null, 11.5)}${tag(262, 122, 'フランスの ひと', null, null, 11.5)}
    ${T(160, 240, 'かみで はなを かんで、すてた', 13.5)}`);

  add('nsh-cellucotton', '320 236', 'せんそうの とき、よく すいこむ かみの わたを、ガスマスクの フィルターに つかう ことも かんがえられた', `
    ${room(236, 150, '#d5dbd0', '#a47a55')}<rect x="146" y="14" width="46" height="56" rx="3" fill="#8a6449"/><rect x="150" y="18" width="38" height="48" fill="#a9b9c4"/><path d="M169 18V66M150 42H188" stroke="#8a6449" stroke-width="3"/>
    <path d="M0 146H320V200H0Z" fill="#b0835a"/><path d="M0 146H320V153H0Z" fill="#cda97c"/>
    ${shadow(74, 176, 60, 7)}${[0, 1, 2, 3, 4].map(i => `<path d="M${22 + (i % 2) * 3} ${162 - i * 13}q-6 -7 2 -13H${118 + (i % 2) * 3}q8 6 2 13q-14 4 -28 1t-30 1t-40 -2z" fill="${i % 2 ? '#e6dfce' : '#fbf6e8'}"/>`).join('')}
    <path d="M60 97H86Q88 104 84 110H64Q58 104 60 97Z" fill="#8fc0dc" opacity=".75"/>${drop(73, 78, 6)}${drop(62, 60, 4)}
    ${arrow(166, 126, 90, 26, '#e09d62', 11)}
    ${shadow(240, 176, 52, 7)}<path d="M196 92C196 66 216 56 240 56S284 66 284 92C284 122 268 146 240 146S196 122 196 92Z" fill="#7d8a6a"/><path d="M262 60C278 66 284 78 284 92C284 122 268 146 240 146C262 134 272 100 262 60Z" fill="#616d51"/>
    <path d="M196 84H180M284 84H300" stroke="#5a4a38" stroke-width="7"/><circle cx="220" cy="92" r="16" fill="#4d5641"/><circle cx="260" cy="92" r="16" fill="#4d5641"/><circle cx="220" cy="92" r="12" fill="#cde2e8"/><circle cx="260" cy="92" r="12" fill="#cde2e8"/><path d="M213 90L220 84M253 90L260 84" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>
    <rect x="220" y="122" width="40" height="46" rx="6" fill="#8b99a1"/><rect x="248" y="122" width="12" height="46" rx="6" fill="#6b7a83"/><rect x="225" y="130" width="30" height="30" rx="3" fill="#fbf6e8"/><path d="M227 137q7 -4 13 0t13 0M227 145q7 -4 13 0t13 0M227 153q7 -4 13 0t13 0" stroke="#d3c8ae" stroke-width="2.500" fill="none"/>
    ${tag(74, 36, 'すいこむ かみの わた', 98, 116)}${tag(272, 188, 'フィルター', 246, 156)}
    ${T(160, 222, 'せんそうの とき、つかえないかと かんがえた', 12.5, WHITE)}`);

  add('nsh-1924', '320 250', '1924ねん、クリネックスは けしょうを ふきとる かみとして うりだされた', `
    ${room(250, 200, '#ecd6d2', '#b98f6c')}<path d="M0 0H26Q34 60 14 118Q20 160 10 200H0Z" fill="#a86a72"/><path d="M0 0H12Q18 80 4 130V200H0Z" fill="#c58a90"/>
    <ellipse cx="238" cy="92" rx="56" ry="74" fill="#c99a35"/><ellipse cx="238" cy="92" rx="49" ry="67" fill="#cfe2e8"/><path d="M206 74L236 40M212 96L256 46" stroke="#e9f3f5" stroke-width="6" stroke-linecap="round"/>
    ${head(110, 92, 0.95, { hair: 'c', style: 'bob', eye: 'down', top: '#5f8f9f', topD: '#467382', extra: `<path d="M-46 8C-34 0 -18 6 -16 18C-14 32 -28 40 -38 32Q-46 22 -46 8ZM22 8C36 2 46 8 46 16C44 30 34 38 24 32C16 26 16 14 22 8ZM-10 -22Q0 -28 12 -22Q12 -14 0 -14T-10 -22Z" fill="${WHITE}" opacity=".92"/><path d="M-8 26Q0 32 8 26Q0 22 -8 26Z" fill="#c9634e"/>` })}
    <path d="M60 214C40 180 60 150 78 130" stroke="#467382" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M82 128L78 122" stroke="#5f8f9f" stroke-width="22" stroke-linecap="round"/>
    <path d="M58 106L82 92L100 108L94 130L70 134Z" fill="#fffdf8"/><path d="M82 92L100 108L94 130L84 118Z" fill="#dcd6ca"/><path d="M58 106L84 118L70 134Z" fill="#efeadd"/><path d="M62 118C70 110 84 110 92 118C92 132 82 138 74 136C64 134 60 128 62 118Z" fill="#fbdcc0"/><path d="M70 116L68 104M78 113L78 101M86 115L88 104" stroke="#fbdcc0" stroke-width="8" stroke-linecap="round"/><path d="M74 115L73 106M82 114L83 105" stroke="#dca07c" stroke-width="1.600" stroke-linecap="round"/>
    <path d="M0 196H320V250H0Z" fill="#9c6f4e"/><path d="M0 196H320V203H0Z" fill="#c39870"/>
    <path d="M186 178L194 170H262L254 178Z" fill="#e6d2a8"/><path d="M186 178H254V204H186Z" fill="#7fa9b8"/><path d="M254 178L262 170V196L254 204Z" fill="#5c8796"/><path d="M204 175Q208 152 222 156Q236 148 242 175Z" fill="${WHITE}"/><path d="M222 156Q236 148 242 175H230Q230 164 222 156Z" fill="#dfdbd0"/>
    <path d="M276 184H304V204H276Z" fill="#f4f1e6"/><path d="M296 184H304V204H296Z" fill="#d8d3c4"/><rect x="274" y="177" width="32" height="8" rx="3" fill="#d98a92"/>
    ${tag(238, 92, '1924ねん', null, null, 16)}${tag(58, 28, 'けしょう', 87, 82).replace('M58 28L87 82', 'M58 28L72 104').replace('cx="87" cy="82"', 'cx="72" cy="104"')}
    ${T(160, 232, 'けしょうを ふきとる かみ', 14.5, WHITE)}`);

  const mail = (x, y, r, c = '#fffdf8', d = '#e6dfce', st = '#c9634e') => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-30 -19H30V19H-30Z" fill="${c}"/><path d="M-30 19L0 -4L30 19Z" fill="${d}"/><path d="M-30 -19L0 6L30 -19Z" fill="#f3ecdb" stroke="#cfc5ae" stroke-width="1.500"/><circle cx="0" cy="3" r="4" fill="${st}"/></g>`;
  add('nsh-letters', '320 246', 'かった ひとから「はなを かむのに つかって いる」と いう てがみが たくさん きた', `
    ${room(246, 176, '#dfe3d2', '#a47a55')}<rect x="16" y="18" width="60" height="70" rx="3" fill="#8a6449"/><rect x="21" y="23" width="50" height="60" fill="#cfe3ea"/><path d="M46 23V83M21 53H71" stroke="#8a6449" stroke-width="4"/>
    ${head(98, 100, 0.8, { hair: 'k', eye: 'open', mouth: 'o', top: '#e6dfce', topD: '#c9bfa8', brow: `<path d="M-27 -14Q-19 -21 -12 -16M12 -16Q19 -21 27 -14" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>` })}<path d="M98 154L91 160L98 190L105 160Z" fill="#8a2f2a"/>
    <path d="M0 184H320V246H0Z" fill="#8a5f3f"/><path d="M0 184H320V191H0Z" fill="#b0835a"/>
    <path d="M138 128L176 122L182 168L144 174Z" fill="${WHITE}"/><path d="M145 136l24 -4M146 144l26 -4M148 152l24 -4M149 160l16 -3" stroke="#8a7a62" stroke-width="2" stroke-linecap="round"/>${limb('M128 190Q144 188 148 172', '#c9bfa8', 16)}<circle cx="148" cy="170" r="7.500" fill="#fbdcc0"/>
    ${mail(210, 190, -8)}${mail(278, 188, 9, '#e3edf0', '#c5d6dc', '#4f7fa8')}${mail(246, 180, 3, '#f8e6cf', '#e6cba6')}${mail(222, 162, 12, '#e3edf0', '#c5d6dc', '#4f7fa8')}${mail(272, 158, -10)}${mail(248, 142, -3)}${mail(46, 200, -6, '#f8e6cf', '#e6cba6')}
    <path d="M164 58C164 32 190 18 236 18S310 34 310 58S284 98 236 98C222 98 208 96 198 92L172 118L180 84Q164 74 164 58Z" fill="${WHITE}"/>${T(236, 54, 'はなを', 16, '', 'middle', 700)}${T(236, 78, 'かんでるよ！', 16, '', 'middle', 700)}
    ${T(160, 234, 'てがみが たくさん　1930ねん〜', 14, WHITE)}`);

  add('nsh-popup', '320 250', '1929ねん、1まい ひくと つぎの 1まいが でて くる はこが できた', `
    ${room(250, 178, '#d9e4e4', '#b98f6c')}<g transform="translate(-10 0)"><rect x="20" y="20" width="58" height="72" rx="3" fill="#b0835a"/><rect x="25" y="25" width="48" height="62" fill="#f3e6c8"/><path d="M25 87L42 56L54 70L62 60L73 87Z" fill="#8fb583"/><circle cx="60" cy="42" r="6" fill="#e5b844"/></g>
    ${shadow(164, 214, 96, 9)}<path d="M76 164L104 142H254L232 164Z" fill="#a9cbbd"/><path d="M76 164H232V212H76Z" fill="#5f9f8b"/><path d="M232 164L254 142V190L232 212Z" fill="#437a69"/><rect x="92" y="176" width="124" height="24" rx="4" fill="#8cc0ae"/><path d="M130 188q8 -8 16 0t16 0t16 0" stroke="${WHITE}" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    <ellipse cx="166" cy="153" rx="46" ry="6.500" fill="#33584c"/>
    <path d="M132 155C136 138 142 126 150 120C158 128 168 116 178 122C188 128 194 142 200 155Q166 162 132 155Z" fill="${WHITE}"/><path d="M178 122C188 128 194 142 200 155Q188 158 176 158C182 146 182 132 178 122Z" fill="#d9d8d0"/><path d="M150 122Q156 138 152 156" stroke="#d9d8d0" stroke-width="3" fill="none"/>
    <path d="M150 104C146 84 156 66 172 52L190 58C204 70 208 88 202 108C192 100 184 112 174 104C164 98 158 110 150 104Z" fill="${WHITE}"/><path d="M190 58C204 70 208 88 202 108C196 103 192 105 187 107C194 90 192 74 184 58Z" fill="#d9d8d0"/><path d="M172 62Q164 82 168 100" stroke="#dedcd2" stroke-width="3" fill="none"/>
    ${limb('M320 6C280 0 250 14 214 34', '#a84c39', 32)}${limb('M320 2C280 -4 250 10 214 31', '#c9634e', 27)}${limb('M204 34C192 32 180 38 178 54', '#dca07c', 14)}${limb('M204 33C192 31 180 37 178.500 53', '#fbdcc0', 11.500)}<path d="M196 30C202 20 218 22 222 34C224 48 212 56 202 52C194 48 192 38 196 30Z" fill="#fbdcc0"/>${limb('M206 50L188 58', '#dca07c', 13)}${limb('M206 49L188 57', '#fbdcc0', 10.500)}
    ${arrow(122, 60, 0, 40, '#e09d62', 10)}${tag(262, 84, '1まい ひくと', 199, 84, 12.5)}${tag(262, 122, 'つぎが でて くる', 188, 138, 11.5)}${tag(122, 28, '1929ねん', null, null, 13)}
    ${T(160, 238, '1まい ひくと、つぎの 1まい', 13.5)}`);

  const box = (x, y, c, d, l) => `<path d="M${x} ${y - 24}L${x + 8} ${y - 31}H${x + 62}L${x + 54} ${y - 24}Z" fill="${l}"/><path d="M${x} ${y - 24}H${x + 54}V${y}H${x}Z" fill="${c}"/><path d="M${x + 54} ${y - 24}L${x + 62} ${y - 31}V${y - 7}L${x + 54} ${y}Z" fill="${d}"/><path d="M${x + 7} ${y - 17}h40v10h-40z" fill="${l}"/>`;
  const puff = (x, y) => `<path d="M${x + 16} ${y - 27}Q${x + 22} ${y - 48} ${x + 31} ${y - 43}Q${x + 42} ${y - 48} ${x + 46} ${y - 27}Z" fill="${WHITE}"/><path d="M${x + 31} ${y - 43}Q${x + 42} ${y - 48} ${x + 46} ${y - 27}H${x + 37}Z" fill="#dcdad0"/>`;
  const chiri = (x, y, n) => [...Array(n)].map((_, i) => `<path d="M${x + (i % 2) * 2} ${y - 5 - i * 5}h56v5h-56z" fill="${i % 2 ? '#cfc3a6' : '#e6dcc2'}"/>`).join('') + `<path d="M${x} ${y - n * 5}l8 -7h54l-6 7z" fill="#f0e8d2"/><path d="M${x + 24} ${y - n * 5 - 7}h9l-3 7v${n * 5}h-8v${-n * 5}z" fill="#c9634e"/>`;
  add('nsh-1964', '320 262', '1964ねん、にほんでも ティッシュが うりだされた。100くみ 200まいで 80えんや 100えん。そのころは ちりがみが ふつうで、たかかった', `
    ${bg(262, '#e9dcc0')}<rect width="320" height="26" fill="#c9634e"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${i * 40} 20h20v10q-10 8 -20 0z" fill="#c9634e"/><path d="M${20 + i * 40} 20h20v10q-10 8 -20 0z" fill="${WHITE}"/>`).join('')}${T(160, 16, '1964ねん', 14, WHITE, 'middle', 700)}
    <rect x="6" y="122" width="132" height="8" fill="#8a6449"/><rect x="6" y="194" width="132" height="8" fill="#8a6449"/><rect x="182" y="122" width="132" height="8" fill="#8a6449"/><rect x="182" y="194" width="132" height="8" fill="#8a6449"/>
    <rect y="226" width="320" height="36" fill="#b98f6c"/><path d="M8 130V230M136 130V230M184 130V230M312 130V230" stroke="#6d4c36" stroke-width="4"/>
    ${chiri(12, 122, 7)}${chiri(74, 122, 6)}${chiri(12, 194, 8)}${chiri(74, 194, 7)}
    ${box(186, 122, '#6a98bd', '#4f7fa8', '#a9c8dc')}${puff(186, 122)}${box(250, 122, '#d98a92', '#b5666f', '#f0c0c4')}${puff(250, 122)}
    <rect x="188" y="133" width="58" height="20" rx="3" fill="#f6e08c"/><rect x="250" y="133" width="60" height="20" rx="3" fill="#f6e08c"/>${T(217, 148, '80えん', 13.5, '#a5382a', 'middle', 700)}${T(280, 148, '100えん', 13.5, '#a5382a', 'middle', 700)}
    ${T(217, 172, '100くみ', 12)}${T(217, 187, '200まい', 12)}
    ${shadow(160, 246, 26)}${person(160, 246, 2.15, { hair: '#3f3834', top: '#e8b25c', bottom: '#7a6a8f', long: true, mouth: 'M-1.300 -26.400a1.300 1.600 0 1 0 2.600 0a1.300 1.600 0 1 0 -2.600 0' })}
    ${tag(70, 60, 'ちりがみが ふつう', null, null, 12.5)}${tag(248, 60, 'ティッシュ', null, null, 12.5)}${T(270, 249, 'たかい！', 14, '', 'middle', 700)}`);

})();
