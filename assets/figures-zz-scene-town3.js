// 場面の図 まちのなか その3（しんごう・エレベーター・どうろ の話のいちばん上の図）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, shadow, cloud, tree, plant, person, add } = window.AHA_SCENE;
  // 横顔の子。(x, y) は腰
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const kid = (x, y, s, o = {}) => {
    const { rot = 0, head = 0, flip = 1, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', skin = '#f3cfae', long = false, armN = [[0, -13], [3, -7], [6, -2]], armF, legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], toe = 0, happy = false } = o;
    const leg = (l, c) => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${e.join(' ')}) rotate(${toe})" d="M-.5 1.500H3.500" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const arm = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${top}" stroke-width="4.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${skin}"/>`; };
    return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s}) rotate(${rot})">${armF ? arm(armF) : ''}${leg(legF, bottom)}${leg(legN, bottom)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${top}"/><path d="M-5 2L-5 -13Q-4 -18 0 -18Q-2 -10 -1.500 2Z" fill="${INK}" opacity=".1"/><g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${skin}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${skin}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${skin}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/></g>${arm(armN)}</g>`;
  };
  // 横から見た車（右むき）。(x, y) はタイヤの下
  const car = (x, y, s, c, d, flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})"><path d="M-30 -6V-13Q-30 -18 -24 -19L-18 -20L-11 -30Q-9 -33 -5 -33H6Q9 -33 11 -30L18 -20L25 -18Q31 -17 31 -11V-6Z" fill="${c}"/><path d="M-30 -11H31V-6H-30Z" fill="${d}"/><path d="M-13 -20L-8 -28.500H-1V-20ZM2 -20V-28.500H7L13 -20Z" fill="#dcebee"/><path d="M27 -16h4v4h-4z" fill="#f2cf6b"/><circle cx="-17" cy="-6" r="6.500" fill="${INK}"/><circle cx="18" cy="-6" r="6.500" fill="${INK}"/><circle cx="-17" cy="-6" r="2.800" fill="#b7bdbf"/><circle cx="18" cy="-6" r="2.800" fill="#b7bdbf"/></g>`;
  // 前（back なら後ろ）から見た車。(x, y) は地面
  const carF = (x, y, s, c, d, back = false) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-19 -5h8v5h-8zM11 -5h8v5h-8z" fill="${INK}"/><path d="M-21 -5V-16Q-21 -20 -17 -21L-13 -31Q-12 -33 -9 -33H9Q12 -33 13 -31L17 -21Q21 -20 21 -16V-5Q21 -3 19 -3H-19Q-21 -3 -21 -5Z" fill="${c}"/><path d="M-21 -9H21V-5Q21 -3 19 -3H-19Q-21 -3 -21 -5Z" fill="${d}"/><path d="M-13.500 -21L-10.500 -29.500H10.500L13.500 -21Z" fill="#cfe3ea"/>${back ? `<rect x="-19" y="-17" width="7" height="4" rx="1.500" fill="#8f3b30"/><rect x="12" y="-17" width="7" height="4" rx="1.500" fill="#8f3b30"/>` : `<circle cx="-15" cy="-14.500" r="3.400" fill="#fbeeb4"/><circle cx="15" cy="-14.500" r="3.400" fill="#fbeeb4"/><rect x="-8" y="-16" width="16" height="3" rx="1.500" fill="${d}"/>`}<rect x="-5.500" y="-9" width="11" height="4" rx="1" fill="${WHITE}"/></g>`;

  // 信号の灯。c は r y g、on で光る
  const LC = { r: ['#d9503f', '#f3a295', '#7a4a42'], y: ['#e5b844', '#f8e3a0', '#85724a'], g: ['#25a58c', '#a5ebd9', '#3f6b62'] };
  const n1 = v => +v.toFixed(1);
  const lamp = (x, y, r, c, on, halo = on) => `${halo ? `<circle cx="${x}" cy="${y}" r="${n1(r * 1.9)}" fill="${LC[c][0]}" opacity=".25"/>` : ''}<circle cx="${x}" cy="${y}" r="${r}" fill="${LC[c][on ? 0 : 2]}"/>${on ? `<circle cx="${n1(x - r * 0.28)}" cy="${n1(y - r * 0.3)}" r="${n1(r * 0.42)}" fill="${LC[c][1]}"/>` : ''}<path d="M${n1(x - r * 1.05)} ${n1(y - r * 0.3)}a${n1(r * 1.09)} ${n1(r * 1.09)} 0 0 1 ${n1(r * 2.1)} 0" stroke="#36424a" stroke-width="${n1(r * 0.3)}" fill="none" stroke-linecap="round"/>`;
  // 横の信号：左から あお・きいろ・あか。たての信号：上から あか・きいろ・あお
  const hsig = (x, y, s, on) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-52" y="-19" width="104" height="38" rx="18" fill="#48555c"/><rect x="-52" y="-19" width="104" height="33" rx="16.500" fill="#5d6c75"/>${['g', 'y', 'r'].map((c, i) => lamp(i * 31 - 31, 0, 12, c, c === on)).join('')}</g>`;
  const vsig = (x, y, s, on) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-19" y="-52" width="38" height="104" rx="18" fill="#48555c"/><rect x="-19" y="-52" width="33" height="104" rx="16.500" fill="#5d6c75"/>${['r', 'y', 'g'].map((c, i) => lamp(0, i * 31 - 31, 12, c, c === on)).join('')}</g>`;
  const town = (y, c, l) => `<path d="M0 ${y}${l.map(([x, h]) => `V${y - h}H${x}`).join('')}V${y}Z" fill="${c}"/>`;
  // うえのほうを ひらいた うで（person の arm）
  const armUp = (c, skin = '#f3cfae') => `<path d="M-6 -21.500L-11 -29M6 -21.500L11 -29" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/><circle cx="-11.600" cy="-30" r="1.800" fill="${skin}"/><circle cx="11.600" cy="-30" r="1.800" fill="${skin}"/>`;
  const OH = 'M-1 -26.800Q0 -28.300 1 -26.800Q0 -25.200 -1 -26.800Z';
  const wave = (x, y, h, c = '#e09d62') => `<path d="M${x} ${y}q-4 ${-h / 4} 0 ${-h / 2}t0 ${-h / 2}" stroke="${c}" stroke-width="2.400" fill="none" stroke-linecap="round"/>`;
  // れきしの 小さい 人（person より 軽い）
  const mini = (x, y, s, o = {}) => {
    const { top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', skin = '#f3cfae', long = false, arm = 'M-6 -21L-8.600 -13M6 -21L8.600 -13', o: open = false } = o;
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 -13V-1M3 -13V-1" stroke="${bottom}" stroke-width="5"/>${long ? `<path d="M-9 -32L-8 -19H8L9 -32Z" fill="${hair}"/>` : ''}<path d="${arm}" stroke="${top}" stroke-width="4" stroke-linecap="round"/><path d="M-7 -24H7V-12H-7Z" fill="${top}"/><circle cy="-31" r="8.400" fill="${skin}"/><path d="M-9 -30Q-9 -41 0 -41T9 -30Q4 -36 -9 -30Z" fill="${hair}"/><path d="M-3 -29.500h.1M3 -29.500h.1${open ? 'M0 -26h.1' : ''}" stroke="${INK}" stroke-width="2.400" stroke-linecap="round"/></g>`;
  };
  const UP = 'M-6 -21L-11 -29M6 -21L11 -29';
  // れきしの1だん：右の字
  const yr = (x, y, s) => T(x, y, s, 15, '#a34a38', 'start', 700);
  const li = (x, y, a, d = 15) => a.map((s, i) => T(x, y + i * d, s, 12, '', 'start')).join('');

  // ---------- しんごうの れきし ----------
  {
    const RH = 81, cop = (x, y, s, o = {}) => mini(x, y, s, { top: '#3f5a7c', bottom: '#34435a', hair: '#2f3a4d', ...o });
    const sc = [
      `<rect width="92" height="70" fill="#57678a"/><path d="M0 70V40H6V34H10V14L14 5L18 14V34H40V40H44V70Z" fill="#3f4c6a"/><path d="M8 46h2M14 46h2M22 46h2M30 46h2M36 46h2" stroke="#e5c56a" stroke-width="3"/><rect y="62" width="92" height="8" fill="#8a8f9c"/>
       <path d="M58 1L61 10L70 5L67 13L77 16L67 20L71 29L62 25L58 33L54 25L45 29L49 20L40 16L49 13L46 5L55 10Z" fill="#e09d62"/><path d="M58 7L60 13L66 12L63 17L66 22L60 21L58 27L56 21L50 22L53 17L50 12L56 13Z" fill="#f7e08a"/>
       <path d="M58 24V64" stroke="#b7bdbf" stroke-width="3.500"/><path d="M58 37H36" stroke="#c9634e" stroke-width="5"/><path d="M41 37h-3" stroke="${WHITE}" stroke-width="5"/>${cop(79, 66, 0.75, { o: true, arm: UP })}`,
      `<rect width="92" height="70" fill="#dcebee"/><path d="M0 62V42H14V36H26V62ZM66 62V34H80V44H92V62Z" fill="#c3d8de"/><rect y="60" width="92" height="10" fill="#c9b694"/><path d="M0 10Q30 16 46 11T92 6" stroke="#5d6c75" stroke-width="1.300" fill="none"/><path d="M46 11V22" stroke="#5d6c75" stroke-width="1.300"/>
       <path d="M46 48V64" stroke="#8a6449" stroke-width="5"/><path d="M32 26H60V52H32Z" fill="#e5b844"/><path d="M54 26H60V52H54Z" fill="#c4972c"/><path d="M27 28L46 15L65 28Z" fill="#a97b55"/>${lamp(39.5, 40, 5.4, 'r', 1, 0)}${lamp(52, 40, 5.4, 'g', 1, 0)}${cop(76, 67, 0.75)}`,
      `<rect width="92" height="70" fill="#dfe9dc"/><path d="M0 60V40L12 32L24 40V60ZM68 60V42L80 34L92 42V60Z" fill="#c9bfa6"/><rect y="58" width="92" height="12" fill="#c9b694"/><path d="M46 8V66" stroke="#8a6449" stroke-width="4.500"/>
       <path d="M4 17L45 12V33L4 36Z" fill="#fffdf8"/><path d="M47 12L88 17V36L47 33Z" fill="#e6dcc6"/><path d="M4 36L45 33V36L4 39Z" fill="#a97b55"/><path d="M47 33L88 36V39L47 36Z" fill="#8a6449"/>${T(25, 29.5, 'トマレ', 11.5, '#b8503c', 'middle', 700)}${T(67, 29.5, 'ススメ', 11.5, '#2c7a62', 'middle', 700)}
       <path d="M35 44Q46 51 56 45" stroke="#c97f3e" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M60 41L58 49L52 43Z" fill="#c97f3e"/>${cop(24, 67, 0.7)}`,
      `<rect width="92" height="70" fill="#f3e0c8"/><path d="M0 60V26H12V14H26V32H34V60ZM60 60V20H74V34H92V60Z" fill="#dcc3a4"/><rect y="58" width="92" height="12" fill="#7d8a91"/><path d="M46 0V66" stroke="#5d6c75" stroke-width="3"/>
       <path d="M36 9H56V57H36Z" fill="#4a5a63"/><path d="M56 9L62 12V54L56 57Z" fill="#36424a"/><path d="M34 9L46 4L64 11L56 9Z" fill="#36424a"/>${['r', 'y', 'g'].map((c, i) => lamp(46, 18 + i * 15, 5.2, c, 1, 0)).join('')}${carF(76, 67, 0.6, '#6a98bd', '#4f7fa8')}`,
      `<rect width="92" height="70" fill="#cfe3ea"/><path d="M0 60V44H20V60ZM64 60V36H92V60Z" fill="#e0d3ba"/><path d="M68 42h5v6h-5zM77 42h5v6h-5zM86 42h5v6h-5z" fill="#a9c8d4"/><rect y="58" width="92" height="12" fill="#a9b0b0"/>${tree(12, 61, 0.95)}${tree(30, 60, 0.7, '#7fb08a')}
       <path d="M41 66H59L56 58H44Z" fill="#74848c"/><path d="M50 52V62" stroke="#74848c" stroke-width="5"/><rect x="41" y="8" width="18" height="46" rx="3" fill="#4a5a63"/><rect x="55" y="8" width="4" height="46" rx="2" fill="#36424a"/><path d="M38 9L50 2L62 9Z" fill="#36424a"/>${['r', 'y', 'g'].map((c, i) => lamp(49, 17 + i * 14, 5, c, 1, 0)).join('')}`];
    const tx = [['1868', 'ロンドンで さいしょの', 'しんごう', '（ガスで ばくはつ）'], ['1912', 'でんきの', 'あかと みどり'], ['1919', 'うえので「トマレ」', '「ススメ」の いた'], ['1920', 'きいろが ふえて', '3しょく'], ['1930', 'にほん はじめての', 'でんきの しんごう', '（ひびや）']];
    let road = 'M20 -5L20 42';
    for (let i = 0; i < 5; i++) road += `C${i % 2 ? 8 : 32} ${69 + i * RH} ${i % 2 ? 8 : 32} ${96 + i * RH} 20 ${123 + i * RH}`;
    add('traffic-light-history', '320 412', 'しんごうのれきし。1868ねんロンドンのガスのしんごう、1912ねんにでんきのあかとみどり、1919ねんにうえのの「トマレ」「ススメ」のいた、1920ねんにきいろがふえ、1930ねんににほんではじめてのでんきのしんごう', `
      <defs><clipPath id="traffic-light-history-c"><rect width="92" height="70" rx="8"/></clipPath></defs>${bg(412, '#e3ead6')}${[1, 3].map(i => `<rect y="${i * RH + 3}" width="320" height="${RH}" fill="#edf1e3"/>`).join('')}
      <path d="${road}" stroke="#d6d0bd" stroke-width="29" fill="none"/><path d="${road}" stroke="#6f7b82" stroke-width="24" fill="none"/><path d="${road}" stroke="${WHITE}" stroke-width="2" stroke-dasharray="9 8" fill="none"/>
      ${sc.map((s, i) => `<g transform="translate(46 ${9 + i * RH})"><g clip-path="url(#traffic-light-history-c)">${s}</g></g><circle cx="20" cy="${44 + i * RH}" r="7.500" fill="${WHITE}"/><circle cx="20" cy="${44 + i * RH}" r="5" fill="#c9634e"/>${yr(150, (tx[i].length > 3 ? 23 : 31) + i * RH, tx[i][0])}${li(150, (tx[i].length > 3 ? 40 : 49) + i * RH, tx[i].slice(1), 16)}`).join('')}`);
  }

  // ---------- しんごうの ことば ----------
  add('traffic-light-words', '320 220', 'しんごうは、はなれたところにいるひとに、ひかりやいろでおくるあいず', `
    ${bg(220, '#dcebee')}${cloud(118, 40, 0.6)}${town(158, '#c3d8de', [[26, 30], [48, 58], [96, 40], [122, 70], [152, 46], [190, 26], [226, 52], [262, 36], [294, 60], [320, 40]])}
    <rect y="154" width="320" height="12" fill="#b9c9a8"/><rect y="164" width="320" height="56" fill="#6f7b82"/><path d="M0 164H92L78 220H0Z" fill="#e0d3ba"/><path d="M92 164L78 220H83L97 164Z" fill="#b7ab94"/><path d="M212 164H320V220H224Z" fill="#e0d3ba"/><path d="M212 164L224 220H219L207 164Z" fill="#b7ab94"/>
    ${[0, 1, 2, 3, 4].map(i => `<path d="M${106 + i * 21} 174H${117 + i * 21}L${117 + i * 21 + (i - 2) * 3} 208H${104 + i * 21 + (i - 2) * 3}Z" fill="${WHITE}"/>`).join('')}
    <path d="M48 92L330 60V196Z" fill="#7fd6c0" opacity=".22"/><path d="M48 92L330 88V168Z" fill="#b7f0e0" opacity=".35"/>
    ${shadow(46, 196, 14, 3)}<rect x="42" y="20" width="8" height="176" fill="#8d9ca4"/><rect x="47" y="20" width="3" height="176" fill="#74848c"/>${vsig(46, 66, 0.92, 'g')}
    ${[[76, 14], [96, 21], [118, 28]].map(([x, r]) => `<path d="M${x} ${95 - r}q${r * 0.55} ${r} 0 ${r * 2}" stroke="#25a58c" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}
    ${shadow(262, 199, 17, 3)}${shadow(294, 203, 13, 3)}
    ${kid(262, 172, 1.5, { flip: -1, head: -14, top: '#6a98bd', bottom: '#5a5f70' })}${kid(294, 181, 1.18, { flip: -1, head: -20, top: '#c9634e', bottom: '#4f6f8c', long: true, happy: true, armN: [[0, -13], [7, -18], [12, -25]] })}
    ${tag(206, 26, 'とおくへ とどく あいず', null, null, 14)}`);

  // ---------- しんごうの いろ ----------
  {
    const post = (x, c, hi, g) => `<circle cx="${x}" cy="70" r="40" fill="${c}" opacity="${g}"/><rect x="${x - 4}" y="90" width="8" height="82" fill="#8d9ca4"/><rect x="${x + 1}" y="90" width="3" height="82" fill="#74848c"/><path d="M${x - 9} 172h18l3 6h-24z" fill="#5d6c75"/><rect x="${x - 23}" y="47" width="46" height="46" rx="7" fill="#36424a"/><rect x="${x - 23}" y="47" width="40" height="43" rx="7" fill="#4a5a63"/><path d="M${x - 14} 47L${x} 37L${x + 14} 47Z" fill="#36424a"/><circle cx="${x}" cy="70" r="16.500" fill="#2f3a42"/><circle cx="${x}" cy="70" r="14.500" fill="${c}"/><circle cx="${x - 4}" cy="66" r="6" fill="${hi}"/>`;
    add('traffic-light-colors', '320 244', 'てつどうの ランプの いろが、どうろの しんごうの あか・きいろ・みどりに なった', `
      ${bg(244, '#7389a6')}<rect y="90" width="320" height="90" fill="#8fa0b4"/><path d="M0 178V128Q40 108 84 126T170 118T260 128T320 116V178Z" fill="#6b8390"/>${town(178, '#56677c', [[10, 20], [30, 36], [100, 22], [122, 42], [142, 26], [196, 18], [222, 34], [240, 50], [262, 30], [300, 46], [320, 28]])}
      ${[[16, 150], [24, 158], [108, 144], [114, 156], [130, 160], [208, 154], [230, 140], [234, 152], [284, 144], [290, 156]].map(([x, y]) => `<path d="M${x} ${y}h4v5h-4z" fill="#f4e3ac"/>`).join('')}
      <rect y="174" width="320" height="70" fill="#8f9f7c"/><path d="M0 184H214V236H0Z" fill="#b3a58c"/>${[...Array(14)].map((_, i) => `<path d="M${3 + i * 15.4} 215h9l-2 13h-9z" fill="#7a604a"/>`).join('')}<path d="M0 218H214M0 225H214" stroke="#d5dadb" stroke-width="2.200"/>
      <path d="M226 174H290L330 244H226Z" fill="#5f6b72"/><path d="M256 176L264 244" stroke="${WHITE}" stroke-width="2.600" stroke-dasharray="10 8"/><path d="M226 174H222V244H226Z" fill="#d6d0bd"/>
      ${post(56, '#fffbe6', '#ffffff', 0.5)}${post(160, '#25a58c', '#a5ebd9', 0.4)}
      <path d="M314 178V52H262" stroke="#8d9ca4" stroke-width="5" fill="none"/>${hsig(264, 70, 0.86, 'g').replace(/fill="#85724a"/, 'fill="#e5b844"').replace(/fill="#7a4a42"/, 'fill="#d9503f"')}
      ${arrow(128, 70, 90, 34, '#f0b27a', 8)}${arrow(217, 70, 90, 20, '#f0b27a', 7)}
      <g transform="translate(8 218)"><path d="M112 -30H128V-6H60V-22H112Z" fill="#3a4147"/><rect x="6" y="-30" width="34" height="24" fill="#4a5a63"/><rect x="11" y="-26" width="12" height="9" fill="#f4e3ac"/><rect x="3" y="-34" width="40" height="5" rx="2" fill="#36424a"/><path d="M40 -28H112A11 11 0 0 1 112 -7H40Z" fill="#4a5a63"/><path d="M40 -28H114Q119 -26 121 -22H40Z" fill="#74848c"/><path d="M100 -28V-40H110V-28Z" fill="#36424a"/><path d="M74 -28q0 -7 7 -7t7 7z" fill="#c4972c"/><rect x="4" y="-8" width="124" height="4" fill="#c9634e"/>${[18, 56, 78, 100].map((x, i) => `<circle cx="${x}" cy="-4.500" r="${i ? 8 : 6}" fill="#2f3336"/><circle cx="${x}" cy="-4.500" r="3" fill="#b7bdbf"/>`).join('')}<path d="M52 -4H102" stroke="#b7bdbf" stroke-width="2.200"/></g>
      ${cloud(140, 160, 0.6, '#dfe3e8')}${carF(290, 230, 0.8, '#e5b844', '#c4972c')}
      ${tag(57, 114, 'むかしの すすめ')}${tag(160, 114, 'いまの すすめ')}${tag(264, 106, 'どうろへ')}`);
  }

  // ---------- あかは みぎはし ----------
  add('road-red-light-on-right', '320 250', 'みちのはしにはきがあるので、あかはみちのまんなかよりのみぎはしにある', `
    ${bg(250, '#dcebee')}${cloud(272, 36, 0.62)}<path d="M0 142Q60 118 130 136T250 130T320 138V150H0Z" fill="#a9c9a4"/>${town(146, '#c3d8de', [[196, 0], [214, 22], [236, 34], [262, 20], [288, 40], [320, 26]])}
    <rect y="140" width="320" height="110" fill="#a9c58f"/><path d="M158 140L-60 250H-20L161 140Z" fill="#e0d3ba"/><path d="M178 140L420 250H376L175 140Z" fill="#e0d3ba"/><path d="M161 140H175L380 250H-24Z" fill="#6f7b82"/><path d="M161 140L-24 250H-14L162 140ZM175 140L380 250H368L174 140Z" fill="#fffdf8" opacity=".85"/>
    <path d="M168 142L169 147M170 152L172 160M174 168L178 180M181 192L187 210M192 226L200 250" stroke="${WHITE}" stroke-width="3.400"/>
    ${tree(210, 160, 0.62)}${tree(262, 176, 0.95)}${tree(118, 162, 0.7)}
    <path d="M66 214V34H128" stroke="#8d9ca4" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M69 214V38" stroke="#74848c" stroke-width="2"/><path d="M120 34H156M124 34V46M156 34V46" stroke="#8d9ca4" stroke-width="4.500"/>
    ${hsig(150, 64, 1.32, 'r')}
    ${shadow(112, 224, 32, 4)}${carF(112, 224, 1.4, '#6a98bd', '#4f7fa8', true)}${shadow(222, 196, 20, 3)}${carF(222, 196, 0.85, '#e5b844', '#c4972c')}
    ${shadow(26, 226, 26, 5)}<path d="M18 226L22 120H32L36 226Z" fill="#8a6449"/><path d="M29 120H32L36 226H29Z" fill="#6f4f38"/><path d="M27 150L52 116" stroke="#8a6449" stroke-width="5"/>
    <circle cx="8" cy="92" r="30" fill="#4d8a6c"/><circle cx="48" cy="104" r="27" fill="#4d8a6c"/><circle cx="26" cy="62" r="32" fill="#5f9f7f"/><circle cx="60" cy="74" r="23" fill="#5f9f7f"/><circle cx="18" cy="52" r="17" fill="#7fb795"/><circle cx="56" cy="67" r="11" fill="#7fb795"/><circle cx="4" cy="82" r="11" fill="#6fab8b"/>
    ${arrow(202, 85, -36, 24, '#e09d62', 8)}
    ${tag(110, 22, 'あお', 109, 62, 13)}${tag(228, 28, 'あか', 193, 61, 13)}${tag(243, 122, 'みちの まんなかがわ')}${tag(58, 188, 'き', 30, 178, 13)}`);

  // ---------- たての しんごう ----------
  {
    const house = (x, y, w, h, c, d) => `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${c}"/><rect x="${x + w * 0.72}" y="${y - h}" width="${w * 0.28}" height="${h}" fill="${d}"/><rect x="${x + w * 0.2}" y="${y - h * 0.62}" width="${w * 0.28}" height="${h * 0.32}" fill="#f4e3ac"/><path d="M${x - 7} ${y - h + 2}L${x + w / 2} ${y - h - w * 0.45}L${x + w + 7} ${y - h + 2}Z" fill="${WHITE}"/><path d="M${x + w / 2} ${y - h - w * 0.45}L${x + w + 7} ${y - h + 2}H${x + w * 0.62}Z" fill="#dbe5ec"/>`;
    const flakes = [[14, 20], [40, 62], [70, 18], [118, 36], [150, 14], [168, 66], [184, 28], [206, 90], [288, 30], [306, 74], [276, 112], [20, 116], [92, 128], [156, 118], [196, 140], [300, 146], [262, 12], [130, 150], [52, 150]];
    add('road-vertical-traffic-light', '320 250', 'よこながのしんごうはうえにゆきがたくさんつもる。たてながならすこししかつもらない', `
      ${bg(250, '#b3c5d4')}<path d="M0 190V120L40 84L78 116L128 72L186 122L236 88L320 134V190Z" fill="#cad8e2"/><path d="M128 72L146 88L132 98L120 90L110 94ZM40 84L52 95L40 101L28 95ZM236 88L252 97L238 104L224 98Z" fill="${WHITE}"/>
      ${house(20, 200, 50, 30, '#a97b55', '#8a6449')}${house(112, 198, 42, 26, '#8d9ca4', '#74848c')}${house(262, 200, 44, 30, '#c08a72', '#a06e58')}
      <path d="M0 200Q80 188 170 198T320 196V250H0Z" fill="#eef3f6"/><path d="M0 222Q90 210 190 220T320 218V250H0Z" fill="${WHITE}"/><path d="M0 242Q120 232 320 240V250H0Z" fill="#dbe5ec"/>
      <path d="M12 220V88H40" stroke="#74848c" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M0 224Q12 210 28 224Z" fill="#dbe5ec"/><path d="M8 88Q12 78 30 81L36 85Z" fill="${WHITE}"/>
      ${hsig(96, 96, 1.3, 'g')}
      <path d="M30 86C26 66 48 62 60 54C74 38 116 36 130 54C146 60 168 66 162 86C158 80 150 76 140 75H52C42 76 34 80 30 86Z" fill="${WHITE}"/><path d="M30 86C28 78 32 73 38 69C60 78 134 80 158 68C164 73 164 80 162 86C158 80 150 76 140 75H52C42 76 34 80 30 86Z" fill="#dbe5ec"/>
      <path d="M296 222V80H252M296 138H252" stroke="#74848c" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M280 226Q296 210 312 226Z" fill="#dbe5ec"/>
      ${vsig(238, 110, 1.3, 'r')}<path d="M217 56C216 44 228 38 238 38S260 44 259 56C254 47 247 43.500 238 43.500S222 47 217 56Z" fill="${WHITE}"/><path d="M217 56C216 52 217 49 219 46C230 42 246 42 257 46C259 49 260 52 259 56C254 47 247 44 238 44S222 47 217 56Z" fill="#dbe5ec"/>
      ${flakes.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${1.8 + (i % 3) * 0.6}" fill="${WHITE}"/>`).join('')}
      ${shadow(196, 236, 14, 3, 0.1)}${kid(196, 212, 1.3, { head: -16, flip: -1, top: '#c9634e', bottom: '#4f6f8c' })}<path d="M186 176Q190 166 200 168Q208 171 208 180Q197 174 186 176Z" fill="#e5b844"/><circle cx="198" cy="167" r="3" fill="${WHITE}"/>
      ${tag(96, 24, 'ゆきが いっぱい', 96, 56, 13)}${tag(238, 18, 'すこしだけ', 238, 42, 13)}`);
  }

  // ---------- ひとの しんごう ----------
  {
    const stand = c => `<g fill="${c}"><circle cy="-15" r="4.500"/><path d="M-6 -9.500H6Q7.500 -9 7.500 -7V4H5V-5H4.500V19H.6V6H-.6V19H-4.500V-5H-5V4H-7.500V-7Q-7.500 -9 -6 -9.500Z"/></g>`;
    const walk = c => `<g fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round"><circle cx="1" cy="-15" r="4.500" fill="${c}" stroke="none"/><path d="M.5 -7V3" stroke-width="7"/><path d="M1 3L6 9.500L8 17.500M-.5 3L-3 10L-9 16.500" stroke-width="4"/><path d="M1.500 -7L6.500 -1L11 .5M-1 -7L-6 -2L-7.500 3.500" stroke-width="3.200"/></g>`;
    const box = (x, red) => `<rect x="${x - 4}" y="110" width="8" height="96" fill="#8d9ca4"/><rect x="${x + 1}" y="110" width="3" height="96" fill="#74848c"/><rect x="${x - 31}" y="10" width="62" height="118" rx="7" fill="#74848c"/><rect x="${x - 31}" y="10" width="57" height="118" rx="7" fill="#8d9ca4"/>
      ${red ? `<circle cx="${x}" cy="42" r="42" fill="#d9503f" opacity=".22"/>` : `<circle cx="${x}" cy="97" r="42" fill="#25a58c" opacity=".25"/>`}
      <rect x="${x - 25}" y="17" width="50" height="50" rx="3" fill="#23282c"/><rect x="${x - 25}" y="72" width="50" height="50" rx="3" fill="#23282c"/><path d="M${x - 28} 17H${x + 28}L${x + 25} 22H${x - 25}ZM${x - 28} 72H${x + 28}L${x + 25} 77H${x - 25}Z" fill="#4a5a63"/>
      <g transform="translate(${x} 43) scale(1.15)">${stand(red ? '#f0604d' : '#4a4240')}</g><g transform="translate(${x} 98) scale(1.15)">${walk(red ? '#3b4a47' : '#3fd0b2')}</g>`;
    add('traffic-light-pedestrian', '320 250', 'ほこうしゃの しんごう。うえの あかは とまる ひと、したの あおは あるく ひと', `
      ${bg(250, '#dcebee')}${cloud(24, 40, 0.55)}${cloud(188, 26, 0.5)}${town(180, '#c3d8de', [[24, 46], [44, 70], [112, 40], [140, 64], [176, 36], [204, 56], [276, 38], [300, 66], [320, 44]])}
      <rect y="176" width="320" height="74" fill="#6f7b82"/><rect y="172" width="320" height="8" fill="#b9c9a8"/>
      <path d="M0 192H157V250H0Z" fill="#e0d3ba"/><path d="M0 188H157V193H0Z" fill="#b7ab94"/><path d="M28 206h34v5H28zM66 206h34v5H66zM104 206h34v5h-34z" fill="#e5b844"/>
      <path d="M163 192H240L246 250H163Z" fill="#e0d3ba"/><path d="M163 188H240L246 250H242L236 193H163Z" fill="#b7ab94"/>${[0, 1, 2].map(i => `<path d="M${252 + i * 26} 186h13l${3 + i * 3} 64h-14z" fill="${WHITE}"/>`).join('')}<rect x="157" width="6" height="250" fill="${WHITE}"/>
      ${box(56, 1)}${box(220, 0)}
      ${shadow(118, 214, 14, 3)}${person(118, 212, 1.5, { top: '#c9634e', bottom: '#4f6f8c' })}
      ${shadow(284, 214, 17, 3)}${kid(284, 187, 1.36, { flip: -1, top: '#6a98bd', bottom: '#5a5f70', long: true, happy: true, armN: [[0, -13], [5, -7], [10, -5]], armF: [[0, -13], [-5, -7], [-8, -2]], legN: [[1, 0], [6, 8], [9, 16]], legF: [[-1, 0], [-3, 9], [-10, 15]] })}
      ${tag(78, 233, 'とまる ひと', null, null, 13)}${tag(242, 233, 'あるく ひと', null, null, 13)}`);
  }

  // ---------- あおい やじるし ----------
  add('traffic-light-arrow', '320 270', 'くるまの しんごうが あかでも、したに あおい やじるしが でたら、やじるしの ほうへ すすめる', `
    ${bg(270, '#dcebee')}${cloud(34, 56, 0.62)}${cloud(286, 34, 0.55)}${town(162, '#c3d8de', [[20, 40], [42, 74], [70, 52], [98, 34], [128, 20], [192, 0], [222, 22], [246, 58], [276, 40], [300, 72], [320, 48]])}
    <rect y="152" width="320" height="118" fill="#b9c9a8"/><path d="M0 152H124V160H0ZM196 152H320V160H196Z" fill="#e0d3ba"/><path d="M0 200H84L28 270H0ZM236 200H320V270H292Z" fill="#e0d3ba"/>
    <path d="M153 122H167L206 160H320V202H242L302 270H18L78 202H0V160H114Z" fill="#6f7b82"/>
    <path d="M160 126V156M160 206V270" stroke="${WHITE}" stroke-width="3"/><path d="M0 181H66M254 181H320" stroke="${WHITE}" stroke-width="2.600" stroke-dasharray="14 9"/><path d="M160 158H201M82 206H160" stroke="${WHITE}" stroke-width="4"/>
    ${tree(20, 160, 0.8)}${tree(98, 158, 0.6)}${tree(300, 160, 0.8)}
    ${shadow(180, 154, 14, 2)}${carF(180, 154, 0.66, '#5f9f7f', '#46806a')}
    <path d="M128 214Q128 171 172 171H262" stroke="${WHITE}" stroke-width="12" fill="none" stroke-linecap="round" opacity=".4"/><path d="M128 214Q128 171 172 171H262" stroke="#e09d62" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M280 171L259 159V183Z" fill="#e09d62"/>
    ${shadow(126, 262, 32, 5)}${carF(126, 262, 1.4, '#c9634e', '#a84c39', true)}<rect x="142.500" y="238.200" width="10" height="5.600" rx="2" fill="#f7d06a"/>
    <path d="M44 200V34H112" stroke="#8d9ca4" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M47 200V38" stroke="#74848c" stroke-width="2"/><path d="M110 34H158M116 34V46M156 34V46" stroke="#8d9ca4" stroke-width="4.500"/>
    <g transform="translate(-12 0)"><rect x="173" y="82" width="40" height="38" rx="7" fill="#48555c"/><rect x="173" y="82" width="40" height="34" rx="7" fill="#5d6c75"/><circle cx="193" cy="101" r="20" fill="#25a58c" opacity=".25"/><circle cx="193" cy="101" r="14.500" fill="#23282c"/><path d="M183 98H193V92L204 101L193 110V104H183Z" fill="#3fe0be"/></g>
    ${hsig(138, 62, 1.36, 'r')}
    ${tag(262, 102, 'あか ＋ やじるし', null, null, 12.5)}`);

  // ---------- ドアが また ひらく ----------
  add('elevator-door-safety', '320 250', 'しまりかけたドアのあいだに、めにみえないひかりのすだれがはってある。ひとがはいると、ドアがまたひらく', `
    ${bg(250, '#f3e6d6')}<rect y="212" width="320" height="38" fill="#c9a27c"/><rect y="207" width="320" height="6" fill="${WHITE}"/><path d="M0 232H320" stroke="#b98f68" stroke-width="1.500"/>
    <rect x="34" y="38" width="172" height="176" rx="3" fill="#8d9ca4"/><rect x="34" y="38" width="8" height="176" rx="3" fill="#a9b7be"/><rect x="198" y="38" width="8" height="176" rx="3" fill="#74848c"/>
    <rect x="50" y="54" width="140" height="160" fill="#e6cfa4"/><rect x="50" y="54" width="140" height="12" fill="#fff5cf"/><rect x="50" y="188" width="140" height="26" fill="#a97b55"/><path d="M50 142H190" stroke="#b98f68" stroke-width="5"/>
    <path d="M50 54H86V214H50Z" fill="#cdd6da"/><path d="M79 54H86V214H79Z" fill="#5d6c75"/><path d="M56 60H64L58 150H56Z" fill="#e4eaec"/><path d="M190 54H154V214H190Z" fill="#bcc7cc"/><path d="M154 54H161V214H154Z" fill="#5d6c75"/><path d="M168 60H176L170 150H168Z" fill="#dbe3e6"/>
    ${[...Array(13)].map((_, i) => `<circle cx="84" cy="${62 + i * 12}" r="1.800" fill="#f3a295"/><circle cx="156" cy="${62 + i * 12}" r="1.800" fill="#f3a295"/>`).join('')}
    <path d="${[...Array(13)].map((_, i) => `M86 ${62 + i * 12}H154`).join('')}" stroke="#d9503f" stroke-width="1.700" stroke-dasharray="4 3"/>
    ${shadow(120, 216, 24, 4)}${person(120, 214, 2.7, { top: '#e09d62', bottom: '#4f6f8c' })}
    ${arrow(54, 122, -90, 15, '#c97f3e', 8)}${arrow(186, 122, 90, 15, '#c97f3e', 8)}
    <rect x="222" y="134" width="22" height="40" rx="4" fill="#b7bdbf"/><rect x="222" y="134" width="18" height="40" rx="4" fill="#dfe6e8"/><circle cx="231" cy="146" r="6" fill="#e5b844"/><circle cx="231" cy="162" r="6" fill="#8d9ca4"/><path d="M231 142.500L234.500 148.500H227.500ZM231 165.500L234.500 159.500H227.500Z" fill="${WHITE}"/>
    <g transform="translate(286 222) scale(1.700)">${plant(0, 0)}</g>
    ${tag(120, 20, 'ひとが いると、また ひらく', null, null, 13)}${tag(262, 92, 'みえない ひかり', 147, 86)}`);

  // ---------- エレベーターの れきし ----------
  {
    const RH = 58, tower = (cut) => {
      const n = cut ? 7 : 12, top = 47 - n * 3.4;
      return `<path d="M34 47L${n1(34 + n * 0.35)} ${top}H${n1(58 - n * 0.35)}L58 47Z" fill="#b5654c"/><path d="M50 47V${top}H${n1(58 - n * 0.35)}L58 47Z" fill="#96503b"/>${[...Array(n)].map((_, i) => `<path d="M34 ${n1(45.4 - i * 3.4)}H58" stroke="#e8c9a6" stroke-width=".8"/>`).join('')}`;
    };
    const cage = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${c}"/><rect x="${x + 2.5}" y="${y + 2.5}" width="${w - 5}" height="${h - 5}" fill="#fbf1d9"/>`;
    const sc = [
      `<rect width="92" height="50" fill="#f0dcb4"/><rect y="42" width="92" height="8" fill="#d0b080"/><path d="M4 42V16H2V12H18V16H16V42Z" fill="#fffaf0"/><path d="M12 42V16H16V42Z" fill="#dccfb4"/><path d="M30 42V7H60" stroke="#8a6449" stroke-width="3.500" fill="none"/><path d="M42 24V12M54 12L73 30" stroke="#a98a5a" stroke-width="1.600"/><circle cx="48" cy="12" r="7" fill="#a97b55"/><circle cx="48" cy="12" r="2.500" fill="#f0dcb4"/><rect x="35" y="24" width="14" height="11" fill="#b9b09c"/><rect x="45" y="24" width="4" height="11" fill="#998f7a"/>${mini(80, 46, 0.62, { top: '#fffaf0', bottom: '#e9dfc9', arm: 'M-6 -21L-11 -26' })}`,
      `<rect width="92" height="50" fill="#8a7a6c"/><path d="M28 0H66V50H28Z" fill="#5f5248"/><path d="M6 8H20V22H6ZM74 8H88V22H74Z" fill="#cbb58a"/><path d="M47 0V7" stroke="#d9b77c" stroke-width="3"/><path d="M47 6L44 11M47 6L50.500 10M47 6V10" stroke="#d9b77c" stroke-width="1.100"/><path d="M47 14L44 11M47 14L50 11.500M47 14V20" stroke="#d9b77c" stroke-width="1.600"/><path d="M34 44L47 17L60 44" stroke="#d9b77c" stroke-width="1.500" fill="none"/><path d="M32 43H62V47H32Z" fill="#b98a5c"/>${mini(47, 43, 0.56, { top: '#6a98bd', o: true })}`,
      `<rect width="92" height="50" fill="#dcebee"/><path d="M0 50V24Q46 -14 92 24V50Z" fill="#eaf4f5"/><path d="M0 24Q46 -14 92 24M23 9V50M69 9V50" stroke="#b9d2d8" stroke-width="1.200" fill="none"/><path d="M27 2V46M65 2V46" stroke="#8a6449" stroke-width="3.500"/><path d="${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `M29 ${4 + i * 5}l4 2.500l-4 2.500zM63 ${4 + i * 5}l-4 2.500l4 2.500z`).join('')}" fill="#5d6c75"/><path d="M46 0V4M46 8V11" stroke="#a97b55" stroke-width="2.200"/><path d="M49 5l5 -2M49 7l5 2" stroke="#c9634e" stroke-width="1.500" stroke-linecap="round"/><path d="M31 33H61V37H31Z" fill="#a97b55"/><g transform="translate(46 33) scale(.52)">${mini(0, 0, 1, { top: '#3a4147', bottom: '#5a5f70', arm: UP })}<path d="M-10 -37H10V-39.500H6V-49H-6V-39.500H-10Z" fill="#23282c"/></g>${[[8, '#6b4a35'], [20, '#3f3a36'], [73, '#8a6449'], [85, '#5a4334']].map(([x, c]) => `<path d="M${x - 6} 50q0 -6 6 -6t6 6z" fill="#8a7a9e"/><circle cx="${x}" cy="41" r="4.500" fill="${c}"/>`).join('')}`,
      `<rect width="92" height="50" fill="#f3e0c8"/><rect y="43" width="92" height="7" fill="#b98f68"/><rect x="50" y="7" width="30" height="37" fill="#8a6449"/>${cage(53, 10, 24, 34, '#c9a24a')}${mini(65, 42, 0.6, { top: '#8a7a9e', bottom: '#5f5378', long: true })}<path d="M6 16H42M6 30H42" stroke="#a97b55" stroke-width="2.500"/><path d="M10 15q-2 -7 2 -8h3q4 1 2 8zM24 15l-1.500 -9h9l-1.500 9z" fill="#8dc3dc"/><path d="M9 29q5 -10 10 0zM34 29v-8h5v8z" fill="#e5b844"/><path d="M22 29v-4h8v4z" fill="#b7bdbf"/><rect x="4" y="34" width="40" height="10" fill="#a97b55"/>`,
      `<rect width="92" height="50" fill="#d9e0d2"/><rect y="43" width="92" height="7" fill="#b9a98c"/><path d="M28 0V46M58 0V46" stroke="#74848c" stroke-width="2.500"/>${cage(31, 8, 24, 32, '#5f9f7f')}${mini(43, 37, 0.58, { top: '#c9634e' })}<rect x="31" y="40" width="24" height="5" rx="1.500" fill="#48555c"/><circle cx="37" cy="42.500" r="2" fill="#c9634e"/><path d="M74 9L64 26H72L68 40L82 21H74L79 9Z" fill="#e5b844"/><path d="M58 40H64" stroke="#c4972c" stroke-width="1.600"/><path d="M12 18L17 25H14V36H10V25H7Z" fill="#e09d62"/>`,
      `<rect width="92" height="50" fill="#cfe3ea"/>${cloud(74, 13, 0.4)}<rect y="45" width="92" height="5" fill="#b9a98c"/>${tower(0)}<path d="M37 6.500L46 .5L55 6.500Z" fill="#5d6c75"/><path d="M4 46V38L13 32L22 38V46ZM66 46V39L75 33L84 39V46Z" fill="#c9b08c"/><path d="M1 39L13 31L25 39ZM63 40L75 32L87 40Z" fill="#74848c"/>`,
      `<rect width="92" height="50" fill="#dccdb8"/><rect y="45" width="92" height="5" fill="#a3917a"/>${tower(1)}<path d="M36 25V17L40 21L43 15L47 22L50 18L53 23L56 20V25Z" fill="#b5654c"/><path d="M62 46l3 -6l7 1l3 5zM76 46l2 -4h6l2 4zM18 46l3 -5h7l3 5z" fill="#96503b"/><path d="M66 30l6 -2l2 5l-6 2zM60 16l5 1l-1 5l-5 -1z" fill="#b5654c"/><circle cx="24" cy="40" r="4.500" fill="#efe6d6" opacity=".7"/><circle cx="68" cy="38" r="5" fill="#efe6d6" opacity=".6"/><path d="M8 34l-4 3l4 3l-4 3M84 34l4 3l-4 3l4 3" stroke="#a34a38" stroke-width="1.800" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`];
    const tx = [['きげんぜん', 'ロープと かっしゃで もちあげる'], ['1830ねんだい', 'ひとが のる エレベーター', '（でも ロープが きれる）'], ['1854', 'オーチスが ロープを きって', 'みせる'], ['1857', 'おみせに あんぜんな', 'エレベーターが つく'], ['1880', 'でんきの エレベーター', '（ドイツ）'], ['1890', 'にほん はじめての でんきの', 'エレベーター（あさくさ）'], ['1923', 'じしんで とうが こわれる']];
    add('elevator-history', '320 416', 'エレベーターのれきし。きげんぜんはロープとかっしゃでもちあげ、1830ねんだいにひとがのるエレベーターができたがロープがきれた。1854ねんにオーチスがロープをきってもおちないところをみせ、1857ねんにおみせにあんぜんなエレベーターがつき、1880ねんにドイツででんきのエレベーターができた。1890ねんににほんではじめてのでんきのエレベーターがあさくさについたが、1923ねんにじしんでとうがこわれた', `
      <defs><clipPath id="elevator-history-c"><rect width="92" height="50" rx="7"/></clipPath></defs>${bg(416, '#f6ecdc')}${[1, 3, 5].map(i => `<rect y="${i * RH + 5}" width="320" height="${RH}" fill="#efe1cb"/>`).join('')}
      <rect x="8" width="24" height="416" fill="#6f7f88"/><path d="M11 0V416M29 0V416" stroke="#8d9ca4" stroke-width="2"/><path d="M18.500 0V416M21.500 0V416" stroke="#2f3336" stroke-width="1.300"/>
      ${sc.map((s, i) => `<g transform="translate(40 ${9 + i * RH})"><g clip-path="url(#elevator-history-c)">${s}</g></g><circle cx="20" cy="${34 + i * RH}" r="7.500" fill="${WHITE}"/><circle cx="20" cy="${34 + i * RH}" r="5" fill="#e09d62"/>${yr(136, (tx[i].length > 2 ? 22 : 30) + i * RH, tx[i][0])}${li(136, (tx[i].length > 2 ? 38 : 47) + i * RH, tx[i].slice(1), 16)}`).join('')}`);
  }

  // ---------- エレベーターの ことば ----------
  add('elevator-words', '320 240', 'エレベーターは、えいごのエレベーター、もとはラテンごの「もちあげるもの」', `
    ${bg(240, '#f3e6d6')}<rect y="196" width="320" height="44" fill="#d8bd97"/><rect y="192" width="320" height="5" fill="${WHITE}"/>
    <rect x="170" y="14" width="136" height="5" rx="2" fill="#b98f68"/><path d="M188 18V40M288 18V40M188 78V104M288 78V104" stroke="#8a6449" stroke-width="2"/>
    <rect x="172" y="42" width="136" height="42" rx="7" fill="#c9b08c"/><rect x="170" y="40" width="136" height="41" rx="7" fill="${WHITE}"/><rect x="172" y="106" width="136" height="42" rx="7" fill="#c9b08c"/><rect x="170" y="104" width="136" height="41" rx="7" fill="${WHITE}"/>
    <rect x="26" width="96" height="206" fill="#8d9ca4"/><rect x="32" width="84" height="200" fill="#bfd9e2"/><path d="M36 0V200M112 0V200" stroke="#dcebee" stroke-width="3"/><path d="M26 200H122V206H26Z" fill="#5d6c75"/>
    <path d="M70 0V62M74 0V62M78 0V62" stroke="#2f3336" stroke-width="1.400"/><path d="M62 70Q74 54 86 70Z" fill="#3a3f42"/>
    <rect x="40" y="68" width="68" height="78" rx="6" fill="#e09d62"/><rect x="100" y="68" width="8" height="78" rx="4" fill="#c47f45"/><rect x="45" y="74" width="56" height="64" rx="3" fill="#fbf1d9"/><rect x="45" y="74" width="56" height="6" fill="#fff8d8"/><path d="M45 114H101" stroke="#d9c4a2" stroke-width="3"/><rect x="45" y="132" width="56" height="6" fill="#c9a27c"/>
    ${person(61, 135, 1.25, { top: '#6a98bd', bottom: '#5a5f70' })}${person(86, 135, 1, { top: '#e5b844', bottom: '#c9634e', long: true })}
    ${[52, 74, 96].map(x => `<path d="M${x} 156V${x === 74 ? 184 : 174}" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity=".8"/>`).join('')}
    ${arrow(146, 70, 0, 78, '#e09d62', 11)}
    <g transform="translate(300 206) scale(1.500)">${plant(0, 0)}</g>${shadow(212, 207, 12, 3)}${kid(212, 190, 0.95, { flip: -1, head: -18, top: '#5f9f7f', bottom: '#8a7a69' })}
    ${T(238, 66, 'エレベーター', 16, '#a34a38', 'middle', 700)}${T(238, 130, 'もちあげる もの', 16, '#a34a38', 'middle', 700)}${tag(124, 224, 'ことばの いみは「もちあげる」', null, null, 13)}`);

  // ---------- エレベーターの かがみ ----------
  add('elevator-mirror', '320 250', 'くるまいすのひとはうしろむきにおりるので、おくのかがみでうしろをみる', `
    ${bg(250, '#f3e6d6')}<rect width="30" height="250" fill="#6f7f88"/><path d="M0 206H250V250H0Z" fill="#8d9ca4"/><path d="M250 206H320V250H250Z" fill="#c9a27c"/><rect x="250" y="201" width="70" height="6" fill="#dfc39d"/><path d="M250 0H262V46H250Z" fill="#c9b694"/>
    <rect x="30" y="34" width="218" height="176" rx="4" fill="#c9a27c"/><rect x="40" y="44" width="208" height="156" fill="#f0dfba"/><rect x="40" y="44" width="208" height="10" fill="#fff8d8"/><rect x="40" y="200" width="208" height="6" fill="#8a6449"/><path d="M58 156H226" stroke="#c9a27c" stroke-width="5" stroke-linecap="round"/>
    <rect x="224" y="54" width="24" height="146" fill="#bcc7cc"/><rect x="224" y="54" width="5" height="146" fill="#dbe3e6"/><rect x="243" y="54" width="5" height="146" fill="#8d9ca4"/>
    <rect x="40" y="92" width="12" height="82" rx="2" fill="#7d96a3"/><rect x="44" y="95" width="8" height="76" fill="#cfeaf4"/><path d="M45 104L51 98V112L45 118Z" fill="${WHITE}"/>
    <path d="M144 139L52 158L234 197" stroke="#3f78a6" stroke-width="2.200" stroke-dasharray="6 4" fill="none"/><path d="M240 198.500L230 192L228 200.500Z" fill="#3f78a6"/>
    ${shadow(152, 202, 40, 4)}
    <path d="M168 134H178M168 134V176H138L128 194H118" stroke="#48555c" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${kid(153, 172, 1.35, { flip: -1, head: 2, top: '#c9634e', bottom: '#4f6f8c', armN: [[0, -13], [2, -6], [7, -3]], legN: [[0, 0], [13, 0], [17, 14]], legF: [[0, 0], [12, 0], [15, 14]] })}
    <circle cx="160" cy="180" r="20" fill="none" stroke="#2f3336" stroke-width="4"/><circle cx="160" cy="180" r="15.500" fill="none" stroke="#b7bdbf" stroke-width="1.800"/><path d="M160 165V195M145 180H175M149.400 169.400L170.600 190.600M170.600 169.400L149.400 190.600" stroke="#b7bdbf" stroke-width="1.200"/><circle cx="160" cy="180" r="4" fill="#48555c"/><circle cx="133" cy="194" r="6" fill="#2f3336"/><circle cx="133" cy="194" r="2.500" fill="#b7bdbf"/>
    ${arrow(218, 118, 90, 26, '#e09d62', 9)}
    <g transform="translate(296 206) scale(1.600)">${plant(0, 0)}</g>
    ${tag(84, 72, 'おくの かがみ', 48, 100, 13)}${tag(284, 92, 'ドア', 238, 110, 13)}${tag(124, 230, 'うしろむきに おりる', null, null, 13)}`);

  // ---------- エレベーターの ボタン ----------
  {
    const br = { 1: [0], 2: [0, 1], 3: [0, 3], 4: [0, 3, 4] };
    // てんじ：数のしるし（3・4・5・6の点）＋ 数
    const ten = (x, y, n) => [[x, [2, 3, 4, 5]], [x + 10, br[n]]].map(([a, l]) => l.map(d => `<circle cx="${a + (d > 2 ? 4 : 0)}" cy="${y - 4 + (d % 3) * 4}" r="1.500" fill="#fffdf8" stroke="#74848c" stroke-width=".7"/>`).join('')).join('');
    const btn = (x, y, r, on) => `<circle cx="${x + 0.8}" cy="${y + 1.6}" r="${r + 1.2}" fill="#6f7f88"/><circle cx="${x}" cy="${y}" r="${r}" fill="${on ? '#f7d9a0' : WHITE}"/>`;
    add('elevator-buttons', '320 280', 'かごのなかのボタン。ひらくがひだり、しめるがみぎ。ボタンのひだりにてんじがある。よこのかべのひくいところに、くるまいすのひとのボタン', `
      ${bg(280, '#ecd9b4')}<path d="M176 0H320V280H176Z" fill="#f6e8c8"/><path d="M176 0H320V14H190Z" fill="#fff8d8"/><path d="M0 0H176V14H0Z" fill="#f3e3bf"/><rect x="172" width="5" height="280" fill="#c9a27c"/>
      <path d="M0 262H175L192 280H0Z" fill="#a97b55"/><path d="M176 262H320V280H192Z" fill="#8a6449"/>
      <path d="M52 20H146Q152 20 152 26V200Q152 206 146 206H52Q46 206 46 200V26Q46 20 52 20Z" fill="#74848c"/><path d="M52 20H143Q149 20 149 26V197Q149 203 143 203H52Q46 203 46 197V26Q46 20 52 20Z" fill="#c3cdd2"/><path d="M52 23H70L52 90Z" fill="#dbe3e6"/>
      ${[4, 3, 2, 1].map((n, i) => { const y = 42 + i * 33; return btn(114, y, 13, n === 3) + T(114, y + 5.5, n, 16, '', 'middle', 700) + ten(74, y, n); }).join('')}
      ${btn(74, 178, 14)}${btn(120, 178, 14)}<path d="M71.500 172V184L63.500 178ZM76.500 172V184L84.500 178ZM109.500 172V184L117.500 178ZM130.500 172V184L122.500 178Z" fill="${INK}"/>
      <path d="M192 118H320" stroke="#c9a27c" stroke-width="8"/><path d="M192 116H320" stroke="#e0c096" stroke-width="3"/><circle cx="192" cy="118" r="4" fill="#c9a27c"/>
      <g transform="translate(0 46)"><rect x="190" y="148" width="122" height="42" rx="6" fill="#8d9ca4"/><rect x="190" y="148" width="119" height="39" rx="6" fill="#cfd8dc"/>
      ${[1, 2, 3, 4].map((n, i) => btn(206 + i * 22, 168, 9.5) + T(206 + i * 22, 172.600, n, 13, '', 'middle', 700)).join('')}
      <rect x="286" y="157" width="20" height="22" rx="2" fill="#3f78a6"/><circle cx="294" cy="161" r="1.800" fill="${WHITE}"/><path d="M294 164V170H299L301.500 175M294 167H299" stroke="${WHITE}" stroke-width="1.700" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M291.500 168A4.300 4.300 0 1 0 297.500 173.500" stroke="${WHITE}" stroke-width="1.500" fill="none" stroke-linecap="round"/></g>
      ${tag(29, 108, 'てんじ', 68, 108, 11.5)}${tag(62, 222, 'ひらく', 72, 189)}${tag(134, 222, 'しめる', 122, 189)}${tag(248, 172, 'ひくい ところにも', 240, 201, 12.5)}`);
  }

  // ---------- けんさの しるし ----------
  add('elevator-inspection-sticker', '320 240', 'かごのなかのかべに「ていきけんさほうこくずみしょう」のシールがはってある。そのとしのけんさをうけて、やくしょにとどけたしるし', `
    ${bg(240, '#efdfba')}<path d="M0 0H320L300 16H20Z" fill="#fff8d8"/><path d="M0 0L20 16V204L0 230Z" fill="#dcc79c"/><path d="M320 0L300 16V204L320 230Z" fill="#cfb98c"/><path d="M0 230L20 204H300L320 230V240H0Z" fill="#a97b55"/><path d="M20 200H300V205H20Z" fill="#c9a27c"/>
    <path d="M20 160H300" stroke="#c9a27c" stroke-width="8"/><path d="M20 158H300" stroke="#e8caa0" stroke-width="3"/>
    <rect x="50" y="46" width="124" height="74" rx="7" fill="#c9b07c"/><rect x="48" y="43" width="124" height="74" rx="7" fill="#f0c95a"/><rect x="53" y="48" width="114" height="64" rx="4" fill="#fbe7ad"/>${T(110, 76, 'ていきけんさ', 15, '', 'middle', 700)}${T(110, 98, 'ほうこくずみ', 15, '', 'middle', 700)}
    <rect x="196" y="48" width="88" height="58" rx="4" fill="#b9a47a"/><rect x="194" y="45" width="88" height="58" rx="4" fill="#e6ebec"/><circle cx="200" cy="51" r="1.500" fill="#8d9ca4"/><circle cx="276" cy="51" r="1.500" fill="#8d9ca4"/><circle cx="200" cy="97" r="1.500" fill="#8d9ca4"/><circle cx="276" cy="97" r="1.500" fill="#8d9ca4"/>${T(238, 71, '11にんのり', 13)}${T(238, 91, '750キロ', 13)}
    ${shadow(214, 224, 24, 4)}${shadow(256, 220, 18, 3)}${kid(214, 189, 1.95, { flip: -1, head: -16, happy: true, top: '#6a98bd', bottom: '#5a5f70', armN: [[0, -13], [7, -17], [14, -22]] })}${kid(258, 194, 1.5, { flip: -1, head: -14, top: '#c9634e', bottom: '#4f6f8c', long: true })}
    ${tag(100, 142, 'けんさ しました', 100, 113, 13)}`);

  // ---------- いちばん はやい エレベーター ----------
  add('elevator-speed', '320 300', 'せかいでいちばんはやいエレベーターは、のぼりで1ぷんに1260メートル。こうそくどうろのくるまくらいのはやさ', `
    ${bg(300, '#bcd9e6')}${cloud(44, 56, 0.8)}${cloud(282, 160, 0.7)}${cloud(28, 176, 0.5)}
    ${town(250, '#a9c4d0', [[18, 40], [44, 66], [70, 34], [96, 54], [212, 0], [236, 46], [262, 76], [292, 40], [320, 58]])}
    <path d="M104 250V34L120 12H190L206 34V250Z" fill="#8fa9b6"/><path d="M104 250V34L120 12H130V250Z" fill="#a9c1cc"/><path d="M180 250V12H190L206 34V250Z" fill="#748f9d"/>
    <path d="${[...Array(13)].map((_, i) => `M107 ${46 + i * 16}H127M183 ${46 + i * 16}H203`).join('')}" stroke="#d3e6ec" stroke-width="5"/><rect x="132" y="12" width="46" height="238" fill="#4f5d65"/><path d="M135 12V250M175 12V250" stroke="#8d9ca4" stroke-width="2"/>
    <path d="M150 12V60M155 12V60M160 12V60" stroke="#2f3336" stroke-width="1.300"/>
    <path d="M137 116H173L167 218H143Z" fill="#f7e08a" opacity=".28"/><path d="M143 124V196M155 126V222M167 124V186" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity=".85"/>
    <path d="M137 80Q137 58 155 56Q173 58 173 80V98Q173 118 155 120Q137 118 137 98Z" fill="#e09d62"/><path d="M164 58Q173 62 173 80V98Q173 114 164 118Z" fill="#c47f45"/><rect x="142" y="70" width="26" height="36" rx="5" fill="#fbf1d9"/>${person(155, 105, 0.78, { top: '#6a98bd', bottom: '#5a5f70', arm: armUp('#6a98bd') })}
    ${arrow(222, 50, 0, 104, '#e09d62', 11)}
    <rect y="246" width="320" height="6" fill="#8d9ca4"/><rect y="252" width="320" height="34" fill="#6f7b82"/><rect y="284" width="320" height="7" fill="#b7bdbf"/><rect y="291" width="320" height="9" fill="#74848c"/><path d="M0 268H320" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="16 12" opacity=".7"/>
    ${shadow(68, 281, 32, 4)}${car(68, 281, 1, '#c9634e', '#a84c39')}<path d="M8 256H28M2 266H26M10 276H30" stroke="${WHITE}" stroke-width="2.600" stroke-linecap="round" opacity=".85"/>
    ${tag(206, 268, 'くるま くらいの はやさ')}${T(276, 84, '1ぷんに', 14)}${T(276, 110, '1260m', 21, '#a34a38', 'middle', 700)}${T(52, 112, 'びゅーん', 17, '#a34a38', 'middle', 700)}`);

  // ---------- おなかが フワッ ----------
  add('elevator-stomach-float', '320 250', 'エレベーターが さがりはじめた いっしゅん、おなかが フワッと する', `
    ${bg(250, '#e9dcc4')}<rect x="30" width="150" height="250" fill="#6f7f88"/><path d="M36 0V250M174 0V250" stroke="#8d9ca4" stroke-width="3"/><path d="M0 214H30M180 214H320" stroke="#c9a27c" stroke-width="7"/><path d="M0 217H30V250H0ZM180 217H320V250H180Z" fill="#d3bd97"/>
    <path d="M100 0V26M105 0V26M110 0V26" stroke="#2f3336" stroke-width="1.500"/><path d="M90 34Q105 16 120 34Z" fill="#3a3f42"/><path d="M52 30V8M66 26V6M144 26V6M158 30V8" stroke="${WHITE}" stroke-width="2.600" stroke-linecap="round" opacity=".6"/>
    <rect x="42" y="32" width="126" height="172" rx="8" fill="#e09d62"/><rect x="156" y="32" width="12" height="172" rx="6" fill="#c47f45"/><rect x="50" y="41" width="108" height="152" rx="3" fill="#fbf1d9"/><rect x="50" y="41" width="108" height="9" fill="#fff8d8"/><path d="M50 142H158" stroke="#d9c4a2" stroke-width="5"/><rect x="50" y="180" width="108" height="13" fill="#c9a27c"/>
    ${shadow(105, 188, 28, 4)}${person(105, 187, 3.1, { top: '#6a98bd', bottom: '#5b4636', mouth: OH, arm: '<path d="M-6 -21.500L-9.500 -15.500L-5.500 -13.300M6 -21.500L9.500 -15.500L5.500 -13.300" stroke="#5684a9" stroke-width="3.300" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-4.600" cy="-13" r="1.700" fill="#f3cfae"/><circle cx="4.600" cy="-13" r="1.700" fill="#f3cfae"/>' })}
    <ellipse cx="105" cy="134" rx="12.500" ry="9.500" fill="#f7d9a0"/>${wave(100, 141, 13)}${wave(106, 143, 17)}${wave(112, 141, 13)}
    ${arrow(214, 158, 180, 74, '#4f7fa8', 12)}
    ${T(268, 104, 'さがり', 14)}${T(268, 124, 'はじめ', 14)}${tag(250, 188, 'フワッ', 116, 137, 17, '#a34a38')}${tag(160, 230, 'おなかが フワッと するのは なぜ？', null, null, 13)}`);

  // ---------- くろい みち ----------
  {
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const cx = 180, cy = 100, R = 80, st = [];
    for (let k = 0; k < 5200; k++) {
      const r = k < 700 ? 9 + rnd() * 3 : k < 2200 ? 6 + rnd() * 2 : 3 + rnd() * 1.5, a = rnd() * 6.283, d = Math.sqrt(rnd()) * (R - r - 1), x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d;
      if (st.every(q => Math.hypot(q[0] - x, q[1] - y) > q[2] + r + 0.9)) st.push([x, y, r]);
    }
    const C = ['#a9aeb0', '#8d9599', '#b9b3a6', '#9aa7ad', '#a39c90'];
    const poly = ([x, y, r], f = 1) => { const n = r > 5 ? 6 : 5, t = x + y; return 'M' + [...Array(n)].map((_, i) => { const a = t + i / n * 6.283, q = r * f * (i % 2 ? 0.92 : 1.08); return `${n1(x + Math.cos(a) * q)} ${n1(y + Math.sin(a) * q)}`; }).join('L') + 'Z'; };
    const big = st.filter(q => q[2] > 8).sort((a, b) => Math.hypot(a[0] - 222, a[1] - 58) - Math.hypot(b[0] - 222, b[1] - 58))[0];
    // のりの まんなか（どの石からも いちばん とおい所）
    let gap = [0, 0, -9]; for (let x = 199; x < 246; x++) for (let y = 120; y < 160; y++) if (Math.hypot(x - cx, y - cy) < R - 6) { const m = Math.min(...st.map(q => Math.hypot(q[0] - x, q[1] - y) - q[2])); if (m > gap[2]) gap = [x, y, m]; }
    add('road-asphalt', '320 250', 'くろいみちをちかくでみると、くろいアスファルトのなかに、ちいさないしがぎっしりはいっている', `
      ${bg(250, '#dcebee')}${cloud(40, 34, 0.7)}${town(150, '#c3d8de', [[16, 30], [44, 56], [70, 38], [96, 62], [120, 30], [290, 44], [320, 60]])}<rect y="146" width="320" height="24" fill="#a9c58f"/>${tree(84, 160, 1)}${tree(300, 162, 1.1)}
      <rect y="166" width="320" height="84" fill="#4f575c"/><path d="M0 166H112L92 250H0Z" fill="#e0d3ba"/><path d="M112 166L92 250H101L120 166Z" fill="#b7ab94"/><path d="M120 166H320V172H118Z" fill="#5f686d"/>
      <g fill="#7d868b">${[...Array(40)].map(() => `<circle cx="${Math.round(118 + rnd() * 198)}" cy="${Math.round(176 + rnd() * 70)}" r="${n1(0.8 + rnd())}"/>`).join('')}</g>
      <ellipse cx="136" cy="222" rx="11" ry="5" fill="none" stroke="${WHITE}" stroke-width="2"/><path d="M126 219L${cx - 72} ${cy + 36}M147 222L${cx + 10} ${cy + R}" stroke="${WHITE}" stroke-width="1.800" stroke-dasharray="4 3"/>
      <circle cx="${cx + 2}" cy="${cy + 4}" r="${R + 8}" fill="#2a2924" opacity=".18"/><circle cx="${cx}" cy="${cy}" r="${R + 7}" fill="#c4972c"/><circle cx="${cx}" cy="${cy}" r="${R + 7}" fill="none"/><circle cx="${cx - 1}" cy="${cy - 1}" r="${R + 5}" fill="#e5b844"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="#26282a"/>
      ${C.map((c, i) => `<path d="${st.filter((_, k) => k % 5 === i).map(q => poly(q)).join('')}" fill="${c}"/>`).join('')}<path d="${st.filter(q => q[2] > 8).map(([x, y, r]) => poly([x - r * 0.2, y - r * 0.22, r], 0.5)).join('')}" fill="${WHITE}" opacity=".28"/>
      ${shadow(50, 229, 24, 4)}${kid(44, 208, 1.6, { rot: 12, head: 14, top: '#5f9f7f', bottom: '#4f6f8c', armN: [[0, -13], [8, -7], [12, 0]], armF: [[0, -13], [7, -4], [10, 2]], legN: [[1, 0], [11, -4], [9, 10]], legF: [[-1, 0], [8, -1], [4, 11]] })}
      ${tag(274, 17, 'いしの つぶ', n1(big[0]), n1(big[1]), 12.5)}${tag(262, 208, 'くろい のり', gap[0], gap[1], 12.5)}`);
  }

  // ---------- ゴゴゴの みぞ ----------
  {
    const top = (x, y, r, c, d) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-31" y="-14" width="64" height="33" rx="9" fill="#2a2924" opacity=".2"/><path d="M-24 -17h11v4h-11zM12 -17h11v4H12zM-24 13h11v4h-11zM12 13h11v4H12z" fill="${INK}"/><rect x="-32" y="-15.500" width="64" height="31" rx="9" fill="${d}"/><rect x="-32" y="-15.500" width="64" height="27" rx="9" fill="${c}"/><path d="M8 -12Q15 0 8 12L16 13.500Q23 0 16 -13.500Z" fill="#cfe3ea"/><path d="M-16 -11Q-20 0 -16 11L-22 12Q-27 0 -22 -12Z" fill="#cfe3ea"/><path d="M-12 -13H6L4 -11H-11ZM-12 13H6L4 11H-11Z" fill="#a9c8d4"/><path d="M28 -13q4 1 4 6h-3zM28 13q4 -1 4 -6h-3z" fill="#fbeeb4"/><path d="M-30 -12h3v5h-3zM-30 7h3v5h-3z" fill="#8f3b30"/></g>`;
    const bush = (x, y, r, c = '#5f9f7f') => `<circle cx="${x + 3}" cy="${y + 4}" r="${r}" fill="#2a2924" opacity=".14"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${n1(r * 0.55)}" fill="${WHITE}" opacity=".18"/>`;
    add('road-rumble-strips', '320 240', 'うえからみたみち。センターラインのうえに、みじかいみぞがれつになってきざまれている', `
      ${bg(240, '#a9c58f')}<path d="M0 0H120L104 28H0ZM200 212H320V240H188Z" fill="#c9c78a"/><path d="M0 8H115M0 17H110M196 222H320M191 231H320" stroke="#b3b077" stroke-width="2"/>
      <rect y="32" width="320" height="176" fill="#d6d0bd"/><rect y="38" width="320" height="164" fill="#5f6b72"/><path d="M0 47H320M0 193H320" stroke="${WHITE}" stroke-width="4"/><path d="M0 74H320M0 166H320" stroke="#57626a" stroke-width="12"/>
      <rect y="115" width="320" height="10" fill="#f0c040"/>${[...Array(23)].map((_, i) => `<rect x="${i * 14 + 3}" y="107" width="7" height="26" rx="2" fill="#30383d"/><path d="M${i * 14 + 8} 108.500V131.500" stroke="#838f96" stroke-width="1.800" stroke-linecap="round"/><path d="M${i * 14 + 8.5} 115V125" stroke="#c4972c" stroke-width="2"/>`).join('')}
      ${top(84, 76, 0, '#6a98bd', '#4f7fa8')}${top(246, 164, 180, '#d98472', '#c9634e')}
      ${bush(150, 14, 12)}${bush(178, 10, 15, '#4d8a6c')}${bush(300, 14, 14)}${bush(22, 226, 15)}${bush(52, 232, 11, '#4d8a6c')}${bush(134, 228, 13)}
      ${tag(98, 160, 'まんなかの せんの うえの みぞ', 119.500, 129)}`);
  }
})();
