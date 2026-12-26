// 場面の図：からだ（せの たかさの 歴史・ことば）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, cloud, sun, tree, plant, person, add } = window.AHA_SCENE;
  const G = (x, y, s, inner) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
  const yr = (x, y, s) => tag(x, y, s, null, null, 13);
  const lab = (x, y, s, size = 12.5, c = '') => `<g class="lb">${T(x, y, s, size, c)}</g>`;
  // 着物・白衣・上着・ひげの人
  const kimono = (x, y, s, c = '#4f6f8c', h = '#5a5f70', o = {}) => person(x, y, s, { top: c, bottom: h, hair: '#3f3a36', ...o }) + G(x, y, s, `<path d="M-3.400 -24L0 -18.500L3.400 -24" stroke="${WHITE}" stroke-width="1.600" fill="none"/><path d="M-7 -15.500H7L8.200 -2.500H-8.200Z" fill="${h}"/><path d="M-7 -15.500H7V-13.500H-7.200Z" fill="${WHITE}" opacity=".45"/><path d="M-2.500 -13L-3 -3M2.500 -13L3 -3" stroke="#2a2924" stroke-width=".8" opacity=".3"/>`);
  const coat = (x, y, s, c = '#fffdf8', o = {}) => person(x, y, s, { top: c, bottom: '#5a5f70', ...o }) + G(x, y, s, `<path d="M-7 -14.500H7L7.800 -5.500H-7.800Z" fill="${c}"/><path d="M0 -20V-5.500" stroke="#2a2924" stroke-width=".9" opacity=".25"/><path d="M-3 -24L0 -19L3 -24Z" fill="${o.shirt || '#8fc0dc'}"/>`);
  const beard = (x, y, s, c = '#b9b4aa') => G(x, y, s, `<path d="M-6.500 -27.600Q-5 -20.500 0 -20.500T6.500 -27.600Q3 -26.200 0 -26.200T-6.500 -27.600Z" fill="${c}"/><path d="M-3 -27.500Q0 -29.500 3 -27.500Q0 -26.800 -3 -27.500Z" fill="${c}"/>`);
  // ものさしの柱。hy があれば頭にあてる板（右 dir=1／左 -1）
  const post = (x, y0, y1, hy, dir = 1, l = 26) => {
    let t = '';
    for (let y = y1 - 10, i = 1; y > y0 + 4; y -= 10, i++) t += `M${x - 5} ${y}h${i % 5 ? 4 : 8}`;
    return `<rect x="${x - 11}" y="${y1 - 4}" width="22" height="6" rx="1.500" fill="#8a6449"/><rect x="${x - 6}" y="${y0}" width="12" height="${y1 - y0 - 3}" rx="1.500" fill="#e0b878"/><rect x="${x + 3}" y="${y0}" width="3" height="${y1 - y0 - 3}" fill="#b98f58"/><path d="${t}" stroke="#6b4a35" stroke-width="1.100"/>${hy == null ? '' : `<rect x="${dir > 0 ? x - 7 : x + 7 - l}" y="${hy - 4}" width="${l}" height="4.500" rx="1.500" fill="#c9634e"/>`}`;
  };
  const updown = (x, y0, y1, c = '#c9634e') => `<path d="M${x} ${y0 + 3}V${y1 - 3}" stroke="${c}" stroke-width="2.400"/><path d="M${x - 5} ${y0 + 8}L${x} ${y0}L${x + 5} ${y0 + 8}ZM${x - 5} ${y1 - 8}L${x} ${y1}L${x + 5} ${y1 - 8}Z" fill="${c}"/>`;
  const win = (x, y, w, h, c = '#cfe4ea') => `<rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" rx="2" fill="#b98f68"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><path d="M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}" stroke="#b98f68" stroke-width="3"/>`;
  const planks = (y, h, c = '#a97f58') => `<path d="${[1, 2, 3].map(i => `M0 ${y + i * h / 4}H320`).join('')}" stroke="${c}" stroke-width="1" opacity=".45"/>`;
  const vial = (x, y, s = 1, c = '#8fc0dc') => G(x, y, s, `<rect x="-6" y="-37" width="12" height="7" rx="1.500" fill="#8b98a0"/><path d="M-5 -30H5V-26Q10 -25 10 -20V-3Q10 0 7 0H-7Q-10 0 -10 -3V-20Q-10 -25 -5 -26Z" fill="#e6f1f4"/><path d="M-8 -17H8V-4Q8 -2 6 -2H-6Q-8 -2 -8 -4Z" fill="${c}"/><path d="M-6.500 -20V-5" stroke="${WHITE}" stroke-width="2" stroke-linecap="round" opacity=".8"/>`);

  // ---------- ボストンの学校 ----------
  add('hth-bowditch', '320 206', 'ハーバードだいがくのボウディッチは、1872ねんからボストンのがっこうのこどものせののびかたをしらべた', `
    ${room(206, 162, '#dfe6da', '#c49a6c')}${planks(162, 44)}
    <rect x="112" y="42" width="196" height="62" rx="2" fill="#8a6449"/><rect x="117" y="47" width="186" height="52" fill="#4d6b5d"/><path d="M117 47H303L250 99H117Z" fill="${WHITE}" opacity=".06"/>
    <path d="M140 91L280 60" stroke="${WHITE}" stroke-width="1.800" stroke-dasharray="4 4" opacity=".8"/><path d="M273 57.500L281 60L275 65.500" stroke="${WHITE}" stroke-width="1.800" fill="none" opacity=".8"/>
    ${shadow(58, 187, 26)}${coat(58, 186, 2.5, '#4a4f5c', { hair: '#a9a49a', shirt: WHITE, bottom: '#3f434d', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L10 -16" stroke="#3f434d" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}${beard(58, 186, 2.5)}
    <path transform="rotate(-8 86 142)" d="M75 131h24v19H75Z" fill="#fbf1d9"/><path transform="rotate(-8 86 142)" d="M79 137h15M79 141h15M79 145h9" fill="none" stroke="#8a7a69" stroke-width="1.200"/><circle cx="84" cy="150" r="4.500" fill="#f3cfae"/>
    ${[[140, 1.45, '#e5b844', 1], [184, 1.75, '#6a98bd', 0], [230, 2.05, '#5f9f7f', 1], [280, 2.4, '#c9634e', 0]].map(([x, s, c, l]) => shadow(x, 187, 10 * s) + person(x, 186, s, { top: c, bottom: l ? '#8a6a55' : '#4f5a6b', long: !!l, hair: l ? '#a8734a' : '#5a4334' })).join('')}
    ${yr(58, 20, '1872ねん〜')}${tag(210, 24, 'ボストンの がっこう')}${tag(58, 64, 'ボウディッチ')}`);

  // ---------- 100人中 何番目 ----------
  {
    const kids = Array.from({ length: 7 }, (_, i) => { const s = 0.95 + i * 0.12, hi = { 1: '#e09d62', 3: '#c9634e', 5: '#6a98bd' }[i]; return person(18 + i * 18.5, 176, s, { top: hi || '#cfc6b4', bottom: hi ? '#5a5f70' : '#a89f90', hair: hi ? '#5a4334' : '#a3937f' }); }).join('');
    add('hth-1891', '320 230', '1891ねん、ボウディッチは、こどもをせのじゅんにならべて100にんなかなんばんめかごとに、ねんれいとしんちょうのきょくせんをかいた', `
      ${bg(230, '#f0dfc4')}<rect y="162" width="320" height="68" fill="#c49a6c"/>${planks(162, 68)}<rect y="158" width="320" height="4" fill="${WHITE}"/>
      ${shadow(74, 177, 68, 5)}${kids}
      <path d="M36.500 200V180M73.500 200V180M110.500 200V180" stroke="${INK}" stroke-width="1.300"/>
      <rect x="160" y="18" width="152" height="172" rx="3" fill="#8a6449"/><rect x="165" y="23" width="142" height="162" fill="#fffaf0"/>
      <path d="M190 60H300M190 85H300M190 110H300M190 135H300M212 40V158M234 40V158M256 40V158M278 40V158" stroke="#dcebee" stroke-width="1.200"/>
      <path d="M190 36V158H302" stroke="#6f7f88" stroke-width="2" fill="none"/>
      <path d="M193 150C220 128 246 112 274 104" stroke="#e09d62" stroke-width="3.200" fill="none" stroke-linecap="round"/><path d="M193 141C220 112 246 92 274 81" stroke="#c9634e" stroke-width="3.200" fill="none" stroke-linecap="round"/><path d="M193 132C220 96 246 72 274 58" stroke="#6a98bd" stroke-width="3.200" fill="none" stroke-linecap="round"/>
      <g class="lb">${T(290, 109, '25', 12, '#a8662c', 'middle', 700)}${T(290, 85, '50', 12, '#a8432f', 'middle', 700)}${T(290, 62, '75', 12, '#3f6d94', 'middle', 700)}${T(178, 98, 'せ', 13)}${T(246, 176, 'とし →', 12.5)}</g>
      ${[[36.5, 25, '#a8662c'], [73.5, 50, '#a8432f'], [110.5, 75, '#3f6d94']].map(([x, n, c]) => `<g class="lb"><rect x="${x - 14}" y="197" width="28" height="20" rx="10" fill="${WHITE}"/>${T(x, 211, n, 12.5, c, 'middle', 700)}</g>`).join('')}${lab(149, 211, 'ばんめ', 12.5)}
      ${yr(74, 24, '1891ねん')}${lab(76, 62, '100にんを')}${lab(76, 80, 'せの じゅんに ならべる')}`);
  }

  // ---------- 活力検査 ----------
  {
    const gym = o => ({ top: '#f4efe2', bottom: '#4f6f8c', hair: '#3a3532', ...o });
    add('hth-1878', '320 226', '1878ねん、とうきょう・かんだひとつばしのたいそうでんしゅうじょで、たいそうのこうかをたしかめるかつりょくけんさ。たいちょう、たいじゅう、きょうい、しきょく、あくりょくなどをはかった', `
      ${room(226, 164, '#d9c4a2', '#b98a5e')}${planks(164, 62)}
      <path d="M0 40H320M0 72H320M0 104H320M0 136H320" stroke="#c4aa82" stroke-width="1.500"/>
      ${shadow(62, 189, 34)}${post(34, 66, 188, 91, 1, 48)}${person(62, 187, 2.3, gym())}
      <path d="M112 188H164V181H112Z" fill="#6f5a48"/><path d="M118 181V120" stroke="#6f5a48" stroke-width="5"/><path d="M112 121H152" stroke="#8b98a0" stroke-width="4" stroke-linecap="round"/><rect x="134" y="117" width="7" height="10" rx="1" fill="#4a4f52"/><rect x="125" y="177" width="38" height="5" rx="1.500" fill="#8b98a0"/><circle cx="118" cy="117" r="5" fill="#e5b844"/>
      ${shadow(244, 189, 30)}${person(244, 187, 2.3, gym({ bottom: '#5a5f70', arm: '<path d="M-5 -21.300H-18M5 -21.300H18" stroke="#e2dac6" stroke-width="3.800" stroke-linecap="round"/><circle cx="-20" cy="-21.300" r="2" fill="#f3cfae"/><circle cx="20" cy="-21.300" r="2" fill="#f3cfae"/>' }))}
      <path d="M194 74V132M294 74V132" stroke="#c9634e" stroke-width="1.300" stroke-dasharray="3 3"/><path d="M200 78H288" stroke="#c9634e" stroke-width="2.400"/><path d="M202 73L194 78L202 83ZM286 73L294 78L286 83Z" fill="#c9634e"/>
      ${tag(90, 72, 'たいちょう')}${tag(141, 100, 'たいじゅう')}
      ${tag(244, 60, 'しきょく')}${lab(228, 42, '（りょうてを ひろげた ながさ）', 11.5)}
      ${yr(84, 20, '1878ねん')}${lab(160, 213, 'かつりょく けんさ', 13.5, WHITE)}`);
  }

  // ---------- 訓令 ----------
  add('hth-1888', '320 206', '1888ねん、がくせいせいとのかつりょくけんさにかんするくんれいがでて、かつりょくけんさががっこうのせいどになった', `
    ${bg(206, '#cfe2e6')}${cloud(150, 30, .9)}${cloud(290, 24, .6)}
    <path d="M0 150Q80 128 170 146T320 138V206H0Z" fill="#a9c79a"/><rect y="164" width="320" height="42" fill="#d8bd8c"/>
    ${tree(152, 166, 1.3)}${tree(306, 166, 1.4, '#4f8d6e')}
    <path d="M176 82H292V166H176Z" fill="#f4ead6"/><path d="M264 82H292V166H264Z" fill="#e2d3b6"/><path d="M176 94H292M176 106H292M176 118H292M176 130H292M176 142H292M176 154H292" stroke="#ddcdae" stroke-width="1"/>
    <path d="M168 84L182 62H286L300 84Z" fill="#6f7f88"/><path d="M168 84L171 79H297L300 84Z" fill="#56656e"/>
    <path d="M212 84V56L234 38L256 56V84Z" fill="#f4ead6"/><path d="M206 59L234 34L262 59L258 62L234 41L210 62Z" fill="#56656e"/><circle cx="234" cy="64" r="8" fill="${WHITE}" stroke="#8a6449" stroke-width="2"/><path d="M234 64V59M234 64H238" stroke="${INK}" stroke-width="1.400"/>
    ${[184, 266].map(x => win(x, 98, 18, 28)).join('')}<rect x="218" y="116" width="32" height="50" fill="#8a6449"/><path d="M234 116V166" stroke="#6b4a35" stroke-width="2"/>
    ${post(206, 126, 176, 137, -1, 22)}${kimono(191, 175, .95, '#6a98bd', '#4f5a6b')}${kimono(272, 178, .95, '#c9634e', '#7a4a55', { long: true })}
    <g transform="rotate(-4 72 88)"><rect x="25" y="29" width="98" height="126" rx="2" fill="#2a2924" opacity=".14"/><rect x="21" y="25" width="98" height="126" rx="2" fill="#fbf1d9"/><rect x="26" y="30" width="88" height="116" fill="none" stroke="#c9a27c" stroke-width="1.500"/><path d="M38 72H102M38 84H102M38 96H102M38 108H78" stroke="#8a7a69" stroke-width="2.400" stroke-linecap="round"/><rect x="84" y="114" width="22" height="22" rx="2" fill="#c9634e"/><path d="M89 120H101M95 119V131M89 126H101M89 131H101" stroke="#fbf1d9" stroke-width="1.800"/><g class="lb">${T(70, 56, 'くんれい', 17, '', 'middle', 700)}</g></g>
    ${arrow(166, 108, 90, 26, '#e09d62', 8)}
    ${yr(64, 186, '1888ねん')}${lab(206, 197, 'がっこうの せいどに', 13.5)}`);

  // ---------- 全国の記録 ----------
  add('hth-1900', '320 226', '1897ねんのきていでこうもくのさいしょにしんちょうがはいり、1900ねんからぜんこくのへいきんしんちょうのきろくがつづいている', `
    ${room(226, 166, '#e9dcc3', '#b98a5e')}${planks(166, 60)}
    ${win(18, 46, 50, 52)}
    <path d="M196 26H306V122H196Z" fill="#fbf1d9"/><rect x="190" y="20" width="122" height="7" rx="3" fill="#8a6449"/><rect x="190" y="121" width="122" height="7" rx="3" fill="#8a6449"/>
    <rect x="202" y="50" width="98" height="24" rx="3" fill="#f2cf6b"/><g class="lb">${T(251, 44, 'はかる こうもく', 12)}${T(251, 67, '1 しんちょう', 13.5, '', 'middle', 700)}${T(251, 92, '2 たいじゅう', 12.5)}${T(251, 111, '…', 14)}</g>
    ${shadow(62, 189, 30)}${coat(56, 188, 2.45, '#fffdf8', { hair: '#5a5048', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L16 -28" stroke="#e6e0d2" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="17.500" cy="-29" r="1.900" fill="#f3cfae"/>' })}
    ${shadow(132, 189, 30)}${post(148, 74, 188, 118, -1, 52)}${kimono(124, 187, 1.7, '#6a98bd', '#4f5a6b')}
    ${shadow(188, 189, 16)}${kimono(188, 187, 1.55, '#c9634e', '#7a4a55', { long: true })}${shadow(230, 189, 16)}${kimono(230, 187, 1.75, '#5f9f7f', '#5a5f70')}${shadow(274, 189, 16)}${kimono(274, 187, 1.5, '#8d7bb0', '#5b5470', { long: true })}
    ${yr(136, 34, '1897ねん')}
    ${lab(160, 213, '1900ねん〜 ぜんこくの へいきんの きろく', 13, WHITE)}`);

  // ---------- 17さいの平均 ----------
  {
    const B = 200, K = 3, y = v => +(B - (v - 130) * K).toFixed(1), bar = (x, v, c, d, l) => `<rect x="${x}" y="${y(v)}" width="30" height="${(B - y(v)).toFixed(1)}" fill="${c}"/><rect x="${x + 23}" y="${y(v)}" width="7" height="${(B - y(v)).toFixed(1)}" fill="${d}"/><rect x="${x}" y="${y(v)}" width="30" height="3.500" fill="${l}"/>`;
    const D = [[1900, 157.9, 147], [1948, 160.6], [1994, 170.9, 158.1], [2024, 170.8, 158]];
    add('hth-avg', '320 256', 'ぜんこくの17さいのへいきんしんちょう。だんしは1900ねん157.9センチ、1948ねん160.6センチ、1994ねん170.9センチ、2024ねん170.8センチ。じょしは1900ねん147.0、1994ねん158.1、2024ねん158.0センチ', `
      ${bg(256, '#e4ece6')}<path d="${[140, 150, 160, 170].map(v => `M34 ${y(v)}H316`).join('')}" stroke="${WHITE}" stroke-width="2"/>
      <rect y="${B}" width="320" height="56" fill="#c9a27c"/><rect y="${B}" width="320" height="4" fill="#b08860"/>
      <g class="lb">${[130, 140, 150, 160, 170].map(v => T(18, y(v) + (v === 130 ? -1 : 4), v, 11.5, '#6f6a60')).join('')}</g>
      ${D.map(([a, m, f], i) => { const x = 40 + i * 70; return bar(x, m, '#6a98bd', '#4f7fa8', '#9dbfd8') + (f ? bar(x + 31, f, '#dd8f8a', '#c67470', '#efb8b2') : '') + `<g class="lb">${T(x + 15, y(m) - 5, m.toFixed(1), 11.5, '', 'middle', 700)}${f ? T(x + 47, y(f) - 5, f.toFixed(1), 11.5, '', 'middle', 700) : ''}${T(x + (f ? 30 : 15), 219, a, 13, '', 'middle', 700)}</g>`; }).join('')}
      ${person(52, 57, 1.05, { top: '#6a98bd', bottom: '#4f5a6b', hair: '#3f3a36' })}${person(122, 57, 1, { top: '#dd8f8a', bottom: '#7a5a63', hair: '#3f3a36', long: true })}
      <g class="lb">${T(86, 40, 'だんし', 12.5)}${T(156, 40, 'じょし', 12.5)}${T(23, 58, 'センチ', 11.5, '#6f6a60')}</g>
      ${lab(52, 242, '17さいの へいきん', 12.5).replace('text-anchor="middle"', 'text-anchor="start"').replace('x="52"', 'x="12"')}${lab(224, 242, '（130センチから うえを かいた）', 11.5)}`);
  }

  // ---------- のびて、よこばい（丘のかたちのグラフ） ----------
  add('hth-flat', '320 216', 'へいきんしんちょうは、へいせい10ねんどぜんごまでのびて、そのあとはよこばい', `
    ${bg(216, '#d3e6ea')}${sun(34, 34, 12)}${cloud(110, 40, .9)}${cloud(268, 24, .6)}
    <path d="M0 176C70 168 110 124 150 104S200 92 320 92V216H0Z" fill="#7fb08c"/><path d="M0 176C70 168 110 124 150 104S200 92 320 92V99H212C190 99 172 102 154 111C114 131 74 176 0 184Z" fill="#a5cc9c"/>
    <path d="M0 206C80 200 120 160 160 140S220 128 320 128V216H0Z" fill="#6a9c7a"/>
    ${kimono(26, 175, 1.02, '#4f6f8c', '#5a5f70')}${person(212, 95, 1.1, { top: '#e09d62', bottom: '#4f5a6b' })}${person(288, 95, 1.1, { top: '#c9634e', bottom: '#5a5f70', long: true })}
    ${arrow(120, 98, 52, 38, '#e09d62', 8)}${arrow(274, 74, 90, 34, '#e09d62', 7)}
    <path d="M200 97V176" stroke="${WHITE}" stroke-width="2" stroke-dasharray="4 4"/>
    ${tag(82, 88, 'のびる')}${tag(256, 32, 'よこばい', null, null, 13)}${yr(200, 184, '1998ねん ごろ')}${yr(44, 200, '1900')}
    ${tag(246, 152, 'へいきん しんちょう', 246, 95)}`);

  // ---------- ネズミの研究 ----------
  {
    const rat = (x, y, s) => G(x, y, s, `<path d="M-22 -7C-34 -10 -32 2 -44 -1" stroke="#d9a09a" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M-12 -3V1M9 -3V1" stroke="#c98f8a" stroke-width="3" stroke-linecap="round"/><path d="M-24 -7C-24 -19 -12 -23 0 -21C10 -20 14 -21 20 -19C28 -17 33 -11 36 -7C35 -3 28 -2 20 -2H-18Q-24 -2 -24 -7Z" fill="#b7b0a8"/><path d="M-24 -7C-24 -4 -22 -2 -18 -2H20C28 -2 35 -3 36 -7C20 -5 -8 -5 -24 -7Z" fill="#d6d0c8"/><path d="M-17 -1H-9M13 -1H20" stroke="#e3aaa4" stroke-width="3" stroke-linecap="round"/><circle cx="17" cy="-20" r="5.500" fill="#a39b92"/><circle cx="17.500" cy="-19.500" r="3.400" fill="#e3aaa4"/><circle cx="26" cy="-12" r="1.600" fill="#2a2924"/><circle cx="36" cy="-7.500" r="1.700" fill="#d98472"/><path d="M31 -7L38 -11M31 -6L39 -4" stroke="#8a8078" stroke-width=".6"/>`);
    add('hth-1921', '320 224', '1921ねん、エバンスとロングが、ネズミののうかすいたいに、せいちょうをうながすぶっしつがあることをほうこくした', `
      ${bg(224, '#d6e2df')}${win(22, 26, 48, 50)}<rect x="196" y="66" width="112" height="6" fill="#a97f58"/>${vial(292, 66, .6, '#5f9f7f')}<rect x="252" y="42" width="10" height="24" fill="#c9634e"/><rect x="263" y="46" width="8" height="20" fill="#4f7fa8"/>
      ${coat(116, 176, 2.2, '#f7f3e8', { hair: '#6b5a4c', shirt: '#6a98bd' })}${coat(176, 176, 2.1, '#f7f3e8', { hair: '#3f3a36', shirt: '#c9634e' })}
      <rect y="150" width="320" height="74" fill="#a97f58"/><rect y="150" width="320" height="42" fill="#c9a27c"/><rect y="150" width="320" height="3" fill="#dcbc95"/>
      ${shadow(58, 183, 32)}${rat(56, 182, .85)}${shadow(246, 185, 56)}${rat(245, 184, 1.65)}
      ${shadow(134, 184, 17)}<path d="M129 150H139V161L150 180Q151 184 147 184H121Q117 184 118 180L129 161Z" fill="#e6f1f4"/><path d="M125.500 168H142.500L149 180Q150 183 146 183H122Q118 183 119 180Z" fill="#e09d62"/><rect x="127" y="147" width="14" height="4" rx="1.500" fill="#b7cdd4"/>
      ${arrow(112, 170, 90, 11, '#c9634e', 6)}${arrow(169, 170, 90, 11, '#c9634e', 6)}
      ${tag(88, 208, 'のうかすいたいの ぶっしつ', 132, 176)}${tag(250, 208, 'おおきく そだつ')}
      ${yr(210, 22, '1921ねん エバンスと ロング')}`);
  }

  // ---------- レイベン ----------
  add('hth-1958', '320 216', '1958ねん、レイベンが、ひとののうかすいたいからとったせいちょうホルモンで、17さいのしょうねんをちりょうした', `
    ${room(216, 170, '#d5e5e4', '#b9c4bd')}<path d="M0 130H320V166H0Z" fill="#bfd6d4"/>
    <rect x="14" y="42" width="38" height="50" rx="2" fill="${WHITE}"/><path d="M21 54H45M21 63H45M21 72H38" stroke="#a9b9c0" stroke-width="2.400" stroke-linecap="round"/>
    ${shadow(92, 191, 30)}${coat(92, 190, 2.65, '#fffdf8', { hair: '#7a6a5c', shirt: '#4f7fa8', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L15.500 -20" stroke="#e3ddce" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="17.500" cy="-20" r="2.100" fill="#f3cfae"/>' })}
    ${vial(145, 141, .95, '#e5b844')}<path d="M136 137Q145 143 154 137" stroke="#f3cfae" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M192 164H300V174H192Z" fill="${WHITE}"/><path d="M192 172H300V177H192Z" fill="#a9b9c0"/><path d="M200 177V200M292 177V200" stroke="#8b98a0" stroke-width="4"/>
    <path d="M225 152H243L244 188H236.500L234 168L231.500 188H224Z" fill="#4f5a6b"/><path d="M225 191h9M235.500 191h9" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    ${person(234, 180, 2.1, { top: '#5f9f7f', hair: '#6b4a35', legs: false })}
    ${post(290, 56, 164)}
    ${yr(54, 20, '1958ねん')}${tag(92, 66, 'レイベン')}${tag(240, 74, '17さい')}${tag(172, 32, 'せいちょう ホルモン', 146, 128, 11.5)}`);

  // ---------- ねいってすぐ ----------
  add('hth-1968', '320 224', '1968ねん、たかはしたちが、ねいってすぐのふかいねむりでせいちょうホルモンがたくさんでることをみつけた', `
    ${bg(224, '#46566f')}<rect y="178" width="320" height="46" fill="#5f5a5c"/><rect y="175" width="320" height="4" fill="#7888a0"/>
    <rect x="14" y="26" width="58" height="62" rx="2" fill="#8a7a72"/><rect x="18" y="30" width="50" height="54" fill="#2c3a52"/><path d="M48 40A11 11 0 1 0 56 58A13 13 0 0 1 48 40Z" fill="#f2dc93"/><circle cx="28" cy="68" r="1.500" fill="#f2dc93"/><circle cx="60" cy="74" r="1.300" fill="#f2dc93"/><path d="M43 30V84" stroke="#8a7a72" stroke-width="2.500"/>
    <rect x="130" y="40" width="178" height="92" rx="4" fill="#38465c"/>
    <path d="M146 122H298M146 122V48" stroke="#a9b9cc" stroke-width="2" fill="none"/><path d="M148 119C164 119 164 66 178 66S192 112 212 116S270 119 296 119V121H148Z" fill="#e09d62" opacity=".35"/><path d="M148 119C164 119 164 66 178 66S192 112 212 116S270 119 296 119" stroke="#f0b27a" stroke-width="3.400" fill="none" stroke-linecap="round"/>
    <path d="M24 134Q24 128 30 128H36V206H24Z" fill="#8a6449"/><rect x="292" y="152" width="10" height="54" rx="3" fill="#8a6449"/><rect x="34" y="180" width="262" height="16" fill="#a97f58"/><rect x="34" y="168" width="262" height="14" rx="4" fill="#e6e1d6"/>
    <path d="M38 168C36 156 48 152 62 154S84 158 82 168Z" fill="${WHITE}"/>
    <path d="M88 170C94 150 116 146 140 148C190 150 250 150 278 154Q292 156 292 172V182H86Z" fill="#6a98bd"/><path d="M88 170C94 150 116 146 140 148C190 150 250 150 278 154C230 158 130 154 104 162Q96 166 94 182H86Z" fill="#9dbfd8"/>
    <g transform="translate(74 150) rotate(-82)"><circle r="16" fill="#f3cfae"/><path d="M-16.500 1C-18 -13 -10 -20 0 -20S18 -13 16.500 1C14 -6 8 -8 0 -8S-14 -6 -16.500 1Z" fill="#3f3a36"/><path d="M-9 1Q-6 4 -3 1M3 1Q6 4 9 1" stroke="${INK}" stroke-width="1.500" fill="none" stroke-linecap="round"/><path d="M-2 8Q0 10 2 8" stroke="${INK}" stroke-width="1.400" fill="none" stroke-linecap="round"/><circle cx="-10" cy="6" r="2.600" fill="#e3aab2"/><circle cx="10" cy="6" r="2.600" fill="#e3aab2"/></g>
    <g class="lb">${T(100, 126, 'スー', 13, '#dfe8f0')}${T(110, 107, 'スー', 14.5, '#dfe8f0')}</g>
    ${tag(252, 58, 'せいちょう ホルモン', 181, 67, 11.5)}${tag(244, 90, 'ねいって すぐ', 187, 91, 11.5)}
    ${yr(166, 18, '1968ねん たかはしたち')}${lab(166, 214, 'ふかい ねむり', 13, WHITE)}`);

  // ---------- くすりが たりない ----------
  add('hth-1975', '320 216', 'にほんでは、1975ねんのはじめから、ひとのかすいたいからとったせいちょうホルモンのくすりがつかわれた。きょうきゅうりょうがきわめてすくなかった', `
    ${room(216, 174, '#e6e3d2', '#b7a78c')}
    <rect x="34" y="36" width="252" height="74" rx="4" fill="#8a9a92"/><rect x="40" y="42" width="240" height="62" fill="#c3d1ca"/><rect x="40" y="42" width="240" height="8" fill="#a5b6ae"/><rect x="34" y="98" width="252" height="8" rx="2" fill="#6f7f78"/>
    ${vial(70, 98, 1.15, '#e5b844')}
    ${[1, 2, 3, 4].map(i => `<g transform="translate(${70 + i * 45} 98) scale(1.150)"><ellipse cx="0" cy="-1" rx="10" ry="2" fill="#8ea199"/><path d="M-6 -37H6V-30H5V-26Q10 -25 10 -20V-3Q10 0 7 0H-7Q-10 0 -10 -3V-20Q-10 -25 -5 -26V-30H-6Z" fill="${WHITE}" fill-opacity=".25" stroke="#6f7f78" stroke-width="1.300" stroke-dasharray="3 2.500"/></g>`).join('')}
    ${[[70, '#e09d62', 0], [115, '#6a98bd', 1], [160, '#c9634e', 0], [205, '#5f9f7f', 0], [250, '#8d7bb0', 1]].map(([x, c, l], i) => shadow(x, 189, 13) + person(x, 188, 1.32 + (i % 2) * .1, { top: c, bottom: '#5a5f70', long: !!l, hair: '#3f3a36', mouth: i ? 'M-1.800 -27H1.800' : undefined })).join('')}
    ${yr(78, 18, '1975ねん にほん')}${tag(236, 18, 'たりない', 205, 82, 13)}${lab(160, 208, 'せいちょう ホルモンの くすり', 13)}`);

  // ---------- 細菌に作らせる ----------
  {
    const bug = (x, y, r, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-19" y="-9.500" width="38" height="19" rx="9.500" fill="#5f9f7f"/><rect x="-16" y="-8" width="31" height="7" rx="3.500" fill="#8cc0a0"/><path d="M-11 2C-8 -5 -4 -5 -1 2S6 8 10 1" stroke="#c9634e" stroke-width="2.600" fill="none" stroke-linecap="round"/></g>`;
    add('hth-1985', '320 224', '1985ねん、かすいたいからとったくすりでびょうきがうつったれいがほうこくされ、おなじとし、いでんしくみかえのせいちょうホルモンがみとめられた。にほんは1986ねん', `
      ${bg(224, '#dbe4ea')}<path d="M0 0H320V40H0Z" fill="#c9d6de"/><rect y="176" width="320" height="48" fill="#a9b4b8"/><rect y="176" width="320" height="3" fill="${WHITE}"/>
      ${shadow(76, 186, 56, 6)}<path d="M36 164L30 188M116 164L122 188" stroke="#6f7f88" stroke-width="6" stroke-linecap="round"/>
      <path d="M22 70Q22 52 76 52T130 70V154Q130 172 76 172T22 154Z" fill="#a9b9c0"/><path d="M108 58Q130 62 130 70V154Q130 164 108 168Z" fill="#8b9ca5"/><rect x="66" y="42" width="20" height="13" rx="2" fill="#6f7f88"/>
      <rect x="32" y="72" width="84" height="84" rx="10" fill="#6f7f88"/><rect x="35" y="75" width="78" height="78" rx="8" fill="#e9efcf"/>
      ${bug(58, 92, -14, .92)}${bug(92, 104, 22, .88)}${bug(55, 120, 16, .88)}${bug(88, 137, -10, .92)}
      <circle cx="75" cy="84" r="2" fill="${WHITE}"/><circle cx="102" cy="86" r="2.500" fill="${WHITE}"/><circle cx="48" cy="140" r="2.500" fill="${WHITE}"/>
      ${arrow(172, 114, 90, 26, '#e09d62', 9)}
      <rect x="184" y="112" width="126" height="6" rx="2" fill="#8a6449"/><rect x="184" y="168" width="126" height="6" rx="2" fill="#8a6449"/><path d="M188 60V176M306 60V176" stroke="#8a6449" stroke-width="4"/>
      ${[204, 233, 262, 291].map(x => vial(x, 112, 1.1, '#e5b844') + vial(x, 168, 1.1, '#e5b844')).join('')}
      ${tag(80, 28, 'さいきんに つくらせる')}${tag(247, 48, 'たりるように')}
      ${lab(160, 211, '1985ねん アメリカ・1986ねん にほん', 13.5)}`);
  }

  // ---------- 手帳 ----------
  const book = (x, y, w, h, c, d, l) => `<rect x="${x + 4}" y="${y + 4}" width="${w}" height="${h}" rx="3" fill="#2a2924" opacity=".16"/><rect x="${x + 2}" y="${y + 2}" width="${w}" height="${h}" rx="3" fill="${WHITE}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}"/><rect x="${x}" y="${y}" width="8" height="${h}" rx="3" fill="${d}"/><path d="M${x + 10} ${y + 2}H${x + w - 3}" stroke="${l}" stroke-width="2" stroke-linecap="round"/>`;
  const baby = (x, y, s) => G(x, y, s, `<path d="M-9 0C-11 -12 11 -12 9 0C9 9 -9 9 -9 0Z" fill="#fbf1d9"/><path d="M-9 1Q0 -5 9 1C9 9 -9 9 -9 1Z" fill="#f2cf6b"/><circle cy="-9" r="7.500" fill="#f3cfae"/><path d="M-2 -16Q1 -19 2 -15" stroke="#5a4334" stroke-width="1.600" fill="none"/><circle cx="-2.700" cy="-9" r=".9" fill="${INK}"/><circle cx="2.700" cy="-9" r=".9" fill="${INK}"/><path d="M-1.400 -6.300Q0 -5 1.400 -6.300" stroke="${INK}" stroke-width=".9" fill="none"/>`);
  add('hth-techo', '320 212', '1942ねんにんさんぷてちょう、1948ねんぼしてちょう、1965ねんのほうりつでぼしけんこうてちょうになった', `
    ${bg(212, '#e3dcc6')}<path d="M0 30H320M0 90H320" stroke="#d8cfb4" stroke-width="2"/><rect y="158" width="320" height="54" fill="#b98a5e"/><rect y="158" width="320" height="5" fill="#d2a87c"/>${planks(162, 50, '#8a6449')}
    ${book(18, 32, 84, 126, '#d8bf8a', '#b89c62', '#ead9b2')}${book(118, 32, 84, 126, '#e6b0ae', '#cd8d8c', '#f3cfcc')}${book(218, 32, 84, 126, '#93c2a5', '#5f9f7f', '#bcdcc7')}
    ${G(64, 152, 1.35, person(0, 0, 1, { top: '#6a98bd', bottom: '#5a5f70', long: true, hair: '#3f3a36' }) + '<ellipse cx="1" cy="-15.500" rx="6.500" ry="5" fill="#84aecb"/>')}
    ${G(164, 152, 1.35, person(0, 0, 1, { top: '#5f9f7f', bottom: '#5a5f70', long: true, hair: '#3f3a36' }))}${baby(166, 135, .95)}
    ${person(250, 152, 1.3, { top: '#e09d62', bottom: '#5a5f70', long: true })}${person(280, 152, .8, { top: '#c9634e', bottom: '#4f5a6b' })}
    <g class="lb">${T(64, 56, 'にんさんぷ', 13, '', 'middle', 700)}${T(64, 74, 'てちょう', 13, '', 'middle', 700)}${T(164, 56, 'ぼし', 13, '', 'middle', 700)}${T(164, 74, 'てちょう', 13, '', 'middle', 700)}${T(264.5, 54, 'ぼしけんこう', 11.8, '', 'middle', 700)}${T(264, 72, 'てちょう', 13, '', 'middle', 700)}</g>
    ${yr(60, 186, '1942ねん')}${yr(160, 186, '1948ねん')}${yr(260, 186, '1965ねん')}
    <path d="M106 182L113 186L106 190ZM206 182L213 186L206 190Z" fill="#f2cf6b" stroke="#f2cf6b" stroke-width="2" stroke-linejoin="round"/>`);

  // ---------- 10年ごとの調査 ----------
  add('hth-survey', '320 224', 'てちょうのグラフは、くにのちょうさのけっかからつくられ、おおむね10ねんごとにつくりなおされてきた。いまのグラフはれいわ5ねん（2023ねん）ちょうさ', `
    ${room(224, 176, '#dfe8e0', '#c9a27c')}<path d="M0 44Q160 58 320 44" stroke="#8a7a69" stroke-width="1.600" fill="none"/>
    ${[1960, 1970, 1980, 1990, 2000, 2010, 2023].map((a, i) => { const x = i < 6 ? 25 + i * 42 : 287, now = i === 6, w = now ? 48 : 36, h = now ? 60 : 50, y = +(44 + 14 * (x / 320) * (1 - x / 320) * 2).toFixed(1), l = x - w / 2, m = now ? 1.25 : 1; return `<rect x="${l + 2}" y="${y + 2}" width="${w}" height="${h}" rx="2" fill="#2a2924" opacity=".12"/><rect x="${l}" y="${y}" width="${w}" height="${h}" rx="2" fill="${now ? '#fff3c4' : WHITE}"/><path transform="translate(${x} ${y + 21 * m}) scale(${m})" d="M-13 14C-9 2 0 -8 13 -12V-5C2 -1 -7 6 -13 17Z" fill="${now ? '#c9634e' : '#8cc0a0'}"/><rect x="${x - 2}" y="${y - 5}" width="4" height="10" rx="1" fill="#b98a5e"/><g class="lb">${T(x, y + h - 4, a, now ? 13 : 11.5, '', 'middle', now ? 700 : '')}</g>`; }).join('')}
    ${tag(267, 20, 'いまの グラフ', 287, 54)}${tag(100, 22, 'だいたい 10ねんごと')}
    <path d="M118 180V206M250 180V206" stroke="#8a6449" stroke-width="6"/><rect x="104" y="172" width="160" height="10" rx="2" fill="#a97f58"/><rect x="118" y="164" width="126" height="8" rx="2" fill="#e0b878"/><path d="M128 164v4M138 164v4M148 164v6M158 164v4M168 164v4M178 164v4M188 164v4M198 164v6M208 164v4M218 164v4" stroke="#6b4a35" stroke-width="1.200"/><rect x="118" y="138" width="7" height="28" rx="1.500" fill="#c9634e"/><rect x="204" y="142" width="6" height="24" rx="1.500" fill="#c9634e"/>
    <path d="M150 163C152 146 172 146 184 151Q190 152 200 152V163Z" fill="#f2cf6b"/><path d="M182 158H200" stroke="#d9b04a" stroke-width="1.500"/><circle cx="139" cy="151" r="13" fill="#f3cfae"/><path d="M128 148Q121 148 122 153M127.500 151Q123 153 125 157" stroke="#5a4334" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M137 146q0 3 0 0M145 147q0 3 0 0" stroke="${INK}" stroke-width="2.600" stroke-linecap="round"/><path d="M139 154Q142 157 145 154" stroke="${INK}" stroke-width="1.300" fill="none" stroke-linecap="round"/>
    ${shadow(62, 207, 22)}${coat(62, 206, 2, '#fffdf8', { hair: '#5a4334', long: true, shirt: '#e3aab2', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L16 -20" stroke="#e6e0d2" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="18" cy="-20" r="1.900" fill="#f3cfae"/>' })}
    ${tag(262, 134, 'くにの ちょうさ', null, null, 11.5)}`);

  // ---------- タナーたちの標準 ----------
  {
    const board = x => `<rect x="${x + 3}" y="29" width="142" height="104" rx="3" fill="#2a2924" opacity=".14"/><rect x="${x}" y="26" width="142" height="104" rx="3" fill="#8a6449"/><rect x="${x + 5}" y="31" width="132" height="94" fill="#fffaf0"/><path d="M${x + 16} 52H${x + 130}M${x + 16} 72H${x + 130}M${x + 16} 92H${x + 130}" stroke="#dcebee" stroke-width="1.400"/><path d="M${x + 16} 37V113H${x + 131}" stroke="#6f7f88" stroke-width="2" fill="none"/>`;
    add('hth-1966', '320 232', '1966ねん、イギリスのタナー、ホワイトハウス、たかいしが、うまれてからおとなまでのしんちょうと、のびるはやさのひょうじゅんをはっぴょうした', `
      ${room(232, 186, '#cbd9dc', '#a98a6c')}${board(12)}${board(166)}
      <path d="M30 98C36 82 50 76 72 68S104 52 114 47S132 44 141 44" stroke="#6a98bd" stroke-width="3.400" fill="none" stroke-linecap="round"/>
      <path d="M184 40C187 74 196 86 216 92S246 97 254 92S264 74 270 74S280 108 296 111" stroke="#c9634e" stroke-width="3.400" fill="none" stroke-linecap="round"/>
      ${tag(104, 98, 'しんちょう')}${tag(238, 50, 'のびる はやさ')}
      ${shadow(56, 201, 20)}${coat(56, 200, 1.65, '#6f7f88', { hair: '#8a7a69', shirt: WHITE })}${shadow(158, 201, 20)}${coat(158, 200, 1.65, '#8a6a55', { hair: '#6b4a35', shirt: WHITE })}${shadow(262, 201, 20)}${coat(262, 200, 1.6, '#4f6f8c', { hair: '#2f2c2a', shirt: WHITE })}
      ${yr(160, 14, '1966ねん イギリス')}${tag(56, 216, 'タナー')}${tag(158, 216, 'ホワイトハウス')}${tag(262, 216, 'たかいし')}`);
  }

  // ---------- 調査の年をくらべる ----------
  {
    const page = (x, c, d, r) => `<g transform="rotate(${r} ${x + 62} 130)">${book(x, 66, 124, 130, c, d, WHITE)}<rect x="${x + 14}" y="74" width="104" height="114" rx="2" fill="#fffdf4"/><path d="M${x + 22} 92H${x + 112}M${x + 22} 110H${x + 112}M${x + 22} 128H${x + 112}M${x + 22} 146H${x + 112}M${x + 44} 82V158M${x + 66} 82V158M${x + 88} 82V158" stroke="#dcebee" stroke-width="1.200"/><path d="M${x + 22} 80V158H${x + 113}" stroke="#8b98a0" stroke-width="1.600" fill="none"/><path d="M${x + 24} 150C${x + 38} 122 ${x + 72} 100 ${x + 112} 88V104C${x + 74} 114 ${x + 42} 134 ${x + 24} 157Z" fill="#8cc0a0"/><rect x="${x + 17}" y="164" width="98" height="21" rx="4" fill="#f2cf6b"/><g class="lb">${T(x + 66, 179, '○○ねん ちょうさ', 11.5)}</g></g>`;
    add('hth-look', '320 236', 'ぼしてちょうのしんちょうのグラフのだいやすみに、どのとしのちょうさからつくったかがかいてある。きょうだいのてちょうでくらべる', `
      ${bg(236, '#efe0c4')}<rect y="56" width="320" height="180" fill="#c08f60"/><rect y="56" width="320" height="5" fill="#dbb083"/>${planks(60, 176, '#8a6449')}
      <g>${person(84, 78, 1.7, { top: '#c9634e', long: true, legs: false })}${person(236, 80, 1.55, { top: '#e09d62', legs: false })}</g>
      <rect y="57" width="320" height="8" fill="#c08f60"/><rect y="56" width="320" height="4" fill="#dbb083"/>
      ${page(22, '#e6b0ae', '#cd8d8c', -2)}${page(174, '#6a98bd', '#4f7fa8', 2)}
      ${lab(160, 226, 'ちょうさの としを くらべる', 14, WHITE)}
      <path d="M154 176H166M150 176l6 -5v10zM170 176l-6 -5v10z" fill="${WHITE}" stroke="${WHITE}" stroke-width="2"/>`);
  }

  // ==================== ことば ====================
  // ---------- せ ＝ せなか ----------
  add('htw-se', '320 236', 'せ（背）のいちばんめのいみは、くびからおしりまでのぶぶん。つまりせなか', `
    ${bg(236, '#cfe4ea')}${cloud(40, 40, .9)}${cloud(280, 74, .7)}<rect y="112" width="320" height="50" fill="#7fb0c9"/><path d="M14 126h30M250 122h34M210 142h26M40 148h22" stroke="#cfe4ea" stroke-width="2.400" stroke-linecap="round"/><path d="M0 154Q80 146 160 156T320 152V236H0Z" fill="#e3cd9f"/>
    ${shadow(116, 227, 44, 6)}
    <path d="M97 176H135L133 222H118L116 194L114 222H99Z" fill="#4f6f8c"/><path d="M125 176H135L133 222H126Z" fill="#40597a"/><rect x="95" y="219" width="20" height="8" rx="4" fill="${WHITE}"/><rect x="117" y="219" width="20" height="8" rx="4" fill="${WHITE}"/>
    <path d="M92 104L78 150M140 104L154 150" stroke="#4f8d6e" stroke-width="15" stroke-linecap="round"/><circle cx="76.500" cy="159" r="7" fill="#f3cfae"/><circle cx="155.500" cy="159" r="7" fill="#f3cfae"/>
    <rect x="107" y="80" width="18" height="18" fill="#e8b993"/>
    <path d="M100 92Q116 98 132 92Q146 94 146 108L140 178Q116 184 92 178L86 108Q86 94 100 92Z" fill="#72ad8b"/><path d="M132 92Q146 94 146 108L140 178Q134 180 128 180.500Q138 130 132 92Z" fill="#5f9f7f"/>
    <rect x="98" y="95" width="36" height="99" rx="12" fill="#f6d978" opacity=".72" stroke="#fffdf8" stroke-width="2.200" stroke-dasharray="5 4"/>
    <ellipse cx="88" cy="58" rx="5" ry="7" fill="#e8b993"/><ellipse cx="144" cy="58" rx="5" ry="7" fill="#e8b993"/><path d="M116 22C140 22 146 40 145 58C144 74 136 86 116 86S88 74 87 58C86 40 92 22 116 22Z" fill="#6b4a35"/><path d="M98 40Q104 30 116 29" stroke="#8a6449" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M168 94H176V194H168" stroke="${INK}" stroke-width="2.200" fill="none" stroke-linejoin="round"/><path d="M176 144H188" stroke="${INK}" stroke-width="2.200"/>
    ${tag(236, 133, 'くびから', null, null, 13)}${tag(236, 156, 'おしりまで', null, null, 13)}${tag(232, 36, 'せ ＝ せなか', null, null, 16)}`);

  // ---------- せい ＝ たかさ ----------
  add('htw-sei', '320 224', 'せいは、からだのおおきさ、とくにあたまのてっぺんからあしさきまでのたかさ。やまやたてものなど、もののたかさにもつかう', `
    ${bg(224, '#d3e6ea')}${cloud(150, 84, .7)}
    <path d="M128 174L186 74Q192 66 198 74L256 174Z" fill="#7fa58c"/><path d="M196 70Q199 72 200 76L256 174H206Q196 120 196 70Z" fill="#638a73"/><path d="M175 93L186 74Q192 66 198 74L209 93L201 89L193 96L185 89Z" fill="${WHITE}"/>
    <path d="M0 172Q160 160 320 172V224H0Z" fill="#a5c78f"/><path d="M0 196Q160 184 320 196V224H0Z" fill="#8fb57c"/>
    <path d="M250 88H290V178H250Z" fill="#e8d9bd"/><path d="M280 88H290V178H280Z" fill="#c9b48e"/><rect x="246" y="83" width="48" height="6" rx="1.500" fill="#a97f58"/>${[98, 116, 134].map(y => `<path d="M255 ${y}h8v9h-8zM268 ${y}h8v9h-8z" fill="#6a98bd"/>`).join('')}<rect x="260" y="157" width="12" height="21" fill="#8a6449"/>
    ${updown(228, 71, 178)}${updown(304, 83, 178)}
    <path d="M228 71H196" stroke="#c9634e" stroke-width="1.300" stroke-dasharray="3 3"/>
    ${shadow(50, 201, 28)}${person(50, 200, 3.05, { top: '#5f9f7f', bottom: '#4f5a6b' })}<path d="M50 75H98M66 200H98" stroke="#c9634e" stroke-width="1.300" stroke-dasharray="3 3"/>${updown(94, 75, 200)}
    ${tag(66, 58, 'あたまの てっぺん', 50, 76, 11.5)}${tag(136, 209, 'あしさき', 62, 197, 11.5)}
    ${tag(84, 24, 'せい ＝ たかさ', null, null, 15)}${tag(242, 48, 'やまや たてもの にも')}`);

  // ---------- まざる ----------
  {
    const jug = (x, y, r, c, l, f) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${f} 1)"><path d="M30 -20C50 -22 50 22 28 20" stroke="#b7cdd4" stroke-width="6" fill="none"/><path d="M-30 -36L-22 -30V-30H28V28Q28 36 20 36H-18Q-26 36 -26 28V-24Z" fill="#e8f2f4"/><path d="M-26 -22L28 4V28Q28 36 20 36H-18Q-26 36 -26 28Z" fill="${c}"/><path d="M-20 -8V24" stroke="${l}" stroke-width="5" stroke-linecap="round"/></g>`;
    add('htw-mix', '320 236', 'せ はもともと そ（そと・うしろ）がかわったことば。からだつきをいう せい（勢）とおとがちかく、まざったとかんがえられている', `
      ${bg(236, '#f0dcc8')}<rect y="176" width="320" height="60" fill="#b98a5e"/><rect y="176" width="320" height="4" fill="#d2a87c"/>${planks(180, 56, '#8a6449')}
      ${jug(66, 88, 38, '#6a98bd', '#9dbfd8', -1)}${jug(254, 88, -38, '#f2cf6b', '#f9e6a6', 1)}
      <path d="M107 80C124 86 136 112 138 158H148C146 112 134 78 111 73Z" fill="#6a98bd"/><path d="M213 80C196 86 184 112 182 158H172C174 112 186 78 209 73Z" fill="#f2cf6b"/>
      ${shadow(160, 208, 60, 6)}<path d="M96 146H224C224 184 200 206 160 206S96 184 96 146Z" fill="${WHITE}"/><path d="M190 146H224C224 184 200 206 160 206C184 196 192 170 190 146Z" fill="#dfe3de"/><ellipse cx="160" cy="146" rx="64" ry="12" fill="#e6e9e2"/><ellipse cx="160" cy="148" rx="57" ry="9.500" fill="#7fb58a"/><path d="M118 148Q130 140 146 146T160 152" stroke="#6a98bd" stroke-width="3.400" fill="none" stroke-linecap="round"/><path d="M202 148Q190 140 176 146T162 151" stroke="#f2cf6b" stroke-width="3.400" fill="none" stroke-linecap="round"/>
      ${tag(58, 88, 'せ', null, null, 18)}${tag(262, 88, 'せい', null, null, 18)}
      ${lab(74, 30, 'そ → せ（うしろ）', 13)}${lab(246, 30, 'せい（からだつき）', 13)}
      ${tag(160, 58, 'おとが ちかい', null, null, 11.5)}${tag(160, 180, 'まざる', null, null, 14)}`);
  }

  // ---------- 2つの辞書 ----------
  {
    const dic = (x, c, d, l) => `<path d="M${x + 6} 58L${x + 14} 50H${x + 98}L${x + 92} 58Z" fill="${WHITE}"/><path d="M${x + 92} 58L${x + 98} 50V150L${x + 92} 160Z" fill="#e2d9c2"/><path d="M${x + 95} 56V152" stroke="#c4b594" stroke-width="1"/><rect x="${x}" y="58" width="92" height="102" rx="3" fill="${c}"/><rect x="${x}" y="58" width="11" height="102" rx="3" fill="${d}"/><rect x="${x + 18}" y="68" width="68" height="82" rx="2" fill="none" stroke="${l}" stroke-width="1.600"/>`;
    add('htw-two', '320 226', 'じしょによって、せい のゆらいのせつめいがちがう。にほんこくごだいじてんは 勢 とおなじゆらいか、デジタルだいじせんは せ のおとがかわったもの', `
      ${bg(226, '#d9cdb4')}<rect width="320" height="44" fill="#8a6449"/><rect y="40" width="320" height="6" fill="#6b4a35"/>${Array.from({ length: 23 }, (_, i) => `<rect x="${4 + i * 14}" y="${6 + (i * 5) % 9}" width="${11 + i % 3}" height="${34 - (i * 5) % 9}" fill="${['#c9634e', '#6f8f9f', '#d9b56a', '#5f8f7a', '#a98aa0'][(i * 3) % 5]}" opacity=".8"/>`).join('')}
      <rect y="156" width="320" height="70" fill="#b98a5e"/><rect y="156" width="320" height="4" fill="#d2a87c"/>
      ${shadow(66, 161, 56, 5)}${shadow(262, 161, 56, 5)}
      ${person(160, 186, 2.05, { top: '#5f9f7f', legs: false, mouth: 'M-1.500 -27H1.500', arm: '<path d="M-6 -21.500L-9 -13.500M6 -21.500L10 -18L6 -23.500" stroke="#4f8d6e" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="-9" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}<circle cx="172" cy="137" r="4" fill="#f3cfae"/>
      <rect x="120" y="156" width="80" height="4" fill="#d2a87c"/><rect x="120" y="160" width="80" height="6" fill="#b98a5e"/>
      ${dic(16, '#4f7fa8', '#3d668a', '#9dbfd8')}${dic(210, '#c9634e', '#a8503d', '#e9a898')}
      <g class="lb">${T(68, 96, 'にほん', 13.5, '#fff', 'middle', 700)}${T(68, 115, 'こくご', 13.5, '#fff', 'middle', 700)}${T(68, 134, 'だいじてん', 12.5, '#fff', 'middle', 700)}${T(262, 104, 'デジタル', 13.5, '#fff', 'middle', 700)}${T(262, 126, 'だいじせん', 12.5, '#fff', 'middle', 700)}${T(160, 88, '？', 24, '#a8432f', 'middle', 700)}</g>
      ${tag(80, 184, 'からだつきの「せい」', null, null, 11.5)}${tag(80, 206, 'と おなじ？', null, null, 11.5)}${tag(240, 184, '「せ」の おとが', null, null, 12)}${tag(240, 206, 'かわった', null, null, 12)}`);
  }

  // ---------- せいくらべ ----------
  add('htw-seikurabe', '320 232', 'じしょは せい のつかいかたのれいに、せいのたかいひと、せいくらべ をあげている', `
    ${bg(232, '#ecd9b6')}<rect x="12" y="30" width="100" height="148" fill="#a97f58"/>${[[17, 0], [64, 0]].map(([x]) => `<rect x="${x}" y="35" width="43" height="138" fill="#fdf6e4"/><path d="M${x + 14.500} 35V173M${x + 29} 35V173M${x} 62H${x + 43}M${x} 90H${x + 43}M${x} 118H${x + 43}M${x} 146H${x + 43}" stroke="#c9a27c" stroke-width="1.600"/>`).join('')}
    <rect y="178" width="320" height="54" fill="#c3c47f"/><path d="M0 196H320M0 214H320M110 178L96 196M220 178L232 196M180 196V214M60 214L44 232M250 214L268 232" stroke="#8f9a5c" stroke-width="1.600"/><rect y="176" width="320" height="4" fill="#8a6449"/>
    <rect x="134" y="0" width="24" height="200" fill="#c08f60"/><rect x="134" y="0" width="6" height="200" fill="#d9ad7e"/><rect x="151" y="0" width="7" height="200" fill="#a37549"/>
    <path d="M140 113h16M140 122h12M140 131h16" stroke="#7a3f30" stroke-width="2.200" stroke-linecap="round"/>
    ${shadow(106, 205, 24)}${person(106, 204, 2.22, { top: '#e5b844', bottom: '#4f6f8c' }) + G(106, 204, 2.22, '<path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="#fffdf8" stroke-width="3" stroke-linecap="round"/>')}${shadow(186, 205, 22)}${person(186, 204, 1.78, { top: '#dd8f8a', bottom: '#7a5a63', long: true }) + G(186, 204, 1.78, '<path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="#fffdf8" stroke-width="3" stroke-linecap="round"/>')}
    <path d="M106 113H140M186 131H156" stroke="#c9634e" stroke-width="1.600" stroke-dasharray="3 3"/>
    ${shadow(268, 205, 32)}${G(268, 204, 1, `<path d="M-13 -72H13L12 -6H1.500L0 -58L-1.500 -6H-12Z" fill="#5a5f70"/><path d="M-11 -4h8M3 -4h8" stroke="${WHITE}" stroke-width="7" stroke-linecap="round"/>`)}${person(268, 164, 2.6, { top: '#5f9f7f', hair: '#3f3a36', legs: false })}
    ${tag(74, 82, 'せいくらべ', null, null, 14)}${tag(246, 38, 'せいの たかい ひと', 268, 60, 12.5)}`);

  // ---------- しろい とり ----------
  add('htw-swan', '320 226', 'しんちょう のいちばんふるいれいは、1212ねんから15ねんごろのこじだんで、ひとではなくしろいとりのからだのながさを しんちょう三尺 とかいている', `
    ${bg(226, '#d8d3b0')}<path d="M0 84Q50 52 106 78T220 70T320 82V130H0Z" fill="#a9b88c"/><path d="M0 100Q80 84 170 98T320 96V140H0Z" fill="#8fa67c"/><rect y="112" width="320" height="114" fill="#7fabb8"/><path d="M0 112H320V120H0Z" fill="#a8c8cc"/><path d="M20 140h28M270 146h30M252 206h34M16 196h30" stroke="#b9d6da" stroke-width="2.400" stroke-linecap="round"/>
    <path d="M298 150Q296 110 304 84M306 150Q308 116 316 98M290 150Q286 124 280 108" stroke="#6b8a5c" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="172" cy="172" rx="72" ry="7" fill="#5f8c9a"/>
    <path d="M208 140C236 128 238 104 224 92C212 80 218 62 234 62" stroke="#fffdf8" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M214 144C246 130 246 104 230 90" stroke="#dfe3e0" stroke-width="4" fill="none"/>
    <circle cx="236" cy="62" r="11" fill="#fffdf8"/><path d="M244 57L264 65Q258 70 243 69Z" fill="#e09d62"/><path d="M242 56L250 59L244 66Z" fill="#3a3833"/><circle cx="238" cy="59" r="1.900" fill="#2a2924"/>
    <path d="M92 130C110 134 116 122 146 120C184 116 226 126 228 148C228 166 200 172 168 172C130 172 108 156 92 130Z" fill="#fffdf8"/><path d="M108 150C130 164 190 170 227 154C224 168 198 172 168 172C140 172 120 164 108 150Z" fill="#d3dbdb"/><path d="M106 128C130 120 172 118 198 134C186 152 146 156 124 146Q134 146 140 142Q120 142 106 128Z" fill="#eceeea"/><path d="M124 146Q150 152 178 144M140 142Q164 144 184 134" stroke="#c9d1d0" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M92 134V192M264 70V192" stroke="${WHITE}" stroke-width="1.500" stroke-dasharray="3 3"/><path d="M98 188H258" stroke="#c9634e" stroke-width="2.600"/><path d="M101 182L92 188L101 194ZM255 182L264 188L255 194Z" fill="#c9634e"/>
    <g><rect x="12" y="16" width="136" height="50" fill="#fbf1d9"/><rect x="7" y="12" width="8" height="58" rx="3" fill="#8a6449"/><rect x="145" y="12" width="8" height="58" rx="3" fill="#8a6449"/><g class="lb">${T(80, 38, 'こじだん', 15, '', 'middle', 700)}${T(80, 56, '1212〜15ねんごろ', 12)}</g></g>
    ${tag(178, 207, 'しんちょう さんじゃく', null, null, 13)}`);

  // ---------- たいちょう → しんちょう ----------
  add('htw-taichou', '320 216', '1878ねんのかつりょくけんさでは たいちょう とよび、1897ねんのきていから しんちょう になった', `
    <rect width="160" height="216" fill="#d9c4a2"/><rect x="160" width="160" height="216" fill="#d5e3e0"/><path d="M0 44H160M0 76H160M0 108H160M0 140H160" stroke="#c4aa82" stroke-width="1.500"/><rect x="160" y="124" width="160" height="42" fill="#bcd2cd"/>
    <rect y="164" width="320" height="52" fill="#b98a5e"/><rect y="162" width="320" height="4" fill="${WHITE}"/><rect x="158" width="4" height="190" fill="#8a6449"/>
    ${shadow(62, 185, 30)}${post(36, 84, 184, 102, 1, 42)}${person(62, 183, 2, { top: '#f4efe2', bottom: '#4f6f8c', hair: '#3a3532' })}
    ${shadow(262, 185, 30)}${post(288, 84, 184, 117, -1, 46)}${kimono(262, 183, 1.62, '#6a98bd', '#4f5a6b')}
    ${[[80, '#fbf1d9'], [240, '#fff3c4']].map(([x, c]) => `<path d="M${x - 40} 0V34M${x + 40} 0V34" stroke="#8a6449" stroke-width="2"/><rect x="${x - 54}" y="26" width="108" height="46" rx="4" fill="#8a6449"/><rect x="${x - 50}" y="30" width="100" height="38" rx="2" fill="${c}"/>`).join('')}
    <g class="lb">${T(80, 45, '1878ねん', 12)}${T(80, 62, 'たいちょう', 15, '', 'middle', 700)}${T(240, 45, '1897ねん〜', 12)}${T(240, 62, 'しんちょう', 15, '', 'middle', 700)}</g>
    <circle cx="160" cy="130" r="21" fill="${WHITE}"/>${arrow(175, 130, 90, 24, '#e09d62', 9)}
    ${lab(160, 206, 'がっこうの けんさの よびかた', 13.5, WHITE)}`);

  // ---------- stature ----------
  add('htw-stature', '320 236', 'えいごのスタチャーは、ラテンごのスタトゥーラ（たかさ）からきた。もとをたどると たつ といういみ', `
    ${bg(236, '#d3e4ec')}${cloud(214, 24, .7)}<path d="M0 172Q90 150 190 168T320 160V236H0Z" fill="#b5c295"/><rect y="188" width="320" height="48" fill="#d8c49c"/><rect y="188" width="320" height="4" fill="#ebdcba"/>
    ${[16, 128].map(x => `<rect x="${x - 5}" y="50" width="30" height="8" rx="1.500" fill="#e9e2d2"/><rect x="${x}" y="58" width="20" height="124" fill="#f1ebdd"/><path d="M${x + 5} 58V182M${x + 10} 58V182M${x + 15} 58V182" stroke="#d3c9b4" stroke-width="2"/><rect x="${x + 15}" y="58" width="5" height="124" fill="#d3c9b4"/><rect x="${x - 5}" y="182" width="30" height="8" rx="1.500" fill="#e0d7c3"/>`).join('')}
    <rect x="4" y="38" width="156" height="13" fill="#f1ebdd"/><path d="M4 38L82 12L160 38Z" fill="#e4dcc9"/><path d="M24 35L82 16L140 35Z" fill="#cfc5b0"/>
    ${shadow(74, 207, 28)}${person(74, 206, 3, { top: '#6a98bd', bottom: '#4f5a6b' })}${updown(114, 83, 206)}<path d="M74 83H118" stroke="#c9634e" stroke-width="1.300" stroke-dasharray="3 3"/>
    <g class="lb"><rect x="172" y="45" width="132" height="40" rx="10" fill="${WHITE}"/>${T(238, 63, 'stature', 17)}</g><g class="lb">${T(238, 79, 'スタチャー（えいご）', 11.5)}</g>
    ${arrow(238, 91, 0, 16, '#e09d62', 7)}
    <g class="lb"><rect x="172" y="113" width="132" height="40" rx="10" fill="${WHITE}"/>${T(238, 130, 'スタトゥーラ', 14, '', 'middle', 700)}${T(238, 146, 'ラテンごで たかさ', 11.5)}</g>
    ${arrow(238, 159, 0, 16, '#e09d62', 7)}
    <g class="lb"><rect x="190" y="181" width="96" height="28" rx="10" fill="#fff3c4"/>${T(238, 200, 'たつ（sta）', 14, '', 'middle', 700)}</g>`);
})();
