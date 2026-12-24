// 場面の図 food77：たまご（みてみよう・れきし・ことば）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const RED = '#b8503c';
  const EG = 'M0 -40C9 -40 15 -25 15 -15C15 -5 8 0 0 0S-15 -5 -15 -15C-15 -25 -9 -40 0 -40Z';
  const egg = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="${EG}" fill="#e9c9a4"/><path d="M3 -39.500C10 -37 15 -24 15 -15C15 -5 8 0 0 0C-4 0 -8 -1 -10.500 -3C6 -3 12 -18 3 -39.500Z" fill="#d1a77c"/><ellipse cx="-6" cy="-27" rx="3" ry="6" transform="rotate(18 -6 -27)" fill="#f6e2c8"/></g>`;
  const HEN = `<path d="M-4 -10V0M7 -10V0M-8 0H1M3 0H12" stroke="#d99a4a" stroke-width="2.600" stroke-linecap="round"/><path d="M-33 -49C-29 -34 -16 -33 -5 -36C4 -39 6 -50 7 -57H23C23 -45 27 -31 20 -19C12 -6 -10 -5 -18 -15C-27 -24 -36 -36 -33 -49Z" fill="#dfae7c"/><path d="M23 -52C23 -45 27 -31 20 -19C12 -6 -10 -5 -18 -15C2 -10 18 -20 16 -48Z" fill="#c48f5e"/><path d="M-33 -49C-30 -38 -23 -34 -14 -34L-20 -24C-28 -30 -35 -40 -33 -49Z" fill="#a9744a"/><circle cx="15" cy="-56" r="8.500" fill="#e8bd90"/><path d="M-13 -28Q0 -36 10 -25Q0 -11 -13 -28Z" fill="#b27d50"/><path d="M9 -63C8 -69 13 -70 15 -66C17 -70 22 -68 20 -63Z" fill="#d2563f"/><path d="M23 -58L30 -55L23 -52Z" fill="#e5b844"/><path d="M21 -51Q25 -46 21 -44Q18 -47 21 -51Z" fill="#d2563f"/><circle cx="18" cy="-57" r="1.600" fill="${INK}"/><circle cx="14" cy="-53" r="1.900" fill="#e59a7c"/>`;
  const COCK = `<path d="M-3 -10V0M7 -10V0M-7 0H3M4 0H12" stroke="#d9a04a" stroke-width="2.600" stroke-linecap="round"/><path d="M-16 -22C-34 -22 -42 -38 -34 -54C-28 -62 -20 -60 -18 -54C-24 -50 -22 -38 -8 -34Z" fill="#2f6655"/><path d="M-16 -24C-28 -28 -32 -40 -26 -50C-22 -54 -17 -52 -16 -48C-20 -44 -16 -36 -6 -34Z" fill="#4f8f78"/><path d="M-20 -30C-16 -38 -4 -34 4 -42L10 -54H24C24 -40 26 -28 20 -18C12 -6 -8 -4 -16 -16Z" fill="#b5603a"/><path d="M24 -46C24 -34 26 -26 20 -18C12 -6 -8 -4 -16 -16C2 -10 16 -18 14 -46Z" fill="#93482a"/><path d="M8 -46C8 -62 24 -64 26 -54C27 -46 22 -38 22 -32C14 -28 4 -34 2 -40Z" fill="#e0a04f"/><path d="M-10 -26Q2 -34 10 -24Q2 -12 -10 -26Z" fill="#6b3524"/><path d="M10 -58C6 -66 11 -70 14 -65C15 -73 21 -72 21 -65C25 -70 29 -65 26 -58Z" fill="#d2563f"/><path d="M27 -54L35 -51L27 -48Z" fill="#e5b844"/><path d="M26 -48Q31 -42 26 -39Q22 -42 24 -48Z" fill="#d2563f"/><circle cx="21" cy="-54" r="1.700" fill="${INK}"/>`;
  const at = (x, y, s, art, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})">${art}</g>`;
  const hen = (x, y, s, f) => shadow(x, y, 24 * s, 4 * s) + at(x, y, s, HEN, f);
  const cock = (x, y, s, f) => shadow(x, y, 26 * s, 4 * s) + at(x, y, s, COCK, f);
  const use = (id, x, y, s, f = 1) => `<use href="#${id}" transform="translate(${x} ${y}) scale(${s * f} ${s})"/>`;
  const chick = (x, y, s) => at(x, y, s, `<path d="M-5 -2V6M5 -2V6M-9 6H-3M2 6H8" stroke="#d98a4a" stroke-width="2.200" stroke-linecap="round"/><path d="M-24 -20C-20 -14 -16 -16 -12 -18C-8 -26 14 -24 14 -10C14 0 6 2 -2 2C-14 2 -22 -8 -24 -20Z" fill="#f0cd5c"/><path d="M14 -10C14 0 6 2 -2 2C-8 2 -13 -1 -17 -5C0 0 8 -6 10 -20Q14 -16 14 -10Z" fill="#dcb03f"/><circle cx="8" cy="-25" r="11.500" fill="#f5d977"/><path d="M18 -28L26 -24L18 -21Z" fill="#d98a4a"/><circle cx="11" cy="-27" r="1.800" fill="${INK}"/><path d="M-10 -12Q-2 -18 3 -10Q-3 -2 -10 -12Z" fill="#dcb03f"/>`);
  const straw = (x, y, w) => `<path d="M${x - w} ${y - 10}Q${x} ${y + 4} ${x + w} ${y - 10}Q${x + w - 4} ${y + 9} ${x} ${y + 10}T${x - w} ${y - 10}Z" fill="#d9b565"/><path d="${[-0.8, -0.5, -0.2, 0.15, 0.45, 0.75].map((k, i) => `M${(x + w * k - 7).toFixed(0)} ${y + (i % 2 ? 6 : 1)}l14 ${i % 2 ? -7 : 5}`).join('')}" stroke="#b98f42" stroke-width="2" stroke-linecap="round"/><path d="M${x - w * 0.9} ${y - 7}l-7 -5M${x + w * 0.9} ${y - 7}l7 -5" stroke="#d9b565" stroke-width="2.500" stroke-linecap="round"/>`;
  const cross = (x, y, r, w = 6) => `<path d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" stroke="${WHITE}" stroke-width="${w + 3}" stroke-linecap="round"/><path d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" stroke="#c9634e" stroke-width="${w}" stroke-linecap="round"/>`;
  const thin = 'M-62 4C-66 -20 -46 -38 -22 -38C0 -52 34 -46 46 -28C68 -18 70 14 50 28C34 48 4 42 -16 42C-42 44 -60 26 -62 4Z';
  const yolk = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e59b2c"/><circle cx="${x - r * 0.07}" cy="${y - r * 0.08}" r="${(r * 0.9).toFixed(1)}" fill="#f2b53c"/><path d="M${x - r * 0.62} ${y - r * 0.3}Q${x - r * 0.45} ${y - r * 0.62} ${x - r * 0.1} ${y - r * 0.7}" stroke="#fbdf95" stroke-width="${(r * 0.14).toFixed(1)}" fill="none" stroke-linecap="round"/>`;
  const jag = (x, y, r) => { let p = ''; for (let i = 0; i < 22; i++) { const a = i * Math.PI / 11, q = r * (i % 2 ? 0.78 + (i % 3) * 0.05 : 1 - (i % 4) * 0.04); p += `${i ? 'L' : 'M'}${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; } return `<path d="${p}Z" fill="${WHITE}"/>`; };
  const wood = (h, c = '#c69a74', d = '#b5895f') => `${bg(h, c)}<path d="M0 52H320M0 112H320M0 172H320M0 232H320" stroke="${d}" stroke-width="2"/>`;
  const barn = (h, y, wall = '#dcc3a0', d = '#c9ab84', floor = '#d3b777') => `${bg(h, wall)}<path d="${[40, 80, 120, 160, 200, 240, 280].map(x => `M${x} 0V${y}`).join('')}" stroke="${d}" stroke-width="2"/><rect y="${y}" width="320" height="${h - y}" fill="${floor}"/><rect y="${y - 5}" width="320" height="6" fill="#a9825a"/>`;
  const bits = (list, c = '#b99a58') => `<path d="${list.map(([x, y], i) => `M${x} ${y}l${i % 2 ? 10 : 8} ${i % 2 ? -4 : 4}`).join('')}" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`;
  const pack = (x, y, n, w, s) => `<path d="M${x - w / 2} ${y - 22}H${x + w / 2}L${x + w / 2 - 5} ${y}H${x - w / 2 + 5}Z" fill="#a9c6d2"/>${Array.from({ length: n }, (_, i) => egg(+(x - w / 2 + (i + 0.5) * (w / n)).toFixed(1), y - 4, s)).join('')}<path d="M${x - w / 2} ${y - 22}${`q${w / n / 2} 10 ${w / n} 0`.repeat(n)}L${x + w / 2 - 5} ${y}H${x - w / 2 + 5}Z" fill="#d6e9ef" opacity=".85"/>`;
  const label = (x, y, w, s, c = '#e09d62') => `<g class="lb"><rect x="${x - w / 2}" y="${y - 9}" width="${w}" height="18" rx="3" fill="${c}"/>${T(x, y + 4.600, s, 13, '#fff', 'middle', 700)}</g>`;
  const band = (y, h, c, s, size = 14) => `<rect y="${y}" width="320" height="${h}" fill="${c}"/>${T(160, y + h / 2 + size * 0.36, s, size, '#fff', 'middle', 700)}`;
  const skin = '#f3cfae';
  // うで：かたから て まで（からだの めもり）
  const arms = (c, l, r) => [[-6, l], [6, r]].map(([x, h]) => h ? `<path d="M${x} -21.500L${h[0]} ${h[1]}" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/><circle cx="${h[0]}" cy="${h[1]}" r="1.900" fill="${skin}"/>` : '').join('');
  // きもの。足もとが (x, y)
  const kimono = (x, y, s, c, d, o = {}, more = '') => at(x, y, s, `<path d="M-4.500 -1.500h3M1.500 -1.500h3" stroke="#b98a50" stroke-width="2.600" stroke-linecap="round"/>`) + person(x, y, s, { legs: false, top: c, hair: '#3d3632', ...o }) + at(x, y, s, `<path d="M-7 -13.500H7L7.500 -2.500H-7.500Z" fill="${c}"/><path d="M1 -13.500H7L7.500 -2.500H3Z" fill="${d}"/><path d="M-3 -24L1 -17L3 -24" stroke="${WHITE}" stroke-width="1.600" fill="none"/><path d="M-7.200 -14.500H7.200" stroke="${o.obi || '#3f4a5c'}" stroke-width="3"/>${o.mage ? '<path d="M-4.500 -40.300Q0 -42.500 4.500 -40.300L3.600 -35H-3.600Z" fill="#f3cfae"/><path d="M-1.700 -44.500Q0 -46 1.700 -44.500L1.300 -39.500H-1.300Z" fill="#3d3632"/>' : ''}${more}`);
  const RUFF = `<path d="M-5.600 -23.400H5.600" stroke="${WHITE}" stroke-width="3.600" stroke-linecap="round"/><path d="M-4 -24.500v2M-1.300 -24.500v2M1.300 -24.500v2M4 -24.500v2" stroke="#cfd0ca" stroke-width=".7"/>`;
  const SUIT = `<path d="M-3.400 -24L0 -16L3.400 -24Z" fill="${WHITE}"/><path d="M-1 -23H1L1.400 -18L0 -16L-1.400 -18Z" fill="#a84c39"/>`;
  // にほんの ほん（ひもで とじた もの）
  const wabon = (x, y, w, h, c, d, a, b, size = 13) => `<path d="M${x + 5} ${y + 5}h${w}v${h}h${-w}Z" fill="#2a2924" opacity=".16"/><path d="M${x + 3} ${y + 3}h${w}v${h}h${-w}Z" fill="#e8dcc0"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.500" fill="${c}"/><rect x="${x + w - 9}" y="${y}" width="9" height="${h}" fill="${d}"/><path d="M${x + w - 9} ${y}V${y + h}M${x + w - 9} ${y + h * 0.12}h9M${x + w - 9} ${y + h * 0.37}h9M${x + w - 9} ${y + h * 0.63}h9M${x + w - 9} ${y + h * 0.88}h9" stroke="${WHITE}" stroke-width="1.200"/><rect x="${x + 6}" y="${y + 7}" width="${w - 21}" height="${b ? 38 : 22}" fill="#f7efdc"/>${T(x + 6 + (w - 21) / 2, y + 23, a, size, '', 'middle', 700)}${b ? T(x + 6 + (w - 21) / 2, y + 39, b, size, '', 'middle', 700) : ''}`;
  // カステラ
  const castella = (x, y, s) => at(x, y, s, `<path d="M-30 -24L-20 -32H40L30 -24Z" fill="#a8683a"/><path d="M-30 -24H30V0H-30Z" fill="#f2cd6c"/><path d="M-30 -24H30V-19H-30Z" fill="#93552e"/><path d="M-30 -3H30V0H-30Z" fill="#c98f4a"/><path d="M30 -24L40 -32V-8L30 0Z" fill="#d9a94a"/><path d="M30 -24L40 -32V-27L30 -19Z" fill="#7c4526"/><path d="M-20 -12h2M-6 -9h2M8 -13h2M20 -8h2M-12 -6h2" stroke="#dfb250" stroke-width="2" stroke-linecap="round"/>`);
  // エジプトの かま（そと）
  const kiln = (x, y, s) => at(x, y, s, `<path d="M-32 0V-16H-26Q-24 -28 -14 -28T-2 -16H2Q4 -28 14 -28T26 -16H32V0Z" fill="#d2a06c"/><path d="M10 -28Q24 -28 26 -16H32V0H14Z" fill="#b07f4e"/><path d="M-6 0V-9Q0 -15 6 -9V0Z" fill="#6b4830"/>`);
  const palm = (x, y, s) => at(x, y, s, `<path d="M-2 0Q1 -20 -1 -40H3Q5 -20 3 0Z" fill="#a27a4e"/><path d="M1 -40Q-14 -52 -24 -36Q-12 -42 1 -38Q-12 -34 -14 -22Q-6 -34 1 -38Q12 -34 16 -22Q16 -36 2 -39Q14 -44 26 -34Q18 -52 1 -40Q2 -52 -8 -56Q-6 -46 1 -40Z" fill="#5f9f7f"/>`);
  const ok = (x, y) => `<circle cx="${x}" cy="${y}" r="12" fill="#2f7a58"/><path d="M${x - 5.500} ${y}L${x - 1.500} ${y + 4.500}L${x + 6} ${y - 4.500}" stroke="${WHITE}" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const lens = (x, y, r, a, inner) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 ${r}V${r + 24}" stroke="#7a5638" stroke-width="8" stroke-linecap="round"/></g><circle cx="${x}" cy="${y}" r="${r + 4}" fill="#55626b"/>${inner}`;

  // ---------- みてみよう：しろい てん ----------
  add('eg-look-spot', '320 226', 'りょうりで おとなが たまごを わったら、きみの てっぺんを みる。しろい てんは ぎざぎざか、わっかか。りょうはしの カラザとも みくらべる', `
    ${wood(226, '#8fb0a0', '#80a392')}
    <circle cx="111" cy="124" r="88" fill="#2a2924" opacity=".14"/><circle cx="108" cy="118" r="88" fill="#5b87a4"/><circle cx="108" cy="118" r="81" fill="#8fb5cb"/>
    <g transform="translate(108 118) scale(1.140)"><path d="${thin}" fill="#dfe9e6"/><path transform="scale(.82)" d="${thin}" fill="#fbfbf2"/></g>
    <path d="M52 122q4 -7 8 0t8 0t8 0M142 116q4 -7 8 0t8 0t8 0" stroke="#c3c8a4" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M52 122q4 -7 8 0t8 0t8 0M142 116q4 -7 8 0t8 0t8 0" stroke="${WHITE}" stroke-width="4.500" fill="none" stroke-linecap="round"/>
    ${yolk(108, 118, 34)}<circle cx="110" cy="114" r="5" fill="${WHITE}"/>
    <path d="M115 111L212 62M115 118L212 144" stroke="${WHITE}" stroke-width="2" stroke-dasharray="5 4"/>
    ${lens(244, 60, 32, -60, `<circle cx="244" cy="60" r="32" fill="#f2b53c"/>${jag(244, 60, 15)}`)}
    ${lens(244, 146, 32, -60, `<circle cx="244" cy="146" r="32" fill="#f2b53c"/><circle cx="244" cy="146" r="23" fill="#fdf0cb"/><circle cx="244" cy="146" r="15" fill="#f4c562"/><circle cx="244" cy="146" r="4.500" fill="${WHITE}"/>`)}
    ${tag(268, 14, 'ぎざぎざ？', null, null, 13)}${tag(262, 194, 'わっか？', null, null, 13)}
    ${tag(40, 24, 'カラザ', 64, 121, 13)}
    ${tag(108, 213, 'わるのは おとな', null, null, 13)}`);

  // ---------- あんぜん ----------
  {
    const cap = (x, a, b) => `<rect x="${x - 49}" y="144" width="98" height="42" rx="8" fill="${WHITE}"/>${T(x, 161, a, 13, '', 'middle', 700)}${T(x, 178, b, 13, '', 'middle', 700)}`;
    add('eg-look-safe', '320 196', 'なまの たまごを さわったら てを あらう。たまごを あたためて ためさない。ひよこが うまれる ところは、ほんや どうぶつえんで みる', `
      ${bg(196, '#cfe0e6')}<path d="M0 100H107V196H0Z" fill="#8fa6b0"/><path d="M107 0H214V196H107Z" fill="#f3d3b0"/><path d="M107 116H214V196H107Z" fill="#c69a74"/><path d="M214 0H320V196H214Z" fill="#cfe0c8"/><path d="M214 116H320V196H214Z" fill="#a9b98a"/>
      <path d="M0 28H107M0 62H107M36 0V28M80 28V62M36 62V96" stroke="#e2edf0" stroke-width="2"/>
      <path d="M6 96H101L92 132H15Z" fill="#eef3f2"/><path d="M60 96H101L92 132H62Z" fill="#d3dedf"/><path d="M12 99H95L93 106H14Z" fill="#9fb6bf"/>
      <path d="M78 98V52Q78 36 62 36T46 48V54" stroke="#6f7f88" stroke-width="8" fill="none"/><path d="M46 56V98" stroke="#7fb4d4" stroke-width="7"/>
      <path d="M8 90Q22 74 40 74Q56 72 62 80Q58 86 48 86L30 98H8Z" fill="${skin}"/><path d="M90 92Q76 80 58 80Q42 80 38 88Q44 95 54 92L70 102H90Z" fill="#e9bd97"/><path d="M0 84L16 80V102H0Z" fill="#c9634e"/>
      ${[[32, 72, 5], [42, 68, 4], [60, 73, 5], [70, 78, 4], [52, 68, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/>`).join('')}
      ${shadow(160, 122, 26, 4)}${egg(160, 121, 1.150)}<path d="M136 34H184L194 58H126Z" fill="#c9634e"/><path d="M164 34H184L194 58H168Z" fill="#a94c3b"/><path d="M160 0V34" stroke="#7a5638" stroke-width="4"/><path d="M128 58H192L204 116H116Z" fill="#fff0b0" opacity=".5"/>${cross(160, 98, 19, 5)}
      <path d="M228 106V54Q246 48 267 56Q288 48 306 54V106Q288 100 267 108Q246 100 228 106Z" fill="#4f7fa8"/><path d="M232 102V56Q248 50 267 59V104Q248 96 232 102Z" fill="#f8f1df"/><path d="M302 102V56Q286 50 267 59V104Q286 96 302 102Z" fill="#e9dfc6"/>
      ${egg(249, 94, 0.72)}<path d="M239 80l5 -4l4 5l5 -5l5 4" stroke="#8a6449" stroke-width="1.500" fill="none"/>${chick(283, 88, 0.6)}
      ${ok(22, 20)}${ok(232, 24)}
      ${cap(54, 'さわったら', 'てを あらう')}${cap(160, 'あたためて', 'ためさない')}${cap(266, 'ほんや', 'どうぶつえんで')}`);
  }

  // ---------- れきしの ひとと ほん ----------
  {
    const rows = [
      ['15せいき', 'フォン・ハルフ', 'エジプトの かま', '#ecd6a8', '#d9b777'],
      ['1697ねん', 'ほんちょうしょっかん', 'いちばで うれる', '#cfdcc4', '#a5b98c'],
      ['1785ねん', 'きどどう', 'らんひゃくちん', '#efcfbd', '#c98f74'],
      ['1925ねん', 'ますい きよし ら', 'ひよこの みわけかた', '#cadce6', '#8fabbb'],
      ['1999ねん', 'こうせいしょう', 'なまで たべる きまり', '#dcd5e4', '#a99fba']];
    const y = i => i * 58;
    const P = (i, o, more) => { const x = 36, s = 1.140; return person(x, y(i) + 54, s, { legs: false, ...o }) + at(x, y(i) + 54, s, more); };
    const mage = '<path d="M-4.500 -40.300Q0 -42.500 4.500 -40.300L3.600 -35H-3.600Z" fill="#f3cfae"/><path d="M-1.700 -44.500Q0 -46 1.700 -44.500L1.300 -39.500H-1.300Z" fill="#3d3632"/>';
    const eri = `<path d="M-3 -24L1 -16L3 -24" stroke="${WHITE}" stroke-width="1.600" fill="none"/>`;
    add('eh-people', '320 290', 'たまごの れきしの ひとと ほん。15せいき フォン・ハルフ、1697ねん『ほんちょうしょっかん』、1785ねん『らんひゃくちん』、1925ねん ますい きよしら、1999ねん なまで たべる きまり', `<defs><g id="eh-people-e">${egg(0, 0, 0.52)}</g></defs>
      ${rows.map(([, , , c, d], i) => `<rect y="${y(i)}" width="320" height="58" fill="${c}"/><rect y="${y(i) + 39}" width="320" height="19" fill="${d}"/>`).join('')}
      ${P(0, { top: '#7d4f6b', hair: '#8a5c38', long: true }, `<path d="M-9.500 -35Q-10 -43 0 -43.500T9.500 -35Q0 -39 -9.500 -35Z" fill="#a84c39"/><path d="M-4 -24H4L2 -21H-2Z" fill="#e6d8bd"/>`)}
      ${P(1, { top: '#5d7f6a', hair: '#3d3632' }, mage + eri)}${P(2, { top: '#8a5a48', hair: '#3d3632' }, mage + eri)}
      ${P(3, { top: '#4f5a68', hair: '#3d3632' }, SUIT + '<path d="M-5.600 -30.400a2.600 2.600 0 1 0 5.200 0a2.600 2.600 0 1 0 -5.200 0M.4 -30.400a2.600 2.600 0 1 0 5.200 0a2.600 2.600 0 1 0 -5.200 0" stroke="#5b4a3a" stroke-width=".8" fill="none"/>')}
      ${P(4, { top: '#6a7f92', long: true, hair: '#4a3a30' }, `<path d="M-3.400 -24L0 -17L3.400 -24Z" fill="${WHITE}"/>`)}
      ${rows.map(([, , , , d], i) => `<rect y="${y(i) + 39}" width="320" height="19" fill="${d}"/>`).join('')}
      ${rows.map(([a, b, c], i) => T(72, y(i) + 17, a, 13, RED, 'start', 700) + T(72, y(i) + 34, b, 14, '', 'start', 700) + `<g class="lb">${T(72, y(i) + 53, c, 12.5, '', 'start')}</g>`).join('')}
      ${palm(298, 50, 0.7)}${kiln(262, 50, 0.95)}
      <path d="M238 92H296L288 108H246Z" fill="#b98a50"/><path d="M272 92H296L288 108H274Z" fill="#9a6f3c"/>${[[248, 95], [260, 95], [274, 95], [286, 95], [267, 90]].map(([x, y]) => use('eh-people-e', x, y, 1)).join('')}<path d="M236 91H298V96H236Z" fill="#d3a868"/>
      <path d="M250 128H288V168H250Z" fill="#e8dcc0"/><path d="M247 125H285V165H247Z" fill="#c9634e"/><path d="M279 125H285V165H279Z" fill="#a94c3b"/><rect x="251" y="130" width="22" height="28" fill="#f7efdc"/>${use('eh-people-e', 262, 155, 1)}
      ${shadow(268, 222, 24, 4)}${chick(268, 217, 0.95)}
      ${[241, 259, 277, 295].map(x => use('eh-people-e', x, 277, 1.35)).join('')}<path d="M232 259q9 10 18 0q9 10 18 0q9 10 18 0q9 10 18 0L299 281H237Z" fill="#d6e9ef" opacity=".9"/><rect x="250" y="263" width="36" height="13" rx="2" fill="${WHITE}"/><path d="M254 267H280M254 271.500H272" stroke="#c9634e" stroke-width="2" stroke-linecap="round"/>`);
  }

  // ---------- タイの ほね ----------
  add('eh-thailand', '320 242', 'はっきり かちくの ニワトリと いえる ほねは、タイの いせき バンノンワットの もので、やく 3500ねん まえ', `
    ${bg(242, '#d7e9ea')}${cloud(34, 62, 0.7)}<path d="M0 78Q80 62 160 78T320 72V130H0Z" fill="#9cc08a"/>${palm(20, 98, 0.95)}${palm(300, 92, 0.9)}
    <path d="M0 96H320V242H0Z" fill="#c39a68"/><path d="M0 96H320V103H0Z" fill="#a9b56c"/><path d="M62 103H320V242H62Z" fill="#a87c4e"/><path d="M62 103H70V198H62Z" fill="#8d6640"/><path d="M62 124Q190 118 320 126V150Q190 144 62 150Z" fill="#b98d5c"/><path d="M62 192H320V242H62Z" fill="#d1aa78"/>
    <path d="M70 196H320M118 192V242M222 192V242" stroke="${WHITE}" stroke-width="1.500" opacity=".7"/>
    <ellipse cx="180" cy="200" rx="62" ry="15" fill="#a87c4e"/><ellipse cx="180" cy="203" rx="58" ry="12" fill="#bd9361"/>
    <g stroke="#c8bb9c" stroke-width="7" stroke-linecap="round" fill="none"><path d="M140 206L166 197M176 211L206 209M190 197L214 202"/></g><g fill="#f4ecd8"><path d="M137 207a4 4 0 0 1 3 -7L163 192a4 4 0 0 1 6 4a4 4 0 0 1 -2 5L144 209a4 4 0 0 1 -7 -2Z"/><path d="M172 209a4 4 0 0 1 6 -3L204 204a4 4 0 0 1 6 3a4 4 0 0 1 -5 4L178 212a4 4 0 0 1 -6 -3Z"/><path d="M186 194a3.500 3.500 0 0 1 6 -1L212 198a3.500 3.500 0 0 1 4 4a3.500 3.500 0 0 1 -6 1L191 198a3.500 3.500 0 0 1 -5 -4Z"/></g>
    ${person(256, 214, 1.75, { top: '#6a98bd', bottom: '#8a7a5a', arm: arms('#6a98bd', [-14, -14], [9, -12]) })}${at(256, 214, 1.75, '<path d="M-13 -36H13Q10 -38 8 -38Q7 -44 0 -44T-8 -38Q-10 -38 -13 -36Z" fill="#e6cf95"/><path d="M-14 -14L-19 -10" stroke="#7a5638" stroke-width="1.800" stroke-linecap="round"/><path d="M-18 -12L-23 -8L-20 -6L-16 -9Z" fill="#efe6d0"/>')}
    <circle cx="124" cy="60" r="43" fill="${WHITE}" opacity=".9"/><circle cx="134" cy="112" r="7" fill="${WHITE}" opacity=".9"/><circle cx="143" cy="130" r="4.500" fill="${WHITE}" opacity=".9"/>${cock(122, 90, 0.9)}
    ${tag(236, 22, 'タイ', null, null, 14)}${tag(236, 48, 'バンノンワット', null, null, 13)}
    ${tag(94, 172, 'ほね', 152, 201, 13)}${tag(110, 227, 'やく 3500ねん まえ', null, null, 13)}`);

  // ---------- いね・アワと ニワトリ ----------
  {
    const ine = (x, y, s, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><path d="M0 0Q-3 -30 -14 -44M0 0Q2 -30 3 -58M0 0Q8 -22 18 -34" stroke="#7fae62" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M2 -40Q4 -66 20 -62Q30 -58 30 -40" stroke="#b9953f" stroke-width="2" fill="none"/><path d="M8 -61h.1M14 -64h.1M20 -61h.1M25 -56h.1M20 -55h.1M28 -49h.1M23 -48h.1M30 -42h.1M25 -40h.1M30 -35h.1" stroke="#dcb848" stroke-width="6.500" stroke-linecap="round"/></g>`;
    const awa = (x, y, s, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><path d="M0 0Q0 -30 2 -52M0 -10Q-12 -22 -20 -34M1 -24Q12 -30 20 -26" stroke="#6f9a58" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M2 -50Q4 -74 18 -78Q30 -76 30 -56" stroke="#c98f3c" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M3 -56h.1M8 -68h.1M17 -77h.1M26 -72h.1M29 -60h.1" stroke="#e3b45c" stroke-width="5" stroke-linecap="round"/></g>`;
    add('eh-rice', '320 216', 'はやい じきの ニワトリと、いねや アワの さいばいが はじまった じきが かさなって いる', `
      ${bg(216, '#dbeaea')}${sun(290, 30, 13)}${cloud(40, 60, 0.7)}<path d="M0 88Q70 66 150 84T320 76V216H0Z" fill="#a9c587"/>
      <path d="M130 84L158 60L186 84Z" fill="#c9a35c"/><path d="M158 60L186 84H164Z" fill="#a98242"/><path d="M138 84H178V98H138Z" fill="#8a6449"/>
      <path d="M0 122H112L96 216H0Z" fill="#7fb0c4"/><path d="M0 122H112L111 128H0Z" fill="#a98f5c"/><path d="M8 164h20M60 178h22M30 196h16" stroke="#b5d3de" stroke-width="2.500" stroke-linecap="round"/><path d="M212 122H320V216H224Z" fill="#b08457"/><path d="M222 150H320M224 176H320" stroke="#98704a" stroke-width="3"/><path d="M112 122H212L224 216H96Z" fill="#d6bd84"/>
      ${ine(16, 158, 0.95)}${ine(52, 156, 1)}${ine(28, 184, 1.1)}${ine(70, 184, 1.1)}
      ${awa(240, 156, 0.95)}${awa(280, 156, 0.95)}${awa(252, 186, 1.05)}${awa(290, 186, 1.02, -1)}
      ${cock(142, 178, 1.02)}${hen(188, 188, 0.92, -1)}
      ${tag(160, 20, 'おなじ ころに はじまる', null, null, 15)}
      ${tag(48, 203, 'いね', null, null, 14)}${tag(160, 203, 'ニワトリ', null, null, 14)}${tag(274, 203, 'アワ', null, null, 14)}`);
  }

  // ---------- ふらんの かま ----------
  add('eh-oven', '320 238', 'エジプトには、おやどりの かわりに たまごを あたためる「ふらんの かま」の ながい でんとうが あった', `
    ${bg(238, '#f1dfb8')}${sun(292, 30, 13)}<path d="M8 78L46 34L84 78Z" fill="#dcb878"/><path d="M46 34L84 78H54Z" fill="#c09a5c"/><path d="M66 78L92 48L118 78Z" fill="#dcb878"/><path d="M92 48L118 78H98Z" fill="#c09a5c"/><path d="M0 76Q160 68 320 76V238H0Z" fill="#dfbf85"/>
    ${palm(300, 104, 1.150)}
    <path d="M14 206V92H40Q46 56 88 56T136 92H140Q146 56 188 56T236 92H276V206Z" fill="#cf9d69"/><path d="M200 57Q232 62 236 92H276V206H262V104H226Q222 74 200 57Z" fill="#ab7a4a"/>
    <path d="M28 196V104H48Q56 68 88 68T128 104H148Q156 68 188 68T228 104H262V196Z" fill="#7a5034"/><path d="M28 134H176V140H28Z" fill="#cf9d69"/><path d="M28 140H176V196H28Z" fill="#8f6040"/>
    <path d="M80 68h16v-12h-16ZM180 68h16v-12h-16Z" fill="#f1dfb8"/>
    ${[62, 140].map(x => `<ellipse cx="${x}" cy="120" rx="30" ry="18" fill="#f0a848" opacity=".35"/><path d="M${x - 20} 134Q${x} 118 ${x + 20} 134Z" fill="#5a3a2a"/><path d="M${x - 14} 133Q${x - 12} 120 ${x - 5} 123Q${x - 2} 108 ${x + 5} 121Q${x + 12} 119 ${x + 14} 133Z" fill="#e0733f"/><path d="M${x - 7} 133Q${x - 4} 122 ${x} 120Q${x + 7} 126 ${x + 7} 133Z" fill="#f6cf62"/>`).join('')}
    <path d="M50 146q-6 6 0 11M88 146q-6 6 0 11M126 146q-6 6 0 11M160 146q-6 6 0 11" stroke="#e08a55" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${[40, 57, 74, 91, 108, 125, 142, 159].map(x => egg(x, 187, 0.62)).join('')}${[48, 65, 82, 99, 116, 133, 150].map(x => egg(x, 194, 0.66)).join('')}
    <path d="M28 190Q100 200 176 190V198H28Z" fill="#d9b565"/>
    ${person(214, 196, 1.95, { top: '#e9e2d0', bottom: '#e9e2d0', skin: '#d6a377', hair: '#3a2c24', arm: `<path d="M-6 -21.500L-15 -13M6 -21.500L8.600 -13.500" stroke="#d8cfb8" stroke-width="3.600" stroke-linecap="round"/><circle cx="-16" cy="-12.200" r="1.900" fill="#d6a377"/><circle cx="8.900" cy="-12.200" r="1.900" fill="#d6a377"/>` })}${at(214, 196, 1.95, `<path d="M-7 -14H7L8.500 -2H-8.500Z" fill="#e9e2d0"/><path d="M2 -14H7L8.500 -2H4Z" fill="#cfc5ab"/><path d="M-9 -34Q-10 -43 0 -43.500T9 -34Q0 -38 -9 -34Z" fill="${WHITE}"/><path d="M-9 -36Q0 -41 9 -35" stroke="#d9d3c4" stroke-width="1.200" fill="none"/>`)}${egg(182, 176, 0.6)}
    ${tag(160, 20, 'おやどりの かわりに あたためる', null, null, 13)}
    <path d="M0 206H320V238H0Z" fill="#8f6040"/>${T(160, 227, 'ふらんの かま（エジプト）', 14, '#fff', 'middle', 700)}`);

  // ---------- たびびとの きろく ----------
  {
    const R = (i, wall, floor, who, pic, a, b, c, d) => { const y = i * 78; return `<rect y="${y}" width="320" height="78" fill="${wall}"/><rect y="${y + 60}" width="320" height="18" fill="${floor}"/>${who(y + 76)}${pic(y + 66)}<path d="M66 ${y + 38}L78 ${y + 30}V${y + 46}Z" fill="${WHITE}"/><rect x="76" y="${y + 8}" width="158" height="62" rx="10" fill="${WHITE}"/>${T(86, y + 25, a, 12.5, RED, 'start', 700)}${T(86, y + 42, b, 13, '', 'start', 700)}${T(86, y + 60, c, d || 12.5, '', 'start')}`; };
    const eu = (o, more) => y => person(36, y + 8, 1.5, { legs: false, ...o }) + at(36, y + 8, 1.5, more);
    const pyr = (x, y) => `<path d="M${x - 38} ${y}L${x} ${y - 42}L${x + 38} ${y}Z" fill="#e0be80"/><path d="M${x} ${y - 42}L${x + 38} ${y}H${x + 9}Z" fill="#bf985c"/>`;
    add('eh-oven-records', '320 234', 'たびびとの きろく。15せいき フォン・ハルフ「3しゅうかんで ひよこに」、1687ねん テヴノー「30まんこ いじょう」、1750ねん レオミュール「ピラミッドより ほこるべき」', `<defs><g id="eh-oven-records-e">${egg(0, 0, 0.5)}</g></defs>
      ${R(0, '#efdcb0', '#d3b070', eu({ top: '#7d4f6b', hair: '#8a5c38', long: true }, '<path d="M-9.500 -35Q-10 -43 0 -43.500T9.500 -35Q0 -39 -9.500 -35Z" fill="#a84c39"/><path d="M-4 -24H4L2 -21H-2Z" fill="#e6d8bd"/>'), y => kiln(276, y - 12, 1) + chick(256, y + 1, 0.62) + chick(282, y + 1, 0.62) + chick(306, y + 1, 0.5), '15せいき', 'フォン・ハルフ', '3しゅうかんで ひよこに', 12)}
      ${R(1, '#cfdfe0', '#c2a26c', eu({ top: '#5f7f9a', hair: '#7a5236', long: true }, `<path d="M-4 -24H4L3 -16H-3Z" fill="${WHITE}"/><path d="M-13 -36Q0 -40 13 -36Q8 -38 7 -44Q0 -46 -7 -44Q-8 -38 -13 -36Z" fill="#4a4550"/>`), y => straw(277, y - 2, 34) + [0, 1, 2, 3].map(r => Array.from({ length: 5 - r }, (_, i) => use('eh-oven-records-e', +(277 + (i - (4 - r) / 2) * 13).toFixed(1), y - r * 11, 1)).join('')).join(''), '1687ねん', 'テヴノー', '30まんこ いじょう')}
      ${R(2, '#f0d3bc', '#cfa66c', eu({ top: '#5f8f76', hair: '#e8e4da' }, `<path d="M-9 -34Q-12 -27 -8.500 -25M9 -34Q12 -27 8.500 -25" stroke="#e8e4da" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M-3 -24H3L2 -16L0 -18L-2 -16Z" fill="${WHITE}"/>`), y => pyr(286, y - 6) + kiln(268, y + 2, 0.86), '1750ねん', 'レオミュール', 'ピラミッドより すごい')}`);
  }

  // ---------- やよいじだい・675ねん ----------
  add('eh-yayoi', '320 238', 'ニワトリは やよいじだいに ちょうせんはんとうから つたわり、はじめは みて たのしむ とりだった。675ねんの みことのりで、たまごを たべる ことも さけられた', `
    ${bg(238, '#d7e6ee')}${cloud(150, 26, 0.7)}<path d="M0 72H190V104H0Z" fill="#8fb9cf"/><path d="M10 84h22M60 92h18M108 82h16" stroke="#c5dde8" stroke-width="2.500" stroke-linecap="round"/>
    <path d="M138 74H182Q176 86 160 86T138 74Z" fill="#8a6449"/><path d="M160 74V50" stroke="#6b4830" stroke-width="2.500"/><path d="M162 52Q178 60 162 71Z" fill="#f1e8d4"/>
    <path d="M0 96Q90 88 196 102V238H0Z" fill="#c9b27c"/>
    <path d="M12 92H50V70H12Z" fill="#a27a4e"/><path d="M4 72L31 40L58 72Z" fill="#cfa85c"/><path d="M31 40L58 72H38Z" fill="#a98242"/><path d="M16 92V122M46 92V122" stroke="#7a5638" stroke-width="5"/>
    ${cock(108, 178, 1.32)}
    ${person(28, 186, 1.55, { top: '#efe4c8', bottom: '#e2d3ae', arm: arms('#efe4c8', [-8.6, -13], [14, -23]) })}${person(172, 188, 1.250, { top: '#e0b7a0', bottom: '#d3a288', long: true, hair: '#3d3632' })}<path d="M18 163H38M163 172H181" stroke="#9a6f3c" stroke-width="3.500"/>
    <path d="M200 0H320V238H200Z" fill="#eedfc4"/><path d="M200 0H320V16H200Z" fill="#a84c39"/><path d="M210 0H222V188H210ZM300 0H312V188H300Z" fill="#c9634e"/><path d="M200 184H320V238H200Z" fill="#b98a63"/><path d="M196 0H203V238H196Z" fill="${WHITE}"/>
    ${person(258, 192, 1.850, { top: '#7d6fa6', bottom: '#e9e2d0', hair: '#3d3632', arm: `<path d="M-6 -21L-10 -13M6 -21L10 -13" stroke="#6a5d92" stroke-width="6" stroke-linecap="round"/>` })}${at(258, 192, 1.850, `<path d="M-7 -14H7L9 -5H-9Z" fill="#7d6fa6"/><path d="M-7 -14.500H7" stroke="#d9b565" stroke-width="2.200"/><path d="M-6 -38Q0 -41 6 -38L5 -44Q0 -46 -5 -44Z" fill="#3a3a46"/><path d="M-12 -18.500H12V-10H-12Z" fill="#f7efdc"/><path d="M-13 -19.500V-9M13 -19.500V-9" stroke="#8a6449" stroke-width="2"/><path d="M-7 -17v5.500M-3.500 -17v4.500M0 -17v5.500M3.500 -17v4M7 -17v5.500" stroke="#6f6657" stroke-width="1"/><circle cx="-12" cy="-12" r="1.900" fill="${skin}"/><circle cx="12" cy="-12" r="1.900" fill="${skin}"/>`)}
    ${egg(258, 82, 1.150)}${cross(258, 60, 20, 5)}
    ${tag(98, 14, 'やよいじだい', null, null, 13)}${tag(98, 214, 'みて たのしむ とり', null, null, 13)}
    ${tag(258, 26, '675ねん', null, null, 14)}${tag(261, 214, 'たべるのを さける', null, null, 11.5)}`);

  // ---------- ほんちょうしょっかん・のうぎょうぜんしょ ----------
  add('eh-honcho', '320 262', '1697ねんの『ほんちょうしょっかん』には、ニワトリを かうと あさに ときを つげ、たまごを いちばで うれる、と かいて ある。おなじ としの『のうぎょうぜんしょ』は、こくもつを たくさん たべるので くらしを たてるのは むずかしい、と かいた', `
    ${bg(262, '#f6d8b0')}${sun(130, 119, 13)}<path d="M0 124Q80 106 160 124V262H0Z" fill="#c9b27c"/><path d="M160 0H320V262H160Z" fill="#d5e2dc"/><path d="M160 124Q240 110 320 124V262H160Z" fill="#b9a572"/>
    ${wabon(10, 10, 86, 66, '#8a5a48', '#6e4536', 'ほんちょう', 'しょっかん', 12)}${wabon(216, 10, 92, 66, '#4a7f68', '#376350', 'のうぎょう', 'ぜんしょ', 13)}
    ${cock(46, 196, 1.080)}<path d="M88 130l9 -5M90 140h11M88 150l9 4" stroke="#c9634e" stroke-width="3.500" stroke-linecap="round"/>
    ${kimono(126, 200, 1.5, '#7f8fb0', '#64749a', { mage: true })}
    <path d="M96 182H148L141 202H103Z" fill="#b98a50"/><path d="M126 182H148L141 202H128Z" fill="#9a6f3c"/>${[105, 117, 128, 139].map(x => egg(x, 185, 0.5)).join('')}<path d="M94 181H150V187H94Z" fill="#d3a868"/>
    ${[[196, 0.85, 1], [232, 0.8, -1]].map(([x, k, f]) => hen(x, 198, k, f)).join('')}<path d="M188 206Q214 186 240 206Q214 212 188 206Z" fill="#e0bd62"/><path d="M200 204h.1M208 200h.1M216 204h.1M224 201h.1M230 205h.1M184 208h.1M246 208h.1M212 196h.1" stroke="#b98f42" stroke-width="3" stroke-linecap="round"/>
    ${kimono(284, 202, 1.5, '#a98a5c', '#8c7048', { mage: true, mouth: 'M-1.800 -26.400Q0 -28 1.800 -26.400' })}${drop(301, 146, 3.5)}
    <path d="M157 0H163V262H157Z" fill="${WHITE}"/><path d="M0 214H157V262H0Z" fill="#8a5a48"/><path d="M163 214H320V262H163Z" fill="#376350"/>
    ${T(78, 234, 'ときを つげる', 13, '#fff', 'middle', 700)}${T(78, 252, 'たまごが うれる', 13, '#fff', 'middle', 700)}
    ${T(242, 234, 'こくもつを たべる', 13, '#fff', 'middle', 700)}${T(242, 252, 'くらしは むずかしい', 13, '#fff', 'middle', 700)}
    ${tag(160, 91, 'どちらも 1697ねん', null, null, 13)}`);

  // ---------- なんばんがし ----------
  add('eh-nanban', '320 236', 'あづちももやまじだい、ポルトガルとの ぼうえきで たまごを つかう なんばんがしが つたわった。とよとみひでよしも カステラなどを たのしんだ', `
    ${bg(236, '#d3e5ea')}${cloud(196, 48, 0.7)}<path d="M190 82Q250 50 320 66V100H190Z" fill="#9cc08a"/><path d="M0 92H320V150H0Z" fill="#7fb0c8"/><path d="M8 126h26M120 104h22M210 112h30M282 122h22" stroke="#b5d3de" stroke-width="2.500" stroke-linecap="round"/>
    <g transform="translate(6 2) scale(.880)"><path d="M58 90V22M96 92V14M130 90V30" stroke="#6b4830" stroke-width="3.500"/><path d="M42 32H74Q80 48 74 62H42Q48 48 42 32ZM78 22H114Q122 42 114 64H78Q86 42 78 22ZM118 38H142Q148 50 142 62H118Q124 50 118 38Z" fill="#f4ecd8"/><path d="M64 32H74Q80 48 74 62H64Q70 48 64 32ZM102 22H114Q122 42 114 64H102Q110 42 102 22ZM134 38H142Q148 50 142 62H134Q140 50 134 38Z" fill="#d8ccb0"/>
    <path d="M28 70L52 82H128L156 66L148 100Q146 112 132 114H58Q42 112 38 98Z" fill="#8a5a38"/><path d="M38 98L40 102H147L144 108Q140 114 132 114H58Q42 112 38 98Z" fill="#6b4329"/><path d="M34 84L54 92H130L152 80" stroke="#d3a868" stroke-width="3" fill="none"/><path d="M96 14L110 18L96 22Z" fill="#c9634e"/></g>
    <path d="M0 146H320V236H0Z" fill="#cdb07c"/>
    ${at(94, 196, 1.75, '<path d="M-7 -23Q-13 -14 -12 -5H12Q13 -14 7 -23Z" fill="#7c3527"/>')}${person(94, 196, 1.75, { legs: false, top: '#a84c39', hair: '#7a4e2e', arm: arms('#a84c39', [-10, -13], [12, -13]) })}${at(94, 196, 1.75, `${RUFF}<ellipse cy="-37.300" rx="12" ry="2.400" fill="#3f3a45"/><path d="M-6.500 -37.500L-5 -46Q0 -48 5 -46L6.500 -37.500Z" fill="#4f4a58"/><path d="M-6 -39.500H6" stroke="#e5b844" stroke-width="1.600"/>`)}
    ${kimono(240, 200, 1.75, '#d3a13c', '#b5852c', { mage: true, obi: '#7c3527', mouth: 'M-2.200 -28Q0 -25 2.200 -28', arm: arms('#d3a13c', [-13, -14], [9, -13]) }, '<path d="M-7.200 -23.500L-10 -17H-6Z M7.200 -23.500L10 -17H6Z" fill="#a84c39"/>')}
    <path d="M0 178H320V236H0Z" fill="#a8603f"/><path d="M0 178H320V186H0Z" fill="#c47c55"/>
    ${shadow(170, 199, 54, 6)}<ellipse cx="168" cy="194" rx="50" ry="9" fill="#4f7fa8"/><ellipse cx="168" cy="191" rx="50" ry="9" fill="#a9c8d8"/>${castella(164, 192, 1)}
    ${[26, 46, 66].map((x, i) => egg(x, 200 + (i % 2) * 4, 0.85)).join('')}${egg(212 + 74, 202, 0.85)}${egg(305, 204, 0.85)}
    ${tag(242, 20, 'ポルトガルの ふね', 138, 69, 13)}${tag(172, 135, 'カステラ', 170, 165, 13)}
    ${tag(160, 219, 'たまごを つかう なんばんがし', null, null, 14)}`);

  // ---------- らんひゃくちん ----------
  add('eh-hyakuchin', '320 230', '1785ねん、たまご りょうりだけの ほん『まんぽう りょうり ひみつばこ』（べつの なまえ らんひゃくちん）が でた', `
    ${bg(230, '#d9bd88')}<path d="M0 60H320M0 126H320M0 192H320" stroke="#c4a56e" stroke-width="1.500"/><path d="M160 0V60M80 60V126M240 60V126M160 126V192" stroke="#6f7f58" stroke-width="6"/>
    <path d="M20 26h108v152h-108Z" fill="none"/>${wabon(22, 44, 110, 142, '#c9634e', '#a94c3b', 'らん', 'ひゃくちん', 14.5)}
    <circle cx="69" cy="140" r="30" fill="#d98a72"/>${egg(56, 158, 0.8, -8)}${egg(82, 158, 0.8, 8)}${egg(69, 162, 0.86)}
    ${tag(77, 25, '1785ねん', null, null, 14)}
    <path d="M154 52H310V178H154Z" fill="#2a2924" opacity=".14"/><path d="M150 46H308V172H150Z" fill="#5d2f2a"/><path d="M156 52H302V166H156Z" fill="#8a3d33"/>
    <path d="M166 66H234L240 72V104H172L166 98Z" fill="#c9d8d4"/><path d="M174 70H228V94H174Z" fill="#f2cd5c"/><path d="M174 90H228V97H174Z" fill="#d3a43c"/><path d="M192 70V97M210 70V97" stroke="#c4933a" stroke-width="2"/><path d="M180 82q4 -6 7 0t-3 3M198 82q4 -6 7 0t-3 3M216 82q4 -6 7 0t-3 3" stroke="#dba944" stroke-width="1.800" fill="none"/>
    <circle cx="272" cy="86" r="27" fill="#3f6f9c"/><circle cx="272" cy="85" r="23" fill="#f3f1e6"/><ellipse cx="271" cy="86" rx="18" ry="16" fill="#e1ebe6"/>${yolk(272, 85, 9.5)}
    <ellipse cx="230" cy="138" rx="62" ry="21" fill="#4a7f68"/><ellipse cx="230" cy="135" rx="62" ry="21" fill="#8fb98f"/>
    ${[[198, -14], [230, 4], [262, 16]].map(([x, r]) => `<g transform="translate(${x} 135) rotate(${r})"><ellipse cy="2" rx="13" ry="16" fill="#d5d6cc"/><ellipse rx="13" ry="16" fill="#fffdf6"/><circle cy="2" r="7.500" fill="#e59b2c"/><circle cx="-.6" cy="1.300" r="6.500" fill="#f4c04c"/></g>`).join('')}
    ${tag(230, 199, 'たまごだけで 1さつ', null, null, 14)}`);

  // ---------- めいじの ようけいじょう ----------
  add('eh-meiji', '320 226', 'めいじじだいには、しょうばいとして たまごを とる ようけいじょうが あらわれ、たまごは からだに ちからを つける たべものとして ひろまった', `<defs><g id="eh-meiji-h">${HEN}</g><g id="eh-meiji-e">${egg(0, 0, 0.5)}</g></defs>
    ${bg(226, '#d7e6ee')}${cloud(28, 24, 0.7)}<path d="M0 84Q100 66 204 86V226H0Z" fill="#a9c587"/>
    <path d="M10 124V66H190V124Z" fill="#a27a4e"/><path d="M2 68L24 38H176L198 68Z" fill="#7f8a92"/><path d="M100 38H176L198 68H104Z" fill="#69757e"/><path d="M12 53H187M2 67H198" stroke="#5d6870" stroke-width="2.500"/><path d="M18 76H182V122H18Z" fill="#6b4830"/>
    ${[46, 100, 154].map((x, i) => use('eh-meiji-h', x, 122, 0.62, i % 2 ? -1 : 1)).join('')}<path d="M18 76H182M18 88H182M18 110H182M36 76V122M54 76V122M72 76V122M90 76V122M108 76V122M126 76V122M144 76V122M162 76V122" stroke="#c9a27c" stroke-width="2"/>
    <path d="M0 124H200V226H0Z" fill="#cdb67f"/>
    ${use('eh-meiji-h', 32, 184, 0.9)}${use('eh-meiji-h', 166, 186, 0.85, -1)}
    ${kimono(98, 182, 1.62, '#4f6f8c', '#3f5a76', { obi: '#d9b565' })}
    <path d="M70 172H126L118 192H78Z" fill="#b98a50"/><path d="M104 172H126L118 192H106Z" fill="#9a6f3c"/>${[79, 90, 106, 117, 98].map((x, i) => use('eh-meiji-e', x, i > 3 ? 171 : 176, 1)).join('')}<path d="M68 171H128V177H68Z" fill="#d3a868"/>
    <path d="M203 0H320V226H203Z" fill="#f0d5c0"/><path d="M200 0H206V226H200Z" fill="${WHITE}"/><path d="M226 14H300V60H226Z" fill="#9a6f45"/><path d="M231 19H295V55H231Z" fill="#cfe6ec"/><path d="M263 19V55M231 37H295" stroke="#9a6f45" stroke-width="3"/>
    <path d="M218 98l-8 -6M212 116h-6M306 98l8 -6M310 116h7" stroke="#e08a55" stroke-width="4" stroke-linecap="round"/>
    ${kimono(262, 176, 2, '#8a7a9e', '#6e5f84', { obi: '#c9634e', mouth: 'M-2.200 -28Q0 -25 2.200 -28', arm: `<path d="M-6 -21.500L-13 -19L-13 -26M6 -21.500L13 -19L13 -26" stroke="#8a7a9e" stroke-width="3.800" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-13" cy="-28" r="2.200" fill="${skin}"/><circle cx="13" cy="-28" r="2.200" fill="${skin}"/>` })}
    <path d="M203 158H320V226H203Z" fill="#a8603f"/><path d="M203 158H320V165H203Z" fill="#c47c55"/>${shadow(262, 182, 26, 4)}<path d="M240 166H284Q282 182 268 184H256Q242 182 240 166Z" fill="#4f7fa8"/><path d="M266 166H284Q282 182 268 184H264Q268 178 266 166Z" fill="#3a6288"/><ellipse cx="262" cy="166" rx="22" ry="6" fill="#f3f1e6"/><ellipse cx="262" cy="166" rx="9" ry="3.500" fill="#f2b53c"/>${egg(222, 184, 0.72)}${egg(302, 184, 0.72)}
    ${tag(98, 210, 'めいじの ようけいじょう', null, null, 13)}${tag(263, 207, 'からだに ちから', null, null, 12.5)}`);

  // ---------- ひよこの みわけかた ----------
  {
    const doc = (x, o, more = '') => person(x, 116, 1.5, { legs: false, top: '#eef1ec', hair: '#3d3632', ...o }) + at(x, 116, 1.5, SUIT + '<path d="M-3.600 -24L-5 -19L0 -13L5 -19L3.600 -24" stroke="#cbd3cf" stroke-width="1.200" fill="none"/>' + more);
    const spec = '<path d="M-5.600 -30.400a2.600 2.600 0 1 0 5.200 0a2.600 2.600 0 1 0 -5.200 0M.4 -30.400a2.600 2.600 0 1 0 5.200 0a2.600 2.600 0 1 0 -5.200 0" stroke="#5b4a3a" stroke-width=".8" fill="none"/>';
    add('eh-sexing', '320 232', '1925ねん、ますい きよしら 3にんが、ひよこの おしりを みて おすと めすを みわける ほうほうを はっぴょう。いまは せかいじゅうで つかわれて いる', `
      ${bg(232, '#dfe6dc')}<path d="M12 12H58V56H12Z" fill="#9a6f45"/><path d="M16 16H54V52H16Z" fill="#cfe6ec"/><path d="M35 16V52M16 34H54" stroke="#9a6f45" stroke-width="3"/>
      ${doc(38, {}, spec)}${doc(92, { hair: '#5a4334' }, '<path d="M-3 -28.600Q0 -30 3 -28.600" stroke="#5a4334" stroke-width="1.400" stroke-linecap="round" fill="none"/>')}${doc(146, {})}
      <path d="M0 98H190V232H0Z" fill="#b98a63"/><path d="M0 98H190V106H0Z" fill="#cda27a"/>
      ${shadow(96, 186, 74, 7)}
      <path d="M182 190L150 160Q130 150 112 158Q88 170 62 162Q50 160 50 168Q56 182 84 184Q120 188 150 204L170 214Z" fill="#e2b088"/>
      ${at(98, 160, 1.75, `<path d="M-24 -20C-20 -14 -16 -16 -12 -18C-8 -26 14 -24 14 -10C14 0 6 2 -2 2C-14 2 -22 -8 -24 -20Z" fill="#f0cd5c"/><path d="M14 -10C14 0 6 2 -2 2C-8 2 -13 -1 -17 -5C0 0 8 -6 10 -20Q14 -16 14 -10Z" fill="#dcb03f"/><circle cx="8" cy="-25" r="11.500" fill="#f5d977"/><path d="M18 -28L26 -24L18 -21Z" fill="#d98a4a"/><circle cx="11" cy="-27" r="1.800" fill="${INK}"/><path d="M-10 -12Q-2 -18 3 -10Q-3 -2 -10 -12Z" fill="#dcb03f"/>`)}
      <path d="M182 176L158 156Q146 140 126 140Q112 140 104 148Q104 156 116 155Q124 156 126 162Q112 164 94 162Q74 158 66 164Q66 172 80 174Q120 182 150 200Z" fill="${skin}"/><path d="M190 172L164 156L146 198L172 220H190Z" fill="#eef1ec"/><path d="M190 172V220H172L160 209Q180 200 190 172Z" fill="#cbd3cf"/>
      <circle cx="64" cy="138" r="17" fill="none" stroke="${RED}" stroke-width="2.600" stroke-dasharray="5 4"/>
      <path d="M190 0H320V232H190Z" fill="#8fb5cb"/><path d="M187 0H193V232H187Z" fill="${WHITE}"/>
      <circle cx="257" cy="110" r="50" fill="#5b92b8"/><path d="M257 60A50 50 0 0 1 257 160A74 74 0 0 0 292 74Q278 60 257 60Z" fill="#477ca2"/>
      <path d="M216 82Q228 68 246 66Q254 72 246 80Q238 82 238 92Q230 100 222 96Q212 92 216 82ZM228 106Q242 104 246 114Q244 128 236 140Q230 138 230 126Q224 116 228 106ZM264 72Q284 68 296 84Q304 98 298 110Q288 112 284 104Q274 104 270 94Q260 88 264 72ZM264 108Q276 104 282 114Q282 128 274 138Q266 134 266 122Q258 116 264 108ZM292 126Q302 124 302 130Q298 138 292 138Z" fill="#a9c587"/>
      <circle cx="293" cy="92" r="4" fill="${RED}" stroke="${WHITE}" stroke-width="1.500"/><path d="M288 88Q262 62 238 80M288 95Q276 104 275 114M296 97Q304 110 298 124" stroke="${WHITE}" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-dasharray="5 4"/><path d="M231 85L234 74L242 82ZM274 122L269 112L281 113ZM295 132L293 121L303 125Z" fill="${WHITE}"/>
      ${tag(114, 20, '1925ねん', null, null, 14)}${tag(64, 210, 'おしりを みる', 64, 142, 13)}${tag(257, 188, 'せかいじゅうへ', null, null, 13)}`);
  }

  // ---------- もみがらの はこ ----------
  {
    let g = ''; for (let i = 0; i < 70; i++) g += `M${40 + (i * 61) % 178} ${112 + (i * 37) % 66}l${i % 3 ? 5 : 3} ${i % 2 ? 3 : -3}`;
    add('eh-momigara', '320 238', 'しょうわの はじめから なかごろまで、たまごは もみがらを しいた はこに いれて おくる、きちょうな たべものだった', `<defs><g id="eh-momigara-e">${egg(0, 0, 0.98)}</g></defs>
      ${bg(238, '#e3d2b2')}<path d="M0 88H320V238H0Z" fill="#c9b27c"/><path d="M0 84H320V89H0Z" fill="#8a6449"/><path d="M130 0H136V84H130ZM226 0H232V84H226Z" fill="#8a6449"/><path d="M136 8H226V84H136Z" fill="#f7efdc"/><path d="M166 8V84M196 8V84M136 34H226M136 60H226" stroke="#b08a63" stroke-width="2"/><path d="M0 150H320M0 204H320" stroke="#b79e66" stroke-width="1.500"/>
      ${kimono(274, 166, 2.2, '#7f9f8b', '#64846f', { hair: '#3d3632', long: true, obi: '#c9634e', arm: arms('#7f9f8b', [-14, -15], [7, -14]) })}
      ${person(80, 104, 1.900, { legs: false, top: '#5b6f86', hair: '#3d3632', mouth: 'M-2 -28Q0 -25 2 -28' })}${at(80, 104, 1.9, '<path d="M-3 -24L0 -18L3 -24Z" fill="#fffdf8"/>')}
      ${shadow(132, 202, 122, 9)}<path d="M34 92H226L246 184H14Z" fill="#a27a4e"/><path d="M42 98H218L234 178H26Z" fill="#dcbc78"/><path d="M42 98H218L220 108H40Z" fill="#b8924e"/><path d="${g}" stroke="#b98f42" stroke-width="2.600" stroke-linecap="round"/><path d="M54 128h7M96 118h7M150 170h7M210 150h7M36 160h7M176 118h7M120 140h7" stroke="#f0d79c" stroke-width="3" stroke-linecap="round"/>
      ${[[66, 140], [105, 140], [144, 140], [183, 140], [54, 177], [92, 177], [130, 177], [168, 177], [206, 177]].map(([x, y]) => `<ellipse cx="${x}" cy="${y - 2}" rx="18" ry="6" fill="#a8803e" opacity=".7"/>${use('eh-momigara-e', x, y, 1)}<path d="M${x - 17} ${y - 5}Q${x} ${y + 3} ${x + 17} ${y - 5}Q${x + 14} ${y + 7} ${x} ${y + 7}T${x - 17} ${y - 5}Z" fill="#dcbc78"/>`).join('')}
      <path d="M14 184H246V202H14Z" fill="#c69a68"/><path d="M14 184H246V188H14Z" fill="#dcb585"/>
      ${tag(60, 221, 'もみがら', 34, 172, 13)}${tag(204, 221, 'きちょうな おくりもの', null, null, 14)}`);
  }

  // ---------- せんご ----------
  {
    const pile = (x, y, n, k) => Array.from({ length: n }, (_, r) => Array.from({ length: n - r }, (_, i) => use('eh-postwar-e', x + (i - (n - 1 - r) / 2) * k, y - r * k * 0.86, 1)).join('')).join('');
    add('eh-postwar', '320 230', 'たまごが いえいえに ひろまったのは だいにじせかいたいせんの あと。1960ねんだいには 1にんが 1ねんに 200こ いじょう たべた', `<defs><g id="eh-postwar-e">${egg(0, 0, 0.56)}</g></defs>
      ${bg(230, '#d9cbb0')}<path d="M0 124H160V230H0Z" fill="#a98d62"/><path d="M14 44H64V92H14Z" fill="#8a6449"/><path d="M18 48H60V88H18Z" fill="#cbd9da"/><path d="M39 48V88M18 68H60" stroke="#8a6449" stroke-width="3"/>
      <path d="M160 0H320V230H160Z" fill="#cfe3dc"/><path d="M160 124H320V230H160Z" fill="#d3ac84"/><path d="M276 40H314V136H276Z" fill="#eef3f2"/><path d="M304 40H314V136H304Z" fill="#cfdadb"/><path d="M276 72H314" stroke="#b5c4c6" stroke-width="2"/><path d="M281 56V66M281 80V94" stroke="#8fa6b0" stroke-width="3" stroke-linecap="round"/>
      ${person(100, 152, 2, { legs: false, top: '#8a7f6a', hair: '#3d3632' })}${person(192, 152, 2, { legs: false, top: '#e5b844', hair: '#5a4334', long: true, mouth: 'M-2.400 -28.200Q0 -24 2.400 -28.200' })}
      <path d="M12 138H148V146H12Z" fill="#9a6f45"/><path d="M26 146V188M134 146V188" stroke="#7a5638" stroke-width="7"/><path d="M168 138H314V146H168Z" fill="#c98f5e"/><path d="M182 146V188M300 146V188" stroke="#a8703f" stroke-width="7"/>
      <ellipse cx="46" cy="136" rx="24" ry="5" fill="#6a98bd"/><ellipse cx="46" cy="134" rx="24" ry="4" fill="#a9c8d8"/>${use('eh-postwar-e', 46, 135, 1)}
      <ellipse cx="257" cy="137" rx="52" ry="6" fill="#4f7fa8"/><ellipse cx="257" cy="135" rx="52" ry="5" fill="#a9c8d8"/>${pile(257, 136, 6, 15.5)}
      <path d="M157 34H163V230H157Z" fill="${WHITE}"/><path d="M0 0H320V34H0Z" fill="#7a5638"/>${T(160, 22, '1にんが 1ねんに たべる かず', 14, '#fff', 'middle', 700)}
      ${tag(80, 170, 'すくない', null, null, 14)}${tag(241, 170, '200こ いじょう', null, null, 14)}
      ${T(80, 212, 'せんご すぐ', 14, '#fff', 'middle', 700)}${T(241, 212, '1960ねんだい', 14, '', 'middle', 700)}`);
  }

  // ---------- なまで たべる きまり ----------
  add('eh-raw-rule', '320 246', '1999ねん 11がつから、なまで たべる たまごの パックに、きげん・なまで たべられる こと・きげんを すぎたら かねつして たべる ことを かく きまりが はじまった', `
    ${bg(246, '#a9c0c9')}<path d="M0 0H320V12H0Z" fill="#5f9f7f"/><path d="M0 12H320V104H0Z" fill="#dceaee"/><path d="M0 104H320V114H0Z" fill="#8fa6b0"/><path d="M0 114H320V200H0Z" fill="#dceaee"/><path d="M0 200H320V211H0Z" fill="#8fa6b0"/><path d="M0 211H320V246H0Z" fill="#7b929d"/>
    ${pack(70, 102, 5, 104, 0.78)}
    <g transform="translate(-124.800 -216) scale(1.500)">${pack(140, 277, 4, 86, 0.95)}</g><path d="M50 162H120V194H50Z" fill="${WHITE}"/><path d="M56 170H112M56 178H112M56 186H94" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>
    <path d="M120 162L158 50V198L120 194Z" fill="${WHITE}" opacity=".55"/>
    <rect x="161" y="45" width="152" height="156" rx="8" fill="#2a2924" opacity=".14"/><rect x="158" y="42" width="152" height="156" rx="8" fill="${WHITE}"/><path d="M166 94H302M166 146H302" stroke="#d9d2c0" stroke-width="1.500"/>
    <rect x="168" y="54" width="32" height="30" rx="4" fill="#dfe9ec"/><path d="M168 62V58Q168 54 172 54H196Q200 54 200 58V62Z" fill="#c9634e"/><path d="M174 69h4M182 69h4M190 69h4M174 77h4M182 77h4" stroke="#8a9aa3" stroke-width="4"/>
    <path d="M166 118H202Q200 138 190 139H178Q168 138 166 118Z" fill="#4f7fa8"/><path d="M168 119Q184 100 200 119Z" fill="#fffdf6"/><path d="M168 119Q184 100 200 119" stroke="#d5d6cc" stroke-width="1.500" fill="none"/><ellipse cx="184" cy="113" rx="8" ry="5" fill="#f2b53c"/>
    <path d="M164 176H200Q199 187 192 187H172Q165 187 164 176Z" fill="#55626b"/><path d="M198 179H212" stroke="#7a5638" stroke-width="5" stroke-linecap="round"/><ellipse cx="182" cy="176" rx="18" ry="4.500" fill="#6f7f88"/><ellipse cx="182" cy="175.500" rx="13" ry="3.200" fill="#fffdf6"/><ellipse cx="182" cy="174.500" rx="5" ry="2.600" fill="#f2b53c"/><path d="M174 167q-4 -4 0 -8M184 167q-4 -4 0 -8" stroke="#e08a55" stroke-width="2.200" fill="none" stroke-linecap="round"/>
    ${T(212, 74, 'きげん', 14, '', 'start', 700)}${T(212, 125, 'なまで たべる', 13.5, '', 'start', 700)}${T(219, 168, 'すぎたら', 13.5, '', 'start', 700)}${T(219, 187, 'かねつ', 13.5, RED, 'start', 700)}
    ${tag(160, 26, '1999ねん 11がつ から', null, null, 14)}${T(160, 233, 'パックに かく きまり', 15, '#fff', 'middle', 700)}`);

  // ---------- いまの かず・ねだん（ぼうは 1こ＝0.25、1えん＝0.36） ----------
  {
    const bar = (x, w, h, y, a, b, c) => `<path d="M${x} ${y - h}h${w}v${h}h${-w}Z" fill="${a}"/><path d="M${x + w - 10} ${y - h}h10v${h}h-10Z" fill="${b}"/><path d="${Array.from({ length: Math.floor(h / 15) }, (_, i) => `M${x} ${(y - 15 * (i + 1)).toFixed(1)}h${w}`).join('')}" stroke="${c}" stroke-width="1.500"/>`;
    add('eh-now', '320 238', 'いまの にほんは 1にんが 1ねんに やく 338こ たべ、メキシコに つぐ せかい 2い。ねだんは ながく あんていして いたが、ちかごろ 10こ 150えん ぜんごから 250えん ぜんごに あがった', `
      ${bg(238, '#cfe0d6')}<path d="M0 170H160V238H0Z" fill="#6f9a84"/><path d="M160 0H320V238H160Z" fill="#dfe6ee"/><path d="M160 170H320V238H160Z" fill="#7b8fa3"/><path d="M160 0H320V8H160Z" fill="#a94c3b"/><path d="M160 8${'q10 9 20 0'.repeat(8)}Z" fill="#c9634e"/>
      ${T(80, 22, '1にん 1ねんの こすう', 13, '', 'middle', 700)}
      ${bar(22, 48, 93, 170, '#e0a070', '#c0804f', '#efc09a')}${bar(92, 48, 84.5, 170, '#f2c65c', '#d3a43c', '#f9dc92')}
      ${egg(46, 78, 0.8)}${egg(116, 86.5, 0.8)}
      ${T(44, 98, '372', 15, '', 'middle', 700)}${T(114, 106, '338', 15, '', 'middle', 700)}
      ${T(46, 188, 'メキシコ', 13, '#fff', 'middle', 700)}${T(116, 188, 'にほん', 13, '#fff', 'middle', 700)}${tag(80, 212, 'にほんは せかい 2い', null, null, 13)}
      <path d="M157 0H163V238H157Z" fill="${WHITE}"/>
      ${T(240, 36, '10こ パックの ねだん', 13, '', 'middle', 700)}
      ${bar(180, 44, 54, 170, '#b9c3c6', '#96a4a9', '#d5dcde')}${bar(258, 44, 90, 170, '#cf7058', '#a94c3b', '#e39a86')}
      ${at(202, 116, 0.55, pack(0, 0, 4, 80, 0.86))}${at(280, 80, 0.55, pack(0, 0, 4, 80, 0.86))}
      ${T(200, 138, '150', 15, '', 'middle', 700)}${T(200, 154, 'えん', 12, '')}${T(278, 102, '250', 15, '#fff', 'middle', 700)}${T(278, 118, 'えん', 12, '#fff')}
      ${arrow(250, 98, 40, 30, '#e09d62', 8)}
      ${T(202, 188, 'まえ', 13, '#fff', 'middle', 700)}${T(280, 188, 'ちかごろ', 13, '#fff', 'middle', 700)}${tag(240, 212, 'ちかごろ あがった', null, null, 13)}`);
  }

  // ---------- ねんぴょう ----------
  {
    const R = [
      ['やく 3500ねん まえ', 'タイで かちくの ニワトリ', '#cfe0c0'], ['やよい', 'にほんへ（みる とり）', '#c0d9c6'], ['675ねん', 'たまごを たべるのを さける', '#c4d6e0'],
      ['15せいき', 'エジプトの ふらんの かま', '#efdca8'], ['1500ねんだい', 'なんばんがしで たまご', '#f3cfa8'], ['1785ねん', '『らんひゃくちん』', '#efc0ae'],
      ['1925ねん', 'ひよこの おすめすの みわけかた', '#e3c8d3'], ['1960ねんだい', '1ねんに 200こ いじょう', '#d3cbe3'], ['1999ねん', 'なまで たべる ための きまり', '#c6d3e6']];
    const Y = i => 48 * i + 24;
    const ic = [
      cock(268, 42, 0.52), at(288, 42 + 48, 0.52, COCK, -1),
      egg(290, 137, 0.72) + cross(290, 122, 11, 4),
      kiln(288, 184, 0.76), castella(285, 230, 0.55),
      '<path d="M278 246H302V280H278Z" fill="#c9634e"/><path d="M296 246H302V280H296Z" fill="#a94c3b"/><path d="M281 250H293V270H281Z" fill="#f7efdc"/>' + egg(287, 268, 0.4),
      chick(286, 325, 0.72), [[272, 377], [286, 377], [300, 377], [279, 366], [293, 366]].map(([x, y]) => use('eh-timeline-e', x, y, 0.78)).join(''), ''];
    add('eh-timeline', '320 432', 'たまごの ねんぴょう。やく3500ねんまえ タイ、やよいじだい にほんへ、675ねん たべるのを さける、15せいき エジプトの かま、1500ねんだい なんばんがし、1785ねん らんひゃくちん、1925ねん ひよこの みわけかた、1960ねんだい 200こ、1999ねん なまで たべる きまり', `<defs><g id="eh-timeline-e">${egg(0, 0, 0.62)}</g></defs>
      ${R.map(([, , c], i) => `<rect y="${48 * i}" width="320" height="48" fill="${c}"/>`).join('')}
      <path d="M22 0${'q-12 24 0 48t0 48'.repeat(5)}" stroke="#b98a50" stroke-width="13" fill="none"/><path d="M22 0${'q-12 24 0 48t0 48'.repeat(5)}" stroke="#e8cf9c" stroke-width="7" fill="none"/>
      ${R.map((_, i) => use('eh-timeline-e', i % 2 ? 28 : 16, Y(i) + 11, 1)).join('')}
      ${R.map(([a, b], i) => T(44, Y(i) - 4, a, 13.5, RED, 'start', 700) + T(44, Y(i) + 14, b, 13, '', 'start')).join('')}
      ${ic.join('')}<path d="M266 390H308V424H266Z" fill="${WHITE}"/><path d="M266 390H308V398H266Z" fill="#6a98bd"/><path d="M272 405H302M272 411.500H302M272 418H292" stroke="${RED}" stroke-width="2.500" stroke-linecap="round"/>`);
  }

  // ---------- みてみよう：パック ----------
  add('eh-look-pack', '320 236', 'いえの たまごの パックの ひょうじで、きげんの ひづけ、「なまで たべる」の もじ、きげんを すぎたら かねつする ぶんを さがす', `
    ${bg(236, '#f3e2cc')}<path d="M196 0H320V96H196Z" fill="#dfe9ec"/><path d="M196 0H203V96H196Z" fill="#b5c4c6"/><path d="M203 44H320" stroke="#b5c4c6" stroke-width="3"/><path d="M212 26V38M212 52V70" stroke="#8fa6b0" stroke-width="5" stroke-linecap="round"/>
    ${person(52, 124, 2.100, { legs: false, top: '#6a98bd' })}${person(118, 120, 1.6, { legs: false, top: '#e5b844', long: true, hair: '#6b4a35', mouth: 'M-2 -28.200Q0 -25 2 -28.200' })}
    <path d="M0 96H320V236H0Z" fill="#b98a63"/><path d="M0 96H320V105H0Z" fill="#cda27a"/>
    ${shadow(122, 212, 112, 8)}<g transform="translate(20 116)"><path d="M6 22H200L212 94H-6Z" fill="#c5dbe3"/>${[22, 54, 86, 118, 150, 182].map(x => egg(x + 1, 62, 1.150)).join('')}<path d="M-2 56q18 14 35 0q18 14 35 0q18 14 35 0q18 14 35 0q18 14 35 0q18 14 35 0L212 94H-6Z" fill="#e3f0f4" opacity=".9"/><path d="M6 22H200L206 56H0Z" fill="${WHITE}" opacity=".25"/></g>
    <path d="M52 146H176V206H52Z" fill="${WHITE}"/><path d="M52 146H176V151H52Z" fill="#e09d62"/>
    <path d="M60 158h10v10h-10ZM60 173h10v10h-10ZM60 188h10v10h-10Z" fill="#e3dccb"/><path d="M76 163H146M76 178H158M76 193H150" stroke="#a89f8a" stroke-width="5" stroke-linecap="round" stroke-dasharray="9 7"/>
    ${lens(212, 172, 30, -42, `<circle cx="212" cy="172" r="30" fill="#f7fbfa"/>`)}<path d="M196 158Q204 148 216 149" stroke="#cfe0e6" stroke-width="4" fill="none" stroke-linecap="round"/>${T(212, 184, '？', 30, RED, 'middle', 700)}
    ${tag(112, 121, 'きげん', 104, 163, 13)}${tag(170, 224, 'かねつ', 118, 193, 13)}${tag(34, 224, 'なまで', 82, 178, 13)}`);

  // ---------- みてみよう：カステラ ----------
  add('eh-look-castella', '320 224', 'みせで カステラを みつけたら、げんざいりょうの ひょうじで「けいらん（たまご）」が なんばんめに かいて あるか、よそうして から みる', `
    ${bg(224, '#f1dcc6')}<path d="M0 0H320V14H0Z" fill="#7c4526"/><path d="M0 14${'q10 11 20 0'.repeat(16)}Z" fill="#a8603f"/>
    <path d="M0 150H320V224H0Z" fill="#a8603f"/><path d="M0 142H320V152H0Z" fill="#c98f5e"/><path d="M8 62H152V70H8Z" fill="#c98f5e"/>
    ${[26, 66, 106].map((x, i) => `<path d="M${x - 14} 38H${x + 22}V62H${x - 14}Z" fill="${['#e5b844', '#5f9f7f', '#6a98bd'][i]}"/><path d="M${x + 12} 38H${x + 22}V62H${x + 12}Z" fill="${['#c4952c', '#457f63', '#4f7fa8'][i]}"/><path d="M${x - 14} 47H${x + 22}V53H${x - 14}Z" fill="${WHITE}"/>`).join('')}
    ${shadow(76, 146, 68, 5)}<ellipse cx="74" cy="142" rx="64" ry="8" fill="#4f7fa8"/><ellipse cx="74" cy="139" rx="64" ry="8" fill="#a9c8d8"/>${castella(68, 140, 1.350)}
    <path d="M176 38H308V146H176Z" fill="#2a2924" opacity=".14"/><path d="M170 32H304V142H170Z" fill="#e5b844"/><path d="M294 32H304V142H294Z" fill="#c4952c"/><path d="M178 40H288V134H178Z" fill="${WHITE}"/>
    ${T(233, 58, 'げんざいりょう', 13, '', 'middle', 700)}<path d="M184 65H282" stroke="#d9d2c0" stroke-width="1.500"/>
    ${[1, 2, 3].map((n, i) => `<rect x="184" y="${70 + i * 21}" width="98" height="17" rx="4" fill="#efe6d0"/>${T(194, 83 + i * 21, n, 13, RED, 'middle', 700)}${T(238, 83.500 + i * 21, '？', 14, '#8a7f6a', 'middle', 700)}`).join('')}
    ${egg(146, 176, 0.98)}${egg(170, 178, 0.98)}${shadow(158, 179, 28, 3)}
    ${tag(66, 172, 'なんばんがし', 60, 122, 13)}${tag(220, 203, 'たまごは なんばんめ？', null, null, 14)}`);

  // ---------- かいご と カイコ ----------
  {
    const say = (x, y, s, w = 74) => `<g class="lb"><path d="M${x - 8} ${y + 14}L${x} ${y + 27}L${x + 8} ${y + 14}Z" fill="${WHITE}"/><rect x="${x - w / 2}" y="${y - 16}" width="${w}" height="32" rx="14" fill="${WHITE}"/>${T(x, y + 6.500, s, 18, '', 'middle', 700)}</g>`;
    const leaf = (x, y, s, r, c = '#6fa86f', d = '#4f8a5c') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-44 0Q-30 -26 6 -24Q34 -20 48 2Q30 24 0 24Q-32 22 -44 0Z" fill="${c}"/><path d="M-44 0L48 2Q30 24 0 24Q-32 22 -44 0Z" fill="${d}"/><path d="M-44 0H42M-16 0L-4 -16M8 0L20 -14M-10 0L4 16M14 1L24 13" stroke="#a5cf98" stroke-width="2" fill="none"/></g>`;
    add('ew-kaigo', '320 232', 'むかしは たまごを「かいご」と いった。ちゅうせいに むしの カイコも「かいご」と よばれ、おなじ おとを さけて「たまご」が つかわれた', `
      ${bg(232, '#ecd9b8')}<path d="M0 118H157V232H0Z" fill="#c9a76c"/><path d="M160 0H320V232H160Z" fill="#cfe0c8"/><path d="M160 118H320V232H160Z" fill="#b98f5c"/><path d="M160 140H320M160 164H320" stroke="#a57c4a" stroke-width="3"/><path d="M178 118V190M212 118V190M246 118V190M280 118V190M312 118V190" stroke="#c9a272" stroke-width="2"/>
      ${shadow(78, 166, 58, 7)}${egg(78, 156, 1.72)}${straw(78, 152, 56)}
      ${leaf(206, 156, 0.98, -8)}${leaf(276, 158, 0.95, 172, '#7fb67a', '#5c9763')}${leaf(240, 168, 1, 6)}
      <path d="M192 150Q188 132 202 130Q212 126 218 130Q226 126 234 130Q242 126 250 130Q258 124 270 126Q286 124 288 138Q288 150 274 152H204Q196 154 192 150Z" fill="#f7f3e6"/><path d="M192 150Q240 146 288 138Q288 150 274 152H204Q196 154 192 150Z" fill="#d9d3bd"/><path d="M218 131Q214 141 218 151M234 131Q230 141 234 151M250 131Q246 141 250 151M266 127Q262 140 266 151" stroke="#d3ccb4" stroke-width="2" fill="none"/><path d="M194 134Q190 128 194 124" stroke="#e8e1cc" stroke-width="3.500" stroke-linecap="round" fill="none"/><circle cx="280" cy="136" r="2" fill="${INK}"/><circle cx="276" cy="143" r="2" fill="#e59a7c"/><path d="M270 151v5M262 151v5M254 151v5M224 151v4M214 151v4" stroke="#d9d3bd" stroke-width="3.500" stroke-linecap="round"/>
      <path d="M157 0H163V232H157Z" fill="${WHITE}"/>
      ${tag(78, 19, 'たまご', null, null, 13)}${tag(240, 19, 'むしの カイコ', null, null, 13)}
      ${say(78, 56, 'かいご')}${say(240, 56, 'かいご')}
      <g class="lb"><circle cx="160" cy="56" r="14" fill="${WHITE}"/><path d="M152 52H168M152 60H168" stroke="${RED}" stroke-width="3.500" stroke-linecap="round"/></g>
      <path d="M0 192H320V232H0Z" fill="#7a5638"/>${T(160, 217, 'おなじ おと → 「たまご」に', 15, '#fff', 'middle', 700)}`);
  }

  // ---------- かい は から ----------
  add('ew-kai-shell', '320 226', '「かい」は から の こと。「かい」は「かい（貝）」と おなじ ごげん。かいごは から に はいった こ', `
    ${bg(226, '#cfe6ec')}<path d="M0 34H320V74H0Z" fill="#7fb4cb"/><path d="M0 68${'q16 -9 32 0'.repeat(10)}V90H0Z" fill="#a9d0de"/><path d="M0 80Q80 68 160 80T320 78V226H0Z" fill="#ecd9ae"/><path d="M0 178Q160 168 320 178V226H0Z" fill="#d9bf8a"/>
    ${shadow(54, 154, 42, 5)}
    <path d="M54 112C48 112 46 106 40 104L18 122C10 134 22 150 54 152C86 150 98 134 90 122L68 104C62 106 60 112 54 112Z" fill="#c98f74" transform="rotate(180 54 128)"/><path d="M54 152L46 146H36L40 154H68L72 146H62Z" fill="#b07a60"/><path d="M54 148L20 128Q26 104 54 100Q82 104 88 128Z" fill="#efc9ae"/><path d="M54 148L62 101Q82 106 88 128Z" fill="#d9a588"/><path d="M54 148L30 114M54 148L42 104M54 148V100M54 148L67 104M54 148L79 114" stroke="#c98f74" stroke-width="2.200"/>
    <path d="M106 124h16M114 116v16" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>
    ${shadow(160, 152, 26, 4)}${chick(158, 147, 1.050)}
    <path d="M196 119h16M196 129h16" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>
    ${shadow(266, 154, 36, 5)}<ellipse cx="266" cy="126" rx="31" ry="7" fill="#fbe6df"/>${chick(262, 128, 1.080)}<path d="M233 124L241 131L248 123L256 132L265 124L274 132L282 123L290 131L299 124C300 142 286 154 266 154S232 142 233 124Z" fill="#e9c9a4"/><path d="M282 123L290 131L299 124C300 142 286 154 266 154C258 154 250 152 245 148C268 150 282 140 282 123Z" fill="#d1a77c"/><g transform="translate(272 94) scale(.62) rotate(8) translate(-267 -84)"><path d="M240 86Q246 66 266 62Q286 66 293 84L284 80L276 87L267 79L258 87L250 80Z" fill="#e9c9a4"/><path d="M270 63Q286 66 293 84L284 80L276 87Q280 72 270 63Z" fill="#d1a77c"/></g>
    ${tag(54, 174, 'かい（から）', null, null, 13)}${tag(160, 174, 'こ', null, null, 14)}${tag(266, 174, 'かいご', null, null, 14)}
    ${tag(160, 206, 'から に はいった こ', null, null, 15)}${tag(124, 20, 'うみの かいと もとは おなじ ことば', 50, 108, 12.5)}`);

  // ---------- ごいしと たまご ----------
  add('ew-goishi', '320 272', 'むろまちじだいの はじめごろの ほんに「ごいしを 12 かさねて、その うえに 9つの たまごを かさねる」と いう はなしが ある。「卵子」と かいて「たまご」と よむ', `<defs><g id="ew-goishi-e">${egg(0, 0, 0.47)}</g></defs>
    ${bg(272, '#e6d3b0')}<path d="M0 0H320V8H0Z" fill="#7a5638"/><path d="M4 8H10V206H4ZM154 8H161V206H154Z" fill="#7a5638"/><path d="M10 8H154V206H10Z" fill="#f4ead2"/><path d="M46 8V206M118 8V206M10 60H154M10 114H154M10 166H154" stroke="#cdb48a" stroke-width="1.500"/>
    <path d="M0 206H320V272H0Z" fill="#b99e66"/><path d="M0 236H320" stroke="#a58a54" stroke-width="1.500"/>
    ${shadow(84, 254, 76, 7)}<path d="M20 240h12v14h-12ZM136 240h12v14h-12Z" fill="#7a5638"/><path d="M8 230H160V244H8Z" fill="#a87838"/><path d="M8 230L30 212H138L160 230Z" fill="#dcb060"/><path d="M19 221H149M44 212L30 230M64 212L56 230M84 212V230M104 212L112 230M124 212L138 230" stroke="#8a6230" stroke-width="1.200"/>
    ${Array.from({ length: 12 }, (_, i) => { const y = 220 - i * 5.6, x = 84 + [0, 1, -1, 0, 1.5, 0, -1, 1, 0, -1, 1, 0][i], k = i % 2; return `<ellipse cx="${x}" cy="${(y + 1.500).toFixed(1)}" rx="13" ry="3.800" fill="${k ? '#cfcabb' : '#24242a'}"/><ellipse cx="${x}" cy="${y.toFixed(1)}" rx="13" ry="3.400" fill="${k ? '#fffdf6' : '#4a4a52'}"/>`; }).join('')}
    ${Array.from({ length: 9 }, (_, i) => use('ew-goishi-e', 84 + [0, 1, -1, 1, 0, -1, 1, -1, 0][i], +(158 - i * 16.2).toFixed(1), 1)).join('')}
    <path d="M104 12H110V156H104M104 159H110V222H104" stroke="${RED}" stroke-width="2" fill="none"/>
    ${tag(136, 84, 'たまご 9こ', null, null, 12.5)}${tag(136, 190, 'ごいし 12', null, null, 12.5)}
    ${kimono(246, 254, 1.95, '#6f8f7a', '#547560', { obi: '#d9b565', mouth: 'M-1.600 -27.600a1.600 1.900 0 1 0 3.200 0a1.600 1.900 0 1 0 -3.200 0', arm: arms('#6f8f7a', [-13, -20], [9, -13]) }, '<path d="M-6.500 -38Q0 -41 6.500 -38L6 -42Q4 -49 -1 -49Q-6 -47 -6 -42Z" fill="#33333c"/>')}
    <rect x="181" y="18" width="132" height="116" rx="3" fill="#2a2924" opacity=".14"/><rect x="178" y="14" width="132" height="116" rx="3" fill="#fbf3de"/><path d="M174 10H314V18H174ZM174 126H314V134H174Z" fill="#8a6449"/>
    ${T(244, 74, '卵子', 42)}${T(244, 98, '「たまご」と よむ', 13, RED, 'middle', 700)}${T(244, 118, 'むろまちの はじめごろ', 11.5)}`);

  // ---------- にっぽじしょ ----------
  add('ew-nippo', '320 240', '1603〜04ねんの『にっぽじしょ』には、タマゴは にわとりの たまご、かみ（きんき）では カイゴと いう、と かいて ある', `
    ${bg(240, '#dccaa6')}<path d="M0 0H320V10H0Z" fill="#7a5638"/><path d="M198 10H306V96H198Z" fill="#7a5638"/><path d="M202 14H302V92H202Z" fill="#f4ead2"/><path d="M227 14V92M252 14V92M277 14V92M202 40H302M202 66H302" stroke="#b08a63" stroke-width="2"/>
    ${person(42, 124, 2, { legs: false, top: '#3f3d48', hair: '#8a5c38', arm: arms('#3f3d48', [-10, -13], [12, -13]) })}${at(42, 124, 2, `<path d="M-4.500 -24.200Q0 -22 4.500 -24.200L4 -21.500Q0 -20 -4 -21.500Z" fill="${WHITE}"/><path d="M0 -20V-12" stroke="#5b5866" stroke-width="1"/>`)}
    ${kimono(268, 130, 2, '#a86a52', '#8a5340', { mage: true, arm: arms('#a86a52', [-12, -13], [10, -13]) })}
    <path d="M0 100H320V240H0Z" fill="#8f6040"/><path d="M0 100H320V108H0Z" fill="#ab7a55"/>
    <path d="M24 206L36 118H284L296 206Z" fill="#2a2924" opacity=".18"/><path d="M20 200L34 114H286L300 200Q230 194 160 204Q90 194 20 200Z" fill="#4f7fa8"/><path d="M28 194L42 112Q104 104 160 116V200Q92 190 28 194Z" fill="#fbf3de"/><path d="M292 194L278 112Q216 104 160 116V200Q228 190 292 194Z" fill="#f2e7cb"/><path d="M152 114.500L160 116L168 114.500V199L160 200L152 199Z" fill="#dccda8"/>
    ${T(97, 138, 'タマゴ', 19, RED, 'middle', 700)}${T(94, 158, 'にわとりの たまご', 12)}${egg(94, 189, 0.62)}
    ${T(224, 138, 'カイゴ', 19, '#34648a', 'middle', 700)}${T(227, 158, 'かみ（きんき）で', 12)}${egg(228, 189, 0.62)}
    ${tag(122, 28, 'にっぽじしょ', null, null, 14)}${tag(140, 54, '1603〜04ねん', null, null, 13)}
    ${tag(160, 222, 'りょうほう つかわれて いた', null, null, 14)}`);
})();
