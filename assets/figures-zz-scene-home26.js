// 場面の図 home26：ポリぶくろ（くっつき・みわけかた・つくりかた）
(() => {
  const { INK, WHITE, T, tag, arrow, room, bg, shadow, cloud, sun, plant, person, add } = window.AHA_SCENE;
  const SK = '#f3cfae', SD = '#e0b08a', FILM = '#9fc9d8', FD = '#6f9fb3', CAT = '#8f7fbd', C = '#5d6c75';
  // レジぶくろ。(x, y) が底のまんなか。幅 60、高さ 86
  const RB = 'M-30 0C-32 -24 -31 -50 -30 -84Q-24 -87 -17 -84C-17 -66 -12 -56 0 -56S17 -66 17 -84Q24 -87 30 -84C31 -50 32 -24 30 0Q0 3 -30 0Z';
  const rbag = (x, y, s = 1, c = '#f7f6ef', d = '#d3d8d6', o = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="${RB}" fill="${c}" opacity="${o}"/><path d="M-30 -84Q-27 -86 -24 -85.500C-25 -50 -25 -24 -25 1Q-28 1 -30 0C-32 -24 -31 -50 -30 -84ZM30 -84Q27 -86 24 -85.500C25 -50 25 -24 25 1Q28 1 30 0C32 -24 31 -50 30 -84Z" fill="${d}" opacity=".8"/><path d="M-15 -52C-17 -36 -11 -24 -14 -8M12 -48C16 -34 9 -22 13 -10M0 -46C-3 -36 2 -30 0 -20" stroke="${d}" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M-28 -5Q0 -2 28 -5" stroke="${d}" stroke-width="1.500" fill="none"/></g>`;
  // すきとおった ゴミぶくろ。底のまんなか。幅 70、高さ 86
  const gbag = (x, y, s = 1, o = 0.5, c = FILM) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-34 -86Q0 -82 34 -86C36 -56 37 -28 35 0Q0 4 -35 0C-37 -28 -36 -56 -34 -86Z" fill="${c}" opacity="${o}"/><path d="M-34 -86Q0 -82 34 -86L34 -82Q0 -78 -34 -82ZM-35 -5Q0 -1 35 -5V0Q0 4 -35 0Z" fill="${FD}" opacity=".45"/><path d="M-27 -72C-29 -52 -29 -36 -28 -18M-20 -74C-21 -66 -21 -60 -21 -54M26 -44C27 -32 27 -24 26 -14" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/></g>`;
  // ゆびさす手。(x, y) がゆび先で、rot=0 なら手は右がわ
  const hand = (x, y, rot = 0, s = 1, c = '#e5b844') => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M68 -12H116V27H68Z" fill="${c}"/><path d="M33 -5C44 -13 58 -12 72 -10V25C58 28 46 28 39 24C32 18 32 6 33 -5Z" fill="${SK}"/><path d="M6.500 -6.500H46V6.500H6.500A6.500 6.500 0 0 1 6.500 -6.500Z" fill="${SK}"/><path d="M8 6.500H42" stroke="${SD}" stroke-width="1.800"/><rect x="31" y="7.500" width="20" height="8.500" rx="4.200" fill="${SD}"/><rect x="33" y="16" width="18" height="8" rx="4" fill="${SD}"/><rect x="32" y="7.500" width="19" height="7" rx="3.500" fill="${SK}"/><rect x="34" y="16" width="17" height="6.500" rx="3.200" fill="${SK}"/><path d="M2.500 -3.500Q6 -6 10 -4.500Q9 -1 3 -.5Z" fill="#fbe6d6"/></g>`;
  // つまむ手（こぶし）。(x, y) がゆび先。手は右がわ、flip で左がわ
  const grip = (x, y, f = 1, c = '#6a98bd') => `<g transform="translate(${x} ${y}) scale(${f} 1)"><path d="M32 -10H70V16H32Z" fill="${c}"/><path d="M6 -10C16 -16 30 -14 36 -10V15C26 20 14 19 8 14Z" fill="${SK}"/><rect x="-5" y="2" width="22" height="7.500" rx="3.700" fill="${SK}"/><rect x="-2" y="9" width="20" height="7" rx="3.500" fill="${SD}"/><rect x="-7" y="-9" width="26" height="8.500" rx="4.200" fill="${SK}"/><path d="M-2 0H17" stroke="${SD}" stroke-width="1.600"/></g>`;
  const box = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#c79a6b"/><rect x="${x}" y="${y}" width="${w}" height="5" fill="#dcb488"/><rect x="${x + w - 9}" y="${y}" width="9" height="${h}" fill="#a97d52"/><rect x="${x + w / 2 - 6}" y="${y}" width="12" height="${h * 0.38}" fill="#e8cfa6"/>`;
  const wave = (x, y, c = '#c9634e') => `<path d="M${x} ${y}q-5 -5 0 -10t0 -10" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>`;

  add('pbag-block-thin', '320 224', 'うすいほどくっつきやすい。はこぶときやそうこでねつやおもさがかかってもおきる', `
    ${bg(224, '#cdd8d8')}<path d="M0 0H320V22H0Z" fill="#aebdbf"/><path d="M0 22L320 22M60 0V22M140 0V22M220 0V22M300 0V22" stroke="#93a5a9" stroke-width="3"/>
    <rect y="178" width="320" height="46" fill="#a9a498"/><rect y="174" width="320" height="5" fill="#8f8b80"/>
    <rect x="276" y="60" width="44" height="114" fill="#e7eef0"/><path d="M276 74h44M276 88h44M276 102h44" stroke="#c3d0d3" stroke-width="2"/>
    ${shadow(222, 200, 74, 7)}
    <path d="M160 188H284V194H160ZM166 194h12v8h-12zM216 194h12v8h-12zM266 194h12v8h-12z" fill="#8a6449"/>
    ${box(184, 66, 72, 50)}
    <rect x="164" y="116" width="116" height="72" fill="#c79a6b"/><rect x="164" y="116" width="116" height="5" fill="#dcb488"/><rect x="271" y="116" width="9" height="72" fill="#a97d52"/>
    <rect x="172" y="128" width="92" height="54" fill="#7d5b3d"/>
    ${[...Array(9)].map((_, i) => `<path d="M174 ${134 + i * 5.500}H262" stroke="${i % 2 ? '#b9dbe5' : '#dff0f3'}" stroke-width="4"/>`).join('')}
    ${arrow(220, 62, 180, 20, '#4f7fa8', 9)}
    ${wave(146, 170)}${wave(154, 164)}${wave(292, 168)}${wave(300, 162)}
    <path d="M176 140L108 84L112 134Z" fill="${WHITE}" opacity=".55"/><circle cx="70" cy="112" r="50" fill="${WHITE}"/><circle cx="70" cy="112" r="46" fill="#eef4f2"/>
    <path d="M25 104Q48 99 70 104T115 104V107.500Q92 112 70 107.500T25 107.500Z" fill="${FILM}"/><path d="M25 109Q48 104 70 109T115 109V112.500Q92 117 70 112.500T25 112.500Z" fill="${FD}"/>
    ${arrow(70, 99, 180, 13, '#e09d62', 6)}${arrow(70, 118, 0, 13, '#e09d62', 6)}
    ${tag(38, 42, 'うすい', 44, 104)}
    ${tag(262, 42, 'おもさ', 222, 48)}${tag(134, 188, 'ねつ', 147, 164)}
    ${tag(70, 206, 'くっつきやすい')}${tag(224, 208, 'はこぶ とき・そうこ')}`);

  {
    const gr = (x, y, u) => `<circle cx="${x}" cy="${y}" r="7" fill="#f4e6c8"/><circle cx="${x - 2}" cy="${y - 2}" r="3" fill="${WHITE}"/><path d="M${x - 6} ${y + 3.5}A7 7 0 0 0 ${x + 6} ${y + 3.5}A8 8 0 0 1 ${x - 6} ${y + 3.5}Z" fill="#c9ae7e"/>`;
    const xs = [22, 66, 110, 154, 198, 242, 286];
    const bump = xs.map(x => `L${x - 15} 136Q${x - 8} 135 ${x - 6} 129Q${x} 121 ${x + 6} 129Q${x + 8} 135 ${x + 15} 136`).join('');
    add('pbag-antiblock', '320 214', 'ちいさなつぶをまぜて、ひょうめんにめにみえないでこぼこをつくり、ふれあうめんをへらす', `
    ${bg(214, '#e6d3b6')}<path d="M0 176H320V214H0Z" fill="#cfae84"/>
    <path d="M0 136${bump}L320 136V176H0Z" fill="${FILM}"/><path d="M0 164H320V176H0Z" fill="${FD}"/><path d="M0 146H320" stroke="#c6e1e9" stroke-width="3" opacity=".8"/>
    <path d="M0 86H196C236 86 254 72 276 44L296 58C274 92 250 120 200 120H0Z" fill="#b5d8e3"/><path d="M0 86H196C236 86 254 72 276 44L281 47C258 78 238 93 198 93H0Z" fill="#dcedf1"/><path d="M0 113H200C247 112 268 88 290 54L296 58C274 92 250 120 200 120H0Z" fill="${FD}" opacity=".7"/>
    ${xs.map(x => gr(x, 132)).join('')}
    ${grip(282, 50)}
    ${arrow(262, 24, 20, 22, '#e09d62', 7)}
    ${tag(112, 28, 'ちいさな つぶ（シリカ・タルク）', 110, 131)}
    ${tag(86, 196, 'すきまが できて', 88, 126)}${tag(222, 196, 'はがれやすい')}`);
  }

  add('bag-feel-test', '320 214', 'レジぶくろはシャカシャカなってしろっぽい。ゴミぶくろはおとがしなくて、ゆびでおすとよくのびる', `
    ${room(214, 160, '#e8c9a6', '#b98d62')}<path d="M160 0H320V156H160Z" fill="#cfe3e0"/>
    ${shadow(82, 178, 40, 5)}${rbag(82, 176, 1.34)}
    ${grip(56, 70, -1)}${grip(108, 70, 1)}
    <path d="M30 102l-11 -5M28 114H15M30 126l-11 5M134 102l11 -5M136 114h13M134 126l11 5" stroke="#c9634e" stroke-width="3.400" stroke-linecap="round"/>
    ${T(21.5, 150, 'シャカ', 11.5, '#9c4030', 'middle', 700)}${T(145, 150, 'シャカ', 12, '#9c4030', 'middle', 700)}
    ${shadow(232, 178, 50, 5)}
    ${hand(182, 122, -42, 0.95, '#5f9f7f')}
    <path d="M194 62Q238 67 284 62C286 100 288 140 285 176Q238 181 192 176C190 160 191 146 189 138C186 130 176 131 174 123Q173 114 182 112C192 106 193 84 194 62Z" fill="${FILM}" opacity=".5"/><path d="M194 62Q238 67 284 62V67Q238 72 194 67ZM192 170Q238 175 285 170V176Q238 181 192 176Z" fill="${FD}" opacity=".5"/>
    <path d="M182 112Q173 114 174 123C176 131 186 130 189 138" stroke="${FD}" stroke-width="2.600" fill="none"/><path d="M190 116Q214 120 232 108M192 132Q214 134 230 148M272 124C274 140 274 152 272 164" stroke="${WHITE}" stroke-width="2.600" fill="none" stroke-linecap="round" opacity=".85"/>
    ${arrow(154, 121, 270, 13, '#c9634e', 6)}
    ${tag(82, 198, 'レジぶくろ', null, null, 13)}${tag(236, 198, 'ゴミぶくろ', null, null, 13)}${tag(190, 26, 'のびる', 178, 114)}`);

  add('pbag-feel-soft', '320 220', 'おとがせず、しっとりとうめいで、ゆびでおすとよくのびるのはていみつどやちょくさじょう', `
    ${room(220, 176, '#d3e2d4', '#c9a27c')}
    <rect x="14" y="104" width="104" height="72" fill="#f3e6d6"/><rect x="14" y="104" width="104" height="5" fill="#d9c4a2"/><path d="M66 109V176" stroke="#d9c4a2" stroke-width="2"/>
    <g transform="translate(-311 -219) scale(1.700)">${plant(235, 190)}</g>
    ${hand(162, 156, -90, 1.06, '#c9634e')}
    <path d="M44 72Q160 84 276 72L280 92C206 94 188 108 178 146Q162 174 146 146C136 108 114 94 40 92Z" fill="${FILM}" opacity=".45"/>
    <path d="M44 72Q160 84 276 72" stroke="${WHITE}" stroke-width="2" fill="none"/>
    <path d="M40 92C114 94 136 108 146 146Q162 174 178 146C188 108 206 94 280 92" stroke="${FD}" stroke-width="3" fill="none"/>
    <path d="M88 86C126 92 144 106 152 138M234 86C198 92 182 106 172 138" stroke="${WHITE}" stroke-width="2.400" fill="none" opacity=".8" stroke-linecap="round"/>
    ${grip(38, 82, -1)}${grip(282, 82)}
    ${arrow(206, 160, 180, 26, '#e09d62', 7)}
    ${tag(80, 24, 'しっとり・とうめい')}${tag(248, 34, 'ゆびで おす', 163, 114)}${tag(262, 152, 'よく のびる', 181, 134)}
    ${tag(160, 202, 'ていみつど・ちょくさじょう')}`);

  add('pbag-not-sure', '320 250', 'いろやてんかざい、あつさでもみためはかわる。みためだけできめつけない', `
    ${room(250, 187, '#dcd3e0', '#c9a27c')}
    <rect x="14" y="52" width="292" height="7" rx="3" fill="#a98a63"/><path d="M14 57H306" stroke="#8a6d49" stroke-width="2"/>
    ${[40, 62, 146, 174, 244, 272].map(x => `<path d="M${x} 58v8q0 5 5 4" stroke="#7d6f60" stroke-width="2.500" fill="none"/>`).join('')}
    ${rbag(38, 146, 0.86, '#e8a7a0', '#c97f78')}${rbag(56, 150, 0.92, '#efc65a', '#cfa038')}${rbag(74, 154, 0.96, '#8dbbd3', '#5f93b3')}
    ${rbag(160, 154, 1.02, '#f7f6ef', '#d3d8d6')}${[[-20, -40], [-9, -32], [4, -42], [16, -36], [-17, -20], [-3, -14], [10, -22], [20, -12], [-23, -68], [23, -66], [-10, -48], [20, -52]].map(([x, y]) => `<circle cx="${160 + x}" cy="${150 + y}" r="2.300" fill="#a58c62"/>`).join('')}
    ${gbag(238, 146, 0.78, 0.28)}${gbag(272, 154, 0.8, 0.95, '#7fb3c6')}
    ${tag(56, 169, 'いろ')}${tag(160, 169, 'てんかざい')}${tag(256, 169, 'あつさ')}
    ${tag(160, 26, 'みため だけでは きめられない', null, null, 13)}
    <path d="M26 226L34 192H92L100 226Z" fill="#8a9fae" opacity=".35"/><path d="M30 222L36 190H90L96 222Z" fill="#6a98bd"/><path d="M36 190H90L91 196H35Z" fill="#8fb7d3"/><rect x="42" y="199" width="42" height="17" rx="2" fill="${WHITE}"/>${T(63, 212.500, 'PE', 13, '#3f6586', 'middle', 700)}
    <circle cx="63" cy="207" r="22" fill="none" stroke="#4a4f52" stroke-width="3.500"/><path d="M79 223l12 13" stroke="#8a6449" stroke-width="6" stroke-linecap="round"/>
    ${tag(206, 214, 'ざいりょうは ひょうじで', null, null, 12)}${tag(206, 235, 'たしかめる', null, null, 12)}`);

  {
    const view = `<path d="M0 0H320V176H0Z" fill="#bfe0ea"/>${sun(138, 62, 12)}<path d="M0 118Q48 60 96 92T196 78T320 96V176H0Z" fill="#7fb09a"/><path d="M0 136Q70 108 150 128T320 122V176H0Z" fill="#5f9f7f"/>${[[58, 142, '#c9634e'], [94, 146, '#4f7fa8'], [214, 142, '#c9634e'], [252, 146, '#4f7fa8']].map(([x, y, c]) => `<path d="M${x - 12} ${y - 12}L${x} ${y - 24}L${x + 12} ${y - 12}Z" fill="${c}"/><rect x="${x - 9}" y="${y - 12}" width="18" height="15" fill="#f8efdc"/><rect x="${x - 3}" y="${y - 7}" width="6" height="10" fill="#8a6449"/>`).join('')}`;
    add('pbag-look-haze', '320 224', 'レジぶくろとゴミぶくろをならべて、むこうのけしきがしろっぽくかすむのはどちらかくらべる', `
    ${view}
    ${rbag(76, 166, 1.42, '#f4f5f0', '#dfe4e2', 0.74)}${gbag(234, 166, 1.38, 0.2)}
    <path d="M156 0h8v176h-8zM0 0h8v176h-8zM312 0h8v176h-8zM0 0h320v8H0z" fill="#f3e6d6"/><path d="M162 8h2v168h-2zM6 8h2v168h-2z" fill="#d9c4a2"/>
    <path d="M0 174H320V224H0Z" fill="#c9a27c"/><path d="M0 174H320V182H0Z" fill="#e3c39c"/>
    ${grip(40, 60, -1)}${grip(276, 64, 1, '#e5b844')}
    ${tag(160, 22, 'かすむのは どっち？', null, null, 14)}${tag(76, 204, 'レジぶくろ ごし')}${tag(240, 204, 'ゴミぶくろ ごし')}`);
  }

  {
    const arms = (c, w) => `<path d="M-6 -21L-${w} -15M6 -21L${w} -15" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/>`;
    const hands = (x, y, w) => `<circle cx="${x - w}" cy="${y}" r="4.500" fill="${SK}"/><circle cx="${x + w}" cy="${y}" r="4.500" fill="${SK}"/>`;
    add('pbag-look-roll', '320 230', 'スーパーのだいのロールのふくろと、レジぶくろ。ひらきにくいのはどちらか、ひとがあけるところをみる', `
    ${bg(230, '#e4e9d6')}<path d="M0 40H320V48H0Z" fill="#c5cfae"/><path d="M0 100H320V108H0Z" fill="#c5cfae"/>
    ${[...Array(11)].map((_, i) => `<rect x="${6 + i * 29}" y="${72 + (i % 2) * 5}" width="20" height="${28 - (i % 2) * 5}" rx="4" fill="${['#e3a08f', '#efcf7c', '#a5c9b2', '#a7c4d8'][i % 4]}" opacity=".7"/>`).join('')}
    ${person(128, 212, 2.7, { top: '#6a98bd', hair: '#4a3b33', arm: arms('#6a98bd', 6.5), mouth: 'M-1.500 -26.600H1.500' })}
    ${person(222, 212, 2.7, { top: '#c9634e', long: true, hair: '#7a5238', arm: arms('#c9634e', 9) })}
    ${person(290, 212, 2, { top: '#e5b844', hair: '#5a4334' })}
    <path d="M115 166Q128 170 141 166L139 200H117Z" fill="${FILM}" opacity=".85"/><path d="M119 172v22M134 172v22" stroke="${WHITE}" stroke-width="2" opacity=".8"/>${hands(128, 166, 7)}
    <path d="M200 166L204 200H240L244 166Z" fill="#f7f6ef"/><ellipse cx="222" cy="166" rx="22" ry="6" fill="#c3cac8"/><path d="M210 176v18M233 176v18" stroke="#d3d8d6" stroke-width="2"/>${hands(222, 167, 23)}
    <path d="M0 192H320V230H0Z" fill="#b58a5f"/><path d="M0 188H320V197H0Z" fill="#dcb98c"/>
    <path d="M22 190V122H74V190" stroke="#7b8a92" stroke-width="5" fill="none"/><rect x="14" y="186" width="68" height="6" rx="2" fill="#5d6c75"/>
    <path d="M30 138H66V184H30Z" fill="#c4e0e8"/><path d="M36 146v34M58 146v34" stroke="${WHITE}" stroke-width="2"/><path d="M30 166H66" stroke="${FD}" stroke-width="1.500" stroke-dasharray="3 2"/>
    <rect x="27" y="118" width="42" height="30" rx="4" fill="${FILM}"/><rect x="27" y="118" width="42" height="9" rx="4" fill="#dcedf1"/><path d="M27 139H69V144Q69 148 65 148H31Q27 148 27 144Z" fill="${FD}"/>
    ${tag(160, 22, 'ひらきにくいのは？', null, null, 14)}${tag(72, 212, 'ロールの ふくろ', 52, 178)}${tag(222, 214, 'レジぶくろ', 222, 184)}`);
  }
  // ---------- つくりかた ----------
  // エチレン（たんその つぶ 2つ）と、つながった くさり
  const eth = (x, y, r = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-6 -2H6M-6 2H6" stroke="${INK}" stroke-width="1.600"/><circle cx="-6.500" r="5" fill="${C}"/><circle cx="6.500" r="5" fill="${C}"/><circle cx="-8" cy="-1.600" r="1.600" fill="#9fb0b8"/><circle cx="5" cy="-1.600" r="1.600" fill="#9fb0b8"/></g>`;
  const chain = (x, y, n, dx = 9, dy = 7, r = 4, c = C) => { const p = [...Array(n)].map((_, i) => [x + i * dx, y + (i % 2) * dy]); return `<path d="M${p.map(q => q.join(' ')).join('L')}" stroke="${INK}" stroke-width="1.600" fill="none"/>${p.map(([a, b]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="${c}"/>`).join('')}`; };
  const cat = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${CAT}"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${r * 0.4}" fill="#c3b8e0"/>`;
  const flame = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0C-9 0 -10 -9 -5 -14C-4 -11 -2 -11 -2 -13C-3 -18 0 -22 3 -25C3 -18 10 -14 9 -7C8 -2 5 0 0 0Z" fill="#e09d62"/><path transform="translate(${x} ${y}) scale(${s})" d="M0 0C-5 0 -5 -6 -1 -11C1 -8 5 -7 4 -3C3 -1 2 0 0 0Z" fill="#f4d58a"/>`;
  // 工場のなか
  const fac = (h, y, w = '#d5dfe0', f = '#a9a498') => `${bg(h, w)}<path d="M0 0H320V14H0Z" fill="${INK}" opacity=".12"/><path d="M40 14V${y}M280 14V${y}" stroke="${INK}" stroke-width="7" opacity=".07"/><rect y="${y}" width="320" height="${h - y}" fill="${f}"/><rect y="${y - 3}" width="320" height="4" fill="${INK}" opacity=".18"/>`;

  add('naphtha-cracking', '320 224', 'ながいナフサのつぶを、800どくらいでいっしゅんだけあつくすると、みじかいエチレンにわれる', `
    ${bg(224, '#d9e6e8')}${cloud(40, 34, 0.8)}<path d="M0 186H320V224H0Z" fill="#b9ab8e"/>
    <path d="M136 0H176V40H136Z" fill="#8b979c"/><path d="M136 0H146V40H136Z" fill="#a9b4b8"/><path d="M106 34H206V188H106Z" fill="#9b5a44"/><path d="M106 34H206V42H106Z" fill="#7f4635"/><path d="M106 34H114V188H106Z" fill="#b8715a"/><path d="M122 50H198V176H122Z" fill="#5b2f26"/><path d="M122 176Q160 120 198 176Z" fill="#c9634e" opacity=".5"/>
    <path d="M0 86H320V122H0Z" fill="#8fa3ad"/><path d="M0 90H320V118H0Z" fill="#eef2ee"/><path d="M122 90H198V118H122Z" fill="#f7cfa0"/><path d="M0 86H320V89H0Z" fill="#c3cfd4"/>
    ${flame(138, 172, 1.7)}${flame(160, 174, 2)}${flame(183, 172, 1.7)}
    ${chain(12, 100, 9, 10, 8, 4.5)}
    ${arrow(118, 104, 90, 7, '#c9634e', 6)}
    ${chain(130, 100, 3, 8, 7, 4)}${eth(170, 97, 20, 0.8)}${eth(184, 109, -20, 0.8)}
    ${arrow(217, 104, 90, 7, '#c9634e', 6)}
    ${eth(236, 98, 12)}${eth(262, 109, -14)}${eth(285, 98, 20)}${eth(306, 110, -10)}
    ${tag(62, 62, 'ナフサ（ながめ）', 52, 100)}${tag(262, 48, 'エチレン', 262, 107)}${tag(262, 142, '（みじかい）')}
    ${tag(154, 198, 'やく 800ど', null, null, 13)}${tag(264, 198, 'いっしゅんだけ')}`);

  add('ethylene-tower', '320 256', 'エチレンをわけるとうは、たかさがさいだい90メートルくらい。いえとくらべるとこんなにたかい', `
    ${bg(256, '#cfe3ea')}${cloud(48, 52, 0.9)}${cloud(284, 34, 0.7)}<path d="M0 200Q80 176 160 196T320 186V226H0Z" fill="#a9c4a5"/><rect y="222" width="320" height="34" fill="#b9ab8e"/>
    <path d="M118 222V60M118 60H138M118 94l20 -34M118 128l20 -34M118 162l20 -34M118 196l20 -34M118 222l20 -26" stroke="#7b8a92" stroke-width="2" fill="none"/>
    <path d="M130 222L136 212H180L186 222Z" fill="#7b8a92"/>
    <path d="M136 36Q136 22 158 22T180 36V216H136Z" fill="#aab7bd"/><path d="M136 36Q136 22 158 22V216H136Z" fill="#c6d0d4"/><path d="M172 25Q180 29 180 36V216H172Z" fill="#8b9aa2"/>
    <rect x="143" y="34" width="30" height="180" rx="3" fill="#f6ead0"/><path d="M158 34V214" stroke="#8a6d49" stroke-width="30" stroke-dasharray=".6 1.200"/>
    <path d="M158 22V14H214V222" stroke="#8b9aa2" stroke-width="5" fill="none"/>
    ${arrow(158, 62, 0, 100, '#e09d62', 7)}
    <path d="M98 22V222M91 22H105M91 222H105" stroke="${INK}" stroke-width="1.800"/>
    <path d="M250 212L262 203L274 212Z" fill="#c9634e"/><rect x="253" y="211" width="18" height="11" fill="#f8efdc"/><rect x="259" y="215" width="5" height="7" fill="#8a6449"/><circle cx="284" cy="215" r="5" fill="#5f9f7f"/><path d="M284 216v6" stroke="#8a6449" stroke-width="2"/>
    ${tag(50, 108, 'やく')}${tag(50, 130, '90メートル', null, null, 13)}
    ${tag(256, 72, 'かるい ものは', 162, 72)}${tag(256, 93, 'うえへ')}${tag(248, 140, 'たなが', 170, 140)}${tag(248, 161, '100だん いじょう')}${tag(262, 240, 'いえ')}`);

  {
    const br = (x, y, w) => `<path d="M${x + 18} ${y}L${x + 23} ${y - 11}L${x + 32} ${y - 15}M${x + 45} ${y + 7}L${x + 42} ${y + 17}L${x + 33} ${y + 22}M${x + 54} ${y}L${x + 60} ${y - 10}" stroke="${INK}" stroke-width="1.600" fill="none"/>${[[23, -11], [32, -15], [42, 17], [33, 22], [60, -10]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="3.600" fill="${C}"/>`).join('')}${chain(x, y, 8, 9, 7, 3.600)}`;
    const dots = (x, ps) => ps.map(([a, b]) => cat(x + a, b, 4)).join('');
    add('pe-three-methods', '320 292', 'エチレンのつなぎかたは3つ。ものすごいちからでおすこうあつほうはえだがおおい。しょくばいをつかうていあつほうはまっすぐ。きそうほうはどちらもつくれる', `
    ${fac(292, 138, '#dbe3dc', '#c9b592')}
    ${shadow(56, 142, 44, 5)}${shadow(160, 142, 40, 5)}${shadow(264, 142, 34, 5)}
    <path d="M18 54H94V136Q94 142 88 142H24Q18 142 18 136Z" fill="#5d6c75"/><path d="M18 54H30V140Q18 142 18 136Z" fill="#7f8f98"/><rect x="34" y="50" width="44" height="78" rx="4" fill="#f6ead0"/>
    <path d="M36 74H76V62H64V26H48V62H36Z" fill="#93a4ac"/><path d="M48 26H53V62H48Z" fill="#b9c5ca"/><path d="M30 20H82V30H30Z" fill="#4a565d"/>
    ${arrow(20, 50, 180, 26, '#c9634e', 9)}${arrow(92, 50, 180, 26, '#c9634e', 9)}
    ${eth(50, 86, 20, 0.8)}${eth(64, 100, -30, 0.8)}${eth(50, 115, 5, 0.8)}
    <path d="M124 62Q124 44 160 44T196 62V130Q196 142 160 142T124 130Z" fill="#aab7bd"/><path d="M124 62Q124 44 160 44Q134 46 134 62V136Q124 134 124 130Z" fill="#cbd5d9"/><path d="M133 64H187V126Q187 133 160 133T133 126Z" fill="#f6ead0"/><path d="M133 80H187V126Q187 133 160 133T133 126Z" fill="#cfe3ea"/><path d="M160 26V112M144 112H176" stroke="#7b8a92" stroke-width="3"/><rect x="152" y="22" width="16" height="22" rx="3" fill="#6f7f88"/>
    ${dots(0, [[144, 90], [176, 94], [148, 122], [172, 122], [180, 76]])}${eth(146, 104, 20, 0.75)}${eth(174, 107, -20, 0.75)}
    <path d="M238 60Q238 28 264 28T290 60L282 84V134L276 142H252L246 134V84Z" fill="#aab7bd"/><path d="M238 60Q238 28 264 28Q246 32 246 60L253 84V142H252L246 134V84Z" fill="#cbd5d9"/><path d="M246 60Q246 36 264 36T282 60L275 82V132H253V82Z" fill="#f6ead0"/>
    ${dots(0, [[256, 54], [272, 58], [258, 80], [270, 94], [259, 112]])}${eth(266, 70, 20, 0.7)}${eth(263, 102, -20, 0.7)}${arrow(257, 119, 0, 9, '#8fc0dc', 4)}${arrow(271, 113, 0, 14, '#8fc0dc', 4)}
    ${tag(56, 160, 'こうあつほう')}${tag(160, 160, 'ていあつほう')}${tag(264, 160, 'きそうほう')}
    ${T(56, 184, '2400きあつ', 12.500)}${T(160, 184, '10きあつ いか', 12.500)}${T(264, 184, '20きあつ', 12.500)}
    <path d="M0 194H320V292H0Z" fill="#e6d8bb"/><path d="M0 194H320V197H0Z" fill="#b59d74"/>
    ${T(160, 212, 'できる くさり', 12.500)}
    ${br(24, 238)}${chain(128, 240, 8, 9, 7, 3.600)}
    <g transform="translate(218 228) scale(.62)">${br(0, 0)}</g><g transform="translate(262 244) scale(.62)">${chain(0, 0, 8, 9, 7, 3.600)}</g>
    ${tag(56, 277, 'えだが おおい')}${tag(158, 277, 'まっすぐ')}${tag(258, 277, 'どちらも つくれる', null, null, 11.500)}`);
  }

  {
    const u = 0.085, X = 76, bar = (y, v, c, d) => `<rect x="${X}" y="${y}" width="${(v * u).toFixed(2)}" height="18" fill="${c}"/><rect x="${X}" y="${y + 13}" width="${(v * u).toFixed(2)}" height="5" fill="${d}"/>`;
    const tank = (y) => `<path d="M22 ${y + 10}Q22 ${y + 4} 38 ${y + 4}T54 ${y + 10}V${y + 40}Q54 ${y + 45} 38 ${y + 45}T22 ${y + 40}Z" fill="#aab7bd"/><path d="M27 ${y + 13}H49V${y + 39}H27Z" fill="#f6ead0"/>${cat(33, y + 20, 3.5)}${cat(43, y + 24, 3.5)}${cat(34, y + 33, 3.5)}`;
    add('pressure-compare', '320 240', 'エチレンをつなげるときにおすちから。こうあつほうは2400きあつで、いちばんふかいうみのそこの2ばいいじょう。しょくばいをつかうと20きあつや10きあつですむ', `
    ${bg(240, '#efdcc0')}<path d="M0 60H320V126H0Z" fill="#8dbbd3"/><path d="M0 60H320V68Q300 72 280 68T240 68T200 68T160 68T120 68T80 68T40 68T0 68Z" fill="#b9dbe5"/><path d="M0 84H320V126H0Z" fill="#5f93b3"/><path d="M0 114Q40 104 76 116T170 118T320 114V126H0Z" fill="#8a7a69"/><path d="M0 126H320V182H0Z" fill="#dfe6d8"/><path d="M0 182H320V240H0Z" fill="#d1dccd"/>
    <path d="M14 26H62V54H14Z" fill="#5d6c75"/><path d="M14 26H21V54H14Z" fill="#7f8f98"/><path d="M26 26H50V48H26Z" fill="#f6ead0"/><path d="M27 34H49V28H43V10H33V28H27Z" fill="#93a4ac"/><path d="M24 7H52V12H24Z" fill="#4a565d"/>${eth(38, 41, 0, 0.7)}${arrow(17, 24, 180, 12, '#c9634e', 5)}${arrow(59, 24, 180, 12, '#c9634e', 5)}
    <path d="M12 96L6 90V108L12 102Z" fill="#cfa038"/><ellipse cx="34" cy="99" rx="23" ry="11" fill="#e5b844"/><path d="M12 102Q34 114 56 102Q50 110 34 110T12 102Z" fill="#cfa038"/><rect x="26" y="82" width="14" height="8" rx="2" fill="#cfa038"/><circle cx="46" cy="98" r="5.500" fill="#dcedf1"/><path d="M24 112h20" stroke="#4a4f52" stroke-width="3" stroke-linecap="round"/>
    ${tank(130)}${tank(186)}
    <path d="M${X} 0V240" stroke="${INK}" stroke-width="1.500" opacity=".5"/>
    ${bar(32, 2400, '#c9634e', '#a84d3b')}${bar(92, 1100, '#2f5f80', '#244c67')}${bar(158, 20, '#7a69ad', '#7a69ad')}${bar(214, 10, '#7a69ad', '#7a69ad')}
    ${T(84, 24, 'こうあつほう', 12.500, '', 'start')}${T(178, 46, '2400きあつ', 13, '#fff', 'middle', 700)}
    ${T(84, 84, 'いちばん ふかい うみの そこ', 12.500, '', 'start')}${tag(234, 101, '1100きあつ', null, null, 13)}
    ${T(84, 148, 'きそうほう（しょくばい）', 12.500, '', 'start')}${T(86, 172, '20きあつ', 13, '', 'start', 700)}
    ${T(84, 204, 'ていあつほう（しょくばい）', 12.500, '', 'start')}${T(86, 228, '10きあつ', 13, '', 'start', 700)}`);
  }

  add('pbag-catalyst-help', '320 230', 'しょくばいがあると、ずっとひくいあつりょくでエチレンがつながる', `
    ${bg(230, '#e8d2b4')}<path d="M160 0H320V184H160Z" fill="#cfe0d2"/><rect y="180" width="320" height="50" fill="#a99a80"/><rect y="177" width="320" height="4" fill="#8f8169"/>
    ${shadow(80, 184, 68, 6)}${shadow(240, 184, 58, 6)}
    <path d="M16 96H144V184H16Z" fill="#5d6c75"/><path d="M16 96H26V184H16Z" fill="#7f8f98"/><path d="M134 96H144V184H134Z" fill="#4a565d"/><path d="M34 92H126V168H34Z" fill="#f6ead0"/>
    <path d="M36 126H124V110H96V56H64V110H36Z" fill="#93a4ac"/><path d="M64 56H72V110H64Z" fill="#c3cfd4"/><path d="M36 120H124V126H36Z" fill="#6f7f88"/><path d="M40 48H120V58H40Z" fill="#4a565d"/>
    ${arrow(34, 92, 180, 34, '#c9634e', 13)}${arrow(126, 92, 180, 34, '#c9634e', 13)}
    ${chain(42, 142, 9, 9.500, 9, 4.800)}
    <path d="M186 92H294V184H186Z" fill="#aab7bd"/><path d="M186 92H192V184H186Z" fill="#cbd5d9"/><path d="M193 92H287V177H193Z" fill="#f6ead0"/>
    <path d="M194 106H286V98H246V76H234V98H194Z" fill="#b9c5ca"/><path d="M226 71H254V77H226Z" fill="#7b8a92"/>
    ${arrow(270, 92, 180, 9, '#e09d62', 5)}
    ${chain(202, 122, 9, 9.500, 9, 4.800)}
    ${[[220, 156], [260, 156]].map(([x, y]) => `<path d="M${x - 8} ${y - 6}Q${x - 14} ${y - 12} ${x - 11} ${y - 21}M${x + 8} ${y - 6}Q${x + 14} ${y - 12} ${x + 11} ${y - 21}" stroke="${CAT}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="13" fill="${CAT}"/><circle cx="${x - 4}" cy="${y - 5}" r="5" fill="#b3a6d6"/><circle cx="${x - 4}" cy="${y}" r="1.500" fill="${INK}"/><circle cx="${x + 4}" cy="${y}" r="1.500" fill="${INK}"/><path d="M${x - 3} ${y + 4}q3 3 6 0" stroke="${INK}" stroke-width="1.300" fill="none" stroke-linecap="round"/>`).join('')}
    ${tag(80, 16, 'しょくばい なし', null, null, 13)}${tag(240, 16, 'しょくばい あり', null, null, 13)}
    ${T(80, 42.5, '2400きあつ', 13, '', 'middle', 700)}${T(240, 48, '10きあつ いか', 13, '', 'middle', 700)}
    ${tag(240, 192, 'てつだいやく', 270, 158)}${tag(160, 215, 'おなじ ように つながる', null, null, 13)}`);

  add('catalyst-grain', '320 236', 'しょくばいのつぶにエチレンがつながって、つぶがおおきくそだつ。しょくばいはこなごなになって、ポリエチレンのなかにちらばってのこる', `
    ${bg(236, '#cfdfe2')}<circle cx="290" cy="20" r="60" fill="#dbe8ea"/><circle cx="20" cy="110" r="50" fill="#dbe8ea"/><path d="M0 178H320V236H0Z" fill="#c9a27c"/><path d="M0 178H320V184H0Z" fill="#e3c39c"/>
    ${eth(22, 40, 30)}${eth(76, 40, -30)}${eth(84, 104, 20)}${eth(18, 104, -20)}
    ${arrow(37, 59, 140, 7, '#e09d62', 4.500)}${arrow(61, 59, 220, 7, '#e09d62', 4.500)}
    <circle cx="49" cy="74" r="13" fill="${CAT}"/><circle cx="45" cy="69" r="5" fill="#b3a6d6"/>
    <circle cx="136" cy="78" r="22" fill="#e6eae2"/><circle cx="133" cy="75" r="18" fill="#f8f7ef"/>${[[129, 72], [140, 70], [135, 82], [146, 80], [124, 83]].map(([x, y]) => cat(x, y, 4)).join('')}
    ${arrow(108, 78, 90, 12)}${arrow(172, 78, 90, 5)}
    <circle cx="240" cy="78" r="62" fill="#cdd3cb"/><circle cx="237" cy="75" r="58" fill="#eceee6"/><circle cx="231" cy="69" r="46" fill="#faf9f2"/>
    ${[[208, 48], [234, 34], [262, 50], [218, 78], [244, 66], [274, 78], [198, 96], [232, 104], [258, 100], [240, 126], [214, 120], [270, 114], [192, 68], [250, 86]].map(([x, y]) => cat(x, y, 2.6)).join('')}
    ${tag(63, 146, 'しょくばいの つぶ', 49, 78)}${tag(136, 34, 'そだつ', 136, 60)}${tag(221, 158, 'こなごなに なって なかに のこる', null, null, 11.500)}
    <ellipse cx="42" cy="196" rx="25" ry="7" fill="#eef2ee"/><ellipse cx="42" cy="194.500" rx="18" ry="4" fill="#cbd5d9"/><path d="M39 195Q42 190 45 195Z" fill="${CAT}"/>
    ${arrow(104, 194, 90, 20, '#fff3dc')}
    ${[128, 162, 196].map(x => `<path d="M${x} 174Q${x + 14} 170 ${x + 28} 174L${x + 31} 206Q${x + 14} 210 ${x - 3} 206Z" fill="#f7f6ef"/><path d="M${x + 22} 173L${x + 28} 174L${x + 31} 206L${x + 24} 208Z" fill="#cdd3cb"/><path d="M${x} 180H${x + 28}" stroke="#8fb7d3" stroke-width="4"/>`).join('')}
    ${tag(48, 218, '1グラムで')}${tag(180, 221, '3000グラム いじょう')}`);

  {
    const mark = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 -17H-17V17H-6M6 17H17V-17H6" stroke="#3f6586" stroke-width="3.400" fill="none" stroke-linejoin="round"/><path d="M-8 -22L0 -17L-8 -12ZM8 22L0 17L8 12Z" fill="#3f6586"/></g>`;
    add('pbag-look-pe-code', '320 236', 'ふくろのいんさつのすみに、プラマークやPE、ポリエチレンのもじがあるかさがす。むじのレジぶくろにはなくてもよい', `
    ${bg(236, '#c99f72')}<path d="M0 58H320M0 118H320M0 178H320" stroke="#b58a5f" stroke-width="2"/><path d="M0 0H320V8H0Z" fill="#d9b184"/>
    <path d="M22 32Q80 26 136 32L142 186Q80 192 18 186Z" fill="#7f4f2f" opacity=".25" transform="translate(5 6)"/>
    <path d="M22 32Q80 26 136 32L142 186Q80 192 18 186Z" fill="#8fc0b0"/><path d="M22 32Q80 26 136 32V38Q80 32 22 38Z" fill="#b8dccf"/><path d="M128 31L136 32L142 186L133 187Z" fill="#6da392"/>
    <circle cx="74" cy="82" r="27" fill="#f8efdc"/><path d="M58 88Q74 60 90 88Q74 104 58 88Z" fill="#e5b844"/><path d="M74 72Q78 62 86 62Q84 72 74 72Z" fill="#5f9f7f"/><path d="M36 124H94M36 134H80" stroke="#f8efdc" stroke-width="4" stroke-linecap="round"/>
    <g transform="translate(5 6)" opacity=".25">${rbag(246, 172, 1.500, '#7f4f2f', '#7f4f2f')}</g>${rbag(246, 172, 1.500)}
    <path d="M156 186L176 214" stroke="#8a6449" stroke-width="13" stroke-linecap="round"/><circle cx="122" cy="148" r="49" fill="#4a4f52"/><circle cx="122" cy="148" r="44" fill="#eaf3ec"/>
    ${mark(104, 136, 1)}${T(104, 141, 'プラ', 12, '#3f6586', 'middle', 700)}${T(143, 143, 'PE', 19, '#3f6586', 'middle', 700)}${T(122, 175, 'ポリエチレン', 11.5, '#3f6586', 'middle', 700)}
    ${tag(80, 16, 'いんさつの ある ふくろ')}${tag(52, 214, 'しるしが ある', 87, 138)}${tag(246, 16, 'むじの レジぶくろ')}${tag(246, 194, 'なくても よい')}`);
  }

  // ---------- ふくらませて つくる ----------
  const HOT = '#e8a35c', HD = '#c97f3e', ST = '#8b9aa2', SL = '#bcc8cd', SS = '#64747d';
  add('pbag-step-melt', '320 220', 'ポリエチレンのつぶをおしだしきでねっしてとかし、ねる', `
    ${fac(220, 172, '#d8e0d9')}
    <path d="M74 134H92L96 172H70ZM206 134H224L228 172H202Z" fill="${SS}"/>${shadow(150, 176, 130, 6)}
    <rect x="10" y="82" width="46" height="56" rx="5" fill="#4f7fa8"/><rect x="10" y="82" width="46" height="12" rx="5" fill="#7ba6c8"/><path d="M18 104H48M18 112H48M18 120H48" stroke="#38617f" stroke-width="3"/>
    <rect x="54" y="82" width="214" height="54" rx="6" fill="${ST}"/><path d="M60 82H262Q268 82 268 88V91H54V88Q54 82 60 82Z" fill="${SL}"/><path d="M54 128H268V130Q268 136 262 136H60Q54 136 54 130Z" fill="${SS}"/>
    <path d="M62 94H258V125H62Z" fill="#f6ead0"/><path d="M130 94H258V125H130Z" fill="#f3cf9c"/><path d="M190 94H258V125H190Z" fill="${HOT}"/>
    <path d="M258 98L278 105V116L258 121Z" fill="${SS}"/><path d="M256 105H304Q314 105 314 114V150Q314 156 308 156T303 150V116H256Z" fill="${HOT}"/><path d="M302 116H306V150Q306 154 308 156Q303 156 303 150Z" fill="${HD}"/>
    ${[...Array(12)].map((_, i) => `<ellipse cx="${66 + i * 9}" cy="${[101, 118, 110][i % 3]}" rx="${4 - i * 0.12}" ry="3" fill="${i < 6 ? '#fffdf8' : '#fae6c4'}"/>`).join('')}
    <rect x="50" y="106" width="204" height="7" rx="3" fill="#7b8a92"/>${[...Array(12)].map((_, i) => `<path d="M${72 + i * 15.500} 124L${80 + i * 15.500} 95" stroke="#5d6c75" stroke-width="4.500" stroke-linecap="round"/>`).join('')}
    <path d="M58 42H124L104 82V95H78V82Z" fill="${SL}"/><path d="M108 42H124L104 82V95H98V82Z" fill="${ST}"/><path d="M66 50H116L101 78V95H81V78Z" fill="#dfe8ea"/>
    ${[[72, 54], [82, 52], [92, 54], [102, 52], [111, 54], [78, 61], [88, 60], [98, 61], [107, 60], [84, 68], [94, 68], [102, 68], [87, 76], [96, 76], [86, 85], [95, 87]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4.400" ry="3.200" fill="#fffdf8"/>`).join('')}
    ${[132, 160, 188, 240].map(x => flame(x, 162, 0.9)).join('')}
    ${tag(156, 40, 'つぶ', 106, 53)}${tag(268, 54, 'とろとろ', 288, 109)}
    ${tag(160, 198, 'あたためて とかして ねる', null, null, 13)}`);

  add('ring-die', '320 236', 'わっかのかたちのすきまからとけたポリエチレンがでて、まんなかからかぜをふきこむので、つつになる', `
    ${bg(236, '#dcd5c4')}<path d="M164 0H320V236H164Z" fill="#cddbdd"/><path d="M164 196H320V236H164Z" fill="#a9a498"/>
    <circle cx="84" cy="108" r="66" fill="#5d6c75" opacity=".25" transform="translate(4 5)"/><circle cx="84" cy="108" r="66" fill="${SS}"/><circle cx="83" cy="107" r="63" fill="${SL}"/><circle cx="84" cy="108" r="50" fill="${SS}"/><circle cx="84" cy="108" r="47" fill="${HOT}"/><circle cx="84" cy="108" r="40" fill="${SS}"/><circle cx="83.500" cy="107.500" r="38.500" fill="${SL}"/><circle cx="84" cy="108" r="9" fill="#3f4c54"/>
    ${[0, 60, 120, 180, 240, 300].map(a => `<circle cx="${(84 + 57 * Math.cos((a + 30) * Math.PI / 180)).toFixed(1)}" cy="${(108 + 57 * Math.sin((a + 30) * Math.PI / 180)).toFixed(1)}" r="2.800" fill="${SS}"/>`).join('')}
    ${shadow(242, 206, 66, 6)}
    <path d="M184 168V200Q242 214 300 200V168Z" fill="${ST}"/><path d="M184 168V200Q196 204 206 205V170Z" fill="${SL}"/><path d="M282 172V204Q294 202 300 200V168Z" fill="${SS}"/><ellipse cx="242" cy="168" rx="58" ry="14" fill="#d3dcdf"/>
    <ellipse cx="242" cy="167" rx="42" ry="9.500" fill="${HOT}"/><ellipse cx="242" cy="167" rx="35" ry="7" fill="${SL}"/><ellipse cx="242" cy="167" rx="8" ry="2.600" fill="#3f4c54"/>
    ${arrow(242, 76, 0, 84, '#4f7fa8', 9)}
    <path d="M200 167C200 130 196 110 196 52Q242 66 288 52C288 110 284 130 284 167Q242 184 200 167Z" fill="${FILM}" opacity=".5"/><path d="M200 167C200 154 199 146 198 136Q242 152 286 136C285 146 284 154 284 167Q242 184 200 167Z" fill="${HOT}" opacity=".45"/>
    <ellipse cx="242" cy="52" rx="46" ry="11" fill="${FD}" opacity=".55"/><ellipse cx="242" cy="52" rx="46" ry="11" fill="none" stroke="#dcedf1" stroke-width="2.500"/><path d="M208 74C208 104 210 120 211 138M276 76C276 96 275 106 274 118" stroke="${WHITE}" stroke-width="3.500" fill="none" stroke-linecap="round" opacity=".85"/>
    ${tag(84, 22, 'うえから みると')}${tag(57, 192, 'わっかの すきま', 58, 143)}<g class="lb"><path d="M130 210L86 111" stroke="${INK}" stroke-width="1.300"/><circle cx="86" cy="111" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>${tag(82, 217, 'まんなかに かぜの あな')}${tag(242, 22, 'つつに なる')}`);

  // つつの なかを みせる
  add('pbag-step-blow', '320 256', 'つつのなかにくうきをふきこむ。くうきはふしょくふのフィルターでこし、つつのなかで150から180どにねっせられてさっきんされる', `
    ${fac(256, 206, '#d9dccb')}
    ${shadow(170, 212, 60, 6)}<path d="M126 182H214V210H126Z" fill="${ST}"/><path d="M126 182H138V210H126Z" fill="${SL}"/><path d="M202 182H214V210H202Z" fill="${SS}"/>
    <path d="M148 178C148 150 100 140 100 92V0H240V92C240 140 192 150 192 178Z" fill="${FILM}"/><path d="M152 178C152 148 107 138 107 92V0H233V92C233 138 188 148 188 178Z" fill="#fbe3c6"/><path d="M155 178C155 144 126 134 126 92V0H214V92C214 134 185 144 185 178Z" fill="#fdf0dc"/>
    <path d="M148 178C148 170 144 164 138 157L144 153C150 161 153 168 153 178ZM192 178C192 170 196 164 202 157L196 153C190 161 187 168 187 178Z" fill="${HOT}"/>
    <path d="M142 174H198V184H142Z" fill="${SL}"/><rect x="162" y="171" width="16" height="13" fill="#3f4c54"/>
    <path d="M78 202H170V186" stroke="${SS}" stroke-width="13" fill="none" stroke-linejoin="round"/><path d="M78 202H170V184" stroke="#cfe6ee" stroke-width="7" fill="none" stroke-linejoin="round"/>
    <rect x="44" y="180" width="40" height="42" rx="4" fill="${ST}"/><rect x="50" y="185" width="28" height="32" fill="#f7f3e6"/><path d="M52 187l5 5 -5 5 5 5 -5 5 5 5M61 187l5 5 -5 5 5 5 -5 5 5 5M70 187l5 5 -5 5 5 5 -5 5 5 5" stroke="#bfb79f" stroke-width="2" fill="none"/>
    ${[[14, 186], [24, 198], [12, 208], [30, 214], [34, 188], [20, 176]].map(([x, y]) => `<path d="M${x - 3} ${y}l3 -3 3 2 -1 4 -4 0z" fill="#8a7a69"/>`).join('')}
    ${arrow(41, 202, 90, 12, '#4f7fa8', 6)}${arrow(118, 202, 90, 14, '#4f7fa8', 5)}
    ${arrow(170, 116, 0, 48, '#4f7fa8', 9)}${arrow(134, 100, -30, 22, '#4f7fa8', 6)}${arrow(206, 100, 30, 22, '#4f7fa8', 6)}
    ${wave(122, 60)}${wave(218, 60)}
    <path d="M104 6V90C104 104 108 114 114 122" stroke="${WHITE}" stroke-width="2.500" fill="none" opacity=".9"/>
    ${T(170, 28, 'なかで', 13)}${T(170, 50, '150〜180℃', 15, '#9c4030', 'middle', 700)}${tag(170, 74, 'きれい', null, null, 13)}
    ${tag(54, 156, 'フィルター', 62, 190)}${tag(170, 236, 'くうきを ふきこむ', null, null, 13)}`);

  add('pbag-step-cool', '320 256', 'つつをうえへひきあげながら、まわりからくうきをあててひやす。ポリプロピレンはしたむきにだしてみずでひやす', `
    ${bg(256, '#e3d9c6')}<path d="M162 0H320V256H162Z" fill="#cbdde0"/><rect y="206" width="320" height="50" fill="#a9a498"/>
    ${shadow(80, 208, 50, 5)}
    <path d="M44 180H116V206H44Z" fill="${ST}"/><path d="M44 180H54V206H44Z" fill="${SL}"/><path d="M62 172H98V181H62Z" fill="${SS}"/>
    <path d="M64 172C64 146 44 134 44 102V0H116V102C116 134 96 146 96 172Z" fill="${FILM}" opacity=".85"/><path d="M64 172C64 160 60 152 55 143H105C100 152 96 160 96 172Z" fill="${HOT}" opacity=".6"/><path d="M106 0H116V102C116 134 96 146 96 172H90C90 146 106 134 106 102Z" fill="${FD}" opacity=".5"/><path d="M53 44V100C53 112 56 122 61 130" stroke="${WHITE}" stroke-width="3.500" fill="none" stroke-linecap="round" opacity=".85"/>
    <path d="M14 152H42L52 162V174H14ZM146 152H118L108 162V174H146Z" fill="${SS}"/><path d="M14 152H42L46 156H14ZM146 152H118L114 156H146Z" fill="${SL}"/>
    ${arrow(44, 132, 35, 16, '#4f9fc9', 6)}${arrow(116, 132, -35, 16, '#4f9fc9', 6)}${arrow(28, 126, 15, 18, '#4f9fc9', 6)}${arrow(132, 126, -15, 18, '#4f9fc9', 6)}
    ${arrow(80, 58, 0, 50, '#e09d62', 11)}
    <path d="M204 36H276V62H204Z" fill="${ST}"/><path d="M204 36H214V62H204Z" fill="${SL}"/><path d="M222 61H258V70H222Z" fill="${SS}"/><path d="M212 0H222V36H212ZM258 0H268V36H258Z" fill="${SS}"/>
    <path d="M224 70C224 88 210 94 210 114V206H270V114C270 94 256 88 256 70Z" fill="#c4dfc9" opacity=".9"/><path d="M224 70C224 80 220 86 216 92H264C260 86 256 80 256 70Z" fill="${HOT}" opacity=".6"/><path d="M262 206V114C262 94 250 88 250 70H256C256 88 270 94 270 114V206Z" fill="#7fae8f" opacity=".6"/>
    <path d="M176 116H202V134H176ZM278 116H304V134H278Z" fill="#4f7fa8"/><path d="M176 116H202V121H176ZM278 116H304V121H278Z" fill="#7ba6c8"/>
    <path d="M202 124H278V130Q274 134 274 144V206H262V140Q240 146 218 140V206H206V144Q206 134 202 130Z" fill="#6fb0d2" opacity=".75"/><path d="M209 146V200M271 146V200" stroke="#dcedf1" stroke-width="2" stroke-dasharray="9 6"/>
    <path d="M184 196H296V212Q296 218 290 218H190Q184 218 184 212Z" fill="${SS}"/><path d="M190 200H290V206H190Z" fill="#8fc6de"/>
    ${arrow(240, 192, 180, 34, '#e09d62', 10)}
    ${tag(80, 18, 'うえへ', null, null, 13)}${tag(26, 104, 'かぜ', 28, 131)}${tag(297, 96, 'みず', 274, 128)}${tag(184, 172, 'した', 235, 174)}
    ${tag(80, 234, 'ポリエチレン', null, null, 13)}${tag(240, 234, 'ポリプロピレン', null, null, 13)}`);
})();
