// 場面の図：リモコンの あいずと ボタン（remote-signal-code・remote-buttons の 24枚）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, plant, person, add } = window.AHA_SCENE;
  const lb = s => `<g class="lb">${s}</g>`;
  const RED = '#c9634e', LIT = '#ee8a78', BLUE = '#8fc0dc', GOLD = '#f0c95a', SKIN = '#f3cfae', SK2 = '#dfb08e', DARK = '#3d4659';
  const R = (x, y, w, h, c, rx = 0) => `<rect x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" width="${+w.toFixed(1)}" height="${+h.toFixed(1)}"${rx ? ` rx="${rx}"` : ''} fill="${c}"/>`;
  // リモコン。原点が中心、上が光る先（remote-signal-code と同じ）
  const remote = (x, y, s, r = 0, lit = '#8e4a4a') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-6 -56H6V-51H-6Z" fill="${lit}"/><path d="M-16 -44Q-16 -52 -8 -52H8Q16 -52 16 -44V44Q16 52 8 52H-8Q-16 52 -16 44Z" fill="#4a5056"/><path d="M8 -52Q16 -52 16 -44V44Q16 52 8 52Q12 48 12 42V-44Q12 -50 8 -52Z" fill="#33383d"/><circle cy="-38" r="5" fill="${RED}"/>${[0, 1, 2].map(i => [-8, 0, 8].map(a => `<circle cx="${a}" cy="${-22 + i * 11}" r="3.400" fill="#dfe5e7"/>`).join('')).join('')}<rect x="-10" y="14" width="7" height="18" rx="3.500" fill="#6a98bd"/><rect x="3" y="14" width="7" height="18" rx="3.500" fill="#e5b844"/></g>`;
  const tv = (x, y, w, h, on) => `${R(x + w / 2 - 14, y + h, 28, 7, '#4a5056')}${R(x, y, w, h, '#33383d', 3)}${on ? `${R(x + 4, y + 4, w - 8, h - 11, '#bfe0ee')}<path d="M${x + 4} ${y + h - 20}Q${x + w * 0.4} ${y + h - 34} ${x + w - 4} ${y + h - 18}V${y + h - 7}H${x + 4}Z" fill="#8fb583"/><circle cx="${x + w - 20}" cy="${y + 16}" r="7" fill="#f2cf6b"/><ellipse cx="${x + w * 0.42}" cy="${y + h - 29}" rx="13" ry="9" fill="${WHITE}"/><circle cx="${x + w * 0.42 + 10}" cy="${y + h - 33}" r="5" fill="#4a4f52"/><path d="M${x + w * 0.42 - 6} ${y + h - 22}v6M${x + w * 0.42 + 5} ${y + h - 22}v6" stroke="#4a4f52" stroke-width="2"/>` : `${R(x + 4, y + 4, w - 8, h - 11, '#4d565c')}<path d="M${x + 4} ${y + 4}h${w * 0.4}l-${w * 0.2} ${h - 11}h-${w * 0.2}z" fill="${WHITE}" opacity=".1"/>`}<circle cx="${x + w / 2}" cy="${y + h - 3.5}" r="2" fill="${on ? LIT : '#7a4a44'}"/>`;
  // 上から おりてくる ゆび。(x, y) が ゆびさき
  const finger = (x, y, s = 1, top = 60) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 ${-top}C-16 -36 -17 -22 -14 -11Q-10 0 1 0T15 -11C18 -22 17 -36 16 ${-top}Z" fill="${SKIN}"/><path d="M8 ${-top}C10 -36 10 -16 4 -.3Q12 -2 15 -11C18 -22 17 -36 16 ${-top}Z" fill="${SK2}"/><path d="M-8 -18Q-8 -26 0 -26T8 -18L6 -8Q0 -3 -6 -8Z" fill="#f9e3d6"/></g>`;
  // ゴムの ボタンの 断面。(x, y) が きばんの 上の面、d は しずんだ ふかさ（0〜10、10で せってんに さわる）
  const btn = (x, y, d, s = 1, c = RED) => {
    const [m, l, k] = c === RED ? [RED, '#e08e7a', '#a84c39'] : c;
    const cb = -18 + d, bx = 28 + d * 0.5, by = -14 - d * 0.3;
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 0V-2H-3V0ZM3 0V-2H10V0Z" fill="${GOLD}"/><path d="M-43 -4.500H-28V0H-43Z" fill="${m}"/><path d="M28 -4.500H43V0H28Z" fill="${k}"/><path d="M-29 -2.500Q${-bx} ${by} -14 ${cb - 2}" stroke="${m}" stroke-width="4" fill="none"/><path d="M29 -2.500Q${bx} ${by} 14 ${cb - 2}" stroke="${k}" stroke-width="4" fill="none"/><path d="M-11 ${cb - 1}H11V${cb + 6}H-11Z" fill="#23272a"/><path d="M-16 ${cb}V${cb - 22}Q-16 ${cb - 28} -10 ${cb - 28}H10Q16 ${cb - 28} 16 ${cb - 22}V${cb}Z" fill="${m}"/><path d="M8 ${cb - 28}H10Q16 ${cb - 28} 16 ${cb - 22}V${cb}H10V${cb - 22}Q10 ${cb - 27} 8 ${cb - 28}Z" fill="${k}"/><path d="M-12 ${cb - 23}Q-12 ${cb - 25.5} -9 ${cb - 25.5}H4" stroke="${l}" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  };
  const top = (y, d, s) => y + (-46 + d) * s;
  const board = (x, w, y, h = 11) => `${R(x, y, w, h, '#4d9270')}${R(x, y + h * 0.55, w, h * 0.45, '#33704f')}`;
  // くしの 2ほんの せん（上から みた ところ）。たがいに さわらない
  const comb = (x, y, s, c1, c2 = c1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke-width="3.500"><path d="M-40 -20H24M-24 -20V13M-8 -20V13M8 -20V13M24 -21.700V13" stroke="${c1}"/><path d="M40 20H-16M-16 21.700V-13M0 20V-13M16 20V-13" stroke="${c2}"/></g>`;
  const bars = (x, y, h, seq, c = LIT) => { let p = x, o = ''; seq.forEach((w, i) => { if (i % 2 === 0) o += R(p, y, w, h, c, 1.5); p += w; }); return o; };
  // ながさを はかる しるし
  const span = (a, b, y, c, w = 2.4) => `<path d="M${a} ${y - 4}V${y + 4}M${b} ${y - 4}V${y + 4}M${a} ${y}H${b}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
  // でんち。(x, y) が まんなか、上が プラス（でっぱり）
  const cell = (x, y, s, c, r = 0, sign = true) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-5 -42H5V-36H-5Z" fill="#c9d2d6"/><path d="M2 -42H5V-36H2Z" fill="#8f9ba1"/><rect x="-14" y="-37" width="28" height="74" rx="3" fill="${c[0]}"/><path d="M7 -37H11Q14 -37 14 -34V34Q14 37 11 37H7Z" fill="${c[1]}"/><path d="M-14 -34Q-14 -37 -11 -37H11Q14 -37 14 -34V-20H-14Z" fill="${c[2]}"/><path d="M-9 -16V32" stroke="${WHITE}" stroke-width="2.500" opacity=".35" stroke-linecap="round"/><path d="M-11 37H11V39H-11Z" fill="#a9b3b7"/>${sign ? `<path d="M-4.500 -28.500H4.500M0 -33V-24M-4.500 29H4.500" stroke="${WHITE}" stroke-width="2.600"/>` : ''}</g>`;
  const MANG = ['#4b545a', '#343b40', '#2f3539'], ALK = [RED, '#a84c39', '#d9ab52'];
  const table = (h, c = '#d3aa7c', d = '#c0935f') => `${bg(h, c)}<path d="M0 ${h * 0.24}H320M0 ${h * 0.5}H320M0 ${h * 0.76}H320M90 0V${h * 0.24}M230 ${h * 0.24}V${h * 0.5}M60 ${h * 0.5}V${h * 0.76}M250 ${h * 0.76}V${h}" stroke="${d}" stroke-width="1.600"/>`;

  // ---------- あいず ----------
  {
    const k = 46, row = (y, c, seq, name, zero, one, w) => `${R(8, y - 4, 304, 52, c, 8)}${remote(60, y + 32, 0.44, 90, LIT)}${R(119, y + 14, 189, 30, DARK, 4)}${bars(124, y + 19, 20, seq.map(v => v * k))}${lb(T(60, y + 14, name, 13, '', 'middle', 700) + T(124 + zero * k / 2, y + 10, '0', 13, '', 'middle', 700) + T(124 + (zero + one / 2) * k, y + 10, '1', 13, '', 'middle', 700))}${w.map(([a, b, cc]) => span(124 + a * k, 124 + b * k, y + 29, cc)).join('')}`;
    const T1 = 0.43, Y = '#ffe08a';
    add('rc-formats', '320 250', 'エヌイーシーほうしきとかせいきょうほうしきはやすみのながさで、ソニーほうしきはひかるながさで0と1をわける', `
      ${bg(250, '#e4d3b5')}${R(0, 0, 320, 142, '#cfe0dc')}
      ${row(12, '#f3ead6', [0.56, 0.56, 0.56, 1.69, 0.56], 'エヌイーシー', 1.12, 2.25, [[0.56, 1.12, BLUE], [1.68, 3.37, BLUE]])}
      ${row(68, '#f3ead6', [T1, T1, T1, T1 * 3, T1], 'かせいきょう', T1 * 2, T1 * 4, [[T1, T1 * 2, BLUE], [T1 * 3, T1 * 6, BLUE]])}
      ${row(156, '#f7e6cf', [0.6, 0.6, 1.2, 0.6], 'ソニー', 1.2, 1.8, [[0, 0.6, '#7b2f22'], [1.2, 2.4, '#7b2f22']])}
      ${tag(160, 131, 'やすみの ながさで わける', null, null, 13, '#4f7fa8')}
      ${tag(160, 223, 'ソニーは ひかる ながさで わける', null, null, 13)}`);
  }

  add('rc-aeha-1987', '320 240', '1987ねん7がつ、かでんせいひんきょうかいが、リモコンかでんのごどうさをふせぐきまりをだした', `
    ${room(240, 172, '#dfe9dc', '#cfa67a')}
    ${R(214, 24, 88, 30, '#f2f0e8', 5)}${R(214, 44, 88, 10, '#c9d0cd', 4)}${R(222, 47, 72, 3, '#8d9ca4', 1.5)}
    ${R(6, 146, 100, 34, '#b0835a')}${R(6, 144, 100, 5, '#c79a6e')}${tv(14, 88, 82, 50, true)}
    ${R(230, 144, 84, 36, '#b0835a')}${R(230, 142, 84, 5, '#c79a6e')}${R(240, 122, 60, 20, '#4a5056', 3)}${R(246, 128, 30, 5, '#2f3336', 1)}<circle cx="290" cy="132" r="3" fill="${BLUE}"/>
    ${shadow(163, 194, 64, 6)}
    <path d="M112 40L218 34V188L112 196Z" fill="#a84c39"/><path d="M106 34H208L212 38V192H106Z" fill="#f6ecd4"/><path d="M106 34H113V192H106Z" fill="#d8c6a0"/><path d="M106 34H208L212 38V46H106Z" fill="${RED}"/>
    <path d="M124 134H198M124 146H198M124 158H186M124 170H198" stroke="#cdbb95" stroke-width="3" stroke-linecap="round"/>
    ${remote(158, 112, 0.32, 60)}<path d="M177 100L186 95M180 108H190M173 94L176 89" stroke="${LIT}" stroke-width="2.500" stroke-linecap="round"/>
    ${lb(T(162, 66, 'ごどうさ', 16, '', 'middle', 700) + T(162, 83, 'ぼうし', 14, '', 'middle', 700))}
    ${remote(48, 208, 0.5, 76)}
    ${lb(T(196, 218, '1987ねん 7がつ', 13.5, '', 'middle', 700) + T(196, 234, 'かでんせいひんきょうかい', 12.5))}`);

  // でんしんの うつ きかい（電鍵）。(x, y) が 台の 下の まんなか
  const key = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-46 -8H46V0H-46Z" fill="#8a5a3c"/><path d="M-46 -8H46V-5H-46Z" fill="#a8744f"/><path d="M-6 -8V-22H10V-8Z" fill="#b98f3a"/><path d="M4 -8V-22H10V-8Z" fill="#96722b"/><path d="M-34 -8V-13H-28V-8Z" fill="#b98f3a"/><path d="M-44 -21L38 -25V-20L-44 -16Z" fill="#e0b85a"/><path d="M-31 -18V-14" stroke="#96722b" stroke-width="4"/><path d="M-42 -20V-29" stroke="#3f464b" stroke-width="4"/><ellipse cx="-42" cy="-31" rx="11" ry="4.500" fill="#2f3539"/><ellipse cx="-43" cy="-32.500" rx="7" ry="2" fill="#5d676d"/><path d="M34 -8V-20" stroke="#96722b" stroke-width="4"/></g>`;
  {
    const u = 12, g = '#4f7fa8', d = (x, y, n = 1) => R(x, y, u * n, 16, '#4a3f38', 3);
    const pair = (x, y, n) => `${d(x, y)}${d(x + u * (n + 1), y)}${span(x + u, x + u * (n + 1), y + 8, g, 2)}`;
    add('rc-morse-itu', '320 244', 'モールスしんごうは、ながいせんがみじかいてんの3ばい、おなじ じの なかの すきまは てん1つぶん、じとじのすきまはてん3つぶん、ことばとことばのすきまはてん7つぶん', `
      ${bg(244, '#d9c7a4')}${R(0, 0, 320, 78, '#c5d3cd')}${R(0, 74, 320, 5, '#b48a5e')}
      ${R(0, 79, 320, 165, '#c99f70')}<path d="M0 158H320" stroke="#b48a5e" stroke-width="1.600"/>
      ${shadow(252, 79, 52, 5)}${key(252, 78, 1.05)}
      ${tag(112, 24, 'モールスの ながさの きまり', null, null, 13)}
      <path d="M0 91H320V150H0Z" fill="#f4e6c6"/><path d="M0 91H320V94H0ZM0 147H320V150H0Z" fill="#dfcaa0"/>
      <path d="M0 168H320V234H0Z" fill="#f4e6c6"/><path d="M0 168H320V171H0ZM0 231H320V234H0Z" fill="#dfcaa0"/>
      ${d(38, 102)}${d(94, 102, 3)}<path d="M106 102v16M118 102v16" stroke="#8f8378" stroke-width="1"/>
      ${pair(20, 180, 1)}${pair(82, 180, 3)}${pair(178, 180, 7)}
      ${lb(T(44, 136, 'トン 1', 13) + T(112, 136, 'ツー 3', 13) + T(236, 116, 'すきまも', 13) + T(236, 135, 'てんで かぞえる', 13) + T(38, 216, '1', 14, g, 'middle', 700) + T(112, 216, 'じと じ 3', 12.5) + T(232, 216, 'ことばと ことば 7', 12.5))}`);
    add('rc-morse-vs-nec', '320 244', 'モールスしんごうとソニーほうしきはひかっているながさでよむ。エヌイーシーほうしきはひかりのながさはおなじで、やすみのながさでよむ', `
      ${bg(244, '#dccaa6')}${R(0, 120, 320, 124, '#c9dcd8')}
      ${R(0, 60, 320, 60, '#c99f70')}${R(0, 58, 320, 5, '#b48a5e')}
      ${R(0, 204, 320, 40, '#cfa67a')}${R(0, 201, 320, 4, WHITE)}
      ${shadow(66, 87, 50, 5)}${key(66, 86, 0.95)}${remote(66, 184, 0.6, 90, LIT)}${shadow(66, 206, 38, 4)}<path d="M48 193h36v13h-36z" fill="#b0835a"/>
      ${R(124, 40, 184, 42, DARK, 5)}${bars(139, 50, 22, [18, 18, 54, 18, 18])}
      ${span(139, 157, 61, '#7b2f22', 2)}${span(175, 229, 61, '#7b2f22', 2)}${span(247, 265, 61, '#7b2f22', 2)}
      ${R(124, 158, 184, 42, DARK, 5)}${bars(139, 168, 22, [18, 18, 18, 54, 18])}
      ${span(157, 175, 179, BLUE, 2)}${span(193, 247, 179, BLUE, 2)}
      ${tag(78, 22, 'モールス・ソニー', null, null, 13.5)}${tag(216, 100, 'ひかる ながさを よむ', null, null, 13)}
      ${tag(66, 142, 'エヌイーシー', null, null, 13.5)}${tag(216, 220, 'やすみの ながさを よむ', null, null, 13)}`);
  }

  {
    const hand = (x, y) => `<path d="M${x - 15} ${y + 44}L${x - 16} ${y + 6}Q${x - 18} ${y - 12} ${x - 11} ${y - 14}H${x + 12}Q${x + 20} ${y - 8} ${x + 17} ${y + 10}L${x + 15} ${y + 44}Z" fill="${SK2}"/>`;
    const grip = (x, y, c) => `<path d="M${x + 5} ${y - 6}h11q4 0 4 4t-4 4h-11zM${x + 5} ${y + 3}h11q4 0 4 4t-4 4h-11zM${x + 5} ${y + 12}h10q4 0 4 4t-4 4h-10z" fill="${SKIN}"/><path d="M${x - 17} ${y + 24}Q${x - 21} ${y + 2} ${x - 14} ${y - 12}Q${x - 6} ${y - 22} ${x - 3} ${y - 14}Q${x - 8} ${y - 2} ${x - 5} ${y + 24}Z" fill="${SKIN}"/><path d="M${x - 21} ${y + 24}H${x + 21}V${y + 50}H${x - 21}Z" fill="${c}"/>`;
    const one = (x, on, c, s) => `${R(x - 58, 100, 116, 28, '#b0835a')}${R(x - 58, 98, 116, 5, '#c79a6e')}${tv(x - 47, 30, 94, 62, on)}
      ${hand(x, 208)}${remote(x, 196, 0.62, 0, LIT)}${grip(x, 212, c)}<path d="M${x} 157V96" stroke="${LIT}" stroke-width="3" stroke-dasharray="3 5 9 5"/>`;
    const badge = (x, y, ok) => `<circle cx="${x}" cy="${y}" r="11" fill="${ok ? '#4f9a74' : RED}"/><path d="${ok ? `M${x - 5} ${y}l4 4.500l7 -8.500` : `M${x - 4.5} ${y - 4.5}l9 9M${x + 4.5} ${y - 4.5}l-9 9`}" stroke="#fff" stroke-width="2.800" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    const sig = (x, s, c) => lb(`<rect x="${x - 24}" y="128" width="48" height="22" rx="4" fill="${c}"/>${T(x, 144, s, 14, '#fff', 'middle', 700)}`);
    add('rc-wrong-maker', '320 250', 'メーカーのばんごうがちがうあいずは「じぶんあてではない」ので、テレビはうごかない', `
      ${room(250, 122, '#dfe9dc', '#d8bd97')}<path d="M160 0H320V118H160Z" fill="#e9dccb"/><path d="M160 126H320V250H160Z" fill="#ccae86"/>
      ${one(80, true, '#6a98bd')}${one(240, false, '#e09d62')}
      ${sig(80, 'エー', '#4f7fa8')}${sig(240, 'ビー', '#b5713a')}
      ${badge(134, 88, true)}${badge(294, 88, false)}
      ${tag(80, 16, 'エーしゃ うごく', null, null, 12.5)}${tag(240, 16, 'エーしゃ うごかない', null, null, 12.5)}`);
  }

  // ひらいた せつめいしょ
  const book = (x, y, w, h, id = '') => `<path d="M${x + 5} ${y + 6}h${w}v${h}h-${w}z" fill="#2a2924" opacity=".16"/><path d="M${x - 5} ${y + 3}H${x + w + 5}V${y + h + 4}H${x - 5}Z" fill="#4f7fa8"/><path d="M${x} ${y}H${x + w}V${y + h}H${x}Z" fill="#fbf3df"/><path d="M${x} ${y}h9v${h}h-9z" fill="#e6d8b8"/>`;
  {
    const row = (y, a, b) => T(150, y, a, 13, '', 'start') + T(296, y, b, 14, '#3f6d94', 'end', 700);
    add('rc-multi-remote', '320 236', 'マルチリモコンは、つかうまえにテレビのメーカーコードをせっていする', `
      ${table(236)}${book(128, 24, 178, 152)}
      ${R(137, 24, 169, 30, '#cfe0ea')}<path d="M146 88H298M146 120H298M146 152H298" stroke="#d9c9a4" stroke-width="1.600"/>
      ${lb(T(221, 44, 'メーカーコード', 15, '', 'middle', 700) + row(79, 'エーしゃ', '01 02 03') + row(111, 'ビーしゃ', '04 05') + row(143, 'シーしゃ', '06'))}
      <ellipse cx="66" cy="112" rx="34" ry="80" fill="#2a2924" opacity=".14"/>${remote(60, 104, 1.45)}
      <path d="M0 236V178C14 158 34 128 53 95Q60 84 66 91T64 108C56 130 54 150 62 170Q68 196 44 236Z" fill="${SKIN}"/><path d="M64 108C56 130 54 150 62 170Q68 196 44 236H34Q56 200 50 172Q46 140 64 108Z" fill="${SK2}"/><path d="M55 97Q61 88 65 94L60 104Q55 103 55 97Z" fill="#f9e3d6"/>
      ${tag(214, 210, 'おなじ メーカーでも いくつも', null, null, 13)}`);
    add('rc-look-codes', '320 246', 'みてみよう：せつめいしょのメーカーコードのひょうで、ひとつのメーカーにばんごうがいくつならぶか、よそうしてからさがす', `
      ${room(246, 150, '#dfe9dc', '#cfa67a')}${R(18, 20, 52, 46, '#b0835a', 2)}${R(23, 25, 42, 36, '#bfe0ee')}<path d="M44 25v36M23 43h42" stroke="${WHITE}" stroke-width="2.500"/>
      ${shadow(50, 206, 26)}${person(50, 206, 2.3, { top: '#e5b844', bottom: '#4f6f8c', arm: `<path d="M-6 -21.500L-8.600 -13.500" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="${SKIN}"/><path d="M6 -21L13 -20.500" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="15.500" cy="-20.500" r="1.900" fill="${SKIN}"/>` })}
      ${book(98, 20, 208, 172)}
      <path d="M190 58H300V84H190Z" fill="#fbe19a"/><path d="M114 56H298M114 86H298M114 116H298M114 146H298M114 176H298M186 30V184" stroke="#d9c9a4" stroke-width="1.600"/>
      ${[45, 105, 135, 165].map((y, i) => `<path d="M198 ${y}h${[40, 62, 22, 46][i]}" stroke="#d9d0b8" stroke-width="7" stroke-linecap="round" stroke-dasharray="${i % 2 ? '14 12' : '12 14'}"/>`).join('')}
      ${lb([48, 76, 108, 138, 168].map(y => T(116, y, 'メーカー', 13, '', 'start')).join('') + T(245, 77, '？ ？ ？', 17, '#b5713a', 'middle', 700))}
      ${tag(202, 222, 'いくつ ならぶかな', null, null, 15)}`);
  }

  {
    const plate = (x, y, w) => `${R(x - w / 2, y, w, 12, '#ffe08a', 3)}<path d="M${x - w / 2 + 5} ${y + 6}h${w - 10}" stroke="#8a7a69" stroke-width="3" stroke-dasharray="5 2.500"/>`;
    add('rc-look-compare', '320 246', 'みてみよう：いえのリモコンをならべて、メーカーのなまえをくらべる', `
      ${bg(246, '#8fb1a6')}<path d="M0 0H320V20H0Z" fill="#7da094"/><rect x="10" y="40" width="300" height="170" rx="16" fill="#b0835a"/><rect x="10" y="36" width="300" height="168" rx="16" fill="#d3aa7c"/><path d="M12 92H308M12 148H308" stroke="#c0935f" stroke-width="1.600"/>
      ${[62, 160, 258].map(x => `<ellipse cx="${x + 5}" cy="124" rx="27" ry="70" fill="#2a2924" opacity=".13"/>`).join('')}
      ${remote(62, 116, 1.3)}${plate(62, 164, 30)}
      <path d="M137 58Q137 48 147 48H173Q183 48 183 58V174Q183 184 173 184H147Q137 184 137 174Z" fill="#a9b6bc"/><path d="M174 48Q183 48 183 58V174Q183 184 173 184Q177 180 177 172V58Q177 50 174 48Z" fill="#7f8e96"/>${R(152, 44, 16, 5, '#8e4a4a', 1)}<circle cx="147" cy="60" r="4.500" fill="${RED}"/>${[0, 1, 2, 3].map(i => [146, 157, 168].map(a => R(a - 4, 72 + i * 10, 8, 6, '#4a5056', 2)).join('')).join('')}<circle cx="157" cy="133" r="15" fill="#4a5056"/><path d="M152 125l13 8l-13 8z" fill="#dfe5e7"/>${plate(158, 164, 32)}
      <path d="M233 60Q233 52 241 52H275Q283 52 283 60V172Q283 182 273 182H243Q233 182 233 172Z" fill="#f4f1e8"/><path d="M274 52Q283 52 283 60V172Q283 182 273 182Q276 178 276 170V60Q276 54 274 52Z" fill="#cfd3cf"/>${R(247, 48, 16, 5, '#8e4a4a', 1)}${R(239, 60, 32, 30, '#b7c9b2', 3)}<path d="M247 68v14M252 68h8v14h-8zM252 75h8" stroke="#4c5b4c" stroke-width="2" fill="none"/>${R(240, 98, 30, 14, '#e09d62', 7)}${R(240, 118, 13, 10, '#8dbbd3', 4)}${R(257, 118, 13, 10, '#8dbbd3', 4)}${R(240, 134, 13, 10, '#c9d0cd', 4)}${R(257, 134, 13, 10, '#c9d0cd', 4)}${plate(255, 164, 30)}
      ${tag(160, 19, 'メーカーの なまえを くらべる', null, null, 14)}
      ${tag(62, 226, 'テレビ', null, null, 13)}${tag(160, 226, 'レコーダー', null, null, 13)}${tag(258, 226, 'エアコン', null, null, 13)}`);
  }

  // ---------- ゴムの ボタン ----------
  {
    // ゴムの ボタンを ななめ上から
    const cap = (x, y, r, c, l, k) => `<ellipse cx="${x}" cy="${y + 3}" rx="${r + 5}" ry="${r * 0.56 + 3}" fill="#c9bda8"/><path d="M${x - r} ${y - 11}V${y}A${r} ${r * 0.56} 0 0 0 ${x + r} ${y}V${y - 11}Z" fill="${k}"/><path d="M${x - r} ${y - 11}V${y}A${r} ${r * 0.56} 0 0 0 ${x + r * 0.2} ${(y + r * 0.55).toFixed(1)}V${y - 11}Z" fill="${c}"/><ellipse cx="${x}" cy="${y - 11}" rx="${r}" ry="${r * 0.56}" fill="${l}"/>`;
    const G = ['#b9c2c6', '#e4e9ea', '#8f9ba1'];
    let caps = '';
    for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) { const c = i === 0 && j === 0 ? [RED, '#e08e7a', '#a84c39'] : i === 4 ? [['#6a98bd', '#9cc0da', '#4f7fa8'], ['#e5b844', '#f3d57d', '#c2962f'], ['#5f9f7f', '#8fc3a6', '#467f62']][j] : G; caps += cap(72 + i * 46 - j * 10, 112 + j * 33, 14, ...c); }
    add('rc-rubber-sheet', '320 264', 'リモコンのボタンは、1まいにつながったシリコーンゴムでできている', `
      ${table(264, '#c99f70', '#b98d5c')}
      <path d="M66 20H300Q310 20 308 30L300 70Q298 78 288 78H54Q44 78 46 68L54 28Q56 20 66 20Z" fill="#33383d"/><path d="M66 16H300Q310 16 308 26L300 64Q298 72 288 72H54Q44 72 46 62L54 26Q56 16 66 16Z" fill="#4a5056"/>
      ${[0, 1, 2].map(j => [0, 1, 2, 3, 4].map(i => `<ellipse cx="${88 + i * 45 - j * 3}" cy="${30 + j * 14}" rx="12" ry="5" fill="#22262a"/>`).join('')).join('')}
      <path d="M46 98H290L270 206H12Z" fill="#2a2924" opacity=".17"/>
      <path d="M44 88H290Q296 88 295 94L280 190Q278 197 282 203Q270 204 262 198H22Q14 198 16 190L34 96Q36 88 44 88Z" fill="#ddd2bd"/><path d="M16 190Q14 198 22 198H262Q270 204 282 203V207Q268 209 260 203H20Q12 203 13 194Z" fill="#b8ab92"/><path d="M280 190Q278 197 282 203L300 196Q296 184 286 160Z" fill="#c9bda8"/>
      ${caps}
      ${tag(62, 213, 'シリコーンゴム', 122, 195, 12.5)}
      ${lb(T(160, 241, '1まいの ゴムに ボタンが ならぶ', 13.5, '', 'middle', 700) + T(160, 257, '（ふつうは でんきを とおさない）', 12))}`);

    const back = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#a84c39"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#e08e7a" stroke-width="2"/><circle cx="${x + 1}" cy="${y + 1.500}" r="${r * 0.8}" fill="${RED}"/><circle cx="${x + 1.5}" cy="${y + 3}" r="${r * 0.52}" fill="#7f3527"/><circle cx="${x}" cy="${y}" r="${r * 0.5}" fill="#23272a"/><path d="M${x - r * 0.34} ${y - r * 0.12}A${r * 0.36} ${r * 0.36} 0 0 1 ${x} ${(y - r * 0.36).toFixed(1)}" stroke="#5d676d" stroke-width="2.400" fill="none" stroke-linecap="round"/>`;
    const pt = [[-14, -8], [-6, -15], [4, -10], [13, -5], [-10, 4], [0, -1], [8, 6], [-3, 12], [15, 8], [-17, 0], [3, 18], [-9, 15]];
    add('rc-carbon-pill', '320 240', 'ボタンのうらに、すみをまぜたくろいゴムのまる（カーボンピル）がついている', `
      ${table(240)}
      <path d="M36 62H262L268 204H30Z" fill="#2a2924" opacity=".16"/>
      <path d="M46 50H212Q236 46 262 60Q258 78 264 92V186Q264 194 256 194H42Q34 194 34 186V62Q34 50 46 50Z" fill="#d98472"/><path d="M34 180V186Q34 194 42 194H256Q264 194 264 186V180Q264 188 256 188H42Q34 188 34 180Z" fill="#a84c39"/>
      ${back(66, 84, 19)}${back(66, 154, 19)}${back(232, 154, 19)}${back(149, 121, 50)}
      ${pt.map(([a, b]) => `<circle cx="${149 + a}" cy="${121 + b}" r="1.700" fill="#8b969c"/>`).join('')}
      <path d="M320 20L292 34C276 40 262 46 250 58Q244 66 252 70T270 68C286 66 300 72 320 74Z" fill="${SKIN}"/><path d="M320 60C300 58 284 56 268 68Q286 66 300 71L320 78Z" fill="${SK2}"/><path d="M252 60Q258 53 266 52L268 60Q258 68 252 66Z" fill="#f9e3d6"/>
      <path d="M306 14L320 8V92L302 84Q296 48 306 14Z" fill="#6a98bd"/>
      ${tag(82, 24, 'うらがえすと', null, null, 14)}
      ${tag(246, 218, 'すみ ＋ ゴム', 162, 129, 14)}`);

    add('rc-carbon-tire', '320 246', 'ゴムにすみのこなをまぜるのは、リモコンのボタンのうらもタイヤもおなじ。ボタンはでんきをとおすため、タイヤはすりへりにくくするため', `
      ${bg(246, '#e2d2b8')}${R(160, 0, 160, 246, '#cfe3ea')}
      ${board(0, 160, 158, 88)}${R(0, 158, 160, 34, '#4d9270')}
      <path d="M8 160H75M85 160H152" stroke="${GOLD}" stroke-width="4"/>${btn(80, 158, 10, 1.7)}
      <path d="M8 160H69V149H91V160H152" stroke="#fff0a8" stroke-width="2" fill="none" stroke-dasharray="5 4"/>
      <path d="M22 130l-10 15h8l-4 11l13 -16h-8l5 -10zM144 130l-10 15h8l-4 11l13 -16h-8l5 -10z" fill="#e5a62f"/>
      <path d="M160 178H320V246H160Z" fill="#8d969b"/><path d="M160 178H320V182H160Z" fill="#a7afb3"/>
      <path d="M160 60H292Q320 62 320 92V146H296A53 53 0 0 0 192 146H160Z" fill="#6a98bd"/><path d="M160 122H196Q190 132 190 146H160ZM292 122H320V146H298Q298 132 292 122Z" fill="#4f7fa8"/><path d="M160 60H292Q304 61 310 68H160Z" fill="#8fb3d0"/>
      <path d="M194 146A50 50 0 0 1 294 146Z" fill="#33424e"/>${shadow(244, 179, 46, 5, 0.3)}
      <circle cx="244" cy="136" r="43" fill="#2b2f32"/><circle cx="244" cy="136" r="40" fill="none" stroke="#454c51" stroke-width="6" stroke-dasharray="5 4"/><path d="M216 116A35 35 0 0 1 238 101" stroke="#5d676d" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="244" cy="136" r="23" fill="#c9d2d6"/><circle cx="244" cy="136" r="18" fill="#94a1a7"/>${[0, 72, 144, 216, 288].map(a => `<path transform="translate(244 136) rotate(${a})" d="M-3 0L-4 -20H4L3 0Z" fill="#dfe5e7"/>`).join('')}<circle cx="244" cy="136" r="5" fill="#6f7f88"/>
      ${R(159, 0, 2.5, 246, WHITE)}
      ${tag(160, 18, 'ゴム ＋ すみ、ねらいが ちがう', null, null, 14)}
      ${tag(80, 52, 'ボタンの うら', 72, 143, 13)}${tag(244, 48, 'タイヤ', 252, 97, 13)}
      ${tag(80, 220, 'でんきを とおす', null, null, 14)}${tag(240, 220, 'すりへりにくく', null, null, 14)}`);

    // くしの せん：上に よこから、下に 上から
    const cmb = (x, on) => `${on ? finger(x, top(96, 10, 1.05), 0.8, 100) : ''}${btn(x, 96, on ? 10 : 0, 1.05)}
      ${on ? `<g opacity=".5">${comb(x, 170, 1.45, '#fff0a8')}</g><circle cx="${x}" cy="173" r="31" fill="#1b2a24" opacity=".25"/>` : ''}${comb(x, 170, 1.45, on ? '#ffe27a' : '#cfae58')}
      ${on ? `<circle cx="${x}" cy="170" r="29" fill="#23272a" opacity=".72"/><path d="M${x - 19} 160A21 21 0 0 1 ${x - 6} 150" stroke="#7b868c" stroke-width="3" fill="none" stroke-linecap="round"/>${next(x - 50, 141, '#fff6cf')}${next(x + 45, 199, '#fff6cf')}` : ''}`;
    add('rc-comb-contact', '320 250', 'きばんには、くしのはをかみあわせたような2ほんのせんがある。くろいまるがのると、2ほんがつながってでんきがながれる', `
      ${bg(250, '#e2d2b8')}${R(161, 0, 159, 96, '#ecd9b2')}${board(0, 320, 96, 12)}
      ${R(0, 108, 320, 142, '#3f8263')}${R(162, 108, 158, 142, '#4d9270')}
      ${cmb(80, false)}${cmb(240, true)}${R(159, 0, 2.5, 250, WHITE)}
      ${tag(80, 122, 'おす まえ', null, null, 13)}${tag(240, 122, 'おした とき', null, null, 13)}
      ${tag(80, 228, 'はなれている', null, null, 13)}${tag(240, 228, 'くろい まるで つながる', null, null, 12.5)}`);

    const pcb = (x, y, r, c, hi) => { let o = ''; for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) o += `<circle cx="${-26 + i * 52}" cy="${-34 + j * 52}" r="22" fill="#3b7a5b"/><g transform="translate(${-26 + i * 52} ${-34 + j * 52})" fill="none" stroke="${c}" stroke-width="3"><path d="M-19 -13H13M-13 -13V9M-4.500 -13V9M4.500 -13V9M13 -14.500V9"/><path d="M19 13H-9M-9 14.500V-8M0 13V-8M9 13V-8"/></g>`; return `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-54 -62H62V58H-54Z" fill="#2a2924" opacity=".17"/><path d="M-58 -68H58V54H-58Z" fill="#33704f"/><path d="M-58 -68H58V48H-58Z" fill="#4d9270"/>${o}<circle cx="0" cy="-8" r="4" fill="#3a6f55"/><path d="M-50 -62H-10" stroke="${WHITE}" stroke-width="2" opacity=".35"/>${hi}</g>`; };
    const tw = `<path d="M4 -61l2.500 6l6 2.500l-6 2.500l-2.500 6l-2.500 -6l-6 -2.500l6 -2.500zM48 -4l1.800 4.500l4.500 1.800l-4.500 1.800l-1.800 4.500l-1.800 -4.500l-4.500 -1.800l4.500 -1.800z" fill="#fff6cf"/>`;
    add('rc-gold-carbon', '320 230', 'きばんのせってんは、きんめっきのものと、すみのインクをいんさつしたものがある', `
      ${bg(230, '#a9bcc4')}<path d="M20 0V230M60 0V230M100 0V230M140 0V230M180 0V230M220 0V230M260 0V230M300 0V230M0 30H320M0 70H320M0 110H320M0 150H320M0 190H320" stroke="#bccbd1" stroke-width="1.400"/>
      ${pcb(82, 100, -4, '#f3cb55', tw)}${pcb(238, 100, 4, '#262a2d', '')}
      <path d="M156 34L163 34L161 160L158 160Z" fill="#7f8e96" opacity="0"/>
      ${tag(82, 196, 'きんめっき（たしか）', null, null, 12.5)}${tag(238, 196, 'すみの インク（やすい）', null, null, 12)}`);

    add('rc-dome-snap', '320 238', 'ボタンをおすと、ゴムのすそ（ドーム）がきゅうにつぶれて、カクッとなる。はなすともどる', `
      ${bg(238, '#e2d2b8')}${R(0, 0, 320, 40, '#d5e2dc')}<path d="M213 0H320V152H213Z" fill="#f2dfa9"/>
      ${finger(54, top(152, 0, 1.12), 0.85, 150)}${finger(160, top(152, 4, 1.12), 0.85, 150)}${finger(266, top(152, 10, 1.12), 0.85, 150)}
      ${btn(54, 152, 0, 1.12)}${btn(160, 152, 4, 1.12)}${btn(266, 152, 10, 1.12)}
      ${board(0, 320, 152, 12)}${R(0, 164, 320, 74, '#59646b')}
      ${arrow(86, 80, 180, 12, '#e09d62', 7)}${arrow(194, 90, 180, 24, '#e09d62', 9)}${arrow(298, 88, 180, 10, '#e09d62', 7)}
      <path d="M230 120l-9 -6M226 131l-11 -1M302 120l8 -6M306 131l10 -1" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>
      ${tag(54, 182, 'おしはじめ', null, null, 13)}${tag(160, 182, 'おもい', null, null, 13)}${tag(266, 182, 'カクッ', null, null, 16)}
      ${next(107, 182, '#f0b27a')}${next(210, 182, '#f0b27a')}
      <path d="M262 202Q160 222 60 206" stroke="#f0b27a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M50 203L64 198L62 213Z" fill="#f0b27a"/>
      ${tag(160, 216, 'はなすと もどる', null, null, 13)}`);
  }

  {
    // F1 の たかさ 100、F2 の たかさ 50 → てごたえは 50%
    add('rc-snap-graph', '320 262', 'おすのにいちばんちからがいるところ（エフ1）と、つぶれたあと（エフ2）のさがてごたえ。40〜60パーセントがすすめられる', `
      ${bg(262, '#d3e2de')}<path d="M44 26H310V162H44Z" fill="#e6efea"/><path d="M44 62H310M44 87H310M44 112H310M44 137H310" stroke="#cfdfd9" stroke-width="1.400"/>
      <path d="M44 162C78 100 100 62 136 62C166 62 172 112 204 112C244 112 262 90 280 32V162Z" fill="#8fc0dc" opacity=".4"/>
      <path d="M44 24V162H312" stroke="#6b7a80" stroke-width="2.500" fill="none"/><path d="M40 28L44 19L48 28ZM308 158L317 162L308 166Z" fill="#6b7a80"/>
      <path d="M136 62V162M204 112V162" stroke="#8a9aa1" stroke-width="1.600" stroke-dasharray="3 4"/><path d="M136 62H232M204 112H232" stroke="${RED}" stroke-width="1.600" stroke-dasharray="4 3"/>
      <path d="M44 162C78 100 100 62 136 62C166 62 172 112 204 112C244 112 262 90 280 32" stroke="#4f7fa8" stroke-width="4.500" fill="none" stroke-linecap="round"/>
      <path d="M228 65V109" stroke="${RED}" stroke-width="3"/><path d="M223 71L228 62L233 71ZM223 103L228 112L233 103Z" fill="${RED}"/>
      <circle cx="136" cy="62" r="6" fill="${RED}"/><circle cx="204" cy="112" r="6" fill="${RED}"/>
      ${R(0, 184, 320, 78, '#e2d2b8')}${btn(66, 236, 0, 0.72)}${btn(136, 236, 4, 0.72)}${btn(204, 236, 10, 0.72)}${arrow(136, 201, 180, 6, '#e09d62', 6)}${arrow(204, 204, 180, 6, '#e09d62', 6)}${board(0, 320, 236, 26)}
      ${lb(T(12, 16, 'ちから', 12.5, '', 'start') + T(312, 178, 'しずむ ふかさ', 12.5, '', 'end'))}
      ${tag(136, 42, 'エフ1', null, null, 13)}${tag(194, 136, 'エフ2', null, null, 13)}
      ${tag(266, 142, 'さ＝てごたえ', 228, 88, 11.5)}
      ${lb(T(274, 206, '40〜60%が', 13, '', 'middle', 700) + T(274, 224, 'おすすめ', 13))}`);

    const curve = (x, y, dip, c) => `<path d="M${x - 28} ${y}C${x - 20} ${y - 14} ${x - 16} ${y - 28} ${x - 8} ${y - 28}S${x + 2} ${y - 28 + dip} ${x + 10} ${y - 28 + dip}S${x + 20} ${y - 22} ${x + 26} ${y - 34}" stroke="${c}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`;
    add('rc-snap-tradeoff', '320 250', 'てごたえのつよさ（スナップりつ）がちいさいとながもち、おおきいとてごたえはつよいがボタンがもどりにくくひっかかることがある', `
      ${bg(250, '#e2d2b8')}${R(112, 0, 96, 250, '#d3dfc2')}
      ${btn(56, 122, 0, 0.95)}${btn(160, 122, 0, 0.95)}${btn(264, 122, 8, 0.95)}${board(0, 320, 122, 13)}
      <path d="M240 98l-8 -5M288 98l8 -5M238 88l-5 -8M290 88l5 -8" stroke="${RED}" stroke-width="2.600" stroke-linecap="round"/>
      ${R(18, 171, 284, 9, '#b99a6d', 4.5)}${R(112, 168, 96, 15, '#5f9f7f', 5)}<path d="M160 165V186" stroke="${WHITE}" stroke-width="2.500"/>
      <path d="M12 175.500L22 168V183ZM308 175.500L298 168V183Z" fill="#b99a6d"/>
      ${tag(160, 18, 'てごたえの つよさ', null, null, 14.5)}
      ${lb(T(56, 60, 'ながもち', 14, '', 'middle', 700) + T(264, 48, 'カクッと つよい', 12.5, '', 'middle', 700) + T(263, 65, 'もどりにくい ことも', 11.5) + T(56, 158, 'ちいさい', 14) + T(264, 158, 'おおきい', 14))}
      ${tag(160, 204, 'めやす 40〜60%', null, null, 13)}
      ${curve(56, 238, 5, '#6a98bd')}${curve(264, 238, 23, RED)}`);

    add('rc-numbers', '320 260', 'ゴムのボタンは、やく180グラムのおもりくらいのちからでおし、500まんかいよりおおくおせる', `
      ${room(260, 160, '#dce7e6', '#cfa67a')}${R(160, 0, 160, 156, '#ecdcc4')}
      ${shadow(80, 178, 68, 7)}${R(12, 162, 136, 12, '#4a5056', 3)}${R(12, 170, 136, 5, '#33383d', 2)}${btn(80, 162, 2, 1.35)}
      <g transform="translate(-20 0) scale(1.25 1)"><path d="M72 50Q72 42 80 42T88 50L86 58H74Z" fill="#8f9ba1"/><path d="M52 60Q52 56 58 56H102Q108 56 108 60L112 98Q112 102 107 102H53Q48 102 48 98Z" fill="#a9b3b7"/><path d="M94 56H102Q108 56 108 60L112 98Q112 102 107 102H97Q98 76 94 56Z" fill="#7f8b91"/></g>
      ${lb(T(78, 85, '180グラム', 11.5, '', 'middle', 700))}
      ${tag(80, 20, 'おす ちから', null, null, 13.5)}
      ${finger(240, 102, 1, 102)}${arrow(272, 88, 180, 16, '#e09d62', 7)}<path d="M210 88V68" stroke="#e09d62" stroke-width="5" stroke-linecap="round"/><path d="M203 72L210 61L217 72Z" fill="#e09d62"/>
      ${shadow(240, 178, 66, 7)}${R(174, 162, 132, 12, '#4a5056', 3)}${R(174, 170, 132, 5, '#33383d', 2)}${btn(240, 162, 3, 1.35)}
      ${R(159, 0, 2.500, 260, WHITE)}
      ${lb(T(240, 200, '500まんかい', 17, '#a5412f', 'middle', 700) + T(240, 217, 'より おおく おせる', 12.5) + T(240, 236, '1にち 100かいで', 12.5) + T(240, 252, 'やく 137ねん', 12.5) + T(80, 204, 'やく 180グラムの', 13) + T(80, 222, 'おもりを のせた くらい', 12.5))}`);

    // キーマトリクス
    const X = i => 74 + i * 31, Y = j => 26 + j * 34, B = '#8fc7ea', O = '#f0a08a';
    let l = '', c = '';
    for (let i = 0; i < 8; i++) { const p = 132 + i * 11.6; l += `<path d="M${X(i)} 14V148L${p.toFixed(1)} 176V190" stroke="${i === 3 ? '#fff0a8' : B}" stroke-width="${i === 3 ? 3.6 : 2.4}"/>`; }
    for (let j = 0; j < 4; j++) { const a = 20 + j * 9, y = 217 - j * 7; l += `<path d="M304 ${Y(j)}H${a}V${y}H122" stroke="${j === 2 ? '#ffc23d' : O}" stroke-width="${j === 2 ? 3.6 : 2.4}"/>`; }
    for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) c += i === 3 && j === 2 ? `<circle cx="${X(i)}" cy="${Y(j)}" r="13" fill="#ffe08a" opacity=".5"/><circle cx="${X(i)}" cy="${Y(j)}" r="10" fill="#f0c040"/>` : `<circle cx="${X(i) + 1}" cy="${Y(j) + 2}" r="8.500" fill="#2b5c43"/><circle cx="${X(i)}" cy="${Y(j)}" r="8.500" fill="#dfe5e7"/>`;
    add('rc-matrix', '320 258', 'ボタンはたてのせんとよこのせんがまじわるところにならぶ。8ほんと4ほん、あわせて12ほんで32こをよむ', `
      ${bg(258, '#4a5056')}${R(7, 5, 306, 224, '#33704f', 8)}${R(7, 3, 306, 222, '#4d9270', 8)}
      <g fill="none" stroke-linejoin="round">${l}</g>${c}
      ${R(120, 188, 106, 32, '#23272a', 3)}${R(120, 188, 106, 5, '#454c51', 2)}<circle cx="129" cy="212" r="2.500" fill="#5d676d"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => R(130.2 + i * 11.6, 184, 4, 5, '#c9d2d6')).join('')}${[0, 1, 2, 3].map(j => R(116, 194.5 + j * 7, 5, 4, '#c9d2d6')).join('')}
      ${lb(T(173, 211, 'あたま', 13, WHITE) + T(160, 247, 'たて8 × よこ4 ＝ 32こ（せんは 12ほん）', 13.5, WHITE, 'middle', 700))}`);
  }

  {
    const chip = (x, y, on) => `${[-24, -8, 8, 24].map(a => R(x + a - 3, y - 34, 6, 68, '#c9d2d6', 1)).join('')}${R(x - 42, y - 27, 84, 56, '#1f2326', 6)}${R(x - 42, y - 27, 84, 51, on ? '#454f57' : '#363d43', 6)}${on ? `<circle cx="${x - 15}" cy="${y - 5}" r="6.500" fill="${WHITE}"/><circle cx="${x + 15}" cy="${y - 5}" r="6.500" fill="${WHITE}"/><circle cx="${x - 14}" cy="${y - 5}" r="3.500" fill="${INK}"/><circle cx="${x + 16}" cy="${y - 5}" r="3.500" fill="${INK}"/><path d="M${x - 7} ${y + 8}Q${x} ${y + 17} ${x + 7} ${y + 8}Z" fill="${LIT}"/>` : `<path d="M${x - 21} ${y - 4}q6 6 12 0M${x + 9} ${y - 4}q6 6 12 0" stroke="#dfe5e7" stroke-width="2.600" fill="none" stroke-linecap="round"/><ellipse cx="${x}" cy="${y + 10}" rx="3" ry="2.500" fill="#dfe5e7"/>`}<circle cx="${x - 25}" cy="${y + 7}" r="4" fill="${RED}" opacity=".55"/><circle cx="${x + 25}" cy="${y + 7}" r="4" fill="${RED}" opacity=".55"/>`;
    add('rc-sleep-wake', '320 240', 'ボタンをおさないあいだ、なかのあたまはねむっていて、1マイクロアンペアいかしかつかわない。おすとめをさます', `
      ${bg(240, '#3f4c66')}${R(160, 0, 160, 240, '#f3dfae')}
      <path d="M34 18A13 13 0 1 0 50 34A11 11 0 0 1 34 18Z" fill="#f2cf6b"/><circle cx="74" cy="20" r="1.800" fill="#f8efdc"/><circle cx="144" cy="34" r="1.800" fill="#f8efdc"/><circle cx="16" cy="58" r="1.600" fill="#f8efdc"/>
      ${R(0, 78, 160, 100, '#2f5a4a')}${R(160, 78, 160, 100, '#4d9270')}
      <path d="M0 158H50V140M160 158H40" stroke="#4a7a66" stroke-width="2.500" fill="none"/><path d="M192 78V128H208M264 150V164H320M232 150V170H160" stroke="#ffe27a" stroke-width="3" fill="none"/>
      ${chip(76, 128, false)}${chip(248, 128, true)}
      <path d="M200 92l-9 -7M248 86v-6M298 92l8 -7" stroke="#fff6cf" stroke-width="3.500" stroke-linecap="round"/>
      ${finger(196, 58, 0.8, 80)}${R(184, 58, 24, 16, RED, 4)}${R(202, 58, 6, 16, '#a84c39', 3)}${R(176, 73, 40, 6, '#a84c39', 2)}
      ${lb(T(108, 70, 'スヤスヤ', 15, '#f8efdc'))}
      ${tag(272, 42, 'おす', 209, 65, 14)}
      ${tag(80, 197, 'ねむる', null, null, 14)}${tag(80, 222, '1マイクロアンペア いか', null, null, 11.5)}${tag(240, 204, 'めを さます', null, null, 15)}`);

    // うらの ふたを あけた リモコン。2ほんは むきが ぎゃくで、マイナスに ばね
    const spring = (x, y, u) => `<path d="M${x - 7} ${y}h14l-14 ${u * 2.6}h14l-14 ${u * 2.6}h14" stroke="#c9d2d6" stroke-width="2" fill="none"/>`;
    add('rc-no-switch', '320 246', 'ねむっているあいだのでんきがとてもすくないので、でんげんスイッチがなくてもでんちがほとんどへらない', `
      ${bg(246, '#5d7f93')}<path d="M0 60Q80 50 160 60T320 56V246H0Z" fill="#6d91a5"/><path d="M0 60Q80 50 160 60T320 56V66Q240 70 160 70T0 70Z" fill="#83a6b8"/><path d="M160 66Q156 150 162 246" stroke="#5d7f93" stroke-width="3" fill="none"/>
      <path d="M48 28Q48 16 60 16H128Q140 16 140 28V218Q140 232 126 232H62Q48 232 48 218Z" transform="translate(7 6)" fill="#2a2924" opacity=".2"/>
      <path d="M46 28Q46 16 58 16H126Q138 16 138 28V218Q138 232 124 232H60Q46 232 46 218Z" fill="#4a5056"/><path d="M126 16Q138 16 138 28V218Q138 232 124 232Q131 228 131 216V30Q131 20 126 16Z" fill="#33383d"/>
      ${R(55, 72, 70, 122, '#262a2e', 5)}${R(55, 188, 70, 6, '#3b4248', 3)}${R(58, 76, 64, 3, '#c9d2d6')}${R(58, 185, 30, 3, '#c9d2d6')}${R(92, 185, 30, 3, '#c9d2d6')}
      ${cell(73, 126, 1.12, ['#5f9f7f', '#467f62', '#e5b844'])}${cell(107, 138, 1.12, ['#5f9f7f', '#467f62', '#e5b844'], 180)}
      ${spring(73, 171, 2.6)}${spring(107, 93, -2.6)}
      <path d="M78 40H106M84 47H100" stroke="#5d676d" stroke-width="3" stroke-linecap="round"/>
      ${tag(232, 146, 'でんち', 116, 140, 14)}${lb(T(232, 178, 'ほとんど へらない', 13.5, WHITE, 'middle', 700))}
      <g transform="translate(232 44)">${R(-30, -14, 60, 28, '#c9d2d6', 5)}${R(-22, -7, 44, 14, '#4a5056', 7)}${R(-21, -9, 22, 18, '#eef1f1', 4)}<path d="M-14 -4v8M-10 -4v8M-6 -4v8" stroke="#a9b3b7" stroke-width="1.600"/><path d="M-26 -20L26 20M26 -20L-26 20" stroke="${WHITE}" stroke-width="9" stroke-linecap="round"/><path d="M-26 -20L26 20M26 -20L-26 20" stroke="${RED}" stroke-width="5" stroke-linecap="round"/></g>
      ${tag(232, 88, 'スイッチ いらない', null, null, 14)}`);
  }

  {
    // なかが みえる でんち
    const shell = (x, a, b, inn) => `<path d="M${x - 11} 40H${x + 11}V50H${x - 11}Z" fill="#c9d2d6"/><path d="M${x + 5} 40H${x + 11}V50H${x + 5}Z" fill="#8f9ba1"/>${R(x - 36, 48, 72, 126, a, 6)}<path d="M${x + 26} 48H${x + 30}Q${x + 36} 48 ${x + 36} 54V168Q${x + 36} 174 ${x + 30} 174H${x + 26}Z" fill="${b}"/>${inn}${R(x - 28, 172, 56, 5, '#a9b3b7', 1)}`;
    const dots = []; for (let j = 0; j < 14; j++) for (let i = 0; i < 4; i++) dots.push(`<circle cx="${(215.5 + i * 8.6 + (j % 2) * 3.4 - (i > 1 ? 0 : 1)).toFixed(1)}" cy="${68 + j * 6.7}" r="2.500" fill="${(i + j) % 3 ? '#dfe5e7' : '#a9b6bc'}"/>`);
    const pm = (x, dx) => `<circle cx="${x + dx}" cy="47" r="8" fill="${RED}"/><path d="M${x + dx - 4} 47h8M${x + dx} 43v8" stroke="#fff" stroke-width="2.200"/><circle cx="${x + dx}" cy="176" r="8" fill="#4f7fa8"/><path d="M${x + dx - 4} 176h8" stroke="#fff" stroke-width="2.200"/>`;
    add('rc-battery-types', '320 250', 'マンガンでんちはいたのかたちのあえん、アルカリでんちはこなのあえんをつかう。マンガンはちいさなでんりゅうのリモコンやとけいにむく', `
      ${bg(250, '#dde7e2')}${R(0, 176, 320, 74, '#cfa67a')}${R(0, 174, 320, 5, '#e2c199')}
      ${shadow(108, 179, 42, 5)}${shadow(230, 179, 42, 5)}
      ${shell(108, '#4b545a', '#343b40', `<path d="M78 58H138V168H78Z" fill="#b9c5ca"/><path d="M131 58H138V168H78V161H131Z" fill="#93a2a9"/>${R(85, 58, 46, 103, '#2b2f32')}${R(102, 48, 12, 104, '#6b757b', 2)}${R(110, 48, 4, 104, '#535c61', 1)}${R(78, 54, 60, 6, '#d9c08a')}`)}
      ${shell(230, RED, '#a84c39', `${R(200, 56, 60, 112, '#c9d2d6')}${R(203, 59, 54, 104, '#2b2f32')}${R(212, 63, 36, 98, '#7f8e96')}${dots.join('')}${R(228, 80, 4.5, 90, '#d9ab52', 1)}`)}
      ${pm(108, -48)}${pm(230, 48)}
      ${tag(168, 18, 'あえんの かたち', null, null, 14.5)}
      ${tag(108, 200, 'マンガン：いた', 116, 165, 13)}${tag(236, 200, 'アルカリ：こな', 242, 140, 13)}
      ${remote(26, 118, 0.62)}${shadow(26, 152, 14, 2)}<circle cx="28" cy="50" r="19" fill="#b0835a"/><circle cx="28" cy="50" r="15" fill="#fbf3df"/><path d="M28 50V40M28 50L35 54" stroke="${INK}" stroke-width="2.400" stroke-linecap="round"/>${R(6, 151, 44, 25, '#b98d5c', 2)}
      ${lb(T(160, 234, 'マンガンは リモコンや とけいに むく', 13))}`);

    add('rc-battery-both', '320 236', 'パナソニックは、マンガンでもアルカリでも、つかいみちに「リモコン」をあげている', `
      ${room(236, 150, '#e9dccb', '#c99f70')}${R(18, 28, 60, 44, '#b0835a', 2)}${R(23, 33, 50, 34, '#cfe3ea')}<path d="M23 67L42 46L54 58L62 50L73 62V67Z" fill="#8fb583"/>
      ${plant(286, 151)}
      <path d="M26 150H294L312 196H8Z" fill="#dcb88a"/><path d="M8 196H312V204H8Z" fill="#b0835a"/>
      ${shadow(66, 170, 36, 6)}${shadow(254, 170, 36, 6)}${shadow(160, 178, 26, 6)}
      ${cell(50, 130, 0.95, MANG)}${cell(82, 134, 0.95, MANG)}${cell(238, 134, 0.95, ALK)}${cell(270, 130, 0.95, ALK)}
      ${remote(160, 118, 1.1)}
      ${arrow(136, 122, 90, 20, '#e09d62', 9)}${arrow(184, 122, 270, 20, '#e09d62', 9)}
      ${tag(160, 34, 'リモコン', 160, 68, 14)}${tag(66, 188, 'マンガン', null, null, 13)}${tag(254, 188, 'アルカリ', null, null, 13)}
      ${lb(T(160, 224, 'してい が あれば それに したがう', 13.5))}`);
  }

  {
    let k = ''; for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) k += `<rect x="${-25 + i * 18}" y="${-52 + j * 14}" width="14" height="9.500" rx="4" fill="#dfe5e7"/>`;
    for (let i = 0; i < 4; i++) k += `<rect x="${-26 + i * 13.5}" y="60" width="10.500" height="7" rx="2" fill="${['#6a98bd', RED, '#5f9f7f', '#e5b844'][i]}"/>`;
    for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) k += `<rect x="${-25 + i * 18}" y="${76 + j * 12}" width="14" height="8" rx="3" fill="#a9b6bc"/>`;
    add('rc-look-count', '320 246', 'みてみよう：ボタンをかぞえるまえに、32こよりおおいかすくないかよそうする', `
      ${room(246, 160, '#d9e6e8', '#d8bd97')}<ellipse cx="190" cy="212" rx="150" ry="30" fill="#c98f7a"/><ellipse cx="190" cy="210" rx="132" ry="23" fill="#dba896"/>
      ${shadow(222, 220, 36)}${person(222, 219, 2.4, { top: '#5f9f7f', bottom: '#5a5f70', long: true, hair: '#6b4a35', mouth: 'M-1 -27Q0 -27.800 1 -27', arm: `<path d="M-6 -21.500L-8.600 -13.500" stroke="#5f9f7f" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="${SKIN}"/><path d="M6 -21L10.500 -17.500L6.500 -22" stroke="#5f9f7f" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="5.500" cy="-23.500" r="2" fill="${SKIN}"/>` })}
      <g transform="translate(70 122) rotate(-5)"><rect x="-30" y="-98" width="76" height="214" rx="14" fill="#2a2924" opacity=".16"/><rect x="-36" y="-106" width="72" height="216" rx="14" fill="#4a5056"/><path d="M22 -106Q36 -106 36 -92V96Q36 110 22 110Q29 104 29 94V-90Q29 -102 22 -106Z" fill="#33383d"/>${R(-9, -111, 18, 6, '#8e4a4a', 1)}<circle cx="-16" cy="-86" r="7" fill="${RED}"/>${R(2, -91, 20, 10, '#6a98bd', 5)}${R(-25, -72, 48, 9, '#8dbbd3', 4)}${k}<circle cx="0" cy="28" r="23" fill="#33383d"/><circle cx="0" cy="28" r="20" fill="#c9d2d6"/><circle cx="0" cy="28" r="8" fill="#4a5056"/></g>
      ${lb(`<path d="M196 82L212 106L216 82Z" fill="${WHITE}"/><rect x="118" y="20" width="192" height="64" rx="18" fill="${WHITE}"/>${T(214, 46, '32こ より', 16, '', 'middle', 700)}${T(214, 70, 'おおい？ すくない？', 16)}`)}
      ${tag(222, 232, 'たて × よこ で かんがえる', null, null, 13)}`);

    add('rc-look-press', '320 246', 'みてみよう：おとながボタンをおすところをよこからみて、どこまでしずみ、すぐもどるかをみる', `
      ${room(246, 170, '#dfe9dc', '#cfa67a')}
      ${person(48, 232, 2.6, { top: '#6a98bd', bottom: '#c9634e', arm: '<path d="M-6 -21L-8 -15M6 -21L8 -15" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round"/>' })}
      ${R(0, 176, 320, 13, '#dcb88a')}${R(0, 189, 320, 57, '#b98d5c')}
      ${shadow(204, 176, 98, 4)}<path d="M106 156Q106 148 116 148H294Q304 148 304 156V166Q304 175 292 175H118Q106 175 106 166Z" fill="#4a5056"/><path d="M106 164H304V166Q304 175 292 175H118Q106 175 106 166Z" fill="#33383d"/>${R(101, 154, 6, 12, '#8e4a4a', 1)}
      ${[132, 156, 252, 276].map(x => `<path d="M${x - 9} 148V136Q${x - 9} 132 ${x - 5} 132H${x + 5}Q${x + 9} 132 ${x + 9} 136V148Z" fill="#b9c2c6"/><path d="M${x + 4} 132H${x + 5}Q${x + 9} 132 ${x + 9} 136V148H${x + 4}Z" fill="#8f9ba1"/>`).join('')}
      <path d="M190 148V145Q190 143 193 143H215Q218 143 218 145V148Z" fill="${RED}"/>
      <path d="M320 26L282 34C256 34 232 44 218 62C206 80 196 104 194 128Q193 143 204 143T216 130C218 112 226 100 238 92Q246 104 262 104Q284 104 296 88L320 84Z" fill="${SKIN}"/><path d="M238 92Q246 104 262 104Q284 104 296 88L320 84V74Q290 78 276 90Q256 96 246 80Q224 92 214 118L208 142Q215 139 216 130C218 112 226 100 238 92Z" fill="${SK2}"/><path d="M246 80Q250 72 260 74M264 88Q266 78 276 78" stroke="${SK2}" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M194 128Q194 118 199 117Q203 126 200 139Q194 138 194 128Z" fill="#f9e3d6"/>
      <path d="M298 22L320 16V94L300 92Q290 56 298 22Z" fill="#8f5f8c"/>
      <path d="M168 132H242M168 143H242" stroke="#e5a62f" stroke-width="2" stroke-dasharray="4 3"/>${arrow(182, 143, 180, 11, '#e09d62', 5)}${arrow(230, 132, 0, 11, '#e09d62', 5)}
      <path d="M84 146L116 141" stroke="${INK}" stroke-width="1.800" stroke-dasharray="3 4" stroke-linecap="round"/>
      ${tag(74, 22, 'よこから みる', null, null, 14)}${tag(136, 78, 'どこまで しずむ？', 171, 143, 13)}${tag(204, 218, 'すぐ もどるかな？', null, null, 13)}`);
  }
})();
