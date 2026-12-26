// 残りの説明図：からだ（ゆびの しもん、ポキッ、デジタルの とけい）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const A = '#f3cfae', D = '#e6b58e', L = '#fbe3cb', R = '#c98560', NAIL = '#f5b7ab';
  const RED = '#c9634e', BLUE = '#4f8fc4', GREEN = '#4f9a74';
  const wombBg = h => `${bg(h, '#efc3b4')}<ellipse cx="160" cy="${h / 2}" rx="178" ry="${h * 0.56}" fill="#f5d3c5"/><ellipse cx="130" cy="${h * 0.42}" rx="120" ry="${h * 0.36}" fill="#f9e0d4"/>`;

  // ---------- しもん ----------
  // もようの すじ（原点は もようの まんなか。はば 72 の ゆびに あわせて 切りぬく）
  const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const PAT = {
    arch: seq(16, i => { const c = -45 + i * 7.5, e = c + Math.max(4, 30 - (c + 45) * 0.27); return `M-37 ${f1(e)}C-16 ${f1(e)} -10 ${f1(c)} 0 ${f1(c)}S16 ${f1(e)} 37 ${f1(e)}`; }),
    loop: seq(11, i => { const w = 4 + i * 7.2; return `M${f1(-w)} 110V0A${f1(w)} ${f1(w)} 0 0 1 ${f1(w)} 0V110`; }),
    whorl: `M0 2A3 3.500 0 1 1 3 -1.500${seq(4, i => { const r = (i + 1) * 7; return `M${-r} 0A${r} ${f1(r * 1.14)} 0 1 1 ${r} 0A${r} ${f1(r * 1.14)} 0 1 1 ${-r} 0`; })}M-37 14L-35 0A35 40 0 0 1 35 0L37 14M-37 -22A40 46 0 0 1 37 -22${seq(8, i => `M-37 ${22 + i * 9}Q0 ${56 + i * 5.500} 37 ${22 + i * 9}`)}`
  };
  // ちいさく かく ときの、すじの すくない もよう
  PAT.arch2 = seq(9, i => { const c = -42 + i * 13, e = c + Math.max(5, 28 - (c + 45) * 0.25); return `M-37 ${f1(e)}C-14 ${f1(e)} -10 ${c} 0 ${c}S14 ${f1(e)} 37 ${f1(e)}`; });
  PAT.loop2 = seq(7, i => { const w = 5 + i * 12; return `M${-w} 99V0A${w} ${w} 0 0 1 ${w} 0V99`; });
  PAT.whorl2 = `M0 1V0${[11, 23].map(r => `M${-r} 0A${r} ${r + 2} 0 1 1 ${r} 0A${r} ${r + 2} 0 1 1 ${-r} 0`).join('')}M-37 0A37 38 0 0 1 37 0${seq(4, i => `M-37 ${18 + i * 14}Q0 ${56 + i * 9} 37 ${18 + i * 14}`)}`;
  const ridges = (k, w = 2.6, c = R) => `<path${k.startsWith('loop') ? ' transform="translate(4 -5) rotate(58)"' : ''} d="${PAT[k]}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const FPD = b => `M-36 ${b}V-6C-36 -36 -20 -52 0 -52S36 -36 36 -6V${b}Z`;
  // ゆびさきの はら。b＝下の はし、k＝もよう、flip＝左右ぎゃく
  const pad = (id, x, y, s, k, o = {}) => {
    const { b = 72, rot = 0, flip = false, w = 2.6, extra = '', rb = b } = o;
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><clipPath id="f-${id}-x"><path d="M-33 ${rb}V-6C-33 -33 -18 -49 0 -49S33 -33 33 -6V${rb}Z"/></clipPath><path d="${FPD(b)}" fill="${A}"/><path d="M14 -50C28 -44 36 -30 36 -6V${b}H22C30 ${b * 0.5} 30 -10 14 -50Z" fill="${D}"/>${k ? `<g clip-path="url(#f-${id}-x)">${flip ? `<g transform="scale(-1 1)">${ridges(k, w)}</g>` : ridges(k, w)}</g>` : ''}${s < 0.4 ? '' : `<path d="M-30 -12C-29 -30 -20 -42 -8 -46" stroke="${L}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>`}${extra}</g>`;
  };
  // よこから みた ゆび。さきは みぎ、つめは うえ、b＝はらの ふくらみ
  const side = (b = 6, extra = '') => `<path d="M-40 -20H96C124 -20 135 -8 134 4C133 16 128 20 122 ${20 + b * 0.6}C108 ${20 + b * 1.7} 78 ${20 + b * 1.7} 60 20H-40Z" fill="${A}"/><path d="M-40 10H60C90 16 118 14 134 2C134 14 128 20 122 ${20 + b * 0.6}C108 ${20 + b * 1.7} 78 ${20 + b * 1.7} 60 20H-40Z" fill="${D}"/><path d="M98 -20C120 -21 135 -10 134 1C120 1 106 -6 98 -20Z" fill="${NAIL}"/><path d="M-40 -16H88" stroke="${L}" stroke-width="4" opacity=".7"/>${extra}`;
  // てのひら（duet の hand と おなじ 形）
  const FN = [[-24, -14, -44, -54], [-8, -20, -13, -78], [9, -20, 14, -76], [24, -12, 38, -58]];
  const hand = (x, y, s, r = 0, extra = '', flip = false) => {
    const Lp = (c, w, k) => `<path d="${FN.map(([a, b, c2, d]) => `M${a + k} ${b}L${c2 + k} ${d}`).join('')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
    return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})"><path d="M-20 26L-18 90H20L22 26Z" fill="${D}"/><path d="M-20 26L-18 90H8L10 26Z" fill="${A}"/>${Lp(D, 17, 1)}<path d="M26 16L58 -10" stroke="${D}" stroke-width="18" stroke-linecap="round"/>${Lp(A, 14.5, -1)}<path d="M26 14L57 -12" stroke="${A}" stroke-width="15" stroke-linecap="round"/><path d="M-32 -12C-36 14 -30 40 0 42C28 42 34 20 33 -10C20 -26 -20 -28 -32 -12Z" fill="${A}"/><path d="M33 -10C34 20 28 42 0 42C-8 42 -14 40 -19 37C14 34 26 14 24 -16Q30 -14 33 -10Z" fill="${D}" opacity=".6"/>${extra}</g>`;
  };
  // ゆびさきの はらが 5ほん ならんだ て。thumb が ひだり（みぎては rev）
  const five = (id, x, y, s, kinds, rev = false) => {
    const pos = [[-52, 26, -20, 1], [-27, -8, -5, 0.92], [0, -18, 0, 0.96], [26, -10, 5, 0.92], [50, 12, 12, 0.8]];
    return `<g transform="translate(${x} ${y}) scale(${rev ? -s : s} ${s})"><path d="M-46 74L-52 40L-30 60L-34 20H56L52 70C50 104 38 120 6 120C-20 120 -36 104 -46 74Z" fill="${A}"/><path d="M52 70C50 104 38 120 6 120C-6 120 -14 118 -22 112C16 108 34 90 36 40H55Z" fill="${D}" opacity=".7"/>${pos.map(([px, py, r, k], i) => pad(`${id}-${i}`, px, py, 0.34 * k, kinds[i] + 2, { rot: r, b: i ? 150 : 130, rb: 66, w: 5, flip: true })).join('')}</g>`;
  };
  // おなかの なかの あかちゃん（ひだりむき）
  const baby = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M8 24C30 40 40 20 54 34" stroke="#d98472" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M10 -16C38 -8 40 30 16 42C4 48 -10 44 -12 34C-6 20 -8 4 -4 -8Z" fill="${A}"/><path d="M10 -16C38 -8 40 30 16 42C8 46 0 45 -5 42C22 34 26 6 4 -14Z" fill="${D}"/><path d="M12 36C0 40 -16 34 -24 24" stroke="${D}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M12 34C0 38 -14 32 -24 22L-32 27" stroke="${A}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-10" cy="-26" r="25" fill="${A}"/><path d="M6 -45A25 25 0 0 1 -4 -2A30 30 0 0 0 6 -45Z" fill="${D}"/><path d="M-26 -25q4 4 8 0" stroke="${INK}" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M-28 -13q4 3 7 1" stroke="#a9604e" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="-17" cy="-15" r="4" fill="#efa99b" opacity=".7"/><path d="M4 -26q6 -3 5 4t-6 4" stroke="#cf9670" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M8 4C2 12 -8 12 -18 6" stroke="${D}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M8 2C2 9 -8 10 -18 4" stroke="${A}" stroke-width="8" fill="none" stroke-linecap="round"/></g>`;
  const lens = (x, y, r, inner, id, handle = 0) => `${handle ? `<path d="M${f1(x + r * 0.7)} ${f1(y + r * 0.7)}l${handle} ${handle * 1.15}" stroke="#8a6449" stroke-width="13" stroke-linecap="round"/>` : ''}<circle cx="${x}" cy="${y}" r="${r + 6}" fill="#8fa0a8"/><circle cx="${x - 1}" cy="${y - 1}" r="${r + 4}" fill="#b5c0c5"/><clipPath id="f-${id}-x"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#f-${id}-x)">${inner}</g>`;

  // アナログと デジタル
  add('fw-look-digital', '320 210', 'デジタルの とけいは すうじで、アナログの とけいは はりで じこくを あらわす。ならべて くらべる', `
    ${room(210, 158, '#e4ecdc', '#c9a27c')}<path d="M186 134H304V144H186Z" fill="#b0835a"/><path d="M186 141H304V146H186Z" fill="#8a6449"/><path d="M200 146h8v14h-4ZM290 146h-8v14h4Z" fill="#8a6449"/>
    <circle cx="92" cy="88" r="60" fill="#2a2924" opacity=".1"/><circle cx="88" cy="82" r="60" fill="#4f7fa8"/><circle cx="87" cy="81" r="57" fill="#6a98bd"/><circle cx="88" cy="82" r="51" fill="${WHITE}"/><path d="M88 31A51 51 0 0 1 88 133A60 60 0 0 0 88 31Z" fill="#e8e6dc"/>
    ${seq(12, i => i % 3 ? `<path transform="rotate(${i * 30} 88 82)" d="M88 36V42" stroke="${INK}" stroke-width="2.200" stroke-linecap="round"/>` : '')}${T(88, 50, '12', 13)}${T(130, 87, '3', 13)}${T(88, 124, '6', 13)}${T(46, 87, '9', 13)}
    <path transform="rotate(97.500 88 82)" d="M88 90V56" stroke="${RED}" stroke-width="6" stroke-linecap="round"/><path transform="rotate(90 88 82)" d="M88 90V48" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cx="88" cy="82" r="5" fill="${INK}"/>
    ${shadow(246, 135, 54, 3)}<path d="M200 74H290Q298 74 298 82V126Q298 134 290 134H200Q192 134 192 126V82Q192 74 200 74Z" fill="#5d6c75"/><path d="M200 74H290Q298 74 298 82V84H192V82Q192 74 200 74Z" fill="#8fa3ad"/><path d="M288 74h2Q298 74 298 82V126Q298 134 290 134H288Z" fill="#46535b"/><rect x="201" y="88" width="82" height="38" rx="5" fill="#27312f"/><rect x="226" y="68" width="30" height="7" rx="3" fill="#e09d62"/>${T(242, 117, '3:15', 30, '#f2cf6b', 'middle', 700)}
    ${plant(174, 159)}${tag(88, 182, 'アナログ（はり）', null, null, 13)}${tag(242, 182, 'デジタル（すうじ）', null, null, 13)}`);

  // すじは てのひらと あしの うらに ある
  add('fp-ridges', '320 250', 'しもんの すじは、てのひらと あしの うらの ひふに ある もりあがった せん。ものを しっかり つかむのを たすけると される', `
    ${bg(250, '#dcebee')}<path d="M0 206Q90 196 180 204T320 200V250H0Z" fill="#a9c99a"/><path d="M0 226Q120 216 320 224V250H0Z" fill="#8fb583"/>${cloud(158, 26, 0.7)}
    ${hand(66, 104, 0.92, -4, `<path d="M-24 -4Q0 -16 24 -2M-26 6Q0 -6 25 8M-26 16Q-2 6 22 18M-22 26Q-2 18 18 27M-15 34Q0 28 12 34M-49 -52l9 -4M-46 -45l9 -4M-19 -79h10M-18 -71h10M9 -77h10M8 -69h10M34 -60l9 3M31 -53l9 3M54 -20l8 9M48 -15l8 9" stroke="${R}" stroke-width="2" fill="none" stroke-linecap="round"/>`)}<path d="M44 176H90V206H46Z" fill="#6a98bd"/><path d="M78 176H90V206H78Z" fill="#4f7fa8"/>
    <g transform="translate(150 112) rotate(6)"><path d="M-22 -34C-26 -6 -15 6 -15 34C-16 58 18 60 19 34C20 12 28 -2 26 -28C24 -46 -18 -52 -22 -34Z" fill="${A}"/><path d="M26 -28C28 -2 20 12 19 34C18 50 5 55 -5 51C14 46 8 14 14 -4Q18 -24 14 -42Q25 -38 26 -28Z" fill="${D}"/><ellipse cx="-14" cy="-52" rx="9.500" ry="11" fill="${A}"/><circle cx="1" cy="-55" r="6.500" fill="${A}"/><circle cx="12" cy="-51" r="5.700" fill="${A}"/><circle cx="20.500" cy="-45" r="5" fill="${A}"/><circle cx="26" cy="-37" r="4.400" fill="${D}"/><path d="M-17 -30Q2 -42 20 -26M-18 -22Q2 -34 21 -18M-17 -14Q2 -25 19 -9M-13 -5Q2 -14 15 0M-10 28Q2 20 14 28M-11 36Q2 28 14 36M-9 44Q2 37 12 44M-19 -54h10M-18 -48h9" stroke="${R}" stroke-width="2" fill="none" stroke-linecap="round"/></g>
    ${lens(248, 66, 46, `${bg(250, L)}${seq(6, i => { const y = 26 + i * 18; return `<path d="M190 ${y + 8}Q248 ${y - 12} 306 ${y + 6}V${y + 18}Q248 ${y} 190 ${y + 20}Z" fill="${A}"/><path d="M190 ${y + 15}Q248 ${y - 5} 306 ${y + 13}V${y + 18}Q248 ${y} 190 ${y + 20}Z" fill="${R}"/><path d="M190 ${y + 9}Q248 ${y - 11} 306 ${y + 7}" stroke="#fff3e4" stroke-width="2.500" fill="none"/>`; })}`, 'fp-ridges')}
    <path d="M208 146V214M308 146V214" stroke="#8a6449" stroke-width="6" stroke-linecap="round"/><path d="M206 150H310" stroke="#5d6c75" stroke-width="4.500" stroke-linecap="round"/>${person(258, 205, 1.05, { top: RED, arm: `<path d="M-5 -21L-13 -50M5 -21L13 -50" stroke="${RED}" stroke-width="3.600" stroke-linecap="round"/><circle cx="-13" cy="-52" r="2.600" fill="${A}"/><circle cx="13" cy="-52" r="2.600" fill="${A}"/>` })}
    ${tag(66, 191, 'てのひら', 62, 112)}${tag(152, 186, 'あしの うら', 152, 148)}${tag(248, 128, 'もりあがった すじ', 248, 86)}${tag(238, 232, 'つかむのを たすける')}`);

  // すじの うえの あせの でぐち
  add('fp-pores', '320 232', 'すじの うえには あせの でぐちが ならんで いる。てのひらと あしの うらの あせの くだは、からだの どこよりも おおきく、かずも おおい', `
    ${bg(232, '#d3e6ea')}${(() => { const X = [30, 82, 134, 186, 238, 290]; const top = `M0 88${X.map(x => `Q${x - 22} 58 ${x} 58Q${x + 22} 58 ${x + 26} 88`).join('')}L320 88`; return `
    <path d="${top}V232H0Z" fill="${A}"/>${X.map(x => `<path d="M${x + 4} 58Q${x + 24} 60 ${x + 26} 90L${x + 18} 90Q${x + 16} 66 ${x + 4} 58Z" fill="${D}"/><path d="M${x - 19} 78Q${x - 15} 63 ${x - 6} 61" stroke="#fff0df" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}
    <path d="M0 112${X.map(x => `Q${x - 13} 132 ${x} 112T${x + 26} 112`).join('')}L320 112V232H0Z" fill="#efb9a0"/><path d="M0 176Q80 166 160 176T320 174V232H0Z" fill="#f3d9a8"/>
    ${X.map(x => `<path d="M${x} 58V72q-6 6 0 12t0 12t0 12V150" stroke="#4f8fc4" stroke-width="6.500" fill="none"/><path d="M${x} 58V72q-6 6 0 12t0 12t0 12V150" stroke="#a9d6e4" stroke-width="3" fill="none"/><path d="M${x} 148q-15 2 -13 9t14 3t13 6t-14 5t-9 -7" stroke="#4f8fc4" stroke-width="6.500" fill="none" stroke-linecap="round"/><ellipse cx="${x}" cy="58" rx="5.500" ry="2.600" fill="#4f7fa8"/>`).join('')}${[30, 134, 238].map(x => drop(x, 46, 6, 0, '#4f8fc4')).join('')}${[82, 186].map(x => drop(x, 49, 4.5, 0, '#4f8fc4')).join('')}`; })()}
    ${tag(196, 20, 'すじの うえに ならぶ あせの でぐち', 290, 57)}${tag(110, 130, 'あせの くだ', 82, 138)}
    ${T(160, 200, 'みずが しみこむのも ここから', 13)}${T(160, 219, 'と かんがえられて いる', 13)}`);

  // 6しゅう：ふくらみ
  add('fp-step-pad', '320 214', 'にんしん 6しゅうごろ、てのひらの ゆびの つけねあたりに ふくらみが あらわれる', `
    ${wombBg(214)}${baby(66, 112, 0.92)}<path d="M50 118L152 46L152 186Z" fill="${WHITE}" opacity=".35"/><circle cx="48" cy="115" r="10" fill="none" stroke="${WHITE}" stroke-width="3"/>
    <circle cx="208" cy="112" r="83" fill="#fbeee6"/><clipPath id="f-fp-step-pad-x"><circle cx="208" cy="112" r="83"/></clipPath><g clip-path="url(#f-fp-step-pad-x)">
    <path d="M178 150L182 220H236L240 150Z" fill="${D}"/><path d="M178 150L182 220H220L222 150Z" fill="${A}"/>
    <path d="M172 104L164 70M194 94L191 54M218 94L222 56M238 104L250 76M240 142L268 126" stroke="${D}" stroke-width="25" stroke-linecap="round"/><path d="M170 104L162 70M192 94L189 54M216 94L220 56M236 104L248 76M238 140L265 124" stroke="${A}" stroke-width="22" stroke-linecap="round"/>
    <path d="M158 104C156 90 254 88 252 106C256 150 244 176 208 176S152 150 158 104Z" fill="${A}"/><path d="M252 106C256 150 244 176 208 176C196 176 186 173 178 167C222 168 240 140 240 96Q251 98 252 106Z" fill="${D}"/></g>
    ${[180, 205, 230].map(x => `<ellipse cx="${x + 1}" cy="111" rx="12" ry="12.500" fill="#d59a7b"/><ellipse cx="${x}" cy="109" rx="12" ry="12.500" fill="#f4bfa6"/><ellipse cx="${x - 2}" cy="105" rx="7" ry="6.500" fill="#f9d3be"/>`).join('')}
    ${tag(280, 180, 'ふくらみ', 232, 111)}${tag(82, 22, 'にんしん 6しゅう ごろ', null, null, 13)}`);

  // 10しゅうはん：ひふの したに すじ
  add('fp-step-ridge', '320 214', 'にんしん 10しゅうはん ごろ、ひふの したに すじが でき はじめる', `
    ${wombBg(214)}<circle cx="86" cy="106" r="78" fill="#e39c8b"/><circle cx="86" cy="106" r="71" fill="#fbe9e0"/><circle cx="84" cy="100" r="58" fill="#fdf3ec"/>${baby(88, 104, 1.05)}
    <path d="M66 110L176 44L176 160Z" fill="${WHITE}" opacity=".45"/><circle cx="67" cy="108" r="9" fill="none" stroke="${WHITE}" stroke-width="3"/>
    ${lens(236, 100, 66, `<rect x="160" y="20" width="150" height="160" fill="#fdf3ec"/><path d="M160 78Q236 48 312 78V176H160Z" fill="${A}"/><path d="M160 82Q236 52 312 82" stroke="${L}" stroke-width="6" fill="none"/><path d="M160 112q8 16 15 -2t15 -2t15 -2t15 -1t15 0t15 1t15 2t15 2t15 2t15 2V180H160Z" fill="#d98472"/><path d="M160 112q8 16 15 -2t15 -2t15 -2t15 -1t15 0t15 1t15 2t15 2t15 2t15 2" stroke="${R}" stroke-width="4" fill="none"/><path d="M160 146Q236 128 312 146V180H160Z" fill="#c9705e"/>`, 'fp-step-ridge')}
    ${tag(270, 24, 'ひふ', 246, 72)}${tag(272, 182, 'すじ', 240, 110)}${tag(106, 197, 'にんしん 10しゅうはん ごろ', null, null, 13)}`);

  // 16しゅう：こまかい かたちが きまる
  add('fp-step-set', '320 236', 'にんしん 16しゅうごろまでに、ふくらみは しぼみ、すじの こまかい かたち（わかれめや きれめ）が きまる', `
    ${wombBg(236)}${pad('fp-step-set', 80, 94, 1.42, 'arch', { b: 110, extra: `<path d="M-20 50.500C-11 49.500 -9 39 2 37.500" stroke="${R}" stroke-width="2.600" fill="none"/><path d="M8.500 24.500L14.500 27" stroke="${A}" stroke-width="5"/><circle cx="11.500" cy="26" r="9" fill="none" stroke="${RED}" stroke-width="2.200"/><circle cx="-4" cy="45.500" r="11" fill="none" stroke="${RED}" stroke-width="2.200"/>` })}
    
    ${(() => { const line = (d, c, w) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; const box = (x, d, id) => lens(x, 68, 31, `<rect x="${x - 40}" y="20" width="80" height="90" fill="${A}"/><g transform="translate(${x} 68)">${line(d, D, 10)}<g transform="translate(-1 -1.500)">${line(d, R, 6)}</g></g>`, id); return box(196, 'M-40 -24Q0 -32 40 -24M-40 0H-8Q2 0 10 -8Q20 -12 40 -10M-8 0Q4 2 12 8Q22 12 40 10M-40 26Q0 20 40 28', 'fp-step-set-a') + box(274, 'M-40 -24Q0 -32 40 -24M-40 -8Q0 -14 40 -8M-40 9Q-20 5 -10 5M12 5Q24 6 40 9M-40 26Q0 20 40 26', 'fp-step-set-b'); })()}
    ${tag(196, 119, 'わかれめ')}${tag(274, 119, 'きれめ')}
    <g transform="translate(296 166) scale(-.78 .78)">${side(3)}<path d="M62 26C80 52 112 52 124 26" stroke="${RED}" stroke-width="2.600" stroke-dasharray="1 6" stroke-linecap="round" fill="none"/></g>${arrow(223, 189, 0, 13, RED, 6)}${tag(246, 216, 'ふくらみは しぼむ')}${tag(94, 216, 'にんしん 16しゅう ごろ', null, null, 13)}`);

  // おおきく なっても ならびは おなじ
  add('fp-step-grow', '320 236', 'そのあと しもんは なんばいにも おおきく なるが、すじの ならびかたは いっしょう かわらない', `
    ${bg(236, '#e4ecdc')}<path d="M0 0H98V236H0Z" fill="#f5d3c5"/><path d="M0 192H98V236H0Z" fill="#eab5a5"/><path d="M98 192H320V236H98Z" fill="#a9c99a"/>
    <circle cx="48" cy="160" r="33" fill="#e39c8b"/><circle cx="48" cy="160" r="29" fill="#fbe9e0"/>${baby(49, 161, 0.44)}${shadow(121, 203, 13)}${person(121, 203, 1.35, { top: '#e5b844' })}${shadow(200, 204, 16)}${person(200, 204, 2.1, { top: '#6a98bd', hair: '#3f3834' })}
    ${pad('fp-step-grow-a', 48, 84, 0.3, 'whorl', { b: 70, w: 3.4 })}${pad('fp-step-grow-b', 135, 78, 0.6, 'whorl', { b: 70 })}${pad('fp-step-grow-c', 268, 98, 1.12, 'whorl', { b: 84 })}
    ${arrow(100, 84, 90, 22)}${arrow(208, 84, 90, 26)}
    ${tag(160, 20, 'おおきく なるだけ・ならびは おなじ', null, null, 12.5)}${T(48, 220, 'うまれる まえ', 12.5)}${T(127, 222, 'こども', 12.5)}${T(212, 222, 'おとな', 12.5)}`);

  // 3かしょから なみ
  add('fp-waves', '320 236', 'すじは、ゆびの はらの まんなか、つめの した、ゆびさきに いちばん ちかい かんせつの しわ、の 3かしょから なみのように ひろがって できる', `
    ${wombBg(236)}<path d="M92 36C94 2 148 2 150 36Z" fill="#e98f82"/><path d="M100 17C108 5 134 5 142 17Q121 8 100 17Z" fill="#fde0da"/>
    <path d="M64 236V84C64 38 88 18 121 18S178 38 178 84V236Z" fill="${A}"/><path d="M146 24C168 34 178 54 178 84V236H158C170 160 172 70 146 24Z" fill="${D}"/>
    <clipPath id="f-fp-waves-x"><path d="M66 236V84C66 40 89 20 121 20S176 40 176 84V236Z"/></clipPath><g clip-path="url(#f-fp-waves-x)" fill="none" stroke-linecap="round" stroke-width="4">
    ${[[6, 1], [15, 0.9], [24, 0.7], [33, 0.45]].map(([r, o]) => `<ellipse cx="121" cy="112" rx="${r}" ry="${f1(r * 1.1)}" stroke="${RED}" opacity="${o}"/>`).join('')}
    ${[[30, 1], [40, 0.85], [50, 0.65], [60, 0.4]].map(([y, o], i) => `<path d="M${96 - i * 9} ${28 + i * 5}Q121 ${y + 8} ${146 + i * 9} ${28 + i * 5}" stroke="${BLUE}" opacity="${o}"/>`).join('')}
    ${[[196, 1], [186, 0.85], [175, 0.65], [164, 0.4]].map(([y, o]) => `<path d="M62 ${y}Q121 ${y - 14} 180 ${y}" stroke="${GREEN}" opacity="${o}"/>`).join('')}</g>
    <path d="M66 205Q121 196 176 205M72 212Q121 205 170 212" stroke="#b77a58" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    ${arrow(87, 150, 225, 10, RED, 6)}${arrow(158, 78, 45, 10, RED, 6)}
    ${tag(252, 32, 'つめの した', 134, 32)}${tag(252, 112, 'はらの まんなか', 121, 112)}${tag(252, 200, 'かんせつの しわ', 164, 204)}
    ${tag(252, 150, '3かしょから')}${tag(252, 170, 'なみが ひろがる')}`);

  // なみが ぶつかる
  add('fp-waves-meet', '320 232', 'なみが どこから はじまり、どこで ぶつかるかで、すじの かたちが きまる。だから おなじ ひとでも ゆびごとに かたちが ちがう', `
    ${bg(232, '#dfe3ef')}
    <path d="M22 188V92C22 46 48 24 84 24S146 46 146 92V188Z" fill="${A}"/><path d="M112 30C136 42 146 62 146 92V188H126C136 140 138 74 112 30Z" fill="${D}"/>
    <clipPath id="f-fp-waves-meet-x"><path d="M24 188V92C24 48 50 26 84 26S144 48 144 92V188Z"/></clipPath><g clip-path="url(#f-fp-waves-meet-x)" fill="none" stroke-width="4">
    <path d="M20 146Q84 118 148 146V190H20Z" fill="#cfe0cb" opacity=".5"/>${[7, 18, 29, 40].map(r => `<circle cx="84" cy="80" r="${r}" stroke="${RED}" opacity="${f1(1.05 - r / 70)}"/>`).join('')}${[186, 175, 164, 153].map((y, i) => `<path d="M20 ${y}Q84 ${y - 22} 148 ${y}" stroke="${GREEN}" opacity="${f1(1 - i * 0.13)}"/>`).join('')}<path d="M20 142Q84 118 148 142" stroke="#e5b844" stroke-width="7"/></g>
    ${arrow(84, 117, 180, 12, RED, 6)}${arrow(84, 142, 0, 12, GREEN, 6)}
    ${five('fp-waves-meet', 240, 92, 0.98, ['whorl', 'arch', 'loop', 'whorl', 'loop'])}<path d="M0 188H320V232H0Z" fill="#c3c9de"/>
    ${tag(224, 22, 'ぶつかる ところ', 130, 133)}${T(160, 206, 'はじまりと ぶつかりかたで', 13)}${T(160, 224, 'ゆびごとに かたちが かわる', 13)}`);

  // ふくらみの たかさ
  add('fx-pad-height', '320 236', 'ゆびさきの ふくらみが たかいと、すじは ふくらみに そって うずに なる。ふくらみが ひくいと、ゆみのような もように なる', `
    ${bg(236, '#dcebee')}<path d="M160 0H320V236H160Z" fill="#f0e2c4"/><path d="M0 104H160V236H0Z" fill="#c3dbe2"/><path d="M160 104H320V236H160Z" fill="#dfc99c"/>
    ${[[0, 19, 80, 'たかい ふくらみ'], [160, 3, 240, 'ひくい ふくらみ']].map(([x, b, cx, s]) => `<g transform="translate(${x + 36} 68) scale(.8 -.8)"><path d="M-46 -20H96C124 -20 135 -8 134 4C133 14 128 18 120 21C108 ${20 + b * 1.6} 72 ${20 + b * 1.6} 58 20H-46Z" fill="${A}"/><path d="M-46 -20H96C124 -20 135 -8 134 4C120 -6 100 -8 60 -8H-46Z" fill="${D}"/><path d="M98 -20C120 -21 135 -10 134 1C120 1 106 -6 98 -20Z" fill="${NAIL}"/><path d="M62 21C76 ${19 + b * 1.6} 104 ${19 + b * 1.6} 117 21" stroke="${RED}" stroke-width="4" fill="none" stroke-linecap="round"/></g>${tag(cx, 118, s, null, null, 12.5)}${arrow(cx, 149, 180, 16)}`).join('')}
    ${pad('fx-pad-height-a', 80, 188, 0.7, 'whorl', { b: 72 })}${pad('fx-pad-height-b', 240, 188, 0.7, 'arch', { b: 72 })}${tag(132, 190, 'うず', null, null, 13)}${tag(290, 190, 'ゆみ', null, null, 13)}`);

  // ふたご
  const helix = (x, y, n, w = 9) => `<g transform="translate(${x} ${y})">${seq(n * 2, i => `<path d="M${-w * 0.7} ${i * 14 + 4}H${w * 0.7}M${-w * 0.7} ${i * 14 + 10}H${w * 0.7}" stroke="#e5b844" stroke-width="2.500"/>`)}${[1, -1].map((s, j) => `<path d="M${-w * s} 0${seq(n, () => `c0 7 ${2 * w * s} 7 ${2 * w * s} 14c0 7 ${-2 * w * s} 7 ${-2 * w * s} 14`)}" stroke="${j ? '#8f83bf' : '#5f9f7f'}" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
  add('fp-twins', '320 236', 'いちらんせいの ふたごは おなじ いでんしを もつが、しもんは しばしば まったく ちがう かたちに なる', `
    ${bg(236, '#dcebee')}${sun(34, 30, 11)}${cloud(268, 32, 0.8)}<path d="M0 128Q80 114 160 124T320 122V236H0Z" fill="#a9c99a"/><path d="M0 154Q160 140 320 154V236H0Z" fill="#8fb583"/>${tree(24, 136, 1.1)}${tree(300, 136, 1.2)}
    ${[92, 228].map(x => `${shadow(x, 146, 24)}${person(x, 146, 2.7, { top: '#e5b844', bottom: '#4f7fa8' })}`).join('')}
    ${helix(160, 52, 2)}${tag(160, 28, 'おなじ いでんし', null, null, 12.5)}
    ${[[82, 'loop', 'a'], [238, 'whorl', 'b']].map(([x, k, i]) => `<rect x="${x - 36}" y="156" width="76" height="76" rx="8" fill="#2a2924" opacity=".13"/><rect x="${x - 38}" y="153" width="76" height="76" rx="8" fill="${WHITE}"/>${pad(`fp-twins-${i}`, x, 189, 0.62, k, { b: 58 })}`).join('')}${tag(160, 191, 'ちがう！', null, null, 14)}`);

  // コンピューターで みわける
  add('fp-twins-machine', '320 232', 'いちらんせいの ふたご 83くみの しもんで ためすと、コンピューターは ふたごを すこし みわけにくかったが、それでも みわけられた', `
    ${room(232, 150, '#e6e4ef', '#c9a27c')}<path d="M0 150H320V162H0Z" fill="#d8bd97"/>
    ${[36, 86].map(x => person(x, 152, 2, { top: GREEN, legs: false })).join('')}
    ${[[32, 'a', -5], [92, 'b', 5]].map(([x, i, r]) => `<g transform="translate(${x} 150) rotate(${r})"><rect x="-23" y="-28" width="46" height="58" rx="5" fill="#2a2924" opacity=".12"/><rect x="-24" y="-30" width="46" height="58" rx="5" fill="${WHITE}"/>${pad(`fp-twins-machine-${i}`, -1, 1, 0.45, i === 'a' ? 'loop' : 'whorl', { b: 50, w: 3 })}</g>`).join('')}
    ${arrow(148, 128, 90, 18)}
    <path d="M214 134H250L256 158H208Z" fill="#8fa3ad"/><rect x="198" y="155" width="68" height="7" rx="3" fill="#5d6c75"/><rect x="158" y="34" width="148" height="104" rx="9" fill="#5d6c75"/><path d="M167 34H297Q306 34 306 43V46H158V43Q158 34 167 34Z" fill="#8fa3ad"/><rect x="166" y="44" width="132" height="86" rx="4" fill="#dff0f4"/>
    ${pad('fp-twins-machine-c', 194, 78, 0.44, 'loop', { b: 46, w: 3 })}${pad('fp-twins-machine-d', 270, 78, 0.44, 'whorl', { b: 46, w: 3 })}<path d="M218 74h28M218 84h28M238 66L226 92" stroke="${RED}" stroke-width="3.500" stroke-linecap="round"/>${T(232, 121, 'べつの ひと', 13)}
    <circle cx="300" cy="40" r="13" fill="${GREEN}"/><path d="M294 40l4.500 5l8 -10" stroke="${WHITE}" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${tag(62, 26, 'ふたご 83くみ', null, null, 12.5)}${tag(160, 211, 'すこし みわけにくいが みわけられる', null, null, 13)}`);

  // 3つの かた
  add('fp-types', '320 246', 'しもんの 3つの かた。アーチ（やまの かたち）、ループ（ユーターン）、うずまき。ループが いちばん おおい', `
    ${bg(246, '#c9a27c')}<path d="M0 62H320M0 126H320M0 190H320" stroke="#b98f68" stroke-width="2"/>
    ${[[56, 'arch', 'アーチ', 'のこりの すこし', '#e5b844'], [160, 'loop', 'ループ', 'やく 65%', RED], [264, 'whorl', 'うずまき', 'やく 30%', '#6a98bd']].map(([x, k, a, b, c]) => `<rect x="${x - 45}" y="17" width="96" height="172" rx="8" fill="#2a2924" opacity=".14"/><rect x="${x - 48}" y="13" width="96" height="172" rx="8" fill="${WHITE}"/><path d="M${x - 48} 143H${x + 48}V177Q${x + 48} 185 ${x + 40} 185H${x - 40}Q${x - 48} 185 ${x - 48} 177Z" fill="#f0e7d4"/><rect x="${x - 40}" y="136" width="80" height="6" rx="3" fill="${c}"/>${pad(`fp-types-${k}`, x, 73, 1, k, { b: 62 })}${T(x, 160, a, 14, '', 'middle', 700)}${T(x, 177, b, 11.8)}`).join('')}
    <rect x="20" y="202" width="280" height="20" rx="5" fill="${RED}"/><path d="M25 202H34V222H25Q20 222 20 217V207Q20 202 25 202Z" fill="#e5b844"/><path d="M216 202H295Q300 202 300 207V217Q300 222 295 222H216Z" fill="#6a98bd"/><path d="M34 202V222M216 202V222" stroke="${WHITE}" stroke-width="2"/>${T(125, 217, 'ループが いちばん おおい', 13, '#fff')}`);

  // つるつるの いたの うえでは
  add('fp-friction', '320 236', 'つるつるの いたに ふれる ひふの めんせきは、すじが あるぶん、つるつるの ゆびより 33パーセント ちいさい。まさつは ふれる めんせきに ひれいするので、すべりやすく なる', `
    ${bg(236, '#e4ecdc')}<path d="M0 158H320V236H0Z" fill="#c9a27c"/><path d="M0 158H320V164H0Z" fill="#dcb88f"/>
    ${[[82, 0], [238, 1]].map(([x, r]) => { const body = r ? `M${x - 60} 0V84Q${x - 64} 104 ${x - 60} 118${seq(8, i => `L${x - 60 + i * 15 + (i ? 1 : 0)} 128H${x - 50 + i * 15}Q${x - 47.5 + i * 15} 112 ${x - 45 + i * 15} 128`)}L${x + 60} 118Q${x + 64} 104 ${x + 60} 84V0Z` : `M${x - 60} 0V84Q${x - 66} 128 ${x - 60} 128H${x + 60}Q${x + 66} 128 ${x + 60} 84V0Z`; return `<path d="${body}" fill="${A}"/><path d="M${x + 36} 0H${x + 60}V84Q${x + 63} 104 ${x + 60} 118H${x + 40}Q${x + 50} 70 ${x + 36} 0Z" fill="${D}"/><path d="M${x - 50} 44V96" stroke="${L}" stroke-width="5" stroke-linecap="round"/>`; }).join('')}
    <path d="M8 130H312V146H8Z" fill="#a9d6e4"/><path d="M8 130H312V134H8Z" fill="#dff0f4"/><path d="M8 142H312V146H8Z" fill="#7fb4c8"/><path d="M24 146h12v14h-12zM284 146h12v14h-12z" fill="#8fa3ad"/>
    <path d="M22 129H142${seq(8, i => `M${178 + i * 15} 129h10`)}" stroke="${RED}" stroke-width="5"/>
    ${tag(82, 64, 'つるつるの ゆび')}${tag(238, 64, 'すじの ある ゆび')}${tag(66, 182, 'アクリルの いた', 66, 139)}${tag(224, 182, 'ふれる ところ 33% すくない', 253, 130)}${T(160, 222, 'ふれる ところが へると、すべりやすい', 13)}`);

  // ほかの かんがえ
  add('fp-other-ideas', '320 262', 'ほかの かんがえ。ざらざらの めんを つかむ、みずを にがす、ひふを のびちぢみ しやすく する、さわった かんじを するどく する。どれが ほんとうかは まだ きまって いない', `
    ${bg(262, '#d9ceb4')}<clipPath id="f-fp-other-ideas-x"><path d="M8 8H156V112H8ZM164 8H312V112H164ZM8 120H156V224H8ZM164 120H312V224H164Z"/></clipPath><g clip-path="url(#f-fp-other-ideas-x)">
    <path d="M8 8H156V112H8Z" fill="#cfe3d0"/><path d="M84 8C78 40 80 80 74 112H156V8Z" fill="#8a6449"/><path d="M84 8C78 40 80 80 74 112H92C98 80 94 40 100 8Z" fill="#a57c5c"/><path d="M112 8q-6 24 2 44t-4 60M134 8q6 30 0 52t4 52M96 30q6 12 0 26" stroke="#6b4a36" stroke-width="4" fill="none" stroke-linecap="round"/><g transform="translate(46 32) scale(.82)"><path d="M-60 0H56M-60 21H64M-60 42H58" stroke="${D}" stroke-width="20" stroke-linecap="round"/><path d="M-60 -2H56M-60 19H64M-60 40H58" stroke="${A}" stroke-width="16.500" stroke-linecap="round"/><path d="M50 -9q3 7 0 13M56 -9q3 7 0 13M58 12q3 7 0 13M64 12q3 7 0 13M52 33q3 7 0 13M58 33q3 7 0 13" stroke="${R}" stroke-width="2" fill="none"/></g>
    <path d="M164 8H312V112H164Z" fill="#b9dbe6"/><path d="M164 70H312V112H164Z" fill="#8fbfd2"/><path d="M164 68H312V74H164Z" fill="#dff0f4"/><path d="M212 0V46Q212 60 217 66q4 -8 8 0q4 -8 8 0q4 -8 8 0q4 -8 8 0q4 -8 8 0Q264 60 264 46V0Z" fill="${A}"/><path d="M250 0H264V46Q264 60 257 66Q250 40 250 0Z" fill="${D}"/>${[[200, 62, -70], [186, 58, -70], [276, 62, 70], [290, 58, 70]].map(([x, y, r]) => drop(x, y, 4.5, r, '#4f8fc4')).join('')}${arrow(172, 44, -90, 18, '#4f8fc4', 7)}${arrow(304, 44, 90, 18, '#4f8fc4', 7)}
    <path d="M8 120H156V224H8Z" fill="#f3ddd0"/><path d="M34 146${seq(7, () => 'q6.500 -12 13 0')}V178H34Z" fill="${A}"/><path d="M34 166H125V178H34Z" fill="${D}"/><path d="M34 146${seq(7, () => 'q6.500 -12 13 0')}" stroke="${R}" stroke-width="3" fill="none"/>${arrow(12, 160, -90, 12, '#e08a4a', 8)}${arrow(148, 160, 90, 12, '#e08a4a', 8)}
    <path d="M164 120H312V224H164Z" fill="#f3e2ac"/><path d="M164 176${seq(15, () => 'l5 -8l5 8')}V224H164Z" fill="#b98f68"/><g transform="translate(178 152) scale(.6)">${side(5, `<path d="M70 26l3 6M80 29l2 6M90 30v6M100 29l-1 6M110 27l-2 6" stroke="${R}" stroke-width="3" stroke-linecap="round"/>`)}</g><path d="M262 140l8 -9M270 152h12M256 134l2 -10" stroke="#e08a4a" stroke-width="3.500" stroke-linecap="round"/></g>
    ${tag(82, 98, 'ざらざらを つかむ')}${tag(238, 98, 'みずを にがす')}${tag(82, 210, 'のびちぢみ')}${tag(238, 210, 'さわった かんじ')}
    <circle cx="76" cy="243" r="12" fill="#e5b844"/>${T(76, 249, '？', 16, '', 'middle', 700)}${T(182, 248, 'まだ きまって いない', 14)}`);

  // なぞると ふるえる
  add('fp-vibration', '320 272', 'すじの まは やく 0.5ミリ。1びょうに 10〜15センチの はやさで なぞると、すじが 1びょうに やく 200〜300かい ふるえる。ふるえを かんじる しんけい（パチニしょうたい）が いちばん かんじやすいのは やく 250かい', `
    ${bg(272, '#dfe9dc')}<path d="M0 190H320V272H0Z" fill="#b98f68"/><path d="M0 190${seq(40, () => 'l4 -4l4 4')}V200H0Z" fill="#cfa67d"/>
    <path d="M0 48H176C232 48 262 82 260 122C259 152 240 166 214 174${seq(9, () => 'q-7 22 -14 0')}Q70 168 40 158H0Z" fill="${A}"/><path d="M0 142H60C130 158 220 156 260 116C260 152 240 166 214 174${seq(9, () => 'q-7 22 -14 0')}Q70 168 40 158H0Z" fill="${D}"/><path d="M182 48C232 50 262 80 260 116C230 112 200 88 182 48Z" fill="${NAIL}"/><path d="M0 54H164" stroke="${L}" stroke-width="6"/>`
    + `<g fill="none" stroke="#e08a4a" stroke-width="3.500" stroke-linecap="round"><path d="M118 160q9 -7 18 0M112 151q15 -11 30 0"/><path d="M156 160q9 -7 18 0M150 151q15 -11 30 0"/></g>
    <path d="M0 98C40 92 70 108 118 118" stroke="#e5b844" stroke-width="5" fill="none" stroke-linecap="round"/><g transform="translate(144 122) rotate(8)"><ellipse rx="30" ry="17" fill="#d9a83a"/><ellipse rx="26" ry="13.500" fill="#f2cf6b"/><ellipse rx="19" ry="9" fill="#e5b844"/><ellipse rx="12" ry="5" fill="#f9e7ad"/></g>
    ${tag(124, 24, 'パチニしょうたい（250かいが すき）', 146, 112)}${tag(92, 212, 'すじの まは やく 0.5ミリ', 158, 175)}${arrow(290, 212, 90, 60, '#f3dc94', 9)}${T(160, 240, 'なぞる はやさは 1びょうに 10〜15センチ', 13)}${T(160, 260, 'すじが 1びょうに 200〜300かい ふるえる', 13)}`);

  // しもんの ない ひと
  add('fp-no-print', '320 232', 'うまれつき しもんの ない ひとたちが いる。スイスの おおかぞくで しらべ、ひふだけで はたらく いでんしの かわりめが げんいんと わかった。あせの くだも すくなかった', `
    ${bg(232, '#cfe3ea')}<path d="M-10 130L50 40L96 104L160 22L226 112L276 50L330 130V232H-10Z" fill="#8fa8b8"/><path d="M160 22L226 112L276 50L330 130V160H176L190 100Z" fill="#7a94a5"/><path d="M160 22L186 58L172 54L160 66L148 52L134 56ZM50 40L66 62L52 58L38 66L36 61ZM276 50L294 74L280 70L268 78L262 68Z" fill="${WHITE}"/><path d="M0 134Q90 112 180 128T320 120V232H0Z" fill="#a9c99a"/><path d="M0 164Q160 144 320 162V232H0Z" fill="#8fb583"/>
    ${pad('fp-no-print-a', 86, 94, 1.28, 'loop', { b: 110 })}${pad('fp-no-print-b', 234, 94, 1.28, '', { b: 110 })}
    ${[[56, 62], [78, 44], [102, 48], [116, 72], [52, 96], [80, 84], [108, 104], [60, 128], [90, 122], [114, 134], [74, 154], [100, 160]].map(([x, y]) => drop(x, y, 3.6, 0, '#4f8fc4')).join('')}${[[214, 70], [250, 118]].map(([x, y]) => drop(x, y, 3.6, 0, '#4f8fc4')).join('')}
    ${tag(160, 116, 'あせ', 116, 135)}${tag(86, 212, 'ふつう', null, null, 13)}${tag(234, 212, 'すじが ない', null, null, 13)}`);

  // じぶんの 10ぽんを みる
  add('fp-look', '320 250', 'じぶんの りょうての ゆびさきを みて、10ぽん それぞれが アーチ・ループ・うずまきの どれかを しらべる。みぎてと ひだりての おなじ ゆびも くらべる', `
    ${bg(250, '#dfc7a0')}<path d="M0 0H320V150H0Z" fill="#e8d5b2"/><path d="M0 50H320M0 100H320M0 150H320" stroke="#d3b88d" stroke-width="2"/>
    <path d="M60 144H108V166H58ZM212 144H260L262 166H212Z" fill="${RED}"/>
    ${five('fp-look-l', 84, 62, 0.98, ['whorl', 'loop', 'loop', 'loop', 'loop'])}${five('fp-look-r', 236, 62, 0.98, ['whorl', 'arch', 'loop', 'loop', 'loop'], true)}
    <path d="M58 28C70 2 250 2 262 28" stroke="${BLUE}" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round" fill="none"/><path d="M52 26L57 36L65 28ZM268 26L263 36L255 28Z" fill="${BLUE}"/>
    ${tag(84, 150, 'ひだりて')}${tag(236, 150, 'みぎて')}${tag(160, 22, 'くらべる')}
    <path d="M0 170H320V250H0Z" fill="#a9c1cf"/>${[[46, 'arch', 'アーチ'], [146, 'loop', 'ループ'], [246, 'whorl', 'うずまき']].map(([x, k, s]) => `<rect x="${x - 32}" y="177" width="92" height="40" rx="7" fill="${WHITE}"/>${pad(`fp-look-${k}`, x - 13, 198, 0.33, k + 2, { b: 48, w: 5 })}${T(x + 28, 202, s, 12)}`).join('')}${T(160, 238, 'どれが いちばん おおい？', 14)}`);

  // ---------- ポキッ ----------
  // ゆびの かんせつの 切り口（よこむき）。原点は すきまの まんなか。g＝すきま、mid＝えきの なかに かくもの
  const BONE = `M-215 -21C-80 -17 -52 -15 -36 -28C-20 -40 -2 -30 -2 0S-20 40 -36 28C-52 14 -90 18 -215 21Z`, BSH = `M-215 8C-100 6 -52 6 -34 14C-18 20 -6 14 -2 0C-2 30 -20 40 -36 28C-52 14 -90 18 -215 21Z`;
  const joint = (g, mid = '', half = 160, skin = true) => `${skin ? `<path d="M${-half} -50C-70 -48 -40 -54 0 -56S70 -48 ${half} -50V52C70 50 40 58 0 58S-70 50 ${-half} 52Z" fill="${A}"/><path d="M${-half} 32C-70 32 -40 42 0 42S70 32 ${half} 32V52C70 50 40 58 0 58S-70 50 ${-half} 52Z" fill="${D}"/>` : ''}<path d="M${-22 - g / 2} -38Q0 -50 ${22 + g / 2} -38Q${34 + g / 2} 0 ${22 + g / 2} 38Q0 50 ${-22 - g / 2} 38Q${-34 - g / 2} 0 ${-22 - g / 2} -38Z" fill="#8a9fb8"/><path d="M${-18 - g / 2} -32Q0 -43 ${18 + g / 2} -32Q${28 + g / 2} 0 ${18 + g / 2} 32Q0 43 ${-18 - g / 2} 32Q${-28 - g / 2} 0 ${-18 - g / 2} -32Z" fill="#a9d6e4"/>${[1, -1].map(s => `<g transform="translate(${s * g / 2} 0) scale(${-s} 1)"><path d="${BONE}" fill="#fbf4e2"/><path d="${BSH}" fill="#e3d3ab"/></g>`).join('')}${mid}`;
  const bub = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/><circle cx="${f1(x + r * 0.15)}" cy="${f1(y + r * 0.15)}" r="${f1(r * 0.72)}" fill="#dff0f4"/><circle cx="${f1(x - r * 0.3)}" cy="${f1(y - r * 0.3)}" r="${f1(r * 0.28)}" fill="${WHITE}"/>`;

  add('fcr-joint', '320 220', 'ゆびの つけねなどの かんせつは、ほねと ほねの あいだを、とても すべりやすい えき（かつえき）が うるおして いる', `
    ${bg(220, '#dfe9dc')}<path d="M0 176H320V220H0Z" fill="#c3d6bd"/>
    <g transform="translate(160 112) scale(1.12)">${joint(12, `<path d="M-2 -28Q3 0 -2 28" stroke="#e6f6fa" stroke-width="3" fill="none" stroke-linecap="round"/>`)}</g>
    ${tag(160, 26, 'すべりやすい えき（かつえき）', 160, 82)}${tag(56, 48, 'ほね', 70, 108)}${tag(270, 48, 'ほね', 250, 108)}${tag(160, 196, 'ほねと ほねの つなぎめ', 160, 159, 13)}`);

  add('fcr-gas', '320 262', 'えきの なかには きたいが とけこんで いる。かんせつが ひきはなされると、えきの おしつける ちからが さがり、とけて いた きたいが でて くる', `
    ${bg(262, '#f0e2c4')}<path d="M0 124H320V262H0Z" fill="#e0cfa6"/>
    <g transform="translate(160 72) scale(.82)">${joint(14, [[0, -28], [-3, -14], [3, -4], [-2, 9], [3, 20], [-1, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.800" fill="#6a98bd"/>`).join(''), 200)}</g>
    <g transform="translate(160 178) scale(.82)">${joint(36, [[0, 0, 9], [-6, -20, 5.5], [8, -17, 6], [-7, 17, 6], [7, 19, 5], [0, -31, 4], [1, 31, 4]].map(b => bub(...b)).join(''), 200)}</g>
    ${arrow(20, 214, -90, 30, '#e08a4a', 9)}${arrow(300, 214, 90, 30, '#e08a4a', 9)}
    ${tag(68, 17, 'くっついて いる')}${tag(236, 17, 'とけて いる きたい', 162, 64)}${tag(64, 133, 'ひきはなす')}${T(160, 249, 'とけて いた きたいが、あわに なる', 13.5)}${tag(250, 133, 'きたいが でて くる', 167, 164)}`);

  // 1947
  const film = (x, y, g, hole) => `<g transform="translate(${x} ${y})"><rect x="-58" y="-48" width="116" height="98" rx="4" fill="#27313a"/><path d="M-58 -32C-30 -30 -14 -36 0 -36S30 -30 58 -32V34C30 32 14 38 0 38S-30 32 -58 34Z" fill="#4b5a66"/><g transform="scale(.68)">${[1, -1].map(s => `<g transform="translate(${s * g / 2} 0) scale(${-s} 1)"><path d="M${g / 2 - 85} -20C-64 -18 -52 -17 -36 -28C-20 -40 -2 -30 -2 0S-20 40 -36 28C-52 14 -64 18 ${g / 2 - 85} 20Z" fill="#dfe8ec"/><path d="M${g / 2 - 85} -9C-60 -8 -48 -8 -34 -14C-22 -20 -14 -14 -13 0S-22 20 -34 14C-48 8 -60 9 ${g / 2 - 85} 9Z" fill="#b5c4cc"/></g>`).join('')}${hole ? '<ellipse rx="7" ry="22" fill="#0f151a"/>' : ''}</g></g>`;
  add('fcr-1947', '320 226', '1947ねん、イギリスの ロストンと ウィーラー・ヘインズは、ゆびを ひっぱりながら レントゲンしゃしんを つづけて とり、なった あとの かんせつに「すきま」が ある ことを みた', `
    ${room(226, 186, '#d3dcd9', '#a98e6c')}<rect x="10" y="38" width="300" height="122" rx="8" fill="#6b7a80"/><rect x="10" y="38" width="300" height="8" rx="4" fill="#94a3a8"/><rect x="18" y="48" width="284" height="104" rx="3" fill="#f4f7ef"/>
    ${film(82, 99, 6)}${film(238, 99, 28, true)}${arrow(172, 100, 90, 20, '#e09d62', 8)}<circle cx="238" cy="99" r="22" fill="none" stroke="${RED}" stroke-width="3"/>
    ${tag(82, 171, 'なる まえ')}${tag(238, 171, 'なった あと')}${tag(268, 20, 'すきま', 238, 96)}${tag(114, 20, '1947ねん レントゲンしゃしん', null, null, 13)}${T(160, 212, 'なった あとに すきまが あった', 13.5)}`);

  // 1971
  add('fcr-1971', '320 226', '1971ねん、イギリスの アンズワースたちは、かんせつの なかの あわが つぶれる ときに おとが でると かんがえた', `
    ${room(226, 192, '#f3e6d6', '#c9a27c')}<circle cx="76" cy="152" r="5" fill="${WHITE}"/><circle cx="88" cy="136" r="8" fill="${WHITE}"/>
    <path d="M92 30C100 12 280 8 298 26C318 44 316 120 296 134C270 146 120 146 102 132C84 116 82 48 92 30Z" fill="${WHITE}"/><clipPath id="f-fcr-1971-x"><path d="M98 34C106 18 276 14 292 30C310 46 310 116 291 128C266 140 124 140 107 127C90 112 90 50 98 34Z"/></clipPath><g clip-path="url(#f-fcr-1971-x)"><path d="M80 0H320V150H80Z" fill="#a9d6e4"/><path d="M80 0H320V34Q200 46 80 34ZM80 124Q200 112 320 124V150H80Z" fill="#fbf4e2"/><path d="M80 34Q200 46 320 34V28Q200 40 80 28ZM80 124Q200 112 320 124V130Q200 118 80 130Z" fill="#e3d3ab"/></g>
    ${bub(142, 78, 25)}${arrow(204, 78, 90, 16)}${bub(238, 78, 8)}<path d="M224 64l-8 -8M252 64l8 -8M224 92l-8 8M252 92l8 8" stroke="${RED}" stroke-width="3.500" stroke-linecap="round"/>
    ${T(276, 84, 'パチン？', 13, RED, 'middle', 700)}${tag(142, 122, 'あわ', 142, 97)}${tag(238, 122, 'つぶれる')}
    ${shadow(46, 206, 20)}${person(46, 206, 1.9, { top: '#e9ecea', bottom: '#5d6c75', arm: `<path d="M-6 -21.500L-9 -13" stroke="#cfd6d4" stroke-width="3.600" stroke-linecap="round"/><circle cx="-9" cy="-12" r="1.800" fill="${A}"/><path d="M6 -21L10 -17L6 -23.500" stroke="#cfd6d4" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="5" cy="-24.500" r="1.900" fill="${A}"/>` })}${tag(200, 170, '1971ねんの かんがえ', null, null, 13)}`);

  // しばらく ならない
  add('fcr-refractory', '320 220', 'いちど なると、しばらく（15ふんから 20ぷんくらい）は おなじ かんせつは ならない', `
    ${room(220, 176, '#dcebee', '#d8bd97')}
    <circle cx="92" cy="88" r="58" fill="#2a2924" opacity=".1"/><circle cx="88" cy="82" r="58" fill="#b0835a"/><circle cx="87" cy="81" r="55" fill="#c99d72"/><circle cx="88" cy="82" r="49" fill="${WHITE}"/><path d="M88 82V38A44 44 0 0 1 132 82Z" fill="#e5b844"/><path d="M88 82H132A44 44 0 0 1 126.100 104Z" fill="#f3dc94"/>${seq(12, i => `<path transform="rotate(${i * 30} 88 82)" d="M88 36V${i % 3 ? 40 : 43}" stroke="${INK}" stroke-width="2.200" stroke-linecap="round"/>`)}
    <path d="M88 82V44" stroke="#8fa3ad" stroke-width="3.500" stroke-linecap="round"/><path d="M88 82L122 101.600" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/><circle cx="88" cy="82" r="5" fill="${INK}"/><path d="M108 47A40 40 0 0 1 127 74" stroke="${RED}" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M121 73L128 84L133 71Z" fill="${RED}"/>
    ${tag(88, 160, '15〜20ぷん', null, null, 14)}
    ${hand(234, 122, 0.95, 0)}<path d="M212 184H258V220H210Z" fill="#6a98bd"/><path d="M246 184H258V220H246Z" fill="#4f7fa8"/><circle cx="225" cy="104" r="10" fill="none" stroke="${RED}" stroke-width="3"/>
    ${tag(238, 24, 'その あいだは ならない', null, null, 13)}${tag(104, 199, 'おなじ かんせつ', 218, 111)}`);

  // エムアールアイ
  add('fcr-mri', '320 250', '2015ねん、カナダの アルバータだいがくの カウチャックたちは、ゆびを くだと ケーブルで ひっぱり、エムアールアイで 1びょうに 3.2まいの はやさで うつした', `
    ${room(250, 160, '#d9e4e8', '#b7c4c9')}
    <path d="M62 24H190Q208 24 208 42V152Q208 170 190 170H62Q44 170 44 152V42Q44 24 62 24Z" fill="#c9d3d6"/><path d="M62 24H178Q194 24 194 42V152Q194 170 178 170H62Q44 170 44 152V42Q44 24 62 24Z" fill="#f1f3ef"/><path d="M44 70H208V124H44Z" fill="#4b5a66"/><path d="M44 70H208V78H44Z" fill="#37444e"/><path d="M58 60H184" stroke="#6a98bd" stroke-width="5" stroke-linecap="round"/><path d="M58 136H184" stroke="#6a98bd" stroke-width="5" stroke-linecap="round"/>
    <path d="M0 116H214V124H0Z" fill="#8fa3ad"/><path d="M12 124h10v44h-10z" fill="#7d8d94"/>
    <path d="M-4 84H40Q48 82 62 82C84 80 92 84 96 92H158Q166 92 166 99T158 106H96C90 116 76 116 62 116H-4Z" fill="${A}"/><path d="M-4 108H60Q86 110 96 101H165Q164 106 158 106H96C90 116 76 116 62 116H-4Z" fill="${D}"/><path d="M-4 80H34V118H-4Z" fill="${GREEN}"/><path d="M-4 108H34V118H-4Z" fill="#3e7d5d"/><path d="M66 112q14 2 26 -6M72 106q12 1 22 -4" stroke="#cf9670" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M132 88H176V110H132Z" fill="#a9d6e4" opacity=".75"/><path d="M132 88H176V92H132Z" fill="#dff0f4"/><path d="M174 88h5v22h-5z" fill="#6a98bd"/><path d="M179 99H300" stroke="${INK}" stroke-width="2.600"/><circle cx="300" cy="99" r="6" fill="none" stroke="#5d6c75" stroke-width="3.500"/>${arrow(290, 118, 90, 34, '#e08a4a', 9)}
    ${tag(122, 46, 'エムアールアイ')}${tag(94, 150, 'くだ', 146, 104)}${tag(262, 78, 'ケーブル', 236, 99)}${tag(262, 142, 'ひっぱる')}
    <path d="M0 180H320V250H0Z" fill="#37444e"/>${[0, 1, 2].map(i => `<g transform="translate(${32 + i * 56} 215)"><clipPath id="f-fcr-mri-${i}-x"><path d="M-26 -22H26V22H-26Z"/></clipPath><path d="M-26 -22H26V22H-26Z" fill="#1c242a"/><g clip-path="url(#f-fcr-mri-${i}-x)"><g transform="scale(.42)">${[1, -1].map(s => `<g transform="translate(${s * (3 + i * 5)} 0) scale(${-s} 1)"><path d="${BONE}" fill="#b5c4cc"/></g>`).join('')}</g></g></g>`).join('')}<path d="M4 188H172M4 242H172" stroke="#8fa3ad" stroke-width="4" stroke-dasharray="5 6"/>${tag(245, 215, '1びょうに 3.2まい')}`);
})();
