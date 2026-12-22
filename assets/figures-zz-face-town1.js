// ものの顔：まちの なか その1（しんごう〜ビル）。描き方は figures-zz-face01.js と同じ
(() => {
  const { WHITE, bg, shadow, cloud, tree, plant, person, add } = window.AHA_SCENE;
  const face = (id, alt, svg) => add(`cover-${id}`, '320 240', alt, svg);

  // しんごう：ひだりから あお・きいろ・あか
  const lamp = (x, c, d, on) => `${on ? `<circle cx="${x}" cy="110" r="42" fill="#bff3e2" opacity=".3"/>` : ''}<circle cx="${x}" cy="110" r="28" fill="#33434c"/><circle cx="${x}" cy="111" r="23" fill="${c}"/><path d="M${x + 12} 91.500A23 23 0 0 1 ${x - 17} 126.500A27 27 0 0 0 ${x + 12} 91.500Z" fill="${d}"/>${on ? `<circle cx="${x - 5}" cy="110" r="10" fill="#d9fff2" opacity=".75"/>` : ''}<path d="M${x - 30} 112C${x - 34} 64 ${x + 34} 64 ${x + 30} 112C${x + 24} 86 ${x - 24} 86 ${x - 30} 112Z" fill="#51646e"/><path d="M${x + 6} 76.500C${x + 24} 78 ${x + 32} 92 ${x + 30} 112C${x + 26} 95 ${x + 16} 91 ${x + 6} 91.500Z" fill="#3e4f58"/>`;
  face('traffic-light', 'あおが ついた よこながの しんごうき', `${bg(240, '#a9d0dd')}${cloud(82, 190, 1.300)}${cloud(196, 206, 1)}<path d="M0 214H34V196H70V220H106V204H150V224H200V200H232V214H320V240H0Z" fill="#7fb0c4"/>
    <rect x="256" y="24" width="16" height="216" fill="#dfe3e4"/><path d="M266 24H272V240H266Z" fill="#a9b5ba"/><rect x="253" y="18" width="22" height="10" rx="4" fill="#8d989c"/>
    <path d="M84 48H258V58H84Z" fill="#cfd6d8"/><path d="M84 54H258V58H84Z" fill="#a0adb2"/><path d="M92 46h12v26H92zM196 46h12v26H196z" fill="#8d989c"/><rect x="250" y="44" width="28" height="18" rx="3" fill="#8d989c"/>
    <path d="M84 66H214A42 44 0 0 1 214 154H84A42 44 0 0 1 84 66Z" fill="#dfe5e4"/><path d="M44 122C49 140 64 148 84 148H214C234 148 249 140 254 122C252 141 236 154 214 154H84C62 154 46 141 44 122Z" fill="#a9b5ba"/>
    ${lamp(88, '#35c3a0', '#22a184', 1)}${lamp(149, '#b8923c', '#987529')}${lamp(210, '#a84c3f', '#8a392e')}`);

  face('elevator', 'とびらが ひらいた エレベーターと よびだしボタン', `${bg(240, '#d9a78c')}<rect y="196" width="320" height="44" fill="#a87259"/><rect y="188" width="320" height="8" fill="#f0d3bf"/>
    <rect x="82" y="34" width="148" height="164" rx="4" fill="#8d9ca3"/><path d="M82 38Q82 34 86 34H226Q230 34 230 38V44H82Z" fill="#c3ced2"/><rect x="92" y="62" width="128" height="136" fill="#f7e3b4"/>
    <path d="M92 62H220L200 76H112Z" fill="#fff6dc"/><path d="M112 76H200V180H112Z" fill="#edcf94"/><path d="M92 198L112 180H200L220 198Z" fill="#b98a5c"/><path d="M118 140H194" stroke="#a8733f" stroke-width="5" stroke-linecap="round"/>
    ${shadow(156, 191, 24, 4)}${person(156, 191, 2.150, { top: '#4f9a74', bottom: '#4f6f8c' })}
    <path d="M92 62H122V198H92Z" fill="#c7d3d7"/><path d="M116 62H122V198H116Z" fill="#8fa1a9"/><path d="M190 62H220V198H190Z" fill="#b3c1c6"/><path d="M190 62H196V198H190Z" fill="#dfe8ea"/><path d="M99 70L112 70L99 130Z" fill="#e4ecee"/><path d="M203 70L215 70L203 130Z" fill="#cbd6da"/>
    <rect x="128" y="43" width="56" height="14" rx="4" fill="#2f3a40"/><path d="M156 45.500L162 54H150Z" fill="#f2b84b"/><path d="M136 50h5M171 50h5" stroke="#6d7d85" stroke-width="3" stroke-linecap="round"/>
    <path d="M82 198H230V203H82Z" fill="#6f7f87"/>
    <rect x="243" y="100" width="30" height="56" rx="6" fill="#8d9ca3"/><rect x="243" y="100" width="27" height="53" rx="6" fill="#e3e9ea"/><circle cx="256.500" cy="115" r="9" fill="#f2b84b"/><circle cx="256.500" cy="138" r="9" fill="#a9b7bc"/><path d="M256.500 109.500L261.500 118H251.500ZM256.500 143.500L261.500 135H251.500Z" fill="${WHITE}"/>
    <g transform="translate(-61.500 -202) scale(2)">${plant(61, 203)}</g>`);

  // まがる みち：おくほど ほそい
  const Y0 = 112, C = t => 196 - 62 * Math.sin(Math.PI * 1.55 * Math.pow(t, 0.62)) * (1 - t * 0.55) - 60 * t, W = t => 2.5 + 104 * Math.pow(t, 1.25);
  const at = (t, k) => `${(C(t) + W(t) * k).toFixed(1)} ${(Y0 + 128 * t).toFixed(1)}`;
  const band = (a, b, k0, k1, n = 22) => { const l = [], r = []; for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n; l.push(at(t, k0)); r.unshift(at(t, k1)); } return `M${[...l, ...r].join('L')}Z`; };
  face('road', 'とおくまで まがって つづく みちと くるま', `${bg(240, '#f3d9a8')}${`<circle cx="92" cy="62" r="18" fill="#fff3cf"/>`}${cloud(232, 52, 1.200)}<path d="M0 106Q50 62 104 92Q150 48 206 88Q256 60 320 98V150H0Z" fill="#8fb8b0"/><path d="M104 92Q150 48 206 88Q230 74 256 76Q210 96 180 122H90Q130 100 104 92Z" fill="#7aa79f"/>
    <path d="M0 118Q80 104 160 111T320 106V240H0Z" fill="#8fbb78"/><path d="M0 170Q60 150 110 176T100 240H0ZM320 140Q250 140 226 170T320 224Z" fill="#7dab68"/>
    <path d="${band(0, 1, -1.12, 1.12)}" fill="#dfe0cf"/><path d="${band(0, 1, -1, 1)}" fill="#6f7d85"/><path d="${band(0, 1, 0.55, 1)}" fill="#62707a"/>
    ${[[0.05, 0.08], [0.12, 0.17], [0.22, 0.29], [0.36, 0.46], [0.56, 0.69], [0.82, 0.98]].map(([a, b]) => `<path d="${band(a, b, -0.035, 0.035, 4)}" fill="${WHITE}"/>`).join('')}
    ${tree(166, 120, 0.450, '#5b9374')}${tree(222, 122, 0.550, '#5b9374')}${tree(244, 132, 0.900)}${tree(66, 140, 1)}${tree(268, 164, 1.700, '#4f8f6c')}${tree(38, 176, 1.500, '#4f8f6c')}
    <g transform="translate(${(C(0.72) - W(0.72) * 0.52).toFixed(1)} 206) scale(.78)"><ellipse cy="1" rx="34" ry="5" fill="#2a2924" opacity=".22"/><path d="M-26 -10h11v11h-11zM15 -10h11v11h-11z" fill="#2f3336"/><path d="M-20 -46Q-18 -50 -13 -50H13Q18 -50 20 -46L27 -26H-27Z" fill="#cf5a4a"/><path d="M-16 -44H16L21 -28H-21Z" fill="#cfe6ee"/><path d="M4 -44H16L21 -28H10Z" fill="#a9cddb"/><rect x="-30" y="-28" width="60" height="23" rx="6" fill="#cf5a4a"/><path d="M-30 -14H30V-11Q30 -5 24 -5H-24Q-30 -5 -30 -11Z" fill="#a83d31"/><rect x="-27" y="-24" width="10" height="7" rx="2" fill="#7d231b"/><rect x="17" y="-24" width="10" height="7" rx="2" fill="#7d231b"/><rect x="-8" y="-20" width="16" height="8" rx="1.500" fill="${WHITE}"/></g>`);

  // しましまは わたる 人から みて よこむき
  const zebra = [[128, 5], [139, 7], [153, 9.5], [171, 12.5], [194, 17], [224, 22]].map(([y, h]) => { const e = v => 34 + (v - 124) * 0.72; return `<path d="M${(140 - e(y)).toFixed(1)} ${y}H${(140 + e(y)).toFixed(1)}L${(140 + e(y + h)).toFixed(1)} ${y + h}H${(140 - e(y + h)).toFixed(1)}Z" fill="${WHITE}"/>`; }).join('');
  face('crosswalk', 'おうだんほどうを わたる こどもと、あおの ほこうしゃ しんごう', `${bg(240, '#f0c8b6')}<path d="M0 60H44V40H92V74H128V52H176V104H0ZM206 104V66H320V104Z" fill="#dfa892"/><path d="M12 72h20v8H12zM56 52h24v8H56zM56 68h24v8H56zM140 64h24v8h-24zM140 80h24v8h-24z" fill="#f3d6c4"/>
    <rect y="102" width="320" height="16" fill="#e8dcc6"/><path d="M0 114H320V121H0Z" fill="#c2b397"/><rect y="121" width="320" height="119" fill="#6f7d85"/><path d="M0 121H320V126H0Z" fill="#5e6b73"/>${zebra}
    ${shadow(128, 206, 32, 6, 0.200)}${person(128, 204, 2.450, { top: '#ecbf4b', bottom: '#4f6f8c', arm: '<path d="M-6 -21.500L-8.600 -13.500" stroke="#ecbf4b" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><path d="M6 -21.500L12.500 -35" stroke="#ecbf4b" stroke-width="3.600" stroke-linecap="round"/><circle cx="13.200" cy="-37" r="2.100" fill="#f3cfae"/>' })}
    <rect x="236" y="30" width="9" height="86" fill="#a9b5ba"/><ellipse cx="240" cy="117" rx="11" ry="3" fill="#8f8570"/>
    <g transform="translate(36 1.500) scale(.85)"><rect x="208" y="28" width="64" height="74" rx="7" fill="#33434c"/><path d="M215 28H258Q258 80 212 101Q208 99 208 95V35Q208 28 215 28Z" fill="#46575f"/><rect x="215" y="34" width="50" height="28" rx="3" fill="#6e2f29"/><rect x="215" y="67" width="50" height="29" rx="3" fill="#1f8f77"/>
    <g fill="#a9655b"><circle cx="240" cy="39.500" r="3.200"/><path d="M235.500 44h9v9h-2.200v7h-4.600v-7h-2.200z"/></g>
    <g stroke="#d9fff2" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M240 78L239 85L233.500 92M239 85L244.500 88L246 93M240 78L234 81.500L232 85M240 78L245 82L248.500 82"/><circle cx="240.500" cy="72.500" r="1.600"/></g></g>`);

  const arch = (s, c, y = 190, x = 160) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-72 0V-46A72 70 0 0 1 72 -46V0Z" fill="${c}"/>`;
  face('tunnel', 'やまの トンネルと、でて くる くるま', `${bg(240, '#9cc9dc')}${cloud(56, 48, 1.100)}<path d="M0 126Q40 84 84 62Q160 -2 236 54Q286 76 320 122V240H0Z" fill="#7fae72"/><path d="M190.400 31.200Q213.200 37.200 236 54Q286 76 320 122V240H262Q262 90 190.400 31.200Z" fill="#689a5f"/>
    ${tree(66, 98, 1.100, '#5b9a63')}${tree(262, 96, 1.200, '#4f8a58')}${tree(100, 68, 0.900, '#5b9a63')}${tree(226, 66, 0.900, '#4f8a58')}
    <path d="M58 194V108Q58 100 66 100H76A88 78 0 0 1 244 100H254Q262 100 262 108V194Z" fill="#b9b3a4"/><path d="M160 46A88 78 0 0 1 244 100H254Q262 100 262 108V194H232V144A72 70 0 0 0 160 74Z" fill="#9d9686"/>
    <path d="M160 58V74M126 65L132 80M97 88L109 98M194 65L188 80M223 88L211 98M80 118L91 122M240 118L229 122M58 146H88M232 146H262" stroke="#8a8373" stroke-width="3"/>
    ${arch(1, '#3a4650')}${arch(0.8, '#455360', 180)}${arch(0.6, '#52616e', 171)}${arch(0.4, '#637382', 163)}${arch(0.22, '#f8edc8', 156)}
    <path d="M144 156H176L250 240H70Z" fill="#6f7d85"/><path d="M88 190H232L276 240H44Z" fill="#6f7d85"/><path d="M144 156H176L232 190H88Z" fill="#59666f"/><path d="M232 190H262L320 232V240H276ZM88 190H58L0 232V240H44Z" fill="#cdc6b4"/>
    <path d="M158.500 160h3l.8 9h-4.600zM157.500 176h5l1 14h-7zM156 200h8l1.200 18h-10.400zM154 230h12l.6 10h-13.200z" fill="#f2cf6b"/>
    ${[[118, 97, 7], [131, 113, 5], [142, 126, 3.5]].map(([x, y, r]) => `<g fill="#ffe08a"><circle cx="${x}" cy="${y}" r="${r * 1.8}" opacity=".28"/><circle cx="${320 - x}" cy="${y}" r="${r * 1.8}" opacity=".28"/><circle cx="${x}" cy="${y}" r="${r * 0.8}"/><circle cx="${320 - x}" cy="${y}" r="${r * 0.8}"/></g>`).join('')}
    <g transform="translate(205 208)"><ellipse cy="1" rx="32" ry="5" fill="#2a2924" opacity=".25"/><path d="M-26 -10h11v11h-11zM15 -10h11v11h-11z" fill="#2f3336"/><path d="M-19 -44Q-17 -48 -12 -48H12Q17 -48 19 -44L26 -26H-26Z" fill="#ecbf4b"/><path d="M-15 -42H15L20 -27H-20Z" fill="#cfe6ee"/><path d="M4 -42H15L20 -27H10Z" fill="#a9cddb"/><rect x="-29" y="-28" width="58" height="23" rx="7" fill="#ecbf4b"/><path d="M-29 -13H29V-11Q29 -5 23 -5H-23Q-29 -5 -29 -11Z" fill="#cf9c2e"/><rect x="-12" y="-19" width="24" height="7" rx="2" fill="#8a6a22"/><circle cx="-20" cy="-18" r="9" fill="#fff6c9" opacity=".45"/><circle cx="20" cy="-18" r="9" fill="#fff6c9" opacity=".45"/><circle cx="-20" cy="-18" r="5" fill="${WHITE}"/><circle cx="20" cy="-18" r="5" fill="${WHITE}"/></g>`);

  // エスカレーター：ひだり下から みぎ上へ。だんは 1つ 17×11
  const st = Array.from({ length: 8 }, (_, i) => { const x = 92 + i * 17, y = 184 - i * 11; return `<path d="M${x} ${y}H${x + 17}V${y + 16}H${x}Z" fill="#8d9ca3"/><path d="M${x} ${y}H${x + 17}V${y + 3.500}H${x}Z" fill="#ecbf4b"/><path d="M${x + 4} ${y + 3.500}v12M${x + 9} ${y + 3.500}v12M${x + 14} ${y + 3.500}v12" stroke="#74858d" stroke-width="1.500"/>`; }).join('');
  face('escalator', 'ひとが のって いる エスカレーター', `${bg(240, '#cbbfe0')}<rect y="200" width="320" height="40" fill="#9d8fb8"/><path d="M40 40h50v46H40zM104 40h50v46h-50z" fill="#e2dcef"/><path d="M40 40h50v14L40 78zM104 40h50v14l-50 24z" fill="#f0ecf7"/>
    <path d="M226 107H320V200H226Z" fill="#b0a3ca"/><path d="M214 99H320V110H214Z" fill="#efe9f6"/>
    <path d="M50 192H92L228 104H274V122H238L112 208H50Z" fill="#4c5a64"/><path d="M50 200H98L234 114H274V122H238L112 208H50Z" fill="#3a4650"/>
    <path d="M52 184H94V194H52ZM226 96H276V106H226Z" fill="#a9b7bc"/>${st}
    ${person(117.500, 173, 1.850, { top: '#cf5a4a', bottom: '#4a4f6a', long: true })}${person(185.500, 129, 1.950, { top: '#4f7fa8', bottom: '#5a4b44' })}
    <path d="M64 190V152H94L226 62H262V102H232L98 190Z" fill="#eaf7fa" opacity=".38"/><path d="M96 170L112 159L98 188ZM150 134L176 116L152 152ZM206 98L224 86L208 114Z" fill="${WHITE}" opacity=".4"/>
    <path d="M52 192H98L232 105H276" stroke="#dfe5e6" stroke-width="6" fill="none" stroke-linejoin="round"/>
    <path d="M66 184C48 184 48 150 66 150H92L224 60H258C276 60 276 97 260 97" stroke="#2f3a42" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M64 148H91L223 58H258" stroke="#5a6a75" stroke-width="2.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);

  // かいだん：てまえの よこ面・けこみ・ふみ面。おくゆきは ひだり上へ (-62, -26)
  const R = 27, H = 18, N = 6, X = 106, Y = 210, A = -62, B = 26;
  const quad = (p, q, k0, k1, c) => { const f = (o, k) => `${(o[0] + A * k).toFixed(1)} ${(o[1] - B * k).toFixed(1)}`; return `<path d="M${f(p, k0)}L${f(q, k0)}L${f(q, k1)}L${f(p, k1)}Z" fill="${c}"/>`; };
  const steps = Array.from({ length: N }, (_, i) => { const x = X + i * R, y = Y - i * H, t = [x, y - H], e = [x + (i === N - 1 ? 100 : R), y - H]; return quad([x, y], t, 0, 1, '#b98058') + quad([x, y], t, 0.22, 0.78, '#a83d31') + quad(t, e, 0, 1, '#edc99c') + quad(t, e, 0.22, 0.78, '#cf5a4a'); }).join('');
  const side = `M${X} ${Y}${Array.from({ length: N }, (_, i) => `V${Y - (i + 1) * H}h${i === N - 1 ? 100 : R}`).join('')}V${Y}Z`;
  const rail = (dx, dy, c, d) => `<path d="${Array.from({ length: N }, (_, i) => `M${X + dx + i * R + 14} ${Y + dy - (i + 1) * H}v-40`).join('')}" stroke="${d}" stroke-width="4.500"/><path d="M${X + dx + 8} ${Y + dy - 54}L${X + dx + 5 * R + 6} ${Y + dy - 6 * H - 40}H340" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  face('stairs', 'てすりと あかい じゅうたんの ある かいだん', `${bg(240, '#b9d6c0')}<path d="M0 184H320V240H0Z" fill="#8db398"/><path d="M0 178H320V185H0Z" fill="#e6f0e3"/><path d="M52 36h54v62H52z" fill="#fffdf8"/><path d="M57 41h44v52H57z" fill="#cfe6ee"/><path d="M57 41h30L57 78z" fill="#e9f5f8"/><path d="M79 41v52M57 67h44" stroke="#fffdf8" stroke-width="4"/>
    ${steps}${rail(A + 2, -B + 1, '#7a4b34', '#946043')}<path d="${side}" fill="#d6a273"/><path d="M${X} ${Y}H${X + 5 * R + 100}V${Y - 7 * H}Z" fill="#c48e60"/>${rail(0, 0, '#8a5539', '#a8704e')}`);

  const run = '<circle cx="142" cy="62" r="8.500" fill="currentColor" stroke="none"/><path d="M155 77L166 99" stroke-width="16"/><path d="M153 76L137 87L126 79M157 75L176 80L182 94" stroke-width="7.500"/><path d="M164 100L145 107L139 126M168 101L182 115L210 115" stroke-width="9.500"/>';
  face('emergency-exit', 'ひじょうぐちの みどりの ひょうじと、その したの ドア', `${bg(240, '#d8cfc0')}<rect y="222" width="320" height="18" fill="#a99c88"/>
    <path d="M52 40H268L300 222H20Z" fill="#8fd6b0" opacity=".22"/><path d="M92 156H228V226H92Z" fill="#8f8370"/><path d="M100 164H220V226H100Z" fill="#b9c3c4"/><path d="M160 164H220V226H160Z" fill="#a3afb1"/><path d="M158.500 164h3v62h-3z" fill="#77858a"/><path d="M108 172h42v18h-42zM170 172h42v18h-42z" fill="#d9e6e8"/><path d="M110 206h42M168 206h42" stroke="#66757b" stroke-width="5" stroke-linecap="round"/>
    <rect x="54" y="38" width="216" height="110" rx="8" fill="#2a2924" opacity=".14"/><rect x="50" y="32" width="220" height="110" rx="8" fill="#f7f5ec"/><path d="M50 128H270V134Q270 142 262 142H58Q50 142 50 134Z" fill="#cfcabb"/>
    <rect x="57" y="39" width="206" height="96" rx="3" fill="#1f9d6b"/><path d="M57 39H200L120 135H57Z" fill="#2bab78"/>
    <g fill="none" stroke="${WHITE}" color="${WHITE}" stroke-linecap="round" stroke-linejoin="round">${run}</g><path d="M112 45H190V135H112Z" fill="${WHITE}"/>
    <clipPath id="cover-emergency-exit-d"><path d="M112 45H190V135H112Z"/></clipPath><g clip-path="url(#cover-emergency-exit-d)"><g fill="none" stroke="#1f9d6b" color="#1f9d6b" stroke-linecap="round" stroke-linejoin="round">${run}</g></g>
    <path d="M94 88H78M86 78L76 88L86 98" stroke="${WHITE}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);

  // ビル：まどは よこ線の 点線
  const win = (x, y, w, n, gap, c, on, off, sw = 9) => `<path d="${Array.from({ length: n }, (_, i) => `M${x} ${y + i * gap}h${w}`).join('')}" stroke="${c}" stroke-width="${sw}" stroke-dasharray="${on} ${off}"/>`;
  face('building', 'まどの ならんだ たかい ビル', `${bg(240, '#f0b98a')}<circle cx="70" cy="70" r="22" fill="#fbe3b0"/><path d="M0 150H28V128H60V160H92V112H130V240H0ZM204 126H246V104H284V142H320V240H204Z" fill="#dd9a70"/>
    <path d="M52 112H98L112 104V212H52Z" fill="#b56a55"/><path d="M52 112H98V212H52Z" fill="#d98f78"/><path d="M52 112L66 104H112L98 112Z" fill="#edb6a3"/>${win(59, 126, 34, 6, 14, '#f8e6c8', 8, 5)}
    <path d="M112 44H176V212H112Z" fill="#5b8cb0"/><path d="M176 44L196 34V212H176Z" fill="#3f698d"/><path d="M112 44L132 34H196L176 44Z" fill="#9fc3da"/><path d="M150 38V22" stroke="#3f698d" stroke-width="4" stroke-linecap="round"/><circle cx="150" cy="21" r="3.500" fill="#cf5a4a"/>${win(119, 60, 52, 9, 15, '#d6ecf3', 10, 4)}<path d="M133 60h10M161 90h10M119 120h10M147 135h10M133 165h10" stroke="#f8d98a" stroke-width="9"/>
    <path d="M190 84H252V212H190Z" fill="#f4ead6"/><path d="M252 84L270 75V212H252Z" fill="#cdbd9f"/><path d="M190 84L208 75H270L252 84Z" fill="#fffaf0"/><path d="M212 79v-13h22v13z" fill="#cdbd9f"/><path d="${[98, 113, 128, 143, 158, 173].map(y => `M197 ${y}h48`).join('')}" stroke="#6a98bd" stroke-width="8"/><path d="${[98, 113, 128, 143, 158, 173].map(y => `M256 ${y - 6}l10 -5v8l-10 5z`).join('')}" fill="#4a7598"/><path d="M213 92v90M229 92v90" stroke="#f4ead6" stroke-width="3"/>
    <path d="M133 192h22v20h-22zM210 190h24v22h-24z" fill="#2f4a5e"/><path d="M143 192h2v20h-2zM221 190h2v22h-2z" fill="#9fc3da"/><path d="M128 187h32v6h-32z" fill="#cfe3ea"/>
    <rect y="210" width="320" height="30" fill="#7c7468"/><rect y="208" width="320" height="8" fill="#e3d6bf"/>${tree(104, 212, 0.900)}${tree(184, 212, 0.800)}${tree(264, 212, 0.950)}${tree(44, 212, 1)}`);
})();
