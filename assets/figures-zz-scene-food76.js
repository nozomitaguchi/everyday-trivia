// 場面の図 food76：たまご（なかの つくり・おおきさ・うむ ところ・じゅせい・ほぞん）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const RED = '#b8503c';
  // たまご。高さ 40*s、(x, y) が下。下が まるい ほう
  const EG = 'M0 -40C9 -40 15 -25 15 -15C15 -5 8 0 0 0S-15 -5 -15 -15C-15 -25 -9 -40 0 -40Z';
  const egg = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="${EG}" fill="#e9c9a4"/><path d="M3 -39.500C10 -37 15 -24 15 -15C15 -5 8 0 0 0C-4 0 -8 -1 -10.500 -3C6 -3 12 -18 3 -39.500Z" fill="#d1a77c"/><ellipse cx="-6" cy="-27" rx="3" ry="6" transform="rotate(18 -6 -27)" fill="#f6e2c8"/></g>`;
  // めんどり（右むき、足もとが 0,0、高さ約 66）
  const HEN = `<path d="M-4 -10V0M7 -10V0M-8 0H1M3 0H12" stroke="#d99a4a" stroke-width="2.600" stroke-linecap="round"/><path d="M-33 -49C-29 -34 -16 -33 -5 -36C4 -39 6 -50 7 -57H23C23 -45 27 -31 20 -19C12 -6 -10 -5 -18 -15C-27 -24 -36 -36 -33 -49Z" fill="#dfae7c"/><path d="M23 -52C23 -45 27 -31 20 -19C12 -6 -10 -5 -18 -15C2 -10 18 -20 16 -48Z" fill="#c48f5e"/><path d="M-33 -49C-30 -38 -23 -34 -14 -34L-20 -24C-28 -30 -35 -40 -33 -49Z" fill="#a9744a"/><circle cx="15" cy="-56" r="8.500" fill="#e8bd90"/><path d="M-13 -28Q0 -36 10 -25Q0 -11 -13 -28Z" fill="#b27d50"/><path d="M9 -63C8 -69 13 -70 15 -66C17 -70 22 -68 20 -63Z" fill="#d2563f"/><path d="M23 -58L30 -55L23 -52Z" fill="#e5b844"/><path d="M21 -51Q25 -46 21 -44Q18 -47 21 -51Z" fill="#d2563f"/><circle cx="18" cy="-57" r="1.600" fill="${INK}"/><circle cx="14" cy="-53" r="1.900" fill="#e59a7c"/>`;
  const COCK = `<path d="M-3 -10V0M7 -10V0M-7 0H3M4 0H12" stroke="#d9a04a" stroke-width="2.600" stroke-linecap="round"/><path d="M-16 -22C-34 -22 -42 -38 -34 -54C-28 -62 -20 -60 -18 -54C-24 -50 -22 -38 -8 -34Z" fill="#2f6655"/><path d="M-16 -24C-28 -28 -32 -40 -26 -50C-22 -54 -17 -52 -16 -48C-20 -44 -16 -36 -6 -34Z" fill="#4f8f78"/><path d="M-20 -30C-16 -38 -4 -34 4 -42L10 -54H24C24 -40 26 -28 20 -18C12 -6 -8 -4 -16 -16Z" fill="#b5603a"/><path d="M24 -46C24 -34 26 -26 20 -18C12 -6 -8 -4 -16 -16C2 -10 16 -18 14 -46Z" fill="#93482a"/><path d="M8 -46C8 -62 24 -64 26 -54C27 -46 22 -38 22 -32C14 -28 4 -34 2 -40Z" fill="#e0a04f"/><path d="M-10 -26Q2 -34 10 -24Q2 -12 -10 -26Z" fill="#6b3524"/><path d="M10 -58C6 -66 11 -70 14 -65C15 -73 21 -72 21 -65C25 -70 29 -65 26 -58Z" fill="#d2563f"/><path d="M27 -54L35 -51L27 -48Z" fill="#e5b844"/><path d="M26 -48Q31 -42 26 -39Q22 -42 24 -48Z" fill="#d2563f"/><circle cx="21" cy="-54" r="1.700" fill="${INK}"/>`;
  const at = (x, y, s, art, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})">${art}</g>`;
  const hen = (x, y, s, f) => shadow(x, y, 24 * s, 4 * s) + at(x, y, s, HEN, f);
  const cock = (x, y, s, f) => shadow(x, y, 26 * s, 4 * s) + at(x, y, s, COCK, f);
  const use = (id, x, y, s, f = 1) => `<use href="#${id}" transform="translate(${x} ${y}) scale(${s * f} ${s})"/>`;
  const chick = (x, y, s) => at(x, y, s, `<path d="M-5 -2V6M5 -2V6M-9 6H-3M2 6H8" stroke="#d98a4a" stroke-width="2.200" stroke-linecap="round"/><path d="M-24 -20C-20 -14 -16 -16 -12 -18C-8 -26 14 -24 14 -10C14 0 6 2 -2 2C-14 2 -22 -8 -24 -20Z" fill="#f0cd5c"/><path d="M14 -10C14 0 6 2 -2 2C-8 2 -13 -1 -17 -5C0 0 8 -6 10 -20Q14 -16 14 -10Z" fill="#dcb03f"/><circle cx="8" cy="-25" r="11.500" fill="#f5d977"/><path d="M18 -28L26 -24L18 -21Z" fill="#d98a4a"/><circle cx="11" cy="-27" r="1.800" fill="${INK}"/><path d="M-10 -12Q-2 -18 3 -10Q-3 -2 -10 -12Z" fill="#dcb03f"/>`);
  const straw = (x, y, w) => `<path d="M${x - w} ${y - 10}Q${x} ${y + 4} ${x + w} ${y - 10}Q${x + w - 4} ${y + 9} ${x} ${y + 10}T${x - w} ${y - 10}Z" fill="#d9b565"/><path d="${[-0.8, -0.5, -0.2, 0.15, 0.45, 0.75].map((k, i) => `M${(x + w * k - 7).toFixed(0)} ${y + (i % 2 ? 6 : 1)}l14 ${i % 2 ? -7 : 5}`).join('')}" stroke="#b98f42" stroke-width="2" stroke-linecap="round"/><path d="M${x - w * 0.9} ${y - 7}l-7 -5M${x + w * 0.9} ${y - 7}l7 -5" stroke="#d9b565" stroke-width="2.500" stroke-linecap="round"/>`;
  const cross = (x, y, r, w = 6) => `<path d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" stroke="${WHITE}" stroke-width="${w + 3}" stroke-linecap="round"/><path d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" stroke="#c9634e" stroke-width="${w}" stroke-linecap="round"/>`;
  // だんめん。左が まるい ほう（気室）。長さ 196*s
  const E = 'M-98 0C-98 -46 -62 -77 -14 -77C40 -77 98 -45 98 0C98 45 40 77 -14 77C-62 77 -98 46 -98 0Z';
  const e = (k, c) => `<path transform="scale(${k} ${(1 - (1 - k) * 1.25).toFixed(4)})" d="${E}" fill="${c}"/>`;
  const cha = 'q4 -7 8 0t8 0t8 0';
  const chalaza = `<path d="M-49 0${cha}M41 0${cha}" stroke="#b9bd98" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-49 0${cha}M41 0${cha}" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const sec = (id, x, y, s, r = 0, germ = '') => `<clipPath id="${id}-c"><path transform="scale(.93 .912)" d="${E}"/></clipPath><g transform="translate(${x} ${y}) rotate(${r}) scale(${s}${r ? ` ${-s}` : ''})">${e(1, '#e2b98d')}<path d="M98 0C98 45 40 77 -14 77C-62 77 -98 46 -98 0C-90 40 -56 66 -14 66C36 66 86 38 98 0Z" fill="#c4936a"/>${e(0.945, '#fbe6df')}<g clip-path="url(#${id}-c)"><rect x="-100" y="-90" width="60" height="180" fill="#bfe0ee"/><path d="M110 -90H-58Q-82 0 -58 90H110Z" fill="#f4f6ec"/></g><ellipse cx="8" rx="65" ry="51" fill="#dde3c6"/><ellipse cx="5" cy="-4" rx="58" ry="44" fill="#e8ecd6"/>${chalaza}<circle cx="8" r="34" fill="#e59b2c"/><circle cx="5" cy="-3" r="30.500" fill="#f2b53c"/>${germ || '<path d="M-14 -12Q-8 -22 4 -24" stroke="#fbdf95" stroke-width="5" fill="none" stroke-linecap="round"/>'}</g>`;
  // うえから みた おさらの なまたまご
  const thin = 'M-62 4C-66 -20 -46 -38 -22 -38C0 -52 34 -46 46 -28C68 -18 70 14 50 28C34 48 4 42 -16 42C-42 44 -60 26 -62 4Z';
  const yolk = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e59b2c"/><circle cx="${x - r * 0.07}" cy="${y - r * 0.08}" r="${(r * 0.9).toFixed(1)}" fill="#f2b53c"/><path d="M${x - r * 0.62} ${y - r * 0.3}Q${x - r * 0.45} ${y - r * 0.62} ${x - r * 0.1} ${y - r * 0.7}" stroke="#fbdf95" stroke-width="${(r * 0.14).toFixed(1)}" fill="none" stroke-linecap="round"/>`;
  const plate = (x, y, r, c = '#7fa9c4', d = '#a9c8d8') => `<circle cx="${x + 3}" cy="${y + 6}" r="${r}" fill="#2a2924" opacity=".16"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r - 6}" fill="${d}"/>`;
  const jag = (x, y, r) => { let p = ''; for (let i = 0; i < 22; i++) { const a = i * Math.PI / 11, q = r * (i % 2 ? 0.78 + (i % 3) * 0.05 : 1 - (i % 4) * 0.04); p += `${i ? 'L' : 'M'}${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; } return `<path d="${p}Z" fill="${WHITE}"/>`; };
  const wood = (h, c = '#c69a74', d = '#b5895f') => `${bg(h, c)}<path d="M0 52H320M0 112H320M0 172H320M0 232H320" stroke="${d}" stroke-width="2"/>`;
  const barn = (h, y, wall = '#dcc3a0', d = '#c9ab84', floor = '#d3b777') => `${bg(h, wall)}<path d="${[40, 80, 120, 160, 200, 240, 280].map(x => `M${x} 0V${y}`).join('')}" stroke="${d}" stroke-width="2"/><rect y="${y}" width="320" height="${h - y}" fill="${floor}"/><rect y="${y - 5}" width="320" height="6" fill="#a9825a"/>`;
  const bits = (list, c = '#b99a58') => `<path d="${list.map(([x, y], i) => `M${x} ${y}l${i % 2 ? 10 : 8} ${i % 2 ? -4 : 4}`).join('')}" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`;
  const pack = (x, y, n, w, s) => `<path d="M${x - w / 2} ${y - 22}H${x + w / 2}L${x + w / 2 - 5} ${y}H${x - w / 2 + 5}Z" fill="#a9c6d2"/>${Array.from({ length: n }, (_, i) => egg(+(x - w / 2 + (i + 0.5) * (w / n)).toFixed(1), y - 4, s)).join('')}<path d="M${x - w / 2} ${y - 22}${`q${w / n / 2} 10 ${w / n} 0`.repeat(n)}L${x + w / 2 - 5} ${y}H${x - w / 2 + 5}Z" fill="#d6e9ef" opacity=".85"/>`;
  const label = (x, y, w, s, c = '#e09d62') => `<g class="lb"><rect x="${x - w / 2}" y="${y - 9}" width="${w}" height="18" rx="3" fill="${c}"/>${T(x, y + 4.600, s, 13, '#fff', 'middle', 700)}</g>`;
  const L2 = (x, y, a, b, c = '', al = 'middle') => T(x, y, a, 12.5, c, al, 700) + T(x, y + 16, b, 12, c, al);

  // ---------- きみの そう ----------
  add('eb-yolk-layers', '320 238', 'きみには、いろの こい そうと うすい そうが こうごに かさなった わが みえる ことが ある。てっぺんの はいから まんなかへ くだのような「ラテブラ」が のびる', `
    ${wood(238)}${shadow(58, 194, 44, 6)}${sec('eb-yolk-layers', 58, 162, 0.46)}
    <path d="M56 145L168 34M66 177L176 184" stroke="${WHITE}" stroke-width="2" stroke-dasharray="5 4"/>
    <circle cx="190" cy="112" r="88" fill="#2a2924" opacity=".14"/><circle cx="188" cy="108" r="88" fill="#e8ecd6"/>
    ${[76, 65, 54, 43, 32, 21].map((r, i) => `<circle cx="188" cy="108" r="${r}" fill="${i % 2 ? '#f8d57c' : '#eba42f'}"/>`).join('')}
    <path d="M184 34C185 60 186 80 184 92A15 15 0 1 0 192 92C190 80 191 60 192 34Z" fill="#fdf1cd"/><ellipse cx="188" cy="34" rx="15" ry="4.500" fill="${WHITE}"/>
    ${tag(110, 24, 'はい', 179, 34, 13)}${tag(274, 32, 'ラテブラ', 188, 66, 13)}
    ${tag(284, 116, 'こい そう', 246, 142)}${tag(274, 192, 'うすい そう', 236, 150)}
    ${tag(160, 219, 'いつも みえる わけでは ない', null, null, 13)}`);

  // ---------- カラザ ----------
  add('eb-parts', '320 256', 'きみの りょうはしの しろい ひも「カラザ」は、きみを たまごの まんなかに とめて おく', `
    ${room(256, 196, '#cfe0d6', '#c9a27c')}<rect x="14" y="26" width="62" height="70" rx="3" fill="#e9f4f6"/><path d="M45 26V96M14 61H76" stroke="${WHITE}" stroke-width="4"/>${plant(290, 192)}
    ${shadow(160, 242, 52, 7)}
    ${sec('eb-parts', 160, 114, 1.04, 90)}
    <path d="M104 176C112 206 132 218 146 220L138 242H182L174 220C188 218 208 206 216 176Q160 206 104 176Z" fill="#6a98bd"/><path d="M216 176C208 206 188 218 174 220L182 242H164L160 220C186 214 198 200 200 183Z" fill="#4f7fa8"/>
    ${arrow(182, 82, 180, 13, '#c9634e', 7)}${arrow(182, 160, 0, 13, '#c9634e', 7)}
    ${tag(262, 48, 'カラザ', 160, 77, 13)}${tag(262, 146, 'カラザ', 160, 167, 13)}
    ${tag(66, 126, 'まんなかに とめる', 128, 120)}`);

  // ---------- 6つの おおきさ ----------
  const SZ = [['LL', '70〜76', 73], ['L', '64〜70', 67], ['M', '58〜64', 61], ['MS', '52〜58', 55], ['S', '46〜52', 49], ['SS', '40〜46', 43]];
  add('eb-sizes', '320 208', 'たまごの おおきさの 6つの だん。LL 70〜76グラム、L 64〜70、M 58〜64、MS 52〜58、S 46〜52、SS 40〜46グラム', `
    ${bg(208, '#cfe0d6')}<path d="M0 20H320M0 60H320M0 100H320M40 0V20M120 0V20M200 0V20M280 0V20M80 20V60M160 20V60M240 20V60M40 60V100M120 60V100M200 60V100M280 60V100" stroke="#dfebe3" stroke-width="2"/>
    <rect y="112" width="320" height="96" fill="#b98a63"/><rect y="106" width="320" height="10" fill="#d5a472"/>
    <path d="M10 41H310" stroke="#8fae9c" stroke-width="1.500" stroke-dasharray="4 4"/>
    ${SZ.map(([a, b, g], i) => { const x = 35 + i * 50, s = 1.62 * Math.cbrt(g / 73); return `${shadow(x, 107, 21, 4)}${egg(x, 106, +s.toFixed(3))}<rect x="${x - 23}" y="122" width="46" height="46" rx="5" fill="${WHITE}"/>${T(x, 140, a, 15, RED, 'middle', 700)}${T(x, 159, b, 12)}`; }).join('')}
    ${tag(160, 188, 'グラム（6グラムずつ）', null, null, 13)}`);

  add('eb-sizes-why', '320 210', 'たまごは 40グラムから 76グラムまで 6グラムずつ 6つに わけ、はこや パックに その なまえを かく', `
    ${bg(210, '#dfe6e4')}<path d="M0 0H320V22H0Z" fill="#b7c3c8"/><path d="M40 22V36M110 22V36M180 22V36" stroke="#8a9aa3" stroke-width="6"/><path d="M26 36H54V42H26ZM96 36H124V42H96ZM166 36H194V42H166Z" fill="#f2dc8f"/>
    <rect y="112" width="320" height="98" fill="#b9a58c"/><rect y="106" width="320" height="8" fill="#5d6c75"/><rect y="114" width="320" height="62" fill="#7b8e98"/>
    <path d="M14 114H224V160H14Z" fill="#eef1ea"/><path d="M14 114H224V119H14Z" fill="#d5dcd6"/>
    ${SZ.slice().reverse().map(([a, , g], i) => { const x = 14 + 35 * i; return `${i % 2 ? `<path d="M${x} 119H${x + 35}V160H${x}Z" fill="#dbe7ec"/>` : ''}${egg(x + 17.5, 106, +(1.08 * Math.cbrt(g / 73)).toFixed(3))}${T(x + 17.5, 144, a, 14, RED, 'middle', 700)}`; }).join('')}
    <path d="${[0, 1, 2, 3, 4, 5, 6].map(i => `M${14 + 35 * i} 152V164`).join('')}M14 160H224" stroke="${INK}" stroke-width="1.600"/>
    ${[0, 1, 2, 3, 4, 5, 6].map(i => T(14 + 35 * i, 188, 40 + 6 * i, 12.5)).join('')}${T(119, 204, 'グラム', 12)}
    ${shadow(273, 107, 38, 4)}${pack(273, 106, 3, 74, 0.92)}${label(273, 95, 26, 'M')}
    ${tag(268, 42, 'パックに かく', 262, 88)}`);

  // ---------- きみは おなじ ----------
  add('eb-yolk-same', '320 226', 'おおきい たまごも ちいさい たまごも、きみの おもさは ほとんど おなじ。ちがうのは しろみの りょう', `
    ${wood(226, '#8fb0a0', '#80a392')}
    ${[[82, 1.03, 1.62, 'L'], [238, 0.79, 1.46, 'S']].map(([x, k, s, n]) => `${plate(x, 108, 73, '#e4e1d8', '#5b87a4')}<g transform="translate(${x} 108) scale(${k})"><path d="${thin}" fill="#dfe8e2"/><path transform="scale(.76)" d="${thin}" fill="#fbfbf2"/></g>${yolk(x, 108, 21)}${egg(x + 56, 60, s * 0.8, 14)}${label(x - 52, 32, 26, n, '#c9634e')}`).join('')}
    <g class="lb"><circle cx="160" cy="108" r="13" fill="${WHITE}"/><path d="M153 104.500H167M153 111.500H167" stroke="${RED}" stroke-width="3" stroke-linecap="round"/></g>
    ${tag(82, 173, 'しろみ おおい', 62, 140)}${tag(238, 173, 'しろみ すくない', 224, 133)}
    ${tag(160, 207, 'きみは ほとんど おなじ おもさ', null, null, 13)}`);

  // ---------- ニワトリの とし（たまごの重さが 1 → 約1.9 倍になる長さ） ----------
  add('eb-hen-age', '320 218', 'うみはじめた ころの たまごは ちいさく、ニワトリが としを とると だんだん おおきく なり、さいごには ばい ちかくに なる', `
    ${bg(218, '#d7e6ee')}${cloud(110, 26, 0.8)}${sun(292, 28, 12)}<path d="M0 70Q80 50 160 68T320 60V218H0Z" fill="#a9c587"/><path d="M0 104Q160 90 320 104V218H0Z" fill="#cdb67f"/>
    <path d="M0 72H320M0 86H320" stroke="#b98a63" stroke-width="4"/><path d="M14 62V104M94 62V100M214 62V100M306 62V104" stroke="#a57a58" stroke-width="6"/>
    ${hen(48, 122, 0.88)}${hen(154, 122, 0.98)}${hen(262, 122, 1.08)}
    ${[[52, 1], [158, 1.12], [264, 1.24]].map(([x, k]) => `${egg(x, 176, +(1.02 * k).toFixed(3))}${straw(x, 174, 32)}`).join('')}
    ${next(102, 156)}${next(208, 156)}
    ${tag(52, 200, 'うみはじめ')}${tag(246, 200, 'おもさは ばい ちかく')}`);

  // ---------- みてみよう：ゆでたまご ----------
  add('eb-look-boiled', '320 226', 'ゆでたまごの から を むいたら、まるい ほうと とがった ほうの どちらに へこみが あるか、よそうして から みる', `
    ${room(226, 60, '#dfe9dc', '#c9a27c')}<path d="M0 116H320M0 176H320" stroke="#b58c66" stroke-width="2"/>
    ${person(284, 84, 1.7, { top: '#5f9f7f', legs: false })}<path d="M238 61H320V84H238Z" fill="#c9a27c"/>
    ${shadow(160, 172, 122, 13, 0.18)}<ellipse cx="160" cy="162" rx="122" ry="16" fill="#55839f"/><ellipse cx="160" cy="158" rx="122" ry="16" fill="#8fb5cb"/>
    <path d="M150 54C206 54 250 84 250 110C250 138 206 162 150 162C116 162 92 152 82 134Q76 126 76 109T82 82C92 64 116 54 150 54Z" fill="#fbfaf4"/><path d="M250 110C250 138 206 162 150 162C116 162 92 152 82 134Q79 130 77 122C96 142 124 150 156 148C200 146 240 130 250 110Z" fill="#dcdcd2"/><ellipse cx="87" cy="108" rx="10" ry="25" fill="#e9e9e0"/><path d="M87 83C81 83 77 94 77 108S81 133 87 133Q93 122 93 108T87 83Z" fill="#bfc5bf"/>
    <path d="M128 70Q150 62 176 68" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>
    ${[[22, 188, 1], [44, 200, 0.8], [292, 184, 0.9], [274, 200, 0.7]].map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-14 2L-8 -8L2 -5L8 -10L14 1L6 8L-4 5Z" fill="#e2b98d"/><path transform="translate(${x} ${y}) scale(${s})" d="M-14 2L-4 5L6 8L14 1L13 5L6 12L-5 9Z" fill="#b98a63"/>`).join('')}
    ${tag(44, 72, 'まるい ほう', 98, 74)}${tag(268, 150, 'とがった ほう', 247, 116)}
    ${tag(130, 24, 'へこみは どっち？', null, null, 15)}${tag(160, 204, 'ゆでるのは おとな', null, null, 13)}`);

  add('eb-look-whites', '320 240', 'おとなが たまごを わったら、もりあがった しろみと、ひろがる さらさらの しろみの さかいめを さがす。パックの エルや エムの もじと たまごの おおきさも くらべる', `
    ${bg(240, '#f3e2cc')}<rect x="196" y="14" width="66" height="54" rx="3" fill="#cfe6ec"/><path d="M229 14V68M196 41H262" stroke="${WHITE}" stroke-width="4"/>
    ${person(70, 116, 2.2, { top: '#6a98bd', legs: false })}${person(140, 112, 1.6, { top: '#e5b844', legs: false, long: true, hair: '#6b4a35' })}
    <path d="M0 88H320V240H0Z" fill="#b98a63"/><path d="M0 88H320V97H0Z" fill="#cda27a"/>
    ${shadow(112, 178, 104, 12)}<ellipse cx="112" cy="156" rx="104" ry="37" fill="#55839f"/><ellipse cx="112" cy="152" rx="104" ry="37" fill="#8fb5cb"/>
    <path d="M26 154C22 134 60 126 92 127C130 120 190 128 200 148C204 168 160 180 116 179C70 182 30 174 26 154Z" fill="#e0ebe8"/>
    <path d="M56 152C54 133 84 126 112 126S168 134 168 152C168 166 140 171 112 171S58 166 56 152Z" fill="#c5cfb6"/><path d="M58 149C58 133 84 124 112 124S166 133 166 149C166 162 140 167 112 167S58 162 58 149Z" fill="#fbfbf0"/>
    <ellipse cx="112" cy="146" rx="24" ry="16" fill="#e59b2c"/><ellipse cx="110" cy="142" rx="23" ry="15" fill="#f2b53c"/><path d="M96 140Q99 132 110 131" stroke="#fbdf95" stroke-width="4" fill="none" stroke-linecap="round"/>
    <ellipse cx="112" cy="149" rx="57" ry="23.500" fill="none" stroke="#c9634e" stroke-width="2.400" stroke-dasharray="5 4"/>
    ${shadow(266, 164, 46, 5)}${pack(252, 162, 3, 66, 0.78)}${label(252, 151, 26, 'L')}${egg(302, 164, 0.9)}
    ${tag(112, 202, 'さかいめは どこ？', 126, 172, 13)}${tag(262, 188, 'もじと おおきさ')}
    ${tag(258, 224, 'わるのは おとな')}`);

  // ---------- めんどりだけで うむ ----------
  add('eg-hen-alone', '320 228', 'めんどりは、おんどりが いなくても たまごを うむ。スーパーの たまごは、ほとんどが じゅせいして いない むせいらん', `
    ${barn(228, 150)}<path d="M0 0H320V12H0Z" fill="#a9825a"/>
    ${shadow(84, 170, 46, 7)}${at(82, 166, 1.62, HEN)}${egg(156, 170, 1.150)}${straw(108, 176, 92)}
    <circle cx="256" cy="80" r="50" fill="#efe3cc"/><g opacity=".4">${at(260, 116, 1.05, COCK, -1)}</g>${cross(256, 82, 25)}
    ${tag(38, 28, 'めんどり', 88, 72, 13)}${tag(256, 24, 'おんどり', null, null, 13)}
    ${tag(168, 106, 'むせいらん', 157, 142)}${bits([[20, 196], [70, 212], [292, 170], [300, 206]])}
    ${tag(178, 205, 'おんどりが いなくても たまごは うめる')}`);

  add('eg-one-a-day', '320 226', 'さいらんけいは 1にちに だいたい 1こ たまごを うむ。うまない ひも あるので、1ねんで 300こ くらい', `
    ${barn(226, 158)}
    <rect x="13" y="40" width="300" height="70" rx="5" fill="#2a2924" opacity=".14"/><rect x="10" y="36" width="300" height="70" rx="5" fill="${WHITE}"/><path d="M10 54V41Q10 36 15 36H305Q310 36 310 41V54Z" fill="#c9634e"/>
    <path d="${[1, 2, 3, 4, 5, 6].map(i => `M${(10 + i * 42.857).toFixed(1)} 54V106`).join('')}" stroke="#e2d9c6" stroke-width="1.500"/>
    ${[1, 2, 3, 4, 5, 6, 7].map(n => { const x = +(31.4 + (n - 1) * 42.857).toFixed(1); return T(x, 49.5, n, 13, '#fff', 'middle', 700) + (n === 4 ? T(x, 85, 'なし', 13) : egg(x, 101, 0.98)); }).join('')}
    ${tag(160, 19, '1にちに だいたい 1こ', null, null, 14)}
    ${hen(52, 200, 1.12)}${egg(106, 203, 0.95)}${straw(106, 204, 26)}
    ${tag(204, 130, 'うまない ひも ある', 160, 95)}
    ${bits([[150, 166], [294, 170], [16, 212]])}${tag(222, 192, '1ねんで 300こ くらい', null, null, 14)}`);

  // ---------- たまごが できる みち ----------
  {
    const rows = [['ろうとぶ（いりぐち）', 'きみが はいる', '15〜17ふん'], ['ぼうだいぶ', 'しろみが つく', '3じかん'], ['きょうぶ', 'まくが つく', '75ふん'], ['らんかくせんぶ', 'からが つく', '20じかん いじょう']];
    const in4 = (y, k) => `<g transform="translate(58 ${y})">${k > 2 ? '<ellipse rx="22" ry="25" fill="#dcb285"/><ellipse cx="-1" cy="-1" rx="20" ry="23" fill="#ecd0ae"/>' : ''}${k > 1 ? '<ellipse rx="18.500" ry="21.500" fill="#d98a86"/>' : ''}<ellipse rx="16.500" ry="19.500" fill="#f4f6ec"/>${yolk(0, 1, 10)}</g>`;
    add('eg-oviduct', '320 286', 'きみが おくりだされてから、しろみ、まく、からが じゅんに ついて、25〜26じかんで たまごが できる', `
      ${bg(286, '#f3d3c4')}<path d="M0 0H112Q124 70 112 140T118 286H0Z" fill="#eab9ab"/>
      ${[[30, 10, 9], [46, 6, 7], [84, 8, 8], [70, 4, 6]].map(([x, y, r]) => yolk(x, y, r)).join('')}
      <path d="M22 26Q40 38 40 56C28 76 26 104 34 124C38 134 38 142 34 150C30 164 32 176 34 184C18 204 20 238 44 250V286H72V250C96 238 98 204 82 184C84 176 86 164 82 150C78 142 78 134 82 124C90 104 88 76 76 56Q76 38 94 26Q58 40 22 26Z" fill="#cf7f78"/>
      <path d="M32 33Q46 44 46 58C34 78 32 104 40 122C44 134 44 142 40 152C37 164 38 176 40 186C26 206 28 234 50 246V286H66V246C88 234 90 206 76 186C78 176 79 164 76 152C72 142 72 134 76 122C84 104 82 78 70 58Q70 44 84 33Q58 44 32 33Z" fill="#f1b5aa"/>
      ${yolk(58, 47, 11)}${in4(98, 1)}${in4(160, 2)}${in4(217, 3)}
      ${[68, 127, 188].map(y => arrow(58, y + 7, 180, 4, RED, 5)).join('')}${arrow(58, 274, 180, 12, RED, 7)}
      ${rows.map(([a, b, c], i) => { const y = [18, 74, 130, 186][i]; return `<rect x="108" y="${y}" width="206" height="48" rx="8" fill="${WHITE}"/>${num(121, y + 24, i + 1)}${T(135, y + 20, a, 13.5, '', 'start', 700)}${T(135, y + 39, b, 12, '', 'start')}${T(308, y + 39, c, 12, RED, 'end', i === 3 ? '' : 700)}`; }).join('')}
      ${tag(212, 260, 'ぜんぶで 25〜26じかん', null, null, 14)}`);
  }

  // ---------- しゅけい のうじょう ----------
  add('eg-breeder-farm', '320 228', 'ひよこに なる たまご（しゅらん）は、おんどりと めんどりを かう しゅけいのうじょうで うまれる', `
    ${bg(228, '#d7e6ee')}${cloud(40, 28, 0.8)}${cloud(286, 34, 0.8)}<path d="M0 132H320V228H0Z" fill="#a9c587"/>
    <path d="M22 176V76L160 24L298 76V176Z" fill="#c9634e"/><path d="M160 24L298 76V176H286V84L160 38L34 84V176H22V76Z" fill="#a94c3b"/><path d="M40 176V88H280V176Z" fill="#7d5639"/><path d="M40 88H280V100H40Z" fill="#6b4830"/><path d="M100 100V176M160 100V176M220 100V176" stroke="#8a6245" stroke-width="3"/>
    <path d="M10 82L160 24L310 82" stroke="${WHITE}" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 172H320V228H0Z" fill="#d3b777"/>
    ${cock(76, 186, 1.18)}${hen(142, 184, 0.98)}${hen(204, 184, 0.98, -1)}${egg(248, 184, 0.8, -8)}${egg(263, 184, 0.8, 8)}${straw(256, 184, 30)}
    ${tag(160, 72, 'しゅけい のうじょう', null, null, 13)}
    ${tag(62, 210, 'おんどり', 72, 160, 13)}${tag(168, 210, 'めんどり', null, null, 13)}<g class="lb"><path d="M156 201L144 164M180 201L200 164" stroke="${INK}" stroke-width="1.300"/><circle cx="144" cy="164" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><circle cx="200" cy="164" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>${tag(260, 210, 'しゅらん', 255, 172, 13)}`);

  // ---------- のうじょうから スーパーへ ----------
  {
    const cell = (x, y, n, c, f, art, a, b) => `<rect x="${x}" y="${y}" width="150" height="112" fill="${c}"/><rect x="${x}" y="${y + 58}" width="150" height="54" fill="${f}"/>${art}${num(x + 15, y + 15, n)}<rect x="${x + 2}" y="${y + 72}" width="146" height="36" rx="7" fill="${WHITE}"/>${T(x + 75, y + 87, a, 12.5, '', 'middle', 700)}${T(x + 75, y + 102.5, b, 11.5)}`;
    add('eg-farm-flow', '320 300', 'しゅけいのうじょうで うまれた しゅらんは、ふかじょうで 21にち あたためられて ひよこに。めすが そだてられ、せいけいのうじょうで うんだ たまごが スーパーへ', `<defs><g id="eg-farm-flow-h">${HEN}</g><g id="eg-farm-flow-e">${egg(0, 0, 0.5)}</g></defs>
      ${bg(300, '#7f9a8b')}
      ${cell(6, 6, 1, '#d7e6ee', '#d3b777', `<path d="M36 64V32L82 12L128 32V64Z" fill="#e0b9a0"/>${at(66, 72, 0.76, COCK)}${use('eg-farm-flow-h', 110, 72, 0.72, -1)}${use('eg-farm-flow-e', 139, 74, 0.9)}`, 'しゅけい のうじょう', 'おんどりと めんどり')}
      ${cell(164, 6, 2, '#f7dcb4', '#cfae84', `<rect x="192" y="14" width="76" height="60" rx="5" fill="#8a9aa3"/><rect x="198" y="20" width="64" height="48" rx="3" fill="#fbd79a"/><path d="M198 44H262M198 67H262" stroke="#b98a63" stroke-width="3"/>${[210, 230, 250].map(x => use('eg-farm-flow-e', x, 43, 1) + use('eg-farm-flow-e', x, 66, 1)).join('')}${chick(288, 70, 0.72)}`, 'ふかじょう', '21にち、37ど くらい')}
      ${cell(6, 124, 3, '#dfe9dc', '#d3b777', `${chick(48, 188, 0.74)}${arrow(84, 178, 90, 10, '#e09d62', 6)}${use('eg-farm-flow-h', 116, 194, 0.84)}`, 'そだてる のうじょう', '120にちまで（めすだけ）')}
      ${cell(164, 124, 4, '#ecd9b8', '#d3b777', `${use('eg-farm-flow-h', 206, 192, 0.76)}${use('eg-farm-flow-h', 252, 192, 0.76)}${use('eg-farm-flow-e', 284, 193, 1.2)}${use('eg-farm-flow-e', 300, 193, 1.2)}`, 'せいけい のうじょう', 'たまごを うむ')}
      <g fill="${WHITE}"><circle cx="160" cy="62" r="10"/><circle cx="160" cy="180" r="10"/><circle cx="160" cy="122" r="10"/></g>${next(157, 62)}${next(157, 180)}<path d="M166 117L155 127M155 119.500V127.500H163" stroke="#c97f3e" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="6" y="242" width="308" height="52" fill="#dfe9ec"/><path d="M6 242H314V248H6Z" fill="#5f9f7f"/><path d="M6 248${'q11 9 22 0'.repeat(14)}V246H6Z" fill="#4a8468"/><rect x="6" y="284" width="308" height="10" fill="#8fa6b0"/>
      <g><circle cx="238" cy="239" r="10" fill="${WHITE}"/><path d="M231 236H245L238 244Z" fill="#c97f3e" stroke="#c97f3e" stroke-width="2" stroke-linejoin="round"/></g>
      ${pack(52, 285, 4, 68, 0.62)}${T(98, 270, 'スーパーへ', 13.5, '', 'start', 700)}${tag(236, 268, 'おんどりは いない')}`);
  }

  // ---------- じゅせいの ばしょ ----------
  add('eg-fertilize-where', '320 252', 'じゅせいが おきるのは、らんかんの いりぐち（ろうとぶ）。しろみや からが つくのは その あと。せいしは 10か〜2しゅうかん ほど ためて おける', `
    ${barn(252, 204)}
    <path d="M136 190V222M176 190V222M126 222H146M166 222H186" stroke="#d99a4a" stroke-width="7" stroke-linecap="round"/>
    <path d="M30 46L12 53L30 60Z" fill="#e5b844"/><path d="M34 32C26 18 38 12 44 22C48 8 60 12 58 24C68 18 72 28 64 36Z" fill="#d2563f"/><path d="M34 66Q26 82 36 84Q44 78 40 66Z" fill="#d2563f"/>
    <path d="M28 54C28 20 76 18 80 54C82 76 108 78 146 72C204 64 262 62 306 26C318 74 304 128 264 164C222 204 116 208 76 168C46 138 28 100 28 54Z" fill="#dfae7c"/><path d="M306 26C318 74 304 128 264 164C222 204 116 208 76 168C62 154 50 138 42 120C80 172 160 186 226 156C274 132 298 84 306 26Z" fill="#c48f5e"/>
    <circle cx="46" cy="50" r="4" fill="${INK}"/><circle cx="58" cy="62" r="5" fill="#e59a7c"/>
    <path d="M86 128C84 98 130 88 176 88C226 88 276 78 290 78C290 122 258 154 210 164C150 174 90 168 86 128Z" fill="#f7dccd"/>
    ${yolk(100, 116, 9)}${yolk(113, 106, 7)}${yolk(97, 132, 7)}${yolk(111, 146, 5)}
    <path d="M116 112Q128 122 116 146Q134 142 146 136C160 130 166 116 180 118C196 122 198 142 214 140C234 136 240 112 296 92" fill="none" stroke="#cf7f78" stroke-width="25" stroke-linejoin="round"/>
    <path d="M120 112Q130 128 120 146Q136 140 146 136C160 130 166 116 180 118C196 122 198 142 214 140C234 136 240 112 296 92" fill="none" stroke="#f1b5aa" stroke-width="17"/>
    ${yolk(134, 131, 9.500)}<circle cx="134" cy="131" r="17" fill="none" stroke="${RED}" stroke-width="2.600" stroke-dasharray="5 3"/>
    <g transform="translate(196 131) rotate(50)"><ellipse rx="14" ry="10.500" fill="#e2b98d"/><ellipse rx="12" ry="8.500" fill="#f4f6ec"/>${yolk(0, 0, 5.500)}</g>
    <circle cx="256" cy="105" r="10" fill="${WHITE}"/><circle cx="256" cy="105" r="10" fill="none" stroke="#6a98bd" stroke-width="2.400"/><path d="M250 102q2 -2 4 0t4 0M253 107q2 -2 4 0t4 0" stroke="#4f7fa8" stroke-width="1.500" fill="none" stroke-linecap="round"/><path d="M249.500 102h.1M252.500 107h.1" stroke="#4f7fa8" stroke-width="3" stroke-linecap="round"/>
    ${tag(134, 28, 'じゅせいは ここ', 134, 114, 13)}${tag(48, 116, 'いりぐち', 119, 134)}
    ${tag(88, 190, 'しろみ・から は この あと', 190, 140)}
    ${tag(226, 214, 'せいしを ためる ところ', 256, 114)}${tag(232, 237, '10か〜2しゅうかん')}`);

  // ---------- さいぼうが わかれる ----------
  {
    let cells = ''; [[0, 1], [7.4, 6], [14.6, 12], [21.8, 18], [28.6, 25]].forEach(([r, n]) => { for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n + r * 0.13; cells += `M${(254 + r * Math.cos(a)).toFixed(1)} ${(98 + r * Math.sin(a)).toFixed(1)}h.1`; } });
    const d = (x, m) => `${yolk(x, 98, 23)}<circle cx="${x}" cy="98" r="15" fill="#fff8e4"/>${m ? `<path d="${m}" stroke="#d9ab62" stroke-width="2" stroke-linecap="round"/>` : ''}`;
    add('eg-cells-before-lay', '320 210', 'じゅせいすると 3じかんで わかれはじめ、うまれる ときには、もう たくさんの さいぼうに なって いる', `
      ${bg(210, '#eab9ab')}<path d="M0 0H320V44Q240 60 160 46T0 48Z" fill="#dfae7c"/><path d="M0 164Q90 150 170 164T320 158V210H0Z" fill="#d99a8e"/>
      <path d="M0 58C50 52 90 66 140 62S200 40 256 42S310 50 320 52V146C300 154 270 156 246 154C200 150 180 134 140 134S50 144 0 138Z" fill="#cf7f78"/><path d="M0 66C50 60 90 74 140 70S204 48 256 50S310 58 320 60V138C300 146 270 148 246 146C204 142 180 126 140 126S50 136 0 130Z" fill="#f4c6bb"/>
      ${d(34)}${d(100, 'M100 85V111')}${d(166, 'M166 85V111M153 98H179')}
      ${yolk(254, 98, 43)}<circle cx="254" cy="98" r="34" fill="#d9ab62"/><path d="${cells}" stroke="#fff8e4" stroke-width="6.200" stroke-linecap="round"/>
      ${arrow(75, 98, 90, 8, RED, 6)}${arrow(141, 98, 90, 8, RED, 6)}${arrow(208, 98, 90, 8, RED, 6)}
      ${tag(140, 23, 'めんどりの からだの なかで', null, null, 13)}
      ${tag(38, 154, 'じゅせい', 34, 111)}${tag(91, 188, '3じかんで わかれはじめる', 100, 112)}
      ${tag(250, 164, 'うまれる とき')}${tag(250, 188, 'たくさんの さいぼう')}`);
  }

  // ---------- しろい てん ----------
  add('eg-germ-spot', '320 238', 'たまごを わると、きみの てっぺんに すこし いろの ちがう しろい てん（はい）が ある。かるいので いつも うえに くる', `
    ${wood(238, '#d3ac84', '#c39a70')}
    ${plate(104, 118, 90)}<g transform="translate(102 118) scale(1.12)"><path d="${thin}" fill="#e6efe9"/><path transform="scale(.8)" d="${thin}" fill="#fbfbf2"/></g>${yolk(104, 116, 36)}<circle cx="106" cy="114" r="4.500" fill="${WHITE}"/><circle cx="106" cy="114" r="11" fill="none" stroke="#c9634e" stroke-width="2.200"/>
    <circle cx="256" cy="132" r="50" fill="#2a2924" opacity=".12"/><circle cx="254" cy="128" r="50" fill="#dcebee"/>
    <path d="M211 154A50 50 0 0 0 297 154Z" fill="#c9a27c"/><path d="M214 116Q216 156 254 158T294 116Z" fill="#6a98bd"/><path d="M218 121Q222 152 254 153T290 121Z" fill="#e6efe9"/><path d="M228 122Q230 110 254 110T280 122V142H228Z" fill="#fbfbf2"/><path d="M233 134Q233 108 254 108T275 134Q270 148 254 148T233 134Z" fill="#e59b2c"/><path d="M233 131Q234 108 254 108T272 130Q266 142 252 142T233 131Z" fill="#f2b53c"/><path d="M246 109Q254 105 262 109Q254 113 246 109Z" fill="${WHITE}"/>
    ${tag(238, 34, 'しろい てん（はい）', 106, 114, 13)}<g class="lb"><path d="M246 44L254 108" stroke="${INK}" stroke-width="1.300"/><circle cx="254" cy="108" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>
    ${tag(240, 196, 'かるいので いつも うえ', null, null, 12)}${tag(98, 222, 'むせいらんにも ある', null, null, 13)}`);

  add('eg-disc-compare', '320 230', 'じゅせいして いない たまごの しろい てんは、ふちが ぎざぎざの まっしろな てん。じゅせいした たまごでは、うすい しろい わっかに みえ、おおきく、ふちが なめらか', `
    ${bg(230, '#8fb0a0')}<path d="M160 0H320V230H160Z" fill="#c69a74"/>
    ${plate(80, 104, 74, '#e4e1d8', '#f1f3ea')}${plate(240, 104, 74, '#e4e1d8', '#f1f3ea')}
    ${yolk(80, 104, 58)}${yolk(240, 104, 58)}
    ${jag(80, 106, 15)}
    <circle cx="240" cy="106" r="29" fill="#fdf0cb"/><circle cx="240" cy="106" r="19" fill="#f4c562"/><circle cx="240" cy="106" r="5.500" fill="${WHITE}"/>
    ${tag(80, 20, 'むせいらん', null, null, 13)}${tag(240, 20, 'じゅせいらん', null, null, 13)}
    ${tag(80, 188, 'まっしろな てん', 80, 116)}${T(80, 217, 'ふちが ぎざぎざ', 12.5)}
    ${tag(240, 188, 'うすい わっか', 240, 130)}${T(240, 217, 'おおきく、ふちが なめらか', 11.5)}`);

  // ---------- カラザは はい では ない ----------
  add('eg-chalaza', '320 244', 'きみの りょうはしに ついて いる しろい ひもは カラザ。きみを まんなかに とめて おく もので、ひよこの もと（はい）では ない', `
    ${barn(244, 128)}${shadow(160, 202, 140, 12)}<path d="M18 138Q160 170 302 138Q300 204 160 206T18 138Z" fill="#c19a4c"/>
    ${sec('eg-chalaza', 160, 112, 1.06, 0, `<ellipse cx="6" cy="-30.500" rx="9" ry="3.800" fill="${WHITE}"/>`)}
    ${straw(160, 188, 146)}<path d="M30 170l22 12M58 192l24 -10M96 180l22 14M200 196l24 -12M238 180l22 10M268 184l20 -14" stroke="#e8cc85" stroke-width="3" stroke-linecap="round"/>
    ${tag(86, 18, 'はい（ひよこの もと）', 166, 80, 12, '#2f7a58')}
    <g class="lb"><path d="M160 214L122 114M160 214L217 114" stroke="${INK}" stroke-width="1.300"/><circle cx="122" cy="113" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><circle cx="217" cy="113" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>
    ${tag(160, 205, 'カラザ（きみを とめる）', null, null, 13)}${tag(160, 229, 'ひよこの もとでは ない', null, null, 12)}`);

  // ---------- あたためる ----------
  add('eg-incubate', '320 246', 'ふかじょうでは 21にち、37ど くらいで あたためる。しめりけも いり、たまごの むきを 1にちに なんかいも かえる', `
    ${room(246, 186, '#dfe6e4', '#b9c3c6')}
    ${shadow(120, 200, 104, 7)}<rect x="18" y="36" width="204" height="164" rx="8" fill="#8a9aa3"/><path d="M210 36H214Q222 36 222 44V192Q222 200 214 200H210Z" fill="#6f7f88"/><rect x="30" y="48" width="172" height="140" rx="4" fill="#fbdca6"/><rect x="30" y="48" width="172" height="10" fill="#fff0c4"/>
    ${[108, 156].map((y, j) => `<g transform="rotate(${j ? 6 : -6} 116 ${y})">${[52, 84, 116, 148, 180].map(x => `<g transform="rotate(180 ${x} ${y - 17})">${egg(x, y, 0.88)}</g>`).join('')}<path d="M36 ${y - 12}H196V${y + 1}H36Z" fill="#6a98bd"/><path d="M36 ${y - 12}H196V${y - 8}H36Z" fill="#a9c8d8"/></g>`).join('')}
    <rect x="72" y="176" width="88" height="11" rx="3" fill="#6f7f88"/><path d="M75 176H157V181H75Z" fill="#8fc0dc"/>${drop(86, 170, 2.6)}${drop(146, 170, 2.6)}
    <path d="M96 66A24 24 0 0 1 134 66" stroke="${RED}" stroke-width="3.500" fill="none"/><path d="M89 74L91 61L101 69Z" fill="${RED}"/><path d="M141 74L139 61L129 69Z" fill="${RED}"/>
    <rect x="263" y="50" width="16" height="92" rx="8" fill="${WHITE}"/><circle cx="271" cy="144" r="14" fill="${WHITE}"/><circle cx="271" cy="144" r="10" fill="#c9634e"/><path d="M271 144V74" stroke="#c9634e" stroke-width="7" stroke-linecap="round"/><path d="M283 64h6M283 74h9M283 84h6M283 94h6M283 104h6M283 114h6" stroke="#7b8e98" stroke-width="2"/>
    ${tag(120, 19, 'ふかきで 21にち あたためる', null, null, 13)}${tag(270, 174, '37ど くらい')}
    ${tag(250, 204, 'しめりけも ひつよう', 154, 179, 11.5)}${tag(122, 229, 'むきを 1にちに なんかいも かえる')}`);

  // ---------- けんらん（たまごは まるい ほうが 下、そこから ひかり） ----------
  {
    const lamp = x => `${shadow(x, 178, 42, 5, 0.3)}<path d="M${x - 24} 138H${x + 24}L${x + 32} 176H${x - 32}Z" fill="#6f7f88"/><path d="M${x + 8} 138H${x + 24}L${x + 32} 176H${x + 12}Z" fill="#56656e"/><ellipse cx="${x}" cy="138" rx="24" ry="6" fill="#fff3c4"/>`;
    const S = 2.25;
    add('eg-candle', '320 236', 'あたためて 10か くらいで ひかりを あてると、むせいらんは あかるく すけて、そだって いる たまごは なかが くらく みえる', `<defs><clipPath id="eg-candle-c"><path transform="translate(236 137) scale(${S})" d="${EG}"/></clipPath></defs>
      ${bg(236, '#34394a')}<path d="M0 168H320V236H0Z" fill="#4a4550"/><path d="M0 168H320V173H0Z" fill="#5d5764"/>
      <circle cx="84" cy="96" r="72" fill="#ffe9a8" opacity=".12"/><circle cx="84" cy="96" r="58" fill="#ffe9a8" opacity=".16"/><circle cx="236" cy="104" r="56" fill="#ffd98a" opacity=".08"/>
      ${lamp(84)}${lamp(236)}
      <path transform="translate(84 137) scale(${S})" d="${EG}" fill="#ffdf9a"/><path transform="translate(84 134) scale(${S * 0.88})" d="${EG}" fill="#ffefc0"/><circle cx="84" cy="96" r="17" fill="#fbcf70" opacity=".75"/><path d="M58 128Q84 114 110 128Q98 137 84 137T58 128Z" fill="#fffbe6"/>
      <path transform="translate(236 137) scale(${S})" d="${EG}" fill="#d99a55"/><g clip-path="url(#eg-candle-c)"><path d="M200 40H272V112Q252 124 236 118T200 112Z" fill="#6e3b2c"/><path d="M200 40H272V60Q236 74 200 66Z" fill="#8f5236"/><ellipse cx="238" cy="96" rx="17" ry="13" fill="#4a2622"/><path d="M238 96Q226 80 212 78M226 82Q222 72 224 64M238 96Q250 78 262 80M248 82Q252 72 246 62M238 98Q222 108 208 104M240 100Q254 108 268 102" stroke="#b2543f" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M200 124Q236 134 272 124V140H200Z" fill="#ffe2a0"/></g>
      ${tag(160, 20, '10か くらいで ひかりを あてる', null, null, 13)}
      ${tag(84, 194, 'むせいらん', null, null, 13)}${T(84, 221, 'あかるく すける', 13, '#fff')}
      ${tag(236, 194, 'そだって いる', null, null, 13)}${T(236, 221, 'なかが くらい', 13, '#fff')}`);
  }

  // ---------- ふか しない わけ ----------
  add('eg-store-eggs', '320 232', 'スーパーの たまごは、めんどりが おんどりと あえない ことと、ひくい おんどで ほぞんされる ことが おおいので、ふかしない', `
    ${bg(232, '#dcc3a0')}<path d="M40 0V150M80 0V150M120 0V150" stroke="#c9ab84" stroke-width="2"/><path d="M0 150H162V232H0Z" fill="#d3b777"/><path d="M162 0H320V232H162Z" fill="#cfdfe6"/><path d="M162 184H320V232H162Z" fill="#a9b9c0"/>
    ${hen(42, 160, 1.05)}<g opacity=".45">${at(122, 160, 0.98, COCK, -1)}</g><path d="M80 88V164" stroke="#a9825a" stroke-width="5"/>${cross(116, 126, 20, 5)}
    <rect x="159" width="6" height="232" fill="${WHITE}"/>
    ${shadow(242, 188, 62, 6)}<path d="M184 48H300V188H184Z" fill="#7f99a5"/><path d="M190 54H294V174H190Z" fill="#e9f4f6"/><path d="M190 54H294V61H190Z" fill="#fffdf0"/><path d="M188 114H296V121H188ZM188 168H296V175H188Z" fill="#a9b9c0"/>
    ${pack(242, 114, 4, 80, 0.74)}${pack(242, 168, 4, 80, 0.74)}
    <circle cx="284" cy="54" r="15" fill="#6a98bd"/><path d="M284 44V64M275.300 49L292.700 59M292.700 49L275.300 59" stroke="${WHITE}" stroke-width="2.600" stroke-linecap="round"/>
    ${tag(160, 21, 'ふか しない わけ', null, null, 14)}
    ${tag(80, 206, 'おんどりと あえない')}${tag(242, 206, 'ひくい おんどで ほぞん', null, null, 11.5)}`);

  // ---------- 20わに 1わ ----------
  add('eg-label-ratio', '320 262', '「ゆうせいらん」と かけるのは、めす 20わに おす 1わ いじょうで いっしょに かって いる とき。ぜんぶが じゅせいして いるとは かぎらない', `<defs><g id="eg-label-ratio-h">${HEN}</g></defs>
    ${bg(262, '#d7e6ee')}${cloud(52, 20, 0.7)}${cloud(196, 18, 0.6)}<path d="M0 40Q160 26 320 40V262H0Z" fill="#a9c587"/><path d="M0 196H320V262H0Z" fill="#b98a63"/><path d="M0 196H320V203H0Z" fill="#cda27a"/>
    <path d="M0 34H320M0 46H320" stroke="#c9a27c" stroke-width="3.500"/><path d="M20 26V56M100 26V56M180 26V56M260 26V56" stroke="#a57a58" stroke-width="5"/>
    ${[0, 1, 2, 3].map(r => [0, 1, 2, 3, 4].map(c => use('eg-label-ratio-h', 26 + c * 39 + (r % 2) * 8, 78 + r * 35, 0.52, (r + c) % 3 ? 1 : -1)).join('')).join('')}
    ${cock(272, 172, 1.15, -1)}
    ${tag(258, 74, 'おす 1わ いじょう', null, null, 11.5)}
    ${tag(64, 214, 'めす 20わ', null, null, 14)}
    ${shadow(236, 230, 58, 5)}${pack(236, 229, 5, 108, 0.76)}${label(236, 217, 92, 'ゆうせいらん', '#c9634e')}
    ${tag(130, 247, 'ぜんぶ じゅせい とは かぎらない')}`);

  // ---------- おんどと そだちかた（めもりは 1どが 5.6） ----------
  {
    const Y = t => +(238 - (t - 5) * 5.6).toFixed(1);
    add('eg-zero-point', '320 256', 'じゅせいした たまごの はいは、おんどが さがると そだつのが おそく なり、やがて とまる（せいりてき ゼロてん。12〜20どの はば）。おみせの たまごは れいぞうこ（10ど いか）で ほぞんと かく', `
      ${bg(256, '#f6d9b4')}<path d="M0 ${Y(20)}H320V256H0Z" fill="#f0e3b4"/><path d="M0 ${Y(12)}H320V256H0Z" fill="#dfe6d2"/><path d="M0 ${Y(10)}H320V256H0Z" fill="#bcd6e4"/>
      <g transform="translate(9)"><rect x="66" y="24" width="24" height="240" rx="12" fill="#2a2924" opacity=".1"/><rect x="62" y="20" width="24" height="250" rx="12" fill="${WHITE}"/>
      <rect x="69" y="${Y(37)}" width="10" height="230" rx="5" fill="#c9634e"/><rect x="69" y="${Y(20)}" width="10" height="${(8 * 5.6).toFixed(1)}" fill="#e5b844"/><rect x="69" y="${Y(12)}" width="10" height="11.200" fill="#b9c3a8"/><rect x="69" y="${Y(10)}" width="10" height="60" fill="#6a98bd"/>
      <path d="${[40, 35, 30, 25, 20, 15, 10].map(t => `M80 ${Y(t)}H86`).join('')}" stroke="#8c8a80" stroke-width="1.500"/><path d="M58 ${Y(37)}H92M58 ${Y(21)}H92M58 ${Y(10)}H92" stroke="${INK}" stroke-width="2"/><path d="M60 ${Y(20)}H56V${Y(12)}H60" stroke="${INK}" stroke-width="1.800" fill="none"/>
      ${T(54, Y(37) + 5, '37ど', 13, RED, 'end', 700)}${T(54, Y(21) + 1, '21ど', 13, '', 'end', 700)}${T(52, Y(16) + 5, '12〜20ど', 12, '', 'end', 700)}${T(54, Y(10) + 7, '10ど', 13, '#34648a', 'end', 700)}
      </g>${T(108, Y(37) - 4, 'あたためる おんど：', 12.5, '', 'start')}${T(108, Y(37) + 13, 'そだつ', 14, RED, 'start', 700)}
      ${T(108, Y(21) - 14, '1902ねんに さいしょに', 12.5, '', 'start')}${T(108, Y(21) + 2, 'だされた あたい', 12.5, '', 'start')}
      ${T(108, Y(16) + 1, 'このへんより ひくいと', 12.5, '', 'start')}${T(108, Y(16) + 17, 'やがて そだたなく なる', 12.5, '', 'start')}
      ${T(108, 226, 'れいぞうこ（10ど いか）', 12.5, '', 'start')}${T(108, 243, 'おみせの たまごの ほぞん', 12.5, '', 'start')}
      ${egg(268, 88, 1.15)}${straw(268, 88, 34)}<path d="M246 40q-6 -6 0 -12t0 -11M268 34q-6 -6 0 -12M290 40q-6 -6 0 -12t0 -11" stroke="#e08a55" stroke-width="3.500" fill="none" stroke-linecap="round"/>
      <rect x="262" y="170" width="46" height="76" rx="5" fill="#7f99a5"/><rect x="266" y="174" width="38" height="66" rx="2" fill="#eef5f6"/><path d="M266 206H304" stroke="#a9b9c0" stroke-width="3"/>${egg(276, 205, 0.5)}${egg(293, 205, 0.5)}<path d="M285 214V232M277 218.500L293 227.500M293 218.500L277 227.500" stroke="#6a98bd" stroke-width="2.400" stroke-linecap="round"/>`);
  }

  // ---------- ほぞんの ひにち（1にちが 12） ----------
  add('eg-storage-days', '320 236', 'ふかさせる たまごも、ほぞんが ながいと ひよこに なりにくい。7かまでは まあまあ、その あと きゅうに さがり、3しゅうかんで ほとんど ゼロ（イメージ）', `
    ${bg(236, '#dbe5e2')}<path d="M0 176H320V236H0Z" fill="#c4a883"/><path d="M44 30H296V176H44Z" fill="#edf2ec"/>
    <path d="M44 56C80 58 110 62 128 68C160 84 190 124 220 152C246 168 276 173 296 174.500V176H44Z" fill="#8fb98f"/><path d="M44 56C80 58 110 62 128 68V176H44Z" fill="#a9cba4"/>
    <path d="M44 56C80 58 110 62 128 68C160 84 190 124 220 152C246 168 276 173 296 174.500" stroke="#c97f3e" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M128 36V176M296 36V176" stroke="#8fa3a0" stroke-width="1.500" stroke-dasharray="4 4"/><path d="M44 28V176H300" stroke="#6f6657" stroke-width="2.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${chick(68, 168, 0.86)}${chick(108, 168, 0.86)}${chick(150, 169, 0.7)}
    ${T(44, 193, '0', 13)}${T(128, 193, '7か', 13, '', 'middle', 700)}${T(312, 193, '3しゅうかん', 13, '', 'end', 700)}
    ${tag(86, 17, 'ひよこに なる わりあい')}${tag(212, 54, 'ここまでは まあまあ', 128, 68)}${tag(256, 122, 'ほとんど ゼロ', 294, 173)}
    ${tag(160, 216, 'ほぞんした ひにち（イメージ）', null, null, 13)}`);
})();
