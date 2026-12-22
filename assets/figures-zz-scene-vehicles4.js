// 説明図：のりもの その4（ナンバープレート・ミキサーしゃ・トラック・ひこうき・ヘリコプター）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, shadow, cloud, sun, tree, drop, person, add } = window.AHA_SCENE;
  const G = (x, y, s, b, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})">${b}</g>`;
  const road = (y, h, c = '#a9a194', d = '#d3cab9') => `<rect y="${y}" width="320" height="${h}" fill="${c}"/><rect y="${y}" width="320" height="4" fill="${d}"/>`;
  const wheel = (x, y, r = 20) => `<g transform="translate(${x} ${y}) scale(${r / 20})"><circle r="20" fill="#3a4043"/><path d="M14 -14A20 20 0 0 1 -14 14A24 24 0 0 0 14 -14Z" fill="#272b2e"/><circle r="12" fill="#c9d0d3"/><path d="M8.5 -8.5A12 12 0 0 1 -8.5 8.5A16 16 0 0 0 8.5 -8.5Z" fill="#9aa4a8"/><circle r="7.600" fill="none" stroke="#5d676b" stroke-width="3.600" stroke-dasharray="3.600 5.950"/><circle r="3.600" fill="#eef1f1"/></g>`;
  const bust = (x, y, s, top, hair = '#5a4334', d = 0, hat = '') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 0V-4Q-8 -10 0 -10T8 -4V0Z" fill="${top}"/><circle cy="-17" r="8" fill="#f3cfae"/><path d="M-8.300 -16C-9 -23 -5 -26.500 0 -26.500S9 -23 8.300 -16Q${6 + d * 4} -21 0 -21T-8.300 -16Z" fill="${hair}"/>${hat ? `<path d="M-8.500 -20Q-9 -28 0 -28T8.500 -20Z" fill="${hat}"/><path d="M${d < 0 ? -12 : -8.5} -20H${d > 0 ? 12 : 8.5}" stroke="#c9b98f" stroke-width="2" stroke-linecap="round"/>` : ''}<circle cx="${-2.8 + d * 2.6}" cy="-16" r="1" fill="${INK}"/><circle cx="${2.8 + d * 2.6}" cy="-16" r="1" fill="${INK}"/></g>`;
  // ヘルメットの ひと
  const worker = (x, y, s, top = '#e5b844', arm = '') => person(x, y, s, { top, bottom: '#4f6f8c', arm }) + `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 -34.500Q-9.500 -43 0 -43T9 -34.500Z" fill="#f4f1e6"/><path d="M3 -42.600Q9 -41 9 -34.500H5Q6 -39 3 -42.600Z" fill="#cfcabb"/><path d="M-10.500 -34.500H10.500" stroke="#dcd6c6" stroke-width="2.600" stroke-linecap="round"/></g>`;
  // だんボール
  const box = (x, y, w, h = w, c = '#d9ab76', d = '#b98a5a') => `<path d="M${x} ${y - h}h${w}v${h}h-${w}z" fill="${c}"/><path d="M${x + w * 0.8} ${y - h}h${w * 0.2}v${h}h-${w * 0.2}z" fill="${d}"/><path d="M${x + w * 0.36} ${y - h}h${w * 0.17}v${h * 0.4}h-${w * 0.17}z" fill="#f4e6c8"/>`;
  // ---- トラック（左むき。x 43〜280、じめん y 201） ----
  const cab = `<path d="M46 178V140L57 92Q60 82 70 82H102Q108 82 108 88V182H50Q46 182 46 178Z" fill="#4f7fa8"/><path d="M46 158H108V182H50Q46 182 46 178Z" fill="#3b6285"/><path d="M59 87Q62 82 70 82H102Q108 82 108 88V91H57Z" fill="#86aeca"/><path d="M54 138L63 96H98V138Z" fill="#2c4757"/>${bust(82, 138, 1.05, '#e09d62', '#5a4334', -1, '#5f9f7f')}<path d="M58 135L66 99H71L63 135Z" fill="#8fb6c8"/><path d="M52 141H102V178" stroke="#2f5270" stroke-width="2" fill="none"/><rect x="86" y="146" width="11" height="4" rx="2" fill="#a9c8dc"/><path d="M46 102h7v22h-7z" fill="#33383b"/><rect x="45" y="150" width="8" height="11" rx="2" fill="#fff3c0"/><path d="M43 170H62V184H47Q43 184 43 180Z" fill="#dfe3e4"/>`;
  const legs = `<rect x="150" y="170" width="46" height="15" rx="3" fill="#87939a"/><path d="M59 184V181A23 23 0 0 1 105 181V184Z" fill="#24282b"/>${wheel(82, 181)}<path d="M217 178A25 23 0 0 1 267 178Z" fill="#24282b"/>${wheel(242, 181)}`;
  const frame = '<path d="M60 162H276V178H60Z" fill="#3f474b"/><rect x="268" y="168" width="8" height="9" rx="1" fill="#d15b4a"/>';
  const van = '<path d="M112 58H276V166H112Z" fill="#eef1f0"/><path d="M112 58H276V68H112Z" fill="#fffdf8"/><path d="M112 146H276V166H112Z" fill="#c3ccd0"/><path d="M262 58H276V166H262Z" fill="#cdd5d7"/><path d="M130 72V142M147 72V142M164 72V142M181 72V142M198 72V142M215 72V142M232 72V142M249 72V142" stroke="#d3dadc" stroke-width="3"/><path d="M112 104H276V122H112Z" fill="#e09d62"/><path d="M262 104H276V122H262Z" fill="#b97a45"/>';
  const truck = (b = van) => frame + b + cab + legs;
  // ---- ミキサー車（左むき。x 45〜282、じめん y 205） ----
  const R = x => (x < -34 ? 22 + (x + 74) * 0.62 : x < 8 ? 47 : 47 - (x - 8) * 0.42);
  // v=-1 は、はんたいがわ（右むき）から みた らせん
  const fin = (x, w, c, v = 1) => { const a = x, b = x + w, k = 26; return `<path d="M${a} ${(-v * R(a)).toFixed(1)}Q${a + 34} 0 ${a + k} ${(v * R(a + k)).toFixed(1)}L${b + k} ${(v * R(b + k)).toFixed(1)}Q${b + 34} 0 ${b} ${(-v * R(b)).toFixed(1)}Z" fill="${c}"/>`; };
  const mixer = (drum = '', v = 1) => `<path d="M100 160H272V176H100Z" fill="#4b5458"/><path d="M100 160H272V165H100Z" fill="#6d777b"/><path d="M106 162V124L118 118V162ZM214 162L232 92H246L240 162Z" fill="#6d777b"/>
    <g transform="translate(180 114) rotate(-13)"><path d="M-74 -22L-34 -47H8L60 -25V25L8 47H-34L-74 22Z" fill="#f4f1e6"/>${drum || `${[-68, -30, 8].map(x => fin(x, 13, '#e09d62', v)).join('')}<path d="M-74 10L-34 28H8L60 12V25L8 47H-34L-74 22Z" fill="#5a4a3a" opacity=".16"/>`}<path d="M-60 -24L-32 -40H6L44 -25" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/><path d="M-74 -22V22H-79V-16Z" fill="#6d777b"/><rect x="58" y="-27" width="8" height="54" rx="2" fill="#aab5b9"/></g>
    <path d="M236 62H276L264 92H246Z" fill="#e5b844"/><path d="M260 62H276L264 92H256Z" fill="#c99a35"/><path d="M233 58H279V65H233Z" fill="#f2cf6b"/><path d="M246 112L262 108L280 150L268 154Z" fill="#aab5b9"/><path d="M256 110L262 108L280 150L274 152Z" fill="#87939a"/>
    <path d="M46 178V142L56 104Q58 96 66 96H96Q102 96 102 102V182H50Q46 182 46 178Z" fill="#6a98bd"/><path d="M46 158H102V182H50Q46 182 46 178Z" fill="#4a7598"/><path d="M58 98Q60 96 66 96H96Q102 96 102 102V104H56Z" fill="#a9c8dc"/><path d="M55 138L62 110H92V138Z" fill="#34566b"/>${bust(78, 138, 0.88, '#e5b844', '#5a4334', -1, '#f4f1e6')}<path d="M58 135L64 113H70L62 135Z" fill="#8fb6c8"/>
    <path d="M52 140H96V176" stroke="#3b6285" stroke-width="2" fill="none"/><path d="M48 114h6v18h-6z" fill="#3a4043"/><rect x="45" y="150" width="7" height="10" rx="2" fill="#fff3c0"/><path d="M43 170H62V184H46Q43 184 43 180Z" fill="#4b5458"/><rect x="120" y="168" width="40" height="17" rx="3" fill="#87939a"/><path d="M57 184V181A23 23 0 0 1 103 181V184Z" fill="#24282b"/>${wheel(80, 181)}${wheel(194, 181)}${wheel(238, 181)}`;
  // つつの まわる むき（うしろから みて ひだりまわり＝てまえは したむき）
  const spin = `<path d="M197 62C217 80 223 114 214 138" stroke="${WHITE}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M197 62C217 80 223 114 214 138" stroke="#4f9a74" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M209 151l-5 -16l18 5z" fill="#4f9a74" stroke="${WHITE}" stroke-width="1.500"/>`;
  const spinUp = `<path d="M206 86C218 104 222 128 214 150" stroke="${WHITE}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M206 86C218 104 222 128 214 150" stroke="#4f9a74" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M197 73l-1 17l16 -7z" fill="#4f9a74" stroke="${WHITE}" stroke-width="1.500"/>`;
  // なまコンこうじょう。(x, y) は あしもとの まんなか
  const plant = (x, y, s) => G(x, y, s, `<path d="M-44 0V-70M44 0V-70M-18 0V-70M18 0V-70" stroke="#87939a" stroke-width="5"/><path d="M-48 -120H48V-66H-48Z" fill="#dfe3e4"/><path d="M26 -120H48V-66H26Z" fill="#aab5b9"/><path d="M-48 -120H48V-112H-48Z" fill="#6a98bd"/><path d="M-36 -104h14v12h-14zM-14 -104h14v12h-14z" fill="#4a7088"/><path d="M-20 -66H20L9 -48H-9Z" fill="#6d777b"/><path d="M6 -66H20L9 -48H3Z" fill="#4b5458"/><path d="M52 -8V-136H78V-8Z" fill="#eef1f0"/><path d="M69 -8V-136H78V-8Z" fill="#b7c2c6"/><path d="M52 -136L60 -150H70L78 -136Z" fill="#c9d0d3"/><path d="M52 -100H78V-92H52Z" fill="#6a98bd"/><path d="M54 -8V0M76 -8V0" stroke="#87939a" stroke-width="4"/><path d="M-96 -6L-46 -108" stroke="#5d676b" stroke-width="8"/><path d="M-96 -9L-46 -111" stroke="#c9a27c" stroke-width="3"/><path d="M-122 0Q-104 -26 -84 0Z" fill="#c9a27c"/><path d="M-100 0Q-96 -14 -101 -13Q-92 -14 -84 0Z" fill="#a98a63"/>`);
  // たてかけの ビル
  const site = (x, y, n) => Array.from({ length: n }, (_, i) => `<path d="M${x} ${y - (i + 1) * 18}h52v3h-52z" fill="#b98f5f"/><path d="M${x + 5} ${y - i * 18}v-15M${x + 26} ${y - i * 18}v-15M${x + 47} ${y - i * 18}v-15" stroke="#c9a27c" stroke-width="3"/>`).join('');

  // ---------- ナンバープレートの いろ ----------
  {
    const rear = (x, y, w, h, c, d, l, p, t, m = '') => `${shadow(x, y + 1, w / 2 + 8, 5, 0.25)}<path d="M${x - w / 2 + 4} ${y - 14}h17v14h-17zM${x + w / 2 - 21} ${y - 14}h17v14h-17z" fill="#2f3437"/>
      <path d="M${x - w / 2 + 8} ${y - h + 34}L${x - w / 2 + 15} ${y - h + 6}Q${x - w / 2 + 17} ${y - h} ${x - w / 2 + 24} ${y - h}H${x + w / 2 - 24}Q${x + w / 2 - 17} ${y - h} ${x + w / 2 - 15} ${y - h + 6}L${x + w / 2 - 8} ${y - h + 34}Z" fill="${c}"/><path d="M${x - w / 2 + 16} ${y - h + 3.5}Q${x} ${y - h - 2} ${x + w / 2 - 16} ${y - h + 3.5}" stroke="${l}" stroke-width="3" fill="none"/>
      <path d="M${x - w / 2 + 15} ${y - h + 31}L${x - w / 2 + 21} ${y - h + 8}H${x + w / 2 - 21}L${x + w / 2 - 15} ${y - h + 31}Z" fill="#34566b"/>${m}<path d="M${x - w / 2 + 18} ${y - h + 31}L${x - w / 2 + 24} ${y - h + 8}h9l-7 23Z" fill="#7ba7bd" opacity=".8"/>
      <rect x="${x - w / 2}" y="${y - h + 31}" width="${w}" height="${h - 38}" rx="8" fill="${c}"/><path d="M${x - w / 2 + 6} ${y - h + 33}H${x + w / 2 - 6}" stroke="${l}" stroke-width="3" stroke-linecap="round"/><path d="M${x - w / 2} ${y - 21}H${x + w / 2}V${y - 13}Q${x + w / 2} ${y - 7} ${x + w / 2 - 7} ${y - 7}H${x - w / 2 + 7}Q${x - w / 2} ${y - 7} ${x - w / 2} ${y - 13}Z" fill="${d}"/>
      <path d="M${x - w / 2} ${y - h + 38}h9v15h-9zM${x + w / 2 - 9} ${y - h + 38}h9v15h-9z" fill="#d15b4a"/><path d="M${x - w / 2} ${y - h + 48}h9v5h-9zM${x + w / 2 - 9} ${y - h + 48}h9v5h-9z" fill="#f0b27a"/>
      <rect x="${x - 33}" y="${y - h + 37}" width="66" height="32" rx="4" fill="#2a2924" opacity=".2"/><rect x="${x - 33}" y="${y - h + 35}" width="66" height="32" rx="4" fill="${p}"/><rect x="${x - 31}" y="${y - h + 37}" width="62" height="28" rx="3" fill="none" stroke="${t}" stroke-width="1" opacity=".45"/>${T(x, y - h + 57, '12-34', 18, t, 'middle', 700)}`;
    const house = (x, y, c) => `<path d="M${x - 62} ${y}V${y - 52}H${x + 62}V${y}Z" fill="#f8efdc"/><path d="M${x + 44} ${y}V${y - 52}H${x + 62}V${y}Z" fill="#e0cba8"/><path d="M${x - 74} ${y - 50}L${x - 48} ${y - 84}H${x + 48}L${x + 74} ${y - 50}Z" fill="${c}"/><path d="M${x + 48} ${y - 84}L${x + 74} ${y - 50}H${x + 60}L${x + 38} ${y - 84}Z" fill="#2a2924" opacity=".14"/><path d="M${x - 56} ${y - 42}h14v18h-14z" fill="#a9cfe0"/>`;
    const shop = (x, y, c) => `<path d="M${x - 66} ${y}V${y - 86}H${x + 66}V${y}Z" fill="#dfe3e4"/><path d="M${x + 48} ${y}V${y - 86}H${x + 66}V${y}Z" fill="#b7c2c6"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${x - 58 + i * 21} ${y - 78}h13v12h-13z" fill="#8fb6c8"/>`).join('')}${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${x - 66 + i * 22} ${y - 56}h22v9q-11 9 -22 0z" fill="${i % 2 ? WHITE : c}"/>`).join('')}`;
    const park = (y, c) => `<rect y="${y}" width="320" height="52" fill="#8f949a"/><rect y="${y}" width="320" height="4" fill="#c9c6bd"/><path d="M8 ${y + 8}L2 ${y + 34}M160 ${y + 8}V${y + 34}M312 ${y + 8}L318 ${y + 34}" stroke="${WHITE}" stroke-width="3"/>`;
    add('car-number-plate-colors', '320 292', 'ナンバープレートのいろは、しろとみどりがふつうのくるま、きいろとくろがけいじどうしゃ', `<rect width="320" height="146" fill="#cfe5ea"/><rect y="146" width="320" height="146" fill="#f3dfc4"/>
      ${house(80, 96, '#c9634e')}${shop(240, 96, '#6a98bd')}${park(94)}${house(80, 242, '#5f8f7a')}${shop(240, 242, '#e09d62')}${park(240)}
      ${rear(80, 114, 118, 84, '#6a98bd', '#4a7598', '#a9c8dc', '#ffffff', '#1f7a3a')}
      ${rear(240, 114, 118, 84, '#e0a24f', '#b97a35', '#f4c98a', '#1f7a3a', '#ffffff', bust(240, 61, 0.72, '#4f6f8c', '#3f3a36'))}<path d="M228 30l3 -10h18l3 10z" fill="#fff3c0"/><path d="M228 30l1 -3h22l1 3z" fill="#d15b4a"/>
      ${rear(80, 260, 94, 88, '#8fc0a5', '#5f9f7f', '#c4e2d0', '#f2c230', '#1d2a2f')}
      ${rear(240, 260, 94, 92, '#f4f1e6', '#cfcabb', WHITE, '#1d2a2f', '#f2c230', box(218, 199, 16, 13) + box(238, 199, 20, 17, '#e3bd8c', '#c39a69'))}
      ${tag(80, 131, 'しろ：ふつう・いえ')}${tag(240, 131, 'みどり：ふつう・しごと')}${tag(80, 278, 'きいろ：けい・いえ')}${tag(240, 278, 'くろ：けい・しごと')}`);
  }

  // ---------- ミキサー車は なぜ まわる ----------
  {
    const bl = x => `<path d="M${x + 17} ${(-R(x + 17) + 5).toFixed(1)}Q${x + 2} 0 ${x - 9} ${(R(x - 9) - 9).toFixed(1)}" stroke="#e09d62" stroke-width="6.500" fill="none"/><path d="M${x + 19.5} ${(-R(x + 17) + 6).toFixed(1)}Q${x + 5} 0 ${x - 6.5} ${(R(x - 9) - 9).toFixed(1)}" stroke="#b97a45" stroke-width="2.500" fill="none"/>`;
    const cut = `<path d="M-68 -19L-32 -41H6L54 -21V21L6 41H-32L-68 19Z" fill="#6f6257"/><path d="M-68 -19L-32 -41H6L54 -21V-12L6 -30H-32L-68 -10Z" fill="#574b42"/>${[-50, -28, -6, 16, 36].map(bl).join('')}
      <path d="M-68 -3.500L52 23L6 41H-32L-68 19Z" fill="#a7a9a6"/><path d="M-68 -3.500L52 23L46 25L-68 1Z" fill="#cdcfcb"/>${[[-54, 6], [-42, 18], [-28, 12], [-20, 28], [-2, 33], [8, 25], [24, 27], [-34, 30], [-60, 14]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="3.400" ry="2.200" fill="${i % 2 ? '#7d807e' : '#8a7a69'}"/>`).join('')}<path d="M10 27L-40 15" stroke="${WHITE}" stroke-width="5.500" stroke-linecap="round"/><path d="M-50 12.500L-36 7L-39 24Z" fill="${WHITE}"/>`;
    add('mixer-drum', '320 266', 'ミキサーしゃは なぜ まわって いるの？ はこぶ とき', `${bg(266, '#d8e8e6')}${cloud(126, 30, 0.6)}<path d="M0 206V128H34V206ZM250 206V104H296V206ZM296 206V140H320V206Z" fill="#bccfd0"/><path d="M8 138h7v8h-7zM20 138h7v8h-7zM260 116h9v9h-9zM277 116h9v9h-9zM304 152h8v8h-8z" fill="#dcebee"/><path d="M0 206V188Q80 170 160 184T320 178V206Z" fill="#a9c79a"/>
      ${road(202, 64, '#a39c90', '#cdc3b0')}<path d="M18 204V46M18 50H36" stroke="#87939a" stroke-width="5" fill="none"/><rect x="32" y="38" width="66" height="25" rx="12" fill="#5d676b"/><circle cx="45" cy="50.500" r="8" fill="#3f5f5c"/><circle cx="65" cy="50.500" r="8" fill="#6b5d3c"/><circle cx="85" cy="50.500" r="11" fill="#e2604c" opacity=".35"/><circle cx="85" cy="50.500" r="8" fill="#e2604c"/>
      ${shadow(162, 230, 150, 8, 0.25)}${G(-50, -28, 1.28, mixer(cut) + spin)}
      ${tag(196, 22, 'らせんの はね', 176, 86)}${tag(128, 216, 'なまコン', 146, 157)}${T(160, 255, 'はこぶ あいだ、ゆっくり まわって いる', 13)}`);
  }

  // ---------- なまコンを はこぶまで ----------
  {
    const cap = (x, y, n, s) => num(x + 18, y, n) + T(x + 34, y + 4.6, s, 13, '', 'start');
    const cone = (x, y, s) => G(x, y, s, `<path d="M-9 -44H9L19 0H-19Z" fill="#b7c2c6"/><path d="M3 -44H9L19 0H8Z" fill="#87939a"/><path d="M-9 -44H9L10 -40H-10Z" fill="#dfe3e4"/><path d="M-15 -14q-8 -2 -8 -8M15 -14q8 -2 8 -8" stroke="#6d777b" stroke-width="3" fill="none"/>`);
    add('mixer-truck-making', '320 330', 'なまコンは こうじょうで ねって、ミキサーしゃで はこび、げんばで たしかめて から ながしこむ', `
      <rect width="160" height="165" fill="#cfe5ea"/><rect x="160" width="160" height="165" fill="#e6edda"/><rect y="165" width="160" height="165" fill="#f6e3c8"/><rect x="160" y="165" width="160" height="165" fill="#dfe6ec"/>
      <path d="M0 118H160V165H0Z" fill="#c4b594"/>${cloud(34, 26, 0.6)}${plant(98, 122, 0.72)}${shadow(98, 125, 50, 4, 0.2)}<path d="M86 88h7l-1 12h-5z" fill="#8a8f8d" transform="translate(9 0)"/>${G(43, 58, 0.33, mixer())}
      <path d="M160 88Q200 72 240 84T320 78V118H160Z" fill="#a9c79a"/>${cloud(254, 24, 0.7)}${sun(190, 30, 11)}<rect x="160" y="112" width="160" height="53" fill="#a39c90"/><rect x="160" y="112" width="160" height="4" fill="#cdc3b0"/>${shadow(238, 126, 68, 5, 0.25)}${G(154, 8, 0.575, mixer() + spin)}${arrow(168, 100, -90, 12, '#e09d62', 6)}
      <path d="M0 262H160V330H0Z" fill="#d0b186"/>${site(-8, 262, 3)}${worker(48, 290, 1.4, '#e5b844', '<path d="M-6 -21.500L-9 -13.500M6 -21.500L15 -17" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-9.300" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="17" cy="-16.500" r="1.800" fill="#f3cfae"/>')}<path d="M74 287H152L158 296H68Z" fill="#87939a"/><path d="M68 296H158V299H68Z" fill="#5d676b"/>${cone(94, 291, 1)}<path d="M112 291Q116 268 123 262Q130 257 137 262Q144 270 149 291Z" fill="#a7a9a6"/><path d="M134 260Q144 268 149 291H138Q140 272 134 260Z" fill="#87898a"/><path d="M121 252V291" stroke="#fff3c0" stroke-width="3"/><path d="M119.500 258h4M119.500 266h4M119.500 274h4M119.500 282h4" stroke="${INK}" stroke-width="1"/><path d="M121 252H132" stroke="#c9634e" stroke-width="2"/>
      <path d="M160 262H320V330H160Z" fill="#c4b594"/>${shadow(228, 283, 58, 4, 0.2)}${G(147, 180, 0.5, mixer())}<path d="M280 247L303 262L300 267L277 254Z" fill="#aab5b9"/><path d="M286 252Q302 260 303 277H309Q309 259 291 249Z" fill="#a7a9a6"/><path d="M276 274H320V300H276Z" fill="#c98a4f"/><path d="M281 278H320V296H281Z" fill="#8a8f8d"/><path d="M281 278H320V284H281Z" fill="#b9bbb7"/><path d="M276 296H320V300H276Z" fill="#a9744e"/>
      <path d="M160 0V330M0 165H320" stroke="#fffdf8" stroke-width="5"/>
      ${cap(0, 148, 1, 'こうじょうで ねる')}${cap(160, 148, 2, 'はこぶ')}${cap(0, 313, 3, 'たしかめる')}${cap(160, 313, 4, 'ながしこむ')}`);
  }

  // ---------- とけいと きょうそう ----------
  {
    const c = [130, 66], h = (d, l) => `L${(c[0] + Math.sin(d * Math.PI / 180) * l).toFixed(1)} ${(c[1] - Math.cos(d * Math.PI / 180) * l).toFixed(1)}`;
    add('mixer-truck-time', '320 286', 'ミキサーしゃは とけいと きょうそう。ねりはじめから 1.5じかん いないに げんばへ', `${bg(286, '#cfe5ea')}${cloud(36, 40, 0.7)}${cloud(214, 24, 0.7)}<path d="M0 206V180Q80 158 160 172T320 164V206Z" fill="#a9c79a"/>
      ${plant(46, 206, 0.56)}${site(266, 206, 5)}<path d="M284 206V84M276 92H318M284 80L312 92M284 80L272 92" stroke="#e5b844" stroke-width="3" fill="none"/>
      ${road(204, 82, '#a39c90', '#cdc3b0')}${shadow(166, 226, 76, 6, 0.25)}${G(270, 98, 0.62, mixer('', -1) + spinUp, -1)}${arrow(270, 218, 90, 18, '#e09d62', 7)}
      <circle cx="132" cy="69" r="45" fill="#2a2924" opacity=".14"/><circle cx="130" cy="66" r="45" fill="#4a7598"/><circle cx="130" cy="66" r="38" fill="${WHITE}"/><path d="M130 66V30A36 36 0 0 1 155.500 91.500Z" fill="#f3c08f"/>
      ${Array.from({ length: 12 }, (_, i) => `<path transform="rotate(${i * 30} 130 66)" d="M130 31v${i % 3 ? 4 : 7}" stroke="#6d777b" stroke-width="2.400"/>`).join('')}
      <path d="M130 66${h(180, 29)}" stroke="${INK}" stroke-width="3.400" stroke-linecap="round"/><path d="M130 66${h(45, 20)}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="130" cy="66" r="4" fill="#c9634e"/>
      ${tag(248, 58, '1.5じかん いない')}${tag(52, 246, 'ねりはじめ')}${tag(286, 246, 'げんば')}${T(160, 274, 'とけいと きょうそう', 14)}`);
  }

  // ---------- ミキサー車の れきし ----------
  {
    add('mixer-truck-history', '320 340', 'げんばで ねって いちりんしゃで はこんだ むかしから、まわしながら はこぶ ミキサーしゃへ', `
      ${bg(170, '#f3dfc0')}<path d="M0 112Q60 84 130 100T320 90V170H0Z" fill="#dcc296"/><path d="M0 122H320V172H0Z" fill="#c9a87a"/>
      ${site(262, 122, 4)}
      <path d="M22 134L36 104H62L76 134" stroke="#8a6449" stroke-width="5" fill="none"/><path d="M24 74L52 62L80 80L74 108L44 114L24 98Z" fill="#87939a"/><path d="M24 98L74 98L74 108L44 114Z" fill="#6d777b"/><path d="M24 74L52 62L60 67L32 80Z" fill="#aab5b9"/><ellipse cx="77" cy="92" rx="7" ry="15" transform="rotate(12 77 92)" fill="#4b5458"/><path d="M74 100Q90 106 92 130H100Q100 98 80 90Z" fill="#a7a9a6"/><circle cx="34" cy="136" r="9" fill="#6b4a35"/><circle cx="34" cy="136" r="3" fill="#c9a27c"/><circle cx="66" cy="136" r="9" fill="#6b4a35"/><circle cx="66" cy="136" r="3" fill="#c9a27c"/>
      <path d="M84 146Q92 124 104 128Q118 130 124 146Z" fill="#a7a9a6"/><path d="M106 128Q118 131 124 146H112Q114 136 106 128Z" fill="#87898a"/>
      ${person(142, 150, 1.25, { top: '#c98a4f', bottom: '#6b5a4c', hair: '#4a3a30', arm: '<path d="M-6 -21.500L-12 -16M6 -21.500L-6 -14" stroke="#c98a4f" stroke-width="3.600" stroke-linecap="round"/>' })}<path d="M146 120L112 140" stroke="#a9744e" stroke-width="3.500" stroke-linecap="round"/><path d="M118 132L104 137Q100 144 108 146L122 140Z" fill="#6d777b"/>
      ${shadow(218, 153, 48, 4, 0.2)}${person(188, 152, 1.25, { top: '#6a98bd', bottom: '#6b5a4c', hair: '#4a3a30', arm: '<path d="M-5 -21L5 -14.500M6 -21.500L12 -15" stroke="#5a88ad" stroke-width="3.600" stroke-linecap="round"/><circle cx="13" cy="-14" r="1.900" fill="#f3cfae"/>' })}
      <path d="M200 133L222 138L246 150M222 138L216 152" stroke="#8a6449" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M212 120H254L244 141H220Z" fill="#4f9a74"/><path d="M243 120H254L244 141H236Z" fill="#3d7d5d"/><path d="M212 121Q232 104 254 121Z" fill="#a7a9a6"/><circle cx="249" cy="146" r="8" fill="#3a4043"/><circle cx="249" cy="146" r="3.500" fill="#c9d0d3"/>${arrow(292, 146, 90, 16, '#c9634e', 7)}
      <g transform="translate(0 170)">${bg(170, '#cbe3ec')}${cloud(34, 58, 0.6)}<path d="M0 124V106H26V88H52V72H78V124ZM246 124V60H276V84H300V68H320V124Z" fill="#b3cbd4"/><path d="M0 124V112Q80 100 160 110T320 104V124Z" fill="#a9c79a"/>${road(120, 50, '#a39c90', '#cdc3b0')}${shadow(164, 142, 88, 6, 0.25)}${G(286, -4, 0.71, mixer('', -1) + spinUp, -1)}${arrow(292, 142, 90, 16, '#c9634e', 7)}</g>
      <path d="M0 170H320" stroke="${WHITE}" stroke-width="5"/>
      ${tag(36, 20, 'むかし', null, null, 14)}${tag(150, 24, 'げんばで ねる', 66, 78)}${tag(232, 58, 'いちりんしゃ', 228, 124)}
      ${tag(30, 190, 'いま', null, null, 14)}${tag(272, 192, 'ミキサーしゃ', 190, 232)}${T(160, 332, 'まわしながら はこぶ', 13)}`);
  }

  // ---------- ミキサーの ことば ----------
  {
    const board = (x, w, h = 104) => `<path d="M${x + w * 0.25} ${h + 12}V${h + 38}M${x + w * 0.75} ${h + 12}V${h + 38}" stroke="#a9744e" stroke-width="5"/><rect x="${x + 2}" y="17" width="${w}" height="${h}" rx="9" fill="#2a2924" opacity=".14"/><rect x="${x}" y="14" width="${w}" height="${h}" rx="9" fill="#c98a4f"/><rect x="${x + 4}" y="18" width="${w - 8}" height="${h - 8}" rx="6" fill="#fbf4e4"/>`;
    add('mixer-truck-words', '320 292', 'ミキサーは えいごの ミックス（まぜる）に「〜する もの」を つけた ことば', `${bg(292, '#cfe5ea')}<path d="M0 156V136Q80 118 160 132T320 126V156Z" fill="#a9c79a"/><path d="M0 146H320V292H0Z" fill="#c9b48d"/>
      ${board(12, 124)}${board(184, 124)}
      <path d="M46 72H102Q100 94 74 94T46 72Z" fill="#6a98bd"/><path d="M80 72H102Q100 94 74 94Q88 90 80 72Z" fill="#4a7598"/><ellipse cx="74" cy="72" rx="28" ry="7" fill="#a9c8dc"/><ellipse cx="74" cy="72.500" rx="23" ry="5" fill="#f4e0a8"/><path d="M60 73Q68 68 80 70T86 74" stroke="#d9b45f" stroke-width="2" fill="none"/><path d="M79 73L93 50" stroke="#a9744e" stroke-width="4.500" stroke-linecap="round"/><path d="M54 56A24 9 0 0 1 80 50" stroke="#e09d62" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M50 64l-1 -12l11 5z" fill="#e09d62"/>
      ${T(74, 42, 'ミックス', 17, '', 'middle', 700)}${T(74, 110, 'まぜる', 13)}
      ${T(246, 42, 'アー', 17, '', 'middle', 700)}${T(246, 110, '〜する もの', 13)}
      <g transform="translate(246 71)">${Array.from({ length: 8 }, (_, i) => `<rect transform="rotate(${i * 45})" x="-4.500" y="-22" width="9" height="10" rx="1.500" fill="#87939a"/>`).join('')}<circle r="16.500" fill="#aab5b9"/><path d="M11.700 -11.700A16.500 16.500 0 0 1 -11.700 11.700Z" fill="#87939a"/><circle r="6.500" fill="#fbf4e4"/></g>
      <circle cx="160" cy="68" r="15" fill="#e09d62"/><path d="M160 60V76M152 68H168" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="30" cy="196" r="15" fill="#e09d62"/><path d="M22 192H38M22 200H38" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/>
      ${shadow(150, 256, 92, 6, 0.22)}${G(28, 110, 0.71, mixer() + spin)}
      ${T(272, 192, 'ミキサー', 17, '', 'middle', 700)}${T(180, 281, '「まぜる もの」', 15)}`);
  }

  // ---------- ウイングしゃ ----------
  {
    const load = `<path d="M112 58H276V166H112Z" fill="#c3ccd0"/><path d="M117 58H270V160H117Z" fill="#7d6f60"/><path d="M117 58H270V72H117Z" fill="#665a4e"/><path d="M264 58H276V166H264Z" fill="#aab5b9"/>${[122, 157, 192, 227].map((x, i) => box(x, 158, 32, 30, i % 2 ? '#e3bd8c' : '#d9ab76', i % 2 ? '#c39a69' : '#b98a5a') + box(x + 1, 128, 30, 28, i % 2 ? '#d9ab76' : '#e3bd8c', i % 2 ? '#b98a5a' : '#c39a69')).join('')}<path d="M112 158H276V166H112Z" fill="#aab5b9"/><path d="M114 166H274V184H114Z" fill="#dfe3e4"/><path d="M114 180H274V184H114Z" fill="#aab5b9"/><path d="M146 168V182M178 168V182M210 168V182M242 168V182" stroke="#c3ccd0" stroke-width="2"/>`;
    const wing = '<path d="M112 58L100 12H264L276 58Z" fill="#eef1f0"/><path d="M112 58L110 50H274L276 58Z" fill="#aab5b9"/><path d="M100 12H264L265.500 18H101.500Z" fill="#fffdf8"/><path d="M127 20L134 48M152 20L159 48M177 20L184 48M202 20L209 48M227 20L234 48M252 20L259 48" stroke="#cdd5d7" stroke-width="3"/><path d="M122 58L117 74M266 58L261 74" stroke="#5d676b" stroke-width="3"/>';
    add('truck-body', '320 276', 'よこの かべが とりの はねの ように ひらいた ウイングしゃ', `${bg(276, '#f3dfc8')}<path d="M0 34H64V196H0ZM0 34H320V16H0Z" fill="#e6cdb0"/><path d="M0 60H70V196H0Z" fill="#dcbf9d"/><path d="M8 90H58V196H8Z" fill="#87939a"/><path d="M8 104H58M8 118H58M8 132H58M8 146H58M8 160H58M8 174H58" stroke="#aab5b9" stroke-width="2.500"/><path d="M0 0H320V20H0Z" fill="#c9634e"/><path d="M0 16H320V22H0Z" fill="#a83d31"/>
      ${road(190, 86, '#a9a194', '#d3cab9')}${shadow(182, 224, 124, 8, 0.24)}${G(14, 22, 1, frame + load + cab + legs + wing)}
      ${arrow(302, 40, 0, 32, '#e09d62', 9)}
      <path d="M8 260H62V264H8ZM12 264H18V269H12ZM52 264H58V269H52Z" fill="#a9744e"/>${box(10, 260, 25, 24)}${box(36, 260, 24, 24, '#e3bd8c', '#c39a69')}
      ${worker(80, 270, 1)}
      ${tag(208, 254, 'とりの はねの ように ひらく')}${tag(44, 40, 'よこの かべ', 122, 52)}`);
  }

  // ---------- まがる トラック（うえから みた ひだりカーブ） ----------
  {
    // まえの タイヤの まんなかが とおる みちから、うしろの タイヤの みちを けいさんする
    const L = 62, H = 14, path = [];
    for (let y = 300; y > 197; y -= 2) path.push([184, y]);
    for (let a = 0; a < 90; a += 1.5) path.push([106 + 78 * Math.cos(a * Math.PI / 180), 197 - 78 * Math.sin(a * Math.PI / 180)]);
    for (let x = 106; x > -90; x -= 2) path.push([x, 119]);
    let rx = 184, ry = 300 + L; const f = [], b = [], pose = [];
    for (const [x, y] of path) { const d = Math.hypot(rx - x, ry - y); rx = x + (rx - x) * L / d; ry = y + (ry - y) * L / d; const ux = (x - rx) / L, uy = (y - ry) / L; f.push([x + uy * H, y - ux * H]); b.push([rx + uy * H, ry - ux * H]); pose.push([x, y, Math.atan2(ux, -uy) * 180 / Math.PI]); }
    const line = p => 'M' + p.filter((_, i) => i % 5 === 0 || i === p.length - 1).map(q => q.map(v => v.toFixed(1)).join(' ')).join('L');
    // まえむきが うえ。まえの タイヤの まんなかが (0,0)
    const top = '<path d="M-19 -7h6v14h-6zM13 -7h6v14h-6zM-19 54h6v16h-6zM13 54h6v16h-6z" fill="#2f3437"/><rect x="-18" y="13" width="36" height="72" rx="2" fill="#eef1f0"/><path d="M10 13h8v72h-8z" fill="#c3ccd0"/><path d="M-12 20V78M-4 20V78M4 20V78" stroke="#d3dadc" stroke-width="2"/><rect x="-17" y="-18" width="34" height="29" rx="6" fill="#4f7fa8"/><path d="M9 -18Q17 -18 17 -12V5Q17 11 9 11Z" fill="#3b6285"/><path d="M-13 -13Q0 -18 13 -13L11 -5H-11Z" fill="#2c4757"/><path d="M-13 -13L-6 -15L-8 -5H-11Z" fill="#8fb6c8"/><path d="M-17 -9h-6v5h6zM17 -9h6v5h-6z" fill="#33383b"/>';
    const at = (i, o) => `<g transform="translate(${pose[i][0].toFixed(1)} ${pose[i][1].toFixed(1)}) rotate(${pose[i][2].toFixed(1)})" opacity="${o}">${top}</g>`;
    const kid = (x, y, c, h) => `<ellipse cx="${x + 1}" cy="${y + 2}" rx="12" ry="7.500" fill="#2a2924" opacity=".16"/><ellipse cx="${x}" cy="${y}" rx="11.500" ry="6.500" fill="${c}"/><circle cx="${x}" cy="${y - 1}" r="7" fill="${h}"/><circle cx="${x - 2}" cy="${y - 3}" r="3" fill="${WHITE}" opacity=".16"/>`;
    add('truck-turn', '320 300', 'まがる とき、うしろの タイヤは まえの タイヤより うちがわを とおる', `${bg(300, '#99958d')}
      <path d="M0 0H320V26H0Z" fill="#dccfb6"/><path d="M0 22H320V28H0Z" fill="#f1e9d8"/><path d="M314 26H320V300H314Z" fill="#dccfb6"/><path d="M0 160H94Q122 160 122 188V300H0Z" fill="#f1e9d8"/><path d="M0 166H92Q116 166 116 190V300H0Z" fill="#dccfb6"/><path d="M0 184H80Q98 184 98 202V300H0Z" fill="#a9c79a"/><path d="M0 184H80Q98 184 98 202V206Q96 192 80 192H0Z" fill="#8fb583"/>
      <path d="M0 94H96" stroke="${WHITE}" stroke-width="3.500" stroke-dasharray="16 11"/><path d="M220 300V186" stroke="${WHITE}" stroke-width="3.500" stroke-dasharray="16 11"/>
      ${tree(24, 292, 1.1)}${kid(58, 236, '#e5b844', '#5a4334')}${kid(78, 252, '#6a98bd', '#3f3a36')}
      ${at(146, 0.4)}
      <path d="${line(f)}" stroke="${WHITE}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".75"/><path d="${line(b)}" stroke="${WHITE}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".75"/>
      <path d="${line(f)}" stroke="#3f7fb5" stroke-width="4.200" stroke-dasharray="9 5" fill="none"/><path d="${line(b)}" stroke="#d1503c" stroke-width="4.200" fill="none"/>
      ${at(30, 1)}
      ${tag(238, 74, 'まえの タイヤ', ...f[72].map(v => +v.toFixed(1)))}${tag(60, 200, 'うしろの タイヤ', ...b[98].map(v => +v.toFixed(1)))}`);
  }

  // ---------- すぐには とまれない ----------
  {
    const load = `<path d="M110 150H276V166H110Z" fill="#c9a27c"/><path d="M110 150H276V155H110Z" fill="#e0b57f"/><path d="M108 96H114V166H108ZM272 128H277V166H272Z" fill="#87939a"/>${[0, 1, 2].map(j => [0, 1, 2, 3].map(i => box(117 + i * 38, 150 - j * 31, 37, 30, (i + j) % 2 ? '#e3bd8c' : '#d9ab76', (i + j) % 2 ? '#c39a69' : '#b98a5a')).join('')).join('')}<path d="M154 57V150M230 57V150" stroke="#c9634e" stroke-width="3"/>`;
    add('truck-stop', '320 240', 'にもつを つんだ トラックは、とまるまでに ながい みちが いる', `${bg(240, '#d5e8ee')}${cloud(196, 34, 0.8)}<path d="M0 142V112Q70 90 150 108T320 98V142Z" fill="#a9c79a"/>${tree(196, 138, 1.1)}${tree(224, 138, 0.8)}
      <path d="M0 136H320V152H0Z" fill="#dccfb6"/><path d="M0 149H320V153H0Z" fill="#f1e9d8"/><path d="M0 153H320V240H0Z" fill="#8f8c86"/>
      <path d="M288 153H320V160H286ZM284 167H320V175H282ZM279 183H320V192H276ZM273 201H320V211H270Z" fill="${WHITE}"/><path d="M276 153H282L262 216H254Z" fill="${WHITE}"/>
      <path d="M306 150V44" stroke="#87939a" stroke-width="4"/><rect x="262" y="32" width="50" height="19" rx="9" fill="#5d676b"/><circle cx="272" cy="41.500" r="6" fill="#3f5f5c"/><circle cx="287" cy="41.500" r="6" fill="#6b5d3c"/><circle cx="302" cy="41.500" r="8" fill="#e2604c" opacity=".35"/><circle cx="302" cy="41.500" r="6" fill="#e2604c"/>
      ${person(290, 147, 0.8, { top: '#e5b844', bottom: '#4f6f8c' })}
      ${shadow(90, 197, 82, 6, 0.28)}${G(186, 66, 0.64, frame + load + cab + legs, -1)}
      <path d="M8 200h22M34 206h14" stroke="#4b4a47" stroke-width="3" stroke-linecap="round" opacity=".6"/>
      <path d="M164 182H232V174L250 187L232 200V192H164Z" fill="#e09d62"/><path d="M168 187H238" stroke="#f6d3a6" stroke-width="2" stroke-dasharray="8 6"/>
      ${T(160, 228, 'すぐには とまれない', 15, WHITE, 'middle', 700)}${tag(206, 78, 'とまるまでの ながい みち', 206, 184)}${tag(62, 26, 'おもい にもつ', 62, 112)}`);
  }

  // ---------- トラックの れきし ----------
  {
    const w = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#6b4a35" stroke-width="4.500"/><circle cx="${x}" cy="${y}" r="${r - 3.5}" fill="none" stroke="#a9744e" stroke-width="2"/>${[0, 1, 2, 3].map(i => `<path transform="rotate(${i * 45} ${x} ${y})" d="M${x} ${y - r + 2}V${y + r - 2}" stroke="#8a6449" stroke-width="2.600"/>`).join('')}<circle cx="${x}" cy="${y}" r="4.500" fill="#6b4a35"/>`;
    const horse = `<path d="M-32 -34Q-44 -30 -42 -10" stroke="#4a3528" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-22 -22L-28 -11L-24 0M20 -22L16 -11L20 0" stroke="#6f4830" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M-28 -24L-33 -12L-31 0M26 -24L36 -14L32 -2" stroke="#9a6743" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M-35 0h8M-28 0h7M16 0h8M28 -2h8" stroke="#3a2c22" stroke-width="4"/>
      <path d="M-34 -36Q-32 -46 -18 -45Q0 -40 14 -46Q24 -56 32 -72L46 -66Q42 -44 32 -28Q26 -18 10 -20Q-8 -16 -22 -20Q-34 -22 -34 -36Z" fill="#a9744e"/><path d="M-34 -32Q-10 -24 10 -27Q28 -30 40 -50Q38 -36 32 -28Q26 -18 10 -20Q-8 -16 -22 -20Q-34 -22 -34 -32Z" fill="#8a5a3a"/>
      <path d="M30 -70Q32 -80 40 -80L45 -88L49 -78L68 -62Q70 -54 62 -54L46 -60Q38 -58 34 -62Z" fill="#a9744e"/><path d="M56 -72L68 -62Q70 -54 62 -54L52 -57.500Z" fill="#8a5a3a"/><path d="M42 -82Q26 -78 22 -60Q18 -50 10 -46Q24 -46 31 -58Q36 -68 44 -78Z" fill="#4a3528"/><circle cx="50" cy="-70" r="2" fill="#2a2420"/><path d="M52 -76L54 -57M54 -62L30 -54" stroke="#c9634e" stroke-width="2.200" fill="none"/>`;
    add('truck-history', '320 344', 'うまが ひく にぐるまから、いまの トラックへ', `
      ${bg(172, '#f3dfc0')}${sun(290, 30, 12)}<path d="M0 112L46 78L84 104L136 68L196 110L250 84L320 114V172H0Z" fill="#e0c59a"/><path d="M0 118Q90 102 170 114T320 110V172H0Z" fill="#b9c08e"/><path d="M0 134H320V172H0Z" fill="#cbab7e"/><path d="M0 150Q80 146 160 150T320 149" stroke="#b8956a" stroke-width="3" fill="none"/>
      ${tree(24, 126, 1.1, '#8fa368')}${shadow(98, 155, 78, 5, 0.2)}${shadow(236, 155, 46, 4, 0.2)}
      <path d="M150 114L224 118" stroke="#8a6449" stroke-width="4.500"/><path d="M34 108H158V118H34Z" fill="#a9744e"/><path d="M34 108H158V111.500H34Z" fill="#c98a4f"/><path d="M34 84V110M36 96H40" stroke="#8a6449" stroke-width="4"/>
      ${box(40, 108, 30, 26)}${box(72, 108, 30, 26, '#e3bd8c', '#c39a69')}${box(56, 82, 30, 24, '#e3bd8c', '#c39a69')}
      ${person(128, 122, 1.05, { top: '#6f8f9c', bottom: '#6b5a4c', hair: '#4a3a30', legs: false, arm: '<path d="M-6 -21.500L-8 -14M6 -21.500L13 -16" stroke="#6f8f9c" stroke-width="3.600" stroke-linecap="round"/><circle cx="14.500" cy="-15" r="1.800" fill="#f3cfae"/>' })}<path d="M116 86Q128 80 140 86Z" fill="#8a6449"/><path d="M118 85Q120 74 128 74T138 85Z" fill="#a9744e"/><path d="M106 108H154V118H106Z" fill="#a9744e"/><path d="M106 108H154V111.500H106Z" fill="#c98a4f"/>
      ${w(62, 132, 21)}${w(132, 132, 21)}<path d="M143 107Q180 116 266 100" stroke="#6b4a35" stroke-width="1.800" fill="none"/>
      ${G(236, 154, 1, horse)}
      <g transform="translate(0 172)">${bg(172, '#cbe3ec')}${cloud(150, 20, 0.7)}<path d="M0 126V92H30V70H60V104H84V126ZM240 126V56H272V84H298V62H320V126Z" fill="#b3cbd4"/><path d="M0 126V114Q80 102 160 112T320 106V126Z" fill="#a9c79a"/>${road(122, 50, '#9b958b', '#cdc3b0')}<path d="M0 158H320" stroke="${WHITE}" stroke-width="3" stroke-dasharray="20 14"/>${shadow(152, 146, 96, 6, 0.26)}${G(274, -8, 0.76, truck(), -1)}</g>
      <path d="M0 172H320" stroke="${WHITE}" stroke-width="5"/>
      <path d="M160 188l-13 -13h6v-14h14v14h6z" fill="#c9634e" stroke="${WHITE}" stroke-width="2"/>
      ${tag(38, 22, 'むかし', null, null, 14)}${tag(180, 30, 'うまが ひく にぐるま', 151, 112)}${tag(32, 194, 'いま', null, null, 14)}${tag(262, 200, 'トラック', 170, 218)}`);
  }

  // ---------- トラックの ことば ----------
  {
    const woody = (x, y, r) => `<g transform="translate(${x} ${y})"><circle cx="5" r="${r}" fill="#7a5238"/><circle r="${r}" fill="#c98a4f"/><path d="M${-r * 0.7} ${-r * 0.7}A${r} ${r} 0 0 1 ${r * 0.7} ${-r * 0.7}A${r * 1.3} ${r * 1.3} 0 0 0 ${-r * 0.7} ${-r * 0.7}Z" fill="#e0b57f"/><path d="M${r * 0.7} ${r * 0.7}A${r} ${r} 0 0 1 ${-r * 0.7} ${r * 0.7}A${r * 1.3} ${r * 1.3} 0 0 0 ${r * 0.7} ${r * 0.7}Z" fill="#a9744e"/><path d="M${-r * 0.35} ${-r * 0.88}V${r * 0.88}M${r * 0.35} ${-r * 0.88}V${r * 0.88}" stroke="#a9744e" stroke-width="1.800"/><circle r="${r * 0.86}" fill="none" stroke="#8a6449" stroke-width="2"/><circle r="${r * 0.28}" fill="#5b4636"/><circle cx="1" cy="1" r="${r * 0.2}" fill="#3a2c22"/></g>`;
    add('truck-words', '320 250', 'トラックは もとは「ちいさな わ」の こと', `${bg(250, '#f3e6d6')}<path d="M0 0H132V250H0Z" fill="#bfe0e6"/><path d="M0 104H132V160H0Z" fill="#6a98bd"/><path d="M8 118q8 -5 16 0t16 0M84 116q7 -5 14 0t14 0M14 144q8 -5 16 0" stroke="#a9c8dc" stroke-width="2.500" fill="none" stroke-linecap="round"/>${cloud(44, 72, 0.7)}
      <path d="M0 152H132V250H0Z" fill="#c9a27c"/><path d="M0 172H132M0 192H132M0 212H132M0 232H132" stroke="#b0835a" stroke-width="2"/><path d="M0 128H132V135H0Z" fill="#a9744e"/><path d="M14 132V154M54 132V154M94 132V154" stroke="#a9744e" stroke-width="6"/><path d="M0 128H132V131H0Z" fill="#c98a4f"/>
      <path d="M132 0H320V250H132Z" fill="#cfe5ea"/>${cloud(276, 72, 0.7)}<path d="M132 160V136Q200 118 250 130T320 124V160Z" fill="#a9c79a"/><path d="M132 176H320V250H132Z" fill="#a39c90"/><path d="M132 172H320V178H132Z" fill="#cdc3b0"/>
      <path d="M126 0H134V250H126Z" fill="${WHITE}"/>
      ${shadow(62, 210, 34, 5, 0.25)}${woody(58, 178, 31)}<path d="M18 158Q12 178 20 196M8 164Q4 178 9 192" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${shadow(224, 203, 78, 6, 0.26)}${G(334, 60, 0.7, truck(), -1)}
      <circle cx="130" cy="96" r="17" fill="#e09d62"/><path d="M121 96H136M131 88L139 96L131 104" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      ${tag(62, 28, 'もとは', null, null, 13)}${T(62, 235, 'ちいさな わ', 14.5, '', 'middle', 700)}${tag(226, 28, 'いま', null, null, 13)}${T(226, 235, 'トラック', 14.5, '', 'middle', 700)}`);
  }

  // ---- りょかくき（右むき。x 20〜304、y 68〜194） ----
  const plane = `<path d="M150 122L122 92H136L186 122Z" fill="#a9b9c4"/><path d="M64 118L46 104H58L88 118Z" fill="#a9b9c4"/><path d="M36 126L20 68H46L88 118Z" fill="#4f7fa8"/><path d="M20 68H30L62 126H36Z" fill="#3b6285"/><path d="M24 82L52 78L60 88L27 94Z" fill="#ecbf4b"/><path d="M22 132Q26 122 52 118Q80 113 110 113H254Q284 114 300 136Q306 146 298 152Q286 162 254 163H120Q70 160 32 142Q20 138 22 132Z" fill="${WHITE}"/><path d="M22 132C70 146 200 148 303 143Q304 148 298 152Q286 162 254 163H120Q70 160 32 142Q21 138 22 132Z" fill="#cbd8df"/><path d="M23 129Q100 142 302 140L303 145Q160 150 25 136Z" fill="#4f7fa8"/><path d="M266 118Q284 121 293 131H262Z" fill="#2c4757"/><path d="M270 121Q279 123 284 128H267Z" fill="#7ba7bd"/><path d="M86 126H242" stroke="#4a7598" stroke-width="7.500" stroke-dasharray="6 6.500"/><path d="M156 158L170 150H196V166Z" fill="#a9b9c4"/><rect x="152" y="160" width="48" height="21" rx="9" fill="#6a98bd"/><path d="M152 171H200Q200 181 190 181H161Q152 181 152 171Z" fill="#4a7598"/><ellipse cx="197" cy="170.500" rx="5" ry="10.500" fill="#2c4757"/><path d="M136 146H196Q202 150 194 154L98 194L82 192Z" fill="#eef3f4"/><path d="M136 146H150L96 193L82 192Z" fill="#a9b9c4"/><path d="M82 192L98 194L106 190.500L90 185Z" fill="#4f7fa8"/><path d="M46 130H72Q76 133 70 136L38 146L26 144Z" fill="#eef3f4"/><path d="M46 130H54L34 145L26 144Z" fill="#a9b9c4"/>`;

  // ---------- きないの くうき ----------
  {
    const seat = (x, top, hair, d) => `<rect x="${x - 13}" y="80" width="24" height="26" rx="9" fill="#a9d3e6"/><rect x="${x - 13}" y="80" width="24" height="26" rx="9" fill="none" stroke="#d3dadc" stroke-width="3"/>${bust(x + 2, 128, 1.15, top, hair, d)}<path d="M${x - 9} 124H${x + 13}V134H${x - 9}Z" fill="${top}"/><path d="M${x - 17} 102Q${x - 12} 98 ${x - 10} 104L${x - 6} 130H${x + 14}Q${x + 17} 137 ${x + 12} 138H${x - 12}Z" fill="#4a7598"/><path d="M${x - 17} 102Q${x - 12} 98 ${x - 10} 104L${x - 9} 112L${x - 15} 114Z" fill="#a9c8dc"/><path d="M${x} 138V146" stroke="#87939a" stroke-width="5"/>`;
    add('airplane-cabin-air', '320 300', 'ひこうきの なかの くうきは、そとの くうきを とりいれ、ひやして きないへ おくって いる', `${bg(300, '#7fb2d2')}<path d="M0 262Q50 240 110 256T220 250T320 246V300H0Z" fill="#dcebf2"/>${cloud(40, 252, 1.2)}${cloud(286, 24, 0.7)}${cloud(60, 20, 0.6)}
      <rect y="42" width="320" height="140" fill="${WHITE}"/><rect y="42" width="320" height="7" fill="#dfe8ec"/><rect y="164" width="320" height="18" fill="#cbd8df"/><rect y="172" width="320" height="6" fill="#4f7fa8"/>
      <rect y="56" width="320" height="112" fill="#87939a"/><rect y="60" width="320" height="86" fill="#f3e6d6"/><rect y="146" width="320" height="5" fill="#c9a27c"/><rect y="151" width="320" height="15" fill="#5d6c75"/>
      ${seat(92, '#c9634e', '#5a4334', 1)}${seat(146, '#e5b844', '#3f3a36', 1)}${seat(200, '#5f9f7f', '#8a6449', 1)}${seat(254, '#6a98bd', '#3f3a36', 1)}${seat(306, '#d98f8a', '#5a4334', 1)}
      <path d="M130 182H226L214 206H150Z" fill="#a9b9c4"/><path d="M190 182H226L214 206H184Z" fill="#8fa2ae"/>
      <path d="M96 206Q96 200 110 200H226Q242 202 244 212V244Q242 254 226 256H122Q96 250 92 232Z" fill="#4a7598"/><path d="M110 200H226Q242 202 244 212H94Q94 200 110 200Z" fill="#8fb6d0"/><path d="M104 212H236V244H112Q104 240 104 232Z" fill="#2c4757"/><path d="M104 228H232" stroke="#aab5b9" stroke-width="5"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${204 - i * 13} ${216 + i}V${240 - i}" stroke="#c9d0d3" stroke-width="5"/>`).join('')}<path d="M230 212V244" stroke="#eef1f1" stroke-width="7"/><path d="M233 219Q246 228 233 237Z" fill="#aab5b9"/><path d="M106 222Q122 214 134 228Q122 242 106 234Z" fill="#e8813f"/><path d="M108 225Q118 222 126 228Q118 235 108 231Z" fill="#f9c74a"/>
      <path d="M178 216V159H150" stroke="${WHITE}" stroke-width="13" fill="none" stroke-linejoin="round"/><path d="M178 218V159H150" stroke="#d9654a" stroke-width="8.500" fill="none" stroke-linejoin="round"/><path d="M178 202V184" stroke="${WHITE}" stroke-width="2.200" stroke-dasharray="5 4"/>
      <path d="M98 159H26V68H320" stroke="${WHITE}" stroke-width="13" fill="none" stroke-linejoin="round"/><path d="M98 159H26V68H320" stroke="#7fb9d9" stroke-width="8.500" fill="none" stroke-linejoin="round"/>
      <rect x="94" y="148" width="58" height="22" rx="5" fill="#dfeef4"/><rect x="94" y="164" width="58" height="6" rx="3" fill="#a9c8dc"/>${T(123, 163.5, 'ひやす', 13)}
      ${arrow(26, 98, 0, 20, WHITE, 6)}${[64, 119, 173, 227, 281].map(x => arrow(x, 92, 180, 12, '#5f9fc4', 6)).join('')}
      ${[214, 228, 242].map((y, i) => arrow(252, y, -90, 34 + (i % 2) * 8, WHITE, 6)).join('')}
      ${tag(269, 194, 'そとの くうき')}${tag(48, 220, 'エンジン', 98, 238)}${tag(166, 40, 'きない')}${T(160, 285, 'とりいれて ひやして きないへ', 14)}`);
  }

  // ---------- ひこうきが うく わけ：右むきに とぶ＝くうきは 右から くる ----------
  {
    const flow = (d, x, y, r) => `<path d="${d}" stroke="${WHITE}" stroke-width="4.500" fill="none" stroke-linecap="round" opacity=".9"/><path transform="translate(${x} ${y}) rotate(${r})" d="M-9 0L4 -7.500V7.500Z" fill="${WHITE}"/>`;
    add('airplane-lift', '320 280', 'ひこうきの つばさの まわりを くうきが ながれる。つばさが くうきを したへ まげると、うえむきの ようりょくが うまれて、おもさを ささえる', `${bg(280, '#8fc0dc')}<path d="M0 226Q50 204 120 220T320 208V280H0Z" fill="#b5d7e8"/>${cloud(40, 34, 0.9)}${cloud(286, 262, 1)}${cloud(214, 268, 0.7)}
      ${flow('M312 112C250 104 196 96 150 104S70 128 24 142', 20, 143, -17)}
      ${G(38, 24, 0.8, plane)}
      ${flow('M312 164C270 164 236 162 208 162C170 164 120 186 62 212', 58, 214, -24)}${flow('M312 180C270 180 236 178 206 178C176 182 140 204 100 228', 96, 230.5, -31)}
      ${arrow(170, 28, 0, 70, WHITE, 19)}${arrow(170, 33, 0, 62, '#3f9468', 14)}
      ${arrow(204, 252, 180, 62, WHITE, 19)}${arrow(204, 247, 180, 54, '#b0774a', 14)}
      ${tag(236, 48, 'ようりょく', null, null, 14)}${tag(254, 236, 'おもさ', null, null, 14)}${tag(284, 202, 'くうき', 290, 180)}${tag(72, 256, 'くうきは したへ', null, null, 13)}`);
  }

  // ---------- ひこうきぐも ----------
  add('airplane-contrail', '320 260', 'あおい そらの たかい ところを とぶ ひこうきの うしろに、しろい せんが のびて いる。じめんの こどもが ゆびさして みあげて いる', `${bg(260, '#7db4d6')}<path d="M0 90H320V260H0Z" fill="#94c4df"/><path d="M0 150H320V260H0Z" fill="#b3d8e9"/>
    <path d="M-6 112L-4 90L196 58.500L197 62.500Z" fill="${WHITE}" opacity=".55"/><path d="M-6 107L-5 95L200 59.500L200.500 61.500Z" fill="${WHITE}"/><path d="M40 100q8 -9 16 -3M86 91q7 -7 14 -2M132 81q5 -5 10 -1" stroke="#d5e8f1" stroke-width="3" fill="none"/>
    <g transform="translate(201 43) rotate(-9) scale(.27)"><g transform="translate(0 -52)">${plane}</g></g>
    ${cloud(286, 150, 0.8)}<path d="M0 212V196Q60 178 130 190T320 178V212Z" fill="#8fbf9a"/>${tree(288, 206, 1.4)}${tree(258, 208, 1)}<path d="M0 206Q100 194 190 204T320 200V260H0Z" fill="#a9c98f"/>
    ${shadow(74, 243, 26, 4.5, 0.22)}<g transform="translate(72 242) scale(1.7)"><path d="M-5.600 -15H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="#4f6f8c"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-6 -21.500L-8.600 -13.500" stroke="#c98a4f" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><path d="M-5 -24.500H5Q7.200 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7.200 -23.500 -5 -24.500Z" fill="#e09d62"/><path d="M3 -24.500H5Q7.200 -23.500 7.200 -20L7 -12.500Q5 -12 3 -11.800Q5 -18 3 -24.500Z" fill="#c98a4f"/><path d="M5.500 -21.500L14 -31" stroke="#e09d62" stroke-width="3.800" stroke-linecap="round"/><path d="M14 -31L17 -34.500" stroke="#f3cfae" stroke-width="3" stroke-linecap="round"/><path d="M17 -34.500L20 -38" stroke="#f3cfae" stroke-width="1.700" stroke-linecap="round"/><path d="M-2.500 -27H2.500V-23H-2.500Z" fill="#e8b993"/><g transform="rotate(-6 0 -32)"><circle cy="-32" r="8.400" fill="#5a4334"/><circle cx="-8.300" cy="-31" r="2" fill="#f3cfae"/><circle cx="8.300" cy="-31" r="2" fill="#f3cfae"/><path d="M-8.400 -33A8.600 8.600 0 0 1 8.400 -33Q4 -37 0 -37T-8.400 -33Z" fill="#7a5d49"/><path d="M-4 -24.800Q0 -23 4 -24.800Q6 -26 6 -27H-6Q-6 -26 -4 -24.800Z" fill="#5a4334"/></g></g>
    ${tag(98, 46, 'ひこうきぐも', 118, 81, 13)}${T(176, 238, 'しろい せんが のこる', 14.5)}`);

  // ---------- ひこうきの れきし ----------
  {
    const L = '#f4ead2', S = '#d6c49c', D = '#8a6449';
    const wing = (w, y) => `<path d="M${-w} ${y + 3}L${w} ${y - 7}L${w + 5} ${y}L${-w + 5} ${y + 11}Z" fill="${L}"/><path d="M${-w + 5} ${y + 11}L${w + 5} ${y}V${y + 2.5}L${-w + 5} ${y + 13.5}Z" fill="${S}"/>`;
    const struts = (w, a, b) => [-0.92, -0.56, -0.2, 0.2, 0.56, 0.92].map(k => `<path d="M${(k * w).toFixed(1)} ${(a + 6 - k * 5).toFixed(1)}V${(b + 5 - k * 5).toFixed(1)}" stroke="${D}" stroke-width="2.400"/>`).join('') + `<path d="M${-0.92 * w} ${a + 10}L${-0.56 * w} ${b + 6}M${-0.56 * w} ${a + 9}L${-0.92 * w} ${b + 8}M${0.56 * w} ${a + 3}L${0.92 * w} ${b}M${0.92 * w} ${a + 2}L${0.56 * w} ${b + 2}" stroke="#a98a63" stroke-width=".9"/>`;
    const prop = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}" opacity=".4"/><path d="M${x - r * 0.7} ${y - r * 0.7}L${x + r * 0.7} ${y + r * 0.7}" stroke="#a9744e" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="2.500" fill="#4b5458"/>`;
    const wright = `<path d="M-6 -18V14M8 -19V13" stroke="${S}" stroke-width="5"/>${prop(-38, 4, 19)}${prop(36, 1, 19)}${wing(96, -28)}${struts(96, -28, 18)}<path d="M16 2H36V18H16Z" fill="#5d676b"/><path d="M16 2H36V7H16Z" fill="#87939a"/>${wing(96, 16)}<path d="M-22 18Q-20 8 -8 9L4 12V20H-22Z" fill="#4f5f70"/><circle cx="-13" cy="12" r="7" fill="#f3cfae"/><path d="M-20.500 10Q-20 2 -13 2T-5.500 10Q-13 6 -20.500 10Z" fill="#5a4334"/><circle cx="-15.500" cy="12.500" r="1" fill="${INK}"/><circle cx="-10.500" cy="12.500" r="1" fill="${INK}"/><path d="M-34 28L-46 46M18 25L10 44" stroke="${D}" stroke-width="2.400"/><path d="M-60 44L22 40L25 45L-57 50Z" fill="${L}"/><path d="M-57 50L25 45V47L-57 52.500Z" fill="${S}"/>`;
    const farman = `${prop(0, -4, 21)}${wing(100, -30)}${struts(100, -30, 18)}${wing(82, 16)}<path d="M-34 24V44M30 21V41" stroke="${D}" stroke-width="3"/><circle cx="-40" cy="44" r="8" fill="none" stroke="#4b5458" stroke-width="3"/><circle cx="-26" cy="43.500" r="8" fill="none" stroke="#4b5458" stroke-width="3"/><circle cx="24" cy="41.500" r="8" fill="none" stroke="#4b5458" stroke-width="3"/><circle cx="38" cy="41" r="8" fill="none" stroke="#4b5458" stroke-width="3"/>${bust(-2, 18, 1.05, '#6b5a4c', '#3f3a36', 0, '#8a6449')}<path d="M-9 17H5L7 29H1L-2 21L-5 29H-11Z" fill="#4f5f70"/><path d="M-46 24L-34 34M42 20L30 31" stroke="${D}" stroke-width="2.200"/><path d="M-44 33L38 29L41 34L-41 39Z" fill="${L}"/><path d="M-41 39L41 34V36L-41 41Z" fill="${S}"/>`;
    const run = '<path d="M-6 -21.500L-12 -27M6 -21.500L13 -28" stroke="#5a5f70" stroke-width="3.600" stroke-linecap="round"/><circle cx="-13" cy="-28" r="1.800" fill="#f3cfae"/><circle cx="14" cy="-29" r="1.800" fill="#f3cfae"/>';
    const yr = (x, y, s) => `<g class="lb"><rect x="${x}" y="${y}" width="92" height="26" rx="13" fill="#4f7fa8"/>${T(x + 46, y + 18.5, s, 16, '#fff', 'middle', 700)}</g>`;
    add('airplane-history', '320 384', 'ひこうきの れきし。1903ねん ライトきょうだいが はじめて とぶ、1910ねん にほんで はじめて とぶ', `
      ${bg(192, '#cfe3e8')}${cloud(270, 32, 0.8)}<path d="M0 128Q50 96 110 118T230 110T320 118V192H0Z" fill="#dcc596"/><path d="M0 140Q90 126 180 136T320 132V192H0Z" fill="#ecd9ae"/><path d="M140 170L200 148L204 150L148 173Z" fill="#a9744e"/>
      ${shadow(128, 156, 82, 5, 0.16)}${G(132, 84, 0.98, wright)}
      ${shadow(278, 167, 18, 3.5, 0.2)}${person(278, 166, 1.2, { top: '#5a5f70', bottom: '#4a4f5c', hair: '#5a4334', arm: run })}
      ${yr(10, 10, '1903ねん')}${tag(150, 23, 'アメリカ')}${T(160, 181, 'ライトきょうだいが はじめて とぶ', 13)}
      <g transform="translate(0 192)">${bg(192, '#f3dfc8')}${cloud(270, 34, 0.8, '#fffaf0')}${[14, 48, 84, 122, 160, 200, 238, 276, 308].map((x, i) => tree(x, 128, 1 + (i % 3) * 0.25, i % 2 ? '#7fa37a' : '#6f9670')).join('')}<path d="M0 122Q160 114 320 122V192H0Z" fill="#c2c48f"/><path d="M0 142Q160 134 320 142V192H0Z" fill="#d3cf9e"/>
      ${shadow(142, 154, 84, 5, 0.18)}${G(142, 82, 0.98, farman)}${shadow(284, 161, 24, 3.5, 0.2)}${person(272, 160, 0.95, { top: '#8f5f5a', bottom: '#4a4f5c', hair: '#3a302a', arm: run.replace(/#5a5f70/g, '#8f5f5a') })}${person(296, 160, 0.95, { top: '#6f8f9c', bottom: '#5b4636', hair: '#3a302a' })}
      ${yr(10, 10, '1910ねん')}${tag(142, 23, 'にほん')}${T(160, 181, 'にほんで はじめて とぶ', 13)}</g>
      <path d="M0 192H320" stroke="${WHITE}" stroke-width="5"/>`);
  }

  // ---------- 「ひこうき」の ことば ----------
  {
    const card = (x, s, c, b) => `<rect x="${x + 2}" y="17" width="88" height="112" rx="9" fill="#2a2924" opacity=".18"/><rect x="${x}" y="13" width="88" height="112" rx="9" fill="${WHITE}"/><path d="M${x + 6} 25Q${x + 6} 19 ${x + 12} 19H${x + 76}Q${x + 82} 19 ${x + 82} 25V93H${x + 6}Z" fill="${c}"/>${b}${T(x + 44, 115, s, 17, '', 'middle', 700)}`;
    add('airplane-words', '320 292', '「ひこうき」は とぶ・いく・きかいの 3つの じ。はじめは 「き」を べつの じで かいた', `${bg(292, '#c9a27c')}<path d="M0 70H320M0 146H320M0 222H320" stroke="#b98f68" stroke-width="2.500"/>
      ${card(12, 'とぶ', '#a9d3e6', `${cloud(34, 80, 0.5)}<path d="M36 60Q50 52 66 56L84 50L78 60Q70 70 54 69Z" fill="#4f7fa8"/><path d="M50 60Q44 40 30 32Q54 32 66 57Z" fill="#6a98bd"/><path d="M58 58Q62 40 78 30Q78 46 70 58Z" fill="#3b6285"/><path d="M38 60Q50 66 64 68Q56 71 50 68Q42 66 36 60Z" fill="${WHITE}"/><path d="M38 57L29 61L38 63Z" fill="#e09d62"/><circle cx="42" cy="59" r="1.300" fill="${INK}"/>`)}
      ${card(116, 'いく', '#cfe3c4', `<path d="M122 78H198V93H122Z" fill="#a9a194"/><path d="M126 85.500H196" stroke="${WHITE}" stroke-width="2" stroke-dasharray="7 5"/>${person(146, 86, 1.15, { top: '#e5b844', bottom: '#4f6f8c' })}${arrow(192, 56, 90, 18, '#e09d62', 8)}`)}
      ${card(220, 'きかい', '#e6dccb', `<g transform="translate(256 58)">${Array.from({ length: 8 }, (_, i) => `<rect transform="rotate(${i * 45})" x="-5" y="-26" width="10" height="11" rx="1.500" fill="#87939a"/>`).join('')}<circle r="19" fill="#aab5b9"/><path d="M13.400 -13.400A19 19 0 0 1 -13.400 13.400Z" fill="#87939a"/><circle r="7" fill="#e6dccb"/></g><g transform="translate(286 78) rotate(22)">${Array.from({ length: 8 }, (_, i) => `<rect transform="rotate(${i * 45})" x="-3" y="-14.500" width="6" height="7" rx="1" fill="#b97a45"/>`).join('')}<circle r="10.500" fill="#e09d62"/><circle r="4" fill="#e6dccb"/></g>`)}
      ${next(105, 70, WHITE)}${next(209, 70, WHITE)}
      <g transform="rotate(-2 130 206)"><rect x="25" y="149" width="196" height="106" fill="#2a2924" opacity=".18"/><rect x="22" y="145" width="196" height="106" fill="#efe3c4"/><path d="M200 145H218V251H200Z" fill="#e0d0a8"/><path d="M30 153H210M30 243H210" stroke="#8a7a69" stroke-width="1.500"/>
      ${T(66, 175, 'ひ', 19, '#4a4238', 'middle', 700)}${T(96, 175, 'こう', 19, '#4a4238', 'middle', 700)}<rect x="116" y="158" width="23" height="23" rx="3" fill="#f3b7a0"/>${T(127.5, 176, 'き', 19, '#4a4238', 'middle', 700)}
      <path d="M36 190H92M36 198H92M36 206H92M36 214H92M36 222H80M160 162H206M160 170H206M160 178H206M160 190H206M160 198H206M160 206H206M160 214H206M160 222H206M160 230H190" stroke="#b5a688" stroke-width="2.500"/><path d="M100 188H152V234H100Z" fill="#d6c7a0"/><path d="M104 204L148 198V203L104 209ZM108 218L146 213V218L108 223Z" fill="#8a7a69"/><path d="M110 206V220M126 204V218M142 202V216" stroke="#8a7a69" stroke-width="1.800"/></g>
      ${tag(266, 160, 'べつの じ', 139, 170, 13)}${tag(248, 226, '1908ねん しんぶん', null, null, 11.5)}
      <rect x="42" y="260" width="236" height="26" rx="6" fill="#f4e3c6"/>${T(160, 278, 'そらを とんで いく きかい', 14.5)}`);
  }

  // ---------- ヘリコプターの しっぽ（うえから みた ところ） ----------
  {
    const blade = r => `<g transform="rotate(${r})"><path d="M-4 0L-5.500 -84Q0 -88 5.500 -84L4 0Z" fill="#4b5458"/><path d="M0 0V-86Q4 -87 5.500 -84L4 0Z" fill="#33383b"/><path d="M-5.200 -76H5.200V-70H-5.200Z" fill="#ecbf4b"/></g>`;
    add('helicopter-tail-rotor', '320 306', 'うえから みた ヘリコプター。はねを まわすと どうたいが はんたいへ まわろうと する。しっぽの はねが よこに かぜを おして とめる', `${bg(306, '#a9c98f')}<path d="M0 0H92L58 70L0 92Z" fill="#94b97e"/><path d="M228 0H320V84L262 58Z" fill="#c9cf94"/><path d="M0 190L70 214L60 306H0Z" fill="#c9cf94"/><path d="M250 306Q236 240 320 176V206Q262 246 276 306Z" fill="#8fc0d6"/><path d="M280 14L306 22M274 26L304 36M268 38L300 50" stroke="#b5bd7c" stroke-width="3"/>${[[18, 20], [42, 14], [24, 44], [300, 268], [306, 292], [20, 292]].map(([x, y]) => `<circle cx="${x + 3}" cy="${y + 4}" r="12" fill="#2a2924" opacity=".12"/><circle cx="${x}" cy="${y}" r="12" fill="#5f9f7f"/><circle cx="${x - 3}" cy="${y - 3}" r="6" fill="#7fb795"/>`).join('')}
      <g transform="translate(178 140)" fill="#2a2924" opacity=".14"><ellipse rx="25" ry="40"/><path d="M-9 30H9L4 128H-4Z"/><circle r="86" opacity=".5"/></g>
      <g transform="translate(160 118)"><path d="M-31 -30V30M31 -30V30" stroke="#3a4043" stroke-width="5" stroke-linecap="round"/><path d="M-30 -14H30M-30 16H30" stroke="#5d676b" stroke-width="4"/>
      <path d="M-11 28L-4 130H4L11 28Z" fill="#e09d62"/><path d="M2 28H11L4 130H1Z" fill="#b97a45"/><path d="M-19 104H19V113H-19Z" fill="#c9634e"/><path d="M4 104H19V113H4Z" fill="#a83d31"/>
      <path d="M0 -46C18 -46 25 -26 25 -4C25 22 16 38 0 38S-25 22 -25 -4C-25 -26 -18 -46 0 -46Z" fill="#e09d62"/><path d="M6 -45.500C20 -42 25 -24 25 -4C25 22 16 38 0 38C16 22 16 -28 6 -45.500Z" fill="#b97a45"/><path d="M-17 -20Q-14 -41 0 -41T17 -20Q0 -28 -17 -20Z" fill="#34566b"/><path d="M-13 -24Q-10 -37 -2 -38L-5 -26Z" fill="#8fb6c8"/><path d="M-22 4Q0 10 22 4V10Q0 16 -22 10Z" fill="${WHITE}"/>
      <path d="M4 124H12" stroke="#4b5458" stroke-width="4"/><rect x="11" y="106" width="4.500" height="36" rx="2" fill="#33383b"/><ellipse cx="13" cy="124" rx="4.500" ry="21" fill="${WHITE}" opacity=".45"/>
      <circle r="86" fill="${WHITE}" opacity=".2"/>${[35, 125, 215, 305].map(blade).join('')}<circle r="8" fill="#87939a"/><circle cx="-2" cy="-2" r="4" fill="#c9d0d3"/></g>
      <path d="M233 60A93 93 0 0 0 100 47" stroke="${WHITE}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M233 60A93 93 0 0 0 100 47" stroke="#4f7fa8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M87 60L93 40L108 53Z" fill="#4f7fa8" stroke="${WHITE}" stroke-width="1.500"/>
      <path d="M146 214Q122 211 104 198" stroke="${WHITE}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M146 214Q122 211 104 198" stroke="#d9782f" stroke-width="5" stroke-dasharray="8 5" fill="none"/><path d="M93 189L112 193L101 207Z" fill="#d9782f" stroke="${WHITE}" stroke-width="1.500"/>
      <path d="M150 232q-14 -6 -26 0t-26 0M150 242q-16 -6 -30 0t-30 0M150 252q-14 -6 -26 0t-26 0" stroke="${WHITE}" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M98 226L88 232L98 238ZM90 236L80 242L90 248ZM98 246L88 252L98 258Z" fill="${WHITE}"/>
      ${arrow(222, 242, 90, 30, WHITE, 13)}${arrow(219, 242, 90, 24, '#3f9468', 9)}
      ${tag(258, 26, 'はねが まわる', 214, 43)}${tag(68, 156, 'からだは はんたいへ', 113, 204, 11.5)}${tag(45, 218, 'かぜを おす', 100, 232, 11.5)}${tag(250, 242, 'とめる')}
      <rect y="276" width="320" height="30" fill="#8fb27a"/>${T(160, 296, 'しっぽで まわるのを とめる', 14)}`);
  }
})();
