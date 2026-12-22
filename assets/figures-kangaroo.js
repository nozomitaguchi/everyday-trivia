// カンガルーの絵（接頭辞 kng-。きほん・ふくろ・はねかた・おちち・れきし・ことば）。部品は figures-kit2.js。
// 色の約束：オス＝あかちゃいろ、メス＝はいいろ、あかちゃん＝ももいろ、しっぽの ちから＝あお、けん（すじ）＝きいろ、くさ＝みどり、じめん＝うすちゃ。
// F['kangaroo-pouch'] と F['kangaroo-pouch-compare'] は figures-observations.js に あるので ここでは かかない。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, dot, star, ng, ok, chip, bar, say, flow, sun, moon } = window.AHA_KIT2;
  const RED = '#c98a5e', GREY = '#9aa3b0', BELLY = '#efe3d3', JOEY = '#efb3aa', DARK = '#6b4a36', TEN = '#e5b844', TAIL = '#6a98bd', GRASS = '#2e8a63', GROUND = '#e7d7b8';
  const fill = c => `style="fill:${c}"`;
  // カンガルー（よこから、みぎむき、あしもとが x,y）。o.col いろ、o.pose: stand|hop|five、o.joey: ふくろから かおを だす こ
  const roo = (x, y, s = 1, o = {}) => {
    const c = o.col || RED, f = o.flip ? -1 : 1;
    let g;
    if (o.pose === 'hop') {
      g = `<path d="M-10 -42Q-45 -50 -84 -64L-82 -58Q-45 -44 -8 -34Z" ${fill(c)}/>
        <ellipse cx="4" cy="-46" rx="30" ry="18" transform="rotate(-20 4 -46)" ${fill(c)}/>
        <ellipse cx="10" cy="-42" rx="16" ry="8" transform="rotate(-20 10 -42)" ${fill(BELLY)}/>
        <ellipse cx="-8" cy="-36" rx="18" ry="13" transform="rotate(30 -8 -36)" ${fill(c)}/>
        <path d="M-14 -32L-30 -14L-60 -6L-58 -1L-26 -6L-4 -28Z" ${fill(c)}/>
        <path d="M28 -72L18 -88L33 -77ZM33 -73L28 -89L38 -75Z" ${fill(c)}/>
        <ellipse cx="34" cy="-66" rx="11" ry="9" ${fill(c)}/><ellipse cx="44" cy="-62" rx="9" ry="6" ${fill(c)}/><circle cx="52" cy="-63" r="2" class="coal"/><circle cx="37" cy="-68" r="1.8" class="coal"/>
        <path d="M24 -50Q34 -46 34 -38" style="fill:none;stroke:${c};stroke-width:5;stroke-linecap:round"/>`;
    } else if (o.pose === 'five') {
      g = `<path d="M-14 -22Q-45 -6 -80 -1L-78 3Q-40 0 -8 -14Z" ${fill(o.tailCol || c)}/>
        <ellipse cx="0" cy="-30" rx="30" ry="20" transform="rotate(-15 0 -30)" ${fill(c)}/>
        <ellipse cx="-14" cy="-18" rx="17" ry="13" ${fill(c)}/>
        <path d="M-26 -6L14 -3Q16 1 12 2L-28 2Z" ${fill(c)}/>
        <path d="M28 -42L22 -58L34 -45ZM33 -43L31 -59L39 -44Z" ${fill(c)}/>
        <ellipse cx="34" cy="-36" rx="11" ry="9" ${fill(c)}/><ellipse cx="44" cy="-32" rx="9" ry="6" ${fill(c)}/><circle cx="52" cy="-33" r="2" class="coal"/><circle cx="37" cy="-38" r="1.8" class="coal"/>
        <path d="M18 -26L26 -2" style="fill:none;stroke:${c};stroke-width:6;stroke-linecap:round"/>`;
    } else {
      g = `<path d="M-8 -30Q-40 -12 -74 -1L-72 3Q-38 -4 -2 -20Z" ${fill(o.tailCol || c)}/>
        <ellipse cx="2" cy="-48" rx="20" ry="31" transform="rotate(15 2 -48)" ${fill(c)}/>
        <ellipse cx="10" cy="-46" rx="8" ry="20" transform="rotate(15 10 -46)" ${fill(BELLY)}/>
        <ellipse cx="-4" cy="-22" rx="20" ry="15" transform="rotate(-20 -4 -22)" ${fill(c)}/>
        <path d="M-14 -9L30 -3Q33 1 28 2L-16 2Q-20 -4 -14 -9Z" ${fill(o.footCol || c)}/>
        <path d="M10 -89L4 -106L16 -92ZM15 -90L13 -108L21 -92Z" ${fill(c)}/>
        <ellipse cx="17" cy="-83" rx="11" ry="9" ${fill(c)}/><ellipse cx="27" cy="-79" rx="9" ry="6" ${fill(c)}/><circle cx="35" cy="-80" r="2" class="coal"/><circle cx="20" cy="-85" r="1.8" class="coal"/>
        <path d="M14 -64Q24 -58 25 -48" style="fill:none;stroke:${c};stroke-width:5;stroke-linecap:round"/>
        ${o.pouch === false ? '' : `<path d="M4 -34Q14 -28 20 -38" style="fill:none;stroke:${DARK};stroke-width:1.6"/>`}
        ${o.joey ? `<circle cx="14" cy="-40" r="6" ${fill(GREY)}/><path d="M10 -44L8 -52L14 -45Z" ${fill(GREY)}/><circle cx="16" cy="-41" r="1.2" class="coal"/>` : ''}`;
    }
    return `<g transform="translate(${x} ${y}) scale(${s * f} ${s})">${g}</g>`;
  };
  // うまれた ばかりの あかちゃん（ももいろの まめ、まえあしだけ）
  const bean = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="12" ry="7" transform="rotate(-20)" ${fill(JOEY)}/><circle cx="11" cy="-6" r="6" ${fill(JOEY)}/><circle cx="13" cy="-7" r="1" class="coal"/>
    <path d="M6 2L12 9M2 3L6 10" style="stroke:#d98a80;stroke-width:2;stroke-linecap:round"/><path d="M-10 4l-2 3" style="stroke:#d98a80;stroke-width:1.5"/></g>`;
  const ground = (y = 170, x0 = 0, x1 = 320) => `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="6" rx="3" ${fill(GROUND)}/>`;
  const grass = (x, y) => `<path d="M${x} ${y}l-4 -14M${x} ${y}l0 -18M${x} ${y}l5 -14" style="stroke:${GRASS};stroke-width:2.5;stroke-linecap:round"/>`;
  const tag = (x, y, s, fillc = C.pale) => { const w = s.length * 11 + 22; return `<rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="24" rx="12" ${fill(fillc)}/>${T(x, y + 2, s, 'tx-s')}`; };
  const ship = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-50 0H50L38 18H-38Z" ${fill(C.brown)}/><path d="M-4 0V-58M20 0V-46" style="stroke:${DARK};stroke-width:3"/><path d="M-2 -54Q22 -40 -2 -10Z" ${fill('#f5efe0')}/><path d="M22 -42Q40 -30 22 -8Z" ${fill('#f5efe0')}/></g>`;
  const aus = (x, y, s = 1, col = C.pale) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 40L30 22L60 26L72 8L90 26L112 12L132 0L146 30L170 54L178 84L164 118L140 132L116 128L98 118L74 128L44 120L16 124L0 108L-10 76Z" style="fill:${col};stroke:${C.gray};stroke-width:1.5"/>`;
  const frame = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:#fbf6ea;stroke:${C.brown};stroke-width:5"/>`;

  // ---------- きほん ----------
  F['kangaroo-basics'] = {
    alt: 'カンガルーは おなかに ふくろの ある どうぶつ。おおきな うしろあしと ながい しっぽ',
    svg: `${ground(168, 40, 280)}${roo(170, 168, 1.35, { joey: true })}${T(262, 128, 'ふくろ', 'tx-s')}${L('M244 124L204 116')}
      ${cap('おなかに ふくろの ある どうぶつ')}`,
  };
  F['kng-family'] = {
    alt: 'カンガルー かは やく 54しゅ。おおきな カンガルーも ちいさな ワラビーも おなじ なかま',
    svg: `${ground(150, 20, 300)}${roo(100, 150, 1.1)}${roo(230, 150, 0.6, { col: '#b08a6a' })}
      ${T(40, 60, 'カンガルー', 'tx', 'start')}${T(230, 76, 'ワラビー', 'tx')}${T(160, 176, '0.5キロ〜90キロ、やく 54しゅ', 'tx-s')}
      ${cap('みんな カンガルー かの なかま')}`,
  };
  F['kng-map'] = {
    alt: 'カンガルー かが すむのは オーストラリアと ニューギニアと その ちかくの しま',
    svg: `<ellipse cx="230" cy="26" rx="44" ry="11" style="fill:${C.pale};stroke:${C.gray};stroke-width:1.5"/>${T(180, 30, 'ニューギニア', 'tx-s', 'end')}
      ${aus(70, 40, 1)}${T(160, 110, 'オーストラリア', 'tx')}${roo(110, 150, 0.35)}
      ${cap('すむのは オーストラリアの まわりだけ')}`,
  };
  F['kng-size'] = {
    alt: 'アカカンガルーの オスは からだ 1.4メートル、しっぽ 1メートル、92キロまで。メスは 39キロまで',
    svg: `${ground(160, 10, 310)}${roo(110, 160, 1.25)}${roo(245, 160, 0.9, { col: GREY })}
      ${T(110, 26, 'オス 92キロまで', 'tx-s')}${T(245, 54, 'メス 39キロまで', 'tx-s')}
      ${L('M24 154H70', 'thin')}${T(46, 146, 'しっぽ 1m', 'tx-s')}
      ${cap('オスは メスの ばいくらい')}`,
  };
  F['kng-color'] = {
    alt: 'アカカンガルーの オスは オレンジがかった あかちゃいろ、メスは あおっぽい はいいろ。おなかは しろっぽい',
    svg: `${ground(160, 20, 300)}${roo(100, 160, 1.1)}${roo(230, 160, 1.1, { col: GREY })}
      ${tag(100, 30, 'オス あかちゃいろ')}${tag(230, 30, 'メス はいいろ')}
      ${cap('オスと メスで いろが ちがう')}`,
  };
  F['kng-grass'] = {
    alt: 'くさを たべ、いくつにも わかれた いの なかで びせいぶつの ちからで はっこう させる',
    svg: `${ground(160, 0, 170)}${roo(92, 160, 1, { pose: 'five' })}${grass(150, 160)}${grass(164, 160)}
      <path d="M190 70q20 -20 50 -8q30 10 50 -4q14 30 -6 58q-24 24 -60 14q-36 -10 -34 -60z" style="fill:#f3d0c4;stroke:${C.red};stroke-width:2"/>
      ${[0, 1, 2, 3, 4, 5].map(i => dot(212 + (i % 3) * 22, 90 + Math.floor(i / 3) * 18, 3, GRASS)).join('')}${T(240, 150, 'い（ふくろが いっぱい）', 'tx-s')}${A('M160 120Q174 110 188 100')}
      ${cap('くさを いの なかで はっこう')}`,
  };
  F['kng-teeth'] = {
    alt: 'カンガルー かの はは 32〜34ほん。とがった けんしは ないか ごく ちいさい。おくばは はの かんむりが たかい',
    svg: `<path d="M30 70H290V80Q160 96 30 80Z" style="fill:#f3b5ae"/>
      <rect x="40" y="80" width="18" height="40" rx="4" style="fill:#fff;stroke:${C.gray};stroke-width:1.5"/>
      <path d="M70 84H130" style="stroke:${C.gray};stroke-width:1.5;stroke-dasharray:4 4"/>${T(100, 112, 'けんしが ない', 'tx-s')}
      ${[0, 1, 2, 3].map(i => `<rect x="${150 + i * 34}" y="80" width="28" height="56" rx="4" style="fill:#fff;stroke:${C.gray};stroke-width:1.5"/><path d="M${152 + i * 34} 80l6 -6l6 6l6 -6l6 6" style="fill:none;stroke:${C.gray};stroke-width:1.2"/>`).join('')}
      ${T(49, 140, 'まえば', 'tx-s')}${T(216, 158, 'せの たかい おくば', 'tx-s')}
      ${cap('けんしが なく、おくばが たかい')}`,
  };
  F['kng-toe'] = {
    alt: 'うしろあしは 4ほんめの ゆびが いちばん ながくて つよい。おやゆびは ほとんど ない',
    svg: `<path d="M70 80L230 70Q262 70 262 86Q262 100 230 102L70 112Q50 108 50 96Q50 82 70 80Z" ${fill(RED)}/>
      <path d="M230 74L282 78Q292 86 282 94L230 98Z" ${fill('#a86b45')}/><path d="M224 102L252 112Q258 118 250 120L222 110Z" ${fill('#b98060')}/>
      ${T(282, 64, '4ほんめ', 'tx-s')}${L('M280 70L276 80')}${T(250, 140, 'ほかの ゆび', 'tx-s')}${L('M246 128L240 116')}
      ${T(120, 140, 'かかと', 'tx-s')}${L('M100 132L70 112')}
      ${cap('4ほんめの ゆびが いちばん ふとい')}`,
  };
  F['kng-pouchopen'] = {
    alt: 'メスの ふくろの くちは まえ（あたまの ほう）を むいて あいて いる',
    svg: `${ground(170, 60, 260)}${roo(150, 170, 1.4, { col: GREY, pouch: false })}
      <path d="M156 122Q172 132 182 112" style="fill:none;stroke:${DARK};stroke-width:3"/>${A('M210 92L184 108')}${T(248, 86, 'くちは うえ', 'tx-s')}${T(248, 100, '（あたまの ほう）', 'tx-s')}
      ${cap('ふくろの くちは まえむき')}`,
  };
  F['kng-b-look'] = {
    alt: 'どうぶつえんで オスと メスの いろと おおきさを くらべ、かんばんで たしかめる',
    svg: `${ground(160, 0, 320)}${roo(80, 160, 1)}${roo(170, 160, 0.8, { col: GREY })}
      <rect x="236" y="78" width="66" height="50" rx="4" style="fill:#fff;stroke:${C.gray};stroke-width:2"/><path d="M269 128V160" style="stroke:${C.gray};stroke-width:3"/>${T(269, 100, 'オス', 'tx-s')}${T(269, 116, 'メス', 'tx-s')}
      ${face(280, 40, 0.8)}
      ${cap('いろと おおきさを くらべよう')}`,
  };

  // ---------- ふくろ ----------
  F['kng-33days'] = {
    alt: 'アカカンガルーが おなかの なかに いるのは やく 33にち。そのあと ながく ふくろで そだつ',
    svg: `${bar(70, 70, 26, 26, C.pink, 'おなか', '33にち')}${bar(70, 110, 220, 26, C.orange, 'ふくろ', '')}${T(180, 128, 'やく 8かげつ', 'tx-w')}
      ${cap('おなかの なかは みじかい')}`,
  };
  F['kng-bean'] = {
    alt: 'うまれた アカカンガルーの あかちゃんは たいちょう やく 2センチ、たいじゅう やく 1グラム。ゼリービーンズくらい',
    svg: `<rect x="40" y="110" width="240" height="26" rx="3" style="fill:#f5ecd2;stroke:${C.gray};stroke-width:1.5"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${60 + i * 40} 110v12" style="stroke:${C.gray};stroke-width:1.5"/>${T(60 + i * 40, 132, String(i), 'tx-s')}`).join('')}
      ${bean(80, 92, 1.6)}${L('M60 70H140', 's-red')}${T(100, 62, 'やく 2センチ', 'tx-s')}
      <ellipse cx="230" cy="88" rx="18" ry="11" ${fill('#e9a0b0')}/>${T(230, 62, 'ゼリービーンズ', 'tx-s')}
      ${cap('1グラムほどで うまれる')}`,
  };
  F['kng-arms'] = {
    alt: 'うまれる まえに まえあしは うでの かたちに なり つめも ある。うしろあしは ほとんど できて いない',
    svg: `${bean(160, 96, 4)}${ok(250, 130, 14)}${T(250, 160, 'まえあし（つめ）', 'tx-s')}${L('M232 136L212 128')}
      ${T(80, 150, 'うしろあし まだ', 'tx-s')}${L('M98 138L118 116')}
      ${cap('まえあしだけ さきに できる')}`,
  };
  F['kng-utero'] = {
    alt: 'うまれる やく 3にち まえから、おなかの なかで うでを かわるがわる うごかして のぼる うごき',
    svg: `<ellipse cx="160" cy="96" rx="96" ry="64" style="fill:#f7dcd5;stroke:${C.pink};stroke-width:3"/>${bean(160, 96, 2.6)}
      ${A('M196 120Q214 104 204 86')}${A('M128 120Q110 104 120 86')}
      ${T(270, 40, 'ちょうおんぱ', 'tx-s')}
      ${cap('おなかの なかで のぼる れんしゅう')}`,
  };
  F['kng-climb'] = {
    alt: 'うまれた あかちゃんは じぶんで おかあさんの おなかを はいあがって ふくろに はいる',
    svg: `<path d="M40 40Q160 10 280 60V180H40Z" ${fill(GREY)}/><path d="M60 50Q160 24 270 66V180H60Z" ${fill(BELLY)}/>
      <path d="M190 70Q230 60 250 80" style="fill:none;stroke:${DARK};stroke-width:3"/>${T(240, 56, 'ふくろ', 'tx-s')}
      ${bean(150, 130, 1.8)}<path d="M150 150Q170 110 210 84" style="fill:none;stroke:${C.red};stroke-width:2;stroke-dasharray:5 5"/>
      ${cap('じぶんで はいあがる')}`,
  };
  F['kng-teat'] = {
    alt: 'ちくびの ちかくに おくと 2ふん いないに すいつき、そのあとも なんかげつも ちくびの まわりの けを にぎる',
    svg: `<rect x="30" y="40" width="260" height="120" rx="40" style="fill:#f3e1cf;stroke:${DARK};stroke-width:2"/>
      ${[0, 1, 2, 3].map(i => `<circle cx="${90 + i * 46}" cy="76" r="6" ${fill(C.pink)}/>`).join('')}${bean(150, 104, 2)}<path d="M176 82L182 92" style="stroke:#d98a80;stroke-width:3"/>
      ${clockFig(222, 112)}${T(222, 146, '2ふん いない', 'tx-s')}
      ${cap('ちくびに すいつく')}`,
  };
  F['kng-peek'] = {
    alt: 'ワラビーの あかちゃんは 5かげつはん ごろ はじめて ふくろから あたまを だす',
    svg: `${ground(168, 60, 260)}${roo(150, 168, 1.35, { col: GREY, joey: true })}${T(250, 100, '5かげつはん', 'tx')}${T(250, 120, 'はじめて かお', 'tx-s')}
      ${cap('ふくろから かおを だす')}`,
  };
  F['kng-leave'] = {
    alt: 'アカカンガルーの こは やく 235にちで ふくろを でるが、12かげつ ごろまで おちちを のむ',
    svg: `<path d="M30 110H290" style="stroke:${C.gray};stroke-width:3"/>${[['うまれる', 40], ['8かげつ', 165], ['12かげつ', 270]].map(([s, x]) => `<circle cx="${x}" cy="110" r="6" ${fill(C.gray)}/>${T(x, 140, s, 'tx-s')}`).join('')}
      <rect x="40" y="70" width="125" height="18" rx="6" ${fill(C.orange)}/>${T(102, 62, 'ふくろに もぐる', 'tx-s')}
      <rect x="40" y="90" width="230" height="10" rx="4" ${fill(C.pink)}/>${T(220, 62, 'おちちは つづく', 'tx-s')}
      ${cap('ふくろを でても おちちは のむ')}`,
  };
  function clockFig(x, y) { return `<circle cx="${x}" cy="${y}" r="16" style="fill:#fff;stroke:${C.gray};stroke-width:2"/><path d="M${x} ${y}V${y - 11}M${x} ${y}l6 4" style="stroke:${C.ink || '#444'};stroke-width:2"/>`; }

  // ---------- はねかた ----------
  F['kangaroo-hop'] = {
    alt: 'カンガルーは うしろあしで おおきく はねて すすむ',
    svg: `${ground(170, 0, 320)}${roo(190, 120, 1.25, { pose: 'hop' })}<path d="M40 168Q90 90 150 140" style="fill:none;stroke:${C.gray};stroke-width:2;stroke-dasharray:5 6"/>
      ${cap('うしろあしで ぴょーん')}`,
  };
  F['kng-five'] = {
    alt: 'ゆっくりの ときは まえあしと しっぽを じめんに つけ、うしろあしを まえに ふりだす。しっぽが 5ほんめの あし',
    svg: `${ground(160, 20, 300)}${roo(180, 160, 1.6, { pose: 'five', tailCol: TAIL })}
      ${T(70, 136, 'しっぽ', 'tx-s')}${T(272, 150, 'まえあし', 'tx-s')}${L('M250 146L226 152')}
      ${cap('しっぽも あしの ひとつ')}`,
  };
  F['kng-tailpush'] = {
    alt: 'しっぽが からだを まえに おしだす ちからは、まえあしと うしろあしを あわせた くらい',
    svg: `${bar(110, 70, 150, 26, TAIL, 'しっぽ', '')}${bar(110, 110, 70, 26, RED, 'あし', '')}${bar(180, 110, 80, 26, '#a86b45', '', '')}${T(225, 128, 'うしろ', 'tx-w')}${T(145, 128, 'まえ', 'tx-w')}
      ${T(185, 56, 'まえへ おす ちから', 'tx-s')}
      ${cap('しっぽは あしと おなじくらい おす')}`,
  };
  F['kng-switch'] = {
    alt: 'じそく 6〜7キロで 5ほんあし あるきから 2ほんあしの ジャンプに きりかえる',
    svg: `${ground(140, 10, 310)}${roo(80, 140, 0.9, { pose: 'five' })}${roo(240, 110, 0.9, { pose: 'hop' })}${A('M130 110H170')}
      ${T(150, 96, '6〜7キロ', 'tx-s')}${T(80, 166, 'ゆっくり', 'tx-s')}${T(240, 166, 'はやい', 'tx-s')}
      ${cap('じそく 6〜7キロで きりかえ')}`,
  };
  F['kng-stride'] = {
    alt: 'はやく なっても 1びょうに はねる かいすうは ほぼ おなじ。1かいで とぶ きょりが のびる',
    svg: `${ground(80, 20, 300)}${[0, 1, 2].map(i => `<path d="M${40 + i * 50} 78q25 -30 50 0" style="fill:none;stroke:${C.gray};stroke-width:2.5"/>`).join('')}${T(280, 70, 'ゆっくり', 'tx-s')}
      ${ground(150, 20, 300)}${[0, 1, 2].map(i => `<path d="M${30 + i * 80} 148q40 -40 80 0" style="fill:none;stroke:${C.red};stroke-width:2.5"/>`).join('')}${T(290, 124, 'はやい', 'tx-s')}
      ${cap('かいすうは おなじ、1かいが ながく')}`,
  };
  F['kng-cross'] = {
    alt: 'はねる カンガルーは はやく なっても つかう さんその りょうが ほぼ おなじ。4ほんあしは はやいほど ふえる。じそく 18キロより はやいと はねるほうが すくない',
    svg: `<path d="M50 160H290M50 160V40" style="stroke:${C.gray};stroke-width:2"/>
      <path d="M60 140L280 50" style="stroke:${C.blue};stroke-width:4"/><path d="M90 100H280" style="stroke:${RED};stroke-width:4"/>
      <circle cx="157" cy="100" r="5" ${fill(C.ink || '#444')}/>${T(157, 124, '18キロ', 'tx-s')}
      ${T(282, 40, '4ほんあし', 'tx-s', 'end')}${T(282, 92, 'カンガルー', 'tx-s', 'end')}${T(40, 50, 'さんそ', 'tx-s', 'end')}${T(270, 176, 'はやさ', 'tx-s')}
      ${cap('はやいと はねる ほうが とく')}`,
  };
  F['kng-tendon'] = {
    alt: 'ちゃくちで あしの うしろの アキレスけんが のびて ちからを ため、けりだす ときに もどって ちからを かえす。ゴムと おなじ',
    svg: `<path d="M60 40L90 100L60 150L120 150" style="fill:none;stroke:${RED};stroke-width:14;stroke-linecap:round;stroke-linejoin:round"/>
      <path d="M86 60Q100 110 64 150" style="fill:none;stroke:${TEN};stroke-width:5"/>${T(118, 70, 'けん（のびる）', 'tx-s', 'start')}${L('M122 76L98 98')}
      <path d="M210 60V80" style="stroke:${C.gray};stroke-width:3"/><path d="M200 80Q210 120 200 150M220 80Q210 120 220 150" style="fill:none;stroke:${C.yellow};stroke-width:4"/>${T(250, 120, 'わゴム', 'tx-s')}
      ${cap('すじが ゴムのように ちからを ためる')}`,
  };
  F['kng-uphill'] = {
    alt: 'さかを のぼって はねると たいらな ところより ずっと たくさんの エネルギーを つかう。きんにくの こうりつは やく 30％で ふつう',
    svg: `<path d="M20 170L300 90V170Z" ${fill(GROUND)}/>${roo(150, 128, 0.8, { pose: 'hop' })}${A('M180 96L230 80')}
      ${T(80, 70, 'きんにく 30％', 'tx')}${T(80, 90, '（ふつう）', 'tx-s')}
      ${cap('のぼりざかは たいへん')}`,
  };
  F['kng-fast'] = {
    alt: 'はやく はねる ときは しっぽを じめんに つけず バランスを とる。じそく 50キロにも なる',
    svg: `${ground(170, 0, 320)}${roo(170, 130, 1.3, { pose: 'hop' })}<path d="M40 40H90M30 60H80M40 80H90" style="stroke:${C.gray};stroke-width:2;stroke-linecap:round"/>
      ${tag(262, 156, 'じそく 50キロ')}${T(70, 120, 'しっぽで バランス', 'tx-s')}
      ${cap('しっぽは うかせて バランス')}`,
  };
  F['kng-h-look'] = {
    alt: 'ゆっくりの とき しっぽが じめんに つくか、はねる とき うくかを くらべる。わゴムを ゆびに かけて もどる ちからを かんじる',
    svg: `${ground(150, 10, 210)}${roo(80, 150, 0.8, { pose: 'five', tailCol: TAIL })}${roo(180, 120, 0.7, { pose: 'hop' })}
      <circle cx="270" cy="90" r="22" style="fill:none;stroke:${C.yellow};stroke-width:4"/>${T(270, 134, 'わゴム', 'tx-s')}
      ${cap('しっぽは つく？ うく？')}`,
  };

  // ---------- おちち ----------
  F['kangaroo-milk'] = {
    alt: 'カンガルーの おかあさんは おなかの なかの こ、ふくろの なかの こ、そとに でた こを いっしょに そだてる',
    svg: `${ground(168, 30, 290)}${roo(140, 168, 1.35, { col: GREY, joey: true })}${roo(240, 168, 0.6, { col: '#b6a59a' })}<circle cx="136" cy="96" r="7" ${fill(JOEY)}/>
      ${cap('3びきを いっしょに')}`,
  };
  F['kng-three'] = {
    alt: 'おなかの なかの こ、ふくろの なかで ちくびに ついた こ、そとに いて のみに もどる こ',
    svg: `${ground(168, 30, 290)}${roo(130, 168, 1.35, { col: GREY, joey: true })}${roo(250, 168, 0.6, { col: '#b6a59a' })}<circle cx="126" cy="96" r="7" ${fill(JOEY)}/>
      ${chip(60, 60, '1', C.pale, 12)}${L('M70 66L118 92')}${chip(60, 120, '2', C.pale, 12)}${L('M72 118L140 112')}${chip(260, 70, '3', C.pale, 12)}
      ${T(60, 40, 'おなか', 'tx-s')}${T(48, 150, 'ふくろ', 'tx-s')}${T(260, 50, 'そと', 'tx-s')}
      ${cap('おなか・ふくろ・そと')}`,
  };
  F['kng-pause'] = {
    alt: 'つぎの こは さいぼうが 80〜100こ ほどの ちいさな たまの だんかいで そだつのを とめる。はいきゅうみん',
    svg: `<circle cx="120" cy="96" r="50" style="fill:#f7dcd5;stroke:${C.pink};stroke-width:3"/>${Array.from({ length: 22 }, (_, i) => { const a = i / 22 * Math.PI * 2; return `<circle cx="${120 + 40 * Math.cos(a)}" cy="${96 + 40 * Math.sin(a)}" r="5" ${fill(JOEY)}/>`; }).join('')}
      <rect x="220" y="70" width="12" height="50" rx="3" ${fill(C.gray)}/><rect x="244" y="70" width="12" height="50" rx="3" ${fill(C.gray)}/>${T(238, 146, 'いちじ ていし', 'tx-s')}
      ${T(120, 30, '80〜100こ', 'tx-s')}
      ${cap('ちいさな たまで まつ')}`,
  };
  F['kng-signal'] = {
    alt: 'ふくろの こが ちくびを すうと プロラクチンが でて、おうたいが おさえられ、プロゲステロンが へり、おなかの こが とまる',
    svg: `${flow(['すう', 'ホルモン', 'おうたい', 'とまる'], 90, 46, 76, 30, [JOEY, C.pale, C.pale, C.grayL])}
      ${T(122, 138, 'プロラクチン', 'tx-s')}${T(198, 138, 'おさえる', 'tx-s')}
      ${cap('すう ことが とまれの あいず')}`,
  };
  F['kng-restart'] = {
    alt: 'ふくろの こが すう ちからが よわまると、とまって いた こが また そだちはじめる。11かげつ いじょう とまる ことも',
    svg: `${bar(40, 70, 150, 24, C.grayL, '', '')}${T(115, 88, 'とまって まつ', 'tx-s')}<path d="M190 82H210" class="arw"/>${bar(214, 70, 80, 24, C.pink, '', '')}${T(254, 88, 'そだつ', 'tx-s')}
      ${T(115, 124, '11かげつ いじょうも', 'tx-s')}${T(254, 124, 'すう ちから よわく', 'tx-s')}
      ${cap('まえの こが そだつと うごきだす')}`,
  };
  F['kng-twomilk'] = {
    alt: 'ちくびごとに ちがう おちちを だし、うまれたての こと おおきい こに おなじ ときに のませる',
    svg: `<rect x="40" y="50" width="240" height="100" rx="40" style="fill:#f3e1cf;stroke:${DARK};stroke-width:2"/>
      <circle cx="110" cy="80" r="7" ${fill(C.pink)}/><circle cx="210" cy="80" r="7" ${fill(C.pink)}/>
      ${bean(110, 110, 1.4)}<path d="M216 84Q230 120 250 146" style="stroke:${GREY};stroke-width:14;stroke-linecap:round"/>
      ${tag(110, 32, 'うすい おちち')}${tag(214, 32, 'こい おちち')}
      ${cap('ちくびごとに ちがう おちち')}`,
  };
  F['kng-milkchange'] = {
    alt: 'はじめの おちちは うすく、こが そだつと たんぱくしつや あぶらが おおい こい おちちに なる。てつは やく 3ばい',
    svg: `${[0, 1, 2].map(i => `<rect x="${60 + i * 80}" y="${130 - 30 - i * 20}" width="40" height="${30 + i * 20}" rx="4" style="fill:${['#fdf6e8', '#f6e3bd', '#eec98a'][i]};stroke:${C.gray};stroke-width:1.5"/>`).join('')}
      ${T(80, 150, 'はじめ', 'tx-s')}${T(160, 150, 'なかごろ', 'tx-s')}${T(240, 150, 'ちちばなれ', 'tx-s')}${A('M60 50H260')}${T(160, 40, 'だんだん こく', 'tx-s')}
      ${cap('そだつと おちちが こく なる')}`,
  };
  F['kng-clean'] = {
    alt: 'ふくろからは ばいきんを おさえる たんぱくしつが でる。おちちにも めんえきの ちからが はいって いる',
    svg: `<path d="M60 70Q160 40 260 70Q250 160 160 160Q70 160 60 70Z" style="fill:#f3e1cf;stroke:${DARK};stroke-width:2"/>${bean(160, 120, 1.6)}
      ${[0, 1, 2].map(i => `<circle cx="${90 + i * 70}" cy="${60 - (i % 2) * 14}" r="8" ${fill(C.green)}/>${ng(90 + i * 70, 60 - (i % 2) * 14, 10)}`).join('')}
      ${cap('ふくろが ばいきんを おさえる')}`,
  };
  F['kng-swamp'] = {
    alt: 'ほかの カンガルーは うんだ あとに こうび するが、ヌマワラビーは うむ 1〜2にち まえに こうびし、もう ひとつの しきゅうで つぎの こが できる',
    svg: `<ellipse cx="110" cy="96" rx="44" ry="40" style="fill:#f7dcd5;stroke:${C.pink};stroke-width:3"/><ellipse cx="210" cy="96" rx="44" ry="40" style="fill:#f7dcd5;stroke:${C.pink};stroke-width:3"/>
      ${bean(110, 96, 2)}<circle cx="210" cy="96" r="10" ${fill(JOEY)}/>${T(110, 158, 'うまれる まえ', 'tx-s')}${T(210, 158, 'つぎの こ', 'tx-s')}
      ${T(160, 30, 'ヌマワラビー', 'tx')}
      ${cap('うむ まえに つぎの こが できる')}`,
  };
  F['kng-m-look'] = {
    alt: 'ふくろから かおや あしを だす こと、そとから あたまを ふくろに つっこむ おおきな こを さがす',
    svg: `${ground(168, 20, 300)}${roo(110, 168, 1.3, { col: GREY, joey: true })}${roo(230, 150, 0.8, { pose: 'five', col: '#b6a59a', flip: true })}
      ${face(280, 40, 0.8)}
      ${cap('あたまを いれて いる こ、いるかな')}`,
  };

  // ---------- れきし ----------
  F['kangaroo-history'] = {
    alt: '1770ねん、クックの ふねの ひとたちが はじめて カンガルーを くわしく かきのこした',
    svg: `${ship(90, 120, 1.2)}<path d="M0 140H180" style="stroke:${C.blue};stroke-width:3"/>${ground(160, 180, 320)}${roo(260, 160, 0.9)}
      ${tag(90, 30, '1770ねん')}
      ${cap('ふねの ひとが カンガルーを みる')}`,
  };
  F['kng-ship'] = {
    alt: 'エンデバーごうは がんしょうで ふねを いため、しゅうりの ため エンデバーがわに よった。そこは グーグ・イミディルの ひとたちの とち',
    svg: `<path d="M0 130H320" style="stroke:${C.blue};stroke-width:3"/>${ship(110, 112, 1.1)}<path d="M150 130l10 -14l8 14l8 -10l8 10" ${fill(C.gray)}/>${T(176, 150, 'がんしょう', 'tx-s')}
      ${ground(100, 230, 320)}${T(275, 80, 'りく', 'tx-s')}
      ${cap('ふねを なおしに りくへ')}`,
  };
  F['kng-see'] = {
    alt: '6がつ 24にち クックが はじめて みた。7がつ 7にち バンクスの いぬが 4とうを おいかけた',
    svg: `${ground(160, 0, 320)}${adult(60, 70, 0.8)}<path d="M100 150l10 -12h26l8 -10l4 6l-6 6v12h-4v-8h-20v8h-4z" ${fill('#c9c1b5')}/>
      ${roo(200, 160, 0.6)}${roo(250, 150, 0.5, { col: GREY })}${roo(290, 160, 0.55)}
      ${tag(200, 34, '6がつ 24にち')}
      ${cap('みた ことの ない どうぶつ')}`,
  };
  F['kng-cook'] = {
    alt: 'クックの にっし：まえあし 8インチ、うしろあし 22インチ、1かいに 7〜8フィート はねる。あたまと みみは ウサギに にる',
    svg: `${ground(160, 30, 230)}${roo(110, 160, 1.15)}<path d="M136 92V108" style="stroke:${C.red};stroke-width:3"/>${T(166, 90, '8インチ', 'tx-s', 'start')}
      <path d="M90 160V120" style="stroke:${C.red};stroke-width:3"/>${T(40, 130, '22インチ', 'tx-s')}
      <rect x="236" y="40" width="72" height="100" rx="4" style="fill:#f5ecd2;stroke:${C.brown};stroke-width:2"/>${[0, 1, 2, 3, 4].map(i => `<path d="M246 ${58 + i * 16}H298" style="stroke:${C.brown};stroke-width:1.5"/>`).join('')}${T(272, 156, 'にっし', 'tx-s')}
      ${cap('みみは ウサギ、うしろあしは ながい')}`,
  };
  F['kng-stubbs'] = {
    alt: 'スタッブズには いきた カンガルーが いなかった。ことばの せつめい、スケッチ、ふくらませた かわ だけで えを かいた',
    svg: `${frame(170, 34, 130, 110)}${roo(240, 132, 0.8)}
      <path d="M40 100q20 -30 50 -10q20 14 10 40q-30 10 -60 -30z" ${fill('#c9a07c')}/>${T(70, 150, 'かわ', 'tx-s')}
      <rect x="100" y="40" width="44" height="34" rx="3" style="fill:#fff;stroke:${C.gray};stroke-width:1.5"/><path d="M108 66q8 -16 18 -10q8 6 12 -4" style="fill:none;stroke:${C.gray};stroke-width:1.5"/>${T(122, 92, 'スケッチ', 'tx-s')}
      ${A('M148 100H164')}
      ${cap('ほんものを みないで えに した')}`,
  };
  F['kng-print'] = {
    alt: '1773ねん、えを もとに した はんがが こうかいきに のり、19せいきの あいだ カンガルーの きまった すがたに なった',
    svg: `<rect x="60" y="34" width="200" height="120" rx="4" style="fill:#fbf6ea;stroke:${C.gray};stroke-width:2"/><path d="M160 34V154" style="stroke:${C.gray};stroke-width:1.5"/>
      ${roo(110, 138, 0.7, { col: '#8a7f73' })}${[0, 1, 2, 3, 4].map(i => `<path d="M176 ${58 + i * 16}H246" style="stroke:${C.gray};stroke-width:1.5"/>`).join('')}
      ${tag(160, 24, '1773ねん')}
      ${cap('はんがで せかいに ひろまる')}`,
  };
  F['kng-crest'] = {
    alt: 'カンガルーは やがて オーストラリアの くにの もんしょうに はいり、くにを あらわす しるしに なった',
    svg: `<path d="M130 50H190V110Q190 140 160 150Q130 140 130 110Z" style="fill:${C.pale};stroke:${C.brown};stroke-width:3"/>${star(160, 90, 14)}
      ${roo(100, 160, 0.8, { flip: false })}<path d="M200 70q20 -10 40 0q-6 30 -20 50q-14 -20 -20 -50z" ${fill('#9a8a7a')}/>
      ${cap('くにの しるしに なった')}`,
  };
  F['kng-now'] = {
    alt: '1973ねん、いきた カンガルーに マスクを つけて ランニングマシンで さんそを はかった。2013ねん、ちょうおんぱで おなかの なかを みた',
    svg: `<rect x="20" y="130" width="160" height="16" rx="8" ${fill(C.gray)}/>${roo(110, 130, 0.75, { pose: 'hop' })}<circle cx="146" cy="82" r="7" style="fill:none;stroke:${C.blue};stroke-width:3"/>
      ${T(100, 40, '1973ねん', 'tx-s')}
      <ellipse cx="250" cy="100" rx="50" ry="36" style="fill:#f7dcd5;stroke:${C.pink};stroke-width:2"/>${bean(250, 100, 1.6)}${T(250, 40, '2013ねん', 'tx-s')}
      ${cap('いきた カンガルーで はかる')}`,
  };
  F['kng-timeline'] = {
    alt: '1770ねん にっし、1772〜1773ねん えと はんが、1973ねん はねかたを はかる、2013ねん うまれる まえの うごきを みる',
    svg: `<path d="M30 100H290" style="stroke:${C.gray};stroke-width:3"/>${[['1770', 'にっし', 40], ['1773', 'はんが', 120], ['1973', 'はかる', 200], ['2013', 'おなか', 280]].map(([y, s, x]) => `<circle cx="${x}" cy="100" r="7" ${fill(C.orange)}/>${T(x, 80, y, 'tx-s')}${T(x, 128, s, 'tx-s')}`).join('')}
      ${cap('すこしずつ わかって きた')}`,
  };
  F['kng-hi-look'] = {
    alt: 'どうぶつえんで まえあしと うしろあしの ながさを くらべる',
    svg: `${ground(170, 40, 240)}${roo(140, 170, 1.4)}<path d="M176 86V104" style="stroke:${C.red};stroke-width:3"/><path d="M110 168V124" style="stroke:${C.red};stroke-width:3"/>
      ${T(200, 92, 'まえ', 'tx-s', 'start')}${T(80, 140, 'うしろ', 'tx-s')}${face(280, 50, 0.8)}
      ${cap('なんばいか よそう しよう')}`,
  };

  // ---------- ことば ----------
  F['kangaroo-words'] = {
    alt: 'カンガルーと いう なまえは オーストラリアの グーグ・イミディルごの ことば',
    svg: `${ground(170, 40, 200)}${roo(110, 170, 1.1)}${say(180, 40, 120, 44, '', 166, 100)}${T(240, 68, 'ガングル', 'tx')}
      ${cap('もとは グーグ・イミディルご')}`,
  };
  F['kng-gangurru'] = {
    alt: 'ガングルは おおきな くろか はいいろの カンガルーの オスの なまえ。この ことばは カンガルーを 8しゅるい いじょう いいわける',
    svg: `${ground(160, 10, 310)}${roo(80, 160, 1, { col: '#5f5a57' })}${tag(80, 30, 'ガングル')}
      ${[0, 1, 2, 3].map(i => roo(170 + i * 38, 160, 0.38, { col: ['#b08a6a', GREY, RED, '#8f7c6a'][i] })).join('')}${T(230, 110, '8しゅるい いじょう', 'tx-s')}
      ${cap('ある 1しゅるいの オスの なまえ')}`,
  };
  F['kng-all'] = {
    alt: 'クックは その ことばを すべての カンガルーや ワラビーの なまえだと おもいこんだ',
    svg: `${ground(160, 10, 310)}${roo(60, 160, 0.8, { col: '#5f5a57' })}${roo(140, 160, 0.8)}${roo(210, 160, 0.6, { col: GREY })}${roo(270, 160, 0.45, { col: '#b08a6a' })}
      <rect x="20" y="30" width="290" height="30" rx="15" style="fill:none;stroke:${C.red};stroke-width:2.5;stroke-dasharray:6 5"/>${T(165, 50, 'ぜんぶ カンガルー？', 'tx')}
      ${cap('みんなの なまえに なった')}`,
  };
  F['kng-spell'] = {
    alt: 'つづりは いろいろ：Kangooroo、Kanguru（クック）、Kongouro（スタッブズ）、Kanguroo（はんが）',
    svg: `${['カングールー', 'カングル', 'コングーロ', 'カングルー'].map((s, i) => `<rect x="${30 + (i % 2) * 140}" y="${44 + Math.floor(i / 2) * 60}" width="120" height="40" rx="8" style="fill:#fbf6ea;stroke:${C.gray};stroke-width:1.5"/>${T(90 + (i % 2) * 140, 70 + Math.floor(i / 2) * 60, s, 'tx')}`).join('')}
      ${T(90, 34, 'クック', 'tx-s')}${T(230, 34, 'クック', 'tx-s')}${T(90, 158, 'スタッブズ', 'tx-s')}${T(230, 158, 'はんが', 'tx-s')}
      ${cap('かきかたは ばらばら')}`,
  };
  F['kng-myth'] = {
    alt: '1820ねん、キングは べつの ことば メヌア を きいた。そこから「わからない」と いう はなしが うまれたが まちがい',
    svg: `${say(30, 40, 120, 44, '', 70, 100)}${T(90, 68, 'メヌア', 'tx')}${say(180, 40, 120, 44, '', 220, 100)}${T(240, 68, 'わからない？', 'tx')}${ng(290, 50, 10)}
      ${adult(90, 100, 0.5)}${T(130, 150, '1820 キング', 'tx-s', 'start')}
      ${cap('「わからない」は まちがい')}`,
  };
  F['kng-1970'] = {
    alt: '1898ねん モリスは「ありうるが しょうこが いる」と かいた。1970ねんだいに まちがいと わかり、げんちで ガングルが たしかめられた',
    svg: `<rect x="30" y="50" width="100" height="80" rx="4" style="fill:#fbf6ea;stroke:${C.brown};stroke-width:2"/>${T(80, 90, '？', 'tx-b')}${T(80, 150, '1898 モリス', 'tx-s')}
      ${A('M140 90H180')}
      <rect x="190" y="50" width="100" height="80" rx="4" style="fill:#eef6f0;stroke:${C.green};stroke-width:2"/>${ok(240, 90, 18)}${T(240, 150, '1970ねんだい', 'tx-s')}
      ${cap('しらべて たしかめた')}`,
  };
  F['kng-cow'] = {
    alt: '1788ねん、シドニーの ダルグの ひとたちは カンガルーを「たべられる どうぶつ」と おもい、うしを みて これも カンガルーか と きいた',
    svg: `${ground(160, 120, 310)}<g transform="translate(220 160)"><rect x="-44" y="-62" width="80" height="40" rx="16" style="fill:#fff;stroke:${C.gray};stroke-width:2"/><circle cx="-20" cy="-48" r="7" ${fill(C.coal || '#444')}/><rect x="36" y="-70" width="24" height="22" rx="8" style="fill:#fff;stroke:${C.gray};stroke-width:2"/><path d="M-36 -22v22M-20 -22v22M16 -22v22M30 -22v22" style="stroke:${C.gray};stroke-width:5"/></g>
      ${say(30, 40, 120, 44, '', 100, 90)}${T(90, 68, 'カンガルー？', 'tx')}${face(90, 120, 0.9)}
      ${cap('うしも カンガルー？')}`,
  };
  F['kng-horse'] = {
    alt: 'バーカンジごの ひとたちは この ことばを うまの なまえに つかった',
    svg: `${ground(160, 60, 280)}<g transform="translate(160 160)" style="fill:#a8794f"><ellipse cx="0" cy="-52" rx="50" ry="18"/><path d="M34 -62L54 -100L66 -94L50 -52Z"/><ellipse cx="66" cy="-100" rx="18" ry="9" transform="rotate(30 66 -100)"/><path d="M56 -112l4 -12l5 11z"/><rect x="-40" y="-44" width="8" height="44"/><rect x="-24" y="-44" width="8" height="44"/><rect x="22" y="-44" width="8" height="44"/><rect x="36" y="-44" width="8" height="44"/><path d="M-48 -58q-20 10 -16 40q8 -20 20 -30z"/></g>
      ${tag(170, 40, 'ガーングル')}
      ${cap('うまの なまえに')}`,
  };
  F['kng-yutai'] = {
    alt: 'にほんの どうぶつえんでは「ゆうたいもく カンガルーか」。ゆうたいは ふくろが ある なかまと いう いみ',
    svg: `<rect x="40" y="40" width="240" height="70" rx="8" style="fill:#fbf6ea;stroke:${C.gray};stroke-width:2"/>${T(160, 70, 'ゆうたいもく', 'tx-b')}${T(160, 96, 'カンガルーか', 'tx')}
      ${chip(110, 146, 'ふくろ', C.pale, 24)}${chip(210, 146, 'ある', C.pale, 24)}
      ${cap('ふくろが ある なかま')}`,
  };
  F['kng-w-look'] = {
    alt: 'どうぶつえんの かんばんで「〜カンガルー」と「〜ワラビー」の なまえを くらべる',
    svg: `${[0, 1].map(i => `<rect x="${40 + i * 140}" y="50" width="110" height="60" rx="6" style="fill:#fff;stroke:${C.gray};stroke-width:2"/><path d="M${95 + i * 140} 110V150" style="stroke:${C.gray};stroke-width:3"/>${T(95 + i * 140, 86, ['〜カンガルー', '〜ワラビー'][i], 'tx-s')}`).join('')}
      ${roo(95, 172, 0.3)}${roo(235, 172, 0.24, { col: '#b08a6a' })}
      ${cap('なかまか よそう しよう')}`,
  };
  F['kng-h-band'] = {
    alt: 'わゴムを ゆびに かけて すこし のばすと、もとに もどろうと する ちからを かんじる。カンガルーの けんも おなじように ちからを ためる',
    svg: `<circle cx="50" cy="96" r="15" ${fill(C.skin)}/><circle cx="104" cy="96" r="15" ${fill(C.skin)}/><rect x="32" y="78" width="90" height="36" rx="18" style="fill:none;stroke:${TEN};stroke-width:6"/>${T(77, 146, 'そっと', 'tx-s')}
      <circle cx="190" cy="96" r="15" ${fill(C.skin)}/><circle cx="274" cy="96" r="15" ${fill(C.skin)}/><rect x="172" y="80" width="120" height="32" rx="16" style="fill:none;stroke:${TEN};stroke-width:4"/>${A('M194 62H220')}${A('M270 62H244')}${T(232, 44, 'もどる ちから', 'tx-s')}${T(232, 146, 'すこし のばす', 'tx-s')}
      ${cap('のばすと もどろうと する')}`,
  };
})();
