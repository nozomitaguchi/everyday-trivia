// 場面の図：のりもの その3（でんしゃと くるまの、話の いちばん上に 出る図）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
  const map = (n, f) => [...Array(n)].map((_, i) => f(i)).join('');
  // ---- 共通の部品 ----
  // じゃり・まくらぎ・レール。y はレールの上の面
  const track = (y, h, x0 = 0, x1 = 320, st = 22) => `<rect x="${x0}" y="${y + 3}" width="${x1 - x0}" height="${h}" fill="#b9a78c"/><path d="M${x0 + 4} ${y + 6.5}H${x1}" stroke="#7a5f49" stroke-width="5" stroke-dasharray="12 ${st - 12}"/><path d="M${x0} ${y + 2}H${x1}" stroke="#5f686c" stroke-width="4"/><path d="M${x0} ${y + 0.6}H${x1}" stroke="#c3ccd0" stroke-width="1.300"/>`;
  // 電車の車輪。xs はならび。長さ0の丸い線でかく
  const irons = (xs, y, r) => [['#4b5458', 2], ['#8b979d', 1.4], ['#4b5458', 0.5]].map(([c, k]) => `<path d="${xs.map(x => `M${+(+x).toFixed(1)} ${y - r}h0`).join('')}" stroke="${c}" stroke-width="${+(r * k).toFixed(1)}" stroke-linecap="round"/>`).join('');
  const iron = (x, y, r) => irons([x], y, r);
  const f1 = v => +v.toFixed(1);
  // ならんだ まど（かどの まるい 四角と、ひかり）
  const panes = (xs, y, w, h, c = '#4a7088', g = '#7ba7bd') => `<path d="${xs.map(x => `M${f1(x + 1)} ${f1(y + 1)}h${f1(w - 2)}v${f1(h - 2)}h${f1(2 - w)}z`).join('')}" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/><path d="${xs.map(x => `M${f1(x + w * 0.1)} ${f1(y + h - 1)}v${f1(2 - h)}h${f1(w * 0.36)}z`).join('')}" fill="${g}"/>`;
  // 車のタイヤ。(x, y) は まんなか
  const wheel = (x, y, r, c = '#c9d0d3') => `<circle cx="${x}" cy="${y}" r="${r}" fill="#33393c"/><circle cx="${x}" cy="${y}" r="${r * 0.6}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r * 0.42}" fill="#97a3a9"/><circle cx="${x}" cy="${y}" r="${r * 0.18}" fill="#4b5458"/>`;
  // スポークの車輪
  const spoke = (x, y, r, c = '#8a6449', n = 6, w = r * 0.13) => `<path d="${map(n, i => { const a = Math.PI * i / n, p = Math.cos(a) * r, q = Math.sin(a) * r; return `M${(x - p).toFixed(1)} ${(y - q).toFixed(1)}L${(x + p).toFixed(1)} ${(y + q).toFixed(1)}`; })}" stroke="${c}" stroke-width="${(w * 0.6).toFixed(1)}"/><circle cx="${x}" cy="${y}" r="${(r - w / 2).toFixed(1)}" fill="none" stroke="${c}" stroke-width="${w.toFixed(1)}"/><circle cx="${x}" cy="${y}" r="${(r * 0.17).toFixed(1)}" fill="#4a3f38"/>`;
  // まどの人
  const bust = (x, y, s, top, hair = '#5a4334', hat = '') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 0V-4Q-8 -10 0 -10T8 -4V0Z" fill="${top}"/><circle cy="-17" r="8" fill="#f3cfae"/><path d="M-8.300 -16C-9 -23 -5 -26.500 0 -26.500S9 -23 8.300 -16C7 -20 4 -21 0 -21S-7 -20 -8.300 -16Z" fill="${hat || hair}"/>${hat ? `<path d="M-9 -20.500H9L8 -18H-8Z" fill="#26323f"/>` : ''}<circle cx="-2.800" cy="-16" r="1" fill="${INK}"/><circle cx="2.800" cy="-16" r="1" fill="${INK}"/></g>`;
  // 電車の1両（よこ）。y はレールの上、cab は うんてんせきの がわ
  const coach = (x, y, w, h, o = {}) => {
    const { c = '#eef1f0', d = '#c3ccd0', band = '#4f9a74', cab = '', n = 3, r = 7, box = '#6d777b', glass = '#4a7088', in: ins = '' } = o;
    const b = y - r - 5, t = b - h, k = cab === 'R' ? 14 : 5, j = cab === 'L' ? 14 : 5, ww = w - (cab ? 24 : 0), x1 = x + (cab === 'L' ? 24 : 0), g = ww / n;
    return `<rect x="${x + 6}" y="${b - 1}" width="${w - 12}" height="6" fill="#3f474b"/>${box ? `<rect x="${x + w * 0.4}" y="${b}" width="${w * 0.2}" height="9" rx="1.500" fill="${box}"/>` : ''}${irons([0.13, 0.13 + 2.3 * r / w, 0.87 - 2.3 * r / w, 0.87].map(p => x + w * p), y, r)}
      <path d="M${x} ${b}V${t + j}Q${x} ${t} ${x + j} ${t}H${x + w - k}Q${x + w} ${t} ${x + w} ${t + k}V${b}Z" fill="${c}"/><path d="M${x + j} ${t}H${x + w - k}L${x + w - k + 3} ${t + 3}H${x + j - 3}Z" fill="#aab5b9"/><rect x="${x}" y="${b - 4}" width="${w}" height="4" fill="${d}"/><rect x="${x}" y="${t + h * 0.62}" width="${w}" height="${h * 0.14}" fill="${band}"/>
      ${panes([...Array(n)].map((_, i) => x1 + g * i + g * 0.14), t + h * 0.2, g * 0.72, h * 0.34, glass)}
      ${cab ? (cab === 'L' ? `<path d="M${x} ${t + h * 0.54}V${t + 16}Q${x + 2} ${t + h * 0.2} ${x + 8} ${t + h * 0.2}H${x + 18}V${t + h * 0.54}Z" fill="${glass}"/>` : `<path d="M${x + w} ${t + h * 0.54}V${t + 16}Q${x + w - 2} ${t + h * 0.2} ${x + w - 8} ${t + h * 0.2}H${x + w - 18}V${t + h * 0.54}Z" fill="${glass}"/>`) : ''}${ins}`;
  };
  // ひしがたの パンタグラフ。(x, y) は屋根、h は高さ
  const panto = (x, y, h, c = '#4b5458') => `<path d="M${x - 9} ${y}h18M${x - 7} ${y}L${x + 9} ${y - h * 0.5}L${x} ${y - h}L${x - 9} ${y - h * 0.5}L${x + 7} ${y}" stroke="${c}" stroke-width="1.800" fill="none" stroke-linejoin="round"/><path d="M${x - 11} ${y - h}h22" stroke="${c}" stroke-width="2.600" stroke-linecap="round"/>`;
  // うしとうま（右むき、足もとが原点）
  const ox = (x, y, s, c, d, l) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 -26V0h6V-22M12 -26V0h6V-24" fill="${d}"/><path d="M-29 -38Q-35 -32 -33 -16" stroke="${d}" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M-30 -32Q-31 -46 -20 -46H8Q16 -53 24 -50Q30 -54 36 -49L46 -36Q48 -29 41 -28Q34 -28 30 -32Q26 -22 18 -19H-20Q-29 -20 -30 -32Z" fill="${c}"/><path d="M-26 -24V0h7V-20H8V0h7V-22Q24 -24 26 -28L-29 -30Z" fill="${c}"/><path d="M-29 -29Q-26 -20 -18 -19H17Q24 -21 28 -29Q10 -24 -29 -29Z" fill="${d}"/><path d="M-26 -4h7v4h-7ZM8 -4h7v4h-7Z" fill="#4a3f38"/><path d="M39 -36L46 -36Q48 -29 41 -28Q37 -28 36 -31Z" fill="${l}"/><path d="M31 -51Q30 -60 38 -62Q36 -56 36 -50Z" fill="#f4ead2"/><path d="M27 -49Q20 -50 19 -45Q25 -43 29 -46Z" fill="${d}"/><circle cx="35" cy="-42" r="1.500" fill="${INK}"/></g>`;
  const horse = (x, y, s, c, d) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20 -28L-15 -14L-18 0h5L-9 -14L-10 -28M12 -28L17 -14L15 0h5L22 -15L20 -30" fill="${d}"/><path d="M-27 -42Q-40 -40 -37 -14Q-31 -20 -28 -34Z" fill="#5a4334"/><path d="M-28 -34Q-29 -46 -16 -46H6Q13 -48 17 -58L23 -69Q28 -74 34 -70L47 -58Q49 -52 43 -51Q38 -51 34 -55L32 -50Q28 -36 21 -30Q14 -25 0 -26H-18Q-27 -26 -28 -34Z" fill="${c}"/><path d="M-27 -34L-23 -16L-27 0h6L-17 -15L-12 -27ZM8 -28L11 -15L8 0h6L17 -15L20 -30Z" fill="${c}"/><path d="M-27 -3h6v3h-6ZM8 -3h6v3h-6Z" fill="#4a3f38"/><path d="M7 -47Q13 -50 16 -60L22 -71Q26 -75 29 -72Q20 -62 18 -50Q14 -44 7 -47Z" fill="#5a4334"/><path d="M25 -71L26 -78L31 -71Z" fill="${c}"/><circle cx="34" cy="-63" r="1.500" fill="${INK}"/></g>`;
  // キュニョーの じょうきの にぐるま（右むき）。cc は かまの色
  const fardier = (x, y, s, cc = '#a5784f', cl = '#c99a6b', load = '') => `<g transform="translate(${x} ${y}) scale(${s})">${load}<path d="M-58 -34H46V-27H-58Z" fill="#a47a52"/><path d="M-58 -29.500H46V-27H-58Z" fill="#7d5a3c"/>${spoke(-36, -19, 19, '#7d5a3c')}${spoke(38, -15, 15, '#7d5a3c')}<path d="M46 -34H56V-28H46Z" fill="#5d6c75"/><path d="M50 -46Q50 -52 66 -52T82 -46V-26Q82 -14 66 -14T50 -26Z" fill="${cc}"/><path d="M53 -45Q56 -49 62 -49V-17Q55 -19 53 -25Z" fill="${cl}"/><path d="M50 -34H82" stroke="#4b5458" stroke-width="2"/><rect x="62" y="-62" width="8" height="11" fill="#4b5458"/><path d="M62 -56H41V-50" stroke="#4b5458" stroke-width="3" fill="none"/><rect x="32" y="-52" width="13" height="20" rx="2" fill="${cc}"/><path d="M38 -32V-16" stroke="#4b5458" stroke-width="2.500"/><path d="M8 -34V-46H22M22 -34L16 -54H22" stroke="#7d5a3c" stroke-width="3" fill="none"/></g>`;
  // ベンツの さんりんしゃ（右むき）
  const benz = (x, y, s, ec = '#8b979d', el = '#b7c2c6') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-44 -26H8L26 -40H32L40 -17" stroke="#4b5458" stroke-width="3" fill="none" stroke-linejoin="round"/><rect x="-46" y="-44" width="28" height="15" rx="3" fill="${ec}"/><rect x="-46" y="-44" width="28" height="5" rx="2.500" fill="${el}"/><ellipse cx="-38" cy="-24" rx="15" ry="4" fill="#5d6c75"/>${spoke(-14, -26, 26, '#6b5a4c', 8, 2.6)}${spoke(40, -17, 17, '#6b5a4c', 7, 2.4)}<path d="M-6 -30H22L30 -36" stroke="#8a6449" stroke-width="4" fill="none"/><path d="M-18 -54H10V-47H-18Z" fill="#8f4a3c"/><path d="M-22 -72Q-24 -47 -17 -47H-13L-15 -72Z" fill="#a85a48"/><path d="M-14 -47V-34M6 -47V-32" stroke="#4b5458" stroke-width="2.400"/><path d="M28 -38V-62H20M20 -65v6" stroke="#4b5458" stroke-width="2.600" fill="none" stroke-linecap="round"/></g>`;
  // いまの くるま（右むき）
  const car = (x, y, s, c, d, l) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-61 -13V-27Q-61 -34 -51 -36L-36 -39L-21 -56Q-18 -60 -12 -60H13Q20 -60 24 -56L39 -40Q55 -38 60 -31Q62 -28 62 -13Q62 -10 58 -10H-57Q-61 -10 -61 -13Z" fill="${c}"/><path d="M-61 -21H62V-13Q62 -10 58 -10H-57Q-61 -10 -61 -13Z" fill="${d}"/><path d="M-52 -35.500L-36 -39H39Q50 -38 56 -34.500H-54Z" fill="${l}"/><path d="M-28 -40L-17 -53Q-15 -55 -12 -55H-1V-40Z" fill="#3f6379"/><path d="M4 -55H13Q17 -55 20 -52L31 -40H4Z" fill="#3f6379"/><path d="M-22 -41L-12 -54H-6L-15 -41ZM7 -41L13 -54H16L18 -52L13 -41Z" fill="#8fb6c8"/><path d="M1.500 -55V-14" stroke="${d}" stroke-width="1.300"/><path d="M7 -32h8" stroke="${WHITE}" stroke-width="2" stroke-linecap="round" opacity=".7"/><path d="M50 -33Q58 -32 60.500 -27H52Z" fill="#f7e9a8"/><path d="M-61 -31h6v7h-6z" fill="#e58f86"/><path d="M-53 -10A16 16 0 0 1 -21 -10ZM21 -10A16 16 0 0 1 53 -10Z" fill="#24282b"/>${wheel(-37, -12, 12)}${wheel(37, -12, 12)}</g>`;

  // ---------- でんしゃの れきし ----------
  {
    const P = 'train-history-', W = 148, H = 96;
    const wire = y => `<path d="M0 ${y}H${W}" stroke="#4b5458" stroke-width="1.500"/>`;
    // むかしの ちいさな 電車・人・木は 1回だけ かいて <use> で つかいまわす（車体と ふくは color で ぬる）
    const u = (id, x, y, c = '', k = '') => `<use href="#${P}${id}" ${k ? `transform="translate(${x} ${y})scale(${k})"` : `x="${x}" y="${y}"`}${c ? ` color="${c}"` : ''}/>`;
    const defs = `<defs><clipPath id="${P}a"><rect width="${W}" height="${H}" rx="8"/></clipPath><clipPath id="${P}b"><rect width="304" height="98" rx="8"/></clipPath><g id="${P}t"><path d="M-5 -9H63V-6H-5Z" fill="#4a3f38"/>${irons([17, 41], 0, 5)}<path d="M0 -38H58V-9H0Z" fill="currentColor"/><path d="M0 -21H58v3H0zM2 -13H56v4H2z" fill="#2a2924" opacity=".3"/>${panes([4, 14.5, 25, 35.5, 46], -35, 8, 12)}<path d="M-6 -38Q0 -44 8 -44H50Q58 -44 64 -38Z" fill="#7d8a91"/><path d="M-4.500 -38v29M62.500 -38v29" stroke="currentColor" stroke-width="2"/></g>
      <g id="${P}p"><path d="M-4 0v-7q0 -4 4 -4t4 4v7z" fill="currentColor"/><circle cy="-15" r="3.700" fill="#f3cfae"/><path d="M-5 -17H5M-3 -18.500H3" stroke="#4a3f38" stroke-width="2"/></g><g id="${P}k">${tree(0, 0)}</g></defs>`;
    const tram = (x, c, k = 1) => u('t', x, 60, c, k === 1 ? '' : k), tr = (x, y, k) => u('k', x, y, '', k);
    const pole = (x, y, x2, y2) => `<path d="M${x} ${y}L${x2} ${y2}" stroke="#4b5458" stroke-width="2" stroke-linecap="round"/><circle cx="${x2}" cy="${y2 + 1}" r="2" fill="#4b5458"/>`;
    const rail = (c = '#b9a78c') => `<rect y="60" width="${W}" height="8" fill="${c}"/><path d="M0 61H${W}" stroke="#5f686c" stroke-width="2.500"/>`;
    const chips = [], caps = [];
    const card = (x, y, w, sky, scene, year, lines) => {
      const big = lines.length < 2;
      chips.push([x + 26, y + 18.5, year]); lines.forEach((l, k) => caps.push([x + w / 2, y + (big ? 90 : 79.5) + k * 13.5, l]));
      return `<g transform="translate(${x} ${y})" clip-path="url(#${P}${big ? 'b' : 'a'})"><path d="M0 0H${w}V98H0Z" fill="${WHITE}"/><path d="M0 0H${w}V${big ? 74 : 66}H0Z" fill="${sky}"/>${scene}</g>`;
    };
    // 字は 1つの <text> に まとめる（かるく する ため）
    const words = (l, st) => `<text class="tx" text-anchor="middle" style="letter-spacing:0;${st}">${l.map(([x, y, t]) => `<tspan x="${x}" y="${y}">${t}</tspan>`).join('')}</text>`;
    const crowd = l => l.map(([x, c]) => u('p', x, 66, c)).join('');
    const c1 = `${tr(14, 62, 0.9)}${tr(134, 62, 1.1)}<path d="M58 60V26L78 14L98 26V60Z" fill="#e6d3b3"/><path d="M52 27L78 11L104 27Z" fill="#c9a27c"/><path d="M78 11V3l10 3l-10 3" stroke="#8a6449" stroke-width="1" fill="#c9634e"/>${rail('#a9bd8c')}<path d="M0 64.500H${W}" stroke="#e5b844" stroke-width="1.500"/>
      <path d="${map(3, i => `M${8 + i * 30} 53h26v3h-26z`)}" fill="#8a6449"/>${irons([14, 28, 44, 58, 74, 88], 60, 3)}<path d="M34 55.500h4M64 55.500h4M94 55.500h5" stroke="#4a3f38" stroke-width="1.500"/>${['#6a98bd', '#c9634e', '#5f9f7f', '#e5b844', '#8a7a9a', '#6a98bd'].map((c, i) => u('p', [15, 26, 45, 56, 75, 86][i], 53, c)).join('')}
      <path d="M99 56V47Q99 45 101 45H128Q131 45 131 48V56Z" fill="#46806a"/><path d="M99 52H131V56H99Z" fill="#35614f"/>${iron(106, 60, 4)}${iron(124, 60, 4)}${u('p', 113, 45, '#4f5d73')}<path d="M121 45V36h4" stroke="#4a3f38" stroke-width="1.600" fill="none"/>`;
    const c2 = `<path d="M0 62V30H26V22H52V62ZM100 62V26H124V34H148V62Z" fill="#d9a98c"/><path d="M4 36h6v7H4zM15 36h6v7h-6zM30 28h6v7h-6zM41 28h6v7h-6zM106 32h6v7h-6zM116 32h4v7h-4zM130 40h6v7h-6zM140 40h5v7h-5z" fill="#f3dcc8"/>${rail('#a9a196')}${wire(9)}${pole(82, 16, 60, 9)}${tram(46, '#dba83a')}`;
    const c3 = `${tr(12, 62, 1.1)}${tr(32, 62, 0.8)}${tr(136, 62, 1.1)}<path d="M58 62V20H104V62Z" fill="#efe0c4"/><path d="M52 22L81 8L110 22Z" fill="#8b979d"/>${rail()}${wire(7)}${pole(74, 16, 56, 7)}${tram(46, '#a85a48', 0.95)}${crowd([[8, '#5f7f9f'], [20, '#a87a8c'], [128, '#6f8f6a'], [140, '#5f7f9f']])}`;
    const roofs = l => `<path d="${l.map(([x, w, y]) => `M${x + 3} ${y}h${w - 6}V62h${6 - w}z`).join('')}" fill="#e6d3b3"/><path d="${l.map(([x, w, y]) => `M${x + 7} ${y + 4}h${w - 14}v12h${14 - w}z`).join('')}" fill="#8a6449"/><path d="${l.map(([x, w, y]) => `M${x} ${y}l6 -9H${x + w - 6}l6 9z`).join('')}" fill="#5d6c75"/>`;
    const c4 = `<path d="M0 44Q30 14 70 30T148 22V62H0Z" fill="#a9c7a8"/>${roofs([[-4, 34, 40], [28, 36, 34], [92, 32, 36], [122, 34, 40]])}${rail('#cbb894')}${wire(8)}${pole(80, 16, 62, 8)}${tram(48, '#5f8f7a', 0.92)}${crowd([[14, '#a87a8c'], [134, '#5f7f9f']])}`;
    const c5 = `<path d="M0 50Q40 30 80 44T148 34V62H0Z" fill="#a9c7a8"/>${track(60, 6, 0, W, 17)}<path d="M8 60V6M8 12H24M140 60V6M140 12H126" stroke="#8a6449" stroke-width="2.500"/>${wire(9)}${pole(66, 16, 46, 9)}${tram(36, '#8f5a42', '1.25 1')}`;
    const c6 = `<path d="M6 62V26H142V62Z" fill="#b8695a"/><path d="M6 36H142M6 48H142" stroke="#efe0c4" stroke-width="2"/><path d="M4 27H52V24H4ZM96 27H144V24H96Z" fill="#5d6c75"/><path d="M96 26Q96 12 110 10Q124 12 124 26Z" fill="#6f7f88"/>${track(60, 6, 0, W, 17)}${wire(6)}${coach(8, 60, 128, 30, { c: '#8f5a42', d: '#6b4230', band: '#7d4c37', n: 8, r: 5 })}${panto(72, 20, 13, '#33393c')}`;
    const c7 = `<path d="M150 66L206 16Q214 12 222 16L284 66Z" fill="#8fb0c4"/><path d="M190 30L206 16Q214 12 222 16L239 30L230 28L222 34L213 28L205 34L198 28Z" fill="${WHITE}"/><path d="M0 64Q60 44 120 58T304 52V70H0Z" fill="#9cc3a0"/>${cloud(110, 24, 0.7)}
      <rect y="67" width="304" height="8" fill="#c9c2b2"/><path d="M0 66.500H304" stroke="#5f686c" stroke-width="2.500"/><path d="M0 14H304" stroke="#6d777b" stroke-width="1.400"/>${panto(92, 28, 14)}
      <path d="M0 62V28H198Q222 29 243 44Q252 50 254 56Q254 63 244 63H0Z" fill="#f4f4ee"/><path d="M0 38H206Q222 38 236 46L240 50H0Z" fill="#3f6fa3"/><path d="M0 58H254Q253 63 244 63H0Z" fill="#3f6fa3"/><path d="M0 28H198Q206 28 212 30H0Z" fill="${WHITE}"/>
      <path d="M11 44.500H190" stroke="#24323f" stroke-width="7" stroke-linecap="round" stroke-dasharray="6 15"/><path d="M209 32Q222 34 232 41L216 41Z" fill="#24323f"/><path d="M196 34v26M96 28v35" stroke="#b7c2c6" stroke-width="1.200"/><circle cx="244" cy="51" r="3" fill="#f7e9a8"/><path d="M250 52Q256 54 254 58Q250 58 250 52Z" fill="#d5dadb"/>`;
    add('train-history', '320 420', 'でんしゃのれきし。1879ねんジーメンス、1888ねんスプレイグ、1890ねんうえの、1895ねんきょうと、1904ねんこうぶてつどう、1914ねんパンタグラフ、1964ねんしんかんせん', `${defs}${bg(420, '#c9dcd2')}
      ${card(8, 8, W, '#cfe5ea', c1, '1879', ['ジーメンスの', 'でんきてつどう'])}${card(164, 8, W, '#dcebee', c2, '1888', ['スプレイグ', 'かせんの ろめんでんしゃ'])}
      ${card(8, 110, W, '#f3e2dc', c3, '1890', ['うえので にほん', 'はじめての でんしゃ'])}${card(164, 110, W, '#cfe5ea', c4, '1895', ['きょうとで', 'えいぎょう はじまる'])}
      ${card(8, 212, W, '#dcebee', c5, '1904', ['こうぶてつどう', '（ちゅうおうせん）'])}${card(164, 212, W, '#dfe9ee', c6, '1914', ['にほん はじめての', 'パンタグラフ'])}
      ${card(8, 314, 304, '#bfdcea', c7, '1964', ['とうかいどうしんかんせん'])}
      <path d="M157 49l7 7l-7 7zM157 151l7 7l-7 7zM157 253l7 7l-7 7z" fill="#c97f3e" stroke="#c97f3e" stroke-width="2" stroke-linejoin="round"/>
      <g class="lb"><path d="${chips.map(([x, y]) => `M${x - 12} ${y - 4.5}h24`).join('')}" stroke="#4f7fa8" stroke-width="18" stroke-linecap="round"/></g>${words(chips, 'font-size:13px;font-weight:700;fill:#fff')}${words(caps, 'font-size:11.5px')}`);
  }

  // ---------- でんしゃの ことば ----------
  {
    const hill = (y, c) => `<path d="M0 ${y}Q50 ${y - 26} 110 ${y - 8}T230 ${y - 12}T320 ${y - 6}V${y + 34}H0Z" fill="${c}"/>`;
    const smoke = `<path d="M271 180C262 178 262 168 254 170C250 160 236 160 234 168C224 160 208 164 208 174C196 168 180 172 182 182C176 188 190 194 200 188C214 196 232 192 238 186C250 190 262 190 271 186Z" fill="#f1efe9"/><path d="M200 188C214 196 232 192 238 186C250 190 262 190 271 186L270 182Q240 186 200 182Q190 186 186 186Q192 192 200 188Z" fill="#cfcfca"/>`;
    const loco = `<path d="M206 228V194H232V228Z" fill="#33393c"/><path d="M202 194Q218 188 236 194V198H202Z" fill="#4b5458"/><rect x="211" y="200" width="15" height="11" rx="1.500" fill="#8fb6c8"/><path d="M232 203H282Q286 203 286 208V224H232Z" fill="#3f474b"/><path d="M232 205H283V209H232Z" fill="#6d777b"/><path d="M265 203V189H262V186H280V189H277V203Z" fill="#33393c"/><path d="M244 203Q244 196 250 196T256 203Z" fill="#c9a14a"/><circle cx="287" cy="209" r="3" fill="#f7e9a8"/><path d="M206 224H290L298 234H284L280 229H206Z" fill="#26292b"/>${iron(220, 238, 9)}${iron(240, 238, 9)}${iron(260, 238, 9)}${iron(279, 238, 5.500)}<path d="M216 230H264" stroke="#c9634e" stroke-width="2.600"/>`;
    const eng = `<rect x="214" y="136" width="30" height="15" rx="2" fill="#d08a4a"/><path d="M220 139v9M226 139v9M232 139v9M238 139v9" stroke="#8a5a2c" stroke-width="2"/>`;
    add('train-words', '320 292', 'でんしゃ・きどうしゃ・きしゃ・れっしゃ。どれもせんろをはしるのりものだが、ことばのいみはちがう', `${bg(292, '#cfe5ea')}
      ${hill(70, '#a9c7a8')}<path d="M0 15H320" stroke="#4b5458" stroke-width="2"/><path d="M8 72V6M8 10L26 15M312 72V6M312 10L294 15" stroke="#87939a" stroke-width="3"/>
      ${track(72, 12)}${coach(76, 72, 112, 37, { n: 4 })}${coach(191, 72, 112, 37, { cab: 'R', n: 3 })}${panto(132, 24, 9)}<circle cx="297" cy="56" r="2.500" fill="#f7e9a8"/>
      <path d="M0 87H320V170H0Z" fill="#c3dcc0"/><path d="M0 134Q80 122 160 132T320 126V160H0Z" fill="#a9c7a8"/>
      ${track(152, 12)}${coach(76, 152, 112, 37, { n: 4, c: '#f3e6c8', d: '#c9b48c', band: '#c9634e', box: '' })}${coach(191, 152, 112, 37, { cab: 'R', n: 3, c: '#f3e6c8', d: '#c9b48c', band: '#c9634e', box: '' })}${eng}<circle cx="297" cy="136" r="2.500" fill="#f7e9a8"/>
      <path d="M0 167H320V256H0Z" fill="#e6dcc0"/><path d="M0 214Q70 196 150 212T320 204V240H0Z" fill="#b8cfa4"/>${track(238, 12)}
      ${smoke}${coach(8, 238, 92, 31, { c: '#8f5a42', d: '#6b4230', band: '#7d4c37', n: 5, box: '', r: 6 })}${coach(103, 238, 92, 31, { c: '#8f5a42', d: '#6b4230', band: '#7d4c37', n: 5, box: '', r: 6 })}${loco}
      <rect y="253" width="320" height="39" fill="#d8c7a0"/>
      ${tag(38, 42, 'でんしゃ')}${tag(38, 108, 'きどうしゃ', null, null, 11.5)}${tag(38, 188, 'きしゃ')}
      ${T(160, 277, 'ぜんぶ つなげて はしれば「れっしゃ」', 13)}`);
  }

  // ---------- しゃりょうの きごう ----------
  {
    const c = [[4, 'L', '#5f93bd', '#4a7aa3', 'クハ'], [83, '', '#e09d62', '#bf7c43', 'モハ'], [162, '', '#a9b4b8', '#87939a', 'サハ'], [241, 'R', '#5f93bd', '#4a7aa3', 'クハ']];
    const one = ([x, cab, a, b, s]) => `${coach(x, 146, 75, 54, { cab, n: 2, band: '#eef1f0', box: '', r: 7, c: '#eef1f0' })}<path d="M${x} 123.500h75v6h-75z" fill="${a}"/><path d="M${x} 129.500h75v4.500h-75z" fill="${b}"/>${T(x + 37.5, 122.5, s, 15.5, '', 'middle', 700)}`;
    add('railway-car-type-symbols', '320 214', 'クはうんてんせきがあるしゃりょう、モはモーターがあるしゃりょう、サはどちらもないしゃりょう', `${bg(214, '#cfe5ea')}${cloud(60, 34, 0.8)}${cloud(258, 28, 0.7)}<path d="M0 104V84H26V70H50V88H84V62H112V92H150V76H182V96H214V66H240V86H272V74H300V90H320V150H0Z" fill="#b3cbd2"/>
      <path d="M0 47H320" stroke="#4b5458" stroke-width="2"/>${panto(120, 80, 33)}${track(146, 14)}
      ${c.map((q, i) => one(q)).join('')}<path d="M79 86v44M158 86v44M237 86v44" stroke="#3f474b" stroke-width="4"/>
      ${bust(16, 111, 0.62, '#3b5a78', '#5a4334', '#3b5a78')}<circle cx="8" cy="127" r="2.500" fill="#f7e9a8"/><circle cx="312" cy="127" r="2.500" fill="#e58f86"/>
      ${[101, 140].map(x => `<rect x="${x - 8}" y="133" width="15" height="11" rx="3" fill="#c9634e"/><rect x="${x - 8}" y="133" width="15" height="4" rx="2" fill="#e58f76"/><path d="M${x - 4} 139v4M${x} 139v4M${x + 4} 139v4" stroke="#8e3b30" stroke-width="1.200"/>`).join('')}
      <rect y="163" width="320" height="51" fill="#d8cdb8"/><rect y="163" width="320" height="5" fill="#efe8d8"/><rect y="172" width="320" height="4" fill="#e5b844"/>
      ${tag(49, 66, 'うんてんせき', 17, 98)}${tag(124, 194, 'モーター', 140, 138)}${tag(222, 194, 'どちらも なし', 199.500, 138)}`);
  }

  // ---------- こうばいひょう ----------
  {
    add('railway-gradient-post', '320 240', 'せんろのよこのこうばいひょうは、うでのむきでのぼりかくだりか、すうじでかたむきをしめす', `${bg(240, '#cfe5ea')}${sun(34, 34, 13)}${cloud(100, 34, 0.8)}
      <path d="M0 150Q60 96 130 128T250 96T320 88V200H0Z" fill="#b4d0b8"/><path d="M0 170Q80 142 160 160L320 116V240H0Z" fill="#8fb98e"/>${tree(30, 164, 1)}${tree(66, 158, 0.75)}${tree(292, 124, 0.8)}
      <path d="M0 178H172L320 141V240H0Z" fill="#b9a78c"/><path d="M0 206H172L320 172V240H0Z" fill="#8fb98e"/>
      ${map(8, i => `<path d="M${4 + i * 22} 183h12v6h-12z" fill="#7a5f49"/>`)}${map(7, i => `<path transform="translate(${180 + i * 21} ${181 - i * 5.25}) rotate(-14)" d="M0 0h12v6h-12z" fill="#7a5f49"/>`)}
      <path d="M148 178V62" stroke="#8b979d" stroke-width="11"/><path d="M145 178V62" stroke="#f4f4ee" stroke-width="5"/><path d="M142 62h12l-6 -6z" fill="#aab5b9"/><path d="M138 176h20v7h-20z" fill="#a9a196"/>
      <path d="M148 72H92V96H148Z" fill="${WHITE}"/><path d="M148 92H92V96H148Z" fill="#c9d0d3"/>
      <path d="M148 72L212 56V80L148 96Z" fill="${WHITE}"/><path d="M148 92L212 76V80L148 96Z" fill="#c9d0d3"/><circle cx="148" cy="84" r="4.500" fill="#6d777b"/>
      ${T(118, 89, 'L', 17, '', 'middle', 700)}<g transform="rotate(-14 184 75)">${T(184, 80, '10', 17, '', 'middle', 700)}</g>
      <path d="M0 180H172L320 143" stroke="#5f686c" stroke-width="5" fill="none"/><path d="M0 178.500H172L320 141.500" stroke="#c3ccd0" stroke-width="1.600" fill="none"/>
      ${coach(8, 178, 82, 32, { cab: 'R', n: 2, r: 6 })}<circle cx="85" cy="163" r="2.300" fill="#f7e9a8"/>${arrow(286, 128, 76, 24, '#d9782f', 8)}
      ${tag(250, 20, '1000メートルで', null, null, 11.5)}${tag(250, 43, '10メートル のぼる', null, null, 11.5)}
      ${tag(66, 217, 'たいら（L）')}${tag(246, 210, 'のぼり')}`);
  }

  // ---------- つりかわ ----------
  {
    const strap = (x, y, c, d, ring) => `<path d="M${x - 4} 32h8v8h-8z" fill="${d}"/><path d="M${x} 38V${y - 12}" stroke="${c}" stroke-width="5"/><path d="M${x + 1.700} 38V${y - 12}" stroke="${d}" stroke-width="1.600"/><rect x="${x - 4.500}" y="${y - 20}" width="9" height="9" rx="2" fill="${d}"/><circle cx="${x}" cy="${y}" r="9.500" fill="none" stroke="${ring}" stroke-width="4"/><path d="M${x - 8.200} ${y - 4}A9.500 9.500 0 0 1 ${x - 2} ${y - 9.200}" stroke="${WHITE}" stroke-width="1.600" fill="none" stroke-linecap="round" opacity=".8"/>`;
    const seat = (x, w, c, d, l, n) => `<rect x="${x}" y="142" width="${w}" height="36" rx="5" fill="${c}"/><rect x="${x}" y="142" width="${w}" height="5" rx="2.500" fill="${l}"/>${map(n - 1, i => `<path d="M${x + w / n * (i + 1)} 146v30" stroke="${d}" stroke-width="1.500"/>`)}<path d="M${x + 6} 190H${x + w - 6}V206H${x + 6}Z" fill="#8b979d"/><rect x="${x - 2}" y="174" width="${w + 4}" height="17" rx="5" fill="${c}"/><path d="M${x - 2} 184H${x + w + 2}V186Q${x + w + 2} 191 ${x + w - 3} 191H${x + 3}Q${x - 2} 191 ${x - 2} 186Z" fill="${d}"/>`;
    const sit = (x, o, h) => `<g transform="translate(${x} 184)"><path d="M-7 -6H7L6.500 16H1L0 4L-1 16H-6.500Z" fill="${o.bottom}"/><path d="M-6.500 18h5M1.500 18h5" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>${person(x, 196, h, { ...o, legs: false })}`;
    add('train-strap-height-color', '320 240', 'ゆうせんせきのちかくのつりかわは、ひくくていろがちがう', `${bg(240, '#efeadd')}<rect width="320" height="24" fill="#d9d6cc"/><rect y="21" width="320" height="4" fill="#c3c0b4"/>
      ${[[12, 92], [112, 92], [220, 92]].map(([x, w]) => `<rect x="${x - 3}" y="59" width="${w + 6}" height="74" rx="7" fill="#c9d0d3"/><rect x="${x}" y="62" width="${w}" height="68" rx="5" fill="#bfdcea"/><path d="M${x} 112q20 -12 44 -4t${w - 44} -4V125q0 5 -5 5h-${w - 10}q-5 0 -5 -5z" fill="#9cc3a0"/><path d="M${x + 10} 130L${x + 34} 62h12L${x + 22} 130z" fill="${WHITE}" opacity=".35"/>`).join('')}
      <rect y="204" width="320" height="36" fill="#b7aa95"/><rect y="202" width="320" height="4" fill="#8f8574"/>
      ${seat(8, 196, '#5f8f7a', '#46705e', '#86b09c', 5)}${seat(218, 98, '#8a7fae', '#6b618c', '#aaa1c8', 2)}
      <path d="M211 34V206" stroke="#aab5b9" stroke-width="5"/><path d="M209.500 34V206" stroke="#eef1f0" stroke-width="1.500"/>
      ${sit(27, { top: '#e5b844', bottom: '#4f6f8c' }, 1.05)}${sit(243, { top: '#a87a8c', bottom: '#6f6a78', hair: '#c9c9c4', long: false }, 1.05)}
      <path d="M0 33H320" stroke="#8b979d" stroke-width="6"/><path d="M0 31.500H320" stroke="#eef1f0" stroke-width="1.800"/>
      ${[24, 57, 90, 123, 156, 189].map(x => strap(x, 80, '#e6e4da', '#b9b6a8', '#8b979d')).join('')}${[243, 292].map(x => strap(x, 104, '#ecc04a', '#c4972c', '#e0a92c')).join('')}
      ${tag(108, 115, 'ふつうの つりかわ')}${tag(267, 131, 'ひくい・きいろ', null, null, 11.5)}${tag(244, 224, 'ゆうせんせきの ちかく')}`);
  }

  // ---------- ふじさんが みえる せき ----------
  {
    const seat = (x, s, hi) => { const [c, d, l] = hi ? ['#e5b844', '#c4972c', '#f2d479'] : ['#6f93b5', '#52748f', '#93b0ca']; return `<path d="M${x} 116Q${x} 108 ${x + 7} 108H${x + 18}Q${x + 25} 108 ${x + 25} 116V166H${x}Z" fill="${c}"/><path d="M${x + 4} 108.500H${x + 21}V122H${x + 4}Z" fill="${WHITE}"/><rect x="${x - 1}" y="160" width="27" height="13" rx="4" fill="${l}"/><path d="M${x - 1} 168h27v1q0 4 -4 4h-19q-4 0 -4 -4z" fill="${d}"/><path d="M${x + 4} 173h17v9h-17z" fill="#6d777b"/>${T(x + 12.500, 194, s, 13, hi ? '#9a5a12' : '', 'middle', 700)}`; };
    add('shinkansen-fuji-e-seat', '320 236', 'しんかんせんのイーせきはふたりがけのまどがわで、ふじさんがみえるがわ', `${bg(236, '#bfdcea')}${cloud(290, 34, 0.7)}
      <path d="M196 184L262 92Q268 85 275 92L346 184Z" fill="#7f9fb8"/><path d="M268 88.500Q272 88 275 92L346 184H292Q284 130 268 88.500Z" fill="#6a8aa5"/><path d="M242 120L262 92Q268 85 275 92L297 120L288 116L281 124L272 116L263 125L255 116Z" fill="${WHITE}"/>
      <path d="M0 184Q40 172 80 180H240Q290 170 320 178V236H0Z" fill="#8fb98e"/><path d="M0 176H24V190H0Z" fill="#8dbbd3"/><path d="M0 180Q10 178 24 180" stroke="${WHITE}" stroke-width="1.500" fill="none"/>${tree(258, 190, 0.7)}${tree(302, 192, 0.8)}
      <rect x="8" y="214" width="216" height="22" fill="#c9c2b2"/><rect x="8" y="214" width="216" height="5" fill="#e0dace"/><path d="M56 214h16v-7h-16zM160 214h16v-7h-16z" fill="#5f686c"/><rect x="50" y="200" width="132" height="9" fill="#4b5458"/>
      <path d="M20 206Q12 206 12 196V108Q14 52 74 48H158Q218 52 220 108V196Q220 206 212 206Z" fill="#f4f4ee"/><path d="M12 172H220V184H12Z" fill="#3f6fa3"/>
      <path d="M26 200V110Q28 64 76 62H156Q204 64 206 110V200Z" fill="#f3e6d6"/><path d="M26 182H206V200H26Z" fill="#d6c09b"/><path d="M122 182H136L139 200H119Z" fill="#b9a07a"/><path d="M80 62H152L146 69H86Z" fill="#fff6cf"/>
      <path d="M28 92Q36 76 52 74L58 84Q44 86 40 94Z" fill="#c9d0d3"/><path d="M204 92Q196 76 180 74L174 84Q188 86 192 94Z" fill="#c9d0d3"/>
      <path d="M12 118H26V150H12Z" fill="#9fc9dd"/><path d="M206 118H220V150H206Z" fill="#9fc9dd"/><path d="M12 118H26V121H12ZM206 118H220V121H206Z" fill="#aab5b9"/>
      ${seat(31, 'A')}${seat(59, 'B')}${seat(87, 'C')}${seat(147, 'D')}${seat(175, 'E', 1)}
      ${person(187.500, 172, 1, { top: '#c9634e', bottom: '#4f6f8c', legs: false, arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -20.500L17 -25" stroke="#c9634e" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="18.500" cy="-25.600" r="1.900" fill="#f3cfae"/>' })}<path d="M181 172v9M194 172v9" stroke="#4f6f8c" stroke-width="5" stroke-linecap="round"/>
      ${arrow(244, 130, 90, 14, '#d9782f', 7)}
      ${tag(186, 28, 'イーせき', 187.500, 110, 13)}${tag(129, 91, 'つうろ')}${tag(270, 206, 'ふじさん')}`);
  }

  // ---------- デッドマンそうち ----------
  {
    const P = 'deadman-and-eb-device-';
    const view = (x, go) => `<rect x="${x + 10}" y="22" width="136" height="86" rx="8" fill="#bfdcea"/><path d="M${x + 10} 68Q${x + 44} 54 ${x + 78} 64T${x + 146} 60V100Q${x + 146} 108 ${x + 138} 108H${x + 18}Q${x + 10} 108 ${x + 10} 100Z" fill="#9cc3a0"/><path d="M${x + 74} 64h8L${x + 118} 108H${x + 38}Z" fill="#b9a78c"/>${[[70, 5, 1.500], [76, 9, 2], [84, 15, 3], [96, 23, 4]].map(([y, w, h]) => `<rect x="${x + 78 - w}" y="${y}" width="${w * 2}" height="${h}" fill="#7a5f49"/>`).join('')}<path d="M${x + 76.500} 64L${x + 52} 108M${x + 79.500} 64L${x + 104} 108" stroke="#5f686c" stroke-width="2"/>
      ${go ? `<path d="M${x + 60} 72L${x + 24} 90M${x + 58} 62L${x + 20} 62M${x + 96} 72L${x + 132} 90M${x + 98} 62L${x + 136} 62M${x + 62} 50L${x + 34} 34M${x + 94} 50L${x + 122} 34" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>` : ''}`;
    const desk = (x, up) => `<path d="M${x} 118H${x + 156}V214H${x}Z" fill="#6f7f88"/><path d="M${x} 118H${x + 156}V126H${x}Z" fill="#93a3ab"/><path d="M${x + 28} 184L${x + 38} 150H${x + 118}L${x + 128} 184Z" fill="#4b5a63"/><path d="M${x + 38} 150H${x + 118}L${x + 119} 154H${x + 37}Z" fill="#65757e"/><rect x="${x + 70}" y="${156}" width="16" height="22" rx="3" fill="#26323a"/>
      <circle cx="${x + 20}" cy="138" r="8" fill="#26323a"/><circle cx="${x + 20}" cy="138" r="6" fill="${WHITE}"/><path d="M${x + 20} 138l${up ? -3.5 : 2.5} ${up ? 2.500 : -4.500}" stroke="#c9634e" stroke-width="1.600" stroke-linecap="round"/><circle cx="${x + 39}" cy="138" r="4.500" fill="${up ? '#e5563f' : '#7a4a42'}"/>
      <path d="M${x + 74} 166V${up ? 134 : 140}h8V166Z" fill="#aab5b9"/><path d="M${x + 79} 166V${up ? 134 : 140}h3V166Z" fill="#7d8a91"/><rect x="${x + 50}" y="${up ? 124 : 130}" width="56" height="13" rx="6.500" fill="#33393c"/><rect x="${x + 54}" y="${up ? 126 : 132}" width="48" height="3.500" rx="1.700" fill="#6d777b"/>`;
    const glove = (x, y, open) => open
      ? `<g transform="translate(${x} ${y})"><path d="M-11 34L-15 78H17L11 34Z" fill="#3b5a78"/><path d="M4 34L8 78H17L11 34Z" fill="#2e4860"/><rect x="-12" y="29" width="24" height="7" rx="2" fill="#e5b844"/><path d="M-12 30Q-16 18 -14 8L12 8Q15 18 12 30Z" fill="${WHITE}"/><path d="M-10 12L-15 -8M-3 10L-5 -14M5 10L6 -13M11 12L16 -7" stroke="${WHITE}" stroke-width="7" stroke-linecap="round"/><path d="M-12 24L-24 12" stroke="${WHITE}" stroke-width="7.500" stroke-linecap="round"/><path d="M-6 8L-7 1M1 7V0M8 8L9 1" stroke="#c9d0d3" stroke-width="1.600" stroke-linecap="round"/><path d="M8 28Q12 20 10 12Q15 18 12 30H-12L-12.500 28Z" fill="#dfe3e2"/></g>`
      : `<g transform="translate(${x} ${y})"><path d="M-11 24L-16 80H18L11 24Z" fill="#3b5a78"/><path d="M4 24L9 80H18L11 24Z" fill="#2e4860"/><rect x="-12" y="21" width="24" height="7" rx="2" fill="#e5b844"/><path d="M-17 2Q-18 -9 -9 -9H10Q18 -9 17 2Q17 14 11 22H-11Q-17 14 -17 2Z" fill="${WHITE}"/><path d="M-8 -8V4M0 -9V4M8 -8V4" stroke="#c3cbce" stroke-width="1.600" stroke-linecap="round"/><path d="M-15 6Q-19 14 -10 17L2 14" stroke="#e4e7e5" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    add('deadman-and-eb-device', '320 264', 'ハンドルからてをはなすと、ブレーキがかかって、でんしゃがとまる', `${bg(264, '#dfe3df')}<clipPath id="${P}a"><rect width="156" height="214"/></clipPath><clipPath id="${P}b"><rect x="164" width="156" height="214"/></clipPath>
      <rect width="320" height="118" fill="#e9e6dc"/><path d="M0 0H320V14H0Z" fill="#c9c9c0"/>
      <g clip-path="url(#${P}a)">${view(0, 1)}${desk(0, 0)}${glove(78, 138)}</g><g clip-path="url(#${P}b)">${view(164)}${desk(164, 1)}${glove(292, 146, 1)}</g>
      <rect x="156" width="8" height="214" fill="#fffdf8"/><rect y="214" width="320" height="50" fill="#f3e6d6"/>${next(157, 162)}
      <g class="lb"><rect x="196" y="38" width="92" height="30" rx="15" fill="#c9634e"/></g>${T(242, 58.5, 'とまる！', 16, '#fff', 'middle', 700)}
      ${T(78, 235, 'おさえて いる あいだ', 13)}${T(78, 253, 'はしれる', 13)}${T(242, 235, 'てを はなすと', 13)}${T(242, 253, 'ブレーキ', 13)}`);
  }

  // ---------- ふみきり ----------
  {
    add('railroad-crossing', '320 244', 'でんしゃは まだ とおくて みえないのに、ふみきりが カンカン なりはじめる', `${bg(244, '#cfe5ea')}${cloud(150, 40, 0.9)}${sun(30, 32, 12)}
      <path d="M0 104Q40 78 96 92T210 84T320 92V140H0Z" fill="#b4d0b8"/><path d="M0 116Q120 100 320 118V244H0Z" fill="#8fb98e"/>
      <path d="M118 112h22v-12l-11 -9l-11 9zM150 113h18v-11h-18z" fill="#f3e6d6"/><path d="M115 101L129 89L143 101ZM147 103L152 96H166L171 103Z" fill="#c9634e"/>${tree(188, 120, 0.8)}${tree(98, 114, 0.6)}
      <path d="M156 244L214 128H236L320 214V244Z" fill="#a3a5a3"/><path d="M214 128H236L240 132H212Z" fill="#8f9290"/>
      <path d="M38 118Q120 124 320 152V196Q130 142 32 119Z" fill="#b9a78c"/>
      ${[[64, 121, 123.500, 1.500], [86, 123.300, 128.500, 2], [110, 126, 134.500, 2.500], [138, 129, 142, 3.500], [170, 133, 151, 4.500]].map(([x, a, b, w]) => `<path d="M${x} ${a}L${x - (b - a) * 0.3} ${b}" stroke="#7a5f49" stroke-width="${w}"/>`).join('')}
      <path d="M192 137L306 151L294 182L176 151Z" fill="#8f9290"/><path d="M306 152L300 184" stroke="#7a5f49" stroke-width="7"/>
      <path d="M36 118Q130 126 320 156M34 119Q130 138 320 186" stroke="#5f686c" stroke-width="2.600" fill="none"/><path d="M36 117.300Q130 125.300 320 155M34 118.300Q130 137 320 185" stroke="#d3dadc" stroke-width="1" fill="none"/>
      <path d="M25 118V108Q25 104 29 104H37Q41 104 41 108V118Z" fill="#4f9a74"/><path d="M27 107.500h12v5h-12z" fill="#33505f"/><circle cx="28.500" cy="115" r="1.200" fill="#fff3c0"/><circle cx="37.500" cy="115" r="1.200" fill="#fff3c0"/><path d="M41 108L50 109V117L41 118Z" fill="#35735a"/><path d="M44 119Q50 100 66 104Q78 96 86 120Z" fill="#7dab7f"/>
      ${shadow(262, 224, 14, 3)}<path d="M262 224V52" stroke="#33393c" stroke-width="7"/>${map(5, i => `<path d="M262 ${215 - i * 24}v-12" stroke="#e5b844" stroke-width="7"/>`)}<path d="M259.700 224V52" stroke="#fffdf8" stroke-width="1.200" opacity=".35"/>
      ${[45, -45].map(r => `<g transform="translate(262 66) rotate(${r === 45 ? 34 : -34})"><rect x="-25" y="-5" width="50" height="10" rx="1.500" fill="#e5b844"/><path d="M-17 -5h8v10h-8zM9 -5h8v10h-8z" fill="#33393c"/></g>`).join('')}
      <rect x="235" y="96" width="54" height="17" rx="6" fill="#33393c"/>${[246, 278].map((x, i) => `<circle cx="${x}" cy="104.500" r="${i ? 7 : 12}" fill="#e5563f" opacity="${i ? 0 : 0.35}"/><circle cx="${x}" cy="104.500" r="6.500" fill="${i ? '#a8483a' : '#ee5a42'}"/><circle cx="${x - 2}" cy="102.500" r="2" fill="#fff" opacity=".6"/>`).join('')}
      <path d="M262 184L128 181" stroke="#e5b844" stroke-width="6"/><path d="M262 184L128 181" stroke="#33393c" stroke-width="6" stroke-dasharray="11 11"/><rect x="252" y="172" width="20" height="24" rx="3" fill="#aab5b9"/><rect x="265" y="172" width="7" height="24" rx="3" fill="#87939a"/>
      ${person(182, 226, 1.35, { top: '#6a98bd', bottom: '#5a5f70' })}${person(212, 230, 1, { top: '#e5b844', bottom: '#c9634e', long: true, hair: '#6b4a35' })}
      <path d="M226 52q-6 -6 -4 -14M216 58q-9 -9 -6 -22M298 52q6 -6 4 -14M308 58q9 -9 6 -22" stroke="#d9782f" stroke-width="2.600" fill="none" stroke-linecap="round"/>
      ${T(262, 34, 'カンカン', 18, '#b8503c', 'middle', 700)}${tag(68, 76, 'とおくの でんしゃ', 34, 107)}
      ${tag(82, 206, 'だれが でんしゃを', null, null, 12)}${tag(82, 228, 'みて いるの？', null, null, 12)}`);
  }

  // ---------- ガタンゴトン ----------
  {
    const rail = (x, w) => `<rect x="${x}" y="160" width="${w}" height="10" fill="#7d8a91"/><rect x="${x}" y="160" width="${w}" height="3" fill="#d3dadc"/><rect x="${x}" y="167" width="${w}" height="3" fill="#5f686c"/>`;
    add('train-rail-joint', '320 230', 'でんしゃに のると きこえる ガタンゴトン。どこから なっている？', `${bg(230, '#cfe5ea')}${cloud(40, 36, 0.9)}${cloud(286, 52, 0.7)}<path d="M0 118Q50 66 120 98T230 88T320 96V170H0Z" fill="#b4d0b8"/><path d="M0 132H320V180H0Z" fill="#a8c88a"/><path d="M0 139H320M0 148H320" stroke="#8fb070" stroke-width="2" stroke-dasharray="3 3"/>
      <path d="M12 132V120L24 111L36 120V132Z" fill="#f3e6d6"/><path d="M8 121L24 108L40 121Z" fill="#c9634e"/>${tree(300, 136, 0.9)}
      <path d="M0 170H320V204L0 204Z" fill="#b9a78c"/><path d="M0 188H320V204H0Z" fill="#a08e73"/>${map(14, i => `<rect x="${i * 24 - 2}" y="170" width="13" height="9" fill="#7a5f49"/><rect x="${i * 24 - 2}" y="170" width="13" height="3" fill="#96785d"/>`)}
      ${rail(0, 72)}${rail(77, 176)}${rail(258, 62)}
      ${coach(74, 160, 172, 66, { n: 4, r: 10, c: '#6a98bd', d: '#456f94', band: '#eef1f0', box: '#5d6c75' })}
      <path d="M79 78H241L244 82H76Z" fill="#8fb6d2"/>${bust(139, 114.500, 0.85, '#e5b844', '#6b4a35')}${bust(181, 114.500, 0.85, '#c9634e')}
      ${T(160, 38, 'ガタンゴトン', 22, '#b8503c', 'middle', 700)}<path d="M146 66l-7 -13M160 64V50M174 66l7 -13" stroke="#d9782f" stroke-width="3.200" stroke-linecap="round"/>
      <rect y="204" width="320" height="26" fill="#d8c7a0"/>${T(160, 222, 'この おとは どこから？', 14)}`);
  }

  // ---------- ウィーン ----------
  {
    const note = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M4.500 0V-20Q6 -13 12 -11" stroke="${c}" stroke-width="2.400" fill="none" stroke-linecap="round"/><ellipse rx="6" ry="4.500" transform="rotate(-20)" fill="${c}"/></g>`;
    add('train-motor-sound', '320 236', 'でんしゃが うごきだすと、ゆかの したから ウィーンと おとが して、だんだん たかく なる。なんの おと？', `${bg(236, '#dcebee')}<path d="M204 150Q250 104 320 120V176H204Z" fill="#b4d0b8"/>
      <rect y="70" width="202" height="100" fill="#e9dfc9"/><path d="M0 70H202V76H0Z" fill="#d6c7a8"/><path d="M0 40H214L222 52H0Z" fill="#8b979d"/><path d="M0 52H222V58H0Z" fill="#6d777b"/><path d="M190 58V170" stroke="#aab5b9" stroke-width="7"/><path d="M187.500 58V170" stroke="#eef1f0" stroke-width="2"/>
      <rect y="150" width="206" height="26" fill="#c9c2b2"/><rect y="150" width="206" height="4" fill="#e5b844"/>
      <rect y="174" width="320" height="12" fill="#a5b58e"/>${track(182, 20)}
      <path d="M0 177H200V165H0Z" fill="#3f474b"/><rect x="88" y="166" width="40" height="14" rx="2.500" fill="#d08a4a"/><path d="M88 168.500Q88 166 90.500 166H125.500Q128 166 128 168.500V170H88Z" fill="#eab37c"/><path d="M96 172v6M104 172v6M112 172v6M120 172v6" stroke="#8a5a2c" stroke-width="2"/>
      ${[24, 48, 160, 184].map(x => iron(x, 182, 10)).join('')}
      <path d="M0 166V92H178Q198 94 204 122L206 166Z" fill="#6a98bd"/><path d="M0 92H178Q186 92 191 97H0Z" fill="#8fb6d2"/><path d="M0 134H205L205.500 144H0Z" fill="#eef1f0"/><path d="M0 158H205.700L206 166H0Z" fill="#456f94"/>
      ${[8, 92].map(x => `<rect x="${x}" y="102" width="34" height="26" rx="3" fill="#3f6379"/>`).join('')}${bust(25, 128, 0.85, '#e5b844', '#6b4a35')}${bust(109, 128, 0.85, '#c9634e')}<rect x="48" y="99" width="34" height="62" fill="#5d8bb0"/><path d="M65 99V161" stroke="#456f94" stroke-width="1.500"/><path d="M52 103h9v24h-9zM69 103h9v24h-9z" fill="#3f6379"/><path d="M134 103h16v24h-16z" fill="#3f6379"/><path d="M160 128V102H180Q192 104 197 128Z" fill="#33505f"/>${bust(174, 128, 0.8, '#3b5a78', '#5a4334', '#3b5a78')}<circle cx="200" cy="151" r="3.500" fill="#fff3c0"/>
      <path d="M82 184q-7 5 -14 1M134 184q7 5 14 1M94 188q-4 8 -12 8M122 188q4 8 12 8M108 189v9" stroke="#d9782f" stroke-width="2.800" fill="none" stroke-linecap="round"/>
      ${arrow(262, 154, 90, 30, '#e09d62', 10)}
      ${[[226, 128, 0.9], [243, 111, 1], [261, 92, 1.080], [280, 70, 1.160], [300, 45, 1.250]].map(([x, y, s]) => note(x - 4, y, s, '#c9634e')).join('')}
      ${T(110, 29, 'ウィーン', 24, '#b8503c', 'middle', 700)}
      <rect y="202" width="320" height="34" fill="#d8c7a0"/>${T(160, 224, 'この おとは なに？', 14)}`);
  }

  // ---------- アクセルから タイヤまで ----------
  {
    const gear = (x, y, r, n, c) => `<path d="${map(n, i => { const a = Math.PI * 2 * i / n; return `M${x} ${y}L${(x + Math.cos(a) * r * 1.3).toFixed(1)} ${(y + Math.sin(a) * r * 1.3).toFixed(1)}`; })}" stroke="${c}" stroke-width="${(r * 0.42).toFixed(1)}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${(r * 0.35).toFixed(1)}" fill="#eef1f0"/>`;
    add('car-drivetrain', '320 264', 'アクセルペダルをふむと、エンジン、へんそくき、デフ、タイヤのじゅんに、ちからがリレーされる。さいごはタイヤがみちをうしろへおし、みちがくるまをまえへおしかえす', `${bg(264, '#dbe8e2')}<path d="M0 128Q60 96 130 116T320 104V170H0Z" fill="#b4d0b8"/><rect y="146" width="320" height="118" fill="#a9aba8"/><rect y="146" width="320" height="5" fill="#d8d3c4"/><rect y="224" width="320" height="40" fill="#97999a"/>
      ${shadow(164, 216, 146, 9, 0.2)}
      ${wheel(118, 160, 24)}${wheel(280, 160, 24)}
      <path d="M12 190V130Q14 118 32 114L60 108L92 64Q98 56 110 56H176Q188 56 196 64L230 106Q276 110 296 124Q310 134 310 154V190Q310 196 302 196H20Q12 196 12 190Z" fill="#f7faf8" opacity=".62"/><path d="M12 190V178H310V190Q310 196 302 196H20Q12 196 12 190Z" fill="#c9634e" opacity=".5"/>
      <path d="M76 106L102 70Q105 66 111 66H142V106ZM152 66H174Q182 66 187 71L215 106H152Z" fill="#bcd8e2" opacity=".85"/><path d="M12 190V130Q14 118 32 114L60 108L92 64Q98 56 110 56H176Q188 56 196 64L230 106Q276 110 296 124Q310 134 310 154V190" stroke="#c9634e" stroke-width="4" fill="none"/>
      <path d="M62 188L118 160M222 188L280 160" stroke="#6d777b" stroke-width="6"/><path d="M95 173H190" stroke="#59646a" stroke-width="7"/><path d="M95 171.500H190" stroke="#aab5b9" stroke-width="2"/>
      <circle cx="96" cy="172" r="14" fill="#46806a"/><circle cx="94" cy="170" r="10" fill="#5f9f7f"/>${gear(96, 172, 5.5, 8, '#eef1f0')}
      <path d="M172 186V160L180 152H222V186Z" fill="#5d7f9c"/><path d="M172 160L180 152H222V157H180L172 165Z" fill="#8fb0c8"/>${gear(188, 171, 7.500, 9, '#dbe6ec')}${gear(207, 173, 6, 8, '#dbe6ec')}
      <path d="M224 134H276V184H224Z" fill="#6f7f88"/><path d="M228 126H272L276 136H224Z" fill="#97a5ac"/><path d="M234 119h7v8h-7zM246.500 119h7v8h-7zM259 119h7v8h-7z" fill="#4b5a63"/><path d="M250 142l3.500 9l9.500 -3l-5 8.500l8.500 5l-10 1l1 9l-7.500 -6l-7.500 6l1 -9l-10 -1l8.500 -5l-5 -8.500l9.500 3Z" fill="#e9a13c"/><circle cx="250" cy="157" r="4" fill="#fff0b8"/>
      <path d="M186 98L197 124" stroke="#4b5458" stroke-width="3.500" stroke-linecap="round"/><rect x="190" y="116" width="12" height="23" rx="3" transform="rotate(-22 196 128)" fill="#e5b844"/><path d="M192 121l9 -4M194.500 126.500l9 -4M197 132l9 -4" stroke="#a97f1c" stroke-width="1.800"/>
      ${wheel(62, 190, 28)}${wheel(222, 190, 28)}
      ${arrow(222, 128, 100, 9, '#d9782f', 5)}${arrow(210, 146.500, 270, 9, '#d9782f', 5)}${arrow(122, 162, 270, 34, '#d9782f', 5.500)}${arrow(70, 181, 235, 13, '#d9782f', 5)}
      <path d="M40 166A33 33 0 0 1 80 162" stroke="#fffdf8" stroke-width="3.400" fill="none" stroke-linecap="round"/><path d="M87 168L82 157L75 166Z" fill="#fffdf8"/>
      ${arrow(26, 229, 270, 58, '#c9634e', 7.500)}${arrow(178, 229, 90, 70, '#2f8a66', 7.500)}
      ${tag(142, 34, 'ペダル', 187, 101)}${tag(272, 90, 'エンジン', 262, 128)}${tag(176, 208, 'へんそくき', 178, 180)}${tag(140, 140, 'デフ', 101, 163)}${tag(34, 92, 'タイヤ', 43, 171)}
      ${num(108, 34, 1)}${num(231, 90, 2)}${num(129, 208, 3)}${num(114, 140, 4)}${num(34, 70, 5)}
      ${tag(150, 247, 'まえへ')}`);
  }

  // ---------- うるさい くるまや バイク ----------
  {
    const P = 'loud-cars-';
    const bike = y => `<g transform="translate(0 ${y})"><ellipse cx="150" cy="119" rx="140" ry="5" fill="#2a2924" opacity=".16"/><circle cx="176" cy="74" r="44" fill="#33393c"/><circle cx="176" cy="74" r="31" fill="#dfe3df"/><path d="M176 43V105M145 74H207M154 52L198 96M198 52L154 96" stroke="#8b979d" stroke-width="2.500"/><circle cx="176" cy="74" r="31" fill="none" stroke="#aab5b9" stroke-width="4"/><circle cx="176" cy="74" r="8" fill="#6d777b"/>
      <path d="M60 58L176 74L172 80L60 72Z" fill="#59646a"/><path d="M0 18Q30 2 74 14L80 26H214Q208 32 190 34L96 36L70 40H0Z" fill="#c9634e"/><path d="M0 18Q30 2 74 14L76 18Q34 8 0 24Z" fill="#e08a76"/><path d="M76 14Q120 22 196 14Q212 14 216 24Q190 30 80 26Z" fill="#3f474b"/><path d="M206 24L224 25V32L208 33Z" fill="#e5563f"/>
      <path d="M84 36L60 100" stroke="#6d777b" stroke-width="5"/></g>`;
    const eng = y => `<g transform="translate(0 ${y})"><path d="M8 52H62V96Q62 104 54 104H16Q8 104 8 96Z" fill="#8b979d"/><path d="M12 38H58V56H12Z" fill="#aab5b9"/>${map(4, i => `<rect x="7" y="${38 + i * 6}" width="56" height="3" rx="1.500" fill="#6d777b"/>`)}<circle cx="35" cy="82" r="15" fill="#b7c2c6"/><circle cx="35" cy="82" r="11" fill="#97a3a9"/></g>`;
    const wave = (x, y, w, a, n) => { let d = `M${x} ${y}`; const s = w / n; for (let i = 0; i < n; i++) d += `q${s / 4} ${-a} ${s / 2} 0t${s / 2} 0`; return `<path d="${d}" stroke="#d9482f" stroke-width="2.600" fill="none" stroke-linecap="round"/>`; };
    const arcs = (x, y, rs, w) => `<path d="${rs.map(r => `M${(x + r * 0.7).toFixed(1)} ${(y - r * 0.72).toFixed(1)}A${r} ${r} 0 0 1 ${(x + r * 0.7).toFixed(1)} ${(y + r * 0.72).toFixed(1)}`).join('')}" stroke="${w > 3 ? '#d9482f' : '#7d8a91'}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
    add('loud-cars-and-motorcycles', '320 308', 'マフラーのなかのちいさなへやでくうきのふるえをよわめる。へやをへらすとおとがおおきくなる', `${bg(154, '#dfe9dc')}<rect y="154" width="320" height="154" fill="#f0ddcf"/><rect y="112" width="320" height="42" fill="#b3b0a8"/><rect y="266" width="320" height="42" fill="#b3aaa2"/><rect y="152" width="320" height="5" fill="${WHITE}"/>
      ${bike(0)}${eng(0)}${bike(155)}${eng(155)}
      <path d="M58 88H112" stroke="#6d777b" stroke-width="13"/><path d="M58 85H112" stroke="#c9d0d3" stroke-width="3"/><path d="M222 88H242" stroke="#6d777b" stroke-width="13"/><path d="M222 85H242" stroke="#c9d0d3" stroke-width="3"/>
      <rect x="104" y="64" width="126" height="48" rx="13" fill="#7d8a91"/><rect x="104" y="64" width="126" height="12" rx="6" fill="#aab5b9"/><rect x="109" y="69" width="116" height="38" rx="9" fill="#fbf1d9"/><path d="M148 69V107M187 69V107" stroke="#7d8a91" stroke-width="4"/><path d="M144 84h8v8h-8zM183 84h8v8h-8z" fill="#fbf1d9"/>
      ${wave(66, 88, 36, 9, 3)}${wave(113, 88, 31, 13, 2)}${wave(154, 88, 28, 7, 2)}${wave(193, 88, 28, 3.5, 2)}
      ${arcs(238, 88, [15, 23], 2.4)}
      <path d="M58 243H242" stroke="#6d777b" stroke-width="15"/><path d="M58 243H242" stroke="#fbf1d9" stroke-width="9"/><path d="M58 236.500H242" stroke="#c9d0d3" stroke-width="2.500"/>${wave(66, 243, 170, 8, 9)}
      ${arcs(236, 243, [18, 32, 47, 62], 4.4)}
      ${tag(39, 134, 'エンジン', 35, 91, 11.500)}${tag(149, 134, 'マフラーの なかの へや', 167, 100, 11.500)}${tag(271, 134, 'ちいさい おと', null, null, 11.500)}
      ${T(160, 295, 'へやを へらすと おおきな おと', 14)}`);
  }

  // ---------- くるまの れきし ----------
  {
    const gun = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-2 -20L36 -8" stroke="#8a6449" stroke-width="5" stroke-linecap="round"/><path d="M-30 -33L12 -24Q17 -21 14 -17Q11 -14 6 -15L-32 -25Z" fill="#6d777b"/><path d="M-30 -33L12 -24L11 -21L-31 -30Z" fill="#aab5b9"/>${spoke(0, -15, 15, '#7d5a3c')}</g>`;
    add('car-history', '320 300', 'くるまは、うまのかわりにたいほうをひくじょうきのにぐるまからはじまり、ガソリンでうごくベンツのさんりんしゃをへて、いまのくるまになった', `${bg(300, '#cfe5ea')}${cloud(150, 26, 0.8)}<path d="M0 70Q50 38 120 58T240 48T320 56V110H0Z" fill="#b4d0b8"/><path d="M0 84Q160 66 320 84V300H0Z" fill="#9cc395"/>
      ${cloud(40, 44, 0.6)}${tree(6, 88, 0.8)}${tree(304, 84, 0.9)}
      <path d="M-10 128H252A54 54 0 0 1 252 236H-10" stroke="#c9ad82" stroke-width="42" fill="none"/><path d="M-10 128H252A54 54 0 0 1 252 236H-10" stroke="#dcc49c" stroke-width="34" fill="none"/><path d="M130 236H-10" stroke="#97999a" stroke-width="42"/><path d="M130 236H-10" stroke="#a9abab" stroke-width="35"/><path d="M118 236H-10" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="14 10"/><path d="M130 215L150 218V254L130 257Z" fill="#c9ad82" opacity=".6"/>
      <path d="M132 188h26v-16l-13 -11l-13 11z" fill="#f3e6d6"/><path d="M128 174L145 159L162 174Z" fill="#c9634e"/>${tree(120, 190, 0.7)}${tree(26, 194, 0.8)}
      ${shadow(80, 131, 62, 4)}${gun(36, 130, 0.92)}<path d="M66 122L82 102" stroke="#5a4334" stroke-width="1.800"/>${horse(106, 130, 0.86, '#a5714b', '#85573a')}<path d="M98 91h7v15h-7z" fill="#5a4334"/>
      ${shadow(226, 131, 62, 4)}<g transform="translate(192 100) scale(.8)"><path d="M-14 -4L26 -16Q32 -17 33 -12Q33 -7 28 -7L-12 4Z" fill="#6d777b"/><path d="M-14 -4L26 -16L27 -13L-14 -1Z" fill="#aab5b9"/></g>${fardier(214, 130, 0.88, '#a5633f', '#cf8d63')}<path d="M273 73q-6 -7 2 -12t-2 -13" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round"/>
      ${shadow(218, 239, 42, 4)}<g transform="translate(430 0) scale(-1 1)">${benz(212, 238, 0.82)}</g>
      ${shadow(66, 239, 52, 4)}<g transform="translate(132 0) scale(-1 1)">${car(66, 240, 0.84, '#c9634e', '#a84c39', '#e08a76')}</g>
      ${arrow(152, 128, 90, 12, '#d9782f', 6.500)}${arrow(290, 190, 194, 12, '#d9782f', 6.500)}${arrow(140, 236, 270, 14, '#d9782f', 6.500)}
      ${tag(86, 162, 'うま')}${tag(214, 162, 'じょうき')}${tag(218, 276, 'ガソリンの さんりんしゃ')}${tag(66, 276, 'いま')}`);
  }

  // ---------- しゃりんから くるまへ ----------
  {
    const O = '#e8923f', OD = '#c06f22', OL = '#f6b878';
    const disc = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#a47a52"/><path d="M${x - r * 0.4} ${y - r * 0.9}V${y + r * 0.9}M${x + r * 0.4} ${y - r * 0.9}V${y + r * 0.9}" stroke="#7d5a3c" stroke-width="1.300"/><circle cx="${x}" cy="${y}" r="${r - 1}" fill="none" stroke="#7d5a3c" stroke-width="2"/><rect x="${x - 2.500}" y="${y - 2.500}" width="5" height="5" fill="#4a3f38"/>`;
    const gy = 92;
    const bgp = (x, y, sky, hill, g) => `<rect x="${x}" y="${y}" width="158" height="124" fill="${sky}"/><path d="M${x} ${y + 74}Q${x + 40} ${y + 48} ${x + 84} ${y + 64}T${x + 158} ${y + 56}V${y + 96}H${x}Z" fill="${hill}"/><rect x="${x}" y="${y + 84}" width="158" height="40" fill="${g}"/>`;
    const elec = `<g transform="translate(240 219) scale(.86)">${shadow(0, 1, 52, 4)}<path d="M-44 -56Q-46 -30 -36 -30H46L50 -44H22V-40H-8V-56Z" fill="#8f4a3c"/><path d="M-36 -36H47.500L46 -30H-36Q-40 -30 -42 -36Z" fill="#6f352a"/><path d="M-40 -62Q-41 -48 -36 -46H-8V-54H-28L-31 -64Z" fill="#c9a27c"/><path d="M-38 -60V-92M-8 -54V-92" stroke="#4b5458" stroke-width="2.500"/><path d="M-46 -90Q-20 -102 8 -90L4 -86H-44Z" fill="#4f5d65"/><path d="M34 -42L20 -62H12" stroke="#4b5458" stroke-width="2.800" fill="none" stroke-linecap="round"/><rect x="-24" y="-31" width="44" height="17" rx="3" fill="${O}"/><rect x="-24" y="-31" width="44" height="5" rx="2.500" fill="${OL}"/><path d="M-16 -20h7M-12.500 -23.500v7M5 -20h7" stroke="${WHITE}" stroke-width="2.200" stroke-linecap="round"/>${spoke(-32, -18, 18, '#6b5a4c', 7, 2.6)}${spoke(34, -16, 16, '#6b5a4c', 7, 2.6)}</g>`;
    add('car-wheel-to-car', '320 278', 'しゃりんを まわした もの。うしが そとから ひく、じょうきの きかいを のせる（1769ねん）、ガソリンの エンジン（1886ねん）、でんちと モーター（1890ねんごろ）。ちからを だす ものは オレンジ', `${bg(278, WHITE)}
      ${bgp(0, 0, '#cfe5ea', '#a9c7a8', '#d8c194')}${bgp(162, 0, '#e4e6da', '#b8c8a4', '#c9bda4')}${bgp(0, 128, '#e4e6da', '#a9c7a8', '#bfb6a4')}${bgp(162, 128, '#cfe5ea', '#b4c4c8', '#aeb0ac')}
      ${tree(16, 82, 0.9)}${tree(306, 80, 0.8)}${tree(12, 208, 0.8)}<path d="M270 212V172h14v-10h16v14h20v36z" fill="#d9c4b0"/><path d="M276 178h5v7h-5zM304 182h5v7h-5zM289 170h5v7h-5zM276 192h5v7h-5zM289 186h5v7h-5zM304 194h5v7h-5z" fill="#f7efe2"/>
      ${shadow(76, gy, 70, 4)}<path d="M8 70V56H70V70Z" fill="#c9a27c"/><path d="M8 65H70V71H8Z" fill="#a47a52"/><path d="M14 56Q22 44 32 50Q44 42 54 50Q62 48 64 56Z" fill="#e3cf95"/><path d="M70 68H132" stroke="#7d5a3c" stroke-width="3"/>${disc(22, 79, 13)}${disc(56, 79, 13)}${ox(112, gy, 0.86, O, OD, OL)}<path d="M123 47h6v9h-6z" fill="#7d5a3c"/>
      ${shadow(238, gy, 62, 4)}${fardier(232, gy, 0.9, O, OL)}<path d="M292 35q-6 -6 1 -11t-1 -11" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round"/>
      ${shadow(82, 219, 50, 4)}${benz(84, 219, 1, O, OL)}${elec}
      <rect y="252" width="320" height="26" fill="#f3e6d6"/><rect y="248" width="320" height="4" fill="${WHITE}"/><path d="M158 0h4v250h-4zM0 124H320v4H0z" fill="${WHITE}"/>
      ${T(79, 113, 'うし（そとから ひく）', 12.5)}${T(241, 113, 'じょうき 1769ねん', 12.5)}${T(79, 241, 'ガソリン 1886ねん', 12.5)}${T(241, 241, 'でんき 1890ねんごろ', 12.5)}
      <circle cx="68" cy="265" r="6" fill="${O}"/>${T(80, 269.5, '＝ ちからを だす もの', 12.5, '', 'start')}`);
  }

  // ---------- くるまの ことば ----------
  {
    add('car-words', '320 206', 'くるまは、もとはまわるわ（しゃりん）のこと。しゃりんですすむのりもの、そしていまはじどうしゃをさすようになった', `${bg(206, '#e6e6d6')}<path d="M0 104Q60 74 130 92T320 84V140H0Z" fill="#b9d0b0"/><path d="M0 130H214V206H0Z" fill="#d8c194"/><path d="M0 130H214V135H0Z" fill="#e8d7b0"/><path d="M206 130H320V206H200Z" fill="#a3a5a3"/><path d="M206 130H320V135H205.500Z" fill="#c9c9c2"/>
      ${sun(150, 40, 13)}${cloud(74, 38, 0.8)}${cloud(222, 48, 0.7)}<path d="M244 130V88h16v-14h18v20h16V84h20v46z" fill="#c3d0d2"/><path d="M249 94h5v7h-5zM265 82h5v7h-5zM283 100h5v7h-5zM300 92h5v7h-5zM265 98h5v7h-5zM300 106h5v7h-5z" fill="#eef4f3"/>
      ${shadow(46, 151, 34, 4)}<circle cx="46" cy="116" r="28" fill="none" stroke="#7d5a3c" stroke-width="13"/>${spoke(46, 116, 34, '#a47a52', 6, 9)}<circle cx="46" cy="116" r="8" fill="#7d5a3c"/><circle cx="46" cy="116" r="3.500" fill="#4a3f38"/>
      <path d="M24 77A45 45 0 0 1 70 78" stroke="#d9782f" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M80 87L64.500 82L74 71Z" fill="#d9782f"/>
      ${shadow(158, 151, 50, 4)}<path d="M128 127H192" stroke="#7d5a3c" stroke-width="3.500"/><path d="M114 126V94H150V126Z" fill="#b0835a"/><path d="M118 98H146V114H118Z" fill="#e6d3a6"/><path d="M122.500 98V114M127 98V114M132 98V114M137 98V114M141.500 98V114" stroke="#b0935c" stroke-width="1.500"/><path d="M106 95Q112 82 132 81T158 95Z" fill="#5a4334"/><path d="M106 95Q112 82 132 81Q118 86 116 95Z" fill="#7a5f49"/><path d="M114 121H150V126H114Z" fill="#8a6449"/>${spoke(132, 132, 18, '#6b4a35', 6, 3.600)}${ox(178, 150, 0.6, '#6f5f55', '#55473f', '#8f7d70')}
      ${shadow(268, 152, 46, 4)}${car(268, 152, 0.74, '#6a98bd', '#456f94', '#8fb6d2')}
      ${next(92, 122)}${next(212, 122)}
      ${T(46, 177, 'もとは「わ」', 13)}${T(150, 177, 'しゃりんで すすむ', 12)}${T(150, 193, 'のりもの', 12)}${T(268, 177, 'いまは', 13)}${T(268, 193, 'じどうしゃ', 13)}`);
  }

  // ---------- タイヤ ----------
  {
    const P = 'car-tire-', cx = 104, cy = 128, R = 78;
    const tri = a => `<path transform="rotate(${a} ${cx} ${cy})" d="M${cx} ${cy - 72}l8 14h-16z" fill="${WHITE}"/>`;
    add('car-tire', '320 240', 'タイヤはくろく、ひょうめんにはみぞがある。よこには△のしるしがある', `${bg(240, '#e6e0d0')}<path d="M0 30H320M0 78H320M0 126H320M0 174H320" stroke="#d6cfbc" stroke-width="2"/><path d="M40 30V78M130 30V78M220 30V78M310 30V78M0 78V126M85 78V126M175 78V126M265 78V126M40 126V174M130 126V174M220 126V174M310 126V174" stroke="#d6cfbc" stroke-width="2"/><rect y="188" width="320" height="52" fill="#a9a59b"/><rect y="188" width="320" height="4" fill="#8f8b80"/>
      ${shadow(112, 206, 84, 7, 0.25)}${shadow(256, 206, 50, 6, 0.25)}
      <circle cx="${cx + 9}" cy="${cy}" r="${R}" fill="#1f2325"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="#33393c"/><circle cx="${cx}" cy="${cy}" r="${R - 5}" fill="#3f464a"/><path d="M${cx - 66} ${cy - 24}A70 70 0 0 1 ${cx - 24} ${cy - 66}" stroke="#6d777b" stroke-width="3.500" fill="none" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="52" fill="#2a2f32"/>
      <circle cx="${cx}" cy="${cy}" r="47" fill="#d3dadc"/><circle cx="${cx}" cy="${cy}" r="41" fill="#8b979d"/>${map(5, i => `<path transform="rotate(${i * 72} ${cx} ${cy})" d="M${cx - 9} ${cy}L${cx - 12} ${cy - 43}H${cx + 12}L${cx + 9} ${cy}Z" fill="#d3dadc"/>`)}<circle cx="${cx}" cy="${cy}" r="21" fill="#e6eaea"/><circle cx="${cx}" cy="${cy}" r="7" fill="#aab5b9"/>${map(5, i => { const a = (i * 72 - 90) * Math.PI / 180; return `<circle cx="${(cx + Math.cos(a) * 13.5).toFixed(1)}" cy="${(cy + Math.sin(a) * 13.5).toFixed(1)}" r="2.700" fill="#6d777b"/>`; })}
      ${tri(0)}${tri(120)}${tri(240)}
      <clipPath id="${P}t"><rect x="214" y="50" width="84" height="156" rx="20"/></clipPath><g clip-path="url(#${P}t)"><rect x="214" y="50" width="84" height="156" fill="#4a5155"/><path d="M214 50h13v156h-13zM285 50h13v156h-13z" fill="#33393c"/>
      <path d="${map(9, i => { const y = 44 + i * 20; return `M212 ${y + 9}L232 ${y}M280 ${y}L300 ${y + 9}M236 ${y}L256 ${y + 9}L276 ${y}`; })}" stroke="#1c2022" stroke-width="4" fill="none"/><path d="M234 50V206M256 50V206M278 50V206" stroke="#1c2022" stroke-width="6"/><path d="M214 50H298V70Q256 58 214 70ZM214 206H298V186Q256 198 214 186Z" fill="#1c2022" opacity=".35"/></g>
      ${tag(34, 24, 'しるし', 97, 65)}${tag(250, 24, 'みぞ', 256, 84)}`);
  }

  // ---------- くるまの ランプ ----------
  {
    const P = 'car-lamps-';
    const glow = (x, y, r, c) => `<radialGradient id="${P}${c}${x}" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="${r}"><stop offset="0" stop-color="#${c}" stop-opacity=".75"/><stop offset="1" stop-color="#${c}" stop-opacity="0"/></radialGradient><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${P}${c}${x})"/>`;
    add('car-lamps', '320 250', 'くるまのうしろのランプ。あかはとまる、しろはさがる、オレンジはまがる', `${bg(250, '#5f7391')}<path d="M0 70H320V130H0Z" fill="#c9a0a0" opacity=".45"/><path d="M0 128V84H30V64H56V96H84V76H104V128ZM224 128V86H248V70H276V92H296V78H320V128Z" fill="#465874"/>${[[8, 94], [18, 94], [36, 74], [46, 84], [90, 86], [232, 96], [254, 80], [264, 92], [284, 102], [304, 88]].map(([x, y]) => `<rect x="${x}" y="${y}" width="5" height="6" fill="#f2cf6b"/>`).join('')}
      <path d="M0 126H320V250H0Z" fill="#5f666b"/><path d="M0 126H60L0 206Z" fill="#8f8b80"/><path d="M60 126L0 206V214L66 126Z" fill="#c9c5b8"/><path d="M262 126h5L330 226V250H322Z" fill="${WHITE}" opacity=".85"/>
      <ellipse cx="148" cy="222" rx="100" ry="10" fill="#23272a" opacity=".45"/><path d="M70 200h30v20q0 5 -5 5h-20q-5 0 -5 -5zM196 200h30v20q0 5 -5 5h-20q-5 0 -5 -5z" fill="#24282b"/>
      <path d="M58 206V140Q58 126 72 122L90 86Q94 78 104 78H192Q202 78 206 86L224 122Q238 126 238 140V206Q238 212 232 212H64Q58 212 58 206Z" fill="#5f8fb5"/><path d="M90 86Q94 78 104 78H192Q202 78 206 86L207 88H89Z" fill="#93b9d4"/><path d="M58 186H238V206Q238 212 232 212H64Q58 212 58 206Z" fill="#416a8c"/><path d="M72 122H224Q230 124 234 128H62Q66 124 72 122Z" fill="#86b0ce"/>
      <path d="M85 120L98 93Q100 89 105 89H191Q196 89 198 93L211 120Z" fill="#2f4354"/><path d="M96 120L112 89H132L114 120Z" fill="#5d7d92"/><path d="M106 120v-9q0 -5 5 -5h12q5 0 5 5v9zM168 120v-9q0 -5 5 -5h12q5 0 5 5v9z" fill="#22313e"/>
      <path d="M58 200H238V206Q238 212 232 212H64Q58 212 58 206Z" fill="#33393c"/>
      <rect x="116" y="162" width="64" height="24" rx="3" fill="#f4f4ee"/><path d="M124 168h48M124 176h48" stroke="#8fa89a" stroke-width="3" stroke-dasharray="9 4"/>
      ${glow(148, 87, 30, 'ff5a40')}${glow(78, 144, 34, 'ff5a40')}${glow(218, 144, 34, 'ff5a40')}${glow(218, 166, 36, 'ffa43c')}${glow(100, 166, 24, 'ffffff')}
      <rect x="128" y="84" width="40" height="6" rx="3" fill="#ff6a50"/><rect x="134" y="85.500" width="28" height="2" rx="1" fill="#ffd9cf"/>
      ${[62, 202].map(x => `<rect x="${x}" y="133" width="32" height="22" rx="5" fill="#ee4a35"/><rect x="${x + 5}" y="137" width="22" height="8" rx="3" fill="#ffb3a3"/>`).join('')}<rect x="62" y="158" width="26" height="14" rx="4" fill="#b98a52"/><rect x="202" y="158" width="32" height="14" rx="4" fill="#ff9d2e"/><rect x="207" y="161" width="22" height="5" rx="2.500" fill="#ffe0a8"/><rect x="91" y="158" width="18" height="14" rx="4" fill="${WHITE}"/>
      <path d="M244 160l10 -4M245 167h11M244 174l10 4" stroke="#ffb14f" stroke-width="3" stroke-linecap="round"/>
      ${tag(48, 40, 'とまる', 74, 141, 13, '#8e2f22')}${tag(33, 200, 'さがる', 98, 167, 13)}${tag(276, 200, 'まがる', 222, 167, 13, '#7a4510')}`);
  }
})();
