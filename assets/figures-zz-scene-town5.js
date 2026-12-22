// 場面の図 まちのなか その5（トンネル・エスカレーター・かいだん・ひじょうぐち の話のいちばん上の図）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, shadow, cloud, sun, tree, plant, person, add } = window.AHA_SCENE;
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

  const n1 = v => +v.toFixed(1);
  // れきしの 小さい 人
  const mini = (x, y, s, o = {}) => {
    const { top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', skin = '#f3cfae', long = false, arm = 'M-6 -21L-8.600 -13M6 -21L8.600 -13', robe = false, over = '' } = o;
    return `<g transform="translate(${x} ${y}) scale(${s})">${robe ? `<path d="M-6 -14H6L8 0H-8Z" fill="${bottom}"/>` : `<path d="M-3 -13V-1M3 -13V-1" stroke="${bottom}" stroke-width="5"/>`}${long ? `<path d="M-9 -32L-8 -19H8L9 -32Z" fill="${hair}"/>` : ''}<path d="${arm}" stroke="${top}" stroke-width="4" stroke-linecap="round"/><path d="M-7 -24H7V-12H-7Z" fill="${top}"/><circle cy="-31" r="8.400" fill="${skin}"/><path d="M-9 -30Q-9 -41 0 -41T9 -30Q4 -36 -9 -30Z" fill="${hair}"/><path d="M-3 -29.500h.1M3 -29.500h.1" stroke="${INK}" stroke-width="2.400" stroke-linecap="round"/>${over}</g>`;
  };
  const RUN = c => `<circle cx="4.500" cy="-14.500" r="3.700" fill="${c}"/><g stroke="${c}" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M1 -8L-2 1" stroke-width="6"/><path d="M2 -8.500L8 -4L12 -7M0 -9L-7 -8L-10 -2" stroke-width="3"/><path d="M-1 1L6 5L4 13M-3 1L-6 8L-14 9" stroke-width="3.800"/></g>`;
  const G = '#1f9d6b';
  // ひじょうぐちの はこ。(x, y) が中心、72×41 を s ばい。みどり＝ここが でぐち
  const exitG = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-39" y="-23" width="78" height="46" rx="4" fill="#7d8d96"/><rect x="-36" y="-20.500" width="72" height="41" rx="2.500" fill="${G}"/><path d="M-36 -18Q-36 -20.500 -33.500 -20.500H33.500Q36 -20.500 36 -18V-11H-36Z" fill="${WHITE}" opacity=".14"/><path d="M8 15.500V-15.500H28V15.500" stroke="${WHITE}" stroke-width="4" fill="none"/><g transform="translate(-11 1.500)">${RUN(WHITE)}</g></g>`;
  // しろ＝でぐちは こっち（みぎむきの やじるし）
  const exitW = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-39" y="-23" width="78" height="46" rx="4" fill="#7d8d96"/><rect x="-36" y="-20.500" width="72" height="41" rx="2.500" fill="${WHITE}"/><g transform="translate(-14 1.500)">${RUN(G)}</g><path d="M7 0H28M20 -8L28.500 0L20 8" stroke="${G}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  // よこから見た エスカレーター（右あがり）。ot は だんの したの あつみ、rh は てすりの たかさ
  const esc = ({ x, y, W, H, n, L, R, ot = 34, rh = 50, rw = 6 }) => {
    const X = x + n * W, Y = y - n * H;
    let p = `M${L} ${y}H${x}`; for (let i = 0; i < n; i++) p += `V${n1(y - (i + 1) * H)}H${x + (i + 1) * W}`; p += `H${R}`;
    let t = '';
    for (let i = 0; i < n; i++) { const a = x + i * W, b = n1(y - (i + 1) * H); t += `<path d="M${a} ${b}h${W}v3.500h${-W}z" fill="#dfe6e8"/><path d="M${a} ${b}h4v3.500h-4z" fill="#e5b844"/><path d="M${a} ${b + 3.5}h3v${n1(H - 3.5)}h-3z" fill="#b9c6ca"/>`; }
    const r = `M${L + 14} ${y - 8}Q${L + 2} ${y - 9} ${L + 3} ${y - rh + 12}Q${L + 4} ${y - rh} ${L + 16} ${y - rh}H${x - 16}Q${x - 8} ${y - rh} ${x} ${n1(y - rh - 5)}L${X - 26} ${n1(Y - rh + 5)}Q${X - 18} ${Y - rh} ${X - 8} ${Y - rh}H${R - 16}Q${R - 4} ${Y - rh} ${R - 3} ${Y - rh + 12}Q${R - 2} ${Y - 9} ${R - 14} ${Y - 8}`;
    return { X, Y, back: `<path d="${r}L${X} ${Y}L${x} ${y}Z" fill="#cde2e8" opacity=".75"/><path d="M${L + 14} ${y - 8}H${x - 6}L${X - 14} ${Y - 8}H${R - 14}V${Y}H${X}L${x} ${y}H${L + 14}Z" fill="#a9b9c0"/>`,
      rail: `<path d="${r}" fill="none" stroke="${INK}" stroke-width="${rw}" stroke-linecap="round" stroke-linejoin="round"/><path d="M${L + 18} ${y - rh - 1.2}H${x - 14}M${x + 2} ${n1(y - rh - 7.5)}L${X - 28} ${n1(Y - rh + 4)}M${X - 6} ${Y - rh - 1.2}H${R - 18}" stroke="#7d8488" stroke-width="1.400" stroke-linecap="round"/>`,
      steps: `<path d="${p}V${Y + ot}H${X + 8}L${x + 8} ${y + ot}H${L}Z" fill="#6f7f88"/><path d="M${R} ${Y + ot - 9}V${Y + ot}H${X + 8}L${x + 8} ${y + ot}H${L}V${y + ot - 9}H${x + 3}L${X + 3} ${Y + ot - 9}Z" fill="#54636b"/><path d="M${L} ${y}H${x}v3.500H${L}ZM${X} ${Y}H${R}v3.500H${X}Z" fill="#dfe6e8"/>${t}` };
  };

  // ---------- トンネルの ことば ----------
  {
    const st = []; for (let i = 0; i < 11; i++) { const a = Math.PI * i / 10, c = Math.cos(a), s = Math.sin(a); st.push(`M${n1(160 - 54 * c)} ${n1(150 - 54 * s)}L${n1(160 - 68 * c)} ${n1(150 - 68 * s)}`); }
    let br = ''; for (let i = 0; i < 9; i++) br += `M74 ${80 + i * 14}H246`;
    add('tunnel-words', '320 260', 'トンネルはえいご。むかしのにっぽんではずいどう。いりぐちのうえのなまえのいたはへんがく', `
      ${bg(260, '#cfe5ea')}
      <path d="M0 140Q26 84 74 62Q160 4 250 60Q296 86 320 128V230H0Z" fill="#6fa583"/><path d="M160 32Q220 34 250 60Q296 86 320 128V230H250Z" fill="#5c9274"/>
      ${tree(56, 86, 1)}${tree(28, 116, 1.1, '#4f8f6e')}${tree(272, 84, 1.1, '#4f8f6e')}${tree(300, 118, 1.1)}
      <path d="M74 208V74H246V208Z" fill="#b8705a"/><path d="M216 74H246V208H216Z" fill="#a4604c"/><path d="${br}" stroke="#d0917c" stroke-width="1.300"/><path d="M92 80v14M128 80v14M192 80v14M228 80v14M82 94v14M238 94v14M92 108v14M226 108v14M84 122v14M236 122v14M80 150v14M240 150v14M84 178v14M236 178v14" stroke="#d0917c" stroke-width="1.300"/>
      <path d="M66 58H254V74H66Z" fill="#d9d5c9"/><path d="M66 68H254V74H66Z" fill="#b5b0a3"/><path d="M92 208V150A68 68 0 0 1 228 150V208Z" fill="#d9d5c9"/><path d="${st.join('')}M92 170h14M92 190h14M214 170h14M214 190h14" stroke="#a9a496" stroke-width="1.800"/>
      <path d="M106 208V150A54 54 0 0 1 214 150V208Z" fill="#3f4a50"/><path d="M122 208V154A38 38 0 0 1 198 154V208Z" fill="#4f5c63"/><path d="M138 208V162A22 22 0 0 1 182 162V208Z" fill="#65747c"/><path d="M151 194V179A9 9 0 0 1 169 179V194Z" fill="#eaf6f8"/><path d="M151 188Q160 181 169 187V194H151Z" fill="#8fbf8a"/>
      <path d="M0 206H320V260H0Z" fill="#8fb98a"/><path d="M151 194H169L214 208L262 260H62L106 208Z" fill="#c9b694"/><path d="M106 208H214L151 194Z" fill="#8f866f" opacity=".6"/>
      <rect x="114" y="82" width="92" height="25" rx="2" fill="#8a7a69"/><rect x="117" y="84" width="86" height="20" rx="1" fill="#efe8d6"/>${T(160, 99, 'ずいどう', 15, '#4a4038', 'middle', 700)}
      ${shadow(48, 230, 12, 3)}${person(48, 230, 1.25, { top: '#e5b844', bottom: '#4f6f8c', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L13 -29" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="13.800" cy="-30" r="1.800" fill="#f3cfae"/>' })}
      ${tag(270, 34, 'へんがく', 201, 88, 13)}${tag(70, 24, 'トンネル（えいご）', 128, 128, 13)}
      ${T(190, 248, 'むかしの にっぽんでは「ずいどう」', 12)}`);
  }

  // ---------- ジェットファン ----------
  {
    const fan = (x, y) => `<path d="M${x + 18} ${y - 14}V${y - 34}M${x + 62} ${y - 14}V${y - 34}" stroke="#8fa3ad" stroke-width="4"/><path d="M${x} ${y - 16}H${x + 76}Q${x + 82} ${y} ${x + 76} ${y + 16}H${x}Z" fill="#b7c3c8"/><path d="M${x} ${y - 16}H${x + 78}L${x + 79} ${y - 8}H${x}Z" fill="#dfe6e8"/><path d="M${x} ${y + 7}H${x + 79}L${x + 77} ${y + 16}H${x}Z" fill="#8d9ca4"/><path d="M${x + 24} ${y - 16}v32M${x + 54} ${y - 16}v32" stroke="#7d8d96" stroke-width="2"/><ellipse cx="${x}" cy="${y}" rx="8" ry="17" fill="#dfe6e8"/><ellipse cx="${x}" cy="${y}" rx="6" ry="13.500" fill="#36424a"/><path d="M${x} ${y - 12}V${y + 12}M${x - 5} ${y - 6}L${x + 5} ${y + 6}M${x - 5} ${y + 6}L${x + 5} ${y - 6}" stroke="#9fb0b8" stroke-width="2"/><ellipse cx="${x}" cy="${y}" rx="2" ry="4" fill="#dfe6e8"/>`;
    const jet = (x, y, l) => [-9, 0, 9].map((d, i) => { const k = l - Math.abs(d) * 0.9; return `<path d="M${x} ${y + d}q${k / 4} ${-4} ${k / 2} 0t${k / 2} 0" stroke="#a9d6ea" stroke-width="3" fill="none" stroke-linecap="round"/>${i === 1 ? `<path d="M${x + k - 3} ${y - 7}L${x + k + 7} ${y}L${x + k - 3} ${y + 7}Z" fill="#a9d6ea" stroke="#a9d6ea" stroke-width="2" stroke-linejoin="round"/>` : ''}`; }).join('');
    add('tunnel-jet-fan', '320 244', 'ながいトンネルのてんじょうに、ジェットきのエンジンのようなおおきなつつがさがっている。ジェットファン', `
      ${bg(244, '#58656d')}<path d="M0 0H320V26H0Z" fill="#8a6f52"/><path d="M0 0H320V8H0Z" fill="#6fa583"/><path d="M0 24H298V36H0Z" fill="#c9cfcf"/><path d="M0 32H298V36H0Z" fill="#9aa5aa"/>
      <path d="M0 36H298V170H0Z" fill="#66747c"/><path d="M0 110H298V170H0Z" fill="#7a8890"/><path d="M50 36V170M130 36V170M210 36V170M290 36V170" stroke="#5a676f" stroke-width="2"/>
      ${[24, 104, 184, 264].map(x => `<path d="M${x - 12} 110h24l14 60h-52z" fill="#fbeeb4" opacity=".16"/><rect x="${x - 13}" y="104" width="26" height="6" rx="2" fill="#fbeeb4"/>`).join('')}
      <path d="M298 0H320V178H298Z" fill="#cfe5ea"/><path d="M298 140Q310 130 320 136V178H298Z" fill="#8fbf8a"/><path d="M288 16H302V178H288Z" fill="#dcd6c6"/><path d="M297 16H302V178H297Z" fill="#b9b2a0"/>
      <rect y="170" width="320" height="74" fill="#4d585e"/><path d="M0 166H320V173H0Z" fill="#b7bdbf"/><path d="M0 192H320" stroke="${WHITE}" stroke-width="3" stroke-dasharray="22 14"/>
      ${fan(18, 74)}${fan(160, 74)}${jet(106, 74, 38)}${jet(248, 74, 30)}
      ${shadow(70, 183, 26, 3)}${car(72, 183, 0.9, '#6a98bd', '#4f7fa8')}${shadow(196, 214, 42, 4)}${car(196, 214, 1.35, '#c9634e', '#a84c39')}
      ${T(160, 235, 'てんじょうの ジェットファン', 14, WHITE)}${tag(128, 128, 'おおきな つつ', 88, 80, 12.5)}`);
  }

  // ---------- しんかんせんの フード ----------
  add('tunnel-shinkansen-hood', '320 250', 'しんかんせんのトンネルのいりぐちには、やまからコンクリートのはこがとびだしたようなぶぶんがあり、よこにまどのようなあながある', `
      ${bg(250, '#cfe5ea')}${cloud(44, 86, 1)}<path d="M0 150Q50 110 110 128T220 120V200H0Z" fill="#a9ccb0"/>
      <path d="M168 196Q190 60 262 34Q300 22 320 30V210H168Z" fill="#6fa583"/><path d="M262 34Q300 22 320 30V210H250Q236 110 262 34Z" fill="#5c9274"/>${tree(222, 82, 1)}${tree(250, 52, 1)}${tree(288, 44, 1.1, '#4f8f6e')}${tree(300, 90, 1.2)}
      <path d="M130 98L252 84V200H130Z" fill="none"/>
      <path d="M108 92L128 82H262V96H128Z" fill="#e8e5dc"/><path d="M128 92H266V196H128Z" fill="#cbc8bd"/><path d="M128 176H266V196H128Z" fill="#b2aea2"/><path d="M106 84L128 92V196L106 184Z" fill="#e3e0d6"/><path d="M106 84L240 78L266 92H128Z" fill="#f1efe7"/>
      <path d="M109.500 185V112Q111 98 117 99Q124 101 125 118V194Z" fill="#36424a"/>
      ${[146, 184, 222].map(x => `<rect x="${x}" y="112" width="24" height="26" rx="2" fill="#8f8b80"/><path d="M${x + 4} 115H${x + 24}V138H${x + 4}Z" fill="#3f4a50"/>`).join('')}
      <path d="M254 66Q240 120 256 202H320V50Z" fill="#6fa583"/><path d="M254 66Q240 120 256 202H266Q250 120 268 62Z" fill="#8fbf8a"/>${tree(292, 118, 1.1, '#4f8f6e')}${tree(286, 184, 1.2, '#4f8f6e')}
      <path d="M0 194H262V200H0Z" fill="#8d9ca4"/><path d="M0 200H320V214H0Z" fill="#d9d5c9"/><path d="M0 208H320V214H0Z" fill="#b5b0a3"/><rect y="214" width="320" height="36" fill="#8fb98a"/>${[24, 84, 144, 204, 264].map(x => `<path d="M${x} 214h16v12h-16z" fill="#c4c0b3"/>`).join('')}
      <path d="M0 146H44Q80 148 100 176Q105 184 98 188H0Z" fill="#fffdf8"/><path d="M0 172H97Q105 184 98 188H0Z" fill="#dfe6e8"/><path d="M0 170H95L98 175H0Z" fill="#4f7fa8"/><path d="M54 150Q66 152 76 161H58Q53 160 52 155Z" fill="#36424a"/><path d="M4 153h9v9H4zM19 153h9v9h-9zM34 153h9v9h-9z" fill="#5d7f94"/><path d="M4 188h30v6H4zM56 188h30v6H56z" fill="#54636b"/><circle cx="92" cy="180" r="2.500" fill="#f2cf6b"/>
      <path d="M64 136H88M52 126H80" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>
      ${tag(120, 28, 'まどの ある はこ（フード）', 159, 122, 13)}`);

  // ---------- トンネルの ひじょうの どうぐ ----------
  {
    const unit = x => `<circle cx="${x}" cy="74" r="20" fill="#e2604c" opacity=".28"/><path d="M${x - 9} 82V74A9 9 0 0 1 ${x + 9} 74V82Z" fill="#e2604c"/><path d="M${x - 5} 74A5 5 0 0 1 ${x} 69" stroke="#ffd9cf" stroke-width="2.500" fill="none" stroke-linecap="round"/><rect x="${x - 12}" y="82" width="24" height="4" fill="#b7bdbf"/>
      <rect x="${x - 17}" y="86" width="34" height="56" rx="2" fill="#a84c39"/><rect x="${x - 17}" y="86" width="31" height="53" rx="2" fill="#c9634e"/><circle cx="${x - 1.500}" cy="100" r="8" fill="${WHITE}"/><circle cx="${x - 1.500}" cy="100" r="5" fill="#d9503f"/>
      <path d="M${x - 13} 113H${x + 10}V136H${x - 13}Z" fill="#e9ded0"/><path d="M${x - 5} 121q0 -3 4 -3t4 3v12h-8z" fill="#c9403a"/><path d="M${x - 1} 118v-3h5M${x - 5} 120q-4 3 -3 9" stroke="${INK}" stroke-width="1.500" fill="none"/>`;
    add('tunnel-emergency', '320 250', 'ながいトンネルのかべには、あかいランプのついたはこや、ひじょうでんわ、しょうかきのとびらがきまったかんかくでならんでいる', `
      ${bg(250, '#5f6c74')}<path d="M0 0H320V24Q160 14 0 24Z" fill="#4a555c"/><path d="M0 48H320V166H0Z" fill="#c4cac6"/><path d="M0 48H320V54H0Z" fill="#dfe3df"/><path d="M0 144H320V166H0Z" fill="#a9b0ac"/><path d="M0 78H320M0 112H320M36 54V144M108 54V144M212 54V144M284 54V144" stroke="#b3bab6" stroke-width="1.500"/>
      ${[40, 120, 200, 280].map(x => `<path d="M${x - 18} 36h36l12 130h-60z" fill="#fff6cf" opacity=".22"/><rect x="${x - 20}" y="28" width="40" height="8" rx="3" fill="#fbeeb4"/>`).join('')}
      ${unit(58)}${unit(262)}
      <rect x="138" y="68" width="44" height="74" rx="3" fill="#2e7a5c"/><rect x="138" y="68" width="40" height="71" rx="3" fill="#3f9a75"/><rect x="143" y="74" width="30" height="34" rx="2" fill="${WHITE}"/><path d="M148 85Q158 76 168 85V90H163V86Q158 83 153 86V90H148Z" fill="#2e7a5c"/><path d="M152 92H164L167 103H149Z" fill="#2e7a5c"/><circle cx="158" cy="97.500" r="3" fill="${WHITE}"/><path d="M172 118v10" stroke="#dfe6e8" stroke-width="3" stroke-linecap="round"/>
      <path d="M0 160H320V172H0Z" fill="#d6d9d4"/><path d="M0 172H320V184H0Z" fill="#8f9893"/><rect y="184" width="320" height="66" fill="#4d585e"/><path d="M0 194H320" stroke="${WHITE}" stroke-width="3" opacity=".85"/><path d="M0 238H320" stroke="${WHITE}" stroke-width="4" stroke-dasharray="26 18"/>
      ${shadow(176, 229, 44, 4)}${car(176, 229, 1.4, '#6a98bd', '#4f7fa8')}
      ${tag(104, 96, 'ボタン', 60, 100, 12.5)}${tag(218, 90, 'でんわ', 168, 99, 12.5)}${tag(70, 206, 'しょうかき', 57, 128, 12.5)}`);
  }

  // ---------- てすり ----------
  {
    const e = esc({ x: 84, y: 204, W: 40, H: 23, n: 4, L: 14, R: 306, rh: 52, ot: 26, rw: 8 });
    add('escalator-handrail', '320 262', 'てすりは、だんとおなじむきに、おなじはやさでうごく', `
      ${bg(262, '#f3e6d6')}<path d="M0 0H320V14H0Z" fill="#e6d3b3"/>${[[26, 30], [92, 30]].map(([x, y]) => `<rect x="${x}" y="${y}" width="52" height="66" rx="3" fill="${WHITE}"/><rect x="${x + 4}" y="${y + 4}" width="44" height="58" fill="#bfe0ec"/><path d="M${x + 8} ${y + 52}L${x + 36} ${y + 6}h8L${x + 16} ${y + 58}z" fill="${WHITE}" opacity=".4"/>`).join('')}
      <path d="M0 230H92L252 138H320V262H0Z" fill="#d8bd97"/><path d="M0 204H20V262H0Z" fill="#d8bd97"/><path d="M0 204H18V210H0Z" fill="#a98a63"/><path d="M300 112H320V140H300Z" fill="#d8bd97"/><path d="M300 112H320V118H300Z" fill="#a98a63"/>
      ${e.back}${e.rail}${e.steps}
      ${kid(142, 124.500, 1.7, { top: '#6a98bd', bottom: '#5a5f70', armN: [[1, -13], [8, -12], [14, -16.500]], happy: true })}
      ${arrow(222, 40, 60, 42, '#c97f3e', 9)}${arrow(238, 163, 60, 42, '#c97f3e', 9)}
      ${tag(262, 90, 'てすり', 250, 60, 13)}${tag(62, 176, 'だん', 100, 184, 13)}
      ${T(160, 249, 'おなじ むき・おなじ はやさ', 14.500)}`);
  }

  // ---------- れきしの コマ割り ----------
  // rows=[コマの数]、w×h が 絵、字は その下
  const hist = (id, H, w, h, step, rowH, pal, items) => {
    const col = Math.round(320 / step); let y = 0, out = '', bands = '';
    rowH.forEach((rh, r) => {
      bands += `<rect y="${y}" width="320" height="${rh + 1}" fill="${pal[r % pal.length]}"/>`;
      items.slice(r * col, r * col + col).forEach(([yr, lines, art], c) => {
        const x = Math.round((320 - (step * (col - 1) + w)) / 2) + c * step;
        out += `<g transform="translate(${x} ${y + 8})"><g clip-path="url(#${id}-c)">${art}</g></g>${T(x + 1, y + h + 24, yr, yr.length > 7 ? 12.5 : 15, '#a34a38', 'start', 700)}${lines.map((s, i) => T(x + (/^[「（]/.test(s) ? -4 : 1), n1(y + h + 38.5 + i * 14.2), s, 11.6, '', 'start')).join('')}`;
        if (c < col - 1) out += next(x + w - 1 + (step - w) / 2 - 3, y + 8 + h / 2);
      });
      y += rh;
    });
    return `<defs><clipPath id="${id}-c"><rect width="${w}" height="${h}" rx="7"/></clipPath></defs>${bg(H, pal[0])}${bands}${out}`;
  };
  // 小さい エスカレーター・さか。(x, y) から 右あがり
  const mEsc = (x, y, n, W, H, c = '#dfe6e8', d = '#6f7f88') => { let p = `M${x} ${y}`; for (let i = 0; i < n; i++) p += `v${-H}h${W}`; return `<path d="${p}h40V${y + 9}H${x + n * W + 3}L${x} ${y + 9}Z" fill="${d}"/><path d="${p}h40" stroke="${c}" stroke-width="2.400" fill="none"/>`; };
  const ramp = (a, b, c, d, k = '#8a6449') => `<path d="M${a} ${b}L${c} ${d}V${d + 7}L${a} ${b + 7}Z" fill="${k}"/><path d="M${a} ${b}L${c} ${d}" stroke="#d9b98c" stroke-width="3"/>`;
  const hold = c => `<path d="M6 -21L13 -20" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`;

  // ---------- エスカレーターの れきし ----------
  {
    const it = [
      ['1859', ['まわる かいだん', '（エイムズ）の', 'とっきょ だけ'], `<rect width="96" height="60" fill="#a97f56"/><path d="M0 20H96M0 42H96" stroke="#94694a" stroke-width="1.500"/><path d="M12 6L86 3L88 56L14 58Z" fill="#8a6449" opacity=".5"/><path d="M10 4L84 2L86 54L12 56Z" fill="#f3e6c8"/><path d="M22 46H70L64 14Z" fill="none" stroke="#6b7f94" stroke-width="2"/><path d="M27 42v-5h7v-5h7v-5h7v-5h7v-5h7" fill="none" stroke="#6b7f94" stroke-width="2.200"/><circle cx="23" cy="45" r="4" fill="#6b7f94"/><circle cx="69" cy="45" r="4" fill="#6b7f94"/><circle cx="64" cy="15" r="4" fill="#6b7f94"/><path d="M16 12h22M16 17h16" stroke="#b9a988" stroke-width="2"/><circle cx="78" cy="47" r="5" fill="#c9634e"/>`],
      ['1892', ['リノの とっきょ', '', '（うごく さか）'], `<rect width="96" height="60" fill="#dfe9dc"/><rect y="48" width="96" height="12" fill="#c9a27c"/><rect x="38" y="6" width="52" height="38" fill="#a97b55"/><rect x="41" y="9" width="46" height="32" fill="#f3e6c8"/><path d="M46 36L74 17H83" stroke="#c97f3e" stroke-width="4" fill="none"/><path d="M46 36L43 37" stroke="#5d6c75" stroke-width="4"/><path d="M52 24L64 16M59 15L65 15L62 21" stroke="#5d6c75" stroke-width="1.800" fill="none"/>${mini(20, 58, 1.1, { top: '#4a5a63', bottom: '#5d5148', hair: '#3f3a36', arm: 'M-6 -21L-8 -13M6 -21L18 -27', over: '<path d="M-3 -26.500Q0 -28 3 -26.500" stroke="#3f3a36" stroke-width="1.800" fill="none"/>' })}`],
      ['1896', ['コニーアイランド', 'で うごく さか'], `<rect width="96" height="60" fill="#cfe5ea"/>${sun(12, 11, 6)}<path d="M0 34H96V60H0Z" fill="#6a98bd"/><path d="M4 42h12M30 50h12M8 54h10" stroke="#a9cfe0" stroke-width="2" stroke-linecap="round"/><path d="M58 28V60M88 28V60M70 28V60" stroke="#7d5a3a" stroke-width="3.500"/><path d="M52 24H96V29H52Z" fill="#a97b55"/><path d="M86 24V6" stroke="#8a6449" stroke-width="2"/><path d="M86 6L70 10L86 15Z" fill="#c9634e"/>${ramp(8, 54, 56, 25)}${mini(25, 43, 0.72, { top: '#e5b844', long: true })}${mini(44, 32, 0.72, { top: '#5f9f7f' })}`],
      ['1898', ['ロンドンの', 'ハロッズに', 'うごく さか'], `<rect width="96" height="60" fill="#ead9c4"/><path d="M0 0H96V6H0Z" fill="#c9a27c"/><path d="M8 34V18Q14 10 20 18V34ZM28 30V18Q34 10 40 18V30Z" fill="#f7efdf"/><rect y="52" width="96" height="8" fill="#a8574a"/><path d="M62 26H96V60H62Z" fill="#c9a27c"/><path d="M62 26H96V30H62Z" fill="#8a6449"/><path d="M80 0V8M72 8H88L84 13H76Z" stroke="#c4972c" fill="#f2cf6b" stroke-width="1.500"/>${ramp(10, 54, 64, 27, '#6b4a35')}<path d="M12 40L62 14H74" stroke="#8a6449" stroke-width="2.500" fill="none"/>${mini(30, 43, 0.72, { top: '#8d6a9c', bottom: '#75568a', robe: true, long: true })}${mini(50, 34, 0.72, { top: '#4a5a63', hair: '#3f3a36' })}`],
      ['1900', ['パリばんぱくで', 'さいこうしょう', '「エスカレーター」', 'の なまえ'], `<rect width="96" height="60" fill="#f3e0c8"/><path d="M22 4L25 22L33 52H26Q22 40 18 52H11L19 22Z" fill="#b99b76"/><path d="M16 30H28M13 42H31" stroke="#a08259" stroke-width="2.500"/><rect y="52" width="96" height="8" fill="#c9b694"/>${mEsc(38, 51, 4, 9, 7)}${mini(60, 30.5, 0.62, { top: '#c9634e' })}<path d="M78 12L74 1H90L86 12Z" fill="#4f7fa8"/><circle cx="82" cy="17" r="8.500" fill="#e5b844"/><circle cx="82" cy="17" r="6" fill="#f2cf6b"/><path d="M82 12.500l1.400 3 3.200 .3-2.400 2.100.7 3.200-2.900-1.700-2.900 1.700.7-3.200-2.400-2.100 3.200-.3z" fill="#c4972c"/>`],
      ['1911', ['オーチスが', 'リノの かいしゃを', 'かう'], `<rect width="96" height="60" fill="#dcebee"/><path d="M4 50V16H36V50ZM62 50V24H92V50Z" fill="#c3d0d4"/><path d="M4 16H36V20H4ZM62 24H92V28H62Z" fill="#8d9ca4"/><path d="M9 25h5v6h-5zM18 25h5v6h-5zM27 25h5v6h-5zM67 33h5v5h-5zM75 33h5v5h-5zM83 33h5v5h-5z" fill="#f7f3e6"/><rect y="50" width="96" height="10" fill="#b9a988"/>${mini(26, 58, 0.95, { top: '#3f5a7c', bottom: '#34435a', hair: '#3f3a36', arm: 'M-6 -21L-8 -13M6 -21L14 -19' })}${mini(70, 58, 0.95, { top: '#8a6449', bottom: '#5d5148', arm: 'M6 -21L8 -13M-6 -21L-14 -19' })}<circle cx="43" cy="38" r="5.500" fill="#c4972c"/><path d="M40 32.500h6l-1.500 -3h-3z" fill="#a97b2c"/><path d="M49 28H62V42H49Z" fill="${WHITE}"/><path d="M51 39L57 33H60" stroke="#c97f3e" stroke-width="2.500" fill="none"/>`],
      ['1914', ['にっぽん：', 'はくらんかい と', 'みつこし'], `<rect width="96" height="60" fill="#f3e6d6"/><path d="M0 7Q24 15 48 7T96 7" stroke="#8a6449" stroke-width="1.200" fill="none"/>${[14, 34, 62, 82].map((x, i) => `<rect x="${x - 4}" y="${i % 2 ? 9 : 11}" width="8" height="9" rx="3.500" fill="${i % 2 ? '#fffdf8' : '#c9634e'}"/>`).join('')}<rect y="53" width="96" height="7" fill="#c9a27c"/>${mEsc(28, 52, 4, 9, 5)}<path d="M76 32H96V60H76Z" fill="#6f7f88"/>${mini(12, 57, 0.8, { top: '#7a6fa0', bottom: '#665c8c', robe: true, long: true, hair: '#2f2b28' })}${mini(41, 42, 0.66, { top: '#5f7f9f', bottom: '#4f6b88', robe: true, hair: '#2f2b28' })}${mini(60, 26, 0.001)}`],
      ['1919', ['たいらな だん＋', 'みぞ＋くし', '（いまの かたち）'], `<rect width="96" height="60" fill="#8d9ca4"/><path d="M0 0H96V22H0Z" fill="#aebbc1"/><path d="M0 22H96V27H0Z" fill="#dfe6e8"/><path d="M0 27H96V40H0Z" fill="#4f5d65"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${2 + i * 8} 0V38h4V0z" fill="#6f7f88"/>`).join('')}<path d="M0 44H96V60H0Z" fill="#d9b04a"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${6 + i * 8} 45V34Q${8 + i * 8} 30 ${10 + i * 8} 34V45Z" fill="#e5b844"/>`).join('')}<path d="M0 50H96" stroke="#b98f2e" stroke-width="2"/><path d="M24 55h.1M48 55h.1M72 55h.1" stroke="#8a6b24" stroke-width="3.500" stroke-linecap="round"/>`],
      ['1928', ['にっぽんで', 'つくった ものが', 'はじめて'], `<rect width="96" height="60" fill="#dfe9dc"/><path d="M4 8H34V34H4Z" fill="${WHITE}"/><path d="M6 10H32V32H6Z" fill="#bfe0ec"/><path d="M19 10V32M6 21H32" stroke="${WHITE}" stroke-width="2"/><rect y="53" width="96" height="7" fill="#c9a27c"/>${mEsc(26, 52, 5, 8.5, 6.5, '#f0e2c4', '#8a6449')}<path d="M20 34L62 5H92" stroke="${INK}" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${mini(11, 58, 0.85, { top: '#6a98bd', bottom: '#4f6f8c', over: '<path d="M-9 -35Q-8 -42 0 -42T9 -35H13V-33H-9Z" fill="#4f7fa8"/>', arm: 'M-6 -21L-8 -13M6 -21L14 -24' })}<path d="M24 38l4 -4" stroke="#8d9ca4" stroke-width="3" stroke-linecap="round"/>${mini(56, 32.5, 0.55, { top: '#c9634e', long: true })}`]
    ];
    it[6][2] = it[6][2].replace(mini(60, 26, 0.001), mini(60, 32, 0.66, { top: '#5f9f7f', bottom: '#5a5f70', hair: '#2f2b28' }));
    add('escalator-history', '320 416', 'エスカレーターのねんぴょう。1859ねんのとっきょ（つくられず）、1892ねんのリノのとっきょ、1896ねんのうごくさか、1898ねんのロンドンのハロッズ、1900ねんのパリばんぱく、1911ねんにオーチスがリノのかいしゃをかい、1919ねんにいまのかたち。にっぽんは1914ねん、にっぽんでつくったものは1928ねん', hist('escalator-history', 416, 96, 60, 105, [134, 148, 134], ['#efe0c4', '#dfe7d6', '#dbe6ea'], it));
  }

  // ---------- エスカレーターの ことば ----------
  {
    const word = (x, y, a, b, c, d, s = 17) => T(x, y, `<tspan style="fill:${c}">${a}</tspan><tspan style="fill:${d}">${b}</tspan>`, s, '', 'middle', 700);
    const O = '#c06a2c', B = '#3f719c', P = '#a39c90';
    add('escalator-words', '320 290', 'エスカレーターは、エスカレード（はしごでしろのかべをのぼる）と、エレベーターのおしりをくみあわせたなまえ', `
      ${bg(290, '#cfe5ea')}<path d="M164 0H320V170H164Z" fill="#f3e6d6"/>${cloud(30, 34, 0.7)}
      <path d="M0 128Q40 116 76 124V150H0Z" fill="#8fbf8a"/><path d="M76 34H88V24H102V34H114V24H128V34H140V24H156V150H76Z" fill="#b9b2a4"/><path d="M76 34V150H84V34Z" fill="#d9d3c6"/><path d="M88 50h16M112 50h20M96 66h20M128 66h18M88 82h16M114 82h20M98 98h18M130 98h16M90 114h18M118 114h20" stroke="#9f988a" stroke-width="2.500"/><path d="M134 74V62Q139 55 144 62V74Z" fill="#5d6c75"/>
      <path d="M40 126L74 28M54 130L88 32" stroke="#8a6449" stroke-width="4" stroke-linecap="round"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${n1(43.8 + i * 4.8)} ${n1(115 - i * 13.8)}L${n1(57.8 + i * 4.8)} ${n1(119 - i * 13.8)}" stroke="#a97b55" stroke-width="3.500"/>`).join('')}
      ${kid(55, 86, 1.15, { rot: 8, top: '#8d9ca4', bottom: '#5d5148', legN: [[1, 0], [6, 5], [5, 12]], legF: [[-1, 0], [0, 9], [-1, 17]], armN: [[1, -13], [6, -17], [11, -21]], armF: [[1, -13], [7, -12], [11, -14]] })}
      <rect x="164" y="124" width="156" height="46" fill="#d8bd97"/><rect x="206" y="24" width="72" height="104" rx="3" fill="#8d9ca4"/><rect x="211" y="32" width="62" height="96" fill="#fbf1d9"/><path d="M211 32H273V40H211Z" fill="#fff8e2"/><path d="M211 32H221V128H211ZM263 32H273V128H263Z" fill="#c3ced2"/><path d="M211 116H273V128H211Z" fill="#c9a27c"/><path d="M233 20L238 13L243 20ZM246 13H256L251 20Z" fill="#c97f3e"/><rect x="286" y="78" width="9" height="16" rx="2" fill="${WHITE}"/><circle cx="290.500" cy="83" r="2.200" fill="#e5b844"/><circle cx="290.500" cy="89" r="2.200" fill="#8d9ca4"/>${person(242, 126, 1.5, { top: '#c9634e', bottom: '#4f6f8c', long: true })}
      <path d="M0 136H320V290H0Z" fill="#efe0c4"/><path d="M0 206H320V290H0Z" fill="#e0cba6"/>
      ${word(82, 158, 'エスカレ', 'ード', O, P)}${word(240, 158, 'エレベ', 'ーター', P, B)}
      ${T(82, 176, 'はしごで', 12)}${T(82, 191, 'かべを のぼる', 12)}${T(240, 176, 'エレベーターの', 12)}${T(240, 191, 'おしり', 12)}
      <path d="M161 145v18M152 154h18" stroke="#8a6449" stroke-width="4.500" stroke-linecap="round"/>
      ${(() => { const e = esc({ x: 40, y: 270, W: 17, H: 9.5, n: 4, L: 10, R: 138, rh: 27, ot: 14, rw: 4 }); return e.back + e.rail + e.steps + mini(65.5, 251, 0.8, { top: '#6a98bd' }) + mini(120, 232, 0.8, { top: '#e5b844', long: true }); })()}
      <path d="M152 244h11M152 251h11" stroke="#8a6449" stroke-width="4" stroke-linecap="round"/>${word(240, 254, 'エスカレ', 'ーター', O, B, 19)}`);
  }

  // ---------- ブラシ ----------
  {
    const P = (x, h, z) => [n1(104 + 300 * x / z), n1(-26 - 300 * (h - 1.1) / z)], M = a => 'M' + a.map(p => P(...p).join(' ')).join('L');
    const lh = z => 0.5 * (z - 1.2), w = 0.5;
    let st = '';
    for (let k = 4; k >= 0; k--) {
      const z = 1.2 + 0.4 * k, h = 0.2 * k, g = [];
      for (let i = 0; i < 17; i++) { const x = -0.47 + i * 0.0588; g.push(M([[x, h, z], [x, h, z + 0.4]])); }
      const r = []; for (let i = 0; i < 17; i++) { const x = -0.47 + i * 0.0588; r.push(M([[x, h - 0.2, z], [x, h, z]])); }
      st += `<path d="${M([[-0.6, h - 0.2, z], [w - 0.012, h - 0.2, z], [w - 0.012, h, z], [-0.6, h, z]])}Z" fill="#74848c"/><path d="${r.join('')}" stroke="#8d9ca4" stroke-width="${n1(5 / z)}"/><path d="${M([[-0.6, h, z], [w - 0.012, h, z], [w - 0.012, h, z + 0.4], [-0.6, h, z + 0.4]])}Z" fill="#b7c3c8"/><path d="${g.join('')}" stroke="#8d9ca4" stroke-width="${n1(5 / z)}"/><path d="${M([[-0.6, h, z], [w - 0.012, h, z], [w - 0.012, h, z + 0.03], [-0.6, h, z + 0.03]])}Z" fill="#e5b844"/><path d="${M([[w - 0.05, h, z], [w - 0.012, h, z], [w - 0.012, h, z + 0.4], [w - 0.05, h, z + 0.4]])}Z" fill="#e5b844"/>`;
    }
    const wall = (a, b, c) => `<path d="${M([[w, lh(0.5) + a, 0.5], [w, lh(3.4) + a, 3.4], [w, lh(3.4) + b, 3.4], [w, lh(0.5) + b, 0.5]])}Z" fill="${c}"/>`;
    const br = []; for (let i = 0; i < 46; i++) { const z = 0.86 + i * i * 0.0006 + i * 0.024; br.push(M([[w - 0.02, lh(z) + 0.15, z], [w - 0.075, lh(z) + 0.135, z]])); }
    const shoe = (x, y, s, f) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><ellipse cx="0" cy="12" rx="17" ry="5" fill="#2a2924" opacity=".25"/><path d="M-11 -46H10V-8H-11Z" fill="#4f6f8c"/><path d="M-11 -46H-4V-8H-11Z" fill="#6a89a6"/><path d="M-14 9Q-16 -6 -10 -14H10Q15 -4 14 9Q0 15 -14 9Z" fill="#c9634e"/><path d="M-14 6Q0 12 14 6V11Q0 17 -14 11Z" fill="${WHITE}"/><path d="M-6 -11L5 -6M6 -11L-5 -6M-6 -4L6 1" stroke="${WHITE}" stroke-width="2" stroke-linecap="round"/></g>`;
    add('escalator-brush', '320 250', 'だんとかべのすきまにブラシがあり、くつやふくがまきこまれないようにしている', `
      ${bg(250, '#f3e6d6')}${st}
      ${wall(-0.5, 0, '#8fa0a8')}${wall(0, 0.26, '#a9b8be')}${wall(0.26, 0.32, '#e8edee')}${wall(0.32, 0.9, '#cde2e8')}
      <path d="${M([[w, lh(0.8) + 0.17, 0.8], [w, lh(3.2) + 0.17, 3.2], [w, lh(3.2) + 0.125, 3.2], [w, lh(0.8) + 0.125, 0.8]])}Z" fill="#54636b"/><path d="${br.join('')}" stroke="#2f3336" stroke-width="3" stroke-linecap="round"/>
      <path d="${M([[w - 0.006, lh(0.8) - 0.4, 1.2], [w - 0.006, 0, 1.2], [w - 0.006, 0, 1.6]])}" stroke="#2f3336" stroke-width="4" fill="none"/>
      ${shoe(70, 196, 1.25, 1)}${shoe(122, 200, 1.25, -1)}
      ${arrow(149, 176, 270, 36, '#e09d62', 9)}
      ${tag(248, 40, 'ブラシ', ...P(w - 0.04, lh(1.75) + 0.143, 1.75), 14)}${tag(272, 178, 'すきま', ...P(w - 0.006, 0, 1.3), 13)}
      ${tag(78, 22, 'くつを とおざける', null, null, 13)}`);
  }

  // ---------- たちどまって のる ----------
  {
    const e = esc({ x: 70, y: 222, W: 31, H: 18, n: 6, L: 12, R: 310, rh: 42, ot: 20, rw: 6.500 });
    const k = (i, o) => kid(70 + (i + 0.5) * 31, 222 - (i + 1) * 18 - 19.3 * (o.s || 1.35), o.s || 1.35, { armN: [[1, -13], [7, -11], [12, -14]], ...o });
    add('escalator-stand-still', '320 270', 'エスカレーターは、あるかずに、てすりにつかまってたちどまってのる', `
      ${bg(270, '#e4ebe8')}<path d="M0 0H320V16H0Z" fill="#c3ced2"/><path d="M20 16h46v5H20zM110 16h46v5h-46zM200 16h46v5h-46z" fill="#fbeeb4"/><path d="M0 60H320M0 100H320M0 140H320M0 180H320M50 16V230M130 16V230M210 16V230" stroke="#d3dedb" stroke-width="1.500"/>
      <path d="M0 242H78L266 134H320V270H0Z" fill="#b9b09c"/><path d="M0 222H18V250H0Z" fill="#b9b09c"/><path d="M0 222H16V227H0Z" fill="#8f8671"/><path d="M304 114H320V140H304Z" fill="#b9b09c"/><path d="M304 114H320V119H304Z" fill="#8f8671"/>
      ${e.back}${e.rail}${e.steps}
      ${k(1, { top: '#c9634e', bottom: '#5a5f70', long: true, hair: '#6b4a35' })}${k(3, { top: '#6a98bd', bottom: '#4a4f5c', s: 1.45, hair: '#3f3a36' })}${k(5, { top: '#5f9f7f', bottom: '#8a7a69' })}
      <path d="M46 108V222" stroke="#8d9ca4" stroke-width="4"/><path d="M36 220H56V224H36Z" fill="#74848c"/><rect x="18" y="38" width="56" height="74" rx="5" fill="#4f7fa8"/><rect x="21" y="41" width="50" height="68" rx="3" fill="${WHITE}"/>${mini(46, 88, 1.05, { top: '#4f7fa8', bottom: '#3f5a7c', hair: '#4f7fa8' })}<path d="M26 91H66V95H26Z" fill="#8d9ca4"/><path d="M26 101h40" stroke="#b7c3c8" stroke-width="3"/>
      <circle cx="72" cy="42" r="12" fill="#2f9a6d"/><path d="M66 42l4.500 5l8 -9" stroke="${WHITE}" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      ${tag(270, 90, 'てすり', 284, 72, 12.5)}${T(160, 260, 'あるかずに たちどまる', 15)}`);
  }

  // ---------- かいだんの れきし ----------
  {
    // だんだん。(x, y) が 左下
    const sq = (x, y, n, W, H, c, d, e = 96) => { let p = `M${x} ${y}`; for (let i = 0; i < n; i++) p += `v${-H}h${W}`; return `<path d="${p}H${e}V60H${x}Z" fill="${c}"/><path d="${p}" stroke="${d}" stroke-width="2.200" fill="none"/>`; };
    const bag = '<path d="M-6.500 -23H6.500V-13H-6.500Z" fill="#b8503c"/><path d="M-6.500 -18.500H6.500" stroke="#8f3b2c" stroke-width="1.500"/>';
    const it = [
      ['きげんぜん1108', ['ハルシュタットの', 'きの かいだん。', 'ヨーロッパで', 'いちばん ふるい'], `<rect width="96" height="57" fill="#6b5a4c"/><path d="M0 0H96V14L70 10L40 22L20 40L0 44Z" fill="#4f4238"/><path d="M12 6l8 -3l5 7zM60 4l9 3l-8 3zM84 44l8 4l-9 4z" fill="#85705d"/><path d="M10 56L70 14H96" stroke="#a97b55" stroke-width="5" fill="none"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${14 + i * 8.5} ${48 - i * 6}h12" stroke="#d9b98c" stroke-width="4"/>`).join('')}<circle cx="50" cy="11" r="13" fill="#f2cf6b" opacity=".3"/>${mini(35, 37, 0.7, { top: '#b08a5e', bottom: '#7a5f43', robe: true, arm: 'M-6 -21L-9 -14M6 -21L16 -29' })}<path d="M46 23L49 13" stroke="#8a6449" stroke-width="2.500"/><path d="M49 5q5 5 1 9q-5 -2 -1 -9z" fill="#f2b04a"/>`],
      ['やよい', ['かくざいに', 'だんを きざむ'], `<rect width="96" height="57" fill="#cfe5ea"/><path d="M0 40Q40 32 96 38V57H0Z" fill="#8fbf8a"/><rect y="48" width="96" height="9" fill="#c9b694"/><path d="M50 34V50M88 34V50" stroke="#7d5a3a" stroke-width="4"/><path d="M42 30H96V35H42Z" fill="#a97b55"/><path d="M50 14H90V30H50Z" fill="#c09a6d"/><path d="M62 17H76V30H62Z" fill="#5d4636"/><path d="M38 18L60 0H82L100 18Z" fill="#c4a35a"/><path d="M38 18H100V21H38Z" fill="#a08340"/><path d="M34 54L56 28L62 31L41 57Z" fill="#8a6449"/><path d="M34 54l1 -7l7 .5l.5 -7l7 .500l.5 -7l6 .5l0 -5" stroke="#e0bd8a" stroke-width="3" fill="none"/>${mini(20, 55, 0.92, { top: '#fbf1d9', bottom: '#e6d6b4', robe: true, hair: '#2f2b28', arm: 'M-6 -21L-8 -13M6 -21L13 -17', over: '<path d="M-7 -14H7" stroke="#c9634e" stroke-width="2"/>' })}`],
      ['えど', ['はしご、', 'まちやの', 'はこかいだん'], `<rect width="96" height="57" fill="#ead9bd"/><path d="M0 0H96V6H0Z" fill="#7d5a3a"/><path d="M12 6V48M40 6V48" stroke="#d2b98f" stroke-width="2"/><rect y="48" width="96" height="9" fill="#b99b6b"/><path d="M8 50L22 2M20 52L34 4" stroke="#8a6449" stroke-width="3"/><path d="M11 42l12 2M14 32l12 2M17 22l12 2M20 12l12 2" stroke="#a97b55" stroke-width="3"/>${sq(46, 52, 4, 12.5, 11, '#94694a', '#5d4636').replace('V60', 'V52')}<path d="M48 43h9v7h-9zM60.500 32h9v8h-9zM60.500 42h9v8h-9zM73 21h9v13h-9zM73 36h9v14h-9zM85.500 10h9v18h-9zM85.500 30h9v9h-9zM85.500 41h9v9h-9z" fill="#c09468"/><path d="M50.500 46.500h4M63 36h4M63 46h4M75.500 28h4M75.500 43h4M88 19h4M88 34.500h4M88 45.500h4" stroke="#4a3a2e" stroke-width="1.800"/>`],
      ['1675〜83', ['ブロンデル', '「あるはばで', 'かんがえる」'], `<rect width="96" height="57" fill="#e3e8dc"/><path d="M0 0H18V50H0ZM30 0H34V50H30Z" fill="#cfd6c4"/><rect y="50" width="96" height="7" fill="#c9b694"/>${sq(56, 50, 4, 10, 6, '#d9d5c9', '#a9a496').replace('V60', 'V50')}${kid(32, 32, 0.92, { top: '#7a5568', bottom: '#5d5148', hair: '#8a7460', long: true, legN: [[1, 0], [6, 8], [11, 16]], legF: [[-1, 0], [-5, 8], [-11, 15]], armN: [[0, -13], [5, -8], [10, -10]] })}<path d="M22 54H44" stroke="#c9634e" stroke-width="2"/><path d="M22 51v6M44 51v6" stroke="#c9634e" stroke-width="2"/><path d="M80 4H94V20H80Z" fill="${WHITE}"/><path d="M83 16h3v-3h3v-3h3" stroke="#4f7fa8" stroke-width="1.500" fill="none"/>`],
      ['ばくまつ〜', ['2かいに', 'きゃくま、', 'ゆるい かいだん'], `<rect width="96" height="57" fill="#ead9bd"/><path d="M52 2H94V28H52Z" fill="#8a6449"/><path d="M54 4H72V27H54ZM74 4H92V27H74Z" fill="#fffdf8"/><path d="M63 4V27M54 12H72M54 20H72M83 4V27M74 12H92M74 20H92" stroke="#c9a27c" stroke-width="1.200"/>${sq(6, 53, 6, 10, 4.2, '#b98a5c', '#e0bd8a')}<path d="M62 27.500H96V31H62Z" fill="#d9c48a"/>${mini(31, 40.5, 0.72, { top: '#4f6b88', bottom: '#435b74', robe: true, hair: '#2f2b28' })}${mini(80, 28, 0.66, { top: '#a8574a', bottom: '#8f463b', robe: true, hair: '#2f2b28', long: true })}`],
      ['1934', ['しょうがっこうは', '16センチ いか'], `<rect width="96" height="57" fill="#e6dcc6"/><path d="M6 6H36V28H6Z" fill="#8a6449"/><path d="M8 8H34V26H8Z" fill="#cfe5ea"/><path d="M21 8V26M8 17H34" stroke="#8a6449" stroke-width="2"/>${sq(30, 56, 4, 17, 9, '#b98a5c', '#e0bd8a')}${mini(56, 38, 0.72, { top: '#3f4a5c', bottom: '#343d4c', hair: '#2f2b28' })}${mini(75, 29, 0.66, { top: '#fffdf8', bottom: '#3f4a5c', hair: '#2f2b28', long: true, robe: true })}<path d="M24 47V56M20 47h8M20 56h8" stroke="#c9634e" stroke-width="2"/>${T(13, 55, '16', 12, '#a34a38', 'middle', 700)}`],
      ['1950', ['たかさと', 'おくゆきの', 'きまり'], `<rect width="96" height="57" fill="#dfe9ec"/>${sq(14, 57, 3, 26, 15, '#c9a27c', '#f3e2c4')}<path d="M34 27V42M29.500 27h9M29.500 42h9" stroke="#c9634e" stroke-width="2.600"/><path d="M41 21H65M41 16.500v9M65 16.500v9" stroke="#4f7fa8" stroke-width="2.600"/><path d="M4 4H26V30H4Z" fill="${WHITE}"/><path d="M8 10h14M8 15h14M8 20h9" stroke="#a39c90" stroke-width="2"/><circle cx="20" cy="25" r="3" fill="#c9634e"/>`],
      ['2000', ['いえの かいだん', 'にも てすり'], `<rect width="96" height="57" fill="#f3e6d6"/><rect x="8" y="8" width="18" height="20" fill="${WHITE}"/><rect x="10" y="10" width="14" height="16" fill="#bfe0ec"/>${sq(24, 56, 5, 13, 7, '#e3cba6', '#a97b55')}<path d="M30 35L84 6" stroke="#8a6449" stroke-width="4" stroke-linecap="round"/><path d="M44 28v5M70 14v5" stroke="#c4a988" stroke-width="2.500"/>${kid(44, 30.5, 0.6, { top: '#c9634e', long: true, armN: [[1, -13], [5, -9], [10, -9]], happy: true })}`],
      ['2014', ['しょうがっこう', '18センチも', 'よく なる'], `<rect width="96" height="57" fill="#e4ebe8"/><path d="M6 6H36V26H6Z" fill="${WHITE}"/><path d="M8 8H20V24H8ZM22 8H34V24H22Z" fill="#a9d6ea"/>${sq(30, 57, 4, 17, 7, '#9db0a8', '#e8efec')}<path d="M34 34L88 12" stroke="#5f9f7f" stroke-width="3.500"/>${mini(56, 43, 0.7, { top: '#e5b844', bottom: '#4f6f8c', over: '<path d="M-9 -34Q-8 -42 0 -42T9 -34Z" fill="#f2cf6b"/>' })}${mini(76, 36, 0.7, { top: '#6a98bd', bottom: '#5a5f70', over: bag })}<path d="M24 46V56M20 46h8M20 56h8" stroke="#c9634e" stroke-width="2"/>${T(13, 55, '18', 12, '#a34a38', 'middle', 700)}`]
    ];
    add('stairs-history', '320 418', 'かいだんのれきし。きげんぜん1108ねんハルシュタット、やよいじだいきざんだかくざい、えどじだいはしごとはこかいだん、1675から83ねんブロンデル、ばくまつからゆるいかいだん、1934ねんしょうがっこう16センチ、1950ねんきまり、2000ねんいえにもてすり、2014ねんしょうがっこう18センチ', hist('stairs-history', 418, 96, 57, 105, [144, 137, 137], ['#efe0c4', '#dfe7d6', '#dbe6ea'], it));
  }

  // ---------- てすりの てんじ ----------
  {
    // か・い・さ・つ の てんじ
    const cell = (x, y, ds) => ds.map(d => `<circle cx="${n1(x + (d > 3 ? 5.5 : 0))}" cy="${n1(y + ((d - 1) % 3) * 5.5)}" r="1.900" fill="#54636b"/><circle cx="${n1(x + (d > 3 ? 5.5 : 0) - 0.5)}" cy="${n1(y + ((d - 1) % 3) * 5.5 - 0.6)}" r=".8" fill="#fff"/>`).join('');
    add('handrail-braille', '320 256', 'てすりのはしはしたむきにまがっていて、そのてまえのたいらなところに、ゆびでよむてんじのシールがある', `
      ${bg(256, '#e4ebe8')}<path d="M0 40H320M0 84H320M0 128H320M0 172H320M40 0V200M120 0V200M200 0V200M280 0V200" stroke="#d0dbd7" stroke-width="2"/>
      <path d="M0 206H320V256H0Z" fill="#c9c2b2"/><path d="M0 60V256H112V206H84V170H56V134H28V98H0Z" fill="#b9b2a0"/>${[[0, 98, 28], [28, 134, 28], [56, 170, 28], [84, 206, 28]].map(([x, y, w]) => `<path d="M${x} ${y}h${w}v6h${-w}z" fill="#d9d3c4"/><path d="M${x + w - 6} ${y}h6v5h-6z" fill="#e5b844"/>`).join('')}<path d="M0 60H0V98H28V134H56V170H84V206H112V256H106V212H78V176H50V140H22V104H0Z" fill="#a39b88" opacity=".6"/>
      <path d="M146 224H236L262 244H156Z" fill="#e5b844"/>${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${166 + i * 16}" cy="230" rx="4.500" ry="2" fill="#c4972c"/><ellipse cx="${172 + i * 17.500}" cy="238" rx="5" ry="2.200" fill="#c4972c"/>`).join('')}
      <path d="M128 98V122" stroke="#8d9ca4" stroke-width="6"/><path d="M118 122h20" stroke="#74848c" stroke-width="6" stroke-linecap="round"/>
      <g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M-10 -8L74 78Q84 88 98 88H238Q282 88 282 128V150" stroke="#8a5f3c" stroke-width="28"/><path d="M-10 -11L74 75Q84 85 98 85H238Q279 85 279 128V149" stroke="#b07f52" stroke-width="20"/><path d="M-10 -16L77 71Q86 80 98 80H238Q268 80 275 104" stroke="#d2a676" stroke-width="5"/></g>
      <rect x="172" y="75" width="66" height="25" rx="3" fill="#dfe6e8"/><rect x="172" y="75" width="66" height="25" rx="3" fill="none" stroke="#aebbc1" stroke-width="1.200"/>${cell(180, 82, [1, 6])}${cell(195, 82, [1, 2])}${cell(210, 82, [1, 5, 6])}${cell(225, 82, [1, 3, 4, 5])}
      <path d="M96 20Q92 0 98 -10H142Q150 14 150 44L128 58Q104 50 96 20Z" fill="#6a98bd"/><path d="M98 34L148 28L152 46L108 56Z" fill="#4f7fa8"/>
      <path d="M108 52L150 42Q164 48 172 60L190 74Q195 80 189 84Q184 86 178 82L168 75L170 100Q169 107 163 106Q157 105 157 98L154 84L153 104Q151 110 145 109Q140 107 140 100L139 84L136 101Q133 107 128 105Q123 102 125 94L126 78Q112 70 108 52Z" fill="#f3cfae"/><path d="M168 75L163 66M154 84L152 70M139 84L139 72" stroke="#dba883" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M150 42Q164 48 172 60L190 74" stroke="#fbe3cb" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${tag(216, 36, 'てんじ', 214, 80, 14)}${tag(226, 186, 'はしは したむき', 279, 146, 13)}
      ${T(206, 128, 'てで にぎった まま', 12.500)}${T(206, 144, 'さわれる', 12.500)}`);
  }

  // ---------- ひじょうぐちの でんち ----------
  add('emergency-exit-battery', '320 262', 'ゆうどうとうのなかには、エルイーディーと、じゅうでんできるでんちと、ていでんにきづいてきりかえるかいろがはいっている', `
      ${bg(262, '#e6dfd0')}<path d="M0 0H320V14H0Z" fill="#f8f4e8"/><path d="M0 14H320V18H0Z" fill="#d2c9b5"/><path d="M56 216H264V262H56Z" fill="#8d9ca4"/><path d="M64 224H256V262H64Z" fill="#b9c6ca"/><path d="M160 224V262" stroke="#8d9ca4" stroke-width="3"/><path d="M0 250H56V262H0ZM264 250H320V262H264Z" fill="#c2b294"/>
      <path d="M26 42H234V188H26Z" fill="#2a2924" opacity=".12"/><rect x="20" y="34" width="208" height="148" rx="7" fill="#74848c"/><rect x="26" y="40" width="196" height="136" rx="4" fill="#dfe6e8"/><path d="M26 44Q26 40 30 40H218Q222 40 222 44V50H26Z" fill="#aebbc1"/>
      <path d="M36 56H212V88H36Z" fill="#fffdf0"/><path d="M36 60h176v36q-88 22 -176 0z" fill="#f7e08a" opacity=".4"/><rect x="36" y="54" width="176" height="14" rx="3" fill="#5f9f7f"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${54 + i * 28}" cy="61" r="11" fill="#f7e08a" opacity=".55"/><rect x="${49 + i * 28}" y="56" width="10" height="10" rx="2" fill="#fff6c9"/><circle cx="${54 + i * 28}" cy="61" r="3.200" fill="#f2cf6b"/>`).join('')}
      <path d="M100 138C116 138 116 128 134 128M100 146C118 148 118 152 134 152" stroke="#c9634e" stroke-width="3" fill="none"/><path d="M100 146C118 148 118 152 134 152" stroke="${INK}" stroke-width="3" fill="none"/><path d="M196 118C214 108 216 80 206 66" stroke="#e5b844" stroke-width="3" fill="none"/>
      <rect x="36" y="122" width="62" height="19" rx="4" fill="#3f9a75"/><rect x="36" y="143" width="62" height="19" rx="4" fill="#3f9a75"/><path d="M38 125h58v4H38zM38 146h58v4H38z" fill="#7cc4a3"/><path d="M84 122h8v19h-8zM84 143h8v19h-8z" fill="#2e7a5c"/><path d="M98 127h4v9h-4zM98 148h4v9h-4z" fill="#8d9ca4"/><path d="M44 134h8M48 130v8M44 155h8M48 151v8" stroke="${WHITE}" stroke-width="2"/>
      <rect x="132" y="116" width="78" height="50" rx="3" fill="#3f719c"/><path d="M132 119Q132 116 135 116H207Q210 116 210 119V121H132Z" fill="#6a98bd"/><path d="M140 128h16v10h22M140 152h12v-8M200 128v14h-12M170 158h26v-8" stroke="#a9c8dc" stroke-width="1.800" fill="none"/><rect x="156" y="128" width="22" height="16" rx="1.500" fill="#36424a"/><path d="M159 127v-3M165 127v-3M171 127v-3M159 145v3M165 145v3M171 145v3" stroke="#dfe6e8" stroke-width="1.800"/><circle cx="192" cy="150" r="5" fill="#c4972c"/><circle cx="192" cy="150" r="2.500" fill="#f2cf6b"/><rect x="142" y="146" width="12" height="8" rx="1" fill="#c9634e"/>
      <path d="M228 40L246 56M228 176L246 154" stroke="#8d9ca4" stroke-width="1.500" stroke-dasharray="4 3"/><path d="M246 52L312 60V150L246 158Z" fill="#7d8d96"/><path d="M249 56L309 63V147L249 154Z" fill="${G}"/><path d="M249 56L309 63V74L249 68Z" fill="${WHITE}" opacity=".14"/><path d="M284 136V80L301 82V134" stroke="${WHITE}" stroke-width="4" fill="none"/><g transform="translate(268 108) skewY(4) scale(.95 1.350)">${RUN(WHITE)}</g>
      ${tag(94, 104, 'エルイーディー', 82, 63, 13)}${tag(66, 200, 'でんち', 66, 155, 13)}${tag(190, 200, 'かいろ（きりかえ）', 167, 136, 13)}`);

  // ---------- ひじょうぐちの れきし ----------
  {
    const long = (x, y, w, h, o = '') => `<rect x="${x - 2}" y="${y - 2}" width="${w + 4}" height="${h + 4}" rx="2" fill="#7d8d96"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${G}"/>${o}`;
    const hall = (c = '#e6dfd0', f = '#c2b294') => `<rect width="148" height="50" fill="${c}"/><rect y="42" width="148" height="8" fill="${f}"/>`;
    const it = [
      ['むかし', ['「ひじょうぐち」の じだけ'], `${hall('#e3d6bf')}<path d="M44 26H104V44H44Z" fill="#8a6449"/><path d="M48 29H73V44H48ZM75 29H100V44H75Z" fill="#a97b55"/><circle cx="71" cy="37" r="1.500" fill="#f2cf6b"/><circle cx="77" cy="37" r="1.500" fill="#f2cf6b"/>${long(33, 5, 82, 17, T(74, 18, 'ひじょうぐち', 12.5, WHITE, 'middle', 700))}${mini(126, 48, 0.8, { top: '#5f9f7f' })}`],
      ['1972', ['デパートの おおきな かじ'], `<rect width="148" height="50" fill="#e8c3a0"/><path d="M34 46V12H104V46Z" fill="#b9b2a4"/><path d="M34 12H104V17H34Z" fill="#8f8778"/>${[42, 58, 74, 90].map((x, i) => `<path d="M${x} 21h8v7h-8z" fill="${i > 1 ? '#f2b04a' : '#dfe6e8'}"/><path d="M${x} 32h8v7h-8z" fill="#dfe6e8"/>`).join('')}<path d="M80 14Q74 6 84 4Q84 -6 98 -4Q112 -8 116 2Q126 4 120 12Q110 18 100 12Q90 18 80 14Z" fill="#6f7276" opacity=".75"/><path d="M78 21q-1 -5 3 -8q0 4 3 4q3 1 1 4zM94 21q-1 -5 3 -8q0 4 3 4q3 1 1 4z" fill="#e2793c"/><rect y="43" width="148" height="7" fill="#7d8a91"/><path d="M6 45V33H20L23 26H31V45Z" fill="#c9403a"/><path d="M23.500 33L25 28H29V33Z" fill="#dcebee"/><path d="M4 29L32 22" stroke="#dfe6e8" stroke-width="2.500"/><circle cx="11" cy="45" r="3.200" fill="${INK}"/><circle cx="26" cy="45" r="3.200" fill="${INK}"/>`],
      ['1974', ['ゆうどうとうの', 'きまりが かわる'], `<rect width="148" height="50" fill="#dbe6ea"/><rect y="45" width="148" height="5" fill="#a9b9c0"/>${long(8, 20, 21, 7)}<path d="M11 23.500h15" stroke="${WHITE}" stroke-width="2" stroke-dasharray="2 1.500"/>${long(8, 32, 32, 10.500)}<path d="M12 37.200h24" stroke="${WHITE}" stroke-width="3.500" stroke-dasharray="3 1.500"/>${long(47, 16, 76, 25, T(85, 33, 'ひじょうぐち', 12, WHITE, 'middle', 700))}<path d="M128 10H145V38H128Z" fill="#fffdf8"/><path d="M131 16h11M131 21h11M131 26h7" stroke="#a39c90" stroke-width="2"/><circle cx="140" cy="32" r="3" fill="#c9634e"/>`],
      ['1978', ['デザインを ぼしゅう', '（3337こ）'], `<rect width="148" height="50" fill="#c9a27c"/><path d="M0 14H148M0 34H148" stroke="#b98f66" stroke-width="1.500"/>${[[20, 32, -14, 0], [66, 36, 10, 1], [40, 20, 5, 2], [94, 22, -9, 0], [118, 34, 12, 2], [72, 16, -4, 3], [128, 13, 6, 1], [96, 40, -3, 3]].map(([x, y, r, k]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-16 -12H17V13H-16Z" fill="#8a6449" opacity=".35"/><path d="M-17 -13H16V12H-17Z" fill="${WHITE}"/><path d="M-13 -9H12V8H-13Z" fill="${k === 3 ? '#a5d6bd' : G}"/>${['<g transform="scale(.5)">' + '<circle cx="4" cy="-13" r="4" fill="#fff"/><path d="M1 -7L-3 3M1 -7L9 -4M-3 3L4 6V13M-3 3L-11 9" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/></g>', '<path d="M1 -6H8V7H1ZM-10 0H-3M-6 -3L-2 0L-6 3" stroke="#fff" stroke-width="2" fill="none"/>', '<path d="M-9 6h4v-4h4v-4h4v-4h5" stroke="#fff" stroke-width="2" fill="none"/>', '<path d="M-5 6V-6H5V6M9 0H1" stroke="#fff" stroke-width="2" fill="none"/>'][k]}</g>`).join('')}`],
      ['1980', ['せかいの かいぎに', 'ていあん'], `${hall('#dfe7ea', '#b9a988')}<circle cx="24" cy="17" r="11" fill="#6a98bd"/><path d="M15 12q6 -5 9 0q-1 6 -5 7zM25 18q6 -2 8 2q-3 6 -7 5z" fill="#8fbf8a"/>${exitG(118, 17, 0.62)}${mini(80, 46, 0.85, { top: '#4f6b88', hair: '#2f2b28', arm: 'M-6 -21L-8 -13M6 -21L14 -28' })}${[[20, '#8d6a9c', '#c9a05a'], [40, '#5f9f7f', '#5a4334'], [60, '#c9634e', '#8a7460']].map(([x, c, h]) => mini(x, 58, 0.72, { top: c, hair: h })).join('')}<path d="M8 44H72V50H8Z" fill="#a97b55"/><path d="M8 44H72V46H8Z" fill="#c09468"/>`],
      ['1982', ['にほんの マークに きまる'], `${hall()}<ellipse cx="74" cy="14" rx="44" ry="20" fill="#bdf0d2" opacity=".55"/><path d="M54 27H94V44H54Z" fill="#8d9ca4"/><path d="M57 30H91V44H57Z" fill="#b9c6ca"/><path d="M74 30V44" stroke="#8d9ca4" stroke-width="2"/>${exitG(74, 13, 0.5)}${mini(114, 48, 0.8, { top: '#e5b844', long: true })}${mini(32, 48, 0.8, { top: '#6a98bd' })}`],
      ['1987', ['せかいの きまり', '（アイエスオー）に'], `<rect width="148" height="50" fill="#cfe3ec"/><circle cx="74" cy="34" r="30" fill="#5f8fb5"/><path d="M50 20Q58 8 72 10Q74 18 66 22Q64 32 54 30ZM78 22Q90 16 100 26Q100 38 88 42Q78 36 78 22ZM56 42q8 -4 14 4v6H58z" fill="#8fbf8a"/><path d="M50 18Q60 6 76 5" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>${exitG(22, 16, 0.42)}${exitG(126, 16, 0.42)}${exitG(74, 28, 0.62)}<path d="M22 26V50M126 26V50" stroke="#7d8d96" stroke-width="3"/>`],
      ['2003', ['あんぜん ひょうしきの', 'まとめに'], `${hall('#e6dfd0')}<path d="M20 4H128V44H20Z" fill="#a97b55"/><path d="M23 7H125V41H23Z" fill="#f7f1e2"/><g transform="translate(46 24) scale(-.5 .5)"><rect x="-32" y="-22" width="64" height="44" rx="3" fill="${G}"/><path d="M8 15V-15H26V15" stroke="#fff" stroke-width="4" fill="none"/><g transform="translate(-10 1)">${RUN(WHITE)}</g></g>${`<g transform="translate(84 24) scale(.5)"><rect x="-32" y="-22" width="64" height="44" rx="3" fill="${G}"/><path d="M8 15V-15H26V15" stroke="#fff" stroke-width="4" fill="none"/><g transform="translate(-10 1)">${RUN(WHITE)}</g></g>`}<rect x="104" y="10" width="13" height="13" rx="1" fill="#c9403a"/><path d="M108.500 20v-6h4v6z" fill="#fff"/><path d="M110.500 26L118 39H103Z" fill="#e5b844"/><path d="M110.500 31v3.500M110.500 37h.1" stroke="${INK}" stroke-width="1.800" stroke-linecap="round"/>`]
    ];
    add('emergency-exit-history', '320 416', 'ひじょうぐちのマークのれきし。むかしはじだけ。1972ねんにデパートのおおきなかじ、1974ねんにきまりがかわり、1978ねんにぼしゅうし、1980ねんにせかいのかいぎにていあん、1982ねんにきまり、1987ねんにせかいのきまりになった。2003ねんにあんぜんひょうしきのまとめに', hist('emergency-exit-history', 416, 148, 50, 156, [95, 107, 107, 107], ['#efe0c4', '#dfe7d6', '#dbe6ea', '#ecdccb'], it));
  }

  // ---------- ひじょうぐちの ことば ----------
  add('emergency-exit-words', '320 290', 'ひじょうぐちのはこのしたに「ひじょうぐち」と「イーエックスアイティー（でぐち）」のじ。「ひじょう」は「いつもとちがう」、エグジットは「でていく」', `
      ${bg(290, '#e6dfd0')}<path d="M0 0H320V12H0Z" fill="#f8f4e8"/><path d="M0 12H320V16H0Z" fill="#d2c9b5"/><ellipse cx="160" cy="58" rx="112" ry="52" fill="#bdf0d2" opacity=".5"/>${exitG(160, 56, 1.35)}
      <path d="M64 94H158V122H64ZM162 94H256V122H162Z" fill="#7d8d96"/><path d="M66 96H156V120H66ZM164 96H254V120H164Z" fill="${WHITE}"/>${T(111, 113.500, 'ひじょうぐち', 13.500, G, 'middle', 700)}${T(209, 114, 'EXIT', 16, G, 'middle', 700)}
      <path d="M111 124V140M209 124V140" stroke="#a99a7c" stroke-width="2" stroke-dasharray="3 3"/>
      <rect x="10" y="140" width="146" height="112" rx="9" fill="#f3d9bd"/><path d="M10 226H156V243Q156 252 147 252H19Q10 252 10 243Z" fill="#c9a27c"/><rect x="24" y="152" width="34" height="34" rx="2" transform="rotate(8 41 169)" fill="${WHITE}"/><rect x="28" y="156" width="26" height="26" transform="rotate(8 41 169)" fill="#bfe0ec"/>
      <path d="M104 140L92 162" stroke="#7d6f60" stroke-width="2"/><path d="M80 164Q92 146 106 170Z" fill="#e5b844"/><path d="M116 150q5 6 2 13M123 147q6 8 2 18M74 150q-6 5 -5 12" stroke="#c97f3e" stroke-width="2.500" fill="none" stroke-linecap="round"/>
      <path d="M112 196H148V201H112ZM116 201h4v30h-4zM140 201h4v30h-4z" fill="#8a6449"/>${mini(130, 236, 0.86, { top: '#e5b844', long: true })}<path d="M112 196H148V201H112Z" fill="#a97b55"/>${person(74, 240, 1.35, { top: '#6a98bd', arm: '<path d="M-6 -21.500L-12 -29M6 -21.500L12 -29" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round"/><circle cx="-12.500" cy="-30" r="1.800" fill="#f3cfae"/><circle cx="12.500" cy="-30" r="1.800" fill="#f3cfae"/>', mouth: 'M-1 -26.500Q0 -28 1 -26.500Q0 -25 -1 -26.500Z' })}<path d="M12 246l9 -4l-9 -4M30 236q6 4 0 8" stroke="#c97f3e" stroke-width="2.500" fill="none" stroke-linecap="round"/>
      <rect x="164" y="140" width="146" height="112" rx="9" fill="#d9e4e0"/><path d="M164 226H310V243Q310 252 301 252H173Q164 252 164 243Z" fill="#b9b09c"/><path d="M246 152H298V236H246Z" fill="#8d9ca4"/><path d="M251 157H293V236H251Z" fill="#cfe5ea"/><path d="M251 212Q272 200 293 210V236H251Z" fill="#8fbf8a"/><path d="M293 157L306 150V243L293 236Z" fill="#b9c6ca"/><path d="M251 236H293L300 246H240Z" fill="#cfe5b8" opacity=".6"/>${kid(222, 212, 1.4, { top: '#c9634e', bottom: '#4f6f8c', legN: [[1, 0], [6, 8], [10, 17]], legF: [[-1, 0], [-4, 9], [-11, 15]], armN: [[0, -13], [6, -8], [11, -11]], armF: [[0, -13], [-6, -8], [-10, -3]], happy: true })}${arrow(290, 192, 90, 28, '#e09d62', 8)}
      ${T(83, 273, 'いつもと ちがう', 14)}${T(237, 273, 'でて いく', 14)}`);

  // ---------- おおきさの ちがい ----------
  add('emergency-exit-sizes', '320 250', 'おなじひじょうぐちのマークでも、おおきいものとちいさいものがある', `
      ${bg(250, '#dbe4e6')}<path d="M0 0H156V24H0Z" fill="#b7c3c8"/><path d="M10 6h40v7H10zM66 6h40v7H66zM118 6h32v7h-32z" fill="#fbeeb4"/><path d="M0 196H156V250H0Z" fill="#a9b0ac"/><path d="M0 206H156V214H0Z" fill="#e5b844"/><path d="M0 110H156V196H0Z" fill="#c3d0d4"/>
      <path d="M0 126H150Q156 128 156 138V188H0Z" fill="#eef1ee"/><path d="M0 166H156V176H0Z" fill="#5f9f7f"/><path d="M8 134h26v22H8zM68 134h26v22H68zM128 134h22v22h-22z" fill="#6d8c9c"/><path d="M42 132h20v56H42zM102 132h20v56h-20z" fill="#cfd8d6"/><path d="M52 132v56M112 132v56" stroke="#a9b6b4" stroke-width="1.500"/><path d="M45 136h5v18h-5zM54 136h5v18h-5zM105 136h5v18h-5zM114 136h5v18h-5z" fill="#6d8c9c"/>
      <path d="M36 24V44M120 24V44" stroke="#7d8d96" stroke-width="4"/>${exitG(78, 74, 1.52)}${person(30, 206, 1, { top: '#c9634e' })}${person(82, 206, 1.05, { top: '#6a98bd', long: true })}
      <path d="M156 0H246V250H156Z" fill="#f3e6d6"/><path d="M156 0H246V14H156Z" fill="#e3cba6"/><path d="M156 196H246V250H156Z" fill="#d8bd97"/><path d="M156 0H161V250H156Z" fill="#b99b76"/>${exitG(203, 76, 0.86)}<path d="M168 118H240V124H168ZM168 142H240V148H168ZM168 168H240V174H168Z" fill="#a97b55"/><path d="M168 112H171V198H168ZM237 112H240V198H237Z" fill="#8a6449"/><path d="M175 108h9v10h-9zM188 106h8v12h-8zM200 109h12v9h-12zM218 105h8v13h-8zM176 131h12v11h-12zM193 134h9v8h-9z" fill="#c9634e"/><path d="M228 108h8v10h-8zM206 130h8v12h-8zM218 133h14v9h-14zM174 156h9v12h-9zM224 157h11v11h-11z" fill="#6a98bd"/>${person(203, 208, 1.05, { top: '#5f9f7f', bottom: '#5a5f70' })}
      <path d="M246 0H320V250H246Z" fill="#e6e3d2"/><path d="M246 196H320V250H246Z" fill="#c9a27c"/><path d="M246 0H251V250H246Z" fill="#b99b76"/><path d="M262 94H306V198H262Z" fill="#a97b55"/><path d="M266 98H302V198H266Z" fill="#c09468"/><circle cx="297" cy="150" r="2.500" fill="#6b4a35"/>${exitG(284, 78, 0.42)}
      ${shadow(286, 212, 14, 2.500)}${mini(284, 212, 0.95, { top: '#e5b844', long: true })}
      ${T(76, 238, 'えき', 15)}${T(203, 238, 'おみせ', 15)}${T(285, 238, 'へや', 15)}`);

  // ---------- みどりと しろ ----------
  add('building-exit-sign-colors', '320 250', 'みどりのじにしろいひとは、ここがでぐち。しろのじにみどりのひととやじるしは、でぐちはこっち', `
      ${bg(250, '#ece4d3')}<path d="M0 0H320V20H0Z" fill="#f8f4e8"/><path d="M0 20H320V24H0Z" fill="#d2c9b5"/><path d="M30 4h70v7H30zM140 4h70v7h-70zM250 4h60v7h-60z" fill="#fbeeb4"/><path d="M0 196H320V250H0Z" fill="#c2b294"/><path d="M0 192H320V198H0Z" fill="#a99a7c"/>
      <ellipse cx="84" cy="76" rx="76" ry="48" fill="${WHITE}" opacity=".5"/><ellipse cx="248" cy="62" rx="72" ry="46" fill="#bdf0d2" opacity=".65"/>
      <path d="M208 100H290V194H208Z" fill="#8d9ca4"/><path d="M213 105H285V194H213Z" fill="#b9c6ca"/><path d="M275 105H285V194H275Z" fill="#a3b2b8"/><rect x="221" y="114" width="22" height="40" rx="2" fill="#dcebee"/><path d="M270 152h-13" stroke="#5d6c75" stroke-width="4" stroke-linecap="round"/><path d="M208 194H290L300 206H196Z" fill="#a99a7c" opacity=".5"/>
      ${exitW(84, 76, 1.4)}${exitG(248, 62, 1.4)}
      <path d="M24 214H188" stroke="#a99a7c" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>${shadow(92, 205, 18, 3)}${kid(90, 175, 1.55, { top: '#6a98bd', bottom: '#c9634e', long: true, hair: '#6b4a35', legN: [[1, 0], [6, 8], [10, 17]], legF: [[-1, 0], [-4, 9], [-11, 15]], armN: [[0, -13], [6, -14], [12, -18]], happy: true })}${arrow(192, 180, 90, 46, '#5f9f7f', 9)}
      ${T(84, 238, 'でぐちは こっち', 14.500)}${T(248, 238, 'ここが でぐち', 14.500)}`);

  // ---------- くらくても ひかる ----------
  {
    const lit = '#c9f29a';
    add('emergency-exit-glow', '320 240', 'くらいなかで、ゆかのちかくのみどりのマークがぼんやりひかっている', `<defs><radialGradient id="emergency-exit-glow-g"><stop offset="0" stop-color="#b8e986" stop-opacity=".62"/><stop offset="1" stop-color="#b8e986" stop-opacity="0"/></radialGradient></defs>
      ${bg(240, '#2f3a44')}<path d="M0 0H320V22H0Z" fill="#262f38"/><path d="M26 8h64v7H26zM128 8h64v7h-64zM230 8h64v7h-64z" fill="#4a5661"/><path d="M0 62H320M0 102H320M0 142H320M40 22V182M100 22V182M160 22V182M220 22V182M280 22V182" stroke="#364350" stroke-width="2"/>
      <path d="M0 182H320V240H0Z" fill="#232b33"/><path d="M0 176H320V184H0Z" fill="#1f272e"/><path d="M212 182V66H296V182Z" fill="#27313a"/><path d="M220 182V74H288V182Z" fill="#1d252c"/><path d="M220 182V168H232V154H244V140H256V126H268V112H280V98H288V182Z" fill="#34404a"/><path d="M220 168h12M232 154h12M244 140h12M256 126h12M268 112h12" stroke="${lit}" stroke-width="3" opacity=".8"/>
      <ellipse cx="112" cy="146" rx="104" ry="66" fill="url(#emergency-exit-glow-g)"/><ellipse cx="160" cy="194" rx="176" ry="24" fill="url(#emergency-exit-glow-g)"/>
      <g transform="translate(112 146) scale(1.150)"><rect x="-39" y="-23" width="78" height="46" rx="4" fill="${lit}"/><rect x="-36" y="-20.500" width="72" height="41" rx="2" fill="#2f9d62"/><path d="M8 15.500V-15.500H28V15.500" stroke="${lit}" stroke-width="4" fill="none"/><g transform="translate(-11 1.500)">${RUN(lit)}</g></g>
      <path d="M8 194H312" stroke="${lit}" stroke-width="6" stroke-dasharray="24 14"/>
      <g opacity=".95">${kid(188, 170, 1.5, { top: '#4d6f80', bottom: '#3d4c60', hair: '#2a2724', skin: '#b5a68a', long: true, legN: [[1, 0], [5, 8], [8, 17]], legF: [[-1, 0], [-4, 9], [-9, 16]], armN: [[0, -13], [5, -9], [9, -11]] })}</g>
      ${T(160, 48, 'でんきが なくても ひかる', 16, WHITE)}${T(112, 226, 'ゆかの ちかく', 13, WHITE)}`);
  }
})();
