// 場面の図：いきもの 21（ザリガニの ことば・あさがお・あさがおの つる）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, sun, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const line = (d, c, w, o = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${o}/>`;
  const at = (x, y, s, svg, r = 0, f = 1) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${f1(s * f * 100) / 100} ${s})">${svg}</g>`;
  const both = svg => `${svg}<g transform="scale(-1 1)">${svg}</g>`;
  const word = (x, y, s, size, c = INK) => `<g class="lb">${T(x, y, s, size, c, 'middle', 700)}</g>`;
  const cross = (x, y, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#c9634e"/>${line(`M${x - r * .4} ${y - r * .4}l${r * .8} ${r * .8}m0 ${-r * .8}l${-r * .8} ${r * .8}`, WHITE, 3)}`;
  const stone = (x, y, r) => `<ellipse cx="${x}" cy="${f1(y + r * .2)}" rx="${r}" ry="${f1(r * .6)}" fill="#8d9a94"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f1(r * .6)}" fill="#a9b5af"/>`;
  const weed = (x, y, h, f = 1) => line(`M${x} ${y}q${-6 * f} ${-h * .3} 0 ${-h * .5}t0 ${-h * .5}M${x + 11 * f} ${y}q${6 * f} ${-h * .2} 0 ${-h * .35}t${2 * f} ${-h * .3}`, '#5f9a6f', 5);

  // ---------- ザリガニ（いろは [あかるい, ふつう, かげ, てかり]） ----------
  const RED = ['#d5604c', '#c4523f', '#a83d31', '#f0a898'], BRN = ['#a57a54', '#946b49', '#6b4a35', '#d6b28c'];
  // うえから みた ザリガニ。あたまが うえ
  const cray = (x, y, s, r = 0, [a, b, d, hi] = RED) => at(x, y, s, `${line('M-7 -44C-14 -74 -20 -96 -6 -116M7 -44C14 -74 14 -96 24 -118', d, 2.8)}${line('M-5 -46L-9 -64M5 -46L9 -64', d, 2.5)}
    ${both(`${line('M18 -14L52 -22L72 -6M18 -2L56 -2L76 14M18 10L54 18L70 38M18 20L46 36L58 58', d, 5.5)}${line('M22 -30L46 -36L56 -56', d, 11)}<path d="M46 -54C36 -72 38 -96 54 -114C60 -104 60 -94 58 -84C62 -88 66 -96 72 -104C80 -88 78 -66 68 -54C62 -48 52 -48 46 -54Z" fill="${a}"/><path d="M68 -54C62 -48 52 -48 46 -54C44 -58 42 -62 41 -67C52 -58 66 -70 72 -104C80 -88 78 -66 68 -54Z" fill="${d}" opacity=".75"/>${line('M45 -74Q45 -88 52 -98', hi, 4)}<path d="M0 78L34 88C38 102 28 110 18 108L4 86Z" fill="${d}"/>`)}
    <path d="M-11 80C-16 98 -10 112 0 112S16 98 11 80Z" fill="${a}"/>${[5, 4, 3, 2, 1, 0].map(i => { const w = f1(22.5 - i * 1.7), t = f1(20.5 + i * 9.5); return `<path d="M${-w} ${t}Q0 ${t - 6} ${w} ${t}L${f1(w + 3)} ${t + 11}Q0 ${t + 19} ${f1(-w - 3)} ${t + 11}Z" fill="${i % 2 ? b : a}"/><path d="M${f1(w * .4)} ${t - 3}L${w} ${t}L${f1(w + 3)} ${t + 11}Q${f1(w * .7)} ${t + 15} ${f1(w * .4)} ${t + 15}Z" fill="${d}"/>`; }).join('')}
    <path d="M-26 20C-30 -8 -22 -36 0 -52C22 -36 30 -8 26 20Q0 32 -26 20Z" fill="${a}"/><path d="M6 -47C24 -34 30 -8 26 20Q14 26 2 26C18 6 18 -24 6 -47Z" fill="${d}" opacity=".75"/>${line('M-22 -4Q0 12 22 -4', d, 2.6)}${line('M-17 -16Q-14 -28 -6 -36', hi, 5)}
    ${[-14, 14].map(q => `<circle cx="${q}" cy="-38" r="5" fill="${INK}"/><circle cx="${q - 1.6}" cy="-39.8" r="1.7" fill="${WHITE}"/>`).join('')}`, r);
  // つながった おなか。(x, y) から むき h で、1つごとに t ずつ まがる
  const chain = (x, y, h, t, n, L, w, dw, a, b, d, fan) => {
    let out = [], R = Math.PI / 180;
    for (let i = 0; i < n; i++) {
      const h2 = h - t, x2 = x + L * Math.cos(h * R), y2 = y + L * Math.sin(h * R), w2 = w - dw, p = (X, Y, H, W) => `${f1(X - Math.sin(H * R) * W)} ${f1(Y + Math.cos(H * R) * W)}`, X3 = x2 + 3 * Math.cos(h2 * R), Y3 = y2 + 3 * Math.sin(h2 * R);
      out.unshift(`<path d="M${p(x, y, h, w)}L${p(X3, Y3, h2, w2 + 2)}L${p(X3, Y3, h2, -w2)}L${p(x, y, h, -w)}Z" fill="${i % 2 ? a : b}"/><path d="M${p(x, y, h, -w * .1)}L${p(X3, Y3, h2, -w2 * .1)}L${p(X3, Y3, h2, -w2 - 1)}L${p(x, y, h, -w)}Z" fill="${d}"/>`);
      x = x2; y = y2; h = h2; w = w2;
    }
    return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${h})">${fan}</g>${out.join('')}`;
  };
  // よこから みた ザリガニ。あたまが みぎ。t が まがりぐあい
  const claw = (c, e, hi) => `<path d="M60 -10C50 -26 60 -42 84 -44C100 -44 116 -38 126 -28C112 -26 102 -26 92 -22C104 -20 114 -16 120 -8C104 0 74 4 60 -10Z" fill="${c}"/><path d="M60 -10C74 4 104 0 120 -8C114 -16 104 -20 92 -22C86 -12 72 -10 58 -17Z" fill="${e}"/>${line('M70 -30Q82 -37 98 -36', hi, 4)}`;
  const side = (x, y, s, t, r = 0, [a, b, d, hi] = RED) => at(x, y, s, `<g transform="translate(-6 -16)">${line('M34 0L62 -14', d, 10)}${claw(b, d, hi)}</g>${line('M46 -14C80 -34 112 -46 142 -44M48 -12C84 -24 116 -30 146 -24', d, 2.8)}
    ${chain(-34, -5, 182, t, 6, 14, 20, 1.4, a, b, d, `<path d="M0 -10L30 -19Q40 -10 34 -3L0 0ZM0 10L30 19Q40 10 34 3L0 0Z" fill="${d}"/><path d="M0 -8L34 -9Q42 0 34 9L0 8Z" fill="${a}"/>${line('M4 0H32', d, 2)}`)}
    ${line('M-18 12L-8 34L-14 48M-2 14L8 36L4 50M14 12L26 34L24 50M26 8L44 30L44 48', d, 5.5)}
    <path d="M-44 -6C-40 -32 0 -40 38 -22L64 -18C58 -2 32 18 -4 18C-30 18 -44 10 -44 -6Z" fill="${a}"/><path d="M64 -18C58 -2 32 18 -4 18C-30 18 -44 10 -44 -6Q-42 -2 -38 2C-4 12 34 4 64 -18Z" fill="${d}" opacity=".8"/>${line('M4 -30Q-8 -8 2 16', d, 2.8)}${line('M-32 -14Q-24 -25 -8 -27', hi, 5)}<circle cx="42" cy="-20" r="6" fill="${INK}"/><circle cx="40.5" cy="-22" r="2" fill="${WHITE}"/>${line('M36 4L62 8', d, 10)}<g transform="translate(-4 14)">${claw(a, d, hi)}</g>`, r);
  // カニ（はさみ 2つ、あし 8ほん）
  const crab = (x, y, s) => at(x, y, s, `${both(`${line('M28 -4L50 -14L62 2M30 4L54 0L66 18M28 12L50 14L58 32M22 18L40 28L44 44', '#b0602f', 5.5)}${line('M26 -14L46 -30', '#b0602f', 9)}<path d="M38 -32C32 -48 40 -64 54 -68C54 -60 52 -54 54 -48C58 -54 62 -58 68 -60C72 -46 66 -32 54 -28C46 -26 40 -28 38 -32Z" fill="#e2955c"/><path d="M54 -28C46 -26 40 -28 38 -32C50 -34 60 -44 68 -60C72 -46 66 -32 54 -28Z" fill="#c4743f"/>`)}
    <path d="M-36 2C-36 -16 -20 -24 0 -24S36 -16 36 2C34 18 18 26 0 26S-34 18 -36 2Z" fill="#e2955c"/><path d="M36 2C34 18 18 26 0 26S-34 18 -36 2C-20 18 22 14 34 -8Q36 -4 36 2Z" fill="#c4743f"/>${line('M-24 -8Q-16 -17 -2 -18', '#f5c79c', 5)}${line('M-9 -22V-29M9 -22V-29', '#b0602f', 3)}<circle cx="-9" cy="-31" r="4.5" fill="${INK}"/><circle cx="9" cy="-31" r="4.5" fill="${INK}"/>`);
  const water = (h, y, c = '#8fc0c0') => `${bg(h, c)}<path d="M0 0H320V32Q230 48 150 36T0 44Z" fill="#aad5d2"/><path d="M0 ${y - 16}Q90 ${y - 28} 180 ${y - 18}T320 ${y - 24}V${h}H0Z" fill="#cdbb8e"/><path d="M0 ${y}Q90 ${y - 10} 180 ${y - 2}T320 ${y - 6}V${h}H0Z" fill="#dccb9f"/>`;

  add('crw-back', '320 276', 'おなかを まげて うしろへ さる くせ', `${water(276, 230)}${weed(304, 220, 80, -1)}${stone(286, 242, 18)}
    ${side(176, 58, .74, 5)}${line('M92 90Q100 118 126 110', '#e0a14f', 5)}<path d="M136 107L122 101L125 117Z" fill="#e0a14f"/>
    <g transform="translate(0 17)">${shadow(150, 218, 58, 6)}${side(140, 162, .78, 31, -4)}${line('M216 192H252M222 204H244M244 142H274', '#e4f4f2', 4)}${[[166, 208, 4], [178, 202, 3], [188, 210, 2.5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e4f4f2"/>`).join('')}
    ${arrow(18, 152, -90, 40, '#e0a14f', 12)}</g>
    ${tag(212, 114, 'おなかを まげる', null, null, 13)}${tag(160, 258, 'しっぽで うしろへ', null, null, 14)}`);

  add('crw-kanji', '320 220', 'かんじでは「蝲蛄」や「躄蟹」。「躄」は いざると よむ', `${bg(220, '#b98d62')}<path d="M0 52H320M0 118H320M0 182H320" stroke="#a87c52" stroke-width="2"/>
    <path d="M16 32L144 26L150 122L22 128Z" fill="#8f6640" opacity=".4"/><path d="M12 26L140 20L146 116L18 122Z" fill="#fdf8ea"/><path d="M12 26L16 25.800L22 121.800L18 122Z" fill="#e8dfc8"/>
    <path d="M170 26L306 30L302 128L166 124Z" fill="#8f6640" opacity=".4"/><path d="M172 20L308 24L304 122L168 118Z" fill="#fdf8ea"/><path d="M304 24L308 24L304 122L300 122Z" fill="#e8dfc8"/>
    <rect x="50" y="16" width="56" height="9" rx="3" fill="#4a5a63"/><rect x="50" y="16" width="56" height="3.500" rx="1.700" fill="#7d8f98"/><rect x="212" y="15" width="56" height="9" rx="3" fill="#4a5a63"/><rect x="212" y="15" width="56" height="3.500" rx="1.700" fill="#7d8f98"/>
    ${word(80, 92, '蝲蛄', 52)}${word(238, 92, '躄蟹', 52)}
    <path d="M22 146H78V200H22Z" fill="#8f6640" opacity=".5"/><rect x="18" y="140" width="56" height="54" rx="6" fill="#4a5258"/><rect x="23" y="145" width="46" height="44" rx="5" fill="#69747b"/><path d="M25 162Q46 154 67 162V184Q67 187 64 187H28Q25 187 25 184Z" fill="#25282b"/>
    <path d="M96 176L160 144" stroke="#8f6640" stroke-width="8" stroke-linecap="round" opacity=".4"/><path d="M100 170L166 136" stroke="#d9b27a" stroke-width="8" stroke-linecap="round"/><path d="M100 168L165 134.500" stroke="#efd3a3" stroke-width="2.500" stroke-linecap="round"/><path d="M103 164L107 172Q94 182 82 180Q90 176 92 172Q96 166 103 164Z" fill="${INK}"/>
    ${tag(212, 144, 'いざる', 212, 106, 13)}${tag(268, 144, 'カニ', 264, 106, 13)}${tag(212, 196, 'かんじも「いざる カニ」', null, null, 13)}`);

  const hokkaido = 'M36 104L30 96L36 86L28 78L38 72L44 60L52 44L56 16L66 10L78 30L94 48L112 58L134 52L128 66L140 72L118 80L98 100L74 82L54 84L48 92L58 100L52 110Z';
  add('crw-meiji', '320 236', 'めいじの ほん（1900ねん）の はこだての きろくに「ザリカニ」と でて くる', `${bg(236, '#a87c56')}<path d="M0 70H320M0 150H320" stroke="#96693f" stroke-width="2"/>
    <path d="M18 34H174V190H18Z" fill="#6f4c2e" opacity=".45"/><path d="M12 28H168V184H12Z" fill="#56707e"/><path d="M16 26Q54 18 90 28Q126 18 164 26V178Q126 170 90 180Q54 170 16 178Z" fill="#f4e8c8"/><path d="M90 28Q100 24 110 23V175Q100 176 90 180Q80 176 72 175V23Q82 24 90 28Z" fill="#dfcfa4"/>
    <path d="M28 38V160M40 36V150M52 36V162M64 38V140M152 38V160M120 38V156" stroke="#b3a27c" stroke-width="3" stroke-dasharray="7 4"/><rect x="125" y="38" width="22" height="98" rx="4" fill="#f2cf6b"/>${['ザ', 'リ', 'カ', 'ニ'].map((c, i) => word(136, 61 + i * 22, c, 19)).join('')}
    <g transform="translate(184 18) rotate(2)"><path d="M4 5H130V126H4Z" fill="#6f4c2e" opacity=".4"/><path d="M0 0H126V121H0Z" fill="#a9ccd6"/><path d="M42 0H84V121H42Z" fill="#b8d6de"/><path d="M4 121L10 112L18 116L30 113L34 121Z" fill="#cfd8b4"/><g transform="translate(-14 0) scale(.95)"><path d="${hokkaido}" fill="#6b9a62" transform="translate(2 3)"/><path d="${hokkaido}" fill="#93bd7f"/></g></g>
    ${tag(272, 122, 'はこだて', 218, 114, 13)}
    ${shadow(262, 182, 40, 8)}${cray(254, 178, .36, 78, BRN)}
    ${tag(160, 216, '1900ねんの ほんに「ザリカニ」', null, null, 14)}`);

  const shrimp = (x, y, s) => at(x, y, s, `${line('M38 -14C64 -38 96 -34 116 -44M38 -10C70 -22 96 -12 118 -18', '#c4824f', 2.2)}${line('M-6 12L2 30L10 34M6 12L16 28L24 30M18 8L30 22L38 22', '#c4824f', 3)}${line('M-34 12l3 12M-46 20l5 10M-55 32l9 6', '#c4824f', 4)}
    ${chain(-18, -4, 176, 15, 6, 13, 15, 1.6, '#f0b98c', '#e8a873', '#cf8c58', '<path d="M0 -5L26 -13Q32 -6 27 -1L27 1Q32 6 26 13L0 5Z" fill="#cf8c58"/>')}
    <path d="M-26 -8C-22 -24 8 -24 28 -14L48 -18L36 -6C28 8 4 16 -12 12C-24 10 -28 0 -26 -8Z" fill="#f0b98c"/><path d="M36 -6C28 8 4 16 -12 12C-24 10 -28 0 -26 -8C-10 4 18 2 36 -6Z" fill="#cf8c58"/>${line('M-14 -13Q-6 -18 8 -16', '#fbe0c4', 3.5)}<circle cx="27" cy="-9" r="4" fill="${INK}"/>`);
  add('crw-ebigani', '320 262', 'アメリカザリガニは おおくの ちほうで「エビガニ」と よばれる。エビの からだに カニの はさみ', `${water(262, 96)}${stone(20, 218, 14)}${stone(302, 104, 12)}${weed(300, 90, 56, -1)}
    ${shadow(80, 88, 44, 5)}${shrimp(82, 54, .82)}${shadow(236, 90, 40, 6)}${crab(236, 66, .72)}
    ${word(162, 72, '＋', 30, '#a8542f')}<path d="M150 116H172M150 126H172" stroke="#a8542f" stroke-width="5" stroke-linecap="round"/>
    ${tag(66, 108, 'エビ', null, null, 13)}${tag(236, 114, 'カニ', null, null, 13)}
    <ellipse cx="150" cy="190" rx="78" ry="16" fill="#2a2924" opacity=".12"/>${cray(150, 182, .62, 90)}
    ${tag(62, 146, 'エビの からだ', 110, 176, 12)}${tag(268, 146, 'カニの はさみ', 204, 150, 12)}
    ${tag(264, 200, 'エビガニ', null, null, 13)}${tag(160, 242, 'エビガニとも よぶ', null, null, 14)}`);

  add('crw-crab', '320 258', 'えいごの クレイフィッシュは ふるい フランスごの「カニの ちいさい もの」から', `${bg(258, '#e4d2a6')}<path d="M0 44Q60 34 130 48T320 40V0H0Z" fill="#cfe4e6"/><path d="M320 96C264 104 246 128 188 136S92 178 60 258H320Z" fill="#f4ead0"/><path d="M320 106C268 114 252 138 194 146S108 188 78 258H320Z" fill="#8fc0c0"/><path d="M320 140C280 150 262 172 210 182S140 214 122 258H320Z" fill="#7fb2b4"/>
    <g fill="#cdb884"><circle cx="24" cy="70" r="2"/><circle cx="150" cy="66" r="2"/><circle cx="40" cy="176" r="2"/><circle cx="292" cy="64" r="2"/><circle cx="18" cy="140" r="2"/></g>
    ${shadow(76, 124, 54, 8)}${crab(76, 98, 1)}${arrow(170, 92, 90, 26, '#e09d62', 9)}${shadow(212, 116, 26, 5)}${crab(212, 102, .46)}${arrow(216, 148, 180, 16, '#e09d62', 9)}
    ${cray(208, 186, .42, 84)}
    ${tag(76, 156, 'カニ', null, null, 13)}${tag(248, 48, 'ちいさい カニ', null, null, 13)}${tag(90, 194, 'クレイフィッシュ', 164, 188, 12)}
    ${tag(160, 240, 'もとは「ちいさい カニ」', null, null, 14)}`);

  const fish = (x, y, s) => at(x, y, s, `<path d="M-34 0C-48 -6 -58 -18 -64 -24C-60 -8 -60 8 -64 24C-58 18 -48 6 -34 0Z" fill="#4f7fa8"/><path d="M-6 -20C2 -34 18 -34 24 -28L18 -16ZM-4 18L-10 32L10 20Z" fill="#4f7fa8"/><path d="M-42 0C-26 -24 26 -32 50 0C26 30 -26 24 -42 0Z" fill="#7fabcd"/><path d="M50 0C26 30 -26 24 -42 0C-14 14 26 12 50 0Z" fill="#5f8fb8"/>${line('M22 -14Q14 0 22 14', '#4f7fa8', 2.5)}${line('M-14 -6q5 5 0 10M0 -8q5 6 0 12', '#5f8fb8', 2)}<circle cx="34" cy="-6" r="4.500" fill="${INK}"/><circle cx="32.500" cy="-7.500" r="1.500" fill="${WHITE}"/>`);
  add('crw-fish', '320 230', '16せいきに さかなの フィッシュに ひっぱられて いまの つづりに。ザリガニは さかなでは ない', `${water(230, 176)}${stone(122, 184, 16)}
    ${fish(76, 84, .98)}${arrow(178, 84, 90, 26, '#e0a14f', 10)}
    ${shadow(238, 164, 54, 6)}${cray(236, 130, .5, 88)}
    <circle cx="272" cy="50" r="27" fill="${WHITE}"/><circle cx="240" cy="86" r="3.500" fill="${WHITE}"/><circle cx="247" cy="76" r="5" fill="${WHITE}"/>${fish(275, 50, .36)}${line('M260 38L284 62M284 38L260 62', '#c9634e', 4.5)}
    ${tag(156, 56, '16せいき', null, null, 13)}${tag(78, 134, 'フィッシュ（さかな）', null, null, 12)}${tag(232, 184, 'クレイフィッシュ', null, null, 13)}${tag(160, 212, 'さかなじゃ ないのに', null, null, 14)}`);

  add('crw-crawfish', '320 236', 'アメリカの クローフィッシュは「しりごみする」と いう いみにも。うしろへ さがる うごきから', `${bg(236, '#cfe4e6')}${cloud(40, 34, .7)}<path d="M0 96Q50 82 170 94V236H0Z" fill="#a9cb8d"/><path d="M0 168Q70 158 170 168V236H0Z" fill="#d6b98c"/>
    <path d="M124 0H320V236H140C128 200 150 170 138 130S146 50 124 0Z" fill="#8fc0c0"/><path d="M124 0H320V26Q240 40 134 28Z" fill="#aad5d2"/><path d="M143 176Q230 160 320 170V236H140Q136 206 143 176Z" fill="#dccb9f"/>${weed(304, 168, 70, -1)}
    ${shadow(76, 188, 26, 4)}<g transform="rotate(-9 78 186)">${person(78, 188, 2.1, { top: '#6a98bd', bottom: '#5a5f70', mouth: 'M-1.600 -26.400Q0 -28 1.600 -26.400', arm: '<path d="M-6 -21L-11 -17L-8 -24M6 -21L11 -17L13 -24" stroke="#6a98bd" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="-8" cy="-25.500" r="1.900" fill="#f3cfae"/><circle cx="13" cy="-25.500" r="1.900" fill="#f3cfae"/>' })}</g>${drop(102, 100, 4, -20)}
    ${arrow(12, 152, -90, 24, '#e0a14f', 10)}
    ${shadow(232, 172, 52, 5)}${side(222, 120, .56, 24, -3)}${arrow(150, 86, -90, 30, '#e0a14f', 10)}
    ${tag(62, 74, 'しりごみ', null, null, 14)}${tag(236, 58, 'クローフィッシュ', null, null, 13)}${tag(160, 214, 'うしろへ さがる＝しりごみ', null, null, 14)}`);

  add('crw-look', '320 252', 'すいそうで まえへ あるく ときと うしろへ さがる ときの はやさを くらべる。たたかずに みるだけ', `${room(252, 200, '#f3e6d6', '#d8bd97')}
    <path d="M8 172H246V182H8Z" fill="#b98a5c"/><path d="M20 182H32V232H20ZM222 182H234V232H222Z" fill="#96693f"/>
    <path d="M18 34H236V172H18Z" fill="#dcebee"/><path d="M22 52H232V168H22Z" fill="#9fcbd0"/><path d="M22 52H232V60H22Z" fill="#c3e0e2"/><path d="M22 150Q80 142 130 148T232 146V168H22Z" fill="#dccb9f"/><path d="M18 34V172H236V34" fill="none" stroke="#c3d3d8" stroke-width="4"/><path d="M30 64V120" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" opacity=".7"/>${weed(212, 148, 50, -1)}${stone(44, 152, 13)}
    ${shadow(128, 150, 48, 4)}${side(120, 124, .52, 5)}
    ${arrow(214, 76, 90, 34, '#e09d62', 9)}${arrow(38, 76, -90, 34, '#6a98bd', 9)}
    ${shadow(284, 238, 24, 4)}${person(284, 238, 2.5, { top: '#e5b844', bottom: '#4f6f8c', long: true, hair: '#6b4a35' })}
    ${tag(156, 76, 'まえ', null, null, 13)}${tag(100, 76, 'うしろ', null, null, 13)}${tag(128, 18, 'どっちが はやい？', null, null, 14)}${tag(126, 214, 'たたかずに みるだけ', null, null, 13)}`);

  // ---------- あさがお ----------
  const V = '#6fae55', VD = '#4c8a4a', BL = '#5f8cc4', BD = '#4a72ab';
  const flower = (x, y, s, r = 0, seam = '') => at(x, y, s, `<circle r="31" fill="${BL}"/><path d="M27 -15A31 31 0 0 1 -20 24C4 26 24 10 27 -15Z" fill="${BD}"/>${seam}${[0, 72, 144, 216, 288].map(q => `<path transform="rotate(${q})" d="M-4.500 -8L0 -29L4.500 -8Z" fill="#e4ecf5"/>`).join('')}<circle r="10" fill="${WHITE}"/><circle r="5" fill="#f2dfa0"/>${line('M-22 -14Q-16 -23 -8 -25', '#a5c2e4', 4)}`, r);
  const lobed = (x, y, s, r = 0, a = '#62a578', b = '#4c8a62', v = '#a9d3a0') => at(x, y, s, `<path d="M0 20C-6 14 -16 18 -26 12C-32 4 -28 -4 -20 -8C-14 -10 -10 -8 -8 -8C-10 -18 -6 -30 0 -38C6 -30 10 -18 8 -8C10 -8 14 -10 20 -8C28 -4 32 4 26 12C16 18 6 14 0 20Z" fill="${a}"/><path d="M0 20C6 14 16 18 26 12C32 4 28 -4 20 -8C14 -10 10 -8 8 -8C10 -18 6 -30 0 -38Z" fill="${b}"/>${line('M0 18V-26M0 14L-20 2M0 14L20 2', v, 2.4)}`, r);
  // ふたば 1まい。つけねが (0,0)、さきが 2つに わかれる
  const coty = (x, y, s, r, a = '#7dbb80', b = '#5fa06a') => at(x, y, s, `<path d="M0 0C-6 -6 -24 -12 -24 -29C-24 -42 -8 -43 0 -30C8 -43 24 -42 24 -29C24 -12 6 -6 0 0Z" fill="${a}"/><path d="M0 0C6 -6 24 -12 24 -29C24 -42 8 -43 0 -30Z" fill="${b}"/>${line('M0 -2V-24M0 -12L-14 -28M0 -12L14 -28', '#b9ddac', 2)}`, r);
  // まるい はっぱ（マルバアサガオ）。つけねが (0,0)
  const round = (x, y, s, r) => at(x, y, s, `<path d="M0 0C-6 8 -26 8 -26 -8C-26 -24 -8 -34 0 -44C8 -34 26 -24 26 -8C26 8 6 8 0 0Z" fill="#62a578"/><path d="M0 0C6 8 26 8 26 -8C26 -24 8 -34 0 -44Z" fill="#4c8a62"/>${line('M0 0V-32M0 -4L-16 -14M0 -4L16 -14', '#a9d3a0', 2)}`, r);
  const seed = (x, y, s, r = 0) => at(x, y, s, `<path d="M-16 14C-22 -4 -8 -22 8 -20C20 -16 22 4 14 14C6 20 -8 20 -16 14Z" fill="#4f453f"/><path d="M14 14C6 20 -8 20 -16 14C-18 8 -18 4 -17 0C-6 10 10 4 12 -18C22 -12 21 6 14 14Z" fill="#38302c"/>${line('M-9 -4Q-6 -12 2 -14', '#8d7f76', 4)}`, r);
  // きった み。n へや、ひとへやに 2つ
  const fruit = (x, y, r, n) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#b98f5c"/><circle cx="${x}" cy="${y}" r="${f1(r * .86)}" fill="#ecdcb4"/><path d="M${x + r * .6} ${y - r * .62}A${f1(r * .86)} ${f1(r * .86)} 0 0 1 ${x - r * .55} ${y + r * .66}A${r} ${r} 0 0 0 ${x + r * .6} ${y - r * .62}Z" fill="#dcc896"/>${[...Array(n)].map((_, i) => `<g transform="translate(${x} ${y}) rotate(${360 / n * i})"><path d="M0 0V${f1(-r * .88)}" stroke="#b98f5c" stroke-width="${f1(r * .09)}"/></g>`).join('')}${[...Array(n)].map((_, i) => `<g transform="translate(${x} ${y}) rotate(${360 / n * (i + .5)}) scale(${f1(r / 28 * 100) / 100})">${[-1, 1].map(q => { const p = n === 3 ? [6.5, -14.5, 5.2, 6.8] : [5, -16, 4.2, 5.6]; return `<ellipse cx="${q * p[0]}" cy="${p[1]}" rx="${p[2]}" ry="${p[3]}" fill="#4f453f"/><path d="M${q * p[0] - 2} ${p[1] - 2}q1 -2.500 2.500 -2.500" stroke="#8d7f76" stroke-width="1.300" fill="none" stroke-linecap="round"/>`; }).join('')}</g>`).join('')}`;
  const pot = (x, y, s) => at(x, y, s, `<path d="M-42 6H42L34 50H-34Z" fill="#c9764e"/><path d="M18 6H42L34 50H14Z" fill="#a65a38"/><rect x="-47" width="94" height="13" rx="4" fill="#d98a60"/><path d="M18 0H43Q47 0 47 4V9Q47 13 43 13H18Z" fill="#b8683f"/>`);
  const garden = (h, y) => `${bg(h, '#cfe4e6')}<path d="M0 ${y - 40}Q90 ${y - 54} 180 ${y - 44}T320 ${y - 50}V${h}H0Z" fill="#a9cb8d"/><path d="M0 ${y}H320V${h}H0Z" fill="#d6b98c"/><path d="M0 ${y}H320V${y + 5}H0Z" fill="#e6cda4"/>`;
  // つるの らせん（まえは みぎあがり）。[うしろ, まえ]
  const helix = (cx, y0, y1, R, turns) => { const n = turns * 16, out = [[], []]; let last = -1; for (let i = 0; i <= n; i++) { const t = i / 16 * 2 * Math.PI, k = Math.cos(t + .01) > 0 ? 1 : 0, p = `${f1(cx + R * Math.sin(t))} ${f1(y0 + (y1 - y0) * i / n)}`; if (k !== last) { if (last >= 0) out[last].push(`L${p}`); out[k].push(`M${p}`); last = k; } else out[k].push(`L${p}`); } return out.map(a => a.join('')); };
  const stake = (x, y0, y1, w, R, turns, vw, a = V, b = VD) => { const [q, f] = helix(x, y0, y1, R, turns); return `${line(q, b, vw - 1)}<rect x="${x - w / 2}" y="${y1 - 18}" width="${w}" height="${y0 - y1 + 22}" rx="${f1(w * .35)}" fill="#c99a62"/><path d="M${x + w * .1} ${y1 - 18}h${w * .15}q${w * .25} 0 ${w * .25} ${w * .3}V${y0 + 4}h${-w * .4}Z" fill="#a87a45"/>${line(f, a, vw)}`; };

  add('asa-k-family', '320 256', 'あさがおは ヒルガオかの、つるで のびる いちねんそう（1ねんで いっしょうを おえる くさ）', `${bg(256, '#cfe4e6')}${cloud(272, 34, .7)}<path d="M0 132Q90 118 180 128T320 122V256H0Z" fill="#a9cb8d"/><path d="M0 166H320V256H0Z" fill="#b58a62"/><path d="M0 166H320V171H0Z" fill="#cba47c"/>
    ${stake(86, 168, 30, 9, 11, 4, 6)}${line('M96 140L122 146M76 104L52 104M96 72L118 70M76 38L58 42', '#5f9f57', 3.5)}${lobed(132, 148, .66, 86)}${lobed(44, 106, .7, -84)}${flower(126, 66, .86)}${flower(48, 48, .74)}
    ${tag(236, 66, 'ヒルガオか', 148, 66, 14)}${tag(236, 108, 'つるで のびる', 97, 112, 14)}
    <ellipse cx="62" cy="206" rx="34" ry="24" fill="#cfa77e"/><ellipse cx="160" cy="206" rx="34" ry="24" fill="#cfa77e"/><ellipse cx="258" cy="206" rx="34" ry="24" fill="#cfa77e"/>
    ${seed(62, 206, .7)}${line('M160 226V206', V, 4)}${flower(160, 200, .56)}${line('M258 226C250 212 262 206 254 194', '#8a6449', 3.5)}${lobed(244, 210, .34, -110, '#b98f5c', '#96703f', '#d6b98c')}<circle cx="256" cy="194" r="7.500" fill="#b98f5c"/><path d="M256 186.500A7.500 7.500 0 0 1 256 201.500Q260 194 256 186.500Z" fill="#96703f"/>${next(108, 206, '#fff3dc')}${next(206, 206, '#fff3dc')}
    ${tag(240, 150, 'いちねんそう', null, null, 14)}${tag(160, 242, '1ねんで いっしょう', null, null, 13)}`);

  const geo = l => 'M' + l.map(([a, b]) => `${f1((a - 55) * 1.28)} ${f1(14 + (68 - b) * 1.72)}`).join('L') + 'Z';
  const ASIA = geo([[55, 80], [190, 80], [190, 66], [178, 62], [164, 60], [162, 52], [156, 51], [156, 60], [143, 59], [136, 54], [141, 48], [130, 42], [129, 36], [126, 35], [125, 39], [121, 39], [119, 37], [122, 36], [121, 30], [118, 24], [110, 21], [106, 20], [109, 13], [105, 9], [101, 13], [103, 2], [100, 6], [98, 14], [94, 17], [90, 22], [87, 21], [80, 14], [78, 8], [74, 15], [72, 21], [67, 25], [55, 26]]);
  const LANDS = ASIA + geo([[130, 31], [131, 34], [136, 36], [140, 41], [142, 45], [145, 43], [141, 41], [141, 36], [136, 34]]) + geo([[95, 5], [104, -5], [106, -6], [100, 1]]) + geo([[109, 1], [117, 7], [118, 0], [114, -4], [110, -3]]) + geo([[132, -1], [141, -3], [150, -10], [140, -8]]) + geo([[114, -22], [122, -17], [130, -12], [136, -12], [140, -17], [143, -11], [147, -19], [153, -27], [150, -37], [144, -39], [138, -34], [130, -31], [115, -34]]);
  const AMER = geo([[192, 80], [193, 66], [195, 60], [203, 58], [212, 60], [222, 59], [230, 53], [236, 48], [236, 40], [242, 33], [247, 26], [250, 23], [248, 28], [246, 31], [248, 31], [254, 22], [256, 19], [264, 16], [271, 13], [276, 8], [282, 8], [285, 11], [296, 10], [308, 4], [310, -50], [287, -50], [289, -18], [279, -6], [282, 5], [277, 9], [275, 15], [271, 16], [272, 21], [269, 21], [265, 18], [262, 22], [263, 28], [270, 30], [278, 25], [279, 31], [284, 36], [290, 42], [300, 46], [310, 50], [310, 80]]);
  add('asa-k-origin', '320 226', 'あさがおは、ながい あいだ アジアの しょくぶつと されて きたが、いまは メキシコなど ちゅうおうアメリカが ふるさとと かんがえられて いる', `${bg(226, '#a9ccd6')}<path d="M0 60H320M0 130H320M107 0V226M213 0V226" stroke="#bcd9e0" stroke-width="2"/><path transform="translate(1.500 3)" d="${LANDS}${AMER}" fill="#7f9a78"/><path d="${LANDS}${AMER}" fill="#cbd3a4"/>
    <ellipse cx="62" cy="82" rx="38" ry="19" transform="rotate(8 62 82)" fill="#e5b844" opacity=".45"/><circle cx="62" cy="80" r="13" fill="#e5b844"/>${word(62, 86, '？', 17)}
    <ellipse cx="265" cy="98" rx="20" ry="9" transform="rotate(32 265 98)" fill="#c9634e" opacity=".5"/><path d="M262 96C250 80 242 74 242 62A20 20 0 0 1 282 62C282 74 274 80 262 96Z" fill="#c9634e"/>${flower(262, 62, .5)}
    <circle cx="288" cy="42" r="10" fill="#4f9166"/>${line('M283 42L287 46L294 38', WHITE, 3)}
    ${tag(196, 88, 'メキシコ', 256, 93, 13)}${tag(242, 142, 'ちゅうおうアメリカ', null, null, 14)}${tag(88, 128, 'アジア（むかしの せつ）', null, null, 12)}
    ${T(168, 214, 'あさがおの ふるさとは？', 14)}`);

  const soil = (h, y) => `${bg(h, '#a37a56')}<path d="M0 0H320V${y}H0Z" fill="#cfe4e6"/><path d="M0 ${y}Q80 ${y - 6} 160 ${y}T320 ${y - 2}V${y + 14}H0Z" fill="#8f6947"/><g fill="#8f6947"><ellipse cx="28" cy="${h - 40}" rx="9" ry="5"/><ellipse cx="292" cy="${h - 74}" rx="7" ry="4"/><ellipse cx="250" cy="${h - 16}" rx="10" ry="5"/><ellipse cx="60" cy="${y + 34}" rx="6" ry="3.500"/></g><g fill="#c09a74"><circle cx="40" cy="${y + 60}" r="3"/><circle cx="270" cy="${y + 34}" r="3"/><circle cx="90" cy="${h - 16}" r="3"/></g>`;
  add('asa-k-seedcoat', '320 230', 'あさがおの たねの かわは かたく、みずを すいにくい。そのまま まくと そろって めが でない', `${soil(230, 46)}<path d="M262 6H312V22H262Z" fill="#6f9fc0"/><path d="M262 12L240 24L244 30L264 20Z" fill="#5c8aac"/><path d="M233 20L247 34L243 37L229 23Z" fill="#8bb4d0"/>${drop(226, 34, 3)}${drop(214, 40, 3)}${drop(236, 42, 3)}
    <ellipse cx="136" cy="128" rx="80" ry="72" fill="#7d5a3c"/>${seed(134, 126, 3)}
    ${line('M66 78L88 92Q94 98 84 100L62 104M204 80L188 96Q184 104 194 104L216 106M212 146L196 148Q190 152 198 158L212 170', '#a9d3ea', 4)}${drop(60, 74, 6, -50, '#8dc3e0')}${drop(209, 74, 6, 45, '#8dc3e0')}${drop(220, 146, 6, 90, '#8dc3e0')}${drop(130, 60, 5, 0, '#8dc3e0')}${drop(56, 106, 4, 80, '#8dc3e0')}${drop(222, 107, 4, -80, '#8dc3e0')}
    ${tag(258, 78, 'かたい かわ', 172, 92, 13)}${tag(160, 212, 'みずを すいにくい', null, null, 14)}`);

  add('asa-k-mekiri', '320 230', 'たねの かわに すこし きずを つける「めきり」を する。めが でる「へそ」には きずを つけない', `${bg(230, '#d8bd97')}<path d="M0 58H320M0 134H320M0 198H320" stroke="#c9a97e" stroke-width="2"/>
    <ellipse cx="106" cy="124" rx="92" ry="88" fill="#b8976c" opacity=".6"/><ellipse cx="102" cy="116" rx="92" ry="88" fill="#eef2f0"/><ellipse cx="102" cy="116" rx="76" ry="72" fill="#dbe4e2"/>
    <path d="M64 170C40 130 52 62 100 52C146 50 164 92 150 132C142 158 118 172 96 178C84 182 70 180 64 170Z" fill="#4f453f"/><path d="M150 132C142 158 118 172 96 178C84 182 70 180 64 170C58 160 55 150 53 140C90 160 140 132 134 64C158 78 160 106 150 132Z" fill="#38302c"/>${line('M66 104Q74 78 94 68', '#8d7f76', 9)}
    <path d="M118 54Q134 58 145 72Q134 73 118 54Z" fill="#f0e2b0"/><path d="M118 54Q134 58 145 72" stroke="#c9634e" stroke-width="3" fill="none"/>
    <ellipse cx="78" cy="166" rx="10" ry="7" transform="rotate(20 78 166)" fill="#a58f7c"/><path d="M72 168q6 -5 12 -1" stroke="#6b5a4c" stroke-width="2" fill="none"/><circle cx="78" cy="166" r="17" fill="none" stroke="#6fae55" stroke-width="3.500"/>
    ${tag(236, 44, 'ここに すこし きず', 137, 63, 13)}${tag(238, 146, 'へそ（めが でる）', 84, 166, 13)}${cross(193, 176, 11)}${tag(262, 176, 'きずを つけない', null, null, 12)}${tag(268, 90, 'めきり', null, null, 14)}`);

  add('asa-k-cotyledon', '320 230', 'たねの なかには もう ちいさな めが あり、めの つけねの りょうよこに ハートの かたちの ちいさな は（ふたば）が ついて いる', `${soil(230, 156)}
    <circle cx="86" cy="100" r="78" fill="${WHITE}"/><circle cx="86" cy="100" r="73" fill="#e9dcb8"/><ellipse cx="88" cy="106" rx="50" ry="58" fill="#38302c"/><ellipse cx="86" cy="104" rx="50" ry="58" fill="#4f453f"/><ellipse cx="86" cy="104" rx="42" ry="50" fill="#f0e6c4"/><path d="M128 104A42 50 0 0 1 64 146.500C100 146 118 124 118 72Q128 86 128 104Z" fill="#dfd0a2"/>
    ${line('M86 144V116', '#a9cf8f', 9)}${coty(84, 120, .94, -34, '#b7d99b', '#9cc684')}${coty(88, 120, .94, 34, '#a9cf8f', '#8cba78')}<path d="M86 118Q79 109 86 101Q93 109 86 118Z" fill="#6bab78"/>
    ${next(176, 100)}
    ${line('M244 151V104', '#8fbf6e', 8)}<path d="M228 158Q244 148 260 158Z" fill="#8f6947"/>${coty(242, 106, 1.3, -52)}${coty(246, 106, 1.3, 52)}<path d="M244 108Q237 98 244 89Q251 98 244 108Z" fill="#4c8a62"/>
    ${tag(172, 26, 'ちいさな め', 88, 110, 13)}${tag(86, 198, 'たねの なか', null, null, 14)}${tag(232, 198, 'ふたば（ハートがた）', null, null, 13)}`);

  add('asa-k-trueleaf', '320 250', 'ふたばの あとに でる は（ほんば）は、みっつに わかれる。ふたばとは かたちが ちがう', `${garden(250, 184)}${cloud(44, 34, .8)}${cloud(286, 60, .6)}
    ${shadow(150, 230, 48, 6, .2)}${line('M150 182V130C150 100 156 84 154 62', V, 6)}${line('M151 122L108 92M155 88L204 74', '#5f9f57', 4)}${lobed(98, 74, 1.2, -44)}${lobed(212, 62, 1.25, 38)}<path d="M154 66Q146 54 155 42Q163 54 154 66Z" fill="#7dbb80"/>
    ${coty(148, 150, .95, -78)}${coty(152, 150, .95, 78)}${pot(150, 178, 1.05)}
    ${tag(272, 112, 'ほんば', 226, 66, 14)}${tag(252, 136, 'みっつに わかれる', null, null, 13)}${tag(48, 138, 'ふたば', 122, 144, 14)}${tag(262, 210, 'かたちが ちがう', null, null, 13)}`);

  add('asa-k-vine', '320 250', 'くきは つるに なって、しちゅうに まきつきながら のぼる', `${bg(250, '#cfe4e6')}${cloud(56, 46, 1)}${sun(276, 38, 15)}<path d="M0 150Q60 126 140 140T320 128V250H0Z" fill="#a9cb8d"/><path d="M0 196Q100 180 200 190T320 184V250H0Z" fill="#8fb878"/>
    ${stake(150, 254, 54, 17, 21, 4, 11)}${line('M150 54Q172 40 162 22Q158 12 148 14', V, 8)}${line('M170 204L212 200M130 146L92 140M171 104L204 96', '#5f9f57', 5)}${lobed(232, 200, 1.05, 82)}${lobed(74, 136, 1.05, -76)}${lobed(220, 90, .9, 70)}
    ${arrow(104, 56, 0, 38, '#e09d62', 11)}
    ${tag(262, 142, 'つる', 171, 152, 14)}${tag(56, 200, 'しちゅう', 151, 178, 14)}${tag(60, 98, 'のぼる', null, null, 14)}`);

  // しぼんだ はな
  const wilt = (x, y, s, r = 0) => at(x, y, s, `<path d="M-7 26C-20 4 -20 -14 -10 -26C-6 -18 -2 -24 2 -28C6 -20 12 -22 14 -16C20 -4 16 12 7 26Z" fill="#8d86b8"/><path d="M4 -24C6 -20 12 -22 14 -16C20 -4 16 12 7 26H0C10 6 10 -8 4 -24Z" fill="#6f6899"/>${line('M-10 -16Q-12 4 -3 22M0 -18Q-2 2 2 22', '#b5afd4', 2.5)}<path d="M-9 38V24C-14 16 -12 10 -10 6C-6 12 -3 16 0 18C3 16 6 12 10 6C12 10 14 16 9 24V38Z" fill="#5f9f57"/>`, r);
  const plantDay = (x, fl) => `${shadow(x, 176, 40, 5, .2)}${stake(x, 146, 66, 8, 9, 2.5, 5.5)}${line(`M${x + 9} 118L${x + 30} 122M${x - 9} 100L${x - 32} 108`, '#5f9f57', 3.5)}${lobed(x + 38, 124, .6, 84)}${lobed(x - 40, 112, .6, -80)}${pot(x, 140, .72)}${fl}`;
  add('asa-k-oneday', '320 236', 'あさがおは あさ さいて、ごぜんちゅうには しぼむ「いちにちばな」', `<path d="M0 0H160V236H0Z" fill="#f7dcb8"/><path d="M160 0H320V236H160Z" fill="#b5d9ea"/>${sun(20, 104, 15)}${sun(286, 26, 15)}${cloud(196, 30, .5)}
    <path d="M0 112Q80 100 160 108V236H0Z" fill="#a8c088"/><path d="M160 108Q240 100 320 106V236H160Z" fill="#a9cb8d"/><path d="M0 158H320V236H0Z" fill="#d6b98c"/><path d="M158.500 0h3V236h-3Z" fill="${WHITE}"/>
    ${plantDay(80, flower(80, 62, 1.18))}${plantDay(240, `${line('M240 66Q248 54 262 58', V, 4)}${wilt(270, 82, .8, 160)}`)}${next(158, 80)}
    ${tag(80, 196, 'あさ', null, null, 14)}${tag(240, 196, 'おひる', null, null, 14)}${tag(160, 220, 'いちにちばな', null, null, 13)}`);

  // たてに きった はな。めしべ 1ぽん、おしべ 5ほん
  const cut = (x, y, s, more = '') => at(x, y, s, `<path d="M-5 78Q-4 96 -10 112" stroke="#5f9f57" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-66 -40C-40 -62 40 -62 66 -40C34 -22 16 16 11 66H-11C-16 16 -34 -22 -66 -40Z" fill="#86aadb"/><path d="M-66 -40C-40 -62 40 -62 66 -40C54 -33 44 -24 36 -12C24 -26 -24 -26 -36 -12C-44 -24 -54 -33 -66 -40Z" fill="${BL}"/><path d="M-20 14C-10 6 10 6 20 14C15 30 12 48 11 66H-11C-12 48 -15 30 -20 14Z" fill="#f3f5f4"/><path d="M-3 -54H3L7 10H-7Z" fill="#dbe6f3" opacity=".7"/>${line('M-66 -40C-34 -22 -16 16 -11 66M66 -40C34 -22 16 16 11 66', BD, 5)}
    ${line('M-3 62C-12 44 -16 30 -17 10M3 62C12 44 16 32 18 14M-2 62C-6 40 -9 24 -9 -2M2 62C6 40 9 26 10 2M-1 62C-3 44 -4 34 -4 22', '#efe3b8', 2.6)}${line('M0 62V-16', '#a9cf8f', 4)}<circle cy="-18" r="6.500" fill="#e8f0d2"/><circle cx="-1.500" cy="-20" r="2.500" fill="${WHITE}"/>${[[-17, 6], [18, 10], [-9, -5], [10, -1], [-4, 19]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="3.600" ry="6" fill="#e5b844"/><ellipse cx="${a - 1}" cy="${b - 1}" rx="1.400" ry="3.500" fill="#f7dd8c"/>`).join('')}
    <path d="M-15 76C-20 62 -18 48 -14 42C-10 54 -8 60 -7 64H7C8 60 10 54 14 42C18 48 20 62 15 76Q0 88 -15 76Z" fill="#5f9f57"/><path d="M14 42C18 48 20 62 15 76Q8 82 0 82C8 74 11 60 14 42Z" fill="#4c8a4a"/><ellipse cy="67" rx="6" ry="7" fill="#c5dda0"/>${more}`);
  add('asa-k-flower', '320 240', 'じょうごの かたちの はなは、5まいの はなびらが くっついて できた もの。まんなかに めしべが 1ぽん、まわりに おしべが 5ほんくらい', `${bg(240, '#dfe9d2')}<path d="M0 0H320V240H0Z" fill="#cfe0bd"/>${lobed(18, 188, 1.500, -30, '#b3cfa0', '#a5c393', '#c6dcb4')}${lobed(150, 24, 1.200, 20, '#b3cfa0', '#a5c393', '#c6dcb4')}${lobed(306, 206, 1.500, 40, '#b3cfa0', '#a5c393', '#c6dcb4')}
    ${flower(80, 104, 2.15, 0, line([36, 108, 180, 252, 324].map(q => { const a = (q - 90) * Math.PI / 180; return `M${f1(9 * Math.cos(a))} ${f1(9 * Math.sin(a))}L${f1(31 * Math.cos(a))} ${f1(31 * Math.sin(a))}`; }).join(''), '#355a8f', 1.3))}
    ${cut(222, 104, .98)}
    ${tag(160, 214, '5まいが くっついて いる', 109, 144, 13)}${tag(282, 28, 'めしべ', 222, 86, 13)}${tag(284, 146, 'おしべ', 240, 114, 13)}`);

  add('asa-k-selfpollen', '320 260', 'あさがおは、ひとつの はなの なかで、おしべの かふんが めしべに ついて たねが できる「じかじゅふん」', `${bg(260, '#f5e2c4')}<path d="M0 176Q90 158 180 170T320 162V260H0Z" fill="#a9cb8d"/>${lobed(28, 206, 1, -40)}${lobed(166, 228, .8, 60)}
    ${cut(104, 104, 1.5, `<g fill="#e5a92f">${[[-12, -14], [-9, -18], [-13, -9], [8, -10], [10, -14], [-6, -24], [5, -22], [0, -24.500]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.700"/>`).join('')}</g>`)}
    ${line('M74 92Q72 68 88 66', '#c9634e', 4)}<path d="M98 69L85 58L85 75Z" fill="#c9634e"/>
    ${tag(240, 32, 'めしべ', 110, 74, 13)}${tag(250, 92, 'おしべの かふん', 121, 101, 13)}
    ${arrow(246, 142, 180, 18, '#e09d62', 9)}${fruit(246, 178, 28, 3)}
    ${tag(246, 224, 'たねが できる', null, null, 13)}${tag(82, 244, 'おなじ はなの なか', null, null, 13)}`);

  add('asa-k-six', '320 230', 'みの ふくろは みっつの へやに わかれ、ひとへやに たねが ふたつずつ。ぜんぶで 6こ。まれに 4へやで 8こ', `${bg(230, '#c99f74')}<path d="M0 50H320M0 120H320M0 190H320" stroke="#b98d62" stroke-width="2"/>${lobed(170, 40, 1, 24)}${lobed(26, 176, .9, -120)}${lobed(302, 172, .8, 110)}
    ${shadow(98, 108, 74, 72, .16)}${fruit(94, 100, 74, 3)}${shadow(249, 118, 49, 47, .16)}${fruit(246, 112, 48, 4)}
    ${tag(92, 204, '3へや × 2こ ＝ 6こ', null, null, 13)}${tag(246, 188, 'まれに 4へやで 8こ', null, null, 12)}`);

  add('asa-k-noeat', '320 230', 'あさがおの たねには ファルビチンと いう せいぶんが あり、まちがって たべると ふくつうや げりを おこす。たねは たべない', `${room(230, 168)}<path d="M20 20H84V74H20Z" fill="#cfe4e6"/><path d="M20 47H84M52 20V74" stroke="${WHITE}" stroke-width="4"/>
    <path d="M12 132H166V142H12Z" fill="#c9976a"/><path d="M24 142H34V206H24ZM144 142H154V206H144Z" fill="#a87a50"/><path d="M12 132H166V135H12Z" fill="#ddb48a"/>
    <path d="M42 112H136Q130 132 110 132H68Q48 132 42 112Z" fill="#6a98bd"/><path d="M110 112H136Q130 132 110 132H100Q110 126 110 112Z" fill="#4f7fa8"/><ellipse cx="89" cy="112" rx="47" ry="9" fill="#cde2e8"/>${[[66, 108, 10], [82, 104, -30], [100, 104, 40], [114, 109, 0], [90, 113, 70], [76, 113, 120], [104, 114, 20]].map(([x, y, r]) => seed(x, y, .42, r)).join('')}
    ${cross(126, 90, 15)}
    ${shadow(238, 194, 34, 5)}<g transform="rotate(5 238 190)">${person(238, 194, 2.7, { top: '#e5b844', bottom: '#4f6f8c', mouth: 'M-2 -26.200Q0 -28.200 2 -26.200', arm: ' ' })}<g transform="translate(238 194) scale(2.700)">${line('M-6 -21L-9 -16L-3 -15M6 -21L9 -16L3 -15', '#cf9f2e', 3.4)}<circle cx="-2" cy="-15" r="2" fill="#f3cfae"/><circle cx="2" cy="-15" r="2" fill="#f3cfae"/>${line('M-4.600 -32L-2.200 -33M4.600 -32L2.200 -33', '#5a4334', .9)}</g></g>${drop(278, 98, 5, -10)}${line('M196 140l-9 5l7 5l-9 5M282 142l9 5l-7 5l9 5', '#c9634e', 3.5)}
    ${tag(88, 178, 'ファルビチン', 80, 113, 13)}${tag(62, 88, 'たべない', null, null, 14)}${tag(232, 214, 'おなかが いたく なる', null, null, 13)}`);

  const dry = (x, y, s, r = 0) => at(x, y, s, `<path d="M-6 -24L-26 -34L-19 -14L-30 -2L-12 -4ZM6 -24L26 -34L19 -14L30 -2L12 -4Z" fill="#a8814f"/><circle r="21" fill="#c79d66"/><path d="M12 -17.200A21 21 0 0 1 -14 15.600C4 14 14 2 12 -17.200Z" fill="#a67c49"/>${line('M0 -20Q-13 0 -3 20M0 -20Q15 -2 9 18', '#8a6438', 2)}${line('M-13 -7Q-10 -13 -5 -15', '#e6c795', 3.5)}<path d="M-9 -18Q0 -26 9 -18Q0 -12 -9 -18Z" fill="#8a6438"/>`, r);
  add('asa-k-look', '320 252', 'はなが おわって ちゃいろく かれた みを そとから みる。へやの かずと たねの かずを よそうしてから かぞえる。たねは くちに いれない', `${bg(252, '#e9d9bd')}${cloud(150, 28, .7)}<path d="M0 130Q90 114 180 124T320 118V252H0Z" fill="#cdb878"/><path d="M0 186H320V252H0Z" fill="#c9a478"/>
    ${shadow(66, 224, 42, 6, .2)}${stake(66, 182, 26, 9, 11, 4, 5, '#a8814f', '#7d5a36')}${line('M76 122Q96 118 104 98M56 86Q38 82 32 62M76 58Q96 52 104 40', '#8a6438', 3.5)}${lobed(96, 152, .55, 130, '#b98f5c', '#96703f', '#d6b98c')}${lobed(36, 136, .55, -130, '#b98f5c', '#96703f', '#d6b98c')}${line('M76 146L90 146M56 128L44 130', '#8a6438', 3)}
    ${dry(108, 112, .95)}${dry(32, 84, .62)}${dry(106, 48, .62)}${pot(66, 178, .84)}
    ${shadow(220, 224, 32, 5)}${person(220, 224, 2.7, { top: '#6a98bd', bottom: '#8a7a69', arm: '<path d="M6 -21.500L8.600 -13.500" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><path d="M-6 -21L-13 -20L-19 -24" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M-20 -24.500L-26 -31" stroke="#8a6449" stroke-width="2" stroke-linecap="round"/><circle cx="-20" cy="-24.500" r="2" fill="#f3cfae"/>' })}
    <circle cx="137" cy="126" r="27" fill="${WHITE}" opacity=".35"/>${dry(134, 126, 1.05)}<circle cx="137" cy="126" r="27" fill="none" stroke="#5f7683" stroke-width="5"/>
    <circle cx="248" cy="92" r="4" fill="${WHITE}"/><circle cx="254" cy="78" r="6" fill="${WHITE}"/>
    ${tag(250, 34, 'へやは いくつ？', null, null, 13)}${tag(250, 58, 'たねは いくつ？', null, null, 13)}${tag(148, 238, 'くちに いれない', null, null, 13)}`);

  // ---------- つるの さき ----------
  const ring = (x, y, rx, ry, c = WHITE) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${c}" stroke-width="3" stroke-dasharray="6 5"/>`;
  add('mg-tip-circle', '320 250', 'まきつくまえのつるのさきは、よこにまがって、くうちゅうでわをかくように、ゆっくりまわる', `${room(250, 196, '#d9e6dd', '#d8bd97')}<path d="M206 26H306V150H206Z" fill="${WHITE}"/><path d="M212 32H300V144H212Z" fill="#bfe0ea"/><path d="M212 116Q250 104 300 112V144H212Z" fill="#a9cb8d"/><path d="M254 32h4V144h-4Z" fill="${WHITE}"/>
    ${shadow(134, 234, 50, 6, .2)}${line('M134 190C132 160 140 140 134 104C132 92 124 88 112 84Q98 80 88 72M134 104C132 90 126 74 120 62', V, 5.5, ' opacity=".32"')}
    ${ring(134, 76, 62, 19)}${line('M134 190C132 160 140 140 134 104C132 84 150 78 172 78Q186 78 194 74', V, 7)}<path d="M190 76Q198 64 208 66Q204 78 190 78Z" fill="#8cc66e"/>
    ${line('M100 103Q124 112 150 107', '#c97f3e', 4.5)}<path d="M163 104L147 98L150 115Z" fill="#c97f3e"/>
    ${line('M136 160L166 150M136 146L104 142', '#5f9f57', 4)}${lobed(178, 146, .82, 72)}${lobed(90, 138, .82, -70)}${pot(134, 184, 1)}
    ${tag(116, 26, 'さきが ぐるっと わを かく', null, null, 13)}${tag(250, 176, 'ゆっくり まわる', null, null, 13)}`);

  add('mg-tip-wider', '320 256', 'つるがのびるほど、さきがかくわは、おおきくなる', `${garden(256, 200)}${cloud(40, 40, .7)}
    ${shadow(66, 240, 38, 5, .2)}${shadow(226, 240, 38, 5, .2)}
    ${ring(66, 142, 28, 9)}${line('M66 206C64 186 70 172 66 156C66 146 78 143 92 142', V, 6)}<path d="M89 144Q94 134 103 134Q101 144 89 145Z" fill="#8cc66e"/>${line('M67 184L46 176', '#5f9f57', 3.5)}${lobed(38, 172, .56, -70)}${pot(66, 200, .76)}
    ${line('M54 156Q64 160 74 157', '#c97f3e', 3.5)}<path d="M84 154L72 150L74 163Z" fill="#c97f3e"/>
    ${ring(226, 66, 80, 22)}${line('M226 206C222 176 234 150 226 116C222 88 236 72 262 70Q286 70 302 64', V, 6.5)}<path d="M298 66Q300 54 312 52Q312 64 299 68Z" fill="#8cc66e"/>${line('M226 182L252 178M230 150L202 140M228 130L252 126', '#5f9f57', 4)}${lobed(262, 176, .64, 82)}${lobed(192, 136, .7, -72)}${lobed(262, 122, .56, 76)}${pot(226, 200, .76)}
    ${line('M186 97Q214 104 240 101', '#c97f3e', 4.5)}<path d="M253 98L237 92L240 109Z" fill="#c97f3e"/>
    ${arrow(156, 184, 90, 34, '#e09d62', 10)}
    ${tag(134, 160, 'のびる', null, null, 13)}${tag(64, 112, 'ちいさな わ', null, null, 14)}${tag(226, 24, 'おおきな わ', null, null, 14)}`);

  const clock = (x, y, m) => { const h = m / 2 * Math.PI / 180, q = (m % 60) * 6 * Math.PI / 180, p = (a, r) => `${f1(x + Math.sin(a) * r)} ${f1(y - Math.cos(a) * r)}`; return `<circle cx="${x + 1}" cy="${y + 3}" r="25" fill="#8f6640" opacity=".4"/><circle cx="${x}" cy="${y}" r="25" fill="#56707e"/><circle cx="${x}" cy="${y}" r="21" fill="${WHITE}"/><path d="M${x} ${y}V${y - 21}A21 21 0 0 1 ${p(h, 21)}Z" fill="#f2cf6b"/>${[...Array(12)].map((_, i) => `<path d="M${p(i * Math.PI / 6, 17.5)}L${p(i * Math.PI / 6, 20)}" stroke="#8a9aa2" stroke-width="1.500"/>`).join('')}<path d="M${x} ${y}L${p(h, 11)}" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/><path d="M${x} ${y}L${p(q, 16)}" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="2.500" fill="#c9634e"/>`; };
  add('mg-one-turn-time', '320 246', 'アサガオのなかまのマルバアサガオで、ダーウィンがはかると、つるのさきがひとまわりするのに、2じかん42ふんと2じかん47ふんかかった', `${bg(246, '#c99f74')}<path d="M0 58H320M0 118H320M0 178H320" stroke="#b98d62" stroke-width="2"/>
    <g transform="translate(-9 0)"><circle cx="96" cy="130" r="50" fill="#8f6640" opacity=".4"/><circle cx="92" cy="124" r="50" fill="#a65a38"/><circle cx="92" cy="124" r="47" fill="#d98a60"/><circle cx="92" cy="124" r="39" fill="#7d5a3c"/>
    ${round(84, 130, .8, -140)}${round(100, 132, .8, 130)}${round(82, 116, .74, -52)}
    ${ring(92, 124, 68, 68)}${line('M92 124C104 112 122 108 136 92Q142 84 142 78', V, 7)}<circle cx="92" cy="124" r="5" fill="#8cc66e"/><path d="M140 82Q132 70 140 60Q149 70 143 82Z" fill="#8cc66e"/>
    ${line('M116 60A68 68 0 0 0 25 136', '#fff3dc', 6)}<path d="M28 153L17 134L36 133Z" fill="#fff3dc"/>
    </g>${clock(180, 82, 162)}${clock(180, 158, 167)}
    ${tag(261, 68, '1かいめ', null, null, 12)}${tag(261, 94, '2じかん42ふん', null, null, 11.5)}${tag(261, 144, '2かいめ', null, null, 12)}${tag(261, 170, '2じかん47ふん', null, null, 11.5)}
    ${tag(160, 24, 'さきの ひとまわり（うえから みた ところ）', null, null, 12)}${tag(160, 224, 'マルバアサガオ（ダーウィンの きろく）', null, null, 13)}`);
})();
