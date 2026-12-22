// 場面の図：レジぶくろの れきし（アメリカ・にっぽん・マイバッグ）と、「ビニール」「ポリ」という なまえ、くさりの むき
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const R = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const G = (x, y, s, b) => `<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`;
  const SK = '#f3cfae', RED = '#a63f2f', BLUE = '#34628a';
  // たっている レジぶくろ。(x, y) は そこの まんなか、幅 80 高さ 88
  const bag = (x, y, s = 1, more = '', c = '#fbfaf5', d = '#d3dbd9') => G(x, y, s, `<path d="M-24 -88H-19Q-15 -87 -15 -80C-14 -62 14 -62 15 -80Q15 -87 19 -88H25L28 -60H-28Z" fill="#b9c8c7"/><path d="M-32 -83Q-32 -88 -27 -88H-24Q-19 -88 -19 -82C-19 -50 19 -50 19 -82Q19 -88 24 -88H27Q32 -88 32 -83C32 -58 40 -40 40 -16Q40 0 30 0H-30Q-40 0 -40 -16C-40 -40 -32 -58 -32 -83Z" fill="${c}"/>${more}<path d="M25 -88H27Q32 -88 32 -83C32 -58 40 -40 40 -16Q40 0 30 0H20C36 -16 25 -48 25 -88Z" fill="${d}"/><path d="M-26 -80C-26 -62 -30 -50 -32 -38M-22 -58L-23 -44M22 -58L20 -46" stroke="${d}" stroke-width="2" fill="none" stroke-linecap="round"/>`);
  // 小さく かくときの レジぶくろ
  const mini = (x, y, s = 1, c = '#fbfaf5', d = '#cbd7d6') => G(x, y, s, `<path d="M-10 -26H-5V-20Q0 -13 5 -20V-26H10L12 0H-12Z" fill="${c}"/><path d="M6 -26H10L12 0H6Z" fill="${d}"/>`);
  const gomi = (x, y, s = 1) => G(x, y, s, `<path d="M-8 -54Q-22 -68 -14 -70Q-4 -69 0 -61Q4 -70 14 -68Q19 -64 8 -54Z" fill="#a9cdd6"/><path d="M-8 -54H8C12 -43 40 -40 39 -16Q38 0 27 0H-27Q-38 0 -39 -16C-40 -40 -12 -43 -8 -54Z" fill="#c3dde3"/><circle cx="-13" cy="-17" r="13" fill="#e7b9a6"/><path d="M4 -30l17 5l-5 20l-17 -4z" fill="#e6d49a"/><path d="M4 -54H8C12 -43 40 -40 39 -16Q38 0 27 0H12C34 -12 26 -38 4 -54Z" fill="#7fabb8" opacity=".55"/><path d="M-9 -47Q-16 -38 -25 -33M-31 -24Q-34 -14 -30 -8" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round" opacity=".85"/>`);
  // かみぶくろ（よこに ひだ）。幅 54 高さ 60
  const paper = (x, y, s = 1, more = '') => G(x, y, s, `<path d="M-27 -58L-13 -64H27L15 -58Z" fill="#8a6440"/><path d="M-27 -58H15V0H-27Z" fill="#cf9f6c"/><path d="M15 -58L21 -56V-3L15 0Z" fill="#a87a4b"/><path d="M27 -64L21 -56V-3L27 -6Z" fill="#bb8b59"/><path d="M-27 -58H15V-52H-27Z" fill="#ddb584"/><path d="M-20 -46V-8" stroke="#ddb584" stroke-width="3" stroke-linecap="round"/>${more}`);
  // ぬのの ふくろ。幅 44 高さ 58
  const tote = (x, y, s = 1, c = '#5f9f7f', d = '#4a8267', l = '#83b99c') => G(x, y, s, `<path d="M-10 -34Q-10 -56 0 -56T10 -34" stroke="${d}" stroke-width="4" fill="none"/><path d="M-20 -36H20L23 -4Q23 0 19 0H-19Q-23 0 -23 -4Z" fill="${c}"/><path d="M11 -36H20L23 -4Q23 0 19 0H11Z" fill="${d}"/><path d="M-20 -36H20L20.500 -31H-20.500Z" fill="${l}"/>`);
  // うきわ
  const ring = (x, y, s = 1) => G(x, y, s, `<circle r="33" fill="none" stroke="#c9634e" stroke-width="26"/><circle r="33" fill="none" stroke="#fbf1e2" stroke-width="26" stroke-dasharray="25.900 25.900"/><path d="M-1 46A46 46 0 0 0 40 -22A41 41 0 0 1 -1 46Z" fill="#2a2924" opacity=".2"/><circle r="21" fill="none" stroke="#2a2924" stroke-width="3" opacity=".12"/><path d="M-37 -10A38 38 0 0 1 -14 -36" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>`);
  // プールバッグ（すきとおった えんかビニル）
  const pool = (x, y, s = 1) => G(x, y, s, `<path d="M-14 -44Q-14 -66 0 -66T14 -44" stroke="#c9634e" stroke-width="4.500" fill="none"/><path d="M-28 -46H28L31 -6Q31 0 25 0H-25Q-31 0 -31 -6Z" fill="#e9a99b"/><path d="M-20 -26H4V-4H-20Z" fill="#6a98bd" opacity=".6"/><path d="M16 -46H28L31 -6Q31 0 25 0H17Z" fill="#c97868" opacity=".7"/><path d="M-28 -46H28L28.500 -39H-28.500Z" fill="#c9634e"/><path d="M-22 -33L-24 -10" stroke="#fff" stroke-width="3.500" stroke-linecap="round" opacity=".85"/>`);
  // ビニールの レインコート。(x, y) は ハンガーの かぎ
  const coat = (x, y, s = 1) => G(x, y, s, `<path d="M0 8V3Q5 1 4 -3Q1 -7 -3 -3" stroke="#6f7f88" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M-14 20Q-12 6 0 6T14 20L8 27H-8Z" fill="#b98f2f"/><path d="M-13 19L-34 31L-39 62L-27 65L-23 50L-27 98Q0 104 27 98L23 50L27 65L39 62L34 31L13 19Q0 32 -13 19Z" fill="#e5b844"/><path d="M13 19L34 31L39 62L27 65L23 50L27 98Q20 100 12 100.500L11 24Z" fill="#c79a35"/><path d="M0 26V101" stroke="#c79a35" stroke-width="2"/><circle cx="-5" cy="42" r="2.300" fill="#fff8d8"/><circle cx="-5" cy="58" r="2.300" fill="#fff8d8"/><circle cx="-5" cy="74" r="2.300" fill="#fff8d8"/><path d="M-27 34L-31 52M-18 38V84" stroke="#fff8d8" stroke-width="3" stroke-linecap="round" opacity=".85"/>`);
  const wood = (h, c = '#d8b588', d = '#c9a27c') => `${bg(h, c)}<path d="${R(Math.ceil(h / 46), i => `M0 ${30 + i * 46}H320`)}M70 30V76M230 76V122M110 122V168M260 168V214" stroke="${d}" stroke-width="2"/>`;
  const lens = (x, y, r, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 ${r}V${r + 24}" stroke="#6b4a35" stroke-width="7" stroke-linecap="round"/><circle r="${r}" fill="#dff0f5" opacity=".45"/><circle r="${r}" fill="none" stroke="#e5b844" stroke-width="4"/></g><path d="M${x - r * 0.6} ${y - r * 0.2}Q${x - r * 0.5} ${y - r * 0.6} ${x - r * 0.1} ${y - r * 0.65}" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round"/>`;
  const factory = (x, y, s, c = '#b98d61', d = '#97704a', w = '#f2dfb0') => G(x, y, s, `<path d="M21 -30L23 -70H31L34 -30Z" fill="${d}"/><path d="M-36 0V-32L-18 -44V-32L0 -44V-32L18 -44V-32H36V0Z" fill="${c}"/><path d="M26 -32H36V0H26Z" fill="${d}"/><path d="M-29 -24h9v9h-9zM-14 -24h9v9h-9zM1 -24h9v9h-9z" fill="${w}"/><path d="M12 0V-17H23V0Z" fill="${d}"/>`);
  const curve = (d, hx, hy, rot, c = '#e09d62', w = 6) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path transform="translate(${hx} ${hy}) rotate(${rot})" d="M0 -11L10 5H-10Z" fill="${c}"/>`;
  const goods = (y, op = 0.55) => `<g opacity="${op}">${R(18, i => `<rect x="${6 + i * 17.600}" y="${y - [16, 11, 19][i % 3]}" width="13" height="${[16, 11, 19][i % 3]}" rx="2.500" fill="${['#d98472', '#e6cf86', '#8fbfa3', '#8fb4cf'][(i * 3 + i % 2) % 4]}"/>`)}</g>`;
  const apple = (x, y, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#c9634e"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${r * 0.4}" fill="#e09a8b"/><path d="M${x} ${y - r + 1}q1 -5 5 -6" stroke="#6b4a35" stroke-width="2" fill="none"/>`;
  const milk = (x, y) => `<path d="M${x} ${y - 24}L${x + 4} ${y - 33}H${x + 15}L${x + 19} ${y - 24}V${y}H${x}Z" fill="#fffdf8"/><path d="M${x + 12} ${y - 24}L${x + 15} ${y - 33}L${x + 19} ${y - 24}V${y}H${x + 12}Z" fill="#d5dee0"/><path d="M${x} ${y - 16}H${x + 19}V${y - 7}H${x}Z" fill="#6a98bd"/>`;

  // ---------- アメリカ：わりあい（1パーセント＝1.3） ----------
  {
    const col = (x, v, l, yr) => { const h = v * 1.3, t = 200 - h; return `${shadow(x, 201, 34, 4)}<rect x="${x - 26}" y="${t}" width="52" height="${h}" fill="#fbfaf5"/><rect x="${x + 14}" y="${t}" width="12" height="${h}" fill="#cbd7d6"/><path d="${R(Math.floor(h / 6.5), i => `M${x - 26} ${(200 - 6.5 * i - 0.6).toFixed(1)}h52`)}" stroke="#b4c5c5" stroke-width="1.200"/>${T(x, t - 9, l, 17, RED, 'middle', 700)}${T(x, 227, yr, 15, WHITE, 'middle', 700)}`; };
    add('pbag-hi-us-share', '320 240', 'アメリカのしょくりょうひんのふくろのうちプラスチックは、1982ねん5パーセント、1986ねん38パーセント、2003ねん80パーセントちかく', `
      ${bg(240, '#dce8dc')}<path d="M0 62H320V68H0ZM0 116H320V122H0Z" fill="#c3d3c3"/>${goods(62, 0.35)}${goods(116, 0.35)}
      <rect y="200" width="320" height="40" fill="#a87a55"/><rect y="200" width="320" height="6" fill="#c99e70"/>
      ${col(62, 5, '5％', '1982')}${col(160, 38, '38％', '1986')}${col(258, 80, 'やく80％', '2003')}
      ${mini(230, 38, 1.1)}${tag(110, 22, 'プラスチックの ふくろの わりあい')}`);
  }

  // ---------- にっぽんの レジぶくろ ねんぴょう ----------
  {
    const rows = [['#e8efe2', '#c6d6bd', '1953', 'セルフの スーパー', y => `${R(5, i => `<rect x="${8 + i * 13}" y="${y - 38}" width="10" height="${12}" rx="2" fill="${['#c9634e', '#e5b844', '#6a98bd'][i % 3]}"/><rect x="${8 + i * 13}" y="${y - 18}" width="10" height="12" rx="2" fill="${['#5f9f7f', '#e09d62', '#c9634e'][i % 3]}"/>`)}<path d="M4 ${y - 26}H74v3H4ZM4 ${y - 6}H74v3H4Z" fill="#a98a63"/>${person(88, y, 1.05, { top: '#6a98bd', arm: '<path d="M-6 -21L-15 -25M6 -21.500L9 -13" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round"/><circle cx="-16" cy="-25.500" r="1.900" fill="#f3cfae"/><path d="M4 -11H16L14 -3H6Z" fill="#e5b844"/><path d="M5 -11Q10 -18 15 -11" stroke="#b98f2f" stroke-width="1.500" fill="none"/>' })}`],
      ['#dbe7ee', '#b9ccd8', '1962', 'レジぶくろの げんけい', y => `<path d="M14 ${y - 4}L24 ${y - 40}H92L102 ${y - 4}Z" fill="#7fa9b8"/>${mini(58, y - 7, 1.25)}`],
      ['#f2ead0', '#d3c795', '1965ごろ', 'なしがりの ふくろ（せつ）', y => `<path d="M8 ${y}V${y - 30}" stroke="#8a6449" stroke-width="6"/><circle cx="12" cy="${y - 35}" r="13" fill="#5f9f7f"/><circle cx="28" cy="${y - 34}" r="9" fill="#7db08d"/><circle cx="29" cy="${y - 23}" r="5.500" fill="#d9b45a"/><path d="M29 ${y - 28}v-5" stroke="#6b4a35" stroke-width="1.500"/>${bag(76, y - 2, 0.46, '<circle cx="-13" cy="-16" r="15" fill="#dcbd70"/><circle cx="15" cy="-15" r="14" fill="#d3ae58"/>', '#eef4f2')}`],
      ['#f3dfd2', '#dcb8a2', '1970ねんだい', 'スーパーに ひろまる', y => `${[[22, '#c9634e', 1], [57, '#5f9f7f', 0], [92, '#4f7fa8', 1]].map(([x, c, l]) => person(x, y - 1, 0.95, { top: c, long: !!l }) + mini(x + 9, y - 1, 0.5)).join('')}`]];
    add('pbag-hi-japan-table', '320 252', '1953ねんセルフサービスのスーパー、1962ねんレジぶくろのげんけい、1965ねんごろなしがりのふくろのせつ、1970ねんだいにひろまる', `
      ${bg(252, '#8a6449')}${T(160, 21, 'にっぽんの レジぶくろ', 14, WHITE, 'middle', 700)}
      ${rows.map(([a, b, yr, s, f], i) => { const y = 32 + i * 55; return `<rect y="${y}" width="320" height="52" fill="${a}"/><rect y="${y + 43}" width="320" height="9" fill="${b}"/>${f(y + 47)}${T(124, y + 21, yr, 15, i === 3 ? RED : BLUE, 'start', 700)}${T(124, y + 39, s, 13, '', 'start')}`; }).join('')}`);
  }

  // ---------- ひろしまの ふくろの かいしゃ ----------
  add('pbag-hi-nakagawa', '320 232', 'ひろしまのなかがわせいたいかこうは1929ねんにかみぶくろのメーカーとしてはじまり、レジぶくろをはつめいしたとしょうかいしている', `
    ${bg(232, '#d3e5ea')}${cloud(270, 58, 0.8)}<path d="M0 116Q50 70 100 104Q150 60 210 100Q270 76 320 110V170H0Z" fill="#a3c4ae"/><path d="M0 132Q80 104 160 128T320 124V170H0Z" fill="#7fae90"/>
    <rect y="148" width="320" height="84" fill="#c4ad86"/><rect y="148" width="320" height="5" fill="#d8c5a2"/>
    ${shadow(66, 152, 58, 5)}${factory(64, 152, 1.42, '#e3d3b5', '#b99b76', '#8fb4cf')}
    ${shadow(172, 190, 36, 5)}${paper(170, 190, 1.2)}${arrow(233, 160, 90, 18, '#c97f3e')}${shadow(276, 190, 34, 5)}${bag(276, 190, 0.84)}
    ${tag(160, 20, 'だれが さいしょかは しりょうで ちがう', null, null, 12.5)}
    ${tag(64, 172, 'ひろしま')}${tag(170, 210, '1929ねん')}${tag(276, 210, 'レジぶくろ')}`);

  // ---------- かみから ポリへ ----------
  add('pbag-hi-paper-to-poly', '320 236', 'かみぶくろからポリぶくろへのきりかえで、にっぽんのかみぶくろメーカーのおおくがなくなった', `
    ${bg(236, '#e9dcc8')}${sun(36, 62, 11)}<path d="M0 104Q90 78 180 100T320 92V130H0Z" fill="#d3cdb0"/>
    <rect y="116" width="320" height="30" fill="#b9b08c"/>
    ${[36, 98, 160, 222].map(x => `<g opacity=".5">${factory(x, 122, 0.78, '#f0e6d4', '#dccfb8', '#e9dcc8')}</g>`).join('')}${shadow(284, 122, 30, 4)}${factory(284, 122, 0.78)}
    <rect y="146" width="320" height="90" fill="#a87a55"/><rect y="146" width="320" height="6" fill="#c99e70"/>
    ${[34, 74, 114].map(x => shadow(x, 198, 22, 3) + paper(x - 2, 198, 0.68)).join('')}${arrow(180, 178, 90, 22, '#f0c08a')}${[208, 250, 292].map(x => shadow(x, 198, 19, 3) + bag(x, 198, 0.46)).join('')}
    ${tag(160, 20, 'かみぶくろの こうじょうが へった', null, null, 13)}${tag(74, 217, 'かみぶくろ')}${tag(250, 217, 'ポリぶくろ')}`);

  // ---------- なかが みえる ----------
  add('pbag-hi-see-through', '320 232', 'なかのみえないふくろより、なかがみえてやすいポリぶくろをただでくばるやりかたがていちゃくしたというみかたもある', `
    ${bg(232, '#f3e6d6')}<path d="M0 82H320V88H0ZM0 134H320V140H0Z" fill="#dcc6a6"/>${goods(82, 0.4)}${goods(134, 0.4)}
    <rect y="172" width="320" height="60" fill="#6f8f8a"/><rect y="172" width="320" height="8" fill="#94b0aa"/><path d="M160 180V232" stroke="#5f7d78" stroke-width="3"/>
    ${shadow(82, 178, 58, 6)}${tote(82, 178, 2.25)}${T(80, 146, '？', 32, WHITE, 'middle', 700)}
    ${shadow(236, 178, 58, 6)}<path d="M200 48H209Q212 100 236 100T263 48H272C274 92 292 120 290 160Q290 178 276 178H196Q182 178 182 160C180 120 198 92 200 48Z" fill="#fbfdfb" opacity=".6"/>${apple(210, 160, 16)}${milk(232, 176)}<path d="M256 150q6 -8 18 -6q9 2 8 12l-3 20h-22q-6 -14 -1 -26z" fill="#d9a45f"/><path d="M262 154l12 -3M261 163l15 -4" stroke="#b98043" stroke-width="2.500" stroke-linecap="round"/>
    <path d="M200 48H209Q212 100 236 100T263 48H272C274 92 292 120 290 160Q290 178 276 178H196Q182 178 182 160C180 120 198 92 200 48Z" fill="#fbfdfb" opacity=".2"/><path d="M264 48H272C274 92 292 120 290 160Q290 178 276 178H268C284 150 264 100 264 48Z" fill="#a9c3c9" opacity=".6"/><path d="M203 60Q203 90 194 116" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${tag(160, 20, 'という みかたも ある', null, null, 13)}${tag(82, 206, 'なかが みえない', null, null, 13)}${tag(236, 206, 'なかが みえる', null, null, 13)}`);

  // ---------- 「きを まもるため」は ほんとう？ ----------
  {
    const row = (y, c, l, r1, pic) => `<path d="M12 ${y + 3}H310V${y + 59}H12Z" fill="#8a6440" opacity=".35"/><rect x="10" y="${y}" width="298" height="56" fill="#fdf6e3"/><rect x="10" y="${y}" width="58" height="56" fill="${c}"/>${pic(y)}${T(78, y + 23, l, 14, BLUE, 'start', 700)}<path d="M79 ${y + 35}h7v-3.500l7 6l-7 6v-3.500h-7z" fill="#e09d62"/>${T(98, y + 43, r1, 13, '', 'start')}<circle cx="298" cy="${y + 9}" r="4.500" fill="#c9634e"/><circle cx="296.500" cy="${y + 7.500}" r="1.500" fill="#eab3a6"/>`;
    add('pbag-hi-legend', '320 232', 'なんどもつかうつもりだったはむすこの2019ねんのはなし。きをまもるためは、ほんにんのことばはみつかっていない。とっきょにはつくりかただけ', `
      ${bg(232, '#c49a6c')}<path d="${R(26, i => `M${(i * 73) % 316} ${(i * 47) % 228}h3`)}" stroke="#a87f54" stroke-width="3" stroke-linecap="round"/><path d="M0 0H320V232H0ZM5 5V227H315V5Z" fill="#97704a" fill-rule="evenodd"/>
      ${row(17, '#cde2e8', 'なんども つかう つもり', 'むすこの はなし（2019）', y => `${person(34, y + 56, 1.12, { top: '#4f7fa8', hair: '#8a8178' })}<path d="M50 ${y + 7}h12q3 0 3 3v7q0 3 -3 3h-7l-5 5v-5q-3 0 -3 -3v-7q0 -3 3 -3z" fill="${WHITE}"/>`)}
      ${row(86, '#d6e6cf', 'きを まもる ため', 'ほんにんの ことばは ない', y => `<rect x="10" y="${y + 47}" width="58" height="9" fill="#a9c79a"/>${tree(34, y + 50, 1.12)}${T(57, y + 25, '？', 18, RED, 'middle', 700)}`)}
      ${row(155, '#e0d9e6', 'とっきょ', 'つくりかた だけ', y => `<path d="M21 ${y + 8}H50L57 ${y + 15}V${y + 51}H21Z" fill="${WHITE}"/><path d="M50 ${y + 8}L57 ${y + 15}H50Z" fill="#cbbfd6"/><path d="M28 ${y + 21}h6v5q3 5 7 0v-5h6v18h-19z" fill="#8fb4cf"/><path d="M28 ${y + 44}h22" stroke="#b7aec4" stroke-width="2"/>`)}`);
  }

  // ---------- すこしずつ いまの かたちに ----------
  {
    const rows = [['1850ねんだい', 'ウォール', 'きかい', y => `<circle cx="20" cy="${y - 8}" r="8" fill="#6f7f88"/><circle cx="20" cy="${y - 8}" r="3" fill="#cbd5d9"/><path d="M12 ${y - 20}H36V${y - 15}H12Z" fill="#8d9ca4"/>${paper(39, y, 0.3)}`],
      ['1871', 'ナイト', 'たいらな そこ', y => `${paper(30, y - 1, 0.38)}<path d="M19 ${y}H36L41 ${y - 3}" stroke="#c9634e" stroke-width="2.500" fill="none"/>`],
      ['1883ごろ', 'スティルウェル', 'ひだ', y => `<path d="M16 ${y - 26}H32V${y}H16Z" fill="#cf9f6c"/><path d="M32 ${y - 26}L38 ${y - 24}V${y - 2}L32 ${y}Z" fill="#8a6440"/><path d="M44 ${y - 28}L38 ${y - 24}V${y - 2}L44 ${y - 4}Z" fill="#bb8b59"/>`],
      ['1919', 'デューベナー', 'ひもの もちて', y => `<path d="M24 ${y - 18}Q24 ${y - 30} 30 ${y - 30}T36 ${y - 18}" stroke="#c9634e" stroke-width="2" fill="none"/><path d="M19 ${y - 21}H41V${y}H19Z" fill="#cf9f6c"/><path d="M34 ${y - 21}H41V${y}H34Z" fill="#a87a4b"/><path d="M24 ${y - 18}V${y - 1}H36V${y - 18}" stroke="#c9634e" stroke-width="1.800" fill="none"/>`],
      ['1933', 'ICIしゃ', 'ポリエチレン', y => `<ellipse cx="30" cy="${y - 4}" rx="17" ry="4.500" fill="#6a98bd"/><path d="M17 ${y - 5}Q18 ${y - 16} 26 ${y - 15}Q32 ${y - 24} 38 ${y - 15}Q44 ${y - 13} 43 ${y - 5}Z" fill="${WHITE}"/><path d="M34 ${y - 5}Q41 ${y - 10} 38 ${y - 15}Q44 ${y - 13} 43 ${y - 5}Z" fill="#cbd7d6"/>`],
      ['1959', 'トゥーリン', 'つつを くりぬく', y => `<path d="M17 ${y - 28}H43V${y}H17Z" fill="#fbfaf5"/><path d="M37 ${y - 28}H43V${y}H37Z" fill="#cbd7d6"/><path d="M23 ${y - 28}V${y - 21}Q30 ${y - 11} 37 ${y - 21}V${y - 28}Z" fill="#8fb4cf" stroke="#c9634e" stroke-width="1.600" stroke-dasharray="3 2"/>`],
      ['1976', 'モービル', 'アメリカへ', y => `${mini(20, y, 0.86)}${mini(40, y, 0.86)}`]];
    add('pbag-hi-people', '320 268', 'すこしずつ いまのかたちにしたひとたち。ウォール、ナイト、スティルウェル、デューベナー、ICIしゃ、トゥーリン、モービル', `
      ${bg(268, '#efe0c4')}<rect y="153" width="320" height="115" fill="#cfe0e8"/>
      ${rows.map(([a, b, c, f], i) => { const y = 36 + i * 37.5, p = i > 3; return `<path d="M0 ${y}H320V${y + 4}H0Z" fill="${p ? '#9dbccb' : '#c9a27c'}"/>${f(y)}${T(56, y - 9, a, 12, p ? BLUE : '#7d5230', 'start', 700)}${T(146, y - 9, b, 13, '', 'start')}${T(312, y - 9, c, 12, '', 'end')}`; }).join('')}`);
  }

  // ---------- コープこうべ：なんども つかう ----------
  add('pbag-hi-coop', '320 240', '1978ねん、こうべのコープこうべは、もらったレジぶくろをなんどももってきてつかううんどうをはじめた', `
    ${bg(240, '#d3e6ee')}${cloud(48, 62, 0.8)}<path d="M0 112Q60 62 130 90Q200 56 260 88Q300 78 320 92V150H0Z" fill="#8fbb9c"/><path d="M0 130H320V160H0Z" fill="#9cc6d8"/><rect y="152" width="320" height="88" fill="#cbb890"/><rect y="152" width="320" height="5" fill="#dccdab"/>
    <path d="M10 118L46 88L82 118Z" fill="#c9634e"/><path d="M46 88L82 118H66Z" fill="#a84f3d"/><path d="M16 118H76V172H16Z" fill="#f8efdc"/><path d="M62 118H76V172H62Z" fill="#dccbaa"/><path d="M24 128h14v14h-14z" fill="#8fb4cf"/><path d="M44 138h14v34h-14z" fill="#a87a55"/>
    <path d="M222 98H312V172H222Z" fill="#f3e6d6"/><path d="M298 98H312V172H298Z" fill="#d6c09b"/><path d="M216 98H316V112H216Z" fill="#5f9f7f"/><path d="${R(5, i => `M${216 + i * 20} 112h10v9q-5 5 -10 0z`)}" fill="#fffdf8"/><path d="${R(5, i => `M${226 + i * 20} 112h10v9q-5 5 -10 0z`)}" fill="#5f9f7f"/><path d="M230 130h30v42h-30zM264 130h30v26h-30z" fill="#b7d5e2"/><path d="M245 130V172" stroke="${WHITE}" stroke-width="2"/>${R(3, i => apple(270 + i * 9, 152, 4))}
    ${curve('M98 124Q150 76 196 110', 203, 116, 126)}${curve('M212 188Q152 222 98 195', 91, 191, -62)}
    ${shadow(134, 196, 20, 3)}${person(134, 196, 1.75, { top: '#e5b844', bottom: '#4f6f8c', long: true })}${shadow(171, 196, 15, 3)}${bag(162, 199, 0.42)}
    ${tag(146, 112, 'なんども', null, null, 13)}
    ${tag(160, 20, '1978ねん コープこうべ', null, null, 13)}${tag(160, 226, 'レジぶくろを もってきて また つかう')}`);

  // ---------- とやまけん：100にんなら 92にん ----------
  {
    const one = (i) => `M${20 + (i % 10) * 14.4} ${(64 + Math.floor(i / 10) * 13.8).toFixed(1)}h10l1 8h-12z`;
    add('pbag-hi-toyama', '320 240', '2008ねん4がつ、とやまけんがぜんこくではじめてけんないぜんいきでレジぶくろのただのはいふをやめた。マイバッグをもってくるひとは92パーセント', `
      ${bg(240, '#cfe3ec')}<path d="M0 150L40 92L74 122L120 62L160 112L206 58L242 104L276 74L320 122V190H0Z" fill="#8fa9bb"/><path d="M206 58L242 104L228 100L218 112L206 96L194 108L178 92ZM276 74L300 100L286 98L276 106L264 88Z" fill="#fffdf8"/><path d="M206 58L242 104L228 100L218 112Z" fill="#d9e4ea"/>
      <path d="M0 176Q160 156 320 176V240H0Z" fill="#8fb98f"/><path d="M0 204H320V240H0Z" fill="#c9b48b"/><path d="M36 200V212M148 200V212" stroke="#8a6449" stroke-width="7"/>
      <rect x="9" y="46" width="160" height="158" rx="5" fill="#8a6449"/><rect x="13" y="50" width="152" height="150" rx="2" fill="#f6ecd2"/>
      <path d="${R(92, one)}" fill="#4f9271"/><path d="${R(8, i => one(92 + i))}" fill="#b9c8cc"/><path d="${R(92, i => `M${22.500 + (i % 10) * 14.4} ${(64 + Math.floor(i / 10) * 13.8).toFixed(1)}q2.500 -6 5 0`)}" stroke="#4f9271" stroke-width="1.300" fill="none"/>
      ${shadow(250, 210, 40, 5)}${person(232, 210, 1.5, { top: '#c9634e', long: true })}${person(272, 210, 1.5, { top: '#4f7fa8', bottom: '#5a5f70' })}${tote(251, 212, 0.52)}${tote(291, 212, 0.52, '#e5b844', '#c79a35', '#f0d07a')}
      ${tag(89, 222, 'マイバッグ 92％', null, null, 13)}${tag(246, 20, '2008ねん 4がつ', null, null, 12.5)}${tag(246, 43, 'とやまけん', null, null, 12.5)}
      ${tag(246, 124, 'ぜんこくで はじめて', null, null, 11.5)}${tag(243, 226, 'ただの くばりを やめる', null, null, 11.5)}`);
  }

  // ---------- また もって いく じだいへ ----------
  {
    const shop = (x, a, b) => `<path d="M${x - 42} 66H${x + 42}V150H${x - 42}Z" fill="${a}"/><path d="M${x - 46} 60H${x + 46}V74H${x - 46}Z" fill="${b}"/><path d="M${x - 34} 84H${x + 34}V150H${x - 34}Z" fill="#b7d5e2" opacity=".75"/>`;
    add('pbag-hi-circle', '320 236', 'ぬののふくろをもっていくじだいから、レジぶくろのじだい、そしてまたふくろをもっていくじだいへ', `
      ${bg(236, '#f3e3c8')}<rect x="107" width="106" height="150" fill="#dbe8ec"/><rect x="213" width="107" height="150" fill="#dcead9"/>
      ${shop(54, '#c9a27c', '#8a6449')}${shop(160, '#f1efe8', '#c9634e')}${shop(266, '#f3e6d6', '#5f9f7f')}
      <rect y="150" width="320" height="86" fill="#c0ab82"/><rect y="150" width="320" height="5" fill="#d6c5a0"/>
      ${shadow(50, 166, 24, 4)}${person(46, 166, 1.75, { top: '#8a6f9c', bottom: '#5a5f70', long: true })}${tote(70, 169, 0.72, '#4f7fa8', '#3f668a', '#7fa9ca')}
      ${shadow(158, 166, 24, 4)}${person(152, 166, 1.75, { top: '#e09d62' })}${bag(177, 169, 0.42)}
      ${shadow(262, 166, 24, 4)}${person(256, 166, 1.75, { top: '#c9634e', long: true, hair: '#6b4a35' })}${tote(281, 169, 0.72)}
      ${arrow(118, 122, 90, 16, '#c97f3e')}${arrow(222, 122, 90, 16, '#c97f3e')}
      ${curve('M264 180Q160 216 66 187', 58, 184, -66, '#a85f2b')}
      ${tag(54, 38, 'むかし', null, null, 13)}${tag(160, 38, 'レジぶくろ', null, null, 13)}${tag(266, 38, 'いま', null, null, 13)}${tag(160, 220, 'すこし もどった', null, null, 13)}`);
  }

  // ---------- かみぶくろの そこを みる ----------
  add('pbag-look-paper-bottom', '320 220', 'おみせのかみぶくろのそこをみる。そこがしかくくたいらで、よこにひだがあるか', `
    ${wood(220)}<path d="M52 192L196 196L286 128V108L200 180Z" fill="#2a2924" opacity=".16"/>
    <path d="M50 104L122 38H266L194 104Z" fill="#dcb27f"/><path d="M194 104L266 38L258 74L194 148Z" fill="#8f6640"/><path d="M194 148L258 74L266 106L194 192Z" fill="#b98957"/>
    <path d="M194 148L258 74" stroke="#6f4d2e" stroke-width="2"/><path d="M72 98L132 44" stroke="#ecca9f" stroke-width="4" stroke-linecap="round"/>
    <rect x="50" y="104" width="144" height="88" fill="#c9945f"/><path d="M50 104L94 148L50 192ZM194 104L150 148L194 192Z" fill="#b57f4c"/><path d="M50 192L88 154H156L194 192Z" fill="#d6a673"/><path d="M50 104L88 142H156L194 104Z" fill="#dcb27f"/><path d="M88 142H156" stroke="#97683c" stroke-width="2"/><rect x="50" y="104" width="144" height="88" fill="none" stroke="#c9634e" stroke-width="3.500" stroke-linejoin="round"/>
    ${lens(262, 160, 24, -40)}
    ${tag(68, 24, 'そこは しかく？', 82, 105, 13)}${tag(284, 60, 'ひだは？', 236, 99, 13)}`);

  // ---------- もちての つけねを みる ----------
  add('pbag-look-handle-root', '320 236', 'レジぶくろのもちてのつけねをみる。べつのぶひんではなく、ふくろといちまいでつながっているか', `
    ${room(236, 206, '#dfe8dc', '#c9a27c')}<rect x="28" y="20" width="184" height="9" rx="4.500" fill="#a87a55"/><path d="M62 28V40M178 28V40" stroke="#7d5a3c" stroke-width="5" stroke-linecap="round"/>
    <path d="M52 40H80V78Q84 112 124 112T168 78V40H196L206 206H50Z" fill="#a9bba9" opacity=".6"/>
    <path d="M46 36H74V76Q80 108 120 108T166 76V36H194L200 200H40Z" fill="#fbfaf5"/><path d="M178 36H194L200 200H176Q186 120 178 36Z" fill="#cbd7d6"/><path d="M54 48Q56 90 50 130M80 104L74 126M160 104L166 128M96 128V176M140 132L144 172" stroke="#dbe5e5" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M41 188H199.500" stroke="#c3d3d4" stroke-width="3"/>
    <circle cx="62" cy="92" r="21" fill="#f0b9a8" opacity=".28"/><circle cx="62" cy="92" r="21" fill="none" stroke="#c9634e" stroke-width="3.500"/><circle cx="180" cy="92" r="21" fill="#f0b9a8" opacity=".28"/><circle cx="180" cy="92" r="21" fill="none" stroke="#c9634e" stroke-width="3.500"/>
    ${shadow(258, 222, 34, 5)}${person(258, 222, 2.5, { top: '#6a98bd', long: true, arm: '<path d="M-6 -21L-15 -26M6 -21.500L8.600 -13.500" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round"/><circle cx="-16.200" cy="-26.600" r="1.900" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
    ${tag(254, 60, 'つなぎめは ある？', 182, 92, 12.5)}`);

  // ---------- ポリエチレンと えんかビニル ----------
  add('pbag-pe-vs-pvc', '320 240', 'レジぶくろやゴミぶくろはポリエチレン。ほんとうのビニールはえんかビニルで、うきわやプールバッグにつかう', `
    ${bg(240, '#f3e6d6')}<path d="M0 40H160M0 80H160M0 120H160M40 0V160M80 0V160M120 0V160" stroke="#fbf3e6" stroke-width="2.500"/><rect y="150" width="160" height="90" fill="#b98c60"/><rect y="150" width="160" height="8" fill="#e0bf94"/>
    <rect x="160" width="160" height="150" fill="#cfe6ee"/>${cloud(286, 60, 0.7)}<path d="M160 92Q200 76 240 90T320 84V120H160Z" fill="#9cc3a6"/><rect x="160" y="108" width="160" height="30" fill="#6fb3cc"/><path d="M168 118q8 -5 16 0t16 0M262 124q8 -5 16 0t16 0" stroke="#d5edf4" stroke-width="2.500" fill="none" stroke-linecap="round"/><rect x="160" y="134" width="160" height="106" fill="#c7bba6"/><rect x="160" y="134" width="160" height="7" fill="#e6dcc9"/>
    <rect x="157" width="6" height="240" fill="${WHITE}"/>
    ${shadow(46, 154, 36, 4)}${bag(44, 154, 0.88)}${shadow(116, 154, 36, 4)}${gomi(116, 154, 0.95)}
    ${shadow(216, 164, 42, 5)}${ring(214, 118, 0.98)}${shadow(286, 164, 28, 4)}${pool(286, 164, 0.86)}
    ${T(44, 178, 'レジぶくろ', 12.5, WHITE)}${T(116, 178, 'ゴミぶくろ', 12.5, WHITE)}${T(212, 186, 'うきわ', 12.5)}${T(276, 186, 'プールバッグ', 12)}
    ${tag(80, 210, 'ポリエチレン', null, null, 15, INK)}${tag(240, 210, 'えんかビニル', null, null, 15)}`);

  // ---------- さきに きたのは ビニール ----------
  add('pbag-vinyl-first', '320 240', 'にっぽんでは、えんかビニルのほうがさきにくらしにはいってきた', `
    ${room(240, 188, '#ecdcc2', '#b98c60')}<path d="M0 0H320V14H0Z" fill="#a87a55"/>
    <rect x="20" y="50" width="124" height="9" rx="3" fill="#8a6449"/><circle cx="42" cy="55" r="4.500" fill="#e5b844"/><circle cx="82" cy="55" r="4.500" fill="#e5b844"/><circle cx="124" cy="55" r="4.500" fill="#e5b844"/>${coat(82, 58, 1.12)}${drop(62, 178, 2.8)}${drop(98, 181, 2.8)}<ellipse cx="82" cy="196" rx="26" ry="4" fill="#8fc0dc" opacity=".8"/>
    <path d="M198 46H306V188H198Z" fill="#7d5a3c"/><path d="M206 54H298V188H206Z" fill="#cfe6ee"/><path d="M206 128Q240 108 298 124V188H206Z" fill="#8fbb9c"/>${cloud(272, 76, 0.6)}<path d="M206 176H298V188H206Z" fill="#cbb890"/><path d="M198 46L186 38V204L198 188Z" fill="#a87a55"/><circle cx="191" cy="126" r="2.500" fill="#e5b844"/>
    ${shadow(252, 204, 36, 5)}${bag(252, 204, 0.94)}
    ${arrow(178, 122, 90, 22, '#c97f3e')}
    ${tag(82, 28, 'さき', null, null, 14)}${tag(252, 28, 'あと', null, null, 14)}
    ${tag(84, 220, 'ビニールの レインコート')}${tag(252, 222, 'ポリぶくろ')}`);

  // ---------- なまえの ねんぴょう ----------
  {
    const flask = (x, y) => `<path d="M${x - 4} ${y - 34}H${x + 4}V${y - 22}L${x + 13} ${y - 3}Q${x + 13} ${y} ${x + 9} ${y}H${x - 9}Q${x - 13} ${y} ${x - 13} ${y - 3}L${x - 4} ${y - 22}Z" fill="#fffdf8" opacity=".85"/><path d="M${x - 8} ${y - 13}H${x + 8}L${x + 13} ${y - 3}Q${x + 13} ${y} ${x + 9} ${y}H${x - 9}Q${x - 13} ${y} ${x - 13} ${y - 3}Z" fill="#c9634e"/><rect x="${x - 6}" y="${y - 36}" width="12" height="4" rx="2" fill="#d5dee0"/>`;
    const rows = [['1941', 'えんかビニルを つくる', RED, y => factory(28, y, 0.62) + flask(70, y)], ['1947ごろ', 'ビニールの ブーム', RED, y => G(0, 0, 1, coat(28, y - 37, 0.36)) + `<path d="M52 ${y}Q46 ${y - 18} 62 ${y - 22}L54 ${y - 30}L68 ${y - 24}L82 ${y - 30}L74 ${y - 22}Q88 ${y - 18} 84 ${y}Z" fill="#8a6f9c"/><path d="M74 ${y - 22}Q88 ${y - 18} 84 ${y}H76Q82 ${y - 12} 70 ${y - 22}Z" fill="#6c5580"/><circle cx="62" cy="${y - 9}" r="2.500" fill="#cbbfe2"/><circle cx="71" cy="${y - 6}" r="2.500" fill="#cbbfe2"/>`],
      ['1958', 'せきゆかがくの こうじょう', '#4a565c', y => `<path d="M14 ${y}V${y - 32}Q19 ${y - 38} 24 ${y - 32}V${y}Z" fill="#8d9ca4"/><path d="M30 ${y}V${y - 24}Q36 ${y - 30} 42 ${y - 24}V${y}Z" fill="#a9b9c0"/><path d="M24 ${y - 28}H50V${y - 8}M42 ${y - 16}H62" stroke="#6f7f88" stroke-width="2.500" fill="none"/><path d="M56 ${y}V${y - 16}Q71 ${y - 24} 86 ${y - 16}V${y}Z" fill="#c3d0d5"/><path d="M76 ${y}V${y - 19.500}Q82 ${y - 18.500} 86 ${y - 16}V${y}Z" fill="#8d9ca4"/>`],
      ['1962', 'レジぶくろの げんけい', BLUE, y => mini(50, y, 1.25)], ['1970ねんだい', 'レジぶくろが ひろまる', BLUE, y => R(4, i => mini(16 + i * 22, y, 0.8))]];
    const tint = ['#f5ddd2', '#f0d3c6', '#dde2e0', '#d5e4ec', '#c8dce7'];
    add('pbag-name-table', '320 250', '1941ねんえんかビニルのせいさん、1947ねんごろビニールのレインコートがブーム、1958ねんせきゆかがくのこうじょう、1962ねんレジぶくろのげんけい、1970ねんだいレジぶくろがひろまる', `
      ${bg(250, '#f5ddd2')}${rows.map(([a, b, c, f], i) => { const y = i * 50; return `<rect y="${y}" width="320" height="50" fill="${tint[i]}"/><path d="M0 ${y + 44}H100V${y + 50}H0Z" fill="${c}" opacity=".45"/>${f(y + 45)}`; }).join('')}<path d="M112 25V225" stroke="${WHITE}" stroke-width="5"/>
      ${rows.map(([a, b, c], i) => { const y = i * 50; return `<circle cx="112" cy="${y + 25}" r="8" fill="${c}" stroke="${WHITE}" stroke-width="3"/>${T(130, y + 21, a, 14.5, c, 'start', 700)}${T(130, y + 39, b, 13, '', 'start')}`; }).join('')}`);
  }

  // ---------- なまえだけ もらった ----------
  add('vinyl-name-japan', '320 250', 'さきにビニールのレインコートやふろしきがはやって、あとからにたポリぶくろがでてきたので、ビニールというなまえだけがうつった', `
    ${bg(250, '#d7e4e2')}<path d="M8 50H152V206H8Z" fill="#e9d3b4"/><path d="M168 50H312V206H168Z" fill="#dfe6ee"/><path d="M4 36H156V56H4Z" fill="#c9634e"/><path d="M164 36H316V56H164Z" fill="#4f7fa8"/><path d="${R(4, i => `M${23 + i * 38} 36h19V60q-9.500 7 -19 0zM${183 + i * 38} 36h19V60q-9.500 7 -19 0z`)}" fill="#fbf1e2"/>
    <rect y="200" width="320" height="50" fill="#b7a98b"/><rect y="200" width="320" height="5" fill="#cfc2a4"/>
    <path d="M14 76H146" stroke="#8a6449" stroke-width="4"/>${coat(54, 78, 0.92)}
    <path d="M84 160H150V200H84Z" fill="#a87a55"/><path d="M82 156H152V163H82Z" fill="#c99e70"/><path d="M92 156Q86 134 108 128L98 114L116 124L134 114L126 128Q148 134 142 156Z" fill="#8a6f9c"/><path d="M126 128Q148 134 142 156H132Q138 142 118 126Z" fill="#6c5580"/><path d="M98 146Q104 136 112 134" stroke="#cbbfe2" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    <path d="M176 160H304V200H176Z" fill="#8a9aa6"/><path d="M172 156H308V163H172Z" fill="#b7c3c8"/>${bag(222, 156, 0.92)}
    <path d="M245 84Q262 82 268 98" stroke="#8a6449" stroke-width="1.800" fill="none"/><path d="M243 100L252 92H306V116H252L243 108Z" fill="#e5b844"/><path d="M243 108L252 116H306V111H252Z" fill="#c79a35"/><circle cx="251" cy="104" r="2.500" fill="#8a6449"/>${T(279, 107, 'ビニール', 11.5, INK, 'middle', 700)}
    ${arrow(172, 134, 90, 16, '#c97f3e')}
    ${tag(80, 18, 'さきに はやった')}${tag(240, 18, 'あとから きた')}
    ${tag(80, 220, 'ビニール（ほんもの）', null, null, 12.5)}${tag(240, 214, 'ポリぶくろ', null, null, 12.5)}${tag(238, 237, 'なまえだけ もらった', null, null, 12)}`);

  // ---------- ワインから ----------
  const wine = (x, y, s = 1) => G(x, y, s, `<path d="M-20 -88H20Q22 -50 3 -45V-6H-3V-45Q-22 -50 -20 -88Z" fill="#eaf3f4" opacity=".9"/><path d="M-19.500 -70H19.500Q17 -50 0 -48T-19.500 -70Z" fill="#8e3b55"/><path d="M6 -70H19.500Q17 -50 0 -48Q9 -54 6 -70Z" fill="#6d2a42"/><ellipse cy="-70" rx="19.500" ry="3" fill="#a9546e"/><ellipse cy="-3" rx="17" ry="4" fill="#cfdee1"/><path d="M-14 -82Q-15 -66 -10 -58" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round"/>`);
  const grapes = (x, y, s = 1) => G(x, y, s, `<path d="M0 -14V-22" stroke="#6b4a35" stroke-width="3"/><path d="M0 -18Q14 -30 22 -16Q12 -10 0 -18Z" fill="#5f9f7f"/>${[[-10, -10], [0, -11], [10, -10], [-6, -1], [5, -1], [0, 8]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="7" fill="#7a4a78"/><circle cx="${a - 2}" cy="${b - 2}" r="2.200" fill="#b48ab0"/>`).join('')}`);
  add('pbag-vinum', '320 226', 'えいごのvinylは、ラテンごのvinum（ワイン）から', `
    ${bg(226, '#f3e0bd')}${sun(262, 40, 15)}<path d="M0 104Q80 68 170 94T320 84V170H0Z" fill="#a9bf8a"/><path d="M0 128Q120 98 320 124V176H0Z" fill="#8bab78"/>${R(7, i => `<path d="M${14 + i * 48} 158V134" stroke="#8a6449" stroke-width="3"/><path d="M${-2 + i * 48} 138q16 -16 32 0q2 9 -16 9t-16 -9z" fill="#5f8f5f"/><circle cx="${10 + i * 48}" cy="149" r="3.500" fill="#7a4a78"/><circle cx="${17 + i * 48}" cy="150" r="3.500" fill="#7a4a78"/>`)}
    <rect y="164" width="320" height="62" fill="#a87a55"/><rect y="164" width="320" height="8" fill="#c99e70"/>
    ${shadow(74, 178, 26, 4)}${wine(74, 179, 1.3)}${grapes(122, 164, 0.95)}
    ${arrow(178, 118, 90, 24, '#c97f3e', 9)}
    <path d="M192 176L198 90Q224 80 248 92Q272 80 298 90L304 176Q276 166 248 178Q220 166 192 176Z" fill="#4f7fa8"/><path d="M198 168L203 86Q226 76 248 90V172Q222 160 198 168Z" fill="#fffaf0"/><path d="M298 168L293 86Q270 76 248 90V172Q274 160 298 168Z" fill="#ece2cc"/><path d="M210 142h28M209 150h22M258 142h28M258 150h20" stroke="#cdbf9f" stroke-width="2.500" stroke-linecap="round"/>
    ${T(248, 114, 'ビニール', 16, RED, 'middle', 700)}${T(248, 131, '（ヴァイナル）', 12)}
    ${tag(74, 44, 'ラテンご')}${tag(248, 66, 'えいご')}${tag(86, 203, 'ワイン（ウィーヌム）', null, null, 12.5)}`);

  // ---------- ちぢめた なまえ ----------
  add('pbag-polyvinyl-short', '320 224', 'プラスチックのいみでつかわれだしたのは1939ねんごろ、ポリビニルをちぢめたかたちから', `
    ${bg(224, '#5f8f88')}<path d="${R(8, i => `M${i * 46} 0V224`)}${R(6, i => `M0 ${i * 42 + 12}H320`)}" stroke="#6f9f97" stroke-width="1.500"/>
    <path d="M30 62L104 52L110 98L36 108Z" fill="#33564f" opacity=".4"/><path d="M26 57L100 47L106 93L32 103Z" fill="#e6d7b6"/><g transform="rotate(-8 66 75)">${T(66, 84, 'ポリ', 24, '#8f8468', 'middle', 700)}</g>
    <path d="M126 64H298V110H126Z" fill="#33564f" opacity=".4"/><path d="M122 58H292V104H122Z" fill="#fff6e0"/><path d="M122 58H292V64H122Z" fill="#fffdf5"/>${T(207, 91, 'ビニル', 28, BLUE, 'middle', 700)}
    <g transform="translate(114 104) rotate(4)"><path d="M-4 -44L7 14L-1 18Z" fill="#dfe6e8"/><path d="M6 -44L-7 14L2 18Z" fill="#b7c3c8"/><circle cy="4" r="3" fill="#6f7f88"/><ellipse cx="-10" cy="30" rx="8" ry="14" transform="rotate(22 -10 30)" fill="none" stroke="#c9634e" stroke-width="6"/><ellipse cx="11" cy="30" rx="8" ry="14" transform="rotate(-22 11 30)" fill="none" stroke="#c9634e" stroke-width="6"/></g>
    ${arrow(207, 142, 180, 22, '#f0c08a', 9)}
    ${ring(156, 174, 0.44)}${pool(207, 194, 0.7)}<g transform="translate(255 156)">${coat(0, 0, 0.38)}</g>
    ${tag(207, 28, '1939ねんごろから', null, null, 13)}${tag(66, 28, 'ポリビニル', null, null, 13)}${tag(207, 209, 'プラスチックの いみに', null, null, 12.5)}`);

  // ---------- ウィヌム → ビニル → ビニール ----------
  add('vinyl-word', '320 232', 'ビニールのもとのことばは、むかしのことばでワインといういみのウィヌム', `
    ${bg(232, '#e8d2b0')}<rect x="107" width="106" height="232" fill="#4f7d75"/><rect x="213" width="107" height="232" fill="#cfe0ea"/>
    <path d="M4 150V60Q54 4 103 60V150Z" fill="#c9a87c"/><path d="M12 150V64Q54 18 95 64V150Z" fill="#8a6f58"/><ellipse cx="33" cy="104" rx="19" ry="21" fill="#b0835a"/><ellipse cx="33" cy="104" rx="14" ry="16" fill="#cf9f6c"/><path d="M19 98H47M19 110H47" stroke="#a87a4b" stroke-width="1.500"/><circle cx="33" cy="116" r="2.500" fill="#6b4a35"/>
    <path d="M119 40H201V112H119Z" fill="#33564f"/><path d="M136 86L154 74M139 90L157 78M156 76L180 90" stroke="#e6efe9" stroke-width="2.500" fill="none" stroke-linecap="round"/><circle cx="137" cy="88" r="6" fill="#e0a56a"/><circle cx="156" cy="76" r="6" fill="#e0a56a"/><path d="M170 146L180 122V110H190V122L200 146Z" fill="#eaf3f4" opacity=".9"/><path d="M175 134H195L200 146H170Z" fill="#e5b844"/><rect x="177" y="107" width="16" height="4" rx="2" fill="#fff"/>
    <path d="M222 56H312V146H222Z" fill="#f3e6d6"/><path d="M218 44H316V60H218Z" fill="#c9634e"/><path d="${R(5, i => `M${218 + i * 20} 44h10v16q-5 5 -10 0z`)}" fill="#fbf1e2"/><path d="M226 70H308" stroke="#8a6449" stroke-width="3"/>${coat(246, 72, 0.62)}${pool(286, 145, 0.68)}
    <rect y="146" width="320" height="86" fill="#c4a274"/><rect y="146" width="320" height="6" fill="#dcc095"/>${shadow(76, 150, 18, 3)}${wine(76, 150, 0.84)}
    ${arrow(116, 172, 90, 16, '#a85f2b')}${arrow(222, 172, 90, 16, '#a85f2b')}
    ${tag(54, 20, 'ワイン')}
    ${T(52, 178, 'ウィヌム', 16, RED, 'middle', 700)}${T(161, 178, 'ビニル', 16, '#275248', 'middle', 700)}${T(270, 178, 'ビニール', 16, BLUE, 'middle', 700)}
    ${T(54, 200, '（ラテンご）', 12)}${T(160, 200, '（かがくの', 12)}${T(160, 216, 'ことば）', 12)}${T(268, 200, '（にほんの', 12)}${T(268, 216, 'よびかた）', 12)}`);

  // ---------- ポリ ＝ たくさん ----------
  {
    const bead = (y, c, l, k) => { const p = Array.from({ length: 12 }, (_, i) => { const u = (i - 5.5) / 5.5; return [160 + u * 92, y + 22 * (1 - u * u)]; }); return `<path d="M58 ${y - 3}L${p.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L')}L262 ${y - 3}" stroke="${k}" stroke-width="3" fill="none"/>${p.map(([a, b]) => `<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="7.500" fill="${c}"/><circle cx="${(a - 2.2).toFixed(1)}" cy="${(b - 2.4).toFixed(1)}" r="2.400" fill="${l}"/>`).join('')}`; };
    const col = x => `<path d="M${x - 17} 62H${x + 17}V206H${x - 17}Z" fill="#f4ecda"/><path d="M${x + 6} 62H${x + 17}V206H${x + 6}Z" fill="#d3c5a8"/><path d="M${x - 9} 70V200M${x - 1} 70V200M${x + 7} 70V200" stroke="#dccfb4" stroke-width="2.500"/><path d="M${x - 23} 52H${x + 23}V64H${x - 23}ZM${x - 23} 202H${x + 23}V212H${x - 23}Z" fill="#e3d6ba"/><path d="M${x - 23} 52H${x + 23}V56H${x - 23}Z" fill="#fbf5e6"/>`;
    add('pbag-poly-greek', '320 236', 'ポリはギリシャごでたくさん。ポリエチレンはエチレンがたくさん、ポリえんかビニルはえんかビニルがたくさん', `
      ${bg(236, '#cfe5ee')}<rect y="168" width="320" height="40" fill="#5f9dbb"/><path d="M64 176q8 -4 16 0M236 176q8 -4 16 0" stroke="#bcdcea" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M0 208H320V236H0Z" fill="#d9c49a"/><path d="M0 208H320V214H0Z" fill="#eadbb8"/>
      <path d="M0 38H320V54H0Z" fill="#e3d6ba"/><path d="M0 0H320V38H0Z" fill="#cdbd98"/><path d="M0 38H320V42H0Z" fill="#fbf5e6"/>
      ${col(34)}${col(286)}${bead(76, '#6f7f88', '#c3d0d5', '#5d6c75')}${bead(140, '#5f9f7f', '#b7dcc6', '#4a8267')}
      ${tag(160, 19, 'ポリ ＝ たくさん（ギリシャご）', null, null, 14)}
      ${tag(160, 124, 'エチレンが たくさん', null, null, 12.5)}${tag(160, 188, 'えんかビニルが たくさん', null, null, 12.5)}`);
  }

  // ---------- どちらも ポリの なかま ----------
  add('pbag-poly-family', '320 246', 'ほんとうはえんかビニルのふくろもポリのなかま。ポリぶくろはポリエチレンのふくろのりゃくとしてていちゃくした', `
    ${bg(246, '#cfe3dc')}${cloud(36, 40, 0.7)}${cloud(288, 34, 0.6)}<path d="M0 176Q160 150 320 176V246H0Z" fill="#8fb98f"/>
    <path d="M40 88H280V196H40Z" fill="#fbf1dc"/><path d="M262 88H280V196H262Z" fill="#dfcba6"/><path d="M160 14L304 92H16Z" fill="#d98472"/><path d="M160 14L304 92H268L148 21Z" fill="#c9634e"/><path d="M40 188H280V198H40Z" fill="#c9a27c"/>
    <path d="M56 98H152V188H56Z" fill="#dbe8ee"/><path d="M168 98H256V188H168Z" fill="#f6dfd4"/>
    ${shadow(104, 187, 34, 3)}${bag(104, 187, 0.9, `<circle cx="-9" cy="-30" r="2.600" fill="${INK}"/><circle cx="9" cy="-30" r="2.600" fill="${INK}"/><path d="M-5 -21Q0 -16 5 -21" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="-17" cy="-23" r="4" fill="#e9b7b0"/><circle cx="17" cy="-23" r="4" fill="#e9b7b0"/>`)}
    ${shadow(212, 187, 32, 3)}<g transform="translate(212 187) scale(1.12)"><path d="M-14 -44Q-14 -66 0 -66T14 -44" stroke="#c9634e" stroke-width="4.500" fill="none"/><path d="M-28 -46H28L31 -6Q31 0 25 0H-25Q-31 0 -31 -6Z" fill="#e9a99b"/><path d="M17 -46H28L31 -6Q31 0 25 0H18Z" fill="#c97868" opacity=".7"/><path d="M-28 -46H28L28.500 -39H-28.500Z" fill="#c9634e"/><path d="M-23 -33L-25 -10" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/><circle cx="-8" cy="-24" r="2.200" fill="${INK}"/><circle cx="8" cy="-24" r="2.200" fill="${INK}"/><path d="M-4 -16Q0 -12 4 -16" stroke="${INK}" stroke-width="1.700" fill="none" stroke-linecap="round"/><circle cx="-14" cy="-18" r="3.300" fill="#c9634e" opacity=".6"/><circle cx="14" cy="-18" r="3.300" fill="#c9634e" opacity=".6"/></g>
    ${tag(158, 66, 'ポリの なかま', null, null, 15)}${tag(98, 207, 'ポリエチレン', null, null, 13)}${tag(222, 207, 'えんかビニル', null, null, 13)}
    ${T(160, 235, '「ポリぶくろ」は ポリエチレンの ふくろの こと', 12)}`);

  // ---------- ひょうじを みくらべる ----------
  add('pbag-look-label', '320 236', 'うきわやプールバッグのひょうじと、ゴミぶくろのはこのひょうじをみくらべる', `
    ${bg(236, '#d5e4e6')}<path d="M0 40H320M0 82H320M0 124H320M60 0V150M160 0V150M260 0V150" stroke="#e4eff0" stroke-width="2.500"/><rect y="150" width="320" height="86" fill="#c08f60"/><rect y="150" width="320" height="8" fill="#dcb58a"/>
    ${person(160, 210, 2.7, { top: '#e5b844', long: true, legs: false, mouth: 'M-1.500 -27Q0 -26.500 1.500 -27' })}<path d="M130 158H190V200H130Z" fill="#c08f60"/><rect x="120" y="150" width="80" height="8" fill="#dcb58a"/>
    ${shadow(66, 162, 54, 5)}${pool(110, 161, 0.84)}${ring(48, 118, 0.92)}
    ${shadow(262, 162, 52, 5)}<path d="M212 84L224 72H316L306 84Z" fill="#f0c08a"/><path d="M212 84H306V160H212Z" fill="#e09d62"/><path d="M306 84L316 72V150L306 160Z" fill="#b9753f"/><path d="M238 78h40l-8 5h-38z" fill="#6b4a35"/><path d="M240 80Q246 58 256 66Q266 54 272 79Z" fill="#a9cdd6"/>${T(259, 108, 'ゴミぶくろ', 14, WHITE, 'middle', 700)}
    <path d="M20 170H112V196H20Z" fill="#8a6440" opacity=".3"/><path d="M58 152V170" stroke="#8a6449" stroke-width="2"/><rect x="17" y="167" width="92" height="26" rx="2" fill="${WHITE}"/><path d="M17 189H109V193H17Z" fill="#e2d8c3"/>${T(63, 184, 'ざいりょう？', 13)}
    <rect x="217" y="121" width="84" height="26" rx="1" fill="${WHITE}"/><path d="M217 143H301V147H217Z" fill="#e2d8c3"/>${T(259, 138, 'ざいりょう？', 12.5)}
    ${lens(156, 180, 16, -40)}
    ${tag(74, 216, 'うきわ・プールバッグ')}${tag(259, 216, 'はこの ひょうじ')}`);

  // ---------- つつの たてと よこ ----------
  const wall = (h, y) => `${bg(h, '#6fa0a3')}<path d="M0 62H320M0 128H320M62 0V${y}M262 0V${y}" stroke="#7fadb0" stroke-width="3"/><rect y="${y}" width="320" height="${h - y}" fill="#8f9c98"/><rect y="${y}" width="320" height="5" fill="#b3beba"/>`;
  const tube = (cx, yb, r, ys) => { const d = `M${cx - 22} ${yb}C${cx - 24} ${yb - 30} ${cx - r} ${ys + 28} ${cx - r} ${ys}V0H${cx + r}V${ys}C${cx + r} ${ys + 28} ${cx + 24} ${yb - 30} ${cx + 22} ${yb}Z`; return `<path d="${d}" fill="#fbfdfb" opacity=".82"/><path d="M${cx + 22} ${yb}C${cx + 24} ${yb - 30} ${cx + r} ${ys + 28} ${cx + r} ${ys}V0H${cx + r * 0.72}V${ys}C${cx + r * 0.72} ${ys + 28} ${cx + 12} ${yb - 30} ${cx + 12} ${yb}Z" fill="#a9c3c9" opacity=".75"/><path d="M${cx - r * 0.8} 14V${ys}" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`; };
  const die = (cx, y, h) => `<path d="M${cx - 34} ${y}H${cx + 34}V${y + h}H${cx - 34}Z" fill="#6f7f88"/><path d="M${cx + 12} ${y}H${cx + 34}V${y + h}H${cx + 12}Z" fill="#55636b"/><ellipse cx="${cx}" cy="${y}" rx="34" ry="8" fill="#a9b9c0"/><ellipse cx="${cx}" cy="${y - 1}" rx="25" ry="5" fill="#e8a14f"/>`;
  add('pbag-md-td', '320 244', 'つつがながれていくむきがMD（たて）、それとちょっかくのむきがTD（よこ）', `
    ${wall(244, 208)}${die(112, 202, 28)}${tube(112, 202, 76, 112)}
    ${arrow(112, 44, 0, 128, '#c9634e', 13)}${arrow(178, 112, 90, 128, '#4f7fa8', 13)}
    ${tag(246, 40, 'ながれ（たて）＝MD', 119, 58, 12, INK)}
    ${tag(252, 112, 'はば（よこ）＝TD', 176, 112, 12, INK)}`);

  // ---------- ひっぱると くさりが たてに そろう ----------
  add('pbag-draw-md', '320 260', 'つつをうえにひっぱってうすくのばすと、くさりはたてにならぶ', `
    ${wall(260, 226)}${die(84, 218, 30)}<path d="M60 218C62 170 34 150 34 110V0H134V110C134 150 106 170 108 218Z" fill="#fbfdfb" opacity=".84"/><path d="M108 218C106 170 134 150 134 110V0H114V110C114 150 96 170 98 218Z" fill="#a9c3c9" opacity=".75"/><path d="M60 218C61 196 56 182 50 168H118C112 182 107 196 108 218Q84 225 60 218Z" fill="#f0bd84" opacity=".85"/>
    ${arrow(84, 22, 0, 98, '#c9634e', 13)}
    <path d="M104 62L190 24V122L104 78Z" fill="#fffdf8" opacity=".35"/><path d="M100 188L196 150V228L100 200Z" fill="#fffdf8" opacity=".35"/>
    <circle cx="232" cy="74" r="56" fill="${WHITE}"/><circle cx="232" cy="74" r="51" fill="#dcebf0"/>${R(7, i => { const x = 199 + i * 11, h = Math.sqrt(47 * 47 - (x - 232) ** 2); return `<path d="M${x} ${(74 - h).toFixed(1)}q3 ${(h / 2).toFixed(1)} 0 ${h.toFixed(1)}t0 ${h.toFixed(1)}" stroke="${i % 2 ? '#6a98bd' : '#4f7fa8'}" stroke-width="4.500" fill="none" stroke-linecap="round"/>`; })}
    <circle cx="232" cy="190" r="44" fill="${WHITE}"/><circle cx="232" cy="190" r="39" fill="#f8e2c6"/><path d="M206 194C212 158 252 166 242 192S204 212 214 186S260 172 258 200S226 222 228 200M222 168C244 160 266 180 250 206M206 204C222 220 252 190 262 184" stroke="#c9634e" stroke-width="4.500" fill="none" stroke-linecap="round"/>
    <circle cx="104" cy="70" r="5" fill="${INK}" stroke="${WHITE}" stroke-width="2"/><circle cx="98" cy="194" r="5" fill="${INK}" stroke="${WHITE}" stroke-width="2"/>
    ${tag(232, 134, 'たてに そろう', null, null, 13)}${tag(232, 240, 'とけた ばかり', null, null, 13)}${tag(84, 144, 'うえに ひっぱる', null, null, 12.5)}`);
})();
