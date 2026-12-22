// きほんの図：のりもの その1（でんしゃ〜ふね）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, shadow, cloud, tree, person, add } = window.AHA_SCENE;
  // 道・タイヤ・タイヤの くぼみ（figures-zz-face-vehicles1.js と同じ形）
  const road = (h, c, d, y) => `<rect y="${y}" width="320" height="${h - y}" fill="${c}"/><rect y="${y}" width="320" height="5" fill="${d}"/>`;
  const wheel = (x, y, r, c = '#c9d0d3') => `<g transform="translate(${x} ${y}) scale(${r / 20})"><circle r="20" fill="#3a4043"/><path d="M14 -14A20 20 0 0 1 -14 14A24 24 0 0 0 14 -14Z" fill="#272b2e"/><circle r="12" fill="${c}"/><path d="M8.5 -8.5A12 12 0 0 1 -8.5 8.5A16 16 0 0 0 8.5 -8.5Z" fill="#9aa4a8"/><circle r="7.600" fill="none" stroke="#5d676b" stroke-width="3.600" stroke-dasharray="3.600 5.950"/><circle r="3.600" fill="#eef1f1"/></g>`;
  const arch = (x, y, r, b, c = '#24282b') => `<path d="M${x - r} ${b}V${y}A${r} ${r} 0 0 1 ${x + r} ${y}V${b}Z" fill="${c}"/>`;
  // まどから見える人（むねから上）。(x, y) は まどの下、d は顔のむき（-1 が左）。hat はぼうしの色
  const bust = (x, y, s, top, hair = '#5a4334', d = 0, hat = '') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 0V-4Q-8 -10 0 -10T8 -4V0Z" fill="${top}"/><circle cy="-17" r="8" fill="#f3cfae"/><path d="M-8.300 -16C-9 -23 -5 -26.500 0 -26.500S9 -23 8.300 -16Q${(6 + d * 4)} -21 0 -21T-8.300 -16Z" fill="${hair}"/>${hat ? `<path d="M-8.500 -20Q-9 -28 0 -28T8.500 -20Z" fill="${hat}"/><path d="M${d < 0 ? -12 : -8.5} -20H${d > 0 ? 12 : 8.5}" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>` : ''}<circle cx="${-2.8 + d * 2.6}" cy="-16" r="1" fill="${INK}"/><circle cx="${2.8 + d * 2.6}" cy="-16" r="1" fill="${INK}"/><path d="M${-1.5 + d * 2.6} -12.800q1.500 1.200 3 0" stroke="${INK}" stroke-width=".9" fill="none"/></g>`;

  // ---------- でんしゃ ----------
  {
    const win = (x, w, p) => `<rect x="${x}" y="98" width="${w}" height="34" rx="3" fill="#4a7088"/><path d="M${x + 3} 129V101h${w * 0.4}l-9 28z" fill="#7ba7bd"/>${p}<path d="M${x} 129h${w}v3h-${w}z" fill="#aab5b9"/>`;
    const door = x => `<rect x="${x}" y="92" width="32" height="80" fill="#b7c2c6"/><rect x="${x + 3}" y="98" width="11" height="32" rx="2" fill="#4a7088"/><rect x="${x + 18}" y="98" width="11" height="32" rx="2" fill="#4a7088"/><path d="M${x + 16} 92V172" stroke="#7d898e" stroke-width="1.600"/>`;
    const tw = (x) => `<circle cx="${x}" cy="196" r="17" fill="#59646a"/><circle cx="${x}" cy="196" r="13" fill="#aab5b9"/><path d="M${x - 9} 187A13 13 0 0 1 ${x + 9} 187L${x} 196Z" fill="#d3dadc"/><circle cx="${x}" cy="196" r="4.500" fill="#59646a"/>`;
    const spin = x => `<path d="M${x + 10.5} 194A10.500 10.500 0 0 0 ${x - 9} 191" stroke="#d9782f" stroke-width="3.200" fill="none" stroke-linecap="round"/><path d="M${x - 14.5} 190.500L${x - 4} 191.500L${x - 11} 200Z" fill="#d9782f"/>`;
    const pw = 'M176 39L150 58L190 80V180H128';
    add('train-basics', '320 250', 'でんしゃはパンタグラフでかせんのでんきをうけとり、ゆかしたのモーターをまわしてはしる', `${bg(250, '#cfe5ea')}${cloud(276, 98, 0.8)}<path d="M0 150Q50 116 110 142T230 132T320 140V215H0Z" fill="#a9cdb0"/><path d="M0 176Q60 156 130 170T320 164V215H0Z" fill="#8dbf9f"/>
      <path d="M0 206H320V250H0Z" fill="#b9a78c"/><path d="M0 226H320V250H0Z" fill="#a08e73"/>${[...Array(11)].map((_, i) => `<rect x="${i * 31 - 4}" y="217" width="17" height="7" fill="#7a5f49"/>`).join('')}<path d="M0 214.500H320" stroke="#5f686c" stroke-width="5"/><path d="M0 212.800H320" stroke="#d3dadc" stroke-width="1.800"/>
      <path d="M11 210V8" stroke="#87939a" stroke-width="6"/><path d="M9.500 210V8" stroke="#b7c2c6" stroke-width="2"/><path d="M11 16H40M11 30L36 16" stroke="#87939a" stroke-width="3"/>
      <path d="M0 14Q14 12 36 12Q180 44 320 14" stroke="#6d777b" stroke-width="1.500" fill="none"/><path d="M70 19V36M110 25V36M150 28V36M200 28V36M240 25V36M280 20V36" stroke="#6d777b" stroke-width="1"/><path d="M0 36H320" stroke="#4b5458" stroke-width="2.600"/>
      ${shadow(180, 220, 170, 5, 0.2)}<path d="M46 172H330V186H60Q46 184 46 172Z" fill="#3f474b"/><path d="M168 174H232V194H168ZM196 174" fill="#6d777b"/><path d="M168 174H232V179H168Z" fill="#87939a"/>
      <path d="M26 172V124Q28 84 58 82H330V172Z" fill="#eef1f0"/><path d="M38 96Q46 83 58 82H330V90H42Z" fill="${WHITE}"/><path d="M26 138H330V150H26Z" fill="#4f9a74"/><path d="M26 164H330V172H26Z" fill="#c3ccd0"/><path d="M62 78H330V83H56Z" fill="#aab5b9"/>
      <path d="M29 128Q32 98 44 98H62V128Z" fill="#3f6379"/>${bust(51, 128, 0.85, '#3b5a78', '#5a4334', -1, '#3b5a78')}<path d="M32 125Q35 101 44 100L37 125Z" fill="#8fb6c8"/><circle cx="33" cy="157" r="4.500" fill="#fff3c0"/>
      ${door(70)}${win(108, 34, bust(125, 129, 0.85, '#c9634e', '#6b4a35'))}${win(147, 34, bust(164, 129, 0.85, '#e5b844', '#3f3a36'))}${door(202)}${win(241, 34, bust(258, 129, 0.85, '#6a98bd', '#8a7a69'))}${win(280, 34, bust(297, 129, 0.85, '#5f9f7f'))}
      <path d="M66 184H154V200H146L138 192H82L74 200H66Z" fill="#59646a"/>${tw(76)}${tw(144)}${tw(262)}<path d="M246 184H330V192H246Z" fill="#59646a"/>${spin(76)}${spin(144)}
      <circle cx="110" cy="194" r="15" fill="#a83d31"/><circle cx="110" cy="193" r="13" fill="#d15b4a"/><circle cx="106" cy="189" r="6" fill="#e58373"/><circle cx="110" cy="193" r="3.500" fill="${WHITE}"/>
      <path d="M190 80L150 58L176 39" stroke="#4b5458" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="M158 38.500H194" stroke="#4b5458" stroke-width="4" stroke-linecap="round"/><path d="M178 80H202V75H178Z" fill="#5d676b"/>
      <path d="${pw}" stroke="#fff3c0" stroke-width="6" fill="none" stroke-linejoin="round" opacity=".75"/><path d="${pw}" stroke="#e9a92e" stroke-width="2.800" stroke-dasharray="6 4" fill="none" stroke-linejoin="round"/><path d="M122 180l9 -5v10z" fill="#e9a92e"/><path d="M193 108l-9 13h6l-3 11l10 -14h-6l4 -10z" fill="#f2c235" stroke="${WHITE}" stroke-width="1.500"/>
      ${tag(60, 58, 'かせん', 84, 36)}${tag(262, 60, 'パンタグラフ', 164, 48)}${tag(110, 236, 'モーター', 110, 201)}`);
  }

  // ---------- くるまの エンジン ----------
  {
    const dots = (a, c, r = 2.6) => a.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
    const valve = (x, o) => `<path d="M${x} ${32 + o}V${62 + o}" stroke="#3b4a54" stroke-width="2.200"/><path d="M${x - 7.500} ${68 + o}Q${x - 1} ${66 + o} ${x} ${60 + o}Q${x + 1} ${66 + o} ${x + 7.500} ${68 + o}Z" fill="#3b4a54"/>`;
    const step = (i, c, top, side, gas, inO, exO, fire) => { const px = side * 12, py = side > 0 ? 200 : 188, down = side > 0; return `<g transform="translate(${40 + i * 80} 0)"><rect x="-40" width="80.500" height="286" fill="${c}"/>
      <path d="M-28 180V66Q-28 44 -20 44H20Q28 44 28 66V180Z" fill="#87939a"/><path d="M-28 180V66Q-28 44 -20 44H-12Q-22 44 -22 66V180Z" fill="#b7c2c6"/><circle cy="194" r="27" fill="#87939a"/><circle cy="194" r="22" fill="#4b5458"/>
      <path d="M-20 0H-2V68H-20Z" fill="#6d777b"/><path d="M2 0H20V68H2Z" fill="#6d777b"/><path d="M-18 0H-5V68H-18Z" fill="#d9eef4"/><path d="M5 0H18V68H5Z" fill="#efe6da"/>
      <path d="M-20 68H20V178H-20Z" fill="#f3f5f4"/>${fire ? '<path d="M-20 68H20V114H-20Z" fill="#f7e08a"/>' : ''}${gas}${valve(-11, inO)}${valve(11, exO)}<path d="M-3 36H3V62H-3Z" fill="${WHITE}"/><path d="M-4 48H4V56H-4Z" fill="#6d777b"/><path d="M0 62V68" stroke="#4b5458" stroke-width="2.400"/>${fire ? `<path d="M0 64l4 7l8 -1l-5 6l4 7l-8 -3l-6 6l0 -8l-8 -3l8 -3z" fill="${WHITE}"/>` : ''}
      <path d="M0 ${top + 15}L${px} ${py}" stroke="#c9d0d3" stroke-width="7" stroke-linecap="round"/><path d="M0 194L${px} ${py}" stroke="#87939a" stroke-width="10" stroke-linecap="round"/><circle cx="${px}" cy="${py}" r="4.500" fill="${WHITE}"/><circle cy="194" r="3" fill="#dfe3e4"/>
      <rect x="-20" y="${top}" width="40" height="27" rx="2" fill="#6a98bd"/><path d="M-20 ${top + 2}q0 -2 2 -2h12v27h-12q-2 0 -2 -2z" fill="#9cc0d8"/><path d="M10 ${top}h8q2 0 2 2v23q0 2 -2 2h-8z" fill="#4a7598"/><path d="M-20 ${top + 6}H20M-20 ${top + 11}H20" stroke="#34566b" stroke-width="1.600"/><circle cy="${top + 18}" r="3.200" fill="#dfe3e4"/>
      ${arrow(0, down ? top + 53 : top + 31, down ? 180 : 0, 18, '#e08a45', 7.5)}</g>`; };
    const lab = (i, s) => num(40 + i * 80, 236, i + 1) + T(40 + i * 80, 260, s, 11.5);
    const B = '#5f9fc4', E = '#8a7a69';
    add('car-engine-basics', '320 292', 'エンジンはすいこむ、おしちぢめる、もやす、だすのよっつをくりかえす', `<rect width="320" height="292" fill="#e9dcc6"/>
      ${step(0, '#d5e8ee', 112, 1, dots([[-15, 8], [-7.5, 20], [-15, 32], [-7.5, 45], [-15.5, 57], [-16, 82], [-5, 82], [8, 80], [14, 92], [-10, 94], [2, 98], [-14, 105], [10, 105]], B), 7, 0)}
      ${step(1, '#dedcec', 90, -1, dots([[-15, 73], [-9, 78], [-3, 73], [3, 79], [9, 73], [15, 78], [-15, 84], [-6, 85], [1, 86], [8, 85], [14, 86], [-11, 87]], B), 0, 0)}
      ${step(2, '#f6d9b4', 112, 1, `<path d="M-18 110C-20 92 -14 96 -12 80C-6 88 -4 76 0 70C6 78 6 88 12 80C16 94 20 92 18 110Z" fill="#e8813f"/><path d="M-10 110C-10 98 -5 100 0 84C6 98 10 98 9 110Z" fill="#f9c74a"/>`, 0, 0, true)}
      ${step(3, '#e3ddd1', 90, -1, dots([[8, 10], [15, 22], [8, 36], [15, 48], [8, 58], [-13, 76], [-5, 82], [3, 76], [15, 85], [-14, 86]], E, 3), 0, 7)}
      <path d="M0 216H320V292H0Z" fill="#fbf4e4"/><path d="M80 216V262M160 216V262M240 216V262" stroke="#e3d5bb" stroke-width="1.500"/>
      ${next(77, 236)}${next(157, 236)}${next(237, 236)}${lab(0, 'すいこむ')}${lab(1, 'おしちぢめる')}${lab(2, 'もやす')}${lab(3, 'だす')}
      <path d="M280 266V272Q280 279 272 279H46Q40 279 40 274" stroke="#e09d62" stroke-width="3.500" fill="none"/><path d="M40 265l6.500 9h-13z" fill="#e09d62"/><rect x="115" y="269" width="90" height="20" fill="#fbf4e4"/>${T(160, 284, 'くりかえす', 13)}`);
  }

  // ---------- ミキサー車：ドラムは うしろが 高い ----------
  {
    const R = x => (x < -34 ? 22 + (x + 74) * 0.62 : x < 8 ? 47 : 47 - (x - 8) * 0.42);
    const fin = (x, w, c) => { const a = x, b = x + w, k = 26; return `<path d="M${a} ${-R(a).toFixed(1)}Q${a + 34} 0 ${a + k} ${R(a + k).toFixed(1)}L${b + k} ${R(b + k).toFixed(1)}Q${b + 34} 0 ${b} ${-R(b).toFixed(1)}Z" fill="${c}"/>`; };
    const fl = (x, y, n) => Array.from({ length: n }, (_, i) => `<path d="M${x} ${y + i * 17}h40v3h-40z" fill="#b98f5f"/><path d="M${x + 5} ${y + 3 + i * 17}v14M${x + 20} ${y + 3 + i * 17}v14M${x + 35} ${y + 3 + i * 17}v14" stroke="#c9a27c" stroke-width="3"/>`).join('');
    add('mixer-truck-basics', '320 250', 'ミキサーしゃを よこから みた ところ。せなかに ななめの おおきな つつ（ドラム）が ある', `${bg(250, '#d3e6ea')}${cloud(208, 30, 0.8)}<path d="M0 182V166Q70 148 150 162T320 154V182Z" fill="#a9cdb0"/>
      ${fl(0, 97, 5)}<path d="M20 97V30M14 30H72M20 18L68 30M20 18L6 34M20 18V30" stroke="#e5b844" stroke-width="3.500" fill="none"/><path d="M62 31V58" stroke="#6d777b" stroke-width="1.300"/><rect x="54" y="58" width="16" height="7" fill="#87939a"/><rect y="32" width="12" height="9" fill="#87939a"/>
      <path d="M280 182V92H308V182Z" fill="#b7c2c6"/><path d="M300 182V92H308V182Z" fill="#94a5ab"/><path d="M280 92L288 78H300L308 92Z" fill="#d3dadc"/><path d="M308 182V118H320V182Z" fill="#87939a"/><path d="M280 112H308V118H280Z" fill="#6a98bd"/>
      ${road(250, '#b3a894', '#cdc3b0', 180)}${shadow(162, 207, 118, 8, 0.24)}
      <g transform="translate(2 4)"><path d="M100 160H272V176H100Z" fill="#4b5458"/><path d="M100 160H272V165H100Z" fill="#6d777b"/><path d="M106 162V124L118 118V162ZM214 162L232 92H246L240 162Z" fill="#6d777b"/>
      <g transform="translate(180 114) rotate(-13)"><path d="M-74 -22L-34 -47H8L60 -25V25L8 47H-34L-74 22Z" fill="#f4f1e6"/>${fin(-68, 13, '#e09d62')}${fin(24, 13, '#e09d62')}<path d="M-60 -24L-32 -40H6L44 -25" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>
      <path d="M-46 -20Q-46 -32 -34 -32H6Q18 -32 18 -20V22Q18 36 6 36H-32Q-46 36 -46 22Z" fill="#c98a4f"/><path d="M-42 -20Q-42 -28 -34 -28H6Q14 -28 14 -20V22Q14 32 6 32H-32Q-42 32 -42 22Z" fill="#5b5048"/><path d="M-42 -6L14 7V22Q14 32 6 32H-32Q-42 32 -42 22Z" fill="#a7a9a6"/><path d="M-42 -6L14 7V11L-42 -2Z" fill="#c9cbc7"/><path d="M-32 6l4 2M-20 18l5 -1M-6 10l4 3M-28 24l4 0M4 22l4 -2M-8 26l3 1M-14 6l2 1" stroke="#7d807e" stroke-width="3.500" stroke-linecap="round"/><path d="M-74 -22V22H-79V-16Z" fill="#6d777b"/><rect x="58" y="-27" width="8" height="54" rx="2" fill="#aab5b9"/></g>
      <path d="M236 62H276L264 92H246Z" fill="#e5b844"/><path d="M260 62H276L264 92H256Z" fill="#c99a35"/><path d="M233 58H279V65H233Z" fill="#f2cf6b"/><path d="M246 112L262 108L280 150L268 154Z" fill="#aab5b9"/><path d="M256 110L262 108L280 150L274 152Z" fill="#87939a"/>
      <path d="M46 178V142L56 104Q58 96 66 96H96Q102 96 102 102V182H50Q46 182 46 178Z" fill="#6a98bd"/><path d="M46 158H102V182H50Q46 182 46 178Z" fill="#4a7598"/><path d="M58 98Q60 96 66 96H96Q102 96 102 102V104H56Z" fill="#a9c8dc"/><path d="M55 138L62 110H92V138Z" fill="#34566b"/>${bust(78, 138, 0.88, '#e5b844', '#5a4334', -1, '#f4f1e6')}<path d="M58 135L64 113H70L62 135Z" fill="#8fb6c8"/>
      <path d="M52 140H96V176" stroke="#3b6285" stroke-width="2" fill="none"/><rect x="82" y="145" width="10" height="4" rx="2" fill="#cde2e8"/><path d="M48 114h6v18h-6z" fill="#3a4043"/><rect x="45" y="150" width="7" height="10" rx="2" fill="#fff3c0"/><path d="M43 170H62V184H46Q43 184 43 180Z" fill="#4b5458"/><rect x="120" y="168" width="40" height="17" rx="3" fill="#87939a"/>
      ${arch(80, 181, 23, 184)}${wheel(80, 181, 20)}${wheel(194, 181, 20)}${wheel(238, 181, 20)}</g>
      <path d="M196 64C216 82 222 116 212 142" stroke="${WHITE}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M196 64C216 82 222 116 213 140" stroke="#4f9a74" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M208.500 151l-5 -15l17 4z" fill="#4f9a74" stroke="${WHITE}" stroke-width="1.500"/>
      ${arrow(8, 200, -90, 24, '#e09d62', 7)}
      ${tag(128, 36, 'つつ（ドラム）', 150, 81)}${T(160, 233, 'つつを まわしながら なまコンを はこぶ', 13)}`);
  }

  // ---------- トラック ----------
  {
    const box = (x, y, w, h, c, d, m = '') => `<path d="M${x} ${y - h}h${w}v${h}h-${w}z" fill="${c}"/><path d="M${x + w - w * 0.2} ${y - h}h${w * 0.2}v${h}h-${w * 0.2}z" fill="${d}"/><path d="M${x + w * 0.38} ${y - h}h${w * 0.16}v${h * 0.4}h-${w * 0.16}z" fill="#f4e6c8"/>${m}`;
    const milk = x => `<path d="M${x} 158v-13l3 -5h6l3 5v13z" fill="${WHITE}"/><path d="M${x} 148h12v6h-12z" fill="#6a98bd"/><path d="M${x + 3} 137h6v3h-6z" fill="#4a7598"/>`;
    add('truck-basics', '320 230', 'まえに うんてんせき、うしろに おおきな にだいの トラック', `${bg(230, '#f6e3c8')}${cloud(136, 26, 0.7, '#fffaf0')}<path d="M0 180V152Q70 134 150 150T320 146V180Z" fill="#bcd3a8"/>
      <path d="M-6 180V108H48V180Z" fill="#f3e6d6"/><path d="M38 108H48V180H38Z" fill="#d9c4a2"/><path d="M-14 112L20 78L56 112Z" fill="#c9634e"/><rect x="8" y="140" width="22" height="40" rx="1" fill="#a9744e"/><circle cx="26" cy="161" r="1.800" fill="#f2cf6b"/>
      ${tree(296, 182, 1.6, '#7fae86')}${road(230, '#a9a194', '#d3cab9', 178)}${shadow(182, 204, 122, 8, 0.24)}
      <g transform="translate(22 2)"><path d="M60 162H270V178H60Z" fill="#3f474b"/><path d="M112 54H280V166H112Z" fill="#eef1f0"/><path d="M112 54H280V63H112Z" fill="${WHITE}"/><path d="M270 54H280V166H270Z" fill="#c3ccd0"/>
      <path d="M119 68H266V160H119Z" fill="#8a7a69"/><path d="M119 68H266V76H119Z" fill="#6f6154"/><path d="M119 156H266V160H119Z" fill="#c9a27c"/>
      ${box(123, 156, 40, 34, '#d9ab76', '#b98a5a')}${box(126, 122, 30, 26, '#e3bd8c', '#c39a69')}${box(204, 156, 32, 26, '#e3bd8c', '#c39a69')}
      <path d="M208 90h52v5h-52zM204 97h58v5h-58zM206 104h54v5h-54z" fill="#e0b57f"/><path d="M204 111h60v3h-60z" fill="#aab5b9"/><path d="M256 90h4v5h-4zM258 97h4v5h-4zM256 104h4v5h-4z" fill="#a9744e"/><path d="M209 114v16M260 114v42" stroke="#aab5b9" stroke-width="2.500"/>
      ${milk(168)}${milk(184)}<path d="M165 148H199V158H165Z" fill="#d15b4a"/><path d="M168 151.500H196M168 155H196" stroke="#a83d31" stroke-width="1.500"/>
      <path d="M239 156v-20h20v20z" fill="#7fae86"/><path d="M252 156v-20h7v20z" fill="#5f8f69"/><path d="M247 136v20M239 146h20" stroke="#e5b844" stroke-width="2.500"/>
      <path d="M46 178V140L57 92Q60 82 70 82H102Q108 82 108 88V182H50Q46 182 46 178Z" fill="#4f7fa8"/><path d="M46 158H108V182H50Q46 182 46 178Z" fill="#3b6285"/><path d="M59 87Q62 82 70 82H102Q108 82 108 88V91H57Z" fill="#86aeca"/>
      <path d="M54 138L63 96H98V138Z" fill="#2c4757"/>${bust(82, 138, 1.05, '#e09d62', '#5a4334', -1, '#5f9f7f')}<path d="M66 128l5 10" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M58 135L66 99H71L63 135Z" fill="#8fb6c8"/>
      <path d="M52 141H102V178" stroke="#2f5270" stroke-width="2" fill="none"/><rect x="86" y="146" width="11" height="4" rx="2" fill="#a9c8dc"/><path d="M46 102h7v22h-7z" fill="#33383b"/><rect x="45" y="150" width="8" height="11" rx="2" fill="#fff3c0"/><path d="M43 170H62V184H47Q43 184 43 180Z" fill="#dfe3e4"/><rect x="170" y="170" width="40" height="15" rx="3" fill="#87939a"/>
      ${arch(82, 181, 23, 184)}${wheel(82, 181, 20)}${arch(244, 181, 23, 178)}${wheel(244, 181, 20)}</g>
      ${tag(70, 42, 'うんてんせき', 115, 105)}${tag(236, 30, 'にだい', 216, 60)}${tag(48, 217, 'まえ')}${tag(272, 217, 'うしろ')}`);
  }

  // ---------- ひこうき：くうこうに とまって いる ところ ----------
  {
    const gear = (x, y) => `<path d="M${x} ${y - 24}V${y}" stroke="#87939a" stroke-width="4"/><circle cx="${x}" cy="${y}" r="7" fill="#33383b"/><circle cx="${x}" cy="${y}" r="3" fill="#aab5b9"/>`;
    add('airplane-basics', '320 240', 'りょかくきの おもな ぶぶん。どう、つばさ、エンジン、しっぽの つばさ、まえの そうじゅうせき', `${bg(240, '#bfdcea')}${cloud(150, 28, 0.8)}<path d="M0 158Q60 140 130 154T320 150V172H0Z" fill="#a9cdb0"/>
      <path d="M116 158V136H214V158Z" fill="#eef1f0"/><path d="M116 141H214V149H116Z" fill="#7ba7bd"/><path d="M112 132H218V137H112Z" fill="#aab5b9"/><path d="M226 158L229 88H243L246 158Z" fill="#dfe3e4"/><path d="M238 158V88H243L246 158Z" fill="#b7c2c6"/><path d="M219 70H253L247 90H225Z" fill="#4a7598"/><path d="M219 70H230L232 90H225Z" fill="#9cc0d8"/><path d="M217 65H255V71H217Z" fill="#eef1f0"/><path d="M236 65V55" stroke="#87939a" stroke-width="2"/>
      <path d="M0 158H320V240H0Z" fill="#b9b8b2"/><path d="M0 158H320V166H0Z" fill="#9fbf97"/><path d="M0 222H320" stroke="#ecbf4b" stroke-width="3"/>${shadow(160, 203, 138, 9, 0.22)}
      <path d="M150 122L122 92H136L186 122Z" fill="#a9b9c4"/><path d="M64 118L46 104H58L88 118Z" fill="#a9b9c4"/>
      <path d="M258 156V180" stroke="#87939a" stroke-width="4"/>${gear(258, 194)}${gear(136, 195)}${gear(150, 195)}
      <path d="M36 126L20 68H46L88 118Z" fill="#4f7fa8"/><path d="M20 68H30L62 126H36Z" fill="#3b6285"/><path d="M24 82L52 78L60 88L27 94Z" fill="#ecbf4b"/>
      <path d="M22 132Q26 122 52 118Q80 113 110 113H254Q284 114 300 136Q306 146 298 152Q286 162 254 163H120Q70 160 32 142Q20 138 22 132Z" fill="${WHITE}"/><path d="M22 132C70 146 200 148 303 143Q304 148 298 152Q286 162 254 163H120Q70 160 32 142Q21 138 22 132Z" fill="#cbd8df"/><path d="M23 129Q100 142 302 140L303 145Q160 150 25 136Z" fill="#4f7fa8"/>
      <path d="M266 118Q284 121 293 131H262Z" fill="#2c4757"/><path d="M270 121Q279 123 284 128H267Z" fill="#7ba7bd"/><path d="M276 119V131" stroke="${WHITE}" stroke-width="1.800"/>${[...Array(13)].map((_, i) => `<rect x="${84 + i * 12.5}" y="122" width="6" height="8" rx="2.800" fill="#4a7598"/>`).join('')}<rect x="247" y="119" width="9" height="19" rx="2" fill="none" stroke="#a9b9c4" stroke-width="1.800"/>
      <path d="M156 158L170 150H196V166Z" fill="#a9b9c4"/><rect x="152" y="160" width="48" height="21" rx="9" fill="#6a98bd"/><path d="M152 171H200Q200 181 190 181H161Q152 181 152 171Z" fill="#4a7598"/><ellipse cx="197" cy="170.500" rx="5" ry="10.500" fill="#2c4757"/><ellipse cx="198" cy="170.500" rx="2.500" ry="5.500" fill="#aab5b9"/>
      <path d="M136 146H196Q202 150 194 154L98 194L82 192Z" fill="#eef3f4"/><path d="M136 146H150L96 193L82 192Z" fill="#a9b9c4"/><path d="M82 192L98 194L106 190.500L90 185Z" fill="#4f7fa8"/>
      <path d="M46 130H72Q76 133 70 136L38 146L26 144Z" fill="#eef3f4"/><path d="M46 130H54L34 145L26 144Z" fill="#a9b9c4"/>
      ${person(288, 218, 0.6, { top: '#e5b844', bottom: '#4a7598' })}${person(304, 219, 0.48, { top: '#c9634e', long: true })}
      ${tag(84, 48, 'しっぽの つばさ', 42, 86)}${tag(160, 82, 'どう', 172, 117)}${tag(264, 42, 'そうじゅうせき', 279, 124)}${tag(44, 212, 'つばさ', 102, 186)}${tag(216, 210, 'エンジン', 178, 174)}`);
  }

  // ---------- ヘリコプター ----------
  add('helicopter-basics', '320 268', 'うえの おおきな はねが まわって とぶ ヘリコプター。しっぽの さきにも ちいさな はね', `${bg(268, '#cbe3ec')}${cloud(40, 92, 0.8)}${cloud(286, 36, 0.8)}<path d="M0 200L44 158L82 186L132 148L190 190L250 152L320 196V250H0Z" fill="#a8c6c2"/><path d="M132 148L146 159L136 162L128 157L116 160ZM250 152L264 161L253 163L244 158L236 160Z" fill="${WHITE}"/><path d="M0 206Q80 184 160 200T320 196V250H0Z" fill="#7fae86"/><path d="M0 226Q90 210 180 222T320 216V268H0Z" fill="#8fbd93"/>
    ${tree(22, 226, 0.9)}${tree(44, 230, 0.7)}${tree(300, 222, 0.9)}<ellipse cx="168" cy="226" rx="70" ry="11" fill="#c9c4b8"/><ellipse cx="168" cy="225" rx="54" ry="7.500" fill="none" stroke="${WHITE}" stroke-width="2.500"/><path d="M163 220.500L159 229.500M177 220.500L173 229.500M161 225H175" stroke="${WHITE}" stroke-width="3"/>${shadow(168, 226, 50, 6, 0.16)}
    <g transform="translate(168 118)"><path d="M-20 -10L-122 -8V3L-26 22Z" fill="#e09d62"/><path d="M-26 6L-122 -1V3L-26 22Z" fill="#b97a45"/><path d="M-108 -4L-126 -44H-112L-88 -5Z" fill="#c9634e"/><path d="M-126 -44H-121L-100 -4H-108Z" fill="#a83d31"/><path d="M-104 -2H-84V4H-104Z" fill="#b97a45"/>
    <circle cx="-120" cy="-12" r="19" fill="${WHITE}" opacity=".6"/><path d="M-131 -25L-109 1M-109 -23L-131 -1" stroke="#3a4043" stroke-width="4" stroke-linecap="round"/><circle cx="-120" cy="-12" r="4" fill="#dfe3e4"/>
    <path d="M-22 40L-26 58M28 40L32 58" stroke="#4b5458" stroke-width="5"/><path d="M-46 59H50Q60 59 64 50" stroke="#3a4043" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M-6 -46H4V-28H-6Z" fill="#5d676b"/><path d="M-30 -20L-20 -36H18L30 -20Z" fill="#b97a45"/>
    <path d="M-44 6C-44 -16 -32 -26 -12 -26H28C56 -26 72 -2 72 14C72 32 58 42 38 42H-14C-34 42 -44 26 -44 6Z" fill="#e09d62"/><path d="M-43 14C0 26 50 24 72 14C72 32 58 42 38 42H-14C-32 42 -42 30 -43 14Z" fill="#c9634e"/><path d="M-36 30C0 40 40 38 66 30C60 38 50 42 38 42H-14C-24 42 -31 38 -36 30Z" fill="#a83d31"/><path d="M-43 12C0 23 50 21 72 11V16C50 26 0 28 -42 17Z" fill="${WHITE}"/><path d="M-12 -26H28C38 -26 46 -23 52 -18C20 -22 -10 -22 -34 -17Q-26 -26 -12 -26Z" fill="#f2c08a"/>
    <path d="M22 -19Q52 -20 66 9Q46 15 22 16Z" fill="#34566b"/>${''}<rect x="-32" y="-14" width="21" height="24" rx="5" fill="#34566b"/><rect x="-6" y="-16" width="23" height="29" rx="4" fill="#34566b"/>`
    + bust(38, 15, 1.05, '#4f7fa8', '#5a4334', 1, '#f4f1e6') + bust(6, 13, 0.85, '#5f9f7f', '#6b4a35') + `<path d="M50 -13Q59 -6 63 8L56 10Q54 -4 45 -14Z" fill="#8fb6c8"/><path d="M20 -22V40M-9 -20V40" stroke="#a86a35" stroke-width="1.800"/>
    <ellipse cx="-1" cy="-48" rx="118" ry="17" fill="${WHITE}" opacity=".5"/><path d="M-119 -50L-1 -51V-45L-118 -43ZM117 -53L-1 -51V-45L118 -46Z" fill="#3a4043"/><path d="M-1 -51L-62 -62L-52 -64L3 -51ZM-4 -46L50 -33L62 -35L5 -48Z" fill="#6d777b"/><rect x="-11" y="-54" width="20" height="11" rx="4" fill="#87939a"/><rect x="-11" y="-54" width="20" height="4" rx="2" fill="#c9d0d3"/></g>
    <path d="M92 47Q168 28 238 45" stroke="#4f7fa8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M250 50l-15 4l4 -16z" fill="#4f7fa8"/>
    ${arrow(286, 116, 0, 34, '#e09d62', 11)}${tag(168, 22, 'おおきな はね', 200, 70)}${tag(62, 158, 'ちいさな はね', 48, 116)}${T(168, 257, 'まわる はねで とぶ', 14)}`);

  // ---------- ふね ----------
  {
    const con = (x, y, c, d) => `<path d="M${x} ${y}h27v13h-27z" fill="${c}"/><path d="M${x} ${y + 10}h27v3h-27z" fill="${d}"/><path d="M${x + 5} ${y + 2}v8M${x + 10} ${y + 2}v8M${x + 16} ${y + 2}v8M${x + 21} ${y + 2}v8" stroke="${d}" stroke-width="1.300"/>`;
    const C = [['#e09d62', '#b97a45'], ['#6a98bd', '#4a7598'], ['#5f9f7f', '#46805f'], ['#d15b4a', '#a83d31'], ['#e5b844', '#c0932f']];
    const fish = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-9 0Q0 -8 9 0L15 -5V5L9 0Q0 8 -9 0Z" fill="${c}"/>`;
    const wave = y => `M0 ${y}${'q8 -5 16 0t16 0'.repeat(10)}`;
    add('ship-basics', '320 250', 'うみに うかぶ おおきな かもつせん。みずの なかに ふなぞこの あかい ところが しずんで いる', `${bg(250, '#d9ebf0')}${cloud(196, 32, 0.9)}${cloud(290, 58, 0.7)}<path d="M214 128V108L236 96L262 110L286 100L320 114V128Z" fill="#a9cdb0"/>
      <rect y="126" width="320" height="124" fill="#5b9bb5"/><path d="M0 164H320V250H0Z" fill="#4887a3"/><path d="M0 200H320V250H0Z" fill="#39728e"/><path d="M0 228Q60 212 130 224T250 218T320 226V250H0Z" fill="#c4ae84"/><path d="M0 238Q90 226 180 236T320 234V250H0Z" fill="#a8926a"/>
      <path d="M30 226q-6 -9 0 -17q5 -8 0 -15M40 226q-5 -8 1 -15M290 224q6 -8 0 -16q-5 -7 1 -14" stroke="#5f9f7f" stroke-width="3.500" fill="none" stroke-linecap="round"/>${fish(82, 204, 0.9, '#e9b56a')}${fish(104, 212, 0.7, '#e9b56a')}${fish(250, 200, 0.9, '#a9cfe0')}
      <path d="M66 66V44M58 52H74" stroke="#87939a" stroke-width="3" stroke-linecap="round"/><path d="M42 78V58H58V78Z" fill="#d15b4a"/><path d="M52 78V58H58V78Z" fill="#a83d31"/><path d="M40 54H60V61H40Z" fill="#3a4043"/>
      <path d="M36 76H86V122H36Z" fill="${WHITE}"/><path d="M76 76H86V122H76Z" fill="#d3d6d3"/><path d="M30 66H92V79H30Z" fill="#f4f1e6"/><path d="M34 69H90V75H34Z" fill="#2c4757"/><path d="M46 69V75M58 69V75M70 69V75M81 69V75" stroke="${WHITE}" stroke-width="1.800"/><path d="M36 91H86M36 105H86" stroke="#d3d6d3" stroke-width="2"/><g fill="#6a98bd">${[42, 54, 66].map(x => `<rect x="${x}" y="83" width="6" height="5"/><rect x="${x}" y="96" width="6" height="5"/><rect x="${x}" y="110" width="6" height="5"/>`).join('')}</g>
      ${[0, 1, 2, 3, 4].map(i => con(98 + i * 29, 107, ...C[i])).join('')}${[0, 1, 2, 3].map(i => con(98 + i * 29, 93, ...C[(i + 2) % 5])).join('')}${[0, 1].map(i => con(98 + i * 29, 79, ...C[(i + 4) % 5])).join('')}
      <path d="M22 120H250L272 110H296Q292 140 284 160H290Q300 162 298 170Q296 176 284 176H44Q30 174 28 158Z" fill="#46617a"/><path d="M22 120H250L272 110H296L295 117H275L252 127H23Z" fill="#7f9ab0"/><path d="M28 154H286L284 160H290Q300 162 298 170Q296 176 284 176H44Q30 174 28 158Z" fill="#d15b4a"/><path d="M31 167H299Q297 176 284 176H44Q35 175 31 167Z" fill="#a83d31"/><path d="M28 151.500H287.500L286.500 155H28Z" fill="${WHITE}"/><path d="M278 124v9m-4 -3q4 7 8 0" stroke="#dfe9ee" stroke-width="2.200" fill="none" stroke-linecap="round"/>
      <path d="M12 154H22V178H12Z" fill="#34495c"/><ellipse cx="26" cy="160" rx="2.500" ry="6" fill="#e5b844"/><ellipse cx="26" cy="172" rx="2.500" ry="6" fill="#c0932f"/>
      <path d="${wave(140)}V250H0Z" fill="#8cc4d8" opacity=".14"/><path d="${wave(140)}" stroke="#eaf4f5" stroke-width="3" fill="none"/>
      ${tag(276, 86, 'かもつせん')}${tag(160, 200, 'ふなぞこ', 160, 168)}${T(160, 243, 'てつの ふねが、みずに うかぶ', 13)}`);
  }
})();
