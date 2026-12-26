// 場面の図：からだ body17（こえの れきしと ことば・ゆびの きほん）。人の頭・蓄音機・耳・ツルは duet の図と同じ形
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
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
  const phono = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="25" rx="46" ry="5" fill="#2a2924" opacity=".14"/><path d="M-42 12H42V22H-42Z" fill="#b0835a"/><path d="M-42 18H42V24H-42Z" fill="#8a6449"/><path d="M-36 -10H-31V13H-36ZM31 -10H36V13H31Z" fill="#8a6449"/><path d="M-44 -2H48" stroke="#7f8c91" stroke-width="4" stroke-linecap="round"/><path d="M48 -2V-14H54" stroke="#7f8c91" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="-26" y="-16" width="52" height="27" rx="4" fill="#cfd6da"/><path d="M-26 1H26V7Q26 11 22 11H-22Q-26 11 -26 7Z" fill="#a4b0b7"/><path d="M-26 -11H26" stroke="${WHITE}" stroke-width="3"/><path d="M-18 -16V11M-10 -16V11M-2 -16V11M6 -16V11M14 -16V11" stroke="#a4b0b7" stroke-width="1.300"/><path d="M-6 -18L-9 -26H9L6 -18Z" fill="#c99a35"/><path d="M-9 -26L-17 -44Q0 -50 17 -44L9 -26Z" fill="#e5b844"/><path d="M3 -26L6 -46.500Q12 -46 17 -44L9 -26Z" fill="#c99a35"/><ellipse cy="-45" rx="17" ry="4" fill="#a87f28"/></g>`;
  const ear = (x, y, s, flip = false) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><path d="M-10 -62C20 -78 50 -58 50 -20C50 12 28 28 22 48C18 72 8 85 -8 83C-24 81 -25 62 -20 46C-26 36 -31 26 -31 10C-34 2 -34 -8 -29 -14C-36 -32 -30 -54 -10 -62Z" fill="#e6b58e"/><path d="M-10 -62C20 -78 50 -58 50 -20C50 12 28 28 22 48C18 68 10 78 -2 78C-18 78 -22 62 -17 46C-24 34 -28 24 -28 8C-31 0 -30 -8 -26 -14C-32 -32 -28 -54 -10 -62Z" fill="#f3cfae"/><path d="M-20 -28C-22 -46 -10 -54 4 -54C28 -54 38 -38 36 -16C35 4 24 16 16 28C12 34 8 36 4 34C16 20 26 4 26 -14C26 -32 16 -42 2 -42C-8 -42 -14 -38 -20 -28Z" fill="#cf9470"/><path d="M-20 -28C-22 -46 -10 -54 4 -54C28 -54 38 -38 36 -16" stroke="#b97d5a" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M-24 -20C-16 -36 2 -40 12 -30C20 -20 18 -2 8 14C2 24 -8 32 -16 28C-24 22 -26 10 -26 0Z" fill="#d9a27f"/><path d="M-24 -20C-16 -36 2 -40 12 -30C16 -24 17 -17 16 -9C10 -24 -4 -28 -18 -14Z" fill="#c98b66"/><path d="M-20 -12Q-6 -18 8 -8" stroke="#f3cfae" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="-10" cy="8" rx="8" ry="10" fill="#8f5a40"/><path d="M-31 -8C-22 -8 -13 0 -14 9C-15 18 -24 22 -29 20C-32 10 -33 0 -31 -8Z" fill="#f3cfae"/><path d="M-22 -4C-15 1 -13 8 -15 14C-18 20 -25 22 -29 20C-20 16 -18 6 -22 -4Z" fill="#e6b58e"/><path d="M-6 -60C18 -70 42 -54 43 -22" stroke="#fbe3cb" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-12 58Q-12 68 -4 70" stroke="#fbe3cb" stroke-width="4.500" fill="none" stroke-linecap="round"/></g>`;
  const at = (x, y, s, b, r = 0) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})">${b}</g>`;
  const line = (d, c, w = 3, e = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${e}/>`;
  const P = (c, d, e = '') => `<path d="${d}" fill="${c}"${e}/>`;
  const crane = (x, y, s) => at(x, y, s, `${line('M-3 -26L-5 -1L-10 0M5 -26L4 -1L-1 0', '#5a5a58', 2.200)}${P('#fffdf8', 'M-18 -30C-14 -44 2 -48 14 -42C22 -38 20 -26 8 -23C-4 -20 -14 -22 -18 -30Z')}${P('#ddd8cc', 'M-18 -30C-10 -24 6 -26 18 -34C17 -27 13 -24 8 -23C-4 -20 -14 -22 -18 -30Z')}${P('#3f4246', 'M-10 -38C-20 -36 -27 -28 -28 -18C-20 -18 -8 -26 -4 -32Z')}${line('M14 -38C22 -44 14 -56 19 -66', '#3f4246', 5)}${line('M17 -62L19 -68', '#fffdf8', 6)}<circle cx="20" cy="-69" r="5.500" fill="#fffdf8"/>${P('#cf4a3a', 'M15 -72Q20 -78 25 -72Q20 -70 15 -72Z')}${P('#8f8a68', 'M25 -70L37 -66L24 -66Z')}<circle cx="21.500" cy="-69" r="1.500" fill="${INK}"/>`);
  // ふきだし。(x, y) は左上、(tx, ty) はしっぽの先
  const bubble = (x, y, w, h, tx, ty, bx, by, c = WHITE) => `<path d="M${bx - 8} ${by}L${tx} ${ty}L${bx + 8} ${by}Z" fill="${c}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${c}"/>`;
  // こえの なみ。右へ ひろがる
  const waves = (x, y, s = 1, c = '#e08a4a', n = 3) => at(x, y, s, line([0, 1, 2].slice(0, n).map(i => `M${i * 10} ${-7 - i * 5}q${4 + i * 2} ${7 + i * 5} 0 ${14 + i * 10}`).join(''), c, 4));
  const phone = (x, y, s, r = 0, rec = true) => at(x, y, s, `<rect x="-15" y="-28" width="30" height="56" rx="5" fill="#3f4246"/><rect x="-12.500" y="-23" width="25" height="46" rx="2" fill="#dff0f4"/>${rec ? `${line('M-9 -10v4M-5 -14v12M-1 -11v6M3 -16v16M7 -10v4', '#4f8fc4', 2)}<circle cy="13" r="6" fill="#c9634e"/><circle cx="-1.500" cy="11.500" r="2" fill="#de8a76"/>` : ''}`, r);

  // ---------- しんぶんしゃの しゃちょう ----------
  add('vrh-newspaper', '320 240', 'しんぶんしゃの しゃちょうは「こんな きかいが できると しんぶんやは こまる」と ふきこんだ', `${bg(240, '#ead9bd')}<path d="M214 0H320V240H214Z" fill="#e0ccab"/><path d="M0 128H320V136H0Z" fill="#b99b76"/><path d="M0 136H320V240H0Z" fill="#cdb28a"/>
    ${at(270, 78, 1, `<rect x="-29" y="-33" width="62" height="78" fill="#2a2924" opacity=".12"/><rect x="-32" y="-36" width="62" height="78" fill="#f7f0dd"/><rect x="-32" y="-36" width="62" height="78" fill="#d9c9a4" opacity=".25"/><rect x="14" y="-30" width="11" height="66" fill="#5a544a"/>${line('M8 -29V-4M3 -29V-4M-2 -29V-4M-7 -29V34M-12 -29V34M-17 -29V34M-22 -29V34M-27 -29V34', '#a89c84', 1.8)}<rect x="-3" y="4" width="13" height="30" fill="#9aa5a0"/><circle cy="-36" cx="-1" r="2.500" fill="#c9634e"/>`)}
    ${side(62, 128, .88, { mouth: 'open', hair: 'k', top: '#4f5a66', topD: '#3b444e', extra: P('#3f3834', 'M47 13C40 11 32 14 27 20C35 21 42 20 48 18Z') })}
    <path d="M44 196L58 180L74 196L62 222Z" fill="${WHITE}"/><path d="M56 192L62 188L68 193L63 226L57 220Z" fill="#a34a38"/>
    <path d="M0 214H320V240H0Z" fill="#8a6449"/><path d="M0 210H320V217H0Z" fill="#b0835a"/>
    ${at(262, 211, 1, `<path d="M-36 -7L30 -9L40 0H-40Z" fill="#f7f0dd"/><path d="M-40 0H40V-3H-40Z" fill="#cbbd9c"/>${line('M-24 -5L22 -6M-28 -2.500L28 -3', '#a89c84', 1.4)}`)}
    ${phono(172, 180, 1.18)}${waves(119, 146, .8, '#c9634e')}
    ${bubble(20, 12, 200, 48, 114, 128, 106, 58)}<g class="lb">${T(120, 32, 'こんな きかいが できると', 13)}${T(120, 50, 'しんぶんやは こまる', 14, '#a34a38', 'middle', 700)}</g>
    ${tag(90, 226, 'しんぶんしゃの しゃちょう')}`);

  // ---------- はくぶつかん ----------
  add('vrh-museum', '320 244', 'その ちくおんき「そげんき」は じゅうようぶんかざいに なり、こくりつ かがく はくぶつかんに ある', `${bg(244, '#dcebee')}${cloud(38, 30, .8)}${cloud(288, 44, .7)}
    <path d="M0 206H320V244H0Z" fill="#a8c98e"/><path d="M116 206H204L232 244H88Z" fill="#e2d3b0"/>${tree(16, 210, 1.3)}${tree(304, 210, 1.3, '#4f8c6c')}
    <rect x="34" y="70" width="252" height="138" fill="#c98f6c"/><rect x="222" y="70" width="64" height="138" fill="#b57b5a"/><path d="M34 100H286M34 178H286" stroke="#dba986" stroke-width="2"/>
    <path d="M28 62H292V72H28Z" fill="#efe3cc"/><path d="M28 69H292V73H28Z" fill="#cdbb99"/>
    ${[44, 252].map(x => [82, 138].map(y => `<rect x="${x}" y="${y}" width="24" height="34" fill="#efe3cc"/><rect x="${x + 3}" y="${y + 3}" width="18" height="28" fill="#8fb6c8"/><path d="M${x + 3} ${y + 31}L${x + 21} ${y + 10}V${y + 31}Z" fill="#a9cbd8"/>`).join('')).join('')}
    <path d="M76 66L160 30L244 66Z" fill="#efe3cc"/><path d="M100 61L160 36L220 61Z" fill="#d9c7a4"/>
    <rect x="80" y="66" width="160" height="142" fill="#f6ecd6"/><rect x="80" y="66" width="160" height="10" fill="#cdbb99"/>
    <path d="M88 76h13v128h-13zM219 76h13v128h-13z" fill="#fffdf8"/><path d="M97 76h4v128h-4zM228 76h4v128h-4z" fill="#d9c7a4"/>
    <path d="M124 76L108 206H212L196 76Z" fill="#fff3c4" opacity=".6"/><rect x="76" y="204" width="168" height="7" fill="#cdbb99"/>
    <path d="M98 164H222V206H98Z" fill="#7d8f98"/><path d="M208 164H222V206H208Z" fill="#657780"/><path d="M94 158H226V166H94Z" fill="#a9b7bd"/>
    ${phono(157, 137, .82)}<rect x="110" y="78" width="100" height="82" fill="#cfe6ee" opacity=".3"/><path d="M110 78H210V160H110Z" fill="none" stroke="#a9cbd8" stroke-width="2"/><path d="M118 118L140 84M122 128L150 84" stroke="${WHITE}" stroke-width="3" opacity=".7"/>
    <g class="lb"><rect x="99" y="168" width="122" height="34" rx="5" fill="${WHITE}"/>${T(160, 182, 'そげんき', 13, '', 'middle', 700)}${T(160, 197, 'じゅうようぶんかざい', 11.5)}</g>
    ${tag(160, 230, 'こくりつ かがく はくぶつかん', null, null, 13)}`);

  // ---------- みてみよう：ろくおん ----------
  add('vrh-look', '320 248', 'みてみよう。スマホで じぶんの こえを ろくおんして きく。むかしの ひとが はじめて じぶんの こえを きいた ときを そうぞう する', `${room(256, 196, '#e6eedd', '#d8bd97')}
    <path d="M186 20C200 6 226 8 238 16C258 4 288 8 296 26C316 32 318 62 306 74C312 98 290 114 270 108C254 120 226 118 214 108C190 114 172 98 178 80C164 66 168 30 186 20Z" fill="#f7eed8"/><circle cx="164" cy="112" r="7" fill="#f7eed8"/><circle cx="150" cy="122" r="4" fill="#f7eed8"/>
    ${P('#b0835a', 'M188 92H302V98H188Z')}${person(204, 108, 1.5, { legs: false, top: '#6f5f8c', hair: '#3f3834', mouth: 'M-2 -27.800A2 2.400 0 1 0 2 -27.800A2 2.400 0 1 0 -2 -27.800' })}${person(286, 108, 1.5, { legs: false, top: '#8a6449', hair: '#3f3834', long: true, mouth: 'M-2 -27.800A2 2.400 0 1 0 2 -27.800A2 2.400 0 1 0 -2 -27.800' })}${P('#b0835a', 'M184 90H306V98H184Z')}${phono(245, 73, .66)}
    ${head(86, 138, .9, { eye: 'open', mouth: 'open', top: '#e5b844', topD: '#c99a35' })}
    ${line('M52 256C70 246 116 246 150 220', '#c99a35', 25)}${line('M50 256C70 244 116 242 150 217', '#e5b844', 20)}
    ${phone(170, 190, 1.05, 10)}<path d="M150 204C158 196 170 200 182 202Q190 206 184 211L166 216C156 220 148 214 150 204Z" fill="#fbdcc0"/><path d="M168 207L184 206" stroke="#dca07c" stroke-width="2" stroke-linecap="round"/>
    ${waves(128, 164, .75)}${tag(258, 134, 'むかしの ひと')}${tag(248, 176, 'ろくおん', 173, 178)}
    ${tag(196, 232, 'じぶんの こえ、どう きこえる？')}`);

  // ---------- 聲 ----------
  add('vcw-kei', '320 250', '「こえ」の ふるい じ「聲」は、うちならす いしの がっき「けい」と「みみ」で できて いる', `${bg(250, '#e9dcc0')}<path d="M0 214H320V250H0Z" fill="#c9a87c"/><path d="M0 209H320V215H0Z" fill="#b0835a"/>
    <rect x="17" y="21" width="104" height="164" fill="#2a2924" opacity=".12"/><rect x="14" y="18" width="104" height="164" fill="#8fa99a"/><rect x="21" y="38" width="90" height="124" fill="#fffaf0"/><path d="M9 14H123V21H9ZM9 180H123V188H9Z" fill="#8a6449"/><path d="M50 14L66 4L82 14" stroke="#8a6449" stroke-width="2" fill="none"/>
    ${T(66, 128, '聲', 80, '#3a3833', 'middle', 700)}
    ${shadow(222, 118, 82, 5)}<path d="M150 22H296V31H150Z" fill="#a34a38"/><path d="M150 28H296V32H150Z" fill="#83382a"/><path d="M160 30H168V114H160ZM278 30H286V114H278Z" fill="#a34a38"/><path d="M165 31H168V114H165ZM283 31H286V114H283Z" fill="#83382a"/><path d="M148 112H180V119H148ZM266 112H298V119H266Z" fill="#83382a"/>
    ${line('M210 31L216 53L222 31', '#d3a94a', 2.4)}
    <path d="M178 86L212 46Q216 42 221 45L268 74L259 94L219 70L194 98Z" fill="#8fa3a0"/><path d="M178 86L212 46Q216 42 221 45L268 74L265 80L218 52L183 90Z" fill="#b4c4c0"/><path d="M194 98L219 70L259 94L261 89L219 63L189 94Z" fill="#6f8482"/><circle cx="216.500" cy="53" r="3" fill="#4f5f5d"/>
    ${line('M316 58L276 82', '#8a6449', 5)}<circle cx="273" cy="84" r="7.500" fill="#d9a05e"/><circle cx="271" cy="82" r="3.500" fill="#efc48c"/>
    ${line('M212 106q8 8 16 0M206 114q14 13 28 0M200 122q20 18 40 0', '#e08a4a', 3.6)}
    ${ear(222, 170, .46)}
    ${tag(236, 230, 'みみで きく', 222, 200, 13)}${tag(228, 15, 'いしの がっき「けい」', 204, 60)}${tag(72, 230, 'ふるい「こえ」の じ')}`);

  // ---------- こえがわり ----------
  {
    // のどの はこを うえから みた ところ。まえ（上）の かどから うしろへ 2ほんの せいたい
    const box = (x, y, s, w) => at(x, y, s, `<path d="M0 -34C12 -34 34 6 34 30Q34 36 28 36Q23 36 22 30C20 12 6 -14 0 -18C-6 -14 -20 12 -22 30Q-23 36 -28 36Q-34 36 -34 30C-34 6 -12 -34 0 -34Z" fill="#7fb0c8"/><path d="M0 -34C-12 -34 -34 6 -34 30Q-34 34 -31 35.500C-30 8 -10 -26 0 -28C10 -26 30 8 31 35.500Q34 34 34 30C34 6 12 -34 0 -34Z" fill="#a9cfe0"/><path d="M0 -20L20 30H-20Z" fill="#7a4138"/>${line('M-2 -14L-13 27M2 -14L13 27', '#c97a6e', w + 2)}${line('M-2 -14L-13 27M2 -14L13 27', '#f4c3b8', w)}`);
    add('vcw-kawari', '320 274', 'こえがわりは、のどの はこが おおきく なり、せいたいが ながく あつく なって こえが ひくく なる こと', `${bg(274, '#dcebee')}<path d="M160 0H320V274H160Z" fill="#f0e2c4"/>
      ${head(74, 74, .7, { mouth: 'open', top: '#6a98bd' })}${head(238, 66, .84, { mouth: 'open', style: 'spike', top: '#5f9f7f', topD: '#477d63', brow: line('M-26 -13q7 -4 14 -1M12 -14q7 -3 14 1', '#5a4334', 3.6) })}
      ${P('#c5dbe2', 'M0 144H160V274H0Z')}${P('#dfcda6', 'M160 144H320V274H160Z')}
      <path d="M74 118L46 160H102Z" fill="${WHITE}" opacity=".6"/><path d="M238 118L196 158H280Z" fill="${WHITE}" opacity=".6"/>
      <circle cx="74" cy="190" r="38" fill="#fbe3cb"/><circle cx="238" cy="195" r="51" fill="#fbe3cb"/><circle cx="74" cy="116" r="3.500" fill="#c9634e"/><circle cx="238" cy="117" r="4.500" fill="#c9634e"/>
      ${box(74, 191, .72, 4)}${box(238, 196, 1.18, 7)}
      ${line('M122 94q3 -9 6 0t6 0t6 0t6 0', '#c9634e', 3)}${line('M288 98q6 -10 12 0t12 0', '#c9634e', 4)}
      ${arrow(171, 194, 90, 34, '#e09d62', 8)}
      ${tag(46, 244, 'せいたい', 67, 194)}${tag(116, 158, 'のどの はこ', 84, 174, 11.5)}${tag(238, 258, 'せいたいが ながく あつく', 248, 210)}
      ${tag(284, 126, 'ひくく', null, null, 13)}${tag(140, 18, 'こえがわり', null, null, 14)}`);
  }

  // ---------- つるの ひとこえ ----------
  const reeds = (xs, y) => line(xs.map(([x, h, k]) => `M${x} ${y}Q${x + k / 3} ${y - h / 2} ${x + k} ${y - h}`).join(''), '#b99b5a', 2.4) + line(xs.map(([x, h, k]) => `M${x + k} ${y - h}l${k > 0 ? 3 : -3} -9`).join(''), '#d9bd84', 5);
  add('vcw-tsuru', '320 246', '「つるの ひとこえ」は、もとは ききての こころに しみこむ、ほかより すぐれた こえの こと', `${bg(246, '#f3dcc0')}${sun(46, 46, 17)}<path d="M0 118Q50 88 96 112T190 96T320 108V170H0Z" fill="#c9c3cf"/><path d="M0 140Q80 128 160 138T320 134V200H0Z" fill="#b6cbb8"/><path d="M0 168Q160 156 320 166V246H0Z" fill="#9dbfca"/><path d="M0 190Q90 178 170 194T320 188V246H0Z" fill="#b9a878"/>
    ${line('M20 178H60M210 176H250M280 181H306', '#cfe2e8', 2.4)}${reeds([[12, 60, 6], [22, 74, -5], [32, 56, 8]], 200)}
    ${shadow(98, 212, 34, 5)}${crane(98, 212, 1.85)}
    ${line('M178 72q9 13 0 26M194 64q14 21 0 42M210 57q18 28 0 56', '#c9634e', 5)}
    ${shadow(272, 216, 22, 4)}${person(272, 216, 2.05, { top: '#8f83bf', bottom: '#5a5f70', long: true, arm: `${line('M-6 -21.500L-8.600 -15L-1 -16.500M6 -21.500L8.600 -15L2 -17.500', '#7468a3', 3.4)}<circle cx="0" cy="-16.800" r="2.200" fill="#f3cfae"/>` })}
    <circle cx="272" cy="180" r="15" fill="#fff3c4" opacity=".55"/><path d="M272 191C258 182 260 171 267 171Q271 171 272 175Q273 171 277 171C284 171 286 182 272 191Z" fill="#de7a6a"/>
    ${tag(204, 28, 'すぐれた こえ', null, null, 14)}${tag(210, 232, 'こころに しみこむ', 266, 184)}`);

  // ---------- すずめの せんこえ ----------
  {
    const sp = (x, y, s, f = 1) => `<g transform="translate(${x} ${y}) scale(${f * s} ${s})">${line('M-2 10L-3 15M3 10L3 15', '#8a6449', 1.6)}${P('#6b4a35', 'M-9 2L-22 -2L-21 3L-8 8Z')}${P('#f6ead3', 'M-12 2C-12 -8 0 -12 8 -8C14 -2 12 11 0 11C-7 11 -12 8 -12 2Z')}${P('#a4714a', 'M-13 0C-10 -8 0 -9 3 -3C2 5 -8 7 -13 4Z')}${line('M-11 1L-1 1', '#5a3a26', 1.6)}<circle cx="7" cy="-9" r="7.500" fill="#fffdf8"/>${P('#a85c36', 'M-.5 -9C-1 -18 13 -19 14.500 -10Q7 -13 -.5 -9Z')}<circle cx="4" cy="-6.500" r="1.900" fill="#3f322b"/><circle cx="9" cy="-9.500" r="1.300" fill="${INK}"/>${P('#4a4543', 'M13.500 -11L20 -11L14 -8.500ZM13.500 -7.500L19 -5.500L13 -5.500Z')}</g>`;
    const cry = (x, y, r = 0) => at(x, y, 1, line('M0 -4l6 -3M1 0h7M0 4l6 3', '#e08a4a', 2.2), r);
    add('vcw-suzume', '320 240', '「すずめの せんこえ つるの ひとこえ」。すずめが いくら ないても、つるの ひとこえには かなわない', `${bg(240, '#cfe4ea')}${cloud(290, 34, .7)}<path d="M0 122Q70 104 150 116T320 104V170H0Z" fill="#b9d6a0"/><path d="M0 146Q160 134 320 146V240H0Z" fill="#dfc06f"/><path d="M0 190Q160 180 320 190V240H0Z" fill="#c9a653"/>
      ${line('M12 160l3 -9M50 164l3 -9M96 156l3 -9M150 164l3 -9M190 158l3 -9M300 160l3 -9M176 210l3 -10M20 222l3 -10M140 226l3 -10M306 214l3 -10', '#b08d3c', 2.4)}
      <path d="M0 92C40 88 90 96 142 84" stroke="#8a6449" stroke-width="6" fill="none" stroke-linecap="round"/>${line('M60 92L78 106', '#8a6449', 4)}
      ${sp(28, 75, 1.05)}${sp(90, 74, 1.05)}${sp(30, 150, 1.15)}${sp(92, 138, 1.05)}${sp(136, 166, 1.15)}${sp(46, 194, 1.25)}${sp(112, 204, 1.25)}
      ${[[53, 65], [115, 64], [57, 140], [117, 128], [163, 155], [76, 184], [142, 194]].map(([x, y]) => cry(x, y)).join('')}
      ${shadow(262, 216, 38, 5, .2)}${at(262, 216, 1, crane(0, 0, 1.75).replace('scale(1.75)', 'scale(-1.75 1.75)'))}
      ${line('M190 86q-10 14 0 28M176 78q-15 22 0 44M162 70q-20 30 0 60', '#c9634e', 6)}
      ${tag(72, 28, 'ちゅんちゅん', null, null, 14)}${tag(216, 34, 'ひとこえ', null, null, 17)}
      ${tag(180, 226, 'すずめ')}${tag(294, 116, 'つる')}`);
  }

  // ---------- vox ----------
  add('vcw-vox', '320 240', 'えいごの ボイスは ラテンごの ウォクス（こえ）から。ウォカーレ（よぶ）と なかま', `${bg(240, '#dcebee')}${cloud(44, 24, .7)}${cloud(272, 28, .8)}<path d="M0 132Q80 116 160 128T320 120V240H0Z" fill="#b9d6a0"/><path d="M0 158Q80 142 160 152T320 146V178Q240 176 160 184T0 190Z" fill="#e5d3a8"/><path d="M0 200Q160 188 320 196V240H0Z" fill="#a8c98e"/>
    ${shadow(54, 150, 44, 5)}<path d="M14 58L54 40L94 58Z" fill="#e6dfd0"/><path d="M18 58H90V66H18Z" fill="#cfc6b2"/><path d="M22 66H32V142H22ZM76 66H86V142H76Z" fill="#f0eadc"/><path d="M28 66H32V142H28ZM82 66H86V142H82Z" fill="#cfc6b2"/><path d="M32 72H76V142H32Z" fill="#ddd3bd"/><path d="M12 142H96V151H12Z" fill="#cfc6b2"/>${T(54, 113, 'vox', 20, '#5a4a38', 'middle', 700)}
    ${shadow(164, 150, 36, 5)}<path d="M134 70Q164 62 194 70V140Q164 148 134 140Z" fill="#efdcae"/><path d="M182 67Q190 68 194 70V140Q188 142 182 143Z" fill="#d9c08a"/><path d="M128 62H200Q205 67 200 74H128Q123 67 128 62ZM128 137H200Q205 143 200 150H128Q123 143 128 137Z" fill="#c99f62"/>${T(161, 113, 'voiz', 20, '#5a4a38', 'middle', 700)}
    ${shadow(272, 150, 40, 5)}<path d="M272 74Q252 62 230 68V142Q252 136 272 148Q292 136 314 142V68Q292 62 272 74Z" fill="#4f7fa8"/><path d="M272 72Q252 60 234 65V137Q254 132 272 143Z" fill="#fffaf0"/><path d="M272 72Q292 60 310 65V137Q290 132 272 143Z" fill="#efe6d2"/>${T(272, 111, 'voice', 20, '#3a5f80', 'middle', 700)}
    ${arrow(122, 108, 90, 20, '#e08a4a', 7)}${arrow(225, 108, 90, 20, '#e08a4a', 7)}
    ${tag(66, 172, 'ラテンごの「こえ」', null, null, 11.5)}${tag(256, 172, 'えいごの「こえ」', null, null, 11.5)}
    ${person(34, 236, 1.05, { top: '#c9634e', arm: `${line('M-6 -21L-11 -28M6 -21L11 -28', '#c9634e', 3.6)}<circle cx="-11" cy="-29" r="2" fill="#f3cfae"/><circle cx="11" cy="-29" r="2" fill="#f3cfae"/>`, mouth: 'M-2 -27.800Q0 -23 2 -27.800Z' })}${line('M50 206l8 -4M51 211h9M50 216l8 4', '#e08a4a', 3)}
    ${tag(192, 214, 'ウォカーレ（よぶ）と なかま', null, null, 13)}`);

  // ---------- みてみよう：こわいろ ----------
  add('vcw-look', '320 240', 'みてみよう。かぞくの こえを ろくおんして、こわいろを まねして くらべる', `${bg(240, '#f3e6d6')}<rect x="124" y="60" width="72" height="62" rx="4" fill="${WHITE}"/><rect x="129" y="65" width="62" height="52" fill="#cde2e8"/><path d="M160 65V117M129 91H191" stroke="${WHITE}" stroke-width="3"/>
    ${head(66, 118, .92, { hair: 'k', mouth: 'open', top: '#5f9f7f', topD: '#477d63', brow: line('M-27 -13q8 -5 15 -1M12 -14q7 -4 15 1', '#3f3834', 4) })}${head(256, 136, .78, { hair: 'c', style: 'bob', eye: 'shut', mouth: 'open', top: '#e5b844', topD: '#c99a35' })}
    <path d="M0 196H320V240H0Z" fill="#b0835a"/><path d="M0 192H320V199H0Z" fill="#c9a27c"/>
    ${shadow(158, 194, 24, 4)}${phone(158, 168, .92)}
    ${line('M120 134q4 -10 8 0t8 0', '#477d63', 4)}${line('M202 138q-4 -8 -8 0t-8 0', '#c99a35', 4)}
    ${bubble(14, 8, 92, 32, 84, 58, 70, 36)}${T(60, 30, 'おはよう', 17, '#477d63', 'middle', 700)}${bubble(212, 26, 92, 30, 244, 80, 252, 52)}${T(258, 47, 'おはよう', 15, '#b07f1e', 'middle', 700)}
    ${tag(160, 91, 'ろくおん', 158, 152)}${tag(160, 220, 'まねして くらべよう', null, null, 13)}`);
  // ---------- ゆびの 部品 ----------
  const SKN = '#f3cfae', SKD = '#e6b58e', SKL = '#fbe3cb', CR = '#c98b66', BO = '#fffaf0', BD = '#d8cba4';
  // みぎての てのひら（ゆびは 上、おやゆびは 右）。原点は てくび。ゆび = [つけねの かんせつ, さき]
  const FG = [[-29, -62, -45, -118], [-11, -70, -17, -143], [8, -72, 10, -152], [27, -66, 39, -136]], TH = [[17, -16], [40, -44], [55, -62], [67, -78]];
  const on = ([x1, y1, x2, y2], t) => [f1(x1 + (x2 - x1) * t), f1(y1 + (y2 - y1) * t)];
  const seg = l => l.map(([a, b, c, d]) => `M${f1(a)} ${f1(b)}L${f1(c)} ${f1(d)}`).join('');
  // しわ：まじわる 短い線
  const cross = (f, t, w) => { const [x, y] = on(f, t), a = Math.atan2(f[3] - f[1], f[2] - f[0]) + Math.PI / 2, u = Math.cos(a) * w, v = Math.sin(a) * w; return [x - u, y - v, x + u, y + v]; };
  const THF = [...TH[1], ...TH[3]];
  const palm = (o = {}) => {
    const { arm = 30, creases = false, lines = true, cr = CR, fg = FG, th = TH, a = SKN, d = SKD, mid = '' } = o, thd = `M${th.map(p => p.join(' ')).join('L')}`;
    return `<path d="M-26 -14L-24 ${arm}H27L28 -14Z" fill="${d}"/><path d="M-26 -14L-24 ${arm}H16L18 -14Z" fill="${a}"/>${line(thd, d, 22)}${line(seg(fg), d, 19)}${line(seg(fg), a, 16, ' transform="translate(-1 0)"')}${line(thd, a, 18, ' transform="translate(-1.500 -.5)"')}<path d="M-39 -66C-42 -36 -34 -8 -26 2Q0 8 28 0C38 -14 44 -40 37 -70C20 -86 -22 -84 -39 -66Z" fill="${a}"/><path d="M37 -70C44 -40 38 -14 28 0Q8 6 -10 4C14 0 30 -30 27 -78Q33 -75 37 -70Z" fill="${d}" opacity=".55"/>${lines ? line('M36 -54C18 -52 4 -34 4 -2M35 -56C14 -52 -10 -42 -27 -30M-38 -50C-20 -44 6 -50 16 -72', cr, 1.8, ' opacity=".7"') : ''}${creases ? line(seg(fg.flatMap(f => [.4, .7].map(t => cross(f, t, 6))).concat([cross([...th[1], ...th[3]], .55, 7)])), cr, 2.2) : ''}${mid}`;
  };
  // ほね：まんなかが ほそく、りょうはしが ふくらむ。l = [x1,y1,x2,y2]…
  const bones = (l, w = 6, c = BO, d = BD) => { const e = l.map(([a, b, c1, d1]) => `M${f1(a)} ${f1(b)}h.1M${f1(c1)} ${f1(d1)}h.1`).join(''), m = seg(l); return `<g transform="translate(1.200 1)">${line(m, d, w * .75)}${line(e, d, w * 1.25)}</g>${line(m, c, w * .7)}${line(e, c, w * 1.15)}`; };
  const cut = (f, a, b) => [...on(f, a), ...on(f, b)];
  const fingerBones = FG.flatMap(f => [cut(f, .06, .38), cut(f, .49, .67), cut(f, .78, .98)]);
  const thumbBones = [cut([...TH[1], ...TH[2]], .2, .8), cut([...TH[2], ...TH[3]], .22, 1)];
  const metas = FG.map(([x, y], i) => [[-17, -20], [-5, -22], [5, -23], [15, -24]][i].concat([f1(x - (x > 0 ? 1 : -1)), y + 7]));
  const thumbMeta = [22, -20, 37, -39];
  const carpals = [[-18, -9], [-7, -11], [4, -12], [15, -11], [-15, 1], [-5, 0], [6, -1], [16, 0]];
  const carp = (c = BO, d = BD) => line(carpals.map(([x, y]) => `M${x + 1} ${y + 1}h.1`).join(''), d, 10.5) + line(carpals.map(([x, y]) => `M${x} ${y}h.1`).join(''), c, 9.5);

  // よこから みた ゆび。つけね (x, y)、むき a（度、0 = 右）から おれまがる。l は ふしの 長さ
  const pose = (x, y, a, bend, l) => { const p = [[x, y]]; let r = a; l.forEach((n, i) => { r += i ? bend[i - 1] : 0; const [u, v] = p[p.length - 1]; p.push([f1(u + Math.cos(r / 57.296) * n), f1(v + Math.sin(r / 57.296) * n)]); }); return p; };
  const poly = p => `M${p.map(q => q.join(' ')).join('L')}`;
  const sideFinger = (p, w = 26, o = {}) => {
    const { bone = true, nail = 1, bw = w * .3, pre = '' } = o, n = p.length, [x1, y1] = p[n - 2], [x2, y2] = p[n - 1], a = Math.atan2(y2 - y1, x2 - x1) * 57.296, PP = poly(pre ? [pre, ...p] : p);
    return `${line(PP, SKD, w)}${line(PP, SKN, w * .8, ` transform="translate(0 ${f1(-w * .08)})"`)}<g transform="translate(${x2} ${y2}) rotate(${f1(a)}) scale(1 ${nail})"><path d="M${f1(-w * .42)} ${f1(-w * .47)}Q${f1(w * .1)} ${f1(-w * .56)} ${f1(w * .36)} ${f1(-w * .2)}Q${f1(w * .1)} ${f1(-w * .3)} ${f1(-w * .42)} ${f1(-w * .34)}Z" fill="#f0a9a0"/></g>${bone ? bones(p.slice(1).map((q, i) => { const f = [...p[i], ...q], k = bw * .8 / Math.hypot(q[0] - p[i][0], q[1] - p[i][1]); return cut(f, i ? k : 0, i === n - 2 ? 1 : 1 - k); }), bw) : ''}`;
  };
  const ring = (x, y, r, c = '#c9634e', w = 3) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;

  const two = (cx, cy, a, b, [x, y], w = 118) => `<g class="lb"><path d="M${cx} ${cy}L${x} ${y}" stroke="${INK}" stroke-width="1.3"/><circle cx="${x}" cy="${y}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/><rect x="${cx - w / 2}" y="${cy - 19}" width="${w}" height="38" rx="12" fill="${WHITE}"/>${T(cx, cy - 3, a, 13)}${T(cx, cy + 13, b, 11.5)}</g>`;
  // ---------- てのほね ----------
  add('fb-bones', '320 264', 'かたての ほねは 27こ。ゆびの ほねは 14こで、おやゆびは 2つ、ほかの ゆびは 3つずつ', `${bg(264, '#c5d3d6')}<rect x="10" y="10" width="300" height="244" rx="12" fill="#eef3f2"/><rect x="18" y="18" width="284" height="228" rx="6" fill="#2f4a5e"/><path d="M18 24Q18 18 24 18H296Q302 18 302 24V60Q160 90 18 60Z" fill="#3b5a70"/>
    ${at(172, 214, 1.18, palm({ arm: 27, lines: false, a: '#5d8399', d: '#4d7288' }) + bones(metas, 6.5, '#dfe9ea', '#a9bfc8') + bones([thumbMeta], 6.5, '#dfe9ea', '#a9bfc8') + carp('#dfe9ea', '#a9bfc8') + bones(fingerBones, 6.5, '#fff3c4', '#d9b95e') + bones(thumbBones, 7, '#f7b48a', '#c97f52'))}
    ${two(66, 42, 'ほかの ゆび', '3つずつ', [153, 67], 84)}${two(268, 74, 'おやゆび', '2つ', [244, 131], 66)}
    <g class="lb">${T(68, 176, 'ゆびの ほね', 13, '#fff3c4')}${T(68, 199, '14こ', 20, '#fff3c4', 'middle', 700)}${T(262, 190, 'かたてで', 13, WHITE)}${T(262, 213, '27こ', 20, WHITE, 'middle', 700)}</g>`);

  // ---------- かんせつの なまえ ----------
  {
    const X = 104, Y = 226, S = 1.28, pt = (f, t) => { const [x, y] = on(f, t); return [f1(X + x * S), f1(Y + y * S)]; };
    const dots = (t, c) => FG.map(f => { const [x, y] = pt(f, t); return `<circle cx="${x}" cy="${y}" r="7" fill="${c}" opacity=".85"/>`; }).join('');
    const d1 = pt(FG[3], .72), d2 = pt(FG[3], .42), ip = pt(THF, .55);
    add('fb-joints', '320 262', 'ゆびさきに ちかい かんせつが だい1かんせつ、つぎが だい2かんせつ。おやゆびは ほねが ひとつ すくないので、ゆびさきの かんせつは ひとつだけ', `${bg(262, '#d9b98f')}<path d="M0 62H320M0 128H320M0 196H320" stroke="#c9a578" stroke-width="2.500"/><path d="M0 0H210L150 262H0Z" fill="#e6caa3" opacity=".5"/>
      <g opacity=".14" transform="translate(${X + 5} ${Y + 5}) scale(${S})">${line(seg(FG) + `M${TH.map(p => p.join(' ')).join('L')}`, '#2a2924', 19)}</g>${at(X, Y, S, palm({ arm: 40, creases: true }))}
      ${dots(.7, '#e08a4a')}${dots(.4, '#6a98bd')}<circle cx="${ip[0]}" cy="${ip[1]}" r="7.500" fill="#5f9f7f" opacity=".9"/>
      ${two(251, 36, 'だい1かんせつ', '（ディーアイピー）', d1)}${two(251, 90, 'だい2かんせつ', '（ピーアイピー）', d2)}${two(247, 214, 'おやゆびは 1つ', 'アイピー かんせつ', ip)}`);
  }

  // ---------- ほねと かんせつの かず ----------
  {
    const a = pose(24, 62, 6, [22, 26], [62, 42, 30]), b = pose(24, 172, 4, [30], [66, 44]);
    add('fb-joints-table', '320 236', 'おやゆびは ほね 2つで まがる かんせつは ゆびさきの 1つ。ひとさしゆびから こゆびは ほね 3つで、だい1と だい2の 2つ', `${bg(236, '#dcebee')}<path d="M0 118H320V236H0Z" fill="#f0e2c4"/>
      <path d="M0 104H320V118H0Z" fill="#b9d3da"/><path d="M0 222H320V236H0Z" fill="#dcc296"/>
      ${sideFinger(a, 30, { pre: [-4, 60] })}
      ${[a[1], a[2]].map(p => ring(p[0], p[1], 11)).join('')}
      ${sideFinger(b, 34, { pre: [-4, 171] })}${ring(b[1][0], b[1][1], 12)}
      ${tag(88, 18, 'ひとさしゆび〜こゆび', null, null, 13)}${T(236, 48, 'ほね 3つ', 17, '', 'middle', 700)}${T(236, 72, 'かんせつ 2つ', 17, '#a34a38', 'middle', 700)}${tag(232, 96, 'だい1と だい2')}
      ${tag(50, 136, 'おやゆび', null, null, 13)}${T(236, 164, 'ほね 2つ', 17, '', 'middle', 700)}${T(236, 188, 'かんせつ 1つ', 17, '#a34a38', 'middle', 700)}${tag(232, 211, 'ゆびさきの 1つ')}`);
  }

  // ---------- うでの きんにく ----------
  add('fb-forearm', '320 232', 'てを にぎる つよい ちからを だす きんにくは、ゆびの なかでは なく、ひじから てくびまでの うで（ぜんわん）に ある', `${room(232, 192, '#e2ecdc', '#d8bd97')}<path d="M0 158H320V170H0Z" fill="#c9a27c"/><path d="M0 170H320V178H0Z" fill="#a9805a"/><path d="M30 178H44V232H30ZM276 178H290V232H276Z" fill="#a9805a"/>
    ${line('M44 -10L46 120', '#4f7b9e', 52)}${line('M41 -10L43 116', '#6a98bd', 42)}
    <path d="M22 92C18 128 24 158 56 158C110 160 160 152 204 148V112C160 104 110 92 72 92Z" fill="${SKD}"/><path d="M22 92C18 120 24 146 56 148C110 150 160 146 204 142V112C160 104 110 92 72 92Z" fill="${SKN}"/><path d="M18 90Q44 100 72 88V104Q44 112 19 104Z" fill="#4f7b9e"/>
    <path d="M58 124C74 102 122 104 158 120L200 125V131L158 134C122 150 74 148 58 124Z" fill="#c9634e"/><path d="M58 124C74 102 122 104 158 120L200 125V127L158 124C120 112 78 112 58 124Z" fill="#de8a76"/>${line('M70 124Q110 114 156 126M74 132Q112 138 152 130', '#e8a596', 2.4)}${line('M160 127H214', '#fbf0cf', 5)}
    <circle cx="238" cy="104" r="23" fill="#e5b844"/><circle cx="231" cy="96" r="10" fill="#f2d47e"/>
    <path d="M198 110C206 104 214 108 222 116L250 128C262 132 262 148 250 152C236 158 214 156 200 150Z" fill="${SKD}"/>
    ${[[234, 78, 256, 88, 262, 104], [240, 142, 262, 128, 266, 112]].map(() => '').join('')}
    ${line('M212 122C214 98 224 82 240 80', SKD, 17)}${line('M211 121C213 97 223 81 239 79', SKN, 13)}
    ${line('M222 142Q258 146 262 118M222 132Q246 134 250 108', SKD, 15)}${line('M221 141Q256 144 260 118M221 131Q244 132 248 108', SKN, 11.5)}<path d="M200 114C208 112 216 118 226 126V148C216 152 208 150 200 146Z" fill="${SKN}"/>
    ${tag(238, 24, 'つよい きんにくは ない')}${tag(268, 50, 'ゆびの なか', 260, 116)}
    ${tag(130, 78, 'ここに きんにく', 112, 118, 13)}${tag(110, 206, 'うで（ぜんわん）', null, null, 13)}
    <path d="M30 186H200M30 181v10M200 181v10" stroke="${INK}" stroke-width="1.600"/>${tag(26, 212, 'ひじ', 28, 146)}${tag(210, 206, 'てくび', 203, 143)}`);

  // ---------- けんを ひく ----------
  {
    const a = pose(112, 48, 0, [0, 0], [52, 34, 26]), b = pose(112, 148, 8, [38, 36], [52, 34, 26]);
    const tend = p => { const off = p.map((q, i) => { const u = p[Math.max(0, i - 1)], v = p[Math.min(p.length - 1, i + 1)], L = Math.hypot(v[0] - u[0], v[1] - u[1]); return [f1(q[0] - (v[1] - u[1]) / L * 8.5), f1(q[1] + (v[0] - u[0]) / L * 8.5)]; }); return off; };
    const ten = (x, y, p) => { const q = tend(p); q[3] = [f1(q[2][0] + (q[3][0] - q[2][0]) * .7), f1(q[2][1] + (q[3][1] - q[2][1]) * .7)]; const d = `M${x} ${y}L${poly(q).slice(1)}`; return line(d, '#a87f28', 5) + line(d, '#f2d47e', 3); };
    const palmS = (y) => `<path d="M0 ${y - 22}H96Q114 ${y - 20} 116 ${y - 14}V${y + 14}Q114 ${y + 22} 96 ${y + 24}H0Z" fill="${SKD}"/><path d="M0 ${y - 22}H96Q114 ${y - 20} 116 ${y - 14}V${y + 10}Q110 ${y + 15} 96 ${y + 16}H0Z" fill="${SKN}"/>`;
    add('fb-tendon-pull', '320 236', 'うでの きんにくが ちぢむと、けんが ひかれて ゆびが まがる。あやつりにんぎょうの いとを ひくのに ちかい', `${bg(236, '#dcebee')}<path d="M0 104H238V236H0Z" fill="#c9dfe4"/><path d="M238 0H320V236H238Z" fill="#8a3f38"/><path d="M238 0H248Q256 90 244 200H238ZM320 0H310Q302 90 314 200H320Z" fill="#a9544a"/><path d="M238 196H320V236H238Z" fill="#c9a27c"/><path d="M238 196H320V202H238Z" fill="#dcbd97"/>
      ${palmS(48)}${sideFinger(a, 24, { pre: [90, 48] })}${ten(76, 58, a)}<path d="M4 58C14 50 66 50 80 57V60C66 67 14 67 4 58Z" fill="#c9634e"/><path d="M4 58C14 50 66 50 80 57C60 55 24 54 4 58Z" fill="#de8a76"/>
      ${palmS(150)}${sideFinger(b, 24, { pre: [90, 145] })}${ten(54, 160, b)}<path d="M4 159C10 142 46 142 56 157V162C46 176 10 176 4 159Z" fill="#c9634e"/><path d="M4 159C10 142 46 142 56 157C40 149 18 149 4 159Z" fill="#de8a76"/>
      ${arrow(16, 188, 270, 38, '#e08a4a', 8)}
      ${tag(66, 16, 'のびた きんにく', 40, 56)}${tag(36, 116, 'ちぢむ', 30, 154, 13)}${tag(180, 88, 'けん', 150, 57)}
      ${tag(118, 218, 'ゆびが まがる', null, null, 14)}
      ${line('M262 54L294 44M278 49V74', '#d3a94a', 4)}<path d="M264 54L262 116M293 45L300 98M278 70V92" stroke="#f3e6d6" stroke-width="1.400"/>
      ${person(279, 202, 2.2, { top: '#5f9f7f', bottom: '#4f6f8c', arm: `${line('M-6 -21.500L-8.300 -38M6 -21.500L10 -46', '#5f9f7f', 3.4).replace('M-6 -21.500L-8.300 -38M6 -21.500L10 -46', 'M-6 -21L-10 -30M6 -21L11 -32')}<path d="M-10 -31L-7.700 -39M11 -33L9.500 -47" stroke="#f3e6d6" stroke-width=".7"/><circle cx="-10" cy="-31" r="2" fill="${SKN}"/><circle cx="11" cy="-33" r="2" fill="${SKN}"/>` })}
      <g class="lb"><rect x="241" y="6" width="76" height="36" rx="12" fill="${WHITE}"/>${T(279, 21, 'あやつり', 12)}${T(279, 36, 'にんぎょう', 12)}</g>${T(279, 224, 'いとを ひく', 12.5)}`);
  }

  // ---------- まげる けんは 2ほん ----------
  {
    const p = pose(46, 82, 0, [0, 0], [104, 68, 54]), q = pose(196, 184, -6, [82, -4], [44, 30, 22]);
    add('fb-two-tendons', '320 246', 'ひとさしゆびから こゆびには、まげる けんが 2ほん ある。ゆびさきの だい1かんせつを まげる けんと、だい2かんせつを まげる けん', `${bg(246, '#e2ecdc')}<path d="M0 158H320V246H0Z" fill="#c8dabd"/>
      ${sideFinger(p, 58, { bw: 15, pre: [-10, 82] })}
      ${line('M0 99H258', '#3f6f97', 6.5)}${line('M0 98.500H258', '#8fc0dc', 3.6)}${line('M0 106H146Q164 106 176 90', '#a87f28', 6.5)}${line('M0 105.500H146Q163 105 175 90', '#f2d47e', 3.6)}
      ${ring(150, 82, 14)}${ring(218, 82, 14)}
      ${tag(160, 18, 'まげる けんは 2ほん', null, null, 14)}${tag(72, 42, 'だい2かんせつ', 143, 71)}${tag(236, 42, 'だい1かんせつ', 219, 69)}
      ${tag(90, 134, 'だい2かんせつを まげる けん', 118, 106, 11.5)}${tag(248, 134, 'ゆびさきまで のびる', 240, 99, 11.5)}
      ${sideFinger(q, 26, { bw: 7, pre: [158, 188] })}
      <g class="lb"><rect x="8" y="172" width="122" height="54" rx="13" fill="${WHITE}"/>${T(69, 189, 'だい2かんせつだけ', 12)}${T(69, 204, 'まげる ことも', 12)}${T(69, 219, 'できる', 12)}</g>`);
  }

  // ---------- 1ぽんだけ うごかす ----------
  {
    const G = '#5f9f7f', O = '#e08a4a', X = 112, Y = 214, S = 1.18;
    const cap = ([x1, y1, x2, y2], c, d) => { const a = Math.atan2(y2 - y1, x2 - x1) * 57.296 + 90; return `<g transform="translate(${x2} ${y2}) rotate(${f1(a)})"><path d="M-11 12V-1C-11 -14 11 -14 11 -1V12Z" fill="${c}"/><path d="M5 -10C9 -8 11 -5 11 -1V12H4Z" fill="${d}"/><path d="M-12 9H12V14H-12Z" fill="${WHITE}"/><circle cx="-3.500" cy="1" r="1.300" fill="${INK}"/><circle cx="3.500" cy="1" r="1.300" fill="${INK}"/></g>`; };
    const fg = FG.map((f, i) => i === 1 ? [-11, -70, -13, -112] : f), caps = [[G, '#477d63'], [O, '#b8693a'], [O, '#b8693a'], [G, '#477d63']];
    add('fx-independence', '320 258', '1ぽんの ゆびだけ うごかそうと しても、ほかの ゆびも すこし うごいて しまう。おやゆび・ひとさしゆび・こゆびは うごかしやすく、なかゆびと くすりゆびは うごかしにくい', `${bg(258, '#f0e2c4')}<circle cx="112" cy="126" r="118" fill="#f7eed8"/><path d="M0 238H320V258H0Z" fill="#d8bd97"/>
      ${at(X, Y, S, `${line(seg([FG[0], FG[2]].map(([a, b, c, d], i) => [a, b, c + [6, -8][i], d + 5])), SKD, 18, ' opacity=".55"')}${palm({ fg, arm: 24 })}${fg.map((f, i) => cap(f, ...caps[i])).join('')}${cap([...TH[2], ...TH[3]], G, '#477d63')}`)}
      ${arrow(93, 60, 180, 30, '#c9634e', 8)}${line('M42 58q-7 5 -8 13M35 49q-10 6 -13 18M137 20q8 2 12 9M138 9q12 3 19 13', '#c9634e', 3)}
      ${tag(62, 16, 'くすりゆびだけ…')}${tag(248, 36, 'ほかも すこし うごく', 150, 27, 11.5)}
      <circle cx="206" cy="176" r="8" fill="${G}"/>${T(219, 181, 'うごかしやすい', 12, '', 'start')}<circle cx="206" cy="204" r="8" fill="${O}"/>${T(219, 209, 'うごかしにくい', 12, '', 'start')}`);
  }
  // ---------- さわった ことを かんじる てん ----------
  {
    // n こを 1へん w の しかくに むらなく ちらす（かずは ほんとうの 数）
    const scat = (n, x, y, w) => { let d = '', px = 0, py = 0; for (let i = 1; i <= n; i++) { const a = f1(x + (i * .7549 % 1) * w), b = f1(y + (i * .5698 % 1) * w); d += i === 1 ? `M${a} ${b}h.1` : `m${f1(a - px)} ${f1(b - py)}h.1`; px = f1(a + .1); py = b; } return line(d, '#a8503f', 3.4); };
    const sq = (x, n) => `<rect x="${x + 3}" y="39" width="106" height="106" rx="9" fill="#2a2924" opacity=".13"/><rect x="${x}" y="36" width="106" height="106" rx="9" fill="${WHITE}"/><rect x="${x + 4}" y="40" width="98" height="98" rx="6" fill="#f7d9bd"/>${scat(n, x + 8, 44, 90)}`;
    add('fb-receptors', '320 286', 'ふれた ことを かんじる しんけいの さきは、ゆびさきでは 1へいほうセンチに やく 241、てのひらでは やく 58。ゆびさきは やく 4ばい こみあって いる', `${bg(286, '#dcebee')}<path d="M0 188Q160 176 320 188V286H0Z" fill="#c5dbe2"/>
      <path d="M119 182L16 142H122ZM182 212L198 142H304Z" fill="${WHITE}" opacity=".6"/>
      <g transform="translate(228 218) rotate(-90) scale(.8)">${palm({ arm: 130 })}</g>
      <rect x="113" y="181" width="11" height="11" rx="2" fill="#f7d9bd" stroke="#a8503f" stroke-width="2"/><rect x="177" y="211" width="11" height="11" rx="2" fill="#f7d9bd" stroke="#a8503f" stroke-width="2"/>
      ${sq(16, 241)}${sq(198, 58)}
      ${tag(69, 20, 'ゆびさき', null, null, 13)}${tag(251, 20, 'てのひら', null, null, 13)}
      ${T(69, 164, 'やく 241', 18, '#a34a38', 'middle', 700)}${T(251, 164, 'やく 58', 18, '#a34a38', 'middle', 700)}
      ${T(160, 82, 'やく', 12)}${T(160, 101, '4ばい', 17, '#a34a38', 'middle', 700)}${tag(160, 271, '1へいほうセンチ あたりの かず', null, null, 12)}`);
  }

  // ---------- 2てん ----------
  {
    // 1ミリ = 2.6。ゆびさき 2.5ミリ、うで 37.5ミリを おなじ ものさしで かく
    const pins = (x, y, g, h) => `${line(`M${f1(x)} ${y - h}L${f1(x - g / 2)} ${y}M${f1(x)} ${y - h}L${f1(x + g / 2)} ${y}`, '#7f8c91', 3)}${line(`M${f1(x - .8)} ${y - h}L${f1(x - g / 2 - .4)} ${y - 4}`, '#cfd6da', 1.2)}<path d="M${x - 5} ${y - h - 20}h10v20q-5 7 -10 0z" fill="#c9634e"/><path d="M${x + 1} ${y - h - 20}h4v20l-4 3z" fill="#a34a38"/><circle cx="${f1(x - g / 2)}" cy="${y}" r="2.400" fill="${INK}"/><circle cx="${f1(x + g / 2)}" cy="${y}" r="2.400" fill="${INK}"/>`;
    add('fb-two-point', '320 236', '2ほんの はりで ふれて 2てんと わかる いちばん みじかい まは、ゆびさきで 2〜3ミリ、うでで 35〜40ミリ', `${bg(236, '#d9e6dc')}<path d="M0 116H320V236H0Z" fill="#d8bd97"/><path d="M0 116H320V123H0Z" fill="#c9a27c"/>
      <path d="M44 240V150C44 126 55 118 67 118S90 126 90 150V240Z" fill="${SKD}"/><path d="M44 240V150C44 126 55 118 67 118S84 126 84 150V240Z" fill="${SKN}"/>${line('M57 146Q58 134 67 134T77 146M52 156Q52 128 67 126M62 152Q62 142 67 142T72 152M52 178Q67 184 80 178', CR, 1.6, ' opacity=".6"')}
      <path d="M118 0H320V236H118Z" fill="#c9dfe4"/><path d="M118 130Q220 124 320 114V206Q220 202 118 190Z" fill="${SKD}"/><path d="M118 130Q220 124 320 114V192Q220 190 118 180Z" fill="${SKN}"/><path d="M116 0H120V236H116Z" fill="${WHITE}"/>
      ${pins(67, 152, 6.5, 70)}${pins(230, 156, 97.5, 74)}
      <path d="M181.300 166v8M278.700 166v8M181.300 170H278.700" stroke="${INK}" stroke-width="1.600"/>
      ${tag(67, 24, 'ゆびさき', null, null, 13)}${T(67, 50, '2〜3ミリ', 16, '#a34a38', 'middle', 700)}${tag(180, 24, 'うで', null, null, 13)}${T(260, 30, '35〜40ミリ', 16, '#a34a38', 'middle', 700)}
      ${tag(212, 220, 'これより ちかいと 1てん', null, null, 12)}`);
  }

  // ---------- おやゆびの つけねの おく ----------
  {
    const th2 = [[17, -16], [32, -50], [34, -72], [30, -92]];
    add('fb-thumb-cm', '320 262', 'おやゆびの つけねの おく、てくびに ちかい ところの かんせつ（シーエム かんせつ）は、おやゆびが ほかの ゆびと むきあえるように おおきく うごく', `${bg(262, '#e2ecdc')}<circle cx="118" cy="136" r="120" fill="#eef3e6"/><path d="M0 246H320V262H0Z" fill="#c8dabd"/>
      ${at(112, 222, 1.3, palm({ arm: 24, lines: false }) + bones(fingerBones, 5.5) + bones(metas, 5.5) + carp() + `<g opacity=".75">${line(`M${th2.map(p => p.join(' ')).join('L')}`, SKD, 20)}${line(`M${th2.map(p => p.join(' ')).join('L')}`, SKL, 16.5)}</g>` + bones([thumbMeta, ...thumbBones], 7, '#e58a52', '#b8623a') + ring(18.5, -16, 11, '#c9634e', 3.4))}
      ${line('M170 88C190 88 204 100 208 114', '#e08a4a', 5)}<path d="M160 88l13 -8v16zM211 126l-11 -11l15 -4z" fill="#e08a4a"/>
      ${tag(246, 70, 'おおきく うごく', 200, 99, 13)}${two(248, 200, 'シーエム', 'かんせつ', [150, 201], 78)}${tag(262, 150, 'おやゆび', 192, 136)}`);
  }

  // ---------- つまむ ----------
  add('fb-pinch', '320 226', 'ちいさな ものを つまむ とき、おやゆびの さきと ほかの ゆびの さきが むかいあう', `${bg(226, '#f3e6d6')}<path d="M0 156H320V226H0Z" fill="#c9a27c"/><path d="M0 152H320V159H0Z" fill="#dcbd97"/>
    ${shadow(74, 204, 54, 6)}<path d="M20 172H128C126 194 108 206 74 206S22 194 20 172Z" fill="#6a98bd"/><path d="M96 172H128C126 194 108 206 74 206C92 198 98 188 96 172Z" fill="#4f7b9e"/><ellipse cx="74" cy="172" rx="54" ry="9" fill="#8fb8d4"/><path d="${[[42, 171], [56, 174], [70, 172], [84, 175], [98, 172], [110, 171], [62, 168], [78, 167], [92, 167]].map(([x, y]) => `M${x} ${y}h.1`).join('')}" stroke="#7a9c4c" stroke-width="12" stroke-linecap="round"/><path d="${[[40, 169], [60, 166], [76, 165], [90, 165], [96, 169]].map(([x, y]) => `M${x} ${y}h.1`).join('')}" stroke="#a8c97a" stroke-width="4" stroke-linecap="round"/>
    <path d="M250 62C284 52 304 58 326 62V150C300 156 270 156 246 144Z" fill="${SKD}"/><path d="M304 52H324V162H300Q296 106 304 52Z" fill="#c99a35"/><path d="M310 52H324V150H307Q303 100 310 52Z" fill="#e5b844"/>
    ${line('M262 122L226 130L206 146', SKD, 27)}${line('M264 104L220 108L196 130', '#d9a27f', 27)}${line('M264 96L214 98L188 118', SKD, 27)}${line('M264 94L214 95L189 114', '#eec4a0', 21)}
    ${line('M268 74L212 54L170 66L148 92', SKD, 29)}${line('M267 71L211 51L168 63L146 89', SKN, 23)}
    ${line('M264 134L214 146L178 138L156 124', SKD, 31)}${line('M263 131L214 142L179 134L156 121', SKN, 24)}<path d="M240 70C262 62 286 66 300 78V134C284 146 262 144 246 136C254 116 250 92 240 70Z" fill="${SKN}"/>
    <path d="M150 131Q160 143 176 147Q172 137 158 129Z" fill="#f0a9a0"/><path d="M134 84Q138 70 152 62Q148 76 140 87Z" fill="#f0a9a0"/>
    <circle cx="143" cy="107" r="9" fill="#7a9c4c"/><circle cx="140" cy="104" r="3.800" fill="#a8c97a"/>
    ${tag(92, 34, 'ひとさしゆび', 156, 74)}${tag(200, 188, 'おやゆび', 184, 138)}${two(64, 112, 'さきと さきで', 'はさむ', [136, 107], 98)}`);

  // ---------- おなかの なかの あかちゃん ----------
  const chubby = { fg: [[-29, -58, -42, -100], [-10, -66, -15, -118], [9, -67, 11, -122], [28, -61, 38, -110]], th: [[17, -16], [40, -42], [54, -56], [62, -66]], a: '#f8cdb8', d: '#eba993', cr: '#b9685a', arm: 30 };
  const okNg = (x, y, ok) => `<circle cx="${x}" cy="${y}" r="11" fill="${ok ? '#5f9f7f' : '#c9634e'}"/>${line(ok ? `M${x - 5} ${y}l4 4l7 -8` : `M${x - 4} ${y - 4}l8 8m0 -8l-8 8`, WHITE, 3)}`;
  add('fb-creases-womb', '320 246', 'ゆびの かんせつの しわは、よく まげるから できた おりめと おもわれがち。おなかの なかの あかちゃんで しらべると、まげる うごきとは かんけいなく できるようだった', `${bg(246, '#f7e2d0')}<circle cx="92" cy="112" r="104" fill="#eebfae"/><ellipse cx="92" cy="112" rx="84" ry="92" fill="#d98472"/><ellipse cx="90" cy="110" rx="76" ry="84" fill="#f3b8a4"/><ellipse cx="82" cy="98" rx="60" ry="66" fill="#f8cdb8"/>
    ${line('M128 164C146 176 156 164 160 146', '#c97a6e', 6)}
    <path d="M62 126C46 142 48 176 80 184C114 190 138 170 134 146C130 126 108 112 88 112Z" fill="#e39a86"/>${line('M112 152C128 128 98 126 88 144C84 156 98 166 114 176', '#e39a86', 21)}${line('M111 151C124 130 99 128 90 144C86 156 99 164 114 173', '#f0b09c', 16)}
    <circle cx="82" cy="82" r="37" fill="#f0b09c"/><path d="M98 49C122 58 126 92 108 108C96 118 78 122 64 114C96 112 112 82 98 49Z" fill="#e39a86" opacity=".7"/>${line('M88 86q6 5 11 0M97 101q4 2 7 -1', '#8a4a3e', 2.4)}<path d="M58 80q-9 6 0 14" stroke="#d98472" stroke-width="3" fill="none"/><circle cx="87" cy="97" r="5.500" fill="#e58f86" opacity=".7"/>
    ${line('M80 128L104 128L122 112', '#f8c8b4', 13)}<circle cx="124" cy="109" r="8.500" fill="#f8c8b4"/>
    <path d="M124 109L144 160L190 128Z" fill="${WHITE}" opacity=".5"/><circle cx="172" cy="164" r="45" fill="#c97a6e"/><circle cx="172" cy="164" r="41" fill="#fbe9dc"/>
    ${at(170, 194, .58, palm({ ...chubby, arm: 14, creases: true }))}
    ${T(250, 26, 'まげた から できた？', 12.5)}${okNg(250, 47, false)}${T(254, 82, 'まげる まえから', 12.5)}${T(254, 99, 'できる', 12.5)}${okNg(254, 118, true)}
    ${tag(258, 216, 'かんせつの しわ', 173, 152)}${tag(82, 224, 'おなかの なかで できる')}`);

  // ---------- しわの できる じゅんばん ----------
  add('fb-creases-order', '320 246', 'てのひらの しわは にんしん 10〜13しゅうごろ あらわれ、いちばん さいごに できるのが ゆびの かんせつの しわ', `${bg(246, '#f3b8a4')}<ellipse cx="160" cy="120" rx="176" ry="128" fill="#f7cdbb"/><circle cx="78" cy="124" r="70" fill="#fbe3d6"/><circle cx="242" cy="124" r="70" fill="#fbe3d6"/>
    ${at(72, 178, .92, palm({ ...chubby, arm: 14 }))}${at(236, 178, .92, palm({ ...chubby, arm: 14, creases: true }))}
    ${arrow(176, 124, 90, 24, '#c9634e', 8)}
    ${two(78, 25, 'にんしん', '10〜13しゅう ごろ', [78, 30], 128)}${tag(242, 24, 'いちばん さいご', null, null, 13)}
    ${tag(78, 222, 'てのひらの しわ', 71, 141)}${tag(242, 222, 'ゆびの かんせつの しわ', 246, 101)}`);

  // ---------- ゆびを ならす ひと、ならさない ひと ----------
  {
    const K = 4.6, B = 178, bar = (x, v, a, d, l) => `<rect x="${x}" y="${f1(B - v * K)}" width="44" height="${f1(v * K)}" fill="${a}"/><rect x="${x + 32}" y="${f1(B - v * K)}" width="12" height="${f1(v * K)}" fill="${d}"/><rect x="${x}" y="${f1(B - v * K)}" width="44" height="4" fill="${l}"/>${T(x + 22, f1(B - v * K - 7), `${v}%`, 17, '', 'middle', 700)}`;
    const old = (x, o, arm) => person(x, B, 1.9, { hair: '#b9b4ab', ...o, arm });
    const hands = (c, l) => `${line('M-6 -21.500L-8.600 -15L-2 -16M6 -21.500L8.600 -15L2 -16', c, 3.4)}<circle cx="${-l}" cy="-16" r="2.200" fill="${SKN}"/><circle cx="${l}" cy="-16" r="2.200" fill="${SKN}"/>`;
    add('fb-crack-study', '320 244', '50〜89さいの 215にんを しらべると、てに かんせつえんが ある わりあいは、ゆびを ならす ひとで 18.1パーセント、ならさない ひとで 21.5パーセントと ほとんど おなじ', `${bg(244, '#dcebee')}<path d="M0 ${B}H320V244H0Z" fill="#d8bd97"/><path d="M0 ${B - 3}H320V${B + 3}H0Z" fill="${WHITE}"/>
      ${shadow(46, B + 1, 20, 3)}${shadow(194, B + 1, 20, 3)}
      ${old(46, { top: '#5f9f7f', bottom: '#5a5f70' }, hands('#477d63', 1.6))}${line('M30 142l-7 -3M29 150h-8M62 142l7 -3M63 150h7', '#e08a4a', 2.6)}
      ${old(194, { top: '#8f83bf', bottom: '#5a5f70', long: true }, '')}
      ${bar(84, 18.1, '#e09d62', '#c27f45', '#f0bd8c')}${bar(232, 21.5, '#8fa3ad', '#71868f', '#b7c6cd')}
      ${tag(160, 18, 'てに かんせつえんが ある わりあい')}${T(160, 44, '50〜89さい 215にん', 12)}
      ${tag(82, 200, 'ならす ひと')}${tag(232, 200, 'ならさない ひと')}${T(160, 234, 'ほとんど おなじ', 15, '#a34a38', 'middle', 700)}`);
  }

  // ---------- ポキッの しゅんかん ----------
  {
    // たての ゆびの つけねの かんせつ。g は ほねの あいだ、v は すきま
    const joint = (x, g, v) => { const y = 100, a = y - g / 2, b = y + g / 2; return `<path d="M${x - 27} 40H${x + 27}C${x + 24} 70 ${x + 29} 84 ${x + 29} 100S${x + 25} 130 ${x + 29} 160H${x - 29}C${x - 25} 130 ${x - 29} 116 ${x - 29} 100S${x - 24} 70 ${x - 27} 40Z" fill="#5d7480"/><path d="M${x - 21} ${a - 12}Q${x - 24} 100 ${x - 21} ${b + 12}H${x + 21}Q${x + 24} 100 ${x + 21} ${b + 12 - g - 24}Z" fill="#6fa9c4"/><path d="M${x - 9} 40H${x + 9}C${x + 9} ${a - 24} ${x + 20} ${a - 18} ${x + 19} ${a - 6}C${x + 15} ${a + 2} ${x - 15} ${a + 2} ${x - 19} ${a - 6}C${x - 20} ${a - 18} ${x - 9} ${a - 24} ${x - 9} 40Z" fill="#eef1ee"/><path d="M${x + 3} 40H${x + 9}C${x + 9} ${a - 24} ${x + 20} ${a - 18} ${x + 19} ${a - 6}Q${x + 15} ${a - .5} ${x + 6} ${a}C${x + 12} ${a - 18} ${x + 3} ${a - 24} ${x + 3} 40Z" fill="#c3cfd2"/><path d="M${x - 10} 160H${x + 10}C${x + 10} ${b + 30} ${x + 21} ${b + 22} ${x + 19} ${b + 9}C${x + 16} ${b - 1} ${x - 16} ${b - 1} ${x - 19} ${b + 9}C${x - 21} ${b + 22} ${x - 10} ${b + 30} ${x - 10} 160Z" fill="#eef1ee"/><path d="M${x + 4} 160H${x + 10}C${x + 10} ${b + 30} ${x + 21} ${b + 22} ${x + 19} ${b + 9}Q${x + 17} ${b + 3} ${x + 8} ${b + 2}C${x + 13} ${b + 22} ${x + 4} ${b + 30} ${x + 4} 160Z" fill="#c3cfd2"/>${v ? `<ellipse cx="${x}" cy="${y}" rx="${v}" ry="4.600" fill="#1f2f3a"/><path d="M${x - v + 4} ${y - 1.5}Q${x} ${y - 5} ${x + v - 5} ${y - 2}" stroke="#a9cbd8" stroke-width="1.300" fill="none"/>` : ''}`; };
    add('fb-crack-mri', '320 252', 'ポキッと なる おとは、かんせつの なかの えきたいに すきまが できる しゅんかんに でて いた。もとから あった あわが はじける おとでは なかった', `${bg(252, '#d3dfe0')}<path d="M0 214H320V252H0Z" fill="#b9c9cb"/><path d="M130 196H190V216H130Z" fill="#7f8c91"/><rect x="6" y="28" width="308" height="172" rx="12" fill="#55646c"/>
      ${[58, 160, 262].map((x, i) => `<rect x="${x - 45}" y="38" width="90" height="124" rx="4" fill="${i === 1 ? '#3d5666' : '#2f424e'}"/>${joint(x, [3, 15, 15][i], [0, 13, 14][i])}`).join('')}
      <path d="M115 38H205V162H115Z" fill="none" stroke="#e5b844" stroke-width="3"/>
      ${line('M124 88l-5 -4M122 100h-6M124 112l-5 4M196 88l5 -4M198 100h6M196 112l5 4', '#e5b844', 3)}
      <path d="M118 22L108 13L124 12L126 3L140 8L160 1L178 8L194 3L197 12L212 13L203 22L212 32L194 33L186 41L160 36L136 41L126 33L108 32Z" fill="${WHITE}"/>${T(160, 28, 'ポキッ！', 17, '#a34a38', 'middle', 700)}
      ${next(106, 100, '#e5b844')}${next(211, 100, '#e5b844')}
      <g class="lb">${T(58, 183, 'くっついて いる', 11.5, WHITE)}${T(160, 183, 'すきまが できる', 11.5, WHITE)}${T(262, 183, 'すきまが のこる', 11.5, WHITE)}</g>
      ${tag(160, 232, 'エムアールアイで 1びょうに 3.2コマ', null, null, 12)}`);
  }
})();
