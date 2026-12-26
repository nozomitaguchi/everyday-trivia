// 場面の図：いきもの（ハトの こそだて・ハトの くびふり・とりの れきし）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, shadow, cloud, sun, tree, plant, person, add } = window.AHA_SCENE;
  const RED = '#c9634e', OR = '#d9813c', BL = '#4f7fa8';
  const line = (d, c, w, o = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${o}/>`;
  const dash = (d, c = RED, w = 1.8) => line(d, c, w, ' stroke-dasharray="1 5"');
  const at = (x, y, s, svg, r = 0, f = 1) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${+(s * f).toFixed(3)} ${s})">${svg}</g>`;
  const dots = (c, l) => `<g fill="${c}">${l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
  const box = (cx, y, w, l, size = 12) => `<g class="lb"><rect x="${cx - w / 2}" y="${y}" width="${w}" height="${l.length * 17 + 8}" rx="12" fill="${WHITE}"/>${l.map((s, i) => T(cx, y + 17 + i * 17, s, size)).join('')}</g>`;
  const no = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${RED}"/>${line(`M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}M${x + r * 0.4} ${y - r * 0.4}l${-r * 0.8} ${r * 0.8}`, WHITE, 3)}`;
  const yes = (x, y) => `<circle cx="${x}" cy="${y}" r="11" fill="#4f9a70"/>${line(`M${x - 5} ${y}l4 4l7 -8`, WHITE, 3)}`;
  const ring = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${RED}" stroke-width="2.600"/>`;

  // ハト（もとは 左むき。(x, y) は 足もと。hx, hy は あたまの まんなか）
  const G = { b: '#a3abb7', bs: '#828b99', w: '#bcc3cc', ws: '#98a1ad', t: '#6c7482', tt: '#474c56', g: '#4f9179', gs: '#3b7562', p: '#8b72a3', h: '#8f98a5', hs: '#757e8c', e: '#e08a45', c: WHITE };
  const Y = { ...G, b: '#a5a5a1', bs: '#87877f', w: '#b9b9b3', ws: '#9b9b95', g: '#94978f', gs: '#7f837b', p: '#9a9791', h: '#9c9d99', hs: '#84857f', e: '#5a4334', c: '#d9a3a3' };
  const head = (hx = -32, hy = -118, k = G) => `<g transform="translate(${hx} ${hy})"><circle r="14" fill="${k.h}"/><path d="M12 -7A14 14 0 0 1 -6 12.500Q10 12 12 -7Z" fill="${k.hs}"/><path d="M-12 -4L-27 5L-12 7Z" fill="#4a4543"/><ellipse cx="-13" cy="-2.500" rx="${k === Y ? 2.6 : 4.2}" ry="${k === Y ? 1.9 : 3}" fill="${k.c}"/><circle cx="-3" cy="-2" r="4.800" fill="${k.e}"/><circle cx="-3.500" cy="-2" r="2.800" fill="${INK}"/><circle cx="-4.500" cy="-3" r="1" fill="${WHITE}"/></g>`;
  const neck = (hx = -32, hy = -118, k = G) => {
    const y = hy + 3, m = (a, b, t) => +(a + (b - a) * t).toFixed(1);
    const fx = m(hx - 12.5, -43, 0.55), fy = m(y, -68, 0.6), rx = m(hx + 12.5, -2, 0.55), ry = m(y, -80, 0.6);
    return `<path d="M${hx - 12.5} ${y}L${fx} ${fy}L-43 -68Q-24 -52 -2 -78L${rx} ${ry}L${hx + 12.5} ${y}Z" fill="${k.g}"/><path d="M${hx + 12.5} ${y}L${rx} ${ry}L-2 -78Q-10 -68 -22 -64L${m(hx, rx, 0.7)} ${ry}L${hx + 3} ${y}Z" fill="${k.gs}"/><path d="M${fx} ${fy}L-43 -68Q-24 -52 -2 -78L${rx} ${ry}Q${m(fx, rx, 0.5)} ${m(fy, ry, 0.5) + 9} ${fx} ${fy}Z" fill="${k.p}"/>`;
  };
  const body = (k = G) => `<path d="M36 -54L92 -30L88 -17L32 -32Z" fill="${k.t}"/><path d="M80 -35L92 -30L88 -17L76 -20.500Z" fill="${k.tt}"/><path d="M-40 -72C-46 -50 -34 -30 -8 -26C20 -22 46 -32 54 -46C46 -66 14 -84 -14 -84Q-34 -84 -40 -72Z" fill="${k.b}"/><path d="M-42 -60C-42 -42 -30 -29 -8 -26C20 -22 46 -32 54 -46C30 -38 -20 -36 -42 -60Z" fill="${k.bs}"/>`;
  const wing = (k = G) => `<path d="M-16 -70C6 -82 40 -66 80 -33C54 -28 14 -32 -6 -44C-18 -52 -22 -62 -16 -70Z" fill="${k.w}"/><path d="M-19 -60C-8 -46 30 -40 62 -46L80 -33C54 -28 14 -32 -6 -44C-14 -49 -18 -55 -19 -60Z" fill="${k.ws}"/>${line('M20 -70Q28 -54 18 -38M38 -60Q44 -48 36 -33', '#4a505b', 5.5)}`;
  const LEG = '#cf7566';
  const stand = line('M-8 -28L-10 -2M10 -27L10 -2M-20 0L-10 -2L-1 1M0 0L10 -2L19 1', LEG, 4.4);
  const step = line('M-10 -28L-24 -3M12 -27L24 -12L34 -2M-36 0L-24 -3L-14 1M34 -2L24 1M34 -2L42 -6', LEG, 4.4);
  const run = line('M-10 -28L-34 -14L-46 -3M-58 -2L-46 -3L-36 1M12 -27L36 -18L48 -24M48 -24L54 -16M48 -24L58 -26', LEG, 4.4);
  const pigeon = (x, y, s, f = 1, o = {}) => { const k = o.k || G, a = o.hx ?? -32, b = o.hy ?? -118; return at(x, y, s, `${o.legs ?? stand}${o.under || ''}${body(k)}${(o.ghost || []).map(([p, q]) => `<g opacity=".32">${neck(p, q, k)}${head(p, q, k)}</g>`).join('')}${neck(a, b, k)}${head(a, b, k)}${wing(k)}`, o.r || 0, f); };
  const FWD = -66, BACK = -10; // あたまが まえ・うしろに ある とき

  // けしき
  const park = (h, y, o = {}) => `${bg(h, o.sky || '#c4e0e8')}<path d="M0 ${y - 34}Q90 ${y - 46} 180 ${y - 36}T320 ${y - 42}V${h}H0Z" fill="#a9cb8d"/><path d="M0 ${y - 10}Q90 ${y - 20} 190 ${y - 11}T320 ${y - 16}V${h}H0Z" fill="#e2cd98"/><path d="M0 ${y + 18}Q90 ${y + 9} 190 ${y + 17}T320 ${y + 12}V${h}H0Z" fill="#cfb47c"/>`;
  const fence = (x0, x1, y, h, st, c = '#b0835a', d = '#8f6844') => { let p = ''; for (let x = x0; x <= x1; x += st) p += `M${x - 3} ${y}V${y - h}l3 -4l3 4V${y}Z`; return `<path d="M${x0 - 8} ${y - h * 0.8}H${x1 + 8}v5H${x0 - 8}ZM${x0 - 8} ${y - h * 0.32}H${x1 + 8}v5H${x0 - 8}Z" fill="${d}"/><path d="${p}" fill="${c}"/>`; };
  const nest = (x, y, s) => at(x, y, s, `<path d="M-40 -14Q0 2 40 -14C40 -2 28 6 16 6H-18C-30 6 -40 -2 -40 -14Z" fill="#a8794f"/><path d="M-22 5Q26 4 40 -14C40 -2 28 6 16 6Z" fill="#855a37"/>${line('M-36 -8l24 7M-20 1l30 -7M4 1l28 -9M14 -9l22 5M-42 -13l12 -4M28 -14l14 3', '#c99c6e', 2.4)}`);
  const egg = (x, y, r = 8) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.28}" fill="#fbf3e4"/><path d="M${x + r * 0.95} ${y - r * 0.3}A${r} ${r * 1.28} 0 0 1 ${x - r * 0.5} ${y + r * 1.1}Q${x + r * 0.8} ${y + r * 0.7} ${x + r * 0.95} ${y - r * 0.3}Z" fill="#dfd2ba"/>`;
  // 目と口を (dx, dy) だけ よせた人
  const looker = (x, y, s, dx, dy, o) => person(x, y, s, o).replace(/(<circle cx="-3" cy="-30\.400".*)<\/g>$/, `<g transform="translate(${dx} ${dy})">$1</g></g>`);
  const KID = { top: '#5f9f7f', bottom: '#5a5f70' }, MOM = { top: '#6a98bd', bottom: '#4f5d70', long: true, hair: '#6b4a35' };
  const foot = (x, y, s = 1, c = '#a5533f') => line(`M${x} ${y}h${9 * s}M${x} ${y}l${7 * s} ${-6 * s}M${x} ${y}l${7 * s} ${6 * s}M${x} ${y}h${-4 * s}`, c, 2.2);

  // ---------- 1年じゅう ----------
  {
    const x = i => 17 + i * 26, S = ['#cfdfe6', '#cfdfe6', '#ecd3d6', '#ecd3d6', '#ecd3d6', '#c9dfb4', '#c9dfb4', '#c9dfb4', '#ecd2a8', '#ecd2a8', '#ecd2a8', '#cfdfe6'];
    const chick = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="4.600" fill="#edd58c"/><path d="M${cx + 3} ${cy - 1}l5 2l-5 1.500Z" fill="#a97f78"/><circle cx="${cx + 1.6}" cy="${cy - 1}" r="1" fill="${INK}"/>`;
    const n = (cx, cy) => `${chick(cx - 5, cy - 9)}${chick(cx + 3, cy - 9)}<path d="M${cx - 11} ${cy - 8}Q${cx} ${cy - 3} ${cx + 11} ${cy - 8}Q${cx + 9} ${cy} ${cx + 3} ${cy}H${cx - 4}Q${cx - 10} ${cy} ${cx - 11} ${cy - 8}Z" fill="#9a6d45"/>`;
    let s = '';
    for (let i = 0; i < 12; i++) {
      const c = x(i), busy = i > 2 && i < 9;
      s += `<rect x="${c - 13}" y="58" width="26" height="92" fill="${S[i]}"/>${busy ? `<rect x="${c - 13}" y="94" width="26" height="4" fill="#efe9dd"/>${n(c, 94)}` : ''}${n(c, 140)}${T(c, 170, i + 1, 13, INK, 'middle', busy ? 700 : '')}`;
    }
    add('pb-year-round', '320 212', '1ねんの カレンダー。ドバトは 1ねんじゅう こそだてを する ことが あり、とくに はるから なつに さかん。1ねんに なんども ヒナを そだてる', `${bg(212, '#b9b2a4')}<path d="M0 0H320V44H0Z" fill="#8f98a0"/><path d="M0 40H320V50H0Z" fill="#6f7880"/><path d="M0 50H320V58H0Z" fill="#8f887a"/>
      ${s}<path d="M0 58H4V150H0ZM316 58H320V150H316Z" fill="#8f887a"/><path d="M0 140H320V152H0Z" fill="#efe9dd"/><path d="M0 149H320V153H0Z" fill="#a39b8d"/>${line(Array.from({ length: 11 }, (_, i) => `M${30 + i * 26} 60V139`).join(''), '#efe9dd', 2)}
      <path d="M82 176H238" stroke="${OR}" stroke-width="5" stroke-linecap="round"/>
      ${tag(160, 22, 'こそだては 1ねんじゅう', null, null, 13)}${tag(160, 194, 'はる〜なつに さかん', null, null, 13)}${T(284, 198, '（がつ）', 12)}`);
  }

  // ---------- ほうりつ ----------
  add('pb-law', '320 216', 'すの なかの たまごや ヒナを かってに とったり、すを うごかしたり しては いけない。ほうりつで まもられて いる。ハトに エサを あげない', `
    <rect width="157" height="216" fill="#d9d2c6"/><path d="M0 0H157V26H0Z" fill="#8f98a0"/><path d="M0 22H157V30H0Z" fill="#6f7880"/><rect x="12" y="42" width="134" height="92" rx="4" fill="#6b6459"/><path d="M12 42H146V56H12Z" fill="#565046"/><path d="M4 130H157V140H4Z" fill="#efe9dd"/><path d="M4 138H157V143H4Z" fill="#b3ab9c"/>
    ${egg(52, 108, 9)}${egg(74, 109, 9)}${nest(63, 126, 1)}
    <path d="M157 68L128 76L120 96L136 104L157 98Z" fill="#6a98bd"/><path d="M157 88L130 97L136 104L157 98Z" fill="#4f7fa8"/>${line('M124 88Q112 90 104 99M124 92Q114 98 108 108M127 95Q120 102 117 111', '#f3cfae', 7)}<circle cx="124" cy="91" r="9" fill="#f3cfae"/>${no(100, 66, 15)}
    <g transform="translate(163 0)"><rect width="157" height="216" fill="#c4e0e8"/><path d="M0 76Q80 64 157 74V216H0Z" fill="#a9cb8d"/>${tree(136, 82, 1.300)}<path d="M0 104Q80 96 157 102V216H0Z" fill="#e2cd98"/><path d="M0 150Q80 142 157 148V216H0Z" fill="#cfb47c"/>
    ${shadow(106, 152, 40, 5, .18)}${pigeon(100, 152, .56, 1, { hx: -46, hy: -108 })}<path d="M0 60L20 66L28 82L16 92L0 88Z" fill="#e5b844"/><path d="M0 80L20 88L16 92L0 88Z" fill="#c99a30"/><path d="M20 72Q38 72 42 82Q36 92 20 88Z" fill="#f3cfae"/>${line('M34 78L45 84M32 84L42 90', '#f3cfae', 5.5)}${dots('#c98a4a', [[46, 98, 2.4], [40, 110, 2.6], [50, 118, 2.4], [38, 136, 2.8], [50, 146, 2.8], [28, 148, 2.6], [40, 156, 2.6]])}${no(62, 52, 15)}</g>
    ${tag(78, 164, 'とらない・うごかさない', null, null, 11.5)}${tag(78, 192, 'ほうりつで まもられる', null, null, 11.5)}${tag(241, 192, 'エサを あげない', null, null, 13)}`);

  // ---------- 目とこぶ ----------
  {
    const lens = (id, cx, k) => `<clipPath id="pb-look-eyes-${id}"><circle cx="${cx}" cy="88" r="39"/></clipPath><circle cx="${cx}" cy="88" r="43" fill="${WHITE}"/><circle cx="${cx}" cy="88" r="39" fill="#dfeadb"/><g clip-path="url(#pb-look-eyes-${id})">${at(cx + 70, 291, 1.72, neck(-32, -118, k) + head(-32, -118, k))}</g>`;
    add('pb-look-eyes', '320 248', 'こどもが はなれた ところから、こうえんの ハトの かおを みくらべて いる。めの いろと、くちばしの つけねの こぶを みる', `${park(248, 186)}${tree(20, 156, 1.500)}
      <path d="M170 124L176 172M262 122L268 172" stroke="${WHITE}" stroke-width="3" opacity=".8"/>
      ${lens('a', 172, G)}${lens('b', 266, Y)}
      ${shadow(200, 208, 26, 4, .18)}${pigeon(196, 208, .32)}${shadow(290, 206, 26, 4, .18)}${pigeon(284, 206, .32, 1, { k: Y })}
      ${shadow(44, 216, 22, 4, .18)}${looker(44, 216, 1.85, 2.6, 0.6, KID)}${dash('M74 208H164', INK, 1.8)}
      ${tag(160, 18, 'めの いろと くちばしの こぶ', null, null, 13)}${tag(172, 140, 'おとな？')}${tag(266, 140, 'わかい？')}${tag(118, 232, 'はなれて みる')}
      ${tag(108, 56, 'め', 181, 81)}${tag(96, 98, 'こぶ', 165, 86)}`);
  }

  // ---------- はしの した ----------
  add('pb-look-ledge', '320 240', 'おとなと こどもが はしの したを みあげて いる。あめの かからない すきまに すが ある。さわらず、そっと みるだけ', `${bg(240, '#b9cad2')}${cloud(56, 14, 1.100, '#dbe3e6')}${line('M22 88l-3 10M52 104l-3 10M16 130l-3 10M38 150l-3 10M62 134l-3 10M12 176l-3 10M66 80l-3 10M44 180l-3 10', '#7fa6c0', 2.400)}
    <path d="M0 176Q60 164 120 172T320 170V240H0Z" fill="#8fae83"/><path d="M0 204Q100 194 200 202T320 198V240H0Z" fill="#c9b78f"/>
    <path d="M82 66H320V198H290V96H82Z" fill="#8d9691" opacity=".35"/><path d="M0 26H320V50H0Z" fill="#b9beb8"/><path d="M0 44H320V52H0Z" fill="#8f958f"/><path d="M80 52H320V66H80Z" fill="#7d847f"/><path d="M280 52H314V206H280Z" fill="#a9afa9"/><path d="M302 52H314V206H302Z" fill="#8a918b"/><path d="M178 106H280V116H178Z" fill="#b9beb8"/><path d="M178 113H280V118H178Z" fill="#8f958f"/><path d="M190 66H280V106H190Z" fill="#59605c"/>
    ${line('M8 27V14H312V27M50 14V27M92 14V27M134 14V27M176 14V27M218 14V27M260 14V27', '#8a918b', 3)}
    ${at(232, 107, .3, body() + neck() + head() + wing())}${nest(232, 103, .62)}
    ${shadow(98, 222, 24, 4, .18)}${looker(98, 222, 2.300, 2.4, -3, MOM)}${shadow(146, 226, 18, 4, .18)}${looker(146, 226, 1.700, 2.6, -3, KID)}
    ${dash('M162 158L208 113', INK, 1.8)}
    ${tag(136, 86, 'す', 208, 97)}${box(246, 152, 122, ['そっと みるだけ', 'さわらない', 'のぞきこまない'], 13)}`);

  // ---------- 3つの こま ----------
  {
    const D = 28, gy = [92, 166, 240];
    const row = (y, c1, c2) => `<path d="M0 ${y - 66}H320V${y + 8}H0Z" fill="${c1}"/><path d="M0 ${y - 14}H320V${y + 8}H0Z" fill="${c2}"/>${fence(29, 309, y - 12, 34, 28, '#c79a6c', '#a87c52')}<path d="M0 ${y - 4}H320V${y + 8}H0Z" fill="#dcc48c"/>`;
    add('phb-illusion', '320 278', 'じめんを めじるしに して、ハトの 3つの こまを くらべる。①あたまを まえへ だす。②あたまは おなじ ばしょに とまった まま、からだが あるいて おいつく。③また あたまを まえへ だす。あたまは うしろへは もどらない', `${bg(278, '#cfb47c')}<path d="M0 0H320V30H0Z" fill="#c4e0e8"/>
      ${row(gy[0], '#c4e0e8', '#a9cb8d')}${row(gy[1], '#d3e6e4', '#b3d198')}${row(gy[2], '#c4e0e8', '#a9cb8d')}
      ${pigeon(66, 92, .5, -1, { hx: FWD, hy: -112, legs: step })}${pigeon(66 + D, 166, .5, -1, { hx: BACK })}${pigeon(66 + D, 240, .5, -1, { hx: FWD, hy: -112, legs: step })}
      ${dash('M99 26V164')}${dash('M127 172V238')}${ring(99, 107, 11)}${arrow(125, 171, 90, 17, RED, 5.5)}
      ${tag(160, 16, 'じめんから みた あたまの ばしょ', null, null, 13)}${tag(234, 54, '① あたまを まえへ')}${tag(234, 118, '② あたまは そのまま')}${tag(234, 142, 'からだが おいつく')}${tag(234, 202, '③ また まえへ')}${tag(160, 264, 'あたまは うしろへ もどらない', null, null, 13)}`);
  }

  // ---------- すすみ方の グラフ ----------
  const tiny = (x, y, s = .5) => at(x, y, s, head(0, 0), 0, -1);
  add('phb-hold-thrust', '320 250', 'じかんと、まえへ すすんだ ながさの グラフ。からだは まっすぐ すこしずつ すすむ。あたまは かいだんの ように、たいらな ところ（とまる）と、きゅうに あがる ところ（つきだす）を くり返す', `${park(250, 210)}<path d="M40 214L30 246H40L50 214ZM280 214L290 246H280L270 214Z" fill="#8a6449"/><rect x="6" y="8" width="308" height="214" rx="8" fill="#a87c52"/><rect x="12" y="14" width="296" height="202" rx="4" fill="#fbf5e6"/>
    ${line('M34 196H298M34 196V44', '#6b6459', 2)}<path d="M302 196l-8 -4.500v9ZM34 38l-4.500 8h9Z" fill="#6b6459"/>
    ${line('M34 195L298 74', '#6a98bd', 3, ' stroke-dasharray="7 6"')}${line('M34 172h44l14 -24h38l14 -24h38l14 -24h38l14 -24h38l12 -21', RED, 4)}
    ${tiny(56, 163)}${tiny(114, 139)}${tiny(166, 115)}${tiny(218, 91)}${tiny(270, 67)}
    ${T(44, 34, 'まえへ すすんだ ながさ', 12, '', 'start')}${T(296, 212, 'じかん', 12, '', 'end')}
    ${tag(74, 108, 'とまる', 98, 148)}${tag(158, 76, 'つきだす', 189, 112)}
    ${tag(248, 170, 'あたま')}${line('M196 170H214', RED, 4)}${tag(248, 146, 'からだ')}${line('M196 146H214', '#6a98bd', 3, ' stroke-dasharray="7 6"')}`);

  // ---------- 2とおりの みかた ----------
  add('phb-two-views', '320 226', 'おなじ うごきを 2とおりに みる。からだを めじるしに すると、あたまは まえと うしろに いったり きたり する。じめんを めじるしに すると、あたまは まえへ すすむか、とまるか だけ', `
    <rect width="157" height="226" fill="#d6e3ea"/>${line('M8 60h40M96 52h48M12 118h26M120 104h30M20 140h60M96 144h50', '#b3cdb0', 9)}<path d="M0 158H157V226H0Z" fill="#dcc48c"/>${line('M10 184h40M70 190h50M112 180h34', '#cdb277', 4)}
    ${shadow(66, 178, 40, 5, .18)}${pigeon(66, 176, .64, -1, { legs: step, hx: -36, ghost: [[FWD, -112], [BACK, -118]] })}
    ${arrow(118, 78, 90, 23, RED, 7)}${arrow(64, 78, -90, 23, RED, 7)}
    <rect x="163" width="157" height="226" fill="#c4e0e8"/><path d="M163 134H320V226H163Z" fill="#a9cb8d"/>${fence(172, 312, 158, 40, 28, '#c79a6c', '#a87c52')}<path d="M163 158H320V226H163Z" fill="#e2cd98"/>
    <g opacity=".4">${pigeon(214, 178, .54, -1, { hx: BACK })}</g>${pigeon(270, 178, .54, -1, { hx: BACK, legs: step })}
    ${arrow(212, 62, 90, 26, RED, 6)}${arrow(268, 62, 90, 36, RED, 6)}${dots(RED, [[219.5, 62, 5], [275.5, 62, 5]])}
    ${tag(78, 20, 'からだから みると', null, null, 13)}${tag(242, 20, 'じめんから みると', null, null, 13)}${tag(219, 86, 'ピタッ', null, null, 11.5)}${tag(275, 86, 'ピタッ', null, null, 11.5)}${tag(78, 206, 'まえ・うしろ', null, null, 13)}${tag(242, 206, 'まえへ・とまる だけ')}`);

  // ---------- あたまの はやさ ----------
  {
    let tk = ''; for (let i = 0; i <= 80; i += 5) tk += `M${34 + i * 3.3} 146v${i % 10 ? 5 : 9}`;
    add('phb-speed', '320 222', 'あたまの はやさの くらべ。とまって いる ときは 1びょうに やく 3ミリしか うごかない。つきだす ときは 1びょうに やく 50〜80センチ。つきだす じかんは 0.1〜0.15びょう ほど', `${bg(222, '#e2cd98')}<path d="M0 0H320V32Q160 42 0 34Z" fill="#a9cb8d"/><path d="M0 186Q160 178 320 188V222H0Z" fill="#cfb47c"/>${dots('#c9ae74', [[300, 60, 5], [12, 110, 4], [150, 100, 4], [308, 182, 5], [180, 56, 3]])}
      <rect x="33.500" y="58" width="1" height="37" fill="${RED}"/>${tiny(34, 76, .8)}
      <rect x="34" y="120" width="165" height="18" fill="${RED}"/><rect x="199" y="120" width="99" height="18" fill="#dd9a86"/><g opacity=".6">${tiny(199, 129, .8)}</g>${tiny(294, 129, .8)}
      <rect x="28" y="146" width="280" height="17" rx="2" fill="#f2cf6b"/>${line(tk, '#7d6230', 1.4)}
      ${tag(160, 18, '1びょうに すすむ ながさ', null, null, 13)}${tag(124, 54, 'とまって いる とき')}${T(66, 84, 'やく 3ミリ（ほとんど うごかない）', 12.5, '', 'start')}${tag(74, 106, 'つきだす とき')}${T(34, 178, '0', 12)}${T(199, 178, '50', 12)}${T(288, 178, '80センチ', 12)}${tag(248, 100, 'やく 50〜80センチ')}${tag(160, 204, 'つきだすのは 0.1〜0.15びょう ほど')}`);
  }

  // ---------- あしと あたま ----------
  {
    const xs = [0, 1, 2, 3, 4, 5].map(i => 40 + i * 47);
    add('phb-step-sync', '320 240', 'ハトが まえの あしを じめんに トンと つく とき、あたまが ピタッと とまる。したの あしあとの れつでは、みぎ・ひだりの 1ぽごとに、あたまが 1かい とまる', `${park(240, 112)}${tree(24, 88, 1.300)}${tree(296, 84, 1.100)}<path d="M0 134H320V240H0Z" fill="#d9c28e"/><path d="M0 134H320V138H0Z" fill="#c4a96d"/>
      ${shadow(118, 124, 58, 6, .18)}${pigeon(118, 122, .82, -1, { hx: -20, legs: step })}${ring(134, 25, 17)}
      ${line('M150 118l12 -4M150 124l14 3M148 112l8 -9', OR, 3.4)}
      ${tag(238, 18, 'あたまが ピタッ', 149, 16, 13)}${tag(192, 108, 'トン', null, null, 14)}
      ${xs.map((x, i) => `${dash(`M${x} 182V${i % 2 ? 210 : 192}`, '#8a7a56', 1.4)}<circle cx="${x}" cy="176" r="6" fill="${RED}"/>${foot(x - 2, i % 2 ? 220 : 202, 1.1)}`).join('')}
      ${tag(160, 153, '1ぽに 1かい とまる（あかい まる）')}`);
  }

  // サギ・セイタカシギ・ニワトリ・オオバン・カモ・ハクチョウ（右むき。(x, y) は 足もとか 水めん）
  const heron = (x, y, s) => at(x, y, s, `${line('M-4 -34L-6 -16L-4 0H6M4 -34L6 -16L4 0H14', '#b99a4a', 2.6)}<path d="M-28 -34C-22 -52 -2 -60 12 -52C18 -46 14 -36 2 -33Q-14 -30 -28 -34Z" fill="#a9b4be"/><path d="M-28 -34Q-12 -44 13 -44C12 -36 4 -33 2 -33Q-14 -30 -28 -34Z" fill="#82909c"/>${line('M8 -48C22 -56 0 -68 12 -82', '#eef0ee', 6.5)}<circle cx="13" cy="-84" r="5.500" fill="#eef0ee"/><path d="M17 -87L36 -82L17 -81Z" fill="#dba53e"/>${line('M15 -88L0 -88', '#3f4650', 2.6)}<circle cx="15" cy="-84.500" r="1.200" fill="${INK}"/>`);
  const stilt = (x, y, s) => at(x, y, s, `${line('M-3 -36L-6 -18L-4 0H5M4 -36L7 -18L5 0H14', '#d98a90', 2.2)}<path d="M-20 -40C-12 -54 4 -58 10 -66C14 -64 16 -56 14 -48C8 -36 -6 -34 -20 -40Z" fill="${WHITE}"/><path d="M-32 -40C-20 -50 -8 -54 6 -48Q-4 -38 -32 -40Z" fill="#3a4048"/>${line('M10 -56L13 -70', WHITE, 6)}<circle cx="14" cy="-73" r="5.500" fill="${WHITE}"/><path d="M9 -76A5.500 5.500 0 0 1 18 -76.500L10 -70Z" fill="#59616b"/>${line('M19 -72L36 -70', '#3a4048', 1.8)}<circle cx="16" cy="-73" r="1.300" fill="#b8453c"/>`);

  // ---------- 1ぽに なんかい ----------
  {
    const xs = [0, 1, 2, 3, 4, 5].map(i => 92 + i * 41);
    const row = (y, hit) => xs.map((x, i) => foot(x - 2, y + (i % 2 ? 11 : 0), 1) + hit(i).map(d => `<circle cx="${x + d}" cy="${y - 19}" r="5.200" fill="${RED}"/>`).join('')).join('');
    add('phb-step-patterns', '320 258', 'あしあと（1ぽ）と、あたまが とまる かず（あかい まる）。いちばん おおいのは 1ぽに 1かい。ゆっくり あるく サギでは 2ほに 1かい。セイタカシギでは 1ぽに 2かいの ことも ある', `
      <rect width="320" height="86" fill="#c9dcb0"/><path d="M0 34Q160 24 320 34V86H0Z" fill="#e2cd98"/>
      <rect y="86" width="320" height="86" fill="#bcd9d6"/><path d="M0 118Q160 108 320 118V172H0Z" fill="#cdbd94"/>${line('M66 172c-2 -14 -6 -20 -10 -26M69 172c0 -16 4 -22 8 -30', '#7fa066', 3)}
      <rect y="172" width="320" height="86" fill="#c4e0e8"/><path d="M0 204Q160 194 320 204V258H0Z" fill="#dccb9f"/><path d="M0 246Q40 240 78 250V258H0Z" fill="#9cc4d6"/>
      ${shadow(44, 80, 24, 3, .18)}${pigeon(44, 79, .42, -1)}${heron(34, 168, .8)}${stilt(36, 252, .88)}
      ${row(64, () => [0])}${row(150, i => i % 2 ? [] : [0])}${row(236, () => [-7, 7])}
      ${tag(192, 18, '1ぽに 1かい（いちばん おおい）', null, null, 11.5)}${tag(196, 104, '2ほに 1かい（ゆっくり あるく サギ）', null, null, 11.5)}${tag(196, 190, '1ぽに 2かい（セイタカシギ）', null, null, 11.5)}`);
  }

  // ---------- けしきが とまる ----------
  add('phb-still-view', '320 246', 'ハトの めに うつる けしき。あたまが とまって いる ときは、けしきが とまって くっきり みえ、うごく むしが すぐ わかる。あたまが うごいて いる ときは、けしきが ながれて みえる', `${park(246, 196)}
    <path d="M93 122L134 42V110Z" fill="#fff6d8" opacity=".75"/><path d="M93 122L134 144V212Z" fill="${WHITE}" opacity=".4"/>
    ${shadow(68, 204, 40, 5, .18)}${pigeon(68, 202, .66, -1, { hx: -34 })}${ring(90, 124, 14)}
    <clipPath id="phb-still-view-a"><rect x="134" y="34" width="176" height="80" rx="9"/></clipPath><rect x="130" y="30" width="184" height="88" rx="12" fill="${WHITE}"/><g clip-path="url(#phb-still-view-a)"><rect x="134" y="34" width="176" height="80" fill="#c4e0e8"/><path d="M134 80Q220 70 310 78V114H134Z" fill="#a9cb8d"/>${tree(160, 94, 1.200)}${tree(290, 88, .9)}<path d="M134 98Q220 92 310 97V114H134Z" fill="#e2cd98"/></g>
    ${line('M209 97l-4 5M216 98v5M223 97l4 5', '#3a3f45', 1.8)}<ellipse cx="216" cy="93" rx="9" ry="6" fill="#4a4f55"/><circle cx="226" cy="92" r="4" fill="#33373c"/><path d="M208 91Q214 86 221 89" stroke="#7d868e" stroke-width="2" fill="none"/>${ring(218, 93, 17)}${arrow(262, 93, 90, 15, RED, 6)}
    <clipPath id="phb-still-view-b"><rect x="134" y="146" width="176" height="64" rx="9"/></clipPath><rect x="130" y="142" width="184" height="72" rx="12" fill="${WHITE}"/><g clip-path="url(#phb-still-view-b)"><rect x="134" y="146" width="176" height="64" fill="#cfe3e6"/><path d="M134 182H310V210H134Z" fill="#bcd3a5"/><path d="M134 200H310V210H134Z" fill="#e0d0a4"/>${line('M142 164h54M250 170h52', '#8fb99e', 12, ' opacity=".7"')}${line('M150 158h70M230 162h64M146 172h74M216 178h84M140 190h60M214 194h40M270 188h34M160 205h110', '#eef4ee', 2.8)}${line('M180 188h56', '#8b9088', 6, ' opacity=".6"')}</g>
    ${tag(222, 16, 'とまる：くっきり', null, null, 13)}${tag(222, 228, 'うごく：ながれる', null, null, 13)}${tag(66, 92, 'あたまが ピタッ')}`);

  // ---------- めだまと あたま ----------
  {
    const fly = (x, y) => at(x, y, 1, `<path d="M0 0C-6 -14 -18 -12 -14 -2C-18 6 -8 12 0 2C8 12 18 6 14 -2C18 -12 6 -14 0 0Z" fill="#e5b844"/><path d="M0 2C-8 12 -18 6 -14 -2Q-6 2 0 0Q6 2 14 -2C18 6 8 12 0 2Z" fill="#cf9a35"/>${line('M0 -5V7M0 -5l-3 -5M0 -5l3 -5', '#5a4334', 2)}`);
    add('phb-eyes-vs-head', '320 216', 'みたい ものへ めを むける とき。ひとは めだまを うごかす。ハトは めだまは あまり うごかさず、あたまごと うごかす', `
      <rect width="157" height="216" fill="#f3e6d6"/><path d="M10 40H50V92H10Z" fill="${WHITE}"/><path d="M14 44H46V88H14Z" fill="#c4e0e8"/><path d="M28.500 44h3V88h-3ZM14 64H46v3H14Z" fill="${WHITE}"/>
      <path d="M22 216C22 176 40 160 72 160S122 176 122 216Z" fill="#5f9f7f"/><path d="M94 164C114 172 122 188 122 216H98Q104 188 94 164Z" fill="#46806a"/><path d="M62 146H82V164Q72 172 62 164Z" fill="#e2b892"/><ellipse cx="34" cy="112" rx="6" ry="8" fill="#e8b993"/><ellipse cx="110" cy="112" rx="6" ry="8" fill="#e8b993"/><circle cx="72" cy="110" r="39" fill="#f3cfae"/><path d="M33 110C28 72 50 62 74 62C100 62 116 78 111 110C108 94 98 86 86 88C66 92 44 90 33 110Z" fill="#5a4334"/><path d="M50 76Q62 68 76 69" stroke="#7d6250" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="57" cy="114" rx="11" ry="8.500" fill="${WHITE}"/><ellipse cx="88" cy="114" rx="11" ry="8.500" fill="${WHITE}"/><circle cx="63" cy="113" r="5.500" fill="${INK}"/><circle cx="94" cy="113" r="5.500" fill="${INK}"/><circle cx="64.500" cy="111" r="1.600" fill="${WHITE}"/><circle cx="95.500" cy="111" r="1.600" fill="${WHITE}"/><circle cx="50" cy="128" r="5" fill="#e3aab2" opacity=".8"/><circle cx="96" cy="128" r="5" fill="#e3aab2" opacity=".8"/>${line('M68 132q6 5 12 0', '#8e4f45', 2.2)}
      ${fly(138, 72)}${arrow(104, 99, 90, 14, RED, 5)}${arrow(73, 99, 90, 14, RED, 5)}
      <g transform="translate(163 0)"><rect width="157" height="216" fill="#c4e0e8"/><path d="M0 132Q80 122 157 130V216H0Z" fill="#a9cb8d"/><path d="M0 160Q80 152 157 158V216H0Z" fill="#e2cd98"/></g>
      ${shadow(228, 176, 40, 5, .18)}${pigeon(228, 174, .66, -1, { hx: -64, hy: -112, ghost: [[-14, -118]] })}${arrow(272, 78, 90, 30, RED, 7)}${fly(302, 82)}
      ${tag(78, 20, 'ひと', null, null, 14)}${tag(242, 20, 'ハト', null, null, 14)}${tag(78, 196, 'めだまを うごかす')}${tag(242, 196, 'あたまごと うごかす')}`);
  }

  // ---------- ランニングマシン ----------
  const mill = (x0, x1, y, floor, c = '#4f5862') => `<path d="M${x0 + 16} ${y + 10}L${x0 + 8} ${floor}h12l6 ${y + 10 - floor}ZM${x1 - 16} ${y + 10}L${x1 - 8} ${floor}h-12l-6 ${y + 10 - floor}Z" fill="#8f98a0"/><rect x="${x0}" y="${y}" width="${x1 - x0}" height="24" rx="12" fill="${c}"/><rect x="${x0 + 12}" y="${y + 5}" width="${x1 - x0 - 24}" height="14" fill="#cfd6d8"/>${[x0 + 12, x1 - 12].map(x => `<circle cx="${x}" cy="${y + 12}" r="8" fill="#b7bdbf"/><circle cx="${x}" cy="${y + 12}" r="3" fill="#6f7880"/>`).join('')}`;
  add('phb-treadmill', '320 244', 'ランニングマシンの うえを あるく ハト。ベルトが うしろへ うごくので、ハトは まわりに たいして おなじ ばしょに いる。まわりの けしきが うごかないので、くびを ふらない', `${bg(244, '#f3e6d6')}<path d="M0 194H320V244H0Z" fill="#d8bd97"/><path d="M0 190H320V195H0Z" fill="${WHITE}"/>
    <rect x="12" y="56" width="68" height="84" rx="3" fill="${WHITE}"/><rect x="17" y="61" width="58" height="74" fill="#c4e0e8"/><path d="M17 116Q46 108 75 114V135H17Z" fill="#a9cb8d"/>${tree(46, 126, 1.150)}<path d="M8 138H84V144H8Z" fill="#dfcfb6"/>
    <path d="M250 120H312V127H250Z" fill="#b0835a"/>${at(270, 120, 1.7, plant(0, 0))}<rect x="288" y="96" width="8" height="24" fill="#6a98bd"/><rect x="297" y="92" width="9" height="28" fill="#e5b844"/>
    ${shadow(162, 224, 104, 6, .16)}${mill(66, 258, 164, 224)}${pigeon(160, 164, .76, -1, { legs: step })}
    ${arrow(114, 176, -90, 92, OR, 8)}
    ${tag(148, 18, 'けしきが うごかない', null, null, 13)}${tag(160, 44, '→ くびを ふらない', null, null, 13)}${yes(236, 44)}${tag(162, 208, 'ベルトが うしろへ うごく')}`);

  // ---------- てで はこぶ ----------
  add('phb-carried', '320 236', 'ひとが ハトを てで もって まえへ はこぶ。ハトは あるいて いないのに、あたまを その ばに のこして、それから まえへ つきだす。くびふりを おこすのは、あしでは なく、みえる けしきの うごき', `${park(236, 176)}${tree(296, 146, 1.500)}${tree(262, 142, 1)}
    <path d="M4 236C2 180 8 128 34 124C62 124 70 150 70 236Z" fill="#6a98bd"/><path d="M50 128C66 138 70 170 70 236H52Q62 180 50 128Z" fill="#4f7fa8"/><path d="M28 108H50V128Q40 136 28 128Z" fill="#e2b892"/><circle cx="42" cy="84" r="30" fill="#f3cfae"/><path d="M72 84q7 3 5 8q-3 3 -7 1Z" fill="#f3cfae"/><path d="M64 66C58 76 46 76 36 78C34 88 32 96 22 106C8 100 6 76 16 62C28 48 56 48 68 66Z" fill="#5a4334"/><circle cx="60" cy="84" r="2.800" fill="${INK}"/><circle cx="54" cy="96" r="5" fill="#e3aab2" opacity=".8"/>${line('M61 100q5 1 7 -3', '#8e4f45', 2)}<ellipse cx="33" cy="90" rx="5" ry="7" fill="#e8b993"/>
    ${pigeon(146, 190, .68, -1, { hx: BACK, legs: line('M-4 -28L6 -10M10 -27L22 -12M6 -10l-7 4M6 -10l6 5M22 -12l-7 5M22 -12l7 4', LEG, 4.4), ghost: [[FWD, -112]] })}
    <path d="M36 144C52 176 78 186 106 178L110 164C88 166 68 156 58 136Z" fill="#7fabcc"/><path d="M36 144C52 176 78 186 106 178L108 171C80 176 58 164 44 140Z" fill="#5f8fb5"/><path d="M106 164Q120 160 132 166L160 164Q168 168 160 173L138 178Q120 186 105 179Z" fill="#f3cfae"/><path d="M105 179Q120 186 138 178L160 173Q140 172 126 175Q114 177 106 173Z" fill="#e2b892"/>
    ${dash('M153 52V124')}${arrow(196, 92, 90, 24, RED, 7)}${arrow(236, 200, 90, 130, BL, 10)}
    ${box(230, 8, 162, ['あたまは その ばに のこる', '→ まえへ ククッ'])}${box(262, 132, 92, ['あるいて', 'いないのに'])}${tag(170, 220, 'てで まえへ はこぶ', null, null, 13)}`);

  // ---------- バランス ----------
  add('phb-balance', '320 230', 'ランニングマシンの うえで くびを ふらずに あるく ハトも、ころばずに あるける。くびふりが バランスに やくだつ ぶんは ちいさい', `${bg(230, '#cfe0d8')}<path d="M0 176H320V230H0Z" fill="#b9a88c"/><path d="M0 172H320V177H0Z" fill="${WHITE}"/>
    <rect x="14" y="66" width="66" height="50" rx="3" fill="${WHITE}"/><path d="M22 104L36 88L46 96L60 78L72 104Z" fill="#a9cb8d"/>${line('M250 64H310M250 104H310', '#a87c52', 6)}<path d="M256 78h10v23h-10ZM268 74h9v27h-9ZM280 80h11v21h-11Z" fill="#6a98bd"/><path d="M268 74h9v27h-9Z" fill="${RED}"/><circle cx="300" cy="94" r="7" fill="#e5b844"/><rect x="262" y="42" width="24" height="19" rx="3" fill="#e0c493"/>
    ${shadow(160, 206, 122, 6, .16)}${mill(44, 276, 160, 206, '#5a6470')}${pigeon(156, 160, .76, -1, { legs: step })}
    <path d="M155 126V158" stroke="${INK}" stroke-width="2" stroke-dasharray="4 4"/><circle cx="155" cy="119" r="8.500" fill="${WHITE}"/><circle cx="155" cy="119" r="6.500" fill="#f0bf35"/>
    ${tag(160, 18, 'くびを ふらなくても', null, null, 13)}${tag(154, 42, 'ころばずに あるける', null, null, 13)}${yes(238, 42)}${tag(160, 212, 'きいろ＝おもさの まんなか')}`);

  // ---------- ゆっくりと はやく ----------
  {
    const board = x => `<rect x="${x}" y="34" width="145" height="116" rx="7" fill="#a87c52"/><rect x="${x + 5}" y="39" width="135" height="106" rx="3" fill="#fbf5e6"/>${line(`M${x + 16} 128H${x + 130}M${x + 16} 128V48`, '#6b6459', 2)}<path d="M${x + 135} 128l-7 -4v8ZM${x + 16} 43l-4 7h8Z" fill="#6b6459"/>${T(x + 134, 142, 'じかん', 11.5, '', 'end')}`;
    add('phb-fast', '320 254', 'あたまの すすみ方の グラフ。ゆっくり あるく ときは、たいらな ところ（とまる）が ある かいだんの かたち。はやく はしる ときは、たいらな ところが なく、あたまは ずっと まえへ すすむ', `${park(254, 226)}<path d="M20 148h7v44h-7ZM132 148h7v44h-7ZM181 148h7v42h-7ZM293 148h7v42h-7Z" fill="#8a6449"/>${board(8)}${board(167)}
      ${line('M24 121h18l7 -13h18l7 -13h18l7 -13h18l7 -13', RED, 4)}${line('M183 121C190 116 194 116 200 106S210 101 217 91S227 86 234 76S244 71 251 61S261 56 268 48', RED, 4)}
      ${shadow(78, 238, 34, 4, .18)}${pigeon(74, 236, .5, -1, { hx: -30, legs: step })}${line('M186 206h22M178 216h26M190 226h16', WHITE, 3.4)}${shadow(250, 240, 34, 4, .18)}${pigeon(250, 237, .5, -1, { hx: -58, hy: -108, legs: run })}
      ${tag(80, 18, 'ゆっくり', null, null, 14)}${tag(240, 18, 'はやく', null, null, 14)}${T(88, 60, 'とまる じかん あり', 11.5)}${T(266, 116, 'とまらない', 11.5)}`);
  }

  // ---------- おりる とき ----------
  {
    const up = (c, d, t) => `<path d="M-20 -72C-30 -100 -24 -140 0 -176L8 -166L20 -170L22 -156L34 -158L34 -142L46 -142L42 -124L52 -120C46 -96 36 -78 24 -68Z" fill="${c}"/><path d="M0 -176L8 -166L20 -170L22 -156L34 -158L34 -142L46 -142L42 -124L52 -120L48 -106Q24 -132 -9 -160Z" fill="${t}"/>${line('M4 -92L26 -122M-4 -94L10 -130M12 -86L36 -106', d, 2.6)}`;
    add('phb-landing', '320 232', 'ハトが じめんに おりようと して ゆっくり とぶ ときも、あるく ときと にた リズムで あたまが うごく。でも、あたまが とまる じかんは ない', `${park(232, 194)}${cloud(40, 34, .9)}${tree(28, 164, 1.400)}${tree(300, 160, 1.300)}
      ${line('M16 74C34 72 40 80 56 82S78 92 92 94', WHITE, 3, ' stroke-dasharray="7 7"')}
      ${shadow(214, 212, 50, 5, .16)}
      ${at(144, 186, .74, `<g transform="translate(-22 4) rotate(-14 0 -70)">${up('#7b8492', '#646c79', '#525965')}</g>${line('M-8 -30L-26 -12M8 -28L-8 -8M-26 -12l-10 -2M-26 -12l-7 7M-8 -8l-10 -1M-8 -8l-6 7', LEG, 4.4)}${body()}${neck(-50, -108)}${head(-50, -108)}${up(G.w, G.ws, '#5a616d')}`, -14, -1)}
      ${line('M204 104C212 100 218 112 226 108S238 122 246 120S258 136 264 136', RED, 3.4)}<path d="M272 143l-10 -2l6 -8Z" fill="${RED}"/>
      ${tag(248, 26, 'リズムは ある', null, null, 13)}${tag(248, 52, 'あたまは とまらない')}`);
  }

  const duck = (x, y, s) => at(x, y, s, `<path d="M-34 -14L-24 -18C-14 -26 8 -26 18 -14Q24 -6 18 0H-20Q-30 -4 -34 -14Z" fill="#b9a58c"/><path d="M-30 -8Q-6 2 21 -8Q22 -4 18 0H-20Q-27 -3 -30 -8Z" fill="#978067"/><path d="M8 -18Q26 -18 21 -6Q14 0 6 -4Z" fill="#8a5a3a"/>${line('M-14 -14Q-2 -18 6 -13', '#5f8fb5', 4)}<path d="M9 -20C12 -28 8 -40 20 -41C31 -41 32 -30 27 -26C24 -23 24 -20 24 -17Z" fill="#2e7f5e"/><path d="M8.500 -21L25 -20L24 -16.500L9 -17Z" fill="${WHITE}"/><path d="M29 -36L41 -31Q38 -28 29 -29Z" fill="#dba53e"/><circle cx="23" cy="-34" r="1.800" fill="${INK}"/>`);
  const swan = (x, y, s) => at(x, y, s, `<path d="M-40 -18C-26 -34 6 -36 20 -18Q24 -6 16 0H-22Q-34 -6 -40 -18Z" fill="${WHITE}"/><path d="M-34 -10Q-6 4 21 -10Q22 -4 16 0H-22Q-30 -4 -34 -10Z" fill="#dfe0da"/>${line('M14 -16C34 -34 6 -48 18 -68', WHITE, 9)}<circle cx="20" cy="-70" r="7.500" fill="${WHITE}"/><path d="M25 -75L40 -66Q34 -63 25 -65Z" fill="#e0a53a"/><path d="M34 -69.500L40 -66Q37 -64.500 33 -64.600Z" fill="${INK}"/><circle cx="22" cy="-72" r="1.600" fill="${INK}"/>`);
  const coot = (x, y, s) => at(x, y, s, `<path d="M-30 -12C-18 -26 8 -26 18 -12Q20 -4 14 0H-18Q-26 -4 -30 -12Z" fill="#4a5058"/><path d="M-26 -7Q-4 2 18 -8Q18 -3 14 0H-18Q-23 -2 -26 -7Z" fill="#33383e"/><path d="M6 -16C10 -24 8 -36 18 -36C28 -36 28 -26 22 -22Q20 -18 20 -12Z" fill="#3a3f46"/><path d="M22 -36L25 -29L36 -26L26 -24Q22 -28 22 -36Z" fill="${WHITE}"/><circle cx="19" cy="-29" r="1.800" fill="#c9634e"/>`);
  const hen = (x, y, s) => at(x, y, s, `${line('M-4 -14V0H6M6 -14V0H16', '#dba53e', 3)}<path d="M-30 -48C-34 -30 -26 -12 0 -12C22 -12 26 -30 20 -50L8 -52C4 -40 -14 -34 -30 -48Z" fill="${WHITE}"/><path d="M-30 -38C-10 -20 14 -20 23 -36C24 -20 14 -12 0 -12C-20 -12 -30 -24 -30 -38Z" fill="#e2dccd"/><circle cx="15" cy="-52" r="8.500" fill="${WHITE}"/><path d="M8 -59Q8 -67 12 -63Q14 -70 17 -63Q22 -67 22 -57Z" fill="${RED}"/><path d="M23 -54L32 -50L22 -48Z" fill="#dba53e"/><path d="M19 -47Q25 -44 21 -39Q17 -40 19 -47Z" fill="${RED}"/><circle cx="17" cy="-53" r="1.600" fill="${INK}"/>`);
  const ripple = (x, y, w) => line(`M${x - w} ${y}h${w * 0.8}M${x + w * 0.1} ${y + 4}h${w * 0.8}`, '#d3e8ef', 2.4);

  // ---------- ふる とり・ふらない とり ----------
  add('phb-who-bobs', '320 262', 'くびを ふる とりと ふらない とり。ふる とり：ハト、ニワトリ、サギ、オオバン（およぐ ときも ふる）。ふらない とり：カモ、ハクチョウ（みずかきの ある みずどり。あるく ときも およぐ ときも ふらない）', `
    <rect width="157" height="262" fill="#c9dcb0"/><path d="M0 84Q80 74 157 82V130H0Z" fill="#e2cd98"/><path d="M0 128Q80 122 157 128V262H0Z" fill="#a9cb8d"/><path d="M64 214C76 198 140 198 157 202V262H60Q54 230 64 214Z" fill="#8fbfd4"/>
    <rect x="163" width="157" height="262" fill="#c4e0e8"/><path d="M163 62Q240 52 320 60V100H163Z" fill="#a9cb8d"/><path d="M163 86H320V262H163Z" fill="#8fbfd4"/><path d="M163 146H320V262H163Z" fill="#7fb2ca"/>${line('M310 88c0 -20 3 -26 6 -36M304 88c0 -14 -2 -22 -6 -28', '#6f9f5c', 4)}
    ${shadow(48, 104, 26, 4, .16)}${pigeon(48, 103, .46, -1)}${shadow(116, 104, 24, 4, .16)}${hen(114, 104, .86)}${heron(32, 226, .92)}${coot(110, 224, .95)}${ripple(108, 230, 34)}
    ${duck(196, 114, .86)}${ripple(196, 120, 30)}${swan(272, 114, .86)}${ripple(270, 120, 30)}
    ${line('M52 30Q78 24 104 30', RED, 3)}<path d="M46 32l9 -6l1 8ZM110 32l-9 -6l-1 8Z" fill="${RED}"/>
    ${tag(78, 15, 'ふる', null, null, 14)}${tag(242, 15, 'ふらない', null, null, 14)}${tag(46, 120, 'ハト')}${tag(114, 120, 'ニワトリ')}${tag(32, 244, 'サギ')}${tag(108, 248, 'オオバン')}${tag(196, 138, 'カモ')}${tag(270, 138, 'ハクチョウ')}
    ${tag(98, 174, 'およいでも ふる', null, null, 11.5)}${box(242, 164, 146, ['みずかきの ある', 'みずどりは', 'あるいても', 'およいでも ふらない'], 12.5)}`);

  // ---------- めの むき ----------
  add('phb-eye-direction', '320 240', 'あたまを うえから みた ところ。めが まえを むいて いる タカの なかまは くびを ふらない。めが よこに ついて いる とりには、くびを ふる ものが おおい。きいろは みえる ほうこう', `
    <rect width="157" height="240" fill="#8fae83"/>${dots('#7d9d72', [[20, 60, 20], [132, 92, 23], [24, 160, 20], [138, 180, 17]])}<rect x="163" width="157" height="240" fill="#d9c79f"/>${line('M163 60H320M163 112H320M163 164H320M200 8V60M264 8V60M184 60V112M300 60V112M200 112V164M284 112V164M190 164V216M300 164V216', '#c9b489', 2.4)}
    <path d="M68 118L34 74A64 64 0 0 1 100 62Z" fill="#f7dc7a" opacity=".6"/><path d="M90 118L58 62A64 64 0 0 1 124 74Z" fill="#f7dc7a" opacity=".6"/>
    <path d="M36 196C40 158 58 146 79 146S118 158 122 196Z" fill="#7a5638"/><path d="M79 146C100 146 118 158 122 196H96Q100 160 79 146Z" fill="#614329"/>${line('M56 172l6 8M72 166l4 9M88 166l-4 9M102 172l-6 8', '#a07a55', 3)}<path d="M57 134C57 116 66 106 79 106S101 116 101 134S92 158 79 158S57 150 57 134Z" fill="#a5774c"/><path d="M90 109C98 114 101 122 101 134C101 148 92 158 79 158Q96 142 90 109Z" fill="#85592f"/><path d="M71 109Q79 84 87 109Q79 114 71 109Z" fill="#e5b844"/><path d="M75.500 97Q79 86 82.500 97Z" fill="#4a4543"/>${[68, 90].map(x => `<ellipse cx="${x}" cy="117" rx="5.500" ry="5" fill="#f2cf6b"/><circle cx="${x}" cy="115.500" r="3" fill="${INK}"/>`).join('')}
    <path d="M221 132L168 88Q160 130 168 174ZM263 132L316 88Q324 130 316 174Z" fill="#f7dc7a" opacity=".75"/>
    <path d="M200 200C204 172 220 160 242 160S280 172 284 200Z" fill="${G.b}"/><path d="M242 160C264 160 280 172 284 200H258Q262 172 242 160Z" fill="${G.bs}"/><path d="M224 152H260L264 170Q242 180 220 170Z" fill="${G.g}"/><path d="M220 166Q242 176 264 166V174Q242 186 220 174Z" fill="${G.p}"/><path d="M222 134C222 116 230 104 242 104S262 116 262 134S254 158 242 158S222 150 222 134Z" fill="${G.h}"/><path d="M252 107C260 113 262 122 262 134C262 148 254 158 242 158Q258 140 252 107Z" fill="${G.hs}"/><path d="M236 107Q242 74 248 107Z" fill="#4a4543"/><ellipse cx="238.500" cy="104" rx="3.500" ry="4.500" fill="${WHITE}"/><ellipse cx="245.500" cy="104" rx="3.500" ry="4.500" fill="${WHITE}"/>${[221.5, 262.5].map(x => `<ellipse cx="${x}" cy="130" rx="4.500" ry="6" fill="${G.e}"/><circle cx="${x < 242 ? x - 1.5 : x + 1.5}" cy="130" r="2.800" fill="${INK}"/>`).join('')}
    ${tag(78, 16, 'めが まえむき', null, null, 13)}${tag(242, 16, 'めが よこむき', null, null, 13)}${arrow(24, 32, 0, 22, WHITE, 8)}${T(38, 46, 'すすむ ほう', 11.5, WHITE, 'start')}${arrow(196, 34, 0, 22, OR, 8)}${T(210, 52, 'すすむ ほう', 11.5, '', 'start')}
    ${box(78, 192, 104, ['タカの なかま', 'ふらない'], 12.5)}${box(242, 192, 104, ['ふる ものが', 'おおい'], 12.5)}`);

  // ---------- とおさ ----------
  add('phb-depth', '320 240', 'あたまを つきだす とき、ちかくの こいしは おおきく、とおくの きは すこしだけ うごいて みえる。うごき方の ちがいで とおさが わかるかも しれない、という かんがえ。あるく とりでは まだ たしかめられて いない', `${park(240, 150)}<path d="M0 116Q90 104 180 114T320 108V122H0Z" fill="#9cc083"/>
    <g opacity=".35">${tree(268, 118, 1)}</g>${tree(256, 118, 1)}${arrow(248, 126, -90, 14, BL, 6)}
    ${shadow(74, 180, 50, 5, .18)}${pigeon(74, 178, .72, -1, { hx: FWD, hy: -112, legs: step, ghost: [[BACK, -118]] })}${arrow(128, 74, 90, 30, RED, 8)}
    <g opacity=".35"><path d="M250 198Q254 178 274 178T300 198Q276 206 250 198Z" fill="#8a8a84"/></g><path d="M152 198Q156 178 176 178T202 198Q178 206 152 198Z" fill="#a9a9a1"/><path d="M182 179Q200 184 202 198Q178 206 152 198Q184 200 182 179Z" fill="#82827b"/>${arrow(208, 190, -90, 52, BL, 11)}
    ${tag(160, 17, 'つきだす とき、みえる うごき', null, null, 13)}${tag(160, 42, '（まだ たしかめられて いない）')}${tag(258, 68, 'とおく：すこし')}${tag(228, 222, 'ちかく：おおきく', null, null, 13)}`);

  // ---------- さくを めじるしに ----------
  add('phb-look-park', '320 240', 'こどもが はなれた ところから、あるく ハトを よこから みる。ハトの うしろの さくの ぼうを めじるしに、あたまが とまって から まえへ でるか、うしろへ もどるかを みる', `${park(240, 176)}${tree(74, 146, 1.500)}${tree(20, 142, 1.100)}${cloud(40, 68, .8)}
    ${fence(148, 316, 172, 62, 24)}${line('M196 172V108', '#f2cf6b', 6)}
    ${shadow(236, 196, 42, 5, .18)}${pigeon(228, 194, .6, 1, { hx: -40, legs: step })}<circle cx="204" cy="123" r="15" fill="none" stroke="${RED}" stroke-width="2.600" stroke-dasharray="6 4"/>
    ${shadow(44, 212, 22, 4, .18)}${looker(44, 212, 2, 2.6, 0.6, { ...KID, top: '#e5b844' })}${dash('M74 206H176', INK, 1.8)}
    ${tag(160, 17, 'さくの ぼうを めじるしに', null, null, 13)}${tag(160, 42, 'あたまを みる', 204, 109, 13)}${tag(126, 224, 'はなれて みる')}`);

  // ---------- いけで くらべる ----------
  add('phb-look-pond', '320 244', 'おとなと こどもが いけの ちかくで、カモと ハトの うごき方を くらべる。カモは くびを ふらない。ハトは ふる。みずには ちかづきすぎない', `${bg(244, '#c4e0e8')}${cloud(286, 70, .8)}<path d="M0 112Q90 98 180 108T320 102V244H0Z" fill="#a9cb8d"/>${tree(188, 122, 1.200)}${tree(306, 118, 1.300)}<path d="M0 152Q100 142 190 150V244H0Z" fill="#e2cd98"/>
    <path d="M176 142C210 128 290 130 320 134V244H190C158 214 152 156 176 142Z" fill="#c9b27c"/><path d="M186 148C216 136 290 138 320 142V244H202C172 214 164 162 186 148Z" fill="#8fbfd4"/><path d="M196 202Q250 192 320 202V244H202Q192 226 196 202Z" fill="#7fb2ca"/>${line('M184 158c-2 -14 -6 -20 -10 -26M188 156c0 -16 3 -22 6 -30', '#6f9f5c', 4)}
    ${duck(258, 192, 1.150)}${ripple(256, 199, 42)}${ripple(286, 222, 24)}
    ${shadow(30, 200, 20, 4, .18)}${looker(30, 200, 2.300, 2.6, 0.4, MOM)}${shadow(72, 206, 16, 4, .18)}${looker(72, 206, 1.700, 2.6, 0.8, KID)}
    ${shadow(138, 206, 28, 4, .18)}${pigeon(134, 205, .43, -1, { legs: step, hx: -38 })}
    ${tag(160, 17, 'くらべて みよう', null, null, 14)}${tag(160, 43, 'みずに ちかづきすぎない')}${tag(130, 126, 'ハト：ふる？')}${tag(258, 126, 'カモ：ふらない？')}`);

  // ---------- はねの かせき ----------
  add('bdh-feather1860', '320 236', '1860ねん、ドイツの いしきりばで、はね 1まいの かせきが みつかった', `${bg(236, '#c4e0e8')}${cloud(270, 30, .9)}<path d="M0 34H92L104 58H138L150 86H196L210 112H320V236H0Z" fill="#e3d3ac"/><path d="M0 52H98M0 72H142M0 94H150M0 116H212M0 138H320" stroke="#c9b586" stroke-width="3.500"/><path d="M92 34L104 58H138L150 86H196L210 112H198L186 94H142L130 66H98L84 34Z" fill="#c9b586"/><path d="M0 164Q160 152 320 162V236H0Z" fill="#cdb98a"/>
    <path d="M12 164L34 146L54 152L62 168ZM280 170L292 152L310 156L320 172Z" fill="#b9a576"/>${line('M286 150L264 208', '#8a6449', 5)}<path d="M268 150Q286 136 306 148L302 154Q286 146 270 156Z" fill="#7d868c"/>
    <path d="M74 78L212 66L246 92L240 196L96 206L64 168Z" fill="#a8925f"/><path d="M74 72L212 60L246 86L240 188L96 198L64 160Z" fill="#f0e4c4"/><path d="M212 60L246 86L240 188L96 198L92 192L230 180L236 90Z" fill="#dccb9f"/>
    <g transform="translate(150 128) rotate(58)"><path d="M0 -58C18 -44 20 6 14 36L2 44C-8 40 -14 30 -14 20C-20 -16 -14 -44 0 -58Z" fill="#8f7444"/><path d="M0 -58C18 -44 20 6 14 36L2 44Q4 -10 0 -58Z" fill="#735a30"/>${line('M0 -54Q4 0 1 60', '#d8c391', 2.6)}${line('M2 -30L12 -40M3 -14L17 -26M3 2L17 -10M3 18L16 6M2 32L14 22M1 -30L-10 -36M2 -14L-14 -22M2 2L-16 -6M2 18L-14 10', '#b39a64', 1.500)}<path d="M-20 0L-13 -3L-19 -9ZM19 14L12 10L20 6Z" fill="#f0e4c4"/></g>
    ${tag(106, 20, '1860ねん ドイツの いしきりば', null, null, 11.5)}${tag(160, 218, 'はね 1まいの かせき', null, null, 14)}`);

  // ---------- しそちょうの かせき ----------
  {
    const B = '#7a5c36', F = '#c9ae78';
    const wingF = f => `<g transform="scale(${f} 1)">${[[-62, -10], [-66, 2], [-64, 14], [-58, 25], [-49, 34], [-38, 40]].map(([x, y]) => `<path d="M-32 -24Q${x + 6} ${y - 12} ${x} ${y}Q${x + 14} ${y + 2} -22 -12Z" fill="${F}"/>`).join('')}${line('M-8 -14L-24 -2L-34 -24L-50 -32', B, 4)}${line('M-50 -32l-10 -3M-50 -32l-8 -9M-50 -32l-1 -11', B, 2.2)}</g>`;
    let tail = ''; for (let i = 0; i < 9; i++) tail += `M${i * 0.6} ${34 + i * 7}l${-13 + i * 0.6} 9M${i * 0.6} ${34 + i * 7}l${13 - i * 0.6} 9`;
    add('bdh-archae', '320 250', '1861ねん、しそちょうの かせきが みつかった。やく 1おく5せんまんねん まえ、カラスくらいの おおきさ', `${bg(250, '#dfe3d6')}<path d="M0 178H320V250H0Z" fill="#b08a62"/><path d="M0 178H320V184H0Z" fill="#c9a27c"/>
      <path d="M20 34L176 26L188 60L182 194L24 200L12 120Z" fill="#a8925f"/><path d="M20 28L176 20L188 54L182 188L24 194L12 114Z" fill="#f0e4c4"/><path d="M176 20L188 54L182 188L24 194L22 187L174 181L179 56Z" fill="#dccb9f"/>
      <g transform="translate(98 90)"><path d="M-8 30Q-20 70 0 104Q22 74 10 30Z" fill="${F}"/>${line(tail, '#a98a54', 1.800)}${wingF(1)}${wingF(-1)}${line('M0 28Q2 60 5 96', B, 3.4)}${line('M-6 22L-20 36L-10 52L-16 58M-10 52L-4 58M6 22L20 34L14 52L22 57M14 52L10 60', B, 3)}<path d="M-9 -14Q0 -20 9 -14Q11 8 5 24H-5Q-11 8 -9 -14Z" fill="#96754a"/>${line('M-7 -8Q0 -4 7 -8M-7 0Q0 4 7 0M-6 8Q0 12 6 8M0 -16V24', '#e0cb9b', 1.600)}${line('M0 -16C4 -28 14 -32 12 -44', B, 4)}<path d="M4 -46C4 -56 16 -58 20 -52L36 -46L34 -43L16 -40Q6 -40 4 -46Z" fill="${B}"/><circle cx="14" cy="-49" r="2.600" fill="#f0e4c4"/>${line('M24 -44l1 3M28 -44l1 3M20 -43l1 3', '#fff8e4', 1.400)}</g>
      ${shadow(246, 200, 42, 5, .2)}${at(244, 200, .83, `${line('M-6 -24L-8 0H-18M8 -24L8 0H-2', '#3a3f46', 4)}<path d="M36 -52L78 -26L70 -14L28 -30Z" fill="#33383f"/><path d="M-34 -100C-24 -108 -10 -100 -8 -88C6 -86 40 -66 50 -42C40 -22 6 -16 -14 -26C-36 -36 -42 -62 -38 -82Z" fill="#4a505a"/><path d="M-39 -70C-34 -42 -10 -30 50 -42C40 -22 6 -16 -14 -26C-34 -36 -41 -54 -39 -70Z" fill="#383d45"/><path d="M-12 -74C10 -80 40 -60 72 -28C40 -28 10 -34 -6 -48Q-16 -62 -12 -74Z" fill="#5d6570"/>${line('M8 -52Q30 -40 54 -36M2 -62Q24 -54 40 -46', '#454b55', 3)}<circle cx="-24" cy="-92" r="15" fill="#4a505a"/><path d="M-35 -100L-62 -86L-36 -82Z" fill="#2c3036"/><circle cx="-28" cy="-95" r="3.200" fill="${WHITE}"/><circle cx="-28.500" cy="-95" r="2" fill="${INK}"/>`)}
      ${tag(248, 88, 'カラス')}${tag(248, 30, '1861ねん', null, null, 14)}${tag(248, 56, 'しそちょう', 136, 41, 13)}${tag(160, 226, 'しそちょう：カラスくらい', null, null, 13)}`);
  }
})();
