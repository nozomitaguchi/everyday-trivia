// 場面の図：でんきの あかり・リモコンと ワイファイ・ゆげ（各話の1枚目）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, person, add } = window.AHA_SCENE;
  const lb = s => `<g class="lb">${s}</g>`;
  // 年表の1こま：絵・下の字・年
  const wid = s => [...s].reduce((n, c) => n + (/[0-9]/.test(c) ? 7.4 : 12), 0);
  const cell = (id, x, y, w, h, c, s, year, lines, art, cap = 28) => {
    const yw = wid(year) + 12, a = h - cap;
    return `<g transform="translate(${x} ${y})"><clipPath id="${id}"><rect width="${w}" height="${h}" rx="8"/></clipPath><g clip-path="url(#${id})"><rect width="${w}" height="${h}" fill="${c}"/>${art}<rect y="${a}" width="${w}" height="${cap}" fill="${s}"/></g>${lb(`<rect x="4" y="4" width="${yw.toFixed(1)}" height="17" rx="8.500" fill="#4f7fa8"/>${T(4 + yw / 2, 17, year, 12.5, '#fff', 'middle', 700)}<text class="tx" y="${a + (lines.length > 1 ? 12 : cap / 2 + 4.3)}" text-anchor="middle" style="font-size:11.5px;letter-spacing:0">${lines.map((l, i) => `<tspan x="${w / 2}"${i ? ' dy="13"' : ''}>${l}</tspan>`).join('')}</text>`)}</g>`;
  };
  const glow = (x, y, r, c = '#ffe9a8') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".28"/><circle cx="${x}" cy="${y}" r="${(r * 0.68).toFixed(1)}" fill="${c}" opacity=".4"/>`;
  // 口金（ねじ）が下の電球。(x, y) が ねじの下の先
  const screw = `<path d="M-9 -20H9V-5L4 0H-4L-9 -5Z" fill="#a9b3b7"/><path d="M3 -20H9V-5L4 0H1Z" fill="#7f8b91"/><path d="M-9.500 -16H9.500M-9.500 -11.500H9.500M-9.500 -7H9.500" stroke="#69767c" stroke-width="1.500"/>`;
  const oldBulb = (x, y, s, fil = '<path d="M-5 -24C-5 -40 -9 -50 0 -52S5 -40 5 -24" stroke="#c9634e" stroke-width="2.200" fill="none"/>') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 -20C-10 -32 -24 -38 -24 -54A24 24 0 0 1 24 -54C24 -38 10 -32 9 -20Z" fill="#fbe7a6"/><path d="M9 -20C10 -32 24 -38 24 -54A24 24 0 0 0 10 -76C20 -58 14 -40 3 -20Z" fill="#edc968"/><path d="M-17 -56A17 17 0 0 1 -7 -70" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/>${fil}${screw}</g>`;
  const ledBulb = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-26 -52A26 27 0 0 1 26 -52Z" fill="#fff3c9"/><path d="M6 -78A26 27 0 0 1 26 -52H12Q16 -68 6 -78Z" fill="#f3d98c"/><path d="M-26 -53H26C26 -38 14 -32 11 -20H-11C-14 -32 -26 -38 -26 -53Z" fill="#dfe5e7"/><path d="M8 -53H26C26 -38 14 -32 11 -20H4C6 -32 9 -40 8 -53Z" fill="#aebac0"/><path d="M-15 -50L-6 -23M0 -50V-23M15 -50L6 -23" stroke="#93a0a6" stroke-width="1.600"/>${screw}</g>`;
  // やかん。(x, y) が底のまんなか。口は右上 (64, -62)
  const kettle = (x, y, s, extra = '') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-25 -52C-32 -98 32 -98 25 -52" stroke="#5b4636" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M26 -20C44 -24 46 -46 58 -65L68 -59C60 -40 58 -12 28 -5Z" fill="#a3afb5"/><path d="M27 -11C46 -16 52 -36 63 -62L68 -59C60 -40 58 -12 28 -5Z" fill="#7f8d94"/><path d="M-38 0C-46 -34 -30 -54 0 -54S46 -34 38 0Q0 5 -38 0Z" fill="#c2cbcf"/><path d="M12 -53C46 -48 45 -28 38 0Q22 3 8 3C26 -14 28 -38 12 -53Z" fill="#94a1a7"/><path d="M-31 -16C-33 -32 -26 -41 -16 -45" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-22 -52Q0 -63 22 -52Q0 -47 -22 -52Z" fill="#8a979d"/><circle cy="-61" r="5" fill="#5b4636"/>${extra}</g>`;
  const puff = (x, y, s, o = 1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><path d="M-17 9C-27 9 -27 -5 -17 -5C-18 -16 -3 -20 2 -11C10 -19 22 -12 18 -3C28 -2 26 10 16 9Q0 13 -17 9Z" fill="#d3dee3"/><path d="M-17 5C-25 5 -25 -6 -17 -6C-17 -16 -4 -19 1 -11C9 -18 19 -12 16 -4C23 -3 22 5 14 5Q0 8 -17 5Z" fill="${WHITE}"/></g>`;
  const stove = (x, y, w) => `<path d="M${x - w / 2} ${y}h${w}v7h-${w}z" fill="#4a5359"/><path d="M${x - w / 2} ${y}h${w}v2.500h-${w}z" fill="#76838a"/>${[-2, -1, 0, 1, 2].map(i => `<path transform="translate(${x + i * w * 0.13} ${y + 1})" d="M-5 0Q-5 -7 0 -12Q5 -7 5 0Z" fill="#5f9bd0"/><path transform="translate(${x + i * w * 0.13} ${y + 1})" d="M-2.500 0Q-2 -4 0 -7Q2 -4 2.500 0Z" fill="#cfe8f5"/>`).join('')}<path d="M${x - w * 0.42} ${y}V${y - 13}h${w * 0.84}V${y}" stroke="#4a5359" stroke-width="3.500" fill="none"/>`;
  // リモコン。原点が中心、上が光る先
  const remote = (x, y, s, r = 0, lit = '#8e4a4a') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-16 -44Q-16 -52 -8 -52H8Q16 -52 16 -44V44Q16 52 8 52H-8Q-16 52 -16 44Z" fill="#4a5056"/><path d="M8 -52Q16 -52 16 -44V44Q16 52 8 52Q12 48 12 42V-44Q12 -50 8 -52Z" fill="#33383d"/><path d="M-6 -56H6V-51H-6Z" fill="${lit}"/><circle cy="-38" r="5" fill="#c9634e"/>${[0, 1, 2].map(i => [-8, 0, 8].map(a => `<circle cx="${a}" cy="${-22 + i * 11}" r="3.400" fill="#dfe5e7"/>`).join('')).join('')}<rect x="-10" y="14" width="7" height="18" rx="3.500" fill="#6a98bd"/><rect x="3" y="14" width="7" height="18" rx="3.500" fill="#e5b844"/></g>`;
  const wave = (x, y, r, c, w = 3) => `<path d="M${x} ${y - r}Q${x + r * 0.7} ${y} ${x} ${y + r}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  const router = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 -14V-34M14 -14V-34" stroke="#5d6c75" stroke-width="4" stroke-linecap="round"/><rect x="-23" y="-16" width="46" height="16" rx="4" fill="#dfe5e7"/><path d="M-23 -5H23V-4Q23 0 19 0H-19Q-23 0 -23 -4Z" fill="#a9b6bc"/><circle cx="-13" cy="-10" r="2" fill="#5f9f7f"/><circle cx="-6" cy="-10" r="2" fill="#5f9f7f"/><circle cx="1" cy="-10" r="2" fill="#6a98bd"/></g>`;
  const tv = (x, y, w, h, scr = '#8dbbd3') => `<rect x="${x + w / 2 - 14}" y="${y + h}" width="28" height="6" fill="#4a5056"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#33383d"/><rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 8}" fill="${scr}"/><path d="M${x + 3} ${y + 3}h${w * 0.4}l-${w * 0.2} ${h - 8}h-${w * 0.2}z" fill="${WHITE}" opacity=".25"/>`;
  const bub = (x, y, w, h, tx, ty, s, size = 14) => lb(`<path d="M${tx < x ? x - w * 0.28 : x + w * 0.05} ${y}L${tx} ${ty}L${tx < x ? x - w * 0.05 : x + w * 0.28} ${y}Z" fill="${WHITE}"/><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${WHITE}"/>${T(x, y + size * 0.36, s, size)}`);

  // ---------- あかりの れきし ----------
  {
    const arc = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${glow(0, 0, 22, '#fff3c4')}<path d="M-30 0H-5M5 0H30" stroke="#2f3336" stroke-width="5"/><path d="M-5 0Q0 -9 5 0" stroke="${WHITE}" stroke-width="3.500" fill="none"/><circle r="3.500" fill="${WHITE}"/></g>`;
    const coil = 'M22 35q5.500 -20 11 0t11 0t11 0t11 0t11 0';
    const house = (x, y, w, h, c, r, win = '#ffe08a') => `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${c}"/><path d="M${x - 4} ${y - h}L${x + w / 2} ${y - h - w * 0.45}L${x + w + 4} ${y - h}Z" fill="${r}"/><rect x="${x + w / 2 - 5}" y="${y - h + 5}" width="10" height="9" fill="${win}"/>`;
    const c = (i, ...a) => cell('lights-history-' + i, ...a);
    add('lights-history', '320 420', 'あかりのれきし。1807ねんアークとう、1872ねんガスとう、1878ねんスワンとにほんのアークとう、1879ねんエジソン、1886ねんとうきょうでんとう、1910ねんタングステン、1921ねんにじゅうコイル、1938ねんけいこうとう、1980ねんでんきゅうがたけいこうとう、1989ねんあおいエルイーディー、2009ねんエルイーディーでんきゅう', `
      ${bg(420, '#b9a88c')}
      ${c(1, 3, 3, 101, 80, '#59657a', '#e8d6b4', '1807', ['デービーの', 'アークとう'], `<rect y="44" width="101" height="8" fill="#7a5f49"/><path d="M42 31V46M88 31V46" stroke="#b0835a" stroke-width="4"/>${arc(65, 31, 0.8)}${person(18, 49, 0.62, { top: '#3f4a5c', hair: '#6b4a35' })}`)}
      ${c(2, 107, 3, 102, 80, '#6d7f9c', '#e8d6b4', '1872', ['よこはまに', 'ガスとう'], `<path d="M0 52V28H10V22H36V30H52V52Z" fill="#a8674f"/><path d="M8 34h6v9h-6zM20 34h6v9h-6zM36 38h6v8h-6z" fill="#f0cf73"/><rect y="48" width="102" height="4" fill="#8a7a69"/>${glow(76, 18, 18)}<path d="M76 26V50" stroke="#2f3336" stroke-width="3.500"/><path d="M70 12H82L80 26H72Z" fill="#ffe9a8"/><path d="M68 12L76 5L84 12Z" fill="#2f3336"/><path d="M76 24q-4 -5 0 -10q4 5 0 10z" fill="#e09d62"/>`)}
      ${c(3, 212, 3, 105, 80, '#5b6b78', '#e8d6b4', '1878', ['スワンの', 'でんきゅう'], `<rect y="46" width="105" height="6" fill="#7a5f49"/>${glow(68, 20, 26)}${oldBulb(68, 48, 0.56)}`)}
      ${c(4, 3, 86, 130, 80, '#46536b', '#dcc7a6', '1878', ['にほんで', 'アークとう'], `<path d="M0 26H130V52H0Z" fill="#6a5a55"/><path d="M8 30h10v14H8zM112 30h10v14h-10z" fill="#46536b"/><rect y="47" width="130" height="5" fill="#8a6449"/>${arc(65, 32, 0.62)}${person(28, 50, 0.6, { top: '#8f5f8c' })}`)}
      ${lb(T(53, 103, '3がつ 25にち', 11.5, WHITE, 'start'))}
      ${c(5, 136, 86, 181, 80, '#5c7a74', '#dcc7a6', '1879', ['エジソンの でんきゅう', 'のちに たけの フィラメント'], `<rect y="46" width="181" height="6" fill="#7a5f49"/>${glow(66, 20, 24)}${oldBulb(66, 48, 0.55)}${next(98, 28, '#f0b27a')}${[118, 128].map((x, i) => `<path d="M${x} 52V0" stroke="${i ? '#7fae6a' : '#93c07b'}" stroke-width="7"/><path d="M${x - 4} 12h8M${x - 4} 28h8M${x - 4} 42h8" stroke="#567f48" stroke-width="1.800"/>`).join('')}${glow(156, 20, 24)}${oldBulb(156, 48, 0.55, '<path d="M-6 -24V-46Q-6 -58 0 -58T6 -46V-24" stroke="#a3722f" stroke-width="3.500" fill="none"/>')}`)}
      ${c(6, 3, 169, 116, 80, '#51617d', '#e8d6b4', '1886', ['とうきょうでんとう', 'かいぎょう'], `<rect y="46" width="116" height="6" fill="#6f7a5f"/><path d="M52 48V20H92V48Z" fill="#b5694f"/><path d="M49 20H95V15H49Z" fill="#8a4a3a"/><path d="M58 25h7v8h-7zM69 25h7v8h-7zM80 25h7v8h-7zM58 37h7v7h-7zM80 37h7v7h-7z" fill="#ffe08a"/><path d="M69 37h7v11h-7z" fill="#5b4636"/>${house(8, 48, 24, 14, '#d9c4a2', '#6f7f88')}<path d="M105 50V12M99 17H111M42 50V22" stroke="#8a6449" stroke-width="3"/><path d="M100 17Q72 6 43 24L22 30" stroke="#2f3336" stroke-width="1.200" fill="none"/>`)}
      ${c(7, 122, 169, 97, 80, '#7a8794', '#e8d6b4', '1910', ['のびる', 'タングステン'], `<rect y="44" width="97" height="8" fill="#5d6c75"/><path d="M4 28H34V38H4Z" fill="#c9d2d6"/><path d="M4 33H34V38H4Z" fill="#94a1a7"/><path d="M34 22H48V44H34Z" fill="#c9634e"/><path d="M42 22H48V44H42Z" fill="#a84c39"/><path d="M48 33H76" stroke="#fff3c4" stroke-width="1.800"/><circle cx="80" cy="30" r="14" fill="#b0835a"/><circle cx="80" cy="30" r="10" fill="#fbe7a6"/><circle cx="80" cy="30" r="7" fill="none" stroke="#c9a24a" stroke-width="1.200"/><circle cx="80" cy="30" r="3.500" fill="#8a6449"/>`)}
      ${c(8, 222, 169, 95, 80, '#5b6b78', '#e8d6b4', '1921', ['にじゅう コイル', '（みうら）'], `${glow(52, 36, 34)}<path d="M8 52L24 35M80 35L94 52" stroke="#c9d2d6" stroke-width="3"/><path d="${coil}" stroke="#c98f3c" stroke-width="7" fill="none"/><path d="${coil}" stroke="#ffe08a" stroke-width="7" stroke-dasharray="1.800 1.400" fill="none"/>`)}
      ${c(9, 3, 252, 181, 80, '#8fa9b0', '#dcc7a6', '1938', ['けいこうとう（アメリカ）', 'にほんは 1940ねん'], `<rect y="46" width="181" height="6" fill="#7f8b7c"/><path d="M56 17L30 52H176L150 17Z" fill="${WHITE}" opacity=".35"/><path d="M74 0V8M132 0V8" stroke="#5d6c75" stroke-width="2.500"/><path d="M52 7H154V13H52Z" fill="#5d6c75"/><path d="M56 13H150V19H56Z" fill="#fdfdf2"/><path d="M52 12h6v8h-6zM148 12h6v8h-6z" fill="#a9b3b7"/><path d="M76 41h54v3H76zM82 44v8M124 44v8" stroke="#8a6449" stroke-width="3" fill="#8a6449"/><path d="M92 40l10 -4l10 4z" fill="#c9634e"/>`)}
      ${c(10, 187, 252, 130, 80, '#7b8c74', '#dcc7a6', '1980', ['でんきゅうがた', 'けいこうとう'], `<rect y="46" width="130" height="6" fill="#8a6449"/>${glow(74, 22, 30, WHITE)}<g transform="translate(74 49) scale(.55)"><circle cy="-53" r="27" fill="${WHITE}"/><path d="M10 -78A27 27 0 0 1 8 -27Q28 -52 10 -78Z" fill="#d6dfe0"/><path d="M-14 -31H14L11 -20H-11Z" fill="#e5dfcf"/>${screw}</g>`)}
      ${c(11, 3, 335, 155.5, 82, '#33415c', '#e8d6b4', '1989', ['あおい エルイーディーが', 'できる'], `<rect y="48" width="156" height="6" fill="#55617a"/>${glow(86, 24, 40, '#6fb3ff')}<path d="M80 34V50M92 34V46" stroke="#c9d2d6" stroke-width="2.500"/><path d="M75 31V19A11 11 0 0 1 97 19V31Z" fill="#5a9df0"/><path d="M90 9A11 11 0 0 1 97 19V31H89Z" fill="#3b7bd0"/><rect x="72" y="29" width="28" height="5" rx="2" fill="#8fc0f5"/><circle cx="85" cy="20" r="4.500" fill="${WHITE}"/>`)}
      ${c(12, 161.5, 335, 155.5, 82, '#e3cfa9', '#dcc7a6', '2009', ['エルイーディー', 'でんきゅう'], `<rect y="48" width="156" height="6" fill="#a9825c"/>${glow(80, 18, 34, WHITE)}${ledBulb(80, 50, 0.6)}<path d="M118 30h26v18h-26z" fill="#c9634e"/><path d="M118 30h26v6h-26z" fill="#e09d62"/>`)}`);
  }

  // ---------- 「でんき」は でんきとう ----------
  add('lights-words', '320 244', 'へやのあかりを「でんき」とよぶのは、「でんきとう」をみじかくしたいいかた', `
    ${room(244, 178, '#d9c7ab', '#b8946b')}
    <path d="M146 58L70 244H320V170L252 58Z" fill="#fff0b8" opacity=".5"/>
    <rect x="36" y="18" width="56" height="50" rx="3" fill="#3f4d6b"/><path d="M64 18V68M36 43H92" stroke="${WHITE}" stroke-width="3"/><circle cx="78" cy="30" r="5" fill="#f2e3a8"/>
    <rect x="190" y="0" width="18" height="7" rx="2" fill="#a9b3b7"/><path d="M199 6V30" stroke="#5d6c75" stroke-width="2.500"/><ellipse cx="199" cy="58" rx="66" ry="14" fill="#fff3c4" opacity=".6"/><path d="M148 56C150 38 172 28 199 28S248 38 250 56Q199 66 148 56Z" fill="${WHITE}"/><path d="M214 29C236 33 249 42 250 56Q230 60 214 61Q232 46 214 29Z" fill="#dfe0d8"/><ellipse cx="199" cy="57.500" rx="42" ry="4.500" fill="#ffe58f"/>
    <rect x="298" y="112" width="13" height="19" rx="2" fill="${WHITE}"/><rect x="301" y="116" width="7" height="11" rx="1" fill="#c9d2d6"/>
    ${shadow(104, 205, 24)}${shadow(272, 205, 28)}
    ${person(104, 204, 1.55, { top: '#6a98bd', bottom: '#5a5f70', mouth: 'M-1.800 -27.600Q0 -24 1.800 -27.600Z', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L13 -28" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="14" cy="-29" r="1.800" fill="#f3cfae"/>' })}
    ${person(272, 204, 1.95, { top: '#5f9f7f', bottom: '#8a7a69', long: true, hair: '#4a3b30', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L14 -34" stroke="#5f9f7f" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="15" cy="-36" r="1.800" fill="#f3cfae"/>' })}
    ${bub(78, 104, 118, 32, 100, 136, 'でんき つけて', 14)}
    ${tag(199, 94, 'でんきとう', 199, 58, 14)}
    ${lb(`<rect x="56" y="214" width="208" height="24" rx="12" fill="${WHITE}"/>${T(66, 231, 'でんき', 15, '#b8503c', 'start', 700)}${T(112, 231, 'とう', 15, '#a39b8c', 'start')}`)}<path d="M111 226H143" stroke="#c9634e" stroke-width="2"/>${next(152, 226)}${lb(T(212, 231, '「でんき」', 15, '#b8503c', 'middle', 700))}`);

  // ---------- ひっかけシーリング ----------
  add('lights-ceiling-rosette', '320 270', 'てんじょうのしろいちいさなきぐ（ひっかけシーリング）に、あかりをさしこんでひねるだけでつけられる', `
    ${bg(270, '#dfe9dc')}<path d="M0 0H320V34H0Z" fill="#c9b48f"/><path d="M0 28H320V34H0Z" fill="#efe3cc"/>
    <path d="M0 14H146V28" stroke="#6f7f88" stroke-width="4" fill="none"/><path d="M0 8H174V28" stroke="#4a5359" stroke-width="4" fill="none"/>
    <rect x="18" y="146" width="64" height="72" rx="4" fill="${WHITE}"/><rect x="23" y="151" width="54" height="62" fill="#a9d0e0"/><path d="M50 151V213M23 182H77" stroke="${WHITE}" stroke-width="3"/>
    <rect y="248" width="320" height="22" fill="#d8bd97"/><rect y="244" width="320" height="5" fill="${WHITE}"/>
    <path d="M116 34H204V52Q204 58 198 58H122Q116 58 116 52Z" fill="#fffef9"/><path d="M186 34H204V52Q204 58 198 58H180Q186 54 186 48Z" fill="#cdd3d2"/><path d="M142 47H156V58H142ZM164 47H178V58H164Z" fill="#5d6c75"/>
    <path d="M144 98V82H154V86H149V98ZM176 98V82H166V86H171V98Z" fill="#c9a24a"/>
    <path d="M160 126V172" stroke="#5d6c75" stroke-width="4"/>
    <path d="M128 98H192V114Q192 124 180 126H140Q128 124 128 114Z" fill="#eef0ec"/><path d="M178 98H192V114Q192 124 180 126H168Q178 120 178 110Z" fill="#bcc5c5"/>
    <path d="M102 226C104 192 128 170 160 170S216 192 218 226Q160 240 102 226Z" fill="#e09d62"/><path d="M178 173C202 182 217 200 218 226Q198 231 180 232.500Q200 200 178 173Z" fill="#c47f45"/><path d="M116 212C119 196 130 184 144 179" stroke="#f3c9a0" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="160" cy="228" rx="50" ry="5" fill="#fbe7a6"/>
    ${arrow(107, 66, 0, 26, '#c9634e', 8)}
    <path d="M124 134Q160 154 194 137" stroke="#c9634e" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M190 128L206 129L197 143Z" fill="#c9634e"/>
    <path d="M320 126L262 108L258 132L320 164Z" fill="#6a98bd"/><path d="M258 132L320 164V152L260 122Z" fill="#4f7fa8"/>
    <path d="M264 106L226 97Q208 92 194 96Q184 99 188 105L214 110L190 109Q182 112 188 117L214 119L194 119Q187 123 194 127Q224 133 260 134Z" fill="#f3cfae"/><path d="M214 110L190 109M214 119L194 119" stroke="#dba887" stroke-width="1.800" fill="none"/>
    ${tag(258, 60, 'ひっかけシーリング', 196, 46, 11.5)}
    ${tag(58, 82, '1 さしこむ', null, null, 13)}${tag(256, 190, '2 ひねる', null, null, 13)}
    ${tag(54, 236, 'あかり', 110, 220, 13)}`);

  // ---------- でんきゅうの はこ ----------
  add('lights-bulb-label', '320 256', 'でんきゅうのはこには、ねじのふとさ、あかるさ、ひかりのいろ、じゅみょうがかいてある', `
    ${bg(256, '#dcebee')}<rect y="206" width="320" height="50" fill="#c9a27c"/><rect y="206" width="320" height="6" fill="#ddbb95"/>
    <rect x="0" y="22" width="320" height="7" fill="#b99b76" opacity=".5"/>
    ${shadow(156, 224, 74, 9)}
    <path d="M206 40L224 48V214L206 224Z" fill="#c4843f"/><path d="M118 32H224V48L206 40H100Z" fill="#f3cf9f"/>
    <rect x="100" y="40" width="106" height="184" fill="#f8efdc"/><rect x="100" y="40" width="106" height="36" fill="#e09d62"/>
    ${T(157, 64, 'でんきゅういろ', 13, INK, 'middle', 700)}
    ${T(112, 102, 'E26', 19, INK, 'start', 700)}${T(112, 126, '60がた そうとう', 12, INK, 'start')}${T(112, 151, '810 lm', 18, INK, 'start', 700)}${T(112, 175, '7.4 W', 14, INK, 'start')}${T(112, 203, '40,000じかん', 13, INK, 'start', 700)}
    <path d="M112 109H198M112 133H198M112 158H198M112 183H198" stroke="#d9c4a2" stroke-width="1.500"/>
    ${glow(272, 156, 42, WHITE)}${shadow(272, 224, 24, 4)}${ledBulb(272, 224, 1.15)}
    <path d="M261.600 238H282.400M261.600 233V243M282.400 233V243" stroke="#8a4a3a" stroke-width="2"/>
    ${tag(50, 59, 'ひかりの いろ', 105, 59, 11.5)}${tag(50, 96, 'ねじの ふとさ', 106, 96, 11.5)}${tag(50, 145, 'あかるさ', 106, 145)}${tag(50, 198, 'じゅみょう', 106, 198)}`);

  // ---------- でんきゅうの ねつ ----------
  {
    const hot = (x, y, r) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0q-6 -7 0 -13t0 -13" stroke="#d9694f" stroke-width="3.400" fill="none" stroke-linecap="round"/>`;
    add('lights-heat', '320 252', 'むかしのでんきゅうはねつがまわりにでる。エルイーディーでんきゅうはねつがうしろにたまるので、くびがふとい', `
      ${bg(252, '#5b6880')}<path d="M160 0H320V252H160Z" fill="#54707a"/><rect y="206" width="320" height="46" fill="#9a7350"/><rect y="206" width="320" height="6" fill="#b98d63"/>
      ${glow(80, 98, 72)}${glow(212, 116, 50, '#fff6dc')}
      ${oldBulb(80, 196, 1.5, '<path d="M-5 -24V-46M5 -24V-46" stroke="#a3722f" stroke-width="1.500"/><path d="M-9 -46q2 -7 4.500 0t4.500 0t4.500 0t4.500 0" stroke="#d9694f" stroke-width="2.200" fill="none"/>')}
      ${[[80, 66, 0], [36, 84, -45], [124, 84, 45], [32, 122, -85], [126, 122, 85], [48, 156, -125], [112, 156, 125]].map(a => hot(...a)).join('')}
      ${ledBulb(212, 196, 1.3)}
      <path d="M184 130H240C238 149 228 156 225 168H199C196 156 186 149 184 130Z" fill="#c9634e" opacity=".55"/>
      ${[[200, 152], [212, 152], [224, 152]].map(([x, y]) => `<path d="M${x} ${y}q-4 -5 0 -9t0 -9" stroke="#fff0e0" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}
      <path d="M58 190H102V208H58ZM190 190H234V208H190Z" fill="#4a3b30"/><path d="M58 190H102V194H58ZM190 190H234V194H190Z" fill="#7a5f49"/>
      ${tag(80, 20, 'ねつが まわりに でる', null, null, 12)}${tag(240, 20, 'ねつが うしろに たまる', null, null, 11.5)}
      ${tag(271, 184, 'くびが ふとい', 229, 154, 11.5)}
      ${lb(T(80, 236, 'むかしの でんきゅう', 13.5, WHITE) + T(240, 236, 'エルイーディー でんきゅう', 12, WHITE))}`);
  }

  // ---------- かべと ひかり・でんぱ ----------
  add('wifi-bluetooth-infrared', '320 262', 'リモコンのひかりはかべをとおらない。ワイファイのでんぱはかべをとおりぬける', `
    ${bg(262, '#f3e6d6')}<path d="M168 0H320V262H168Z" fill="#dfe9dc"/><rect y="226" width="320" height="36" fill="#d8bd97"/><rect y="222" width="320" height="5" fill="${WHITE}"/>
    ${shadow(40, 236, 26)}${person(40, 236, 2.1, { top: '#6a98bd', bottom: '#5a5f70', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L16 -27" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
    ${remote(82, 176, 0.36, 90, '#ff8a75')}<circle cx="75" cy="178" r="4" fill="#f3cfae"/>
    <path d="M104 176H146" stroke="#d9694f" stroke-width="4" stroke-dasharray="8 6"/>
    <rect x="152" width="16" height="262" fill="#b99b76"/><rect x="152" width="5" height="262" fill="#d3b996"/>
    <path d="M139 167L153 185M153 167L139 185" stroke="#c9634e" stroke-width="5" stroke-linecap="round"/>
    ${tv(212, 150, 82, 52)}<path d="M200 208H306V228H200Z" fill="#a9825c"/><path d="M200 208H306V212H200Z" fill="#c9a27c"/>
    <path d="M14 98H92V104H14ZM24 104v8M82 104v8" fill="#b0835a" stroke="#b0835a" stroke-width="4"/>${router(54, 98)}
    ${[[92, 12], [110, 17], [129, 22], [186, 27], [206, 32], [226, 37]].map(([x, r]) => wave(x, 74, r, '#4f8fc4', 4)).join('')}
    <rect x="250" y="44" width="40" height="60" rx="6" fill="#4a5056"/><rect x="254" y="50" width="32" height="46" rx="2" fill="#a9d6ea"/><path d="M254 50h18l-16 46h-2z" fill="${WHITE}" opacity=".35"/><path d="M262 73A11 11 0 0 1 278 73M266 78A6 6 0 0 1 274 78" stroke="#4f7fa8" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="270" cy="83" r="2.400" fill="#4f7fa8"/><path d="M236 104H306V110H236Z" fill="#b0835a"/>
    ${tag(54, 32, 'ワイファイ', 54, 80)}${tag(270, 24, 'とどく', null, null, 14)}${tag(160, 20, 'かべ', 160, 44)}
    ${tag(92, 134, 'みえない ひかり', 122, 175)}${tag(104, 214, 'リモコン', 82, 184)}${tag(244, 132, 'ひかりは とどかない', null, null, 11.5)}`);

  // ---------- ひかりの あいず（NEC方式の じっさいの 長さの わりあい） ----------
  {
    const k = 4.4, bits = (x, a, c) => { let s = ''; for (const b of a) { s += `M${x.toFixed(1)} 144h2.500v26h-2.500z`; x += (b === '1' ? 2.25 : 1.125) * k; } return [`<path d="${s}" fill="${c}"/>`, x]; };
    const x0 = 11, [m, x2] = bits(x0 + 13.5 * k, '0010000011011111', '#8fc4ea'), [b, x3] = bits(x2, '0100100010110111', '#f0c95a');
    add('remote-signal-code', '320 262', 'ボタンを1かいおすと、ながいひかりのあと、メーカーのばんごう、ボタンのばんごうのじゅんにピカピカする', `
      ${room(262, 112, '#dfe9dc', '#d8bd97')}
      <path d="M14 98H112V114H14Z" fill="#a9825c"/><path d="M14 98H112V102H14Z" fill="#c9a27c"/>${tv(20, 28, 86, 60)}<circle cx="63" cy="85.500" r="2.200" fill="#c9634e"/>
      ${shadow(286, 124, 22)}${person(286, 124, 1.9, { top: '#c9634e', bottom: '#4f6f8c', arm: '<path d="M-6 -21.500L-15 -25M6 -21.500L8.600 -13.500" stroke="#c9634e" stroke-width="3.600" stroke-linecap="round"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
      ${remote(248, 73, 0.36, -90, '#ff8a75')}<circle cx="255" cy="76" r="4" fill="#f3cfae"/>
      <path d="M226 73L110 82" stroke="#d9694f" stroke-width="4" stroke-dasharray="3 5 3 5 12 5"/>
      <path d="M4 134H316V178H4Z" fill="#3b4557"/><path d="M4 134H316V138H4Z" fill="#55617a"/>
      <path d="M${x0} 144h${9 * k}v26h-${9 * k}z" fill="#ff8a75"/><path d="M${x0} 144h${9 * k}v7h-${9 * k}z" fill="#ffc0ae"/>${m}${b}<path d="M${x3.toFixed(1)} 144h2.500v26h-2.500z" fill="${WHITE}"/>
      <path d="M12 184v5H64v-5M72 184v5H184v-5M190 184v5H310v-5" stroke="#8a6449" stroke-width="2" fill="none"/>
      ${tag(44, 206, '1 いまから', null, null, 11.5)}${tag(128, 206, '2 メーカー', null, null, 13)}${tag(250, 206, '3 ボタン', null, null, 13)}
      ${tag(170, 40, 'みえない ひかり', 168, 77.5, 11.5)}
      ${T(160, 244, 'ぜんぶで やく 0.07びょう', 15, '', 'middle', 700)}`);
  }

  // ---------- ボタンの した ----------
  add('remote-buttons', '320 264', 'ボタンのうらのくろいゴムのまるが、きばんのくしのかたちの2ほんのせんをつなぐ', `
    ${bg(264, '#e2d2b8')}<path d="M0 88H320V250H0Z" fill="#8b979e"/><path d="M0 250H320V264H0Z" fill="#4a5056"/>
    <path d="M0 84H96V104H0ZM224 84H320V104H224Z" fill="#5d656c"/><path d="M0 84H96V89H0ZM224 84H320V89H224Z" fill="#7b858c"/>
    <path d="M10 262V150L56 138H264L310 150V262Z" fill="#59646b" opacity=".6"/>
    <path d="M62 146H258L304 244H16Z" fill="#4d9270"/><path d="M16 244H304V252H16Z" fill="#33704f"/>
    <g fill="none" stroke="#f0c95a" stroke-width="5" stroke-linejoin="round"><path d="M44 164H224M96 164L83 214M132 164L124 214M168 164L167 214M204 164L210 214"/><path d="M96 230H276M116 230L118 178M154 230L152 178M192 230L186 178M230 230L220 178"/></g>
    <ellipse cx="160" cy="197" rx="62" ry="24" fill="#1f2326" opacity=".28"/>
    <path d="M24 106H74C88 106 94 98 98 84C104 64 118 60 160 60S216 64 222 84C226 98 232 106 246 106H296V116H240C222 116 214 108 208 98H112C106 108 98 116 80 116H24Z" fill="#c9634e"/><path d="M104 78C110 64 124 63 160 63S208 64 214 76Q160 68 104 78Z" fill="#e08e7a"/><path d="M210 66C220 72 220 82 224 90C228 100 236 106 246 106H296V116H240C222 116 214 108 208 98Q214 84 210 66Z" fill="#a84c39"/>
    <path d="M118 98H202V112Q160 126 118 112Z" fill="#23272a"/><ellipse cx="160" cy="112" rx="42" ry="8" fill="#3f464b"/>
    <path d="M146 0C143 20 142 36 146 48Q150 60 162 60T178 48C182 36 184 20 182 0Z" fill="#f3cfae"/><path d="M170 0C174 20 174 42 166 60Q175 57 178 48C182 36 184 20 182 0Z" fill="#dfb08e"/><path d="M151 40Q151 32 160 32T170 40L168 50Q161 56 154 50Z" fill="#f9e3d6"/>
    ${arrow(126, 50, 180, 24, '#e09d62', 9)}${arrow(160, 148, 180, 16, '#f0b27a', 9)}
    ${tag(266, 40, 'ゴム', 214, 84, 13)}${tag(262, 134, 'くろい まる', 196, 106, 13)}
    ${tag(74, 134, 'くしの かたちの せん', 88, 164, 11.5)}${tag(284, 212, 'きばん', 270, 240, 11.5)}`);

  // ---------- リモコンと ブルートゥースの れきし ----------
  {
    const c = (i, x, y, ...a) => cell('remote-bluetooth-history-' + i, 3 + x * 159, 3 + y * 103.5, 155, 100, ...a);
    const oldTv = (x, y, s, scr = '#cfe0dc') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20 0L-24 12M20 0L24 12" stroke="#6b4a35" stroke-width="4"/><rect x="-32" y="-44" width="64" height="46" rx="5" fill="#8a6449"/><path d="M-32 -6H32V-3Q32 2 27 2H-27Q-32 2 -32 -3Z" fill="#6b4a35"/><rect x="-27" y="-39" width="42" height="33" rx="8" fill="${scr}"/><circle cx="23" cy="-32" r="4" fill="#e5cf9f"/><circle cx="23" cy="-20" r="4" fill="#e5cf9f"/></g>`;
    const floor = (f, y = 60) => `<rect y="${y}" width="155" height="${72 - y}" fill="${f}"/>`;
    const A = '#f0dfbd', B = '#e3cfa9';
    add('remote-bluetooth-history', '320 417', 'リモコンとブルートゥースのれきし。1898ねんテスラのでんぱのふね、1942ねんラマーとアンタイルのとっきょ、1950ねんひものリモコン、1955ねんひかりのリモコン、1956ねんちょうおんぱ、1977ねんにほんさいしょのせきがいせん、1980ねんだいせきがいせんがふつうに、1996ねん「ブルートゥース」となづける', `
      ${bg(417, '#a9b39c')}
      ${c(1, 0, 0, '#b8c9cf', A, '1898', ['テスラの でんぱの ふね'], `<path d="M0 50H155V72H0Z" fill="#6a98bd"/><path d="M0 50H155V54H0Z" fill="#9cc0d8"/><path d="M62 48H132L122 62H72Z" fill="#5d6c75"/><path d="M62 48H132L130 52H65Z" fill="#8d9ca4"/><path d="M84 40H110V48H84Z" fill="#c9634e"/><path d="M97 40V16" stroke="#3a3f42" stroke-width="2.500"/><circle cx="97" cy="15" r="3" fill="#e5b844"/>${wave(54, 32, 7, '#e09d62', 2.5)}${wave(66, 32, 11, '#e09d62', 2.5)}${wave(78, 32, 15, '#e09d62', 2.5)}<path d="M10 40H42V60H10Z" fill="#8a6449"/><path d="M10 40H42V44H10Z" fill="#b0835a"/><path d="M34 40V26" stroke="#3a3f42" stroke-width="2.500"/><circle cx="20" cy="51" r="4" fill="#e5cf9f"/>`)}
      ${c(2, 1, 0, '#c3b3a0', A, '1942', ['ラマーと アンタイルの', 'のりかえの とっきょ'], `${floor('#8a6449', 62)}${person(66, 70, 1.05, { top: '#8f5f8c', bottom: '#5a4a6b', long: true, hair: '#3f3029' })}${person(24, 70, 1.05, { top: '#4f6f8c', hair: '#6b4a35' })}<path d="M88 14H148V56H88Z" fill="#f8efdc"/><path d="M93 48h50M93 41h50M93 34h50M93 27h50M93 20h50" stroke="#d9c4a2" stroke-width="1.500"/><path d="M95 41h7v-14h9v21h8v-28h8v14h8v7h7" stroke="#c9634e" stroke-width="3" fill="none" stroke-linejoin="round"/>`)}
      ${c(3, 0, 1, '#d5dcc8', B, '1950', ['ひもの リモコン', '（ゼニス）'], `${floor('#c9a27c', 54)}${oldTv(112, 46, 0.86)}<path d="M96 52C84 74 62 52 50 66C40 74 34 58 32 48" stroke="#3a3f42" stroke-width="2.500" fill="none"/><path d="M22 28Q22 24 26 24H38Q42 24 42 28V46Q42 50 38 50H26Q22 50 22 46Z" fill="#5d6c75"/><circle cx="32" cy="32" r="3.500" fill="#e5b844"/><circle cx="32" cy="42" r="3.500" fill="#c9634e"/>`)}
      ${c(4, 1, 1, '#7d8a99', B, '1955', ['ひかりの リモコン', '（ポリー）'], `${floor('#6f6259', 58)}<path d="M50 42L92 14V44Z" fill="#fff0b0" opacity=".75"/>${oldTv(116, 50, 0.86, '#9fb8bd')}<circle cx="94" cy="19" r="3.500" fill="#fff0b0"/><path d="M22 36H46L52 34V48L46 46H36L32 62H22L26 46H22Z" fill="#5f9f7f"/><path d="M46 36L52 34V48L46 46Z" fill="#fff0b0"/><path d="M22 36H46V39H22Z" fill="#86bd9f"/>`)}
      ${c(5, 0, 2, '#e6d3c4', A, '1956', ['ちょうおんぱ（アドラー）', '「クリッカー」'], `${floor('#b98d63', 58)}${oldTv(118, 50, 0.82)}<path d="M8 40Q8 34 14 34H44Q50 34 50 40V52Q50 58 44 58H14Q8 58 8 52Z" fill="#c9d2d6"/><path d="M8 50H50V52Q50 58 44 58H14Q8 58 8 52Z" fill="#94a1a7"/><path d="M15 30h7v5h-7zM26 32h7v3h-7zM37 30h7v5h-7z" fill="#c9634e"/><path d="M13 45H45" stroke="#5d6c75" stroke-width="3"/>${wave(58, 44, 7, '#4f7fa8', 2.5)}${wave(68, 42, 11, '#4f7fa8', 2.5)}${wave(78, 40, 15, '#4f7fa8', 2.5)}`)}
      ${c(6, 1, 2, '#cddde0', A, '1977', ['にほん さいしょの', 'せきがいせん', '（エスエムケー）'], `${floor('#a9825c', 58)}<path d="M66 40H120" stroke="#d9694f" stroke-width="3" stroke-dasharray="6 4"/>${remote(40, 42, 0.44, 90, '#ff8a75')}<path d="M122 28H140V54H122Z" fill="#4a5056"/><circle cx="128" cy="40" r="5" fill="#7a2f2f"/><circle cx="126.500" cy="38.500" r="1.600" fill="#e3aab2"/>`, 41)}
      ${c(7, 0, 3, '#e8dfc6', B, '1980ねんだい', ['せきがいせんが', 'ふつうに'], `${floor('#c9a27c', 58)}<path d="M96 52H148V62H96Z" fill="#a9825c"/>${tv(100, 18, 44, 30)}${person(26, 70, 0.95, { top: '#e5b844', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L14 -25" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/>' })}${remote(44, 45, 0.2, 90, '#ff8a75')}<path d="M57 44L98 42" stroke="#d9694f" stroke-width="3" stroke-dasharray="6 4"/>`)}
      ${c(8, 1, 3, '#b9cbd9', B, '1996', ['「ブルートゥース」と', 'なづける'], `${floor('#8a9ba6', 62)}<path d="M36 38H78V62H36Z" fill="#4a5056"/><path d="M39 41H75V59H39Z" fill="#a9d6ea"/><path d="M30 62H84L80 67H34Z" fill="#76838a"/>${wave(88, 46, 7, '#4f7fa8', 2.5)}${wave(98, 46, 10, '#4f7fa8', 2.5)}<path d="M116 28h4v-10h4v10h10q3 0 3 3v32q0 3 -3 3h-15q-3 0 -3 -3z" fill="#3b5f8c"/><path d="M119 32h15v11h-15z" fill="#cfe3c4"/><path d="M120 48h3v3h-3zM125.500 48h3v3h-3zM131 48h3v3h-3zM120 54h3v3h-3zM125.500 54h3v3h-3zM131 54h3v3h-3z" fill="${WHITE}"/>`)}`);
  }

  // ---------- ワイファイの れきし ----------
  {
    const c = (i, x, y, w, ...a) => cell('wifi-history-' + i, 3 + x * 159, 3 + y * 103.5, w, 100, ...a);
    const A = '#f0dfbd', B = '#e3cfa9', fl = (f, y = 58, w = 155) => `<rect y="${y}" width="${w}" height="${72 - y}" fill="${f}"/>`;
    const lap = (x, y, s, col = '#4a5056') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-21 -28H21V0H-21Z" fill="${col}"/><path d="M-18 -25H18V-3H-18Z" fill="#a9d6ea"/><path d="M-27 0H27L23 5H-23Z" fill="#8d9ca4"/></g>`;
    const crt = (x, y) => `<rect x="${x - 17}" y="${y - 28}" width="34" height="25" rx="2" fill="#e5dfcf"/><rect x="${x - 13}" y="${y - 24}" width="26" height="17" fill="#4f7f73"/><path d="M${x - 9} ${y - 19}h12M${x - 9} ${y - 14}h17" stroke="#cfe3c4" stroke-width="1.800"/><path d="M${x - 21} ${y - 3}h42v7h-42z" fill="#c4baa4"/><path d="M${x + 14} ${y - 28}v-9" stroke="#5d6c75" stroke-width="2"/>`;
    const w3 = (x, y, col = '#4f7fa8') => wave(x, y, 6, col, 2.5) + wave(x + 9, y, 10, col, 2.5) + wave(x + 18, y, 14, col, 2.5);
    add('wifi-history', '320 417', 'ワイファイのれきし。1985ねんアメリカがめんきょなしのでんぱのみちをひらく、1987ねんオランダでむせんでつなぐじつえん、1996ねんシロのこだまにつよいとっきょ、1997ねんきまり802.11、1999ねん「ワイファイ」のなまえとアップルのエアポート、2018ねんワイファイ6などのばんごう、2022ねんにほんで6ギガがつかえる', `
      ${bg(417, '#9fb0b6')}
      ${c(1, 0, 0, 314, '#cfe0e6', A, '1985', ['アメリカが めんきょ なしの', 'でんぱの みちを ひらく'], `${cloud(250, 16, 0.6)}<path d="M0 44H314V72H0Z" fill="#a9c79a"/><path d="M58 46H314V72H40Z" fill="#7b868c"/><path d="M60 52H314M54 62H314" stroke="#f2ead6" stroke-width="1.500" stroke-dasharray="12 8"/><path d="M40 60L54 14L68 60M45 44H63M49 30H59" stroke="#c9634e" stroke-width="3" fill="none"/>${w3(70, 20, '#e09d62')}<path d="M174 30h9v34h-9z" fill="#4a5056"/><path transform="translate(178 34) rotate(-62)" d="M0 -3H62V3H0Z" fill="${WHITE}"/><path transform="translate(178 34) rotate(-62)" d="M8 -3h10v6H8zM28 -3h10v6H28zM48 -3h10v6H48z" fill="#c9634e"/>${[[118, 49], [196, 57], [246, 67], [276, 49]].map(([x, y]) => `<path d="M${x} ${y}q5 -8 10 0t10 0t10 0" stroke="#ffd98a" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}`)}
      ${c(2, 0, 1, 155, '#e6dcc6', B, '1987', ['オランダで むせんで つなぐ', 'じつえん（エヌシーアール）'], `${fl('#a9825c', 54)}${crt(38, 52)}${crt(124, 52)}${w3(66, 36, '#e09d62')}`)}
      ${c(3, 1, 1, 155, '#d5dcc8', B, '1996', ['シロの こだまに つよい', 'とっきょ'], `<path d="M40 0H155L143 12H40ZM143 12L155 0V72L143 60Z" fill="#b9c4a8"/>${fl('#c9a27c', 60)}<path d="M52 60V36" stroke="#5d6c75" stroke-width="3"/><circle cx="52" cy="33" r="4" fill="#c9634e"/><path d="M58 32H120" stroke="#4f7fa8" stroke-width="3"/><path d="M58 30L92 12L120 28M58 38L88 60L120 42" stroke="#8fb3cf" stroke-width="2.500" stroke-dasharray="5 4" fill="none"/>${lap(130, 52, 0.42)}`)}
      ${c(4, 0, 2, 155, '#c3d0d6', A, '1997', ['きまり 802.11 が', 'できる'], `${fl('#8a6449', 58)}<path d="M92 8L132 14L125 60L85 54Z" fill="${WHITE}"/><path d="M96 16l30 4.500M94.500 25l30 4.500M93 34l30 4.500M91.500 43l16 2.500" stroke="#a9b6bc" stroke-width="2.500"/><circle cx="115" cy="49" r="6" fill="#c9634e"/>${person(56, 70, 1.05, { top: '#5f9f7f', hair: '#6b4a35' })}${person(24, 70, 1.05, { top: '#8f5f8c', long: true })}`)}
      ${c(5, 1, 2, 155, '#ecdcc4', A, '1999', ['「ワイファイ」の なまえ、', 'アップルの エアポート'], `${fl('#c9a27c', 56)}<path d="M20 56C20 40 28 34 40 34S60 40 60 56Z" fill="#dfe5e7"/><path d="M44 34C54 36 60 44 60 56H50Q52 42 44 34Z" fill="#b3bfc4"/><circle cx="35" cy="49" r="2" fill="#5f9f7f"/>${w3(70, 38)}<path d="M104 18Q104 13 109 13H141Q146 13 146 18V50H104Z" fill="#e09d62"/><path d="M109 18H141V46H109Z" fill="#a9d6ea"/><path d="M98 50H152Q152 60 142 60H108Q98 60 98 50Z" fill="#f3e6d6"/><path d="M98 50H152V54H98Z" fill="#e09d62"/>`)}
      ${c(6, 0, 3, 155, '#d3dfcd', B, '2018', ['ワイファイ 6 などの', 'ばんごう'], `${fl('#a9825c', 60)}${[[62, 13, 4, '#8fa3ad'], [92, 17, 5, '#6a98bd'], [126, 21, 6, '#5f9f7f']].map(([x, h, n, f]) => `<path d="M${x - 13} 60v-${h * 2}q0 -5 5 -5h16q5 0 5 5v${h * 2}z" fill="${f}"/>${T(x, 53, n, 20, WHITE, 'middle', 700)}`).join('')}${router(28, 60, 0.75)}`)}
      ${c(7, 1, 3, 155, '#c9d9e6', B, '2022', ['にほんで 6ギガが', 'つかえる'], `<path d="M0 60L22 38L44 60Z" fill="#8fb0c4"/>${fl('#9fbf90', 60)}<path d="M50 28H146V64H50Z" fill="#f8efdc"/><path d="M40 30L58 8H138L156 30Z" fill="#5d6c75"/><path d="M40 30H156V34H40Z" fill="#4a5359"/>${router(74, 62, 0.62)}${wave(94, 50, 6, '#4f7fa8', 2.5)}${wave(102, 50, 9, '#4f7fa8', 2.5)}<path d="M118 42h13v20h-13z" fill="#4a5056"/><path d="M120 45h9v13h-9z" fill="#a9d6ea"/>`)}`);
  }

  // ---------- リモコンの ことば ----------
  {
    const box = (x, c) => `<rect x="${x}" y="30" width="96" height="112" fill="${c}"/><rect x="${x}" y="30" width="96" height="6" fill="${INK}" opacity=".12"/>`;
    const l2 = (x, a, b, d) => T(x, 172, a, 14.5, '', 'middle', 700) + T(x, 193, b, 12) + T(x, 209, d, 12);
    add('remote-words', '320 228', 'リモコンはリモートコントロールをみじかくしたことば、ラジコンはおもちゃのなまえ、せきがいせんはあかのそとのひかり', `
      ${bg(228, '#dfe9dc')}<rect x="4" y="22" width="312" height="200" rx="5" fill="#b0835a"/><rect x="4" y="22" width="312" height="6" rx="3" fill="#cfa47a"/>
      ${box(10, '#f3e6d6')}${box(112, '#dcebee')}${box(214, '#4b5468')}
      <path d="M4 142H316V148H4Z" fill="#cfa47a"/><path d="M10 152H106V216H10ZM112 152H208V216H112ZM214 152H310V216H214Z" fill="#f3e2c4"/>
      ${shadow(58, 140, 22, 3)}${remote(58, 90, 0.92, 0, '#ff8a75')}
      ${shadow(160, 140, 42, 3)}<path d="M190 82V48" stroke="#4a5056" stroke-width="2"/><circle cx="190" cy="47" r="3" fill="#e5b844"/><path d="M118 88Q118 78 128 78H194Q204 78 204 90V130H118Z" fill="#e09d62"/><path d="M118 114H204V130H118Z" fill="#c9634e"/><path d="M118 110H204V114H118Z" fill="${WHITE}"/><path d="M124 86h14v16h-14zM143 86h14v16h-14zM162 86h14v16h-14zM181 86h18v16h-18z" fill="#a9d6ea"/><path d="M124 86h7l-7 9zM143 86h7l-7 9zM162 86h7l-7 9zM181 86h9l-9 11z" fill="${WHITE}" opacity=".6"/><circle cx="138" cy="131" r="9" fill="#33383d"/><circle cx="184" cy="131" r="9" fill="#33383d"/><circle cx="138" cy="131" r="3.500" fill="#dfe5e7"/><circle cx="184" cy="131" r="3.500" fill="#dfe5e7"/>
      <path d="M214 62L240 58" stroke="${WHITE}" stroke-width="3"/>${['#8f83bf', '#6a98bd', '#5f9f7f', '#e5b844', '#e09d62', '#c9634e'].map((f, i) => `<path d="M250 ${54 + i * 1.5}L${220 + i * 11} 112H${231 + i * 11}Z" fill="${f}" opacity=".55"/><path d="M${220 + i * 11} 112h11v22h-11z" fill="${f}"/>`).join('')}<path d="M246 40L262 68H230Z" fill="#cfe3ee"/><path d="M246 40L262 68H250Z" fill="#9fc0d3"/>
      <path d="M287 113h17v20h-17z" fill="#c9634e" opacity=".22"/><path d="M287 113h17v20h-17z" fill="none" stroke="#ffc0ae" stroke-width="1.800" stroke-dasharray="4 3"/>${arrow(296, 107, 180, 12, '#ffc0ae', 6)}
      ${lb(l2(58, 'リモコン', 'リモート', 'コントロール') + l2(160, 'ラジコン', 'おもちゃの', 'なまえ') + l2(262, 'せきがいせん', 'あかの そとの', 'ひかり'))}`);
  }

  // ---------- カメラで みる リモコン ----------
  {
    const hand = `<path d="M-46 118C-44 84 -40 62 -26 52C-18 47 -14 52 -18 60L-22 74H24C30 72 32 80 26 83C33 84 32 93 26 94C31 96 30 104 24 104C22 112 16 118 12 122Z" fill="#f3cfae"/><path d="M-10 83H26M-10 94H26M-10 104H24" stroke="#dba887" stroke-width="1.800"/>`;
    add('remote-camera-ir', '320 260', 'リモコンのさきっぽは、めではひかってみえないが、スマホのがめんではしろくひかってみえる', `
      ${room(260, 206, '#cfd8c9', '#b98d63')}<path d="M0 140H150V206H0Z" fill="#7f9fb3"/><path d="M0 140H150V150H0Z" fill="#9db9c9"/><path d="M12 116Q12 106 24 106H130Q142 106 142 116V146H12Z" fill="#8dacbf"/>
      <g transform="translate(78 112)">${remote(0, 0, 1.15, 0, '#6b5558')}</g><g transform="translate(78 96)">${hand}</g><path d="M28 208L92 214L84 260H16Z" fill="#6a98bd"/><path d="M74 212L92 214L84 260H64Z" fill="#4f7fa8"/>
      ${shadow(238, 212, 52, 5)}<rect x="184" y="42" width="104" height="176" rx="13" fill="#33383d"/><rect x="190" y="54" width="92" height="150" rx="3" fill="#c5cfbf"/><path d="M190 158H282V204H190Z" fill="#7f9fb3"/><circle cx="236" cy="48" r="2.500" fill="#6b757c"/><circle cx="236" cy="211" r="4" fill="#59636a"/>
      ${remote(236, 142, 0.9, 0, WHITE)}<circle cx="236" cy="91" r="24" fill="${WHITE}" opacity=".45"/><circle cx="236" cy="91" r="15" fill="${WHITE}" opacity=".7"/><circle cx="236" cy="91" r="8" fill="${WHITE}"/><path d="M236 58V66M209 91H203M269 91H263M216 71L211 66M256 71L261 66" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>
      <path d="M320 146L296 136Q282 132 280 140T290 150L280 152Q274 158 282 163L290 165Q280 168 283 175T300 180L320 184Z" fill="#f3cfae"/><path d="M290 150L302 152M290 165L302 166" stroke="#dba887" stroke-width="1.800" fill="none"/>
      ${tag(78, 22, 'めで みると', null, null, 14)}${tag(236, 22, 'スマホで みると', null, null, 14)}
      ${tag(124, 82, 'ひからない', 82, 50, 11.5)}${tag(142, 122, 'しろく ひかる', 228, 94, 11.5)}`);
  }

  // ---------- ゆげと しろい いき ----------
  const sky = '#a9c3d3';
  const lens = (x, y, r, a = 45) => `<g transform="translate(${x} ${y})"><path transform="rotate(${a})" d="M${r} -3.500H${r + 24}Q${r + 28} 0 ${r + 24} 3.500H${r}Z" fill="#8a6449"/><circle r="${r}" fill="#d5e8f1"/><path d="M${-r * 0.6} ${-r * 0.4}A${r * 0.75} ${r * 0.75} 0 0 1 ${-r * 0.1} ${-r * 0.75}" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/>${[[-0.45, 0.1], [0.1, -0.35], [0.5, 0.05], [0, 0.2], [-0.3, 0.55], [0.3, 0.55]].map(([a, b]) => `<circle cx="${(a * r).toFixed(1)}" cy="${(b * r).toFixed(1)}" r="4.600" fill="#5f97c4"/><circle cx="${(a * r - 1.5).toFixed(1)}" cy="${(b * r - 1.5).toFixed(1)}" r="1.300" fill="${WHITE}"/>`).join('')}<circle r="${r}" fill="none" stroke="#5b4636" stroke-width="4"/></g>`;
  add('steam-white-breath', '320 256', 'やかんの くちから でる しろい ゆげと、さむい あさに こどもが はく しろい いき。どちらも ルーペで みると、ちいさな みずの つぶ', `
    ${bg(256, '#a98f74')}<path d="M164 0H320V256H164Z" fill="${sky}"/><path d="M164 196Q240 180 320 194V256H164Z" fill="#f1f5f4"/><path d="M164 216Q230 204 320 214V256H164Z" fill="#d5e0e4"/>
    <path d="M170 196V156L186 140L202 156V194Z" fill="#8d9fae"/><path d="M166 158L186 137L206 158L202 160L186 144L170 160Z" fill="#f1f5f4"/>
    ${[[182, 24], [214, 44], [304, 40], [288, 18], [306, 92], [186, 92], [240, 18], [212, 170]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.800" fill="${WHITE}"/>`).join('')}
    <rect y="196" width="164" height="60" fill="#8a6449"/><rect y="196" width="164" height="6" fill="#b98d63"/>${stove(54, 192, 92)}<path d="M8 196h92v6h-92z" fill="#4a5359"/>
    ${kettle(52, 178, 0.92)}
    ${puff(120, 104, 0.75)}${puff(130, 78, 1.05, 0.95)}${puff(126, 46, 1.2, 0.8)}
    <rect x="160" width="8" height="256" fill="${WHITE}"/><path d="M165 0h3v256h-3z" fill="#cfd6d6"/>
    <path d="M246 256C244 204 252 178 282 178S316 206 316 256Z" fill="#c9634e"/><path d="M294 180C312 188 316 214 316 256H300C304 220 304 196 294 180Z" fill="#a84c39"/>
    <path d="M284 100C262 100 250 114 250 133C250 137 246 141 243 145C241 149 244 152 249 151C249 154 249 156 250 160C250 170 260 176 274 176H300C312 164 318 148 316 132C314 112 302 100 284 100Z" fill="#f3cfae"/>
    <ellipse cx="252" cy="158" rx="3.500" ry="4.500" fill="#8e3b30"/><circle cx="265" cy="154" r="6.500" fill="#e9968c" opacity=".75"/><path d="M256 134v5" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <path d="M320 116C308 92 268 88 250 118Q272 122 282 120C282 140 288 150 296 168H320Z" fill="#5a4334"/><path d="M246 118C248 88 304 78 320 104V122Q284 112 246 122Z" fill="#e5b844"/><path d="M246 112Q284 102 320 114V126Q284 114 246 124Z" fill="#f0cf73"/><circle cx="292" cy="82" r="8" fill="#f0cf73"/>
    <path d="M248 178Q280 168 314 176Q320 186 312 192Q280 184 252 194Q244 188 248 178Z" fill="#5f9f7f"/><path d="M262 188L258 222H274L278 187Z" fill="#4c8568"/>
    ${puff(234, 158, 0.5)}${puff(214, 148, 0.8, 0.95)}${puff(192, 128, 0.85, 0.75)}
    ${lens(128, 168, 23, 60)}${lens(214, 200, 23, 60)}<path d="M135 146L139 112M210 178L212 162" stroke="#5b4636" stroke-width="1.800" stroke-dasharray="3 3"/>
    ${tag(82, 32, 'ゆげ', 122, 48, 14)}${tag(232, 66, 'しろい いき', 208, 140, 13)}
    ${tag(166, 239, 'みずの つぶ', null, null, 13)}`);

  // ---------- ゆげの つぶの れきし ----------
  {
    const c = (i, x, y, w, ...a) => cell('steam-history-' + i, 3 + x * 159, 3 + y * 103.5, w, 100, ...a);
    const A = '#f0dfbd', B = '#e3cfa9', fl = (f, y = 60, w = 155) => `<rect y="${y}" width="${w}" height="${72 - y}" fill="${f}"/>`;
    const jar = (x, y, f, inn = '') => `<path d="M${x - 6} ${y - 48}h12v11c14 4 17 14 17 22q0 15 -12 15h-22q-12 0 -12 -15c0 -8 3 -18 17 -22z" fill="${f}"/>${inn}<path d="M${x - 14} ${y - 20}q2 -7 7 -10" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="${x - 8}" y="${y - 51}" width="16" height="5" rx="2" fill="#8a9ba6"/>`;
    const dots = (a, r = 2, f = '#5f97c4') => a.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`).join('');
    add('steam-history', '320 417', 'ゆげの つぶの しんが わかった れきし。1875ねん エイトケンが しらべはじめる、1880ねん わたで こした くうきは くもらない、1894ねん ウィルソンが やまの うえで ひかりの わを みる、1895ねん ちりが なくても つよく ひやすと つぶ、1896ねん エックスせんで しんは イオン、1911ねん きりばこ、1927ねん ノーベルしょう', `
      ${bg(417, '#a59fae')}
      ${c(1, 0, 0, 155, '#c9d3c6', A, '1875', ['エイトケン：ひょうめんを', 'しらべはじめる'], `${fl('#8a6449')}${person(58, 68, 1.05, { top: '#4f6f8c', hair: '#8a7a69' })}<path d="M88 34H138L132 60H94Z" fill="#dcebf1"/><path d="M90 42H136L132 60H94Z" fill="#6a98bd"/><ellipse cx="113" cy="42" rx="23" ry="4" fill="#b5d6e8"/>`)}
      ${c(2, 1, 0, 155, '#6f8290', A, '1880', ['わたで こした くうきは', 'くもらない'], `${fl('#5b4636')}${jar(58, 64, '#f4f6f5', `<path d="M42 48q4 -8 12 -6q6 -6 12 2q8 2 6 9q-2 8 -14 7q-14 1 -16 -12z" fill="${WHITE}"/>${dots([[50, 52], [60, 48], [66, 54], [56, 57]], 1.6, '#a39b8c')}`)}${jar(122, 64, '#9fbfcc')}<rect x="114" y="6" width="16" height="16" rx="5" fill="${WHITE}"/><path d="M118 10q4 3 8 0M117 16q5 3 10 0" stroke="#cfd6d6" stroke-width="1.500" fill="none"/>`)}
      ${c(3, 0, 1, 155, '#a9c3d3', B, '1894', ['ウィルソン：やまの うえで', 'ひかりの わ'], `<circle cx="112" cy="24" r="22" fill="none" stroke="#d98472" stroke-width="3"/><circle cx="112" cy="24" r="19" fill="none" stroke="#f0cf73" stroke-width="3"/><circle cx="112" cy="24" r="16" fill="none" stroke="#7fb58f" stroke-width="3"/><circle cx="112" cy="24" r="13" fill="none" stroke="#8f83bf" stroke-width="3"/><circle cx="112" cy="24" r="7" fill="#fff3c4"/><path d="M0 72L20 52L46 44L70 50L100 62L155 56V72Z" fill="#7d8d7a"/><path d="M0 72L20 52L46 44L50 72Z" fill="#96a68f"/>${cloud(126, 64, 0.7)}${cloud(20, 68, 0.5)}${person(50, 48, 0.62, { top: '#c9634e' })}`)}
      ${c(4, 1, 1, 155, '#d9cfc0', B, '1895', ['ちりが なくても', 'つよく ひやすと つぶ'], `${fl('#8a6449')}<path d="M48 14H132V60H48Z" fill="#a9b9c2"/><path d="M52 18H128V60H52Z" fill="#e2eff4"/><path d="M52 50H128V60H52Z" fill="#8a6449"/><path d="M52 50H128V53H52Z" fill="#b0835a"/>${dots([[64, 28], [80, 24], [96, 34], [112, 26], [72, 40], [90, 44], [106, 42], [120, 38]], 2.4)}${arrow(141, 54, 180, 22, '#6a98bd', 7)}`)}
      ${c(5, 0, 2, 155, '#4f5d73', A, '1896', ['エックスせんで きり：', 'しんは イオン'], `${fl('#3b4557')}<ellipse cx="30" cy="42" rx="17" ry="11" fill="#b9d6c4"/><path d="M8 40H18V44H8ZM42 40H50V44H42Z" fill="#c9d2d6"/><path d="M30 33l8 9l-8 9z" fill="#6f9f85"/><path d="M54 38L88 24M54 42H88M54 46L88 58" stroke="#d9e88a" stroke-width="2.500" stroke-dasharray="5 3"/><path d="M92 12H146V62H92Z" fill="#a9b9c2"/><path d="M95 15H143V59H95Z" fill="#e9f0f2"/>${dots([[103, 24], [116, 21], [130, 26], [109, 36], [122, 34], [136, 40], [102, 48], [116, 48], [130, 52]], 4, '#a9cbdf')}${dots([[103, 24], [116, 21], [130, 26], [109, 36], [122, 34], [136, 40], [102, 48], [116, 48], [130, 52]], 1.6, '#c9634e')}`)}
      ${c(6, 1, 2, 155, '#b9a992', A, '1911', ['きりばこで', 'とおりみちが みえる'], `${fl('#8a6449')}<path d="M44 34V56Q96 78 148 56V34Z" fill="#5d6c75"/><path d="M110 60Q136 58 148 52V34H110Z" fill="#46535b"/><ellipse cx="96" cy="34" rx="52" ry="24" fill="#c9d2d6"/><ellipse cx="96" cy="34" rx="47" ry="20.500" fill="#22292f"/><path d="M58 36L138 24M60 42L134 45M72 20L124 51M66 28q30 -4 62 12" stroke="${WHITE}" stroke-width="1.800" fill="none" stroke-dasharray="1.500 1.500"/>`)}
      ${c(7, 0, 3, 314, '#7a4a52', B, '1927', ['ウィルソンが ノーベルしょう'], `<path d="M0 0H60L40 72H0ZM314 0H254L274 72H314Z" fill="#94596a"/>${fl('#5b4636', 62, 314)}${glow(188, 34, 38)}<path d="M172 0L184 22H192L204 0H194L188 12L182 0Z" fill="#6a98bd"/><circle cx="188" cy="38" r="19" fill="#c9963c"/><circle cx="187" cy="37" r="17" fill="#e8c25c"/><circle cx="187" cy="37" r="12.500" fill="#f3d98c"/><path d="M181 45q0 -6 6 -6t6 6zM187 38a4.500 4.500 0 1 1 .1 0z" fill="#c9963c"/>${person(128, 72, 1.3, { top: '#33383d', bottom: '#33383d', hair: '#8a7a69' })}`)}`);
  }

  // ---------- ゆげ？ すいじょうき？ ----------
  add('steam-words', '320 250', 'やかんの しろい ものを「ゆげ」と よぶ ひとも「すいじょうき」と よぶ ひとも いる。りかでは、ゆげは みずの つぶ、すいじょうきは みえない きたい', `
    ${bg(250, '#8aa69b')}<path d="M0 66H320M0 126H320M54 6V66M134 6V66M214 6V66M294 6V66M14 66V126M94 66V126M174 66V126M254 66V126" stroke="#9cb5ab" stroke-width="2"/>
    <rect y="196" width="320" height="54" fill="#a9825c"/><rect y="196" width="320" height="7" fill="#c9a27c"/>
    ${person(44, 221, 1.9, { top: '#e5b844', legs: false, long: true })}${person(276, 221, 1.9, { top: '#6a98bd', legs: false })}
    <path d="M0 196H320V203H0Z" fill="#c9a27c"/><path d="M0 203H320V250H0Z" fill="#a9825c"/>
    ${stove(148, 198, 100)}${kettle(140, 184, 0.9)}
    <ellipse cx="203" cy="124" rx="7" ry="7" fill="none" stroke="#e2f0f5" stroke-width="1.800" stroke-dasharray="3 3"/>
    ${puff(202, 103, 0.68)}${puff(198, 76, 1.15)}${puff(186, 44, 1.35, 0.85)}
    ${bub(52, 112, 76, 32, 46, 139, 'ゆげ？', 15)}${bub(265, 118, 101, 30, 276, 142, 'すいじょうき？', 12.5)}
    ${tag(74, 22, 'ゆげ：みずの つぶ', 172, 40, 12)}
    ${tag(196, 228, 'すいじょうき：みえない きたい', null, null, 12)}<g class="lb"><path d="M224 218L204 127" stroke="${INK}" stroke-width="1.300"/><circle cx="203.500" cy="124" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>`);

  // ---------- しろい もやもや ----------
  {
    const h = (x, y, w, t, f, r) => `<path d="M${x} ${y}V${y - t}H${x + w}V${y}Z" fill="${f}"/><path d="M${x - 5} ${y - t}L${x + w / 2} ${y - t - w * 0.45}L${x + w + 5} ${y - t}Z" fill="${r}"/>`;
    add('steam-fog-kinds', '320 256', 'ゆげ、あさの きり、そらの くも、ドライアイスの しろい けむり。どれも しろい もやもやに みえる', `
      ${bg(256, '#b9cfd8')}<path d="M0 0H320V80H0Z" fill="#9fc3d8"/>${cloud(94, 40, 1.35)}${cloud(148, 48, 0.95, '#eef3f4')}${cloud(272, 34, 0.8, '#f3f6f6')}
      <path d="M0 138L60 96L116 128L190 92L262 130L320 104V180H0Z" fill="#93aeb0"/>
      ${h(36, 172, 34, 34, '#d5bfa0', '#b3796b')}${h(132, 172, 40, 40, '#cbbfae', '#7d8f9c')}${h(222, 172, 34, 30, '#d5bfa0', '#8f7f74')}${tree(104, 172, 1.2, '#7fa38f')}${tree(200, 174, 1.3, '#7fa38f')}${tree(286, 172, 1.2, '#7fa38f')}
      <path d="M0 132Q40 118 90 130T190 128T320 126V182H0Z" fill="#f4f7f6" opacity=".62"/><path d="M0 154Q50 142 110 152T230 150T320 150V182H0Z" fill="#f8faf9" opacity=".75"/>
      <path d="M0 0H8V182H0ZM312 0H320V182H312ZM0 0H320V7H0Z" fill="#f8efdc"/><path d="M0 178H320V188H0Z" fill="#f8efdc"/><path d="M0 186H320V192H0Z" fill="#cdb68f"/>
      <rect y="192" width="320" height="64" fill="#b0835a"/><rect y="192" width="320" height="6" fill="#cfa47a"/>
      ${shadow(66, 226, 40, 5)}${kettle(62, 224, 0.82)}${puff(126, 160, 0.6)}${puff(136, 136, 0.95)}${puff(130, 106, 1.1, 0.9)}
      ${shadow(246, 230, 52, 5)}<path d="M212 192L236 188L256 192V212H212Z" fill="#eef3f5"/><path d="M212 192L236 188L256 192L234 197Z" fill="${WHITE}"/><path d="M234 197L256 192V212H234Z" fill="#c9d6dc"/><path d="M244 196h32v18h-32z" fill="#dfe8ec"/><path d="M196 208H298L288 228H206Z" fill="#5f86a8"/><path d="M196 208H298L296 212H198Z" fill="#8fb3cf"/>
      ${puff(210, 208, 0.7, 0.95)}${puff(284, 204, 0.75, 0.95)}${puff(248, 214, 0.7, 0.9)}${puff(196, 222, 0.8, 0.9)}${puff(298, 224, 0.7, 0.9)}
      ${tag(40, 72, 'くも', 78, 42, 14)}${tag(246, 100, 'きり', 252, 140, 14)}${tag(150, 206, 'ゆげ', 136, 138, 14)}${tag(252, 168, 'ドライアイス', 240, 192, 13)}`);
  }

  // ---------- やかんの ふえ ----------
  add('kettle-whistle', '320 256', 'こんろの うえの、くちに ふえの ついた やかん。おゆが わくと ふえから ピーと おとが する。どうして なるの？', `
    ${bg(256, '#e8d3b8')}<path d="M0 0H320V20H0Z" fill="#b98d63"/><path d="M0 20H320V25H0Z" fill="#96704c"/>
    <path d="M0 74H320M0 128H320M60 25V74M160 25V74M260 25V74M10 74V128M110 74V128M210 74V128M310 74V128" stroke="#dcc3a3" stroke-width="2"/>
    <rect y="200" width="320" height="56" fill="#6f8a80"/><rect y="200" width="320" height="7" fill="#93aba2"/>
    <path d="M22 200V160H40V200Z" fill="#c9634e"/><path d="M26 160V136M32 160V130M37 160V140" stroke="#8a6449" stroke-width="3.500" stroke-linecap="round"/><ellipse cx="32" cy="128" rx="6" ry="8" fill="#b0835a"/>
    ${stove(134, 200, 140)}
    ${kettle(130, 186, 1.35, '<g transform="translate(63 -62) rotate(32)"><path d="M-9 -16H9V3H-9Z" fill="#c9634e"/><path d="M3 -16H9V3H3Z" fill="#a84c39"/><path d="M-11 0H11V6H-11Z" fill="#8a3f31"/><path d="M-6 -20H6V-15H-6Z" fill="#d98472"/><path d="M-3 -20.500H3V-17H-3Z" fill="#3a2a26"/></g>')}
    <path d="M233 77L244 58" stroke="${WHITE}" stroke-width="7" stroke-linecap="round" opacity=".9"/>${puff(256, 44, 0.9, 0.95)}${puff(284, 30, 1, 0.8)}
    ${[[252, 82, 7], [263, 87, 12], [274, 92, 17]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(18)">${wave(0, 0, r, '#c9634e', 3.5)}</g>`).join('')}
    ${lb(T(286, 132, 'ピー', 22, '#b8503c', 'middle', 700))}
    ${tag(178, 58, 'ふえ', 222, 93, 14)}
    ${lb(T(160, 236, 'どうして ピーと なるの？', 15.5, WHITE, 'middle', 700))}`);
})();
