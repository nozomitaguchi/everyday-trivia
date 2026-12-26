// 場面の図（そら その9）：かぜを はかる れきし・かぜの ことば・ふうそく
(() => {
  const { INK, WHITE, T, tag, num, arrow, bg, room, shadow, cloud, sun, tree, plant, person, add } = window.AHA_SCENE;
  const cap = (x, y, s, size = 13) => { const w = [...s].reduce((n, c) => n + (c === ' ' ? 0.35 : /[0-9a-z/]/.test(c) ? 0.63 : 1), 0) * size + 15; return `<g class="lb"><rect x="${(x - w / 2).toFixed(1)}" y="${y - 10}" width="${w.toFixed(1)}" height="20" rx="10" fill="${WHITE}"/>${T(x, +(y + size * 0.36).toFixed(1), s, size)}</g>`; };
  // うずまく風の線。f=1 で右へ、-1 で左へ
  const gust = (x, y, l, c = WHITE, f = 1, w = 3) => `<path transform="translate(${x} ${y}) scale(${f} 1)" d="M0 0H${l}C${l + 13} 0 ${l + 13} -14 ${l + 2} -14C${l - 5} -13 ${l - 5} -5 ${l + 1} -6" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  const mast = (x, y, h, w = 5) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" fill="#8d9ca4"/><rect x="${x}" y="${y}" width="${w / 2}" height="${h}" fill="#6f7f88"/>`;
  const base = (x, y, w = 26) => `<path d="M${x - w / 2} ${y}l3 -8h${w - 6}l3 8z" fill="#c3ccd0"/><path d="M${x} ${y - 8}h${w / 2 - 3}l3 8h-${w / 2}z" fill="#a3afb5"/>`;
  // 風車型風向風速計。頭（プロペラ）は左＝風上
  const prop = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M18 -3L31 -19H41V19H31L18 3Z" fill="#dfe8ed"/><path d="M18 0H41V19H31Z" fill="#b9c8d1"/><path d="M-26 -7Q-10 -11 6 -8L32 -3V3L6 8Q-10 11 -26 7Z" fill="${WHITE}"/><path d="M-26 1H32V3L6 8Q-10 11 -26 7Z" fill="#c8d5dd"/><path d="M-28 0C-35 -9 -34 -22 -28 -29C-22 -22 -22 -9 -28 0Z" fill="#e2705c"/><path d="M-28 0C-35 9 -34 22 -28 29C-22 22 -22 9 -28 0Z" fill="#c65645"/><path d="M-26 -6Q-35 -5 -35 0T-26 6Z" fill="#a84b3b"/></g>`;
  // おわんの風速計。n こ。開いた口は、回る向きの後ろ
  const cups = (x, y, n, s = 1) => {
    const L = Array.from({ length: n }, (_, i) => { const a = (n === 4 ? 25 : 90) + i * 360 / n, r = a * Math.PI / 180; return { c: Math.cos(r), s: Math.sin(r), x: +(32 * Math.cos(r)).toFixed(1), y: +(13 * Math.sin(r)).toFixed(1) }; }).sort((p, q) => p.y - q.y);
    const one = p => `<g transform="translate(${p.x} ${p.y})"><path d="M0 -10A10 10 0 0 ${p.s > 0 ? 1 : 0} 0 10Z" fill="#d9604d"/><ellipse rx="${Math.max(1.5, 10 * Math.abs(p.c)).toFixed(1)}" ry="10" fill="${p.c > 0 ? '#8e3a2e' : '#e2705c'}"/></g>`;
    const arm = p => `<path d="M0 0L${p.x} ${p.y}" stroke="#5f6a78" stroke-width="3"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s})">${L.filter(p => p.y < 0).map(p => arm(p) + one(p)).join('')}<path d="M-5 -4h10v10h-10z" fill="#6f7f88"/><ellipse cy="-4" rx="5" ry="2.500" fill="#a9b6bd"/>${L.filter(p => p.y >= 0).map(p => arm(p) + one(p)).join('')}</g>`;
  };
  // 旗。d=1 で右へ なびく
  const flag = (x, y, h, d = 1, c = '#d9604d', k = '#b84a3a', s = 1) => `<rect x="${x - 2}" y="${y - 6}" width="4" height="${h + 6}" fill="#9a7a5c"/><circle cx="${x}" cy="${y - 7}" r="3.500" fill="#e5b844"/><g transform="translate(${x} ${y}) scale(${d * s} ${s})"><path d="M1 0C14 -8 26 8 48 -3L45 25C28 34 14 18 1 27Z" fill="${c}"/><path d="M1 18C14 9 28 25 46 16L45 25C28 34 14 18 1 27Z" fill="${k}"/><path d="M17 -2.500C21 -1 24 0 28 1L27 28C23 27 19 25 16 24Z" fill="${WHITE}" opacity=".16"/></g>`;
  // 風でしなる木
  const bent = (x, y, s = 1, d = 1, c = '#5f9f7f', k = '#477f64') => `<g transform="translate(${x} ${y}) scale(${s * d} ${s})"><path d="M-6 0C-5 -20 -2 -34 12 -46L17 -42C7 -30 5 -16 6 0Z" fill="#8a6449"/><path d="M-10 -50C-14 -70 4 -86 22 -80C38 -88 60 -78 74 -62C62 -60 66 -52 72 -46C56 -42 48 -36 34 -40C20 -32 -4 -34 -10 -50Z" fill="${k}"/><path d="M-10 -50C-14 -70 4 -86 22 -80C38 -88 60 -78 74 -62C52 -64 50 -54 32 -56C16 -48 -2 -46 -10 -50Z" fill="${c}"/></g>`;
  const bare = (x, y, s = 1, d = 1) => `<g transform="translate(${x} ${y}) scale(${s * d} ${s})" stroke="#7a5a45" stroke-linecap="round" fill="none"><path d="M0 0Q-1 -16 4 -30" stroke-width="5.500"/><path d="M1 -17Q-7 -24 -9 -35M2 -23Q13 -28 20 -33M4 -29Q5 -39 11 -47M12 -28Q17 -36 24 -41" stroke-width="2.800"/></g>`;
  const lf = (x, y, r, c = '#d98a4c', s = 1) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M-8 0Q0 -8 8 0Q0 8 -8 0Z" fill="${c}"/>`;
  const house = (x, y, s = 1, roof = '#c9634e', rk = '#a84c39') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-30" y="-36" width="60" height="36" fill="#f8efdc"/><rect x="12" y="-36" width="18" height="36" fill="#e6d6b8"/><path d="M-36 -34L-4 -58L36 -34Z" fill="${roof}"/><path d="M-4 -58L36 -34H12Z" fill="${rk}"/><rect x="-22" y="-26" width="14" height="13" rx="1.500" fill="#a9cfe0"/><rect x="-1" y="-22" width="11" height="22" rx="1.500" fill="#b0835a"/></g>`;
  const hill = (y, c, k) => `<path d="M0 ${y}Q80 ${y - 14} 170 ${y - 4}T320 ${y - 6}V400H0Z" fill="${c}"/>${k ? `<path d="M0 ${y + 18}Q100 ${y + 6} 200 ${y + 14}T320 ${y + 10}V400H0Z" fill="${k}"/>` : ''}`;
  const clip = (id, x, y, w, h, r, inner) => `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const hi = s => `<tspan fill="#c2562f" font-weight="700">${s}</tspan>`;
  const up = '<path d="M-6 -21.500L-8.600 -13.500" stroke="TOP" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><path d="M6 -21.500L13 -27" stroke="TOP" stroke-width="3.600" stroke-linecap="round"/><circle cx="14.500" cy="-28.500" r="1.900" fill="#f3cfae"/>';
  const point = c => up.replace(/TOP/g, c);

  // ---------- かぜを はかる れきし ----------
  add('wh-japan-change', '320 240', 'にほんのふうそくけいのうつりかわり。へいきんのふうそくは1961ねんに4つのおわんから3つに、1975ねんにプロペラのふうしゃがたへ', `
    ${bg(240, '#bfdcea')}${cloud(40, 62, 0.8)}${cloud(286, 52, 0.7)}${hill(166, '#a9c79a', '#8fb583')}
    ${[54, 160, 268].map(x => shadow(x, 176, 24)).join('')}
    ${mast(54, 98, 74)}${base(54, 176)}${cups(54, 94, 4, 0.95)}
    ${mast(160, 98, 74)}${base(160, 176)}${cups(160, 94, 3, 0.95)}
    ${mast(268, 98, 74)}${base(268, 176)}${prop(268, 94, 0.95)}
    ${arrow(117, 150, 90, 12)}${arrow(226, 150, 90, 12)}
    ${cap(107, 130, '1961', 12)}${cap(213, 130, '1975', 12)}
    ${cap(160, 24, 'へいきんの ふうそくを はかる どうぐ')}
    ${cap(54, 150, 'おわん 4つ', 12)}${cap(160, 150, 'おわん 3つ', 12)}${cap(268, 150, 'プロペラ', 12)}
    <rect y="188" width="320" height="52" fill="#d9e6cd"/>
    ${T(160, 208, 'しゅんかんふうそくは 1961〜66ねんに', 12.5)}${T(160, 227, 'ふうあつけいから プロペラへ', 12.5)}`);

  add('wh-japan-now', '320 236', 'いまは、きしょうだいではふうしゃがた、アメダスではちょうおんぱしきがつかわれている。やく100ねんつづいたおわんのふうそくけいは1975ねんにおわった', `
    ${bg(236, '#c9e1ec')}${cloud(172, 60, 0.7)}${cloud(24, 66, 0.6)}${hill(160, '#a9c79a', '#97bb8a')}
    <rect x="26" y="116" width="120" height="66" fill="#efe6d4"/><rect x="112" y="116" width="34" height="66" fill="#d9ccb2"/><rect x="22" y="111" width="128" height="7" fill="#8fa3ad"/>
    ${[36, 58, 80].map(x => `<rect x="${x}" y="126" width="15" height="13" rx="1.500" fill="#8dbbd3"/>`).join('')}<rect x="120" y="126" width="15" height="13" rx="1.500" fill="#7aa8c2"/>
    ${mast(92, 70, 42)}${prop(92, 68, 0.88)}
    ${shadow(242, 180, 36)}${mast(242, 92, 86)}${base(242, 180)}
    <path d="M214 66V84Q214 94 226 94H258Q270 94 270 84V66" stroke="#8d9ca4" stroke-width="5" fill="none"/><path d="M242 94H258Q270 94 270 84V66" stroke="#6f7f88" stroke-width="5" fill="none"/>
    <rect x="207" y="52" width="14" height="18" rx="4" fill="${WHITE}"/><rect x="214" y="52" width="7" height="18" rx="3" fill="#c8d5dd"/><rect x="263" y="52" width="14" height="18" rx="4" fill="${WHITE}"/><rect x="270" y="52" width="7" height="18" rx="3" fill="#c8d5dd"/>
    <path d="M227 56q4 5 0 10M235 54q5 7 0 14M257 56q-4 5 0 10M249 54q-5 7 0 14" stroke="#4f7fa8" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M186 158V182M210 158V182M276 158V182M300 158V182M186 164H300M186 173H300" stroke="${WHITE}" stroke-width="2.500"/>
    ${cap(160, 20, 'いまの ふうそくけい')}${cap(68, 158, 'きしょうだい')}${cap(243, 136, 'アメダス')}
    <rect y="188" width="320" height="48" fill="#c9a27c"/><rect y="188" width="320" height="5" fill="#ddbb95"/>
    ${mast(44, 212, 16, 4)}${base(44, 232, 24)}${cups(44, 210, 3, 0.6)}
    ${T(188, 217, 'おわんは やく 100ねんで おわり', 13)}`);

  {
    const W = 157, H = 86;
    // 顔と手足は1回だけ かいて、くりかえし使う
    const face = `<g id="wh-people-f"><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><g fill="#f3cfae"><circle cx="-8.900" cy="-12.200" r="1.800"/><circle cx="8.900" cy="-12.200" r="1.800"/><circle cy="-31" r="8.400"/></g><g fill="${INK}"><circle cx="-3" cy="-30.400" r="1"/><circle cx="3" cy="-30.400" r="1"/></g><g fill="#e3aab2"><circle cx="-5.200" cy="-28" r="1.500"/><circle cx="5.200" cy="-28" r="1.500"/></g><path d="M-1.800 -27.600Q0 -26 1.800 -27.600" stroke="${INK}" stroke-width=".9" fill="none" stroke-linecap="round"/></g>`;
    const man = ({ top, bottom, hair = '#5a4334' }) => `<g transform="translate(28 78) scale(1.1)"><path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="${bottom}"/><path d="M-6 -21.500L-8.600 -13.500M6 -21.500L8.600 -13.500" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/><path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/><use href="#wh-people-f"/><path d="M-8.700 -30.500C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.700 -30.500C7.600 -34 5 -35.400 1.500 -35.200C-2 -35 -6.600 -34.500 -8.700 -30.500Z" fill="${hair}"/></g>`;
    const P = [
      ['1450', 'アルベルティ', 'いた', '#e9dcc0', '#cfb78c', { top: '#8f5f8c', bottom: '#6b4a35' }, '<path d="M-20 24V-22H14" stroke="#8a6449" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="M-30 24h20" stroke="#8a6449" stroke-width="4" stroke-linecap="round"/><g transform="translate(6 -22) rotate(-34)"><path d="M0 0V9" stroke="#6b6f78" stroke-width="2"/><rect x="-11" y="8" width="22" height="24" rx="2" fill="#6a98bd"/><path d="M4 8h5q2 0 2 2v20q0 2 -2 2h-5z" fill="#4d7aa0"/></g>'],
      ['1806', 'ビューフォート', 'ほの ひょう', '#cfe2ea', '#7fabc4', { top: '#3f5f86', bottom: '#e6dcc8' }, `<rect x="-26" y="-24" width="52" height="48" rx="3" fill="${WHITE}"/><path d="M19 -24h4q3 0 3 3v42q0 3 -3 3h-4z" fill="#e6dcc8"/>${[0, 1, 2].map(i => `<path d="M-20 ${-10 + i * 14}h16l-4 5h-9z" fill="#8a6449"/><path d="M-12 ${-11 + i * 14}v-10M2 ${-13 + i * 14}h14M2 ${-9 + i * 14}h10" stroke="#8d9ca4" stroke-width="1.800"/>${i < 2 ? `<path d="M-13 ${-12 + i * 14}v-9q-6 4 -6 9z" fill="#c9b78f"/>` : ''}${i < 1 ? `<path d="M-11 ${-12 + i * 14}v-9q6 4 6 9z" fill="#c9b78f"/>` : ''}`).join('')}`],
      ['1846', 'ロビンソン', 'おわん4つ', '#dbe6d6', '#a3bf95', { top: '#5a5f70', bottom: '#4a4f52', hair: '#8a7a69' }, `${mast(0, -8, 32)}${base(0, 24, 24)}${cups(0, -10, 4, 0.78)}`],
      ['1906', 'シンプソン', 'ふうそくを つける', '#ece0d2', '#c9a98a', { top: '#8a7a69', bottom: '#5a5f70' }, `<rect x="-28" y="-26" width="56" height="50" rx="3" fill="#4f7a68"/><path d="M-22 -14h12M-22 -3h12M-22 8h12" stroke="${WHITE}" stroke-width="2" opacity=".6"/>${[[-16, 9], [-5, 17], [6, 26]].map(([y, w]) => `<path d="M-4 ${y + 2}h${w}" stroke="#f0cf73" stroke-width="5" stroke-linecap="round"/>`).join('')}<rect x="-30" y="20" width="60" height="5" rx="2" fill="#a98a63"/>`],
      ['1926', 'パターソン', 'おわん3つ', '#d7e5ee', '#9dbccb', { top: '#5f9f7f', bottom: '#4f6f8c', hair: '#3f3a36' }, `${mast(0, -8, 32)}${base(0, 24, 24)}${cups(0, -10, 3, 0.78)}`],
      ['1975', 'きしょうちょう', 'プロペラ', '#dcebee', '#97bb8a', { top: '#6a98bd', bottom: '#4a4f52' }, `${mast(0, -4, 28)}${base(0, 24, 24)}${prop(0, -4, 0.74)}`],
    ];
    add('wh-people', '320 276', 'すこしずついまのかたちにしたひとたち。アルベルティ、ビューフォート、ロビンソン、シンプソン、パターソン、にほんのきしょうちょう', `
      <defs>${face}</defs>${bg(276, '#8fa9b5')}
      ${P.map(([y, n, d, c, k, o, art], i) => { const X = (i % 2) * (W + 6), Y = Math.floor(i / 2) * (H + 9); return `<g transform="translate(${X} ${Y})"><rect width="${W}" height="${H}" fill="${c}"/><rect y="62" width="${W}" height="${H - 62}" fill="${k}"/>${shadow(28, 78, 14, 3)}${shadow(104, 67, 26, 3)}${man(o)}<g transform="translate(104 45) scale(.9)">${art}</g></g>`; }).join('')}
      ${P.map(([y, n, d], i) => { const X = (i % 2) * (W + 6), Y = Math.floor(i / 2) * (H + 9); return `${T(X + 8, Y + 16, `${y} ${n}`, 12.5, '', 'start', 700)}${T(X + 102, Y + 81, d, 11.5)}`; }).join('')}`);
  }

  add('wh-look', '320 226', 'みてみよう。けむり、きのえだ、はたのようすをみて、いまふうりょくいくつかよそうしてから、てんきよほうのふうそくとくらべる', `
    ${bg(226, '#cfe4ee')}${cloud(150, 26, 0.8)}${hill(168, '#a9c79a', '#8fb583')}
    <rect x="37" y="98" width="10" height="22" fill="#a98a63"/>${house(40, 166, 0.92)}
    <path d="M42 95C42 82 52 84 56 78C64 68 74 74 82 66C92 58 102 64 112 56" stroke="${WHITE}" stroke-width="10" fill="none" stroke-linecap="round" opacity=".85"/><path d="M42 97C43 87 53 88 58 82C66 73 76 78 84 70" stroke="#dfe6e8" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${bent(96, 172, 0.8)}${flag(166, 86, 96, 1, '#d9604d', '#b84a3a', 0.8)}
    ${shadow(196, 196, 13)}${person(196, 196, 1.15, { top: '#e5b844', bottom: '#4f6f8c', arm: point('#e5b844') })}
    <circle cx="216" cy="140" r="3" fill="${WHITE}"/><circle cx="222" cy="126" r="4.500" fill="${WHITE}"/>
    <path d="M226 38Q216 40 216 52V94Q216 108 232 108H300Q314 108 314 94V52Q314 38 300 38Z" fill="${WHITE}"/>
    ${T(265, 64, 'よそう', 13, '#4f7fa8', 'middle', 700)}${T(265, 90, 'ふうりょく ？', 12.5)}
    ${arrow(265, 140, 180, 14)}
    <rect x="224" y="146" width="84" height="56" rx="7" fill="#4a4f52"/><rect x="229" y="151" width="74" height="46" rx="3" fill="#dcebee"/>${sun(242, 165, 5)}
    ${T(272, 168, 'よほう', 12, '#4f7fa8', 'middle', 700)}${T(266, 190, '？m/s', 15)}
    ${cap(94, 206, 'えだと はたを みる')}`);

  add('wh-look-propeller', '320 230', 'みてみよう。くうこうやきしょうだいのそばで、はしらのうえにプロペラとびよくのついたふうそくけいがないか、そとからみる。しきちにははいらない', `
    ${bg(230, '#bfdcea')}${cloud(60, 66, 0.9)}${cloud(292, 112, 0.6)}
    <rect y="150" width="320" height="80" fill="#a9c79a"/><rect x="100" y="158" width="220" height="14" fill="#a9b2b5"/><path d="M112 165h18M146 165h18M180 165h18M214 165h18M248 165h18M282 165h18" stroke="${WHITE}" stroke-width="2"/>
    <g transform="translate(280 148) scale(.95)"><path d="M-30 0Q-38 -2 -30 -8L18 -10L30 -26H38L34 -6Q32 0 20 1Z" fill="${WHITE}"/><path d="M-34 -3H33Q31 0 20 1L-30 0Z" fill="#b9c8d1"/><path d="M-6 -3H10L22 6H12Z" fill="#8fa3ad"/><path d="M-24 -6H14" stroke="#6a98bd" stroke-width="2" stroke-dasharray="2.500 2.500"/><circle cx="-18" cy="4" r="3" fill="${INK}"/><circle cx="6" cy="4" r="3" fill="${INK}"/></g>
    ${shadow(232, 180, 20)}${mast(232, 74, 104, 6)}${base(232, 182, 30)}${prop(232, 70, 1.1)}
    ${Array.from({ length: 19 }, (_, i) => `<path d="M${106 + i * 12} 162L${118 + i * 12} 194M${118 + i * 12} 162L${106 + i * 12} 194" stroke="#e9f0f1" stroke-width="1"/>`).join('')}<path d="M106 162H320M106 194H320" stroke="#7d8d96" stroke-width="2.500"/>${[106, 160, 214, 268, 319].map(x => `<path d="M${x} 158V197" stroke="#7d8d96" stroke-width="4" stroke-linecap="round"/>`).join('')}
    <rect y="196" width="320" height="34" fill="#d8c8a6"/>
    <path d="M78 164L190 76" stroke="${INK}" stroke-width="1.800" stroke-dasharray="2 6" stroke-linecap="round"/>
    ${shadow(34, 206, 15)}${shadow(68, 206, 12)}${person(34, 206, 1.5, { top: '#5f9f7f', bottom: '#5a5f70' })}${person(68, 206, 1.1, { top: '#e09d62', bottom: '#4f6f8c', long: true, arm: point('#e09d62') })}
    ${cap(150, 22, 'はしらの うえを みあげる')}${cap(218, 213, 'しきちには はいらない')}`);

  // ---------- かぜの ことば ----------
  const word3 = (x, a, b, c) => `<g class="lb">${T(x - 13, 74, a, 19, '', 'end')}<circle cx="${x + 9}" cy="67" r="18" fill="#e09d62"/>${T(x + 9, 75, b, 22, '#fff', 'middle', 700)}</g>${cap(x, 146, c, 12)}`;
  add('ww-shi', '320 214', 'かぜのふるいことばはシまたはチ。アラシ、コチ、ニシなどにのこっていて、くうきのふるえをまねたおとのことばとかんがえられている', `
    ${bg(214, '#dfe7e4')}
    ${clip('ww-shi-a', 0, 0, 105, 164, 0, `<rect width="105" height="164" fill="#a3b1bd"/>${cloud(30, 48, 0.9, '#c3ccd4')}${cloud(82, 56, 0.8, '#b6c1ca')}<path d="M0 132Q50 122 105 130V164H0Z" fill="#7fa58a"/>${bent(28, 134, 0.6, 1, '#5b8d74', '#44705b')}${gust(8, 104, 16, WHITE, 1, 2.5)}<path d="M80 92l-4 9M94 98l-4 9M86 112l-4 9" stroke="#dfe9ee" stroke-width="2" stroke-linecap="round"/>`)}
    ${clip('ww-shi-b', 108, 0, 104, 164, 0, `<rect x="108" width="104" height="164" fill="#f8e3cf"/>${sun(196, 122, 15)}<path d="M108 132Q160 124 212 130V164H108Z" fill="#a9c79a"/>${gust(180, 104, 40, '#8fb0a0', -1)}${gust(172, 122, 28, '#8fb0a0', -1)}`)}
    ${clip('ww-shi-c', 215, 0, 105, 164, 0, `<rect x="215" width="105" height="164" fill="#f2c9a2"/><circle cx="231" cy="124" r="15" fill="#dc7a52"/><circle cx="231" cy="124" r="23" fill="#dc7a52" opacity=".25"/><path d="M215 132Q260 124 320 130V164H215Z" fill="#a99a6c"/>${gust(250, 104, 40, WHITE)}${gust(258, 122, 28, WHITE)}`)}
    ${word3(61, 'あら', 'し', 'あらし')}${word3(160, 'こ', 'ち', 'ひがしかぜ')}${word3(268, 'に', 'し', 'にしかぜ')}
    ${cap(160, 22, '「し」「ち」＝ かぜ', 14)}
    <path d="M12 189q4 -10 8 0t8 0t8 0t8 0M276 189q4 -10 8 0t8 0t8 0t8 0" stroke="#4f7fa8" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    ${T(160, 193, 'くうきの ふるえを まねた おと？', 13)}`);

  add('ww-shi-words', '320 256', 'しはかぜのふるいことばで、ほかのことばとくっつけてつかった。あらし、つむじ、しまき、しなと', `
    ${bg(256, '#dfe7e4')}
    ${clip('ww-shi-words-a', 0, 38, 158, 107, 0, `<rect y="38" width="158" height="107" fill="#a3b1bd"/>${cloud(46, 56, 1.1, '#c3ccd4')}<path d="M0 124Q80 112 158 122V150H0Z" fill="#7fa58a"/>${bent(44, 128, 0.72, 1, '#5b8d74', '#44705b')}<path d="M118 60l-5 11M138 68l-5 11M20 72l-5 11M148 92l-5 11" stroke="#e6eef2" stroke-width="2.200" stroke-linecap="round"/>${gust(104, 96, 26)}`)}
    ${clip('ww-shi-words-b', 162, 38, 158, 107, 0, `<rect x="162" y="38" width="158" height="107" fill="#e8dcc2"/><path d="M162 122Q240 114 320 122V150H162Z" fill="#cdb387"/><path d="M200 54C222 62 268 60 280 50C284 66 238 72 214 66M208 74C228 82 262 80 270 72C272 86 236 90 220 85M222 94C234 100 254 98 258 92C258 104 240 106 230 103M234 110C240 114 248 112 250 108Q248 120 240 124" stroke="#a58c62" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${lf(196, 88, 30, '#d98a4c', 0.8)}${lf(284, 80, -40, '#b9784a', 0.8)}${lf(210, 112, -20, '#7fa56c', 0.7)}`)}
    ${clip('ww-shi-words-c', 0, 149, 158, 107, 0, `<rect y="149" width="158" height="107" fill="#8ea6bb"/><path d="M0 236Q70 224 158 234V256H0Z" fill="#dfe7ec"/>${gust(10, 184, 60)}${gust(42, 204, 74)}${gust(6, 218, 40, '#d3dee6')}<path d="M92 176H140M100 218H150M20 168H60" stroke="#d3dee6" stroke-width="2.500" stroke-linecap="round"/>`)}
    ${clip('ww-shi-words-d', 162, 149, 158, 107, 0, `<rect x="162" y="149" width="158" height="107" fill="#c6dfe9"/><path d="M162 232Q240 224 320 232V256H162Z" fill="#a9c79a"/>${cloud(192, 190, 1.5)}${cloud(184, 212, 1.1, '#e6eef0')}${gust(224, 182, 62, '#6a98bd')}${gust(218, 200, 44, '#6a98bd')}${gust(214, 217, 68, '#8fb4cd')}`)}
    ${cap(160, 20, `くっつけて つかった ${'「し」'}`, 13.5)}
    ${[[79, 130, `あら${hi('し')}`, '嵐'], [241, 130, `つむ${hi('じ')}`, '旋風'], [79, 241, `${hi('し')}まき`, '風巻'], [241, 241, `${hi('し')}なと`, '級長戸']].map(([x, y, a, b]) => `<g class="lb"><rect x="${x - 55}" y="${y - 12}" width="110" height="24" rx="12" fill="${WHITE}"/>${T(x - 18, y + 5, a, 14)}${T(x + 28, y + 5, b, 13, '#5f5a52')}</g>`).join('')}`);

  add('ww-haruichiban', '320 226', 'はるいちばんは、りっしゅんからしゅんぶんまでのあいだに、はじめてふく、あたたかくつよいみなみよりのかぜ', `
    ${bg(226, '#d5e8ec')}<path d="M0 44H190Q130 100 120 170H0Z" fill="#f8dfc0" opacity=".7"/>${sun(34, 74, 15)}
    <rect y="148" width="150" height="50" fill="#7fb0cb"/><path d="M8 160q8 -4 16 0t16 0M40 172q8 -4 16 0t16 0M14 184q8 -4 16 0t16 0" stroke="#cde2e8" stroke-width="2.200" fill="none" stroke-linecap="round"/>
    <path d="M84 226C96 190 130 166 190 158T320 152V226Z" fill="#a9c79a"/><path d="M0 200Q160 184 320 196V226H0Z" fill="#8fb583"/>
    ${house(276, 164, 0.8, '#6a98bd', '#4f7fa8')}
    ${gust(56, 96, 96, '#e08a5c', 1, 5)}${gust(30, 120, 88, '#e8a578', 1, 5)}${gust(70, 142, 74, '#e08a5c', 1, 5)}
    ${bent(206, 172, 0.56, 1, '#e8b3bd', '#cf8f9d')}${[[250, 112], [262, 134], [280, 96], [298, 108]].map(([x, y], i) => `<ellipse transform="rotate(${i * 35} ${x} ${y})" cx="${x}" cy="${y}" rx="4" ry="2.400" fill="#dc9cab"/>`).join('')}
    ${shadow(160, 194, 12)}${person(160, 194, 1, { top: '#e5b844', bottom: '#4f6f8c' })}<path transform="translate(26 -30)" d="M178 136q10 -10 20 -2l5 3q-3 4 -9 1l-16 2z" fill="#c9634e"/>
    <rect y="0" width="320" height="42" fill="#8a6f57"/><rect x="10" y="7" width="300" height="28" rx="6" fill="#fbf1d9"/><path d="M16 7H90V35H16Q10 35 10 29V13Q10 7 16 7Z" fill="#f0c08f"/><path d="M230 7H304Q310 7 310 13V29Q310 35 304 35H230Z" fill="#cfe0b8"/>
    ${T(50, 26, 'りっしゅん', 12.5)}${T(160, 26, '2がつ〜3がつ', 13)}${T(270, 26, 'しゅんぶん', 12.5)}
    ${cap(38, 134, 'みなみ')}${cap(292, 72, 'きた')}${T(160, 217, 'はじめての あたたかく つよい かぜ', 13)}`);

  add('ww-kanto', '320 280', 'かんとうちほうのはるいちばんのきまり。りっしゅんからしゅんぶん、にほんかいにていきあつ、みなみよりのかぜがまいびょう8メートルいじょうで、きおんがあがる', `
    ${bg(280, '#dcd2bb')}
    <rect width="158" height="122" fill="#f3e6d6"/><rect x="40" y="28" width="78" height="62" rx="4" fill="${WHITE}"/><path d="M44 28H114Q118 28 118 32V42H40V32Q40 28 44 28Z" fill="#d9604d"/><path d="M54 23v10M104 23v10" stroke="#8d9ca4" stroke-width="4" stroke-linecap="round"/>${Array.from({ length: 15 }, (_, i) => `<rect x="${47 + (i % 5) * 13.4}" y="${50 + Math.floor(i / 5) * 13}" width="9" height="8" rx="1.500" fill="${i > 1 && i < 12 ? '#f0c08f' : '#e6e0d2'}"/>`).join('')}
    ${clip('ww-kanto-m', 162, 0, 158, 122, 0, `<rect x="162" width="158" height="122" fill="#8dbbd3"/><path d="M162 0H196Q186 14 192 28Q206 36 198 52Q190 62 180 46Q170 34 162 34Z" fill="#c9c39f"/><path d="M286 0H320V12Q304 24 292 14Z" fill="#a9c79a"/><path d="M288 22Q299 20 300 32Q294 44 297 56Q295 70 284 76Q274 78 270 84Q264 78 254 82Q248 92 240 82Q222 82 204 88Q196 84 206 78Q222 72 236 72Q240 60 252 62Q262 58 268 50Q280 40 288 22Z" fill="#8fb583"/><path d="M198 90q10 -2 8 8q-4 14 -10 8q-8 -8 2 -16zM216 90q12 -4 18 0q-6 8 -18 6z" fill="#8fb583"/><path d="M236 24a14 11 0 1 0 1 17M227 26a20 17 0 1 0 14 24" stroke="${WHITE}" stroke-width="2" fill="none" opacity="0"/><ellipse cx="236" cy="38" rx="24" ry="19" fill="none" stroke="${WHITE}" stroke-width="2"/><ellipse cx="236" cy="38" rx="14" ry="11" fill="#d9604d"/>`)}
    ${clip('ww-kanto-w', 0, 126, 158, 122, 0, `<rect y="126" width="158" height="122" fill="#c9e1ec"/><path d="M0 206Q80 196 158 204V250H0Z" fill="#a9c79a"/>${flag(66, 146, 68)}${gust(8, 172, 28, '#e08a5c', 1, 4)}${gust(12, 192, 26, '#e8a578', 1, 4)}`)}
    <rect x="162" y="126" width="158" height="122" fill="#fbe5cc"/>
    ${[[214, 32], [262, 50]].map(([x, h], i) => `<rect x="${x - 7}" y="136" width="14" height="72" rx="7" fill="${WHITE}"/><circle cx="${x}" cy="206" r="11" fill="${WHITE}"/><circle cx="${x}" cy="206" r="7.500" fill="#d9604d"/><rect x="${x - 3}" y="${204 - h}" width="6" height="${h}" rx="3" fill="#d9604d"/><path d="M${x + 9} 150h5M${x + 9} 164h5M${x + 9} 178h5M${x + 9} 192h5" stroke="#b39a7c" stroke-width="1.500"/>`).join('')}${arrow(244, 164, 60, 14, '#e09d62', 6)}
    ${num(16, 16, 1)}${num(178, 16, 2)}${num(16, 142, 3)}${num(178, 142, 4)}
    ${cap(79, 107, 'りっしゅん〜しゅんぶん', 11.5)}${cap(241, 107, 'にほんかいに ていきあつ', 11.5)}${cap(82, 233, 'みなみより 8m/s いじょう', 11.5)}${cap(241, 233, 'きおんが まえより あがる', 11.5)}
    ${T(160, 269, 'これを もとに そうごうてきに きめる', 13)}`);

  add('ww-no-year', '320 236', 'はるいちばんがふかないとしもある。2025ねんのかんとうはなし、2026ねんは2がつ23にち。はっぴょうはきしょうだいのせいしきなしごとではない', `
    ${room(236, 168, '#e6e2d2', '#c9a27c')}
    ${[[88, '#a9b6bd'], [232, '#d9604d']].map(([x, c]) => `<rect x="${x - 58}" y="42" width="122" height="100" rx="4" fill="#2a2924" opacity=".1"/><rect x="${x - 61}" y="38" width="122" height="100" rx="4" fill="${WHITE}"/><path d="M${x - 57} 38h114q4 0 4 4v18h-122v-18q0 -4 4 -4z" fill="${c}"/><path d="M${x - 40} 33v10M${x + 40} 33v10" stroke="#7d8d96" stroke-width="4" stroke-linecap="round"/>`).join('')}
    <rect x="31" y="64" width="114" height="44" fill="#dce6ea"/><path d="M31 100Q90 94 145 100V108H31Z" fill="#c5cfb8"/><rect x="85" y="68" width="3" height="36" fill="#9a7a5c"/><path d="M88 70Q96 72 95 90L88 94Z" fill="#b98a80"/>
    <rect x="175" y="64" width="114" height="44" fill="#f8dfc0"/><path d="M175 100Q230 94 289 100V108H175Z" fill="#a9c79a"/>${flag(234, 72, 32, 1, '#d9604d', '#b84a3a', 0.72)}${gust(188, 90, 22, '#e08a5c', 1, 3)}
    ${T(88, 55, '2025ねん', 13, INK, 'middle', 700)}${T(232, 55, '2026ねん', 13, '#fff', 'middle', 700)}${T(88, 127, 'なし', 15)}${T(232, 127, '2がつ23にち', 14)}
    ${cap(160, 19, 'かんとうちほう')}
    <rect x="22" y="146" width="52" height="38" rx="4" fill="#4a4f52"/><rect x="26" y="150" width="44" height="28" rx="2" fill="#a9d0e2"/>${person(48, 178, 0.6, { top: '#6a98bd', legs: false })}<path d="M36 184h24l4 6h-32z" fill="#5d6c75"/>
    <g transform="rotate(-6 272 172)"><rect x="244" y="152" width="56" height="36" rx="1.500" fill="#d8d4c6"/><rect x="242" y="149" width="56" height="36" rx="1.500" fill="${WHITE}"/><path d="M247 155h26" stroke="${INK}" stroke-width="4"/><path d="M247 163h22M247 169h22M247 175h22" stroke="#a9a596" stroke-width="2"/><rect x="275" y="155" width="18" height="24" fill="#b9c8d1"/></g>
    ${person(160, 190, 1, { top: '#4f7fa8', bottom: '#4a4f52' })}
    ${T(160, 208, 'しんぶんや テレビに たのまれて', 12.5)}${T(160, 226, 'はっぴょうする ように なった', 12.5)}`);

  {
    const man = (x, y, c) => `<g transform="translate(${x} ${y})">${person(0, 0, 0.92, { top: c, bottom: c, legs: false, hair: '#3f3a36', mouth: 'M-1.500 -27H1.500', arm: `<path d="M-5 -21L-13 -15M5 -21L-8 -13" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/>` })}<path d="M-7.800 -32.500Q0 -36 7.800 -32.500V-29.800Q0 -33 -7.800 -29.800Z" fill="${WHITE}"/></g>`;
    const wave = (y, c, o = 0) => `<path d="M${-20 + o} ${y}Q${0 + o} ${y - 20} ${20 + o} ${y}T${60 + o} ${y}T${100 + o} ${y}T${140 + o} ${y}T${180 + o} ${y}T${220 + o} ${y}T${260 + o} ${y}T${300 + o} ${y}T${340 + o} ${y}V260H-20Z" fill="${c}"/>`;
    add('ww-iki', '320 230', '1859ねんきゅうれき2がつ13にち、ながさきけんいきのりょうしがごとうおきで、はるさきのつよいとっぷうにあってそうなんした。それからはるのはじめのつよいみなみかぜをはるいちとよぶようになった', `
      ${bg(230, '#a9bccb')}${cloud(62, 32, 1.3, '#8fa4b5')}${cloud(150, 20, 1, '#97abba')}${cloud(18, 60, 1, '#9bafbe')}
      ${gust(8, 66, 74, '#e3a27c', 1, 5)}${gust(22, 90, 66, '#eab594', 1, 5)}
      ${wave(146, '#6f98b2', 0)}
      <g transform="translate(272 136) rotate(6)"><path d="M-26 -4Q0 2 28 -8L20 7H-18Z" fill="#8a6449"/>${[-12, 0, 12].map(x => `<circle cx="${x}" cy="-10" r="4" fill="#f3cfae"/><path d="M${x - 4} -11q4 -5 8 0z" fill="#3f3a36"/><path d="M${x - 4} -6h8v5h-8z" fill="#4f6f8c"/>`).join('')}</g>
      ${wave(160, '#5a87a5', 14)}
      <g transform="translate(140 160) rotate(-5)">${[-44, -15, 14, 43].map((x, i) => man(x, 6, ['#4f6f8c', '#5a5f70', '#3f5f86', '#6b7a86'][i])).join('')}
        <path d="M-78 -16Q-66 -2 -50 -4H56Q76 -6 92 -22Q86 14 62 22H-52Q-70 16 -78 -16Z" fill="#b0835a"/><path d="M-75 -3Q-60 8 -46 8H64Q78 4 86 -4Q80 16 62 22H-52Q-68 16 -75 -3Z" fill="#8a6449"/>
        ${[-58, -29, 0, 29].map(x => `<path d="M${x + 2} -9L${x - 18} 38" stroke="#dcbc8f" stroke-width="3.500" stroke-linecap="round"/><path d="M${x - 12} 23L${x - 20} 42" stroke="#dcbc8f" stroke-width="7" stroke-linecap="round"/>`).join('')}</g>
      ${wave(194, '#44708e', -6)}<path d="M20 190q8 -7 16 -4M98 191q8 -7 16 -4M178 191q8 -7 16 -4M258 191q8 -7 16 -4M44 156q8 -6 14 -3M286 157q8 -6 14 -3" stroke="#dfeaf0" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${cap(228, 54, '1859ねん', 14)}${cap(228, 78, '2がつ13にち（きゅうれき）', 12)}
      ${cap(160, 214, 'きを つけろ ＝「はるいち」', 14)}`);
  }

  add('ww-tower', '320 236', 'いきのしまには、ぼうふうでおおぜいのりょうしがそうなんしたきょうくんをつたえる、はるいちばんのとうがたっている', `
    ${bg(236, '#c6dfe9')}${cloud(48, 48, 1)}${cloud(262, 112, 0.7)}
    <rect y="140" width="320" height="50" fill="#7fb0cb"/><path d="M0 146Q30 118 70 132Q92 138 104 146Z" fill="#8fb09a"/><path d="M20 158q8 -4 16 0t16 0M236 156q8 -4 16 0t16 0M276 168q8 -4 16 0t16 0" stroke="#cde2e8" stroke-width="2.200" fill="none" stroke-linecap="round"/>
    <path d="M0 184Q90 168 170 174T320 178V236H0Z" fill="#a9c79a"/><path d="M0 206Q120 194 320 204V236H0Z" fill="#8fb583"/>
    ${shadow(164, 196, 48, 6)}<path d="M118 196l6 -12h72l6 12z" fill="#d5d3c8"/><path d="M160 184h36l6 12h-42z" fill="#b5b3a6"/>
    <rect x="149" y="104" width="22" height="80" fill="#dedcd2"/><rect x="161" y="104" width="10" height="80" fill="#b9b7ab"/>
    <path d="M104 84Q160 92 220 78Q210 106 194 110H128Q112 104 104 84Z" fill="#efeee6"/><path d="M110 95Q160 102 215 92Q206 107 194 110H128Q116 106 110 95Z" fill="#c3c1b5"/>
    <rect x="156" y="22" width="5" height="66" fill="#9aa3a3"/><path d="M162 24Q204 44 204 80Q184 86 162 86Z" fill="${WHITE}"/><path d="M162 60Q184 66 203 66Q204 72 204 80Q184 86 162 86Z" fill="#d9dcd6"/><path d="M154 34Q130 56 126 84Q142 87 154 87Z" fill="#e6e8e2"/>
    ${shadow(60, 212, 14)}${shadow(88, 212, 11)}${person(60, 212, 1.3, { top: '#c9634e', bottom: '#5a5f70', long: true })}${person(88, 212, 0.95, { top: '#e5b844', bottom: '#4f6f8c' })}${tree(286, 190, 1.1)}
    ${tag(264, 58, 'ふねの かたち', 206, 92, 13)}${cap(196, 219, 'はるいちばんの とう（いき）')}`);

  // ---------- もじに のこった はるいちばん ----------
  const desk = (h, c = '#c9a27c', k = '#b98f68') => `${bg(h, c)}<path d="M0 ${h * 0.28}H320M0 ${h * 0.62}H320" stroke="${k}" stroke-width="2"/><path d="M30 ${h * 0.14}h60M200 ${h * 0.45}h70M20 ${h * 0.8}h50M240 ${h * 0.88}h50" stroke="${k}" stroke-width="1.500" opacity=".6" stroke-linecap="round"/>`;
  add('ww-records', '320 226', 'もじにのこったふるいれい。1937ねんのざっし、たびとでんせつ。1959ねんにはいくのさいじきにのる。1955ねんよりまえのさいじきにはない', `
    ${desk(226)}
    <g transform="rotate(-4 86 96)"><rect x="46" y="46" width="88" height="112" rx="3" fill="#2a2924" opacity=".16"/><rect x="44" y="42" width="86" height="110" rx="2" fill="#e6dcc0"/><rect x="42" y="40" width="85" height="109" rx="2" fill="#e8c98e"/><rect x="42" y="40" width="9" height="109" fill="#cfa866"/><rect x="58" y="48" width="62" height="42" rx="2" fill="${WHITE}"/><path d="M58 142V118L76 102L92 116L104 106L120 122V142Z" fill="#7f9f8a"/><path d="M58 142V130Q90 122 120 132V142Z" fill="#6a98bd"/></g>
    <g transform="rotate(3 234 96)"><rect x="194" y="46" width="88" height="112" rx="3" fill="#2a2924" opacity=".16"/><rect x="190" y="40" width="88" height="112" rx="3" fill="#5f8f7a"/><rect x="190" y="40" width="10" height="112" rx="3" fill="#477061"/><rect x="274" y="43" width="4" height="106" fill="#f1e8d2"/><rect x="224" y="50" width="26" height="88" rx="2" fill="#f7edd5"/><path d="M208 128q6 -14 14 -10M208 128q-4 -12 2 -18" stroke="#a9cf9f" stroke-width="2.500" fill="none" stroke-linecap="round"/><circle cx="263" cy="58" r="6" fill="#e8b3bd"/><circle cx="263" cy="58" r="2" fill="#f2cf6b"/></g>
    <g transform="rotate(-4 86 96)" class="lb">${T(89, 65, 'たびと', 13)}${T(89, 82, 'でんせつ', 13)}</g>
    <g transform="rotate(3 234 96)" class="lb">${[...'はいく'].map((c, i) => T(237, 76 + i * 22, c, 16)).join('')}</g>
    ${arrow(176, 98, 90, 20, WHITE, 8)}
    ${cap(86, 21, '1937ねん', 14)}${cap(234, 21, '1959ねん', 14)}${cap(86, 173, 'ざっしに いきの ひと', 12)}${cap(234, 173, 'はいくの きごに', 12)}
    <rect y="192" width="320" height="34" fill="#e3c9a5"/>${T(160, 214, '1955ねんより まえの きごには ない', 13)}`);

  add('ww-newspaper', '320 232', 'しんぶんにでたのは1960ねんだい。1963ねん2がつ15にちのあさひしんぶんちょうかん、または1962ねん2がつ11にちのゆうかんとするしりょうもある。1964ねんからかくしゃがつかう', `
    ${desk(232, '#a9c0b4', '#97b0a3')}
    ${[[18, 126, 8], [226, 118, -9]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="3" y="4" width="78" height="56" fill="#2a2924" opacity=".12"/><rect width="78" height="56" fill="#ece7da"/><path d="M6 9h40" stroke="#7a766a" stroke-width="5"/><path d="M6 20h30M6 27h30M6 34h30M6 41h30M6 48h30" stroke="#b5b0a2" stroke-width="2"/><rect x="42" y="18" width="30" height="32" fill="#c5ccc8"/></g>`).join('')}
    <rect x="64" y="20" width="200" height="146" fill="#2a2924" opacity=".15"/><rect x="60" y="15" width="200" height="146" fill="${WHITE}"/><path d="M60 15H160V161H60Z" fill="#f6f1e4"/><path d="M160 15V161" stroke="#ddd6c4" stroke-width="2"/>
    <rect x="70" y="24" width="180" height="32" fill="#3f4a52"/>
    <rect x="70" y="64" width="84" height="56" fill="#cfdfe4"/><path d="M70 106Q110 98 154 104V120H70Z" fill="#97b0a3"/>${bent(100, 112, 0.42, 1, '#7f9f8a', '#64836f')}${gust(76, 80, 14, '#8399a3', 1, 2)}${gust(76, 94, 10, '#8399a3', 1, 2)}
    <path d="M70 130H152M70 139H152M70 148H130M168 68H250M168 78H250M168 88H250M168 98H250M168 108H250M168 118H250M168 128H250M168 138H250M168 148H220" stroke="#c2bcab" stroke-width="3"/>
    <ellipse cx="288" cy="60" rx="21" ry="20" fill="#2a2924" opacity=".12"/><circle cx="286" cy="56" r="20" fill="#f3e6d6"/><circle cx="286" cy="56" r="16" fill="#9aa655"/><path d="M276 50q6 -6 12 -5" stroke="#c3cc86" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    ${T(160, 47, 'はるいちばん', 20, '#fff', 'middle', 700)}
    <rect y="184" width="320" height="48" fill="#d6e2d8"/>${T(160, 203, '1962〜63ねんごろ はじめて のる', 13)}${T(160, 222, '1964ねんから かくしゃが つかう', 13)}`);

  // ---------- こがらし ----------
  add('ww-kogarashi', '320 259', 'こがらし1ごうのきまりはとうきょうときんきでちがう。とうきょうは10がつなかばから11がつまつ、きんきはそうこうからとうじまで。どちらもきたよりのかぜでさいだいふうそく8メートルいじょう', `
    ${bg(260, '#d9cdb6')}
    ${clip('ww-kogarashi-a', 0, 0, 158, 112, 0, `<rect width="158" height="112" fill="#cbd7dd"/>${[[8, 52, 20], [32, 38, 18], [54, 58, 22], [80, 44, 20], [104, 62, 24], [132, 50, 20]].map(([x, y, w], i) => `<rect x="${x}" y="${y}" width="${w}" height="60" fill="${i % 2 ? '#9fb0ba' : '#aebdc5'}"/><rect x="${x + w - 6}" y="${y}" width="6" height="60" fill="#8b9da8"/>${[8, 18, 28].map(d => `<path d="M${x + 3} ${y + d}h${w - 12}" stroke="#e3ebee" stroke-width="3" stroke-dasharray="3 2"/>`).join('')}`).join('')}<path d="M0 98Q80 90 158 96V112H0Z" fill="#c9ad7c"/>${bare(38, 104, 1.1, -1)}${gust(146, 74, 44, WHITE, -1)}${gust(150, 90, 62, WHITE, -1)}${lf(72, 58, 20)}${lf(94, 84, -30, '#c9634e')}${lf(56, 94, 10, '#c9a24c', 0.8)}`)}
    ${clip('ww-kogarashi-b', 162, 0, 158, 112, 0, `<rect x="162" width="158" height="112" fill="#d5dcd6"/><path d="M162 86Q200 52 240 74Q280 50 320 76V112H162Z" fill="#a9b8a5"/><g transform="translate(278 98) scale(.78)">${[0, 1, 2].map(i => `<rect x="${-13 + i * 2}" y="${-20 - i * 19}" width="${26 - i * 4}" height="20" fill="#8a5a4a"/><path d="M${-27 + i * 3} ${-18 - i * 19}Q${-14 + i * 2} ${-21 - i * 19} ${-11 + i * 2} ${-28 - i * 19}H${11 - i * 2}Q${14 - i * 2} ${-21 - i * 19} ${27 - i * 3} ${-18 - i * 19}Z" fill="#5d6c75"/>`).join('')}<path d="M0 -66V-82" stroke="#5d6c75" stroke-width="2.500"/></g><path d="M162 98Q240 90 320 96V112H162Z" fill="#c9ad7c"/>${bare(200, 104, 1.1, -1)}${gust(306, 78, 44, WHITE, -1)}${gust(300, 92, 56, WHITE, -1)}${lf(232, 52, 20)}${lf(250, 70, -30, '#c9634e')}${lf(220, 94, 10, '#c9a24c', 0.8)}`)}
    <rect x="158" width="4" height="260" fill="#efe6d4"/>
    ${cap(79, 18, 'とうきょう', 14)}${cap(241, 18, 'きんき', 14)}
    ${[['きかん', '10がつなかば〜11がつまつ', '10/23ごろ〜12/22ごろ'], ['かぜ', 'にしほくせい〜きた', 'きたより'], ['つよさ', '8m/s いじょう', '8m/s いじょう']].map(([a, b, c], i) => { const y = 112 + i * 49; return `<rect y="${y}" width="320" height="49" fill="${i % 2 ? '#e3d8c2' : '#eee4d0'}"/>${`<g class="lb"><rect x="130" y="${y + 5}" width="60" height="18" rx="9" fill="#8a6f57"/>${T(160, y + 18.500, a, 12, '#fff')}</g>`}${T(79, y + 40, b, 11.5)}${T(241, y + 40, c, 11.5)}`; }).join('')}`);

  // ---------- たいふうの よびな ----------
  add('ww-nowaki', '320 226', 'へいあんじだいからのわきということばがつかわれていた。めいじになるとタイフーンやたいふうとかくようになった。えいかじしょではタイフーンにたいふうとぐふうがあてられた', `
    ${bg(226, '#8fa3ad')}
    ${clip('ww-nowaki-a', 0, 40, 104, 186, 0, `<rect y="40" width="104" height="186" fill="#cfd8d2"/>${cloud(66, 84, 0.8, '#b3c0bf')}<path d="M0 124H56V130H0Z" fill="#a98a63"/><path d="M0 92Q34 98 62 120H0Z" fill="#7d6a58"/><rect y="126" width="44" height="28" fill="#efe3cc"/><path d="M6 126v28M42 126v36M20 126v28" stroke="#8a6449" stroke-width="4"/><path d="M8 128h10v24H8zM22 128h9v24h-9z" fill="#b9c08a"/><rect y="152" width="50" height="6" fill="#a98a63"/><path d="M0 164Q50 156 104 162V226H0Z" fill="#a9b47c"/>${Array.from({ length: 11 }, (_, i) => `<path d="M${4 + i * 9} ${186 + (i % 3) * 4}q3 -18 20 -${22 + (i % 2) * 5}" stroke="${i % 2 ? '#8c9a5c' : '#c9b978'}" stroke-width="2.500" fill="none" stroke-linecap="round"/>`).join('')}${gust(58, 142, 22)}`)}
    ${clip('ww-nowaki-b', 108, 40, 104, 186, 0, `<rect x="108" y="40" width="104" height="186" fill="#dccbb0"/><rect x="108" y="158" width="104" height="68" fill="#a98a63"/><path d="M108 152H212V160H108Z" fill="#c4a273"/>${shadow(160, 156, 42, 4)}<path d="M160 112Q140 100 118 106V148Q140 143 160 153Q180 143 202 148V106Q180 100 160 112Z" fill="${WHITE}"/><path d="M160 112Q180 100 202 106V148Q180 143 160 153Z" fill="#eee5d0"/><path d="M114 152Q140 146 160 157Q180 146 206 152V146H202Q180 143 160 153Q140 143 118 148V146H114Z" fill="#8f4a3c"/><path d="M125 114q14 -3 28 4M125 122q14 -3 28 4M125 130q14 -3 28 4M125 138q14 -3 28 4" stroke="#a9a596" stroke-width="2" fill="none"/><path d="M174 111v29M184 110v29M194 110v28" stroke="#a9a596" stroke-width="2.500" stroke-dasharray="5 3"/>`)}
    ${clip('ww-nowaki-c', 216, 40, 104, 186, 0, `<rect x="216" y="40" width="104" height="186" fill="#b9cbd6"/>${cloud(246, 82, 0.8, '#9fb2bf')}<rect x="252" y="100" width="68" height="66" fill="#b8654f"/><rect x="304" y="100" width="16" height="66" fill="#984f3d"/><path d="M246 94H320V102H246Z" fill="#e6dcc8"/><path d="M252 124H320M252 146H320" stroke="#d9a08d" stroke-width="2"/>${[262, 284].map(x => `<path d="M${x} 142V120q6 -8 12 0V142Z" fill="#dce9ee"/>`).join('')}<rect y="162" x="216" width="104" height="64" fill="#b7a78c"/><path d="M233 172V112" stroke="#3f4a52" stroke-width="3.500"/><path d="M227 110l-2 -16h16l-2 16z" fill="#f2cf6b"/><path d="M224 95l9 -8l9 8z" fill="#3f4a52"/>${gust(222, 142, 12, WHITE, 1, 2.500)}${shadow(290, 176, 10)}${person(290, 176, 0.85, { top: '#5a5f70', bottom: '#4a4f52', hair: '#3f3a36' })}`)}
    ${[106, 214].map(x => `<circle cx="${x}" cy="180" r="14" fill="${WHITE}"/>${arrow(x + 9, 180, 90, 14, '#d98a4c', 8)}`).join('')}
    ${cap(160, 20, 'つよい かぜの よびな')}
    ${cap(52, 58, 'へいあん', 12)}${cap(160, 58, 'えいかじしょ', 12)}${cap(268, 58, 'めいじ', 12)}
    ${cap(52, 207, 'のわき', 15)}${cap(160, 207, '太風・颶風', 15)}${cap(268, 207, 'タイフーン', 15)}`);

  add('ww-okada', '320 226', 'きしょうがくしゃのおかだたけまつが1907ねんにたいふうをがくもんとしてていぎし、たいしょうじだいから颱風というかきかたがひろまった', `
    ${room(226, 178, '#e3dcc8', '#b98f68')}
    <rect x="124" y="34" width="180" height="96" rx="4" fill="#8a6449"/><rect x="130" y="40" width="168" height="84" rx="2" fill="#4f7a68"/><path d="M130 40H298V52Q210 50 130 70Z" fill="#5f8b78"/><rect x="140" y="126" width="150" height="6" rx="2" fill="#a98a63"/><rect x="156" y="123" width="14" height="3.500" rx="1.500" fill="${WHITE}"/><rect x="176" y="123" width="10" height="3.500" rx="1.500" fill="#f0cf73"/>
    <path d="M262 82m-3 0a3 3 0 1 1 6 0a7 7 0 1 1 -14 0a12 12 0 0 1 24 -3M250 82a13 13 0 0 0 24 7" stroke="${WHITE}" stroke-width="2.500" fill="none" stroke-linecap="round" opacity=".85"/>
    <rect x="8" y="60" width="44" height="118" fill="#a98a63"/>${[66, 104, 142].map(y => `<rect x="12" y="${y}" width="36" height="32" fill="#7d6148"/>${['#c9634e', '#6a98bd', '#e5b844', '#5f9f7f', '#d9c4a2'].map((c, i) => `<rect x="${14 + i * 6.600}" y="${y + 6 + (i % 2) * 3}" width="5.500" height="${26 - (i % 2) * 3}" fill="${c}"/>`).join('')}`).join('')}
    ${shadow(92, 200, 24, 4)}${person(92, 200, 2.3, { top: '#5a5f70', bottom: '#4a4f52', hair: '#3f3a36', arm: '<path d="M-6 -21.500L-8.600 -13.500" stroke="#5a5f70" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><path d="M6 -21.500L14 -28" stroke="#5a5f70" stroke-width="3.600" stroke-linecap="round"/><path d="M15 -29L22 -36" stroke="#c9a27c" stroke-width="1.200" stroke-linecap="round"/><circle cx="15.200" cy="-29.200" r="1.900" fill="#f3cfae"/>' })}<path d="M86 146l6 9l6 -9z" fill="${WHITE}"/><path d="M92 150l3 5l-3 12l-3 -12z" fill="#c9634e"/>
    ${T(196, 97, '颱風', 40, '#fffdf8')}
    ${cap(214, 19, 'おかだ たけまつ', 14)}${cap(214, 154, '1907ねん ていぎ')}${cap(214, 200, 'たいしょうから ひろまる')}`);

  add('ww-typhoon', '320 232', '颱のじは1946ねんのとうようかんじにはいっていなかったので、台風とかきかえられた', `
    ${room(232, 172, '#efe3cc', '#c9a27c')}
    ${[[82, '#d8cba9'], [238, '#fffdf8']].map(([x, c]) => `<rect x="${x - 42}" y="46" width="90" height="104" fill="#2a2924" opacity=".1"/><rect x="${x - 45}" y="42" width="90" height="104" fill="${c}"/><rect x="${x - 50}" y="37" width="100" height="8" rx="4" fill="#8a6449"/><rect x="${x - 50}" y="142" width="100" height="8" rx="4" fill="#8a6449"/><path d="M${x - 45} 45h90v5h-90z" fill="#2a2924" opacity=".08"/>`).join('')}
    ${arrow(178, 96, 90, 26, '#d98a4c', 9)}
    <rect x="98" y="182" width="124" height="7" rx="2" fill="#a98a63"/><path d="M106 189v14M214 189v14" stroke="#8a6449" stroke-width="5"/><path d="M160 178Q146 171 128 174V182Q146 178 160 183Q174 178 192 182V174Q174 171 160 178Z" fill="${WHITE}"/><path d="M160 178Q174 171 192 174V182Q174 178 160 183Z" fill="#e6dcc8"/>
    ${shadow(52, 202, 13)}${person(52, 202, 1.1, { top: '#6a98bd', bottom: '#5a5f70', arm: point('#6a98bd') })}${shadow(268, 202, 13)}${person(268, 202, 1.1, { top: '#c9634e', bottom: '#4f6f8c', long: true })}
    ${`<g class="lb"><text class="tx" x="82" y="111" text-anchor="middle" style="font-size:40px;letter-spacing:0"><tspan fill="#c2562f">颱</tspan>風</text></g>`}${T(238, 111, '台風', 40)}
    ${cap(160, 19, '1946ねん とうようかんじ', 13.5)}${T(160, 221, '「颱」の じが はいらなかった', 13.5)}`);

  // ---------- みて みよう（はた） ----------
  add('ww-look', '320 226', 'みてみよう。はるいちばんがでたひに、はたやきが、みなみからふいてくるかぜできたのほうへなびいているか、まえのひよりあたたかいかたしかめる', `
    ${bg(226, '#cfe6ee')}<path d="M0 0H150Q110 80 100 170H0Z" fill="#f8dfc0" opacity=".65"/>${sun(38, 62, 16)}${cloud(212, 34, 0.9)}
    ${hill(170, '#a9c79a', '#8fb583')}
    ${gust(22, 104, 82, '#e08a5c', 1, 5)}${gust(44, 126, 66, '#e8a578', 1, 5)}
    ${bent(246, 178, 0.84, 1, '#7fb58f', '#5f9f7f')}${flag(164, 62, 122, 1, '#e09d62', '#c47f45', 1.15)}
    ${shadow(92, 200, 15)}${shadow(122, 200, 12)}${person(92, 200, 1.35, { top: '#5f9f7f', bottom: '#5a5f70', long: true })}${person(122, 200, 1.05, { top: '#e5b844', bottom: '#4f6f8c', arm: point('#e5b844') })}
    <rect x="30" y="196" width="6" height="14" fill="#8a6449"/><rect x="22" y="146" width="22" height="52" rx="4" fill="#b0835a"/><rect x="25" y="149" width="16" height="46" rx="3" fill="${WHITE}"/><rect x="31" y="153" width="4" height="34" rx="2" fill="#dfe6e8"/><rect x="31" y="162" width="4" height="24" rx="2" fill="#d9604d"/><circle cx="33" cy="188" r="4.500" fill="#d9604d"/>
    ${cap(38, 22, 'みなみ', 14)}${cap(290, 22, 'きた', 14)}${cap(204, 209, 'はたは きたへ なびく？')}`);

  add('ww-look-kogarashi', '320 230', 'みてみよう。はるいちばんのひと、こがらしのひで、はたのなびくむきをくらべる', `
    ${bg(230, '#8a6f57')}
    ${clip('ww-look-kogarashi-a', 0, 34, 158, 196, 0, `<rect y="34" width="158" height="196" fill="#dcebe6"/>${sun(28, 62, 11)}<path d="M0 166Q80 156 158 164V230H0Z" fill="#a9c79a"/>${[[18, 172, '#e2705c'], [36, 176, '#e5b844'], [136, 172, '#e2705c']].map(([x, y, c]) => `<path d="M${x} ${y + 12}v-12" stroke="#4f8f6a" stroke-width="2.500"/><path d="M${x - 5} ${y - 8}l2.500 3l2.500 -4l2.500 4l2.500 -3v6q-5 6 -10 0z" fill="${c}"/>`).join('')}${gust(8, 104, 34, '#e08a5c', 1, 4)}${gust(16, 124, 30, '#e8a578', 1, 4)}${flag(78, 74, 108, 1, '#e09d62', '#c47f45')}${shadow(112, 180, 12)}${person(112, 180, 1.05, { top: '#e5b844', bottom: '#4f6f8c' })}`)}
    ${clip('ww-look-kogarashi-b', 162, 34, 158, 196, 0, `<rect x="162" y="34" width="158" height="196" fill="#c3d0d8"/>${cloud(204, 58, 0.8, '#aebdc7')}<path d="M162 166Q240 156 320 164V230H162Z" fill="#c9ad7c"/>${bare(300, 172, 1.2, -1)}${gust(314, 104, 34, WHITE, -1, 4)}${gust(306, 124, 30, '#e6eef2', -1, 4)}${flag(242, 74, 108, -1, '#6a98bd', '#4f7fa8')}${lf(182, 120, 20)}${lf(262, 132, -30, '#c9634e')}${lf(270, 154, 10, '#c9a24c', 0.8)}${shadow(212, 180, 12)}${person(212, 180, 1.05, { top: '#8f5f8c', bottom: '#5a5f70' })}<path d="M204.500 156q7.500 4 15 0v5q-7.500 4 -15 0z" fill="#d9604d"/><path d="M206 159l-13 -3l-3 5l15 3z" fill="#d9604d"/>`)}
    ${T(160, 22, 'みぎが きた、ひだりが みなみ', 13, '#fff')}
    ${cap(79, 196, 'はるいちばん')}${cap(79, 217, 'きたへ')}${cap(241, 196, 'こがらし')}${cap(241, 217, 'みなみへ')}`);

  // ---------- ふうそく ----------
  add('ws-10min', '320 230', 'ふうそく10メートルは、1びょうで10メートルすすむはやさ。てんきよほうのふうそくは10ぷんかんのへいきん', `
    ${bg(230, '#c6dfe9')}${cloud(44, 60, 0.8)}${cloud(280, 56, 0.7)}${hill(112, '#a9c79a')}
    <rect y="126" width="320" height="38" fill="#c98468"/><rect y="126" width="320" height="4" fill="#dba088"/><path d="M0 145H320" stroke="#e9c3b3" stroke-width="1.500"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => `<path d="M${40 + i * 24} ${i % 5 ? 153 : 148}V164" stroke="${WHITE}" stroke-width="${i % 5 ? 1.8 : 3}"/>`).join('')}
    <path d="M40 72H258V62L280 80L258 98V88H40Q34 80 40 72Z" fill="#6a98bd"/><path d="M40 80H280L258 98V88H40Q37 84 37 80Z" fill="#4f7fa8"/>
    ${lf(60, 108, 20, '#7fa56c', 0.8)}${lf(150, 112, -20, '#7fa56c', 0.8)}${lf(236, 108, 30, '#7fa56c', 0.8)}
    <rect y="164" width="320" height="66" fill="#d9e6cd"/>
    <circle cx="66" cy="203" r="20" fill="#5d6c75"/><circle cx="66" cy="203" r="16.500" fill="${WHITE}"/><path d="M66 203V186.500A16.500 16.500 0 0 1 80.300 194.800Z" fill="#e09d62"/><path d="M66 203V190M66 203L77 196.600" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><circle cx="66" cy="203" r="2" fill="${INK}"/>
    ${mast(268, 206, 18, 4)}${base(268, 226, 18)}${prop(268, 205, 0.6)}
    ${cap(160, 22, '1じかんで 36キロメートル')}${T(156, 84.500, '1びょうで 10メートル', 13.5, '#fff', 'middle', 700)}
    ${T(40, 180, '0', 13)}${T(272, 180, '10メートル', 13)}${cap(162, 204, '10ぷんかん ならす', 13.5)}`);

  add('ws-max', '320 226', 'さいだいふうそくは、10ぷんかんへいきんふうそくのうち、いちばんおおきかったあたい', `
    ${bg(226, '#c6dfe9')}${cloud(60, 38, 0.9)}${cloud(282, 72, 0.7)}<path d="M0 156Q60 126 120 148T240 140T320 146V190H0Z" fill="#b5d0b0"/>
    <rect y="180" width="320" height="46" fill="#8fb583"/>
    ${[48, 72, 60, 96, 84, 108, 72, 60].map((h, i) => { const x = 56 + i * 32, m = i === 5, y = 180 - h; return `<rect x="${x}" y="${y}" width="24" height="${h}" rx="3" fill="${m ? '#e5925a' : '#7fabc9'}"/><rect x="${x + 16}" y="${y}" width="8" height="${h}" rx="3" fill="${m ? '#c97440' : '#5f8fb0'}"/><path d="M${x + 3} ${y + 3}h18" stroke="${WHITE}" stroke-width="2" opacity=".6" stroke-linecap="round"/>`; }).join('')}
    <path d="M44 180H314" stroke="#6b8f60" stroke-width="3"/>
    ${mast(28, 118, 60, 4)}${base(28, 182, 20)}${prop(28, 116, 0.56)}
    <path d="M220 66l-8 -12h5v-8h14v8h5l-8 12z" fill="#e5925a" transform="translate(4 2)"/>
    ${cap(224, 32, 'さいだいふうそく', 14)}${T(160, 209, '1ぼん ＝ 10ぷんかんの へいきん', 13.5)}`);

  add('ws-3sec', '320 236', 'しゅんかんふうそくは、0.25びょうごとのあたいを3びょうかんへいきんしたもの（12このへいきん）。2007ねん12がつ4かからいまのやりかた', `
    ${bg(236, '#cfe0ea')}${cloud(30, 50, 0.7)}${cloud(268, 22, 0.6)}
    <rect y="152" width="320" height="84" fill="#a9c79a"/>
    ${[40, 56, 48, 72, 64, 48, 56, 80, 64, 56, 48, 64].map((h, i) => { const x = 20 + i * 18.5, y = 152 - h; return `<rect x="${x}" y="${y}" width="14" height="${h}" rx="2.500" fill="#7fabc9"/><rect x="${x + 9.5}" y="${y}" width="4.500" height="${h}" rx="2" fill="#5f8fb0"/>`; }).join('')}
    <path d="M14 94H246" stroke="#c9523e" stroke-width="3" stroke-dasharray="8 5" stroke-linecap="round"/><path d="M12 152H246" stroke="#6b8f60" stroke-width="3"/>
    <rect x="272" y="104" width="14" height="10" rx="2" fill="#5d6c75"/><circle cx="279" cy="132" r="24" fill="#5d6c75"/><circle cx="279" cy="132" r="19.500" fill="${WHITE}"/>
    ${T(279, 129, '3', 14, '', 'middle', 700)}${T(279, 141, 'びょう', 11.5)}
    ${cap(132, 24, 'しゅんかんふうそく', 14)}${tag(282, 78, 'へいきん', 244, 94, 12)}
    ${T(160, 175, '0.25びょうごと × 12こ ＝ 3びょう', 13)}<rect y="190" width="320" height="46" fill="#8fb583"/>${cap(160, 213, '2007ねんから この やりかた', 13.5)}`);

  add('ws-gust', '320 230', 'さいだいしゅんかんふうそくは、しゅんかんふうそくのうちいちばんおおきかったあたい', `
    ${bg(230, '#bfd3de')}${cloud(40, 42, 0.9, '#dfe8ec')}
    <path d="M0 116L22 108L38 120L52 98L66 108L82 102L98 116L114 58L130 106L146 96L162 101L178 90L194 98L210 82L226 94L242 87L258 92L276 82L298 90L320 86V172H0Z" fill="#9fc1d5"/><path d="M0 116L22 108L38 120L52 98L66 108L82 102L98 116L114 58L130 106L146 96L162 101L178 90L194 98L210 82L226 94L242 87L258 92L276 82L298 90L320 86" stroke="#4f7fa8" stroke-width="3.500" fill="none" stroke-linejoin="round"/>
    <circle cx="114" cy="58" r="12" fill="#e5925a" opacity=".35"/><circle cx="114" cy="58" r="6.500" fill="#d9604d"/>
    <path d="M0 172Q80 160 170 166T320 164V230H0Z" fill="#8fb583"/><path d="M0 200Q160 188 320 198V230H0Z" fill="#a9c79a"/>
    ${gust(18, 150, 48, WHITE, 1, 3.5)}${gust(30, 172, 34, WHITE, 1, 3.500)}
    ${shadow(114, 194, 13)}<path d="M126 168L146 148" stroke="#5d6c75" stroke-width="2.500" stroke-linecap="round"/><path d="M146 148C136 140 138 128 146 122L158 126C168 130 172 142 170 156C162 160 152 158 146 148Z" fill="#c9634e"/><path d="M146 148L158 126C168 130 172 142 170 156Z" fill="#d98472"/><path d="M146 148L170 156C162 160 152 158 146 148Z" fill="#a84c39"/>
    ${person(114, 194, 1.1, { top: '#e5b844', bottom: '#4f6f8c', long: true, mouth: 'M-1.200 -27a1.200 1.400 0 1 0 2.400 0a1.200 1.400 0 1 0 -2.400 0', arm: point('#e5b844') })}
    ${bent(236, 192, 0.7)}
    ${tag(212, 32, 'さいだいしゅんかんふうそく', 114, 58, 13)}${T(160, 217, 'いっしゅんの いちばん つよい かぜ', 13.5)}`);
})();
