// 場面の図 からだ02：まばたき・もうてん・せの たかさ（記事の中の図）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, sun, tree, plant, person, add } = window.AHA_SCENE;
  const SK = '#f3cfae', SK2 = '#e8b993';
  const at = (x, y, s, g, r = 0) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''}${s === 1 ? '' : ` scale(${s})`}">${g}</g>`;
  const f1 = n => +n.toFixed(1);
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const line = (d, c, w = 2, more = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
  const cross = (x, y, r = 11) => line(`M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}`, WHITE, 8) + line(`M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}`, '#c9634e', 4.5);
  const plus = (x, y, r = 8) => line(`M${x - r} ${y}H${x + r}M${x} ${y - r}V${y + r}`, INK, 3.4);
  const bubble = (x, y, w, h, tx, ty) => `<path d="M${x + w * 0.3} ${y + h - 2}L${tx} ${ty}L${x + w * 0.55} ${y + h - 2}Z" fill="${WHITE}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(12, h / 2)}" fill="${WHITE}"/>`;
  const dots = (x, y) => rep(3, i => `<circle cx="${x + i * 8}" cy="${y}" r="2.200" fill="#b0a899"/>`);
  // ひだりめを てで かくした ひと（こちらむき：ひだりめは 絵の右）
  const cover = (x, y, s, o = {}) => person(x, y, s, { ...o, arm: `<path d="M-6 -21.500L-8.600 -13.500" stroke="${o.top}" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="${SK}"/>` })
    + at(x, y, s, `<path d="M6 -20.500L11.500 -19L8 -27.500" stroke="${o.top}" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="4.200" cy="-30.500" rx="4" ry="3.400" fill="#eabf9b"/><path d="M1.200 -31.500h4M1 -29.800h4" stroke="${SK2}" stroke-width=".7"/>`);

  // ---------- まばたき ----------
  const wink = (x, y) => line(`M${x - 6} ${y}q6 5 12 0M${x - 4} ${y + 2.500}l-1.500 3M${x} ${y + 3}v3.200M${x + 4} ${y + 2.500}l1.500 3`, '#5a4334', 1.6);
  add('et-blink-screen', '320 236', 'あるけんきゅうでは、はなしているときの1ぷんにやく17かいが、がめんを30ぷんみたあとやく6かいにへった。さがないというけんきゅうもある', `
    ${bg(236, '#f3e6d6')}<path d="M164 0H320V236H164Z" fill="#cfdde3"/><path d="M0 116H164V236H0Z" fill="#d8bd97"/><path d="M164 116H320V236H164Z" fill="#a9b9c4"/>
    <rect x="18" y="66" width="130" height="50" rx="10" fill="#4f8a70"/><rect x="24" y="92" width="118" height="26" rx="6" fill="#6fae90"/>
    ${person(56, 116, 1.45, { top: '#e09d62', bottom: '#4f6f8c', long: true, legs: false })}${person(110, 116, 1.45, { top: '#6a98bd', legs: false, mouth: 'M-1.500 -27.800Q0 -25 1.500 -27.800Z' })}
    <rect x="14" y="98" width="138" height="20" rx="8" fill="#5f9f7f"/><path d="M18 118h8v6h-8zM140 118h8v6h-8z" fill="#8a6449"/>
    ${bubble(62, 32, 44, 20, 70, 62)}${dots(76, 42)}
    ${person(286, 112, 1.45, { top: '#e5b844', legs: false, hair: '#3f3a36' })}<path d="M190 96H314V104H190Z" fill="#b0835a"/><path d="M196 104h6v14h-6zM302 104h6v14h-6z" fill="#8a6449"/>
    <path d="M196 46L240 40V90L196 86Z" fill="#3a3f42"/><path d="M200 50L236 45V85L200 82Z" fill="#8fc0dc"/><path d="M214 86l10 1 2 9h-14z" fill="#3a3f42"/><path d="M240 48L270 58V72L240 84Z" fill="${WHITE}" opacity=".4"/>
    <rect x="12" y="126" width="140" height="56" rx="8" fill="#f8efdc"/><rect x="176" y="126" width="134" height="56" rx="8" fill="#e4ecee"/>
    ${rep(17, i => wink(26 + (i % 7) * 18.6, 136 + Math.floor(i / 7) * 16))}${rep(6, i => wink(196 + i * 18.6, 136))}
    ${tag(82, 197, 'はなす やく17かい')}${tag(236, 197, 'がめん30ぷん やく6かい', null, null, 11.5)}
    <path d="M0 212H320V236H0Z" fill="#c4b594"/>${tag(160, 17, '1ぷんの まばたき', null, null, 13)}${T(160, 229, '「さが ない」という けんきゅうも ある', 12)}`);

  add('et-look-punctum', '320 220', 'かがみでじぶんのめがしらをみて、まぶたのふちのはなにちかいところにあるちいさなあな（るいてん）をさがす。さわらない', `
    ${bg(220, '#cfe2e6')}<path d="M0 44H320M0 88H320M0 132H320M0 176H320M40 0V220M280 0V220" stroke="#e4eff1" stroke-width="2"/>
    <rect x="16" y="10" width="288" height="184" rx="26" fill="#a97a52"/><rect x="16" y="10" width="288" height="178" rx="26" fill="#c79a6c"/><clipPath id="f-et-look-punctum-x"><rect x="26" y="20" width="268" height="158" rx="18"/></clipPath>
    <g clip-path="url(#f-et-look-punctum-x)">${bg(220, SK)}<path d="M294 20H246C240 60 236 84 252 112C262 130 268 150 262 178H294Z" fill="#f8dcc2"/><path d="M243 44C236 84 238 100 252 122C260 140 260 160 250 178H232C240 160 238 146 230 130C222 110 230 80 243 44Z" fill="${SK2}" opacity=".7"/>
      <path transform="translate(0 9)" d="M44 62C80 38 146 36 194 52C150 48 86 50 48 72Z" fill="#6b4a35"/>
      ${line('M52 92C84 64 152 58 198 90', '#dca37d', 3)}
      <path d="M56 116C84 76 150 70 190 100C202 106 212 112 218 120C206 126 196 128 188 132C150 158 88 152 56 116Z" fill="${WHITE}"/><path d="M56 116C84 76 150 70 190 100L186 106C148 82 90 88 56 116Z" fill="#d9d3c8"/>
      <circle cx="126" cy="114" r="29" fill="#8a5b38"/><circle cx="126" cy="114" r="22" fill="#a9754a"/><circle cx="126" cy="114" r="12" fill="#2a2924"/><circle cx="116" cy="103" r="6" fill="${WHITE}"/>
      <path d="M194 108C204 110 212 114 218 120C210 124 202 125 196 126C190 120 190 112 194 108Z" fill="#e8a5a0"/>
      ${line('M56 116C84 76 150 70 190 100', '#5a4334', 5)}${line('M190 100C202 106 212 112 218 120', '#e2a48c', 5)}${line('M56 116C88 152 150 158 188 132C196 128 206 126 218 120', '#e2a48c', 5)}
      ${line('M62 106l-9 -7M78 92l-7 -10M98 82l-4 -12M120 77l-1 -12M142 78l4 -12M162 84l7 -10', '#5a4334', 3)}
      <circle cx="195" cy="101" r="2.800" fill="#7a3f38"/><circle cx="193" cy="131" r="2.800" fill="#7a3f38"/>
      ${line('M185 101a10 10 0 1 1 20 0a10 10 0 1 1 -20 0M183 131a10 10 0 1 1 20 0a10 10 0 1 1 -20 0', '#c97f3e', 2.6, 'stroke-dasharray="4 4"')}
      <path d="M26 20H84L40 178H26Z" fill="${WHITE}" opacity=".16"/></g>
    ${T(276, 100, 'はな', 13)}${tag(122, 32, 'めがしらの ちいさな てん')}${tag(130, 206, 'うえと した、さわらずに みる', null, null, 13)}`);

  add('et-look-count', '320 236', 'ほんをよんでいるときと、はなしているときのまばたきのかずを1ぷんずつかぞえてくらべる', `
    ${room(236, 160, '#dfe9dc', '#d8bd97')}<rect x="20" y="56" width="42" height="42" rx="3" fill="#bcdfe9"/><path d="M41 56V98M20 77H62" stroke="${WHITE}" stroke-width="3"/>
    <circle cx="160" cy="70" r="21" fill="#4f7fa8"/><circle cx="160" cy="70" r="17" fill="${WHITE}"/><path d="M160 53A17 17 0 1 1 159.900 53L160 70Z" fill="#f3d58a" opacity=".6"/>${line('M160 70V57', '#c9634e', 2.6)}<circle cx="160" cy="70" r="2.400" fill="${INK}"/><rect x="156" y="44" width="8" height="6" rx="1.500" fill="#4f7fa8"/>
    ${shadow(66, 186, 46, 6)}<rect x="28" y="106" width="76" height="70" rx="14" fill="#a84c39"/>
    ${person(66, 172, 1.75, { top: '#5f9f7f', legs: false, hair: '#3f3a36' })}
    <path d="M42 154Q54 148 66 154Q78 148 90 154V176Q78 170 66 176Q54 170 42 176Z" fill="#c9634e"/><path d="M45 151Q55 146 66 152V173Q55 167 45 172Z" fill="${WHITE}"/><path d="M87 151Q77 146 66 152V173Q77 167 87 172Z" fill="#efe3cc"/><circle cx="43" cy="166" r="4" fill="${SK}"/><circle cx="89" cy="166" r="4" fill="${SK}"/>
    <rect x="18" y="140" width="18" height="44" rx="8" fill="#c9634e"/><rect x="96" y="140" width="18" height="44" rx="8" fill="#c9634e"/><rect x="30" y="174" width="72" height="12" rx="4" fill="#b8503c"/>
    ${shadow(160, 196, 20, 4)}${person(160, 196, 1.5, { top: '#e5b844', bottom: '#4f6f8c' })}<rect x="150" y="166" width="20" height="15" rx="2" fill="${WHITE}"/>${line('M154 170v7M158 170v7M162 170v7M153 176l11 -5', '#4f7fa8', 1.5)}${line('M174 164l-5 9', '#e09d62', 2.6)}<circle cx="149" cy="176" r="3" fill="${SK}"/><circle cx="174" cy="170" r="3" fill="${SK}"/>
    ${shadow(256, 190, 54, 5)}${person(232, 190, 1.75, { top: '#6a98bd', bottom: '#5a5f70', long: true })}${person(284, 190, 1.75, { top: '#e09d62', bottom: '#4f6f8c', mouth: 'M-1.500 -27.800Q0 -25 1.500 -27.800Z' })}
    ${bubble(226, 78, 46, 22, 272, 116)}${dots(241, 89)}
    ${tag(66, 206, 'よむ とき')}${tag(258, 206, 'はなす とき')}${tag(160, 22, 'どっちが おおい？', null, null, 14)}${T(160, 229, '1ぷんずつ かぞえる', 13)}`);

  // ---------- もうてん ----------
  const N1 = '#c99a35', N2 = '#eccb6c', R1 = '#e9a08a', R2 = '#f6cdbd';
  // しさいぼう。up=ひかりを うける さきが うえ
  const cell = (x, y, up, k = 1) => at(x, y, k, `<g${up ? '' : ' transform="scale(1 -1)"'}><rect x="-3.500" y="-14" width="7" height="17" rx="3.500" fill="#6f93ad"/><rect x="-2.500" y="-13" width="2.400" height="14" rx="1.200" fill="#a9c6d6"/><circle cy="7" r="4.400" fill="#4f7391"/></g>`);
  add('bs-disc', '320 230', 'しんけいのせんいはもうまくのおもてがわをとおって1かしょにあつまり、めだまのうしろへぬける。そのぬけぐちにはしさいぼうがない', `
    ${bg(230, '#eaf4f5')}<path d="M0 150H320V230H0Z" fill="#e6c3a4"/>
    <path d="M0 80H146V126H0ZM174 80H320V126H174Z" fill="${R2}"/><path d="M0 122H146V136H0ZM174 122H320V136H174Z" fill="#a5604c"/><path d="M0 136H144L136 162H0ZM176 136H320V162H184Z" fill="${WHITE}"/><path d="M0 154H139L136 162H0ZM181 154H320V162H184Z" fill="#e3ddd0"/>
    <path d="M146 92L144 136L132 170V230H188V170L176 136L174 92Z" fill="${N1}"/><path d="M149 92L147 138L140 172V230H160V92Z" fill="#dcb351"/>
    ${[0, 1, 2, 3, 4].map(i => { const x = 126 - i * 27, y = 90 - i * 2.2, e = 157 - i * 3.6 + 1; return line(`M${x} 103V${f1(y + 4)}Q${x} ${f1(y)} ${x + 5} ${f1(y)}H${f1(e - 8)}Q${f1(e)} ${f1(y)} ${f1(e)} ${f1(y + 10)}L${f1(e - 0.5)} 138L${f1(154 - i * 3.6)} 172V230M${320 - x} 103V${f1(y + 4)}Q${320 - x} ${f1(y)} ${315 - x} ${f1(y)}H${f1(328 - e)}Q${f1(320 - e)} ${f1(y)} ${f1(320 - e)} ${f1(y + 10)}L${f1(320.5 - e)} 138L${f1(166 + i * 3.6)} 172V230`, N2, 2.2); }).join('')}
    ${rep(5, i => cell(126 - i * 27, 109, false) + cell(194 + i * 27, 109, false))}
    ${[40, 100, 220, 280].map(x => arrow(x, 72, 180, 26, '#f0c64f', 7)).join('')}${arrow(160, 76, 180, 30, '#f0c64f', 7)}
    ${tag(160, 22, 'ひかり', null, null, 13)}${tag(60, 184, 'しさいぼう', 72, 119)}${tag(244, 184, 'ぬけぐち（もうてん）', 168, 106, 11.5)}${tag(62, 212, 'ししんけい', 141, 206)}${T(214, 215, 'のうへ', 13, '', 'start')}${arrow(202, 219, 180, 10, '#c97f3e', 6)}`);

  const moon = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f6e7ac"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.25}" r="${f1(r * 0.24)}" fill="#e3cf8c"/><circle cx="${x + r * 0.35}" cy="${y + r * 0.2}" r="${f1(r * 0.3)}" fill="#e3cf8c"/><circle cx="${x - r * 0.1}" cy="${y + r * 0.55}" r="${f1(r * 0.15)}" fill="#e3cf8c"/>`;
  add('bs-size', '320 240', 'ししんけいにゅうとうはちょっけいやく1.5ミリ。みえないはんいはそらでまんげつがやく9こならぶくらい', `
    ${bg(240, '#34466b')}<path d="M0 110H320V240H0Z" fill="#45608a"/>${[[22, 24], [120, 16], [146, 62], [302, 30], [296, 96], [16, 96], [132, 118], [150, 100]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.500" fill="#f6e7ac"/>`).join('')}
    <path d="M0 176L40 150L86 178L150 152L214 180L268 156L320 176V240H0Z" fill="#2c3b59"/><path d="M0 198Q160 184 320 198V240H0Z" fill="#3f5f58"/>
    <rect x="182" y="14" width="110" height="112" rx="50" fill="#1f2c48" opacity=".55"/>${rep(9, i => moon(205 + (i % 3) * 32, 38 + Math.floor(i / 3) * 32, 14))}
    <circle cx="76" cy="78" r="50" fill="${WHITE}"/><circle cx="76" cy="78" r="45" fill="#d9785f"/><circle cx="70" cy="72" r="36" fill="#e39178" opacity=".6"/>
    ${line('M90 76C80 58 66 50 46 50M90 76C96 56 100 50 104 46M90 82C80 98 64 106 48 104M90 82C96 98 98 106 104 110M80 60C72 62 64 62 56 66M78 98C72 94 64 94 56 92', '#b04f40', 2.4)}<ellipse cx="91" cy="79" rx="8" ry="9.500" fill="#fbe6b4"/><ellipse cx="91" cy="79" rx="3.500" ry="4.500" fill="${WHITE}"/>
    ${shadow(160, 211, 18, 3)}${cover(160, 211, 1.35, { top: '#c9634e', bottom: '#5a7390' })}
    ${tag(237, 144, 'まんげつ やく 9こぶん')}${tag(76, 144, 'めの おく', 76, 118)}${tag(160, 226, 'ぬけぐちは ちょっけい やく 1.5ミリ')}`);

  // うえから みた あたま（まえが うえ）。cl=ひだりめを とじる
  const top = (x, y, s, cl, c) => at(x, y, s, `<path d="M-40 34C-40 16 -22 10 0 10S40 16 40 34V44H-40Z" fill="${c}"/><ellipse cx="-27" cy="-2" rx="5" ry="8" fill="${SK2}"/><ellipse cx="27" cy="-2" rx="5" ry="8" fill="${SK2}"/><path d="M-26 -4C-26 -20 -16 -27 0 -27S26 -20 26 -4Z" fill="${SK}"/><path d="M-5 -25Q0 -37 5 -25Z" fill="${SK2}"/><circle cy="0" r="25.500" fill="#5a4334"/><path d="M-20 -6A21 21 0 0 1 8 -20" stroke="#7d604c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-25 -4Q0 -26 25 -4L22 -15Q0 -30 -22 -15Z" fill="${SK}"/>${cl ? line('M-16 -20q4 -3 8 -3.500', INK, 2.4) : `<circle cx="-12" cy="-21" r="4.500" fill="${WHITE}"/><circle cx="-12" cy="-23" r="2.400" fill="${INK}"/>`}<circle cx="12" cy="-21" r="4.500" fill="${WHITE}"/><circle cx="12" cy="-23" r="2.400" fill="${INK}"/>`);
  add('bs-where', '320 230', 'もうてんは、みているてんからみみがわへやく15〜20どのところにある。たかさはひとによってずれる', `
    ${bg(230, '#dcc39c')}<path d="M0 74H320M0 118H320M0 162H320M0 206H320" stroke="#ceb288" stroke-width="2"/><path d="M0 0H320V34H0Z" fill="#8fb0a4"/><path d="M0 28H320V36H0Z" fill="${WHITE}"/>
    ${(() => { const p = a => f1(142 + 144 * Math.tan(a * Math.PI / 180)); return `<path d="M142 184L${p(15)} 40H${p(20)}Z" fill="#5d6c75" opacity=".5"/>${line(`M142 184V48`, '#c9634e', 2.6, 'stroke-dasharray="6 5"')}${line(`M142 114A70 70 0 0 1 ${f1(142 + 70 * Math.sin(17.5 * Math.PI / 180))} ${f1(184 - 70 * Math.cos(17.5 * Math.PI / 180))}`, '#c97f3e', 3.4)}<ellipse cx="${p(17.5)}" cy="40" rx="9" ry="8" fill="#4a4f52"/>`; })()}
    <circle cx="142" cy="40" r="7" fill="#c9634e"/><circle cx="140" cy="38" r="2.600" fill="#e8a08c"/>
    ${shadow(130, 212, 50, 16)}${top(130, 205, 1, true, '#6a98bd')}
    ${tag(76, 58, 'みる てん', 138, 42)}${tag(256, 58, 'もうてん', 192, 42)}${tag(236, 108, 'みみがわへ', 157, 116)}${tag(236, 132, '15〜20ど', null, null, 13)}${tag(58, 160, 'ひだりめ とじる', 118, 183)}${tag(244, 184, 'みぎめで みる', 146, 184)}`);

  const apple = (x, y) => `<circle cx="${x - 3.500}" cy="${y}" r="9" fill="#c9634e"/><circle cx="${x + 3.500}" cy="${y}" r="9" fill="#b8503c"/><circle cx="${x - 5}" cy="${y - 3}" r="3" fill="#e08a74"/>${line(`M${x} ${y - 7}q0 -5 3 -7`, '#6b4a35', 2)}<path d="M${x + 1} ${y - 9}q6 -6 10 -2q-4 5 -10 2z" fill="#5f9f7f"/>`;
  const orange = (x, y) => `<circle cx="${x}" cy="${y}" r="10.500" fill="#e09d62"/><circle cx="${x - 3}" cy="${y - 3}" r="5" fill="#efb884"/><path d="M${x} ${y - 9}q5 -6 9 -2q-4 4 -9 2z" fill="#5f9f7f"/>`;
  add('bs-two-eyes', '320 236', 'りょうめでみるときは、みぎめのもうてんにはいったものをひだりめがみておぎなう', `
    ${bg(236, '#c79a6c')}<path d="M0 60H320M0 108H320M0 156H320" stroke="#ba8c5e" stroke-width="2"/><path d="M0 200H320V236H0Z" fill="#9db8a4"/><path d="M0 196H320V203H0Z" fill="#a97a52"/>
    <path d="M147 188L22 44H262Z" fill="#8fc0dc" opacity=".5"/><path d="M173 188L58 44H298Z" fill="#f3d58a" opacity=".5"/>
    <circle cx="211" cy="68" r="20" fill="#5d6c75" opacity=".45"/><circle cx="109" cy="68" r="20" fill="#5d6c75" opacity=".45"/><circle cx="211" cy="70" r="16" fill="${WHITE}"/><circle cx="109" cy="70" r="16" fill="${WHITE}"/>${apple(211, 70)}${orange(109, 70)}
    ${line('M149 180L199 88', '#4f7fa8', 3.4)}<path d="M204 79L203 91L194 86Z" fill="#4f7fa8"/>${line('M171 180L121 88', '#c99a35', 3.4)}<path d="M116 79L117 91L126 86Z" fill="#c99a35"/>
    ${shadow(160, 218, 46, 14)}${top(160, 208, 1, false, '#c9634e')}
    ${tag(258, 112, 'みぎめの もうてん', 226, 82, 11.5)}${tag(67, 112, 'ひだりめの もうてん', 94, 82, 11.5)}${tag(66, 184, 'ひだりめ', 144, 187)}${tag(252, 184, 'みぎめ', 176, 187)}
    ${tag(160, 22, 'もう かたほうの めが おぎなう', null, null, 13)}`);

  const papered = (x, extra) => `<rect x="${x - 4}" y="14" width="140" height="122" rx="6" fill="#8a6449"/><rect x="${x}" y="18" width="132" height="114" rx="3" fill="#cde2e8"/>${rep(7, i => `<path d="M${x} ${24 + i * 16}h132v6h-132z" fill="#9cc0d0"/>`)}${plus(x + 28, 75, 7)}${extra}`;
  add('bs-fill', '320 236', 'かためでみても、もうてんはくろいあなにはみえない。のうがまわりのいろやもようであなをうめる', `
    ${room(236, 188, '#f3e6d6')}${papered(14, `<circle cx="102" cy="75" r="18" fill="#2f3336"/>${cross(102, 75, 13)}`)}${papered(174, `<circle cx="262" cy="75" r="18" fill="none" stroke="#c97f3e" stroke-width="2.600" stroke-dasharray="5 4"/>`)}
    ${next(157, 75)}
    ${shadow(160, 218, 22, 4)}${cover(160, 218, 1.75, { top: '#e5b844', bottom: '#4f6f8c' })}
    ${tag(70, 158, 'くろい あな？')}${tag(250, 158, 'まわりで うめる')}${T(62, 215, 'かためで みても…', 12)}${T(256, 215, 'あなは みえない', 12)}`);

  // 1668年の学者。うしろむき
  add('bs-mariotte', '320 240', '1668ねんにはっぴょう。マリオットはかべにかみを2まいはり、みぎめで1まいめをみつめてさがると、やく3メートルで2まいめがきえた', `
    ${bg(240, '#5d6c62')}<path d="M0 160H320V240H0Z" fill="#b98f63"/><path d="M0 154H320V162H0Z" fill="#8a6449"/><path d="M130 162L96 240M180 162L176 240M230 162L256 240M280 162L336 240M80 162L16 240" stroke="#a97f55" stroke-width="2"/>
    <rect x="0" y="30" width="62" height="130" fill="#8a6449"/>${[36, 76, 116].map((y, r) => `<rect x="0" y="${y}" width="56" height="34" fill="#5b4030"/>${rep(6, i => `<rect x="${2 + i * 9}" y="${y + 6 + (i * 5 + r * 3) % 7}" width="7.500" height="${28 - (i * 5 + r * 3) % 7}" fill="${['#c9634e', '#e5b844', '#6a98bd', '#e9dcc0', '#5f9f7f'][(i + r) % 5]}"/>`)}`).join('')}
    <circle cx="188" cy="84" r="10" fill="${WHITE}"/><circle cx="250" cy="98" r="10" fill="${WHITE}" opacity=".22"/><circle cx="250" cy="98" r="11" fill="none" stroke="#f0b27a" stroke-width="2.400" stroke-dasharray="4 4"/>
    ${line('M126 92L175 85', '#f3d58a', 2.4, 'stroke-dasharray="6 5"')}
    ${shadow(104, 222, 36, 6)}<path d="M88 186H102L101 220H89ZM106 186H120L119 220H107Z" fill="#e9dcc0"/><path d="M86 217h16v7h-16zM106 217h16v7h-16z" fill="#3a3833"/>
    <path d="M84 118Q104 108 124 118Q131 150 134 194Q104 204 74 194Q77 150 84 118Z" fill="#7a4c5c"/><path d="M104 114Q118 112 124 118Q131 150 134 194Q120 199 104 200Z" fill="#663e4d"/><path d="M104 150V200" stroke="#533140" stroke-width="2"/>
    ${line('M123 124L133 150L132 166', '#663e4d', 11)}<circle cx="132" cy="173" r="5" fill="${SK}"/>
    <circle cx="104" cy="92" r="19" fill="${SK}"/>${line('M84 124L68 116L79 97', '#7a4c5c', 11)}<ellipse cx="84" cy="90" rx="6" ry="5" fill="${SK2}"/>
    <path d="M86 90C82 68 94 62 105 62S127 68 122 90C130 100 128 112 126 124Q116 130 104 128Q92 130 84 122C82 112 82 100 86 90Z" fill="#6b4a35"/>${line('M94 74C90 92 96 104 91 118M105 72C102 90 108 104 104 120M115 76C113 92 119 104 116 118', '#8a6449', 3)}
    ${line('M158 166L146 218', '#fff1c9', 3)}<path d="M160 162L163 171L154 169ZM145 224L142 214L151 217Z" fill="#fff1c9"/>
    ${tag(218, 192, 'やく3メートル', 152, 192, 13)}${arrow(302, 231, 180, 14, '#fff1c9')}${tag(236, 222, 'すこしずつ さがる', null, null, 11.5)}
    ${tag(204, 56, 'みる', 190, 78)}${tag(270, 130, 'きえる', 252, 102)}${tag(174, 20, '1668ねん マリオット', null, null, 13)}`);

  const wig = (x, y, s, top, hair) => person(x, y, s, { top, hair, long: true, bottom: '#4a4038' }) + at(x, y, s, `<path d="M-9 -34C-12 -28 -11 -20 -8.500 -17C-6 -18 -6.500 -24 -7.600 -31ZM9 -34C12 -28 11 -20 8.500 -17C6 -18 6.500 -24 7.600 -31Z" fill="${hair}"/><path d="M-3 -22.500H3L2 -16.500H-2Z" fill="${WHITE}"/>`);
  add('bs-choroid', '320 240', 'マリオットはもうてんのはっけんにおどろいて、ものをみているのはもうまくではなく、そのうしろのみゃくらくまくだとかんがえてしまった。ただしいのはもうまく', `
    ${bg(240, '#eadcc4')}<path d="M168 200H320V240H168Z" fill="#c79a6c"/><path d="M0 0H140Q196 120 140 240H0Z" fill="#e6c3a4"/><path d="M0 0H124Q180 120 124 240H0Z" fill="${WHITE}"/><path d="M0 0H108Q164 120 108 240H0Z" fill="#a5604c"/><path d="M0 0H76Q132 120 76 240H0Z" fill="${R1}"/><path d="M0 0H70Q126 120 70 240H0Z" fill="${R2}"/><path d="M0 0H36Q92 120 36 240H0Z" fill="#eaf4f5"/>
    ${line('M94 0Q128 60 122 110M108 196Q122 172 123 150', '#c9634e', 3)}
    ${rep(3, i => arrow(46, 96 + i * 22, 90, 22, '#f0c64f', 6))}${rep(7, i => { const y = 52 + i * 23, d = f1(28 * (1 - ((y - 120) / 120) ** 2)); return at(56 + d, y, 0.85, cell(0, 0, true), 90); })}
    <circle cx="82" cy="120" r="19" fill="none" stroke="${WHITE}" stroke-width="7"/><circle cx="82" cy="120" r="19" fill="none" stroke="#2e8a63" stroke-width="4"/>${cross(122, 130, 8)}
    ${shadow(210, 212, 26, 4)}${shadow(282, 212, 22, 4)}${wig(210, 212, 1.9, '#7a4c5c', '#6b4a35')}${wig(282, 212, 1.65, '#4f6f8c', '#8d8478')}
    ${bubble(172, 48, 140, 52, 212, 128)}${T(242, 70, '「みて いるのは', 13)}${T(242, 89, 'うしろの まく」', 13)}
    ${tag(242, 30, 'マリオットの かんがえ')}${tag(264, 229, 'ペケが はんろん', 282, 184, 11.5)}
    ${tag(44, 24, 'もうまく', 67, 48)}${tag(116, 227, 'みゃくらくまく', 116, 182, 11.5)}${tag(38, 203, 'ただしい', 73, 137)}${T(26, 82, 'ひかり', 11.5)}`);

  // タコ：あたま と 8本の うで
  const tako = (x, y, s) => at(x, y, s, line('M-15 8C-22 22 -36 16 -34 6M-11 12C-14 30 -30 32 -34 24M-6 14C-6 32 -16 38 -22 34M-2 14C-2 30 -4 38 -9 40', '#b8503c', 7) + line('M15 8C22 22 36 16 34 6M11 12C14 30 30 32 34 24M6 14C6 32 16 38 22 34M2 14C2 30 4 38 9 40', '#c9634e', 7) + `<path d="M0 -40C22 -40 26 -18 18 -4C15 4 18 8 16 14Q0 22 -16 14C-18 8 -15 4 -18 -4C-26 -18 -22 -40 0 -40Z" fill="#c9634e"/><path d="M-6 -34C-18 -32 -19 -18 -14 -10" stroke="#e08a74" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-8" cy="2" r="5.500" fill="#f8efdc"/><circle cx="8" cy="2" r="5.500" fill="#f8efdc"/><path d="M-11.500 2h7M4.500 2h7" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`);
  add('bs-octopus', '320 258', 'タコのめはしんけいがもうまくのうしろからつながるのでもうてんがない。ひとのめはしんけいがまえをとおるのでぬけぐちがいる', `
    <rect width="160" height="258" fill="#dfe9dc"/><rect x="160" width="160" height="258" fill="#a9cfdc"/><path d="M160 74Q200 62 240 74T320 70V258H160Z" fill="#8dbccd"/><path d="M0 84H160V258H0Z" fill="#cbdcc9"/>
    ${person(92, 107, 1.9, { top: '#6a98bd', legs: false })}${tako(250, 44, 0.8)}<circle cx="300" cy="20" r="4" fill="#dcebee"/><circle cx="292" cy="34" r="2.500" fill="#dcebee"/>
    ${[24, 88, 232, 296].map(x => arrow(x, 134, 180, 14, '#f0c64f', 6)).join('')}
    <path d="M8 140H72V178H8ZM88 140H152V178H88Z" fill="${R2}"/><path d="M8 178H72V184H8ZM88 178H152V184H88Z" fill="#a5604c"/>
    <path d="M73 144H87V204H73Z" fill="${N1}"/>${rep(3, i => { const x = 60 - i * 19, y = 148 - i * 2.6, e = 78.5 - i * 2; return line(`M${x} 158V${f1(y)}H${e - 3}Q${e} ${f1(y)} ${e} ${f1(y + 4)}V202M${160 - x} 158V${f1(y)}H${163 - e}Q${160 - e} ${f1(y)} ${160 - e} ${f1(y + 4)}V202`, N2, 2); })}${rep(3, i => cell(60 - i * 19, 162, false, 0.85) + cell(100 + i * 19, 162, false, 0.85))}
    <path d="M168 140H312V178H168Z" fill="${R2}"/>${rep(7, i => line(`M${181 + i * 19.7} 172V188Q${181 + i * 19.7} 194 ${188 + i * 17} 194`, N1, 2.4))}<path d="M176 190H308Q314 194 308 198H176Q170 194 176 190Z" fill="${N1}"/><path d="M178 191.500H306V194H178Z" fill="${N2}"/>${rep(7, i => cell(f1(181 + i * 19.7), 160, true, 0.85))}
    ${tag(30, 24, 'ひと', null, null, 14)}${tag(188, 24, 'タコ', null, null, 14)}${tag(160, 112, 'ひかりは うえから')}
    ${tag(80, 216, 'まえを とおって ぬける', null, null, 11.5)}${tag(240, 216, 'うしろから つながる', null, null, 11.5)}${T(80, 246, 'もうてん あり', 14, '#a84c39', 'middle', 700)}${T(240, 246, 'もうてん なし', 14, '#2c5f7a', 'middle', 700)}`);

  add('bs-look-test', '320 244', 'かみにひだりに「＋」、みぎに「●」をかく。ひだりめをかくし、みぎめで「＋」をみつめたまま、かみをちかづけたりはなしたりすると「●」がきえる', `
    ${bg(244, '#dfe9dc')}<path d="M0 176H320V244H0Z" fill="#c79a6c"/><path d="M0 172H320V178H0Z" fill="#d8b188"/>
    <path d="M56 50H272V142H56Z" fill="#2a2924" opacity=".12"/><path d="M52 44H268V136H52Z" fill="${WHITE}"/><path d="M52 130H268V136H52Z" fill="#ebe4d6"/>
    ${plus(90, 80, 12)}<circle cx="230" cy="80" r="11" fill="${INK}"/>${line('M90 112H230M90 106v12M230 106v12', '#8a7a69', 1.8)}<rect x="112" y="102" width="96" height="20" fill="${WHITE}"/>${T(160, 117, '8センチくらい', 13)}
    <path d="M250 200L240 152Q236 134 246 126Q256 122 260 134L268 146L292 200Z" fill="${SK}"/><path d="M262 140L268 146L292 200H276Z" fill="${SK2}"/><path d="M242 200L236 178H284L300 200L312 244H252Z" fill="#6a98bd"/><path d="M243 130q5 -5 9 0" stroke="${SK2}" stroke-width="2" fill="none"/>
    ${shadow(46, 236, 26, 4)}${cover(46, 234, 1.9, { top: '#e5b844', bottom: '#4f6f8c' })}
    ${arrow(78, 186, 270, 24, '#fff1c9')}${arrow(232, 186, 90, 24, '#fff1c9')}${tag(155, 186, 'ちかづける・はなす', null, null, 11.5)}
    ${tag(160, 22, 'ひだりめを かくし、みぎめで ＋ を みる')}${T(162, 224, 'どこで ● が きえる？', 14, '', 'middle', 700)}`);

  add('bs-look-fill', '320 220', '「●」がきえたとき、くろいあなではなく、かみのしろやノートのせんでうまってみえることをたしかめる', `
    ${bg(220, '#c79a6c')}<path d="M0 54H320M0 110H320M0 166H320" stroke="#ba8c5e" stroke-width="2"/>
    <path d="M18 34H152V146H18Z" fill="#2a2924" opacity=".15"/><path d="M14 28H148V140H14Z" fill="${WHITE}"/>${plus(42, 84, 9)}<circle cx="116" cy="84" r="13" fill="none" stroke="#c97f3e" stroke-width="2.600" stroke-dasharray="5 4"/>
    <path d="M178 34H312V146H178Z" fill="#2a2924" opacity=".15"/><path d="M174 28H308V140H174Z" fill="#fbf8ee"/>${rep(6, i => `<path d="M174 ${44 + i * 16}H308" stroke="#8fb4d0" stroke-width="1.800"/>`)}<path d="M174 28h12v112h-12z" fill="#4f7fa8"/>${rep(6, i => `<circle cx="180" cy="${40 + i * 18}" r="2.600" fill="#c79a6c"/>`)}${plus(208, 84, 9)}<circle cx="282" cy="84" r="13" fill="none" stroke="#c97f3e" stroke-width="2.600" stroke-dasharray="5 4"/>
    ${at(160, 178, 1, `<path d="M-60 -4H44L58 0L44 4H-60Z" fill="#e5b844"/><path d="M-60 1H44L58 0L44 4H-60Z" fill="#c99a35"/><path d="M44 -4L58 0L44 4Z" fill="#f3dcb8"/><path d="M53 -1.500L58 0L53 1.500Z" fill="${INK}"/><rect x="-68" y="-4" width="10" height="8" rx="2" fill="#d98472"/>`, 3)}
    ${tag(81, 158, 'しろで うまる')}${tag(241, 158, 'せんが つながる？')}${T(160, 207, '● が きえた ところは どう みえる？', 13)}`);

  // ---------- せの たかさ ----------
  // からだの わりあいを かえられる ひと。H=しんちょう、hf=あたまの わりあい、lf=あしの わりあい
  const body = (x, y, H, hf, lf, o = {}, r = 0) => {
    const { t = '#6a98bd', b = '#4f6f8c', hair = '#5a4334', long = false, shoe = INK, w = H * 0.105 } = o, h = H * hf, L = H * lf, s = -(H - h), n = f1;
    return `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''}"><path d="M${n(-w * 0.9)} ${n(-L - 4)}H${n(w * 0.9)}L${n(w * 0.8)} -3H${n(w * 0.14)}L0 ${n(-L * 0.94)}L${n(-w * 0.14)} -3H${n(-w * 0.8)}Z" fill="${b}"/><path d="M${n(-w * 0.75)} -2.500H${n(-w * 0.3)}M${n(w * 0.3)} -2.500H${n(w * 0.75)}" stroke="${shoe}" stroke-width="5" stroke-linecap="round"/>${line(`M${n(-w * 0.8)} ${n(s + w * 0.5)}L${n(-w * 1.5)} ${n(s * 0.55 - L * 0.42)}M${n(w * 0.8)} ${n(s + w * 0.5)}L${n(w * 1.5)} ${n(s * 0.55 - L * 0.42)}`, t, n(w * 0.55))}<circle cx="${n(-w * 1.55)}" cy="${n(s * 0.55 - L * 0.42 + w * 0.3)}" r="${n(w * 0.27)}" fill="${SK}"/><circle cx="${n(w * 1.55)}" cy="${n(s * 0.55 - L * 0.42 + w * 0.3)}" r="${n(w * 0.27)}" fill="${SK}"/><path d="M${n(-w * 0.6)} ${n(s - 2)}H${n(w * 0.6)}Q${n(w)} ${n(s)} ${n(w)} ${n(s + w * 0.6)}V${n(-L)}H${n(-w)}V${n(s + w * 0.6)}Q${n(-w)} ${n(s)} ${n(-w * 0.6)} ${n(s - 2)}Z" fill="${t}"/><g transform="translate(0 ${n(s)}) scale(${(h / 18.4).toFixed(3)}) translate(0 22.600)">${long ? `<path d="M-8.600 -32C-9.600 -26 -9.400 -21 -8 -20H8C9.400 -21 9.600 -26 8.600 -32Z" fill="${hair}"/>` : ''}<circle cy="-31" r="8.400" fill="${SK}"/><path d="M-8.700 -30.500C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.700 -30.500C7.600 -34 5 -35.400 1.500 -35.200C-2 -35 -6.600 -34.500 -8.700 -30.500Z" fill="${hair}"/><circle cx="-3" cy="-30.400" r="1" fill="${INK}"/><circle cx="3" cy="-30.400" r="1" fill="${INK}"/><circle cx="-5.200" cy="-28" r="1.500" fill="#e3aab2"/><circle cx="5.200" cy="-28" r="1.500" fill="#e3aab2"/><path d="M-1.800 -27.600Q0 -26 1.800 -27.600" stroke="${INK}" stroke-width=".9" fill="none" stroke-linecap="round"/></g></g>`;
  };
  // ながい ほね（growing-taller の図と おなじ いろ）。m: 1=いた、2=あとの せん、0=なし
  const bone = (m = 1) => `<path d="M-13 -50C-16 -66 -34 -66 -34 -80C-34 -96 -12 -98 0 -90C12 -98 34 -96 34 -80C34 -66 16 -66 13 -50V50C16 66 34 66 34 80C34 96 12 98 0 90C-12 98 -34 96 -34 80C-34 66 -16 66 -13 50Z" fill="#fbf4e2"/><path d="M13 -50V50C16 66 34 66 34 80C34 96 12 98 0 90C16 88 18 74 8 64C3 58 4 40 4 0S3 -58 8 -64C18 -74 24 -84 20 -92C30 -92 34 -86 34 -80C34 -66 16 -66 13 -50Z" fill="#e3d3ab"/><path d="M-7 -44V44" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/>${m === 1 ? `<path d="M-25 -66Q0 -58 25 -66L21 -59Q0 -51 -21 -59ZM-25 66Q0 58 25 66L21 59Q0 51 -21 59Z" fill="#e08a4a"/><path d="M-25 -66Q0 -58 25 -66L24 -63.500Q0 -56 -24 -63.500ZM-21 59Q0 51 21 59L22 61Q0 53 -22 61Z" fill="#f5b57f"/>` : m === 2 ? line('M-22 -62Q0 -55 22 -62M-22 62Q0 55 22 62', '#a98e63', 2.2) : ''}`;

  add('htb-stack', '320 300', 'しんちょうは、あたまのほね、せぼね、こつばん、ふとももとすねのほね、かかとのほねをたてにつみかさねたたかさ', `
    ${room(300, 262, '#dcebee', '#d8bd97')}<path d="M60 280H190L200 292H50Z" fill="#8fa3ad"/><path d="M60 276H190V282H60Z" fill="#b7c6cd"/>
    <rect x="66" y="18" width="9" height="260" fill="#c79a6c"/>${rep(24, i => `<path d="M66 ${28 + i * 10.6}h${i % 5 ? 4 : 7}" stroke="#6b4a35" stroke-width="1.300"/>`)}<path d="M64 17H150V23H64Z" fill="#8a6449"/>
    <path d="M124 23C146 23 150 42 147 56C146 66 140 71 135 74C136 82 142 84 152 86C162 89 165 98 166 110L170 158Q170 166 164 166Q159 165 158 158L153 116L150 150L153 172L149 222L148 268Q158 270 158 276H128L127 222L124 184L121 222L120 276H90Q90 270 100 268L99 222L95 172L98 150L95 116L90 158Q89 165 84 166Q78 166 78 158L82 110C83 98 86 89 96 86C106 84 112 82 113 74C108 71 102 66 101 56C98 42 102 23 124 23Z" fill="#8fb4cf"/>
    <path d="M124 26C141 26 145 38 143 49C142 56 138 58 136 60L134 69Q124 73 114 69L112 60C110 58 106 56 105 49C103 38 107 26 124 26Z" fill="#fbf4e2"/><path d="M134 28C142 32 144 40 143 49C142 56 138 58 136 60L134 69Q130 71 126 71C134 62 138 46 134 28Z" fill="#e3d3ab"/><ellipse cx="116" cy="50" rx="4.500" ry="4.200" fill="#9d9079"/><ellipse cx="132" cy="50" rx="4.500" ry="4.200" fill="#9d9079"/><path d="M124 55l-2 4h4z" fill="#9d9079"/><path d="M118 63.500Q124 67 130 63.500" stroke="#9d9079" stroke-width="1.600" stroke-linecap="round"/>
    ${rep(8, i => `<rect x="${117 - i * 0.3}" y="${f1(75 + i * 9)}" width="${14 + i * 0.6}" height="6.400" rx="2" fill="#fbf4e2"/><rect x="${126}" y="${f1(75 + i * 9)}" width="${5 + i * 0.3}" height="6.400" rx="2" fill="#e3d3ab"/><rect x="118" y="${f1(81.2 + i * 9)}" width="12" height="3" rx="1.500" fill="#d98a94"/>`)}
    <path d="M101 146Q112 143 118 149H130Q136 143 147 146Q149 158 139 165L132 172H116L109 165Q99 158 101 146Z" fill="#fbf4e2"/><path d="M130 149Q136 143 147 146Q149 158 139 165L132 172H124Q136 164 130 149Z" fill="#e3d3ab"/><circle cx="116" cy="164" r="3.200" fill="#8fb4cf"/><circle cx="132" cy="164" r="3.200" fill="#8fb4cf"/>
    ${at(109, 194, 0.27, bone(0))}${at(139, 194, 0.27, bone(0))}${at(110, 242, 0.235, bone(0))}${at(138, 242, 0.235, bone(0))}<path d="M103 266h13q2 4 1 10h-16q-1 -6 2 -10zM132 266h13q3 4 2 10h-16q-1 -6 1 -10z" fill="#fbf4e2"/><path d="M112 266h4q2 4 1 10h-6zM141 266h4q3 4 2 10h-6z" fill="#e3d3ab"/>
    ${line('M46 30V270', '#c9634e', 3)}<path d="M46 22L52 33H40ZM46 278L52 267H40Z" fill="#c9634e"/>
    ${tag(42, 232, 'しんちょう', null, null, 11.5)}${tag(242, 40, 'あたまの ほね', 137, 42)}${tag(214, 82, 'せぼね', 128, 96)}${tag(233, 106, 'ほねの つみきと', null, null, 11.5)}${tag(225, 129, 'クッション', null, null, 11.5)}${tag(226, 156, 'こつばん', 141, 154)}${tag(240, 192, 'ふとももの ほね', 139, 194)}${tag(232, 234, 'すねの ほね', 139, 240)}${tag(232, 272, 'かかとの ほね', 142, 272)}`);

  // うえから みた ふとんの うえで せくらべ
  add('htb-head-ratio', '320 264', 'あたまはしんちょうの、うまれたときに4ぶんの1くらい、6さいで5ぶんの1より ちいさく、こうこうせいで おとなとおなじくらいの7ぶんの1くらいになる', `
    ${bg(264, '#c8cf9f')}${rep(26, i => `<path d="M0 ${6 + i * 10}H320" stroke="#bbc38f" stroke-width="1.200"/>`)}<path d="M104 0H110V264H104ZM212 0H218V264H212Z" fill="#7d8a5a"/>
    ${[[8, 124, '#f3dcc0', '#e6c8a4'], [116, 60, '#cde2e8', '#b2d0da'], [224, 8, '#eed3cf', '#deb9b4']].map(([x, y, a, b]) => `<rect x="${x}" y="${y}" width="90" height="${222 - y}" rx="8" fill="${b}"/><rect x="${x}" y="${y}" width="86" height="${218 - y}" rx="8" fill="${a}"/>`).join('')}
    ${[[42, 60, 0.25, 0.37, { t: '#f0cf73', b: '#f0cf73', shoe: '#f0cf73', w: 8 }], [152, 124, 0.19, 0.48, { t: '#6a98bd', b: '#c79a6c', shoe: SK, w: 12 }], [262, 176, 0.15, 0.49, { t: '#5f9f7f', b: '#5a5f70', shoe: SK, w: 15 }]].map(([x, H, hf, lf, o]) => { const r = x + (o.w * 1.8) + 6, h = f1(H * hf); return body(x, 210, H, hf, lf, o) + `<rect x="${f1(r)}" y="${210 - H}" width="8" height="${H}" rx="2" fill="${WHITE}"/><rect x="${f1(r)}" y="${210 - H}" width="8" height="${h}" rx="2" fill="#c9634e"/>` + line(`M${f1(x + 2)} ${f1(210 - H + h)}H${f1(r + 8)}`, '#c9634e', 1.6, 'stroke-dasharray="3 3"'); }).join('')}
    ${tag(53, 138, 'あかちゃん')}${tag(160, 74, '6さい')}${tag(268, 21, 'こうこうせい', null, null, 11.5)}
    <path d="M0 226H320V264H0Z" fill="#a9b27c"/>${T(52, 250, 'あたま 25%', 13)}${T(161, 250, '20%より ちいさい', 12)}${T(269, 250, 'あたま 15%', 13)}`);

  add('htb-legs-ratio', '320 230', 'あたまからあしのつけねまでと、あしのつけねからかかとまでのながさのひは、うまれたとき1.7、1さい1.5、5さい1.2、7さいすぎると1.0。あしがよくのびる', `
    ${bg(230, '#c79a6c')}${[[30, 50], [90, 215], [200, 48], [300, 214], [160, 216], [240, 42]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#b0835a"/>`).join('')}
    ${[[1.7, '0さい', 0.25, 'long'], [1.5, '1さい', 0.23], [1.2, '5さい', 0.2, 'long'], [1.0, '7さい〜', 0.18]].map(([q, a, hf, l], i) => { const x = 8 + i * 77, H = 132, L = H / (1 + q), y = 186; return `<rect x="${x + 3}" y="45" width="72" height="170" rx="3" fill="#2a2924" opacity=".16"/><rect x="${x}" y="42" width="72" height="170" rx="3" fill="#f8efdc"/><circle cx="${x + 36}" cy="44" r="4" fill="${['#c9634e', '#5f9f7f', '#e5b844', '#8f7fb0'][i]}"/>` + body(x + 28, y, H, hf, f1(L) / H, { t: '#6a98bd', b: '#dd8d47', shoe: '#8a5a34', long: l === 'long', w: 13 - i * 0.6 }) + `<rect x="${x + 55}" y="${y - H}" width="10" height="${f1(H - L)}" rx="2" fill="#6a98bd"/><rect x="${x + 55}" y="${f1(y - L)}" width="10" height="${f1(L)}" rx="2" fill="#dd8d47"/>` + line(`M${x + 6} ${f1(y - L)}H${x + 67}`, INK, 1.4, 'stroke-dasharray="3 3"') + T(x + 28, f1(y - L - 9), q.toFixed(1), 13, '#fff', 'middle', 700) + T(x + 36, 206, a, 13); }).join('')}
    ${tag(160, 20, 'うえ（あたま〜つけね） ÷ した（あし）', null, null, 12)}`);

  add('htb-plate', '320 226', 'ながいほねのりょうはしのふくらみとまんなかのじくのあいだに、やわらかいほね（なんこつ）のうすいいた、こったんせんがある', `
    ${bg(226, '#cfe2e6')}${cloud(280, 24, 0.7)}<path d="M0 100Q160 84 320 100V226H0Z" fill="#a9c79a"/><path d="M0 164Q160 150 320 164V226H0Z" fill="#8fb583"/>${[[16, 182], [120, 176], [212, 180], [306, 178]].map(([x, y]) => line(`M${x} ${y}l-3 -7M${x + 2} ${y}v-9M${x + 4} ${y}l3 -7`, '#6f9a68', 1.8)).join('')}
    ${shadow(150, 162, 160, 9)}<path d="M0 62C24 60 48 66 70 72C110 66 160 74 214 86C240 90 262 92 274 90V152C250 156 220 150 190 152C140 162 90 160 62 156C40 160 20 160 0 160Z" fill="${SK}"/><path d="M0 142C40 146 60 142 90 146C140 150 200 140 274 142V152C250 156 220 150 190 152C140 162 90 160 62 156C40 160 20 160 0 160Z" fill="${SK2}"/>
    <path d="M0 52C10 52 18 54 26 57L22 162H0Z" fill="#4f6f8c"/><path d="M262 88H282C288 66 286 50 298 48C312 48 312 66 308 90C306 114 304 136 298 156H264Q258 122 262 88Z" fill="#c9634e"/><path d="M300 48C312 50 312 68 308 90C306 114 304 136 298 156H290C298 120 304 80 300 48Z" fill="${WHITE}"/><path d="M260 88H270V154H262Q256 122 260 88Z" fill="${WHITE}"/>
    ${at(148, 116, 1.12, bone(1), 90)}
    ${tag(100, 32, 'こったんせん（やわらかい いた）', 80, 104, 11.5)}${tag(228, 54, 'こったんせん', 216, 104)}
    ${tag(48, 188, 'ふくらみ', 54, 128)}${tag(148, 188, 'じく', 148, 116)}${tag(248, 188, 'ふくらみ', 242, 128)}${T(160, 217, 'ながい ほねの なか', 13)}`);

  // ほねの はしを おおきく：したは おなじ たかさ、うえが もちあがる
  add('htb-replace', '320 240', 'なんこつのさいぼうがふえて、じくにちかいがわからじゅんにほねにおきかわる。なんこつはあしばになり、ほねがながくなる', `
    ${bg(240, '#f0c9ac')}<path d="M0 0H12Q20 100 8 200H0ZM320 0H308Q300 100 312 200H320Z" fill="#dca587"/>
    ${[0, 1, 2].map(i => { const x = 54 + i * 106, y = 96 - i * 17, ph = [18, 26, 18][i], nb = [0, 9, 34][i], yb = y + ph, c = (cx, cy) => `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="4" ry="2.800" fill="#fbe3cb"/><circle cx="${f1(cx)}" cy="${f1(cy)}" r="1.400" fill="#b8503c"/>`;
      return `<path d="M${x - 22} ${yb}H${x + 22}V204H${x - 22}Z" fill="#fbf4e2"/><path d="M${x + 8} ${yb}H${x + 22}V204H${x + 8}Z" fill="#e3d3ab"/><path d="M${x - 14} ${yb + nb + 8}V200" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/>${nb ? `<rect x="${x - 23}" y="${yb}" width="46" height="${nb}" fill="#efc95f"/><path d="${rep(4, k => `M${x - 14 + k * 9.4} ${yb}v${nb}`)}" stroke="#f5b57f" stroke-width="2.400"/>` : ''}<path d="M${x - 28} ${y}C${x - 44} ${y - 14} ${x - 38} ${y - 42} ${x - 16} ${y - 40}Q${x} ${y - 32} ${x + 16} ${y - 40}C${x + 38} ${y - 42} ${x + 44} ${y - 14} ${x + 28} ${y}Z" fill="#fbf4e2"/><path d="M${x + 12} ${y}C${x + 24} ${y - 12} ${x + 24} ${y - 28} ${x + 16} ${y - 40}C${x + 38} ${y - 42} ${x + 44} ${y - 14} ${x + 28} ${y}Z" fill="#e3d3ab"/><rect x="${x - 28}" y="${y}" width="56" height="${ph}" rx="4" fill="#e08a4a"/><rect x="${x - 28}" y="${y}" width="56" height="4" rx="2" fill="#f5b57f"/>${rep(i === 1 ? 10 : 5, k => c(x - 20 + (k % 5) * 10, y + (i === 1 ? 8 : 11) + Math.floor(k / 5) * 9))}`; }).join('')}
    ${line('M14 56H78', '#a84c39', 1.6, 'stroke-dasharray="4 4"')}${line('M92 56H228M242 56H300', '#a84c39', 1.600, 'stroke-dasharray="4 4"')}${arrow(311, 22, 0, 22, '#c9634e', 5)}
    ${next(104, 150)}${next(210, 150)}
    <path d="M0 200H320V240H0Z" fill="#dca587"/>${tag(54, 24, 'なんこつ', 34, 106)}${tag(160, 170, 'あたらしい ほね', 160, 111, 11.5)}${tag(266, 170, 'あたらしい ほね', 266, 100, 11.5)}${T(54, 224, 'はじめ', 13)}${T(160, 224, 'ふえて ほねに', 13)}${T(266, 224, 'ほねが ながく', 13)}`);

  add('htb-closed', '320 240', 'こどものほねにはやわらかいいたがあるが、おとなになるといたはなくなり、こったんせんのあとのせんだけがのこる', `
    ${room(240, 208, '#dfe9dc', '#c9b99a')}<rect x="14" y="12" width="292" height="188" rx="10" fill="#8fa3ad"/><rect x="14" y="12" width="292" height="180" rx="10" fill="#b7c6cd"/><rect x="22" y="20" width="276" height="164" rx="5" fill="#eaf4f5"/>
    <rect x="28" y="24" width="128" height="156" rx="4" fill="#34466b"/><rect x="164" y="24" width="128" height="156" rx="4" fill="#34466b"/><path d="M28 24H60L28 90ZM164 24H196L164 90Z" fill="${WHITE}" opacity=".08"/><path d="M84 16h16v10h-16zM220 16h16v10h-16z" fill="#5d6c75"/>
    <path transform="translate(22 0)" d="M64 38Q92 28 122 38L114 100L122 172Q92 182 64 172L72 100Z" fill="#6a86ad" opacity=".5"/><path transform="translate(-10 0)" d="M174 28Q206 22 238 28L228 100L238 176Q206 182 174 176L184 100Z" fill="#6a86ad" opacity=".5"/>
    ${at(114, 104, 0.62, bone(1))}${at(196, 102, 0.76, bone(2))}
    ${line('M64 104L100 142M262 102L209 149', INK, 1.3)}${tag(64, 104, 'いたが ある', 100, 66, 11.5)}${tag(262, 102, 'あとの せんだけ', 209, 55, 11.5)}${[[100, 142], [209, 149]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>`).join('')}
    ${T(92, 230, 'こども', 14)}${T(228, 230, 'おとな', 14)}`);

  add('htb-speed', '320 244', '1ねんでのびるながさは、0から1さいが24.2センチ、1から2さいが11.1、2から3さいが8.5、3から4さいが7.2、4から5さいが6.8、5から6さいが6.5センチ', `
    ${room(244, 200, '#dcebee', '#d8bd97')}<rect x="226" y="56" width="66" height="52" rx="4" fill="${WHITE}"/><rect x="231" y="61" width="56" height="42" fill="#bcdfe9"/><path d="M259 61V103" stroke="${WHITE}" stroke-width="4"/><path d="M231 103V92Q246 84 259 92T287 90V103Z" fill="#8fb583"/>
    ${[[24.2, '0→1'], [11.1, '1→2'], [8.5, '2→3'], [7.2, '3→4'], [6.8, '4→5'], [6.5, '5→6']].map(([v, a], i) => { const x = 12 + i * 50.4, h = f1(v * 5), y = f1(200 - h), first = !i; return person(f1(x + 21), f1(y + 25), [1.12, 1.16, 1.2, 1.24, 1.28, 1.32][i], { top: '#e5b844', legs: false, long: i % 2 === 1, arm: ' ', hair: ['#8a6449', '#6b4a35', '#5a4334', '#3f3a36', '#6b4a35', '#5a4334'][i] }) + `<rect x="${f1(x)}" y="${y}" width="42" height="${h}" fill="${first ? '#e09d62' : '#6fae90'}"/><rect x="${f1(x + 33)}" y="${y}" width="9" height="${h}" fill="${first ? '#c97f3e' : '#4f8a70'}"/><rect x="${f1(x)}" y="${y}" width="42" height="3" fill="${first ? '#f5c192' : '#97c9b0'}"/><path d="${rep(Math.floor(v), k => `M${f1(x)} ${195 - k * 5}h${(k + 1) % 5 ? 4 : 7}`)}" stroke="${WHITE}" stroke-width="1"/>` + T(f1(x + 21), 191, v.toFixed(1), 13, i ? '#1f3d30' : '', 'middle', 700) + T(f1(x + 21), 217, a, 13); }).join('')}
    ${tag(194, 26, '1ねんで のびた センチ', null, null, 13)}${T(306, 236, '（さい）', 12, '', 'end')}`);

  add('htb-double', '320 244', 'うまれたとき49.4センチ、4さいで99.6センチ。4さいでうまれたときのほぼ2ばいになる', `
    ${bg(244, '#a9c7b4')}${rep(4, j => rep(6, i => (i + j) % 2 ? `<rect x="${-4 + i * 56}" y="${j * 62}" width="56" height="62" fill="#b9d3c2"/>` : ''))}
    <rect x="28" y="46" width="138" height="62" rx="10" fill="#e8b9a9"/><rect x="28" y="46" width="138" height="58" rx="10" fill="#f6dccb"/><rect x="28" y="154" width="264" height="74" rx="10" fill="#7fabc9"/><rect x="28" y="154" width="264" height="70" rx="10" fill="#cde2e8"/>
    ${body(159.1, 75, 119.1, 0.25, 0.37, { t: '#f0cf73', b: '#f0cf73', shoe: '#f0cf73', w: 15 }, -90)}<g opacity=".38">${body(278.1, 75, 119.1, 0.25, 0.37, { t: '#f0cf73', b: '#f0cf73', shoe: '#f0cf73', w: 15 }, -90)}</g>
    ${body(280, 189, 240, 0.2, 0.45, { t: '#c9634e', b: '#4f6f8c', shoe: SK, w: 20 }, -90)}
    <rect x="40" y="116" width="119" height="16" fill="#e5b844"/><rect x="159" y="116" width="119" height="16" fill="#f0cf73"/><path d="${rep(20, i => `M${f1(40 + i * 12.05)} 132v${i % 5 ? -4 : -7}`)}M159 116V132" stroke="#8a6a24" stroke-width="1.300"/>${line('M40 112V140M280 112V140', '#c9634e', 2, 'stroke-dasharray="4 3"')}
    ${tag(92, 24, 'うまれたとき 49.4cm')}${tag(240, 24, '×2', null, null, 15)}${tag(214, 149, '4さい 99.6cm')}`);

  add('htb-spurt', '320 240', 'のびるはやさは、あかちゃんのころがいちばんはやく、だんだんおそくなり、ししゅんきにもういちどはやくなる。そのあとはわずかになる', `
    ${bg(240, '#dcebee')}${cloud(270, 40, 0.8)}<path d="M0 206H320V240H0Z" fill="#c4b594"/>
    <path d="M40 38C46 84 58 122 92 134C120 143 140 150 166 152C188 153 194 108 216 106C238 105 242 176 262 188Q280 196 308 197V206H40Z" fill="#f5c192"/><path d="M40 64C48 104 60 138 92 150C120 160 140 166 168 168C190 168 198 130 216 128C234 128 238 184 262 194Q280 200 308 200V206H40Z" fill="#eaa566"/>${line('M40 38C46 84 58 122 92 134C120 143 140 150 166 152C188 153 194 108 216 106C238 105 242 176 262 188Q280 196 308 197', '#c9634e', 4)}
    ${line('M34 208V36', '#8a7a69', 3)}<path d="M34 24L40 37H28ZM316 207L303 201V213Z" fill="#8a7a69"/>${line('M34 207H304', '#8a7a69', 3)}
    ${body(60, 204, 34, 0.27, 0.36, { t: '#f0cf73', b: '#f0cf73', shoe: '#f0cf73', w: 5 })}${body(130, 204, 52, 0.2, 0.46, { t: '#6a98bd', b: '#4f6f8c' })}${body(214, 204, 70, 0.16, 0.48, { t: '#5f9f7f', b: '#5a5f70', w: 7 })}${body(292, 204, 74, 0.145, 0.49, { t: '#8f7fb0', b: '#4a4f52', w: 7.5, hair: '#3f3a36' })}
    ${tag(84, 18, 'のびる はやさ', null, null, 11.5)}${tag(92, 56, 'はやい', 44, 56)}${tag(214, 82, 'ししゅんき', 216, 106)}${tag(268, 112, 'わずか', 264, 189)}${T(170, 229, 'とし', 13)}${arrow(204, 224, 90, 10, '#c97f3e', 6)}`);

  add('htb-family', '320 230', 'ふたごのけんきゅうで、おとなのしんちょうのちがいのうち、いでんでせつめいできるわりあいは、だんせい87から93パーセント、じょせい68から84パーセントだった', `
    ${room(230, 184, '#f3e6d6')}<path d="M0 88H320V92H0Z" fill="#c9a27c"/>
    ${shadow(46, 87, 34, 2)}${person(28, 88, 1.35, { top: '#6a98bd', bottom: '#5a5f70' })}${person(60, 88, 1.35, { top: '#6a98bd', bottom: '#5a5f70' })}
    ${shadow(46, 190, 34, 4)}${person(28, 190, 1.4, { top: '#e09d62', bottom: '#8a6449', long: true, hair: '#6b4a35' })}${person(60, 190, 1.4, { top: '#e09d62', bottom: '#8a6449', long: true, hair: '#6b4a35' })}
    ${[[44, 87, 93, '#6a98bd', '#a9c9de', '#8bb4d2', 'だんせい', '87〜93%'], [138, 68, 84, '#e09d62', '#f3cda6', '#efbb88', 'じょせい', '68〜84%']].map(([y, a, b, c, d, e, n, p]) => `<rect x="96" y="${y + 3}" width="204" height="34" rx="4" fill="#2a2924" opacity=".12"/><rect x="94" y="${y - 2}" width="204" height="34" rx="4" fill="${WHITE}"/><rect x="96" y="${y}" width="${a * 2}" height="30" fill="${c}"/><rect x="96" y="${y}" width="${a * 2}" height="7" fill="${e}"/><rect x="${96 + a * 2}" y="${y}" width="${(b - a) * 2}" height="30" fill="${d}"/><path d="M${96 + a * 2} ${y}v30M${96 + b * 2} ${y}v30" stroke="${INK}" stroke-width="1.400" stroke-dasharray="3 2"/>` + T(170, y + 22, p, 16, INK, 'middle', 700) + tag(130, y - 16, n)).join('')}
    ${T(160, 217, 'しんちょうの ちがいの うち、いでんの ぶん', 13)}`);

  add('htb-variety', '320 220', 'せのたかさはひとそれぞれ。たかいほどよい、というものではない', `
    ${bg(220, '#cfe2e6')}${sun(286, 30, 13)}${cloud(60, 30, 0.9)}${cloud(200, 24, 0.7)}<path d="M0 120Q80 98 170 116T320 108V220H0Z" fill="#a9c79a"/>${tree(20, 136, 1.4)}${tree(300, 134, 1.5)}<path d="M0 158Q160 146 320 158V220H0Z" fill="#8fb583"/>
    ${[[50, 108, 0.17, 0.48, { t: '#c9634e', b: '#4f6f8c', long: true }], [104, 88, 0.19, 0.47, { t: '#e5b844', b: '#5f7f9a', hair: '#3f3a36' }], [160, 124, 0.155, 0.49, { t: '#6a98bd', b: '#5a5f70' }], [216, 80, 0.2, 0.46, { t: '#8f7fb0', b: '#b0835a', long: true, hair: '#6b4a35' }], [270, 102, 0.175, 0.48, { t: '#e09d62', b: '#4f8a70', hair: '#8a6449' }]].map(([x, H, hf, lf, o]) => shadow(x, 180, H * 0.17, 3.5) + body(x, 181, H, hf, lf, o)).join('')}
    ${tag(160, 202, 'みんな ちがって いい', null, null, 14)}`);
})();
