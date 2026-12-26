// 残りの説明図：からだ（ポキッ・ふたごの しもん・はなの きほん）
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
  const tag2 = (cx, cy, a, b, pts = [], size = 12) => { const w = Math.max(a.length, b.length) * size + 16; return `<g class="lb">${pts.map(([x, y]) => `<path d="M${cx} ${cy}L${x} ${y}" stroke="${INK}" stroke-width="1.3"/><circle cx="${x}" cy="${y}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`).join('')}<rect x="${f1(cx - w / 2)}" y="${cy - 19}" width="${w}" height="38" rx="13" fill="${WHITE}"/>${T(cx, cy - 3, a, size)}${T(cx, cy + 13, b, size)}</g>`; };
  const FN = [[-24, -14, -44, -54], [-8, -20, -13, -78], [9, -20, 14, -76], [24, -12, 38, -58]];
  const hand = (x, y, s, r, o = {}) => {
    const { nail = false, a = SK[0], d = SK[1], extra = '', flip = false } = o;
    const L = (c, w, k = 0) => `<path d="${FN.map(([x1, y1, x2, y2]) => `M${x1 + k} ${y1}L${x2 + k} ${y2}`).join('')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
    return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})"><path d="M-20 26L-18 90H20L22 26Z" fill="${d}"/><path d="M-20 26L-18 90H8L10 26Z" fill="${a}"/>${L(d, 17, 1)}<path d="M26 16L58 -10" stroke="${d}" stroke-width="18" stroke-linecap="round"/>${L(a, 14.500, -1)}<path d="M26 14L57 -12" stroke="${a}" stroke-width="15" stroke-linecap="round"/><path d="M-32 -12C-36 14 -30 40 0 42C28 42 34 20 33 -10C20 -26 -20 -28 -32 -12Z" fill="${a}"/><path d="M33 -10C34 20 28 42 0 42C-8 42 -14 40 -19 37C14 34 26 14 24 -16Q30 -14 33 -10Z" fill="${d}" opacity=".6"/>${nail ? FN.map(([x1, y1, x2, y2]) => `<g transform="translate(${x2 - 1} ${y2}) rotate(${f1(Math.atan2(x2 - x1, y1 - y2) * 57.3)})"><path d="M-5 4V-3Q-5 -8 0 -8T5 -3V4Q0 8 -5 4Z" fill="#f5b7ab"/><path d="M-5 -2Q-5 -8 0 -8T5 -2Q0 -5 -5 -2Z" fill="${WHITE}"/></g>`).join('') + `<g transform="translate(58 -13) rotate(51)"><path d="M-5.500 4V-3Q-5.500 -8 0 -8T5.500 -3V4Q0 8 -5.500 4Z" fill="#f5b7ab"/><path d="M-5.500 -2Q-5.500 -8 0 -8T5.500 -2Q0 -5 -5.500 -2Z" fill="${WHITE}"/></g>` : ''}${extra}</g>`;
  };
  // ゆびさきの はら（しもん つき）。原点は もようの まんなか、はばは 72
  const FP = 'M-36 120V-6C-36 -36 -20 -52 0 -52S36 -36 36 -6V120Z';
  const swirl = (k, c, w = 2.6) => `<g fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round">${k === 'whorl' ? `<path d="M0 -3A3 4 0 1 1 -3 1"/>${[1, 2, 3].map(i => `<ellipse rx="${2 + i * 6.5}" ry="${3 + i * 7.5}"/>`).join('')}` : `<path d="M-2 6V-2A3 4 0 0 1 4 -2V4"/>${[1, 2, 3].map(i => `<path d="M${-28 - i} ${20 + i * 3}C${-14 - i * 2} ${16 - i} ${-2 - i * 6} ${8 - i} ${-2 - i * 6} -3C${-2 - i * 6} ${-14 - i * 6.5} ${4 + i * 6} ${-14 - i * 6.5} ${4 + i * 6} -3C${4 + i * 6} ${10 + i * 3} ${-4 + i * 4} ${20 + i * 4} ${-14 + i * 4} ${25 + i * 4}"/>`).join('')}`}<path d="M-31 6C-32 -50 32 -50 31 6M-22 -39Q0 -53 22 -39M-31 16Q-28 28 -18 33Q0 ${k === 'whorl' ? 36 : 48} 18 33Q28 28 31 16M-31 30Q0 ${k === 'whorl' ? 54 : 60} 31 30M-31 42Q0 60 31 42M-31 53Q0 66 31 53"/></g>`;
  const CAV = 'M74 19C65 17 61 5 50 -3C34 -15 4 -15 -12 -1C-24 11 -29 28 -29 46V80H-13C-14 66 -15 58 -11 52C-16 44 -14 34 -4 27C2 23 10 21.500 20 21.500H60C66 22.500 71 22 74 19Z';
  const cut = (x, y, s, o = {}) => {
    const { hair = 'b', cav = '#f4cdc9', line = '#d98f8b', eye = `<ellipse cx="47" cy="-27" rx="4.500" ry="6" fill="${INK}"/><circle cx="48.500" cy="-29.500" r="1.700" fill="${WHITE}"/>`, mouth = '', jaw = '', tongue = 'M57 41C48 31 20 29 5 35C-5 41 -11 53 -11 66C0 75 30 73 48 64C57 58 61 49 57 41Z', tube = true, extra = '', under = '', folds = FOLDS, rot = 0, skin = SK } = o, [h, hl] = HAIR[hair];
    return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot})"><path d="M-72 134C-66 100 -58 70 -66 40C-94 22 -102 -12 -92 -44C-82 -84 -44 -100 -4 -98C38 -96 62 -72 64 -40C64 -30 62 -23 66 -14L83 9C86 16 82 21 74 21L68 23C67 27 73 29 74 33C75 37 70 39 66 40C72 42 73 47 70 51C66 55 66 58 68 64C70 76 62 84 48 84C34 84 26 84 21 88C16 94 17 110 20 134Z" fill="${skin[0]}"/><path d="M-72 134C-66 100 -58 70 -66 40C-60 56 -40 60 -44 134ZM48 84C34 84 26 84 21 88C16 94 17 110 20 134H12C8 110 8 92 14 84C24 78 48 80 60 78Q56 84 48 84Z" fill="${skin[1]}" opacity=".7"/>${under}<path d="${CAV}" fill="${cav}" stroke="${line}" stroke-width="2.500" stroke-linejoin="round"/>${folds}${tube ? `<path d="M-13 80C-10 84 -4 82 -2 86V134H-15V88Q-17 82 -13 80Z" fill="#cfe5ee" stroke="#8fb3c4" stroke-width="2"/><path d="M-29 78H-17V134H-29Z" fill="#e8b0a6" stroke="${line}" stroke-width="2"/><path d="M-28 76H-14V84H-28Z" fill="${cav}"/>` : ''}<path d="M62 30C50 25 20 26 4 30C-4 34 -10 42 -10 52C-6 60 40 62 60 48Z" fill="#a85f58"/><path d="${tongue}" fill="#dc857a"/><path d="M8 40C22 34 42 35 52 42" stroke="#eba99f" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M57 25h7l-1 8h-5zM57 49h7l-1 -7h-5z" fill="${WHITE}"/>${jaw}${mouth}${eye}<circle cx="34" cy="-20" r="0" fill="none"/><path d="M64 -40C62 -72 38 -96 -4 -98C-44 -100 -82 -84 -92 -44C-102 -12 -94 22 -66 40C-54 42 -46 34 -46 24C-46 6 -44 -10 -36 -18C-24 -22 -8 -30 0 -44C16 -52 46 -56 64 -40Z" fill="${h}"/><path d="M-72 -46C-64 -68 -42 -82 -14 -84" stroke="${hl}" stroke-width="8" fill="none" stroke-linecap="round"/>${extra}</g>`;
  };
  const g = (x, y, s, b, r = 0) => `<g transform="translate(${x} ${y}) scale(${s})${r ? ` rotate(${r})` : ''}">${b}</g>`;
  const B = (x, y, s, z = 14, c = '') => T(x, y, s, z, c, 'middle', 700);
  const st = (d, c, w, o = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${o}/>`;

  const dn3 = (x, y) => `<path d="M${x - 8} ${y - 4}H${x + 8}L${x} ${y + 6}Z" fill="#c97f3e" stroke="#c97f3e" stroke-width="2" stroke-linejoin="round"/>`;

  // ========== ゆびを ポキッ ==========
  const BL = ['#fbf4e2', '#e3d3ab'], EKI = '#a9d6e4';
  // ほねの はし（ひだり）。はしの まるみは x=0
  const boneL = '<path d="M-150 -18C-100 -16 -60 -14 -36 -27C-18 -39 0 -27 0 0S-18 39 -36 27C-60 14 -100 16 -150 20Z" fill="#fbf4e2"/><path d="M-150 6C-100 4 -60 6 -32 13C-14 17 -4 10 0 0C0 28 -18 39 -36 27C-60 14 -100 16 -150 20Z" fill="#e3d3ab"/>';
  const boneR = `<g transform="scale(-1 1)"><path d="M-92 -14C-66 -14 -54 -16 -36 -27C-18 -39 0 -27 0 0S-18 39 -36 27C-54 15 -66 15 -92 16Q-102 1 -92 -14Z" fill="#fbf4e2"/><path d="M-98 4Q-98 12 -92 16C-66 15 -54 15 -36 27C-18 39 0 28 0 0C-6 14 -18 17 -32 12C-50 5 -70 5 -98 4Z" fill="#e3d3ab"/></g>`;
  // たかさ 108 の ゆび。d は ほねの あいだ
  const hole = '<path d="M0 -27C8 -27 9 -16 8 -6C11 4 9 26 0 26S-11 4 -8 -6C-9 -16 -8 -27 0 -27Z" fill="#fffdf8"/><path d="M-3.500 -17Q-5 -10 -3.500 -4" stroke="#cfe8f0" stroke-width="3" fill="none" stroke-linecap="round"/>';
  const finger = (x, y, s, d, h = '') => g(x, y, s, `<path d="M-190 -48C-100 -48 -50 -48 0 -53C50 -48 90 -46 ${116 + d} -39C${142 + d} -33 ${154 + d} -17 ${154 + d} 1S${142 + d} 35 ${116 + d} 41C90 47 50 49 0 55C-50 49 -100 53 -190 51Z" fill="${SK[0]}"/><path d="M-190 28C-90 32 -40 25 0 31C54 27 104 29 ${153 + d} -5C${155 + d} 17 ${140 + d} 37 ${116 + d} 41C90 47 50 49 0 55C-50 49 -100 53 -190 51Z" fill="${SK[1]}"/><path d="M${124 + d} -31C${138 + d} -25 ${145 + d} -13 ${145 + d} -1C${138 + d} -1 ${124 + d} -5 ${116 + d} -13C${112 + d} -21 ${116 + d} -31 ${124 + d} -31Z" fill="#f5b7ab"/><path d="M${-12 - d / 2} -38Q0 -46 ${12 + d / 2} -38Q${26 + d / 2} 0 ${12 + d / 2} 38Q0 46 ${-12 - d / 2} 38Q${-26 - d / 2} 0 ${-12 - d / 2} -38Z" fill="#8a9fb8"/><path d="M${-9 - d / 2} -32Q0 -38 ${9 + d / 2} -32Q${22 + d / 2} 0 ${9 + d / 2} 32Q0 38 ${-9 - d / 2} 32Q${-22 - d / 2} 0 ${-9 - d / 2} -32Z" fill="${EKI}"/>${g(-d / 2, 0, 1, boneL)}${g(d / 2, 0, 1, boneR)}${h}`);
  const poki = (x, y, s, sz = 21) => g(x, y, s, `<path d="M-46 10L-54 -8L-38 -4L-36 -24L-22 -12L-10 -32L0 -16L20 -30L20 -12L42 -18L34 0L52 8L34 16L-14 20Z" fill="${WHITE}"/>`) + T(x, y + 5, 'ポキッ', sz * s, '#c9634e', 'middle', 700);

  add('fcr-cavity', '320 262', 'おとは、かんせつの めんが きゅうに はなれて、えきの なかに あなが できる ときに でて いた。あなは おとの あとも のこって いた', `${bg(262, '#dbe7e6')}<path d="M0 87H320V175H0Z" fill="#f7e3bd"/><path d="M0 175H320V262H0Z" fill="#cddfe0"/>
    ${finger(97, 46, .62, 6)}${finger(97, 131, .62, 28, hole)}${finger(97, 217, .62, 28, hole)}
    ${st('M85 90L79 83M97 88V80M109 90L115 83', '#e08a4a', 3.5)}
    ${T(262, 34, 'ひっぱる', 13)}${arrow(286, 52, 90, 34, '#e09d62', 8)}
    ${poki(265, 121, .9)}${T(262, 157, 'あなが できた', 13)}
    ${T(262, 207, 'その あと', 13)}${T(262, 228, 'あなは のこる', 13)}
    ${dn3(262, 80)}${dn3(262, 178)}`);

  // ---------- 2018ねんの すうしき ----------
  const bub = (x, y, r, dash) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/><path d="M${x + r * .5} ${y - r * .8}A${r} ${r} 0 0 1 ${x - r * .3} ${y + r * .95}Q${x + r * .7} ${y + r * .5} ${x + r * .5} ${y - r * .8}Z" fill="#dcebf0"/>${st(`M${x - r * .6} ${y - r * .1}Q${x - r * .55} ${y - r * .5} ${x - r * .2} ${y - r * .65}`, '#c4dfe8', 4)}${dash ? `<circle cx="${x}" cy="${y}" r="${dash}" fill="none" stroke="#4f7b9e" stroke-width="2" stroke-dasharray="4 4"/>` : ''}`;
  const jp = (x, b) => `<clipPath id="f-fcr-2018-${x}"><rect x="${x}" y="34" width="122" height="104" rx="4"/></clipPath><g clip-path="url(#f-fcr-2018-${x})"><g transform="translate(${x + 61} 86)"><rect x="-61" y="-52" width="122" height="104" fill="${EKI}"/>${g(-36, 0, 1.2, boneL)}${g(36, 0, 1.2, boneR)}${b}</g></g>`;
  add('fcr-2018', '320 240', '2018ねんの すうしきの もでるでは、あわが すこしだけ つぶれれば、じっさいの おとが せつめい できた。それなら あわは おとの あとも のこれる', `${bg(240, '#e4ecdc')}<path d="M0 196H320V240H0Z" fill="#cda97c"/><path d="M0 194H320V200H0Z" fill="#e2c69c"/>
    <path d="M140 170H180L190 200H130Z" fill="#6f7f88"/><path d="M162 170H180L190 200H164Z" fill="#5d6c75"/><rect x="104" y="198" width="112" height="7" rx="3" fill="#8d9ca4"/><rect x="12" y="10" width="296" height="164" rx="12" fill="#4f5d65"/><path d="M296 10Q308 10 308 22V162Q308 174 296 174H24Q14 174 12 164H298V12Z" fill="#3f4b52"/><rect x="20" y="18" width="280" height="146" rx="5" fill="#dcebee"/>
    ${jp(28, bub(0, 0, 25))}${jp(170, bub(0, 0, 18.5, 25))}
    <circle cx="160" cy="86" r="13" fill="${WHITE}"/>${next(157, 86)}
    ${T(89, 156, 'あわ', 13)}${T(231, 156, 'すこしだけ ちぢむ', 13)}
    ${T(160, 225, 'あわは のこったまま おとが でる？', 14)}`);

  // ---------- ちょうおんぱ ----------
  const ray = (x, y, a, b, n, c, w) => st(Array.from({ length: n }, (_, i) => { const t = i * 6.283 / n, k = i % 2 ? .75 : 1; return `M${f1(x + Math.cos(t) * a)} ${f1(y + Math.sin(t) * a)}L${f1(x + Math.cos(t) * b * k)} ${f1(y + Math.sin(t) * b * k)}`; }).join(''), c, w);
  add('fcr-ultrasound', '320 240', '2015ねん、アメリカで 40にんの 400の ゆびの かんせつを ちょうおんぱで しらべると、なった とき かんせつの なかに はなびのような あかるい ひかりが みえた', `${bg(240, '#cfe0e2')}<path d="M0 186H320V240H0Z" fill="#8fa9b3"/><path d="M0 184H320V190H0Z" fill="#b5c9cf"/>
    <path d="M206 160H226V188H206Z" fill="#7d8b93"/><rect x="180" y="184" width="72" height="8" rx="4" fill="#66747c"/><rect x="122" y="18" width="188" height="146" rx="10" fill="#e9eef0"/><path d="M300 18Q310 18 310 28V154Q310 164 300 164H132Q123 164 122 156H302Z" fill="#b9c6cb"/><rect x="132" y="28" width="168" height="120" rx="4" fill="#262c33"/>
    <path d="M182 28H250L292 148H140Z" fill="#39424b"/><path d="M165 74Q216 62 267 74L274 94Q216 78 158 94Z" fill="#59646e"/>${st('M150 118C172 104 194 104 206 116M226 116C238 104 260 104 282 118', '#aab6bb', 6)}${st('M168 88Q216 74 264 88', '#7d8a92', 2)}
    <circle cx="216" cy="102" r="24" fill="#f2cf6b" opacity=".25"/>${ray(216, 102, 10, 25, 12, '#fbe9a8', 3)}<circle cx="216" cy="102" r="7" fill="#fff"/>
    ${st('M50 118C40 70 96 70 122 64', '#66747c', 4)}
    <path d="M0 170C30 160 60 158 84 160C104 160 116 168 116 176S108 190 92 190L0 204Z" fill="${SK[0]}"/><path d="M0 192C40 190 80 186 115 172C118 184 108 190 92 190L0 208Z" fill="${SK[1]}"/>${st('M20 172C40 168 60 168 74 170', SK[2], 4)}
    <path d="M34 154Q56 146 78 154V162Q56 156 34 164Z" fill="#a9d6e4"/><path d="M40 122H66L74 154H34Z" fill="${WHITE}"/><path d="M56 122H66L74 154H58Z" fill="#cfd8db"/><rect x="33" y="150" width="42" height="7" rx="3" fill="#4f7b9e"/><rect x="45" y="112" width="16" height="12" rx="3" fill="#8d9ca4"/>
    ${tag(56, 48, 'ちょうおんぱ', 50, 136)}${tag(228, 176, 'ちょうおんぱで みた ひかり', 216, 102)}${T(160, 222, '40にんの 400の かんせつ', 14)}`);

  // ---------- 60ねん くらべた いしゃ ----------
  add('fcr-unger', '320 246', 'アメリカの いしゃ ドナルド・アンガーは、ひだりての ゆびだけを まいにち 60ねんいじょう ならし、みぎては ならさずに くらべた。2009ねんに イグ・ノーベルしょうを うけた', `${bg(246, '#c49a6c')}<path d="M0 60H320M0 128H320M0 196H320" stroke="#b58a5c" stroke-width="2.500"/>
    <path d="M112 8L214 6L217 58L116 62Z" fill="#7a5a40" opacity=".2"/><path d="M106 6H214V58H106Z" fill="${WHITE}"/><path d="M106 6H214V18H106Z" fill="#c9634e"/>${T(160, 36, 'まいにち', 13)}${T(160, 52, '60ねんいじょう', 12)}
    ${hand(82, 142, .92, 0, { nail: true })}${hand(238, 142, .92, 0, { nail: true, flip: true })}
    <path d="M52 200H112L122 246H42Z" fill="${WHITE}"/><path d="M96 200H112L122 246H98Z" fill="#d9dfe0"/><path d="M208 200H268L278 246H198Z" fill="${WHITE}"/><path d="M252 200H268L278 246H254Z" fill="#d9dfe0"/>
    ${st('M56 72L50 62M69 64V54M82 63L88 54', '#fbe3b0', 4)}${poki(54, 34, .9)}${tag(262, 30, 'ならさない', null, null, 13)}
    ${T(80, 230, 'ひだりて', 13.5)}${T(240, 230, 'みぎて', 13.5)}
    <path d="M150 172L144 200L154 195L160 203L166 195L176 200L170 172Z" fill="#4f7fa8"/><circle cx="160" cy="166" r="15" fill="#c99a35"/><circle cx="159" cy="165" r="12.500" fill="#e5b844"/>${st('M151 161Q154 155 160 155', '#fbe9a8', 3)}
    ${T(160, 221, '2009ねん', 12.5)}${T(160, 237, 'の しょう', 12.5)}`);

  // ---------- 215にん ----------
  const block = (x, y, h, c, d, l) => `<path d="M${x} ${y - h}H${x + 50}V${y}H${x}Z" fill="${c}"/><path d="M${x + 36} ${y - h}H${x + 50}V${y}H${x + 36}Z" fill="${d}"/><path d="M${x} ${y - h}H${x + 50}V${y - h + 4}H${x}Z" fill="${l}"/>`;
  add('fcr-dewber', '320 246', '2011ねんの けんきゅうでは、215にんを しらべ、ゆびを ならす ひとと ならさない ひとで、てなどの かんせつえんの ひとの わりあいは 18.1パーセントと 21.5パーセントで、ちがいが なかった', `${bg(246, '#f0e2c4')}<path d="M0 182H320V246H0Z" fill="#c9a273"/><path d="M0 180H320V186H0Z" fill="#e2c69c"/><circle cx="50" cy="118" r="44" fill="#f8efdc"/><circle cx="270" cy="118" r="44" fill="#f8efdc"/>
    ${shadow(124, 183, 34, 3)}${shadow(204, 183, 34, 3)}${block(96, 182, 90.5, '#e09d62', '#c97f3e', '#f0bd8c')}${block(174, 182, 107.5, '#6a98bd', '#4f7b9e', '#9cc0d8')}
    ${B(121, 85, '18.1%', 15)}${B(199, 68, '21.5%', 15)}
    ${hand(48, 134, .56, 0, { nail: true })}<path d="M36 176H61L63 184H34Z" fill="#e09d62"/>${st('M24 92L18 86M39 82L36 74M57 82L61 74', '#e08a4a', 3.5)}${hand(272, 134, .56, 0, { nail: true, flip: true })}<path d="M259 176H284L286 184H257Z" fill="#6a98bd"/>
    ${tag(160, 22, 'かんせつえんの ひとの わりあい', null, null, 13)}${T(82, 204, 'ならす ひと', 13)}${T(238, 204, 'ならさない ひと', 13)}
    ${T(160, 232, '215にん しらべて ちがいは なかった', 13)}`);

  // ---------- 300にん ----------
  const elder = (x, i) => { const h = ['#c9c4ba', '#8d8378', '#e4e0d6', '#a59c90'][i % 4], c = ['#6a98bd', '#c9634e', '#5f9f7f', '#8d7cc4', '#e5b844'][i % 5]; return `<path d="M${x - 9} 222V206Q${x - 9} 199 ${x} 199T${x + 9} 206V222Z" fill="${c}"/><circle cx="${x}" cy="190" r="8.5" fill="${SK[0]}"/><path d="M${x - 9} 191C${x - 11} 177 ${x + 11} 177 ${x + 9} 191Q${x + 6} 185 ${x} 185T${x - 9} 191Z" fill="${h}"/><path d="M${x - 3} 190v.1M${x + 3} 190v.1" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`; };
  const two = (x, y, a, b) => T(x, y, a, 12.5) + T(x, y + 16, b, 12.5);
  add('fcr-castellanos', '320 262', '1990ねんの けんきゅうでは、45さい いじょうの 300にんを しらべ、かんせつえんは ふえて いなかったが、よく ならす ひとには てが はれたり、にぎる ちからが よわかったり する ひとが おおかった', `${bg(262, '#d3e2dc')}<path d="M0 212H320V262H0Z" fill="#c9b184"/><path d="M0 208H320V213H0Z" fill="${WHITE}"/>
    <circle cx="56" cy="78" r="44" fill="#f1f5ea"/><circle cx="160" cy="78" r="44" fill="#fbe6dc"/><circle cx="264" cy="78" r="44" fill="#fbe6dc"/>
    <svg x="12" y="34" width="88" height="88" viewBox="-44 -44 88 88"><clipPath id="f-fcr-castellanos-a"><circle r="44"/></clipPath><g clip-path="url(#f-fcr-castellanos-a)">${finger(0, 0, .62, 4)}</g></svg>
    <clipPath id="f-fcr-castellanos-b"><circle cx="160" cy="78" r="44"/></clipPath><g clip-path="url(#f-fcr-castellanos-b)">${g(158, 93, .6, hand(0, 0, 1, 0).replace(/stroke-width="17"/, 'stroke-width="23"').replace(/stroke-width="14\.500"/, 'stroke-width="20"').replace(/stroke-width="18"/, 'stroke-width="24"').replace(/stroke-width="15"/, 'stroke-width="21"') + '<ellipse cx="0" cy="2" rx="24" ry="20" fill="#eda9a0" opacity=".55"/><path d="M-44 -54h.1M-13 -78h.1M14 -76h.1M38 -58h.1" stroke="#eda9a0" stroke-width="15" stroke-linecap="round" opacity=".55"/>')}</g>
    ${st('M124 62Q117 70 121 80M196 52Q203 60 201 70', '#d9786a', 3)}
    <path d="M246 60H284V66H246Z" fill="#8d9ca4"/><rect x="250" y="46" width="28" height="18" rx="9" fill="#66747c"/><circle cx="264" cy="54" r="12" fill="${WHITE}"/><path d="M264 54L257 48" stroke="#c9634e" stroke-width="2.500" stroke-linecap="round"/><path d="M247 64V98M281 64V98M247 98H281" stroke="#66747c" stroke-width="5" stroke-linecap="round"/>
    <path d="M286 122C286 110 292 106 292 92C292 76 288 72 280 73H262C254 73 252 80 258 82H250C243 83 243 91 250 92C244 93 244 101 251 102C247 104 248 110 254 110C258 114 262 116 262 121Z" fill="${SK[0]}"/><path d="M286 122C286 110 292 106 292 92C292 80 290 75 285 73C284 92 282 106 272 121.500Z" fill="${SK[1]}"/>${st('M258 82H272M250 92H270M251 102H268', SK[1], 2.5)}
    ${two(56, 140, 'かんせつえんは', 'ふえない')}${two(160, 140, 'てが はれる', 'ひとが おおい')}${two(264, 140, 'にぎる ちからが', 'よわい')}
    ${[20, 48, 76, 104, 132, 160, 188, 216, 244, 272, 300].map(elder).join('')}
    ${tag(160, 18, '45さい いじょうの 300にん', null, null, 13)}${T(160, 248, 'けんきゅうに よって けっかが ちがう', 13)}`);

  // ---------- なんにんに ひとり ----------
  const kidP = (x, y, on, i) => person(x, y, 1.3, { top: on ? '#e08a4a' : '#b7c4c8', bottom: on ? '#8a5637' : '#7f8f98', long: i % 2 === 1, hair: ['#5a4334', '#3f3834', '#7c5238', '#5a4334'][i % 4], arm: on ? '<path d="M-6 -21L-9 -15L-2 -14M6 -21L9 -15L2 -14" stroke="#c97f3e" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' : '' }) + (on ? `<circle cx="${x - 2}" cy="${y - 18.500}" r="3.400" fill="${SK[0]}"/><circle cx="${x + 2.500}" cy="${y - 18}" r="3.400" fill="${SK[1]}"/>` + st(`M${x - 8} ${y - 60}L${x - 11} ${y - 67}M${x} ${y - 61}V${y - 69}M${x + 8} ${y - 60}L${x + 11} ${y - 67}`, '#e08a4a', 3) : '');
  add('fcr-percent', '320 220', 'ゆびを ならす ひとは、しらべた あいてに よって 25パーセントから 54パーセント。4にんに 1にんから、2にんに 1にんより すこし おおいくらい', `${bg(220, '#cfe3e8')}${cloud(60, 28, .9)}${cloud(268, 24, .8)}<path d="M0 96Q50 78 104 92T214 88T320 92V220H0Z" fill="#a9c79a"/><path d="M0 128H320V220H0Z" fill="#dcc79c"/><path d="M0 124H320V130H0Z" fill="#8fb383"/><path d="M158.500 20H161.500V220H158.500Z" fill="${WHITE}"/>
    ${[0, 1, 2, 3].map(i => shadow(26 + i * 36, 145, 13, 3) + kidP(26 + i * 36, 144, i < 1, i)).join('')}${[0, 1, 2, 3].map(i => shadow(186 + i * 36, 145, 13, 3) + kidP(186 + i * 36, 144, i < 2, i + 1)).join('')}
    ${B(80, 172, '4にんに 1にん', 14)}${T(80, 194, '25パーセント', 13)}${B(240, 172, '2にんに 1にん', 14)}${T(240, 190, 'より すこし おおい', 13)}${T(240, 208, '54パーセント', 13)}`);

  // ---------- たんさんの ふた ----------
  const pet = (x, fizz) => `<ellipse cx="${x + 8}" cy="184" rx="38" ry="5" fill="#2a2924" opacity=".14"/><path d="M${x - 11} 62H${x + 11}V74C${x + 13} 88 ${x + 30} 90 ${x + 30} 112V176Q${x + 30} 184 ${x + 22} 184H${x - 22}Q${x - 30} 184 ${x - 30} 176V112C${x - 30} 90 ${x - 13} 88 ${x - 11} 74Z" fill="#dff0ee"/><path d="M${x - 27} 104Q${x} ${fizz ? 98 : 104} ${x + 27} 104Q${x + 30} 108 ${x + 30} 112V176Q${x + 30} 184 ${x + 22} 184H${x - 22}Q${x - 30} 184 ${x - 30} 176V112Q${x - 30} 108 ${x - 27} 104Z" fill="#8fc9bd"/><path d="M${x + 16} 104H${x + 27}Q${x + 30} 108 ${x + 30} 112V176Q${x + 30} 184 ${x + 22} 184H${x + 10}Q${x + 18} 150 ${x + 16} 104Z" fill="#6fb0a4"/>${st(`M${x - 22} 114V164`, '#e6f6f2', 4, ' opacity=".8"')}<path d="M${x - 13} 60H${x + 13}V65H${x - 13}Z" fill="#c4ded9"/>`;
  const cap = (x, y, r) => g(x, y, 1, '<rect x="-13" y="-15" width="26" height="15" rx="3" fill="#c9634e"/><path d="M4 -15H10Q13 -15 13 -12V-3Q13 0 10 0H4Z" fill="#a34a38"/><path d="M-8 -11V-3M-3 -11V-3" stroke="#dd8573" stroke-width="2" stroke-linecap="round"/>', r);
  add('fcr-look', '320 240', 'たんさんの ペットボトルの ふたを あける とき、ふたを ゆるめた しゅんかんに あわが でて くるのを みる。なかの おしつける ちからが さがると、とけて いた きたいが でて くる', `${bg(240, '#f3e6d6')}<rect x="12" y="16" width="50" height="58" rx="4" fill="#cfe6ec"/><path d="M37 16V74M12 45H62" stroke="${WHITE}" stroke-width="4"/><path d="M0 164H320V240H0Z" fill="#cda97c"/><path d="M0 162H320V168H0Z" fill="#e2c69c"/>
    ${pet(96)}${cap(96, 61, 0)}${pet(214, 1)}
    <path d="${[[196, 172, 3], [206, 160, 4], [220, 170, 3.5], [230, 156, 3], [200, 142, 4.5], [216, 146, 3], [226, 134, 4.5], [208, 126, 4], [196, 120, 3], [218, 116, 4.5], [234, 118, 3.5], [204, 109, 4], [214, 104, 5], [225, 106, 4], [195, 107, 3.5], [235, 107, 3]].map(([x, y, r]) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`).join('')}" fill="${WHITE}" stroke="#5a9c90" stroke-width=".8"/>
    ${cap(214, 57, -5)}
    <path d="M320 22L270 34C256 36 244 40 236 44C228 47 226 54 232 56L252 56C248 62 236 60 230 62C226 65 228 70 234 70C250 72 266 70 280 64L320 60Z" fill="${SK[0]}"/><path d="M320 46C296 52 276 58 252 56C248 62 236 60 230 62C226 65 228 70 234 70C250 72 266 70 280 64L320 60Z" fill="${SK[1]}"/><path d="M196 40C190 44 192 52 200 54L206 50C214 44 230 44 244 42L262 34C240 30 214 32 196 40Z" fill="${SK[0]}"/><path d="M296 26L320 20V62L298 64Z" fill="#6a98bd"/><path d="M298 52L320 48V62L298 64Z" fill="#4f7b9e"/>
    ${st('M190 66L180 62M190 76L180 80', '#e08a4a', 3.5)}${arrow(168, 130, 90, 24, '#e09d62', 9)}
    ${tag(280, 104, 'あわ', 226, 134, 13)}${T(96, 214, 'あける まえ', 14)}${T(220, 214, 'ゆるめた しゅんかん', 14)}`);

  // ========== ふたごの しもん ==========
  const RG = '#c98560';
  const arch = (c, w = 2.6) => `<g fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"><path d="M-31 6C-32 -50 32 -50 31 6M-22 -39Q0 -53 22 -39M-31 17C-14 14 -14 -30 0 -30S14 14 31 17M-31 25C-10 22 -12 -17 0 -17S10 22 31 25M-31 33C-10 30 -11 -3 0 -3S10 30 31 33M-31 41C-10 38 -11 13 0 13S10 38 31 41M-31 49Q-14 46 0 32Q14 46 31 49M-31 57Q-10 55 0 46Q10 55 31 57"/></g>`;
  const pat = (k, c, w) => k === 'arch' ? arch(c, w) : swirl(k, c, w);
  // ゆびの はら。原点は もようの まんなか
  const pad = (x, y, s, k, r = 0, w = 2.4, len = 120) => g(x, y, s, `<path d="M-36 ${len}V-6C-36 -36 -20 -52 0 -52S36 -36 36 -6V${len}Z" fill="${SK[0]}"/><path d="M14 -50C28 -44 36 -30 36 -6V${len}H21C31 50 30 -10 14 -50Z" fill="${SK[1]}"/>${k ? pat(k, RG, w) : ''}${st('M-31 -12C-30 -29 -21 -41 -10 -45', SK[2], 3.5, ' opacity=".8"')}`, r);

  add('twp-types', '320 226', 'しもんの おおきな ながれは アーチ・ループ・うずまきの 3つに わけられる', `${bg(226, '#b9d3da')}<circle cx="57" cy="84" r="50" fill="#d3e4e8"/><circle cx="160" cy="84" r="50" fill="#d3e4e8"/><circle cx="263" cy="84" r="50" fill="#d3e4e8"/>
    ${pad(57, 78, 1.22, 'arch')}${pad(160, 78, 1.22, 'loop')}${pad(263, 78, 1.22, 'whorl')}
    <path d="M0 190H320V226H0Z" fill="#e2c69c"/><path d="M0 188H320V193H0Z" fill="#cda97c"/>
    ${tag(57, 170, 'アーチ', null, null, 14)}${tag(160, 170, 'ループ', null, null, 14)}${tag(263, 170, 'うずまき', null, null, 14)}${T(160, 214, 'とおくで みる かたちは 3つ', 14)}`);

  // ---------- たんてんと ぶんきてん ----------
  {
    const S = (x, a, b) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const Y = (slot, x) => -6 + slot * 27 + 13 * Math.sin((x + 20) / 58);
const line = (f, a, b) => { const n = Math.max(3, Math.round((b - a) / 20)), P = Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [f1(x), f1(Y(f(x), x))]; }); return `M${P[0]}Q` + P.slice(1, -1).map((p, i) => i === n - 2 ? `${p} ${P[n]}` : `${p} ${f1((p[0] + P[i + 2][0]) / 2)} ${f1((p[1] + P[i + 2][1]) / 2)}`).join(' '); };
    const E1 = 112, K = 206, up = x => S(x, E1 - 25, E1 + 45), dn = x => S(x, K - 12, K + 42);
    const rows = [0, 1, 2].map(i => line(() => i, -15, 330)).concat(line(() => 3, -15, E1 - 7), line(x => 4 - up(x), -15, 330), line(x => 5 - up(x), -15, 330), line(x => 6 - up(x), -15, K - 8), line(x => 5 + dn(x), K - 12, 330), line(x => 7 - up(x) + dn(x), -15, 330), line(x => 8 - up(x) + dn(x), -15, 330), line(x => 9 - up(x) + dn(x), -15, 330)).join('');
    // ぶんき：うえの みちも つづく
    const fork = line(() => 5, K - 12, 330);
    const ex = E1 - 7, ey = Y(3, 105), kx = K - 6, ky = Y(5, K - 6);
    add('twp-minutiae', '320 240', 'すじが とちゅうで おわる たんてんと、1ぽんが 2ほんに わかれる ぶんきてん', `${bg(240, '#e6b58e')}<g transform="translate(0 4)">${st(rows + fork, '#c98560', 17)}</g>${st(rows + fork, SK[0], 14)}<g transform="translate(-1 -3.500)">${st(rows + fork, SK[2], 4)}</g>
      <circle cx="${ex - 2}" cy="${f1(ey)}" r="20" fill="none" stroke="#c9634e" stroke-width="4.500"/><circle cx="${kx + 6}" cy="${f1(ky)}" r="21" fill="none" stroke="#4f7fa8" stroke-width="4.500"/>
      ${tag(ex - 2, 38, 'たんてん', ex - 2, f1(ey - 20), 14)}${tag(230, 70, 'ぶんきてん', kx + 6, f1(ky - 21), 14)}${tag(160, 218, 'とまる ところと わかれる ところ', null, null, 13)}`);
  }

  // ---------- ゆびさきの ふくらみ ----------
  const bump = (x, k) => g(x, 72, 1, `<path d="${{ sym: 'M-26 2C-24 -34 24 -34 26 2Z', tilt: 'M-28 4C-20 -12 2 -38 22 -28C36 -20 32 -6 27 6Z', low: 'M-27 2C-22 -22 22 -22 27 2Z' }[k]}" fill="#e58f86"/><path d="${{ sym: 'M-15 -15Q-8 -22 1 -22', tilt: 'M-2 -20Q6 -26 14 -25', low: 'M-13 -10Q-6 -12.5 2 -12.5' }[k]}" stroke="#f7c4b8" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-32 6C-32 -6 -18 -6 0 -6S32 -6 32 6C32 20 18 26 0 26S-32 20 -32 6Z" fill="${SK[0]}"/><path d="M31 1Q32 3 32 6C32 20 18 26 0 26S-32 20 -32 6Q0 24 31 1Z" fill="${SK[1]}"/>`);
  add('twp-pad', '320 262', 'ゆびさきの ふくらみが さゆう たいしょうだと うずまきや アーチ、かたむくと ループ、ひくいと アーチに なりやすい', `${bg(262, '#f3d6cf')}<path d="M0 0H320V108Q240 124 160 114T0 110Z" fill="#f8e6e0"/>
    ${bump(56, 'sym')}${bump(160, 'tilt')}${bump(264, 'low')}${[56, 160, 264].map(x => dn3(x, 111)).join('')}
    ${pad(56, 170, .84, 'whorl', 0, 2.4, 88)}${pad(160, 170, .84, 'loop', 0, 2.4, 88)}${pad(264, 170, .84, 'arch', 0, 2.4, 88)}<path d="M0 230H320V262H0Z" fill="#dba598"/>
    ${tag(56, 22, 'たいしょう', null, null, 13)}${tag(160, 22, 'かたむく', null, null, 13)}${tag(264, 22, 'ひくい', null, null, 13)}
    ${tag2(56, 216, 'うずまき', 'アーチ', [], 12.5)}${tag(160, 216, 'ループ', null, null, 13)}${tag(264, 216, 'アーチ', null, null, 13)}${T(160, 252, 'ふくらみの かたちで かたが きまる', 13)}`);

  // ---------- おなかの なかの あかちゃん ----------
  const baby = (x, y, s, flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})">${st('M2 24C22 44 34 24 42 36', '#e3a39a', 5)}<path d="M0 -8C24 -12 36 10 26 28C18 42 -4 42 -10 32C-14 24 -8 8 0 -8Z" fill="${SK[0]}"/><path d="M28 6C34 18 28 34 14 38C4 40 -6 38 -10 32C10 34 24 24 28 6Z" fill="${SK[1]}"/>${st('M10 28L-14 16L-18 33', SK[1], 11)}${st('M10 26L-14 14L-18 31', SK[0], 9)}<circle cx="-6" cy="-14" r="19" fill="${SK[0]}"/><path d="M13 -16C14 -2 2 6 -10 4C2 0 10 -8 8 -27Q13 -22 13 -16Z" fill="${SK[1]}" opacity=".7"/>${st('M8 6L-4 12L-16 5', SK[1], 8)}${st('M8 5L-4 11L-16 4', SK[0], 6.5)}${st('M-19 -13Q-15 -9 -11 -13', INK, 2.4)}<circle cx="-10" cy="-6" r="3" fill="#eda9a0"/><path d="M-6 -33C4 -36 14 -28 13 -16C8 -20 6 -28 -6 -33Z" fill="#a3745a"/></g>`;

  // ---------- なんしゅうめ ----------
  {
    const X = w => f1(48 + (w - 10) * 16.57);
    const tip = (x, k) => pad(x, 60, .74, k ? 'whorl' : '', 0, 2.6, 68);
    add('twp-weeks', '320 246', 'すじは おなかの なかの 10しゅうごろから できはじめ、16しゅうごろまで ひろがる。とくちょうてんは 15〜17しゅうに きまる', `${bg(246, '#f6ddd5')}<path d="M0 116H320V246H0Z" fill="#eec3b8"/><path d="M0 212H320V246H0Z" fill="#dba598"/>
      ${tip(48)}${g(48, 60, .74, st('M-14 -4Q0 -14 14 -4M-12 6Q0 -3 12 6', RG, 3))}${tip(147, 1)}
      ${next(94, 66)}<circle cx="250" cy="62" r="52" fill="#eeb3a8"/><circle cx="250" cy="62" r="45" fill="#fbeae4"/>${baby(246, 60, 1)}
      ${st(`M${X(10)} 184H${X(24)}`, '#8a6a60', 4)}${[10, 16].map(w => `<circle cx="${X(w)}" cy="184" r="6" fill="#8a6a60"/>`).join('')}
      <path d="M${X(10)} 116V184M${X(16)} 116V184" stroke="${WHITE}" stroke-width="2" stroke-dasharray="3 5"/>
      <rect x="${X(10)}" y="126" width="${f1(6 * 16.57)}" height="21" rx="6" fill="#a8683f"/>${T(97, 141, 'すじが ひろがる', 12, '#fff')}
      <rect x="${X(15)}" y="153" width="${f1(2 * 16.57)}" height="17" rx="6" fill="#4f7fa8"/>${T(172, 166.500, 'とくちょうてんが きまる', 12, '', 'start')}
      ${T(X(10), 206, '10しゅう', 13)}${T(X(16), 206, '16しゅう', 13)}<path d="M${X(24) - 2} 176L${X(24) + 12} 184L${X(24) - 2} 192Z" fill="#8a6a60"/>${T(160, 235, 'おなかの なかで きまる', 14)}`);
  }

  // ---------- ちいさな ずれ ----------
  {
    const lens = (x, id, fx) => { // すじの むき：ひだりから みぎへ。fx で わかれる
      const y0 = 130, r = 50;
      const c = (dy, open) => `M${x - 56} ${y0 + dy}C${x + fx - 20} ${y0 + dy} ${x + fx} ${y0 + dy} ${x + 56} ${y0 + dy + open}`;
      const d = c(0, -9) + `M${x + fx} ${y0 - 1}Q${x + fx + 14} ${y0 + 2} ${x + 56} ${y0 + 9}` + [18, 36, 52].map(k => c(-k, -9) + c(k, 9)).join('');
      return `<clipPath id="${id}"><circle cx="${x}" cy="${y0}" r="${r}"/></clipPath><circle cx="${x}" cy="${y0}" r="${r + 5}" fill="${WHITE}"/><circle cx="${x}" cy="${y0}" r="${r}" fill="${SK[1]}"/><g clip-path="url(#${id})">${st(d, '#c98560', 10.5)}<g transform="translate(-1 -1.500)">${st(d, SK[0], 7.5)}</g></g><circle cx="${x + fx}" cy="${y0}" r="11" fill="none" stroke="#4f7fa8" stroke-width="3.500"/>`;
    };
    const push = (x, L) => L.map(([a, l]) => { const t = a / 57.3; return arrow(f1(x + Math.sin(t) * 57), f1(130 - Math.cos(t) * 57), a + 180, l, '#e08a4a', 6); }).join('');
    add('twp-chance', '320 256', 'とくちょうてんの ばしょは そのときの たくさんの ちからで きまり、すこしの ずれで ばしょが かわる', `${bg(256, '#eeb3a8')}<path d="M160 0C120 -10 14 -4 8 70C2 130 10 210 80 216C120 218 144 200 160 186C176 200 200 218 240 216C310 210 318 130 312 70C306 -4 200 -10 160 0Z" fill="#fbe3dc"/><path d="M160 0V186" stroke="#eeb3a8" stroke-width="5"/>
      ${baby(82, 35, .86, -1)}${baby(238, 35, .86)}${lens(82, 'f-twp-chance-a', -20)}${lens(238, 'f-twp-chance-b', 16)}
      ${push(82, [[-64, 18], [-112, 13], [64, 13]])}${push(238, [[64, 13], [112, 18], [-64, 18]])}
      ${tag(82, 199, 'ふたごの ひとり', null, null, 13)}${tag(238, 199, 'もう ひとり', null, null, 13)}${T(160, 238, 'わかれる ばしょが すこし ずれる', 14)}`);
  }

  // ---------- かたまで ちがう ----------
  add('twp-diff', '320 256', 'いちらんせいの ふたごでも、かなり ちがう かたの しもんに なる ことが よく ある', `${bg(256, '#dfe9d6')}<path d="M0 150H320V256H0Z" fill="#b9cfa6"/><path d="M0 150H320V156H0Z" fill="#a4bf90"/>
    ${[80, 240].map(x => `<path d="M${x - 55.4} 170H${x + 55.4}V220H${x - 55.4}Z" fill="#e5b844"/><path d="M${x + 25.2} 170H${x + 55.4}V220H${x + 25.2}Z" fill="#c99a35"/>`).join('')}${head(80, 68, .84, { style: 'spike', top: '#e5b844', topD: '#c99a35' })}${head(240, 68, .84, { style: 'spike', top: '#e5b844', topD: '#c99a35' })}
    ${pad(80, 172, .88, 'whorl', 0, 2.6, 60)}${pad(240, 172, .88, 'loop', 0, 2.6, 60)}<path d="M0 218H320V256H0Z" fill="#e2c69c"/><path d="M0 216H320V221H0Z" fill="#cda97c"/>
    ${tag(160, 60, 'そっくり', null, null, 13)}${T(160, 243, 'かたまで ちがう ことも', 14)}`);

  // ---------- そろう わりあい ----------
  {
    const bar = (y, n, tw, l) => `<path d="M126 ${y - 11}H${126 + n * 2 - 10}A10 11 0 0 1 ${126 + n * 2 - 10} ${y + 11}H126Z" fill="${tw ? SK[0] : '#c3d0d3'}"/><path d="M126 ${y + 4}H${126 + n * 2 - 1.5}Q${126 + n * 2 - 4} ${y + 11} ${126 + n * 2 - 10} ${y + 11}H126Z" fill="${tw ? SK[1] : '#a3b4b9'}"/><path d="M${126 + n * 2 - 15} ${y - 8}H${126 + n * 2 - 9}Q${126 + n * 2 - 3} ${y - 6} ${126 + n * 2 - 3} ${y - 1}H${126 + n * 2 - 15}Q${126 + n * 2 - 18} ${y - 4} ${126 + n * 2 - 15} ${y - 8}Z" fill="${tw ? '#f5b7ab' : '#dfe7e9'}"/>${T(119, y + 4.500, l, 12.5, '', 'end')}${B(126 + n * 2 + 21, y + 5, n + '%', 14)}`;
    const duo = (y, tw) => tw ? person(12, y + 13, .62, { top: '#c9634e' }) + person(29, y + 13, .62, { top: '#c9634e' }) : person(12, y + 13, .62, { top: '#8fa3ad', long: true, hair: '#7c5238' }) + person(29, y + 13, .62, { top: '#5f7f8c', hair: '#3f3834' });
    add('twp-stats', '320 242', 'かたが おなじに なる わりあい：2008ねんの けんきゅうで ふたご 42％・ほかの ひと 25％、2012ねんの けんきゅうで いちらんせい 74％・でたらめな 2ほん 32％', `${bg(242, '#dcebee')}<path d="M0 104H320V206H0Z" fill="#cbdfe3"/><path d="M0 206H320V242H0Z" fill="#e2c69c"/><rect x="120" y="24" width="6" height="74" rx="2" fill="#8d9ca4"/><rect x="120" y="126" width="6" height="74" rx="2" fill="#8d9ca4"/>
      ${B(160, 18, '2008ねん', 13)}${duo(42, 1)}${bar(42, 42, 1, 'ふたご')}${duo(78, 0)}${bar(78, 25, 0, 'ほかの ひと')}
      ${B(160, 121, '2012ねん', 13)}${duo(144, 1)}${bar(144, 74, 1, 'いちらんせい')}${duo(180, 0)}${bar(180, 32, 0, 'でたらめ')}
      ${T(160, 229, 'ふたごは かたが そろいやすい', 14)}`);
  }

  // ---------- きかいで くらべる ----------
  {
    const scan = (x, f) => `<path d="M${x - 24} 190H${x + 24}L${x + 28} 204H${x - 28}Z" fill="#5d6c75"/><path d="M${x - 18} 190H${x + 18}L${x + 20} 197H${x - 20}Z" fill="#8fd0c0"/>${g(x, 186, 1, `<path d="M${f * -44} -16L${f * -4} -7Q${f * 14} -4 ${f * 14} 3T${f * 2} 9L${f * -46} 6Z" fill="${SK[0]}"/><path d="M${f * 14} 2Q${f * 14} 9 ${f * 2} 9L${f * -46} 6V-1Q${f * -8} 6 ${f * 14} 2Z" fill="${SK[1]}"/>`)}`;
    const pr = (x, k) => g(x, 70, .6, swirl('whorl', '#4f6f8c', 3.2) + k);
    add('twp-machine', '320 250', 'しもんを くらべる ソフトは いちらんせいの ふたごも みわけられたが、すこしだけ まちがえやすかった', `${bg(250, '#f0e2c4')}<path d="M0 180H320V250H0Z" fill="#b98f62"/><path d="M0 178H320V184H0Z" fill="#d8b488"/>
      ${head(38, 104, .56, { style: 'bob', hair: 'c', top: '#c9634e', topD: '#a34a38' })}${head(282, 104, .56, { style: 'bob', hair: 'c', top: '#c9634e', topD: '#a34a38' })}<path d="M0 172H78V180H0ZM242 172H320V180H242Z" fill="none"/>
      <path d="M0 178H320V250H0Z" fill="#b98f62"/><path d="M0 176H320V182H0Z" fill="#d8b488"/>
      <path d="M148 150H172L178 190H142Z" fill="#6f7f88"/><rect x="126" y="186" width="68" height="8" rx="3" fill="#8d9ca4"/><rect x="80" y="18" width="160" height="138" rx="10" fill="#4f5d65"/><rect x="88" y="26" width="144" height="118" rx="4" fill="#e6f1f2"/><path d="M196 26H228Q232 26 232 30V140Q232 144 228 144H150Z" fill="#d3e5e8"/>
      ${pr(124, '')}${pr(196, '<path d="M0 -25.500A21.500 25.500 0 0 1 21.500 0" stroke="#d3e5e8" stroke-width="6" fill="none"/><circle cx="21" cy="0" r="9" fill="none" stroke="#c9634e" stroke-width="4"/>')}
      ${T(160, 128, 'べつの ひと', 14)}<circle cx="160" cy="72" r="10" fill="none" stroke="#2e8a63" stroke-width="4.500"/>
      ${scan(66, 1)}${scan(254, -1)}${st('M96 196C108 196 104 176 118 170V157M224 196C212 196 216 176 202 170V157', '#5d6c75', 3)}
      ${T(160, 222, 'きかいでも みわけられる', 14)}${T(160, 241, '（すこしだけ まちがえやすい）', 12)}`);
  }

  // ---------- けいさつ ----------
  {
    const print = (x, y, s, k) => g(x, y, s, `<ellipse cy="4" rx="38" ry="52" fill="#fbf6ea"/>${pat(k, '#6d5038', 3.4)}`);
    const age = (x, s, o) => person(x, 184, s, o);
    add('twp-police', '320 250', 'しもんは「ばんにんふどう（おなじ ひとは いない）」「しゅうせいふへん（いっしょう かわらない）」', `${bg(250, '#c3d5dc')}<path d="M0 206H320V250H0Z" fill="#e2c69c"/><path d="M0 204H320V209H0Z" fill="#cda97c"/>
      ${head(56, 104, .82, { style: 'short', top: '#4a627c', topD: '#384d64', extra: `<path d="M-56 -22C-62 -52 -40 -74 0 -74S62 -52 56 -22C30 -34 -30 -34 -56 -22Z" fill="#4a627c"/><path d="M34 -66C54 -58 60 -42 56 -22Q48 -26 38 -28Q46 -48 34 -66Z" fill="#384d64"/><path d="M-54 -23C-30 -36 30 -36 54 -23C44 -14 20 -20 0 -20S-44 -14 -54 -23Z" fill="#2c3b4d"/><circle cy="-50" r="8" fill="#e5b844"/>` })}
      <path d="M46 162L56 172L66 162L60 204H52Z" fill="#2c3b4d"/>
      <rect x="118" y="12" width="194" height="90" rx="10" fill="#f6e6b8"/><rect x="118" y="108" width="194" height="90" rx="10" fill="#f6e6b8"/>
      ${B(215, 32, 'ばんにんふどう', 14.5)}${T(215, 48, 'おなじ ひとは いない', 11.5)}${print(156, 75, .4, 'arch')}${print(215, 75, .4, 'loop')}${print(274, 75, .4, 'whorl')}
      ${B(215, 128, 'しゅうせいふへん', 14.5)}${T(215, 144, 'いっしょう かわらない', 11.5)}${age(136, .6, { top: '#e5b844' })}${print(158, 174, .27, 'whorl')}${next(174, 172)}${age(200, .88, { top: '#c9634e' })}${print(224, 174, .27, 'whorl')}${next(241, 172)}${age(268, .85, { top: '#5f9f7f', hair: '#d9d4c8' })}${print(292, 174, .27, 'whorl')}
      ${T(160, 234, 'みんな ちがって いっしょう かわらない', 13.5)}`);
  }

  // ---------- いきどまりと ふたまた ----------
  {
    const wave = (x, y, k = 1) => `M${x - 56} ${y}q30 ${-13 * k} 56 -3t56 -3`;
    const card = (x, red) => `<path d="M${x - 66} 26H${x + 70}V176H${x - 66}Z" fill="#7a5a40" opacity=".22"/><path d="M${x - 70} 20H${x + 66}V172H${x - 70}Z" fill="#fffdf8"/><path d="M${x - 70} 166H${x + 66}V172H${x - 70}Z" fill="#e4dccb"/>${st([44, 60, 92, 108, 124].map(y => wave(x - 2, y)).join(''), '#5389b5', 5)}${red}`;
    const RD = '#c9503c';
    add('twin-fingerprints-compare', '320 220', 'いきどまり と ふたまた', `${bg(220, '#c9a273')}<path d="M0 70H320M0 142H320" stroke="#b98f62" stroke-width="2.500"/>
      ${card(82, st('M24 76Q54 64 80 73', RD, 7) + `<circle cx="82" cy="73.500" r="6" fill="${RD}"/>`)}${card(242, st('M184 76Q214 64 238 73M238 73C254 74 272 68 294 65M238 73C254 78 276 81 294 78', RD, 7))}
      <path d="M17 70L25 76L17 82ZM177 70L185 76L177 82Z" fill="${RD}"/>
      ${T(80, 155, 'いきどまり', 15)}${T(240, 155, 'ふたまた', 15)}
      ${g(160, 199, 1, '<path d="M-108 5H98L112 0" fill="none"/><path d="M-100 -7H76V7H-100Z" fill="#e5b844"/><path d="M-100 2H76V7H-100Z" fill="#c99a35"/><path d="M76 -7L98 0L76 7Z" fill="#f0d9b5"/><path d="M91 -2.300L98 0L91 2.300Z" fill="#c9503c"/><rect x="-108" y="-7" width="9" height="14" rx="2" fill="#e3aab2"/>')}`);
  }

  // ========== はな ==========
  const CV = 'M74 19C66 15 62 2 52 -9C38 -26 4 -24 -12 -6C-24 8 -29 28 -29 46V80H-13C-14 66 -15 58 -11 52C-16 44 -14 34 -4 27C2 23 10 21.500 20 21.500H60C66 22.500 71 22 74 19Z';
  const FD = '<path d="M43 -8C32 -13 18 -13 7 -7M52 2C38 -4 17 -4 2 3M59 13C44 6 18 6 -1 14" stroke="#d98f8b" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M41 -10C32 -14 18 -14 9 -9M50 0C37 -5 17 -5 5 0M57 11C43 5 18 5 3 11" stroke="#eab0aa" stroke-width="2" fill="none" stroke-linecap="round"/>';
  const EY = `<ellipse cx="50" cy="-34" rx="4" ry="5.500" fill="${INK}"/><circle cx="51" cy="-36" r="1.500" fill="${WHITE}"/>`;
  const cutN = (x, y, s, o = {}) => cut(x, y, s, { folds: FD, eye: EY, ...o }).replace(CAV, CV);

  add('nsb-shape', '320 230', 'はなの かたち。うえの ほうは かたい ほね、したの ほうは まがる なんこつ', `${bg(230, '#dcebee')}<circle cx="190" cy="118" r="96" fill="#eef5f5"/>
    <path d="M0 0H126C136 24 142 40 138 60C150 86 178 112 198 132C210 146 204 162 188 164C178 166 170 166 166 170C163 177 172 184 175 192C177 200 168 206 160 208C168 212 172 220 170 230H0Z" fill="${SK[0]}"/><path d="M188 164C178 166 170 166 166 170C163 177 172 184 175 192C177 200 168 206 160 208C168 212 172 220 170 230H120C128 204 134 180 150 172C160 167 176 160 200 150Q198 162 188 164Z" fill="${SK[1]}" opacity=".7"/>
    <path d="M126 38C132 46 131 56 133 64C142 82 156 98 168 109C156 117 140 120 126 118C116 102 110 60 126 38Z" fill="#fbf4e2"/><path d="M168 109C156 117 140 120 126 118C120 108 116 90 117 74C122 96 134 106 158 100Z" fill="#e3d3ab"/>
    <path d="M171 112C182 122 190 129 196 136C204 146 200 156 188 157C176 159 162 162 150 160C136 156 128 140 127 122C142 124 158 121 171 112Z" fill="#a9cfe0"/><path d="M200 144C201 152 197 156 188 157C176 159 162 162 150 160C136 156 128 140 127 122C134 146 164 152 200 144Z" fill="#7fb0c8"/>${st('M171 120Q180 127 186 134', '#d6ebf2', 4)}<ellipse cx="164" cy="161" rx="11" ry="4" fill="#a85f4a" transform="rotate(-8 164 161)"/>
    <path d="M58 76Q74 90 92 78" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>${st('M54 48Q74 34 98 44', '#5a4334', 7)}<circle cx="66" cy="150" r="22" fill="#eda9a0" opacity=".6"/>
    ${st('M214 114Q226 130 224 150', '#c97f3e', 4)}<path d="M208 118L209 105L220 111ZM229 146L222 157L217 145Z" fill="#c97f3e"/>
    ${tag(250, 62, 'ほね（かたい）', 146, 100, 13)}${tag(248, 196, 'なんこつ（まがる）', 184, 142, 13)}`);

  // ---------- まんなかの かべ ----------
  add('nsb-septum', '320 240', 'はなの なかは まんなかの かべで みぎと ひだりに わかれて いる。かべは ほねと なんこつで できて いる', `${bg(240, '#e4ecdc')}${head(160, 74, 2.6, { hair: 'k', style: 'curl', body: false, eye: 'x', mouth: 'none', brow: '' }).replace(/<ellipse cx="-?19"[^>]*>|<circle cx="-?(20|17)\.?5?"[^>]*>/g, '').replace(/<path d="M-3 13Q0 16 3 13"[^>]*>/, '')}
    <path d="M33 82C32 160 56 212 86 246H234C264 212 288 160 287 82Z" fill="${SK[0]}"/><path d="M287 82C288 160 264 212 234 246H188C236 214 254 150 253 82Z" fill="${SK[1]}" opacity=".65"/><circle cx="72" cy="122" r="20" fill="#eda9a0" opacity=".7"/>
    <ellipse cx="92" cy="62" rx="12" ry="15" fill="${INK}"/><circle cx="88" cy="56" r="4.500" fill="${WHITE}"/><ellipse cx="228" cy="62" rx="12" ry="15" fill="${INK}"/><circle cx="224" cy="56" r="4.500" fill="${WHITE}"/>
    <path d="M144 48Q160 38 176 48L178 50C180 84 224 116 230 144L90 144L142 50C140 84 96 116 90 144C86 168 108 176 128 172C140 180 180 180 192 172C212 176 234 168 230 144C224 116 180 84 178 50Z" fill="#eebd96"/><path d="M178 50C180 84 224 116 230 144C234 168 212 176 192 172C186 176 174 178 164 178C200 160 190 100 170 50Z" fill="#dfa57c"/>
    <path d="M151 62C150 96 112 118 106 144C103 160 118 165 132 160C144 156 151 150 151 140Z" fill="#b8655c"/><path d="M151 62C150 96 112 118 106 144Q105 150 107 155C116 140 142 118 151 62Z" fill="#d98f8b"/><path d="M169 62C170 96 208 118 214 144C217 160 202 165 188 160C176 156 169 150 169 140Z" fill="#b8655c"/><path d="M169 62C170 96 208 118 214 144Q215 150 213 155C204 140 178 118 169 62Z" fill="#d98f8b"/>
    <path d="M151 58Q160 52 169 58V108H151Z" fill="#fbf4e2"/><path d="M162 54Q167 55 169 58V108H162Z" fill="#e3d3ab"/><path d="M151 108H169V160Q169 168 160 168T151 160Z" fill="#a9cfe0"/><path d="M162 108H169V160Q169 168 162 168Z" fill="#7fb0c8"/>
    ${tag(272, 104, 'ほね', 161, 88, 13)}${tag(272, 134, 'なんこつ', 161, 134, 13)}${st('M126 208Q160 226 194 208', INK, 5)}${tag(66, 212, 'まんなかの かべ', 158, 156, 13)}`);

  // ---------- 3だんの ひだ ----------
  add('nsb-turbinates', '320 240', 'はなの なかの よこの かべから、ほねの ひだが 3だん でて いる。くうきは ひだの あいだを とおる', `${bg(240, '#dcebee')}${cloud(286, 200, .8)}${cutN(64, 112, 2.3)}
    <g fill="none" stroke="#4f8fc4" stroke-linecap="round" stroke-width="4"><path d="M306 176C270 172 238 166 222 154C202 146 196 118 170 106C140 96 90 96 62 114"/><path d="M222 154C204 146 190 134 172 129C130 121 88 122 58 136"/><path d="M222 154C190 146 120 144 52 156"/></g>${arrow(28, 194, 200, 34, '#4f8fc4', 9)}
    ${tag(258, 60, 'ひだが 3だん', 158, 90, 13)}${tag(284, 146, 'くうき', 272, 171.500, 13)}`);

  // ---------- あたためて しめらせる ----------
  const flake = (x, y, r) => st([0, 60, 120].map(a => { const t = a / 57.3; return `M${f1(x - Math.cos(t) * r)} ${f1(y - Math.sin(t) * r)}L${f1(x + Math.cos(t) * r)} ${f1(y + Math.sin(t) * r)}`; }).join(''), WHITE, 2);
  add('nsb-warm', '320 256', 'つめたい くうきが はなを とおる あいだに、あたためられ、しめらされる', `<defs><linearGradient id="f-nsb-warm-g" gradientUnits="userSpaceOnUse" x1="212" y1="0" x2="100" y2="0"><stop offset="0" stop-color="#5b9fd0"/><stop offset=".5" stop-color="#c9a9a0"/><stop offset="1" stop-color="#e8823e"/></linearGradient></defs>${bg(256, '#a9c6d6')}<path d="M0 256V196Q100 176 196 186Q240 172 270 184T320 178V256Z" fill="#eef5f7"/>${tree(292, 186, 1.1, '#7fa9a0')}<path d="M279 156Q292 138 305 156Q292 150 279 156Z" fill="${WHITE}"/>
    ${[[222, 22, 6], [296, 28, 5], [262, 52, 6], [240, 92, 4], [306, 84, 6], [18, 30, 5], [214, 214, 4]].map(a => flake(...a)).join('')}
    ${cutN(116, 122, 1.18, { extra: '<path d="M-94 -38C-92 -92 -44 -112 -4 -110C38 -108 66 -80 67 -44C30 -56 -40 -56 -94 -38Z" fill="#c9634e"/><path d="M-94 -38C-92 -70 -76 -92 -54 -102C-70 -78 -72 -60 -70 -46Z" fill="#a34a38"/><path d="M-97 -30C-50 -52 30 -54 69 -36Q73 -46 67 -54C30 -68 -46 -68 -95 -48Q-101 -40 -97 -30Z" fill="#dd8573"/><circle cx="-8" cy="-112" r="13" fill="#fffdf8"/>' })}
    <path d="M200 150C186 142 180 120 158 112C126 104 98 122 91 158V196" fill="none" stroke="url(#f-nsb-warm-g)" stroke-width="9" stroke-linecap="round"/><path d="M80 194L91 212L102 194Z" fill="#e8823e"/>${arrow(212, 150, -72, 38, '#5b9fd0', 11)}
    <path d="M0 236C40 222 130 222 168 236Q182 242 186 256H0Z" fill="#e5b844"/><path d="M20 228C60 212 116 212 150 226C156 236 150 244 142 246C110 234 60 236 28 248C16 246 14 234 20 228Z" fill="#5f9f7f"/><path d="M24 238C60 224 116 224 151 236Q150 244 142 246C110 234 60 236 28 248Q22 246 24 238Z" fill="#477d63"/>
    ${[[72, 150], [110, 172], [70, 184]].map(([x, y]) => drop(x, y, 4, 0, '#4f8fc4')).join('')}
    ${tag2(268, 126, 'つめたい', 'かわいた', [], 13)}${tag2(42, 182, 'あたたかい', 'しめった', [], 13)}`);

  // ---------- ちりを つかまえる ----------
  {
    const dust = (x, y, s, r = 0) => g(x, y, s, '<path d="M-7 -2L-3 -7L3 -6L7 -1L5 6L-2 7L-7 4Z" fill="#7d766c"/><path d="M-7 -2L-3 -7L3 -6L1 -1L-4 1Z" fill="#a59c90"/>', r);
    const W0 = 'M0 124Q20 116 40 124T80 124T120 124T160 124T200 124T240 124T280 124T320 124';
    add('nsb-clean', '320 230', 'はなみずの ねばねばが ちりを つかまえ、こまかい けが はなみずを はこぶ', `${bg(230, '#dcebee')}${st('M14 30C50 20 70 40 104 30M196 40C230 28 256 48 300 36', WHITE, 5, ' opacity=".8"')}
      ${dust(46, 40, 1, 20)}${dust(92, 66, .8, 70)}${dust(292, 74, .9, 40)}${st('M46 54V70M92 78V92M292 86V98', '#a59c90', 2.5, ' stroke-dasharray="2 6"')}
      <path d="${W0}V170H0Z" fill="#f3dd92"/>${st(W0, '#fbf0c4', 5)}<path d="M0 158H320V230H0Z" fill="#eab0aa"/>
      ${st(Array.from({ length: 27 }, (_, i) => `M${4 + i * 12} 164C${5 + i * 12} 154 ${8 + i * 12} 148 ${14 + i * 12} ${144 - (i % 3)}`).join(''), '#c97770', 3)}
      <path d="${Array.from({ length: 9 }, (_, i) => `M${i * 36 + 2} 166Q${i * 36 + 2} 162 ${i * 36 + 6} 162H${i * 36 + 30}Q${i * 36 + 34} 162 ${i * 36 + 34} 166V204H${i * 36 + 2}Z`).join('')}" fill="#f4c6c0"/><path d="${Array.from({ length: 9 }, (_, i) => `M${i * 36 + 13} 186a5 6 0 1 0 10 0a5 6 0 1 0 -10 0`).join('')}" fill="#d98f8b"/>
      ${dust(42, 128, 1.1, 0)}${dust(112, 131, 1, 50)}${dust(176, 128, 1.2, 110)}${dust(258, 130, 1, 30)}
      ${arrow(222, 98, 90, 88, '#e08a4a', 11)}${T(166, 80, 'ちりを はこぶ', 14)}
      ${tag(214, 24, 'ちり', 292, 74, 13)}${tag(82, 184, 'ねばねば', 82, 137, 13)}${tag(226, 184, 'こまかい け', 218, 152, 13)}${T(160, 221, 'はなの なかの かべ', 12.5)}`);
  }

  // ---------- においの センサー ----------
  {
    const petal = (x, y, r, c, d) => `<path d="${[0, 72, 144, 216, 288].map(a => { const t = a / 57.3; return `M${f1(x + Math.sin(t) * r - r * .75)} ${f1(y - Math.cos(t) * r)}a${f1(r * .75)} ${f1(r * .75)} 0 1 0 ${f1(r * 1.5)} 0a${f1(r * .75)} ${f1(r * .75)} 0 1 0 ${f1(-r * 1.5)} 0`; }).join('')}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${f1(r * .6)}" fill="${d}"/>`;
    const X = a => 214 - a * 1.75, Y = a => 118 + a * 1.75;
    const dots = [[72, 172], [84, 160], [70, 150], X(66) && [X(66), Y(15)], [X(58), Y(6)], [X(50), Y(-3)], [X(41), Y(-9)], [X(32), Y(-14)], [X(22), Y(-15)], [X(12), Y(-14)]];
    add('nsb-smell', '320 246', 'においを かんじる ところは はなの なかの いちばん うえ', `${bg(246, '#cfe3d8')}<path d="M0 206Q60 192 130 206T320 200V246H0Z" fill="#a9c79a"/>
      <g transform="translate(428 0) scale(-1 1)">${cutN(214, 118, 1.75, { hair: 'c', extra: `<path d="M1 -14Q20 -24 41 -14" stroke="#e5b844" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M8 -15v5M15 -17v5M22 -18v5M29 -17v5M36 -15v5" stroke="#c99a35" stroke-width="1.600" stroke-linecap="round"/>` })}</g>
      ${st('M44 246C42 222 46 206 42 188', '#4f8f6c', 6)}<path d="M44 232C26 232 18 220 16 210C32 210 42 218 44 232Z" fill="#5f9f7f"/>${petal(42, 178, 17, '#eda9a0', '#e5b844')}
      ${dots.map(([x, y]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="4" fill="#e08a4a"/><circle cx="${f1(x - 1.2)}" cy="${f1(y - 1.400)}" r="1.400" fill="#fbdcb8"/>`).join('')}
      ${tag(248, 44, 'においの センサー', f1(X(16)), f1(Y(-18.500)), 13)}${tag(48, 116, 'におい', 70, 150, 13)}`);
  }
})();
