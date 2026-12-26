// 場面の図：カエル（なきごえの つづき・くっつく ゆび・かがくの れきし）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, shadow, cloud, drop, person, add } = window.AHA_SCENE;
  const line = (d, c, w, o = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${o}/>`;
  const dots = (c, l, o = '') => `<g fill="${c}"${o}>${l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
  const at = (x, y, s, svg, r = 0, f = 1) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s * f} ${s})">${svg}</g>`;
  const both = svg => `${svg}<g transform="scale(-1 1)">${svg}</g>`;
  const cap = (y, s, size = 14) => tag(160, y, s, null, null, size);
  // いろ：[あかるい, ふつう, かげ, ゆびさき, おなか, おなかの かげ]
  const AMA = ['#7fbd6e', '#6fae62', '#528c4c', '#a9d793', '#f0ecc8', '#dad3a4'];
  const TONO = ['#9aae5c', '#879b4e', '#66783a', '#879b4e', '#f0ecc8', '#dad3a4'];
  const HIKI = ['#b58a5c', '#a0764b', '#7d5a39', '#a0764b', '#e6d5b0', '#cdb88c'];
  const AKA = ['#c08a5c', '#ab744a', '#855637', '#ab744a', '#f0e2c4', '#d8c49c'];

  // よこむき（みぎむき）の カエル。(0, 0) が じめん、はば 130、たかさ 95
  const side = (c = AMA, o = {}) => {
    const [a, b, d, p, e, f] = c, foot = (x, y, l, k, w) => line(l.map(([i, j]) => `M${x} ${y}L${x + i} ${y + j}`).join(''), k, w) + dots(p, l.map(([i, j]) => [x + i, y + j, w * .72]));
    return `${line('M34 -34L46 -18L42 -4', d, 9)}${foot(42, -4, [[13, -1], [11, 4], [5, 6], [-4, 5]], d, 3.4)}
    <path d="M-58 -12C-62 -36 -34 -62 2 -76C20 -88 56 -86 64 -66C68 -54 60 -46 49 -42C44 -22 32 -8 8 -4C-16 0 -52 4 -58 -12Z" fill="${a}"/><path d="M-58 -12C-59 -20 -57 -27 -53 -34C-46 -18 -20 -14 2 -26C16 -34 20 -46 26 -50L49 -42C44 -22 32 -8 8 -4C-16 0 -52 4 -58 -12Z" fill="${b}"/>
    <path d="M65 -60C64 -48 56 -43 49 -42C44 -22 32 -8 10 -4C22 -18 24 -36 25 -52C40 -48 54 -52 65 -60Z" fill="${e}"/><path d="M49 -42C44 -22 32 -8 10 -4C15 -10 18 -16 20 -22C32 -26 42 -34 46 -43Z" fill="${f}"/>
    ${o.mid || ''}
    ${line('M18 -34L30 -18L23 -3', b, 11)}${foot(23, -3, [[15, 0], [12, 6], [4, 8], [-6, 6]], b, 4)}
    <path d="M-54 -14C-58 -36 -34 -46 -14 -36C0 -28 2 -12 -14 -6C-30 0 -50 0 -54 -14Z" fill="${b}"/><path d="M-54 -14C-55 -20 -54 -25 -51 -29C-44 -14 -20 -12 -5 -25C-1 -17 -4 -10 -14 -6C-30 0 -50 0 -54 -14Z" fill="${d}"/>
    ${line('M-42 -4L-12 0', b, 8)}${foot(-12, 0, [[14, -7], [18, -1], [16, 5], [9, 9], [0, 9]], b, 4)}
    ${o.open ? '' : line('M65 -61C54 -51 40 -48 25 -52', d, 2.6)}<circle cx="58" cy="-72" r="1.6" fill="${d}"/>
    <circle cx="34" cy="-80" r="14" fill="${a}"/><circle cx="36" cy="-81" r="10" fill="#f2cf6b"/><ellipse cx="37" cy="-81" rx="7.4" ry="5.800" fill="${INK}"/><circle cx="34.500" cy="-83.500" r="2.200" fill="${WHITE}"/>
    ${c === AMA ? line('M-40 -44C-26 -56 -10 -64 6 -68', '#a5cf9a', 5) + `<ellipse cx="42" cy="-60" rx="5" ry="3.300" fill="#e3aab2" opacity=".8"/>` : ''}
    ${c === TONO ? line('M-50 -36C-34 -54 -10 -66 16 -72', '#d6d98a', 4) + dots('#55632f', [[-34, -34, 5], [-14, -46, 5.500], [8, -52, 5], [-2, -34, 4]]) : ''}
    ${c === HIKI ? dots(d, [[-44, -36, 3.600], [-30, -50, 4], [-16, -44, 3.300], [-12, -60, 3.800], [4, -54, 4], [10, -68, 3], [16, -46, 3], [-32, -24, 3.400], [-18, -20, 3]]) + dots('#cfa97c', [[-31, -51, 1.600], [-13, -61, 1.500], [3, -55, 1.600], [-45, -37, 1.400]]) : ''}
    ${c === AKA ? `<path d="M24 -72C16 -72 10 -66 12 -58C18 -56 24 -58 27 -64Z" fill="#6f4630"/>${line('M-48 -36C-34 -52 -10 -62 12 -68', '#dcae80', 3.500)}` : ''}${o.top || ''}`;
  };
  // のどの したの なきぶくろ
  const sac = r => `<g transform="translate(${46 + r * .35} ${-46 + r * .55})"><circle r="${r}" fill="#f8f3d8"/><path d="M${r} 0A${r} ${r} 0 0 1 ${-r * .8} ${r * .6}Q${r * .5} ${r * .7} ${r} 0Z" fill="#ddd6a8"/><ellipse cx="${-r * .3}" cy="${-r * .35}" rx="${r * .17}" ry="${r * .28}" transform="rotate(25)" fill="${WHITE}"/></g>${line('M65 -61C54 -51 40 -48 25 -52', '#3f6f3d', 2.600)}`;
  // しょうめんの カエル
  const front = ([a, b, d, p, e, f], sacs) => `${both(`<path d="M36 34C70 24 100 44 98 72C96 86 78 90 58 88C40 84 30 60 36 34Z" fill="${b}"/><path d="M98 72C96 86 78 90 58 88C46 86 38 74 35 60C56 78 82 70 90 50C96 56 98 64 98 72Z" fill="${d}"/>${line('M54 84L108 88M58 86L104 97M56 88L92 102M54 88L78 104M56 82L104 79', b, 6)}${dots(p, [[108, 88, 4.500], [104, 97, 4.500], [92, 102, 4.500], [78, 104, 4.500], [104, 79, 4.500]])}`)}
    <path d="M-46 4C-50 50 -34 94 0 94S50 50 46 4Z" fill="${b}"/><path d="M-34 20C-38 58 -24 88 0 88S38 58 34 20Z" fill="${e}"/><path d="M34 20C38 58 24 88 0 88C-6 88 -12 86 -17 81C14 78 26 50 24 20Z" fill="${f}"/>
    ${both(`${line('M26 40C38 54 38 74 28 90', b, 15)}${line('M28 90L11 101M28 92L20 107M28 92L32 107M30 90L43 103', b, 5)}${dots(p, [[11, 101, 4.300], [20, 107, 4.300], [32, 107, 4.300], [43, 103, 4.300]])}`)}
    <path d="M-62 -4C-62 -34 -36 -48 0 -48S62 -34 62 -4C62 20 34 36 0 36S-62 20 -62 -4Z" fill="${a}"/><path d="M62 -4C62 20 34 36 0 36S-62 20 -62 -4C-40 22 34 22 58 -20C61 -15 62 -10 62 -4Z" fill="${b}"/><path d="M-60 4C-40 12 40 12 60 4C56 24 32 36 0 36S-56 24 -60 4Z" fill="${e}"/>${sacs}${line('M-60 3C-36 14 36 14 60 3', d, 3.500)}
    ${both(`<circle cx="34" cy="-42" r="21" fill="${a}"/><circle cx="34" cy="-43" r="15" fill="#f2cf6b"/><ellipse cx="34" cy="-43" rx="11" ry="8.500" fill="${INK}"/><circle cx="6" cy="-16" r="1.800" fill="${d}"/>`)}${dots(WHITE, [[-38, -47, 3.200], [30, -47, 3.200]])}`;

  // よこむき（みぎむき）の オタマジャクシ。(0, 0) が からだの まんなか、L が しっぽの ながさ
  const B = ['#7a6a4e', '#62553f', '#473c2f'], FIN = '#a3906c';
  const hindLeg = (k = 1) => at(-17, 13, k, line('M0 0L-11 13L3 22', B[1], 6) + line('M3 22L15 18M3 22L16 23M3 22L14 28M3 22L8 31M3 22L1 31', B[1], 2.600));
  const foreLeg = line('M13 14L20 25L16 33', B[1], 5) + line('M16 33L25 32M16 33L22 38M16 33L15 40M16 33L9 38', B[1], 2.400);
  const tail = (L, fin = FIN, mus = B[2]) => `<path d="M-14 -15C${-18 - L * .3} ${-16 - L * .16} ${-20 - L * .8} ${-4 - L * .16} ${-22 - L} 0C${-20 - L * .8} ${4 + L * .16} ${-18 - L * .3} ${16 + L * .16} -14 15Z" fill="${fin}" opacity=".85"/><path d="M-12 -11C${-22 - L * .4} -9 ${-20 - L * .8} -3 ${-20 - L} 0C${-20 - L * .8} 4 ${-22 - L * .4} 9 -12 11Z" fill="${mus}"/>`;
  const tad = (L, o = {}) => `${tail(L, o.fin, o.mus)}${o.hind ? hindLeg(o.hind) : ''}${o.fore ? foreLeg : ''}<ellipse rx="31" ry="21" fill="${B[1]}"/><path d="M31 0C31 12 17 21 0 21S-31 12 -31 0C-18 14 18 12 31 0Z" fill="${B[2]}"/>${line('M-16 -12Q-2 -18 12 -14', '#9a8866', 4)}<circle cx="17" cy="-5" r="6" fill="${WHITE}"/><circle cx="18" cy="-4.500" r="3.800" fill="${INK}"/><circle cx="17" cy="-6" r="1.300" fill="${WHITE}"/>${o.mouth || line('M25 6Q21 10 17 9', '#2f271e', 2)}${o.top || ''}`;
  // うえから みた オタマジャクシ（あたまが うえ）。l, r は まえあし
  const topTad = (L, o = {}) => {
    const h = `${line('M10 28L30 36L24 54', B[1], 7)}${line('M24 54L14 62M24 54L20 66M24 54L27 67M24 54L33 63M24 54L36 57', B[1], 3)}`, a = `${line('M23 6L42 -2L48 -16', B[1], 6)}${line('M48 -16L39 -23M48 -16L46 -27M48 -16L54 -26M48 -16L58 -19', B[1], 2.800)}`;
    return `<path d="M-10 26C-13 ${28 + L * .4} -9 ${30 + L * .8} ${o.bend || 0} ${30 + L}C9 ${30 + L * .8} 13 ${28 + L * .4} 10 26Z" fill="${B[2]}"/>${o.hind ? both(h) : ''}${o.r ? a : ''}${o.l ? `<g transform="scale(-1 1)">${a}</g>` : ''}<path d="M0 -38C20 -38 29 -20 29 -2C29 20 16 34 0 34S-29 20 -29 -2C-29 -20 -20 -38 0 -38Z" fill="${B[1]}"/><path d="M16 -32C25 -26 29 -14 29 -2C29 20 16 34 0 34C-8 34 -15 31 -20 25C6 26 22 2 16 -32Z" fill="${B[2]}"/>${line('M-18 -6C-17 6 -13 14 -8 20', '#9a8866', 4)}${both(`<circle cx="15" cy="-22" r="6" fill="${WHITE}"/>`)}${dots(INK, [[-15.500, -23, 3.800], [15.500, -23, 3.800]])}${o.top || ''}`;
  };
  // みずの なか
  const water = (h, k = 0) => { const s = h - 38; return `${bg(h, ['#8fc4c8', '#84bcc6', '#9accc8', '#7fb5c0'][k])}<path d="${['M0 0H320V34Q220 56 120 38T0 46Z', 'M0 0H320V44Q250 26 160 42T0 30Z', 'M0 0H320V26Q200 44 90 28T0 34Z', 'M0 0H320V38Q270 54 190 36T0 44Z'][k]}" fill="#b5dadb"/><path d="M0 ${s}Q90 ${s - 12} 190 ${s - 3}T320 ${s - 8}V${h}H0Z" fill="#c4ab78"/>${dots('#a88f60', [[22, h - 14, 6], [44, h - 9, 4], [290, h - 16, 8], [270, h - 9, 4]])}`; };
  const weed = (x, y, l, f = 1) => line(`M${x} ${y}C${x - 6 * f} ${y - l * .4} ${x + 8 * f} ${y - l * .6} ${x} ${y - l}M${x + 9 * f} ${y}C${x + 13 * f} ${y - l * .3} ${x + 3 * f} ${y - l * .5} ${x + 13 * f} ${y - l * .72}`, '#5f9a6f', 5.500);
  const bub = (x, y) => dots('#d8f0ee', [[x, y, 4], [x + 9, y - 13, 3], [x + 2, y - 25, 2.300]]);
  const lily = (x, y, rx, ry = rx * .2) => `<ellipse cx="${x}" cy="${y + 6}" rx="${rx}" ry="${ry}" fill="#4d8259"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#7bb27a"/>${line(`M${x} ${y}L${x - rx * .7} ${y - ry * .5}M${x} ${y}L${x - rx * .6} ${y + ry * .6}M${x} ${y}L${x + rx * .75} ${y + ry * .45}M${x} ${y}L${x + rx * .6} ${y - ry * .6}`, '#a5cf9a', 2)}`;
  const reed = (x, y, l) => line(`M${x} ${y}Q${x - 2} ${y - l * .6} ${x - 9} ${y - l}M${x + 8} ${y}Q${x + 9} ${y - l * .6} ${x + 17} ${y - l * .9}`, '#6f9f68', 5);
  const note = (x, y, s = 1, r = 0) => at(x, y, s, `${line('M-6 7V-12L10 -17V2', '#7a6bb0', 3.400)}${line('M-6 -11L10 -16', '#7a6bb0', 6)}<ellipse cx="-10" cy="8" rx="5.500" ry="4.500" fill="#7a6bb0"/><ellipse cx="6" cy="3" rx="5.500" ry="4.500" fill="#7a6bb0"/>`, r);

  const TUCHI = ['#9c8f6c', '#857957', '#645a40', '#857957', '#e4dcc0', '#cbc09c'];
  const wart = dots('#645a40', [[-44, -36, 3], [-30, -48, 3.400], [-16, -44, 2.800], [-14, -60, 3.200], [2, -52, 3], [8, -66, 2.800], [16, -48, 2.600], [-32, -24, 3], [-18, -20, 2.600]]);
  const stars = dots('#dfe6ee', [[40, 20, 1.500], [96, 38, 1.300], [150, 16, 1.500], [210, 30, 1.300]]);
  const waves = (x, y, n, c = WHITE) => line(Array.from({ length: n }, (_, i) => `M${x + i * 11} ${y - 12 - i * 5}q${7 + i * 2} ${12 + i * 5} 0 ${24 + i * 10}`).join(''), c, 3);
  const moon = (x, y) => `<circle cx="${x}" cy="${y}" r="24" fill="#f4e3a6" opacity=".18"/><circle cx="${x}" cy="${y}" r="15" fill="#f4e3a6"/>`;
  const rice = (xs, y, h = 26, c = '#7fb06e') => line(xs.map(x => `M${x} ${y}q-1 ${-h * .6} -8 ${-h}M${x} ${y}v${-h * 1.1}M${x} ${y}q1 ${-h * .6} 8 ${-h}`).join(''), c, 3);
  const range = (a, b, s) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
  const yr = (s, x = 52, y = 22) => `<g class="lb"><rect x="${x - 42}" y="${y - 12}" width="84" height="24" rx="12" fill="#e5c274"/>${T(x, y + 5, s, 13)}</g>`;
  // ろっかっけい。k は たての ちぢみ
  const hx = (x, y, r, k = 1) => `M${[[0, -r], [.866 * r, -r / 2], [.866 * r, r / 2], [0, r], [-.866 * r, r / 2], [-.866 * r, -r / 2]].map(([i, j]) => `${+(x + i).toFixed(1)} ${+(y + j * k).toFixed(1)}`).join('L')}Z`;
  const hexes = (x0, x1, y0, y1, p) => { const l = []; for (let j = 0, y = y0; y <= y1; j++, y += p * .866) for (let x = x0 + (j % 2 ? p / 2 : 0); x <= x1; x += p) l.push([x, y]); return l; };

  // ========== なきごえ（つづき） ==========
  {
    // うえから みた アフリカツメガエル（みぎむき）
    const C = ['#93946e', '#7c7d5a', '#5d5e42'];
    const leg = `${line('M-34 14L-14 42L-52 46', C[1], 15)}<path d="M-50 44L-84 34L-80 46L-88 54L-76 60L-74 68Z" fill="#a8a57e"/>${line('M-50 46L-84 34M-50 46L-88 54M-50 46L-74 68', C[1], 3)}${line('M-80 35l-5 -1M-83 53l-6 1M-71 65l-4 4', INK, 2.600)}${line('M22 18L36 34L52 32', C[1], 6)}${line('M52 32L64 28M52 32L66 33M52 32L64 39M52 32L58 43', C[1], 2)}`;
    const xen = `${leg}<g transform="scale(1 -1)">${leg}</g><path d="M46 0C46 -14 36 -20 20 -24C-6 -32 -42 -28 -44 0S-6 32 20 24C36 20 46 14 46 0Z" fill="${C[0]}"/><path d="M46 0C46 14 36 20 20 24C-6 32 -42 28 -44 0C-30 18 26 20 46 0Z" fill="${C[1]}"/>${dots(C[2], [[-20, -12, 4], [-4, 4, 5], [-26, 6, 4], [8, -14, 3.500], [-8, -20, 3]])}${line('M-14 -24v5M-4 -26v5M6 -25v5M-14 24v-5M-4 26v-5M6 25v-5', '#c5c49c', 1.800)}${dots('#f2cf6b', [[31, -10, 4], [31, 10, 4]])}${dots(INK, [[31.500, -10, 2.500], [31.500, 10, 2.500], [43, -3, 1], [43, 3, 1]])}`;
    const disc = (x, y) => `<ellipse cx="${x}" cy="${y + 4}" rx="24" ry="8" fill="#cbb27a"/><ellipse cx="${x}" cy="${y}" rx="24" ry="8" fill="#f3e6bd"/><ellipse cx="${x - 6}" cy="${y - 2}" rx="10" ry="2.500" fill="${WHITE}"/>`;
    const ring = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#dfa9a2"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${WHITE}" stroke-width="4"/>`;
    add('fgc-click', '320 240', 'アフリカツメガエルは みずの なかで、くっついた 2まいの まるい なんこつが はがれる ときの カチッと いう おとで なく', `${water(240, 1)}${weed(16, 208, 70)}${weed(292, 208, 60, -1)}
      <ellipse cx="96" cy="204" rx="60" ry="5" fill="#2a2924" opacity=".14"/><path d="M99 150L140 87M112 160L198 100" stroke="${WHITE}" stroke-width="2.500" opacity=".8"/>${at(84, 160, .86, xen, -6)}<circle cx="105" cy="158" r="7.500" fill="none" stroke="${WHITE}" stroke-width="3"/>
      ${ring(174, 72, 37)}${ring(272, 72, 37)}${disc(174, 79)}${disc(174, 67)}${disc(272, 92)}${disc(272, 48)}<path d="M272 58l3 7 7 -2 -4 6 6 5 -8 1 0 7 -4 -5 -5 5 0 -7 -8 -1 6 -5 -4 -6 7 2z" fill="#e5b844"/>
      ${arrow(231, 72, 90, 15, '#e09d62', 8)}${tag(66, 66, 'なんこつ', 152, 72, 13)}${tag(172, 126, 'くっついて いる')}${tag(272, 126, 'カチッ', null, null, 13)}${cap(220, 'くうきを つかわず カチッ')}`);
  }

  add('fgc-water', '320 258', 'ツチガエルは りくでは なきぶくろを ふくらませ、みずの なかでは ふくらませずに おなかを ちぢめて なく', `${bg(258, '#d7e6cf')}<path d="M0 60Q90 40 180 56T320 46V120H0Z" fill="#a9c79a"/><path d="M140 108H320V258H140Z" fill="#7fb5c0"/><path d="M140 108H320V122Q240 132 140 120Z" fill="#a8d3d8"/>
    <path d="M0 122Q60 114 132 120C152 124 150 160 164 188S220 214 320 208V258H0Z" fill="#a98358"/><path d="M0 122Q60 114 132 120C152 124 150 160 164 188S220 214 320 208V220C220 226 160 214 148 190S140 136 126 132Q60 126 0 134Z" fill="#c4a26f"/>${dots('#94703f', [[30, 170, 5], [70, 190, 4], [110, 168, 6], [90, 226, 5], [200, 238, 5], [270, 234, 6]])}
    ${reed(12, 122, 50)}${weed(304, 212, 60, -1)}${shadow(70, 122, 44, 5, .2)}${at(68, 119, .86, side(TUCHI, { top: wart + sac(20) }))}${waves(140, 84, 2)}
    ${shadow(230, 208, 44, 5, .2)}${at(226, 205, .86, side(TUCHI, { top: wart }))}${arrow(188, 162, 170, 16, '#c9634e', 8)}${arrow(176, 190, 90, 14, '#c9634e', 8)}${waves(290, 162, 2)}
    ${tag(72, 26, 'ふくろが ふくらむ', 100, 84)}${tag(36, 150, 'りく', null, null, 13)}${tag(228, 82, 'おなかを ちぢめる', 210, 172)}${cap(240, 'みずの なかでも なく ツチガエル')}`);

  {
    const K = [['#8cc084', 0], ['#e5b844', 1], ['#e09d62', 2], ['#e3aab2', 3], ['#7fb0d4', 4]];
    const head = c => `${dots(c, [[-6, -6, 4.500], [6, -6, 4.500]])}<ellipse rx="12" ry="8" fill="${c}"/>${dots(INK, [[-6, -7, 2], [6, -7, 2]])}${line('M-7 2Q0 5 7 2', INK, 1.300)}`;
    const wav = [[4, 9, 5, 11, 6, 9, 3], [8, 3, 8, 3, 8, 3, 8], [3, 5, 8, 11, 8, 5, 3], [11, 9, 4, 3, 4, 9, 11], [5, 5, 10, 10, 5, 5, 10]];
    add('fgc-ai', '320 230', 'よるの たんぼの ろくおんから、エーアイが 5しゅの カエルの こえを ききわける', `${bg(230, '#34496a')}${stars}${moon(24, 34)}<path d="M0 90Q70 66 150 82T320 74V120H0Z" fill="#2f5348"/><path d="M0 108H320V230H0Z" fill="#45708a"/>${rice(range(10, 130, 24), 134)}${rice(range(22, 150, 26), 168, 32, '#6fa362')}<path d="M0 184Q160 172 320 184V230H0Z" fill="#5d7f4c"/>
      <path d="M69 128H77V190H69Z" fill="#8a6449"/><rect x="48" y="80" width="50" height="60" rx="8" fill="#a9b4ba"/><path d="M86 80H90Q98 80 98 88V132Q98 140 90 140H86Z" fill="#8494a0"/><circle cx="68" cy="102" r="13" fill="#5d6c75"/><path d="M58 98h20M56 104h24M62 92h12M60 110h16" stroke="#a9b4ba" stroke-width="2"/><circle cx="68" cy="128" r="4.500" fill="#c9634e"/>
      ${line('M34 90q-10 12 0 26M24 84q-14 18 0 38', '#f4e3a6', 3)}${arrow(140, 104, 90, 24, '#e09d62', 9)}
      <rect x="148" y="28" width="160" height="150" rx="9" fill="#2b323b"/><rect x="154" y="34" width="148" height="138" rx="5" fill="#eef3ef"/><path d="M136 178H320V188Q228 194 136 188Z" fill="#8494a0"/>
      ${K.map(([c, i]) => `<rect x="158" y="${38 + i * 26.500}" width="140" height="24" rx="5" fill="#dce7e2"/>${at(178, 52 + i * 26.500, .95, head(c))}${line(wav[i].map((h, j) => `M${204 + j * 14} ${50 + i * 26.500 - h * .85}v${h * 1.700}`).join(''), c, 5)}`).join('')}
      ${tag(73, 62, 'ろくおん', null, null, 13)}${tag(228, 16, '5しゅるいを ききわけ', null, null, 12.500)}${cap(210, 'こえで しゅるいが わかる')}`);
  }

  add('fgc-rain', '320 236', 'くもが でて きて、あめの まえに アマガエルが なく。くうきが おす ちから（きあつ）の かわりかたを かんじて いると かんがえられて いる', `${bg(236, '#b9c9cf')}<path d="M0 120Q90 96 180 112T320 100V236H0Z" fill="#8aa88c"/><path d="M0 150Q120 134 320 146V236H0Z" fill="#6f9468"/><path d="M242 60L320 60V170L220 160Z" fill="#94aab8" opacity=".6"/>
    ${cloud(60, 34, 1.500, '#a9b6bd')}${cloud(176, 28, 1.900, '#97a5ae')}${cloud(276, 42, 2.200, '#7f8f9b')}${[[250, 84], [274, 78], [300, 88], [262, 108], [288, 112], [308, 130]].map(([x, y]) => drop(x, y, 4.500, 15, '#5f8fb4')).join('')}
    <path d="M10 212C40 150 120 146 232 176C200 214 90 226 10 212Z" fill="#4d8259"/><path d="M10 212C40 150 120 146 232 176C170 184 80 196 10 212Z" fill="#69a06a"/>${line('M18 210Q120 178 226 176', '#a5cf9a', 3)}
    ${shadow(122, 180, 58, 7, .22)}${at(118, 176, 1.050, side(AMA, { top: sac(22) }))}${note(212, 104, .9, -6)}${note(236, 134, .7, 8)}
    ${[50, 74, 98].map((x, i) => arrow(x, 116 - i * 9, 180, 24, '#e8f0f2', 7)).join('')}${tag(74, 62, 'きあつの かわり？', null, null, 13)}${cap(217, 'あめの まえに なく ことが ある')}`);

  add('fgc-look', '320 236', 'よる、おとなと いっしょに たんぼの そばで カエルの こえを きく', `${bg(236, '#34496a')}${stars}${moon(284, 34)}<path d="M0 100Q80 70 170 90T320 78V130H0Z" fill="#2f5348"/><path d="M120 112H320V190H120Z" fill="#45708a"/><path d="M272 118h26M266 126h38" stroke="#d9dcae" stroke-width="2.500" stroke-linecap="round" opacity=".7"/>${rice(range(160, 310, 25), 140, 22, '#6fa362')}
    <path d="M0 120H128Q150 150 158 236H0Z" fill="#5d7f4c"/><path d="M8 236Q50 160 60 120H98Q112 170 120 236Z" fill="#b39a72"/><path d="M130 180Q230 164 320 178V236H150Z" fill="#5d7f4c"/>
    ${shadow(46, 196, 22, 4, .25)}${shadow(98, 198, 18, 3, .25)}${person(46, 194, 2.300, { top: '#4f7fa8', bottom: '#5b4a3c' })}${person(100, 196, 1.600, { top: '#e5b844', bottom: '#4f6f8c', long: true, arm: '<path d="M-6 -21L-8.600 -13.500M6 -21L13 -23L10.500 -29" stroke="#e5b844" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}<path d="M116 156q-1 -10 5 -14" stroke="#f3cfae" stroke-width="4.500" stroke-linecap="round" fill="none"/>
    ${lily(232, 164, 42, 8)}${at(230, 162, .56, side(AMA, { top: sac(22) }))}${rice(range(176, 310, 32), 192, 30)}${line('M182 128q-9 12 0 26M170 120q-14 18 0 40', '#f4e3a6', 3)}${note(196, 92, .8, -6)}${note(292, 116, .85, 8)}
    ${tag(74, 78, 'おとなと いっしょに')}${cap(217, 'よるの たんぼで きいて みよう')}`);

  // ========== くっつく ゆび ==========
  // ガラスに はりついた カエル。bel は おなかがわ（ガラスごしに みた ところ）
  const cling = (bel = 0) => {
    const [a, b, d] = AMA, pd = l => dots(bel ? '#cfe8b8' : '#a9d793', l.map(([x, y]) => [x, y, bel ? 8 : 6.200])) + (bel ? dots('#e9f6da', l.map(([x, y]) => [x - 1, y - 1, 4.500])) : ''), c1 = bel ? '#c9d9a0' : b, c2 = bel ? '#dfe3b4' : a;
    return `${both(`${line('M30 -26L64 -10L70 -44', c1, 14)}${line('M33 -30L62 -15L66 -42', c2, 6)}${line('M70 -46L50 -62M70 -46L64 -74M70 -46L80 -72M70 -46L92 -58', c1, 5)}${pd([[50, -62], [64, -74], [80, -72], [94, -58]])}${line('M24 40L72 20L58 66', bel ? '#b9cc8e' : d, 18)}${line('M58 66L74 82', bel ? '#b9cc8e' : d, 9)}${line('M74 84L56 100M74 84L71 110M74 84L88 107M74 84L100 94M74 84L102 78', c1, 5)}${pd([[56, 100], [71, 110], [88, 107], [101, 94], [103, 78]])}`)}
    ${both(`<circle cx="32" cy="-60" r="17" fill="${b}"/><circle cx="35" cy="-62" r="${bel ? 9 : 12}" fill="#f2cf6b"/><ellipse cx="${bel ? 38 : 34}" cy="-62" rx="${bel ? 4.500 : 7}" ry="${bel ? 6 : 8.500}" fill="${INK}"/>`)}<path d="M0 -84C36 -84 46 -56 42 -26C48 8 34 56 0 58C-34 56 -48 8 -42 -26C-46 -56 -36 -84 0 -84Z" fill="${bel ? '#f0ecc8' : a}"/><path d="M22 -80C42 -72 45 -50 42 -26C48 8 34 56 0 58C-10 57 -18 53 -25 46C14 44 34 0 28 -34C36 -52 32 -70 22 -80Z" fill="${bel ? '#dad3a4' : b}"/>${bel ? line('M-34 -54Q0 -34 34 -54', '#c3bc8a', 3) : line('M-26 -28C-32 -4 -28 22 -18 38', '#a5cf9a', 6) + dots(d, [[-4, -18, 4], [8, 2, 5], [-8, 16, 3.500], [10, 28, 3.500]])}`;
  };
  // よこから みた ゆび。(0, 0) が ガラスの めん、ふくらみの まんなか。みぎうえへ のびる
  const toe = `<path d="M-46 0C-60 -22 -36 -54 0 -52C30 -52 60 -66 150 -89V-51C90 -36 70 -30 56 -14C52 -6 48 0 44 0Z" fill="${AMA[0]}"/><path d="M-46 0C-54 -12 -50 -28 -38 -39C-36 -18 0 -14 40 -30C70 -44 100 -56 150 -68V-51C90 -36 70 -30 56 -14C52 -6 48 0 44 0Z" fill="${AMA[1]}"/><path d="M-46 0Q-51 -8 -48 -17Q0 -4 54 -12C50 -4 48 0 44 0Z" fill="${AMA[3]}"/>${line('M-30 -36Q-16 -46 4 -45', '#b9dfa8', 5)}`;

  {
    const h = hexes(140, 330, 12, 200, 37);
    add('fgs-hex', '320 232', 'ゆびさきを けんびきょうで みると、ちょっけい やく 10マイクロメートルの ろっかっけいの さいぼうが タイルの ように ならび、あいだに みぞが ある', `${bg(232, '#3f5876')}<path d="M0 0H70L0 120ZM110 0H150L20 232H0V190Z" fill="${WHITE}" opacity=".08"/>${[[20, 160], [128, 190], [16, 30], [120, 30]].map(([x, y]) => drop(x, y, 4, 0, '#8fb8d0')).join('')}
      ${line('M-10 200L34 160L56 128', AMA[1], 24)}${line('M-12 192L30 155L50 128', AMA[0], 10)}${line('M36 160L18 104M44 156L64 92M48 158L104 122', AMA[1], 13)}${dots(AMA[3], [[17, 98, 15], [66, 82, 18], [110, 118, 15]])}${dots('#cdebb9', [[13, 93, 6], [60, 76, 7], [106, 113, 6]])}
      <circle cx="66" cy="82" r="8" fill="none" stroke="${WHITE}" stroke-width="2.500"/><path d="M69 74L182 26M69 90L176 166" stroke="${WHITE}" stroke-width="2" opacity=".8"/><clipPath id="f-fgs-hex-x"><circle cx="222" cy="98" r="83"/></clipPath><g clip-path="url(#f-fgs-hex-x)"><rect x="136" y="12" width="172" height="172" fill="#5f97b8"/><path d="${h.map(([x, y]) => hx(x, y + 1.500, 19.500)).join('')}" fill="${AMA[2]}"/><path d="${h.map(([x, y]) => hx(x, y, 18.500)).join('')}" fill="${AMA[0]}"/><path d="${h.map(([x, y]) => hx(x - 2, y - 2, 12)).join('')}" fill="${AMA[3]}" opacity=".7"/></g><circle cx="222" cy="98" r="83" fill="none" stroke="${WHITE}" stroke-width="5"/>
      ${line('M196 76.100H232M196 71V81M232 71V81', INK, 2.200)}${tag(222, 56, 'やく 10マイクロメートル', null, null, 11.500)}${tag(256, 148, 'みぞ', 232.500, 119, 13)}${tag(66, 54, 'ゆびさき', null, null, 12)}${cap(211, 'ろっかっけいの タイルと みぞ')}`);
  }

  {
    const R = 74, K = .56, W = R * 1.732 + 14, c = [[160, 108], [160 - W, 108], [160 + W, 108], [160 - W / 2, 38], [160 + W / 2, 38], [160 - W / 2, 178], [160 + W / 2, 178]].sort((p, q) => p[1] - q[1]);
    const inh = (x, y, r) => Math.abs(x) <= .866 * r && Math.abs(y) <= r - Math.abs(x) / 1.732;
    const pegs = []; for (let j = -5; j <= 5; j++) for (let i = -6; i <= 6; i++) { const x = i * 12.500 + (j % 2 ? 6.250 : 0), y = j * 11.500; if (inh(x, y, R - 7)) pegs.push([x, y * K]); }
    const pd = (dy, dx = 0) => pegs.map(([x, y]) => `M${+(x + dx).toFixed(1)} ${+(y + dy).toFixed(1)}h0`).join('');
    const top = hx(0, 0, R, K), s = R * .866, q = R * K / 2;
    add('fgs-pegs', '320 236', 'ろっかっけいの さいぼうの ひょうめんには、さらに こまかい でっぱりが びっしり ならんで いる', `<defs><g id="f-fgs-pegs-x"><path d="M${-s} ${q}L0 ${q * 2}L${s} ${q}V${q + 34}L0 ${q * 2 + 34}L${-s} ${q + 34}Z" fill="${AMA[2]}"/><path d="M${-s} ${q}L0 ${q * 2}V${q * 2 + 34}L${-s} ${q + 34}Z" fill="${AMA[1]}"/><path d="${top}" fill="#74b063"/><path d="${pd(1.500)}" stroke="${AMA[2]}" stroke-width="10" stroke-linecap="round"/><path d="${pd(-1.500)}" stroke="${AMA[3]}" stroke-width="8.500" stroke-linecap="round"/><path d="${pd(-3, -1.500)}" stroke="#dff3cf" stroke-width="3" stroke-linecap="round"/></g></defs>${bg(236, '#5f97b8')}<path d="M0 0H320V90Q160 120 0 80Z" fill="#7fb0c8"/>
      ${c.map(([x, y]) => `<use href="#f-fgs-pegs-x" x="${+x.toFixed(1)}" y="${y}"/>`).join('')}
      ${tag(86, 22, 'こまかい でっぱり', 122.500, 97, 13)}${tag(228, 22, 'ろっかっけいの さいぼう', 221, 101, 11.500)}${cap(214, 'もっと こまかい でっぱり')}`);
  }

  {
    const X = [-26, 58, 142, 226, 310], G = [16, 100, 184, 268];
    add('fgs-gland', '320 262', 'みぞに ねんえきを だす あなが ひらいて いて、ゆびさきは いつも ぬれて いる', `${bg(262, '#3f5876')}${stars}<path d="M0 78Q160 68 320 78V170H0Z" fill="#8cc3da"/><path d="M0 78Q160 68 320 78V83Q160 73 0 83Z" fill="#cfe9f2"/><path d="M0 146H320V262H0Z" fill="#b9d59a"/><path d="M0 226H320V262H0Z" fill="#9dc088"/>
      ${X.map(x => `<path d="M${x - 33} 156V98Q${x - 33} 88 ${x - 23} 88H${x + 23}Q${x + 33} 88 ${x + 33} 98V156Z" fill="${AMA[0]}"/><path d="M${x + 18} 88H${x + 23}Q${x + 33} 88 ${x + 33} 98V156H${x + 18}Z" fill="${AMA[2]}"/>${line(range(x - 26, x + 26, 10.400).map(p => `M${p.toFixed(1)} 88h0`).join(''), AMA[3], 7)}<ellipse cx="${x - 4}" cy="128" rx="9" ry="11" fill="${AMA[2]}" opacity=".6"/>`).join('')}
      ${G.map(x => `<path d="M${x - 6} 148H${x + 6}V166C${x + 26} 172 ${x + 24} 200 ${x} 200S${x - 26} 172 ${x - 6} 166Z" fill="#dfa0a4"/><path d="M${x - 3.500} 140H${x + 3.500}V170C${x + 17} 176 ${x + 16} 194 ${x} 194S${x - 17} 176 ${x - 3.500} 170Z" fill="#5f97b8"/>${dots('#cfe9f2', [[x - 4, 182, 3], [x + 5, 187, 2.300]])}${arrow(x, 104, 0, 28, WHITE, 5)}`).join('')}
      ${tag(236, 40, 'ねんえき', 268, 88, 13)}${tag(52, 40, 'みぞ', 97, 114, 13)}${tag(142, 213, 'でる あな', 184, 147, 12)}${cap(242, 'ゆびさきは いつも ぬれて いる')}`);
  }

  {
    const X = range(-6, 330, 56);
    add('fgs-gap', '320 240', 'ゆびと ガラスの あいだの えきの あつさは、まんなかの あたいで 6ナノメートルしか ない', `${bg(240, '#d8c3a0')}<path d="M0 0H320V34Q160 60 0 34Z" fill="#c7e0b4"/><path d="M0 20Q160 46 320 20V146H0Z" fill="#b9d59a"/><path d="M0 60H320V150H0Z" fill="#8cc3da"/>
      ${X.map(x => `<path d="M${x - 24} 46H${x + 24}V134Q${x + 24} 144 ${x + 14} 144H${x - 14}Q${x - 24} 144 ${x - 24} 134Z" fill="${AMA[0]}"/><path d="M${x + 12} 46H${x + 24}V134Q${x + 24} 144 ${x + 14} 144H${x + 12}Z" fill="${AMA[2]}"/><ellipse cx="${x - 5}" cy="96" rx="7" ry="11" fill="${AMA[2]}" opacity=".6"/>${line(`M${x - 17} 142.500h0M${x - 8.500} 142.500h0M${x} 142.500h0M${x + 8.500} 142.500h0M${x + 17} 142.500h0`, AMA[3], 6.500)}`).join('')}
      <rect y="148" width="320" height="42" fill="#cfe6ea"/><rect y="148" width="320" height="6" fill="#eef8f8"/><path d="M60 154H84L64 190H40ZM210 154H250L230 190H190Z" fill="${WHITE}" opacity=".45"/><rect y="186" width="320" height="4" fill="#9dbcc4"/>
      <path d="M106 128v14M106 164v-9" stroke="#c9634e" stroke-width="3" stroke-linecap="round"/><path d="M102 139L106 145L110 139ZM102 158L106 152L110 158Z" fill="#c9634e"/>
      ${tag(110, 22, 'すきまは 6ナノメートル', 106, 148, 13)}${tag(258, 30, 'カエルの ゆび', 274, 78, 12)}${tag(276, 171, 'ガラス', null, null, 13)}${cap(216, 'ほとんど じかに さわって いる')}`);
  }

  add('fgs-friction', '320 230', 'ぬれて いるのに すべらない。すべりにくさは ねんえきの ねばりでは なく、ガラスに じかに さわった さいぼうの まさつから うまれる', `${bg(230, '#e6d8c0')}<path d="M0 0H320V70Q160 96 0 70Z" fill="#f0e6d2"/><path d="M0 96H320V230H0Z" fill="#c79a68"/><path d="M34 104H290L320 150V170H0V150Z" fill="#bfdde4"/><path d="M0 150H320V170H0Z" fill="#94b8c2"/><path d="M0 150H320V154H0Z" fill="#eef8f8"/><path d="M60 106H96L60 148H18ZM240 106H254L280 148H262Z" fill="${WHITE}" opacity=".4"/>
    <ellipse cx="136" cy="135" rx="84" ry="11" fill="#7fb8d4"/><ellipse cx="136" cy="134" rx="84" ry="10" fill="#a5d2e4"/>${dots('#e8f6fa', [[62, 131, 3], [206, 137, 3.500], [72, 138, 2]])}${dots('#8cc3da', [[264, 128, 6], [290, 142, 5], [40, 124, 4]])}
    ${at(136, 136, 1.280, toe)}${line('M84 137l7 -5 7 5 7 -5 7 5 7 -5 7 5 7 -5 7 5 7 -5 7 5 7 -5 7 5 7 -5 7 5', '#c9634e', 3.200)}
    ${arrow(292, 28, 90, 64, '#e09d62', 11)}${tag(168, 28, 'ひっぱる', null, null, 13)}${tag(44, 84, 'さいぼう', 88, 118, 12)}${tag(136, 178, 'じかの まさつで とまる', 136, 137, 13)}${cap(208, 'ぬれて いるのに すべらない')}`);
  const fly = (x, y, s = 1) => at(x, y, s, `<ellipse cx="-4" cy="-8" rx="8" ry="4.500" transform="rotate(35 -4 -8)" fill="#e6f1f4" opacity=".9"/><ellipse cx="6" cy="-9" rx="8" ry="4.500" transform="rotate(-50 6 -9)" fill="#f4fafb" opacity=".9"/>${line('M-4 4l-4 6M0 5v6M4 4l4 6', '#3c4247', 1.500)}<ellipse rx="9" ry="6" fill="#4a5157"/><path d="M9 0A9 6 0 0 1 -8 3Q2 4 9 0Z" fill="#33393e"/><circle cx="-8" cy="-1" r="4" fill="#a84a3a"/>`);

  add('fgs-upside', '320 236', 'つるつるの はの うらに さかさまに ぶらさがる カエル。ゆびを めんに ぴったり よせる', `${bg(236, '#bfe0dc')}<path d="M0 150Q100 120 200 146T320 134V236H0Z" fill="#a3cfb4"/><path d="M0 196Q160 176 320 196V236H0Z" fill="#86b88f"/><g fill="#d6ece2" opacity=".7"><circle cx="40" cy="130" r="18"/><circle cx="290" cy="108" r="24"/><circle cx="262" cy="160" r="10"/></g>
    <g transform="translate(152 78) scale(1.150 -1.150)">${side(AMA)}</g>
    <path d="M320 -10C250 -6 90 -4 6 52C60 84 220 92 320 62Z" fill="#4f8f5c"/><path d="M320 -10C250 -6 90 -4 6 52C100 40 230 40 320 26Z" fill="#69a96c"/><path d="M6 52C60 84 220 92 320 62V54C220 82 70 76 6 52Z" fill="#8cc48a"/>${line('M200 8Q120 14 60 38M240 12Q210 14 190 18', '#d5efcf', 5, ' opacity=".8"')}
    ${dots(AMA[3], [[138, 82, 6], [156, 82, 6], [170, 82, 6], [184, 81.500, 6], [198, 81, 6], [210, 80, 6]])}
    ${tag(258, 116, 'ぴったり', 210, 81, 13)}${tag(66, 24, 'つるつるの は', null, null, 12)}${cap(215, 'さかさまでも つかまれる')}`);

  {
    const col = (i, c1, c2) => `<rect x="${i * 107}" width="107" height="184" fill="${c1}"/><rect x="${i * 107}" y="112" width="107" height="72" fill="${c2}"/>`;
    add('fgs-three', '320 232', 'くっつく しくみの くらべ。きゅうばんは くうきを ぬく、カエルの ゆびは ぬれた えき、ヤモリの ゆびは ほそい け', `${bg(232, '#d8c3a0')}${col(0, '#dcebee', '#a9c6d2')}${col(1, '#a9cfa9', '#5f9a5e')}<path d="M0 40H107M0 80H107M36 0V112M72 0V112" stroke="#c4dae0" stroke-width="2"/><path d="M107 112H214V118H107Z" fill="#8cc48a"/><path d="M0 112H107V118H0Z" fill="#e6f1f4"/>
      <path d="M46 78V60Q46 44 58 44Q68 44 68 54" stroke="#4f7fa8" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M14 112C20 92 36 80 53 80S86 92 92 112Z" fill="#7fb0d4"/><path d="M92 112C86 92 70 80 53 80C66 86 74 98 74 112Z" fill="#5a8cb4"/><path d="M26 112Q53 96 80 112Z" fill="#d6eaf4"/>${line('M28 100Q34 90 44 87', '#d6eaf4', 4)}${arrow(8, 98, -50, 12, '#e09d62', 6)}${arrow(98, 98, 50, 12, '#e09d62', 6)}
      <ellipse cx="148" cy="113" rx="34" ry="5" fill="#8cc3da"/>${at(148, 113, .56, toe)}${drop(122, 100, 3.500, 0, '#5f97b8')}${drop(184, 108, 3.500, 0, '#5f97b8')}${col(2, '#f0dcc0', '#c79a68')}<path d="M214 112H320V118H214Z" fill="#dcb887"/><path d="M106 0h3v184h-3zM213 0h3v184h-3z" fill="${WHITE}"/>
      ${line(range(230, 292, 4).map(x => `M${x} 90L${x - 3} 111`).join(''), '#7a5a3e', 1.600)}<path d="M226 92C224 78 244 68 262 70C284 70 298 60 320 50V74C308 80 300 86 296 94Z" fill="#b99a6e"/><path d="M226 92C226 88 226 86 228 84C250 90 290 82 320 64V74C308 80 300 86 296 94Z" fill="#94764e"/>${dots('#94764e', [[262, 77, 2.500], [282, 74, 2.500], [300, 67, 2.500]])}<path d="M227 88l-8 5 9 1z" fill="#5d4a35"/>
      ${tag(53, 20, 'きゅうばん')}${tag(160, 20, 'カエル')}${tag(267, 20, 'ヤモリ')}${tag(53, 150, 'くうきを ぬく')}${tag(160, 150, 'ぬれた えき')}${tag(267, 150, 'ほそい け', 262, 101)}${cap(208, 'くっつく しくみは 3しゅるい')}`);
  }

  const MOUTH = '<path d="M66 -64C56 -56 42 -53 28 -55C38 -47 50 -43 58 -44C63 -48 67 -56 66 -64Z" fill="#8e3b30"/>';
  add('fgs-tongue', '320 240', 'カエルの したは、ひとの まばたきの 5ばいの はやさで のびる', `${bg(240, '#f3dcae')}<path d="M0 0H320V60Q160 84 0 56Z" fill="#f8e8c8"/><path d="M0 128Q90 106 190 122T320 112V240H0Z" fill="#a9c07a"/><path d="M0 180Q160 164 320 180V240H0Z" fill="#8aa65e"/>${reed(18, 170, 60)}
    <path d="M150 178Q160 142 230 140Q306 142 312 182Q230 196 150 178Z" fill="#a39a8a"/><path d="M150 178Q230 172 312 182Q230 196 150 178Z" fill="#83796a"/>${shadow(236, 156, 58, 6, .2)}${at(236, 152, 1, side(AMA, { open: 1, mid: MOUTH }), 0, -1)}
    ${line('M192 99C160 98 126 90 92 74', '#d9868c', 9)}${line('M190 97C160 95 128 87 96 72', '#efb0b4', 3)}<ellipse cx="88" cy="72" rx="11" ry="9" transform="rotate(28 88 72)" fill="#d9868c"/>${fly(74, 63, 1.300)}${line('M150 78l-30 -10M158 112l-34 -8M176 84l-10 -3', '#e09d62', 3)}
    <circle cx="60" cy="152" r="36" fill="${WHITE}"/><circle cx="60" cy="152" r="32" fill="#c5dbe4"/><path d="M36 172Q60 158 84 172A32 32 0 0 1 36 172Z" fill="#c9634e"/><circle cx="60" cy="150" r="20" fill="#f3cfae"/><path d="M39.500 150C37 133 48 126 60 126S83 133 80.500 150C78 142 70 139 62 139.500C52 140 44 142 39.500 150Z" fill="#5a4334"/>${line('M49 151q3.500 3 7 0M64 151q3.500 3 7 0', INK, 2)}${line('M56 161q4 3 8 0', INK, 1.600)}${dots('#e3aab2', [[47, 157, 3], [73, 157, 3]])}
    ${tag(60, 196, 'ひとの まばたき')}${tag(128, 26, 'まばたきの 5ばい はやい', 140, 92, 13)}${cap(220, 'したは あっと いう まに のびる')}`);

  {
    // した（した）と むしの からだ（うえ）を おおきく みた ところ
    const bug = (y, x) => `<path d="M${x} 0H${x + 158}V${y}Q${x + 79} ${y + 14} ${x} ${y}Z" fill="#5c5348"/><path d="M${x} ${y - 12}Q${x + 79} ${y + 2} ${x + 158} ${y - 12}V${y}Q${x + 79} ${y + 14} ${x} ${y}Z" fill="#453d34"/>${line(range(x + 12, x + 150, 13).map(p => `M${p} ${y + 3}l${(p % 2 ? 3 : -2)} 22`).join(''), '#453d34', 4)}`;
    add('fgs-saliva', '320 236', 'カエルの つばは、えものに ぶつかると さらさらに なって すきまに ながれこみ、そのあと はちみつより ねばく なる', `${bg(236, '#a9c07a')}<rect x="0" width="158" height="186" fill="#cfe0c0"/><rect x="162" width="158" height="186" fill="#f3dcae"/>
      <path d="M0 78Q79 92 158 78V120H0Z" fill="#8cc3da"/>${bug(74, 0)}<path d="M0 108Q79 96 158 108V186H0Z" fill="#d9868c"/><path d="M0 150Q79 138 158 150V186H0Z" fill="#c26d75"/><path d="M0 108Q79 96 158 108V113Q79 101 0 113Z" fill="#cfe9f2"/>${[26, 78, 130].map(x => arrow(x + .5, 82, 0, 15, WHITE, 5)).join('')}
      ${bug(50, 162)}<path d="M162 140Q241 116 320 140V186H162Z" fill="#d9868c"/><path d="M162 164Q241 148 320 164V186H162Z" fill="#c26d75"/><path d="M162 52Q241 68 320 52V74C308 80 306 112 320 136V144Q241 122 162 144V136C178 112 176 82 166 78C186 74 196 84 194 104C194 118 206 124 214 122C222 110 216 86 208 80C228 78 240 78 254 80C246 92 246 112 256 122C268 124 276 118 276 100C276 84 290 76 306 76L320 74V52Z" fill="#dfa53a"/>${line('M184 84Q190 98 186 118M230 88Q226 104 230 116M288 84Q282 100 290 120', '#f6d98a', 4)}
      <path d="M158 0h4v186h-4z" fill="${WHITE}"/>${arrow(174, 94, 90, 18, '#c9634e', 9)}
      ${tag(79, 26, 'むしの からだ')}${tag(79, 128, 'した', null, null, 13)}${tag(241, 26, 'はちみつより ねばい', null, null, 12)}${tag(79, 170, 'ぶつかる：さらさら', null, null, 12)}${tag(241, 170, 'そのあと：ねばねば', null, null, 12)}${cap(212, 'つばが かわる')}`);
  }

  add('fgs-look', '320 250', 'いえの なかから まどガラスごしに、カエルの ゆびさきと おふろの きゅうばんフックを くらべて みる', `${bg(250, '#ecd9bf')}<rect y="222" width="320" height="28" fill="#c79a68"/><rect x="22" y="10" width="276" height="180" rx="5" fill="${WHITE}"/><rect x="32" y="20" width="256" height="158" fill="#3f5876"/><path d="M32 130Q120 110 288 134V178H32Z" fill="#35506a"/><path d="M60 20H92L44 178H32V112ZM214 20H224L176 178H166Z" fill="${WHITE}" opacity=".1"/>${[[52, 40], [170, 40], [184, 88], [50, 124], [274, 44], [270, 150], [176, 140]].map(([x, y]) => drop(x, y, 4, 0, '#8fb8d0')).join('')}
    ${at(116, 91, .7, cling(1), -8)}
    ${shadow(234, 96, 30, 28, .2)}<circle cx="230" cy="90" r="29" fill="#8fc0dc"/><path d="M259 90A29 29 0 0 1 206 106Q240 112 252 72Q259 80 259 90Z" fill="#6a9cc0"/><circle cx="230" cy="90" r="17" fill="#b9dbea"/><circle cx="230" cy="90" r="9" fill="#4f7fa8"/>${line('M230 92V118Q230 128 239 128Q247 128 247 119', '#4f7fa8', 6)}${line('M210 78Q216 68 228 66', '#e2f1f7', 4)}
    <rect x="14" y="186" width="292" height="12" rx="3" fill="#b98d5f"/><rect x="14" y="194" width="292" height="4" fill="#94703f"/><path d="M262 250C262 226 268 208 286 208S310 226 310 250Z" fill="#e09d62"/><path d="M298 212C306 220 310 234 310 250H296C300 236 300 222 298 212Z" fill="#c5824a"/><circle cx="267" cy="186" r="4" fill="#f3cfae"/><circle cx="305" cy="186" r="4" fill="#f3cfae"/><path d="M280 198H292V210Q286 214 280 210Z" fill="#e6bd98"/><path d="M267 184C265 166 274 158 286 158S307 166 305 184C304 198 296 204 286 204S268 198 267 184Z" fill="#5a4334"/>${line('M274 174Q278 165 288 164', '#7b6050', 3)}
    ${tag(224, 36, 'カエルの ゆび', 164.500, 33.300, 12)}${tag(243, 146, 'きゅうばん', 219, 108, 12)}${cap(226, 'ガラスごしに くらべよう')}`);

  // ========== かがくの れきし ==========
  const table = (y, h, c = '#b98d5f', t = '#d2ab7c', b = '#94703f') => `<rect y="${y}" width="320" height="${h - y}" fill="${c}"/><rect y="${y}" width="320" height="8" fill="${t}"/><rect y="${y + 8}" width="320" height="4" fill="${b}" opacity=".5"/>`;
  const win = (x, y, w, h, c = '#bcdce6') => `<rect x="${x - 5}" y="${y - 5}" width="${w + 10}" height="${h + 10}" rx="3" fill="${WHITE}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><path d="M${x + w / 2 - 2} ${y}h4v${h}h-4zM${x} ${y + h / 2 - 2}h${w}v4h-${w}z" fill="${WHITE}"/>`;
  const books = (x, y) => `<path d="M${x} ${y}v-28h9v28zM${x + 24} ${y}v-25h9v25z" fill="#6a98bd"/><path d="M${x + 10} ${y}v-33h12v33z" fill="#b5533f"/><path d="M${x + 34} ${y}v-30h7v30z" fill="#d9ad45"/><path d="M${x - 6} ${y}h54v6h-54z" fill="#94703f"/>`;
  const mouse = (x, y, s, f = 1) => at(x, y, s, `${line('M-26 -6C-44 -2 -46 -20 -58 -14', '#d8a5a0', 3)}<path d="M-30 0C-34 -22 -14 -32 6 -28C22 -26 38 -16 42 -8C40 0 20 1 -30 0Z" fill="#b9b2aa"/><path d="M-30 0C-31 -6 -31 -10 -28 -15C-14 -4 14 -4 42 -8C40 0 20 1 -30 0Z" fill="#978f87"/><circle cx="14" cy="-29" r="9" fill="#a79f97"/><circle cx="15" cy="-28" r="6" fill="#e3b5b0"/><circle cx="29" cy="-16" r="2.400" fill="${INK}"/><circle cx="42" cy="-9" r="2.400" fill="#d8857f"/>${line('M-16 0h9M12 0h9', '#e3b5b0', 4)}${line('M36 -7l-4 7M35 -9l-9 5', '#ddd7cf', 1)}`, 0, f);

  add('fgh-1661', '320 244', '1661ねん、マルピーギが カエルの はいで、どうみゃくと じょうみゃくが つながって いる ところを みた', `${bg(244, '#d9c4a0')}<path d="M0 0H320V40Q160 60 0 36Z" fill="#e6d5b4"/>${win(16, 48, 44, 60)}${table(184, 244)}
    ${person(58, 214, 2.500, { top: '#5b4a5f', hair: '#6b4c36', long: true, legs: false, arm: '<path d="M-6 -21L-8.600 -13.500M6 -21L15 -17" stroke="#5b4a5f" stroke-width="3.800" stroke-linecap="round"/><circle cx="17" cy="-16.500" r="2" fill="#f3cfae"/>' })}<path d="M47 158L58 153L69 158L63 172L58 164L53 172Z" fill="${WHITE}"/><path d="M0 184H130V192H0Z" fill="#d2ab7c"/><path d="M0 192H130V244H0Z" fill="#b98d5f"/><path d="M0 192H130V196H0Z" fill="#94703f" opacity=".5"/>
    ${shadow(120, 188, 24, 3, .25)}<path d="M98 184H140V190H98Z" fill="#7a5a3e"/><path d="M116 150H121V186H116Z" fill="#94703f"/><g transform="rotate(20 116 142)"><rect x="108" y="116" width="16" height="50" rx="3" fill="#c79a3e"/><rect x="118" y="116" width="6" height="50" rx="2" fill="#a37a2a"/><rect x="105" y="110" width="22" height="9" rx="3" fill="#7a5a3e"/><rect x="112" y="166" width="8" height="9" fill="#7a5a3e"/></g><path d="M102 180h18v4h-18z" fill="#cfe6ee"/>
    <path d="M110 180L150 146L160 40Z" fill="${WHITE}" opacity=".45"/><clipPath id="f-fgh-1661-x"><circle cx="222" cy="98" r="78"/></clipPath><g clip-path="url(#f-fgh-1661-x)"><path d="M140 16H304V180H140Z" fill="#efc4c0"/><g fill="#e3aca9"><circle cx="190" cy="98" r="15"/><circle cx="226" cy="98" r="15"/><circle cx="260" cy="98" r="15"/></g>
    ${line('M149 72Q200 50 288 62', '#c9634e', 12)}${line('M150 124Q210 150 291 132', '#5a86b0', 12)}${line('M172 66Q166 100 174 130M194 61Q216 82 206 112T214 136M172 92Q196 88 208 104M232 58Q250 84 240 108T246 136M266 60Q274 92 266 134M246 92Q258 88 270 96', '#8f6f9f', 3.500)}${line('M156 66Q200 47 284 58', '#e08a76', 3)}${line('M160 124Q210 143 280 132', '#8fb4d4', 3)}</g><circle cx="222" cy="98" r="78" fill="none" stroke="${WHITE}" stroke-width="5"/>
    ${yr('1661ねん')}${tag(254, 34, 'どうみゃく', 246, 57.500, 13)}${tag(252, 162, 'じょうみゃく', 240, 138, 13)}${cap(222, 'はいの なかで つながって いた')}`);

  {
    const [a, b, d, p] = AMA, hl = `${line('M-22 -9L-52 -16L-86 -12', b, 9)}${line('M-86 -12L-102 -22M-86 -12L-105 -16M-86 -12L-106 -9M-86 -12L-104 -3M-86 -12L-98 1', b, 3)}${dots(p, [[-102, -22, 2.600], [-105, -16, 2.600], [-106, -9, 2.600], [-104, -3, 2.600], [-98, 1, 2.600]])}`, fl = `${line('M16 -12L18 -30L32 -36', b, 7)}${line('M32 -36l9 -4M32 -36l10 1M32 -36l4 -9M32 -36l-3 -8', b, 2.600)}`;
    const bent = `${line('M-22 9L-44 28L-60 12L-76 34', b, 9)}${line('M-76 34L-92 32M-76 34L-90 40M-76 34L-84 47M-76 34L-76 50M-76 34L-68 47', b, 3)}${dots(p, [[-92, 32, 2.600], [-90, 40, 2.600], [-84, 47, 2.600], [-76, 50, 2.600], [-68, 47, 2.600]])}`;
    const body = `${hl}${bent}${fl}<g transform="scale(1 -1)">${fl}</g><path d="M44 0C42 -14 28 -20 10 -18C-12 -18 -32 -14 -34 0S-12 18 10 18C28 20 42 14 44 0Z" fill="${a}"/><path d="M44 0C42 14 28 20 10 18C-12 18 -32 14 -34 0C-20 8 24 10 44 0Z" fill="${b}"/>${line('M-24 -8Q-8 -12 12 -11', '#a5cf9a', 3)}${dots(d, [[-10, 3, 3], [4, -3, 2.500]])}${dots(a, [[27, -13, 7], [27, 13, 7]])}${dots('#f2cf6b', [[28, -14, 5], [28, 14, 5]])}${dots(INK, [[29, -14, 3.200], [29, 14, 3.200]])}`;
    const handy = (x, y, r, c, f) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${f} 1)"><rect x="-3" y="-64" width="6" height="66" rx="3" fill="${c}"/><rect x="0" y="-64" width="3" height="66" rx="1.500" fill="#2a2924" opacity=".18"/><path d="M-11 6Q-14 -8 -4 -12L8 -12Q13 -4 11 8L9 22H-9Z" fill="#f3cfae"/><path d="M-11 -5H9M-11 1H9" stroke="#dcae8a" stroke-width="1.500"/><path d="M-13 18H13L14 30H-14Z" fill="${WHITE}"/><path d="M-16 28H16L22 110H-22Z" fill="#5a6b8c"/><path d="M6 28H16L22 110H8Z" fill="#46556f"/>${dots('#e5c274', [[-8, 38, 2.500], [-8, 48, 2.500]])}</g>`;
    add('fgh-galvani', '320 240', '1780ねんだい、ガルヴァーニの じっけんで カエルの あしが ぴくっと うごいた', `${bg(240, '#b98d5f')}<path d="M0 56H320M0 116H320M0 176H320" stroke="#a87c50" stroke-width="3"/><path d="M0 59h320v2H0zM0 119h320v2H0z" fill="#c9a070"/>
      <rect x="67" y="47" width="200" height="106" rx="6" fill="#2a2924" opacity=".18"/><rect x="62" y="42" width="200" height="106" rx="6" fill="#efe4cc"/><path d="M62 140H262V142Q262 148 256 148H68Q62 148 62 142Z" fill="#d2c3a2"/>
      <g transform="translate(192 98) scale(1.050)"><g transform="translate(3 5)" opacity=".13"><ellipse cx="4" rx="40" ry="20" fill="#2a2924"/></g>${body}</g>
      <path d="M118 74l3 7 7 -2 -3 6 6 4 -7 1 0 7 -5 -5 -5 5 0 -7 -7 -1 6 -4 -3 -6 7 2z" fill="#e5b844" transform="translate(16 2)"/>${line('M86 66q-12 -2 -18 6M80 58q-14 -4 -26 8M88 106q-8 4 -16 0', '#c9634e', 3)}
      ${handy(114, 158, 12, '#d08a4e', 1)}${handy(180, 164, -30, '#9aa8b2', 1)}
      <g transform="translate(286 86) rotate(8)"><rect x="-22" y="-28" width="46" height="60" rx="2" fill="#8a5a3c"/><rect x="-22" y="-28" width="42" height="56" rx="1" fill="${WHITE}"/>${line('M-15 -18H12M-15 -9H12M-15 0H6M-15 9H12M-15 18H2', '#a99e88', 2)}</g>
      ${yr('1780ねんだい', 56).replace('x="14"', 'x="8"').replace('width="84"', 'width="96"')}${tag(142, 25, 'ぴくっ', 118, 80, 13)}${cap(218, '「どうぶつでんき」と よんだ')}`);
  }

  {
    const n = 6, y0 = 48, H = 23, layer = i => { const y = y0 + i * H, dk = (yy, h, c, e) => `<path d="M124 ${yy}V${yy + h}Q160 ${yy + h + 9} 196 ${yy + h}V${yy}Z" fill="${c}"/><path d="M178 ${yy + 3.400}V${yy + h + 3.400}Q188 ${yy + h + 2.200} 196 ${yy + h}V${yy}Z" fill="${e}"/>`; return dk(y + 16, 7, '#8fc0d8', '#6a9cba') + dk(y + 8, 8, '#b3bec6', '#8a98a3') + dk(y, 8, '#d08a4e', '#a9683a'); };
    add('fgh-volta', '320 248', 'ボルタは 2しゅるいの きんぞくから でんきが うまれると かんがえ、どうと あえんと ぬれた ぬのを つみかさねた でんたいを つくった', `${bg(248, '#cdd8d2')}<path d="M0 0H320V44Q160 62 0 40Z" fill="#dae3dc"/>${win(252, 40, 48, 60)}${table(188, 248)}
      ${person(50, 218, 2.700, { top: '#6b4c5f', hair: '#8d8378', legs: false, arm: '<path d="M-6 -21L-8.600 -13.500M6 -21L16 -20" stroke="#6b4c5f" stroke-width="3.800" stroke-linecap="round"/><circle cx="18.500" cy="-20" r="2" fill="#f3cfae"/>' })}<path d="M39 155L50 151L61 155L55 170L50 162L45 170Z" fill="${WHITE}"/><path d="M0 188H110V196H0Z" fill="#d2ab7c"/><path d="M0 196H110V248H0Z" fill="#b98d5f"/><path d="M0 196H110V200H0Z" fill="#94703f" opacity=".5"/>
      ${shadow(160, 200, 58, 7, .25)}<path d="M112 188H208V198Q160 208 112 198Z" fill="#7a5a3e"/><ellipse cx="160" cy="188" rx="48" ry="7" fill="#94703f"/><path d="M116 34h6v156h-6zM198 34h6v156h-6z" fill="#e2eef0"/><path d="M120 34h2v156h-2zM202 34h2v156h-2z" fill="#a9c4cc"/>
      ${Array.from({ length: n }, (_, i) => layer(n - 1 - i)).join('')}<ellipse cx="160" cy="${y0}" rx="36" ry="7" fill="#e5a76c"/><rect x="108" y="28" width="104" height="9" rx="4" fill="#94703f"/>${dots('#8fc0d8', [[130, 194, 3], [186, 196, 3.500]])}
      ${yr('1799ねん')}${tag(246, 128, 'どう', 184, 124.500, 13)}${tag(254, 152, 'あえん', 184, 132.500, 13)}${tag(262, 176, 'ぬれた ぬの', 184, 140.500, 13)}${cap(226, 'でんちの もとに なった')}`);
  }

  {
    const box = (x, w) => `<path d="M${x} 82H${x + w}V150H${x}Z" fill="#d8ebee"/><path d="M${x} 142H${x + w}V150H${x}Z" fill="#a9c07a"/>`, lid = (x, w) => `<path d="M${x + 6} 88H${x + 14}L${x + 8} 132H${x + 5}Z" fill="${WHITE}" opacity=".6"/><path d="M${x - 2} 76H${x + w + 2}V83H${x - 2}Z" fill="#5d6c75"/>`;
    add('fgh-krogh', '320 244', '1929ねん、クローは しらべる もんだいに ぴったりの どうぶつを えらぶと よいと かいた。カエル、ネズミ、ハエ', `${bg(244, '#dfd3c2')}<path d="M0 0H320V34Q160 52 0 30Z" fill="#e9dfd0"/><path d="M98 150H320V160H98Z" fill="#b98d5f"/><path d="M98 158H320V163H98Z" fill="#94703f"/>${table(200, 244)}
      ${box(104, 74)}${box(184, 70)}${box(260, 52)}${at(140, 145, .52, side(AMA))}${mouse(222, 146, .62)}${fly(286, 118, 1.350)}${line('M268 106q6 -12 14 -4', '#8fa3ad', 1.800, ' stroke-dasharray="2 4"')}${lid(104, 74)}${lid(184, 70)}${lid(260, 52)}
      ${shadow(48, 204, 34, 4, .2)}${person(46, 236, 2.600, { top: '#4f5b6b', hair: '#8b7a68', legs: false, arm: '<path d="M-6 -21L-8.600 -13.500M6 -21L13 -17L8 -23.500" stroke="#4f5b6b" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="7" cy="-25" r="2" fill="#f3cfae"/>' })}<path d="M41 174L46 171L51 174L48 192H44Z" fill="${WHITE}"/><path d="M45 176h2.500l1.500 14 -2.500 3 -2.500 -3z" fill="#b5533f"/><path d="M0 206H92V244H0Z" fill="#b98d5f"/><path d="M0 200H92V208H0Z" fill="#d2ab7c"/><path d="M0 208H92V212H0Z" fill="#94703f" opacity=".5"/>
      <path d="M46 52Q46 40 60 40H78Q92 40 92 54T78 68H66L56 80L58 67Q46 64 46 52Z" fill="${WHITE}"/><g class="lb">${T(69, 61, 'どれ？', 12)}</g><path d="M112 192L176 188L178 200H110Z" fill="${WHITE}"/><path d="M118 196h50" stroke="#a99e88" stroke-width="2"/><path d="M170 192L194 176" stroke="#c9634e" stroke-width="4" stroke-linecap="round"/>
      ${yr('1929ねん')}${tag(141, 58, 'カエル', null, null, 13)}${tag(219, 58, 'ネズミ', null, null, 13)}${tag(286, 58, 'ハエ', null, null, 13)}${cap(224, 'もんだいに ぴったりの どうぶつ')}`);
  }

  const coat = '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L8.600 -13.500" stroke="#eef1ee" stroke-width="3.800" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>';
  const doc = (x, y, s, hair, tie, extra = '') => `${person(x, y, s, { top: '#eef1ee', hair, arm: coat, bottom: '#5b6470' })}<g transform="translate(${x} ${y}) scale(${s})"><path d="M-2.500 -23.500H2.500L0 -15Z" fill="#a9c6d2"/><path d="M-.9 -23H.9L1.300 -17L0 -15.500L-1.300 -17Z" fill="${tie}"/><path d="M0 -15V-12" stroke="#c9d2d0" stroke-width=".8"/>${extra}</g>`;
  const glasses = `<path d="M-5.300 -30.400a2.300 2.300 0 1 0 4.600 0a2.300 2.300 0 1 0 -4.600 0M.7 -30.400a2.300 2.300 0 1 0 4.600 0a2.300 2.300 0 1 0 -4.600 0M-.7 -30.400H.7" stroke="#5d6c75" stroke-width=".7" fill="none"/>`;
  const flask = (x, y, c, s = 1) => at(x, y, s, `<path d="M-14 0L-5 -20V-32H5V-20L14 0Q14 3 10 3H-10Q-14 3 -14 0Z" fill="#e6f1f2" opacity=".9"/><path d="M-11 -6H11L14 0Q14 3 10 3H-10Q-14 3 -14 0Z" fill="${c}"/><rect x="-7" y="-35" width="14" height="4" rx="2" fill="#b9cdd0"/>`);

  add('fgh-1927', '320 246', '1927ねん、アシュハイムと ツォンデクは、おしっこを こどもの ネズミに ちゅうしゃして にんしんを みわける ほうほうを はっぴょうした', `${bg(246, '#cfdcd4')}<path d="M0 0H320V36Q160 54 0 32Z" fill="#dce6de"/><rect x="198" y="34" width="106" height="66" rx="4" fill="#5b7a6c"/><rect x="198" y="34" width="106" height="66" rx="4" fill="none" stroke="#b98d5f" stroke-width="5"/>${at(250, 84, .72, '<path d="M-30 0C-34 -22 -14 -32 6 -28C22 -26 38 -16 42 -8C40 0 20 1 -30 0Z" fill="none" stroke="#e6efe6" stroke-width="3"/><circle cx="14" cy="-29" r="8" fill="none" stroke="#e6efe6" stroke-width="3"/>')}
    ${doc(66, 196, 2.700, '#6b5a4a', '#4f6f8c', glasses)}${doc(142, 196, 2.700, '#4a3b30', '#a84c39')}${table(164, 246)}
    ${shadow(256, 180, 46, 5, .25)}${mouse(256, 178, 1)}${shadow(104, 184, 22, 4, .25)}<g transform="translate(38 0)"><path d="M48 146H84V178Q84 184 78 184H54Q48 184 48 178Z" fill="#e6f1f2"/><path d="M48 160H84V178Q84 184 78 184H54Q48 184 48 178Z" fill="#ecc659"/><path d="M76 160H84V178Q84 184 78 184H74Q76 180 76 160Z" fill="#cfa53a"/><rect x="45" y="142" width="42" height="6" rx="3" fill="#b9cdd0"/></g>
    <g transform="translate(166 178) rotate(-6)"><rect x="-22" y="-5" width="34" height="11" rx="2" fill="#e6f1f2"/><rect x="-6" y="-3" width="17" height="7" fill="#ecc659"/><path d="M12 0H30" stroke="#8494a0" stroke-width="1.800"/><path d="M-22 0H-34M-34 -5V6" stroke="#8494a0" stroke-width="3" stroke-linecap="round"/></g>
    ${yr('1927ねん')}${tag(104, 200, 'おしっこ', 104, 172)}${tag(250, 200, 'こどもの ネズミ', 256, 168)}${cap(228, 'はじめは ネズミで しらべた', 13)}`);

  {
    const rab = '<path d="M-6 -52C-16 -78 -10 -92 -4 -90C2 -88 4 -70 2 -54ZM6 -52C8 -78 20 -90 24 -86C28 -80 20 -62 14 -50Z" fill="#d9c6ae"/><path d="M-4 -56C-10 -76 -7 -84 -4 -84C0 -82 1 -68 0 -56ZM9 -54C12 -74 19 -82 21 -80C22 -76 16 -62 12 -52Z" fill="#e3b5b0"/><path d="M-46 0C-54 -30 -30 -44 -8 -40C10 -36 18 -18 14 0Z" fill="#d9c6ae"/><path d="M-46 0C-49 -10 -48 -18 -44 -25C-30 -8 0 -8 15 -12C16 -8 15 -4 14 0Z" fill="#b8a287"/><circle cx="-47" cy="-10" r="8" fill="#f5eee2"/><path d="M-14 -40C-12 -58 14 -62 26 -46C32 -36 24 -26 10 -26C-4 -26 -14 -30 -14 -40Z" fill="#e6d6c0"/><circle cx="13" cy="-44" r="3" fill="#3a3833"/><circle cx="28" cy="-39" r="2.400" fill="#d8857f"/><path d="M2 -2H20M-34 -2H-14" stroke="#e6d6c0" stroke-width="7" stroke-linecap="round"/>';
    const pg = (x, y, r) => `<rect x="${x}" y="${y}" width="62" height="58" rx="3" fill="${WHITE}" transform="rotate(${r} ${x + 31} ${y})"/>`;
    add('fgh-1930s', '320 240', '1930ねんだいには、ウサギや カエルに たまごを うませる けんさが できた。でも おかねと じかんが かかり、なんにちも まった', `${bg(240, '#e3d6c4')}<path d="M0 0H320V34Q160 52 0 30Z" fill="#ecE2d4"/>${table(170, 240)}
      <rect x="242" y="34" width="66" height="62" rx="3" fill="#2a2924" opacity=".14"/>${pg(240, 34, 6)}${pg(240, 34, 3)}<rect x="240" y="32" width="62" height="58" rx="3" fill="${WHITE}"/><path d="M240 32h62v13h-62z" fill="#c9634e"/>${line(range(0, 3, 1).map(j => range(0, 4, 1).map(i => `M${249 + i * 11} ${53 + j * 9.500}h0`).join('')).join(''), '#c4b9a4', 5)}${line('M246 50l6 6M252 50l-6 6M257 50l6 6M263 50l-6 6M268 50l6 6M274 50l-6 6M279 50l6 6M285 50l-6 6', '#c9634e', 2)}
      ${shadow(62, 182, 48, 5, .22)}${at(66, 180, 1, rab)}
      ${shadow(170, 184, 56, 5, .22)}<path d="M118 108H222V182H118Z" fill="#d5eaf0"/><path d="M118 158H222V182H118Z" fill="#8fc4d8"/>${at(158, 172, .6, side(AMA))}${dots('#f3ecd2', [[198, 172, 5], [206, 175, 5], [213, 170, 5], [204, 166, 5]])}${dots('#4a4238', [[198, 172, 2.300], [206, 175, 2.300], [213, 170, 2.300], [204, 166, 2.300]])}<path d="M118 160H222V166H118Z" fill="${WHITE}" opacity=".35"/><path d="M124 114h7l-5 50h-4z" fill="${WHITE}" opacity=".6"/><path d="M115 104H225V110H115Z" fill="#5d6c75"/>
      ${shadow(272, 182, 34, 5, .22)}${[0, 1, 2, 3].map(i => `<path d="M244 ${174 - i * 7}v5a14 4.500 0 0 0 28 0v-5z" fill="#c99a35"/><ellipse cx="258" cy="${174 - i * 7}" rx="14" ry="4.500" fill="#ecc659"/>`).join('')}${[0, 1].map(i => `<path d="M276 ${178 - i * 7}v5a14 4.500 0 0 0 28 0v-5z" fill="#c99a35"/><ellipse cx="290" cy="${178 - i * 7}" rx="14" ry="4.500" fill="#ecc659"/>`).join('')}
      ${yr('1930ねんだい', 56).replace('x="14"', 'x="8"').replace('width="84"', 'width="96"')}${tag(270, 110, 'なんにちも', null, null, 13)}${tag(58, 68, 'ウサギ', null, null, 13)}${tag(170, 90, 'カエル', null, null, 13)}${tag(212, 197, 'たまご', 205, 172, 12)}${tag(274, 197, 'おかね', null, null, 12)}${cap(222, 'たかくて おそい けんさ')}`);
  }

  {
    const tube = (x, c, d) => `<path d="M${x - 8} 102H${x + 8}V160A8 8 0 0 1 ${x - 8} 160Z" fill="#e6f3f4"/><path d="M${x - 8} 128H${x + 8}V160A8 8 0 0 1 ${x - 8} 160Z" fill="${c}"/><path d="M${x + 3} 128H${x + 8}V160A8 8 0 0 1 ${x + 1} 167.500Z" fill="${d}"/><rect x="${x - 10}" y="99" width="20" height="5" rx="2.500" fill="#b9cdd0"/>`;
    add('fgh-1960', '320 240', '1960ねん、ワイドと ゲムツェルが どうぶつを つかわない けんさを つくった。はやくて やすい', `${bg(240, '#d3e0e4')}<path d="M0 0H320V34Q160 52 0 30Z" fill="#dfe9eb"/><rect x="224" y="46" width="88" height="98" rx="3" fill="${WHITE}"/><rect x="230" y="52" width="76" height="86" fill="#bfe0e8"/><path d="M230 104Q264 92 306 104V138H230Z" fill="#9dc088"/><path d="M230 122Q264 116 306 124V138H230Z" fill="#84ae72"/>${cloud(256, 70, .6)}${at(268, 131, .5, side(AMA), 0, 1)}<path d="M218 142H318V150H218Z" fill="#e9efec"/>
      ${doc(44, 204, 2.500, '#8b6f4e', '#4f7fa8')}${doc(104, 204, 2.500, '#4a3b30', '#5f8a5e', glasses)}${table(172, 240, '#8fa9b2', '#c5d6da', '#6d8791')}
      ${shadow(180, 178, 46, 4, .25)}${tube(152, '#7fb0d4', '#5a8cb4')}${tube(180, '#e3a0ab', '#c67c88')}${tube(208, '#ecc659', '#cfa53a')}<path d="M136 118H224V126H136ZM136 170H224V178H136Z" fill="#b98d5f"/><path d="M136 118h6v60h-6zM218 118h6v60h-6z" fill="#94703f"/>${dots(WHITE, [[178, 140, 2.200], [183, 149, 1.800], [177, 155, 1.600], [150, 146, 1.800], [206, 144, 1.800]])}
      ${yr('1960ねん')}${tag(156, 78, 'ぶっしつの はんのう', 180, 134, 11.500)}${tag(262, 188, 'はやくて やすい', null, null, 12)}${cap(218, 'どうぶつの いらない けんさへ')}`);
  }

  add('fgh-1962', '320 250', '1962ねん、ガードンは カエルの じゅせいらんの かくを とりのぞき、オタマジャクシの ちょうの さいぼうの かくを いれた。たまごは そだって カエルに なった', `${bg(250, '#c3dcd9')}<path d="M0 0H320V38Q160 58 0 34Z" fill="#d3e6e2"/>${table(182, 250)}
    ${shadow(62, 186, 50, 5, .22)}<path d="M8 96H116V180Q116 186 110 186H14Q8 186 8 180Z" fill="#d9edf0"/><path d="M8 108H116V180Q116 186 110 186H14Q8 186 8 180Z" fill="#8fc4d0"/><path d="M8 108H116V113H8Z" fill="#c9e6ea"/>${at(84, 146, .85, tad(44))}<ellipse cx="80" cy="153" rx="13" ry="8.500" fill="#cfc3a2"/>${line('M81 152q3 -3 5 0t-4 5 -9 -3 4 -9 12 3 -2 11', '#a8805a', 2.200)}${dots('#c9634e', [[75, 156, 3.200]])}<rect x="5" y="92" width="114" height="6" rx="3" fill="#b9d2d6"/>
    ${shadow(166, 186, 36, 5, .22)}<path d="M130 172Q166 198 202 172V178Q194 188 166 188T130 178Z" fill="#b9d2d6"/><circle cx="166" cy="144" r="33" fill="#efe6c8" opacity=".6"/><circle cx="166" cy="144" r="28" fill="#e8cf8c"/><path d="M194 144A28 28 0 0 1 142 158Q182 166 184 122Q194 132 194 144Z" fill="#cfb068"/><path d="M142 130A28 28 0 0 1 178 119Q160 122 152 138Z" fill="#f6e6b4"/><circle cx="160" cy="138" r="9" fill="#c9634e"/><circle cx="158" cy="135.500" r="3" fill="#e59a85"/>
    ${line('M182 124L194 98', '#8f83a0', 2.500, ' stroke-dasharray="3 4"')}<circle cx="197" cy="89" r="8" fill="#a59bb5" opacity=".9"/>${line('M76 156C80 64 122 68 146 116', '#e09d62', 5)}${arrow(150, 125, 154, 6, '#e09d62', 9)}${arrow(220, 146, 90, 12, '#e09d62', 9)}
    ${shadow(266, 186, 40, 5, .22)}${at(263, 183, .72, side(AMA))}
    ${yr('1962ねん')}${tag(52, 68, 'ちょうの かく', 75, 156)}${tag(222, 64, 'もとの かくは とる', 197, 87, 11.500)}${tag(166, 202, 'たまご', null, null, 13)}${tag(266, 202, 'カエルに', null, null, 13)}${tag(62, 202, 'オタマジャクシ', null, null, 12)}${cap(230, 'ちょうの さいぼうから カエル')}`);

  {
    const medal = (x, y, s) => at(x, y, s, `<path d="M-14 -40L-5 -14H5L-4 -40ZM14 -40L5 -14H-5L4 -40Z" fill="#5f8cc4"/><circle r="17" fill="#c99a35"/><circle cx="-1" cy="-1" r="15" fill="#ecc659"/><circle cx="-1" cy="-1" r="11" fill="#e0b545"/><path d="M0 -8l2.400 5 5.600 .6 -4.200 3.800 1.200 5.600 -5 -2.800 -5 2.800 1.200 -5.600 -4.200 -3.800 5.600 -.6z" fill="#f6dd8c"/><path d="M-13 -5Q-11 -11 -5 -13" stroke="#fff0b8" stroke-width="2" fill="none" stroke-linecap="round"/>`);
    const suit = (x, hair, extra) => `${shadow(x, 197, 30, 5, .28)}${person(x, 196, 3, { top: '#2f3640', bottom: '#2f3640', hair })}<g transform="translate(${x} 196) scale(3)"><path d="M-3 -23.800H3L0 -14Z" fill="${WHITE}"/><path d="M-2.600 -22.500L0 -21.300L2.600 -22.500V-19.500L0 -20.700L-2.600 -19.500Z" fill="#e6e9ea"/>${extra}</g>`;
    add('fgh-2012', '320 250', '2012ねん、ガードンと やまなかしんやが ノーベルしょうを うけた。カエルの じっけんから 50ねんご', `${bg(250, '#4a6c94')}<path d="M0 0H40Q34 100 48 186H0ZM320 0H280Q286 100 272 186H320Z" fill="#a84c39"/><path d="M14 0Q12 100 22 186M28 0Q24 100 36 186M306 0Q308 100 298 186M292 0Q296 100 284 186" stroke="#8c3b2c" stroke-width="4" fill="none"/><path d="M110 0H210L262 186H58Z" fill="#6f92b8" opacity=".55"/><path d="M0 180H320V250H0Z" fill="#c9a26c"/><path d="M0 180H320V186H0Z" fill="#e0bf8c"/>
      ${suit(92, '#cdb98f', '')}${suit(228, '#33302c', glasses)}${medal(160, 88, 1.350)}
      <path d="M132 164H188V204H132Z" fill="#e9dcc2"/><path d="M178 164H188V204H178Z" fill="#cbb993"/><path d="M128 158H192V166H128Z" fill="${WHITE}"/>${at(158, 157, .4, side(AMA))}
      ${yr('2012ねん')}${tag(82, 208, 'ガードン', null, null, 12)}${tag(238, 208, 'やまなかしんや', null, null, 12)}${cap(234, '50ねんごの ノーベルしょう', 13)}`);
  }
})();
