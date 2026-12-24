// 場面の図：きゅうばん（きほん・くうきを うすく する やりかた・つかいみち・いきもの）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, drop, person, add } = window.AHA_SCENE;
  const P = '#e58f9b', PL = '#f6c3ca', PD = '#bd6473', IN = '#fff6f2', AIR = '#6a98bd', SK = '#f3cfae', SD = '#dfae88', G = '#4a4f52', M = '#8d9ca4', ML = '#cfd9dc', Y = '#e5b844', YD = '#c4972c', RED = '#c9634e';
  const f = n => +n.toFixed(1);
  const dots = (a, r = 1.8, c = AIR) => a.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
  const line = (d, c, w, o = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${o}/>`;
  const text2 = (x, y, a, b, s = 13) => T(x, y, a, s) + T(x, y + s + 5, b, s);
  const ok = (x, y) => `<circle cx="${x}" cy="${y}" r="10" fill="#2e8a63"/><circle cx="${x}" cy="${y}" r="4.500" fill="none" stroke="#fff" stroke-width="2.400"/>`;
  // きゅうばんを きった よこがお。面に つく ところが x=0、右へ ふくらむ。b=ふくらみ R=はんぶんの たかさ
  const bowl = (b, R, c = [P, PL, PD]) => {
    const i = b - 8, r = R - 9, S = (q, k) => `M0 ${-k}C${f(q * .45)} ${f(-k * .95)} ${q} ${f(-k * .6)} ${q} 0S${f(q * .45)} ${f(k * .95)} 0 ${k}Z`;
    return `<path d="${S(b, R)}" fill="${c[0]}"/><path d="M0 ${R}C${f(b * .45)} ${f(R * .95)} ${b} ${f(R * .6)} ${b} 0C${f(b * .8)} ${f(R * .5)} ${f(b * .4)} ${f(R * .75)} 0 ${R - 8}Z" fill="${c[2]}"/>${b > 22 ? line(`M${f(b * .42)} ${f(-R * .8)}Q${f(b * .8)} ${f(-R * .6)} ${f(b * .88)} ${f(-R * .28)}`, c[1], 3) : ''}<path d="${S(i, r)}" fill="${IN}"/>`;
  };
  const knob = b => `<path d="M${b - 1} -7H${b + 13}V7H${b - 1}Z" fill="${P}"/><path d="M${b - 1} 1H${b + 13}V7H${b - 1}Z" fill="${PD}"/><circle cx="${b + 17}" r="9" fill="${P}"/><path d="M${b + 25} -3A9 9 0 1 1 ${b + 10} 6Q${b + 22} 8 ${b + 25} -3Z" fill="${PD}"/><circle cx="${b + 14}" cy="-3.500" r="2.800" fill="${PL}"/>`;
  const hook = b => line(`M${b + 17} 7V24Q${b + 17} 36 ${b + 27} 36T${b + 37} 26`, M, 5) + line(`M${b + 16} 8V24`, ML, 1.6);
  const at = (x, y, s, g, r = 0) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''}${s !== 1 ? ` scale(${s})` : ''}">${g}</g>`;
  // まえから みた きゅうばん
  const face = (x, y, r, c = [P, PL, PD]) => `<circle cx="${x + r * .1}" cy="${f(y + r * .14)}" r="${r}" fill="#2a2924" opacity=".16"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c[2]}"/><circle cx="${f(x - r * .05)}" cy="${f(y - r * .06)}" r="${f(r * .92)}" fill="${c[0]}"/>${line(`M${f(x - r * .7)} ${f(y - r * .1)}A${f(r * .7)} ${f(r * .7)} 0 0 1 ${f(x - r * .1)} ${f(y - r * .72)}`, c[1], f(r * .16))}<circle cx="${x}" cy="${y}" r="${f(r * .38)}" fill="${c[2]}"/><circle cx="${f(x - r * .05)}" cy="${f(y - r * .06)}" r="${f(r * .32)}" fill="${c[1]}"/>`;
  // ひだりへ おす て。(0,0) が てのひら
  const hand = (c = '#6a98bd', d = '#4f7fa8') => `<path d="M8 -10L10 -40Q12 -46 17 -44T21 -37L20 -8Z" fill="${SD}"/><path d="M2 12C-3 8 -2 -4 0 -12L2 -42Q3 -49 8 -49T14 -42L17 -14Q24 -7 44 -8V15H14Q6 16 2 12Z" fill="${SK}"/><path d="M2 12Q8 9 44 9V15H14Q6 16 2 12Z" fill="${SD}"/><path d="M10 -2Q9 -18 18 -24Q24 -26 25 -19Q23 -10 25 -3Z" fill="${SK}"/>${line('M10 -1Q9 -18 18 -24', SD, 1.8)}<path d="M40 -12H92V19H40Z" fill="${c}"/><path d="M40 10H92V19H40Z" fill="${d}"/><path d="M38 -13H46V20H38Z" fill="${WHITE}"/>`;
  // タイルの かべの きりくち
  const tileCut = (x, w, h, c = '#9fc6cf', gap = 46) => `<rect x="${x}" width="${w}" height="${h}" fill="${c}"/><path d="${Array.from({ length: Math.ceil(h / gap) }, (_, i) => `M${x} ${24 + i * gap}H${x + w}`).join('')}" stroke="#c9e2e6" stroke-width="3"/><rect x="${x + w - 4}" width="4" height="${h}" fill="#e9f5f6"/>`;

  // ---------- じしょ ----------
  add('scb-dict', '320 214', 'じしょの「きゅうばん」は、さきに どうぶつが すいつく からだの ぶぶん、あとに それを まねて ゴムや プラスチックで つくった どうぐ と かいて ある', `
    ${bg(214, '#c99a6c')}<path d="M0 52H320M0 116H320M0 180H320" stroke="#b98a5c" stroke-width="2"/>
    <path d="M14 32H306V204H14Z" fill="#2a2924" opacity=".16"/><path d="M10 26H310V198H10Z" fill="#8c4030"/><path d="M16 22H304V190H16Z" fill="#dccdb0"/>
    <path d="M18 20Q90 8 160 22V186Q90 172 18 184Z" fill="#fbf3e0"/><path d="M302 20Q230 8 160 22V186Q230 172 302 184Z" fill="#f6ebd2"/><path d="M160 22V186Q155 183 148 181V20Q155 20 160 22Z" fill="#e6d6b6"/><path d="M160 22V186Q165 183 168 182V20Q164 20 160 22Z" fill="#ead9ba"/>
    ${T(84, 38, 'じしょの', 13)}${T(236, 38, '「きゅうばん」', 14, '#8c4030', 'middle', 700)}
    <path d="M30 50H132M186 50H290" stroke="#d3c19c" stroke-width="1.500"/>
    ${num(36, 70, 1)}${num(190, 70, 2)}
    <path d="M28 128C54 128 60 96 84 84C102 74 124 76 130 92C133 104 120 108 116 100C112 94 104 96 98 104C86 120 74 146 28 150Z" fill="#d07a55"/><path d="M28 128C54 128 60 96 84 84C102 74 124 76 130 92C118 80 100 82 90 90C70 104 66 132 28 136Z" fill="#e39a74"/>
    ${[[36, 145, 6], [50, 141, 5.6], [63, 134, 5.2], [74, 125, 4.8], [83, 115, 4.2], [91, 106, 3.6], [98, 99, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fbe0cf"/><circle cx="${x}" cy="${y}" r="${f(r * .5)}" fill="#c98a6c"/>`).join('')}
    <rect x="208" y="72" width="10" height="68" fill="#9fc6cf"/>${at(218, 100, .72, bowl(34, 36) + knob(34) + hook(34))}
    <path d="M146 100H166V93L180 106L166 119V112H146Z" fill="#e09d62"/>
    ${T(84, 169, 'いきものの からだ', 12.5)}${T(238, 157, 'それを まねた', 12.5)}${T(238, 173, 'ゴムの どうぐ', 12.5)}`);

  // ---------- 2つの ぶぶん ----------
  add('scb-parts', '320 224', 'きゅうばんは 2つの ぶぶんで できて いる。ゴムの おわん（すいつく ところ）と、それを もつ つまみや かなぐ。こうじょうの ものは かなぐに くうきの とおりみちが ある', `
    <rect width="156" height="224" fill="#dff0ee"/>${tileCut(0, 28, 224)}<rect x="156" width="164" height="224" fill="#e6dcc8"/><rect x="154" width="4" height="224" fill="${WHITE}"/>
    ${at(28, 104, 1.15, bowl(40, 48) + knob(40) + hook(40))}
    <rect x="158" y="164" width="162" height="60" fill="#cfa06c"/><rect x="158" y="164" width="162" height="7" fill="#e6c193"/><rect x="226" y="164" width="26" height="60" fill="#e6d3b3"/>
    ${at(239, 164, 1, bowl(40, 48), -90)}
    <path d="M222 70H256V128H222Z" fill="${M}"/><path d="M222 70H231V128H222Z" fill="${ML}"/><path d="M214 94H264V108H214Z" fill="${G}"/><path d="M214 94H226V108H214Z" fill="#7a858a"/><path d="M234 62H244V134H234Z" fill="${IN}"/>
    ${arrow(239, 78, 0, 26, AIR, 6)}
    ${tag(72, 24, 'ゴムの おわん', 57, 63)}${tag(122, 62, 'つまみ', 98, 100)}
    ${tag(239, 34, 'くうきの とおりみち', 239, 64)}${tag(292, 82, 'かなぐ', 259, 101)}${tag(239, 200, 'ゴムの おわん', 275, 151)}`);

  // ---------- そとと なかの さ ----------
  add('scb-diff', '320 256', 'きゅうばんを おしつける ちからは、そとの くうきの おす ちからと、なかの うすい くうきの おす ちからの さ', `
    ${bg(256, '#dff0ee')}${tileCut(0, 40, 176)}
    ${dots([[60, 20], [92, 14], [124, 26], [156, 14], [190, 24], [226, 12], [262, 26], [298, 14], [142, 52], [176, 44], [214, 50], [284, 52], [308, 34], [300, 78], [304, 112], [140, 150], [176, 158], [208, 146], [282, 144], [308, 156], [252, 160], [64, 166], [100, 162]], 2.2, '#93b9d3')}
    ${at(40, 90, 1, bowl(72, 66) + knob(72))}${dots([[56, 62], [60, 112], [82, 74]], 2.4)}
    ${arrow(90, 91, 90, 16, '#8fc0dc', 6)}
    ${[[101, 42, 232], [143, 90, 270], [101, 138, 308]].map(([x, y, r]) => arrow(x, y, r, 40, AIR, 10)).join('')}
    ${tag(244, 90, 'そとの くうき', null, null, 13)}${tag(216, 126, 'なかの うすい くうき', 72, 104)}
    <rect y="176" width="320" height="80" fill="#c9b48c"/><rect y="176" width="320" height="4" fill="#e3d2ae"/>
    ${T(24, 203, 'そと', 13)}${T(24, 233, 'なか', 13)}
    <rect x="46" y="188" width="150" height="20" rx="4" fill="${AIR}"/><rect x="46" y="188" width="150" height="6" rx="3" fill="#93b9d3"/><rect x="46" y="218" width="37.500" height="20" rx="4" fill="#cde2e8"/>
    <path d="M85 218H196V238H85Z" fill="${PL}" opacity=".9"/><path d="M83.500 210V242M196 210V242" stroke="${PD}" stroke-width="1.600"/>${T(140, 232.500, 'この さが', 13, '#8c3446', 'middle', 700)}
    ${text2(258, 208, 'おしつける', 'ちから', 14)}`);

  // ---------- 1 おす ----------
  add('scb-way-push', '320 214', 'やりかた1：てで おして なかの くうきを だし、ゴムが もとの かたちに もどろうと する ちからで なかの くうきを うすく する', `
    <rect width="160" height="214" fill="#f3e6d6"/><rect x="160" width="160" height="214" fill="#e7eedd"/>${tileCut(0, 24, 176)}${tileCut(164, 24, 176)}
    <rect y="176" width="320" height="38" fill="#c9a27c"/><rect y="173" width="320" height="4" fill="${WHITE}"/>
    ${at(24, 96, 1, bowl(13, 54) + knob(13))}${at(63, 98, 1, hand())}
    ${arrow(48, 26, 25, 13, AIR, 6)}${arrow(48, 164, 155, 13, AIR, 6)}${dots([[62, 22], [40, 14], [58, 10], [62, 158], [66, 168]], 2)}
    ${arrow(100, 62, 270, 24, '#e09d62', 8)}
    ${at(188, 96, 1, bowl(44, 48) + knob(44))}${dots([[200, 78], [212, 100], [198, 116]], 2)}
    ${arrow(248, 48, 60, 20, PD, 6)}${arrow(248, 144, 120, 20, PD, 6)}
    ${tag(98, 134, 'くうきが でる')}
    ${tag(222, 24, 'なかが うすい', 206, 84)}
    ${T(80, 200, 'おす', 14)}${next(156, 195)}${T(240, 200, 'ゴムが もどる', 14)}`);

  // ---------- 2 レバー ----------
  {
    const lev = (x, on) => at(x, 100, 1, `<path d="M0 -52Q30 -50 38 -14H46V14H38Q30 50 0 52Z" fill="${M}"/><path d="M0 -52Q30 -50 38 -14H46V-4H36Q26 -34 0 -40Z" fill="${ML}"/><path d="M0 -42Q22 -36 31 -8V8Q22 36 0 42Z" fill="#5d6c75"/>
      ${on ? `<path d="M0 -48Q14 -34 26 -9V9Q14 34 0 48Z" fill="${P}"/><path d="M0 48Q14 34 26 9V0Q12 28 0 36Z" fill="${PD}"/><path d="M0 -35Q10 -22 18 0Q10 22 0 35Z" fill="${IN}"/><path d="M22 -5H64V5H22Z" fill="${G}"/>` : `<path d="M0 -48H4Q8 -30 9 0Q8 30 4 48H0Z" fill="${P}"/><path d="M0 48H4Q8 30 9 0H4Q5 28 0 40Z" fill="${PD}"/><path d="M0 -34Q3 0 0 34Z" fill="${IN}"/><path d="M7 -5H56V5H7Z" fill="${G}"/>`}
      ${on ? `<g transform="translate(60 0) rotate(96)">` : `<g transform="translate(54 0) rotate(-38)">`}<path d="M-13 -9Q0 -14 10 -7L58 -6Q64 0 58 6L10 8Q0 13 -11 9Q-15 0 -13 -9Z" fill="${Y}"/><path d="M58 6L10 8Q0 13 -11 9L-13 4Q20 6 61 3Z" fill="${YD}"/><circle r="4" fill="${G}"/></g>`);
    add('scb-way-lever', '320 220', 'やりかた2：レバーを たおすと、きゅうばんの まんなかが ひきあげられて、なかの へやが ひろがり、くうきが うすく なる', `
      <rect width="160" height="220" fill="#dfeaf0"/><rect x="160" width="160" height="220" fill="#f3e6d6"/>${tileCut(0, 26, 186, '#8fb7a4')}${tileCut(164, 26, 186, '#8fb7a4')}
      <rect y="182" width="320" height="38" fill="#b9a07c"/><rect y="180" width="320" height="4" fill="${WHITE}"/>
      ${lev(26, 0)}${lev(190, 1)}${dots([[196, 88], [200, 106]], 1.9)}
      ${line('M134 74Q146 100 132 126', '#e09d62', 5)}<path d="M126 136L126 119L140 126Z" fill="#e09d62"/>
      ${arrow(292, 84, 90, 30, PD, 7)}
      ${tag(82, 20, 'レバー まえ', null, null, 12.5)}${tag(240, 20, 'レバーを たおす', null, null, 12.5)}${tag(280, 62, 'ひっぱる')}
      ${T(80, 205, 'なかは せまい', 13)}${next(156, 200)}${T(240, 205, 'なかが ひろがる', 13)}`);
  }

  // ---------- 3 ポンプ ----------
  // てもちの どうぐ。(0,0) が ガラスの めん、まんなか。up=ピストンの でている ながさ
  const pump = (up, red = 0) => `<path d="M-15 ${-66 - up}H15V-60H-15Z" fill="${Y}"/><path d="M5 ${-66 - up}H15V-60H5Z" fill="${YD}"/>${red ? `<path d="M-15 -79H15V-69H-15Z" fill="#d23c2e"/>` : ''}<path d="M-23 ${-76 - up}Q-23 ${-80 - up} -18 ${-80 - up}H18Q23 ${-80 - up} 23 ${-76 - up}V${-66 - up}H-23Z" fill="${G}"/><path d="M-18 ${-78 - up}H12" stroke="#7a858a" stroke-width="2.500" stroke-linecap="round"/><path d="M-26 -66H26V-30H-26Z" fill="${M}"/><path d="M-26 -66H-14V-30H-26Z" fill="${ML}"/><path d="M14 -66H26V-30H14Z" fill="#6f7f88"/><path d="M-30 -68H30V-61H-30Z" fill="#6f7f88"/>`;
  const dome = `<path d="M-92 0Q-88 -34 -40 -38H40Q88 -34 92 0Z" fill="${G}"/><path d="M-84 -10Q-74 -30 -38 -33H20" stroke="#858f94" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  add('scb-way-pump', '320 236', 'やりかた3：てで もつ ガラスはこびの きゅうばんは、ピストンを なんかいも おしこんで、なかの くうきを ぬく', `
    ${bg(236, '#e4e0d2')}<path d="M0 30H320M0 78H320M0 126H320" stroke="#d6d0bd" stroke-width="3"/><path d="M236 14H306V94H236Z" fill="#b7d9e6"/><path d="M271 14V94M236 54H306" stroke="${WHITE}" stroke-width="4"/><path d="M236 14H306V94H236Z" fill="none" stroke="#b0835a" stroke-width="5"/>
    <rect y="184" width="320" height="52" fill="#b98f62"/><rect y="184" width="320" height="6" fill="#d3ad80"/><rect x="10" y="168" width="300" height="16" fill="#a9d3e0"/><rect x="10" y="168" width="300" height="5" fill="#dff3f7"/>
    ${at(140, 168, 1, `<path d="M-60 -34V-52Q-60 -60 -52 -60H-26M60 -34V-52Q60 -60 52 -60H26" stroke="${RED}" stroke-width="10" fill="none"/>` + dome + `<path d="M-70 0Q-64 -20 -36 -24H36Q64 -20 70 0Z" fill="${IN}"/><path d="M-5 -38H5V-22H-5Z" fill="${IN}"/>` + pump(14))}
    ${dots([[104, 160], [140, 156], [178, 161]], 2.2)}${arrow(140, 134, 0, 14, AIR, 5)}
    <path d="M122 0H158V52H122Z" fill="#5f9f7f"/><path d="M148 0H158V52H148Z" fill="#47836a"/><path d="M126 52H154V70H126Z" fill="${SD}"/><path d="M118 48H162V56H118Z" fill="${WHITE}"/><path d="M126 64Q112 68 111 80V96Q112 102 118 101T126 101T140 102T154 101T168 97V80Q168 68 154 64Z" fill="${SK}"/><path d="M160 67Q168 70 168 80V97Q166 102 158 101Q162 84 160 67Z" fill="${SD}"/>${line('M125 80V99M139 80V100M153 80V99', SD, 2)}
    ${arrow(190, 80, 180, 34, '#e09d62', 9)}${arrow(210, 80, 180, 34, '#e09d62', 9)}
    <path d="M114 120H100V126H114Z" fill="#6f7f88"/>${arrow(66, 122, 270, 22, AIR, 7)}${dots([[52, 114], [44, 126], [56, 134], [32, 116]], 2.2)}
    ${tag(268, 116, 'なんかいも')}${tag(268, 138, 'おしこむ')}${tag(46, 92, 'くうき')}
    ${T(160, 216, 'ピストンで くうきを ぬく', 14)}`);

  // ---------- 4 エジェクタ ----------
  add('scb-ejector', '320 240', 'やりかた4：こうじょうの しんくう エジェクタ。あっしゅくくうきを ノズルから いきおいよく ふきこむと、まわりの くうきが まきこまれて ひきだされ、きゅうばんの なかが うすく なる', `
    ${bg(240, '#dfe3e0')}<path d="M0 8H320V20H0Z" fill="#b9c2c2"/><path d="M30 20V44M286 20V44" stroke="#b9c2c2" stroke-width="8"/>
    <path d="M0 208H320V240H0Z" fill="#6f7f88"/><path d="M0 204H320V211H0Z" fill="${G}"/>${[16, 52, 88, 124, 160, 196, 232, 268, 304].map(x => `<circle cx="${x}" cy="225" r="8" fill="#93a1a7"/>`).join('')}
    <path d="M12 58H120L148 70H308V110H184V136H136V120H12Z" fill="#8d9ca4"/><path d="M12 58H120L148 70H308V76H146L118 64H12Z" fill="${ML}"/>
    <path d="M12 70H114L146 82H308V98H172V138H148V108H12Z" fill="#f2f7f8"/>
    <path d="M12 70H92L126 86V94L92 108H12Z" fill="${Y}"/><path d="M12 78H88L128 88V92L88 101H12Z" fill="#dcecf4"/><path d="M12 101H88L126 92V94L92 108H12Z" fill="${YD}"/>
    ${dots([[18, 84], [26, 92], [34, 83], [42, 95], [50, 86], [58, 93], [66, 83], [74, 94], [82, 87], [92, 91], [100, 87], [20, 96], [64, 97], [48, 80], [80, 81]], 2)}
    ${arrow(172, 90, 90, 40, AIR, 7)}${arrow(292, 90, 90, 84, AIR, 8)}
    ${line('M160 128V112Q160 100 172 98', '#8fc0dc', 5)}<path d="M168 91L184 97L170 105Z" fill="#8fc0dc"/>
    ${at(160, 180, 1, bowl(42, 42), -90)}<path d="M146 132H174V144H146Z" fill="${G}"/><path d="M155 132H165V150H155Z" fill="${IN}"/>${arrow(160, 142, 0, 14, '#8fc0dc', 5)}${dots([[142, 172], [178, 172]], 2)}
    <path d="M108 180H212V204H108Z" fill="#cfa06c"/><path d="M108 180H212V186H108Z" fill="#e6c193"/><path d="M196 180H212V204H196Z" fill="#b0835a"/>
    ${tag(62, 42, 'あっしゅく くうき', 40, 88)}${tag(248, 42, 'まきこんで そとへ', 272, 90)}${tag(48, 144, 'ノズル', 106, 100)}
    ${tag(258, 140, 'なかの くうきが', 170, 156)}${tag(258, 164, 'ひきだされる')}`);

  // ---------- あかい せん ----------
  add('scb-redline', '320 226', 'ポンプの つまみに あかい せんが ある。せんが かくれて いれば だいじょうぶ。くうきが もどって きて あかい せんが みえたら、みえなく なるまで おしなおす', `
    <rect width="158" height="226" fill="#dcebe4"/><rect x="158" width="162" height="226" fill="#f6dfcc"/>
    <path d="M0 178H320V226H0Z" fill="#a9b4b2"/><rect y="166" width="320" height="13" fill="#a9d3e0"/><rect y="166" width="320" height="4" fill="#dff3f7"/><rect x="157" width="3" height="226" fill="${WHITE}"/>
    ${at(79, 166, .74, dome + pump(4))}${at(239, 166, .74, dome + pump(26, 1))}
    ${arrow(194, 100, 180, 28, '#e09d62', 9)}
    ${dots([[176, 158], [186, 148], [174, 142], [306, 156], [298, 146], [308, 140]], 2)}
    ${tag(79, 26, 'せんが みえない', null, null, 13)}${tag(239, 26, 'あかい せんが みえた', 249, 111, 12.5)}
    ${ok(79, 64)}
    ${T(79, 206, 'だいじょうぶ', 14)}${T(239, 206, 'おしなおす', 14)}`);

  // ---------- ちからの じょうげん ----------
  add('scb-limit', '320 236', 'しんくうで すいつく ちからは、1へいほうミリメートルに さいだい 0.1ニュートン。1センチ しかくでは 10ニュートン、やく 1キロの おもり。そとの くうきの おす ちからより つよく ならない', `
    ${bg(236, '#dbe6ea')}<path d="M0 198H320V236H0Z" fill="#c2a681"/><path d="M0 194H320V200H0Z" fill="#e0c8a4"/>
    <path d="M0 0H176V22H0Z" fill="#8fc0d0"/><path d="M0 0H176V6H0Z" fill="#dff3f7"/><path d="M0 22H176V26H0Z" fill="#6fa3b5"/><path d="M166 0H176V26H166Z" fill="#b9dde6"/>
    <path d="M78 26H98V34H78Z" fill="${P}"/><path d="M92 26H98V34H92Z" fill="${PD}"/><path d="M82 34H94V42H82Z" fill="${G}"/>${line('M88 42V58', M, 4)}
    <path d="M88 56a13 13 0 1 0 .1 0zM88 63a6 6 0 1 1 -.1 0z" fill="#5d6c75" fill-rule="evenodd"/><path d="M72 80H104V92H72Z" fill="#6f7f88"/><path d="M40 96Q40 90 48 90H128Q136 90 136 96L142 168Q142 176 134 176H42Q34 176 34 168Z" fill="#6f7f88"/><path d="M40 96Q40 90 48 90H62L54 176H42Q34 176 34 168Z" fill="#93a1a7"/><path d="M122 90H128Q136 90 136 96L142 168Q142 176 134 176H122Z" fill="#54626a"/>${T(88, 143, '1キロ', 24, '#fff', 'middle', 700)}
    ${shadow(88, 206, 48, 5)}
    ${arrow(64, 40, 20, 24, AIR, 6)}${arrow(112, 40, -20, 24, AIR, 6)}
    ${tag(240, 54, '1センチ しかく', 97, 30)}
    <rect x="178" y="78" width="136" height="106" rx="10" fill="#f6ecd6"/><rect x="178" y="78" width="136" height="26" rx="10" fill="${AIR}"/><path d="M178 94H314V104H178Z" fill="${AIR}"/>${T(246, 96, 'しんくうでも', 13.5, '#fff')}
    ${T(246, 123, 'これが いちばん つよい', 11.5)}${T(246, 148, '10ニュートン', 17, '#8c4030', 'middle', 700)}${T(246, 173, '（1ミリ しかく 0.1）', 11.5)}
    ${T(160, 223, 'そとの くうきが おす ちからまで', 13.5)}`);

  // ---------- おふろ・だいどころの フック ----------
  {
    const hk = (x, y) => face(x, y, 19, ['#dbe7ea', '#ffffff', '#93aab3']) + line(`M${x} ${y + 4}V${y + 26}q0 9 9 9t9 -8`, '#6f7f88', 5) + line(`M${x - 1} ${y + 4}V${y + 25}`, ML, 1.6);
    add('scb-use-hook', '320 256', 'おふろや だいどころの フック。つけられるのは、きゅうばんより おおきい タイル、プラスチック、ぬった きんぞく、とうめいな ガラス。くうきが はいると はずれやすい', `
      <rect width="160" height="112" fill="#8fc0c8"/><path d="M0 4H160M0 82H160M12 0V112M104 0V112" stroke="#d5eaec" stroke-width="4"/>
      <rect x="160" width="160" height="112" fill="#f0cf9a"/><path d="M160 0H320V8H160Z" fill="#f8e0b8"/><path d="M168 98H312" stroke="#dcb77c" stroke-width="4" stroke-linecap="round"/>
      <rect y="112" width="160" height="112" fill="#b9574a"/><path d="M0 112H38L12 224H0Z" fill="#cc7364"/><path d="M58 112H70L44 224H32Z" fill="#cc7364"/><circle cx="10" cy="122" r="3" fill="#8f3f34"/><circle cx="150" cy="122" r="3" fill="#8f3f34"/>
      <rect x="160" y="112" width="160" height="112" fill="#bfe0ec"/><path d="M160 196Q200 176 236 192T320 184V224H160Z" fill="#a5cf9f"/><path d="M172 170L204 124M296 214L314 188" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>
      <path d="M160 0V224M0 112H320" stroke="${WHITE}" stroke-width="4"/>
      ${hk(26, 34)}<g transform="translate(-32)"><path d="M67 68Q56 78 58 104H88Q90 78 76 68Z" fill="${Y}"/><path d="M76 68Q90 78 88 104H78Q80 82 70 68Z" fill="${YD}"/></g>
      ${hk(186, 34)}<g transform="translate(-32)"><path d="M228 64V88" stroke="#6b5a4c" stroke-width="4"/><path d="M215 86H241Q241 104 228 104T215 86Z" fill="#5d6c75"/></g>
      ${hk(26, 142)}<circle cx="38" cy="196" r="15" fill="none" stroke="#e8c9a0" stroke-width="7"/>
      ${hk(182, 142)}<g transform="translate(-36)"><path d="M227 176L218 188H240L231 176" stroke="#5f9f7f" stroke-width="3" fill="none"/><path d="M212 188H246V210Q229 216 212 210Z" fill="#7fb894"/><path d="M236 188H246V210Q241 212 236 212Z" fill="#5f9f7f"/></g>
      ${tag(122, 98, 'タイル')}${tag(272, 98, 'プラスチック')}${tag(108, 210, 'ぬった きんぞく', null, null, 11.5)}${tag(262, 208, 'とうめいな ガラス', null, null, 11.5)}
      ${ok(142, 18)}${ok(302, 18)}${ok(142, 130)}${ok(302, 130)}
      <rect y="224" width="320" height="32" fill="#d8bd97"/>${T(160, 245, 'くうきが はいると はずれやすい', 13)}`);
  }

  // ---------- すいそう ----------
  {
    const fish = (x, y, s, c, d) => at(x, y, s, `<path d="M-12 0L-26 -10Q-22 0 -26 10Z" fill="${d}"/><path d="M-16 0Q0 -15 20 0Q0 14 -16 0Z" fill="${c}"/><path d="M-4 -7Q2 -15 9 -13L8 -5Z" fill="${d}"/><path d="M-10 2Q4 5 18 1Q0 13 -10 2Z" fill="${d}" opacity=".5"/><circle cx="12" cy="-1.500" r="1.700" fill="${INK}"/>`);
    add('scb-use-tank', '320 238', 'ねったいぎょの すいそうでは、ちいさな きゅうばんを キスゴムと よび、ヒーターや センサーの コードを ガラスの うちがわに とめる', `
      ${bg(238, '#e6d3bd')}<path d="M0 206H320V238H0Z" fill="#8f6b4c"/><path d="M0 206H320V212H0Z" fill="#b08a66"/>
      <rect x="24" y="24" width="272" height="182" rx="4" fill="#d9edf1"/><rect x="30" y="42" width="260" height="160" fill="#7fbdd2"/><path d="M30 42H290V48H30Z" fill="#c3e4ee"/><path d="M30 120H290V202H30Z" fill="#6aaec6" opacity=".6"/>
      <path d="M30 186Q110 176 180 184T290 180V202H30Z" fill="#dcc494"/>
      ${line('M262 186q-12 -20 0 -40t-2 -38M276 184q10 -18 0 -36t2 -26M246 186q8 -14 0 -28', '#4f8f68', 6)}${line('M196 186q-8 -12 0 -24', '#68a880', 5)}
      ${line('M74 86V30Q74 14 92 14H320', '#3f4448', 3)}${line('M136 122V34Q136 20 150 20H320', '#6b7276', 2.4)}
      <rect x="65" y="84" width="18" height="92" rx="8" fill="#3f4448"/><rect x="68" y="92" width="5" height="76" rx="2.500" fill="#767f84"/><path d="M65 160H83V166H65Z" fill="${RED}"/>
      <rect x="131" y="116" width="10" height="26" rx="4" fill="#3f4448"/>
      ${[[74, 104], [74, 148], [136, 84]].map(([x, y]) => `${face(x, y, 12)}`).join('')}${line('M74 97V111M74 141V155M136 77V91', '#3f4448', 3)}
      ${fish(214, 96, 1.1, '#e8934a', '#c9702f')}${fish(186, 152, .8, '#f0cf73', '#c4972c')}${fish(236, 134, .7, '#e8934a', '#c9702f')}
      <circle cx="248" cy="84" r="2.400" fill="#e6f4f8"/><circle cx="252" cy="74" r="1.800" fill="#e6f4f8"/>
      <path d="M36 54V194" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/><rect x="22" y="22" width="276" height="7" rx="3" fill="#6f7f88"/>
      ${tag(204, 60, 'キスゴム', 142, 80, 13)}${tag(116, 168, 'ヒーター', 79, 130)}${tag(106, 66, 'コード', 74, 58)}${tag(180, 114, 'センサー', 139, 128)}
      ${T(160, 227, 'ガラスの うちがわに とめる', 13, '#fff')}`);
  }

  // ---------- くるまの スマホホルダー ----------
  add('scb-use-car', '320 232', 'くるまの スマホホルダーの ゲルきゅうばん。ダッシュボードの ほそかい でこぼこもよう（シボ）が あさければ とめられる。すいつきが よわく なったら みずで あらう', `
    ${bg(232, '#bfdcea')}<path d="M0 84Q60 66 130 82T320 74V130H0Z" fill="#9cc79a"/><path d="M120 126L150 82H166L214 126Z" fill="#a9b4b8"/><path d="M157 84L160 126" stroke="#fff" stroke-width="2.500" stroke-dasharray="7 6"/>
    <path d="M0 0H320V12H0Z" fill="#4a4f52"/><path d="M0 0H34L6 126H0Z" fill="#5d6468"/><path d="M130 10H200V24Q165 34 130 24Z" fill="#3f4448"/><path d="M136 13H194V22Q165 29 136 22Z" fill="#a9c1cc"/>
    <path d="M0 122Q120 102 320 118V232H0Z" fill="#6f777c"/><path d="M0 122Q120 102 320 118V126Q120 110 0 131Z" fill="#8d969b"/><path d="M0 190Q160 178 320 188V232H0Z" fill="#565d62"/>
    ${dots(Array.from({ length: 62 }, (_, i) => [f(6 + (i * 191.7) % 310), f(136 + (i * i * 7.3 + i * 13) % 48)]), 1.2, '#5a6166')}
    ${line('M238 232A58 58 0 0 1 320 154', '#2f3336', 11)}${line('M241 224A58 58 0 0 1 316 153', '#5d6468', 2.4)}
    <path d="M66 138Q68 118 92 116H118Q142 118 144 138Q105 146 66 138Z" fill="#a994c4"/><path d="M72 132Q76 120 94 119H108Q84 122 80 137Z" fill="#cfc0e0"/><path d="M130 121Q142 126 144 138Q130 142 116 143Q132 134 130 121Z" fill="#8a74a8"/>
    <path d="M100 118V84H110V118Z" fill="#3f4448"/><path d="M72 28H138V94H72Z" fill="#2f3336"/><rect x="76" y="32" width="58" height="58" rx="3" fill="#9cc3d0"/><path d="M76 74L98 58L112 66L134 48V87Q134 90 131 90H79Q76 90 76 87Z" fill="#c9dfc0"/>${line('M84 86Q84 66 104 68T124 44', RED, 3)}<circle cx="124" cy="42" r="4" fill="${RED}"/><path d="M68 40H76V60H68ZM134 40H142V60H134Z" fill="#6b7276"/>
    <circle cx="206" cy="152" r="33" fill="${WHITE}"/><circle cx="206" cy="152" r="30" fill="#e6dcc8"/><path d="M177 146Q206 136 235 146V156Q231 148 224 154T213 154T202 154T191 154T180 154T177 156Z" fill="#a994c4"/><path d="M177 156Q182 160 186 156T197 156T208 156T219 156T230 156L235 157A30 30 0 0 1 177 158Z" fill="#6f777c"/>
    ${line('M145 139L175 147', WHITE, 2)}
    ${tag(218, 54, 'ゲルきゅうばん', 136, 126)}${tag(206, 100, 'あさい シボなら とまる', 206, 157, 11.5)}
    ${drop(24, 212, 5, 0, '#a9d3e6')}${drop(40, 216, 4, 0, '#a9d3e6')}${T(136, 217, 'よわく なったら みずで あらう', 12, '#fff')}`);

  // ---------- ガラスを はこぶ ----------
  add('scb-use-glass', '320 250', 'ガラスや てつの いたを はこぶ きゅうばん。TRUSCOの ものは さいだい 30キロ（めやす）。6インチの カップで さいだい 32キロでも、はなれる ちからの 3ぶんの1までしか かけない', `
    ${bg(250, '#cfe0ea')}<path d="M0 60H40V190H0ZM126 40H168V190H126Z" fill="#b2c8d6"/><path d="M8 72h9v11h-9zM23 72h9v11h-9zM8 96h9v11h-9zM23 96h9v11h-9zM134 54h9v11h-9zM150 54h9v11h-9zM134 78h9v11h-9zM150 78h9v11h-9z" fill="#e3eef5"/><path d="M0 188H176V250H0Z" fill="#b9b3a4"/>
    ${shadow(84, 204, 60, 6)}${person(84, 202, 2.9, { top: '#5f9f7f', bottom: '#5a5f70', arm: '<path d="M-6 -21L-12 -16.500L-10.500 -14M6 -21L12 -16.500L10.500 -14" stroke="#47836a" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' })}
    <path d="M58 98Q58 78 84 78T110 98Z" fill="${Y}"/><path d="M96 80Q110 84 110 98H100Q102 88 96 80Z" fill="${YD}"/><rect x="53" y="95" width="62" height="6" rx="3" fill="${YD}"/>
    <path d="M14 132H154V196H14Z" fill="#d9f0f5" opacity=".6"/><path d="M14 132H154V196H14Z" fill="none" stroke="#7fb2c6" stroke-width="3"/><path d="M24 184L52 140M36 188L46 172M126 188L146 156" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    ${[54, 114].map(x => `${face(x, 148, 11, [G, '#8d9ca4', '#2f3336'])}${face(x, 180, 11, [G, '#8d9ca4', '#2f3336'])}<rect x="${x - 4}" y="146" width="8" height="36" rx="4" fill="${RED}"/><circle cx="${x}" cy="164" r="7" fill="${SK}"/>${line(`M${x - 5} 161h10M${x - 6} 165h11`, SD, 1.2)}`).join('')}
    <rect x="174" width="146" height="250" fill="#efdfc6"/><rect x="172" width="3" height="250" fill="${WHITE}"/>
    ${T(247, 24, '6インチの カップ', 13)}
    ${face(212, 62, 26, [G, '#8d9ca4', '#2f3336'])}<rect x="205" y="42" width="13" height="40" rx="6" fill="${RED}"/>${text2(278, 58, 'さいだい', '32キロ', 14)}
    ${T(247, 118, 'はなれる ちから', 13)}<rect x="188" y="128" width="117" height="26" rx="5" fill="#cbbfa9"/><path d="M193 128H227V154H193Q188 154 188 149V133Q188 128 193 128Z" fill="#2e8a63"/><path d="M227 128V154M266 128V154" stroke="#efdfc6" stroke-width="2"/>
    ${line('M207 172V160', '#2e8a63', 3)}<path d="M201 164L207 156L213 164Z" fill="#2e8a63"/>${text2(247, 188, 'つかうのは', '3ぶんの1まで', 13)}
    ${T(86, 222, 'さいだい 30キロ', 14)}${T(86, 240, '（トラスコ、めやす）', 11.5)}`);

  // ---------- ロボット ----------
  {
    const rob = (x, y, c) => `<path d="M${x - 9} 18H${x + 9}V${y - 34}H${x - 9}Z" fill="${M}"/><path d="M${x - 9} 18H${x - 3}V${y - 34}H${x - 9}Z" fill="${ML}"/><path d="M${x - 15} ${y - 48}H${x + 15}V${y - 36}H${x - 15}Z" fill="${G}"/><path d="M${x - 12} ${y - 36}H${x + 12}L${x + 15} ${y - 28}L${x + 12} ${y - 21}L${x + 28} ${y}H${x - 28}L${x - 12} ${y - 21}L${x - 15} ${y - 28}Z" fill="${c[0]}"/><path d="M${x - 12} ${y - 36}H${x - 6}L${x - 8} ${y - 21}L${x - 18} ${y}H${x - 28}L${x - 12} ${y - 21}L${x - 15} ${y - 28}Z" fill="${c[1]}"/><path d="M${x + 6} ${y - 36}H${x + 12}L${x + 15} ${y - 28}L${x + 12} ${y - 21}L${x + 28} ${y}H${x + 18}L${x + 7} ${y - 21}Z" fill="${c[2]}"/>`;
    add('scb-use-robot', '320 246', 'こうじょうの ロボットの きゅうばんは、つかむ ものに あわせて ゴムを えらぶ。シリコーンゴムは たべものや はんどうたい、ウレタンゴムは だんボールや てついた', `
      <rect width="160" height="246" fill="#dce9e6"/><rect x="160" width="160" height="246" fill="#ece0cb"/><path d="M0 8H320V22H0Z" fill="#e09d62"/><path d="M0 8H320V12H0Z" fill="#f0b980"/>
      <path d="M0 166H320V246H0Z" fill="#6f7f88"/><path d="M0 162H320V169H0Z" fill="${G}"/><rect x="158" y="22" width="4" height="224" fill="${WHITE}"/>
      ${rob(80, 100, ['#f2e6c4', '#fbf5e2', '#d3c193'])}
      <path d="M36 114Q36 96 80 98T124 114Q124 124 80 124T36 114Z" fill="#d79a55"/><path d="M40 108Q48 98 80 98T116 106Q90 102 66 106T40 108Z" fill="#eec189"/>${line('M56 104l8 8M76 102l8 8M96 103l8 8', '#b0763a', 3)}
      <ellipse cx="80" cy="154" rx="40" ry="9" fill="#5b6a86"/><ellipse cx="80" cy="152" rx="40" ry="9" fill="#93a5c4"/><path d="M44 152H116M50 148H110M50 156H110M62 144V160M80 143V161M98 144V160" stroke="#6f81a3" stroke-width="1.200"/>
      ${rob(240, 86, ['#c9634e', '#dd8470', '#a04635'])}
      <path d="M204 86H276V124H204Z" fill="#cfa06c"/><path d="M204 86H276V92H204Z" fill="#e6c193"/><path d="M264 92H276V124H264Z" fill="#b0835a"/><path d="M232 86H246V124H232Z" fill="#e6d3b3"/>
      <path d="M176 154H242V162H176Z" fill="#7a858a"/><path d="M176 154H242V157H176Z" fill="${ML}"/><path d="M176 146H242V152H176Z" fill="#7a858a"/><path d="M176 146H242V148H176Z" fill="${ML}"/>
      <path d="M250 154H312V162H250Z" fill="#c99a5f"/><path d="M250 157H312V159H250Z" fill="#9a6d3c"/><path d="M250 144H312V152H250Z" fill="#dcb47c"/><path d="M250 147H312V149H250Z" fill="#a97b48"/>
      ${T(80, 192, 'シリコーンゴム', 14, '#fff3d0', 'middle', 700)}${T(80, 213, 'たべもの', 12.5, '#fff')}${T(80, 232, 'はんどうたい', 12.5, '#fff')}
      ${T(240, 192, 'ウレタンゴム', 14, '#ffd3c4', 'middle', 700)}${T(240, 213, 'だんボール', 12.5, '#fff')}${T(240, 232, 'てついた・ベニヤ', 12.5, '#fff')}`);
  }

  // ---------- まどふきロボット ----------
  add('scb-use-window', '320 240', 'まどふきロボットは 5500パスカルの ちからで ガラスに くっつく。1きあつ（やく 101300パスカル）の やく 20ぶんの1。おちた ときの ために あんぜんロープが つく', `
    ${bg(240, '#e9d9c0')}<rect y="212" width="320" height="28" fill="#c9a27c"/><rect y="209" width="320" height="4" fill="${WHITE}"/>
    <path d="M12 14H176V196H12Z" fill="#b0835a"/><path d="M12 14H176V20H12Z" fill="#cfa47b"/><path d="M20 22H168V188H20Z" fill="#a9d3e6"/><path d="M20 150Q60 130 100 146T168 140V188H20Z" fill="#8fbf97"/><path d="M8 190H180V200H8Z" fill="#c99a6c"/>
    <path d="M20 22H168V188H20Z" fill="#7c98a4" opacity=".28"/><path d="M28 26H92V136H28Z" fill="#dff3fa" opacity=".75"/><path d="M36 74L66 32M44 86L58 66" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    ${line('M64 104Q78 48 124 52T186 34', RED, 3)}<circle cx="186" cy="34" r="6" fill="#8d9ca4"/><circle cx="185" cy="33" r="2.500" fill="#dfe6e8"/>
    <path d="M34 100H102V168H34Z" fill="#2a2924" opacity=".15"/><rect x="28" y="96" width="70" height="70" rx="11" fill="${G}"/><rect x="32" y="99" width="62" height="60" rx="9" fill="#e4ebec"/><path d="M94 112V150Q94 159 85 159H48Q88 152 94 112Z" fill="#b9c6ca"/><rect x="45" y="120" width="36" height="9" rx="4.500" fill="${AIR}"/><circle cx="63" cy="144" r="5" fill="#5f9f7f"/><path d="M58 98H68V106H58Z" fill="${RED}"/>
    ${tag(252, 34, 'あんぜんロープ', 168, 45)}
    <rect x="200" y="78" width="28" height="112" rx="3" fill="${AIR}"/><rect x="200" y="78" width="8" height="112" rx="3" fill="#93b9d3"/><rect x="262" y="78" width="28" height="112" rx="3" fill="#f6ecd9"/><rect x="262" y="183.900" width="28" height="6.100" fill="${RED}"/>
    ${T(214, 70, '101300', 12)}${T(278, 172, '5500', 13, '#8c4030', 'middle', 700)}${T(276, 70, '20ぶんの1', 12.5)}
    ${T(214, 205, '1きあつ', 12)}${T(276, 205, 'ロボット', 12)}${T(160, 231, 'すうじの たんいは パスカル', 12)}`);

  // ---------- くらべ ----------
  add('scb-table', '320 268', 'きゅうばんの やりかたの くらべ。おして もどる（フック、キスゴム）は つけなおす。レバー（フック、くるまの ホルダー、ガラスはこび）は レバーを あげて つけなおす。ポンプや エジェクタ（ガラスはこび、こうじょう）は あかい せんを みて おしなおすか すいつづける', `
    ${bg(268, '#a9cdd4')}<path d="M0 30H320M0 109H320M0 188H320" stroke="#c9e2e6" stroke-width="3"/>
    ${T(38, 20, 'どうぐ', 12.5)}${T(126, 20, 'やりかたと れい', 12.5)}${T(254, 20, 'くうきが もどったら', 12)}
    ${[['#f8e3e2', 36], ['#f8ecc8', 113], ['#dfe9f2', 190]].map(([c, y]) => `<rect x="6" y="${y}" width="308" height="72" rx="10" fill="${c}"/>`).join('')}
    <rect x="14" y="44" width="8" height="56" rx="2" fill="#8fc0c8"/>${at(22, 72, .5, bowl(38, 46) + knob(38) + hook(38))}
    <rect x="14" y="121" width="8" height="56" rx="2" fill="#8fc0c8"/><path d="M22 124Q42 126 44 142H50V156H44Q42 172 22 174Z" fill="${M}"/><path d="M22 124Q42 126 44 142H50V146H42Q38 132 22 130Z" fill="${ML}"/><path d="M44 142Q54 140 57 148V173Q53 178 49 173V156H44Z" fill="${Y}"/><path d="M53 144L57 148V173Q55 176 53 176Z" fill="${YD}"/>
    ${at(39, 250, .33, dome + pump(26, 1))}<path d="M12 250H67V256H12Z" fill="#8fc0d0"/>
    ${T(124, 66, 'おして もどる', 13.5, '', 'middle', 700)}${T(124, 90, 'フック・キスゴム', 11.5)}
    ${T(124, 136, 'レバー', 13.5, '', 'middle', 700)}${T(124, 155, 'フック・くるま', 11.5)}${T(124, 172, 'ガラスはこび', 11.5)}
    ${T(124, 213, 'ポンプ・エジェクタ', 12, '', 'middle', 700)}${T(124, 232, 'ガラスはこび', 11.5)}${T(124, 249, 'こうじょう', 11.5)}
    ${next(188, 72)}${next(188, 149)}${next(188, 226)}
    ${T(256, 77, 'つけなおす', 13.5)}${text2(256, 145, 'レバーを あげて', 'つけなおす', 13)}${T(256, 210, 'あかい せんを みて', 11.5)}${T(256, 230, 'おしなおす', 13)}${T(256, 250, 'すいつづける', 13)}`);

  // ==================== いきもの ====================
  // うで：とおる てんを なめらかに むすんで、w0 から w1 へ ほそく する。sk があれば かたがわに きゅうばん
  const curve = (pts, K = 4) => {
    const q = [pts[0], ...pts, pts[pts.length - 1]], out = [];
    for (let i = 1; i < q.length - 2; i++) for (let k = 0; k < K; k++) {
      const t = k / K, [a, b, c, d] = [q[i - 1], q[i], q[i + 1], q[i + 2]];
      out.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t)));
    }
    return [...out, pts[pts.length - 1]];
  };
  const limb = (pts, w0, w1, c, { side = 0, under = '', K = 4, cup = ['#fbe3d6', '#c98a74'] } = {}) => {
    const s = curve(pts, K), n = s.length - 1;
    const e = s.map(([x, y], i) => { const [a, b] = [s[Math.max(0, i - 1)], s[Math.min(n, i + 1)]], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, w = (w0 + (w1 - w0) * i / n) / 2; return [x, y, -dy / l * w, dx / l * w, w]; });
    const P1 = e.map(([x, y, u, v]) => [f(x + u), f(y + v)]), P2 = e.map(([x, y, u, v]) => [f(x - u), f(y - v)]), mid = e.map(([x, y]) => [f(x), f(y)]);
    const poly = (a, b) => `M${a.map(p => p.join(' ')).join('L')}L${b.slice().reverse().map(p => p.join(' ')).join('L')}Z`;
    const end = `<circle cx="${mid[n][0]}" cy="${mid[n][1]}" r="${f(w1 / 2)}" fill="${c}"/>`;
    // きゅうばんは まるい はしの 点線で ならべる（さきに いくほど ちいさく）
    const m = e.slice(1).map(([x, y, u, v]) => `${f(x + u * .6 * side)} ${f(y + v * .6 * side)}`), k3 = Math.ceil(m.length / 3);
    const sk = side && cup ? `<g fill="none" stroke-linecap="round">${[0, 1, 2].map(k => { const d = `M${m.slice(k * k3, (k + 1) * k3 + 1).join('L')}`, w = f((w0 + (w1 - w0) * (k + .4) / 3) * .46); return `<path d="${d}" stroke="${cup[0]}" stroke-width="${w}" stroke-dasharray="0 ${f(w * 1.15)}"/>${w > 5 ? `<path d="${d}" stroke="${cup[1]}" stroke-width="${f(w * .4)}" stroke-dasharray="0 ${f(w * 1.15)}"/>` : ''}`; }).join('')}</g>` : '';
    return `<path d="${poly(P1, P2)}" fill="${c}"/>${end}${under ? `<path d="${poly(side < 0 ? P2 : P1, mid)}" fill="${under}"/>` : ''}${sk}`;
  };
  const lens = (id, x, y, r, inner) => `<defs><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath></defs><circle cx="${x}" cy="${y}" r="${r + 4}" fill="${WHITE}"/><g clip-path="url(#${id})">${inner}</g>`;

  // ---------- タコ ----------
  {
    const O = '#c9634e', D = '#a84a3a', L = '#dd8470', A = (p, s, c = O) => limb(p, 17, 3, c, { side: s, K: 3 });
    add('scb-octopus', '320 256', 'タコの あしには まるい きゅうばんが ならぶ。ふちを おしつけ、まわりの きんにくを ちぢめて なかの おす ちからを よわく する。ミズダコには やく 2240この きゅうばんが ある', `
      ${bg(256, '#5f9fb8')}<path d="M0 0H320V70Q200 40 0 84Z" fill="#79b5c9"/><path d="M0 168Q80 138 180 160T320 150V256H0Z" fill="#6f8a86"/><path d="M0 190Q90 160 190 184T320 176V256H0Z" fill="#8a9a8c"/>
      ${line('M14 170q-8 -20 2 -36t-2 -34M26 172q6 -16 -2 -32', '#4f8f78', 6)}
      ${A([[88, 112], [58, 104], [34, 84], [24, 60], [34, 46], [42, 56]], -1, D)}${A([[132, 112], [160, 104], [176, 84], [180, 60], [168, 50], [162, 60]], 1, D)}
      ${A([[88, 122], [56, 126], [30, 118], [12, 126], [14, 142], [26, 140]], -1)}${A([[132, 122], [160, 126], [184, 118], [198, 104], [208, 112], [200, 120]], 1)}
      ${A([[92, 130], [66, 148], [44, 160], [22, 166], [16, 182], [28, 184]], -1)}${A([[128, 130], [152, 148], [168, 164], [188, 172], [198, 186], [186, 192]], 1)}
      ${A([[102, 134], [94, 160], [78, 178], [58, 188], [54, 202], [68, 204]], -1)}${A([[118, 134], [124, 162], [136, 180], [154, 190], [158, 204], [144, 208]], 1)}
      <path d="M82 118Q78 100 88 88Q70 72 74 48Q80 18 110 18T146 48Q150 72 132 88Q142 100 138 118Q132 138 110 140T82 118Z" fill="${O}"/><path d="M146 48Q150 72 132 88Q142 100 138 118Q132 138 110 140Q132 120 122 92Q138 70 128 24Q144 34 146 48Z" fill="${D}"/><path d="M84 46Q88 28 104 25" stroke="#eba08e" stroke-width="6" fill="none" stroke-linecap="round"/>
      ${[94, 126].map(x => `<circle cx="${x}" cy="92" r="9" fill="${L}"/><circle cx="${x}" cy="92" r="6" fill="#f6e3b0"/><rect x="${x - 4.5}" y="90.200" width="9" height="3.600" rx="1.800" fill="${INK}"/>`).join('')}
      ${lens('scb-octopus-c', 258, 140, 44, `<rect x="210" y="90" width="100" height="100" fill="#cfe3e8"/><path d="M210 90H310V116Q290 118 284 134Q282 152 292 164L284 168Q258 160 232 168L224 164Q234 152 232 134Q226 118 210 116Z" fill="${O}"/><path d="M236 164Q246 158 248 146Q250 132 258 132T268 146Q270 158 280 164Q258 160 236 164Z" fill="${IN}"/><path d="M224 164Q236 154 246 157Q240 165 230 168ZM292 164Q280 154 270 157Q276 165 286 168Z" fill="#f3b8a6"/><path d="M210 166H310V190H210Z" fill="#7d8c80"/><path d="M210 166H310V170H210Z" fill="#a3b0a2"/>${line('M242 126Q238 138 240 148M274 126Q278 138 276 148M248 122Q258 116 268 122', '#eba08e', 2.6)}`)}
      ${arrow(230, 154, 180, 14, WHITE, 5)}${arrow(286, 154, 180, 14, WHITE, 5)}
      ${T(258, 24, 'ミズダコ', 14, '#fff')}${T(258, 46, 'やく 2240こ', 16, '#fff', 'middle', 700)}
      ${tag(254, 76, 'きんにくを ちぢめる', 258, 122, 11.5)}${tag(256, 206, 'ふちを おしつける', 285, 162, 11.5)}
      <rect y="224" width="320" height="32" fill="#5d6f6b"/>${T(160, 245, 'なかの おす ちからが よわく なる', 13.5, '#fff')}`);
  }

  // ---------- イカ ----------
  {
    const R = '#b8554c', D = '#93403b', L = '#d27c70', c = [218, 160], ring = (n, r1, r2, w) => Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI, q = (r, d) => `${f(c[0] + r * Math.cos(a + d))} ${f(c[1] + r * Math.sin(a + d))}`; return `M${q(r1, -w)}L${q(r2, 0)}L${q(r1, w)}Z`; }).join('');
    add('scb-squid', '320 232', 'アメリカオオアカイカの ながい うでの きゅうばんには、するどい「は」の わが ついて いる。はは たんぱくしつで できて いる', `
      ${bg(232, '#3f6d8c')}<path d="M0 0H320V34Q160 70 0 40Z" fill="#5689a6"/><path d="M0 196Q100 176 200 200T320 192V232H0Z" fill="#2f556f"/>
      ${[[28, 150, 1.2], [60, 128, 1.6], [150, 112, 1.2], [300, 210, 1.5], [96, 208, 1.4], [16, 100, 1.4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#a9cbd9"/>`).join('')}
      ${limb([[144, 58], [190, 42], [236, 30], [276, 32], [288, 38]], 6, 5, L)}${limb([[144, 70], [190, 88], [240, 78], [276, 70], [288, 68]], 6, 5, L)}
      ${limb([[272, 32], [286, 36], [306, 46]], 13, 4, L, { side: 1, cup: ['#fbe3d6', D] })}${limb([[272, 71], [288, 68], [308, 58]], 13, 4, L, { side: -1, cup: ['#fbe3d6', D] })}
      ${[[46, 28, D], [52, 40, D], [80, 104, D], [74, 92, D], [56, 50, R], [70, 84, R], [60, 58, R], [66, 74, R]].map(([y1, y2, k], i) => limb([[142, 60 + (i % 4)], [168, y1 + (y1 < 64 ? 4 : -4)], [192 + (i % 3) * 6, y2]], 9, 2, k)).join('')}
      <path d="M50 64Q36 26 8 40Q22 52 14 64Q22 76 8 90Q36 102 50 64Z" fill="${D}"/><path d="M14 64Q46 34 122 42Q128 64 122 86Q46 94 14 64Z" fill="${R}"/><path d="M14 64Q60 74 125 70Q125 78 122 86Q46 94 14 64Z" fill="${D}"/><path d="M42 54Q74 46 110 48" stroke="${L}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M120 48Q136 46 150 54V76Q136 84 120 80Q126 64 120 48Z" fill="${R}"/><path d="M121 72Q138 76 150 70V76Q136 84 120 80Z" fill="${D}"/><circle cx="136" cy="64" r="7" fill="#f3e3bd"/><circle cx="136.500" cy="64" r="4.400" fill="${INK}"/><circle cx="135" cy="62" r="1.300" fill="#fff"/>
      <path d="M286 72L262 126M276 74L176 126" stroke="${WHITE}" stroke-width="1.600" opacity=".75"/>
      <circle cx="${c[0]}" cy="${c[1]}" r="60" fill="${WHITE}"/><circle cx="${c[0]}" cy="${c[1]}" r="56" fill="#e3a79a"/><path d="M${c[0] + 40} ${c[1] - 39}A56 56 0 1 1 ${c[0] - 40} ${c[1] + 39}A62 62 0 0 0 ${c[0] + 40} ${c[1] - 39}Z" fill="#c98273"/><circle cx="${c[0]}" cy="${c[1]}" r="42" fill="#d9b56a"/><circle cx="${c[0]}" cy="${c[1]}" r="37" fill="#6d3430"/><circle cx="${c[0]}" cy="${c[1] + 3}" r="24" fill="#552623"/><path d="${ring(20, 38, 25, .1)}" fill="#f7e6b8"/><path d="${ring(20, 41, 39, .02)}" fill="#b18f49"/>
      ${T(84, 118, 'アメリカオオアカイカ', 12.5, '#fff')}${tag(244, 14, 'ながい うで', 238, 30)}
      ${tag(90, 152, 'するどい「は」の わ', 186, 154)}${T(88, 186, 'たんぱくしつで', 13, '#fff')}${T(88, 204, 'できて いる', 13, '#fff')}`);
  }

  // ---------- ヒル ----------
  {
    const B = '#8a7a4c', U = '#6c5f3a';
    const twig = y => `<path d="M0 ${y}Q80 ${y - 4} 160 ${y}T320 ${y - 1}V${y + 15}Q240 ${y + 19} 160 ${y + 15}T0 ${y + 17}Z" fill="#a07a56"/><path d="M0 ${y}Q80 ${y - 4} 160 ${y}T320 ${y - 1}V${y + 4}Q240 ${y + 6} 160 ${y + 4}T0 ${y + 4}Z" fill="#c09a72"/>`;
    const suck = (x, y, r) => `<path d="M${x - r * .5} ${y - r * .9}H${x + r * .5}L${x + r} ${y - 1.5}Q${x + r} ${y} ${x + r - 2} ${y}H${x - r + 2}Q${x - r} ${y} ${x - r} ${y - 1.5}Z" fill="#c98a94"/>`;
    add('scb-leech', '320 250', 'ヒルには くちの まわりの ちいさな きゅうばんと、おしりの おおきな きゅうばんが ある。まえを つけて からだを のばし、うしろを はなして ひきよせ、しゃくとりむしの ように すすむ', `
      ${bg(250, '#b9d2b0')}<path d="M0 0H320V40Q220 20 120 44T0 40Z" fill="#cfe0c4"/>
      <path d="M262 176C270 140 296 132 326 136V196C300 200 276 196 262 176Z" fill="#8bb884"/><path d="M262 176Q292 160 326 160" stroke="#a9cd9f" stroke-width="2.500" fill="none"/><path d="M-6 122C20 122 44 140 46 164C22 172 4 164 -6 150Z" fill="#8bb884"/>
      ${twig(104)}${twig(214)}
      ${limb([[62, 97], [78, 84], [120, 80], [180, 82], [226, 86], [240, 97]], 17, 8, B, { side: 1, under: U, cup: null })}${suck(62, 105, 15)}${suck(242, 104, 8)}
      ${line('M84 79Q130 74 206 80', '#b5a56f', 2)}
      <g opacity=".28">${suck(62, 214, 15)}</g>${line('M84 200Q120 178 148 192', '#4f7a55', 3, ' stroke-dasharray="1 7"')}<path d="M158 201L145 198L152 187Z" fill="#4f7a55"/>
      ${limb([[180, 206], [178, 182], [190, 158], [211, 150], [232, 160], [242, 184], [242, 206]], 20, 9, B, { side: 1, under: U, cup: null })}${suck(180, 214, 15)}${suck(242, 214, 8)}
      ${line('M181 176Q192 151 211 146', '#b5a56f', 2)}
      ${num(20, 60, 1)}${num(20, 176, 2)}
      ${tag(72, 134, 'うしろ おおきい', 62, 101)}${tag(248, 134, 'まえ ちいさい', 242, 101)}
      ${T(152, 24, 'まえを つけて からだを のばす', 13)}${arrow(206, 56, 90, 44, '#4f7a55', 7)}
      ${text2(88, 160, 'うしろを はなして', 'ひきよせる', 12.5)}
      <rect y="228" width="320" height="22" fill="#7d9b76"/>${T(160, 244, 'しゃくとりむしの ように すすむ', 13, '#fff')}`);
  }

  // ---------- コバンザメ ----------
  {
    const slats = Array.from({ length: 11 }, (_, i) => { const u = -40 + i * 8, h = 12.5 * Math.sqrt(1 - (u / 52) ** 2); return `M${u + 2} ${f(-h)}L${u - 2} -1.200M${u - 2} 1.200L${u + 2} ${f(h)}`; }).join('');
    add('scb-remora', '320 230', 'コバンザメの あたまの うえの こばんがたの きゅうばんは、せなかの ひれが かたちを かえた もの。なかに いたの ような ひだが ならび、ちいさな とげが ある', `
      ${bg(230, '#6fb0c6')}<path d="M0 0H320V44Q200 80 0 50Z" fill="#8cc4d5"/><path d="M0 196H320V230H0Z" fill="#3f7690"/><path d="M0 200Q80 182 170 198T320 190V210H0Z" fill="#3f7690"/>
      <path d="M46 144L12 118Q22 144 10 172Z" fill="#4f6473"/><path d="M52 138Q86 108 142 122L138 134Z" fill="#4f6473"/><path d="M56 150Q90 180 146 168L140 154Z" fill="#4f6473"/>
      <path d="M40 144Q100 116 180 112Q240 98 284 118Q306 132 302 142Q286 166 226 170Q120 176 40 144Z" fill="#8296a4"/><path d="M40 144Q160 152 302 142Q286 166 226 170Q120 176 40 144Z" fill="#647a89"/><path d="M60 150Q170 166 284 158Q262 168 226 170Q130 175 60 150Z" fill="#d9e3e4"/>
      <path d="M44 143Q160 134 254 138" stroke="#dfe8e8" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M302 142Q290 150 270 148" stroke="#3f505c" stroke-width="2" fill="none" stroke-linecap="round"/>
      <circle cx="270" cy="136" r="5.500" fill="#e6ddb4"/><circle cx="271" cy="136" r="3.200" fill="${INK}"/><path d="M212 146Q188 150 176 172Q204 176 222 156Z" fill="#4f6473"/>
      <g transform="translate(228 112) rotate(2)"><ellipse cy="2" rx="57" ry="18" fill="#4f6473"/><ellipse rx="56" ry="16.500" fill="${PL}"/><ellipse rx="52" ry="13.500" fill="#a7707a"/><path d="${slats}" stroke="#fbe0dd" stroke-width="3.600" stroke-linecap="round"/><path d="M-50 0H50" stroke="${PL}" stroke-width="2.400"/></g>
      <path d="M96 36L176 106M84 86L172 116" stroke="${WHITE}" stroke-width="1.600" opacity=".8"/>
      ${lens('scb-remora-c', 60, 54, 40, `<g transform="translate(-6 -12)"><rect x="24" y="24" width="84" height="84" fill="#a7707a"/>${[36, 60, 84].map(y => `<path d="M24 ${y}H108V${y + 11}H24Z" fill="#fbe0dd"/><path d="M24 ${y + 8}H108V${y + 11}H24Z" fill="#dba9a8"/><path d="${Array.from({ length: 11 }, (_, i) => `M${26 + i * 8} ${y}l3 -9l3 9Z`).join('')}" fill="#fff6e4"/>`).join('')}</g>`)}
      ${tag(196, 22, 'こばんがたの きゅうばん', 188, 102, 12.5)}${tag(60, 113, 'ちいさな とげ', 61, 66)}${tag(259, 66, 'いたの ような ひだ', 260, 107, 11.5)}
      ${T(160, 217, 'せなかの ひれが かわった もの', 14, '#fff')}`);
  }

  // ---------- ウバウオの なかま ----------
  add('scb-clingfish', '320 240', 'ウバウオの なかまの さかなは、おなかの ちいさな えんばんで、ぬれた ぬるぬるの いわや ざらざらの めんにも くっつき、たいじゅうの 230ばいまで ささえる', `
    <defs><pattern id="scb-clingfish-p" width="6" height="8" patternUnits="userSpaceOnUse" x="172" y="50"><path d="M.3 1.800L1.700 4L.3 6.200ZM1.200 4a2.200 1.900 0 1 0 4.400 0a2.200 1.900 0 1 0 -4.400 0Z" fill="#a4653a"/></pattern></defs>
    ${bg(240, '#a9d3e0')}<path d="M0 60Q24 40 40 62T84 56T128 62T172 54T216 62T320 50V240H0Z" fill="#6fafc6"/><path d="M0 60Q24 40 40 62T84 56T128 62T172 54T216 62T320 50V58Q216 72 172 62T84 64T0 70Z" fill="#e6f4f8"/>
    <path d="M0 146Q14 134 40 138H150Q176 142 190 160T320 172V240H0Z" fill="#7b7466"/><path d="M0 146Q14 134 40 138H150Q176 142 190 160T320 172V182Q210 176 180 162Q164 146 146 147H40Q14 146 0 158Z" fill="#9f9784"/>
    <path d="M0 146Q14 134 40 138H92V146Q88 156 82 147Q76 160 68 148Q60 158 52 147Q46 154 40 147Q14 146 0 158Z" fill="#7fae7c"/><path d="M16 141Q40 138 74 141" stroke="#e3f3e0" stroke-width="2.600" fill="none" stroke-linecap="round"/>
    ${dots([[104, 145], [114, 153], [124, 145], [134, 152], [146, 146], [156, 154], [120, 164], [142, 166], [168, 160], [100, 160]], 2, '#5d574b')}
    <path d="M30 116L6 102Q14 116 8 130Z" fill="#a4653a"/><path d="M34 112Q60 96 84 102L80 108Z" fill="#a4653a"/><path d="M26 116Q70 104 96 96Q134 86 154 108Q162 118 156 124Q140 134 104 132Q60 128 26 116Z" fill="#c98a55"/><path d="M26 116Q90 120 158 119Q156 126 146 128Q124 134 104 132Q60 128 26 116Z" fill="#ecc89c"/><path d="M58 110l8 8M76 105l9 10M96 99l10 12M116 95l8 10" stroke="#a4653a" stroke-width="3.400" stroke-linecap="round"/>
    <circle cx="136" cy="105" r="6" fill="#f3e3bd"/><circle cx="137" cy="105" r="3.500" fill="${INK}"/><path d="M158 119Q150 121 142 119" stroke="#8a5230" stroke-width="1.800" fill="none" stroke-linecap="round"/>
    <path d="M78 129Q98 126 118 131L126 138H68Z" fill="${P}"/><path d="M68 138L73 133.500H121L126 138Z" fill="${PD}"/><path d="M104 118Q92 124 92 132Q108 130 114 120Z" fill="#a4653a"/>
    <rect x="164" y="42" width="154" height="96" rx="8" fill="#f6ecd6"/><rect x="172" y="50" width="138" height="80" fill="url(#scb-clingfish-p)"/>
    ${tag(238, 24, 'たいじゅうの 230ばい')}${T(241, 157, 'まで ささえる', 14)}
    ${tag(132, 203, 'おなかの えんばん', 104, 135)}${tag(56, 176, 'ぬるぬるの いわ', 26, 144, 11.5)}${tag(258, 180, 'ざらざらの めん', 170, 160, 11.5)}
    ${T(160, 233, 'ぬれた いわにも くっつく', 13, '#fff')}`);

  // ---------- ヤモリ ----------
  {
    const V = '#a89a80', D = '#857860', L = '#c6baa0', HP = '#efe3cb';
    const foot = (x, y, r) => at(x, y, 1, [-62, -31, 0, 31, 62].map(a => `<g transform="rotate(${a})"><path d="M0 0V-9" stroke="${V}" stroke-width="3"/><ellipse cy="-12" rx="3.400" ry="5" fill="${L}"/></g>`).join('') + `<circle r="4.500" fill="${V}"/>`, r);
    add('scb-gecko', '320 250', 'ヤモリの ゆびは きゅうばんでは ない。ゆびに やく 200まんぼんの とても ほそい けが あり、けの さきが めんに ごく ちかづくと、ぶんしどうしが ひきあう ちからで くっつく。のりも つかって いない', `
      ${bg(250, '#4a5f78')}<path d="M0 0H150V210H0Z" fill="#62788f"/><path d="M0 34H150M0 78H150M0 122H150M0 166H150" stroke="#576c83" stroke-width="3"/><circle cx="150" cy="0" r="74" fill="#f2cf6b" opacity=".13"/><path d="M150 0H156V210H150Z" fill="#3a4d63"/>
      ${limb([[84, 82], [104, 78], [116, 62]], 11, 7, V)}${limb([[60, 86], [42, 90], [30, 80]], 11, 7, V)}${limb([[82, 140], [104, 142], [114, 160]], 12, 7, V)}${limb([[60, 138], [40, 136], [28, 150]], 12, 7, V)}
      ${foot(118, 60, 28)}${foot(28, 78, -34)}${foot(115, 163, 150)}${foot(26, 152, 214)}
      ${limb([[70, 136], [74, 164], [66, 188], [78, 202], [98, 200]], 17, 3, V)}
      <path d="M72 24Q88 26 90 44Q90 56 82 62Q92 78 90 106Q90 136 80 148H64Q54 136 54 106Q52 78 62 62Q54 56 54 44Q56 26 72 24Z" fill="${V}"/><path d="M84 32Q90 38 90 44Q90 56 82 62Q92 78 90 106Q90 136 80 148H72Q84 110 74 62Q84 50 84 32Z" fill="${D}"/>
      <path d="M62 78q8 6 16 0M60 96q12 7 24 0M60 114q12 7 24 0M63 132q9 5 18 0" stroke="${D}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/><circle cx="57" cy="44" r="4.600" fill="#e5c46c"/><circle cx="87" cy="44" r="4.600" fill="#e5c46c"/><path d="M57 41v6M87 41v6" stroke="${INK}" stroke-width="1.800" stroke-linecap="round"/>
      <path d="M124 50L192 62M122 70L190 158" stroke="${WHITE}" stroke-width="1.600" opacity=".75"/>
      ${lens('scb-gecko-c', 238, 114, 58, `<rect x="180" y="56" width="116" height="116" fill="#dcebee"/><path d="M180 56H296V92Q238 104 180 90Z" fill="${L}"/><path d="M180 82Q238 96 296 84V92Q238 104 180 90Z" fill="${D}"/>${line(Array.from({ length: 14 }, (_, i) => `M${184 + i * 8.3} ${90 + 5 * Math.sin(i / 13 * 3.1)}q5 24 -1 44l-3 7m3 -7l3 7`.replace(/\d+\.\d{2,}/g, m => f(+m))).join(''), '#a0835a', 2.2)}<path d="M180 146H296V174H180Z" fill="#8fc0d0"/><path d="M180 146H296V150H180Z" fill="#dff3f7"/>`)}
      ${tag(236, 38, 'やく 200まんぼんの け', 236, 112)}${tag(126, 15, 'ヤモリの ゆび', 119, 46)}
      ${T(238, 192, 'けの さきが ごく ちかづく', 12, '#fff')}
      <rect y="206" width="320" height="44" fill="#d3c19c"/>${T(160, 224, 'ほそい けで くっつく', 14, '', 'middle', 700)}${T(160, 242, 'くうきの ちからでは ない。のりも ない', 12.5)}`);
  }

  // ---------- アマガエル ----------
  {
    const V = '#86b85e', D = '#5f9444', L = '#a9d17f';
    const pad = (x, y) => `<circle cx="${x}" cy="${y}" r="4.600" fill="${L}"/>`;
    const toes = (x, y, a) => a.map(([dx, dy]) => line(`M${x} ${y}L${x + dx} ${y + dy}`, V, 3.6) + pad(x + dx, y + dy)).join('');
    const hex = []; for (let r = 0; r < 8; r++) for (let q = 0; q < 8; q++) if (Math.hypot(176 + q * 18.4 + (r % 2) * 9.2 - 240, 57 + r * 16 - 112) < 70) hex.push(`M${f(176 + q * 18.4 + (r % 2) * 9.2)} ${f(48 + r * 16)}l8 4.600v9.200l-8 4.600l-8 -4.600v-9.200Z`);
    add('scb-frog', '320 242', 'アマガエルの ゆびさきは、みぞで くぎられた 6かくけいの ちいさな へやが ならび、みぞから ねばりけの ある えきが でて いつも ぬれて いる。この えきで くっつく と かんがえられて きた', `
      ${bg(242, '#d3e4d8')}<path d="M0 0H320V60Q180 90 0 50Z" fill="#e2eee0"/><path d="M96 242Q110 190 150 176L158 182Q124 200 112 242Z" fill="#6d9a62"/>
      <path d="M-10 170Q60 130 176 166Q150 212 70 208Q10 204 -10 190Z" fill="#6fa56a"/><path d="M-10 182Q70 160 176 166Q150 212 70 208Q10 204 -10 190Z" fill="#558a55"/><path d="M-6 180Q80 160 170 167" stroke="#a5cf9f" stroke-width="2.500" fill="none"/>
      ${drop(20, 188, 4, 0, '#cfe8ef')}${drop(140, 186, 3.5, 0, '#cfe8ef')}
      <path d="M34 160Q10 150 18 126Q26 108 48 118L58 156Z" fill="${D}"/><path d="M122 160Q146 150 138 126Q130 108 108 118L98 156Z" fill="${D}"/>
      ${toes(30, 162, [[-14, 4], [-9, 12], [2, 13]])}${toes(126, 162, [[14, 4], [9, 12], [-2, 13]])}
      <path d="M44 108Q34 162 78 166T112 108Z" fill="${V}"/><path d="M54 116Q52 160 78 164T102 116Z" fill="#f3efd8"/>
      ${limb([[50, 126], [44, 146], [54, 162]], 12, 8, V)}${limb([[106, 126], [112, 146], [102, 162]], 12, 8, D)}
      ${toes(54, 164, [[-12, 6], [-4, 12], [5, 12], [12, 5]])}${toes(102, 164, [[12, 6], [4, 12], [-5, 12], [-12, 5]])}
      <path d="M28 96Q30 70 50 66Q56 54 66 66Q78 62 90 66Q100 54 106 66Q126 70 128 96Q126 122 78 124T28 96Z" fill="${V}"/><path d="M28 98Q78 116 128 98Q124 122 78 124T28 98Z" fill="#f3efd8"/><path d="M30 98Q78 116 126 98" stroke="${D}" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M46 78Q32 84 31 98L40 100Q42 88 52 82ZM110 78Q124 84 125 98L116 100Q114 88 104 82Z" fill="#6b5a3c"/>
      ${[51, 105].map(x => `<circle cx="${x}" cy="74" r="11" fill="${L}"/><circle cx="${x}" cy="74" r="8" fill="#e5c46c"/><rect x="${x - 6}" y="71.500" width="12" height="5" rx="2.500" fill="${INK}"/>`).join('')}<circle cx="72" cy="86" r="1.400" fill="${D}"/><circle cx="84" cy="86" r="1.400" fill="${D}"/>
      <path d="M140 162L184 74M142 170L204 166" stroke="${WHITE}" stroke-width="2"/>
      ${lens('scb-frog-c', 240, 112, 60, `<rect x="180" y="52" width="120" height="120" fill="#5b9fc4"/><path d="${hex.join('')}" fill="#98c56e"/><path d="M190 84Q200 66 220 60" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"/>`)}
      ${tag(78, 26, 'アマガエルの ゆびさき')}${tag(240, 24, '6かくけいの へや', 240.5, 89, 12.5)}${tag(258, 190, 'みぞに えき', 249.7, 137, 12.5)}
      <rect y="210" width="320" height="32" fill="#a9c39a"/>${T(160, 231, 'ぬれた えきで くっつく', 14)}`);
  }

  // ---------- みてみよう ----------
  add('scb-look', '320 240', 'みてみよう：おうちの きゅうばんが「おすだけ」か「レバーつき」か みくらべる。つけたり はずしたりは おとなに まかせ、ぶらさがったり からだに くっつけたり しない', `
    ${bg(240, '#a9cdd4')}<path d="M0 44H320M0 94H320M0 144H320M34 0V176M96 0V176M158 0V176M220 0V176M282 0V176" stroke="#c9e2e6" stroke-width="3"/>
    <path d="M0 176H320V240H0Z" fill="#d3bd98"/><path d="M0 172H320V179H0Z" fill="${WHITE}"/>
    ${face(76, 74, 25)}${line('M76 80V112q0 11 11 11t11 -10', M, 6)}${line('M74.500 80V111', ML, 2)}
    <circle cx="247" cy="78" r="27" fill="#2a2924" opacity=".16"/><circle cx="244" cy="74" r="27" fill="#6f7f88"/><circle cx="243" cy="73" r="25" fill="${ML}"/><path d="M264 61A24 24 0 0 1 227 92Q254 92 264 61Z" fill="#a9b6bb"/><path d="M234 60H254V112Q254 120 244 120T234 112Z" fill="${YD}"/><path d="M234 60H250V110Q250 117 242 117T234 110Z" fill="${Y}"/><path d="M234 58H254V66H234Z" fill="${G}"/><path d="M238 72V102" stroke="#f3d98a" stroke-width="2.500" stroke-linecap="round"/>
    ${shadow(160, 206, 30, 5)}
    <g transform="translate(160 206) scale(2.500)"><path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="#4f6f8c"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="#c9634e"/><path d="M-6 -21.500L-8.200 -16L-2 -14M6 -21.500L8.200 -16L2 -14" stroke="#a84a3a" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cy="-13.800" r="2.200" fill="${SK}"/><path d="M-2.500 -26H2.500V-22.500Q0 -21.500 -2.500 -22.500Z" fill="${SD}"/><circle cx="-8.400" cy="-30.500" r="1.700" fill="${SK}"/><circle cx="8.400" cy="-30.500" r="1.700" fill="${SK}"/><path d="M-8.400 -31C-9 -38 -5 -40.500 0 -40.500S9 -38 8.400 -31Q8 -25 4.500 -24.500Q0 -23.500 -4.500 -24.500Q-8 -25 -8.400 -31Z" fill="#5a4334"/><path d="M-6 -34Q-4 -38 0 -38.500" stroke="#7a5d49" stroke-width="1.600" fill="none" stroke-linecap="round"/></g>
    ${tag(76, 28, 'おすだけ', null, null, 14)}${tag(244, 28, 'レバーつき', null, null, 14)}
    ${T(62, 199, 'みるだけ。', 14)}${T(62, 219, 'ぶらさがらない', 12.5)}${T(258, 199, 'つけはずしは', 12.5)}${T(258, 219, 'おとなが', 12.5)}`);
})();
