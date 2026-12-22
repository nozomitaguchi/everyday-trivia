// 場面の図：リモコンの ひかりの あいず・ワイファイ・ブルートゥース（記事の中の図）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, tree, plant, person, add } = window.AHA_SCENE;
  const lb = s => `<g class="lb">${s}</g>`;
  const RED = '#ff8a75', NAVY = '#3b4557', PUR = '#8f7fc0', BLUE = '#4f8fc4';
  // リモコン。原点が中心、上が光る先
  const remote = (x, y, s, r = 0, press = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-16 -44Q-16 -52 -8 -52H8Q16 -52 16 -44V44Q16 52 8 52H-8Q-16 52 -16 44Z" fill="#4a5056"/><path d="M8 -52Q16 -52 16 -44V44Q16 52 8 52Q12 48 12 42V-44Q12 -50 8 -52Z" fill="#33383d"/><path d="M-6 -56H6V-51H-6Z" fill="${RED}"/><circle cy="-38" r="5" fill="#c9634e"/>${[0, 1, 2].map(i => [-8, 0, 8].map(a => `<circle cx="${a}" cy="${-22 + i * 11}" r="3.400" fill="${press && i === 1 && !a ? '#e5b844' : '#dfe5e7'}"/>`).join('')).join('')}<rect x="-10" y="14" width="7" height="18" rx="3.500" fill="#6a98bd"/><rect x="3" y="14" width="7" height="18" rx="3.500" fill="#5f9f7f"/></g>`;
  const wave = (x, y, r, c = BLUE, w = 3) => `<path d="M${x} ${y - r}Q${x + r * 0.7} ${y} ${x} ${y + r}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  const router = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 -14V-34M14 -14V-34" stroke="#5d6c75" stroke-width="4" stroke-linecap="round"/><rect x="-23" y="-16" width="46" height="16" rx="4" fill="#eef1f1"/><path d="M-23 -5H23V-4Q23 0 19 0H-19Q-23 0 -23 -4Z" fill="#a9b6bc"/><circle cx="-13" cy="-10" r="2" fill="#5f9f7f"/><circle cx="-6" cy="-10" r="2" fill="#5f9f7f"/><circle cx="1" cy="-10" r="2" fill="#6a98bd"/></g>`;
  // テレビ。下のふちの まんなかに うけとる まど
  const tv = (x, y, w, h, scr = '#8dbbd3') => `<rect x="${x + w / 2 - w * 0.17}" y="${y + h}" width="${w * 0.34}" height="6" fill="#4a5056"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#33383d"/><rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 11}" fill="${scr}"/><path d="M${x + 3} ${y + 3}h${w * 0.4}l${-w * 0.2} ${h - 11}h${-w * 0.2}z" fill="${WHITE}" opacity=".25"/><rect x="${x + w / 2 - 5}" y="${y + h - 6.5}" width="10" height="5" rx="2" fill="#a83f35"/>`;
  const stand = (x, y, w, h) => `<path d="M${x} ${y}h${w}v${h}h-${w}z" fill="#a9825c"/><path d="M${x} ${y}h${w}v5h-${w}z" fill="#c9a27c"/><path d="M${x + w / 2} ${y + 5}v${h - 5}" stroke="#8a6449" stroke-width="1.500"/>`;
  // 右（左）手をのばす うで
  const reach = (c, ex, ey) => { const s = Math.sign(ex); return `<path d="M${-6 * s} -21.500L${-8.6 * s} -13.500M${6 * s} -21.500L${ex} ${ey}" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/><circle cx="${-8.9 * s}" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="${ex + 1.5 * s}" cy="${ey}" r="2" fill="#f3cfae"/>`; };
  // 光の点滅：ms の列 [光る, 休む, 光る …]
  const pulse = (x, y, h, k, ms, c = RED) => { let d = ''; ms.forEach((m, i) => { if (i % 2 === 0) d += `M${+x.toFixed(2)} ${y}h${+(m * k).toFixed(2)}v${h}h${-(m * k).toFixed(2)}z`; x += m * k; }); return `<path d="${d}" fill="${c}"/>`; };
  const strip = (y, h) => `<path d="M0 ${y}H320V${y + h}H0Z" fill="${NAVY}"/><path d="M0 ${y}H320V${y + 4}H0Z" fill="#55617a"/>`;
  const span = (a, b, y, c = '#8a6449') => `<path d="M${a} ${y - 5}v10M${b} ${y - 5}v10M${a} ${y}H${b}" stroke="${c}" stroke-width="2" fill="none"/>`;
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  // うけとる ぶひん（あし 3ぼん）
  const mod = (x, y, c = '#33383d', d = '#50585f') => `<path d="M${x - 9} ${y + 16}v24M${x} ${y + 16}v24M${x + 9} ${y + 16}v24" stroke="#aeb8bc" stroke-width="3"/><rect x="${x - 18}" y="${y - 18}" width="36" height="36" rx="4" fill="${c}"/><circle cx="${x}" cy="${y}" r="14" fill="${d}"/>`;
  const phones = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 4V-3A14 14 0 0 1 14 -3V4" stroke="#6d5fa0" stroke-width="4.500" fill="none"/><rect x="-19" y="0" width="10" height="17" rx="4.500" fill="${PUR}"/><rect x="9" y="0" width="10" height="17" rx="4.500" fill="${PUR}"/><path d="M-11 1h2.500v15h-2.500zM8.500 1h2.500v15h-2.500z" fill="#4a5056"/></g>`;
  const phone = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-13" y="-24" width="26" height="48" rx="4" fill="#4a5056"/><rect x="-10" y="-19" width="20" height="37" rx="1" fill="#a9d6ea"/><path d="M-10 -19H0L-10 8Z" fill="${WHITE}" opacity=".4"/><path d="M-3 7V-6L5 -8V5" stroke="#6d5fa0" stroke-width="2" fill="none"/><circle cx="-5" cy="7" r="2.600" fill="#6d5fa0"/><circle cx="3" cy="5" r="2.600" fill="#6d5fa0"/></g>`;
  const oven = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-32" y="-40" width="64" height="38" rx="4" fill="#eef1f1"/><path d="M-32 -8H32V-6Q32 -2 28 -2H-28Q-32 -2 -32 -6Z" fill="#a9b6bc"/><path d="M-26 -2h8v3h-8zM18 -2h8v3h-8z" fill="#4a5056"/><rect x="-27" y="-35" width="40" height="25" rx="2" fill="#4a5056"/><rect x="-23" y="-31" width="32" height="17" fill="#f0cf73"/><path d="M-17 -18h20l-3 4h-14z" fill="#c9634e"/><circle cx="22" cy="-28" r="4" fill="#8d9ca4"/><circle cx="22" cy="-17" r="4" fill="#8d9ca4"/></g>`;
  const bulb = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cy="14" r="22" fill="#ffe9a8" opacity=".45"/><path d="M-5 -6H5V3H-5Z" fill="#8d9ca4"/><path d="M-5 2C-6 6 -11 8 -11 15A11 11 0 0 0 11 15C11 8 6 6 5 2Z" fill="#f7d978"/><path d="M-6 16A6 6 0 0 1 -2 9" stroke="${WHITE}" stroke-width="2.500" fill="none" stroke-linecap="round"/></g>`;
  const think = (x, y, w, h, pts) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="16" fill="${WHITE}"/>${pts.map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="${WHITE}"/>`).join('')}`;
  const card = (x, y, d, c, w = 15, h = 22) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.500" fill="${c}"/>${lb(T(x + w / 2, y + h / 2 + 4.7, d, 13, INK, 'middle', 700))}`;

  // ================ リモコンは なにを して いる？ ================
  add('rc-receiver-inside', '320 236', 'うけとるぶひんは、ひかりをでんきにかえるダイオードと、おおきくするかいろを、くろいじゅしでつつんだもの', `
    ${bg(236, '#c9d6d8')}<path d="M0 186H320V236H0Z" fill="#4d9270"/><path d="M0 186H320V192H0Z" fill="#6bab8a"/><path d="M0 214H88V236M320 208H236V236M160 236V222" stroke="#86bd9f" stroke-width="4" fill="none"/>
    <path d="M124 150V204M160 150V204M196 150V204" stroke="#aeb8bc" stroke-width="9"/><path d="M127 150V204M163 150V204M199 150V204" stroke="#87949a" stroke-width="3"/>
    ${[124, 160, 196].map(x => `<ellipse cx="${x}" cy="206" rx="13" ry="6" fill="#cdd5d8"/>`).join('')}
    <path d="M226 48L242 60V164L226 156Z" fill="#1f2326"/><rect x="92" y="44" width="136" height="114" rx="10" fill="#33383d"/><path d="M102 44H218Q228 44 228 54H92Q92 44 102 44Z" fill="#50585f"/>
    <path d="M104 72Q120 64 140 70T184 66T216 74V142Q200 150 176 144T132 146T104 140Z" fill="#717d84"/>
    <rect x="114" y="88" width="34" height="34" rx="3" fill="#d9b65a"/><rect x="118" y="92" width="26" height="26" fill="#4f7fa8"/><path d="M118 92H144L118 118Z" fill="#8dbbd3"/>
    <rect x="176" y="86" width="34" height="38" rx="3" fill="#2e6b4e"/><path d="M183 93V117L204 105Z" fill="#a9d8bd"/>
    <path d="M150 105q3 -6 6 0t6 0t6 0t6 0" stroke="#ffe08a" stroke-width="2.500" fill="none"/><path d="M196 126V134" stroke="#ffe08a" stroke-width="5"/>
    ${[[14, 74], [14, 92], [14, 110]].map(([x, y], i) => `<path d="M${x} ${y}q7 -9 14 0t14 0t14 0t14 0l22 ${8 - i * 4}" stroke="#d9694f" stroke-width="3.500" fill="none" stroke-linecap="round"/>`).join('')}<path d="M100 91L115 101L99 108Z" fill="#d9694f"/>
    ${tag(160, 22, 'くろい じゅし ＝ フィルター', 176, 56, 13)}${tag(61, 176, 'ひかりを でんきに', 128, 110, 12)}${tag(266, 184, 'おおきく する', 200, 112, 12.5)}`);

  add('rc-receiver-filter', '320 250', 'うけとるぶひんは、きまったはやさのてんめつ（たとえば1びょうに3まん8000かい）だけをとおす', `
    ${bg(250, '#d8bd97')}<path d="M0 60H320M0 122H320" stroke="#cbae86" stroke-width="2"/>
    <rect x="10" y="38" width="300" height="78" rx="8" fill="#8a9ba6"/><rect x="14" y="41" width="292" height="70" rx="5" fill="#b9c6cc"/>${rep(5, i => `<path d="M${62.700 + i * 48.700} 41v70" stroke="#8a9ba6" stroke-width="3"/>`)}
    <rect x="162" y="41" width="45" height="70" fill="#fbe3a0"/>
    ${['30', '33', '36', '38', '40', '56'].map((n, i) => { const x = +(38.4 + i * 48.7).toFixed(1); return `<g transform="translate(0 -2)">${mod(x, 66, '#33383d', n === '38' ? '#a83f35' : '#59646b')}</g>${lb(T(x, 69.500, n, 15, WHITE, 'middle', 700))}`; }).join('')}
    ${arrow(184.500, 120, 0, 30, '#d9694f', 9)}
    ${strip(160, 40)}${pulse(26, 170, 22, 9.050, [...Array(19)].map((_, i) => i % 2 ? 2 : 1))}
    ${tag(74, 20, 'とおす はやさ', null, null, 14)}${tag(82, 138, '38だけ とおる', null, null, 13)}
    ${lb(T(160, 220, '38キロヘルツ ＝ 1びょうに 3まん8000かい', 13.500, '', 'middle', 700) + T(160, 239, '（キロヘルツ ＝ 1びょうに なんぜん かいか）', 12))}`);

  add('rc-look-window', '320 236', 'みてみよう：テレビのまえのふち（したがおおい）に、ちいさなくろっぽいまどがある', `
    ${room(236, 176, '#e6d9c4', '#b98d63')}${shadow(118, 206, 118, 10)}${stand(6, 156, 224, 48)}
    <path d="M90 142H146L152 157H84Z" fill="#4a5056"/><rect x="12" y="14" width="212" height="130" rx="5" fill="#33383d"/><rect x="18" y="20" width="200" height="106" fill="#8dbbd3"/><path d="M18 126V96Q60 74 104 92T218 84V126Z" fill="#8fb583"/><path d="M18 20H100L54 126H18Z" fill="${WHITE}" opacity=".18"/>${cloud(166, 48, 0.9)}
    <rect x="107" y="130" width="22" height="9" rx="3" fill="#1a1c1f"/><rect x="110" y="132" width="13" height="4" rx="2" fill="#8d4a4a"/><circle cx="118" cy="134.500" r="19" fill="none" stroke="#e5b844" stroke-width="4"/>
    ${shadow(272, 222, 32)}${person(272, 222, 2.400, { top: '#e5b844', bottom: '#c9634e', long: true, hair: '#6b4a35', arm: reach('#e5b844', -16, -26) })}
    ${tag(112, 184, 'したの ふちの ちいさな まど', 118, 137, 13)}`);

  add('rc-look-predict', '320 250', 'みてみよう：かべのうしろや、てでかくしたさきっぽからもとどくか、よそうしてからせつめいしょのえでたしかめる', `
    ${room(250, 190, '#cfdfe0', '#c9a27c')}
    ${think(55, 74, 100, 76, [[70, 122, 6], [80, 138, 4]])}${think(164, 74, 108, 76, [[136, 122, 6], [122, 138, 4]])}
    ${remote(38, 88, 0.42, 90)}<path d="M58 78Q60 70 68 71L82 76Q88 80 86 88L82 98Q72 104 62 100Q56 90 58 78Z" fill="#f3cfae"/><path d="M59 82H72M59 88H73M60 94H72" stroke="#dfb08e" stroke-width="1.800" stroke-linecap="round"/>
    ${remote(136, 90, 0.42, 90)}<path d="M168 66H178V108H168Z" fill="#b99b76"/><path d="M168 66H171V108H168Z" fill="#d8bd97"/>${`<g transform="translate(184 80)"><rect width="23" height="17" rx="1.500" fill="#33383d"/><rect x="2" y="2" width="19" height="11" fill="#8dbbd3"/></g>`}
    ${shadow(98, 238, 30)}${person(98, 238, 2.200, { top: '#5f9f7f', bottom: '#5a5f70', mouth: 'M-1.500 -27L1.500 -27', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L9 -17L4.500 -23" stroke="#5f9f7f" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="4" cy="-24.500" r="2" fill="#f3cfae"/>' })}
    ${arrow(214, 160, 90, 18, '#e09d62', 9)}
    <path d="M222 220H308V230H222Z" fill="#8a6449"/><path d="M230 230V250M300 230V250" stroke="#8a6449" stroke-width="6"/>
    <path d="M224 104L306 98V212L224 218Z" fill="#c9634e"/><path d="M230 101L312 104V214L230 216Z" fill="${WHITE}"/><path d="M230 101L236 101.200V215.800L230 216Z" fill="#dcd3c0"/>
    <rect x="250" y="112" width="44" height="28" rx="2" fill="#33383d"/><rect x="253" y="115" width="38" height="20" fill="#8dbbd3"/><path d="M272 138L246 178A46 46 0 0 0 298 178Z" fill="${RED}" opacity=".5"/><circle cx="272" cy="138" r="2.500" fill="#a83f35"/><path d="M244 196h56M244 204h42" stroke="#c9c2b2" stroke-width="3"/>
    ${tag(110, 18, 'よそう', null, null, 14)}${tag(270, 78, 'せつめいしょ', null, null, 12.500)}${lb(T(56, 58, 'かくすと？', 13) + T(164, 56, 'かべの うしろは？', 11.500))}`);

  // ================ ワイファイ・ブルートゥース・せきがいせん ================
  add('radio-vs-light', '320 270', 'ワイファイやブルートゥースはでんぱなので、かべのむこうにもとどく。リモコンのせきがいせんはひかりなので、かべやてでさえぎるととどかない', `
    ${bg(270, '#cfe3ea')}<path d="M0 238H320V270H0Z" fill="#8fb583"/>${tree(10, 244, 0.7)}
    <path d="M160 4L312 58H8Z" fill="#b8604d"/><path d="M160 4L312 58H296L160 12L24 58H8Z" fill="#d27d69"/>
    <path d="M18 58H302V244H18Z" fill="${WHITE}"/><path d="M24 62H154V144H24Z" fill="#f3e6d6"/><path d="M166 62H296V144H166Z" fill="#dfe9dc"/><path d="M24 154H154V238H24Z" fill="#efdcc0"/><path d="M166 154H296V238H166Z" fill="#d5e2e4"/>
    <path d="M24 138H154V144H24ZM166 138H296V144H166ZM24 232H154V238H24ZM166 232H296V238H166Z" fill="#c9a27c"/><path d="M154 58H166V244H154Z" fill="#b99b76"/><path d="M154 58H158V244H154Z" fill="#d3b996"/>
    <path d="M32 124H76V129H32ZM38 129V138M70 129V138" fill="#a9825c" stroke="#a9825c" stroke-width="3"/>${router(54, 124, 0.95)}
    ${[[88, 9], [106, 14], [126, 19], [184, 24], [204, 28]].map(([x, r]) => wave(x, 108, r, BLUE, 3.500)).join('')}
    ${person(250, 139, 1.350, { top: '#e5b844', bottom: '#c9634e', long: true, hair: '#6b4a35' })}<path d="M238 98A12 13 0 0 1 262 98" stroke="#6d5fa0" stroke-width="3" fill="none"/><rect x="235" y="94" width="6" height="10" rx="3" fill="${PUR}"/><rect x="259" y="94" width="6" height="10" rx="3" fill="${PUR}"/>
    ${person(48, 233, 1.350, { top: '#6a98bd', bottom: '#5a5f70', arm: reach('#6a98bd', 14, -22) })}${remote(80, 202, 0.3, 90)}<path d="M99 202H143" stroke="#d9694f" stroke-width="4" stroke-dasharray="7 5"/><path d="M141 194L155 210M155 194L141 210" stroke="#c9634e" stroke-width="5" stroke-linecap="round"/>
    ${stand(188, 216, 82, 16)}${tv(200, 176, 58, 34)}
    ${tag(56, 76, 'でんぱ', 88, 104, 13)}${tag(272, 73, 'とどく', null, null, 13)}${tag(160, 40, 'かべ', 160, 72, 13)}${tag(114, 170, 'ひかり', 122, 201, 13)}${tag(252, 166, 'とどかない', null, null, 13)}
    ${lb(T(104, 259, 'ひかり ＝ せきがいせん', 12.500))}`);

  const car = (x, y, c, d, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-17 -5Q-17 -11 -10 -12L-6 -19H6L11 -12Q17 -11 17 -5V-3H-17Z" fill="${c}"/><path d="M-17 -6H17V-3H-17Z" fill="${d}"/><path d="M-6 -12.500L-3.500 -17H5L8 -12.500Z" fill="#dcebee"/><circle cx="-9" cy="-3" r="3.800" fill="#33383d"/><circle cx="9" cy="-3" r="3.800" fill="#33383d"/></g>`;
  const CC = [['#6a98bd', '#4f7fa8'], [PUR, '#6d5fa0'], ['#e09d62', '#c47f45'], ['#5f9f7f', '#4a8266'], ['#c9634e', '#a84c39']];
  add('wifi-bands', '320 252', 'ワイファイは2.4ギガヘルツ、5ギガヘルツ、6ギガヘルツのでんぱをつかう。にほんで6ギガヘルツがつかえるようになったのは2022ねん', `
    ${bg(252, '#a9c79a')}${[34, 116, 198].map((y, i) => `<path d="M0 ${y}H320V${y + 40}H0Z" fill="${['#7b868c', '#828d92', '#8a969b'][i]}"/><path d="M0 ${y}H320v3H0ZM0 ${y + 37}H320v3H0Z" fill="#dfe0d4"/><path d="M76 ${y + 20}H320" stroke="#f2ead6" stroke-width="2" stroke-dasharray="14 10"/><path d="M36 ${y + 36}V${y + 14}" stroke="#5d6c75" stroke-width="5"/><rect x="4" y="${y - 4}" width="64" height="28" rx="5" fill="${['#c9634e', '#c08a2e', '#3f8a63'][i]}"/>${lb(T(36, y + 15, ['2.4ギガ', '5ギガ', '6ギガ'][i], 14, WHITE, 'middle', 700))}`).join('')}
    ${rep(6, i => car(94 + i * 40, 52, ...CC[i % 5]))}${rep(6, i => car(92 + i * 40.500, 71, ...CC[(i + 2) % 5]))}
    ${car(120, 144, ...CC[0])}<path d="M148 122V152" stroke="${WHITE}" stroke-width="4"/><path d="M146 126V148" stroke="#c9634e" stroke-width="8" stroke-dasharray="5 4"/>
    <path d="M284 118L290 94H296L302 118Z" fill="#5d6c75"/><path d="M276 76Q282 96 304 92Z" fill="${WHITE}"/><path d="M276 76Q292 78 304 92Q286 90 276 76Z" fill="#b9c6cc"/>${[[268, 88, 5], [260, 92, 9]].map(([x, y, r]) => `<path d="M${x} ${y - r}Q${x - r * 0.7} ${y} ${x} ${y + r}" stroke="#c9634e" stroke-width="2.500" fill="none" stroke-linecap="round"/>`).join('')}
    ${car(196, 226, ...CC[0])}${tree(300, 194, 0.62)}
    ${tag(120, 18, 'こんでる', null, null, 13)}${tag(162, 98, 'レーダーが いたら やすむ', null, null, 12.500)}${tag(158, 180, 'すいている（2022〜）', null, null, 13)}`);

  {
    const truck = (x, w, s, c, d) => `<path d="M${x + w - 4} 146V124H${x + w + 10}Q${x + w + 16} 124 ${x + w + 18} 133L${x + w + 20} 146Z" fill="${c}"/><path d="M${x + w + 3} 128H${x + w + 9}Q${x + w + 12} 128 ${x + w + 14} 136H${x + w + 3}Z" fill="#dcebee"/><rect x="${x}" y="118" width="${w}" height="26" rx="3" fill="${c}"/><rect x="${x}" y="138" width="${w + 20}" height="8" fill="${d}"/>${[14, w + 4].map(a => `<circle cx="${x + a}" cy="148" r="8" fill="#33383d"/><circle cx="${x + a}" cy="148" r="3.500" fill="#b7bdbf"/>`).join('')}${lb(T(x + w / 2, 132.500, s, 11.500, WHITE, 'middle', 700))}`;
    add('wifi-crowded', '320 212', '2.4ギガヘルツのでんぱは、ワイファイもブルートゥースもでんしレンジもつかうので、こみあう', `
      ${bg(212, '#cfe3ea')}${cloud(40, 40, 0.9)}${cloud(286, 34, 0.8)}<path d="M0 118Q70 92 150 108T320 96V150H0Z" fill="#a9c79a"/><path d="M0 134H320V212H0Z" fill="#7b868c"/><path d="M0 134H320V138H0Z" fill="#dfe0d4"/><path d="M4 172H320" stroke="#f2ead6" stroke-width="3" stroke-dasharray="22 14"/>
      <path d="M0 182H320V212H0Z" fill="#c4b594"/><path d="M0 180H320V184H0Z" fill="#dfe0d4"/>
      <rect x="92" y="14" width="136" height="34" rx="6" fill="#3f7a5c"/><path d="M104 48V134M216 48V134" stroke="#5d6c75" stroke-width="4"/>${lb(T(160, 37, '2.4ギガの みち', 16, WHITE, 'middle', 700))}
      ${shadow(160, 157, 156, 5, 0.25)}${router(40, 118, 1.150)}${phones(146, 99, 1.150)}${oven(256, 117, 1)}
      ${truck(5, 74, 'ワイファイ', '#4f7fa8', '#3c6587')}${truck(104, 90, 'ブルートゥース', '#7d6cb0', '#5f5190')}${truck(219, 76, 'でんしレンジ', '#b9683a', '#965026')}
      
      ${lb(T(160, 202, 'みんな おなじ みちを つかうので こみあう', 13.500))}`);
  }

  {
    const lanes = (x0, x1, c, hot) => rep(10, i => `<rect x="${x0}" y="${25 + i * 13}" width="${x1 - x0}" height="11" rx="5.500" fill="${hot && i >= 3 && i <= 6 ? hot : c}"/>`);
    const hop = (x0, w, a) => { const y = i => 30.5 + a[i] * 13; let d = `M${x0} ${y(0)}`; a.forEach((_, i) => { d += `H${x0 + (i + 1) * w}`; if (i < a.length - 1) d += `V${y(i + 1)}`; }); return `<path d="${d}" stroke="#7d6cb0" stroke-width="2" stroke-dasharray="4 3" fill="none"/>${a.map((_, i) => `<rect x="${x0 + i * w + 2}" y="${y(i) - 4.500}" width="${w - 4}" height="9" rx="4.500" fill="#7d6cb0"/><circle cx="${x0 + (i + 1) * w - 7}" cy="${y(i)}" r="2.600" fill="${WHITE}"/>`).join('')}`; };
    add('bt-hopping', '320 206', 'ブルートゥースは、ほそいみちをたくさんよういして、すばやくのりかえながらつうしんする', `
      ${room(206, 162, '#f3e6d6', '#c9a27c')}<path d="M4 142H56V147H4ZM264 142H316V147H264Z" fill="#a9825c"/>
      <rect x="54" y="18" width="212" height="142" rx="10" fill="#dcd6ea"/>${lanes(60, 260, WHITE)}${hop(64, 32, [2, 7, 1, 6, 3, 8])}
      ${phone(28, 108, 1.350)}${phones(291, 118, 1.250)}
      ${lb(T(160, 188, 'ほそい みちを つぎつぎ のりかえる', 15))}`);
    add('bt-afh', '320 226', 'こんでいるみちは、のりかえさきからはずす。ワイファイとなかよくつかうため', `
      ${bg(226, '#bfd3cd')}<path d="M0 178H320V226H0Z" fill="#b98d63"/><path d="M0 172H320V180H0Z" fill="#d8b187"/>
      <rect x="54" y="18" width="212" height="142" rx="10" fill="#d3dbe0"/>${lanes(60, 260, WHITE, '#9cc4e0')}
      ${router(28, 98, 0.9)}<path d="M4 98H52V103H4Z" fill="#a9825c"/>
      ${rep(5, i => `<path d="M${72 + i * 40} 89.500q5 -20 10 0t10 0t10 0" stroke="${BLUE}" stroke-width="4" fill="none" stroke-linecap="round"/>`)}
      ${hop(64, 38.400, [1, 8, 2, 7, 1])}
      ${phone(28, 146, 0.980)}<path d="M276 120Q276 112 284 112H306Q314 112 314 120V168Q314 174 308 174H282Q276 174 276 168Z" fill="${PUR}"/><circle cx="295" cy="152" r="13" fill="#4a5056"/><circle cx="295" cy="152" r="5" fill="#b7bdbf"/><circle cx="295" cy="126" r="7" fill="#4a5056"/>
      ${tag(160, 87, 'ワイファイで こんでいる', null, null, 12)}${lb(T(160, 208, 'こんでいる ところを よけて のりかえる', 14.500))}`);
    // 1メガヘルツ = 3.5
    add('bt-channels', '320 256', 'むかしからのブルートゥースは1メガヘルツはばのみちが79ほん、しょうでんりょくのブルートゥースは2メガヘルツはばが40ほん。ワイファイの1ぽんは20メガヘルツはば', `
      ${bg(256, '#dcc7a3')}${[0, 1, 2].map(i => `<path d="M0 ${76 + i * 80}H320V${86 + i * 80}H0Z" fill="#a9825c"/><path d="M0 ${76 + i * 80}H320v4H0Z" fill="#c9a27c"/><path d="M0 ${86 + i * 80}H320v5H0Z" fill="#c4ab84"/><rect x="13" y="${38 + i * 80}" width="294" height="38" rx="4" fill="${NAVY}"/>`).join('')}
      <path d="${rep(79, i => `M${21 + i * 3.5} 44h2.500v26h-2.500z`)}" fill="#b3a6df"/><path d="${rep(40, i => `M${20.500 + i * 7} 124h6v26h-6z`)}" fill="#b3a6df"/><path d="M20.500 204h70v26h-70z" fill="#7fb8e0"/><path d="M20.500 204h70v7h-70z" fill="#b5dbf0"/>
      ${tag(92, 22, 'ブルートゥース（79ほん）', null, null, 12)}${tag(242, 22, '1メガヘルツはば', null, null, 12)}
      ${tag(94, 104, 'しょうでんりょく（40ぽん）', null, null, 11.500)}${tag(248, 104, '2メガヘルツはば', null, null, 12)}
      ${tag(72, 184, 'ワイファイの 1ぽん', null, null, 12)}${tag(224, 184, '20メガヘルツはば', null, null, 12)}`);
  }

  add('ir-pattern', '320 220', 'リモコンはせきがいせんをきまったパターンでてんめつさせて、ボタンのしんごうをおくる', `
    ${room(220, 166, '#dfe9dc', '#c9a27c')}<path d="M0 150Q0 138 14 138H66Q80 138 80 152V206H0Z" fill="#6a98bd"/><path d="M0 172H88V210H0Z" fill="#8db3cf"/>
    ${shadow(268, 200, 52)}${stand(224, 158, 92, 40)}${tv(226, 84, 86, 68)}<circle cx="269" cy="114" r="15" fill="${WHITE}"/><circle cx="269" cy="114" r="10" fill="#e5b844"/>
    <path d="M0 122L36 112L44 134L0 148Z" fill="#e5b844"/>${remote(56, 118, 0.880, 82, 1)}<path d="M34 118Q36 106 48 107L58 113Q64 118 58 121L48 122Q50 132 42 136Q32 134 34 118Z" fill="#f3cfae"/>
    <path d="M112 100L262 142V152L112 122Z" fill="${RED}" opacity=".22"/>
    ${[[0, 24], [34, 10], [84, 10], [104, 24]].map(([a, w]) => `<path transform="translate(113 108) rotate(15) scale(.85 1)" d="M${a} -9H${a + w}V9H${a}Z" fill="#e0694e"/>`).join('')}
    ${tag(160, 30, 'ついたり きえたりの ならびで つたえる', 145, 117, 12.500)}${tag(236, 62, 'どの ボタンかが わかる', null, null, 12)}${tag(80, 184, 'おした ボタン', 65.500, 116.500, 12)}`);

  add('ir-carrier', '320 270', 'ひかりをさらに38キロヘルツくらいでこまかくてんめつさせ、テレビはそのはやさのひかりだけをききわける', `
    ${room(270, 122, '#e9dcc8', '#c9a27c')}<path d="M150 0V22" stroke="#5d6c75" stroke-width="2.500"/>${bulb(150, 26, 0.95)}
    ${stand(222, 112, 92, 24)}${tv(228, 48, 80, 58)}
    ${shadow(40, 138, 24)}${person(40, 138, 1.900, { top: '#6a98bd', bottom: '#5a5f70', arm: reach('#6a98bd', 15, -21) })}${remote(83, 100, 0.360, 90)}
    <path d="M106 102H264" stroke="#e0694e" stroke-width="7" stroke-dasharray="2 4"/>
    <path d="M172 48q9 -7 18 0t18 0M64 74q8 -7 16 0t16 0" stroke="#e5b844" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${strip(146, 90)}<path d="M16 178H304M16 224H304" stroke="#7a86a0" stroke-width="2"/>
    <path d="M160 156H292V178H160Z" fill="${RED}"/><path d="M160 156H292V161H160Z" fill="#ffc0ae"/><path d="${rep(22, i => `M${160 + i * 6} 202h3v22h-3z`)}" fill="${RED}"/>
    <path d="M160 180L160 200M292 180L292 200" stroke="#ffc0ae" stroke-width="1.500" stroke-dasharray="3 3"/>
    ${lb(T(18, 171, 'しんごうの オン', 13, WHITE, 'start') + T(18, 204, 'じっさいは', 13, WHITE, 'start') + T(18, 219, 'こまかく ピカピカ', 13, WHITE, 'start'))}
    ${tag(224, 190, 'やく 38キロヘルツ', null, null, 12)}${tag(196, 20, 'でんきゅう', null, null, 12)}${tag(48, 26, 'からだ', 42, 60, 12)}
    ${lb(T(160, 257, 'でんきゅうや からだの せきがいせんと くべつ', 13.500))}`);

  add('ir-oneway', '320 226', 'せきがいせんはいっぽうつうこう。リモコンはとどいたかどうかわからないので、おなじしんごうをくりかえしおくることがある', `
    ${room(226, 160, '#8296a6', '#8a6f5a')}${shadow(272, 188, 46)}${stand(230, 150, 84, 38)}${tv(230, 86, 84, 58, '#cfe3ea')}
    ${shadow(42, 196, 30)}${person(42, 196, 2.500, { top: '#c9634e', bottom: '#4f6f8c', hair: '#3f3029', mouth: 'M-1.500 -27L1.500 -27', arm: reach('#c9634e', 15, -23.500) })}${remote(92, 137, 0.420, 90)}
    ${[122, 158, 194].map(x => `<path d="M${x} 126h10v22h-10zM${x + 13} 126h3v22h-3zM${x + 19} 126h3v22h-3z" fill="${RED}"/>`).join('')}<path d="M122 160H214" stroke="#ffc0ae" stroke-width="4"/><path d="M212 153L224 160L212 167Z" fill="#ffc0ae"/>
    ${think(98, 58, 148, 32, [[60, 80, 5], [54, 89, 3]])}${lb(T(98, 62.500, 'とどいたか わからない', 13))}
    ${tag(168, 108, 'おなじ しんごう', null, null, 12)}${lb(T(160, 215, 'おなじ しんごうを くりかえす', 15, WHITE))}`);

  const books = (x, y, a) => a.map(([w, h, c]) => { const s = `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="1.500" fill="${c}"/><path d="M${x} ${y - h + 6}h${w}v3h-${w}z" fill="${WHITE}" opacity=".5"/>`; x += w + 1; return s; }).join('');
  add('wf-look-place', '320 240', 'みてみよう：ルーターはたなのかげでもつながるが、テレビのまどはいつもへやからみえるまえのふちにある', `
    ${room(240, 184, '#f3e6d6', '#c9a27c')}${shadow(62, 206, 60)}
    <path d="M8 40H118V204H8Z" fill="#8a6449"/><path d="M14 46H112V98H14ZM14 104H112V152H14ZM14 158H112V198H14Z" fill="#6b4a35"/><path d="M8 40H118V46H8ZM14 98H112V104H14ZM14 152H112V158H14Z" fill="#b0835a"/>
    ${books(18, 98, [[10, 38, '#c9634e'], [12, 42, '#6a98bd'], [9, 34, '#e5b844'], [11, 40, '#5f9f7f']])}${plant(92, 98)}
    <g opacity=".92">${router(68, 152, 1)}</g>${books(16, 152, [[11, 40, '#5f9f7f'], [12, 36, '#c9634e'], [9, 41, '#e0c08a']])}${books(84, 152, [[12, 38, '#6a98bd'], [12, 41, '#e09d62']])}
    <rect x="20" y="172" width="40" height="26" rx="3" fill="#d8bd97"/><rect x="66" y="172" width="40" height="26" rx="3" fill="#c9a27c"/>
    ${[[124, 10], [136, 16], [148, 22]].map(([x, r]) => wave(x, 130, r, BLUE, 3.500)).join('')}
    ${shadow(248, 212, 70)}${stand(182, 164, 134, 44)}${tv(188, 72, 122, 84)}<circle cx="249" cy="152" r="14" fill="none" stroke="#e5b844" stroke-width="4"/>
    ${shadow(156, 232, 22)}${person(156, 232, 1.500, { top: '#5f9f7f', bottom: '#5a5f70' })}
    ${tag(86, 22, 'たなの かげでも つながる', null, null, 12)}${tag(62, 222, 'ルーター', 66, 144, 12.500)}${tag(248, 50, 'まどは まえに', null, null, 13)}${tag(250, 194, 'うけとる まど', 249, 152, 12.500)}`);

  add('wf-look-24', '320 236', 'みてみよう：でんしレンジ、ルーター、ブルートゥースのイヤホンは、おなじ2.4ギガをつかうなかま。どれくらいちかくにあるかみる', `
    ${room(236, 168, '#dfe9dc', '#d8bd97')}<path d="M0 0H118V168H0Z" fill="#bcd0d4"/><path d="M0 30H118M0 60H118M0 90H118M30 0V30M90 0V30M60 30V60M30 60V90M90 60V90" stroke="#d3e1e3" stroke-width="2"/>
    <path d="M0 122H112V194H0Z" fill="#e9dcc8"/><path d="M0 116H116V124H0Z" fill="#8a7a69"/><path d="M54 128V190" stroke="#c9b79a" stroke-width="2"/><circle cx="47" cy="144" r="2.500" fill="#8a7a69"/><circle cx="61" cy="144" r="2.500" fill="#8a7a69"/>${oven(54, 115, 1.150)}
    <path d="M132 124H196V130H132ZM138 130V194M190 130V194M138 164H190" fill="#a9825c" stroke="#a9825c" stroke-width="4"/>${router(164, 123, 1.100)}
    ${shadow(262, 200, 40)}<path d="M216 150Q216 118 236 118H290Q310 118 310 150V196H216Z" fill="#c97f6a"/><path d="M222 162H304V196H222Z" fill="#dd9a86"/>
    <g transform="translate(0 0)">${person(262, 198, 2.250, { top: '#e5b844', bottom: '#4f6f8c' })}</g><path d="M241.500 128a4 4 0 0 1 4 4q0 3 -2 3v6h-3v-6q-3 0 -3 -3a4 4 0 0 1 4 -4zM282.500 128a4 4 0 0 0 -4 4q0 3 2 3v6h3v-6q3 0 3 -3a4 4 0 0 0 -4 -4z" fill="${WHITE}"/>
    ${wave(100, 78, 9)}${wave(110, 78, 14)}
    <path d="M54 210H262" stroke="#8a6449" stroke-width="2.500" stroke-dasharray="6 5"/>${[54, 164, 262].map(x => `<circle cx="${x}" cy="210" r="4.500" fill="#c9634e"/>`).join('')}
    ${tag(56, 48, 'でんしレンジ', 60, 74, 12.500)}${tag(164, 62, 'ルーター', 168, 112, 12.500)}${tag(270, 82, 'イヤホン', 283, 132, 12.500)}
    ${tag(210, 24, 'おなじ 2.4ギガ', null, null, 14)}${lb(T(160, 230, 'どれくらい ちかい？', 14.500))}`);

  // ================ ひかりの あいず（NEC方式） ================
  add('rc-carrier-zoom', '320 250', 'ひかっているところをかくだいすると、1びょうに3まん8000かいのこまかいてんめつでできている', `
    ${bg(250, '#d3b58c')}<path d="M0 100H320M0 196H320" stroke="#c4a478" stroke-width="2"/>
    ${strip(22, 48)}${pulse(66, 34, 26, 14, [9, 4.5, 0.56, 1.69, 0.56, 0.56, 0.56])}${remote(32, 47, 0.440, 90)}
    <path d="M94 34H120V60H94Z" fill="#ffd0c4"/><path d="M94 60L62 118M120 60L250 118" stroke="#fbe3a0" stroke-width="2.500"/>
    <path d="M262 200L302 238" stroke="#2a2924" stroke-width="18" stroke-linecap="round" opacity=".15"/><path d="M252 192L298 232" stroke="#8a6449" stroke-width="16" stroke-linecap="round"/><path d="M254 188L298 226" stroke="#b0835a" stroke-width="5" stroke-linecap="round"/>
    <rect x="34" y="96" width="236" height="104" rx="50" fill="#8d9ca4"/><rect x="40" y="102" width="224" height="92" rx="45" fill="${NAVY}"/>
    <path d="${rep(9, i => `M${61 + i * 22} 122h7.300v52h-7.300z`)}" fill="${RED}"/><path d="M56 174H250" stroke="#7a86a0" stroke-width="2"/><path d="M62 116Q70 108 84 107H140" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".45"/>
    ${tag(238, 84, 'かくだい', null, null, 13)}
    ${lb(T(128, 220, 'こまかく', 13.500) + T(128, 239, '1びょうに 3まん8000かい', 15, '', 'middle', 700))}`);

  add('rc-noise-sources', '320 250', 'リモコンのじゃまになるのは、ずっとひかるにっこうやでんきゅうと、こまかくちらつくインバーターのけいこうとう', `
    ${bg(250, '#e6d9c4')}<path d="M0 0H320V10H0Z" fill="#cfbfa3"/>
    <rect x="12" y="30" width="78" height="86" rx="3" fill="${WHITE}"/><rect x="17" y="35" width="68" height="76" fill="#bfe0ee"/><circle cx="50" cy="66" r="24" fill="#f2cf6b" opacity=".35"/><circle cx="50" cy="66" r="15" fill="#f2cf6b"/><path d="M17 111V100Q50 90 85 101V111Z" fill="#8fb583"/>
    <path d="M136 10V48" stroke="#5d6c75" stroke-width="3"/>${bulb(136, 54, 1.350)}
    <path d="M192 10H312V24H192Z" fill="#c9d2d6"/><path d="M184 24H320L312 32H192Z" fill="#aebac0"/><path d="M196 36H308V52H196Z" fill="#fff6d0" opacity=".5"/><rect x="194" y="34" width="116" height="12" rx="6" fill="#fffef2"/><path d="M190 34h10v12h-10zM304 34h10v12h-10z" fill="#8d9ca4"/>
    ${rep(5, i => `<path d="M${212 + i * 20} 58v14M${212 + i * 20} 80v14" stroke="${PUR}" stroke-width="4" stroke-linecap="round"/>`)}
    ${strip(140, 48)}<path d="M178 140H184V188H178Z" fill="#e6d9c4"/><path d="M12 152H168V178H12Z" fill="#f0c95a"/><path d="M12 152H168V158H12Z" fill="#fbe3a0"/><path d="${rep(9, i => `M${196 + i * 13} 152h6.500v26h-6.500z`)}" fill="#b3a6df"/>
    ${tag(51, 126, 'おひさま', null, null, 12.500)}${tag(136, 126, 'でんきゅう', null, null, 12.500)}${tag(252, 118, 'けいこうとう', null, null, 12.500)}
    ${tag(90, 203, 'ずっと ひかる', null, null, 13)}${tag(249, 203, 'こまかく ちらつく', null, null, 13)}
    ${lb(T(160, 238, 'ちらつきは あいずに にて まちがえやすい', 13.500))}`);

  add('rc-agc', '320 230', 'うけとるぶひんは、ちがうちらつきがつづくと、かんどをじどうでさげる', `
    ${bg(230, '#d6dfe0')}<path d="M0 176H320V230H0Z" fill="#4d9270"/><path d="M0 176H320V182H0Z" fill="#6bab8a"/>
    <path d="M6 20H128V32H6Z" fill="#c9d2d6"/><rect x="10" y="32" width="114" height="11" rx="5.500" fill="#fffef2"/>
    <rect x="8" y="98" width="140" height="34" rx="4" fill="${NAVY}"/><path d="${rep(15, i => `M${15 + i * 9} 103h4.500v24h-4.500z`)}" fill="#b3a6df"/>${[40, 67, 94].map(x => arrow(x, 62, 180, 9, PUR, 5)).join('')}
    <path d="M150 105H164V98L178 115L164 132V125H150Z" fill="${PUR}"/>
    <path d="M214 160V192M246 160V192M278 160V192" stroke="#aeb8bc" stroke-width="7"/>${[214, 246, 278].map(x => `<ellipse cx="${x}" cy="193" rx="10" ry="4.500" fill="#cdd5d8"/>`).join('')}
    <path d="M304 58L314 66V160L304 166Z" fill="#1f2326"/><rect x="184" y="54" width="122" height="112" rx="9" fill="#33383d"/><path d="M193 54H297Q306 54 306 63H184Q184 54 193 54Z" fill="#50585f"/>
    <path d="M205 130A40 40 0 0 1 285 130Z" fill="#f4ead2"/><path d="M210 130A35 35 0 0 1 220.300 105.300" stroke="#5f9f7f" stroke-width="7" fill="none"/><path d="M220.300 105.300A35 35 0 0 1 269.700 105.300" stroke="#e5b844" stroke-width="7" fill="none"/><path d="M269.700 105.300A35 35 0 0 1 280 130" stroke="#c9634e" stroke-width="7" fill="none"/>
    <path d="M245 130L264 100" stroke="#b9b09c" stroke-width="3" stroke-dasharray="3 3"/><path d="M245 130L217 116" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="245" cy="130" r="6" fill="${INK}"/><path d="M262 90Q244 76 224 87" stroke="#ffc0ae" stroke-width="4" fill="none"/><path d="M228 78L215 93L233 95Z" fill="#ffc0ae"/>
    ${tag(74, 82, 'ちらつきが つづく', null, null, 13)}${tag(245, 34, 'かんどを さげる', 236, 82, 13)}
    ${lb(T(160, 218, 'じぶんで ちょうせつ（エージーシー）', 14.500, WHITE, 'middle', 700))}`);

  // 1ミリびょう = 16
  add('rc-leader', '320 240', 'リーダー：9ミリびょうひかって、4.5ミリびょうやすむ。「これからおくるよ」のあいず', `
    ${room(240, 112, '#cfdfe0', '#d8bd97')}${stand(224, 98, 90, 26)}${tv(232, 36, 74, 56)}
    ${shadow(46, 128, 24)}${person(46, 128, 1.950, { top: '#e5b844', bottom: '#c9634e', long: true, hair: '#6b4a35', arm: reach('#e5b844', 15, -21) })}${remote(90, 87, 0.360, 90)}<path d="M112 87H262" stroke="#d9694f" stroke-width="4" stroke-dasharray="58 28 5 11 5 5 5 200"/>
    ${strip(136, 50)}${pulse(16, 148, 28, 16, [9])}<path d="M16 148h144v7h-144z" fill="#ffc0ae"/>${pulse(232, 148, 28, 16, [0.56, 1.69, 0.56, 0.56, 0.56], '#8fc4ea')}
    ${span(16, 160, 197)}${span(161.500, 231, 197)}
    ${lb(T(88, 170, 'ひかる', 15, '', 'middle', 700) + T(196, 168, 'やすむ', 15, WHITE, 'middle', 700))}${tag(88, 218, '9ミリびょう', null, null, 13)}${tag(202, 218, '4.5ミリびょう', null, null, 13)}
    ${lb(`<path d="M88 44L72 62L104 46Z" fill="${WHITE}"/><rect x="76" y="14" width="140" height="34" rx="16" fill="${WHITE}"/>${T(146, 36, 'これから おくるよ', 14.500, '', 'middle', 700)}`)}`);

  // 1ミリびょう = 60
  {
    const row = (y, n, gap, c) => { const a = 98, b = a + 33.6, e = b + gap * 60; return `<rect x="84" y="${y}" width="230" height="56" rx="6" fill="${NAVY}"/><path d="M${a} ${y + 14}h33.600v30h-33.600z" fill="${RED}"/><path d="M${a} ${y + 14}h33.600v7h-33.600z" fill="#ffc0ae"/><path d="M${e.toFixed(1)} ${y + 14}h33.600v30h-33.600z" fill="${RED}" opacity=".45"/><path d="M${b + 3} ${y + 36}H${(e - 3).toFixed(1)}" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`; };
    add('rc-bit01', '320 244', 'ひかるながさはおなじ。あとのやすみがみじかいと0、ながいと1', `
      ${bg(244, '#c3cfd8')}<path d="M0 206H320V244H0Z" fill="#c9a27c"/><path d="M0 100H320V106H0Z" fill="#a9825c"/><path d="M0 200H320V208H0Z" fill="#a9825c"/>
      ${row(40, 0, 0.56, '#8fc4ea')}${row(134, 1, 1.69, '#f0c95a')}
      ${person(42, 101, 1.300, { top: '#6a98bd', bottom: '#5a5f70' })}${person(42, 201, 1.300, { top: '#e5b844', bottom: '#c9634e', long: true, hair: '#6b4a35' })}
      <rect x="28" y="74" width="28" height="26" rx="4" fill="#3f6f98"/><rect x="30" y="76" width="24" height="22" rx="3" fill="${WHITE}"/><rect x="28" y="174" width="28" height="26" rx="4" fill="#a87f22"/><rect x="30" y="176" width="24" height="22" rx="3" fill="${WHITE}"/>
      ${lb(T(42, 94, '0', 21, '', 'middle', 700) + T(42, 194, '1', 21, '', 'middle', 700))}
      <path d="M98 114V124M131.600 114V124M98 119H131.600" stroke="${INK}" stroke-width="2"/>
      ${tag(214, 24, 'やすみ みじかい', 148, 73, 13)}${tag(264, 119, 'やすみ ながい', 214, 167, 13)}
      ${lb(T(160, 230, 'ひかる ながさは おなじ', 15, '', 'middle', 700))}`);
  }

  add('rc-custom-code', '320 236', 'さいしょの16けたはメーカーをみわけるばんごう（カスタムコード）', `
    ${room(236, 122, '#e9dcc8', '#b98d63')}${shadow(250, 138, 56)}${stand(196, 108, 112, 28)}${tv(206, 30, 92, 72)}
    <circle cx="252" cy="62" r="17" fill="${WHITE}"/><path d="M252 73V62" stroke="#4a8266" stroke-width="3"/><path d="M252 65Q240 64 241 53Q252 53 252 65ZM252 65Q264 64 263 53Q252 53 252 65Z" fill="#5f9f7f"/>
    ${shadow(40, 140, 24)}${person(40, 140, 2, { top: '#5f9f7f', bottom: '#5a5f70', arm: reach('#5f9f7f', 15, -21) })}${remote(85, 98, 0.380, 90)}<path d="M108 98H246" stroke="#d9694f" stroke-width="4" stroke-dasharray="24 12 4 5"/>
    ${strip(150, 46)}${[...'1000111101110000'].map((d, i) => card(17 + i * 18, 160, d, '#8fc4ea', 16, 26)).join('')}
    ${tag(130, 30, 'カスタムコード', null, null, 14.500)}<path d="M20 200v5H300v-5" stroke="#5a3f2a" stroke-width="2" fill="none"/>
    ${lb(T(160, 225, 'メーカーを みわける 16けた', 15.500, '', 'middle', 700))}`);

  add('rc-data-inverse', '320 240', 'ボタンのばんごう8けたと、それをぜんぶひっくりかえした8けたをおくる。あわなければまちがいにきづける', `
    ${room(240, 200, '#b9cbbf', '#c9a27c')}<rect x="8" y="14" width="236" height="160" rx="5" fill="#8d9ca4"/><rect x="13" y="19" width="226" height="150" rx="2" fill="#f4f3ea"/><path d="M13 19H110L60 169H13Z" fill="${WHITE}"/><path d="M60 174H200V180H60Z" fill="#76838a"/>
    ${[...'00010010'].map((d, i) => { const x = 23 + i * 26.4; return card(x, 50, d, '#f0c95a', 21, 28) + card(x, 102, d === '0' ? '1' : '0', '#f0a870', 21, 28) + `<path d="M${(x + 10.500).toFixed(1)} 82v12m-3.500 -4l3.500 4l3.500 -4" stroke="#8a7a69" stroke-width="2" fill="none"/>`; }).join('')}
    ${shadow(280, 226, 28)}${person(280, 226, 2.300, { top: '#c9634e', bottom: '#4f6f8c', arm: reach('#c9634e', -15, -24) })}
    ${lb(T(126, 40, 'ボタンの ばんごう', 13.500) + T(126, 152, 'ひっくりかえした もの', 13.500))}${tag(122, 196, '0と1が ぜんぶ ぎゃく なら ただしい', null, null, 12)}`);

  // 1ミリびょう = 1.28。108 → 138.24
  {
    const k = 1.28, x = i => 14 + i * 108 * k, r = i => pulse(+x(i).toFixed(2), 142, 30, k, [9, 2.25, 0.56]);
    const full = []; for (const b of '00100000110111110100100010110111') full.push(0.56, b === '1' ? 1.69 : 0.565);
    add('rc-repeat', '320 244', 'おしっぱなしにすると、108ミリびょうごとに「まだおしているよ」のみじかいあいずをおくる', `
      ${bg(244, '#c9d8cf')}<path d="M0 106H320V244H0Z" fill="#d8bd97"/><path d="M0 102H320V108H0Z" fill="#b99b76"/>
      ${shadow(112, 101, 100, 5, 0.2)}<path d="M20 68Q20 60 28 60H206Q214 60 214 68V92Q214 101 206 101H28Q20 101 20 92Z" fill="#4a5056"/><path d="M20 88H214V92Q214 101 206 101H28Q20 101 20 92Z" fill="#33383d"/><path d="M214 72H220V90H214Z" fill="${RED}"/>
      ${[44, 78, 146, 180].map(a => `<path d="M${a - 11} 60Q${a - 11} 53 ${a - 6} 53H${a + 6}Q${a + 11} 53 ${a + 11} 60Z" fill="#dfe5e7"/>`).join('')}<path d="M100 60Q100 58 104 58H120Q124 58 124 60Z" fill="#e5b844"/>
      <path d="M30 0H78L122 34Q128 44 122 53Q114 60 104 55L62 26L30 30Z" fill="#f3cfae"/><path d="M30 14L62 26L104 55Q98 56 92 52L58 32L30 32Z" fill="#dfb08e"/><path d="M112 32L122 40Q125 47 120 52Q111 48 108 40Z" fill="#f9e3d6"/>
      ${wave(230, 81, 7, '#d9694f', 3.500)}${wave(240, 81, 11, '#d9694f', 3.500)}${wave(250, 81, 15, '#d9694f', 3.500)}
      ${strip(130, 50)}${r(0).replace(/M[^M]*$/, m => m)}${pulse(+(x(0) + 13.5 * k).toFixed(2), 142, 30, k, [...full, 0.56], '#8fc4ea')}${r(1)}${r(2)}
      ${[0, 1].map(i => span(+(x(i) + 1).toFixed(1), +(x(i + 1) - 1).toFixed(1), 190)).join('')}
      ${tag(214, 22, 'おしっぱなし', 126, 47, 13)}${tag(60, 117, 'あいず ぜんぶ', null, null, 12.500)}${tag(232, 117, 'まだ おしてるよ', null, null, 12.500)}
      ${lb(T(83, 212, '108ミリびょう', 14, '', 'middle', 700) + T(221, 212, '108ミリびょう', 14, '', 'middle', 700) + T(160, 234, 'みじかい あいずを くりかえす', 12.500))}`);
  }

  // 1ミリびょう = 4.2
  {
    const k = 4.2, a = 18, b = a + 13.5 * k, c = b + 18 * k, d = c + 36 * k, seg = (n, off) => Array.from({ length: n * 2 }, (_, i) => i % 2 ? off : 0.56);
    add('rc-total-time', '320 246', 'リーダー13.5ミリびょう、0が16けた、1が16けたで、ぜんぶで67.5ミリびょう', `
      ${bg(246, '#dcc7a3')}<path d="M0 92H320V246H0Z" fill="#c9a27c"/><path d="M0 88H320V95H0Z" fill="#e6c79e"/>
      ${shadow(62, 92, 38, 5)}<path d="M55 6H69V18H55Z" fill="#8d9ca4"/><rect x="50" y="2" width="24" height="8" rx="3" fill="#c9634e"/><circle cx="62" cy="53" r="38" fill="#8d9ca4"/><circle cx="62" cy="53" r="32" fill="${WHITE}"/><path d="M62 53V25A28 28 0 0 1 86 67Z" fill="${RED}" opacity=".45"/><path d="M62 25v5M62 76v5M34 53h5M85 53h5" stroke="#5d6c75" stroke-width="2.500"/><path d="M62 53L82 65" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cx="62" cy="53" r="3.500" fill="${INK}"/>
      ${strip(110, 52)}<path d="M${a} 122h${9 * k}v28h${-9 * k}z" fill="${RED}"/><path d="M${a} 122h${9 * k}v7h${-9 * k}z" fill="#ffc0ae"/>${pulse(b, 122, 28, k, seg(16, 0.565), '#8fc4ea')}${pulse(c, 122, 28, k, seg(16, 1.69), '#f0c95a')}
      ${span(a, b - 1.5, 173)}${span(b + 0.5, c - 1, 173)}${span(c + 1, +d.toFixed(1), 173)}
      ${lb(T((a + b) / 2, 194, 'リーダー', 12) + T((a + b) / 2, 210, '13.5ミリ', 12.500, '', 'middle', 700) + T(((b + c) / 2).toFixed(1), 194, '0が', 12) + T(((b + c) / 2).toFixed(1), 210, '16けた', 14, '', 'middle', 700) + T(((c + d) / 2).toFixed(1), 194, '1が', 12) + T(((c + d) / 2).toFixed(1), 210, '16けた', 14, '', 'middle', 700))}
      ${tag(206, 34, 'ぜんぶで', null, null, 13)}${lb(T(206, 70, '67.5ミリびょう', 22, '', 'middle', 700) + T(160, 235, 'どの ボタンでも おなじ ながさ', 14))}`);
  }
})();
