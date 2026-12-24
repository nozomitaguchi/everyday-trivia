// 説明図：そらとけしき その44（はなび）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1), f2 = n => +n.toFixed(2);
  const back = (id, h, stops, y = 0) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect y="${y}" width="320" height="${h}" fill="url(#${id})"/>`;
  const dots = (pts, r, c) => `<path d="${pts.map(([x, y]) => `M${x} ${y}h0`).join('')}" stroke="${c}" stroke-width="${r * 2}" stroke-linecap="round"/>`;
  // したの おび
  const cap = (y, c, s, z = 14.5) => `<rect y="${y}" width="320" height="44" fill="${c}"/>${tag(160, y + 22, s, null, null, z)}`;
  // 2ぎょうの なふだ
  const two = (x, y, a, b, c = INK, z = 12.5) => { const w = Math.max(...[a, b].map(s => [...s].reduce((n, k) => n + (k === ' ' ? 0.35 : 1), 0))) * z + 18; return `<g class="lb"><rect x="${f1(x - w / 2)}" y="${y - 20}" width="${f1(w)}" height="40" rx="12" fill="${WHITE}"/>${T(x, y - 4, a, z, c, 'middle', 700)}${T(x, y + 13, b, z)}</g>`; };
  const stars = (w, h, n, c = '#fbf3d0') => { const a = [[], []]; for (let i = 0; i < n; i++) a[i % 3 ? 0 : 1].push([f1(4 + ((i + 1) * 0.75488 % 1) * (w - 8)), f1(4 + ((i + 1) * 0.56984 % 1) * (h - 8))]); return dots(a[0], 0.9, c) + dots(a[1], 1.5, c); };
  const rays = (x, y, a, b, n, c = '#fbe39a', w = 5) => `<path d="${Array.from({ length: n }, (_, i) => { const t = i * 2 * Math.PI / n; return `M${f1(x + a * Math.cos(t))} ${f1(y + a * Math.sin(t))}L${f1(x + b * Math.cos(t))} ${f1(y + b * Math.sin(t))}`; }).join('')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const pan = (x, y, w, h, s) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${s}</svg>`;
  const arms = (d, c, h) => `<path d="${d}" stroke="${c}" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>${h.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#f3cfae"/>`).join('')}`;
  // はなび：まんなかから のびる すじと、わに ならぶ ひかりの つぶ（cs は そとから うちへ）
  const burst = (x, y, r, cs, n = 24, o = 0.2) => {
    const ring = (q, k, w, c, t = 0, a = 1) => { const L = 2 * Math.PI * q * r / k; return `<circle r="${f2(q * r)}" stroke="${c}" stroke-width="${f1(w)}" stroke-dasharray="${f2(t)} ${f2(L - t)}"${t ? ` opacity="${a}"` : ` stroke-linecap="round"`}/>`; };
    return `<g transform="translate(${x} ${y})"><circle r="${f1(r * 1.12)}" fill="${cs[0]}" opacity="${o}"/><circle r="${f1(r * 0.6)}" fill="${cs[0]}" opacity="${o}"/><g fill="none">${ring(0.6, n, r * 0.72, cs[0], Math.max(1, r * 0.024), 0.75)}${ring(0.36, n / 2, r * 0.3, WHITE, Math.max(1, r * 0.03), 0.6)}${ring(1, n, r * 0.1, cs[0])}<g transform="rotate(${f1(180 / n)})">${ring(0.76, n, r * 0.075, cs[1] || cs[0])}</g>${ring(0.5, n / 2, r * 0.075, cs[2] || cs[1] || cs[0])}</g><circle r="${f1(r * 0.12)}" fill="${WHITE}" opacity=".9"/></g>`;
  };
  // うしろむきの ひと（ゆかた robe）
  const rear = (x, y, s, o = {}) => { const h = o.hair || '#4a372c', c = o.top || '#4f6f9c'; return `${person(x, y, s, o)}<g transform="translate(${x} ${y}) scale(${s})">${o.robe ? `<path d="M-7 -15H7L8 -3H-8Z" fill="${c}"/><path d="M-7.300 -17.500H7.300V-13.300H-7.300Z" fill="${o.robe}"/><path d="M-3.500 -18H3.500V-12.800H-3.500Z" fill="${WHITE}" opacity=".45"/>` : ''}<path d="M-3 -25H3V-22H-3Z" fill="#e4bb98"/><circle cx="-8.400" cy="-30" r="1.800" fill="#e4bb98"/><circle cx="8.400" cy="-30" r="1.800" fill="#e4bb98"/><path d="M-8.800 -31C-9.600 -38 -5.500 -41.200 0 -41.200S9.600 -38 8.800 -31C8.600 -26 5 -22.800 0 -22.800S-8.600 -26 -8.800 -31Z" fill="${h}"/>${o.bun ? `<circle cy="-41" r="4.200" fill="${h}"/><circle cx="3.500" cy="-39" r="1.800" fill="#e8909c"/>` : ''}</g>`; };
  // はなびの たま
  const ball = (id, x, y, r) => `<defs><radialGradient id="${id}" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#ecc994"/><stop offset=".6" stop-color="#c1915a"/><stop offset="1" stop-color="#8a5f38"/></radialGradient></defs><g transform="translate(${x} ${y}) scale(${f2(r / 50)})"><path d="M-10 -48V-60Q0 -72 10 -60V-48" stroke="#e9dcc0" stroke-width="6" fill="none"/><circle r="50" fill="url(#${id})"/><path d="M-48 -12Q0 10 48 -12M-46 18Q0 36 46 18M-28 -41Q-40 0 -24 43M28 -41Q40 0 24 43M0 -50V50" stroke="#a87840" stroke-width="3" fill="none" opacity=".6"/><path d="M-8 -50H8V-43H-8Z" fill="#7a5230"/></g>`;
  const RED = ['#f0705c', '#ffb09a', '#ffe0c4'], YEL = ['#f7d451', '#ffeb9c', '#fff6d0'], GRN = ['#63c98a', '#b4ecbe', '#eefbd8'], ORG = ['#f59a3c', '#ffc67c', '#ffe9b8'], GLD = ['#e6b04a', '#f6d68a', '#fff0c4'], SLV = ['#dfe8f4', '#ffffff', '#ffffff'], PUR = ['#b07be0', '#dcb8f6', '#f6e6ff'], MIX = ['#f58a6a', '#f7d451', '#8fd0f0'];
  const hills = (y, a, b, h) => `<path d="M0 ${y}Q60 ${y - 26} 130 ${y - 6}T250 ${y - 14}T320 ${y - 8}V${h}H0Z" fill="${a}"/><path d="M0 ${y + 14}Q110 ${y - 2} 200 ${y + 12}T320 ${y + 8}V${h}H0Z" fill="${b}"/>`;
  const spark = (x, y, r, c = '#ffd860') => `<circle cx="${x}" cy="${y}" r="${f1(r * 1.3)}" fill="${c}" opacity=".3"/><path transform="translate(${x} ${y}) scale(${f2(r / 10)})" d="M0 -11L2.500 -3.500L9 -7L4.500 -.5L11 3L3.500 3.500L3 11L-1.500 4.500L-8 8L-5 1L-11 -3L-3.500 -3.500Z" fill="${c}"/><circle cx="${x}" cy="${y}" r="${f1(r * 0.35)}" fill="${WHITE}"/>`;
  // せんこうはなび：よじった かみと ひのたま
  const senko = (x, y0, y1, r = 0, c = ['#ffd35c', '#f2782e']) => `<path d="M${x} ${y0}V${y1}" stroke="#d9709c" stroke-width="5" stroke-linecap="round"/><path d="M${x} ${y0}V${y1}" stroke="#f7d070" stroke-width="5" stroke-dasharray="4 9"/><path d="M${x + 1.5} ${y0}V${y1}" stroke="#8f3f6a" stroke-width="1.500" opacity=".5"/>${r ? `<circle cx="${x}" cy="${y1 + r * 0.8}" r="${f1(r * 2.3)}" fill="${c[1]}" opacity=".25"/><circle cx="${x}" cy="${y1 + r * 0.8}" r="${r}" fill="${c[1]}"/><circle cx="${f1(x - r * 0.2)}" cy="${f1(y1 + r * 0.6)}" r="${f1(r * 0.6)}" fill="${c[0]}"/>` : ''}`;
  // ひばな：n ほんの すじ、さきと とちゅうで えだわかれ
  const twig = (x, y, a, l, d) => { const p = [f1(x + l * Math.cos(a)), f1(y + l * Math.sin(a))]; return `M${f1(x)} ${f1(y)}L${p[0]} ${p[1]}` + (d ? [-0.62, 0, 0.62].map(k => twig(p[0], p[1], a + k, l * 0.52, d - 1)).join('') : ''); };
  const matsu = (x, y, r0, l, n, d, w, c = '#ffd860') => `<path d="${Array.from({ length: n }, (_, i) => { const a = i * 2 * Math.PI / n + (i % 2 ? 0.1 : -0.08); return twig(x + r0 * Math.cos(a), y + r0 * Math.sin(a), a, l * (i % 3 ? 1 : 0.8), d); }).join('')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
  const NAVY = [[0, '#141b3a'], [1, '#3a3f6c']];
  const gent = (x, y, s, c, o = {}) => `${person(x, y, s, { top: c, bottom: '#5a5648', ...o })}<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 -23.500H3L2 -17.500L0 -15.500L-2 -17.500Z" fill="${WHITE}"/><path d="M-.8 -22H.8L1.200 -17L0 -15.800L-1.200 -17Z" fill="#8a4a42"/></g>`;
  // むかしの ひと（きもの・まげ）
  const edo = (x, y, s, o = {}) => `${person(x, y, s, { hair: '#3a302a', ...o })}<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 -14H7L8 -2.500H-8Z" fill="${o.top}"/><path d="M1 -14L7 -14L8 -2.500H3Z" fill="${INK}" opacity=".12"/><path d="M-3.500 -23.800L1 -14.500L3.500 -23.800" stroke="${WHITE}" stroke-width="1.700" fill="none"/><path d="M-7.200 -16H7.200V-13H-7.200Z" fill="${o.obi || '#4a4038'}"/>${o.haori ? `<path d="M-7 -23Q-9.500 -14 -9 -4H-4.500L-3 -23.500ZM7 -23Q9.500 -14 9 -4H4.500L3 -23.500Z" fill="${o.haori}"/>` : ''}${o.cap || '<path d="M-5.500 -36.500Q-4.500 -41 0 -41T5.500 -36.500Q0 -38 -5.500 -36.500Z" fill="#e4bb98"/><path d="M-1.600 -44Q0 -45.500 1.600 -44L1.400 -38.500H-1.400Z" fill="#3a302a"/>'}</g>`;

  // ---------- つぼみ ----------
  add('fwk-tsubomi', '320 290', 'つぼみ：ひを つけると、ひの たまが だんだん おおきく なる', `${back('x-fwk-tsubomi-s', 290, NAVY)}${stars(320, 180, 26)}<path d="M0 206Q160 196 320 206V290H0Z" fill="#2c3354"/>
    ${senko(52, 22, 126)}<circle cx="52" cy="148" r="34" fill="#ffb45c" opacity=".22"/><path d="M52 122C62 140 66 148 62 158Q58 166 52 166T42 158C38 148 44 138 52 122Z" fill="#f59a3c"/><path d="M52 142C57 150 58 156 52 162Q46 156 52 142Z" fill="#fff0b0"/><path d="M52 162V174" stroke="${INK}" stroke-width="2.500"/><path d="M42 172H62V216H42Z" fill="#f4ecd8"/><path d="M55 172H62V216H55Z" fill="#d3c8ac"/><path d="M32 214H72L66 224H38Z" fill="#a87c54"/>
    ${senko(126, 22, 126, 6)}${senko(196, 22, 126, 12)}${senko(270, 22, 126, 20)}
    ${[89, 159, 225].map(x => `<circle cx="${x}" cy="142" r="11" fill="${WHITE}"/>${next(x - 3, 142)}`).join('')}
    ${tag(89, 40, 'つぼみ', null, null, 16)}${tag(104, 210, 'ひを つける', null, null, 13)}${tag(238, 210, 'ひの たま', 268, 146, 13)}
    ${cap(246, '#4a3a5c', 'ひの たまが だんだん おおきく')}`);

  // ---------- ぼたんと まつば ----------
  add('fwk-botan', '320 290', 'ぼたん：パチパチと ちからづよい ひばなが ひとつずつ はじける。まつば：ひばなが しほうはっぽうに ひろがる', `${bg(290, '#1c2346')}<path d="M160 0H320V290H160Z" fill="#2a2348"/><path d="M160 0V246" stroke="${WHITE}" stroke-width="2" opacity=".25"/>
    ${senko(80, 0, 88, 13)}<g><path d="M92 104L116 116M70 108L52 130M90 90L110 66" stroke="#ffd860" stroke-width="4" stroke-linecap="round"/>${[[124, 121, 15], [45, 139, 13], [116, 58, 12]].map(([x, y, r]) => `${rays(x, y, r * 0.35, r, 9, '#ffe59a', 3)}<circle cx="${x}" cy="${y}" r="4" fill="${WHITE}"/>`).join('')}</g>
    <circle cx="240" cy="100" r="74" fill="#ffc25c" opacity=".12"/>${matsu(240, 100, 15, 27, 13, 2, 1.8)}${senko(240, 0, 90, 12)}
    <g class="lb">${T(34, 70, 'パチ', 16, '#ffd35c', 'middle', 700)}${T(120, 160, 'パチ', 16, '#ffd35c', 'middle', 700)}</g>
    ${two(80, 214, 'ぼたん', 'ひとつずつ はじける', '#a8483c', 12.5)}${two(240, 214, 'まつば', 'しほうはっぽうに', '#a8483c', 12.5)}
    ${cap(246, '#5a3a4c', 'ひばなが はじける')}`);

  // ---------- ちりぎく ----------
  add('fwk-chirigiku', '320 290', 'ちりぎく：ひばなが 1ぽんずつ おちて、ひの たまの いろが かわり、ひかりが きえる', `${back('x-fwk-chirigiku-s', 246, [[0, '#10162e'], [1, '#33365c']])}${stars(320, 120, 18)}<path d="M0 220H320V246H0Z" fill="#282c4a"/>
    <circle cx="60" cy="116" r="62" fill="#ffb45c" opacity=".14"/>${senko(60, 0, 102, 13)}<path d="M50 118Q30 122 22 160M58 128Q52 148 50 186M70 120Q92 126 98 172" stroke="#ffd070" stroke-width="3" stroke-linecap="round" fill="none"/>${dots([[22, 160], [50, 186], [98, 172]], 2.6, '#fff0b0')}
    ${senko(164, 0, 102, 12, ['#e8705a', '#a83a34'])}${senko(264, 0, 102)}<circle cx="264" cy="107" r="6" fill="#4a4450"/><path d="M262 94Q254 82 264 72T260 50" stroke="#c9c4d4" stroke-width="3.500" stroke-linecap="round" fill="none" opacity=".45"/>
    ${[116, 214].map(x => `<circle cx="${x}" cy="110" r="11" fill="${WHITE}"/>${next(x - 3, 110)}`).join('')}
    ${tag(112, 30, 'ちりぎく', null, null, 17)}${tag(56, 212, '1ぽんずつ おちる', null, null, 11.5)}${tag(166, 212, 'いろが かわる', null, null, 12)}${tag(268, 212, 'きえる', null, null, 13)}
    ${num(22, 74, 1)}${num(136, 74, 2)}${num(236, 74, 3)}
    ${cap(246, '#3a3a58', 'しずかに ひかりが きえる')}`);

  // ---------- しずくが とびだす ----------
  add('fwk-drop', '320 290', 'ひのたまの なかの あわが はじけて、ちいさな しずくが とびだす。これが ひばなの しょうたい', `<defs><radialGradient id="x-fwk-drop-g" cx=".4" cy=".36" r=".7"><stop offset="0" stop-color="#ffe28a"/><stop offset=".55" stop-color="#f79a3c"/><stop offset="1" stop-color="#dc5a2c"/></radialGradient></defs>${bg(290, '#3a2440')}<circle cx="122" cy="140" r="122" fill="#c9582c" opacity=".18"/><circle cx="122" cy="140" r="98" fill="#e8743a" opacity=".22"/>
    <path d="M108 0H136L132 72H112Z" fill="#d9709c"/><path d="M108 14L136 2V20L109 34ZM109 48L135 34V52L111 66Z" fill="#f7d070"/><path d="M128 0H136L132 72H126Z" fill="#8f3f6a" opacity=".4"/>
    <path d="M122 64C168 64 198 98 198 140C198 184 164 216 122 216S46 184 46 140C46 98 76 64 122 64Z" fill="url(#x-fwk-drop-g)"/><path d="M62 128Q66 94 96 80" stroke="${WHITE}" stroke-width="8" stroke-linecap="round" fill="none" opacity=".5"/>
    ${[[90, 156, 15], [128, 186, 10], [132, 122, 19], [78, 118, 8]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff2c0" opacity=".55"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff6d8" stroke-width="2.500"/><path d="M${f1(x - r * 0.55)} ${f1(y - r * 0.1)}Q${f1(x - r * 0.5)} ${f1(y - r * 0.5)} ${f1(x - r * 0.05)} ${f1(y - r * 0.58)}" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round" fill="none"/>`).join('')}
    <path d="M202 126A21 21 0 1 0 204 158L193 152L198 142L191 134Z" fill="#ffe9a8"/><path d="M202 126L214 114M206 142H222M204 158L216 170" stroke="#fff0b0" stroke-width="4" stroke-linecap="round"/>
    <path d="M222 134L246 124M224 148L262 156" stroke="#ffc25c" stroke-width="4" stroke-linecap="round" opacity=".6"/>${[[258, 119, 9], [277, 159, 7.5], [238, 96, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r * 2}" fill="#ffc25c" opacity=".28"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ffb03c"/><circle cx="${f1(x - r * 0.3)}" cy="${f1(y - r * 0.3)}" r="${f1(r * 0.4)}" fill="#fff6d0"/>`).join('')}
    ${tag(56, 34, 'ひのたま', 84, 90, 14)}${tag(196, 226, 'あわが はじける', 190, 148, 13)}${tag(262, 66, 'しずく', 259, 114, 14)}
    ${cap(246, '#5a3040', 'ひばなは とけた しずく')}`);

  // ---------- わかれて ひろがる ----------
  add('fwk-split', '320 290', 'とんだ しずくが はじけて はんぶんくらいに わかれ、それを くりかえして まつばの ように なる', `${back('x-fwk-split-s', 246, [[0, '#1a1c3c'], [1, '#4a3558']])}
    ${(() => { const X = [34, 112, 186, 250, 304], G = [56, 28, 14, 7], R = [15, 10.5, 7.5, 5, 0]; let l = '', b = '', d = ''; const go = (x, y, k) => { d += `<circle cx="${x}" cy="${y}" r="${R[k] * 1.8}" fill="#ffc25c" opacity=".25"/><circle cx="${x}" cy="${y}" r="${R[k]}" fill="#ffa93c"/><circle cx="${f1(x - R[k] * 0.3)}" cy="${f1(y - R[k] * 0.3)}" r="${f1(R[k] * 0.4)}" fill="#fff6d0"/>`; const m = x + (X[k + 1] - x) * 0.42; l += `M${x} ${y}H${f1(m)}`; if (k < 3) b += rays(m, y, 3, 13 - k * 2.5, 8, '#fff0b0', 2.6); [-1, 1].forEach(s => { const q = y + s * G[k]; l += `M${f1(m)} ${y}L${X[k + 1]} ${q}`; if (k < 3) go(X[k + 1], q, k + 1); }); }; go(34, 118, 0); return `<path d="${l}" stroke="#ffd070" stroke-width="2.800" stroke-linecap="round" fill="none"/>${b}${d}`; })()}
    ${tag(44, 72, 'しずく', 35, 110, 13)}${tag(52, 188, 'はじける', 67, 121, 13)}${tag(62, 22, 'はんぶんくらいに', 109, 58, 12)}
    ${cap(246, '#33284a', 'はじけて わかれる を くりかえす', 14)}`);

  // ---------- てらだ とらひこ ----------
  add('fwk-terada', '320 300', '1927ねん、ぶつりがくしゃの てらだ とらひこが ずいひつ「せんこうはなび」を かいた', `${room(300, 222, '#d9cdb0', '#8f6a48')}<rect x="14" y="20" width="84" height="104" fill="#8a6449"/><path d="M20 26H53V118H20ZM59 26H92V118H59Z" fill="#a9c8c4"/><path d="M20 72H53M59 72H92" stroke="#8a6449" stroke-width="4"/><path d="M20 104Q40 92 53 102V118H20ZM59 100Q78 90 92 98V118H59Z" fill="#7f9f80"/>
    <rect x="176" y="18" width="130" height="150" rx="3" fill="${INK}" opacity=".15"/><rect x="172" y="14" width="130" height="150" rx="3" fill="${WHITE}"/><path d="M280 24V154M262 24V154M244 24V154M226 24V154M208 24V154M190 24V154" stroke="#dfa890" stroke-width="1.500"/><path d="M182 24H292V154H182Z" fill="none" stroke="#dfa890" stroke-width="2"/><rect x="180" y="34" width="114" height="28" rx="6" fill="#fbe9c8"/><g class="lb">${T(237, 53.500, 'せんこうはなび', 15, '#8a3f34', 'middle', 700)}</g>
    ${matsu(237, 116, 7, 12, 9, 1, 2, '#e0903c')}<path d="M237 68V108" stroke="#d9709c" stroke-width="4" stroke-linecap="round"/><circle cx="237" cy="114" r="7" fill="#ee7a34"/>
    ${gent(128, 262, 3.4, '#4a5668', { hair: '#3a322c', arm: arms('M-6 -21.500L-9 -13M6 -21.500L12 -13', '#4a5668', [[-6, -10.500], [14, -11]]) })}
    <path d="M44 220H300V236H44Z" fill="#7a4f34"/><path d="M44 220H300V225H44Z" fill="#a87450"/><path d="M52 236H292V256H52Z" fill="#5f3c28"/><path d="M150 214L206 210L214 222H152Z" fill="${WHITE}"/><path d="M160 217H200M163 213H196" stroke="#a9a290" stroke-width="1.500"/><path d="M176 217L190 194" stroke="#33445a" stroke-width="4" stroke-linecap="round"/><path d="M262 222V206H280V222Z" fill="#33445a"/><path d="M265 202H277V207H265Z" fill="#5a6f8a"/><path d="M52 220V211H100V220ZM56 211V203H96V211Z" fill="#8f4a42"/><path d="M56 211H96" stroke="#f3e6c4" stroke-width="2"/>
    ${tag(237, 184, 'ぶつりがくしゃ', null, null, 13)}${tag(50, 146, '1927ねん', null, null, 13.5)}
    ${cap(256, '#4f3a2c', 'てらだ とらひこ', 16)}`);

  // ---------- ながて と すぼて ----------
  add('fwk-east-west', '320 310', 'かんとうの「ながてぼたん」は かみで かやくを つつむ。かんさいの「すぼてぼたん」は わらの さきに かやくを つける', `${bg(310, '#dbe4dc')}<path d="M160 0H320V266H160Z" fill="#efe2c4"/>
    <circle cx="92" cy="140" r="0" fill="none"/><path d="M36 20L52 134" stroke="#5f9fc4" stroke-width="7" stroke-linecap="round"/><path d="M52 134L58 178" stroke="#d9709c" stroke-width="9" stroke-linecap="round"/><path d="M38 34L51 126" stroke="#f7d070" stroke-width="7" stroke-dasharray="7 13"/><path d="M53 142L57 172" stroke="#f7d070" stroke-width="9" stroke-dasharray="5 9"/><path d="M34 14L42 30L30 28Z" fill="#8f6fb4"/>
    <circle cx="57" cy="164" r="17" fill="none" stroke="#7a8a80" stroke-width="2.500"/><path d="M71 153L88 134M74 168L92 178" stroke="#7a8a80" stroke-width="2.500"/><circle cx="114" cy="142" r="39" fill="${WHITE}" stroke="#7a8a80" stroke-width="3"/><path d="M96 112Q92 142 100 170H128Q136 142 132 112Z" fill="#d9709c"/><path d="M95 124L133 112V122L95 136ZM95 148L134 134V146L98 160Z" fill="#f7d070"/><path d="M106 122Q102 144 108 162H120Q126 144 122 122Q114 116 106 122Z" fill="#4a4448"/>${dots([[110, 130], [117, 128], [113, 138], [118, 146], [111, 150], [115, 157]], 1.6, '#8f868a')}
    <path d="M204 206L246 78" stroke="#c9a452" stroke-width="6" stroke-linecap="round"/><path d="M203 204L245 76" stroke="#ecd28a" stroke-width="2.500" stroke-linecap="round"/><path d="M219 160l7 3M231 124l7 3" stroke="#a8843c" stroke-width="3" stroke-linecap="round"/><path d="M242 88L256 46" stroke="#4a4448" stroke-width="11" stroke-linecap="round"/><path d="M241 82L253 46" stroke="#7a7074" stroke-width="3" stroke-linecap="round"/>
    ${tag(82, 84, 'かみ', 47, 100, 13.5)}${tag(114, 196, 'かやく', 114, 152, 13.5)}${tag(200, 44, 'かやく', 250, 62, 13.5)}${tag(280, 138, 'わら', 227, 139, 13.5)}
    ${two(80, 234, 'かんとう', 'ながて（かみ）', '#2f6f94', 14)}${two(240, 234, 'かんさい', 'すぼて（わら）', '#a8602c', 14)}
    ${cap(266, '#5a6a5c', 'せんこうはなびの かたち')}`);

  // ---------- 4つの すがた ----------
  add('fwk-look', '320 310', 'みてみよう。おとなと せんこうはなびを して、4つの すがたを さがす', `${back('x-fwk-look-s', 220, [[0, '#26305c'], [1, '#5a5a88']])}<path d="M0 176Q40 158 90 172T200 164T320 172V220H0Z" fill="#3a4a5c"/><path d="M0 204H320V310H0Z" fill="#6f7f6a"/><path d="M0 204H320V210H0Z" fill="#869679"/>
    ${[['つぼみ', ''], ['ぼたん', ''], ['まつば', ''], ['ちりぎく', '']].map(([s], i) => { const x = 43 + i * 78; return `<circle cx="${x}" cy="50" r="35" fill="${WHITE}" opacity=".9"/>${pan(x - 32, 18, 64, 64, `<defs><clipPath id="x-fwk-look-c${i}"><circle cx="32" cy="32" r="32"/></clipPath></defs><g clip-path="url(#x-fwk-look-c${i})"><rect width="64" height="64" fill="#1a2042"/>${i === 1 ? `<path d="M36 34L46 40M28 36L20 46M36 28L44 18" stroke="#ffd860" stroke-width="2.500" stroke-linecap="round"/>${rays(49, 42, 2, 7, 8, '#ffe59a', 2)}${rays(17, 49, 2, 7, 8, '#ffe59a', 2)}${rays(47, 14, 2, 7, 8, '#ffe59a', 2)}` : ''}${i === 2 ? matsu(32, 33, 6, 12, 11, 1, 1.6) : ''}${i === 3 ? `<path d="M28 34Q18 36 15 52M36 34Q46 38 48 56" stroke="#ffd070" stroke-width="2" stroke-linecap="round" fill="none"/>` : ''}${senko(32, 0, 26, [9, 6, 6, 6][i], i === 3 ? ['#f29a5a', '#c9502c'] : undefined)}</g>`)}${tag(x, 96, s, null, null, 12.5)}${num(x - 29, 22, i + 1)}`; }).join('')}
    ${shadow(98, 262, 26)}${shadow(214, 262, 22)}${person(98, 262, 2.6, { top: '#5a7fb8', bottom: '#4a4a5c', arm: arms('M-6 -21.500L-8.600 -13.500M6 -21.500L14 -21', '#5a7fb8', [[-8.900, -12.200], [15.500, -21]]) })}${person(214, 262, 2, { top: '#e0a24c', bottom: '#5f8f7c', long: true, mouth: 'M-2 -28Q0 -24.500 2 -28', arm: arms('M-6 -21.500L-14 -24M6 -21.500L8.600 -13.500', '#e0a24c', [[-15.500, -24.500], [8.900, -12.200]]) })}
    ${matsu(139, 243, 5, 8, 9, 1, 1.6)}${senko(139, 208, 237, 5)}${matsu(182, 247, 5, 8, 9, 1, 1.6)}${senko(182, 213, 241, 5)}
    ${shadow(278, 260, 26, 5)}<path d="M254 226H302L297 260H259Z" fill="#4f94c4"/><path d="M290 226H302L297 260H286Z" fill="#3a749e"/><ellipse cx="278" cy="226" rx="24" ry="6" fill="#cfe8f2"/><ellipse cx="278" cy="227" rx="19.500" ry="4" fill="#7fc0dc"/><path d="M254 226Q278 194 302 226" stroke="#dfe6e8" stroke-width="2.500" fill="none"/>
    ${cap(266, '#46563f', 'おとなと いっしょに')}`);

  // ---------- 1613ねん ----------
  add('fwh-1613', '320 312', '1613ねん、すんぷじょうで ちゅうごく（みん）の ひとが はなびを あげ、とくがわ いえやすが みた', `${back('x-fwh-1613-s', 210, [[0, '#1c264e'], [1, '#6a6a94']])}${stars(320, 120, 30)}<path d="M176 176H320V214H166Z" fill="#9a948a"/><path d="M176 176H320V182H175Z" fill="#b8b2a6"/><path d="M190 192h20M222 200h24M258 190h18M288 202h20" stroke="#7f796f" stroke-width="2.500"/>
    <path d="M212 130H300V178H212Z" fill="#efe8d8"/><path d="M280 130H300V178H280Z" fill="#cfc6b2"/><path d="M212 162H300V178H212Z" fill="#5a4c44"/><path d="M200 134Q216 128 222 112H290Q296 128 312 134Z" fill="#4f5a6c"/><path d="M226 84H286V114H226Z" fill="#efe8d8"/><path d="M272 84H286V114H272Z" fill="#cfc6b2"/><path d="M214 90Q230 82 238 62H274Q282 82 298 90Z" fill="#5f6b7e"/><path d="M236 62H276V57H236Z" fill="#3f4858"/><path d="M240 94h7v10h-7ZM256 94h7v10h-7ZM226 142h8v12h-8ZM246 142h8v12h-8ZM264 142h8v12h-8Z" fill="#4a4038"/>
    <path d="M0 206H320V312H0Z" fill="#8a8468"/><path d="M0 206H320V212H0Z" fill="#a39c7c"/>
    <circle cx="112" cy="130" r="58" fill="#ffc25c" opacity=".16"/><path d="M112 206Q108 120 70 92M112 206Q110 104 92 68M112 206V56M112 206Q114 104 134 70M112 206Q116 120 156 94M112 206Q100 150 56 132M112 206Q124 150 164 134" stroke="#ffd860" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 9 14 7" fill="none"/>${dots([[68, 88], [90, 62], [112, 48], [136, 63], [158, 88], [50, 130], [168, 130]], 3, '#fff0b0')}<path d="M112 206Q108 160 98 128Q112 140 112 116Q114 140 126 128Q116 160 112 206Z" fill="#fff0b0"/>
    <path d="M102 202H122V232H102Z" fill="#b08a54"/><path d="M116 202H122V232H116Z" fill="#8a6638"/><path d="M100 208H124M100 224H124" stroke="#6f4f2c" stroke-width="3"/>
    ${shadow(52, 238, 22)}${edo(52, 238, 2, { top: '#3f8f84', obi: '#2f4f5c', hair: '#33302e', cap: '<path d="M-8.800 -34Q-9 -44 0 -44T8.800 -34Q0 -37 -8.800 -34Z" fill="#33363f"/><path d="M-9.400 -35Q0 -38.500 9.400 -35V-33Q0 -36.500 -9.400 -33Z" fill="#c9a052"/>' })}
    ${shadow(228, 238, 24)}${edo(228, 238, 2.2, { top: '#d9c9a4', obi: '#5a4a3c', haori: '#5a4470', hair: '#6a625c' })}
    ${tag(256, 40, 'すんぷじょう', null, null, 13)}${tag(52, 254, 'みんの ひと', null, null, 13)}${tag(238, 254, 'とくがわ いえやす', null, null, 13)}
    ${cap(268, '#4a463a', '1613ねん', 17)}`);

  // ---------- 1659ねん ----------
  add('fwh-1659', '320 300', '1659ねん、しょだいの やへえが えどで はなびの みせ かぎやを ひらいた', `${back('x-fwh-1659-s', 120, [[0, '#a9cfe0'], [1, '#eef0dc']])}<path d="M0 96H34V216H0ZM290 90H320V216H290Z" fill="#b8a080"/><path d="M0 78L44 96V104H0ZM320 72L280 90V98H320Z" fill="#6a7480"/><path d="M0 212H320V300H0Z" fill="#d3bc92"/><path d="M0 212H320V218H0Z" fill="#b89c70"/>
    <path d="M40 84H284V214H40Z" fill="#c9a478"/><path d="M52 102H272V214H52Z" fill="#6a4a36"/><path d="M52 176H176V214H52Z" fill="#b8875a"/><path d="M52 176H176V183H52Z" fill="#dcb486"/><path d="M58 146H172V152H58Z" fill="#a87c54"/>
    <path d="M22 88L58 24H266L302 88Z" fill="#5f6b78"/><path d="M58 24H266L270 32H53Z" fill="#7f8b98"/><path d="M74 34L52 86M106 34L92 86M138 34L132 86M170 34L172 86M202 34L212 86M234 34L252 86" stroke="#4f5a66" stroke-width="3"/><path d="M20 86H304V94H20Z" fill="#46505c"/>
    <rect x="104" y="44" width="112" height="40" rx="4" fill="#5a3a26"/><rect x="109" y="48" width="102" height="32" rx="2" fill="#e6c890"/><g class="lb">${T(160, 73, 'かぎや', 25, INK, 'middle', 700)}</g>
    <path d="M52 98H272" stroke="#3f2c20" stroke-width="4"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${54 + i * 44} 100H${95 + i * 44}V126Q${75 + i * 44} 130 ${54 + i * 44} 126Z" fill="#33588c"/><path d="M${86 + i * 44} 100H${95 + i * 44}V126L${86 + i * 44} 128Z" fill="#284870"/>`).join('')}
    ${[68, 76, 84, 92].map((x, i) => `<path d="M${x} 145V${132 + i % 2 * 2}" stroke="${['#d9604e', '#f2cf6b'][i % 2]}" stroke-width="5" stroke-linecap="round"/>`).join('')}${ball('x-fwh-1659-a', 118, 137, 8)}${ball('x-fwh-1659-b', 142, 137, 8)}<path d="M62 176L66 162H104L108 176Z" fill="#e6c890"/>${[70, 78, 86, 94, 101].map((x, i) => `<path d="M${x} 163L${x + (i - 2) * 1.5} 154" stroke="${['#d9709c', '#5f9fc4', '#f2cf6b'][i % 3]}" stroke-width="4.500" stroke-linecap="round"/>`).join('')}${ball('x-fwh-1659-c', 130, 166, 10)}${ball('x-fwh-1659-d', 156, 167, 9)}
    ${shadow(226, 246, 26)}${edo(226, 246, 2.5, { top: '#4f7f9c', obi: '#f0e2c0', haori: '#8f4a3f', mouth: 'M-2 -28Q0 -24.500 2 -28' })}${shadow(40, 246, 18)}${edo(40, 246, 1.7, { top: '#8a9a6a', obi: '#5a4a3c' })}
    ${tag(126, 234, 'しょだいの やへえ', 208, 212, 13)}
    ${cap(256, '#5a4030', '1659ねん えどに みせを ひらく')}`);
})();
