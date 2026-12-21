// ばねの絵（slkb- きほん、slkc- コイルの しくみ、slks- かいだん、slkm- つくりかた、slkd- おとす、slkh- れきし、slkw- ことば）。部品は figures-kit2.js。
// 色の約束：ばね・はりがね＝はいいろ（きんぞく）、スリンキーの したの はし＝あか、ちから＝あかい やじるし、げんし＝あおい まる、ねつ＝だいだい。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, dot, star, ng, ok, chip, bar, say, flow, clock } = window.AHA_KIT2;
  const MET = '#7f8c91', METL = '#c3cdd0', SLK = '#9aa5a9';
  // たての ばね（うえ y から ながさ len、まき数 n、はんけい r）
  const coilV = (x, y, len, n, r = 18, col = MET, w = 2.6) => {
    let d = `M${x} ${y - 6}V${y}`; const h = len / n;
    for (let i = 0; i < n; i++) d += `L${x + r} ${y + h * (i + 0.25)}L${x - r} ${y + h * (i + 0.75)}`;
    d += `L${x} ${y + len}V${y + len + 6}`;
    return `<path d="${d}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round"/>`;
  };
  // よこの ばね（ひだり x から ながさ len）
  const coilH = (x, y, len, n, r = 18, col = MET, w = 2.6) => {
    let d = `M${x - 6} ${y}H${x}`; const h = len / n;
    for (let i = 0; i < n; i++) d += `L${x + h * (i + 0.25)} ${y - r}L${x + h * (i + 0.75)} ${y + r}`;
    d += `L${x + len} ${y}H${x + len + 6}`;
    return `<path d="${d}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round"/>`;
  };
  // スリンキー（たてに つるした ところ）。わを だえんで かさねる。gap(i) で すきま
  const slinkyV = (x, y, n, gap, r = 26, o = {}) => { let yy = y, s = ''; for (let i = 0; i < n; i++) { const last = i === n - 1; s += `<ellipse cx="${x}" cy="${yy}" rx="${r}" ry="${r * 0.22}" style="fill:none;stroke:${last && o.red !== false ? C.red : SLK};stroke-width:${last && o.red !== false ? 3.2 : 2.2}"/>`; yy += gap(i); } return s; };
  // スリンキーの たば（ちぢんだ ところ）
  const pile = (x, y, h = 30, r = 26, col = SLK) => `<rect x="${x - r}" y="${y}" width="${r * 2}" height="${h}" rx="4" style="fill:${METL}"/>${Array.from({ length: Math.floor(h / 3) }, (_, i) => `<path d="M${x - r} ${y + 2 + i * 3}H${x + r}" style="stroke:${col};stroke-width:1"/>`).join('')}`;
  // スリンキーの はし（はんえんの はし）
  const arch = (x1, x2, y, hgt = 60, col = SLK, y2 = y) => { const n = 14; let s = ''; for (let i = 0; i <= n; i++) { const t = i / n, a = Math.PI * t, cx = x1 + (x2 - x1) * t, cy = y + (y2 - y) * t - Math.sin(a) * hgt; s += `<ellipse cx="${cx}" cy="${cy}" rx="5" ry="18" transform="rotate(${(t - 0.5) * 180} ${cx} ${cy})" style="fill:none;stroke:${col};stroke-width:2"/>`; } return s; };
  const weight = (x, y, w = 30, h = 22, s = '') => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:${C.brown}"/>${s ? T(x, y + h / 2 + 4, s, 'tx-w') : ''}`;
  const hook = (x, y) => `<path d="M${x - 40} ${y}H${x + 40}" style="stroke:#5b4636;stroke-width:5;stroke-linecap:round"/>`;
  const atom = (x, y, r = 9, col = C.blue) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${col}"/>`;
  const redA = d => `<path d="${d}" style="fill:none;stroke:${C.red};stroke-width:3.5;stroke-linecap:round" marker-end="url(#ah)"/>`;
  const yearTag = (x, y, s) => { const w = s.length * 9 + 24; return `<rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="24" rx="12" style="fill:${C.pale}"/>${T(x, y + 2, s, 'tx-s')}`; };
  const pin = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 -8H20Q34 -8 34 0Q34 8 20 8H-30Z" style="fill:#d9b98a"/><path d="M-30 -8H20Q34 -8 34 0Q34 8 20 8H-30" transform="translate(0 20)" style="fill:#d9b98a"/><circle cx="0" cy="10" r="9" style="fill:none;stroke:${MET};stroke-width:3"/></g>`;
  const steps = (x, y, n = 3, w = 70, h = 30, col = '#e7d7b8') => Array.from({ length: n }, (_, i) => `<rect x="${x + i * w}" y="${y + i * h}" width="${320 - x - i * w}" height="${200 - y - i * h}" style="fill:${col};stroke:#b99d75;stroke-width:1.5"/>`).join('');

  // ---------- きほん（slkb-） ----------
  F['slinky-basics'] = {
    alt: 'ばねは、ちからを かけると のび、てを はなすと もとの かたちに もどる',
    svg: `${hook(90, 24)}${coilV(90, 30, 56, 8)}${weight(90, 92, 34, 26)}
      ${hook(230, 24)}${coilV(230, 30, 106, 8)}${weight(230, 142, 34, 26)}${A('M150 90H170')}
      ${T(90, 140, 'かるい', 'tx-s')}${T(290, 100, 'のびる', 'tx-s')}
      ${cap('ひっぱると のび、はなすと もどる')}`,
  };
  F['slkb-store'] = {
    alt: 'ばねは、かたちを かえて ちからを ためて おき、はなすと その ちからを だす',
    svg: `${coilH(40, 90, 90, 10, 22)}${T(85, 140, 'ぎゅっと ためる', 'tx-s')}${A('M150 90H178')}
      ${coilH(190, 90, 110, 6, 22)}${redA('M250 60H300')}${T(245, 140, 'ぱっと だす', 'tx-s')}
      ${cap('ちからを ためて、だす')}`,
  };
  F['slkb-hooke'] = {
    alt: 'おもりを 2ばいに すると、のびも 2ばいに なる。のびは ちからに ひれいする',
    svg: `${hook(160, 18)}${[0, 1, 2].map(i => `${coilV(70 + i * 90, 24, 30 + i * 24, 6, 14)}${Array.from({ length: i }, (_, j) => weight(70 + i * 90, 30 + 30 + i * 24 + j * 17, 28, 16)).join('')}`).join('')}
      <path d="M40 60H290" style="stroke:${C.gray};stroke-width:1.5;stroke-dasharray:4 4"/>
      ${T(70, 80, 'なし', 'tx-s')}${T(160, 122, 'おもり 1こ', 'tx-s')}${T(250, 162, 'おもり 2こ', 'tx-s')}
      ${cap('おもり 2ばいで のびも 2ばい')}`,
  };
  F['slkb-atoms'] = {
    alt: 'きんぞくを のばすと、げんしと げんしの あいだが すこし ひろがるだけで、ならびは かわらない。だから もどる',
    svg: `${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => atom(36 + c * 26, 60 + r * 26)).join('')).join('')}${T(75, 150, 'ふだん', 'tx-s')}
      ${A('M140 86H168')}
      ${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => atom(190 + c * 34, 60 + r * 26)).join('')).join('')}${T(240, 150, 'すこし ひろがる', 'tx-s')}
      ${cap('あいだが のびちぢみ するだけ')}`,
  };
  F['slkb-over'] = {
    alt: 'ちからを かけすぎると げんしが ずれて あたらしい ばしょに うつり、もとに もどらない',
    svg: `${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => atom(36 + c * 26, 60 + r * 26)).join('')).join('')}
      ${A('M140 86H168')}
      ${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => atom(196 + c * 26 + (r === 0 ? 26 : 0), 60 + r * 26, 9, r === 0 ? C.red : C.blue)).join('')).join('')}${redA('M200 36H250')}
      ${T(240, 150, 'ずれたら もどらない', 'tx-s')}
      ${cap('かけすぎると のびたまま')}`,
  };
  F['slkb-types'] = {
    alt: 'ばねの かたち：おす コイル、ひく コイル、ねじる ばね、うずまきの ぜんまい、いたばね',
    svg: `${coilV(40, 40, 70, 6, 14)}${T(40, 140, 'おす', 'tx-s')}
      <path d="M86 40v-8h14" style="fill:none;stroke:${MET};stroke-width:2.6"/>${coilV(92, 40, 70, 12, 12)}<path d="M92 116v8h14" style="fill:none;stroke:${MET};stroke-width:2.6"/>${T(96, 140, 'ひく', 'tx-s')}
      <circle cx="160" cy="76" r="14" style="fill:none;stroke:${MET};stroke-width:3"/><path d="M160 62L136 40M160 90L186 112" style="stroke:${MET};stroke-width:3"/>${T(160, 140, 'ねじる', 'tx-s')}
      <path d="M226 76m0 0a4 4 0 0 1 8 0a8 8 0 0 1 -16 0a12 12 0 0 1 24 0a16 16 0 0 1 -32 0a20 20 0 0 1 40 0" style="fill:none;stroke:${MET};stroke-width:2.6"/>${T(226, 140, 'ぜんまい', 'tx-s')}
      <path d="M262 80Q285 60 308 80" style="fill:none;stroke:${MET};stroke-width:6"/>${T(285, 110, 'いた', 'tx-s')}
      ${cap('いろいろな かたち')}`,
  };
  F['slkb-uses'] = {
    alt: 'ばねの つかいみち：クッションに する、ちからを ためる、もとに もどす、はさんで とめる',
    svg: `${chip(50, 70, 'クッション', C.waterL, 34)}${chip(130, 70, 'ためる', C.pale, 34)}${chip(210, 70, 'もどす', '#e6eedb', 34)}${chip(280, 70, 'とめる', '#f3dcd6', 30)}
      ${T(50, 128, 'ベッド', 'tx-s')}${T(130, 128, 'ゆみ', 'tx-s')}${T(210, 128, 'スイッチ', 'tx-s')}${T(280, 128, 'せんたく', 'tx-s')}${T(280, 144, 'ばさみ', 'tx-s')}
      ${cap('4つの つかいかた')}`,
  };
  F['slkb-soft'] = {
    alt: 'スリンキーは とても やわらかい ばね。ちぢめると てのひらに のるが、つるすと ひとの せたけほど のびる',
    svg: `${pile(70, 120, 24)}${T(70, 166, 'ちぢめると', 'tx-s')}
      ${hook(210, 18)}${slinkyV(210, 24, 16, i => 3 + (15 - i) * 0.6, 22)}${T(270, 100, 'つるすと', 'tx-s')}${T(270, 116, 'ながーく', 'tx-s')}
      ${cap('とても やわらかい ばね')}`,
  };
  F['slkb-other'] = {
    alt: 'ためて もどる：バスの ちゅうしゃブレーキ、ヤゴの くちびる、エレベーターの ひじょうどめにも ばねの かんがえかた',
    svg: `<rect x="20" y="50" width="100" height="60" rx="10" style="fill:${C.green}"/><circle cx="45" cy="112" r="12" class="coal"/><circle cx="95" cy="112" r="12" class="coal"/>${T(70, 150, 'バス', 'tx-s')}
      <ellipse cx="170" cy="86" rx="30" ry="14" style="fill:#7c8a4a"/><path d="M140 86h-26" style="stroke:#7c8a4a;stroke-width:5"/>${T(160, 150, 'ヤゴ', 'tx-s')}
      <rect x="226" y="40" width="70" height="90" rx="4" style="fill:${METL}"/><path d="M226 60h70M226 80h70M226 100h70" style="stroke:${C.gray};stroke-width:1"/>${T(261, 150, 'エレベーター', 'tx-s')}
      ${cap('ほかにも「ためて もどる」')}`,
  };
  F['slkb-look'] = {
    alt: 'せんたくばさみの かなぐを よこから みて、つよく つまむほど てごたえが おおきく なるか よそうする',
    svg: `${pin(130, 80, 2)}${A('M240 90H210')}${face(270, 90, 0.9)}
      ${cap('かなぐの ばねを よこから みる')}`,
  };

  // ---------- コイルの しくみ（slkc-） ----------
  F['slinky-coil'] = {
    alt: 'コイルばねの はりがねは、のばしても おしても、じつは ねじられて いる',
    svg: `${coilH(40, 90, 240, 7, 34)}<path d="M96 40A22 10 0 1 0 140 40" style="fill:none;stroke:${C.red};stroke-width:3" marker-end="url(#ah)"/>
      ${T(160, 150, 'はりがねは ねじれる', 'tx-s')}
      ${cap('のびても、ねじれて いる')}`,
  };
  F['slkc-two'] = {
    alt: 'おして つかう あっしゅくばねは まきに すきま、ひいて つかう ひっぱりばねは すきまなく まいて ある',
    svg: `${coilV(90, 40, 100, 6, 18)}${redA('M90 22V34')}${T(90, 172, 'おす', 'tx-s')}
      <path d="M220 34v-10" style="stroke:${MET};stroke-width:2.6"/>${coilV(220, 40, 100, 16, 18)}<path d="M220 146v10" style="stroke:${MET};stroke-width:2.6"/>${redA('M220 24V8')}${T(260, 172, 'ひく', 'tx-s')}
      ${T(90, 186 - 10, '', 'tx-s')}`,
  };
  F['slkc-twist'] = {
    alt: 'ばねを のばすと、まいた はりがねの 1ぽん 1ぽんが ぞうきんしぼりの ように ねじられる',
    svg: `<path d="M40 90H280" style="stroke:${MET};stroke-width:16;stroke-linecap:round"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${60 + i * 28} 82l12 16" style="stroke:#ffffff;stroke-width:2"/>`).join('')}
      <path d="M40 60a10 18 0 1 0 0 60" style="fill:none;stroke:${C.red};stroke-width:3" marker-end="url(#ah)"/><path d="M280 120a10 18 0 1 0 0 -60" style="fill:none;stroke:${C.red};stroke-width:3" marker-end="url(#ah)"/>
      ${cap('はりがねが ねじれる')}`,
  };
  F['slkc-thick'] = {
    alt: 'はりがねの ふとさを 2ばいに すると、ばねは 16ばい かたく なる',
    svg: `${coilV(90, 40, 100, 6, 22, MET, 2.5)}${T(90, 172, 'ほそい', 'tx-s')}
      ${coilV(230, 40, 100, 6, 22, MET, 5)}${T(230, 172, 'ふとさ 2ばい', 'tx-s')}
      ${T(230, 26, '16ばい かたい', 'tx')}`,
  };
  F['slkc-dia'] = {
    alt: 'まいた わの おおきさを 2ばいに すると、かたさは 8ぶんの 1。ずっと やわらかく なる',
    svg: `${coilV(80, 40, 100, 6, 16)}${T(80, 172, 'ちいさい わ', 'tx-s')}
      ${coilV(220, 40, 100, 6, 32)}${T(220, 172, 'わが 2ばい', 'tx-s')}
      ${T(150, 30, 'かたさ 8ぶんの1', 'tx-s')}`,
  };
  F['slkc-turns'] = {
    alt: 'まきかずを 2ばいに すると、かたさは はんぶん。りょうはしの まきは かぞえない',
    svg: `${coilV(80, 50, 60, 5, 18)}${T(80, 150, 'まき すくない', 'tx-s')}
      ${coilV(220, 30, 120, 10, 18)}${T(220, 176, 'まき 2ばい', 'tx-s')}${T(150, 100, 'かたさ はんぶん', 'tx-s')}`,
  };
  F['slkc-metal'] = {
    alt: 'おなじ かたちでも、きんぞくで かたさが ちがう。てつの ばねに くらべ、ステンレスは すこし、しんちゅうは はんぶんくらい やわらかい',
    svg: `${bar(110, 46, 200, 22, MET, 'てつ', '')}${bar(110, 82, 175, 22, METL, 'ステンレス', '')}${bar(110, 118, 107, 22, C.orange, 'りんせいどう', '')}${bar(110, 154, 100, 22, C.yellow, 'しんちゅう', '')}
      ${T(160, 30, 'ねじれへの つよさ', 'tx-s')}`,
  };
  F['slkc-initial'] = {
    alt: 'すきまなく まいた ひっぱりばねは、ひっぱる まえから まきどうしが おしあって いる。スリンキーは その ちからが ほとんど ない',
    svg: `${coilH(30, 80, 120, 22, 16)}${[0, 1, 2].map(i => `<path d="M${52 + i * 36} 44l9 6l-9 6zM${80 + i * 36} 44l-9 6l9 6z" style="fill:${C.red}"/>`).join('')}${T(90, 130, 'おしあう ばね', 'tx-s')}
      ${coilH(190, 80, 110, 18, 16, SLK)}${T(245, 130, 'スリンキー', 'tx-s')}${T(245, 146, 'おしあわない', 'tx-s')}
      ${cap('まきどうしの ちから')}`,
  };
  F['slkc-flat'] = {
    alt: 'スリンキーの はりがねは まるでは なく ひらたい。はばは あつさの 4ばいくらい',
    svg: `<circle cx="80" cy="90" r="22" style="fill:${METL};stroke:${MET};stroke-width:2"/>${T(80, 140, 'まるい はりがね', 'tx-s')}
      <rect x="180" y="76" width="96" height="26" rx="3" style="fill:${METL};stroke:${MET};stroke-width:2"/>${T(228, 140, 'ひらたい（4ばい）', 'tx-s')}
      ${cap('きりくちの かたち')}`,
  };
  F['slkc-look'] = {
    alt: 'すきとおった ボールペンの なかの ばねと、せんたくばさみの ばねを みくらべ、どちらが かたいか よそうする',
    svg: `<rect x="30" y="76" width="160" height="22" rx="10" style="fill:#e6f0f3;stroke:${C.gray};stroke-width:1.5"/>${coilH(70, 87, 60, 10, 7)}${pin(250, 76, 1.4)}
      ${T(110, 130, 'ボールペン', 'tx-s')}${T(250, 130, 'せんたくばさみ', 'tx-s')}
      ${cap('どっちが かたい？')}`,
  };

  // ---------- かいだん（slks-） ----------
  F['slinky-stairs'] = {
    alt: 'スリンキーは かいだんの うえで はんえんに まがり、1だんずつ あるくように おりていく',
    svg: `${steps(20, 70, 3, 100, 40)}${pile(60, 52, 18)}${arch(80, 170, 66, 60, SLK, 106)}
      ${cap('1だんずつ おりる')}`,
  };
  F['slks-patent'] = {
    alt: '1947ねんの とっきょの なまえは「おもちゃと その つかいかた」',
    svg: `<rect x="100" y="30" width="120" height="140" rx="4" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M114 ${90 + i * 12}H206" style="stroke:${METL};stroke-width:3"/>`).join('')}${arch(130, 190, 80, 30)}
      ${yearTag(160, 186 - 8, '1947ねん')}`,
  };
  F['slks-arch'] = {
    alt: 'ささえなしで はんえんの はしに なれる やわらかさが ひつよう',
    svg: `<path d="M30 150H290" style="stroke:${C.gray};stroke-width:3"/>${arch(80, 240, 150, 100)}
      ${cap('はんえんの はし')}`,
  };
  F['slks-walk'] = {
    alt: 'うえの はしを うえの だん、したの はしを したの だんに おくと、おもさと いきおいで まきが したの だんへ うつる',
    svg: `${steps(20, 70, 3, 100, 40)}${arch(70, 170, 66, 60, SLK, 106)}${redA('M70 26Q130 -4 176 30')}
      ${T(260, 70, 'まきが うつる', 'tx-s')}`,
  };
  F['slks-push'] = {
    alt: 'さいしょの 1だんめは、てで おして はじめる',
    svg: `${steps(60, 90, 2, 120, 40)}${pile(110, 66, 24)}<path d="M40 70h30" style="stroke:${C.skin};stroke-width:12;stroke-linecap:round"/>${redA('M74 70H90')}
      ${cap('さいしょは てで ひと おし')}`,
  };
  F['slks-slope'] = {
    alt: 'さかなら、30センチで 5〜10センチ さがる くらいが いちばん。30どより きゅうだと すべる',
    svg: `<path d="M20 60L300 120V160H20Z" style="fill:#e7d7b8;stroke:#b99d75;stroke-width:1.5"/>${arch(80, 160, 68, 40, SLK, 86)}
      ${ok(250, 50, 14)}${T(200, 186 - 10, 'ゆるい さかが いい', 'tx-s')}`,
  };
  F['slks-freq'] = {
    alt: 'ゆらすと 1ぷんに 10〜100かい ゆれる くらいの やわらかさ',
    svg: `${hook(160, 24)}${slinkyV(160, 30, 12, () => 7, 22, { red: false })}<path d="M110 70q-20 20 0 40M210 70q20 20 0 40" style="fill:none;stroke:${C.red};stroke-width:2.5"/>${clock(270, 90, 22, 0, 0)}
      ${cap('ゆっくり ゆれる')}`,
  };
  F['slks-home'] = {
    alt: 'いえの かいだんは だんが たかく ひろい ことが おおく、ながく おりつづけるのは むずかしい',
    svg: `${steps(20, 40, 3, 110, 52)}${pile(60, 22, 18)}${T(250, 30, 'たかすぎる？', 'tx-s')}
      ${cap('いえの かいだんは おおきい')}`,
  };
  F['slks-same'] = {
    alt: 'まきが つぎつぎ ぶつかって うつる のは、つるした ばねを おとした ときと おなじ',
    svg: `${hook(80, 20)}${slinkyV(80, 26, 10, i => 12 - i * 0.8, 20)}${A('M130 80H180')}${steps(200, 110, 2, 50, 30)}${arch(220, 270, 106, 30, SLK, 136)}
      ${cap('まきが ぶつかって うつる')}`,
  };
  F['slks-look'] = {
    alt: 'ゆかに ほんを かさねて だんを つくり、スリンキーが なんだん おりられるか よそうしてから ためす',
    svg: `<rect x="40" y="140" width="240" height="10" style="fill:#d7c6a8"/>${[0, 1, 2].map(i => `<rect x="${40 + i * 40}" y="${92 + i * 16}" width="${240 - i * 40}" height="16" style="fill:${[C.blue, C.green, C.orange][i]}"/>`).join('')}${pile(64, 72, 20)}
      ${cap('ほんの かいだんで ためそう')}`,
  };

  // ---------- つくりかた（slkm-） ----------
  F['slinky-making'] = {
    alt: 'はがねの はりがねを ひきのばし、きかいで まき、やいて ひずみを とり、はしを けずって ばねに する',
    svg: `${flow(['ひく', 'まく', 'やく', 'けずる'], 90, 46, 76, 28, [METL, METL, C.orange, METL])}
      ${cap('はりがねから ばねへ')}`,
  };
  F['slkm-metals'] = {
    alt: 'ばねの ざいりょう：ばねこう、こうせん、ピアノせん、ステンレス、りんせいどう',
    svg: `${['ばねこう', 'ピアノせん', 'ステンレス', 'りんせいどう'].map((s, i) => `<circle cx="${50 + i * 74}" cy="84" r="26" style="fill:${[MET, '#6b7579', METL, C.orange][i]}"/>${T(50 + i * 74, 134, s, 'tx-s')}`).join('')}
      ${cap('おおくは きんぞく')}`,
  };
  F['slkm-carbon'] = {
    alt: 'ピアノせんは てつに たんそが すこし まざった はがね。たんそが おおいと かたく つよい',
    svg: `${Array.from({ length: 40 }, (_, i) => `<circle cx="${50 + (i % 10) * 24}" cy="${50 + Math.floor(i / 10) * 26}" r="9" style="fill:${METL}"/>`).join('')}${[3, 17, 26, 38].map(i => `<circle cx="${50 + (i % 10) * 24 + 12}" cy="${50 + Math.floor(i / 10) * 26 + 13}" r="5" class="coal"/>`).join('')}
      ${T(160, 166, 'くろ＝たんそ', 'tx-s')}
      ${cap('てつ ＋ すこしの たんそ')}`,
  };
  F['slkm-draw'] = {
    alt: 'ねつで ととのえた はりがねを ほそい あなから ひきぬくと、なかの うすい そうが もっと うすく なって つよく なる',
    svg: `<path d="M20 80H130" style="stroke:${MET};stroke-width:20"/><path d="M130 60L160 80L130 100Z" style="fill:#5b4636"/><rect x="128" y="50" width="34" height="60" style="fill:none;stroke:#5b4636;stroke-width:4"/><path d="M160 80H290" style="stroke:${MET};stroke-width:8"/>${redA('M240 60H290')}
      ${T(160, 134, 'ダイス（ほそい あな）', 'tx-s')}
      ${cap('ひきぬくほど つよく')}`,
  };
  F['slkm-coil'] = {
    alt: 'きかいが はりがねを おくりながら まげて、らせんに まく',
    svg: `<rect x="20" y="70" width="80" height="50" rx="8" style="fill:${METL}"/>${T(60, 100, 'きかい', 'tx-s')}<path d="M100 95H130" style="stroke:${MET};stroke-width:3"/>${coilH(130, 95, 150, 10, 24)}${redA('M140 140H280')}
      ${cap('きかいで まく')}`,
  };
  F['slkm-grind'] = {
    alt: 'おす ばねは、りょうはしを たいらに けずって、まっすぐ たつように する',
    svg: `${coilV(100, 40, 100, 6, 22)}<path d="M72 146H128" style="stroke:${C.red};stroke-width:4"/>${T(100, 172, 'たいらに', 'tx-s')}
      <circle cx="230" cy="150" r="30" style="fill:#d7dcde;stroke:${C.gray};stroke-width:2"/>${T(230, 104, 'といし', 'tx-s')}`,
  };
  F['slkm-anneal'] = {
    alt: 'まいた ばねを 250〜450ど くらいで やいて、まいた ときの ひずみを とる。あつすぎると やわらかく なる',
    svg: `<rect x="60" y="50" width="200" height="100" rx="10" style="fill:#f3dcc6"/>${coilH(100, 100, 120, 8, 20)}${[0, 1, 2, 3].map(i => `<path d="M${90 + i * 46} 140q6 -8 0 -16q-6 -8 0 -16" style="fill:none;stroke:${C.orange};stroke-width:3"/>`).join('')}
      ${cap('やいて ひずみを とる')}`,
  };
  F['slkm-shot'] = {
    alt: 'ちいさな てつの たまを ぶつけて ひょうめんを かため、くりかえし つかっても おれにくく する',
    svg: `<rect x="40" y="120" width="240" height="40" style="fill:${METL}"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${60 + i * 28}" cy="${60 + (i % 3) * 14}" r="5" style="fill:#6b7579"/><path d="M${60 + i * 28} ${70 + (i % 3) * 14}V112" style="stroke:${C.gray};stroke-width:1.2;stroke-dasharray:3 3"/>`).join('')}
      ${cap('たまを あてて つよく')}`,
  };
  F['slkm-slinky'] = {
    alt: 'スリンキーは、やく 24メートルの はりがねを、やく 10びょうで ちいさな らせんに まいた',
    svg: `<path d="M20 60H300" style="stroke:${MET};stroke-width:4"/>${T(160, 46, 'やく 24メートル', 'tx-s')}${A('M160 74V96')}${pile(160, 104, 40, 28)}${clock(260, 124, 20, 0, 2)}${T(260, 166, '10びょう', 'tx-s')}
      ${cap('ながい はりがねを まく')}`,
  };
  F['slkm-look'] = {
    alt: 'ボールペンの ばねの はしを みて、さいごの まきが となりと くっついて とじているか みる',
    svg: `${coilH(60, 90, 200, 12, 20)}<circle cx="70" cy="90" r="34" style="fill:none;stroke:${C.red};stroke-width:2.5"/><circle cx="250" cy="90" r="34" style="fill:none;stroke:${C.red};stroke-width:2.5"/>
      ${cap('はしの まきを みよう')}`,
  };

  // ---------- おとす（slkd-） ----------
  F['slkd-balance'] = {
    alt: 'つるした スリンキーの いちばん したの わは、したに ひく じゅうりょくと、うえの わが ひっぱる ちからが つりあって いる',
    svg: `${hook(120, 20)}${slinkyV(120, 26, 12, i => 14 - i * 0.9, 24)}${redA('M200 150V180')}${redA('M200 140V108')}
      ${T(214, 172, 'じゅうりょく', 'tx-s', 'start')}${T(214, 124, 'うえからの ひっぱり', 'tx-s', 'start')}`,
  };
  F['slkd-front'] = {
    alt: 'てを はなすと、うえから じゅんに ちぢむ。ちぢむ さかいめが なみの ように したへ すすむ',
    svg: `${pile(120, 24, 30)}${slinkyV(120, 58, 7, i => 13 - i * 0.8, 24)}<path d="M80 56H160" style="stroke:${C.orange};stroke-width:3;stroke-dasharray:6 4"/>${A('M190 60V110')}
      ${T(250, 58, 'さかいめ', 'tx-s')}`,
  };
  F['slkd-wait'] = {
    alt: 'うえの たばが ぶつかるまで、したの はしは うごかない',
    svg: `<path d="M20 150H300" style="stroke:${C.gray};stroke-width:1.5;stroke-dasharray:5 4"/>${[0, 1, 2].map(k => `${pile(60 + k * 100, 24 + k * 40, 16 + k * 22)}${slinkyV(60 + k * 100, 40 + k * 62 + (k ? 4 : 0) - k * 18, 6 - k * 2, () => (150 - (40 + k * 62 - k * 18)) / Math.max(1, 5 - k * 2), 22)}`).join('')}
      ${cap('したの はしは まって いる')}`,
  };
  F['slkd-time'] = {
    alt: 'したの はしが ちゅうに とどまるのは やく 0.3びょう。1びょうに 300まいの カメラで しらべた',
    svg: `<rect x="40" y="60" width="90" height="60" rx="10" style="fill:${C.night}"/><circle cx="85" cy="90" r="20" style="fill:#5a6b85"/><circle cx="85" cy="90" r="10" style="fill:#2f3d55"/>
      ${T(220, 80, '1びょうに 300まい', 'tx-s')}${T(220, 110, 'とまるのは やく 0.3びょう', 'tx-s')}
      ${cap('はやく とって しらべる')}`,
  };
  F['slkd-center'] = {
    alt: 'したの はしが とまって いる あいだも、ばね ぜんたいの まんなか（じゅうしん）は ふつうに おちて いる',
    svg: `${pile(110, 60, 24)}${slinkyV(110, 88, 6, () => 12, 24)}<circle cx="110" cy="104" r="8" style="fill:${C.yellow};stroke:#a67c1c;stroke-width:2"/>${redA('M170 104V150')}
      ${T(230, 96, 'まんなかは', 'tx-s')}${T(230, 112, 'おちて いる', 'tx-s')}`,
  };
  F['slkd-bar'] = {
    alt: 'てつの ぼうでも おなじ ことが おきるが、つたわるのが はやいので ほんの いっしゅん',
    svg: `${slinkyV(70, 30, 10, () => 12, 22)}${T(70, 172, 'ばね：ゆっくり', 'tx-s')}
      <rect x="226" y="30" width="18" height="120" rx="3" style="fill:${MET}"/>${T(236, 172, 'てつの ぼう：いっしゅん', 'tx-s')}`,
  };
  F['slkd-string'] = {
    alt: 'へんかが つたわるのに じかんが かかる のは、いとでんわの いとを ふるえが つたわるのと にている',
    svg: `<path d="M40 70h30l14 -18v56l-14 -18h-30z" style="fill:${C.pale}"/><path d="M84 80H236" style="stroke:${C.brown};stroke-width:2"/><path d="M280 70h-30l-14 -18v56l14 -18h30z" style="fill:${C.pale}"/>${[0, 1, 2].map(i => `<path d="M${120 + i * 30} 74q6 6 0 12" style="fill:none;stroke:${C.red};stroke-width:2"/>`).join('')}
      ${cap('ふるえも じゅんに つたわる')}`,
  };
  F['slkd-research'] = {
    alt: '1993ねんに カルキンが したの はしが うごかない ことを しめし、2012ねんに シドニーの 2人が くわしく しらべた',
    svg: `<path d="M30 100H290" style="stroke:${C.gray};stroke-width:3"/>${[[70, '1993'], [160, '2000'], [250, '2012']].map(([x, y]) => `<circle cx="${x}" cy="100" r="8" style="fill:${C.blue}"/>${yearTag(x, 70, y + 'ねん')}`).join('')}
      ${T(70, 132, 'カルキン', 'tx-s')}${T(160, 132, 'ガードナー', 'tx-s')}${T(250, 132, 'クロスと', 'tx-s')}${T(250, 148, 'ウィートランド', 'tx-s')}`,
  };

  // ---------- れきし（slkh-） ----------
  F['slinky-history'] = {
    alt: 'ゆみや わなの きの ばねから、とけいの ぜんまい、フックの ほうそく、そして スリンキーへ',
    svg: `<path d="M30 100H290" style="stroke:${C.gray};stroke-width:3"/>${[[60, 'ゆみ'], [130, 'とけい'], [200, 'フック'], [270, 'スリンキー']].map(([x, s]) => `<circle cx="${x}" cy="100" r="8" style="fill:${C.orange}"/>${T(x, 130, s, 'tx-s')}`).join('')}
      ${cap('きの ばねから スリンキーへ')}`,
  };
  F['slkh-bow'] = {
    alt: 'さいしょの ばねは き。わかい きの みきを まげた わなや ゆみ。むかしの はたおりきも きの ぼうの もどる ちからを つかった',
    svg: `<path d="M80 40Q40 100 80 160" style="fill:none;stroke:${C.brown};stroke-width:7;stroke-linecap:round"/><path d="M80 40L80 160" style="stroke:#5b4636;stroke-width:1.5"/>${T(80, 186 - 6, 'ゆみ', 'tx-s')}
      <path d="M200 160V110Q200 60 260 50" style="fill:none;stroke:${C.brown};stroke-width:7;stroke-linecap:round"/><circle cx="262" cy="46" r="12" style="fill:${C.green}"/>${T(220, 186 - 6, 'わかい き', 'tx-s')}`,
  };
  F['slkh-clock'] = {
    alt: '15せいきごろ、きんぞくの ぜんまいが とけいを うごかす ちからに なった',
    svg: `${clock(90, 90, 40, 3, 0)}<path d="M220 90m0 0a4 4 0 0 1 8 0a8 8 0 0 1 -16 0a12 12 0 0 1 24 0a16 16 0 0 1 -32 0a20 20 0 0 1 40 0a24 24 0 0 1 -48 0" style="fill:none;stroke:${MET};stroke-width:3"/>
      ${yearTag(160, 170, '1400ねんだい')}`,
  };
  F['slkh-portable'] = {
    alt: 'じゅうりょくで はやさを ととのえる とけいは ゆれる ところに むかない。フックは ばねなら もちはこぶ とけいや ふねに あうと かんがえた',
    svg: `<rect x="40" y="30" width="50" height="70" rx="6" style="fill:${C.brown}"/><path d="M65 100V150" style="stroke:${C.gray};stroke-width:2"/>${weight(65, 150, 20, 20)}${ng(110, 50, 12)}
      <path d="M170 140Q220 160 280 140L270 170H180Z" style="fill:${C.brown}"/><path d="M160 150q20 -10 40 0t40 0t40 0" style="fill:none;stroke:${C.blue};stroke-width:3"/>${clock(226, 100, 22, 10, 10)}
      ${T(226, 60, 'ばねなら ふねでも', 'tx-s')}`,
  };
  F['slkh-hooke'] = {
    alt: 'フックは 1676ねんに なぞの もじならべで ほうそくを かくし、1678ねんに「ばねに ついて」で こたえを だした',
    svg: `<rect x="30" y="40" width="130" height="110" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${T(95, 90, 'ceiiinos', 'tx-s')}${T(95, 108, 'ssttuv', 'tx-s')}${yearTag(95, 140, '1676')}
      ${A('M170 95H196')}<rect x="200" y="40" width="96" height="110" rx="6" style="fill:#f7efd9;stroke:${C.gray};stroke-width:2"/>${T(248, 90, 'のびる ほど', 'tx-s')}${T(248, 108, 'ちからも', 'tx-s')}${yearTag(248, 140, '1678')}`,
  };
  F['slkh-carriage'] = {
    alt: '1660ねんだいには ばしゃの ゆれを やわらげる ばねも つかわれた',
    svg: `<rect x="90" y="50" width="140" height="60" rx="14" style="fill:${C.red}"/><path d="M110 118Q160 130 210 118" style="fill:none;stroke:${MET};stroke-width:5"/><circle cx="110" cy="140" r="22" style="fill:none;stroke:#5b4636;stroke-width:5"/><circle cx="210" cy="140" r="22" style="fill:none;stroke:#5b4636;stroke-width:5"/>
      ${T(250, 126, 'ばね', 'tx-s')}${yearTag(160, 30, '1660ねんだい')}`,
  };
  F['slkh-1943'] = {
    alt: '1943ねん、リチャード・ジェームズは ゆれる ふねで けいきを しずかに ささえる ばねを つくって いて、たなから おとした',
    svg: `<rect x="40" y="40" width="120" height="8" style="fill:#5b4636"/>${pile(70, 20, 20)}${arch(110, 190, 120, 50)}${arch(190, 260, 170, 40)}${adult(280, 50, 0.7, {})}
      ${yearTag(80, 170, '1943ねん')}`,
  };
  F['slkh-1945'] = {
    alt: '1945ねんの クリスマス、フィラデルフィアの ギンベルズ ひゃっかてんで 400こが 90ぷんで うれた。1こ 1ドル',
    svg: `<rect x="40" y="40" width="240" height="110" rx="6" style="fill:#f3e6d0"/><path d="M40 40L160 14L280 40" style="fill:${C.red}"/>${[0, 1, 2, 3, 4].map(i => pile(80 + i * 40, 110, 22, 14)).join('')}
      ${T(160, 80, '400こが 90ぷんで', 'tx-s')}${yearTag(160, 176, '1945ねん')}`,
  };
  F['slkh-betty'] = {
    alt: 'ベティ・ジェームズが じしょで なまえを えらび、のちに かいしゃを ささえた',
    svg: `<rect x="40" y="70" width="110" height="80" rx="4" style="fill:${C.blue}"/><path d="M95 70V150" style="stroke:#ffffff;stroke-width:2"/>${T(95, 60, 'じしょ', 'tx-s')}
      ${adult(230, 46, 0.8, { shirt: C.pink, hair: 'pony' })}${T(230, 186 - 6, 'ベティ', 'tx-s')}`,
  };
  F['slkh-1947'] = {
    alt: '1947ねん、「おもちゃと その つかいかた」の とっきょが みとめられた',
    svg: `<rect x="110" y="30" width="100" height="130" rx="4" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${arch(130, 190, 100, 30)}${[0, 1, 2, 3].map(i => `<path d="M122 ${112 + i * 10}H198" style="stroke:${METL};stroke-width:3"/>`).join('')}
      ${yearTag(160, 180, '1947ねん')}`,
  };
  F['slkh-space'] = {
    alt: 'せんそうでは アンテナに、1985ねんには スペースシャトルで むじゅうりょくの じっけんに つかわれた',
    svg: `<path d="M60 150V40" style="stroke:${MET};stroke-width:2"/>${coilV(60, 40, 100, 14, 6)}${T(60, 176, 'アンテナ', 'tx-s')}
      <path d="M190 110L260 80L276 92L206 122Z" style="fill:#f3f3f3;stroke:${C.gray};stroke-width:2"/>${star(160, 50, 5)}${star(290, 140, 4)}${T(230, 160, 'うちゅうで', 'tx-s')}`,
  };
  F['slkh-2000'] = {
    alt: '2000ねんに アメリカの「おもちゃの でんどう」に はいった。それまでに 2おく5せんまんこ うれた',
    svg: `${star(160, 70, 34)}${pile(160, 118, 30, 30)}
      ${yearTag(160, 180, '2000ねん')}`,
  };
  F['slkh-table'] = {
    alt: 'ばねの ねんぴょう：き の ゆみ → 1400ねんだい ぜんまい → 1678 フック → 1943 スリンキー',
    svg: `<path d="M30 120H290" style="stroke:${C.gray};stroke-width:3"/>${[[50, 'むかし', 'き'], [115, '1400', 'ぜんまい'], [180, '1678', 'フック'], [250, '1943', 'スリンキー']].map(([x, y, s]) => `<circle cx="${x}" cy="120" r="7" style="fill:${C.orange}"/>${T(x, 96, y, 'tx-s')}${T(x, 146, s, 'tx-s')}`).join('')}
      ${cap('すこしずつ いまの ばねに')}`,
  };
  F['slkh-look'] = {
    alt: 'うちに ある ぜんまいの おもちゃや オルゴールを みて、どこで ちからを ためて いるか さがす',
    svg: `<rect x="70" y="80" width="120" height="70" rx="8" style="fill:${C.brown}"/><path d="M80 80L180 60" style="stroke:#7a5532;stroke-width:6"/><path d="M190 110h20m0 -10v20" style="stroke:${MET};stroke-width:5;stroke-linecap:round"/>
      ${cap('ねじを まく ところは どこ？')}`,
  };

  // ---------- ことば（slkw-） ----------
  F['slinky-words'] = {
    alt: '「ばね」は「はね（はねる）」から かわった ことば',
    svg: `${chip(90, 90, 'はね', C.pale, 40, 'tx-b')}${A('M140 90H180')}${chip(230, 90, 'ばね', METL, 40, 'tx-b')}
      ${cap('はねる → ばね')}`,
  };
  F['slkw-hane'] = {
    alt: 'ぴょんと はねる ちからから「はね」、それが「ばね」に なった',
    svg: `${kid(90, 60, 1, { arms: 'up' })}<path d="M60 150Q90 120 120 150" style="fill:none;stroke:${C.gray};stroke-width:2;stroke-dasharray:4 4"/>${coilV(230, 60, 80, 6, 18)}${redA('M230 50V20')}
      ${cap('はねる ちから')}`,
  };
  F['slkw-kanji'] = {
    alt: 'ばねは かんじで「はつじょう」「はつじょう（てへん）」「だんき」と かく',
    svg: `${['発条', '撥条', '弾機'].map((s, i) => `<rect x="${30 + i * 92}" y="60" width="80" height="60" rx="8" style="fill:#f7efd9"/>${T(70 + i * 92, 98, s, 'tx-b')}`).join('')}
      ${cap('みっつの かきかた')}`,
  };
  F['slkw-meaning'] = {
    alt: '「あしこしの ばね」の ように、はねかえる ちからの ことも ばねと いう',
    svg: `${kid(160, 40, 1.1, { arms: 'up' })}<path d="M110 160Q160 140 210 160" style="fill:none;stroke:${C.gray};stroke-width:3"/>
      ${cap('あしの ばね')}`,
  };
  F['slkw-zenmai'] = {
    alt: 'うずまきの ばね「ぜんまい」は、しょくぶつの ゼンマイの まるまった めと おなじ なまえ',
    svg: `<path d="M100 160V90a22 22 0 1 1 22 -22a12 12 0 1 1 -12 -12" style="fill:none;stroke:${C.green};stroke-width:6;stroke-linecap:round"/>${T(100, 186 - 6, 'しょくぶつ', 'tx-s')}
      <path d="M230 90m0 0a4 4 0 0 1 8 0a8 8 0 0 1 -16 0a12 12 0 0 1 24 0a16 16 0 0 1 -32 0a20 20 0 0 1 40 0a24 24 0 0 1 -48 0" style="fill:none;stroke:${MET};stroke-width:3"/>${T(230, 186 - 6, 'ばね', 'tx-s')}`,
  };
  F['slkw-spring'] = {
    alt: 'えいごの spring は、ふるい えいごの「とぶ・はねる」から。ばねの いみは 1400ねんだいの はじめ、とけいから',
    svg: `${T(160, 70, 'spring', 'tx-b')}${T(160, 92, 'スプリング', 'tx-s')}${A('M160 104V124')}${T(160, 150, 'とぶ・はねる', 'tx')}`,
  };
  F['slkw-season'] = {
    alt: 'spring には「いずみ」と「はる」の いみも ある。みずが わきでる、いちねんの はじまり',
    svg: `<ellipse cx="80" cy="130" rx="50" ry="14" style="fill:${C.waterL}"/><path d="M80 126V80M66 96l14 -16 14 16" style="fill:none;stroke:${C.blue};stroke-width:3"/>${T(80, 170, 'いずみ', 'tx-s')}
      <circle cx="230" cy="100" r="16" style="fill:${C.pink}"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="${230 + 20 * Math.cos(a * Math.PI / 180)}" cy="${100 + 20 * Math.sin(a * Math.PI / 180)}" r="11" style="fill:${C.pink}"/>`).join('')}<circle cx="230" cy="100" r="7" style="fill:${C.yellow}"/>${T(230, 170, 'はる', 'tx-s')}`,
  };
  F['slkw-both'] = {
    alt: 'にほんごの「ばね」も えいごの spring も、もとは「はねる」',
    svg: `${chip(80, 70, 'ばね', METL, 30)}${chip(240, 70, 'spring', METL, 30)}${A('M90 104L148 134')}${A('M230 104L172 134')}${chip(160, 150, 'はねる', C.pale, 28)}`,
  };
  F['slkw-slinky'] = {
    alt: 'Slinky は「すーっと なめらかに うごく」という えいごの ことば。1944ねんに ベティが じしょから えらんだ',
    svg: `<rect x="40" y="50" width="120" height="90" rx="4" style="fill:${C.blue}"/><path d="M100 50V140" style="stroke:#ffffff;stroke-width:2"/>${T(240, 80, 'Slinky', 'tx-b')}${T(240, 104, 'すーっと なめらか', 'tx-s')}
      ${yearTag(240, 140, '1944ねん')}`,
  };
  F['slkw-look'] = {
    alt: 'じしょで「ばね」を ひいて、かんじと「はね」を さがす',
    svg: `<rect x="80" y="50" width="160" height="110" rx="6" style="fill:#f7efd9;stroke:${C.gray};stroke-width:2"/><path d="M160 50V160" style="stroke:${C.gray};stroke-width:2"/>${T(120, 90, 'ばね', 'tx-b')}${T(200, 90, '発条', 'tx-b')}
      ${cap('じしょで しらべよう')}`,
  };
})();
