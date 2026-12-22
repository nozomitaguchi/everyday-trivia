// きのこの絵（mrb- きほん、mrs- ほうし、mrg- そだてかた、mrd- どく・やくそく、mrh- れきし、mrw- ことば）。部品は figures-kit2.js。
// 色の約束：シイタケの かさ＝ちゃいろ、じく・ひだ＝うすい きいろ、きんし＝しろ（うすちゃの ふち）、ほうし＝だいだいの つぶ、き・まるた＝こい ちゃいろ、みず＝みずいろ、「だめ」＝あかい ばつ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, drop, dot, star, ng, ok, chip, bar, say, flow, sun } = window.AHA_KIT2;
  const CAP = '#a9764a', CAPD = '#7f5636', STEM = '#f3e8cf', EDGE = '#c9b48f', LOG = '#8a6546', LOGL = '#d9bd94', SOIL = '#cbb293', HY = '#fffdf5';
  const range = n => [...Array(n).keys()];
  // きのこ（じくの ねもとが x,y）。o.cap かさの いろ、o.stem じくの いろ、o.dots しろい てんてん
  const shr = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-8 0Q-6 -20 -7 -38H7Q6 -20 8 0Q0 4 -8 0Z" style="fill:${o.stem || STEM};stroke:${o.edge || EDGE};stroke-width:1.5"/>
      <path d="M-34 -36Q0 -26 34 -36Q18 -44 0 -44Q-18 -44 -34 -36Z" style="fill:${o.stem || STEM};stroke:${o.edge || EDGE};stroke-width:1.5"/>
      <path d="M-36 -36Q-36 -70 0 -72Q36 -70 36 -36Q18 -45 0 -45Q-18 -45 -36 -36Z" style="fill:${o.cap || CAP};stroke:${o.capD || CAPD};stroke-width:1.5"/>
      ${o.dots ? [[-20, -52], [-4, -62], [12, -53], [24, -46], [-8, -50]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3.2" style="fill:#ffffff"/>`).join('') : ''}</g>`;
  // うらがわ（まるい かさと ひだ）
  const under = (x, y, r = 40) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${STEM};stroke:${CAP};stroke-width:5"/>${range(28).map(i => { const a = i * Math.PI / 14, c = Math.cos(a), n = Math.sin(a); return `<path d="M${x + r * 0.24 * c} ${y + r * 0.24 * n}L${x + r * 0.92 * c} ${y + r * 0.92 * n}" style="stroke:${EDGE};stroke-width:1.6"/>`; }).join('')}<circle cx="${x}" cy="${y}" r="${r * 0.22}" style="fill:#ffffff;stroke:${EDGE};stroke-width:1.5"/>`;
  // きんし（x,y から したへ ひろがる いと）
  const hyph = (x, y, s = 1, col = HY) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0Q-10 14 -30 16T-62 30M0 0Q-4 20 -20 30T-34 48M0 0Q4 20 0 36T8 54M0 0Q12 16 28 24T46 46M0 0Q16 8 36 10T66 26M-30 16Q-36 26 -50 40M28 24Q40 26 58 40M-20 30Q-14 40 -16 52" style="fill:none;stroke:${col};stroke-width:2.4;stroke-linecap:round"/></g>`;
  const ground = (y = 110, h = 62) => `<rect x="10" y="${y}" width="300" height="${h}" rx="8" style="fill:${SOIL}"/>`;
  // よこむきの まるた
  const log = (x, y, w = 150, h = 34) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" style="fill:${LOG}"/><ellipse cx="${x + w}" cy="${y + h / 2}" rx="${h * 0.28}" ry="${h / 2}" style="fill:${LOGL};stroke:${LOG};stroke-width:2"/><ellipse cx="${x + w}" cy="${y + h / 2}" rx="${h * 0.13}" ry="${h * 0.25}" style="fill:none;stroke:${LOG};stroke-width:1.5"/>`;
  const tree = (x, y, s = 1, col = C.green) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 0L-5 -40H5L6 0Z" style="fill:${LOG}"/><circle cx="0" cy="-58" r="28" style="fill:${col}"/></g>`;
  const pine = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-30" width="10" height="30" style="fill:${LOG}"/><path d="M0 -104L26 -60H12L32 -28H-32L-12 -60H-26Z" style="fill:${C.green}"/></g>`;
  const spores = (pts, r = 3, col = C.orange) => pts.map(([a, b]) => dot(a, b, r, col)).join('');
  // きんしょう（おがこの かたまり）
  const block = (x, y, w = 56, h = 46) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${LOGL};stroke:${LOG};stroke-width:1.5"/>${range(10).map(i => dot(x + 8 + (i * 17) % (w - 14), y + 9 + (i * 13) % (h - 16), 1.8, LOG)).join('')}`;
  const book = (x, y, s = 1, label = '') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-32" y="-40" width="64" height="80" rx="4" style="fill:${C.waterL};stroke:${C.blue};stroke-width:2"/><path d="M-25 -40V40" style="stroke:${C.blue};stroke-width:2"/>${label ? T(4, 5, label, 'tx-s') : ''}</g>`;
  const enoki = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${range(7).map(i => `<path d="M${-6 + i * 2} 0Q${-12 + i * 4} -24 ${-18 + i * 6} ${-46 - (i % 3) * 5}" style="fill:none;stroke:${EDGE};stroke-width:3"/><circle cx="${-18 + i * 6}" cy="${-47 - (i % 3) * 5}" r="4" style="fill:${STEM};stroke:${EDGE};stroke-width:1.2"/>`).join('')}</g>`;
  const fire = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0Q-26 -34 -18 -46Q-10 -34 -10 -14Q-8 -50 2 -62Q10 -48 6 -14Q12 -34 22 -42Q26 -24 20 0Z" style="fill:${C.red}"/></g>`;
  const RCAP = { cap: C.red, capD: '#9c4a39', dots: true }, WCAP = { cap: '#fbfaf5', capD: '#b9b39f', stem: '#fbfaf5', edge: '#b9b39f' }, PCAP = { cap: '#7d6272', capD: '#5b4654' };

  // ---------- きほん ----------
  F['mushroom-basics'] = { alt: 'つちの うえに きのこが でて いて、つちの なかには しろい いと「きんし」が ひろがって いる',
    svg: `${ground(112, 64)}${shr(112, 114, 1.1)}${shr(182, 114, 0.75)}${shr(232, 114, 0.5)}${hyph(112, 114, 1)}${hyph(186, 114, 0.95)}${hyph(238, 114, 0.8)}${cap('つちの なかの いとから でて くる')}` };
  F['mrb-hyphae'] = { alt: 'きのこを おおきくして みると、ほそい いと「きんし」が ぎっしり あつまって いる',
    svg: `${shr(80, 150, 1.4)}<circle cx="80" cy="112" r="12" style="fill:none;stroke:${C.gray};stroke-width:2.5"/>${L('M92 108L172 60M92 118L172 142')}<circle cx="222" cy="100" r="58" style="fill:#e8d6b4;stroke:${C.gray};stroke-width:2.5"/>${range(8).map(i => `<path d="M${182 + i * 11} ${62 + Math.abs(i - 3.5) * 5}Q${190 + i * 9} 100 ${180 + i * 12} ${138 - Math.abs(i - 3.5) * 5}" style="fill:none;stroke:${HY};stroke-width:4.5;stroke-linecap:round"/>`).join('')}${cap('ぜんぶ ほそい いとで できて いる')}` };
  F['mrb-notplant'] = { alt: 'みどりの はっぱは ひかりで えいようを つくる。きのこは みどりで なく、おちばや きから えいようを もらう',
    svg: `${sun(42, 36, 13)}${A('M58 48L78 66')}<path d="M96 150V96" style="stroke:${C.green};stroke-width:5"/><path d="M96 112Q60 104 62 72Q96 76 96 112Q98 80 132 78Q130 110 96 112Z" style="fill:${C.green}"/>${T(96, 170, 'ひかりで つくる', 'tx-s')}${L('M160 36V166')}${log(184, 120, 100, 30)}${shr(230, 122, 0.85)}${T(238, 170, 'きから もらう', 'tx-s')}${cap('はっぱの みどりが ない')}` };
  F['mrb-fruit'] = { alt: 'りんごの きの みは たねを、きのこは ほうしを まく。きのこは みや はなの やくめ',
    svg: `${tree(78, 150, 1.35)}${[[62, 66], [92, 80], [82, 52]].map(([a, b]) => dot(a, b, 7, C.red)).join('')}${T(78, 170, 'み → たね', 'tx-s')}${L('M160 36V166')}${shr(240, 150, 1.2)}${spores([[206, 122], [212, 138], [224, 128], [256, 130], [268, 120], [274, 138]])}${T(240, 170, 'きのこ → ほうし', 'tx-s')}${cap('きのこは みや はなの やくめ')}` };
  F['mrb-count'] = { alt: 'にほんの きのこは 4000から5000しゅるい。たべられるのは やく100、どくは 200いじょう、のこりは よく わからない',
    svg: `${bar(110, 40, 6, 26, C.green, 'たべられる', 'やく100')}${bar(110, 78, 11, 26, C.red, 'どく', '200いじょう')}${bar(110, 116, 196, 26, C.gray, 'わからない', '')}${T(208, 134, 'ほとんど これ', 'tx-w')}${cap('4000〜5000しゅるい いる')}` };
  F['mrb-rot'] = { alt: 'たおれた きに シイタケが はえて、きを すこしずつ ぶんかいして えいように する',
    svg: `${log(50, 116, 200, 42)}${hyph(110, 118, 0.6)}${hyph(190, 118, 0.6)}${shr(110, 118, 0.85)}${shr(160, 118, 0.6)}${shr(204, 118, 0.85)}${cap('たおれた きを すこしずつ たべる')}` };
  F['mrb-root'] = { alt: 'マツの ねと マツタケの きんしが つながって、きのこは みずや ようぶんを、きは とうぶんを わたす',
    svg: `${ground(118, 56)}${pine(76, 120, 1)}<path d="M76 120Q80 140 120 146T190 150M76 120Q66 140 40 152" style="fill:none;stroke:${LOG};stroke-width:5"/>${shr(240, 120, 0.9, { cap: '#b98a5c' })}${hyph(236, 120, 0.8)}${A('M124 62H196')}${T(160, 52, 'とうぶん', 'tx-s')}${A('M196 90H124')}${T(160, 108, 'みず・ようぶん', 'tx-s')}${cap('きと たすけあう きのこも いる')}` };
  F['mrb-size'] = { alt: 'いちばん おおきい ニオウシメジは 180キロ。いちばん ちいさい ビョウタケは 1から4ミリ',
    svg: `${range(9).map(i => shr(52 + (i % 5) * 32 + (i > 4 ? 16 : 0), i > 4 ? 122 : 148, 0.72, { cap: '#e9dcbf', capD: EDGE })).join('')}${T(116, 170, 'ニオウシメジ 180キロ', 'tx-s')}${[[256, 134], [266, 136], [274, 132]].map(([a, b]) => dot(a, b, 3, C.yellow)).join('')}${L('M244 144H288')}${T(262, 166, 'ビョウタケ', 'tx-s')}${T(262, 116, '1〜4ミリ', 'tx-s')}${cap('おおきさは いろいろ')}` };
  F['mrb-rule'] = { alt: 'そとの きのこは、とらない、さわらない、たべない。みるだけに する',
    svg: `${shr(76, 122, 1, RCAP)}${shr(160, 122, 1)}${shr(244, 122, 1, WCAP)}${[76, 160, 244].map(x => ng(x, 84, 24)).join('')}${T(76, 152, 'とらない', 'tx')}${T(160, 152, 'さわらない', 'tx')}${T(250, 152, 'たべない', 'tx')}${cap('そとの きのこは みるだけ')}` };
  F['mrb-look'] = { alt: 'おみせで かった シイタケの うらを みると、じくの まわりに ひだが ならんで いる',
    svg: `${shr(80, 148, 1.35)}${T(80, 168, 'よこ', 'tx-s')}${A('M130 98H168')}${under(230, 96, 48)}${T(230, 168, 'うら', 'tx-s')}${cap('おみせの シイタケを うらがえす')}` };

  // ---------- ほうし ----------
  // ひだの すきま（たての いた）
  const gills = (xs, y0 = 34, y1 = 138) => `<rect x="${xs[0] - 14}" y="${y0 - 14}" width="${xs[xs.length - 1] - xs[0] + 28}" height="18" rx="9" style="fill:${CAP}"/>${xs.map(x => `<path d="M${x - 8} ${y0}H${x + 8}L${x + 4} ${y1}Q${x} ${y1 + 6} ${x - 4} ${y1}Z" style="fill:${STEM};stroke:${EDGE};stroke-width:1.5"/>`).join('')}`;
  F['mushroom-spores'] = { alt: 'きのこの かさの うらの ひだから、こなのような ほうしが ふって くる',
    svg: `${shr(160, 168, 1.7)}${spores([[106, 118], [112, 136], [120, 124], [126, 146], [134, 130], [186, 128], [194, 144], [202, 122], [208, 138], [216, 120], [104, 152], [218, 154]], 3.2)}${cap('ひだから こなが ふる')}` };
  F['mrs-gill'] = { alt: 'かさの うらの ひだで ほうしを つくる。あなが たくさん ある きのこも いる',
    svg: `${under(86, 88, 46)}${T(86, 158, 'ひだ', 'tx')}<circle cx="234" cy="88" r="46" style="fill:${STEM};stroke:${CAP};stroke-width:5"/>${range(56).map(i => { const q = i % 7, r = Math.floor(i / 7); const px = 204 + q * 10 + (r % 2) * 5, py = 60 + r * 11; return Math.hypot(px - 234, py - 88) < 38 ? dot(px, py, 3, CAPD) : ''; }).join('')}${T(234, 158, 'あな', 'tx')}${cap('ここで ほうしを つくる')}` };
  F['mrs-area'] = { alt: 'たいらな うらより、ひだが ある ほうが ほうしを つくる ばしょが ひろい',
    svg: `<path d="M24 74H132" style="stroke:${CAP};stroke-width:14;stroke-linecap:round"/>${spores(range(6).map(i => [34 + i * 18, 88]))}${T(78, 158, 'たいら', 'tx-s')}${gills([190, 218, 246, 274], 72, 122)}${spores([190, 218, 246, 274].flatMap(x => [0, 1, 2, 3].flatMap(j => [[x - 9 + j * 0.7, 82 + j * 12], [x + 9 - j * 0.7, 82 + j * 12]])), 2.4)}${T(232, 158, 'ひだ', 'tx-s')}${cap('ひだが あると ばしょが ふえる')}` };
  F['mrs-fish'] = { alt: 'きのこの ひだと さかなの えらは、どちらも うすい ひだを ならべて ばしょを ひろく して いる',
    svg: `${under(82, 90, 42)}${T(82, 156, 'きのこの ひだ', 'tx-s')}<path d="M172 90Q200 50 256 62Q276 70 292 58Q288 90 292 122Q276 110 256 118Q200 130 172 90Z" style="fill:${C.blue}"/><circle cx="192" cy="84" r="4" class="coal"/><path d="M218 66Q206 90 218 114Q240 108 238 90Q240 72 218 66Z" style="fill:${C.waterL}"/>${range(5).map(i => `<path d="M${220 + i * 3.4} ${72 + i * 2}Q${211 + i * 4.5} 90 ${220 + i * 3.4} ${108 - i * 2}" style="fill:none;stroke:${C.red};stroke-width:2"/>`).join('')}${T(232, 156, 'さかなの えら', 'tx-s')}${cap('どちらも ひだで ひろく する')}` };
  F['mrs-drop'] = { alt: 'ほうしの ねもとに ちいさな みずの つぶが でき、ほうしの みずと くっつくと ほうしが とびだす',
    svg: `${[0, 1, 2].map(i => { const x = 34 + i * 100; return `<path d="M${x} 44V140" style="stroke:${STEM};stroke-width:14"/><path d="M${x + 7} 44V140" style="stroke:${EDGE};stroke-width:1.5"/>${T(x + 30, 166, ['みずの つぶ', 'くっつく', 'ぴょん'][i], 'tx-s')}`; }).join('')}
      <ellipse cx="66" cy="82" rx="15" ry="22" style="fill:${C.orange}"/><circle cx="54" cy="108" r="8" style="fill:${C.water}"/><ellipse cx="55" cy="84" rx="5" ry="12" style="fill:${C.water}"/>
      <ellipse cx="166" cy="82" rx="15" ry="22" style="fill:${C.orange}"/><path d="M150 66Q144 90 152 110Q164 112 162 96Q160 80 158 66Q154 60 150 66Z" style="fill:${C.water}"/>
      <ellipse cx="288" cy="76" rx="15" ry="22" style="fill:${C.orange}"/><path d="M276 62Q270 78 278 92Q284 88 282 76Q282 64 276 62Z" style="fill:${C.water}"/>${A('M244 100H266')}${cap('みずの つぶが ほうしを とばす')}` };
  F['mrs-gap'] = { alt: 'ほうしは ひだから 0.1ミリくらい よこへ とび、となりの ひだに ぶつからず まっすぐ したへ おちる',
    svg: `${gills([90, 160, 230], 38, 128)}<path d="M100 70Q124 68 125 92V156" class="arw"/><path d="M170 86Q194 84 195 106V156" class="arw"/>${spores([[100, 70], [170, 86]], 4.5)}${T(272, 96, '0.1ミリ', 'tx-s')}${cap('となりに ぶつからずに おちる')}` };
  F['mrs-fast'] = { alt: 'ほうしが とぶ しゅんかんは とても はやいので、1びょうに 20まんまい とれる カメラで さつえいした',
    svg: `<rect x="44" y="66" width="92" height="64" rx="10" style="fill:${C.gray}"/><rect x="62" y="52" width="34" height="16" rx="4" style="fill:${C.gray}"/><circle cx="96" cy="98" r="22" style="fill:${C.waterL};stroke:#5e686c;stroke-width:4"/><rect x="130" y="84" width="22" height="28" rx="4" style="fill:#5e686c"/>${range(4).map(i => `<rect x="${176 + i * 32}" y="72" width="28" height="50" rx="3" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>${dot(183 + i * 32 + i * 4, 104 - i * 6, 4.5, C.orange)}`).join('')}${T(236, 146, '1びょうに 20まんまい', 'tx-s')}${cap('めに みえない はやわざ')}` };
  F['mrs-puff'] = { alt: 'ホコリタケは、あめつぶが あたると あなから ほうしを けむりのように ふきだす',
    svg: `${ground(140, 32)}<path d="M136 142Q120 128 120 106Q122 78 160 76Q198 78 200 106Q200 128 184 142Z" style="fill:${LOGL};stroke:${CAP};stroke-width:2"/><ellipse cx="160" cy="78" rx="9" ry="4" style="fill:${CAPD}"/>${spores([[156, 62], [166, 54], [150, 48], [172, 40], [158, 36], [180, 54], [142, 58], [146, 34], [186, 38]], 3.4)}${drop(108, 54, 1.2)}${drop(216, 66, 1.2)}${A('M112 68L122 84')}${cap('あめが あたると ぷしゅっ')}` };
  F['mrs-truffle'] = { alt: 'トリュフの なかまは つちの なかに いて、においで どうぶつを よび、たべて はこんで もらう',
    svg: `${ground(108, 64)}<circle cx="116" cy="142" r="17" style="fill:${CAPD}"/><path d="M116 120Q108 110 116 100T116 80" class="ln thin" style="fill:none"/><path d="M130 122Q122 112 130 102T130 84" class="ln thin" style="fill:none"/>${T(84, 86, 'におい', 'tx-s')}<ellipse cx="212" cy="92" rx="30" ry="18" style="fill:${C.gray}"/><circle cx="184" cy="86" r="13" style="fill:${C.gray}"/><circle cx="186" cy="72" r="7" style="fill:${C.pink}"/><circle cx="180" cy="85" r="2.2" class="coal"/><circle cx="171" cy="89" r="2.6" style="fill:${C.pink}"/><path d="M241 96Q266 92 272 74" style="fill:none;stroke:${C.gray};stroke-width:4"/>${cap('においで よんで はこんで もらう')}` };
  F['mrs-color'] = { alt: 'ほうしの いろは しろ、さびた あか、きいろ、くろ、ちゃいろなど いろいろ',
    svg: `${[['#ffffff', 'しろ'], ['#b5653f', 'さびいろ'], [C.yellow, 'きいろ'], ['#4a4a4a', 'くろ'], [CAPD, 'ちゃいろ']].map(([c, n], i) => `<circle cx="${44 + i * 58}" cy="92" r="23" style="fill:${c};stroke:${C.gray};stroke-width:1.5"/>${T(44 + i * 58, 138, n, 'tx-s')}`).join('')}${cap('ほうしの いろは いろいろ')}` };
  F['mrs-look'] = { alt: 'おみせの シイタケの かさを、うらを したにして くろい かみに おくと、ひだの もようが つく',
    svg: `<rect x="24" y="68" width="112" height="82" rx="4" style="fill:#4d5560"/><path d="M44 116Q44 74 80 72Q116 74 116 116Q80 106 44 116Z" style="fill:${CAP};stroke:${CAPD};stroke-width:1.5"/>${T(80, 54, 'かみに おく', 'tx-s')}${A('M146 108H176')}<rect x="186" y="68" width="112" height="82" rx="4" style="fill:#4d5560"/>${range(28).map(i => { const a = i * Math.PI / 14; return `<path d="M${242 + 9 * Math.cos(a)} ${109 + 9 * Math.sin(a)}L${242 + 34 * Math.cos(a)} ${109 + 34 * Math.sin(a)}" style="stroke:#f4efe2;stroke-width:2"/>`; }).join('')}${T(242, 54, 'もようが つく', 'tx-s')}${cap('ひだの もようを うつす')}` };

  // ---------- そだてかた ----------
  F['mushroom-growing'] = { alt: 'シイタケの そだてかたは 2つ。まるたで そだてる「げんぼく」と、おがこの かたまりで そだてる「きんしょう」',
    svg: `${log(18, 108, 118, 34)}${shr(50, 110, 0.7)}${shr(98, 110, 0.7)}${T(80, 168, 'まるた', 'tx')}${block(198, 100, 82, 46)}${shr(218, 102, 0.6)}${shr(256, 102, 0.7)}${T(240, 168, 'おがこ', 'tx')}${cap('そだてかたは 2つ')}` };
  F['mrg-kinds'] = { alt: 'そだてられる きのこは やく20しゅるい。シイタケ、エノキタケ、ブナシメジなど、みんな おちばや きを たべる なかま',
    svg: `${shr(64, 140, 1)}${enoki(160, 142, 1.3)}${[[232, 1], [250, 0.8], [268, 1], [286, 0.75]].map(([x, k]) => shr(x - 4, 140, 0.55 * k + 0.1, { cap: '#cbb193', capD: CAP })).join('')}${T(64, 162, 'シイタケ', 'tx-s')}${T(160, 162, 'エノキタケ', 'tx-s')}${T(256, 162, 'ブナシメジ', 'tx-s')}${cap('そだてられるのは やく20しゅるい')}` };
  F['mrg-log'] = { alt: 'まるたに あなを あけ、たねきんを うちこみ、はやしで 1ねんほど まつと シイタケが でる',
    svg: `${[0, 1, 2].map(i => log(14 + i * 102, 100, 72, 26)).join('')}${[28, 48, 68].map(x => dot(x, 109, 3.5, '#4a3b30')).join('')}${[130, 150, 170].map(x => `<rect x="${x - 3.5}" y="96" width="7" height="14" rx="2" style="fill:${STEM};stroke:${EDGE}"/>`).join('')}${shr(238, 102, 0.55)}${shr(268, 102, 0.55)}${T(50, 152, 'あなを あける', 'tx-s')}${T(152, 152, 'うちこむ', 'tx-s')}${T(254, 152, '1ねんほど', 'tx-s')}${cap('まるたで そだてる「げんぼく」')}` };
  F['mrg-oak'] = { alt: 'まるたに いちばん むくのは、どんぐりの なる コナラと クヌギ',
    svg: `${tree(80, 140, 1.3)}${T(80, 162, 'コナラ・クヌギ', 'tx-s')}${[[62, 78], [92, 70], [100, 90]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="4.5" ry="6.5" style="fill:${C.brown}"/>`).join('')}${A('M134 104H164')}${log(180, 90, 104, 38)}${shr(232, 92, 0.6)}${cap('どんぐりの きが よく むく')}` };
  F['mrg-block'] = { alt: 'おがこに こめぬかなどを まぜて かため、さっきんしてから、たねきんを いれて へやで 3かげつほど そだてる',
    svg: `${[['まぜる', 0], ['ころす', 1], ['いれる', 2], ['そだつ', 3]].map(([n, i]) => `${block(14 + i * 77, 92, 54, 44)}${T(41 + i * 77, 158, ['まぜる', 'さっきん', 'たねきん', '3かげつ'][i], 'tx-s')}${i ? A(`M${i * 77 - 7} 114H${i * 77 + 10}`) : ''}`).join('')}${range(5).map(i => dot(28 + i * 7, 76 - (i % 2) * 8, 3, C.pale)).join('')}${[106, 118, 130].map(x => `<path d="M${x} 84q-5 -7 0 -14t0 -14" style="fill:none;stroke:${C.red};stroke-width:2.5"/>`).join('')}<path d="M195 58V84" style="stroke:${EDGE};stroke-width:7;stroke-linecap:round"/>${shr(262, 94, 0.45)}${shr(284, 94, 0.45)}${cap('おがこで そだてる「きんしょう」')}` };
  F['mrg-room'] = { alt: 'たてものの なかで おんどと しめりけを ととのえるので、きせつに かかわらず そだてられる',
    svg: `<path d="M36 74L160 26L284 74V166H36Z" style="fill:${C.grayL};stroke:${C.gray};stroke-width:2"/>${[0, 1].map(r => `<path d="M62 ${120 + r * 42}H258" style="stroke:${C.gray};stroke-width:4"/>${range(4).map(i => `${block(70 + i * 48, 98 + r * 42, 32, 20)}${shr(86 + i * 48, 100 + r * 42, 0.28)}`).join('')}`).join('')}${T(132, 70, 'おんど', 'tx-s')}${T(196, 70, 'しめりけ', 'tx-s')}${cap('いつでも そだつ へや')}` };
  F['mrg-amount'] = { alt: '2025ねんの せいさんりょう。エノキタケ 13まんトン、ブナシメジ 11まん6せんトン、なまシイタケ 6まん2せんトン、マイタケ 5まん5せんトン',
    svg: `${bar(96, 28, 130, 24, STEM, 'エノキタケ', '13まんトン')}${bar(96, 62, 116, 24, '#cbb193', 'ブナシメジ', '11まん6せん')}${bar(96, 96, 62, 24, CAP, 'シイタケ', '6まん2せん')}${bar(96, 130, 55, 24, '#7d6a5a', 'マイタケ', '5まん5せん')}${cap('いちばん おおいのは エノキタケ')}` };
  F['mrg-matsu'] = { alt: 'マツタケは いきた マツの ねと くらすので、おがこだけでは そだてられない',
    svg: `${ground(124, 48)}${pine(80, 126, 1)}<path d="M80 126Q86 144 130 150" style="fill:none;stroke:${LOG};stroke-width:5"/>${shr(136, 126, 0.65, { cap: '#b98a5c' })}${hyph(136, 126, 0.5)}${ok(136, 52, 12)}${block(214, 78, 66, 46)}${ng(247, 101, 24)}${cap('マツタケは いきた ねが いる')}` };
  F['mrg-ant'] = { alt: 'ハキリアリも、はっぱを はこんで すの なかで きのこの なかまを そだてて たべる',
    svg: `${ground(96, 76)}<ellipse cx="220" cy="136" rx="58" ry="28" style="fill:${C.pale}"/>${hyph(220, 116, 0.75)}${[60, 128].map((x, i) => `<g transform="translate(${x} ${88})"><circle cx="-12" cy="0" r="7" style="fill:#7a3f2c"/><circle cx="0" cy="0" r="5" style="fill:#7a3f2c"/><ellipse cx="13" cy="0" rx="9" ry="7" style="fill:#7a3f2c"/><path d="M-4 4L-8 12M0 4V12M4 4L8 12" style="stroke:#7a3f2c;stroke-width:2"/><path d="M-6 -8Q-6 -34 18 -34Q18 -10 -6 -8Z" style="fill:${C.green}"/></g>`).join('')}${A('M152 92Q180 94 186 112')}${cap('アリも はたけで そだてて いる')}` };
  F['mrg-look'] = { alt: 'おみせの シイタケの ふくろに「げんぼく」「きんしょう」の じが ないか さがす',
    svg: `${[[84, 'げんぼく'], [236, 'きんしょう']].map(([x, n]) => `<rect x="${x - 58}" y="36" width="116" height="112" rx="10" style="fill:${C.waterL};stroke:${C.blue};stroke-width:2"/><rect x="${x - 46}" y="48" width="92" height="26" rx="4" style="fill:#ffffff"/>${T(x, 66, n, 'tx-s')}${shr(x - 24, 138, 0.62)}${shr(x + 24, 138, 0.62)}`).join('')}${cap('ふくろの じを さがそう')}` };

  // ---------- やくそく ----------
  F['mushroom-poison'] = { alt: 'たべられる きのこと どくの きのこは そっくりで、みた めでは わからない',
    svg: `${shr(92, 140, 1.3)}${shr(228, 140, 1.3, { cap: '#9c7050' })}${T(160, 92, '？', 'tx-b')}${T(160, 166, 'どっちが どく？', 'tx')}${cap('みた めでは わからない')}` };
  F['mrd-count'] = { alt: '10ねんかんで、どくきのこの しょくちゅうどくは 237けん。597にんが ぐあいを わるく した',
    svg: `${range(12).map(i => face(52 + (i % 6) * 43, 58 + Math.floor(i / 6) * 48, 0.75, { mouth: 'sour' })).join('')}${T(160, 158, '10ねんで 237けん・597にん', 'tx')}${cap('まいとし おきて いる')}` };
  F['mrd-tsuki'] = { alt: 'どくの ツキヨタケは、シイタケや ヒラタケや ムキタケに にて いる。きに かさなって はえる',
    svg: `${log(20, 116, 110, 30)}${shr(52, 118, 0.8, PCAP)}${shr(98, 118, 0.8, PCAP)}${T(78, 166, 'ツキヨタケ（どく）', 'tx-s')}${T(160, 100, 'にてる', 'tx-s')}${L('M144 108H176')}${shr(236, 140, 1.1)}${T(236, 166, 'シイタケ', 'tx-s')}${cap('そっくりで まちがえやすい')}` };
  F['mrd-kusa'] = { alt: 'どくの クサウラベニタケは、たべられる ホンシメジや ウラベニホテイシメジに にて いる',
    svg: `${shr(84, 142, 1.2, { cap: '#c2ad8d', capD: '#93805f' })}${T(84, 166, 'クサウラベニタケ（どく）', 'tx-s')}${T(160, 100, 'にてる', 'tx-s')}${L('M144 108H176')}${shr(236, 142, 1.2, { cap: '#b3a28a', capD: '#857660' })}${T(236, 166, 'ホンシメジ', 'tx-s')}${cap('うすちゃいろの きのこにも どくが ある')}` };
  F['mrd-white'] = { alt: 'しろくて きれいな ドクツルタケは、とても つよい どくを もつ',
    svg: `${shr(116, 150, 1.6, WCAP)}<path d="M96 152Q98 136 104 138Q116 146 128 138Q136 136 136 152Q116 162 96 152Z" style="fill:#fbfaf5;stroke:#b9b39f;stroke-width:1.5"/>${T(232, 82, 'しろくて きれい', 'tx-s')}${T(232, 112, 'でも', 'tx-s')}${T(232, 142, 'つよい どく', 'tx')}${cap('じみな いろでも あぶない')}` };
  F['mrd-fire'] = { alt: 'あかい ゆびのような カエンタケは、さわるだけでも ひふが あかく はれる ことが ある',
    svg: `${ground(136, 36)}${fire(112, 140, 1.4)}<path d="M262 116Q238 114 226 104M262 116Q236 104 226 90M264 112Q244 92 236 80M270 110Q258 88 252 74" style="fill:none;stroke:${C.skinD};stroke-width:9;stroke-linecap:round"/><circle cx="270" cy="120" r="18" style="fill:${C.skinD}"/>${ng(196, 100, 18)}${T(230, 48, 'さわらない', 'tx')}${cap('カエンタケは さわっても だめ')}` };
  F['mrd-myth'] = { alt: 'たてに さけたら だいじょうぶ、じみなら だいじょうぶ、むしが たべたら だいじょうぶ、は ぜんぶ まちがい',
    svg: `${[[60, 'たてに さける'], [160, 'じみな いろ'], [262, 'むしが たべた']].map(([x, n], i) => `${shr(x, 124, 1, i === 1 ? { cap: '#8d7f6c' } : {})}${i === 0 ? `<path d="M${x} 122V78" style="stroke:${CAPD};stroke-width:2.5"/>` : ''}${i === 2 ? `<circle cx="${x - 14}" cy="66" r="6" style="fill:#fffaf0"/><circle cx="${x + 12}" cy="70" r="5" style="fill:#fffaf0"/>` : ''}${ng(x, 88, 26)}${T(x, 156, n, 'tx-s')}`).join('')}${cap('ぜんぶ まちがいの いいつたえ')}` };
  F['mrd-bug'] = { alt: 'テントウムシの はでな いろは「まずいよ」の あいず。でも きのこは はででも じみでも いろでは わからない',
    svg: `<circle cx="78" cy="92" r="32" style="fill:${C.red}"/><path d="M78 60V124" style="stroke:#4a3b30;stroke-width:3"/><path d="M54 70Q78 34 102 70Z" style="fill:#4a3b30"/>${[[64, 84], [92, 84], [66, 106], [90, 106]].map(([a, b]) => dot(a, b, 5, '#4a3b30')).join('')}${T(78, 154, 'いろが あいず', 'tx-s')}${L('M154 40V160')}${shr(206, 132, 0.9, RCAP)}${shr(272, 132, 0.9, { cap: '#8d7f6c' })}${T(238, 154, 'いろでは わからない', 'tx-s')}${cap('きのこの いろは あいずに ならない')}` };
  F['mrd-photo'] = { alt: 'おなじ しゅるいでも かたちや いろが ちがうので、しゃしんと くらべても きめられない',
    svg: `<rect x="34" y="34" width="76" height="126" rx="10" style="fill:#5e686c"/><rect x="41" y="46" width="62" height="100" rx="3" style="fill:#ffffff"/>${shr(72, 128, 0.8)}${T(142, 102, '＝？', 'tx-b')}${shr(196, 148, 0.7, { cap: '#c08f62' })}${shr(238, 148, 1)}${shr(284, 148, 0.55, { cap: '#7f5636' })}${cap('しゃしんだけでは きめられない')}` };
  F['mrd-promise'] = { alt: 'やくそく。とらない、たべない、ひとに あげない、うらない。こどもは さわらない',
    svg: `${kid(66, 62, 1, { mouth: 'smile' })}${['とらない', 'たべない', 'あげない', 'さわらない'].map((n, i) => `${box(136, 26 + i * 36, 160, 30, i % 2 ? C.waterL : C.pale)}${T(216, 46 + i * 36, n, 'tx')}`).join('')}${cap('そとの きのこの やくそく')}` };
  F['mrd-help'] = { alt: 'もし たべて ぐあいが わるく なったら、すぐに びょういんへ。のこりが あれば もって いく',
    svg: `${face(64, 92, 1.3, { mouth: 'sour' })}${A('M106 96H150')}<rect x="170" y="56" width="112" height="100" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M226 66V94M212 80H240" style="stroke:${C.red};stroke-width:8"/><rect x="212" y="118" width="28" height="38" style="fill:${C.waterL}"/><rect x="182" y="106" width="20" height="18" style="fill:${C.waterL}"/><rect x="250" y="106" width="20" height="18" style="fill:${C.waterL}"/>${T(64, 146, 'へんだな', 'tx-s')}${cap('すぐに びょういんへ')}` };
  F['mrd-look'] = { alt: 'こうえんで きのこを みつけたら、てを うしろに して、はなれて みるだけ。おとなに おしえる',
    svg: `${ground(146, 28)}${kid(72, 66, 1, {})}${adult(120, 46, 0.92, {})}${L('M150 104H214')}${shr(252, 148, 0.8, RCAP)}${shr(284, 148, 0.45, RCAP)}${T(196, 58, 'はなれて みる', 'tx')}${cap('みつけたら おとなに いう')}` };

  // ---------- れきし ----------
  F['mushroom-history'] = { alt: 'むかしは まるたに きずを つけて まつだけ。いまは たねきんを いれて そだてる',
    svg: `${log(20, 104, 106, 32)}${[42, 64, 86, 106].map(x => `<path d="M${x} 106L${x + 7} 120" style="stroke:${LOGL};stroke-width:3.5"/>`).join('')}${T(74, 72, 'でるかな？', 'tx-s')}${T(76, 162, 'むかし', 'tx')}${A('M146 118H172')}${log(188, 104, 100, 32)}${shr(210, 106, 0.6)}${shr(240, 106, 0.6)}${shr(270, 106, 0.6)}${T(240, 162, 'いま', 'tx')}${cap('まつだけ から そだてるへ')}` };
  F['mrh-jomon'] = { alt: 'じょうもんじだいの いせきから、つちで つくった きのこの かたちの ものが みつかって いる',
    svg: `<rect x="60" y="128" width="200" height="30" rx="4" style="fill:${C.grayL};stroke:${C.gray}"/>${[104, 160, 216].map((x, i) => shr(x, 130, [0.8, 1.1, 0.7][i], { cap: '#b98563', capD: '#8a5b40', stem: '#c99a78', edge: '#8a5b40' })).join('')}${cap('つちで つくった きのこ')}` };
  F['mrh-nata'] = { alt: 'えどじだい。きった まるたに ナタで きずを つけ、やまに おいて しぜんに はえるのを まった',
    svg: `${log(40, 118, 190, 36)}${[70, 100, 130, 160, 190].map(x => `<path d="M${x} 120L${x + 9} 138" style="stroke:${LOGL};stroke-width:4"/>`).join('')}<g transform="translate(226 78) rotate(28)"><rect x="-6" y="-44" width="12" height="38" rx="4" style="fill:${C.brown}"/><rect x="-10" y="-8" width="20" height="46" rx="2" style="fill:${C.gray}"/></g>${spores([[70, 60], [96, 78], [120, 50], [146, 72], [84, 92], [164, 92]], 3)}${T(108, 34, 'かぜに のった ほうし', 'tx-s')}${cap('きずを つけて まつ')}` };
  F['mrh-luck'] = { alt: 'たくさん はえる としも、ぜんぜん はえない としも あって、こまった',
    svg: `${log(20, 112, 110, 32)}${[40, 64, 88, 112].map(x => shr(x, 114, 0.55)).join('')}${T(76, 166, 'でた！', 'tx')}${log(184, 112, 104, 32)}${T(236, 98, '……', 'tx-b')}${T(238, 166, 'でない', 'tx')}${cap('うまく いくかは しぜん まかせ')}` };
  F['mrh-book'] = { alt: '1796ねん、さとう せいゆうが きのこの そだてかたの ほんを かいた',
    svg: `${book(104, 96, 1.3)}${shr(110, 122, 0.6)}${T(226, 84, '1796ねん', 'tx')}${T(226, 112, 'さとう せいゆう', 'tx-s')}${cap('そだてかたの ほんが できる')}` };
  F['mrh-tanaka'] = { alt: '1895ねん、たなか ながねや ならさき けいぞうが、ひとの てで きんを うつす ほうほうを かんがえた',
    svg: `${adult(74, 52, 0.95, { shirt: C.blue })}${log(132, 122, 130, 32)}${shr(160, 124, 0.55)}${A('M168 82Q196 62 218 110')}${T(222, 58, '1895ねん', 'tx')}${T(256, 88, 'うつす', 'tx-s')}${cap('ひとの てで きんを うつす')}` };
  F['mrh-pure'] = { alt: '1930ねんだい、きんしだけを ガラスの なかで そだてて、たねきんに する ほうほうが できた',
    svg: `<path d="M70 48H106V84L136 146Q138 154 130 154H46Q38 154 40 146L70 84Z" style="fill:${C.waterL};stroke:${C.gray};stroke-width:2.5"/><path d="M54 122H122L134 146Q136 152 130 152H46Q40 152 42 146Z" style="fill:${LOGL}"/>${hyph(88, 112, 0.6)}${A('M150 112H182')}${log(196, 96, 92, 32)}${dot(222, 108, 5, HY)}${dot(244, 108, 5, HY)}${dot(266, 108, 5, HY)}${T(240, 72, '1930ねんだい', 'tx-s')}${cap('シイタケの きんだけを ふやす')}` };
  F['mrh-koma'] = { alt: '1943ねん、もり きさくが きんしを そだてた ちいさな きの コマ「たねごま」で とっきょを とった',
    svg: `${face(62, 86, 1.25)}${T(62, 138, 'もり きさく', 'tx-s')}<g transform="translate(166 92)"><path d="M-13 -24H13L10 24Q0 30 -10 24Z" style="fill:${LOGL};stroke:${LOG};stroke-width:2"/>${range(5).map(i => `<path d="M-9 ${-16 + i * 9}q9 6 18 0" style="fill:none;stroke:${HY};stroke-width:2.5"/>`).join('')}</g>${T(166, 138, 'たねごま', 'tx-s')}${A('M190 92H214')}${log(222, 88, 70, 28)}<circle cx="246" cy="98" r="6" style="fill:${LOGL};stroke:${STEM};stroke-width:2"/>${T(250, 138, 'あなに トントン', 'tx-s')}${T(210, 44, '1943ねん', 'tx')}${cap('きんの ついた きの コマ')}` };
  F['mrh-apple'] = { alt: 'シイタケは きんの ついた コマを、りんごは えだを、べつの きに うつして ふやす',
    svg: `${log(24, 104, 104, 32)}<path d="M66 66H86L83 98H69Z" style="fill:${LOGL};stroke:${LOG};stroke-width:2"/>${A('M100 70V98')}${T(80, 162, 'シイタケの コマ', 'tx-s')}${L('M160 36V166')}<path d="M232 146V104" style="stroke:${LOG};stroke-width:13"/><path d="M232 104V60M232 80L256 60M232 88L210 68" style="stroke:${C.green};stroke-width:7;stroke-linecap:round"/><path d="M223 98H241V112H223Z" style="fill:${C.pale};stroke:${LOG};stroke-width:1.5"/>${dot(262, 70, 9, C.red)}${T(234, 162, 'りんごの えだ', 'tx-s')}${cap('よい ものを うつして ふやす')}` };
  F['mrh-room'] = { alt: 'せんそうの あと、おがこの かたまりを へやで そだてる ほうほうが ひろまった',
    svg: `<path d="M50 72L160 32L270 72V164H50Z" style="fill:${C.grayL};stroke:${C.gray};stroke-width:2"/>${range(4).map(i => `${block(66 + i * 50, 126, 38, 28)}${shr(85 + i * 50, 128, 0.42)}`).join('')}${T(160, 70, 'はる なつ あき ふゆ', 'tx-s')}${cap('きせつを またずに そだてる')}` };
  F['mrh-table'] = { alt: 'ねんぴょう。えど まつだけ、1895ねん うつす、1935ねんごろ きんだけ ふやす、1943ねん たねごま、せんご おがこ',
    svg: `${L('M36 96H290')}${[['えど', 'まつ'], ['1895', 'うつす'], ['1935', 'ふやす'], ['1943', 'たねごま'], ['せんご', 'おがこ']].map(([a, b], i) => `${dot(44 + i * 58, 96, 8, [LOG, C.blue, C.green, C.red, C.orange][i])}${T(44 + i * 58, 74, a, 'tx-s')}${T(44 + i * 58, 128, b, 'tx-s')}`).join('')}${cap('すこしずつ いまの かたちに')}` };
  F['mrh-look'] = { alt: 'シイタケの まるたを みつけたら、しろい まるい あとが ならんで いないか みる',
    svg: `${log(40, 84, 220, 52)}${[70, 118, 166, 214].map(x => `<circle cx="${x}" cy="100" r="7" style="fill:#f6f0e0;stroke:${LOGL};stroke-width:2"/>`).join('')}${[94, 142, 190].map(x => `<circle cx="${x}" cy="122" r="7" style="fill:#f6f0e0;stroke:${LOGL};stroke-width:2"/>`).join('')}${shr(130, 86, 0.6)}${cap('ならんだ まるい あとを さがす')}` };

  // ---------- ことば ----------
  F['mushroom-words'] = { alt: 'きに はえる こだから「きの こ」',
    svg: `${log(50, 122, 180, 38)}${shr(96, 124, 0.9)}${shr(146, 124, 0.65)}${shr(188, 124, 0.9)}${T(270, 80, 'き', 'tx-b')}${T(270, 108, 'の', 'tx')}${T(270, 138, 'こ', 'tx-b')}${cap('きの こども みたい')}` };
  F['mrw-1444'] = { alt: '1444ねんごろの ほんに「しめじ という きのこ」と かいて ある',
    svg: `${book(94, 98, 1.35)}${T(98, 96, 'しめぢ と', 'tx-s')}${T(98, 116, 'いふ きの こ', 'tx-s')}${T(228, 92, '1444ねんごろ', 'tx')}${T(228, 120, 'むろまちじだい', 'tx-s')}${cap('ふるい ほんの「きの こ」')}` };
  F['mrw-take'] = { alt: '720ねんの にほんしょきに、ゆきの なかから むらさきの「たけ」が はえた と ある',
    svg: `<path d="M20 146Q90 104 160 128T300 140V168H20Z" style="fill:#ffffff;stroke:${C.waterL};stroke-width:3"/>${shr(130, 126, 0.95, { cap: C.purple, capD: '#6a5f98' })}${shr(178, 134, 0.6, { cap: C.purple, capD: '#6a5f98' })}${[[50, 50], [84, 78], [220, 52], [256, 88], [282, 48], [36, 96]].map(([a, b]) => dot(a, b, 4, C.waterL)).join('')}${T(238, 116, '720ねん', 'tx-s')}${cap('もっと ふるい なまえは「たけ」')}` };
  F['mrw-names'] = { alt: 'マツタケ、シイタケ、エノキタケ。なまえの うしろの「たけ」は きのこの こと',
    svg: `${shr(64, 124, 0.95, { cap: '#b98a5c' })}${shr(160, 124, 0.95)}${enoki(256, 124, 1.2)}${T(64, 150, 'マツタケ', 'tx')}${T(160, 150, 'シイタケ', 'tx')}${T(256, 150, 'エノキタケ', 'tx')}${cap('「たけ」は きのこの こと')}` };
  F['mrw-dialect'] = { alt: 'ばしょで なまえが ちがう。ひがしは キノコ、にしは ナバ、ほくりくは コケ、とうほくは モダシ',
    svg: `${[['にし', 'ナバ', C.pale], ['ほくりく', 'コケ', C.waterL], ['とうほく', 'モダシ', C.pink], ['ひがし', 'キノコ', '#d9e8d4']].map(([a, b, f], i) => `${box(18 + (i % 2) * 146, 24 + Math.floor(i / 2) * 72, 138, 62, f)}${T(87 + (i % 2) * 146, 48 + Math.floor(i / 2) * 72, a, 'tx-s')}${T(87 + (i % 2) * 146, 73 + Math.floor(i / 2) * 72, b, 'tx')}`).join('')}${cap('ばしょで なまえが ちがう')}` };
  F['mrw-nitari'] = { alt: 'どくの クサウラベニタケは「にたり」とも よばれる。なまえだけでは たべられるか わからない',
    svg: `${shr(76, 140, 1.15, { cap: '#c2ad8d', capD: '#93805f' })}${say(128, 34, 160, 40, 'クサウラベニタケ')}${say(128, 90, 160, 40, 'にたり')}${T(208, 154, 'おなじ どくきのこ', 'tx-s')}${cap('なまえだけで あんしん しない')}` };
  F['mrw-kin'] = { alt: '「きん」と いう じは、もとは きのこの こと。のちに カビなども ふくむ なまえに なった',
    svg: `${shr(76, 132, 1.05)}${T(76, 158, 'もとは きのこ', 'tx-s')}${A('M124 98H158')}<circle cx="228" cy="92" r="54" style="fill:${C.grayL};stroke:${C.gray};stroke-width:2"/>${shr(204, 106, 0.5)}${range(7).map(i => dot(236 + (i % 3) * 10, 78 + Math.floor(i / 3) * 10, 4, '#7ba08a')).join('')}${T(228, 134, 'カビも', 'tx-s')}${T(228, 164, 'なかま みんな', 'tx-s')}${cap('「きん」は もとは きのこ')}` };
  F['mrw-moss'] = { alt: 'えいごの マッシュルームは、フランスごの こけ「ムース」から きたとも いわれるが はっきり しない',
    svg: `<path d="M24 140Q34 116 50 128Q60 108 76 124Q92 106 104 126Q120 114 128 140Z" style="fill:${C.green}"/>${T(76, 162, 'こけ？', 'tx-s')}${A('M142 116H172')}${shr(232, 140, 1.1, { cap: '#f2ead8', capD: EDGE })}${T(232, 164, 'マッシュルーム', 'tx-s')}${T(158, 96, '？', 'tx-b')}${cap('ほんとうの もとは なぞ')}` };
  F['mrw-toad'] = { alt: 'えいごの トードストゥールは「ヒキガエルの こしかけ」。のちに どくきのこを さすように なった',
    svg: `${shr(160, 160, 1.4, RCAP)}<g transform="translate(160 44)"><ellipse cx="0" cy="6" rx="26" ry="16" style="fill:#8f9a5b"/><circle cx="-11" cy="-10" r="7" style="fill:#8f9a5b"/><circle cx="11" cy="-10" r="7" style="fill:#8f9a5b"/><circle cx="-11" cy="-11" r="2.6" class="coal"/><circle cx="11" cy="-11" r="2.6" class="coal"/><path d="M-10 6q10 6 20 0" class="ln thin" style="fill:none"/></g>${cap('ヒキガエルの こしかけ')}` };
  F['mrw-sponge'] = { alt: 'ラテンごの フングスは、ギリシャごの かいめん「スポンゴス」と おなじ なかまの ことばと かんがえられて いる',
    svg: `${shr(82, 140, 1.15, { cap: '#cbb193' })}${T(82, 164, 'フングス', 'tx-s')}${L('M136 102H176')}<rect x="190" y="66" width="96" height="66" rx="16" style="fill:${C.yellow}"/>${range(12).map(i => dot(206 + (i % 4) * 21, 80 + Math.floor(i / 4) * 19, 3 + i % 2 * 1.5, '#c4982f')).join('')}${T(238, 164, 'スポンゴス（かいめん）', 'tx-s')}${cap('ふわふわ どうしの なまえ')}` };
  F['mrw-look'] = { alt: 'おみせの きのこの なまえを よんで、「たけ」が つくものと つかないものに わける',
    svg: `${box(16, 34, 140, 124, C.pale)}${box(164, 34, 140, 124, C.waterL)}${T(86, 56, '「たけ」が つく', 'tx-s')}${T(234, 56, 'つかない', 'tx-s')}${['シイタケ', 'マイタケ', 'エノキタケ'].map((n, i) => T(86, 86 + i * 28, n, 'tx')).join('')}${['ナメコ', 'エリンギ', 'ブナシメジ'].map((n, i) => T(234, 86 + i * 28, n, 'tx')).join('')}${cap('なまえで なかまわけ')}` };
})();
