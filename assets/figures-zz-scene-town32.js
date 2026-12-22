// 場面の図：まちのなか その32（トンネルの れきしと ことば）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, arrow, bg, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const kid = (x, y, s, o = {}) => {
    const { rot = 0, head = 0, flip = 1, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', skin = '#f3cfae', long = false, armN = [[0, -13], [3, -7], [6, -2]], armF, legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], toe = 0, happy = false } = o;
    const leg = (l, c) => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${e.join(' ')}) rotate(${toe})" d="M-.5 1.500H3.500" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const arm = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${top}" stroke-width="4.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${skin}"/>`; };
    return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s}) rotate(${rot})">${armF ? arm(armF) : ''}${leg(legF, bottom)}${leg(legN, bottom)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${top}"/><path d="M-5 2L-5 -13Q-4 -18 0 -18Q-2 -10 -1.500 2Z" fill="${INK}" opacity=".1"/><g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${skin}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${skin}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${skin}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/></g>${arm(armN)}</g>`;
  };
  const n1 = v => +v.toFixed(1);
  const going = (x1, y1, x2, y2, c = '#e09d62', w = 5, dash = '') => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, L = Math.hypot(x2 - x1, y2 - y1); return `<g transform="translate(${n1(x2)} ${n1(y2)}) rotate(${n1(a)})"><path d="M${n1(-L)} 0H${n1(-w * 1.6)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/><path d="M0 0L${n1(-w * 2)} ${n1(-w * 1.3)}V${n1(w * 1.3)}Z" fill="${c}"/></g>`; };
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  const band = (h, y, s, c = '#36424a', z = 15) => `<path d="M0 ${y}H320V${h}H0Z" fill="${c}"/>${B(160, n1((y + h) / 2 + z * 0.36), s, WHITE, z)}`;
  const tg = (cx, cy, s, tx, ty, z = 12, c = INK) => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 15); return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${c}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${c}" stroke="${WHITE}" stroke-width="1.200"/>`}<rect x="${n1(cx - w / 2)}" y="${cy - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(cx, n1(cy + z * 0.36), s, z)}</g>`; };
  const box = (x, y, w, h, c) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c}"/>`;
  const at = (x, y, r, s, p) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${p}</g>`;
  const back = (x, y, s, o = {}) => { const { top = '#5f97c4', bottom = '#4a5a70', hair = '#5a4334', skin = '#f3cfae', arm = [[-8.6, -13.5], [8.6, -13.5]] } = o; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="${bottom}"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-6 -21.500L${arm[0].join(' ')}M6 -21.500L${arm[1].join(' ')}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/>${arm.map(a => `<circle cx="${a[0]}" cy="${a[1] + (a[1] < -21 ? -1.3 : 1.3)}" r="1.900" fill="${skin}"/>`).join('')}<path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/><circle cy="-31" r="8.400" fill="${skin}"/><path d="M-8.900 -30C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.900 -30C8.500 -25.500 5 -23.800 0 -23.800S-8.500 -25.500 -8.900 -30Z" fill="${hair}"/></g>`; };
  const brk = (d, c = '#f2c230', w = 3) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const hs = (cx, base, r, leg) => `M${cx - r} ${base}V${base - leg}A${r} ${r} 0 0 1 ${cx + r} ${base - leg}V${base}Z`;
  const rock = (l, c = '#93754f', o = 0.6) => `<g fill="${c}" opacity="${o}">${l.map(([x, y, r]) => `<path d="M${x - r} ${n1(y + r * 0.5)}L${n1(x - r * 0.4)} ${n1(y - r * 0.6)}L${n1(x + r * 0.6)} ${n1(y - r * 0.5)}L${x + r} ${n1(y + r * 0.6)}Z"/>`).join('')}</g>`;
  const deep = (cx, base, r, leg) => [['#57636b', 1], ['#657279', 0.85], ['#75828a', 0.64], ['#8a979e', 0.44]].map(([c, k]) => `<path d="${hs(cx, base, n1(r * k), n1(leg * k))}" fill="${c}"/>`).join('');
  const RED = '#e0703e';
  const old = (x, y, s, o = {}) => { const { robe = -4, top = '#7f9db6', bottom = '#5a5f70', coat = '', beard = '', hat = '', sash = '' } = o, L = robe != null; return person(x, y, s, { ...o, bottom }) + at(x, y, 0, s, `${L ? `<path d="M-7 -14H7L8.500 ${robe}Q0 ${robe + 1.5} -8.500 ${robe}Z" fill="${top}"/><path d="M3 -14H7L8.500 ${robe}Q6 ${robe + 1} 4 ${robe + 1}Z" fill="${INK}" opacity=".12"/>` : ''}${coat ? `<path d="M-5 -24L-7.200 -20L-7.600 -8H-3L-1 -17L-3 -24ZM5 -24L7.200 -20L7.600 -8H3L1 -17L3 -24Z" fill="${coat}"/><path d="M-3 -23.500H3L1.500 -21H-1.500Z" fill="${WHITE}"/>` : ''}${sash ? `<path d="M-7.200 -15.500H7.200V-12.500H-7.200Z" fill="${sash}"/>` : ''}${beard ? `<path d="M-8 -29Q-8 -21.500 0 -20.500T8 -29Q6 -25.500 3 -26.200Q0 -27.400 -3 -26.200Q-6 -25.500 -8 -29Z" fill="${beard}"/>` : ''}${hat === 'top' ? '<path d="M-7 -37L-7.500 -50H7.500L7 -37Z" fill="#3a3f45"/><path d="M-7 -40H7V-37H-7Z" fill="#6b7276"/><path d="M-11 -38H11V-35.500H-11Z" fill="#2b2f33"/>' : hat === 'straw' ? '<path d="M-14 -35L0 -45L14 -35Z" fill="#d9bd82"/><path d="M0 -45L14 -35H5Z" fill="#c2a262"/>' : hat === 'bun' ? '<path d="M-2 -44Q0 -47 2 -44L1.500 -40H-1.500Z" fill="#3a3430"/>' : ''}`); };
  const side = (x, y, s, f, o = {}) => kid(x, n1(y - 19 * s), s, { ...o, flip: f }) + (o.hem != null ? at(x, y, 0, s, `<g transform="scale(${f} 1)"><path d="M-5.200 -24H5.700L${n1(6 + o.hem * 0.2)} ${n1(-19 + o.hem)}H${n1(-6 - o.hem * 0.2)}Z" fill="${o.top}"/><path d="M-5.200 -24H-2L${n1(-3 - o.hem * 0.1)} ${n1(-19 + o.hem)}H${n1(-6 - o.hem * 0.2)}Z" fill="${INK}" opacity=".12"/><path d="M-5.300 -23H5.700V-20.500H-5.300Z" fill="${o.sash || INK}" opacity=".7"/></g>`) : '');
  const pick = (x, y, s, r, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s}) rotate(${r})"><path d="M0 4V-22" stroke="#a5713f" stroke-width="3" stroke-linecap="round"/><path d="M-9 -17Q0 -25 13 -17L13.500 -15.500Q0 -20 -9 -14.500Z" fill="#6f7f88"/></g>`;
  const mt = (d, c) => `<path d="${d}" fill="${c}"/>`;
  // ---------- この ファイルの ぶひん ----------
  const NAVY = '#36506b', BROWN = '#6b4a33', HOLE = '#4f4336', GOLD = '#fbe08a';
  const HK = '#3a3430', LEG = '#e8b993';
  // のみと つちで いわを ほる ひと
  const chis = (x, y, s, f, o = {}) => side(x, y, s, f, { hair: HK, bottom: LEG, hem: 10, armN: [[0, -13], [6, -11], [11, -9]], armF: [[0, -13], [-5, -19], [2, -24]], ...o }) + `<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><path d="M10 -28H20" stroke="#6f7f88" stroke-width="2.600" stroke-linecap="round"/><path d="M2 -43L9 -37" stroke="#a5713f" stroke-width="2.400" stroke-linecap="round"/><path d="M6 -41L13 -35L10 -32L4 -37Z" fill="#6f7f88"/></g>`;
  // きしゃ（みぎむき）
  const loco = (x, y, s) => at(x, y, 0, s, `<path d="M-46 -4V-20H-22V-4ZM-20 -4V-22H-6V-16H18V-4Z" fill="#3f474c"/><path d="M-48 -22H-20V-19H-48ZM-22 -25H-4V-21H-22Z" fill="#2b3236"/><path d="M8 -16V-25H14V-16ZM0 -16V-20H4V-16Z" fill="#2b3236"/><path d="M-17 -19h8v6h-8zM-42 -17h6v6h-6zM-33 -17h6v6h-6z" fill="#cfe3ea"/>${[-40, -28, -14, -3, 8].map(x => `<circle cx="${x}" cy="-3" r="4" fill="#8a4438"/>`).join('')}`);
  const BALD = '#dcc3aa';
  const monk = (x, y, s, o = {}) => old(x, y, s, { top: '#8a7a69', sash: '#d99a4e', hair: BALD, robe: -4, ...o });
  // レンガの すじ
  const brick = (x, y, w, h, c = '#a5533f', st = 9) => `<path d="${[...Array(Math.floor(h / st))].map((_, i) => `M${x} ${n1(y + (i + 1) * st)}H${x + w}`).join('')}${[...Array(Math.floor(h / st))].map((_, i) => [...Array(Math.floor(w / 18))].map((_, j) => `M${x + j * 18 + (i % 2 ? 15 : 6)} ${n1(y + i * st)}v${st}`).join('')).join('')}" stroke="${c}" stroke-width="1.200" fill="none"/>`;

  // ---------- 1818ねんの シールド ----------
  {
    const X = [73, 133, 193], Yy = [50, 98, 146], C = ['#5f97c4', '#e0b040', '#5f9f7f', '#c9634e', '#8a6b9c', '#5f97c4', '#5f9f7f', '#c9634e', '#e0b040'];
    add('tn-hist-shield-1818', '320 254', '1818ねん、ブルネルはシールドのとっきょをとった。ほるひとたちをてつのわくでかこみ、くずれてくるつちからまもりながらすすむ', `
    ${bg(254, '#a88863')}${mt('M0 30Q90 8 170 26T320 18V70Q240 84 170 74T0 88Z', '#b99a76')}${mt('M0 160Q50 146 100 158T320 146V190Q240 200 160 194T0 204Z', '#997a56')}${rock([[24, 116, 9], [44, 182, 7], [292, 122, 9], [276, 176, 7], [20, 54, 7]], '#7d6040', 0.8)}
    <path d="M56 214V40H264V214Z" fill="#46525a"/><path d="M60 214V44H260V214Z" fill="#5d6a72"/>
    ${Yy.map((y, r) => X.map((x, c) => { const i = r * 3 + c; return box(x, y, 54, 42, '#8a7350') + `<path d="M${x + 5} ${y + 10}l4 -6h5l5 7z" fill="#7a6343"/>` + box(x, y + 38, 54, 4, '#b0835a') + back(x + 24, y + 40, 0.86, { top: C[i], arm: [[-9, -15], [11, i % 2 ? -30 : -27]] }) + pick(x + 34, y + (i % 2 ? 13 : 16), 0.62, 16); }).join('')).join('')}
    <path d="M60 44H260V48H60ZM60 44H65V212H60Z" fill="#a3b0b6"/><path d="M69 48V200M129 48V200M189 48V200M250 48V200" stroke="#8fa3ad" stroke-width="3"/>
    ${rock([[148, 14, 10], [196, 14, 11], [240, 14, 9]], '#6f5438', 1)}${[148, 196, 240].map(x => arrow(x, 40, 180, 14, RED, 7)).join('')}
    ${tg(64, 16, 'くずれて くる つち', 144, 14, 11.6)}${tg(276, 88, 'てつの わく', 254, 116, 12)}
    ${band(254, 200, '', NAVY)}${B(160, 222, 'てつの わくで まもりながら ほる', WHITE, 16)}${B(160, 243, 'ブルネルの シールド（1818ねん）', GOLD, 13)}`);
  }

  // ---------- テムズトンネル ----------
  add('tn-hist-thames', '320 250', '1825ねん、ロンドンのテムズがわのしたをほりはじめた。しんすいが5かいあり、18ねんかかって1843ねんにかいつうした', `
    ${bg(250, '#d3e0e4')}${cloud(150, 22, 0.8)}
    <path d="M0 62V40H14V30H24V40H40V34L46 26L52 34V62ZM268 62V36H280V28H286V36H296V20L301 8L306 20V36H320V62Z" fill="#a9b7bd"/><path d="M200 62V50H214V42H222V50H240V46H252V62Z" fill="#bcc8cc"/>
    ${box(0, 58, 320, 68, '#6fa5c8')}${box(0, 58, 320, 12, '#8bbad6')}<path d="M20 84H50M230 80H264M96 104H124M196 106H226" stroke="#b5d6e6" stroke-width="3" stroke-linecap="round"/>
    ${mt('M96 50H168L158 70H106Z', '#8a5f3a')}${mt('M96 50H168L166 54H98Z', '#c99a66')}<path d="M132 50V12" stroke="#6b4a33" stroke-width="3"/>${mt('M130 14Q104 30 108 46H130Z', '#fbf6ea')}${mt('M135 18Q158 32 156 46H135Z', '#e6dcc4')}
    ${mt('M0 112Q80 124 160 118T320 114V216H0Z', '#a88863')}${mt('M0 112Q80 124 160 118T320 114V124Q240 128 160 128T0 122Z', '#c2a57c')}${rock([[288, 146, 8], [300, 190, 7], [272, 200, 6]], '#7d6040', 0.8)}
    ${box(0, 142, 214, 60, '#c9634e')}${brick(0, 142, 214, 8, '#e6b7a4', 8)}${brick(0, 194, 214, 8, '#e6b7a4', 8)}${box(0, 151, 214, 42, HOLE)}
    ${box(0, 183, 206, 10, '#6fa5c8')}<path d="M8 186H34M92 187H120M160 186H184" stroke="#cfe5f0" stroke-width="2" stroke-linecap="round"/>
    ${[22, 60, 98, 136, 174].map(x => mt(`M${x} 126Q${x + 6} 138 ${x + 6} 143A6 6 0 0 1 ${x - 6} 143Q${x - 6} 138 ${x} 126Z`, '#5b9bc4') + `<path d="M${x} 153V181" stroke="#8bbad6" stroke-width="3" stroke-dasharray="6 4"/>`).join('')}
    ${box(212, 138, 32, 68, '#5d6a72')}${box(212, 138, 4, 68, '#a3b0b6')}${[0, 1, 2].map(i => box(218, 142 + i * 21, 26, 18, '#8a7350') + side(226, 160 + i * 21, 0.4, 1, { top: ['#5f97c4', '#e0b040', '#5f9f7f'][i], armN: [[0, -13], [6, -13], [11, -14]] })).join('')}
    ${tg(262, 96, 'テムズがわ', null, null, 13)}${tg(284, 134, 'シールド', 240, 140, 12)}
    ${band(250, 214, '1825〜1843ねん・しんすい 5かい', NAVY, 16)}`);

  // ---------- まるい シールド ----------
  add('tn-hist-greathead', '320 246', '1865ねんバーロウがまるいシールドのとっきょをとり、グレートヘッドが1869ねんにほりはじめたタワーサブウェイは1870ねんにかいつうした', `
    ${bg(246, '#dbe6e6')}${cloud(238, 20, 0.8)}
    ${mt('M0 50V28H8V22H12V28H18V22H22V28H28V10H34V4H38V10H48V4H52V10H58V28H64V22H68V28H76V50Z', '#c9b48c')}${mt('M50 10H58V50H50ZM70 28H76V50H70Z', '#a8946c')}<path d="M40 18v7M40 32v7M16 34v6M68 34v6" stroke="#7d6a50" stroke-width="3"/>
    ${box(0, 48, 320, 42, '#6fa5c8')}${mt('M0 48H92L82 58Q40 62 0 60Z', '#a9cf95')}${box(92, 48, 228, 8, '#8bbad6')}<path d="M120 70H150M210 66H244M270 78H304M40 78H70" stroke="#b5d6e6" stroke-width="3" stroke-linecap="round"/>
    ${mt('M0 84Q80 94 160 88T320 86V210H0Z', '#a88863')}${mt('M0 84Q80 94 160 88T320 86V96Q240 100 160 99T0 95Z', '#c2a57c')}${rock([[22, 184, 7], [274, 116, 8], [298, 176, 7]], '#7d6040', 0.8)}
    ${mt('M0 110H196A16 32 0 0 1 196 174H0Z', '#7f8f98')}${mt('M0 110H196V122H0Z', '#a3b0b6')}${mt('M0 160H200L196 174H0Z', '#5d6a72')}<path d="${[14, 40, 66, 92, 118, 144, 170].map(x => `M${x} 110A16 32 0 0 1 ${x} 174`).join('')}" stroke="#5d6a72" stroke-width="2.500" fill="none"/>
    ${mt('M190 104H224A18 38 0 0 1 224 180H190Z', '#46525a')}${mt('M190 104H224V114H190Z', '#8fa3ad')}<ellipse cx="224" cy="142" rx="18" ry="38" fill="#8fa3ad"/><ellipse cx="225" cy="142" rx="14.500" ry="32" fill="#c7a877"/><path d="M225 110V174M211 142H239.500" stroke="#5d6a72" stroke-width="4"/>
    ${going(252, 142, 304, 142, '#f2c230', 9)}
    ${tg(258, 192, 'まるい シールド', 228, 172, 12.5)}${tg(92, 142, 'いちねん たらずで ほった', null, null, 12.5)}${tg(272, 28, 'テムズがわ', 268, 60, 12)}
    ${band(246, 208, 'タワー・サブウェイ（1870ねん）', NAVY, 16.5)}`);

  // ---------- さくがんき ----------
  add('tn-hist-drill', '320 252', 'アルプスのモンスニトンネルで、ゾンメイエはあっしゅくくうきでうごくさくがんきをかんがえ、1にちに4.6メートルほりすすめた', `
    ${bg(252, '#7d6a50')}${mt('M0 30Q60 12 130 22T250 20L320 28V0H0Z', '#5f4e3a')}${mt('M0 40Q70 24 140 34T240 32V178H0Z', '#8f7a5c')}${box(0, 172, 320, 34, '#6b5a43')}
    ${mt('M320 10H262L244 34L254 62L236 92L250 122L238 150L246 178H320Z', '#b0987a')}${mt('M262 10L244 34L254 62L276 50ZM254 62L236 92L250 122L272 96ZM250 122L238 150L246 178H270L266 146Z', '#c9b392')}${rock([[300, 40, 9], [298, 128, 9], [286, 160, 6]], '#8a7256', 0.8)}
    <path d="M30 20V44M160 14V40" stroke="#4a4038" stroke-width="2"/>${[30, 160].map(x => `<circle cx="${x}" cy="52" r="20" fill="#fbe08a" opacity=".25"/>` + box(x - 6, 43, 12, 17, '#fbe08a') + box(x - 8, 41, 16, 4, '#4a4038') + box(x - 8, 59, 16, 4, '#4a4038')).join('')}
    <path d="M0 184H236" stroke="#8fa3ad" stroke-width="4"/><path d="M12 188v6M48 188v6M84 188v6M120 188v6M156 188v6M192 188v6" stroke="#4a3a2c" stroke-width="8"/>
    <rect x="6" y="116" width="74" height="46" rx="20" fill="#4f7fa8"/><rect x="6" y="120" width="74" height="14" rx="7" fill="#7fa9c9"/><path d="M26 116V162M60 116V162" stroke="#36506b" stroke-width="3"/>${box(8, 162, 70, 7, '#5f4e3a')}${[22, 64].map(x => `<circle cx="${x}" cy="175" r="8" fill="#36424a"/><circle cx="${x}" cy="175" r="3" fill="#a3b0b6"/>`).join('')}
    <path d="M78 138C96 138 92 160 108 156S118 122 134 120" stroke="#36424a" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${box(130, 160, 84, 8, '#8a5f42')}<path d="M150 160V128M192 160V128" stroke="#5d6a72" stroke-width="7"/>${[146, 198].map(x => `<circle cx="${x}" cy="174" r="9" fill="#36424a"/><circle cx="${x}" cy="174" r="3.500" fill="#a3b0b6"/>`).join('')}
    ${box(132, 106, 76, 24, '#6f7f88')}${box(132, 106, 76, 8, '#a9b7bd')}${box(140, 102, 7, 32, '#46525a')}${box(194, 102, 7, 32, '#46525a')}<path d="M208 118H242" stroke="#dfe3e2" stroke-width="6"/>
    <path d="M238 106L230 96M242 128L232 138M246 104L246 92" stroke="#fbe08a" stroke-width="3" stroke-linecap="round"/>${rock([[232, 170, 7], [222, 176, 5], [242, 176, 6]], '#c9b392', 1)}
    ${side(112, 188, 1.35, 1, { top: '#c9634e', bottom: '#5a5f70', hair: '#4a382c', armN: [[0, -13], [8, -14], [15, -18]] })}
    ${tg(44, 96, 'くうき', 44, 128, 13)}${tg(188, 80, 'さくがんき', 172, 108, 13)}
    ${band(252, 204, '', BROWN)}${B(160, 224, 'あっしゅく くうきの さくがんき', WHITE, 15.5)}${B(160, 245, '1にち 4.6メートル', GOLD, 15)}`);

  // ---------- ダイナマイト ----------
  add('tn-hist-dynamite', '320 248', '1867ねんノーベルがダイナマイトのとっきょをとった。ゴッタルドトンネルはダイナマイトとさくがんきで1882ねんにかんせいした', `
    <clipPath id="tn-hist-dynamite-a"><rect x="161" width="159" height="198"/></clipPath>${bg(248, '#e6c3a8')}${box(0, 0, 159, 150, '#d9cba6')}${box(14, 14, 50, 46, '#b9d6df')}<path d="M39 14V60M14 37H64" stroke="#fbf6ea" stroke-width="4"/><rect x="12" y="12" width="54" height="50" fill="none" stroke="#a5713f" stroke-width="4"/>${box(84, 44, 66, 5, '#a5713f')}${mt('M92 44V28H97V22H103V28H108V44Z', '#8fb9a0')}${mt('M118 44L124 30V22H130V30L136 44Z', '#c98a5a')}
    ${old(38, 178, 2.1, { robe: null, top: '#e6d9bd', coat: '#4a4038', beard: '#6b4a35', hair: '#6b4a35', bottom: '#4a5a70', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L15 -20" stroke="#4a4038" stroke-width="3.600" stroke-linecap="round"/><circle cx="17" cy="-20" r="2" fill="#f3cfae"/>' })}
    ${box(0, 150, 159, 48, '#8a5f42')}${box(0, 146, 159, 8, '#b0835a')}${[84, 101, 118].map(x => box(x, 88, 15, 58, '#d0533f') + box(x, 88, 5, 58, '#ea8a76') + box(x, 88, 15, 5, '#f0c9a0')).join('')}${box(82, 108, 53, 7, '#c7a877')}<path d="M108 88C106 74 120 78 124 64" stroke="#4a4038" stroke-width="3" fill="none" stroke-linecap="round"/>
    <g clip-path="url(#tn-hist-dynamite-a)">${box(161, 0, 159, 200, '#cfe5ea')}${mt('M150 130L186 54L206 84L246 22L286 92L302 70L330 120V200H150Z', '#8fa3ad')}${mt('M246 22L286 92L302 70L330 120V200H262L250 120Z', '#7b8f99')}${mt('M246 22L266 57L256 66L246 56L234 68L225 54ZM186 54L200 75L188 82L174 80ZM302 70L314 90L300 88L292 84Z', WHITE)}
    ${mt('M150 134Q200 102 246 104T330 128V200H150Z', '#7dac73')}${tree(182, 142, 0.7, '#4f8a6a')}${tree(306, 142, 0.7, '#4f8a6a')}${mt(hs(246, 178, 36, 30), '#d9d2c0')}${mt(hs(246, 178, 28, 30), '#3b454b')}<path d="M214 134L221 137M224 119L230 124M246 112V120M268 119L262 124M278 134L271 137" stroke="#a89f8a" stroke-width="2"/>${box(150, 176, 180, 24, '#b9a88a')}${box(150, 178, 180, 4, '#6f7f88')}
    ${loco(195, 178, 0.92)}${box(150, 178, 180, 4, '#6f7f88')}${cloud(196, 142, 0.5, '#eef0ee')}</g>
    ${box(159, 0, 2, 200, WHITE)}${box(0, 196, 160, 52, '#a84c39')}${box(160, 196, 160, 52, NAVY)}${B(80, 217, '1867ねん', GOLD, 15)}${B(80, 238, 'ダイナマイト', WHITE, 15)}${B(240, 217, '1882ねん', GOLD, 15)}${B(240, 238, 'ゴッタルド トンネル', WHITE, 14)}`);

  // ---------- はこねようすい ----------
  add('tn-hist-hakone', '320 262', '1670ねん、あしのこのみずをやまをくぐってしずおかがわのたんぼへひくはこねようすいができた。ながさ1280メートルをりょうがわからてでほった', `
    <clipPath id="tn-hist-hakone-c"><rect x="98" y="66" width="112" height="60" rx="12"/></clipPath>${bg(262, '#d3e8ee')}${cloud(44, 26, 0.8)}${cloud(286, 34, 0.7)}
    ${mt('M44 156Q66 110 88 74Q112 16 152 14Q196 18 222 82Q240 130 262 176V222H30Z', '#7dac73')}${mt('M58 156Q82 104 100 72Q120 28 152 26Q188 30 210 84Q230 134 250 180V222H40Z', '#b99a76')}${rock([[84, 128, 6], [218, 132, 6], [150, 42, 6]], '#93754f')}
    ${mt('M0 222V140H58L76 176V222Z', '#5b9bc4')}${box(0, 140, 60, 8, '#8bbad6')}<path d="M8 160H30M20 176H46" stroke="#cfe5f0" stroke-width="2.500" stroke-linecap="round"/>${mt('M0 196Q30 190 60 172L70 222H0Z', '#8a7350')}
    ${mt('M52 146L254 168V188L56 166Z', HOLE)}${mt('M50 157L254 178V188L56 167Z', '#5b9bc4')}${mt('M56 167L254 188V222H40Z', '#a88863')}
    ${mt('M250 178Q262 180 266 198V222H250Z', '#8bbad6')}${mt('M262 198H320V222H262Z', '#a9cf95')}${mt('M262 198H290V208H262ZM294 198H320V208H294ZM262 212H290V222H262ZM294 212H320V222H294Z', '#6fa5c8')}<path d="${[266, 273, 280, 287, 298, 305, 312].map(x => `M${x} 206v-9M${x} 220v-9`).join('')}" stroke="#5f9f5f" stroke-width="3" stroke-linecap="round"/>
    ${going(84, 165, 126, 169.500, '#fffdf8', 4)}${going(190, 176, 234, 181, '#fffdf8', 4)}
    <rect x="95" y="63" width="118" height="66" rx="14" fill="${WHITE}"/><g clip-path="url(#tn-hist-hakone-c)">${box(98, 66, 112, 60, HOLE)}${mt('M146 60H162L166 82L158 100L164 130H146L150 104L144 86Z', '#b99a76')}${box(98, 120, 112, 8, '#8a7350')}${chis(122, 123, 0.98, 1, { top: '#4f7fa8', sash: '#e6d9bd' })}${chis(186, 123, 0.98, -1, { top: '#b0713c', sash: '#36424a' })}</g>
    ${tg(36, 116, 'あしのこ', 26, 144, 13)}${tg(288, 158, 'たんぼ', 298, 204, 13)}${tg(153, 141, 'りょうがわから てで', null, null, 12)}${tg(160, 205, '1280メートル', 160, 184, 13)}
    ${band(262, 222, 'みずを たんぼへ（1670ねん）', NAVY, 17)}`);

  // ---------- あおの どうもん ----------
  {
    const coin = (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="#a88434"/><circle cx="${x - 0.6}" cy="${n1(y - 0.8)}" r="5.200" fill="#d9b04a"/><path d="M${n1(x - 2.2)} ${y - 3}h3.600v3.600h-3.600z" fill="#6b4a33"/>`;
    const ox = (x, y, s) => at(x, y, 0, s, `<path d="M-22 -14V0H-16V-14ZM10 -14V0H16V-14Z" fill="#4a3a30"/><path d="M-28 -30Q-28 -36 -20 -36H14Q24 -36 24 -26Q24 -12 12 -11H-18Q-28 -12 -28 -30Z" fill="#6b5445"/><path d="M-16 -13V0H-10V-13ZM16 -13V0H22V-13Z" fill="#5a463a"/><path d="M-28 -30Q-33 -24 -31 -14" stroke="#5a463a" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M16 -36Q24 -44 34 -40Q42 -34 42 -28Q40 -23 34 -24L22 -22Z" fill="#7a6151"/><path d="M37 -33Q44 -32 43 -27Q40 -23 36 -25Z" fill="#c9a995"/><path d="M26 -41Q24 -50 31 -51" stroke="#e6dcc4" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M22 -40L14 -42L18 -36Z" fill="#5a463a"/><circle cx="32" cy="-34" r="1.300" fill="${INK}"/><path d="M-14 -37H8V-30H-14Z" fill="#c9634e"/><path d="M-12 -48H6V-37H-12Z" fill="#d9bd82"/><path d="M-12 -43H6M-3 -48V-37" stroke="#a5834f" stroke-width="1.500"/>`);
    add('tn-hist-aonodomon', '320 250', 'あおのどうもんは、そうのぜんかいがのみとつちでほったとつたえられる。ひとは4もん、うしやうまは8もんのつうこうりょうをとった', `
    ${bg(250, '#cfe5ea')}${mt('M0 30Q40 4 90 8T158 0V206H0Z', '#a7aaa0')}${mt('M0 30Q40 4 90 8L70 44L24 60L0 56ZM158 0L128 10L112 40L158 60Z', '#bfc1b6')}${mt('M30 12Q36 2 48 6T70 8L66 16Z', '#7dac73')}
    ${mt('M0 182V92Q40 74 86 82L112 88L122 116L112 142L124 182Z', HOLE)}${mt('M0 182V104Q40 88 82 95L104 99L112 118L103 144L113 182Z', '#63543f')}${box(0, 180, 160, 26, '#8d8f85')}${rock([[96, 180, 7], [106, 184, 5], [116, 181, 6]], '#c4c5ba', 1)}
    ${chis(66, 183, 1.55, 1, { hair: BALD, top: '#8a7a69', sash: '#d99a4e', hem: 13 })}
    <g transform="translate(160 0)">${box(0, 0, 160, 206, '#d3e8ee')}${mt('M0 0H26Q36 40 30 80T36 206H0Z', '#a7aaa0')}${mt('M0 60Q60 50 160 70V206H0Z', '#b5d2c4')}${mt('M0 0H26Q36 40 30 80T36 112H0Z', '#a7aaa0')}${box(0, 96, 160, 12, '#cdb88c')}${box(0, 108, 160, 98, '#c9d3b4')}${box(0, 192, 160, 14, '#cdb88c')}
    ${side(34, 101, 1.15, 1, { hem: 14, top: '#4f7fa8', sash: '#e6d9bd', hair: HK, bottom: LEG, legN: [[1, 0], [4, 9], [5, 17]], legF: [[-1, 0], [-3, 9], [-6, 16]] })}${[84, 100, 116, 132].map(x => coin(x, 80)).join('')}${B(107, 59, 'ひと 4もん', INK, 14)}
    ${ox(41, 198, 1.15)}${[...Array(8)].map((_, i) => coin(107 + (i % 4) * 13, 164 + (i > 3 ? 14 : 0))).join('')}${B(92, 131, 'うし・うま 8もん', INK, 14)}</g>
    ${box(158.5, 0, 3, 206, WHITE)}${tg(76, 60, 'のみと つちで', null, null, 13)}
    ${box(0, 204, 160, 46, BROWN)}${box(160, 204, 160, 46, NAVY)}${T(80, 223, 'そうの ぜんかいが', 13, WHITE, 'middle', 700)}${T(80, 241, 'ほったと つたわる', 13, WHITE, 'middle', 700)}${B(240, 232, 'つうこうりょう', WHITE, 15.5)}`);
  }

  // ---------- いしやがわ ----------
  add('tn-hist-ishiyagawa', '320 252', '1874ねん、いしやがわのしたににっぽんでさいしょのてつどうトンネルができた。かわぞこがまわりよりたかいてんじょうがわだった', `
    ${bg(252, '#d3e8ee')}${cloud(40, 28, 0.8)}${cloud(280, 32, 0.9)}${mt('M0 120Q50 78 100 92T210 76T320 104V170H0Z', '#b5d2c4')}
    ${mt('M34 166L96 66H224L286 166Z', '#7dac73')}${mt('M46 166L102 74H218L274 166Z', '#b99a76')}${mt('M112 66H208L192 92Q160 98 128 92Z', '#d9c9a0')}${mt('M116 71H204L189 88Q160 93 131 88Z', '#5b9bc4')}${mt('M116 71H204L201 76H119Z', '#8bbad6')}<path d="M138 82H156M168 80H184" stroke="#cfe5f0" stroke-width="2.500" stroke-linecap="round"/>
    ${tree(84, 86, 0.6)}${tree(236, 86, 0.6)}
    ${box(62, 112, 196, 56, '#c9634e')}${brick(62, 112, 196, 9, '#e6b7a4', 9)}${box(62, 121, 196, 47, HOLE)}${box(56, 108, 8, 60, '#ddd6c4')}${box(256, 108, 8, 60, '#ddd6c4')}
    ${box(0, 166, 320, 40, '#a88863')}${box(0, 164, 320, 7, '#c2b08a')}${box(0, 163, 320, 3, '#5d6a72')}${loco(100, 164, 1.6)}<g opacity=".8">${cloud(98, 128, 0.42, '#d9dcd8')}</g>
    ${mt('M0 163V140L10 130L20 140V163Z', '#c9a06a')}${mt('M-4 141L10 126L25 141Z', '#6b5a43')}${mt('M292 163V140L304 130L318 140V163Z', '#d9c4a2')}${mt('M287 141L304 126L322 141Z', '#5d6a72')}
    ${brk('M276 72V163M271 72H281M271 163H281', '#b5452f', 2.500)}<path d="M208 72H272" stroke="#b5452f" stroke-width="1.500" stroke-dasharray="4 4"/>
    ${tg(160, 42, 'いしやがわ', 160, 80, 13.5)}${tg(256, 56, 'まわりより たかい', null, null, 11.6)}
    ${B(160, 191, 'かわの したを くぐる', WHITE, 15)}${band(252, 206, '', NAVY)}${B(160, 225, 'にっぽんで さいしょの てつどうトンネル', WHITE, 13.5)}${B(160, 244, '1874ねん', GOLD, 14)}`);

  // ---------- おうさかやま ----------
  {
    const PK = '<path d="M-6 -21.500L-10 -14M6 -21.500L12 -17" stroke="#36506b" stroke-width="3.600" stroke-linecap="round"/>';
    const miner = (x, c) => old(x, 206, 1.75, { robe: -9, top: c, sash: '#e6d9bd', hair: HK, bottom: '#4a5a70', arm: PK.replace('#36506b', c) + '<circle cx="-10.500" cy="-13" r="1.900" fill="#f3cfae"/>' }) + at(x, 206, 0, 1.75, '<path d="M-8.500 -35.500Q0 -39.500 8.500 -35.500V-33Q0 -36.500 -8.500 -33Z" fill="#fbf6ea"/>') + pick(x + 23, 176, 1.75, 4) + `<circle cx="${x + 23}" cy="176" r="3.600" fill="#f3cfae"/>`;
    add('tn-hist-osakayama', '320 252', '1880ねん、にっぽんじんのぎじゅつしゃだけでつくったおうさかやまトンネルができた。いくのぎんざんのこうふをよんだ', `
    ${bg(252, '#d3e8ee')}${cloud(34, 26, 0.7)}${mt('M0 120Q40 60 100 40Q160 10 230 34Q290 60 320 96V210H0Z', '#7dac73')}${mt('M230 34Q290 60 320 96V210H270Q290 110 230 34Z', '#669660')}${tree(30, 116, 0.9)}${tree(290, 98, 0.9)}${tree(60, 84, 0.7)}
    ${mt('M58 204V66H262V204Z', '#c9b99a')}${mt('M50 56H270V68H50Z', '#ddd0b4')}${mt('M50 66H270V69H50Z', '#a8987a')}${brick(58, 70, 204, 130, '#b3a283', 14)}${mt(hs(160, 206, 82, 52), '#a84c39')}${mt(hs(160, 206, 73, 52), '#c9634e')}<path d="${[-75, -60, -45, -30, -15, 0, 15, 30, 45, 60, 75].map(t => { const r = t * Math.PI / 180; return `M${n1(160 + 64 * Math.sin(r))} ${n1(154 - 64 * Math.cos(r))}L${n1(160 + 82 * Math.sin(r))} ${n1(154 - 82 * Math.cos(r))}`; }).join('')}" stroke="#e6b7a4" stroke-width="1.500"/>${deep(160, 206, 64, 52)}
    ${box(0, 202, 320, 10, '#b9a27c')}${shadow(160, 206, 74, 4)}
    ${miner(108, '#4f7fa8')}${miner(206, '#8a6b48')}
    ${old(157, 208, 1.75, { robe: null, top: '#e6d9bd', coat: '#4a5560', hair: HK, bottom: '#6b7276', arm: '<path d="M-6 -21.500L-9 -15M6 -21.500L9 -15" stroke="#4a5560" stroke-width="3.600" stroke-linecap="round"/>' })}${at(157, 208, 0, 1.75, '<path d="M-8 -36Q-8 -45 0 -45T8 -36Z" fill="#4a4038"/><path d="M-11.500 -37H11.500V-34.500H-11.500Z" fill="#36302b"/>')}${mt('M136 174H178V192H136Z', '#fbf6ea')}<path d="M144 188V184A7 7 0 0 1 158 184V188M163 180H173M163 185H173" stroke="#4f7fa8" stroke-width="2" fill="none"/><circle cx="137" cy="183" r="3.300" fill="#f3cfae"/><circle cx="178" cy="183" r="3.300" fill="#f3cfae"/>
    ${tg(238, 28, 'いくの ぎんざんの こうふ', 220, 172, 11.6)}${tg(160, 108, 'ぎじゅつしゃ', 157, 135, 12)}
    ${band(252, 210, 'にっぽんじん だけで（1880ねん）', NAVY, 16)}`);
  }

  // ---------- くりこやま ----------
  add('tn-hist-kuriko', '320 266', '1881ねん、くりこやまずいどうができた。ふくしまがわはのみとかやく、やまがたがわはアメリカのせんこうきでほった', `
    ${bg(266, '#cfe5ea')}${cloud(40, 26, 0.7)}${cloud(286, 30, 0.7)}${mt('M0 92Q60 70 100 36Q130 6 160 8Q196 10 224 40Q262 74 320 92V200H0Z', '#7dac73')}${mt('M0 106Q66 82 106 46Q134 18 160 20Q192 22 218 50Q258 86 320 106V200H0Z', '#b99a76')}${mt('M100 66Q160 40 226 72L250 92Q160 66 74 88Z', '#c7ab88')}${rock([[160, 52, 7], [120, 86, 7], [204, 88, 7], [160, 110, 8], [158, 150, 8]], '#93754f')}
    ${mt('M0 116H118L130 132L122 148L134 178H0Z', HOLE)}${mt('M0 124H112L121 134L114 149L124 178H0Z', '#63543f')}${mt('M320 116H202L190 132L198 148L186 178H320Z', HOLE)}${mt('M320 124H208L199 134L206 149L196 178H320Z', '#63543f')}${box(0, 176, 320, 28, '#8a7350')}
    ${chis(84, 179, 1.1, 1, { top: '#4f7fa8', sash: '#e6d9bd' })}${mt('M22 179V156H48V179Z', '#a5713f')}${mt('M22 156H48V160H22ZM22 172H48V175H22Z', '#6b4a33')}<circle cx="35" cy="166" r="5" fill="#d0533f"/>${rock([[118, 178, 6], [108, 179, 5]], '#c7a877', 1)}
    ${box(222, 142, 46, 18, '#6f7f88')}${box(222, 142, 46, 6, '#a9b7bd')}<path d="M222 151H200" stroke="#dfe3e2" stroke-width="5"/><path d="M234 160L226 178M256 160L264 178" stroke="#46525a" stroke-width="5" stroke-linecap="round"/><path d="M268 152Q290 150 296 166T320 172" stroke="#2f373c" stroke-width="4" fill="none"/><path d="M204 141L198 134M206 160L199 165" stroke="${GOLD}" stroke-width="2.500" stroke-linecap="round"/>
    ${side(284, 179, 1.12, -1, { top: '#5f9f7f', bottom: '#5a5f70', hair: HK, armN: [[0, -13], [6, -11], [11, -11]] })}
    ${tg(80, 101, 'ふくしま：のみと かやく', 103, 148, 11.6)}${tg(256, 101, 'やまがた：きかい', 246, 146, 11.6)}
    ${box(0, 196, 320, 70, BROWN)}${box(22, 210, 28, 12, '#a9b7bd')}${box(22, 215, 28, 7, '#6f7f88')}<path d="M22 216H8" stroke="#dfe3e2" stroke-width="4"/>${B(64, 222, '＝', WHITE, 16)}
    ${[...Array(20)].map((_, i) => { const x = 86 + i * 11.6; return `<path d="M${n1(x - 4)} 228V216Q${n1(x)} 210 ${n1(x + 4)} 216V228Z" fill="${i % 2 ? '#7f9db6' : '#d99a4e'}"/><circle cx="${n1(x)}" cy="209" r="4.300" fill="#f3cfae"/><path d="M${n1(x - 4.4)} 209A4.400 4.400 0 0 1 ${n1(x + 4.4)} 209Z" fill="${HK}"/>`; }).join('')}
    ${B(160, 252, 'きかいは こうふ 20にん ぶん（1881ねん）', WHITE, 13.5)}`);

  // ---------- ナトムと せいかん ----------
  add('tn-hist-seikan', '320 268', '1977ねん、じょうえつしんかんせんのなかやまトンネルでナトムをほんかくてきにつかいはじめた。1988ねん、うみのしたをとおるながさ53.85キロのせいかんトンネルがかいぎょうした', `
    <clipPath id="tn-hist-seikan-a"><rect width="320" height="106"/></clipPath>${bg(268, '#a88863')}<g clip-path="url(#tn-hist-seikan-a)">${mt('M0 20Q90 6 170 18T320 10V50Q200 60 120 44T0 54Z', '#b99a76')}${rock([[24, 80, 7], [16, 30, 6]], '#7d6040', 0.7)}
    <path d="${[-78, -52, -26, 0, 26, 52, 78].map(t => { const r = t * Math.PI / 180; return `M${n1(84 + 42 * Math.sin(r))} ${n1(68 - 42 * Math.cos(r))}L${n1(84 + 62 * Math.sin(r))} ${n1(68 - 62 * Math.cos(r))}`; }).join('')}" stroke="#4f6f86" stroke-width="4" stroke-linecap="round"/>${mt(hs(84, 108, 46, 40), '#dfe3e2')}${deep(84, 108, 40, 40)}
    <path d="M66 106V74Q70 58 84 58T102 74V106Z" fill="#fbf6ea"/><path d="M71 76Q74 66 84 66T97 76L95 82H73Z" fill="#36424a"/><path d="M66 92H102V97H66Z" fill="#5f9f7f"/><circle cx="72" cy="88" r="2.500" fill="${GOLD}"/><circle cx="96" cy="88" r="2.500" fill="${GOLD}"/></g>
    ${box(146, 0, 174, 104, BROWN)}${B(232, 32, '1977ねん', GOLD, 17)}${B(232, 56, 'なかやま トンネル', WHITE, 15)}${B(232, 79, 'にっぽんで ナトム', WHITE, 13.5)}
    ${box(0, 104, 320, 3, WHITE)}${box(0, 107, 320, 120, '#cfe5ea')}${cloud(160, 122, 0.6)}${mt('M0 150Q24 122 58 128Q84 140 100 164V176H0Z', '#7dac73')}${mt('M320 150Q296 118 262 128Q236 140 220 164V176H320Z', '#7dac73')}${tree(26, 136, 0.6)}${tree(292, 134, 0.6)}
    ${mt('M0 158H320V228H0Z', '#a88863')}${mt('M92 156H228Q212 192 160 194T92 156Z', '#5b9bc4')}${mt('M92 156H228L225 163H95Z', '#8bbad6')}${mt('M140 156L136 149H176L172 156Z', '#c9634e')}${box(146, 142, 18, 7, WHITE)}<path d="M112 172H134M180 172H204M146 183H170" stroke="#cfe5f0" stroke-width="2.500" stroke-linecap="round"/>
    <path d="M22 160Q80 210 160 210T298 160" stroke="#dfe3e2" stroke-width="15" fill="none"/><path d="M22 160Q80 210 160 210T298 160" stroke="#3b454b" stroke-width="10" fill="none"/><path d="M110 204Q134 210 160 210T206 205" stroke="${WHITE}" stroke-width="6" fill="none"/><path d="M114 204Q136 209 160 209T202 204" stroke="#4f7fa8" stroke-width="2.500" stroke-dasharray="5 3" fill="none"/>
    ${tg(40, 211, 'ほんしゅう', null, null, 11.6)}${tg(273, 212, 'ほっかいどう', null, null, 11.6)}
    ${band(268, 224, '', NAVY)}${B(160, 242, 'せいかん トンネル（1988ねん）', GOLD, 14.5)}${B(160, 261, 'うみの した 53.85キロ', WHITE, 14.5)}`);

  // ---------- ねんぴょう ----------
  {
    const W = 84, R = [
      ['まえ530ねん', 'エウパリノスの トンネル', '#d9c08e', mt('M0 62V40Q20 8 42 8T84 40V62Z', '#a88863') + box(0, 40, 34, 14, HOLE) + box(50, 40, 34, 14, HOLE) + going(4, 47, 30, 47, '#f2c230', 4) + going(80, 47, 54, 47, '#f2c230', 4)],
      ['1670ねん', 'はこねようすい', '#cfe5ea', mt('M14 48Q30 4 44 4T74 48Z', '#7dac73') + mt('M0 24H24V48H0Z', '#5b9bc4') + '<path d="M16 28L66 36V42H84" stroke="#5b9bc4" stroke-width="7" fill="none"/>' + '<path d="M66 47v-6M72 47v-6M78 47v-6" stroke="#5f9f5f" stroke-width="3"/>'],
      ['1818ねん', 'ブルネルの シールド', '#a88863', box(20, 4, 44, 44, '#5d6a72') + '<path d="M23 11H61M23 25.500H61M23 40H61" stroke="#d9bd8a" stroke-width="11" stroke-dasharray="11 2.500"/>'],
      ['1843ねん', 'テムズトンネル かいつう', '#a88863', box(0, 0, 84, 16, '#6fa5c8') + mt('M34 4H56L52 11H38Z', '#8a5f3a') + mt(hs(26, 46, 13, 9), '#c9634e') + mt(hs(26, 46, 9.500, 9), HOLE) + mt(hs(58, 46, 13, 9), '#c9634e') + mt(hs(58, 46, 9.500, 9), HOLE)],
      ['1867ねん', 'ダイナマイト', '#e6c3a8', '<path d="M28 14V44M42 14V44M56 14V44" stroke="#d0533f" stroke-width="12"/><path d="M24 14V44M38 14V44M52 14V44" stroke="#ea8a76" stroke-width="3"/><path d="M20 26H64V32H20Z" fill="#c7a877"/><path d="M42 14Q42 4 54 6" stroke="#4a4038" stroke-width="2.500" fill="none"/>'],
      ['1874ねん', 'にっぽん さいしょの てつどうトンネル', '#cfe5ea', mt('M4 48L24 10H60L80 48Z', '#7dac73') + mt('M30 10H54L49 17H35Z', '#5b9bc4') + box(16, 24, 52, 24, HOLE) + loco(48, 48, 0.62)],
      ['1880ねん', 'おうさかやま（にっぽんじん だけ）', '#b5d2c4', box(14, 6, 56, 42, '#c9b99a') + mt(hs(42, 48, 21, 15), '#c9634e') + mt(hs(42, 48, 17, 15), HOLE) + [32, 42, 52].map((x, i) => old(x, 48, 0.5, { top: ['#5f97c4', '#8a6b48', '#5f97c4'][i], hair: HK, robe: null, arm: ' ' })).join('')],
      ['1962ねん', 'ナトム', '#b99a76', mt(hs(42, 48, 20, 8), '#dfe3e2') + mt(hs(42, 48, 16, 8), '#4a555b') + `<path d="${[-80, -48, -16, 16, 48, 80].map(t => { const r = t * Math.PI / 180; return `M${n1(42 + 19 * Math.sin(r))} ${n1(40 - 19 * Math.cos(r))}L${n1(42 + 32 * Math.sin(r))} ${n1(40 - 32 * Math.cos(r))}`; }).join('')}" stroke="#4f6f86" stroke-width="3" stroke-linecap="round"/>`],
      ['1977ねん', 'にっぽんで ナトム', '#c2a57c', mt(hs(42, 48, 24, 18), '#dfe3e2') + mt(hs(42, 48, 20, 18), '#4a555b') + '<path d="M30 48V28Q33 18 42 18T54 28V48Z" fill="#fbf6ea"/><path d="M34 29Q36 23 42 23T50 29L49 33H35Z" fill="#36424a"/><path d="M30 39H54V42H30Z" fill="#5f9f7f"/>'],
      ['1988ねん', 'せいかん トンネル', '#cfe5ea', mt('M0 20Q12 6 26 20V48H0ZM84 20Q72 6 58 20V48H84Z', '#7dac73') + box(16, 18, 52, 14, '#5b9bc4') + mt('M0 24H16Q42 40 68 24H84V48H0Z', '#a88863') + '<path d="M6 24Q42 56 78 24" stroke="#3b454b" stroke-width="7" fill="none"/><path d="M30 38Q42 41 54 38" stroke="#fffdf8" stroke-width="3" fill="none"/>'],
    ];
    let y = 0;
    const body = R.map(([yr, t, c, g], i) => { const h = i ? 48 : 62, o = `<g transform="translate(0 ${y})">${box(0, 0, 320, h, i % 2 ? '#44606f' : NAVY)}<g clip-path="url(#tn-hist-timeline-a)">${box(0, 0, W, h, c)}${g}</g>${T(108, 20, yr, 16, GOLD, 'start', 700)}${T(108, 39, t, t.length > 17 ? 11.6 : t.length > 15 ? 12 : 13, WHITE, 'start')}${i ? '' : T(108, 55, 'りょうがわから ほって であう', 12, WHITE, 'start')}</g>`; y += h; return o; }).join('');
    add('tn-hist-timeline', `320 ${y}`, 'トンネルのねんぴょう。まえ530ねんエウパリノス、1818ねんシールド、1867ねんダイナマイト、1880ねんおうさかやま、1962ねんナトム、1988ねんせいかんトンネル', `<clipPath id="tn-hist-timeline-a"><path d="M0 0H${W}V62H0Z"/></clipPath>${body}<path d="M94 0V${y}" stroke="#d9c08e" stroke-width="3"/>${R.map((_, i) => `<circle cx="94" cy="${i ? 38 + i * 48 : 31}" r="6" fill="#f2cf6b" stroke="${WHITE}" stroke-width="2"/>`).join('')}`);
  }

  // ---------- しょうせつ ----------
  {
    const face = (x, y, s, o) => { const i = `tn-hist-novel-${y}`; return `<clipPath id="${i}"><circle cx="${x}" cy="${y}" r="19"/></clipPath><circle cx="${x}" cy="${y}" r="19" fill="#c8d8d6"/><g clip-path="url(#${i})">${old(x, y + 34 * s, s, o)}</g>`; };
    add('tn-hist-novel', '320 250', 'しょうせつ「おんしゅうのかなたに」では、いちくろうがしゅっけしてりょうかいとなり、21ねんかけてあなをほる。かたきうちにきたさねのすけといっしょにほりぬく', `
    <clipPath id="tn-hist-novel-c"><rect x="126" y="20" width="176" height="164" rx="3"/></clipPath>${bg(250, '#a5713f')}<path d="M0 40H320M0 96H320M0 152H320" stroke="#95632f" stroke-width="2"/>${shadow(160, 204, 156, 8, 0.25)}
    ${mt('M10 12H310V202H10Z', '#7a3f33')}${mt('M16 8H114V194H16Z', '#f3e8cd')}${mt('M114 8H308V194H114Z', '#f7efda')}${mt('M106 8H122V194H106Z', '#d9c9a4')}${box(113.5, 8, 1.500, 186, '#a8946c')}
    ${B(61, 28, 'しょうせつ', INK, 14)}${T(61, 45, '1919ねん', 12.5)}
    ${face(61, 72, 1.15, { top: '#5f7f9c', hair: HK, hat: 'bun', robe: -4 })}${B(61, 107, 'いちくろう', INK, 12.5)}${arrow(61, 126, 180, 9, RED, 7)}${face(61, 149, 1.15, { top: '#8a7a69', hair: BALD, robe: -4 })}${B(61, 184, 'りょうかい', INK, 12.5)}
    <g clip-path="url(#tn-hist-novel-c)">${box(126, 20, 176, 164, HOLE)}${mt('M126 20H302V50Q250 36 206 48T126 44Z', '#3b3129')}${mt('M126 164H302V184H126Z', '#63543f')}
    ${mt('M200 34L226 28L240 52L234 84L238 112L224 130L204 128L192 104L198 78L188 56Z', '#27354a')}${mt('M192 56L200 34L226 28L240 52L234 84L238 112L224 130L204 128L192 104L198 78Z', '#3c5272')}<circle cx="214" cy="60" r="12" fill="#f2dc8c"/>${mt('M204 128L224 130L262 184H150Z', '#f2dc8c').replace('/>', ' opacity=".22"/>')}
    ${chis(160, 174, 1.3, 1, { hair: BALD, top: '#8a7a69', sash: '#d99a4e', hem: 13 })}${chis(268, 174, 1.3, -1, { top: '#4f7fa8', sash: '#e6d9bd', hem: 13 })}${rock([[204, 176, 8], [220, 178, 6], [232, 175, 5]], '#93754f', 1)}</g>
    ${tg(164, 34, 'りょうかい', 159, 108, 12)}${tg(262, 34, 'さねのすけ', 268, 108, 12)}
    ${band(250, 208, 'いっしょに 21ねんで ほりぬく', NAVY, 16)}`);
  }

  // ---------- なまえくらべ ----------
  add('tn-hist-names', '320 242', 'ほんもののそうのなまえはぜんかい。じしょによると、ぜんかいのぞくみょうはしょうせつとおなじいちくろうで、1674ねんうまれ', `
    ${bg(242, '#b98753')}<path d="M0 60H320M0 120H320M0 180H320" stroke="#a87745" stroke-width="2"/>${shadow(80, 224, 72, 6, 0.22)}${shadow(240, 224, 72, 6, 0.22)}
    ${mt('M8 12H150V224H8Z', '#4f6f8c')}${mt('M14 8H146V218H14Z', '#f7efda')}${mt('M14 8H22V218H14Z', '#dccba6')}${mt('M170 12H312V224H170Z', '#8a3f33')}${mt('M174 8H306V218H174Z', '#f3e8cd')}${mt('M174 8H182V218H174Z', '#d3c096')}
    ${box(28, 16, 112, 24, '#4f6f8c')}${B(84, 33, 'しょうせつ', WHITE, 14.5)}${box(188, 16, 112, 24, '#8a3f33')}${B(244, 33, 'しじつ（じしょ）', WHITE, 13)}
    ${monk(84, 120, 1.7)}${at(244, 120, 0, 1.7, '<path d="M-14 0V-34Q-14 -46 0 -46T14 -34V0Z" fill="#b7bdb8"/><path d="M4 -45Q14 -43 14 -34V0H9V-34Q9 -42 4 -45Z" fill="#98a09a"/><path d="M-17 0H17V-5H-17Z" fill="#8a938d"/>')}${monk(244, 112, 1.3, { top: '#a8aea8', hair: '#c9cec8', skin: '#d3d8d2', bottom: '#98a09a', sash: '#8a938d' })}
    ${B(84, 146, 'いちくろう', INK, 16)}${B(244, 146, 'いちくろう', INK, 16)}${B(84, 182, 'りょうかい', '#2f5f92', 16)}${B(244, 182, 'ぜんかい', '#a03a28', 16)}${T(244, 206, '1674ねん うまれ', 13)}
    <circle cx="160" cy="140" r="14" fill="#5f9f7f"/><path d="M153 137H167M153 143.500H167" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/><circle cx="160" cy="176" r="14" fill="${RED}"/><path d="M153 173H167M153 179.500H167M165 168L155 185" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`);

  // ---------- としくらべ ----------
  {
    // 1ねん＝4.9
    const X = y => n1(26 + (y - 1720) * 4.9);
    add('tn-hist-years', '320 240', 'しょうせつは1774ねんにはじまる。しじつのどうもんは1750ねんか1763ねんにほりおわっていて、しょうせつのはじまりよりまえ', `
    ${bg(240, '#d3e8ee')}${cloud(284, 28, 0.8)}${mt('M0 146V92Q40 60 84 58T170 44Q220 40 256 66L262 146Z', '#a7aaa0')}${mt('M170 44Q220 40 256 66L262 146H236Q236 84 170 44Z', '#8d9188')}${mt('M50 62Q84 58 120 54T170 44Q210 40 236 52Q180 50 130 62T50 62Z', '#7dac73')}
    ${mt(hs(n1((X(1750) + X(1763)) / 2), 146, 32, 26), '#c4c5ba')}${mt(hs(n1((X(1750) + X(1763)) / 2), 146, 26, 26), HOLE)}${mt(hs(n1((X(1750) + X(1763)) / 2), 146, 14, 16), '#cfe5ea')}
    ${chis(112, 145, 1, 1, { hair: BALD, top: '#8a7a69', sash: '#d99a4e', hem: 13 })}${rock([[142, 144, 6], [150, 145, 4]], '#c4c5ba', 1)}
    ${box(0, 144, 320, 56, '#cdb88c')}<path d="M10 164H310" stroke="${BROWN}" stroke-width="4" stroke-linecap="round"/><path d="${[1720, 1750, 1763, 1774].map(y => `M${X(y)} 157V171`).join('')}" stroke="${BROWN}" stroke-width="3"/><rect x="${X(1750)}" y="156" width="${n1(X(1763) - X(1750))}" height="10" rx="3" fill="#4f8f6f"/><circle cx="${X(1774)}" cy="163" r="7" fill="#d0533f"/>
    ${[1720, 1750, 1763, 1774].map(y => B(X(y), 188, y, INK, 14)).join('')}
    ${at(X(1774), 142, 0, 1, mt('M-23 0V-36H23V0Z', '#a84c39') + mt('M-20 -3V-39Q-8 -43 0 -38Q8 -43 20 -39V-3Q8 -7 0 -2Q-8 -7 -20 -3Z', '#f7efda') + '<path d="M0 -38V-2M-15 -30h10M-15 -23h10M-15 -16h10M5 -30h10M5 -23h10M5 -16h10" stroke="#b9a983" stroke-width="1.600"/>')}
    ${tg(80, 26, 'しじつ：ほりおわる', 188, 92, 12.5)}${tg(248, 66, 'しょうせつの はじまり', 286, 108, 11.6)}
    ${band(240, 200, 'しょうせつの ほうが あと！', NAVY, 17)}`);
  }

  // ---------- しじつと つくりばなし ----------
  {
    const w = { hem: 14, bottom: LEG, hair: HK, legN: [[1, 0], [4, 9], [5, 17]], legF: [[-1, 0], [-3, 9], [-6, 16]] };
    add('tn-hist-fact-fiction', '320 262', 'しじつは、つうこうにんのなんぎをすくうためにほったこと、つうこうりょうをとったこと。しゅくんごろしやかたきうちは、じしょのしじつにはでてこない', `
    ${bg(262, '#cfe5ea')}${box(0, 0, 160, 140, '#cfe5ea')}${mt('M0 24Q50 6 100 18T160 14V140H0Z', '#a7aaa0')}${mt('M0 24Q50 6 100 18L84 40L30 50L0 44Z', '#bfc1b6')}${mt('M14 130V84Q16 54 60 52H160V130Z', HOLE)}${mt('M26 130V88Q28 66 66 64H160V130Z', '#63543f')}${box(0, 126, 160, 16, '#cdb88c')}
    ${side(56, 130, 1.1, 1, { ...w, top: '#4f7fa8', sash: '#e6d9bd' })}${side(108, 130, 1.1, 1, { ...w, top: '#a8607a', sash: '#f2cf6b', long: true, happy: true })}<circle cx="140" cy="86" r="8" fill="#a88434"/><circle cx="139" cy="85" r="7" fill="#d9b04a"/><path d="M136.500 82.500h5v5h-5z" fill="${BROWN}"/>
    ${box(160, 0, 160, 142, '#b98753')}${mt('M168 20H312V134H168Z', '#4f6f8c')}${mt('M172 16Q206 6 240 18Q274 6 308 16V126Q274 116 240 128Q206 116 172 126Z', '#f7efda')}${mt('M236 17L240 18L244 17V127L240 128L236 127Z', '#dccba6')}
    ${old(206, 116, 1.45, { robe: -3, top: '#5f6f86', sash: '#e6d9bd', hair: HK, hat: 'bun' })}<path d="M190 88L176 100" stroke="#4a4038" stroke-width="4" stroke-linecap="round"/>${old(274, 116, 1.45, { robe: -3, top: '#a5583f', sash: '#36424a', hair: HK, hat: 'bun' })}<path d="M290 88L304 100" stroke="#4a4038" stroke-width="4" stroke-linecap="round"/>
    ${box(0, 140, 160, 86, '#47805f')}${box(160, 140, 160, 86, '#a84c39')}<circle cx="24" cy="158" r="10" fill="${WHITE}"/><path d="M19 158L23 162L30 154" stroke="#47805f" stroke-width="3" fill="none" stroke-linecap="round"/>${T(40, 163.5, 'ほんとう', 15.5, GOLD, 'start', 700)}<circle cx="180" cy="158" r="10" fill="${WHITE}"/><path d="M176 154L184 162M184 154L176 162" stroke="#a84c39" stroke-width="3" stroke-linecap="round"/>${T(194, 162.500, 'じしょに でて こない', 12.3, GOLD, 'start', 700)}
    ${T(80, 185, 'とおる ひとの ために', 13, WHITE)}${T(80, 201, 'ほった', 13, WHITE)}${T(80, 219, 'つうこうりょうを とった', 12.4, WHITE)}${T(240, 190, 'しゅくんごろし', 14, WHITE)}${T(240, 212, 'かたきうち', 14, WHITE)}
    ${box(159, 0, 2, 226, WHITE)}${band(262, 226, 'しじつを もとに した つくりばなし', NAVY, 15.5)}`);
  }

  // ---------- ふるい いりぐち ----------
  {
    const vou = (c, d) => `<path d="${[-78, -60, -42, -24, 24, 42, 60, 78].map(t => { const r = t * Math.PI / 180; return `M${n1(80 + 40 * Math.sin(r))} ${n1(142 - 40 * Math.cos(r))}L${n1(80 + 52 * Math.sin(r))} ${n1(142 - 52 * Math.cos(r))}`; }).join('')}" stroke="${c}" stroke-width="1.600"/>${mt('M74 88H86L84 103H76Z', d)}`;
    add('tn-look-old-portal', '320 250', 'ふるいトンネルのいりぐちはいしやレンガで、うえにじをほったいた（へんがく）がついていることがある。コンクリートか、いしレンガかをみる', `
    ${bg(250, '#d3e8ee')}${mt('M0 70Q40 14 90 18T160 40V206H0Z', '#6f9f68')}${tree(16, 66, 0.7, '#4f8a6a')}${tree(146, 50, 0.7, '#4f8a6a')}
    ${mt('M18 190V58H142V190Z', '#b5735a')}${brick(18, 60, 124, 130, '#d9a08a', 9)}${mt('M10 46H150V60H10Z', '#ddd0b4')}${mt('M10 56H150V60H10Z', '#b3a283')}${mt('M18 60H30V190H18ZM130 60H142V190H130Z', '#c9b99a')}<path d="M18 82H30M18 104H30M18 126H30M18 148H30M18 170H30M130 82H142M130 104H142M130 126H142M130 148H142M130 170H142" stroke="#a8987a" stroke-width="2"/>
    ${mt(hs(80, 192, 52, 50), '#c9b99a')}${vou('#a8987a', '#ddd0b4')}${deep(80, 192, 40, 50)}${mt('M0 206V190H160V206Z', '#b9a88a')}${mt('M52 206L72 162H88L108 206Z', '#8d7f66')}<path d="M62 206L75 164M98 206L85 164" stroke="#6f7f88" stroke-width="3"/>
    ${mt('M42 62H118V86H42Z', '#8d7f66')}${mt('M45 64H115V84H45Z', '#d3c7aa')}${B(80, 79.500, 'ばんせい', '#4a4038', 14)}
    <g transform="translate(160 0)">${mt('M0 40Q50 14 100 22T160 66V206H0Z', '#8fbf8a')}${tree(14, 48, 0.7)}${tree(146, 60, 0.7)}${mt('M10 192L22 52H138L150 192Z', '#c3c9c8')}${mt('M22 52H138L139 60H21.500Z', '#e3e6e3')}${mt('M126 60H139L150 192H132Z', '#aab2b2')}<path d="M16 122H30M130 122H145" stroke="#aab2b2" stroke-width="2"/>${mt(hs(80, 192, 47, 46), '#e3e6e3')}${deep(80, 192, 42, 46)}${mt('M0 206V190H160V206Z', '#a9cf95')}${mt('M22 206L60 160H100L138 206Z', '#77828a')}<path d="M80 164V206" stroke="${WHITE}" stroke-width="3" stroke-dasharray="9 7"/>
    ${mt('M40 64H120V88H40Z', '#36506b')}${B(80, 81, 'トンネル', WHITE, 14)}</g>
    ${box(158.5, 0, 3, 206, WHITE)}${tg(80, 22, 'へんがく', 100, 66, 13)}
    ${box(0, 204, 160, 46, BROWN)}${box(160, 204, 160, 46, NAVY)}${B(80, 223, 'いし・レンガ', WHITE, 14.5)}${B(80, 242, 'ふるい？', GOLD, 14)}${B(240, 223, 'コンクリート', WHITE, 14.5)}${B(240, 242, 'あたらしい？', GOLD, 14)}`);
  }

  // ---------- まどから やまを みる ----------
  add('tn-look-mountain', '320 250', 'ながいトンネルにはいるとき、このトンネルがなかったらどこをとおっていたかな、とまどのそとのやまをみあげる', `
    <clipPath id="tn-look-mountain-a"><rect x="24" y="16" width="272" height="150" rx="14"/></clipPath>${bg(250, '#e6d9bd')}${box(0, 0, 320, 8, '#c9b48c')}<rect x="16" y="8" width="288" height="166" rx="20" fill="#a9b7bd"/><rect x="16" y="8" width="288" height="160" rx="20" fill="#c9d3d6"/>
    <g clip-path="url(#tn-look-mountain-a)">${box(24, 16, 272, 150, '#cfe8f1')}${cloud(58, 44, 0.7)}${cloud(262, 40, 0.7)}${mt('M24 130Q70 90 120 100T296 92V170H24Z', '#b5d2c4')}${mt('M30 170Q80 120 112 76Q134 34 160 32Q190 34 210 76Q242 126 292 170Z', '#7dac73')}${mt('M160 32Q190 34 210 76Q242 126 292 170H214Q210 90 160 32Z', '#669660')}
    ${tree(124, 104, 0.6)}${tree(196, 98, 0.6)}${tree(104, 140, 0.7)}${tree(232, 142, 0.7)}${mt(hs(160, 158, 27, 18), '#e3e6e3')}${deep(160, 158, 21, 18)}${box(24, 156, 272, 12, '#b9a88a')}<path d="M24 160H296" stroke="#6f7f88" stroke-width="3"/>
    <path d="M44 150Q88 110 116 66Q138 26 160 25Q184 26 206 66Q234 112 278 150" stroke="${WHITE}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/><path d="M44 150Q88 110 116 66Q138 26 160 25Q184 26 206 66Q234 112 278 150" stroke="#d0533f" stroke-width="4" stroke-dasharray="8 6" fill="none" stroke-linecap="round"/>
    <path d="M40 16L24 60V16ZM70 16L30 126L24 100L54 16Z" fill="${WHITE}" opacity=".3"/></g>
    ${box(0, 176, 320, 34, '#c9b48c')}${back(74, 218, 1.8, { top: '#e0b040', arm: [[-11, -26], [11, -26]] })}${back(250, 226, 2.1, { top: '#c9634e', arm: [[-10, -14], [12, -28]] })}
    ${mt('M0 210V192Q0 186 10 186H310Q320 186 320 192V210Z', '#4f8f7f')}${mt('M0 192Q0 186 10 186H310Q320 186 320 192V195H0Z', '#73ab9b')}
    ${band(250, 208, 'なかったら どこを とおった？', NAVY, 17)}`);

  // とりの あみ。ひだりが くち
  const net = (x, y, s) => { const H = [[0, 34], [34, 27], [68, 20], [102, 13], [132, 7]]; return at(x, y, 0, s, `<path d="M0 -34L132 -7L150 0L132 7L0 34Z" fill="${WHITE}" opacity=".45"/><path d="M0 -20L132 -4M0 -7L132 -1.500M0 7L132 1.500M0 20L132 4${[...Array(12)].map((_, i) => { const a = 11 + i * 11, h = 34 - a * 0.205; return `M${a} ${n1(-h)}Q${a + 6} 0 ${a} ${n1(h)}`; }).join('')}" stroke="#8a7350" stroke-width=".9" fill="none"/><path d="M0 -34L132 -7L150 0L132 7L0 34" stroke="#8a6b48" stroke-width="1.800" fill="none"/>${H.map(([a, h]) => `<ellipse cx="${a}" rx="${n1(h * 0.24)}" ry="${h}" fill="none" stroke="#a5713f" stroke-width="3"/>`).join('')}`); };
  const bird = (x, y, s, c = '#b5794a') => at(x, y, 0, s, `<path d="M-12 -4L-24 -9L-22 -2L-10 2Z" fill="#8a5a36"/><path d="M-14 -3Q-8 -12 4 -10Q8 -17 14 -14Q19 -11 17 -5Q12 6 0 6Q-10 5 -14 -3Z" fill="${c}"/><path d="M-8 -3Q0 -9 8 -3Q0 4 -8 -3Z" fill="#8a5a36"/><path d="M0 6Q12 5 16 -4Q8 1 -4 2Z" fill="#e6c9a0"/><path d="M17 -11L23 -9L17 -7Z" fill="#e0a53c"/><circle cx="13" cy="-10" r="1.400" fill="${INK}"/><path d="M-2 6V11M4 6V11" stroke="#c9843c" stroke-width="1.600"/>`);
  const barrel = (x, y, s) => at(x, y, 0, s, `<path d="M-26 -72H26Q38 -36 26 0H-26Q-38 -36 -26 -72Z" fill="#b0763f"/><path d="M10 -72H26Q38 -36 26 0H10Q20 -36 10 -72Z" fill="#8f5c2e"/><path d="M-26 -72H-12Q-22 -36 -12 0H-26Q-38 -36 -26 -72Z" fill="#c98f55"/><path d="M-4 -72Q-10 -36 -4 0M10 -72Q18 -36 10 0" stroke="#8a5a30" stroke-width="1.300" fill="none"/><path d="M-29 -62H29L31 -54H-31ZM-31 -18H31L29 -10H-29Z" fill="#6f7f88"/><ellipse cy="-72" rx="26" ry="6" fill="#d9a56a"/><ellipse cy="-72" rx="21" ry="4" fill="#a5713f"/>`);

  // ---------- とりの あみ ----------
  add('tn-w-net', '320 232', 'えいごのtunnelは、もとはとりをおびきよせてとる、じょうごのかたちのあみ。ふるいフランスごの「たる」に「ちいさな」をつけたことば', `
    ${bg(232, '#d3e8ee')}${cloud(60, 28, 0.8)}${cloud(196, 22, 0.6)}${mt('M0 96Q60 70 130 88T320 74V194H0Z', '#b5d2a8')}${tree(20, 100, 0.8)}${mt('M0 120Q120 104 320 116V194H0Z', '#a9cf95')}${mt('M0 168Q160 154 320 166V194H0Z', '#8fbf8a')}
    ${shadow(142, 164, 78, 5)}${net(72, 128, 1.03)}
    <path d="${[[12, 160], [28, 164], [46, 160], [60, 163], [82, 160]].map(p => `M${p.join(' ')}h.1`).join('')}" stroke="#e0b84a" stroke-width="4" stroke-linecap="round"/>${bird(26, 148, 1.05)}${bird(100, 144, 0.9, '#c08a58')}${going(40, 122, 62, 122, RED, 5)}
    ${shadow(276, 172, 38, 6)}${barrel(276, 170, 1)}
    ${tg(134, 68, 'じょうごの あみ', 124, 104, 13)}${tg(260, 68, 'たる（トンヌ）', 276, 98, 12.5)}
    ${band(232, 194, '「ちいさな たる」から', BROWN, 17)}`);

  // ---------- いみの うつりかわり ----------
  add('tn-w-meanings', '320 226', 'tunnelのいみは、15せいきにとりのあみ、1540ねんだいにくだ、1660ねんだいにちかのとおりみちになった', `
    ${bg(226, NAVY)}${box(0, 0, 106, 134, '#d3e8ee')}${mt('M0 76Q50 58 106 72V134H0Z', '#a9cf95')}${tree(70, 70, 0.7)}${mt('M0 112Q50 104 106 112V134H0Z', '#8fbf8a')}${net(14, 88, 0.5)}${bird(20, 118, 0.75)}
    <g transform="translate(107 0)">${box(0, 0, 106, 134, '#e3d3b4')}${box(0, 102, 106, 32, '#b0835a')}${box(0, 98, 106, 6, '#cba06f')}${mt('M12 62H84V92H12Z', '#8fa3ad')}${mt('M12 62H84V70H12Z', '#c3cfd3')}${mt('M12 85H84V92H12Z', '#6f7f88')}<ellipse cx="12" cy="77" rx="6" ry="15" fill="#8fa3ad"/><ellipse cx="84" cy="77" rx="8" ry="15" fill="#c3cfd3"/><ellipse cx="84" cy="77" rx="5.500" ry="11" fill="#3b454b"/>${mt('M20 92L16 99H26L24 92ZM70 92L68 99H78L74 92Z', '#8a5f42')}${mt('M16 28H64V44H16Z', '#c98a5a')}${mt('M16 28H64V33H16Z', '#e0aa7c')}<ellipse cx="64" cy="36" rx="5" ry="8" fill="#e0aa7c"/><ellipse cx="64" cy="36" rx="3" ry="5.500" fill="#4a3a2c"/>${box(8, 44, 76, 4, '#a5713f')}</g>
    <g transform="translate(214 0)">${box(0, 0, 106, 134, '#cfe5ea')}${mt('M0 74Q24 22 54 20T106 66V134H0Z', '#7dac73')}${mt('M54 20Q92 24 106 66V134H92Q92 60 54 20Z', '#669660')}${mt(hs(52, 122, 31, 24), '#e3d9c4')}${deep(52, 122, 25, 24)}${box(0, 118, 106, 16, '#cdb88c')}${mt('M38 118L46 106H58L66 118Z', '#cdb88c')}${old(52, 126, 0.85, { robe: null, top: '#e6d9bd', coat: '#7a4f3f', bottom: '#5a5f70' })}</g>
    ${box(106, 0, 1.500, 134, WHITE)}${box(213, 0, 1.500, 134, WHITE)}${[107, 214].map(x => `<circle cx="${x}" cy="67" r="13" fill="${WHITE}"/>` + going(x - 7, 67, x + 8, 67, RED, 5)).join('')}
    ${[[53, '15せいき', 'とりの あみ'], [160, '1540ねんだい', 'くだ・つつ'], [267, '1660ねんだい', 'ちかの みち']].map(([x, a, b]) => B(x, 154, a, GOLD, 13) + B(x, 176, b, WHITE, 15)).join('')}
    ${box(0, 188, 320, 38, BROWN)}${B(160, 212.500, 'ほそながい つつの かたち', WHITE, 16)}`);

  // ---------- フランスご ----------
  add('tn-w-french', '320 240', 'フランスごがちかのとおりみちのいみのtunnelをえいごからかりたのは1878ねん。それまではミーヌ（こうざんのこうどうとおなじことば）とよんでいた', `
    ${bg(240, '#8a7350')}${mt('M0 40Q40 18 90 28T160 20V184H0Z', '#9f8660')}${rock([[20, 60, 8], [140, 54, 8], [12, 130, 7]], '#6f5a3a', 0.8)}${mt('M24 184V90Q28 58 80 56T138 90V184Z', HOLE)}${mt('M36 184V94Q42 70 80 68T126 94V184Z', '#3b3129')}${mt('M26 184V76H36V184ZM126 184V76H136V184ZM20 66H142V77H20Z', '#a5713f')}${mt('M20 66H142V69H20Z', '#c4925a')}
    ${box(0, 176, 160, 12, '#6b5a43')}<path d="M40 180H124" stroke="#8fa3ad" stroke-width="3"/>${mt('M76 146H122L115 171H83Z', '#6f7f88')}${mt('M76 146H122L120.500 151H77.500Z', '#a3b0b6')}${mt('M78 146L88 134L98 138L108 131L120 146Z', '#3a3f45')}<circle cx="88" cy="174" r="5.500" fill="${INK}"/><circle cx="110" cy="174" r="5.500" fill="${INK}"/>
    ${side(58, 180, 1.05, 1, { top: '#7a8f6b', bottom: '#5a5f70', hair: '#4a382c', armN: [[0, -13], [7, -12], [14, -14]] })}<circle cx="102" cy="92" r="16" fill="${GOLD}" opacity=".25"/>${box(97, 85, 10, 14, GOLD)}<path d="M102 77V85" stroke="#8a6b48" stroke-width="2"/>
    <g transform="translate(160 0)">${box(0, 0, 160, 188, '#cfe5ea')}${cloud(30, 58, 0.5)}${mt('M0 100Q30 46 80 44T160 92V188H0Z', '#7dac73')}${mt('M80 44Q140 48 160 92V188H136Q136 90 80 44Z', '#669660')}${mt('M30 180V68H130V180Z', '#ddd0b4')}${mt('M24 60H136V70H24Z', '#c9b99a')}${brick(30, 72, 100, 108, '#c4b594', 12)}${mt(hs(80, 182, 44, 42), '#b3a283')}${deep(80, 182, 37, 42)}
    ${box(0, 176, 160, 12, '#b9a88a')}${at(80, 182, 0, 1, mt('M-20 -4V-34A20 20 0 0 1 20 -34V-4Z', '#36424a') + '<circle cy="-34" r="16" fill="#4f5d65"/><circle cy="-34" r="11" fill="#5d6a72"/><path d="M-5 -53V-66H5V-53Z" fill="#2b3236"/><path d="M-8 -68H8V-64H-8Z" fill="#46525a"/>' + mt('M-23 -10H23V-4H-23Z', '#a84c39') + `<circle cx="-14" cy="-13" r="3.500" fill="${GOLD}"/><circle cx="14" cy="-13" r="3.500" fill="${GOLD}"/>`)}${cloud(80, 100, 0.55, '#dfe3e2')}<path d="M62 180L52 188M98 180L108 188" stroke="#6f7f88" stroke-width="3"/></g>
    ${box(158.5, 0, 3, 188, WHITE)}<circle cx="160" cy="122" r="16" fill="${WHITE}"/>${going(151, 122, 170, 122, RED, 6)}${tg(80, 24, 'まえ', null, null, 13.5)}${tg(240, 24, '1878ねんから', null, null, 13)}
    ${box(0, 186, 160, 54, BROWN)}${box(160, 186, 160, 54, NAVY)}${B(80, 210, 'ミーヌ', GOLD, 19)}${T(80, 230, '（こうざんの あな）', 12.5, WHITE)}${B(240, 210, 'チュネル', GOLD, 19)}${T(240, 230, '（えいごから）', 12.5, WHITE)}`);

  // ふるい いりぐちと いた。k は いたの じ
  const plate = (x, y, w, h, s, z, c = '#d3c7aa', f = '#4a4038', e = '#8d7f66') => box(x - 3, y - 3, w + 6, h + 6, e) + box(x, y, w, h, c) + B(x + w / 2, n1(y + h / 2 + z * 0.36), s, f, z);

  // ---------- ずいどう ----------
  add('tn-w-zuido', '320 250', 'にっぽんではむかし、ちゅうごくごとおなじく「ずいどう」とよんでいた。じしょではおはかのあなへつうじるみちといういみもある', `
    ${bg(250, '#d3e8ee')}${mt('M0 64Q40 12 96 14T194 60V210H0Z', '#6f9f68')}${tree(14, 62, 0.8, '#4f8a6a')}${mt('M16 196V48H176V196Z', '#c9b99a')}${brick(16, 50, 160, 146, '#ae9d7c', 13)}${mt('M8 38H184V52H8Z', '#ddd0b4')}${mt('M8 48H184V52H8Z', '#a8987a')}
    ${mt(hs(96, 198, 52, 46), '#ddd0b4')}<path d="${[-78, -60, -42, -24, 24, 42, 60, 78].map(t => { const r = t * Math.PI / 180; return `M${n1(96 + 42 * Math.sin(r))} ${n1(152 - 42 * Math.cos(r))}L${n1(96 + 52 * Math.sin(r))} ${n1(152 - 52 * Math.cos(r))}`; }).join('')}" stroke="#a8987a" stroke-width="1.600"/>${deep(96, 198, 42, 46)}${box(0, 194, 192, 18, '#cdb88c')}${mt('M62 212L84 172H108L130 212Z', '#d9c9a0')}
    ${plate(44, 56, 104, 40, '隧道', 32)}${tg(96, 24, 'ずいどう', null, null, 14)}
    ${side(148, 206, 1.1, -1, { hem: 14, top: '#4f7fa8', sash: '#e6d9bd', hair: HK, bottom: LEG, head: -14 })}
    <g transform="translate(192 0)">${box(0, 0, 128, 212, '#f3e8cd')}${box(0, 0, 4, 212, '#c9b48c')}${B(66, 26, 'ずいどう', INK, 17)}${T(66, 44, '（すいどう）', 13)}
    ${box(14, 54, 104, 48, '#cfe5ea')}${mt('M14 102V88Q40 56 66 58T118 86V102Z', '#7dac73')}${mt(hs(66, 102, 17, 10), '#e3e6e3')}${mt(hs(66, 102, 13, 10), '#3b454b')}${B(66, 119, '① トンネル', INK, 13)}
    ${box(14, 130, 104, 48, '#cfe5ea')}${mt('M14 178V170Q34 134 72 134T118 164V178Z', '#8fbf8a')}${mt('M14 178V170Q24 152 40 142L46 178Z', '#a9cf95')}${mt('M14 166H76V178H14Z', HOLE)}${mt('M66 154H96V178H66Z', HOLE)}${mt('M14 163H68V167H14ZM63 150H99V155H63Z', '#b7bdb8')}${mt('M74 170H90V178H74Z', '#d9d2c0')}${going(20, 172.500, 62, 172.500, '#f2c230', 3.500)}${T(66, 196, '② おはかへの みち', 12, INK, 'middle', 700)}</g>
    ${band(250, 210, 'むかしの よびかた', NAVY, 17)}`);

  // ---------- ふくざわと たやま ----------
  {
    const kimono = (x, o) => old(x, 216, 1.75, { robe: -4, hair: HK, bottom: '#4a4038', ...o });
    add('tn-w-fukuzawa', '320 250', '1867ねんにふくざわゆきちが、ロンドンのテイムストンネルをしょうかいしたのがはやいれい。1908ねんのしょうせつではずいどうとかいてトンネルとよませた', `
    ${bg(250, '#d9cba6')}${box(160, 0, 160, 212, '#c8d3bd')}<path d="M0 60H160M0 120H160M54 0V200M108 0V200" stroke="#c9b88e" stroke-width="3"/>${box(264, 14, 44, 60, '#b9d6df')}<path d="M286 14V74M264 44H308M264 14H308V74H264Z" stroke="#fbf6ea" stroke-width="4" fill="none"/>${box(0, 196, 160, 16, '#b5a56b')}${box(160, 196, 160, 16, '#a5713f')}
    ${kimono(28, { top: '#5f6f86', sash: '#36424a' })}${mt('M50 24H150V170H50Z', '#4f6f8c')}${mt('M54 20H146V164H54Z', '#f3e8cd')}<path d="M140 20V164M140 42H146M140 68H146M140 94H146M140 120H146M140 146H146" stroke="#8a6b48" stroke-width="1.800"/>
    ${B(96, 44, 'テイムス', INK, 16)}${B(96, 64, 'トンネル', INK, 16)}${box(62, 74, 70, 80, '#cdb88c')}${box(62, 74, 70, 22, '#8bb4c9')}${mt('M84 84H110L106 91H88Z', '#6b4a33')}${mt('M96 83V75L105 83Z', WHITE)}${[80, 114].map(x => mt(hs(x, 146, 15, 19), '#a5583f') + mt(hs(x, 146, 11, 19), HOLE)).join('')}${box(62, 146, 70, 8, '#a5834f')}${old(80, 149, 0.55, { robe: null, top: '#e6d9bd', coat: '#36506b', hat: 'top' })}
    ${kimono(292, { top: '#7a5a4a', sash: '#e6d9bd' })}${mt('M174 24H270V170H174Z', '#8a3f33')}${mt('M178 20H266V164H178Z', '#f7efda')}${mt('M178 20H186V164H178Z', '#dccba6')}
    ${box(195, 34, 54, 90, '#efe2c2')}${T(214, 74, '隧', 32, INK, 'middle', 700)}${T(214, 112, '道', 32, INK, 'middle', 700)}${[...'トンネル'].map((c, i) => T(239, 54 + i * 18, c, 13.5, '#a03a28', 'middle', 700)).join('')}${T(224, 148, 'ずいどう', 13)}
    ${box(158.5, 0, 3, 212, WHITE)}${box(0, 208, 160, 42, BROWN)}${box(160, 208, 160, 42, NAVY)}${B(80, 234, '1867ねん ふくざわ', WHITE, 14.5)}${B(240, 234, '1908ねん たやま', WHITE, 14.5)}`);
  }

  // ---------- いまの よびかた ----------
  add('tn-w-change', '320 256', 'せんそうのあと、つかうかんじがせいげんされ、ことばがかんたんになり、がいらいごがはいって、いまはふつうトンネルとよぶ', `
    ${bg(256, '#cfe5ea')}${mt('M0 50Q40 6 90 10T160 26V160H0Z', '#8a9f78')}${mt('M22 150V34H138V150Z', '#c9b99a')}${brick(22, 36, 116, 114, '#ae9d7c', 13)}${mt('M16 26H144V36H16Z', '#ddd0b4')}${mt(hs(80, 152, 42, 32), '#ddd0b4')}${deep(80, 152, 34, 32)}${box(0, 146, 160, 14, '#cdb88c')}${plate(42, 40, 76, 30, '隧道', 24)}
    ${side(122, 156, 0.95, -1, { hem: 14, top: '#a8607a', sash: '#f2cf6b', hair: HK, bottom: LEG, long: true })}
    <g transform="translate(160 0)">${mt('M0 26Q50 4 100 12T160 44V160H0Z', '#8fbf8a')}${mt('M14 150L24 30H136L146 150Z', '#c3c9c8')}${mt('M24 30H136L136.500 36H23.500Z', '#e3e6e3')}${mt(hs(80, 150, 43, 30), '#e3e6e3')}${deep(80, 150, 38, 30)}${mt('M0 160V148H160V160Z', '#a9cf95')}${mt('M26 160L56 130H104L134 160Z', '#77828a')}<path d="M80 134V160" stroke="${WHITE}" stroke-width="3" stroke-dasharray="7 5"/>${box(36, 40, 88, 28, NAVY)}${B(80, 60.500, 'トンネル', WHITE, 18)}
    ${at(56, 157, 0, 0.62, '<path d="M-19 -5h8v5h-8zM11 -5h8v5h-8z" fill="#3a3833"/><path d="M-21 -5V-16Q-21 -20 -17 -21L-13 -31Q-12 -33 -9 -33H9Q12 -33 13 -31L17 -21Q21 -20 21 -16V-5Q21 -3 19 -3H-19Q-21 -3 -21 -5Z" fill="#c9634e"/><path d="M-13.500 -21L-10.500 -29.500H10.500L13.500 -21Z" fill="#cfe3ea"/><rect x="-19" y="-17" width="7" height="4" fill="#8f3b30"/><rect x="12" y="-17" width="7" height="4" fill="#8f3b30"/>')}</g>
    ${box(158.5, 0, 3, 160, WHITE)}<circle cx="160" cy="98" r="17" fill="${WHITE}"/>${going(150, 98, 171, 98, RED, 6.5)}
    ${box(0, 158, 160, 26, BROWN)}${box(160, 158, 160, 26, NAVY)}${B(80, 176.500, 'むかし「ずいどう」', WHITE, 14)}${B(240, 176.500, 'いま', WHITE, 15)}
    ${box(0, 184, 320, 72, '#e3d3b4')}${B(160, 203, 'せんそうの あとに かわった', INK, 14)}
    ${[[5, 98, 'つかう かんじを', 'へらした'], [108, 104, 'ことばを', 'かんたんに'], [217, 98, 'がいらいごが', 'はいった']].map(([x, w, a, b]) => `<rect x="${x}" y="211" width="${w}" height="39" rx="8" fill="${WHITE}"/>${T(x + w / 2, 227, a, 12)}${T(x + w / 2, 243, b, 12)}`).join('')}`);
})();
